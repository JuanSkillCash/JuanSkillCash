// Grafico Pro PUBLICADO con datos reales (solo lectura): segundos en vivo en cada exchange que los ofrece, tipos de grafico y 9 a la vez.
const { chromium } = require('playwright');
(async () => {
  const browser = await chromium.launch();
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
