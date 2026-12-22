-- =============================================================================
-- EARTHKATHA.COM — Migration 0002: Row Level Security (RLS) Policies
-- Principle: Deny by default. Anonymous readers see ONLY published public data.
--            Roles are read strictly from public.profiles via SECURITY DEFINER.
-- =============================================================================

-- Security-definer role lookup (cannot be spoofed by client metadata)
create or replace function public.current_user_role()
returns public.app_role
language sql
stable
security definer
set search_path = public
as $$
  select role from public.profiles where id = auth.uid() and is_active = true;
$$;

create or replace function public.is_staff()
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select exists (
    select 1 from public.profiles
    where id = auth.uid() and is_active = true
      and role in ('super_admin', 'editor', 'reporter')
  );
$$;

create or replace function public.is_editor_or_admin()
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select exists (
    select 1 from public.profiles
    where id = auth.uid() and is_active = true
      and role in ('super_admin', 'editor')
  );
$$;

create or replace function public.is_super_admin()
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select exists (
    select 1 from public.profiles
    where id = auth.uid() and is_active = true
      and role = 'super_admin'
  );
$$;

-- Safe atomic view counter RPC (callable by public without direct UPDATE access)
create or replace function public.record_article_view(p_article_id uuid, p_locale public.locale_code)
returns void
language plpgsql
security definer
set search_path = public
as $$
begin
  if exists (select 1 from public.articles where id = p_article_id and status = 'published') then
    insert into public.article_views (article_id, locale) values (p_article_id, p_locale);
    update public.articles set view_count = view_count + 1 where id = p_article_id;
  end if;
end;
$$;

-- Enable RLS on ALL 17 tables
alter table public.roles enable row level security;
alter table public.profiles enable row level security;
alter table public.categories enable row level security;
alter table public.tags enable row level security;
alter table public.authors enable row level security;
alter table public.media enable row level security;
alter table public.articles enable row level security;
alter table public.article_translations enable row level security;
alter table public.article_tags enable row level security;
alter table public.article_media enable row level security;
alter table public.videos enable row level security;
alter table public.article_views enable row level security;
alter table public.advertisements enable row level security;
alter table public.sponsored_campaigns enable row level security;
alter table public.newsletter_subscribers enable row level security;
alter table public.activity_logs enable row level security;
alter table public.site_settings enable row level security;

-- 1. roles
create policy "roles_read_staff" on public.roles for select using (public.is_staff());

-- 2. profiles
create policy "profiles_select_own_or_admin" on public.profiles
  for select using (id = auth.uid() or public.is_super_admin() or public.is_editor_or_admin());
create policy "profiles_update_admin_only" on public.profiles
  for update using (public.is_super_admin()) with check (public.is_super_admin());

-- 3. categories (public read, editor/admin write)
create policy "categories_public_read" on public.categories for select using (true);
create policy "categories_editor_manage" on public.categories
  for all using (public.is_editor_or_admin()) with check (public.is_editor_or_admin());

-- 4. tags (public read, staff insert, editor/admin manage)
create policy "tags_public_read" on public.tags for select using (true);
create policy "tags_staff_insert" on public.tags for insert with check (public.is_staff());
create policy "tags_editor_manage" on public.tags
  for update using (public.is_editor_or_admin()) with check (public.is_editor_or_admin());
create policy "tags_editor_delete" on public.tags for delete using (public.is_editor_or_admin());

-- 5. authors
create policy "authors_public_read" on public.authors for select using (is_active = true or public.is_staff());
create policy "authors_editor_manage" on public.authors
  for all using (public.is_editor_or_admin()) with check (public.is_editor_or_admin());

-- 6. media
create policy "media_public_read" on public.media for select using (true);
create policy "media_staff_insert" on public.media for insert with check (public.is_staff());
create policy "media_editor_manage" on public.media
  for update using (public.is_editor_or_admin() or uploaded_by = auth.uid())
  with check (public.is_editor_or_admin() or uploaded_by = auth.uid());
create policy "media_editor_delete" on public.media for delete using (public.is_editor_or_admin());

-- 7. articles
create policy "articles_public_published_read" on public.articles
  for select using (status = 'published' or public.is_editor_or_admin() or created_by = auth.uid());

create policy "articles_reporter_insert_draft" on public.articles
  for insert with check (
    public.is_staff()
    and (
      public.is_editor_or_admin()
      or (created_by = auth.uid() and status in ('draft', 'pending_review'))
    )
  );

create policy "articles_update_rbac" on public.articles
  for update using (
    public.is_editor_or_admin()
    or (created_by = auth.uid() and status in ('draft', 'pending_review'))
  )
  with check (
    public.is_editor_or_admin()
    or (created_by = auth.uid() and status in ('draft', 'pending_review'))
  );

create policy "articles_delete_admin_only" on public.articles
  for delete using (public.is_super_admin());

-- 8. article_translations (inherits visibility from parent article)
create policy "translations_select_visible_article" on public.article_translations
  for select using (
    exists (
      select 1 from public.articles a
      where a.id = article_id
        and (a.status = 'published' or public.is_editor_or_admin() or a.created_by = auth.uid())
    )
  );

create policy "translations_staff_write" on public.article_translations
  for all using (
    exists (
      select 1 from public.articles a
      where a.id = article_id
        and (public.is_editor_or_admin() or (a.created_by = auth.uid() and a.status in ('draft', 'pending_review')))
    )
  )
  with check (
    exists (
      select 1 from public.articles a
      where a.id = article_id
        and (public.is_editor_or_admin() or (a.created_by = auth.uid() and a.status in ('draft', 'pending_review')))
    )
  );

-- 9 & 10. article_tags & article_media
create policy "article_tags_public_read" on public.article_tags for select using (true);
create policy "article_tags_staff_write" on public.article_tags
  for all using (public.is_staff()) with check (public.is_staff());

create policy "article_media_public_read" on public.article_media for select using (true);
create policy "article_media_staff_write" on public.article_media
  for all using (public.is_staff()) with check (public.is_staff());

-- 11. videos
create policy "videos_public_read" on public.videos
  for select using (is_published = true or public.is_staff());
create policy "videos_editor_manage" on public.videos
  for all using (public.is_editor_or_admin()) with check (public.is_editor_or_admin());

-- 12. article_views (read staff only; public increments via RPC)
create policy "views_read_staff_only" on public.article_views
  for select using (public.is_editor_or_admin());

-- 13. advertisements
create policy "ads_public_enabled_read" on public.advertisements
  for select using (enabled = true or public.is_super_admin());
create policy "ads_admin_manage" on public.advertisements
  for all using (public.is_super_admin()) with check (public.is_super_admin());

-- 14. sponsored_campaigns
create policy "campaigns_public_active_read" on public.sponsored_campaigns
  for select using (status = 'active' or public.is_super_admin());
create policy "campaigns_admin_manage" on public.sponsored_campaigns
  for all using (public.is_super_admin()) with check (public.is_super_admin());

-- 15. newsletter_subscribers (public can ONLY subscribe; no public read!)
create policy "newsletter_public_insert" on public.newsletter_subscribers
  for insert with check (status = 'subscribed' and length(email) between 5 and 254);
create policy "newsletter_admin_read" on public.newsletter_subscribers
  for select using (public.is_super_admin());
create policy "newsletter_admin_manage" on public.newsletter_subscribers
  for update using (public.is_super_admin()) with check (public.is_super_admin());

-- 16. activity_logs (append by staff, read strictly by super_admin)
create policy "logs_admin_read" on public.activity_logs
  for select using (public.is_super_admin());
create policy "logs_staff_insert" on public.activity_logs
  for insert with check (public.is_staff() and actor_id = auth.uid());

-- 17. site_settings
create policy "settings_public_read" on public.site_settings
  for select using (is_public = true or public.is_super_admin());
create policy "settings_admin_manage" on public.site_settings
  for all using (public.is_super_admin()) with check (public.is_super_admin());
