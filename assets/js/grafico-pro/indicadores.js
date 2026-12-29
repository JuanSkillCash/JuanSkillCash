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
/* ---- C3 (dic-2026): velas de "calentamiento" ----
   Las medias recursivas (EMA, RMA/Wilder, DEMA, TEMA) arrancan sembradas con una media simple y
   tardan en olvidar esa semilla: el peso que le queda despues de k velas es (1-a)^k. Se pide
   historial suficiente para que ese peso baje de 1/1000 (0,1 %) y los valores ANTERIORES no se
   dibujan (no son estables). Las formulas NO cambian. warmup(p) = velas desde el inicio de los datos
   hasta el primer valor estable. Medias simples, WMA, Bollinger, Estocastico: exactas apenas tienen
   sus n velas (no necesitan mas). */
const LN1000 = Math.log(1000);
const wEma = n => { n = Math.max(1, Math.round(n)); return n - 1 + Math.ceil(LN1000 / -Math.log(1 - 2 / (n + 1))); };
const wRma = n => { n = Math.max(1, Math.round(n)); return n <= 1 ? 0 : n - 1 + Math.ceil(LN1000 / -Math.log(1 - 1 / n)); };
function wMa(type, n){
  n = Math.max(1, Math.round(n));
  switch(type){
    case 'SMA': case 'WMA': case 'VWMA': return n - 1;
    case 'HMA': return n - 1 + Math.round(Math.sqrt(n));
    case 'SMMA': case 'RMA': return wRma(n);
    case 'DEMA': return 2 * wEma(n);
    case 'TEMA': return 3 * wEma(n);
    default: return wEma(n); // EMA
  }
}

/* periodo de referencia de la VWAP (sesion UTC, semana desde el lunes, mes...) */
function vwapKey(anchor){
  const ym = t => { const d = new Date(t * 1000); return [d.getUTCFullYear(), d.getUTCMonth()]; };
  return { session: t => Math.floor(t / 86400), week: t => Math.floor((t - 4 * 86400) / 604800), month: t => { const [y, m] = ym(t); return y * 12 + m; },
    quarter: t => { const [y, m] = ym(t); return y * 4 + Math.floor(m / 3); }, year: t => ym(t)[0], decade: t => Math.floor(ym(t)[0] / 10), century: t => Math.floor(ym(t)[0] / 100) }[anchor] || (t => Math.floor(t / 86400));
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

/* ---- Estructura del mercado (BOS / CHoCH), bloques de ordenes, maximos y minimos iguales, FVG y zonas premium /
   descuento. Reglas PROPIAS del sitio (dic-2026), escritas desde las definiciones generales de estos conceptos:
   - Giro (swing): la vela mas alta (o mas baja) de su grupo; "Velas para un giro" se reparte mitad a cada lado, asi
     que un giro se conoce media ventana despues. Estructura interna = giros de 5 velas a cada lado.
   - Ruptura: una vela CIERRA mas alla del ultimo giro que nadie habia roto. En contra de la direccion que se traia es
     CHoCH; a favor (o la primera) es BOS.
   - Bloque de ordenes: la ultima vela contraria antes del impulso que rompio, contada desde donde nacio ese impulso.
     Si esa vela fue enorme, la zona es solo su cuerpo (una mecha gigante no es una zona util).
   - FVG: hueco entre la 1.a y la 3.a vela; se quita cuando el precio lo llena.
   Devuelve objetos por INDICE de vela; los dibuja app.js. ---- */
const SMC_INT = 5;
function smcCompute(bars, p){
  const n = bars.length, tr = trueRange(bars), atr = rma(tr, 14), mean = [];
  for(let i = 0, s = 0; i < n; i++){ s += tr[i]; mean.push(s / (i + 1)); }
  const usual = i => (p.obFilter === 'range' ? mean[i] : atr[i]) || mean[i];
  const swingsOf = len => { // giros en orden de CONFIRMACION
    const hi = pivots(bars.map(b => b.high), len, false), lo = pivots(bars.map(b => b.low), len, true);
    return hi.map(i => ({ i, at: i + len, high: true, price: bars[i].high })).concat(lo.map(i => ({ i, at: i + len, high: false, price: bars[i].low })))
      .sort((a, b) => a.at - b.at || a.i - b.i);
  };
  const out = { structs: [], labels: [], eqs: [], obs: { it: [], sw: [] }, fvgs: [], trail: { top: null, bot: null, topIdx: 0, botIdx: 0, idx: 0 }, trend: { sw: 0, it: 0 }, levels: [] };
  const wants = (sel, tag) => sel === 'all' || sel === tag.toLowerCase();
  const big = Math.max(2, Math.round(p.swingLen / 2)), sw = swingsOf(big);

  /* bloque de ordenes del impulso que fue de "desde" (el giro roto) a la vela que rompio */
  const blockOf = (from, brk, bull) => {
    let o = from;
    for(let k = from; k <= brk; k++) if(bull ? bars[k].low < bars[o].low : bars[k].high > bars[o].high) o = k; // donde nacio el impulso
    let k = o; const stop = Math.max(0, o - 8);
    while(k > stop && !(bull ? bars[k].close < bars[k].open : bars[k].close > bars[k].open)) k--;
    if(!(bull ? bars[k].close < bars[k].open : bars[k].close > bars[k].open)) k = o; // no hubo vela contraria cerca
    const b = bars[k], wide = b.high - b.low > 2 * usual(k), body = Math.abs(b.close - b.open) > 0;
    return { i: k, top: wide && body ? Math.max(b.open, b.close) : b.high, bot: wide && body ? Math.min(b.open, b.close) : b.low, bull, born: brk };
  };
  const structure = (list, internal) => {
    const kind = internal ? 'it' : 'sw', live = { up: null, dn: null }, blocks = [];
    let q = 0, dir = 0;
    for(let i = 0; i < n; i++){
      while(q < list.length && list[q].at <= i){ const s = list[q++]; live[s.high ? 'up' : 'dn'] = { i: s.i, price: s.price }; }
      const b = bars[i], half = (b.high + b.low) / 2;
      for(const bull of [true, false]){
        const side = bull ? 'up' : 'dn', L = live[side];
        if(!L || !(bull ? b.close > L.price : b.close < L.price)) continue;
        if(internal && p.confluence && !(bull ? b.close > half : b.close < half)) continue; // la vela debe cerrar en la mitad del lado de la ruptura
        live[side] = null;
        const tag = dir === (bull ? -1 : 1) ? 'CHoCH' : 'BOS';
        dir = bull ? 1 : -1;
        const on = internal ? p.showInternal && wants(bull ? p.iBull : p.iBear, tag) : p.showSwing && wants(bull ? p.sBull : p.sBear, tag);
        if(on) out.structs.push({ i0: L.i, i1: i, price: L.price, tag, bull, internal });
        if(internal ? p.iob : p.sob) blocks.push(blockOf(L.i, i, bull));
      }
    }
    out.trend[kind] = dir;
    // un bloque deja de servir cuando el precio lo atraviesa del todo despues de nacer
    const alive = blocks.filter(o => { for(let i = o.born + 1; i < n; i++){ const b = bars[i], v = p.obMit === 'close' ? b.close : o.bull ? b.low : b.high; if(o.bull ? v < o.bot : v > o.top) return false; } return true; });
    const seen = new Set();
    out.obs[kind] = alive.reverse().filter(o => { const k = o.i + '|' + o.bull; if(seen.has(k)) return false; seen.add(k); return true; }).slice(0, internal ? p.iobN : p.sobN);
  };
  if(p.showInternal || p.iob) structure(swingsOf(SMC_INT), true);
  structure(sw, false);

  // nombre de cada giro grande: mas alto / mas bajo que el anterior de su lado
  let pH = null, pL = null;
  sw.forEach(s => {
    if(s.high){ out.labels.push({ i: s.i, price: s.price, high: true, tag: pH == null || s.price > pH ? 'HH' : 'LH' }); pH = s.price; }
    else { out.labels.push({ i: s.i, price: s.price, high: false, tag: pL != null && s.price < pL ? 'LL' : 'HL' }); pL = s.price; }
  });
  // extremos vigentes: desde el ultimo giro de cada lado, el punto mas lejano que se ha tocado
  const lastHi = sw.filter(s => s.high).pop(), lastLo = sw.filter(s => !s.high).pop(), T = out.trail;
  if(lastHi){ T.topIdx = lastHi.i; for(let i = lastHi.i; i < n; i++) if(bars[i].high >= bars[T.topIdx].high) T.topIdx = i; T.top = bars[T.topIdx].high; }
  if(lastLo){ T.botIdx = lastLo.i; for(let i = lastLo.i; i < n; i++) if(bars[i].low <= bars[T.botIdx].low) T.botIdx = i; T.bot = bars[T.botIdx].low; }
  T.idx = Math.min(T.top != null ? T.topIdx : n - 1, T.bot != null ? T.botIdx : n - 1);

  // iguales: dos giros cortos seguidos del mismo lado, casi al mismo precio y sin que nadie cerrara mas alla entre ellos
  if(p.eq){
    const small = swingsOf(Math.max(1, Math.round(p.eqLen)));
    [true, false].forEach(high => {
      const L = small.filter(s => s.high === high);
      for(let k = 1; k < L.length; k++){
        const a = L[k - 1], b = L[k], ref = atr[b.i] || mean[b.i];
        if(!(Math.abs(a.price - b.price) <= p.eqThr * ref)) continue;
        const lim = high ? Math.max(a.price, b.price) : Math.min(a.price, b.price); let clean = true;
        for(let i = a.i + 1; i < b.i && clean; i++) if(high ? bars[i].close > lim : bars[i].close < lim) clean = false;
        if(clean) out.eqs.push({ i0: a.i, p0: a.price, i1: b.i, p1: b.price, high });
      }
    });
    out.eqs.sort((a, b) => a.i1 - b.i1);
  }
  if(p.fvg) for(let i = 2; i < n; i++){
    const a = bars[i - 2], c = bars[i], up = c.low > a.high, dn = c.high < a.low;
    if(!up && !dn) continue;
    const top = up ? c.low : a.low, bot = up ? a.high : c.high;
    if(p.fvgAuto && top - bot < 0.25 * (atr[i] || mean[i])) continue; // huecos minimos: no dicen nada
    let open = true;
    for(let k = i + 1; k < n && open; k++) if(up ? bars[k].low <= bot : bars[k].high >= top) open = false;
    if(open) out.fvgs.push({ i0: i - 1, i1: i + p.fvgExt, top, bot, bull: up });
  }
  if(p.mode === 'present'){ // solo lo mas reciente de cada cosa
    const lastOf = (arr, keyFn) => { const m = new Map(); arr.forEach(x => m.set(keyFn(x), x)); return [...m.values()]; };
    out.structs = lastOf(out.structs, s => s.internal + '|' + s.bull);
    out.labels = lastOf(out.labels, s => s.high);
    out.eqs = lastOf(out.eqs, s => s.high);
  }
  // maximos / minimos del dia, semana y mes ANTERIORES
  [['D', p.lvD, 'session'], ['W', p.lvW, 'week'], ['M', p.lvM, 'month']].forEach(([k, on, per]) => { const r = on && prevPeriod(bars, vwapKey(per)); if(r) out.levels.push(Object.assign({ k }, r)); });
  return out;
}
const trueRange = bars => bars.map((b, i) => i ? Math.max(b.high - b.low, Math.abs(b.high - bars[i - 1].close), Math.abs(b.low - bars[i - 1].close)) : b.high - b.low);
/* maximo y minimo del periodo anterior al que esta en curso; null si no esta completo en lo cargado */
function prevPeriod(bars, key){
  const n = bars.length; if(n < 2) return null;
  const cur = key(bars[n - 1].time); let j = n - 1;
  while(j >= 0 && key(bars[j].time) === cur) j--;
  if(j < 0) return null;
  const pk = key(bars[j].time); let hiI = j, loI = j;
  while(j >= 0 && key(bars[j].time) === pk){ if(bars[j].high > bars[hiI].high) hiI = j; if(bars[j].low < bars[loI].low) loI = j; j--; }
  return j < 0 ? null : { hiI, hi: bars[hiI].high, loI, lo: bars[loI].low };
}

/* ---- Detector de Trampas: rupturas que no se sostienen. Reglas PROPIAS del sitio (dic-2026) ----
   1. Zona: cada giro (N velas a cada lado) deja una franja entre su extremo y su cuerpo, de entre 0,2 y 0,8 veces el
      movimiento normal de una vela (ATR 14). Vive "Largo de la zona" velas desde el giro.
   2. Trampa: el precio pasa el extremo de la zona y no se queda. Vale con la pura mecha (cierra adentro en la misma vela)
      o si cierra afuera y se devuelve en las siguientes "Velas para devolverse". Si no se devuelve, fue ruptura de verdad.
   3. Nota de 0 a 100: hasta 40 por el volumen contra su promedio de 20 velas, hasta 35 por que tan lejos del extremo
      cerro la vela que se devolvio y hasta 25 por cuanto se habia pasado. Sin volumen, las otras dos valen por 100.
      A = 85 o mas, B = 60 o mas, C = el resto. */
function trapCompute(bars, p){
  const n = bars.length, L = Math.max(1, Math.round(p.pivLen)), back = Math.max(0, Math.round(p.back));
  const V = bars.map(b => b.volume || 0), avg = sma(V, 20), hasVol = V.some(v => v > 0);
  const atr = rma(trueRange(bars), 14), mid = i => atr[i] || (bars[i].high - bars[i].low) || Math.abs(bars[i].close) * 1e-4;
  const clamp = (v, a, b) => Math.min(b, Math.max(a, v)), zones = [], signals = [];
  const mk = (j, up) => {
    const b = bars[j], a = mid(j), edge = up ? b.high : b.low, body = up ? b.high - Math.max(b.open, b.close) : Math.min(b.open, b.close) - b.low;
    const h = clamp(body, 0.2 * a, 0.8 * a);
    return { res: up, i0: j, conf: j + L, top: up ? edge : edge + h, bot: up ? edge - h : edge, end: j + Math.round(p.zoneLen), active: true, stop: null, out: null, far: null };
  };
  const born = {};
  pivots(bars.map(b => b.high), L, false).forEach(j => { (born[j + L] = born[j + L] || []).push(mk(j, true)); });
  pivots(bars.map(b => b.low), L, true).forEach(j => { (born[j + L] = born[j + L] || []).push(mk(j, false)); });
  let live = [];
  for(let i = 0; i < n; i++){
    const c = bars[i];
    for(const z of live){
      const edge = z.res ? z.top : z.bot, past = z.res ? c.high - edge : edge - c.low, closedOut = z.res ? c.close > edge : c.close < edge;
      if(z.out == null && i > z.end && p.stopExpired){ z.active = false; continue; }
      if(past > 0) z.far = Math.max(z.far || 0, past);
      if(closedOut){
        if(z.out == null) z.out = i;
        if(i - z.out >= back){ z.active = false; z.stop = z.out; z.broken = true; } // se quedo afuera: ruptura de verdad
        continue;
      }
      if(!(z.far > 0)) continue;
      // se paso y ya cerro de vuelta: trampa
      const from = z.out == null ? i : z.out, rng = c.high - c.low;
      let vr = null;
      if(hasVol) for(let k = from; k <= i; k++) if(avg[k]) vr = Math.max(vr || 0, V[k] / avg[k]);
      const sVol = vr == null ? 0 : clamp((vr - 0.8) / Math.max(0.1, p.volMult - 0.8), 0, 1) * 40;
      const sBack = (rng > 0 ? clamp((z.res ? c.high - c.close : c.close - c.low) / rng, 0, 1) : 0.5) * 35;
      const sFar = clamp(z.far / mid(i) / 0.6, 0, 1) * 25;
      const pts = Math.round(vr == null ? (sBack + sFar) / 60 * 100 : sVol + sBack + sFar);
      signals.push({ i, time: c.time, bear: z.res, rank: pts >= 85 ? 'A' : pts >= 60 ? 'B' : 'C', pts, price: z.res ? c.high : c.low, top: z.top, bot: z.bot, vr, bars: i - from });
      z.active = false; z.stop = i; z.trap = true;
    }
    live = live.filter(z => z.active);
    if(born[i]) born[i].forEach(z => { zones.push(z); live.push(z); });
  }
  return { zones, signals, hasVol };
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
    ],
    plots: p => [
      { key: 'up', type: 'line', color: p.cUp, width: p.width, show: 'showUp', lastValue: p.labels },
      { key: 'main', type: 'line', color: p.cMain, width: p.width, show: 'showMain', lastValue: p.labels },
      { key: 'lo', type: 'line', color: p.cLo, width: p.width, show: 'showLo', lastValue: p.labels },
      { key: 't1', type: 'line', color: p.cT1, width: 1, show: 'showT1', lastValue: p.labels },
      { key: 't2', type: 'line', color: p.cT2, width: 1, show: 'showT2', lastValue: p.labels },
    ],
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
      { key: 'anchor', label: 'Periodo de referencia', type: 'select', def: 'session', group: 'Configuración de VWAP', options: [['session', 'Sesión'], ['week', 'Semana'], ['month', 'Mes'], ['quarter', 'Trimestre'], ['year', 'Año'], ['decade', 'Década'], ['century', 'Siglo'],
        ['earnings', 'Ganancias (sin datos corporativos)', true], ['dividends', 'Dividendos (sin datos corporativos)', true], ['splits', 'Splits (sin datos corporativos)', true]] },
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
    ],
    plots: p => {
      const a = p.lineOp / 100, L = (key, c, show) => ({ key, type: 'line', color: hexA(p[c], a), width: 1, show, lastValue: p.labels, legend: p.legendVals });
      const out = [L('v', 'cV', 'sV')];
      [1, 2, 3].forEach(n => { if(p['band' + n]) out.push(L('u' + n, 'cU' + n, 'sU' + n), L('l' + n, 'cL' + n, 'sL' + n)); });
      return out;
    },
    visibleOn: (p, ms) => !(p.hideDWM && ms >= 864e5),
    fills: p => [1, 2, 3].filter(n => p['band' + n] && p['f' + n]).map(n => ({ a: 'u' + n, b: 'l' + n, ca: p['cF' + n], cb: p['cF' + n], op: p.fillOp / 100 })),
    /* C3: el primer periodo cargado suele estar incompleto (empieza a la mitad): su VWAP no es el
       real. Se dibuja desde el primer cambio de periodo. Solo sesion/semana/mes: en periodos largos
       (trimestre, ano...) esconderlo dejaria la linea casi vacia; ahi se mantiene como antes. */
    stableFrom: (bars, p) => {
      if(!['session', 'week', 'month'].includes(p.anchor) || !bars.length) return 0;
      const key = vwapKey(p.anchor), k0 = key(bars[0].time);
      for(let i = 1; i < bars.length; i++) if(key(bars[i].time) !== k0) return i;
      return bars.length;
    },
    calc: (bars, p) => {
      // Ganancias / Dividendos / Splits: las fuentes gratuitas que usa el grafico NO dan eventos corporativos.
      // No se simulan: el indicador avisa y no dibuja (en TradingView salen de su proveedor de datos de bolsa).
      if(['earnings', 'dividends', 'splits'].includes(p.anchor)) return { _notice: 'sin datos de ' + ({ earnings: 'ganancias', dividends: 'dividendos', splits: 'splits' })[p.anchor] + ' en esta fuente' };
      // como el original ("No volume is provided by the data vendor."): sin volumen no hay VWAP
      if(bars.length && !bars.some(b => b.volume > 0)) return { _notice: 'esta fuente no da volumen: no se puede calcular' };
      const key = vwapKey(p.anchor);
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
  smc: {
    // valores por defecto = configuracion de Juan (sus capturas, dic-2026)
    name: 'Smart Money Concepts', short: 'Smart Money Concepts', pane: 'main', profile: 'smc',
    legendArgs: [],
    params: [
      { key: 'mode', label: 'Modo', type: 'select', def: 'historical', group: 'Smart Money Concepts', options: [['historical', 'Histórico (todo)'], ['present', 'Presente (solo lo último)']] },
      { key: 'style', label: 'Estilo', type: 'select', def: 'colored', group: 'Smart Money Concepts', options: [['colored', 'A color'], ['mono', 'Monocromático']] },
      { key: 'showInternal', label: 'Mostrar estructura interna', type: 'bool', def: true, group: 'Estructura interna' },
      { key: 'iBull', label: 'Estructura alcista', type: 'select', def: 'all', group: 'Estructura interna', options: [['all', 'Todo'], ['bos', 'BOS'], ['choch', 'CHoCH']] },
      { key: 'ciBull', label: 'Color alcista interna', type: 'color', def: '#2962ff', group: 'Estructura interna' },
      { key: 'iBear', label: 'Estructura bajista', type: 'select', def: 'all', group: 'Estructura interna', options: [['all', 'Todo'], ['bos', 'BOS'], ['choch', 'CHoCH']] },
      { key: 'ciBear', label: 'Color bajista interna', type: 'color', def: '#ec407a', group: 'Estructura interna' },
      { key: 'confluence', label: 'Exigir cierre fuerte en la ruptura', type: 'bool', def: false, group: 'Estructura interna' },
      { key: 'iSize', label: 'Tamaño de etiquetas internas', type: 'select', def: 'tiny', group: 'Estructura interna', options: [['tiny', 'Diminuto'], ['small', 'Pequeño'], ['normal', 'Normal']] },
      { key: 'showSwing', label: 'Mostrar estructura principal', type: 'bool', def: true, group: 'Estructura principal' },
      { key: 'sBull', label: 'Estructura alcista', type: 'select', def: 'all', group: 'Estructura principal', options: [['all', 'Todo'], ['bos', 'BOS'], ['choch', 'CHoCH']] },
      { key: 'csBull', label: 'Color alcista principal', type: 'color', def: '#089981', group: 'Estructura principal' },
      { key: 'sBear', label: 'Estructura bajista', type: 'select', def: 'all', group: 'Estructura principal', options: [['all', 'Todo'], ['bos', 'BOS'], ['choch', 'CHoCH']] },
      { key: 'csBear', label: 'Color bajista principal', type: 'color', def: '#f23645', group: 'Estructura principal' },
      { key: 'sSize', label: 'Tamaño de etiquetas', type: 'select', def: 'small', group: 'Estructura principal', options: [['tiny', 'Diminuto'], ['small', 'Pequeño'], ['normal', 'Normal']] },
      { key: 'showSwings', label: 'Nombrar cada giro (HH / HL / LH / LL)', type: 'bool', def: false, group: 'Estructura principal' },
      { key: 'swingLen', label: 'Velas para un giro (mitad a cada lado)', def: 50, min: 10, max: 300, group: 'Estructura principal' },
      { key: 'strongWeak', label: 'Máximo / mínimo fuerte y débil', type: 'bool', def: true, group: 'Estructura principal' },
      { key: 'iob', label: 'Order blocks internos', type: 'bool', def: true, group: 'Order blocks' },
      { key: 'iobN', label: 'Cuántos order blocks internos', def: 5, min: 1, max: 20, group: 'Order blocks' },
      { key: 'sob', label: 'Order blocks principales', type: 'bool', def: false, group: 'Order blocks' },
      { key: 'sobN', label: 'Cuántos order blocks principales', def: 5, min: 1, max: 20, group: 'Order blocks' },
      { key: 'obFilter', label: 'Vela enorme = solo su cuerpo, según', type: 'select', def: 'atr', group: 'Order blocks', options: [['atr', 'ATR (14)'], ['range', 'Rango medio de lo cargado']] },
      { key: 'obMit', label: 'Se quita cuando lo atraviesa', type: 'select', def: 'hl', group: 'Order blocks', options: [['hl', 'La mecha'], ['close', 'El cierre']] },
      { key: 'cIobBull', label: 'OB interno alcista', type: 'color', def: '#3179f5', group: 'Order blocks' },
      { key: 'cIobBear', label: 'OB interno bajista', type: 'color', def: '#f77c80', group: 'Order blocks' },
      { key: 'cSobBull', label: 'OB alcista', type: 'color', def: '#1848cc', group: 'Order blocks' },
      { key: 'cSobBear', label: 'OB bajista', type: 'color', def: '#b22833', group: 'Order blocks' },
      { key: 'obOp', label: 'Opacidad de los order blocks (%)', def: 20, min: 5, max: 80, group: 'Order blocks' },
      { key: 'eq', label: 'Máximos / mínimos iguales (EQH / EQL)', type: 'bool', def: true, group: 'EQH / EQL' },
      { key: 'eqLen', label: 'Velas de confirmación', def: 3, min: 1, max: 50, group: 'EQH / EQL' },
      { key: 'eqThr', label: 'Diferencia permitida (parte del ATR)', def: 0.1, min: 0, max: 0.5, step: 0.1, group: 'EQH / EQL' },
      { key: 'eqSize', label: 'Tamaño de etiqueta', type: 'select', def: 'tiny', group: 'EQH / EQL', options: [['tiny', 'Diminuto'], ['small', 'Pequeño'], ['normal', 'Normal']] },
      { key: 'fvg', label: 'Fair Value Gaps (FVG)', type: 'bool', def: false, group: 'Fair Value Gaps' },
      { key: 'fvgAuto', label: 'Ignorar huecos muy pequeños', type: 'bool', def: true, group: 'Fair Value Gaps' },
      { key: 'cFvgBull', label: 'FVG alcista', type: 'color', def: '#00ff68', group: 'Fair Value Gaps' },
      { key: 'cFvgBear', label: 'FVG bajista', type: 'color', def: '#ff0008', group: 'Fair Value Gaps' },
      { key: 'fvgExt', label: 'Extender FVG (velas)', def: 1, min: 0, max: 100, group: 'Fair Value Gaps' },
      { key: 'lvD', label: 'Máximo / mínimo del día anterior', type: 'bool', def: false, color: 'cLvD', group: 'Máximos y mínimos de otras temporalidades' },
      { key: 'cLvD', label: 'Color', type: 'color', def: '#2157f3', group: 'Máximos y mínimos de otras temporalidades' },
      { key: 'lvW', label: 'Máximo / mínimo de la semana anterior', type: 'bool', def: false, color: 'cLvW', group: 'Máximos y mínimos de otras temporalidades' },
      { key: 'cLvW', label: 'Color', type: 'color', def: '#2157f3', group: 'Máximos y mínimos de otras temporalidades' },
      { key: 'lvM', label: 'Máximo / mínimo del mes anterior', type: 'bool', def: false, color: 'cLvM', group: 'Máximos y mínimos de otras temporalidades' },
      { key: 'cLvM', label: 'Color', type: 'color', def: '#2157f3', group: 'Máximos y mínimos de otras temporalidades' },
      { key: 'lvStyle', label: 'Estilo de esas líneas', type: 'select', def: 'solid', group: 'Máximos y mínimos de otras temporalidades', options: [['solid', 'Continua'], ['dashed', 'Guiones'], ['dotted', 'Puntos']] },
      { key: 'zones', label: 'Zonas premium / descuento', type: 'bool', def: false, group: 'Zonas premium y descuento' },
      { key: 'cPrem', label: 'Zona premium', type: 'color', def: '#f23645', group: 'Zonas premium y descuento' },
      { key: 'cEqui', label: 'Zona de equilibrio', type: 'color', def: '#878b94', group: 'Zonas premium y descuento' },
      { key: 'cDisc', label: 'Zona de descuento', type: 'color', def: '#089981', group: 'Zonas premium y descuento' },
      { key: 'showBoxes', label: 'Recuadros', type: 'bool', def: true, tab: 'style' },
      { key: 'showLabels', label: 'Etiquetas', type: 'bool', def: true, tab: 'style' },
      { key: 'showLines', label: 'Líneas', type: 'bool', def: true, tab: 'style' },
    ],
    plots: [],
    calc: () => ({}),
  },
  trap: {
    name: 'Detector de Trampas (rupturas falsas)', short: 'Trampas', pane: 'main', profile: 'trap',
    legendArgs: ['pivLen', 'zoneLen', 'volMult'],
    params: [
      { key: 'pivLen', label: 'Velas a cada lado de un giro', def: 10, min: 1, max: 50, group: 'Cómo se detecta' },
      { key: 'segs', label: 'Suavidad del degradado', def: 10, min: 1, max: 30, group: 'Cómo se detecta' },
      { key: 'zoneLen', label: 'Largo de la zona (velas)', def: 50, min: 2, max: 1000, group: 'Cómo se detecta' },
      { key: 'stopExpired', label: 'Dejar de vigilar cuando la zona vence', type: 'bool', def: true, group: 'Cómo se detecta' },
      { key: 'back', label: 'Velas para devolverse', def: 2, min: 0, max: 20, group: 'Cómo se detecta' },
      { key: 'volMult', label: 'Volumen alto = tantas veces el promedio', def: 1.5, min: 1, max: 10, step: 0.1, group: 'Cómo se detecta' },
      { key: 'labelSize', label: 'Tamaño de las etiquetas', type: 'select', def: 'small', group: 'Señales en el gráfico', options: [['auto', 'Automático'], ['tiny', 'Diminuto'], ['small', 'Pequeño'], ['normal', 'Normal'], ['large', 'Grande'], ['huge', 'Enorme']] },
      { key: 'cRes', label: 'Zona de arriba', type: 'color', def: '#f23645', group: 'Colores' },
      { key: 'cSup', label: 'Zona de abajo', type: 'color', def: '#089981', group: 'Colores' },
      { key: 'cA', label: 'Nota A', type: 'color', def: '#ffd54f', group: 'Colores' },
      { key: 'cB', label: 'Nota B', type: 'color', def: '#4fc3f7', group: 'Colores' },
      { key: 'cC', label: 'Nota C', type: 'color', def: '#b0bec5', group: 'Colores' },
      { key: 'showDash', label: 'Mostrar tablero', type: 'bool', def: true, group: 'Tablero' },
      { key: 'dashPos', label: 'Posición del tablero', type: 'select', def: 'top_right', group: 'Tablero', options: [['top_left', 'Arriba izquierda'], ['top_center', 'Arriba centro'], ['top_right', 'Arriba derecha'],
        ['middle_left', 'Centro izquierda'], ['middle_center', 'Centro'], ['middle_right', 'Centro derecha'], ['bottom_left', 'Abajo izquierda'], ['bottom_center', 'Abajo centro'], ['bottom_right', 'Abajo derecha']] },
      { key: 'dashSize', label: 'Tamaño del tablero', type: 'select', def: 'small', group: 'Tablero', options: [['tiny', 'Diminuto'], ['small', 'Pequeño'], ['normal', 'Normal'], ['large', 'Grande']] },
      { key: 'dashRows', label: 'Trampas en el tablero', def: 5, min: 1, max: 20, group: 'Tablero' },
      { key: 'cTblBg', label: 'Fondo de la tabla', type: 'color', def: '#0e1218', group: 'Colores del tablero' },
      { key: 'cTblHead', label: 'Texto del encabezado', type: 'color', def: '#ffffff', group: 'Colores del tablero' },
      { key: 'cTblBorder', label: 'Borde de la tabla', type: 'color', def: '#2a2e39', group: 'Colores del tablero' },
      { key: 'cTblBull', label: 'Texto trampa abajo', type: 'color', def: '#26a69a', group: 'Colores del tablero' },
      { key: 'cTblBear', label: 'Texto trampa arriba', type: 'color', def: '#ef5350', group: 'Colores del tablero' },
      { key: 'cTblAge', label: 'Texto de la antigüedad', type: 'color', def: '#b2b5be', group: 'Colores del tablero' },
    ],
    alerts: [['bearTrap', 'Trampa arriba (cualquier nota)', 'Pasó una zona de arriba y se devolvió'], ['bullTrap', 'Trampa abajo (cualquier nota)', 'Pasó una zona de abajo y se devolvió'],
      ['bearA', 'Trampa arriba con nota A', 'Con volumen, buen regreso y buen recorrido'], ['bullA', 'Trampa abajo con nota A', 'Con volumen, buen regreso y buen recorrido']],
    warmup: () => 20,
    calc: (bars, p) => {
      const r = trapCompute(bars, p), sg = r.signals;
      return { _trap: r, _notice: r.hasVol || !bars.length ? null : 'sin volumen: la nota sale solo de las mechas',
        _sig: { bearTrap: sg.filter(x => x.bear).map(x => x.time), bullTrap: sg.filter(x => !x.bear).map(x => x.time),
          bearA: sg.filter(x => x.bear && x.rank === 'A').map(x => x.time), bullA: sg.filter(x => !x.bear && x.rank === 'A').map(x => x.time) } };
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
    ],
    // una linea por cada media encendida (m0, m1...: el numero es su fila en la ventana)
    plots: p => p.lines.map((l, i) => l.on ? { key: 'm' + i, type: 'line', color: l.color, width: p.width, label: maLabel(l),
      legend: p.legendVals, lastValue: p.labels, opts: () => (l.tf && l.tf !== 'chart' ? { lineType: 1 } : {}) } : null).filter(Boolean),
    legendText: p => { const on = p.lines.filter(l => l.on); return on.length ? '' : '(sin medias encendidas)'; },
    // relleno entre una media y la SIGUIENTE encendida (como "Fill 1:2" de TradingView)
    fills: p => {
      const on = p.lines.map((l, i) => ({ l, i })).filter(x => x.l.on), out = [];
      on.forEach((x, k) => { if(x.l.fill && on[k + 1]) out.push({ a: 'm' + x.i, b: 'm' + on[k + 1].i, ca: x.l.color, cb: on[k + 1].l.color }); });
      return out;
    },
    warmup: p => Math.max(0, ...p.lines.filter(l => l.on && (!l.tf || l.tf === 'chart')).map(l => wMa(l.type, l.len))),
    calc: (bars, p, ctx) => {
      const out = {}, raw = {};
      const vals = src(bars, p.src), vols = bars.map(b => b.volume);
      p.lines.forEach((l, i) => {
        if(!l.on) return;
        let v;
        const h = l.tf && l.tf !== 'chart' && ctx && ctx.htf ? ctx.htf(l.tf, wMa(l.type, l.len)) : 'chart';
        if(h === 'chart') v = maOf(l.type, vals, vols, l.len);
        else if(!h) v = new Array(bars.length).fill(null); // la temporalidad mayor todavia esta cargando
        else {
          // C3: en la temporalidad mayor, los valores antes del calentamiento no se usan
          const hv = maOf(l.type, src(h, p.src), h.map(b => b.volume), l.len), w = wMa(l.type, l.len);
          v = mapHtf(bars, h, hv.map((x, j) => j < w && !(ctx.htfComplete && ctx.htfComplete(l.tf)) ? null : x));
        }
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
    name: 'Media móvil exponencial (EMA)', short: 'EMA', pane: 'main', hidden: true, warmup: p => wEma(p.length),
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
  macd: {
    name: 'MACD', short: 'MACD', pane: 'own', warmup: p => wEma(p.slow) + wEma(p.signal),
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
    name: 'ATR (rango verdadero medio)', short: 'ATR', pane: 'own', warmup: p => 1 + wRma(p.length),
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

/* parametros que vienen de afuera (un enlace compartido, una alerta que vigila el servidor): solo valores validos. Los colores se escriben en la
   pagina, asi que un texto que no sea un color se cambia por el normal. */
const COLOR_OK = c => typeof c === 'string' && /^(#[0-9a-f]{3,8}|rgba?\([\d\s.,%]{3,40}\))$/i.test(c);
function limpiaParams(type, raw){
  const def = Object.prototype.hasOwnProperty.call(DEFS, type) ? DEFS[type] : null; if(!def) return null;
  const src_ = raw && typeof raw === 'object' ? raw : {}, out = {}, entre = (v, a, b, d) => { const n = +v; return v == null || v === '' || !isFinite(n) ? d : Math.min(b == null ? 1e6 : b, Math.max(a == null ? -1e6 : a, n)); };
  def.params.forEach(p => {
    const v = src_[p.key]; if(v == null) return;
    if(p.type === 'bool') out[p.key] = !!v;
    else if(p.type === 'color') out[p.key] = COLOR_OK(v) ? v : p.def;
    else if(p.type === 'select') out[p.key] = p.options.some(o => String(o[0]) === String(v)) ? String(v) : p.def;
    else if(p.type === 'lines') out[p.key] = (Array.isArray(v) ? v : p.def).slice(0, MA_MAX).filter(l => l && typeof l === 'object').map((l, i) => ({ on: !!l.on, type: MA_TYPES.some(t => t[0] === l.type) ? l.type : 'EMA', len: Math.round(entre(l.len, 1, 5000, 50)),
      tf: /^(chart|\d{1,3}[mhdw]|1M)$/.test(l.tf) ? l.tf : 'chart', color: COLOR_OK(l.color) ? l.color : MA_COLORS[i % MA_COLORS.length], fill: !!l.fill }));
    else out[p.key] = entre(v, p.min, p.max, p.def);
  });
  return out;
}

window.GPIndicadores = { limpiaParams, COLOR_OK, trapCompute, DEFS, UP, DOWN, hexA, volumeProfile, smcCompute, MA_TYPES, MA_TFS, MA_COLORS, MA_MAX, MA_DEFAULT, maLabel,
  /* piezas para los otros archivos de indicadores (indicadores-osc.js, indicadores-mas.js) */
  _h: { sma, ema, emaSparse, rma, stdev, src, sparse, wma, vwma, rsiValues, pivots, toSeries, mapHtf, vwapKey, maOf, wEma, wRma, wMa } };
})();
