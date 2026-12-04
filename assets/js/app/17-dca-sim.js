// Modulo "dca-sim" de lo que antes era assets/js/app.js (lineas 5827-6101), partido en dic-2026
// para que cada pagina cargue solo lo que usa. Se carga con <script src> en orden (ver
// index.html): todos comparten el mismo ambito global, igual que cuando eran un solo archivo.
/* ========= SIMULADOR DE DCA: Compra / Venta (un solo modal, un toggle) =========
   Antes eran dos herramientas separadas (Simulador de DCA de Compra y de Venta) - se
   combinaron en un solo modal (dcaModal) con un toggle arriba; la seccion de Venta quedo con
   el mismo id "dcaExitModal" que tenia su modal viejo (ya no es un overlay propio, es una
   seccion interna) para no tener que tocar los selectores "#dcaExitModal ..." de mas abajo
   que ya apuntaban ahi. */
const dcaModeBuyBtn = document.getElementById('dcaModeBuyBtn');
const dcaModeSellBtn = document.getElementById('dcaModeSellBtn');
const dcaBuySection = document.getElementById('dcaBuySection');
const dcaSellSection = document.getElementById('dcaExitModal');
const dcaSubEl = document.getElementById('dcaSubEl');
let dcaUiMode = 'buy';
function setDcaMode(mode){
  dcaUiMode = mode;
  dcaModeBuyBtn.classList.toggle('active', mode === 'buy');
  dcaModeSellBtn.classList.toggle('active', mode === 'sell');
  dcaBuySection.style.display = mode === 'buy' ? '' : 'none';
  dcaSellSection.style.display = mode === 'sell' ? '' : 'none';
  if(mode === 'buy'){
    dcaSubEl.textContent = 'Compra: simula cuánto acumularías comprando un monto fijo cada cierto tiempo, en vez de intentar acertarle al mejor momento para comprar todo de una vez.';
  } else {
    dcaSubEl.textContent = 'Venta: retira ganancias por partes, en vez de vender todo de una sola vez.';
    if(dcaExitTranches.length === 0) resetDcaExitTranches();
    renderDcaExitTranches();
    computeDcaExit();
    refreshDcaExitDefaultAsset();
  }
}
dcaModeBuyBtn.addEventListener('click', () => setDcaMode('buy'));
dcaModeSellBtn.addEventListener('click', () => setDcaMode('sell'));

/* ---- búsqueda de activo (mismo patrón que las demás calculadoras) ---- */
const dcaExitAssetInput = document.getElementById('dcaExitAssetSearch');
const dcaExitAssetDropdown = document.getElementById('dcaExitAssetDropdown');
let dcaExitSearchAbort = null;
let dcaExitSearchDebounce = null;
let dcaExitSelectedAsset = { id: 'bitcoin', name: 'Bitcoin', symbol: 'btc', thumb: '', price: 65000 };
let dcaExitTranches = [];

dcaExitAssetInput.addEventListener('input', () => {
  const q = dcaExitAssetInput.value.trim();
  clearTimeout(dcaExitSearchDebounce);
  if(q.length < 2){ dcaExitAssetDropdown.classList.remove('show'); dcaExitAssetDropdown.innerHTML = ''; return; }
  dcaExitSearchDebounce = setTimeout(() => runDcaExitAssetSearch(q), 320);
});

async function runDcaExitAssetSearch(query){
  if(dcaExitSearchAbort) dcaExitSearchAbort.abort();
  dcaExitSearchAbort = new AbortController();
  dcaExitAssetDropdown.innerHTML = '<div class="asset-loading">Buscando…</div>';
  dcaExitAssetDropdown.classList.add('show');
  try{
    const res = await fetch(cgUrl('https://api.coingecko.com/api/v3/search?query=' + encodeURIComponent(query)), { signal: dcaExitSearchAbort.signal });
    const data = await res.json();
    const coins = (data.coins || []).slice(0, 8);
    if(coins.length === 0){
      dcaExitAssetDropdown.innerHTML = '<div class="asset-empty">No se encontraron resultados</div>';
      return;
    }
    dcaExitAssetDropdown.innerHTML = '';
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
      opt.addEventListener('click', () => selectDcaExitAsset(c));
      dcaExitAssetDropdown.appendChild(opt);
    });
  } catch(err){
    if(err.name === 'AbortError') return;
    dcaExitAssetDropdown.innerHTML = '<div class="asset-empty">No se pudo conectar. Intenta de nuevo.</div>';
  }
}

document.addEventListener('click', (e) => {
  if(!dcaExitAssetInput.contains(e.target) && !dcaExitAssetDropdown.contains(e.target)){
    dcaExitAssetDropdown.classList.remove('show');
  }
});

async function selectDcaExitAsset(coin){
  dcaExitAssetDropdown.classList.remove('show');
  dcaExitAssetInput.value = '';
  document.getElementById('dcaExitAssetImg').src = coin.thumb;
  document.getElementById('dcaExitAssetName').textContent = coin.name + ' (' + coin.symbol.toUpperCase() + ')';
  document.getElementById('dcaExitAssetPrice').textContent = 'Cargando precio…';
  try{
    const price = await fetchCryptoPriceUSD(coin.id, coin.symbol);
    dcaExitSelectedAsset = { id: coin.id, name: coin.name, symbol: coin.symbol, thumb: coin.thumb, price: (typeof price === 'number' ? price : 100) };
    document.getElementById('dcaExitAssetPrice').textContent = 'Precio actual: ' + formatPrice(dcaExitSelectedAsset.price) + ' USD';
  } catch(err){
    dcaExitSelectedAsset = { id: coin.id, name: coin.name, symbol: coin.symbol, thumb: coin.thumb, price: 100 };
    document.getElementById('dcaExitAssetPrice').textContent = 'No se pudo obtener el precio — usando $100 de referencia';
  }
  resetDcaExitTranches();
  renderDcaExitTranches();
  computeDcaExit();
}

/* ---- trae logo y precio real de la moneda predefinida (Bitcoin) la primera vez que se abre el modal ---- */
async function refreshDcaExitDefaultAsset(){
  if(dcaExitSelectedAsset.thumb) return; // ya tiene datos reales, no hace falta pedir de nuevo
  try{
    const res = await fetch(cgUrl('https://api.coingecko.com/api/v3/coins/markets?vs_currency=usd&ids=' + encodeURIComponent(dcaExitSelectedAsset.id)));
    const data = await res.json();
    const entry = data && data[0];
    if(entry){
      dcaExitSelectedAsset = { ...dcaExitSelectedAsset, price: entry.current_price, thumb: entry.image };
      document.getElementById('dcaExitAssetImg').src = entry.image;
      document.getElementById('dcaExitAssetPrice').textContent = 'Precio actual: ' + formatPrice(entry.current_price) + ' USD';
      if(dcaExitTranches.length === 0) resetDcaExitTranches();
      renderDcaExitTranches();
      computeDcaExit();
    }
  } catch(err){ /* si falla, se queda con el precio de respaldo hasta que el usuario busque manualmente */ }
}

/* ---- tramos de venta ---- */
function resetDcaExitTranches(){
  const p = dcaExitSelectedAsset.price;
  dcaExitTranches = [
    { pct: 25, price: parseFloat((p * 1.10).toFixed(6)) },
    { pct: 25, price: parseFloat((p * 1.25).toFixed(6)) },
    { pct: 25, price: parseFloat((p * 1.50).toFixed(6)) },
    { pct: 25, price: parseFloat((p * 2.00).toFixed(6)) }
  ];
}

function renderDcaExitTranches(){
  const list = document.getElementById('dcaExitTranchesList');
  list.innerHTML = '';
  dcaExitTranches.forEach((tr, i) => {
    const row = document.createElement('div');
    row.className = 'dcaexit-tranche';
    row.innerHTML = `
      <div class="dcaexit-tranche-num">${i + 1}</div>
      <div class="dcaexit-tranche-fields">
        <div>
          <span class="dcaexit-tranche-label">% a vender</span>
          <input type="number" class="dcaexit-pct-input" data-idx="${i}" value="${tr.pct}" min="0" max="100" step="any">
        </div>
        <div>
          <span class="dcaexit-tranche-label">Precio objetivo (USD)</span>
          <input type="number" class="dcaexit-price-input" data-idx="${i}" value="${tr.price}" min="0" step="any">
        </div>
      </div>
      <button type="button" class="dcaexit-tranche-remove" data-idx="${i}" aria-label="Quitar tramo">✕</button>
    `;
    list.appendChild(row);
  });

  list.querySelectorAll('.dcaexit-pct-input').forEach(inp => {
    inp.addEventListener('input', () => {
      dcaExitTranches[parseInt(inp.dataset.idx)].pct = parseFloat(inp.value) || 0;
      computeDcaExit();
    });
  });
  list.querySelectorAll('.dcaexit-price-input').forEach(inp => {
    inp.addEventListener('input', () => {
      dcaExitTranches[parseInt(inp.dataset.idx)].price = parseFloat(inp.value) || 0;
      computeDcaExit();
    });
  });
  list.querySelectorAll('.dcaexit-tranche-remove').forEach(btn => {
    btn.addEventListener('click', () => {
      dcaExitTranches.splice(parseInt(btn.dataset.idx), 1);
      renderDcaExitTranches();
      computeDcaExit();
    });
  });
}

document.getElementById('dcaExitAddTrancheBtn').addEventListener('click', () => {
  if(dcaExitTranches.length >= 10) return;
  const lastPrice = dcaExitTranches.length > 0 ? dcaExitTranches[dcaExitTranches.length - 1].price : dcaExitSelectedAsset.price;
  dcaExitTranches.push({ pct: 10, price: parseFloat((lastPrice * 1.2).toFixed(6)) });
  renderDcaExitTranches();
  computeDcaExit();
});

/* ---- inputs principales ---- */
const dcaExitQtyInput = document.getElementById('dcaExitQty');
const dcaExitCostInput = document.getElementById('dcaExitCost');
[dcaExitQtyInput, dcaExitCostInput].forEach(inp => inp.addEventListener('input', computeDcaExit));

document.querySelectorAll('#dcaExitModal .step-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    const targetId = btn.dataset.target;
    const dir = parseFloat(btn.dataset.dir);
    const input = document.getElementById(targetId);
    const current = parseFloat(input.value) || 0;
    const step = targetId === 'dcaExitQty' ? (current >= 10 ? 1 : 0.1) : (current >= 1000 ? 100 : 10);
    let next = Math.max(0, current + dir * step);
    input.value = parseFloat(next.toFixed(6));
    computeDcaExit();
  });
});

function computeDcaExit(){
  const totalQty = parseFloat(dcaExitQtyInput.value);
  const costBasis = parseFloat(dcaExitCostInput.value) || 0;
  const symbol = (dcaExitSelectedAsset.symbol || 'BTC').toUpperCase();

  const validQty = validateField(dcaExitQtyInput, 'f-dcaexit-qty', totalQty > 0);
  const validCost = validateField(dcaExitCostInput, 'f-dcaexit-cost', costBasis >= 0);
  if(!validQty || !validCost) return;

  const sumPct = dcaExitTranches.reduce((s, t) => s + (t.pct || 0), 0);
  const warningEl = document.getElementById('dcaExitPctWarning');
  if(sumPct > 100){
    warningEl.style.display = 'block';
    warningEl.textContent = '⚠️ Tus tramos suman ' + numES(sumPct, 1) + '% — eso es más del 100% de tu posición. Ajusta los porcentajes para que sumen 100% o menos.';
  } else {
    warningEl.style.display = 'none';
  }

  const results = dcaExitTranches.map(tr => {
    const unitsSold = totalQty * (tr.pct / 100);
    const usdReceived = unitsSold * tr.price;
    const gain = costBasis > 0 ? usdReceived - (unitsSold * costBasis) : null;
    return { pct: tr.pct, price: tr.price, unitsSold, usdReceived, gain };
  });

  // ---- render tabla de resultados ----
  const table = document.getElementById('dcaExitResultsTable');
  let html = '<div class="dcaexit-result-row dr-head"><div class="dr-cell">Tramo</div><div class="dr-cell">Precio</div><div class="dr-cell">Unidades</div><div class="dr-cell">USD recibido</div></div>';
  results.forEach((r, i) => {
    html += '<div class="dcaexit-result-row"><div class="dr-cell dr-strong">' + (i + 1) + ' (' + numES(r.pct, 1) + '%)</div>' +
      '<div class="dr-cell">' + formatPrice(r.price) + '</div>' +
      '<div class="dr-cell">' + numES(r.unitsSold, 6) + ' ' + symbol + '</div>' +
      '<div class="dr-cell dr-strong">' + numES(r.usdReceived, 2) + ' USD</div></div>';
  });
  table.innerHTML = html;

  // ---- totales ----
  const cappedSumPct = Math.min(sumPct, 100);
  const totalUnitsSold = totalQty * (cappedSumPct / 100);
  const remainingUnits = totalQty - totalQty * (sumPct / 100);
  const totalUsd = results.reduce((s, r) => s + r.usdReceived, 0);
  const avgSellPrice = totalUnitsSold > 0 ? totalUsd / totalUnitsSold : 0;

  document.getElementById('outDcaExitPctSold').textContent = numES(sumPct, 1) + '%';
  document.getElementById('outDcaExitRemaining').textContent = numES(Math.max(remainingUnits, 0), 6) + ' ' + symbol;
  document.getElementById('outDcaExitTotalUsd').textContent = numES(totalUsd, 2) + ' USD';
  document.getElementById('outDcaExitAvgSell').textContent = totalUnitsSold > 0 ? formatPrice(avgSellPrice) + ' USD' : '—';

  const gainCard = document.getElementById('dcaExitGainCard');
  const gainEl = document.getElementById('outDcaExitGain');
  if(costBasis > 0 && totalUnitsSold > 0){
    const totalGain = totalUsd - (totalUnitsSold * costBasis);
    gainEl.textContent = (totalGain >= 0 ? '+' : '') + numES(totalGain, 2) + ' USD';
    gainCard.classList.remove('tp', 'sl');
    gainCard.classList.add(totalGain >= 0 ? 'tp' : 'sl');
  } else {
    gainEl.textContent = '—';
    gainCard.classList.remove('tp', 'sl');
  }

  // ---- comparación vs vender todo ahora al precio actual ----
  const soldQty = totalQty * (cappedSumPct / 100);
  const allNowValue = soldQty * dcaExitSelectedAsset.price;
  const diff = totalUsd - allNowValue;
  const compareEl = document.getElementById('outDcaExitCompare');
  const compareSub = document.getElementById('outDcaExitCompareSub');
  compareEl.textContent = (diff >= 0 ? '+' : '') + numES(diff, 2) + '\u00A0USD';
  compareSub.textContent = diff >= 0
    ? 'Con tus tramos definidos recibirías más que si vendieras ese mismo % ahora mismo al precio actual (' + formatPrice(dcaExitSelectedAsset.price) + ' USD).'
    : 'Si vendieras ese mismo % ahora mismo al precio actual (' + formatPrice(dcaExitSelectedAsset.price) + ' USD) recibirías más que con tus tramos — puede que tus precios objetivo estén muy por encima de donde está el mercado hoy.';
}

