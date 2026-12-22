-- Clasificación mundial de "Tu Rango" (pagina /herramientas/progreso, ver
-- docs/rangos-tiburones-cicatrices.md). Pedido de Juan (dic-2026): top de la manada por RANGO
-- (tiburon del mes), CICATRICES DE BATALLA y RACHA - NUNCA el volumen (es personal).
--
--   get_rank_leaderboard() -> top 50 + la fila de quien la pide (si esta mas abajo), con:
--     pos, username, rank_id, scars, best_streak, current_streak, is_me
--   Nunca devuelve user_id, correo ni volumen. Solo usuarios con sesion iniciada pueden llamarla.
--
-- Orden: tiburon (rango del mes) > cicatrices > mejor racha > nombre.
-- Entran todas las personas que han entrado al menos una vez (fila 'daily_visit').
--
-- OJO, si cambian las reglas en la pagina hay que cambiarlas AQUI TAMBIEN:
--   - niveles de cada cicatriz = SKC_SCARS en assets/js/app/29d-core-06c-progreso.js (55 en total)
--   - el dueño y los probadores son Megalodon fijo = OWNER_USER_ID / TESTER_BITUNIX_UIDS
--     en assets/js/app/29c-core-06b-extras.js
--
-- Nombre a mostrar: username elegido -> nombre de Google -> "Tiburón anónimo" (NO se
-- usa el pedazo del correo antes de la @, para no exponerlo).
--
-- Ejecutar en el SQL editor de Supabase. Seguro de correr mas de una vez (volver a correrlo
-- cada vez que cambie este archivo).
--
-- dic-2026 (5): se elimino la cicatriz "Cazador Arcade" (Juan quito el minijuego y la ruleta del sitio). Al final se
-- borran la tabla de puntajes y las dos funciones de ese ranking, que ya nadie usa.
-- dic-2026 (4): fuera de la clasificacion el dueño (Juan) y el probador (Jeison): solo usuarios reales.
-- dic-2026 (3): + 4o nivel DIAMANTE en las cicatrices de varios niveles (ver SKC_SCARS).
-- dic-2026 (2): + 6 cicatrices de LARGO plazo: Leyenda del Arrecife (visitas 150/250/365), Racha de
-- Hierro (mejor racha 60/120/365), Mes Perfecto (meses completos 1/3/6), Raices Profundas (meses desde
-- que creo la cuenta 3/6/12), Dominio del Oceano (meses Gran Blanco+ 1/3/6), Oraculo de la Manada
-- (trivias 100/180/365).
-- dic-2026: + cicatriz "Tiburon Veterano" (meses con tiburon, niveles 3/6/12), que sale de
-- user_exchange_volume_history. Por eso tambien se deja que cada persona lea SU PROPIO historial
-- (la pagina cuenta sus meses; nadie ve el historial de otro).

drop policy if exists "usuario ve su propio historial de volumen" on public.user_exchange_volume_history;
create policy "usuario ve su propio historial de volumen"
    on public.user_exchange_volume_history for select
    using (auth.uid() = user_id);

create or replace function public.get_rank_leaderboard()
returns table(pos integer, username text, rank_id text, scars integer, best_streak integer,
              current_streak integer, is_me boolean)
language plpgsql
security definer
set search_path = public, auth, pg_temp
as $$
declare
  v_me uuid := auth.uid();
  v_month text := to_char(now() at time zone 'utc', 'YYYY-MM');
  v_today date := (now() at time zone 'utc')::date;
begin
  if v_me is null then
    raise exception 'inicia sesion para ver la clasificacion';
  end if;
  return query
  with players as (
    select distinct e.user_id from user_colmillos_events e where e.event_type = 'daily_visit'
      -- dic-2026 (Juan): solo usuarios REALES. Fuera el dueño y el probador (WIP_UNLOCKED_USER_IDS
      -- en assets/js/app/01-core-01-base.js). Si se agrega otro probador, sumarlo aqui tambien.
      and e.user_id not in ('e4309251-6078-4233-aab3-6ab8d6c624e1'::uuid, '7fc2bf39-44e5-4055-aacb-e9f88bff6adc'::uuid)
  ),
  days as (  -- dias visitados + dias tapados con salvavidas (igual que la pagina)
    select distinct e.user_id, e.period_key::date as d
    from user_colmillos_events e
    where e.event_type in ('daily_visit', 'streak_shield') and e.period_key ~ '^\d{4}-\d{2}-\d{2}$'
  ),
  islands as (  -- tramos de dias seguidos ("gaps and islands")
    select user_id, count(*)::int as len, max(d) as last_day
    from (select user_id, d, d - (row_number() over (partition by user_id order by d))::int as grp from days) t
    group by user_id, grp
  ),
  streaks as (
    select user_id, max(len) as best,
           coalesce(max(len) filter (where last_day >= v_today - 1), 0) as cur
    from islands group by user_id
  ),
  ev as (
    select e.user_id,
      count(*) filter (where e.event_type = 'daily_visit') as visits,
      count(*) filter (where e.event_type = 'trivia_correct') as trivia,
      count(*) filter (where e.event_type like 'purchase\_%' and e.event_type <> 'purchase_raffle_ticket') as purchases,
      count(*) filter (where e.event_type = 'profile_completed') as profile,
      count(*) filter (where e.event_type = 'telegram_connected') as telegram,
      count(*) filter (where e.event_type = 'bitunix_connected') as bitunix
    from user_colmillos_events e
    where e.user_id in (select user_id from players)
    group by e.user_id
  ),
  mo as (  -- meses con tiburon (Tiburon Veterano) y meses Gran Blanco o mas (Dominio del Oceano)
    select h.user_id, count(*) filter (where h.current_rank <> 'sin_rango') as months,
           count(*) filter (where h.current_rank in ('gran_blanco', 'ballena', 'alfa')) as big_months
    from user_exchange_volume_history h group by h.user_id
  ),
  pm as (  -- meses completos pasados con todos sus dias (Mes Perfecto)
    select x.user_id, count(*) as perfect_months from (
      select user_id, date_trunc('month', d) as m, count(*) as n from days group by user_id, date_trunc('month', d)
    ) x
    where x.m < date_trunc('month', v_today::timestamp)
      and x.n >= extract(day from (x.m + interval '1 month' - interval '1 day'))
    group by x.user_id
  ),
  jr as (
    select t.user_id, count(*) as journal, count(*) filter (where t.pnl > 0) as wins
    from trade_journal_trades t where t.status = 'closed' group by t.user_id
  ),
  base as (
    select p.user_id,
      coalesce(nullif(u.raw_user_meta_data->>'username', ''), nullif(u.raw_user_meta_data->>'full_name', ''),
               nullif(u.raw_user_meta_data->>'name', ''), 'Tiburón anónimo') as uname,
      case
        when p.user_id = 'e4309251-6078-4233-aab3-6ab8d6c624e1'::uuid then 'alfa'
        when exists (select 1 from user_exchange_connections c where c.user_id = p.user_id
                     and c.exchange = 'bitunix' and c.uid in ('925977920')) then 'alfa'
        else coalesce((select v.current_rank from user_exchange_volume v
                       where v.user_id = p.user_id and v.month = v_month), 'sin_rango')
      end as rk,
      coalesce(s.best, 0) as best, coalesce(s.cur, 0) as cur,
      coalesce(ev.visits, 0) as visits, coalesce(ev.trivia, 0) as trivia,
      coalesce(ev.purchases, 0) as purchases, coalesce(ev.profile, 0) as profile, coalesce(ev.telegram, 0) as telegram,
      greatest(coalesce(ev.bitunix, 0), (select count(*) from user_exchange_connections c
               where c.user_id = p.user_id and c.exchange = 'bitunix' and c.status = 'connected')) as bitunix,
      coalesce(jr.journal, 0) as journal, coalesce(jr.wins, 0) as wins, coalesce(mo.months, 0) as months,
      coalesce(mo.big_months, 0) as big_months, coalesce(pm.perfect_months, 0) as perfect_months,
      floor(extract(epoch from (now() - u.created_at)) / (30.44 * 86400))::int as age
    from players p
    join auth.users u on u.id = p.user_id
    left join streaks s on s.user_id = p.user_id
    left join ev on ev.user_id = p.user_id
    left join jr on jr.user_id = p.user_id
    left join mo on mo.user_id = p.user_id
    left join pm on pm.user_id = p.user_id
  ),
  scored as (
    select b.*,
      ( (b.visits >= 7)::int + (b.visits >= 30)::int + (b.visits >= 100)::int
      + (b.best >= 3)::int + (b.best >= 7)::int + (b.best >= 30)::int
      + (b.trivia >= 1)::int + (b.trivia >= 10)::int + (b.trivia >= 50)::int
      + (b.purchases >= 1)::int + (b.purchases >= 5)::int + (b.purchases >= 15)::int
      + (b.journal >= 1)::int + (b.journal >= 25)::int + (b.journal >= 100)::int
      + (b.wins >= 1)::int + (b.wins >= 10)::int + (b.wins >= 50)::int
      + (b.months >= 3)::int + (b.months >= 6)::int + (b.months >= 12)::int
      + (b.visits >= 150)::int + (b.visits >= 250)::int + (b.visits >= 365)::int
      + (b.best >= 60)::int + (b.best >= 120)::int + (b.best >= 365)::int
      + (b.perfect_months >= 1)::int + (b.perfect_months >= 3)::int + (b.perfect_months >= 6)::int
      + (b.age >= 3)::int + (b.age >= 6)::int + (b.age >= 12)::int
      + (b.big_months >= 1)::int + (b.big_months >= 3)::int + (b.big_months >= 6)::int
      + (b.trivia >= 100)::int + (b.trivia >= 180)::int + (b.trivia >= 365)::int
      + (b.visits >= 200)::int + (b.best >= 60)::int + (b.trivia >= 100)::int
      + (b.purchases >= 40)::int + (b.journal >= 500)::int + (b.wins >= 250)::int + (b.months >= 24)::int
      + (b.visits >= 730)::int + (b.best >= 500)::int + (b.perfect_months >= 12)::int + (b.age >= 24)::int
      + (b.big_months >= 12)::int + (b.trivia >= 730)::int
      + (b.profile >= 1)::int + (b.telegram >= 1)::int + (b.bitunix >= 1)::int )::int as sc,
      case b.rk when 'cria' then 1 when 'explorador' then 2 when 'cazador' then 3 when 'depredador' then 4
                when 'gran_blanco' then 5 when 'ballena' then 6 when 'alfa' then 7 else 0 end as rk_ord
    from base b
  ),
  ranked as (
    select row_number() over (order by sc2.rk_ord desc, sc2.sc desc, sc2.best desc, sc2.uname)::int as p, sc2.*
    from scored sc2
  )
  select r.p, r.uname, r.rk, r.sc, r.best::int, r.cur::int, (r.user_id = v_me)
  from ranked r
  where r.p <= 50 or r.user_id = v_me
  order by r.p;
end;
$$;

revoke all on function public.get_rank_leaderboard() from public;
grant execute on function public.get_rank_leaderboard() to authenticated;

-- Limpieza del minijuego eliminado (dic-2026): puntajes guardados y funciones de su ranking.
-- Los Sharkoins que cada quien ya gano NO se tocan (estan en user_colmillos_events).
drop function if exists public.get_colm_leaderboard(text);
drop function if exists public.get_colm_leaderboard_for_award(timestamptz, timestamptz);
drop table if exists public.colm_game_scores;
