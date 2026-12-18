-- NAVI Intelligence Engine: isolated KPI registry and calculation history.
-- User-owned rows only. No changes to other Lima Virtual products.
create table if not exists public.navi_indicators (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  name text not null check (char_length(name) between 2 and 120),
  description text not null default '',
  unit text not null default 'number',
  target numeric,
  direction text not null default 'higher' check (direction in ('higher','lower','exact')),
  source_type text not null default 'manual' check (source_type in ('manual','navi_assessment','navi_evidence')),
  source_key text not null default '',
  formula jsonb not null default '{}'::jsonb,
  frequency text not null default 'manual' check (frequency in ('manual','on_open','hourly','daily','weekly')),
  owner text not null default '',
  active boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
create table if not exists public.navi_indicator_runs (
  id uuid primary key default gen_random_uuid(),
  indicator_id uuid not null references public.navi_indicators(id) on delete cascade,
  user_id uuid not null references auth.users(id) on delete cascade,
  value numeric,
  target numeric,
  period text not null default '',
  status text not null check (status in ('ok','no_data','error','manual')),
  source_snapshot jsonb not null default '{}'::jsonb,
  formula_snapshot jsonb not null default '{}'::jsonb,
  message text not null default '',
  calculated_at timestamptz not null default now()
);
create index if not exists navi_indicators_user_active_idx on public.navi_indicators(user_id, active);
create index if not exists navi_indicator_runs_user_date_idx on public.navi_indicator_runs(user_id, calculated_at desc);
create index if not exists navi_indicator_runs_indicator_date_idx on public.navi_indicator_runs(indicator_id, calculated_at desc);
alter table public.navi_indicators enable row level security;
alter table public.navi_indicator_runs enable row level security;
drop policy if exists "NAVI users manage own indicators" on public.navi_indicators;
create policy "NAVI users manage own indicators" on public.navi_indicators
for all to authenticated using ((select auth.uid()) = user_id)
with check ((select auth.uid()) = user_id);
drop policy if exists "NAVI users manage own indicator runs" on public.navi_indicator_runs;
create policy "NAVI users manage own indicator runs" on public.navi_indicator_runs
for all to authenticated using ((select auth.uid()) = user_id)
with check ((select auth.uid()) = user_id);
grant select, insert, update, delete on public.navi_indicators to authenticated;
grant select, insert, update, delete on public.navi_indicator_runs to authenticated;
