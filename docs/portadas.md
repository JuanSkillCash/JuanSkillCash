# Portadas de The Economist

Hasta el 24-dic-2026 se llamaba "Mensajes Ocultos". Juan quería ponerle solo "The Economist", pero es una marca registrada y parecería que la herramienta es de ellos: por eso
lleva "Portadas de" y abajo sigue el aviso de que SkillCash no tiene relación con la revista (`.pt-pie`). No quitar ninguna de las dos cosas. En el menú lateral dice "Portadas The Economist" porque con el "de" no cabe.

Pedido de Juan (23-dic-2026): analizar la portada semanal y la anual con teoría de conspiración, pista por pista, de forma dinámica. Vive en
Comunidad (menú lateral), página `/herramientas/portadas`. Es pública.

| Qué | Dónde |
|---|---|
| Abrir la página y bajar lo pesado | `assets/js/app/29f-portadas.js` |
| Portada interactiva, recorrido, hilo rojo, veredicto | `assets/js/portadas.js` + `assets/css/portadas.css` (bajo demanda; sus `?v=` los pone `build_pages.py`, lista `LAZY`) |
| Pestaña "Bitcoin y las portadas" | `assets/js/portadas-btc.js` + `assets/portadas/btc-semanal.json` (`scripts/btc_semanal.py`) |
| Lista de portadas (de aquí salen el estante y la fila de portadas) | `assets/portadas/indice.json` |
| Enlace al archivo oficial de la revista (arriba del estante) | `ARCHIVO` en `assets/js/portadas.js` |
| Textos y zonas de cada portada | `assets/portadas/<fecha>/datos.json` + `portada.webp` |

## Sumar una portada

1. Juan manda la imagen. Comprobar que es la real (circulan portadas falsas hechas con IA) y buscar de qué trata la edición.
   Una portada "mejorada" con ChatGPT u otra IA NO sirve sin compararla letra por letra con la original: vuelve a dibujar todo y cambia datos. A la de 1988 le puso «2013» en la moneda (es 2018), «agosto de 2010» en la fecha, «Phoenek» y números de página inventados.
   Es mejor la original aunque sea pequeña o borrosa. Si no se lee, sirve una restaurada SOLO si pasa esa comparación, y la página tiene que decir que está restaurada. Al pedirla, darle a la IA los textos exactos deletreados.
2. Carpeta `assets/portadas/AAAA-MM-DD/` (primer día de la edición; ese id es la fecha y ordena la lista, la más nueva primero).
   `portada.webp` al doble del tamaño original, calidad 80. Luego `python3 scripts/mini_portadas.py`, que hace la `mini.webp`.
   La anual ("The World Ahead") no es de ningún mes: su id es `AAAA-anual`, con el año del que habla.
3. `datos.json`, copiando la forma de una existente. `zona` = `[centro x, centro y, radio x, radio y]` como fracción de la imagen (0 a 1).
   Opcionales: `punto` (dónde va el botón si el centro tapa letras), `recorte` = `[x, y, radio]` (la miniatura), `mercado` (Ojo de trader),
   `clave` (las del recorrido; el orden de la lista es el del recorrido).
   `redes` = caja "Lo que dicen en internet", y para la portada entera `internet` = lista de `[título, estado, texto]` ("Teoría", "Falso" en rojo, o algo corto como "Ya no", "No pasó", "Otra portada").
4. Sumarla a `indice.json` (si es especial, con `"tipo"`: `anual`, `navidad` o `cripto`; un tipo nuevo se agrega en `ESPECIAL` de `portadas.js`). No hay que tocar código ni correr `build_pages.py`.
5. Probar en 1400 y 390 px, abriendo cada pista: que el círculo encierre lo que dice el texto. Mirar cada objeto AMPLIADO antes de ponerle nombre: una "bota" de la primera portada era un celular viejo de tapita y lo notó Juan.

## El estante (23-dic-2026, pedido de Juan: "filtros, pero no las píldoras de siempre")

Arriba de la portada: un montón de revistas por mes y uno por cada edición especial (Todas, Anual, Navidad y Cripto; Juan pidió quitar Verano: esas van solo en su mes). El montón abierto se levanta y se
abre en abanico; debajo salen sus portadas. Se arma solo desde `indice.json`. Tocar un montón NO cambia la portada que se está leyendo.
**Cripto (24-dic-2026, pedido de Juan)** es para portadas cuyo dibujo o título principal es de criptomonedas, no para las que solo las nombran en la lista de artículos. La primera es la del
18-sep-2021 (Alicia y el conejo), la que hizo que Juan empezara a mirar la revista. También están 9-ene-1988 (el fénix), 31-oct-2015 (la cadena y el planeta), 8-may-2021 («Govcoins», la moneda con el ojo),
19-nov-2022 (los meteoritos, tras la caída de FTX) y 17-may-2025 (el pantano). Todas van
**a fondo como las de Navidad** (más de 20 pistas, hilos, `internet` y `otra_cara`).
**Una portada especial sale en su montón y TAMBIÉN en el de su mes**, para que no parezca que falta (vale igual para las cripto que vengan). Las viejas, de meses que no tenemos,
van solo en su montón: Juan no quiere un mes con una sola portada de 2021, 2022 o 2025. Ya lo hace solo `mesDe()` en `portadas.js`.
La del 9-ene-1988 (el fénix, «Get ready for a world currency», la moneda dice 2018) está con una imagen RESTAURADA con ChatGPT que mandó Juan (25-dic-2026), hecha a partir de la foto original (380×526) y comparada letra por letra con ella; se le quitaron los números de página y las letras diminutas del recuadro rojo, que no se leían, y `otra_cara` lo dice. El archivo oficial empieza en 1997. **No relacionarla con XRP,
Stellar ni la ISO 20022** (pedido expreso de Juan, 24-dic-2026: "nada de esa porquería"), ni como teoría ni en la caja "Lo que dicen en internet". Si llega otra versión, comparar
cada letra con la original y revisar los puntos: la restaurada quedó cerca de un 2 % más arriba y hubo que mover todas las zonas. Menos directas: feb-2007 («The end of the cash era») y la anual 2022. Ojo: la de oct-2022 «Regime change» con el símbolo del Bitcoin no se pudo confirmar; revisar el archivo oficial antes de sumarla. No volver a poner píldoras.
La tarjeta de una Navidad dice "Navidad · Vale por dos semanas" (pedido de Juan): es edición doble y por eso diciembre tiene una portada menos; no falta ninguna.

## Pestaña "Bitcoin y las portadas" (25-dic-2026, pedido de Juan)

Arriba de la página hay dos pestañas: **Portadas** (lo de siempre) y **Bitcoin y las portadas** (dirección `/herramientas/portadas#bitcoin`): UN solo gráfico semanal de Bitcoin con todas las
portadas de cripto juntas, cada una en miniatura con una flecha a la semana en que salió, y debajo una tabla con lo que hizo el precio 1, 3, 6 y 12 meses después. Juan pidió que NO fuera una sección
dentro de cada portada. Tocar una portada (en el gráfico, en la tabla o con las flechas) la acerca y sombrea el año siguiente; "Ver su análisis" lleva a la otra pestaña.
- Código: `assets/js/portadas-btc.js` (se baja solo al abrir la pestaña, con la librería de gráficos) y las pestañas en `portadas.js`.
- **Una portada nueva con `"tipo":"cripto"` aparece sola**, con sus números: no hay que tocar nada. La de 1988 sale en la tabla con "Bitcoin no existía".
- Precio: `assets/portadas/btc-semanal.json` trae las semanas YA cerradas (desde enero de 2015; no cambian, por eso no hay robot) y la página pide en vivo lo que falta hasta hoy: Binance y, si no contesta, Coin
  Metrics; si ninguna responde, lo dice y muestra hasta dónde llega. Solo si se suma una portada anterior a 2015: cambiar `INICIO` en `scripts/btc_semanal.py` y correrlo.
- Todo se cuenta desde el CIERRE de la semana en que salió (lunes a domingo): 4, 13, 26 y 52 semanas después. Antes del 14-ago-2017 Binance no existía: esas velas salen del cierre diario (mechas más cortas) y la página lo dice.
- Es para pensar, no una señal: con tan pocas portadas no se saca una regla, y así debe quedar escrito.
- Trampa: la escala de precios se ensancha después de acomodar el gráfico y le quita semanas al borde derecho; por eso `acomoda()` escucha `subscribeSizeChange`.

## Reglas de los textos

- **Llamar las cosas por lo que son** (24-dic-2026): la portada del pantano decía "monedas de oro" y Juan lo corrigió: lo que flota son CRIPTOMONEDAS (Bitcoin y Ethereum). El color no es el
  objeto. En una portada con monedas: enderezar y girar cada una (vienen en perspectiva), decir cuál es, en qué posición quedó (de cabeza, acostada, hundida) y, si no se reconoce, decirlo.
- Tres capas SIEMPRE separadas: lo que se ve (solo hechos), la explicación oficial y la teoría. `fuente`: `titular` = lo dice la portada;
  `revista` = lo contó la propia revista por fuera de la portada (una entrevista, su cuenta de X); `probable` = hay un artículo de esa edición que encaja; `sin` = no se encontró (y se dice así, no se inventa).
- **Fuentes que no se enlazan**: páginas que terminan culpando a los judíos ("los Rothschild") o a otra religión. La teoría se puede contar ("una autora de Nueva Zelanda dice…"), sin enlace, y la caja "¿Es de los Rothschild?" aclara de quién es la revista de verdad.
- **Navidad también va a fondo** (23-dic-2026, pedido de Juan): las 8 llevan `redes` / `internet` cuando en internet se habló de ellas. De 2019, 2021 y 2023 no se encontraron teorías: se dice en `otra_cara`, no se inventan.
- **La anual va a fondo** (23-dic-2026, pedido de Juan): además de las tres capas lleva las teorías que ya circulan en internet, de TODA la portada y no solo de los personajes.
  Van en su propia caja, diciendo quién las cuenta y con enlace en `fuentes`; si una es falsa, se dice. Los nombres de los líderes los puso la gente, no la revista. Si no se encontró a nadie que hablara de un dibujo, se dice así.
- La teoría va en condicional o como pregunta cuando habla de personas o empresas reales: nunca acusar de un delito ni inventar un hecho.
- **Sin predicciones** (23-dic-2026, pedido de Juan): había una sección "¿Se va a cumplir?" con pronósticos escritos por nosotros y no le gustó, porque no
  salen de ninguna revista. Se quitó de todas las portadas; no volver a ponerla.
- Los datos (cifras, fechas) llevan su fuente en `fuentes`. No enlazar sitios que regalan la revista.
- El crédito a la revista y "no son hechos comprobados ni consejos de inversión" (pie de la página) no se quitan.
- El rojo aquí significa "pista" (círculo e hilo). El voto de cada quien se guarda solo en su navegador (`skc-portada-<fecha>`).

## Comentarios (23-dic-2026, pedido de Juan)

Tabla `portada_comentarios` (`scripts/sql/create_portada_comentarios.sql`; Juan la corre una vez en Supabase). Mientras no exista, la página no
muestra nada de comentarios. Se comenta una pista (dentro de su panel) o la portada (abajo, "Lo que dice la gente"); el número azul en cada recorte
es cuántos tiene. Leer es libre, escribir pide cuenta. La página lee con `portada_comentarios_lista()`, que nunca dice de qué cuenta es cada uno.
Las reglas las pone la base, no la página: sin enlaces, uno cada 15 s y 30 al día. Con insultos, odio,
teléfonos o "escríbeme a mi grupo" queda oculto "en revisión" (listas de palabras en el SQL). Se probó el filtro de IA del Worker de noticias
(`?action=moderate`) y NO sirve para esto: acertó 5 de 10, dejó pasar insultos racistas y escondía comentarios normales. El dueño ve los ocultos con borde punteado y puede mostrar, ocultar o borrar.
Los comentarios se guardan por `id` de pista: si se cambia el `id` de una pista ya publicada, los suyos pierden la etiqueta.
