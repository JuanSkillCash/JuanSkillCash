/* Grafico Pro - ANALISIS Y COMPARACION (dic-2026). Se carga despues de app.js (usa window.GPApp).
   Todo se calcula en el navegador con las velas que ya muestra el grafico (nada inventado, nada de servidores):
   - Medir entre dos fechas: variacion, maximo / minimo, rango, maxima caida y subida, velas alcistas y bajistas,
     volatilidad, ATR, rango medio de vela, velas extremas, volumen y un resumen de tendencia. Cada cifra dice como
     se calcula (boton "?").
   - Comparar: hasta 4 activos encima del precio, rebasados al inicio de lo visible (como "Comparar" de TradingView):
     cada linea muestra cuanto subio o bajo ese activo, en %, desde la primera vela visible. Se guardan por panel. */
(function(){
'use strict';
const A = window.GPApp; if(!A || !A.chart) return;
const state = A.state, esc = A.escapeHtml, $ = s => document.querySelector(s);
const LW = window.LightweightCharts;
const CMP_COLORS = ['#f5a623', '#c86dd7', '#2ec5b6', '#ff7aa8'];
if(!Array.isArray(state.compare)) state.compare = [];

/* ---------------- calculos (funciones puras: GPAnalisis.stats) ---------------- */
function sma(arr, n, end){ if(end + 1 < n) return null; let s = 0; for(let i = end - n + 1; i <= end; i++) s += arr[i]; return s / n; }
function stats(bars, tfMs){
  const n = bars.length; if(n < 2) return null;
  const first = bars[0], last = bars[n - 1];
  let hi = -Infinity, lo = Infinity, hiT = 0, loT = 0, up = 0, dn = 0, vol = 0, maxVol = 0, maxVolT = 0, rngSum = 0, rngPct = 0;
  let bigUp = { v: -Infinity }, bigDn = { v: Infinity };
  let peak = first.close, trough = first.close, dd = 0, ru = 0;
  const rets = [];
  bars.forEach((b, i) => {
    if(b.high > hi){ hi = b.high; hiT = b.time; }
    if(b.low < lo){ lo = b.low; loT = b.time; }
    if(b.close > b.open) up++; else if(b.close < b.open) dn++;
    vol += b.volume || 0; if((b.volume || 0) > maxVol){ maxVol = b.volume; maxVolT = b.time; }
    rngSum += b.high - b.low; rngPct += b.low > 0 ? (b.high - b.low) / b.low : 0;
    const body = b.open > 0 ? (b.close - b.open) / b.open * 100 : 0;
    if(body > bigUp.v) bigUp = { v: body, t: b.time }; if(body < bigDn.v) bigDn = { v: body, t: b.time };
    peak = Math.max(peak, b.close); dd = Math.max(dd, (peak - b.close) / peak);
    trough = Math.min(trough, b.close); ru = Math.max(ru, (b.close - trough) / trough);
    if(i > 0 && bars[i - 1].close > 0 && b.close > 0) rets.push(Math.log(b.close / bars[i - 1].close));
  });
  const mean = rets.reduce((s, x) => s + x, 0) / (rets.length || 1);
  const sd = Math.sqrt(rets.reduce((s, x) => s + (x - mean) * (x - mean), 0) / Math.max(1, rets.length - 1));
  const perYear = 365 * 864e5 / tfMs;
  // ATR de Wilder (14)
  let atr = null;
  if(n > 15){
    const tr = bars.map((b, i) => i ? Math.max(b.high - b.low, Math.abs(b.high - bars[i - 1].close), Math.abs(b.low - bars[i - 1].close)) : b.high - b.low);
    atr = tr.slice(1, 15).reduce((s, x) => s + x, 0) / 14;
    for(let i = 15; i < n; i++) atr = (atr * 13 + tr[i]) / 14;
  }
  // tendencia: recta de minimos cuadrados sobre ln(cierre)
  let sx = 0, sy = 0, sxx = 0, sxy = 0, syy = 0;
  bars.forEach((b, i) => { const y = Math.log(b.close); sx += i; sy += y; sxx += i * i; sxy += i * y; syy += y * y; });
  const den = n * sxx - sx * sx, slope = den ? (n * sxy - sx * sy) / den : 0;
  const rden = Math.sqrt(den * (n * syy - sy * sy)), r = rden ? (n * sxy - sx * sy) / rden : 0, r2 = r * r;
  const perBar = (Math.exp(slope) - 1) * 100, perDay = (Math.exp(slope * 864e5 / tfMs) - 1) * 100;
  const closes = bars.map(b => b.close), s50 = sma(closes, 50, n - 1), s20 = sma(closes, 20, n - 1);
  const trend = r2 < 0.3 ? 'Lateral (sin tendencia clara)' : slope > 0 ? 'Alcista' : 'Bajista';
  return {
    n, from: first.time, to: last.time, open: first.open, close: last.close,
    chg: last.close - first.open, chgPct: first.open ? (last.close / first.open - 1) * 100 : null,
    hi, lo, hiT, loT, rangePct: lo > 0 ? (hi / lo - 1) * 100 : null, dd: dd * 100, ru: ru * 100, up, dn, flat: n - up - dn,
    vol, avgVol: vol / n, maxVol, maxVolT, avgRange: rngSum / n, avgRangePct: rngPct / n * 100, bigUp, bigDn,
    volBar: sd * 100, volYear: sd * Math.sqrt(perYear) * 100, atr, atrPct: atr && last.close ? atr / last.close * 100 : null,
    slopeBar: perBar, slopeDay: perDay, r2, trend, s20, s50,
  };
}
/* valores para la comparacion: precio del grafico en la vela ancla * (activo / activo en el ancla) */
function rebase(main, cmp, t0){
  let m0 = null; for(let i = main.length - 1; i >= 0; i--) if(main[i].time <= t0){ m0 = main[i].close; break; }
  if(m0 == null && main.length) m0 = main[0].close;
  let c0 = null; for(let i = cmp.length - 1; i >= 0; i--) if(cmp[i].time <= t0){ c0 = cmp[i].close; break; }
  if(c0 == null && cmp.length) c0 = cmp[0].close;
  if(!(m0 > 0) || !(c0 > 0)) return { data: [], m0, c0 };
  return { data: cmp.map(b => ({ time: b.time, value: m0 * b.close / c0 })), m0, c0 };
}

/* ---------------- comparacion en el grafico ---------------- */
const cmp = new Map(); // id -> { series, bars, color, key, timer }
let anchorT = null, rebaseTimer = 0;
const chart = A.chart;
function anchorTime(){
  const bars = A.bars(); if(!bars.length) return null;
  const r = chart.timeScale().getVisibleLogicalRange();
  const i = r ? Math.max(0, Math.min(bars.length - 1, Math.ceil(r.from))) : 0;
  return bars[i].time;
}
function paintCompare(){
  const bars = A.bars();
  anchorT = anchorTime();
  if(anchorT == null) return;
  cmp.forEach(c => { if(!c.series || !c.bars) return; const rb = rebase(bars, c.bars, anchorT); c.m0 = rb.m0; c.c0 = rb.c0; try { c.series.setData(rb.data); } catch(e){} });
  paintCmpLegend();
}
function paintCmpLegend(){
  let box = $('#gpCmpLegend');
  if(!cmp.size){ if(box) box.remove(); return; }
  if(!box){ box = document.createElement('div'); box.id = 'gpCmpLegend'; box.className = 'gp-cmp-leg'; const w = $('.gp-chart-wrap'); if(w) w.appendChild(box);
    box.addEventListener('click', e => { const b = e.target.closest('[data-cdel]'); if(b){ e.stopPropagation(); removeCompare(b.dataset.cdel); } }); }
  const bars = A.bars(), lastMain = bars.length ? bars[bars.length - 1].close : null;
  let m0 = null; cmp.forEach(c => { if(c.m0) m0 = c.m0; });
  const mainPct = lastMain && m0 ? (lastMain / m0 - 1) * 100 : null;
  const pct = v => v == null || !isFinite(v) ? '—' : (v >= 0 ? '+' : '−') + Math.abs(v).toFixed(2) + '%';
  box.innerHTML = '<span class="gp-cmp-h">Desde la 1.ª vela visible</span><span class="gp-cmp-i"><i style="background:var(--gp-text)"></i>' + esc(A.shortLabel(state.symbol)) + ' <b class="' + (mainPct >= 0 ? 'up' : 'dn') + '">' + pct(mainPct) + '</b></span>' +
    [...cmp.entries()].map(([id, c]) => {
      const lb = c.bars && c.bars.length ? c.bars[c.bars.length - 1].close : null, v = lb && c.c0 ? (lb / c.c0 - 1) * 100 : null;
      return '<span class="gp-cmp-i"><i style="background:' + c.color + '"></i>' + esc(A.shortLabel(id)) + ' <b class="' + (v >= 0 ? 'up' : 'dn') + '">' + (c.err ? 'sin datos' : c.bars ? pct(v) : '…') + '</b>' +
        '<button type="button" data-cdel="' + esc(id) + '" title="Quitar de la comparación" aria-label="Quitar">✕</button></span>';
    }).join('');
}
async function loadCompare(id){
  const c = cmp.get(id); if(!c) return;
  const key = state.symbol + '|' + state.tf; c.key = key;
  const bars = A.bars();
  try {
    const nb = await A.getBars(id, state.tf, null, Math.min(2000, Math.max(300, bars.length)));
    if(cmp.get(id) !== c || c.key !== key) return;
    c.bars = nb; c.err = false;
  } catch(e){ if(cmp.get(id) === c){ c.err = true; c.bars = []; } }
  paintCompare();
}
function addSeries(id, color){
  let ps = 'right'; try { ps = A.series().options().priceScaleId || 'right'; } catch(e){}
  return chart.addSeries(LW.LineSeries, { priceScaleId: ps, color: A.themeInk(color), lineWidth: 2, priceLineVisible: false, lastValueVisible: true, crosshairMarkerVisible: false, title: A.shortLabel(id),
    priceFormat: { type: 'price', precision: Math.max(0, Math.min(8, A.prec())), minMove: Math.pow(10, -Math.max(0, Math.min(8, A.prec()))) } }, 0);
}
function addCompare(id, quiet){
  if(!A.parseSymbolId(id) || id === state.symbol || cmp.has(id)) return;
  if(cmp.size >= 4){ A.toast('Puedes comparar hasta 4 activos a la vez.'); return; }
  const used = new Set([...cmp.values()].map(c => c.color));
  const color = CMP_COLORS.find(x => !used.has(x)) || CMP_COLORS[0];
  const c = { series: addSeries(id, color), bars: null, color };
  cmp.set(id, c);
  if(!state.compare.includes(id)){ state.compare.push(id); A.saveState(); }
  paintCmpLegend(); loadCompare(id);
  if(!quiet) A.toast('Comparando con ' + A.shortLabel(id) + ': las líneas muestran el % desde la primera vela visible.', 4000);
}
function removeCompare(id){
  const c = cmp.get(id); if(!c) return;
  try { chart.removeSeries(c.series); } catch(e){}
  cmp.delete(id);
  state.compare = state.compare.filter(x => x !== id); A.saveState();
  paintCmpLegend();
}
/* al cambiar de par / temporalidad / velas: volver a pedir y rebasar; las series se recrean si el grafico las borro */
let lastKey = '';
function onChart(){
  const key = state.symbol + '|' + state.tf;
  if(key !== lastKey){
    lastKey = key;
    cmp.forEach((c, id) => { if(id === state.symbol){ removeCompare(id); return; } c.bars = null; loadCompare(id); });
  }
  clearTimeout(rebaseTimer); rebaseTimer = setTimeout(paintCompare, 80);
}
if(Array.isArray(A._onIndicators)) A._onIndicators.push(onChart);
chart.timeScale().subscribeVisibleLogicalRangeChange(() => { if(!cmp.size) return; clearTimeout(rebaseTimer); rebaseTimer = setTimeout(paintCompare, 120); });
// precios nuevos de los comparados: las ultimas velas cada 30 s (una consulta pequena por activo)
setInterval(() => {
  if(document.hidden || !cmp.size || (A.replaying && A.replaying())) return;
  cmp.forEach((c, id) => {
    if(!c.bars || !c.bars.length) return;
    const key = c.key;
    A.getBars(id, state.tf, null, 3).then(nb => {
      if(cmp.get(id) !== c || c.key !== key || !nb.length) return;
      const f = nb[0].time; c.bars = c.bars.filter(b => b.time < f).concat(nb); paintCompare();
    }).catch(() => {});
  });
}, 30000);
// los comparados guardados (por panel) vuelven al abrir
setTimeout(() => (state.compare || []).slice(0, 4).forEach(id => addCompare(id, true)), 1200);

/* ---------------- ventana de analisis ---------------- */
const modal = document.createElement('div');
modal.className = 'gp-modal'; modal.id = 'gpAnaModal'; modal.hidden = true;
modal.innerHTML = '<div class="gp-dialog gp-dialog-ana" role="dialog" aria-label="Análisis"><div class="gp-dialog-head"><b>Análisis</b>' +
  '<button class="gp-icon-btn" data-close title="Cerrar"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M6 6l12 12M18 6L6 18"/></svg></button></div>' +
  '<div class="gp-set-tabs gp-ana-tabs"><button type="button" class="is-on" data-atab="med">Medir</button><button type="button" data-atab="cmp">Comparar</button></div><div class="gp-ana-body" id="gpAnaBody"></div></div>';
document.body.appendChild(modal);
modal.addEventListener('click', e => { if(e.target === modal || e.target.closest('[data-close]')) A.closeModal(modal); });
document.addEventListener('keydown', e => { if(e.key === 'Escape' && !modal.hidden){ A.closeModal(modal); } });
let tab = 'med', range = null;
const toLocal = t => { const d = new Date(t * 1000), p = x => String(x).padStart(2, '0'); return d.getFullYear() + '-' + p(d.getMonth() + 1) + '-' + p(d.getDate()) + 'T' + p(d.getHours()) + ':' + p(d.getMinutes()); };
const fromLocal = v => { const t = Date.parse(v); return isFinite(t) ? Math.floor(t / 1000) : null; };
function visibleRange(){
  const bars = A.bars(); if(!bars.length) return null;
  const r = chart.timeScale().getVisibleLogicalRange();
  const i0 = r ? Math.max(0, Math.ceil(r.from)) : 0, i1 = r ? Math.min(bars.length - 1, Math.floor(r.to)) : bars.length - 1;
  return { from: bars[Math.min(i0, bars.length - 1)].time, to: bars[Math.max(i1, 0)].time };
}
const INFO = {
  chg: 'Cierre de la última vela del rango menos la apertura de la primera.',
  range: 'Máximo y mínimo de todas las velas del rango (mechas incluidas). Rango % = máximo / mínimo − 1.',
  dd: 'Máxima caída: la mayor baja, en %, de un cierre respecto al cierre más alto anterior dentro del rango. Máxima subida: lo mismo al revés desde el cierre más bajo anterior.',
  vola: 'Desviación estándar de los rendimientos logarítmicos de cierre a cierre. Anualizada: × √(velas por año), contando 365 días (mercados 24/7).',
  atr: 'ATR de 14 velas (media de Wilder del rango verdadero) al final del rango, y como % del último cierre.',
  rng: 'Promedio de (máximo − mínimo) de cada vela, y en % de su mínimo.',
  trend: 'Recta de mínimos cuadrados sobre el logaritmo del cierre: pendiente por vela y por día. R² mide qué tan bien la recta explica el precio (0 a 1). Con R² < 0,30 se considera lateral.',
};
const fmtPct = v => v == null || !isFinite(v) ? '—' : (v >= 0 ? '+' : '−') + Math.abs(v).toFixed(2) + '%';
const fmtBig = v => { if(v == null || !isFinite(v)) return '—'; const a = Math.abs(v); return a >= 1e9 ? (v / 1e9).toFixed(2) + ' B' : a >= 1e6 ? (v / 1e6).toFixed(2) + ' M' : a >= 1e3 ? (v / 1e3).toFixed(2) + ' K' : v.toFixed(2); };
function statRow(k, v, info, cls){ return '<div><span>' + k + (info ? ' <button type="button" class="gp-ana-q" data-info="' + info + '" title="Cómo se calcula" aria-label="Cómo se calcula">?</button>' : '') + '</span><b' + (cls ? ' class="' + cls + '"' : '') + '>' + v + '</b></div>'; }
function renderMed(){
  const body = $('#gpAnaBody'), bars = A.bars();
  if(!bars.length){ body.innerHTML = '<div class="gp-empty"><b>Sin velas todavía</b><p>Espera a que cargue el gráfico.</p></div>'; return; }
  if(!range) range = visibleRange();
  const sel = bars.filter(b => b.time >= range.from && b.time <= range.to);
  const S = stats(sel, A.tfMs()), P = v => A.fmtPx(v, state.symbol), T = t => esc(A.fmtTime(t));
  let html = '<form class="gp-ana-range" id="gpAnaRange"><label><span>Desde</span><input type="datetime-local" name="f" value="' + toLocal(range.from) + '"></label>' +
    '<label><span>Hasta</span><input type="datetime-local" name="t" value="' + toLocal(range.to) + '"></label>' +
    '<button type="button" class="gp-btn gp-btn-sm" data-vis>Lo visible</button><button type="submit" class="gp-btn gp-btn-sm gp-btn-primary">Medir</button></form>' +
    '<p class="gp-muted gp-ana-sub">' + esc(A.shortLabel(state.symbol)) + ' · ' + esc(A.tfLabel(state.tf)) + ' · con las velas cargadas en el gráfico' + (A.replaying && A.replaying() ? ' (hasta la vela del replay)' : '') + '</p>';
  if(!S){ body.innerHTML = html + '<div class="gp-empty"><b>Rango sin velas suficientes</b><p>Elige al menos 2 velas cargadas en el gráfico. Para fechas más antiguas, desplaza el gráfico a la izquierda y espera a que cargue el historial.</p></div>'; return; }
  const ti = S.trend === 'Alcista' ? 'up' : S.trend === 'Bajista' ? 'dn' : '';
  html += '<div class="gp-ana-hero"><div><small>Variación</small><b class="' + (S.chg >= 0 ? 'up' : 'dn') + '">' + fmtPct(S.chgPct) + '</b><span>' + (S.chg >= 0 ? '+' : '−') + P(Math.abs(S.chg)) + ' · ' + S.n + ' velas</span></div>' +
    '<div><small>Tendencia</small><b class="' + ti + '">' + esc(S.trend) + '</b><span>R² ' + S.r2.toFixed(2) + ' · ' + fmtPct(S.slopeDay) + ' por día</span></div>' +
    '<div><small>Volatilidad anual.</small><b>' + S.volYear.toFixed(1) + '%</b><span>' + S.volBar.toFixed(2) + '% por vela</span></div></div>' +
    '<div class="gp-d-stats gp-ana-stats">' +
    statRow('Variación', (S.chg >= 0 ? '+' : '−') + P(Math.abs(S.chg)) + ' (' + fmtPct(S.chgPct) + ')', 'chg', S.chg >= 0 ? 'up' : 'dn') +
    statRow('Apertura → cierre', P(S.open) + ' → ' + P(S.close)) +
    statRow('Máximo', P(S.hi) + ' <small>' + T(S.hiT) + '</small>', 'range') +
    statRow('Mínimo', P(S.lo) + ' <small>' + T(S.loT) + '</small>', 'range') +
    statRow('Rango del período', fmtPct(S.rangePct).replace('+', '')) +
    statRow('Máxima caída', '−' + S.dd.toFixed(2) + '%', 'dd', 'dn') +
    statRow('Máxima subida', '+' + S.ru.toFixed(2) + '%', 'dd', 'up') +
    statRow('Velas alcistas / bajistas', S.up + ' / ' + S.dn + (S.flat ? ' · ' + S.flat + ' sin cambio' : '') + ' (' + Math.round(S.up / S.n * 100) + '% alcistas)') +
    statRow('ATR (14)', S.atr != null ? P(S.atr) + ' · ' + S.atrPct.toFixed(2) + '%' : '—', 'atr') +
    statRow('Rango medio por vela', P(S.avgRange) + ' · ' + S.avgRangePct.toFixed(2) + '%', 'rng') +
    statRow('Mayor vela alcista', fmtPct(S.bigUp.v) + ' <small>' + T(S.bigUp.t) + '</small>', null, 'up') +
    statRow('Mayor vela bajista', fmtPct(S.bigDn.v) + ' <small>' + T(S.bigDn.t) + '</small>', null, 'dn') +
    statRow('Volumen total', fmtBig(S.vol)) + statRow('Volumen medio por vela', fmtBig(S.avgVol)) +
    statRow('Vela de mayor volumen', fmtBig(S.maxVol) + ' <small>' + T(S.maxVolT) + '</small>') +
    statRow('Pendiente (tendencia)', fmtPct(S.slopeBar) + ' por vela · ' + fmtPct(S.slopeDay) + ' por día · R² ' + S.r2.toFixed(2), 'trend') +
    (S.s20 != null ? statRow('Cierre vs media de 20 velas', fmtPct((S.close / S.s20 - 1) * 100), null, S.close >= S.s20 ? 'up' : 'dn') : '') +
    (S.s50 != null ? statRow('Cierre vs media de 50 velas', fmtPct((S.close / S.s50 - 1) * 100), null, S.close >= S.s50 ? 'up' : 'dn') : '') +
    '</div><p class="gp-ana-info" id="gpAnaInfo" hidden></p>' +
    '<p class="gp-muted gp-ana-foot">Volumen = el que entrega la fuente para este instrumento (en contratos perpetuos de Hyperliquid es el del contrato). Es información, no una recomendación.</p>';
  body.innerHTML = html;
}
function renderCmp(){
  const body = $('#gpAnaBody'), bars = A.bars();
  const rows = [[state.symbol, 'var(--gp-text)', bars]].concat([...cmp.entries()].map(([id, c]) => [id, c.color, c.bars || []]));
  if(!range) range = visibleRange();
  const r = range || { from: 0, to: Infinity };
  const tr = rows.map(([id, color, bs]) => { const sel = (bs || []).filter(b => b.time >= r.from && b.time <= r.to), S = stats(sel, A.tfMs());
    return '<tr><td><i style="background:' + color + '"></i>' + esc(A.shortLabel(id)) + '</td><td class="' + (S && S.chgPct >= 0 ? 'up' : 'dn') + '">' + (S ? fmtPct(S.chgPct) : '—') + '</td><td>' + (S ? S.volYear.toFixed(1) + '%' : '—') + '</td><td class="dn">' + (S ? '−' + S.dd.toFixed(2) + '%' : '—') + '</td>' +
      '<td>' + (id === state.symbol ? '' : '<button type="button" class="gp-icon-btn" data-cdel2="' + esc(id) + '" title="Quitar">✕</button>') + '</td></tr>'; }).join('');
  body.innerHTML = '<p class="gp-muted gp-ana-sub">Agrega hasta 4 activos (cripto, acciones, oro, índices, divisas…). Se dibujan sobre el precio rebasados a la primera vela visible, y aquí se comparan en el mismo rango de “Medir” (' +
    (range ? esc(A.fmtTime(range.from)) + ' → ' + esc(A.fmtTime(range.to)) : 'lo visible') + ').</p>' +
    '<button type="button" class="gp-btn gp-btn-primary" data-cadd' + (cmp.size >= 4 ? ' disabled' : '') + '>+ Agregar activo para comparar</button>' +
    (cmp.size ? '<table class="gp-ana-tbl"><thead><tr><th>Activo</th><th>Variación</th><th>Volat. anual.</th><th>Máx. caída</th><th></th></tr></thead><tbody>' + tr + '</tbody></table>' :
      '<div class="gp-empty"><svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 38l10-12 8 6 16-20"/><path d="M6 30l12-6 8 4 16-14" opacity=".5"/></svg><b>Todavía no comparas nada</b><p>Por ejemplo: Bitcoin contra el oro o el S&P 500 en la misma temporalidad.</p></div>') +
    '<p class="gp-muted gp-ana-foot">Los datos de cada activo salen de su propia fuente, en la misma temporalidad del gráfico. Se actualizan cada 30 s.</p>';
}
function render(){ modal.querySelectorAll('[data-atab]').forEach(b => b.classList.toggle('is-on', b.dataset.atab === tab)); if(tab === 'med') renderMed(); else renderCmp(); }
function open(t){ tab = t || 'med'; range = visibleRange(); render(); A.openModal(modal); }
modal.addEventListener('click', e => {
  const tb = e.target.closest('[data-atab]'); if(tb){ tab = tb.dataset.atab; render(); return; }
  if(e.target.closest('[data-vis]')){ range = visibleRange(); render(); return; }
  const q = e.target.closest('[data-info]'); if(q){ const p = $('#gpAnaInfo'); if(p){ p.textContent = INFO[q.dataset.info] || ''; p.hidden = false; } return; }
  if(e.target.closest('[data-cadd]')){ A.closeModal(modal); A.pickSymbol(id => { addCompare(id); setTimeout(() => open('cmp'), 1500); }); return; }
  const d = e.target.closest('[data-cdel2]'); if(d){ removeCompare(d.dataset.cdel2); render(); }
});
modal.addEventListener('submit', e => {
  e.preventDefault();
  const fd = new FormData(e.target), f = fromLocal(fd.get('f')), t = fromLocal(fd.get('t'));
  if(f == null || t == null || t <= f){ A.toast('Elige un “Desde” anterior al “Hasta”.'); return; }
  range = { from: f, to: t }; render();
});
const btn = $('#gpAnaBtn'); if(btn) btn.addEventListener('click', e => { e.stopPropagation(); open('med'); });
window.GPAnalisis = { stats, rebase, open, addCompare, removeCompare, compared: () => [...cmp.keys()] };
})();
