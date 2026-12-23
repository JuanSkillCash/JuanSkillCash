/* El navegador robot del vigilante (dic-2026): abre las páginas del sitio REAL como un visitante, en computador y celular, y anota
   lo que se ve mal. No escribe a nadie: deja el resultado en un archivo y scripts/vigila_robots.py --pagina decide si avisa a Juan.

   Uso: node scripts/vigila_pagina.js [--todo] [--solo ruta,ruta] [--publicado] [--salida archivo.json]
     (nada)       las páginas principales y una sexta parte de las demás; corriendo cada 30 min, cada 3 h pasa por todo el sitio
     --todo       el sitio completo (después de publicar)
     --publicado  antes espera a que salga en vivo la misma versión que hay en el repositorio
   ESPEJO=http://localhost:8765 sirve el sitio desde una copia local, FOTOS=carpeta guarda una captura de lo que falle (pruebas).

   Qué mira en cada página: que abra, errores del código, archivos o imágenes que no cargan, gráficos vacíos, en error o que se quedan
   "cargando", que nada se salga del ancho de la pantalla, y que no se demore demasiado. Lo que falle se vuelve a abrir dos veces más,
   aparte y con calma: solo cuenta lo que falla las tres. */
'use strict';
const fs = require('fs'), path = require('path');
const { chromium } = require('playwright');
const RAIZ = path.join(__dirname, '..'), SITIO = 'https://juanskillcash.com', ESPEJO = process.env.ESPEJO || '';
const arg = n => { const i = process.argv.indexOf(n); return i < 0 ? null : process.argv[i + 1] || true; };
const A_LA_VEZ = 4, CARGA_MAX = 25000, LENTA = 12000;
const VISTAS = {
  computador: { viewport: { width: 1400, height: 900 } },
  celular: { viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true,
    userAgent: 'Mozilla/5.0 (Linux; Android 14; Pixel 7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/140.0 Mobile Safari/537.36 SkillCashVigia/1.0' },
};
const PRINCIPALES = ['', 'herramientas/grafico-pro', 'herramientas/eventos-calendario', 'herramientas/eventos-noticias', 'indicadores',
  'herramientas/inversion/newlistradar', 'herramientas/rangos', 'herramientas/trading/calculadora'];
// GitHub está en Estados Unidos y estas casas de cambio no atienden desde allá: lo que dependa de ellas no se puede juzgar desde aquí
// (de eso avisan los visitantes, assets/js/chismoso.js, y el vigía de Cloudflare)
const NO_ATIENDEN_AQUI = /(^|\.)(binance\.com|bybit\.com|bitunix\.com)$/;
const CASA = /(^|\.)(juanskillcash\.com|juanchodigital86\.workers\.dev|supabase\.co)$/;
const espera = ms => new Promise(r => setTimeout(r, ms));

function paginas() {
  const L = JSON.parse(fs.readFileSync(path.join(RAIZ, 'scripts/pages.json'), 'utf8')).map(p => ({ ruta: p.route, nombre: p.title }));
  const mano = fs.readdirSync(path.join(RAIZ, 'herramientas')).filter(f => f.endsWith('.html')).map(f => 'herramientas/' + f)
    .concat('mentoria.html', 'skillcash-partners.html').filter(f => fs.existsSync(path.join(RAIZ, f)));
  for (const f of mano) {
    const h = fs.readFileSync(path.join(RAIZ, f), 'utf8'), ruta = f.replace(/\.html$/, '');
    if (L.some(p => p.ruta === ruta) || /http-equiv="refresh"/.test(h) || !/<title>/.test(h) || h.length < 3000) continue;
    L.push({ ruta, nombre: h.match(/<title>([^<]*)/)[1] });
  }
  L.unshift({ ruta: '', nombre: 'la portada' });
  L.forEach(p => { p.nombre = p.nombre.replace(/\s*[–|-]\s*SkillCash.*$/, '').replace(/&amp;/g, '&').trim() || p.ruta; });
  return L;
}

async function prepara(ctx, memoria) {
  if (process.env.ANTES) await require(process.env.ANTES)(ctx); // pruebas
  if (ESPEJO) await ctx.route(SITIO + '/**', async r => { const u = new URL(r.request().url());
    try { const x = await fetch(ESPEJO + u.pathname + u.search); await r.fulfill({ status: x.status, contentType: x.headers.get('content-type') || undefined, body: Buffer.from(await x.arrayBuffer()) }); } catch (e) { r.abort().catch(() => {}); } });
  // Binance no atiende a Estados Unidos, pero su copia oficial de datos sí: así se pueden juzgar los gráficos que dependen de sus precios
  await ctx.route(/^https:\/\/api\.binance\.com\/api\//, async r => {
    try { const x = await r.fetch({ url: r.request().url().replace('api.binance.com', 'data-api.binance.vision') }); await r.fulfill({ response: x, headers: { ...x.headers(), 'access-control-allow-origin': '*' } }); } catch (e) { r.abort().catch(() => {}); } });
  // el robot mira, no toca: nada se escribe en la base de datos. Y lo que una página ya leyó en esta ronda no se vuelve a bajar en la siguiente
  await ctx.route(/\.supabase\.co\/rest\//, async r => {
    const q = r.request(); if (q.method() === 'OPTIONS') return r.continue();
    if (!['GET', 'HEAD'].includes(q.method()) && !/\/rpc\//.test(q.url())) return r.abort();
    if (!memoria || q.method() !== 'GET') return r.continue();
    const k = q.url() + '|' + (q.headers().range || '');
    if (!memoria.has(k)) memoria.set(k, r.fetch().then(async x => { const body = await x.body(); memoria.bytes = (memoria.bytes || 0) + body.length; return { status: x.status(), headers: x.headers(), body }; }));
    try { const x = await memoria.get(k); if (x.status >= 400) memoria.delete(k); await r.fulfill(x); } catch (e) { memoria.delete(k); r.abort().catch(() => {}); }
  });
}

/* lo que se ve en la página, desde adentro */
const mira = () => {
  const vis = e => e.offsetParent !== null && getComputedStyle(e).visibility !== 'hidden', o = { cargando: [], error: [], vacio: [], rotas: [] };
  const deQue = e => { const p = e.closest('.indic-panel'); return p ? p.getAttribute('data-indic') : e.id || 'gráfico'; };
  document.querySelectorAll('.indic-panel [id$="Loading"]').forEach(e => { if (vis(e)) o.cargando.push(deQue(e)); });
  document.querySelectorAll('.indic-panel [id$="Error"], .gp-retry').forEach(e => { if (vis(e)) o.error.push(deQue(e)); });
  // gráficos: en cada cuadro tiene que haber al menos uno dibujado
  const pintado = c => {
    if (c.tagName.toLowerCase() === 'svg') return [...c.querySelectorAll('path,polyline,rect,circle,line')].some(p => (p.getAttribute('d') || p.getAttribute('points') || 'xxxxxxxxxxxx').length > 11);
    try { const x = c.getContext('2d'); if (!x) return true; const n = document.createElement('canvas'); n.width = 60; n.height = 40; const y = n.getContext('2d'); y.drawImage(c, 0, 0, 60, 40);
      const d = y.getImageData(0, 0, 60, 40).data; for (let i = 3; i < d.length; i += 4) if (d[i]) return true; return false; } catch (e) { return true; }
  };
  document.querySelectorAll('.indic-panel, #gpChart, .gp-chart').forEach(p => {
    if (!vis(p)) return;
    const g = [...p.querySelectorAll('canvas,svg')].filter(c => { const r = c.getBoundingClientRect(); return r.width > 180 && r.height > 90 && vis(c.parentElement || c); });
    if (g.length && !g.some(pintado)) o.vacio.push(deQue(p));
  });
  document.querySelectorAll('img').forEach(i => { const s = i.getAttribute('src'); if (s && vis(i) && i.complete && !i.naturalWidth && i.src.startsWith(location.origin)) o.rotas.push(i.src.split('/').pop().split('?')[0]); });
  o.ancho = document.documentElement.scrollWidth - innerWidth; o.texto = (document.body.innerText || '').trim().length;
  for (const k of ['cargando', 'error', 'vacio', 'rotas']) o[k] = [...new Set(o[k])];
  return o;
};

async function revisa(br, pag, vista, memoria) {
  const mal = {}, ctx = await br.newContext(VISTAS[vista]), caidos = new Set(), t0 = Date.now();
  try {
    await prepara(ctx, memoria);
    const p = await ctx.newPage(), js = new Set(), arch = new Set(), serv = new Set(); let fin = false;
    // lo que falle dentro de un recuadro ajeno (TradingView, Crypto Bubbles, YouTube) no es nuestro
    p.on('pageerror', e => { if (/https?:\/\//.test(e.stack || '') && !(e.stack || '').includes(SITIO + '/')) return; const m = String(e.message).split('\n')[0].slice(0, 160); if (!/ResizeObserver|play\(\)|AbortError/.test(m)) js.add(m); });
    p.on('requestfailed', q => { if (fin) return; const u = new URL(q.url()), t = q.failure()?.errorText || ''; if (/ABORTED/.test(t)) return; caidos.add(u.hostname);
      if (u.hostname === 'juanskillcash.com') arch.add(u.pathname); });
    p.on('response', r => { const u = new URL(r.url()), s = r.status(); if (s < 400) return; caidos.add(u.hostname);
      if (u.hostname === 'juanskillcash.com' && u.pathname !== '/' + pag.ruta) arch.add(u.pathname + ' (error ' + s + ')'); else if (s >= 500 && CASA.test(u.hostname)) serv.add(u.hostname.split('.')[0].replace(/^nbv\w+/, 'base de datos') + ' (error ' + s + ')'); });
    let r; try { r = await p.goto(SITIO + '/' + pag.ruta, { waitUntil: 'domcontentloaded', timeout: 45000 }); } catch (e) { mal.abre = 'no abre'; return { mal, caidos }; }
    if (r.status() !== 200) { mal.abre = 'no abre (error ' + r.status() + ')'; return { mal, caidos }; }
    if (Date.now() - t0 > LENTA) mal.lenta = 'tarda ' + Math.round((Date.now() - t0) / 1000) + ' segundos en abrir';
    await p.waitForTimeout(3500);
    let o = await p.evaluate(mira);
    for (const t = Date.now(); (o.cargando.length || o.error.length || o.vacio.length) && Date.now() - t < CARGA_MAX;) { await p.waitForTimeout(2000); o = await p.evaluate(mira); }
    fin = true;
    // si lo que falla depende de una casa de cambio que no atiende desde aquí, no se juzga
    const deAfuera = [...caidos].some(h => NO_ATIENDEN_AQUI.test(h)), titulo = pag.nombre;
    if (o.texto < 80) mal.blanca = 'sale en blanco';
    if (js.size) mal.js = 'hay un error en el código: ' + [...js].slice(0, 2).join(' | ');
    if (arch.size) mal.archivo = 'no carga: ' + [...arch].slice(0, 3).join(', ');
    if (serv.size) mal.servidor = 'falla un servidor nuestro: ' + [...serv].slice(0, 3).join(', ');
    if (o.rotas.length) mal.imagen = 'imagen rota: ' + o.rotas.slice(0, 3).join(', ');
    if (o.ancho > 2) mal.ancho = 'algo se sale de la pantalla (' + o.ancho + ' px de más)';
    if (!deAfuera) {
      if (o.error.length) mal.grafico = 'el gráfico sale con error';
      else if (o.cargando.length) mal.grafico = 'el gráfico se queda cargando';
      else if (o.vacio.length) mal.grafico = 'el gráfico sale vacío';
    } else if (o.error.length || o.cargando.length || o.vacio.length) mal._sinJuzgar = titulo;
    if (Object.keys(mal).length && process.env.FOTOS) await p.screenshot({ path: path.join(process.env.FOTOS, (pag.ruta || 'portada').replace(/\//g, '-') + '-' + vista + '.png') }).catch(() => {});
    return { mal, caidos };
  } catch (e) { return { mal: { abre: 'se cierra sola al abrirla' }, caidos, error: String(e).slice(0, 200) }; }
  finally { await ctx.close().catch(() => {}); }
}

async function publicado() {
  const v = h => (h.match(/\/assets\/[\w./-]+\.(?:js|css)\?v=[0-9a-f]{8}/g) || []).sort().join();
  // la de main en ESTE momento: mientras se espera, el robot que sincroniza las páginas u otra publicación pueden cambiarla
  const git = (...x) => require('child_process').execFileSync('git', x, { cwd: RAIZ, maxBuffer: 64e6, stdio: ['ignore', 'pipe', 'ignore'] }).toString();
  const delRepo = () => { try { git('fetch', '-q', '--depth=1', 'origin', 'main'); return v(git('show', 'FETCH_HEAD:index.html')); } catch (e) { return v(fs.readFileSync(path.join(RAIZ, 'index.html'), 'utf8')); } };
  for (const t = Date.now(); Date.now() - t < 14 * 60e3; await espera(20000)) {
    try { if (v(await (await fetch(SITIO + '/?vigia=' + Date.now(), { signal: AbortSignal.timeout(20000) })).text()) === delRepo()) return true; } catch (e) { /* se vuelve a mirar */ }
  }
  return false;
}

(async () => {
  const L = paginas(), solo = arg('--solo'), ronda = Math.floor(Date.now() / 18e5), problemas = {}, revisadas = [], t0 = Date.now(); let cuales;
  if (typeof solo === 'string') cuales = L.filter(p => solo.split(',').includes(p.ruta));
  else if (arg('--todo')) cuales = L;
  else { const resto = L.filter(p => !PRINCIPALES.includes(p.ruta)); cuales = L.filter(p => PRINCIPALES.includes(p.ruta)).concat(resto.filter((_, i) => i % 6 === ronda % 6)); }
  if (arg('--publicado')) { revisadas.push('publicacion'); if (!await publicado()) problemas.publicacion = { nombre: 'Publicación', que: 'lo último que se publicó no ha salido en la página después de 14 minutos' }; }
  const br = await chromium.launch(process.env.CANAL ? { channel: process.env.CANAL } : {}), memoria = new Map();
  const cola = cuales.flatMap(p => Object.keys(VISTAS).map(v => ({ p, v }))), malas = [], sinJuzgar = new Set(), caidos = {};
  const anota = r => { for (const h of r.caidos) caidos[h] = (caidos[h] || 0) + 1; if (r.mal._sinJuzgar) sinJuzgar.add(r.mal._sinJuzgar); delete r.mal._sinJuzgar; return r; };
  let i = 0;
  await Promise.all(Array.from({ length: A_LA_VEZ }, async () => { while (i < cola.length) { const c = cola[i++], r = anota(await revisa(br, c.p, c.v, memoria)); revisadas.push('pag:' + c.p.ruta + ':' + c.v); if (Object.keys(r.mal).length) malas.push({ ...c, mal: r.mal }); } }));
  // si se cayó casi todo no hace falta mirar cada una tres veces: con unas pocas se confirma
  for (let vez = 0; vez < 2; vez++) {
    const revisar = malas.filter(m => Object.keys(m.mal).length).slice(0, 24); if (!revisar.length) break;
    await espera(15000); let j = 0;
    await Promise.all([0, 1].map(async () => { while (j < revisar.length) { const m = revisar[j++], r = anota(await revisa(br, m.p, m.v, null)); if (r.mal.abre && !m.mal.abre) continue; // esta vez ni abrió: eso no demuestra que lo otro esté bien
      for (const k of Object.keys(m.mal)) if (!r.mal[k]) delete m.mal[k]; else m.mal[k] = r.mal[k]; } }));
  }
  if (!br.isConnected()) { console.log('El navegador se cerró a mitad de la ronda: este resultado no sirve'); process.exit(1); }
  await br.close();
  for (const m of malas) for (const [k, que] of Object.entries(m.mal)) problemas['pag:' + m.p.ruta + ':' + m.v + ':' + k] = { nombre: m.p.nombre, vista: m.v, que };
  const res = { revisadas, problemas };
  console.log(`Abiertas ${cola.length} veces ${cuales.length} páginas en ${Math.round((Date.now() - t0) / 1000)} s: ${Object.keys(problemas).length} con problemas. Datos leídos de la base: ${((memoria.bytes || 0) / 1e6).toFixed(1)} MB, ${memoria.size} consultas distintas`);
  for (const [k, t] of Object.entries(problemas)) console.log(' -', k, '->', t.que);
  if (sinJuzgar.size) console.log('Sin juzgar desde aquí (dependen de casas de cambio que no atienden en EE. UU.):', [...sinJuzgar].join(', '));
  console.log('Direcciones que fallaron:', Object.entries(caidos).sort((a, b) => b[1] - a[1]).slice(0, 25).map(x => x.join(' x')).join(', ') || 'ninguna');
  const sal = arg('--salida'); if (typeof sal === 'string') fs.writeFileSync(sal, JSON.stringify(res));
  process.exit(0);
})();
