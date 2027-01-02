# SkillCash Tools

Antes de trabajar en el screener/dashboard, lee docs/referencia-bcd-dashboard.md del repositorio PRIVADO
`JuanSkillCash/skillcash-privado` (ahí están también los estudios de la competencia y los planes de negocio).

Antes de diagnosticar un indicador/dato "desactualizado" o decidir de dónde
traer un dato nuevo, lee docs/fuentes-de-datos-indicadores.md — ahí está
mapeado, indicador por indicador, con qué fuente y mecanismo (en vivo desde
el navegador vs. robot de GitHub Actions + qué script + qué frecuencia) se
actualiza cada cosa del sitio.

Los robots NO instalan librerías desde el GitHub de otras personas (`pip install git+...`): una desapareció y los datos
estuvieron parados 18 días (dic-2026). Las velas de TradingView las trae `scripts/velas_tv.py`. Al revisar robots, mirar la
última FECHA de cada tabla, no solo si la corrida salió en verde. `scripts/vigila_robots.py` lo revisa cada hora y avisa a Juan por
Telegram: un robot o dato nuevo se suma ahí (`ROBOTS` / `DATOS`).

**El vigilante ("el chismoso", 22-dic-2026, pedido de Juan)**: le avisa por Telegram, solo a él, de cualquier falla. Cuatro partes: Vigía en Cloudflare
(cada minuto), `assets/js/chismoso.js` en todas las páginas (de PRIMER script; no quitarlo), navegador robot (`vigila-pagina.yml`) y robots/datos
(`vigila-robots.yml`). Antes de tocarlo, o al crear una página, indicador, servidor o robot nuevo, leer docs/vigilante.md. Si Juan pega uno de esos avisos, ahí
dice qué parte lo mandó. En una página hecha a mano, `build_pages.py` ya pone al día sus `?v=`.

**Arreglos automáticos (24-dic-2026, pedido de Juan)**: con cada falla confirmada el vigilante abre una sesión de Claude que la arregla. Juan autorizó
que ESAS sesiones publiquen directo en main los arreglos que pasen las pruebas y le avisen por Telegram (workflow `avisa-juan.yml`). Lo extremo se le
pregunta en horario laboral (`scripts/horario_juan.py`); datos de usuarios, cuentas, claves o dinero, siempre. Ver docs/vigilante.md.

Antes de generar un prompt nuevo para las fotos de banner de las categorías
("Tus Herramientas") o de tocar esos banners, lee
docs/estilo-banners-atlantis-tiburones.md — ahí está guardado, palabra por
palabra, el estilo exacto ("Semi-realistic painterly illustration...") que
a Juan le gustó (tiburón con marcas teal+dorado, objeto central tallado en
roca, barco hundido de fondo), qué variantes de prompt se probaron y NO
funcionaron (y por qué), y en qué categorías ya está aplicado este estilo
vs. cuáles siguen con el estilo "Atlantis" anterior.

Antes de tocar Rango / Racha / Cicatrices de Batalla (tarjeta del menú lateral y la ventana
"Mi Progreso"), lee docs/rangos-tiburones-cicatrices.md — los rangos ahora se MUESTRAN como
tiburones (Tigre → Megalodón) pero sus IDs internos (cria…alfa) no cambiaron.

## Dónde vive el código del sitio (desde dic-2026: velocidad + páginas propias)

`index.html` ya NO tiene todo adentro:
- `assets/css/app.css` — el `<style>` principal (salvo `.pred-result-stamp{filter:url(#...)}`, que
  se queda inline porque `url(#id)` en un .css externo no encuentra el SVG de la página).
- `assets/js/app/NN-nombre.js` — el antiguo `<script>` principal (antes `assets/js/app.js`) partido
  en ~34 módulos, cargados con `<script src>` en orden (comparten el ámbito global igual que un solo
  archivo). Los `NN-core-*` son comunes a TODAS las páginas; el resto es de una herramienta o
  sección. `30-core-07-arranque.js` (ruteo inicial) va SIEMPRE de último: llama funciones de
  módulos posteriores, que partido en archivos ya no funcionaba por "hoisting".
- `assets/js/arrecife.js` — Mi Arrecife (solo en la página completa).
- `assets/img/logo-partner-wordmark.png` — logo que antes estaba repetido 5 veces en base64.

**Después de editar index.html, un módulo, app.css o arrecife.js: correr
`python3 scripts/build_pages.py`.** Recalcula los `?v=` (hash del contenido; NO cambiarlos a mano),
copia index.html a 404.html y regenera las páginas propias. El workflow `sync-404.yml` lo corre
igual en cada push a main, pero conviene correrlo antes de commitear para probar lo real.

**Páginas propias** (todas las categorías, herramientas e indicadores: `herramientas/**.html`,
`indicadores/*.html`): generadas por `scripts/build_pages.py` a partir de index.html. Un
"paquete" por categoría (dict `BUNDLES`: qué secciones, ventanas y módulos conserva) y la lista de
rutas con su título/descripción en `scripts/pages.json` (de ahí sale también `sitemap.xml`; NO
editar el sitemap a mano). Quitan las demás categorías, ventanas y módulos. NUNCA editarlas a mano.
La home (`/`) sigue siendo la página completa (index.html / 404.html). Mi Arrecife
(`herramientas/portafolio.html`, paquete `'full': True`) tiene dirección propia pero ES la página
completa: sus widgets son pedazos reales de todas las demás herramientas. La Guarida
(`herramientas/rangos.html`) es liviana. Está ABIERTA desde el 30-dic-2026: quién entra a cada herramienta lo decide
`assets/js/acceso.js` (ver "Quién entra a La Guarida"). Juan NO quiere fotos de tiburones en sus tarjetas.
Una herramienta nueva: agregarla a su paquete en `BUNDLES` y su ruta a `pages.json`. Declaran
`window.SKC_PAGE`; cualquier navegación a algo que no tienen se vuelve una carga de página real
hacia su URL (`skcPageHas`/`skcGoTo` en `01-core-01-base.js`). Se guardan como `ruta.html` (no
`ruta/index.html`) porque GitHub Pages sirve `/a/b` desde `a/b.html` sin redirección extra.
Código común (core) NO puede asumir que existen elementos de otras herramientas: usar `?.` /
`if(el)` / `typeof fn === 'function'`. Al agregar una página nueva, verificar con Playwright que
carga sin errores (las dependencias cruzadas aparecen ahí como "X is not defined"/"null").

**Radares de Deslistados / Nuevos Listados (dic-2026)**: Juan pidió sacarlos de Sonar de Mercado; ahora son las
herramientas 2 y 3 de El Banco (`data-tool="delistradar"` / `"newlistradar"`, ventanas `#delistRadarModal` /
`#newListRadarModal`, módulo `29a-radares.js` + `29b-milista.js`; la lista de exchanges está en `01b-core-utils.js`
porque la campanita la usa en todas las páginas). Las direcciones viejas (`/indicadores/radar-de-...`) redirigen:
`REDIRECTS` en `build_pages.py` y `MOVED_INDIC_SLUGS` en `01-core-01-base.js`.

**Orden de El Banco (22-dic-2026, pedido de Juan)**: Simulador de Portafolio, Deslistados, Nuevos Listados, Perfil de Riesgo, Correlación,
Market Cap, Analizador de Token, Libertad Financiera. Igual en las tarjetas, el menú lateral y el reverso de la tarjeta de la home.

**La Coraza/Blindaje eliminada (22-dic-2026, pedido de Juan)**: se quitaron la categoría `seguridad` completa (checklist,
comparador de wallets, verificar aprobaciones, herencia digital) y, de Zona de Caza, conversor de unidades, porcentajes y reloj
de zona horaria. El Analizador de Token pasó a El Banco (herramienta 7, `/herramientas/inversion/tokenscanner`). Las
direcciones viejas redirigen (`REDIRECTS`). No volver a crearlas; el código está en el historial de git.

**Salto del Tiburón y Ruleta eliminados (22-dic-2026, pedido de Juan)**: se quitaron de todo el sitio los dos juegos de Sharkoins con sus
ventanas, rankings, premios semanales/mensuales (robots), misión, ayuda y la cicatriz "Cazador Arcade" (el total bajó de 59 a 55). No volver a
crearlos. Sharkoins sigue con Inicio, Ayuda, Tienda, Saldo y Trivia; las direcciones viejas (`/sharkoins/minijuegos`, `/sharkoins/casino`) caen en Inicio.

**Break-even y Comisiones dentro de la Calculadora de Futuros (22-dic-2026, pedido de Juan)**: ya no son herramientas aparte. Los
campos (`#futFeesIn`) y resultados (`#futFeesOut`, `#futFeesMonth`) existen UNA sola vez y `setFuturesMode()` los muda entre USDT-M y
Coin-M (`data-fut-slot`); cuentas en `renderFutFees()` (`02-calculadora.js`; el break-even de Coin-M tiene otra fórmula). La comisión se
recuerda en `skc-fut-comisiones`. Direcciones, favoritos y widgets viejos de Mi Arrecife llevan a Futuros (`REDIRECTS`, `MOVED_TOOLS`,
`ARRECIFE_MOVED_WIDGETS`).

**Sin "Bienvenido a..." en las categorías (22-dic-2026)**: el banner ya dice el nombre; debajo va directo la descripción. No volver a
ponerlo (`.section-intro-title` sigue en uso para los títulos de las Guías).

**Calendario Económico: SOLO Estados Unidos (22-dic-2026, pedido de Juan)**: sin filtro de divisa y sin guardar nada de Europa ni de
otros países (robot, Supabase, KV y Worker filtran). No volver a agregarlos.

**Título de cada herramienta/indicador (`.calc-head`)**: SIEMPRE centrado (3 columnas, las de los lados iguales; ≤1100px va
debajo del logo, y también en las ventanas angostas con `max-width` propio) y su ícono (`.calc-title-emoji`) con `var(--accent)`, nunca `color:initial` (salía negro).

**Velocidad y datos (22-dic-2026)**: la portada no trae `27-indicadores.js` (se baja después; usar `skcNeedIndic`), todo pedido lleva límite de tiempo
(`skcFetch`, `skcLeeBase`), un gráfico que falla ofrece "Reintentar" y `sw.js` guarda los .js/.css con `?v=` comprobando su contenido. Un indicador nuevo se
suma a `INDIC_LOADERS` / `INDIC_CACHES`. Detalle en docs/fuentes-de-datos-indicadores.md, "Cómo se piden los datos en la página". No subir a la raíz las capturas de las pruebas.

**El calendario muestra la hora del aparato de quien mira** (22-dic-2026; antes era siempre la de Bogotá). El Worker sigue recibiendo días de Bogotá:
la conversión la hace `rangoElegido()` en `calendario-economico.js`.

**Costo Base Institucional**: Juan pidió quitarle el gráfico y las cifras (10-oct-2026); solo texto. No es un error.

**Datos de la cuenta al cargar (22-dic-2026)**: Bitunix, Telegram, rango, racha, Sharkoins y la visita del dia se piden en un solo lugar,
`skcPideCuenta()` (`07-core-04-cuenta.js`), y SOLO cuando ya cargaron todos los modulos (`skcModulosListos()`, ultima linea de `30-core-07-arranque.js`).
Antes se preguntaba `typeof fn === 'function'` al llegar la sesion: si llegaba antes que los modulos, no se pedia nada y todo salia "Conectar" hasta
darle clic. Algo nuevo que dependa de la sesion va ahi, sin `typeof`. El ultimo estado conocido se guarda en `skc-conexiones` para pintar las
pildoras de una vez al recargar (script junto a ellas en index.html); el aviso "Conecta Bitunix" (`#rankStatusBox`) viene escondido y solo sale con la respuesta en la mano.

**Avisos personales por Telegram SOLO con permiso (22-dic-2026, pedido de Juan)**: conectar Telegram no autoriza a escribirle a la gente. Un aviso
nuevo necesita su propia pregunta de sí o no y su interruptor para apagarlo; sin respuesta = no se manda. Modelo: el aviso de racha
(`user_metadata.aviso_racha`) y el de subida/bajada del tiburón (`aviso_tiburon`): lista en `SKC_AVISOS` (`29d-core-06c-progreso.js`), textos en
`SKC_PREGUNTAS` (`progreso.js`), el robot pregunta con `permiso_de_aviso()` (`scripts/telegram_notify.py`). Ver docs/rangos-tiburones-cicatrices.md.

**Portadas de The Economist (23-dic-2026, pedido de Juan; hasta el 24-dic se llamó "Mensajes Ocultos"; no dejarlo solo en "The Economist", es marca registrada)**: analizadas pista por pista (Comunidad, `/herramientas/portadas`, pública).
Todo lo de una portada vive en `assets/portadas/<fecha>/datos.json`: sumar una NO toca código. Lo que se ve, la explicación oficial y la teoría van
siempre separados. Montones especiales: Anual, Navidad y Cripto (`tipo` en `indice.json`). La pestaña "Bitcoin y las portadas" (`#bitcoin`) marca las de cripto sobre el precio semanal: una nueva aparece sola. Antes de sumar o cambiar una, leer docs/portadas.md.

**Aliados (24-dic-2026, pedido de Juan)**: Bitunix y Zoomex, cada uno en una vitrina con su escena 3D viva (`scripts/aliados3d/` → `assets/js/aliados3d.js`,
GENERADO). Las campañas de Zoomex viven en `assets/aliados/campanas.json`: sumar o quitar una NO toca código y las vencidas se quitan solas; se ven en su propia página, `/herramientas/campanas`. El muñequito siempre
despierto y sonriendo (Juan: nada de ojos apagados). Los textos de Bitunix
son los de siempre: no cambiarlos. Sin tiburones ahí. Antes de tocar algo, leer docs/aliados.md.

**Secciones "dormidas"**: el contenido de Guías (`.tool-section[data-category="guias"]`) y de la
página de Sharkoins (`#colmillosPageView`) va dentro de un `<template data-lazy-section>`: no existe
como elementos reales hasta que `hydrateLazySection()` lo despierta — al abrir la categoría, antes
de cargar colmillos.js, o ~4 s después de cargar. Código que busque algo de ahí al ARRANCAR no lo
encuentra: usar delegación de eventos o llamar `hydrateLazySection` antes. Indicadores NO se durmió
a propósito: su código toca ~240 de sus elementos al arrancar.

**"← Volver" (dic-2026)**: en computador (≥861px) los `.cat-back-btn` de cada vista se ocultan y se
muestra `#topbarBackBtn` en la fila de Bitunix/Telegram: un espejo que copia el texto del
`.cat-back-btn` de la vista abierta y le hace click (IIFE al final de `01-core-01-base.js`). Un
botón de volver nuevo: basta con darle la clase `.cat-back-btn` dentro de su vista. En celular no cambia.

Muchos comentarios viejos del repo dicen "ver X en index.html": ahora X probablemente está en
`assets/js/app/*.js` o `assets/css/app.css` (buscar con grep).

## Íconos de las tool-card (tarjetas de herramientas con banner de foto)

Los íconos chiquitos junto al número en `.tool-card-head .tool-icon` (Zona de
Caza, Mi Arrecife, Blindaje, etc.) tienen que verse como un simple contorno
azul (color `var(--accent)`), igual que el círculo del número al lado — SIN
relleno de color, SIN gradientes, SIN dorado/amarillo/verde brillante.

Esto NO se controla con CSS (`color`, `filter`) de forma confiable: depende
de si el caracter Unicode que uses tiene por defecto "presentación de texto"
(se dibuja como contorno simple, SÍ toma el `color` de CSS — esto es lo que
queremos) o "presentación de emoji forzada" (el navegador SIEMPRE lo dibuja
con su arte a color nativo, ignorando cualquier CSS — esto rompe la
consistencia, como pasó con 🔑 que salía amarillo/dorado sólido mientras
🛡️👛✅🔎 salían como contorno azul).

**Regla**: antes de usar un emoji nuevo en `tool-icon`, pedir a Juan una
captura real de cómo se ve en su dispositivo, o de entrada asumir que
cualquier emoji de "objeto" (llave, trofeo, medalla, gema, fuego, moneda
dorada, etc.) va a salir con color forzado y en su lugar dibujar un SVG de
líneas a mano: `viewBox="0 0 24 24" fill="none" stroke="currentColor"
stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"` (mismo
estilo ya usado en el chevron de `#sbCatToggleAll`). Así se garantiza el
mismo contorno azul sin importar el dispositivo, sin depender de qué fuente
de emoji tenga el navegador de quien lo vea.

Ejemplo ya aplicado (ícono de llave, Herencia Digital en Blindaje):
```html
<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><circle cx="7" cy="7" r="4"/><line x1="10" y1="10" x2="20" y2="20"/><line x1="14" y1="14" x2="16.3" y2="11.7"/><line x1="17" y1="17" x2="19.3" y2="14.7"/></svg>
```

## Colores del dashboard vs. menú lateral (22-dic-2026)

La identidad del sitio son los azules ORIGINALES de `:root` en `app.css` y `SKC_THEMES.original` (fondo `#090b16`, cajas `#211f78` → `#0c1034`,
acento `#5b8def`, luz `#3fb8ff`). Se probó unificar toda la plataforma con la paleta "Oceanic Luxury" (`#07152B`, `#0D2341`, `#163354`, `#31577C`…)
y Juan la RECHAZÓ: quedaba azul grisácea. No volver a aplicarla al dashboard, La Guarida ni Gráfico Pro.
**Menú lateral (fase 3, 22-dic-2026)**: primero se hizo con esa paleta y luego como "consola" con marco metálico grueso y azul más vivo;
publicado, a Juan le pareció "algo aparte de la página". Ahora usa los MISMOS materiales que los paneles del dashboard: borde fino de
1px con `--accent`, interior índigo oscuro, tarjeta de perfil con el degradado de las cajas, íconos en un cuadrito como el de "Tus
Herramientas", botones como la campanita. No volver a ponerle marco grueso, metal ni un azul propio. Bloque "MENU LATERAL - ACABADO
PREMIUM" de `app.css`, igual en computador y celular; las variables `--sb-*` viven dentro de `.sidebar`. El tema Original se reconoce por
`[style*="--accent: #5b8def"]`: si ese acento cambia en `SKC_THEMES`, cambiarlo también en ese selector. Es solo material: NO cambia
medidas, posiciones, textos, íconos ni el tiburón (nada se pinta encima de la foto). Las barras fijas usan `--sb-bar`, igual al color
de arriba del panel, para que no se vea un corte.

## Misma caja en todo el sitio (22-dic-2026, pedido de Juan)

Todo lo de adentro (Mi Arrecife, herramientas, indicadores, noticias, La Guarida) usa el diseño de la portada: PLACA azul con remaches
+ CAJA de adentro SÓLIDA (nunca transparente detrás de textos o gráficos). Bloque "MISMA CAJA EN TODO EL SITIO" al final de `app.css`:
`--caja` = `--glass-2` sólido, y dentro de cada placa `--bg`, `--bg2` y `--surface` valen `--caja`. Una herramienta nueva solo tiene que
pintar sus cajitas con `var(--bg)` dentro de `.tool-detail-card` / `.indic-chart-card`; NO usar hex, grises ni `transparent`. Los widgets de
Mi Arrecife son la placa (remaches solo arriba: abajo van los botones de tamaño). Verde/rojo/dorado solo con significado (ganancia,
pérdida, aviso, Bitunix). La Guarida: mismas tintas en `--bc-*` (`barreras-coral.css`) y en `olfato.css`. Gráfico Pro: solo el marco del
tema Azul; el lienzo y las velas son los que Juan eligió, no tocarlos.

## Menú del botón de cuenta (arriba a la derecha, 22-dic-2026)

"Cerrar sesión" (`#accountBarLogout`) va SIEMPRE de última; encima Ayuda y, antes, Color del sitio (pedido de Juan). Los 11 colores van en 2
columnas y `fitAccountMenus()` (`07-core-04-cuenta.js`) garantiza que ningún submenú se salga de la pantalla. Una opción nueva va antes de esas tres.

## Degradado de las "cajas" (`--grad-caja`)

Variable en `:root` reusada en 6 secciones de la home (categorías, panorama
del mercado, sesiones, eventos y noticias, quién está detrás). Juan es MUY
sensible a que este degradado se vea "lavado"/blanco/gris — ya pasó varias
veces que un ajuste lo dejó así sin querer:

- **Nunca** un extremo cercano a blanco, gris o un tono sin saturación de
  azul perceptible — las dos puntas del degradado deben leerse como azul
  oscuro, solo que una punta un poco menos oscura que la otra.
- **Nunca** una capa translúcida clara encima (`rgba(255,255,255,...)` ni
  siquiera `rgba(91,141,239,...)` con opacidad) para simular "profundidad" o
  brillo — a cualquier opacidad perceptible se ve pálido/lavado. La única
  forma de dar sensación de profundidad que Juan ha aceptado es `box-shadow`
  EXTERIOR (nunca inset, nunca un highlight claro).
- Si pide "oscurecer" o "cambiar el tono", por defecto mantener la MISMA
  forma/dirección del degradado (no cambiar de radial a linear ni la
  posición del ancla) y solo ajustar la luminosidad de los colores — ya
  reaccionó mal una vez a un cambio de diseño cuando solo pidió un ajuste de
  color.
- `.cat-flip-back` (el reverso de las 7 tarjetas de categoría al voltearse)
  deliberadamente NO usa `--grad-caja` — se quedó con su degradado viejo a
  propósito, pendiente de que Juan pida cambios ahí por separado.

## Tarjetas de "Tus Herramientas" (home) — diseño con foto (dic-2026)

Las 5 tarjetas de categoría de la home (`.cat-overview-card.arr-hero`) tienen un diseño que
Juan aprobó tras varias vueltas; NO rediseñarlas sin que lo pida. Cómo están armadas:

- **Orden**: Mi Arrecife grande a todo el ancho (`.cat-flip-outer.arr-wide`), Sonar + La
  Guarida de a dos (`.cat-overview-featured`), y abajo El Banco + Zona de Caza, también de a dos (`.cat-overview-grid`).
- **Frente**, de arriba a abajo: ícono en cuadrito + título (`.arr-title`, conserva también la
  clase `.cat-overview-title` porque `CATEGORY_LABELS` la lee), etiqueta GRATIS/PRÓXIMAMENTE
  debajo del título (`.arr-tag`), descripción corta (`.arr-desc`, máx. 2 líneas — Juan pidió
  textos breves, no alargarlos) y botón "Acceder →" abajo (`.arr-btn`).
- **Foto**: `assets/img/categorias/<categoria>.webp` (sin el sello "Made with AI"), a la derecha
  ocupando la tarjeta, fundida con `mask-image` (degradé); en temas claros el degradé es más
  largo. En celular (≤720px) la foto va arriba y el texto debajo. Juan pidió NO generar ni
  reemplazar estas imágenes.
- **Colores**: todo sale del tema activo (`--arr-luz` = `--sb-glow`, que es celeste en Original y
  el acento en los demás temas) — nunca un azul fijo, sin resplandores de neón.
- **Títulos/íconos** usan unidades `cqi` (tamaño según el ancho de CADA tarjeta) para que en
  laptops angostas los nombres largos no se monten sobre la ilustración.
- **La Guarida** (abierta desde el 30-dic-2026): botón "Acceder →" para todos y NO lleva pastilla/etiqueta
  (Juan pidió quitarla). Los candados van adentro, en cada herramienta.
- **Reverso** (`.cat-flip-back`, al tocar el botoncito redondo de girar — Juan pidió conservar
  SIEMPRE esa interacción, arriba a la derecha): mismo estilo del frente, con la misma foto muy
  tenue (`--back-foto`), lista con checks (2 columnas en las medianas/grande, 1 columna compacta
  en las pequeñas para que quepan las 8 de El Banco). Los textos del reverso (y el
  "LAS N HERRAMIENTAS", que se cuenta solo) no se tocan.
- Al cambiar algo aquí, medir con Playwright en 1400, 1180, 900 y celular que ningún botón quede
  pegado o tapado (frente y reverso) y que el tilt siga dando `matrix3d`.

## `assets/js/tarjetas-magicas.js` — NUNCA tocar el tilt/glow de "Tus Herramientas"

Controla, en las 7 tarjetas de categoría de la home (`.cat-overview-card`):
inclinación 3D al pasar el mouse, borde que se ilumina donde está el cursor,
ondita de click y una lineita de gráfico decorativa. Juan pidió una sola vez
quitar un efecto adicional que había ahí (un foco/resplandor rojo que seguía
el cursor por toda la sección, clase `.mg-foco`) — eso ya se quitó y debe
seguir quitado. Pero el tilt 3D / glow del borde / lineita NUNCA han sido
parte de esa queja y no se deben alterar al tocar este archivo por otra
razón: ya pasó que una edición incompleta (variables huérfanas tras quitar
el foco) rompió el tilt entero sin que nadie lo pidiera. Antes de editar
este archivo por cualquier motivo, verificar después con Playwright que
`getComputedStyle(card).transform` sigue dando un `matrix3d(...)` real al
mover el mouse sobre una tarjeta (no `"none"`).

## Cloudflare Workers AI (`workers/rss-news/worker.js`)

- El Worker se llama `skillcash-noticias` (no uno viejo con nombre botado
  tipo `jolly-waterfall-...`). Ver `workers/rss-news/README.md`.
- Requiere un binding llamado EXACTAMENTE `AI` (Settings → Bindings →
  Workers AI) para que `env.AI` exista — si falta, la traducción falla en
  silencio (no truena, solo deja el texto en inglés).
- Modelos en uso: traducción `@cf/meta/llama-3.3-70b-instruct-fp8-fast` (si falla,
  el 8b; `traduce()` y `pule()` en `moneda.js`); análisis de sentimiento/resumen y moderación de reseñas `@cf/meta/llama-3.1-8b-instruct-fast`.
  Los IDs de modelo de Workers AI se deprecian con el tiempo (ya pasó con
  `@cf/meta/llama-3.1-8b-instruct`) — si un modelo empieza a fallar, buscar
  primero si hay un reemplazo "-fast" o similar antes de asumir otra causa.
- **Traductor cambiado el 29-dic-2026 (pedido de Juan)**: m2m100 daba vuelta el sentido ("can take off" → "pueden bajar", "staking" → "huelga"). No
  volver a él ni pasar los titulares al modelo chico (le salió "estafa" por "staking"). Cada monto se comprueba contra el original. Los títulos guardados
  antes en `news_archive` se quedan con la traducción vieja. El filtro del resumen diario en Telegram ya no depende de la frase (`es_recap`).
- NO usar APIs gratuitas de traducción de terceros (MyMemory, el endpoint no
  oficial de Google Translate) desde este Worker — ambas devuelven HTTP 429
  consistentemente por las IPs de salida compartidas de Cloudflare, aunque
  funcionen bien desde un navegador normal. Por eso se usa Workers AI en vez
  de eso.
- Cache de 30 min (`CACHE_SECONDS`) + caché del navegador: al probar un
  cambio recién desplegado, usar una URL con un parámetro que cambie en
  cada prueba (`&v=2`, `&v=3`...) o va a parecer que el cambio "no hizo
  nada" cuando en realidad es una respuesta vieja cacheada.

## Comunicación con Juan

- No es técnico; muchos mensajes vienen dictados por voz y pueden salir con
  palabras trabadas/mal transcritas — si algo no cuadra gramaticalmente,
  interpretar por el contexto antes de pedir aclaración.
- Cuando manda una captura de pantalla anotada (flechas, círculos, texto
  encima), la POSICIÓN exacta de esa marca importa tanto como la intención
  general — revisar con cuidado dónde señaló, no solo qué pidió en palabras.
- Verificar siempre con Playwright antes de dar un cambio visual por
  terminado: sin errores de consola, estilos computados correctos, sin
  desborde horizontal en escritorio (1400px) y celular (390px), y revisar la
  captura antes de hacer commit — Juan no puede leer el código, solo ve el
  resultado en su navegador.

## Gráfico Pro (`herramientas/grafico-pro.html`, `assets/js/grafico-pro/*`)

- **Indicadores que Juan manda (captura y/o código)**: los valores POR DEFECTO deben ser exactamente
  los de SU captura (entradas, colores con su opacidad, casillas encendidas/apagadas), aunque el
  código traiga otros. Si la captura y el código no coinciden, manda la captura.
- **No poner en ningún lado de dónde sale un indicador** (ni autor, ni "de TradingView", ni el nombre
  del script original) — ni en comentarios del código ni en la página. Solo el nombre que Juan pida.
- **Orden de exchanges**: Binance Spot, Binance Futuros, Bitget, Bybit, luego OKX, Coinbase, Kraken,
  Gate, HTX, Crypto.com y Bitunix de último (buscador, "Todas las fuentes" y lista inicial;
  el orden sale de `ORDER` en `assets/js/grafico-pro/datos-mas.js`). Bitunix pasa por el Worker de
  Cloudflare (`workers/mercados`, límite diario de pedidos); los demás van directo desde el navegador.
- **Exchanges (dic-2026)**: los 7 originales en `datos.js`; OKX, Coinbase, Kraken, Gate, HTX
  y Crypto.com en `datos-mas.js` (comprobados con `debug-exchanges-cors*.yml`: mandan CORS). KuCoin,
  MEXC, Bitfinex, Deribit, BingX, BitMEX y Bitstamp (su API de velas no manda CORS; se probó y se quitó) NO mandan CORS (necesitarían el Worker). Kraken y HTX solo
  dan las últimas 720/2000 velas; Coinbase trae historial desde 2015 (base para el
  futuro índice propio que Juan quiere armar). Logos de exchanges en `assets/img/exchanges/`; nombres,
  logos y capitalización de monedas salen de CoinGecko (top 250, guardado 12 h en el navegador).
  Al agregar un host nuevo, sumarlo a la CSP de `herramientas/grafico-pro.html`.
- **Buscador / lista / escala (dic-2026, como TradingView)**: escribir sobre el gráfico abre el
  buscador; filas agrupadas por par con "+N" exchanges; lista con Última/Cbo/Cbo% y panel de detalle
  debajo (se arrastra, pliega o quita); botones A/L abajo de la escala; clic derecho en la escala de
  precio abre su menú (Alt+R/I/P/L). `grafico-pro.html` es a mano: sus `?v=` se actualizan con el hash
  (sha1, 8 caracteres) de cada archivo, igual que `build_pages.py`.
- Binance Futuros en vivo (dic-2026): desde el 23-abr-2026 el WebSocket de velas y miniTicker va por
  `wss://fstream.binance.com/market/ws` (la ruta vieja `/ws` conecta pero no manda nada: el precio se quedaba quieto).
- Probar exchanges con datos reales: `debug-grafico-pro-exchanges.yml` (sirve la rama en local).
- Tras publicar, verificar en el sitio real con `debug-grafico-pro-indicadores.yml` /
  `scripts/debug_grafico_pro_indicadores.js` (actualizar su condición de espera al nuevo indicador).

- **Estilo y Visibilidad comunes (dic-2026)**: TODO indicador trae, además de sus propias opciones,
  las de TradingView: por trazado (encender, color, opacidad, grosor, tipo de línea), "Valores de
  salida" (precisión, etiquetas en la escala, valores/entradas en la leyenda) y Visibilidad por
  temporalidad (Minutos/Horas/Días/Semanas/Meses con rango). Se guardan en `ind.style` / `ind.vis`
  (app.js: `plotStyle`, `outOf`, `visOf`, `tfVisible`, `genStyleHtml`). Un indicador nuevo las
  recibe solo; NO agregarle parámetros propios de visibilidad por temporalidad.
- **Fase 2 visual (dic-2026, PUBLICADA; Juan pidio hacer las 5 etapas y publicarlas)**. Todo es presentacion: no
  cambia calculos, datos, exchanges ni dibujos. Cada etapa tiene su bloque al final de grafico-pro.css:
  1. **Leyenda** ("LEYENDA (Fase 2 / etapa 1"): pastilla oscura por fila; nombre (blanco) + parametros (gris; en
     celular solo al tocar la fila) + valores; ojo/engranaje/X al pasar el mouse o, en tactil, al tocar la fila
     (`lgOpen`); oculto = ojo tachado siempre visible; boton para plegar (`lgFolded`, localStorage
     `skc-gp-leyenda-plegada`); volumen de la vela en la fila "Volumen"; colores muy oscuros aclarados SOLO en el
     texto (`lgColor`); la leyenda no pasa debajo de la escala de la derecha.
  2. **Ancho del panel derecho** ("ESPACIO DE TRABAJO"): lista + detalle con ancho por defecto
     `clamp(290px,23vw,340px)` (>1100px), arrastrable desde su borde izquierdo (#gpWatchResize; localStorage
     `skc-gp-panel-ancho`, doble clic = normal, max 42% de la ventana); columnas por container query.
  3. **Barra superior** ("BARRA SUPERIOR"): Log/% en selector `.gp-seg`, flechita `.gp-caret` en tipo de grafico,
     botones de 32px, `aria-expanded` en menus (`syncMenuBtns`), tooltips propios `.gp-tip` (toman el `title`;
     "(Alt+X)" se ve como tecla) en barra, cabecera de la lista y A/L.
  4. **Biblioteca de indicadores** ("BIBLIOTECA DE INDICADORES"): buscador sin tildes con sinonimos, categorias,
     descripcion y "Activo xN" (`IL_CATS`, `IL_INFO`, `renderIndLib`). Indicador nuevo: sumarle entrada en
     `IL_INFO` (si no, sale en "Otros"). Sin nombrar de donde sale ningun indicador.
  5. **Celular** ("CELULAR (Fase 2 / etapa 5"): barra en 2 filas sin controles fuera de pantalla (fila 1 moneda,
     perpetuo, ajustes, camara, lista; fila 2 temporalidades deslizables + tipo, Indicadores, Log/%), via
     `.gp-top-ctrls{display:contents}` + `order`; botones tactiles 36-44px; detalle max 45% del panel.
- **Dibujos - Fase 3, etapas E0-E3 (dic-2026, PUBLICADAS)**. Plan completo y estado en `docs/plan-dibujos-grafico-pro.md`
  (§0 correcciones, §6 etapas, §8 lo hecho); referencia de TradingView en `docs/referencia-dibujos-tradingview.md`.
  Motor `dibujos.js` (modelo v2 `{v:2,id,type,points:[{t,p}],text,style,locked,hidden,vis}`; mover/contar por indice de
  vela; historial; teclado; copiar/pegar) + interfaz `dibujos-ui.js` (barra flotante, menu contextual, ventana de
  propiedades). Probar SIEMPRE con `BASE=http://localhost:8765 node scripts/test_dibujos_grafico_pro.js` (servir la
  raiz con `python3 -m http.server 8765`; 67 pruebas, escritorio + iPhone tactil) o el workflow manual
  `debug-grafico-pro-dibujos.yml`. Trampa: app.js cierra todo `.gp-menu` con cualquier clic en `document`; un popup
  nuevo con esa clase debe abrirse desde un listener en el propio boton con `stopPropagation`. Siguiente: E4
  (lineas y Fibonacci completos).
- **Auditoria E0-E3 (dic-2026, PUBLICADA)**: detalle en
  `docs/plan-dibujos-grafico-pro.md` §8.1. Funciones puras probadas en `GPDibujos.util` (tick, meses de calendario,
  porcentajes, posicion, simplificar trazos). 140 pruebas; rendimiento con `scripts/perf_dibujos_grafico_pro.js`.
  Trampas: (1) `logicalToCoordinate` de Lightweight Charts devuelve 0 con posiciones FRACCIONARIAS: usar vela entera
  o interpolar (`lToX` en dibujos.js); (2) en tactil, sin `preventDefault` en `touchmove` (no pasivo) Chrome manda
  `pointercancel` a mitad de un arrastre.
- **Expansión total (dic-2026, rama `claude/grafico-pro-expansion`, NO publicada hasta que Juan autorice)**: detalle en
  `docs/plan-dibujos-grafico-pro.md` §8.2. 51 herramientas nuevas en `dibujos-mas.js` (registro `GPDibujosExt.tools`,
  cargado ANTES de `dibujos.js`; una herramienta nueva = una entrada ahí + su lugar en `TOOL_GROUPS`/`TOOL_ICON`/`HINTS`
  de app.js); barra con favoritos/buscador/recientes/imán/borrador/bloquear todo; panel lateral `panel.js`
  (`window.GPPanel`: alertas LOCALES solo con la página abierta, árbol de objetos sobre `gpDraw`, calendario = el del
  sitio en `assets/js/calendario-economico.js`, notificaciones solo de cosas reales). `manifest.json` ya no fuerza
  vertical. Pruebas: `scripts/test_expansion_grafico_pro.js` (81) además de las 140 de dibujos. Trampas: la lista de
  seguimiento `state.watchlist` ES el arreglo de la lista activa (modificarlo en su sitio); el Worker del calendario
  solo responde a juanskillcash.com.
- **Buscar en mis listas (dic-2026)**: lupa en la cabecera de la lista (`#gpWatchSearchBtn`, `applyWatchFilter` en
  app.js): filtra la lista abierta por simbolo, nombre o exchange (sin tildes) y muestra coincidencias de las otras
  listas; tocar una cambia a esa lista y abre el grafico. Esc cierra.
- **A / L por panel y altura en celular (dic-2026)**: los botones A/L van abajo de CADA panel, sobre su escala
  (`#gpScaleBtns` = panel del precio; `.gp-sb-pane[data-pane]` = indicadores de abajo; app.js `placeScaleBtns`,
  `paneScale`). L de un indicador se guarda en `ind.paneLog`. Al cambiar par o temporalidad todos vuelven a escala
  automatica (`autoScaleAll`). La altura de la pagina sale de la altura VISIBLE real (`--gp-app-h`, IIFE `fitHeight`
  al inicio de app.js): en algunos Android 100dvh dejaba la barra de dibujo escondida debajo de la barra del sistema.
- **Cuenta regresiva de la vela (dic-2026)**: debajo de la etiqueta del último precio, en la escala, cuánto falta
  para que cierre la vela (como TradingView). Capa HTML `#gpCountdown` (app.js: `paintCountdown`, CSS `.gp-countdown`);
  sale solo si la etiqueta del último precio está encendida.
- **Rediseño premium + 3 temas (dic-2026, PUBLICADO)**: Azul (original, por defecto), Blanco y Negro, con el botón de
  medio círculo de la barra superior (`#gpThemeBtn` / `#gpThemeMenu`). Se guarda en `state.theme` (también en la cuenta,
  `SYNC_KEYS`). TODO color de la interfaz sale de tokens `--gp-*` definidos al inicio de grafico-pro.css por
  `html[data-gp-theme=...]`; NO volver a poner hex sueltos en el CSS (usar el token o `rgb(var(--gp-ink-rgb) / X)`,
  `rgb(var(--gp-accent-rgb) / X)`). `assets/js/grafico-pro/tema.js` (en `<head>`, antes del CSS) pone el tema antes de
  pintar y la clase `gp-lite` (sin `backdrop-filter`) en equipos de ≤4 núcleos/≤4 GB o con transparencia reducida.
  En app.js: `THEMES` (colores del lienzo/velas por defecto y de escalas/cruz por tema; el azul = los de Juan),
  `applyTheme`; al cambiar de tema solo se reemplazan los colores del gráfico que seguían en el valor por defecto del
  tema anterior (los elegidos a mano se conservan). En Blanco, `themeInk` oscurece AL PINTAR los colores casi blancos de
  indicadores, leyenda y dibujos (`window.gpThemeInk`, usado por `rgba()` de dibujos.js); lo guardado no cambia.
  Biblioteca de indicadores: estrella de favoritos (`state.indFavs`) y pestañas "★ Favoritos" / "Activos".
  Animaciones solo con transform/opacity y respetan `prefers-reduced-motion`. Si se suma un archivo a la página, sumarlo
  también al cálculo de `?v=` (tema.js incluido).
- **Proyecto integral (dic-2026, PUBLICADO 12-dic-2026 por pedido de Juan)**:
  `mercados.js` = Hyperliquid (gratis, sin clave, CORS): cripto (`HL:`), acciones/índices/materias primas/divisas/ETF
  de trade.xyz (`HLX:`) y bonos/TOTAL2/BTCD de Paragon (`HLP:`). Son CONTRATOS PERPETUOS que siguen al activo (24/7,
  volumen propio, máx. 5000 velas): la ficha lo dice; nunca presentarlos como la cotización oficial. Buscador universal
  (categorías, tipeo con errores, ★ favoritos `state.symFavs`, recientes). `multi.js` = multigráfico de 1 a 9 (cada panel
  extra es un iframe `grafico-pro.html?embed=1&panel=N`, estado `skc-gp-estado-v1@pN`, dibujos `skc-gp-dibujos@pN:<sym>`,
  datos compartidos vía `GPDatos.shared`) + espacios de trabajo (`skc-gp-espacios-v1`; abrir uno COMBINA dibujos, nunca
  borra). `analisis.js` = medir rango y comparar activos. Bar Replay y alertas con reglas (Y/O, al cierre de vela, solo
  con la página abierta) en app.js / panel.js. Equivalencia de indicadores: `docs/grafico-pro-equivalencia-indicadores.md`
  (desde el 29-dic-2026 el Detector de Trampas y Smart Money son versiones propias: sin nombre de autor ni licencia, no volver a ponerlos). En celular, multigráfico/espacios/replay/análisis van en el botón "⋯" (`#gpMoreBtn`).
  Pruebas: `scripts/test_integral_grafico_pro.js` (66, con datos simulados) además de dibujos (140) y expansión (81).
- **Datos del sitio como gráficos + fórmulas (dic-2026)**: `macro.js` (cargado después de `mercados.js`) agrega 3 fuentes:
  `CCAP` (TOTAL, TOTAL2, TOTAL3, OTHERS, BTC.D, ETH.D, USDT.D, USDC.D y capitalización de BTC/ETH; USDT/USDC = dominancia ×
  TOTAL / 100) leída de la tabla `cryptocap_history`; `MACRO` (PMI, CPI y su % anual, PCE, PPI, nóminas y su cambio mensual,
  desempleo, subsidios, tasa Fed, M2, balance Fed, TGA, RRP, liquidez neta, PIB, VIX, DXY) de `fred_series_history` y
  `macro_tv_history` (mismos cálculos que la sección de indicadores macro); y `FX` = gráficos combinados (fórmulas tipo
  TradingView, `FX:<fórmula>`; `canonical()` la normaliza a `CRYPTOCAP:X`/`MACRO:X`). Solo velas diarias (1S/1M se arman
  desde el diario); cada fuente tiene `metaOf`, `dataKind` y su ficha propia (`renderDataDetail`). Números grandes en
  formato corto (`fmtCompact`, `meta.big`). Se leen con la clave pública por REST (sin supabase-js). El robot sigue siendo
  el diario de 00:30 UTC (se propuso uno cada hora, NO autorizado). Pruebas: sección 9 del integral (`ONLY=macro`).
- **Noticias de la moneda (29-dic-2026, pedido de Juan)**: botón "Noticias" pegado a la cámara (`#gpNewsBtn`) + panel derecho `noticias` (`noticias.js`): Todo (lo del
  activo Y lo del mercado, cada parte con su título: "la idea es ver los dos") / el activo (con Todas, Medios, Redes) / Mercado. Medios (prensa) y Redes (canales públicos de Telegram y el oficial del proyecto, sin verificar) nunca se mezclan sin su etiqueta, y siempre se puede "Ver original".
  Se revisa cada minuto solo con el panel a la vista. X cobra por leer: va un botón que abre su búsqueda en vivo. Servidor: `workers/rss-news/moneda.js` (ver su README). Pruebas:
  `scripts/test_noticias_grafico_pro.js`. Con un botón más, la barra se aprieta entre 721 y 1340 px: medirla al sumar otro.
- **ABIERTO al público desde el 30-dic-2026 (pedido de Juan), gratis y hasta sin cuenta**: sin `noindex` y en el sitemap (`A_MANO` en `build_pages.py`). Lo que se sumó para abrirlo (29-dic-2026):
  - **45 indicadores** (`indicadores-osc.js`, `indicadores-mas.js`, datos de futuros en `derivados.js`: cada uno dice de qué exchange es y no se suman exchanges).
  - **Dibujos y alertas en la cuenta** (`cuenta.js`) y **alertas por Telegram con la página cerrada**: servidor `workers/grafico` (Cloudflare, NO Supabase; leer su README). Usa los MISMOS
    `indicadores*.js` y las reglas de `panel.js`: **si cambia un indicador o una condición, volver a subirlo** (`deploy.sh`). El permiso (`aviso_alertas`) se pregunta DENTRO de Gráfico Pro,
    no en la ventanita del sitio (`aparte` en `SKC_AVISOS`); al apagarlo, desconectar Telegram o borrar la cuenta se le avisa con `skcGraficoCuenta()`.
  - **Compartir con un enlace** (`compartir.js`, menú de la cámara): lo que llega en un enlace se limpia con una lista de campos permitidos; no saltársela. Con un enlace abierto (`VISITA`) no se guarda nada.
  - **Operación en dólares** (caja Largo/Corto) y **Mis operaciones** (`operaciones.js`: las de la Bitácora sobre las velas; solo lee).
    Su fila en la leyenda ("Mis operaciones", 30-dic-2026: Juan no sabía qué eran esas entradas) lleva el ojo siempre a la vista y sale aunque los indicadores estén plegados; solo si hay operaciones en esa moneda.
  - **Guía de la primera visita** (`guia.js`; otra vez desde Configuración). Los mapas de liquidación sobre las velas esperan a que terminen sus pruebas.
  - Pruebas: `MF=<miniflare 4> BASE=... node scripts/test_cuenta_grafico_pro.js` (68) y `scripts/test_grafico_servidor.mjs` (55); la integral se parte con `ONLY=`.
- **Seis arreglos cortos (29-dic-2026, pedido de Juan)**; pruebas: `scripts/test_arreglos_grafico_pro.js` (`ONLY=formas,tipos,tiempos,zona,grupos,multi,celular`) y la parte `espacios` de `test_cuenta_grafico_pro.js`:
  - **18 tipos de gráfico** (`tipos.js`: lista, íconos, cuentas y dibujo propio). Renko, rango, ruptura de línea, Kagi y punto y figura son "formas": `srcBars` = las velas DE VERDAD, `bars` = lo que se ve. Alertas, medidas y
    replay usan `srcBars` (`GPApp.reales`), nunca los bloques. La última pieza (`vivo`) es el precio de ahora; lo ya formado no se repinta. Ajustes en `state.shape` (el precio fijo es por activo).
  - **Segundos**: solo donde el exchange los da EN VIVO: Binance Spot y OKX desde 1s; Gate desde 10s (su WebSocket rechaza 1s aunque su REST los dé). Los demás no los ofrecen y la página lo dice. Tiempos a la medida
    desde el menú o escribiendo el número sobre el gráfico (empieza por número = tiempo; si le siguen letras de una moneda, pasa al buscador). La semana se escribe "1Sem" para no confundirla con 1s.
  - **Zona horaria** (`zona.js`, `GPZona`; botón en la esquina de abajo): por defecto la del aparato. Toda hora de Gráfico Pro sale de ahí, no de `Date` directo; las velas de 1 día o más muestran solo su fecha (UTC, como los exchanges).
  - **Grupos de indicadores** (`grupos.js`, `state.indSets`) y **espacios de trabajo en la cuenta** (casilla `:ESPACIOS:mios` de `cuenta.js`; sin sesión quedan en el navegador).
  - **Hasta 9 gráficos** (`LAYS` en `multi.js`): se abren de a 3; en recuadros chicos (`html.gp-mini`) queda una sola fila con moneda, tiempo e indicadores. En celular siempre 2.
- **Preferencias en la cuenta**: con sesión iniciada, el estado se sube a la tabla
  `user_grafico_pro` (`scripts/sql/create_user_grafico_pro.sql`, Juan la corre una vez en Supabase).
  Sin la tabla o sin sesión, todo sigue guardándose solo en el navegador. La tabla YA existe en la base real
  (comprobado con `debug-supabase-preferencias.yml`). Prueba real entre dos aparatos pendiente: `docs/prueba-preferencias-dos-dispositivos.md`.

## Quién entra a La Guarida (30-dic-2026, pedido de Juan)

UNA sola regla, `assets/js/acceso.js` (`window.SKCAcceso`), que usan las tarjetas, la 3D, la barra, el Panel y la puerta de cada página. Lo que de verdad manda es la misma tabla en los
servidores (repo privado, `workers/comun/acceso.js`): **cambiar una obliga a cambiar la otra** (una prueba las compara) y a volver a subir esos servidores.
- **Reparto aprobado**: Gratis = Gráfico Pro (hasta sin cuenta). Tigre (1ª operación) = Lectura, Olfato, Panel. Martillo ($10.000) = Rango Esperado, Bitácora. Mako ($50.000) = Trampas. Toro ($150.000) =
  Barreras. Gran Blanco, Ballena y Megalodón: "Muy pronto". Manda sobre cualquier nivel escrito más abajo.
- **Todo abierto hasta el 4 de enero de 2027 incluido**, y después, solo y para siempre, **los días 1, 2 y 3 de cada mes** se abren para todos las del Tigre y el Martillo (hora de Colombia). Hace falta cuenta.
  No hay que encender ni apagar nada. En cada tarjeta sale con cuánto se abre y, si está abierta de regalo, hasta cuándo (`skcGuaridaCandados`); el aviso de arriba es `#guaridaAviso`.
- **Laboratorio: SOLO Juan** ("exclusivamente para mí"), ni el probador. Viene dormido en `<template data-solo-dueno>`: para los demás no existe en la página, la 3D, la barra ni el Panel, y sus servidores
  contestan 403. Una herramienta que no esté en `TABLA` se trata como del Laboratorio. Jeison sigue siendo probador de todo lo de afuera.
- **Herramienta nueva o que cambia de tiburón**: `TABLA` de acceso.js + la del servidor, su tarjeta en la `<section class="gz">` de ese tiburón, y el Manual (sección "La Guarida").
- Una falla al leer el tiburón nunca le cierra a nadie: se usa lo último que se supo. Lo anotado en la Bitácora no se borra al cerrarse.

## Herramientas de La Guarida (Olfato del Cazador, Barreras de Coral y las que vengan)

**Afuera SOLO lo terminado (26-dic-2026, pedido de Juan; manda sobre los números de "tarjeta N" de abajo, que son los viejos)**: en la pantalla principal de La
Guarida van únicamente las herramientas que Juan ya dio por definitivas; lo que está en pruebas va solo en el Laboratorio, y una idea sin construir NO lleva tarjeta ("está el
nombre y la idea, pero no existe nada"). Se quitaron 13 cajas vacías "En construcción" y las 6 copias de lo que está en pruebas: no volver a ponerlas (las ideas siguen en el repo
privado, `docs/plan-bcd-grafico-guarida.md`). Va en orden de tiburón, todo en una sola caja y sin divisiones a la vista (cada nivel es una `<section class="gz">` invisible), con
tarjetas numeradas de corrido (el número SE VE desde el 28-dic-2026, pedido de Juan: mismo circulito que El Banco, a la izquierda del ícono; también lo usa la 3D): Gratis (1 Gráfico Pro), Tigre (2 Lectura del Mercado, 3 Olfato, 4 Panel), Martillo
(5 Rango Esperado, 6 Bitácora), Mako (7 Trampas del Océano), Toro (8 Barreras de Coral), y al final el Laboratorio. Gran Blanco, Ballena y Megalodón están vacíos por ahora: sus `<section>` SIGUEN en el HTML (ahí
va lo que se apruebe), su franja dice "Muy pronto", también en la 3D. **Gráfico Pro y todo lo de adentro es GRATIS** (gancho).
`.guarida-lista` = terminada (`.guarida-prueba` y `.guarida-soon` ya no existen). Los niveles bloquean de verdad (ver arriba). Prefijos SVG
nuevos: `gza`…`gzs` + `gzw` + `gzx` + `gzy`. TODO lo que está en pruebas vive DENTRO del
Laboratorio, en 3 cajas: **Indicadores** (1 Brújula, 2 Ojo, 3 VMC, 4 Matrix, 5 Estela del Tiburón), **Mapas de liquidación** (1 Zonas de Carnada,
2 Marea, 3 Corrientes, 4 Ecosonda, ★ Comparación de mapas = la página `laboratorio-submarino`) e **Historial de pruebas** (lo que NO funcionó, ver abajo). Son pantallas `.guarida-vista` de la misma
sección, con dirección `/herramientas/rangos#laboratorio`, `#laboratorio-indicadores`, `#laboratorio-mapas`, `#laboratorio-historial` (`guaridaVista`/`guaridaSube` en
`01-core-01-base.js`). Herramienta nueva: su tarjeta en la caja que toca, y en `TOOLS` de guarida-nav.js, `CAT` del panel y `tools` del paquete
`rangos`. Cuando Juan apruebe una, su tarjeta pasa a la `<section class="gz">` de su tiburón con `.guarida-lista`, sin etiqueta "EN PRUEBAS" (y se corren los números de ahí en adelante, también en guarida-nav.js y el panel), y su "volver" apunta a `/herramientas/rangos`. Las cajas
llevan `.guarida-caja` (no se cuentan como herramienta).

**Recorrido "¿Cómo se usa?" (30-dic-2026, pedido de Juan)**: las herramientas que están AFUERA del Laboratorio explican cómo se usan la primera vez que uno las abre: se señala cada parte, con su
explicación y un botón Siguiente. Todas usan `assets/js/guarida-guia.js` (motor + textos, en `GUIAS`) y se repite con el botón "¿Cómo se usa?" (en Olfato está en su "?"; Gráfico Pro tiene la suya, `grafico-pro/guia.js`,
y se repite desde Configuración). Sale UNA vez por navegador (`skc-guia-<id>`), solo cuando ya hay datos a la vista, y no sale dentro de los recuadros del Panel ni a los navegadores robot. **Cuando una herramienta salga del
Laboratorio**: sumarle sus pasos en `GUIAS` y cargar el archivo en su página después de `guarida-nav.js`. Si se cambia de sitio o de nombre algo que un paso señala, cambiar también el paso (uno que no se encuentra se salta sin
avisar). Los textos dicen qué es cada cosa y cómo se usa, nunca cómo se calcula. Prueba: `scripts/test_guia_guarida.js`.

Cómo funcionan por dentro NO se documenta en este repositorio (es público). Está en el repositorio PRIVADO
`JuanSkillCash/skillcash-privado` (adjuntarlo con add_repo y leer su CLAUDE.md antes de tocarlas). Aquí NO escribir
fórmulas, fuentes de datos, ajustes ni planes de esas herramientas: ni en docs, ni en comentarios, ni en commits.
Gráfico Pro es la excepción (a Juan le da igual que se vea).

Zonas de Carnada (tarjeta 11, `data-open-carnada`, dic-2026): página hecha a mano `herramientas/zonas-de-carnada.html` +
`assets/js/carnada/app.js` + `assets/css/carnada.css` (actualizar sus `?v=` = sha1 de 8 caracteres). Gráfico con Lightweight Charts 5.3 (vendor), temporalidades 5m-4H y precio en vivo. Cómo funciona: repo privado.

VMC (tarjeta 9, `data-open-vmc`, 18-dic-2026, SIN descripción por pedido de Juan): página hecha a mano `herramientas/vmc.html` +
`assets/js/vmc/app.js` + `assets/css/vmc.css` (actualizar sus `?v=`). Probador de estrategias tipo TradingView en palabras
(dólares y %, nunca "R"). Cómo funciona: repo privado.

Matrix (tarjeta 10, `data-open-matrix`, 18-dic-2026): página hecha a mano `herramientas/matrix.html` + `assets/js/matrix/app.js` +
`assets/css/matrix.css` (también carga `barreras-coral.css` y `vmc.css`; actualizar sus `?v=`). Indicador con planes de operación
+ resultados + mapa de dónde funciona, en 5 activos y 14 temporalidades. Cómo funciona: repo privado.

Lectura del Mercado (tarjeta 2, `data-open-lectura`, `.guarida-lista`; en el bloque del Tigre desde el 30-dic-2026): tablero de instrumentos que dice cómo está cada moneda en dos plazos y avisa las
noticias fuertes de EE. UU. **Rehecha el 30-dic-2026 (pedido de Juan: la de texto era "una bobada", quería "gráficos, tortas, indicadores, súper guau")**: dos medidores con aguja, las 5 pistas cada una con su
dibujo, precio con el color de la lectura, tortas, el mar, piso y techo del mes, qué pasó otras veces y cuenta regresiva a la próxima noticia. **Se abre COMPLETA con un solo tiburón, el más básico**: no volver a
repartirla por niveles ni a la tabla de flechitas. La aguja es solo la cuenta de las pistas: el dibujo y las palabras nunca pueden contradecirse. Página hecha a mano `herramientas/lectura-del-mercado.html` +
`assets/js/lectura/app.js` + `assets/css/lectura.css` (también carga `barreras-coral.css` y `vmc.css`; actualizar sus `?v=`) + `assets/img/lectura/monedas.webp`.
**Cualquier cripto (30-dic-2026, pedido de Juan: las 5 fijas no le gustaron; la barra de arriba sí, no quitarla)**: cada quien arma su barra (máximo 12, se guarda en su navegador) con el buscador de 546 monedas.
`assets/js/lectura/monedas.js` es GENERADO desde el repo privado y los logos propios van en `assets/img/lectura/m/`; no editarlos a mano. "¿Qué pasó otras veces?" se midió aparte para las que no son las 5 grandes: no mezclar esos números. Los textos los manda el servidor: no escribir
aquí cómo se calcula. Es contexto, no una señal. Cómo funciona: repo privado.

Barreras de Coral (`data-open-barreras`, TERMINADA el 28-dic-2026, pedido de Juan: solo afuera, en Toro): página hecha a mano `herramientas/barreras-de-coral.html` + `assets/js/barreras-coral/app.js` +
`assets/css/barreras-coral.css` (este CSS lo usan casi todas las páginas de La Guarida; actualizar sus `?v=`). Es un mapa de pisos y techos, no una señal de compra o venta. Sigue
operando en la Comparación de indicadores (lo decide el servidor). Cómo funciona: repo privado.

Trampas del Océano (`data-open-trampas`, 23-dic-2026, TERMINADA: solo afuera, en Mako. El 26-dic Juan pidió sacarla del Laboratorio): semáforo de rupturas. Página hecha a mano `herramientas/trampas-del-oceano.html` +
`assets/js/trampas/app.js` + `assets/css/trampas.css` (también carga `barreras-coral.css` y `vmc.css`; actualizar sus `?v=`). Juan: es una AYUDA para no caer en trampas, no una señal de compra o
venta, y la página NO puede explicar cómo se calcula nada (los textos los manda el servidor). En palabras y dólares, nunca "R". Cómo funciona: repo privado.
Desde el 29-dic-2026 (pedido de Juan: "súper intuitivo", "le sobra espacio a los lados"): a lo ancho, con el semáforo y la regla de precios "¿Dónde cierra la vela?" a la izquierda y el gráfico a la derecha, con las
mismas zonas de color adelante del precio. Antes de que cierre la vela solo se dice "si la vela cierra así" (el semáforo titila); la luz de verdad la da el servidor con la vela cerrada: no mezclar las dos cosas.
**103 activos** (oro, Nasdaq, S&P 500 y 100 criptos, con buscador y estrella para fijarlos): `assets/js/trampas/activos.js` y `assets/img/trampas/activos.webp` son GENERADOS desde el repo privado, no editarlos a mano.
Un activo nuevo primero se valida ahí. Nasdaq y S&P no tienen 1D a propósito (ahí las luces no sirven).
La luz verde dice **"Probablemente no es trampa"** (30-dic-2026, pedido de Juan: "Va en serio" no se entendía; no volver a ponerlo), y junto a su "4 de 10" va siempre "son trampa" para que no se lea al revés.

Rango Esperado (`data-open-rango`, 23-dic-2026, TERMINADA: solo afuera, en Martillo desde el 30-dic-2026. El 26-dic Juan pidió sacarla del Laboratorio): página hecha a mano `herramientas/rango-esperado.html` +
`assets/js/rango/app.js` + `assets/css/rango.css` (también carga `barreras-coral.css` y `vmc.css`; actualizar sus `?v=`). Piso y techo por plazo, y qué tan
probable es tocar un precio; NO dice si sube o baja y así debe quedar escrito. Es SOLO informativo (Juan, 23-dic-2026): da una idea de por dónde se va a mover el precio; no es para operar ni una señal de long/short, y no
lleva textos de stop, apalancamiento, objetivo ni comisión. Desde el 29-dic-2026 (pedido de Juan): SIN el selector "Cuántas veces se cumple" (confundía; siempre 8 de cada 10, no volver a
ponerlo); el gráfico muestra el rango anterior con sus velas en azul y si se cumplió ("Rango de las 10:37 / Se cumplió") y el nuevo ("Próximos 15 minutos"), y dice bien visible de cuánto es cada vela (arriba y junto al título: no es lo mismo que el plazo). En 24 h el recuadro es el DÍA de la vela diaria, de 7 p. m. a 7 p. m. de Colombia (00:00 UTC); a las 12 en punto se escribe "del mediodía" / "de la noche", nunca "12:00 p. m."; el precio que la persona prueba no se guarda entre visitas. Cómo funciona: repo privado.

Estela del Tiburón (caja Indicadores n.º 5, `data-open-estela`, 25-dic-2026, EN PRUEBAS): página hecha a mano `herramientas/estela-del-tiburon.html` + `assets/js/estela/app.js` +
`assets/css/estela.css` (también carga `barreras-coral.css`, `vmc.css` y `matrix.css`; actualizar sus `?v=`). No nombrar en ningún lado de dónde salió (pedido
de Juan). Solo dibuja: señales, ajustes y textos los manda el servidor. **Versión nueva (26-dic-2026, pedido de Juan)**: se quitó el indicador original y quedó solo la
propia: señales de COMPRA y SALIDA en velas de 4 horas y una cuenta de mentira de $1.000 que opera sola en vivo. El gráfico dibuja las entradas pasadas (recuadro con entrada, SL y salida; no hay
TP fijo y así debe quedar escrito), y los activos que mira los decide el servidor. No volver a poner la original. La prueba con el pasado va
siempre con su advertencia, y lo vivo y lo probado nunca se mezclan. En dólares y %, nunca "R". Cómo funciona: repo privado.

**Todo lo del Laboratorio se investiga en vivo siempre (28-dic-2026, pedido de Juan: "debe tener su investigación activa constantemente")**: ningún indicador ni mapa del
Laboratorio puede tener una prueba con fecha de fin ni quedarse sin prueba en vivo. Barreras de Coral, aunque ya salió, sigue en la suya. Una herramienta nueva del Laboratorio entra a su
comparación el mismo día y se suma al vigilante, que avisa si su prueba se detiene. Lo del Historial de pruebas no: eso ya se probó y no funcionó.

Comparación de indicadores (★ de la caja Indicadores, `data-open-comparacion`, 26-dic-2026; Juan: "si están en el Laboratorio es para que se prueben, no para dejarlas de lujo"): cada indicador
de esa caja opera solo en vivo con $1.000 de mentira y aquí se ve cuál va ganando, con su avance para salir del Laboratorio. Página hecha a mano `herramientas/comparacion-de-indicadores.html` +
`assets/js/comparacion/app.js` + `assets/css/comparacion.css` (también carga `barreras-coral.css` y `vmc.css`; actualizar sus `?v=`). Solo dibuja. Lo vivo y lo del pasado van en pestañas aparte y nunca
se mezclan; lo que el robot rellenó (antes de empezar) siempre se dice. Un indicador nuevo del Laboratorio entra a esta prueba. En dólares y %, nunca "R". Cómo funciona: repo privado.

**Historial de pruebas (23-dic-2026, pedido de Juan)**: tercera caja DENTRO del Laboratorio, con lo que se probó y no funcionó, para que se entienda por qué. Cada
estrategia va con su **nombre técnico real** (nunca uno inventado), la etiqueta roja "NO FUNCIONÓ" (clase `.guarida-nofunciono`) y su página con la explicación. Para sumar una:
tarjeta en la vista `laboratorio-historial` (y subir el "2 ESTRATEGIAS" de la caja), `TOOLS` de guarida-nav.js con `g: 'his'` y `tools` del paquete `rangos`; NO va en el Panel. En la 3D
sale sola con "No funcionó" (estado `fallida`); con más de 10 pantallas la pared se desplaza.
- 1 · Cruce de Aroon en oro (`data-open-oro`, antes "Oro Hundido"): página hecha a mano `herramientas/cruce-aroon-oro.html` + `assets/js/oro/app.js` + `assets/css/oro.css`
  (también carga `barreras-coral.css` y `vmc.css`; actualizar sus `?v=`). Abre en "Explicación". Los textos, reglas y cifras los manda el servidor: no escribirlos aquí. En
  palabras y dólares, nunca "R". Detalle: repo privado.
- 2 · Compra nocturna de oro con CCI (`data-open-noche`, 2-ene-2027, pedida por Juan con un video): página hecha a mano `herramientas/cci-nocturno-oro.html` + `assets/js/noche/app.js` +
  `assets/css/noche.css` (también carga `barreras-coral.css`, `vmc.css` y `oro.css`; actualizar sus `?v=`). Mismas reglas que la 1. Detalle: repo privado.

Marea de Liquidaciones (tarjeta 12, `data-open-marea`, 21-dic-2026, EN PRUEBAS, publicada): página
hecha a mano `herramientas/marea-de-liquidaciones.html` + `assets/js/marea/app.js` + `assets/css/marea.css` (también carga
`barreras-coral.css` y `carnada.css`; actualizar sus `?v=`). Mapa de calor + perfil lateral. Cómo funciona: repo privado.
No usar las iniciales de la plataforma de referencia en el nombre ni en ningún lado.

Corrientes Cruzadas (tarjeta 13, `data-open-corrientes`, 21-dic-2026, EN PRUEBAS, publicada): mapa combinado. Página hecha a mano
`herramientas/corrientes-cruzadas.html` que usa el MISMO `assets/js/marea/app.js` + `marea.css` con `data-mapa="mix"` en `#mrApp`
(rombos dorados = confluencia). Al cambiar app.js, actualizar su `?v=` en las DOS páginas. Cómo funciona: repo privado.
Laboratorio Submarino (tarjeta 6, `data-open-lab`, 21-dic-2026, EN PRUEBAS): prueba en vivo de los mapas de liquidez, SIN fecha de fin
(28-dic-2026); el resultado de la primera prueba (21 al 31-dic-2026) queda fijo aparte y la investigación sigue sumando días.
Página hecha a mano `herramientas/laboratorio-submarino.html` + `assets/js/laboratorio/app.js` + `assets/css/laboratorio.css` (actualizar sus `?v=`;
también carga `barreras-coral.css` y `carnada.css`). Solo muestra el resultado del servidor. Cómo funciona: repo privado.
Panel de La Guarida (tarjeta ★ al inicio de La Guarida, `data-open-panel-guarida`, 21-dic-2026): tablero tipo Mi Arrecife
SOLO con La Guarida (Juan lo pidió "igualito al arrecife"). Página hecha a mano `herramientas/panel-guarida.html` + `assets/js/panel-guarida/app.js`
+ `assets/css/panel-guarida.css` + gridstack vendorizado (actualizar sus `?v=`). Cada herramienta = un recuadro con su página real en un iframe
(`ruta.html`), que se arrastra desde su barra y se agranda desde las esquinas; varios paneles con pestañas; 3 resúmenes propios (liquidez de
los 3 mapas, precio, Laboratorio; los da el servidor; al público solo le sale el precio). Se guarda en el navegador (`skc-panel-guarida-v2`); en celular (1 columna) solo se
guardan altas/bajas, nunca el acomodo. Herramienta nueva = sumarla a `CAT` de app.js. Barra rápida entre herramientas: `assets/js/guarida-nav.js` + `assets/css/guarida-nav.css`, cargada en cada página hecha a mano
de La Guarida y, desde el 30-dic-2026 (pedido de Juan), en Gráfico Pro: junto al logo, sin flechas, con los colores de su tema y el nombre solo si cabe (no sale dentro de un iframe); herramienta nueva = sumarla a `TOOLS` de guarida-nav.js y del panel.
Ya hechas (22-dic-2026, Juan): Panel, Gráfico Pro, Olfato y Bitácora llevan la clase `.guarida-lista`, SIN la etiqueta "EN CONSTRUCCIÓN". Cuando Juan dé otra por hecha: misma clase y quitarle su `.g-tag`.
Ecosonda de Liquidez (tarjeta 14, `data-open-ecosonda`, 21-dic-2026, EN PRUEBAS): página hecha a mano `herramientas/ecosonda-de-liquidez.html` +
`assets/js/ecosonda/app.js` + `assets/css/ecosonda.css` (también carga `barreras-coral.css`, `carnada.css` y `marea.css`; actualizar sus `?v=`). La
página solo dibuja. En el Laboratorio sale en su propio cuadro, "Los 4 mapas" (`pintaCuatro`), sin cambiar el resultado de los otros 3. `ecosonda` está
en `tools` del paquete `rangos` de `build_pages.py` para que la tarjeta abra directo su página. Cómo funciona: repo privado.

Capa «Medido» (22-dic-2026, pedida por Juan): `assets/js/capa-medido.js` + `assets/css/capa-medido.css`, compartidos por Zonas de Carnada, Marea y Corrientes
(al cambiarlos, actualizar su `?v=` en las TRES páginas). SOLO es visual: no debe cambiar zonas, tarjetas, tablas ni alertas de esos mapas. Solo BTC; si el
servidor no la ofrece, el botón no aparece. Cómo funciona: repo privado.

## Cabecera de La Guarida simple: siete franjas (22-dic-2026, Juan escogió la "13C" entre 20 propuestas)

UN solo vidrio (`.cat-hero-plate.guarida-placa` > `.gf`), SIN la copa: a la izquierda (`.gf-txt`) el título con el interruptor Simple | 3D, la descripción y el
botón "Ver Tu Rango"; el resto son siete franjas inclinadas bajo el agua (`#rankRuler .rank-step`), una por tiburón: nombre, volumen y las herramientas que abre.
- **El tiburón va HORIZONTAL (nunca vertical: "se ve horrible"), nada, y NUNCA pasa la línea que divide**: cada franja lo recorta con `clip-path`, la línea (`::after`) va
  encima y la nariz se queda a 10 px o más en todo el vaivén. Si se cambia el tamaño o la posición, volver a medirlo con el nado encendido.
- Las listas de herramientas NO se escriben a mano: `29d-core-06c-progreso.js` las copia de las tarjetas de cada `.gz[data-rango]`. Herramienta nueva = aparece sola.
- Tres formas según el ancho de la PLACA (`@container placa`, así cuenta el menú abierto): ≥1560 texto al lado; 980–1559 texto arriba; <980 y celular, franjas acostadas.
- El agua (`guarida3d/lejos.webp`) SIGUE AZUL en todos los temas, con una película suave del tema (`--tinte` al 22 % + `--pelicula`); en Original queda igual. El rango actual va en dorado, del mismo tamaño que los demás.
- Se quitaron "Cada tiburón conserva todo…" y el contador "N listas · N en pruebas": no volver a ponerlos.

## Velocidad de La Guarida y Gráfico Pro (22-dic-2026, pedido de Juan)

`assets/js/rapido.js` (`window.SKCRapido`) lo cargan ANTES que los demás scripts Gráfico Pro, el Panel y todas las páginas hechas a mano de La Guarida (Olfato incluido):
- **Ningún pedido espera para siempre** (`pideJSON`: límite de tiempo y segunda dirección si la primera no contesta). Era la causa del gráfico vacío "pensando". No usar `fetch` sin límite de tiempo.
- **Memoria del navegador** (IndexedDB `skc-rapido`): velas ya cerradas (`historial`, `bajaColumnas`, `recientes`; solo se piden las que faltan y se comprueba que empalmen, si no se botan) y lo último que se
  vio (`recuerda` / `ultimo`, por usuario): se muestra de una con su hora y "Actualizando…" mientras llega lo nuevo. Nunca mostrar algo guardado sin decir de cuándo es, ni avisar alertas con eso. Sin acceso = `olvida`.
- **Sesión** (`sesion()`): si venció, la renueva UNA sola ventana aunque haya varias herramientas abiertas.
- **El Panel abre las herramientas en fila, de a 3** (`DE_A` en `panel-guarida/app.js`), primero las que se ven; las lejanas esperan a que uno baje. Cada herramienta avisa con `SKCRapido.listo()` cuando ya pintó
  (o mostró un error). Una herramienta nueva: cargar `rapido.js`, pedir con él y llamar `listo()`.
- Al cambiar `rapido.js`, actualizar su `?v=` en las 13 páginas hechas a mano.

## La Guarida: dos versiones, Simple y 3D (22-dic-2026, pedido de Juan)

La **Simple** es el HTML de siempre (`.tool-section[data-category="rangos"]`). La **3D** es la "expedición a las profundidades": ciudad submarina viva,
una sala por tiburón y las herramientas como pantallas de vidrio. La primera vez se PREGUNTA cuál ver (`#guaridaElige`), se recuerda en `skc-guarida-version`
y en las dos queda un interruptor Simple | 3D. La 3D no cambia ningún candado: los lee de la misma regla.
- **`assets/js/app/29e-guarida3d.js`** decide cuál se ve, pregunta, enciende/apaga y maneja "atrás" (sala → mapa → inicio). Lo llama `guaridaVista()`.
- **`assets/js/guarida3d.js` está GENERADO** (three.js incluido, ~190 KB comprimido, se baja SOLO al elegir 3D): no editarlo. Fuente en `scripts/guarida3d/`:
  `principal.js` (interfaz y viajes), `estilo.css` (vive en Shadow DOM), `ciudad.js` (fondo vivo), `galeria.js` (salas), `criatura.js` + `fichas.js` (animales que
  nadan), `pantallas.js` (dibujo animado de cada herramienta), `datos.js` (sectores). Compilar: `MODULOS=<carpeta>/node_modules sh scripts/guarida3d/construir.sh`
  (three@0.188 y esbuild) y luego `python3 scripts/build_pages.py`.
- **Una herramienta nueva o un cambio de estado NO se toca en la 3D**: lee nombre, número, descripción y estado (`.guarida-lista`, en pruebas o `.guarida-nofunciono`) de las tarjetas de la
  Simple, y abrir = darle clic a esa tarjeta. Solo si se quiere un dibujo propio: sumarlo en `D` de `pantallas.js` con el nombre en minúsculas y sin tildes (sin él sale uno genérico).
- **Reglas de Juan para la 3D**: nivel "National Geographic" o no se hace (nada tieso, ningún animal recortado como vector); sin círculos, aros ni jaulas detrás de los
  tiburones; sin cápsulas metálicas (son pantallas); los dibujos de las pantallas son de muestra y no explican cómo funciona ninguna herramienta.
- Animales: `tib-*.webp` / `ballena.webp` = foto; `vol-*.png` = su volumen (R,G = relieve de 16 bits, B = distancia al cuerpo de cada aleta). La malla se dobla por la columna
  y las aletas siguen con retraso. `ciudad*.webp` es la foto SIN animales ni naves (van aparte, por eso se mueven); `mapa*.png` = profundidad, agua y lago. Si cambia una imagen, subir `V` en `principal.js`.
  La ballena golpea la cola de arriba a abajo con fuerza y rema con las aletas del pecho (van aparte en `ballena-aletas.webp`; Juan lo pidió así: no volver a suavizarla). La mantarraya del
  fondo (`manta.js`) es un cuerpo hecho con código, OSCURO y lejano, como estaba en la foto: no quitarla.
- Rendimiento: calidad que baja sola si el equipo no da, 30 cuadros por segundo en celular, se pausa con la pestaña oculta, respeta "menos movimiento"; sin WebGL queda la Simple.
- El dueño y los probadores tienen "Ver como otro tiburón" (Ver progreso): muestra lo cerrado y cómo se abre, sin cambiar nada de la cuenta.
- **Ritmo según la pestaña (23-dic-2026, pedido de Juan)**: Mapa y Tiburón = todo vivo (explorar, admirar); Herramientas, el detalle de una herramienta y Registro = la MISMA escena congelada (leer,
  trabajar). Un solo mando en `principal.js` ("Ritmo"): frena en 1,2 s, sigue donde iba (nada se reinicia) y, ya quieta, la escena ni se dibuja. Algo nuevo que se mueva solo usa `vida` (tiempo de la escena), no
  `dt` (tiempo real, para lo que debe llegar a su sitio); si cambia algo con la escena quieta, poner `sucio = true` o no se verá. El tiburón se aleja nadando y descansa arriba a la derecha (`descanso()`), no ronda.
  Miniaturas: reloj propio, 30 % de velocidad en reposo y 85 % con el mouse encima (`REPOSO`, `VIVA`); en `pantallas.js` nada aparece ni desaparece de golpe y lo llamativo depende de `c.v`.
- **Sigue el "Color del sitio" (22-dic-2026, pedido de Juan)**, en vivo, con `scripts/guarida3d/tema.js`. En Original no cambia nada. Son dos cosas distintas:
  - El PAISAJE (ciudad, salas, agua, animales) NO cambia de color: sigue azul con una **película** suave del tema encima, igual que el fondo de la portada (`.skc-ocean`). Antes se
    recoloreaba entero y a Juan le pareció brusco y feo: no volver a hacerlo. Se ajusta en `PEL` (oscuros: 24 % hacia el tema + 30 % de velo; claros: agua iluminada azul con un toque del tema).
  - La interfaz (botones, paneles, dibujos de las pantallas, la ruta) sí toma el color del tema completo. Los colores nuevos se escriben en azul, como siempre: se traducen solos. Un material nuevo se crea con
  `material()`, no con `new T.ShaderMaterial`. Los animales reciben menos película para verse naturales. Ámbar SOLO en la etiqueta "En pruebas",
  nunca en marcos ni luces de los botones y pantallas (parecía el tema Medianoche). La luz cálida del salón (abajo) es otra cosa: blanco cálido, no ámbar.
- **Un solo salón para todos los tiburones (22-dic-2026, pedido de Juan)**: `galeria.js` arma el MISMO escenario en las 9 salas (antes cada una tenía su arquitectura; no volver
  a eso). Es un restaurante con vista a la ciudad (Juan mandó fotos): **vidrio de piso a techo con marcos delgados, MUCHO más vidrio que piso**, techo de listones de nogal con la luz
  cálida escondida en una ranura y piso de mármol oscuro que refleja las luces. Costoso pero NO ostentoso, **nada de oro ni dorados**, sin muebles. La primera versión (pilastras de piedra con
  lámparas de alabastro y haces cálidos) NO le convenció: no volver a ponerlas. **La ciudad es co-protagonista**: `salon.webp` (sale de `scripts/guarida3d/salon.py`) lleva las luces muy
  prendidas y cálidas, titilan suave, y el agua y los edificios siguen azules; justo detrás del tiburón baja un poco (`detras`). Sala cerrada = las luces apagadas. Sin rayitas de luz en el vidrio.
- **El tiburón nunca toca el borde** (Juan: "casi que se sale"): `AIRE` en `galeria.js` deja espacio contando el vaivén, el nado y el mouse en los extremos (≥67 px en computador, ≥36 en celular).
  Si se cambia su tamaño, el vaivén o la cámara, volver a medir con las esquinas de la malla proyectadas durante todo el nado, no con una sola captura.
- **Vinilos en el cristal**: publicidad sin enlace, como película esmerilada, un vidrio de cada 5 y alternando (Bitunix con el código SKLL20 / redes @juanskll y @juanskillcash / Zoomex con su muñequito). Textos en
  `scripts/guarida3d/vinilos.js` (Playwright → `vinilos.webp`; cada canal es un material, no un color); cuántos y cada cuánto en `VIN` de `galeria.js`. Al cambiar una imagen, subir `V`
  en `principal.js`. Se desvanecen en la vista de pantallas para no chocar con el título. Van arriba, entre los botones y el lomo del tiburón (`viY` se calcula según la pantalla).
- Trampas: con la 3D abierta `.app` queda fija, para que la página de atrás no se desplace; la 3D se reacomoda sola al esconder o sacar el menú lateral. `html.g3d-on` esconde la sección simple y bloquea el scroll; se quita sola si la sección deja de verse (ResizeObserver). `window.__g3d()` da el estado para pruebas.

## Los tiburones de los rangos NADAN en todo el sitio (22-dic-2026, pedido de Juan)

`assets/js/nado.js` (~7 KB, sin three.js, se carga solo si hay tiburones) toma cualquier `<img>` de `/assets/img/rangos/` y pone en su lugar un `<canvas>` con las
mismas clases y el mismo tamaño, con el nado de La Guarida 3D: Tu Rango (grande, fila de los 7, clasificación), cartas, "¡Tu tiburón creció!", La Guarida simple, menú
lateral y paneles de la 3D. Un solo contexto WebGL para todos; pausa lo que no se ve; baja la calidad y, si el equipo no puede, vuelve la imagen quieta. Con "menos movimiento" no se mueve.
- Quien ponga una imagen de rango con `innerHTML` debe usar `skcSharkSVG()` (ya avisa) o llamar `skcPideNado(raiz)` después. CSS para esos tiburones: por clase o `:is(img,canvas)`, nunca solo `img`.
- La carta va en 3 capas (`back`, `front`, `pez`): en pantalla el tiburón va aparte (`.skc-hc-tib`) para que nade; la imagen que se descarga las lleva juntas.
- Si cambia una ilustración de rango: volver a correr `scripts/nado_volumen.py`, pegar las medidas en `MEDIDAS` y subir el `?v=` de `volumen.webp` en nado.js.

## Tarjetas internas "premium" (dic-2026)

Las `.tool-card` de Zona de Caza (3), El Banco (8) y La Guarida (8) llevan la clase `.tc-premium` y, en vez del banner
`.icon-bleed` (ícono grande + "iconos fantasma"), una franja `.tc-holo` con una ilustración 3D
en SVG hecha a mano (calculadora, balanza, recibo, barras, escalera DCA, monedas, %, globo+reloj).
Juan aprobó el estilo tras retoques: ilustración fundida con máscaras por los 4 lados (sin
recuadro), cian de `--sb-glow`, filo de luz arriba, marco de cristal, y la descripción + botón
SIEMPRE sobre fondo limpio debajo. Los SVG se generaron con un script de Python (IDs con prefijo
por tarjeta: Zona de Caza `tch tpr tdc`; El Banco `brq bpf bco bmc bff brd brn stk`; La Guarida `ggp gol gbi gbr gba gla gojo gmf gzc gvm gmx gmr gcc gec`); si se extiende a otras
categorías, usar prefijos nuevos para no repetir IDs. En La Guarida reemplazaron el ícono
provisional `.guarida-ph` (sin fotos de tiburones, como pidió Juan); el bloqueo sigue igual. El hover mueve `.tch-device`/`.tch-panel`
con CSS `transform`: un escalado fijo va en un `<g transform>` ENVOLVENTE, no en ese mismo `<g>`.

**La Guarida simple = como "Tus Herramientas" de la portada (23-dic-2026, pedido de Juan; las compactas en dos columnas NO le gustaron ahí)**: UNA sola caja
(`#guaridaTodas`), Gráfico Pro grande a todo el ancho (con `categorias/grafico-pro.webp`, una captura real en perspectiva), las demás debajo y el Laboratorio cerrando con lo que
sobre de la última fila, para que nunca quede un hueco (`skcWireGuarida`). **Sin divisiones, encabezados ni botones por rango** ("lo hace ver feo"): el tiburón de cada una va en la etiqueta debajo del nombre. Bloque "LA GUARIDA SIMPLE: COMO
'TUS HERRAMIENTAS'" de `app.css`.
- Las `<section class="gz" data-rango>` SIGUEN en el HTML aunque no se vean (`display:contents`): las leen la 3D, las franjas de la cabecera y los candados. Una herramienta
  nueva va en la sección de su tiburón; la etiqueta y el candado se ponen solos.
- **El texto NUNCA pisa el dibujo** (Juan: "se está chocando la imagen con el texto"): el dibujo tiene su recuadro propio (`--aw` × `--ah`) y solo se ve el objeto. Van de a 2, y de a
  3 solo si cada tarjeta tiene 380 px o más. Se probó de a 3 en pantalla normal y no caben. Al tocarlo, medir en varios anchos CON y SIN candados.
- **Candados por nivel** (`skcGuaridaCandados`, `29d-core-06c-progreso.js`): si no alcanza el tiburón, vidrio oscuro + candado, todo se sigue leyendo, y al tocarla dice cómo se abre. Son
  SOLO de la tarjeta: los permisos reales están en `acceso.js` y el servidor. El dueño y los probadores son siempre Megalodón: para verlos tienen "Ver como" arriba de la caja.
- **Historial de pruebas: sus tarjetas compactas se quedan TAL CUAL** (Juan: "me encanta cómo se ve"). Usa `.gh-lista` y no `.guarida-grid`; no pasarlo al otro diseño. Tiene una lupita
  (`skcWireHistorial`) que filtra por nombre, activo o descripción.
- NO ponerle `container-type` a la sección `rangos`: dejaría atrapada la 3D, que es `position:fixed`. Las tarjetas de Zona de Caza y El Banco no cambiaron.

**Revisión final (dic-2026)**: en las tarjetas `.tc-premium` la etiqueta (GRATIS / EN
CONSTRUCCIÓN) va DEBAJO del título en todas las categorías (antes solo en La Guarida); el título usa
`cqi` (14,5–16px según el ancho de cada tarjeta); botón anclado abajo; entre 901 y 1150px la
cuadrícula pasa a 2 columnas (en 3 las tarjetas bajaban a ~180px). Clases `tl-h1/tl-h2/tl-l1/tl-l2`
en `.tc-holo` = más brillo a ilustraciones que se medían apagadas. Escala tipográfica: título de
categoría `clamp(26px,3.3vw,40px)`, `.calc-title` (título dentro de cada herramienta)
`clamp(19px,2.6vw,26px)`. Sonar: pulido solo de CSS (bloque "SONAR DE MERCADO - pulido visual" en
app.css): íconos con anillo cian, divisor + fundido al desplegar, "Ver indicador" relleno.

