# Worker: calendario económico propio (Forex Factory + Nasdaq + FRED)

> **22-dic-2026 (pedido de Juan): SOLO Estados Unidos.** Se quitó Europa por completo: el robot de Forex
> Factory, el KV y las copias de Nasdaq guardan únicamente EE.UU., y `paises` solo acepta `US`. No volver a agregarla.

> **22-dic-2026 (tarde): el "Actual" ya no depende de Nasdaq** (seguía respondiendo 403). Orden por evento: lo ya encontrado (KV) →
> sitio oficial que publica el dato (`intentaOficial`) → FRED. La semana siguiente sale de las agendas oficiales (`agendaOficial`,
> `preliminar: true`) hasta que Forex Factory publica la suya el domingo. Prueba: `node scripts/test_calendario_worker.mjs`. Sin fuente
> automática por ahora: inventarios de crudo, ADP semanal y PMI de S&P (pasadas 12 horas la página muestra "—").

> **10-dic-2026**: el IPC de EE.UU. se quedó en "Pendiente..." >15 min: Nasdaq tenía la fila pero sin
> dato, y el respaldo FRED del IPC esperaba 50 min. Ahora IPC/IPC subyacente (m/m y a/a) y PPI
> prueban FRED desde los 3 min, pero SOLO aceptan la observación del mes anterior al anuncio
> (`mesAnterior` en `FRED_MAP`), así nunca muestran el dato viejo. Se agregó `core cpi y/y` (CPILFENS).
> Además el IPC se pide PRIMERO al BLS (`api.bls.gov`, sale a las 8:30 en punto). Sin llave, el BLS
> responde "daily threshold reached" a Cloudflare: hace falta el secreto **`BLS_API_KEY`** (llave
> gratis en data.bls.gov/registrationEngine/). Ver `?debug=1` → `debug.fred.bls`. Aun con llave, el
> BLS rechaza a Cloudflare por "Requests Per Second Limit" (IP compartida). Por eso existe el
> **robot del IPC**: cron del Worker `20 12,13 * * *` (8:20 NY) lanza `.github/workflows/ipc-bls-rapido.yml`
> (`scripts/ipc_bls_rapido.mjs`), que espera la hora del dato, consulta el BLS cada 3 s desde GitHub y
> entrega el dato con `POST /bls-ipc` (cabecera `X-Clave` = BLS_API_KEY) → KV `blscpi:<día>`.
> Necesita: secreto `GITHUB_TOKEN` en el Worker (token fino, "Actions: Read and write" sobre el repo)
> y secreto `BLS_API_KEY` en GitHub. Estado sin secretos: `/robot-ipc-estado`.
> **Ampliado el mismo día** a todo lo del BLS (`BLS_MAP`): IPC (4), nóminas NFP (`CES0000000001`,
> diferencia en K), tasa de desempleo (`LNS14000000`), salario por hora m/m (`CES0500000003`), PPI m/m
> (`WPSFD4`) y PPI subyacente m/m (`WPSFD49104`; OJO `WPSFD4131` NO es, se comprobó). Las 9 series se
> verificaron contra FRED con el modo prueba del workflow (`prueba=si`, y `series=` para comparar
> códigos candidatos). Orden por evento: oficial (BLS / Fed) → Nasdaq → FRED; el primero que tenga
> el dato es el que se muestra.

> **9-dic-2026**: Nasdaq responde 403 al Worker (todos los días, aun con User-Agent de navegador) →
> ningún evento tenía dato "Actual" (Juan lo notó con la decisión de la Fed). Se decidió activar FRED
> como respaldo (secreto `FRED_API_KEY`). `worker.js` de esta carpeta se sincronizó con la versión
> que estaba en producción (que era más nueva que la del repo) + `soloFechaPosterior` para la tasa
> de la Fed (no mostrar la tasa vieja como resultado). Además: alias `federal funds rate` →
> `fed interest rate decision`; Nasdaq se reintenta una vez y cada respuesta buena se guarda en KV
> (`nasdaq:<día>`, 10 días) para usarla si Nasdaq bloquea; si una fila llega sin "actual" pero la
> copia guardada sí lo tenía, se conserva. `?debug=1&probarFred=1` prueba la clave de FRED.
> **Tasa de la Fed, fuente oficial**: "Federal Funds Rate" se lee PRIMERO del comunicado del FOMC en
> `federalreserve.gov/newsevents/pressreleases/monetaryAAAAMMDDa.htm` (tope del rango; guardado en KV
> `fedoficial:<día>`), luego Nasdaq, luego FRED. Verificado en vivo el 9-dic-2026: 4,00–4,25% → 4,25%.
> Los eventos con previsión que siguen sin "actual" se re-consultan cada minuto hasta 6 h después.

Trae los eventos económicos (CPI, nóminas, tasas de interés, etc.), ya traducidos, formateados y
coloreados en JSON, para la tabla propia de "Calendario Económico" del sitio (ver la explicación
completa en los comentarios de `worker.js`).

> **Ya desplegado (19-nov-2026, confirmado por Juan)** - se agregaron 13 alias nuevos a
> `ALIAS_FF_A_NASDAQ` (Philly Fed Manufacturing Index, Empire State Manufacturing Index, Building
> Permits, Housing Starts, y otros) que se quedaban en "Pendiente..." para siempre aunque ya
> tuvieran el dato real publicado - el diccionario que traduce el nombre del evento a como lo
> llama Nasdaq simplemente no los tenía. Verificados contra los nombres reales de Nasdaq con
> `?debug=1` (ver abajo), no adivinados. Quedaron ~5 eventos sin alias a propósito (Nasdaq trae
> más de una fila parecida para esos y no hay forma de saber cuál es la correcta sin verlo con
> datos reales - ver el comentario junto a `ALIAS_FF_A_NASDAQ` en `worker.js`) y uno
> (`Cleveland Fed Inflation Expectations`) que Nasdaq no cubre en absoluto.
>
> De paso quedó confirmado que el respaldo FRED está inactivo en producción (falta el secreto
> `FRED_API_KEY`, opcional) - no afectó este arreglo, pero si en el futuro hace falta cubrir algo
> que Nasdaq no tenga, ese sería el camino.

## Rediseño de fuentes (14-nov-2026)

**TradingView se descartó por completo.** Causa confirmada del error 403: su endpoint
`economic-calendar.tradingview.com/events` solo acepta peticiones con la cabecera `Origin` de su
propia página - no es bloqueo de IP ni límite de peticiones. Arreglarlo exigiría fingir esa
cabecera, y la decisión de Juan fue **no hacerlo**.

Arquitectura nueva, 3 fuentes:

1. **Forex Factory** (horario, importancia, previsión, anterior) - un **Cron Trigger la refresca
   cada 30 minutos y la guarda en KV**; el sitio nunca le pega directo a Forex Factory en cada
   visita (eso era lo que causaba los 429 con la versión anterior).
2. **Nasdaq** (`api.nasdaq.com/api/calendar/economicevents`) - el dato "Actual" + consenso, sin
   llave, verificado que no exige cabecera Origin.
3. **FRED** (oficial, solo EE.UU., opcional) - respaldo si Nasdaq no trajo el dato. Necesita el
   secreto `FRED_API_KEY` configurado en el Worker (ver abajo); si no está, simplemente no se usa.

## Cómo desplegarlo

1. Entra al Worker **`skillcash-calendario`** en Cloudflare → **"Edit code"** → borra todo → pega
   el contenido de `worker.js` de esta carpeta → **"Deploy"**.
2. **KV** (si no lo tenías ya de la versión anterior): **Storage & Databases → KV → Create** →
   nómbralo como quieras → en el Worker, **Settings → Bindings → Add → KV Namespace** → nombre de
   variable exacto **`CALENDARIO_KV`** → selecciona el namespace.
3. **Cron Trigger** (nuevo, necesario para que Forex Factory no de 429): en el Worker →
   **Settings → Triggers → Cron Triggers → Add** → **`*/30 * * * *`** (cada 30 minutos).
4. **FRED_API_KEY (opcional, recomendado)**: si quieres que el dato "Actual" de indicadores de
   EE.UU. tenga un respaldo oficial cuando Nasdaq no lo traiga, agrega el secreto: Worker →
   **Settings → Variables and Secrets → Add** → nombre **`FRED_API_KEY`** → tipo **Secret** →
   pega la llave de FRED que ya tienes (la misma que usan los scripts de Python del repo, o saca
   una nueva gratis en `fred.stlouisfed.org/docs/api/api_key.html`). Sin esto, el calendario
   sigue funcionando normal con Nasdaq solamente - solo se pierde el respaldo para los casos que
   Nasdaq no cubra.

## Cómo probarlo

```
https://<tu-worker>.workers.dev/?debug=1
```

Con `?debug=1` la respuesta trae `debug.ff` (si la copia de Forex Factory en KV está fresca o
desactualizada), `debug.nasdaq` (qué días se consultaron, cuántas filas trajo cada uno y, en
`debug.nasdaq.<fecha>.nombres`, la lista real de "nombre del evento | país" tal cual los manda
Nasdaq ese día - sirve para encontrar el alias correcto cuando algo se queda en "Pendiente..." sin
necesidad de adivinar), `debug.fred` (si se intentó FRED para algún evento) y
`debug.fredApiKeyConfigurado` (true/false - si el secreto `FRED_API_KEY` está puesto en este
Worker, sin mostrar el valor). Revisa semana del 9 al 13 de noviembre: debe salir CPI 0,4% /
Core CPI 0,3% / PPI 0,3% / Unemployment Claims 200K / Existing Home Sales 3,75M.

**Si `?debug=1` da un error 503 con `"Forex Factory respondió 429"`**: no es un error del código,
es que Forex Factory está rechazando temporalmente por el límite de peticiones compartido entre
todos los Workers de Cloudflare (no solo el tuyo) - reintenta en unos minutos. Con el Cron Trigger
puesto, esto se va a arreglar solo apenas el cron corra una vez con éxito (máximo 30 min).

## Verificado en producción (14-nov-2026)

Desplegado y probado contra las fuentes reales (con un token de Cloudflare que Juan autorizó para
esta tarea). La lógica de emparejamiento Forex Factory ↔ Nasdaq (con el desfase de 1 día en el
parámetro `date` de Nasdaq, y la desambiguación de filas duplicadas por magnitud) está probada con
un harness de Node contra los ejemplos reales documentados (CPI/Core CPI/PPI/Core PPI de la semana
del 9-13 de noviembre) - todos los casos pasaron. Falta confirmar en vivo (apenas el cron tenga
tiempo de correr sin toparse con el 429 de Forex Factory) que la respuesta real coincide con estos
mismos números - avísenme si ven algo distinto a lo documentado arriba.

### Pendiente: medir la velocidad real de Nasdaq/FRED

El 17-nov-2026 a las 8:30 ET (hora de publicación de Retail Sales) hay que medir cuántos minutos
tardan Nasdaq y FRED (`RSAFS`) en mostrar el dato real después de publicado, para confirmar o
ajustar el `latenciaMin` de `FRED_MAP` en el código. Programado un chequeo automático para ese
momento (ver scheduled task en Claude Code) - si no se hizo, probar a mano con
`?debug=1&desde=2026-11-17&hasta=2026-11-17&paises=US` varias veces esa mañana.

## Nota sobre `tendencia` (color verde/rojo) en CPI/PPI - no se tocó, queda para decidir aparte

La lógica de "bueno/malo" (`INDICADORES_INVERTIDOS`) solo invierte el color para desempleo/
solicitudes de subsidio/inventarios - CPI y PPI usan la regla por defecto ("actual > previsión =
bueno"), que es la misma convención que ya traía este Worker desde antes de este rediseño. Hay un
argumento para que CPI/PPI/Core-CPI/Core-PPI también estén invertidos (una inflación más alta de
lo esperado se suele leer como mala noticia) - no se cambió porque no fue parte de lo pedido en
este rediseño de fuentes. Si Juan quiere ese ajuste, es un cambio chiquito y aparte.
