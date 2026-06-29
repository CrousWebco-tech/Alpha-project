-- ===========================================================================
-- Alpha Projects — Supabase setup (run once)
-- ---------------------------------------------------------------------------
-- HOW TO USE:
--   1. Create a free project at https://supabase.com
--   2. Open your project → SQL Editor → New query
--   3. Paste this whole file and click "Run"
--   4. Safe to run more than once.
--
-- This creates the tables, turns on Row Level Security, and creates the public
-- image storage bucket used by the Before/After gallery.
-- ===========================================================================

create extension if not exists pgcrypto;

-- ---------------------------------------------------------------------------
-- TABLES
-- ---------------------------------------------------------------------------

-- Contact form submissions (the "Quote Requests" inbox)
create table if not exists quote_requests (
  id uuid default gen_random_uuid() primary key,
  name text,
  phone text,
  service text,
  message text,
  created_at timestamptz default now()
);

-- Before / After projects shown in the "Our Work" section
create table if not exists projects (
  id uuid default gen_random_uuid() primary key,
  title text,
  before_url text,
  after_url text,
  display_order int default 0,
  created_at timestamptz default now()
);

-- ---------------------------------------------------------------------------
-- ROW LEVEL SECURITY
-- Visitors (anon key) can submit the form and see published projects.
-- Only a logged-in admin (authenticated) can read leads or manage projects.
-- ---------------------------------------------------------------------------

alter table quote_requests enable row level security;
alter table projects       enable row level security;

-- quote_requests: anyone can submit; only admins can read/delete
drop policy if exists quote_insert on quote_requests;
create policy quote_insert on quote_requests
  for insert with check (true);
drop policy if exists quote_read on quote_requests;
create policy quote_read on quote_requests
  for select to authenticated using (true);
drop policy if exists quote_delete on quote_requests;
create policy quote_delete on quote_requests
  for delete to authenticated using (true);

-- projects: everyone reads; only admins add/remove
drop policy if exists projects_read on projects;
create policy projects_read on projects
  for select using (true);
drop policy if exists projects_write on projects;
create policy projects_write on projects
  for all to authenticated using (true) with check (true);

-- ---------------------------------------------------------------------------
-- STORAGE: public bucket for project photos
-- ---------------------------------------------------------------------------

insert into storage.buckets (id, name, public)
values ('public', 'public', true)
on conflict (id) do update set public = true;

drop policy if exists "public read images" on storage.objects;
create policy "public read images" on storage.objects
  for select using (bucket_id = 'public');

drop policy if exists "admin upload images" on storage.objects;
create policy "admin upload images" on storage.objects
  for insert to authenticated with check (bucket_id = 'public');

drop policy if exists "admin update images" on storage.objects;
create policy "admin update images" on storage.objects
  for update to authenticated using (bucket_id = 'public');

drop policy if exists "admin delete images" on storage.objects;
create policy "admin delete images" on storage.objects
  for delete to authenticated using (bucket_id = 'public');

-- ---------------------------------------------------------------------------
-- DONE.
-- Next: Authentication → Users → "Add user" (tick "Auto Confirm User"),
-- create the owner's login, and put that email in NEXT_PUBLIC_ADMIN_EMAILS.
-- ---------------------------------------------------------------------------
