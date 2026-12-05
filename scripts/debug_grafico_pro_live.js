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
  await browser.close();
})();
