const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
const MAX_BODY_BYTES = 4000;

type VisitEnv = {
  ALLOWED_ORIGINS?: string;
  NEXT_PUBLIC_SUPABASE_URL?: string;
  SUPABASE_URL?: string;
  SUPABASE_SECRET_KEY?: string;
};

type VisitPayload = {
  visitorId: string;
  sessionId: string;
  event: "pageview" | "leave";
  path: string;
  title: string | null;
  referrer: string | null;
  touch: boolean;
  durationMs: number | null;
};

const hits = new Map<string, { count: number; at: number }>();

function allowedOrigins(env: VisitEnv) {
  return (env.ALLOWED_ORIGINS ?? "")
    .split(",")
    .map((origin) => origin.trim())
    .filter(Boolean);
}

function corsHeaders(origin: string) {
  return {
    "Access-Control-Allow-Origin": origin,
    "Access-Control-Allow-Methods": "POST, OPTIONS",
    Vary: "Origin",
    "Cache-Control": "no-store"
  };
}

function empty(status: number, origin: string | null) {
  return new Response(null, { status, headers: origin ? corsHeaders(origin) : { "Cache-Control": "no-store" } });
}

function cleanId(value: unknown) {
  return typeof value === "string" && UUID.test(value) ? value : null;
}

function cleanPath(value: unknown) {
  if (typeof value !== "string") return null;
  const path = value.trim().split("#")[0]?.split("?")[0] ?? "";
  if (!path.startsWith("/") || path.includes("..") || path.length > 180) return null;
  if (!/^\/[A-Za-z0-9\-_./]*$/.test(path)) return null;
  return path;
}

function cleanReferrer(value: unknown) {
  if (typeof value !== "string" || !value.trim()) return null;
  try {
    const host = new URL(value).hostname.replace(/^www\./, "").toLowerCase();
    if (!host || host === "moroccomiles.com" || host.endsWith(".moroccomiles.com")) return null;
    if (host === "localhost" || host === "127.0.0.1") return null;
    return host.slice(0, 120);
  } catch {
    return null;
  }
}

function cleanTitle(value: unknown) {
  if (typeof value !== "string") return null;
  const title = value.replace(/[\u0000-\u001F]/g, "").trim().slice(0, 140);
  return title || null;
}

function cleanDuration(value: unknown) {
  if (typeof value !== "number" || !Number.isFinite(value) || value < 0) return null;
  return Math.min(Math.round(value), 30 * 60 * 1000);
}

function parseAgent(userAgent: string, touch: boolean) {
  const raw = userAgent.slice(0, 400);
  const bot = /bot|crawler|spider|slurp|facebookexternalhit|whatsapp|telegrambot|preview|headless|lighthouse/i.test(raw);

  let browser = "Autre";
  if (/edg\/|edge\//i.test(raw)) browser = "Edge";
  else if (/opr\/|opera/i.test(raw)) browser = "Opera";
  else if (/samsungbrowser/i.test(raw)) browser = "Samsung";
  else if (/firefox|fxios/i.test(raw)) browser = "Firefox";
  else if (/chrome|crios|chromium/i.test(raw)) browser = "Chrome";
  else if (/safari/i.test(raw)) browser = "Safari";

  let os = "Autre";
  if (/android/i.test(raw)) os = "Android";
  else if (/iphone/i.test(raw)) os = "iPhone";
  else if (/ipad/i.test(raw)) os = "iPad";
  else if (/windows/i.test(raw)) os = "Windows";
  else if (/mac os x|macintosh/i.test(raw)) os = touch ? "iPad" : "macOS";
  else if (/cros/i.test(raw)) os = "ChromeOS";
  else if (/linux/i.test(raw)) os = "Linux";

  let device = "Ordinateur";
  if (os === "iPad") device = "Tablette";
  else if (os === "Android") device = /mobile/i.test(raw) ? "Téléphone" : "Tablette";
  else if (os === "iPhone" || /mobi/i.test(raw)) device = "Téléphone";

  return { bot, device, os, browser };
}

function limited(visitorId: string) {
  const now = Date.now();
  const row = hits.get(visitorId);
  if (!row || now - row.at > 60_000) {
    if (hits.size > 5000) hits.clear();
    hits.set(visitorId, { count: 1, at: now });
    return false;
  }
  row.count += 1;
  return row.count > 90;
}

function readPayload(value: unknown): VisitPayload | null {
  if (!value || typeof value !== "object" || Array.isArray(value)) return null;
  const body = value as Record<string, unknown>;
  const visitorId = cleanId(body.visitorId);
  const sessionId = cleanId(body.sessionId);
  const path = cleanPath(body.path);
  const event = body.event === "pageview" || body.event === "leave" ? body.event : null;
  if (!visitorId || !sessionId || !path || !event) return null;
  return {
    visitorId,
    sessionId,
    event,
    path,
    title: cleanTitle(body.title),
    referrer: cleanReferrer(body.referrer),
    touch: body.touch === true,
    durationMs: cleanDuration(body.durationMs)
  };
}

function supabaseSecret(env: VisitEnv) {
  const url = (env.NEXT_PUBLIC_SUPABASE_URL || env.SUPABASE_URL || "").trim().replace(/\/$/, "");
  const key = (env.SUPABASE_SECRET_KEY || "").trim();
  if (!url || !key || url.includes("your-project") || key.includes("your_key")) return null;
  return { url, key };
}

function countryOf(request: Request) {
  const cf = (request as Request & { cf?: { country?: string; city?: string } }).cf;
  const code = (cf?.country || request.headers.get("CF-IPCountry") || "").toUpperCase();
  const country = /^[A-Z]{2}$/.test(code) && code !== "XX" && code !== "T1" ? code : null;
  const city = typeof cf?.city === "string" ? cf.city.replace(/[\u0000-\u001F]/g, "").slice(0, 80) : null;
  return { country, city: city || null };
}

export async function recordVisit(request: Request, env: VisitEnv): Promise<Response> {
  const origin = request.headers.get("Origin");
  const allowed = origin && allowedOrigins(env).includes(origin) ? origin : null;
  if (!allowed) return empty(403, null);

  const raw = await request.text();
  if (raw.length > MAX_BODY_BYTES) return empty(413, allowed);

  let parsed: unknown;
  try {
    parsed = JSON.parse(raw) as unknown;
  } catch {
    return empty(400, allowed);
  }

  const visit = readPayload(parsed);
  if (!visit) return empty(400, allowed);
  if (limited(visit.visitorId)) return empty(429, allowed);

  const agent = parseAgent(request.headers.get("User-Agent") ?? "", visit.touch);
  if (agent.bot) return empty(204, allowed);

  const supabase = supabaseSecret(env);
  if (!supabase) {
    console.log({ event: "visit.unconfigured" });
    return empty(503, allowed);
  }

  const place = countryOf(request);
  const response = await fetch(`${supabase.url}/rest/v1/analytics_events`, {
    method: "POST",
    headers: {
      apikey: supabase.key,
      Authorization: `Bearer ${supabase.key}`,
      "Content-Type": "application/json",
      Prefer: "return=minimal"
    },
    body: JSON.stringify({
      visitor_id: visit.visitorId,
      session_id: visit.sessionId,
      event: visit.event,
      path: visit.path,
      title: visit.title,
      referrer_host: visit.referrer,
      country: place.country,
      city: place.city,
      device: agent.device,
      os: agent.os,
      browser: agent.browser,
      duration_ms: visit.durationMs
    }),
    signal: AbortSignal.timeout(10000)
  });

  if (!response.ok) {
    console.log({ event: "visit.insert_failed", detail: (await response.text()).slice(0, 240) });
    return empty(502, allowed);
  }

  return empty(204, allowed);
}
