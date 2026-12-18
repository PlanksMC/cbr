# Membership Oath Acceptance — Database Design

This document explains how membership oath acceptance is stored and why.

## Goal

Registration now includes a real review-and-accept step for the full
**Official Membership Oath & Agreement**. When a member accepts, the site records:

- which user accepted,
- which version of the agreement they accepted, and
- the server-side timestamp of acceptance.

## Storage approach

There are two layers:

1. **Supabase Auth metadata (immediate)**
   - At `signUp`, the acceptance is written to `auth.users.raw_user_meta_data`
     through `options.data`:
     - `oath_accepted: true`
     - `oath_version`
     - `oath_accepted_at`
   - This works even before email confirmation and does not require a custom table.

2. **Auditable table (after authentication)**
   - `public.membership_oath_acceptances`
   - Once the member has a session (sign-in or email confirmation), the app copies
     the metadata into this table with `ON CONFLICT DO NOTHING`.
   - If the migration has not been applied yet, the copy fails safely and
     authentication still succeeds. A warning is written to the server log.

## Schema

```text
membership_oath_acceptances
- id            uuid primary key (gen_random_uuid())
- user_id       uuid not null -> auth.users(id) on delete cascade
- oath_version  text not null
- accepted_at   timestamptz not null default now()
- created_at    timestamptz not null default now()
```

Constraint:

```text
unique (user_id, oath_version)
```

This means one record per member per agreement version. If the agreement is
revised later, a new version gets a new record without overwriting history.

## Row Level Security

RLS is enabled. Policies:

| Operation | Policy | Result |
| --- | --- | --- |
| SELECT | `auth.uid() = user_id` | Members read only their own records |
| INSERT | `auth.uid() = user_id` and non-empty version | Members record only their own acceptance |
| UPDATE | No policy | Denied |
| DELETE | No policy | Denied |

Acceptance records are immutable. The application intentionally uses
`ignoreDuplicates: true` on upsert so it never needs an UPDATE policy.

## Security notes

- No service-role key or secret key is used anywhere in client-side code.
- The table is written with the member's authenticated session and the anon/publishable key.
- Admin review tooling should use the service role only from a trusted server environment.
- The timestamp is generated on the server, not trusted from the browser.

## Applying the table

Migration file:

```text
supabase/migrations/20261218000000_membership_oath.sql
```

Apply it in the Supabase dashboard SQL editor, or with the Supabase CLI once the
project is linked:

```powershell
supabase db push
```

After applying it, new acceptances will be copied from Auth metadata into the
table on the member's first confirmed sign-in. Existing members would need a
small backfill script if you later add members who registered before this change.

## Current agreement version

```text
2026-12-18.1
```

Stored in `src/lib/membership-oath.ts`. Change this whenever the agreement text
changes so previously accepted versions remain identifiable.
