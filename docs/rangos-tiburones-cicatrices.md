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
| cazador | Tiburón de Groenlandia | $50.000 |
| depredador | Gran Tiburón Blanco | $150.000 |
| alfa | Megalodón | $500.000 |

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
3. Animación "¡Tu tiburón creció!" al subir de rango (compara con lo último visto en ese
   navegador, localStorage; la 1ª vez solo guarda) + aviso abajo al ganar una cicatriz nueva.
   El dueño tiene un botón "Ver animación de evolución (prueba)" porque él siempre es Megalodón.
4. Tarjeta para compartir 1080x1350 con QR al registro de Bitunix (vipCode SKLL20).
5. La escalera de La Guarida usa los mismos tiburones dibujados.

## Fase 2 (pendiente): ilustraciones de los 5 tiburones
Hoy son dibujos de líneas (SVG, toman el color del tema) en `skcSharkSVG(idx)`. Para cambiarlos
por ilustraciones: una imagen por rango en `assets/img/rangos/<id>.webp` (fondo transparente,
tiburón de perfil mirando a la derecha, mismo encuadre en las 5) y que `skcSharkSVG` devuelva
`<img>`. Estilo sugerido: el de `docs/estilo-banners-atlantis-tiburones.md` (marcas teal+dorado),
cada especie con su rasgo (rayas del tigre, cabeza de martillo, Groenlandia rechoncho y
grisáceo, blanco con contrasombra, megalodón enorme con mandíbula abierta). Pedirle a Juan
aprobación de UNA antes de generar las 5.

## Fase 3 (ideas pendientes)
- Marco del avatar según el rango (visible en ranking y tienda).
- Más cicatrices con logros de la Bitácora (Primer Disparo, Racha Dorada…).
- Recordatorio por Telegram cuando la racha está por cortarse.
