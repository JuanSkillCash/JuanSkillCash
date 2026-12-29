/* Grafico Pro - TIPOS DE GRAFICO (dic-2026, pedido de Juan). Se carga antes de app.js.
   Tres familias:
     v = velas y barras, l = lineas  -> cambian solo como se PINTA cada vela (los datos son los mismos);
     p = "solo cuando el precio se mueve" (Renko, rango, ruptura de linea, Kagi, punto y figura): se ARMAN con las velas de la
         temporalidad abierta. Cada pieza nueva se confirma cuando CIERRA la vela de donde sale (no aparece y desaparece); la ultima
         pieza, mas clara, es el precio de ahora y todavia puede cambiar.
   Cada pieza lleva la hora en que EMPEZO. Si varias salen de la misma vela se separan 1 segundo (la libreria exige horas distintas).
   window.GPTipos = { LISTA, GRUPOS, ICONO, esForma, arma, tamano, DEFS, vista } */
(function(){
'use strict';
const GRUPOS = { v: 'Velas y barras', l: 'Líneas', p: 'Solo cuando el precio se mueve' };
const LISTA = [
  ['candles', 'Velas', 'v'], ['hollow', 'Velas huecas', 'v'], ['volcandles', 'Velas de volumen', 'v'], ['ha', 'Heikin Ashi', 'v'], ['bars', 'Barras', 'v'], ['hl', 'Máximo y mínimo', 'v'],
  ['line', 'Línea', 'l'], ['linemark', 'Línea con puntos', 'l'], ['step', 'Línea escalonada', 'l'], ['area', 'Área', 'l'], ['hlc', 'Área máximo, mínimo y cierre', 'l'], ['baseline', 'Línea base', 'l'], ['columns', 'Columnas', 'l'],
  ['renko', 'Renko', 'p'], ['range', 'Barras de rango', 'p'], ['lb', 'Ruptura de línea', 'p'], ['kagi', 'Kagi', 'p'], ['pnf', 'Punto y figura', 'p'],
];
const S = d => '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">' + d + '</svg>';
const ICONO = {
  candles: S('<path d="M7 3v4M7 17v4M17 3v6M17 17v4"/><rect x="4.5" y="7" width="5" height="10" rx="1" fill="currentColor"/><rect x="14.5" y="9" width="5" height="8" rx="1"/>'),
  hollow: S('<path d="M7 3v4M7 17v4M17 3v6M17 17v4"/><rect x="4.5" y="7" width="5" height="10" rx="1"/><rect x="14.5" y="9" width="5" height="8" rx="1"/>'),
  volcandles: S('<path d="M5 5v3M5 16v3M15 3v4M15 17v4"/><rect x="3.6" y="8" width="2.8" height="8" rx=".8" fill="currentColor"/><rect x="10" y="7" width="10" height="10" rx="1"/>'),
  bars: S('<path d="M8 4v16M5 8h3M8 15h3M16 6v14M13 10h3M16 17h3"/>'),
  ha: S('<path d="M6 4v16M12 6v12M18 3v14"/><rect x="3.5" y="9" width="5" height="7" rx="1" fill="currentColor"/><rect x="9.5" y="8" width="5" height="6" rx="1" fill="currentColor"/><rect x="15.5" y="5" width="5" height="7" rx="1" fill="currentColor"/>'),
  hl: S('<rect x="4" y="8" width="4" height="11" rx="1"/><rect x="10" y="4" width="4" height="12" rx="1"/><rect x="16" y="7" width="4" height="9" rx="1"/>'),
  line: S('<path d="M3 17l5-6 4 4 9-10"/>'),
  linemark: S('<path d="M4 17l5-6 4 4 7-9"/><g fill="currentColor"><circle cx="4" cy="17" r="1.6"/><circle cx="9" cy="11" r="1.6"/><circle cx="13" cy="15" r="1.6"/><circle cx="20" cy="6" r="1.6"/></g>'),
  step: S('<path d="M3 18h4v-6h5v3h4V6h5"/>'),
  area: S('<path d="M3 17l5-6 4 4 9-10v16H3z" fill="currentColor" fill-opacity=".25"/>'),
  hlc: S('<path d="M3 11l5-5 5 3 8-6" stroke-opacity=".6"/><path d="M3 15l5-5 5 4 8-7"/><path d="M3 20l5-4 5 3 8-6" stroke-opacity=".6"/>'),
  baseline: S('<path d="M3 12h18" stroke-dasharray="2 3"/><path d="M3 16l5 2 4-10 4 2 5-5"/>'),
  columns: S('<path d="M5 20v-7M10 20V9M15 20v-9M20 20V5" stroke-width="3"/>'),
  renko: S('<rect x="3" y="14" width="5" height="5" rx=".8"/><rect x="8" y="9" width="5" height="5" rx=".8" fill="currentColor"/><rect x="13" y="4" width="5" height="5" rx=".8" fill="currentColor"/>'),
  range: S('<path d="M5 8v10M3 11h2M5 16h2M12 5v10M10 13h2M12 7h2M19 8v10M17 9h2M19 16h2"/>'),
  lb: S('<rect x="3" y="12" width="4.4" height="7" rx=".8"/><rect x="7.4" y="6" width="4.4" height="6" rx=".8"/><rect x="11.8" y="8" width="4.4" height="11" rx=".8" fill="currentColor"/><path d="M19 19v-5"/>'),
  kagi: S('<path d="M4 18V9h5v7h5"/><path d="M14 16V4h5v9" stroke-width="3.2"/>'),
  pnf: S('<path d="M4 5l4 4M8 5L4 9M4 12l4 4M8 12l-4 4"/><circle cx="16" cy="9.5" r="2.4"/><circle cx="16" cy="16.5" r="2.4"/>'),
};
const FORMAS = { renko: 1, range: 1, lb: 1, kagi: 1, pnf: 1 };
const esForma = t => FORMAS[t] === 1;
const MAXP = 12000; // mas piezas que esto no caben con fluidez: el tamano sube solo
const limpio = v => +v.toPrecision(12);

/* ---- tamano del bloque ---- */
function atr(src, n){ // promedio de lo que se mueve cada vela (Wilder), con las velas ya cerradas
  let a = null, s = 0; const L = src.length - 1;
  for(let i = 1; i < L; i++){ const b = src[i], p = src[i - 1].close, tr = Math.max(b.high - b.low, Math.abs(b.high - p), Math.abs(b.low - p));
    if(i <= n){ s += tr; a = s / i; } else a = (a * (n - 1) + tr) / n; }
  return a;
}
function redondo(v, tick){ // 3 cifras, y nunca menos que el paso del par
  if(!(v > 0)) return tick > 0 ? tick : 1;
  const e = Math.pow(10, Math.floor(Math.log10(v)) - 2); let r = Math.round(v / e) * e;
  if(tick > 0) r = Math.max(tick, Math.round(r / tick) * tick);
  return limpio(r);
}
/* o = { m: 'atr' | 'pct' | 'fix', atr, pct, fix } -> { v: tamano, subio: true si el pedido era demasiado chico } */
function tamano(tipo, src, o, tick){
  const p = src[src.length - 1].close, a = atr(src, Math.max(2, Math.round(+o.atr || 14)));
  let v = o.m === 'fix' && +o.fix > 0 ? +o.fix : o.m === 'pct' && +o.pct > 0 ? redondo(Math.abs(p) * o.pct / 100, tick) : redondo(a > 0 ? a : Math.abs(p) * 0.005, tick);
  if(!(v > 0)) v = 1;
  let rec = 0; for(let i = 1; i < src.length; i++) rec += tipo === 'range' ? 2 * (src[i].high - src[i].low) : Math.abs(src[i].close - src[i - 1].close);
  const min = rec / MAXP; if(v < min) return { v: redondo(min * 1.05, tick), subio: true };
  return { v: limpio(v), subio: false };
}

/* ---- armadores: src = velas de la temporalidad (la ultima, en curso). Devuelven velas normales + { up, vivo } ---- */
const siguiente = (t, b) => Math.max(t + 1, b.time);
const plano = (time, p, vol) => ({ time, open: p, high: p, low: p, close: p, volume: vol, up: true, vivo: true, plano: true });
function renko(src, box, o){
  const out = [], n = src.length - 1, v = k => limpio(k * box); let lo = Math.floor(src[0].close / box + 1e-9), hi = lo + 1, t = src[0].time, vol = 0, wh = -Infinity, wl = Infinity;
  for(let i = 0; i < n; i++){
    const b = src[i], q = b.close / box; vol += b.volume || 0; wh = Math.max(wh, b.high); wl = Math.min(wl, b.low);
    const sube = Math.floor(q + 1e-9) - hi, baja = lo - Math.ceil(q - 1e-9), k = Math.max(sube, baja); if(k < 1) continue;
    for(let j = 0; j < k; j++){
      const up = sube > 0; if(up){ lo = hi; hi++; } else { hi = lo; lo--; }
      const x = { time: t, open: v(up ? lo : hi), close: v(up ? hi : lo), high: v(hi), low: v(lo), volume: vol / k, up };
      if(o.wick && !j){ if(up) x.low = Math.min(x.low, wl); else x.high = Math.max(x.high, wh); }
      out.push(x); t = siguiente(t, b);
    }
    vol = 0; wh = -Infinity; wl = Infinity;
  }
  const u = src[n], p = u.close, H = v(hi), L = v(lo);
  if(p > H || p < L){ const a = p > H ? H : L; out.push({ time: t, open: a, close: p, high: Math.max(a, p), low: Math.min(a, p), volume: vol + (u.volume || 0), up: p >= a, vivo: true }); }
  else out.push(plano(t, p, vol + (u.volume || 0)));
  return out;
}
function rango(src, R){
  const out = [], n = src.length - 1, eps = R * 1e-9; let c = null, t = src[0].time;
  const nueva = p => ({ time: t, open: p, high: p, low: p, close: p, volume: 0, up: true });
  for(let i = 0; i < n; i++){
    const b = src[i], camino = b.close >= b.open ? [b.open, b.low, b.high, b.close] : [b.open, b.high, b.low, b.close]; // recorrido probable dentro de la vela
    if(!c) c = nueva(b.open); const toca = [c];
    for(const p of camino) for(;;){
      const h = Math.max(c.high, p), l = Math.min(c.low, p);
      if(h - l < R - eps){ c.high = h; c.low = l; c.close = p; break; }
      const fin = limpio(p > c.high ? c.low + R : p < c.low ? c.high - R : p); if(p > c.high) c.high = fin; else if(p < c.low) c.low = fin;
      c.close = fin; c.up = c.close >= c.open; out.push(c); t = siguiente(t, b); c = nueva(fin); toca.push(c); if(Math.abs(p - fin) <= eps) break;
    }
    toca.forEach(x => { x.volume += (b.volume || 0) / toca.length; });
  }
  const u = src[n]; if(!c) c = nueva(u.open);
  out.push({ time: c.time, open: c.open, high: Math.max(c.high, u.high), low: Math.min(c.low, u.low), close: u.close, volume: c.volume + (u.volume || 0), up: u.close >= c.open, vivo: true });
  return out;
}
function ruptura(src, lineas){
  const out = [], n = src.length - 1, N = Math.max(1, Math.round(lineas) || 3); let t = src[0].time, vol = 0; const p0 = src[0].close;
  const lim = () => { const L = out.slice(-N); return L.length ? [Math.max(...L.map(x => x.high)), Math.min(...L.map(x => x.low))] : [p0, p0]; };
  const linea = (time, up, desde, p, volume) => ({ time, open: desde, close: p, high: Math.max(desde, p), low: Math.min(desde, p), volume, up });
  const orilla = up => { const u = out[out.length - 1]; return u ? up ? u.high : u.low : p0; };
  for(let i = 0; i < n; i++){
    const b = src[i], [h, l] = lim(); vol += b.volume || 0; if(b.close <= h && b.close >= l) continue;
    const up = b.close > h; out.push(linea(t, up, orilla(up), b.close, vol)); vol = 0; t = siguiente(t, b);
  }
  const u = src[n], [h, l] = lim(), p = u.close; vol += u.volume || 0;
  out.push(p > h || p < l ? Object.assign(linea(t, p > h, orilla(p > h), p, vol), { vivo: true }) : plano(t, p, vol));
  return out;
}
/* Kagi: la linea sigue mientras el precio va en su direccion y se devuelve cuando el precio regresa "rev". Gruesa cuando rompe el
   ultimo techo, delgada cuando rompe el ultimo piso (tr = tramos [desde, hasta, gruesa]) */
function kagi(src, rev){
  const out = [], n = src.length - 1, p0 = src[0].close; let t = src[0].time, dir = 0, ini = p0, fin = p0, techo = null, piso = null, gruesa = false, vol = 0;
  const pieza = (time, a, b, volume) => { // con el estado de ahora; devuelve la pieza y como queda el grosor
    let g = gruesa, tr; const up = b >= a;
    if(up && !g && techo != null && b > techo){ tr = a < techo ? [[a, techo, false], [techo, b, true]] : [[a, b, true]]; g = true; }
    else if(!up && g && piso != null && b < piso){ tr = a > piso ? [[a, piso, true], [piso, b, false]] : [[a, b, false]]; g = false; }
    else tr = [[a, b, g]];
    return { x: { time, open: a, close: b, high: Math.max(a, b), low: Math.min(a, b), volume, up, tr, g0: tr[0][2], g1: g }, g };
  };
  for(let i = 0; i < n; i++){
    const b = src[i], p = b.close;
    if(!dir){ vol += b.volume || 0; if(Math.abs(p - p0) >= rev){ dir = p > p0 ? 1 : -1; fin = p; gruesa = dir > 0; } continue; }
    if((p - fin) * dir > 0){ fin = p; vol += b.volume || 0; continue; }
    if((fin - p) * dir < rev){ vol += b.volume || 0; continue; }
    const r = pieza(t, ini, fin, vol); out.push(r.x); gruesa = r.g; if(dir > 0) techo = fin; else piso = fin;
    t = siguiente(t, b); dir = -dir; ini = fin; fin = p; vol = b.volume || 0;
  }
  const u = src[n], p = u.close; vol += u.volume || 0;
  if(!dir){ out.push(plano(t, p, vol)); return out; }
  const sigue = (p - fin) * dir >= 0, r = pieza(t, ini, sigue ? p : fin, vol); out.push(r.x);
  if(sigue) r.x.vivo = true; else { gruesa = r.g; const y = { time: t + 1, open: fin, close: p, high: Math.max(fin, p), low: Math.min(fin, p), volume: 0, up: p >= fin, tr: [[fin, p, gruesa]], g0: gruesa, g1: gruesa, vivo: true, proy: true }; out.push(y); }
  return out;
}
/* Punto y figura: columnas de X (sube) y O (baja); cambia de columna cuando el precio se devuelve "rev" cajas */
function pnf(src, box, rev){
  const out = [], n = src.length - 1, R = Math.max(1, Math.round(rev) || 3), v = k => limpio(k * box); let t = src[0].time, dir = 0, a = Math.round(src[0].close / box), z = a, vol = 0;
  const col = (time, volume) => ({ time, open: v(a), close: v(z), high: v(Math.max(a, z) + 0.5), low: v(Math.min(a, z) - 0.5), volume, up: dir >= 0, a, z, box });
  for(let i = 0; i < n; i++){
    const b = src[i], q = b.close / box, f = Math.floor(q + 1e-9), c = Math.ceil(q - 1e-9); vol += b.volume || 0;
    if(!dir){ if(f > a) { dir = 1; z = f; } else if(c < a){ dir = -1; z = c; } continue; }
    if(dir > 0 ? f > z : c < z){ z = dir > 0 ? f : c; continue; }
    if(dir > 0 ? c > z - R : f < z + R) continue;
    out.push(col(t, vol)); vol = 0; t = siguiente(t, b); a = z - dir; dir = -dir; z = dir > 0 ? f : c;
  }
  const u = src[n], p = u.close, q = p / box, f = Math.floor(q + 1e-9), c = Math.ceil(q - 1e-9); vol += u.volume || 0;
  if(dir && (dir > 0 ? f > z : c < z)){ z = dir > 0 ? f : c; const x = col(t, vol); x.close = p; x.vivo = true; x.high = Math.max(x.high, p); x.low = Math.min(x.low, p); out.push(x); }
  else { if(dir) { out.push(col(t, vol)); vol = 0; t++; } out.push(plano(t, p, vol)); }
  return out;
}
function arma(tipo, src, box, o){
  if(!src.length) return [];
  o = o || {};
  return tipo === 'renko' ? renko(src, box, o) : tipo === 'range' ? rango(src, box) : tipo === 'lb' ? ruptura(src, o.n) : tipo === 'kagi' ? kagi(src, box) : pnf(src, box, o.rev);
}

/* ---- ajustes de cada forma (los abre la misma ventana de los indicadores) ---- */
const M = { key: 'm', label: 'Tamaño', type: 'select', def: 'atr', options: [['atr', 'Automático (según lo que se mueve)'], ['pct', 'Porcentaje del precio'], ['fix', 'Precio fijo']] };
const base = (nombre, que, extra) => ({ name: nombre, params: [Object.assign({}, M, { label: que }),
  { key: 'atr', label: 'Automático: velas que promedia', type: 'int', def: 14, min: 2, max: 200, when: ['m', 'atr'] },
  { key: 'pct', label: 'Porcentaje (%)', type: 'float', def: 0.5, min: 0.01, max: 50, step: 0.01, when: ['m', 'pct'] },
  { key: 'fix', label: 'Precio fijo (de este activo)', type: 'float', def: 0, min: 0, max: 1e15, step: 'any', when: ['m', 'fix'] }].concat(extra || []) });
const DEFS = {
  renko: base('Renko', 'Tamaño del bloque', [{ key: 'wick', label: 'Mostrar mechas', type: 'bool', def: false }]),
  range: base('Barras de rango', 'Alto de cada barra'),
  kagi: base('Kagi', 'Cuánto se devuelve para girar'),
  pnf: base('Punto y figura', 'Tamaño de la caja', [{ key: 'rev', label: 'Cajas para cambiar de columna', type: 'int', def: 3, min: 1, max: 20 }]),
  lb: { name: 'Ruptura de línea', params: [{ key: 'n', label: 'Líneas que debe romper para girar', type: 'int', def: 3, min: 1, max: 20 }] },
};

/* ---- dibujo propio de los tipos que la libreria no trae ---- */
const alfa = (c, a) => { if(!c) return c; if(c[0] === '#'){ const h = c.length === 4 ? c.slice(1).replace(/./g, '$&$&') : c.slice(1, 7); return 'rgba(' + parseInt(h.slice(0, 2), 16) + ',' + parseInt(h.slice(2, 4), 16) + ',' + parseInt(h.slice(4, 6), 16) + ',' + a + ')'; } const m = /rgba?\(([^)]+)\)/.exec(c); return m ? 'rgba(' + m[1].split(',').slice(0, 3).join(',') + ',' + a + ')' : c; };
const PINTA = {
  volcandles(c, D, o, kx, ky){
    let mx = 0; D.bars.forEach(b => { if(b.en) mx = Math.max(mx, b.d.volume || 0); });
    D.bars.forEach(({ x, d, col }) => {
      const w = Math.max(1, Math.round(D.sp * 0.92 * kx * Math.max(0.1, mx > 0 ? (d.volume || 0) / mx : 0.5))), X = Math.round(x * kx - w / 2), yo = D.y(d.open), yc = D.y(d.close), y0 = Math.round(Math.min(yo, yc) * ky), h = Math.max(1, Math.round(Math.abs(yo - yc) * ky)), lw = Math.max(1, Math.floor(kx));
      c.fillStyle = col; c.fillRect(Math.round(x * kx - lw / 2), Math.round(D.y(d.high) * ky), lw, Math.max(1, Math.round((D.y(d.low) - D.y(d.high)) * ky))); c.fillRect(X, y0, w, h);
    });
  },
  hl(c, D, o, kx, ky){ const w = Math.max(1, Math.round(D.sp * 0.7 * kx)); D.bars.forEach(({ x, d, col }) => { const y = Math.round(D.y(d.high) * ky); c.fillStyle = col; c.fillRect(Math.round(x * kx - w / 2), y, w, Math.max(1, Math.round(D.y(d.low) * ky) - y)); }); },
  hlc(c, D, o, kx, ky){
    const B = D.bars; if(B.length < 2) return; const P = k => B.map(b => [b.x * kx, D.y(b.d[k]) * ky]), h = P('high'), l = P('low'), z = P('close');
    const traza = L => { c.beginPath(); L.forEach((q, i) => i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1])); }, entre = (A, Z, col) => { traza(A); Z.slice().reverse().forEach(q => c.lineTo(q[0], q[1])); c.closePath(); c.fillStyle = col; c.fill(); };
    entre(h, z, alfa(o.up, 0.16)); entre(z, l, alfa(o.dn, 0.24)); c.lineJoin = 'round';
    [[h, alfa(o.up, 0.75), 1], [l, alfa(o.dn, 0.9), 1], [z, o.color, 2]].forEach(([L, col, w]) => { traza(L); c.strokeStyle = col; c.lineWidth = w * kx; c.stroke(); });
  },
  kagi(c, D, o, kx, ky){
    c.lineCap = 'square'; const B = D.bars, L = (x0, y0, x1, y1, g, viva) => { c.beginPath(); c.moveTo(x0 * kx, y0 * ky); c.lineTo(x1 * kx, y1 * ky); c.strokeStyle = viva ? alfa(g ? o.up : o.dn, 0.55) : g ? o.up : o.dn; c.lineWidth = (g ? 3 : 1.5) * kx; c.stroke(); };
    B.forEach(({ x, d }, i) => { if(d.plano){ L(x - D.sp * 0.3, D.y(d.close), x + D.sp * 0.3, D.y(d.close), true, true); return; }
      d.tr.forEach(q => L(x, D.y(q[0]), x, D.y(q[1]), q[2], d.proy));
      const s = B[i + 1]; if(s && !s.d.plano) L(x, D.y(d.close), s.x, D.y(d.close), d.g1, s.d.proy); });
  },
  pnf(c, D, o, kx, ky){
    D.bars.forEach(({ x, d, col }) => {
      if(d.plano){ c.fillStyle = alfa(o.color, 0.8); c.fillRect((x - D.sp * 0.35) * kx, D.y(d.close) * ky - ky, D.sp * 0.7 * kx, 2 * ky); return; }
      const alto = Math.abs(D.y(d.a * d.box) - D.y((d.a + 1) * d.box)), r = Math.min(D.sp * 0.42, alto * 0.42), lo = Math.min(d.a, d.z), hi = Math.max(d.a, d.z); c.strokeStyle = col; c.lineWidth = Math.max(1, Math.min(2, r * 0.3)) * kx;
      if(alto < 5 || r < 2){ const y = D.y((hi + 0.5) * d.box) * ky; c.fillStyle = col; c.fillRect((x - D.sp * 0.35) * kx, y, D.sp * 0.7 * kx, Math.max(1, D.y((lo - 0.5) * d.box) * ky - y)); return; }
      c.beginPath();
      for(let k = lo; k <= hi; k++){ const y = D.y(k * d.box); if(d.up){ c.moveTo((x - r) * kx, (y - r) * ky); c.lineTo((x + r) * kx, (y + r) * ky); c.moveTo((x + r) * kx, (y - r) * ky); c.lineTo((x - r) * kx, (y + r) * ky); } else { c.moveTo((x + r) * kx, y * ky); c.ellipse(x * kx, y * ky, r * kx, r * ky, 0, 0, Math.PI * 2); } }
      c.stroke();
    });
  },
};
function vista(tipo){
  let D = null, o = {};
  const pinta = { draw(target, precioY){
    if(!D || !D.visibleRange) return;
    const de = Math.max(0, D.visibleRange.from - 1), a = Math.min(D.bars.length, D.visibleRange.to + 1);
    const bars = []; for(let i = de; i < a; i++){ const b = D.bars[i]; if(b && b.originalData && b.originalData.close != null) bars.push({ x: b.x, d: b.originalData, col: b.barColor, en: i >= D.visibleRange.from && i < D.visibleRange.to }); }
    target.useBitmapCoordinateSpace(s => { s.context.save(); PINTA[tipo](s.context, { bars, sp: D.barSpacing, y: p => { const y = precioY(p); return y == null ? 0 : y; } }, o, s.horizontalPixelRatio, s.verticalPixelRatio); s.context.restore(); });
  } };
  return { priceValueBuilder: d => [d.high, d.low, d.close], isWhitespace: d => d.close === undefined, renderer: () => pinta, update(data, opts){ D = data; o = opts; },
    defaultOptions: () => ({ color: '#5b8def', up: '#b7d8e7', dn: '#3e5e8d', lastValueVisible: true, priceLineVisible: true, title: '', visible: true, priceLineWidth: 1, priceLineColor: '', priceLineStyle: 2, baseLineVisible: true, baseLineWidth: 1, baseLineColor: '#B2B5BE', baseLineStyle: 0, priceLineSource: 0, priceFormat: { type: 'price', precision: 2, minMove: 0.01 } }) };
}
window.GPTipos = { LISTA, GRUPOS, ICONO, esForma, arma, tamano, DEFS, vista, propio: t => !!PINTA[t], alfa, nombre: t => (LISTA.find(x => x[0] === t) || LISTA[0])[1], valido: t => LISTA.some(x => x[0] === t) };
})();
