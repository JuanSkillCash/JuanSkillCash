-- Rango "MES VENCIDO" (Juan, dic-2026; ver docs/rangos-tiburones-cicatrices.md).
-- Agrega 2 columnas a user_exchange_volume que llena el robot scripts/update_bitunix_volume.py:
--   live_rank   = el tiburon que da lo operado ESTE mes (= el que tendra el MES QUE VIENE)
--   rank_source = 'bienvenida' (1er mes: sube en vivo) | 'mes_anterior' (desde el 2o mes)
-- current_rank sigue siendo el tiburon que la persona TIENE este mes (el que desbloquea cosas).
-- Ejecutar una sola vez en el SQL editor de Supabase. Seguro de correr mas de una vez.

alter table public.user_exchange_volume add column if not exists live_rank text;
alter table public.user_exchange_volume add column if not exists rank_source text;
