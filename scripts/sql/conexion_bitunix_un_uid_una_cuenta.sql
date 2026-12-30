-- Conexion de Bitunix: un UID vale para una sola cuenta, y el estado de la conexion lo pone SIEMPRE el robot.
-- (La persona solo llena su solicitud: que cuenta es, su UID, la captura y si quiere aviso por Telegram.)
--
-- Pegar TODO en Supabase -> SQL Editor -> Run. Se puede correr mas de una vez sin danar nada. No borra ni cambia datos de nadie.
-- Al final sale una tabla: las cinco filas deben decir "LISTO".

revoke insert, update on table public.user_exchange_connections from anon, authenticated;
grant insert (user_id, exchange, connect_path, uid, screenshot_path, notify_telegram)
    on table public.user_exchange_connections to authenticated;

drop policy if exists "usuario pide su propia conexion de exchange" on public.user_exchange_connections;
create policy "usuario pide su propia conexion de exchange"
    on public.user_exchange_connections for insert to authenticated
    with check (
        auth.uid() = user_id
        and status = 'pending' and reviewed_at is null and review_note is null
        and uid ~ '^[1-9][0-9]{4,19}$'
    );

do $$
begin
    create unique index if not exists user_exchange_connections_un_uid_una_cuenta
        on public.user_exchange_connections (exchange, uid) where status = 'connected';
exception when unique_violation then
    raise notice 'hay dos cuentas conectadas con el mismo UID: avisarle a Claude';
end $$;

-- la clasificacion saca el tiburon de cada quien solo de su volumen (create_rank_leaderboard.sql ya quedo igual)
do $$
begin
    execute regexp_replace(pg_get_functiondef('public.get_rank_leaderboard()'::regprocedure), 'c\.uid in \(''[0-9]+''\)', 'false');
end $$;

select '1. La persona no puede poner el estado' as que,
       case when has_column_privilege('authenticated', 'public.user_exchange_connections', 'status', 'insert') then 'FALTA' else 'LISTO' end as resultado
union all
select '2. La persona si puede pedir su conexion',
       case when has_column_privilege('authenticated', 'public.user_exchange_connections', 'uid', 'insert') then 'LISTO' else 'FALTA' end
union all
select '3. Toda solicitud entra en revision',
       case when count(*) = 1 and bool_and(with_check like '%pending%') then 'LISTO' else 'FALTA' end
  from pg_policies where schemaname = 'public' and tablename = 'user_exchange_connections' and cmd in ('INSERT', 'ALL', 'UPDATE')
union all
select '4. Un UID, una sola cuenta',
       case when exists (select 1 from pg_indexes where indexname = 'user_exchange_connections_un_uid_una_cuenta') then 'LISTO' else 'FALTA' end
union all
select '5. La clasificacion usa solo el volumen',
       case when pg_get_functiondef('public.get_rank_leaderboard()'::regprocedure) ~ 'c\.uid in' then 'FALTA' else 'LISTO' end
order by 1;
