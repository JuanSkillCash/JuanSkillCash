/* Rendimiento de los dibujos de Grafico Pro (auditoria fase 3, dic-2026).
   200 dibujos variados repartidos por el historial + 5 VWAP anclados + 5 perfiles de volumen, con velas simuladas.
   Mide el tiempo que gasta el motor de dibujos en cada repintado (gpDraw._debug.perf) durante:
   desplazamiento continuo, zoom repetido, pasar el mouse (hit-test) y mover un dibujo seleccionado.
   Uso: servir el repo (python3 -m http.server 8765) y correr
        BASE=http://localhost:8765 node scripts/perf_dibujos_grafico_pro.js
   Opcional: DIBUJOS_JS=/ruta/a/otra/version/dibujos.js (para comparar con otra version; debe exponer _debug.perf). */
const { chromium } = require('playwright');
const fs = require('fs');
const BASE = process.env.BASE || 'http://localhost:8080';
const ALT = process.env.DIBUJOS_JS || '';

const IV = { '1m': 6e4, '5m': 3e5, '15m': 9e5, '1h': 36e5, '4h': 144e5, '1d': 864e5, '1w': 6048e5 };
function price(t){ const h = t / 36e5; return 92000 + 3000 * Math.sin(h / 40) + 1200 * Math.sin(h / 7.3) + 400 * Math.sin(h * 1.7); }
function klines(url){
  const u = new URL(url), iv = IV[u.searchParams.get('interval')] || 36e5;
  const lim = Math.min(+u.searchParams.get('limit') || 500, 1000);
  let end = +u.searchParams.get('endTime') || Date.UTC(2026, 11, 11, 12);
  end = Math.floor(Math.min(end, Date.UTC(2026, 11, 11, 12)) / iv) * iv;
  const out = [], start0 = Date.UTC(2024, 0, 1);
  for(let i = lim - 1; i >= 0; i--){
    const t = end - i * iv; if(t < start0) continue;
    const o = price(t - iv), c = price(t), sp = 150;
    out.push([t, o.toFixed(2), (Math.max(o, c) + sp).toFixed(2), (Math.min(o, c) - sp).toFixed(2), c.toFixed(2), String(200 + (t / 36e5 % 7) * 90), t + iv - 1, '0', 100, '0', '0', '0']);
  }
  return out;
}

/* dibujos de prueba (semilla fija: siempre los mismos) */
function makeDrawings(){
  let seed = 7; const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  const END = Date.UTC(2026, 11, 11, 12) / 1000, H = 3600;
  const at = h => END - Math.round(h) * H, P = t => price(t * 1000);
  const TYPES = ['trend', 'ray', 'rect', 'fib', 'fibext', 'text', 'pricerange', 'datepricerange', 'daterange', 'ellipse', 'circle', 'triangle',
    'polyline', 'path', 'arrow', 'arrowmarker', 'long', 'regression', 'forecast', 'ghost', 'brush', 'sector', 'arc', 'curve', 'hray', 'arrowup'];
  const out = [];
  for(let i = 0; i < 200; i++){
    const type = i < 6 ? 'hline' : i < 10 ? 'vline' : TYPES[i % TYPES.length];
    const h0 = 20 + rnd() * 950, w = 4 + rnd() * 40, t0 = at(h0), t1 = at(h0 - w), p0 = P(t0) + (rnd() - 0.5) * 800, p1 = P(t1) + (rnd() - 0.5) * 800;
    let points;
    if(['hline', 'vline', 'text', 'hray', 'arrowup'].includes(type)) points = [{ t: t0, p: p0 }];
    else if(['fibext', 'triangle', 'sector', 'arc', 'curve'].includes(type)) points = [{ t: t0, p: p0 }, { t: t1, p: p1 }, { t: at(h0 - w * 1.5), p: (p0 + p1) / 2 + 300 }];
    else if(type === 'long') points = [{ t: t0, p: p0 }, { t: t1, p: p0 + 600 }, { t: t1, p: p0 - 300 }];
    else if(['polyline', 'path', 'ghost'].includes(type)) points = [0, 1, 2, 3, 4].map(k => ({ t: at(h0 - k * w / 4), p: p0 + (k % 2 ? 300 : -300) }));
    else if(type === 'brush') points = Array.from({ length: 60 }, (_, k) => ({ t: t0 + k * w * H / 60, p: p0 + Math.sin(k / 5) * 400 }));
    else points = [{ t: t0, p: p0 }, { t: t1, p: p1 }];
    out.push({ v: 2, id: 'p' + i, type, points, text: type === 'text' || type === 'rect' ? 'Nota ' + i : undefined });
  }
  for(let i = 0; i < 5; i++) out.push({ v: 2, id: 'vw' + i, type: 'avwap', points: [{ t: at(990 - i * 150), p: P(at(990 - i * 150)) }] });
  for(let i = 0; i < 5; i++){ const a = at(900 - i * 170), b = at(900 - i * 170 - 300); out.push({ v: 2, id: 'vp' + i, type: i < 3 ? 'fixedvp' : 'anchoredvp', points: i < 3 ? [{ t: a, p: P(a) }, { t: b, p: P(b) }] : [{ t: a, p: P(a) }] }); }
  return out;
}
const stats = a => { if(!a.length) return { n: 0, media: 0, p95: 0, max: 0 }; const s = a.slice().sort((x, y) => x - y); const m = a.reduce((x, y) => x + y, 0) / a.length;
  return { n: a.length, media: +m.toFixed(3), p95: +s[Math.floor(s.length * 0.95)].toFixed(3), max: +s[s.length - 1].toFixed(3) }; };

(async () => {
  const browser = await chromium.launch();
  const ctx = await browser.newContext({ viewport: { width: 1400, height: 860 } });
  const D = makeDrawings();
  await ctx.addInitScript(([d]) => {
    if(sessionStorage.getItem('perf-init')) return;
    localStorage.clear();
    localStorage.setItem('skc-gp-estado-v1', JSON.stringify({ symbol: 'BINANCE:BTCUSDT', tf: '1h', type: 'candles', indicators: [] }));
    localStorage.setItem('skc-gp-dibujos:BINANCE:BTCUSDT', d);
    sessionStorage.setItem('perf-init', '1');
  }, [JSON.stringify(D)]);
  await ctx.route(/^https?:\/\/(?!localhost|127\.0\.0\.1)/, r => {
    const url = r.request().url();
    if(url.includes('/klines')) return r.fulfill({ json: klines(url), headers: { 'access-control-allow-origin': '*' } });
    return r.abort();
  });
  if(ALT) await ctx.route(/\/assets\/js\/grafico-pro\/dibujos\.js/, r => r.fulfill({ body: fs.readFileSync(ALT, 'utf8'), contentType: 'application/javascript' }));
  const pg = await ctx.newPage();
  const errs = []; pg.on('pageerror', e => errs.push(e.message));
  await pg.goto(BASE + '/herramientas/grafico-pro.html', { waitUntil: 'load' });
  await pg.waitForFunction(() => window.gpDraw && gpDraw.count() >= 200 && gpDraw._debug.timeToX(Date.UTC(2026, 11, 10) / 1000) != null, null, { timeout: 20000 });
  await pg.waitForTimeout(1200);
  const box = await pg.$eval('#gpChart', e => { const r = e.getBoundingClientRect(); return { x: r.left, y: r.top, w: r.width, h: r.height }; });
  const reset = () => pg.evaluate(() => gpDraw._debug.perfReset());
  const read = () => pg.evaluate(() => { const p = gpDraw._debug.perf(); return { draw: p.draw.slice(), hit: p.hit.slice() }; });
  const res = { dibujos: await pg.evaluate(() => gpDraw.count()) };

  // 1) desplazamiento continuo (arrastrar el grafico de un lado a otro)
  await reset();
  for(let k = 0; k < 6; k++){
    await pg.mouse.move(box.x + 700, box.y + 650); await pg.mouse.down();
    for(let i = 1; i <= 25; i++){ await pg.mouse.move(box.x + 700 + (k % 2 ? -1 : 1) * i * 16, box.y + 650); await pg.waitForTimeout(16); }
    await pg.mouse.up();
  }
  res.desplazamiento = stats((await read()).draw);
  // 2) zoom repetido (rueda)
  await reset();
  for(let i = 0; i < 40; i++){ await pg.mouse.move(box.x + 600, box.y + 400); await pg.mouse.wheel(0, i % 20 < 10 ? -120 : 120); await pg.waitForTimeout(30); }
  res.zoom = stats((await read()).draw);
  // 3) pasar el mouse (hit-test en cada movimiento)
  await pg.mouse.move(box.x + 300, box.y + 300);
  await reset();
  for(let i = 0; i < 120; i++){ await pg.mouse.move(box.x + 80 + (i * 37) % 850, box.y + 80 + (i * 53) % 600); await pg.waitForTimeout(8); }
  const hv = await read(); res.mouse_hit = stats(hv.hit); res.mouse_draw = stats(hv.draw);
  // 4) seleccionar un dibujo visible y moverlo
  const target = await pg.evaluate(() => {
    const W = gpDraw._debug.paneW();
    const d = gpDraw.all().find(d => d.type === 'rect' && gpDraw._debug.screenPts(d).every(s => s.x != null && s.x > 60 && s.x < W - 60 && s.y > 60 && s.y < 700));
    if(!d) return null; const s = gpDraw._debug.screenPts(d); return { id: d.id, x: (s[0].x + s[1].x) / 2 + gpDraw._debug.leftW(), y: (s[0].y + s[1].y) / 2 };
  });
  if(target){
    await pg.mouse.click(box.x + target.x, box.y + target.y); await pg.waitForTimeout(200);
    await reset();
    await pg.mouse.move(box.x + target.x, box.y + target.y); await pg.mouse.down();
    for(let i = 1; i <= 60; i++){ await pg.mouse.move(box.x + target.x + i * 3, box.y + target.y + Math.sin(i / 6) * 40); await pg.waitForTimeout(16); }
    await pg.mouse.up();
    res.mover = stats((await read()).draw);
  } else res.mover = 'no habia un rectangulo visible';
  res.errores = errs;
  console.log(JSON.stringify(res, null, 1));
  await browser.close();
})().catch(e => { console.error(e); process.exit(2); });
