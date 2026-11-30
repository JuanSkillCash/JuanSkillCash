# Worker: disparador de tareas programadas (reemplaza el "schedule" atrasado de GitHub)

Este Worker dispara a la hora exacta los robots de GitHub Actions del sitio (calendario
económico, boletín cripto, radares de deslistados/listados, Gate, Bitunix, Miedo y Codicia,
históricos diarios, Bitácora, datos macro de EEUU y premios del minijuego), SIN depender del
"schedule" nativo de GitHub (que en este repo llega atrasado varias horas) y SIN que una
conversación de Claude tenga que despertarse cada vez (eso gastaba tokens, 30-nov-2026).

La lista completa de qué robot corre y a qué hora está en `worker.js`, en la tabla `SCHEDULE`.

**Cómo funciona por dentro:** en Cloudflare hay UN SOLO Cron Trigger, `* * * * *` (cada
minuto). En cada minuto el Worker mira la tabla `SCHEDULE` y dispara solo los workflows que
tocan en ese minuto. Se hace así porque el plan gratis de Cloudflare solo deja tener unos pocos
Cron Triggers, y aquí hacen falta más de 20 horarios distintos. 1.440 ejecuciones al día, muy
por debajo del límite gratis (100.000/día).

Cada workflow conserva también su propio "schedule" de GitHub como respaldo, a propósito: todos
sus scripts son seguros si corren de más (revisado uno por uno el 30-nov-2026).

> Las PARTES 1 a 3 de abajo describen cómo se creó el Worker la primera vez (ya está hecho).
> Para agregar/cambiar un horario NO hace falta repetirlas: basta editar `SCHEDULE` en
> `worker.js` y volver a desplegar (Claude lo puede hacer directo por la API de Cloudflare).

## Antes de empezar: qué vas a necesitar

- Entrar a tu cuenta de GitHub (la misma donde está el repositorio `JuanSkillCash/JuanSkillCash`).
- Entrar a tu cuenta de Cloudflare (la misma donde ya está desplegado `skillcash-noticias`).
- Unos 10-15 minutos.

No vas a tocar ninguna terminal ni escribir ningún comando — todo es clicks en dos páginas web.

---

## PARTE 1 — Crear la "llave" que le da permiso al Worker (en GitHub)

El Worker necesita una especie de contraseña especial (se llama "token") para poder decirle a
GitHub "ejecuta este workflow ahora". La vas a crear una sola vez.

1. Abre esta página en tu navegador: **https://github.com/settings/tokens?type=beta**
   (si te pide iniciar sesión en GitHub, hazlo primero).
2. Vas a ver un botón verde que dice **"Generate new token"**. Dale clic.
3. Te va a aparecer un formulario largo. Completa SOLO estos campos (el resto lo dejas como está):
   - **Token name**: escribe algo como `cron-dispatcher` (es solo para que tú lo reconozcas después).
   - **Expiration**: si te deja la opción "No expiration" (sin vencimiento), elige esa. Si no te
     deja, elige la fecha más lejana posible (ej. 1 año).
   - **Resource owner**: debe decir `JuanSkillCash`. Si sale otra cosa, dale clic y selecciónalo
     de la lista.
   - **Repository access**: elige la opción **"Only select repositories"** (NO "All repositories").
     Te va a aparecer un cuadro de búsqueda — escribe `JuanSkillCash` y selecciona el repositorio
     que aparece (el único, el del sitio).
4. Más abajo en la misma página hay una sección que dice **"Permissions"**, y dentro un
   subtítulo **"Repository permissions"**. Busca en esa lista (está en orden alfabético) la
   palabra **"Actions"**. A la derecha de "Actions" hay un menú desplegable que por defecto dice
   "No access" — cámbialo a **"Read and write"**.
5. No toques ningún otro permiso. Baja hasta el final de la página y dale clic al botón verde
   **"Generate token"**.
6. GitHub te va a mostrar el token UNA SOLA VEZ, en un recuadro gris, algo que empieza con
   `github_pat_` seguido de un montón de letras y números. **Dale clic al ícono de copiar** (al
   lado del recuadro) o selecciónalo y cópialo tú mismo (Ctrl+C / Cmd+C).
7. Pega ese texto copiado en algún lugar temporal donde no lo vayas a perder todavía (una nota,
   un mensaje a ti mismo) — lo vas a necesitar en la Parte 3. **Si cierras esta página sin
   copiarlo, no hay forma de volver a verlo** — tendrías que crear uno nuevo desde cero.

---

## PARTE 2 — Crear el Worker nuevo (en Cloudflare)

1. Abre **https://dash.cloudflare.com** y entra con tu cuenta (la misma del Worker de noticias).
2. En el menú de la izquierda, busca y dale clic a **"Workers y Pages"** (o "Workers & Pages" si
   te sale en inglés).
3. Arriba a la derecha hay un botón azul **"Crear aplicación"** o **"Crear"** ("Create"). Dale clic.
4. Te va a mostrar varias opciones — elige la que dice **"Crear Worker"** ("Create Worker").
5. Cloudflare te va a proponer un nombre al azar (algo como "quiet-forest-a3f2"). **Bórralo
   completamente** y escribe en su lugar, exactamente así, sin mayúsculas ni espacios:
   ```
   skillcash-cron-dispatcher
   ```
6. Dale clic a **"Desplegar"** ("Deploy"). Va a desplegar un código de ejemplo que no sirve — eso
   es normal, lo vamos a reemplazar en el siguiente paso.
7. Ahora busca un botón que diga **"Editar código"** ("Edit code") y dale clic. Se va a abrir un
   editor de código (parecido a un bloc de notas, pero con colores).
8. Dentro del editor, selecciona TODO el código que hay (Ctrl+A / Cmd+A) y bórralo (tecla
   Suprimir/Delete).
9. Ahora abre, en este mismo proyecto, el archivo `workers/cron-dispatcher/worker.js` — copia
   **todo** su contenido de principio a fin, y pégalo en el editor de Cloudflare donde acabas de
   borrar el código de ejemplo.
10. Dale clic a **"Desplegar"** ("Deploy") de nuevo, arriba a la derecha del editor. Esto es
    importante — si solo cierras la pestaña sin darle a "Desplegar", el código nuevo no queda
    guardado ahí.

---

## PARTE 3 — Guardar la "llave" de GitHub dentro del Worker (como secreto)

1. Todavía dentro del Worker `skillcash-cron-dispatcher` en Cloudflare, busca en las pestañas de
   arriba la que dice **"Settings"** (Configuración). Dale clic.
2. Dentro de Settings busca una sección que dice **"Variables y bindings"** (o "Variables and
   Bindings" / simplemente "Variables"). Dale clic a **"Add"** o **"Agregar"**.
3. Te va a pedir dos cosas:
   - **Variable name** (nombre): escribe exactamente `GITHUB_TOKEN` (todo en mayúsculas, con
     guión bajo, sin espacios).
   - **Value** (valor): pega ahí el token largo que copiaste en la Parte 1, paso 6-7 (el que
     empieza con `github_pat_`).
4. **Muy importante**: al lado o debajo del campo de valor, busca una opción que dice
   **"Encrypt"** (Encriptar) — o un ícono de un candadito. Asegúrate de que quede ACTIVADA /
   marcada, para que ese valor quede guardado como secreto y no se pueda ver después en texto
   plano. Si no la activas, cualquiera que entre a la configuración del Worker podría leer el
   token.
5. Dale clic a **"Save"** / **"Guardar"** (o "Deploy" si te lo pide para que el cambio quede
   aplicado).
6. Agrega una segunda variable igual, pero esta vez:
   - **Variable name**: `TEST_KEY`
   - **Value**: invéntate una palabra o frase cualquiera que solo tú sepas, por ejemplo
     `sharkoin2026` (no tiene que ser complicada, es solo para poder probar el Worker a mano más
     abajo sin que cualquiera en internet pueda activarlo con solo adivinar la dirección).
   - No necesita estar encriptada, pero no hace daño si la marcas igual.
7. Guarda de nuevo.

---

## PARTE 4 — Decirle al Worker CUÁNDO debe dispararse

Solo hace falta UN Cron Trigger (los horarios de cada robot viven dentro del código).

1. Sigue dentro de **Settings** del mismo Worker. Busca la sección **"Triggers"**
   (Desencadenadores) y dentro de ella **"Cron Triggers"**.
2. Si ves otros patrones viejos ahí (por ejemplo `*/30 * * * *` o `0 13 * * *`), bórralos —
   si se quedan, algunos robots se dispararían dos veces seguidas.
3. Dale clic a **"Add Cron Trigger"** ("Agregar Cron Trigger") y escribe exactamente:
   ```
   * * * * *
   ```
   (cinco asteriscos separados por espacios = "cada minuto").
4. Guarda.

---

## PARTE 5 — Probar que funciona de verdad, antes de confiar en él

No hay que esperar media hora para saber si quedó bien conectado — se puede probar a mano.

1. En algún navegador, pega esta dirección, pero reemplazando dos partes:
   - `<tu-clave>` → la palabra que inventaste en la Parte 3, paso 6 (`TEST_KEY`).
   - Deja el resto exactamente igual.
   ```
   https://skillcash-cron-dispatcher.<tu-usuario>.workers.dev/?workflow=calendario&key=<tu-clave>
   ```
   (El `<tu-usuario>` de esa dirección Cloudflare te lo muestra en la propia página del Worker,
   justo debajo del nombre — es el mismo patrón que ya tienes en
   `skillcash-noticias.juanchodigital86.workers.dev`, así que probablemente sea
   `skillcash-cron-dispatcher.juanchodigital86.workers.dev`).
2. Si todo está bien conectado, la página debería mostrar un texto corto parecido a:
   ```
   {"workflowFile":"update-economic-calendar-ff.yml","status":204,"ok":true}
   ```
   Lo importante es que diga `"ok":true`.
   En vez de `calendario` puedes poner cualquier otro alias de la tabla `SCHEDULE` (por ejemplo
   `gate`, `deslistados`, `macro`). Otras pruebas útiles (también con `&key=<tu-clave>`):
   - `?lista=1` → muestra todos los horarios configurados.
   - `?simular=2026-12-01T13:50Z` → dice qué robots se dispararían en ese minuto (hora UTC),
     sin dispararlos de verdad.
3. Si en cambio sale `"No autorizado"`, es que la palabra clave que escribiste en la dirección no
   coincide exactamente con la que guardaste en `TEST_KEY` (revisa mayúsculas/espacios).
4. Si sale algo con `"status":401` o `"status":404` en vez de 204, probablemente el token de
   GitHub de la Parte 1 no quedó con el permiso correcto, o no se guardó bien en `GITHUB_TOKEN` —
   avísame con el mensaje exacto que te salió y lo revisamos juntos.
5. Para confirmar del todo: ve a GitHub, al repositorio, pestaña **"Actions"**, y fíjate si
   aparece un run nuevo de "Actualizar calendario económico" (o como se llame ese workflow) que
   acaba de empezar o se acaba de poner en cola.

---

## Estado actual

Funcionando desde el 30-nov-2026 con el Cron Trigger único `* * * * *`. Las tareas programadas
internas de Claude que hacían esto antes ya se borraron.
