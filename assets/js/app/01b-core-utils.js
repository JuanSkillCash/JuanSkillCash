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
