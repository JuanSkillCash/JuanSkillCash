# Barreras de Coral (herramienta 5 de La Guarida), dic-2026

Indicador de **zonas por grupos de mechas** con señales, stop/objetivos y un **Laboratorio** que mide en qué
activo y temporalidad funciona mejor. Juan lo pidió a partir de un indicador de TradingView de código cerrado:
se reconstruyó **desde cero** por su comportamiento (captura del gráfico + capturas de todos los ajustes).
**No se nombra en ningún lado de dónde salió** (regla de Gráfico Pro). Nombre visible: "Barreras de Coral".

## Dónde está

| Qué | Archivo |
|---|---|
| Página (hecha a mano, NO la genera `build_pages.py`) | `herramientas/barreras-de-coral.html` |
| Cálculo puro (zonas, señales, operaciones, estadísticas). Sirve en navegador y en Node | `assets/js/barreras-coral/motor.js` (`window.BCMotor`) |
| Página: gráfico, dibujo, ajustes, panel, Laboratorio | `assets/js/barreras-coral/app.js` (`window.BC` para depurar) |
| Estilos | `assets/css/barreras-coral.css` |
| Pruebas (15 del motor + 18 de la página con datos simulados) | `scripts/test_barreras_coral.js` |
| Tarjeta en La Guarida | `index.html` (`data-open-barreras`) + listener en `assets/js/app/01-core-01-base.js` |

- Velas: la capa de datos de Gráfico Pro (`assets/js/grafico-pro/datos.js` + `mercados.js`), sin tocarla.
  - **Bitcoin / Ethereum**: Binance spot (`BINANCE:BTCUSDT`, como en la captura de Juan). Si Binance no responde
    (EE. UU., bloqueos), se usa Hyperliquid (`HL:BTCUSDC.P`) y el pie del gráfico lo dice.
  - **Oro**: `HLX:GOLD.P`, perpetuo de Hyperliquid (trade.xyz) que sigue al oro, 24/7. Solo da las últimas 5000
    velas y existe desde nov-2025: en 1D hay pocas velas (el Laboratorio lo marca como "muestra chica").
- **Siempre 5000 velas** por activo y temporalidad, para que el Laboratorio compare muestras del mismo tamaño.
- Temporalidades: 5m, 15m, 30m, 1H, 2H, 4H, 12H, 1D.
- Al cambiar un `.js`/`.css` de la página, actualizar su `?v=` (sha1, 8 caracteres) en el HTML, igual que en
  `grafico-pro.html`. Hosts nuevos → CSP del HTML.
- **Candado**: igual que La Guarida. La tarjeta usa `guaridaToolAllowed()`; la página además lee la sesión
  guardada del sitio y solo deja entrar a la lista `UNLOCKED` de `app.js`, **que debe ser igual a
  `WIP_UNLOCKED_USER_IDS`** de `01-core-01-base.js`. No está en `pages.json` ni en el sitemap (noindex).

## Cómo calcula (motor.js)

Valores por defecto = exactamente los de la captura de Juan (`DEFAULTS`).

1. **Zona**: al menos `minWicks` (3) mechas al mismo nivel en las últimas `lookback` (60) velas. Mismo nivel =
   todas las puntas dentro de `tol` (0,25) × ATR. Una mecha cuenta si mide ≥ `minWickPct` (15 %) de su vela, y
   dos toques cuentan por separado solo si entre uno y otro el precio se alejó ≥ `moveAway` (0,35) × ATR. Si el
   precio pasó claramente más allá del nivel, los toques anteriores no cuentan.
   - Caja: del **promedio de las puntas** al **promedio de donde nacen las mechas** (borde del cuerpo), con alto
     entre ½ y 2 × la tolerancia. Se ajustó comparando con las zonas de la captura (BTC 2h, 3-12 dic-2026).
2. **Confirmación**: en ≤ `confirmBars` (12) velas tiene que salir una vela a favor con cuerpo ≥ `depBody` (0,3)
   × ATR que cierre fuera de la zona y a ≤ `depMax` (1,5) × ATR. Si cierra al otro lado antes, o la salida llega
   demasiado lejos, la zona se descarta. La caja empieza en esa vela.
3. **Señales** (solo velas cerradas, no repinta):
   - Reacción: la vela que confirma la zona.
   - Rebote: tras alejarse (≥ `moveAway` × ATR), el precio vuelve, toca la zona y cierra afuera a favor (aunque la
     mecha la atraviese: el stop va detrás de esa mecha).
   - Barrida y recuperación: CIERRA al otro lado y vuelve a cerrar adentro en ≤ `sweepBars` (3) velas.
   - Ruptura (apagada por defecto): vela que cierra ≥ `brkPush` (0,5) × ATR más allá con cuerpo ≥ `brkBody` (50 %).
   - Ruptura y continuación: una zona rota **cambia de papel** ("Demanda 3x → resistencia", caja punteada); al
     volver a probarla desde el otro lado y rechazarla. Si se rompe otra vez, termina.
   - Límites: `maxSigPerZone` (3) rebotes/continuaciones por zona, `minBarsBetween` (3) velas entre señales de
     una zona, filtro EMA opcional, `maxZones` (8) zonas vivas por lado (se termina la más vieja), `expiry`.
4. **Operación**: entrada = cierre; stop = detrás de la zona (o de la mecha) + `stopBuf` (0,1) × ATR; TP1/TP2 =
   `tp1R`/`tp2R` (1 y 2) × riesgo. Stop > `maxStop` (3) × ATR → no hay señal. Si en una vela se tocan stop y
   objetivo, **cuenta el stop**. Opcional: stop a la entrada tras TP1.
5. **Panel**: TP1 alcanzado, TP2 alcanzado, stop antes/después de TP1, acierto TP1 = TP1 / (TP1 + stop antes),
   acierto TP2 = TP2 / cerradas. Comprobado con los números de la captura de Juan (262 = 179 + 83; 47,5 % y
   32,4 %). Las abiertas no cuentan. Se agregó la fila "Al azar" (ver abajo).

## Lo más importante para leer los resultados

Con TP1 = 1R y TP2 = 2R, **entrar al azar da ~50 % y ~33 %** (probabilidad de tocar +R antes que −1R en un paseo
al azar = 1 / (1 + R)). El panel de la captura de Juan (BTC 2h) daba 47,5 % / 32,4 %, y nuestra versión da
~47,7 % / 31,9 % con BTC 2h real: **en BTC 2h, con los ajustes por defecto, el indicador no muestra ventaja**.
Por eso el Laboratorio mide el resultado medio en **R por operación** (todo en TP1, mitad y mitad, todo en TP2),
desglosado por tipo de señal y por compras/ventas, y lo compara con el azar. Sin comisiones.

## Laboratorio

- "Probar todo": 3 activos × 8 temporalidades = 24 pruebas (las velas quedan en memoria; cambiar un ajuste
  recalcula al instante). Guarda el último resultado en `localStorage` (`skc-bc-lab-v1`).
- "La mejor": mayor R medio con **≥ 100 operaciones cerradas** (las de menos salen atenuadas). Con 30 ganaba
  "Oro 12H" con 51 operaciones: suerte (el error típico con ~50 operaciones es ±0,2 R).
- Clic en una casilla: detalle por tipo de señal y "Ver en el gráfico".
- Ajustes en `skc-bc-ajustes-v1`; activo/temporalidad/pestaña en `skc-bc-estado-v1`.

## Pruebas

```bash
python3 -m http.server 8765
```

```bash
BASE=http://localhost:8765 node scripts/test_barreras_coral.js
```

Sin `BASE` corre solo las del motor. Las de la página simulan Binance y Hyperliquid (no necesitan internet) y
dejan capturas en `/tmp/bc-*.png`.

## Primera corrida con datos reales (12-dic-2026, ajustes por defecto, BTC/ETH desde Hyperliquid)

Las 24 combinaciones quedaron entre −0,08 R y +0,04 R por operación cerrando en TP1 (acierto TP1 46-52 %):
**sin ventaja clara**. Lo "mejor": BTC 5m (+0,03 R en TP1) y ETH 1H/2H cerrando en TP2 (~+0,09 R).
Siguiente paso: que Juan pruebe en el Laboratorio apagar tipos de señal, cambiar TP y el filtro EMA.

## Pendiente / ideas

- Que Juan use el Laboratorio y decida activo + temporalidad + qué señales dejar. Luego se puede llevar como
  indicador a Gráfico Pro y, cuando La Guarida abra, a quien tenga el Tiburón Toro.
- Si se quieren más de 5000 velas (más historia en BTC/ETH), subir `HIST` en `app.js` (el oro seguirá en 5000).
