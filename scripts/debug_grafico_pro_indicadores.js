// Diagnostico: RSI con divergencias y Marea del Cazador en el sitio REAL (datos de verdad),
// computador y celular. Imprime capturas JPEG en base64 entre marcas IMG para revisarlas.
const { chromium, devices } = require('playwright');
const STATE = { symbol: 'BINANCE:BTCUSDT', tf: '1h', type: 'candles', scale: 'normal',
  indicators: [{ id: 'vol', type: 'vol', params: {} }, { id: 'smc1', type: 'smc', params: {} }, { id: 'ma1', type: 'mas', params: { lines: [{ on: true, type: 'EMA', len: 21, tf: 'chart', color: '#5b8def', fill: true }, { on: true, type: 'EMA', len: 200, tf: 'chart', color: '#2962ff', fill: false }, { on: true, type: 'SMA', len: 50, tf: '1d', color: '#f5c542', fill: false }, { on: true, type: 'HMA', len: 55, tf: 'chart', color: '#e040fb', fill: false }] } },  { id: 'r1', type: 'rsi', params: {} }] };
async function shot(page, name){
  const b = (await page.screenshot({ type: 'jpeg', quality: 55 })).toString('base64');
  console.log('IMG ' + name + ' START');
  for(let i = 0; i < b.length; i += 8000) console.log('IMGDATA ' + b.slice(i, i + 8000));
  console.log('IMG ' + name + ' END');
}
(async () => {
  const browser = await chromium.launch();
  const cases = [['desk', { viewport: { width: 1400, height: 900 } }], ['cel', { ...devices['iPhone 13'] }]];
  for(const [name, opts] of cases){
    const ctx = await browser.newContext(opts);
    await ctx.addInitScript(s => { if(!sessionStorage.getItem('x')){ localStorage.setItem('skc-gp-estado-v1', s); sessionStorage.setItem('x', 1); } }, JSON.stringify(STATE));
    const page = await ctx.newPage();
    const errors = [];
    page.on('pageerror', e => errors.push('pageerror: ' + e.message));
    page.on('console', m => { if(m.type() === 'error' || m.type() === 'warning') errors.push(m.type() + ': ' + m.text().slice(0, 200)); });
    for(let k = 0; k < 20; k++){
      await page.goto('https://juanskillcash.com/herramientas/grafico-pro?v=' + Date.now(), { waitUntil: 'domcontentloaded' });
      await page.waitForTimeout(14000);
      if(await page.evaluate(() => [...document.styleSheets].some(s => (s.href || '').includes('grafico-pro.css?v=2ecd3912')))) break;
      console.log('aun version vieja, espero...'); await page.waitForTimeout(20000);
    }
    const info = await page.evaluate(() => ({
      sym: GP.state.symbol, tf: GP.state.tf, bars: GP.bars.length, panes: GP.chart.panes().length,
      paneH: GP.chart.panes().map(p => Math.round(p.getHeight())),
      legends: [...document.querySelectorAll('#gpPaneLegends > *, #gpLegend [data-ind]')].map(e => e.innerText.replace(/\n/g, ' ').slice(0, 140)),
      overlay: document.getElementById('gpOverlay').hidden ? '' : document.getElementById('gpOverlay').innerText,
      overflow: document.documentElement.scrollWidth > innerWidth,
    }));
    console.log(name, 'INFO', JSON.stringify(info));
    await shot(page, name + '-grafico');
    for(const id of ['ma1', 'r1']){
      const gear = page.locator('[data-ind="' + id + '"] button[data-act="edit"]').first();
      if(!(await gear.count())){ console.log(name, id, 'sin rueda'); continue; }
      await gear.click({ force: true }); await page.waitForTimeout(800);
      await shot(page, name + '-' + id + '-entradas');
      const st = page.locator('#gpSetForm [data-tab="style"]');
      if(await st.count()){ await st.click(); await page.waitForTimeout(500); await shot(page, name + '-' + id + '-estilo'); }
      const vi = page.locator('#gpSetForm [data-tab="vis"]');
      if(await vi.count()){ await vi.click(); await page.waitForTimeout(500); await shot(page, name + '-' + id + '-visib'); }
      await page.keyboard.press('Escape'); await page.waitForTimeout(300);
      if(!(await page.locator('#gpSetModal').isHidden())) await page.click('#gpSetModal', { position: { x: 3, y: 3 } });
    }
    // velocidad al cambiar de temporalidad (la vuelta a una ya vista debe ser casi instantanea)
    for(const tf of ['1h', '15m', '1d', '4h', '1h', '15m']){
      const before = await page.evaluate(() => GP.bars[GP.bars.length - 1].time - GP.bars[GP.bars.length - 2].time);
      const t0 = Date.now(); let ov = false;
      await page.evaluate(tf => { const b = document.querySelector('#gpTfs [data-tf="' + tf + '"]'); b.dispatchEvent(new PointerEvent('pointerdown', { bubbles: true })); b.click(); }, tf);
      for(let i = 0; i < 300; i++){
        const r = await page.evaluate(() => ({ step: GP.bars[GP.bars.length - 1].time - GP.bars[GP.bars.length - 2].time, ov: !document.getElementById('gpOverlay').hidden }));
        if(r.ov) ov = true;
        if(r.step !== before) break;
        await page.waitForTimeout(25);
      }
      const ms = Date.now() - t0;
      await page.waitForTimeout(2500);
      console.log(name, 'CAMBIO', tf, ms + 'ms', 'letrero:', ov, 'barras:', await page.evaluate(() => GP.bars.length));
    }
    // otro par y temporalidad: Bitget ETH 15m
    await page.evaluate(() => { GP.state.symbol = 'BITGET:ETHUSDT.P'; GP.state.tf = '15m'; GP.loadSymbol(); });
    await page.waitForTimeout(9000);
    console.log(name, 'ETH 15m', JSON.stringify(await page.evaluate(() => ({ bars: GP.bars.length, overlay: document.getElementById('gpOverlay').hidden ? '' : document.getElementById('gpOverlay').innerText }))));
    await shot(page, name + '-eth15m');
    console.log(name, 'ERRORES', JSON.stringify(errors.filter(e => !/unload is not allowed/.test(e)).slice(0, 15)));
    await ctx.close();
  }
  await browser.close(); process.exit(0);
})();
