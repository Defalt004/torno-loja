-- TORNO · esquema da loja
-- Preço e estoque vivem só aqui. O navegador nunca envia preço: envia variante e quantidade,
-- e as funções em 20261205000300_functions.sql calculam tudo no servidor.

create extension if not exists pgcrypto with schema extensions;

-- ---------------------------------------------------------------- perfis e papéis
create table public.profiles (
  id uuid primary key references auth.users (id) on delete cascade,
  full_name text check (char_length(full_name) <= 120),
  role text not null default 'customer' check (role in ('customer', 'admin')),
  marketing_opt_in boolean not null default false,
  created_at timestamptz not null default now()
);

-- cria o perfil quando alguém se cadastra (papel sempre "customer"; admin só por SQL/seed)
create function public.handle_new_user() returns trigger
language plpgsql security definer set search_path = '' as $$
begin
  insert into public.profiles (id, full_name)
  values (new.id, left(coalesce(new.raw_user_meta_data ->> 'full_name', ''), 120));
  return new;
end $$;

create trigger on_auth_user_created after insert on auth.users
for each row execute function public.handle_new_user();

create function public.is_admin() returns boolean
language sql stable security definer set search_path = '' as $$
  select exists (select 1 from public.profiles p where p.id = auth.uid() and p.role = 'admin');
$$;

-- ---------------------------------------------------------------- catálogo
create table public.categories (
  id smallint generated always as identity primary key,
  slug text not null unique check (slug ~ '^[a-z0-9-]{2,40}$'),
  name text not null,
  tagline text not null default '',
  position smallint not null default 0
);

create table public.glazes (
  code text primary key check (code ~ '^[a-z0-9-]{2,24}$'),
  name text not null,
  light text not null check (light ~ '^#[0-9a-f]{6}$'),
  dark text not null check (dark ~ '^#[0-9a-f]{6}$')
);

create table public.products (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique check (slug ~ '^[a-z0-9-]{2,80}$'),
  name text not null check (char_length(name) between 2 and 80),
  category_id smallint not null references public.categories (id),
  kicker text not null default '',
  voice text not null default '',
  description text not null default '',
  material text not null default '',
  care text not null default '',
  shape jsonb not null,            -- { "profile": [[t, r], ...], "height": n } para o torno 3D
  featured boolean not null default false,
  active boolean not null default true,
  created_at timestamptz not null default now()
);
create index products_category_idx on public.products (category_id) where active;

create table public.product_variants (
  id uuid primary key default gen_random_uuid(),
  product_id uuid not null references public.products (id) on delete cascade,
  sku text not null unique check (sku ~ '^[A-Z0-9-]{4,40}$'),
  glaze_code text not null references public.glazes (code),
  size_code text not null check (size_code in ('P', 'M', 'G', 'U')),
  size_label text not null default '',
  scale numeric(4, 2) not null default 1 check (scale between 0.4 and 2),
  price_cents integer not null check (price_cents between 100 and 10000000),
  compare_at_cents integer check (compare_at_cents is null or compare_at_cents > price_cents),
  stock integer not null default 0 check (stock >= 0),
  active boolean not null default true,
  unique (product_id, glaze_code, size_code)
);
create index variants_product_idx on public.product_variants (product_id);

create table public.product_images (
  id uuid primary key default gen_random_uuid(),
  product_id uuid not null references public.products (id) on delete cascade,
  glaze_code text references public.glazes (code),
  key text not null check (key ~ '^[a-z0-9/_-]{2,120}$'),
  alt text not null,
  position smallint not null default 0
);
create index images_product_idx on public.product_images (product_id, position);

create table public.shipping_methods (
  code text primary key check (code ~ '^[a-z]{3,20}$'),
  name text not null,
  price_cents integer not null check (price_cents >= 0),
  free_over_cents integer,
  days_min smallint not null,
  days_max smallint not null,
  position smallint not null default 0
);

-- ---------------------------------------------------------------- pedidos e pagamento
create type public.order_status as enum
  ('pending_payment', 'paid', 'shipped', 'delivered', 'canceled', 'expired');

create table public.orders (
  id uuid primary key default gen_random_uuid(),
  number bigint generated always as identity (start with 10001) unique,
  user_id uuid not null references auth.users (id) on delete restrict,
  status public.order_status not null default 'pending_payment',
  payment_method text not null check (payment_method in ('pix', 'card')),
  installments smallint not null default 1 check (installments between 1 and 10),
  subtotal_cents integer not null check (subtotal_cents >= 0),
  discount_cents integer not null default 0 check (discount_cents >= 0),
  shipping_cents integer not null check (shipping_cents >= 0),
  total_cents integer not null check (total_cents > 0),
  shipping_method text not null references public.shipping_methods (code),
  shipping_address jsonb not null,
  contact_email text not null,
  idempotency_key uuid not null,
  psp_payment_id text unique,
  expires_at timestamptz not null,
  paid_at timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  unique (user_id, idempotency_key)
);
create index orders_user_idx on public.orders (user_id, created_at desc);
create index orders_pending_idx on public.orders (expires_at) where status = 'pending_payment';

create table public.order_items (
  id bigint generated always as identity primary key,
  order_id uuid not null references public.orders (id) on delete cascade,
  variant_id uuid not null references public.product_variants (id),
  product_slug text not null,
  product_name text not null,
  variant_label text not null,
  sku text not null,
  unit_price_cents integer not null check (unit_price_cents > 0),
  quantity smallint not null check (quantity between 1 and 10),
  line_total_cents integer not null
);
create index order_items_order_idx on public.order_items (order_id);

-- cada evento do PSP é gravado uma vez (idempotência do webhook)
create table public.payment_events (
  event_id text primary key,
  type text not null,
  order_id uuid references public.orders (id),
  payload jsonb not null,
  outcome text not null default 'received',
  received_at timestamptz not null default now()
);

-- ---------------------------------------------------------------- operação
create table public.rate_limits (
  bucket text not null,
  window_start timestamptz not null,
  hits integer not null default 0,
  primary key (bucket, window_start)
);

create table public.audit_log (
  id bigint generated always as identity primary key,
  actor uuid,
  action text not null,
  entity text not null,
  entity_id text not null,
  data jsonb not null default '{}',
  at timestamptz not null default now()
);

-- LGPD: pedidos de exportação e exclusão de dados
create table public.privacy_requests (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users (id) on delete cascade,
  kind text not null check (kind in ('export', 'delete')),
  status text not null default 'open' check (status in ('open', 'done')),
  created_at timestamptz not null default now()
);
