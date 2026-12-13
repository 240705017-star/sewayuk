-- =====================================================================
-- SewaYuk tahap 7: profil pengguna dan kategori
-- Cara: Supabase > SQL Editor > New query > tempel seluruh isi file ini > Run.
-- Aman dijalankan berulang kali.
-- =====================================================================

-- ---------- Profil pengguna ----------
-- Akun (nomor HP + sandi) disimpan oleh Supabase Auth. Tabel ini menyimpan data tambahan.
-- Nomor HP sengaja TIDAK disalin ke sini supaya tidak bisa dibaca pengguna lain.
create table if not exists public.profiles (
  id         uuid primary key references auth.users (id) on delete cascade,
  nama       text not null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

alter table public.profiles enable row level security;

drop policy if exists "profil dibaca pengguna masuk" on public.profiles;
create policy "profil dibaca pengguna masuk"
  on public.profiles for select to authenticated
  using (true);

drop policy if exists "profil diubah pemiliknya" on public.profiles;
create policy "profil diubah pemiliknya"
  on public.profiles for update to authenticated
  using (id = (select auth.uid()))
  with check (id = (select auth.uid()));

grant select, update on public.profiles to authenticated;

-- Setiap ada akun baru, otomatis dibuatkan baris profilnya (nama diambil dari data pendaftaran)
create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
begin
  insert into public.profiles (id, nama)
  values (
    new.id,
    coalesce(nullif(trim(new.raw_user_meta_data ->> 'nama'), ''), 'Pengguna SewaYuk')
  );
  return new;
end;
$$;

revoke execute on function public.handle_new_user() from public, anon, authenticated;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute function public.handle_new_user();

-- ---------- Kategori ----------
create table if not exists public.kategori (
  slug text primary key,
  nama text not null,
  ikon text not null
);

create table if not exists public.sub_kategori (
  kategori_slug text not null references public.kategori (slug) on delete cascade,
  slug          text not null,
  nama          text not null,
  ikon          text not null,
  primary key (kategori_slug, slug)
);

alter table public.kategori     enable row level security;
alter table public.sub_kategori enable row level security;

drop policy if exists "kategori dibaca semua" on public.kategori;
create policy "kategori dibaca semua"
  on public.kategori for select to anon, authenticated using (true);

drop policy if exists "sub kategori dibaca semua" on public.sub_kategori;
create policy "sub kategori dibaca semua"
  on public.sub_kategori for select to anon, authenticated using (true);

grant select on public.kategori, public.sub_kategori to anon, authenticated;

insert into public.kategori (slug, nama, ikon) values
  ('elektronik', 'Elektronik', 'laptop-outline'),
  ('outdoor',    'Outdoor',    'trail-sign-outline'),
  ('kendaraan',  'Kendaraan',  'car-sport-outline'),
  ('pesta',      'Pesta',      'gift-outline')
on conflict (slug) do nothing;

insert into public.sub_kategori (kategori_slug, slug, nama, ikon) values
  ('elektronik', 'kamera',       'Kamera',       'camera-outline'),
  ('elektronik', 'proyektor',    'Proyektor',    'easel-outline'),
  ('elektronik', 'speaker',      'Speaker',      'volume-high-outline'),
  ('elektronik', 'joystick',     'Joystick',     'game-controller-outline'),
  ('elektronik', 'printer',      'Printer',      'print-outline'),
  ('elektronik', 'lainnya',      'Lainnya',      'apps-outline'),
  ('outdoor',    'tenda',        'Tenda',        'bonfire-outline'),
  ('outdoor',    'carrier',      'Tas Carrier',  'bag-handle-outline'),
  ('outdoor',    'alat-masak',   'Alat Masak',   'flame-outline'),
  ('outdoor',    'lainnya',      'Lainnya',      'apps-outline'),
  ('kendaraan',  'sepeda',       'Sepeda',       'bicycle-outline'),
  ('kendaraan',  'motor',        'Motor',        'speedometer-outline'),
  ('kendaraan',  'lainnya',      'Lainnya',      'apps-outline'),
  ('pesta',      'sound-system', 'Sound System', 'musical-notes-outline'),
  ('pesta',      'tenda-pesta',  'Tenda Pesta',  'home-outline'),
  ('pesta',      'kursi',        'Kursi & Meja', 'people-outline'),
  ('pesta',      'lainnya',      'Lainnya',      'apps-outline')
on conflict (kategori_slug, slug) do nothing;
