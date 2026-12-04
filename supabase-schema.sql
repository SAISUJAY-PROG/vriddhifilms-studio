-- VriddhiFilms Studio — Supabase database schema
-- Run this once in the Supabase Dashboard → SQL Editor → New query → Run.
-- It creates the bookings table and locks it down with Row Level Security:
-- a signed-in user can only insert and see their OWN bookings.

create table if not exists public.bookings (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references auth.users(id) on delete cascade not null,
  ref text not null,            -- booking reference, e.g. VF-482913
  name text not null,
  phone text not null,
  email text not null,
  event text not null,          -- e.g. Traditional Wedding, Gold Album
  event_date date not null,
  slot text not null,           -- e.g. Morning (6 AM – 12 PM)
  place text,
  guests text,
  notes text,
  created_at timestamptz not null default now()
);

create index if not exists bookings_user_id_idx on public.bookings (user_id);

alter table public.bookings enable row level security;

drop policy if exists "Users can insert their own bookings" on public.bookings;
create policy "Users can insert their own bookings"
  on public.bookings for insert
  with check (auth.uid() = user_id);

drop policy if exists "Users can view their own bookings" on public.bookings;
create policy "Users can view their own bookings"
  on public.bookings for select
  using (auth.uid() = user_id);

-- Tables created by raw SQL get NO role grants by default, so without this
-- even a signed-in user gets "permission denied for table bookings" (42501).
-- RLS still decides who sees what: anonymous users get nothing, because
-- auth.uid() is null for them and both policies above fail.
grant select, insert on table public.bookings to authenticated;

-- Owner view: the studio owner's account can see EVERY booking on the
-- website's Bookings page (bookings.html). Customers still only see their
-- own. Add the studio owner's email here to give them access too — and
-- list the same email(s) in ADMIN_EMAILS in supabase-config.js.
drop policy if exists "Owner can view all bookings" on public.bookings;
create policy "Owner can view all bookings"
  on public.bookings for select
  using (auth.jwt() ->> 'email' = 'psaisujay0420@gmail.com');
