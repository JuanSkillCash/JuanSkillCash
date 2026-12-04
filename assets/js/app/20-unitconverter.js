// Modulo "unitconverter" de lo que antes era assets/js/app.js (lineas 6520-6657), partido en dic-2026
// para que cada pagina cargue solo lo que usa. Se carga con <script src> en orden (ver
// index.html): todos comparten el mismo ambito global, igual que cuando eran un solo archivo.
/* ========= CONVERSOR DE UNIDADES ========= */
const unitConverterModal = document.getElementById('unitConverterModal');
const unitConverterPanel = unitConverterModal.querySelector('.modal-panel');
const openUnitConverterCard = document.getElementById('openUnitConverterCard');
const sbUnitConverterItem = document.querySelector('.sb-item[data-tool="unitconverter"]');
const closeUnitConverter = document.getElementById('closeUnitConverter');

function openUnitConverterModal(){
  openModalGeneric(unitConverterModal, unitConverterPanel, closeUnitConverter);
  refreshUnitConverterPrices();
}
function closeUnitConverterModal(){ closeModalGeneric(unitConverterModal); }
openUnitConverterCard.addEventListener('click', openUnitConverterModal);
sbUnitConverterItem.addEventListener('click', openUnitConverterModal);
closeUnitConverter.addEventListener('click', closeUnitConverterModal);
unitConverterModal.addEventListener('click', (e) => { if(e.target === unitConverterModal) closeUnitConverterModal(); });

/* ---- pestañas BTC / ETH ---- */
document.querySelectorAll('#unitConverterTabs .cat-tab').forEach(tab => {
  tab.addEventListener('click', () => {
    document.querySelectorAll('#unitConverterTabs .cat-tab').forEach(t => t.classList.remove('active'));
    tab.classList.add('active');
    const isBtc = tab.dataset.unitcoin === 'btc';
    document.getElementById('unitConverterBtcPanel').style.display = isBtc ? 'block' : 'none';
    document.getElementById('unitConverterEthPanel').style.display = isBtc ? 'none' : 'block';
  });
});

/* ---- precios en vivo (para el equivalente en USD) ---- */
let unitConverterBtcPrice = null;
let unitConverterEthPrice = null;

async function refreshUnitConverterPrices(){
  const [btc, eth] = await Promise.all([
    fetchCryptoPriceUSD('bitcoin', 'BTC'),
    fetchCryptoPriceUSD('ethereum', 'ETH'),
  ]);
  unitConverterBtcPrice = btc;
  unitConverterEthPrice = eth;
  updateUnitConverterUsd();
}

function updateUnitConverterUsd(){
  const btcAmount = parseUnitNumber(document.getElementById('uBtc').value);
  const ethAmount = parseUnitNumber(document.getElementById('uEth').value);
  const btcUsdEl = document.getElementById('uBtcUsd');
  const ethUsdEl = document.getElementById('uEthUsd');

  if(typeof unitConverterBtcPrice === 'number' && !isNaN(btcAmount)){
    btcUsdEl.textContent = '≈ ' + numES(btcAmount * unitConverterBtcPrice, 2) + ' USD (precio en vivo)';
  } else {
    btcUsdEl.textContent = 'No se pudo obtener el precio en vivo';
  }
  if(typeof unitConverterEthPrice === 'number' && !isNaN(ethAmount)){
    ethUsdEl.textContent = '≈ ' + numES(ethAmount * unitConverterEthPrice, 2) + ' USD (precio en vivo)';
  } else {
    ethUsdEl.textContent = 'No se pudo obtener el precio en vivo';
  }
}

/* ---- lógica de conversión enlazada ---- */
function parseUnitNumber(str){
  const cleaned = String(str).replace(/,/g, '').trim();
  const n = parseFloat(cleaned);
  return isNaN(n) ? 0 : n;
}
function formatUnitNumber(n){
  if(!isFinite(n)) return '0';
  // hasta 8 decimales, sin ceros de más, sin notación científica para los rangos que usamos aquí
  return n.toLocaleString('en-US', { maximumFractionDigits: 8, useGrouping: false });
}
function formatIntegerUnit(n){
  // sats y wei son unidades indivisibles: nunca hay fracciones, y esto evita el
  // ruido de coma flotante de JS (ej. 29999999999.999996 en vez de 30000000000)
  if(!isFinite(n)) return '0';
  return Math.round(n).toLocaleString('en-US', { useGrouping: false });
}

const uBtc = document.getElementById('uBtc');
const uMbtc = document.getElementById('uMbtc');
const uSats = document.getElementById('uSats');
const BTC_TO_MBTC = 1000;
const BTC_TO_SATS = 100000000;

function syncFromBtc(){
  const btc = parseUnitNumber(uBtc.value);
  uMbtc.value = formatUnitNumber(btc * BTC_TO_MBTC);
  uSats.value = formatIntegerUnit(btc * BTC_TO_SATS);
  updateUnitConverterUsd();
}
function syncFromMbtc(){
  const mbtc = parseUnitNumber(uMbtc.value);
  const btc = mbtc / BTC_TO_MBTC;
  uBtc.value = formatUnitNumber(btc);
  uSats.value = formatIntegerUnit(btc * BTC_TO_SATS);
  updateUnitConverterUsd();
}
function syncFromSats(){
  const sats = parseUnitNumber(uSats.value);
  const btc = sats / BTC_TO_SATS;
  uBtc.value = formatUnitNumber(btc);
  uMbtc.value = formatUnitNumber(btc * BTC_TO_MBTC);
  updateUnitConverterUsd();
}
uBtc.addEventListener('input', syncFromBtc);
uMbtc.addEventListener('input', syncFromMbtc);
uSats.addEventListener('input', syncFromSats);

const uEth = document.getElementById('uEth');
const uGwei = document.getElementById('uGwei');
const uWei = document.getElementById('uWei');
const ETH_TO_GWEI = 1000000000;
const ETH_TO_WEI = 1000000000000000000;

function syncFromEth(){
  const eth = parseUnitNumber(uEth.value);
  uGwei.value = formatIntegerUnit(eth * ETH_TO_GWEI);
  uWei.value = formatIntegerUnit(eth * ETH_TO_WEI);
  updateUnitConverterUsd();
}
function syncFromGwei(){
  const gwei = parseUnitNumber(uGwei.value);
  const eth = gwei / ETH_TO_GWEI;
  uEth.value = formatUnitNumber(eth);
  uWei.value = formatIntegerUnit(eth * ETH_TO_WEI);
  updateUnitConverterUsd();
}
function syncFromWei(){
  const wei = parseUnitNumber(uWei.value);
  const eth = wei / ETH_TO_WEI;
  uEth.value = formatUnitNumber(eth);
  uGwei.value = formatIntegerUnit(eth * ETH_TO_GWEI);
  updateUnitConverterUsd();
}
uEth.addEventListener('input', syncFromEth);
uGwei.addEventListener('input', syncFromGwei);
uWei.addEventListener('input', syncFromWei);

