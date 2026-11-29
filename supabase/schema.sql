-- ==============================================================================
-- PromptX AI - Supabase PostgreSQL Schema & Row Level Security
-- Run this script in your Supabase Project SQL Editor.
-- ==============================================================================

-- Enable UUID generation extension if not already active
create extension if not exists "pgcrypto";

-- ------------------------------------------------------------------------------
-- 1. User Profiles Table
-- ------------------------------------------------------------------------------
create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  email text,
  full_name text,
  avatar_url text,
  theme_preference text not null default 'dark' check (theme_preference in ('dark', 'light', 'system')),
  default_mode text not null default 'professional',
  default_platform text not null default 'universal',
  default_detail text not null default 'balanced',
  save_history_enabled boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

alter table public.profiles enable row level security;

drop policy if exists "Users can view own profile" on public.profiles;
create policy "Users can view own profile"
  on public.profiles for select
  using (auth.uid() = id);

drop policy if exists "Users can insert own profile" on public.profiles;
create policy "Users can insert own profile"
  on public.profiles for insert
  with check (auth.uid() = id);

drop policy if exists "Users can update own profile" on public.profiles;
create policy "Users can update own profile"
  on public.profiles for update
  using (auth.uid() = id)
  with check (auth.uid() = id);

drop policy if exists "Users can delete own profile" on public.profiles;
create policy "Users can delete own profile"
  on public.profiles for delete
  using (auth.uid() = id);

-- ------------------------------------------------------------------------------
-- 2. Prompts Table (History, Saved Prompts, Favorites)
-- ------------------------------------------------------------------------------
create table if not exists public.prompts (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  title text not null,
  original_input text not null,
  enhanced_prompt text not null,
  mode text not null default 'professional',
  platform text not null default 'universal',
  detail_level text not null default 'balanced',
  workflow_type text not null default 'create' check (workflow_type in ('create', 'improve')),
  category text not null default 'General',
  detected_intent text,
  improvements jsonb not null default '[]'::jsonb,
  alternatives jsonb not null default '[]'::jsonb,
  is_saved boolean not null default false,
  is_favorite boolean not null default false,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

alter table public.prompts enable row level security;

drop policy if exists "Users can view own prompts" on public.prompts;
create policy "Users can view own prompts"
  on public.prompts for select
  using (auth.uid() = user_id);

drop policy if exists "Users can insert own prompts" on public.prompts;
create policy "Users can insert own prompts"
  on public.prompts for insert
  with check (auth.uid() = user_id);

drop policy if exists "Users can update own prompts" on public.prompts;
create policy "Users can update own prompts"
  on public.prompts for update
  using (auth.uid() = user_id)
  with check (auth.uid() = user_id);

drop policy if exists "Users can delete own prompts" on public.prompts;
create policy "Users can delete own prompts"
  on public.prompts for delete
  using (auth.uid() = user_id);

-- Indexes for fast dashboard queries
create index if not exists prompts_user_created_idx
  on public.prompts (user_id, created_at desc);

create index if not exists prompts_user_saved_idx
  on public.prompts (user_id, is_saved)
  where is_saved = true;

create index if not exists prompts_user_favorite_idx
  on public.prompts (user_id, is_favorite)
  where is_favorite = true;

create index if not exists prompts_user_category_idx
  on public.prompts (user_id, category);

-- ------------------------------------------------------------------------------
-- 3. Automatic updated_at & Profile Creation Triggers
-- ------------------------------------------------------------------------------
create or replace function public.handle_updated_at()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

drop trigger if exists set_profiles_updated_at on public.profiles;
create trigger set_profiles_updated_at
  before update on public.profiles
  for each row execute function public.handle_updated_at();

drop trigger if exists set_prompts_updated_at on public.prompts;
create trigger set_prompts_updated_at
  before update on public.prompts
  for each row execute function public.handle_updated_at();

create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
begin
  insert into public.profiles (id, email, full_name, avatar_url)
  values (
    new.id,
    new.email,
    coalesce(new.raw_user_meta_data->>'full_name', new.raw_user_meta_data->>'name', ''),
    coalesce(new.raw_user_meta_data->>'avatar_url', '')
  )
  on conflict (id) do nothing;
  return new;
end;
$$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute function public.handle_new_user();

-- ------------------------------------------------------------------------------
-- 4. Table Privileges for Authenticated Role (RLS enforces row ownership)
-- ------------------------------------------------------------------------------
grant usage on schema public to anon, authenticated;
grant select, insert, update, delete on table public.profiles to authenticated;
grant select, insert, update, delete on table public.prompts to authenticated;
