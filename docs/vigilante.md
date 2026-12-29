# El vigilante ("el chismoso")

Pedido de Juan (22-dic-2026): que le avise de inmediato, por Telegram y solo a él, de cualquier cosa que falle en la página.
Son cuatro partes que se cubren entre ellas. Todas callan si todo va bien, avisan una vez al empezar la falla, recuerdan si sigue
y avisan cuando se arregla.

| Parte | Dónde corre | Cada cuánto | Qué mira |
|---|---|---|---|
| **Vigía** | Cloudflare (`skillcash-vigia`; código en el repositorio privado, `workers/vigia`) | cada minuto | que la página abra completa, base de datos, inicio de sesión, cada servidor nuestro (los de La Guarida incluidos), archivos dañados, robots parados y las fuentes de precios que sí le contestan |
| **La propia página** | `assets/js/chismoso.js`, en todas las páginas | mientras alguien la usa | errores del código, archivos que no cargan, servidores con error, fuentes caídas, gráficos pegados. Se lo cuenta al Vigía |
| **Navegador robot** | GitHub, `vigila-pagina.yml` → `scripts/vigila_pagina.js` | cada 30 min las principales y una sexta parte del resto (todo el sitio cada 3 h), y TODO después de cada publicación | abre las páginas en computador y celular: que abran, errores, gráficos vacíos o "cargando", imágenes rotas, algo que se sale de la pantalla, lentitud, y que lo publicado haya salido |
| **Robots y datos** | GitHub, `vigila-robots.yml` → `scripts/vigila_robots.py` | cada hora | última fecha de cada dato, robots con dos fallas seguidas, exchanges de los radares uno por uno, el dato "Actual" del calendario, que el Vigía siga despierto y que el dominio no se venza |

Quién vigila a quién: el Vigía avisa si los robots de GitHub se paran; los robots avisan si el Vigía se duerme.

## Arreglos automáticos (24-dic-2026, pedido de Juan)

Cuando hay una falla confirmada, el Vigía abre una sesión de Claude ("Arreglar fallas de SkillCash", en las tareas programadas de Claude), que
la arregla, la publica y le escribe a Juan por Telegram qué falló y cómo quedó. El mensaje de la falla dice si Claude ya entró; si dice
"cópiale este mensaje a Claude", no entró (sin conectar o tope del día).

Reglas de Juan:

- Un arreglo normal no se pregunta nunca: se arregla, se publica en main si pasa las pruebas, y se avisa.
- Lo extremo (apagar algo, cambiar cómo se ve o lo que dice la página, cambiar de fuente, algo grande y riesgoso): en horario laboral de Colombia
  se le pregunta por Telegram; después de las 4:30 p. m., fines de semana y festivos se hace lo más seguro que se pueda devolver y se le cuenta.
  La hora la dice `scripts/horario_juan.py`.
- A cualquier hora espera su sí: datos de los usuarios, cuentas, claves, permisos, dinero, escribirles a los usuarios y textos legales.

Piezas: `despierta_claude()` en `scripts/vigila_robots.py` y el Vigía (privado) lo despiertan; `avisa-juan.yml` + `scripts/avisa_juan.py` le escriben a
Juan (solo a él; nada privado, se lanza desde un repositorio público). Las instrucciones de esa sesión viven en la tarea. La clave está en el secreto
`CLAUDE_DESPIERTA_TOKEN`; si se cambia, correr "Configurar avisos de Telegram" con destino = claude.
Para comprobar que Claude sí entra: correr "Vigilar los robots" con la casilla Simulacro (gasta una sesión; no toca nada).

## Reglas para no llenar el chat

- Nada se avisa a la primera: el Vigía confirma dos veces más (12 y 25 s) y el navegador robot vuelve a abrir la página dos veces.
- Una fuente de afuera (un exchange) tiene que fallar en dos rondas seguidas; si no le contesta a Cloudflare o a GitHub por estar
  bloqueado (403, 429, 451), no se opina: de eso avisan los visitantes.
- Un error de NUESTRO código avisa con el primer visitante. Una fuente o un archivo que no carga, con dos personas distintas.
- Máximo 12 mensajes por hora del Vigía. Todo lo de una ronda va en un solo mensaje.
- Recordatorios: lo grave (página, cuentas, robots) cada 2 h; lo demás, cada día o cada 3 días.

## Al agregar cosas nuevas

- **Página nueva**: si sale de `scripts/pages.json` o es un `herramientas/*.html`, el navegador robot la encuentra sola. Si es hecha a
  mano, ponerle de PRIMER script `/assets/js/chismoso.js?v=...` y `https://skillcash-vigia.juanchodigital86.workers.dev` en `connect-src`.
- **Indicador nuevo**: sus avisos de error y de carga deben terminar en `Error` y `Loading` y estar dentro de `.indic-panel` (como los
  demás); así lo ven el navegador robot y la página.
- **Robot o dato nuevo**: a `ROBOTS` / `DATOS` de `scripts/vigila_robots.py`.
- **Servidor nuevo**: a `REVISIONES` en `workers/vigia/reglas.js` (privado). El de Gráfico Pro (`skillcash-grafico`) ya está: su `/ping` dice si vigila las alertas,
  si tiene el bot y si algún exchange dejó de dar precios.
- **Algo que ya se sabe que falla y no tiene arreglo**: a `EXCHANGES_CONOCIDOS` (robots) o `NO_ATIENDEN_AQUI` (navegador robot), con el porqué.

## Privacidad

Los avisos de la página llevan solo: qué falló, en qué página, qué navegador y un número al azar que cambia cada día (para saber si le
pasó a una persona o a varias). Nunca la cuenta, el correo, montos ni direcciones con parámetros. Está dicho en la Política de Privacidad.

## Probar

- `python3 scripts/test_vigila_robots.py` (sin internet).
- "No ha vuelto a correr" con la última corrida en verde: la búsqueda filtrada de GitHub a veces contesta con una lista vieja (24-dic-2026, Miedo y
  Codicia, que corría cada hora). `lee_robots` y `reloj_parado` ya lo confirman con la lista completa antes de avisar.
- "X no se deja leer" no siempre es un bloqueo: también sale si el exchange cambió su formato o si llegó vacío (0 avisos). Mirar el registro de la corrida del radar.
- `node scripts/vigila_pagina.js --solo indicadores/vix-indice-del-miedo` (con `ESPEJO=http://localhost:8765` para la copia local).
- En GitHub: "Vigilar la página" con *callado* mira sin avisar; "Vigilar los robots" con *prueba* manda siempre un mensaje.
- Los navegadores automáticos no reportan. Para probar `chismoso.js` con uno: `localStorage['skc-chismoso-prueba'] = '1'`.
