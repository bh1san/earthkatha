-- =============================================================================
-- EARTHKATHA.COM — Migration 0001: Initial Relational Schema
-- Target: Supabase PostgreSQL 15+
-- Features: Bilingual parent/translation model, full-text + Nepali pg_trgm
--           search indexing, strict relational integrity, zero binary blobs.
-- =============================================================================

-- Extensions
create extension if not exists "pgcrypto";
create extension if not exists "pg_trgm";

-- Enums
do $$ begin
  create type public.app_role as enum ('super_admin', 'editor', 'reporter');
exception when duplicate_object then null; end $$;

do $$ begin
  create type public.article_status as enum (
    'draft',
    'pending_review',
    'scheduled',
    'published',
    'archived'
  );
exception when duplicate_object then null; end $$;

do $$ begin
  create type public.locale_code as enum ('en', 'np');
exception when duplicate_object then null; end $$;

do $$ begin
  create type public.campaign_status as enum ('active', 'paused', 'scheduled', 'ended');
exception when duplicate_object then null; end $$;

-- Timestamp trigger helper
create or replace function public.handle_updated_at()
returns trigger
language plpgsql
as $$
begin
  new.updated_at = timezone('utc', now());
  return new;
end;
$$;

-- 1. roles (reference catalog)
create table if not exists public.roles (
  code public.app_role primary key,
  label text not null,
  description text not null,
  created_at timestamptz not null default timezone('utc', now())
);

-- 2. profiles (1:1 with auth.users — authoritative source of user role)
create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  email text not null unique,
  full_name text not null default '',
  role public.app_role not null default 'reporter' references public.roles(code),
  avatar_url text,
  is_active boolean not null default true,
  last_active_at timestamptz,
  created_at timestamptz not null default timezone('utc', now()),
  updated_at timestamptz not null default timezone('utc', now())
);

create trigger trg_profiles_updated_at
  before update on public.profiles
  for each row execute function public.handle_updated_at();

-- Auto-create profile strictly as 'reporter' (never trusts client metadata)
create or replace function public.handle_new_auth_user()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
begin
  insert into public.profiles (id, email, full_name, role)
  values (
    new.id,
    coalesce(new.email, ''),
    coalesce(new.raw_user_meta_data ->> 'full_name', ''),
    'reporter'
  )
  on conflict (id) do nothing;
  return new;
end;
$$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute function public.handle_new_auth_user();

-- 3. categories
create table if not exists public.categories (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,
  name_en text not null,
  name_np text not null,
  description_en text not null default '',
  description_np text not null default '',
  display_order integer not null default 0,
  featured_in_nav boolean not null default false,
  created_at timestamptz not null default timezone('utc', now()),
  updated_at timestamptz not null default timezone('utc', now())
);

create trigger trg_categories_updated_at
  before update on public.categories
  for each row execute function public.handle_updated_at();

-- 4. tags
create table if not exists public.tags (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,
  name_en text not null,
  name_np text,
  created_at timestamptz not null default timezone('utc', now())
);

-- 5. authors (public editorial bylines — separate from auth accounts if desired)
create table if not exists public.authors (
  id uuid primary key default gen_random_uuid(),
  profile_id uuid references public.profiles(id) on delete set null,
  slug text not null unique,
  name_en text not null,
  name_np text not null,
  role_title_en text not null default '',
  role_title_np text not null default '',
  bio_en text not null default '',
  bio_np text not null default '',
  avatar_url text,
  email text,
  social_x text,
  social_linkedin text,
  is_active boolean not null default true,
  created_at timestamptz not null default timezone('utc', now()),
  updated_at timestamptz not null default timezone('utc', now())
);

create trigger trg_authors_updated_at
  before update on public.authors
  for each row execute function public.handle_updated_at();

-- 6. media (Cloudflare R2 metadata only — NEVER store large binaries in Postgres)
create table if not exists public.media (
  id uuid primary key default gen_random_uuid(),
  storage_key text not null unique,
  public_url text not null,
  mime_type text not null,
  size_bytes bigint not null check (size_bytes >= 0),
  width integer,
  height integer,
  alt_text_en text not null default '',
  alt_text_np text not null default '',
  caption_en text,
  caption_np text,
  credit text,
  uploaded_by uuid references public.profiles(id) on delete set null,
  created_at timestamptz not null default timezone('utc', now()),
  updated_at timestamptz not null default timezone('utc', now())
);

create trigger trg_media_updated_at
  before update on public.media
  for each row execute function public.handle_updated_at();

-- 7. articles (parent editorial record shared across EN & NP editions)
create table if not exists public.articles (
  id uuid primary key default gen_random_uuid(),
  category_id uuid not null references public.categories(id) on delete restrict,
  author_id uuid not null references public.authors(id) on delete restrict,
  editor_id uuid references public.profiles(id) on delete set null,
  created_by uuid references public.profiles(id) on delete set null,
  featured_media_id uuid references public.media(id) on delete set null,
  status public.article_status not null default 'draft',
  is_breaking boolean not null default false,
  is_featured boolean not null default false,
  is_sponsored boolean not null default false,
  is_sample_content boolean not null default false,
  youtube_url text,
  source_reference text,
  correction_note_en text,
  correction_note_np text,
  corrected_at timestamptz,
  view_count bigint not null default 0 check (view_count >= 0),
  published_at timestamptz,
  scheduled_at timestamptz,
  created_at timestamptz not null default timezone('utc', now()),
  updated_at timestamptz not null default timezone('utc', now())
);

create index if not exists idx_articles_status_published
  on public.articles (status, published_at desc)
  where status = 'published';

create index if not exists idx_articles_category_status
  on public.articles (category_id, status, published_at desc);

create index if not exists idx_articles_breaking
  on public.articles (published_at desc)
  where status = 'published' and is_breaking = true;

create index if not exists idx_articles_featured
  on public.articles (published_at desc)
  where status = 'published' and is_featured = true;

create index if not exists idx_articles_scheduled
  on public.articles (scheduled_at asc)
  where status = 'scheduled';

create trigger trg_articles_updated_at
  before update on public.articles
  for each row execute function public.handle_updated_at();

-- 8. article_translations (one row per language linked to parent article)
create table if not exists public.article_translations (
  id uuid primary key default gen_random_uuid(),
  article_id uuid not null references public.articles(id) on delete cascade,
  locale public.locale_code not null,
  slug text not null,
  headline text not null,
  subheadline text,
  summary text not null default '',
  body_html text not null default '',
  seo_title text,
  seo_description text,
  reading_time_minutes integer not null default 1 check (reading_time_minutes >= 1),
  search_vector tsvector generated always as (
    setweight(to_tsvector('simple', coalesce(headline, '')), 'A') ||
    setweight(to_tsvector('simple', coalesce(summary, '')), 'B') ||
    setweight(to_tsvector('simple', coalesce(body_html, '')), 'C')
  ) stored,
  created_at timestamptz not null default timezone('utc', now()),
  updated_at timestamptz not null default timezone('utc', now()),
  unique (article_id, locale),
  unique (locale, slug)
);

-- GIN full-text index (English/general) + trigram index (excellent for Nepali Devanagari)
create index if not exists idx_translations_fts
  on public.article_translations using gin (search_vector);

create index if not exists idx_translations_headline_trgm
  on public.article_translations using gin (headline gin_trgm_ops);

create index if not exists idx_translations_summary_trgm
  on public.article_translations using gin (summary gin_trgm_ops);

create trigger trg_translations_updated_at
  before update on public.article_translations
  for each row execute function public.handle_updated_at();

-- 9. article_tags
create table if not exists public.article_tags (
  article_id uuid not null references public.articles(id) on delete cascade,
  tag_id uuid not null references public.tags(id) on delete cascade,
  primary key (article_id, tag_id)
);

-- 10. article_media (gallery & inline media placements)
create table if not exists public.article_media (
  id uuid primary key default gen_random_uuid(),
  article_id uuid not null references public.articles(id) on delete cascade,
  media_id uuid not null references public.media(id) on delete cascade,
  placement text not null default 'gallery' check (placement in ('gallery', 'inline')),
  display_order integer not null default 0,
  created_at timestamptz not null default timezone('utc', now())
);

-- 11. videos
create table if not exists public.videos (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,
  category_id uuid references public.categories(id) on delete set null,
  thumbnail_media_id uuid references public.media(id) on delete set null,
  title_en text not null,
  title_np text not null,
  description_en text not null default '',
  description_np text not null default '',
  youtube_id text,
  direct_video_url text,
  stream_uid text, -- Reserved for Cloudflare Stream / Mux adaptive streaming
  duration_seconds integer not null default 0 check (duration_seconds >= 0),
  is_featured boolean not null default false,
  is_published boolean not null default false,
  view_count bigint not null default 0,
  published_at timestamptz,
  created_at timestamptz not null default timezone('utc', now()),
  updated_at timestamptz not null default timezone('utc', now())
);

create trigger trg_videos_updated_at
  before update on public.videos
  for each row execute function public.handle_updated_at();

-- 12. article_views (daily/time-window analytics without storing raw PII IPs)
create table if not exists public.article_views (
  id uuid primary key default gen_random_uuid(),
  article_id uuid not null references public.articles(id) on delete cascade,
  locale public.locale_code not null default 'en',
  viewed_at timestamptz not null default timezone('utc', now())
);

create index if not exists idx_article_views_article_time
  on public.article_views (article_id, viewed_at desc);

-- 13. advertisements
create table if not exists public.advertisements (
  id uuid primary key default gen_random_uuid(),
  slot_key text not null unique,
  label text not null,
  provider text not null default 'adsense' check (provider in ('adsense', 'direct', 'house')),
  unit_id text,
  dimensions text not null default 'responsive',
  enabled boolean not null default false,
  updated_by uuid references public.profiles(id) on delete set null,
  updated_at timestamptz not null default timezone('utc', now())
);

-- 14. sponsored_campaigns
create table if not exists public.sponsored_campaigns (
  id uuid primary key default gen_random_uuid(),
  advertiser_name text not null,
  campaign_name text not null,
  article_id uuid references public.articles(id) on delete set null,
  banner_media_id uuid references public.media(id) on delete set null,
  destination_url text not null,
  starts_at date not null,
  ends_at date not null,
  click_count bigint not null default 0,
  status public.campaign_status not null default 'scheduled',
  created_at timestamptz not null default timezone('utc', now()),
  updated_at timestamptz not null default timezone('utc', now()),
  check (ends_at >= starts_at)
);

-- 15. newsletter_subscribers
create table if not exists public.newsletter_subscribers (
  id uuid primary key default gen_random_uuid(),
  email text not null unique,
  locale public.locale_code not null default 'en',
  status text not null default 'subscribed' check (status in ('subscribed', 'unsubscribed')),
  subscribed_at timestamptz not null default timezone('utc', now()),
  unsubscribed_at timestamptz
);

-- 16. activity_logs (audit trail for sensitive administrative operations)
create table if not exists public.activity_logs (
  id uuid primary key default gen_random_uuid(),
  actor_id uuid references public.profiles(id) on delete set null,
  actor_role public.app_role,
  action text not null,
  target_type text not null,
  target_id text,
  metadata jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default timezone('utc', now())
);

create index if not exists idx_activity_logs_created
  on public.activity_logs (created_at desc);

-- 17. site_settings (non-secret public & editorial config)
create table if not exists public.site_settings (
  key text primary key,
  value jsonb not null default '{}'::jsonb,
  is_public boolean not null default false,
  updated_by uuid references public.profiles(id) on delete set null,
  updated_at timestamptz not null default timezone('utc', now())
);
