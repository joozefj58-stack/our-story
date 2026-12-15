-- ونسة وتحدي: إعداد أولي لقاعدة البيانات (Supabase)
-- نفّذ هذا الملف في SQL Editor داخل مشروع Supabase.
create table if not exists public.game_profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  display_name text not null default 'لاعب',
  avatar text not null default '😎',
  points integer not null default 0,
  wins integer not null default 0,
  created_at timestamptz not null default now()
);
alter table public.game_profiles enable row level security;
create policy "profiles readable by everyone" on public.game_profiles for select using (true);
create policy "users insert own profile" on public.game_profiles for insert with check (auth.uid() = id);
create policy "users update own profile" on public.game_profiles for update using (auth.uid() = id);

create table if not exists public.game_results (
  id bigint generated always as identity primary key,
  user_id uuid references auth.users(id) on delete cascade,
  game_id text not null,
  result text not null,
  points integer not null default 0,
  created_at timestamptz not null default now()
);
alter table public.game_results enable row level security;
create policy "results readable" on public.game_results for select using (true);
create policy "users add own results" on public.game_results for insert with check (auth.uid() = user_id);

-- الغرف الحية تستخدم Supabase Realtime Broadcast/Presence عبر قنوات خاصة.
-- لا تخزن مفاتيح service_role في المتصفح. استخدم anon/publishable key فقط.
