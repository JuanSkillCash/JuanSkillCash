// Diagnostico (dic-2026): abre el Grafico Pro de ESTA rama (servido en local) con cada exchange nuevo
// y reporta si cargan velas, si llegan velas en vivo, si carga historial viejo, la lista y el detalle.
// Solo lectura. Corre en .github/workflows/debug-grafico-pro-exchanges.yml (robots en EE. UU.).
const { chromium } = require('playwright');
const BASE = 'http://localhost:8080/herramientas/grafico-pro.html';
const SYMS = [
  ['OKX:BTCUSDT', '1h'], ['OKXF:BTCUSDT.P', '15m'], ['COINBASE:BTCUSD', '1h'], ['COINBASE:BTCUSD', '1M'], ['KRAKEN:BTCUSD', '4h'],
  ['BITSTAMP:BTCUSD', '1d'], ['GATE:BTCUSDT', '1h'], ['GATEF:BTCUSDT.P', '1h'], ['HTX:BTCUSDT', '1h'], ['CDC:BTCUSD', '1h'], ['CDCF:BTCUSD.P', '5m'],
  ['BITGETS:BTCUSDT', '1h'],
];
(async () => {
  const browser = await chromium.launch();
  const ctx = await browser.newContext({ viewport: { width: 1400, height: 860 } });
  await ctx.addInitScript(() => {
    if(!localStorage.getItem('skc-gp-estado-v1')) localStorage.setItem('skc-gp-estado-v1', JSON.stringify({ watchlist: ['OKX:BTCUSDT', 'OKXF:ETHUSDT.P', 'COINBASE:BTCUSD', 'KRAKEN:ETHUSD', 'BITSTAMP:BTCUSD', 'GATE:SOLUSDT', 'GATEF:BTCUSDT.P', 'HTX:BTCUSDT', 'CDC:BTCUSD', 'CDCF:BTCUSD.P'] }));
  });
  const page = await ctx.newPage();
  const errors = [];
  page.on('pageerror', e => errors.push('pageerror: ' + e.message));
  page.on('console', m => { if (m.type() === 'error' || m.type() === 'warning') errors.push(m.type() + ': ' + m.text().slice(0, 200)); });
  for (const [sym, tf] of SYMS) {
    errors.length = 0;
    await page.goto(BASE + '?s=' + sym + '&tf=' + tf, { waitUntil: 'domcontentloaded' });
    await page.waitForTimeout(8000);
    const snap = () => page.evaluate(() => {
      const b = GP.bars, L = b[b.length - 1];
      return { n: b.length, first: b[0] ? new Date(b[0].time * 1000).toISOString().slice(0, 16) : null,
        last: L ? new Date(L.time * 1000).toISOString().slice(0, 16) + ' c=' + L.close + ' v=' + (+L.volume).toFixed(3) : null };
    });
    const a = await snap();
    await page.waitForTimeout(12000);
    const b = await snap();
    await page.evaluate(() => GP.chart.timeScale().scrollToPosition(-GP.bars.length, false));
    await page.waitForTimeout(6000);
    const c = await snap();
    const info = await page.evaluate(() => ({
      overlay: document.getElementById('gpOverlay').hidden ? '' : document.getElementById('gpOverlay').innerText,
      perp: document.getElementById('gpPerp').hidden ? '' : document.getElementById('gpPerp').innerText.replace(/\n/g, ' '),
      detail: document.getElementById('gpDetailBody').innerText.replace(/\n/g, ' | ').slice(0, 420),
    }));
    console.log('\n=== ' + sym + ' ' + tf + ' ===');
    console.log('inicio  ', JSON.stringify(a));
    console.log('+12s    ', JSON.stringify(b), a.last !== b.last ? 'EN VIVO OK' : 'SIN CAMBIO EN VIVO');
    console.log('historia', JSON.stringify(c), c.n > b.n ? 'HISTORIAL OK (+' + (c.n - b.n) + ')' : 'sin mas historial');
    console.log('info    ', JSON.stringify(info));
    console.log('errores ', JSON.stringify(errors.slice(0, 8)));
  }
  // lista de seguimiento con todos los exchanges nuevos
  await page.waitForTimeout(6000);
  console.log('\n=== LISTA ===');
  console.log(await page.evaluate(() => [...document.querySelectorAll('#gpWatchList .gp-w-row')].map(r => r.innerText.replace(/\n/g, ' ')).join('\n')));
  await page.screenshot({ path: 'grafico-pro-lista.png' });
  // buscador
  await page.click('#gpChart', { position: { x: 400, y: 300 } });
  await page.keyboard.type('btc');
  await page.waitForTimeout(9000);
  console.log('\n=== BUSCADOR "btc" ===');
  console.log(await page.evaluate(() => [...document.querySelectorAll('#gpSymList .gp-ss-row')].slice(0, 12).map(r => r.innerText.replace(/\n/g, ' ')).join('\n')));
  console.log(await page.evaluate(() => [...document.querySelectorAll('#gpSymList .gp-muted')].map(x => x.innerText).join(' / ')));
  const more = await page.$('.gp-ss-more');
  if (more) { await more.click(); await page.waitForTimeout(500); }
  await page.screenshot({ path: 'grafico-pro-buscador.png' });
  console.log(await page.evaluate(() => [...document.querySelectorAll('#gpSymList .gp-ss-subrow')].map(r => r.innerText.replace(/\n/g, ' ')).join('\n')));
  console.log('errores finales', JSON.stringify(errors.slice(0, 10)));
  await browser.close();
})();
