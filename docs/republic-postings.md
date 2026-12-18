# Republic Postings

Republic postings are managed at `/admin/updates` and listed at `/updates`.
Administrators can save drafts or publish posts for everyone or for accounts
with confirmed email addresses.

Administrators can also see registered account names and email addresses in
the member dashboard. The directory does not expose passwords or credentials.

## App configuration

Local development reads `NEXT_PUBLIC_SUPABASE_URL` and
`NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY` from `.env.local`. That file is ignored
by Git and is not included in deployments. For a Netlify deployment, add the
same variable names under the site's environment-variable settings and
redeploy. A publishable key is intended for client-side use; do not use a
service-role key in the app.

## Supabase setup

Apply `supabase/migrations/20261219000000_republic_updates.sql` in the Supabase
SQL editor, or apply the migration with the Supabase CLI after linking the
project:

The migration can be safely re-applied if its setup was only partially
completed. It refreshes the API schema cache after creating the tables and
policies.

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

For the administrator-only member directory, also apply
`supabase/migrations/20261219010000_admin_member_directory.sql`. Its database
function returns only names and email addresses and checks the caller's admin
role.

The administrator signs in and opens the admin links on the member dashboard.
The admin page, every publish or delete action, and the member-directory
function verify the administrator role on the server. Row Level Security
provides the database access boundary as well.

Drafts remain private to administrators and can be published later from the
recent-postings list. Publishing a draft sets its publication time and makes
it visible to the selected audience. Administrators can permanently delete a
posting from that list after confirming the action.

## Posting audiences

- **Everyone (public):** visible to signed-out visitors and all signed-in users.
- **Confirmed email accounts:** visible only to signed-in users whose email
  address has been confirmed.

Published audience restrictions are enforced by the migration's RLS policies;
they do not rely on the page UI. Drafts are visible only to administrators.
