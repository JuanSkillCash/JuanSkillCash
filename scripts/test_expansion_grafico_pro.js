/* Pruebas automaticas de la EXPANSION de Grafico Pro (dic-2026): las herramientas de dibujo nuevas (familias A-P),
   la barra de dibujo (favoritos, buscador, recientes, iman, borrador, mantener herramienta, bloquear todo), el panel
   lateral (lista con secciones, alertas locales, arbol de objetos, calendario, notificaciones) y la rotacion de pantalla.
   Velas SIMULADAS y calendario SIMULADO (no depende de exchanges ni del Worker). Los precios en vivo de las alertas se
   SIMULAN llamando a GPPanel._debug.onPrice: se prueba la logica de disparo, no la conexion real con el exchange.
   Uso: servir el repo (python3 -m http.server 8765) y correr:
        BASE=http://localhost:8765 node scripts/test_expansion_grafico_pro.js
   Deja capturas exp-*.png en OUT (por defecto, la carpeta actual). Sale con codigo 1 si algo falla. */
const { chromium, devices } = require('playwright');
const path = require('path');
const BASE = process.env.BASE || 'http://localhost:8080';
const OUT = process.env.OUT || '.';
const URL_GP = BASE + '/herramientas/grafico-pro.html';

const results = [];
function check(name, cond, info){ results.push({ name, ok: !!cond, info }); console.log((cond ? 'OK   ' : 'FALLA') + '  ' + name + (info !== undefined ? '  -> ' + (typeof info === 'string' ? info : JSON.stringify(info)) : '')); }

/* ---------- velas simuladas (como la API de Binance) ---------- */
const IV = { '1m': 6e4, '5m': 3e5, '15m': 9e5, '1h': 36e5, '4h': 144e5, '1d': 864e5, '1w': 6048e5 };
function price(t, k){ const h = t / 36e5; return (92000 + 3000 * Math.sin(h / 40) + 1200 * Math.sin(h / 7.3) + 400 * Math.sin(h * 1.7)) * k; }
function klines(url){
  const u = new URL(url), sym = u.searchParams.get('symbol') || '';
  if(u.searchParams.get('interval') === '1M') return monthly(u);
  const iv = IV[u.searchParams.get('interval')] || 36e5;
  // TINY: moneda de precio muy chico (0,0000092...) para probar ticks de 10 decimales
  const k = /ETH/.test(sym) ? 1 / 30 : /TINY/.test(sym) ? 1e-10 : 1;
  const fx = v => k < 1e-6 ? String(+v.toPrecision(11)) : v.toFixed(2);
  const lim = Math.min(+u.searchParams.get('limit') || 500, 1000);
  let end = +u.searchParams.get('endTime') || Date.UTC(2026, 11, 11, 12);
  end = Math.floor(Math.min(end, Date.UTC(2026, 11, 11, 12)) / iv) * iv;
  const out = [], start0 = Date.UTC(2024, 0, 1);
  for(let i = lim - 1; i >= 0; i--){
    const t = end - i * iv; if(t < start0) continue;
    const o = price(t - iv, k), c = price(t, k), sp = 150 * k;
    out.push([t, fx(o), fx(Math.max(o, c) + sp), fx(Math.min(o, c) - sp), fx(c), '500', t + iv - 1, '0', 100, '0', '0', '0']);
  }
  return out;
}
/* velas mensuales: un inicio de mes de calendario (UTC) cada una */
function monthly(u){
  const lim = Math.min(+u.searchParams.get('limit') || 500, 1000), out = [];
  const endMs = Math.min(+u.searchParams.get('endTime') || Infinity, Date.UTC(2026, 11, 11));
  const e = new Date(endMs);
  for(let i = Math.min(lim, 35) - 1; i >= 0; i--){
    const t = Date.UTC(e.getUTCFullYear(), e.getUTCMonth() - i, 1), n = Date.UTC(e.getUTCFullYear(), e.getUTCMonth() - i + 1, 1);
    const o = price(t, 1), c = price(n - 36e5, 1);
    out.push([t, o.toFixed(2), (Math.max(o, c) + 900).toFixed(2), (Math.min(o, c) - 900).toFixed(2), c.toFixed(2), '9000', n - 1, '0', 100, '0', '0', '0']);
  }
  return out;
}
const T0 = Date.UTC(2026, 11, 10, 0) / 1000;
const V1 = [ // dibujos guardados con el formato viejo (antes de la fase 3)
  { id: 'v1line', type: 'trend', points: [{ t: T0, p: 91000 }, { t: T0 + 86400, p: 93000 }], color: '#f23645' },
  { id: 'v1text', type: 'text', points: [{ t: T0 + 12 * 3600, p: 94000 }], text: 'texto viejo' },
];
const STATE = { symbol: 'BINANCE:BTCUSDT', tf: '1h', type: 'candles', indicators: [], lists: [{ id: 'l1', name: 'Mi lista', symbols: ['BINANCE:BTCUSDT', 'BINANCE:ETHUSDT'] }], activeList: 'l1' };

async function open(ctxOpts, state, drawings){
  const browser = await chromium.launch();
  const ctx = await browser.newContext(ctxOpts);
  await ctx.addInitScript(([s, d]) => {
    if(sessionStorage.getItem('skc-test-init')) return;
    localStorage.clear();
    localStorage.setItem('skc-gp-estado-v1', s);
    if(d) localStorage.setItem('skc-gp-dibujos:BINANCE:BTCUSDT', d);
    sessionStorage.setItem('skc-test-init', '1');
  }, [JSON.stringify(state), drawings ? JSON.stringify(drawings) : null]);
  await ctx.route(/^https?:\/\/(?!localhost|127\.0\.0\.1)/, r => {
    const url = r.request().url();
    if(url.includes('/klines')) return r.fulfill({ json: klines(url), headers: { 'access-control-allow-origin': '*' } });
    if(url.includes('skillcash-calendario')) return r.fulfill({ json: CAL_FIX, headers: { 'access-control-allow-origin': '*' } });
    return r.abort();
  });
  const pg = await ctx.newPage();
  const errs = [];
  pg.on('pageerror', e => errs.push('PAGEERR ' + e.message));
  pg.on('console', m => { if(m.type() === 'error' && !/net::ERR|Failed to load|WebSocket|ERR_FAILED/i.test(m.text())) errs.push(m.text()); });
  pg.on('dialog', d => d.accept());
  await pg.goto(URL_GP, { waitUntil: 'load' });
  await pg.waitForFunction(() => window.gpDraw && window.gpDraw._debug.timeToX(Date.UTC(2026, 11, 10) / 1000) != null, null, { timeout: 20000 });
  await pg.waitForTimeout(800);
  return { browser, ctx, pg, errs };
}
/* posicion en la pagina del punto i del dibujo id */
const ptPage = (pg, id, i) => pg.evaluate(([id, i]) => {
  const d = gpDraw.get(id), s = gpDraw._debug.screenPts(d)[i], r = document.getElementById('gpChart').getBoundingClientRect();
  return { x: r.left + gpDraw._debug.leftW() + s.x, y: r.top + s.y };
}, [id, i]);
const midPage = async (pg, id) => { const a = await ptPage(pg, id, 0), b = await ptPage(pg, id, 1); return { x: (a.x + b.x) / 2, y: (a.y + b.y) / 2 }; };
const pts = (pg, id) => pg.evaluate(id => { const d = gpDraw.get(id); return d ? JSON.parse(JSON.stringify(d.points)) : null; }, id);
const stored = pg => pg.evaluate(() => JSON.parse(localStorage.getItem('skc-gp-dibujos:' + JSON.parse(localStorage.getItem('skc-gp-estado-v1')).symbol) || '[]'));
const chartBox = pg => pg.$eval('#gpChart', e => { const r = e.getBoundingClientRect(); return { x: r.left, y: r.top, w: r.width, h: r.height }; });
const barPx = pg => pg.evaluate(() => gpDraw._debug.timeToX(Date.UTC(2026, 11, 10, 1) / 1000) - gpDraw._debug.timeToX(Date.UTC(2026, 11, 10, 0) / 1000));
const lastId = pg => pg.evaluate(() => { const a = gpDraw.all(); return a.length ? a[a.length - 1].id : null; });
const same = (a, b) => JSON.stringify(a) === JSON.stringify(b);
/* elige la herramienta como una persona: abre el menu del grupo de la barra que la contiene (o su boton directo si existe).
   "group" es solo una pista: si la herramienta cambio de grupo, se busca en la barra (GPApp.toolGroups). */
async function pickTool(pg, group, tool){
  const real = await pg.evaluate(t => { const g = window.GPApp.toolGroups().find(g => (g.sections || [{ tools: g.tools }]).some(s => s.tools.includes(t))); return g ? g.id : null; }, tool);
  if(real){ await pg.click('[data-group="' + real + '"]'); await pg.click('#gpToolMenu [data-pick="' + tool + '"]'); }
  else await pg.click('#gpTools [data-tool="' + tool + '"]');
  await pg.mouse.move(5, 5);
}
async function drawTwo(pg, group, tool, a, b){ await pickTool(pg, group, tool); await pg.mouse.click(a.x, a.y); await pg.waitForTimeout(80); await pg.mouse.click(b.x, b.y); await pg.waitForTimeout(150); return lastId(pg); }
async function drag(pg, from, to, steps){ await pg.mouse.move(from.x, from.y); await pg.mouse.down(); await pg.mouse.move(to.x, to.y, { steps: steps || 8 }); await pg.mouse.up(); await pg.waitForTimeout(120); }
async function noOverflow(pg){ return pg.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1); }

const CAL_FIX = { eventos: [
  { id: 'e1', fechaUTC: new Date(Date.now() + 3 * 3600e3).toISOString(), divisa: 'USD', evento: 'Nonfarm Payrolls', eventoES: 'Nóminas no agrícolas', importancia: 3, actual: null, prevision: '180K', anterior: '175K' },
  { id: 'e2', fechaUTC: new Date(Date.now() + 26 * 3600e3).toISOString(), divisa: 'USD', evento: 'Federal Funds Rate', eventoES: 'Decisión de tasas de la Fed', importancia: 3, actual: null, prevision: '2.15%', anterior: '2.15%' }] };
const PNG1 = Buffer.from('iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAYAAADED76LAAAAI0lEQVR4nGNkYGD4z0AEYBzVSFUNjKMaqaqBcVQjVTUwAgB0VQIJ5dzq+gAAAABJRU5ErkJggg==', 'base64');
const nDraw = pg => pg.evaluate(() => gpDraw.count());
const tool = pg => pg.evaluate(() => gpDraw.getTool());

(async () => {
  let browser, pg, errs, ctx;
  ({ browser, ctx, pg, errs } = await open({ viewport: { width: 1400, height: 860 } }, STATE, []));
  let box = await chartBox(pg);
  check('Arranque: sin notificaciones inventadas', (await pg.evaluate(() => GPPanel.notifs().length)) === 0 && await pg.$eval('#gpNotifBadge', e => e.hidden));

  /* ================= 1. todas las herramientas nuevas, una por una ================= */
  const EXT = await pg.evaluate(() => Object.keys(GPDibujos.EXT).map(k => ({ k, n: GPDibujos.POINTS_NEEDED[k], ask: !!GPDibujos.EXT[k].askText })));
  check('Registro: hay herramientas nuevas', EXT.length >= 50, EXT.length);
  const fails = [];
  for(const T of EXT){
    const before = await nDraw(pg);
    await pickTool(pg, null, T.k);
    if((await tool(pg)) !== T.k){ fails.push(T.k + ': no se eligió'); continue; }
    let chooser = null;
    if(T.k === 'image') chooser = pg.waitForEvent('filechooser', { timeout: 5000 });
    for(let i = 0; i < T.n; i++){
      // en la penultima vez, verifica que el dibujo a medias NO se guardo
      if(i === T.n - 1 && T.n > 1 && (await nDraw(pg)) !== before) fails.push(T.k + ': se guardó a medias');
      await pg.mouse.click(box.x + 160 + i * 75, box.y + 200 + (i % 2 ? 140 : 0) + (i % 3) * 30); await pg.waitForTimeout(60);
    }
    await pg.waitForTimeout(150);
    if(chooser){ const fc = await chooser; await fc.setFiles({ name: 'a.png', mimeType: 'image/png', buffer: PNG1 }); await pg.waitForTimeout(500); }
    if(T.ask){
      const open = await pg.evaluate(() => !document.getElementById('gpDrawModal').hidden);
      if(!open){ fails.push(T.k + ': no pidió el texto'); continue; }
      if(T.k === 'table'){ await pg.keyboard.type('A|B'); await pg.keyboard.press('Enter'); await pg.keyboard.type('1|2'); }
      else if(T.k !== 'emoji') await pg.keyboard.type('Nota ' + T.k);
      await pg.click('#gpDrawForm button[type="submit"]'); await pg.waitForTimeout(150);
    }
    const after = await nDraw(pg);
    const d = await pg.evaluate(() => { const a = gpDraw.all(); return JSON.parse(JSON.stringify(a[a.length - 1])); });
    if(after !== before + 1){ fails.push(T.k + ': no se creó (' + before + '→' + after + ')'); continue; }
    if(d.type !== T.k) fails.push(T.k + ': tipo ' + d.type);
    if(d.points.length !== T.n) fails.push(T.k + ': ' + d.points.length + ' puntos de ' + T.n);
    if(T.k === 'image' && !/^data:image\//.test(d.img || '')) fails.push('image: sin imagen');
    if(T.k === 'table' && d.text !== 'A|B\n1|2') fails.push('table: texto ' + JSON.stringify(d.text));
    if((await tool(pg)) !== 'cursor') fails.push(T.k + ': no volvió al cursor');
    // se puede seleccionar tocando su primer punto
    const hit = await pg.evaluate(id => { const d = gpDraw.get(id), s = gpDraw._debug.screenPts(d); return s.some(p => gpDraw._debug.hit(p.x, p.y) === id); }, d.id);
    if(!hit) fails.push(T.k + ': no se selecciona en sus puntos');
  }
  check('Las ' + EXT.length + ' herramientas nuevas: se crean con sus puntos, se guardan solo al terminar y se seleccionan', !fails.length, fails);
  const nAll = await nDraw(pg);
  check('Guardadas en el navegador', (await stored(pg)).length === nAll, nAll);
  await pg.screenshot({ path: path.join(OUT, 'exp-1-todas.png') });

  /* ================= 2. persistencia: temporalidad, par y recarga ================= */
  const snap = JSON.stringify(await stored(pg));
  await pg.click('#gpTfs [data-tf="4h"]'); await pg.waitForTimeout(1200);
  check('Cambiar a 4H conserva los dibujos', (await nDraw(pg)) === nAll);
  await pg.click('#gpTfs [data-tf="1h"]'); await pg.waitForTimeout(1200);
  await pg.evaluate(() => GPApp.openSymbol('BINANCE:ETHUSDT')); await pg.waitForTimeout(1500);
  check('Otro par: sus propios dibujos (0)', (await nDraw(pg)) === 0);
  await pg.evaluate(() => GPApp.openSymbol('BINANCE:BTCUSDT')); await pg.waitForTimeout(1500);
  check('Volver al par: los mismos dibujos', (await nDraw(pg)) === nAll && JSON.stringify(await stored(pg)) === snap);
  await pg.reload(); await pg.waitForFunction(() => window.gpDraw && gpDraw.count() > 0, null, { timeout: 20000 }); await pg.waitForTimeout(800);
  check('Recargar: los mismos dibujos, iguales', (await nDraw(pg)) === nAll && JSON.stringify(await stored(pg)) === snap);
  box = await chartBox(pg);

  /* ================= 3. deshacer / copiar / pegar / duplicar con herramientas nuevas ================= */
  await pg.evaluate(() => gpDraw.clear()); 
  const pf = await drawTwo(pg, null, 'trend', { x: box.x + 300, y: box.y + 300 }, { x: box.x + 500, y: box.y + 200 }); void pf;
  await pickTool(pg, null, 'pitchfork');
  for(const [dx, dy] of [[200, 300], [320, 180], [360, 380]]) { await pg.mouse.click(box.x + dx, box.y + dy); await pg.waitForTimeout(60); }
  const pfId = await lastId(pg);
  check('Tridente creado', (await pg.evaluate(id => gpDraw.get(id).type, pfId)) === 'pitchfork');
  await pg.keyboard.press('Control+z'); check('Deshacer quita el tridente', !(await pg.evaluate(id => !!gpDraw.get(id), pfId)));
  await pg.keyboard.press('Control+y'); check('Rehacer lo devuelve', await pg.evaluate(id => !!gpDraw.get(id), pfId));
  await pg.evaluate(id => gpDraw.select([id]), pfId);
  await pg.keyboard.press('Control+c'); await pg.keyboard.press('Control+v'); await pg.waitForTimeout(100);
  const pasted = await pg.evaluate(() => { const a = gpDraw.all(); return a[a.length - 1]; });
  check('Copiar/pegar un tridente', pasted.type === 'pitchfork' && pasted.id !== pfId && (await nDraw(pg)) === 3);
  await pg.evaluate(() => gpDraw.clone()); check('Duplicar', (await nDraw(pg)) === 4);

  /* ================= 4. niveles editables (Fibonacci) y etiquetas de Elliott ================= */
  await pg.evaluate(() => gpDraw.clear());
  const fid = await drawTwo(pg, null, 'fib', { x: box.x + 300, y: box.y + 450 }, { x: box.x + 600, y: box.y + 150 });
  { const m = await midPage(pg, fid); await pg.mouse.dblclick(m.x, m.y); } await pg.waitForTimeout(300);
  const lvRows = await pg.$$eval('#gpDrawForm [data-lv]', r => r.length);
  check('Fibonacci: la ventana muestra sus niveles', lvRows >= 10, lvRows);
  await pg.fill('#gpDrawForm [data-lv="1"] input[name$=".v"]', '0.3').catch(() => {});
  await pg.click('#gpDrawForm [data-lvadd]').catch(() => {});
  await pg.click('#gpDrawForm button[type="submit"]'); await pg.waitForTimeout(150);
  const lv = await pg.evaluate(id => gpDraw.get(id).style.levels, fid);
  check('Fibonacci: nivel editado y nivel agregado se guardan', lv.length === lvRows + 1 && lv.some(l => Math.abs(l.v - 0.3) < 1e-9), lv.map(l => l.v));
  check('Los niveles guardados no llevan datos internos', !JSON.stringify(await stored(pg)).includes('_price'));

  /* ================= 5. iman, borrador, bloquear todo, mantener herramienta, cursores ================= */
  await pg.evaluate(() => gpDraw.clear());
  await pg.evaluate(() => { GPApp.state.magnet = 'strong'; });
  const hid = await drawTwo(pg, null, 'hline', { x: box.x + 400, y: box.y + 333 }, { x: box.x + 400, y: box.y + 333 });
  const snapOk = await pg.evaluate(id => { const d = gpDraw.get(id), p = d.points[0]; const b = GP.bars.find(x => x.time === p.t); return !!b && [b.open, b.high, b.low, b.close].some(v => Math.abs(v - p.p) < 1e-6); }, hid);
  check('Imán fuerte: el punto cae en un precio de la vela (OHLC)', snapOk);
  await pg.evaluate(() => { GPApp.state.magnet = 'off'; });
  const n5 = await nDraw(pg);
  const eid = await drawTwo(pg, null, 'trend', { x: box.x + 300, y: box.y + 500 }, { x: box.x + 700, y: box.y + 420 });
  await pg.evaluate(id => gpDraw.update([id], d => { d.locked = true; }), eid);
  await pickTool(pg, null, 'eraser'); const em = await midPage(pg, eid);
  await pg.mouse.click(em.x, em.y); await pg.waitForTimeout(150);
  check('Borrador: NO borra un dibujo bloqueado', await pg.evaluate(id => !!gpDraw.get(id), eid));
  await pg.evaluate(id => gpDraw.update([id], d => { delete d.locked; }), eid);
  await pg.mouse.click(em.x, em.y); await pg.waitForTimeout(150);
  check('Borrador: borra el dibujo tocado', !(await pg.evaluate(id => !!gpDraw.get(id), eid)) && (await nDraw(pg)) === n5);
  await pg.keyboard.press('Control+z'); check('Borrador: se deshace con Ctrl+Z', await pg.evaluate(id => !!gpDraw.get(id), eid));
  await pg.keyboard.press('Escape'); await pickTool(pg, null, 'cursor');
  await pg.click('#gpLockAll'); await pg.waitForTimeout(100);
  const p0 = await pts(pg, eid), m0 = await midPage(pg, eid);
  await drag(pg, m0, { x: m0.x + 80, y: m0.y + 60 });
  check('Bloquear todo: arrastrar no mueve', same(p0, await pts(pg, eid)));
  await pg.click('#gpLockAll'); await pg.waitForTimeout(100);
  await drag(pg, m0, { x: m0.x + 80, y: m0.y + 60 });
  check('Desbloquear todo: ya se mueve', !same(p0, await pts(pg, eid)));
  await pg.click('#gpKeepDraw');
  await pickTool(pg, null, 'trend'); const nk = await nDraw(pg);
  for(const y of [150, 220]){ await pg.mouse.click(box.x + 200, box.y + y); await pg.mouse.click(box.x + 400, box.y + y + 30); await pg.waitForTimeout(80); }
  check('Mantener herramienta: dos líneas seguidas sin volver a elegirla', (await nDraw(pg)) === nk + 2 && (await tool(pg)) === 'trend');
  await pg.click('#gpKeepDraw'); await pg.keyboard.press('Escape'); await pickTool(pg, null, 'cursor');
  await pickTool(pg, null, 'dot');
  check('Cursor punto: el gráfico cambia de cursor', await pg.evaluate(() => !!document.querySelector('.gp-cur-dot')));
  await pickTool(pg, null, 'cursor');
  check('Cursor cruz: vuelve el normal', await pg.evaluate(() => !document.querySelector('.gp-cur-dot')));

  /* ================= 6. barra: favoritos, buscador, recientes ================= */
  await pg.click('[data-group="fib"]'); await pg.click('#gpToolMenu [data-fav="fibfan"]'); await pg.keyboard.press('Escape');
  check('Favorito: aparece como botón directo en la barra', !!(await pg.$('#gpToolFavs [data-tool="fibfan"]')));
  await pg.click('#gpToolFavs [data-tool="fibfan"]'); check('El favorito elige la herramienta', (await tool(pg)) === 'fibfan');
  await pg.keyboard.press('Escape'); await pickTool(pg, null, 'cursor');
  await pg.click('#gpToolSearch'); await pg.fill('#gpToolSearchIn', 'fibo'); await pg.waitForTimeout(150);
  const sres = await pg.$$eval('#gpToolSearchRes [data-pick]', b => b.map(x => x.dataset.pick));
  check('Buscador de herramientas: "fibo" encuentra Fibonacci', sres.includes('fib') && sres.length >= 5, sres);
  await pg.keyboard.press('Escape');
  check('Recientes guardadas', (await pg.evaluate(() => GPApp.state.toolRecent || [])).length > 0);
  await pg.reload(); await pg.waitForFunction(() => window.gpDraw, null, { timeout: 20000 }); await pg.waitForTimeout(800);
  check('Favorito sigue tras recargar', !!(await pg.$('#gpToolFavs [data-tool="fibfan"]')));
  box = await chartBox(pg);

  /* ================= 7. arbol de objetos (sincronizado con el grafico) ================= */
  await pg.evaluate(() => gpDraw.clear());
  const a1 = await drawTwo(pg, null, 'trend', { x: box.x + 250, y: box.y + 200 }, { x: box.x + 450, y: box.y + 260 });
  const a2 = await drawTwo(pg, null, 'rect', { x: box.x + 500, y: box.y + 300 }, { x: box.x + 650, y: box.y + 400 });
  await pg.click('#gpSideRail [data-side="arbol"]'); await pg.waitForTimeout(200);
  check('Árbol: lista los 2 dibujos (arriba = al frente)', same(await pg.$$eval('#gpTree [data-did]', r => r.map(x => x.dataset.did)), [a2, a1]));
  await pg.click('#gpTree [data-did="' + a1 + '"] .gp-tr-name'); await pg.waitForTimeout(80);
  check('Árbol → gráfico: tocar una fila selecciona el dibujo', same(await pg.evaluate(() => gpDraw.selected().map(d => d.id)), [a1]));
  await pg.evaluate(id => gpDraw.select([id]), a2); await pg.waitForTimeout(80);
  check('Gráfico → árbol: seleccionar en el gráfico marca la fila', await pg.$eval('#gpTree [data-did="' + a2 + '"]', e => e.classList.contains('is-sel')));
  await pg.click('#gpTree [data-did="' + a1 + '"] .gp-tr-name', { modifiers: ['Control'] }); await pg.waitForTimeout(80);
  check('Árbol: Ctrl+clic = selección múltiple', (await pg.evaluate(() => gpDraw.selected().length)) === 2);
  await pg.hover('#gpTree [data-did="' + a1 + '"]'); await pg.click('#gpTree [data-did="' + a1 + '"] [data-tvis]'); await pg.waitForTimeout(80);
  check('Árbol: ojo oculta el dibujo', await pg.evaluate(id => !!gpDraw.get(id).hidden, a1));
  await pg.click('#gpTree [data-did="' + a1 + '"] [data-tvis]'); await pg.click('#gpTree [data-did="' + a1 + '"] [data-tlock]'); await pg.waitForTimeout(80);
  check('Árbol: candado bloquea', await pg.evaluate(id => !gpDraw.get(id).hidden && !!gpDraw.get(id).locked, a1));
  await pg.dblclick('#gpTree [data-did="' + a2 + '"] .gp-tr-name'); await pg.keyboard.type('Zona clave'); await pg.keyboard.press('Enter'); await pg.waitForTimeout(100);
  check('Árbol: doble clic renombra (se guarda en el dibujo)', (await pg.evaluate(id => gpDraw.get(id).name, a2)) === 'Zona clave' && (await stored(pg)).find(d => d.id === a2).name === 'Zona clave');
  // arrastrar a1 encima de a2 = traerlo al frente
  await pg.dragAndDrop('#gpTree [data-did="' + a1 + '"]', '#gpTree [data-did="' + a2 + '"]', { targetPosition: { x: 20, y: 3 } }); await pg.waitForTimeout(150);
  check('Árbol: arrastrar cambia el orden visual', same(await pg.evaluate(() => gpDraw.all().map(d => d.id)), [a2, a1]));
  await pg.click('#gpTreeMode'); await pg.waitForTimeout(100);
  check('Árbol: agrupar por tipo', (await pg.$$eval('#gpTree .gp-tr-gh', g => g.length)) === 2);
  await pg.click('#gpTreeMode');
  await pg.evaluate(id => gpDraw.select([id]), a2); await pg.click('#gpTreeTools [data-tract="del"]'); await pg.waitForTimeout(100);
  check('Árbol: eliminar desde el árbol', (await nDraw(pg)) === 1 && (await pg.$$eval('#gpTree [data-did]', r => r.length)) === 1);
  await pg.keyboard.press('Control+z'); await pg.waitForTimeout(100);
  check('Deshacer en el gráfico lo devuelve también al árbol', (await pg.$$eval('#gpTree [data-did]', r => r.length)) === 2);
  check('1400: sin desborde con el árbol abierto', await noOverflow(pg));
  await pg.screenshot({ path: path.join(OUT, 'exp-2-arbol.png') });

  /* ================= 8. alertas locales (precio SIMULADO) y notificaciones ================= */
  const last = await pg.evaluate(() => GPApp.lastPrice());
  await pg.click('#gpSideRail [data-side="alertas"]'); await pg.click('#gpAlertAdd'); await pg.waitForTimeout(150);
  await pg.selectOption('#gpAlertForm [name="cond"]', 'crossUp'); await pg.waitForTimeout(80);
  await pg.fill('#gpAlertForm [name="p1"]', String(Math.round(last + 500)));
  await pg.fill('#gpAlertForm [name="msg"]', 'romper resistencia');
  await pg.click('#gpAlertForm button[type="submit"]'); await pg.waitForTimeout(150);
  const al = await pg.evaluate(() => GPPanel.alerts());
  check('Alerta creada y guardada', al.length === 1 && al[0].on && al[0].cond === 'crossUp' && (await pg.evaluate(() => JSON.parse(localStorage.getItem('skc-gp-alertas')).length)) === 1);
  check('Alerta: insignia de alertas activas en el riel', (await pg.$eval('#gpAlertBadge', e => e.hidden ? '' : e.textContent)) === '1');
  await pg.evaluate(p => { GPPanel._debug.onPrice('BINANCE:BTCUSDT', p - 100); GPPanel._debug.onPrice('BINANCE:BTCUSDT', p + 200); }, last);
  check('Alerta: subir sin llegar NO dispara', (await pg.evaluate(() => GPPanel.notifs().length)) === 0);
  await pg.evaluate(p => GPPanel._debug.onPrice('BINANCE:BTCUSDT', p + 600), last); await pg.waitForTimeout(100);
  const nf = await pg.evaluate(() => GPPanel.notifs());
  check('Alerta: al cruzar hacia arriba se dispara una vez', nf.length === 1 && nf[0].kind === 'alert' && /romper resistencia/.test(nf[0].body), nf.map(n => n.title));
  check('Alerta "una vez": queda apagada', !(await pg.evaluate(() => GPPanel.alerts()[0].on)));
  check('Aviso visible (mensaje en pantalla)', await pg.$eval('#gpToast', e => !e.hidden && /BTCUSDT/.test(e.textContent)));
  check('Insignia de no leídas = 1', (await pg.$eval('#gpNotifBadge', e => e.hidden ? '' : e.textContent)) === '1');
  await pg.evaluate(p => { GPPanel._debug.onPrice('BINANCE:BTCUSDT', p); GPPanel._debug.onPrice('BINANCE:BTCUSDT', p + 600); }, last);
  check('Apagada: no vuelve a avisar', (await pg.evaluate(() => GPPanel.notifs().length)) === 1);
  // "cada vez" + "mayor que": avisa, y no repite mientras siga arriba
  await pg.evaluate(p => { const a = GPPanel.alerts()[0]; }, last);
  await pg.click('#gpAlertBody [data-aedit]'); await pg.selectOption('#gpAlertForm [name="cond"]', 'above'); await pg.waitForTimeout(60);
  await pg.fill('#gpAlertForm [name="p1"]', String(Math.round(last))); await pg.selectOption('#gpAlertForm [name="freq"]', 'every');
  await pg.click('#gpAlertForm button[type="submit"]'); await pg.waitForTimeout(100);
  await pg.evaluate(p => { GPPanel._debug.onPrice('BINANCE:BTCUSDT', p + 10); GPPanel._debug.onPrice('BINANCE:BTCUSDT', p + 20); GPPanel._debug.onPrice('BINANCE:BTCUSDT', p + 30); }, last);
  check('"Mayor que" cada vez: avisa una vez mientras siga arriba', (await pg.evaluate(() => GPPanel.notifs().length)) === 2 && (await pg.evaluate(() => GPPanel.alerts()[0].on)));
  // rango
  check('Condición "entra en el rango"', await pg.evaluate(() => GPPanel._debug.check({ cond: 'enter', p1: 100, p2: 110 }, 95, 105) && !GPPanel._debug.check({ cond: 'enter', p1: 100, p2: 110 }, 101, 105)));
  check('Condición "baja un %"', await pg.evaluate(() => GPPanel._debug.check({ cond: 'pctDown', p1: 5, base: 100 }, 96, 94.9) && !GPPanel._debug.check({ cond: 'pctDown', p1: 5, base: 100 }, 99, 96)));
  // alerta en un dibujo: menu contextual de una linea horizontal
  await pg.evaluate(() => gpDraw.clear());
  const hl = await drawTwo(pg, null, 'hline', { x: box.x + 400, y: box.y + 300 }, { x: box.x + 400, y: box.y + 300 });
  const hp = await ptPage(pg, hl, 0); await pg.mouse.click(hp.x + 100, hp.y, { button: 'right' }); await pg.waitForTimeout(150);
  check('Menú del dibujo: "Crear alerta en esta línea…"', !!(await pg.$('#gpDrawMenu [data-dm="alert"]')));
  await pg.click('#gpDrawMenu [data-dm="alert"]'); await pg.waitForTimeout(150);
  check('Formulario con la condición "Cruza el dibujo"', (await pg.$eval('#gpAlertForm [name="cond"]', s => s.value)) === 'line');
  await pg.click('#gpAlertForm button[type="submit"]'); await pg.waitForTimeout(100);
  const lp = await pg.evaluate(id => gpDraw.get(id).points[0].p, hl), nb = await pg.evaluate(() => GPPanel.notifs().length);
  await pg.evaluate(id => gpDraw.update([id], d => { d.points[0].p += 1000; }), hl); // se mueve la linea: la alerta la sigue
  await pg.evaluate(p => { GPPanel._debug.onPrice('BINANCE:BTCUSDT', p + 900); GPPanel._debug.onPrice('BINANCE:BTCUSDT', p + 1100); }, lp);
  check('Alerta de dibujo: sigue a la línea movida y avisa al cruzarla', (await pg.evaluate(() => GPPanel.notifs().length)) === nb + 1);
  const tl = await drawTwo(pg, null, 'trend', { x: box.x + 300, y: box.y + 400 }, { x: box.x + 600, y: box.y + 200 });
  check('Precio de una línea de tendencia en el tiempo (interpolado)', await pg.evaluate(id => { const d = gpDraw.get(id), [a, b] = d.points, m = (a.t + b.t) / 2; return Math.abs(GPPanel._debug.linePrice(d, m) - (a.p + b.p) / 2) < 1e-6 && GPPanel._debug.linePrice(d, b.t + 1e6) === null; }, tl));
  // menu del grafico vacio
  await pg.mouse.click(box.x + 200, box.y + 500, { button: 'right' }); await pg.waitForTimeout(150);
  check('Clic derecho en el gráfico: "Crear alerta en <precio>…"', !!(await pg.$('#gpDrawMenu [data-dm="alertAt"]')));
  await pg.keyboard.press('Escape'); await pg.mouse.click(box.x + 5, box.y + 5);
  // notificaciones
  await pg.click('#gpSideRail [data-side="notif"]'); await pg.waitForTimeout(100);
  const rows = await pg.$$eval('#gpNotifList [data-nid]', r => r.length);
  check('Notificaciones: historial con lo que pasó', rows === (await pg.evaluate(() => GPPanel.notifs().length)) && rows >= 3, rows);
  await pg.click('#gpNotifTabs [data-nf="system"]'); check('Filtro "Sistema" (vacío: no hubo eventos de sistema)', (await pg.$$eval('#gpNotifList [data-nid]', r => r.length)) === 0);
  await pg.click('#gpNotifTabs [data-nf="all"]'); await pg.click('#gpNotifRead'); await pg.waitForTimeout(80);
  check('Marcar todas como leídas', await pg.$eval('#gpNotifBadge', e => e.hidden) && (await pg.$$eval('#gpNotifList .is-new', r => r.length)) === 0);
  await pg.screenshot({ path: path.join(OUT, 'exp-3-avisos.png') });
  await pg.click('#gpNotifClear'); await pg.waitForTimeout(80);
  check('Borrar el historial', (await pg.evaluate(() => GPPanel.notifs().length)) === 0);
  await pg.click('#gpSideRail [data-side="alertas"]'); await pg.waitForTimeout(100);
  await pg.screenshot({ path: path.join(OUT, 'exp-4-alertas.png') });
  const nA = await pg.evaluate(() => GPPanel.alerts().length);
  await pg.click('#gpAlertBody [data-aid] [data-adel]'); await pg.waitForTimeout(80);
  check('Eliminar una alerta', (await pg.evaluate(() => GPPanel.alerts().length)) === nA - 1);
  const aid0 = await pg.$eval('#gpAlertBody [data-aid]', e => e.dataset.aid), on0 = await pg.evaluate(id => GPPanel.alerts().find(a => a.id === id).on, aid0);
  await pg.click('#gpAlertBody [data-aid="' + aid0 + '"] .gp-switch'); await pg.waitForTimeout(80);
  check('Pausar / activar con el interruptor', (await pg.evaluate(id => GPPanel.alerts().find(a => a.id === id).on, aid0)) === !on0);

  /* ================= 9. calendario (el mismo del sitio) ================= */
  await pg.click('#gpSideRail [data-side="calendario"]'); await pg.waitForTimeout(1500);
  const cal = await pg.evaluate(() => ({ cards: document.querySelectorAll('#eventsCalendarBlock .cal-card').length, table: getComputedStyle(document.querySelector('#eventsCalendarBlock .cal-table') || document.body).display }));
  check('Calendario: carga los eventos (datos simulados) en tarjetas', cal.cards >= 1 && cal.table === 'none', cal);
  await pg.screenshot({ path: path.join(OUT, 'exp-5-calendario.png') });

  /* ================= 10. lista: secciones, listas favoritas, duplicar, menu de fila ================= */
  await pg.click('#gpSideRail [data-side="lista"]'); await pg.waitForTimeout(100);
  await pg.click('#gpWatchName'); await pg.waitForTimeout(100);
  const hasSec = !!(await pg.$('#gpListMenu [data-lact="section"]'));
  check('Menú de listas: agregar sección / duplicar / favorita', hasSec && !!(await pg.$('#gpListMenu [data-lact="dup"]')) && !!(await pg.$('#gpListMenu [data-lact="fav"]')));
  await pg.evaluate(() => { window.prompt = () => 'Altcoins'; });
  await pg.click('#gpListMenu [data-lact="section"]'); await pg.waitForTimeout(150);
  check('Sección agregada', await pg.evaluate(() => GPApp.state.watchlist.some(x => x === '###Altcoins')));
  await pg.click('#gpWatchList [data-id="BINANCE:BTCUSDT"]', { button: 'right' }); await pg.waitForTimeout(100);
  await pg.click('#gpRowMenu [data-ract="bottom"]'); await pg.waitForTimeout(100);
  check('Menú de la fila: mover al final', await pg.evaluate(() => GPApp.state.watchlist[GPApp.state.watchlist.length - 1] === 'BINANCE:BTCUSDT'));
  await pg.click('#gpWatchName'); await pg.click('#gpListMenu [data-lact="dup"]'); await pg.waitForTimeout(150);
  check('Duplicar la lista', (await pg.evaluate(() => GPApp.state.lists.length)) === 2);
  check('1400: sin errores de consola', !errs.length, errs);
  await browser.close();

  /* ================= 11. celular: vertical → acostado → vertical (EMULADO) ================= */
  ({ browser, ctx, pg, errs } = await open({ ...devices['Pixel 7'] }, STATE, V1));
  const before = await pg.evaluate(() => ({ n: gpDraw.count(), st: localStorage.getItem('skc-gp-estado-v1') }));
  const w1 = (await chartBox(pg)).w;
  check('Celular vertical: sin desborde', await noOverflow(pg));
  await pg.setViewportSize({ width: 915, height: 412 }); await pg.evaluate(() => dispatchEvent(new Event('orientationchange'))); await pg.waitForTimeout(900);
  const land = await pg.evaluate(() => { const c = document.getElementById('gpChart').getBoundingClientRect(), app = document.documentElement; const outs = [...document.querySelectorAll('.gp-top button, .gp-tools button, .gp-side-rail button')].filter(b => b.offsetParent && b.getBoundingClientRect().right > innerWidth + 1).length;
    return { cw: Math.round(c.width), ch: Math.round(c.height), sw: app.scrollWidth, iw: innerWidth, h: getComputedStyle(app).getPropertyValue('--gp-app-h'), outs, n: gpDraw.count() }; });
  check('Acostado: el gráfico se agranda al nuevo ancho', land.cw > w1 + 200, land);
  check('Acostado: sin desborde y ningún botón fuera de pantalla', land.sw <= land.iw + 1 && land.outs === 0, land);
  check('Acostado: la altura se recalcula (--gp-app-h = alto visible)', parseInt(land.h) === 412, land.h);
  check('Acostado: mismos dibujos', land.n === before.n);
  await pg.screenshot({ path: path.join(OUT, 'exp-6-acostado.png') });
  await pg.setViewportSize({ width: 412, height: 915 }); await pg.evaluate(() => dispatchEvent(new Event('orientationchange'))); await pg.waitForTimeout(900);
  const back = await pg.evaluate(() => ({ n: gpDraw.count(), st: localStorage.getItem('skc-gp-estado-v1'), sw: document.documentElement.scrollWidth, iw: innerWidth }));
  check('De vuelta a vertical: mismos dibujos y ajustes, sin desborde', back.n === before.n && back.sw <= back.iw + 1 && JSON.parse(back.st).symbol === JSON.parse(before.st).symbol && JSON.parse(back.st).tf === JSON.parse(before.st).tf);
  await pg.click('#gpWatchToggle'); await pg.waitForTimeout(400);
  check('Celular: pestañas del panel (sin riel)', await pg.$eval('#gpSideTabs', e => getComputedStyle(e).display === 'flex') && await pg.$eval('#gpSideRail', e => getComputedStyle(e).display === 'none'));
  for(const k of ['alertas', 'arbol', 'calendario', 'notif', 'lista']){ await pg.click('#gpSideTabs [data-side="' + k + '"]'); await pg.waitForTimeout(250); if(!(await noOverflow(pg))) check('Celular: desborde en ' + k, false); }
  check('Celular: los 5 paneles sin desborde', await noOverflow(pg));
  await pg.click('#gpSideTabs [data-side="alertas"]'); await pg.waitForTimeout(200);
  await pg.screenshot({ path: path.join(OUT, 'exp-7-movil-alertas.png') });
  check('Celular: sin errores de consola', !errs.length, errs);
  await browser.close();

  /* ================= 12. iPhone (Safari EMULADO con el motor de Chromium: solo tamaños y tactil) ================= */
  ({ browser, ctx, pg, errs } = await open({ ...devices['iPhone 13 landscape'] }, STATE, V1));
  check('iPhone acostado (emulado): sin desborde', await noOverflow(pg));
  check('iPhone acostado (emulado): sin errores', !errs.length, errs);
  await browser.close();

  const bad = results.filter(r => !r.ok);
  console.log('\n' + (results.length - bad.length) + ' de ' + results.length + ' pruebas OK' + (bad.length ? '; FALLAN: ' + bad.map(b => b.name).join(' | ') : ''));
  process.exit(bad.length ? 1 : 0);
})().catch(e => { console.error(e); process.exit(2); });
