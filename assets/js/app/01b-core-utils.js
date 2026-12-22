// Modulo "core-utils" (utilidades de formato/validacion que antes vivian dentro de la Calculadora; las usan todas las herramientas). Se carga con <script src> en orden (ver index.html): todos
// comparten el mismo ambito global, igual que cuando eran un solo archivo (assets/js/app.js).
const $ = (id) => document.getElementById(id);

/* ---- ningun pedido espera para siempre (dic-2026) ----
   fetch no tiene limite de tiempo: si un servidor acepta la conexion y no contesta, la pagina se queda "cargando".
   skcFetch corta a los 20 s (incluye la descarga) y da un error normal, que ya sabe manejar quien lo llama. */
function skcFetch(url, opts, ms){
  const ctl = new AbortController(), outer = opts && opts.signal;
  const timer = setTimeout(() => ctl.abort(), ms || 20000);
  if(outer){ if(outer.aborted) ctl.abort(); else outer.addEventListener('abort', () => ctl.abort(), { once: true }); }
  return fetch(url, Object.assign({}, opts, { signal: ctl.signal })).then(res => {
    // el reloj sigue corriendo hasta que se lee el cuerpo: una respuesta que se queda a medias tambien cuenta
    ['json', 'text', 'blob', 'arrayBuffer'].forEach(k => { const f = res[k].bind(res); res[k] = () => f().finally(() => clearTimeout(timer)); });
    if(!res.body) clearTimeout(timer);
    return res;
  }, err => { clearTimeout(timer); throw err; });
}
// logos de monedas: guardados en el navegador, y todos los que se pidan al cargar la pagina van en UN solo
// pedido. Devuelve { id: direccion de la version pequeña } (para la grande: cambiar /small/ por /large/).
const SKC_LOGOS_KEY = 'skc_ticker_icons_v3';
let skcLogosPedido = null;
function skcLogosGuardados(){ try{ return JSON.parse(localStorage.getItem(SKC_LOGOS_KEY) || '{}') || {}; } catch(e){ return {}; } }
function skcCoinLogos(ids){
  const g = skcLogosGuardados();
  if(ids.every(id => id in g)) return Promise.resolve(g);
  if(!skcLogosPedido){
    const lote = { ids: new Set() };
    lote.promesa = new Promise(r => setTimeout(r, 120)).then(() => {
      skcLogosPedido = null;
      return skcFetch(cgUrl('https://api.coingecko.com/api/v3/coins/markets?vs_currency=usd&per_page=250&ids=' + encodeURIComponent([...lote.ids].join(','))));
    }).then(r => r.json()).then(list => {
      const todo = skcLogosGuardados();
      if(!Array.isArray(list)) return todo;
      lote.ids.forEach(id => { todo[id] = todo[id] || ''; }); // el que no exista tampoco se vuelve a pedir
      list.forEach(c => { todo[c.id] = (c.image || '').replace('/large/', '/small/'); });
      try{ localStorage.setItem(SKC_LOGOS_KEY, JSON.stringify(todo)); } catch(e){}
      return todo;
    });
    skcLogosPedido = lote;
  }
  ids.forEach(id => { if(!(id in g)) skcLogosPedido.ids.add(id); });
  return skcLogosPedido.promesa;
}
/* un solo oyente para redibujar al cambiar el ANCHO de la ventana, 150 ms despues del ultimo cambio (antes eran 17 que
   redibujaban en cada paso; en celular el alto cambia solo al esconderse la barra del navegador y no hay que redibujar) */
const skcResizeFns = [];
let skcResizeTimer = null, skcResizeW = window.innerWidth;
function skcOnResize(fn){ skcResizeFns.push(fn); }
window.addEventListener('resize', () => {
  clearTimeout(skcResizeTimer);
  skcResizeTimer = setTimeout(() => {
    if(window.innerWidth === skcResizeW) return;
    skcResizeW = window.innerWidth;
    skcResizeFns.forEach(fn => { try{ fn(); } catch(err){ console.error(err); } });
  }, 150);
});

/* ---- formato numérico en español: coma decimal, punto de miles, sin ceros de más ---- */
/* ---- seguridad: escapa texto externo (nombres de moneda/acción de APIs) antes de insertarlo como HTML.
   Los nombres vienen de CoinGecko/Twelve Data — no son datos nuestros, así que nunca se insertan crudos. ---- */
function escapeHtml(str){
  if(str === null || str === undefined) return '';
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

// montos grandes en corto ($1.2B). Vivia en el modulo de indicadores: en la pagina propia de El Banco no existia
function fmtUsdBig(v){
  if(v >= 1e12) return '$' + (v / 1e12).toFixed(2) + 'T';
  if(v >= 1e9) return '$' + (v / 1e9).toFixed(2) + 'B';
  if(v >= 1e6) return '$' + (v / 1e6).toFixed(1) + 'M';
  if(v >= 1e3) return '$' + Math.round(v / 1e3) + 'K';
  return '$' + Math.round(v);
}

function numES(n, minDec, maxDec){
  if(maxDec === undefined) maxDec = minDec;
  if(!isFinite(n) || n === null) return '—';
  return n.toLocaleString('es-ES', { minimumFractionDigits: minDec, maximumFractionDigits: maxDec });
}

function formatPrice(n){
  if(!isFinite(n) || n === null) return '—';
  const abs = Math.abs(n);
  if(abs === 0) return numES(0, 2, 2);
  if(abs >= 1) return numES(n, 2, 2);
  // precios muy pequeños (monedas con muchos ceros): mostramos los decimales que hagan
  // falta para ver cifras significativas, pero sin rellenar con ceros de más
  const exp = Math.floor(Math.log10(abs));
  const maxDec = Math.min(10, Math.max(2, -exp + 3));
  return numES(n, 2, maxDec);
}

function formatUSD(n){
  const sign = n >= 0 ? '+' : '';
  return sign + numES(n, 2, 2) + ' USDT';
}

function formatPct(n){
  const sign = n >= 0 ? '+' : '';
  return sign + numES(n, 2, 2) + '%';
}

function validateField(el, wrapId, isValid){
  const wrap = $(wrapId);
  wrap.classList.toggle('invalid', !isValid);
  return isValid;
}

/* ---- exchanges de los radares de Deslistados / Nuevos Listados: viven en el core (no en
   29a-radares.js) porque la campanita de avisos (29-core-06-extras.js) usa sus nombres en TODAS
   las paginas, tambien en las que no traen los radares ---- */
const DELIST_EXCHANGES = [
  { id: 'bitunix',  label: 'Bitunix',  color: '#ff5c3d' },
  { id: 'bingx',    label: 'BingX',    color: '#2f6bff' },
  { id: 'okx',      label: 'OKX',      color: '#b9bdc7' },
  { id: 'bitget',   label: 'Bitget',   color: '#00d4b5' },
  { id: 'kucoin',   label: 'KuCoin',   color: '#2ecc71' },
  { id: 'bybit',    label: 'Bybit',    color: '#f7a600' },
  { id: 'binance',  label: 'Binance',  color: '#f0b90b' },
  { id: 'gate',     label: 'Gate',     color: '#e63946' },
  { id: 'mexc',     label: 'MEXC',     color: '#4d7cfe' },
  { id: 'kraken',   label: 'Kraken',   color: '#a970ff' },
  { id: 'lbank',    label: 'LBank',    color: '#00b4d8' },
  { id: 'pionex',   label: 'Pionex',   color: '#8338ec' },
  { id: 'coinw',    label: 'CoinW',    color: '#06d6a0' },
  { id: 'weex',     label: 'Weex',     color: '#ff6b6b' },
  { id: 'blofin',   label: 'Blofin',   color: '#9b5de5' },
];
const DELIST_EX_BY_ID = Object.fromEntries(DELIST_EXCHANGES.map(e => [e.id, e]));
const NEWLIST_EXCHANGES = [
  { id: 'bingx',    label: 'BingX',    color: '#2f6bff' },
  { id: 'okx',      label: 'OKX',      color: '#b9bdc7' },
  { id: 'bitget',   label: 'Bitget',   color: '#00d4b5' },
  { id: 'kucoin',   label: 'KuCoin',   color: '#2ecc71' },
  { id: 'binance',  label: 'Binance',  color: '#f0b90b' },
  { id: 'mexc',     label: 'MEXC',     color: '#4d7cfe' },
  { id: 'bybit',    label: 'Bybit',    color: '#f7a600' },
  { id: 'gate',     label: 'Gate',     color: '#e63946' },
  { id: 'lbank',    label: 'LBank',    color: '#00b4d8' },
  { id: 'pionex',   label: 'Pionex',   color: '#8338ec' },
  { id: 'coinw',    label: 'CoinW',    color: '#06d6a0' },
  { id: 'weex',     label: 'Weex',     color: '#ff6b6b' },
  { id: 'blofin',   label: 'Blofin',   color: '#9b5de5' },
  { id: 'bitunix',  label: 'Bitunix',  color: '#00c2a8' },
  { id: 'kraken',   label: 'Kraken',   color: '#5841d8' },
];
const NEWLIST_EX_BY_ID = Object.fromEntries(NEWLIST_EXCHANGES.map(e => [e.id, e]));
