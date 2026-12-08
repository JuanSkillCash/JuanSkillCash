// Validacion (dic-2026) de la segunda ronda de correcciones del Grafico Pro (D1-D10) con datos y conexiones
// REALES desde un robot de GitHub Actions (EE. UU.). Sirve la rama en local (http://localhost:8080). Solo lectura:
// no publica nada ni toca el Worker (solo cuenta las consultas que el grafico le hace).
// Corre en .github/workflows/debug-grafico-pro-exchanges.yml. Resultado: validacion-ronda2.txt + capturas.
const { chromium, devices } = require('playwright');
const https = require('https');
const fs = require('fs');
const R = require('./validar_ronda2_ref');
const BASE = 'http://localhost:' + (process.env.VAL_PORT || '8080') + '/herramientas/grafico-pro.html';
const SOLO = process.env.VAL_SOLO ? process.env.VAL_SOLO.split(',') : null; // para probar el script por partes
const run = k => !SOLO || SOLO.includes(k);
const OUT = [];
const log = (...a) => { const s = a.join(' '); console.log(s); OUT.push(s); };
const save = () => fs.writeFileSync('validacion-ronda2.txt', OUT.join('\n') + '\n');
const sleep = ms => new Promise(r => setTimeout(r, ms));
const hh = t => new Date(t * 1000).toISOString().slice(11, 16);
const IGN = /Failed to load resource|net::ERR|status of 4\d\d|status of 5\d\d/;
function get(url){
  return new Promise(res => {
    const rq = https.get(url, { headers: { 'user-agent': 'Mozilla/5.0' } }, r => { let d = ''; r.on('data', c => d += c); r.on('end', () => { let j = null; try { j = JSON.parse(d); } catch(e){} res({ status: r.statusCode, j, txt: d.slice(0, 160) }); }); });
    rq.on('error', e => res({ status: 0, j: null, txt: e.message })); rq.setTimeout(15000, () => rq.destroy(new Error('timeout')));
  });
}
// ---- consultas al Worker de Cloudflare (TODAS las paginas de la prueba) ----
const WORKER = { total: 0, porRuta: {}, porPrueba: {} }; let fase = 'inicio';
function countWorker(ctx, prueba){
  ctx.on('request', r => { const u = r.url(); if(!/workers\.dev/.test(u)) return; const p = new URL(u).pathname;
    WORKER.total++; WORKER.porRuta[p] = (WORKER.porRuta[p] || 0) + 1; WORKER.porPrueba[prueba] = (WORKER.porPrueba[prueba] || 0) + 1; });
}
async function newCtx(b, prueba, state, opts){
  const ctx = await b.newContext(opts || { viewport: { width: 1400, height: 860 } });
  countWorker(ctx, prueba);
  await ctx.addInitScript(s => { if(!sessionStorage.getItem('skc-val')){ sessionStorage.setItem('skc-val', '1'); localStorage.setItem('skc-gp-estado-v1', JSON.stringify(s)); }
    ['gp:canal-mudo', 'gp:ws-reabierto'].forEach(n => window.addEventListener(n, e => console.log('EV ' + n + ' ' + JSON.stringify(e.detail)))); }, state);
  return ctx;
}
function watchPage(page){
  const w = { wsErrs: 0, errs: [], warns: [], evs: [], wsOpen: 0, wsClose: 0, frames: 0, rest: {}, wsUrls: {} };
  page.on('pageerror', e => w.errs.push('pageerror: ' + e.message.slice(0, 160)));
  page.on('console', m => { const t = m.text(); if(/^EV /.test(t)) w.evs.push(new Date().toISOString().slice(11, 19) + ' ' + t.slice(3, 150));
    else if(m.type() === 'error' && /WebSocket connection/.test(t)) w.wsErrs++; // conexion rechazada (red/bloqueo): se informa aparte
    else if(m.type() === 'error' && !IGN.test(t)) w.errs.push(t.slice(0, 160)); else if(m.type() === 'warning' && /Grafico Pro/.test(t)) w.warns.push(t.slice(0, 140)); });
  page.on('websocket', ws => { w.wsOpen++; const h = new URL(ws.url()).host; w.wsUrls[h] = (w.wsUrls[h] || 0) + 1; ws.on('framereceived', () => w.frames++); ws.on('close', () => w.wsClose++); });
  page.on('request', r => { const u = r.url(); if(/localhost|fonts\.|coingecko|coincap/.test(u)) return; if(r.resourceType() !== 'fetch' && r.resourceType() !== 'xhr') return;
    const k = new URL(u).host + (/kline|candle|ohlc|history|market\/candles/i.test(u) ? ' (velas)' : ''); w.rest[k] = (w.rest[k] || 0) + 1; });
  return w;
}
const fmtRest = r => Object.keys(r).sort().map(k => k + '=' + r[k]).join(', ') || 'ninguna';
const barsOf = page => page.evaluate(() => GP.bars.map(x => [x.time, x.open, x.high, x.low, x.close, x.volume]));
function seriesCheck(bars){ let gaps = 0, dup = 0; const step = Math.min(...bars.slice(1).map((x, i) => x[0] - bars[i][0]).filter(x => x > 0));
  for(let i = 1; i < bars.length; i++){ const d = bars[i][0] - bars[i - 1][0]; if(d <= 0) dup++; else if(d > step) gaps++; } return { gaps, dup, step }; }
const legend = page => page.evaluate(() => (document.querySelector('#gpLegend') || {}).innerText || '').then(t => t.replace(/\n/g, ' | ').slice(0, 220));

// ================= REFERENCIAS REST (desde el robot, independientes del grafico) =================
const REF = {
  'BINANCE:BTCUSDT': async () => { let r = await get('https://data-api.binance.vision/api/v3/klines?symbol=BTCUSDT&interval=1m&limit=40');
    if(!Array.isArray(r.j)) r = await get('https://api.binance.com/api/v3/klines?symbol=BTCUSDT&interval=1m&limit=40');
    return Array.isArray(r.j) ? r.j.map(k => [k[0] / 1000, +k[1], +k[2], +k[3], +k[4], +k[5]]) : { err: r.status + ' ' + r.txt }; },
  'BYBIT:BTCUSDT.P': async () => { const r = await get('https://api.bybit.com/v5/market/kline?category=linear&symbol=BTCUSDT&interval=1&limit=40');
    return r.j && r.j.result && r.j.result.list ? r.j.result.list.map(k => [k[0] / 1000, +k[1], +k[2], +k[3], +k[4], +k[5]]).reverse() : { err: r.status + ' ' + r.txt }; },
  'OKX:BTCUSDT': async () => { const r = await get('https://www.okx.com/api/v5/market/candles?instId=BTC-USDT&bar=1m&limit=40');
    return r.j && Array.isArray(r.j.data) ? r.j.data.map(k => [k[0] / 1000, +k[1], +k[2], +k[3], +k[4], +k[5]]).reverse() : { err: r.status + ' ' + r.txt }; },
  'BITGET:BTCUSDT.P': async () => { const r = await get('https://api.bitget.com/api/v2/mix/market/candles?symbol=BTCUSDT&productType=usdt-futures&granularity=1m&limit=40');
    return r.j && Array.isArray(r.j.data) ? r.j.data.map(k => [k[0] / 1000, +k[1], +k[2], +k[3], +k[4], +k[5]]).sort((a, b) => a[0] - b[0]) : { err: r.status + ' ' + r.txt }; },
};
async function compareClosed(sym, bars, fromSec){
  const ref = await REF[sym](); if(ref.err) return { err: 'referencia REST bloqueada/no disponible: ' + ref.err };
  const m = new Map(ref.map(x => [x[0], x])), lastT = bars[bars.length - 1][0];
  let checked = 0; const wrong = [];
  for(const x of bars){ if(x[0] < fromSec || x[0] >= lastT) continue; const r = m.get(x[0]); if(!r) continue; checked++;
    const px = [1, 2, 3, 4].every(i => Math.abs(x[i] - r[i]) <= 1e-9 * Math.abs(r[i])), vol = Math.abs(x[5] - r[5]) <= 1e-6 * Math.max(1, r[5]);
    if(!px || !vol) wrong.push(hh(x[0]) + (px ? '' : ' precio graf c=' + x[4] + ' real c=' + r[4]) + (vol ? '' : ' vol graf ' + x[5] + ' real ' + r[5])); }
  return { checked, wrong };
}

// ================= 1. EN VIVO 10 MINUTOS (Binance, Bybit, OKX, Bitget) =================
async function pruebaEnVivo(b){
  const SYMS = ['BINANCE:BTCUSDT', 'BYBIT:BTCUSDT.P', 'OKX:BTCUSDT', 'BITGET:BTCUSDT.P'];
  const runs = await Promise.all(SYMS.map(async sym => {
    const ctx = await newCtx(b, 'en vivo ' + sym, { watchlist: [sym], indicators: [{ id: 'vol', type: 'vol', params: {} }] });
    const page = await ctx.newPage(); const w = watchPage(page);
    try {
      await page.goto(BASE + '?s=' + sym + '&tf=1m');
      await page.waitForFunction(() => GP.bars.length > 20, null, { timeout: 45000 });
    } catch(e){ const ov = await page.evaluate(() => document.getElementById('gpOverlay').innerText).catch(() => ''); return { sym, fail: 'no cargo: ' + (ov || e.message).slice(0, 200), w }; }
    await sleep(5000); w.rest = {};
    const t0 = Math.floor(Date.now() / 60000) * 60 + 60; // primera vela que se forma ENTERA mirando
    const snaps = new Set(); let lastBars = 0;
    for(let i = 0; i < 40; i++){ await sleep(15000); const s = await page.evaluate(() => { const L = GP.bars[GP.bars.length - 1]; return L.time + '|' + L.close + '|' + L.volume; }); snaps.add(s); }
    await sleep(8000); // pasa el vigia del ultimo cierre
    const bars = await barsOf(page), sc = seriesCheck(bars), cmp = await compareClosed(sym, bars, t0);
    await page.screenshot({ path: 'grafico-pro-vivo-' + sym.replace(/[:.]/g, '_') + '.png' });
    const out = { sym, bars: bars.length, sc, cmp, updates: snaps.size, w, leg: await legend(page) };
    await ctx.close(); return out;
  }));
  log('\n######## 1. EN VIVO 10 MINUTOS (1m) — [REAL] ########');
  for(const r of runs){
    log('\n== ' + r.sym);
    if(r.fail){ log('  NO EJECUTADA: ' + r.fail); log('  WebSockets abiertos: ' + JSON.stringify(r.w.wsUrls) + ' | REST: ' + fmtRest(r.w.rest)); log('  errores: ' + JSON.stringify(r.w.errs.slice(0, 5))); continue; }
    log('  velas ' + r.bars + ' | huecos ' + r.sc.gaps + ' | duplicadas ' + r.sc.dup + ' | cambios vistos de la vela en curso (40 muestras cada 15 s): ' + r.updates);
    log('  WebSocket: intentos rechazados ' + r.w.wsErrs + ' | aperturas ' + r.w.wsOpen + ' ' + JSON.stringify(r.w.wsUrls) + ' | cierres ' + r.w.wsClose + ' | mensajes recibidos ' + r.w.frames);
    log('  REST durante los 10 min: ' + fmtRest(r.w.rest));
    log('  eventos canal-mudo / reapertura: ' + (r.w.evs.length ? r.w.evs.join(' ; ') : 'ninguno'));
    log('  avisos del grafico: ' + (r.w.warns.length ? r.w.warns.slice(0, 4).join(' ; ') : 'ninguno'));
    log('  velas cerradas vs REST real del exchange: ' + (r.cmp.err ? r.cmp.err : r.cmp.checked + ' revisadas, ' + r.cmp.wrong.length + ' distintas' + (r.cmp.wrong.length ? ': ' + r.cmp.wrong.slice(0, 5).join(' / ') : '')));
    log('  errores de consola: ' + (r.w.errs.length ? JSON.stringify(r.w.errs.slice(0, 5)) : 'ninguno'));
  }
  save();
}

// ================= 2. BITUNIX: historial y segunda visita (cuenta consultas REALES al Worker) =================
async function pruebaBitunix(b){
  log('\n######## 2. BITUNIX por el Worker — [REAL] ########');
  const ctx = await newCtx(b, 'bitunix', { watchlist: ['BITUNIX:BTCUSDT.P'], indicators: [{ id: 'e', type: 'ema', params: { length: 200 } }] });
  const kl = []; ctx.on('request', r => { if(/workers\.dev/.test(r.url()) && /kline/.test(r.url())) kl.push(r.url().replace(/.*\?/, '')); });
  const visita = async n => {
    const page = await ctx.newPage(); const w = watchPage(page); const k0 = kl.length, w0 = WORKER.porPrueba.bitunix || 0;
    try { await page.goto(BASE + '?s=BITUNIX:BTCUSDT.P&tf=1h'); await page.waitForFunction(() => GP.bars.length > 20, null, { timeout: 45000 }); }
    catch(e){ log('  visita ' + n + ': NO CARGO ' + (await page.evaluate(() => document.getElementById('gpOverlay').innerText).catch(() => e.message))); return null; }
    await sleep(20000);
    const r = await page.evaluate(() => { const s = GP.chart.panes()[0].getSeries().find(x => x.seriesType() === 'Line'); const d = s ? s.data().filter(x => x.value != null) : [];
      return { n: GP.bars.length, ema: d.slice(-3).map(x => +x.value.toFixed(4)), emaPts: d.length, last: GP.bars[GP.bars.length - 1].close }; });
    const live0 = r.last; await sleep(30000); const live1 = await page.evaluate(() => GP.bars[GP.bars.length - 1].close);
    log('  visita ' + n + ': velas ' + r.n + ' | consultas de velas al Worker ' + (kl.length - k0) + ' | consultas totales al Worker ' + ((WORKER.porPrueba.bitunix || 0) - w0) +
      ' | EMA200 puntos ' + r.emaPts + ' ultimas ' + JSON.stringify(r.ema) + ' | en vivo (30 s): ' + (live0 !== live1 ? 'cambia' : 'sin cambio') + ' | WS ' + JSON.stringify(w.wsUrls) + ' msgs ' + w.frames);
    log('    leyenda: ' + await legend(page)); log('    errores: ' + (w.errs.length ? JSON.stringify(w.errs.slice(0, 4)) : 'ninguno'));
    await page.screenshot({ path: 'grafico-pro-bitunix-' + n + '.png' });
    await page.close(); return r;
  };
  const a = await visita(1); const c = await visita(2);
  if(a && c) log('  EMA200 igual en ambas visitas: ' + (JSON.stringify(a.ema.slice(0, 2)) === JSON.stringify(c.ema.slice(0, 2)) ? 'SI' : 'NO (' + JSON.stringify(a.ema) + ' vs ' + JSON.stringify(c.ema) + ')'));
  log('  pedidos de velas: ' + kl.join(' | '));
  await ctx.close(); save();
}

// ================= 3. GATE spot y futuros hasta el limite de 10.000 velas =================
async function pruebaGate(b){
  log('\n######## 3. GATE: LIMITE HISTORICO (1m, EMA200) — [REAL] ########');
  for(const sym of ['GATE:BTCUSDT', 'GATEF:BTCUSDT.P']){
    const ctx = await newCtx(b, 'gate', { watchlist: [sym], indicators: [{ id: 'e', type: 'ema', params: { length: 200 } }] });
    const page = await ctx.newPage(); const w = watchPage(page); let st = { ok: 0, e400: 0, other: 0 };
    page.on('response', r => { if(/gateio.*candlesticks/.test(r.url())){ if(r.status() === 200) st.ok++; else if(r.status() === 400) st.e400++; else st.other++; } });
    let reqFail = 0; page.on('requestfailed', r => { if(/gateio.*candlesticks/.test(r.url())) reqFail++; });
    try { await page.goto(BASE + '?s=' + sym + '&tf=1m'); await page.waitForFunction(() => GP.bars.length > 100, null, { timeout: 45000 }); }
    catch(e){ log('== ' + sym + ' NO CARGO: ' + e.message); await ctx.close(); continue; }
    const t0 = Date.now();
    for(let i = 0; i < 60; i++){ await page.evaluate(() => GP.chart.timeScale().scrollToPosition(-GP.bars.length, false)); await sleep(1500); if(await page.evaluate(() => GP.bars.length > 9900)) break; }
    await sleep(4000);
    const n1 = await page.evaluate(() => GP.bars.length), secs = Math.round((Date.now() - t0) / 1000);
    const older = []; page.on('request', r => { if(/gateio.*candlesticks.*from=/.test(r.url())) older.push(r.url().replace(/.*\?/, '')); });
    const recent = { n: 0 }; page.on('request', r => { if(/gateio.*candlesticks/.test(r.url()) && !/from=/.test(r.url())) recent.n++; });
    for(let i = 0; i < 9; i++){ await page.evaluate(() => GP.chart.timeScale().scrollToPosition(-GP.bars.length - 3 - (Date.now() % 7), false)); await sleep(10000); }
    const toasts = await page.evaluate(() => [...document.querySelectorAll('[class*=toast]')].map(x => x.innerText).filter(Boolean).join(' / '));
    log('== ' + sym + ': ' + n1 + ' velas en ' + secs + ' s | respuestas Gate: 200=' + st.ok + ' 400=' + st.e400 + ' otras=' + st.other + ' fallidas(red/CORS)=' + reqFail);
    log('   90 s mirando el borde: pedidos de historial viejo ' + older.length + (older.length ? ' (' + older.slice(0, 3).join(' | ') + ')' : '') + ' | consultas de velas recientes ' + recent.n);
    log('   leyenda: ' + await legend(page)); log('   avisos en pantalla: ' + (toasts || 'ninguno') + ' | errores: ' + (w.errs.length ? JSON.stringify(w.errs.slice(0, 4)) : 'ninguno'));
    await page.screenshot({ path: 'grafico-pro-gate-' + sym.replace(/[:.]/g, '_') + '.png' });
    await ctx.close();
  }
  save();
}

// ================= 4. CAMBIOS RAPIDOS de par y temporalidad =================
async function pruebaCambios(b, liveSym){
  log('\n######## 4. CAMBIOS RAPIDOS (' + liveSym.split(':')[0] + ') — [REAL] ########');
  const base = liveSym.split(':')[0];
  const syms = base === 'BINANCE' ? ['BINANCE:BTCUSDT', 'BINANCE:ETHUSDT', 'BINANCE:SOLUSDT'] : base === 'OKX' ? ['OKX:BTCUSDT', 'OKX:ETHUSDT', 'OKX:SOLUSDT'] : ['BITGET:BTCUSDT.P', 'BITGET:ETHUSDT.P', 'BITGET:SOLUSDT.P'];
  const ctx = await newCtx(b, 'cambios', { watchlist: syms, indicators: [{ id: 'e', type: 'ema', params: { length: 50 } }] });
  const page = await ctx.newPage(); const w = watchPage(page);
  await page.goto(BASE + '?s=' + syms[0] + '&tf=1m'); await page.waitForFunction(() => GP.bars.length > 20, null, { timeout: 45000 });
  const seq = [[1, '5m'], [2, '1m'], [0, '15m'], [1, '1h'], [2, '7m'], [0, '1m'], [1, '1m'], [0, '4h'], [2, '2h'], [0, '1m'], [1, '3m'], [0, '1m']];
  for(const [i, tf] of seq){ await page.evaluate(([s, t]) => { GP.state.symbol = s; GP.state.tf = t; GP.loadSymbol(); }, [syms[i], tf]); await sleep(300 + Math.random() * 500); }
  await page.waitForFunction(s => GP.state.symbol === s && GP.bars.length > 20, syms[0], { timeout: 45000 }); await sleep(8000);
  const a = await page.evaluate(() => { const L = GP.bars[GP.bars.length - 1]; return { t: L.time, c: L.close, v: L.volume }; });
  const updates = new Set(); for(let i = 0; i < 12; i++){ await sleep(5000); updates.add(await page.evaluate(() => { const L = GP.bars[GP.bars.length - 1]; return L.time + '|' + L.close + '|' + L.volume; })); }
  const bars = await barsOf(page), sc = seriesCheck(bars);
  const ref = REF[syms[0]] ? await compareClosed(syms[0], bars, bars[Math.max(0, bars.length - 30)][0]) : null;
  const price = bars[bars.length - 1][4];
  log('  12 cambios en ~6 s, termina en ' + syms[0] + ' 1m: velas ' + bars.length + ' huecos ' + sc.gaps + ' duplicadas ' + sc.dup + ' | precio ' + price + ' (sin mezclar con ETH/SOL: ' + (price > 10000 ? 'OK' : 'REVISAR') + ')');
  log('  despues de los cambios, en vivo 60 s: ' + updates.size + ' estados distintos de la vela en curso ' + (updates.size > 1 ? '(NO congelado)' : '(CONGELADO)'));
  log('  WebSockets: intentos rechazados ' + w.wsErrs + ' | aperturas ' + w.wsOpen + ' cierres ' + w.wsClose + ' ' + JSON.stringify(w.wsUrls) + ' | ultimas 30 velas vs REST real: ' + (ref ? (ref.err || ref.checked + ' revisadas, ' + ref.wrong.length + ' distintas') : '-'));
  log('  errores: ' + (w.errs.length ? JSON.stringify(w.errs.slice(0, 5)) : 'ninguno'));
  await ctx.close(); save();
}

// ================= 5. INDICADORES despues de cambiar de temporalidad (Bitget, contra referencia independiente) =================
async function pruebaIndicadores(b){
  log('\n######## 5. INDICADORES TRAS CAMBIAR DE TEMPORALIDAD (Bitget BTCUSDT.P) — [REAL] ########');
  const STATE = { watchlist: ['BITGET:BTCUSDT.P'], indicators: [{ id: 'ma1', type: 'mas', params: {} }, { id: 'r1', type: 'rsi', params: { length: 14, maType: 'SMA', maLength: 14 } }, { id: 'm1', type: 'macd', params: {} }, { id: 'w1', type: 'marea', params: {} }] };
  const grab = page => page.evaluate(() => {
    const panes = GP.chart.panes(), pick = (pi, color) => { const p = panes[pi]; if(!p) return []; const s = p.getSeries().find(x => x.options().color === color && x.seriesType() === 'Line'); return s ? s.data().filter(d => d.value != null) : []; };
    const all = panes.map(p => p.getSeries().map(s => s.data().filter(d => d.value != null).map(d => [d.time, d.value])));
    return { n: GP.bars.length, ema: pick(0, '#2962ff'), rsi: pick(1, '#d1d4dc'), macd: pick(2, '#2962ff'), sig: pick(2, '#ff6d00'), marea: all.slice(3) };
  });
  const settle = async page => { let last = -1; for(let k = 0; k < 40; k++){ await sleep(1500); const n = await page.evaluate(() => GP.bars.length); if(n === last) break; last = n; } await sleep(2000); };
  const stat = (ser, ref, times, lastT) => { let max = 0, n = 0; for(const pt of ser){ const i = times.get(pt.time); if(i == null || ref[i] == null || pt.time >= lastT) continue; n++; const rel = Math.abs(pt.value - ref[i]) / Math.max(1e-9, Math.abs(ref[i])); if(rel > max) max = rel; } return n + ' pts, dif max ' + (max * 100).toFixed(4) + '%'; };
  const ctx = await newCtx(b, 'indicadores', STATE); const page = await ctx.newPage(); const w = watchPage(page);
  await page.goto(BASE + '?s=BITGET:BTCUSDT.P&tf=1h'); await page.waitForFunction(() => GP.bars.length > 50, null, { timeout: 45000 }); await settle(page);
  for(const tf of ['4h', '15m', '1h']){
    await page.click('#gpTfs [data-tf="' + tf + '"]').catch(async () => page.evaluate(t => { GP.state.tf = t; GP.loadSymbol(); }, tf));
    await page.waitForFunction(t => GP.state.tf === t && GP.bars.length > 50, tf, { timeout: 45000 }); await settle(page);
    const got = await grab(page);
    const hist = await R.bitgetHistory(tf, 8000); const closes = hist.map(x => x.close), times = new Map(hist.map((x, i) => [x.time, i])), lastT = Math.max(...times.keys());
    const ema = R.refEma(closes, 200), rsi = R.refRsi(closes, 14), mc = R.refMacd(closes, 12, 26, 9);
    log('  tras pasar a ' + tf + ' (' + got.n + ' velas): EMA200 ' + stat(got.ema, ema, times, lastT) + ' | RSI ' + stat(got.rsi, rsi, times, lastT) + ' | MACD ' + stat(got.macd, mc.macd, times, lastT) + ' | señal ' + stat(got.sig, mc.signal, times, lastT));
    // Marea: lo dibujado tras el cambio vs una carga nueva de la misma temporalidad
    const p2 = await ctx.newPage(); await p2.goto(BASE + '?s=BITGET:BTCUSDT.P&tf=' + tf); await p2.waitForFunction(() => GP.bars.length > 50, null, { timeout: 45000 }); await settle(p2);
    const fresh = await grab(p2); await p2.close();
    let cmpPts = 0, diffPts = 0, onlyOne = 0, maxd = 0;
    got.marea.forEach((pane, pi) => (pane || []).forEach((ser, si) => { const f = ((fresh.marea[pi] || [])[si]) || []; if(!ser.length || !f.length) return;
      const from = Math.max(ser[0][0], f[0][0]), to = Math.min(ser[ser.length - 1][0], f[f.length - 1][0]) - 1; const fm = new Map(f.map(x => [x[0], x[1]])), sm = new Map(ser.map(x => [x[0], x[1]]));
      ser.forEach(([t, v]) => { if(t < from || t >= to) return; if(!fm.has(t)){ onlyOne++; return; } cmpPts++; const d = Math.abs(v - fm.get(t)); if(d > 1e-6 * Math.max(1, Math.abs(v))) diffPts++; maxd = Math.max(maxd, d); });
      f.forEach(([t]) => { if(t >= from && t < to && !sm.has(t)) onlyOne++; }); }));
    log('    Marea (y paneles inferiores) tras el cambio vs carga nueva: ' + cmpPts + ' puntos comparados, ' + diffPts + ' distintos (max ' + maxd.toPrecision(3) + '), señales que aparecen/desaparecen ' + onlyOne);
  }
  log('  errores: ' + (w.errs.length ? JSON.stringify(w.errs.slice(0, 5)) : 'ninguno'));
  await page.screenshot({ path: 'grafico-pro-indicadores.png' });
  await ctx.close(); save();
}

// ================= 6. CELULAR y consola =================
async function pruebaCelular(b, sym){
  log('\n######## 6. CELULAR (Pixel 5 emulado) — [REAL, dispositivo emulado] ########');
  const ctx = await newCtx(b, 'celular', { watchlist: [sym, 'GATE:ETHUSDT'], indicators: [{ id: 'vol', type: 'vol', params: {} }, { id: 'r1', type: 'rsi', params: {} }] }, { ...devices['Pixel 5'] });
  const page = await ctx.newPage(); const w = watchPage(page);
  await page.goto(BASE + '?s=' + sym + '&tf=15m'); await page.waitForFunction(() => GP.bars.length > 20, null, { timeout: 45000 }); await sleep(10000);
  const o = await page.evaluate(() => ({ sw: document.documentElement.scrollWidth, vw: innerWidth, last: GP.bars[GP.bars.length - 1].close }));
  await sleep(15000); const last2 = await page.evaluate(() => GP.bars[GP.bars.length - 1].close);
  await page.screenshot({ path: 'grafico-pro-celular.png' });
  log('  ' + sym + ' 15m: ancho pagina ' + o.sw + ' / pantalla ' + o.vw + (o.sw > o.vw + 1 ? ' -> DESBORDE' : ' -> sin desborde') + ' | en vivo 15 s: ' + (o.last !== last2 ? 'cambia' : 'sin cambio'));
  log('  errores de consola: ' + (w.errs.length ? JSON.stringify(w.errs.slice(0, 6)) : 'ninguno'));
  await ctx.close(); save();
}

// ================= 7. SEMANAS (D5) y PASO DE PRECIO (D6) en exchanges que aqui si responden =================
async function pruebaSemanasTick(b){
  log('\n######## 7. SEMANAS (lunes) Y PASO DE PRECIO — [REAL] ########');
  const ctx = await newCtx(b, 'semanas', { watchlist: [], indicators: [] });
  const wd = t => ['dom', 'lun', 'mar', 'mie', 'jue', 'vie', 'sab'][new Date(t * 1000).getUTCDay()];
  for(const sym of ['BINANCE:BTCUSDT', 'OKX:BTCUSDT', 'KRAKEN:BTCUSD', 'HTX:BTCUSDT', 'CDC:BTCUSD', 'COINBASE:BTCUSD', 'GATEF:BTCUSDT.P', 'BYBIT:BTCUSDT.P']){
    const page = await ctx.newPage(); const w = watchPage(page);
    try { await page.goto(BASE + '?s=' + sym + '&tf=1w'); await page.waitForFunction(() => GP.bars.length > 3, null, { timeout: 40000 }); await sleep(3000);
      const r = await page.evaluate(() => ({ t: GP.bars.map(x => x.time), tf: GP.state.tf, sem: localStorage.getItem('skc-gp-semana') }));
      const days = {}; r.t.forEach(t => days[wd(t)] = (days[wd(t)] || 0) + 1);
      log('  ' + sym.padEnd(18) + ' 1S: ' + r.t.length + ' velas, dia de inicio ' + JSON.stringify(days) + (r.sem ? ' | detectado no-lunes: ' + r.sem : ''));
    } catch(e){ log('  ' + sym.padEnd(18) + ' 1S: NO CARGO (' + (await page.evaluate(() => document.getElementById('gpOverlay').innerText).catch(() => e.message)).slice(0, 140) + ')'); }
    await page.close();
  }
  for(const sym of ['GATEF:BNBUSDT.P', 'OKX:BTCUSDT', 'KRAKEN:BTCUSD']){
    const page = await ctx.newPage();
    try { await page.goto(BASE + '?s=' + sym + '&tf=1h'); await page.waitForFunction(() => GP.bars.length > 3, null, { timeout: 40000 }); await sleep(4000);
      log('  paso de precio ' + sym + ': ' + JSON.stringify(await page.evaluate(() => GP.chart.panes()[0].getSeries()[0].options().priceFormat)));
    } catch(e){ log('  paso de precio ' + sym + ': NO CARGO'); }
    await page.close();
  }
  await ctx.close(); save();
}

(async () => {
  const b = await chromium.launch(process.env.HTTPS_PROXY ? { proxy: { server: process.env.HTTPS_PROXY, bypass: 'localhost,127.0.0.1' } } : {});
  log('Validacion ronda 2 — ' + new Date().toISOString() + ' — robot de GitHub Actions (EE. UU.)');
  log('Conectividad desde el robot (REST): ' + (await Promise.all(Object.entries({ binance: 'https://data-api.binance.vision/api/v3/time', binanceF: 'https://fapi.binance.com/fapi/v1/time', bybit: 'https://api.bybit.com/v5/market/time', okx: 'https://www.okx.com/api/v5/public/time', bitget: 'https://api.bitget.com/api/v2/public/time', gate: 'https://api.gateio.ws/api/v4/spot/time' }).map(async ([k, u]) => k + '=' + (await get(u)).status))).join(' '));
  const live = run('vivo') ? pruebaEnVivo(b) : Promise.resolve(); // 10 min en paralelo con el resto
  if(run('vivo')) await sleep(20000);
  if(run('bitunix')) try { await pruebaBitunix(b); } catch(e){ log('Bitunix: ERROR DE LA PRUEBA ' + e.message); }
  if(run('gate')) try { await pruebaGate(b); } catch(e){ log('Gate: ERROR DE LA PRUEBA ' + e.message); }
  if(run('semanas')) try { await pruebaSemanasTick(b); } catch(e){ log('Semanas: ERROR DE LA PRUEBA ' + e.message); }
  try { await live; } catch(e){ log('En vivo: ERROR DE LA PRUEBA ' + e.message); }
  // cambios rapidos y celular sobre el primer exchange que haya funcionado en vivo desde aqui
  const ok = await get('https://data-api.binance.vision/api/v3/time');
  const liveSym = process.env.VAL_SYM || (ok.status === 200 ? 'BINANCE:BTCUSDT' : 'OKX:BTCUSDT');
  if(run('cambios')) try { await pruebaCambios(b, liveSym); } catch(e){ log('Cambios: ERROR DE LA PRUEBA ' + e.message); }
  if(run('indicadores')) try { await pruebaIndicadores(b); } catch(e){ log('Indicadores: ERROR DE LA PRUEBA ' + e.message); }
  if(run('celular')) try { await pruebaCelular(b, liveSym); } catch(e){ log('Celular: ERROR DE LA PRUEBA ' + e.message); }
  log('\n######## CONSULTAS AL WORKER DE CLOUDFLARE (todas las paginas de esta validacion) ########');
  log('  total ' + WORKER.total + ' | por prueba ' + JSON.stringify(WORKER.porPrueba) + ' | por ruta ' + JSON.stringify(WORKER.porRuta));
  log('\nNO EJECUTADA: comparacion de 7m, 10h y 2D con TradingView (requiere captura de TradingView de Juan).');
  save(); await b.close();
})();
