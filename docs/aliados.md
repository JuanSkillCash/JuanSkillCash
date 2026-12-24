# Aliados (`/herramientas/partners`)

Pedido de Juan (24-dic-2026): sumar Zoomex, rehacer Bitunix "más bonito" sin cambiar sus textos y un botón aparte de campañas activas.

## Las piezas

| Qué | Dónde |
|---|---|
| Página (textos, botones, enlaces) | `index.html`, sección `data-category="partners"` |
| Página de campañas (`/herramientas/campanas`) | `index.html`, sección `data-category="campanas"`: solo el marco, los banners salen del JSON |
| Estilo | `assets/css/app.css`, bloque "ALIADOS" del final (`--al` = color del aliado, `--al-f` = su fondo, `--lado` = dónde queda el objeto) |
| Campañas | `assets/aliados/campanas.json` (los datos) y `assets/js/app/29g-aliados.js` (las pinta y lleva el reloj) |
| Escenas 3D | `scripts/aliados3d/` → `assets/js/aliados3d.js` (GENERADO, ~175 KB comprimido; se baja solo en esta página) |
| Fotos de respaldo | `assets/img/aliados/*.webp` (salen de las mismas escenas con `fotos.js`) |
| Logo de Zoomex | `assets/img/aliados/zoomex.svg`, hecho en vector por `logo.py` sobre la imagen que mandó Juan |

## Sumar, cambiar o quitar una campaña

Solo se toca `assets/aliados/campanas.json`. El botón cuenta las que siguen abiertas; una que ya cerró **se quita sola** y, si no queda ninguna, el botón
desaparece (y la página dice que no hay campañas abiertas).

Las campañas tienen **página propia**, `juanskillcash.com/herramientas/campanas` (Juan, 24-dic-2026: "que me lleve a otra página"; antes se abrían ahí mismo).
Su "Volver" y el "atrás" del navegador van a Aliados: por eso el arranque (`30-core-07-arranque.js`) deja Aliados debajo en el historial, no el inicio.

- `cierra`: con hora conocida, en UTC (`"2027-01-10T10:00:00Z"`): sale el reloj y la hora se muestra en la del aparato de quien mira. Si solo se sabe el día
  (`"2026-12-31"`), dice "Cierra el 31 de diciembre", sin reloj. No inventar la hora.
- `escena`: `navidad`, `btc` (moneda en paracaídas) o `posicion` (boleto "100 USDT EN BTC"). Los números de los boletos son 3D: si cambia el monto hay que
  editar el texto en `escenas.js`, compilar y volver a sacar las fotos.
- `destacada`: la que va grande, arriba (una sola). `premios` = filas "premio / qué piden"; `datos` = viñetas cortas; `pasos` y `ojo` van dentro de "Cómo se reclama".
- Escribir solo lo que diga la campaña oficial: monto, requisitos, cupos y cierre. La página de Zoomex no se deja leer desde aquí (403): pedirle a Juan captura de las reglas.
- Todos los enlaces llevan `affiliate_id=905474`. El de "Crear mi cuenta" es el evento del bono navideño (cierra el 31-dic-2026 00:00 UTC): cuando Juan pase
  otro de registro, cambiarlo en `index.html`.

## Las escenas 3D

`formas.js` (geometría, materiales, letras, monedas), `robot.js` (el muñequito de Zoomex, modelado con código sobre sus imágenes),
`actuacion.js` (cómo se mueve), `escenario.js` (luces, fondo, piso, partículas, cámara), `escenas.js` (las cinco escenas), `principal.js` (un solo motor para todas).

- Compilar: `MODULOS=<carpeta>/node_modules sh scripts/aliados3d/construir.sh`, luego `node scripts/aliados3d/fotos.js` y `python3 scripts/build_pages.py`.
- Solo se dibuja lo que se ve; en celular va a 30 cuadros; si el equipo no da, baja la nitidez; sin 3D o con "menos movimiento" queda la imagen quieta.
- Cambiar el tamaño de un lienzo lo borra: por eso se mide justo antes de dibujar. Si no, las escenas que no se están viendo quedan en negro.
- `ancho` y `alto` de `e.vista` son lo que debe caber: si algo se monta sobre el texto en pantallas medianas, subir `ancho`.
- Para probar sin tarjeta gráfica: `window.SKC_ALIADOS_PRUEBA = 1` antes de cargar.
- **El muñequito nunca se ve quieto ni dormido** (Juan: "aburrido, triste, con los ojos apagados, medio saluda"): ojos grandes encendidos y sonrisa, siempre. Su cara es un
  programita en `robot.js` (`CARA`, `OJO`, `BOCA`), así cambia de gesto suave. En Aliados repite un número de ~20 s: saluda, señala el texto, baila, salta girando con confeti y se
  asoma. Un acto nuevo es una función en `actuacion.js` sumada a `ACTOS`; la misma `t` da la misma pose, por eso la foto quieta también sale saludando.
- **Que se note que es un exchange** (Juan: "velitas, criptomonedas volando… para que no parezca que es otra cosa"): detrás, velas verde agua y rojas con la línea del
  precio; alrededor vuelan Bitcoin, Ethereum, USDT y Solana (`cripto()` en `escenas.js`), y con tres de ellas hace malabares. Otra moneda = su símbolo en `SIMBOLOS` y su color en `CRIPTO`.
- La moneda de Bitunix y los muñequitos reaccionan al clic. Nada de tiburones aquí (pedido de Juan).

## El vinilo en La Guarida 3D

El cristal de las salas alterna tres vinilos: Bitunix, redes y Zoomex. El muñequito sale de `scripts/guarida3d/zoomex.js` (`zoomex.png`) y el vinilo de `vinilos.js`.
Dice "Mira sus campañas en Aliados" y no el nombre de ninguna, para que no se venza.
