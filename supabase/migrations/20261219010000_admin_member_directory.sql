-- Admin-only access to member names and email addresses.

create or replace function public.admin_member_directory()
returns table (full_name text, email text)
language sql
stable
security definer
set search_path = ''
as $$
  select
    coalesce(
      nullif(btrim(u.raw_user_meta_data ->> 'full_name'), ''),
      'Name not provided'
    ) as full_name,
    coalesce(u.email, 'No email address') as email
  from auth.users as u
  where public.is_admin()
  order by 1, 2;
$$;

revoke all on function public.admin_member_directory() from public;
revoke all on function public.admin_member_directory() from anon;
revoke all on function public.admin_member_directory() from authenticated;
grant execute on function public.admin_member_directory() to authenticated;

notify pgrst, 'reload schema';
