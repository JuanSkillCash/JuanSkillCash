-- Comentarios de "Portadas de The Economist" (/herramientas/portadas). Pedido de Juan, 23-dic-2026.
--
-- * Cualquiera los lee; para escribir hay que tener cuenta. Cada comentario es de una portada y, si se quiere, de una pista.
-- * El nombre lo pone la base de datos desde el perfil (nadie puede firmar con el nombre de otro) y la pagina nunca recibe
--   de que cuenta es cada comentario: se leen con portada_comentarios_lista().
-- * Sin enlaces, maximo uno cada 15 segundos y 30 al dia por persona. Un texto con insultos,
--   odio, un telefono o "escribeme a mi grupo" queda oculto hasta que el dueño lo revise.
-- * Cada quien borra los suyos. El dueño puede ocultar, mostrar o borrar cualquiera.
--
-- Ejecutar una sola vez en el SQL editor de Supabase. Seguro de correr mas de una vez.

create table if not exists portada_comentarios (
    id uuid primary key default gen_random_uuid(),
    portada text not null check (portada ~ '^\d{4}-(\d{2}-\d{2}|anual)$'), -- la fecha, o "2027-anual"
    pista text check (pista ~ '^[a-z0-9-]{1,40}$'),
    user_id uuid not null default auth.uid() references auth.users(id) on delete cascade,
    nombre text not null default 'Usuario',
    texto text not null check (char_length(trim(texto)) between 3 and 400),
    oculto boolean not null default false,
    created_at timestamptz not null default now()
);
create index if not exists portada_comentarios_portada_idx on portada_comentarios (portada, created_at desc);
create index if not exists portada_comentarios_user_idx on portada_comentarios (user_id, created_at desc);

alter table portada_comentarios enable row level security;
revoke all on portada_comentarios from anon, authenticated;
grant select, delete on portada_comentarios to authenticated;
grant insert (portada, pista, texto) on portada_comentarios to authenticated; -- lo demas lo pone la base
grant update (oculto) on portada_comentarios to authenticated;

drop policy if exists "cada quien ve los suyos y el dueño todos" on portada_comentarios;
create policy "cada quien ve los suyos y el dueño todos" on portada_comentarios for select
    using (auth.uid() = user_id or auth.uid() = 'e4309251-6078-4233-aab3-6ab8d6c624e1'::uuid);

drop policy if exists "con cuenta se comenta" on portada_comentarios;
create policy "con cuenta se comenta" on portada_comentarios for insert
    with check (auth.uid() = user_id);

drop policy if exists "solo el dueño oculta o muestra" on portada_comentarios;
create policy "solo el dueño oculta o muestra" on portada_comentarios for update
    using (auth.uid() = 'e4309251-6078-4233-aab3-6ab8d6c624e1'::uuid);

drop policy if exists "cada quien borra los suyos y el dueño todos" on portada_comentarios;
create policy "cada quien borra los suyos y el dueño todos" on portada_comentarios for delete
    using (auth.uid() = user_id or auth.uid() = 'e4309251-6078-4233-aab3-6ab8d6c624e1'::uuid);

create or replace function portada_comentarios_revisa()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
declare
    limpio text := translate(lower(new.texto), 'áéíóúüàèìòù', 'aeiouuaeiou');
    es_dueno boolean := auth.uid() = 'e4309251-6078-4233-aab3-6ab8d6c624e1'::uuid;
begin
    new.texto := trim(new.texto);
    new.created_at := now();
    select left(coalesce(nullif(trim(u.raw_user_meta_data->>'username'), ''), 'Usuario'), 40)
      into new.nombre from auth.users u where u.id = new.user_id;
    if es_dueno then return new; end if;
    -- uno a la vez por persona: sin esto, varios pedidos al mismo tiempo se saltan los limites de abajo
    perform pg_advisory_xact_lock(hashtext('portada_comentarios'), hashtext(new.user_id::text));
    if new.texto ~* '(https?:|www\.|t\.me|wa\.me|\m[a-z0-9-]{2,}\.(com|net|org|io|co|info|xyz|app|link|shop|site|online|club|vip|ly|gg|tv|ru)\M)' then
        raise exception 'sin_enlaces';
    end if;
    if exists (select 1 from portada_comentarios c where c.user_id = new.user_id and c.created_at > now() - interval '15 seconds') then
        raise exception 'muy_seguido';
    end if;
    if (select count(*) from portada_comentarios c where c.user_id = new.user_id and c.created_at > now() - interval '1 day') >= 30 then
        raise exception 'limite_del_dia';
    end if;
    -- insultos y odio / venta y contacto por fuera / telefonos: no se rechazan, quedan ocultos "en revision" (el dueño los puede mostrar)
    if limpio ~ '\m(idiotas?|imbecil(es)?|estupid[oa]s?|pendej[oa]s?|cabron(es|a|as)?|maricon(es)?|malparid[oa]s?|gonorreas?|putas?|putos?|hij[oa]s? ?de ?puta|hijue?putas?|hp|zorras?|mongolic[oa]s?|retrasad[oa]s?|subnormal(es)?|carevergas?|sudacas?|muerete|matate)\M'
       or limpio ~ '\m(maldit[oa]s?|put[oa]s?|asqueros[oa]s?|cochin[oa]s?) (negr|judi|indi|chin|rus|arab|musulm|venec|gay|mari|gring|viej|mujer)'
       or limpio ~ '(te voy a matar|deberian (morir|desaparecer|matar)|(negr[oa]s?|judi[oa]s?|indi[oa]s?|chin[oa]s?|gays?|venec[oa]s?) de mierda|de mierda,? (largate|callate)|come ?mierda)'
       or limpio ~ '\m(escribeme|escribanme|contactame|contactenme|agregame|hablame|whatsapp|wasap|wsp|seguidores baratos|airdrop|codigo de (referido|invitacion)|(mi|nuestro) (grupo|canal|pagina|telegram|curso)|grupo vip)\M'
       or limpio ~ '\m(gana|gane|ganas|ganar|genera|generar) (hasta )?(\$ ?\d|\d+ ?(\$|usd|dolar|euro|diario|al dia))'
       or limpio ~ '(\d[ .-]?){10,}' then
        new.oculto := true;
    end if;
    return new;
end;
$$;
revoke all on function portada_comentarios_revisa() from public, anon, authenticated;

drop trigger if exists portada_comentarios_revisa on portada_comentarios;
create trigger portada_comentarios_revisa
    before insert on portada_comentarios
    for each row execute function portada_comentarios_revisa();

-- lo que lee la pagina: los visibles, los propios y (el dueño) tambien los ocultos. Sin decir de que cuenta es cada uno.
create or replace function portada_comentarios_lista(p_portada text)
returns table (id uuid, pista text, nombre text, texto text, creado timestamptz, oculto boolean, mio boolean)
language sql
stable
security definer
set search_path = public
as $$
    select c.id, c.pista, c.nombre, c.texto, c.created_at, c.oculto, coalesce(c.user_id = auth.uid(), false)
      from portada_comentarios c
     where c.portada = p_portada
       and (not c.oculto or c.user_id = auth.uid() or auth.uid() = 'e4309251-6078-4233-aab3-6ab8d6c624e1'::uuid)
     order by c.created_at desc
     limit 500;
$$;
grant execute on function portada_comentarios_lista(text) to anon, authenticated;
