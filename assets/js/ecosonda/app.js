/* Ecosonda de Liquidez - PAGINA (21-dic-2026, herramienta 14 de La Guarida). Solo DIBUJA: el mapa lo calcula el servidor de
   SkillCash con la sesion de quien tiene acceso. Candado igual que La Guarida (WIP_UNLOCKED_USER_IDS). */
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
if(!UNLOCKED.includes(sessionUserId())){ $('#ecLock').hidden = false; $('#ecApp').classList.add('bc-locked'); return; }

/* ------------------------------------------------ constantes ------------------------------------------------ */
const LW = window.LightweightCharts;
const SRV = 'https://skillcash-marea.juanchodigital86.workers.dev', SYM = 'BTCUSDT';
const TFS = { '15m': { ms: 9e5, txt: '15m', by: '15' }, '1h': { ms: 36e5, txt: '1H', by: '60' }, '4h': { ms: 144e5, txt: '4H', by: '240' } };
// las tres capas del mapa, en el orden en que las manda el servidor
const CAPAS = [
  { k: 'med', txt: 'Medido', col: '#2fe6c8', d: 'Posiciones reales, con su precio de liquidación verdadero' },
  { k: 'est', txt: 'Estimado', col: '#6d7bff', d: 'Lo que todavía no se puede medir: se calcula' },
  { k: 'mur', txt: 'Muros', col: '#ffc94d', d: 'Refuerzo donde además hay órdenes grandes esperando' },
];
const C_MURO = '#ffc94d', C_L = '#2fd27a', C_S = '#ff5a6e', MURO_MIN = 35; // desde aquí se marca "muro + zona"
const PALETAS = {
  marea: [[10,14,34],[18,36,92],[22,78,150],[16,138,170],[40,196,160],[170,228,96],[255,214,70],[255,120,60]],
  fuego: [[15,11,24],[55,12,40],[115,20,45],[180,45,35],[230,105,30],[250,180,50],[255,245,190]],
  hielo: [[10,14,34],[18,28,70],[28,62,125],[36,115,175],[70,175,215],[160,225,245],[250,253,255]],
};
const TIMEOUT = 12000, REFRESCO = 60e3, STORE = 'skc-ecosonda-v1';
const state = { tf: '15m', off: {}, enfoque: 35, minimo: 12, agrupar: 2, escala: 'vela', paleta: 'marea', proyectar: true, tocados: false, perfil: true };
try { Object.assign(state, JSON.parse(localStorage.getItem(STORE) || '{}')); } catch(e){}
if(!TFS[state.tf]) state.tf = '15m';
if(!PALETAS[state.paleta]) state.paleta = 'marea';
if(!state.off || (state.off.med && state.off.est)) state.off = {};
const save = () => { try { localStorage.setItem(STORE, JSON.stringify(state)); } catch(e){} };
if(!LW){ $('#ecEstado').textContent = 'No se pudo cargar el gráfico. Recarga la página.'; return; }

/* ------------------------------------------------ formato (es-CO) ------------------------------------------------ */
const nf = (a, b) => new Intl.NumberFormat('es-CO', { minimumFractionDigits: a, maximumFractionDigits: b });
const nf0 = nf(0, 0), nf1 = nf(1, 1), nf2 = nf(2, 2);
const fP = v => v == null || !isFinite(v) ? '–' : nf1.format(v), fP0 = v => nf0.format(v);
const fPct = v => (v > 0 ? '+' : v < 0 ? '−' : '') + nf2.format(Math.abs(v)) + ' %';
const fParte = v => !(v > 0) ? '0 %' : v < 0.1 ? nf1.format(v * 100) + ' %' : nf0.format(v * 100) + ' %';
const fUsd = m => !(m > 0) ? '–' : m >= 1 ? '$' + nf1.format(m) + ' M' : '$' + nf0.format(m * 1e3) + ' mil'; // llega en millones
const pad = n => String(n).padStart(2, '0');
const hhmm = d => { const h = d.getHours(), h12 = h % 12 || 12; return h12 + ':' + pad(d.getMinutes()) + (h < 12 ? ' a. m.' : ' p. m.'); };
const fDia = t => new Date(t).toLocaleDateString('es-CO', { day: 'numeric', month: 'short' });
const fFecha = t => fDia(t) + ', ' + hhmm(new Date(t));
const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

/* ------------------------------------------------ red ------------------------------------------------ */
async function getJSON(url){
  const ac = new AbortController(), t = setTimeout(() => ac.abort(), TIMEOUT);
  try { const r = await fetch(url, { signal: ac.signal, cache: 'no-store' }); if(!r.ok) throw new Error('http ' + r.status); return await r.json(); } finally { clearTimeout(t); }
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
async function servidor(tf){
  const tok = await sbToken();
  if(!tok){ const e = new Error('sesion'); e.code = 'sin-sesion'; throw e; }
  const ac = new AbortController(), t = setTimeout(() => ac.abort(), 30000);
  try {
    const r = await fetch(SRV + '/ecosonda', { method: 'POST', signal: ac.signal, cache: 'no-store', headers: { Authorization: 'Bearer ' + tok, 'Content-Type': 'application/json' }, body: JSON.stringify({ tf }) });
    const j = await r.json().catch(() => ({}));
    if(!r.ok || !j.ok){ const e = new Error(j.error || 'http ' + r.status); e.code = j.error || (r.status === 404 ? 'apagada' : 'servidor'); throw e; }
    return j;
  } finally { clearTimeout(t); }
}

/* ------------------------------------------------ carga ------------------------------------------------ */
let data = null, seq = 0, cargando = false, ultimoIntento = 0;
async function cargar(opt){
  const my = ++seq, tf = state.tf;
  cargando = true; ultimoIntento = Date.now();
  if(!data || (opt && opt.nuevo)) estado('cargando', 'Escuchando el fondo…');
  try {
    const j = await servidor(tf);
    if(my !== seq) return;
    const prev = data && data.tf === tf ? data : null;
    data = decodifica(j); toque = { lo: j.precio, hi: j.precio };
    const viejo = Date.now() - j.hechoEn > 10 * 6e4;
    estado(viejo ? 'viejo' : 'ok', `<b>Mapa en vivo</b> · actualizado ${hhmm(new Date(j.hechoEn))}${viejo ? ' · <span>el servidor está atrasado</span>' : ''} · midiendo desde el ${esc(fFecha(j.medidoDesde))}`);
    ponDatos(prev);
  } catch(e){
    if(my !== seq) return;
    if(e.code === 'sin-sesion') estado('error', 'Tu sesión venció. Vuelve a entrar a SkillCash e intenta de nuevo.', true);
    else if(e.code === 'sin-acceso') estado('error', 'Tu cuenta todavía no tiene acceso a esta herramienta.');
    else if(e.code === 'apagada') estado('error', 'La Ecosonda todavía no está encendida: falta activar su robot en el servidor.', true);
    else if(e.code === 'preparando') estado('error', 'La Ecosonda se está preparando: necesita unos minutos para tomar sus primeras medidas. Prueba en un momento.', true);
    else if(data && data.tf === tf) estado('viejo', `No se pudo actualizar. Se muestra el mapa de las ${hhmm(new Date(data.hechoEn))}: <b>no es nuevo</b> (el precio sí sigue en vivo).`, true);
    else { data = null; ponDatos(null); estado('error', 'No se pudo traer el mapa. Revisa tu conexión e intenta de nuevo.', true); }
  } finally { if(my === seq) cargando = false; }
}
function decodifica(j){
  const W = j.velas.length, h = j.h, bin = atob(j.q), vals = new Float32Array(W * h * 3);
  for(let p = 0; p < bin.length; p++){ const q = bin.charCodeAt(p); if(q) vals[p] = Math.pow(q / 255, 3) * j.top; }
  const paso = j.bf * j.g; // cada fila del mapa cubre este tramo de precio
  return Object.assign({}, j, { q: null, W, vals, paso, ms: TFS[j.tf].ms, pr: r => (j.k0 + r * j.g) * j.bf, velas: j.velas.map(v => ({ t: v[0], o: v[1], h: v[2], l: v[3], c: v[4], cerrada: !!v[5] })) });
}
let toque = { lo: Infinity, hi: 0 }; // lo que el precio en vivo ya cruzó desde que se hizo el mapa

/* ------------------------------------------------ estado ------------------------------------------------ */
const estEl = $('#ecEstado');
function estado(k, html, reintentar){
  estEl.dataset.k = k;
  estEl.innerHTML = '<span class="zc-dot"></span><span>' + html + '</span>' + (reintentar ? '<button type="button" class="bc-btn" id="ecRetry">Reintentar</button>' : '');
  const c = $('#ecCargando');
  c.hidden = !!data && data.tf === state.tf || !(k === 'cargando' || k === 'error');
  c.textContent = k === 'error' ? 'Sin datos' : 'Escuchando el fondo…';
  const b = $('#ecRetry'); if(b) b.onclick = () => cargar({ nuevo: true });
}

/* ------------------------------------------------ grafico ------------------------------------------------ */
const tip = $('#ecTip'), leyenda = $('#ecOhlc');
const chart = LW.createChart($('#ecChart'), {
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
const capaOn = () => CAPAS.map(c => !state.off[c.k]);

/* valor de una celda (fila de pantalla R = agrupada) sumando las capas encendidas */
const AG = () => Math.max(1, state.agrupar | 0), filasPant = () => Math.ceil(data.h / AG());
function celda(i, R, por){
  const on = capaOn(), a = AG(), out = por ? [0, 0, 0] : null; let s = 0;
  for(let x = 0; x < a; x++){ const r = R * a + x; if(r >= data.h) break; const p = (i * data.h + r) * 3;
    for(let j = 0; j < 3; j++) if(on[j]){ s += data.vals[p + j]; if(out) out[j] += data.vals[p + j]; } }
  return por ? out : s;
}
function color(t){
  const PAL = PALETAS[state.paleta]; t = Math.max(0, Math.min(1, t)) * (PAL.length - 1);
  const i = Math.min(PAL.length - 2, Math.floor(t)), f = t - i, a = PAL[i], b = PAL[i + 1];
  return [a[0] + (b[0] - a[0]) * f, a[1] + (b[1] - a[1]) * f, a[2] + (b[2] - a[2]) * f];
}
const filaDe = p => Math.floor((p / data.bf - data.k0) / data.g / AG());
function vis(){
  const r = chart.timeScale().getVisibleLogicalRange(), H = $('#ecChart').clientHeight, pT = series.coordinateToPrice(0), pB = series.coordinateToPrice(H);
  const HR = filasPant(), c = (x, a, b) => Math.max(a, Math.min(b, x));
  if(!r || pT == null || pB == null) return { i0: 0, i1: data.W - 1, R0: 0, R1: HR - 1 };
  return { i0: c(Math.floor(r.from), 0, data.W - 1), i1: c(Math.ceil(r.to), 0, data.W - 1), R0: c(filaDe(pB), 0, HR - 1), R1: c(filaDe(pT), 0, HR - 1) };
}
const pctil = (vals, p) => { if(!vals.length) return 0; vals.sort((a, b) => a - b); return vals[Math.floor(p * (vals.length - 1))] || vals[vals.length - 1]; };
/* escala de color: percentil alto (un pico aislado no apaga el resto). Enfoque: Todo <-> Ballenas */
function escalaPantalla(v){ const vals = []; for(let i = v.i0; i <= v.i1; i++) for(let R = v.R0; R <= v.R1; R++){ const x = celda(i, R); if(x > 0) vals.push(x); } return pctil(vals, 0.985 + 0.0145 * state.enfoque / 100) || 1; }
function topVela(i, HR){ const vals = []; for(let R = 0; R < HR; R++){ const x = celda(i, R); if(x > 0) vals.push(x); } return pctil(vals, 0.95 + 0.045 * state.enfoque / 100); }
const gamma = () => 0.4 + 0.9 * state.enfoque / 100; // Todo realza lo chico; Ballenas solo destaca lo grande
/* minimo/maximo de las velas que vienen despues de cada columna (para atenuar lo ya tocado) */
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
  const W = data.W, HR = filasPant(), c = document.createElement('canvas'); c.width = W; c.height = HR;
  const g = c.getContext('2d'), id = g.createImageData(W, HR), d = id.data, top = state.escala === 'pantalla' ? escalaPantalla(v) : 0, gm = gamma(), mn = state.minimo / 100, ds = state.tocados ? despues() : null;
  for(let i = 0; i < W; i++){
    const tc = state.escala === 'vela' ? topVela(i, HR) : top; if(!(tc > 0)) continue;
    const cl = data.velas[i].c;
    for(let R = 0; R < HR; R++){
      const x = celda(i, R); if(!(x > 0)) continue;
      const t = Math.pow(Math.min(1, x / tc), gm); if(t < mn) continue;
      const col = color(t), p = ((HR - 1 - R) * W + i) * 4; let a = 235;
      if(ds){ const pl = data.pr(R * AG()), ph = data.pr((R + 1) * AG()); if((pl < cl && ds.lo[i + 1] <= ph) || (pl >= cl && ds.hi[i + 1] >= pl)) a = 70; } // tocado por una vela posterior
      d[p] = col[0]; d[p + 1] = col[1]; d[p + 2] = col[2]; d[p + 3] = a;
    }
  }
  g.putImageData(id, 0, 0); img = c; imgKey = key; return c;
}
/* proyeccion: la ultima columna (= ahora) repetida hacia la derecha, sin lo que el precio en vivo ya cruzo */
let proy = null, proyKey = '';
const cruzado = (pl, ph) => ph > toque.lo && pl < toque.hi;
function proyeccion(){
  const key = imgKey + '|' + toque.lo + '|' + toque.hi; if(proy && proyKey === key) return proy;
  const HR = filasPant(), c = document.createElement('canvas'); c.width = 1; c.height = HR;
  const g = c.getContext('2d'), id = g.createImageData(1, HR), i = data.W - 1, gm = gamma(), mn = state.minimo / 100, tc = state.escala === 'vela' ? topVela(i, HR) : escalaPantalla(vis());
  for(let R = 0; R < HR; R++){
    const x = celda(i, R); if(!(x > 0) || !(tc > 0) || cruzado(data.pr(R * AG()), data.pr((R + 1) * AG()))) continue;
    const t = Math.pow(Math.min(1, x / tc), gm); if(t < mn) continue;
    const col = color(t), p = (HR - 1 - R) * 4; id.data[p] = col[0]; id.data[p + 1] = col[1]; id.data[p + 2] = col[2]; id.data[p + 3] = 120;
  }
  g.putImageData(id, 0, 0); proy = c; proyKey = key; return c;
}
const capa = (() => {
  let api = null; const ts = () => chart.timeScale();
  const rMapa = { draw(target){
    if(!data) return;
    target.useMediaCoordinateSpace(({ context: c, mediaSize }) => {
      const sp = ts().options().barSpacing, x0 = ts().logicalToCoordinate(0), x1 = ts().logicalToCoordinate(data.W - 1), yTop = series.priceToCoordinate(data.pr(filasPant() * AG())), yBot = series.priceToCoordinate(data.pr(0));
      if(x0 == null || x1 == null || yTop == null || yBot == null) return;
      c.save(); c.imageSmoothingEnabled = false;
      c.drawImage(imagen(), x0 - sp / 2, yTop, x1 - x0 + sp, yBot - yTop);
      if(state.proyectar && mediaSize.width > x1 + sp / 2) c.drawImage(proyeccion(), x1 + sp / 2, yTop, mediaSize.width - x1 - sp / 2, yBot - yTop);
      c.restore();
    });
  } };
  const rEncima = { draw(target){ if(!data) return; target.useMediaCoordinateSpace(({ context: c, mediaSize }) => { dibujaInicio(c, mediaSize.height); if(state.perfil) dibujaPerfil(c, mediaSize.width, mediaSize.height); }); } };
  const vMapa = { renderer: () => rMapa, zOrder: () => 'bottom' }, vEncima = { renderer: () => rEncima, zOrder: () => 'top' };
  const reloj = { coordinate(){ const p = precioVivo(), y = p == null ? null : series.priceToCoordinate(p); return y == null ? -100 : y + 19; },
    text(){ if(!barras.length) return ''; const r = Math.max(0, barras[barras.length - 1].time * 1000 + TFS[state.tf].ms - Date.now()) / 1000;
      const h = Math.floor(r / 3600), m = Math.floor(r % 3600 / 60), s = Math.floor(r % 60); return (h ? h + ':' + pad(m) : pad(m)) + ':' + pad(s); },
    textColor: () => '#0b0b10', backColor: () => '#e9edf7', visible: () => barras.length > 0, tickVisible: () => false };
  series.attachPrimitive({ attached(p){ api = p; }, detached(){ api = null; }, paneViews(){ return [vMapa, vEncima]; }, priceAxisViews(){ return [reloj]; }, updateAllViews(){} });
  return { refresh(){ if(api && api.requestUpdate) api.requestUpdate(); } };
})();
/* raya vertical: desde aqui el mapa es medido en vivo; hacia la izquierda es una reconstruccion estimada */
function dibujaInicio(c, H){
  const i = data.velas.findIndex(v => v.t + data.ms > data.medidoDesde); if(i <= 0) return;
  const x = chart.timeScale().logicalToCoordinate(i); if(x == null) return; const xx = x - chart.timeScale().options().barSpacing / 2; if(xx < 2) return;
  c.save(); c.strokeStyle = 'rgba(47,230,200,.55)'; c.lineWidth = 1; c.setLineDash([3, 4]); c.beginPath(); c.moveTo(xx, 0); c.lineTo(xx, H); c.stroke(); c.setLineDash([]);
  c.font = "600 11px 'Space Grotesk', sans-serif"; const t = 'Empezó a medir', w = c.measureText(t).width + 12, a = xx - w - 4 > 60 ? xx - w - 4 : xx + 4; c.fillStyle = 'rgba(10,14,34,.85)'; c.fillRect(a, H - 24, w, 18); c.fillStyle = CAPAS[0].col; c.fillText(t, a + 6, H - 11); c.restore();
}

/* ------------------------------------------------ perfil (lo que hay ahora) ------------------------------------------------ */
const PERFIL = 0.2; let perfilHover = null;
/* filas agrupadas de a 'paso' escalones, sin lo que el precio en vivo ya cruzo */
function filasPerfil(paso){
  if(!data) return [];
  const on = capaOn(), n = paso || data.g * AG(), m = new Map(), k0 = paso ? 0 : data.k0;
  for(const [k, med, est, ref, muro, usd, nC] of data.perfil){
    const pl = k * data.bf, ph = pl + data.bf; if(cruzado(pl, ph)) continue;
    const lado = pl + data.bf / 2 < data.precio ? 1 : 2, R = Math.floor((k - k0) / n), id = R * 4 + lado; let e = m.get(id);
    if(!e){ e = { R, lado, v: [0, 0, 0], muro: 0, usd: 0, n: 0, pl: (k0 + R * n) * data.bf, ph: (k0 + (R + 1) * n) * data.bf }; m.set(id, e); }
    if(on[0]){ e.v[0] += med; e.usd += usd; e.n += nC; } if(on[1]) e.v[1] += est; if(on[2]){ e.v[2] += ref; if(muro > e.muro) e.muro = muro; }
  }
  const out = Array.from(m.values()); let mx = 0; for(const e of out){ e.t = e.v[0] + e.v[1] + e.v[2]; if(e.t > mx) mx = e.t; }
  for(const e of out){ e.f = mx ? e.t / mx * 100 : 0; e.doble = e.muro >= MURO_MIN && e.f >= 20; } // muro + zona
  return out.filter(e => e.t > 0);
}
const medio = f => (f.pl + f.ph) / 2;
function dibujaPerfil(c, W, H){
  const filas = filasPerfil(); if(!filas.length) return;
  const x0 = W * (1 - PERFIL), ancho = W * PERFIL - 4, mx = filas.reduce((a, f) => Math.max(a, f.t), 0), P0 = precioVivo() || data.precio;
  c.save(); c.globalAlpha = 0.88;
  for(const f of filas){
    const y1 = series.priceToCoordinate(f.ph), y2 = series.priceToCoordinate(f.pl); if(y1 == null || y2 == null || y2 < 0 || y1 > H) continue;
    const hh = Math.max(1, y2 - y1 - (y2 - y1 > 4 ? 1 : 0)); let x = W - 2;
    for(let j = 0; j < 3; j++){ if(!f.v[j]) continue; const w = f.v[j] / mx * ancho; x -= w; c.fillStyle = CAPAS[j].col; c.fillRect(x, y1, w, hh); }
  }
  c.globalAlpha = 1; c.fillStyle = C_MURO;
  for(const f of filas){ if(!f.doble) continue; const y = series.priceToCoordinate(medio(f)); if(y == null || y < 0 || y > H) continue; // rombo dorado = muro + zona
    c.beginPath(); c.moveTo(x0 - 12, y - 4); c.lineTo(x0 - 8, y); c.lineTo(x0 - 12, y + 4); c.lineTo(x0 - 16, y); c.closePath(); c.fill(); }
  // curva acumulada desde el precio: hacia arriba shorts (rojo), hacia abajo longs (verde)
  const up = filas.filter(f => f.lado === 2).sort((a, b) => a.pl - b.pl), dn = filas.filter(f => f.lado === 1).sort((a, b) => b.pl - a.pl); let su = 0, sd = 0; up.forEach(f => su += f.t); dn.forEach(f => sd += f.t);
  const tot = Math.max(su, sd) || 1, yP = series.priceToCoordinate(P0);
  const curva = (arr, col, borde) => { if(!arr.length || yP == null) return; let acc = 0; c.beginPath(); c.moveTo(W - 2, yP);
    for(const f of arr){ acc += f.t; const y = series.priceToCoordinate(borde(f)); if(y != null) c.lineTo(W - 2 - acc / tot * ancho, y); } c.strokeStyle = col; c.lineWidth = 1.6; c.stroke(); };
  curva(up, C_S, f => f.ph); curva(dn, C_L, f => f.pl);
  const mayor = (arr, col) => { const f = arr.reduce((a, b) => !a || b.t > a.t ? b : a, null); if(!f) return; const y = series.priceToCoordinate(medio(f)); if(y == null) return;
    c.setLineDash([4, 4]); c.strokeStyle = col; c.lineWidth = 1; c.beginPath(); c.moveTo(0, y); c.lineTo(W, y); c.stroke(); c.setLineDash([]); };
  mayor(up, C_S); mayor(dn, C_L);
  if(perfilHover){ const y = series.priceToCoordinate(medio(perfilHover)); if(y != null){ c.strokeStyle = perfilHover.lado === 2 ? C_S : C_L; c.lineWidth = 1.5; c.beginPath(); c.moveTo(x0 - W * 0.05, y); c.lineTo(W - 2, y); c.stroke(); } }
  c.restore();
}

/* ------------------------------------------------ leyenda, cabecera y cartel ------------------------------------------------ */
function pintaLeyenda(b){
  if(!b){ leyenda.textContent = ''; return; }
  const ch = (b.close - b.open) / b.open * 100, cl = b.close >= b.open ? 'is-buy' : 'is-sell';
  leyenda.innerHTML = `<b>BTC</b> <span class="bc-dim">${esc(TFS[state.tf].txt)} · Ecosonda</span> <span class="${cl}">O ${fP(b.open)} H ${fP(b.high)} L ${fP(b.low)} C ${fP(b.close)} ${ch >= 0 ? '+' : ''}${nf2.format(ch)} %</span>`;
}
function pintaCabecera(){
  if(!barras.length) return;
  const p = precioVivo(), ref = barras[Math.max(0, barras.length - 1 - Math.round(864e5 / TFS[state.tf].ms))].open, ch = (p - ref) / ref * 100;
  $('#ecPrecio').textContent = fP(p);
  const e = $('#ecCambio'); e.textContent = (ch >= 0 ? '+' : '') + nf2.format(ch) + ' %'; e.className = 'zc-cambio ' + (ch >= 0 ? 'is-up' : 'is-dn');
}
function cartel(html, x, y){
  tip.innerHTML = html; tip.hidden = false;
  const tw = tip.offsetWidth, th = tip.offsetHeight, cw = $('#ecChart').clientWidth;
  tip.style.left = Math.max(4, Math.min(cw - tw - 4, x + (x > cw / 2 ? -tw - 14 : 14))) + 'px'; tip.style.top = Math.max(4, y - th - 12) + 'px';
}
// de qué está hecha una zona, en porcentajes
const mezcla = v => { const s = v[0] + v[1] + v[2] || 1; return CAPAS.map((c, j) => state.off[c.k] || !(v[j] > 0) ? '' : `<span class="mr-tl"><i style="background:${c.col}"></i>${c.txt} <b>${v[j] / s < 0.01 ? '<1' : nf0.format(v[j] / s * 100)} %</b></span>`).join(''); };
const ladoTxt = l => `<span class="${l === 2 ? 'zc-s' : 'zc-l'}">${l === 2 ? 'Shorts' : 'Longs'}</span>`;
chart.subscribeCrosshairMove(p => {
  pintaLeyenda(p.logical != null && barras[Math.round(p.logical)] || barras[barras.length - 1]);
  const antes = perfilHover; perfilHover = null; const fuera = () => { tip.hidden = true; if(antes) capa.refresh(); };
  if(!data || !p.point) return fuera();
  const precio = series.coordinateToPrice(p.point.y), P0 = precioVivo(); if(precio == null) return fuera();
  const dist = (precio - P0) / P0 * 100;
  if(state.perfil && p.point.x > $('#ecChart').clientWidth * (1 - PERFIL) - 10){
    const filas = filasPerfil(), f = filas.find(f => precio >= f.pl && precio < f.ph);
    if(f){ perfilHover = f;
      cartel(`<b>${fP0(f.pl)} – ${fP0(f.ph)}</b> · ${ladoTxt(f.lado)} · ${fPct(dist)}<br>Fuerza <b>${nf0.format(f.f)}</b> de 100<br>${mezcla(f.v)}` + (f.usd > 0 ? `<br>Medido aquí: <b>${fUsd(f.usd)}</b>${f.n ? ` en ${nf0.format(f.n)} cuenta${f.n === 1 ? '' : 's'}` : ''}` : '') + (f.doble ? `<br><span style="color:${C_MURO}">◆ Muro + zona: aquí coinciden</span>` : ''), p.point.x, p.point.y);
      capa.refresh(); return; }
  }
  if(antes) capa.refresh();
  if(p.logical == null) return fuera();
  let i = Math.round(p.logical); const futuro = i >= data.W - 1; if(futuro){ if(i > data.W - 1 && !state.proyectar) return fuera(); i = data.W - 1; } if(i < 0) return fuera();
  const R = filaDe(precio); if(R < 0 || R >= filasPant()) return fuera();
  const v = celda(i, R, true), t = v[0] + v[1] + v[2], pl = data.pr(R * AG()), ph = data.pr((R + 1) * AG()); if(!(t > 0) || (futuro && cruzado(pl, ph))) return fuera();
  let mx = 0; for(let q = 0; q < filasPant(); q++){ const x = celda(i, q); if(x > mx) mx = x; }
  const antesDe = data.velas[i].t + data.ms <= data.medidoDesde;
  cartel(`<b>${fP0(pl)} – ${fP0(ph)}</b> · ${ladoTxt(pl < data.velas[i].c ? 1 : 2)} · ${fPct(dist)}<br>Fuerza <b>${nf0.format(t / mx * 100)}</b> de 100<br>${mezcla(v)}<br><span class="bc-dim">${futuro ? 'Ahora' : esc(fFecha(data.velas[i].t))}${antesDe ? ' · reconstruido, antes de medir' : ''}</span>`, p.point.x, p.point.y);
});
const ahora = $('#ecAhora');
chart.timeScale().subscribeVisibleLogicalRangeChange(r => { ahora.hidden = !r || r.to >= barras.length - 2; if(data && state.escala === 'pantalla') capa.refresh(); });
ahora.addEventListener('click', () => { const ts = chart.timeScale(), r = ts.getVisibleLogicalRange(); if(!r) return; const n = r.to - r.from; ts.setVisibleLogicalRange({ from: barras.length - 1 - n * 0.75, to: barras.length - 1 + n * 0.25 }); });

function ponDatos(prev){
  img = null; proy = null;
  if(!data){ barras = []; series.setData([]); capa.refresh(); dibujaTodo(); return; }
  const ts = chart.timeScale(), rango = prev ? ts.getVisibleLogicalRange() : null, vivo = barras.length && prev ? barras[barras.length - 1] : null;
  barras = data.velas.map(v => ({ time: v.t / 1000, open: v.o, high: v.h, low: v.l, close: v.c }));
  if(vivo && vivo.time >= barras[barras.length - 1].time){ if(vivo.time === barras[barras.length - 1].time) barras[barras.length - 1] = vivo; else barras.push(vivo); }
  series.setData(barras);
  if(rango && prev){ const corr = Math.round((data.velas[0].t - prev.velas[0].t) / data.ms); ts.setVisibleLogicalRange({ from: rango.from - corr, to: rango.to - corr }); }
  else { const n = Math.min(barras.length, Math.max(60, Math.round($('#ecChart').clientWidth / 6))); ts.setVisibleLogicalRange({ from: barras.length - n, to: barras.length - 1 + n * 0.3 }); }
  capa.refresh(); dibujaTodo(); pintaCabecera(); pintaLeyenda(barras[barras.length - 1]);
  $('#ecCargando').hidden = true;
}

/* ------------------------------------------------ precio en vivo ------------------------------------------------ */
let ws = null, wsTf = null, wsFuente = 0, wsTimer = 0, ping = 0, ultMsg = 0, sondeo = 0, ultPanel = 0;
function vela(t, o, h, l, c){
  if(!barras.length || state.tf !== wsTf || !data) return;
  const b = { time: Math.floor(t / 1000), open: o, high: h, low: l, close: c }, last = barras[barras.length - 1];
  if(!(b.time >= last.time) || ![o, h, l, c].every(isFinite)) return;
  if(b.time === last.time) barras[barras.length - 1] = b; else barras.push(b);
  // lo que el precio va cruzando se borra. El tope evita que otra fuente de precio borre de más
  if(Math.abs(c / data.precio - 1) < 0.05){ toque.lo = Math.min(toque.lo, c); toque.hi = Math.max(toque.hi, c); }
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
  try { const k = (await getJSON(`https://fapi.binance.com/fapi/v1/klines?symbol=${SYM}&interval=${tf}&limit=1`))[0]; if(tf === state.tf && k) vela(k[0], +k[1], +k[2], +k[3], +k[4]); return; } catch(e){}
  try { const k = (await getJSON(`https://api.bybit.com/v5/market/kline?category=linear&symbol=${SYM}&interval=${TFS[tf].by}&limit=1`)).result.list[0]; if(tf === state.tf && k) vela(+k[0], +k[1], +k[2], +k[3], +k[4]); } catch(e){}
}
setInterval(() => {
  if(document.visibilityState !== 'visible' || !barras.length) return;
  if(Date.now() - ultMsg > 10000){ if(!sondeo){ sondea(); sondeo = setInterval(sondea, 3000); } wsFuente = 1 - wsFuente; conecta(); }
}, 2000);

/* ------------------------------------------------ tarjetas y zonas ------------------------------------------------ */
const LIM = { '15m': 5, '1h': 8, '4h': 12 }, BAL = 3;
function paneles(){
  const P = precioVivo(), filas = data ? filasPerfil(4) : [];
  if(!filas.length || !P){ $('#ecCards').innerHTML = ''; $('#ecTabla').innerHTML = ''; return; }
  const lim = LIM[state.tf], d = f => (medio(f) / P - 1) * 100, cerca = filas.filter(f => Math.abs(d(f)) <= lim), mejor = l => cerca.filter(f => f.lado === l).sort((a, b) => b.t - a.t)[0], sh = mejor(2), lg = mejor(1);
  let s3 = 0, l3 = 0; for(const f of filas){ if(Math.abs(d(f)) > BAL) continue; if(f.lado === 2) s3 += f.t; else l3 += f.t; }
  const tot = s3 + l3 || 1, M = data.medido || {}, A = data.acierto || {}, L = data.aprende || {};
  const z = f => f ? `<div class="zc-big">${fP0(f.pl)} – ${fP0(f.ph)}</div><div class="zc-small">Fuerza ${nf0.format(f.f)} de 100 · a ${fPct(d(f))}${f.doble ? ` · <span style="color:${C_MURO}">◆ con muro</span>` : ''}</div>` : `<div class="zc-big">–</div><div class="zc-small">Nada en ±${lim} %</div>`;
  const parte = M.parte || 0;
  $('#ecCards').innerHTML =
    `<div class="zc-card is-s"><h3>Shorts más fuertes arriba</h3>${z(sh)}</div>` +
    `<div class="zc-card is-l"><h3>Longs más fuertes abajo</h3>${z(lg)}</div>` +
    `<div class="zc-card"><h3>Balanza ±${BAL} %</h3><div class="zc-split mr-split"><span style="width:${s3 / tot * 100}%"></span><span style="width:${l3 / tot * 100}%"></span></div>` +
      `<div class="zc-small"><span style="color:${C_S}">Arriba ${Math.round(s3 / tot * 100)} %</span> · <span style="color:${C_L}">Abajo ${Math.round(l3 / tot * 100)} %</span></div></div>` +
    `<div class="zc-card ec-med"><h3>Medido de verdad</h3><div class="zc-big">${fParte(parte)}<small>del mapa</small></div><div class="ec-barra"><i style="width:${Math.max(1, Math.min(100, parte * 100))}%"></i></div><div class="zc-small">${nf0.format(M.cuentas || 0)} posiciones reales. El resto es estimado. Lo medido crece a medida que el mapa encuentra más posiciones.</div></div>` +
    `<div class="zc-card"><h3>Acierto contra el azar</h3><div class="zc-big">${A.dias ? nf2.format(A.ventaja || 0) + 'x' : '–'}</div><div class="zc-small">${A.dias ? `${A.dias === 1 ? 'Último día' : `Últimos ${A.dias} días`} · 1,00x es igual que adivinar` : 'La primera nota sale después de un día completo'}</div></div>` +
    `<div class="zc-card"><h3>Aprende solo</h3><div class="zc-big">${L.ajustes ? nf0.format(L.ajustes) + (L.ajustes === 1 ? ' revisión' : ' revisiones') : 'Reuniendo datos'}</div><div class="zc-small">${L.ultimo ? `${L.cambio ? 'La última mejoró el mapa' : 'La última no encontró nada mejor'} · ` : ''}Próxima: ${L.proximo ? esc(fDia(Math.max(L.proximo, Date.now()))) : '–'}</div></div>`;
  const rows = cerca.slice().sort((a, b) => b.t - a.t).slice(0, 10);
  $('#ecZonasNota').textContent = `Hasta ±${lim} % del precio, con las capas encendidas.`;
  $('#ecTabla').innerHTML = `<thead><tr><th>Zona</th><th>Lado</th><th class="num">Distancia</th><th>Fuerza</th><th>De qué está hecha</th><th class="num">Medido aquí</th></tr></thead><tbody>` +
    (rows.length ? rows.map(f => `<tr><td>${f.doble ? `<span style="color:${C_MURO}" title="Muro + zona: aquí coinciden">◆</span> ` : ''}${fP0(f.pl)} – ${fP0(f.ph)}</td><td><span class="zc-lado ${f.lado === 2 ? 'is-s' : 'is-l'}">${f.lado === 2 ? 'Short' : 'Long'}</span></td><td class="num">${fPct(d(f))}</td>` +
      `<td><span class="zc-int"><i style="--w:${Math.round(f.f)}"></i>${nf0.format(f.f)}</span></td><td class="mr-tl-cel">${mezcla(f.v)}</td><td class="num">${f.usd > 0 ? fUsd(f.usd) : '<span class="bc-dim">–</span>'}</td></tr>`).join('') : '<tr class="is-empty"><td colspan="6">Sin zonas cerca del precio</td></tr>') + '</tbody>';
}

/* ------------------------------------------------ controles ------------------------------------------------ */
function seg(sel, val){ document.querySelectorAll(sel + ' [role=radio]').forEach(b => b.setAttribute('aria-checked', String(b.dataset.v === String(val)))); }
function pintaBarra(){
  seg('#ecTfs', state.tf);
  $('#ecCapas').innerHTML = CAPAS.map(c => `<button type="button" class="mr-lev" data-capa="${c.k}" aria-pressed="${!state.off[c.k]}" style="--c:${c.col}" title="${esc(c.d)}">${c.txt}</button>`).join('');
  $('#ecEscalaBar').style.background = `linear-gradient(90deg,${PALETAS[state.paleta].map(c => `rgb(${c.join(',')})`).join(',')})`;
}
function dibujaTodo(){ pintaBarra(); paneles(); }
$('#ecTfs').addEventListener('click', e => { const b = e.target.closest('[data-v]'); if(!b || b.dataset.v === state.tf) return;
  state.tf = b.dataset.v; save(); data = null; ponDatos(null); conecta(); cargar({ nuevo: true }); });
const repinta = () => { save(); img = null; proy = null; pintaBarra(); capa.refresh(); paneles(); };
$('#ecCapas').addEventListener('click', e => { const b = e.target.closest('[data-capa]'); if(!b) return; const k = b.dataset.capa;
  if(state.off[k]) delete state.off[k]; else { const otra = { med: 'est', est: 'med' }[k]; if(otra && state.off[otra]) delete state.off[otra]; state.off[k] = 1; } // siempre queda Medido o Estimado
  repinta(); });
const panel = (btn, box) => $(btn).addEventListener('click', () => { const el = $(box), abre = el.hidden; el.hidden = !abre; $(btn).setAttribute('aria-expanded', String(abre)); });
panel('#ecAjBtn', '#ecAjustes'); panel('#ecAyBtn', '#ecAyuda');
const verMin = () => { $('#ecMinimoV').textContent = state.minimo + ' %'; };
$('#ecEnfoque').value = state.enfoque; $('#ecMinimo').value = state.minimo; verMin();
$('#ecEnfoque').addEventListener('input', e => { state.enfoque = +e.target.value; repinta(); });
$('#ecMinimo').addEventListener('input', e => { state.minimo = +e.target.value; verMin(); repinta(); });
for(const [sel, k, num] of [['#ecAgrupar', 'agrupar', true], ['#ecEscala', 'escala'], ['#ecPaleta', 'paleta']]){
  seg(sel, state[k]);
  $(sel).addEventListener('click', e => { const b = e.target.closest('[data-v]'); if(!b) return; state[k] = num ? +b.dataset.v : b.dataset.v; seg(sel, state[k]); repinta(); });
}
for(const [id, k] of [['#ecProyectar', 'proyectar'], ['#ecTocados', 'tocados'], ['#ecPerfil', 'perfil']]){ $(id).checked = !!state[k]; $(id).addEventListener('change', e => { state[k] = e.target.checked; repinta(); }); }
$('#ecFull').addEventListener('click', () => { const w = document.querySelector('.zc-mapa-wrap'), on = !w.classList.contains('zc-full'); w.classList.toggle('zc-full', on); document.body.classList.toggle('zc-full-on', on); });

/* ------------------------------------------------ arranque ------------------------------------------------ */
pintaBarra();
conecta();
cargar({ nuevo: true });
setInterval(() => { if(document.visibilityState === 'visible' && barras.length) capa.refresh(); }, 1000); // cuenta regresiva
setInterval(() => { if(document.visibilityState === 'visible' && !cargando && Date.now() - ultimoIntento >= REFRESCO) cargar(); }, 5000);
document.addEventListener('visibilitychange', () => { if(document.visibilityState === 'visible'){ conecta(); if(Date.now() - ultimoIntento >= REFRESCO) cargar(); } else cierraWs(); });
})();
