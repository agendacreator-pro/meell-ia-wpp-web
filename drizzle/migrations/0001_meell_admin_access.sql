create table public.admin_allowlist (email text primary key);
grant all on public.admin_allowlist to service_role;
alter table public.admin_allowlist enable row level security;
insert into public.admin_allowlist(email) values('agendacreatorpro@gmail.com');
create function public.assign_meell_admin() returns trigger language plpgsql security definer set search_path='' as $$ begin if new.email_confirmed_at is not null and exists(select 1 from public.admin_allowlist where email=lower(new.email)) then insert into public.user_roles(user_id,role) values(new.id,'admin') on conflict do nothing; else delete from public.user_roles where user_id=new.id; end if; return new; end $$;
revoke execute on function public.assign_meell_admin() from public,anon,authenticated;
create trigger meell_admin_identity after insert or update of email,email_confirmed_at on auth.users for each row execute function public.assign_meell_admin();
insert into public.user_roles(user_id,role) select id,'admin' from auth.users where lower(email)='agendacreatorpro@gmail.com' and email_confirmed_at is not null on conflict do nothing;