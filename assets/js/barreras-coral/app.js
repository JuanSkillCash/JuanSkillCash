/* Barreras de Coral - PAGINA (dic-2026). Grafico (Lightweight Charts) + ajustes + panel de resultados + Laboratorio.
   El calculo esta en motor.js (window.BCMotor). Las velas salen de la capa de datos de Grafico Pro (window.GPDatos:
   datos.js + mercados.js), sin tocarla.
   - Activos: SOLO Bitcoin, Ethereum y oro (pedido de Juan). BTC/ETH = Binance spot (si Binance no responde, por
     ejemplo desde EE. UU., se usa Hyperliquid); oro = perpetuo GOLD de Hyperliquid (trade.xyz), que sigue al oro
     24/7 y solo da las ultimas 5000 velas (existe desde nov-2025).
   - Siempre 5000 velas por activo y temporalidad: asi el Laboratorio compara muestras del mismo tamaño.
   - Las senales se calculan solo con velas CERRADAS (la vela en curso se dibuja pero no entra al calculo).
   - Candado: igual que La Guarida (solo dueño y probadores). Se lee la sesion guardada del sitio; ver
     WIP_UNLOCKED_USER_IDS en assets/js/app/01-core-01-base.js (mantener las dos listas iguales). */
(function(){
'use strict';
const LW = window.LightweightCharts, D = window.GPDatos, M = window.BCMotor;
const $ = s => document.querySelector(s);

/* ------------------------------------------------ candado ------------------------------------------------ */
const UNLOCKED = [
  'e4309251-6078-4233-aab3-6ab8d6c624e1', // Juan (dueño)
  '7fc2bf39-44e5-4055-aacb-e9f88bff6adc', // Jeison Velandia - probador
];
function sessionUserId(){
  try { const j = JSON.parse(localStorage.getItem('sb-nbvgyouzjscwtfukzxok-auth-token') || 'null'); return j && j.user && j.user.id || null; }
  catch(e){ return null; }
}
if(!UNLOCKED.includes(sessionUserId())){
  $('#bcLock').hidden = false;
  document.body.classList.add('bc-locked');
  return;
}
if(!LW || !D || !M){ $('#bcStatus').hidden = false; $('#bcStatus').textContent = 'No se pudo cargar la herramienta. Recarga la página.'; return; }

/* ------------------------------------------------ constantes ------------------------------------------------ */
const ASSETS = {
  btc: { name: 'Bitcoin', short: 'BTC', ids: ['BINANCE:BTCUSDT', 'HL:BTCUSDC.P'], dot: '#f7931a' },
  eth: { name: 'Ethereum', short: 'ETH', ids: ['BINANCE:ETHUSDT', 'HL:ETHUSDC.P'], dot: '#8c8cff' },
  oro: { name: 'Oro', short: 'XAU', ids: ['HLX:GOLD.P'], dot: '#e3b341' },
};
const SOURCE_NAME = { BINANCE: 'Binance', HL: 'Hyperliquid', HLX: 'Hyperliquid · trade.xyz' };
const SOURCE_NOTE = { HLX: 'Contrato perpetuo que sigue al precio del oro (opera 24/7).', HL: 'Binance no respondió: se usan los perpetuos de Hyperliquid.' };
const TFS = ['5m', '15m', '30m', '1h', '2h', '4h', '12h', '1d'];
const TF_LABEL = { '5m': '5m', '15m': '15m', '30m': '30m', '1h': '1H', '2h': '2H', '4h': '4H', '12h': '12H', '1d': '1D' };
const HIST = 5000;
const KIND_LABEL = { reaction: 'Reacción', bounce: 'Rebote', sweep: 'Barrida y recuperación', breakout: 'Ruptura', continuation: 'Ruptura y continuación' };
const OUT_LABEL = { tp2: 'Llegó a TP2', stopAfter: 'Tocó TP1 y luego el stop', stopBefore: 'Stop antes de TP1' };
const TXT_PX = { tiny: 9, small: 11, normal: 13, large: 16 };
const STORE_OPTS = 'skc-bc-ajustes-v1', STORE_STATE = 'skc-bc-estado-v1', STORE_LAB = 'skc-bc-lab-v1';

/* ------------------------------------------------ ajustes ------------------------------------------------ */
// Mismos valores por defecto que la captura de Juan (motor.js DEFAULTS). Cada campo: [clave, tipo, etiqueta, ayuda, extra]
const FORM = [
  ['1', 'Zonas', [
    ['minWicks', 'int', 'Mechas mínimas al mismo nivel', 'Cuántas mechas tienen que tocar el mismo precio para que exista una zona.', { min: 2, max: 10 }],
    ['lookback', 'int', 'Velas hacia atrás', 'En cuántas velas recientes se buscan esas mechas.', { min: 10, max: 500 }],
    ['tol', 'num', 'Tolerancia del nivel (× ATR)', 'Qué tan juntas tienen que estar las puntas de las mechas para contar como el mismo nivel.', { min: 0.01, max: 3, step: 0.05 }],
    ['minWickPct', 'num', 'Tamaño mínimo de la mecha (% de la vela)', 'Una mecha cuenta si mide al menos este porcentaje del rango de su vela.', { min: 0, max: 100, step: 1 }],
    ['moveAway', 'num', 'Separación entre toques (× ATR)', 'Cuánto tiene que alejarse el precio entre un toque y el siguiente para que cuenten por separado.', { min: 0, max: 5, step: 0.05 }],
    ['atrLen', 'int', 'Periodo del ATR', 'El ATR mide cuánto se mueve el precio por vela. Casi todo se mide en ATR.', { min: 1, max: 200 }],
    ['confirmBars', 'int', 'Velas máximas para confirmar la salida', 'Después del último toque, cuántas velas hay para que salga la vela que confirma la zona.', { min: 1, max: 100 }],
    ['depBody', 'num', 'Cuerpo mínimo de la vela de salida (× ATR)', '', { min: 0, max: 5, step: 0.05 }],
    ['depMax', 'num', 'Distancia máxima de la salida (× ATR)', 'Si la vela de salida cierra más lejos que esto de la zona, la zona no vale (llegó tarde).', { min: 0.1, max: 10, step: 0.1 }],
    ['demand', 'chk2', 'Zonas de demanda', '', { pair: ['supply', 'Zonas de oferta'] }],
  ]],
  ['2', 'Señales', [
    ['sigReaction', 'chk', 'Reacción: zona recién confirmada'],
    ['sigBounce', 'chk', 'Rebote: vuelve a la zona y la rechaza'],
    ['sigSweep', 'chk', 'Barrida y recuperación'],
    ['sigBreakout', 'chk', 'Ruptura'],
    ['sigFlip', 'chk', 'Ruptura y continuación (la zona cambia de papel)'],
    ['sweepBars', 'int', 'Velas para recuperar tras una barrida', '', { min: 0, max: 50 }],
    ['brkPush', 'num', 'Empuje de la ruptura más allá de la zona (× ATR)', '', { min: 0, max: 5, step: 0.05 }],
    ['brkBody', 'num', 'Cuerpo mínimo de la vela de ruptura (%)', '', { min: 0, max: 100, step: 1 }],
    ['maxSigPerZone', 'int', 'Máx. señales de rebote o continuación por zona', '', { min: 1, max: 50 }],
    ['minBarsBetween', 'int', 'Velas mínimas entre señales (por zona)', '', { min: 0, max: 100 }],
    ['trendOn', 'chknum', 'Filtro de tendencia: EMA', 'Encendido: solo compras con el precio sobre la EMA y solo ventas debajo.', { num: 'trendLen', min: 2, max: 500 }],
  ]],
  ['3', 'Stop y objetivos', [
    ['showLines', 'chk', 'Mostrar líneas de entrada, stop y objetivos'],
    ['stopBuf', 'num', 'Margen del stop (× ATR)', 'Cuánto más allá de la zona va el stop.', { min: 0, max: 3, step: 0.05 }],
    ['maxStop', 'num', 'Saltar la señal si el stop es mayor a (× ATR, 0 = no)', '', { min: 0, max: 20, step: 0.5 }],
    ['tp1R', 'num', 'TP1 (múltiplo de R)', 'R = distancia de la entrada al stop. TP1 = 1 quiere decir ganar lo mismo que arriesgas.', { min: 0.1, max: 20, step: 0.1 }],
    ['tp2R', 'num', 'TP2 (múltiplo de R)', 'TP2 = 2 quiere decir ganar el doble de lo que arriesgas.', { min: 0.1, max: 20, step: 0.1 }],
    ['beAfterTp1', 'chk', 'Mover el stop a la entrada después de TP1'],
    ['markTp1', 'chk', 'Marcar en el gráfico cuando se toca TP1'],
  ]],
  ['4', 'Estilo', [
    ['sigSize', 'sel', 'Tamaño del texto de las señales', '', { opts: [['tiny', 'Diminuto'], ['small', 'Pequeño'], ['normal', 'Normal'], ['large', 'Grande']] }],
    ['zoneSize', 'sel', 'Tamaño del texto de las zonas', '', { opts: [['tiny', 'Diminuto'], ['small', 'Pequeño'], ['normal', 'Normal'], ['large', 'Grande']] }],
    ['maxZones', 'int', 'Máx. zonas por lado', '', { min: 1, max: 50 }],
    ['expiry', 'int', 'Vencimiento de las zonas (velas, 0 = nunca)', '', { min: 0, max: 5000 }],
    ['keepFinished', 'chk', 'Conservar las zonas terminadas (en gris)'],
    ['colors', 'colors', 'Colores', '', { list: [['cBuy', 'Compra / soporte'], ['cSell', 'Venta / resistencia'], ['cDone', 'Terminada'], ['cEntry', 'Línea de entrada'], ['cPanel', 'Acento del panel']] }],
    ['zoneTransp', 'int', 'Transparencia de las zonas', '0 = color sólido, 100 = invisible.', { min: 0, max: 100 }],
    ['statsPanel', 'chksel', 'Panel de resultados', '', { sel: 'statsPos', opts: [['tr', 'Arriba a la derecha'], ['tl', 'Arriba a la izquierda'], ['br', 'Abajo a la derecha'], ['bl', 'Abajo a la izquierda']] }],
  ]],
];

let opts = loadOpts();
function loadOpts(){
  let saved = {};
  try { saved = JSON.parse(localStorage.getItem(STORE_OPTS) || '{}') || {}; } catch(e){}
  const o = Object.assign({}, M.DEFAULTS);
  Object.keys(o).forEach(k => { if(saved[k] !== undefined && typeof saved[k] === typeof o[k]) o[k] = saved[k]; });
  return o;
}
function saveOpts(){ try { localStorage.setItem(STORE_OPTS, JSON.stringify(opts)); } catch(e){} }

let state = { asset: 'btc', tf: '2h', tab: 'grafico', exit: 'tp1', labSel: null };
try { Object.assign(state, JSON.parse(localStorage.getItem(STORE_STATE) || '{}')); } catch(e){}
if(!ASSETS[state.asset]) state.asset = 'btc';
if(!TFS.includes(state.tf)) state.tf = '2h';
if(!['tp1', 'half', 'tp2'].includes(state.exit)) state.exit = 'tp1';
const saveState = () => { try { localStorage.setItem(STORE_STATE, JSON.stringify(state)); } catch(e){} };

/* ------------------------------------------------ utilidades ------------------------------------------------ */
const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
function decimalsFor(p){ return p >= 1000 ? 2 : p >= 10 ? 2 : p >= 1 ? 3 : 5; }
let priceDec = 2;
const fmtP = v => v == null || !isFinite(v) ? '–' : v.toLocaleString('es', { minimumFractionDigits: priceDec, maximumFractionDigits: priceDec });
const pct = v => v == null ? '–' : (v * 100).toLocaleString('es', { minimumFractionDigits: 1, maximumFractionDigits: 1 }) + ' %';
const fmtR = v => v == null ? '–' : (v > 0 ? '+' : v < 0 ? '−' : '') + Math.abs(v).toLocaleString('es', { minimumFractionDigits: 2, maximumFractionDigits: 2 }) + ' R';
const fmtInt = v => Number(v).toLocaleString('es');
const pad = n => String(n).padStart(2, '0');
const fmtDate = t => { const d = new Date(t * 1000); return d.toLocaleDateString('es', { day: '2-digit', month: 'short', year: 'numeric' }); };
const fmtDateTime = t => { const d = new Date(t * 1000); return d.toLocaleDateString('es', { day: '2-digit', month: 'short' }) + ' ' + pad(d.getHours()) + ':' + pad(d.getMinutes()); };
function rgba(hex, a){
  const m = /^#?([0-9a-f]{6})$/i.exec(hex || ''); if(!m) return hex;
  const n = parseInt(m[1], 16); return 'rgba(' + (n >> 16 & 255) + ',' + (n >> 8 & 255) + ',' + (n & 255) + ',' + a + ')';
}
const baseline = r => 1 / (1 + r); // probabilidad de tocar +r antes que -1 sin ninguna ventaja (paseo al azar)

/* ------------------------------------------------ datos ------------------------------------------------ */
const barCache = new Map(); // asset|tf -> { bars, src, at }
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
    try {
      const bars = await fetchHistory(id, tf);
      const r = { bars, src: id, at: Date.now() };
      barCache.set(key, r);
      return r;
    } catch(e){ lastErr = e; console.warn('[Barreras de Coral] ' + id + ' ' + tf + ' no disponible', e); }
  }
  throw lastErr || new Error('sin datos');
}
const tfMs = tf => D.TF_MS[tf] || 36e5;
const now = () => (D.serverNow ? D.serverNow() : Date.now());
// cuantas velas de "bars" ya cerraron (la ultima puede estar en curso)
const closedCount = (bars, tf) => bars.length && bars[bars.length - 1].time * 1000 + tfMs(tf) > now() ? bars.length - 1 : bars.length;

/* ------------------------------------------------ grafico ------------------------------------------------ */
const CANDLE_UP = '#b7d8e7', CANDLE_DN = '#3e5e8d', CHART_BG = '#101418';
const chartEl = $('#bcChart');
const chart = LW.createChart(chartEl, {
  autoSize: true,
  layout: { background: { type: 'solid', color: CHART_BG }, textColor: '#9aa4bd', fontFamily: "'Space Grotesk', sans-serif", attributionLogo: true },
  grid: { vertLines: { color: '#1b2027' }, horzLines: { color: '#1b2027' } },
  rightPriceScale: { borderColor: '#262d3a', scaleMargins: { top: 0.08, bottom: 0.08 } },
  timeScale: { borderColor: '#262d3a', rightOffset: 10, barSpacing: 8, timeVisible: true, secondsVisible: false,
    tickMarkFormatter: (t, type) => {
      const d = new Date(t * 1000);
      if(type === 0) return String(d.getFullYear());
      if(type === 1) return d.toLocaleDateString('es', { month: 'short' });
      if(type === 2) return d.getDate() + ' ' + d.toLocaleDateString('es', { month: 'short' });
      return pad(d.getHours()) + ':' + pad(d.getMinutes());
    } },
  localization: { locale: 'es', priceFormatter: p => fmtP(p), timeFormatter: t => fmtDateTime(t) },
  crosshair: { mode: LW.CrosshairMode.Normal, vertLine: { color: '#5d6b8a', labelBackgroundColor: '#2a3550' }, horzLine: { color: '#5d6b8a', labelBackgroundColor: '#2a3550' } },
  kineticScroll: { touch: true, mouse: false },
});
const series = chart.addSeries(LW.CandlestickSeries, { upColor: CANDLE_UP, downColor: CANDLE_DN, borderUpColor: CANDLE_UP, borderDownColor: CANDLE_DN,
  wickUpColor: CANDLE_UP, wickDownColor: CANDLE_DN, priceLineVisible: true, lastValueVisible: true });

let bars = [], result = null, current = null, unsub = null, loadToken = 0;

/* Capa de dibujo (primitiva de la serie): zonas, lineas de cada operacion, textos de senal y "TP1 ✓". Se dibuja en
   el mismo cuadro que las velas, asi se mueve junto con el grafico sin desfases. */
const layer = (() => {
  let api = null;
  const ts = () => chart.timeScale();
  const xOf = i => ts().logicalToCoordinate(Math.round(i)); // entero: con fraccion Lightweight Charts devuelve 0
  const yOf = p => series.priceToCoordinate(p);
  const renderer = { draw(target){
    if(!result || !bars.length) return;
    target.useMediaCoordinateSpace(({ context: c, mediaSize }) => {
      const o = result.opts, W = mediaSize.width, last = bars.length - 1;
      const range = ts().getVisibleLogicalRange(); if(!range) return;
      const lo = Math.floor(range.from) - 2, hi = Math.ceil(range.to) + 2;
      const sp = ts().options().barSpacing || 8;
      const fill = 1 - Math.max(0, Math.min(100, o.zoneTransp)) / 100;
      const zfs = TXT_PX[o.zoneSize] || 9, sfs = TXT_PX[o.sigSize] || 11;
      c.save();
      c.lineJoin = 'round';
      /* zonas */
      result.zones.forEach(z => {
        const done = z.state === 'finished';
        if(done && !o.keepFinished) return;
        const a = z.startAt, b = done ? z.endAt : last + 2;
        if(b < lo || a > hi) return;
        const x1 = xOf(a), x2 = done ? xOf(b) : Math.min(W, xOf(last) + sp * 2);
        const y1 = yOf(z.top), y2 = yOf(z.bot);
        if(x1 == null || x2 == null || y1 == null || y2 == null) return;
        const col = done ? o.cDone : z.role > 0 ? o.cBuy : o.cSell;
        const xa = Math.max(-2, x1), xb = Math.min(W + 2, x2), h = Math.max(1, y2 - y1);
        if(xb <= xa) return;
        c.fillStyle = rgba(col, fill * (done ? 0.6 : 1));
        c.fillRect(xa, y1, xb - xa, h);
        c.strokeStyle = rgba(col, done ? 0.55 : 0.85); c.lineWidth = 1;
        c.setLineDash(z.flipped ? [4, 3] : []);
        c.strokeRect(Math.round(xa) + 0.5, Math.round(y1) + 0.5, Math.round(xb - xa), Math.round(h));
        c.setLineDash([]);
        if(xb - xa > 60){
          const name = (z.type === 'demand' ? 'Demanda ' : 'Oferta ') + z.count + 'x' + (z.flipped ? (z.role > 0 ? ' → soporte' : ' → resistencia') : '');
          c.font = '500 ' + zfs + 'px "Space Grotesk", system-ui, sans-serif';
          c.fillStyle = rgba(col, done ? 0.7 : 0.95); c.textAlign = 'right'; c.textBaseline = 'middle';
          c.fillText(name, xb - 5, y1 + h / 2);
        }
      });
      /* operaciones: lineas de entrada, stop, TP1 y TP2 desde la senal hasta que termina */
      if(o.showLines){
        result.trades.forEach(t => {
          const a = t.i, b = t.endAt != null ? t.endAt : last;
          if(b < lo || a > hi) return;
          const x1 = xOf(a), x2 = xOf(Math.max(b, a + 3));
          if(x1 == null || x2 == null) return;
          const seg = (p, col, w, dash) => { const y = yOf(p); if(y == null) return; c.strokeStyle = col; c.lineWidth = w; c.setLineDash(dash || []); c.beginPath(); c.moveTo(x1, Math.round(y) + 0.5); c.lineTo(x2, Math.round(y) + 0.5); c.stroke(); };
          seg(t.entry, rgba(o.cEntry, 0.85), 1);
          seg(t.stop, rgba(o.cSell, 0.9), 1);
          if(o.beAfterTp1 && t.tp1At != null && t.curStop !== t.stop) seg(t.curStop, rgba(o.cSell, 0.6), 1, [3, 3]);
          seg(t.tp1, rgba(o.cBuy, 0.75), 1);
          seg(t.tp2, rgba(o.cBuy, 0.9), 1);
          c.setLineDash([]);
        });
      }
      /* textos de senal y TP1 ✓ */
      c.textAlign = 'center';
      result.signals.forEach(s => {
        if(s.i < lo || s.i > hi) return;
        const x = xOf(s.i), bar = bars[s.i]; if(x == null || !bar) return;
        const col = s.dir > 0 ? o.cBuy : o.cSell;
        c.font = '700 ' + sfs + 'px "Space Grotesk", system-ui, sans-serif'; c.fillStyle = col;
        if(s.dir > 0){ const y = yOf(bar.low); if(y == null) return; c.textBaseline = 'top'; c.fillText('COMPRA', x, y + 6); }
        else { const y = yOf(bar.high); if(y == null) return; c.textBaseline = 'bottom'; c.fillText('VENTA', x, y - 6); }
        const t = s.trade;
        if(o.markTp1 && t && t.tp1At != null && t.tp1At >= lo && t.tp1At <= hi){
          const xt = xOf(t.tp1At), yt = yOf(t.tp1);
          if(xt != null && yt != null){
            c.font = '600 ' + Math.max(8, sfs - 2) + 'px "Space Grotesk", system-ui, sans-serif'; c.fillStyle = rgba(col, 0.9);
            c.textBaseline = s.dir > 0 ? 'bottom' : 'top'; c.fillText('TP1 ✓', xt, s.dir > 0 ? yt - 3 : yt + 3);
          }
        }
      });
      c.restore();
    });
  } };
  const view = { renderer: () => renderer, zOrder: () => 'top' };
  const prim = { attached(p){ api = p; }, detached(){ api = null; }, paneViews(){ return [view]; }, updateAllViews(){} };
  series.attachPrimitive(prim);
  return { refresh(){ if(api && api.requestUpdate) api.requestUpdate(); } };
})();

/* ------------------------------------------------ calculo + panel ------------------------------------------------ */
function compute(){
  if(!bars.length){ result = null; layer.refresh(); renderStats(); return; }
  const n = closedCount(bars, state.tf);
  result = M.run(bars.slice(0, n), opts);
  layer.refresh();
  renderStats();
  renderFoot();
}
function renderStats(){
  const el = $('#bcStats');
  if(!result || !opts.statsPanel){ el.hidden = true; return; }
  const s = result.stats, a = ASSETS[state.asset];
  el.hidden = false; el.dataset.pos = opts.statsPos;
  el.style.setProperty('--bc-panel', opts.cPanel);
  el.style.setProperty('--bc-buy', opts.cBuy); el.style.setProperty('--bc-sell', opts.cSell);
  const b1 = baseline(opts.tp1R), b2 = baseline(opts.tp2R);
  el.innerHTML = '<div class="bc-stats-head"><b>Barreras de Coral</b><span>' + esc(a.short) + ' · ' + TF_LABEL[state.tf] + '</span></div>' +
    '<table><tbody>' +
    '<tr class="bc-cnt"><th>TP1 alcanzado</th><td class="is-buy">' + fmtInt(s.tp1) + '</td></tr>' +
    '<tr class="bc-cnt"><th>TP2 alcanzado</th><td class="is-buy">' + fmtInt(s.tp2) + '</td></tr>' +
    '<tr class="bc-cnt"><th>Stop antes de TP1</th><td class="is-sell">' + fmtInt(s.stopBefore) + '</td></tr>' +
    '<tr class="bc-cnt"><th>Stop después de TP1</th><td class="is-dim">' + fmtInt(s.stopAfter) + '</td></tr>' +
    '<tr class="bc-sep"><th>Acierto TP1</th><td>' + pct(s.tp1Rate) + '</td></tr>' +
    '<tr><th>Acierto TP2</th><td>' + pct(s.tp2Rate) + '</td></tr>' +
    '<tr class="bc-base"><th>Al azar</th><td>' + pct(b1) + ' · ' + pct(b2) + '</td></tr>' +
    '</tbody></table>';
}
function renderFoot(){
  const el = $('#bcFoot'); if(!current){ el.textContent = ''; return; }
  const ex = current.src.split(':')[0];
  const parts = [];
  parts.push('<span class="bc-src">Datos: <b>' + esc(SOURCE_NAME[ex] || ex) + '</b>' + (SOURCE_NOTE[ex] ? ' · ' + esc(SOURCE_NOTE[ex]) : '') + '</span>');
  if(bars.length) parts.push('<span>' + fmtInt(bars.length) + ' velas · desde ' + esc(fmtDate(bars[0].time)) + '</span>');
  if(result){
    const e = M.expectancy(result.trades, opts);
    parts.push('<span>' + fmtInt(result.zones.length) + ' zonas · ' + fmtInt(result.signals.length) + ' señales · ' + (e.n ? 'resultado medio ' + '<b class="' + (e.tp1 > 0 ? 'is-buy' : 'is-sell') + '">' + fmtR(e.tp1) + '</b> cerrando en TP1' : 'sin operaciones cerradas') + '</span>');
  }
  parts.push('<span class="bc-dim">Señales solo con velas cerradas: no se repintan.</span>');
  el.innerHTML = parts.join('');
}
function setStatus(txt, kind){
  const el = $('#bcStatus');
  if(!txt){ el.hidden = true; return; }
  el.hidden = false; el.textContent = txt; el.dataset.kind = kind || '';
}
function renderQuote(){
  const el = $('#bcQuote'); if(!bars.length){ el.textContent = ''; return; }
  const b = bars[bars.length - 1], prev = bars.length > 1 ? bars[bars.length - 2].close : b.open;
  const ch = prev ? (b.close - prev) / prev : 0;
  el.innerHTML = '<b>' + fmtP(b.close) + '</b><span class="' + (ch >= 0 ? 'is-buy' : 'is-sell') + '">' + (ch >= 0 ? '+' : '−') + Math.abs(ch * 100).toLocaleString('es', { minimumFractionDigits: 2, maximumFractionDigits: 2 }) + ' %</span>';
}

/* ------------------------------------------------ carga del grafico ------------------------------------------------ */
async function loadChart(){
  const token = ++loadToken;
  if(unsub){ try { unsub(); } catch(e){} unsub = null; }
  bars = []; result = null; current = null; series.setData([]); layer.refresh(); renderStats(); renderFoot(); renderQuote();
  setStatus('Cargando ' + ASSETS[state.asset].name + ' ' + TF_LABEL[state.tf] + '…');
  let r;
  try { r = await loadBars(state.asset, state.tf, true); }
  catch(e){ if(token === loadToken) setStatus('No se pudieron cargar las velas. Revisa tu conexión y vuelve a intentarlo.', 'err'); return; }
  if(token !== loadToken) return;
  current = r; bars = r.bars.slice();
  priceDec = decimalsFor(bars[bars.length - 1].close);
  series.applyOptions({ priceFormat: { type: 'price', precision: priceDec, minMove: Math.pow(10, -priceDec) } });
  series.setData(bars);
  const show = chartEl.clientWidth < 600 ? 60 : chartEl.clientWidth < 1000 ? 100 : 140;
  chart.timeScale().setVisibleLogicalRange({ from: Math.max(0, bars.length - show), to: bars.length + 6 });
  setStatus('');
  compute(); renderQuote();
  // vela en vivo: se actualiza la vela; al cerrar una, se recalcula (solo con velas cerradas)
  const ps = D.parseSymbolId(r.src);
  try {
    unsub = ps.adapter.subscribeBars(ps.sym, state.tf, bars[bars.length - 1], nb => {
      if(token !== loadToken || !nb || !bars.length) return;
      const lastB = bars[bars.length - 1];
      const b = { time: nb.time, open: +nb.open, high: +nb.high, low: +nb.low, close: +nb.close, volume: +nb.volume || 0 };
      if(b.time < lastB.time) return;
      const before = closedCount(bars, state.tf);
      if(b.time === lastB.time) bars[bars.length - 1] = b; else bars.push(b);
      series.update(b);
      renderQuote();
      if(closedCount(bars, state.tf) !== before) compute();
    });
  } catch(e){ console.warn('[Barreras de Coral] sin tiempo real', e); }
}
// cuando la vela en curso termina por reloj (sin mensaje nuevo todavia) se recalcula igual
setInterval(() => { if(result && bars.length && closedCount(bars, state.tf) !== (result.atr ? result.atr.length : 0)) compute(); }, 5000);

/* ------------------------------------------------ tooltip de la senal ------------------------------------------------ */
chart.subscribeCrosshairMove(p => {
  const tip = $('#bcTip');
  if(!result || !p || p.logical == null || !p.point){ tip.hidden = true; return; }
  const i = Math.round(p.logical);
  const s = result.signals.find(x => x.i === i);
  if(!s){ tip.hidden = true; return; }
  const t = s.trade, o = result.opts;
  const res = t.outcome ? OUT_LABEL[t.outcome] : t.tp1At != null ? 'Abierta (ya tocó TP1)' : 'Abierta';
  tip.innerHTML = '<div class="bc-tip-h ' + (s.dir > 0 ? 'is-buy' : 'is-sell') + '">' + (s.dir > 0 ? 'Compra' : 'Venta') + ' · ' + esc(KIND_LABEL[s.kind]) + '</div>' +
    '<div>' + esc(fmtDateTime(s.time)) + '</div>' +
    '<div>Entrada <b>' + fmtP(s.entry) + '</b></div>' +
    '<div>Stop <b>' + fmtP(s.stop) + '</b> · TP1 <b>' + fmtP(s.tp1) + '</b> · TP2 <b>' + fmtP(s.tp2) + '</b></div>' +
    '<div class="bc-tip-r">Resultado: <b>' + esc(res) + '</b></div>' +
    (o.beAfterTp1 ? '<div class="bc-dim">Stop a la entrada tras TP1</div>' : '');
  tip.hidden = false;
  const W = chartEl.clientWidth, x = p.point.x;
  tip.style.left = Math.min(Math.max(8, x + 14), W - tip.offsetWidth - 70) + 'px';
  tip.style.top = Math.max(8, Math.min(p.point.y + 14, chartEl.clientHeight - tip.offsetHeight - 30)) + 'px';
});

/* ------------------------------------------------ barra: activos y temporalidades ------------------------------------------------ */
function renderBar(){
  $('#bcAssets').innerHTML = Object.keys(ASSETS).map(k => '<button type="button" role="radio" aria-checked="' + (k === state.asset) + '" data-asset="' + k + '"><i style="background:' + ASSETS[k].dot + '"></i>' + esc(ASSETS[k].name) + '</button>').join('');
  $('#bcTfs').innerHTML = TFS.map(tf => '<button type="button" role="radio" aria-checked="' + (tf === state.tf) + '" data-tf="' + tf + '">' + TF_LABEL[tf] + '</button>').join('');
}
$('#bcAssets').addEventListener('click', e => { const b = e.target.closest('[data-asset]'); if(!b || b.dataset.asset === state.asset) return; state.asset = b.dataset.asset; saveState(); renderBar(); loadChart(); });
$('#bcTfs').addEventListener('click', e => { const b = e.target.closest('[data-tf]'); if(!b || b.dataset.tf === state.tf) return; state.tf = b.dataset.tf; saveState(); renderBar(); loadChart(); });

/* ------------------------------------------------ pestañas ------------------------------------------------ */
function setTab(tab){
  state.tab = tab; saveState();
  document.querySelectorAll('.bc-tab').forEach(b => b.setAttribute('aria-selected', String(b.dataset.tab === tab)));
  $('#bcChartView').hidden = tab !== 'grafico';
  $('#bcLabView').hidden = tab !== 'lab';
  document.body.dataset.tab = tab;
  if(tab === 'lab') renderLab();
}
document.querySelectorAll('.bc-tab').forEach(b => b.addEventListener('click', () => setTab(b.dataset.tab)));

/* ------------------------------------------------ formulario de ajustes ------------------------------------------------ */
function fieldHtml(f){
  const [k, type, label, help, x] = f;
  const info = help ? '<span class="bc-info" tabindex="0" data-help="' + esc(help) + '" aria-label="' + esc(help) + '">i</span>' : '';
  const num = (key, e) => '<input type="number" inputmode="decimal" name="' + key + '" value="' + opts[key] + '"' + (e.min != null ? ' min="' + e.min + '"' : '') + (e.max != null ? ' max="' + e.max + '"' : '') + ' step="' + (e.step || 1) + '">';
  const chk = (key, lab) => '<label class="bc-chk"><input type="checkbox" name="' + key + '"' + (opts[key] ? ' checked' : '') + '><span>' + esc(lab) + '</span></label>';
  const sel = (key, list) => '<select name="' + key + '">' + list.map(([v, l]) => '<option value="' + v + '"' + (opts[key] === v ? ' selected' : '') + '>' + esc(l) + '</option>').join('') + '</select>';
  if(type === 'int' || type === 'num') return '<div class="bc-row"><label>' + esc(label) + info + '</label>' + num(k, x || {}) + '</div>';
  if(type === 'chk') return '<div class="bc-row bc-row-chk">' + chk(k, label) + info + '</div>';
  if(type === 'chk2') return '<div class="bc-row bc-row-chk bc-two">' + chk(k, label) + chk(x.pair[0], x.pair[1]) + '</div>';
  if(type === 'chknum') return '<div class="bc-row">' + chk(k, label) + info + num(x.num, x) + '</div>';
  if(type === 'chksel') return '<div class="bc-row">' + chk(k, label) + sel(x.sel, x.opts) + '</div>';
  if(type === 'sel') return '<div class="bc-row"><label>' + esc(label) + '</label>' + sel(k, x.opts) + '</div>';
  if(type === 'colors') return '<div class="bc-colors">' + x.list.map(([ck, cl]) => '<label class="bc-color"><span>' + esc(cl) + '</span><input type="color" name="' + ck + '" value="' + esc(opts[ck]) + '"></label>').join('') + '</div>';
  return '';
}
function renderForm(){
  $('#bcForm').innerHTML = FORM.map(([n, title, fields]) => '<fieldset><legend><span>' + n + '</span>' + esc(title) + '</legend>' + fields.map(fieldHtml).join('') + '</fieldset>').join('');
}
let formTimer = 0;
function readForm(e){
  const el = e.target; if(!el || !el.name || !(el.name in opts)) return;
  const k = el.name, d = M.DEFAULTS[k];
  if(typeof d === 'boolean') opts[k] = el.checked;
  else if(typeof d === 'number'){
    let v = parseFloat(String(el.value).replace(',', '.'));
    if(!isFinite(v)) return;
    if(el.min !== '' && v < +el.min) v = +el.min;
    if(el.max !== '' && v > +el.max) v = +el.max;
    opts[k] = v;
  } else opts[k] = el.value;
  saveOpts();
  clearTimeout(formTimer);
  formTimer = setTimeout(() => { compute(); labDirty(); }, 120);
}
$('#bcForm').addEventListener('input', readForm);
$('#bcForm').addEventListener('change', readForm);
$('#bcForm').addEventListener('submit', e => e.preventDefault());
function openSettings(open){
  $('#bcSettings').hidden = !open; $('#bcScrim').hidden = !open;
  $('#bcSettingsBtn').setAttribute('aria-expanded', String(open));
  document.body.classList.toggle('bc-drawer-open', open);
}
$('#bcSettingsBtn').addEventListener('click', () => openSettings($('#bcSettings').hidden));
$('#bcSettingsClose').addEventListener('click', () => openSettings(false));
$('#bcSettingsOk').addEventListener('click', () => openSettings(false));
$('#bcScrim').addEventListener('click', () => openSettings(false));
document.addEventListener('keydown', e => { if(e.key === 'Escape' && !$('#bcSettings').hidden) openSettings(false); });
$('#bcReset').addEventListener('click', () => { opts = Object.assign({}, M.DEFAULTS); saveOpts(); renderForm(); compute(); labDirty(); });

/* ------------------------------------------------ Laboratorio ------------------------------------------------ */
let lab = null;     // { at, sig (firma de ajustes), cells: { 'btc|2h': {...} } }
let labRunning = false;
try { const l = JSON.parse(localStorage.getItem(STORE_LAB) || 'null'); if(l && l.cells) lab = l; } catch(e){}
const optsSig = () => JSON.stringify(Object.keys(M.DEFAULTS).filter(k => !/^c[A-Z]|Size$|^zoneTransp$|^stats|^showLines$|^markTp1$|^keepFinished$/.test(k)).map(k => opts[k]));
function cellOf(asset, tf, r, src){
  const t = r.trades, st = M.statsOf(t), e = M.expectancy(t, opts);
  const byKind = {}, byDir = {};
  M.KINDS.forEach(k => { const f = x => x.sig.kind === k; const s = M.statsOf(t, f); if(s.signals) byKind[k] = { st: s, e: M.expectancy(t, opts, f) }; });
  [1, -1].forEach(d => { const f = x => x.dir === d; byDir[d] = { st: M.statsOf(t, f), e: M.expectancy(t, opts, f) }; });
  return { asset, tf, src, bars: r.n, from: r.from, to: r.to, zones: r.zones, st, e, byKind, byDir };
}
function labDirty(){
  if(!lab) return;
  // con las velas ya en memoria se recalcula al instante; si faltan, se avisa que hay que volver a probar
  const keys = Object.keys(lab.cells);
  if(keys.every(k => barCache.has(k))){ runLabFromCache(); return; }
  lab.stale = true; renderLab();
}
function runOn(key){
  const c = barCache.get(key), n = closedCount(c.bars, key.split('|')[1]);
  const bs = c.bars.slice(0, n), r = M.run(bs, opts);
  return { trades: r.trades, zones: r.zones.length, n: bs.length, from: bs[0].time, to: bs[bs.length - 1].time };
}
function runLabFromCache(){
  const cells = {};
  Object.keys(lab.cells).forEach(k => { const [a, tf] = k.split('|'); cells[k] = cellOf(a, tf, runOn(k), barCache.get(k).src); });
  lab = { at: lab.at, sig: optsSig(), cells };
  saveLab(); renderLab();
}
function saveLab(){ try { localStorage.setItem(STORE_LAB, JSON.stringify(lab)); } catch(e){} }
async function runLab(){
  if(labRunning) return;
  labRunning = true;
  const btn = $('#bcLabRun'); btn.disabled = true; btn.textContent = 'Probando…';
  const prog = $('#bcLabProgress'); prog.hidden = false;
  const jobs = []; Object.keys(ASSETS).forEach(a => TFS.forEach(tf => jobs.push([a, tf])));
  const cells = {}; let done = 0, fails = 0;
  const step = (msg) => { $('#bcLabBar').style.width = Math.round(done / jobs.length * 100) + '%'; $('#bcLabMsg').textContent = msg; };
  for(const [a, tf] of jobs){
    step('Cargando ' + ASSETS[a].name + ' ' + TF_LABEL[tf] + '… (' + (done + 1) + ' de ' + jobs.length + ')');
    try {
      await loadBars(a, tf, false);
      const key = a + '|' + tf;
      cells[key] = cellOf(a, tf, runOn(key), barCache.get(key).src);
    } catch(e){ fails++; }
    done++;
    lab = { at: Date.now(), sig: optsSig(), cells, partial: done < jobs.length };
    renderLab();
    await new Promise(r => setTimeout(r, 30));
  }
  step(fails ? 'Listo. ' + fails + ' combinaciones no se pudieron cargar.' : 'Listo.');
  lab.partial = false; saveLab(); renderLab();
  btn.disabled = false; btn.textContent = 'Volver a probar';
  labRunning = false;
  setTimeout(() => { if(!labRunning) prog.hidden = true; }, 2500);
}
$('#bcLabRun').addEventListener('click', runLab);
$('#bcExitMode').value = state.exit;
$('#bcExitMode').addEventListener('change', e => { state.exit = e.target.value; saveState(); renderLab(); });
const MIN_N = 100; // con menos operaciones el resultado puede ser suerte (error tipico ~0,1-0,2 R)
const scoreOf = c => c && c.e ? c.e[state.exit] : null;
function heat(v){
  if(v == null) return 'transparent';
  const k = Math.max(-1, Math.min(1, v / 0.25));
  return k >= 0 ? 'rgba(0,229,160,' + (0.08 + k * 0.32).toFixed(3) + ')' : 'rgba(255,46,99,' + (0.08 - k * 0.32).toFixed(3) + ')';
}
function renderLab(){
  const grid = $('#bcLabGrid'), best = $('#bcLabBest'), det = $('#bcLabDetail');
  if(!lab || !lab.cells || !Object.keys(lab.cells).length){
    grid.innerHTML = '<tbody><tr><td class="bc-lab-empty">Toca <b>Probar todo</b> para medir el indicador en Bitcoin, Ethereum y oro, en todas las temporalidades (' + TFS.map(t => TF_LABEL[t]).join(', ') + ').</td></tr></tbody>';
    best.hidden = true; det.hidden = true; return;
  }
  $('#bcLabRun').textContent = labRunning ? 'Probando…' : 'Volver a probar';
  const stale = lab.stale || lab.sig !== optsSig();
  const b1 = baseline(opts.tp1R), b2 = baseline(opts.tp2R);
  // la mejor: mayor resultado medio con al menos MIN_N operaciones cerradas
  let top = null;
  Object.values(lab.cells).forEach(c => { const v = scoreOf(c); if(v != null && c.e.n >= MIN_N && (!top || v > scoreOf(top))) top = c; });
  const modeTxt = { tp1: 'cerrando todo en TP1', half: 'mitad en TP1 y mitad en TP2', tp2: 'cerrando todo en TP2' }[state.exit];
  if(top){
    best.hidden = false;
    const v = scoreOf(top);
    best.className = 'bc-lab-best ' + (v > 0 ? 'is-good' : 'is-bad');
    best.innerHTML = (v > 0 ? '🏆 Mejor combinación: ' : '⚠️ Ninguna combinación da ganancia; la menos mala: ') + '<b>' + esc(ASSETS[top.asset].name) + ' ' + TF_LABEL[top.tf] + '</b> · ' +
      '<b class="' + (v > 0 ? 'is-buy' : 'is-sell') + '">' + fmtR(v) + '</b> por operación ' + modeTxt + ' (' + fmtInt(top.e.n) + ' operaciones, ' + fmtR(v * top.e.n).replace(' R', '') + ' R en total).' +
      (stale ? ' <span class="bc-dim">Cambiaste los ajustes: vuelve a probar para actualizar.</span>' : '');
  } else { best.hidden = !stale; best.className = 'bc-lab-best'; best.innerHTML = stale ? 'Cambiaste los ajustes: vuelve a probar para actualizar.' : ''; }
  let html = '<thead><tr><th></th>' + Object.keys(ASSETS).map(a => '<th><i style="background:' + ASSETS[a].dot + '"></i>' + esc(ASSETS[a].name) + '</th>').join('') + '</tr></thead><tbody>';
  TFS.forEach(tf => {
    html += '<tr><th>' + TF_LABEL[tf] + '</th>';
    Object.keys(ASSETS).forEach(a => {
      const key = a + '|' + tf, c = lab.cells[key];
      if(!c){ html += '<td class="bc-cell bc-cell-na">' + (lab.partial ? '…' : 'sin datos') + '</td>'; return; }
      const v = scoreOf(c), few = c.e.n < MIN_N, sel = state.labSel === key, isTop = top && top === c;
      html += '<td class="bc-cell' + (few ? ' is-few' : '') + (sel ? ' is-sel' : '') + (isTop ? ' is-top' : '') + '" data-cell="' + key + '" tabindex="0" style="--heat:' + heat(few ? null : v) + '">' +
        '<b class="' + (v > 0 ? 'is-buy' : v < 0 ? 'is-sell' : '') + '">' + fmtR(v) + '</b>' +
        '<span>TP1 ' + pct(c.st.tp1Rate) + ' · TP2 ' + pct(c.st.tp2Rate) + '</span>' +
        '<small>' + fmtInt(c.e.n) + ' op.' + (few ? ' · muestra chica' : '') + '</small></td>';
    });
    html += '</tr>';
  });
  html += '</tbody>';
  grid.innerHTML = html;
  grid.classList.toggle('is-stale', !!stale);
  const sel = state.labSel && lab.cells[state.labSel];
  if(!sel){ det.hidden = true; return; }
  det.hidden = false;
  const rowOf = (name, x) => '<tr><th>' + name + '</th><td>' + fmtInt(x.st.signals) + '</td><td>' + fmtInt(x.e.n) + '</td><td>' + pct(x.st.tp1Rate) + '</td><td>' + pct(x.st.tp2Rate) + '</td>' +
    ['tp1', 'half', 'tp2'].map(m => '<td class="' + (x.e[m] > 0 ? 'is-buy' : x.e[m] < 0 ? 'is-sell' : '') + (m === state.exit ? ' is-mode' : '') + '">' + fmtR(x.e[m]) + '</td>').join('') + '</tr>';
  const ex = sel.src.split(':')[0];
  det.innerHTML = '<div class="bc-det-head"><h3>' + esc(ASSETS[sel.asset].name) + ' ' + TF_LABEL[sel.tf] + '</h3>' +
    '<span class="bc-dim">' + fmtInt(sel.bars) + ' velas · ' + esc(fmtDate(sel.from)) + ' → ' + esc(fmtDate(sel.to)) + ' · ' + fmtInt(sel.zones) + ' zonas · datos de ' + esc(SOURCE_NAME[ex] || ex) + '</span>' +
    '<button type="button" class="bc-btn" data-goto="' + sel.asset + '|' + sel.tf + '">Ver en el gráfico →</button></div>' +
    '<div class="bc-det-table"><table><thead><tr><th>Tipo de señal</th><th>Señales</th><th>Cerradas</th><th>Acierto TP1</th><th>Acierto TP2</th><th>Todo TP1</th><th>Mitad y mitad</th><th>Todo TP2</th></tr></thead><tbody>' +
    rowOf('<b>Todas</b>', { st: sel.st, e: sel.e }) +
    M.KINDS.filter(k => sel.byKind[k]).map(k => rowOf(esc(KIND_LABEL[k]), sel.byKind[k])).join('') +
    rowOf('Solo compras', sel.byDir[1]) + rowOf('Solo ventas', sel.byDir[-1]) +
    '<tr class="bc-base"><th>Al azar</th><td></td><td></td><td>' + pct(b1) + '</td><td>' + pct(b2) + '</td><td>±0,00 R</td><td>±0,00 R</td><td>±0,00 R</td></tr>' +
    '</tbody></table></div>' +
    '<p class="bc-dim bc-det-note">Para apagar un tipo de señal que sale perdiendo: Ajustes → 2 Señales. El Laboratorio se recalcula solo.</p>';
}
$('#bcLabGrid').addEventListener('click', e => { const c = e.target.closest('[data-cell]'); if(!c) return; state.labSel = c.dataset.cell; saveState(); renderLab(); $('#bcLabDetail').scrollIntoView({ behavior: 'smooth', block: 'nearest' }); });
$('#bcLabGrid').addEventListener('keydown', e => { if(e.key !== 'Enter' && e.key !== ' ') return; const c = e.target.closest('[data-cell]'); if(!c) return; e.preventDefault(); c.click(); });
$('#bcLabDetail').addEventListener('click', e => {
  const b = e.target.closest('[data-goto]'); if(!b) return;
  const [a, tf] = b.dataset.goto.split('|');
  state.asset = a; state.tf = tf; saveState(); renderBar(); setTab('grafico'); loadChart();
});

/* ------------------------------------------------ inicio ------------------------------------------------ */
renderBar(); renderForm();
setTab(state.tab === 'lab' ? 'lab' : 'grafico');
loadChart();
window.BC = { get bars(){ return bars; }, get result(){ return result; }, get opts(){ return opts; }, get lab(){ return lab; }, runLab, loadChart, chart }; // para depurar
})();
