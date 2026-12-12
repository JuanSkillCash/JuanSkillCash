# Rangos (tiburones), Racha y Cicatrices de Batalla — "Mi Progreso"

Pedido de Juan (dic-2026). Código: `assets/js/app/29d-core-06c-progreso.js` (core: está en
TODAS las páginas) + estilos al final de `assets/css/app.css` (prefijo `skc-`).

## Nombres (decididos por Juan)
- "Rango", "Racha", "Progreso" se quedan con esos nombres (que se entienda).
- "Insignias" → **Cicatrices de Batalla**.
- Rangos = el tiburón que crece (idea de Juan: un juego donde tu tiburón come y crece).
  Los IDs internos NO cambian (tabla `user_exchange_volume`, robot `update_bitunix_volume.py`):

| ID interno | Se muestra como | Volumen del mes |
|---|---|---|
| cria | Tiburón Tigre (chiquito) | 1ª operación |
| explorador | Tiburón Martillo | $10.000 |
| cazador | Tiburón Mako | $50.000 |
| depredador | Tiburón Toro | $150.000 |
| gran_blanco (nuevo, dic-2026) | Gran Tiburón Blanco | $300.000 |
| ballena (nuevo, dic-2026) | Tiburón Ballena | $400.000 |
| alfa | Megalodón | $500.000 |

Groenlandia se quitó (a Juan no le gustó cómo quedó la imagen). Los prompts de cada tiburón usan
la plantilla del Tigre (el que Juan aprobó); pedir "aura dorada"/"cicatrices"/"marcas más ricas"
cambió el estilo de la piel en el Megalodón y Juan lo rechazó.

## De dónde sale cada dato (nada inventado)
- Rango/progreso: `user_exchange_volume` (mes en curso; se reinicia el día 1). Dueño y
  `TESTER_BITUNIX_UIDS` = Megalodón.
- Racha: filas `daily_visit` del ledger `user_colmillos_events` + `streak_shield`.
- **Salvavidas**: si AYER falta y ANTEAYER está, ofrece tapar ayer por 150 Sharkoins
  (fila `streak_shield`, `period_key` = la fecha tapada, amount -150; el trigger de saldo
  de la base bloquea si no alcanza).
- Cicatrices (18 niveles en total): Fiel a la Manada (7/30/100 visitas), Racha Imparable
  (3/7/30), Cerebro de Tiburón (trivias 1/10/50), Cazador Arcade (minijuego 1/10/30),
  Coleccionista (compras 1/5/15, sin boletos de rifa) + 3 de un solo nivel: Identidad Propia
  (perfil), Radio de la Manada (Telegram), Aguas Profundas (Bitunix).

## Qué hay (Fase 1, hecha)
1. Tarjeta del menú con datos reales; tocarla abre la ventana "Mi Progreso".
2. Ventana: rango actual + barra + "¡Casi lo logras! Quedan N días del mes" (≥75%),
   escalera de 5 tiburones (tocar uno muestra su dato), calendario de racha de 5 semanas,
   salvavidas, vitrina de cicatrices con bronce/plata/oro y "cuánto falta".
3. Animación "¡Tu tiburón creció!" (sin video, todo CSS: el anterior entra nadando, destello + onda, el nuevo crece con rayos de luz y chispas doradas, "NIVEL X DE 7") al subir de rango (compara con lo último visto en ese
   navegador, localStorage; la 1ª vez solo guarda) + aviso abajo al ganar una cicatriz nueva.
   El dueño tiene un botón "Ver animación de evolución (prueba)" porque él siempre es Megalodón.
4. Tarjeta para compartir 1080x1350 con QR al registro de Bitunix (vipCode SKLL20).
5. La escalera de La Guarida usa los mismos tiburones dibujados.
6. "Tu Rango" (menú, Comunidad) también abre la ventana. Sin sesión se abre en modo vista previa: todo bloqueado + botón "Iniciar sesión" (va a /login).

## Fase 2 (pendiente): ilustraciones de los 5 tiburones
HECHO: las 7 ilustraciones (originales de Juan, sin fondo desde Canva, en `assets/img/rangos/originales/`) normalizadas a `assets/img/rangos/<id>.webp` (900x487, transparente, mirando a la derecha) y registradas en `SKC_RANK_IMG`. Los dibujos de líneas (`skcSharkLines`) quedan solo de respaldo. Recorte desde una imagen CON fondo: `scripts/recortar_tiburon_rango.py`.
una imagen por rango en `assets/img/rangos/<id>.webp` y que `skcSharkSVG` devuelva `<img>`.
Juan genera las imágenes; se aprueba primero UNA (el Tigre) antes de las otras 4.

Estilo: el de `docs/estilo-banners-atlantis-tiburones.md` ("Semi-realistic painterly
illustration", marcas teal + puntitos dorados), pero SOLO el tiburón sobre fondo liso oscuro
(sin arrecife ni barco), porque va encima de la ventana, la escalera y la tarjeta para compartir.
Idea de "crecer": las marcas brillantes aumentan de rango en rango (Tigre casi apagado,
Megalodón lleno de dorado). Todas con el mismo encuadre para que se vean como una colección.

Bloque común (va igual en las 5, reemplazando [ESPECIE]):
```
Semi-realistic painterly illustration of a single [ESPECIE], full body, side profile facing
right, slightly angled from above (three-quarter view), swimming horizontally, centered, the
whole shark visible from snout to tail tip and filling about 80% of the image width.
Thin tribal/circuit-like bioluminescent markings run along its back and flanks, tapering toward
the tail: fine teal lines with small individual golden-yellow dots scattered inside the pattern
(two tones, never one solid color). Dark eyes without shine. Soft deep blue-purple dusk rim
light from above. Isolated on a plain, flat, very dark navy blue background, nothing else:
no reef, no rocks, no shipwreck, no bubbles, no text, no logo, no watermark.
Landscape orientation, 3:2 aspect ratio.
```
[ESPECIE] por rango:
1. Tigre: `young juvenile tiger shark, small and slender, faint dark vertical tiger stripes on
   its back, short blunt snout, curious look; only a few faint markings`
2. Martillo: `great hammerhead shark, wide flat hammer-shaped head clearly visible with an eye
   at each tip, tall sickle-shaped dorsal fin; more markings than a juvenile`
3. Groenlandia: `ancient Greenland shark, thick heavy rounded body, small fins, short rounded
   snout, mottled grey-brown skin with old scars and a few tiny ice crystals, calm and wise;
   markings clearly visible`
4. Gran Blanco: `large adult great white shark, powerful torpedo body, pointed conical snout,
   sharp line between dark grey back and white belly, mouth slightly open showing rows of
   teeth; bright markings`
5. Megalodón: `colossal prehistoric megalodon, massive and bulky, jaws wide open with huge
   serrated teeth, battle scars on its snout; the most numerous and brightest markings, many
   golden dots and a faint golden aura around it — the ultimate apex predator`

Al recibirlas: recortar (quitar sello "Made with AI" si trae), pasar a .webp (quality=85),
guardar en `assets/img/rangos/`, y verificar con Playwright la ventana, la escalera, la
animación y la tarjeta para compartir en 1400px y 390px.

## Fase 3 (hecha, dic-2026)
- **Marco de la foto según el rango** (`skcApplyRankFrame`, CSS `[data-skc-rank]`): borde + anillo
  exterior en la foto del menú (`#sbIdentityAvatar`) y el botón de cuenta (`#accountMiniBtn`).
  Gris (Tigre) → teal → azul → morado → plata → celeste → dorado doble (Megalodón). Hecho con
  código, sin imágenes. Se quita al cerrar sesión.
  PENDIENTE: mostrar el marco de OTROS usuarios (ranking) necesita una función SQL nueva,
  porque `user_exchange_volume` solo deja leer la fila propia.
- **Cicatrices de la Bitácora** (`trade_journal_trades`, solo operaciones cerradas):
  Primer Disparo (1/25/100 registradas) y Mano Ganadora (1/10/50 con pnl > 0). Total: 24 niveles.
- **Recordatorio de racha por Telegram**: `scripts/streak_reminder_telegram.py` +
  `.github/workflows/streak-reminder-telegram.yml` (diario 21:17 UTC = 4:17 p.m. Colombia).
  Racha ≥3 que se corta hoy → aviso; racha ≥3 cortada ayer → "hoy puedes usar el salvavidas".
  Solo a quien tiene Telegram vinculado.

## Ideas para después
- Marco visible en el ranking de otros usuarios. La clasificación ya muestra la foto de cada tiburón.

## Hecho en dic-2026 (después de la clasificación)
- **Cicatriz "Tiburón Veterano"**: niveles 3, 6 y 12 meses con tiburón (no hace falta que sean
  seguidos). Sale de `user_exchange_volume_history`. La política para que cada persona lea SU
  historial y la suma en la clasificación están en `scripts/sql/create_rank_leaderboard.sql`.
  Ahora hay 27 cicatrices (luego 45, ver abajo).
- **6 cicatrices de largo plazo** (Juan: "que duren muchos meses o hasta un año"), 3 niveles c/u:
  Leyenda del Arrecife (150/250/365 días de visita), Racha de Hierro (mejor racha 60/120/365),
  Mes Perfecto (1/3/6 meses completos, salvavidas cuentan), Raíces Profundas (3/6/12 meses desde
  que creó la cuenta), Dominio del Océano (1/3/6 meses siendo Gran Blanco o más), Oráculo de la
  Manada (100/180/365 trivias). Total 45. Las reglas están en `SKC_SCARS` Y en
  `scripts/sql/create_rank_leaderboard.sql` (hay que correrlo de nuevo en Supabase).
- **Nivel DIAMANTE** (Juan: "para las más difíciles, tipo rubí o diamante"): 4º nivel en las 14
  cicatrices de varios niveles, más o menos el doble de Oro (ej. 200 días de visita, 60 días de racha,
  2 años de Leyenda). Medalla de cristal celeste con destello (`.tier-4`). Total 59.
- **Cicatrices como medallas** de metal hechas con CSS (`.skc-medal`: aro bronce/plata/oro, dientes,
  arañazos = niveles ganados) + barra de progreso. **Filtros**: Todas (por defecto) / Conseguidas /
  Me faltan / Bronce / Plata / Oro; en un metal, cada cicatriz se ve en ESE metal: brillante si ya
  lo tiene, oscura si falta (`skcScarsHTML` en `assets/js/progreso.js`).
- **Mazo de cartas** (al tocar Compartir): todas las cartas en un mazo, atrás/adelante (flechas,
  deslizar, teclado) con animación. Regla de Juan: solo las cartas VIGENTES este mes (su tiburón del
  mes y los de abajo) se ven y se pueden descargar/compartir; las demás bocabajo con candado aunque
  las haya tenido antes. Cada carta lleva el sello "TEMPORADA · <MES AÑO>". Ver `skcOpenShareCard`.
  La carta: fondo de ciudad oscurecido, marco holo, logo SKILLCASH Tools, SIN mascota, SIN recuadro
  alrededor del tiburón y SIN foco circular que siga el mouse (Juan no los quiso).
- **"Mi tiburón" + escalera en una sola placa**: tocar un tiburón de la fila cambia el tiburón grande
  (`skcHeroShow`); ya no hay una vista previa aparte abajo.
- **Aviso de BAJADA por Telegram**: el día 1, si el tiburón bajó, el robot dice cuánto operar
  ese mes para recuperarlo (`demotion_text` en `update_bitunix_volume.py`).
- **La Guarida**:
  - La escala de tiburones va dentro de una placa "Vidrio Doble" (`.skc-plate`), con tiburones
    grandes que crecen de nivel en nivel y sin la burbuja oscura. En celular van en 2 filas.
  - Tiene el botón "Ver Tu Rango →".
  - La caja "✅ Bitunix conectado…" solo aparece si falta algo por hacer (conectar, en revisión,
    rechazado). Juan pidió quitarla cuando ya está conectado.

## Clasificación mundial y diseño de la página (dic-2026)

- **Diseño**: la página `/herramientas/progreso` usa la identidad del sitio. El encabezado va en una
  `.cat-hero-plate` con 10 remaches, como las demás categorías, y cada bloque va en una placa
  "Vidrio Doble" (`.skc-plate`). `.skc-plate` comparte las reglas de `.tool-detail-card` en `app.css`:
  4 remaches y las cajitas de adentro en `--glass-2`. Lo nuevo debe seguir esta misma identidad.
- **Clasificación mundial** (Juan pidió rango, cicatrices y racha, NUNCA el volumen):
  **Solo usuarios reales**: el SQL deja FUERA al dueño (Juan) y al probador (Jeison Velandia) por
  su user_id (mismos de `WIP_UNLOCKED_USER_IDS`). Un probador nuevo hay que sumarlo también en el SQL.
  Por eso a Juan el cuadro "Puesto en la manada" le muestra "—".
  - Viene de la función `get_rank_leaderboard()` en `scripts/sql/create_rank_leaderboard.sql`, que
    se corre una vez en el SQL editor de Supabase.
  - Devuelve el top 50 más la fila de quien la mira.
  - El orden es tiburón del mes > cicatrices > mejor racha.
  - Si se cambian los niveles de `SKC_SCARS`, hay que cambiarlos también en ese SQL.
  - Mientras la función no exista, la página muestra "se abre muy pronto". El visitante la ve bloqueada.

## Rango "mes vencido" (decisión de Juan, dic-2026)

- **El volumen NUNCA se acumula.** Cada mes empieza en cero y solo cuenta lo operado en ese mes.
- **Lo que operas en un mes es tu tiburón durante TODO el mes siguiente.** Por ejemplo, diciembre
  Mako → enero Mako. Nadie pierde sus herramientas el día 1, pero para mantener el tiburón hay que
  volver a operar cada mes: un mes de volumen vale un mes de tiburón, sin meses regalados.
- **Mes de bienvenida.** El primer mes que el robot ve a alguien, su tiburón sube EN VIVO mientras
  opera. Es el único "regalo": desde el mes siguiente se aplica mes vencido.
- **Columnas de `user_exchange_volume`** (`scripts/sql/rank_mes_vencido.sql`):
  - `current_rank` = el tiburón que se TIENE este mes (el que desbloquea cosas; lo leen el menú, La
    Guarida, la clasificación y el admin).
  - `live_rank` = lo que da lo operado este mes (el del mes que viene).
  - `rank_source` = `bienvenida` | `mes_anterior`.
- **El robot** (`update_bitunix_volume.py`) pide a Bitunix el mes en curso Y el mes anterior
  completo. Las funciones puras son `rank_source_for` y `active_rank`.
- **Si las columnas no existen**, el robot guarda sin ellas y la página usa la regla vieja.
- **La página** mide la barra contra el tiburón del mes que viene: primero "para seguir siendo X en
  <mes>" y, si ya lo mantiene, "para ser Y en <mes>".
- **La animación de evolución** se ve una vez por cada subida, también el día 1. La llave de
  localStorage ya no lleva el mes.
- **Telegram** avisa: "por lo que operaste el mes pasado, este mes eres X".

## Qué desbloquea cada tiburón (aprobado por Juan, dic-2026)

**Nombres de las 8 herramientas de La Guarida (Juan, dic-2026, definitivos por ahora):** 1 Gráfico Pro
(Juan pidió conservarlo), 2 Olfato del Cazador (mapa del RSI de todo el mercado, BETA dic-2026: `herramientas/olfato.html`), 3 Bitácora del Cazador (diario de
operaciones, nombre elegido por Juan), 4 Brújula del Océano (tendencia multitemporal), 5 Barreras de
Coral (soportes/resistencias dinámicos), 6 Laboratorio Submarino (backtesting), 7 Ojo del Depredador
(súper indicador), 8 Mordida Final (indicador máximo + operar en un clic; Juan pidió conservar este nombre). Juan quiere temática
de tiburón/océano pero con palabras que combinen bien; NO usar los nombres de Melapela/MLP
(Radar, La Cubierta, Mapa BTC, Sniper, Tendencial, Tactical). Viven solo en index.html.

| Tiburón | Volumen del mes anterior | Desbloquea |
|---|---|---|
| Tigre | 1ª operación | Gráfico Pro + Radar de Señales |
| Martillo | $10.000 | Bitácora |
| Mako | $50.000 | Mapa Tendencial |
| Toro | $150.000 | Indicador Tendencial (1er indicador propio) |
| Gran Blanco | $300.000 | Probador sin código (backtest de ideas propias) |
| Ballena | $400.000 | Súper indicador (varias confirmaciones, con entradas/stop/objetivos) |
| Megalodón | $500.000 | Súper indicador máximo + botón de ejecución en Bitunix |

- **Gratis para todos**:
  - Sala de Resultados (el acierto real de nuestros indicadores).
  - Días gratis del 1 al 3 de cada mes (Gráfico Pro, Radar, Bitácora y Mapa Tendencial) para
    quien inicie sesión. Lo propuse yo; falta que Juan dé el sí final.
- **Radar**: Juan tiene dudas de si el de MLP era de sobrecompra/sobreventa. Se define sobre la
  marcha. Ver `docs/referencia-competencia-mlp.md` (sección 3.1).
- **Orden de construcción**:
  1. Gráfico Pro.
  2. Laboratorio de backtesting (privado).
  3. Indicador y Mapa Tendencial.
  4. Radar.
  5. Sala de Resultados.
  6. Probador, súper indicadores y botón de ejecución.
- **Ningún indicador ni señal sale sin pasar por el laboratorio.**
- **Investigación del Gráfico Pro**: prompt en `docs/prompt-investigacion-grafico-pro.md`.
