/* Pruebas automaticas del PROYECTO INTEGRAL de Grafico Pro (dic-2026): indicadores nuevos / ampliados (VMC, VWAP,
   Detector de Trampas), buscador universal y mercados de Hyperliquid, multigrafico (1/2/4 paneles, sincronizacion, aislamiento
   de dibujos, maximizar), espacios de trabajo, Bar Replay (sin futuro), alertas con reglas, analisis y comparacion,
   temas y celular.
   Datos SIMULADOS: velas de Binance y respuestas de Hyperliquid (catalogo y velas) se responden desde aqui, asi la
   prueba no depende de la red. Se prueba la LOGICA y la interfaz, no la conexion real con los proveedores.
   Uso: servir el repo (python3 -m http.server 8765) y correr:
        BASE=http://localhost:8765 node scripts/test_integral_grafico_pro.js
   Deja capturas int-*.png en OUT (por defecto, la carpeta actual). Sale con codigo 1 si algo falla. */
const { chromium, devices } = require('playwright');
const path = require('path');
const BASE = process.env.BASE || 'http://localhost:8080';
const OUT = process.env.OUT || '.';
const ONLY = (process.env.ONLY || '').split(',').filter(Boolean); // ONLY=indicadores,buscador,multi,replay,temas,macro: corre solo esas partes (se pueden correr a la vez)
const va = k => !ONLY.length || ONLY.includes(k);
const URL_GP = BASE + '/herramientas/grafico-pro.html';
const results = [];
function check(name, cond, info){ results.push({ name, ok: !!cond, info }); console.log((cond ? 'OK   ' : 'FALLA') + '  ' + name + (info !== undefined ? '  -> ' + (typeof info === 'string' ? info : JSON.stringify(info)) : '')); }
const sleep = ms => new Promise(r => setTimeout(r, ms));

/* ---------- velas simuladas ---------- */
const IV = { '1m': 6e4, '3m': 18e4, '5m': 3e5, '15m': 9e5, '30m': 18e5, '1h': 36e5, '2h': 72e5, '4h': 144e5, '8h': 288e5, '12h': 432e5, '1d': 864e5, '3d': 2592e5, '1w': 6048e5 };
const NOW = Date.UTC(2026, 11, 11, 12);
function px(t, k){ const h = t / 36e5; return (92000 + 3000 * Math.sin(h / 40) + 1200 * Math.sin(h / 7.3) + 400 * Math.sin(h * 1.7) + 250 * Math.sin(h * 0.37)) * k; }
const kOf = s => /ETH/.test(s) ? 1 / 30 : /GOLD/.test(s) ? 0.04 : /NVDA/.test(s) ? 0.0014 : /EUR/.test(s) ? 1.17e-5 : /SP500/.test(s) ? 0.075 : /AAPL/.test(s) ? 0.0026 : 1;
function series(sym, iv, endMs, lim){
  const end = Math.floor(Math.min(endMs || NOW, NOW) / iv) * iv, out = [], k = kOf(sym);
  for(let i = lim - 1; i >= 0; i--){
    const t = end - i * iv; if(t < Date.UTC(2024, 0, 1)) continue;
    const o = px(t - iv, k), c = px(t, k), sp = 150 * k * Math.sqrt(iv / 36e5);
    out.push({ t, o, h: Math.max(o, c) + sp, l: Math.min(o, c) - sp, c, v: 500 + 300 * Math.sin(t / 7e6) + 200 * Math.cos(t / 3e5) });
  }
  return out;
}
function klines(url){
  const u = new URL(url), iv = IV[u.searchParams.get('interval')] || 36e5;
  return series(u.searchParams.get('symbol') || '', iv, +u.searchParams.get('endTime') || NOW, Math.min(+u.searchParams.get('limit') || 500, 1000))
    .map(b => [b.t, b.o.toFixed(6), b.h.toFixed(6), b.l.toFixed(6), b.c.toFixed(6), b.v.toFixed(2), b.t + iv - 1, '0', 100, '0', '0', '0']);
}
const XYZ = ['NVDA', 'AAPL', 'GOLD', 'SILVER', 'CL', 'BRENTOIL', 'SP500', 'XYZ100', 'EUR', 'JPY', 'TSLA', 'GDX'];
function hl(body){
  const b = JSON.parse(body || '{}');
  if(b.type === 'metaAndAssetCtxs'){
    const dex = b.dex || '', names = dex === 'xyz' ? XYZ.map(n => 'xyz:' + n) : dex === 'para' ? ['para:10Y', 'para:BTCD'] : ['BTC', 'ETH', 'kPEPE'];
    return [{ universe: names.map(n => ({ name: n, szDecimals: 2 })) }, names.map(n => { const p = px(NOW, kOf(n)); return { markPx: String(p), midPx: String(p), oraclePx: String(p * 0.9995), prevDayPx: String(p * 0.99), funding: '0.0000125', openInterest: '1000', dayNtlVlm: '5000000', dayBaseVlm: '100' }; })];
  }
  if(b.type === 'candleSnapshot'){
    const r = b.req, iv = IV[r.interval] || 36e5, lim = Math.min(5000, Math.ceil(((r.endTime || NOW) - (r.startTime || 0)) / iv));
    return series(r.coin, iv, r.endTime || NOW, Math.max(1, lim)).filter(x => x.t >= (r.startTime || 0)).map(x => ({ t: x.t, T: x.t + iv - 1, s: r.coin, i: r.interval, o: String(x.o), c: String(x.c), h: String(x.h), l: String(x.l), v: String(x.v), n: 10 }));
  }
  return {};
}
/* ---------- Supabase simulado (datos guardados por los robots del sitio) ---------- */
const DAYMS = 864e5, D0 = Date.UTC(2024, 0, 1);
function ccVal(sym, d){
  const T = 2.5e12 * (1 + 0.2 * Math.sin(d / 60)), bd = 55 + 3 * Math.sin(d / 50), ed = 12 + 1.5 * Math.sin(d / 33), ud = 5 + 0.5 * Math.sin(d / 20), cd = 1.5;
  return { TOTAL: T, 'BTC.D': bd, 'ETH.D': ed, 'USDT.D': ud, 'USDC.D': cd, TOTAL2: T * (1 - bd / 100), TOTAL3: T * (1 - (bd + ed) / 100), OTHERS: T * (1 - (bd + ed) / 100) * 0.3, BTC: T * bd / 100, ETH: T * ed / 100 }[sym];
}
const iso = t => new Date(t).toISOString().slice(0, 19);
function sbTable(url){
  const u = new URL(url), table = u.pathname.split('/').pop(), lim = +u.searchParams.get('limit') || 1000, off = +u.searchParams.get('offset') || 0;
  const f = (u.searchParams.get('symbol') || u.searchParams.get('series_id') || '').replace(/^eq\./, '');
  let rows = [];
  if(table === 'cryptocap_history'){
    const sym = f.replace('CRYPTOCAP:', ''), n = Math.floor((NOW - D0) / DAYMS);
    if(ccVal(sym, 0) != null) for(let d = 0; d <= n; d++){ const o = ccVal(sym, d - 1), c = ccVal(sym, d); rows.push({ datetime: iso(D0 + d * DAYMS) + '+00:00', open: o, high: Math.max(o, c) * 1.002, low: Math.min(o, c) * 0.998, close: c }); }
  } else if(table === 'fred_series_history'){
    for(let m = 0; m < 84; m++){ const t = Date.UTC(2020, m, 1); if(t > NOW) break;
      const v = { CPIAUCSL: 260 * Math.pow(1.003, m), PAYEMS: 150000 + 150 * m + (m % 2 ? 40 : 0), UNRATE: 4 + 0.1 * (m % 5) }[f]; if(v != null) rows.push({ date: new Date(t).toISOString().slice(0, 10), value: v }); }
  } else if(table === 'macro_tv_history'){
    if(f === 'ECONOMICS:USBCOI') for(let m = 0; m < 84; m++){ const t = Date.UTC(2020, m, 1); if(t > NOW) break; rows.push({ datetime: iso(t), value: 48 + 3 * Math.sin(m) }); }
  }
  return rows.slice(off, off + lim);
}
const JSONH = { 'access-control-allow-origin': '*', 'access-control-allow-headers': '*', 'content-type': 'application/json' };
async function open(viewport, state, extraLS, opts){
  const browser = await chromium.launch();
  const ctx = await browser.newContext(Object.assign({ viewport: viewport || { width: 1400, height: 860 } }, opts || {}));
  await ctx.addInitScript(([st, extra]) => {
    window.__errs = [];
    window.addEventListener('error', e => window.__errs.push(String(e.message)));
    window.addEventListener('unhandledrejection', e => window.__errs.push('promesa: ' + String(e.reason && e.reason.message || e.reason)));
    if(window.top !== window) return;
    if(sessionStorage.getItem('t')) return; localStorage.clear();
    if(st) localStorage.setItem('skc-gp-estado-v1', JSON.stringify(st));
    Object.keys(extra || {}).forEach(k => localStorage.setItem(k, JSON.stringify(extra[k])));
    sessionStorage.setItem('t', '1');
  }, [state || null, extraLS || null]);
  await ctx.route(/^https?:\/\/(?!localhost|127\.0\.0\.1)/, r => {
    const url = r.request().url();
    if(url.includes('/klines')) return r.fulfill({ body: JSON.stringify(klines(url)), headers: JSONH });
    if(url.includes('exchangeInfo')) return r.fulfill({ body: JSON.stringify({ symbols: ['BTCUSDT', 'ETHUSDT'].map(s => ({ symbol: s, status: 'TRADING', contractType: 'PERPETUAL', baseAsset: s.replace('USDT', ''), quoteAsset: 'USDT', filters: [{ filterType: 'PRICE_FILTER', tickSize: '0.01' }] })) }), headers: JSONH });
    if(url.includes('.supabase.co/rest/v1/')) return r.request().method() === 'OPTIONS' ? r.fulfill({ status: 204, headers: JSONH }) : r.fulfill({ body: JSON.stringify(sbTable(url)), headers: JSONH });
    if(url.includes('api.hyperliquid.xyz/info')) return r.fulfill({ body: JSON.stringify(hl(r.request().postData())), headers: JSONH });
    return r.abort();
  });
  const pg = await ctx.newPage();
  const errs = [];
  pg.on('pageerror', e => errs.push('PAGEERR ' + e.message));
  pg.on('console', m => { if(m.type() === 'error' && !/net::|Failed to load|WebSocket|ERR_FAILED|status of 4|status of 5/i.test(m.text())) errs.push(m.text()); });
  await pg.goto(URL_GP, { waitUntil: 'load' });
  await pg.waitForFunction(() => window.GP && GP.bars && GP.bars.length > 50 || (window.GPMulti && GPMulti.on()), null, { timeout: 20000 }).catch(() => {});
  return { browser, ctx, pg, errs };
}
const frameErrs = pg => pg.evaluate(() => { const out = [...(window.__errs || [])]; if(window.GPMulti) Object.values(GPMulti.frames()).forEach(f => { try { out.push(...(f.contentWindow.__errs || [])); } catch(e){} }); return out; });
const BASE_ST = { symbol: 'BINANCE:BTCUSDT', tf: '1h', type: 'candles', indicators: [{ id: 'vol', type: 'vol', params: {} }, { id: 'r1', type: 'rsi', params: {} }],
  lists: [{ id: 'l1', name: 'Mi lista', symbols: ['BINANCE:BTCUSDT', 'BINANCE:ETHUSDT', 'HLX:NVDA.P'] }], activeList: 'l1' };

(async () => {
  /* ================= 1) indicadores ================= */
  if(va('indicadores')){
    const { browser, pg, errs } = await open(null, Object.assign({}, BASE_ST, { indicators: [{ id: 'vol', type: 'vol', params: {} }, { id: 'vw', type: 'vwap', params: {} }, { id: 'm1', type: 'marea', params: { sommiFlagShow: true, sommiDiamondShow: true, macdWTColorsShow: true, darkMode: true } }, { id: 'tr', type: 'trap', params: {} }] }));
    await sleep(3500);
    const r = await pg.evaluate(() => {
      const I = window.GPIndicadores, bars = GP.bars, D = I.DEFS;
      const out = {};
      // VMC: un punto de compra solo donde wt1 cruza hacia arriba a wt2 y wt2 <= sobreventa
      const p = {}; D.marea.params.forEach(x => { p[x.key] = x.def; });
      const wt = I.wavetrend(bars, p), res = D.marea.calc(bars, p, { htf: () => 'chart', htfComplete: () => true });
      const buys = (res._sig && res._sig.buy) || [];
      out.buyOk = buys.every(t => { const i = bars.findIndex(b => b.time === t); return i > 0 && wt.wt1[i - 1] <= wt.wt2[i - 1] && wt.wt1[i] > wt.wt2[i] && wt.wt2[i] <= p.osLevel; });
      out.nBuy = buys.length; out.alerts = D.marea.alerts.length;
      // mapHtfOff: la vela de grafico ve la vela mayor ANTERIOR salvo en la ultima vela de cada periodo
      const ch = [0, 1, 2, 3, 4, 5].map(i => ({ time: i * 3600 })), h = [{ time: 0 }, { time: 3 * 3600 }], hv = [10, 20];
      out.mapOff = JSON.stringify(I.mapHtfOff(ch, h, hv));
      // VWAP: anclas sin datos corporativos dan aviso honesto; sin volumen tambien
      const pv = {}; D.vwap.params.forEach(x => { pv[x.key] = x.def; });
      out.vwapEarn = (D.vwap.calc(bars, Object.assign({}, pv, { anchor: 'earnings' }), {}) || {})._notice || '';
      out.vwapNoVol = (D.vwap.calc(bars.map(b => Object.assign({}, b, { volume: 0 })), pv, {}) || {})._notice || '';
      // Trap: senales despues de su zona y rango A = volumen alto + cierre fuerte
      const pt = {}; D.trap.params.forEach(x => { pt[x.key] = x.def; });
      const T = I.trapCompute(bars, pt);
      out.zones = T.zones.length; out.sigs = T.signals.length;
      // una trampa: su vela cerro de vuelta (del lado de adentro) despues de haberse pasado, y la nota sale de los puntos
      out.rankOk = T.signals.every(s => { const c = bars[s.i].close, k = bars.slice(s.i - s.bars, s.i + 1); return (s.bear ? c <= s.top && k.some(b => b.high > s.top) : c >= s.bot && k.some(b => b.low < s.bot)) && s.bars <= pt.back && s.rank === (s.pts >= 85 ? 'A' : s.pts >= 60 ? 'B' : 'C'); });
      out.antes = (n => { const f = L => L.filter(s => s.i < n - 1).map(s => s.i + s.rank).join(); return f(I.trapCompute(bars.slice(0, n), pt).signals) === f(T.signals); })(Math.floor(bars.length * 0.7));
      out.dash = !!document.querySelector('.gp-trap-dash table');
      out.notices = [...document.querySelectorAll('.gp-lg-notice')].map(x => x.textContent);
      return out;
    });
    check('VMC: cada punto de compra cumple el cruce exacto y la sobreventa', r.buyOk, { n: r.nBuy });
    check('VMC: trae las 9 alertas del original', r.alerts === 9, r.alerts);
    check('mapHtfOff (sin mirar al futuro): vela anterior salvo al cierre del periodo', r.mapOff === JSON.stringify([null, null, 10, 10, 10, 20]), r.mapOff);
    check('VWAP: “Ganancias” no se inventa (aviso de que la fuente no tiene datos corporativos)', /sin datos/i.test(r.vwapEarn), r.vwapEarn);
    check('VWAP: sin volumen avisa en vez de dibujar algo falso', /volumen/i.test(r.vwapNoVol), r.vwapNoVol);
    check('Trampas: calcula zonas y trampas sobre las velas', r.zones > 0, { zonas: r.zones, trampas: r.sigs });
    check('Trampas: cada una se pasó de la zona, cerró de vuelta y su nota sale de los puntos', r.rankOk);
    check('Trampas: con velas nuevas las viejas no cambian (no se repinta)', r.antes);
    check('Trampas: el tablero se dibuja', r.dash);
    const fe = await frameErrs(pg);
    check('Indicadores: sin errores de consola', !errs.length && !fe.length, errs.concat(fe));
    await pg.screenshot({ path: path.join(OUT, 'int-indicadores.png') });
    await browser.close();
  }

  /* ================= 2) buscador universal + Hyperliquid ================= */
  if(va('buscador')){
    const { browser, pg, errs } = await open(null, BASE_ST);
    const r = await pg.evaluate(async () => {
      const s = ms => new Promise(r => setTimeout(r, ms));
      document.querySelector('#gpSymBtn').click(); await s(1500);
      const q = async v => { const i = document.querySelector('#gpSymInput'); i.value = v; i.dispatchEvent(new Event('input')); await s(60); return [...document.querySelectorAll('#gpSymList .gp-ss-row')].map(x => x.dataset.id || x.dataset.tv); };
      const out = {};
      for(const v of ['Bitcoin', 'Ethereum', 'NVIDIA', 'Apple', 'oro', 'plata', 'petróleo', 'S&P 500', 'nasdaq', 'EUR/USD', 'nvdia', 'DAX']) out[v] = (await q(v)).slice(0, 4);
      await q('zzqx'); out.empty = (document.querySelector('#gpSymList .gp-empty b, #gpSymList .gp-sym-sec') || {}).textContent || '';
      document.querySelector('[data-st="commodity"]').click(); await s(60); await q(''); out.commodity = [...document.querySelectorAll('#gpSymList .gp-ss-row')].map(x => x.dataset.id || x.dataset.tv).slice(0, 6);
      document.querySelector('[data-st="commodity"]').click(); await s(30);
      const rows = await q('nvidia'); document.querySelector('#gpSymList .gp-ss-row[data-id="HLX:NVDA.P"]').click(); await s(3500);
      out.open = { sym: GP.state.symbol, bars: GP.bars.length, head: document.querySelector('#gpSymBtn').textContent, ficha: (document.querySelector('#gpDetailBody') || {}).textContent || '' };
      // recientes con la casilla vacia
      document.querySelector('#gpSymBtn').click(); await s(300); await q(''); out.recent = [...document.querySelectorAll('#gpSymList .gp-sym-sec')].map(x => x.textContent);
      return out;
    });
    const top = (k, id) => (r[k] || []).includes(id);
    check('Buscar “Bitcoin” encuentra BTC', (r.Bitcoin || []).some(x => /BTC/.test(x)), r.Bitcoin);
    check('Buscar “NVIDIA” → NVDA (Hyperliquid) primero', (r.NVIDIA || [])[0] === 'HLX:NVDA.P', r.NVIDIA);
    check('Buscar “Apple” → AAPL', top('Apple', 'HLX:AAPL.P'), r.Apple);
    check('Buscar “oro” → oro (contrato) y alternativas distintas (ETF de mineras)', top('oro', 'HLX:GOLD.P') && top('oro', 'HLX:GDX.P'), r.oro);
    check('Buscar “plata” → SILVER', top('plata', 'HLX:SILVER.P'), r.plata);
    check('Buscar “petróleo” → WTI y Brent', top('petróleo', 'HLX:CL.P') && top('petróleo', 'HLX:BRENTOIL.P'), r['petróleo']);
    check('Buscar “S&P 500” → SP500', (r['S&P 500'] || [])[0] === 'HLX:SP500.P', r['S&P 500']);
    check('Buscar “nasdaq” → XYZ100 (Nasdaq-100)', top('nasdaq', 'HLX:XYZ100.P'), r.nasdaq);
    check('Buscar “EUR/USD” → EUR', top('EUR/USD', 'HLX:EUR.P'), r['EUR/USD']);
    check('Tolera un error de tipeo (“nvdia”)', top('nvdia', 'HLX:NVDA.P'), r.nvdia);
    check('Lo que no hay gratis con datos propios (DAX) ofrece el gráfico de TradingView', top('DAX', 'XETR:DAX'), r.DAX);
    check('Filtro “Materias primas” solo muestra materias primas', r.commodity.length && r.commodity.every(x => /GOLD|SILVER|CL|BRENT|TVC|XAU|XAG/.test(x)), r.commodity);
    check('NVDA abre con velas de la fuente', r.open.sym === 'HLX:NVDA.P' && r.open.bars > 100, { bars: r.open.bars });
    check('Ficha honesta: contrato perpetuo, país, mercado y fuente', /contrato perpetuo/i.test(r.open.ficha) && /NASDAQ/.test(r.open.ficha) && /Hyperliquid/.test(r.open.ficha), r.open.ficha.slice(0, 120));
    check('Casilla vacía: muestra “Recientes”', r.recent.some(x => /Recientes/.test(x)), r.recent);
    check('Buscador: sin errores de consola', !errs.length, errs);
    await pg.screenshot({ path: path.join(OUT, 'int-buscador.png') });
    await browser.close();
  }

  /* ================= 3) multigrafico + 4) espacios de trabajo ================= */
  if(va('multi')){
    const T0 = Date.UTC(2026, 11, 10) / 1000;
    const d1 = [{ id: 'p1d', type: 'hline', points: [{ t: T0, p: 91000 }] }], d2 = [{ id: 'p2d', type: 'hline', points: [{ t: T0, p: 93000 }] }, { id: 'p2e', type: 'hline', points: [{ t: T0, p: 94000 }] }];
    const { browser, pg, errs } = await open(null, BASE_ST, { 'skc-gp-dibujos:BINANCE:BTCUSDT': d1, 'skc-gp-dibujos@p2:BINANCE:BTCUSDT': d2,
      'skc-gp-estado-v1@p2': { symbol: 'BINANCE:BTCUSDT', tf: '4h', indicators: [] } });
    await sleep(1500);
    const r = await pg.evaluate(async () => {
      const s = ms => new Promise(r => setTimeout(r, ms));
      const out = {};
      GPMulti.setLayout('4'); await s(7000);
      const F = GPMulti.frames(), W = n => F[n].contentWindow;
      out.n = Object.keys(F).length;
      out.bars = [1, 2, 3, 4].map(n => W(n).GP.bars.length);
      out.tfs = [1, 2, 3, 4].map(n => W(n).GP.state.tf);
      out.draw = [1, 2].map(n => W(n).gpDraw.all().map(d => d.id));
      out.shared = GPDatos.shared.bars.size;
      const ws0 = GPEspacios.capture(); out.wsPanels = ws0.panels.length; out.wsDr = ws0.panels.map(p => (p.dr || []).length);
      // sincronizar temporalidad: el usuario cambia en el panel 3
      GP.state.multi.sync.tf = true;
      W(3).document.dispatchEvent(new (W(3).PointerEvent)('pointerdown', { bubbles: true }));
      W(3).document.querySelector('#gpTfs [data-tf="5m"]').click(); await s(3500);
      out.tfSync = [1, 2, 3, 4].map(n => W(n).GP.state.tf);
      // sin sincronizar: solo cambia el panel tocado
      GP.state.multi.sync.tf = false;
      W(1).document.dispatchEvent(new (W(1).PointerEvent)('pointerdown', { bubbles: true }));
      W(1).document.querySelector('#gpTfs [data-tf="1h"]').click(); await s(2500);
      out.tfFree = [1, 2, 3, 4].map(n => W(n).GP.state.tf);
      // simbolo sincronizado desde la lista (panel activo = 1)
      GP.state.multi.sync.symbol = true;
      GP.state.symbol = 'BINANCE:ETHUSDT'; GPApp.loadSymbol(); await s(3500);
      out.symSync = [1, 2, 3, 4].map(n => W(n).GP.state.symbol);
      // cruz sincronizada sin bucles: contar cuantas veces se reenvia
      let calls = 0; const orig = GPMulti.cross; GPMulti.cross = (n, t) => { calls++; return orig(n, t); };
      W(2).GPEmbed.setCross(W(2).GP.bars[W(2).GP.bars.length - 5].time); await s(300);
      out.crossCalls = calls; GPMulti.cross = orig;
      // maximizar y restaurar
      GPMulti.toggleMax(2); await s(300); out.max = document.querySelector('.gp-mc').classList.contains('has-max') && F[2].parentNode.classList.contains('is-max');
      GPMulti.toggleMax(2); await s(200); out.unmax = !document.querySelector('.gp-mc').classList.contains('has-max');
      // espacio de trabajo: guardar, cambiar y abrir de nuevo
      const ws = { id: 'wtest', name: 'Prueba', t: Date.now(), data: GPEspacios.capture() };
      localStorage.setItem('skc-gp-espacios-v1', JSON.stringify([ws]));
      GPMulti.setLayout('1'); await s(3000);
      out.single = { on: GPMulti.on(), bars: GP.bars.length, sym: GP.state.symbol };
      // un dibujo nuevo en el panel 1 que el espacio NO tiene: al abrir el espacio NO debe borrarse
      const k1 = 'skc-gp-dibujos:' + GP.state.symbol, cur = JSON.parse(localStorage.getItem(k1) || '[]');
      cur.push({ id: 'nuevo', type: 'hline', points: [{ t: 1797000000, p: 3000 }] }); localStorage.setItem(k1, JSON.stringify(cur));
      GPEspacios.restore(ws); await s(7000);
      out.restored = { on: GPMulti.on(), layout: GPMulti.layout(), n: Object.keys(GPMulti.frames()).length };
      out.keptNew = JSON.parse(localStorage.getItem(k1) || '[]').some(d => d.id === 'nuevo');
      GPMulti.setLayout('1'); await s(2500);
      out.back = { on: GPMulti.on(), bars: GP.bars.length };
      return out;
    });
    check('Multigráfico: 4 paneles con velas', r.n === 4 && r.bars.every(n => n > 50), r.bars);
    check('Cada panel con su temporalidad', r.tfs[0] === '1h' && r.tfs[1] === '4h', r.tfs);
    check('Dibujos aislados por panel', JSON.stringify(r.draw) === JSON.stringify([['p1d'], ['p2d', 'p2e']]), r.draw);
    check('Datos compartidos: una sola suscripción por par y temporalidad', r.shared <= 4, r.shared);
    check('Sincronizar temporalidad: el cambio en un panel llega a todos', r.tfSync.every(t => t === '5m'), r.tfSync);
    check('Sin sincronizar: solo cambia el panel tocado', r.tfFree[0] === '1h' && r.tfFree.slice(1).every(t => t === '5m'), r.tfFree);
    check('Sincronizar símbolo desde la lista', r.symSync.every(x => x === 'BINANCE:ETHUSDT'), r.symSync);
    check('Cruz sincronizada sin bucles (lo recibido no se reenvía)', r.crossCalls === 0, r.crossCalls);
    check('Maximizar y restaurar un panel', r.max && r.unmax);
    check('Espacio guardado con sus paneles y dibujos', r.wsPanels === 4 && r.wsDr[1] === 2, { paneles: r.wsPanels, dibujos: r.wsDr });
    check('Volver a 1 gráfico: la página retoma su gráfico', !r.single.on && r.single.bars > 50, r.single);
    check('Abrir un espacio restaura la distribución', r.restored.on && r.restored.layout === '4' && r.restored.n === 4, r.restored);
    check('Abrir un espacio NO borra dibujos existentes (se combinan)', r.keptNew);
    check('De nuevo en 1 gráfico tras el espacio', !r.back.on && r.back.bars > 50, r.back);
    const fe = await frameErrs(pg);
    check('Multigráfico: sin errores de consola (página y paneles)', !errs.length && !fe.length, errs.concat(fe));
    await browser.close();
  }

  /* ================= 5) Bar Replay, 6) alertas con reglas, 7) analisis ================= */
  if(va('replay')){
    const { browser, pg, errs } = await open(null, Object.assign({}, BASE_ST, { indicators: [{ id: 'vol', type: 'vol', params: {} }, { id: 'r1', type: 'rsi', params: {} }, { id: 'ma', type: 'mas', params: { lines: [{ on: true, type: 'EMA', len: 20, tf: '4h', color: '#5b8def' }] } }] }));
    await sleep(3000);
    const r = await pg.evaluate(async () => {
      const s = ms => new Promise(r => setTimeout(r, ms));
      const out = {}, N = GP.bars.length, full = GP.bars.slice();
      document.querySelector('#gpReplayBtn').click(); await s(200);
      const k = N - 120, tK = full[k].time;
      GP.chart.timeScale().setVisibleLogicalRange({ from: N - 200, to: N });
      await s(200);
      // elegir la vela de inicio (como un toque en el grafico)
      const x = GP.chart.timeScale().timeToCoordinate(tK);
      out.x = x;
      return out;
    });
    const box = await pg.locator('#gpChart').boundingBox();
    await pg.mouse.click(box.x + r.x, box.y + box.height * 0.4); await sleep(500);
    const r2 = await pg.evaluate(async () => {
      const s = ms => new Promise(r => setTimeout(r, ms));
      const out = {}, I = window.GPIndicadores;
      const bars = GP.bars, last = bars[bars.length - 1];
      out.n = bars.length;
      // el RSI del grafico en replay = el RSI calculado solo con esas velas (nada del futuro)
      const def = I.DEFS.rsi, p = {}; def.params.forEach(x => { p[x.key] = x.def; });
      const calc = def.calc(bars, p, {}), key = Object.keys(calc).find(k => Array.isArray(calc[k]) && calc[k].length && calc[k][0] && 'value' in calc[k][0]);
      const shown = GPApp.indOut('r1'), a = calc[key], b = shown && shown[key];
      out.rsiSame = !!(a && b && a.length && a[a.length - 1].time === b[b.length - 1].time && Math.abs(a[a.length - 1].value - b[b.length - 1].value) < 1e-9);
      out.rsiLastT = b && b[b.length - 1].time === last.time;
      // media de 4H durante el replay: su ultimo valor no puede ser posterior a la vela actual
      const ma = GPApp.indOut('ma'); const ml = ma && Object.keys(ma).filter(k => Array.isArray(ma[k]) && ma[k].length).map(k => ma[k][ma[k].length - 1].time);
      out.maNoFuture = !ml || ml.every(t => t <= last.time);
      document.querySelector('[data-rp="fwd"]').click(); await s(150); out.n2 = GP.bars.length;
      document.querySelector('[data-rp="back"]').click(); await s(150); out.n3 = GP.bars.length;
      document.querySelector('[data-rp="play"]').click(); await s(2200); document.querySelector('[data-rp="play"]').click(); out.n4 = GP.bars.length;
      // en replay no suenan alertas con reglas
      const L0 = JSON.parse(localStorage.getItem('skc-gp-alertas') || '[]').length;
      document.querySelector('[data-rp="exit"]').click(); await s(2500);
      out.after = GP.bars.length;
      // alertas con reglas: precio de cierre mayor que 1 (se cumple) -> avisa una vez y se apaga
      const al = { id: 'rtest', sym: GP.state.symbol, cond: 'rule', tf: GP.state.tf, rules: [{ t: 'price', op: 'above', v: 1 }, { t: 'vol', mult: 1000 }], join: 'or', freq: 'once', on: true, sound: false, created: Date.now(), names: ['Cierre mayor que 1', 'Volumen alto'] };
      localStorage.setItem('skc-gp-alertas', JSON.stringify([al]));
      window.dispatchEvent(new StorageEvent('storage', { key: 'skc-gp-alertas', newValue: JSON.stringify([al]) }));
      await s(50);
      GPApp._onIndicators.forEach(f => f()); await s(100);
      const saved = JSON.parse(localStorage.getItem('skc-gp-alertas') || '[]')[0] || {};
      out.ruleFired = saved.fired === 1 && saved.on === false;
      // Y: la segunda regla (volumen 1000x) no se cumple -> no avisa
      const al2 = Object.assign({}, al, { id: 'rtest2', join: 'and', fired: 0, on: true, lastBar: null });
      localStorage.setItem('skc-gp-alertas', JSON.stringify([al2])); window.dispatchEvent(new StorageEvent('storage', { key: 'skc-gp-alertas', newValue: JSON.stringify([al2]) }));
      await s(50); GPApp._onIndicators.forEach(f => f()); await s(100);
      const s2 = JSON.parse(localStorage.getItem('skc-gp-alertas') || '[]')[0] || {};
      out.ruleAnd = !s2.fired && s2.on === true;
      // linea de indicador: RSI cruza 50 (verificado contra los valores)
      const D = GPPanel._debug, bs = GP.bars, j = bs.length - 2, rs = GPApp.indOut('r1')[key];
      const v = t => { const x = rs.find(y => y.time === t); return x ? x.value : null; };
      const exp = v(bs[j - 1].time) <= 50 && v(bs[j].time) > 50;
      out.lineOk = D.ruleHit({ t: 'line', ind: 'r1', a: key, op: 'crossUp', lvl: 50 }, bs, j) === exp;
      out.lineAbove = D.ruleHit({ t: 'line', ind: 'r1', a: key, op: 'above', lvl: 50 }, bs, j) === (v(bs[j].time) > 50);
      // analisis: cifras contra un calculo a mano
      const S = GPAnalisis.stats([{ time: 0, open: 100, high: 110, low: 95, close: 105, volume: 10 }, { time: 3600, open: 105, high: 106, low: 90, close: 92, volume: 30 }, { time: 7200, open: 92, high: 120, low: 91, close: 118, volume: 20 }], 36e5);
      out.stats = { chgPct: +S.chgPct.toFixed(4), hi: S.hi, lo: S.lo, dd: +S.dd.toFixed(4), ru: +S.ru.toFixed(4), up: S.up, dn: S.dn, vol: S.vol };
      const rb = GPAnalisis.rebase([{ time: 0, close: 200 }, { time: 10, close: 220 }], [{ time: 0, close: 50 }, { time: 10, close: 40 }], 0);
      out.rebase = rb.data.map(x => x.value);
      document.querySelector('#gpAnaBtn').click(); await s(300);
      out.anaRows = document.querySelectorAll('#gpAnaBody .gp-ana-stats > div').length;
      return out;
    });
    check('Replay: el gráfico muestra solo hasta la vela elegida', r2.n > 50 && r2.n < 2000, r2.n);
    check('Replay: el RSI es el calculado SOLO con esas velas (sin futuro)', r2.rsiSame && r2.rsiLastT);
    check('Replay: la media de 4H no usa velas del futuro', r2.maNoFuture);
    check('Replay: avanzar / retroceder una vela', r2.n2 === r2.n + 1 && r2.n3 === r2.n, { n: r2.n, n2: r2.n2, n3: r2.n3 });
    check('Replay: reproducir avanza solo', r2.n4 > r2.n3, r2.n4);
    check('Replay: al salir vuelve todo el historial', r2.after > r2.n4, r2.after);
    check('Alerta con reglas (O): avisa una vez y se apaga', r2.ruleFired);
    check('Alerta con reglas (Y): no avisa si una condición no se cumple', r2.ruleAnd);
    check('Regla “línea de indicador cruza un nivel” coincide con los valores', r2.lineOk && r2.lineAbove);
    check('Análisis: variación, máximo, mínimo, caída y subida correctos', JSON.stringify(r2.stats) === JSON.stringify({ chgPct: 18, hi: 120, lo: 90, dd: 12.381, ru: 28.2609, up: 2, dn: 1, vol: 60 }), r2.stats);
    check('Comparar: rebase al ancla (200 × 40/50 = 160)', JSON.stringify(r2.rebase) === JSON.stringify([200, 160]), r2.rebase);
    check('Análisis: la ventana muestra las estadísticas', r2.anaRows >= 15, r2.anaRows);
    const fe = await frameErrs(pg);
    check('Replay / alertas / análisis: sin errores de consola', !errs.length && !fe.length, errs.concat(fe));
    await browser.close();
  }

  /* ================= 8) temas y tamanos ================= */
  if(va('temas')) for(const theme of ['azul', 'blanco', 'negro']){
    for(const vp of [{ width: 1400, height: 860, n: 'escritorio' }, { width: 390, height: 844, n: 'celular' }]){
      const { browser, pg, errs } = await open({ width: vp.width, height: vp.height }, Object.assign({}, BASE_ST, { theme, symbol: 'HLX:GOLD.P' }), null, vp.width < 500 ? { hasTouch: true, isMobile: true, deviceScaleFactor: 1 } : null);
      await sleep(2500);
      const o = await pg.evaluate(() => ({ over: document.documentElement.scrollWidth - innerWidth, theme: document.documentElement.dataset.gpTheme, bars: GP.bars.length }));
      check('Tema ' + theme + ' · ' + vp.n + ': sin desborde horizontal y con velas', o.over <= 0 && o.theme === theme && o.bars > 50, o);
      await pg.screenshot({ path: path.join(OUT, 'int-' + theme + '-' + vp.n + '.png') });
      if(vp.width >= 1000 && theme === 'blanco'){
        await pg.evaluate(() => { GPMulti.setLayout('4'); }); await sleep(6000);
        await pg.screenshot({ path: path.join(OUT, 'int-multi-blanco.png') });
      }
      if(vp.width < 500 && theme === 'azul'){
        await pg.evaluate(() => { GPMulti.setLayout('4'); }); await sleep(6000);
        const m = await pg.evaluate(() => ({ lay: GPMulti.layout(), n: Object.keys(GPMulti.frames()).length, over: document.documentElement.scrollWidth - innerWidth }));
        check('Celular: la cuadrícula de 4 se muestra como 2 paneles uno encima del otro', m.lay === '2v' && m.n === 2 && m.over <= 0, m);
        await pg.screenshot({ path: path.join(OUT, 'int-multi-celular.png') });
      }
      const fe = await frameErrs(pg);
      check('Tema ' + theme + ' · ' + vp.n + ': sin errores de consola', !errs.length && !fe.length, errs.concat(fe));
      await browser.close();
    }
  }

  /* ================= 9) TOTAL3, dominancias, datos macro y graficos combinados ================= */
  if(va('macro')){
    const { browser, pg, errs } = await open(null, BASE_ST);
    await sleep(2500);
    const r = await pg.evaluate(async () => {
      const s = ms => new Promise(r => setTimeout(r, ms)), out = {};
      const search = async (q, type) => {
        document.getElementById('gpSymBtn').click(); await s(300);
        if(type){ const b = document.querySelector('#gpSymTypes [data-st="' + type + '"]'); if(b && !b.classList.contains('is-on')) b.click(); }
        const inp = document.getElementById('gpSymInput'); inp.value = q; inp.dispatchEvent(new Event('input', { bubbles: true })); await s(900);
        const ids = [...document.querySelectorAll('#gpSymList .gp-ss-row')].map(x => x.dataset.id);
        if(type){ const b = document.querySelector('#gpSymTypes [data-st="' + type + '"]'); if(b && b.classList.contains('is-on')) b.click(); }
        GPApp.closeModal(document.getElementById('gpSymModal'));
        return ids;
      };
      for(const q of ['TOTAL3', 'BTC.D', 'OTHERS', 'usbcoi', 'nóminas', 'CPI', 'inflación']) out['q:' + q] = (await search(q)).slice(0, 3);
      out.macroChip = (await search('', 'macro')).slice(0, 40);
      out.fxRow = (await search('ETH.D/BTC.D'))[0];
      out.fxRow2 = (await search('(TOTAL3-CRYPTOCAP:USDT)/CRYPTOCAP:ETH'))[0];
      // abrir TOTAL3 estando en 1H: pasa a 1D, escala compacta
      GP.state.symbol = 'CCAP:TOTAL3'; GPApp.loadSymbol(); await s(2500);
      const b = GP.bars;
      out.total3 = { tf: GP.state.tf, n: b.length, last: b.length ? b[b.length - 1].close : null, lbl: document.getElementById('gpSymBtn').textContent };
      out.tfsDaily = [...document.querySelectorAll('#gpTfs [data-tf], #gpTfMenuList [data-tf]')].map(x => x.dataset.tf);
      out.fmt = (document.getElementById('gpDPrice') || {}).textContent || '';
      out.ficha = (document.getElementById('gpDetailBody') || {}).textContent || '';
      // semanal armado desde diario
      GP.state.tf = '1w'; GPApp.loadSymbol(); await s(1500); out.weekly = { tf: GP.state.tf, n: GP.bars.length };
      // formula de dominancias
      GP.state.symbol = out.fxRow; GP.state.tf = '1d'; GPApp.loadSymbol(); await s(3000);
      const fb = GP.bars; out.fx = { n: fb.length, last: fb.length ? fb[fb.length - 1].close : null, lbl: document.getElementById('gpSymBtn').textContent };
      // formula con resta y parentesis
      GP.state.symbol = out.fxRow2; GPApp.loadSymbol(); await s(3000);
      const f2 = GP.bars; out.fx2 = { n: f2.length, last: f2.length ? f2[f2.length - 1].close : null };
      // formula de precios en 1H (sin datos diarios)
      GP.state.symbol = 'FX:BINANCE:BTCUSDT/BINANCE:ETHUSDT'; GP.state.tf = '1h'; GPApp.loadSymbol(); await s(3000);
      const f3 = GP.bars; out.fx3 = { tf: GP.state.tf, n: f3.length, last: f3.length ? f3[f3.length - 1].close : null };
      out.tfsFx3 = [...document.querySelectorAll('#gpTfMenuList [data-tf]')].map(x => x.dataset.tf);
      // dato macro: inflacion anual calculada del CPI
      GP.state.symbol = 'MACRO:CPIYOY'; GP.state.tf = '1d'; GPApp.loadSymbol(); await s(2500);
      const mb = GP.bars; out.cpi = { n: mb.length, last: mb.length ? mb[mb.length - 1].close : null };
      GP.state.symbol = 'MACRO:NFP'; GPApp.loadSymbol(); await s(2000);
      out.nfp = GP.bars.slice(-2).map(x => x.close);
      GP.state.symbol = 'MACRO:PMI'; GPApp.loadSymbol(); await s(2000);
      out.pmi = { n: GP.bars.length, last: GP.bars.length ? GP.bars[GP.bars.length - 1].close : null };
      out.formula = window.GPDatos.Macro.canonical('eth.d / btc.d');
      return out;
    });
    const top = (q, id) => (r['q:' + q] || [])[0] === id;
    check('Buscar “TOTAL3” → capitalización TOTAL3', top('TOTAL3', 'CCAP:TOTAL3'), r['q:TOTAL3']);
    check('Buscar “BTC.D” → dominancia de Bitcoin', top('BTC.D', 'CCAP:BTCD'), r['q:BTC.D']);
    check('Buscar “OTHERS”', top('OTHERS', 'CCAP:OTHERS'), r['q:OTHERS']);
    check('Buscar “usbcoi” → PMI manufacturero', top('usbcoi', 'MACRO:PMI'), r['q:usbcoi']);
    check('Buscar “nóminas” → nóminas no agrícolas', (r['q:nóminas'] || []).includes('MACRO:NFP'), r['q:nóminas']);
    check('Buscar “CPI” → CPI', (r['q:CPI'] || []).some(x => /^MACRO:CPI/.test(x)), r['q:CPI']);
    check('Filtro “Economía” solo muestra datos macro', r.macroChip.length >= 20 && r.macroChip.every(x => /^MACRO:/.test(x)), r.macroChip.length);
    check('Escribir una fórmula ofrece el gráfico combinado', r.fxRow === 'FX:CRYPTOCAP:ETH.D/CRYPTOCAP:BTC.D', r.fxRow);
    check('Fórmula normalizada (ETH.D/BTC.D = CRYPTOCAP:ETH.D/CRYPTOCAP:BTC.D)', r.formula === 'CRYPTOCAP:ETH.D/CRYPTOCAP:BTC.D', r.formula);
    const dEnd = Math.floor((NOW - D0) / DAYMS);
    const near = (a, b) => a != null && Math.abs(a - b) / Math.abs(b) < 1e-6;
    check('TOTAL3 abre en 1D (datos diarios) con todo su historial', r.total3.tf === '1d' && r.total3.n > 1000, r.total3);
    check('TOTAL3: último cierre = el dato guardado', near(r.total3.last, ccVal('TOTAL3', dEnd)), { v: r.total3.last });
    check('Datos diarios: no se ofrecen 1m, 5m, 1H ni 4H', r.tfsDaily.includes('1d') && r.tfsDaily.includes('1w') && !r.tfsDaily.some(t => ['1m', '5m', '15m', '1h', '4h'].includes(t)), r.tfsDaily);
    check('Gráfico de precios: vuelven las temporalidades cortas', ['1m', '1h', '4h'].every(t => r.tfsFx3.includes(t)), r.tfsFx3);
    check('Precio en formato corto (T / B)', /[TB]$/.test(r.fmt), r.fmt);
    check('Ficha del dato: fuente y frecuencia', /Ficha del dato/.test(r.ficha) && /TradingView/.test(r.ficha) && /Diaria/.test(r.ficha), r.ficha.slice(0, 160));
    check('Semanal armado desde el diario', r.weekly.tf === '1w' && r.weekly.n > 100, r.weekly);
    check('ETH.D/BTC.D: cada vela = ETH.D ÷ BTC.D', r.fx.n > 1000 && near(r.fx.last, ccVal('ETH.D', dEnd) / ccVal('BTC.D', dEnd)), r.fx);
    const usdt = ccVal('USDT.D', dEnd) * ccVal('TOTAL', dEnd) / 100;
    check('(TOTAL3 − USDT) ÷ ETH con paréntesis', near(r.fx2.last, (ccVal('TOTAL3', dEnd) - usdt) / ccVal('ETH', dEnd)), r.fx2);
    check('Fórmula de precios en 1H (BTCUSDT ÷ ETHUSDT ≈ 30)', r.fx3.tf === '1h' && r.fx3.n > 200 && Math.abs(r.fx3.last - 30) < 0.01, r.fx3);
    check('Inflación anual calculada del CPI (1.003^12 − 1 = 3.66 %)', r.cpi.n > 40 && Math.abs(r.cpi.last - (Math.pow(1.003, 12) - 1) * 100) < 0.01, r.cpi);
    check('Nóminas: empleos creados en el mes (cambio)', r.nfp.length === 2 && r.nfp.every(v => v === 110 || v === 190), r.nfp);
    check('PMI (USBCOI) con su historial', r.pmi.n > 40 && r.pmi.last > 40 && r.pmi.last < 60, r.pmi);
    await pg.screenshot({ path: path.join(OUT, 'int-macro.png') });
    const fe = await frameErrs(pg);
    check('Datos del sitio y fórmulas: sin errores de consola', !errs.length && !fe.length, errs.concat(fe));
    await browser.close();
  }

  const bad = results.filter(r => !r.ok);
  console.log('\n' + (results.length - bad.length) + ' de ' + results.length + ' pruebas OK');
  process.exit(bad.length ? 1 : 0);
})().catch(e => { console.error(e); process.exit(1); });
