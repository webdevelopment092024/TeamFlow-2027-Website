-- Rootlet Square IT / TeamFlow 2027
-- Safe hard-delete RPC for a project and its known dependent records.
-- Run once in Supabase SQL Editor AFTER taking a database backup.
-- The website calls: supabase.rpc('delete_project_completely', { p_project_ref: projectRef })

begin;

create or replace function public.delete_project_completely(p_project_ref text)
returns jsonb
language plpgsql
security definer
set search_path = public
as $$
declare
  v_project_id text;
  v_project_code text;
  v_project_uuid text;
  v_payment_ids uuid[];
  v_project_count integer := 0;
  v_credit_count integer := 0;
begin
  if auth.uid() is null or not public.is_admin() then
    raise exception 'Only an administrator can permanently delete a project.';
  end if;

  if nullif(btrim(coalesce(p_project_ref, '')), '') is null then
    raise exception 'Project reference is required.';
  end if;

  select p.project_id, p.project_code, p.id::text
    into v_project_id, v_project_code, v_project_uuid
  from public.projects p
  where p.project_id::text = btrim(p_project_ref)
     or p.project_code::text = btrim(p_project_ref)
     or p.id::text = btrim(p_project_ref)
  limit 1
  for update;

  if not found then
    raise exception 'Project not found for reference: %', p_project_ref;
  end if;

  -- Lock and collect all worker-payment allocation IDs for this project.
  select coalesce(array_agg(wp.id), array[]::uuid[])
    into v_payment_ids
  from public.project_worker_payments wp
  where wp.project_id::text in (v_project_id, v_project_code, v_project_uuid);

  -- If this project was a cancelled source and its credit has already been
  -- transferred elsewhere, do not destroy that financial audit trail.
  if to_regclass('public.project_payment_credits') is not null then
    if exists (
      select 1
      from public.project_payment_credits pc
      where pc.source_worker_payment_id = any(v_payment_ids)
        and coalesce(pc.applied_amount, 0) > 0
    ) then
      raise exception
        'Cannot hard-delete this project: its cancellation credit has already been applied to another project. Reconcile or reverse those credit transfers first.';
    end if;
  end if;

  -- Remove credit transactions targeting this project's worker allocations.
  -- Restore the corresponding source credit wallet before removing the ledger rows.
  if to_regclass('public.project_payment_credit_transactions') is not null then
    if to_regclass('public.project_payment_credits') is not null then
      update public.project_payment_credits pc
      set available_amount = round(pc.available_amount + x.amount, 2),
          applied_amount = greatest(0, round(pc.applied_amount - x.amount, 2))
      from (
        select credit_id, sum(amount) as amount
        from public.project_payment_credit_transactions
        where target_worker_payment_id = any(v_payment_ids)
           or target_project_id in (v_project_id, v_project_code, v_project_uuid)
        group by credit_id
      ) x
      where pc.credit_id = x.credit_id
        and pc.source_project_id not in (v_project_id, v_project_code, v_project_uuid);
    end if;

    delete from public.project_payment_credit_transactions
    where target_worker_payment_id = any(v_payment_ids)
       or target_project_id in (v_project_id, v_project_code, v_project_uuid);
  end if;

  -- Remove unused credit wallets created from this project's cancellation.
  if to_regclass('public.project_payment_credits') is not null then
    delete from public.project_payment_credits
    where source_project_id in (v_project_id, v_project_code, v_project_uuid)
       or source_worker_payment_id = any(v_payment_ids);
    get diagnostics v_credit_count = row_count;
  end if;

  -- Cancellation audit rows for this project.
  if to_regclass('public.project_cancellation_cases') is not null then
    delete from public.project_cancellation_cases
    where project_id in (v_project_id, v_project_code, v_project_uuid);
  end if;

  if to_regclass('public.project_cancellation_members') is not null then
    delete from public.project_cancellation_members
    where project_id in (v_project_id, v_project_code, v_project_uuid);
  end if;

  -- Worker-payment installment rows and allocations.
  if to_regclass('public.project_worker_payment_transactions') is not null then
    delete from public.project_worker_payment_transactions
    where project_id in (v_project_id, v_project_code, v_project_uuid)
       or worker_payment_id = any(v_payment_ids);
  end if;

  delete from public.project_worker_payments
  where id = any(v_payment_ids)
     or project_id::text in (v_project_id, v_project_code, v_project_uuid);

  -- Delivery submissions are linked through assignments.
  if to_regclass('public.delivery_submissions') is not null
     and to_regclass('public.assignments') is not null
     and exists (select 1 from information_schema.columns
                 where table_schema='public' and table_name='delivery_submissions' and column_name='assignment_id')
     and exists (select 1 from information_schema.columns
                 where table_schema='public' and table_name='assignments' and column_name='project_id') then
    execute $q$
      delete from public.delivery_submissions ds
      using public.assignments a
      where ds.assignment_id = a.assignment_id
        and a.project_id::text = any($1)
    $q$ using array_remove(array[v_project_id,v_project_code,v_project_uuid], null);
  end if;

  -- Work logs linked to this project's assignments.
  if to_regclass('public.work_logs') is not null
     and to_regclass('public.assignments') is not null
     and exists (select 1 from information_schema.columns
                 where table_schema='public' and table_name='work_logs' and column_name='assignment_id')
     and exists (select 1 from information_schema.columns
                 where table_schema='public' and table_name='assignments' and column_name='project_id') then
    execute $q$
      delete from public.work_logs wl
      using public.assignments a
      where wl.assignment_id = a.assignment_id
        and a.project_id::text = any($1)
    $q$ using array_remove(array[v_project_id,v_project_code,v_project_uuid], null);
  end if;

  if to_regclass('public.assignments') is not null
     and exists (select 1 from information_schema.columns
                 where table_schema='public' and table_name='assignments' and column_name='project_id') then
    execute 'delete from public.assignments where project_id::text = any($1)'
      using array_remove(array[v_project_id,v_project_code,v_project_uuid], null);
  end if;

  if to_regclass('public.tasks') is not null
     and exists (select 1 from information_schema.columns
                 where table_schema='public' and table_name='tasks' and column_name='project_id') then
    execute 'delete from public.tasks where project_id::text = any($1)'
      using array_remove(array[v_project_id,v_project_code,v_project_uuid], null);
  end if;

  if to_regclass('public.payments') is not null
     and exists (select 1 from information_schema.columns
                 where table_schema='public' and table_name='payments' and column_name='project_id') then
    execute 'delete from public.payments where project_id::text = any($1)'
      using array_remove(array[v_project_id,v_project_code,v_project_uuid], null);
  end if;

  delete from public.projects
  where project_id::text = v_project_id;

  get diagnostics v_project_count = row_count;

  if v_project_count <> 1 then
    raise exception 'Project row was not deleted; transaction has been rolled back.';
  end if;

  return jsonb_build_object(
    'deleted', true,
    'project_id', v_project_id,
    'project_code', v_project_code,
    'credit_wallets_deleted', v_credit_count
  );
end;
$$;

revoke all on function public.delete_project_completely(text) from public;
grant execute on function public.delete_project_completely(text) to authenticated;

commit;
