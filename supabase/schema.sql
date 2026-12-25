-- ==============================================================================
-- Skillwick AI - Supabase PostgreSQL Schema & Row Level Security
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
revoke all on table public.profiles from anon;
revoke all on table public.prompts from anon;
grant usage on schema public to anon, authenticated;
grant select, insert, update, delete on table public.profiles to authenticated;
grant select, insert, update, delete on table public.prompts to authenticated;

-- ------------------------------------------------------------------------------
-- 5. Skillwick Skills Hub Tables (Skills, Versions, Import Logs)
-- ------------------------------------------------------------------------------
create table if not exists public.skills (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  slug text not null,
  name text not null,
  description text not null default '',
  category text not null default 'General',
  target_agent text not null default 'Universal',
  supported_agents jsonb not null default '[]'::jsonb,
  tags jsonb not null default '[]'::jsonb,
  origin_type text not null default 'created'
    check (origin_type in ('created', 'imported_rewritten', 'generated', 'imported_raw')),
  rewrite_mode text
    check (rewrite_mode is null or rewrite_mode in ('basic', 'professional', 'advanced', 'custom')),
  skill_md text not null,
  supporting_files jsonb not null default '[]'::jsonb,
  structured_sections jsonb not null default '{}'::jsonb,
  original_source_name text,
  original_source_url text,
  original_repo_url text,
  original_author text,
  original_license text,
  attribution_text text,
  quality_score integer,
  safety_warnings jsonb not null default '[]'::jsonb,
  version_number integer not null default 1,
  is_favorite boolean not null default false,
  is_archived boolean not null default false,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

alter table public.skills enable row level security;

drop policy if exists "Users can view own skills" on public.skills;
create policy "Users can view own skills"
  on public.skills
  for select
  using (auth.uid() = user_id);

drop policy if exists "Users can insert own skills" on public.skills;
create policy "Users can insert own skills"
  on public.skills
  for insert
  with check (auth.uid() = user_id);

drop policy if exists "Users can update own skills" on public.skills;
create policy "Users can update own skills"
  on public.skills
  for update
  using (auth.uid() = user_id)
  with check (auth.uid() = user_id);

drop policy if exists "Users can delete own skills" on public.skills;
create policy "Users can delete own skills"
  on public.skills
  for delete
  using (auth.uid() = user_id);

create unique index if not exists skills_user_slug_uidx
  on public.skills (user_id, slug);

create index if not exists skills_user_created_idx
  on public.skills (user_id, created_at desc);

create index if not exists skills_user_favorite_idx
  on public.skills (user_id, is_favorite)
  where is_favorite = true;

create index if not exists skills_user_origin_idx
  on public.skills (user_id, origin_type);

drop trigger if exists set_skills_updated_at on public.skills;
create trigger set_skills_updated_at
  before update on public.skills
  for each row execute function public.handle_updated_at();

create table if not exists public.skill_versions (
  id uuid primary key default gen_random_uuid(),
  skill_id uuid not null references public.skills(id) on delete cascade,
  user_id uuid not null references auth.users(id) on delete cascade,
  version_number integer not null,
  name text not null,
  description text not null default '',
  skill_md text not null,
  supporting_files jsonb not null default '[]'::jsonb,
  change_note text not null default '',
  created_at timestamptz not null default now()
);

alter table public.skill_versions enable row level security;

drop policy if exists "Users can view own skill versions" on public.skill_versions;
create policy "Users can view own skill versions"
  on public.skill_versions
  for select
  using (auth.uid() = user_id);

drop policy if exists "Users can insert own skill versions" on public.skill_versions;
create policy "Users can insert own skill versions"
  on public.skill_versions
  for insert
  with check (auth.uid() = user_id);

drop policy if exists "Users can delete own skill versions" on public.skill_versions;
create policy "Users can delete own skill versions"
  on public.skill_versions
  for delete
  using (auth.uid() = user_id);

create index if not exists skill_versions_skill_ver_idx
  on public.skill_versions (skill_id, version_number desc);

create table if not exists public.skill_import_logs (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  source_type text not null
    check (source_type in ('mdskills', 'github', 'file', 'manual')),
  original_name text not null,
  original_url text,
  original_license text,
  transformed_skill_id uuid references public.skills(id) on delete set null,
  transformed_name text,
  rewrite_mode text,
  status text not null default 'completed'
    check (status in ('completed', 'failed', 'skipped')),
  created_at timestamptz not null default now()
);

alter table public.skill_import_logs enable row level security;

drop policy if exists "Users can view own import logs" on public.skill_import_logs;
create policy "Users can view own import logs"
  on public.skill_import_logs
  for select
  using (auth.uid() = user_id);

drop policy if exists "Users can insert own import logs" on public.skill_import_logs;
create policy "Users can insert own import logs"
  on public.skill_import_logs
  for insert
  with check (auth.uid() = user_id);

create index if not exists skill_import_logs_user_created_idx
  on public.skill_import_logs (user_id, created_at desc);

revoke all on table public.skills from anon;
revoke all on table public.skill_versions from anon;
revoke all on table public.skill_import_logs from anon;
grant select, insert, update, delete on table public.skills to authenticated;
grant select, insert, update, delete on table public.skill_versions to authenticated;
grant select, insert on table public.skill_import_logs to authenticated;
