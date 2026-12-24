-- TEAMFLOW 2027: Supabase schema. Run once in Supabase SQL Editor.
create extension if not exists pgcrypto;

create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  full_name text not null,
  role text not null default 'member' check (role in ('admin','member')),
  member_id text unique,
  created_at timestamptz not null default now()
);
create table if not exists public.members (
  member_id text primary key,
  full_name text not null,
  role text,
  education text,
  district text,
  available_hours text,
  work_timeframe text,
  phone text,
  email text,
  facebook_link text,
  bkash_number text,
  nagad_number text,
  document_link text,
  photo_link text,
  status text default 'Active',
  join_date date,
  notes text,
  auth_user_id uuid unique references auth.users(id) on delete set null,
  created_at timestamptz not null default now()
);
create table if not exists public.clients (
  client_id uuid primary key default gen_random_uuid(),
  client_name text not null,
  contact_person text,
  email text,
  phone text,
  country text,
  platform text,
  website text,
  billing_currency text default 'USD',
  payment_terms text,
  status text default 'Lead',
  notes text,
  created_at timestamptz not null default now()
);
create table if not exists public.projects (
  id uuid primary key default gen_random_uuid(),
  project_id text unique,
  project_name text not null,
  project_code text,
  g_code text,
  project_type text,
  source_platform text,
  category text,
  client_id uuid references public.clients(client_id) on delete set null,
  client_name text,
  status text default 'Planned',
  start_date date,
  end_date date,
  price_usd numeric(14,2) default 0,
  price_after_commission_usd numeric(14,2) default 0,
  bonus_usd numeric(14,2) default 0,
  usd_to_bdt_rate numeric(14,4) default 0,
  price_bdt numeric(14,2) default 0,
  team_payment_budget_bdt numeric(14,2) default 0,
  manager_payment_bdt numeric(14,2) default 0,
  margin_bdt numeric(14,2) default 0,
  project_link text,
  related_links text,
  notes text,
  created_at timestamptz not null default now()
);
create table if not exists public.assignments (
  assignment_id text primary key default ('AS-' || upper(substr(replace(gen_random_uuid()::text,'-',''),1,10))),
  project_id text,
  member_id text references public.members(member_id) on delete set null,
  assigned_date date,
  due_date date,
  agreed_payment numeric(14,2) default 0,
  approved_payment numeric(14,2) default 0,
  status text default 'Assigned',
  delivery_status text not null default 'Pending' check (delivery_status in ('Pending','Delivered','Approved','Rejected')),
  delivered_at date,
  submission_link text,
  delivery_notes text,
  reviewed_at timestamptz,
  notes text,
  created_at timestamptz not null default now()
);
create table if not exists public.tasks (
  task_id uuid primary key default gen_random_uuid(),
  project_id text,
  assignment_id text references public.assignments(assignment_id) on delete set null,
  owner_member_id text references public.members(member_id) on delete set null,
  title text not null,
  priority text default 'Normal',
  status text default 'Not Started',
  start_date date,
  due_date date,
  estimated_hours numeric(10,2) default 0,
  actual_hours numeric(10,2) default 0,
  progress numeric(5,2) default 0,
  blocker text,
  next_action text,
  approval_status text default 'Pending',
  notes text,
  created_at timestamptz not null default now()
);
create table if not exists public.work_logs (
  work_entry_id uuid primary key default gen_random_uuid(),
  assignment_id text references public.assignments(assignment_id) on delete set null,
  work_date date not null,
  member_id text references public.members(member_id) on delete set null,
  project_id text,
  category text,
  description text not null,
  quantity numeric(14,2) default 0,
  unit text,
  quality_score numeric(3,1),
  approved_by uuid references auth.users(id),
  approval_status text default 'Pending',
  rate_bdt numeric(14,2) default 0,
  calculated_pay numeric(14,2) default 0,
  notes text,
  created_at timestamptz not null default now()
);
create table if not exists public.payments (
  payment_id uuid primary key default gen_random_uuid(),
  payment_date date not null,
  member_id text references public.members(member_id) on delete set null,
  project_id text,
  payment_type text not null default 'Task Payment',
  amount numeric(14,2) not null default 0,
  currency text not null default 'BDT',
  method text,
  transaction_reference text,
  status text not null default 'Pending',
  receipt_no text unique,
  recorded_by uuid references auth.users(id),
  notes text,
  created_at timestamptz not null default now()
);
create table if not exists public.expenses (
  expense_id uuid primary key default gen_random_uuid(),
  expense_date date not null,
  category text,
  description text,
  amount numeric(14,2) not null default 0,
  currency text default 'BDT',
  payment_method text,
  created_at timestamptz not null default now()
);

create or replace function public.is_admin() returns boolean
language sql stable security definer set search_path = public
as $$ select exists(select 1 from public.profiles p where p.id = auth.uid() and p.role = 'admin'); $$;

alter table public.profiles enable row level security;
alter table public.members enable row level security;
alter table public.clients enable row level security;
alter table public.projects enable row level security;
alter table public.assignments enable row level security;
alter table public.tasks enable row level security;
alter table public.work_logs enable row level security;
alter table public.payments enable row level security;
alter table public.expenses enable row level security;

-- Profiles: users see their own profile; admins manage all profiles.
create policy "profile self read" on public.profiles for select using (id = auth.uid() or public.is_admin());
create policy "admin manages profiles" on public.profiles for all using (public.is_admin()) with check (public.is_admin());
-- Members: admins manage all; a member can read only the profile linked to their login.
create policy "admin manages members" on public.members for all using (public.is_admin()) with check (public.is_admin());
create policy "member reads own member record" on public.members for select using (auth_user_id = auth.uid());
-- Clients and projects are admin-controlled. Members can read projects assigned to them.
create policy "admin manages clients" on public.clients for all using (public.is_admin()) with check (public.is_admin());
create policy "admin manages projects" on public.projects for all using (public.is_admin()) with check (public.is_admin());
create policy "member reads assigned projects" on public.projects for select using (exists(select 1 from public.assignments a join public.members m on m.member_id=a.member_id where a.project_id=projects.project_id and m.auth_user_id=auth.uid()));
-- Assignments, tasks, work logs and payments: only admins can create/change; members get own read-only rows.
create policy "admin manages assignments" on public.assignments for all using (public.is_admin()) with check (public.is_admin());
create policy "member reads own assignments" on public.assignments for select using (exists(select 1 from public.members m where m.member_id=assignments.member_id and m.auth_user_id=auth.uid()));
create policy "admin manages tasks" on public.tasks for all using (public.is_admin()) with check (public.is_admin());
create policy "member reads own tasks" on public.tasks for select using (exists(select 1 from public.members m where m.member_id=tasks.owner_member_id and m.auth_user_id=auth.uid()));
create policy "admin manages work logs" on public.work_logs for all using (public.is_admin()) with check (public.is_admin());
create policy "member reads own work logs" on public.work_logs for select using (exists(select 1 from public.members m where m.member_id=work_logs.member_id and m.auth_user_id=auth.uid()));
create policy "admin manages payments" on public.payments for all using (public.is_admin()) with check (public.is_admin());
create policy "member reads own payments" on public.payments for select using (exists(select 1 from public.members m where m.member_id=payments.member_id and m.auth_user_id=auth.uid()));
create policy "admin manages expenses" on public.expenses for all using (public.is_admin()) with check (public.is_admin());

create index if not exists idx_projects_status on public.projects(status);
create index if not exists idx_assignments_member on public.assignments(member_id);
create index if not exists idx_tasks_owner_status on public.tasks(owner_member_id,status);
create index if not exists idx_work_logs_member_date on public.work_logs(member_id,work_date);
create index if not exists idx_payments_member_date on public.payments(member_id,payment_date);

-- Assign a readable receipt number automatically when a payment is recorded.
create or replace function public.set_payment_receipt_no() returns trigger
language plpgsql as $$
begin
  if new.receipt_no is null or new.receipt_no = '' then
    new.receipt_no := 'RCT-' || to_char(coalesce(new.payment_date, current_date),'YYMM') || '-' || upper(substr(replace(gen_random_uuid()::text,'-',''),1,8));
  end if;
  return new;
end;
$$;
drop trigger if exists trg_payment_receipt_no on public.payments;
create trigger trg_payment_receipt_no before insert on public.payments
for each row execute function public.set_payment_receipt_no();
