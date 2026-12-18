-- =============================================================================
-- DzikrGo - Supabase Database Schema & Row Level Security (RLS)
-- =============================================================================
-- Jalankan file ini di Supabase Dashboard -> SQL Editor (New Query -> Run).
-- Setelah selesai, jalankan supabase/seed.sql untuk mengisi data doa awal.
-- =============================================================================

-- 1. Enum kategori utama (mengacu pada 4 pilar konten Hisnul Muslim & Momen Hijriah)
do $$
begin
  if not exists (select 1 from pg_type where typname = 'prayer_category') then
    create type public.prayer_category as enum (
      'rutin',
      'aktivitas',
      'situasional',
      'ibadah_momen'
    );
  end if;
end $$;

-- 2. Tabel koleksi / sub-topik doa & dzikir
create table if not exists public.prayer_collections (
  id uuid primary key default gen_random_uuid(),
  category public.prayer_category not null,
  slug text not null unique,
  title text not null,
  description text not null default '',
  hijri_month smallint check (hijri_month is null or (hijri_month >= 1 and hijri_month <= 12)),
  sort_order integer not null default 0,
  is_published boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- 3. Tabel item doa / bacaan dzikir
create table if not exists public.prayers (
  id uuid primary key default gen_random_uuid(),
  collection_id uuid not null references public.prayer_collections(id) on delete cascade,
  slug text not null unique,
  title text not null,
  arabic text not null,
  transliteration text not null,
  translation text not null,
  reference text not null default '',
  notes text,
  repeat_count integer not null default 1 check (repeat_count >= 1),
  tags text[] not null default '{}',
  sort_order integer not null default 0,
  is_published boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- 4. Index untuk performa query & pencarian
create index if not exists idx_prayer_collections_category
  on public.prayer_collections(category, sort_order);

create index if not exists idx_prayer_collections_hijri_month
  on public.prayer_collections(hijri_month)
  where hijri_month is not null;

create index if not exists idx_prayers_collection_order
  on public.prayers(collection_id, sort_order);

create index if not exists idx_prayers_tags
  on public.prayers using gin(tags);

-- 5. Trigger otomatis perbarui kolom updated_at
create or replace function public.handle_updated_at()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

drop trigger if exists set_updated_at_prayer_collections on public.prayer_collections;
create trigger set_updated_at_prayer_collections
  before update on public.prayer_collections
  for each row execute function public.handle_updated_at();

drop trigger if exists set_updated_at_prayers on public.prayers;
create trigger set_updated_at_prayers
  before update on public.prayers
  for each row execute function public.handle_updated_at();

-- 6. Row Level Security (RLS)
-- Pengunjung publik (anon / authenticated) HANYA boleh membaca (SELECT) data yang is_published = true.
-- Operasi INSERT / UPDATE / DELETE diblokir untuk klien publik (hanya admin via Dashboard / Service Role).
alter table public.prayer_collections enable row level security;
alter table public.prayers enable row level security;

drop policy if exists "Public can read published prayer collections" on public.prayer_collections;
create policy "Public can read published prayer collections"
  on public.prayer_collections
  for select
  to anon, authenticated
  using (is_published = true);

drop policy if exists "Public can read published prayers" on public.prayers;
create policy "Public can read published prayers"
  on public.prayers
  for select
  to anon, authenticated
  using (
    is_published = true
    and exists (
      select 1
      from public.prayer_collections c
      where c.id = prayers.collection_id
        and c.is_published = true
    )
  );
