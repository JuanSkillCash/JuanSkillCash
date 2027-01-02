/* Pruebas del boton NOTICIAS de Grafico Pro (29-dic-2026): lectores del servidor (workers/rss-news/moneda.js) y panel de la pagina.
   Todo SIMULADO: no llama a ningun medio ni gasta traducciones.
   Uso: servir la raiz (python3 -m http.server 8765) y correr   BASE=http://localhost:8765 node scripts/test_noticias_grafico_pro.js */
const { chromium, devices } = require('playwright');
const path = require('path'), fs = require('fs'), os = require('os');
const BASE = process.env.BASE || 'http://localhost:8765', OUT = process.env.OUT || '';
const res = [];
const check = (n, ok, info) => { res.push([n, !!ok]); console.log((ok ? 'OK   ' : 'FALLA') + '  ' + n + (ok || info === undefined ? '' : '  -> ' + JSON.stringify(info))); };

/* ================= servidor ================= */
async function servidor(){
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'nw-')); // copia con "type": "module" para que Node los lea como el servidor
  ['moneda.js', 'monedas.js', 'worker.js'].forEach(f => fs.copyFileSync(path.join(__dirname, '../workers/rss-news', f), path.join(dir, f)));
  fs.writeFileSync(path.join(dir, 'package.json'), '{"type":"module"}');
  const W = await import('file://' + path.join(dir, 'moneda.js')), M = (await import('file://' + path.join(dir, 'monedas.js'))).default;
  const h = (s, n, palabras) => W.hablaDe({ s, n, palabras });
  const casos = [
    ['HYPE', 'Hyperliquid', 'HYPE drops 8% as Trump bump fades', true], ['HYPE', 'Hyperliquid', 'The hype around AI is over', false], ['HYPE', 'Hyperliquid', 'Whale buys $HYPE', true], ['HYPE', 'Hyperliquid', 'Hyperliquid hits record fees', true],
    ['LINK', 'Chainlink', 'Click the LINK in bio', false], ['LINK', 'Chainlink', 'Fidelity adds Chainlink', true], ['LINK', 'Chainlink', '$LINK +5%', true], ['LINK', 'Chainlink', 'LINK/USDT rompe 8', true],
    ['NEAR', 'NEAR Protocol', 'Bitcoin near record high', false], ['NEAR', 'NEAR Protocol', 'NEAR Protocol launches', true], ['SOL', 'Solana', 'SOL cae 4 %', true], ['SOL', 'Solana', 'BLACK SOL RISING NOW', false],
    ['ONE', 'Harmony', 'ONE more thing', false], ['BTC', 'Bitcoin', 'BTC falls', true], ['BTC', 'Bitcoin', '1,088 #BTC moved', true], ['ETH', 'Ethereum', 'WETH pool', false],
    ['ETHFI', 'Ether.fi', 'Ether.fi adds staking', true], ['CRV', 'Curve DAO', 'The yield curve inverts', false], ['STABLE', 'Stable', 'Stable prices return', false], ['ONDO', 'Ondo Finance', 'Ondo launches tokenized stocks', true], ['SUI', 'Sui', 'Sui rolls out private transactions', true], ['AAVE', 'Aave', 'Aave proposal passes', true], ['OP', 'Optimism', 'Optimism grows on Wall Street', false],
    ['GOLD', 'Oro', 'Goldman raises target', false, ['gold', 'oro']], ['GOLD', 'Oro', 'El oro sube', true, ['gold', 'oro']], ['GOLD', 'Oro', 'El Tesoro vende', false, ['gold', 'oro']],
  ];
  const mal = casos.filter(([s, n, t, e, p]) => h(s, n, p)(t) !== e).map(c => c.slice(0, 4));
  check('Reconoce de qué moneda habla un texto (' + casos.length + ' casos)', !mal.length, mal);
  const tg = W.leeTelegram('x<div class="tgme_widget_message_wrap js"><div data-post="canal/12"><div class="tgme_widget_message_text js-message_text" dir="auto"><i class="emoji"><b>🚨</b></i> <i class="emoji"><b>🚨</b></i> 5 $HYPE moved &amp; sold<br/><a href="https://x.com/a/status/9?s=1">Details</a></div><span class="tgme_widget_message_views">1.2K</span><time datetime="2026-12-29T10:00:00+00:00">' +
    '</time></div></div><div class="tgme_widget_message_wrap js"><div data-post="canal/13"><time datetime="2026-12-29T11:00:00+00:00"></time></div></div>', 'canal', 'Canal');
  check('Telegram: texto limpio, enlace al tweet, vistas; sin texto no cuenta', tg.length === 1 && tg[0].texto === '🚨 5 $HYPE moved & sold' && tg[0].link === 'https://x.com/a/status/9' && tg[0].vistas === '1.2K', tg);
  const rss = W.leeRss('<item><title><![CDATA[Uno &#8217;s <b>dos</b>]]></title><link>https://a.com/x?utm_source=rss&amp;id=3</link><description>&lt;p&gt;Hola&lt;/p&gt;</description><pubDate>Tue, 29 Dec 2026 11:00:00 +0000</pubDate></item><item><title>malo</title><link>javascript:alert(1)</link><pubDate>Tue, 29 Dec 2026 11:00:00 +0000</pubDate></item>', 'F', 'es');
  check('RSS: título, bajada y enlace limpios; un enlace raro se descarta', rss.length === 1 && rss[0].titulo === 'Uno ’s dos' && rss[0].link === 'https://a.com/x?id=3' && rss[0].bajada === 'Hola', rss);
  check('Traducción: se rechaza si cambia o pierde una cifra', W.traduccionSirve('HYPE drops 8% to $64.3', 'HYPE cae 8 % hasta $64,3') && !W.traduccionSirve('HYPE drops 8% to $64.3', 'HYPE cae 80 % hasta $64,3') && !W.traduccionSirve('HYPE drops 8%', ''));
  const pul = [
    ['ETH fund buys $1.32 billion', 'Fondo de ETH compra $1.32 billones', 'Fondo de ETH compra $1.32 mil millones'],
    ['Debt hits $7.8 trillion', 'La deuda llega a $7,8 trillones', 'La deuda llega a $7.8 billones'],
    ['Up to $81B and $1.5B', 'Hasta $81 mil millones y $1.5B', 'Hasta $81 mil millones y $1.5B'],
    ['$690B ($690 billion) from $6 trillion', '$690B ($690 mil millones) de $6 billones', '$690B ($690 mil millones) de $6 billones'],
    ['1,088 $BTC (52,552,649 USD) moved', 'Se movieron 1.088 $BTC (52.552.649 USD)', 'Se movieron 1,088 $BTC (52,552,649 USD)'],
    ['Whale bought 1.06T $PEPE ($3.67M)', 'Una ballena compró 1,06T $PEPE ($3,67M)', 'Una ballena compró 1.06T $PEPE ($3.67M)'],
    ['Raises $1 million', 'Recauda $1 millón', 'Recauda $1 millón'],
    ['Loses $292 million', 'Pierde $292 mil millones', 'Pierde $292 millones'],
    ['Moved half a billion dollars', 'Movió medio billón de dólares', ''],
    ['Billions of dollars leave ETFs', 'Billones de dólares salen de los ETF', ''],
    ['Billions of dollars leave ETFs', 'Miles de millones de dólares salen de los ETF', 'Miles de millones de dólares salen de los ETF'],
    ['Raises $5 billion', 'Recauda 5 dólares', ''],
    ['Sells for $43.8M\nIt sold for $43.8 million', 'Vendió por $43,8 millones', 'Vendió por $43.8 millones'],
    ['7D NetFlow: -2,836 ETH', 'Flujo neto 7D: 2,836 ETH', ''],
    ['7D NetFlow: -2,836 ETH', 'Flujo neto a 7D: -2.836 ETH', 'Flujo neto a 7D: -2,836 ETH'],
    ['bought 815.58B $PEPE ~30 mins ago', 'compró 815.58B $PEPE hace ~30 minutos', 'compró 815.58B $PEPE hace ~30 minutos'],
    ['HYPE drops 8% to $64.3', 'HYPE cae 8 % hasta $64,3', 'HYPE cae 8 % hasta $64.3'],
    ['Want to work less? Here is how.', '¿Quieres trabajar menos! Aquí te explico cómo.', '¿Quieres trabajar menos? Aquí te explico cómo.'],
    ['Net-zero economy? GDP could stall.', 'Economía de emisiones cero! El PIB podría frenarse.', '¿Economía de emisiones cero? El PIB podría frenarse.'],
    ['Why is the U.S. buying?', '¿Por qué EE. UU. está comprando?', '¿Por qué EE. UU. está comprando?'],
    ['SOL Strategies has sold 35% of its tokens', 'Strategy ha vendido el 35% de sus tokens', ''],
    ['SOL Strategies has sold 35% of its tokens', 'SOL Strategies ha vendido el 35% de sus tokens', 'SOL Strategies ha vendido el 35% de sus tokens'],
    ['Ethereum staking holds up', 'La estafa de Ethereum mantiene su ritmo', ''],
    ['Romance scam cost $5M', 'Una estafa amorosa costó $5M', 'Una estafa amorosa costó $5M'],
    ['Wild! Is it over?', '¡Increíble! ¿Se acabó?', '¡Increíble! ¿Se acabó?'],
  ].filter(([o, t, q]) => W.pule(o, t) !== q).map(([o, t, q]) => [t, q, W.pule(o, t)]);
  check('Traducción: montos, cifras y signos quedan iguales a los del original (25 casos)', !pul.length, pul);
  check('Lo que ya viene en español no se traduce', W.yaEspanol('El rebote del precio de Bitcoin parece fuerte') && !W.yaEspanol('Franklin Templeton makes room for HYPE in crypto index ETF'));
  check('Directorio de monedas: las principales están', ['BTC', 'ETH', 'SOL', 'HYPE', 'LINK'].every(s => M[s] && M[s][0] && M[s][1]), ['BTC', 'ETH', 'SOL', 'HYPE', 'LINK'].map(s => M[s]));

  // consulta completa con fuentes simuladas: una caída no tumba a las demás y el caché evita repetir pedidos
  const mem = new Map(), cola = []; let pedidos = 0, traducidos = 0;
  globalThis.caches = { default: { match: async r => mem.has(r.url) ? new Response(mem.get(r.url)) : undefined, put: async (r, x) => { mem.set(r.url, await x.text()); } } };
  const real = globalThis.fetch, f = new Date(Date.now() - 36e5).toUTCString(), iso = new Date(Date.now() - 18e5).toISOString();
  globalThis.fetch = async u => { pedidos++; u = String(u);
    if(u.includes('news_archive')) return Response.json([{ link: 'https://m.com/1', title: 'Hyperliquid sube', source: 'Medio', published_at: iso, resumen: 'r', sentimiento: 'alcista' }]);
    if(u.includes('cointelegraph')) return new Response('<item><title>HYPE falls 5%</title><link>https://ct.com/2</link><pubDate>' + f + '</pubDate></item><item><title>Repetida</title><link>https://m.com/1?utm_source=z</link><pubDate>' + f + '</pubDate></item>');
    if(u.includes('t.me/s/WatcherGuru')) return new Response('<div class="tgme_widget_message_wrap"><div data-post="WatcherGuru/5"><div class="tgme_widget_message_text">JUST IN: $HYPE falls below $65</div><time datetime="' + iso + '"></time></div></div>');
    if(u.includes('decrypt')) return new Response('no', { status: 503 });
    return new Response(''); };
  const env = { AI: { run: async (m, o) => { traducidos++; const t = o.messages[1].content; return { response: t.includes('5%') ? 'HYPE cae 5%' : 'ÚLTIMA HORA: $HYPE cae por debajo de $650' }; } } }, ctx = { waitUntil: p => cola.push(p) };
  const pide = (q, o) => { const u = new URL('https://w/?' + q); return W.noticiasDeMoneda(new Request(u, { headers: o ? { Origin: o } : {} }), u, env, ctx); };
  const j = await (await pide('moneda=hype', 'https://juanskillcash.com')).json(); await Promise.all(cola);
  check('Junta los medios sin repetir la misma nota', j.medios.length === 2 && j.medios.map(x => x.fuente).sort().join() === 'Cointelegraph,Medio', j.medios);
  check('Traduce y conserva el original', j.medios.some(x => x.titulo === 'HYPE cae 5%' && x.original === 'HYPE falls 5%'));
  check('Una traducción con la cifra cambiada se bota: queda en inglés', j.redes.length === 1 && j.redes[0].texto === 'JUST IN: $HYPE falls below $65' && j.redes[0].original === null, j.redes);
  check('Una fuente caída queda anotada y no tumba al resto', j.fuentes.Decrypt === 'HTTP 503' && j.fuentes.Cointelegraph === 'ok');
  const antes = pedidos, tr = traducidos; await pide('moneda=HYPE'); check('La misma consulta sale del caché', pedidos === antes && traducidos === tr);
  await pide('moneda=BTC'); check('Otra moneda reutiliza lo ya leído de los canales', pedidos - antes < antes, [antes, pedidos]);
  check('Símbolo raro: 400; otra página web: 403', (await pide('moneda=../x')).status === 400 && (await pide('moneda=BTC', 'https://otra.com')).status === 403);
  // una nota guardada en español cuyo titular original todavía está en el medio: se traduce de ahí y conserva su resumen
  check('Lo guardado con el traductor viejo se corrige con el titular original', j.medios.some(x => x.fuente === 'Medio' && x.original === 'Repetida' && x.resumen === 'r'), j.medios);

  /* las Noticias de siempre (?category=): titulares con el modelo grande, montos comprobados también en los resúmenes */
  const sitio = (await import('file://' + path.join(dir, 'worker.js'))).default, usados = [];
  let grande = 'ok';
  globalThis.fetch = async u => new Response(String(u).includes('cointelegraph') ? '<item><title>Canada deficit hits $10.97 billion</title><link>https://ct.com/9</link><description>Deficit of $10.97 billion</description><pubDate>' + f + '</pubDate></item>' : '');
  const env2 = { AI: { run: async (m, o) => { usados.push(m); if(/70b/.test(m) && grande !== 'ok') throw new Error('410'); return { response: o.messages.length === 1 ? 'SENTIMIENTO: bajista\nRESUMEN: Son $10.97 billones menos\nDETALLE: El hueco fue de $10,97 billones.\nIMPORTANCIA: baja' : 'El déficit de Canadá llega a $10.97 billones' }; } } };
  const cat = async v => (await (await sitio.fetch(new Request('https://w/?category=crypto&v=' + v), env2, ctx)).json()).items[0];
  const n1 = await cat(1); await Promise.all(cola);
  check('Noticias del sitio: titular y resúmenes con el monto correcto, y el original aparte', n1.title === 'El déficit de Canadá llega a $10.97 mil millones' && n1.original === 'Canada deficit hits $10.97 billion' && n1.resumen === 'Son $10.97 mil millones menos' && /mil millones/.test(n1.resumenLargo), n1);
  check('Noticias del sitio: los titulares van al modelo grande y ya no a m2m100', usados.some(m => /70b/.test(m)) && !usados.some(m => /m2m100/.test(m)), usados);
  // un medio que acepta la conexion y nunca contesta (Decrypt, 31-dic-2026): a los segundos se sigue con los demas
  const normal = globalThis.fetch;
  globalThis.fetch = (u, o) => String(u).includes('decrypt') ? new Promise((_, no) => o?.signal?.addEventListener('abort', () => no(o.signal.reason))) : normal(u, o);
  const t0 = Date.now(); let reloj;
  const callado = await Promise.race([cat('callado'), new Promise(r => { reloj = setTimeout(() => r(null), 12000); })]); clearTimeout(reloj); globalThis.fetch = normal;
  check('Noticias del sitio: un medio que no contesta no deja esperando a los demás', callado?.source === 'Cointelegraph', Date.now() - t0);
  mem.clear(); grande = 'caido'; const n2 = await cat(2); check('Si el modelo grande falla, traduce el otro', n2.title === n1.title, n2.title);
  mem.clear(); env2.AI.run = async () => { throw new Error('x'); }; const n3 = await cat(3); check('Si fallan los dos, sale el titular en inglés', n3.title === 'Canada deficit hits $10.97 billion' && n3.original === null, n3);
  globalThis.fetch = real; fs.rmSync(dir, { recursive: true });
}

/* ================= pagina ================= */
const IV = { '1h': 36e5, '4h': 144e5, '1d': 864e5 };
function klines(url){
  const u = new URL(url), iv = IV[u.searchParams.get('interval')] || 36e5, lim = Math.min(+u.searchParams.get('limit') || 500, 1000), out = [], p = t => 65 + 4 * Math.sin(t / 144e6);
  let end = Math.floor((+u.searchParams.get('endTime') || Date.now()) / iv) * iv;
  for(let i = lim - 1; i >= 0; i--){ const t = end - i * iv, a = p(t - iv), c = p(t); out.push([t, a.toFixed(2), (Math.max(a, c) + .5).toFixed(2), (Math.min(a, c) - .5).toFixed(2), c.toFixed(2), '500', t + iv - 1, '0', 100, '0', '0', '0']); }
  return out;
}
const hace = m => Date.now() - m * 6e4;
const N = (id, x) => Object.assign({ id, titulo: 'Nota ' + id, original: null, link: 'https://ejemplo.com/' + id, fuente: 'Cointelegraph', fecha: hace(60), resumen: null, sentimiento: null }, x);
const R = (id, x) => Object.assign({ id, texto: 'Publicación ' + id, original: null, link: 'https://t.me/c/' + id, fuente: 'Watcher Guru', oficial: false, fecha: hace(5), vistas: '1K' }, x);
const datos = () => ({
  HYPE: { x: 'HyperliquidX', medios: [N('m1', { titulo: 'HYPE cae 8 %', original: 'HYPE drops 8%', sentimiento: 'bajista', resumen: 'Resumen corto' }), N('m2', { titulo: '<img src=x onerror=window.__xss=1>', link: 'javascript:window.__xss=1', fecha: hace(600) })],
    redes: [R('r1'), R('r2', { oficial: true, fuente: 'Hyperliquid', texto: ('Línea larga de la actualización semanal\n').repeat(12), fecha: hace(300) })], general: [N('g1', { titulo: 'Bitcoin cae con las bolsas' })] },
  BTC: { x: 'bitcoin', medios: [N('b1')], redes: [], general: [] }, GOLD: { x: null, medios: [], redes: [], general: [N('e1', { titulo: 'La Fed mantiene las tasas', fuente: 'MarketWatch' })] },
});
async function abre(opts, symbol, extra){
  const b = await chromium.launch(), ctx = await b.newContext(opts), S = { D: datos(), falla: false, pedidos: [] };
  await ctx.addInitScript(s => { if(!sessionStorage.nw){ sessionStorage.nw = 1; localStorage.setItem('skc-gp-estado-v1', s); } }, JSON.stringify(Object.assign({ symbol, tf: '4h', type: 'candles', indicators: [], lists: [{ id: 'l1', name: 'LIVE', symbols: ['BINANCE:BTCUSDT', 'BINANCE:HYPEUSDT'] }], activeList: 'l1' }, extra)));
  await ctx.route(/^https?:\/\/(?!localhost|127\.0\.0\.1)/, r => {
    const u = r.request().url(), cors = { 'access-control-allow-origin': '*' };
    if(u.includes('/klines')) return r.fulfill({ json: klines(u), headers: cors });
    if(u.includes('skillcash-noticias')){ const q = new URL(u).searchParams; S.pedidos.push(q.get('moneda') + (q.get('tipo') ? ':' + q.get('tipo') : '')); return S.falla ? r.fulfill({ status: 500, body: 'x', headers: cors }) : r.fulfill({ json: S.D[q.get('moneda')] || { medios: [], redes: [], general: [] }, headers: cors }); }
    return r.abort();
  });
  const pg = await ctx.newPage(), errs = [];
  pg.on('pageerror', e => errs.push(e.message)); pg.on('console', m => { if(m.type() === 'error' && !/net::ERR|Failed to load|WebSocket/i.test(m.text())) errs.push(m.text()); });
  await pg.goto(BASE + '/herramientas/grafico-pro.html'); await pg.waitForFunction(() => window.GPNoticias && window.gpDraw && GPApp.bars().length > 10, null, { timeout: 20000 });
  return { b, pg, errs, S };
}
const foto = (pg, n) => OUT ? pg.screenshot({ path: path.join(OUT, 'nw-' + n + '.png') }) : null;
const filas = pg => pg.$$eval('.gp-nw-row .gp-nw-t', l => l.map(x => x.textContent));
const lado = pg => pg.evaluate(() => [GPApp.state.side, GPPanel.shown()].join());

async function escritorio(){
  const { b, pg, errs, S } = await abre({ viewport: { width: 1400, height: 850 } }, 'BINANCE:HYPEUSDT');
  const pos = await pg.evaluate(() => { const c = gpShot.getBoundingClientRect(), n = gpNewsBtn.getBoundingClientRect(); return { dx: n.left - c.right, dy: Math.abs((n.top + n.bottom) / 2 - (c.top + c.bottom) / 2), t: gpNewsBtn.textContent.trim() }; });
  check('El botón dice "Noticias" y está pegado a la cámara, en el mismo renglón', pos.t === 'Noticias' && pos.dx >= 0 && pos.dx < 12 && pos.dy < 2, pos);
  check('Sin abrirlo no se pide nada', S.pedidos.length === 0, S.pedidos);
  await pg.click('#gpNewsBtn'); await pg.waitForSelector('.gp-nw-row');
  check('Abre el panel con las noticias de la moneda del gráfico', await lado(pg) === 'noticias,true' && S.pedidos.join() === 'HYPE' && (await pg.textContent('#gpNewsSym')) === 'HYPE');
  check('Todo: primero lo del activo (lo más nuevo arriba) y luego lo del mercado', (await filas(pg)).map(t => t.slice(0, 14)).join('|') === 'Publicación r1|HYPE cae 8 %|Línea larga de|Bitcoin cae co', await filas(pg));
  const titulos = () => pg.$$eval('.gp-nw-sec span', l => l.map(x => x.textContent).join('|'));
  check('Todo: cada parte dice de qué es', await titulos() === 'Lo último de HYPE|Lo último del mercado' && await pg.$$eval('#gpNewsTabs button', l => l.map(b => b.textContent).join('|')) === 'Todo|HYPE|Mercado', await titulos());
  await pg.click('[data-nw="moneda"]'); check('Lo tramposo se muestra como texto', (await filas(pg)).some(t => t.startsWith('<img')));
  check('Nada de lo que llega se ejecuta (título y enlace tramposos)', await pg.evaluate(() => !window.__xss && !document.querySelector('#gpNewsList img') && [...document.querySelectorAll('.gp-nw-row a')].every(a => /^https:|#$/.test(a.href))));
  check('Los enlaces abren aparte', await pg.$$eval('.gp-nw-row a, #gpNewsX a', l => l.every(a => a.target === '_blank' && a.rel.includes('noopener'))));
  await pg.click('[data-nw="todo"]');
  check('Marca bajista y canal oficial', await pg.$eval('.gp-nw-meta em.dn', e => e.textContent) === 'Bajista' && await pg.$$eval('.gp-nw-of', l => l.length) === 1);
  check('Una publicación larga no se come el panel', await pg.$$eval('.gp-nw-t.is-red', l => Math.max(...l.map(x => x.clientHeight)) < 100));
  await pg.click('.gp-nw-orig'); check('Ver original', await pg.$eval('.gp-nw-otxt', e => !e.hidden && e.textContent) === 'HYPE drops 8%');
  await foto(pg, 'escritorio');
  S.D.HYPE.redes.unshift(R('r9', { texto: 'Recién salida', fecha: hace(0) })); await pg.evaluate(() => GPNoticias._debug.pide()); await pg.waitForSelector('.gp-nw-row.is-new');
  check('Lo que llega después sale marcado "Nueva" (solo eso) y el original sigue abierto', await pg.$$eval('.gp-nw-row.is-new .gp-nw-t', l => l.map(x => x.textContent).join()) === 'Recién salida' && await pg.$eval('.gp-nw-otxt', e => !e.hidden));
  const cuantas = async (k, c) => { await pg.click('#gpNewsTabs [data-nw="' + k + '"]'); if(c) await pg.click('#gpNewsSub [data-nws="' + c + '"]'); return (await filas(pg)).length; };
  check('Pestañas: solo el activo (todas / medios / redes) y solo el mercado', await cuantas('moneda') === 5 && await cuantas('moneda', 'medios') === 2 && await cuantas('moneda', 'redes') === 3 && await cuantas('mercado') === 1 && await pg.$eval('#gpNewsSub', e => e.hidden));
  S.D.HYPE.medios.push(N('m3'), N('g1', { titulo: 'Sale en las dos', fecha: hace(0) })); S.D.HYPE.general.push(N('g2', { titulo: 'Otra del mercado' })); await pg.click('#gpNewsTabs [data-nw="todo"]'); await pg.evaluate(() => GPNoticias._debug.pide()); await pg.waitForSelector('.gp-nw-sec button');
  check('Todo: 3 del activo, "Ver las 7", y lo que ya salió ahí no se repite en el mercado', (await pg.textContent('.gp-nw-sec button')) === 'Ver las 7' && (await filas(pg)).length === 4 && (await filas(pg)).at(-1) === 'Otra del mercado' && (await filas(pg)).includes('Sale en las dos'), await filas(pg));
  await pg.click('.gp-nw-sec button'); check('"Ver las 7" lleva a la pestaña del activo', (await filas(pg)).length === 7 && await pg.$eval('[data-nw="moneda"]', e => e.classList.contains('is-on')));
  await pg.click('#gpNewsTabs [data-nw="todo"]');
  check('Botones de X: búsqueda en vivo y cuenta oficial', await pg.$$eval('#gpNewsX a', l => l.map(a => a.href).join(' ')) === 'https://x.com/search?q=%24HYPE&src=typed_query&f=live https://x.com/HyperliquidX');
  await pg.evaluate(() => GPApp.openSymbol('BINANCE:BTCUSDT')); await pg.waitForFunction(() => /b1/.test(gpNewsList.textContent));
  check('Al cambiar de moneda cambian las noticias', S.pedidos.at(-1) === 'BTC' && (await pg.textContent('#gpNewsSym')) === 'BTC');
  await pg.click('#gpNewsTabs [data-nw="moneda"]'); await pg.click('#gpNewsSub [data-nws="redes"]'); check('Sin publicaciones lo dice', /no han hablado de BTC/.test(await pg.textContent('#gpNewsList')));
  S.falla = true; await pg.evaluate(() => GPApp.openSymbol('BINANCE:ETHUSDT')); await pg.waitForSelector('[data-nw-retry]');
  check('Si el servidor falla, lo dice y ofrece Reintentar', /No se pudieron traer/.test(await pg.textContent('#gpNewsStat')));
  S.falla = false; S.D.ETH = { medios: [N('eth1')], redes: [], general: [] }; await pg.click('#gpNewsTabs [data-nw="todo"]'); await pg.click('[data-nw-retry]'); await pg.waitForFunction(() => /eth1/.test(gpNewsList.textContent)); check('Reintentar funciona', !/Reintentar/.test(await pg.textContent('#gpNewsStat')));
  await pg.click('#gpNewsBtn'); check('Tocarlo otra vez devuelve la lista', await lado(pg) === 'lista,true' && await pg.$eval('#gpNewsBtn', e => e.getAttribute('aria-pressed')) === 'false');
  const n = S.pedidos.length; await pg.evaluate(() => GPApp.openSymbol('BINANCE:HYPEUSDT')); await pg.waitForTimeout(500); check('Con el panel cerrado no pide nada', S.pedidos.length === n);
  await pg.evaluate(() => GPApp.setWatchHidden(true)); await pg.click('#gpNewsBtn'); const ab = await lado(pg); await pg.click('#gpNewsBtn'); check('Si el panel estaba escondido, vuelve a esconderse', ab === 'noticias,true' && await lado(pg) === 'lista,false', [ab, await lado(pg)]);
  check('Escritorio: sin errores ni desborde', !errs.length && await pg.evaluate(() => document.documentElement.scrollWidth <= innerWidth), errs);
  await b.close();
}
async function oro(){
  const { b, pg, errs, S } = await abre({ viewport: { width: 1180, height: 800 } }, 'BINANCE:HYPEUSDT', { side: 'noticias', theme: 'blanco' });
  await pg.waitForSelector('.gp-nw-row'); check('Si se dejó abierto, vuelve abierto', S.pedidos[0] === 'HYPE');
  await pg.evaluate(() => GPApp.openSymbol('HLX:GOLD.P')); await pg.waitForFunction(() => /No hay noticias recientes/.test(gpNewsList.textContent));
  await pg.click('[data-nw="moneda"]'); const sinRedes = await pg.$eval('#gpNewsSub', e => e.hidden); await pg.click('[data-nw="todo"]');
  check('Oro: pide economía, sin Medios / Redes', S.pedidos.at(-1) === 'GOLD:macro' && sinRedes && await pg.textContent('[data-nw="mercado"]') === 'Economía', S.pedidos);
  check('Oro sin notas propias: lo dice y muestra las de economía', /No hay noticias recientes de .*La Fed mantiene/s.test(await pg.textContent('#gpNewsList')));
  await pg.evaluate(() => GPApp.openSymbol('CCAP:TOTAL3')); await pg.waitForFunction(() => gpNewsSym.textContent === 'Mercado cripto', null, { timeout: 5000 }).catch(() => {}); check('Gráficos del mercado (TOTAL3): noticias del mercado cripto', S.pedidos.at(-1) === 'BTC' && await pg.textContent('#gpNewsSym') === 'Mercado cripto', S.pedidos);
  await pg.waitForSelector('.gp-nw-row'); check('Ahí va primero lo del mercado y luego BTC', await pg.$$eval('.gp-nw-sec span', l => l.map(x => x.textContent).join('|')) === 'Lo último del mercado|Lo último de BTC');
  await foto(pg, 'oro'); check('1180 px: sin errores y la barra cabe', !errs.length && await pg.$eval('.gp-top', e => e.scrollWidth <= e.clientWidth), errs); await b.close();
}
async function celular(nombre, opts, symbol){
  const { b, pg, errs } = await abre(opts, symbol);
  const v = await pg.evaluate(() => { const r = gpNewsBtn.getBoundingClientRect(), c = gpShot.getBoundingClientRect(), w = gpWatchToggle.getBoundingClientRect(); return { w: r.width, dx: r.left - c.right, fila: Math.abs(r.top - c.top), cabe: w.right <= innerWidth }; });
  check(nombre + ': junto a la cámara, se puede tocar y todo cabe', v.w >= 31 && v.dx >= 0 && v.dx < 8 && v.fila < 4 && v.cabe, v);
  await pg.click('#gpNewsBtn'); await pg.waitForSelector('.gp-nw-row, .gp-sp-empty'); await pg.waitForTimeout(350);
  check(nombre + ': panel sin desborde ni errores', !errs.length && await pg.evaluate(() => document.documentElement.scrollWidth <= innerWidth && gpNewsList.scrollWidth <= gpNewsList.clientWidth), errs);
  await foto(pg, nombre.replace(/\W/g, ''));
  if(await pg.$eval('.gp-sp-close', e => true)){ await pg.click('[data-pane-side="noticias"] .gp-sp-close'); await pg.waitForTimeout(300); check(nombre + ': la X lo cierra', await pg.evaluate(() => !GPPanel.shown())); }
  await b.close();
}
(async () => {
  await servidor();
  await Promise.all([escritorio(), oro(), celular('iPhone', { ...devices['iPhone 13'] }, 'BINANCEF:HYPEUSDT.P'), celular('Celular 360', { ...devices['iPhone 13'], viewport: { width: 360, height: 700 } }, 'BINANCE:HYPEUSDT'), celular('Tableta', { viewport: { width: 900, height: 1100 } }, 'BINANCE:HYPEUSDT')]);
  const mal = res.filter(r => !r[1]); console.log('\n' + (res.length - mal.length) + ' de ' + res.length + ' pruebas OK' + (mal.length ? '; FALLAN: ' + mal.map(m => m[0]).join(' | ') : '')); process.exit(mal.length ? 1 : 0);
})().catch(e => { console.error(e); process.exit(2); });
