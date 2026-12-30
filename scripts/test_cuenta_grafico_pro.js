/* Pruebas de lo que Grafico Pro guarda en la cuenta (dic-2026): dibujos y alertas en dos aparatos, alertas por Telegram con la pagina cerrada,
   compartir con un enlace, espacios de trabajo, guia de la primera visita, caja de operacion en dolares y "Mis operaciones".
   Corre el SERVIDOR DE VERDAD (workers/grafico) en local con miniflare; exchanges, base y Telegram son simulados.
   Uso: python3 -m http.server 8765  y luego
        MF=<carpeta con miniflare 4> BASE=http://localhost:8765 node scripts/test_cuenta_grafico_pro.js   (ONLY=cuenta|espacios|telegram|enlace|guia|dinero corre una parte) */
const { chromium, devices } = require('playwright'); const fs = require('fs'), path = require('path');
const { Miniflare, Response } = require(path.join(process.env.MF || '.', 'node_modules/miniflare'));
const RAIZ = path.join(__dirname, '..') + '/', BASE = process.env.BASE || 'http://localhost:8080', URL_GP = BASE + '/herramientas/grafico-pro.html', OUT = process.env.OUT || '', ONLY = process.env.ONLY || '';
let bien = 0, mal = 0; const ok = (n, v, d) => { if(v) bien++; else mal++; console.log((v ? 'OK    ' : 'FALLA ') + n + (!v && d !== undefined ? '  -> ' + JSON.stringify(d).slice(0, 700) : '')); };
const sleep = ms => new Promise(r => setTimeout(r, ms)), hasta = async (f, ms = 9000) => { const t = Date.now(); while(Date.now() - t < ms){ if(await f()) return true; await sleep(150); } return false; };
const IV = { '1m': 6e4, '5m': 3e5, '15m': 9e5, '1h': 36e5, '4h': 144e5, '1d': 864e5 }, NOW = Date.now();
const px = t => 92000 + 3000 * Math.sin(t / 144e6) + 1200 * Math.sin(t / 26e6);
const klines = u => { const q = new URL(u).searchParams, iv = IV[q.get('interval')] || 36e5, n = Math.min(+q.get('limit') || 500, 1000), end = Math.floor(Math.min(+q.get('endTime') || NOW, NOW) / iv) * iv, out = []; for(let i = n - 1; i >= 0; i--){ const t = end - i * iv; if(t < NOW - 900 * iv) continue; const o = px(t - iv), c = px(t); out.push([t, String(o), String(Math.max(o, c) + 90), String(Math.min(o, c) - 90), String(c), '500', t + iv - 1, '0', 1, '0', '0', '0']); } return out; };
const YO = 'aaaaaaaa-0000-4000-8000-00000000000', J = { 'access-control-allow-origin': '*', 'access-control-allow-headers': '*', 'access-control-allow-methods': '*', 'content-type': 'application/json' };

function mundo(){ // un servidor aparte por cada parte de la prueba
  const S = { precio: 92000, tg: [], permiso: {}, chat: { 1: 111, 2: null }, pedidos: [] }, js = (o, s = 200) => new Response(JSON.stringify(o), { status: s });
  const lee = p => fs.readFileSync(RAIZ + p, 'utf8'), M = (n, c) => ({ type: 'ESModule', path: n, contents: c });
  const mf = new Miniflare({ compatibilityDate: '2026-08-01', bindings: { CLAVE: 'x'.repeat(40) }, durableObjects: { CUENTA: { className: 'Cuenta', useSQLite: true }, RELOJ: { className: 'Reloj', useSQLite: true }, ENLACES: { className: 'Enlaces', useSQLite: true } },
    modules: [M('worker.js', lee('workers/grafico/worker.js').replace("if (p === '/ping')", "if (p === '/tg-prueba') return reloj.fetch('https://x/tg-prueba');\n  if (p === '/ping')")),
      M('reloj.js', lee('workers/grafico/reloj.js').replace('const CADA = 15e3', 'const CADA = 300').replace('this.ahora() + 1500', 'this.ahora() + 60').replace("case '/salud':", "case '/tg-prueba': this.token = '1:x'; return j({ ok: true });\n      case '/salud':")),
      ...['reglas', 'precios', 'aviso', 'ventana'].map(n => M(n + '.js', lee('workers/grafico/' + n + '.js'))), ...['indicadores', 'indicadores-osc', 'indicadores-mas'].map(n => M(n + '.js', lee('assets/js/grafico-pro/' + n + '.js')))],
    outboundService: async req => { const u = new URL(req.url), q = (req.headers.get('Authorization') || '').match(/larga-(\d)/)?.[1];
      if(u.host.endsWith('supabase.co')) return u.pathname === '/auth/v1/user' ? (q ? js({ id: YO + q, user_metadata: { aviso_alertas: S.permiso[q] } }) : js({}, 401)) : js(S.chat[q] ? [{ chat_id: S.chat[q] }] : []);
      if(u.host === 'api.telegram.org'){ S.tg.push(await req.json()); return js({ ok: true }); }
      if(u.pathname.endsWith('/klines')) return js(u.searchParams.get('limit') === '3' ? [] : klines(req.url)); if(u.host === 'data-api.binance.vision') return js({ symbol: 'BTCUSDT', price: String(S.precio) }); return js({}, 404); } });
  return { S, mf, listo: mf.dispatchFetch('https://x/tg-prueba') };
}
/* supabase-js de mentira: la sesion es la que diga localStorage */
const LIB = `window.supabase={createClient(){const K='sb-nbvgyouzjscwtfukzxok-auth-token',s=()=>{const v=JSON.parse(localStorage.getItem(K)||'null');return v?{access_token:'sesion-de-prueba-larga-'+v.n,user:{id:'${YO}'+v.n,user_metadata:{}}}:null};
 const q={select(){return q},eq(){return q},order(){return q},gte(){return q},not(){return q},limit(){return q},range:async()=>({data:[]}),maybeSingle:async()=>({data:null}),upsert:async()=>({}),then(f){return Promise.resolve({data:[]}).then(f)}};
 const u=async(m,b)=>{const r=await fetch('https://nbvgyouzjscwtfukzxok.supabase.co/auth/v1/user?n='+(s()?s().access_token.slice(-1):''),{method:m,body:b&&JSON.stringify(b)});return {data:{user:await r.json()},error:null}};
 return {auth:{getSession:async()=>({data:{session:s()}}),getUser:()=>u('GET'),updateUser:b=>u('POST',b),onAuthStateChange(){}},from:()=>q}}};`;
async function abre(b, W, n, o){
  o = o || {}; const c = o.ctx || await b.newContext(Object.assign({ viewport: { width: 1400, height: 860 } }, o.dev || {})), errs = c.errs || (c.errs = []);
  if(!o.ctx){
    await c.addInitScript(([n, ls, limpio]) => { if(window.top !== window || localStorage.getItem('_t')) return; localStorage.setItem('_t', '1'); if(!limpio) localStorage.setItem('skc-gp-guia', '1'); if(n) localStorage.setItem('sb-nbvgyouzjscwtfukzxok-auth-token', JSON.stringify({ n }));
      if(!limpio) localStorage.setItem('skc-gp-estado-v1', JSON.stringify({ symbol: 'BINANCE:BTCUSDT', tf: '1h', type: 'candles', indicators: [{ id: 'r1', type: 'rsi', params: {} }] })); Object.entries(ls || {}).forEach(([k, v]) => localStorage.setItem(k, typeof v === 'string' ? v : JSON.stringify(v))); }, [n, o.ls || null, !!o.limpio]);
    await c.route(/^https?:\/\/(?!localhost|127\.0\.0\.1)/, async r => { const q = r.request(), u = q.url();
      if(q.method() === 'OPTIONS') return r.fulfill({ status: 204, headers: J });
      if(u.includes('supabase-js@')) return r.fulfill({ body: LIB, contentType: 'text/javascript' });
      if(u.includes('/auth/v1/user')){ const k = new URL(u).searchParams.get('n'); if(q.method() === 'POST') W.S.permiso[k] = JSON.parse(q.postData()).data.aviso_alertas; return r.fulfill({ headers: J, body: JSON.stringify({ id: YO + k, user_metadata: { aviso_alertas: W.S.permiso[k] } }) }); }
      if(u.includes('skillcash-grafico.')){ const z = u.replace(/^https:\/\/[^/]+/, 'https://x'); W.S.pedidos.push(new URL(z).pathname); const x = await W.mf.dispatchFetch(z, { method: q.method(), headers: { Origin: 'https://juanskillcash.com', 'Content-Type': 'application/json', Authorization: q.headers().authorization || '' }, body: q.postData() || undefined }); return r.fulfill({ status: x.status, headers: J, body: await x.text() }); }
      if(u.includes('/klines')) return r.fulfill({ headers: J, body: JSON.stringify(klines(u)) });
      if(u.includes('exchangeInfo')) return r.fulfill({ headers: J, body: JSON.stringify({ symbols: ['BTCUSDT', 'ETHUSDT'].map(s => ({ symbol: s, status: 'TRADING', baseAsset: s.slice(0, 3), quoteAsset: 'USDT', filters: [{ filterType: 'PRICE_FILTER', tickSize: '0.01' }] })) }) });
      if(u.includes('.supabase.co/')) return r.fulfill({ headers: J, body: '[]' }); return r.abort(); });
    await c.routeWebSocket(/.*/, () => {});
  }
  const p = await c.newPage(); p.setDefaultTimeout(8000); p.on('pageerror', e => errs.push(e.message)); p.on('console', m => { if(m.type() === 'error' && !/Failed to load|net::|WebSocket|ERR_/.test(m.text())) errs.push(m.text()); });
  await p.goto(URL_GP + (o.q || '')); await p.waitForFunction(() => window.GPApp && GPApp.bars().length > 100, null, { timeout: 20000 }).catch(() => errs.push('no cargaron las velas'));
  if(n) await p.waitForFunction(() => window.GPNube && GPNube.tg().estado !== 'espera', null, { timeout: 9000 }).catch(() => errs.push('la cuenta no contesto'));
  return { c, p, errs };
}
const linea = (p, precio, id) => p.evaluate(([v, id]) => { const L = gpDraw.all().slice(); gpDraw.setDrawings(L.concat([{ v: 2, id, type: 'hline', points: [{ t: GPApp.bars().at(-5).time, p: v }] }]), true); gpDraw.update([id], d => { d.text = 'x'; }); }, [precio, id]);
const ids = p => p.evaluate(() => gpDraw.all().map(d => d.id).sort().join());
const baja = p => p.evaluate(() => GPNube.ahora(true));

const PARTES = {
  async cuenta(b){
    const W = mundo(); await W.listo; const A = await abre(b, W, 1), B = await abre(b, W, 1, { dev: devices['iPhone 13'] });
    await linea(A.p, 91000, 'd1'); ok('el dibujo sube solo a la cuenta', await hasta(async () => (await A.p.evaluate(() => (GPNube._debug.base().dib[':BINANCE:BTCUSDT'] || {}).rev)) >= 1));
    await baja(B.p); ok('sale en el otro aparato', await ids(B.p) === 'd1', await ids(B.p));
    await linea(B.p, 90000, 'd2'); await B.p.evaluate(() => GPNube.ahora()); await baja(A.p); ok('y al reves', await ids(A.p) === 'd1,d2', await ids(A.p));
    // los dos cambian a la vez sin haberse visto
    await linea(A.p, 90500, 'dA'); await linea(B.p, 90600, 'dB'); await A.p.evaluate(() => { gpDraw.update(['d1'], d => { d.points[0].p = 91500; }); }); await Promise.all([A, B].map(x => x.p.evaluate(() => GPNube.ahora()))); await baja(A.p); await baja(B.p); await baja(A.p);
    ok('cambian a la vez: se juntan', await ids(A.p) === 'd1,d2,dA,dB' && await ids(B.p) === 'd1,d2,dA,dB', [await ids(A.p), await ids(B.p)]); ok('y gana el que se movio', await B.p.evaluate(() => gpDraw.get('d1').points[0].p) === 91500);
    await A.p.evaluate(() => { gpDraw.select(['d2']); gpDraw.deleteSelected(); return GPNube.ahora(); }); await baja(B.p); ok('borrar tambien viaja', await ids(B.p) === 'd1,dA,dB', await ids(B.p));
    // a mitad de un trazo no se interrumpe ni se pierde nada
    await A.p.evaluate(() => { window.__b = gpDraw.busy; gpDraw.busy = () => true; }); await linea(B.p, 89000, 'dC'); await B.p.evaluate(() => GPNube.ahora()); await baja(A.p); const enMedio = await ids(A.p); await linea(A.p, 88000, 'dD'); await A.p.evaluate(() => { gpDraw.busy = window.__b; }); await sleep(700); ok('mientras se dibuja no se mueve nada', enMedio === 'd1,dA,dB', enMedio); ok('al terminar estan los dos', await ids(A.p) === 'd1,dA,dB,dC,dD', await ids(A.p));
    // dos pestanas del mismo navegador
    const A2 = await abre(b, W, 1, { ctx: A.c }); await linea(A2.p, 87000, 'dE'); ok('otra pestana lo ve al instante', await hasta(async () => (await ids(A.p)).includes('dE'), 2500), await ids(A.p)); await A2.p.close();
    // alertas
    await A.p.evaluate(() => { GPPanel.newAlert('BINANCE:BTCUSDT', { cond: 'above', p1: 99000 }); }); await A.p.waitForTimeout(150); await A.p.click('#gpAlertForm [type=submit]'); await A.p.evaluate(() => GPNube.ahora()); await baja(B.p); ok('las alertas tambien van en la cuenta', await B.p.evaluate(() => GPPanel.alerts().length) === 1);
    // otra persona en el mismo navegador
    await A.p.evaluate(() => GPNube.ahora()); await A.p.route(/skillcash-grafico/, r => r.abort()); await linea(A.p, 86000, 'dSolo'); await A.p.evaluate(() => { localStorage.setItem('sb-nbvgyouzjscwtfukzxok-auth-token', '{"n":2}'); }); await A.p.close();
    const C = await abre(b, W, 2, { ctx: A.c }); ok('la otra persona no ve mis dibujos ni mis alertas', await ids(C.p) === '' && await C.p.evaluate(() => GPPanel.alerts().length) === 0, await ids(C.p)); await linea(C.p, 85000, 'z1'); await C.p.evaluate(() => GPNube.ahora());
    await C.p.evaluate(() => localStorage.setItem('sb-nbvgyouzjscwtfukzxok-auth-token', '{"n":1}')); await C.p.close(); const D = await abre(b, W, 1, { ctx: A.c }); const v = await ids(D.p);
    ok('al volver estan los mios, tambien el que no alcanzo a subir', v === 'd1,dA,dB,dC,dD,dE,dSolo', v); await baja(D.p); await D.p.evaluate(() => GPNube.ahora()); await baja(B.p); ok('y ese llega al otro aparato', (await ids(B.p)).includes('dSolo') && !(await ids(B.p)).includes('z1'), await ids(B.p));
    // multigrafico: los dibujos de cada panel tienen su casilla
    await D.p.evaluate(() => { localStorage.setItem('skc-gp-dibujos@p2:BINANCE:ETHUSDT', JSON.stringify([{ v: 2, id: 'p2', type: 'hline', points: [{ t: 1, p: 2 }] }])); return GPNube.ahora(); }); await baja(B.p); ok('los del panel 2 tambien', await B.p.evaluate(() => JSON.parse(localStorage.getItem('skc-gp-dibujos@p2:BINANCE:ETHUSDT') || '[]').length) === 1);
    // sin sesion: ni un pedido
    const W2 = mundo(), S = await abre(b, W2, 0); await linea(S.p, 91000, 's1'); await sleep(2600); ok('sin sesion no se pide nada al servidor y todo queda en el navegador', W2.S.pedidos.length === 0 && await S.p.evaluate(() => JSON.parse(localStorage.getItem('skc-gp-dibujos:BINANCE:BTCUSDT')).length) === 1, W2.S.pedidos);
    await S.p.evaluate(() => GPPanel.newAlert('BINANCE:BTCUSDT')); ok('sin sesion Telegram pide iniciar sesion', await S.p.evaluate(() => document.querySelector('[name=tg]').disabled && /Inicia sesión/.test(document.querySelector('#gpAlTg').textContent)));
    ok('sin errores (cuenta)', ![A, B, S].some(x => x.errs.length), [A.errs, B.errs, S.errs]); await W.mf.dispose(); await W2.mf.dispose();
  },
  async espacios(b){ // los espacios de trabajo tambien van en la cuenta
    const W = mundo(); await W.listo; const viejo = { id: 'wviejo', name: 'De antes', t: 1, data: { multi: { layout: '1' }, panels: [{ st: { symbol: 'BINANCE:ETHUSDT', tf: '4h' }, dr: [] }] } };
    const A = await abre(b, W, 1, { ls: { 'skc-gp-espacios-v1': [viejo] } }), B = await abre(b, W, 1, { dev: devices['iPhone 13'] }), noms = p => p.evaluate(() => GPEspacios.list().map(w => w.name).sort().join());
    await A.p.evaluate(() => GPNube.ahora()); await baja(B.p); ok('los espacios que ya tenia suben solos y salen en el otro aparato', await noms(B.p) === 'De antes', await noms(B.p));
    await A.p.evaluate(() => GPMulti.setLayout('6')); await hasta(() => A.p.evaluate(() => Object.keys(GPMulti.frames()).length === 6)); await A.p.click('#gpWsBtn'); await A.p.fill('#gpWsNew input', 'Mi mesa'); await A.p.click('#gpWsNew button'); ok('la ventana dice que quedan en la cuenta', /en tu cuenta/.test(await A.p.textContent('.gp-ws-foot'))); if(OUT) await A.p.screenshot({ path: OUT + '/cuenta-espacios.png' });
    ok('guardar uno lo sube sin pedirlo', await hasta(async () => { await baja(B.p); return await noms(B.p) === 'De antes,Mi mesa'; }, 9000), await noms(B.p)); ok('con sus 6 graficos', await B.p.evaluate(() => { const w = GPEspacios.list().find(x => x.name === 'Mi mesa'); return w.data.multi.layout === '6' && w.data.panels.length === 6; }));
    // los dos cambian la lista a la vez, y con la ventana abierta en el otro
    await B.p.evaluate(() => GPEspacios.open()); const pon1 = (p, id, name) => p.evaluate(([id, name]) => { const L = GPEspacios.list(); L.unshift({ id, name, t: 2, data: L[0].data }); localStorage.setItem('skc-gp-espacios-v1', JSON.stringify(L)); return GPNube.ahora(); }, [id, name]);
    await pon1(A.p, 'wa', 'Uno de A'); await pon1(B.p, 'wb', 'Uno de B'); await baja(A.p); await baja(B.p); const T = 'De antes,Mi mesa,Uno de A,Uno de B'; ok('si los dos guardan a la vez, se juntan', await noms(A.p) === T && await noms(B.p) === T, [await noms(A.p), await noms(B.p)]); ok('la ventana abierta se pone al dia', /Uno de A/.test(await B.p.textContent('#gpWsBody')));
    await A.p.evaluate(() => { localStorage.setItem('skc-gp-espacios-v1', JSON.stringify(GPEspacios.list().filter(w => w.id !== 'wa'))); return GPNube.ahora(); }); await baja(B.p); ok('borrar tambien viaja', !(await noms(B.p)).includes('Uno de A'), await noms(B.p)); ok('y los dibujos no se tocaron', await ids(B.p) === '');
    await A.p.evaluate(() => { GPMulti.setLayout('1'); localStorage.setItem('sb-nbvgyouzjscwtfukzxok-auth-token', '{"n":2}'); }); await A.p.close(); const C = await abre(b, W, 2, { ctx: A.c }); ok('otra persona en el mismo navegador no ve mis espacios', await noms(C.p) === '', await noms(C.p));
    const S = await abre(b, mundo(), 0); await S.p.evaluate(() => GPEspacios.open()); ok('sin sesion dice que quedan en este navegador', /en este navegador/.test(await S.p.textContent('.gp-ws-foot'))); ok('sin errores (espacios)', ![A, B, C, S].some(x => x.errs.length), [A, B, C, S].map(x => x.errs)); await W.mf.dispose();
  },
  async telegram(b){
    const W = mundo(); await W.listo; const A = await abre(b, W, 1), p = A.p;
    await p.evaluate(() => GPPanel.newAlert('BINANCE:BTCUSDT', { cond: 'crossUp', p1: 95000, msg: 'ojo' })); await p.waitForTimeout(150);
    ok('Telegram se puede marcar, y no viene marcado sin permiso', await p.evaluate(() => { const c = document.querySelector('[name=tg]'); return !c.disabled && !c.checked; }));
    await p.click('[name=tg]'); ok('pregunta antes de escribir', await p.isVisible('.gp-al-perm')); if(OUT) await p.screenshot({ path: OUT + '/cuenta-permiso.png' });
    await p.click('[data-tgno]'); await p.waitForTimeout(400); ok('si dice que no, queda sin marcar', W.S.permiso[1] === false && !await p.isChecked('[name=tg]'));
    await p.click('[name=tg]'); await p.click('[data-tgsi]'); ok('si dice que si, queda guardado en su cuenta', await hasta(async () => W.S.permiso[1] === true && await p.isChecked('[name=tg]')));
    await p.click('#gpAlertForm [type=submit]'); await p.evaluate(() => GPNube.ahora()); await p.waitForTimeout(300); if(OUT) await p.screenshot({ path: OUT + '/cuenta-alertas.png' }); ok('la fila dice Telegram', /Telegram/.test(await p.textContent('.gp-al-st')) && /Encendido/.test(await p.textContent('.gp-al-tg')));
    await p.click('[data-tgprueba]'); ok('mensaje de prueba', await hasta(() => W.S.tg.length === 1)); W.S.tg.length = 0;
    // la linea dibujada va dentro de la alerta y la sigue
    await linea(p, 96000, 'L'); await p.evaluate(() => GPPanel.alertFromDrawing(gpDraw.get('L'))); await p.waitForTimeout(150); await p.evaluate(() => { const c = document.querySelector('[name=tg]'); if(!c.checked) c.click(); }); await p.click('#gpAlertForm [type=submit]'); await p.evaluate(() => { gpDraw.update(['L'], d => { d.points[0].p = 97000; }); return GPNube.ahora(); });
    ok('si se mueve la linea, la alerta la sigue', await p.evaluate(() => GPPanel.alerts().find(a => a.cond === 'line').geo.points[0].p) === 97000);
    // con indicador: lleva sus ajustes
    await p.evaluate(() => GPPanel.newAlert('BINANCE:BTCUSDT', { cond: 'rule', rules: [{ t: 'line', ind: 'r1', a: 'v', op: 'crossUp', lvl: 99.9, b: '' }] })); await p.waitForTimeout(150); await p.click('#gpAlertForm [type=submit]'); const R = await p.evaluate(() => GPPanel.alerts().find(a => a.cond === 'rule')); ok('la de un indicador lleva sus ajustes', R.tg && R.inds.r1.type === 'rsi' && R.inds.r1.params.length > 0, R);
    await p.evaluate(() => GPPanel.newAlert('CCAP:TOTAL')); ok('un dato sin precio en vivo lo dice', await p.evaluate(() => document.querySelector('[name=tg]').disabled && /solo avisa con Gráfico Pro abierto/.test(document.querySelector('#gpAlTg').textContent))); await p.click('[data-acancel]');
    await p.evaluate(() => GPNube.ahora()); await p.goto(BASE + '/robots.txt'); await sleep(900); // pagina cerrada
    W.S.precio = 95500; ok('con la pagina cerrada llega por Telegram', await hasta(() => W.S.tg.length === 1) && /95,500/.test(W.S.tg[0].text) && /ojo/.test(W.S.tg[0].text), W.S.tg);
    await p.goto(URL_GP); await p.waitForFunction(() => window.GPNube && GPNube.tg().estado === 'ok', null, { timeout: 15000 });
    ok('al volver esta en los avisos y la alerta quedo apagada', await p.evaluate(() => GPPanel.notifs().some(n => /página cerrada/.test(n.body)) && GPPanel.alerts().find(a => a.cond === 'crossUp').on === false), await p.evaluate(() => GPPanel.notifs().slice(0, 3)));
    // la pagina abierta la ve primero: Telegram una sola vez
    W.S.tg.length = 0; await p.evaluate(() => { GPPanel.setSide('alertas'); GPPanel.newAlert('BINANCE:BTCUSDT', { cond: 'crossDown', p1: 94000 }); }); await p.waitForTimeout(150); await p.click('#gpAlertForm [type=submit]'); await p.evaluate(() => GPNube.ahora()); await p.evaluate(() => { GPPanel._debug.onPrice('BINANCE:BTCUSDT', 95500); GPPanel._debug.onPrice('BINANCE:BTCUSDT', 93900); }); W.S.precio = 93900; await sleep(1800); ok('abierta: avisa aqui y por Telegram, sin repetir', W.S.tg.length === 1, W.S.tg.length);
    // apagar todo
    await p.click('[data-tgon] + i', { force: true }).catch(() => {}); await p.evaluate(() => { const c = document.querySelector('[data-tgon]'); if(c.checked) c.click(); }); ok('el interruptor lo apaga', await hasta(() => W.S.permiso[1] === false)); await sleep(500); W.S.tg.length = 0; W.S.precio = 98000; await sleep(1200); ok('apagado no escribe mas', W.S.tg.length === 0, W.S.tg);
    const D = await abre(b, W, 2); await D.p.evaluate(() => GPPanel.newAlert('BINANCE:BTCUSDT')); ok('sin Telegram conectado manda a conectarlo', await D.p.evaluate(() => document.querySelector('[name=tg]').disabled && document.querySelector('#gpAlTg a').getAttribute('href') === '/?abrir=telegram')); ok('sin errores (telegram)', !A.errs.length && !D.errs.length, [A.errs, D.errs]); await W.mf.dispose();
  },
  async enlace(b){
    const W = mundo(), A = await abre(b, W, 1), p = A.p;
    await p.evaluate(() => { const B = GPApp.bars(), t = B.at(-40).time, z = B.at(-1).time, c = B.at(-40).close; gpDraw.setDrawings([{ v: 2, id: 'a', type: 'hline', points: [{ t, p: c }] }, { v: 2, id: 'pos', type: 'long', points: [{ t, p: c }, { t: z, p: c * 1.03 }, { t: z, p: c * 0.98 }], style: { pos: { on: true, acct: 54321, risk: 1, lev: 5 } } }, { v: 2, id: 'h', type: 'hline', hidden: true, points: [{ t, p: 1 }] }]); });
    await p.click('#gpShot'); ok('la camara abre su menu', await p.isVisible('#gpShotMenu')); await p.click('[data-foto="enlace"]'); await p.waitForTimeout(200); if(OUT) await p.screenshot({ path: OUT + '/cuenta-compartir.png' }); await p.click('[data-sh="crea"]'); await hasta(() => p.isVisible('.gp-share-out')); const L = await p.inputValue('.gp-share-out input'); ok('enlace corto con sesion', /^https:\/\/juanskillcash\.com\/herramientas\/grafico-pro\?g=\w{10}$/.test(L), L); if(OUT) await p.screenshot({ path: OUT + '/cuenta-enlace.png' });
    const mio = { 'skc-gp-dibujos:BINANCE:BTCUSDT': [{ v: 2, id: 'mio', type: 'hline', points: [{ t: 1, p: 5 }] }] }, B = await abre(b, W, 0, { q: '?g=' + L.split('=')[1], ls: mio, dev: devices['iPhone 13'] }); await B.p.waitForTimeout(700);
    const v = await B.p.evaluate(() => ({ t: gpDraw.all().map(d => d.type).join(), pos: JSON.stringify(gpDraw.all()), ind: GPApp.state.indicators.map(i => i.type).join(), url: location.search, barra: document.querySelector('.gp-visita-bar').innerText, ls: localStorage.getItem('skc-gp-dibujos:BINANCE:BTCUSDT'), st: JSON.parse(localStorage.getItem('skc-gp-estado-v1')).indicators.length, ancho: document.documentElement.scrollWidth <= innerWidth }));
    ok('quien lo abre ve los dibujos y los indicadores', v.t === 'hline,long' && v.ind === 'rsi' && /compartido/.test(v.barra), v); ok('no viaja el tamano de mi cuenta', !v.pos.includes('54321')); ok('no se toca lo suyo', v.ls === JSON.stringify(mio['skc-gp-dibujos:BINANCE:BTCUSDT']) && v.st === 1 && v.url.startsWith('?g=') && v.ancho, v); if(OUT) await B.p.screenshot({ path: OUT + '/cuenta-visita.png' });
    await linea(B.p, 91000, 'nuevo'); ok('lo que mueve el visitante no se guarda', await B.p.evaluate(() => localStorage.getItem('skc-gp-dibujos:BINANCE:BTCUSDT').includes('nuevo')) === false);
    await Promise.all([B.p.waitForNavigation(), B.p.click('[data-vcopia]')]); await B.p.waitForFunction(() => window.GPApp && GPApp.bars().length > 100); ok('copiar suma los dibujos sin borrar los suyos', await B.p.evaluate(() => gpDraw.all().length) === 3 && await B.p.evaluate(() => !!gpDraw.get('mio')), await ids(B.p));
    // sin sesion: el grafico va dentro del enlace
    const C = await abre(b, W, 0); await linea(C.p, 90000, 'x1'); const h = await C.p.evaluate(() => GPCompartir.creaEnlace(GPCompartir.arma(true, true))); ok('sin sesion tambien hay enlace', /#g=[\w-]{20,}$/.test(h), h.slice(0, 80)); const E = await abre(b, W, 0, { q: '#g=' + h.split('#g=')[1] }); await E.p.waitForTimeout(400); ok('y se abre', await E.p.evaluate(() => gpDraw.all().length === 1 && !!document.querySelector('[data-vcopia]')));
    // un grafico Renko: el otro ve los mismos bloques, y al mio no le cambia nada
    await p.evaluate(() => { GPApp.state.shape = { renko: { m: 'pct', pct: 0.7, wick: true } }; GPApp.ponTipo('renko'); }); await p.waitForTimeout(500); const mr = await p.evaluate(async () => ({ h: await GPCompartir.creaEnlace(GPCompartir.arma(false, false)), f: GPApp.forma(), n: GPApp.bars().length, s: JSON.stringify(GPApp.state.shape) })), R = await abre(b, W, 0, { q: '?g=' + mr.h.split('=')[1] }); await R.p.waitForTimeout(500);
    const rr = await R.p.evaluate(() => ({ t: GPApp.state.type, f: GPApp.forma(), n: GPApp.bars().length })); ok('un Renko compartido se ve igual', rr.t === 'renko' && rr.f.fix === mr.f.fix && rr.f.wick === true && Math.abs(rr.n - mr.n) <= 2, [rr, mr]); ok('y mis ajustes siguen como estaban', JSON.parse(mr.s).renko.m === 'pct', mr.s);
    // un enlace con trampa
    const T = '"><img src=x onerror="window.__xss=1">', malo = { s: 'BINANCE:BTCUSDT', tf: '1h', type: T, dib: [{ type: 'hline', points: [{ t: 1700000000, p: 91000 }], name: T, text: T, style: { line: { color: T, width: T }, ['a"' + T]: 1, __proto__: { q: 1 } } }, { type: T, points: [{ t: 1, p: 1 }] }, { type: 'image', img: 'data:image/png;base64,AAAA', points: [{ t: 1, p: 1 }, { t: 2, p: 2 }] }], ind: [{ type: 'rsi', id: T, params: { length: 'NaN', maType: T, cV: T }, style: { v: { color: T } } }, { type: 'constructor' }, { type: 'mas', params: { lines: [{ on: true, type: T, len: 1e9, tf: T, color: T }] } }] };
    const hx = await C.p.evaluate(s => GPCompartir.aHash(s), JSON.stringify(malo)), X = await abre(b, W, 0, { q: '#g=' + hx }); await X.p.waitForTimeout(500);
    await X.p.evaluate(() => { GPPanel.setSide('arbol'); document.querySelectorAll('[data-lg="set"],.gp-lg-set').forEach(e => e.click()); gpDraw.select([gpDraw.all()[0].id]); }); await X.p.waitForTimeout(500);
    const z = await X.p.evaluate(() => ({ xss: !!window.__xss || !!document.querySelector('img[src="x"]'), dib: gpDraw.all().length, st: JSON.stringify([gpDraw.all().map(d => d.style), GPApp.state.indicators]) })); ok('un enlace con codigo escondido no hace nada', !z.xss && z.dib === 1 && !/onerror/.test(z.st), z);
    const N = await abre(b, W, 0, { q: '?g=noExiste99' }); ok('un enlace que no existe lo dice', /ya no existe/.test(await N.p.textContent('.gp-visita-bar'))); ok('sin errores (enlace)', ![A, B, C, E, X, N].some(x => x.errs.length), [A, B, C, E, X, N].map(x => x.errs)); await W.mf.dispose();
  },
  async guia(b){
    const W = mundo(); for(const [n, dev] of [['computador', {}], ['celular', devices['iPhone 13']]]){
      const A = await abre(b, W, 0, { limpio: true, dev }), p = A.p; ok('la guia sale la primera vez (' + n + ')', await hasta(() => p.isVisible('.gp-guia'))); const malos = [];
      for(let i = 0; i < 5; i++){ await p.waitForTimeout(150); const r = await p.evaluate(() => { const g = document.querySelector('.gp-guia').getBoundingClientRect(), a = document.querySelector('.gp-guia-aro'), r = a.getBoundingClientRect(); return { dentro: g.left >= 0 && g.right <= innerWidth && g.top >= 0 && g.bottom <= innerHeight, aro: !a.hidden, choca: !a.hidden && !(g.right <= r.left || g.left >= r.right || g.bottom <= r.top || g.top >= r.bottom) }; }); if(!r.dentro || !r.aro || r.choca) malos.push([i, r]); if(OUT) await p.screenshot({ path: OUT + '/guia-' + n + '-' + (i + 1) + '.png' }); await p.click('.gp-guia [data-g="s"]'); }
      ok('cada paso senala su sitio sin taparlo (' + n + ')', !malos.length, malos); ok('termina y no vuelve a salir (' + n + ')', !await p.isVisible('.gp-guia')); await p.reload(); await p.waitForFunction(() => window.GPApp && GPApp.bars().length > 100); await p.waitForTimeout(2200); ok('no molesta otra vez (' + n + ')', !await p.isVisible('.gp-guia'));
      if(n === 'computador'){ await p.click('#gpChartSet'); await p.click('[data-guia]'); ok('se abre otra vez desde Configuracion', await p.isVisible('.gp-guia')); await p.keyboard.press('Escape'); ok('Esc la cierra', !await p.isVisible('.gp-guia')); } ok('sin errores (guia ' + n + ')', !A.errs.length, A.errs);
    }
    const B = await abre(b, W, 0); await B.p.waitForTimeout(2200); ok('a quien ya usaba Grafico Pro no le sale', !await B.p.isVisible('.gp-guia')); await W.mf.dispose();
  },
  async dinero(b){
    const W = mundo(), A = await abre(b, W, 0), p = A.p;
    const m = await p.evaluate(() => { const f = GPDibujos.util.positionMoney, r = f('long', 48000, 50000, 47000, { on: true, acct: 1000, risk: 1, lev: 10, mm: 0.5, fee: 0 }), s = f('long', 48000, 50000, 40000, { on: true, acct: 1000, risk: 1, lev: 10, mm: 0.5, fee: 0 }); return { r, s }; });
    ok('la perdida en el stop es el riesgo elegido', Math.abs(m.r.loss + 10) < 0.01 && Math.abs(m.r.gain - 20) < 0.01, m.r); ok('avisa si liquidan antes del stop', m.s.antes === true && !m.r.antes, m.s);
    await p.evaluate(() => { const B = GPApp.bars(), e = B.at(-30), c = e.close; gpDraw.setDrawings([{ v: 2, id: 'L', type: 'long', points: [{ t: e.time, p: c }, { t: B.at(-1).time, p: c * 1.03 }, { t: B.at(-1).time, p: c * 0.985 }], style: { pos: { on: true, acct: 1000, risk: 1, lev: 5, mm: 0.5, fee: 0.05 } } }]); GPApp.goTo(e.time, B.at(-1).time); gpDraw.select(['L']); GPDibujosUI; document.querySelector('[data-db="props"],[data-db="set"]')?.click(); });
    await p.waitForTimeout(400); if(!await p.isVisible('.gp-dialog-draw')) await p.evaluate(() => gpDraw._debug.opts().onEdit(gpDraw.get('L'))); await p.waitForTimeout(200);
    const tab = p.locator('.gp-dialog-draw button', { hasText: 'Operación' }).first(); ok('la caja tiene la pestana Operacion', await tab.isVisible()); await tab.click(); await p.waitForTimeout(150); if(OUT) await p.screenshot({ path: OUT + '/dinero-pestana.png' });
    const campo = p.locator('.gp-dialog-draw input[name*="acct"]').first(); await campo.fill('5000'); await campo.dispatchEvent('input'); await campo.dispatchEvent('change'); await p.waitForTimeout(200); ok('cambiar la cuenta cambia la operacion en vivo', await p.evaluate(() => gpDraw.get('L').style.pos.acct) === 5000 && /\$50/.test(await p.textContent('.gp-dialog-draw')), await p.textContent('.gp-dp-info').catch(() => ''));
    await p.locator('.gp-dialog-draw .gp-primary').first().click(); await p.waitForTimeout(150); ok('la proxima caja recuerda la cuenta', await p.evaluate(() => GPApp.state.posCfg && GPApp.state.posCfg.acct) === 5000);
    // la foto en Blanco: la letra de arriba se lee
    const foto = await p.evaluate(async () => { document.querySelector('[data-theme="blanco"]').click(); await new Promise(r => setTimeout(r, 400)); const c = GPApp.foto(), x = c.getContext('2d').getImageData(0, 0, 420, 36).data; let osc = 0, cl = 0; for(let i = 0; i < x.length; i += 4){ const l = (x[i] + x[i + 1] + x[i + 2]) / 3; if(l < 90) osc++; if(l > 200) cl++; } return { osc, cl }; }); ok('en Blanco el nombre de la foto se lee', foto.osc > 200 && foto.cl > foto.osc, foto);
    // operaciones de la Bitacora
    const o = await p.evaluate(async () => { const B = GPApp.bars(), t = k => new Date(B.at(-k).time * 1000 + 6e5).toISOString(); GPApp.cuenta.estado = 'ok'; GPPanel.setSide('operaciones'); await new Promise(r => setTimeout(r, 200)); const e = B.at(-60).close, s = B.at(-30).close; GPOperaciones._debug.pon([{ id: 'o1', symbol: 'BTCUSDT', side: 'long', status: 'closed', leverage: 5, margin: 100, qty: 0.01, entry_price: e, exit_price: s, pnl: (s - e) * 0.01, fees: 0.5, funding: 0, opened_at: t(60), closed_at: t(30) }]); await new Promise(r => setTimeout(r, 400)); return { filas: document.querySelectorAll('.gp-ops-row').length, zonas: GPOperaciones._debug.zonas().length }; }); ok('las operaciones salen en la lista y sobre las velas', o.filas === 1 && o.zonas >= 1, o);
    // su fila en la leyenda: nombre y ojo a la vista, aunque los indicadores esten plegados; el ojo y el interruptor del panel van juntos
    const fila = () => p.evaluate(() => { const r = document.querySelector('.gp-lg-ops'), e = r && r.querySelector('.gp-lg-eye'), x = e && e.getBoundingClientRect(); return { txt: r && r.innerText.trim(), ojo: !!x && x.width > 10 && x.height > 10, off: !!r && r.classList.contains('is-hidden'), sw: document.querySelector('#gpOpsOn').checked, on: GPApp.state.opsOn !== false, zonas: GPOperaciones._debug.zonas().length }; });
    let f = await fila(); ok('la leyenda dice "Mis operaciones" con su ojo a la vista', f.txt === 'Mis operaciones' && f.ojo && !f.off && f.sw, f);
    await p.click('.gp-lg-ops .gp-lg-eye'); await p.waitForTimeout(250); f = await fila(); ok('el ojo las esconde y la fila queda tachada', f.off && f.ojo && !f.sw && !f.on && f.zonas === 0, f);
    ok('queda guardado para la proxima vez', await p.evaluate(() => GPApp.saveState() || JSON.parse(localStorage.getItem('skc-gp-estado-v1')).opsOn) === false);
    await p.click('.gp-lg-ops .gp-lg-eye'); await p.waitForTimeout(250); f = await fila(); ok('el ojo las vuelve a mostrar', !f.off && f.sw && f.on && f.zonas >= 1, f);
    await p.evaluate(() => document.querySelector('#gpOpsOn').click()); await p.waitForTimeout(200); f = await fila(); ok('el interruptor del panel tambien cambia el ojo', f.off && !f.on, f); await p.evaluate(() => document.querySelector('#gpOpsOn').click());
    await p.evaluate(() => { const k = document.querySelector('.gp-lg-fold:not(.is-folded)'); if(k) k.click(); }); f = await fila(); ok('con los indicadores plegados la fila sigue', f.txt === 'Mis operaciones' && f.ojo, f);
    await p.evaluate(() => { const L = GPOperaciones._debug; L.pon([{ id: 'o2', symbol: 'ETHUSDT', side: 'long', status: 'closed', entry_price: 1500, exit_price: 1510, pnl: 1, opened_at: new Date(Date.now() - 9e6).toISOString(), closed_at: new Date(Date.now() - 6e6).toISOString() }]); }); ok('sin operaciones en esta moneda no sale la fila', (await fila()).txt === null);
    const C = await abre(b, W, 0, { dev: devices['iPhone 13'] });
    // caja pegada al borde derecho en celular: ningun letrero se corta (ahi van los dolares)
    const cortes = await C.p.evaluate(async () => { const F = CanvasRenderingContext2D.prototype, o = F.fillText, L = {}; F.fillText = function(t, x, ...r){ if(/^(Objetivo|Stop|Largo)|pones/.test(t)) L[t] = [x, x + this.measureText(t).width]; return o.call(this, t, x, ...r); }; const B = GPApp.bars(), e = B.at(-12), c = e.close; gpDraw.setDrawings([{ v: 2, id: 'L', type: 'long', points: [{ t: e.time, p: c }, { t: B.at(-1).time, p: c * 1.03 }, { t: B.at(-1).time, p: c * 0.985 }] }]); await new Promise(r => setTimeout(r, 500)); F.fillText = o; const W = gpDraw._debug.paneW(); return { n: Object.keys(L).length, mal: Object.entries(L).filter(([, v]) => v[0] < 0 || v[1] > W), W }; }); ok('en celular los letreros de la caja no se cortan', cortes.n === 4 && !cortes.mal.length, cortes); if(OUT) await C.p.screenshot({ path: OUT + '/dinero-celular.png' });
    await C.p.evaluate(() => GPPanel.setSide('operaciones')); await C.p.waitForTimeout(300); const t = await C.p.evaluate(() => [...document.querySelectorAll('#gpSideTabs button')].filter(x => { const r = x.getBoundingClientRect(), s = x.querySelector('span'); return r.right > innerWidth + 1 || r.left < -1 || s.scrollWidth > s.clientWidth + 1; }).map(x => x.innerText)); ok('en celular caben todas las pestanas', !t.length, t); ok('sin errores (dinero)', !A.errs.length && !C.errs.length, [A.errs, C.errs]); await W.mf.dispose();
  },
};
(async () => { const b = await chromium.launch(); chromium.setDefaultTimeout?.(8000); const L = ONLY ? ONLY.split(',') : Object.keys(PARTES); await Promise.all(L.map(k => PARTES[k](b).catch(e => ok('se cayo la parte ' + k + ': ' + e.message.split('\n')[0], false)))); await b.close(); console.log(`\n${bien}/${bien + mal} pruebas bien`); process.exit(mal ? 1 : 0); })();
