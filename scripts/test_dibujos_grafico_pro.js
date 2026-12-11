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
  // agarrar la linea en el CENTRO de una vela (en el borde entre dos, el redondeo de la vela de inicio y la de fin
  // puede dar 3 o 4 segun un decimal del ancho del grafico; eso no es lo que se prueba aqui)
  { const tm = Math.floor((before[0].t + before[1].t) / 2 / 3600) * 3600;
    const xc = await pg.evaluate(t => gpDraw._debug.timeToX(t), tm), cb = await chartBox(pg);
    const k = (cb.x + xc - (await ptPage(pg, tl, 0)).x) / ((await ptPage(pg, tl, 1)).x - (await ptPage(pg, tl, 0)).x);
    const a0 = await ptPage(pg, tl, 0), a1 = await ptPage(pg, tl, 1);
    m = { x: cb.x + xc, y: a0.y + (a1.y - a0.y) * k }; }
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
  const tlBefore = await pts(pg, tl);
  await pg.keyboard.down('Control'); await drag(pg, m, { x: m.x + 40, y: m.y + 70 }); await pg.keyboard.up('Control');
  const cloneId = await lastId(pg);
  check('Clonar (Ctrl + arrastrar): hay una copia nueva y el original no se movió', (await pg.evaluate(() => gpDraw.count())) === n0 + 2 && same(await pts(pg, tl), tlBefore) && cloneId !== tl && !same(await pts(pg, cloneId), tlBefore));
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

  // --- ocultar y volver a mostrar (se comprueba con clics reales, no solo la marca)
  const selAfterClick = async (x, y) => { await pg.mouse.click(box.x + 900, box.y + 760); await pg.mouse.click(box.x + x, box.y + y); await pg.waitForTimeout(450); const r = await pg.evaluate(() => gpDraw.selected().map(d => d.id)); await pg.mouse.click(box.x + 900, box.y + 760); await pg.waitForTimeout(450); return r; };
  const hidId = ord[ord.length - 1]; // el de arriba en ese lugar
  check('Antes de ocultar: un clic ahí lo selecciona', (await selAfterClick(430, 610))[0] === hidId);
  await pg.mouse.click(box.x + 430, box.y + 610, { button: 'right' }); await pg.click('#gpDrawMenu [data-dm="hide"]');
  check('Ocultar: queda marcado como oculto', (await pg.evaluate(() => gpDraw.hiddenCount())) === 1 && (await pg.evaluate(id => gpDraw.get(id).hidden, hidId)) === true);
  const sh1 = await selAfterClick(430, 610);
  check('Ocultar: un clic donde estaba ya NO lo selecciona y no se dibuja', !sh1.includes(hidId) && !(await pg.evaluate(id => gpDraw._debug.shown(id), hidId)), sh1);
  await pg.click('#gpDrawEye'); await pg.click('#gpDrawPop [data-eye="hidden"]');
  check('Ojo: "volver a mostrar los ocultos"', (await pg.evaluate(() => gpDraw.hiddenCount())) === 0);
  check('Vuelto a mostrar: un clic ahí lo selecciona otra vez', (await selAfterClick(430, 610))[0] === hidId);
  await pg.click('#gpDrawEye'); await pg.click('#gpDrawPop [data-eye="all"]');
  const sh2 = await selAfterClick(430, 610);
  check('Ojo: ocultar todos (no se dibuja ninguno ni se puede seleccionar)', (await pg.evaluate(() => gpDraw.hideAll() && gpDraw.all().every(d => !gpDraw._debug.shown(d.id)))) && !sh2.length, sh2);
  await pg.click('#gpDrawEye'); await pg.click('#gpDrawPop [data-eye="all"]');
  check('Ojo: mostrar todos otra vez', (await selAfterClick(430, 610))[0] === hidId);

  // --- visibilidad por temporalidad
  await pg.evaluate(id => gpDraw.select([id]), o1);
  await pg.click('#gpDrawBar [data-db="props"]'); await pg.click('#gpDrawForm [data-tab="vis"]');
  await pg.uncheck('#gpDrawForm [name="vis.hour.on"]'); await pg.click('#gpDrawForm button[type="submit"]');
  const hid1h = await pg.evaluate(() => gpDraw._debug.hit(430 - 0, 650));
  const oc = await ptPage(pg, o1, 0);
  const hitAt = (x, y) => pg.evaluate(([x, y]) => gpDraw._debug.hit(x - document.getElementById('gpChart').getBoundingClientRect().left - gpDraw._debug.leftW(), y - document.getElementById('gpChart').getBoundingClientRect().top), [x, y]);
  check('Visibilidad: apagado en horas, no aparece en 1H', (await hitAt(oc.x + 2, oc.y + 2)) !== o1 && !(await pg.evaluate(id => gpDraw._debug.shown(id), o1)), hid1h);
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

  {
  /* =========================== AUDITORIA (correcciones P1-P7) =========================== */
  // --- funciones puras: se prueban dentro de la pagina con GPDibujos.util
  ({ browser, pg, errs } = await open({ viewport: { width: 1400, height: 860 } }, STATE, []));
  const U = await pg.evaluate(() => {
    const u = GPDibujos.util, out = {};
    // P1: ticks que no son potencia de 10
    const TICKS = [0.25, 0.125, 0.0025, 0.05, 0.00000001, 1e-10, 0.01, 0.5, 5];
    let bad = [];
    TICKS.forEach(t => {
      const dec = u.tickDecimals(t);
      for(let i = 0; i < 400; i++){
        const p = (i % 2 ? -1 : 1) * Math.pow(10, (i % 13) - 6) * (1 + i * 0.6180339887);
        const r = u.roundToTick(p, t), q = r / t;
        const multiple = Math.abs(q - Math.round(q)) <= Math.abs(q) * 1e-12 + 1e-9, /* ruido de la division: relativo al tamaño */ decOk = +r.toFixed(dec) === r, near = Math.abs(r - p) <= t / 2 + Math.abs(p) * 1e-12 + 1e-18;
        if(!multiple || !decOk || !near) bad.push({ t, p, r });
      }
    });
    out.tickBad = bad.slice(0, 5); out.tickBadN = bad.length;
    out.tickCases = [u.roundToTick(1.25, 0.25), u.roundToTick(1.3, 0.25), u.roundToTick(1.38, 0.25), u.roundToTick(0.0625, 0.125), u.roundToTick(1.00375, 0.0025), u.roundToTick(0.30000000000000004, 0.05), u.roundToTick(0.000000123456, 0.00000001)];
    out.tickDec = TICKS.map(u.tickDecimals);
    out.tickStr = [u.tickStr(0.0000091234567891, 1e-10), u.tickStr(1.3, 0.25), u.tickStr(92744.05, 0.01)];
    // P2: meses de calendario
    const M = (y, m) => Date.UTC(y, m, 1) / 1000, D = 86400;
    const bars = []; for(let k = 0; k < 23; k++) bars.push({ time: M(2023, k) }); // ene-2023 ... nov-2024
    const L = bars.length - 1, f = l => u.lToT(bars, 30 * D, true, l);
    out.m = {
      next: f(L + 1) === M(2024, 11), year: f(L + 2) === M(2025, 0), feb: f(L + 3) === M(2025, 1), mar: f(L + 4) === M(2025, 2),
      half28: f(L + 3.5) === M(2025, 1) + 14 * D, half30: f(L + 5.5) === M(2025, 3) + 15 * D, half31: f(L + 2.5) === M(2025, 0) + 15.5 * D,
      half29: f(L + 39.5) === M(2028, 1) + 14.5 * D, before: f(-1) === M(2022, 11), beforeHalf: f(-0.5) === M(2022, 11) + 15.5 * D,
    };
    let rt = 0; for(let l = -30; l <= L + 60; l += 0.37){ rt = Math.max(rt, Math.abs(u.tToL(bars, 30 * D, true, f(l)) - l)); }
    out.m.roundTrip = rt;
    const bars2 = bars.concat([{ time: M(2024, 11) }]), tf = M(2025, 2) + 3 * D; // aparece la vela de dic-2024
    out.m.newBarSameIndex = Math.abs(u.tToL(bars, 0, true, tf) - u.tToL(bars2, 0, true, tf)) < 1e-9 && u.lToT(bars, 0, true, L + 4.25) === u.lToT(bars2, 0, true, L + 4.25);
    const hb = []; for(let k = 0; k < 50; k++) hb.push({ time: 1.7e9 + k * 3600 }); // horaria: igual que antes
    out.m.hourSame = u.tToL(hb, 3600, false, hb[49].time + 5400) === 49 + 1.5 && u.lToT(hb, 3600, false, -2.5) === hb[0].time - 2.5 * 3600;
    // P4: porcentajes y posiciones
    out.pct = [u.pctChange(100, 110), u.pctChange(0, 5), u.pctChange(-100, -90), u.pctChange(-100, -110), u.pctChange(-1, 1), u.fmtPct(null), u.fmtPct(-0.001), u.fmtPct(12.345)];
    const pos = [['long', 100, 110, 5], ['short', 100, 110, 5], ['long', 0, 0, 5], ['short', 0, 0, 5], ['long', -50, -50, 0], ['short', -50, -40, 5], ['long', -50, -60, 5], ['long', 0, -3, 5]];
    out.pos = pos.map(([ty, e, tp, fb]) => { const r = u.positionPrices(ty, e, tp, fb); return { ty, e, ...r, ok: ty === 'long' ? r.tp > e && r.sl < e : r.tp < e && r.sl > e }; });
    // P5: simplificacion de trazos
    const line = Array.from({ length: 500 }, (_, i) => ({ x: i * 2, y: 100 + i * 0.5 }));
    const zig = Array.from({ length: 401 }, (_, i) => ({ x: i, y: (i % 100 < 50 ? i % 100 : 100 - i % 100) * 2 }));
    const wav = Array.from({ length: 800 }, (_, i) => ({ x: i * 1.5, y: 200 + Math.sin(i / 17) * 60 + Math.sin(i / 3.1) * 4 }));
    const keepW = u.simplifyIdx(wav, 0.6);
    let dev = 0; for(let a = 0; a < keepW.length - 1; a++){ const A = wav[keepW[a]], B = wav[keepW[a + 1]];
      for(let i = keepW[a] + 1; i < keepW[a + 1]; i++){ const P = wav[i], dx = B.x - A.x, dy = B.y - A.y, l2 = dx * dx + dy * dy; let t = l2 ? ((P.x - A.x) * dx + (P.y - A.y) * dy) / l2 : 0; t = Math.max(0, Math.min(1, t)); dev = Math.max(dev, Math.hypot(P.x - A.x - t * dx, P.y - A.y - t * dy)); } }
    out.simp = { line: u.simplifyIdx(line, 0.6).length, zig: u.simplifyIdx(zig, 0.6), wav: keepW.length, dev };
    // P7: validacion
    out.val = [
      GPDibujos.migrate({ type: 'trend', points: [{ t: 1, p: NaN }, { t: 2, p: 3 }] }),
      GPDibujos.migrate({ type: 'rect', points: [{ t: 1, p: 2 }] }),
      GPDibujos.migrate({ type: 'nope', points: [{ t: 1, p: 2 }] }),
      GPDibujos.migrate(null), GPDibujos.migrate('x'), GPDibujos.migrate({ type: 'trend' }),
      GPDibujos.migrate({ type: 'barpattern', points: [{ t: 1, p: 2 }], pattern: [[0, 1, -1, 'x']] }),
    ].map(v => v === null);
    out.valOk = [
      GPDibujos.migrate({ type: 'brush', points: [{ t: 1, p: 2 }, { t: 'x', p: 1 }, { t: 3, p: 4 }] }),
      GPDibujos.migrate({ id: 'old', type: 'trend', points: [{ t: '1', p: '2' }, { t: 3, p: 4 }], color: '#f23645' }),
      GPDibujos.migrate({ type: 'fibext', points: [{ t: 1, p: 2 }, { t: 3, p: 4 }] }),
      GPDibujos.migrate({ type: 'barpattern', points: [{ t: 1, p: 2 }], pattern: [[0, 1, -1, 0.5]] }),
    ].map(v => v && v.points.length);
    return out;
  });
  check('P1 tick: 3600 precios x 9 ticks (0,25 0,125 0,0025 0,05 1e-8 1e-10...) siempre dan un múltiplo exacto, sin decimales de más, a menos de medio tick', U.tickBadN === 0, U.tickBad);
  check('P1 tick: casos 1,25 / 1,3 / 1,38 con 0,25; 0,0625 con 0,125; 1,00375 con 0,0025; 0,3 con 0,05; 1e-8', same(U.tickCases, [1.25, 1.25, 1.5, 0.125, 1.005, 0.3, 0.00000012]), U.tickCases);
  check('P1 tick: decimales de cada tick', same(U.tickDec, [2, 3, 4, 2, 8, 10, 2, 1, 0]), U.tickDec);
  check('P3 precio con 10 decimales como texto exacto (sin "1e-10")', same(U.tickStr, ['0.0000091235', '1.25', '92744.05']), U.tickStr);
  check('P2 mensual: siguiente mes, cambio de año, febrero y marzo', U.m.next && U.m.year && U.m.feb && U.m.mar, U.m);
  check('P2 mensual: media vela = mitad de ESE mes (28, 29, 30 y 31 días)', U.m.half28 && U.m.half29 && U.m.half30 && U.m.half31, U.m);
  check('P2 mensual: antes de la primera vela también por meses', U.m.before && U.m.beforeHalf, U.m);
  check('P2 mensual: ida y vuelta tiempo <-> vela exacta', U.m.roundTrip < 1e-9, U.m.roundTrip);
  check('P2 mensual: al aparecer una vela nueva, un punto en el futuro no se mueve', U.m.newBarSameIndex);
  check('P2 las demás temporalidades calculan igual que antes', U.m.hourSame);
  check('P4 %: normal, base 0 (sin %), base negativa con el signo de la variación, cruce de cero', same(U.pct.slice(0, 5), [10, null, 10, -10, 200]), U.pct);
  check('P4 %: sin referencia se muestra "—%", y -0,001 % no se ve como "-0.00%"', U.pct[5] === '—%' && U.pct[6] === '0.00%' && U.pct[7] === '+12.35%', U.pct.slice(5));
  check('P4 posiciones: larga = objetivo arriba y stop abajo; corta al revés; también con entrada 0 o negativa', U.pos.every(p => p.ok), U.pos);
  check('P4 posición con entrada 0 y objetivo 0: usa la distancia de respaldo (no queda de alto 0)', U.pos[2].tp === 5 && U.pos[2].sl === -2.5, U.pos[2]);
  check('P5 simplificar: una recta de 500 puntos queda en 2', U.simp.line === 2, U.simp.line);
  check('P5 simplificar: un zigzag conserva todas sus esquinas', same(U.simp.zig, [0, 50, 100, 150, 200, 250, 300, 350, 400]), U.simp.zig);
  check('P5 simplificar: una curva se reduce y ningún punto quitado queda a más de 0,6 px', U.simp.wav < 400 && U.simp.dev <= 0.6 + 1e-9, U.simp);
  check('P7 rechaza: precio NaN, rectángulo de 1 punto, tipo desconocido, null, texto, sin puntos, patrón dañado', U.val.every(Boolean), U.val);
  check('P7 acepta: pincel con un punto malo (lo quita), dibujo viejo con números como texto, Fib. ext. a medio colocar, patrón de velas', same(U.valOk, [2, 2, 2, 1]), U.valOk);

  // --- P7 en la pagina: los danados no rompen nada, no se dibujan y NO se borran del navegador
  const capOn = () => pg.evaluate(() => { window.__txt = []; if(!window.__capHooked){ window.__capHooked = true; const f = CanvasRenderingContext2D.prototype.fillText; CanvasRenderingContext2D.prototype.fillText = function(t, x, y){ if(window.__txt) window.__txt.push({ t: String(t), x, y, a: this.textAlign, b: this.textBaseline }); return f.apply(this, arguments); }; } });
  const frame = () => pg.evaluate(() => new Promise(r => { gpDraw.refresh(); requestAnimationFrame(() => requestAnimationFrame(r)); }));
  const BAD = [{ id: 'b1', type: 'trend', points: [{ t: T0, p: 'abc' }, { t: T0 + 3600, p: 90000 }] }, { id: 'b2', type: 'rect', points: [{ t: T0, p: 90000 }] }, { id: 'b3', type: 'nope', points: [] }];
  await capOn();
  await pg.evaluate(([bad, T0]) => {
    const good = [{ id: 'g1', type: 'text', points: [{ t: T0, p: 92000 }], text: 'SIGO-VIVO' },
      { id: 'g2', type: 'text', points: [{ t: T0 + 7200, p: 91500 }], text: 'ROTO', style: { txt: 'basura' } }]; // estilo danado: falla al dibujarse
    localStorage.setItem('skc-gp-dibujos:BINANCE:BTCUSDT', JSON.stringify(bad.concat(good)));
    gpDraw.setDrawings(bad.concat(good));
  }, [BAD, T0]);
  await frame();
  const v7 = await pg.evaluate(() => ({ n: gpDraw.count(), inv: gpDraw.invalidCount(), txt: window.__txt.map(t => t.t), toast: document.getElementById('gpToast').textContent }));
  check('P7 página: se cargan los 2 válidos, 3 dañados quedan aparte y se avisa', v7.n === 2 && v7.inv === 3 && /dañados/.test(v7.toast), v7);
  check('P7 página: un dibujo que falla al dibujarse no impide dibujar los demás', v7.txt.includes('SIGO-VIVO'), v7.txt);
  await pg.evaluate(() => { gpDraw.select(['g1']); gpDraw.nudge(1, 0); }); // un cambio cualquiera -> se guarda
  const st7 = await stored(pg);
  check('P7 página: al guardar otro cambio, los dañados siguen guardados tal cual (no se borran)', ['b1', 'b2', 'b3'].every(id => st7.some(d => d.id === id)) && st7.find(d => d.id === 'b1').points[0].p === 'abc', st7.map(d => d.id));

  // --- P4 en la pagina: rango de precios desde 0 y con precios negativos (etiquetas reales del lienzo)
  await pg.evaluate(T0 => gpDraw.setDrawings([
    { id: 'z0', type: 'pricerange', points: [{ t: T0, p: 0 }, { t: T0 + 5 * 3600, p: 90000 }] },
    { id: 'zn', type: 'pricerange', points: [{ t: T0 + 6 * 3600, p: -100 }, { t: T0 + 9 * 3600, p: -90 }] },
    { id: 'zl', type: 'long', points: [{ t: T0 + 10 * 3600, p: -50 }, { t: T0 + 20 * 3600, p: -40 }, { t: T0 + 20 * 3600, p: -55 }] },
  ]), T0);
  await capOn(); await frame();
  const t4 = await pg.evaluate(() => window.__txt.map(t => t.t));
  const rz = t4.find(t => /90,000\.00/.test(t) && /ticks/.test(t)), rn = t4.find(t => /\+10\.00 /.test(t) && /ticks/.test(t)), tpL = t4.find(t => /^Objetivo/.test(t)), slL = t4.find(t => /^Stop/.test(t));
  check('P4 página: rango desde precio 0 muestra "—%" (no Infinity ni NaN)', rz && /\(—%\)/.test(rz) && !t4.some(t => /Infinity|NaN/.test(t)), rz);
  check('P4 página: rango de -100 a -90 dice +10.00% (sube)', rn && /\(\+10\.00%\)/.test(rn), rn);
  check('P4 página: posición larga con entrada -50: objetivo +20.00% y stop -10.00%', /\+20\.00%/.test(tpL || '') && /-10\.00%/.test(slL || ''), { tpL, slL });
  await pg.evaluate(() => gpDraw.setDrawings([]));
  check('P1-P7: sin errores de consola', !errs.length, errs);
  await browser.close();

  // --- P3: moneda con precio de 10 decimales (0,0000092...)
  ({ browser, pg, errs } = await open({ viewport: { width: 1400, height: 860 } }, { ...STATE, symbol: 'BINANCE:TINYUSDT' }, []));
  const b3 = await chartBox(pg);
  const tk = await pg.evaluate(() => gpDraw.tick());
  check('P3: el tick del gráfico es 1e-10 (antes se cortaba en 1e-8)', Math.abs(tk - 1e-10) < 1e-22, tk);
  await pg.evaluate(T0 => gpDraw.setDrawings([{ id: 'th', type: 'hline', points: [{ t: T0, p: 0.0000091234567891 }] }]), T0);
  await pg.evaluate(() => gpDraw.select(['th']));
  const ax3 = await pg.evaluate(() => gpDraw._debug.axisLabels().p);
  check('P3: la etiqueta del eje muestra los 10 decimales', ax3.includes('0.0000091235'), ax3);
  await pg.click('#gpDrawBar [data-db="props"]'); await pg.click('#gpDrawForm [data-tab="coords"]');
  const f3 = await pg.$eval('#gpDrawForm [name="pt0.p"]', e => ({ v: e.value, step: e.step }));
  check('P3: el campo de precio muestra 0.0000091235 con paso 0.0000000001', f3.v === '0.0000091235' && f3.step === '0.0000000001', f3);
  await pg.click('#gpDrawForm [data-tab="style"]'); await pg.fill('#gpDrawForm [name="line.width"]', '3').catch(() => {});
  await pg.$eval('#gpDrawForm [name="line.color"]', e => { e.value = '#ff9800'; e.dispatchEvent(new Event('input', { bubbles: true })); });
  await pg.click('#gpDrawForm button[type="submit"]');
  const p3 = await pg.evaluate(() => gpDraw.get('th').points[0].p);
  check('P3: cambiar el color en la ventana NO redondea el precio guardado', p3 === 0.0000091234567891, p3);
  await pg.click('#gpDrawBar [data-db="props"]'); await pg.click('#gpDrawForm [data-tab="coords"]');
  await pg.fill('#gpDrawForm [name="pt0.p"]', '0.0000090001'); await pg.click('#gpDrawForm button[type="submit"]');
  check('P3: escribir 0.0000090001 lo guarda exacto', (await pg.evaluate(() => gpDraw.get('th').points[0].p)) === 0.0000090001);
  const lg3 = await pg.evaluate(() => document.getElementById('gpLegend') ? document.getElementById('gpLegend').textContent : '');
  check('P3: la leyenda del gráfico también muestra los decimales reales', /0\.00000\d{5}/.test(lg3), lg3.slice(0, 120));
  check('P3: sin errores de consola', !errs.length, errs);
  await browser.close();

  // --- P2 en la pagina: grafico mensual
  ({ browser, pg, errs } = await open({ viewport: { width: 1400, height: 860 } }, { ...STATE, tf: '1M' }, []));
  const bm = await chartBox(pg);
  await pickTool(pg, 'lineas', 'trend');
  // primer punto en una vela, segundo en el espacio a la derecha (futuro)
  const lastX = await pg.evaluate(() => { const b = gpDraw._debug.timeToX(Date.UTC(2026, 11, 1) / 1000); return b; });
  await pg.mouse.click(bm.x + lastX - 120, bm.y + 300); await pg.waitForTimeout(80);
  await pg.mouse.click(bm.x + Math.min(lastX + 60, (await pg.evaluate(() => gpDraw._debug.paneW())) - 5), bm.y + 250); await pg.waitForTimeout(200);
  const mt = await pg.evaluate(() => { const a = gpDraw.all(); return a[a.length - 1].points.map(p => p.t); });
  const isMonthStart = t => { const d = new Date(t * 1000); return d.getUTCDate() === 1 && d.getUTCHours() === 0 && d.getUTCMinutes() === 0; };
  check('P2 página (1M): los dos puntos caen en inicio de mes, también el del futuro', mt.length === 2 && mt.every(isMonthStart) && mt[1] > Date.UTC(2026, 11, 1) / 1000, mt.map(t => new Date(t * 1000).toISOString()));
  const vm = await pg.evaluate(() => gpDraw._debug.verify());
  check('P2 página (1M): x de los puntos = eje del gráfico', vm.max <= 0.5, vm);
  check('P2 página (1M): sin errores de consola', !errs.length, errs);
  await browser.close();

  // --- rectangulo completo, almacenamiento lleno, ciclo de vida
  ({ browser, pg, errs } = await open({ viewport: { width: 1400, height: 860 } }, STATE, [
    { v: 2, id: 'R', type: 'rect', points: [{ t: T0 + 6 * 3600, p: 92800 }, { t: T0 + 30 * 3600, p: 90800 }] },
  ]));
  const bx = await chartBox(pg);
  const rp = () => pts(pg, 'R');
  const R0 = await rp();
  await pg.evaluate(() => gpDraw.select(['R'])); await pg.waitForTimeout(100);
  const scr = await pg.evaluate(() => gpDraw._debug.screenPts(gpDraw.get('R')).map(p => ({ x: p.x + gpDraw._debug.leftW(), y: p.y })));
  const [A, B] = scr, mx = (A.x + B.x) / 2, my = (A.y + B.y) / 2, bpx = await barPx(pg);
  const H8 = [ // agarre, posicion, que debe cambiar: [t0, p0, t1, p1]
    ['esquina 1', A.x, A.y, [1, 1, 0, 0]], ['esquina 2', B.x, B.y, [0, 0, 1, 1]], ['esquina abajo-izq.', A.x, B.y, [1, 0, 0, 1]], ['esquina arriba-der.', B.x, A.y, [0, 1, 1, 0]],
    ['lado de arriba', mx, A.y, [0, 1, 0, 0]], ['lado de abajo', mx, B.y, [0, 0, 0, 1]], ['lado izquierdo', A.x, my, [1, 0, 0, 0]], ['lado derecho', B.x, my, [0, 0, 1, 0]],
  ];
  for(const [name, hx, hy, exp] of H8){
    await drag(pg, { x: bx.x + hx, y: bx.y + hy }, { x: bx.x + hx + 2 * bpx, y: bx.y + hy - 30 });
    const r = await rp();
    const ch = [r[0].t !== R0[0].t, r[0].p !== R0[0].p, r[1].t !== R0[1].t, r[1].p !== R0[1].p].map(Number);
    check('Rectángulo, agarre "' + name + '": cambia solo lo que corresponde', same(ch, exp), { ch, exp });
    await pg.keyboard.press('Control+z');
    check('Rectángulo, agarre "' + name + '": Ctrl+Z lo deja como estaba', same(await rp(), R0));
  }
  // etiquetas de precio y fecha en los ejes al seleccionarlo
  const axR = await pg.evaluate(() => gpDraw._debug.axisLabels());
  const expT = await pg.evaluate(([a, b]) => [a, b].map(t => { const d = new Date(t * 1000), pad = n => String(n).padStart(2, '0'); return d.toLocaleDateString('es', { day: '2-digit', month: 'short', year: '2-digit' }) + ' ' + pad(d.getHours()) + ':' + pad(d.getMinutes()); }), [R0[0].t, R0[1].t]);
  check('Rectángulo: al seleccionarlo, sus 2 precios y sus 2 fechas aparecen en los ejes', axR.p.includes('92,800.00') && axR.p.includes('90,800.00') && expT.every(t => axR.t.includes(t)), { p: axR.p, t: axR.t, expT });
  // las 9 posiciones del texto (se mide donde se escribe de verdad en el lienzo)
  await capOn();
  const box9 = { x: Math.min(A.x, B.x) - (await pg.evaluate(() => gpDraw._debug.leftW())), y: Math.min(A.y, B.y), w: Math.abs(B.x - A.x), h: Math.abs(B.y - A.y) };
  const pos9 = [];
  for(const pos of ['tl', 'tc', 'tr', 'ml', 'mc', 'mr', 'bl', 'bc', 'br']){
    await pg.evaluate(pos => gpDraw.update(['R'], d => { d.text = 'Zona'; d.style = Object.assign({}, d.style, { txt: Object.assign({}, gpDraw.styleOf(d).txt, { pos }) }); }, false), pos);
    await pg.evaluate(() => { window.__txt = []; }); await frame();
    const c = await pg.evaluate(() => window.__txt.filter(t => t.t === 'Zona').pop());
    const ex = { l: box9.x + 6, c: box9.x + box9.w / 2, r: box9.x + box9.w - 6 }[pos[1]], ey = { t: box9.y + 6, m: box9.y + box9.h / 2 - 13 * 1.25 / 2, b: box9.y + box9.h - 6 - 13 * 1.25 }[pos[0]];
    pos9.push({ pos, ok: !!c && Math.abs(c.x - ex) < 1 && Math.abs(c.y - ey) < 1 && c.a === { l: 'left', c: 'center', r: 'right' }[pos[1]], c, ex, ey });
  }
  check('Rectángulo: el texto se ubica bien en las 9 posiciones', pos9.every(p => p.ok), pos9.filter(p => !p.ok));
  await pg.evaluate(() => gpDraw.update(['R'], d => { delete d.text; }, false));
  // ventana: precio superior e inferior, independientes, escribiendo tecla por tecla (bug que encontro Juan)
  const openCoords = async () => { await pg.evaluate(() => gpDraw.select(['R'])); await pg.click('#gpDrawBar [data-db="props"]'); await pg.click('#gpDrawForm [data-tab="coords"]'); };
  const typeIn = async (name, v) => { await pg.click('#gpDrawForm [name="' + name + '"]', { clickCount: 3 }); await pg.keyboard.press('Control+a'); await pg.keyboard.type(v, { delay: 20 }); };
  const hiLo = async () => { const r = await rp(); return [Math.max(r[0].p, r[1].p), Math.min(r[0].p, r[1].p)]; };
  await openCoords();
  await typeIn('rect.top', '93500');
  const hl1 = await hiLo(), f1 = await pg.$eval('#gpDrawForm [name="rect.bot"]', e => e.value);
  check('Rectángulo: escribir 93500 en "Precio superior" tecla por tecla NO toca el inferior (bug de Juan)', same(hl1, [93500, 90800]) && f1 === '90800.00', { hl1, f1 });
  await typeIn('rect.bot', '91200');
  const hl2 = await hiLo(), f2 = await pg.$eval('#gpDrawForm [name="rect.top"]', e => e.value);
  check('Rectángulo: escribir 91200 en "Precio inferior" NO toca el superior', same(hl2, [93500, 91200]) && f2 === '93500.00', { hl2, f2 });
  await pg.click('#gpDrawForm [data-dcancel]');
  check('Rectángulo: Cancelar deshace los dos cambios', same(await rp(), R0));
  await openCoords(); await typeIn('rect.top', '93500'); await pg.click('#gpDrawForm button[type="submit"]');
  const acc = await hiLo();
  check('Rectángulo: Aceptar guarda el cambio', same(acc, [93500, 90800]), acc);
  await pg.keyboard.press('Control+z');
  check('Rectángulo: Ctrl+Z después de Aceptar lo devuelve', same(await rp(), R0));
  await pg.keyboard.press('Control+y');
  check('Rectángulo: Ctrl+Y lo vuelve a aplicar', same(await hiLo(), [93500, 90800]));
  // P6: si el sistema interrumpe un arrastre, no queda nada a medias
  const Rc0 = await rp(), u0 = await pg.evaluate(() => gpDraw.canUndo());
  const mid = await midPage(pg, 'R');
  await pg.mouse.move(mid.x, mid.y); await pg.mouse.down(); await pg.mouse.move(mid.x + 60, mid.y + 40, { steps: 6 });
  const moving = !same(await rp(), Rc0);
  await pg.evaluate(() => window.dispatchEvent(new PointerEvent('pointercancel', { pointerId: 1, pointerType: 'mouse', bubbles: true })));
  await pg.mouse.up();
  check('P6 pointercancel: el arrastre interrumpido vuelve a donde estaba y no entra al historial', moving && same(await rp(), Rc0) && (await pg.evaluate(() => gpDraw.canUndo())) === u0, { moving });
  // P5: almacenamiento lleno
  await pg.evaluate(() => { window.__realSet = Storage.prototype.setItem; Storage.prototype.setItem = function(k, v){ if(/^skc-gp-dibuj/.test(k)) throw new DOMException('lleno', 'QuotaExceededError'); return window.__realSet.call(this, k, v); }; });
  const before5 = await pg.evaluate(() => localStorage.getItem('skc-gp-dibujos:BINANCE:BTCUSDT'));
  await pg.evaluate(() => gpDraw.select(['R'])); await pg.keyboard.press('Control+c'); await pg.waitForTimeout(100);
  check('P5 lleno: Ctrl+C avisa que NO se pudo copiar', /No se pudo copiar/.test(await pg.$eval('#gpToast', e => e.hidden ? '' : e.textContent)));
  await pg.mouse.click(bx.x + 900, bx.y + 760); await pg.mouse.click(B.x + bx.x, my + bx.y, { button: 'right' });
  await pg.click('#gpDrawMenu [data-dm="copy"]');
  check('P5 lleno: "Copiar" del menú avisa el error (no un "copiado" falso)', /No se pudo copiar/.test(await pg.$eval('#gpToast', e => e.textContent)));
  check('P5 lleno: copy() devuelve -1', (await pg.evaluate(() => gpDraw.copy())) === -1);
  await pg.evaluate(() => { gpDraw.select(['R']); gpDraw.nudge(1, 0); });
  check('P5 lleno: un cambio que no se pudo guardar se avisa claramente', /No se pudo guardar/.test(await pg.$eval('#gpToast', e => e.textContent)));
  check('P5 lleno: no se borró nada de lo guardado ni de la pantalla', (await pg.evaluate(() => localStorage.getItem('skc-gp-dibujos:BINANCE:BTCUSDT'))) === before5 && (await pg.evaluate(() => gpDraw.count())) === 1);
  await pg.evaluate(() => { Storage.prototype.setItem = window.__realSet; });
  // P5: un trazo largo a pincel se guarda simplificado y conserva su forma
  await pickTool(pg, 'pinceles', 'brush');
  const sx = bx.x + 120, sy = bx.y + 560; // trazo en V: 180 pasos subiendo y 180 bajando (punta en sx+180, sy-72; final en sx+360)
  await pg.mouse.move(sx, sy); await pg.mouse.down();
  for(let i = 1; i <= 360; i++) await pg.mouse.move(sx + i, sy - (i <= 180 ? i * 0.4 : 72 - (i - 180) * 0.4));
  await pg.mouse.up(); await pg.waitForTimeout(150);
  const br = await pg.evaluate(() => { const d = gpDraw.all().filter(x => x.type === 'brush').pop(); return d ? { n: d.points.length, s: gpDraw._debug.screenPts(d).map(p => ({ x: p.x + gpDraw._debug.leftW(), y: p.y })) } : null; });
  const tipOk = br && br.s.some(p => Math.hypot(p.x - (sx - bx.x + 180), p.y - (sy - bx.y - 72)) < 4);
  const endsOk = br && Math.hypot(br.s[0].x - (sx - bx.x), br.s[0].y - (sy - bx.y)) < 4 && Math.hypot(br.s[br.n - 1].x - (sx - bx.x + 360), br.s[br.n - 1].y - (sy - bx.y)) < 4;
  check('P5 pincel: un trazo de 360 movimientos se guarda con pocos puntos (~110 sin simplificar) y conserva inicio, punta y final', br && br.n <= 8 && tipOk && endsOk, br && { n: br.n, tipOk, endsOk });
  // P6: listeners: destruir suelta todo; crear otra instancia sobre el mismo grafico no duplica
  const lc = await pg.evaluate(() => {
    const opts = gpDraw._debug.opts(), old = gpDraw, n0 = old._debug.listeners();
    const UI = document.getElementById('gpChart').parentElement.__gpDrawUI, nUi = UI.listeners();
    const e2 = GPDibujos.create(opts);
    const ui2 = GPDibujosUI.init({ draw: e2, wrap: document.getElementById('gpChart').parentElement, toast(){}, fmt: String, visCats: [] });
    const r = { n0, nUi, oldAfter: old._debug.listeners(), oldUi: UI.listeners(), newN: e2._debug.listeners(), newUi: ui2.listeners(), bars: document.querySelectorAll('#gpDrawBar').length, modals: document.querySelectorAll('#gpDrawModal').length };
    e2.destroy(); ui2.destroy();
    r.afterDestroy = e2._debug.listeners() + ui2.listeners(); r.barsAfter = document.querySelectorAll('#gpDrawBar').length;
    return r;
  });
  check('P6: crear otra instancia sobre el mismo gráfico suelta la anterior (sin listeners ni ventanas duplicadas)', lc.n0 > 0 && lc.oldAfter === 0 && lc.oldUi === 0 && lc.newN === lc.n0 && lc.newUi === lc.nUi && lc.bars === 1 && lc.modals === 1, lc);
  check('P6: destroy() quita todos los listeners y elementos', lc.afterDestroy === 0 && lc.barsAfter === 0, lc);
  check('Auditoría (rectángulo, almacenamiento, ciclo de vida): sin errores de consola', !errs.length, errs);
  await browser.close();

  }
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
