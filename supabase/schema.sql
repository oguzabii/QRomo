create table if not exists tables (
  id text primary key,
  label text not null,
  is_active boolean default true
);

create table if not exists menu_items (
  id uuid primary key default gen_random_uuid(),
  category text not null,
  name text not null,
  description text,
  price numeric(10,2) not null,
  is_available boolean default true
);

create table if not exists orders (
  id uuid primary key default gen_random_uuid(),
  table_id text references tables(id),
  status text not null default 'pending',
  language text default 'de',
  total numeric(10,2) not null default 0,
  created_at timestamptz default now()
);

create table if not exists order_items (
  id uuid primary key default gen_random_uuid(),
  order_id uuid references orders(id) on delete cascade,
  menu_item_id uuid references menu_items(id),
  quantity int not null default 1,
  unit_price numeric(10,2) not null,
  note text,
  extras jsonb default '[]'::jsonb
);
