// Worker "skillcash-mercados": intermediario con cache para los datos PUBLICOS de mercado que el
// navegador no puede pedir directo (dic-2026, para el Grafico Pro, /herramientas/grafico-pro).
//
// Por que existe: la API REST de futuros de Bitunix NO manda cabecera CORS (comprobado con
// .github/workflows/debug-bitunix-market.yml), asi que el navegador no puede leer sus velas. Este
// Worker las pide por el, les agrega CORS y las guarda en el cache de Cloudflare: 100 personas
// mirando SOL 1h = 1 sola llamada real a Bitunix. NO usa claves (todo es publico).
// El WebSocket en vivo de Bitunix SI se abre directo desde el navegador (los WS no tienen CORS).
//
// Rutas: /bitunix/<ruta de la API>, solo las de la lista PERMITIDAS (para que nadie lo use de
// proxy abierto). Ej.: /bitunix/api/v1/futures/market/kline?symbol=SOLUSDT&interval=1h&limit=200

const ALLOWED_ORIGINS = ['https://juanskillcash.com', 'https://www.juanskillcash.com'];
const BITUNIX = 'https://fapi.bitunix.com';
const PERMITIDAS = {
  '/api/v1/futures/market/kline': 'kline',
  '/api/v1/futures/market/trading_pairs': 'pairs',
  '/api/v1/futures/market/tickers': 'tickers',
  '/api/v1/futures/market/funding_rate': 'funding',
};
const STALE_SECONDS = 2 * 24 * 3600;
const TF_MS = { '1m': 6e4, '3m': 18e4, '5m': 3e5, '15m': 9e5, '30m': 18e5, '1h': 36e5, '2h': 72e5, '4h': 144e5,
  '6h': 216e5, '8h': 288e5, '12h': 432e5, '1d': 864e5, '3d': 2592e5, '1w': 6048e5, '1M': 2592e6 };

function originOk(origin) {
  if (!origin) return true; // pedidos sin Origin (curl, robots): no son de otro sitio web
  if (ALLOWED_ORIGINS.includes(origin)) return true;
  return /^http:\/\/(localhost|127\.0\.0\.1)(:\d+)?$/.test(origin); // pruebas locales
}

// segundos que se considera "fresca" cada respuesta
function ttlFor(kind, params) {
  if (kind === 'pairs') return 3600;
  if (kind === 'tickers') return 4;
  if (kind === 'funding') return 30;
  // velas: si la pagina pedida termina hace rato (historial viejo) ya no cambia -> 1 dia
  const end = Number(params.get('endTime') || 0);
  const tf = TF_MS[params.get('interval')] || 6e4;
  if (end && end < Date.now() - 3 * tf) return 86400;
  return Math.max(5, Math.min(60, Math.round(tf / 1000 / 20))); // ultima pagina: 5-60 s
}

function respond(body, status, origin, extra) {
  return new Response(body, {
    status,
    headers: Object.assign({
      'Content-Type': 'application/json',
      'Access-Control-Allow-Origin': origin && originOk(origin) ? origin : ALLOWED_ORIGINS[0],
      'Vary': 'Origin',
      'Cache-Control': 'public, max-age=3',
    }, extra || {}),
  });
}

export default {
  async fetch(request, env, ctx) {
    const url = new URL(request.url);
    const origin = request.headers.get('Origin');
    if (!originOk(origin)) return new Response('Forbidden', { status: 403 });
    if (request.method === 'OPTIONS') {
      return new Response(null, { status: 204, headers: {
        'Access-Control-Allow-Origin': origin, 'Access-Control-Allow-Methods': 'GET, OPTIONS', 'Access-Control-Max-Age': '86400' } });
    }
    if (request.method !== 'GET') return new Response('Method not allowed', { status: 405 });
    if (!url.pathname.startsWith('/bitunix/')) return respond('{"error":"ruta no encontrada"}', 404, origin);

    const path = url.pathname.slice('/bitunix'.length);
    const kind = PERMITIDAS[path];
    if (!kind) return respond('{"error":"ruta no permitida"}', 404, origin);

    // la clave de cache ordena los parametros (mismo pedido = misma clave)
    const params = new URLSearchParams([...url.searchParams.entries()].sort());
    const qs = params.toString();
    const cache = caches.default;
    const freshKey = new Request('https://cache.skillcash/mercados/fresh' + path + '?' + qs);
    const staleKey = new Request('https://cache.skillcash/mercados/stale' + path + '?' + qs);

    const hit = await cache.match(freshKey);
    if (hit) return respond(await hit.text(), 200, origin, { 'X-Skc-Cache': 'HIT' });

    // Bitunix a veces frena con {"msg":"request too frequently"} (o HTTP 429) cuando le llegan
    // muchas consultas seguidas: se reintenta solo, esperando un poco mas cada vez (dic-2026, Juan
    // lo vio al cambiar de temporalidad).
    let text = null, status = 502, good = false;
    for (let attempt = 0; attempt < 4 && !good; attempt++) {
      if (attempt) await new Promise(r => setTimeout(r, 350 * Math.pow(2, attempt - 1)));
      try {
        const up = await fetch(BITUNIX + path + (qs ? '?' + qs : ''), { headers: { 'User-Agent': 'skillcash-mercados' } });
        status = up.status;
        text = await up.text();
      } catch (e) { text = null; continue; }
      if (status >= 200 && status < 300) {
        try { const j = JSON.parse(text); good = j && j.code === 0; } catch (e) { good = false; }
      }
      if (!good && !(status === 429 || status >= 500 || /frequen|limit|busy/i.test(text || ''))) break; // error que no se arregla reintentando
    }
    if (good) {
      const ttl = ttlFor(kind, params);
      const store = (key, s) => cache.put(key, new Response(text, {
        headers: { 'Content-Type': 'application/json', 'Cache-Control': 'public, max-age=' + s } }));
      ctx.waitUntil(Promise.all([store(freshKey, ttl), store(staleKey, Math.max(ttl, STALE_SECONDS))]));
      return respond(text, 200, origin, { 'X-Skc-Cache': 'MISS' });
    }
    const stale = await cache.match(staleKey);
    if (stale) return respond(await stale.text(), 200, origin, { 'X-Skc-Cache': 'STALE', 'X-Skc-Stale': '1' });
    return respond(text !== null ? text : '{"error":"Bitunix no disponible"}', status || 502, origin);
  },
};
