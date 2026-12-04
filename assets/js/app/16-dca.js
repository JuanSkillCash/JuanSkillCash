// Modulo "dca" de lo que antes era assets/js/app.js (lineas 5537-5826), partido en dic-2026
// para que cada pagina cargue solo lo que usa. Se carga con <script src> en orden (ver
// index.html): todos comparten el mismo ambito global, igual que cuando eran un solo archivo.
/* ========= CALCULADORA DE DCA ========= */
const dcaModal = document.getElementById('dcaModal');
const dcaPanel = dcaModal.querySelector('.modal-panel');
const openDcaCard = document.getElementById('openDcaCard');
const sbDcaItem = document.querySelector('.sb-item[data-tool="dca"]');
const closeDca = document.getElementById('closeDca');

function openDcaModal(){
  openModalGeneric(dcaModal, dcaPanel, closeDca);
  setDcaMode('buy'); // siempre abre en Compra
  initDcaDates();
  updateDcaCountPreview();
}
function closeDcaModal(){ closeModalGeneric(dcaModal); }
openDcaCard.addEventListener('click', openDcaModal);
sbDcaItem.addEventListener('click', openDcaModal);
closeDca.addEventListener('click', closeDcaModal);
dcaModal.addEventListener('click', (e) => { if(e.target === dcaModal) closeDcaModal(); });

/* ---- búsqueda de activo (mismo patrón que Rentabilidad) ---- */
const dcaAssetInput = document.getElementById('dcaAssetSearch');
const dcaAssetDropdown = document.getElementById('dcaAssetDropdown');
let dcaSearchAbort = null;
let dcaSearchDebounce = null;
let dcaSelectedAsset = { id: 'bitcoin', name: 'Bitcoin', symbol: 'btc', thumb: '', price: 65000 };

dcaAssetInput.addEventListener('input', () => {
  const q = dcaAssetInput.value.trim();
  clearTimeout(dcaSearchDebounce);
  if(q.length < 2){ dcaAssetDropdown.classList.remove('show'); dcaAssetDropdown.innerHTML = ''; return; }
  dcaSearchDebounce = setTimeout(() => runDcaAssetSearch(q), 320);
});

async function runDcaAssetSearch(query){
  if(dcaSearchAbort) dcaSearchAbort.abort();
  dcaSearchAbort = new AbortController();
  dcaAssetDropdown.innerHTML = '<div class="asset-loading">Buscando…</div>';
  dcaAssetDropdown.classList.add('show');
  try{
    const res = await fetch(cgUrl('https://api.coingecko.com/api/v3/search?query=' + encodeURIComponent(query)), { signal: dcaSearchAbort.signal });
    const data = await res.json();
    const coins = (data.coins || []).slice(0, 8);
    if(coins.length === 0){
      dcaAssetDropdown.innerHTML = '<div class="asset-empty">No se encontraron resultados</div>';
      return;
    }
    dcaAssetDropdown.innerHTML = '';
    coins.forEach(c => {
      const opt = document.createElement('div');
      opt.className = 'asset-option';
      const img = document.createElement('img');
      img.src = c.thumb; img.alt = '';
      const name = document.createElement('span');
      name.className = 'asset-option-name'; name.textContent = c.name;
      const sym = document.createElement('span');
      sym.className = 'asset-option-sym'; sym.textContent = c.symbol;
      opt.append(img, name, sym);
      opt.addEventListener('click', () => selectDcaAsset(c));
      dcaAssetDropdown.appendChild(opt);
    });
  } catch(err){
    if(err.name === 'AbortError') return;
    dcaAssetDropdown.innerHTML = '<div class="asset-empty">No se pudo conectar. Intenta de nuevo.</div>';
  }
}

document.addEventListener('click', (e) => {
  if(!dcaAssetInput.contains(e.target) && !dcaAssetDropdown.contains(e.target)){
    dcaAssetDropdown.classList.remove('show');
  }
});

async function selectDcaAsset(coin){
  dcaAssetDropdown.classList.remove('show');
  dcaAssetInput.value = '';
  document.getElementById('dcaSelectedAsset').style.display = 'flex';
  document.getElementById('dcaAssetImg').src = coin.thumb;
  document.getElementById('dcaAssetName').textContent = coin.name + ' (' + coin.symbol.toUpperCase() + ')';
  document.getElementById('dcaAssetPrice').textContent = 'Cargando precio…';
  dcaPriceSeries = null; // cambiamos de activo: hay que volver a pedir el histórico
  try{
    const price = await fetchCryptoPriceUSD(coin.id, coin.symbol);
    dcaSelectedAsset = { id: coin.id, name: coin.name, symbol: coin.symbol, thumb: coin.thumb, price: (typeof price === 'number' ? price : 100) };
    document.getElementById('dcaAssetPrice').textContent = formatPrice(dcaSelectedAsset.price) + ' USD ahora mismo';
  } catch(err){
    dcaSelectedAsset = { id: coin.id, name: coin.name, symbol: coin.symbol, thumb: coin.thumb, price: 100 };
    document.getElementById('dcaAssetPrice').textContent = 'No se pudo obtener el precio — usando $100 de referencia';
  }
}

/* ---- frecuencia ---- */
let dcaFreq = 'semanal';
const DCA_FREQ_LABEL = { semanal: 'semana', quincenal: 'quincena', mensual: 'mes' };
const DCA_FREQ_DAYS = { semanal: 7, quincenal: 14, mensual: 30 };
document.querySelectorAll('#dcaModal .mode-btn[data-dcafreq]').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('#dcaModal .mode-btn[data-dcafreq]').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    dcaFreq = btn.dataset.dcafreq;
    updateDcaCountPreview();
    // si ya tenemos precios históricos cargados para este rango, recalculamos al instante
    // sin volver a pedirlos — por eso cambiar de frecuencia ya NO cambia los datos por sorpresa
    if(dcaPriceSeries) renderDcaFromCache();
  });
});

/* ---- fechas ---- */
const dcaStartInput = document.getElementById('dcaStartDate');
const dcaEndInput = document.getElementById('dcaEndDate');

function isoDate(d){ return d.toISOString().slice(0, 10); }

function initDcaDates(){
  if(dcaStartInput.value && dcaEndInput.value) return; // no pisar fechas que el usuario ya eligió
  const today = new Date();
  const yesterday = new Date(today); yesterday.setDate(yesterday.getDate() - 1);
  const oneYearAgo = new Date(today); oneYearAgo.setFullYear(oneYearAgo.getFullYear() - 1);
  dcaEndInput.value = isoDate(yesterday);
  dcaEndInput.max = isoDate(yesterday);
  dcaStartInput.value = isoDate(oneYearAgo);
  dcaStartInput.max = isoDate(yesterday);
}

function getDcaPurchaseDates(){
  const start = new Date(dcaStartInput.value + 'T00:00:00Z');
  const end = new Date(dcaEndInput.value + 'T00:00:00Z');
  if(isNaN(start) || isNaN(end) || end <= start) return [];
  const stepDays = DCA_FREQ_DAYS[dcaFreq];
  const dates = [];
  let cursor = new Date(start);
  while(cursor <= end && dates.length < 60){
    dates.push(new Date(cursor));
    cursor = new Date(cursor.getTime() + stepDays * 86400000);
  }
  return dates;
}

function updateDcaCountPreview(){
  const dates = getDcaPurchaseDates();
  document.getElementById('dcaCountPreview').textContent = dates.length > 0 ? String(dates.length) : '—';
}
[dcaStartInput, dcaEndInput].forEach(inp => inp.addEventListener('change', () => {
  updateDcaCountPreview();
  dcaPriceSeries = null; // el rango cambió: la próxima vez hay que volver a pedir precios reales
}));

/* ---- inputs y stepper ---- */
const dcaAmountInput = document.getElementById('dcaAmount');
dcaAmountInput.addEventListener('input', () => { if(dcaPriceSeries) renderDcaFromCache(); });

document.querySelectorAll('#dcaModal .step-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    const targetId = btn.dataset.target;
    const dir = parseFloat(btn.dataset.dir);
    const input = document.getElementById(targetId);
    const current = parseFloat(input.value) || 0;
    const step = current >= 500 ? 50 : 5;
    let next = Math.max(step, current + dir * step);
    input.value = next;
    if(dcaPriceSeries) renderDcaFromCache();
  });
});

document.getElementById('dcaSimulateBtn').addEventListener('click', runDcaSimulation);

/* ---- datos históricos reales (CoinGecko market_chart/range) ---- */
let dcaPriceSeries = null; // [[timestamp_ms, price], ...] cacheado para el rango de fechas actual

function findClosestPrice(series, targetMs){
  let closest = series[0];
  let bestDiff = Math.abs(series[0][0] - targetMs);
  for(let i = 1; i < series.length; i++){
    const diff = Math.abs(series[i][0] - targetMs);
    if(diff < bestDiff){ bestDiff = diff; closest = series[i]; }
  }
  return closest[1];
}

async function runDcaSimulation(){
  const amount = parseFloat(dcaAmountInput.value);
  const validAmount = validateField(dcaAmountInput, 'f-dca-amount', amount > 0);
  const validStart = validateField(dcaStartInput, 'f-dca-start', !!dcaStartInput.value);
  const dates = getDcaPurchaseDates();
  const validEnd = validateField(dcaEndInput, 'f-dca-end', dates.length >= 2);
  if(!validAmount || !validStart || !validEnd) return;

  const btn = document.getElementById('dcaSimulateBtn');
  const loadingMsg = document.getElementById('dcaLoadingMsg');
  const errorMsg = document.getElementById('dcaErrorMsg');
  btn.disabled = true;
  loadingMsg.style.display = 'block';
  errorMsg.style.display = 'none';

  try{
    const fromSec = Math.floor(new Date(dcaStartInput.value + 'T00:00:00Z').getTime() / 1000);
    const toSec = Math.floor(new Date(dcaEndInput.value + 'T00:00:00Z').getTime() / 1000) + 86400;
    const assetId = dcaSelectedAsset.id;
    const res = await fetch(cgUrl('https://api.coingecko.com/api/v3/coins/' + encodeURIComponent(assetId) + '/market_chart/range?vs_currency=usd&from=' + fromSec + '&to=' + toSec));
    if(!res.ok) throw new Error('HTTP ' + res.status);
    const data = await res.json();
    if(!data.prices || data.prices.length === 0) throw new Error('sin datos');
    dcaPriceSeries = data.prices;
    renderDcaFromCache();
  } catch(err){
    dcaPriceSeries = null;
    errorMsg.textContent = '⚠️ No se pudo obtener el histórico de precios para ese rango de fechas. Prueba con un rango más reciente o un activo distinto.';
    errorMsg.style.display = 'block';
  } finally {
    btn.disabled = false;
    loadingMsg.style.display = 'none';
  }
}

function formatDcaDateEs(dateObj){
  try{ return dateObj.toLocaleDateString('es-ES', { day: 'numeric', month: 'short', year: 'numeric' }); }
  catch(err){ return ''; }
}

function renderDcaFromCache(){
  if(!dcaPriceSeries) return;
  const amount = parseFloat(dcaAmountInput.value);
  if(!(amount > 0)) return;
  const dates = getDcaPurchaseDates();
  if(dates.length < 2) return;

  const path = dates.map(d => findClosestPrice(dcaPriceSeries, d.getTime()));

  let totalInvested = 0, totalUnits = 0;
  path.forEach(p => { totalInvested += amount; totalUnits += amount / p; });

  const avgPrice = totalInvested / totalUnits;
  const finalPrice = path[path.length - 1];
  const finalValue = totalUnits * finalPrice;
  const pnl = finalValue - totalInvested;
  const pnlPct = (pnl / totalInvested) * 100;

  const lumpBestUnits = totalInvested / path[0];
  const lumpBestValue = lumpBestUnits * finalPrice;
  const worstPrice = Math.max(...path);
  const lumpWorstUnits = totalInvested / worstPrice;
  const lumpWorstValue = lumpWorstUnits * finalPrice;

  // ---- render trayectoria ----
  const pathEl = document.getElementById('dcaPath');
  pathEl.innerHTML = '';
  const maxP = Math.max(...path), minP = Math.min(...path);
  const range = Math.max(maxP - minP, maxP * 0.0001);
  path.forEach((p, i) => {
    const bar = document.createElement('div');
    bar.className = 'dca-bar';
    const h = 18 + ((p - minP) / range) * 82;
    bar.style.height = h + '%';
    bar.title = 'Compra ' + (i + 1) + ' (' + isoDate(dates[i]) + '): ' + formatPrice(p) + ' USD';
    if(p === maxP) bar.classList.add('peak');
    if(p === minP) bar.classList.add('dip');
    pathEl.appendChild(bar);
  });

  // ---- render métricas ----
  document.getElementById('outDcaInvested').textContent = totalInvested.toLocaleString('es-ES', {minimumFractionDigits:2, maximumFractionDigits:2}) + ' USD';
  document.getElementById('outDcaUnits').textContent = totalUnits.toLocaleString('es-ES', {minimumFractionDigits:2, maximumFractionDigits:6}) + ' ' + (dcaSelectedAsset.symbol || '').toUpperCase();
  document.getElementById('outDcaAvgPrice').textContent = formatPrice(avgPrice) + ' USD';
  document.getElementById('outDcaFinalPriceLabel').textContent = 'Precio real de ' + (dcaSelectedAsset.symbol || '').toUpperCase() + ' el ' + formatDcaDateEs(dates[dates.length - 1]);
  document.getElementById('outDcaFinalPrice').textContent = formatPrice(finalPrice) + ' USD';
  document.getElementById('outDcaFinalValue').textContent = finalValue.toLocaleString('es-ES', {minimumFractionDigits:2, maximumFractionDigits:2}) + ' USD';

  const pnlEl = document.getElementById('outDcaPnl');
  const pnlCard = document.getElementById('dcaPnlCard');
  pnlEl.textContent = (pnl >= 0 ? '+' : '') + pnl.toLocaleString('es-ES', {minimumFractionDigits:2, maximumFractionDigits:2}) + ' USD (' + (pnlPct >= 0 ? '+' : '') + numES(pnlPct, 1) + '%)';
  pnlCard.classList.remove('tp', 'sl');
  pnlCard.classList.add(pnl >= 0 ? 'tp' : 'sl');

  document.getElementById('outDcaLumpBestLabel').textContent = 'Todo el ' + formatDcaDateEs(dates[0]) + ' (a ' + formatPrice(path[0]) + ' USD)';
  document.getElementById('outDcaLumpBest').textContent = lumpBestValue.toLocaleString('es-ES', {minimumFractionDigits:2, maximumFractionDigits:2}) + ' USD';
  document.getElementById('outDcaLumpWorstLabel').textContent = 'Todo en el punto más caro (a ' + formatPrice(worstPrice) + ' USD)';
  document.getElementById('outDcaLumpWorst').textContent = lumpWorstValue.toLocaleString('es-ES', {minimumFractionDigits:2, maximumFractionDigits:2}) + ' USD';

  const diffVsWorst = finalValue - lumpWorstValue;
  const compareLabel = document.getElementById('dcaCompareLabel');
  const compareEl = document.getElementById('outDcaCompare');
  const compareSub = document.getElementById('outDcaCompareSub');
  compareLabel.textContent = '📌 Comparado con el peor escenario posible (comprar todo justo en el precio más caro del período)';
  compareEl.textContent = (diffVsWorst >= 0 ? '+' : '') + diffVsWorst.toLocaleString('es-ES', {minimumFractionDigits:2, maximumFractionDigits:2}) + '\u00A0USD';
  compareSub.textContent = diffVsWorst >= 0
    ? 'El DCA te habría protegido de haber metido todo tu dinero justo en el peor momento de este período real. (El número de "todo desde el día 1" de arriba es solo referencia — no siempre es el mejor escenario posible, depende de cómo se movió el precio.)'
    : 'En este período real, comprar todo de una vez hubiera salido mejor incluso en el peor precio — el DCA no es magia, es manejo de riesgo.';

  return { totalInvested, totalUnits, avgPrice, finalPrice, finalValue, pnl, freqLabel: DCA_FREQ_LABEL[dcaFreq] };
}

