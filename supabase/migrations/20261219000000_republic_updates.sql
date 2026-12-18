-- Carboard Republic: admin roles and Republic Postings
-- Apply this in the Supabase SQL editor or with the Supabase CLI.
-- The application only uses the publishable key; all access is enforced with RLS.

-- ---------------------------------------------------------------------------
-- Admin roles
-- ---------------------------------------------------------------------------

create table if not exists public.admin_roles (
  user_id uuid primary key references auth.users (id) on delete cascade,
  role text not null default 'admin' check (role = 'admin'),
  created_at timestamptz not null default now()
);

comment on table public.admin_roles is
  'Administrative role assignments. Rows are created by a database administrator, not by the website.';

alter table public.admin_roles enable row level security;

create or replace function public.is_admin()
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select exists (
    select 1
    from public.admin_roles
    where user_id = auth.uid()
      and role = 'admin'
  );
$$;

revoke all on function public.is_admin() from public;
grant execute on function public.is_admin() to anon, authenticated;

drop policy if exists "Admins can view administrative roles"
  on public.admin_roles;
create policy "Admins can view administrative roles"
  on public.admin_roles
  for select
  to authenticated
  using (public.is_admin());

grant select on public.admin_roles to authenticated;

-- Bootstrap an administrator after the account has registered:
-- insert into public.admin_roles (user_id, role)
-- select id, 'admin'
-- from auth.users
-- where email = 'your-email@example.com'
-- on conflict (user_id) do update set role = 'admin';

-- ---------------------------------------------------------------------------
-- Confirmed-account check
-- ---------------------------------------------------------------------------

create or replace function public.is_confirmed_email_account()
returns boolean
language sql
stable
security definer
set search_path = public, auth
as $$
  select exists (
    select 1
    from auth.users
    where id = auth.uid()
      and email_confirmed_at is not null
  );
$$;

revoke all on function public.is_confirmed_email_account() from public;
grant execute on function public.is_confirmed_email_account() to anon, authenticated;

-- ---------------------------------------------------------------------------
-- Republic Postings
-- ---------------------------------------------------------------------------

create table if not exists public.republic_updates (
  id uuid primary key default gen_random_uuid(),
  title text not null
    check (char_length(btrim(title)) between 1 and 160),
  summary text
    check (summary is null or char_length(btrim(summary)) <= 300),
  body text not null
    check (char_length(btrim(body)) between 1 and 8000),
  audience text not null default 'public'
    check (audience in ('public', 'confirmed')),
  status text not null default 'draft'
    check (status in ('draft', 'published')),
  published_at timestamptz,
  created_by uuid not null references auth.users (id) on delete cascade,
  updated_by uuid not null references auth.users (id) on delete cascade,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  constraint republic_updates_publication_state
    check (
      (status = 'draft' and published_at is null)
      or (status = 'published' and published_at is not null)
    )
);

comment on table public.republic_updates is
  'Official public and confirmed-account postings published by authorized administrators.';

comment on column public.republic_updates.audience is
  'public is visible to everyone; confirmed is visible to signed-in users with confirmed email addresses.';

comment on column public.republic_updates.status is
  'draft is admin-only; published is visible according to audience.';

create index if not exists republic_updates_public_register
  on public.republic_updates (status, audience, published_at desc);

create or replace function public.set_republic_updates_updated_at()
returns trigger
language plpgsql
set search_path = public
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

drop trigger if exists republic_updates_set_updated_at on public.republic_updates;
create trigger republic_updates_set_updated_at
  before update on public.republic_updates
  for each row execute function public.set_republic_updates_updated_at();

alter table public.republic_updates enable row level security;

drop policy if exists "Admins manage Republic Postings"
  on public.republic_updates;
create policy "Admins manage Republic Postings"
  on public.republic_updates
  for all
  to authenticated
  using (public.is_admin())
  with check (public.is_admin());

drop policy if exists "Everyone can view public postings"
  on public.republic_updates;
create policy "Everyone can view public postings"
  on public.republic_updates
  for select
  to anon, authenticated
  using (status = 'published' and audience = 'public');

drop policy if exists "Confirmed accounts can view confirmed-account postings"
  on public.republic_updates;
create policy "Confirmed accounts can view confirmed-account postings"
  on public.republic_updates
  for select
  to authenticated
  using (
    status = 'published'
    and audience = 'confirmed'
    and public.is_confirmed_email_account()
  );

grant select on public.republic_updates to anon, authenticated;
grant insert, update, delete on public.republic_updates to authenticated;

notify pgrst, 'reload schema';
