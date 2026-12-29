# Gráfico Pro: prueba REAL de preferencias entre dos aparatos

**Estado:** pendiente de ejecutar por Juan con su cuenta real.

Hasta ahora esta parte solo se probó con un Supabase **simulado** (`scripts/validar_integracion.js`). Claude no puede hacerla: no tiene una cuenta con sesión, y crear un usuario de prueba en la base real sería escribir datos de producción sin autorización.

## Qué se comprobó ya en la base real

Robot `debug-supabase-preferencias.yml`, de solo lectura y con la llave pública:

| Comprobación | Resultado |
|---|---|
| La tabla `user_grafico_pro` existe | Sí: responde 200; una tabla inexistente da 404 (PGRST205) |
| Un visitante sin sesión ve filas | No: 0 filas |
| Un visitante sin sesión puede escribir | No: rechazado con `42501 new row violates row-level security policy` |
| Un visitante sin sesión puede editar | No: 0 filas afectadas |

**El SQL de creación NO hace falta correrlo:** la tabla ya existe.

### Verificación opcional (solo lectura) en Supabase → SQL Editor

```sql
select policyname, cmd from pg_policies where tablename = 'user_grafico_pro' order by cmd;
select relrowsecurity from pg_class where relname = 'user_grafico_pro';
select tgname from pg_trigger where tgrelid = 'user_grafico_pro'::regclass and not tgisinternal;
```

Resultado esperado:
1. Cuatro políticas: DELETE, INSERT, SELECT y UPDATE.
2. `relrowsecurity = true`.
3. Un disparador `user_grafico_pro_touch`.

### Revisión del SQL `scripts/sql/create_user_grafico_pro.sql`

**Se puede correr varias veces sin peligro:**
- `create table if not exists`;
- `drop policy if exists` + `create policy`;
- `create or replace function`;
- `drop trigger if exists` + `create trigger`.

**No borra datos.** Nunca hace `drop table` ni `delete`.

**Seguro:**
- RLS activado;
- cada política exige `auth.uid() = user_id`;
- el JSON debe ser un objeto de 200 KB como máximo;
- la fila se borra sola si se borra el usuario (`on delete cascade`).

**Única limitación:** si algún día se cambia la definición de la tabla (columnas o restricciones), volver a correrlo NO actualiza una tabla que ya existe. Habría que hacer un `alter table` aparte.

## La prueba (unos 10 minutos)

Necesitas:
- **Aparato A:** el computador.
- **Aparato B:** el celular, u otro navegador del computador.

Inicia sesión en juanskillcash.com en los dos **con la misma cuenta**. Abre el Gráfico Pro en cada uno.

**1. Guardar y recuperar**
- En A, agrega el indicador RSI y cambia la escala a la izquierda (clic derecho sobre los precios → "Escala a la izquierda").
- Espera 3 segundos.
- En B, **recarga la página**.
- **Esperado:** B muestra el RSI y la escala a la izquierda.

**2. Al revés, sin perder nada (el defecto que se corrigió)**
- En B, quita el RSI y agrega MACD. Espera 3 s.
- En A, recarga.
- **Esperado:** A muestra MACD y no RSI.
- **Antes de la corrección,** A volvía a subir su RSI y borraba el cambio de B.

**3. Cambiar de par no pisa ajustes**
- En A, cambia de par y de temporalidad varias veces, sin tocar indicadores.
- En B, agrega Bandas de Bollinger. Espera 3 s.
- En A, recarga.
- **Esperado:** A muestra Bollinger.

**4. Escrituras simultáneas (limitación conocida)**
- Con A y B abiertos **sin recargar**: en A agrega ATR y, en los mismos segundos, en B agrega Estocástico.
- Recarga los dos.
- **Esperado hoy:** queda guardado lo del **último** aparato que guardó. El otro cambio se pierde en la cuenta, aunque sigue en el navegador de ese aparato hasta que recargue.
- **Por qué:** la fila se guarda completa ("gana el último"). Las preferencias se leen de la cuenta solo al abrir la página, no mientras está abierta.
- **Anotar:** qué indicador sobrevivió.

**5. Sin sesión**
- Cierra sesión en B y recarga el gráfico.
- **Esperado:** funciona igual, con lo guardado en ese navegador. No da errores.

**6. Dibujos y alertas (nuevo, 29-dic-2026)**
- En A dibuja una línea. Espera 3 segundos y vuelve a B (basta con volver a la pestaña; no hay que recargar).
- **Esperado:** la línea está en B. Muévela en B y mira A: se mueve también.
- Con los dos abiertos, dibuja algo distinto en cada uno casi a la vez. **Esperado:** quedan los dos dibujos en los dos aparatos.

**7. Alerta por Telegram con la página cerrada**
- Gráfico Pro → Alertas (la campana) → "+". Pon un precio muy cerca del actual, marca **Telegram**, responde "Sí, avísame" y crea la alerta.
- Cierra la pestaña. **Esperado:** cuando el precio llega, te escribe el bot. Al volver, la alerta sale en Historial y quedó apagada.

**8. iPhone**
- Abre Gráfico Pro en Safari: dibuja con el dedo, abre el menú de la cámara y crea un enlace, abre el panel de la derecha.
- **Esperado:** nada se sale de la pantalla y la barra de abajo se ve completa.

**9. Espacios de trabajo y grupos de indicadores (nuevo, 29-dic-2026)**
- En A abre Espacios de trabajo (la carpeta), ponle un nombre y guarda. Abre la misma ventana en B. **Esperado:** en unos segundos aparece ahí, y abajo dice "Se guardan en tu cuenta".
- En A guarda un grupo de indicadores (la flechita junto a Indicadores) y recarga B. **Esperado:** el grupo está en B.

## Cómo anotar el resultado

Para cada paso: ✅ o ❌, y una captura si algo no coincide.

Si el paso 4 molesta en el uso real, una mejora posible sería guardar por partes (indicadores, listas, escala) o releer la cuenta al volver a la pestaña. Eso es un cambio técnico que **no se ha hecho**: requiere tu autorización.
