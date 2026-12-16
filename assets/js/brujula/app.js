/* Brujula del Oceano - PAGINA (dic-2026). Solo DIBUJA: la linea de tendencia, las senales, las operaciones y los
   resultados los calcula el servidor de SkillCash con la sesion de quien tiene acceso. Esta pagina trae las velas,
   le manda las cerradas y pinta lo que vuelve. Candado igual que La Guarida (WIP_UNLOCKED_USER_IDS). */
(function(){
'use strict';
const LW = window.LightweightCharts, D = window.GPDatos;
const $ = s => document.querySelector(s);

/* ------------------------------------------------ candado ------------------------------------------------ */
const UNLOCKED = [
  'e4309251-6078-4233-aab3-6ab8d6c624e1', // Juan (dueño)
  '7fc2bf39-44e5-4055-aacb-e9f88bff6adc', // Jeison Velandia - probador
];
const SB_URL = 'https://nbvgyouzjscwtfukzxok.supabase.co', SB_ANON = 'sb_publishable_uxAz2gqnTnMQup_lonppvw_0_EdXlRz', SB_LS = 'sb-nbvgyouzjscwtfukzxok-auth-token';
function sessionUserId(){ try { const j = JSON.parse(localStorage.getItem(SB_LS) || 'null'); return j && j.user && j.user.id || null; } catch(e){ return null; } }
if(!UNLOCKED.includes(sessionUserId())){ $('#boLock').hidden = false; return; }
const statusEl = $('#boStatus');
function status(msg, kind){ statusEl.hidden = !msg; statusEl.textContent = msg || ''; if(kind) statusEl.dataset.kind = kind; else delete statusEl.dataset.kind; }
if(!LW || !D){ status('No se pudo cargar la herramienta. Recarga la página.', 'err'); return; }

/* ------------------------------------------------ constantes ------------------------------------------------ */
const ASSETS = {
  btc: { name: 'Bitcoin', short: 'BTC', ids: ['BINANCE:BTCUSDT', 'HL:BTCUSDC.P'], dot: '#f7931a' },
  oro: { name: 'Oro', short: 'XAU', ids: ['BINANCE:PAXGUSDT', 'HLX:GOLD.P'], dot: '#e3b341' },
};
const TFS = ['1h', '4h', '12h', '1d'];
/* solo las temporalidades que ganaron en el estudio (dic-2026): las demas no se muestran */
const WIN = { btc: ['12h', '1d'], oro: ['12h'] };
const tfsOf = a => WIN[a] || [];
const TF_LABEL = { '1h': '1H', '4h': '4H', '12h': '12H', '1d': '1D' };
const HIST = 5000, BULL = '#00e5a0', BEAR = '#ff2e63';
const WHY = { SL: 'Stop', BE: 'Stop en entrada', TP3: 'Llegó a TP3', FLIP: 'Giró la tendencia', TIMEOUT: 'Pasaron 15 velas' };
const STORE = 'skc-bo-estado-v1';
let state = { asset: 'oro', tf: '12h', tab: 'grafico' };
try { Object.assign(state, JSON.parse(localStorage.getItem(STORE) || '{}')); } catch(e){}
if(!ASSETS[state.asset]) state.asset = 'oro';
if(!tfsOf(state.asset).includes(state.tf)) state.tf = tfsOf(state.asset)[0];
const save = () => { try { localStorage.setItem(STORE, JSON.stringify(state)); } catch(e){} };

/* ------------------------------------------------ utilidades ------------------------------------------------ */
const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
let dec = 2;
const fmtP = v => v == null || !isFinite(v) ? '–' : v.toLocaleString('es', { minimumFractionDigits: dec, maximumFractionDigits: dec });
const fmtR = v => v == null ? '–' : (v > 0 ? '+' : v < 0 ? '−' : '') + Math.abs(v).toLocaleString('es', { minimumFractionDigits: 2, maximumFractionDigits: 2 }) + ' R';
const pct = v => v == null ? '–' : Math.round(v * 100) + ' %';
const pad = n => String(n).padStart(2, '0');
/* todas las horas van en la hora del aparato (Colombia = UTC-5) y se dice cual es */
const TZ = (() => { try { return Intl.DateTimeFormat().resolvedOptions().timeZone || ''; } catch(e){ return ''; } })();
const TZ_NAMES = { 'America/Bogota': 'Colombia', 'America/Mexico_City': 'México', 'America/Lima': 'Perú', 'America/Guayaquil': 'Ecuador', 'America/Caracas': 'Venezuela',
  'America/Santiago': 'Chile', 'America/Argentina/Buenos_Aires': 'Argentina', 'America/Panama': 'Panamá', 'America/Costa_Rica': 'Costa Rica', 'Europe/Madrid': 'España', 'America/New_York': 'Nueva York', 'UTC': 'UTC' };
const TZ_LABEL = 'hora ' + (TZ_NAMES[TZ] || (TZ ? TZ.split('/').pop().replace(/_/g, ' ') : 'local'));
const hhmm = d => { const h = d.getHours(), h12 = h % 12 || 12; return h12 + ':' + pad(d.getMinutes()) + (h < 12 ? ' a. m.' : ' p. m.'); };
const fmtDT = t => { const d = new Date(t * 1000); return d.toLocaleDateString('es', { day: 'numeric', month: 'short' }) + ', ' + hhmm(d); };
const tfMs = tf => D.TF_MS[tf] || 36e5;
const now = () => (D.serverNow ? D.serverNow() : Date.now());
const closedCount = (bs, tf) => bs.length && bs[bs.length - 1].time * 1000 + tfMs(tf) > now() ? bs.length - 1 : bs.length;

/* ------------------------------------------------ servidor ------------------------------------------------ */
const SRV = 'https://skillcash-brujula.juanchodigital86.workers.dev';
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
async function api(path, body){
  const tok = await sbToken();
  if(!tok){ const e = new Error('sesion'); e.code = 'sesion'; throw e; }
  const o = { headers: { Authorization: 'Bearer ' + tok }, cache: 'no-store' };
  if(body){ o.method = 'POST'; o.headers['Content-Type'] = 'application/json'; o.body = JSON.stringify(body); }
  const ac = new AbortController(), t = setTimeout(() => ac.abort(), 30000); o.signal = ac.signal;
  try {
    const r = await fetch(SRV + path, o);
    if(r.status === 401 || r.status === 403){ const e = new Error('sesion'); e.code = 'sesion'; throw e; }
    if(!r.ok) throw new Error('HTTP ' + r.status);
    return await r.json();
  } finally { clearTimeout(t); }
}

/* ------------------------------------------------ velas ------------------------------------------------ */
const barCache = new Map();
async function fetchHistory(id, tf){
  const ps = D.parseSymbolId(id); if(!ps) throw new Error('símbolo');
  const ad = ps.adapter, per = Math.min(ad.maxLimit || 1000, HIST);
  let out = [], end = null;
  for(let g = 0; g < 12 && out.length < HIST; g++){
    const want = Math.min(per, HIST - out.length);
    const chunk = await ad.getBars(ps.sym, tf, end, want);
    if(!chunk || !chunk.length) break;
    const first = out.length ? out[0].time : Infinity;
    out = chunk.filter(b => b.time < first).concat(out);
    end = chunk[0].time * 1000;
    if(chunk.length < want || ad.historyLimit) break;
  }
  if(!out.length) throw new Error('sin velas');
  return out.slice(-HIST).map(b => ({ time: b.time, open: +b.open, high: +b.high, low: +b.low, close: +b.close, volume: +b.volume || 0 }));
}
async function loadBars(asset, tf, fresh){
  const key = asset + '|' + tf, c = barCache.get(key);
  if(c && !fresh && Date.now() - c.at < 5 * 60e3) return c;
  let last = null;
  for(const id of ASSETS[asset].ids){
    try { const r = { bars: await fetchHistory(id, tf), src: id, at: Date.now() }; barCache.set(key, r); return r; }
    catch(e){ last = e; }
  }
  throw last || new Error('sin datos');
}

/* ------------------------------------------------ grafico ------------------------------------------------ */
const chart = LW.createChart($('#boChart'), {
  autoSize: true,
  layout: { background: { type: 'solid', color: '#101418' }, textColor: '#9aa4bd', fontFamily: "'Space Grotesk', sans-serif", attributionLogo: true },
  grid: { vertLines: { color: '#1b2027' }, horzLines: { color: '#1b2027' } },
  rightPriceScale: { borderColor: '#262d3a', scaleMargins: { top: 0.08, bottom: 0.08 } },
  timeScale: { borderColor: '#262d3a', rightOffset: 10, barSpacing: 7, timeVisible: true, secondsVisible: false,
    tickMarkFormatter: (t, type) => { const d = new Date(t * 1000);
      // dias y meses: el grafico los marca a la medianoche UTC (se muestran en UTC para no correr el dia); horas: hora local
      if(type === 0) return String(d.getUTCFullYear()); if(type === 1) return d.toLocaleDateString('es', { month: 'short', timeZone: 'UTC' });
      if(type === 2) return d.getUTCDate() + ' ' + d.toLocaleDateString('es', { month: 'short', timeZone: 'UTC' }); return hhmm(d); } },
  localization: { locale: 'es', priceFormatter: p => fmtP(p), timeFormatter: t => fmtDT(t) },
  crosshair: { mode: LW.CrosshairMode.Normal },
});
const candles = chart.addSeries(LW.CandlestickSeries, { upColor: '#b7d8e7', downColor: '#3e5e8d', borderUpColor: '#b7d8e7', borderDownColor: '#3e5e8d', wickUpColor: '#b7d8e7', wickDownColor: '#3e5e8d' });
/* linea de tendencia: capa propia (primitiva) para que nunca una dos tramos de tendencias distintas */
const lineLayer = (() => {
  let papi = null;
  const renderer = { draw(target){
    if(!result || !bars.length) return;
    target.useMediaCoordinateSpace(({ context: c }) => {
      const ts = chart.timeScale(), range = ts.getVisibleLogicalRange(); if(!range) return;
      const lo = Math.max(1, Math.floor(range.from) - 2), hi = Math.min(result.n - 1, Math.ceil(range.to) + 2);
      c.save(); c.lineWidth = 2; c.lineJoin = 'round';
      let open = false, cur = 0;
      const flush = () => { if(open){ c.stroke(); open = false; } };
      for(let i = lo; i <= hi; i++){
        const v = result.line[i], s = result.st[i];
        if(v == null || !s){ flush(); continue; }
        const x = ts.logicalToCoordinate(i), y = candles.priceToCoordinate(v);
        if(x == null || y == null){ flush(); continue; }
        if(!open || s !== cur){ flush(); c.strokeStyle = s === 1 ? BULL : BEAR; c.beginPath(); c.moveTo(x, y); open = true; cur = s; }
        else c.lineTo(x, y);
      }
      flush(); c.restore();
    });
  } };
  const view = { renderer: () => renderer, zOrder: () => 'top' };
  candles.attachPrimitive({ attached(p){ papi = p; }, detached(){ papi = null; }, paneViews(){ return [view]; }, updateAllViews(){} });
  return { refresh(){ if(papi && papi.requestUpdate) papi.requestUpdate(); } };
})();
const markers = LW.createSeriesMarkers ? LW.createSeriesMarkers(candles, []) : null;
let priceLines = [];

let bars = [], result = null, unsub = null, loadTok = 0, calcN = 0;

function draw(){
  priceLines.forEach(p => candles.removePriceLine(p)); priceLines = [];
  lineLayer.refresh();
  if(!result){ markers && markers.setMarkers([]); return; }
  const mk = [];
  result.trades.forEach(t => {
    const b = bars[t.i]; if(!b) return;
    mk.push({ time: b.time, position: t.d > 0 ? 'belowBar' : 'aboveBar', color: t.d > 0 ? BULL : BEAR, shape: t.d > 0 ? 'arrowUp' : 'arrowDown', text: t.d > 0 ? 'COMPRA' : 'VENTA' });
    if(t.end != null && bars[t.end] && t.r != null) mk.push({ time: bars[t.end].time, position: t.d > 0 ? 'aboveBar' : 'belowBar', color: t.r > 0 ? '#86abff' : '#8a8f9c', shape: 'circle', size: 0.6, text: 'cerró ' + fmtR(t.r) });
  });
  mk.sort((a, b) => a.time - b.time);
  markers && markers.setMarkers(mk);
  const open = result.trades.find(t => t.end == null);
  if(open){
    const pl = (p, c, title, style) => priceLines.push(candles.createPriceLine({ price: p, color: c, lineWidth: 1, lineStyle: style, axisLabelVisible: true, title }));
    pl(open.e, '#c0c0c0', 'Entrada', 0);
    pl(open.sl, BEAR, 'Stop', 0);
    if(open.t1 && Math.abs(open.t1 - open.e) < Math.abs(open.e) * 0.6){
      pl(open.t1, BULL, open.h1 ? 'TP1 ✓' : 'TP1', 2); pl(open.t2, BULL, open.h2 ? 'TP2 ✓' : 'TP2', 2); pl(open.t3, BULL, 'TP3', 2);
    }
  }
}
let statsOpen = innerWidth >= 700;
function renderStats(){
  const el = $('#boStats'), btn = $('#boStatsBtn'), has = !!(result && result.stats && result.stats.n);
  btn.hidden = !has; btn.setAttribute('aria-expanded', String(statsOpen));
  btn.textContent = statsOpen ? '✕ Resultados' : '📊 Resultados';
  if(!has || !statsOpen){ el.hidden = true; return; }
  const s = result.stats, L = result.byDir['1'] || {}, S = result.byDir['-1'] || {};
  const row = (k, v, cls) => '<tr><th>' + k + '</th><td class="' + (cls || '') + '">' + v + '</td></tr>';
  const rc = v => v > 0 ? 'is-buy' : v < 0 ? 'is-sell' : '';
  el.innerHTML = '<div class="bc-stats-head"><b>Resultados</b><span>' + bars.length.toLocaleString('es') + ' velas</span></div><table>' +
    row('Operaciones', s.n) + row('Acierto', pct(s.win)) + row('R medio', fmtR(s.avg), rc(s.avg)) + row('R total', fmtR(s.sum), rc(s.sum)) + row('Peor racha', fmtR(s.dd), 'is-sell') +
    '<tr class="bc-sep"><th>Compras</th><td class="' + rc(L.avg) + '">' + (L.n ? L.n + ' · ' + fmtR(L.avg) : '–') + '</td></tr>' +
    '<tr><th>Ventas</th><td class="' + rc(S.avg) + '">' + (S.n ? S.n + ' · ' + fmtR(S.avg) : (result.dirs === 'long' ? 'apagadas' : '–')) + '</td></tr>' +
    '<tr class="bc-base"><th>Comisión</th><td>0,1 % incluida</td></tr></table>';
  el.hidden = false;
}
function renderBadge(){
  const b = $('#boBadge');
  if(!result){ b.hidden = true; return; }
  const k = result.rec ? 'ok' : result.prom ? 'prom' : 'no';
  b.dataset.k = k; b.hidden = false;
  b.textContent = k === 'ok' ? '⭐ Recomendada por el estudio' : k === 'prom' ? 'Prometedora (pocas operaciones)' : 'Sin ventaja comprobada aquí';
}
function renderFoot(msg){
  const f = $('#boFoot');
  if(msg){ f.innerHTML = msg; return; }
  if(!result){ f.innerHTML = ''; return; }
  const st = result.st[result.n - 1], open = result.trades.find(t => t.end == null);
  const last = result.trades[result.trades.length - 1];
  const parts = ['Tendencia ahora: <b class="' + (st === 1 ? 'is-buy' : 'is-sell') + '">' + (st === 1 ? 'Alcista ▲' : 'Bajista ▼') + '</b>'];
  if(open) parts.push('Operación abierta: <b class="' + (open.d > 0 ? 'is-buy' : 'is-sell') + '">' + (open.d > 0 ? 'COMPRA' : 'VENTA') + '</b> desde el ' + fmtDT(bars[open.i].time) + ' (' + TZ_LABEL + ') · entrada <b>' + fmtP(open.e) + '</b> · stop <b>' + fmtP(open.sl) + '</b> (a ' + pctDist(open) + ' de la entrada) · <span class="bo-maxlev">⚠️ máximo <b>' + Math.max(1, Math.floor(0.8 / (Math.abs(open.e - open.sl) / open.e))) + 'x</b> (con más te liquidan antes del stop)</span>' + (Math.abs(open.t1 - open.e) < Math.abs(open.e) * 0.6 ? ' · TP1 <b>' + fmtP(open.t1) + '</b> · TP2 <b>' + fmtP(open.t2) + '</b> · TP3 <b>' + fmtP(open.t3) + '</b>' : ' · sale cuando gire la tendencia'));
  else if(last) parts.push('Última operación: ' + (last.d > 0 ? 'compra' : 'venta') + ' del ' + fmtDT(bars[last.i].time) + ' → <b>' + (WHY[last.why] || last.why) + ' ' + fmtR(last.r) + '</b>');
  else parts.push('Sin señales en este tramo');
  if(open) parts.push('<button type="button" class="bc-btn bc-primary bo-calc-btn" id="boCalcBtn">🧮 ¿Cuánto meto y a cuántas x?</button>');
  parts.push('<button type="button" class="bc-btn bo-how-btn" id="boHowBtn">¿Cómo se cierran las operaciones?</button>');
  if(result.dirs === 'long') parts.push('<span class="bc-dim">Aquí solo se toman compras</span>');
  const src = (barCache.get(state.asset + '|' + state.tf) || {}).src || '';
  if(src && src !== ASSETS[state.asset].ids[0]) parts.push('<span class="bc-dim">Velas de la fuente de respaldo</span>');
  f.innerHTML = parts.map(p => '<span>' + p + '</span>').join('');
  const cb = $('#boCalcBtn'); if(cb) cb.onclick = () => openCalc();
  $('#boHowBtn').onclick = () => { $('#boHow').hidden = false; $('#boScrim').hidden = false; };
}
function renderQuote(){
  const q = $('#boQuote'), b = bars[bars.length - 1];
  if(!b){ q.innerHTML = ''; return; }
  const p = bars[bars.length - 2], ch = p ? (b.close / p.close - 1) * 100 : 0;
  q.innerHTML = '<span>' + ASSETS[state.asset].short + '</span><b>' + fmtP(b.close) + '</b><span class="' + (ch >= 0 ? 'is-buy' : 'is-sell') + '">' + (ch >= 0 ? '+' : '') + ch.toFixed(2) + ' %</span>';
}

async function compute(){
  const n = closedCount(bars, state.tf), tok = ++calcN, asset = state.asset, tf = state.tf;
  if(n < 300){ status('Muy pocas velas para calcular.', 'err'); return; }
  const pack = bars.slice(0, n).map(b => [b.time, b.open, b.high, b.low, b.close, Math.round(b.volume * 1000) / 1000]);
  let srv = null, err = null;
  for(let a = 0; a < 2 && !srv; a++){
    try { srv = await api('/calc', { asset, tf, bars: pack }); }
    catch(e){ err = e; if(e.code === 'sesion') break; await new Promise(r => setTimeout(r, 1500)); }
  }
  if(tok !== calcN) return;
  if(!srv || !srv.ok){
    status(err && err.code === 'sesion' ? 'Tu sesión venció. Vuelve a iniciar sesión en SkillCash.' : 'El servidor no respondió. Intenta de nuevo en un momento.', 'err');
    return;
  }
  status('');
  result = srv; draw(); renderStats(); renderBadge(); renderFoot();
}

async function load(fresh){
  const tok = ++loadTok, asset = state.asset, tf = state.tf;
  if(unsub){ try { unsub(); } catch(e){} unsub = null; }
  result = null; draw(); renderStats(); renderBadge(); renderFoot('<span class="bc-dim">Cargando velas…</span>');
  status('Cargando ' + ASSETS[asset].name + ' ' + TF_LABEL[tf] + '…');
  let r;
  try { r = await loadBars(asset, tf, fresh); }
  catch(e){ if(tok === loadTok){ status('No se pudieron cargar las velas. Revisa tu conexión.', 'err'); renderFoot(''); } return; }
  if(tok !== loadTok) return;
  bars = r.bars.slice();
  const lp = bars[bars.length - 1].close; dec = lp >= 10 ? 2 : lp >= 1 ? 3 : 5;
  candles.setData(bars);
  chart.timeScale().setVisibleLogicalRange({ from: Math.max(0, bars.length - 220), to: bars.length + 8 });
  renderQuote();
  status('Calculando…');
  await compute();
  // vela en vivo: se actualiza la ultima; al cerrar una vela se recalcula
  try {
    const ps = D.parseSymbolId(r.src);
    if(ps && ps.adapter.subscribeBars) unsub = ps.adapter.subscribeBars(ps.sym, tf, bars[bars.length - 1], b => {
      if(tok !== loadTok || !b) return;
      const nb = { time: b.time, open: +b.open, high: +b.high, low: +b.low, close: +b.close, volume: +b.volume || 0 };
      const last = bars[bars.length - 1];
      if(nb.time === last.time) bars[bars.length - 1] = nb;
      else if(nb.time > last.time){ bars.push(nb); if(bars.length > HIST + 50) bars.shift(); compute(); }
      else return;
      candles.update(nb); renderQuote();
    });
  } catch(e){}
}

/* ------------------------------------------------ calculadora: cuanto meter y a cuantas x ------------------------------------------------ */
function pctDist(t){ return (Math.abs(t.e - t.sl) / t.e * 100).toLocaleString('es', { maximumFractionDigits: 2 }) + ' %'; }
const STORE_CALC = 'skc-bo-calc-v1';
let calc = { cap: 1000, risk: 1 };
try { Object.assign(calc, JSON.parse(localStorage.getItem(STORE_CALC) || '{}')); } catch(e){}
const usd = v => '$' + v.toLocaleString('es', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
function openCalc(){
  $('#boCalcCap').value = calc.cap; $('#boCalcRisk').value = calc.risk;
  $('#boCalc').hidden = false; $('#boScrim').hidden = false; renderCalc();
}
function renderCalc(){
  const out = $('#boCalcOut'), open = result && result.trades.find(t => t.end == null);
  if(!open){ out.innerHTML = '<p>Ahora no hay una operación abierta en esta temporalidad.</p>'; return; }
  const cap = Math.max(0, +$('#boCalcCap').value || 0), rk = Math.min(10, Math.max(0.1, +$('#boCalcRisk').value || 1));
  calc = { cap, risk: rk }; try { localStorage.setItem(STORE_CALC, JSON.stringify(calc)); } catch(e){}
  const dist = Math.abs(open.e - open.sl) / open.e;        // distancia al stop (fraccion del precio)
  const loss = cap * rk / 100;                              // lo que pierdes si toca el stop
  const pos = dist > 0 ? loss / dist : 0;                   // tamano de la posicion
  const lev = cap > 0 ? pos / cap : 0;                      // apalancamiento necesario
  const maxLev = Math.max(1, Math.floor(0.8 / dist));       // por encima de esto te liquidan antes del stop
  const useLev = Math.max(1, Math.ceil(lev));
  const tps = [open.t1, open.t2, open.t3], R = tps.map(p => Math.abs(p - open.e) / Math.abs(open.e - open.sl));
  out.innerHTML =
    '<div class="bo-calc-row"><span>Operación</span><b class="' + (open.d > 0 ? 'is-buy' : 'is-sell') + '">' + (open.d > 0 ? 'COMPRA (long)' : 'VENTA (short)') + '</b></div>' +
    '<div class="bo-calc-row"><span>Entrada → stop</span><b>' + fmtP(open.e) + ' → ' + fmtP(open.sl) + '</b></div>' +
    '<div class="bo-calc-row"><span>Distancia al stop</span><b>' + pctDist(open) + '</b></div>' +
    '<div class="bo-calc-big"><span>Tamaño de la posición</span><b>' + usd(pos) + '</b></div>' +
    '<div class="bo-calc-big"><span>Apalancamiento</span><b>' + useLev + 'x</b></div>' +
    '<div class="bo-calc-row"><span>Margen que usas a ' + useLev + 'x</span><b>' + usd(pos / useLev) + '</b></div>' +
    '<div class="bo-calc-row is-sell"><span>Si toca el stop pierdes</span><b>−' + usd(loss) + ' (' + rk + ' % de tu cuenta)</b></div>' +
    tps.map((p, k) => '<div class="bo-calc-row is-buy"><span>TP' + (k + 1) + ' ' + fmtP(p) + ' (cierras 1/3)</span><b>+' + usd(loss * R[k] / 3) + '</b></div>').join('') +
    '<div class="bo-calc-row is-buy"><span>Si llega hasta TP3, en total</span><b>+' + usd(loss * (R[0] + R[1] + R[2]) / 3) + '</b></div>' +
    '<p class="bo-calc-note">⚠️ <b>No subas de ' + maxLev + 'x</b>: con más, el exchange te liquida antes de que el precio llegue al stop. Subir las x solo cambia cuánto margen bloqueas; lo que arriesgas lo pone el tamaño de la posición. Si la tendencia gira antes, la operación se cierra en ese momento, ganando o perdiendo menos que esto. Con orden límite pagas menos comisión.</p>';
}
['#boCalcCap', '#boCalcRisk'].forEach(id => $(id).addEventListener('input', renderCalc));
const closeSheets = () => { $('#boCalc').hidden = true; $('#boHow').hidden = true; $('#boScrim').hidden = true; };
$('#boScrim').addEventListener('click', closeSheets);
document.querySelectorAll('[data-close]').forEach(b => b.addEventListener('click', closeSheets));
$('#boStatsBtn').addEventListener('click', () => { statsOpen = !statsOpen; renderStats(); });

/* ------------------------------------------------ "donde funciona" ------------------------------------------------ */
let estudio = null;
async function loadStudy(){
  if(estudio) return renderStudy();
  $('#boVerdict').innerHTML = '<div>Cargando el estudio…</div>';
  try { const r = await api('/estudio'); estudio = r.estudio; renderStudy(); }
  catch(e){ $('#boVerdict').innerHTML = '<div>No se pudo cargar el estudio. Intenta de nuevo.</div>'; }
}
function renderStudy(){
  const E = estudio; if(!E) return;
  const ok = [], prom = [];
  Object.keys(ASSETS).forEach(a => TFS.forEach(tf => { const c = E[a] && E[a][tf]; if(!c) return; if(c.ok) ok.push(ASSETS[a].name + ' ' + TF_LABEL[tf]); else if(c.prom) prom.push(ASSETS[a].name + ' ' + TF_LABEL[tf]); }));
  $('#boVerdict').innerHTML =
    '<div>⭐ <b>Donde funciona: ' + (ok.length ? esc(ok.join(', ')) : 'ninguna casilla pasa todavía') + '.</b> Ganó en los años de ajuste y también en los de comprobación, por encima de entrar al azar.</div>' +
    (prom.length ? '<div><b>Prometedoras:</b> ' + esc(prom.join(', ')) + '. Van bien, pero con pocas operaciones: tómalas como pista, no como regla.</div>' : '') +
    '<div><b>Solo se muestran las temporalidades que ganaron.</b> Cada operación dura como máximo 15 velas (en 12H, unos 7 días; en 1D, unas 2 semanas). Se probaron 1m, 3m, 5m, 15m, 30m, 1H, 4H, 12H y 1D en Bitcoin, Ethereum y oro: por debajo de 1H pierde en todo por las comisiones, Ethereum no ganó en ninguna y el resto dejó de ganar en 2023-2026.</div>';
  let h = '';
  Object.keys(ASSETS).forEach(a => {
    h += '<tr><th><i style="display:inline-block;width:9px;height:9px;border-radius:50%;background:' + ASSETS[a].dot + ';margin-right:6px"></i>' + ASSETS[a].name + '</th>';
    tfsOf(a).forEach(tf => {
      const c = E[a] && E[a][tf]; if(!c) return;
      const k = c.ok ? 'ok' : 'prom';
      h += '<td class="' + k + '" data-a="' + a + '" data-tf="' + tf + '"><div class="s"><b>' + TF_LABEL[tf] + '</b></div><div class="r">' + fmtR(c.oos) + '</div>' +
        '<div class="s">ventaja ' + fmtR(c.ex) + '<br>' + c.oosN + ' operaciones · acierto ' + c.win + ' %<br>años en verde ' + esc(c.anos) + (c.dirs === 'long' ? '<br>solo compras' : '') + '</div>' +
        '<div class="tag">' + (k === 'ok' ? '⭐ Recomendada' : 'Prometedora') + '</div></td>';
    });
    h += '</tr>';
  });
  $('#boGrid').innerHTML = h;
}
$('#boGrid').addEventListener('click', e => {
  const td = e.target.closest('td[data-a]'); if(!td) return;
  state.asset = td.dataset.a; state.tf = td.dataset.tf; setTab('grafico'); renderPickers(); save(); load();
});

/* ------------------------------------------------ controles ------------------------------------------------ */
const RECS = { oro: { '12h': 1 } }; // la estrella se confirma con el estudio del servidor
function renderPickers(){
  $('#boAssets').innerHTML = Object.keys(ASSETS).map(a => '<button type="button" role="radio" data-a="' + a + '" aria-checked="' + (a === state.asset) + '"><i style="background:' + ASSETS[a].dot + '"></i>' + ASSETS[a].name + '</button>').join('');
  $('#boTfs').innerHTML = tfsOf(state.asset).map(tf => {
    const star = estudio ? (estudio[state.asset] && estudio[state.asset][tf] && estudio[state.asset][tf].ok) : (RECS[state.asset] && RECS[state.asset][tf]);
    return '<button type="button" role="radio" data-tf="' + tf + '" aria-checked="' + (tf === state.tf) + '">' + TF_LABEL[tf] + (star ? ' <span class="bo-star">★</span>' : '') + '</button>';
  }).join('');
}
$('#boAssets').addEventListener('click', e => { const b = e.target.closest('[data-a]'); if(!b || b.dataset.a === state.asset) return; state.asset = b.dataset.a; if(!tfsOf(state.asset).includes(state.tf)) state.tf = tfsOf(state.asset)[0]; save(); renderPickers(); load(); });
$('#boTfs').addEventListener('click', e => { const b = e.target.closest('[data-tf]'); if(!b || b.dataset.tf === state.tf) return; state.tf = b.dataset.tf; save(); renderPickers(); load(); });
function setTab(t){
  state.tab = t; save();
  document.querySelectorAll('.bc-tab').forEach(b => b.setAttribute('aria-selected', String(b.dataset.tab === t)));
  $('#boChartView').hidden = t !== 'grafico'; $('#boLabView').hidden = t !== 'lab';
  if(t === 'lab') loadStudy();
}
document.querySelectorAll('.bc-tab').forEach(b => b.addEventListener('click', () => setTab(b.dataset.tab)));
document.addEventListener('visibilitychange', () => { if(!document.hidden && bars.length && closedCount(bars, state.tf) !== (result && result.n)) compute(); });

{ const z = document.getElementById('boTzNote'); if(z) z.textContent = 'Todas las horas están en tu hora local (' + TZ_LABEL + ').'; }
window.BO = { get result(){ return result; }, get bars(){ return bars; }, get state(){ return state; } };
renderPickers();
setTab(state.tab === 'lab' ? 'lab' : 'grafico');
load();
api('/estudio').then(r => { if(r && r.estudio){ estudio = r.estudio; renderPickers(); if(state.tab === 'lab') renderStudy(); } }).catch(() => {});
})();
