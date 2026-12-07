-- Gráfico Pro: preferencias de cada usuario guardadas en su cuenta (dic-2026).
--
-- Una sola fila por usuario. state es un objeto JSON con los ajustes del gráfico: indicadores (con
-- sus entradas, estilo y visibilidad), listas de símbolos, temporalidades favoritas, tipo de vela,
-- escala y estilo del gráfico. Lo escribe assets/js/grafico-pro/app.js (final del archivo).
-- Sin esta tabla el gráfico sigue funcionando: solo guarda en el navegador.
--
-- Ejecutar una sola vez en el SQL editor de Supabase. Seguro de correr más de una vez.

create table if not exists user_grafico_pro (
    user_id uuid primary key references auth.users(id) on delete cascade,
    state jsonb not null default '{}'::jsonb,
    updated_at timestamptz not null default now(),
    constraint user_grafico_pro_state_is_object check (jsonb_typeof(state) = 'object'),
    constraint user_grafico_pro_state_max check (pg_column_size(state) <= 200000)
);

alter table user_grafico_pro enable row level security;
drop policy if exists "usuario ve su grafico" on user_grafico_pro;
create policy "usuario ve su grafico" on user_grafico_pro for select using (auth.uid() = user_id);
drop policy if exists "usuario crea su grafico" on user_grafico_pro;
create policy "usuario crea su grafico" on user_grafico_pro for insert with check (auth.uid() = user_id);
drop policy if exists "usuario edita su grafico" on user_grafico_pro;
create policy "usuario edita su grafico" on user_grafico_pro for update using (auth.uid() = user_id) with check (auth.uid() = user_id);
drop policy if exists "usuario borra su grafico" on user_grafico_pro;
create policy "usuario borra su grafico" on user_grafico_pro for delete using (auth.uid() = user_id);

create or replace function user_grafico_pro_touch() returns trigger language plpgsql as $$
begin new.updated_at := now(); return new; end; $$;
drop trigger if exists user_grafico_pro_touch on user_grafico_pro;
create trigger user_grafico_pro_touch before update on user_grafico_pro
    for each row execute function user_grafico_pro_touch();
