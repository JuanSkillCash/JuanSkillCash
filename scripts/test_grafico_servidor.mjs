// Pruebas del servidor de Grafico Pro (workers/grafico): corre el servidor de verdad en local (miniflare) con exchanges, base y Telegram simulados.
//   MF=<carpeta con node_modules de miniflare> node scripts/test_grafico_servidor.mjs
import { createRequire } from 'node:module';
import { readFileSync } from 'node:fs';
import { cumple, enVela, precioLinea, vigilable, limpiaEnlace, llaveOk, reglas } from '../workers/grafico/reglas.js';
import { fuentes } from '../workers/grafico/precios.js';
const require = createRequire((process.env.MF || process.cwd()) + "/x.js"), { Miniflare, Response } = require("miniflare");
let bien = 0, mal = 0; const ok = (n, v, d) => { if (v) bien++; else { mal++; console.log('MAL  ' + n + (d !== undefined ? ' -> ' + JSON.stringify(d) : '')); } };
const espera = ms => new Promise(r => setTimeout(r, ms));

/* ---- funciones puras ---- */
ok('cruza hacia arriba', cumple({ cond: 'crossUp', p1: 100 }, 99, 100, 0) && !cumple({ cond: 'crossUp', p1: 100 }, 100, 101, 0) && !cumple({ cond: 'crossUp', p1: 100 }, null, 101, 0));
ok('cruza hacia abajo', cumple({ cond: 'crossDown', p1: 100 }, 101, 99, 0) && !cumple({ cond: 'crossDown', p1: 100 }, 99, 98, 0));
ok('entra y sale del rango', cumple({ cond: 'enter', p1: 90, p2: 100 }, 101, 99, 0) && cumple({ cond: 'exit', p1: 100, p2: 90 }, 95, 101, 0) && !cumple({ cond: 'enter', p1: 90, p2: 100 }, 95, 96, 0));
ok('porcentajes', cumple({ cond: 'pctUp', p1: 5, base: 100 }, null, 105, 0) && !cumple({ cond: 'pctDown', p1: 5, base: 100 }, null, 95.1, 0));
const tr = { type: 'trend', points: [{ t: 0, p: 100 }, { t: 100, p: 200 }] };
ok('linea inclinada', precioLinea(tr, 50) === 150 && precioLinea(tr, 101) === null && precioLinea({ ...tr, extR: true }, 200) === 300 && precioLinea({ ...tr, type: 'ray' }, -1) === null && precioLinea({ ...tr, type: 'extline' }, -100) === 0);
ok('mecha dentro de la vela', enVela({ cond: 'crossUp', p1: 110 }, { time: 0, open: 100, high: 112, low: 99, close: 101 }) === 110 && enVela({ cond: 'crossUp', p1: 113 }, { time: 0, open: 100, high: 112, low: 99, close: 101 }) === null);
ok('la mecha no inventa cruces', enVela({ cond: 'crossDown', p1: 105 }, { time: 0, open: 100, high: 104, low: 99, close: 101 }) === null);
const base = { id: 'a', sym: 'BINANCE:BTCUSDT', cond: 'crossUp', p1: 100, on: true, tg: true };
ok('solo vigila lo que pidio Telegram', vigilable(base) && !vigilable({ ...base, tg: false }) && !vigilable({ ...base, on: false }) && !vigilable({ ...base, p1: null }) && !vigilable({ ...base, sym: '<img>' }) && !vigilable({ ...base, cond: 'line' }) && !vigilable({ ...base, cond: 'enter' }));
ok('casillas de dibujos', llaveOk(':BINANCE:BTCUSDT') && llaveOk('@p2:HLX:NVDA.P') && !llaveOk('-copiados') && !llaveOk(':x') && llaveOk(':FX:BINANCE:BTCUSDT/BINANCE:ETHUSDT'));
ok('enlace limpio', limpiaEnlace({ s: 'BINANCE:BTCUSDT', tf: '1h', dib: [{ type: 'hline' }], raro: 1 }) === '{"v":1,"s":"BINANCE:BTCUSDT","tf":"1h","dib":[{"type":"hline"}]}' && !limpiaEnlace({ s: 'BINANCE:BTCUSDT', tf: '1h', dib: [{ img: 'data:image/png;base64,xx' }] }) && !limpiaEnlace({ s: 'x', tf: '1h' }) && !limpiaEnlace({ s: 'BINANCE:BTCUSDT', tf: '1h', dib: ['x'.repeat(130000)] }));
ok('de donde sale el precio', fuentes('BINANCE:BTCUSDT')[0].f === 'bn' && !fuentes('BINANCE:BTCUSDT')[0].otro && fuentes('BINANCEF:BTCUSDT.P')[0].s === 'BTCUSDT' && fuentes('BINANCEF:BTCUSDT.P')[0].otro && fuentes('COINBASE:BTC-USD')[0].s === 'BTCUSDT' && fuentes('HLX:NVDA.P')[0].s === 'xyz:NVDA' && fuentes('HL:BTCUSDC.P')[0].s === 'BTC' && fuentes('CCAP:TOTAL').length === 0);
const VB = Array.from({ length: 40 }, (_, i) => ({ time: i * 60, open: 100, high: 101, low: 99, close: 100 + (i === 39 ? 5 : 0), volume: i === 39 ? 50 : 10 }));
ok('reglas Y / O', reglas({ join: 'and', rules: [{ t: 'price', op: 'crossUp', v: 103 }, { t: 'vol', mult: 2 }] }, VB, 39, {}) === true && reglas({ join: 'and', rules: [{ t: 'price', op: 'crossUp', v: 106 }, { t: 'vol', mult: 2 }] }, VB, 39, {}) === false && reglas({ join: 'or', rules: [{ t: 'price', op: 'crossUp', v: 106 }, { t: 'vol', mult: 2 }] }, VB, 39, {}) === true);

/* ---- el servidor completo ---- */
const S = { bn: { BTCUSDT: 100, ETHUSDT: 50 }, byl: { SOLUSDT: 20 }, hl: { BTC: 100 }, tg: [], tgEstado: 200, cae: false, uno: null, velas: null }, YO = 'aaaaaaaa-0000-4000-8000-00000000000', PERMISO = { 1: true, 2: false, 3: true }, CHAT = { 1: 111, 2: 222, 3: null };
const js = (o, status = 200) => new Response(JSON.stringify(o), { status, headers: { 'Content-Type': 'application/json' } });
async function afuera(req) {
  const u = new URL(req.url), quien = (req.headers.get('Authorization') || '').match(/^Bearer sesion-de-prueba-larga-(\d)/)?.[1];
  if (u.host.endsWith('supabase.co')) {
    if (!quien) return js({}, 401);
    if (u.pathname === '/auth/v1/user') return js({ id: YO + quien, user_metadata: { aviso_alertas: PERMISO[quien] } });
    if (u.pathname.includes('user_telegram_links')) return js(u.searchParams.get('user_id') === 'eq.' + YO + quien && CHAT[quien] ? [{ chat_id: CHAT[quien] }] : []);
  }
  if (u.host === 'api.telegram.org') { const b = await req.json(); if (S.tgEstado === 200) S.tg.push(b); return js(S.tgEstado === 200 ? { ok: true } : { ok: false, description: 'Forbidden: bot was blocked by the user' }, S.tgEstado); }
  if (S.cae) return js({}, 503);
  if (u.host === 'data-api.binance.vision') {
    if (u.pathname.endsWith('/klines')) { const tf = u.searchParams.get('interval'); if (tf === '1m' && +u.searchParams.get('limit') === 3) return js(S.uno ? [S.uno] : []); return js(S.velas ? S.velas(tf) : []); }
    const s = u.searchParams.get('symbol'); if (s) return S.bn[s] ? js({ symbol: s, price: String(S.bn[s]) }) : js({ code: -1121 }, 400); return js(Object.entries(S.bn).map(([symbol, price]) => ({ symbol, price: String(price) })));
  }
  if (u.host === 'api.bybit.com') return js({ retCode: 0, result: { list: u.pathname.endsWith('/kline') ? [] : Object.entries(S.byl).map(([symbol, p]) => ({ symbol, lastPrice: String(p) })) } });
  if (u.host === 'api.hyperliquid.xyz') return js((await req.json()).type === 'allMids' ? S.hl : []);
  return js({}, 404);
}
const raiz = new URL('../', import.meta.url).pathname, mod = (n, p) => ({ type: 'ESModule', path: n, contents: readFileSync(raiz + p, 'utf8') });
// en las pruebas el reloj da cuatro vueltas por segundo y se guarda el token del bot sin pasar por GitHub
const reloj = readFileSync(raiz + 'workers/grafico/reloj.js', 'utf8').replace('const CADA = 15e3, SEPARA = 5 * 6e4', 'const CADA = 250, SEPARA = 900').replace('a.cada ? SEPARA : 6e4', 'a.cada ? SEPARA : 1').replace('this.ahora() + 1500', 'this.ahora() + 60')
  .replace("case '/salud':", "case '/tg-prueba': this.token = '1:x'; this.var('tg', JSON.stringify(await cifra(this.env.CLAVE, { token: '1:x' }))); return j({ ok: true });\n      case '/salud':");
const worker = readFileSync(raiz + 'workers/grafico/worker.js', 'utf8').replace("if (p === '/ping')", "if (p === '/tg-prueba') return reloj.fetch('https://x/tg-prueba');\n  if (p === '/ping')");
const mf = new Miniflare({ modules: [{ type: 'ESModule', path: 'worker.js', contents: worker }, { type: 'ESModule', path: 'reloj.js', contents: reloj }, ...['reglas', 'precios', 'aviso', 'ventana'].map(n => mod(n + '.js', 'workers/grafico/' + n + '.js')), ...['indicadores', 'indicadores-osc', 'indicadores-mas'].map(n => mod(n + '.js', 'assets/js/grafico-pro/' + n + '.js'))],
  compatibilityDate: '2026-08-01', bindings: { CLAVE: 'x'.repeat(40) }, durableObjects: { CUENTA: { className: 'Cuenta', useSQLite: true }, RELOJ: { className: 'Reloj', useSQLite: true }, ENLACES: { className: 'Enlaces', useSQLite: true } }, outboundService: afuera });
const pide = async (path, quien, body, origen = 'https://juanskillcash.com', metodo) => { const r = await mf.dispatchFetch('https://g.test' + path, { method: metodo || (body === undefined ? 'GET' : 'POST'), headers: { Origin: origen, 'Content-Type': 'application/json', ...(quien ? { Authorization: 'Bearer sesion-de-prueba-larga-' + quien } : {}) }, body: body === undefined ? undefined : JSON.stringify(body) }); return { s: r.status, h: r.headers, j: await r.json().catch(() => null) }; };
const hasta = async (f, ms = 6000) => { const t = Date.now(); while (Date.now() - t < ms) { if (await f()) return true; await espera(350); } return false; };
try {
  let r = await pide('/sync', null, {}); ok('sin sesion no entra', r.s === 401, r);
  r = await pide('/sync', 1, {}, 'https://otra.com'); ok('desde otra pagina no entra', r.s === 403 && !r.h.get('Access-Control-Allow-Origin'), r.s);
  r = await pide('/sync', 1, {}, undefined, 'POST'); ok('la mia si', r.s === 200 && r.j.ok && r.h.get('Access-Control-Allow-Origin') === 'https://juanskillcash.com' && r.j.alertas.rev === 0, r.j);
  // dibujos
  r = await pide('/dibujos', 1, { k: ':BINANCE:BTCUSDT', rev: 0, lista: [{ id: 'd1' }] }); ok('guarda dibujos', r.j.rev === 1, r.j);
  r = await pide('/dibujos', 1, { k: ':BINANCE:BTCUSDT', rev: 0, lista: [] }); ok('otro aparato guardo antes: devuelve lo guardado', r.s === 409 && r.j.rev === 1 && r.j.lista[0].id === 'd1', r);
  r = await pide('/sync', 1, { dib: {} }); ok('trae los dibujos', r.j.dibujos.cambios[':BINANCE:BTCUSDT'].lista.length === 1);
  r = await pide('/sync', 1, { dib: { ':BINANCE:BTCUSDT': 1 } }); ok('no repite lo que ya tiene', !Object.keys(r.j.dibujos.cambios).length);
  r = await pide('/sync', 2, {}); ok('otra persona no ve mis dibujos', !Object.keys(r.j.dibujos.cambios).length);
  r = await pide('/dibujos', 1, { k: ':BINANCE:BTCUSDT', rev: 1, lista: [{ x: 'y'.repeat(1.6e6) }] }); ok('tope de tamano', r.s === 413, r.s);
  r = await pide('/dibujos', 1, { k: '-copiados', rev: 0, lista: [] }); ok('casilla rara no', r.s === 400);
  // permiso
  await pide('/tg-prueba');
  r = await pide('/telegram', 1, {}); ok('con permiso y Telegram', r.j.si && r.j.chat, r.j);
  r = await pide('/telegram', 2, {}); ok('sin permiso no, aunque tenga Telegram', !r.j.si && r.j.chat, r.j);
  r = await pide('/telegram', 3, {}); ok('con permiso pero sin Telegram', !r.j.si && !r.j.chat, r.j);
  r = await pide('/prueba', 1, {}); ok('aviso de prueba', r.j.ok && S.tg.length === 1 && S.tg[0].chat_id === '111', [r.j, S.tg.length]);
  r = await pide('/prueba', 1, {}); ok('la prueba, una por minuto', !r.j.ok && r.j.error === 'espera');
  r = await pide('/prueba', 2, {}); ok('sin permiso no hay prueba', !r.j.ok && r.j.error === 'sin-permiso');
  // una alerta de una sola vez
  S.tg.length = 0; const ya = Date.now(), A = (o) => ({ id: 'a1', sym: 'BINANCE:BTCUSDT', cond: 'crossUp', p1: 105, on: true, tg: true, freq: 'once', txt: 'cruzó hacia arriba 105', nombre: 'BTC/USDT', msg: '<b>ojo</b>', created: ya, ref: 100, refT: ya, ...o });
  r = await pide('/alertas', 1, { rev: 0, lista: [A(), A({ id: 'a2', tg: false, p1: 101 })] }); ok('guarda alertas', r.j.ok && r.j.rev === 1, r.j);
  await pide('/alertas', 2, { rev: 0, lista: [A({ id: 'b1' })] });
  await espera(720); ok('todavia no avisa', S.tg.length === 0, S.tg);
  S.bn.BTCUSDT = 106; ok('avisa al cruzar', await hasta(() => S.tg.length > 0) && /BTC\/USDT/.test(S.tg[0].text) && /106/.test(S.tg[0].text) && /&lt;b&gt;ojo/.test(S.tg[0].text) && !/ \(de /.test(S.tg[0].text), S.tg[0]);
  S.bn.BTCUSDT = 100; await espera(360); S.bn.BTCUSDT = 107; await espera(680); ok('una sola vez, y solo a quien dio permiso', S.tg.length === 1 && S.tg.every(x => x.chat_id === '111'), S.tg.length);
  r = await pide('/sync', 1, { al: 1 }); ok('queda apagada en la cuenta', r.j.alertas.rev === 2 && r.j.alertas.lista.find(a => a.id === 'a1').on === false && r.j.alertas.lista.find(a => a.id === 'a2').on === true && r.j.alertas.disparos.length === 1, r.j.alertas);
  r = await pide('/alertas', 1, { rev: 1, lista: [] }); ok('no pisa lo que paso mientras estaba cerrada', r.s === 409 && r.j.lista.length === 2);
  // repetida, con precio de otro exchange
  S.tg.length = 0; await pide('/alertas', 1, { rev: 2, lista: [{ ...A({ id: 'a3', sym: 'BINANCEF:SOLUSDT.P', cond: 'above', p1: 21, freq: 'every', nombre: 'SOL/USDT', ref: 20 }) }] });
  await espera(360); S.byl.SOLUSDT = 22; ok('dice de que exchange sale el precio', await hasta(() => S.tg.length > 0) && /de Bybit Futuros/.test(S.tg[0].text), S.tg[0]);
  await espera(1300); ok('mientras siga encima no repite', S.tg.length === 1, S.tg.length); S.byl.SOLUSDT = 20; await espera(640); S.byl.SOLUSDT = 23; ok('vuelve a avisar despues de bajar', await hasta(() => S.tg.length === 2), S.tg.length);
  // precio muy distinto = otra moneda
  r = await pide('/sync', 1, { al: 0 }); let rev = r.j.alertas.rev; S.byl.RAROUSDT = 5; await pide('/alertas', 1, { rev, lista: [A({ id: 'a4', sym: 'BINANCEF:RAROUSDT.P', ref: 1, refT: Date.now(), p1: 2 }), A({ id: 'a5', sym: 'CCAP:TOTAL' })] }); await espera(720);
  r = await pide('/sync', 1, { al: 0 }); ok('sin precio confiable lo dice y no avisa', r.j.alertas.sinPrecio.sort().join() === 'a4,a5' && S.tg.length === 2, r.j.alertas.sinPrecio);
  // mecha
  rev = r.j.alertas.rev; S.tg.length = 0; S.bn.BTCUSDT = 100; await pide('/alertas', 1, { rev, lista: [A({ id: 'm1', p1: 110, created: Date.now() - 3e5, ref: null })] }); await espera(360);
  S.uno = [Math.floor(Date.now() / 6e4) * 6e4 - 6e4, '100', '112', '99', '101', '1']; // la vela de 1 minuto que acaba de cerrar
  // la alerta es nueva: la mecha de ANTES de crearla no cuenta
  await espera(600); ok('una mecha de antes de crearla no cuenta', S.tg.length === 0, S.tg);
  // la pagina la vio primero
  r = await pide('/disparo', 1, { id: 'm1', precio: 110 }); ok('la pagina avisa y Telegram sale de una', r.j.tg === true && S.tg.length === 1, r.j); r = await pide('/disparo', 1, { id: 'm1', precio: 110 }); ok('no se repite', r.j.ya === true && S.tg.length === 1);
  // con indicador: misma formula de la pagina
  const paso = 60000, fin = () => Math.floor(Date.now() / paso) * paso; S.velas = () => Array.from({ length: 300 }, (_, i) => { const t = fin() - (299 - i) * paso, c = 100 + Math.sin(i / 9) * 3 + (i >= 298 ? 12 : 0); return [t, '100', String(c + 1), '95', String(c), i === 298 ? '900' : '10']; });
  r = await pide('/sync', 1, { al: 0 }); rev = r.j.alertas.rev; S.tg.length = 0;
  await pide('/alertas', 1, { rev, lista: [A({ id: 'r1', cond: 'rule', tf: '1m', join: 'and', created: Date.now() - 2 * paso, lastBar: (fin() - 2 * paso) / 1000, rules: [{ t: 'vol', mult: 2 }, { t: 'line', ind: 'i1', a: 'v', op: 'above', lvl: 60 }], inds: { i1: { type: 'rsi', params: { length: 14, malo: '<img>' } } }, txt: 'RSI > 60 y volumen' })] });
  ok('alerta con indicador', await hasta(() => S.tg.length > 0) && /RSI &gt; 60/.test(S.tg[0].text), S.tg);
  // Telegram bloqueado
  r = await pide('/sync', 1, { al: 0 }); rev = r.j.alertas.rev; S.tgEstado = 403; S.bn.BTCUSDT = 100; await pide('/alertas', 1, { rev, lista: [A({ id: 'x1', p1: 103, ref: 100, refT: Date.now() })] }); await espera(400); S.bn.BTCUSDT = 104; await espera(800);
  r = await pide('/sync', 1, { al: 0 }); ok('si bloquea el bot, se apaga y se le dice', r.j.alertas.tg.si === false && r.j.alertas.tg.nota === 'bloqueado', r.j.alertas.tg); S.tgEstado = 200;
  // Telegram caido: se repite
  await pide('/telegram', 1, {}); r = await pide('/sync', 1, { al: 0 }); rev = r.j.alertas.rev; S.tg.length = 0; S.tgEstado = 502; S.bn.BTCUSDT = 100; await pide('/alertas', 1, { rev, lista: [A({ id: 'x2', p1: 103, ref: 100, refT: Date.now() })] }); await espera(400); S.bn.BTCUSDT = 104; ok('queda en la fila', await hasta(async () => (await pide('/ping')).j.cola === 1)); S.tgEstado = 200;
  ok('si Telegram falla, lo manda despues', await hasta(() => S.tg.length === 1) && /llegó tarde/.test(S.tg[0].text), S.tg);
  // vigilante
  r = await pide('/sync', 1, { al: 0 }); await pide('/alertas', 1, { rev: r.j.alertas.rev, lista: [A({ id: 'v1', p1: 999 })] }); await espera(600); r = await pide('/ping'); ok('salud', r.j.ok && r.j.alertas === 1 && r.j.hace_s <= 3, r.j);
  S.cae = true; ok('el vigilante ve que no hay precios', await hasta(async () => { const q = await pide('/ping'); return !q.j.ok && q.j.caidas.includes('bn'); }, 20000)); S.cae = false; ok('y que volvieron', await hasta(async () => (await pide('/ping')).j.ok));
  // enlaces
  const G = { s: 'BINANCE:BTCUSDT', tf: '4h', dib: [{ id: 'd', type: 'hline', points: [{ t: 1, p: 2 }] }] }; r = await pide('/compartir', 1, { datos: G }); const id = r.j.id; ok('crea el enlace', /^\w{10}$/.test(id), r.j);
  r = await pide('/compartir', 1, { datos: G }); ok('el mismo grafico = el mismo enlace', r.j.id === id); r = await pide('/compartido?id=' + id, null, undefined, 'https://juanskillcash.com'); ok('lo abre cualquiera', r.j.datos.dib.length === 1 && !JSON.stringify(r.j).includes(YO), r.j); r = await pide('/compartido?id=noexiste00'); ok('uno que no existe', r.s === 404); r = await pide('/compartir', null, { datos: G }); ok('crear uno pide sesion', r.s === 401);
  // borrar la cuenta
  await pide('/borrar', 1, {}); r = await pide('/sync', 1, {}); const e = await pide('/compartido?id=' + id); ok('borrar la cuenta borra todo', !Object.keys(r.j.dibujos.cambios).length && r.j.alertas.rev === 0 && !r.j.alertas.tg.chat && e.s === 404, r.j);
  r = await pide('/tg-config', null, { oidc: 'x.y.z', token: '1:' + 'x'.repeat(35) }); ok('nadie de afuera pone el bot', r.s === 403, r.s);
} catch (e) { mal++; console.log(e); }
await mf.dispose(); console.log(`${bien}/${bien + mal} pruebas bien`); process.exit(mal ? 1 : 0);
