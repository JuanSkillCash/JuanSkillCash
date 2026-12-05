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
      await page.click('#gpSymBtn');
      await page.fill('#gpSymInput', 'oro');
      await page.waitForTimeout(4000);
      console.log('buscar oro:', (await page.innerText('#gpSymList')).replace(/\n/g, ' | ').slice(0, 300));
      await page.click('#gpSymList [data-id="BITUNIX:XAUUSDT.P"]');
      await page.waitForTimeout(5000);
      console.log('oro:', await page.evaluate(() => [GP.bars.length, GP.bars[GP.bars.length - 1].close, document.getElementById('gpOverlay').innerText]));
      await page.evaluate(() => { GP.state.symbol = 'BINANCE:ETHUSDT'; GP.loadSymbol(); });
      await page.waitForTimeout(5000);
      console.log('binance spot ETH:', await page.evaluate(() => [GP.bars.length, GP.bars[GP.bars.length - 1].close, document.getElementById('gpOverlay').innerText]));
    }
    await page.screenshot({ path: 'grafico-pro-' + name + '.png' });
  }
  await browser.close();
})();
