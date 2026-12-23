begin;

-- MGRH Gallery schema addition.
-- Review and run manually only after confirming the existing schema and policies.

create table if not exists public.gallery_categories (
  id uuid primary key default gen_random_uuid(),
  name text not null unique,
  sort_order integer not null default 0 check (sort_order >= 0),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.gallery_photos (
  id uuid primary key default gen_random_uuid(),
  media_id uuid not null references public.media(id) on delete restrict,
  category_id uuid not null references public.gallery_categories(id) on delete restrict,
  title text not null,
  caption text not null default '',
  alt text not null default '',
  status public.content_status not null default 'draft',
  sort_order integer not null default 0 check (sort_order >= 0),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  updated_by uuid references auth.users(id) on delete set null
);

create index if not exists gallery_photos_order_idx
  on public.gallery_photos (sort_order, id);
create index if not exists gallery_photos_category_order_idx
  on public.gallery_photos (category_id, sort_order, id);

alter table public.gallery_categories enable row level security;
alter table public.gallery_photos enable row level security;

drop policy if exists gallery_categories_public_read on public.gallery_categories;
create policy gallery_categories_public_read
  on public.gallery_categories for select
  using (true);

drop policy if exists gallery_categories_admin_manage on public.gallery_categories;
create policy gallery_categories_admin_manage
  on public.gallery_categories for all
  using (public.is_admin())
  with check (public.is_admin());

drop policy if exists gallery_photos_public_read on public.gallery_photos;
create policy gallery_photos_public_read
  on public.gallery_photos for select
  using (status = 'published' or public.is_staff());

drop policy if exists gallery_photos_staff_insert on public.gallery_photos;
create policy gallery_photos_staff_insert
  on public.gallery_photos for insert
  with check (public.is_staff());

drop policy if exists gallery_photos_staff_update on public.gallery_photos;
create policy gallery_photos_staff_update
  on public.gallery_photos for update
  using (public.is_staff())
  with check (public.is_staff());

drop policy if exists gallery_photos_admin_delete on public.gallery_photos;
create policy gallery_photos_admin_delete
  on public.gallery_photos for delete
  using (public.is_admin());

create or replace function public.guard_gallery_publish()
returns trigger
language plpgsql
as $$
begin
  if auth.role() = 'service_role' then
    return new;
  end if;

  if not public.can_publish()
    and (
      (tg_op = 'INSERT' and new.status = 'published')
      or (
        tg_op = 'UPDATE'
        and old.status is distinct from new.status
        and new.status in ('published', 'draft')
        and (old.status = 'published' or new.status = 'published')
      )
    )
  then
    raise exception 'Your role cannot publish or unpublish Gallery photos.';
  end if;
  return new;
end;
$$;

drop trigger if exists gallery_photos_guard_publish on public.gallery_photos;
create trigger gallery_photos_guard_publish
  before insert or update on public.gallery_photos
  for each row execute function public.guard_gallery_publish();

drop trigger if exists gallery_photos_touch on public.gallery_photos;
create trigger gallery_photos_touch
  before update on public.gallery_photos
  for each row execute function public.touch();

drop trigger if exists gallery_categories_touch on public.gallery_categories;
create trigger gallery_categories_touch
  before update on public.gallery_categories
  for each row execute function public.touch();

insert into public.gallery_categories (name, sort_order)
values
  ('The Hospital', 0),
  ('Services', 1),
  ('Our Donors', 2),
  ('Staff & Residences', 3)
on conflict (name) do nothing;

grant select on public.gallery_categories, public.gallery_photos
  to anon, authenticated;
grant select, insert, update, delete
  on public.gallery_categories, public.gallery_photos
  to service_role;

commit;

select name, sort_order from public.gallery_categories order by sort_order;