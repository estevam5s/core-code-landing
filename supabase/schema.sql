-- =====================================================
-- CoreCode Admin Panel — Supabase Schema
-- Run this in the Supabase SQL Editor
-- =====================================================

-- Enable UUID extension
create extension if not exists "uuid-ossp";

-- ─────────────────────────────────────────
-- Table: curl_downloads
-- Tracks every curl install button click
-- ─────────────────────────────────────────
create table if not exists curl_downloads (
  id          uuid primary key default uuid_generate_v4(),
  created_at  timestamptz not null default now(),
  ip          text,
  user_agent  text,
  referrer    text,
  country     text,
  city        text
);

-- Index for time-series queries
create index if not exists idx_curl_downloads_created_at
  on curl_downloads (created_at desc);

-- ─────────────────────────────────────────
-- Table: page_views
-- Generic page view tracker
-- ─────────────────────────────────────────
create table if not exists page_views (
  id          uuid primary key default uuid_generate_v4(),
  created_at  timestamptz not null default now(),
  page        text not null,
  ip          text,
  user_agent  text,
  referrer    text
);

create index if not exists idx_page_views_created_at
  on page_views (created_at desc);

create index if not exists idx_page_views_page
  on page_views (page);

-- ─────────────────────────────────────────
-- Table: admin_users
-- Whitelist of emails allowed in dashboard
-- ─────────────────────────────────────────
create table if not exists admin_users (
  id         uuid primary key default uuid_generate_v4(),
  email      text unique not null,
  created_at timestamptz not null default now()
);

-- Insert the admin email
insert into admin_users (email) values
  ('contato@estevamsouza.com.br')
on conflict (email) do nothing;

-- ─────────────────────────────────────────
-- Row Level Security
-- ─────────────────────────────────────────

-- curl_downloads: anyone can insert, only service_role can select
alter table curl_downloads enable row level security;

create policy "Allow anon inserts on curl_downloads"
  on curl_downloads for insert
  with check (true);

create policy "Allow service_role full access on curl_downloads"
  on curl_downloads for all
  using (auth.role() = 'service_role');

-- page_views: anyone can insert, only service_role can select
alter table page_views enable row level security;

create policy "Allow anon inserts on page_views"
  on page_views for insert
  with check (true);

create policy "Allow service_role full access on page_views"
  on page_views for all
  using (auth.role() = 'service_role');

-- admin_users: only service_role can read
alter table admin_users enable row level security;

create policy "Allow service_role full access on admin_users"
  on admin_users for all
  using (auth.role() = 'service_role');

-- ─────────────────────────────────────────
-- View: daily_curl_downloads
-- Aggregated curl downloads per day
-- ─────────────────────────────────────────
create or replace view daily_curl_downloads as
select
  date_trunc('day', created_at) as day,
  count(*) as downloads
from curl_downloads
group by 1
order by 1 desc;

-- ─────────────────────────────────────────
-- View: weekly_curl_downloads
-- ─────────────────────────────────────────
create or replace view weekly_curl_downloads as
select
  date_trunc('week', created_at) as week,
  count(*) as downloads
from curl_downloads
group by 1
order by 1 desc;

-- ─────────────────────────────────────────
-- Function: get_curl_stats
-- Returns total, today, this week, this month
-- ─────────────────────────────────────────
create or replace function get_curl_stats()
returns json
language sql
security definer
as $$
  select json_build_object(
    'total',       (select count(*) from curl_downloads),
    'today',       (select count(*) from curl_downloads where created_at >= date_trunc('day', now())),
    'this_week',   (select count(*) from curl_downloads where created_at >= date_trunc('week', now())),
    'this_month',  (select count(*) from curl_downloads where created_at >= date_trunc('month', now())),
    'last_30_days',(select count(*) from curl_downloads where created_at >= now() - interval '30 days')
  );
$$;
