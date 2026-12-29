/* Grafico Pro - MAS INDICADORES (dic-2026). Se carga despues de indicadores.js y suma sus definiciones a la misma
   lista (mismo formato: ver el comienzo de ese archivo). Cada definicion trae ademas "info": [categoria, descripcion,
   palabras para buscarla], que es lo que muestra la biblioteca.
   Formulas publicas de siempre (Wilder, bandas, canales, momentum...) escritas aqui desde cero.
   Extras de este archivo:
   - _boxes: cajas sobre las velas [{ i0, i1, top, bot, color, label }] (las pinta boxesPrimitive de app.js).
   - En plots: big (dinero grande: 4.19B), fmt(v) (texto propio) y noScale (no estira la escala del precio).
   - ahead(p): velas de mas hacia la derecha que trae _raw (la nube de Ichimoku); solo se dibuja, no crea velas.
   - ctx.ext(dato, fuente): interes abierto, liquidaciones, funding, largos/cortos y compras/ventas (derivados.js). */
(function(){
'use strict';
const G = window.GPIndicadores, { hexA } = G;
const { sma, ema, rma, stdev, src, sparse, rsiValues, toSeries, vwapKey, wEma, wRma } = G._h;
const NO = 'rgba(0,0,0,0)';

/* ---------- ayudas ---------- */
const N = (key, label, def, min, max, step, group) => { const o = { key, label, def, min, max }; if(step) o.step = step; if(group) o.group = group; return o; };
const B = (key, label, def, group) => { const o = { key, label, type: 'bool', def }; if(group) o.group = group; return o; };
const S = (key, label, def, options, group) => { const o = { key, label, type: 'select', def, options }; if(group) o.group = group; return o; };
const C = (key, label, def) => ({ key, label, type: 'color', def, tab: 'style' });
const SRC = [['close', 'Cierre'], ['open', 'Apertura'], ['high', 'Máximo'], ['low', 'Mínimo'], ['hl2', '(Máx+Mín)/2'], ['hlc3', '(Máx+Mín+Cierre)/3'], ['ohlc4', '(A+M+M+C)/4']];
const line = (key, color, width, extra) => Object.assign({ key, type: 'line', color, width: width || 1 }, extra);
const dots = r => () => ({ lineVisible: false, pointMarkersVisible: true, pointMarkersRadius: r, lastValueVisible: false });
const tr = bars => bars.map((b, i) => i ? Math.max(b.high - b.low, Math.abs(b.high - bars[i - 1].close), Math.abs(b.low - bars[i - 1].close)) : b.high - b.low);
const atrOf = (bars, n) => rma(tr(bars), n);
const colored = (bars, vals, color) => { const out = []; vals.forEach((v, i) => { if(v != null && isFinite(v)) out.push({ time: bars[i].time, value: v, color: color(v, i) }); }); return out; };
const hiLo = (bars, n, i) => { let h = -Infinity, l = Infinity; for(let j = i - n + 1; j <= i; j++){ h = Math.max(h, bars[j].high); l = Math.min(l, bars[j].low); } return [h, l]; };
const map2 = (a, b, f) => a.map((v, i) => v == null || b[i] == null ? null : f(v, b[i], i));
const noVol = bars => bars.length && !bars.some(b => b.volume > 0) ? 'esta fuente no da volumen' : null;
/* cruces de a contra b (o contra un numero) para las alertas */
function cruces(bars, a, b){
  const up = [], dn = [], at = i => typeof b === 'number' ? b : b[i];
  for(let i = 1; i < bars.length; i++){
    if(a[i] == null || a[i - 1] == null || at(i) == null || at(i - 1) == null) continue;
    if(a[i - 1] <= at(i - 1) && a[i] > at(i)) up.push(bars[i].time); else if(a[i - 1] >= at(i - 1) && a[i] < at(i)) dn.push(bars[i].time);
  }
  return { up, dn };
}

/* ---------- calculos con memoria (salen tambien en las pruebas) ---------- */
function supertrend(bars, n, mult){
  const atr = atrOf(bars, n), v = new Array(bars.length).fill(null), dir = new Array(bars.length).fill(0);
  let hi = null, lo = null, d = 1;
  for(let i = 0; i < bars.length; i++){
    if(atr[i] == null) continue;
    const m = (bars[i].high + bars[i].low) / 2, u = m + mult * atr[i], l = m - mult * atr[i], pc = i ? bars[i - 1].close : bars[i].close;
    const h2 = hi == null || u < hi || pc > hi ? u : hi, l2 = lo == null || l > lo || pc < lo ? l : lo; // cada banda solo se acerca al precio
    if(d === 1 && bars[i].close < l2) d = -1; else if(d === -1 && bars[i].close > h2) d = 1;
    hi = h2; lo = l2; dir[i] = d; v[i] = d === 1 ? lo : hi;
  }
  return { v, dir };
}
function psar(bars, step, inc, max){
  const v = new Array(bars.length).fill(null), dir = new Array(bars.length).fill(0);
  if(bars.length < 2) return { v, dir };
  let up = bars[1].close >= bars[0].close, af = step, ep = up ? bars[0].high : bars[0].low, s = up ? bars[0].low : bars[0].high;
  for(let i = 1; i < bars.length; i++){
    s += af * (ep - s);
    const p1 = bars[i - 1], p2 = bars[Math.max(0, i - 2)], b = bars[i];
    s = up ? Math.min(s, p1.low, p2.low) : Math.max(s, p1.high, p2.high); // nunca dentro de las dos velas anteriores
    if(up ? b.low < s : b.high > s){ up = !up; s = ep; ep = up ? b.high : b.low; af = step; }
    else if(up ? b.high > ep : b.low < ep){ ep = up ? b.high : b.low; af = Math.min(max, af + inc); }
    v[i] = s; dir[i] = up ? 1 : -1;
  }
  return { v, dir };
}
function dmi(bars, n, smooth){
  const dp = [0], dm = [0];
  for(let i = 1; i < bars.length; i++){ const u = bars[i].high - bars[i - 1].high, d = bars[i - 1].low - bars[i].low; dp.push(u > d && u > 0 ? u : 0); dm.push(d > u && d > 0 ? d : 0); }
  const t = rma(tr(bars).slice(1), n), cut = a => [null].concat(rma(a.slice(1), n)), T = [null].concat(t), P = cut(dp), M = cut(dm);
  const plus = map2(P, T, (a, b) => b ? a / b * 100 : 0), minus = map2(M, T, (a, b) => b ? a / b * 100 : 0);
  const dx = map2(plus, minus, (a, b) => a + b ? Math.abs(a - b) / (a + b) * 100 : 0);
  return { plus, minus, adx: sparse(dx, x => rma(x, smooth)) };
}
/* zigzag: solo giros que se movieron al menos "pct" %. El ultimo tramo todavia puede cambiar */
function zigzag(bars, pct){
  const out = []; if(!bars.length) return out;
  let dir = 0, hi = 0, lo = 0;
  for(let i = 1; i < bars.length; i++){
    const b = bars[i];
    if(dir >= 0){
      if(b.high > bars[hi].high) hi = i;
      else if(b.low <= bars[hi].high * (1 - pct / 100)){ out.push({ i: hi, p: bars[hi].high, high: true }); dir = -1; lo = i; continue; }
    }
    if(dir <= 0){
      if(b.low < bars[lo].low) lo = i;
      else if(b.high >= bars[lo].low * (1 + pct / 100)){ out.push({ i: lo, p: bars[lo].low, high: false }); dir = 1; hi = i; }
    }
  }
  if(dir === 1) out.push({ i: hi, p: bars[hi].high, high: true, open: true }); else if(dir === -1) out.push({ i: lo, p: bars[lo].low, high: false, open: true });
  return out;
}
/* niveles de cada periodo con el maximo, minimo y cierre del ANTERIOR */
const PIV = {
  classic: (H, L, C0) => { const P = (H + L + C0) / 3; return { p: P, r1: 2 * P - L, s1: 2 * P - H, r2: P + H - L, s2: P - H + L, r3: H + 2 * (P - L), s3: L - 2 * (H - P) }; },
  fib: (H, L, C0) => { const P = (H + L + C0) / 3, R = H - L; return { p: P, r1: P + 0.382 * R, s1: P - 0.382 * R, r2: P + 0.618 * R, s2: P - 0.618 * R, r3: P + R, s3: P - R }; },
  cam: (H, L, C0) => { const P = (H + L + C0) / 3, R = (H - L) * 1.1; return { p: P, r1: C0 + R / 12, s1: C0 - R / 12, r2: C0 + R / 6, s2: C0 - R / 6, r3: C0 + R / 4, s3: C0 - R / 4 }; },
};
/* recorre los periodos: fn(anterior, desde, hasta). El primero cargado puede venir incompleto y no cuenta */
function periodos(bars, key, fn){
  let i = 0, prev = null, k = 0;
  while(i < bars.length){
    const kk = key(bars[i].time); let j = i, hi = -Infinity, lo = Infinity;
    while(j < bars.length && key(bars[j].time) === kk){ hi = Math.max(hi, bars[j].high); lo = Math.min(lo, bars[j].low); j++; }
    if(prev) fn(prev, i, j - 1);
    prev = k++ ? { hi, lo, c: bars[j - 1].close } : null; i = j;
  }
}
const paso = bars => { let m = Infinity; for(let i = Math.max(1, bars.length - 50); i < bars.length; i++) m = Math.min(m, bars[i].time - bars[i - 1].time); return m; };
const PER = [['auto', 'Automático'], ['session', 'Día'], ['week', 'Semana'], ['month', 'Mes'], ['year', 'Año']];
const perDe = (p, bars) => p !== 'auto' ? p : (s => s < 3600 ? 'session' : s < 14400 ? 'week' : s < 86400 ? 'month' : 'year')(paso(bars));

/* ---------- derivados: una fila por vela y el aviso de donde salen ---------- */
function deriv(bars, ctx, kind, srcSel, keys, how){
  const e = ctx && ctx.ext ? ctx.ext(kind, srcSel) : { state: 'none', rows: [] };
  if(e.state !== 'ok') return { notice: e.state === 'loading' ? 'cargando…' : 'sin datos para este activo', cols: keys.map(() => bars.map(() => null)) };
  return { notice: e.from, from: e.from, src: e.src, cols: window.GPDerivados.porVela(bars, ctx.ms(), e.rows, keys, how) };
}
const FTE = L => [['auto', 'Automática']].concat(L);

const M = {
  /* ================================ tendencia ================================ */
  supertrend: {
    name: 'Supertrend', short: 'Supertrend', pane: 'main', fullUpdate: true, warmup: p => wRma(p.length) + 20,
    info: ['trend', 'Una línea que sigue al precio: verde debajo si sube, roja encima si baja.', 'super trend tendencia atr seguimiento stop'],
    params: [N('length', 'Periodo ATR', 10, 1, 200), N('mult', 'Factor', 3, 0.1, 20, 0.1), C('cUp', 'Tendencia al alza', '#26a69a'), C('cDn', 'Tendencia a la baja', '#ef5350')],
    legendArgs: ['length', 'mult'],
    plots: p => [line('v', p.cUp, 2)],
    alerts: [['up', 'Pasa a tendencia al alza', 'La línea cambia a verde'], ['dn', 'Pasa a tendencia a la baja', 'La línea cambia a rojo']],
    calc(bars, p){
      const r = supertrend(bars, Math.round(p.length), p.mult), flip = i => i + 1 < bars.length && r.dir[i + 1] !== r.dir[i];
      const ch = d => bars.filter((b, i) => i && r.dir[i] === d && r.dir[i - 1] === -d).map(b => b.time);
      return { v: colored(bars, r.v, (v, i) => flip(i) ? NO : r.dir[i] > 0 ? p.cUp : p.cDn), _raw: { v: r.v }, _sig: { up: ch(1), dn: ch(-1) } };
    },
  },
  ichimoku: {
    name: 'Nube de Ichimoku', short: 'Ichimoku', pane: 'main',
    info: ['trend', 'Nube de soporte y resistencia proyectada hacia adelante, con sus líneas de giro.', 'ichimoku kinko hyo nube kumo tenkan kijun senkou chikou'],
    params: [N('conv', 'Línea de conversión', 9, 1, 200), N('base', 'Línea base', 26, 1, 300), N('spanB', 'Línea B de la nube', 52, 1, 500), N('disp', 'Desplazamiento', 26, 0, 200),
      C('cA', 'Nube al alza', '#26a69a'), C('cB', 'Nube a la baja', '#ef5350'), N('fillOp', 'Opacidad de la nube (%)', 14, 0, 80)].map(x => x.key === 'fillOp' ? Object.assign(x, { tab: 'style' }) : x),
    legendArgs: ['conv', 'base', 'spanB', 'disp'], ahead: p => Math.round(p.disp),
    plots: p => [line('t', '#2962ff', 1, { label: 'Conversión' }), line('k', '#b71c1c', 1, { label: 'Base' }), line('a', p.cA, 1, { legend: false, label: 'Nube A' }), line('b', p.cB, 1, { legend: false, label: 'Nube B' }), line('lag', '#43a047', 1, { legend: false, label: 'Atrasada' })],
    fills: p => [{ a: 'a', b: 'b', ca: p.cA, cb: p.cB, op: p.fillOp / 100, edge: true }],
    alerts: [['up', 'Conversión cruza arriba de la base', ''], ['dn', 'Conversión cruza debajo de la base', '']],
    calc(bars, p){
      const mid = n => bars.map((b, i) => { if(i < n - 1) return null; const [h, l] = hiLo(bars, n, i); return (h + l) / 2; });
      const t = mid(Math.round(p.conv)), k = mid(Math.round(p.base)), sb = mid(Math.round(p.spanB)), d = Math.round(p.disp), pad = new Array(d).fill(null);
      const a = pad.concat(map2(t, k, (x, y) => (x + y) / 2)), b = pad.concat(sb), n = bars.length, x = cruces(bars, t, k);
      return { t: toSeries(bars, t), k: toSeries(bars, k), a: toSeries(bars, a.slice(0, n)), b: toSeries(bars, b.slice(0, n)),
        lag: toSeries(bars, bars.map((_, i) => i + d < n ? bars[i + d].close : null)), _raw: { a, b }, _sig: x };
    },
  },
  psar: {
    name: 'SAR parabólico', short: 'SAR', pane: 'main', fullUpdate: true, warmup: () => 60,
    info: ['trend', 'Puntos que acompañan al precio y saltan de lado cuando gira. Sirven para mover el stop.', 'parabolic sar puntos stop giro'],
    params: [N('start', 'Inicio', 0.02, 0.001, 1, 0.01), N('inc', 'Aumento', 0.02, 0.001, 1, 0.01), N('max', 'Máximo', 0.2, 0.01, 1, 0.01), C('cUp', 'Al alza', '#26a69a'), C('cDn', 'A la baja', '#ef5350')],
    legendArgs: ['start', 'inc', 'max'],
    plots: p => [Object.assign(line('v', p.cUp), { opts: dots(1.6) })],
    alerts: [['up', 'Gira al alza', ''], ['dn', 'Gira a la baja', '']],
    calc(bars, p){
      const r = psar(bars, p.start, p.inc, p.max), ch = d => bars.filter((b, i) => i > 1 && r.dir[i] === d && r.dir[i - 1] === -d).map(b => b.time);
      return { v: colored(bars, r.v, (v, i) => r.dir[i] > 0 ? p.cUp : p.cDn), _sig: { up: ch(1), dn: ch(-1) } };
    },
  },
  adx: {
    name: 'ADX y direccional (DMI)', short: 'ADX', pane: 'own', warmup: p => wRma(p.length) + wRma(p.smooth),
    info: ['trend', 'Qué tan fuerte es la tendencia (ADX) y quién manda: compradores (+DI) o vendedores (−DI).', 'adx dmi di fuerza tendencia direccional wilder'],
    params: [N('length', 'Periodo DI', 14, 1, 200), N('smooth', 'Suavizado ADX', 14, 1, 200)],
    plots: [line('adx', '#f5c542', 2, { label: 'ADX' }), line('plus', '#26a69a', 1, { label: '+DI' }), line('minus', '#ef5350', 1, { label: '−DI' })],
    levels: [25],
    alerts: [['up', '+DI cruza arriba de −DI', ''], ['dn', '+DI cruza debajo de −DI', ''], ['fuerte', 'ADX pasa de 25', 'Empieza a haber tendencia']],
    calc(bars, p){
      const r = dmi(bars, Math.round(p.length), Math.round(p.smooth)), x = cruces(bars, r.plus, r.minus);
      return { adx: toSeries(bars, r.adx), plus: toSeries(bars, r.plus), minus: toSeries(bars, r.minus), _sig: { up: x.up, dn: x.dn, fuerte: cruces(bars, r.adx, 25).up } };
    },
  },
  aroon: {
    name: 'Aroon', short: 'Aroon', pane: 'own', range: [-5, 105],
    info: ['trend', 'Hace cuánto fue el último máximo y el último mínimo: 100 = recién.', 'aroon maximo minimo tendencia'],
    params: [N('length', 'Periodo', 14, 1, 300)],
    plots: [line('up', '#f5c542', 1, { label: 'Arriba' }), line('dn', '#5b8def', 1, { label: 'Abajo' })], levels: [70, 30],
    alerts: [['up', 'Arriba cruza a abajo', ''], ['dn', 'Abajo cruza a arriba', '']],
    calc(bars, p){
      const n = Math.round(p.length), u = [], d = [];
      bars.forEach((_, i) => {
        if(i < n){ u.push(null); d.push(null); return; }
        let h = i, l = i; for(let j = i; j >= i - n; j--){ if(bars[j].high > bars[h].high) h = j; if(bars[j].low < bars[l].low) l = j; }
        u.push((n - (i - h)) / n * 100); d.push((n - (i - l)) / n * 100);
      });
      return { up: toSeries(bars, u), dn: toSeries(bars, d), _sig: cruces(bars, u, d) };
    },
  },
  linreg: {
    name: 'Canal de regresión lineal', short: 'Regresión', pane: 'main', fullUpdate: true,
    info: ['trend', 'La recta que mejor sigue las últimas velas, con un canal a cada lado.', 'regresion lineal canal recta tendencia'],
    params: [N('length', 'Velas', 100, 5, 2000), N('mult', 'Desviaciones', 2, 0.1, 10, 0.1), S('src', 'Fuente', 'close', SRC)],
    legendArgs: ['length', 'mult'],
    plots: [line('mid', '#f5c542', 1), line('up', '#5b8def', 1), line('lo', '#5b8def', 1)],
    calc(bars, p){
      const n = Math.min(bars.length, Math.round(p.length)), c = src(bars, p.src), i0 = bars.length - n;
      if(n < 3) return { mid: [], up: [], lo: [] };
      let sx = 0, sy = 0, sxx = 0, sxy = 0; for(let i = 0; i < n; i++){ const y = c[i0 + i]; sx += i; sy += y; sxx += i * i; sxy += i * y; }
      const b = (n * sxy - sx * sy) / (n * sxx - sx * sx), a = (sy - b * sx) / n;
      let e = 0; for(let i = 0; i < n; i++) e += (c[i0 + i] - a - b * i) ** 2;
      const sd = Math.sqrt(e / n), pts = k => [0, n - 1].map(i => ({ time: bars[i0 + i].time, value: a + b * i + k * p.mult * sd }));
      return { mid: pts(0), up: pts(1), lo: pts(-1) };
    },
  },
  /* ================================ volatilidad ================================ */
  keltner: {
    name: 'Canales de Keltner', short: 'Keltner', pane: 'main', warmup: p => Math.max(wEma(p.length), wRma(p.atr)),
    info: ['volat', 'Media con un canal según el ATR. Junto a Bollinger ayuda a ver cuándo se aprieta el precio.', 'keltner canal atr media squeeze'],
    params: [N('length', 'Periodo de la media', 20, 1, 500), N('mult', 'Multiplicador', 2, 0.1, 20, 0.1), N('atr', 'Periodo ATR', 10, 1, 200)],
    plots: [line('mid', '#5b8def', 1), line('up', '#3fb8ff', 1), line('lo', '#3fb8ff', 1)], fills: () => [{ a: 'up', b: 'lo', ca: '#3fb8ff', cb: '#3fb8ff', op: 0.05 }],
    calc(bars, p){
      const m = ema(src(bars), Math.round(p.length)), a = atrOf(bars, Math.round(p.atr)), up = map2(m, a, (x, y) => x + p.mult * y), lo = map2(m, a, (x, y) => x - p.mult * y);
      return { mid: toSeries(bars, m), up: toSeries(bars, up), lo: toSeries(bars, lo), _raw: { up, lo } };
    },
  },
  donchian: {
    name: 'Canales de Donchian', short: 'Donchian', pane: 'main',
    info: ['volat', 'El máximo y el mínimo de las últimas velas. Romperlos es la idea de las "tortugas".', 'donchian canal maximo minimo ruptura tortugas'],
    params: [N('length', 'Periodo', 20, 1, 500)],
    plots: [line('up', '#3fb8ff', 1), line('lo', '#3fb8ff', 1), line('mid', '#f39c4a', 1)], fills: () => [{ a: 'up', b: 'lo', ca: '#3fb8ff', cb: '#3fb8ff', op: 0.05 }],
    alerts: [['up', 'Nuevo máximo del canal', 'La vela pasa el máximo anterior'], ['dn', 'Nuevo mínimo del canal', 'La vela pasa el mínimo anterior']],
    calc(bars, p){
      const n = Math.round(p.length), up = [], lo = []; bars.forEach((_, i) => { if(i < n - 1){ up.push(null); lo.push(null); return; } const [h, l] = hiLo(bars, n, i); up.push(h); lo.push(l); });
      return { up: toSeries(bars, up), lo: toSeries(bars, lo), mid: toSeries(bars, map2(up, lo, (a, b) => (a + b) / 2)), _raw: { up, lo },
        _sig: { up: bars.filter((b, i) => i && up[i - 1] != null && b.high > up[i - 1]).map(b => b.time), dn: bars.filter((b, i) => i && lo[i - 1] != null && b.low < lo[i - 1]).map(b => b.time) } };
    },
  },
  hv: {
    name: 'Volatilidad histórica', short: 'Volatilidad', pane: 'own',
    info: ['volat', 'Cuánto se ha movido el precio, llevado a un año (%).', 'volatilidad historica anual desviacion'],
    params: [N('length', 'Periodo', 20, 2, 500)], plots: [line('v', '#c86dd7', 2)],
    calc(bars, p){
      const n = Math.round(p.length), r = bars.map((b, i) => i && bars[i - 1].close > 0 && b.close > 0 ? Math.log(b.close / bars[i - 1].close) : 0), y = Math.sqrt(365 * 86400 / paso(bars)) * 100;
      const m = sma(r, n), s = stdev(r, n, m);
      return { v: toSeries(bars, s.map((v, i) => v == null || i < n ? null : v * Math.sqrt(n / (n - 1)) * y)) };
    },
  },
  bbw: {
    name: 'Ancho de Bollinger', short: 'Ancho BB', pane: 'own',
    info: ['volat', 'Qué tan abiertas están las bandas: muy bajo = el precio está quieto y suele venir movimiento.', 'bollinger width ancho squeeze compresion'],
    params: [N('length', 'Periodo', 20, 2, 500), N('mult', 'Desviaciones', 2, 0.1, 10, 0.1)], plots: [line('v', '#4aa8f3', 2)],
    calc(bars, p){ const c = src(bars), n = Math.round(p.length), m = sma(c, n), s = stdev(c, n, m); return { v: toSeries(bars, map2(m, s, (a, b) => a ? 2 * p.mult * b / a * 100 : null)) }; },
  },
  /* ================================ osciladores ================================ */
  cci: {
    name: 'CCI', short: 'CCI', pane: 'own', info: ['osc', 'Qué tan lejos está el precio de su promedio. Más de 100 o menos de −100 = estirado.', 'cci commodity channel index canal materias primas'],
    params: [N('length', 'Periodo', 20, 2, 500), S('src', 'Fuente', 'hlc3', SRC)], legendArgs: ['length'],
    plots: [line('v', '#2962ff', 2)], levels: [100, 0, -100], bands: () => [{ from: -100, to: 100, color: 'rgba(33,150,243,.07)' }],
    alerts: [['up', 'Sale de sobreventa (cruza −100 hacia arriba)', ''], ['dn', 'Sale de sobrecompra (cruza 100 hacia abajo)', '']],
    calc(bars, p){
      const c = src(bars, p.src), n = Math.round(p.length), m = sma(c, n);
      const v = m.map((x, i) => { if(x == null) return null; let d = 0; for(let j = i - n + 1; j <= i; j++) d += Math.abs(c[j] - x); d /= n; return d ? (c[i] - x) / (0.015 * d) : 0; });
      return { v: toSeries(bars, v), _sig: { up: cruces(bars, v, -100).up, dn: cruces(bars, v, 100).dn } };
    },
  },
  willr: {
    name: 'Williams %R', short: '%R', pane: 'own', range: [-100, 0], info: ['osc', 'Dónde cierra el precio dentro de su rango reciente, de −100 a 0.', 'williams r percent range sobrecompra sobreventa'],
    params: [N('length', 'Periodo', 14, 1, 500)], plots: [line('v', '#c86dd7', 2)], levels: [-20, -80],
    calc(bars, p){ const n = Math.round(p.length); return { v: toSeries(bars, bars.map((b, i) => { if(i < n - 1) return null; const [h, l] = hiLo(bars, n, i); return h === l ? -50 : (b.close - h) / (h - l) * 100; })) }; },
  },
  stochrsi: {
    name: 'RSI estocástico', short: 'Stoch RSI', pane: 'own', range: [-5, 105], warmup: p => wRma(p.rsi) + p.stoch + p.k + p.d,
    info: ['osc', 'El estocástico aplicado al RSI: más rápido y nervioso que el RSI solo.', 'stochastic rsi estocastico sobrecompra sobreventa'],
    params: [N('k', 'K', 3, 1, 100), N('d', 'D', 3, 1, 100), N('rsi', 'Periodo RSI', 14, 1, 200), N('stoch', 'Periodo estocástico', 14, 1, 200), S('src', 'Fuente', 'close', SRC)], legendArgs: ['k', 'd', 'rsi', 'stoch'],
    plots: [line('k', '#2962ff', 1), line('d', '#ff6d00', 1)], levels: [80, 20],
    alerts: [['up', 'K cruza arriba de D', ''], ['dn', 'K cruza debajo de D', '']],
    calc(bars, p){
      const r = rsiValues(src(bars, p.src), Math.round(p.rsi)), n = Math.round(p.stoch);
      const raw = r.map((v, i) => { if(i < n || r[i - n + 1] == null) return null; let h = -Infinity, l = Infinity; for(let j = i - n + 1; j <= i; j++){ h = Math.max(h, r[j]); l = Math.min(l, r[j]); } return h === l ? 0 : (v - l) / (h - l) * 100; });
      const k = sparse(raw, x => sma(x, Math.round(p.k))), d = sparse(k, x => sma(x, Math.round(p.d)));
      return { k: toSeries(bars, k), d: toSeries(bars, d), _sig: cruces(bars, k, d) };
    },
  },
  roc: {
    name: 'Momentum / ROC', short: 'Momentum', pane: 'own', info: ['osc', 'Cuánto cambió el precio contra hace N velas, en % o en precio.', 'momentum roc rate of change velocidad impulso'],
    params: [N('length', 'Periodo', 10, 1, 500), S('mode', 'Medir en', 'pct', [['pct', 'Porcentaje'], ['abs', 'Precio']])], plots: [line('v', '#2962ff', 2)], levels: [0],
    calc(bars, p){ const n = Math.round(p.length); return { v: toSeries(bars, bars.map((b, i) => { if(i < n) return null; const a = bars[i - n].close; return p.mode === 'abs' ? b.close - a : a ? (b.close / a - 1) * 100 : null; })) }; },
  },
  ao: {
    name: 'Awesome Oscillator', short: 'AO', pane: 'own', info: ['osc', 'Diferencia entre un promedio corto y uno largo del punto medio de las velas.', 'awesome oscillator ao impulso histograma'],
    params: [N('fast', 'Rápida', 5, 1, 200), N('slow', 'Lenta', 34, 2, 500), C('cUp', 'Creciendo', '#26a69a'), C('cDn', 'Bajando', '#ef5350')], legendArgs: ['fast', 'slow'],
    plots: p => [{ key: 'v', type: 'histogram', color: p.cUp }], levels: [0], alerts: [['up', 'Cruza cero hacia arriba', ''], ['dn', 'Cruza cero hacia abajo', '']],
    calc(bars, p){ const m = src(bars, 'hl2'), v = map2(sma(m, Math.round(p.fast)), sma(m, Math.round(p.slow)), (a, b) => a - b); return { v: colored(bars, v, (x, i) => i && v[i - 1] != null && x < v[i - 1] ? p.cDn : p.cUp), _sig: cruces(bars, v, 0) }; },
  },
  trix: {
    name: 'TRIX', short: 'TRIX', pane: 'own', warmup: p => 3 * wEma(p.length), info: ['osc', 'Velocidad de una media suavizada tres veces: quita el ruido.', 'trix triple media exponencial'],
    params: [N('length', 'Periodo', 18, 1, 200), N('sig', 'Señal', 9, 1, 100)], plots: [line('v', '#f23645', 2), line('s', '#5b8def', 1, { label: 'Señal' })], levels: [0],
    calc(bars, p){
      const n = Math.round(p.length), e1 = ema(src(bars), n), e2 = sparse(e1, x => ema(x, n)), e3 = sparse(e2, x => ema(x, n)), v = e3.map((x, i) => x == null || !e3[i - 1] ? null : (x / e3[i - 1] - 1) * 1e4), s = sparse(v, x => sma(x, Math.round(p.sig)));
      return { v: toSeries(bars, v), s: toSeries(bars, s), _sig: cruces(bars, v, s) };
    },
  },
  /* ================================ volumen ================================ */
  volma: {
    name: 'Volumen con promedio', short: 'Volumen + media', pane: 'own', info: ['vol', 'El volumen en su propio panel con su promedio; las velas con volumen alto se resaltan.', 'volumen relativo promedio media rvol'],
    params: [N('length', 'Promedio', 20, 1, 500), N('mult', 'Resaltar si pasa de (veces)', 2, 1, 20, 0.1), C('cUp', 'Vela que sube', '#26a69a'), C('cDn', 'Vela que baja', '#ef5350')], legendArgs: ['length'],
    plots: p => [{ key: 'v', type: 'histogram', color: p.cUp, big: true }, line('ma', '#f5c542', 1, { label: 'Promedio', big: true })],
    alerts: [['alto', 'Volumen alto', 'Pasa el número de veces elegido']],
    calc(bars, p){
      const V = bars.map(b => b.volume || 0), m = sma(V, Math.round(p.length)), hot = i => m[i] && V[i] >= m[i] * p.mult;
      return { v: colored(bars, V, (v, i) => hexA(bars[i].close >= bars[i].open ? p.cUp : p.cDn, hot(i) ? 1 : 0.45)), ma: toSeries(bars, m), _notice: noVol(bars), _sig: { alto: bars.filter((b, i) => hot(i)).map(b => b.time) } };
    },
  },
  obv: {
    name: 'OBV (volumen acumulado)', short: 'OBV', pane: 'own', info: ['vol', 'Suma el volumen cuando sube y lo resta cuando baja: muestra si el volumen acompaña al precio.', 'obv on balance volume acumulado'],
    params: [N('ma', 'Media (0 = sin media)', 0, 0, 500)],
    plots: p => [line('v', '#2962ff', 2, { big: true })].concat(p.ma > 0 ? [line('m', '#f5c542', 1, { label: 'Media' })] : []),
    calc(bars, p){ let s = 0; const v = bars.map((b, i) => { if(i) s += b.close > bars[i - 1].close ? b.volume : b.close < bars[i - 1].close ? -b.volume : 0; return s; }); return { v: toSeries(bars, v), m: p.ma > 0 ? toSeries(bars, sma(v, Math.round(p.ma))) : [], _notice: noVol(bars) }; },
  },
  mfi: {
    name: 'Flujo de dinero (MFI)', short: 'MFI', pane: 'own', range: [0, 100], info: ['vol', 'Como el RSI, pero contando también el volumen. De 0 a 100.', 'money flow index flujo dinero rsi volumen'],
    params: [N('length', 'Periodo', 14, 1, 500)], plots: [line('v', '#c86dd7', 2)], levels: [80, 20], bands: () => [{ from: 20, to: 80, color: 'rgba(126,87,194,.07)' }],
    calc(bars, p){
      const t = src(bars, 'hlc3'), n = Math.round(p.length), up = t.map((v, i) => i && v > t[i - 1] ? v * bars[i].volume : 0), dn = t.map((v, i) => i && v < t[i - 1] ? v * bars[i].volume : 0); let u = 0, d = 0;
      const v = t.map((_, i) => { u += up[i]; d += dn[i]; if(i >= n){ u -= up[i - n]; d -= dn[i - n]; } return i < n ? null : d <= 1e-12 * u || d <= 0 ? (u > 0 ? 100 : 50) : 100 - 100 / (1 + Math.max(0, u) / d); });
      return { v: toSeries(bars, v), _notice: noVol(bars) };
    },
  },
  cmf: {
    name: 'Chaikin Money Flow', short: 'CMF', pane: 'own', info: ['vol', 'Si el volumen entra cerca de los máximos (positivo) o de los mínimos (negativo).', 'chaikin money flow cmf acumulacion distribucion'],
    params: [N('length', 'Periodo', 20, 1, 500)], plots: [line('v', '#43a047', 2)], levels: [0],
    calc(bars, p){
      const n = Math.round(p.length), f = bars.map(b => b.high === b.low ? 0 : ((b.close - b.low) - (b.high - b.close)) / (b.high - b.low) * b.volume), a = sma(f, n), v = sma(bars.map(b => b.volume), n);
      return { v: toSeries(bars, map2(a, v, (x, y) => y ? x / y : 0)), _notice: noVol(bars) };
    },
  },
  delta: {
    name: 'Delta: compras contra ventas', short: 'Delta', pane: 'own', fullUpdate: true, info: ['deriv', 'Cuánto se compró menos cuánto se vendió a mercado en cada vela (datos de Binance).', 'delta volumen comprador vendedor taker agresivo order flow'],
    params: [S('fte', 'Fuente', 'auto', FTE([['bns', 'Binance Spot'], ['bn', 'Binance Futuros']])), S('mode', 'Mostrar en', 'usd', [['usd', 'Dólares'], ['base', 'Monedas'], ['pct', '% del volumen']]), C('cUp', 'Más compras', '#26a69a'), C('cDn', 'Más ventas', '#ef5350')], legendArgs: [],
    plots: p => [{ key: 'v', type: 'histogram', color: p.cUp, big: p.mode !== 'pct' }], levels: [0],
    alerts: [['up', 'Pasa a más compras que ventas', ''], ['dn', 'Pasa a más ventas que compras', '']],
    calc(bars, p, ctx){
      const d = deriv(bars, ctx, 'delta', p.fte, ['vol', 'buy'], 'sum'), v = map2(d.cols[0], d.cols[1], (a, b, i) => { const x = 2 * b - a; return p.mode === 'pct' ? (a ? x / a * 100 : 0) : p.mode === 'usd' ? x * bars[i].close : x; });
      return { v: colored(bars, v, x => x >= 0 ? p.cUp : p.cDn), _notice: d.notice, _sig: cruces(bars, v, 0) };
    },
  },
  cvd: {
    name: 'CVD: delta acumulado', short: 'CVD', pane: 'own', fullUpdate: true, info: ['deriv', 'La suma de compras menos ventas a mercado. Si el precio sube y esto baja, ojo (datos de Binance).', 'cvd cumulative volume delta acumulado divergencia order flow'],
    params: [S('fte', 'Fuente', 'auto', FTE([['bns', 'Binance Spot'], ['bn', 'Binance Futuros']])), S('anchor', 'Empezar de cero cada', 'none', [['none', 'Nunca'], ['session', 'Día'], ['week', 'Semana'], ['month', 'Mes']]), S('mode', 'Mostrar en', 'usd', [['usd', 'Dólares'], ['base', 'Monedas']])], legendArgs: [], legendText: p => ({ session: 'Día', week: 'Semana', month: 'Mes' })[p.anchor] || '',
    plots: [line('v', '#3fb8ff', 2, { big: true })],
    calc(bars, p, ctx){
      const d = deriv(bars, ctx, 'delta', p.fte, ['vol', 'buy'], 'sum'), key = p.anchor === 'none' ? () => 0 : vwapKey(p.anchor); let s = 0, k = null;
      const v = bars.map((b, i) => { const kk = key(b.time); if(kk !== k){ k = kk; s = 0; } if(d.cols[0][i] == null || d.cols[1][i] == null) return null; const x = 2 * d.cols[1][i] - d.cols[0][i]; s += p.mode === 'usd' ? x * b.close : x; return s; });
      return { v: toSeries(bars, v), _notice: d.notice };
    },
  },
  /* ================================ derivados ================================ */
  oi: {
    name: 'Interés abierto', short: 'Interés abierto', pane: 'own', fullUpdate: true, info: ['deriv', 'Cuánto dinero hay en posiciones abiertas de futuros. Sube = entra dinero nuevo.', 'open interest oi interes abierto futuros posiciones'],
    params: [S('fte', 'Fuente', 'auto', FTE([['gate', 'Gate'], ['bn', 'Binance Futuros (últimos 30 días)'], ['byb', 'Bybit']])), S('view', 'Mostrar', 'total', [['total', 'Total en dólares'], ['chg', 'Cambio por vela (%)']]), C('cUp', 'Sube', '#26a69a'), C('cDn', 'Baja', '#ef5350')], legendArgs: [],
    plots: p => p.view === 'chg' ? [{ key: 'h', type: 'histogram', color: p.cUp, label: '%' }] : [line('v', '#f5c542', 2, { big: true })],
    calc(bars, p, ctx){
      const d = deriv(bars, ctx, 'oi', p.fte, ['oi', 'oiq'], 'last'), v = d.cols[0].map((x, i) => x != null ? x : d.cols[1][i] != null ? d.cols[1][i] * bars[i].close : null);
      const raw = d.cols[1].some(x => x != null) ? d.cols[1] : v; // el cambio de Bybit se mide en monedas: asi el precio no lo mueve
      return p.view === 'chg' ? { h: colored(bars, raw.map((x, i) => x == null || !raw[i - 1] ? null : (x / raw[i - 1] - 1) * 100), x => x >= 0 ? p.cUp : p.cDn), _notice: d.notice } : { v: toSeries(bars, v), _notice: d.notice };
    },
  },
  liqs: {
    name: 'Liquidaciones', short: 'Liquidaciones', pane: 'own', fullUpdate: true, info: ['deriv', 'Dólares de posiciones cerradas a la fuerza: cortos hacia arriba, largos hacia abajo (datos de Gate).', 'liquidaciones liquidations longs shorts largos cortos cascada'],
    params: [C('cS', 'Cortos liquidados', '#26a69a'), C('cL', 'Largos liquidados', '#ef5350')], legendArgs: [],
    plots: p => [{ key: 's', type: 'histogram', color: p.cS, label: 'Cortos', big: true }, { key: 'l', type: 'histogram', color: p.cL, label: 'Largos', big: true }], levels: [0],
    calc(bars, p, ctx){ const d = deriv(bars, ctx, 'liq', 'gate', ['short', 'long'], 'sum'); return { s: toSeries(bars, d.cols[0]), l: toSeries(bars, d.cols[1].map(x => x == null ? null : -x)), _notice: d.notice }; },
  },
  funding: {
    name: 'Funding (tasa de financiación)', short: 'Funding', pane: 'own', fullUpdate: true, info: ['deriv', 'Lo que un lado de los futuros le paga al otro. Muy alto = muchos largos; negativo = muchos cortos.', 'funding rate tasa financiacion perpetuos'],
    params: [S('fte', 'Fuente', 'auto', FTE([['gate', 'Gate'], ['bn', 'Binance Futuros']])), C('cUp', 'Pagan los largos', '#26a69a'), C('cDn', 'Pagan los cortos', '#ef5350')], legendArgs: [],
    plots: p => [{ key: 'v', type: 'histogram', color: p.cUp, fmt: v => v.toFixed(4) + '%' }], levels: [0],
    alerts: [['up', 'Funding pasa a positivo', ''], ['dn', 'Funding pasa a negativo', '']],
    calc(bars, p, ctx){ const d = deriv(bars, ctx, 'fund', p.fte, ['fund'], 'last'), v = d.cols[0].map(x => x == null ? null : x * 100); return { v: colored(bars, v, x => x >= 0 ? p.cUp : p.cDn), _notice: d.notice, _sig: cruces(bars, v, 0) }; },
  },
  lsr: {
    name: 'Largos contra cortos', short: 'Largos/Cortos', pane: 'own', fullUpdate: true, info: ['deriv', 'Cuántas cuentas están en largo por cada una en corto. 1 = parejo.', 'long short ratio largos cortos cuentas posicionamiento'],
    params: [S('fte', 'Fuente', 'auto', FTE([['gate', 'Gate'], ['bn', 'Binance Futuros (últimos 30 días)']]))], legendArgs: [], plots: [line('v', '#c86dd7', 2)], levels: [1],
    calc(bars, p, ctx){ const d = deriv(bars, ctx, 'ls', p.fte, ['ls'], 'last'); return { v: toSeries(bars, d.cols[0]), _notice: d.notice }; },
  },
  /* ================================ estructura ================================ */
  pivotes: {
    name: 'Puntos pivote (soportes y resistencias)', short: 'Pivotes', pane: 'main', fullUpdate: true, info: ['struct', 'Pisos y techos calculados con el día, la semana o el mes anterior.', 'pivot points puntos pivote soporte resistencia clasico fibonacci camarilla'],
    params: [S('kind', 'Tipo', 'classic', [['classic', 'Clásico'], ['fib', 'Fibonacci'], ['cam', 'Camarilla']]), S('per', 'Periodo', 'auto', PER), N('back', 'Periodos atrás', 3, 1, 50), B('l3', 'Mostrar nivel 3', true)], legendArgs: ['kind', 'per'],
    plots: p => ['p', 'r1', 's1', 'r2', 's2'].concat(p.l3 ? ['r3', 's3'] : []).map(k => line(k, k === 'p' ? '#f5c542' : k[0] === 'r' ? '#ef5350' : '#26a69a', 1, { label: k.toUpperCase(), legend: k === 'p', lastValue: true, noScale: true })),
    calc(bars, p){
      const L = []; periodos(bars, vwapKey(perDe(p.per, bars)), (prev, a, b) => L.push([PIV[p.kind](prev.hi, prev.lo, prev.c), a, b]));
      const out = { p: [], r1: [], s1: [], r2: [], s2: [], r3: [], s3: [] };
      L.slice(-Math.round(p.back)).forEach(([v, a, b]) => Object.keys(out).forEach(k => { const c = k === 'p' ? '#f5c542' : k[0] === 'r' ? '#ef5350' : '#26a69a'; for(let i = a; i <= b; i++) out[k].push({ time: bars[i].time, value: v[k], color: i === b && b < bars.length - 1 ? NO : c }); }));
      return Object.assign(out, { _notice: L.length ? null : 'faltan velas del periodo anterior' });
    },
  },
  previos: {
    name: 'Máximo y mínimo anteriores', short: 'Máx/Mín previos', pane: 'main', fullUpdate: true, info: ['struct', 'El máximo y el mínimo de ayer, la semana y el mes pasados: donde suele reaccionar el precio.', 'maximo minimo ayer semana mes anterior pdh pdl pwh pwl niveles'],
    params: [B('d', 'Día', true), B('w', 'Semana', true), B('m', 'Mes', false), N('back', 'Periodos atrás', 2, 1, 50)], legendArgs: [],
    plots: p => [['d', '#3fb8ff', 'Día'], ['w', '#f5c542', 'Semana'], ['m', '#c86dd7', 'Mes']].filter(x => p[x[0]]).reduce((a, x) => a.concat([line(x[0] + 'h', x[1], 1, { label: 'Máx ' + x[2], noScale: true }), line(x[0] + 'l', x[1], 1, { label: 'Mín ' + x[2], dashed: true, noScale: true })]), []),
    calc(bars, p){
      const out = {}, col = { d: '#3fb8ff', w: '#f5c542', m: '#c86dd7' }, per = { d: 'session', w: 'week', m: 'month' }, len = { d: 86400, w: 604800, m: 28 * 86400 }, st = paso(bars);
      Object.keys(per).forEach(k => {
        out[k + 'h'] = []; out[k + 'l'] = []; if(!p[k] || st >= len[k]) return;
        const L = []; periodos(bars, vwapKey(per[k]), (prev, a, b) => L.push([prev, a, b]));
        L.slice(-Math.round(p.back)).forEach(([prev, a, b]) => { for(let i = a; i <= b; i++){ const c = i === b && b < bars.length - 1 ? NO : col[k]; out[k + 'h'].push({ time: bars[i].time, value: prev.hi, color: c }); out[k + 'l'].push({ time: bars[i].time, value: prev.lo, color: c }); } });
      });
      return out;
    },
  },
  zigzag: {
    name: 'ZigZag', short: 'ZigZag', pane: 'main', fullUpdate: true, info: ['struct', 'Une los giros grandes y quita el ruido. El último tramo todavía puede cambiar.', 'zigzag giros swing ondas'],
    params: [N('pct', 'Movimiento mínimo (%)', 3, 0.05, 80, 0.1)], plots: [line('v', '#3fb8ff', 2)],
    calc(bars, p){ return { v: zigzag(bars, p.pct).map(x => ({ time: bars[x.i].time, value: x.p })) }; },
  },
  sesiones: {
    name: 'Sesiones del mercado (Asia, Londres, Nueva York)', short: 'Sesiones', pane: 'main', profile: 'boxes', info: ['struct', 'Una caja con el rango de cada sesión. Solo en 1 hora o menos.', 'sesiones asia tokio londres nueva york horario killzone rango'],
    visibleOn: (p, ms) => ms <= 36e5,
    params: [B('asia', 'Asia (Tokio, 9:00 a 18:00)', true), B('lon', 'Londres (8:00 a 16:30)', true), B('ny', 'Nueva York (9:30 a 16:00)', true), B('names', 'Mostrar el nombre', true), N('days', 'Días atrás', 10, 1, 60), C('cAsia', 'Asia', '#c86dd7'), C('cLon', 'Londres', '#3fb8ff'), C('cNy', 'Nueva York', '#f5a623')], legendArgs: [],
    plots: [],
    calc(bars, p){
      const Z = [['asia', 'Asia', 'Asia/Tokyo', 540, 1080, p.cAsia], ['lon', 'Londres', 'Europe/London', 480, 990, p.cLon], ['ny', 'Nueva York', 'America/New_York', 570, 960, p.cNy]], out = [];
      const since = bars.length ? bars[bars.length - 1].time - p.days * 86400 : 0;
      Z.forEach(([k, label, tz, a, b, color]) => { if(!p[k]) return; let cur = null;
        for(let i = 0; i < bars.length; i++){
          if(bars[i].time < since) continue;
          const l = local(tz, bars[i].time), on = l.m >= a && l.m < b && l.wd !== 0 && l.wd !== 6;
          if(on && cur && cur.day === l.day){ cur.i1 = i; cur.top = Math.max(cur.top, bars[i].high); cur.bot = Math.min(cur.bot, bars[i].low); }
          else if(on) out.push(cur = { i0: i, i1: i, top: bars[i].high, bot: bars[i].low, color, label: p.names ? label : '', day: l.day });
        } });
      return { _boxes: out };
    },
  },
};
/* hora de una ciudad (con su horario de verano), guardando la diferencia de cada dia: Intl es lento vela por vela */
const zonas = {};
function local(tz, t){
  const d = Math.floor(t / 86400), z = zonas[tz] || (zonas[tz] = { f: new Intl.DateTimeFormat('en-US', { timeZone: tz, hour12: false, hourCycle: 'h23', year: 'numeric', month: 'numeric', day: 'numeric', hour: 'numeric', minute: 'numeric' }), off: {} });
  if(z.off[d] == null){ const o = {}; z.f.formatToParts(new Date((d * 86400 + 43200) * 1000)).forEach(x => { o[x.type] = +x.value; }); z.off[d] = Date.UTC(o.year, o.month - 1, o.day, o.hour, o.minute) / 1000 - (d * 86400 + 43200); }
  const l = t + z.off[d], day = Math.floor(l / 86400);
  return { m: Math.floor((l - day * 86400) / 60), day, wd: (day + 4) % 7 };
}
Object.assign(G.DEFS, M);
G.mas = { supertrend, psar, dmi, zigzag, PIV, periodos, local, cruces };
})();
