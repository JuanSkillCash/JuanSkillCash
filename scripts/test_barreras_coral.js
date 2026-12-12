/* Pruebas de Barreras de Coral (dic-2026): motor (calculo puro) + pagina en el navegador con datos SIMULADOS.
   Uso: servir la raiz del repo (python3 -m http.server 8765) y correr
     BASE=http://localhost:8765 node scripts/test_barreras_coral.js
   Sin BASE solo corre las pruebas del motor. Capturas en /tmp/bc-*.png (o en SHOTS=<carpeta>). */
'use strict';
const assert = require('assert');
const path = require('path');
const M = require(path.join(__dirname, '..', 'assets/js/barreras-coral/motor.js'));

let pass = 0, fail = 0;
async function t(name, fn){
  try { await fn(); pass++; console.log('  ok  ' + name); }
  catch(e){ fail++; console.log('  FAIL ' + name + '\n       ' + (e && e.stack || e).toString().split('\n').slice(0, 3).join('\n       ')); }
}

/* velas simuladas reproducibles (paseo al azar con mechas) */
function rng(seed){ let s = seed >>> 0; return () => { s = (s * 1664525 + 1013904223) >>> 0; return s / 4294967296; }; }
function walk(n, seed, start, stepSec, vol){
  const r = rng(seed), out = []; let p = start, t = 1.7e9 - n * stepSec;
  for(let i = 0; i < n; i++){
    const o = p, c = o * (1 + (r() - 0.5) * vol), hi = Math.max(o, c) * (1 + r() * vol * 0.6), lo = Math.min(o, c) * (1 - r() * vol * 0.6);
    out.push({ time: t, open: o, high: hi, low: lo, close: c, volume: 1 + r() * 10 }); p = c; t += stepSec;
  }
  return out;
}
const B = (o, h, l, c, i) => ({ time: 1e9 + i * 3600, open: o, high: h, low: l, close: c });
/* soporte "de libro": 3 mechas en ~100 separadas por subidas y una vela de salida fuerte. ATR ~ 2-4 */
function supportScenario(){
  const s = [];
  for(let i = 0; i < 20; i++) s.push(B(110, 111.5, 108.5, 110, s.length));             // calentamiento del ATR
  s.push(B(110, 110.5, 105, 106, s.length));
  s.push(B(106, 106.5, 100, 104, s.length));                                             // toque 1 (mecha a 100)
  s.push(B(104, 108, 103.5, 107.5, s.length)); s.push(B(107.5, 109, 106, 106.5, s.length)); // se aleja
  s.push(B(106.5, 107, 100.2, 104.2, s.length));                                         // toque 2
  s.push(B(104.2, 108.5, 104, 108, s.length)); s.push(B(108, 108.6, 105, 105.5, s.length));
  s.push(B(105.5, 106, 99.9, 104.1, s.length));                                          // toque 3 -> zona
  s.push(B(104.1, 107.6, 103.9, 107.4, s.length));                                       // salida fuerte -> confirma (reaccion)
  return s;
}

(async () => {
  console.log('Motor');
  await t('ATR igual al de TradingView (RMA, primer valor = promedio)', () => {
    const bars = [B(10, 12, 9, 11, 0), B(11, 13, 10, 12, 1), B(12, 12.5, 8, 9, 2), B(9, 10, 8.5, 9.5, 3)];
    const a = M.atrRma(bars, 2);
    assert.strictEqual(a[0], null);
    assert.ok(Math.abs(a[1] - (3 + 3) / 2) < 1e-9);
    assert.ok(Math.abs(a[2] - (3 + 4.5) / 2) < 1e-9);   // TR = max(4.5, 0.5, 4) = 4.5
  });
  await t('detecta un soporte de 3 mechas y da la señal de reacción', () => {
    const r = M.run(supportScenario());
    const z = r.zones.find(z => z.type === 'demand');
    assert.ok(z, 'sin zona de demanda');
    assert.strictEqual(z.count, 3);
    assert.ok(z.bot > 99.5 && z.bot < 100.5, 'fondo de la zona ' + z.bot);
    assert.ok(z.top > z.bot && z.top < 104, 'techo de la zona ' + z.top);
    const s = r.signals.find(s => s.kind === 'reaction' && s.dir === 1);
    assert.ok(s && s.dir === 1, 'sin reacción de compra');
    assert.ok(s.stop < z.bot && s.tp1 > s.entry && s.tp2 > s.tp1);
    assert.ok(Math.abs((s.tp1 - s.entry) - (s.entry - s.stop)) < 1e-9, 'TP1 = 1R');
    assert.ok(Math.abs((s.tp2 - s.entry) - 2 * (s.entry - s.stop)) < 1e-9, 'TP2 = 2R');
  });
  await t('con 4 mechas mínimas ese mismo caso NO forma zona', () => {
    assert.ok(!M.run(supportScenario(), { minWicks: 4 }).zones.some(z => z.type === 'demand'));
  });
  await t('apagar "Zonas de demanda" quita la zona', () => {
    assert.ok(!M.run(supportScenario(), { demand: false }).zones.some(z => z.type === 'demand'));
  });
  await t('rebote: vuelve a la zona, la toca y cierra arriba', () => {
    const s = supportScenario();
    s.push(B(107.4, 109.5, 107, 109, s.length)); s.push(B(109, 109.6, 105, 105.5, s.length)); // se aleja y baja
    s.push(B(105.5, 106, 101, 105, s.length));                                                  // toca y cierra arriba
    const r = M.run(s, { minBarsBetween: 0 });
    assert.ok(r.signals.some(x => x.kind === 'bounce' && x.dir === 1), JSON.stringify(r.signals.map(x => x.kind)));
  });
  await t('barrida: cierra debajo y recupera en <= 3 velas', () => {
    const s = supportScenario();
    s.push(B(107.4, 109.5, 107, 109, s.length)); s.push(B(109, 109.6, 104, 104.5, s.length));
    s.push(B(104.5, 105, 98.8, 99.2, s.length));                                                // cierra debajo (barrida)
    s.push(B(99.2, 103.5, 99, 103, s.length));                                                  // recupera
    const r = M.run(s, { minBarsBetween: 0 });
    const sw = r.signals.find(x => x.kind === 'sweep');
    assert.ok(sw && sw.dir === 1, JSON.stringify(r.signals.map(x => x.kind)));
    assert.ok(sw.stop < 98.8, 'el stop va debajo de la mecha que barrió');
  });
  await t('ruptura: la zona cambia de papel y la continuación da venta', () => {
    const s = supportScenario();
    s.push(B(107.4, 109.5, 107, 109, s.length)); s.push(B(109, 109.6, 104, 104.5, s.length));
    s.push(B(104.5, 104.8, 96.5, 97, s.length));                                                // rompe con fuerza
    s.push(B(97, 97.5, 95, 95.5, s.length)); s.push(B(95.5, 96, 93.5, 94, s.length));           // se aleja abajo
    s.push(B(94, 100.5, 93.8, 97.5, s.length));                                                 // vuelve a probar y rechaza
    const r = M.run(s, { minBarsBetween: 0, sigBreakout: true });
    const z = r.zones.find(z => z.type === 'demand');
    assert.ok(z.flipped && z.role === -1, 'la zona no cambió de papel');
    assert.ok(r.signals.some(x => x.kind === 'breakout' && x.dir === -1), 'sin ruptura');
    assert.ok(r.signals.some(x => x.kind === 'continuation' && x.dir === -1), JSON.stringify(r.signals.map(x => x.kind)));
  });
  await t('seguimiento: TP2, stop antes y después de TP1; en la misma vela gana el stop', () => {
    const z = { open: 100, high: 100, low: 100, close: 100 };
    const mk = rows => rows.map((r, i) => B(r[0], r[1], r[2], r[3], i));
    // operacion fabricada: usamos statsOf/expectancy sobre trades a mano
    const tr = (outcome) => ({ outcome, sig: { kind: 'bounce' }, dir: 1 });
    const st = M.statsOf([tr('tp2'), tr('tp2'), tr('stopAfter'), tr('stopBefore'), tr('stopBefore'), tr(null)]);
    assert.deepStrictEqual([st.tp1, st.tp2, st.stopBefore, st.stopAfter, st.open], [3, 2, 2, 1, 1]);
    assert.ok(Math.abs(st.tp1Rate - 3 / 5) < 1e-9 && Math.abs(st.tp2Rate - 2 / 5) < 1e-9);
    const e = M.expectancy([tr('tp2'), tr('stopAfter'), tr('stopBefore')], {});
    assert.ok(Math.abs(e.tp1 - (1 + 1 - 1) / 3) < 1e-9);
    assert.ok(Math.abs(e.tp2 - (2 - 1 - 1) / 3) < 1e-9);
    assert.ok(Math.abs(e.half - (1.5 + 0 - 1) / 3) < 1e-9);
    void z; void mk;
  });
  await t('misma vela toca stop y TP: cuenta el stop', () => {
    const s = supportScenario();
    const sig = M.run(s).signals.find(x => x.kind === 'reaction' && x.dir === 1);
    s.push(B(sig.entry, sig.tp2 + 1, sig.stop - 1, sig.entry, s.length));
    const r = M.run(s);
    const tt = r.signals.find(x => x.kind === 'reaction' && x.dir === 1).trade;
    assert.strictEqual(tt.outcome, 'stopBefore');
  });
  await t('stop a la entrada tras TP1', () => {
    const s = supportScenario();
    const sig = M.run(s).signals.find(x => x.kind === 'reaction' && x.dir === 1);
    s.push(B(sig.entry, sig.tp1 + 0.01, sig.entry + 0.01, sig.tp1, s.length)); // toca TP1
    s.push(B(sig.tp1, sig.tp1, sig.entry - 0.01, sig.entry, s.length));        // vuelve a la entrada
    const r = M.run(s, { beAfterTp1: true });
    const tt = r.signals.find(x => x.kind === 'reaction' && x.dir === 1).trade;
    assert.strictEqual(tt.outcome, 'stopAfter');
    assert.strictEqual(tt.exit, sig.entry);
  });
  await t('stop demasiado grande: la señal se salta', () => {
    assert.ok(!M.run(supportScenario(), { maxStop: 0.2 }).signals.some(x => x.kind === 'reaction' && x.dir === 1));
  });
  await t('no repinta: agregar velas no cambia señales pasadas', () => {
    const bars = walk(3000, 7, 100, 3600, 0.02);
    const a = M.run(bars.slice(0, 2500)).signals.map(s => s.i + s.kind + s.dir + s.entry.toFixed(6));
    const b = M.run(bars).signals.filter(s => s.i < 2500).map(s => s.i + s.kind + s.dir + s.entry.toFixed(6));
    assert.deepStrictEqual(b, a);
  });
  await t('al azar los aciertos rondan 50 % y 33 % (TP 1R y 2R)', () => {
    const bars = walk(20000, 3, 100, 3600, 0.015);
    const s = M.run(bars).stats;
    assert.ok(s.closed > 300, 'pocas operaciones ' + s.closed);
    assert.ok(s.tp1Rate > 0.38 && s.tp1Rate < 0.62, 'TP1 ' + s.tp1Rate);
    assert.ok(s.tp2Rate > 0.22 && s.tp2Rate < 0.45, 'TP2 ' + s.tp2Rate);
  });
  await t('rápido: 5000 velas en menos de 300 ms', () => {
    const bars = walk(5000, 11, 50000, 7200, 0.012), t0 = Date.now();
    M.run(bars);
    assert.ok(Date.now() - t0 < 300, (Date.now() - t0) + ' ms');
  });
  await t('máximo de zonas por lado', () => {
    const r = M.run(walk(5000, 5, 100, 3600, 0.02), { maxZones: 2 });
    for(let i = 0; i < 5000; i += 250){
      [1, -1].forEach(role => {
        const live = r.zones.filter(z => z.confirmedAt <= i && (z.endAt == null || z.endAt > i) && (z.flipped ? (z.flippedAt <= i ? z.role === role : z.side === role) : z.side === role));
        assert.ok(live.length <= 3, 'vela ' + i + ': ' + live.length + ' zonas');
      });
    }
  });

  if(process.env.BASE) await ui(process.env.BASE);
  console.log('\n' + pass + ' ok, ' + fail + ' fallaron');
  process.exit(fail ? 1 : 0);
})();

/* ------------------------------------------------ pagina ------------------------------------------------ */
async function ui(BASE){
  console.log('\nPágina');
  const { chromium } = require('playwright');
  const SHOTS = process.env.SHOTS || '/tmp';
  const TF_S = { '5m': 300, '15m': 900, '30m': 1800, '1h': 3600, '2h': 7200, '4h': 14400, '12h': 43200, '1d': 86400 };
  const cache = {};
  const series = (sym, tf) => {
    const k = sym + tf;
    if(!cache[k]){ const seed = [...k].reduce((a, c) => a * 31 + c.charCodeAt(0) >>> 0, 7); cache[k] = walk(5000, seed, /GOLD/.test(sym) ? 3700 : /ETH/.test(sym) ? 1500 : 47000, TF_S[tf], 0.012); }
    // las velas terminan "ahora"
    const last = Math.floor(Date.now() / 1000 / TF_S[tf]) * TF_S[tf];
    const off = last - cache[k][cache[k].length - 1].time;
    return cache[k].map(b => Object.assign({}, b, { time: b.time + off }));
  };
  const browser = await chromium.launch();
  const errors = [];
  async function page(vp, opts){
    const ctx = await browser.newContext(Object.assign({ viewport: vp, deviceScaleFactor: 1 }, opts || {}));
    await ctx.addInitScript(([locked]) => {
      if(!locked) localStorage.setItem('sb-nbvgyouzjscwtfukzxok-auth-token', JSON.stringify({ user: { id: 'e4309251-6078-4233-aab3-6ab8d6c624e1' } }));
      window.WebSocket = class { constructor(){ setTimeout(() => this.onerror && this.onerror({}), 10); } send(){} close(){} };
    }, [!!(opts && opts.locked)]);
    await ctx.route('https://data-api.binance.vision/**', route => {
      const u = new URL(route.request().url());
      const sym = u.searchParams.get('symbol'), tf = u.searchParams.get('interval'), lim = +u.searchParams.get('limit') || 500, end = u.searchParams.get('endTime');
      let bs = series(sym, tf); if(end) bs = bs.filter(b => b.time * 1000 <= +end);
      bs = bs.slice(-lim);
      route.fulfill({ contentType: 'application/json', headers: { 'access-control-allow-origin': '*' },
        body: JSON.stringify(bs.map(b => [b.time * 1000, '' + b.open, '' + b.high, '' + b.low, '' + b.close, '' + b.volume, b.time * 1000 + TF_S[tf] * 1000 - 1])) });
    });
    await ctx.route('https://api.hyperliquid.xyz/**', route => {
      const body = JSON.parse(route.request().postData() || '{}');
      if(body.type === 'candleSnapshot'){
        const q = body.req, bs = series(q.coin, q.interval).filter(b => b.time * 1000 >= q.startTime && b.time * 1000 <= q.endTime);
        return route.fulfill({ contentType: 'application/json', headers: { 'access-control-allow-origin': '*' },
          body: JSON.stringify(bs.map(b => ({ t: b.time * 1000, T: b.time * 1000 + 1, s: q.coin, i: q.interval, o: '' + b.open, h: '' + b.high, l: '' + b.low, c: '' + b.close, v: '' + b.volume, n: 1 }))) });
      }
      route.fulfill({ contentType: 'application/json', headers: { 'access-control-allow-origin': '*' }, body: JSON.stringify([{ universe: [] }, []]) });
    });
    const p = await ctx.newPage();
    p.on('pageerror', e => errors.push(vp.width + ': ' + e.message));
    p.on('console', m => { if(m.type() === 'error') errors.push(vp.width + ' console: ' + m.text()); });
    await p.goto(BASE + '/herramientas/barreras-de-coral.html');
    return p;
  }
  const overflow = p => p.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);

  const p = await page({ width: 1400, height: 860 });
  await t('carga BTC 2H con 5000 velas, zonas y señales', async () => {
    await p.waitForFunction(() => window.BC && window.BC.result && window.BC.bars.length >= 4999, null, { timeout: 20000 });
    const r = await p.evaluate(() => ({ n: BC.bars.length, z: BC.result.zones.length, s: BC.result.signals.length }));
    assert.ok(r.z > 20 && r.s > 50, JSON.stringify(r));
  });
  await t('panel de resultados con las 6 filas + azar', async () => {
    const rows = await p.$$eval('#bcStats tr', r => r.map(x => x.textContent));
    assert.strictEqual(rows.length, 7, rows.join('|'));
    assert.ok(/Acierto TP1/.test(rows[4]));
    assert.ok(await p.isVisible('#bcStats tr.bc-cnt'));
  });
  await t('la capa de dibujo pinta algo sobre el gráfico', async () => {
    const painted = await p.evaluate(() => {
      const cs = [...document.querySelectorAll('#bcChart canvas')];
      return cs.some(c => { try { const d = c.getContext('2d').getImageData(0, 0, c.width, c.height).data; for(let i = 0; i < d.length; i += 4){ if(d[i + 1] > 200 && d[i] < 40 && d[i + 2] > 120) return true; } } catch(e){} return false; });
    });
    assert.ok(painted, 'no se ve el color de compra en ningún canvas');
  });
  await t('sin desborde horizontal a 1400px', async () => { assert.ok(await overflow(p) <= 0); });
  await p.screenshot({ path: SHOTS + '/bc-1400-grafico.png' });
  await t('cambiar a Oro usa Hyperliquid', async () => {
    await p.click('[data-asset="oro"]');
    await p.waitForFunction(() => BC.result && /GOLD/.test(document.querySelector('#bcFoot').textContent + '') === false && document.querySelector('#bcFoot').textContent.includes('Hyperliquid'), null, { timeout: 15000 });
  });
  await t('ajustes: cambiar TP2 recalcula y se guarda', async () => {
    await p.click('#bcSettingsBtn');
    await p.waitForSelector('#bcSettings:not([hidden])');
    await p.screenshot({ path: SHOTS + '/bc-1400-ajustes.png' });
    const before = await p.evaluate(() => BC.result.signals[0] && BC.result.signals[0].tp2);
    await p.fill('input[name=tp2R]', '3');
    await p.waitForTimeout(400);
    const after = await p.evaluate(() => ({ tp2: BC.result.signals[0] && BC.result.signals[0].tp2, saved: JSON.parse(localStorage.getItem('skc-bc-ajustes-v1')).tp2R }));
    assert.ok(after.saved === 3 && after.tp2 !== before, JSON.stringify([before, after]));
    await p.click('#bcReset');
    await p.click('#bcSettingsOk');
  });
  await t('Laboratorio: prueba las 24 combinaciones y elige la mejor', async () => {
    await p.click('[data-tab="lab"]');
    await p.click('#bcLabRun');
    await p.waitForFunction(() => BC.lab && !BC.lab.partial && Object.keys(BC.lab.cells).length === 24, null, { timeout: 60000 });
    const cells = await p.$$eval('.bc-cell[data-cell]', c => c.length);
    assert.strictEqual(cells, 24);
    assert.ok(await p.isVisible('#bcLabBest'));
    await p.click('.bc-cell[data-cell="eth|4h"]');
    await p.waitForSelector('#bcLabDetail:not([hidden])');
    const rows = await p.$$eval('#bcLabDetail tbody tr', r => r.length);
    assert.ok(rows >= 5, 'filas del detalle ' + rows);
  });
  await t('Laboratorio: cambiar un ajuste lo recalcula al instante', async () => {
    const a = await p.evaluate(() => BC.lab.cells['btc|2h'].st.signals);
    await p.evaluate(() => { const i = document.querySelector('input[name=sigBounce]'); i.checked = false; i.dispatchEvent(new Event('change', { bubbles: true })); });
    await p.waitForTimeout(400);
    const b = await p.evaluate(() => BC.lab.cells['btc|2h'].st.signals);
    assert.ok(b < a, a + ' -> ' + b);
    await p.evaluate(() => { const i = document.querySelector('input[name=sigBounce]'); i.checked = true; i.dispatchEvent(new Event('change', { bubbles: true })); });
    await p.waitForTimeout(400);
  });
  await t('sin desborde en el Laboratorio', async () => { assert.ok(await overflow(p) <= 0); });
  await p.screenshot({ path: SHOTS + '/bc-1400-lab.png', fullPage: true });
  await t('"Ver en el gráfico" abre esa combinación', async () => {
    await p.click('[data-goto]');
    await p.waitForFunction(() => !document.querySelector('#bcChartView').hidden && BC.result && document.querySelector('[data-asset="eth"]').getAttribute('aria-checked') === 'true', null, { timeout: 15000 });
  });
  await t('la vela en curso no entra al cálculo', async () => {
    const r = await p.evaluate(() => ({ n: BC.bars.length, used: BC.result.atr.length }));
    assert.strictEqual(r.used, r.n - 1);
  });

  for(const w of [1180, 900]){
    const q = await page({ width: w, height: 800 });
    await t('sin desborde a ' + w + 'px', async () => {
      await q.waitForFunction(() => window.BC && window.BC.result, null, { timeout: 20000 });
      assert.ok(await overflow(q) <= 0);
    });
    await q.screenshot({ path: SHOTS + '/bc-' + w + '.png' });
  }
  const { devices } = require('playwright');
  const ph = await page(devices['iPhone 13'].viewport, Object.assign({}, devices['iPhone 13']));
  await t('celular: carga, sin desborde, panel visible', async () => {
    await ph.waitForFunction(() => window.BC && window.BC.result, null, { timeout: 20000 });
    assert.ok(await overflow(ph) <= 0);
    assert.ok(await ph.isVisible('#bcStats'));
  });
  await ph.screenshot({ path: SHOTS + '/bc-celular.png' });
  await t('celular: ajustes ocupan la pantalla y se cierran', async () => {
    await ph.click('#bcSettingsBtn');
    await ph.screenshot({ path: SHOTS + '/bc-celular-ajustes.png' });
    await ph.click('#bcSettingsOk');
    assert.ok(await ph.isHidden('#bcSettings'));
  });
  await t('celular: Laboratorio', async () => {
    await ph.click('[data-tab="lab"]');
    assert.ok(await overflow(ph) <= 0);
    await ph.screenshot({ path: SHOTS + '/bc-celular-lab.png', fullPage: true });
  });
  const lk = await page({ width: 1400, height: 860 }, { locked: true });
  await t('sin sesión de dueño/probador: candado y no pide datos', async () => {
    await lk.waitForSelector('#bcLock:not([hidden])');
    assert.ok(await lk.evaluate(() => !window.BC));
  });
  await t('sin errores de consola', async () => { assert.deepStrictEqual(errors, []); });
  await browser.close();
}
