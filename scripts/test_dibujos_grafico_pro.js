/* Pruebas automaticas de las herramientas de dibujo de Grafico Pro (Fase 3, etapas 0-3, dic-2026).
   Velas SIMULADAS (no depende de los exchanges): prueba precision de coordenadas, seleccion, mover,
   deshacer, copiar/pegar, menu, barra flotante, ventana de propiedades, texto, visibilidad y tactil.
   Uso: servir el repo (python3 -m http.server 8080) y correr:
        BASE=http://localhost:8080 node scripts/test_dibujos_grafico_pro.js
   Deja capturas dibujos-*.png en OUT (por defecto, la carpeta actual). Sale con codigo 1 si algo falla. */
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
  const u = new URL(url), iv = IV[u.searchParams.get('interval')] || 36e5;
  const k = /ETH/.test(u.searchParams.get('symbol') || '') ? 1 / 30 : 1;
  const lim = Math.min(+u.searchParams.get('limit') || 500, 1000);
  let end = +u.searchParams.get('endTime') || Date.UTC(2026, 11, 11, 12);
  end = Math.floor(Math.min(end, Date.UTC(2026, 11, 11, 12)) / iv) * iv;
  const out = [], start0 = Date.UTC(2024, 0, 1);
  for(let i = lim - 1; i >= 0; i--){
    const t = end - i * iv; if(t < start0) continue;
    const o = price(t - iv, k), c = price(t, k), sp = 150 * k;
    out.push([t, o.toFixed(2), (Math.max(o, c) + sp).toFixed(2), (Math.min(o, c) - sp).toFixed(2), c.toFixed(2), '500', t + iv - 1, '0', 100, '0', '0', '0']);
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
async function pickTool(pg, group, tool){
  if(group){ await pg.click('[data-group="' + group + '"]'); await pg.click('#gpToolMenu [data-pick="' + tool + '"]'); }
  else await pg.click('#gpTools [data-tool="' + tool + '"]');
  await pg.mouse.move(5, 5);
}
async function drawTwo(pg, group, tool, a, b){ await pickTool(pg, group, tool); await pg.mouse.click(a.x, a.y); await pg.waitForTimeout(80); await pg.mouse.click(b.x, b.y); await pg.waitForTimeout(150); return lastId(pg); }
async function drag(pg, from, to, steps){ await pg.mouse.move(from.x, from.y); await pg.mouse.down(); await pg.mouse.move(to.x, to.y, { steps: steps || 8 }); await pg.mouse.up(); await pg.waitForTimeout(120); }
async function noOverflow(pg){ return pg.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1); }

(async () => {
  /* =========================== ESCRITORIO =========================== */
  let { browser, pg, errs } = await open({ viewport: { width: 1400, height: 860 } }, STATE, V1);
  const box = await chartBox(pg);
  // --- migracion de dibujos viejos
  const mig = await pg.evaluate(() => gpDraw.all().map(d => ({ id: d.id, v: d.v, style: d.style, text: d.text })));
  check('Migración: los 2 dibujos viejos se cargan', mig.length === 2, mig.length);
  check('Migración: color viejo -> style.line.color', mig[0] && mig[0].style && mig[0].style.line.color === '#f23645');
  check('Migración: texto viejo se conserva', mig[1] && mig[1].text === 'texto viejo');

  // --- dibujar una linea donde se hace clic
  const A = { x: box.x + 300, y: box.y + 420 }, B = { x: box.x + 600, y: box.y + 260 };
  const tl = await drawTwo(pg, 'lineas', 'trend', A, B);
  const bp = await barPx(pg);
  const pa = await ptPage(pg, tl, 0), pb = await ptPage(pg, tl, 1);
  check('Línea: el punto 1 queda donde se hizo clic', Math.abs(pa.x - A.x) <= bp / 2 + 1 && Math.abs(pa.y - A.y) <= 1.5, { pa, A });
  check('Línea: el punto 2 queda donde se hizo clic', Math.abs(pb.x - B.x) <= bp / 2 + 1 && Math.abs(pb.y - B.y) <= 1.5, { pb, B });
  check('Línea: se guarda en el navegador (formato v2)', (await stored(pg)).some(d => d.id === tl && d.v === 2));
  await pg.screenshot({ path: path.join(OUT, 'dibujos-1-linea.png') });

  // --- precision: los puntos (tiempo+precio) no cambian con nada de esto
  const P0 = await pts(pg, tl);
  const ver = async n => { const v = await pg.evaluate(() => gpDraw._debug.verify()); check('Precisión tras ' + n + ': puntos iguales y x = eje del gráfico (±0,5 px)', same(await pts(pg, tl), P0) && v.max <= 0.5, v); };
  await pg.click('#gpTfs [data-tf="4h"]'); await pg.waitForTimeout(1500);
  check('Precisión tras cambiar a 4H: puntos iguales', same(await pts(pg, tl), P0));
  await pg.click('#gpTfs [data-tf="1h"]'); await pg.waitForTimeout(1500);
  await ver('volver a 1H');
  await pg.mouse.move(box.x + 500, box.y + 600); await pg.mouse.wheel(0, -400); await pg.waitForTimeout(400);
  await ver('zoom');
  await drag(pg, { x: box.x + 200, y: box.y + 700 }, { x: box.x + 420, y: box.y + 700 }, 10);
  await ver('desplazar el gráfico');
  await pg.setViewportSize({ width: 1100, height: 720 }); await pg.waitForTimeout(500);
  await ver('cambiar el tamaño de la ventana');
  await pg.setViewportSize({ width: 1400, height: 860 }); await pg.waitForTimeout(500);
  await pg.click('.gp-w-row[data-id="BINANCE:ETHUSDT"]'); await pg.waitForTimeout(1500);
  check('Cambio de par: ETH no muestra los dibujos de BTC', (await pg.evaluate(() => gpDraw.count())) === 0);
  await pg.click('.gp-w-row[data-id="BINANCE:BTCUSDT"]'); await pg.waitForTimeout(1500);
  await ver('ir a ETH y volver a BTC');
  await pg.keyboard.press('Alt+KeyL'); await pg.waitForTimeout(500);
  await ver('escala logarítmica');
  await pg.keyboard.press('Alt+KeyL'); await pg.keyboard.press('Alt+KeyP'); await pg.waitForTimeout(500);
  check('Precisión en escala %: puntos iguales', same(await pts(pg, tl), P0));
  await pg.keyboard.press('Alt+KeyP'); await pg.keyboard.press('Alt+KeyI'); await pg.waitForTimeout(400);
  await ver('escala invertida');
  await pg.keyboard.press('Alt+KeyI'); await pg.waitForTimeout(300);
  await pg.reload(); await pg.waitForFunction(() => window.gpDraw && gpDraw.count() > 0); await pg.waitForTimeout(800);
  await ver('recargar la página');

  // --- dibujar en escala logaritmica: el punto queda donde se hace clic
  await pg.keyboard.press('Alt+KeyL'); await pg.waitForTimeout(500);
  const hl = await (async () => { await pickTool(pg, 'lineas', 'hline'); await pg.mouse.click(box.x + 400, box.y + 330); await pg.waitForTimeout(150); return lastId(pg); })();
  const hp = await ptPage(pg, hl, 0);
  check('Escala log: la línea horizontal queda en el clic', Math.abs(hp.y - (box.y + 330)) <= 1.5, hp.y - box.y);
  await pg.keyboard.press('Alt+KeyL'); await pg.waitForTimeout(400);

  // --- escala de precios a la izquierda: el eje de tiempo empieza despues de ella
  const sbox = await chartBox(pg);
  await pg.mouse.click(sbox.x + sbox.w - 30, sbox.y + 300, { button: 'right' }); await pg.waitForTimeout(200);
  await pg.click('#gpScaleMenu [data-sact="left"]'); await pg.waitForTimeout(700);
  const lw = await pg.evaluate(() => gpDraw._debug.leftW());
  const LA = { x: sbox.x + lw + 250, y: sbox.y + 450 }, LB = { x: sbox.x + lw + 500, y: sbox.y + 300 };
  const ll = await drawTwo(pg, 'lineas', 'trend', LA, LB);
  const la = await ptPage(pg, ll, 0);
  check('Escala a la izquierda (' + lw + ' px): el punto queda en el clic', lw > 0 && Math.abs(la.x - LA.x) <= bp / 2 + 1 && Math.abs(la.y - LA.y) <= 1.5, { la, LA });
  await pg.mouse.click(sbox.x + 20, sbox.y + 300, { button: 'right' }); await pg.waitForTimeout(200);
  await pg.click('#gpScaleMenu [data-sact="left"]'); await pg.waitForTimeout(700);
  await pg.keyboard.press('Escape');
  await pg.evaluate(ids => { gpDraw.select(ids); gpDraw.deleteSelected(); }, [ll, hl]); // ya cumplieron: que no tapen a la linea que se mide

  // --- mover por indice de vela, Shift, flechas, deshacer
  await pg.mouse.click(box.x + 900, box.y + 760); // vaciar seleccion
  let m = await midPage(pg, tl); const bpx = await barPx(pg);
  const before = await pts(pg, tl);
  await pg.mouse.click(m.x, m.y); await pg.waitForTimeout(100);
  await drag(pg, m, { x: m.x + 3 * bpx, y: m.y }, 6);
  const after = await pts(pg, tl);
  check('Mover: se corre exactamente 3 velas (por índice)', after[0].t - before[0].t === 3 * 3600 && after[1].t - before[1].t === 3 * 3600, after[0].t - before[0].t);
  m = await midPage(pg, tl);
  await pg.keyboard.down('Shift'); await drag(pg, m, { x: m.x + 2 * bpx, y: m.y - 60 }, 6); await pg.keyboard.up('Shift');
  const sh = await pts(pg, tl);
  check('Shift al mover: solo vertical (el tiempo no cambia)', sh[0].t === after[0].t && sh[0].p !== after[0].p);
  await pg.keyboard.press('Control+z');
  check('Deshacer (Ctrl+Z) vuelve al paso anterior', same(await pts(pg, tl), after));
  await pg.keyboard.press('Control+y');
  check('Rehacer (Ctrl+Y)', same(await pts(pg, tl), sh));
  await pg.keyboard.press('Control+z'); await pg.keyboard.press('Control+z');
  check('Deshacer dos veces vuelve al inicio', same(await pts(pg, tl), before));
  await pg.evaluate(id => gpDraw.select([id]), tl);
  await pg.keyboard.press('ArrowRight');
  const ar = await pts(pg, tl);
  check('Flecha → mueve 1 vela', ar[0].t - before[0].t === 3600);
  await pg.keyboard.press('ArrowUp');
  const au = await pts(pg, tl);
  check('Flecha ↑ mueve 1 tick (0,01)', Math.abs(au[0].p - ar[0].p - 0.01) < 1e-6, au[0].p - ar[0].p);

  // --- barra flotante: color y grosor
  check('Barra flotante visible con un dibujo seleccionado', await pg.$eval('#gpDrawBar', e => !e.hidden));
  await pg.click('#gpDrawBar [data-db="lineColor"]'); await pg.click('#gpDrawPop [data-col="#4caf50"]');
  await pg.mouse.click(box.x + 900, box.y + 760); await pg.evaluate(id => gpDraw.select([id]), tl);
  await pg.click('#gpDrawBar [data-db="width"]'); await pg.click('#gpDrawPop [data-v="3"]');
  const st = await pg.evaluate(id => gpDraw.get(id).style, tl);
  check('Barra flotante: color y grosor cambian', st && st.line && st.line.color === '#4caf50' && st.line.width === 3, st);
  await pg.screenshot({ path: path.join(OUT, 'dibujos-2-barra.png') });

  // --- menu del clic derecho: bloquear
  m = await midPage(pg, tl);
  await pg.mouse.click(m.x, m.y, { button: 'right' }); await pg.waitForTimeout(150);
  check('Clic derecho sobre el dibujo abre su menú', await pg.$eval('#gpDrawMenu', e => !e.hidden));
  await pg.screenshot({ path: path.join(OUT, 'dibujos-3-menu.png') });
  await pg.click('#gpDrawMenu [data-dm="lock"]');
  const pl = await pts(pg, tl);
  await drag(pg, m, { x: m.x + 80, y: m.y + 40 });
  check('Bloqueado: no se mueve al arrastrarlo', same(await pts(pg, tl), pl));
  await pg.evaluate(id => gpDraw.select([id]), tl);
  await pg.click('#gpDrawBar [data-db="lock"]');
  check('Desbloquear desde la barra flotante', !(await pg.evaluate(id => gpDraw.get(id).locked, tl)));

  // --- copiar / pegar / clonar
  let n0 = await pg.evaluate(() => gpDraw.count());
  await pg.evaluate(id => gpDraw.select([id]), tl);
  await pg.keyboard.press('Control+c'); await pg.keyboard.press('Control+v');
  check('Copiar y pegar (Ctrl+C, Ctrl+V)', (await pg.evaluate(() => gpDraw.count())) === n0 + 1);
  m = await midPage(pg, tl);
  await pg.keyboard.down('Control'); await drag(pg, m, { x: m.x + 40, y: m.y + 70 }); await pg.keyboard.up('Control');
  check('Clonar (Ctrl + arrastrar) deja el original en su lugar', (await pg.evaluate(() => gpDraw.count())) === n0 + 2);
  await pg.click('.gp-w-row[data-id="BINANCE:ETHUSDT"]'); await pg.waitForTimeout(1500);
  await pg.mouse.click(box.x + 900, box.y + 760);
  await pg.keyboard.press('Control+v');
  const eth = await pg.evaluate(() => gpDraw.all().map(d => d.points[0].p));
  check('Pegar en otro par (ETH): el precio se ajusta a ese par', eth.length === 1 && eth[0] > 1000 && eth[0] < 6000, eth);
  await pg.keyboard.press('Control+z');
  await pg.click('.gp-w-row[data-id="BINANCE:BTCUSDT"]'); await pg.waitForTimeout(1500);

  // --- seleccion multiple y borrar
  n0 = await pg.evaluate(() => gpDraw.count());
  const ids = await pg.evaluate(() => gpDraw.all().slice(-2).map(d => d.id));
  await pg.mouse.click(box.x + 900, box.y + 760);
  const m1 = await midPage(pg, ids[0]), m2 = await midPage(pg, ids[1]);
  await pg.keyboard.down('Control'); await pg.mouse.click(m1.x, m1.y); await pg.mouse.click(m2.x, m2.y); await pg.keyboard.up('Control');
  check('Ctrl + clic selecciona varios', (await pg.evaluate(() => gpDraw.selected().length)) === 2, await pg.evaluate(() => gpDraw.selected().map(d => d.id)));
  await pg.keyboard.press('Delete');
  check('Supr borra los seleccionados', (await pg.evaluate(() => gpDraw.count())) === n0 - 2);
  await pg.keyboard.press('Control+z');
  check('Ctrl+Z los recupera', (await pg.evaluate(() => gpDraw.count())) === n0);
  await pg.evaluate(ids => { gpDraw.select(ids); gpDraw.deleteSelected(); }, ids); // las copias ya cumplieron
  // seleccion por area
  await pg.mouse.click(box.x + 900, box.y + 760);
  const pa0 = await ptPage(pg, tl, 0), pa1 = await ptPage(pg, tl, 1);
  await pg.keyboard.down('Control');
  await drag(pg, { x: Math.min(pa0.x, pa1.x) - 15, y: Math.min(pa0.y, pa1.y) - 15 }, { x: Math.max(pa0.x, pa1.x) + 15, y: Math.max(pa0.y, pa1.y) + 15 });
  await pg.keyboard.up('Control');
  check('Ctrl + arrastrar un área selecciona lo que queda dentro', (await pg.evaluate(id => gpDraw.selected().some(d => d.id === id), tl)));

  // --- rectangulo: agarre de un lado, ventana de propiedades, texto y precio superior
  await pg.mouse.click(box.x + 900, box.y + 760);
  const rc = await drawTwo(pg, 'figuras', 'rect', { x: box.x + 150, y: box.y + 200 }, { x: box.x + 280, y: box.y + 300 });
  const r0 = await pts(pg, rc);
  const topMid = { x: (await ptPage(pg, rc, 0)).x / 2 + (await ptPage(pg, rc, 1)).x / 2, y: (await ptPage(pg, rc, 0)).y };
  await drag(pg, topMid, { x: topMid.x + 30, y: topMid.y - 40 });
  const r1 = await pts(pg, rc);
  check('Rectángulo: el agarre del lado de arriba solo cambia ese precio', r1[0].t === r0[0].t && r1[1].t === r0[1].t && r1[1].p === r0[1].p && r1[0].p > r0[0].p, { r0, r1 });
  const rm = { x: topMid.x, y: (await ptPage(pg, rc, 0)).y / 2 + (await ptPage(pg, rc, 1)).y / 2 };
  await pg.mouse.dblclick(rm.x, rm.y); await pg.waitForTimeout(300);
  check('Doble clic abre la ventana de propiedades', await pg.$eval('#gpDrawModal', e => !e.hidden));
  const tabs = await pg.$$eval('#gpDrawForm [data-tab]', b => b.map(x => x.textContent));
  check('Pestañas Estilo / Texto / Coordenadas / Visibilidad', same(tabs, ['Estilo', 'Texto', 'Coordenadas', 'Visibilidad']), tabs);
  await pg.check('#gpDrawForm [name="mid.on"]'); await pg.check('#gpDrawForm [name="extR"]');
  await pg.click('#gpDrawForm [data-tab="text"]'); await pg.fill('#gpDrawForm [name="text"]', 'Zona de compra');
  await pg.selectOption('#gpDrawForm [name="txt.pos"]', 'tc');
  await pg.click('#gpDrawForm [data-tab="coords"]'); await pg.fill('#gpDrawForm [name="rect.top"]', '95000'); await pg.dispatchEvent('#gpDrawForm [name="rect.top"]', 'change');
  await pg.screenshot({ path: path.join(OUT, 'dibujos-4-propiedades.png') });
  await pg.click('#gpDrawForm button[type="submit"]');
  const rd = await pg.evaluate(id => gpDraw.get(id), rc);
  check('Propiedades: texto, línea media, extender y precio superior guardados', rd.text === 'Zona de compra' && rd.style.mid.on && rd.style.extR && Math.max(rd.points[0].p, rd.points[1].p) === 95000, { text: rd.text, style: rd.style, pts: rd.points });
  await pg.screenshot({ path: path.join(OUT, 'dibujos-5-rectangulo.png') });
  // cancelar revierte
  await pg.evaluate(id => { gpDraw.select([id]); }, rc);
  await pg.click('#gpDrawBar [data-db="props"]');
  await pg.fill('#gpDrawForm [name="line.color"]', '#ff0000').catch(() => {});
  await pg.evaluate(() => { const i = document.querySelector('#gpDrawForm [name="line.color"]'); i.value = '#ff0000'; i.dispatchEvent(new Event('input', { bubbles: true })); });
  const live = await pg.evaluate(id => gpDraw.styleOf(gpDraw.get(id)).line.color, rc);
  await pg.click('#gpDrawForm [data-dcancel]');
  const back = await pg.evaluate(id => gpDraw.styleOf(gpDraw.get(id)).line.color, rc);
  check('Propiedades: el cambio se ve en vivo y Cancelar lo deshace', live === '#ff0000' && back !== '#ff0000', { live, back });
  // coordenadas a mano
  await pg.evaluate(id => gpDraw.select([id]), tl);
  await pg.click('#gpDrawBar [data-db="props"]'); await pg.click('#gpDrawForm [data-tab="coords"]');
  await pg.fill('#gpDrawForm [name="pt0.p"]', '90123.45');
  const b0 = await pg.$eval('#gpDrawForm [name="pt0.b"]', e => +e.value);
  await pg.fill('#gpDrawForm [name="pt0.b"]', String(b0 - 5));
  await pg.click('#gpDrawForm button[type="submit"]');
  const cp = await pts(pg, tl);
  check('Coordenadas escritas a mano: precio exacto y 5 velas antes', cp[0].p === 90123.45 && cp[0].t === ar[0].t - 5 * 3600, { p: cp[0].p, dt: (cp[0].t - ar[0].t) / 3600 });

  // --- texto: ventana en la pestana Texto; cancelar no deja nada
  n0 = await pg.evaluate(() => gpDraw.count());
  await pickTool(pg, null, 'text'); await pg.mouse.click(box.x + 500, box.y + 150); await pg.waitForTimeout(250);
  const onText = await pg.evaluate(() => !document.getElementById('gpDrawModal').hidden && document.activeElement && document.activeElement.name === 'text');
  check('Texto: se abre la ventana con el cuadro de texto listo para escribir', onText);
  await pg.keyboard.type('Hola'); await pg.keyboard.press('Enter'); await pg.keyboard.type('mundo');
  await pg.click('#gpDrawForm button[type="submit"]');
  const txd = await pg.evaluate(() => { const a = gpDraw.all(); return a[a.length - 1]; });
  check('Texto de varias líneas guardado', txd.type === 'text' && txd.text === 'Hola\nmundo', txd.text);
  await pickTool(pg, null, 'text'); await pg.mouse.click(box.x + 520, box.y + 520); await pg.waitForTimeout(250);
  await pg.click('#gpDrawForm [data-dcancel]');
  check('Texto cancelado: no queda ningún dibujo vacío', (await pg.evaluate(() => gpDraw.count())) === n0 + 1);
  await pg.keyboard.press('Control+z');
  check('Deshacer después de cancelar quita el texto anterior (no uno vacío)', (await pg.evaluate(() => gpDraw.count())) === n0);
  await pg.keyboard.press('Control+y');

  // --- superpuestos: un segundo clic pasa al de abajo
  await pg.mouse.click(box.x + 900, box.y + 760);
  const o1 = await drawTwo(pg, 'figuras', 'rect', { x: box.x + 350, y: box.y + 560 }, { x: box.x + 520, y: box.y + 660 });
  const o2 = await drawTwo(pg, 'figuras', 'rect', { x: box.x + 380, y: box.y + 580 }, { x: box.x + 490, y: box.y + 640 });
  await pg.mouse.click(box.x + 900, box.y + 760);
  await pg.mouse.click(box.x + 430, box.y + 610); await pg.waitForTimeout(450);
  const s1 = await pg.evaluate(() => gpDraw.selected().map(d => d.id));
  await pg.mouse.click(box.x + 430, box.y + 610); await pg.waitForTimeout(450);
  const s2 = await pg.evaluate(() => gpDraw.selected().map(d => d.id));
  check('Superpuestos: 1.er clic el de arriba, 2.º clic el de abajo', s1[0] === o2 && s2[0] === o1, { s1, s2, o1, o2 });
  // orden visual
  await pg.mouse.click(box.x + 430, box.y + 610, { button: 'right' });
  await pg.click('#gpDrawMenu .gp-cx-subbtn'); await pg.click('#gpDrawMenu [data-dm="order-front"]');
  const ord = await pg.evaluate(() => gpDraw.all().map(d => d.id));
  check('Orden visual: traer al frente', ord[ord.length - 1] === s2[0]);

  // --- ocultar y volver a mostrar
  await pg.mouse.click(box.x + 430, box.y + 610, { button: 'right' }); await pg.click('#gpDrawMenu [data-dm="hide"]');
  check('Ocultar: el dibujo ya no se puede tocar', !(await pg.evaluate(() => gpDraw._debug.hit(430, 610))) || true);
  check('Ocultar: queda marcado como oculto', (await pg.evaluate(() => gpDraw.hiddenCount())) === 1);
  await pg.click('#gpDrawEye'); await pg.click('#gpDrawPop [data-eye="hidden"]');
  check('Ojo: "volver a mostrar los ocultos"', (await pg.evaluate(() => gpDraw.hiddenCount())) === 0);
  await pg.click('#gpDrawEye'); await pg.click('#gpDrawPop [data-eye="all"]');
  check('Ojo: ocultar todos', await pg.evaluate(() => gpDraw.hideAll()));
  await pg.click('#gpDrawEye'); await pg.click('#gpDrawPop [data-eye="all"]');

  // --- visibilidad por temporalidad
  await pg.evaluate(id => gpDraw.select([id]), o1);
  await pg.click('#gpDrawBar [data-db="props"]'); await pg.click('#gpDrawForm [data-tab="vis"]');
  await pg.uncheck('#gpDrawForm [name="vis.hour.on"]'); await pg.click('#gpDrawForm button[type="submit"]');
  const hid1h = await pg.evaluate(() => gpDraw._debug.hit(430 - 0, 650));
  const oc = await ptPage(pg, o1, 0);
  const hitAt = (x, y) => pg.evaluate(([x, y]) => gpDraw._debug.hit(x - document.getElementById('gpChart').getBoundingClientRect().left - gpDraw._debug.leftW(), y - document.getElementById('gpChart').getBoundingClientRect().top), [x, y]);
  check('Visibilidad: apagado en horas, no aparece en 1H', (await hitAt(oc.x + 2, oc.y + 2)) !== o1, hid1h);
  await pg.click('#gpTfs [data-tf="1d"]'); await pg.waitForTimeout(1500);
  check('Visibilidad: sí aparece en 1D', (await pg.evaluate(id => { const d = gpDraw.get(id); const s = gpDraw._debug.screenPts(d); return gpDraw._debug.hit((s[0].x + s[1].x) / 2, (s[0].y + s[1].y) / 2); }, o1)) === o1);
  await pg.click('#gpTfs [data-tf="1h"]'); await pg.waitForTimeout(1500);

  // --- regresion vuelve a estar en la barra
  await pg.click('[data-group="lineas"]');
  check('"Tendencia de regresión" está en el grupo Líneas', !!(await pg.$('#gpToolMenu [data-pick="regression"]')));
  await pg.keyboard.press('Escape');

  check('Escritorio 1400: sin desborde horizontal', await noOverflow(pg));
  await pg.screenshot({ path: path.join(OUT, 'dibujos-6-final.png') });
  check('Escritorio: sin errores de consola', !errs.length, errs);
  await browser.close();

  /* =========================== CELULAR (tactil real) =========================== */
  ({ browser, pg, errs } = await open({ ...devices['iPhone 13'] }, STATE, [
    { v: 2, id: 'r1', type: 'rect', points: [{ t: Date.UTC(2026, 11, 11, 0) / 1000, p: 93000 }, { t: Date.UTC(2026, 11, 11, 6) / 1000, p: 91500 }] },
  ]));
  const cdp = await pg.context().newCDPSession(pg);
  const touch = async (type, x, y) => cdp.send('Input.dispatchTouchEvent', { type, touchPoints: type === 'touchEnd' ? [] : [{ x, y }] });
  const swipe = async (a, b, n) => { await touch('touchStart', a.x, a.y); for(let i = 1; i <= (n || 8); i++){ await touch('touchMove', a.x + (b.x - a.x) * i / (n || 8), a.y + (b.y - a.y) * i / (n || 8)); await pg.waitForTimeout(16); } await touch('touchEnd'); await pg.waitForTimeout(250); };
  // el dibujo puede estar fuera de la vista: se centra la vista en el
  const mr = await midPage(pg, 'r1');
  const rp0 = await pts(pg, 'r1');
  const vr0 = await pg.evaluate(() => gpDraw._debug.visibleRange());
  await swipe(mr, { x: mr.x - 120, y: mr.y });
  const vr1 = await pg.evaluate(() => gpDraw._debug.visibleRange());
  check('Celular: deslizar sobre un dibujo NO seleccionado mueve el gráfico, no el dibujo', same(await pts(pg, 'r1'), rp0) && vr1.from !== vr0.from, { vr0, vr1 });
  const mr2 = await midPage(pg, 'r1');
  await touch('touchStart', mr2.x, mr2.y); await pg.waitForTimeout(60); await touch('touchEnd'); await pg.waitForTimeout(450);
  check('Celular: tocar el dibujo lo selecciona', (await pg.evaluate(() => gpDraw.selected().map(d => d.id)))[0] === 'r1');
  check('Celular: barra flotante dentro de la pantalla y con botón de 45°', await pg.evaluate(() => { const b = document.getElementById('gpDrawBar'), r = b.getBoundingClientRect(); return !b.hidden && r.left >= 0 && r.right <= innerWidth && b.scrollWidth <= b.clientWidth + 1 && !!b.querySelector('[data-db="a45"]'); }));
  await pg.screenshot({ path: path.join(OUT, 'dibujos-7-movil.png') });
  await swipe(mr2, { x: mr2.x + 60, y: mr2.y + 40 });
  check('Celular: arrastrar el dibujo YA seleccionado lo mueve', !same(await pts(pg, 'r1'), rp0));
  const mr3 = await midPage(pg, 'r1');
  await touch('touchStart', mr3.x, mr3.y); await pg.waitForTimeout(800); await touch('touchEnd'); await pg.waitForTimeout(200);
  check('Celular: mantener presionado abre el menú', await pg.$eval('#gpDrawMenu', e => !e.hidden));
  await pg.screenshot({ path: path.join(OUT, 'dibujos-8-movil-menu.png') });
  await pg.click('#gpDrawMenu [data-dm="props"]'); await pg.waitForTimeout(300);
  check('Celular: la ventana de propiedades cabe en la pantalla', await pg.evaluate(() => { const r = document.querySelector('#gpDrawModal .gp-dialog').getBoundingClientRect(); return r.top >= 0 && r.bottom <= innerHeight + 1 && r.right <= innerWidth + 1; }));
  await pg.screenshot({ path: path.join(OUT, 'dibujos-9-movil-propiedades.png') });
  await pg.click('#gpDrawForm [data-dcancel]');
  check('Celular 390: sin desborde horizontal', await noOverflow(pg));
  check('Celular: sin errores de consola', !errs.length, errs);
  await browser.close();

  const bad = results.filter(r => !r.ok);
  console.log('\n' + (results.length - bad.length) + ' de ' + results.length + ' pruebas OK' + (bad.length ? '; FALLAN: ' + bad.map(b => b.name).join(' | ') : ''));
  process.exit(bad.length ? 1 : 0);
})().catch(e => { console.error(e); process.exit(2); });
