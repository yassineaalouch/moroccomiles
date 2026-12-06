"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";

const API_URL = process.env.NODE_ENV === "development" ? "http://localhost:8787" : "https://moroccomiles.yaalouch77.workers.dev";

function storageId(store: Storage, key: string) {
  const existing = store.getItem(key);
  if (existing) return existing;
  const created = crypto.randomUUID();
  store.setItem(key, created);
  return created;
}

export function SiteTracker() {
  const pathname = usePathname();

  useEffect(() => {
    if (!pathname) return;

    let visitorId = "";
    let sessionId = "";
    try {
      visitorId = storageId(localStorage, "mm-visitor");
      sessionId = storageId(sessionStorage, "mm-session");
    } catch {
      return;
    }

    const path = pathname;
    const started = Date.now();
    let referrer = "";
    try {
      if (!sessionStorage.getItem("mm-ref-sent")) {
        referrer = document.referrer;
        sessionStorage.setItem("mm-ref-sent", "1");
      }
    } catch {
      referrer = "";
    }

    const send = (event: "pageview" | "leave", durationMs?: number) => {
      const payload = JSON.stringify({
        visitorId,
        sessionId,
        event,
        path,
        title: document.title,
        referrer,
        touch: navigator.maxTouchPoints > 0 && window.matchMedia("(pointer: coarse)").matches,
        durationMs: durationMs ?? null
      });
      const url = `${API_URL}/collect`;
      if (navigator.sendBeacon) {
        navigator.sendBeacon(url, payload);
        return;
      }
      void fetch(url, {
        method: "POST",
        headers: { "Content-Type": "text/plain" },
        body: payload,
        keepalive: true
      });
    };

    send("pageview");

    const onHide = () => {
      if (document.visibilityState === "hidden") send("leave", Date.now() - started);
    };
    document.addEventListener("visibilitychange", onHide);
    window.addEventListener("pagehide", onHide);

    return () => {
      document.removeEventListener("visibilitychange", onHide);
      window.removeEventListener("pagehide", onHide);
      send("leave", Date.now() - started);
    };
  }, [pathname]);

  return null;
}
