/* Marea de Liquidaciones - PAGINA (dic-2026). Solo DIBUJA: el mapa lo calcula el servidor de SkillCash con la sesion de
   quien tiene acceso. Esta pagina trae lo mas reciente que el servidor no puede pedir, se lo manda y pinta lo que vuelve.
   Candado igual que La Guarida (WIP_UNLOCKED_USER_IDS). */
(function(){
'use strict';
const $ = s => document.querySelector(s);

/* ------------------------------------------------ candado ------------------------------------------------ */
const UNLOCKED = [
  'e4309251-6078-4233-aab3-6ab8d6c624e1', // Juan (dueño)
  '7fc2bf39-44e5-4055-aacb-e9f88bff6adc', // Jeison Velandia - probador
];
const SB_URL = 'https://nbvgyouzjscwtfukzxok.supabase.co', SB_ANON = 'sb_publishable_uxAz2gqnTnMQup_lonppvw_0_EdXlRz', SB_LS = 'sb-nbvgyouzjscwtfukzxok-auth-token';
function sessionUserId(){ try { const j = JSON.parse(localStorage.getItem(SB_LS) || 'null'); return j && j.user && j.user.id || null; } catch(e){ return null; } }
if(!UNLOCKED.includes(sessionUserId())){ $('#mrLock').hidden = false; $('#mrApp').classList.add('bc-locked'); return; }

/* ------------------------------------------------ constantes ------------------------------------------------ */
const LW = window.LightweightCharts;
const SRV = 'https://skillcash-marea.juanchodigital86.workers.dev';
const SYM = 'BTCUSDT';
const TFS = {
  '5m': { modo: 'scalp', ms: 3e5, txt: '5m', by: '5' }, '15m': { modo: 'scalp', ms: 9e5, txt: '15m', by: '15' }, '1h': { modo: 'scalp', ms: 36e5, txt: '1H', by: '60' },
  '4h': { modo: 'swing', ms: 144e5, txt: '4H', by: '240' }, '1d': { modo: 'swing', ms: 864e5, txt: '1D', by: 'D' },
};
const MODOS = { scalp: { tfs: ['5m', '15m', '1h'], def: '15m', lev: [10, 25, 50, 100] }, swing: { tfs: ['4h', '1d'], def: '4h', lev: [3, 5, 10, 25] } };
const COL_LEV = { 3: '#7ff0d4', 5: '#3fb8e8', 10: '#6d7bff', 25: '#c06bff', 50: '#ff5fb2', 100: '#ffa14a' };
const PALETAS = {
  marea: [[10,14,34],[18,36,92],[22,78,150],[16,138,170],[40,196,160],[170,228,96],[255,214,70],[255,120,60]],
  fuego: [[15,11,24],[55,12,40],[115,20,45],[180,45,35],[230,105,30],[250,180,50],[255,245,190]],
  hielo: [[10,14,34],[18,28,70],[28,62,125],[36,115,175],[70,175,215],[160,225,245],[250,253,255]],
};
// la misma página sirve a dos herramientas: Marea (vol) y Corrientes Cruzadas (mix: la página pone data-mapa="mix" en #mrApp)
const MAPA = document.getElementById('mrApp')?.dataset.mapa === 'mix' ? 'mix' : 'vol', C_CF = '#ffc94d';
const C_L = '#2fd27a', C_S = '#ff5a6e', TIMEOUT = 12000, REFRESCO = 60e3, STORE = MAPA === 'mix' ? 'skc-corrientes-v1' : 'skc-marea-v1';
let state = { ver: 2, modo: 'scalp', tf: '15m', off: {}, enfoque: 35, minimo: 12, agrupar: 1, escala: 'vela', paleta: 'marea', proyectar: true, tocados: false, perfil: true };
try { Object.assign(state, JSON.parse(localStorage.getItem(STORE) || '{}')); } catch(e){}
// v2: por defecto cada vela se compara consigo misma (con 'toda la pantalla' las zonas viejas tapaban las de hoy)
if(state.ver !== 2){ state.ver = 2; state.escala = 'vela'; }
if(!TFS[state.tf]) state.tf = '15m';
state.modo = TFS[state.tf].modo;
if(!PALETAS[state.paleta]) state.paleta = 'marea';
const save = () => { try { localStorage.setItem(STORE, JSON.stringify(state)); } catch(e){} };
if(!LW){ $('#mrEstado').textContent = 'No se pudo cargar el gráfico. Recarga la página.'; return; }

/* ------------------------------------------------ formato (es-CO) ------------------------------------------------ */
const nf0 = new Intl.NumberFormat('es-CO', { maximumFractionDigits: 0 });
const nf1 = new Intl.NumberFormat('es-CO', { minimumFractionDigits: 1, maximumFractionDigits: 1 });
const nf2 = new Intl.NumberFormat('es-CO', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
const fP = v => v == null || !isFinite(v) ? '–' : nf1.format(v);
const fI = v => !(v > 0) ? '0' : v >= 100 ? nf0.format(v) : v >= 1 ? nf1.format(v) : nf2.format(v); // intensidad
const fPct = v => (v > 0 ? '+' : v < 0 ? '−' : '') + nf2.format(Math.abs(v)) + ' %';
const pad = n => String(n).padStart(2, '0');
const hhmm = d => { const h = d.getHours(), h12 = h % 12 || 12; return h12 + ':' + pad(d.getMinutes()) + (h < 12 ? ' a. m.' : ' p. m.'); };
const fFecha = t => { const d = new Date(t); return d.toLocaleDateString('es-CO', { day: 'numeric', month: 'short' }) + ', ' + hhmm(d); };
const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

/* ------------------------------------------------ red ------------------------------------------------ */
async function getJSON(url, opt){
  const ac = new AbortController(), t = setTimeout(() => ac.abort(), TIMEOUT);
  try { const r = await fetch(url, Object.assign({ signal: ac.signal, cache: 'no-store' }, opt || {}));
    if(!r.ok){ const e = new Error('http ' + r.status); e.status = r.status; try { e.body = await r.json(); } catch(x){} throw e; }
    return await r.json(); } finally { clearTimeout(t); }
}
async function sbToken(){
  let j = null; try { j = JSON.parse(localStorage.getItem(SB_LS) || 'null'); } catch(e){}
  if(!j || !j.access_token) return null;
  if(!j.expires_at || j.expires_at * 1000 - Date.now() > 60e3) return j.access_token;
  if(!j.refresh_token) return null;
  try {
    const r = await fetch(SB_URL + '/auth/v1/token?grant_type=refresh_token', { method: 'POST', headers: { apikey: SB_ANON, 'Content-Type': 'application/json' }, body: JSON.stringify({ refresh_token: j.refresh_token }) });
    if(!r.ok) return null;
    const n = await r.json(); if(!n || !n.access_token) return null;
    let cur = null; try { cur = JSON.parse(localStorage.getItem(SB_LS) || 'null'); } catch(e){}
    if(cur && cur.refresh_token !== j.refresh_token && cur.access_token) return cur.access_token;
    try { localStorage.setItem(SB_LS, JSON.stringify(Object.assign({}, j, n))); } catch(e){}
    return n.access_token;
  } catch(e){ return null; }
}
async function servidor(body){
  const tok = await sbToken();
  if(!tok){ const e = new Error('sesion'); e.code = 'sesion'; throw e; }
  const ac = new AbortController(), t = setTimeout(() => ac.abort(), 30000);
  try {
    const r = await fetch(SRV + '/mapa', { method: 'POST', signal: ac.signal, cache: 'no-store', headers: { Authorization: 'Bearer ' + tok, 'Content-Type': 'application/json' }, body: JSON.stringify(body) });
    const j = await r.json().catch(() => ({}));
    if(!r.ok || !j.ok){ const e = new Error(j.error || 'http ' + r.status); e.code = j.error || 'servidor'; throw e; }
    return j;
  } finally { clearTimeout(t); }
}
/* lo mas reciente (el servidor no puede pedirlo): velas de 1 minuto, guardadas aqui y pedidas solo las nuevas */
let reciente = [], guardadoHasta = null;
async function traeReciente(){
  const ahora = Date.now(), desde = Math.max(ahora - 3000 * 6e4, reciente.length ? reciente[reciente.length - 1][0] + 6e4 : 0);
  let a = desde;
  for(let i = 0; i < 3 && a < ahora - 6e4; i++){
    const j = await getJSON(`https://fapi.binance.com/fapi/v1/klines?symbol=${SYM}&interval=1m&limit=1500&startTime=${a}`);
    if(!Array.isArray(j) || !j.length) break;
    for(const k of j){ const t = +k[0]; if(t + 6e4 > Date.now()) continue; if(reciente.length && t <= reciente[reciente.length - 1][0]) continue;
      reciente.push([t, +k[1], +k[2], +k[3], +k[4], +k[7], +k[10]]); }
    a = +j[j.length - 1][0] + 6e4; if(j.length < 1500) break;
  }
  const corte = Date.now() - 3000 * 6e4; while(reciente.length && reciente[0][0] < corte) reciente.shift();
}

/* ------------------------------------------------ carga ------------------------------------------------ */
let data = null, seq = 0, cargando = false, ultimoIntento = 0, sinReciente = false;
async function cargar(opt){
  opt = opt || {};
  const my = ++seq, tf = state.tf, modo = state.modo;
  cargando = true; ultimoIntento = Date.now();
  if(!data || opt.nuevo) estado('cargando', 'Calculando el mapa…');
  try {
    try { await traeReciente(); sinReciente = false; } catch(e){ sinReciente = true; }
    if(my !== seq) return;
    const vivo = guardadoHasta ? reciente.filter(v => v[0] >= guardadoHasta) : reciente;
    const j = await servidor({ modo, tf, vivo, mapa: MAPA });
    if(my !== seq) return;
    if(j.guardadoHasta) guardadoHasta = j.guardadoHasta;
    const prev = data && data.tf === tf ? data : null;
    data = decodifica(j);
    const atraso = j.atraso || 0, viejo = atraso > 15 * 6e4;
    estado(viejo || j.hueco ? 'parcial' : 'ok', `<b>${MAPA === 'mix' ? 'Mapa combinado · ' : 'Mapa '}${modo === 'swing' ? 'Swing' : 'Scalping'}</b> · actualizado ${hhmm(new Date(j.hechoEn))}` +
      (viejo ? ` · <span>Los datos llegan hasta ${esc(fFecha(j.hasta))}${sinReciente ? ' (no se pudo traer lo más reciente de Binance)' : ''}.</span>` : '') +
      (j.hueco ? ` · <span>Faltan datos de ${esc(fFecha(j.hueco[0]))} a ${esc(fFecha(j.hueco[1]))}: ese tramo no se dibuja.</span>` : ''));
    ponDatos(prev);
  } catch(e){
    if(my !== seq) return;
    if(e.code === 'sesion' || e.code === 'sin-sesion') estado('error', 'Tu sesión venció. Vuelve a entrar a SkillCash e intenta de nuevo.', true);
    else if(e.code === 'sin-acceso') estado('error', 'Tu cuenta todavía no tiene acceso a esta herramienta.');
    else if(e.code === 'preparando') estado('error', 'El servidor todavía está armando el historial de este mapa. Prueba en unos minutos.', true);
    else if(data && data.tf === tf) estado('viejo', `No se pudo actualizar. Se muestra el mapa de las ${hhmm(new Date(data.hechoEn))}: <b>no es nuevo</b> (el precio sí sigue en vivo).`, true);
    else { data = null; ponDatos(null); estado('error', 'No se pudo traer el mapa. Revisa tu conexión e intenta de nuevo.', true); }
  } finally { if(my === seq) cargando = false; }
}
function b64u8(s){ const bin = atob(s), u8 = new Uint8Array(bin.length); for(let i = 0; i < bin.length; i++) u8[i] = bin.charCodeAt(i); return u8; }
function decodifica(j){
  const W = j.velas.length, h = j.h, q = b64u8(j.q), vals = new Float32Array(W * h * 4), lb = Math.log1p(j.paso);
  for(let p = 0; p < q.length; p++) if(q[p]) vals[p] = Math.pow(q[p] / 255, j.pot || 2) * j.top;
  const velas = j.velas.map(v => ({ t: v[0], o: v[1], h: v[2], l: v[3], c: v[4], cerrada: !!v[5] }));
  // fila r del mapa = precios [exp((k0 + r*g)*lb), exp((k0 + (r+1)*g)*lb))
  const pr = r => Math.exp((j.k0 + r * j.g) * lb);
  return { modo: j.modo, tf: j.tf, ms: TFS[j.tf].ms, lev: j.lev, W, h, vals, velas, ult: j.ult, hechoEn: j.hechoEn, k0: j.k0, g: j.g, lb, pr,
    perfil: j.perfil.map(x => ({ k: x[0], lado: x[1], v: x.slice(2) })), paso: j.paso, conf: new Set(j.conf || []) };
}

/* ------------------------------------------------ estado ------------------------------------------------ */
const estEl = $('#mrEstado');
function estado(k, html, reintentar){
  estEl.dataset.k = k;
  estEl.innerHTML = '<span class="zc-dot"></span><span>' + html + '</span>' + (reintentar ? '<button type="button" class="bc-btn" id="mrRetry">Reintentar</button>' : '');
  const c = $('#mrCargando');
  c.hidden = !(k === 'cargando' || (k === 'error' && !data)) || (k === 'cargando' && !!data);
  c.textContent = k === 'error' ? 'Sin datos' : 'Calculando el mapa…';
  const b = $('#mrRetry'); if(b) b.onclick = () => cargar({ nuevo: true });
}

/* ------------------------------------------------ grafico ------------------------------------------------ */
const tip = $('#mrTip'), leyenda = $('#mrOhlc');
const chart = LW.createChart($('#mrChart'), {
  autoSize: true,
  layout: { background: { type: 'solid', color: 'rgb(10,14,34)' }, textColor: '#9aa4bd', fontFamily: "'Space Grotesk', sans-serif", attributionLogo: true },
  grid: { vertLines: { visible: false }, horzLines: { color: 'rgba(255,255,255,.04)' } },
  rightPriceScale: { borderColor: '#262d3a', scaleMargins: { top: 0.06, bottom: 0.06 } },
  timeScale: { borderColor: '#262d3a', rightOffset: 30, barSpacing: 5, minBarSpacing: 0.5, timeVisible: true, secondsVisible: false,
    tickMarkFormatter: (t, type) => { const d = new Date(t * 1000);
      if(type === 0) return String(d.getFullYear()); if(type === 1) return d.toLocaleDateString('es-CO', { month: 'short' });
      if(type === 2) return d.getDate() + ' ' + d.toLocaleDateString('es-CO', { month: 'short' });
      return pad(d.getHours()) + ':' + pad(d.getMinutes()); } },
  localization: { locale: 'es-CO', priceFormatter: p => fP(p), timeFormatter: t => fFecha(t * 1000) },
  crosshair: { mode: LW.CrosshairMode.Normal, vertLine: { color: '#8891ad', labelBackgroundColor: '#2a3550' }, horzLine: { color: '#8891ad', labelBackgroundColor: '#2a3550' } },
  kineticScroll: { touch: true, mouse: false },
  handleScale: { axisPressedMouseMove: { time: true, price: true } },
});
const series = chart.addSeries(LW.CandlestickSeries, { upColor: 'rgba(0,229,160,.95)', downColor: 'rgba(255,46,99,.95)', borderVisible: false,
  wickUpColor: 'rgba(0,229,160,.95)', wickDownColor: 'rgba(255,46,99,.95)', priceLineVisible: true, priceLineColor: '#e9edf7', priceLineStyle: 2, lastValueVisible: true,
  priceFormat: { type: 'custom', formatter: p => fP(p), minMove: 0.1 } });
let barras = [];
const precioVivo = () => barras.length ? barras[barras.length - 1].close : null;
const levOn = () => data ? data.lev.map(L => !state.off[L]) : [true, true, true, true];

/* valor de una celda (fila de pantalla R = agrupada) sumando los apalancamientos encendidos */
const AG = () => Math.max(1, state.agrupar | 0);
function celda(i, R, por){
  const on = levOn(), a = AG(), out = por ? [0, 0, 0, 0] : null; let s = 0;
  for(let x = 0; x < a; x++){ const r = R * a + x; if(r >= data.h) break; const p = (i * data.h + r) * 4;
    for(let j = 0; j < 4; j++) if(on[j]){ s += data.vals[p + j]; if(out) out[j] += data.vals[p + j]; } }
  return por ? out : s;
}
function color(t){
  const PAL = PALETAS[state.paleta]; t = Math.max(0, Math.min(1, t)) * (PAL.length - 1);
  const i = Math.min(PAL.length - 2, Math.floor(t)), f = t - i, a = PAL[i], b = PAL[i + 1];
  return [a[0] + (b[0] - a[0]) * f, a[1] + (b[1] - a[1]) * f, a[2] + (b[2] - a[2]) * f];
}
/* lo que se ve: columnas y filas (de pantalla) visibles */
function vis(){
  const r = chart.timeScale().getVisibleLogicalRange(), H = $('#mrChart').clientHeight;
  const pT = series.coordinateToPrice(0), pB = series.coordinateToPrice(H);
  const HR = Math.ceil(data.h / AG()), c = (x, a, b) => Math.max(a, Math.min(b, x));
  if(!r || pT == null || pB == null) return { i0: 0, i1: data.W - 1, R0: 0, R1: HR - 1 };
  const rowOf = p => Math.floor((Math.log(Math.max(p, 1)) / data.lb - data.k0) / data.g / AG());
  return { i0: c(Math.floor(r.from), 0, data.W - 1), i1: c(Math.ceil(r.to), 0, data.W - 1), R0: c(rowOf(pB), 0, HR - 1), R1: c(rowOf(pT), 0, HR - 1) };
}
/* escala de color: percentil alto de lo que se ve (un pico aislado no apaga el resto). Enfoque: Todo <-> Ballenas */
function escalaPantalla(v){
  const vals = [];
  for(let i = v.i0; i <= v.i1; i++) for(let R = v.R0; R <= v.R1; R++){ const x = celda(i, R); if(x > 0) vals.push(x); }
  if(!vals.length) return 1;
  vals.sort((a, b) => a - b);
  const p = 0.985 + 0.0145 * state.enfoque / 100; // Ballenas: casi el maximo; Todo: recorta mas picos
  return vals[Math.min(vals.length - 1, Math.floor(p * (vals.length - 1)))] || vals[vals.length - 1];
}
/* "Cada vela": percentil alto de la columna (no el maximo), para que unas pocas filas enormes no apaguen el resto */
function topVela(i, HR){
  const vals = []; for(let R = 0; R < HR; R++){ const x = celda(i, R); if(x > 0) vals.push(x); }
  if(!vals.length) return 0; vals.sort((a, b) => a - b);
  const p = 0.95 + 0.045 * state.enfoque / 100;
  return vals[Math.floor(p * (vals.length - 1))] || vals[vals.length - 1];
}
const gamma = () => 0.4 + 0.9 * state.enfoque / 100; // Todo realza lo chico; Ballenas solo destaca lo grande
/* minimo/maximo de las velas que vienen despues de cada columna (para atenuar lo ya tocado y la proyeccion) */
function despues(){
  const n = barras.length, lo = new Float64Array(n + 1).fill(Infinity), hi = new Float64Array(n + 1).fill(-Infinity);
  for(let i = n - 1; i >= 0; i--){ lo[i] = Math.min(lo[i + 1], barras[i].low); hi[i] = Math.max(hi[i + 1], barras[i].high); }
  return { lo, hi };
}
let img = null, imgKey = '';
function imagen(){
  const v = vis(), key = [data.hechoEn, data.tf, state.paleta, state.enfoque, state.minimo, state.agrupar, state.escala, state.tocados, JSON.stringify(state.off),
    state.escala === 'pantalla' ? [v.i0, v.i1, v.R0, v.R1].join(',') : '', state.tocados ? barras.length + ':' + precioVivo() : ''].join('|');
  if(img && imgKey === key) return img;
  const W = data.W, HR = Math.ceil(data.h / AG()), c = img && img.width === W && img.height === HR ? img : document.createElement('canvas');
  c.width = W; c.height = HR;
  const g = c.getContext('2d'), id = g.createImageData(W, HR), d = id.data, top = state.escala === 'pantalla' ? escalaPantalla(v) : 0, gm = gamma(), mn = state.minimo / 100;
  const ds = state.tocados ? despues() : null;
  for(let i = 0; i < W; i++){
    let tc = top;
    if(state.escala === 'vela') tc = topVela(i, HR);
    if(!(tc > 0)) continue;
    const cl = data.velas[i] ? data.velas[i].c : 0;
    for(let R = 0; R < HR; R++){
      const x = celda(i, R); if(!(x > 0)) continue;
      const t = Math.pow(Math.min(1, x / tc), gm); if(t < mn) continue;
      const col = color(t), p = ((HR - 1 - R) * W + i) * 4;
      let a = 235;
      if(ds){ const pl = data.pr(R * AG()), ph = data.pr((R + 1) * AG()); // tocado por una vela posterior
        if((pl < cl && ds.lo[i + 1] <= ph) || (pl >= cl && ds.hi[i + 1] >= pl)) a = 70; }
      d[p] = col[0]; d[p + 1] = col[1]; d[p + 2] = col[2]; d[p + 3] = a;
    }
  }
  g.putImageData(id, 0, 0); img = c; imgKey = key; return c;
}
/* proyeccion: la ultima columna cerrada repetida hacia la derecha, sin lo que el precio ya cruzo despues */
let proy = null, proyKey = '';
function proyeccion(){
  if(data.ult < 0) return null;
  const key = imgKey + '|' + precioVivo() + '|' + barras.length;
  if(proy && proyKey === key) return proy;
  const HR = Math.ceil(data.h / AG()), c = document.createElement('canvas'); c.width = 1; c.height = HR;
  const g = c.getContext('2d'), id = g.createImageData(1, HR), i = data.ult, ds = despues(), cl = data.velas[i].c, gm = gamma(), mn = state.minimo / 100;
  const tc = state.escala === 'vela' ? topVela(i, HR) : escalaPantalla(vis());
  for(let R = 0; R < HR; R++){
    const x = celda(i, R); if(!(x > 0) || !(tc > 0)) continue;
    const pl = data.pr(R * AG()), ph = data.pr((R + 1) * AG());
    if((pl < cl && ds.lo[i + 1] <= ph) || (pl >= cl && ds.hi[i + 1] >= pl)) continue; // ya barrido
    const t = Math.pow(Math.min(1, x / tc), gm); if(t < mn) continue;
    const col = color(t), p = (HR - 1 - R) * 4; id.data[p] = col[0]; id.data[p + 1] = col[1]; id.data[p + 2] = col[2]; id.data[p + 3] = 120;
  }
  g.putImageData(id, 0, 0); proy = c; proyKey = key; return c;
}
const capa = (() => {
  let api = null;
  const ts = () => chart.timeScale();
  const rMapa = { draw(target){
    if(!data) return;
    target.useMediaCoordinateSpace(({ context: c, mediaSize }) => {
      const sp = ts().options().barSpacing, x0 = ts().logicalToCoordinate(0), x1 = ts().logicalToCoordinate(data.W - 1);
      const HR = Math.ceil(data.h / AG()), yTop = series.priceToCoordinate(data.pr(HR * AG())), yBot = series.priceToCoordinate(data.pr(0));
      if(x0 == null || x1 == null || yTop == null || yBot == null) return;
      c.save(); c.imageSmoothingEnabled = false;
      c.drawImage(imagen(), x0 - sp / 2, yTop, x1 - x0 + sp, yBot - yTop);
      if(state.proyectar){ const pj = proyeccion(), xu = ts().logicalToCoordinate(data.ult);
        if(pj && xu != null){ const xa = xu + sp / 2; if(mediaSize.width > xa) c.drawImage(pj, xa, yTop, mediaSize.width - xa, yBot - yTop); } }
      c.restore();
    });
  } };
  const rPerfil = { draw(target){ if(!data || !state.perfil) return; target.useMediaCoordinateSpace(({ context: c, mediaSize }) => dibujaPerfil(c, mediaSize.width, mediaSize.height)); } };
  const vMapa = { renderer: () => rMapa, zOrder: () => 'bottom' }, vPerfil = { renderer: () => rPerfil, zOrder: () => 'top' };
  const reloj = { coordinate(){ const p = precioVivo(), y = p == null ? null : series.priceToCoordinate(p); return y == null ? -100 : y + 19; },
    text(){ if(!barras.length) return ''; const r = Math.max(0, barras[barras.length - 1].time * 1000 + TFS[state.tf].ms - Date.now()) / 1000;
      const h = Math.floor(r / 3600), m = Math.floor(r % 3600 / 60), s = Math.floor(r % 60); return (h ? h + ':' + pad(m) : pad(m)) + ':' + pad(s); },
    textColor: () => '#0b0b10', backColor: () => '#e9edf7', visible: () => barras.length > 0, tickVisible: () => false };
  series.attachPrimitive({ attached(p){ api = p; }, detached(){ api = null; }, paneViews(){ return [vMapa, vPerfil]; }, priceAxisViews(){ return [reloj]; }, updateAllViews(){} });
  return { refresh(){ if(api && api.requestUpdate) api.requestUpdate(); } };
})();

/* ------------------------------------------------ perfil (ultima columna cerrada) ------------------------------------------------ */
const PERFIL = 0.2;
let perfilHover = null;
/* filas del perfil agrupadas como el mapa, sin lo que el precio en vivo ya cruzo */
function filasPerfil(){
  if(!data || data.ult < 0) return [];
  const on = levOn(), gpx = data.g * AG(), m = new Map(), ds = despues(), i = data.ult;
  for(const f of data.perfil){
    const p = Math.exp(f.k * data.lb);
    if(f.lado === 1 ? ds.lo[i + 1] <= p * Math.exp(data.lb) : ds.hi[i + 1] >= p) continue;
    const R = Math.floor((f.k - data.k0) / gpx); let e = m.get(R); if(!e){ e = { R, lado: f.lado, v: [0, 0, 0, 0], conf: false }; m.set(R, e); }
    if(data.conf.has(f.k)) e.conf = true;
    for(let j = 0; j < 4; j++) if(on[j]) e.v[j] += f.v[j];
  }
  return Array.from(m.values()).map(e => Object.assign(e, { t: e.v[0] + e.v[1] + e.v[2] + e.v[3], pl: Math.exp((data.k0 + e.R * gpx) * data.lb), ph: Math.exp((data.k0 + (e.R + 1) * gpx) * data.lb) })).filter(e => e.t > 0);
}
function dibujaPerfil(c, W, H){
  const filas = filasPerfil(); if(!filas.length) return;
  const x0 = W * (1 - PERFIL), ancho = W * PERFIL - 4, mx = filas.reduce((a, f) => Math.max(a, f.t), 0);
  const P0 = precioVivo() || data.velas[data.ult].c;
  c.save(); c.globalAlpha = 0.85;
  for(const f of filas){
    const y1 = series.priceToCoordinate(f.ph), y2 = series.priceToCoordinate(f.pl); if(y1 == null || y2 == null || y2 < 0 || y1 > H) continue;
    const hh = Math.max(1, y2 - y1 - (y2 - y1 > 4 ? 1 : 0));
    let x = W - 2;
    for(let j = 0; j < 4; j++){ if(!f.v[j]) continue; const w = f.v[j] / mx * ancho; x -= w; c.fillStyle = COL_LEV[data.lev[j]]; c.fillRect(x, y1, w, hh); }
  }
  c.globalAlpha = 1;
  // confluencia (mapa combinado): rombo dorado a la izquierda del perfil
  if(data.conf.size){ c.fillStyle = C_CF; for(const f of filas){ if(!f.conf) continue;
    const y = series.priceToCoordinate((f.pl + f.ph) / 2); if(y == null || y < 0 || y > H) continue;
    c.beginPath(); c.moveTo(x0 - 12, y - 4); c.lineTo(x0 - 8, y); c.lineTo(x0 - 12, y + 4); c.lineTo(x0 - 16, y); c.closePath(); c.fill(); } }
  // curva acumulada desde el precio: hacia arriba shorts (rojo), hacia abajo longs (verde)
  const up = filas.filter(f => f.lado === 2).sort((a, b) => a.pl - b.pl), dn = filas.filter(f => f.lado === 1).sort((a, b) => b.pl - a.pl);
  let su = 0, sd = 0; up.forEach(f => su += f.t); dn.forEach(f => sd += f.t);
  const tot = Math.max(su, sd) || 1, yP = series.priceToCoordinate(P0);
  const curva = (arr, col, borde) => { if(!arr.length || yP == null) return; let acc = 0; c.beginPath(); c.moveTo(W - 2, yP);
    for(const f of arr){ acc += f.t; const y = series.priceToCoordinate(borde(f)); if(y == null) continue; c.lineTo(W - 2 - acc / tot * ancho, y); }
    c.strokeStyle = col; c.lineWidth = 1.6; c.stroke(); };
  curva(up, C_S, f => f.ph); curva(dn, C_L, f => f.pl);
  // POC: el nivel mas grande de cada lado
  const poc = (arr, col) => { const f = arr.reduce((a, b) => !a || b.t > a.t ? b : a, null); if(!f) return; const y = series.priceToCoordinate((f.pl + f.ph) / 2); if(y == null) return;
    c.setLineDash([4, 4]); c.strokeStyle = col; c.lineWidth = 1; c.beginPath(); c.moveTo(0, y); c.lineTo(W, y); c.stroke(); c.setLineDash([]); };
  poc(up, C_S); poc(dn, C_L);
  if(perfilHover){
    const f = perfilHover, y = series.priceToCoordinate((f.pl + f.ph) / 2);
    if(y != null){ c.strokeStyle = f.lado === 2 ? C_S : C_L; c.lineWidth = 1.5; c.beginPath(); c.moveTo(x0 - W * 0.05, y); c.lineTo(W - 2, y); c.stroke(); }
  }
  c.restore();
}

/* ------------------------------------------------ leyenda, cabecera y cartel ------------------------------------------------ */
function pintaLeyenda(b){
  if(!b){ leyenda.textContent = ''; return; }
  const ch = (b.close - b.open) / b.open * 100, cl = b.close >= b.open ? 'is-buy' : 'is-sell';
  leyenda.innerHTML = `<b>BTCUSDT</b> <span class="bc-dim">${esc(TFS[state.tf].txt)} · ${MAPA === 'mix' ? 'Combinado · ' : ''}${state.modo === 'swing' ? 'Swing' : 'Scalping'}</span> <span class="${cl}">O ${fP(b.open)} H ${fP(b.high)} L ${fP(b.low)} C ${fP(b.close)} ${ch >= 0 ? '+' : ''}${nf2.format(ch)} %</span>`;
}
function pintaCabecera(){
  if(!barras.length) return;
  const p = precioVivo(), ref = barras[Math.max(0, barras.length - 1 - Math.round(864e5 / TFS[state.tf].ms))].open, ch = (p - ref) / ref * 100;
  $('#mrPrecio').textContent = fP(p);
  const e = $('#mrCambio'); e.textContent = (ch >= 0 ? '+' : '') + nf2.format(ch) + ' %'; e.className = 'zc-cambio ' + (ch >= 0 ? 'is-up' : 'is-dn');
}
function cartel(html, x, y){
  tip.innerHTML = html; tip.hidden = false;
  const tw = tip.offsetWidth, th = tip.offsetHeight, cw = $('#mrChart').clientWidth;
  tip.style.left = Math.max(4, Math.min(cw - tw - 4, x + (x > cw / 2 ? -tw - 14 : 14))) + 'px';
  tip.style.top = Math.max(4, y - th - 12) + 'px';
}
const filaLev = (v) => data.lev.map((L, j) => state.off[L] ? '' : `<span class="mr-tl"><i style="background:${COL_LEV[L]}"></i>${L}x <b>${fI(v[j])}</b></span>`).join('');
chart.subscribeCrosshairMove(p => {
  pintaLeyenda(p.logical != null && barras[Math.round(p.logical)] || barras[barras.length - 1]);
  const antes = perfilHover; perfilHover = null;
  if(!data || !p.point){ tip.hidden = true; if(antes) capa.refresh(); return; }
  const precio = series.coordinateToPrice(p.point.y), P0 = precioVivo();
  if(precio == null){ tip.hidden = true; return; }
  const dist = (precio - P0) / P0 * 100;
  // sobre el perfil
  if(state.perfil && p.point.x > $('#mrChart').clientWidth * (1 - PERFIL) - 10){
    const filas = filasPerfil(), f = filas.find(f => precio >= f.pl && precio < f.ph);
    if(f){
      perfilHover = f;
      const lado = f.lado === 2 ? filas.filter(x => x.lado === 2 && x.pl <= f.pl) : filas.filter(x => x.lado === 1 && x.pl >= f.pl);
      const acc = lado.reduce((a, x) => a + x.t, 0);
      cartel(`<b>${fP(f.pl)} – ${fP(f.ph)}</b> · <span class="${f.lado === 2 ? 'zc-s' : 'zc-l'}">${f.lado === 2 ? 'Shorts' : 'Longs'}</span> · ${fPct(dist)}<br>${filaLev(f.v)}<br>Total <b>${fI(f.t)}</b> · Acumulado hasta aquí <b>${fI(acc)}</b>${f.conf ? `<br><span style="color:${C_CF}">◆ Confluencia: los dos modelos marcan esta zona</span>` : ''}`, p.point.x, p.point.y);
      capa.refresh(); return;
    }
  }
  if(antes) capa.refresh();
  if(p.logical == null){ tip.hidden = true; return; }
  let i = Math.round(p.logical), proyectado = false;
  if(i >= data.W || (data.velas[i] && !data.velas[i].cerrada)){ if(!state.proyectar || data.ult < 0){ tip.hidden = true; return; } i = data.ult; proyectado = true; }
  if(i < 0){ tip.hidden = true; return; }
  const R = Math.floor((Math.log(precio) / data.lb - data.k0) / data.g / AG());
  if(R < 0 || R >= Math.ceil(data.h / AG())){ tip.hidden = true; return; }
  const v = celda(i, R, true), t = v.reduce((a, b) => a + b, 0);
  if(!(t > 0)){ tip.hidden = true; return; }
  const pl = data.pr(R * AG()), ph = data.pr((R + 1) * AG()), lado = pl < data.velas[i].c ? 'Longs' : 'Shorts';
  cartel(`<b>${fP(pl)} – ${fP(ph)}</b> · <span class="${lado === 'Shorts' ? 'zc-s' : 'zc-l'}">${lado}</span> · ${fPct(dist)}<br>${filaLev(v)}<br>Total <b>${fI(t)}</b> · <span class="bc-dim">${proyectado ? 'proyectado (última vela cerrada)' : esc(fFecha(data.velas[i].t))}</span>`, p.point.x, p.point.y);
});
const ahora = $('#mrAhora');
chart.timeScale().subscribeVisibleLogicalRangeChange(r => { ahora.hidden = !r || r.to >= barras.length - 2; if(data && state.escala === 'pantalla') capa.refresh(); });
ahora.addEventListener('click', () => { const ts = chart.timeScale(), r = ts.getVisibleLogicalRange(); if(!r) return; const n = r.to - r.from;
  ts.setVisibleLogicalRange({ from: barras.length - 1 - n * 0.75, to: barras.length - 1 + n * 0.25 }); });

function ponDatos(prev){
  if(!data){ barras = []; series.setData([]); capa.refresh(); dibujaTodo(); return; }
  const ts = chart.timeScale(), rango = prev ? ts.getVisibleLogicalRange() : null;
  const vivo = barras.length && prev ? barras[barras.length - 1] : null;
  barras = data.velas.map(v => ({ time: v.t / 1000, open: v.o, high: v.h, low: v.l, close: v.c }));
  if(vivo && vivo.time >= barras[barras.length - 1].time){ if(vivo.time === barras[barras.length - 1].time) barras[barras.length - 1] = vivo; else barras.push(vivo); }
  series.setData(barras);
  if(rango && prev){ const corr = Math.round((data.velas[0].t - prev.velas[0].t) / data.ms); ts.setVisibleLogicalRange({ from: rango.from - corr, to: rango.to - corr }); }
  else { const n = Math.min(barras.length, Math.max(60, Math.round($('#mrChart').clientWidth / 6))); ts.setVisibleLogicalRange({ from: barras.length - n, to: barras.length - 1 + n * 0.3 }); }
  img = null; proy = null; capa.refresh(); dibujaTodo(); pintaCabecera(); pintaLeyenda(barras[barras.length - 1]);
}

/* ------------------------------------------------ precio en vivo ------------------------------------------------ */
let ws = null, wsTf = null, wsFuente = 0, wsTimer = 0, ping = 0, ultMsg = 0, sondeo = 0, ultPanel = 0;
function vela(t, o, h, l, c){
  if(!barras.length || state.tf !== wsTf || !data) return;
  const b = { time: Math.floor(t / 1000), open: o, high: h, low: l, close: c }, last = barras[barras.length - 1];
  if(!(b.time >= last.time) || ![o, h, l, c].every(isFinite)) return;
  if(b.time === last.time) barras[barras.length - 1] = b; else barras.push(b);
  series.update(b); pintaCabecera(); pintaLeyenda(b);
  if(Date.now() - ultPanel > 1500){ ultPanel = Date.now(); capa.refresh(); paneles(); }
}
function cierraWs(){ clearTimeout(wsTimer); clearInterval(ping); if(ws){ ws.onclose = ws.onmessage = ws.onerror = null; try { ws.close(); } catch(e){} ws = null; } }
function recibido(){ ultMsg = Date.now(); if(sondeo){ clearInterval(sondeo); sondeo = 0; } }
function conecta(){
  cierraWs();
  if(document.visibilityState !== 'visible') return;
  const R = TFS[state.tf], tf = wsTf = state.tf, fuente = wsFuente;
  ultMsg = Date.now();
  try {
    if(fuente === 0){
      ws = new WebSocket(`wss://fstream.binance.com/market/ws/${SYM.toLowerCase()}@kline_${tf}`);
      ws.onmessage = e => { try { const k = JSON.parse(e.data).k; if(k){ recibido(); vela(k.t, +k.o, +k.h, +k.l, +k.c); } } catch(x){} };
    } else {
      ws = new WebSocket('wss://stream.bybit.com/v5/public/linear');
      ws.onopen = () => { ws.send(JSON.stringify({ op: 'subscribe', args: [`kline.${R.by}.${SYM}`] })); ping = setInterval(() => { try { ws.send('{"op":"ping"}'); } catch(e){} }, 20000); };
      ws.onmessage = e => { try { const j = JSON.parse(e.data); if(Array.isArray(j.data) && j.data.length){ recibido(); j.data.forEach(k => vela(+k.start, +k.open, +k.high, +k.low, +k.close)); } } catch(x){} };
    }
    ws.onclose = () => { if(wsTf !== tf) return; wsFuente = 1 - fuente; wsTimer = setTimeout(conecta, 2000); };
  } catch(e){ wsFuente = 1 - fuente; wsTimer = setTimeout(conecta, 3000); }
}
async function sondea(){
  const tf = state.tf;
  try { const j = await getJSON(`https://fapi.binance.com/fapi/v1/klines?symbol=${SYM}&interval=${tf}&limit=1`); const k = j[0]; if(tf === state.tf && k) vela(k[0], +k[1], +k[2], +k[3], +k[4]); return; } catch(e){}
  try { const j = await getJSON(`https://api.bybit.com/v5/market/kline?category=linear&symbol=${SYM}&interval=${TFS[tf].by}&limit=1`); const k = j.result.list[0]; if(tf === state.tf && k) vela(+k[0], +k[1], +k[2], +k[3], +k[4]); } catch(e){}
}
setInterval(() => {
  if(document.visibilityState !== 'visible' || !barras.length) return;
  if(Date.now() - ultMsg > 10000){ if(!sondeo){ sondea(); sondeo = setInterval(sondea, 3000); } wsFuente = 1 - wsFuente; conecta(); }
}, 2000);

/* ------------------------------------------------ tarjetas y zonas ------------------------------------------------ */
function paneles(){
  const filas = filasPerfil(), P = precioVivo();
  if(!filas.length || !P){ $('#mrCards').innerHTML = ''; $('#mrTabla').innerHTML = ''; return; }
  const lim = state.modo === 'swing' ? 15 : 5, cerca = filas.filter(f => Math.abs((f.pl + f.ph) / 2 / P - 1) * 100 <= lim);
  const sh = cerca.filter(f => f.lado === 2).sort((a, b) => b.t - a.t)[0], lg = cerca.filter(f => f.lado === 1).sort((a, b) => b.t - a.t)[0];
  const b3 = state.modo === 'swing' ? 10 : 3; let s3 = 0, l3 = 0;
  for(const f of filas){ const d = Math.abs((f.pl + f.ph) / 2 / P - 1) * 100; if(d > b3) continue; if(f.lado === 2) s3 += f.t; else l3 += f.t; }
  const tot = s3 + l3 || 1, dist = f => fPct(((f.pl + f.ph) / 2 - P) / P * 100);
  const z = (f, cls) => f ? `<div class="zc-big">${fP(f.pl)} – ${fP(f.ph)}</div><div class="zc-small">Intensidad ${fI(f.t)} · a ${dist(f)}</div>` : `<div class="zc-big">–</div><div class="zc-small">Nada en ±${lim} %</div>`;
  $('#mrCards').innerHTML =
    `<div class="zc-card"><h3>Precio BTC</h3><div class="zc-big">${fP(P)}</div><div class="zc-small">Mapa al cierre de las ${esc(hhmm(new Date(data.velas[data.ult].t + data.ms)))}</div></div>` +
    `<div class="zc-card is-s"><h3>Shorts más fuertes arriba</h3>${z(sh)}</div>` +
    `<div class="zc-card is-l"><h3>Longs más fuertes abajo</h3>${z(lg)}</div>` +
    `<div class="zc-card"><h3>Balanza ±${b3} %</h3><div class="zc-split mr-split"><span style="width:${s3 / tot * 100}%"></span><span style="width:${l3 / tot * 100}%"></span></div>` +
    `<div class="zc-small"><span style="color:${C_S}">Arriba ${Math.round(s3 / tot * 100)} %</span> · <span style="color:${C_L}">Abajo ${Math.round(l3 / tot * 100)} %</span></div></div>`;
  const rows = cerca.slice().sort((a, b) => b.t - a.t).slice(0, 10), mx = rows.reduce((a, f) => Math.max(a, f.t), 0) || 1;
  $('#mrZonasNota').textContent = `Hasta ±${lim} % del precio, con los apalancamientos encendidos.`;
  $('#mrTabla').innerHTML = `<thead><tr><th>Zona</th><th>Lado</th><th class="num">Distancia</th><th>Intensidad</th><th>Por apalancamiento</th></tr></thead><tbody>` +
    (rows.length ? rows.map(f => `<tr><td>${f.conf ? `<span style="color:${C_CF}" title="Confluencia: los dos modelos marcan esta zona">◆</span> ` : ''}${fP(f.pl)} – ${fP(f.ph)}</td><td><span class="zc-lado ${f.lado === 2 ? 'is-s' : 'is-l'}">${f.lado === 2 ? 'Short' : 'Long'}</span></td><td class="num">${dist(f)}</td>` +
      `<td><span class="zc-int"><i style="--w:${Math.round(f.t / mx * 100)}"></i>${fI(f.t)}</span></td><td class="mr-tl-cel">${filaLev(f.v)}</td></tr>`).join('') : '<tr class="is-empty"><td colspan="5">Sin zonas cerca del precio</td></tr>') + '</tbody>';
}

/* ------------------------------------------------ controles ------------------------------------------------ */
function seg(sel, val){ document.querySelectorAll(sel + ' [role=radio]').forEach(b => b.setAttribute('aria-checked', String(b.dataset.v === String(val) || b.dataset.modo === val || b.dataset.tf === val))); }
function pintaTfs(){
  $('#mrTfs').innerHTML = MODOS[state.modo].tfs.map(tf => `<button type="button" role="radio" data-tf="${tf}" aria-checked="${tf === state.tf}">${TFS[tf].txt}</button>`).join('');
  $('#mrLevs').innerHTML = MODOS[state.modo].lev.map(L => `<button type="button" class="mr-lev" data-lev="${L}" aria-pressed="${!state.off[L]}" style="--c:${COL_LEV[L]}" title="Mostrar u ocultar ${L}x">${L}x</button>`).join('');
  $('#mrLeyLev').innerHTML = MODOS[state.modo].lev.map(L => `<i style="background:${COL_LEV[L]}"></i>${L}x`).join(' ') + ` <i class="zc-s"></i>Shorts <i class="zc-l"></i>Longs (curva)` + (MAPA === 'mix' ? ` <span style="color:${C_CF}">◆</span> Confluencia` : '');
  seg('#mrModo', state.modo);
  const P = PALETAS[state.paleta]; $('#mrEscalaBar').style.background = `linear-gradient(90deg,${P.map(c => `rgb(${c.join(',')})`).join(',')})`;
}
function dibujaTodo(){ pintaTfs(); paneles(); }
function cambiaTf(tf){ if(tf === state.tf) return; state.tf = tf; state.modo = TFS[tf].modo; save(); data = null; img = null; ponDatos(null); pintaTfs(); conecta(); cargar({ nuevo: true }); }
$('#mrModo').addEventListener('click', e => { const b = e.target.closest('[data-modo]'); if(!b || b.dataset.modo === state.modo) return; cambiaTf(MODOS[b.dataset.modo].def); });
$('#mrTfs').addEventListener('click', e => { const b = e.target.closest('[data-tf]'); if(b) cambiaTf(b.dataset.tf); });
$('#mrLevs').addEventListener('click', e => { const b = e.target.closest('[data-lev]'); if(!b) return; const L = b.dataset.lev;
  if(state.off[L]) delete state.off[L]; else { const on = MODOS[state.modo].lev.filter(x => !state.off[x]); if(on.length <= 1) return; state.off[L] = 1; }
  save(); img = null; pintaTfs(); capa.refresh(); paneles(); });
const panel = (btn, box) => $(btn).addEventListener('click', () => { const el = $(box), abre = el.hidden; el.hidden = !abre; $(btn).setAttribute('aria-expanded', String(abre)); });
panel('#mrAjBtn', '#mrAjustes'); panel('#mrAyBtn', '#mrAyuda');
const repinta = () => { save(); img = null; proy = null; pintaTfs(); capa.refresh(); paneles(); };
$('#mrEnfoque').value = state.enfoque; $('#mrMinimo').value = state.minimo; $('#mrMinimoV').textContent = state.minimo + ' %';
$('#mrEnfoque').addEventListener('input', e => { state.enfoque = +e.target.value; repinta(); });
$('#mrMinimo').addEventListener('input', e => { state.minimo = +e.target.value; $('#mrMinimoV').textContent = state.minimo + ' %'; repinta(); });
for(const [sel, k, num] of [['#mrAgrupar', 'agrupar', true], ['#mrEscala', 'escala'], ['#mrPaleta', 'paleta']]){
  seg(sel, state[k]);
  $(sel).addEventListener('click', e => { const b = e.target.closest('[data-v]'); if(!b) return; state[k] = num ? +b.dataset.v : b.dataset.v; seg(sel, state[k]); repinta(); });
}
for(const [id, k] of [['#mrProyectar', 'proyectar'], ['#mrTocados', 'tocados'], ['#mrPerfil', 'perfil']]){
  $(id).checked = !!state[k]; $(id).addEventListener('change', e => { state[k] = e.target.checked; repinta(); });
}
$('#mrFull').addEventListener('click', () => { const w = document.querySelector('.zc-mapa-wrap'), on = !w.classList.contains('zc-full'); w.classList.toggle('zc-full', on); document.body.classList.toggle('zc-full-on', on); });

/* capa de posiciones reales: solo se dibuja encima, no entra en nada de lo de arriba */
if(window.SKCMedido) window.SKCMedido.monta({ chart, series, token: sbToken, precio: precioVivo, activo: () => !!data, disponible: () => true, fecha: t => hhmm(new Date(t)) });

/* ------------------------------------------------ arranque ------------------------------------------------ */
pintaTfs();
conecta();
cargar({ nuevo: true });
setInterval(() => { if(document.visibilityState === 'visible' && barras.length) capa.refresh(); }, 1000); // cuenta regresiva
setInterval(() => { if(document.visibilityState === 'visible' && !cargando && Date.now() - ultimoIntento >= REFRESCO) cargar(); }, 5000);
document.addEventListener('visibilitychange', () => { if(document.visibilityState === 'visible'){ conecta(); if(Date.now() - ultimoIntento >= REFRESCO) cargar(); } else cierraWs(); });
})();
