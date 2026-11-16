create table if not exists public.whatsapp_clicks (
  id uuid primary key default gen_random_uuid(),
  clicked_at timestamptz not null default now(),
  page_path text not null default '/',
  source text not null default 'floating-button'
);

alter table public.whatsapp_clicks enable row level security;

grant usage on schema public to anon, authenticated;
grant insert on table public.whatsapp_clicks to anon, authenticated;
grant select on table public.whatsapp_clicks to authenticated;

drop policy if exists "anon can insert whatsapp clicks" on public.whatsapp_clicks;
drop policy if exists "authenticated can read whatsapp clicks" on public.whatsapp_clicks;

create policy "anon can insert whatsapp clicks"
on public.whatsapp_clicks
for insert
to anon, authenticated
with check (source = 'floating-button');

create policy "authenticated can read whatsapp clicks"
on public.whatsapp_clicks
for select
to authenticated
using (true);

notify pgrst, 'reload schema';
