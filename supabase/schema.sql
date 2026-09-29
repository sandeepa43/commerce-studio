-- Orris catalogue, variants, and orders.
-- Run this in the Supabase SQL editor, then set the env vars in .env.example.
-- The storefront uses data/products.ts until this schema has rows.

create table if not exists products (
  id text primary key,
  slug text unique not null,
  name text not null,
  eyebrow text not null default '',
  summary text not null default '',
  description text not null default '',
  story text not null default '',
  how_to text not null default '',
  scent text not null default '',
  category text not null check (category in ('Cleanse', 'Treat', 'Moisturize', 'Protect', 'Sets')),
  concerns text[] not null default '{}',
  ingredients text[] not null default '{}',
  highlights text[] not null default '{}',
  rating numeric not null default 0,
  review_count integer not null default 0,
  reviews jsonb not null default '[]'::jsonb,
  images text[] not null default '{}',
  featured boolean not null default false,
  badge text,
  created_at date not null default current_date
);

create table if not exists variants (
  id text primary key,
  product_id text not null references products (id) on delete cascade,
  label text not null,
  price integer not null check (price > 0),
  compare_at integer,
  sku text unique not null,
  stock integer not null default 0 check (stock >= 0)
);

create index if not exists variants_product_id_idx on variants (product_id);

create table if not exists orders (
  id text primary key,
  email text not null,
  created_at timestamptz not null default now(),
  status text not null check (status in ('paid', 'packed', 'shipped', 'delivered')),
  tracking_number text not null,
  subtotal integer not null,
  discount integer not null default 0,
  shipping_cost integer not null default 0,
  total integer not null,
  discount_code text,
  shipping jsonb not null,
  payment jsonb not null
);

create index if not exists orders_email_idx on orders (email);

create table if not exists order_items (
  id bigint generated always as identity primary key,
  order_id text not null references orders (id) on delete cascade,
  product_id text,
  variant_id text,
  name text not null,
  variant_label text not null,
  sku text,
  quantity integer not null check (quantity > 0),
  unit_price integer not null,
  image text
);

create index if not exists order_items_order_id_idx on order_items (order_id);

alter table products enable row level security;
alter table variants enable row level security;
alter table orders enable row level security;
alter table order_items enable row level security;

create policy "Public can read products"
  on products for select
  to anon, authenticated
  using (true);

create policy "Public can read variants"
  on variants for select
  to anon, authenticated
  using (true);

grant select on products to anon, authenticated;
grant select on variants to anon, authenticated;

-- Orders are inserted by the service role from /api/orders, which bypasses RLS.
-- Placing an order also decrements variants.stock.
