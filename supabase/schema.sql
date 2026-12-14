-- Trees Into Cashflow database. Paste all of this into Supabase > SQL Editor and click Run.

-- Every login gets a profile. role is 'student' or 'admin'.
create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  email text not null,
  full_name text,
  role text not null default 'student' check (role in ('student','admin')),
  agreed_disclaimer_at timestamptz,
  created_at timestamptz not null default now()
);

-- What each student owns. Written by Stripe payments or by the admin.
create table if not exists public.purchases (
  id bigint generated always as identity primary key,
  user_id uuid not null references public.profiles(id) on delete cascade,
  product_id text not null check (product_id in ('course','guide')),
  amount_cents integer not null default 0,
  source text not null default 'stripe' check (source in ('stripe','admin')),
  stripe_session_id text unique,
  revoked_at timestamptz,
  created_at timestamptz not null default now()
);
create index if not exists purchases_user_idx on public.purchases(user_id);

-- Course and guide content. video_path points to a file in the private "lessons" storage bucket.
create table if not exists public.lessons (
  id bigint generated always as identity primary key,
  product_id text not null check (product_id in ('course','guide')),
  module text not null,
  position integer not null default 0,
  title text not null,
  description text,
  body text,
  video_path text,
  created_at timestamptz not null default now()
);

-- Helpers used by the security rules below.
create or replace function public.is_admin() returns boolean
language sql stable security definer set search_path = public as $$
  select exists (select 1 from public.profiles where id = auth.uid() and role = 'admin');
$$;

create or replace function public.owns(p text) returns boolean
language sql stable security definer set search_path = public as $$
  select exists (select 1 from public.purchases
                 where user_id = auth.uid() and product_id = p and revoked_at is null);
$$;

-- Make a profile when someone signs up.
create or replace function public.handle_new_user() returns trigger
language plpgsql security definer set search_path = public as $$
begin
  insert into public.profiles (id, email, full_name, agreed_disclaimer_at)
  values (new.id, new.email, new.raw_user_meta_data->>'full_name',
          case when (new.raw_user_meta_data->>'agreed_disclaimer') = 'true' then now() end);
  return new;
end $$;
drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created after insert on auth.users
  for each row execute function public.handle_new_user();

-- Students can't make themselves admin.
create or replace function public.protect_role() returns trigger
language plpgsql security definer set search_path = public as $$
begin
  if new.role is distinct from old.role and not public.is_admin() and auth.uid() is not null then
    raise exception 'Only an admin can change roles';
  end if;
  return new;
end $$;
drop trigger if exists protect_role on public.profiles;
create trigger protect_role before update on public.profiles
  for each row execute function public.protect_role();

-- Row level security: students see only their own things; the admin sees everything.
alter table public.profiles enable row level security;
alter table public.purchases enable row level security;
alter table public.lessons enable row level security;

drop policy if exists "own profile or admin" on public.profiles;
create policy "own profile or admin" on public.profiles for select using (id = auth.uid() or public.is_admin());
drop policy if exists "update own profile or admin" on public.profiles;
create policy "update own profile or admin" on public.profiles for update using (id = auth.uid() or public.is_admin());

drop policy if exists "own purchases or admin" on public.purchases;
create policy "own purchases or admin" on public.purchases for select using (user_id = auth.uid() or public.is_admin());
drop policy if exists "admin manages purchases" on public.purchases;
create policy "admin manages purchases" on public.purchases for all using (public.is_admin()) with check (public.is_admin());

drop policy if exists "owners see lessons" on public.lessons;
create policy "owners see lessons" on public.lessons for select using (public.owns(product_id) or public.is_admin());
drop policy if exists "admin manages lessons" on public.lessons;
create policy "admin manages lessons" on public.lessons for all using (public.is_admin()) with check (public.is_admin());

-- Hat demand test. The hats show as buyable; "Buy now" logs a 'tried' row and shows "out of stock",
-- then people can leave an email ('email' row). No payment is taken. Only the admin can read it.
create table if not exists public.hat_interest (
  id bigint generated always as identity primary key,
  stage text not null default 'email' check (stage in ('tried','email')),
  email text,
  style text not null,
  color text not null,
  band text not null,
  size text not null,
  qty integer not null default 1 check (qty between 1 and 20),
  created_at timestamptz not null default now()
);
alter table public.hat_interest enable row level security;
drop policy if exists "admin reads hat interest" on public.hat_interest;
create policy "admin reads hat interest" on public.hat_interest for select using (public.is_admin());

-- Support messages from the "Need help?" popup. Only the admin can read them.
create table if not exists public.support_messages (
  id bigint generated always as identity primary key,
  name text,
  email text not null,
  topic text not null default 'other' check (topic in ('course','login','payment','hats','other')),
  message text not null check (char_length(message) between 1 and 4000),
  page text,
  handled boolean not null default false,
  created_at timestamptz not null default now()
);
alter table public.support_messages enable row level security;
drop policy if exists "admin reads support" on public.support_messages;
create policy "admin reads support" on public.support_messages for select using (public.is_admin());
grant select, insert, update, delete on public.support_messages to service_role;
grant select on public.support_messages to authenticated;

-- Visitor sign-ups from the welcome popup (free starter gear checklist). Only the admin can read them.
create table if not exists public.leads (
  id bigint generated always as identity primary key,
  first_name text,
  email text not null,
  phone text,
  path text not null default 'unsure' check (path in ('saw','nosaw','sales','unsure')),
  experience text not null default 'none' check (experience in ('none','some','pro')),
  page text,
  created_at timestamptz not null default now()
);
create index if not exists leads_email_idx on public.leads (email);
alter table public.leads enable row level security;
drop policy if exists "admin reads leads" on public.leads;
create policy "admin reads leads" on public.leads for select using (public.is_admin());
grant select, insert, update, delete on public.leads to service_role;
grant select on public.leads to authenticated;

-- Widowmaker Run leaderboard. Logged-in players save their best score with a name and profile picture.
-- Only the server reads and writes it (students see the board through the site, not the database).
alter table public.profiles add column if not exists display_name text;
alter table public.profiles add column if not exists avatar_url text;
create table if not exists public.game_scores (
  user_id uuid primary key references public.profiles(id) on delete cascade,
  best integer not null default 0 check (best between 0 and 1000000),
  plays integer not null default 0,
  updated_at timestamptz not null default now()
);
alter table public.game_scores enable row level security;
grant select, insert, update, delete on public.game_scores to service_role;
-- Public bucket for profile pictures (small square photos).
insert into storage.buckets (id, name, public) values ('avatars', 'avatars', true)
  on conflict (id) do update set public = true;
-- The instructor's score to beat.
insert into public.game_scores (user_id, best)
  select id, 12450 from public.profiles where role = 'admin'
  on conflict (user_id) do update set best = greatest(public.game_scores.best, excluded.best);

-- Private bucket for lesson videos. Students get short-lived links from the app, never the files directly.
insert into storage.buckets (id, name, public) values ('lessons', 'lessons', false)
  on conflict (id) do nothing;

-- Starter lessons so the dashboard isn't empty. Edit titles and add videos from the admin page.
insert into public.lessons (product_id, module, position, title, description)
select * from (values
  ('course','Gear that keeps you alive',1,'Your starter gear list','Harness, ropes, helmet, carabiners. What to buy first and what to skip.'),
  ('course','Knots you will use every day',2,'Blake''s hitch and figure eight','Tie them, dress them, check them.'),
  ('course','Getting up the tree',3,'Throwline and your first ascent','Setting your line and getting off the ground safely.'),
  ('course','Moving around the canopy',4,'Limb walking and redirects','Staying tied in two ways while you move.'),
  ('course','Hand saw and pole saw work',5,'Clean pruning cuts','Deadwooding and pruning without a chainsaw.'),
  ('course','Rigging basics',6,'Lowering limbs safely','Working with your ground crew.'),
  ('course','Turning it into money',7,'Finding and pricing jobs','Getting paid for your climbing.'),
  ('guide','The "Six Figure" Tree Climber Guide',1,'Start here','How the guide is laid out.')
) as v(product_id, module, position, title, description)
where not exists (select 1 from public.lessons);

-- LAST STEP: make yourself the admin. Sign up on the site first, then run this with your email:
-- update public.profiles set role = 'admin' where email = 'you@example.com';
