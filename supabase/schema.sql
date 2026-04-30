-- Kingsman Barber Club admin system schema.
-- Run this file in the Supabase SQL editor before using /admin.

create extension if not exists pgcrypto;

create table if not exists public.admin_users (
  user_id uuid primary key references auth.users(id) on delete cascade,
  role text not null default 'owner',
  created_at timestamptz not null default now()
);

create or replace function public.is_admin()
returns boolean
language sql
security definer
set search_path = public
as $$
  select exists (
    select 1
    from public.admin_users
    where user_id = auth.uid()
  );
$$;

create table if not exists public.site_settings (
  id text primary key default 'singleton',
  phone text not null default '',
  whatsapp_number text not null default '5511999999999',
  email text not null default 'contato@kingsmanbarberclub.com.br',
  address text not null default 'Av. Paulista, 1811 - São Paulo, SP',
  maps_url text not null default 'https://www.google.com/maps/search/?api=1&query=Av.%20Paulista%2C%201811%20S%C3%A3o%20Paulo%20SP',
  maps_embed_url text not null default 'https://www.google.com/maps?q=Av.%20Paulista%2C%201811%20S%C3%A3o%20Paulo%20SP&output=embed',
  hours_label text not null default 'Terça a sábado, 09h às 20h',
  instagram_url text not null default '',
  facebook_url text not null default '',
  meta_title text not null default 'Kingsman Barber Club | Barbearia premium em São Paulo',
  meta_description text not null default 'Cortes masculinos, barba e rituais de cuidado em uma barbearia premium com atendimento reservado e agendamento inteligente via WhatsApp.',
  meta_keywords text not null default 'barbearia premium, barbearia em São Paulo, corte masculino, barba, agendamento WhatsApp',
  updated_at timestamptz not null default now(),
  constraint site_settings_singleton check (id = 'singleton')
);

create table if not exists public.services (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  description text not null,
  duration text not null default '',
  price text not null default '',
  detail text not null default '',
  active boolean not null default true,
  display_order integer not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.barbers (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  role text not null default '',
  image_url text not null default '',
  experience text not null default '',
  specialties text[] not null default '{}',
  signature text not null default '',
  active boolean not null default true,
  display_order integer not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.gallery_items (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  category text not null default '',
  image_url text not null default '',
  span text not null default 'default' check (span in ('default', 'wide', 'tall')),
  active boolean not null default true,
  display_order integer not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.testimonials (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  role text not null default '',
  quote text not null,
  rating text not null default '5.0',
  active boolean not null default true,
  display_order integer not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create type public.appointment_status as enum ('pending', 'confirmed', 'cancelled');

create table if not exists public.appointments (
  id uuid primary key default gen_random_uuid(),
  customer_name text not null,
  service text not null,
  barber text not null,
  desired_date date not null,
  period text not null,
  notes text,
  status public.appointment_status not null default 'pending',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.business_hours (
  id uuid primary key default gen_random_uuid(),
  weekday integer not null check (weekday between 0 and 6),
  day_label text not null,
  is_open boolean not null default true,
  opens_at time,
  closes_at time,
  break_start time,
  break_end time,
  updated_at timestamptz not null default now(),
  unique (weekday)
);

create table if not exists public.blocked_slots (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  blocked_date date not null,
  starts_at time,
  ends_at time,
  reason text,
  created_at timestamptz not null default now()
);

create or replace function public.touch_updated_at()
returns trigger
language plpgsql
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

drop trigger if exists touch_site_settings_updated_at on public.site_settings;
create trigger touch_site_settings_updated_at
before update on public.site_settings
for each row execute function public.touch_updated_at();

drop trigger if exists touch_services_updated_at on public.services;
create trigger touch_services_updated_at
before update on public.services
for each row execute function public.touch_updated_at();

drop trigger if exists touch_barbers_updated_at on public.barbers;
create trigger touch_barbers_updated_at
before update on public.barbers
for each row execute function public.touch_updated_at();

drop trigger if exists touch_gallery_items_updated_at on public.gallery_items;
create trigger touch_gallery_items_updated_at
before update on public.gallery_items
for each row execute function public.touch_updated_at();

drop trigger if exists touch_testimonials_updated_at on public.testimonials;
create trigger touch_testimonials_updated_at
before update on public.testimonials
for each row execute function public.touch_updated_at();

drop trigger if exists touch_appointments_updated_at on public.appointments;
create trigger touch_appointments_updated_at
before update on public.appointments
for each row execute function public.touch_updated_at();

drop trigger if exists touch_business_hours_updated_at on public.business_hours;
create trigger touch_business_hours_updated_at
before update on public.business_hours
for each row execute function public.touch_updated_at();

alter table public.admin_users enable row level security;
alter table public.site_settings enable row level security;
alter table public.services enable row level security;
alter table public.barbers enable row level security;
alter table public.gallery_items enable row level security;
alter table public.testimonials enable row level security;
alter table public.appointments enable row level security;
alter table public.business_hours enable row level security;
alter table public.blocked_slots enable row level security;

create policy "Admins can read admin users" on public.admin_users
for select to authenticated using (public.is_admin());

create policy "Public can read site settings" on public.site_settings
for select to anon, authenticated using (true);

create policy "Admins can manage site settings" on public.site_settings
for all to authenticated using (public.is_admin()) with check (public.is_admin());

create policy "Public can read active services" on public.services
for select to anon, authenticated using (active = true or public.is_admin());

create policy "Admins can manage services" on public.services
for all to authenticated using (public.is_admin()) with check (public.is_admin());

create policy "Public can read active barbers" on public.barbers
for select to anon, authenticated using (active = true or public.is_admin());

create policy "Admins can manage barbers" on public.barbers
for all to authenticated using (public.is_admin()) with check (public.is_admin());

create policy "Public can read active gallery" on public.gallery_items
for select to anon, authenticated using (active = true or public.is_admin());

create policy "Admins can manage gallery" on public.gallery_items
for all to authenticated using (public.is_admin()) with check (public.is_admin());

create policy "Public can read active testimonials" on public.testimonials
for select to anon, authenticated using (active = true or public.is_admin());

create policy "Admins can manage testimonials" on public.testimonials
for all to authenticated using (public.is_admin()) with check (public.is_admin());

create policy "Admins can manage appointments" on public.appointments
for all to authenticated using (public.is_admin()) with check (public.is_admin());

create policy "Public can create appointment requests" on public.appointments
for insert to anon, authenticated with check (true);

create policy "Admins can manage business hours" on public.business_hours
for all to authenticated using (public.is_admin()) with check (public.is_admin());

create policy "Admins can manage blocked slots" on public.blocked_slots
for all to authenticated using (public.is_admin()) with check (public.is_admin());

insert into public.site_settings (id)
values ('singleton')
on conflict (id) do nothing;

insert into public.business_hours (weekday, day_label, is_open, opens_at, closes_at)
values
  (0, 'Domingo', false, null, null),
  (1, 'Segunda', false, null, null),
  (2, 'Terça', true, '09:00', '20:00'),
  (3, 'Quarta', true, '09:00', '20:00'),
  (4, 'Quinta', true, '09:00', '20:00'),
  (5, 'Sexta', true, '09:00', '20:00'),
  (6, 'Sábado', true, '09:00', '20:00')
on conflict (weekday) do nothing;

insert into storage.buckets (id, name, public)
values ('site-assets', 'site-assets', true)
on conflict (id) do nothing;

create policy "Public can read site assets" on storage.objects
for select to anon, authenticated using (bucket_id = 'site-assets');

create policy "Admins can manage site assets" on storage.objects
for all to authenticated using (
  bucket_id = 'site-assets' and public.is_admin()
) with check (
  bucket_id = 'site-assets' and public.is_admin()
);
