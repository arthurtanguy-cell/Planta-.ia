-- Plantania : suppression du compte par l'utilisateur lui-même (exigée par l'App Store et Google Play).
-- À exécuter une fois dans Supabase → SQL Editor → New query → Run.
-- Le site appelle cette fonction (bouton « Supprimer mon compte » dans « Mon compte ») ; sans elle, il propose la demande par e-mail.
create or replace function public.delete_my_account()
returns void
language plpgsql
security definer
set search_path = public, auth
as $$
declare uid uuid := auth.uid();
begin
  if uid is null then
    raise exception 'non connecté';
  end if;
  delete from public.backups where user_id = uid;
  delete from public.usage_events where user_id = uid;
  delete from public.profiles where id = uid;
  delete from auth.users where id = uid;
end;
$$;
revoke all on function public.delete_my_account() from public, anon;
grant execute on function public.delete_my_account() to authenticated;
