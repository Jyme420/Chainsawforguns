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

-- Student portal: job leads from driving for dollars, local bidding, and the community page.
-- Only the server reads and writes these tables; it checks who is allowed before every action.
alter table public.profiles add column if not exists city text;
alter table public.profiles add column if not exists state text;
alter table public.profiles add column if not exists country text;
alter table public.profiles add column if not exists zip text;

create table if not exists public.job_leads (
  id bigint generated always as identity primary key,
  seller_id uuid not null references public.profiles(id) on delete cascade,
  title text not null check (char_length(title) between 3 and 80),
  description text not null check (char_length(description) between 10 and 2000),
  job_type text not null default 'removal' check (job_type in ('removal','trim','deadwood','storm','stump','other')),
  city text not null,
  state text not null,
  country text not null default 'US',
  zip text,
  address text not null,            -- private: only the seller, the winner and the admin see it
  contact text,                     -- private: homeowner name / phone, if the seller has it
  min_bid_cents integer not null default 0 check (min_bid_cents between 0 and 10000000),
  ends_at timestamptz not null,
  status text not null default 'open' check (status in ('open','won','no_bids','cancelled')),
  winner_id uuid references public.profiles(id) on delete set null,
  winning_bid_cents integer,
  created_at timestamptz not null default now()
);
create index if not exists job_leads_area_idx on public.job_leads (country, state, status);

create table if not exists public.job_lead_photos (
  id bigint generated always as identity primary key,
  lead_id bigint not null references public.job_leads(id) on delete cascade,
  path text not null,
  created_at timestamptz not null default now()
);

create table if not exists public.job_bids (
  id bigint generated always as identity primary key,
  lead_id bigint not null references public.job_leads(id) on delete cascade,
  bidder_id uuid not null references public.profiles(id) on delete cascade,
  amount_cents integer not null check (amount_cents between 100 and 10000000),
  created_at timestamptz not null default now()
);
create index if not exists job_bids_lead_idx on public.job_bids (lead_id, amount_cents desc);

create table if not exists public.community_posts (
  id bigint generated always as identity primary key,
  author_id uuid not null references public.profiles(id) on delete cascade,
  body text not null check (char_length(body) between 1 and 3000),
  photo_path text,
  created_at timestamptz not null default now()
);
create table if not exists public.community_comments (
  id bigint generated always as identity primary key,
  post_id bigint not null references public.community_posts(id) on delete cascade,
  author_id uuid not null references public.profiles(id) on delete cascade,
  body text not null check (char_length(body) between 1 and 1000),
  created_at timestamptz not null default now()
);

alter table public.job_leads enable row level security;
alter table public.job_lead_photos enable row level security;
alter table public.job_bids enable row level security;
alter table public.community_posts enable row level security;
alter table public.community_comments enable row level security;
grant select, insert, update, delete on public.job_leads, public.job_lead_photos, public.job_bids,
  public.community_posts, public.community_comments to service_role;

-- Paying for won leads through Stripe. The site collects the winning bid, keeps its fee,
-- and sends the rest to the seller's Stripe payout account (Stripe Connect).
alter table public.profiles add column if not exists stripe_account_id text;
alter table public.job_leads add column if not exists pay_by timestamptz;
alter table public.job_leads add column if not exists paid_at timestamptz;
alter table public.job_leads add column if not exists stripe_session_id text;
alter table public.job_leads add column if not exists charge_id text;
alter table public.job_leads add column if not exists fee_cents integer;
alter table public.job_leads add column if not exists paid_out_at timestamptz;
alter table public.job_leads add column if not exists transfer_id text;

-- Private bucket for lead and community photos. Students see them through short-lived links.
insert into storage.buckets (id, name, public) values ('portal', 'portal', false)
  on conflict (id) do nothing;

-- Course applications: everyone applies and is approved by the admin before they can buy the course.
create table if not exists public.course_applications (
  user_id uuid primary key references public.profiles(id) on delete cascade,
  status text not null default 'pending' check (status in ('pending','approved','declined')),
  goal text not null check (goal in ('saw','nosaw','sales','unsure')),
  experience text not null check (experience in ('none','some','pro')),
  city text,
  state text,
  phone text,
  why text not null check (char_length(why) between 10 and 2000),
  commitment text not null check (commitment in ('weekends','parttime','fulltime')),
  created_at timestamptz not null default now(),
  reviewed_at timestamptz
);
alter table public.course_applications enable row level security;
grant select, insert, update, delete on public.course_applications to service_role;

-- Who is on the site right now (city-level location from Cloudflare; no IP addresses are stored).
create table if not exists public.live_sessions (
  sid text primary key,
  path text,
  city text,
  region text,
  country text,
  lat double precision,
  lon double precision,
  first_seen timestamptz not null default now(),
  last_seen timestamptz not null default now()
);
create index if not exists live_sessions_seen_idx on public.live_sessions (last_seen desc);
alter table public.live_sessions enable row level security;
grant select, insert, update, delete on public.live_sessions to service_role;

-- Widowmaker Run plays: 3 free games, then $1 buys 3 more.
create table if not exists public.game_credits (
  user_id uuid primary key references public.profiles(id) on delete cascade,
  free_used integer not null default 0,
  credits integer not null default 0 check (credits >= 0),
  updated_at timestamptz not null default now()
);
create table if not exists public.game_credit_purchases (
  stripe_session_id text primary key,
  user_id uuid not null references public.profiles(id) on delete cascade,
  plays integer not null,
  amount_cents integer not null,
  created_at timestamptz not null default now()
);
alter table public.game_credits enable row level security;
alter table public.game_credit_purchases enable row level security;
grant select, insert, update, delete on public.game_credits, public.game_credit_purchases to service_role;

-- Widowmaker Run app: $1 one-time purchase for unlimited play (installable app, works offline).
create table if not exists public.game_owners (
  user_id uuid primary key references public.profiles(id) on delete cascade,
  stripe_session_id text unique,
  amount_cents integer not null default 0,
  created_at timestamptz not null default now()
);
alter table public.game_owners enable row level security;
grant select, insert, update, delete on public.game_owners to service_role;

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

-- Game sign-up (after the free game) asks for last name too.
alter table public.leads add column if not exists last_name text;

-- Community likes (heart button).
create table if not exists public.community_likes (
  post_id bigint not null references public.community_posts(id) on delete cascade,
  user_id uuid not null references public.profiles(id) on delete cascade,
  created_at timestamptz not null default now(),
  primary key (post_id, user_id)
);
alter table public.community_likes enable row level security;
grant select, insert, update, delete on public.community_likes to service_role;
