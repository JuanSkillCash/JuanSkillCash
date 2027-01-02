// Prueba del servidor de las claves (workers/api-proxy), sin internet: node scripts/test_api_proxy.mjs
import { readFileSync } from 'node:fs';
import assert from 'node:assert/strict';
const src = readFileSync(new URL('../workers/api-proxy/worker.js', import.meta.url), 'utf8');
const worker = (await import('data:text/javascript;base64,' + Buffer.from(src).toString('base64'))).default;

const guardado = new Map();
globalThis.caches = { default: {
  match: async k => guardado.has(k.url) ? new Response(guardado.get(k.url)) : undefined,
  put: async (k, r) => { guardado.set(k.url, await r.text()); },
} };
let fuente, pedidos = 0;
globalThis.fetch = async () => { pedidos++; return new Response(fuente[0], { status: fuente[1] }); };
const pide = async (ruta = '/coingecko/api/v3/global') => {
  const tareas = [];
  const r = await worker.fetch(new Request('https://x.dev' + ruta, { headers: { Origin: 'https://juanskillcash.com' } }), {}, { waitUntil: p => tareas.push(p) });
  const texto = await r.text(); await Promise.all(tareas);
  return { status: r.status, cache: r.headers.get('X-Skc-Cache'), j: JSON.parse(texto) };
};
const G = ruta => 'https://cache.skillcash/' + ruta + '/coingecko/api/v3/global';
const BUENA = '{"data":{"market_cap_percentage":{"btc":57.1,"usdt":5}}}', VACIA = '{"data":{"total_market_cap":{"usd":0.0},"market_cap_percentage":{}}}';

fuente = [VACIA, 200];
let r = await pide();
assert.equal(r.j.data, undefined); assert.equal(guardado.size, 0); // vacia y sin respaldo: se dice, y no se guarda
guardado.set(G('fresh'), VACIA); guardado.set(G('stale'), VACIA);
r = await pide(); assert.equal(r.j.data, undefined);               // lo malo ya guardado no se entrega
fuente = [BUENA, 200];
r = await pide(); assert.equal(r.cache, 'MISS'); assert.equal(r.j.data.market_cap_percentage.btc, 57.1); // se recupera de una vez
pedidos = 0; r = await pide(); assert.equal(r.cache, 'HIT'); assert.equal(pedidos, 0);
guardado.delete(G('fresh')); fuente = [VACIA, 200];
r = await pide(); assert.equal(r.cache, 'STALE'); assert.equal(r.j.data.market_cap_percentage.btc, 57.1); // usa el respaldo
assert.equal(guardado.get(G('stale')), BUENA);                     // y no lo pisa
fuente = ['{"error":"x"}', 429];
r = await pide(); assert.equal(r.cache, 'STALE');
fuente = ['{"bitcoin":{"usd":1}}', 200];
r = await pide('/coingecko/api/v3/simple/price?ids=bitcoin&vs_currencies=usd'); assert.equal(r.cache, 'MISS'); assert.equal(r.j.bitcoin.usd, 1); // lo demas, igual
console.log('OK: servidor de las claves');
