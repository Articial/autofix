-- Enable UUID extension
create extension if not exists "uuid-ossp";

-- Customers Table
create table public.customers (
  id uuid default uuid_generate_v4() primary key,
  name text not null,
  phone text,
  email text,
  address text,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- Vehicles Table
create table public.vehicles (
  id uuid default uuid_generate_v4() primary key,
  customer_id uuid references public.customers(id),
  plate_number text not null,
  brand text,
  model text,
  year integer,
  vin text,
  color text,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- Mechanics Table
create table public.mechanics (
  id uuid default uuid_generate_v4() primary key,
  name text not null,
  specialization text,
  status text check (status in ('active', 'on-break', 'off-duty')) default 'active',
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- Service Jobs Table
create table public.service_jobs (
  id uuid default uuid_generate_v4() primary key,
  vehicle_id uuid references public.vehicles(id),
  customer_id uuid references public.customers(id),
  assigned_mechanic_id uuid references public.mechanics(id),
  status text check (status in ('intake', 'diagnosed', 'waiting-parts', 'in-progress', 'quality-check', 'completed', 'closed')) default 'intake',
  diagnosis_notes text,
  estimated_completion timestamp with time zone,
  labor_cost numeric default 0,
  parts_cost numeric default 0,
  total_cost numeric default 0,
  payment_status text check (payment_status in ('unpaid', 'paid', 'partial')) default 'unpaid',
  created_at timestamp with time zone default timezone('utc'::text, now()) not null,
  updated_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- Spare Parts Table
create table public.spare_parts (
  id uuid default uuid_generate_v4() primary key,
  name text not null,
  category text,
  stock_quantity integer default 0,
  min_threshold integer default 5,
  unit_price numeric default 0,
  supplier text,
  location text,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- Parts Used Table
create table public.parts_used (
  id uuid default uuid_generate_v4() primary key,
  job_id uuid references public.service_jobs(id),
  part_id uuid references public.spare_parts(id),
  quantity integer default 1,
  unit_price numeric default 0,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- Work Logs Table
create table public.work_logs (
  id uuid default uuid_generate_v4() primary key,
  job_id uuid references public.service_jobs(id),
  user_name text,
  action text,
  timestamp timestamp with time zone default timezone('utc'::text, now()) not null
);

-- Enable Row Level Security (RLS) - Optional: policies would be needed for real security
alter table public.customers enable row level security;
alter table public.vehicles enable row level security;
alter table public.mechanics enable row level security;
alter table public.service_jobs enable row level security;
alter table public.spare_parts enable row level security;
alter table public.parts_used enable row level security;
alter table public.work_logs enable row level security;

-- Open access policies for demo purposes (ALLOW ALL)
create policy "Allow public access" on public.customers for all using (true);
create policy "Allow public access" on public.vehicles for all using (true);
create policy "Allow public access" on public.mechanics for all using (true);
create policy "Allow public access" on public.service_jobs for all using (true);
create policy "Allow public access" on public.spare_parts for all using (true);
create policy "Allow public access" on public.parts_used for all using (true);
create policy "Allow public access" on public.work_logs for all using (true);
