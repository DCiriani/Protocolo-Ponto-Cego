create table if not exists public.funnel_events (
  id uuid primary key default gen_random_uuid(),
  event text not null,
  anonymous_id uuid,
  order_id uuid,
  source text,
  plan text,
  location text,
  path text,
  coupon boolean not null default false,
  created_at timestamptz not null default now()
);

alter table public.funnel_events enable row level security;

revoke all on table public.funnel_events from anon, authenticated;
grant select, insert on table public.funnel_events to service_role;

create index if not exists idx_funnel_events_created_at
  on public.funnel_events (created_at desc);

create index if not exists idx_funnel_events_event_created_at
  on public.funnel_events (event, created_at desc);
