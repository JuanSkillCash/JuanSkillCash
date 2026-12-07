/* Grafico Pro - INDICADORES (dic-2026). Calculo propio en JS puro, sin limite de cantidad.
   Cada definicion: { name, pane:'main'|'own', params:[{key,label,def,min,max,step}],
     plots:[{key, type:'line'|'histogram', color, width?}], levels?:[valores],
     calc(bars, p) -> { <plotKey>: [{time, value, color?}], ... } }
   Opcional (ver el RSI): params con type 'select'|'bool'|'color', group (titulo) y tab:'style'
   (pestana Estilo); plots con color en funcion de p, show (clave bool que lo muestra), legend:false,
   type 'baseline' + opts(p) (degradados), segments (lineas sueltas); levels(p); bands(p) (franjas
   horizontales de fondo, fade 'up'|'down' = difuminadas); range [min,max] (escala fija).
   Para agregar uno nuevo basta con sumarlo a DEFS: el menu, la leyenda y la ventana de ajustes
   salen solos de esta descripcion. */
(function(){
'use strict';

function sma(values, n){
  const out = new Array(values.length).fill(null);
  let sum = 0;
  for(let i = 0; i < values.length; i++){
    sum += values[i];
    if(i >= n) sum -= values[i - n];
    if(i >= n - 1) out[i] = sum / n;
  }
  return out;
}
function ema(values, n){
  const out = new Array(values.length).fill(null);
  const k = 2 / (n + 1);
  let prev = null, sum = 0;
  for(let i = 0; i < values.length; i++){
    const v = values[i];
    if(prev == null){ // semilla = SMA de los primeros n valores
      sum += v;
      if(i === n - 1){ prev = sum / n; out[i] = prev; }
      continue;
    }
    prev = v * k + prev * (1 - k);
    out[i] = prev;
  }
  return out;
}
/* EMA que tolera nulls al principio (para la senal del MACD) */
function emaSparse(values, n){
  const firstIdx = values.findIndex(v => v != null);
  if(firstIdx < 0) return values.map(() => null);
  const tail = ema(values.slice(firstIdx), n);
  return values.slice(0, firstIdx).map(() => null).concat(tail);
}
function rma(values, n){ // media de Wilder (RSI, ATR)
  const out = new Array(values.length).fill(null);
  let prev = null, sum = 0;
  for(let i = 0; i < values.length; i++){
    if(prev == null){
      sum += values[i];
      if(i === n - 1){ prev = sum / n; out[i] = prev; }
      continue;
    }
    prev = (prev * (n - 1) + values[i]) / n;
    out[i] = prev;
  }
  return out;
}
function stdev(values, n, means){
  return values.map((_, i) => {
    if(means[i] == null) return null;
    let s = 0;
    for(let j = i - n + 1; j <= i; j++) s += (values[j] - means[i]) ** 2;
    return Math.sqrt(s / n);
  });
}
function src(bars, kind){
  switch(kind){
    case 'open': return bars.map(b => b.open);
    case 'high': return bars.map(b => b.high);
    case 'low': return bars.map(b => b.low);
    case 'hl2': return bars.map(b => (b.high + b.low) / 2);
    case 'hlc3': return bars.map(b => (b.high + b.low + b.close) / 3);
    case 'ohlc4': return bars.map(b => (b.open + b.high + b.low + b.close) / 4);
    default: return bars.map(b => b.close);
  }
}
/* aplica una media a una serie con nulls al principio (p.ej. la media del RSI) */
function sparse(values, fn){
  const f = values.findIndex(v => v != null);
  if(f < 0) return values.map(() => null);
  return values.slice(0, f).map(() => null).concat(fn(values.slice(f)));
}
function wma(values, n){
  const out = new Array(values.length).fill(null), den = n * (n + 1) / 2;
  for(let i = n - 1; i < values.length; i++){ let s = 0; for(let j = 0; j < n; j++) s += values[i - j] * (n - j); out[i] = s / den; }
  return out;
}
function vwma(values, vols, n){
  const out = new Array(values.length).fill(null);
  for(let i = n - 1; i < values.length; i++){ let a = 0, b = 0; for(let j = i - n + 1; j <= i; j++){ a += values[j] * vols[j]; b += vols[j]; } out[i] = b ? a / b : values[i]; }
  return out;
}
function rsiValues(c, n){
  const gains = c.map((v, i) => i ? Math.max(0, v - c[i - 1]) : 0).slice(1);
  const losses = c.map((v, i) => i ? Math.max(0, c[i - 1] - v) : 0).slice(1);
  const ag = rma(gains, n), al = rma(losses, n);
  return [null].concat(ag.map((g, i) => g == null ? null : (al[i] === 0 ? 100 : 100 - 100 / (1 + g / al[i]))));
}
const hexA = (hex, a) => { const h = String(hex || '#000000').replace('#', ''); const n = parseInt(h.length === 3 ? h.replace(/./g, '$&$&') : h.slice(0, 6), 16);
  return 'rgba(' + (n >> 16 & 255) + ',' + (n >> 8 & 255) + ',' + (n & 255) + ',' + a + ')'; };
/* pivotes como ta.pivotlow/pivothigh de TradingView: el punto j es pivote si es el menor (mayor) de
   los lb velas a cada lado; se CONFIRMA en la vela j + lb (por eso la senal llega lb velas tarde) */
function pivots(vals, lb, low){
  const out = [];
  for(let j = lb; j + lb < vals.length; j++){
    const v = vals[j]; if(v == null) continue;
    let ok = true;
    for(let k = j - lb; k <= j + lb && ok; k++){
      if(k === j) continue;
      const w = vals[k]; if(w == null){ ok = false; break; }
      if(low ? (k < j ? w <= v : w < v) : (k < j ? w >= v : w > v)) ok = false;
    }
    if(ok) out.push(j);
  }
  return out;
}
/* lineas de divergencia: una serie con TODOS los pivotes de ese lado; en Lightweight Charts el color
   de un punto pinta el tramo que SALE de el, asi que solo se le da color al pivote que abre una
   divergencia (el resto queda transparente). Los huecos (whitespace) NO cortan la linea. */
function segSeries(bars, vals, pv, segs, color){
  const starts = new Set(segs.map(sg => sg[0]));
  return pv.map(j => ({ time: bars[j].time, value: vals[j], color: starts.has(j) ? color : 'rgba(0,0,0,0)' }));
}
function toSeries(bars, values){
  const out = [];
  for(let i = 0; i < bars.length; i++) if(values[i] != null && isFinite(values[i])) out.push({ time: bars[i].time, value: values[i] });
  return out;
}

/* ---- Medias Moviles SKILLCASH Tools: una media de cualquier tipo ---- */
const MA_TYPES = [['EMA', 'EMA'], ['SMA', 'SMA'], ['WMA', 'WMA'], ['HMA', 'HMA (Hull)'], ['SMMA', 'SMMA (RMA)'],
  ['VWMA', 'VWMA'], ['DEMA', 'DEMA'], ['TEMA', 'TEMA']];
function maOf(type, vals, vols, n){
  n = Math.max(1, Math.round(n));
  switch(type){
    case 'SMA': return sma(vals, n);
    case 'WMA': return wma(vals, n);
    case 'SMMA': return rma(vals, n);
    case 'VWMA': return vwma(vals, vols, n);
    case 'HMA': {
      const a = wma(vals, Math.max(1, Math.floor(n / 2))), b = wma(vals, n);
      return sparse(a.map((x, i) => x == null || b[i] == null ? null : 2 * x - b[i]), v => wma(v, Math.max(1, Math.round(Math.sqrt(n)))));
    }
    case 'DEMA': case 'TEMA': {
      const e1 = ema(vals, n), e2 = sparse(e1, v => ema(v, n));
      if(type === 'DEMA') return e1.map((x, i) => x == null || e2[i] == null ? null : 2 * x - e2[i]);
      const e3 = sparse(e2, v => ema(v, n));
      return e1.map((x, i) => x == null || e2[i] == null || e3[i] == null ? null : 3 * x - 3 * e2[i] + e3[i]);
    }
    default: return ema(vals, n);
  }
}
const MA_TFS = [['chart', 'Gráfico'], ['5m', '5m'], ['15m', '15m'], ['30m', '30m'], ['1h', '1H'], ['2h', '2H'], ['4h', '4H'],
  ['12h', '12H'], ['1d', '1D'], ['1w', '1S']];
const MA_COLORS = ['#2962ff', '#0c3299', '#089981', '#f5c542', '#e040fb', '#ff9800', '#ef5350', '#00bcd4', '#ffffff', '#8bc34a', '#9c27b0', '#ff5722'];
const MA_MAX = 12;
/* lo que trae la ventana por defecto: la configuracion de Juan */
const MA_DEFAULT = [
  { on: true, type: 'EMA', len: 200, tf: 'chart', color: '#2962ff', fill: true },
  { on: false, type: 'SMA', len: 200, tf: 'chart', color: '#0c3299', fill: false },
  { on: false, type: 'SMA', len: 100, tf: 'chart', color: '#089981', fill: false },
];
const maLabel = l => l.type + ' ' + l.len + (l.tf && l.tf !== 'chart' ? ' ' + ((MA_TFS.find(x => x[0] === l.tf) || [, l.tf])[1]) : '');
/* la serie "tf" mayor se lleva a las velas del grafico: cada vela toma el valor de la vela mayor que la contiene */
function mapHtf(bars, h, hv){
  const out = new Array(bars.length).fill(null);
  let j = 0;
  for(let k = 0; k < bars.length; k++){
    while(j + 1 < h.length && h[j + 1].time <= bars[k].time) j++;
    if(h[j] && h[j].time <= bars[k].time) out[k] = hv[j];
  }
  return out;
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
/* fractales de 5 velas como f_findDivs: centro c = i-2, se confirma en i */
function fractalDivs(vals, bars, top, bot, useLimits){
  const tops = [], bots = [];
  for(let c = 2; c + 2 < vals.length; c++){
    const a = vals[c - 2], b = vals[c - 1], v = vals[c], d = vals[c + 1], e = vals[c + 2];
    if([a, b, v, d, e].some(x => x == null)) continue;
    if(a < v && b < v && v > d && v > e && (!useLimits || v >= top)) tops.push(c);
    else if(a > v && b > v && v < d && v < e && (!useLimits || v <= bot)) bots.push(c);
  }
  const r = { tops, bots, bear: new Set(), bull: new Set(), hbear: new Set(), hbull: new Set(), prevBot: {} };
  for(let k = 1; k < tops.length; k++){ const c = tops[k], c0 = tops[k - 1];
    if(bars[c].high > bars[c0].high && vals[c] < vals[c0]) r.bear.add(c);
    if(bars[c].high < bars[c0].high && vals[c] > vals[c0]) r.hbear.add(c); }
  for(let k = 1; k < bots.length; k++){ const c = bots[k], c0 = bots[k - 1]; r.prevBot[c] = c0;
    if(bars[c].low < bars[c0].low && vals[c] > vals[c0]) r.bull.add(c);
    if(bars[c].low > bars[c0].low && vals[c] < vals[c0]) r.hbull.add(c); }
  return r;
}
/* linea entre fractales: el tramo que llega a un fractal con divergencia se pinta (color en el punto
   ANTERIOR, porque en Lightweight Charts el color de un punto pinta el tramo que sale de el) */
function fracLine(bars, vals, pts, isDiv, color){
  return pts.map((c, k) => ({ time: bars[c].time, value: vals[c], color: k + 1 < pts.length && isDiv(pts[k + 1]) ? color : 'rgba(0,0,0,0)' }));
}

const UP = '#26a69a', DOWN = '#ef5350';

/* Perfil de volumen (como el VPVR de TradingView): reparte el volumen de cada vela entre las
   filas de precio que toca (proporcional a cuanto de su rango cae en cada fila), separado en
   volumen de velas alcistas y bajistas. POC = fila con mas volumen; area de valor = las filas
   alrededor del POC que suman el vaPct % del volumen (se va sumando la fila vecina mas grande). */
function volumeProfile(bars, from, to, p){
  from = Math.max(0, from); to = Math.min(bars.length - 1, to);
  if(to < from) return null;
  let lo = Infinity, hi = -Infinity;
  for(let i = from; i <= to; i++){ const b = bars[i]; if(b.low < lo) lo = b.low; if(b.high > hi) hi = b.high; }
  if(!isFinite(lo) || !(hi > lo)) return null;
  const n = Math.max(2, Math.round(p.rows)), step = (hi - lo) / n;
  const up = new Float64Array(n), dn = new Float64Array(n);
  for(let i = from; i <= to; i++){
    const b = bars[i], v = b.volume || 0; if(!v) continue;
    const arr = b.close >= b.open ? up : dn;
    const r0 = Math.min(n - 1, Math.floor((b.low - lo) / step)), r1 = Math.min(n - 1, Math.floor((b.high - lo) / step));
    const range = b.high - b.low;
    if(r0 === r1 || !(range > 0)){ arr[r0] += v; continue; }
    for(let r = r0; r <= r1; r++){
      const a = Math.max(b.low, lo + r * step), z = Math.min(b.high, lo + (r + 1) * step);
      if(z > a) arr[r] += v * (z - a) / range;
    }
  }
  let poc = 0, max = 0, total = 0;
  for(let r = 0; r < n; r++){ const t = up[r] + dn[r]; total += t; if(t > max){ max = t; poc = r; } }
  let vaLo = poc, vaHi = poc, acc = max;
  const goal = total * p.vaPct / 100;
  while(acc < goal && (vaLo > 0 || vaHi < n - 1)){
    const below = vaLo > 0 ? up[vaLo - 1] + dn[vaLo - 1] : -1, above = vaHi < n - 1 ? up[vaHi + 1] + dn[vaHi + 1] : -1;
    if(above >= below){ vaHi++; acc += above; } else { vaLo--; acc += below; }
  }
  return { lo, step, n, up, dn, max, poc, vaLo, vaHi };
}

const DEFS = {
  vp: {
    name: 'Perfil de volumen (rango visible)', short: 'Perfil Vol', pane: 'main', profile: true,
    legendArgs: ['rows', 'vaPct'],
    params: [
      { key: 'rows', label: 'Número de filas', def: 70, min: 10, max: 400, group: 'Filas' },
      { key: 'mode', label: 'Volumen', type: 'select', def: 'updown', group: 'Volumen', options: [['updown', 'Compras / ventas'], ['total', 'Total']] },
      { key: 'vaPct', label: 'Área de valor (%)', def: 70, min: 10, max: 100, group: 'Volumen' },
      { key: 'span', label: 'Velas que mide', type: 'select', def: 'visible', group: 'Volumen', options: [['visible', 'En pantalla'], ['all', 'Todas las cargadas']] },
      { key: 'side', label: 'Lado', type: 'select', def: 'right', group: 'Apariencia', options: [['right', 'Derecha'], ['left', 'Izquierda']] },
      { key: 'width', label: 'Ancho (% del gráfico)', def: 30, min: 5, max: 90, group: 'Apariencia' },
      { key: 'cUp', label: 'Volumen alcista', type: 'color', def: '#b7d8e7', tab: 'style' },
      { key: 'cDn', label: 'Volumen bajista', type: 'color', def: '#3e5e8d', tab: 'style' },
      { key: 'cTot', label: 'Volumen total', type: 'color', def: '#5b8def', tab: 'style' },
      { key: 'showPoc', label: 'POC (precio con más volumen)', type: 'bool', def: true, color: 'cPoc', tab: 'style' },
      { key: 'cPoc', label: 'Color POC', type: 'color', def: '#f5c542', tab: 'style' },
      { key: 'showVa', label: 'Líneas del área de valor (VAH / VAL)', type: 'bool', def: false, color: 'cVa', tab: 'style' },
      { key: 'cVa', label: 'Color VAH / VAL', type: 'color', def: '#5b8def', tab: 'style' },
      { key: 'opIn', label: 'Opacidad dentro del área de valor (%)', def: 60, min: 5, max: 100, tab: 'style' },
      { key: 'opOut', label: 'Opacidad fuera del área de valor (%)', def: 28, min: 0, max: 100, tab: 'style' },
    ],
    plots: [],
    calc: () => ({}),
  },
  svp: {
    name: 'Perfil de volumen por sesión (día / semana / mes)', short: 'Perfil Sesión', pane: 'main', profile: 'session',
    legendArgs: ['period', 'rows'],
    params: [
      { key: 'period', label: 'Un perfil por', type: 'select', def: 'auto', group: 'Sesión', options: [['auto', 'Automático (según la temporalidad)'], ['day', 'Día'], ['week', 'Semana'], ['month', 'Mes']] },
      { key: 'rows', label: 'Filas por perfil', def: 24, min: 6, max: 120, group: 'Filas' },
      { key: 'mode', label: 'Volumen', type: 'select', def: 'updown', group: 'Volumen', options: [['updown', 'Compras / ventas'], ['total', 'Total']] },
      { key: 'vaPct', label: 'Área de valor (%)', def: 70, min: 10, max: 100, group: 'Volumen' },
      { key: 'width', label: 'Ancho (% de la sesión)', def: 70, min: 10, max: 100, group: 'Apariencia' },
      { key: 'cUp', label: 'Volumen alcista', type: 'color', def: '#b7d8e7', tab: 'style' },
      { key: 'cDn', label: 'Volumen bajista', type: 'color', def: '#3e5e8d', tab: 'style' },
      { key: 'cTot', label: 'Volumen total', type: 'color', def: '#5b8def', tab: 'style' },
      { key: 'showPoc', label: 'POC (precio con más volumen)', type: 'bool', def: true, color: 'cPoc', tab: 'style' },
      { key: 'cPoc', label: 'Color POC', type: 'color', def: '#f5c542', tab: 'style' },
      { key: 'showVa', label: 'Líneas del área de valor (VAH / VAL)', type: 'bool', def: false, color: 'cVa', tab: 'style' },
      { key: 'cVa', label: 'Color VAH / VAL', type: 'color', def: '#5b8def', tab: 'style' },
      { key: 'showBox', label: 'Recuadro de cada sesión', type: 'bool', def: true, tab: 'style' },
      { key: 'opIn', label: 'Opacidad dentro del área de valor (%)', def: 60, min: 5, max: 100, tab: 'style' },
      { key: 'opOut', label: 'Opacidad fuera del área de valor (%)', def: 28, min: 0, max: 100, tab: 'style' },
    ],
    plots: [],
    calc: () => ({}),
  },
  ethlog: {
    name: 'ETH LogReg Fine-Tuned', short: 'ETH LogReg Fine-Tuned', pane: 'main',
    legendArgs: [],
    params: [
      { key: 'basePrice', label: 'Precio de lanzamiento ($)', def: 0.16, min: 0.0001, max: 1e7, step: 0.01 },
      { key: 'baseCoeff', label: 'Coeficiente base', def: 1.7, min: -100, max: 100, step: 0.01 },
      { key: 'growthCoeff', label: 'Coeficiente de crecimiento', def: 3.22, min: -100, max: 100, step: 0.01 },
      { key: 'startYear', label: 'Año de inicio', def: 2014, min: 2009, max: 2030 },
      { key: 'startMonth', label: 'Mes de inicio', def: 12, min: 1, max: 12 },
      { key: 'startDay', label: 'Día de inicio', def: 3, min: 1, max: 31 },
      { key: 'mainMult', label: 'Multiplicador banda principal', def: 1, min: 0, max: 100, step: 0.01 },
      { key: 'upperMult', label: 'Multiplicador banda superior', def: 1.35, min: 0, max: 100, step: 0.01 },
      { key: 'lowerMult', label: 'Multiplicador banda inferior', def: 0.7, min: 0, max: 100, step: 0.01 },
      { key: 'offset', label: 'Desplazamiento ($)', def: 0, min: -1e7, max: 1e7, step: 1 },
      { key: 'showUp', label: 'Banda superior', type: 'bool', def: true, color: 'cUp', tab: 'style' },
      { key: 'cUp', label: 'Color banda superior', type: 'color', def: '#ff5252', tab: 'style' },
      { key: 'showMain', label: 'Banda principal', type: 'bool', def: true, color: 'cMain', tab: 'style' },
      { key: 'cMain', label: 'Color banda principal', type: 'color', def: '#2962ff', tab: 'style' },
      { key: 'showLo', label: 'Banda inferior', type: 'bool', def: true, color: 'cLo', tab: 'style' },
      { key: 'cLo', label: 'Color banda inferior', type: 'color', def: '#4caf50', tab: 'style' },
      { key: 'width', label: 'Grosor de las líneas', def: 2, min: 1, max: 4, tab: 'style' },
      { key: 'showT1', label: 'Trazado del gráfico (línea fina de la banda inferior)', type: 'bool', def: true, color: 'cT1', tab: 'style' },
      { key: 'cT1', label: 'Color', type: 'color', def: '#2962ff', tab: 'style' },
      { key: 'showT2', label: 'Trazado del gráfico (línea fina de la banda superior)', type: 'bool', def: true, color: 'cT2', tab: 'style' },
      { key: 'cT2', label: 'Color', type: 'color', def: '#2962ff', tab: 'style' },
      { key: 'showFill', label: 'Fondo entre las bandas', type: 'bool', def: true, color: 'cFill', tab: 'style' },
      { key: 'cFill', label: 'Color del fondo', type: 'color', def: '#4caf50', tab: 'style' },
      { key: 'fillOp', label: 'Opacidad del fondo (%)', def: 10, min: 0, max: 80, tab: 'style' },
      { key: 'labels', label: 'Etiquetas en la escala de precios', type: 'bool', def: true, tab: 'style' },
      { key: 'visMin', label: 'Minutos (1m – 59m)', type: 'bool', def: true, tab: 'vis' },
      { key: 'visHour', label: 'Horas (1H – 23H)', type: 'bool', def: true, tab: 'vis' },
      { key: 'visDay', label: 'Días', type: 'bool', def: true, tab: 'vis' },
      { key: 'visWeek', label: 'Semanas y meses', type: 'bool', def: true, tab: 'vis' },
    ],
    plots: p => [
      { key: 'up', type: 'line', color: p.cUp, width: p.width, show: 'showUp', lastValue: p.labels },
      { key: 'main', type: 'line', color: p.cMain, width: p.width, show: 'showMain', lastValue: p.labels },
      { key: 'lo', type: 'line', color: p.cLo, width: p.width, show: 'showLo', lastValue: p.labels },
      { key: 't1', type: 'line', color: p.cT1, width: 1, show: 'showT1', lastValue: p.labels },
      { key: 't2', type: 'line', color: p.cT2, width: 1, show: 'showT2', lastValue: p.labels },
    ],
    visibleOn: (p, ms) => ms < 36e5 ? p.visMin : ms < 864e5 ? p.visHour : ms < 6048e5 ? p.visDay : p.visWeek,
    fills: p => p.showFill ? [{ a: 'up', b: 'lo', ca: p.cFill, cb: p.cFill, op: p.fillOp / 100 }] : [],
    calc: (bars, p) => {
      const t0 = Date.UTC(p.startYear, p.startMonth - 1, p.startDay), yr = 1000 * 60 * 60 * 24 * 365.25;
      const reg = bars.map(b => {
        const years = Math.max(0.01, (b.time * 1000 - t0) / yr);
        return Math.exp(Math.log(p.basePrice) + p.baseCoeff + p.growthCoeff * Math.log(years));
      });
      const up = reg.map(r => r * p.upperMult + p.offset), main = reg.map(r => r * p.mainMult + p.offset), lo = reg.map(r => r * p.lowerMult + p.offset);
      return { up: toSeries(bars, up), main: toSeries(bars, main), lo: toSeries(bars, lo), t1: toSeries(bars, lo), t2: toSeries(bars, up), _raw: { up, main, lo } };
    },
  },
  vwap: {
    // valores por defecto = configuracion de Juan (dic-2026): oculto en 1D o mas, sesion, hlc3,
    // 3 bandas encendidas, colores al 70%
    name: 'VWAP (precio promedio ponderado por volumen)', short: 'VWAP', pane: 'main',
    legendArgs: ['anchor', 'src'],
    params: [
      { key: 'hideDWM', label: 'Ocultar VWAP en 1D o superior', type: 'bool', def: true, group: 'Configuración de VWAP' },
      { key: 'anchor', label: 'Periodo de referencia', type: 'select', def: 'session', group: 'Configuración de VWAP', options: [['session', 'Sesión'], ['week', 'Semana'], ['month', 'Mes'], ['quarter', 'Trimestre'], ['year', 'Año'], ['decade', 'Década'], ['century', 'Siglo']] },
      { key: 'src', label: 'Fuente', type: 'select', def: 'hlc3', group: 'Configuración de VWAP', options: [['hlc3', '(H + L + C)/3'], ['close', 'Cierre'], ['open', 'Apertura'], ['high', 'Máximo'], ['low', 'Mínimo'], ['hl2', '(H + L)/2'], ['ohlc4', '(O + H + L + C)/4']] },
      { key: 'offset', label: 'Compensación', def: 0, min: -500, max: 500, group: 'Configuración de VWAP' },
      { key: 'mode', label: 'Modo de cálculo de bandas', type: 'select', def: 'sd', group: 'Configuración de bandas', options: [['sd', 'Desviación estándar'], ['pct', 'Porcentaje']] },
      { key: 'band1', label: 'Bandas #1', type: 'bool', def: true, group: 'Configuración de bandas' },
      { key: 'mult1', label: 'Multiplicador de bandas #1', def: 1, min: 0, max: 50, step: 0.5, group: 'Configuración de bandas' },
      { key: 'band2', label: 'Bandas #2', type: 'bool', def: true, group: 'Configuración de bandas' },
      { key: 'mult2', label: 'Multiplicador de bandas #2', def: 2, min: 0, max: 50, step: 0.5, group: 'Configuración de bandas' },
      { key: 'band3', label: 'Bandas #3', type: 'bool', def: true, group: 'Configuración de bandas' },
      { key: 'mult3', label: 'Multiplicador de bandas #3', def: 3, min: 0, max: 50, step: 0.5, group: 'Configuración de bandas' },
      { key: 'sV', label: 'VWAP', type: 'bool', def: true, color: 'cV', tab: 'style' },
      { key: 'cV', label: 'Color VWAP', type: 'color', def: '#2962ff', tab: 'style' },
      { key: 'sU1', label: 'Banda superior #1', type: 'bool', def: true, color: 'cU1', tab: 'style' },
      { key: 'cU1', label: 'Color', type: 'color', def: '#4caf50', tab: 'style' },
      { key: 'sL1', label: 'Banda inferior #1', type: 'bool', def: true, color: 'cL1', tab: 'style' },
      { key: 'cL1', label: 'Color', type: 'color', def: '#4caf50', tab: 'style' },
      { key: 'sU2', label: 'Banda superior #2', type: 'bool', def: true, color: 'cU2', tab: 'style' },
      { key: 'cU2', label: 'Color', type: 'color', def: '#ffeb3b', tab: 'style' },
      { key: 'sL2', label: 'Banda inferior #2', type: 'bool', def: true, color: 'cL2', tab: 'style' },
      { key: 'cL2', label: 'Color', type: 'color', def: '#ffeb3b', tab: 'style' },
      { key: 'sU3', label: 'Banda superior #3', type: 'bool', def: true, color: 'cU3', tab: 'style' },
      { key: 'cU3', label: 'Color', type: 'color', def: '#f23645', tab: 'style' },
      { key: 'sL3', label: 'Banda inferior #3', type: 'bool', def: true, color: 'cL3', tab: 'style' },
      { key: 'cL3', label: 'Color', type: 'color', def: '#f23645', tab: 'style' },
      { key: 'lineOp', label: 'Opacidad de las líneas (%)', def: 70, min: 10, max: 100, tab: 'style' },
      { key: 'f1', label: 'Relleno bandas #1', type: 'bool', def: false, color: 'cF1', tab: 'style' },
      { key: 'cF1', label: 'Color', type: 'color', def: '#4caf50', tab: 'style' },
      { key: 'f2', label: 'Relleno bandas #2', type: 'bool', def: false, color: 'cF2', tab: 'style' },
      { key: 'cF2', label: 'Color', type: 'color', def: '#808000', tab: 'style' },
      { key: 'f3', label: 'Relleno bandas #3', type: 'bool', def: false, color: 'cF3', tab: 'style' },
      { key: 'cF3', label: 'Color', type: 'color', def: '#008080', tab: 'style' },
      { key: 'fillOp', label: 'Opacidad de los rellenos (%)', def: 5, min: 1, max: 60, tab: 'style' },
      { key: 'labels', label: 'Etiquetas en la escala de precios', type: 'bool', def: true, tab: 'style' },
      { key: 'legendVals', label: 'Valores en la línea de estado', type: 'bool', def: true, tab: 'style' },
      { key: 'visMin', label: 'Minutos (1m – 59m)', type: 'bool', def: true, tab: 'vis' },
      { key: 'visHour', label: 'Horas (1H – 23H)', type: 'bool', def: true, tab: 'vis' },
      { key: 'visDay', label: 'Días', type: 'bool', def: true, tab: 'vis' },
      { key: 'visWeek', label: 'Semanas y meses', type: 'bool', def: true, tab: 'vis' },
    ],
    plots: p => {
      const a = p.lineOp / 100, L = (key, c, show) => ({ key, type: 'line', color: hexA(p[c], a), width: 1, show, lastValue: p.labels, legend: p.legendVals });
      const out = [L('v', 'cV', 'sV')];
      [1, 2, 3].forEach(n => { if(p['band' + n]) out.push(L('u' + n, 'cU' + n, 'sU' + n), L('l' + n, 'cL' + n, 'sL' + n)); });
      return out;
    },
    visibleOn: (p, ms) => !(p.hideDWM && ms >= 864e5) && (ms < 36e5 ? p.visMin : ms < 864e5 ? p.visHour : ms < 6048e5 ? p.visDay : p.visWeek),
    fills: p => [1, 2, 3].filter(n => p['band' + n] && p['f' + n]).map(n => ({ a: 'u' + n, b: 'l' + n, ca: p['cF' + n], cb: p['cF' + n], op: p.fillOp / 100 })),
    calc: (bars, p) => {
      const ym = t => { const d = new Date(t * 1000); return [d.getUTCFullYear(), d.getUTCMonth()]; };
      const key = { session: t => Math.floor(t / 86400), week: t => Math.floor((t - 4 * 86400) / 604800), month: t => { const [y, m] = ym(t); return y * 12 + m; },
        quarter: t => { const [y, m] = ym(t); return y * 4 + Math.floor(m / 3); }, year: t => ym(t)[0], decade: t => Math.floor(ym(t)[0] / 10), century: t => Math.floor(ym(t)[0] / 100) }[p.anchor] || (t => Math.floor(t / 86400));
      const s = src(bars, p.src), n = bars.length;
      const v = new Array(n).fill(null), sd = new Array(n).fill(null);
      let pv = 0, vv = 0, pv2 = 0, k = null;
      for(let i = 0; i < n; i++){
        const kk = key(bars[i].time);
        if(kk !== k){ k = kk; pv = vv = pv2 = 0; } // periodo nuevo: el VWAP vuelve a empezar
        const vol = bars[i].volume || 0;
        pv += s[i] * vol; vv += vol; pv2 += s[i] * s[i] * vol;
        if(vv > 0){ v[i] = pv / vv; sd[i] = Math.sqrt(Math.max(0, pv2 / vv - v[i] * v[i])); }
      }
      const off = Math.round(p.offset) || 0;
      const shift = arr => off ? arr.map((_, i) => { const j = i - off; return j >= 0 && j < n ? arr[j] : null; }) : arr;
      const out = {}, raw = {};
      const put = (kk, arr) => { arr = shift(arr); raw[kk] = arr; out[kk] = toSeries(bars, arr); };
      put('v', v);
      [1, 2, 3].forEach(m => {
        if(!p['band' + m]) return;
        const mult = p['mult' + m], basis = i => p.mode === 'pct' ? v[i] * 0.01 : sd[i];
        put('u' + m, v.map((x, i) => x == null ? null : x + basis(i) * mult));
        put('l' + m, v.map((x, i) => x == null ? null : x - basis(i) * mult));
      });
      out._raw = raw;
      return out;
    },
  },
  mas: {
    name: 'Medias Móviles SKILLCASH Tools', short: 'Medias', pane: 'main', lines: true,
    params: [
      { key: 'lines', type: 'lines', def: MA_DEFAULT },
      { key: 'src', label: 'Fuente', type: 'select', def: 'close', group: 'Cálculo', options: [['close', 'Cierre'], ['open', 'Apertura'], ['high', 'Máximo'], ['low', 'Mínimo'], ['hl2', '(Máx+Mín)/2'], ['hlc3', '(Máx+Mín+Cierre)/3'], ['ohlc4', '(A+Máx+Mín+C)/4']] },
      { key: 'width', label: 'Grosor de las líneas', def: 2, min: 1, max: 4, tab: 'style' },
      { key: 'fillOp', label: 'Opacidad del relleno (%)', def: 18, min: 0, max: 80, tab: 'style' },
      { key: 'labels', label: 'Precio de cada media en la escala', type: 'bool', def: true, tab: 'style' },
      { key: 'legendVals', label: 'Valores en la leyenda', type: 'bool', def: true, tab: 'style' },
      { key: 'visMin', label: 'Minutos (1m – 59m)', type: 'bool', def: true, tab: 'vis' },
      { key: 'visHour', label: 'Horas (1H – 23H)', type: 'bool', def: true, tab: 'vis' },
      { key: 'visDay', label: 'Días', type: 'bool', def: true, tab: 'vis' },
      { key: 'visWeek', label: 'Semanas y meses', type: 'bool', def: true, tab: 'vis' },
    ],
    // una linea por cada media encendida (m0, m1...: el numero es su fila en la ventana)
    plots: p => p.lines.map((l, i) => l.on ? { key: 'm' + i, type: 'line', color: l.color, width: p.width, label: maLabel(l),
      legend: p.legendVals, lastValue: p.labels, opts: () => (l.tf && l.tf !== 'chart' ? { lineType: 1 } : {}) } : null).filter(Boolean),
    legendText: p => { const on = p.lines.filter(l => l.on); return on.length ? '' : '(sin medias encendidas)'; },
    visibleOn: (p, ms) => ms < 36e5 ? p.visMin : ms < 864e5 ? p.visHour : ms < 6048e5 ? p.visDay : p.visWeek,
    // relleno entre una media y la SIGUIENTE encendida (como "Fill 1:2" de TradingView)
    fills: p => {
      const on = p.lines.map((l, i) => ({ l, i })).filter(x => x.l.on), out = [];
      on.forEach((x, k) => { if(x.l.fill && on[k + 1]) out.push({ a: 'm' + x.i, b: 'm' + on[k + 1].i, ca: x.l.color, cb: on[k + 1].l.color }); });
      return out;
    },
    calc: (bars, p, ctx) => {
      const out = {}, raw = {};
      const vals = src(bars, p.src), vols = bars.map(b => b.volume);
      p.lines.forEach((l, i) => {
        if(!l.on) return;
        let v;
        const h = l.tf && l.tf !== 'chart' && ctx && ctx.htf ? ctx.htf(l.tf) : 'chart';
        if(h === 'chart') v = maOf(l.type, vals, vols, l.len);
        else if(!h) v = new Array(bars.length).fill(null); // la temporalidad mayor todavia esta cargando
        else v = mapHtf(bars, h, maOf(l.type, src(h, p.src), h.map(b => b.volume), l.len));
        raw['m' + i] = v; out['m' + i] = toSeries(bars, v);
      });
      out._raw = raw;
      return out;
    },
  },
  sma: {
    name: 'Media móvil simple (SMA)', short: 'SMA', pane: 'main', hidden: true,
    params: [{ key: 'length', label: 'Periodo', def: 20, min: 1, max: 500 }],
    plots: [{ key: 'v', type: 'line', color: '#f5c542', width: 2 }],
    calc: (bars, p) => ({ v: toSeries(bars, sma(src(bars), p.length)) }),
  },
  ema: {
    name: 'Media móvil exponencial (EMA)', short: 'EMA', pane: 'main', hidden: true,
    params: [{ key: 'length', label: 'Periodo', def: 21, min: 1, max: 500 }],
    plots: [{ key: 'v', type: 'line', color: '#5b8def', width: 2 }],
    calc: (bars, p) => ({ v: toSeries(bars, ema(src(bars), p.length)) }),
  },
  bb: {
    name: 'Bandas de Bollinger', short: 'BB', pane: 'main',
    params: [{ key: 'length', label: 'Periodo', def: 20, min: 2, max: 500 }, { key: 'mult', label: 'Desviaciones', def: 2, min: 0.5, max: 5, step: 0.1 }],
    plots: [{ key: 'mid', type: 'line', color: '#f39c4a', width: 1 }, { key: 'up', type: 'line', color: '#4aa8f3', width: 1 }, { key: 'lo', type: 'line', color: '#4aa8f3', width: 1 }],
    calc(bars, p){
      const c = src(bars), m = sma(c, p.length), sd = stdev(c, p.length, m);
      return {
        mid: toSeries(bars, m),
        up: toSeries(bars, m.map((v, i) => v == null ? null : v + p.mult * sd[i])),
        lo: toSeries(bars, m.map((v, i) => v == null ? null : v - p.mult * sd[i])),
      };
    },
  },
  /* RSI con divergencias (dic-2026, Juan): version propia del "RSI Divergence" de TradingView
     (kingthies, MPL 2.0) con su configuracion por defecto (periodo 6, media SMA 14, divergencias
     normales prendidas y ocultas apagadas) + zonas extremas 80-90 y 10-20 difuminadas. */
  rsi: {
    name: 'RSI con divergencias', short: 'RSI Div', pane: 'own', range: [0, 100], fullUpdate: true,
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
     WaveTrend + area MFI + RSI + Stoch RSI + divergencias, con su configuracion por defecto. NO trae
     lo que depende de OTRA temporalidad (banderas/diamantes y colores MACD de 4h), que vienen apagados. */
  marea: {
    name: 'VuManChu Cipher B + Divergences', short: 'VMC Cipher B', pane: 'own', fullUpdate: true, legendArgs: ['wtChannelLen', 'wtAverageLen', 'wtMALen'],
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
    ],
    plots: [
      { key: 'zero', type: 'line', color: 'rgba(255,255,255,0.5)', width: 1, legend: false, opts: () => ({ lastValueVisible: false }) },
      { key: 'mfiBar', type: 'histogram', legend: false, show: 'mfiShow', opts: () => ({ base: -99, lastValueVisible: false }) },
      { key: 'wt1', type: 'baseline', color: p => p.cWt1, show: 'wtShow', opts: p => { const c = hexA(p.cWt1, 0.7); return { baseValue: { type: 'price', price: 0 }, lineVisible: true, topLineColor: c, bottomLineColor: c, topFillColor1: c, topFillColor2: c, bottomFillColor1: c, bottomFillColor2: c }; } },
      { key: 'wt2', type: 'baseline', color: p => p.cWt2, show: 'wtShow', opts: p => { const c = hexA(p.cWt2, 0.75); return { baseValue: { type: 'price', price: 0 }, lineVisible: true, topLineColor: c, bottomLineColor: c, topFillColor1: c, topFillColor2: c, bottomFillColor1: c, bottomFillColor2: c }; } },
      { key: 'vwap', type: 'baseline', color: p => p.cVwap, show: 'vwapShow', legend: false, opts: p => { const c = hexA(p.cVwap, 0.28); return { baseValue: { type: 'price', price: 0 }, lineVisible: true, lineWidth: 2, topLineColor: c, bottomLineColor: c, topFillColor1: c, topFillColor2: c, bottomFillColor1: c, bottomFillColor2: c }; } },
      { key: 'mfi', type: 'baseline', color: p => p.cMfiUp, show: 'mfiShow', legend: false, opts: p => ({ baseValue: { type: 'price', price: 0 }, lineVisible: true,
        topLineColor: hexA(p.cMfiUp, 0.5), topFillColor1: hexA(p.cMfiUp, 0.5), topFillColor2: hexA(p.cMfiUp, 0.5),
        bottomLineColor: hexA(p.cMfiDn, 0.5), bottomFillColor1: hexA(p.cMfiDn, 0.5), bottomFillColor2: hexA(p.cMfiDn, 0.5) }) },
      { key: 'divBear', type: 'line', color: p => p.cBearDiv, width: 2, legend: false },
      { key: 'divBull', type: 'line', color: p => p.cBullDiv, width: 2, legend: false },
      { key: 'divBear2', type: 'line', color: p => p.cBearDiv, width: 2, legend: false },
      { key: 'divBull2', type: 'line', color: p => p.cBullDiv, width: 2, legend: false },
      { key: 'rsi', type: 'line', color: p => p.cRsiMid, width: 2, show: 'rsiShow' },
      { key: 'rsiDivBear', type: 'line', color: '#e60000', width: 1, legend: false },
      { key: 'rsiDivBull', type: 'line', color: '#38ff42', width: 1, legend: false },
      { key: 'stochK', type: 'line', color: p => hexA(p.cStochK, 0.3), width: 2, show: 'stochShow' },
      { key: 'stochD', type: 'line', color: p => hexA(p.cStochD, 0.1), width: 1, show: 'stochShow', legend: false },
      { key: 'stochDivBear', type: 'line', color: '#e60000', width: 1, legend: false },
      { key: 'stochDivBull', type: 'line', color: '#38ff42', width: 1, legend: false },
      { key: 'tc1', type: 'line', color: 'rgba(103,58,183,0.75)', width: 2, show: 'tcLine', legend: false },
      { key: 'tc2', type: 'line', color: 'rgba(255,255,255,0.5)', width: 1, show: 'tcLine', legend: false },
      { key: 'crossDots', type: 'line', legend: false, opts: () => ({ lineVisible: false, pointMarkersVisible: true, pointMarkersRadius: 3, lastValueVisible: false }) },
      { key: 'sigDots', type: 'line', legend: false, opts: () => ({ lineVisible: false, pointMarkersVisible: true, pointMarkersRadius: 3, lastValueVisible: false }) },
      { key: 'divDots', type: 'line', legend: false, opts: () => ({ lineVisible: false, pointMarkersVisible: true, pointMarkersRadius: 3.5, lastValueVisible: false }) },
      { key: 'goldDots', type: 'line', legend: false, opts: () => ({ lineVisible: false, pointMarkersVisible: true, pointMarkersRadius: 5, lastValueVisible: false }) },
    ],
    levels: p => [
      { price: p.obLevel2, color: 'rgba(255,255,255,0.15)' }, { price: p.obLevel3, color: 'rgba(255,255,255,0.08)', style: 1 },
      { price: p.osLevel2, color: 'rgba(255,255,255,0.15)' },
    ],
    calc(bars, p){
      const N = bars.length, t = i => bars[i].time;
      // ondas (WaveTrend de LazyBear)
      const s0 = src(bars, p.wtSrc);
      const esa = ema(s0, p.wtChannelLen);
      const de = sparse(esa.map((e, i) => e == null ? null : Math.abs(s0[i] - e)), v => ema(v, p.wtChannelLen));
      const ci = esa.map((e, i) => e == null || de[i] == null ? null : de[i] === 0 ? 0 : (s0[i] - e) / (0.015 * de[i]));
      const wt1 = sparse(ci, v => ema(v, p.wtAverageLen));
      const wt2 = sparse(wt1, v => sma(v, p.wtMALen));
      const vw = wt1.map((v, i) => v == null || wt2[i] == null ? null : v - wt2[i]);
      // flujo de dinero (area RSI+MFI)
      const raw = bars.map(b => b.high === b.low ? 0 : (b.close - b.open) / (b.high - b.low) * p.mfiMult);
      const mfi = sma(raw, p.mfiPeriod).map(v => v == null ? null : v - p.mfiPosY);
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
      // puntos: cruces de ondas, compra/venta en sobreventa/sobrecompra, divergencias y dorado
      const crossDots = [], sigDots = [], divDots = [], goldDots = [];
      const divAt = {};
      const addDiv = (c, value, color) => { divAt[c + ':' + value] = { time: t(c), value, color }; };
      for(let i = 1; i < N; i++){
        if(wt1[i] == null || wt2[i] == null || wt1[i - 1] == null || wt2[i - 1] == null) continue;
        const cross = Math.sign(wt1[i] - wt2[i]) !== Math.sign(wt1[i - 1] - wt2[i - 1]);
        if(!cross) continue;
        const up = wt2[i] - wt1[i] <= 0;
        crossDots.push({ time: t(i), value: wt2[i], color: hexA(wt2[i] - wt1[i] > 0 ? p.cSellDot : p.cBuyDot, 0.85) });
        if(p.wtBuyShow && up && wt2[i] <= p.osLevel) sigDots.push({ time: t(i), value: -107, color: 'rgba(63,255,0,0.5)' });
        if(p.wtSellShow && !up && wt2[i] >= p.obLevel) sigDots.push({ time: t(i), value: 105, color: 'rgba(255,0,0,0.5)' });
      }
      if(p.wtDivShow){
        new Set([...wtD.bots, ...wtD2.bots, ...rD.bots, ...sD.bots]).forEach(c => {
          const w = p.wtShowDiv && wtD.bull.has(c), w2 = p.wtShowDiv && wtD2.bull.has(c);
          if(w || w2 || (p.stochShowDiv && sD.bull.has(c)) || (p.rsiShowDiv && rD.bull.has(c)))
            addDiv(c, -106, w ? '#3fff00' : w2 ? 'rgba(63,255,0,0.4)' : '#3fff00');
        });
        new Set([...wtD.tops, ...wtD2.tops, ...rD.tops, ...sD.tops]).forEach(c => {
          const w = p.wtShowDiv && wtD.bear.has(c), w2 = p.wtShowDiv && wtD2.bear.has(c);
          if(w || w2 || (p.stochShowDiv && sD.bear.has(c)) || (p.rsiShowDiv && rD.bear.has(c)))
            addDiv(c, 106, w ? '#ff0000' : w2 ? 'rgba(255,0,0,0.4)' : '#ff0000');
        });
      }
      if(p.wtGoldShow){
        wtD.bots.forEach(c => {
          const c0 = wtD.prevBot[c], i = c + 2;
          if(c0 == null || i >= N) return;
          const bull = (p.wtShowDiv && wtD.bull.has(c)) || (p.rsiShowDiv && rD.bull.has(c));
          if(bull && wt2[c0] <= p.osLevel3 && wt2[i] > p.osLevel3 && wt2[c0] - wt2[i] <= -5 && rsi[c0] != null && rsi[c0] < 30)
            goldDots.push({ time: t(c), value: -106, color: 'rgba(226,164,0,0.85)' });
        });
      }
      Object.values(divAt).sort((a, b) => a.time - b.time || a.value - b.value).forEach(d => divDots.push(d));
      const dedupe = arr => { const m = new Map(); arr.forEach(x => m.set(x.time, x)); return [...m.values()].sort((a, b) => a.time - b.time); };
      return {
        zero: bars.map(b => ({ time: b.time, value: 0 })),
        mfiBar: mfi.map((v, i) => v == null ? null : { time: t(i), value: -95, color: hexA(v > 0 ? p.cMfiUp : p.cMfiDn, 0.25) }).filter(Boolean),
        wt1: toSeries(bars, wt1), wt2: toSeries(bars, wt2), vwap: toSeries(bars, vw), mfi: toSeries(bars, mfi),
        divBear: fracLine(bars, wt2, wtD.tops, isBear, p.cBearDiv), divBull: fracLine(bars, wt2, wtD.bots, isBull, p.cBullDiv),
        divBear2: fracLine(bars, wt2, wtD2.tops, isBear2, p.cBearDiv), divBull2: fracLine(bars, wt2, wtD2.bots, isBull2, p.cBullDiv),
        rsi: rsi.map((v, i) => v == null ? null : { time: t(i), value: v, color: hexA(v <= p.rsiOversold ? p.cRsiOs : v >= p.rsiOverbought ? p.cRsiOb : p.cRsiMid, 0.75) }).filter(Boolean),
        rsiDivBear: fracLine(bars, rsi, rD.tops, c => (p.rsiShowDiv && rD.bear.has(c)) || (p.rsiShowHiddenDiv && rHB(c)), '#e60000'),
        rsiDivBull: fracLine(bars, rsi, rD.bots, c => (p.rsiShowDiv && rD.bull.has(c)) || (p.rsiShowHiddenDiv && rHL(c)), '#38ff42'),
        stochK: toSeries(bars, kVal), stochD: toSeries(bars, dd),
        stochDivBear: fracLine(bars, kVal, sD.tops, c => (p.stochShowDiv && sD.bear.has(c)) || (p.stochShowHiddenDiv && sD.hbear.has(c)), '#e60000'),
        stochDivBull: fracLine(bars, kVal, sD.bots, c => (p.stochShowDiv && sD.bull.has(c)) || (p.stochShowHiddenDiv && sD.hbull.has(c)), '#38ff42'),
        tc1: tc, tc2: tc,
        crossDots, sigDots: dedupe(sigDots), divDots: dedupe(divDots), goldDots,
      };
    },
  },
  macd: {
    name: 'MACD', short: 'MACD', pane: 'own',
    params: [{ key: 'fast', label: 'Rápida', def: 12, min: 1, max: 200 }, { key: 'slow', label: 'Lenta', def: 26, min: 2, max: 400 }, { key: 'signal', label: 'Señal', def: 9, min: 1, max: 100 }],
    plots: [{ key: 'hist', type: 'histogram', color: UP }, { key: 'macd', type: 'line', color: '#2962ff', width: 2 }, { key: 'sig', type: 'line', color: '#ff6d00', width: 2 }],
    calc(bars, p){
      const c = src(bars), f = ema(c, p.fast), s = ema(c, p.slow);
      const m = c.map((_, i) => f[i] == null || s[i] == null ? null : f[i] - s[i]);
      const sig = emaSparse(m, p.signal);
      const h = m.map((v, i) => v == null || sig[i] == null ? null : v - sig[i]);
      const hist = [];
      for(let i = 0; i < bars.length; i++){
        if(h[i] == null) continue;
        const prev = h[i - 1];
        const color = h[i] >= 0 ? (prev != null && h[i] < prev ? '#26a69a88' : UP) : (prev != null && h[i] > prev ? '#ef535088' : DOWN);
        hist.push({ time: bars[i].time, value: h[i], color });
      }
      return { hist, macd: toSeries(bars, m), sig: toSeries(bars, sig) };
    },
  },
  atr: {
    name: 'ATR (rango verdadero medio)', short: 'ATR', pane: 'own',
    params: [{ key: 'length', label: 'Periodo', def: 14, min: 1, max: 200 }],
    plots: [{ key: 'v', type: 'line', color: '#ef5350', width: 2 }],
    calc(bars, p){
      const tr = bars.map((b, i) => i ? Math.max(b.high - b.low, Math.abs(b.high - bars[i - 1].close), Math.abs(b.low - bars[i - 1].close)) : b.high - b.low);
      return { v: toSeries(bars, rma(tr, p.length)) };
    },
  },
  stoch: {
    name: 'Estocástico', short: 'Stoch', pane: 'own',
    params: [{ key: 'k', label: '%K', def: 14, min: 1, max: 200 }, { key: 'smooth', label: 'Suavizado K', def: 3, min: 1, max: 50 }, { key: 'd', label: '%D', def: 3, min: 1, max: 50 }],
    plots: [{ key: 'k', type: 'line', color: '#2962ff', width: 2 }, { key: 'd', type: 'line', color: '#ff6d00', width: 1 }],
    levels: [80, 20],
    calc(bars, p){
      const raw = bars.map((b, i) => {
        if(i < p.k - 1) return null;
        let hi = -Infinity, lo = Infinity;
        for(let j = i - p.k + 1; j <= i; j++){ hi = Math.max(hi, bars[j].high); lo = Math.min(lo, bars[j].low); }
        return hi === lo ? 50 : (b.close - lo) / (hi - lo) * 100;
      });
      const smaSparse = (vals, n) => {
        const f = vals.findIndex(v => v != null);
        if(f < 0) return vals;
        return vals.slice(0, f).concat(sma(vals.slice(f), n));
      };
      const k = smaSparse(raw, p.smooth), d = smaSparse(k, p.d);
      return { k: toSeries(bars, k), d: toSeries(bars, d) };
    },
  },
};

window.GPIndicadores = { DEFS, UP, DOWN, hexA, volumeProfile, MA_TYPES, MA_TFS, MA_COLORS, MA_MAX, MA_DEFAULT, maLabel };
})();
