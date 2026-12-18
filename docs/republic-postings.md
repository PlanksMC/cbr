# Republic Postings

Republic postings are managed at `/admin/updates` and listed at `/updates`.
Administrators can save drafts or publish posts for everyone or for accounts
with confirmed email addresses.

## Supabase setup

Apply `supabase/migrations/20261219000000_republic_updates.sql` in the Supabase
SQL editor, or apply the migration with the Supabase CLI after linking the
project:

```powershell
supabase db push
```

After the administrator has registered an account, assign the admin role from
the Supabase SQL editor. Replace the example email with that account's address:

```sql
insert into public.admin_roles (user_id, role)
select id, 'admin'
from auth.users
where email = 'admin@example.com'
on conflict (user_id) do update set role = 'admin';
```

The administrator signs in and opens the Admin: publish postings link on the
member dashboard. The admin page and every publish action verify the
administrator role on the server. Row Level Security provides the database
access boundary as well.

Drafts remain private to administrators and can be published later from the
recent-postings list. Publishing a draft sets its publication time and makes
it visible to the selected audience.

## Posting audiences

- **Everyone (public):** visible to signed-out visitors and all signed-in users.
- **Confirmed email accounts:** visible only to signed-in users whose email
  address has been confirmed.

Published audience restrictions are enforced by the migration's RLS policies;
they do not rely on the page UI. Drafts are visible only to administrators.
