// Worker "skillcash-api-proxy": intermediario entre el sitio y las APIs con clave (CoinGecko,
// Twelve Data, CryptoCompare). Las claves viven como secretos del Worker (COINGECKO_API_KEY,
// TWELVE_DATA_API_KEY, CRYPTOCOMPARE_API_KEY), nunca en el navegador.
//
// Cache (30-nov-2026): el plan gratis de Twelve Data da 800 creditos al dia y 8 por minuto, y la
// cinta de precios + los graficos BTC/XAU y BTC/AAPL lo agotaban en ~3 horas (cada visitante pedia
// lo mismo por su cuenta). Ahora cada respuesta BUENA se guarda en el cache de Cloudflare y se
// comparte entre todos los visitantes (TTL segun el tipo de dato, ver ttlFor). Ademas se guarda una
// copia "de respaldo" por 3 dias: si la API falla o se queda sin cupo, se entrega esa ultima copia
// buena en vez del error (con la cabecera X-Skc-Stale: 1).
// La clave de cache es la URL que pidio el sitio (SIN la clave de la API).

const ALLOWED_ORIGIN = 'https://juanskillcash.com';
const STALE_SECONDS = 3 * 24 * 3600;

// Solo las consultas que hace el sitio (22-dic-2026): asi nadie gasta el cupo de las claves pidiendo otras cosas.
// Si una herramienta nueva usa otra ruta de estas APIs, sumarla aqui y volver a publicar el Worker.
const RUTAS = {
  coingecko: /^\/api\/v3\/(?:global|search|simple\/price|coins\/markets|coins\/[\w.%-]+(?:\/market_chart(?:\/range)?|\/contract\/[\w.%:-]+)?|(?:companies|governments)\/public_treasury\/bitcoin)$/,
  twelvedata: /^\/(?:quote|symbol_search|time_series)$/,
  cryptocompare: /^\/data\/price$/,
};

// segundos que se considera "fresca" cada respuesta
function ttlFor(service, path, params) {
  if (service === 'twelvedata') {
    if (path.startsWith('/time_series')) return params.get('interval') === '1day' ? 6 * 3600 : 600;
    if (path.startsWith('/symbol_search')) return 24 * 3600;
    return 120; // /quote y demas
  }
  if (service === 'coingecko') {
    if (path.includes('/simple/price')) return 60;
    return 1800; // market_chart, coins/list, etc.
  }
  if (service === 'cryptocompare') {
    if (path.includes('/histo')) return 1800;
    return 60;
  }
  return 60;
}

// Twelve Data responde HTTP 200 aunque falle (cupo agotado, simbolo invalido): el error viene en
// el cuerpo como {"code":429,"status":"error",...}. Eso NUNCA se guarda en cache.
// Solo se mira el error GENERAL de la respuesta: en una consulta de varios simbolos a la vez, que
// uno solo falle no invalida a los demas.
function isErrorBody(text) {
  try {
    const j = JSON.parse(text);
    return !!j && typeof j === 'object' && !Array.isArray(j) && (j.status === 'error' || (typeof j.code === 'number' && j.code >= 400) || j.Response === 'Error');
  } catch (e) {
    return true; // no es JSON: algo salio mal
  }
}

// CoinGecko a veces contesta 200 con el total del mercado en cero y la lista de dominancias vacia (2-ene-2027).
// Eso tampoco es una respuesta buena: ni se guarda ni se entrega, aunque ya este en el cache.
function sinDominancia(service, path, text) {
  if (service !== 'coingecko' || path !== '/api/v3/global') return false;
  try {
    return !(JSON.parse(text).data.market_cap_percentage.btc > 0);
  } catch (e) {
    return true;
  }
}

function respond(body, status, extra) {
  return new Response(body, {
    status,
    headers: Object.assign({
      'Content-Type': 'application/json',
      'Access-Control-Allow-Origin': ALLOWED_ORIGIN,
      'Cache-Control': 'public, max-age=20',
    }, extra || {}),
  });
}

export default {
  async fetch(request, env, ctx) {
    const url = new URL(request.url);
    const origin = request.headers.get('Origin');
    // El navegador SIEMPRE manda Origin al pedir desde el sitio; sin el, no es el sitio (22-dic-2026)
    if (origin !== ALLOWED_ORIGIN) {
      return new Response('Forbidden', { status: 403 });
    }
    if (request.method !== 'GET') return new Response('Method not allowed', { status: 405 });

    let service, base, keyParam, keyValue;
    if (url.pathname.startsWith('/coingecko/')) {
      service = 'coingecko'; base = 'https://api.coingecko.com'; keyParam = 'x_cg_demo_api_key'; keyValue = env.COINGECKO_API_KEY;
    } else if (url.pathname.startsWith('/twelvedata/')) {
      service = 'twelvedata'; base = 'https://api.twelvedata.com'; keyParam = 'apikey'; keyValue = env.TWELVE_DATA_API_KEY;
    } else if (url.pathname.startsWith('/cryptocompare/')) {
      service = 'cryptocompare'; base = 'https://min-api.cryptocompare.com'; keyParam = 'api_key'; keyValue = env.CRYPTOCOMPARE_API_KEY;
    } else {
      return new Response('Not found', { status: 404 });
    }
    const path = url.pathname.slice(service.length + 1);
    if (!RUTAS[service].test(path)) return new Response('Not found', { status: 404 });
    const targetUrl = base + path + url.search + (url.search ? '&' : '?') + keyParam + '=' + keyValue;

    const cache = caches.default;
    const freshKey = new Request('https://cache.skillcash/fresh' + url.pathname + url.search);
    const staleKey = new Request('https://cache.skillcash/stale' + url.pathname + url.search);

    const hit = await cache.match(freshKey);
    const hitText = hit ? await hit.text() : null;
    if (hitText !== null && !sinDominancia(service, path, hitText)) {
      return respond(hitText, 200, { 'X-Skc-Cache': 'HIT' });
    }

    let upstreamText = null, upstreamStatus = 502;
    try {
      const upstream = await fetch(targetUrl);
      upstreamStatus = upstream.status;
      upstreamText = await upstream.text();
    } catch (e) {
      upstreamText = null;
    }

    const vacia = upstreamText !== null && upstreamStatus === 200 && sinDominancia(service, path, upstreamText);
    const good = !vacia && upstreamText !== null && upstreamStatus >= 200 && upstreamStatus < 300 && !isErrorBody(upstreamText);
    if (good) {
      const ttl = ttlFor(service, path, url.searchParams);
      const store = (key, seconds) => cache.put(key, new Response(upstreamText, {
        headers: { 'Content-Type': 'application/json', 'Cache-Control': 'public, max-age=' + seconds },
      }));
      ctx.waitUntil(Promise.all([store(freshKey, ttl), store(staleKey, STALE_SECONDS)]));
      return respond(upstreamText, 200, { 'X-Skc-Cache': 'MISS' });
    }

    // la API fallo o se quedo sin cupo: ultima respuesta buena guardada, si hay
    const stale = await cache.match(staleKey);
    const staleText = stale ? await stale.text() : null;
    if (staleText !== null && !sinDominancia(service, path, staleText)) {
      return respond(staleText, 200, { 'X-Skc-Cache': 'STALE', 'X-Skc-Stale': '1' });
    }
    // sin "data", la pagina deja el ultimo numero que tenia y vuelve a intentar en 1 minuto
    if (vacia) return respond('{"status":"error","message":"CoinGecko no trae la dominancia"}', 200);
    return respond(upstreamText !== null ? upstreamText : '{"status":"error","message":"upstream no disponible"}', upstreamStatus || 502);
  },
};
