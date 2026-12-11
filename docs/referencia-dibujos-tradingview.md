# Informe: herramientas de dibujo de TradingView (solo lectura)

> **Para Claude Code:** este documento es una especificación de referencia del comportamiento de las herramientas de dibujo de TradingView, sacada de sus páginas oficiales de ayuda. Úsalo como guía funcional para el "Gráfico Pro" de SkillCash. No contiene código ni recursos gráficos de TradingView, y no se debe copiar nada de eso: solo replicar comportamientos genéricos. Todo lo marcado **(no confirmado)** no aparece escrito en una página oficial y hay que tratarlo como supuesto.

**Fecha de lectura:** 10 de diciembre de 2026.

**Tipos de fuente que se usaron:**
- **[HC]** Centro de ayuda oficial (`tradingview.com/support/...`, incluidas sus copias regionales `in.`/`www.`). Es la fuente principal.
- **[DOC-LIB]** Documentación oficial de la librería Advanced Charts de TradingView (`tradingview.com/charting-library-docs/...`). Es oficial, pero describe la librería para terceros y no necesariamente tradingview.com. Lo que solo sale de aquí va marcado como tal.
- **[BLOG]** Blog oficial de TradingView (`tradingview.com/blog/...`). Anuncios con fecha; pueden estar desactualizados.

---

## 1. Catálogo completo

Fuente del catálogo: [HC] https://www.tradingview.com/support/solutions/43000703396-drawing-tools-available-on-tradingview/
Carpeta con los 86 artículos: [HC] https://www.tradingview.com/support/folders/43000547459-how-to-use-various-drawing-tools/

**Cómo leer la columna "Puntos":** pongo el número de puntos de anclaje según la pestaña Coordinates o la descripción de la página de esa herramienta, si la leí. Si la página no lo dice o no la leí, va **(no confirmado)**.

### 1.1 Cursors (cursores)
| Herramienta (nombre exacto) | Puntos | Nota |
|---|---|---|
| Cross | — | Cursor por defecto |
| Dot | — | |
| Arrow | — | Flecha clásica sin cruz |
| Demonstration | — | Para ideas en video y sesiones en vivo |
| Magic | — | |
| Eraser | — | Borra dibujos. Con Ctrl/⌘ sobre un nivel Fib, quita ese nivel (ver §4) |

### 1.2 Trend tools (herramientas de tendencia)
| Herramienta | Puntos | Fuente de los puntos |
|---|---|---|
| Trendline | 2 (Price 1, Price 2) | [HC] 43000518095 |
| Ray | 2 (origen + dirección) | [HC] 43000518113 |
| Info line | 2 | [HC] 43000791601 |
| Extended line | 2 | [HC] 43000518131 |
| Trend angle | 2 clics; en Coordinates: Price 1 + Angle (grados) | [HC] 43000791602 |
| Horizontal line | 1 (solo precio) | [HC] 43000518124 |
| Horizontal ray | 1 (precio + barra) | [HC] 43000518121 |
| Vertical line | 1 (solo número de barra) | [HC] 43000518093 |
| Crossline | 1 (precio + barra) | [HC] 43000477747 |

**Channels** (dentro de Trend tools)
| Herramienta | Puntos |
|---|---|
| Parallel channel | 2 extremos (#1, #2) del nivel 0 + un "Price offset" para el nivel 1 — [HC] 43000518117 |
| Regression trend | 2 (Point 1 Bar, Point 2 Bar; solo barras) — [HC] 43000518108 |
| Flat top/bottom | (no confirmado) |
| Disjoint channel | (no confirmado) |

**Pitchforks** (dentro de Trend tools)
| Herramienta | Puntos |
|---|---|
| Pitchfork | 3 — [HC] 43000518141 |
| Inside pitchfork | (no confirmado) |
| Schiff pitchfork | (no confirmado) |
| Modified Schiff pitchfork | (no confirmado) |

### 1.3 Fibonacci and Gann tools
**Fibonacci**
| Herramienta | Puntos |
|---|---|
| Fibonacci retracement | 2 — [HC] 43000518158 |
| Trend-based fib extension | 3 — [HC] 43000518137 |
| Fib channel | 3 — [HC] 43000791610 |
| Fib time zone | 2 — [HC] 43000518155 |
| Fib speed resistance fan | (no confirmado) |
| Trend-based fib time | (no confirmado) |
| Fib circles | (no confirmado) |
| Fib spiral | (no confirmado) |
| Fib speed resistance arcs | (no confirmado) |
| Fib wedge | (no confirmado) |
| Pitchfan | (no confirmado) |

**Gann**
| Herramienta | Puntos |
|---|---|
| Gann box | 2 — [HC] 43000518152 |
| Gann square fixed | (no confirmado) |
| Gann square | (no confirmado) |
| Gann fan | (no confirmado) |

### 1.4 Patterns
| Herramienta | Puntos |
|---|---|
| XABCD pattern | 5 — [HC] 43000569909 |
| Cypher pattern | (no confirmado) |
| Head and shoulders pattern | (no confirmado) |
| ABCD pattern | (no confirmado) |
| Triangle pattern | (no confirmado) |
| Three drives pattern | (no confirmado) |
| Elliott waves patterns | La página general solo enlaza el grupo. Las herramientas Elliott individuales y sus puntos: (no confirmado) |

**Cycle tools**
| Herramienta | Puntos |
|---|---|
| Cyclic lines | (no confirmado) |
| Time cycles | (no confirmado) |
| Sine line | (no confirmado) |

### 1.5 Forecasting and measurement tools
**Forecasting**
| Herramienta | Puntos |
|---|---|
| Long position / Short position ("Long and short position tools") | Se define un punto de entrada y dos zonas, objetivo y stop. El número exacto de anclajes es (no confirmado) |
| Position forecast | 2 (origen/entrada y objetivo/salida) — [HC] 43000517004 |
| Bars pattern | (no confirmado) |
| Ghost feed | (no confirmado) |
| Sector | (no confirmado) |

**Volume-based**
| Herramienta | Puntos |
|---|---|
| Anchored VWAP | 1 clic (inicio del cálculo) — [HC] 43000669764 |
| Fixed range volume profile | 2 clics (inicio y fin) — [HC] 43000707985 |
| Anchored volume profile | 1 clic (ancla) — [HC] 43000707989 |

**Measurers**
| Herramienta | Puntos |
|---|---|
| Price range | 2 — [HC] 43000516996 |
| Date range | 2 — [HC] 43000516996 |
| Date and price range | 2 — [HC] 43000516996 |

### 1.6 Geometric shapes
| Herramienta | Puntos |
|---|---|
| Rectangle | La página habla de "cada punto" del rectángulo (precio + barra) sin dar el número. Que sean 2: (no confirmado) |
| Rotated rectangle | 3 clics (esquina, largo y ángulo del primer lado, ancho) — [HC] 43000791738 |
| Path | (no confirmado) |
| Circle | 2 clics (centro y radio) — [HC] 43000662172 |
| Ellipse | (no confirmado) |
| Polyline | (no confirmado) |
| Triangle | 3 — [HC] 43000516814 |
| Arc | (no confirmado) |
| Curve | (no confirmado) |
| Double curve | (no confirmado). La página general la enlaza a la misma URL que Curve |

**Brushes and arrows**
| Herramienta | Puntos |
|---|---|
| Brush | Trazo libre; no tiene forma fija — [HC] 43000516987 |
| Highlighter | Trazo libre: clic sostenido, arrastrar, soltar — [HC] 43000791735 |
| Arrow | 2 — [HC] 43000518134 |
| Arrow marker | (no confirmado) |
| Arrow marks | (no confirmado) |

### 1.7 Annotation tools
| Herramienta | Puntos |
|---|---|
| Text | La página no dice cuántos puntos tiene — [HC] 43000516983 |
| Note | Ligada a un nivel de precio; número de puntos (no confirmado) — [HC] 43000737571 |
| Price note | 2 clics (ancla de precio + posición de la etiqueta) — [HC] 43000791741 |
| Pin | 1 clic — [HC] 43000791743 |
| Table | Se coloca y luego se arrastra una esquina para el tamaño — [HC] 43000744162 |
| Callout | 2 (punta y contenedor) — [HC] 43000516978 |
| Comment | 1 (su "punto": precio + barra) — [HC] 43000516981 |
| Price label | 1 (su "punto": precio + barra) — [HC] 43000518083 |
| Signpost | 2 clics (ancla + distancia del texto); en Coordinates solo aparece Price 1 — [HC] 43000791744 |

**Content creation** (dentro de Annotation tools)
| Herramienta | Puntos |
|---|---|
| Image | (no confirmado) |
| X posts and ideas | (no confirmado) |
| Icons | (no confirmado) |

**Fuera del catálogo general, con página propia:** Flag mark: 1 punto (precio + barra) — [HC] https://www.tradingview.com/support/solutions/43000518085-flag-mark-drawing-tool/

**No aparecen en el catálogo oficial:** "Anchored Text" y "Anchored Note". La página de Text solo menciona de pasada un "anchored text box", sin describirlo. Su existencia y sus opciones son (no confirmado).

### 1.8 Utilidades de la barra izquierda (no son herramientas de dibujo)
Fuente: [HC] 43000703396
- **Measure:** mide la distancia en barras y el cambio de precio, en cualquier dirección.
- **Zoom in:** amplía una zona del gráfico.
- **Magnets:** Strong magnet / Weak magnet, más "Snap to indicators" (ver §2.9).
- **Keep drawing:** permite colocar varios objetos seguidos sin volver al cursor después de cada uno.
- **Lock all drawings:** evita mover dibujos por accidente.
- **Hide options:** oculta dibujos, indicadores, posiciones y órdenes, o todo a la vez.
- **Sync drawings options:** hace que los dibujos aparezcan en otros layouts.
- **Remove options:** elimina dibujos, indicadores o ambos.

---

## 2. Comportamiento general

### 2.1 Selección y puntos de anclaje
- **Selección múltiple:** Ctrl/⌘ + clic en cada dibujo, o seleccionar un área del gráfico. Sirve para mover, borrar o copiar varios a la vez. [HC] https://www.tradingview.com/support/solutions/43000537219-how-to-select-several-objects/
- Otra forma: mantener Ctrl/⌘ y el botón izquierdo del mouse sobre la zona que contiene los objetos. [HC] https://www.tradingview.com/support/solutions/43000682552-how-to-move-multiple-drawing-objects-at-the-same-time/
- Cómo se ven los puntos de anclaje al seleccionar (forma, tamaño, color): (no confirmado).

### 2.2 Mover y redimensionar
- **Arrastrar con Shift:** mueve el dibujo solo en horizontal o solo en vertical desde su punto de inicio. [HC] https://www.tradingview.com/support/solutions/43000538248-how-to-drag-drawings-horizontally-vertically/
- **Flechas del teclado (con el dibujo seleccionado):** izquierda/derecha lo mueven 1 barra en el eje de tiempo; arriba/abajo lo mueven 1 *mintick* en el eje de precio. [HC] misma URL.
- **Shift mientras se dibuja:** limita Trend Line o Channel a ángulos múltiplos de 45°. [HC] https://www.tradingview.com/support/solutions/43000537268-how-to-draw-lines-at-a-45-angle/
- **Rectangle + Shift:** dibuja un cuadrado. [HC] 43000516984
- **Pestaña "Displacement"** (en la ventana de propiedades con varios objetos seleccionados): cambia las coordenadas de todos los puntos con operaciones. Precio: suma, resta, multiplicación y división. Índice de barra: suma y resta. Por ejemplo, "+5" + Enter sube todo 5 unidades de precio. Un número sin signo lleva todos los objetos a esa coordenada. Multiplicar o dividir puede deformar los dibujos. [HC] 43000682552
- Redimensionar arrastrando un anclaje: se asume, pero no hay una página que lo describa de forma general (no confirmado). Solo Table lo dice explícitamente: se arrastra una esquina para el tamaño y el borde de fila/columna para redimensionar, que se resalta en azul al pasar el mouse. [HC] 43000744162

### 2.3 Dibujos superpuestos
- El orden visual se cambia desde el menú contextual del objeto: clic derecho → **Visual Order**. También desde el Object Tree. [HC] https://in.tradingview.com/support/solutions/43000474299
- Qué dibujo se selecciona al hacer clic sobre varios superpuestos: (no confirmado).
- Opciones exactas dentro de Visual Order (traer al frente, enviar atrás, etc.): (no confirmado).

### 2.4 Barra flotante al seleccionar (floating toolbar)
Lo que sí está escrito en páginas oficiales:
- Botón **Settings**: abre las propiedades. [HC] 43000737571, 43000660419
- Icono de **reloj**: crea una alerta sobre el dibujo. [HC] 43000516984, 43000518121, 43000518093, 43000518117
- **Color** de texto, línea o relleno; se aplica de inmediato a todos los seleccionados. [HC] https://www.tradingview.com/support/solutions/43000677803-how-to-change-the-color-of-multiple-tools-at-once/
- **Templates** (plantillas): se pueden aplicar desde la barra flotante. [HC] https://www.tradingview.com/support/solutions/43000677801-how-to-apply-a-template-to-several-tools-of-the-same-type-at-once/
- **Reverse**: solo en Long/Short Position. [HC] https://www.tradingview.com/support/solutions/43000744866-how-to-reverse-a-position-drawn-on-a-chart-with-the-long-or-short-position-tool/
- **Ancla** y **añadir filas/columnas**: solo en Table. [HC] 43000744162
- **Botón de ángulo de 45°**: solo en móvil (ver §2.14). [BLOG] https://www.tradingview.com/blog/en/drawings-alignment-45-degrees-on-mobile-46019
- Copiar desde la barra flotante. [BLOG, 2014] https://www.tradingview.com/blog/en/object-copying-1051

**El orden exacto de los botones** y botones como grosor, estilo de línea, bloquear, eliminar o "más": (no confirmado).

### 2.5 Doble clic y menú contextual
- **Doble clic** sobre un dibujo abre su menú de estilo y visibilidad (igual que Settings en la barra flotante). [HC, versión anterior de la página de catálogo] https://tradingview.com/support/solutions/43000703396-drawing-tools
- Note y Anchored VWAP: el doble clic abre su configuración. [HC] 43000737571, 43000669764
- Pin: el doble clic sirve para agregarle texto. [HC] 43000791743
- **Opciones del menú contextual (clic derecho) que mencionan las páginas oficiales:**
  - "Add alert on …" (por ejemplo "Add alert on Fib retracement", "Add alert on long/short position…"). [HC] 43000518158, 43000475660
  - **Visual Order**. [HC] 43000474299
  - **Sync in layout**. [HC] https://in.tradingview.com/support/solutions/43000629998
  - **Sync globally**. [BLOG] https://www.tradingview.com/blog/en/drawings-synchronization-across-layouts-39890
  - **Reverse** (Long/Short). [HC] 43000744866
  - Elegir una **plantilla**. [HC] 43000677801
  - **Ancla**, **añadir/eliminar filas y columnas** (Table). [HC] 43000744162
  - **Settings** y **Visibility on intervals** (en el menú desplegable al seleccionar varios objetos). [HC] https://in.tradingview.com/support/solutions/43000660419-i-want-to-customize-the-visibility-for-several-objects/
  - **Copy**. [BLOG, 2014] object-copying-1051
- **El orden completo** del menú y opciones como Clone, Lock, Hide, Remove o Rename: (no confirmado).

### 2.6 Clonar, copiar/pegar, bloquear, ocultar, eliminar, orden visual
- **Clonar:** seleccionar el dibujo, mantener Ctrl/⌘ y arrastrarlo; la copia queda donde se suelta. También funciona con varios seleccionados. [HC] https://www.tradingview.com/support/solutions/43000537251-how-to-clone-drawings/
- **Copiar/pegar:** Ctrl+C / Ctrl+V. [DOC-LIB] https://tw.tradingview.com/charting-library-docs/latest/configuration/Shortcuts
  - Un anuncio de 2014 dice que se puede copiar un objeto de un gráfico a otro (dibujos e indicadores), "solo dentro del mismo navegador": por menú contextual, por la barra flotante o con Ctrl+C/Ctrl+V. [BLOG] https://www.tradingview.com/blog/en/object-copying-1051
  - **Copiar entre símbolos distintos y cómo se recalcula la posición:** (no confirmado).
- **Bloquear:** existe "Lock all drawings" en la barra izquierda. [HC] 43000703396
  - Bloquear un solo dibujo: (no confirmado).
- **Ocultar:**
  - Botón "Hide drawings" en Hide options (barra izquierda). [HC] https://in.tradingview.com/support/solutions/43000484608-how-to-show-hide-all-drawings-on-the-chart/
  - Atajo Ctrl+Alt+H. [DOC-LIB]
  - Para restaurar: botón **Object Tree and Data Window** en la barra derecha, desde donde se ocultan, muestran o eliminan dibujos, indicadores o símbolos. [HC] https://in.tradingview.com/support/solutions/43000484389-how-to-restore-hidden-drawings-indicators-charts/
- **Eliminar:** Remove options (dibujos, indicadores o ambos) y Eraser. [HC] 43000703396
  - Eliminar una fila o columna de Table: menú contextual. [HC] 43000744162
  - Tecla Supr/Delete: (no confirmado).
  - Borrar un grupo borra todo su contenido. [HC] https://in.tradingview.com/support/solutions/43000795451-how-to-create-nested-groups-of-drawings/
- **Orden visual:** ver §2.3.

### 2.7 Deshacer / rehacer
- **Ctrl+Z / Cmd+Z** deshace un cambio accidental. [HC] 43000703396
- **Rehacer con Ctrl+Y.** [DOC-LIB] Si en tradingview.com también funciona Ctrl+Shift+Z: (no confirmado).
- Deshacer **no** recupera dibujos borrados de un símbolo que no está abierto en el gráfico, y los dibujos borrados por error no se pueden restaurar. [HC] https://in.tradingview.com/support/solutions/43000692404
- Cuántos pasos guarda el historial: (no confirmado).

### 2.8 Imán (Magnet) débil y fuerte
- Se activa en el lado izquierdo del gráfico; el icono se pone **azul** cuando está activo. La sensibilidad se elige en el menú del imán. [HC] https://in.tradingview.com/support/solutions/43000472715-drawing-points-don-t-snap-to-ohlc-values-correctly/
- **Strong Magnet:** lleva los puntos a los valores del gráfico (barras) **sin importar la distancia**. Según la página de catálogo, los "pega" al open, high, low o close. [HC] 43000472715, 43000703396
- **Weak Magnet:** lleva los puntos a los valores del gráfico **solo cuando se dibuja cerca**; deja que el dibujo quede separado del precio. [HC] mismas URLs.
- **Snap to indicators:** con esta opción, los valores de los indicadores superpuestos (overlay) también sirven como puntos de enganche. [HC] 43000703396
- **Tecla que lo invierte: Ctrl/Command.** [HC] https://www.tradingview.com/support/solutions/43000722509-magnet-mode/
  - Con el imán apagado, mantener Ctrl/Command al empezar a dibujar lo enciende temporalmente.
  - Con el imán encendido, mantener Ctrl/Command lo apaga temporalmente.
  - También invierte el estado mientras se **editan** dibujos.
- El radio exacto en píxeles del imán débil, y qué precio elige si hay empate: (no confirmado).

### 2.9 "Stay in drawing mode" / Keep drawing
- **Keep drawing:** sirve para agregar varios objetos seguidos. Si está apagado, vuelve al cursor después de cada dibujo. [HC] 43000703396
- El nombre exacto "Stay in drawing mode" no aparece en las páginas del centro de ayuda que leí (no confirmado). Sí aparece en ideas/tutoriales publicados por el equipo de TradingView, que no son centro de ayuda.

### 2.10 Favoritos
- Se hace clic en la **estrella** junto a la herramienta en el menú desplegable, y la herramienta aparece en un **panel flotante aparte**. [HC, versión anterior de la página de catálogo] https://tradingview.com/support/solutions/43000703396-drawing-tools
- La versión actual de la página de catálogo no lo menciona. Si se puede arrastrar el panel o cambiar el orden de los favoritos: (no confirmado).

### 2.11 Plantillas (drawing templates)
- Para aplicar una plantilla a **varias herramientas del mismo tipo** a la vez, hay que seleccionarlas y elegir la plantilla en la barra flotante o en el menú contextual. [HC] 43000677801
- Cómo se **guarda** una plantilla, si existe "Save as default" / "Apply defaults", y dónde se guardan: (no confirmado). [DOC-LIB] dice que el botón Templates está en la barra flotante de dibujo.

### 2.12 Árbol de objetos (Object Tree) y grupos
- Se abre con el botón **Object Tree and Data Window** de la barra derecha. [HC] 43000484389
- **Crear un grupo:** seleccionar con Ctrl/Cmd o Shift y hacer clic en "Create a group of drawings" en el panel superior del Object Tree, o usar clic derecho → "Create a group of drawings", o arrastrar un grupo dentro de otro. [HC] 43000795451
- Se pueden **anidar** grupos sin límite de profundidad. Seleccionar un grupo selecciona todo lo que contiene; borrarlo borra todo lo que contiene. Un grupo que se queda vacío se elimina solo. [HC] 43000795451
- Si se suelta un elemento sobre la cabecera de un grupo, queda arriba del todo dentro de ese grupo. Los grupos colapsados siguen colapsados aunque se les suelte algo encima. [HC] 43000795451
- **Sincronización:** el grupo de nivel superior define el modo de sincronización de todo lo que contiene. Al mover algo dentro de otro grupo, adopta el modo del padre. Al sacarlo al nivel superior, conserva su modo. [HC] 43000795451
- **Settings del grupo** o de una selección múltiple: permite fijar la visibilidad por intervalos para varios objetos. [HC] 43000660419
- Para cambiar el color de un grupo: clic en el grupo en el Object Tree y elegir el color en la barra flotante. [HC] 43000677803
- Renombrar objetos, botones de ojo/candado por fila y "Manage layout drawings" solo aparecen en el blog, no en el centro de ayuda (no confirmado).

### 2.13 Visibilidad por temporalidad
- Se abre la configuración del dibujo → pestaña **Visibility** → se activan los intervalos donde debe verse. [HC] https://in.tradingview.com/support/solutions/43000484410-how-to-set-drawing-visibility-on-different-intervals/
- Para varios objetos: "Visibility on intervals" en el menú desplegable, que fija la visibilidad respecto al intervalo actual. [HC] 43000660419
- Las páginas de Fib Retracement y Trend-Based Fib Extension hablan de temporalidades "intradía y diarias", con mostrar u ocultar para cada una. [HC] 43000518158, 43000518137
- **Grupos exactos de la pestaña** (ticks, segundos, minutos, horas, días, semanas, meses, rangos), los campos mínimo/máximo y los valores por defecto: (no confirmado).

### 2.14 Dónde se guardan y cómo se sincronizan
Fuente principal: [HC] https://in.tradingview.com/support/solutions/43000692404 ("Layouts, charts, drawings, indicators, and their interaction")
- Los dibujos se guardan **dentro de un layout**, que tiene su propia URL.
- **Modos de sincronización:**
  - **Sin sincronización:** el dibujo solo existe en ese gráfico de ese layout.
  - **Sync in layout:** sincroniza los dibujos del símbolo actual en todos los gráficos del layout. Si se desactiva en un dibujo, desaparece de los otros gráficos.
  - **Global:** el dibujo aparece en todos los gráficos y layouts, incluso en layouts nuevos. Cambiar el modo global de un dibujo lo quita de todos los demás layouts.
  - Además: solo se sincroniza entre gráficos **con el mismo símbolo**. [HC] https://in.tradingview.com/support/solutions/43000629998
  - En la barra izquierda (icono de globo) está la opción "New drawings will sync globally". [BLOG] drawings-synchronization-across-layouts-39890
- **¿Por símbolo?** Sí, en la práctica: la sincronización se hace por símbolo. Que el mismo par en **otro exchange** (por ejemplo, BINANCE:BTCUSDT y BYBIT:BTCUSDT) comparta dibujos: (no confirmado).
- **¿Entre temporalidades?** Sí. Los dibujos quedan atados a la **marca de tiempo de la barra**. Un dibujo hecho en diario se ve en semanal con otras coordenadas X, porque cada barra semanal empieza al inicio de la semana. Uno hecho en semanal, visto en diario, termina donde empieza el primer día de esa semana. La posición depende de la temporalidad en la que se creó. [HC] https://in.tradingview.com/support/solutions/43000477901-drawings-are-passing-through-different-points-on-another-interval/
- **Líneas que eran paralelas dejan de serlo al cambiar de intervalo**, y es lo esperado: cambia el número de barras entre los puntos fijos (la longitud en tiempo), no la longitud en precio, así que cambia el ángulo. [HC] https://in.tradingview.com/support/solutions/43000484214-lines-become-non-parallel-when-switching-interval/
- **Entre dispositivos y pestañas:** la sincronización es en tiempo real solo con **autosave** activado; sin autosave, se sincroniza una vez después de guardar a mano. [HC] 43000692404
- **Paneles de indicador:** los dibujos desaparecen de los subpaneles si se oculta el indicador o si se aplica otra plantilla de indicadores. Las plantillas de indicadores no guardan dibujos. [HC] https://in.tradingview.com/support/solutions/43000690952-drawings-disappear-from-indicator-sub-panes/, 43000692404

### 2.15 Celular y pantallas táctiles
- En la versión móvil y en las apps, la barra flotante del objeto tiene un **botón de 45°**, como alternativa a Shift. Con ese botón activo, mover cualquier punto cambia la pendiente en saltos de 45°, y los dibujos nuevos también se hacen así. [BLOG] https://www.tradingview.com/blog/en/drawings-alignment-45-degrees-on-mobile-46019
- Herramientas que lo admiten según ese anuncio: Trend Line, Ray, Trend Angle, Info Line, Price Note, Fib Speed Resistance Fan, Fib Circles, Circle, Rectangle, Rotated Rectangle, Ellipse, Parallel Channel, Flat Top/Bottom, Disjoint Channel, Arrow Marker.
- El resto del comportamiento táctil (pulsación larga, lupa o mira desplazada, gestos para mover puntos, cómo se abre la barra de dibujo en el celular): (no confirmado). No encontré una página del centro de ayuda sobre esto.

---

## 3. Ventana de propiedades por herramienta

**Respuesta general sobre Coordinates:** en todas las páginas oficiales que leí, la pestaña Coordinates usa **precio + número de barra**. **Nunca usa fecha.** Hay estas excepciones:
- Horizontal Line: solo precio.
- Vertical Line: solo número de barra.
- Regression Trend, Fixed Range Volume Profile y Anchored Volume Profile: solo barras.
- Parallel Channel: además de los puntos, un "Price offset" en precio.
- Trend Angle: Price 1 + Angle.
- Signpost: porcentaje de posición vertical + barra.

**Valores por defecto:** ninguna de las páginas leídas da valores por defecto (colores, grosores, niveles), con una sola excepción: Flag Mark es azul por defecto y tiene tamaño fijo. Todos los demás valores por defecto son **(no confirmado)**.

### 3.1 Trend Line
Fuente: [HC] https://www.tradingview.com/support/solutions/43000518095/
- **Style:**
  - Line: color, opacidad, grosor y estilo, más dos desplegables para poner una punta de flecha en el extremo izquierdo y en el derecho.
  - Middle Point: muestra u oculta el punto medio.
  - Price labels: precios de los dos extremos en el eje de precio.
  - STATS (casillas): Price range, Percent change, Change in pips, Bars range, Date/time range, Distance (en periodos), Angle (en grados).
  - Stats position: desplegable.
  - Always show stats: si está desmarcado, las estadísticas solo se ven cuando la línea está seleccionada.
- **Text:**
  - Casilla Text con caja de texto.
  - Color, tamaño, negrita, cursiva.
  - Text alignment: posición a lo largo de la línea.
  - Se puede editar directamente en el gráfico.
- **Coordinates:** Price 1 y Price 2, cada uno con precio + barra.
- **Visibility:** temporalidades.
- Extend left/right: la página no los menciona (no confirmado).

### 3.2 Horizontal Line
Fuente: [HC] https://www.tradingview.com/support/solutions/43000518124/
- Se dibuja seleccionando el punto y pulsando **Alt+H**. Se extiende sin fin.
- **Style:** Line (color, opacidad, grosor, estilo); Price label.
- **Text:** casilla Text + caja; color y opacidad, tamaño, negrita, cursiva; Text alignment; edición directa en el gráfico.
- **Coordinates:** solo precio.
- **Visibility:** temporalidades.

### 3.3 Horizontal Ray
Fuente: [HC] https://www.tradingview.com/support/solutions/43000518121/
- 1 punto de origen; se extiende hacia la derecha sin fin.
- **Style:** Line (color, opacidad, grosor, estilo); Price Label.
- **Text:** como Horizontal Line (incluye opacidad del texto).
- **Coordinates:** precio + número de barra.
- **Visibility:** temporalidades. También tiene alerta.

### 3.4 Vertical Line
Fuente: [HC] https://www.tradingview.com/support/solutions/43000518093/
- Se pasa el mouse por el punto y se pulsa **Alt+V**.
- **Style:**
  - Line (color, opacidad, grosor, estilo).
  - **Extend:** extiende la línea a través de los paneles de indicadores.
  - **Time Label:** valor de tiempo en el eje horizontal.
- **Text:** casilla + caja; color, tamaño, negrita, cursiva; **Text Alignment** y **Text Orientation**; edición directa.
- **Coordinates:** solo número de barra.
- **Visibility:** temporalidades.

### 3.5 Ray
Fuente: [HC] https://www.tradingview.com/support/solutions/43000518113/
- Primer punto = origen; segundo = dirección.
- **Style:** igual que Trend Line (puntas de flecha, Middle point, Price labels, los 7 STATS, Stats position, Always Show Stats).
- **Text:** igual que Trend Line.
- **Coordinates:** Price 1 y Price 2 (precio + barra).
- **Visibility:** temporalidades.

### 3.6 Extended Line
Fuente: [HC] https://www.tradingview.com/support/solutions/43000518131/
- **Style:**
  - Igual que Trend Line, con una diferencia: para que se vea la punta de flecha hay que **apagar la extensión con el interruptor** (*slider*).
  - Middle point, Price labels, los 7 STATS, Stats position, Always Show Stats.
- **Text:** igual que Trend Line.
- **Coordinates:** Price 1 y Price 2 (barra + precio).
- **Visibility:** temporalidades.

### 3.7 Info Line
Fuente: [HC] https://www.tradingview.com/support/solutions/43000791601/
- Clic, arrastrar, clic.
- Muestra: cambio absoluto de precio, cambio porcentual, distancia en barras y tiempo, y ángulo.
- **Style:**
  - Line: color, opacidad, grosor, estilo (sólida, discontinua, punteada) y flechas en los extremos.
  - Extend: izquierda/derecha.
  - Stats: muestra u oculta la caja de datos.
  - Stats position: según la página, deja la caja visible siempre (la descripción parece confundir este campo con "Always show stats").
- **Text:** color, opacidad y tamaño del texto de la caja de datos; negrita/cursiva.
- **Coordinates:** Price 1 y Price 2 (barra + precio).
- **Visibility:** intervalos.

### 3.8 Rectangle
Fuente: [HC] https://www.tradingview.com/support/solutions/43000516984-rectangle-drawing-tool/
- **Style:**
  - **Border:** color, grosor y tipo de línea.
  - **Middle line:** activa una línea central con su color, grosor y tipo.
  - **Background:** activar/desactivar el relleno, con color y opacidad.
  - **Extend right** y **Extend left:** extienden el rectángulo sin fin.
- **Text:**
  - Nota de texto con color, tamaño, estilo de fuente y **ubicación**.
  - La página no da la lista de posiciones posibles ni habla de alineación (no confirmado).
  - Se edita también con clic en el campo de texto del **centro** del rectángulo.
- **Coordinates:** cada punto con precio + número de barra; no usa fecha.
- **Visibility:** temporalidades.
- **Alerta:** desde el reloj de la barra flotante o el menú contextual.
- Shift al dibujar hace un cuadrado.

### 3.9 Parallel Channel
Fuente: [HC] https://www.tradingview.com/support/solutions/43000518117/
- **Style:**
  - **Channel's levels:** color, opacidad, grosor y estilo; casillas para niveles extra, con relación (ratio) personalizada.
  - **Extend Left Line** y **Extend Right Line**.
  - **Background:** con color y opacidad.
- **Text:** permite agregar texto y cambiar su formato; no da más detalle. Hay un artículo aparte: https://www.tradingview.com/support/solutions/43000710744-how-to-add-text-to-channel-drawing-tools/ (no lo leí).
- **Coordinates:** #1 y #2 (barra + precio) del nivel 0, y **Price offset** (en precio) para el nivel 1.
- **Visibility:** temporalidades.
- **Alerta:** se dispara cuando la serie cruza el canal.
- Línea media y etiquetas de precio: la página no las menciona (no confirmado).

### 3.10 Regression Trend
Fuente: [HC] https://www.tradingview.com/support/solutions/43000518108/
- **Inputs:**
  - Upper Deviation y Lower Deviation: número de desviaciones estándar.
  - Use Upper Deviation y Use Lower Deviation.
  - Source: fuente de precio.
- **Style:**
  - **Base:** color, grosor, estilo y casilla de visibilidad. La página dice que este color también afecta al fondo del canal inferior.
  - **Up:** canal superior y su borde, con casilla.
  - **Down:** canal inferior y su borde, con casilla.
  - **Extend Lines:** extiende hacia la derecha sin fin.
  - **Pearson's R:** muestra el coeficiente de correlación.
- **Coordinates:** Point 1 Bar y Point 2 Bar (solo barras).
- **Visibility:** temporalidades.

### 3.11 Fib Retracement
Fuente: [HC] https://www.tradingview.com/support/solutions/43000518158/
- 2 puntos. La primera línea define 0% y 100%.
  - Valores entre 0 y 1: retrocesos internos.
  - Mayores que 1: retrocesos externos.
  - Menores que 0: extensiones.
  - Admite **24 niveles en total**, incluidos 0 y 100%.
  - Niveles clave que nombra la introducción: 23.6%, 38.2%, 61.8% y 100%.
- **Style:**
  - Trend Line: visibilidad, color, opacidad, grosor, estilo.
  - Levels Line: grosor y estilo.
  - Extend Lines Left/Right.
  - Additional Levels: casilla por nivel, ratio personalizable, color y opacidad por nivel.
  - Use one color.
  - Background: activar y opacidad.
  - Reverse.
  - Prices.
  - Levels: valor absoluto o porcentaje.
  - Labels: posición a lo largo del nivel.
  - Text: visibilidad y posición.
  - Font size.
  - Fib levels based on log scale: solo con escala logarítmica.
- **Texto por nivel:** clic en el campo de texto del nivel, en el gráfico.
- **Coordinates:** Price 1 y Price 2 (barra + precio).
- **Visibility:** temporalidades intradía y diarias.
- **Alertas:** Crossing (cruza cualquier nivel activo) y Entering channel (entra en un rango entre dos ratios). El texto personalizado del nivel aparece en el mensaje de la alerta.
- Quitar un nivel concreto: Eraser + Ctrl/⌘ sobre el nivel, o Ctrl/⌘ + clic con la rueda del mouse. [HC] https://www.tradingview.com/support/solutions/43000543443-how-to-remove-specific-fibonacci-retracement-levels/
- **Lista completa de los niveles por defecto y sus colores: (no confirmado).** La página no la da.

### 3.12 Trend-Based Fib Extension
Fuente: [HC] https://www.tradingview.com/support/solutions/43000518137/
- 3 puntos: inicio del movimiento, fin del movimiento y fin del retroceso.
- **Style:** los mismos campos que Fib Retracement (Trend Line, Levels Line, Extend, Additional Levels, Use one color, Background, Reverse, Prices, Levels, Labels, Text, Font size, log scale).
- **Coordinates:** Price 1, 2 y 3 (barra + precio).
- **Visibility:** intradía y diaria, mostrar u ocultar por temporalidad.
- **Niveles por defecto y colores: (no confirmado).**

### 3.13 Long / Short Position
Fuentes: [HC] https://www.tradingview.com/support/solutions/43000475660/, https://www.tradingview.com/support/solutions/43000517002-long-position-drawing-tool/, https://www.tradingview.com/support/solutions/43000516992-short-position-drawing-tool/
- Se fija la entrada. Se forman dos cajas: **verde = ganancia** y **roja = pérdida**, ajustables a mano.
- **Inputs:**
  - Account Size, en la moneda por defecto u otra elegida.
  - Lot Size.
  - Risk: monto absoluto o **% de la cuenta**.
  - Entry Price.
  - Leverage.
  - Profit Level y Stop Level, cada uno con **Ticks** (distancia en ticks desde la entrada, convertida con el tick size) o **Price** (precio exacto).
  - QTY precision.
- **Style:**
  - Lines: color y grosor de la línea que separa las zonas y de las líneas objetivo.
  - Stop Color y Target Color.
  - Text: color y tamaño.
  - Price labels.
  - Stats: Compact stats mode y Always show stats.
- **Visibility:** por temporalidad.
- **Coordinates:** las páginas no la mencionan (no confirmado).
- **Qué muestra:**
  - Cantidad (qty) y saldo de la cuenta al cerrar en TP o SL.
  - Objetivo y stop en precio, % y ticks.
  - P&L, qty, relación riesgo/beneficio, PnL.
- **Lógica de cálculo descrita en la página:**
  - Qty = mín(QtyRisk, QtyLvg). QtyRisk sale del riesgo y la distancia al stop; QtyLvg sale de la cuenta, el apalancamiento y la entrada. Ambos se dividen entre el tamaño de lote.
  - Saldo final = cuenta ± movimiento × Qty × valor del punto × lote.
  - R/R = distancia al objetivo / distancia al stop.
  - Riesgo = monto absoluto, o riesgo% × cuenta / 100.
  - El PnL abierto va desde la entrada hasta el último precio, o hasta el borde derecho de la herramienta si está en datos históricos.
- **Reverse:** invierte los niveles respecto a la entrada. Está en el menú contextual y en la barra flotante. [HC] 43000744866
- **Alertas:** una sola condición cubre entrada, SL y TP. Avisa al abrir y otra vez al tocar TP o SL. El aviso incluye ticker, nivel, precio, qty y PnL.
- **Valores por defecto** (cuenta, riesgo, colores): (no confirmado).

### 3.14 Price Range, Date Range, Date and Price Range
Fuentes: [HC] https://www.tradingview.com/support/solutions/43000516996-date-and-price-range-drawing-tools/ y https://www.tradingview.com/support/solutions/43000692906-how-to-add-text-to-range-tools/
- 2 puntos cada una.
- **Price Range:** puntos en vertical y caja sombreada. Etiqueta: diferencia absoluta, % de cambio y pips/ticks.
- **Date Range:** puntos en horizontal. Etiqueta: número de barras, tiempo transcurrido y, opcionalmente, volumen del periodo.
- **Date and Price Range:** puntos en diagonal. Etiqueta: tiempo (horizontal) y movimiento de precio (vertical) en una sola etiqueta.
- **Style:**
  - Line: color, grosor y opacidad.
  - Border: visibilidad, color, grosor y estilo.
  - Background: visibilidad, color y opacidad.
  - Extend (según la página resumida: vertical en Date Range y horizontal en Price Range; la redacción es confusa, así que el detalle es no confirmado).
- **Style → Info:**
  - **Stats:** casillas combinables: Price range, Percent change, Change in pips, Bars range, Date/time range, Volume.
  - **Label:** color, opacidad y tamaño de fuente.
  - **Label background:** visibilidad, color y opacidad.
- **Text:** color, tamaño, negrita/cursiva y caja de texto. El texto se añade abriendo la configuración → pestaña Text.
- **Coordinates:** Price 1 y Price 2 (precio + barra).
- **Visibility:** intervalos.

### 3.15 Text
Fuente: [HC] https://www.tradingview.com/support/solutions/43000516983/
- Queda atado a un punto del gráfico y se mueve con el desplazamiento del gráfico, así que puede salirse de la vista.
- **Diálogo de texto:**
  - General Options: color, tamaño, negrita/cursiva.
  - Text Box.
  - Background: visibilidad, color y opacidad.
  - Border: visibilidad y color.
  - Text Wrap.
- **Visibility:** temporalidades.
- Pestañas Style y Coordinates: la página no las menciona (no confirmado).

### 3.16 Anchored Text
No aparece en el catálogo oficial ni tiene página propia que yo haya encontrado. La página de Text solo dice que el texto normal es distinto del "anchored text box". Todo lo demás es **(no confirmado)**.

### 3.17 Note
Fuente: [HC] https://www.tradingview.com/support/solutions/43000737571/
- Comentario ligado a un nivel de precio.
- El color y el estilo del texto se cambian con doble clic o con Settings en la barra flotante.
- La página no detalla pestañas ni campos (no confirmado).

### 3.18 Price Note
Fuente: [HC] https://www.tradingview.com/support/solutions/43000791741-price-note-drawing-tool/
- 2 clics: ancla de precio y posición de la etiqueta. Muestra el precio exacto del ancla, unido con una línea, y admite una nota propia.
- **Style:**
  - Label text: color, tamaño, negrita/cursiva.
  - Label background: color y opacidad.
  - Label border: color y opacidad.
  - Line color: color y opacidad.
- **Text:** nota que se muestra junto al precio automático.
- **Coordinates:** Price 1 (ancla) y Price 2 (etiqueta), barra + precio. La redacción de la página para Price 2 es inconsistente.
- **Visibility:** intervalos.

### 3.19 Price Label
Fuente: [HC] https://www.tradingview.com/support/solutions/43000518083/
- Caja de texto que **siempre** contiene el precio, más un "punto" que marca el lugar exacto.
- **Style:**
  - Text Color: color, tamaño y opacidad.
  - Background: color y opacidad.
  - Border: color y opacidad.
- **Coordinates:** precio + barra.
- **Visibility:** temporalidades.

### 3.20 Callout
Fuente: [HC] https://www.tradingview.com/support/solutions/43000516978/
- 2 puntos; el texto se edita en el gráfico.
- **Text:**
  - General Options: color, tamaño, negrita/cursiva.
  - Text Box.
  - Background: color y opacidad.
  - Border: color, opacidad, grosor y estilo.
  - Text Wrap.
- **Coordinates:** Price 1 (la punta) y Price 2 (el contenedor), barra + precio.
- **Visibility:** temporalidades.

### 3.21 Comment
Fuente: [HC] https://www.tradingview.com/support/solutions/43000516981/
- **Text:**
  - General Options: color y tamaño.
  - Text Box.
  - Background: color y opacidad.
  - Border Color.
- **Coordinates:** precio + número de barra del punto.
- **Visibility:** temporalidades.

### 3.22 Pin
Fuente: [HC] https://www.tradingview.com/support/solutions/43000791743/
- 1 clic.
- **Style:** color del icono.
- **Text:**
  - Formato: color, tamaño, negrita, cursiva.
  - Caja de texto. El texto queda **oculto hasta que se hace clic en el pin**.
  - Background: activar, color y opacidad.
  - Border: activar, color y opacidad.
- **Coordinates:** Price 1 (barra + precio).
- **Visibility:** intervalos.

### 3.23 Signpost
Fuente: [HC] https://www.tradingview.com/support/solutions/43000791744/
- 2 clics. Solo se extiende recto hacia arriba o hacia abajo desde el ancla.
- **Style:** **Emoji pin** (casilla), con botones para elegir el emoji y el color de fondo.
- **Text:** tamaño, negrita, cursiva y caja de texto.
- **Coordinates:** Price 1 con **porcentaje de posición vertical** y barra.
- **Visibility:** intervalos.

### 3.24 Flag Mark
Fuente: [HC] https://www.tradingview.com/support/solutions/43000518085-flag-mark-drawing-tool/
- **Por defecto: azul y de tamaño fijo.**
- **Style:** color.
- **Coordinates:** precio + número de barra.
- **Visibility:** temporalidades.

### 3.25 Table
Fuente: [HC] https://www.tradingview.com/support/solutions/43000744162/
- Se coloca y se arrastra una esquina para darle tamaño.
- Se escribe con clic en una celda.
- Filas y columnas:
  - Se redimensionan arrastrando el borde.
  - Se añaden desde la barra flotante o el menú contextual: al final por defecto; si hay una celda seleccionada, la columna va a su derecha y la fila debajo.
  - Se eliminan desde el menú contextual.
- **Anclar a la pantalla**, para que siga visible al desplazar el gráfico: icono de ancla o menú contextual.
- **Style:** Background (color y opacidad), Border (color), Text (color y tamaño), Text alignment.
- **Visibility:** intervalos.
- Coordinates y límites de filas/columnas: no los da (no confirmado).

### 3.26 Brush
Fuente: [HC] https://www.tradingview.com/support/solutions/43000516987-brush/
- **Style:** Line (color y grosor); Background (visibilidad, color y opacidad).
- **Visibility:** temporalidades.
- Suavizado, extremos de línea y Coordinates: (no confirmado).

### 3.27 Highlighter
Fuente: [HC] https://www.tradingview.com/support/solutions/43000791735/
- Clic sostenido, arrastrar y soltar. El trazo es semitransparente.
- Pestañas y campos: (no confirmado).

### 3.28 Anchored VWAP
Fuente: [HC] https://www.tradingview.com/support/solutions/43000669764/
- 1 clic donde empieza el cálculo.
- Con doble clic sobre la línea se cambian color y grosor.
- Inputs (fuente, bandas, multiplicadores), Coordinates y Visibility: (no confirmado).

### 3.29 Fixed Range Volume Profile
Fuente: [HC] https://www.tradingview.com/support/solutions/43000707985/
- 2 clics: inicio y fin.
- **Inputs:**
  - Rows Layout / Row Size: "Number of Rows" (Row Size = total de filas, los ticks por fila se calculan solos) o "Ticks Per Row" (Row Size = ticks por fila, el número de filas se calcula solo).
  - **Volume:** total, up/down o delta.
  - **Value area volume:** porcentaje.
  - **Extend right:** sigue construyendo el perfil con velas a la derecha del segundo punto.
- **Coordinates:** #1 (barra, borde izquierdo) y #2 (barra, borde derecho).
- Style, Visibility y valores por defecto: (no confirmado).

### 3.30 Anchored Volume Profile
Fuente: [HC] https://www.tradingview.com/support/solutions/43000707989-anchored-volume-profile
- 1 clic.
- **Inputs:** Rows Layout / Row Size, Volume (total, up/down, delta), Value Area Volume.
- **Coordinates:** #1 (barra) = ancla.
- Style, Visibility y valores por defecto: (no confirmado).

---

## 4. Atajos de teclado de dibujo

En Mac, Ctrl = ⌘ y Alt = ⌥. La columna **Fuente** indica si está en el centro de ayuda **[HC]** o solo en la documentación de la librería **[DOC-LIB]** / blog **[BLOG]**.

| Acción | Atajo | Fuente |
|---|---|---|
| Dibujar Trend Line | Alt + T | [DOC-LIB], [BLOG] 2020 |
| Dibujar Horizontal Line | Alt + H | [HC] 43000518124 |
| Dibujar Vertical Line | Alt + V | [HC] 43000518093 |
| Dibujar Crossline | Alt + C | [HC] 43000477747 |
| Dibujar Fib Retracement | Alt + F | [DOC-LIB], [BLOG] 2020 |
| Dibujar Rectangle | Alt + Shift + R | [DOC-LIB], [BLOG] 2023 |
| Cuadrado | Rectangle + Shift | [HC] 43000516984 |
| Círculo | Ellipse + Shift | [DOC-LIB] |
| Trend Line / Channel a 45° | Shift mientras se dibuja | [HC] 43000537268 |
| Mover solo en horizontal o vertical | Arrastrar + Shift | [HC] 43000538248 |
| Mover el dibujo seleccionado 1 barra | ← / → | [HC] 43000538248 |
| Mover el dibujo seleccionado 1 mintick | ↑ / ↓ | [HC] 43000538248 |
| Selección múltiple | Ctrl + clic, o Ctrl + arrastrar un área | [HC] 43000537219, 43000682552 |
| Clonar | Ctrl + arrastrar | [HC] 43000537251 |
| Copiar / pegar dibujo | Ctrl + C / Ctrl + V | [DOC-LIB]; [BLOG] 2014 |
| Invertir el imán temporalmente | Mantener Ctrl al dibujar o editar | [HC] 43000722509 |
| Medición rápida | Shift + clic inicio + clic fin | [HC] 43000537228 |
| Ocultar todos los dibujos | Ctrl + Alt + H | [DOC-LIB] |
| Borrar parcialmente | Eraser + Ctrl | [DOC-LIB] |
| Quitar un nivel Fib | Eraser + Ctrl sobre el nivel, o Ctrl + clic con la rueda | [HC] 43000543443 |
| Incrementos fijos en Gann box | Mantener Shift | [DOC-LIB] |
| Deshacer | Ctrl + Z | [HC] 43000703396 |
| Rehacer | Ctrl + Y | [DOC-LIB] |
| Ver la lista de atajos | Ctrl + / | [BLOG] 2023 |

Fuentes de la tabla:
- [DOC-LIB] https://tw.tradingview.com/charting-library-docs/latest/configuration/Shortcuts
- [BLOG] https://www.tradingview.com/blog/en/using-popular-drawing-tools-is-now-easier-than-ever-18097
- [BLOG] https://www.tradingview.com/blog/en/new-shortcuts-rectangle-shortcuts-list-42318

Atajos **(no confirmado)**:
- Esc para cancelar un dibujo.
- Supr/Delete para borrar.
- Ctrl+Shift+Z para rehacer.
- Atajos para otras herramientas (Ray, Parallel Channel, Long/Short, etc.).
- Si la tecla Shift funciona como 45° también en Ray, Extended Line o Info Line en escritorio. Solo está confirmado para Trend Line/Channel en el centro de ayuda; el blog de móvil sí incluye esas herramientas en la versión con botón.

---

## 5. No pude confirmar

Nada de lo que sigue aparece escrito en las páginas oficiales que leí:

**Catálogo**
- Número de puntos de: Flat top/bottom, Disjoint channel, Inside/Schiff/Modified Schiff pitchfork, Fib speed resistance fan/arcs, Trend-based fib time, Fib circles, Fib spiral, Fib wedge, Pitchfan, Gann square fixed/square/fan, Cypher, Head and shoulders, ABCD, Triangle pattern, Three drives, cada herramienta Elliott, Cyclic lines, Time cycles, Sine line, Bars pattern, Ghost feed, Sector, Path, Ellipse, Polyline, Arc, Curve, Double curve, Arrow marker, Arrow marks, Image, X posts, Icons, Text, Note y Long/Short.
- Que Rectangle tenga exactamente 2 puntos.
- Que existan "Anchored Text" y "Anchored Note" y cuáles son sus opciones.

**Comportamiento**
- Cómo se ven los anclajes al seleccionar.
- Qué dibujo se elige al hacer clic sobre varios superpuestos.
- Opciones exactas de Visual Order.
- **Orden y lista completa de los botones de la barra flotante.**
- **Orden y lista completa del menú contextual** (Clone, Lock, Hide, Remove, Rename…).
- Copiar/pegar entre símbolos distintos y cómo se recoloca el dibujo.
- Bloquear un solo dibujo.
- Tecla Supr/Delete.
- Ctrl+Shift+Z; número de pasos de deshacer.
- Radio del imán débil.
- El nombre exacto "Stay in drawing mode" en el centro de ayuda.
- Si el panel de favoritos se puede reordenar o mover.
- Cómo se guarda una plantilla de dibujo; "Save as default" y "Apply defaults".
- Botones por fila (ojo, candado) y renombrar en el Object Tree.
- Grupos y rangos de la pestaña Visibility y sus valores por defecto.
- **Si el mismo par en otro exchange comparte dibujos.**
- Comportamiento táctil más allá del botón de 45°.

**Propiedades**
- **Todos los valores por defecto** (colores, grosores, estilos, cuenta y riesgo de Long/Short), salvo el azul y tamaño fijo de Flag Mark.
- **Niveles Fib por defecto con sus colores**, tanto en Retracement como en Extension.
- Extend left/right en Trend Line.
- Línea media y etiquetas de precio en Parallel Channel.
- Posiciones posibles del texto en Rectangle.
- Pestaña Coordinates en Long/Short, Table, Brush, Text y Rotated Rectangle.
- Inputs, Style y Visibility de Anchored VWAP.
- Style, Visibility y valores por defecto de los dos Volume Profile; si existe "Extend POC".
- Pestañas de Highlighter y Note.
- Suavizado de Brush.
- Límite de filas/columnas de Table.

**Atajos**
- Esc, Supr, Ctrl+Shift+Z, atajos de otras herramientas, Shift para 45° en Ray/Extended/Info Line en escritorio.

**Advertencia sobre las fuentes:** el centro de ayuda tiene imágenes y GIF que no pude leer como texto. Algunos detalles (orden de botones, valores por defecto) podrían verse ahí, pero no los marqué como confirmados.
