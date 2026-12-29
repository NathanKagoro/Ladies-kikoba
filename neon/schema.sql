-- Kikoba shared database (Neon project: ladies-kikoba, Frankfurt).
-- Needs Neon Auth and the Data API turned on first: they create auth.uid() and the
-- authenticated role used here. Run once in the Neon console SQL Editor.
-- Model: admins (katibu, mwenyekiti, mweka hazina) hold the full group books.
-- Each member can only read her own statement, which the admin app publishes on every save.

create extension if not exists pgcrypto;

create table if not exists public.groups (
  id uuid primary key default gen_random_uuid(),
  name text not null default '',
  state jsonb not null default '{}'::jsonb,
  version integer not null default 0,
  updated_at timestamptz not null default now()
);

create table if not exists public.group_admins (
  group_id uuid not null references public.groups(id) on delete cascade,
  user_id uuid not null, -- a Neon Auth user id (neon_auth."user".id)
  primary key (group_id, user_id)
);

-- Join codes the katibu gives each member. Never readable from the app directly.
create table if not exists public.member_codes (
  group_id uuid not null references public.groups(id) on delete cascade,
  phone text not null,
  code text not null,
  primary key (group_id, phone)
);

-- Which login belongs to which member (by phone) in which group.
create table if not exists public.member_links (
  user_id uuid not null, -- a Neon Auth user id (neon_auth."user".id)
  group_id uuid not null references public.groups(id) on delete cascade,
  phone text not null,
  primary key (user_id, group_id)
);

-- One statement per member, written by admins.
create table if not exists public.statements (
  group_id uuid not null references public.groups(id) on delete cascade,
  phone text not null,
  data jsonb not null,
  updated_at timestamptz not null default now(),
  primary key (group_id, phone)
);

alter table public.groups enable row level security;
alter table public.group_admins enable row level security;
alter table public.member_codes enable row level security;
alter table public.member_links enable row level security;
alter table public.statements enable row level security;

create or replace function public.is_admin(gid uuid) returns boolean
language sql stable security definer set search_path = public as $$
  select exists (select 1 from group_admins where group_id = gid and user_id = auth.uid());
$$;

drop policy if exists "admins read group" on public.groups;
create policy "admins read group" on public.groups for select to authenticated using (public.is_admin(id));

drop policy if exists "see own admin rows" on public.group_admins;
create policy "see own admin rows" on public.group_admins for select to authenticated using (user_id = auth.uid() or public.is_admin(group_id));

drop policy if exists "see own links" on public.member_links;
create policy "see own links" on public.member_links for select to authenticated using (user_id = auth.uid() or public.is_admin(group_id));

drop policy if exists "read own statement" on public.statements;
create policy "read own statement" on public.statements for select to authenticated using (
  public.is_admin(group_id) or exists (
    select 1 from member_links l
    where l.user_id = auth.uid() and l.group_id = statements.group_id and l.phone = statements.phone
  )
);

-- Create a group; the caller becomes its first admin.
create or replace function public.create_group(p_state jsonb) returns uuid
language plpgsql security definer set search_path = public as $$
declare gid uuid;
begin
  if auth.uid() is null then raise exception 'not_signed_in'; end if;
  insert into groups (name, state) values (coalesce(p_state->'settings'->>'groupName', ''), p_state) returning id into gid;
  insert into group_admins (group_id, user_id) values (gid, auth.uid());
  return gid;
end $$;

-- Save the books, statements and join codes in one step. Fails with 'conflict' if someone saved in between.
create or replace function public.save_group(gid uuid, p_state jsonb, p_version integer, p_statements jsonb, p_codes jsonb)
returns integer language plpgsql security definer set search_path = public as $$
declare v integer;
begin
  if not public.is_admin(gid) then raise exception 'not_admin'; end if;
  update groups set state = p_state, version = version + 1, updated_at = now(),
    name = coalesce(p_state->'settings'->>'groupName', name)
  where id = gid and version = p_version returning version into v;
  if v is null then raise exception 'conflict'; end if;

  delete from statements where group_id = gid;
  insert into statements (group_id, phone, data)
    select gid, x.phone, x.data from jsonb_to_recordset(coalesce(p_statements, '[]'::jsonb)) as x(phone text, data jsonb)
    where x.phone is not null and x.phone <> '';

  delete from member_codes where group_id = gid;
  insert into member_codes (group_id, phone, code)
    select gid, x.phone, x.code from jsonb_to_recordset(coalesce(p_codes, '[]'::jsonb)) as x(phone text, code text)
    where x.phone is not null and x.phone <> '' and x.code is not null;
  return v;
end $$;

-- Failed join-code attempts, to stop anyone guessing codes.
create table if not exists public.claim_failures (
  phone text not null,
  at timestamptz not null default now()
);
create index if not exists claim_failures_phone_at on public.claim_failures (phone, at);
alter table public.claim_failures enable row level security;

-- Read access only; every change goes through the functions above and below.
revoke all on all tables in schema public from public, anonymous, authenticated;
grant usage on schema public to authenticated;
grant select on public.groups, public.group_admins, public.member_links, public.statements to authenticated;

-- A member links her login using the phone number and join code from the treasurer.
-- Returns the number of groups linked, 0 for a wrong code, -1 when the phone is locked
-- after 10 wrong tries in 24 hours.
create or replace function public.claim_member(p_phone text, p_code text) returns integer
language plpgsql security definer set search_path = public as $$
declare n integer;
begin
  if auth.uid() is null then raise exception 'not_signed_in'; end if;
  if (select count(*) from claim_failures where phone = p_phone and at > now() - interval '24 hours') >= 10 then
    return -1;
  end if;
  insert into member_links (user_id, group_id, phone)
    select auth.uid(), c.group_id, c.phone from member_codes c where c.phone = p_phone and c.code = p_code
  on conflict (user_id, group_id) do update set phone = excluded.phone;
  get diagnostics n = row_count;
  if n = 0 then insert into claim_failures (phone) values (p_phone); end if;
  return n;
end $$;

-- An admin gives admin rights to a member who has already signed in at least once.
create or replace function public.make_admin(gid uuid, p_phone text) returns integer
language plpgsql security definer set search_path = public as $$
declare n integer;
begin
  if not public.is_admin(gid) then raise exception 'not_admin'; end if;
  insert into group_admins (group_id, user_id)
    select gid, l.user_id from member_links l where l.group_id = gid and l.phone = p_phone
  on conflict do nothing;
  get diagnostics n = row_count;
  return n;
end $$;

-- Only signed-in people may call these; each also checks who is calling.
revoke all on function public.create_group(jsonb) from public;
revoke all on function public.save_group(uuid, jsonb, integer, jsonb, jsonb) from public;
revoke all on function public.claim_member(text, text) from public;
revoke all on function public.make_admin(uuid, text) from public;
grant execute on function public.create_group(jsonb) to authenticated;
grant execute on function public.save_group(uuid, jsonb, integer, jsonb, jsonb) to authenticated;
grant execute on function public.claim_member(text, text) to authenticated;
grant execute on function public.make_admin(uuid, text) to authenticated;
revoke all on function public.is_admin(uuid) from public;
grant execute on function public.is_admin(uuid) to authenticated;

-- Payments members report from their own login; the treasurer confirms or rejects them.
create table if not exists public.payment_claims (
  id uuid primary key default gen_random_uuid(),
  group_id uuid not null references public.groups(id) on delete cascade,
  user_id uuid not null, phone text not null,
  amount numeric not null check (amount > 0), paid_on date not null,
  what text not null default '', note text not null default '',
  status text not null default 'pending' check (status in ('pending','approved','rejected')),
  created_at timestamptz not null default now(), decided_at timestamptz, decided_by uuid, reply text not null default ''
);
alter table public.payment_claims enable row level security;
drop policy if exists "own or admin claims" on public.payment_claims;
create policy "own or admin claims" on public.payment_claims for select to authenticated using (user_id = auth.uid() or public.is_admin(group_id));
grant select on public.payment_claims to authenticated;

create or replace function public.submit_claim(p_amount numeric, p_date date, p_what text, p_note text) returns uuid
language plpgsql security definer set search_path = public as $$
declare l record; nid uuid;
begin
  select * into l from member_links where user_id = auth.uid() limit 1;
  if l is null then raise exception 'not a member'; end if;
  if p_amount is null or p_amount <= 0 or p_amount > 1000000000 then raise exception 'bad amount'; end if;
  if (select count(*) from payment_claims where user_id = auth.uid() and status = 'pending') >= 20 then raise exception 'too many pending'; end if;
  insert into payment_claims (group_id, user_id, phone, amount, paid_on, what, note)
  values (l.group_id, auth.uid(), l.phone, p_amount, coalesce(p_date, current_date), left(coalesce(p_what,''),80), left(coalesce(p_note,''),300))
  returning id into nid;
  return nid;
end $$;

create or replace function public.decide_claim(p_id uuid, p_status text, p_reply text) returns integer
language plpgsql security definer set search_path = public as $$
declare n integer;
begin
  if p_status not in ('approved','rejected') then raise exception 'bad status'; end if;
  update payment_claims c set status = p_status, decided_at = now(), decided_by = auth.uid(), reply = left(coalesce(p_reply,''),300)
  where c.id = p_id and c.status = 'pending' and public.is_admin(c.group_id);
  get diagnostics n = row_count; return n;
end $$;

create or replace function public.cancel_claim(p_id uuid) returns integer
language plpgsql security definer set search_path = public as $$
declare n integer;
begin
  delete from payment_claims where id = p_id and user_id = auth.uid() and status = 'pending';
  get diagnostics n = row_count; return n;
end $$;

revoke all on function public.submit_claim(numeric, date, text, text), public.decide_claim(uuid, text, text), public.cancel_claim(uuid) from public;
grant execute on function public.submit_claim(numeric, date, text, text), public.decide_claim(uuid, text, text), public.cancel_claim(uuid) to authenticated;
