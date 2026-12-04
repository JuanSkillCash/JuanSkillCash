// Modulo "core-03-precios" (partido de core-03-precios en dic-2026). Se carga con <script src> en orden (ver index.html): todos
// comparten el mismo ambito global, igual que cuando eran un solo archivo (assets/js/app.js).
/* ---- proxy de API keys: CoinGecko/Twelve Data/CryptoCompare se llaman a traves de un
   Cloudflare Worker (skillcash-api-proxy) que guarda las claves del lado del servidor -
   el navegador nunca las ve. El worker solo reescribe el host, el path y los parametros
   de busqueda quedan igual, por eso aqui solo se cambia el origen de la URL. ---- */
const API_PROXY = 'https://skillcash-api-proxy.juanchodigital86.workers.dev';
function cgUrl(url){
  return url.replace('https://api.coingecko.com', API_PROXY + '/coingecko');
}
function tdUrl(url){
  return url.replace('https://api.twelvedata.com', API_PROXY + '/twelvedata');
}
function ccUrl(url){
  return url.replace('https://min-api.cryptocompare.com', API_PROXY + '/cryptocompare');
}
/* ---- precio en USD de un solo activo cripto, con CoinGecko como fuente principal y
   CryptoCompare como respaldo automático si CoinGecko falla o no responde el precio ---- */
async function fetchCryptoPriceUSD(coingeckoId, symbol){
  try{
    const res = await fetch(cgUrl('https://api.coingecko.com/api/v3/simple/price?ids=' + encodeURIComponent(coingeckoId) + '&vs_currencies=usd'));
    const data = await res.json();
    const price = data[coingeckoId] && data[coingeckoId].usd;
    if(typeof price === 'number') return price;
  } catch(err){ /* sigue al respaldo */ }
  if(!symbol) return null;
  try{
    const res = await fetch(ccUrl('https://min-api.cryptocompare.com/data/price?fsym=' + encodeURIComponent(symbol.toUpperCase()) + '&tsyms=USD'));
    const data = await res.json();
    if(typeof data.USD === 'number') return data.USD;
  } catch(err){ /* sin respaldo disponible */ }
  return null;
}

/* ---- catálogo curado: índices y materias primas (vía ETF, mostrados con su nombre real) ---- */
const CURATED_INDICES = [
  { id: 'idx_spx', name: 'S&P 500', symbol: 'SPX', proxy: 'SPY', scale: 10.0, emoji: '📈' },
  { id: 'idx_dji', name: 'Dow Jones', symbol: 'DJI', proxy: 'DIA', scale: 100.0, emoji: '📊' },
  { id: 'idx_ndx', name: 'Nasdaq 100', symbol: 'NDX', proxy: 'QQQ', scale: 40.0, emoji: '💻' },
  { id: 'idx_rut', name: 'Russell 2000', symbol: 'RUT', proxy: 'IWM', scale: 10.0, emoji: '🏢' }
];
const CURATED_COMMODITIES = [
  { id: 'com_xau', name: 'Oro (XAU/USD)', symbol: 'XAU/USD', proxy: 'GLD', scale: 10.95, emoji: '🥇' },
  { id: 'com_xag', name: 'Plata (XAG/USD)', symbol: 'XAG/USD', proxy: 'SLV', scale: 1.09, emoji: '🥈' },
  { id: 'com_wti', name: 'Petróleo WTI', symbol: 'WTI/USD', proxy: 'USO', scale: 0.60, emoji: '🛢️' },
  { id: 'com_brent', name: 'Petróleo Brent', symbol: 'BRENT/USD', proxy: 'BNO', scale: 1.66, emoji: '🛢️' }
];
