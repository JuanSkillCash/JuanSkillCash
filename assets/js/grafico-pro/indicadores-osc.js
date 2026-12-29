/* Grafico Pro - OSCILADORES CON DIVERGENCIAS (RSI y VMC). Se carga despues de indicadores.js y suma sus dos
   definiciones a la misma lista (mismo formato, ver el comienzo de ese archivo).

   Este archivo, y solo este, esta sujeto a los terminos de la Mozilla Public License, v. 2.0. Copia de la licencia:
   https://mozilla.org/MPL/2.0/  (permite el uso comercial; por eso va aparte del resto del codigo del sitio). */
(function(){
'use strict';
const G = window.GPIndicadores, { hexA } = G;
const { sma, ema, rma, src, sparse, wma, vwma, rsiValues, pivots, toSeries, mapHtf, wEma, wRma, wMa } = G._h;
/* lineas de divergencia: una serie con TODOS los pivotes de ese lado; en Lightweight Charts el color
   de un punto pinta el tramo que SALE de el, asi que solo se le da color al pivote que abre una
   divergencia (el resto queda transparente). Los huecos (whitespace) NO cortan la linea. */
function segSeries(bars, vals, pv, segs, color){
  const starts = new Set(segs.map(sg => sg[0]));
  return pv.map(j => ({ time: bars[j].time, value: vals[j], color: starts.has(j) ? color : 'rgba(0,0,0,0)' }));
}
/* ---- Marea del Cazador (WaveTrend + flujo de dinero + RSI + Stoch RSI) ---- */
function lowestHighest(vals, n, hi){
  return vals.map((_, i) => {
    if(i < n - 1) return null;
    let m = hi ? -Infinity : Infinity;
    for(let j = i - n + 1; j <= i; j++){ const v = vals[j]; if(v == null) return null; m = hi ? Math.max(m, v) : Math.min(m, v); }
    return m;
  });
}
/* fractales de 5 velas como f_findDivs: centro c = i-2, se confirma en i.
   D7 (dic-2026): las comparaciones del oscilador usan una tolerancia minima (DIV_EPS). El Stoch RSI se
   queda muchas veces clavado EXACTO en 0 o 100: dos valores "iguales" diferian en 1e-7 segun cuanto
   historial se habia cargado (resto del calentamiento) y eso hacia aparecer o desaparecer un fractal o
   una divergencia en la misma zona. Con la tolerancia, "igual" es igual (como con aritmetica exacta). */
const DIV_EPS = 1e-6;
const gtE = (x, y) => x > y + DIV_EPS, ltE = (x, y) => x < y - DIV_EPS;
function fractalDivs(vals, bars, top, bot, useLimits){
  const tops = [], bots = [];
  for(let c = 2; c + 2 < vals.length; c++){
    const a = vals[c - 2], b = vals[c - 1], v = vals[c], d = vals[c + 1], e = vals[c + 2];
    if([a, b, v, d, e].some(x => x == null)) continue;
    if(ltE(a, v) && ltE(b, v) && gtE(v, d) && gtE(v, e) && (!useLimits || v >= top - DIV_EPS)) tops.push(c);
    else if(gtE(a, v) && gtE(b, v) && ltE(v, d) && ltE(v, e) && (!useLimits || v <= bot + DIV_EPS)) bots.push(c);
  }
  const r = { tops, bots, bear: new Set(), bull: new Set(), hbear: new Set(), hbull: new Set(), prevBot: {} };
  for(let k = 1; k < tops.length; k++){ const c = tops[k], c0 = tops[k - 1];
    if(bars[c].high > bars[c0].high && ltE(vals[c], vals[c0])) r.bear.add(c);
    if(bars[c].high < bars[c0].high && gtE(vals[c], vals[c0])) r.hbear.add(c); }
  for(let k = 1; k < bots.length; k++){ const c = bots[k], c0 = bots[k - 1]; r.prevBot[c] = c0;
    if(bars[c].low < bars[c0].low && gtE(vals[c], vals[c0])) r.bull.add(c);
    if(bars[c].low > bars[c0].low && ltE(vals[c], vals[c0])) r.hbull.add(c); }
  return r;
}
/* linea entre fractales: el tramo que llega a un fractal con divergencia se pinta (color en el punto
   ANTERIOR, porque en Lightweight Charts el color de un punto pinta el tramo que sale de el) */
function fracLine(bars, vals, pts, isDiv, color){
  return pts.map((c, k) => ({ time: bars[c].time, value: vals[c], color: k + 1 < pts.length && isDiv(pts[k + 1]) ? color : 'rgba(0,0,0,0)' }));
}

/* ---- VMC: piezas que se calculan tambien en OTRA temporalidad (Sommi, colores MACD) ---- */
const VMC_TFS = [['chart', 'La del gráfico'], ['1m', '1m'], ['3m', '3m'], ['5m', '5m'], ['15m', '15m'], ['30m', '30m'], ['1h', '1H (60)'], ['2h', '2H (120)'],
  ['4h', '4H (240)'], ['6h', '6H (360)'], ['8h', '8H (480)'], ['12h', '12H (720)'], ['1d', '1D'], ['3d', '3D'], ['1w', '1S']];
/* f_wavetrend del original (LazyBear): esa = EMA(fuente, canal), de = EMA(|fuente - esa|, canal),
   ci = (fuente - esa) / (0,015 * de), onda 1 = EMA(ci, promedio), onda 2 = SMA(onda 1, media), onda rapida = 1 - 2 */
function wavetrend(bars, p){
  const s0 = src(bars, p.wtSrc);
  const esa = ema(s0, p.wtChannelLen);
  const de = sparse(esa.map((e, i) => e == null ? null : Math.abs(s0[i] - e)), v => ema(v, p.wtChannelLen));
  const ci = esa.map((e, i) => e == null || de[i] == null ? null : de[i] === 0 ? 0 : (s0[i] - e) / (0.015 * de[i]));
  const wt1 = sparse(ci, v => ema(v, p.wtAverageLen));
  const wt2 = sparse(wt1, v => sma(v, p.wtMALen));
  const vw = wt1.map((v, i) => v == null || wt2[i] == null ? null : v - wt2[i]);
  return { wt1, wt2, vw };
}
/* f_rsimfi: SMA(((cierre - apertura) / (maximo - minimo)) * multiplicador, periodo) - posicion Y.
   Vela sin rango (maximo = minimo): Pine da na y su SMA queda en na durante "periodo" velas; aqui se toma 0
   (diferencia documentada: solo cambia algo en velas planas, raras salvo en mercados sin operaciones). */
function vmcMfi(bars, p){
  const raw = bars.map(b => b.high === b.low ? 0 : (b.close - b.open) / (b.high - b.low) * p.mfiMult);
  return sma(raw, p.mfiPeriod).map(v => v == null ? null : v - p.mfiPosY);
}
/* security(..., lookahead_off) de Pine v4 en historial: la vela del grafico ve el valor de la vela mayor ANTERIOR,
   salvo que sea la ultima vela del grafico dentro de ese periodo (ahi la vela mayor ya cerro) o la vela en curso */
function mapHtfOff(bars, h, hv){
  const out = new Array(bars.length).fill(null);
  let j = 0; const N = bars.length;
  for(let k = 0; k < N; k++){
    while(j + 1 < h.length && h[j + 1].time <= bars[k].time) j++;
    if(!h[j] || h[j].time > bars[k].time) continue;
    const next = j + 1 < h.length ? h[j + 1].time : Infinity;
    const lastOfPeriod = k === N - 1 || bars[k + 1].time >= next;
    out[k] = lastOfPeriod ? hv[j] : j > 0 ? hv[j - 1] : null;
  }
  return out;
}
/* direccion del cuerpo de la vela Heikin Ashi (cierre > apertura) */
function heikinDir(bars){
  const out = []; let po = null, pc = null;
  for(const b of bars){
    const c = (b.open + b.high + b.low + b.close) / 4, o = po == null ? (b.open + b.close) / 2 : (po + pc) / 2;
    out.push(c > o); po = o; pc = c;
  }
  return out;
}

Object.assign(G.DEFS, {
  rsi: {
    name: 'RSI con divergencias', short: 'RSI Div', pane: 'own', range: [0, 100], fullUpdate: true,
    warmup: p => 1 + wRma(p.length) + wMa(p.maType, p.maLength),
    params: [
      { key: 'src', label: 'Fuente', type: 'select', def: 'close', group: 'Oscilador', options: [['close', 'Cierre'], ['open', 'Apertura'], ['high', 'Máximo'], ['low', 'Mínimo'], ['hl2', '(Máx+Mín)/2'], ['hlc3', '(Máx+Mín+Cierre)/3'], ['ohlc4', '(A+M+M+C)/4']] },
      { key: 'length', label: 'Periodo', def: 6, min: 1, max: 200, group: 'Oscilador' },
      { key: 'maType', label: 'Tipo', type: 'select', def: 'SMA', group: 'Media móvil', options: [['SMA', 'SMA'], ['EMA', 'EMA'], ['RMA', 'SMMA (RMA)'], ['WMA', 'WMA'], ['VWMA', 'VWMA']] },
      { key: 'maLength', label: 'Periodo', def: 14, min: 1, max: 500, group: 'Media móvil' },
      { key: 'bull', label: 'Alcista', type: 'bool', def: true, group: 'Divergencias' },
      { key: 'bear', label: 'Bajista', type: 'bool', def: true, group: 'Divergencias' },
      { key: 'hbull', label: 'Alcista oculta', type: 'bool', def: false, group: 'Divergencias' },
      { key: 'hbear', label: 'Bajista oculta', type: 'bool', def: false, group: 'Divergencias' },
      // pestana Estilo
      { key: 'showRsi', label: 'RSI', type: 'bool', def: true, tab: 'style', color: 'cRsi' },
      { key: 'cRsi', type: 'color', def: '#d1d4dc', tab: 'style' },
      { key: 'showMa', label: 'Media móvil', type: 'bool', def: true, tab: 'style', color: 'cMa' },
      { key: 'cMa', type: 'color', def: '#f5d33d', tab: 'style' },
      { key: 'showBull', label: 'Divergencia alcista', type: 'bool', def: true, tab: 'style', color: 'cBull' },
      { key: 'cBull', type: 'color', def: '#4caf50', tab: 'style' },
      { key: 'showBear', label: 'Divergencia bajista', type: 'bool', def: true, tab: 'style', color: 'cBear' },
      { key: 'cBear', type: 'color', def: '#f23645', tab: 'style' },
      { key: 'upper', label: 'Límite superior', def: 70, min: 0, max: 100, tab: 'style' },
      { key: 'middle', label: 'Línea media', def: 50, min: 0, max: 100, tab: 'style' },
      { key: 'lower', label: 'Límite inferior', def: 30, min: 0, max: 100, tab: 'style' },
      { key: 'bgFill', label: 'Fondo entre límites', type: 'bool', def: true, tab: 'style', color: 'cBg' },
      { key: 'cBg', type: 'color', def: '#7e57c2', tab: 'style' },
      { key: 'obFill', label: 'Degradado sobrecompra', type: 'bool', def: true, tab: 'style', color: 'cOb' },
      { key: 'cOb', type: 'color', def: '#f23645', tab: 'style' },
      { key: 'osFill', label: 'Degradado sobreventa', type: 'bool', def: true, tab: 'style', color: 'cOs' },
      { key: 'cOs', type: 'color', def: '#4caf50', tab: 'style' },
      { key: 'zoneHi', label: 'Zona extrema 80–90', type: 'bool', def: true, tab: 'style', color: 'cZoneHi' },
      { key: 'cZoneHi', type: 'color', def: '#f23645', tab: 'style' },
      { key: 'zoneLo', label: 'Zona extrema 10–20', type: 'bool', def: true, tab: 'style', color: 'cZoneLo' },
      { key: 'cZoneLo', type: 'color', def: '#4caf50', tab: 'style' },
    ],
    plots: [
      // degradados de sobrecompra/sobreventa (como los fill() del original): van primero para quedar debajo
      { key: 'ob', type: 'baseline', legend: false, show: 'obFill', opts: p => ({ baseValue: { type: 'price', price: p.upper },
        topFillColor1: hexA(p.cOb, 0.85), topFillColor2: hexA(p.cOb, 0), bottomFillColor1: 'rgba(0,0,0,0)', bottomFillColor2: 'rgba(0,0,0,0)' }) },
      { key: 'os', type: 'baseline', legend: false, show: 'osFill', opts: p => ({ baseValue: { type: 'price', price: p.lower },
        topFillColor1: 'rgba(0,0,0,0)', topFillColor2: 'rgba(0,0,0,0)', bottomFillColor1: hexA(p.cOs, 0), bottomFillColor2: hexA(p.cOs, 0.85) }) },
      { key: 'ma', type: 'line', color: p => p.cMa, width: 1, show: 'showMa' },
      { key: 'v', type: 'line', color: p => p.cRsi, width: 1, show: 'showRsi', levels: true },
      { key: 'bull', type: 'line', color: p => p.cBull, width: 2, show: 'showBull', legend: false, segments: true },
      { key: 'hbull', type: 'line', color: p => p.cBull, width: 2, show: 'showBull', legend: false, segments: true, dashed: true },
      { key: 'bear', type: 'line', color: p => p.cBear, width: 2, show: 'showBear', legend: false, segments: true },
      { key: 'hbear', type: 'line', color: p => p.cBear, width: 2, show: 'showBear', legend: false, segments: true, dashed: true },
    ],
    levels: p => [p.upper, p.middle, p.lower],
    bands: p => [
      p.bgFill && { from: p.lower, to: p.upper, color: hexA(p.cBg, 0.10) },
      // las 2 zonas nuevas que pidio Juan: difuminadas, mas fuertes hacia el extremo (90 / 10)
      p.zoneHi && { from: 80, to: 90, fade: 'up', color: hexA(p.cZoneHi, 0.42), clear: hexA(p.cZoneHi, 0) },
      p.zoneLo && { from: 10, to: 20, fade: 'down', color: hexA(p.cZoneLo, 0.42), clear: hexA(p.cZoneLo, 0) },
    ].filter(Boolean),
    calc(bars, p){
      const osc = rsiValues(src(bars, p.src), p.length);
      const vols = bars.map(b => b.volume || 0);
      const n = p.maLength;
      const ma = p.maType === 'EMA' ? sparse(osc, v => ema(v, n)) : p.maType === 'RMA' ? sparse(osc, v => rma(v, n))
        : p.maType === 'WMA' ? sparse(osc, v => wma(v, n)) : p.maType === 'VWMA' ? (() => { const f = osc.findIndex(v => v != null); return f < 0 ? osc : osc.slice(0, f).concat(vwma(osc.slice(f), vols.slice(f), n)); })()
        : sparse(osc, v => sma(v, n));
      // divergencias (misma logica del script: lb 5 velas a cada lado, entre 5 y 60 velas entre pivotes)
      const LB = 5, RMIN = 5, RMAX = 60;
      const segs = { bull: [], hbull: [], bear: [], hbear: [] };
      const pvLo = pivots(osc, LB, true), pvHi = pivots(osc, LB, false);
      [true, false].forEach(low => {
        const pv = low ? pvLo : pvHi;
        for(let k = 1; k < pv.length; k++){
          const a = pv[k - 1], b = pv[k];
          const gap = (b + LB) - (a + LB) - 1; // ta.barssince(pivote[1]) en la vela en que se confirma b
          if(gap < RMIN || gap > RMAX) continue;
          if(low){
            if(p.bull && bars[b].low < bars[a].low && osc[b] > osc[a]) segs.bull.push([a, b]);
            if(p.hbull && bars[b].low > bars[a].low && osc[b] < osc[a]) segs.hbull.push([a, b]);
          } else {
            if(p.bear && bars[b].high > bars[a].high && osc[b] < osc[a]) segs.bear.push([a, b]);
            if(p.hbear && bars[b].high < bars[a].high && osc[b] > osc[a]) segs.hbear.push([a, b]);
          }
        }
      });
      const v = toSeries(bars, osc);
      return { v, ob: v, os: v, ma: toSeries(bars, ma),
        bull: segSeries(bars, osc, pvLo, segs.bull, p.cBull), hbull: segSeries(bars, osc, pvLo, segs.hbull, p.cBull),
        bear: segSeries(bars, osc, pvHi, segs.bear, p.cBear), hbear: segSeries(bars, osc, pvHi, segs.hbear, p.cBear) };
    },
  },
  /* VuManChu Cipher B + Divergences (clave interna 'marea'; en dic-2026 se llamo "Marea del Cazador").
     WaveTrend + area MFI + RSI + Stoch RSI + Schaff + divergencias + Sommi (banderas, diamantes, onda F) + colores MACD,
     con TODAS las opciones del original (Pine v4). Diferencias documentadas en docs/grafico-pro-equivalencia-indicadores.md. */
  marea: {
    name: 'VuManChu Cipher B + Divergences', short: 'VMC Cipher B', pane: 'own', fullUpdate: true, legendArgs: ['wtChannelLen', 'wtAverageLen', 'wtMALen'],
    // la parte mas lenta de sus calculos (ondas: EMA de EMA; RSI y Stoch RSI de Wilder; Schaff: EMAs + 2 suavizados al 50 %)
    warmup: p => Math.max(2 * wEma(p.wtChannelLen) + wEma(p.wtAverageLen) + p.wtMALen, 1 + wRma(p.rsiLen),
      1 + wRma(p.stochRsiLen) + p.stochLen + p.stochK + p.stochD, p.mfiPeriod, wEma(p.tcSlow) + 2 * p.tcLen + 20),
    params: [
      { key: 'wtShow', label: 'Mostrar ondas (WaveTrend)', type: 'bool', def: true, group: 'Ondas (WaveTrend)' },
      { key: 'wtBuyShow', label: 'Puntos de compra', type: 'bool', def: true, group: 'Ondas (WaveTrend)' },
      { key: 'wtGoldShow', label: 'Puntos dorados', type: 'bool', def: true, group: 'Ondas (WaveTrend)' },
      { key: 'wtSellShow', label: 'Puntos de venta', type: 'bool', def: true, group: 'Ondas (WaveTrend)' },
      { key: 'wtDivShow', label: 'Puntos de divergencia', type: 'bool', def: true, group: 'Ondas (WaveTrend)' },
      { key: 'vwapShow', label: 'Onda rápida', type: 'bool', def: true, group: 'Ondas (WaveTrend)' },
      { key: 'wtChannelLen', label: 'Largo del canal', def: 9, min: 1, max: 200, group: 'Ondas (WaveTrend)' },
      { key: 'wtAverageLen', label: 'Largo del promedio', def: 12, min: 1, max: 200, group: 'Ondas (WaveTrend)' },
      { key: 'wtSrc', label: 'Fuente', type: 'select', def: 'hlc3', group: 'Ondas (WaveTrend)', options: [['hlc3', '(Máx+Mín+Cierre)/3'], ['close', 'Cierre'], ['open', 'Apertura'], ['high', 'Máximo'], ['low', 'Mínimo'], ['hl2', '(Máx+Mín)/2'], ['ohlc4', '(A+M+M+C)/4']] },
      { key: 'wtMALen', label: 'Largo de la media', def: 3, min: 1, max: 50, group: 'Ondas (WaveTrend)' },
      { key: 'obLevel', label: 'Sobrecompra nivel 1', def: 53, min: -200, max: 200, group: 'Ondas (WaveTrend)' },
      { key: 'obLevel2', label: 'Sobrecompra nivel 2', def: 60, min: -200, max: 200, group: 'Ondas (WaveTrend)' },
      { key: 'obLevel3', label: 'Sobrecompra nivel 3', def: 100, min: -200, max: 200, group: 'Ondas (WaveTrend)' },
      { key: 'osLevel', label: 'Sobreventa nivel 1', def: -53, min: -200, max: 200, group: 'Ondas (WaveTrend)' },
      { key: 'osLevel2', label: 'Sobreventa nivel 2', def: -60, min: -200, max: 200, group: 'Ondas (WaveTrend)' },
      { key: 'osLevel3', label: 'Sobreventa nivel 3', def: -75, min: -200, max: 200, group: 'Ondas (WaveTrend)' },
      { key: 'wtShowDiv', label: 'Divergencias normales', type: 'bool', def: true, group: 'Ondas (WaveTrend)' },
      { key: 'wtShowHiddenDiv', label: 'Divergencias ocultas', type: 'bool', def: false, group: 'Ondas (WaveTrend)' },
      { key: 'hiddenNoLimits', label: 'Ocultas sin límites de sobrecompra/venta', type: 'bool', def: true, group: 'Ondas (WaveTrend)' },
      { key: 'wtDivOBLevel', label: 'Divergencia bajista desde', def: 45, min: -200, max: 200, group: 'Ondas (WaveTrend)' },
      { key: 'wtDivOSLevel', label: 'Divergencia alcista desde', def: -65, min: -200, max: 200, group: 'Ondas (WaveTrend)' },
      { key: 'wtDivAddShow', label: '2ª divergencias normales', type: 'bool', def: true, group: 'Ondas (WaveTrend)' },
      { key: 'wtDivOBLevelAdd', label: '2ª divergencia bajista desde', def: 15, min: -200, max: 200, group: 'Ondas (WaveTrend)' },
      { key: 'wtDivOSLevelAdd', label: '2ª divergencia alcista desde', def: -40, min: -200, max: 200, group: 'Ondas (WaveTrend)' },
      { key: 'mfiShow', label: 'Mostrar flujo de dinero (MFI)', type: 'bool', def: true, group: 'Flujo de dinero (MFI)' },
      { key: 'mfiPeriod', label: 'Periodo', def: 60, min: 1, max: 500, group: 'Flujo de dinero (MFI)' },
      { key: 'mfiMult', label: 'Multiplicador del área', def: 150, min: 1, max: 1000, group: 'Flujo de dinero (MFI)' },
      { key: 'mfiPosY', label: 'Posición Y del área', def: 2.5, min: -100, max: 100, step: 0.1, group: 'Flujo de dinero (MFI)' },
      { key: 'rsiShow', label: 'Mostrar RSI', type: 'bool', def: true, group: 'RSI' },
      { key: 'rsiSrc', label: 'Fuente', type: 'select', def: 'close', group: 'RSI', options: [['close', 'Cierre'], ['open', 'Apertura'], ['high', 'Máximo'], ['low', 'Mínimo'], ['hl2', '(Máx+Mín)/2'], ['hlc3', '(Máx+Mín+Cierre)/3'], ['ohlc4', '(A+M+M+C)/4']] },
      { key: 'rsiLen', label: 'Periodo', def: 14, min: 1, max: 200, group: 'RSI' },
      { key: 'rsiOversold', label: 'Sobreventa', def: 30, min: 0, max: 100, group: 'RSI' },
      { key: 'rsiOverbought', label: 'Sobrecompra', def: 60, min: 0, max: 100, group: 'RSI' },
      { key: 'rsiShowDiv', label: 'Divergencias normales', type: 'bool', def: false, group: 'RSI' },
      { key: 'rsiShowHiddenDiv', label: 'Divergencias ocultas', type: 'bool', def: false, group: 'RSI' },
      { key: 'rsiDivOBLevel', label: 'Divergencia bajista desde', def: 60, min: 0, max: 100, group: 'RSI' },
      { key: 'rsiDivOSLevel', label: 'Divergencia alcista desde', def: 30, min: 0, max: 100, group: 'RSI' },
      { key: 'stochShow', label: 'Mostrar Stoch RSI', type: 'bool', def: true, group: 'Stoch RSI' },
      { key: 'stochUseLog', label: 'Usar logaritmo', type: 'bool', def: true, group: 'Stoch RSI' },
      { key: 'stochAvg', label: 'Usar promedio de K y D', type: 'bool', def: false, group: 'Stoch RSI' },
      { key: 'stochSrc', label: 'Fuente', type: 'select', def: 'close', group: 'Stoch RSI', options: [['close', 'Cierre'], ['open', 'Apertura'], ['high', 'Máximo'], ['low', 'Mínimo'], ['hl2', '(Máx+Mín)/2'], ['hlc3', '(Máx+Mín+Cierre)/3'], ['ohlc4', '(A+M+M+C)/4']] },
      { key: 'stochLen', label: 'Largo estocástico', def: 14, min: 1, max: 200, group: 'Stoch RSI' },
      { key: 'stochRsiLen', label: 'Largo del RSI', def: 14, min: 1, max: 200, group: 'Stoch RSI' },
      { key: 'stochK', label: 'Suavizado K', def: 3, min: 1, max: 50, group: 'Stoch RSI' },
      { key: 'stochD', label: 'Suavizado D', def: 3, min: 1, max: 50, group: 'Stoch RSI' },
      { key: 'stochShowDiv', label: 'Divergencias normales', type: 'bool', def: false, group: 'Stoch RSI' },
      { key: 'stochShowHiddenDiv', label: 'Divergencias ocultas', type: 'bool', def: false, group: 'Stoch RSI' },
      { key: 'tcLine', label: 'Mostrar línea Schaff (STC)', type: 'bool', def: false, group: 'Ciclo de tendencia Schaff' },
      { key: 'tcSrc', label: 'Fuente', type: 'select', def: 'close', group: 'Ciclo de tendencia Schaff', options: [['close', 'Cierre'], ['hlc3', '(Máx+Mín+Cierre)/3'], ['hl2', '(Máx+Mín)/2'], ['ohlc4', '(A+M+M+C)/4']] },
      { key: 'tcLen', label: 'Largo', def: 10, min: 1, max: 200, group: 'Ciclo de tendencia Schaff' },
      { key: 'tcFast', label: 'Largo rápido', def: 23, min: 1, max: 200, group: 'Ciclo de tendencia Schaff' },
      { key: 'tcSlow', label: 'Largo lento', def: 50, min: 1, max: 400, group: 'Ciclo de tendencia Schaff' },
      { key: 'tcFactor', label: 'Factor', def: 0.5, min: 0.01, max: 1, step: 0.01, group: 'Ciclo de tendencia Schaff' },
      // pestana Estilo (los colores del original, con su transparencia ya aplicada al dibujar)
      { key: 'cRsiOb', label: 'RSI en sobrecompra', type: 'color', def: '#e13e3e', tab: 'style' },
      { key: 'cRsiOs', label: 'RSI en sobreventa', type: 'color', def: '#3ee145', tab: 'style' },
      { key: 'cRsiMid', label: 'RSI en medio', type: 'color', def: '#c33ee1', tab: 'style' },
      { key: 'cMfiUp', label: 'Flujo de dinero > 0', type: 'color', def: '#3ee145', tab: 'style' },
      { key: 'cMfiDn', label: 'Flujo de dinero < 0', type: 'color', def: '#ff3d2e', tab: 'style' },
      { key: 'cBearDiv', label: 'Divergencia bajista', type: 'color', def: '#e60000', tab: 'style' },
      { key: 'cBullDiv', label: 'Divergencia alcista', type: 'color', def: '#00e676', tab: 'style' },
      { key: 'cBuyDot', label: 'Punto de compra', type: 'color', def: '#00e676', tab: 'style' },
      { key: 'cSellDot', label: 'Punto de venta', type: 'color', def: '#ff5252', tab: 'style' },
      { key: 'cWt1', label: 'Onda 1', type: 'color', def: '#4994ec', tab: 'style' },
      { key: 'cWt2', label: 'Onda 2', type: 'color', def: '#1f1559', tab: 'style' },
      { key: 'cVwap', label: 'Onda rápida', type: 'color', def: '#ffffff', tab: 'style' },
      { key: 'cStochK', label: 'Stoch K', type: 'color', def: '#21baf3', tab: 'style' },
      { key: 'cStochD', label: 'Stoch D', type: 'color', def: '#673ab7', tab: 'style' },
      // ---- dic-2026 (equivalencia con el original v4): lo que dependia de otra temporalidad y la apariencia ----
      { key: 'sommiFlagShow', label: 'Mostrar banderas Sommi', type: 'bool', def: false, group: 'Sommi: banderas' },
      { key: 'sommiShowVwap', label: 'Mostrar onda F de Sommi (temporalidad mayor)', type: 'bool', def: false, group: 'Sommi: banderas' },
      { key: 'sommiVwapTF', label: 'Temporalidad de la onda F', type: 'select', def: '12h', group: 'Sommi: banderas', options: VMC_TFS },
      { key: 'sommiVwapBearLevel', label: 'Onda F bajista: menor que', def: 0, min: -200, max: 200, group: 'Sommi: banderas' },
      { key: 'sommiVwapBullLevel', label: 'Onda F alcista: mayor que', def: 0, min: -200, max: 200, group: 'Sommi: banderas' },
      { key: 'soomiFlagWTBearLevel', label: 'Ondas (WT) bajista: mayor que', def: 0, min: -200, max: 200, group: 'Sommi: banderas' },
      { key: 'soomiFlagWTBullLevel', label: 'Ondas (WT) alcista: menor que', def: 0, min: -200, max: 200, group: 'Sommi: banderas' },
      { key: 'soomiRSIMFIBearLevel', label: 'Flujo de dinero bajista: menor que', def: 0, min: -200, max: 200, group: 'Sommi: banderas' },
      { key: 'soomiRSIMFIBullLevel', label: 'Flujo de dinero alcista: mayor que', def: 0, min: -200, max: 200, group: 'Sommi: banderas' },
      { key: 'sommiDiamondShow', label: 'Mostrar diamantes Sommi', type: 'bool', def: false, group: 'Sommi: diamantes' },
      { key: 'sommiHTCRes', label: 'Vela Heikin Ashi mayor 1', type: 'select', def: '1h', group: 'Sommi: diamantes', options: VMC_TFS },
      { key: 'sommiHTCRes2', label: 'Vela Heikin Ashi mayor 2', type: 'select', def: '4h', group: 'Sommi: diamantes', options: VMC_TFS },
      { key: 'soomiDiamondWTBearLevel', label: 'Ondas (WT) bajista: mayor que', def: 0, min: -200, max: 200, group: 'Sommi: diamantes' },
      { key: 'soomiDiamondWTBullLevel', label: 'Ondas (WT) alcista: menor que', def: 0, min: -200, max: 200, group: 'Sommi: diamantes' },
      { key: 'macdWTColorsShow', label: 'Colorear las ondas con el MACD', type: 'bool', def: false, group: 'Colores MACD' },
      { key: 'macdWTColorsTF', label: 'Temporalidad del MACD', type: 'select', def: '4h', group: 'Colores MACD', options: VMC_TFS },
      { key: 'darkMode', label: 'Modo oscuro (fondo oscurecido y onda 2 oscura)', type: 'bool', def: false, group: 'Apariencia' },
      { key: 'cWt2Dark', label: 'Onda 2 en modo oscuro', type: 'color', def: '#131722', tab: 'style' },
      { key: 'cDarkBg', label: 'Fondo del modo oscuro', type: 'color', def: '#000000', tab: 'style' },
      { key: 'cBuyCircle', label: 'Círculo de compra y divergencia alcista', type: 'color', def: '#3fff00', tab: 'style' },
      { key: 'cSellCircle', label: 'Círculo de venta y divergencia bajista', type: 'color', def: '#ff0000', tab: 'style' },
      { key: 'cGold', label: 'Círculo dorado', type: 'color', def: '#e2a400', tab: 'style' },
      { key: 'cSommiBear', label: 'Sommi bajista (bandera / diamante)', type: 'color', def: '#ff00f0', tab: 'style' },
      { key: 'cSommiBull', label: 'Sommi alcista (bandera / diamante)', type: 'color', def: '#31c0ff', tab: 'style' },
      { key: 'cFwave', label: 'Onda F de Sommi', type: 'color', def: '#ffe500', tab: 'style' },
      { key: 'cDiv2Bear', label: '2ª divergencia bajista', type: 'color', def: '#9a0202', tab: 'style' },
      { key: 'cDiv2Bull', label: '2ª divergencia alcista', type: 'color', def: '#1b5e20', tab: 'style' },
      { key: 'cRsiDivBear', label: 'Divergencia bajista RSI / Stoch', type: 'color', def: '#e60000', tab: 'style' },
      { key: 'cRsiDivBull', label: 'Divergencia alcista RSI / Stoch', type: 'color', def: '#38ff42', tab: 'style' },
      { key: 'cKdUp', label: 'Relleno K/D (K arriba)', type: 'color', def: '#21baf3', tab: 'style' },
      { key: 'cKdDn', label: 'Relleno K/D (D arriba)', type: 'color', def: '#673ab7', tab: 'style' },
      { key: 'kdFill', label: 'Relleno entre K y D', type: 'bool', def: true, tab: 'style' },
      { key: 'cTc1', label: 'Schaff (línea gruesa)', type: 'color', def: '#673ab7', tab: 'style' },
      { key: 'cTc2', label: 'Schaff (línea fina)', type: 'color', def: '#ffffff', tab: 'style' },
      { key: 'cMacdWT1a', label: 'MACD: onda 1 alcista', type: 'color', def: '#4caf58', tab: 'style' },
      { key: 'cMacdWT1b', label: 'MACD: onda 1 bajista', type: 'color', def: '#af4c4c', tab: 'style' },
      { key: 'cMacdWT1c', label: 'MACD: onda 1 alcista + flujo > 0', type: 'color', def: '#7ee57e', tab: 'style' },
      { key: 'cMacdWT1d', label: 'MACD: onda 1 bajista + flujo < 0', type: 'color', def: '#ff3535', tab: 'style' },
      { key: 'cMacdWT2a', label: 'MACD: onda 2 alcista', type: 'color', def: '#305630', tab: 'style' },
      { key: 'cMacdWT2b', label: 'MACD: onda 2 bajista', type: 'color', def: '#310101', tab: 'style' },
      { key: 'cMacdWT2c', label: 'MACD: onda 2 alcista + flujo < 0', type: 'color', def: '#132213', tab: 'style' },
      { key: 'cMacdWT2d', label: 'MACD: onda 2 bajista + flujo < 0', type: 'color', def: '#770000', tab: 'style' },
    ],
    plots: [
      { key: 'zero', type: 'line', color: 'rgba(255,255,255,0.5)', width: 1, legend: false, opts: () => ({ lastValueVisible: false }) },
      { key: 'mfiBar', type: 'histogram', legend: false, show: 'mfiShow', opts: () => ({ base: -99, lastValueVisible: false }) },
      // colores POR PUNTO (modo oscuro / colores del MACD de otra temporalidad): cada punto trae sus 6 colores
      { key: 'wt1', type: 'baseline', color: p => p.cWt1, show: 'wtShow', opts: p => { const c = hexA(p.cWt1, 0.7); return { baseValue: { type: 'price', price: 0 }, lineVisible: true, topLineColor: c, bottomLineColor: c, topFillColor1: c, topFillColor2: c, bottomFillColor1: c, bottomFillColor2: c }; } },
      { key: 'wt2', type: 'baseline', color: p => p.darkMode ? p.cWt2Dark : p.cWt2, show: 'wtShow', opts: p => { const c = hexA(p.darkMode ? p.cWt2Dark : p.cWt2, 0.75); return { baseValue: { type: 'price', price: 0 }, lineVisible: true, topLineColor: c, bottomLineColor: c, topFillColor1: c, topFillColor2: c, bottomFillColor1: c, bottomFillColor2: c }; } },
      { key: 'vwap', type: 'baseline', color: p => p.cVwap, show: 'vwapShow', legend: false, opts: p => { const c = hexA(p.cVwap, 0.28); return { baseValue: { type: 'price', price: 0 }, lineVisible: true, lineWidth: 2, topLineColor: c, bottomLineColor: c, topFillColor1: c, topFillColor2: c, bottomFillColor1: c, bottomFillColor2: c }; } },
      { key: 'mfi', type: 'baseline', color: p => p.cMfiUp, show: 'mfiShow', legend: false, opts: p => ({ baseValue: { type: 'price', price: 0 }, lineVisible: true,
        topLineColor: hexA(p.cMfiUp, 0.5), topFillColor1: hexA(p.cMfiUp, 0.5), topFillColor2: hexA(p.cMfiUp, 0.5),
        bottomLineColor: hexA(p.cMfiDn, 0.5), bottomFillColor1: hexA(p.cMfiDn, 0.5), bottomFillColor2: hexA(p.cMfiDn, 0.5) }) },
      { key: 'divBear', type: 'line', color: p => p.cBearDiv, width: 2, legend: false },
      { key: 'divBull', type: 'line', color: p => p.cBullDiv, width: 2, legend: false },
      { key: 'divBear2', type: 'line', color: p => p.cDiv2Bear, width: 2, legend: false },
      { key: 'divBull2', type: 'line', color: p => p.cDiv2Bull, width: 2, legend: false },
      { key: 'rsi', type: 'line', color: p => p.cRsiMid, width: 2, show: 'rsiShow' },
      { key: 'rsiDivBear', type: 'line', color: p => p.cRsiDivBear, width: 1, legend: false },
      { key: 'rsiDivBull', type: 'line', color: p => p.cRsiDivBull, width: 1, legend: false },
      { key: 'stochK', type: 'line', color: p => hexA(p.cStochK, 0.3), width: 2, show: 'stochShow' },
      { key: 'stochD', type: 'line', color: p => hexA(p.cStochD, 0.1), width: 1, show: 'stochShow', legend: false },
      { key: 'stochDivBear', type: 'line', color: p => p.cRsiDivBear, width: 1, legend: false },
      { key: 'stochDivBull', type: 'line', color: p => p.cRsiDivBull, width: 1, legend: false },
      { key: 'tc1', type: 'line', color: p => hexA(p.cTc1, 0.75), width: 2, show: 'tcLine', legend: false },
      { key: 'tc2', type: 'line', color: p => hexA(p.cTc2, 0.5), width: 1, show: 'tcLine', legend: false },
      { key: 'fwave', type: 'line', color: p => hexA(p.cFwave, 0.85), width: 2, show: 'sommiShowVwap', legend: false },
      { key: 'crossDots', type: 'line', legend: false, opts: () => ({ lineVisible: false, pointMarkersVisible: true, pointMarkersRadius: 3, lastValueVisible: false }) },
      { key: 'sigDots', type: 'line', legend: false, opts: () => ({ lineVisible: false, pointMarkersVisible: true, pointMarkersRadius: 3, lastValueVisible: false }) },
      { key: 'divDots', type: 'line', legend: false, opts: () => ({ lineVisible: false, pointMarkersVisible: true, pointMarkersRadius: 3.5, lastValueVisible: false }) },
      { key: 'goldDots', type: 'line', legend: false, opts: () => ({ lineVisible: false, pointMarkersVisible: true, pointMarkersRadius: 5, lastValueVisible: false }) },
    ],
    // banderas (⚑) y diamantes (◆) de Sommi: plotchar del original, en +-108 (los dibuja app.js, "glyphs")
    glyphs: ['sommi'],
    // modo oscuro: bgcolor(#000000 con 80 % de transparencia) en todo el panel
    bg: p => p.darkMode ? hexA(p.cDarkBg, 0.2) : null,
    fills: p => p.stochShow && p.kdFill ? [{ a: 'stochK', b: 'stochD', ca: p.cKdUp, cb: p.cKdDn, opA: 0.25, opB: 0.4 }] : [],
    levels: p => [
      { price: p.obLevel2, color: 'rgba(255,255,255,0.15)' }, { price: p.obLevel3, color: 'rgba(255,255,255,0.08)', style: 1 },
      { price: p.osLevel2, color: 'rgba(255,255,255,0.15)' },
    ],
    /* las alertas del original (alertcondition), cada una con SU condicion */
    alerts: [
      ['buy', 'Compra (círculo verde grande)', 'Cruce de ondas hacia arriba en sobreventa (onda 2 ≤ sobreventa nivel 1)'],
      ['buyDiv', 'Compra + divergencia', 'Divergencia alcista activa de ondas, 2ª ondas, Stoch o RSI'],
      ['gold', 'Compra dorada (círculo dorado)', 'Divergencia alcista con el mínimo anterior bajo sobreventa nivel 3 y RSI < 30'],
      ['sommiBull', 'Sommi alcista (bandera o diamante)', 'Bandera o diamante alcista de Sommi'],
      ['smallBuy', 'Punto pequeño de compra', 'Cualquier cruce de ondas hacia arriba'],
      ['sell', 'Venta (círculo rojo grande)', 'Cruce de ondas hacia abajo en sobrecompra (onda 2 ≥ sobrecompra nivel 1)'],
      ['sellDiv', 'Venta + divergencia', 'Divergencia bajista activa de ondas, 2ª ondas, Stoch o RSI'],
      ['sommiBear', 'Sommi bajista (bandera o diamante)', 'Bandera o diamante bajista de Sommi'],
      ['smallSell', 'Punto pequeño de venta', 'Cualquier cruce de ondas hacia abajo'],
    ],
    calc(bars, p, ctx){
      const N = bars.length, t = i => bars[i].time;
      const wt = wavetrend(bars, p);
      const { wt1, wt2, vw } = wt;
      // flujo de dinero (area RSI+MFI)
      const mfi = vmcMfi(bars, p);
      // RSI
      const rsi = rsiValues(src(bars, p.rsiSrc), p.rsiLen);
      // Stoch RSI
      let ss = src(bars, p.stochSrc); if(p.stochUseLog) ss = ss.map(v => Math.log(v));
      const srsi = rsiValues(ss, p.stochRsiLen);
      const lo = lowestHighest(srsi, p.stochLen, false), hi = lowestHighest(srsi, p.stochLen, true);
      const st = srsi.map((v, i) => v == null || lo[i] == null ? null : hi[i] === lo[i] ? 0 : (v - lo[i]) / (hi[i] - lo[i]) * 100);
      const kk = sparse(st, v => sma(v, p.stochK)), dd = sparse(kk, v => sma(v, p.stochD));
      const kVal = p.stochAvg ? kk.map((v, i) => v == null || dd[i] == null ? null : (v + dd[i]) / 2) : kk;
      // Schaff
      let tc = [];
      if(p.tcLine){
        const ts = src(bars, p.tcSrc), e1 = ema(ts, p.tcFast), e2 = ema(ts, p.tcSlow);
        const m = e1.map((v, i) => v == null || e2[i] == null ? null : v - e2[i]);
        const mLo = lowestHighest(m, p.tcLen, false), mHi = lowestHighest(m, p.tcLen, true);
        let g = 0, dPrev = null, stc = null; const delta = [], out = [];
        m.forEach((v, i) => { if(mLo[i] == null){ delta.push(null); return; } const beta = mHi[i] - mLo[i]; g = beta > 0 ? (v - mLo[i]) / beta * 100 : g;
          dPrev = dPrev == null ? g : dPrev + p.tcFactor * (g - dPrev); delta.push(dPrev); });
        const dLo = lowestHighest(delta, p.tcLen, false), dHi = lowestHighest(delta, p.tcLen, true);
        let eta = 0;
        delta.forEach((v, i) => { if(dLo[i] == null){ out.push(null); return; } const z = dHi[i] - dLo[i]; eta = z > 0 ? (v - dLo[i]) / z * 100 : eta;
          stc = stc == null ? eta : stc + p.tcFactor * (eta - stc); out.push(stc); });
        tc = toSeries(bars, out);
      }
      // divergencias
      const wtD = fractalDivs(wt2, bars, p.wtDivOBLevel, p.wtDivOSLevel, true);
      const wtD2 = fractalDivs(wt2, bars, p.wtDivOBLevelAdd, p.wtDivOSLevelAdd, true);
      const wtNl = fractalDivs(wt2, bars, 0, 0, false);
      const hidBear = c => (p.hiddenNoLimits ? wtNl : wtD).hbear.has(c), hidBull = c => (p.hiddenNoLimits ? wtNl : wtD).hbull.has(c);
      const rD = fractalDivs(rsi, bars, p.rsiDivOBLevel, p.rsiDivOSLevel, true), rNl = fractalDivs(rsi, bars, 0, 0, false);
      const sD = fractalDivs(kVal, bars, 0, 0, false);
      const isBear = c => (p.wtShowDiv && wtD.bear.has(c)) || (p.wtShowHiddenDiv && hidBear(c));
      const isBull = c => (p.wtShowDiv && wtD.bull.has(c)) || (p.wtShowHiddenDiv && hidBull(c));
      const isBear2 = c => p.wtDivAddShow && ((p.wtShowDiv && wtD2.bear.has(c)) || (p.wtShowHiddenDiv && wtD2.hbear.has(c)));
      const isBull2 = c => p.wtDivAddShow && ((p.wtShowDiv && wtD2.bull.has(c)) || (p.wtShowHiddenDiv && wtD2.hbull.has(c)));
      const rHB = c => (p.hiddenNoLimits ? rNl : rD).hbear.has(c), rHL = c => (p.hiddenNoLimits ? rNl : rD).hbull.has(c);
      // ---- otras temporalidades (Sommi y colores MACD). security() sin lookahead: cada vela del grafico toma el
      // valor de la vela mayor ANTERIOR, salvo la ultima vela de cada periodo (y la vela en curso), como Pine v4 ----
      const need = { fw: p.sommiFlagShow || p.sommiShowVwap, dia: p.sommiDiamondShow, macd: p.macdWTColorsShow };
      const pending = [];
      const htfOf = tf => { if(!ctx || !ctx.htf) return 'chart'; const h = ctx.htf(tf, 2 * wEma(p.wtChannelLen) + wEma(p.wtAverageLen) + 60); if(h == null) pending.push(tf); return h; };
      let hwtVwap = null;
      if(need.fw){
        const h = htfOf(p.sommiVwapTF);
        if(h === 'chart') hwtVwap = vw;
        else if(h && h.length) hwtVwap = mapHtfOff(bars, h, wavetrend(h, p).vw);
      }
      let dir1 = null, dir2 = null;
      if(need.dia){
        const haDir = tf => { const h = htfOf(tf); if(h === 'chart') return heikinDir(bars); if(!h || !h.length) return null; return mapHtf(bars, h, heikinDir(h)); };
        dir1 = haDir(p.sommiHTCRes); dir2 = haDir(p.sommiHTCRes2);
      }
      let mWT1 = null, mWT2 = null;
      if(need.macd){
        const h = htfOf(p.macdWTColorsTF);
        const base = h === 'chart' ? bars : h && h.length ? h : null;
        if(base){
          const c = base.map(b => b.close), f = ema(c, 28), s = ema(c, 42);
          const m = c.map((_, i) => f[i] == null || s[i] == null ? null : f[i] - s[i]);
          const sig = sparse(m, v => sma(v, 9)), hm = vmcMfi(base, p);
          const map = arr => h === 'chart' ? arr : mapHtfOff(bars, base, arr);
          const M = map(m), S = map(sig), HM = map(hm);
          mWT1 = []; mWT2 = [];
          for(let i = 0; i < N; i++){
            if(M[i] == null || S[i] == null || HM[i] == null){ mWT1.push(null); mWT2.push(null); continue; }
            const up = M[i] >= S[i], dn = M[i] <= S[i];
            mWT1.push(up ? (HM[i] > 0 ? p.cMacdWT1c : p.cMacdWT1a) : dn ? (HM[i] < 0 ? p.cMacdWT1d : p.cMacdWT1b) : null);
            mWT2.push(up ? (HM[i] < 0 ? p.cMacdWT2c : p.cMacdWT2a) : (HM[i] < 0 ? p.cMacdWT2d : p.cMacdWT2b));
          }
        }
      }
      // ---- cruces y senales (ta.cross de Pine: el signo de wt1-wt2 cambia de estrictamente < a > o al reves) ----
      const crossDots = [], sigDots = [], divDots = [], goldDots = [], glyph = [];
      const sig = { buy: [], buyDiv: [], gold: [], sommiBull: [], smallBuy: [], sell: [], sellDiv: [], sommiBear: [], smallSell: [] };
      const crossAt = i => i > 0 && wt1[i] != null && wt2[i] != null && wt1[i - 1] != null && wt2[i - 1] != null &&
        ((wt1[i - 1] <= wt2[i - 1] && wt1[i] > wt2[i]) || (wt1[i - 1] >= wt2[i - 1] && wt1[i] < wt2[i]));
      const divAt = {};
      const addDiv = (c, value, color) => { if(color) divAt[c + ':' + value] = { time: t(c), value, color }; };
      const greenA = a => hexA(p.cBuyCircle, a), redA = a => hexA(p.cSellCircle, a);
      // valuewhen(wtFractalBot, src[2], 0)[2]: el fondo (con limites) confirmado hasta 2 velas antes
      const bots = wtD.bots; let bp = -1;
      for(let i = 1; i < N; i++){
        const c = i - 2;
        const cross = crossAt(i), up = cross && wt2[i] - wt1[i] <= 0, dn = cross && wt2[i] - wt1[i] >= 0;
        if(cross){
          crossDots.push({ time: t(i), value: wt2[i], color: hexA(wt2[i] - wt1[i] > 0 ? p.cSellDot : p.cBuyDot, 0.85) });
          if(up) sig.smallBuy.push(i); if(dn) sig.smallSell.push(i);
        }
        const buy = up && wt2[i] <= p.osLevel, sell = dn && wt2[i] >= p.obLevel;
        if(buy){ sig.buy.push(i); if(p.wtBuyShow) sigDots.push({ time: t(i), value: -107, color: greenA(0.5) }); }
        if(sell){ sig.sell.push(i); if(p.wtSellShow) sigDots.push({ time: t(i), value: 105, color: redA(0.5) }); }
        if(c >= 0){
          const wB = wtD.bull.has(c), wB2 = wtD2.bull.has(c), wS = wtD.bear.has(c), wS2 = wtD2.bear.has(c);
          const buyDiv = (p.wtShowDiv && wB) || (p.wtShowDiv && wB2) || (p.stochShowDiv && sD.bull.has(c)) || (p.rsiShowDiv && rD.bull.has(c));
          const sellDiv = (p.wtShowDiv && wS) || (p.wtShowDiv && wS2) || (p.stochShowDiv && sD.bear.has(c)) || (p.rsiShowDiv && rD.bear.has(c));
          if(buyDiv){ sig.buyDiv.push(i); if(p.wtDivShow && p.wtBuyShow) addDiv(c, -106, wB ? greenA(0.85) : wB2 ? greenA(0.4) : p.rsiShowDiv ? greenA(0.85) : null); }
          if(sellDiv){ sig.sellDiv.push(i); if(p.wtDivShow && p.wtSellShow) addDiv(c, 106, wS ? redA(0.85) : wS2 ? redA(0.4) : rD.bear.has(c) ? redA(0.85) : null); }
          while(bp + 1 < bots.length && bots[bp + 1] <= i - 4) bp++;
          const c0 = bp >= 0 ? bots[bp] : null;
          if(((p.wtShowDiv && wB) || (p.rsiShowDiv && rD.bull.has(c))) && c0 != null && wt2[c0] <= p.osLevel3 && wt2[i] > p.osLevel3 && wt2[c0] - wt2[i] <= -5 && rsi[c0] != null && rsi[c0] < 30){
            sig.gold.push(i); if(p.wtGoldShow) goldDots.push({ time: t(c), value: -106, color: hexA(p.cGold, 0.85) });
          }
        }
        if(cross && hwtVwap && hwtVwap[i] != null && mfi[i] != null){
          if(mfi[i] < p.soomiRSIMFIBearLevel && wt2[i] > p.soomiFlagWTBearLevel && dn && hwtVwap[i] < p.sommiVwapBearLevel){ sig.sommiBear.push(i); if(p.sommiFlagShow) glyph.push({ time: t(i), value: 108, char: '⚑', color: p.cSommiBear }); }
          if(mfi[i] > p.soomiRSIMFIBullLevel && wt2[i] < p.soomiFlagWTBullLevel && up && hwtVwap[i] > p.sommiVwapBullLevel){ sig.sommiBull.push(i); if(p.sommiFlagShow) glyph.push({ time: t(i), value: -108, char: '⚑', color: p.cSommiBull }); }
        }
        if(cross && dir1 && dir2 && dir1[i] != null && dir2[i] != null){
          if(wt2[i] >= p.soomiDiamondWTBearLevel && dn && !dir1[i] && !dir2[i]){ if(!sig.sommiBear.includes(i)) sig.sommiBear.push(i); if(p.sommiDiamondShow) glyph.push({ time: t(i), value: 108, char: '◆', color: p.cSommiBear }); }
          if(wt2[i] <= p.soomiDiamondWTBullLevel && up && dir1[i] && dir2[i]){ if(!sig.sommiBull.includes(i)) sig.sommiBull.push(i); if(p.sommiDiamondShow) glyph.push({ time: t(i), value: -108, char: '◆', color: p.cSommiBull }); }
        }
      }
      Object.values(divAt).sort((a, b) => a.time - b.time || a.value - b.value).forEach(d => divDots.push(d));
      const dedupe = arr => { const m = new Map(); arr.forEach(x => m.set(x.time + ':' + x.value, x)); return [...m.values()].sort((a, b) => a.time - b.time); };
      const wtSer = (vals, colors, a) => { const out = []; for(let i = 0; i < N; i++){ if(vals[i] == null || !isFinite(vals[i])) continue;
        const pt = { time: t(i), value: vals[i] };
        if(colors){ const cc = colors[i] ? hexA(colors[i], a) : 'rgba(0,0,0,0)'; Object.assign(pt, { topLineColor: cc, bottomLineColor: cc, topFillColor1: cc, topFillColor2: cc, bottomFillColor1: cc, bottomFillColor2: cc }); }
        out.push(pt); } return out; };
      const notes = [];
      if(pending.length) notes.push('cargando ' + [...new Set(pending)].join(', '));
      return {
        zero: bars.map(b => ({ time: b.time, value: 0 })),
        mfiBar: mfi.map((v, i) => v == null ? null : { time: t(i), value: -95, color: hexA(v > 0 ? p.cMfiUp : p.cMfiDn, 0.25) }).filter(Boolean),
        wt1: wtSer(wt1, mWT1, 1), wt2: wtSer(wt2, mWT2, 0.8), vwap: toSeries(bars, vw), mfi: toSeries(bars, mfi),
        divBear: fracLine(bars, wt2, wtD.tops, isBear, p.cBearDiv), divBull: fracLine(bars, wt2, wtD.bots, isBull, p.cBullDiv),
        divBear2: fracLine(bars, wt2, wtD2.tops, isBear2, p.cDiv2Bear), divBull2: fracLine(bars, wt2, wtD2.bots, isBull2, p.cDiv2Bull),
        rsi: rsi.map((v, i) => v == null ? null : { time: t(i), value: v, color: hexA(v <= p.rsiOversold ? p.cRsiOs : v >= p.rsiOverbought ? p.cRsiOb : p.cRsiMid, 0.75) }).filter(Boolean),
        rsiDivBear: fracLine(bars, rsi, rD.tops, c => (p.rsiShowDiv && rD.bear.has(c)) || (p.rsiShowHiddenDiv && rHB(c)), p.cRsiDivBear),
        rsiDivBull: fracLine(bars, rsi, rD.bots, c => (p.rsiShowDiv && rD.bull.has(c)) || (p.rsiShowHiddenDiv && rHL(c)), p.cRsiDivBull),
        stochK: toSeries(bars, kVal), stochD: toSeries(bars, dd),
        stochDivBear: fracLine(bars, kVal, sD.tops, c => (p.stochShowDiv && sD.bear.has(c)) || (p.stochShowHiddenDiv && sD.hbear.has(c)), p.cRsiDivBear),
        stochDivBull: fracLine(bars, kVal, sD.bots, c => (p.stochShowDiv && sD.bull.has(c)) || (p.stochShowHiddenDiv && sD.hbull.has(c)), p.cRsiDivBull),
        tc1: tc, tc2: tc,
        fwave: hwtVwap ? toSeries(bars, sparse(hwtVwap, v => ema(v, 3))) : [],
        crossDots, sigDots: dedupe(sigDots), divDots: dedupe(divDots), goldDots,
        _glyph: { sommi: glyph }, _raw: { stochK: kVal, stochD: dd }, _sig: Object.fromEntries(Object.entries(sig).map(([k, v]) => [k, v.map(t)])),
        _notice: notes.length ? notes.join(' · ') : null,
      };
    },
  },
});

Object.assign(G, { wavetrend, mapHtfOff });
})();
