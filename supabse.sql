create table if not exists public.kenangan (
  id uuid primary key default gen_random_uuid(),
  judul text not null check (char_length(judul) between 1 and 80),
  tanggal date not null,
  tempat text not null default '' check (char_length(tempat) <= 80),
  kategori text not null check (char_length(kategori) between 1 and 30),
  cerita text not null default '' check (char_length(cerita) <= 300),
  pengirim text not null check (char_length(pengirim) between 1 and 40),
  foto_path text check (foto_path is null or char_length(foto_path) <= 100),
  disetujui boolean not null default false,
  dibuat timestamptz not null default now()
);

create table if not exists public.pesan (
  id uuid primary key default gen_random_uuid(),
  nama text not null check (char_length(nama) between 1 and 40),
  isi text not null check (char_length(isi) between 1 and 200),
  disetujui boolean not null default false,
  dibuat timestamptz not null default now()
);

alter table public.kenangan enable row level security;
alter table public.pesan enable row level security;

create policy "lihat kenangan disetujui" on public.kenangan for select to anon using (disetujui);
create policy "kirim kenangan" on public.kenangan for insert to anon with check (disetujui = false);
create policy "lihat pesan disetujui" on public.pesan for select to anon using (disetujui);
create policy "kirim pesan" on public.pesan for insert to anon with check (disetujui = false);

insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('kenangan', 'kenangan', true, 3145728, array['image/jpeg'])
on conflict (id) do nothing;
create policy "unggah foto kenangan" on storage.objects for insert to anon with check (bucket_id = 'kenangan');

alter table public.kenangan alter column disetujui set default true;
alter table public.pesan alter column disetujui set default true;
drop policy "kirim kenangan" on public.kenangan;
drop policy "kirim pesan" on public.pesan;
create policy "kirim kenangan" on public.kenangan for insert to anon with check (true);
create policy "kirim pesan" on public.pesan for insert to anon with check (true);