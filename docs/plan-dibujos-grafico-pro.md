# Gráfico Pro — Fase 3: diagnóstico y plan maestro de las herramientas de dibujo

Fecha: dic-2026. Estado: **E0, E1, E2 y E3 hechas y publicadas** (ver §8 al final: qué se hizo, qué cambió
respecto al plan y qué no se pudo probar). E4 en adelante: pendiente, después de la auditoría.

> **Fuentes.** El diagnóstico del sistema actual se hizo leyendo el código línea por línea. Lo de TradingView
> se contrastó con la investigación de sus páginas oficiales de ayuda (10-dic-2026), guardada completa en
> `docs/referencia-dibujos-tradingview.md`. **La sección 0 manda sobre el resto del documento** donde haya
> diferencias. Lo que esa investigación marca "(no confirmado)" se implementará con un comportamiento razonable
> y quedará anotado como decisión nuestra, no como copia de TradingView.

---

## 0. Correcciones tras leer la documentación oficial

**Confirmado, y el plan ya lo tenía:** Ctrl+Z (deshacer); rectángulo con borde, línea media, fondo, extender a
izquierda/derecha y texto con ubicación; Shift = 45° en líneas y cuadrado en rectángulo; Ctrl+arrastrar = clonar;
imán débil/fuerte a OHLC + "Snap to indicators"; "Keep drawing" (seguir dibujando); bloquear todo; ocultar;
árbol de objetos con grupos; plantillas aplicables desde la barra flotante; favoritos con estrella → panel flotante;
visibilidad por temporalidad; Price Note de 2 clics (ancla + etiqueta); dibujos atados a la marca de tiempo de la
vela; medición rápida con Shift+clic.

**Cambios y agregados al plan:**

| # | Tema | Qué dice TradingView (oficial) | Cómo queda en el plan |
|---|---|---|---|
| 1 | Pestaña Coordenadas | Usa **precio + número de barra**, nunca fecha. Línea horizontal: solo precio; vertical: solo barra; regresión y perfiles: solo barras; canal paralelo: + "Price offset". | Se muestra el **precio** y la **barra**, y al lado (solo lectura) la fecha y hora de esa barra, porque Juan no sabe a qué fecha corresponde "barra 1532". Por dentro se sigue guardando tiempo+precio (es lo que hace que el dibujo sobreviva al cambio de temporalidad). Diferencia menor y a propósito. |
| 2 | Mover con teclado | ←/→ mueven 1 barra; ↑/↓ mueven 1 *mintick*; Shift+arrastrar = solo horizontal o vertical. | Agregado a E1. ←/→ hoy no hacen nada sobre el gráfico, así que no chocan. |
| 3 | Selección múltiple | Ctrl+clic en varios, o Ctrl+arrastrar un área. Mover, borrar, copiar, cambiar color, aplicar plantilla y visibilidad a todos a la vez. Pestaña **"Displacement"** (+5, −5, ×, ÷ al precio; ± barras). | Nuevo en E2 (selección múltiple) y E3 ("Desplazamiento"). En celular: selección múltiple desde el árbol de objetos. |
| 4 | Imán | Strong: siempre al OHLC; Weak: solo si se dibuja cerca. **Ctrl/⌘ lo invierte** al dibujar **y al editar**. Ícono azul cuando está activo. | Igual. El radio del imán débil no está publicado: usaremos 12 px. |
| 5 | Deshacer | Ctrl+Z; rehacer Ctrl+Y. | Igual, más Ctrl+Shift+Z (costumbre en Mac). |
| 6 | Atajos de herramientas | Alt+T línea de tendencia, Alt+H horizontal, Alt+V vertical, **Alt+C línea cruzada**, Alt+F Fibonacci, **Alt+Shift+R rectángulo**, Ctrl+Alt+H ocultar dibujos, Ctrl+/ lista de atajos. | Todos a E7. No chocan con Alt+R/I/P/L de la escala. Hay que evitar que esas letras abran el buscador de pares (hoy escribir sobre el gráfico lo abre; con Alt/Ctrl no se abre). |
| 7 | Cursores | Cross, Dot, Arrow, Demonstration, **Magic**, Eraser (Ctrl sobre un nivel Fib = quitar solo ese nivel). | Cursor, punto, flecha y borrador en E7. "Demostración" y "Magic" quedan al final (poco uso). |
| 8 | Línea de tendencia y rayo | Flechas en cada extremo, punto medio, etiquetas de precio, **7 estadísticas** (rango de precio, %, pips, barras, fecha/tiempo, distancia, ángulo), posición de las estadísticas, "mostrar siempre", texto con alineación a lo largo de la línea, edición directa del texto. | Detallado en E4. Extender a izquierda/derecha no está confirmado en Trend Line (existe "Extended line" aparte): lo ofrecemos igual, porque es útil y no contradice nada. |
| 9 | Línea vertical | "Extend" = atraviesa los paneles de indicadores; etiqueta de tiempo en el eje; orientación del texto. | E4. Atravesar los paneles de indicadores es viable porque es solo una línea vertical en x. |
| 10 | Fibonacci | Hasta **24 niveles**; casilla, valor, color y opacidad por nivel; "un solo color"; fondo; invertir; precios; niveles en valor o %; posición de etiquetas; tamaño de fuente; **niveles según escala logarítmica**; texto por nivel. | E4. Los niveles por defecto no están publicados: mantenemos los nuestros actuales. |
| 11 | Posición larga/corta | Cuenta, lote, **riesgo (monto o %)**, entrada, **apalancamiento**, objetivo y stop en **ticks o precio**, precisión de cantidad; Qty = mín(por riesgo, por apalancamiento); saldo final; R:B; PnL abierto hasta el último precio; "estadísticas compactas"; **Invertir**. | E5, con esa misma lógica (descrita en la ayuda pública; no es código de ellos). El apalancamiento es muy útil para cripto. |
| 12 | Medidores | Estilo: línea, borde, fondo, extender. Info: casillas combinables (rango de precio, %, pips/ticks, barras, fecha/tiempo, **volumen**), etiqueta (color/tamaño), fondo de etiqueta. Texto propio. | E5. |
| 13 | Anotaciones | Text (fondo, borde, ajuste de línea); Note; Price Note; **Price Label** (siempre muestra el precio); **Callout** (2 puntos: punta + caja); **Comment**; **Pin** (texto oculto hasta tocarlo); **Signpost** (2 clics, emoji opcional); **Flag Mark** (azul, tamaño fijo); **Table** (filas/columnas, **anclar a la pantalla**). "Texto anclado" no figura en el catálogo oficial. | E6. "Texto anclado" pasa a ser la opción "anclar a la pantalla" de Texto/Tabla, en vez de una herramienta aparte. Signpost con un juego pequeño de símbolos SVG propios, no emojis de colores (regla del sitio). |
| 14 | Pincel | Línea (color, grosor) + **fondo** (relleno de la figura cerrada). | E9. |
| 15 | Perfiles de volumen | Filas por número o por ticks; volumen total / arriba-abajo / delta; % del área de valor; extender a la derecha (sigue creciendo con velas nuevas). | E9. |
| 16 | Regresión | Desviación superior/inferior (y si se usan), fuente, colores de base/arriba/abajo, extender, **R de Pearson**. | E4, y la herramienta vuelve a la barra. |
| 17 | Canal paralelo | 2 puntos + desplazamiento de precio; niveles extra con ratio; extender cada lado; fondo. Alerta al cruzar. | Primer bloque de E10 (adelantado: es de lo más usado). |
| 18 | Árbol de objetos | Grupos **anidados sin límite**; borrar un grupo borra su contenido; el grupo vacío desaparece; color de todo el grupo desde la barra flotante. | E8, así. |
| 19 | Cambio de temporalidad | Es normal que líneas paralelas dejen de serlo y que un dibujo hecho en diario caiga distinto en semanal (queda en la vela que contiene ese momento). | Nuestro sistema ya hace lo mismo. Se documenta para que no se confunda con un error. |
| 20 | Paneles de indicadores | Los dibujos del panel desaparecen si se oculta el indicador. | Igual en E11 (si se hace). |
| 21 | Varios exchanges / sincronización | TradingView sincroniza por símbolo dentro de un "layout" o de forma global; no está confirmado si comparte entre exchanges. | Seguimos guardando por exchange+par. En E11, opción "compartir con el mismo par en otros exchanges". "Layouts" no aplica (Gráfico Pro tiene un solo gráfico). |
| 22 | **Alertas sobre dibujos** | Reloj en la barra flotante y "Add alert on…" en el menú: cruces de líneas, rectángulo, niveles Fib, canal, posición (entrada/TP/SL). | **No viable tal cual**: una alerta real (que avise con la página cerrada) necesita un servidor vigilando precios, y eso queda fuera de las reglas (sin infraestructura nueva). **Alternativa** (etapa opcional E12): aviso dentro de la página mientras Gráfico Pro está abierto (sonido + notificación del navegador). Se presentará antes de hacerlo. |
| 23 | Puntos por herramienta | Circle = centro + radio (2), rotated rectangle 3, triangle 3, Fib channel 3, Fib time zone 2, Gann box 2, pitchfork 3, XABCD 5, callout 2, signpost 2, price note 2. | Los nuestros coinciden (círculo ya es centro + radio). Los nuevos se harán con esos puntos. |
| 24 | Botón 45° en celular | En la barra flotante del celular hay un botón que fija la pendiente en pasos de 45° (en vez de Shift). | Agregado a E2 (barra flotante en táctil). |

**Lo que sigue sin confirmar oficialmente y se decidirá por nuestra cuenta** (anotado en el código como decisión
propia): orden exacto de los botones de la barra flotante y del menú contextual, bloquear un solo dibujo (lo
haremos: es útil), Supr/Esc, cuál se elige entre superpuestos, valores por defecto (colores, grosores, niveles Fib),
radio del imán débil y gestos táctiles finos.

---

## 1. Inventario del sistema actual

### 1.1 Arquitectura

| Pieza | Dónde | Qué hace |
|---|---|---|
| Motor de dibujos | `assets/js/grafico-pro/dibujos.js` (903 líneas, `window.GPDibujos.create`) | Modelo, dibujo en canvas, hit-test, interacción mouse/dedo |
| Integración | `assets/js/grafico-pro/app.js` (`initDrawings`, `TOOL_GROUPS`, `TOOL_ICON`, `HINTS`, `renderToolGroups`, `openToolMenu`, `updateToolbar`) | Barra izquierda con grupos y submenús, guardado, borrar |
| Barra | `#gpTools` en `herramientas/grafico-pro.html` | Cursor, 9 grupos, Texto, Regla, Borrar seleccionado, Borrar todos |
| Estilos | `assets/css/grafico-pro.css` (`.gp-tools`, `.gp-toolmenu`, `.gp-tg`) | — |

**Cómo se dibuja.** Una sola *primitiva* de Lightweight Charts (`series.attachPrimitive`) pegada a la serie
principal, con `zOrder: 'top'`. Cada fotograma recorre todos los dibujos y los pinta en canvas
(`useMediaCoordinateSpace`). Al cambiar el tipo de gráfico (velas → línea) se vuelve a pegar
(`setSeries`).

**Coordenadas.** Cada punto se guarda como `{t, p}`: **tiempo en segundos UTC + precio**, no píxeles. Para
convertir tiempo → x usa un "índice lógico" de vela (`timeToLogical`), con interpolación entre velas y
extrapolación hacia el futuro / el pasado con el tamaño de la vela (`tfSec`). Precio ↔ y lo hace la serie
(`priceToCoordinate`), así que respeta escala normal, logarítmica, porcentaje e invertida.

**Interacción.** Escucha `pointerdown` en *captura* sobre el contenedor y bloquea el desplazamiento/zoom del
gráfico mientras se dibuja o se arrastra (`lockChart`). Solo funciona dentro del **panel principal**
(`insideMainPane`) y a la izquierda de la escala derecha (`insidePlotX`).

**Persistencia.** `localStorage['skc-gp-dibujos:' + símbolo]`, p. ej. `skc-gp-dibujos:BINANCE:BTCUSDT`.
Se guarda `{id, type, points, text, color, pattern}`. **No** se sincroniza con la cuenta (Supabase): `SYNC_KEYS`
no incluye dibujos. Mismo par en otro exchange = otros dibujos.

### 1.2 Herramientas que existen (38 en la barra + 1 escondida)

| Grupo en la barra | Herramientas (clave interna) | Puntos |
|---|---|---|
| Cursor | Cursor (`cursor`) | — |
| Líneas | Línea de tendencia (`trend`), Rayo (`ray`), Rayo horizontal (`hray`), Línea horizontal (`hline`), Línea vertical (`vline`) | 2,2,1,1,1 |
| Fibonacci | Retroceso (`fib`), Extensión basada en tendencia (`fibext`) | 2,3 |
| Previsión | Posición larga (`long`), corta (`short`), Previsión (`forecast`), Patrón de barras (`barpattern`), Ghost feed (`ghost`), Sector (`sector`) | 2→3,2→3,2,2,varios,3 |
| En función del volumen | VWAP anclado (`avwap`), Perfil de volumen de rango fijo (`fixedvp`), anclado (`anchoredvp`) | 1,2,1 |
| Medidores | Rango de precios (`pricerange`), de fechas (`daterange`), de fecha y precio (`datepricerange`) | 2 |
| Pinceles | Pincel (`brush`), Resaltador (`highlighter`) | a mano |
| Flechas | Marcador de flecha (`arrowmarker`), Flecha (`arrow`), Marca arriba/abajo (`arrowup`, `arrowdown`) | 2,2,1,1 |
| Figuras | Rectángulo (`rect`), Rectángulo rotado (`rotrect`), Ruta (`path`), Círculo, Elipse, Polilínea, Triángulo, Arco, Curva, Doble curva | 2–3 / varios |
| (suelto) | Texto (`text`) | 1 |
| (suelto) | Regla / Medir (`measure`, temporal: no se guarda) | 2 |
| **Escondida** | Tendencia de regresión (`regression`): existe en el motor y tiene ayuda, pero **no está en ningún grupo de la barra** | 2 |

### 1.3 Ciclo de vida de un dibujo hoy

| Acción | Cómo funciona hoy |
|---|---|
| Crear | Elegir herramienta → tocar puntos (o tocar-arrastrar-soltar en las de 2 puntos). Las de "varios puntos" terminan con doble toque, Enter o el botón "✓ Terminar". Al terminar **vuelve solo al cursor**. |
| Seleccionar | Clic sobre el dibujo: elige **el de más arriba** (el último creado). No hay forma de elegir uno que está debajo. |
| Editar puntos | Con el dibujo seleccionado, se arrastran sus puntos (círculos). La línea horizontal tiene su punto en el centro de la pantalla. |
| Mover | Arrastrar el cuerpo. **Empieza a moverse en el mismo clic que lo selecciona** (sin umbral ni "primero seleccionar"). |
| Borrar | Tecla Supr/Retroceso, botón papelera (seleccionado) o papelera "todos" (con confirmación). |
| Propiedades | **No existen.** No hay ventana, ni doble clic, ni menú contextual, ni barra flotante. El campo `color` se guarda, pero **no hay ninguna forma de cambiarlo** desde la página: todo sale azul `#5b8def`. |
| Texto | `window.prompt()` del navegador; máx. 120 caracteres, una línea, 14px fijo, **no se puede editar** después. |
| Deshacer/rehacer | No existe. |
| Copiar/clonar/bloquear/ocultar | No existe. |
| Imán | No existe. Los puntos se pegan al **tiempo** de la vela más cercana, pero el precio es libre. |
| Atajos | Supr/Retroceso (borrar), Esc (cancelar), Enter (terminar polilínea/ruta). |

### 1.4 Problemas concretos encontrados en el código

1. **`regression` inaccesible** (no está en `TOOL_GROUPS`).
2. **Color sin interfaz** (se guarda `d.color`, pero nada lo cambia).
3. **Arrastre accidental**: un clic sobre un dibujo no seleccionado lo agarra y lo mueve de inmediato; en celular,
   al intentar desplazar el gráfico tocando un dibujo, se mueve el dibujo.
4. **Mover un dibujo suma segundos** (`pt.t + (t1 - t0)`) en lugar de "velas": en temporalidad **mensual**
   (meses de distinta duración) o en mercados con huecos, el dibujo se puede correr o deformar al moverlo.
   Debe moverse por índice de vela.
5. **Conteo de velas por división de tiempo** (`(b.t - a.t) / tfSec`) en medidores, previsión y regla: es
   incorrecto con huecos de mercado y en mensual. Debe contarse por índice.
6. **Posible desfase con la escala de precios a la izquierda** (`state.scaleOpts.left`): las coordenadas del
   puntero se miden desde el borde del contenedor, pero el eje de tiempo empieza después de la escala izquierda,
   e `insidePlotX` solo descuenta la escala derecha. **(Verificar con prueba en la etapa 0.)**
7. **Recalculo pesado en cada fotograma**: VWAP anclado, perfiles de volumen y regresión recorren todas sus
   velas en cada repintado y en cada prueba de clic. Con varios abiertos, se nota al hacer zoom.
8. **Solo el panel principal**: no se puede dibujar sobre RSI, MACD, etc. (TradingView sí lo permite).
9. **Selección sin "cursor de mano"** ni resaltado al pasar el mouse: no se sabe qué se va a agarrar.
10. **Dibujos solo en este navegador**: no viajan a la cuenta como sí lo hacen indicadores y listas.
11. **Fibonacci, posición y medidores con valores fijos**: niveles, colores y textos no configurables.

---

## 2. Comparación funcional con TradingView

Leyenda: ✅ ya existe y funciona · 🟡 existe pero incompleto · ❌ no existe · ⚠️ no viable tal cual / requiere alternativa.

### 2.1 Comportamientos generales

| Función de TradingView | Estado | Comentario |
|---|---|---|
| Puntos en tiempo+precio que siguen al zoom, desplazamiento y temporalidad | ✅ | Base correcta. Falta corregir mover/contar por índice (§1.4-4/5). |
| Seleccionar con clic, puntos de anclaje | 🟡 | Sin hover, sin cursor, sin umbral, sin elegir entre superpuestos. |
| Mover / redimensionar / ajustar puntos | 🟡 | Funciona, pero sin restricciones (Shift = horizontal/45°) ni puntos medios en rectángulo. |
| Barra flotante al seleccionar (plantillas, color de línea, relleno, texto, grosor, estilo, ajustes, bloquear, eliminar, "más") | ❌ | |
| Propiedades con doble clic (pestañas Estilo / Texto / Coordenadas / Visibilidad) | ❌ | |
| Menú contextual (clic derecho / pulsación larga): Ajustes, Clonar, Copiar, Orden visual, Ocultar, Bloquear, Eliminar, Plantillas | ❌ | Hoy el clic derecho del gráfico abre solo el menú de escala. |
| Clonar (Ctrl + arrastrar), copiar/pegar (Ctrl+C / Ctrl+V) | ❌ | |
| Deshacer / rehacer (Ctrl+Z / Ctrl+Y) | ❌ | |
| Bloquear uno / bloquear todos | ❌ | |
| Ocultar uno / ocultar todos (y por tipo) | ❌ | |
| Eliminar uno / todos / por tipo | 🟡 | Uno y todos sí; por tipo no. |
| Orden visual (traer al frente, enviar atrás, subir, bajar) | ❌ | |
| Árbol de objetos (lista, ocultar, bloquear, renombrar, agrupar, borrar) | ❌ | |
| Agrupar / desagrupar | ❌ | Viable dentro del árbol de objetos. |
| Plantillas de estilo por herramienta (guardar, aplicar, predeterminado) | ❌ | |
| Barra de favoritos flotante | ❌ | |
| "Permanecer en modo dibujo" | ❌ | Hoy siempre vuelve al cursor. |
| Imán débil / fuerte (y tecla para invertirlo temporalmente) | ❌ | |
| Ajuste a valores de indicadores | ❌ | Viable (los valores ya están calculados en `app.js`). |
| Visibilidad por temporalidad en cada dibujo | ❌ | Ya existe el componente para indicadores (`ind.vis`, `tfVisible`): reutilizable. |
| Etiquetas en los ejes del dibujo seleccionado (precios en la escala, fechas en el eje de tiempo) | ❌ | Lightweight Charts 5 lo permite con `priceAxisViews` / `timeAxisViews` de la primitiva. |
| Atajos de herramientas (Alt+T línea, Alt+H horizontal, Alt+V vertical, Alt+F Fibonacci…) **(verificar lista completa)** | ❌ | Ojo: Alt+R/I/P/L ya se usan para la escala (igual que en TradingView). |
| Medir rápido con Shift + clic | 🟡 | Existe como herramienta "Regla", no con Shift. |
| Cursores: cruz, punto, flecha, demostración, borrador | 🟡 | Solo uno. Borrador y "demostración" son viables. |
| Dibujos por símbolo, compartidos entre temporalidades | ✅ | Igual que TradingView. Opción extra posible: compartir entre exchanges del mismo par. |
| Dibujos sincronizados entre dispositivos | ❌ | Necesita tabla en Supabase (gratis). Etapa opcional. |
| Dibujar en paneles de indicadores | ❌ | Viable pero es el cambio más grande (§4.9). |
| Uso táctil (tocar para seleccionar, arrastrar puntos, barra flotante arriba) | 🟡 | Se puede dibujar con el dedo; falta todo lo de edición. |

### 2.2 Catálogo de herramientas (grupos de TradingView)

| Grupo TradingView | Herramienta | Gráfico Pro |
|---|---|---|
| **Cursores** | Cruz, Punto, Flecha, Demostración, Borrador | 🟡 solo cursor |
| **Líneas** | Línea de tendencia | 🟡 sin estilos, sin extender, sin estadísticas (precio/%/velas/ángulo) |
| | Rayo | 🟡 sin opciones |
| | Línea de información (Info line) | ❌ |
| | Línea extendida | ❌ (es una línea con "extender a ambos lados") |
| | Ángulo de tendencia | ❌ |
| | Línea horizontal | 🟡 sin estilos ni texto |
| | Rayo horizontal | 🟡 |
| | Línea vertical | 🟡 |
| | Línea cruzada (Cross line) | ❌ |
| **Canales** | Canal paralelo | ❌ (muy usado: prioridad alta) |
| | Tendencia de regresión | 🟡 existe pero escondida y sin opciones |
| | Canal techo/suelo plano | ❌ |
| | Canal disjunto | ❌ |
| **Tridentes** | Pitchfork, Schiff, Schiff modificado, Inside pitchfork | ❌ |
| **Fibonacci** | Retroceso | 🟡 niveles fijos, sin invertir, sin extender, sin precios/porcentajes configurables |
| | Extensión basada en tendencia | 🟡 igual |
| | Canal, Zonas de tiempo, Abanico de velocidad, Tiempo basado en tendencia, Círculos, Espiral, Arcos, Cuña, Pitchfan | ❌ |
| **Gann** | Caja de Gann, Cuadrado fijo, Cuadrado, Abanico | ❌ |
| **Patrones** | XABCD, Cypher, Hombro-cabeza-hombro, ABCD, Triángulo, Tres impulsos | ❌ |
| **Elliott** | Impulso, Corrección, Triángulo, Doble y Triple combinación | ❌ |
| **Ciclos** | Líneas cíclicas, Ciclos de tiempo, Onda senoidal | ❌ |
| **Previsión** | Posición larga / corta | 🟡 sin cuenta, riesgo, cantidad, ticks; sin edición precisa |
| | Previsión, Patrón de barras, Ghost feed, Proyección | ✅/🟡 (Proyección ❌) |
| **Volumen** | VWAP anclado, Perfil fijo, Perfil anclado | 🟡 sin opciones (filas, % área de valor, colores) |
| **Medidores** | Rango de precios / fechas / fecha y precio | 🟡 muestran datos, pero sin ticks, sin opciones, conteo de velas por tiempo (§1.4-5) |
| **Pinceles** | Pincel, Resaltador | 🟡 sin color/grosor |
| **Flechas** | Marcador, Flecha, Marca arriba/abajo | 🟡 sin color/texto |
| **Figuras** | Rectángulo, Rectángulo rotado, Ruta, Círculo, Elipse, Polilínea, Triángulo, Arco, Curva, Doble curva | 🟡 todas sin propiedades |
| **Anotaciones** | Texto | 🟡 `prompt()`, sin editar ni formato |
| | Texto anclado (fijo a la pantalla) | ❌ |
| | Nota, Nota de precio | ❌ |
| | Pin (chincheta con nota) | ❌ |
| | Tabla | ❌ |
| | Llamada (Callout) | ❌ |
| | Comentario | ❌ |
| | Etiqueta de precio | ❌ |
| | Señal (Signpost), Marca de bandera | ❌ |
| **Contenido** | Imagen, Publicación, Idea | ⚠️ dependen de la red social de TradingView o de subir archivos; alternativa: imagen por URL (opcional, baja prioridad) |
| **Iconos / emojis / stickers** | Iconos | ❌ viable con SVG propios (no usar los de TradingView) |
| **Otros** | Zoom de área | ❌ viable |

**Cobertura actual realista:** de ~90 herramientas del catálogo de TradingView, Gráfico Pro tiene 38 con la
*forma* correcta, pero **ninguna** con el *comportamiento completo* (propiedades, coordenadas, texto,
visibilidad, bloqueo). Por eso la prioridad es completar las que existen antes de sumar nuevas.

---

## 3. Lista de carencias y mejoras (priorizada)

**P0 – base imprescindible (sin esto lo demás no tiene sentido)**
1. Modelo de datos v2 con estilo, texto, visibilidad, bloqueo, oculto, orden y grupo (+ migración sin perder
   dibujos guardados).
2. Deshacer / rehacer.
3. Selección fiable: hover, cursor de mano, umbral de arrastre, primero seleccionar y después mover (táctil),
   elegir entre superpuestos, Shift para restringir.
4. Corrección de mover/contar por índice de vela, y del posible desfase con la escala izquierda.
5. Volver a mostrar "Tendencia de regresión" en la barra.

**P1 – experiencia TradingView en lo existente**
6. Barra flotante contextual.
7. Menú contextual (clic derecho / pulsación larga).
8. Ventana de propiedades por herramienta, con pestañas Estilo / Texto / Coordenadas / Visibilidad.
9. Rectángulo completo (ejemplo de Juan): borde, relleno con transparencia, línea central, extender
   izquierda/derecha, texto con formato y posición, coordenadas editables, **precio superior e inferior visibles
   y editables**.
10. Etiquetas en los ejes del dibujo seleccionado.
11. Líneas: estilo, extender, texto, estadísticas (Δ precio, %, velas, tiempo, ángulo).
12. Fibonacci: niveles editables (activar/valor/color), invertir, extender, etiquetas de precio y nivel, fondo.
13. Posición larga/corta: tamaño de cuenta, riesgo (% o monto), cantidad, ticks, R:B, edición precisa de entrada,
    objetivo y stop.
14. Medidores completos: Δ absoluto, %, ticks, velas, tiempo, volumen, con opciones de qué mostrar y apariencia.
15. Texto con editor real (varias líneas, tamaño, negrita, cursiva, fondo, borde, alineación) y edición con doble
    clic.

**P2 – gestión**
16. Imán débil/fuerte (+ Ctrl/Cmd para invertirlo mientras se dibuja), ajuste a OHLC y a indicadores.
17. Permanecer en modo dibujo.
18. Bloquear todo / ocultar todo / borrar por tipo.
19. Árbol de objetos con grupos y orden visual.
20. Plantillas de estilo por herramienta + "predeterminado".
21. Barra de favoritos.
22. Atajos de teclado (lista TradingView, verificada).
23. Clonar (Ctrl+arrastrar), copiar/pegar (también a otro símbolo, como TradingView).

**P3 – anotaciones nuevas**
24. Nota de precio, etiqueta de precio, nota, llamada, comentario, pin, señal, bandera, texto anclado, tabla.

**P4 – catálogo ampliado** (por uso real): canal paralelo, línea extendida, info line, ángulo de tendencia,
línea cruzada, canal plano, canal disjunto, tridentes, más Fibonacci, Gann, patrones, Elliott, ciclos,
proyección, iconos, cursor borrador, zoom de área.

**P5 – opcional / grande**
25. Sincronizar dibujos con la cuenta (Supabase).
26. Dibujar en paneles de indicadores.
27. Compartir dibujos entre exchanges del mismo par (opción).

---

## 4. Propuesta técnica dentro de nuestra arquitectura

Se mantiene todo lo que funciona: Lightweight Charts 5.3, una primitiva en canvas, puntos en tiempo+precio,
JavaScript sin bundler y sin dependencias nuevas. **No hace falta cambiar de biblioteca.**

### 4.1 Reorganizar `dibujos.js` en un "registro de herramientas" (sin cambio visible)

Hoy todo vive en `switch` gigantes (`drawOne`, `drawExtra`, `hitTest`, `hitExtra`, `handlesOf`). Para que cada
herramienta tenga **sus** propiedades (no un panel genérico) conviene que cada una se describa en un solo lugar:

```js
GPDibujos.registrar('rect', {
  nombre: 'Rectángulo', puntos: 2,
  defaults: { linea: { color, ancho: 1, estilo: 'solid' }, fondo: { color, opacidad: 20 }, centro: { on: false, ... },
              extIzq: false, extDer: false, texto: { ...TEXTO_DEF } },
  propiedades: [ /* esquema de pestañas y campos */ ],
  dibujar(ctx, geo, d, sel), tocar(geo, x, y, tol), agarres(geo, d), arrastrarAgarre(d, i, pt, mods),
  info(d) /* datos para coordenadas, ejes y barra flotante */
});
```

Archivos (scripts normales, cargados en orden, igual que hoy):
- `assets/js/grafico-pro/dibujos/nucleo.js`: modelo, coordenadas, selección, interacción, historial, imán, guardado.
- `assets/js/grafico-pro/dibujos/herramientas-lineas.js`, `-figuras.js`, `-fib.js`, `-medidas.js`,
  `-prevision.js`, `-volumen.js`, `-anotaciones.js`, …
- `assets/js/grafico-pro/dibujos/propiedades.js`: ventana de propiedades a partir del esquema.
- `assets/js/grafico-pro/dibujos/barra-flotante.js`, `menu.js`, `arbol.js`.
- `dibujos.js` queda como fachada compatible (`GPDibujos.create` con la misma firma), así `app.js` casi no cambia
  al principio.

### 4.2 Modelo de datos v2 (compatible)

```js
{ v: 2, id, type, points: [{ t, p }], nombre?, estilo: {…según herramienta}, texto: {…}, vis: {…},
  bloqueado: false, oculto: false, z: 12, grupo: null, extra: {…} /* p. ej. pattern, cuenta de la posición */ }
```
- Migración al leer: `color` → `estilo.linea.color`, `text` → `texto.contenido`, `pattern` → `extra.pattern`.
  Se guarda la versión nueva; nada se pierde.
- Se queda la misma clave `skc-gp-dibujos:<símbolo>`. Límite de tamaño: los trazos de pincel se simplifican
  (Ramer–Douglas–Peucker) para no llenar el `localStorage`.

### 4.3 Coordenadas y precisión (punto 3 del pedido)

| Situación | Estado | Solución |
|---|---|---|
| Cambiar temporalidad | ✅ | Tiempo absoluto; en temporalidades mayores el punto cae dentro de la vela que lo contiene (como TradingView). |
| Zoom / desplazamiento / tamaño de ventana | ✅ | La primitiva se repinta con las conversiones del gráfico. |
| Cambiar de par | ✅ | Cada símbolo carga sus dibujos. |
| Velas en tiempo real | ✅ | Puntos futuros se extrapolan desde la última vela; al llegar la vela real coinciden. Hay que comprobar el caso del cambio de vela (prueba E0). |
| Mover un dibujo | 🟡 | Mover por **delta de índice lógico** y reconvertir cada punto a tiempo (no sumar segundos). |
| Contar velas | 🟡 | Contar por índice entre velas reales; segundos solo para la parte futura. |
| Mensual / huecos | 🟡 | Igual que lo anterior; además, la extrapolación al futuro en mensual debe usar meses de calendario. |
| Escala logarítmica / porcentaje / invertida | ✅ | Los puntos viven en precio y la serie hace la conversión. En la ventana de coordenadas siempre se muestra el **precio real**, nunca el %. |
| Escala izquierda | ❓ | Verificar y corregir el origen de X (restar el ancho de la escala izquierda). |
| Precisión de precio | 🟡 | Redondear al *tick* del par (`symInfo.meta.tick` cuando existe; si no, `10^-decimales`). Los campos de la ventana usan ese paso. |

### 4.4 Selección e interacción

- Usar el `hitTest` de la propia primitiva (Lightweight Charts 5) para que el gráfico cambie el cursor (mano /
  mover / redimensionar) y para hover, además del `pointerdown` en captura que ya existe.
- **Umbral de 4 px** antes de empezar a mover; **en táctil, el primer toque solo selecciona** y el arrastre mueve
  solo un dibujo ya seleccionado (como en la app de TradingView).
- Superpuestos: gana el de mayor `z` (orden visual); los agarres del seleccionado tienen prioridad; un segundo clic
  en el mismo lugar pasa al siguiente que hay debajo (extra nuestro, documentado). El árbol de objetos también
  permite elegir.
- **Shift**: línea horizontal/45°, rectángulo cuadrado; **Ctrl/Cmd + arrastrar**: clonar.
- Bloqueado: se puede seleccionar (para ver/desbloquear) pero no mover ni editar puntos.
- Agarres extra como TradingView: el rectángulo tiene 8 (4 esquinas + 4 lados) y la posición tiene agarres de
  entrada, objetivo, stop y ancho.

### 4.5 Deshacer / rehacer

Historial de instantáneas por símbolo (estado de los dibujos antes de cada cambio confirmado: crear, mover al
soltar, editar propiedades, borrar, bloquear…), máx. 100 pasos, en memoria. Ctrl+Z / Ctrl+Y (y Ctrl+Shift+Z).
En celular, botones de deshacer/rehacer dentro de la barra flotante. *(Los botones de deshacer en la barra
superior, como TradingView, serían un cambio de la barra superior: queda pendiente de que Juan lo apruebe.)*

### 4.6 Barra flotante, menú contextual y ventana de propiedades

- **Barra flotante** (HTML posicionado sobre el gráfico, arrastrable, se recuerda dónde la deja el usuario):
  plantillas · color de línea · color de relleno (si aplica) · color de texto (si aplica) · grosor · estilo de línea ·
  ⚙ propiedades · 🔒 bloquear · 🗑 eliminar · ⋯ más (clonar, copiar, ocultar, orden visual, agrupar).
  Los botones salen del esquema de cada herramienta.
- **Menú contextual** (clic derecho sobre un dibujo; pulsación larga en táctil): Propiedades, Clonar, Copiar,
  Pegar, Orden visual ▸, Ocultar, Bloquear, Plantilla ▸, Eliminar. El clic derecho fuera de un dibujo sigue abriendo
  el menú de escala que ya existe.
- **Ventana de propiedades** (doble clic o ⚙): se reutiliza la ventana y los controles que ya tienen los
  indicadores (selector de color con opacidad, grosor, tipo de línea, pestañas, visibilidad por temporalidad), así
  se ve coherente. Pestañas según la herramienta:
  - **Estilo**: lo propio de cada una.
  - **Texto**: contenido (varias líneas), color, tamaño, negrita, cursiva, alineación horizontal/vertical, fondo y
    borde del texto.
  - **Coordenadas**: por cada punto, **precio** (con el paso del tick) y **número de barra**, como TradingView,
    con la fecha y hora de esa barra al lado en solo lectura (ver §0, punto 1).
  - **Visibilidad**: por temporalidad, reutilizando `vis`/`tfVisible` de los indicadores.
  - Botones: Plantilla ▾, Cancelar, Aceptar; los cambios se ven en vivo mientras se editan.

### 4.7 Ejemplo: Rectángulo completo

- **Estilo**: Borde (color, grosor 1–4, sólido/discontinuo/punteado) · Fondo (color + opacidad) · Línea central
  (encendida, color, grosor, estilo) · Extender a la izquierda / derecha.
- **Texto**: el de arriba + posición dentro del rectángulo (arriba/centro/abajo × izquierda/centro/derecha).
- **Coordenadas**: Punto 1 (precio, fecha/hora), Punto 2 (precio, fecha/hora) **y además** "Precio superior",
  "Precio inferior", "Altura" (en precio, % y ticks) y "Duración" (velas y tiempo), editables: cambiar el precio
  superior mueve el lado de arriba sin tocar el resto.
- **Al seleccionarlo**: los dos precios aparecen resaltados en la escala de precios y las dos fechas en el eje de
  tiempo (como TradingView), y la barra flotante permite cambiar color/relleno rápido.

### 4.8 Imán y ajuste

- **Débil**: si el puntero está a ≤ 12 px de O/H/L/C de la vela bajo el cursor, se pega; si no, queda libre.
- **Fuerte**: siempre al O/H/L/C más cercano de esa vela.
- **Ctrl/Cmd** mantenido invierte el imán mientras se dibuja **(verificar tecla exacta en TradingView)**.
- **Indicadores**: `app.js` entrega a `dibujos` una función `candidatos(t)` con los valores visibles de los
  indicadores del panel principal (medias, VWAP, Bollinger…) en ese tiempo. Se suman a los O/H/L/C.

### 4.9 Lo grande (explicar antes de hacerlo)

- **Dibujar en paneles de indicadores**: cada panel tiene su propia escala. Habría que pegar una primitiva a una
  serie de cada panel y guardar en el dibujo a qué panel pertenece (por id del indicador). Si se quita el
  indicador, sus dibujos quedan guardados pero ocultos. Es viable, pero toca la creación de paneles en `app.js`;
  se propone al final.
- **Sincronizar dibujos con la cuenta**: tabla nueva `user_grafico_pro_dibujos (user_id, simbolo, dibujos jsonb,
  _t)` en el Supabase gratis actual, un archivo SQL que Juan corre una vez, y la misma lógica de "el más nuevo gana"
  que ya usan las preferencias. Sin servicios pagos.

### 4.10 Rendimiento

Caché por dibujo de los cálculos pesados (VWAP anclado, perfiles, regresión, volumen de medidores), invalidada
solo cuando cambian sus puntos o llegan velas nuevas. Solo se dibujan los que están a la vista o los que se
extienden hacia ella.

---

## 5. Dificultades y limitaciones

1. **Fuentes de TradingView**: la ayuda oficial no publica valores por defecto, el orden de los botones ni varios
   detalles (ver §0, último párrafo). Ahí se decide por nuestra cuenta y se muestra a Juan con capturas.
2. **No copiar código ni imágenes de TradingView**: se reproducen comportamiento y opciones con código e iconos
   propios.
3. **Táctil**: clic derecho, doble clic y hover no existen; se usan pulsación larga, la barra flotante y un botón ⚙.
4. **Atajos**: algunas combinaciones de TradingView chocan con el navegador (Ctrl+D = marcador). Se usan las de
   TradingView cuando sea posible y se documentan las excepciones.
5. **Historial limitado por exchange**: medidores y VWAP/perfiles anclados muy atrás solo cuentan las velas
   cargadas (Kraken/HTX dan pocas). Se indicará "datos parciales" igual que en la leyenda.
6. **Ticks**: solo se conoce el tick exacto en algunos exchanges; si no, se usa la precisión del precio (se avisará
   en la ventana).
7. **`localStorage` limitado (~5 MB)**: pincel/resaltador muy largos; se simplifican y se avisa si se llena.
8. **Tamaño del trabajo**: llevar 38 herramientas a nivel TradingView y sumar ~50 más es un proyecto de muchas
   etapas. El plan las ordena para que cada entrega ya sea útil por sí sola.

---

## 6. Plan de implementación por etapas

Cada etapa: rama de desarrollo → pruebas → capturas → revisión de Juan → recién ahí la siguiente.

| Etapa | Contenido | Archivos |
|---|---|---|
| **E0. Pruebas de base** | Arnés de Playwright con velas simuladas que dibuja con mouse y con dedo real (eventos de puntero), mide la posición de cada punto y la compara tras: cambiar temporalidad, zoom, desplazamiento, tamaño de ventana, cambio de par, vela nueva en vivo, escala log/%/invertida/izquierda. Deja documentados los errores de §1.4. | `scripts/test_dibujos_grafico_pro.js` (nuevo), `.github/workflows/debug-grafico-pro-dibujos.yml` (nuevo) |
| **E1. Núcleo v2 (sin cambio visible)** | Registro de herramientas, modelo v2 + migración, mover/contar por índice, corrección de escala izquierda, umbral y "primero seleccionar" en táctil, hover y cursor, orden `z`, historial deshacer/rehacer (Ctrl+Z/Y), Supr, Shift (45° al dibujar; solo horizontal/vertical al mover), flechas ←/→ = 1 barra y ↑/↓ = 1 tick, regresión otra vez en la barra (grupo Líneas, como en TradingView "Canales"). | `dibujos.js` → `dibujos/nucleo.js` + `dibujos/herramientas-*.js`; `app.js` (integración mínima, `TOOL_GROUPS`); `grafico-pro.html` (scripts, `?v=`) |
| **E2. Barra flotante + menú contextual** | Clonar, copiar/pegar (también entre símbolos), bloquear, ocultar, orden visual, eliminar; pulsación larga y botón de 45° en táctil; selección múltiple (Ctrl+clic, Ctrl+arrastrar un área) para mover/borrar/copiar/colorear varios a la vez. | `dibujos/barra-flotante.js`, `dibujos/menu.js`, `grafico-pro.css`, `app.js` (clic derecho: dibujo vs escala) |
| **E3. Ventana de propiedades + Rectángulo completo + etiquetas en ejes** | Motor de esquemas con pestañas Estilo/Texto/Coordenadas/Visibilidad (reutilizando los controles de los indicadores); rectángulo con todo lo de §4.7; precios/fechas en los ejes al seleccionar; pestaña "Desplazamiento" para varios dibujos seleccionados. | `dibujos/propiedades.js`, `dibujos/herramientas-figuras.js`, `app.js` (reusar `openSettings`/controles), `grafico-pro.css` |
| **E4. Líneas y Fibonacci completos** | Tendencia, rayo, horizontal, rayo horizontal, vertical: estilo, extender, texto, estadísticas, alertas visuales de precio. Fibonacci: niveles editables, invertir, extender, etiquetas, fondo. Regresión: desviaciones, fuente, extender. | `dibujos/herramientas-lineas.js`, `-fib.js` |
| **E5. Medidores y posición** | Rango de precios/fechas/fecha-precio con Δ, %, ticks, velas, tiempo, volumen y opciones de etiqueta/fondo; regla con Shift+clic; posición larga/corta con cuenta, riesgo, cantidad, ticks, R:B y edición precisa. | `dibujos/herramientas-medidas.js`, `-prevision.js` |
| **E6. Texto y anotaciones** | Editor de texto real (doble clic), texto anclado, nota, **nota de precio**, etiqueta de precio, llamada, comentario, pin, señal, bandera, tabla. | `dibujos/herramientas-anotaciones.js`, `dibujos/editor-texto.js`, CSS |
| **E7. Gestión** | Imán débil/fuerte + ajuste a indicadores, permanecer en modo dibujo, bloquear/ocultar todo, borrar por tipo, plantillas por herramienta, barra de favoritos, atajos de herramientas, visibilidad por temporalidad. Botones nuevos al pie de la barra izquierda de dibujo (no se toca la barra superior). | `dibujos/nucleo.js`, `app.js` (candidatos de indicadores, `SYNC_KEYS` para plantillas/favoritos), `grafico-pro.html`, CSS |
| **E8. Árbol de objetos y grupos** | Panel con todos los dibujos del símbolo: renombrar, ocultar, bloquear, borrar, agrupar/desagrupar, arrastrar para cambiar el orden visual. | `dibujos/arbol.js`, CSS, HTML |
| **E9. Completar figuras, flechas, pinceles, volumen y previsión** | Propiedades propias de cada una de las 38 existentes. | `herramientas-*.js` |
| **E10+. Catálogo ampliado (por bloques)** | 1) canal paralelo (adelantado), línea cruzada (Alt+C), línea extendida, info line, ángulo de tendencia, canal plano, canal disjunto; 2) tridentes y Fibonacci restantes; 3) Gann; 4) patrones y Elliott; 5) ciclos, proyección, iconos, cursor borrador, zoom de área. | nuevos `herramientas-*.js`, `TOOL_GROUPS`/`TOOL_ICON` en `app.js` |
| **E11 (opcional)** | Dibujos en la cuenta (SQL + sincronización); dibujar en paneles de indicadores; compartir entre exchanges. | `scripts/sql/create_user_grafico_pro_dibujos.sql`, `app.js`, `dibujos/nucleo.js` |
| **E12 (opcional, presentar antes)** | Avisos de precio sobre dibujos (cruce de línea, entrada en rectángulo/canal, niveles Fib, TP/SL de la posición) **solo mientras la página está abierta**: sonido + notificación del navegador. Alertas con la página cerrada no son viables sin servidor (§0, punto 22). | `dibujos/alertas.js` (nuevo), `app.js` (último precio en vivo) |

**Orden recomendado para empezar:** E0 → E1 → E2 → E3. Con eso ya se cumple el ejemplo de Juan (seleccionar
un rectángulo, ver y escribir sus precios, ponerle texto) y queda la base para todo lo demás.

---

## 7. Pruebas necesarias en cada etapa

1. **Precisión (siempre)**: dibujar cada herramienta, guardar las coordenadas `{t, p}` y los píxeles; comprobar que
   tras cambiar temporalidad (1m → 1H → 1D → 1W → 1M), zoom, desplazamiento, cambio de tamaño, cambio de par
   (ida y vuelta), vela nueva en vivo y escala log / % / invertida / izquierda, los `{t, p}` **no cambian** y los
   píxeles coinciden con `timeToCoordinate`/`priceToCoordinate` (±1 px).
2. **Persistencia**: recargar la página conserva todo; dibujos guardados con el formato viejo se migran sin
   perder nada (fixture con dibujos v1 reales de cada tipo).
3. **Interacción con mouse**: crear, seleccionar, mover, mover un punto, Shift, Ctrl+arrastrar, Supr, Ctrl+Z/Y,
   clic derecho, doble clic, superpuestos.
4. **Interacción táctil** (iPhone y Android emulados con eventos de puntero reales): tocar para seleccionar,
   desplazar el gráfico tocando un dibujo **sin moverlo**, arrastrar puntos, pulsación larga, barra flotante.
5. **Ventana de propiedades**: cada campo cambia el dibujo en vivo; Cancelar revierte; coordenadas escritas a mano
   dejan el dibujo exactamente en ese precio (comparar con el tick).
6. **Mediciones**: comparar Δ, %, ticks, velas, tiempo y volumen contra un cálculo independiente sobre las mismas
   velas simuladas (incluyendo mensual y huecos).
7. **No regresión**: indicadores, leyenda, escala, buscador, lista, preferencias en la cuenta y los scripts
   existentes (`debug_grafico_pro_indicadores.js`, `debug_grafico_pro_exchanges.js`) siguen igual; sin errores de
   consola; sin desborde en 1400 / 1180 / 390 px.
8. **Rendimiento**: con 200 dibujos (incluidos 5 perfiles de volumen y 5 VWAP anclados) el repintado al hacer zoom
   se mantiene fluido (medir tiempo por fotograma).
9. **Con datos reales**: correr `debug-grafico-pro-exchanges.yml` para la rama antes de publicar cada etapa.

---

## 8. Estado de la implementación (E0–E3, dic-2026)

**Archivos**
- `assets/js/grafico-pro/dibujos.js` — motor (reescrito): modelo v2, migración, selección, arrastre, historial,
  teclado, copiar/pegar, orden, bloquear/ocultar, visibilidad por temporalidad, dibujo en el lienzo y etiquetas en
  los ejes. API pública en `window.gpDraw` (ver el final del archivo).
- `assets/js/grafico-pro/dibujos-ui.js` (nuevo) — barra flotante `#gpDrawBar`, paleta/grosor/tipo `#gpDrawPop`,
  menú contextual `#gpDrawMenu`, ventana de propiedades `#gpDrawModal` (Estilo/Texto/Coordenadas/Visibilidad; con
  varios: Desplazamiento/Visibilidad), botones deshacer/rehacer/ojo de la barra izquierda.
- `app.js` — solo integración (`initDrawings`, `TOOL_GROUPS` con "Tendencia de regresión", `updateToolbar`) y
  un arreglo del doble clic (ver abajo). `grafico-pro.html` — 3 botones y el `<script>` nuevo. CSS: bloque
  "DIBUJOS (Fase 3 / etapas 1-3" al final de `grafico-pro.css`.
- Pruebas: `scripts/test_dibujos_grafico_pro.js` (67 comprobaciones, escritorio + iPhone con toques reales) y
  `.github/workflows/debug-grafico-pro-dibujos.yml` (manual).

**Diferencias con el plan**
- E1 proponía partir `dibujos.js` en `dibujos/nucleo.js` + `herramientas-*.js`. No se partió: se reescribió en un
  solo archivo (motor) + un archivo de interfaz, para no arriesgar las 38 herramientas en la misma entrega. La
  separación por herramienta queda para E4/E9, cuando cada herramienta reciba sus propiedades.
- La ventana de propiedades no reutiliza `openSettings` de los indicadores (esa ventana arma formularios de
  parámetros fijos); es propia, con el mismo aspecto (`.gp-set-form`).
- Arreglo extra en `app.js`: la biblioteca del gráfico contaba como "doble clic" dos clics seguidos en sitios
  distintos (p. ej. tocar un dibujo y luego un espacio vacío) y abría la configuración del gráfico. Ahora exige
  que los dos clics sean en el mismo sitio (±10 px).

**Claves de localStorage nuevas**: `skc-gp-dibujos-copiados` (portapapeles), `skc-gp-dibujo-estilos` (estilo
predeterminado por herramienta), `skc-gp-barra-dibujo` (posición de la barra flotante). Los dibujos siguen en
`skc-gp-dibujos:<símbolo>`, ahora con `v: 2`; los viejos se migran al leerlos.

**No probado (no se pudo en el entorno de pruebas)**: vela nueva en vivo por WebSocket (los exchanges están
bloqueados en el entorno; se probó con velas simuladas), aparatos reales (se emuló iPhone 13 con toques reales por
CDP), Safari/Firefox (solo Chromium), Android.


### 8.1 Auditoría técnica de E0–E3 (dic-2026, PUBLICADA)

- **P1 tick**: `roundToTick` (dibujos.js, `GPDibujos.util`) redondea a múltiplos exactos de cualquier tick (0,25,
  0,125, 0,0025, 0,05, 1e-8, 1e-10…), con empates decimales reales y simétrico para negativos.
- **P2 mensual**: en 1M, `timeToLogical`/`logicalToTime` cuentan meses de calendario (`tToL`/`lToT`,
  `addMonths`, `monthsToTime`); media vela = mitad de ESE mes. Las demás temporalidades no cambian.
- **P3 decimales**: la pérdida estaba en `priceFormat` (tope de 8 decimales → el tick de los dibujos era 1e-8) y en
  `fmt` (app.js). Tope nuevo `PREC_MAX = 12` y `precGuess` (igual a antes para precios ≥ 0,0001). Los campos de la
  ventana usan `tickStr` (nunca "1e-10").
- **P4 cero/negativos**: `pctChange` (divide por |a|; null si a = 0 → "—%"), `positionPrices` (largo/corto siempre
  del lado correcto, distancia por defecto válida aunque la entrada sea 0 o negativa).
- **P5 almacenamiento**: `save()`/`copySelected()` devuelven error real; aviso largo si no se pudo guardar; nunca
  se borra nada. Trazos de pincel simplificados (RDP 0,6 px, tope 1500 puntos).
- **P6**: `destroy()` en motor e interfaz (quita todos los listeners; crear de nuevo sobre el mismo contenedor
  destruye el anterior). `pointercancel` deshace el arrastre sin entrar al historial. **Trampa**: en tactil Chrome
  dispara `pointercancel` a mitad de un arrastre si no se hace `preventDefault` en `touchmove` (no pasivo, solo
  mientras hay un gesto nuestro activo).
- **P7**: `migrate` valida tipo, puntos mínimos y números finitos; los dañados se conservan sin tocar ("en
  cuarentena": se vuelven a guardar tal cual) y se avisa. Un dibujo que falle al pintarse no tumba a los demás.
- **Rendimiento**: no se pintan dibujos fuera de pantalla (salvo los que se extienden, seleccionados, etc.);
  VWAP anclado, perfiles y regresión se guardan en caché mientras las velas no cambien. Script
  `scripts/perf_dibujos_grafico_pro.js` (200 dibujos + 5 VWAP + 5 perfiles).
- **Encontrados de paso**: (a) la ventana de propiedades redondeaba los precios de todos los puntos al cambiar
  cualquier estilo; (b) rectángulo: al escribir el "Precio superior" tecla por tecla el inferior saltaba (p. ej. a
  3) — ahora se fija cuál punto es el de arriba al abrir la ventana; (c) **Lightweight Charts devuelve 0 en
  `logicalToCoordinate` con posiciones fraccionarias**: el motor interpola (`lToX`) y el pincel ya no sale en
  escalones; el mismo error hacía que las zonas de Smart Money Concepts desaparecieran al correr el gráfico a la
  izquierda (app.js: borde derecho redondeado a vela entera).

### 8.2 Expansión total (dic-2026, rama `claude/grafico-pro-expansion`, SIN publicar)

Juan pidió todo el alcance (familias A–P, barra como TradingView, panel lateral con riel, rotación). Hecho así,
ampliando los módulos (sin reescribir):

- **Registro de herramientas nuevas**: `assets/js/grafico-pro/dibujos-mas.js` (se carga ANTES de `dibujos.js`)
  define `window.GPDibujosExt.tools[tipo] = { points, name, caps, group, style(s), draw(h), shapes(h)|hit(h,x,y,tol),
  reach, extent, handles, finish, askText, pointNames, labelsFor }`. `dibujos.js` las mezcla en
  `POINTS_NEEDED/TOOL_NAMES/CAPS` y les pasa un ayudante `h` (`mkH`: coordenadas, texto, etiquetas, niveles…).
  51 herramientas: líneas (información, extendida, ángulo, cruz), canales (paralelo de 3 puntos, techo plano,
  disjunto), tridentes (4 variantes), Fibonacci (retroceso y extensión NUEVOS con niveles editables, canal, zonas de
  tiempo, extensión de tiempo, abanico, círculos, espiral, arcos, cuña, abanico de tridente), Gann (caja, cuadro fijo,
  cuadro, abanico), patrones (XABCD, Cypher, H-C-H, ABCD, triángulo, 3 impulsos), Elliott (5 con grado y etiquetas
  editables), ciclos (líneas cíclicas, ciclos de tiempo, seno), anotaciones (nota, chincheta, comentario, leyenda,
  nota de precio, etiqueta de precio, señal, bandera, tabla, emoji) e imagen (se guarda reducida en el dibujo, máx.
  900 px / 900 KB). Niveles: `style.levels=[{v,color,on}]`; `levels()` devuelve COPIAS (nunca guardar `_price`).
- **Motor**: imán (`opts.magnet()` off/weak/strong), borrador (herramienta `eraser`, respeta bloqueos),
  estela de demostración, `lockAll`, `moveTo(id,k)`, `remove(ids)`, `d.name` (nombre propio, árbol de objetos).
  Un dibujo a medias NUNCA se guarda (se guarda al poner el último punto; Esc lo descarta).
- **Barra de dibujo** (app.js `TOOL_GROUPS` con secciones): favoritos con estrella (`state.toolFavs`, se sincroniza
  con la cuenta) que quedan como botones directos, buscador (`#gpToolSearch`, Alt+K), recientes, 6 cursores
  (`CURSOR_MODES`: todos usan la herramienta `cursor` del motor), imán, mantener herramienta, bloquear todo.
- **Panel lateral** (`assets/js/grafico-pro/panel.js`, `window.GPPanel`): riel de iconos a la derecha
  (`#gpSideRail`; en celular son pestañas `#gpSideTabs` dentro del panel):
  - Lista (app.js): secciones (entradas `'###nombre'`), arrastrar para ordenar, menú de fila (clic derecho / mantener),
    duplicar, lista favorita (`l.fav`), agregar símbolo buscando.
  - Alertas LOCALES (`localStorage skc-gp-alertas`): cruza / cruza arriba / abajo / mayor / menor / entra / sale de rango
    / sube o baja un % / cruza un dibujo (línea horizontal, de tendencia, rayo, extendida…: la alerta sigue al dibujo).
    Una vez o cada vez (máx. 1 aviso por minuto). Se revisan con los precios en vivo de `GPApp.subscribe` SOLO con la
    página abierta; una sola pestaña las revisa (`navigator.locks`). Aviso: mensaje en pantalla + sonido (WebAudio) +
    notificación del sistema si el usuario la permitió. Línea punteada 🔔 en el gráfico (`GPApp.setAlertLines`).
  - Árbol de objetos: usa `gpDraw` directamente (nada guardado aparte); app.js `updateToolbar` llama
    `GPPanel.refreshTree()`. Seleccionar (Ctrl/Shift), ocultar, bloquear, renombrar (doble clic), duplicar, eliminar,
    ordenar (arrastrar; arriba = al frente), agrupar por tipo.
  - Calendario: el MISMO del sitio. Su código salió de index.html a `assets/js/calendario-economico.js` (lo cargan
    index.html y grafico-pro.html); en el panel se ve siempre en tarjetas con los colores de Gráfico Pro. El Worker del
    calendario solo responde a `https://juanskillcash.com` (en local sale "No se pudo cargar": es normal).
  - Notificaciones (`localStorage skc-gp-notificaciones`, máx. 200): solo cosas que pasaron (alertas disparadas,
    dibujos dañados, sin espacio, sin conexión / conexión de vuelta, permiso de avisos). Leídas/no leídas, filtros, borrar.
- **Rotación**: `manifest.json` tenía `"orientation": "portrait-primary"` (la app instalada no giraba): ahora `"any"`.
  CSS para pantallas bajas (≤500 px de alto) y 721–1100 px de ancho (sin "BETA" ni texto de Indicadores; botones más
  bajos; el panel en tablet se abre a la izquierda del riel). `--gp-app-h` se recalcula en `orientationchange`.
- **Pruebas**: `scripts/test_dibujos_grafico_pro.js` (140, actualizado: `pickTool` busca el grupo real de cada
  herramienta) y `scripts/test_expansion_grafico_pro.js` (81: todas las herramientas nuevas, persistencia, niveles,
  imán, borrador, bloquear, favoritos, buscador, árbol bidireccional, alertas con precios SIMULADOS, notificaciones,
  calendario con datos simulados, lista, rotación EMULADA vertical↔acostado). iPhone/Safari: solo emulado con Chromium.
- **Rendimiento** (`perf_dibujos_grafico_pro.js`, 210 dibujos, ms por repintado, media/p95): main 3,2/5,0 desplazamiento,
  2,1/3,5 zoom; expansión 3,9/6,2 y 3,2/4,6. La diferencia viene del Fibonacci nuevo (12 niveles, zonas rellenas,
  etiquetas de precio); sigue muy por debajo de los 16 ms de un cuadro.


## 8.3 Rediseño visual premium y temas (dic-2026, publicado)

- Tres temas (Azul por defecto, Blanco, Negro) con tokens CSS `--gp-*`; cambio instantáneo y guardado (`state.theme`).
- Capa "REDISENO PREMIUM" al final de grafico-pro.css: barra superior, botones, menús/ventanas de cristal (blur solo si
  el equipo lo aguanta: `html:not(.gp-lite)`), diálogos, campos, leyenda, lista, paneles, calendario, biblioteca.
- Motor de dibujos: solo apariencia (en Blanco los colores casi blancos se pintan oscuros y los tiradores van con
  relleno blanco). Sin cambios de cálculo, datos, exchanges, WebSockets, alertas ni árbol de objetos.
- Indicadores: no se encontraron códigos nuevos en el repositorio ni en la conversación; siguen los ya integrados
  (Marea, SMC, ETH LogReg, Medias Móviles SKILLCASH Tools, perfiles de volumen, VWAP, RSI con divergencias, MACD,
  Bollinger, ATR, Estocástico, Volumen). Si falta alguno, Juan debe reenviar su código.
- La prueba "Mover 3 velas" ahora agarra la línea en el centro de una vela (en el borde el redondeo dependía de un
  decimal del ancho del gráfico).

## 8.4 Caja de operación en dólares, cuenta y enlaces (29-dic-2026, publicado)

- **Largo / Corto en dólares**: pestaña "Operación" (`style.pos`: cuenta, % que se arriesga, apalancamiento, margen de mantenimiento, comisión;
  por defecto `POS_DEF`, la última usada queda en `state.posCfg`). La cuenta pura es `GPDibujos.util.positionMoney`. La liquidación es aproximada
  (margen aislado) y la ventana lo dice. Si liquidan antes del stop, avisa.
- **En la cuenta** (`cuenta.js` + `workers/grafico`): cada moneda y panel es una "casilla" con su número de versión. Si dos aparatos cambian a la vez se
  JUNTAN por dibujo (mezcla de 3 vías con lo último visto), no gana el último. Mientras se dibuja (`gpDraw.busy()`) no se aplica nada de afuera.
  Si en el mismo navegador entra otra persona, lo de la primera se guarda aparte (`skc-gp-aparte:<uid>`) y vuelve con ella.
- **Enlaces** (`compartir.js`): con sesión, enlace corto (`?g=`); sin sesión, el gráfico va comprimido dentro del enlace (`#g=`). Todo lo recibido se
  limpia contra una lista de campos permitidos ANTES de usarse: una herramienta con un campo nuevo hay que sumarla ahí. No viajan alertas,
  operaciones, dibujos ocultos, imágenes ni el tamaño de la cuenta.
- Pruebas: `scripts/test_cuenta_grafico_pro.js` (67, con el servidor de verdad en local) y `scripts/test_grafico_servidor.mjs` (55).
