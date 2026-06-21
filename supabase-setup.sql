-- ============================================================
--  Project D · Projects  —  Supabase schema
--  Run this in: Supabase Dashboard -> SQL Editor -> New query
-- ============================================================

create extension if not exists "pgcrypto";

create table if not exists public.projects (
  id               uuid primary key default gen_random_uuid(),
  name             text not null,
  domain           text,
  status           text not null default 'planning',
  start_date       date,
  complete_date    date,
  domain_provider  text,
  hosting_provider text,
  dns_managed_at   text,
  notes            text,
  -- "add new field" lives here: an ordered list of { label, value }
  custom_fields    jsonb not null default '[]'::jsonb,
  created_at       timestamptz not null default now(),
  updated_at       timestamptz not null default now()
);

-- keep updated_at fresh on every edit
create or replace function public.set_updated_at()
returns trigger language plpgsql as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

drop trigger if exists trg_projects_updated_at on public.projects;
create trigger trg_projects_updated_at
  before update on public.projects
  for each row execute function public.set_updated_at();

create index if not exists projects_created_at_idx on public.projects (created_at desc);

-- ------------------------------------------------------------
--  Row Level Security
--  This opens full read/write to the public (anon) key so the
--  dashboard works out of the box as an INTERNAL tool.
--  >>> Before exposing this publicly, replace the policy below
--  >>> with Supabase Auth + a policy scoped to authenticated users.
-- ------------------------------------------------------------
alter table public.projects enable row level security;

drop policy if exists "open access for internal tool" on public.projects;
create policy "open access for internal tool"
  on public.projects
  for all
  using (true)
  with check (true);
