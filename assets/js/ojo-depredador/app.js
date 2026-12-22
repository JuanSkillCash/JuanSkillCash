/* Ojo del Depredador - PAGINA (dic-2026). Solo DIBUJA: las senales, el stop, las operaciones y los resultados los
   calcula el servidor de SkillCash con la sesion de quien tiene acceso. Esta pagina trae las velas, le manda al
   servidor las velas cerradas y pinta lo que vuelve. Usa los estilos de Barreras de Coral (bc-*).
   Candado: igual que La Guarida (solo dueño y probadores; WIP_UNLOCKED_USER_IDS en assets/js/app/01-core-01-base.js). */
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
function sessionUserId(){
  try { const j = JSON.parse(localStorage.getItem(SB_LS) || 'null'); return j && j.user && j.user.id || null; }
  catch(e){ return null; }
}
if(!UNLOCKED.includes(sessionUserId())){
  $('#bcLock').hidden = false;
  document.body.classList.add('bc-locked');
  return;
}
if(!LW || !D){ $('#bcStatus').hidden = false; $('#bcStatus').textContent = 'No se pudo cargar la herramienta. Recarga la página.'; return; }

/* ------------------------------------------------ constantes ------------------------------------------------ */
const ASSETS = {
  btc: { name: 'Bitcoin', short: 'BTC', ids: ['BINANCE:BTCUSDT', 'HL:BTCUSDC.P'], dot: '#f7931a' },
  eth: { name: 'Ethereum', short: 'ETH', ids: ['BINANCE:ETHUSDT', 'HL:ETHUSDC.P'], dot: '#8c8cff' },
  oro: { name: 'Oro (PAXG)', short: 'ORO', ids: ['BINANCE:PAXGUSDT'], dot: '#e6c15a' },
};
// solo las combinaciones que ganaron la auditoría de dic-2026 (Juan, 16-dic-2026: "publica esas que son las ganadoras")
const COMBOS = { btc: ['2h', '4h', '6h', '8h', '12h'], eth: ['2h', '8h'], oro: ['6h', '8h', '12h'] };
const TFS = ['2h', '4h', '6h', '8h', '12h'];
const TF_LABEL = { '2h': '2H', '4h': '4H', '6h': '6H', '8h': '8H', '12h': '12H' };
const HIST = 5000;
const C_UP = '#00e5a0', C_DN = '#ff2e63', C_BE = '#ffe600';
const SALIDA = { stop: 'Stop', protegido: 'Stop protegido', cruce: 'Cruce de EMAs en contra', objetivo: 'Objetivo', tiempo: 'Cierre a las 15 velas', entrada: 'Stop en la entrada', TP4: 'Los 4 objetivos' };
const STORE_STATE = 'skc-ojo-estado-v1', STORE_LAB = 'skc-ojo-lab-v4';
const state = { asset: 'btc', tf: '4h', tab: 'grafico' };
try { Object.assign(state, JSON.parse(localStorage.getItem(STORE_STATE) || '{}')); } catch(e){}
if(!ASSETS[state.asset]) state.asset = 'btc';
if(!COMBOS[state.asset].includes(state.tf)) state.tf = COMBOS[state.asset][0];
const saveState = () => { try { localStorage.setItem(STORE_STATE, JSON.stringify(state)); } catch(e){} };

/* ------------------------------------------------ utilidades ------------------------------------------------ */
const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const decimalsFor = p => p >= 10 ? 2 : p >= 1 ? 3 : 5;
let priceDec = 2;
const fmtP = v => v == null || !isFinite(v) ? '–' : v.toLocaleString('es', { minimumFractionDigits: priceDec, maximumFractionDigits: priceDec });
const pct = (v, d = 0) => v == null || !isFinite(v) ? '–' : (v > 0 && d ? '+' : '') + (v * 100).toLocaleString('es', { minimumFractionDigits: d, maximumFractionDigits: d }) + ' %';
const sPct = v => v == null || !isFinite(v) ? '–' : (v > 0 ? '+' : v < 0 ? '−' : '') + Math.abs(v * 100).toLocaleString('es', { maximumFractionDigits: 0 }) + ' %';
const fmtR = v => v == null ? '–' : (v > 0 ? '+' : v < 0 ? '−' : '') + Math.abs(v).toLocaleString('es', { minimumFractionDigits: 2, maximumFractionDigits: 2 }) + ' R';
// resultado de una operación: en R (1 % de riesgo) o en % del margen (forma con x)
const fmtRes = v => v == null ? '–' : result && result.modo === 'x' ? (v > 0 ? '+' : v < 0 ? '−' : '') + Math.abs(v).toLocaleString('es', { maximumFractionDigits: 1 }) + ' %' : fmtR(v);
const fmtPF = v => v == null || !isFinite(v) ? '–' : v >= 99 ? '∞' : v.toLocaleString('es', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
const fmtInt = v => Number(v).toLocaleString('es');
const pad = n => String(n).padStart(2, '0');
const fmtDate = t => new Date(t * 1000).toLocaleDateString('es', { day: '2-digit', month: 'short', year: 'numeric' });
const fmtDateTime = t => { const d = new Date(t * 1000); return d.toLocaleDateString('es', { day: '2-digit', month: 'short', year: '2-digit' }) + ' ' + pad(d.getHours()) + ':' + pad(d.getMinutes()); };

/* ------------------------------------------------ servidor ------------------------------------------------ */
const SRV_BASE = 'https://skillcash-ojo.juanchodigital86.workers.dev';
async function sbToken(){
  let j = null; try { j = JSON.parse(localStorage.getItem(SB_LS) || 'null'); } catch(e){}
  if(!j || !j.access_token) return null;
  if(!j.expires_at || j.expires_at * 1000 - Date.now() > 60e3) return j.access_token;
  if(!j.refresh_token) return null;
  try { // la sesion vencio: se renueva igual que lo hace el resto del sitio
    const r = await fetch(SB_URL + '/auth/v1/token?grant_type=refresh_token', { method: 'POST', headers: { apikey: SB_ANON, 'Content-Type': 'application/json' }, body: JSON.stringify({ refresh_token: j.refresh_token }) });
    if(!r.ok) return null;
    const n = await r.json(); if(!n || !n.access_token) return null;
    let cur = null; try { cur = JSON.parse(localStorage.getItem(SB_LS) || 'null'); } catch(e){}
    if(cur && cur.refresh_token !== j.refresh_token && cur.access_token) return cur.access_token;
    try { localStorage.setItem(SB_LS, JSON.stringify(Object.assign({}, j, n))); } catch(e){}
    return n.access_token;
  } catch(e){ return null; }
}
async function api(path, body, ms){
  const tok = await sbToken();
  if(!tok){ const e = new Error('sesion'); e.code = 'sesion'; throw e; }
  const o = { headers: { Authorization: 'Bearer ' + tok } };
  if(body){ o.method = 'POST'; o.headers['Content-Type'] = 'application/json'; o.body = JSON.stringify(body); }
  const ac = new AbortController(), t = setTimeout(() => ac.abort(), ms || 30000);
  try {
    const r = await fetch(SRV_BASE + path, Object.assign({ signal: ac.signal, cache: 'no-store' }, o));
    if(r.status === 401 || r.status === 403){ const e = new Error('sesion'); e.code = 'sesion'; throw e; }
    if(!r.ok) throw new Error('HTTP ' + r.status);
    return await r.json();
  } finally { clearTimeout(t); }
}
const packBars = bs => bs.map(b => [b.time, b.open, b.high, b.low, b.close, Math.round((+b.volume || 0) * 1000) / 1000]);

/* ------------------------------------------------ datos ------------------------------------------------ */
const barCache = new Map();
async function fetchHistory(id, tf){
  const ps = D.parseSymbolId(id); if(!ps) throw new Error('Símbolo no válido: ' + id);
  const ad = ps.adapter, per = Math.min(ad.maxLimit || 1000, HIST);
  let out = [], end = null;
  for(let guard = 0; guard < 12 && out.length < HIST; guard++){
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
  let lastErr = null;
  for(const id of ASSETS[asset].ids){
    try { const r = { bars: await fetchHistory(id, tf), src: id, at: Date.now() }; barCache.set(key, r); return r; }
    catch(e){ lastErr = e; }
  }
  throw lastErr || new Error('sin datos');
}
const tfMs = tf => D.TF_MS && D.TF_MS[tf] || { '1m': 6e4, '3m': 18e4, '5m': 3e5, '15m': 9e5, '30m': 18e5, '1h': 36e5, '2h': 72e5, '4h': 144e5, '1d': 864e5 }[tf];
const now = () => (D.serverNow ? D.serverNow() : Date.now());
const closedCount = (bs, tf) => bs.length && bs[bs.length - 1].time * 1000 + tfMs(tf) > now() ? bs.length - 1 : bs.length;

/* ------------------------------------------------ grafico ------------------------------------------------ */
const CANDLE_UP = '#b7d8e7', CANDLE_DN = '#3e5e8d', CHART_BG = '#101131';
const chartEl = $('#bcChart');
const chart = LW.createChart(chartEl, {
  autoSize: true,
  layout: { background: { type: 'solid', color: CHART_BG }, textColor: '#9aa4bd', fontFamily: "'Space Grotesk', sans-serif", attributionLogo: true },
  grid: { vertLines: { color: '#1a1f45' }, horzLines: { color: '#1a1f45' } },
  rightPriceScale: { borderColor: '#263563', scaleMargins: { top: 0.08, bottom: 0.08 } },
  timeScale: { borderColor: '#263563', rightOffset: 10, barSpacing: 8, timeVisible: true, secondsVisible: false },
  localization: { locale: 'es', priceFormatter: p => fmtP(p), timeFormatter: t => fmtDateTime(t) },
  crosshair: { mode: LW.CrosshairMode.Normal, vertLine: { color: '#5d6b8a', labelBackgroundColor: '#2b4482' }, horzLine: { color: '#5d6b8a', labelBackgroundColor: '#2b4482' } },
  kineticScroll: { touch: true, mouse: false },
});
const series = chart.addSeries(LW.CandlestickSeries, { upColor: CANDLE_UP, downColor: CANDLE_DN, borderUpColor: CANDLE_UP, borderDownColor: CANDLE_DN,
  wickUpColor: CANDLE_UP, wickDownColor: CANDLE_DN, priceLineVisible: true, lastValueVisible: true });
const lineOpts = (color, w) => ({ color, lineWidth: w, priceLineVisible: false, lastValueVisible: false, crosshairMarkerVisible: false });
const sFast = chart.addSeries(LW.LineSeries, lineOpts('#00F5D4', 2));
const sSlow = chart.addSeries(LW.LineSeries, lineOpts('#FF9F1C', 2));
const sTend = chart.addSeries(LW.LineSeries, lineOpts('rgba(138,147,168,.75)', 1));
const sStop = chart.addSeries(LW.LineSeries, Object.assign(lineOpts(C_DN, 2), { lineType: LW.LineType ? LW.LineType.WithSteps : 1 }));
const markers = LW.createSeriesMarkers ? LW.createSeriesMarkers(series, []) : null;

let bars = [], result = null, current = null, unsub = null, loadToken = 0, calcToken = 0, calcBusy = false, retryTimer = null;

function clearDrawing(){
  [sFast, sSlow, sTend, sStop].forEach(s => s.setData([]));
  if(markers) markers.setMarkers([]);
}
function draw(){
  if(!result || !bars.length){ clearDrawing(); return; }
  const n = result.n, line = arr => { const out = []; for(let i = 0; i < n; i++) if(arr[i] != null) out.push({ time: bars[i].time, value: arr[i] }); return out; };
  sFast.setData(line(result.ema[0])); sSlow.setData(line(result.ema[1])); sTend.setData(line(result.ema[2]));
  // stop: escalones; se corta entre operaciones (punto sin valor) y se pinta amarillo cuando ya protege la entrada
  const st = [], beOf = new Map();
  result.ops.forEach(o => beOf.set(o.a, o)); if(result.abierta) beOf.set(result.abierta.a, result.abierta);
  let cur = null;
  for(let i = 0; i < n; i++){
    if(beOf.has(i)) cur = beOf.get(i);
    const v = result.stop[i];
    if(v == null){ if(i && result.stop[i - 1] != null) st.push({ time: bars[i].time }); continue; }
    const t = bars[i].time; // stop vigente durante la vela i
    const prot = cur && (cur.d > 0 ? v >= cur.e : v <= cur.e);
    st.push({ time: t, value: v, color: prot ? C_BE : C_DN });
  }
  sStop.setData(st);
  if(markers){
    const mk = [];
    result.ops.concat(result.abierta ? [Object.assign({ abierta: true }, result.abierta)] : []).forEach(o => {
      if(!bars[o.a]) return;
      mk.push({ time: bars[o.a].time, position: o.d > 0 ? 'belowBar' : 'aboveBar', color: o.d > 0 ? C_UP : C_DN, shape: o.d > 0 ? 'arrowUp' : 'arrowDown', text: o.d > 0 ? 'COMPRA' : 'VENTA' });
      if(!o.abierta && bars[o.b]) mk.push({ time: bars[o.b].time, position: o.d > 0 ? 'aboveBar' : 'belowBar', color: o.r > 0 ? C_UP : '#9aa4bd', shape: 'circle', text: fmtRes(o.r) });
    });
    mk.sort((a, b) => a.time - b.time);
    markers.setMarkers(mk);
  }
}

async function compute(){
  if(!bars.length) return;
  const token = ++calcToken, asset = state.asset, tf = state.tf, n = closedCount(bars, tf), bs = bars.slice(0, n);
  if(n < 300){ setStatus('Muy pocas velas para calcular (' + n + ').', 'err'); return; }
  calcBusy = true; renderFoot();
  let srv;
  try { srv = await api('/calc', { asset, tf, bars: packBars(bs) }); }
  catch(e){
    if(token !== calcToken) return;
    calcBusy = false;
    if(e.code === 'sesion') setStatus('Tu sesión venció. Vuelve a entrar a SkillCash y abre la herramienta otra vez.', 'err');
    else { setStatus('El servidor no respondió. Reintentando…', 'err'); retryTimer = setTimeout(compute, 15000); }
    renderFoot(); return;
  }
  if(token !== calcToken) return;
  calcBusy = false;
  if(!srv || !srv.ok){ setStatus('El servidor no pudo calcular (' + esc(srv && srv.error || '?') + ').', 'err'); renderFoot(); return; }
  setStatus('');
  result = srv; draw(); renderStats(); renderNow(); renderFoot();
}

/* ------------------------------------------------ paneles ------------------------------------------------ */
function renderStats(){
  const el = $('#bcStats');
  if(!result){ el.hidden = true; return; }
  const s = result.stats, a = ASSETS[state.asset];
  el.hidden = false;
  el.style.setProperty('--bc-panel', '#00F5D4'); el.style.setProperty('--bc-buy', C_UP); el.style.setProperty('--bc-sell', C_DN);
  const x = result.modo === 'x', row = (k, v, cls) => '<tr class="bc-cnt"><th>' + k + '</th><td' + (cls ? ' class="' + cls + '"' : '') + '>' + v + '</td></tr>';
  const gc = v => v >= 0 ? 'is-buy' : 'is-sell', p1 = v => (v > 0 ? '+' : v < 0 ? '−' : '') + Math.abs(v).toLocaleString('es', { maximumFractionDigits: 1 }) + ' %';
  el.innerHTML = '<div class="bc-stats-head"><b>Ojo del Depredador</b><span>' + esc(a.short) + ' · ' + TF_LABEL[state.tf] + '</span></div>' +
    '<div class="bc-rec is-ok">' + (x ? '✓ Ganadora a tu forma: ' + result.x + 'x' : '✓ Ganadora arriesgando 1 %') + '</div>' +
    '<table><tbody>' + row('Operaciones', fmtInt(s.n)) + row('Acierto', pct(s.acierto)) +
    (x ? row('Promedio (% del margen)', p1(s.r), gc(s.r)) + row('Con orden límite', p1(s.rL), gc(s.rL)) + row('Toca el 1.er objetivo', pct(s.tp1)) +
         '<tr><th>Objetivos</th><td class="is-dim">+20/30/40/50 %</td></tr>'
       : row('Factor de beneficio', fmtPF(s.pf), s.pf >= 1 ? 'is-buy' : 'is-sell') + row('Promedio por operación', fmtR(s.r), gc(s.r)) +
         '<tr class="bc-sep"><th>Neto arriesgando 1 %</th><td class="' + gc(s.neto) + '">' + sPct(s.neto) + '</td></tr>' + '<tr><th>Peor caída</th><td class="is-dim">' + sPct(-s.dd) + '</td></tr>') +
    '<tr><th>Velas por operación</th><td class="is-dim">' + (+s.velas).toLocaleString('es', { maximumFractionDigits: 1 }) + ' (máx. ' + result.maxVelas + ')</td></tr>' +
    '</tbody></table>';
}
function renderNow(){
  const el = $('#ojNow');
  if(!result){ el.hidden = true; return; }
  el.hidden = false;
  const o = result.abierta;
  if(o){
    el.className = 'oj-now ' + (o.d > 0 ? 'is-long' : 'is-short');
    el.innerHTML = '<b>' + (o.d > 0 ? '▲ EN COMPRA' : '▼ EN VENTA') + '</b>' +
      (o.pend ? '<span>Señal al cierre: entra en la apertura de la vela que viene (~<b>' + fmtP(o.e) + '</b>)</span>'
              : '<span>Entrada <b>' + fmtP(o.e) + '</b> · ' + esc(fmtDateTime(bars[o.a].time)) + ' · vela ' + o.velas + ' de ' + result.maxVelas + '</span>') +
      '<span>Stop <b>' + fmtP(o.st) + '</b>' + (o.be ? ' <em class="oj-be">protegido</em>' : '') + (o.rec ? ' <em class="oj-be">recortado a ' + result.x + 'x</em>' : '') + '</span>' +
      (o.tps ? '<span>Objetivos <b>' + o.tps.map(fmtP).join(' · ') + '</b></span>' : '') +
      (o.pend ? '' : '<span>Va <b class="' + (o.r >= 0 ? 'is-buy' : 'is-sell') + '">' + fmtRes(o.r) + '</b></span>');
  } else {
    const last = result.ops[result.ops.length - 1];
    el.className = 'oj-now is-wait';
    el.innerHTML = '<b>👁 ESPERANDO SEÑAL</b><span>Sin operación abierta.' + (last && bars[last.b] ? ' Última: ' + (last.d > 0 ? 'compra' : 'venta') + ' cerrada el ' + esc(fmtDateTime(bars[last.b].time)) + ' (' + fmtRes(last.r) + ')' : '') + '</span>';
  }
}
function renderFoot(){
  const el = $('#bcFoot'); if(!current){ el.textContent = ''; return; }
  const parts = [];
  if(bars.length) parts.push('<span>' + fmtInt(bars.length) + ' velas · desde ' + esc(fmtDate(bars[0].time)) + '</span>');
  if(calcBusy) parts.push('<span class="bc-dim">Calculando…</span>');
  parts.push('<span class="bc-dim">Señales solo con velas cerradas: no se repintan. Máximo 15 velas por operación. Comisión 0,05 % por lado + funding.</span>');
  el.innerHTML = parts.join('');
}
function setStatus(txt, kind){
  const el = $('#bcStatus');
  if(!txt){ el.hidden = true; el.dataset.kind = ''; return; }
  el.hidden = false; el.textContent = txt; el.dataset.kind = kind || '';
}
function renderQuote(){
  const el = $('#bcQuote'); if(!bars.length){ el.textContent = ''; return; }
  const b = bars[bars.length - 1], prev = bars.length > 1 ? bars[bars.length - 2].close : b.open;
  const ch = prev ? (b.close - prev) / prev : 0;
  el.innerHTML = '<b>' + fmtP(b.close) + '</b><span class="' + (ch >= 0 ? 'is-buy' : 'is-sell') + '">' + (ch >= 0 ? '+' : '−') + Math.abs(ch * 100).toLocaleString('es', { minimumFractionDigits: 2, maximumFractionDigits: 2 }) + ' %</span>';
}

/* ------------------------------------------------ tooltip de la operacion ------------------------------------------------ */
chart.subscribeCrosshairMove(p => {
  const tip = $('#bcTip');
  if(!result || !p || p.logical == null || !p.point){ tip.hidden = true; return; }
  const i = Math.round(p.logical);
  const o = result.ops.find(x => x.a === i || x.b === i) || (result.abierta && result.abierta.a === i ? result.abierta : null);
  if(!o){ tip.hidden = true; return; }
  const abierta = o === result.abierta;
  tip.innerHTML = '<div class="bc-tip-h ' + (o.d > 0 ? 'is-buy' : 'is-sell') + '">' + (o.d > 0 ? 'Compra' : 'Venta') + (abierta ? ' (abierta)' : '') + '</div>' +
    '<div>' + esc(fmtDateTime(bars[o.a].time)) + '</div>' +
    '<div>Entrada <b>' + fmtP(o.e) + '</b>' + (o.sl != null ? ' · Stop inicial <b>' + fmtP(o.sl) + '</b>' : '') + '</div>' +
    (abierta ? '<div>Stop actual <b>' + fmtP(o.st) + '</b></div>' :
      '<div>Salida <b>' + fmtP(o.s) + '</b> · ' + esc(SALIDA[o.m] || o.m) + (bars[o.b] ? ' · ' + esc(fmtDateTime(bars[o.b].time)) : '') + '</div>') +
    '<div class="bc-tip-r">Resultado: <b class="' + (o.r >= 0 ? 'is-buy' : 'is-sell') + '">' + fmtRes(o.r) + '</b></div>';
  tip.hidden = false;
  const W = chartEl.clientWidth, x = p.point.x;
  tip.style.left = Math.min(Math.max(8, x + 14), W - tip.offsetWidth - 70) + 'px';
  tip.style.top = Math.max(8, Math.min(p.point.y + 14, chartEl.clientHeight - tip.offsetHeight - 30)) + 'px';
});

/* ------------------------------------------------ carga del grafico ------------------------------------------------ */
async function loadChart(){
  const token = ++loadToken; calcToken++; clearTimeout(retryTimer);
  if(unsub){ try { unsub(); } catch(e){} unsub = null; }
  bars = []; result = null; current = null; series.setData([]); clearDrawing(); renderStats(); renderNow(); renderFoot(); renderQuote();
  setStatus('Cargando ' + ASSETS[state.asset].name + ' ' + TF_LABEL[state.tf] + '…');
  let r;
  try { r = await loadBars(state.asset, state.tf, true); }
  catch(e){ if(token === loadToken) setStatus('No se pudieron cargar las velas. Revisa tu conexión y vuelve a intentarlo.', 'err'); return; }
  if(token !== loadToken) return;
  current = r; bars = r.bars.slice();
  priceDec = decimalsFor(bars[bars.length - 1].close);
  series.applyOptions({ priceFormat: { type: 'price', precision: priceDec, minMove: Math.pow(10, -priceDec) } });
  series.setData(bars);
  const show = chartEl.clientWidth < 600 ? 70 : chartEl.clientWidth < 1000 ? 120 : 180;
  chart.timeScale().setVisibleLogicalRange({ from: Math.max(0, bars.length - show), to: bars.length + 6 });
  setStatus('Calculando…');
  renderQuote(); compute();
  const ps = D.parseSymbolId(r.src);
  try {
    unsub = ps.adapter.subscribeBars(ps.sym, state.tf, bars[bars.length - 1], nb => {
      if(token !== loadToken || !nb || !bars.length) return;
      const lastB = bars[bars.length - 1];
      const b = { time: nb.time, open: +nb.open, high: +nb.high, low: +nb.low, close: +nb.close, volume: +nb.volume || 0 };
      if(b.time < lastB.time) return;
      const before = closedCount(bars, state.tf);
      if(b.time === lastB.time) bars[bars.length - 1] = b; else { bars.push(b); if(bars.length > HIST + 50) bars = bars.slice(-HIST); }
      series.update(b); renderQuote();
      if(closedCount(bars, state.tf) !== before) compute();
    });
  } catch(e){ console.warn('[Ojo del Depredador] sin tiempo real', e); }
}
setInterval(() => { if(result && !calcBusy && bars.length && closedCount(bars, state.tf) !== result.n) compute(); }, 5000);

/* ------------------------------------------------ barra y pestanas ------------------------------------------------ */
function renderBar(){
  $('#bcAssets').innerHTML = Object.keys(ASSETS).map(k => '<button type="button" role="radio" aria-checked="' + (k === state.asset) + '" data-asset="' + k + '"><i style="background:' + ASSETS[k].dot + '"></i>' + esc(ASSETS[k].name) + '</button>').join('');
  $('#bcTfs').innerHTML = COMBOS[state.asset].map(tf => '<button type="button" role="radio" aria-checked="' + (tf === state.tf) + '" data-tf="' + tf + '">' + TF_LABEL[tf] + '</button>').join('');
}
$('#bcAssets').addEventListener('click', e => { const b = e.target.closest('[data-asset]'); if(!b || b.dataset.asset === state.asset) return; state.asset = b.dataset.asset; if(!COMBOS[state.asset].includes(state.tf)) state.tf = COMBOS[state.asset][0]; saveState(); renderBar(); loadChart(); });
$('#bcTfs').addEventListener('click', e => { const b = e.target.closest('[data-tf]'); if(!b || b.dataset.tf === state.tf) return; state.tf = b.dataset.tf; saveState(); renderBar(); loadChart(); });
function setTab(tab){
  state.tab = tab; saveState();
  document.querySelectorAll('.bc-tab').forEach(b => b.setAttribute('aria-selected', String(b.dataset.tab === tab)));
  $('#bcChartView').hidden = tab !== 'grafico';
  $('#bcLabView').hidden = tab !== 'lab';
  document.body.dataset.tab = tab;
  if(tab === 'lab'){ renderLab(); loadStudy(); }
}
document.querySelectorAll('.bc-tab').forEach(b => b.addEventListener('click', () => setTab(b.dataset.tab)));

/* ------------------------------------------------ laboratorio ------------------------------------------------ */
let study = null, studyLoading = false, lab = null, labRunning = false;
try { const l = JSON.parse(localStorage.getItem(STORE_LAB) || 'null'); if(l && l.cells) lab = l; } catch(e){}
const saveLab = () => { try { localStorage.setItem(STORE_LAB, JSON.stringify(lab)); } catch(e){} };
function heat(pf){
  if(pf == null || !isFinite(pf)) return 'transparent';
  const k = Math.max(-1, Math.min(1, pf >= 1 ? (pf - 1) / 1.5 : (pf - 1) / 0.5));
  return k >= 0 ? 'rgba(0,229,160,' + (0.08 + k * 0.32).toFixed(3) + ')' : 'rgba(255,46,99,' + (0.08 - k * 0.32).toFixed(3) + ')';
}
const head = () => '<thead><tr><th></th>' + Object.keys(ASSETS).map(a => '<th><i style="background:' + ASSETS[a].dot + '"></i>' + esc(ASSETS[a].name) + '</th>').join('') + '</tr></thead>';
async function loadStudy(){
  if(study || studyLoading) return;
  studyLoading = true;
  try { const r = await api('/estudio'); if(r && r.ok){ study = r; renderStudy(); } } catch(e){}
  studyLoading = false;
}
function renderStudy(){
  const el = $('#bcStudy');
  if(!study){ el.hidden = true; return; }
  el.hidden = false;
  const es = study.estudio, YS = [2017, 2018, 2019, 2020, 2021, 2022, 2023, 2024, 2025, 2026];
  const cl = v => v == null ? '' : v >= 0 ? 'is-buy' : 'is-sell';
  const fP = v => v == null ? '·' : (v > 0 ? '+' : v < 0 ? '−' : '') + Math.abs(v * 100).toLocaleString('es', { maximumFractionDigits: Math.abs(v) < 0.1 ? 1 : 0 });
  const fM = v => v == null ? '·' : (v > 0 ? '+' : v < 0 ? '−' : '') + Math.abs(v).toLocaleString('es', { maximumFractionDigits: 1 });
  let html = '<div class="bc-study-head"><h3>Auditoría de SkillCash (dic-2026)</h3><span class="bc-dim">Binance 2017 → dic-2026 · máx. 15 velas · comisión 0,05 % + funding</span></div>' +
    '<p class="bc-study-sum">Ajustes elegidos <b>solo con 2017-2022</b> y comprobados en <b>2023-2026</b>. Quedan solo las combinaciones que ganaron en la comprobación y además le ganaron a entradas al azar. ' +
    '<b>1 %</b> = % de la cuenta en el año arriesgando 1 % por operación. <b>12x</b> = tu forma (1/4 en +20/30/40/50 % del margen, stop a la entrada en +20 %): % del margen promedio por operación.</p>' +
    '<div class="bc-lab-grid-wrap"><table class="bc-lab-grid bc-study-grid"><thead><tr><th></th><th>Modo</th>' + YS.map(y => '<th>' + y + '</th>').join('') +
    '<th>2017-22</th><th>2023-26</th><th>Azar 23-26</th></tr></thead><tbody>';
  Object.keys(COMBOS).forEach(a => COMBOS[a].forEach(tf => {
    const c = es[a] && es[a][tf]; if(!c) return;
    const x = c.modo === 'x', f = x ? fM : fP;
    html += '<tr><th><i style="background:' + ASSETS[a].dot + '"></i>' + esc(ASSETS[a].short) + ' ' + TF_LABEL[tf] + '</th><td>' + (x ? c.x + 'x' : '1 %') + '</td>' +
      YS.map(y => { const v = c.y[y]; return '<td class="' + cl(v) + '">' + f(v) + '</td>'; }).join('') +
      '<td class="' + cl(x ? c.is[1] : c.is[0]) + '">' + f(x ? c.is[1] : c.is[0]) + '</td>' +
      '<td class="' + cl(x ? c.oos[1] : c.oos[0]) + '"><b>' + f(x ? c.oos[1] : c.oos[0]) + '</b><small> ' + fmtInt(x ? c.oos[0] : c.oos[1]) + ' op.</small></td>' +
      '<td class="is-dim">' + (x ? fM(c.azar) + ' %' : fmtR(c.azar)) + ' · p ' + c.p + '</td></tr>';
  }));
  el.innerHTML = html + '</tbody></table></div>' +
    '<p class="bc-dim">Valores en %. Que algo ganara antes no asegura que gane después. El oro es PAXG (desde 2020).</p>';
}
const JOBS = () => { const j = []; Object.keys(COMBOS).forEach(a => COMBOS[a].forEach(tf => j.push([a, tf]))); return j; };
async function runLab(){
  if(labRunning) return;
  labRunning = true;
  const btn = $('#bcLabRun'); btn.disabled = true; btn.textContent = 'Probando…';
  const prog = $('#bcLabProgress'); prog.hidden = false;
  const jobs = JOBS();
  const cells = {}; let done = 0, bad = 0;
  const step = msg => { $('#bcLabBar').style.width = Math.round(done / jobs.length * 100) + '%'; $('#bcLabMsg').textContent = msg; };
  for(const [a, tf] of jobs){
    step('Probando ' + ASSETS[a].name + ' ' + TF_LABEL[tf] + '… (' + (done + 1) + ' de ' + jobs.length + ')');
    try {
      const c = await loadBars(a, tf, false), n = closedCount(c.bars, tf), bs = c.bars.slice(0, n);
      const r = await api('/calc', { asset: a, tf, bars: packBars(bs) });
      if(!r || !r.ok) throw new Error(r && r.error || 'sin respuesta');
      cells[a + '|' + tf] = { stats: r.stats, modo: r.modo, x: r.x, from: bs[0].time };
    } catch(e){ bad++; if(e.code === 'sesion') break; }
    done++;
    lab = { at: Date.now(), cells, partial: done < jobs.length };
    renderLab();
  }
  step(bad ? 'Listo. ' + bad + ' combinaciones no se pudieron calcular.' : 'Listo.');
  lab.partial = false; saveLab(); renderLab();
  btn.disabled = false; btn.textContent = 'Volver a probar';
  labRunning = false;
  setTimeout(() => { if(!labRunning) prog.hidden = true; }, 2500);
}
$('#bcLabRun').addEventListener('click', runLab);
function renderLab(){
  renderStudy();
  const grid = $('#bcLabGrid');
  if(!lab || !lab.cells || !Object.keys(lab.cells).length){
    grid.innerHTML = '<tbody><tr><td class="bc-lab-empty">Toca <b>Probar todo</b> para medir el indicador en las últimas 5.000 velas de cada combinación ganadora.</td></tr></tbody>';
    return;
  }
  let html = head() + '<tbody>';
  TFS.forEach(tf => {
    html += '<tr><th>' + TF_LABEL[tf] + '</th>';
    Object.keys(ASSETS).forEach(a => {
      if(!COMBOS[a].includes(tf)){ html += '<td class="bc-cell bc-cell-na">–</td>'; return; }
      const c = lab.cells[a + '|' + tf];
      if(!c){ html += '<td class="bc-cell bc-cell-na">' + (lab.partial ? '…' : 'sin datos') + '</td>'; return; }
      const s = c.stats, few = s.n < 30, x = c.modo === 'x';
      const main = x ? s.r : s.neto, txt = x ? (s.r > 0 ? '+' : s.r < 0 ? '−' : '') + Math.abs(s.r).toLocaleString('es', { maximumFractionDigits: 1 }) + ' % margen/op (' + c.x + 'x)' : 'Neto ' + sPct(s.neto) + ' (1 %)';
      html += '<td class="bc-cell' + (few ? ' is-few' : '') + '" style="--heat:' + heat(few ? null : (main >= 0 ? 1.6 : 0.7)) + '">' +
        '<b class="' + (main >= 0 ? 'is-buy' : 'is-sell') + '">' + txt + '</b>' +
        '<span>Acierto ' + pct(s.acierto) + (x ? '' : ' · PF ' + fmtPF(s.pf)) + '</span>' +
        '<small>' + fmtInt(s.n) + ' op. desde ' + esc(fmtDate(c.from)) + (few ? ' · muestra chica' : '') + '</small></td>';
    });
    html += '</tr>';
  });
  grid.innerHTML = html + '</tbody>';
}

/* ------------------------------------------------ arranque ------------------------------------------------ */
renderBar();
setTab(state.tab === 'lab' ? 'lab' : 'grafico');
loadChart();
window.OJO = { get result(){ return result; }, get bars(){ return bars; } };
})();
