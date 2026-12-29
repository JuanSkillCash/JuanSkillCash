// Abre el Grafico Pro PUBLICADO con datos reales y reporta que cargo (diagnostico, solo lectura).
const { chromium } = require('playwright');
(async () => {
  const browser = await chromium.launch();
  for (const [name, vp] of [['escritorio', { width: 1400, height: 860 }], ['celular', { width: 390, height: 780 }]]) {
    const page = await browser.newPage({ viewport: vp });
    const errors = [];
    page.on('pageerror', e => errors.push('pageerror: ' + e.message));
    page.on('console', m => { if (m.type() === 'error' || m.type() === 'warning') errors.push(m.type() + ': ' + m.text()); });
    await page.goto('https://juanskillcash.com/herramientas/grafico-pro?s=BITUNIX:SOLUSDT.P&tf=15m&v=' + Date.now(), { waitUntil: 'domcontentloaded' });
    await page.waitForTimeout(9000);
    const r = await page.evaluate(() => ({
      bars: window.GP ? GP.bars.length : null,
      first: window.GP && GP.bars[0] ? new Date(GP.bars[0].time * 1000).toISOString() : null,
      last: window.GP && GP.bars.length ? GP.bars[GP.bars.length - 1] : null,
      lastIso: window.GP && GP.bars.length ? new Date(GP.bars[GP.bars.length - 1].time * 1000).toISOString() : null,
      overlay: document.getElementById('gpOverlay').hidden ? '' : document.getElementById('gpOverlay').innerText,
      legend: document.getElementById('gpLegend').innerText.replace(/\n/g, ' | '),
      perp: document.getElementById('gpPerp').innerText.replace(/\n/g, ' '),
      watch: document.getElementById('gpWatchList').innerText.replace(/\n/g, ' ').slice(0, 400),
      title: document.title,
      overflow: document.documentElement.scrollWidth > window.innerWidth,
    }));
    console.log('=== ' + name + ' ===');
    console.log(JSON.stringify(r, null, 1));
    console.log('errores:', JSON.stringify(errors));
    if (name === 'escritorio') {
      // cambiar de temporalidad rapido varias veces (asi Juan vio "request too frequently")
      for (const tf of ['1m', '5m', '15m', '1h', '4h', '1d', '4h', '1h']) {
        await page.click('#gpTfs [data-tf="' + tf + '"]');
        await page.waitForTimeout(1200);
      }
      await page.waitForTimeout(6000);
      console.log('tras cambiar temporalidades:', JSON.stringify(await page.evaluate(() => ({ tf: GP.state.tf, bars: GP.bars.length,
        overlay: document.getElementById('gpOverlay').hidden ? '' : document.getElementById('gpOverlay').innerText }))));
      await page.click('#gpSymBtn');
      await page.fill('#gpSymInput', 'oro');
      await page.waitForTimeout(4000);
      console.log('buscar oro:', (await page.innerText('#gpSymList')).replace(/\n/g, ' | ').slice(0, 300));
      await page.click('#gpSymList [data-id="BITUNIX:XAUUSDT.P"]');
      await page.waitForTimeout(5000);
      console.log('oro:', await page.evaluate(() => [GP.bars.length, GP.bars[GP.bars.length - 1].close, document.getElementById('gpOverlay').innerText]));
      // Bybit y Bitget: ¿se pueden pedir velas directo desde el navegador (CORS)?
      const home = await browser.newPage();
      await home.goto('https://juanskillcash.com/?v=' + Date.now(), { waitUntil: 'domcontentloaded' });
      const cors = await home.evaluate(async () => {
        const urls = {
          bybit: 'https://api.bybit.com/v5/market/kline?category=linear&symbol=BTCUSDT&interval=60&limit=3',
          bybitTickers: 'https://api.bybit.com/v5/market/tickers?category=linear&symbol=BTCUSDT',
          bitget: 'https://api.bitget.com/api/v2/mix/market/candles?symbol=BTCUSDT&productType=usdt-futures&granularity=1H&limit=3',
          bitgetContracts: 'https://api.bitget.com/api/v2/mix/market/contracts?productType=usdt-futures',
        };
        const out = {};
        for (const [k, u] of Object.entries(urls)) {
          try { const r = await fetch(u); const t = await r.text(); out[k] = r.status + ' ' + t.slice(0, 260); }
          catch (e) { out[k] = 'FALLO (CORS o red): ' + e.message; }
        }
        return out;
      });
      await home.close();
      console.log('CORS bybit/bitget:', JSON.stringify(cors, null, 1));
      for (const sid of ['BITGET:SOLUSDT.P', 'BITGET:XAUUSDT.P', 'BYBIT:BTCUSDT.P']) {
        await page.evaluate(s => { GP.state.symbol = s; GP.state.tf = s.startsWith('BITGET:SOL') ? '1d' : '1h'; GP.loadSymbol(); }, sid);
        await page.waitForTimeout(9000);
        console.log(sid + ':', JSON.stringify(await page.evaluate(() => ({ tf: GP.state.tf, bars: GP.bars.length,
          last: GP.bars.length ? GP.bars[GP.bars.length - 1] : null, header: document.getElementById('gpSymBtn').innerText.replace(/\n/g, ' '),
          perp: document.getElementById('gpPerp').hidden ? '' : document.getElementById('gpPerp').innerText.replace(/\n/g, ' '),
          overlay: document.getElementById('gpOverlay').hidden ? '' : document.getElementById('gpOverlay').innerText }))));
      }
      await page.evaluate(() => { GP.state.symbol = 'BINANCE:ETHUSDT'; GP.loadSymbol(); });
      await page.waitForTimeout(5000);
      console.log('binance spot ETH:', await page.evaluate(() => [GP.bars.length, GP.bars[GP.bars.length - 1].close, document.getElementById('gpOverlay').innerText]));
    }
    await page.screenshot({ path: 'grafico-pro-' + name + '.png' });
  }
  // spot de Bitget: accion tokenizada (Apple) en 2H (armada con velas de 1H)
  try {
    const sp = await browser.newPage({ viewport: { width: 1400, height: 860 } });
    const sperr = []; sp.on('pageerror', e => sperr.push(e.message));
    for(let i = 0; i < 20; i++){
      await sp.goto('https://juanskillcash.com/herramientas/grafico-pro?s=BITGETS:RAAPLUSDT&tf=2h&v=' + Date.now(), { waitUntil: 'domcontentloaded' });
      await sp.waitForTimeout(9000);
      const ok = await sp.evaluate(() => window.GP && GP.state.symbol === 'BITGETS:RAAPLUSDT');
      if(ok) break; console.log('SPOT: aun version vieja, espero...'); await sp.waitForTimeout(20000);
    }
    await sp.waitForTimeout(6000);
    console.log('SPOT rAAPL:', JSON.stringify(await sp.evaluate(() => ({ bars: GP.bars.length, step: GP.bars.length > 1 ? GP.bars[1].time - GP.bars[0].time : null, last: GP.bars.length ? GP.bars[GP.bars.length - 1].close : null, overlay: document.getElementById('gpOverlay').hidden ? '' : document.getElementById('gpOverlay').innerText, perp: document.getElementById('gpPerp').hidden, btn: document.getElementById('gpSymBtn').innerText.replace(/\n/g, ' ') }))), 'errores:', JSON.stringify(sperr));
    await sp.click('#gpSymBtn'); await sp.fill('#gpSymInput', 'google'); await sp.waitForTimeout(6000);
    console.log('SPOT buscar google:', (await sp.innerText('#gpSymList')).replace(/\n/g, ' | ').slice(0, 400));
  } catch(e){ console.log('SPOT fallo:', e.message); }
  // respaldo TradingView (indices/divisas): esperar a que aparezca su iframe
  try {
    const tvp = await browser.newPage({ viewport: { width: 1400, height: 860 } });
    const tverr = [];
    tvp.on('console', m => { if(m.type() === 'error') tverr.push(m.text().slice(0, 200)); });
    // esperar a que GitHub Pages sirva la version nueva
    for(let i = 0; i < 20; i++){
      await tvp.goto('https://juanskillcash.com/herramientas/grafico-pro?tv=FX:EURUSD&v=' + Date.now(), { waitUntil: 'domcontentloaded' });
      await tvp.waitForTimeout(8000);
      if(await tvp.evaluate(() => document.body.classList.contains('gp-tv-mode'))) break;
      console.log('TV: aun version vieja, espero...'); await tvp.waitForTimeout(20000);
    }
    const r = await tvp.evaluate(() => { const f = document.querySelector('#gpTv iframe'); const b = f && f.getBoundingClientRect(); return { iframe: !!f, src: f ? f.src.slice(0, 80) : '', w: b && b.width, h: b && b.height }; });
    console.log('TV EURUSD:', JSON.stringify(r), 'errores:', JSON.stringify(tverr.filter(e => !/tradingview/i.test(e) || /Content Security|Refused/i.test(e)).slice(0, 5)));
    await tvp.screenshot({ path: 'tv-live.png' });
  } catch(e){ console.log('TV fallo:', e.message); }
  // arreglos del 29-dic-2026: segundos EN VIVO en cada exchange que los ofrece, Renko, zona horaria y 9 graficos a la vez
  const U = q => 'https://juanskillcash.com/herramientas/grafico-pro?' + q + '&v=' + Date.now(), nueva = async () => { const p = await browser.newPage({ viewport: { width: 1400, height: 860 } }), e = []; p.on('pageerror', x => e.push(x.message)); await p.addInitScript(() => localStorage.setItem('skc-gp-guia', '1')); return { p, e }; };
  await Promise.all([['BINANCE:BTCUSDT', '1s'], ['BINANCE:BTCUSDT', '30s'], ['OKX:BTCUSDT', '1s'], ['OKX:BTCUSDT', '15s'], ['GATE:BTCUSDT', '10s'], ['GATE:BTCUSDT', '30s'], ['BINANCE:BTCUSDT', '45m']].map(async ([s, tf]) => {
    const { p, e } = await nueva(); await p.goto(U('s=' + s + '&tf=' + tf), { waitUntil: 'domcontentloaded' }); await p.waitForTimeout(12000);
    const m = () => p.evaluate(() => ({ tf: GP.state.tf, n: GP.bars.length, t: GP.bars.length ? GP.bars.at(-1).time : 0, atraso: GP.bars.length ? Math.round(Date.now() / 1000 - GP.bars.at(-1).time) : null })), a = await m(); await p.waitForTimeout(35000); const z = await m();
    console.log('SEGUNDOS ' + s + ' ' + tf + ' -> ' + JSON.stringify({ antes: a, despues: z, velasNuevas: z.t - a.t, errores: e })); await p.close(); }));
  { const { p, e } = await nueva(); await p.goto(U('s=BINANCE:BTCUSDT&tf=1h'), { waitUntil: 'domcontentloaded' }); await p.waitForFunction(() => window.GP && GP.bars.length > 100, null, { timeout: 30000 });
    for (const t of ['renko', 'range', 'lb', 'kagi', 'pnf', 'volcandles', 'baseline', 'columns']) { await p.evaluate(t => GPApp.ponTipo(t), t); await p.waitForTimeout(1200); console.log('TIPO ' + t + ' -> ' + await p.evaluate(() => GP.bars.length + ' piezas de ' + GPApp.reales.bars().length + ' velas')); if (t === 'renko') await p.screenshot({ path: 'grafico-pro-renko.png' }); }
    await p.evaluate(() => { GPApp.ponTipo('candles'); GPMulti.setLayout('9'); }); const t0 = Date.now(); await p.waitForFunction(() => Object.values(GPMulti.frames()).filter(f => { try { return f.contentWindow.GP.bars.length > 0; } catch (x) { return false; } }).length === 9, null, { timeout: 40000 }).catch(() => e.push('no abrieron los 9')); console.log('NUEVE GRAFICOS en ' + (Date.now() - t0) + ' ms, errores ' + JSON.stringify(e)); await p.waitForTimeout(2000); await p.screenshot({ path: 'grafico-pro-nueve.png' }); }
  await browser.close();
})();
