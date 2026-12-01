-- English Speaking Tracker: Supabase setup
-- Run this once in a NEW Supabase project: Supabase -> SQL Editor -> New query -> paste -> Run.
-- (The current project "English Speaking" already has this. Run it only for a new project.)

create extension if not exists pgcrypto with schema extensions;

create table if not exists public.es_accounts (
  id text primary key,                 -- 'b<batch>-r<roll>', e.g. b5-r12
  batch text not null,
  roll text not null,
  email text unique,                   -- recovery email (lower case)
  name text not null default '',
  data jsonb not null default '{}'::jsonb,  -- the student's whole progress
  secret text not null,                -- key held only by the student's own devices
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
alter table public.es_accounts enable row level security;
-- No policies on purpose: the table can't be read directly.
-- The app uses only the four functions below.
revoke all on public.es_accounts from anon, authenticated;

-- Claim a Batch + Roll. New -> returns a secret. Already taken -> the app asks for the email.
create or replace function public.es_register(p_id text, p_batch text, p_roll text)
returns jsonb language plpgsql security definer set search_path = public, extensions as $$
declare r public.es_accounts; s text;
begin
  if p_id !~ '^b[a-z0-9-]{1,30}-r[a-z0-9-]{1,30}$' then raise exception 'bad id'; end if;
  select * into r from public.es_accounts where id = p_id;
  if not found then
    s := encode(gen_random_bytes(24), 'hex');
    insert into public.es_accounts(id, batch, roll, secret) values (p_id, left(p_batch, 40), left(p_roll, 40), s);
    return jsonb_build_object('status', 'new', 'secret', s);
  end if;
  if r.email is null then
    return jsonb_build_object('status', 'new', 'secret', r.secret);
  end if;
  return jsonb_build_object('status', 'exists');
end $$;

-- Save progress (needs the account's secret).
create or replace function public.es_save(p_id text, p_secret text, p_email text, p_name text, p_data jsonb)
returns jsonb language plpgsql security definer set search_path = public as $$
declare em text := nullif(lower(trim(p_email)), '');
begin
  if not exists (select 1 from public.es_accounts where id = p_id and secret = p_secret) then
    return jsonb_build_object('status', 'denied');
  end if;
  if em is not null and exists (select 1 from public.es_accounts where email = em and id <> p_id) then
    return jsonb_build_object('status', 'email_taken');
  end if;
  if octet_length(p_data::text) > 2000000 then raise exception 'too large'; end if;
  update public.es_accounts
     set email = coalesce(em, email), name = left(coalesce(p_name, ''), 120), data = p_data, updated_at = now()
   where id = p_id;
  return jsonb_build_object('status', 'ok');
end $$;

-- Read the latest progress (needs the secret).
create or replace function public.es_pull(p_id text, p_secret text)
returns jsonb language sql security definer set search_path = public as $$
  select jsonb_build_object('data', data, 'updated_at', updated_at)
    from public.es_accounts where id = p_id and secret = p_secret;
$$;

-- Restore on a new phone or browser with the recovery email.
create or replace function public.es_restore(p_email text)
returns jsonb language sql security definer set search_path = public as $$
  select jsonb_build_object('id', id, 'batch', batch, 'roll', roll, 'name', name, 'data', data, 'secret', secret)
    from public.es_accounts where email = lower(trim(p_email)) and email is not null;
$$;

revoke all on function public.es_register(text, text, text) from public;
revoke all on function public.es_save(text, text, text, text, jsonb) from public;
revoke all on function public.es_pull(text, text) from public;
revoke all on function public.es_restore(text) from public;
grant execute on function public.es_register(text, text, text) to anon, authenticated;
grant execute on function public.es_save(text, text, text, text, jsonb) to anon, authenticated;
grant execute on function public.es_pull(text, text) to anon, authenticated;
grant execute on function public.es_restore(text) to anon, authenticated;
