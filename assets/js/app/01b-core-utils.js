// Modulo "core-utils" (utilidades de formato/validacion que antes vivian dentro de la Calculadora; las usan todas las herramientas). Se carga con <script src> en orden (ver index.html): todos
// comparten el mismo ambito global, igual que cuando eran un solo archivo (assets/js/app.js).
const $ = (id) => document.getElementById(id);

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
