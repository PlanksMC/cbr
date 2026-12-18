-- Carboard Republic: membership oath acceptance records
-- Apply this in the Supabase SQL editor or with the Supabase CLI.
-- No service-role or secret key is required by the application to write here.

create table if not exists public.membership_oath_acceptances (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users (id) on delete cascade,
  oath_version text not null,
  accepted_at timestamptz not null default now(),
  created_at timestamptz not null default now(),
  constraint membership_oath_acceptances_user_version_key
    unique (user_id, oath_version)
);

comment on table public.membership_oath_acceptances is
  'Immutable, dated records of membership oath acceptances.';

comment on column public.membership_oath_acceptances.user_id is
  'Supabase Auth user that accepted the agreement.';

comment on column public.membership_oath_acceptances.oath_version is
  'Version of the agreement that was accepted.';

comment on column public.membership_oath_acceptances.accepted_at is
  'Timestamp supplied by the server when the member accepted the agreement.';

alter table public.membership_oath_acceptances enable row level security;

-- Members may read only their own acceptance records.
create policy "Members can view their own oath acceptances"
  on public.membership_oath_acceptances
  for select
  to authenticated
  using (auth.uid() = user_id);

-- Members may insert their own acceptance record only.
-- The application uses ON CONFLICT DO NOTHING, so no UPDATE policy is needed.
create policy "Members can record their own oath acceptance"
  on public.membership_oath_acceptances
  for insert
  to authenticated
  with check (
    auth.uid() = user_id
    and length(oath_version) > 0
  );

-- No UPDATE or DELETE policy exists by design. Acceptance records are immutable.

grant select, insert on public.membership_oath_acceptances to authenticated;
