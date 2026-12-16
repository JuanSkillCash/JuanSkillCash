/* Zonas de Carnada - PAGINA (dic-2026). Solo DIBUJA: el mapa lo calcula el servidor de SkillCash con la sesion de
   quien tiene acceso. Esta pagina trae lo que el servidor no puede pedir, se lo manda y pinta lo que vuelve.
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
if(!UNLOCKED.includes(sessionUserId())){ $('#zcLock').hidden = false; $('#zcApp').classList.add('bc-locked'); return; }

/* ------------------------------------------------ constantes ------------------------------------------------ */
const LW = window.LightweightCharts;
const SYM = 'BTCUSDT';
/* No hay 3m: los exchanges no publican el interes abierto por debajo de 5 minutos. */
const TFS = {
  '5m': { tf: '5m', ms: 3e5, n: 576, by: '5', ventana: '2 días' },
  '15m': { tf: '15m', ms: 9e5, n: 672, by: '15', ventana: '7 días' },
  '30m': { tf: '30m', ms: 18e5, n: 672, by: '30', ventana: '14 días' },
  '1h': { tf: '1h', ms: 36e5, n: 696, by: '60', ventana: '29 días' },
  '4h': { tf: '4h', ms: 144e5, n: 174, by: '240', ventana: '29 días' },
};
const PESOS0 = { 5: 10, 10: 25, 25: 30, 50: 20, 100: 15 };
const PALETA = [[15,11,24],[45,28,88],[58,72,140],[42,120,142],[72,172,118],[180,215,70],[255,250,40]];
const C_L = '#3ddc97', C_S = '#ff9a3d', ZONA = 250, TIMEOUT = 9000, REFRESCO = 60e3;
const STORE = 'skc-zc-v2';
let state = { tf: '15m', brillo: 45, filtro: 5, orden: 'fuerza', pesos: Object.assign({}, PESOS0) };
try { const s = JSON.parse(localStorage.getItem(STORE) || '{}'); Object.assign(state, s); state.pesos = Object.assign({}, PESOS0, s.pesos || {}); } catch(e){}
if(!TFS[state.tf]) state.tf = '15m';
const save = () => { try { localStorage.setItem(STORE, JSON.stringify(state)); } catch(e){} };
if(!LW){ $('#zcEstado').textContent = 'No se pudo cargar el gráfico. Recarga la página.'; return; }

/* ------------------------------------------------ formato (es-CO) ------------------------------------------------ */
const nf0 = new Intl.NumberFormat('es-CO', { maximumFractionDigits: 0 });
const nf1 = new Intl.NumberFormat('es-CO', { minimumFractionDigits: 1, maximumFractionDigits: 1 });
const nf2 = new Intl.NumberFormat('es-CO', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
const fP1 = v => v == null || !isFinite(v) ? '–' : nf1.format(v);
const fP = v => v == null || !isFinite(v) ? '–' : nf0.format(Math.round(v));
const fUSD = v => { if(v == null || !isFinite(v)) return '–'; const a = Math.abs(v);
  return a >= 1e6 ? '$' + nf1.format(v / 1e6) + ' M' : a >= 1e3 ? '$' + nf1.format(v / 1e3) + ' mil' : '$' + nf0.format(v); };
const fPct = v => (v > 0 ? '+' : v < 0 ? '−' : '') + nf1.format(Math.abs(v)) + ' %';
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
/* Binance (el servidor no puede pedirle: bloquea a Cloudflare) */
async function binanceVelas(R){
  const j = await getJSON(`https://fapi.binance.com/fapi/v1/klines?symbol=${SYM}&interval=${R.tf}&limit=${R.n}`);
  return j.map(r => [r[0], +r[1], +r[2], +r[3], +r[4]]);
}
async function binanceOI(R){
  const fin = Date.now(), ini = Math.floor(fin / R.ms) * R.ms - (R.n - 1) * R.ms, out = [], ped = [];
  for(let a = ini; a <= fin; a += 500 * R.ms){
    const b = Math.min(fin, a + 500 * R.ms - 1);
    ped.push(getJSON(`https://fapi.binance.com/futures/data/openInterestHist?symbol=${SYM}&period=${R.tf}&limit=500&startTime=${a}&endTime=${b}`));
  }
  for(const j of await Promise.all(ped)) for(const r of j) out.push([+r.timestamp, +r.sumOpenInterest]);
  return out;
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
const SRV = 'https://skillcash-liquidaciones.juanchodigital86.workers.dev';
async function servidor(body){
  const tok = await sbToken();
  if(!tok){ const e = new Error('sesion'); e.code = 'sesion'; throw e; }
  const ac = new AbortController(), t = setTimeout(() => ac.abort(), 25000);
  try {
    const r = await fetch(SRV + '/mapa', { method: 'POST', signal: ac.signal, cache: 'no-store', headers: { Authorization: 'Bearer ' + tok, 'Content-Type': 'application/json' }, body: JSON.stringify(body) });
    const j = await r.json().catch(() => ({}));
    if(!r.ok || !j.ok){ const e = new Error(j.error || 'http ' + r.status); e.code = j.error || 'servidor'; e.fuentes = j.fuentes; throw e; }
    return j;
  } finally { clearTimeout(t); }
}

/* ------------------------------------------------ carga ------------------------------------------------ */
let data = null, seq = 0, cargando = false, bnCache = null, ultimoIntento = 0;
async function cargar(opt){
  opt = opt || {};
  const my = ++seq, tf = state.tf, R = TFS[tf];
  cargando = true; ultimoIntento = Date.now();
  if(!data || opt.nuevo) estado('cargando', 'Cargando datos reales…');
  try {
    let bn = bnCache && bnCache.tf === tf && Date.now() - bnCache.at < 55e3 ? bnCache : null;
    if(!bn){
      const [v, o] = await Promise.allSettled([binanceVelas(R), binanceOI(R)]);
      bn = { tf, at: Date.now(), velas: v.status === 'fulfilled' ? v.value : null, oi: o.status === 'fulfilled' ? o.value : null };
      if(my === seq) bnCache = bn;
    }
    if(my !== seq) return; // el usuario cambio de temporalidad: se ignora
    const j = await servidor({ sym: SYM, tf, pesos: state.pesos, bn: { velas: bn.velas, oi: bn.oi } });
    if(my !== seq) return;
    const prev = data && data.tf === tf ? data : null;
    data = decodifica(j);
    const f = j.fuentes || {}, fallas = f.fallas || [], parcial = (f.oi || []).length < 2;
    estado(parcial ? 'parcial' : 'ok', `<b>Datos reales</b> · Velas ${esc(f.velas || '–')} · Interés abierto ${esc((f.oi || []).join(' + '))} · ${hhmm(new Date(j.hechoEn || Date.now()))}` +
      (parcial ? ` · <span>Falla parcial: no llegó ${esc(fallas.filter(x => x.startsWith('OI')).map(x => 'el interés abierto de ' + x.slice(3)).join(' ni ') || 'una fuente')}; se usa solo ${esc((f.oi || []).join(''))}.</span>` : ''));
    ponDatos(prev);
  } catch(e){
    if(my !== seq) return;
    if(e.code === 'sesion' || e.code === 'sin-sesion') estado('error', 'Tu sesión venció. Vuelve a entrar a SkillCash e intenta de nuevo.', true);
    else if(e.code === 'sin-acceso') estado('error', 'Tu cuenta todavía no tiene acceso a esta herramienta.');
    else if(data && data.tf === tf) estado('viejo', `No se pudo actualizar el mapa. Se muestra el de las ${hhmm(new Date(data.hechoEn))}: <b>no es nuevo</b> (el precio sí sigue en vivo).`, true);
    else { data = null; ponDatos(null); estado('error', e.code === 'oi' ? 'No llegó el interés abierto de ningún exchange (Binance ni Bybit). Intenta de nuevo en un momento.' : 'No se pudieron traer los datos. Revisa tu conexión e intenta de nuevo.', true); }
  } finally { if(my === seq) cargando = false; }
}
function b64u8(s){ const bin = atob(s), u8 = new Uint8Array(bin.length); for(let i = 0; i < bin.length; i++) u8[i] = bin.charCodeAt(i); return u8; }
function decodifica(j){
  /* matriz en 8 bits (q8) o 16 bits (version anterior del servidor) */
  const W = j.velas.length, h = j.h, top = j.top, M = j.q8 ? 255 : 65535;
  const qL = j.q8 ? b64u8(j.qL) : new Uint16Array(b64u8(j.qL).buffer), qS = j.q8 ? b64u8(j.qS) : new Uint16Array(b64u8(j.qS).buffer);
  const L = new Float32Array(W * h), S = new Float32Array(W * h);
  for(let i = 0; i < W * h; i++){ const a = qL[i] / M, b = qS[i] / M; L[i] = a * a * top; S[i] = b * b * top; }
  const velas = j.velas.map(v => ({ t: v[0], o: v[1], h: v[2], l: v[3], c: v[4] }));
  return { tf: j.tf, ms: TFS[j.tf].ms, bin: j.bin, lo: j.lo, a: j.a, h, W, L, S, velas, ultL: j.ultL, ultS: j.ultS, hechoEn: j.hechoEn,
    pMin: (j.lo + j.a) * j.bin, pMax: (j.lo + j.a + h) * j.bin, precio: velas[W - 1].c };
}

/* ------------------------------------------------ estado ------------------------------------------------ */
const estEl = $('#zcEstado');
function estado(k, html, reintentar){
  estEl.dataset.k = k;
  estEl.innerHTML = '<span class="zc-dot"></span><span>' + html + '</span>' + (reintentar ? '<button type="button" class="bc-btn" id="zcRetry">Reintentar</button>' : '');
  $('#zcCargando').hidden = k !== 'cargando' || !!data;
  if(k === 'cargando' && !data){ $('#zcCargando').hidden = false; $('#zcCargando').textContent = 'Cargando el mapa…'; }
  if(k === 'error' && !data){ $('#zcCargando').hidden = false; $('#zcCargando').textContent = 'Sin datos'; }
  const b = $('#zcRetry'); if(b) b.onclick = () => { bnCache = null; cargar({ nuevo: true }); };
}

/* ------------------------------------------------ grafico (se mueve y hace zoom) ------------------------------------------------ */
const box = $('#zcMapa'), tip = $('#zcTip'), leyenda = $('#zcOhlc');
const pad2 = n => String(n).padStart(2, '0');
const chart = LW.createChart($('#zcChart'), {
  autoSize: true,
  layout: { background: { type: 'solid', color: 'rgb(15,11,24)' }, textColor: '#9aa4bd', fontFamily: "'Space Grotesk', sans-serif", attributionLogo: true },
  grid: { vertLines: { visible: false }, horzLines: { color: 'rgba(255,255,255,.05)' } },
  rightPriceScale: { borderColor: '#262d3a', scaleMargins: { top: 0.06, bottom: 0.06 } },
  timeScale: { borderColor: '#262d3a', rightOffset: 4, barSpacing: 4, minBarSpacing: 0.5, timeVisible: true, secondsVisible: false,
    tickMarkFormatter: (t, type) => { const d = new Date(t * 1000);
      if(type === 0) return String(d.getFullYear()); if(type === 1) return d.toLocaleDateString('es-CO', { month: 'short' });
      if(type === 2) return d.getDate() + ' ' + d.toLocaleDateString('es-CO', { month: 'short' });
      return pad2(d.getHours()) + ':' + pad2(d.getMinutes()); } },
  localization: { locale: 'es-CO', priceFormatter: p => fP(p), timeFormatter: t => fFecha(t * 1000) },
  crosshair: { mode: LW.CrosshairMode.Normal, vertLine: { color: '#8891ad', labelBackgroundColor: '#2a3550' }, horzLine: { color: '#8891ad', labelBackgroundColor: '#2a3550' } },
  kineticScroll: { touch: true, mouse: false },
  handleScale: { axisPressedMouseMove: { time: true, price: true } },
});
const series = chart.addSeries(LW.CandlestickSeries, { upColor: 'rgba(0,229,160,.95)', downColor: 'rgba(255,46,99,.95)', borderVisible: false,
  wickUpColor: 'rgba(0,229,160,.95)', wickDownColor: 'rgba(255,46,99,.95)', priceLineVisible: true, priceLineColor: '#e9edf7', priceLineStyle: 2, lastValueVisible: true,
  priceFormat: { type: 'custom', formatter: p => fP(p), minMove: 0.1 } });
let barras = []; // velas que se ven (las del mapa + las que llegan en vivo)

function color(t){
  t = Math.max(0, Math.min(1, t)) * (PALETA.length - 1);
  const i = Math.min(PALETA.length - 2, Math.floor(t)), f = t - i, a = PALETA[i], b = PALETA[i + 1];
  return [a[0] + (b[0] - a[0]) * f, a[1] + (b[1] - a[1]) * f, a[2] + (b[2] - a[2]) * f];
}
function techo(){
  const vals = [];
  for(let i = 0; i < data.L.length; i++){ const v = data.L[i] + data.S[i]; if(v > 0) vals.push(v); }
  if(!vals.length) return 1;
  vals.sort((x, y) => x - y);
  const p = 1 - 0.002 - 0.15 * state.brillo / 100;
  return vals[Math.min(vals.length - 1, Math.floor(p * (vals.length - 1)))] || 1;
}
let img = null, imgKey = '';
function imagen(){
  const key = data.hechoEn + '|' + data.tf + '|' + state.brillo;
  if(img && imgKey === key) return img;
  const W = data.W, h = data.h, c = document.createElement('canvas'); c.width = W; c.height = h;
  const g = c.getContext('2d'), id = g.createImageData(W, h), top = techo();
  for(let i = 0; i < W; i++) for(let k = 0; k < h; k++){
    const v = data.L[i * h + k] + data.S[i * h + k], p = ((h - 1 - k) * W + i) * 4;
    if(!(v > 0)){ id.data[p + 3] = 0; continue; }
    const col = color(Math.pow(Math.min(1, v / top), 0.75));
    id.data[p] = col[0]; id.data[p + 1] = col[1]; id.data[p + 2] = col[2]; id.data[p + 3] = 255;
  }
  g.putImageData(id, 0, 0); img = c; imgKey = key; return c;
}
/* capa del heatmap: primitiva de la serie, debajo de las velas; se mueve con el grafico */
const capa = (() => {
  let api = null;
  const ts = () => chart.timeScale();
  const renderer = { draw(target){
    if(!data) return;
    target.useMediaCoordinateSpace(({ context: c }) => {
      const sp = ts().options().barSpacing, x0 = ts().logicalToCoordinate(0), x1 = ts().logicalToCoordinate(data.W - 1);
      const yTop = series.priceToCoordinate(data.pMax), yBot = series.priceToCoordinate(data.pMin);
      if(x0 == null || x1 == null || yTop == null || yBot == null) return;
      c.save(); c.imageSmoothingEnabled = false;
      c.drawImage(imagen(), x0 - sp / 2, yTop, x1 - x0 + sp, yBot - yTop);
      c.restore();
    });
  } };
  const rTop = { draw(target){
    if(!data) return;
    target.useMediaCoordinateSpace(({ context: c, mediaSize }) => dibujaPerfil(c, mediaSize.width, mediaSize.height));
  } };
  const view = { renderer: () => renderer, zOrder: () => 'bottom' }, vTop = { renderer: () => rTop, zOrder: () => 'top' };
  series.attachPrimitive({ attached(p){ api = p; }, detached(){ api = null; }, paneViews(){ return [view, vTop]; }, updateAllViews(){} });
  return { refresh(){ if(api && api.requestUpdate) api.requestUpdate(); } };
})();
/* perfil de la ultima columna: dentro del grafico, pegado a la derecha (16 % del ancho), alineado con los precios */
const PERFIL = 0.16;
function dibujaPerfil(c, W, H){
  /* rejilla COMPLETA de la ultima vela (ultL/ultS), no solo la ventana del heatmap: asi se ven tambien las zonas lejanas */
  const x0 = W * (1 - PERFIL), ancho = W * PERFIL - 4, uL = data.ultL, uS = data.ultS, P0 = precioVivo();
  const pTop = series.coordinateToPrice(0), pBot = series.coordinateToPrice(H);
  if(pTop == null || pBot == null) return;
  const k0 = Math.max(0, Math.floor(pBot / data.bin) - data.lo), k1 = Math.min(uL.length - 1, Math.ceil(pTop / data.bin) - data.lo);
  let mx = 0;
  for(let k = k0; k <= k1; k++){ const p = (data.lo + k) * data.bin; mx = Math.max(mx, (p + data.bin > P0 ? 0 : uL[k]) + (p < P0 ? 0 : uS[k])); }
  if(!(mx > 0)) return;
  for(let k = k0; k <= k1; k++){
    const p = (data.lo + k) * data.bin, l = p + data.bin > P0 ? 0 : uL[k], s = p < P0 ? 0 : uS[k]; if(l + s <= 0) continue;
    const y1 = series.priceToCoordinate(p + data.bin), y2 = series.priceToCoordinate(p);
    if(y1 == null || y2 == null) continue;
    const hh = Math.max(1, y2 - y1 - (y2 - y1 > 3 ? 1 : 0)), wl = l / mx * ancho, ws = s / mx * ancho;
    // barras que crecen hacia la izquierda desde el eje de precios: shorts (naranja) y longs (verde)
    c.fillStyle = C_S; c.fillRect(W - 2 - ws, y1, ws, hh);
    c.fillStyle = C_L; c.fillRect(W - 2 - ws - wl, y1, wl, hh);
  }
}
/* leyenda OHLC (vela bajo el cursor o la ultima) y precio de la cabecera */
function pintaLeyenda(b){
  if(!b){ leyenda.textContent = ''; return; }
  const ch = (b.close - b.open) / b.open * 100, cl = b.close >= b.open ? 'is-buy' : 'is-sell';
  leyenda.innerHTML = `<b>BTCUSDT</b> <span class="bc-dim">${esc(TFS[state.tf].tf)} · Perpetuo</span> <span class="${cl}">O ${fP1(b.open)} H ${fP1(b.high)} L ${fP1(b.low)} C ${fP1(b.close)} ${ch >= 0 ? '+' : ''}${nf2.format(ch)} %</span>`;
}
function pintaCabecera(){
  if(!barras.length) return;
  const p = precioVivo(), ref = barras[Math.max(0, barras.length - 1 - Math.round(864e5 / TFS[state.tf].ms))].open, ch = (p - ref) / ref * 100;
  $('#zcPrecio').textContent = fP1(p);
  const e = $('#zcCambio'); e.textContent = (ch >= 0 ? '+' : '') + nf2.format(ch) + ' %'; e.className = 'zc-cambio ' + (ch >= 0 ? 'is-up' : 'is-dn');
}
/* tooltip: fecha, precio, longs y shorts de la celda */
chart.subscribeCrosshairMove(p => {
  pintaLeyenda(p.logical != null && barras[Math.round(p.logical)] || barras[barras.length - 1]);
  if(!data || !p.point || p.logical == null){ tip.hidden = true; return; }
  const i = Math.round(p.logical), precio = series.coordinateToPrice(p.point.y);
  if(i < 0 || i >= barras.length || precio == null){ tip.hidden = true; return; }
  const k = Math.floor((precio - data.pMin) / data.bin), dentro = i < data.W && k >= 0 && k < data.h;
  const l = dentro ? data.L[i * data.h + k] : 0, s = dentro ? data.S[i * data.h + k] : 0;
  tip.innerHTML = `<b>${esc(fFecha(barras[i].time * 1000))}</b><br>Precio: <b>${fP(precio)}</b><br><span class="zc-l">Longs: ${fUSD(l)}</span><br><span class="zc-s">Shorts: ${fUSD(s)}</span>`;
  tip.hidden = false;
  const tw = tip.offsetWidth, th = tip.offsetHeight, cw = $('#zcChart').clientWidth, x = p.point.x, y = p.point.y;
  tip.style.left = Math.max(4, Math.min(cw - tw - 4, x + (x > cw / 2 ? -tw - 14 : 14))) + 'px';
  tip.style.top = Math.max(4, y - th - 12) + 'px';
});
/* boton "Ahora" cuando el usuario se aleja de la ultima vela */
const ahora = $('#zcAhora');
chart.timeScale().subscribeVisibleLogicalRangeChange(r => { ahora.hidden = !r || r.to >= barras.length - 2; });
ahora.addEventListener('click', () => { const ts = chart.timeScale(), r = ts.getVisibleLogicalRange(); if(!r) return; const n = r.to - r.from;
  ts.setVisibleLogicalRange({ from: barras.length - 1 - n * 0.8, to: barras.length - 1 + n * 0.2 }); });
/* poner datos nuevos sin perder el zoom ni la posicion del usuario */
function ponDatos(prev){
  if(!data){ barras = []; series.setData([]); capa.refresh(); dibujaTodo(); return; }
  const ts = chart.timeScale(), rango = prev ? ts.getVisibleLogicalRange() : null;
  const vivo = barras.length && prev ? barras[barras.length - 1] : null;
  barras = data.velas.map(v => ({ time: v.t / 1000, open: v.o, high: v.h, low: v.l, close: v.c }));
  if(vivo && vivo.time >= barras[barras.length - 1].time){
    if(vivo.time === barras[barras.length - 1].time) barras[barras.length - 1] = vivo; else barras.push(vivo);
  }
  series.setData(barras);
  if(rango && prev){
    const corr = Math.round((data.velas[0].t - prev.velas[0].t) / data.ms);
    ts.setVisibleLogicalRange({ from: rango.from - corr, to: rango.to - corr });
  } else {
    const vis = Math.min(barras.length, Math.max(60, Math.round($('#zcChart').clientWidth / 4)));
    ts.setVisibleLogicalRange({ from: barras.length - vis, to: barras.length - 1 + vis * 0.24 });
  }
  capa.refresh(); dibujaTodo(); pintaCabecera(); pintaLeyenda(barras[barras.length - 1]);
}
const precioVivo = () => barras.length ? barras[barras.length - 1].close : (data ? data.precio : null);

/* ------------------------------------------------ precio en vivo ------------------------------------------------ */
/* Fuentes en orden: Binance (ruta /market: desde abril 2026 la vieja /ws ya no manda velas) y Bybit.
   Vigilante: si en 10 s no llega ningun precio se pasa a la otra fuente y, mientras tanto, se consulta el precio
   por REST cada 3 s. Asi el precio nunca se queda quieto aunque un WebSocket se "cuelgue" sin cerrarse. */
let ws = null, wsTf = null, wsFuente = 0, wsTimer = 0, ping = 0, ultTabla = 0, ultMsg = 0, vigia = 0, sondeo = 0;
function vela(t, o, h, l, c){
  if(!barras.length || state.tf !== wsTf) return;
  const b = { time: Math.floor(t / 1000), open: o, high: h, low: l, close: c }, last = barras[barras.length - 1];
  if(!(b.time >= last.time) || ![o, h, l, c].every(isFinite)) return;
  if(b.time === last.time) barras[barras.length - 1] = b; else barras.push(b);
  series.update(b); pintaCabecera(); pintaLeyenda(b);
  if(Date.now() - ultTabla > 1000){ ultTabla = Date.now(); if(data){ const zs = zonas(); tarjetas(zs); tabla(zs); } }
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
      ws = new WebSocket(`wss://fstream.binance.com/market/ws/${SYM.toLowerCase()}@kline_${R.tf}`);
      ws.onmessage = e => { try { const k = JSON.parse(e.data).k; if(k){ recibido(); vela(k.t, +k.o, +k.h, +k.l, +k.c); } } catch(x){} };
    } else {
      ws = new WebSocket('wss://stream.bybit.com/v5/public/linear');
      ws.onopen = () => { ws.send(JSON.stringify({ op: 'subscribe', args: [`kline.${R.by}.${SYM}`] })); ping = setInterval(() => { try { ws.send('{"op":"ping"}'); } catch(e){} }, 20000); };
      ws.onmessage = e => { try { const j = JSON.parse(e.data); if(Array.isArray(j.data) && j.data.length){ recibido(); j.data.forEach(k => vela(+k.start, +k.open, +k.high, +k.low, +k.close)); } } catch(x){} };
    }
    ws.onclose = () => { if(wsTf !== tf) return; wsFuente = 1 - fuente; wsTimer = setTimeout(conecta, 2000); };
  } catch(e){ wsFuente = 1 - fuente; wsTimer = setTimeout(conecta, 3000); }
}
/* respaldo por REST: ultima vela de Binance; si falla, de Bybit */
async function sondea(){
  const R = TFS[state.tf], tf = state.tf;
  try {
    const j = await getJSON(`https://fapi.binance.com/fapi/v1/klines?symbol=${SYM}&interval=${R.tf}&limit=1`);
    const k = j[0]; if(tf === state.tf && k) vela(k[0], +k[1], +k[2], +k[3], +k[4]); return;
  } catch(e){}
  try {
    const j = await getJSON(`https://api.bybit.com/v5/market/kline?category=linear&symbol=${SYM}&interval=${R.by}&limit=1`);
    const k = j.result.list[0]; if(tf === state.tf && k) vela(+k[0], +k[1], +k[2], +k[3], +k[4]);
  } catch(e){}
}
vigia = setInterval(() => {
  if(document.visibilityState !== 'visible' || !barras.length) return;
  if(Date.now() - ultMsg > 10000){
    if(!sondeo){ sondea(); sondeo = setInterval(sondea, 3000); }
    wsFuente = 1 - wsFuente; conecta(); // probar la otra fuente; ultMsg se reinicia
  }
}, 2000);

/* ------------------------------------------------ zonas, tarjetas y tabla ------------------------------------------------ */
function zonas(){
  const m = new Map(), P0 = precioVivo();
  for(let k = 0; k < data.ultL.length; k++){
    const p = (data.lo + k) * data.bin;
    // lo que el precio en vivo ya cruzo se da por liquidado: longs por encima y shorts por debajo del precio
    const l = p + data.bin > P0 ? 0 : data.ultL[k], s = p < P0 ? 0 : data.ultS[k]; if(!(l + s > 0)) continue;
    const z = Math.floor(p / ZONA), e = m.get(z) || { z, L: 0, S: 0 };
    e.L += l; e.S += s; m.set(z, e);
  }
  const P = precioVivo();
  return Array.from(m.values()).map(e => { const desde = e.z * ZONA, mid = desde + ZONA / 2;
    return { desde, hasta: desde + ZONA, L: e.L, S: e.S, v: e.L + e.S, lado: e.L >= e.S ? 'l' : 's', dist: (mid - P) / P * 100 }; });
}
function tarjetas(zs){
  const P = precioVivo();
  const sh = zs.filter(z => z.dist > 0 && z.dist <= 5).sort((a, b) => b.S - a.S)[0];
  const lg = zs.filter(z => z.dist < 0 && z.dist >= -5).sort((a, b) => b.L - a.L)[0];
  let s3 = 0, l3 = 0;
  for(let k = 0; k < data.ultL.length; k++){ const p = (data.lo + k + 0.5) * data.bin, d = (p - P) / P * 100;
    const pb = (data.lo + k) * data.bin; if(d > 0 && d <= 3 && pb >= P) s3 += data.ultS[k]; if(d < 0 && d >= -3 && pb + data.bin <= P) l3 += data.ultL[k]; }
  const tot = s3 + l3 || 1;
  const zona = (z, lado) => z ? `<div class="zc-big">${fP(z.desde)} – ${fP(z.hasta)}</div><div class="zc-small">${fUSD(lado === 's' ? z.S : z.L)} · a ${fPct(z.dist)}</div>` : '<div class="zc-big">–</div><div class="zc-small">Sin zonas en ±5 %</div>';
  $('#zcCards').innerHTML =
    `<div class="zc-card"><h3>Precio BTC</h3><div class="zc-big">${fP(P)}</div><div class="zc-small">Última vela · ${esc(hhmm(new Date(data.velas[data.W - 1].t)))}</div></div>` +
    `<div class="zc-card is-s"><h3>Short más fuerte arriba</h3>${zona(sh, 's')}</div>` +
    `<div class="zc-card is-l"><h3>Long más fuerte abajo</h3>${zona(lg, 'l')}</div>` +
    `<div class="zc-card"><h3>Hasta ±3 %</h3><div class="zc-split"><span style="width:${s3 / tot * 100}%"></span><span style="width:${l3 / tot * 100}%"></span></div>` +
    `<div class="zc-small"><span style="color:${C_S}">Shorts arriba ${fUSD(s3)}</span> · <span style="color:${C_L}">Longs abajo ${fUSD(l3)}</span></div></div>`;
}
function tabla(zs){
  const max = zs.reduce((a, z) => Math.max(a, z.v), 0) || 1, f = +state.filtro;
  let rows = zs.filter(z => !f || Math.abs(z.dist) <= f).sort((a, b) => b.v - a.v).slice(0, 14);
  if(state.orden === 'cerca') rows.sort((a, b) => Math.abs(a.dist) - Math.abs(b.dist));
  else if(state.orden === 'precio') rows.sort((a, b) => b.desde - a.desde);
  const head = '<thead><tr><th>Zona</th><th>Lado</th><th class="num">Distancia</th><th>Intensidad</th><th class="num">USD estimado</th></tr></thead>';
  const body = rows.length ? rows.map(z => { const it = Math.round(z.v / max * 100);
    return `<tr><td>${fP(z.desde)} – ${fP(z.hasta)}</td><td><span class="zc-lado is-${z.lado}">${z.lado === 'l' ? 'Long' : 'Short'}</span></td>` +
      `<td class="num">${fPct(z.dist)}</td><td><span class="zc-int" style="--w:${it}"><i></i>${it}</span></td><td class="num">${fUSD(z.v)}</td></tr>`; }).join('')
    : '<tr class="is-empty"><td colspan="5">No hay zonas en este filtro.</td></tr>';
  $('#zcTabla').innerHTML = head + '<tbody>' + body + '</tbody>';
}
function dibujaTodo(){
  capa.refresh();
  if(!data){ $('#zcCards').innerHTML = ''; $('#zcTabla').innerHTML = ''; return; }
  $('#zcCargando').hidden = true;
  const zs = zonas(); tarjetas(zs); tabla(zs);
}

/* ------------------------------------------------ controles ------------------------------------------------ */
function marcaSeg(sel, attr, val){ document.querySelectorAll(sel + ' button').forEach(b => b.setAttribute('aria-checked', String(b.dataset[attr] === String(val)))); }
const ventana = () => { $('#zcVentana').textContent = 'Últimos ' + TFS[state.tf].ventana; };
marcaSeg('#zcTfs', 'tf', state.tf); marcaSeg('#zcFiltro', 'f', state.filtro); ventana();
$('#zcTfs').addEventListener('click', e => { const b = e.target.closest('button'); if(!b || b.dataset.tf === state.tf) return;
  state.tf = b.dataset.tf; save(); marcaSeg('#zcTfs', 'tf', state.tf); ventana(); data = null; img = null; ponDatos(null); conecta(); cargar({ nuevo: true }); });
$('#zcFiltro').addEventListener('click', e => { const b = e.target.closest('button'); if(!b) return; state.filtro = +b.dataset.f; save(); marcaSeg('#zcFiltro', 'f', state.filtro); if(data) tabla(zonas()); });
$('#zcOrden').value = state.orden;
$('#zcOrden').addEventListener('change', e => { state.orden = e.target.value; save(); if(data) tabla(zonas()); });
const br = $('#zcBrillo'); br.value = state.brillo; $('#zcBrilloV').textContent = state.brillo;
br.addEventListener('input', () => { state.brillo = +br.value; $('#zcBrilloV').textContent = state.brillo; save(); capa.refresh(); });
$('#zcPesosBtn').addEventListener('click', () => { const p = $('#zcPesos'); p.hidden = !p.hidden; $('#zcPesosBtn').setAttribute('aria-expanded', String(!p.hidden)); });
function pintaPesos(){
  const sum = Object.values(state.pesos).reduce((a, b) => a + (+b || 0), 0) || 1;
  $('#zcPesosGrid').innerHTML = Object.keys(PESOS0).map(x => `<label><b>${x}x</b><input type="number" min="0" max="100" step="1" inputmode="numeric" data-x="${x}" value="${state.pesos[x]}"><small>${Math.round(state.pesos[x] / sum * 100)} %</small></label>`).join('');
}
pintaPesos();
let tPesos = 0;
$('#zcPesosGrid').addEventListener('input', e => { const x = e.target.dataset.x; if(!x) return;
  state.pesos[x] = Math.max(0, Math.min(100, Math.round(+e.target.value || 0))); save();
  clearTimeout(tPesos); tPesos = setTimeout(() => { pintaPesos(); cargar(); }, 600); });
$('#zcPesosReset').addEventListener('click', () => { state.pesos = Object.assign({}, PESOS0); save(); pintaPesos(); cargar(); });

/* ------------------------------------------------ arranque y refresco ------------------------------------------------ */
setInterval(() => { if(document.visibilityState === 'visible' && !cargando && Date.now() - ultimoIntento >= REFRESCO) cargar(); }, 5000);
document.addEventListener('visibilitychange', () => {
  if(document.visibilityState === 'visible'){ if(!ws) conecta(); if(!cargando && Date.now() - ultimoIntento >= REFRESCO) cargar(); }
  else { cierraWs(); if(sondeo){ clearInterval(sondeo); sondeo = 0; } }
});
conecta();
cargar({ nuevo: true });
})();
