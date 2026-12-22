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
const SB_LS = 'sb-nbvgyouzjscwtfukzxok-auth-token';
function sessionUserId(){ try { const j = JSON.parse(localStorage.getItem(SB_LS) || 'null'); return j && j.user && j.user.id || null; } catch(e){ return null; } }
if(!UNLOCKED.includes(sessionUserId())){ $('#zcLock').hidden = false; $('#zcApp').classList.add('bc-locked'); return; }

/* ------------------------------------------------ constantes ------------------------------------------------ */
const LW = window.LightweightCharts;
/* las ~20 monedas mas grandes con perpetuo USDT (las mismas que acepta el servidor) */
const SYMS = ['BTCUSDT','ETHUSDT','XRPUSDT','BNBUSDT','SOLUSDT','DOGEUSDT','TRXUSDT','ADAUSDT','HYPEUSDT','LINKUSDT',
  'SUIUSDT','AVAXUSDT','XLMUSDT','BCHUSDT','LTCUSDT','HBARUSDT','AAVEUSDT','DOTUSDT','UNIUSDT','NEARUSDT'];
/* No hay 3m: los exchanges no publican el interes abierto por debajo de 5 minutos. */
const TFS = {
  '5m': { tf: '5m', ms: 3e5, n: 576, by: '5', ventana: '2 días' },
  '15m': { tf: '15m', ms: 9e5, n: 672, by: '15', ventana: '7 días' },
  '30m': { tf: '30m', ms: 18e5, n: 672, by: '30', ventana: '14 días' },
  '1h': { tf: '1h', ms: 36e5, n: 696, by: '60', ventana: '29 días' },
  '4h': { tf: '4h', ms: 144e5, n: 174, by: '240', ventana: '29 días' },
};
const PESOS0 = { 5: 10, 10: 25, 25: 30, 50: 20, 100: 15 };
const PALETAS = {
  clasica: [[15,11,24],[45,28,88],[58,72,140],[42,120,142],[72,172,118],[180,215,70],[255,250,40]],
  fuego: [[15,11,24],[55,12,40],[115,20,45],[180,45,35],[230,105,30],[250,180,50],[255,245,190]],
  hielo: [[15,11,24],[18,28,70],[28,62,125],[36,115,175],[70,175,215],[160,225,245],[250,253,255]],
};
const C_L = '#2fd27a', C_S = '#f0692e', TIMEOUT = 9000, REFRESCO = 60e3;
const STORE = 'skc-zc-v2';
const AL0 = { zona: false, dist: 0.5, min: 70, sonido: true, notif: false, precios: [] };
let state = { sym: 'BTCUSDT', tf: '15m', brillo: 45, filtro: 5, orden: 'fuerza', pesos: Object.assign({}, PESOS0),
  unidad: 'usd', paleta: 'clasica', mostrar: 'ambos', visible: false, alertas: Object.assign({}, AL0) };
try { const s = JSON.parse(localStorage.getItem(STORE) || '{}'); Object.assign(state, s); state.pesos = Object.assign({}, PESOS0, s.pesos || {});
  state.alertas = Object.assign({}, AL0, s.alertas || {}); if(!Array.isArray(state.alertas.precios)) state.alertas.precios = []; } catch(e){}
if(!TFS[state.tf]) state.tf = '15m';
if(!SYMS.includes(state.sym)) state.sym = 'BTCUSDT';
if(!PALETAS[state.paleta]) state.paleta = 'clasica';
const base = () => state.sym.replace(/USDT$/, '');
const save = () => { try { localStorage.setItem(STORE, JSON.stringify(state)); } catch(e){} };
if(!LW){ $('#zcEstado').textContent = 'No se pudo cargar el gráfico. Recarga la página.'; return; }

/* ------------------------------------------------ formato (es-CO) ------------------------------------------------ */
const nf0 = new Intl.NumberFormat('es-CO', { maximumFractionDigits: 0 });
const nf1 = new Intl.NumberFormat('es-CO', { minimumFractionDigits: 1, maximumFractionDigits: 1 });
const nf2 = new Intl.NumberFormat('es-CO', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
/* decimales segun la moneda: los del escalon fino (BTC 0, ETH 1, XRP 4…) y los del precio en vivo por magnitud */
const decOf = x => { if(!(x > 0)) return 0; const s = String(+x); if(s.includes('e-')) return +s.split('e-')[1] + ((s.split('e')[0].split('.')[1] || '').length); return (s.split('.')[1] || '').length; };
const nfs = {}; const nfD = d => nfs[d] || (nfs[d] = new Intl.NumberFormat('es-CO', { minimumFractionDigits: d, maximumFractionDigits: d }));
const decVivo = p => Math.max(1, Math.min(6, 4 - Math.floor(Math.log10(p || 1))));
const decZona = () => data ? decOf(data.fbin || data.bin) : 0;
const fP1 = v => v == null || !isFinite(v) ? '–' : nfD(decVivo(v)).format(v);
const fP = v => v == null || !isFinite(v) ? '–' : nfD(decZona()).format(v);
const fUSD = v => { if(v == null || !isFinite(v)) return '–'; const a = Math.abs(v);
  return a >= 1e6 ? '$' + nf1.format(v / 1e6) + ' M' : a >= 1e3 ? '$' + nf1.format(v / 1e3) + ' mil' : '$' + nf0.format(v); };
const fCoin = q => { const a = Math.abs(q); return (a >= 1e6 ? nf1.format(q / 1e6) + ' M' : a >= 1e4 ? nf1.format(q / 1e3) + ' mil' : a >= 10 ? nf0.format(q) : a >= 1 ? nf1.format(q) : nfD(3).format(q)) + ' ' + base(); };
/* monto en la unidad elegida (USD o la moneda, al precio de esa zona) */
const fM = (usd, precio) => state.unidad === 'moneda' && precio > 0 ? fCoin(usd / precio) : fUSD(usd);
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
  const j = await getJSON(`https://fapi.binance.com/fapi/v1/klines?symbol=${state.sym}&interval=${R.tf}&limit=${R.n}`);
  return j.map(r => [r[0], +r[1], +r[2], +r[3], +r[4]]);
}
async function binanceOI(R){
  const fin = Date.now(), ini = Math.floor(fin / R.ms) * R.ms - (R.n - 1) * R.ms, out = [], ped = [];
  for(let a = ini; a <= fin; a += 500 * R.ms){
    const b = Math.min(fin, a + 500 * R.ms - 1);
    ped.push(getJSON(`https://fapi.binance.com/futures/data/openInterestHist?symbol=${state.sym}&period=${R.tf}&limit=500&startTime=${a}&endTime=${b}`));
  }
  for(const j of await Promise.all(ped)) for(const r of j) out.push([+r.timestamp, +r.sumOpenInterest]);
  return out;
}
const sbToken = () => window.SKCRapido.sesion(); // el token (si venció, lo renueva una sola ventana): assets/js/rapido.js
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
const RAP = window.SKCRapido, claveUlt = (sym, tf) => sym + '|' + tf + '|' + JSON.stringify(state.pesos);
/* 22-dic-2026: mientras llega el mapa nuevo se muestra el último que se vio en este navegador, con su hora (solo si es de hace menos de 30 min) */
async function muestraUltimo(my, sym, tf){
  const u = await RAP.ultimo('carnada', claveUlt(sym, tf), 30 * 6e4); if(!u || my !== seq || data || Date.now() - (u.v.hechoEn || 0) > 30 * 6e4) return;
  try { data = decodifica(u.v); data.deAntes = true; estado('viejo', `Mapa de las ${hhmm(new Date(u.v.hechoEn))} · <b>actualizando…</b>`); ponDatos(null);
    series.applyOptions({ priceFormat: { type: 'custom', formatter: p => fP(p), minMove: Math.pow(10, -decZona()) } }); RAP.listo(); } catch(e){ data = null; ponDatos(null); }
}
async function cargar(opt){
  opt = opt || {};
  const my = ++seq, tf = state.tf, sym = state.sym, R = TFS[tf];
  cargando = true; ultimoIntento = Date.now();
  if(!data || opt.nuevo) estado('cargando', 'Cargando datos reales…');
  try {
    let bn = bnCache && bnCache.tf === tf && bnCache.sym === sym && Date.now() - bnCache.at < 55e3 ? bnCache : null;
    if(!bn){
      const pide = Promise.allSettled([binanceVelas(R), binanceOI(R)]);
      if(!data) await muestraUltimo(my, sym, tf);
      const [v, o] = await pide;
      bn = { tf, sym, at: Date.now(), velas: v.status === 'fulfilled' ? v.value : null, oi: o.status === 'fulfilled' ? o.value : null };
      if(my === seq) bnCache = bn;
    }
    if(my !== seq) return; // el usuario cambio de temporalidad: se ignora
    const j = await servidor({ sym, tf, pesos: state.pesos, bn: { velas: bn.velas, oi: bn.oi } });
    if(my !== seq) return;
    const prev = data && data.tf === tf && data.sym === sym ? data : null;
    data = decodifica(j); RAP.recuerda('carnada', claveUlt(sym, tf), j);
    const f = j.fuentes || {}, fallas = f.fallas || [], parcial = (f.oi || []).length < 2;
    estado(parcial ? 'parcial' : 'ok', `<b>Datos reales</b> · Velas ${esc(f.velas || '–')} · Interés abierto ${esc((f.oi || []).join(' + '))} · ${hhmm(new Date(j.hechoEn || Date.now()))}` +
      (parcial ? ` · <span>Falla parcial: no llegó ${esc(fallas.filter(x => x.startsWith('OI')).map(x => 'el interés abierto de ' + x.slice(3)).join(' ni ') || 'una fuente')}; se usa solo ${esc((f.oi || []).join(''))}.</span>` : ''));
    ponDatos(prev);
    if(!prev) series.applyOptions({ priceFormat: { type: 'custom', formatter: p => fP(p), minMove: Math.pow(10, -decZona()) } });
  } catch(e){
    if(my !== seq) return;
    if(e.code === 'sesion' || e.code === 'sin-sesion') estado('error', 'Tu sesión venció. Vuelve a entrar a SkillCash e intenta de nuevo.', true);
    else if(e.code === 'sin-acceso'){ data = null; ponDatos(null); RAP.olvida('carnada'); estado('error', 'Tu cuenta todavía no tiene acceso a esta herramienta.'); }
    else if(data && data.tf === tf && data.sym === sym) estado('viejo', `No se pudo actualizar el mapa. Se muestra el de las ${hhmm(new Date(data.hechoEn))}: <b>no es nuevo</b> (el precio sí sigue en vivo).`, true);
    else { data = null; ponDatos(null); estado('error', e.code === 'oi' ? 'No llegó el interés abierto de ningún exchange (Binance ni Bybit). Intenta de nuevo en un momento.' : 'No se pudieron traer los datos. Revisa tu conexión e intenta de nuevo.', true); }
  } finally { if(my === seq){ cargando = false; RAP.listo(); } }
}
function b64u8(s){ const bin = atob(s), u8 = new Uint8Array(bin.length); for(let i = 0; i < bin.length; i++) u8[i] = bin.charCodeAt(i); return u8; }
function decodifica(j){
  /* matriz en 8 bits (q8) o 16 bits (version anterior del servidor) */
  const W = j.velas.length, h = j.h, top = j.top, M = j.q8 ? 255 : 65535;
  const qL = j.q8 ? b64u8(j.qL) : new Uint16Array(b64u8(j.qL).buffer), qS = j.q8 ? b64u8(j.qS) : new Uint16Array(b64u8(j.qS).buffer);
  const L = new Float32Array(W * h), S = new Float32Array(W * h);
  for(let i = 0; i < W * h; i++){ const a = qL[i] / M, b = qS[i] / M; L[i] = a * a * top; S[i] = b * b * top; }
  const velas = j.velas.map(v => ({ t: v[0], o: v[1], h: v[2], l: v[3], c: v[4] }));
  return { sym: j.sym || state.sym, tf: j.tf, ms: TFS[j.tf].ms, bin: j.bin, zona: j.zona || 250, lo: j.lo, a: j.a, h, W, L, S, velas, ultL: j.ultL, ultS: j.ultS, hechoEn: j.hechoEn,
    /* perfil fino de la ultima vela (si el servidor lo manda) */
    fbin: j.fbin || j.bin, flo: j.fbin ? j.flo : j.lo, fL: j.fL || j.ultL, fS: j.fS || j.ultS,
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
  rightPriceScale: { borderColor: '#263563', scaleMargins: { top: 0.06, bottom: 0.06 } },
  timeScale: { borderColor: '#263563', rightOffset: 4, barSpacing: 4, minBarSpacing: 0.5, timeVisible: true, secondsVisible: false,
    tickMarkFormatter: (t, type) => { const d = new Date(t * 1000);
      if(type === 0) return String(d.getFullYear()); if(type === 1) return d.toLocaleDateString('es-CO', { month: 'short' });
      if(type === 2) return d.getDate() + ' ' + d.toLocaleDateString('es-CO', { month: 'short' });
      return pad2(d.getHours()) + ':' + pad2(d.getMinutes()); } },
  localization: { locale: 'es-CO', priceFormatter: p => fP(p), timeFormatter: t => fFecha(t * 1000) },
  crosshair: { mode: LW.CrosshairMode.Normal, vertLine: { color: '#8891ad', labelBackgroundColor: '#2b4482' }, horzLine: { color: '#8891ad', labelBackgroundColor: '#2b4482' } },
  kineticScroll: { touch: true, mouse: false },
  handleScale: { axisPressedMouseMove: { time: true, price: true } },
});
const series = chart.addSeries(LW.CandlestickSeries, { upColor: 'rgba(0,229,160,.95)', downColor: 'rgba(255,46,99,.95)', borderVisible: false,
  wickUpColor: 'rgba(0,229,160,.95)', wickDownColor: 'rgba(255,46,99,.95)', priceLineVisible: true, priceLineColor: '#e9edf7', priceLineStyle: 2, lastValueVisible: true,
  priceFormat: { type: 'custom', formatter: p => fP(p), minMove: 0.1 } });
let barras = []; // velas que se ven (las del mapa + las que llegan en vivo)

function color(t){
  const PALETA = PALETAS[state.paleta];
  t = Math.max(0, Math.min(1, t)) * (PALETA.length - 1);
  const i = Math.min(PALETA.length - 2, Math.floor(t)), f = t - i, a = PALETA[i], b = PALETA[i + 1];
  return [a[0] + (b[0] - a[0]) * f, a[1] + (b[1] - a[1]) * f, a[2] + (b[2] - a[2]) * f];
}
/* valores que cuentan para el techo de color: todo el mapa o solo lo que se ve (ajuste "Solo lo visible") */
function valores(){
  const vals = [], r = state.visible ? vis() : null;
  const i0 = r ? r.i0 : 0, i1 = r ? r.i1 : data.W - 1, k0 = r ? r.k0 : 0, k1 = r ? r.k1 : data.h - 1;
  for(let i = i0; i <= i1; i++) for(let k = k0; k <= k1; k++){ const v = data.L[i * data.h + k] + data.S[i * data.h + k]; if(v > 0) vals.push(v); }
  return vals;
}
function vis(){
  const r = chart.timeScale().getVisibleLogicalRange(), H = $('#zcChart').clientHeight;
  const pT = series.coordinateToPrice(0), pB = series.coordinateToPrice(H);
  if(!r || pT == null || pB == null) return null;
  const c = (x, a, b) => Math.max(a, Math.min(b, x));
  return { i0: c(Math.floor(r.from), 0, data.W - 1), i1: c(Math.ceil(r.to), 0, data.W - 1),
    k0: c(Math.floor((pB - data.pMin) / data.bin), 0, data.h - 1), k1: c(Math.ceil((pT - data.pMin) / data.bin), 0, data.h - 1) };
}
let techoCache = null;
function techo(){
  if(techoCache && techoCache.key === techoKey()) return techoCache.v;
  const vals = valores();
  if(!vals.length) return 1;
  vals.sort((x, y) => x - y);
  const p = 1 - 0.002 - 0.15 * state.brillo / 100;
  const v = vals[Math.min(vals.length - 1, Math.floor(p * (vals.length - 1)))] || 1;
  techoCache = { key: techoKey(), v, vals }; return v;
}
let visKey = '';
const techoKey = () => data.hechoEn + '|' + data.sym + '|' + state.brillo + '|' + (state.visible ? visKey : 'todo');
let img = null, imgKey = '';
function imagen(){
  const key = techoKey() + '|' + data.tf + '|' + state.paleta;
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
    if(!data || state.mostrar === 'perfil') return;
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
    if(!data || state.mostrar === 'mapa') return;
    target.useMediaCoordinateSpace(({ context: c, mediaSize }) => dibujaPerfil(c, mediaSize.width, mediaSize.height));
  } };
  const view = { renderer: () => renderer, zOrder: () => 'bottom' }, vTop = { renderer: () => rTop, zOrder: () => 'top' };
  /* cuenta regresiva del cierre de la vela, debajo de la etiqueta del precio (como en las plataformas de trading) */
  const reloj = { coordinate(){ const p = precioVivo(), y = p == null ? null : series.priceToCoordinate(p); return y == null ? -100 : y + 19; },
    text(){ if(!barras.length) return ''; const r = Math.max(0, barras[barras.length - 1].time * 1000 + TFS[state.tf].ms - Date.now()) / 1000;
      const h = Math.floor(r / 3600), m = Math.floor(r % 3600 / 60), s = Math.floor(r % 60); return (h ? h + ':' + pad(m) : pad(m)) + ':' + pad(s); },
    textColor: () => '#0b0b10', backColor: () => '#e9edf7', visible: () => barras.length > 0, tickVisible: () => false };
  series.attachPrimitive({ attached(p){ api = p; }, detached(){ api = null; }, paneViews(){ return [view, vTop]; }, priceAxisViews(){ return [reloj]; }, updateAllViews(){} });
  return { refresh(){ if(api && api.requestUpdate) api.requestUpdate(); } };
})();
/* perfil de la ultima vela: barras finas que salen del eje de precios hacia la izquierda, con degradado (mas intensas en la punta),
   shorts arriba (naranja) y longs abajo (verde); lo que el precio en vivo ya cruzo se da por liquidado */
const PERFIL = 0.24;
let perfilHover = null; // { p, lado, v } fila del perfil bajo el cursor
function filasPerfil(pBot, pTop){
  const uL = data.fL, uS = data.fS, b = data.fbin, P0 = precioVivo(), out = [];
  const k0 = Math.max(0, Math.floor(pBot / b) - data.flo), k1 = Math.min(uL.length - 1, Math.ceil(pTop / b) - data.flo);
  for(let k = k0; k <= k1; k++){ const p = (data.flo + k) * b, l = p + b > P0 ? 0 : uL[k], s = p < P0 ? 0 : uS[k]; if(l + s > 0) out.push({ p, l, s }); }
  return out;
}
function dibujaPerfil(c, W, H){
  const x0 = W * (1 - PERFIL), ancho = W * PERFIL - 4, b = data.fbin;
  const pTop = series.coordinateToPrice(0), pBot = series.coordinateToPrice(H);
  if(pTop == null || pBot == null) return;
  const filas = filasPerfil(pBot, pTop); let mx = 0;
  for(const f of filas) mx = Math.max(mx, f.l, f.s);
  if(!(mx > 0)) return;
  const grad = (col) => { const g = c.createLinearGradient(W - 2, 0, x0, 0); g.addColorStop(0, col + '30'); g.addColorStop(0.55, col + 'a0'); g.addColorStop(1, col); return g; };
  const gS = grad(C_S), gL = grad(C_L);
  for(const f of filas){
    const y1 = series.priceToCoordinate(f.p + b), y2 = series.priceToCoordinate(f.p);
    if(y1 == null || y2 == null) continue;
    const hh = Math.max(1, y2 - y1 - (y2 - y1 > 4 ? 1 : 0)), v = f.s || f.l, w = v / mx * ancho, col = f.s ? C_S : C_L;
    c.fillStyle = f.s ? gS : gL; c.fillRect(W - 2 - w, y1, w, hh);
    c.fillStyle = col; c.fillRect(W - 2 - w, y1, Math.min(2, w), hh); // punta
  }
  if(perfilHover){
    const y = series.priceToCoordinate(perfilHover.p + b / 2); if(y == null) return;
    const col = perfilHover.lado === 's' ? C_S : C_L;
    c.strokeStyle = col; c.lineWidth = 1.5; c.beginPath(); c.moveTo(Math.max(0, x0 - W * 0.12), y); c.lineTo(W - 2, y); c.stroke();
    const txt = fP(perfilHover.p) + ' – ' + fP(perfilHover.p + b) + ' · ' + (perfilHover.lado === 's' ? 'Short ' : 'Long ') + fM(perfilHover.v, perfilHover.p + b / 2);
    c.font = "600 12px 'Space Grotesk', sans-serif"; const tw = c.measureText(txt).width, tx = Math.max(4, x0 - W * 0.12 - tw - 8);
    c.fillStyle = 'rgba(10,8,20,.85)'; c.fillRect(tx - 5, y - 10, tw + 10, 20); c.fillStyle = '#fff'; c.fillText(txt, tx, y + 4);
  }
}
/* leyenda OHLC (vela bajo el cursor o la ultima) y precio de la cabecera */
function pintaLeyenda(b){
  if(!b){ leyenda.textContent = ''; return; }
  const ch = (b.close - b.open) / b.open * 100, cl = b.close >= b.open ? 'is-buy' : 'is-sell';
  leyenda.innerHTML = `<b>${esc(state.sym)}</b> <span class="bc-dim">${esc(TFS[state.tf].tf)} · Perpetuo</span> <span class="${cl}">O ${fP1(b.open)} H ${fP1(b.high)} L ${fP1(b.low)} C ${fP1(b.close)} ${ch >= 0 ? '+' : ''}${nf2.format(ch)} %</span>`;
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
  const antes = perfilHover; perfilHover = null;
  if(data && p.point && state.mostrar !== 'mapa' && p.point.x > $('#zcChart').clientWidth * (1 - PERFIL) - 60){
    const precio = series.coordinateToPrice(p.point.y), k = precio == null ? -1 : Math.floor(precio / data.fbin) - data.flo, P0 = precioVivo();
    if(k >= 0 && k < data.fL.length){ const pp = (data.flo + k) * data.fbin, l = pp + data.fbin > P0 ? 0 : data.fL[k], s = pp < P0 ? 0 : data.fS[k];
      if(l + s > 0) perfilHover = { p: pp, lado: s ? 's' : 'l', v: s || l }; }
  }
  if(perfilHover || antes) capa.refresh();
  if(perfilHover){ tip.hidden = true; return; }
  if(!data || !p.point || p.logical == null){ tip.hidden = true; return; }
  const i = Math.round(p.logical), precio = series.coordinateToPrice(p.point.y);
  if(i < 0 || i >= barras.length || precio == null){ tip.hidden = true; return; }
  const k = Math.floor((precio - data.pMin) / data.bin), dentro = i < data.W && k >= 0 && k < data.h;
  const l = dentro ? data.L[i * data.h + k] : 0, s = dentro ? data.S[i * data.h + k] : 0;
  tip.innerHTML = `<b>${esc(fFecha(barras[i].time * 1000))}</b><br>Precio: <b>${fP(precio)}</b><br><span class="zc-l">Longs: ${fM(l, precio)}</span><br><span class="zc-s">Shorts: ${fM(s, precio)}</span>`;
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
let ws = null, wsTf = null, wsSym = null, wsFuente = 0, wsTimer = 0, ping = 0, ultTabla = 0, ultMsg = 0, vigia = 0, sondeo = 0;
function vela(t, o, h, l, c){
  if(!barras.length || state.tf !== wsTf || state.sym !== wsSym || !data || data.sym !== wsSym) return;
  const b = { time: Math.floor(t / 1000), open: o, high: h, low: l, close: c }, last = barras[barras.length - 1];
  if(!(b.time >= last.time) || ![o, h, l, c].every(isFinite)) return;
  if(b.time === last.time) barras[barras.length - 1] = b; else barras.push(b);
  series.update(b); pintaCabecera(); pintaLeyenda(b);
  if(Date.now() - ultTabla > 1000){ ultTabla = Date.now(); if(data){ const zs = zonas(); tarjetas(zs); tabla(zs); balanza(); lectura(zs); revisaAlertas(zs); } }
}
function cierraWs(){ clearTimeout(wsTimer); clearInterval(ping); if(ws){ ws.onclose = ws.onmessage = ws.onerror = null; try { ws.close(); } catch(e){} ws = null; } }
function recibido(){ ultMsg = Date.now(); if(sondeo){ clearInterval(sondeo); sondeo = 0; } }
function conecta(){
  cierraWs();
  if(document.visibilityState !== 'visible') return;
  const R = TFS[state.tf], tf = wsTf = state.tf, SYM = wsSym = state.sym, fuente = wsFuente;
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
    ws.onclose = () => { if(wsTf !== tf || wsSym !== SYM) return; wsFuente = 1 - fuente; wsTimer = setTimeout(conecta, 2000); };
  } catch(e){ wsFuente = 1 - fuente; wsTimer = setTimeout(conecta, 3000); }
}
/* respaldo por REST: ultima vela de Binance; si falla, de Bybit */
async function sondea(){
  const R = TFS[state.tf], tf = state.tf, SYM = state.sym;
  try {
    const j = await getJSON(`https://fapi.binance.com/fapi/v1/klines?symbol=${SYM}&interval=${R.tf}&limit=1`);
    const k = j[0]; if(tf === state.tf && SYM === state.sym && k) vela(k[0], +k[1], +k[2], +k[3], +k[4]); return;
  } catch(e){}
  try {
    const j = await getJSON(`https://api.bybit.com/v5/market/kline?category=linear&symbol=${state.sym}&interval=${R.by}&limit=1`);
    const k = j.result.list[0]; if(tf === state.tf && SYM === state.sym && k) vela(+k[0], +k[1], +k[2], +k[3], +k[4]);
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
    const z = Math.floor(p / data.zona + 1e-9), e = m.get(z) || { z, L: 0, S: 0 };
    e.L += l; e.S += s; m.set(z, e);
  }
  const P = precioVivo();
  const Z = data.zona;
  return Array.from(m.values()).map(e => { const desde = +(e.z * Z).toPrecision(10), mid = desde + Z / 2;
    return { desde, hasta: +(desde + Z).toPrecision(10), mid, L: e.L, S: e.S, v: e.L + e.S, lado: e.L >= e.S ? 'l' : 's', dist: (mid - P) / P * 100 }; });
}
function tarjetas(zs){
  const P = precioVivo();
  const sh = zs.filter(z => z.dist > 0 && z.dist <= 5).sort((a, b) => b.S - a.S)[0];
  const lg = zs.filter(z => z.dist < 0 && z.dist >= -5).sort((a, b) => b.L - a.L)[0];
  let s3 = 0, l3 = 0;
  for(let k = 0; k < data.ultL.length; k++){ const p = (data.lo + k + 0.5) * data.bin, d = (p - P) / P * 100;
    const pb = (data.lo + k) * data.bin; if(d > 0 && d <= 3 && pb >= P) s3 += data.ultS[k]; if(d < 0 && d >= -3 && pb + data.bin <= P) l3 += data.ultL[k]; }
  const tot = s3 + l3 || 1;
  const zona = (z, lado) => z ? `<div class="zc-big">${fP(z.desde)} – ${fP(z.hasta)}</div><div class="zc-small">${fM(lado === 's' ? z.S : z.L, z.mid)} · a ${fPct(z.dist)}</div>` : '<div class="zc-big">–</div><div class="zc-small">Sin zonas en ±5 %</div>';
  $('#zcCards').innerHTML =
    `<div class="zc-card"><h3>Precio ${esc(base())}</h3><div class="zc-big">${fP1(P)}</div><div class="zc-small">Última vela · ${esc(hhmm(new Date(data.velas[data.W - 1].t)))}</div></div>` +
    `<div class="zc-card is-s"><h3>Short más fuerte arriba</h3>${zona(sh, 's')}</div>` +
    `<div class="zc-card is-l"><h3>Long más fuerte abajo</h3>${zona(lg, 'l')}</div>` +
    `<div class="zc-card"><h3>Hasta ±3 %</h3><div class="zc-split"><span style="width:${s3 / tot * 100}%"></span><span style="width:${l3 / tot * 100}%"></span></div>` +
    `<div class="zc-small"><span style="color:${C_S}">Shorts arriba ${fM(s3, P)}</span> · <span style="color:${C_L}">Longs abajo ${fM(l3, P)}</span></div></div>`;
}
function tabla(zs){
  const max = zs.reduce((a, z) => Math.max(a, z.v), 0) || 1, f = +state.filtro;
  let rows = zs.filter(z => !f || Math.abs(z.dist) <= f).sort((a, b) => b.v - a.v).slice(0, 14);
  if(state.orden === 'cerca') rows.sort((a, b) => Math.abs(a.dist) - Math.abs(b.dist));
  else if(state.orden === 'precio') rows.sort((a, b) => b.desde - a.desde);
  const head = `<thead><tr><th>Zona</th><th>Lado</th><th class="num">Distancia</th><th>Intensidad</th><th class="num">${state.unidad === 'moneda' ? esc(base()) + ' estimado' : 'USD estimado'}</th></tr></thead>`;
  const body = rows.length ? rows.map(z => { const it = Math.round(z.v / max * 100);
    return `<tr><td>${fP(z.desde)} – ${fP(z.hasta)}</td><td><span class="zc-lado is-${z.lado}">${z.lado === 'l' ? 'Long' : 'Short'}</span></td>` +
      `<td class="num">${fPct(z.dist)}</td><td><span class="zc-int" style="--w:${it}"><i></i>${it}</span></td><td class="num">${fM(z.v, z.mid)}</td></tr>`; }).join('')
    : '<tr class="is-empty"><td colspan="5">No hay zonas en este filtro.</td></tr>';
  $('#zcTabla').innerHTML = head + '<tbody>' + body + '</tbody>';
}
function dibujaTodo(){
  capa.refresh();
  if(!data){ $('#zcCards').innerHTML = ''; $('#zcTabla').innerHTML = ''; return; }
  $('#zcCargando').hidden = true;
  const zs = zonas(); tarjetas(zs); tabla(zs); balanza(); lectura(zs); histograma();
  $('#zcZonaTxt').textContent = 'Zonas de ' + fP(data.zona) + ' USD';
}
/* ------------------------------------------------ balanza: carnada arriba vs abajo (±3 %) ------------------------------------------------ */
/* por vela, con la matriz del mapa: shorts por encima del cierre y longs por debajo, hasta ±3 % */
function lados(i){
  const c = data.velas[i].c, h = data.h; let s = 0, l = 0;
  const k0 = Math.max(0, Math.floor((c * 0.97 - data.pMin) / data.bin)), k1 = Math.min(h - 1, Math.floor((c * 1.03 - data.pMin) / data.bin));
  for(let k = k0; k <= k1; k++){ const p = data.pMin + (k + 0.5) * data.bin; if(p > c) s += data.S[i * h + k]; else if(p < c) l += data.L[i * h + k]; }
  return { s, l, r: s + l > 0 ? s / (s + l) : 0.5 };
}
/* ahora: con el perfil fino y el precio EN VIVO (igual que las tarjetas) */
function ladosVivo(){
  const P = precioVivo(), f = filasPerfil(P * 0.97, P * 1.03); let s = 0, l = 0;
  for(const x of f){ s += x.s; l += x.l; }
  return { s, l, r: s + l > 0 ? s / (s + l) : 0.5 };
}
let bal = null;
function balanza(){
  if(!data) return;
  const W = data.W, ms = data.ms, atras = Math.max(1, Math.round(36e5 / ms)), ahoraB = ladosVivo(), antes = lados(Math.max(0, W - 1 - atras));
  const n = Math.min(W, Math.max(24, Math.round(864e5 / ms))), paso = Math.max(1, Math.ceil(n / 96)), pts = [];
  for(let i = W - n; i < W; i += paso) pts.push(lados(i).r);
  pts.push(ahoraB.r);
  bal = { r: ahoraB.r, antes: antes.r, s: ahoraB.s, l: ahoraB.l, txt: ms >= 36e5 ? 'la vela anterior' : 'hace 1 hora' };
  const d = (ahoraB.r - antes.r) * 100, pct = Math.round(ahoraB.r * 100);
  const w = 220, hh = 40, path = pts.map((r, i) => (i ? 'L' : 'M') + (i / (pts.length - 1) * w).toFixed(1) + ' ' + ((1 - r) * hh).toFixed(1)).join(' ');
  $('#zcBalanza').innerHTML = `<h3>Balanza de carnada (±3 %)</h3>
    <div class="zc-bal-bar"><span class="is-s" style="width:${pct}%">Arriba ${pct} %</span><span class="is-l" style="width:${100 - pct}%">Abajo ${100 - pct} %</span></div>
    <div class="zc-bal-row"><span class="zc-small">Frente a ${esc(bal.txt)}: <b class="${d >= 0 ? 'zc-tx-s' : 'zc-tx-l'}">${d >= 0 ? '+' : '−'}${nf0.format(Math.abs(d))} pts arriba</b></span>
    <svg class="zc-spark" viewBox="0 0 ${w} ${hh}" preserveAspectRatio="none" aria-label="Últimas 24 horas"><line x1="0" x2="${w}" y1="${hh / 2}" y2="${hh / 2}"/><path d="${path}"/></svg></div>
    <div class="zc-small">Línea: % de carnada arriba en las últimas 24 h (la raya del medio es 50 %).</div>`;
}
/* ------------------------------------------------ lectura en palabras ------------------------------------------------ */
function lectura(zs){
  const P = precioVivo(), b = base();
  const sh = zs.filter(z => z.dist > 0 && z.dist <= 5).sort((a, c) => c.S - a.S)[0], lg = zs.filter(z => z.dist < 0 && z.dist >= -5).sort((a, c) => c.L - a.L)[0];
  let t = `${b} está en <b>${fP1(P)}</b>. `;
  t += sh ? `Arriba, la carnada más grande cerca son <b class="zc-tx-s">shorts entre ${fP(sh.desde)} y ${fP(sh.hasta)}</b> (${fM(sh.S, sh.mid)}, a ${fPct(sh.dist)}). ` : 'Arriba no hay zonas de shorts en el ±5 %. ';
  t += lg ? `Abajo, <b class="zc-tx-l">longs entre ${fP(lg.desde)} y ${fP(lg.hasta)}</b> (${fM(lg.L, lg.mid)}, a ${fPct(lg.dist)}). ` : 'Abajo no hay zonas de longs en el ±5 %. ';
  if(bal){
    const r = bal.r, d = Math.round((bal.r - bal.antes) * 100);
    t += r >= 0.6 ? `Hay más carnada arriba (${Math.round(r * 100)} %): si el precio sube, encontraría más liquidaciones de shorts que si baja. ` :
      r <= 0.4 ? `Hay más carnada abajo (${Math.round((1 - r) * 100)} %): si el precio baja, encontraría más liquidaciones de longs que si sube. ` : 'La carnada está bastante pareja arriba y abajo. ';
    if(Math.abs(d) >= 3) t += `Frente a ${bal.txt}, el lado de ${d > 0 ? 'arriba' : 'abajo'} ganó ${Math.abs(d)} puntos. `;
  }
  t += '<span class="bc-dim">Es una estimación del modelo, no una predicción.</span>';
  $('#zcLectura').innerHTML = '<h3>Lectura</h3><p>' + t + '</p>';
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

/* ------------------------------------------------ moneda ------------------------------------------------ */
const selSym = $('#zcSym');
selSym.innerHTML = SYMS.map(x => `<option value="${x}">${x.replace(/USDT$/, '')}</option>`).join('');
selSym.value = state.sym;
function ponSym(){ $('#zcSub').textContent = 'Mapa de liquidaciones estimadas · ' + state.sym + ' perpetuo'; document.title = 'Zonas de Carnada · ' + base() + ' – SkillCash Tools'; pintaAlertas(); }
selSym.addEventListener('change', () => { state.sym = selSym.value; save(); ponSym(); bnCache = null; data = null; img = null; techoCache = null; ponDatos(null);
  ultP = null; conecta(); cargar({ nuevo: true }); });

/* ------------------------------------------------ ajustes ------------------------------------------------ */
function panel(btn, box){ $(btn).addEventListener('click', () => { const p = $(box); p.hidden = !p.hidden; $(btn).setAttribute('aria-expanded', String(!p.hidden)); }); }
panel('#zcAjBtn', '#zcAjustes'); panel('#zcAlBtn', '#zcAlertas');
const SENS = { alta: 80, media: 45, baja: 10 };
function marcaAjustes(){
  marcaSeg('#zcUnidad', 'v', state.unidad); marcaSeg('#zcPaleta', 'v', state.paleta); marcaSeg('#zcMostrar', 'v', state.mostrar);
  const sens = Object.keys(SENS).find(k => SENS[k] === state.brillo) || '';
  marcaSeg('#zcSens', 'v', sens); $('#zcVisible').checked = !!state.visible;
  $('#zcEscala').style.background = 'linear-gradient(90deg,' + PALETAS[state.paleta].map(c => `rgb(${c.join(',')})`).join(',') + ')';
}
function seg(sel, fn){ $(sel).addEventListener('click', e => { const b = e.target.closest('button'); if(!b) return; fn(b.dataset.v); save(); marcaAjustes(); redibuja(); }); }
function redibuja(){ img = null; capa.refresh(); if(data){ const zs = zonas(); tarjetas(zs); tabla(zs); lectura(zs); histograma(); } }
seg('#zcUnidad', v => { state.unidad = v; }); seg('#zcPaleta', v => { state.paleta = v; }); seg('#zcMostrar', v => { state.mostrar = v; });
seg('#zcSens', v => { state.brillo = SENS[v]; br.value = state.brillo; $('#zcBrilloV').textContent = state.brillo; });
$('#zcVisible').addEventListener('change', e => { state.visible = e.target.checked; save(); redibuja(); });
br.addEventListener('input', () => { marcaAjustes(); histograma(); });
/* histograma de intensidades (escala logaritmica) con la linea del techo de color */
function histograma(){
  const cv = $('#zcHist'); if(!cv || !data || $('#zcAjustes').hidden) return;
  const top = techo(), vals = techoCache.vals, g = cv.getContext('2d'), W = cv.width, H = cv.height;
  g.clearRect(0, 0, W, H); if(!vals.length) return;
  const lo = Math.log10(vals[0]), hi = Math.log10(vals[vals.length - 1]) || lo + 1, N = 48, cub = new Array(N).fill(0);
  for(const v of vals) cub[Math.min(N - 1, Math.floor((Math.log10(v) - lo) / (hi - lo + 1e-9) * N))]++;
  const mx = Math.max(...cub), xt = (Math.log10(top) - lo) / (hi - lo + 1e-9) * W;
  for(let i = 0; i < N; i++){ const x = i / N * W, h = Math.sqrt(cub[i] / mx) * (H - 14); const c = color(Math.min(1, Math.pow(Math.pow(10, lo + (i + 0.5) / N * (hi - lo)) / top, 0.75)));
    g.fillStyle = `rgb(${c.map(Math.round).join(',')})`; g.fillRect(x + 0.5, H - 12 - h, W / N - 1, h); }
  g.strokeStyle = '#fff'; g.setLineDash([3, 3]); g.beginPath(); g.moveTo(xt, 0); g.lineTo(xt, H - 12); g.stroke(); g.setLineDash([]);
  g.fillStyle = '#9aa4bd'; g.font = "10px 'Space Mono', monospace"; g.fillText(fUSD(vals[0]), 2, H - 1);
  const tt = 'techo ' + fUSD(top); g.fillText(tt, Math.min(W - g.measureText(tt).width - 2, Math.max(2, xt + 4)), 10);
  const t2 = fUSD(vals[vals.length - 1]); g.fillText(t2, W - g.measureText(t2).width - 2, H - 1);
}
$('#zcAjBtn').addEventListener('click', () => setTimeout(histograma, 0));
/* "Solo lo visible": el techo se recalcula al mover o hacer zoom (con calma, no en cada cuadro) */
let tVis = 0;
chart.timeScale().subscribeVisibleLogicalRangeChange(() => { if(!state.visible || !data) return; clearTimeout(tVis);
  tVis = setTimeout(() => { const r = vis(); visKey = r ? [r.i0, r.i1, r.k0, r.k1].join(',') : ''; capa.refresh(); histograma(); }, 250); });

/* ------------------------------------------------ alertas (con la pagina abierta) ------------------------------------------------ */
const AL = () => state.alertas;
let ultP = null; const enfriado = {};
let actx = null;
function pita(){ try { actx = actx || new (window.AudioContext || window.webkitAudioContext)(); const t = actx.currentTime;
  [0, 0.18].forEach((d, i) => { const o = actx.createOscillator(), g = actx.createGain(); o.frequency.value = i ? 1175 : 880; o.connect(g); g.connect(actx.destination);
    g.gain.setValueAtTime(0.0001, t + d); g.gain.exponentialRampToValueAtTime(0.25, t + d + 0.02); g.gain.exponentialRampToValueAtTime(0.0001, t + d + 0.16); o.start(t + d); o.stop(t + d + 0.18); }); } catch(e){} }
function avisa(txt){
  const t = $('#zcToast'), d = document.createElement('div'); d.className = 'zc-toast-i'; d.textContent = '🔔 ' + txt; t.prepend(d);
  setTimeout(() => d.remove(), 12000);
  if(AL().sonido) pita();
  if(AL().notif && 'Notification' in window && Notification.permission === 'granted'){ try { new Notification('Zonas de Carnada', { body: txt, icon: '/favicon.png', tag: txt }); } catch(e){} }
}
function revisaAlertas(zs){
  const P = precioVivo(); if(P == null || !data || data.deAntes) return; // con el mapa de la visita anterior no se avisa: se espera el nuevo
  const lista = AL().precios, quedan = [];
  for(const a of lista){
    if(a.sym === state.sym && ultP != null && (ultP - a.p) * (P - a.p) <= 0 && ultP !== P){ avisa(`${a.sym.replace(/USDT$/, '')} llegó a ${fP1(a.p)}`); continue; }
    quedan.push(a);
  }
  if(quedan.length !== lista.length){ AL().precios = quedan; save(); pintaAlertas(); }
  ultP = P;
  if(!AL().zona) return;
  const max = zs.reduce((m, z) => Math.max(m, z.v), 0) || 1;
  for(const z of zs){
    if(z.v / max * 100 < AL().min || Math.abs(z.dist) > AL().dist) continue;
    const k = state.sym + '|' + z.desde; if(Date.now() - (enfriado[k] || 0) < 10 * 6e4) continue;
    enfriado[k] = Date.now();
    avisa(`${base()} está a ${fPct(z.dist)} de una zona fuerte de ${z.lado === 'l' ? 'longs' : 'shorts'} (${fP(z.desde)} – ${fP(z.hasta)}, ${fM(z.v, z.mid)})`);
  }
}
function pintaAlertas(){
  const l = AL().precios.filter(a => a.sym === state.sym);
  $('#zcAlLista').innerHTML = l.length ? l.map(a => `<li>${esc(base())} en <b>${fP1(a.p)}</b> <button type="button" class="bc-btn" data-p="${a.p}" aria-label="Quitar">✕</button></li>`).join('') : '<li class="bc-dim">Sin alertas de precio para ' + esc(base()) + '.</li>';
}
$('#zcAlZona').checked = AL().zona; $('#zcAlDist').value = AL().dist; $('#zcAlMin').value = AL().min; $('#zcAlSonido').checked = AL().sonido; $('#zcAlNotif').checked = AL().notif;
$('#zcAlZona').addEventListener('change', e => { AL().zona = e.target.checked; save(); });
$('#zcAlDist').addEventListener('change', e => { AL().dist = Math.max(0.1, Math.min(5, +e.target.value || 0.5)); e.target.value = AL().dist; save(); });
$('#zcAlMin').addEventListener('change', e => { AL().min = Math.max(10, Math.min(100, Math.round(+e.target.value || 70))); e.target.value = AL().min; save(); });
$('#zcAlSonido').addEventListener('change', e => { AL().sonido = e.target.checked; save(); if(e.target.checked) pita(); });
$('#zcAlNotif').addEventListener('change', async e => {
  if(e.target.checked && 'Notification' in window && Notification.permission !== 'granted'){ try { await Notification.requestPermission(); } catch(x){} }
  AL().notif = e.target.checked && 'Notification' in window && Notification.permission === 'granted'; e.target.checked = AL().notif; save();
  if(e.target.checked !== AL().notif || !AL().notif) $('#zcAlNotifNota').textContent = 'Notification' in window ? (Notification.permission === 'denied' ? 'El navegador bloqueó las notificaciones; actívalas en los permisos del sitio.' : '') : 'Este navegador no muestra notificaciones.';
});
$('#zcAlForm').addEventListener('submit', e => { e.preventDefault();
  const v = +String($('#zcAlPrecio').value).replace(/\s/g, '').replace(/\./g, '').replace(',', '.');
  if(!(v > 0)) return; AL().precios.push({ sym: state.sym, p: v }); save(); $('#zcAlPrecio').value = ''; pintaAlertas(); if(AL().sonido) pita(); });
$('#zcAlLista').addEventListener('click', e => { const b = e.target.closest('button[data-p]'); if(!b) return;
  const i = AL().precios.findIndex(a => a.sym === state.sym && String(a.p) === b.dataset.p); if(i >= 0){ AL().precios.splice(i, 1); save(); pintaAlertas(); } });

/* ------------------------------------------------ capa «Medido» ------------------------------------------------ */
/* posiciones reales (solo hay de BTC): se dibujan encima, no entran en las zonas, tarjetas ni tablas */
const medido = window.SKCMedido ? window.SKCMedido.monta({ chart, series, token: sbToken, precio: precioVivo, activo: () => !!data, disponible: () => state.sym === 'BTCUSDT', fecha: t => hhmm(new Date(t)) }) : null;
selSym.addEventListener('change', () => medido && medido.cambio());

/* ------------------------------------------------ pantalla completa y compartir imagen ------------------------------------------------ */
const wrap = $('#zcMapaWrap');
function ponFull(on){ wrap.classList.toggle('zc-full', on); document.body.classList.toggle('zc-full-on', on); $('#zcFull').textContent = on ? '✕' : '⛶'; $('#zcFull').title = on ? 'Salir de pantalla completa' : 'Pantalla completa'; }
$('#zcFull').addEventListener('click', async () => {
  const on = !wrap.classList.contains('zc-full');
  if(on && wrap.requestFullscreen){ try { await wrap.requestFullscreen(); } catch(e){} }
  else if(!on && document.fullscreenElement){ try { await document.exitFullscreen(); } catch(e){} }
  ponFull(on);
});
document.addEventListener('fullscreenchange', () => { if(!document.fullscreenElement && wrap.classList.contains('zc-full')) ponFull(false); });
document.addEventListener('keydown', e => { if(e.key === 'Escape' && wrap.classList.contains('zc-full') && !document.fullscreenElement) ponFull(false); });
$('#zcShare').addEventListener('click', async () => {
  if(!data) return;
  const shot = chart.takeScreenshot(true, false), W = shot.width, sc = W / $('#zcChart').clientWidth, top = Math.round(54 * sc), bot = Math.round(30 * sc);
  const c = document.createElement('canvas'); c.width = W; c.height = shot.height + top + bot;
  const g = c.getContext('2d'); g.fillStyle = 'rgb(15,11,24)'; g.fillRect(0, 0, c.width, c.height); g.drawImage(shot, 0, top);
  g.fillStyle = '#fff'; g.font = `700 ${Math.round(18 * sc)}px 'Space Grotesk', sans-serif`;
  g.fillText(`Zonas de Carnada · ${state.sym} ${TFS[state.tf].tf}`, 12 * sc, 24 * sc);
  g.fillStyle = '#9aa4bd'; g.font = `500 ${Math.round(12.5 * sc)}px 'Space Grotesk', sans-serif`;
  g.fillText(`Precio ${fP1(precioVivo())} · ${fFecha(Date.now())}` + (bal ? ` · Carnada arriba ${Math.round(bal.r * 100)} % / abajo ${100 - Math.round(bal.r * 100)} %` : ''), 12 * sc, 44 * sc);
  g.font = `500 ${Math.round(11 * sc)}px 'Space Grotesk', sans-serif`;
  g.fillText('Zonas estimadas con un modelo propio. No son órdenes reales ni asesoría financiera.', 12 * sc, c.height - 10 * sc);
  g.save(); g.globalAlpha = 0.13; g.fillStyle = '#fff'; g.font = `700 ${Math.round(40 * sc)}px 'Space Grotesk', sans-serif`; g.textAlign = 'center';
  g.translate(W / 2, top + shot.height / 2); g.rotate(-0.18); g.fillText('juanskillcash.com', 0, 0); g.restore();
  g.fillStyle = '#d9a54a'; g.font = `700 ${Math.round(12 * sc)}px 'Space Grotesk', sans-serif`; g.textAlign = 'right'; g.fillText('juanskillcash.com', W - 12 * sc, 24 * sc);
  const blob = await new Promise(r => c.toBlob(r, 'image/png')); if(!blob) return;
  const nombre = `zonas-de-carnada-${base().toLowerCase()}-${state.tf}.png`, file = new File([blob], nombre, { type: 'image/png' });
  if(navigator.canShare && navigator.canShare({ files: [file] })){ try { await navigator.share({ files: [file], title: 'Zonas de Carnada ' + base() }); return; } catch(e){ if(e && e.name === 'AbortError') return; } }
  const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = nombre; document.body.appendChild(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(a.href), 5000);
});

/* ------------------------------------------------ laboratorio (¿aciertan las zonas?) ------------------------------------------------ */
const pct0 = v => v == null ? '–' : nf1.format(v * 100) + ' %';
async function laboratorio(){
  const box = $('#zcLabRes'); box.innerHTML = '<p class="bc-dim">Consultando el laboratorio…</p>';
  try {
    const tok = await sbToken(); if(!tok) throw new Error('sesion');
    const r = await getJSON(SRV + '/lab/resultado', { headers: { Authorization: 'Bearer ' + tok } });
    const src = r.fuentes && r.fuentes.bybit || {}, okx = r.fuentes && r.fuentes.okx || {}, grupos = Object.values(src);
    const ini = r.inicio ? 'Empezó el ' + fFecha(r.inicio) + '. ' : '';
    if(!grupos.length){ box.innerHTML = `<p>${ini}Todavía no hay suficientes datos: el laboratorio guarda una foto del mapa cada 15 minutos y todas las liquidaciones reales. Vuelve en unos días.</p>`; return; }
    box.innerHTML = `<p class="zc-small">${ini}Meta: ${r.minDias} días y ${r.minEventos} liquidaciones por fila. <b>Acierto</b> = parte de los USD liquidados que cayó en el 10 % de zonas más fuertes que el mapa marcaba antes. <b>Azar</b> = lo que atraparían zonas al azar a la misma distancia del precio.</p>
      <div class="zc-tabla-scroll"><table class="zc-tabla"><thead><tr><th>Moneda</th><th>Temp.</th><th class="num">Liquidaciones</th><th class="num">USD</th><th class="num">Acierto</th><th class="num">Azar</th><th class="num">Ventaja</th><th class="num">OKX (control)</th></tr></thead><tbody>` +
      grupos.sort((a, b) => a.sym.localeCompare(b.sym) || a.tf.localeCompare(b.tf)).map(g => { const o = okx[g.sym + '|' + g.tf];
        return `<tr><td>${esc(g.sym.replace(/USDT$/, ''))}</td><td>${esc(g.tf)}</td><td class="num">${nf0.format(g.n)}</td><td class="num">${fUSD(g.usd)}</td><td class="num">${pct0(g.tasa)}</td><td class="num">${pct0(g.tasaAzar)}</td>` +
          `<td class="num"><b>${g.ventaja == null ? '–' : nf2.format(g.ventaja) + 'x'}</b></td><td class="num">${o && o.ventaja != null ? nf2.format(o.ventaja) + 'x' : '–'}</td></tr>` +
          `<tr class="zc-lab-v is-${esc(g.veredicto.estado)}"><td colspan="8">${esc(g.veredicto.texto)}</td></tr>`; }).join('') + '</tbody></table></div>';
  } catch(e){ box.innerHTML = '<p class="bc-dim">No se pudo consultar el laboratorio. <button type="button" class="bc-btn" id="zcLabOtra">Reintentar</button></p>'; const b = $('#zcLabOtra'); if(b) b.onclick = laboratorio; }
}
$('#zcLabBtn').addEventListener('click', laboratorio);

marcaAjustes(); ponSym();
setInterval(() => { if(document.visibilityState === 'visible' && barras.length) capa.refresh(); }, 1000); // cuenta regresiva
setInterval(() => { if(data && barras.length && (AL().zona || AL().precios.length)) revisaAlertas(zonas()); }, 5000); // alertas aunque el precio no se mueva
/* ------------------------------------------------ arranque y refresco ------------------------------------------------ */
setInterval(() => { if(document.visibilityState === 'visible' && !cargando && Date.now() - ultimoIntento >= REFRESCO) cargar(); }, 5000);
document.addEventListener('visibilitychange', () => {
  if(document.visibilityState === 'visible'){ if(!ws) conecta(); if(!cargando && Date.now() - ultimoIntento >= REFRESCO) cargar(); }
  else { cierraWs(); if(sondeo){ clearInterval(sondeo); sondeo = 0; } }
});
conecta();
cargar({ nuevo: true });
})();
