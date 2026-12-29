# Gráfico Pro: equivalencia de indicadores (dic-2026)

**Importante:** en el pedido no venían adjuntos los 4 códigos fuente. Se trabajó con lo que ya
estaba en el sitio (que Juan había mandado antes con capturas y código), más el comportamiento
público conocido de cada indicador. Donde no se pudo comparar línea por línea, se dice aquí.
Si Juan manda los códigos, hay que repasar cada punto de "diferencias" contra el código real.

Categorías: **Equivalente** / **Con diferencias documentadas** / **No implementable** (en este
sitio, gratis y con los datos que hay).

## 1. ETH LogReg Fine-Tuned (bandas de regresión logarítmica)

| Parte | Estado | Nota |
|---|---|---|
| Bandas y colores por defecto | Equivalente (según la captura de Juan) | No se tocó el cálculo: ya coincidía con su captura. |
| Comparación con el código original | No verificable | Sin el código no se pudo revisar línea por línea. |

## 2. VMC Cipher B + Divergencias

| Parte | Estado | Nota |
|---|---|---|
| WaveTrend (WT1/WT2), cruces, puntos de compra/venta | Equivalente | El cruce exacto se probó con datos sintéticos (16 puntos). |
| MFI (RSI+MFI) | Con diferencias | Si máximo = mínimo en una vela, la división da 0 y aquí se toma 0. |
| Estocástico RSI | Con diferencias | Si máximo = mínimo en la ventana, aquí da 0 (sin división por cero). |
| RSI coloreado (sobrecompra/sobreventa) | Equivalente | Rangos configurables; si se invierten, se respetan tal cual. |
| Divergencias WT, 2.ª divergencia, RSI, estocástico, ocultas | Equivalente | Los fractales necesitan 2 velas a la derecha, igual que el original: aparecen con 2 velas de atraso. |
| Banderas y diamantes "Sommi" | Con diferencias | Usan una temporalidad mayor. El original pide esa temporalidad con lookahead. Aquí cada vela usa solo la vela mayor YA CERRADA (`mapHtfOff`): no hay repintado, pero la señal puede salir una vela mayor más tarde. |
| Temporalidad mayor escrita a mano | Con diferencias | El original acepta texto libre. Aquí se elige de una lista (1m…1M). |
| Modo oscuro / colores MACD | Equivalente | Mismos colores por defecto. |
| 9 alertas | Equivalente | Mismos eventos. Avisan al cierre de cada vela y también por Telegram con la página cerrada (`workers/grafico`). |
| Nombre | — | No se presenta como el indicador oficial; es una implementación propia. |

**Repintado:** WT, RSI, MFI y estocástico se recalculan en la vela abierta, como en todo gráfico.
Las divergencias se confirman 2 velas después. Las señales de temporalidad mayor no repintan.

## 3. VWAP

| Parte | Estado | Nota |
|---|---|---|
| Anclas Sesión, Semana, Mes, Trimestre, Año, Década, Siglo | Con diferencias | "Sesión" = día UTC (los exchanges cripto no tienen sesión). En acciones (Hyperliquid) también es día UTC, porque el contrato opera 24/7. |
| Bandas (desviación estándar o porcentaje, 3 múltiplos) | Equivalente | |
| Desplazamiento (offset) | Con diferencias | Hacia atrás funciona; hacia el futuro no se dibuja, porque no hay velas futuras donde pintar. |
| Anclas Ganancias / Dividendos / Splits | No implementable | Ninguna fuente gratuita conectada da esas fechas. La opción sigue en la lista, pero el indicador lo dice ("sin datos de dividendos en esta fuente") y no dibuja nada inventado. |
| Fuente sin volumen | — | Muestra el aviso "esta fuente no da volumen" y no dibuja nada. |
| Temporalidades menores al cálculo | Con diferencias | Se calcula con las velas del gráfico, no con datos de menor temporalidad. |

## 4. Detector de Trampas y Smart Money: versiones propias (29-dic-2026)

Para poder abrir Gráfico Pro al público se reescribieron con ideas de uso común (pivotes, ruptura que falla y vuelve, cambio de estructura) y
cálculo propio. **Ya no llevan nombre de autor ni nota de licencia, y no hay que volver a ponerlos.** No pegar aquí código ajeno: si Juan manda
el de otro indicador, se usa solo para entender qué quiere ver y se escribe de cero.

## 5. Los 30 nuevos (29-dic-2026)

En `indicadores-osc.js` (tendencia, osciladores, volumen) y `indicadores-mas.js` (futuros y niveles). Cuentas de libro, con los nombres de siempre. Los de
futuros (interés abierto, liquidaciones, funding, largos contra cortos, delta y CVD) sacan sus datos en `derivados.js`; cada uno DICE de qué
exchange son y nunca suma exchanges. Ver docs/fuentes-de-datos-indicadores.md.

**Si cambia el cálculo de cualquier indicador hay que volver a subir `workers/grafico`** (las alertas con la página cerrada usan los mismos archivos).

## Pruebas

`scripts/test_integral_grafico_pro.js`, sección 1 (datos simulados): VMC (cruces, 9 alertas,
`mapHtfOff` = `[null,null,10,10,10,20]`), avisos del VWAP y Detector de Trampas.
