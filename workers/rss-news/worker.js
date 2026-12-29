/* Cloudflare Worker: junta titulares de varios RSS públicos (cripto y macro/economía) y los
 * devuelve ya ordenados en JSON, para las tarjetas "Noticias Cripto" / "Macro y Economía" de
 * Eventos y Noticias (replicando lo que hace melapela.ai). También sirve, en el mismo Worker,
 * la moderación automática de las reseñas de la plataforma (ver moderaTexto más abajo) - se
 * reutiliza este Worker en vez de crear uno nuevo porque ambas cosas ya necesitan el mismo
 * binding "AI" de Workers AI, así no hay que configurar nada de Cloudflare dos veces.
 *
 * Por qué hace falta este Worker: casi ningún RSS público trae cabeceras CORS, así que el
 * navegador no puede pedirlos directo desde juanskillcash.com (el propio sitio del medio los
 * bloquea por seguridad). Este Worker sí puede pedirlos (corre en el servidor de Cloudflare,
 * no en el navegador de la visita) y se los pasa al sitio ya limpios. Mismo patrón que el
 * Worker de YouTube en vivo (ver workers/youtube-live-check/).
 *
 * Uso desde el sitio:
 *   GET  https://<tu-worker>.workers.dev/?category=crypto
 *   GET  https://<tu-worker>.workers.dev/?category=macro
 *   POST https://<tu-worker>.workers.dev/?action=moderate   cuerpo JSON: {"text":"..."}
 * Las de noticias responden:
 *   {"items":[{"title":"...","link":"...","source":"Decrypt","publishedAt":169...,
 *              "resumen":"...","resumenLargo":"...","imagen":"https://..."|null,
 *              "sentimiento":"alcista|bajista|neutral","importancia":"alta|baja"}, ...],
 *    "checkedAt":169...}
 * La de moderación responde: {"flagged":true|false}
 *
 * "resumenLargo" e "imagen" (19-nov-2026): para la "vista detallada" de Noticias (una noticia
 * grande a la vez, con imagen y un resumen más largo que el renglón de la lista compacta) que
 * pidió Juan. "resumenLargo" lo arma la misma llamada a Workers AI que ya hacía "resumen" y
 * "sentimiento" (se le agregó una 3ª línea al formato de respuesta, no es una llamada nueva -
 * sigue gastando lo mismo del cupo gratis). "imagen" sale del propio RSS si el feed la trae
 * (<enclosure>, <media:content>/<media:thumbnail>, o un <img> suelto dentro de la descripción) -
 * no todos los medios la traen, por eso puede salir `null` y el sitio debe poder mostrarse bien
 * sin ella (un cartel genérico en vez de romperse).
 *
 * "importancia" (20-nov-2026): para las alertas de Telegram de noticias cripto clave que pidió
 * Juan (ver scripts/post_important_news_telegram.py) - "alta" solo si la noticia entra en una de
 * 12 categorías exactas que Juan eligió a mano (ETF, SEC/regulación, Fed, hackeo grande,
 * quiebra/fraude grande, movimiento de precio fuerte, adopción institucional, país adoptando
 * cripto, upgrade de red grande, empresa grande no-cripto lanzando producto cripto, ballena
 * grande, figura política). Mismo truco que resumenLargo: una línea más en la MISMA llamada a
 * Workers AI, no una petición nueva.
 *
 * Cacheado 30 minutos en el borde de Cloudflare (compartido entre TODAS las visitas, no por
 * visitante) - las noticias no cambian segundo a segundo, no tiene sentido pedirle a cada
 * feed (ni traducir de nuevo) en cada visita al sitio.
 *
 * Los titulares llegan en inglés (así los publican los medios) y se traducen al español antes
 * de responder - pedido explícito de Juan, que por defecto los vea en español sin tener que
 * traducir él mismo. La traducción usa Workers AI, la inteligencia artificial propia de
 * Cloudflare (ver traduceTitulo más abajo) - requiere agregarle al Worker un "binding" llamado
 * "AI" desde Settings -> Bindings en el panel de Cloudflare (un clic, no es código).
 *
 * Se probó primero con dos servicios externos gratuitos de traducción (MyMemory y el endpoint
 * no oficial de Google Translate) y AMBOS devolvían HTTP 429 (demasiadas peticiones) al
 * llamarlos desde un Worker, aunque la misma consulta funcionaba bien desde un navegador
 * normal - ambos ven el tráfico compartido de Cloudflare como "robot" y lo bloquean. Workers AI
 * no tiene ese problema porque corre dentro de la propia red de Cloudflare, no le pide nada a
 * ningún tercero. Si por lo que sea esto llegara a fallar, se deja el titular en inglés en vez
 * de romper nada.
 *
 * Mantenimiento: si algún día un medio cambia su URL de RSS o la quita, solo hay que
 * actualizar/quitar esa entrada en FEEDS de abajo - no rompe a los demás (cada feed se pide
 * por separado y uno caído simplemente no aporta noticias, no tumba la respuesta completa).
 */

import { noticiasDeMoneda } from './moneda.js'; // ?moneda=HYPE: noticias de una moneda (botón "Noticias" de Gráfico Pro)

const CACHE_SECONDS = 1800;
const MAX_ITEMS = 8;

// Decrypt también publica de inteligencia artificial y videojuegos: de ahí solo pasa lo que hable de cripto
const HABLA_DE_CRIPTO = /crypto(?!graph)|bitcoin|\b(?:btc|eth|xrp|sol|etfs?|defi|nfts?|web3|sec|cftc|dao)\b|ethereum|ether\b|solana|ripple|dogecoin|zcash|cardano|stablecoin|blockchain|on-?chain|token(?:s|ized|ization)?\b|meme ?coin|altcoin|coinbase|binance|kraken|tether|\busd[ct]\b|satoshi|world liberty|staking|validator|digital asset/i;

const FEEDS = {
  crypto: [
    // CoinDesk se quitó el 28-dic-2026 (Juan aprobó el cambio): desde el 4-dic su RSS contesta 429 con un muro contra
    // robots ("Vercel Security Checkpoint") y no volvió a entrar ni una noticia suya
    { url: 'https://decrypt.co/feed', source: 'Decrypt', solo: HABLA_DE_CRIPTO },
    { url: 'https://cointelegraph.com/rss', source: 'Cointelegraph' },
  ],
  macro: [
    { url: 'https://feeds.content.dowjones.io/public/rss/mw_topstories', source: 'MarketWatch' },
    // news_14.rss es la categoria "Economy News" de Investing.com (no el feed general
    // news.rss, que en la prueba real de Juan trajo puras transcripciones de resultados de
    // empresas sueltas como Pagaya o KKR - eso no es "macro y economia")
    { url: 'https://www.investing.com/rss/news_14.rss', source: 'Investing.com' },
  ],
};

function stripCdata(s) {
  if (!s) return '';
  const m = s.match(/<!\[CDATA\[([\s\S]*?)\]\]>/);
  return (m ? m[1] : s).trim();
}
function decodeEntities(s) {
  // Ademas de las entidades con nombre de siempre, MarketWatch/Investing.com usan bastante
  // las entidades numericas para comillas tipograficas y acentos (ej. &#x2019; para el
  // apostrofe curvo "'") - sin estas dos ultimas lineas, esos titulos salian con el codigo
  // crudo en vez del caracter real.
  return s
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/&#x([0-9a-fA-F]+);/g, (_, hex) => String.fromCodePoint(parseInt(hex, 16)))
    .replace(/&#(\d+);/g, (_, dec) => String.fromCodePoint(parseInt(dec, 10)));
}
function stripTags(s) {
  return s.replace(/<[^>]*>/g, '').trim();
}

// saca una URL de imagen de un <item> de RSS, probando en orden lo más común primero:
// 1) <enclosure url="..." type="image/..."> (Investing.com la trae así)
// 2) <media:content url="..."> o <media:thumbnail url="..."> (varios feeds de WordPress)
// 3) un <img src="..."> suelto dentro de <description>/<content:encoded> (Cointelegraph mete la
//    imagen de portada como el primer <img> del cuerpo del resumen)
// No todos los feeds traen nada de esto - en ese caso se devuelve null y el sitio muestra un
// cartel genérico en vez de romperse (confirmado: ninguna de las 4 fuentes actuales lo trae
// SIEMPRE, por eso hace falta cubrir varias formas distintas antes de rendirse).
function extraeImagen(block) {
  const enclosure = block.match(/<enclosure\b[^>]*url=["']([^"']+)["'][^>]*>/i);
  if (enclosure && /\.(jpe?g|png|webp|gif)(\?|$)/i.test(enclosure[1])) return enclosure[1];
  const media = block.match(/<media:(?:content|thumbnail)\b[^>]*url=["']([^"']+)["'][^>]*>/i);
  if (media) return media[1];
  const img = block.match(/<img\b[^>]*src=["']([^"']+)["'][^>]*>/i);
  if (img) return img[1];
  return null;
}

// Parser casero a propósito (sin librería de XML): Cloudflare Workers no trae un DOMParser de
// verdad en su runtime, y para solo sacar título/link/fecha de cada <item> de un RSS, unas
// expresiones regulares bastan - es la misma idea que ya se usó en el Worker de YouTube para
// sacar el videoId del HTML de la página.
function parseRssItems(xml, source) {
  const items = [];
  const itemBlocks = xml.match(/<item\b[\s\S]*?<\/item>/gi) || [];
  for (const block of itemBlocks) {
    const titleMatch = block.match(/<title\b[^>]*>([\s\S]*?)<\/title>/i);
    const linkMatch = block.match(/<link\b[^>]*>([\s\S]*?)<\/link>/i);
    const dateMatch = block.match(/<(?:pubDate|published|dc:date)\b[^>]*>([\s\S]*?)<\/(?:pubDate|published|dc:date)>/i);
    // description (o content:encoded si el feed no trae description, ej. algunos WordPress) -
    // antes se descartaba por completo y solo se le pasaba el TÍTULO al modelo de IA para pedirle
    // el resumen ("RESUMEN" más abajo) - sin nada más de contexto que el propio título, el modelo
    // no tenía de dónde sacar algo distinto y terminaba simplemente parafraseándolo (queja de
    // Juan: "a veces dice como lo mismo que dice el título"). La mayoría de RSS sí traen un
    // párrafo corto acá, es la bajada/entradilla real de la nota - se le pasa de insumo para que
    // el resumen pueda decir algo que el título no dice.
    const descMatch = block.match(/<description\b[^>]*>([\s\S]*?)<\/description>/i)
      || block.match(/<content:encoded\b[^>]*>([\s\S]*?)<\/content:encoded>/i);
    if (!titleMatch) continue;
    const title = decodeEntities(stripTags(stripCdata(titleMatch[1])));
    let link = linkMatch ? decodeEntities(stripTags(stripCdata(linkMatch[1]))) : '';
    if (!link) {
      const guidMatch = block.match(/<guid\b[^>]*>([\s\S]*?)<\/guid>/i);
      if (guidMatch) link = decodeEntities(stripTags(stripCdata(guidMatch[1])));
    }
    const dateStr = dateMatch ? stripTags(stripCdata(dateMatch[1])) : '';
    const publishedAt = dateStr ? Date.parse(dateStr) : NaN;
    // recortada a 500 caracteres - de sobra para darle contexto al modelo sin gastar tokens de
    // más (algunos feeds, sobre todo content:encoded, traen el articulo casi completo)
    const description = descMatch ? decodeEntities(stripTags(stripCdata(descMatch[1]))).slice(0, 500) : '';
    // la imagen se busca en TODO el <item> (no solo en description/content:encoded) porque el
    // <enclosure> y el <media:content> suelen ser hermanos de <description>, no estar dentro
    const imagen = extraeImagen(block);
    if (!title || !link) continue;
    items.push({
      title,
      link,
      source,
      description,
      imagen,
      publishedAt: isNaN(publishedAt) ? null : publishedAt,
    });
  }
  return items;
}

async function fetchFeed(feed) {
  try {
    const resp = await fetch(feed.url, {
      headers: {
        'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36',
        'Accept': 'application/rss+xml, application/xml, text/xml, */*',
      },
    });
    if (!resp.ok) return [];
    const xml = await resp.text();
    const items = parseRssItems(xml, feed.source);
    return feed.solo ? items.filter((it) => feed.solo.test(it.title + ' ' + it.description)) : items;
  } catch (err) {
    return []; // un feed caído o lento no debe tumbar a los demás
  }
}

// Traduce usando la IA propia de Cloudflare (Workers AI, modelo m2m100 - traductor entre 100
// idiomas), NO un servicio externo. Se llegó aquí después de confirmar con ?debug=1 que TANTO
// MyMemory COMO el endpoint gratuito de Google Translate devuelven HTTP 429 (demasiadas
// peticiones) cuando se llaman desde un Worker de Cloudflare - ambos servicios ven que la
// petición viene de una dirección de Cloudflare (compartida entre miles de sitios) y la tratan
// como tráfico automatizado/robot, aunque la misma consulta funcione perfecto desde un
// navegador normal. Como Workers AI corre DENTRO de la propia red de Cloudflare, no depende de
// pedirle nada a un tercero que nos pueda bloquear.
//
// Para que esto funcione hace falta un paso de configuración (una sola vez, no es código):
// en el Worker, en la pestaña "Settings" -> "Bindings" (o "Variables y bindings") -> "Add" ->
// elegir "Workers AI" -> el nombre del binding debe ser exactamente "AI" (en mayúsculas, así
// como está escrito en env.AI aquí abajo) -> Guardar/Deploy. Sin ese binding, env.AI no existe
// y esta función cae directo al "catch" (se ve en el debug como una excepción).
//
// El parámetro `debug` es opcional (solo se usa con ?debug=1 en la URL, ver más abajo) - es
// un objeto donde se anota qué pasó de verdad en la llamada, para diagnosticar sin adivinar.
async function traduceTitulo(texto, env, debug) {
  try {
    const result = await env.AI.run('@cf/meta/m2m100-1.2b', {
      text: texto,
      source_lang: 'english',
      target_lang: 'spanish',
    });
    if (debug) debug.respuestaCruda = result;
    const traducido = result && result.translated_text;
    if (!traducido || !traducido.trim()) {
      if (debug) debug.motivo = 'Workers AI respondió sin texto traducido usable';
      return texto;
    }
    return decodeEntities(traducido.trim());
  } catch (err) {
    if (debug) debug.motivo = 'Excepción al llamar a Workers AI (revisa que el binding "AI" esté agregado en Settings -> Bindings): ' + String(err);
    return texto;
  }
}

// Resumen "por qué importa" + etiqueta de sentimiento (alcista/bajista/neutral), en UNA sola
// llamada a un modelo de texto (Llama 3.1 8b) en vez de dos llamadas separadas - cada llamada
// a Workers AI cuesta "neuronas" del cupo gratis diario de la cuenta de Cloudflare de Juan, así
// que combinar ambas cosas en un solo pedido ahorra la mitad de ese costo para esta función.
// Se le pide al modelo que responda en un formato fijo de dos líneas (no JSON) porque es más
// fácil de leer con una expresión regular sin que un modelo de lenguaje "invente" un JSON mal
// formado y rompa el parseo.
async function analizaTitulo(tituloOriginalIngles, descripcionOriginalIngles, env, debug) {
  const vacio = { resumen: null, resumenLargo: null, sentimiento: null, importancia: null };
  try {
    // la bajada/entradilla real de la noticia (cuando el feed la trae) se le pasa aparte del
    // título, como contexto - sin esto el modelo solo tenía el título para trabajar y el
    // "resumen" terminaba siendo casi el mismo título parafraseado, sin aportar nada nuevo
    const contexto = descripcionOriginalIngles ? '\nBajada de la noticia (más contexto, en inglés): "' + descripcionOriginalIngles + '"\n' : '';
    // DETALLE (19-nov-2026, para la "vista detallada" que pidió Juan) e IMPORTANCIA (20-nov-2026,
    // para las alertas de Telegram de noticias clave que pidió Juan) van en la MISMA llamada que
    // SENTIMIENTO/RESUMEN - no son peticiones nuevas a Workers AI, solo más líneas en el mismo
    // formato de respuesta, para no duplicar el gasto del cupo gratis diario.
    // Los 12 temas de IMPORTANCIA son EXACTAMENTE los que Juan eligió uno por uno (de una lista
    // más amplia que se le mostró) para las alertas de Telegram - no inventar ni agregar otros
    // sin que él los pida explícitamente.
    const prompt = 'Eres un analista que explica noticias de cripto y economía a principiantes, en español.\n' +
      'Para la siguiente noticia (viene en inglés), responde EXACTAMENTE en este formato, sin nada antes ni después:\n' +
      'SENTIMIENTO: alcista, bajista o neutral\n' +
      'RESUMEN: una frase corta en español (máximo 20 palabras) que agregue contexto o explique por qué le podría importar a alguien que invierte en cripto - NUNCA repitas ni parafrasees el título, di algo que el título no dice (el motivo, el dato detrás, la consecuencia)\n' +
      'DETALLE: un párrafo más largo en español (entre 50 y 90 palabras, 3-4 frases) que explique la noticia con más contexto que RESUMEN - de qué se trata, por qué pasó y qué podría significar para alguien que invierte en cripto o sigue la economía. Igual que en RESUMEN, no repitas el título tal cual.\n' +
      'IMPORTANCIA: alta o baja - responde "alta" SOLO si la noticia trata sobre uno de estos temas:\n' +
      '(1) aprobación/rechazo de un ETF cripto o un flujo grande de dinero hacia/desde un ETF\n' +
      '(2) una medida o decisión regulatoria de la SEC u otro gobierno\n' +
      '(3) una decisión de la Reserva Federal (Fed) u otro banco central que afecte al mercado cripto\n' +
      '(4) un hackeo o exploit grande (robo de fondos)\n' +
      '(5) la quiebra o un fraude grande de una empresa, exchange o fondo cripto\n' +
      '(6) un movimiento de precio muy fuerte (más de ~5% en el día) de una cripto grande como BTC o ETH\n' +
      '(7) una empresa grande comprando o agregando cripto a su balance (adopción institucional)\n' +
      '(8) un país adoptando cripto oficialmente (moneda de curso legal, reserva estatal, etc.)\n' +
      '(9) una actualización o desarrollo grande de una red importante (upgrade mayor, hard fork grande)\n' +
      '(10) una empresa grande NO cripto (ej. Visa, PayPal, un banco) lanzando un producto cripto\n' +
      '(11) una "ballena" moviendo una cantidad enorme de fondos\n' +
      '(12) una figura política importante (ej. un presidente) haciendo una declaración o medida sobre cripto\n' +
      'Para cualquier otro tema (opiniones, análisis técnico, actualizaciones menores, partnerships chicos, noticias de proyectos pequeños) responde "baja".\n\n' +
      'Título: "' + tituloOriginalIngles + '"' + contexto;
    const result = await env.AI.run('@cf/meta/llama-3.1-8b-instruct-fast', {
      messages: [{ role: 'user', content: prompt }],
      max_tokens: 300,
    });
    if (debug) debug.respuestaCrudaAnalisis = result;
    const texto = (result && result.response) || '';
    const sentMatch = texto.match(/SENTIMIENTO:\s*(alcista|bajista|neutral)/i);
    const resMatch = texto.match(/RESUMEN:\s*(.+)/i);
    // DETALLE puede traer varias frases (con saltos de línea) - se corta en el siguiente
    // encabezado en mayúsculas si el modelo agrega algo más después, o al final del texto
    const detMatch = texto.match(/DETALLE:\s*([\s\S]+?)(?:\n[A-ZÁÉÍÓÚÑ]+:|$)/i);
    const impMatch = texto.match(/IMPORTANCIA:\s*(alta|baja)/i);
    return {
      sentimiento: sentMatch ? sentMatch[1].toLowerCase() : null,
      resumen: resMatch ? decodeEntities(resMatch[1].split('\n')[0].trim()) : null,
      resumenLargo: detMatch ? decodeEntities(detMatch[1].trim()) : null,
      importancia: impMatch ? impMatch[1].toLowerCase() : null,
    };
  } catch (err) {
    if (debug) debug.motivoAnalisis = 'Excepción al pedir resumen/sentimiento: ' + String(err);
    return vacio;
  }
}

// Modera un comentario de reseña (platform_reviews) con la misma IA - detecta insultos, odio,
// spam o publicidad de otro sitio. Una crítica negativa normal ("este sitio es lento", "no me
// gustó tal herramienta") NO debe marcarse como inapropiada, solo contenido realmente tóxico o
// spam. Se usa para decidir si una reseña nueva se guarda visible de una o queda oculta
// (hidden=true) pendiente de que Juan la revise a mano desde el panel de administración que ya
// existe - nunca para bloquear el envío por completo, así un falso positivo no le quita a nadie
// la reseña que escribió, solo la deja pendiente de revisión.
async function moderaTexto(texto, env, debug) {
  try {
    const prompt = 'Eres un moderador de contenido para reseñas de un sitio de herramientas cripto, en español.\n' +
      'Responde con una sola palabra, "SI" o "NO" (sin comillas, sin nada más):\n' +
      'Responde "SI" solo si el texto tiene insultos, lenguaje de odio, spam o publicidad de otro sitio/servicio.\n' +
      'Responde "NO" si es una reseña normal, aunque sea una crítica negativa (las críticas negativas normales están permitidas).\n\n' +
      'Texto: "' + texto + '"';
    const result = await env.AI.run('@cf/meta/llama-3.1-8b-instruct-fast', {
      messages: [{ role: 'user', content: prompt }],
      max_tokens: 5,
    });
    if (debug) debug.respuestaCrudaModeracion = result;
    const respuesta = ((result && result.response) || '').trim().toUpperCase();
    return { flagged: respuesta.startsWith('SI'), motivo: null };
  } catch (err) {
    // si la IA falla, mejor dejar pasar la reseña (visible) que bloquear a alguien por un
    // problema técnico que no tiene nada que ver con lo que escribió
    return { flagged: false, motivo: 'Excepción al moderar: ' + String(err) };
  }
}

export default {
  async fetch(request, env, ctx) {
    const corsHeaders = {
      'Access-Control-Allow-Origin': '*',
      'Access-Control-Allow-Methods': 'GET, POST, OPTIONS',
      'Access-Control-Allow-Headers': 'Content-Type',
    };

    if (request.method === 'OPTIONS') {
      return new Response(null, { headers: corsHeaders });
    }

    const url = new URL(request.url);

    // ?action=moderate (POST, cuerpo {"text":"..."}) - moderación de reseñas de la plataforma
    // (platform_reviews), ver moderaTexto() más arriba. Va antes de lo de noticias porque no
    // usa "category" ni el caché de RSS - cada reseña es única, no tiene sentido cachearla.
    if (request.method === 'POST' && url.searchParams.get('action') === 'moderate') {
      let payload;
      try {
        payload = await request.json();
      } catch (err) {
        return new Response(JSON.stringify({ error: 'cuerpo JSON inválido' }), {
          status: 400,
          headers: { 'Content-Type': 'application/json', ...corsHeaders },
        });
      }
      const texto = (payload && typeof payload.text === 'string') ? payload.text : '';
      if (!texto.trim()) {
        return new Response(JSON.stringify({ error: 'falta "text" (string) en el cuerpo' }), {
          status: 400,
          headers: { 'Content-Type': 'application/json', ...corsHeaders },
        });
      }
      const resultado = await moderaTexto(texto, env);
      return new Response(JSON.stringify(resultado), {
        headers: { 'Content-Type': 'application/json', ...corsHeaders },
      });
    }

    if (request.method === 'GET' && url.searchParams.has('moneda')) return noticiasDeMoneda(request, url, env, ctx);

    const category = url.searchParams.get('category') || '';
    const feeds = FEEDS[category];

    if (!feeds) {
      return new Response(JSON.stringify({ error: 'parámetro "category" faltante o inválido (usa "crypto" o "macro")' }), {
        status: 400,
        headers: { 'Content-Type': 'application/json', ...corsHeaders },
      });
    }

    const cache = caches.default;
    const cacheKey = new Request(url.toString(), request);
    const cached = await cache.match(cacheKey);
    if (cached) return cached;

    const results = await Promise.all(feeds.map(fetchFeed));
    let items = results.flat();
    items.sort((a, b) => (b.publishedAt || 0) - (a.publishedAt || 0));
    items = items.slice(0, MAX_ITEMS);

    // ?debug=1 (temporal, para diagnosticar la traducción si algún día vuelve a fallar) -
    // anota en el primer titular qué pasó de verdad con la llamada a Workers AI, sin tener
    // que adivinar. Quitar esto en algún momento, no debe quedar permanente.
    const debugWanted = url.searchParams.get('debug') === '1';
    const debugInfo = debugWanted ? {} : null;

    // traducir Y analizar (resumen + sentimiento) solo los que de verdad se van a mostrar (ya
    // recortado a MAX_ITEMS) - antes del slice() desperdiciaría llamadas en titulares que ni
    // siquiera se usan. Las dos llamadas de IA por titular corren en paralelo (Promise.all),
    // no una detrás de otra, para no duplicar el tiempo de espera.
    items = await Promise.all(items.map(async (it, idx) => {
      const dbg = (debugWanted && idx === 0) ? debugInfo : null;
      const [titulo, analisis] = await Promise.all([
        traduceTitulo(it.title, env, dbg),
        analizaTitulo(it.title, it.description, env, dbg),
      ]);
      // description solo era insumo para analizaTitulo (el "resumen" que sí se manda ya la
      // reemplaza) - no hace falta mandarla también cruda al sitio
      const { description, ...rest } = it;
      return { ...rest, title: titulo, resumen: analisis.resumen, resumenLargo: analisis.resumenLargo, sentimiento: analisis.sentimiento, importancia: analisis.importancia };
    }));

    const body = JSON.stringify({ items, checkedAt: Date.now(), ...(debugWanted ? { debug: debugInfo } : {}) });
    const response = new Response(body, {
      headers: {
        'Content-Type': 'application/json',
        'Cache-Control': `public, max-age=${CACHE_SECONDS}`,
        ...corsHeaders,
      },
    });
    await cache.put(cacheKey, response.clone());
    return response;
  },
};
