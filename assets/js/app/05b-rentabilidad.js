// Modulo "rentabilidad" (partido de core-03-precios en dic-2026). Se carga con <script src> en orden (ver index.html): todos
// comparten el mismo ambito global, igual que cuando eran un solo archivo (assets/js/app.js).
/* ---- category tabs ---- */
let activeAssetCategory = 'cripto';
document.querySelectorAll('#catTabs .cat-tab').forEach(tab => {
  tab.addEventListener('click', () => {
    document.querySelectorAll('#catTabs .cat-tab').forEach(t => t.classList.remove('active'));
    tab.classList.add('active');
    activeAssetCategory = tab.dataset.cat;

    // reset selección actual al cambiar de categoría
    selectedAsset = null;
    lastPriceFetchTime = null;
    $('assetChip').style.display = 'none';
    $('assetPlaceholder').style.display = 'block';
    assetInput.value = '';
    assetDropdown.classList.remove('show');
    assetDropdown.innerHTML = '';

    if(activeAssetCategory === 'indices' || activeAssetCategory === 'materias'){
      $('assetSearchWrap').style.display = 'none';
      renderCuratedList(activeAssetCategory);
      $('curatedAssetList').style.display = 'flex';
    } else {
      $('curatedAssetList').style.display = 'none';
      $('assetSearchWrap').style.display = 'block';
      assetInput.placeholder = activeAssetCategory === 'acciones'
        ? 'Busca una acción (ej. Apple, Tesla, MSFT...)'
        : 'Busca un activo (ej. Bitcoin, Ethereum...)';
    }
  });
});

function renderCuratedList(cat){
  const list = cat === 'indices' ? CURATED_INDICES : CURATED_COMMODITIES;
  const container = $('curatedAssetList');
  container.innerHTML = '';
  list.forEach(item => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'curated-asset-btn';
    btn.innerHTML = '<span class="curated-asset-emoji">' + item.emoji + '</span><span class="curated-asset-name">' + item.name + '</span>';
    btn.addEventListener('click', () => selectCuratedAsset(item));
    container.appendChild(btn);
  });
}

async function selectCuratedAsset(item){
  selectedAsset = { id: item.id, name: item.name, symbol: item.symbol, thumb: '', category: activeAssetCategory, proxy: item.proxy, scale: item.scale };
  $('assetPlaceholder').style.display = 'none';
  const chip = $('assetChip');
  chip.style.display = 'flex';
  $('assetChipImg').style.display = 'none';
  $('assetChipName').textContent = item.name;
  $('assetChipPrice').textContent = 'Cargando precio…';
  $('assetChipTime').textContent = '';
  await refreshAssetPrice();
}

/* ---- búsqueda de activos (CoinGecko para cripto, Twelve Data para acciones) ---- */
const assetInput = $('assetSearch');
const assetDropdown = $('assetDropdown');
let searchAbort = null;
let searchDebounce = null;
let selectedAsset = null;
let lastPriceFetchTime = null;

assetInput.addEventListener('input', () => {
  const q = assetInput.value.trim();
  clearTimeout(searchDebounce);
  if(q.length < 2){ assetDropdown.classList.remove('show'); assetDropdown.innerHTML = ''; return; }
  searchDebounce = setTimeout(() => runAssetSearch(q), 320);
});

async function runAssetSearch(query){
  if(activeAssetCategory === 'acciones') return runStockSearch(query);
  return runCryptoSearch(query);
}

async function runCryptoSearch(query){
  if(searchAbort) searchAbort.abort();
  searchAbort = new AbortController();
  assetDropdown.innerHTML = '<div class="asset-loading">Buscando…</div>';
  assetDropdown.classList.add('show');
  try{
    const res = await fetch(cgUrl('https://api.coingecko.com/api/v3/search?query=' + encodeURIComponent(query)), { signal: searchAbort.signal });
    const data = await res.json();
    const coins = (data.coins || []).slice(0, 8);
    if(coins.length === 0){
      assetDropdown.innerHTML = '<div class="asset-empty">No se encontraron resultados</div>';
      return;
    }
    assetDropdown.innerHTML = '';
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
      opt.addEventListener('click', () => selectAsset(c));
      assetDropdown.appendChild(opt);
    });
  } catch(err){
    if(err.name === 'AbortError') return;
    assetDropdown.innerHTML = '<div class="asset-empty">No se pudo conectar. Intenta de nuevo.</div>';
  }
}

async function runStockSearch(query){
  if(searchAbort) searchAbort.abort();
  searchAbort = new AbortController();
  assetDropdown.innerHTML = '<div class="asset-loading">Buscando…</div>';
  assetDropdown.classList.add('show');
  try{
    const res = await fetch(tdUrl('https://api.twelvedata.com/symbol_search?symbol=' + encodeURIComponent(query)), { signal: searchAbort.signal });
    const data = await res.json();
    let results = (data.data || []).filter(r => r.instrument_type === 'Common Stock' || r.instrument_type === 'ETF' || !r.instrument_type);
    results = results.slice(0, 8);
    if(results.length === 0){
      assetDropdown.innerHTML = '<div class="asset-empty">No se encontraron resultados</div>';
      return;
    }
    assetDropdown.innerHTML = '';
    results.forEach(r => {
      const opt = document.createElement('div');
      opt.className = 'asset-option';
      const name = document.createElement('span');
      name.className = 'asset-option-name'; name.textContent = r.instrument_name || r.symbol;
      const sym = document.createElement('span');
      sym.className = 'asset-option-sym'; sym.textContent = r.symbol;
      opt.append(name, sym);
      opt.addEventListener('click', () => selectStockAsset(r));
      assetDropdown.appendChild(opt);
    });
  } catch(err){
    if(err.name === 'AbortError') return;
    assetDropdown.innerHTML = '<div class="asset-empty">No se pudo conectar. Intenta de nuevo.</div>';
  }
}

document.addEventListener('click', (e) => {
  if(!assetInput.contains(e.target) && !assetDropdown.contains(e.target)){
    assetDropdown.classList.remove('show');
  }
});

async function selectAsset(coin){
  selectedAsset = { id: coin.id, name: coin.name, symbol: coin.symbol, thumb: coin.thumb, category: 'cripto' };
  assetDropdown.classList.remove('show');
  assetInput.value = '';
  $('assetPlaceholder').style.display = 'none';
  const chip = $('assetChip');
  chip.style.display = 'flex';
  $('assetChipImg').style.display = '';
  $('assetChipImg').src = coin.thumb;
  $('assetChipName').textContent = coin.name + ' (' + coin.symbol.toUpperCase() + ')';
  $('assetChipPrice').textContent = 'Cargando precio…';
  $('assetChipTime').textContent = '';
  await refreshAssetPrice();
}

async function selectStockAsset(r){
  selectedAsset = { id: r.symbol, name: r.instrument_name || r.symbol, symbol: r.symbol, thumb: '', category: 'acciones' };
  assetDropdown.classList.remove('show');
  assetInput.value = '';
  $('assetPlaceholder').style.display = 'none';
  const chip = $('assetChip');
  chip.style.display = 'flex';
  $('assetChipImg').style.display = 'none';
  $('assetChipName').textContent = selectedAsset.name + ' (' + r.symbol + ')';
  $('assetChipPrice').textContent = 'Cargando precio…';
  $('assetChipTime').textContent = '';
  await refreshAssetPrice();
}

async function refreshAssetPrice(){
  if(!selectedAsset) return;
  const btn = $('assetRefreshBtn');
  btn.classList.add('spinning');
  try{
    if(selectedAsset.category === 'cripto'){
      const price = await fetchCryptoPriceUSD(selectedAsset.id, selectedAsset.symbol);
      if(typeof price === 'number'){
        selectedAsset.price = price;
        lastPriceFetchTime = Date.now();
        $('assetChipPrice').textContent = formatPrice(price) + ' USD';
        sellInput.value = price;
        updateChipTime();
        computeProfit();
      } else {
        $('assetChipPrice').textContent = 'Precio no disponible';
      }
    } else if(selectedAsset.category === 'acciones'){
      const res = await fetch(tdUrl('https://api.twelvedata.com/quote?symbol=' + encodeURIComponent(selectedAsset.symbol)));
      const data = await res.json();
      const price = parseFloat(data.close);
      if(!isNaN(price)){
        selectedAsset.price = price;
        lastPriceFetchTime = Date.now();
        $('assetChipPrice').textContent = formatPrice(price) + ' USD';
        sellInput.value = price;
        updateChipTime();
        computeProfit();
      } else {
        $('assetChipPrice').textContent = 'Precio no disponible';
      }
    } else {
      // índices / materias primas: se consulta el ETF proxy y se escala para mostrar el nivel real
      const res = await fetch(tdUrl('https://api.twelvedata.com/quote?symbol=' + encodeURIComponent(selectedAsset.proxy)));
      const data = await res.json();
      const proxyPrice = parseFloat(data.close);
      if(!isNaN(proxyPrice)){
        const displayPrice = proxyPrice * selectedAsset.scale;
        selectedAsset.price = displayPrice;
        lastPriceFetchTime = Date.now();
        $('assetChipPrice').textContent = formatPrice(displayPrice) + ' pts';
        sellInput.value = displayPrice;
        updateChipTime();
        computeProfit();
      } else {
        $('assetChipPrice').textContent = 'Precio no disponible';
      }
    }
  } catch(err){
    $('assetChipPrice').textContent = 'No se pudo obtener el precio';
  } finally {
    setTimeout(() => btn.classList.remove('spinning'), 700);
  }
}
function updateChipTime(){
  if(!lastPriceFetchTime || !selectedAsset) return;
  const secs = Math.round((Date.now() - lastPriceFetchTime) / 1000);
  $('assetChipTime').textContent = secs < 5 ? 'Actualizado justo ahora' : 'Actualizado hace ' + secs + 's';
}
setInterval(updateChipTime, 5000);
$('assetRefreshBtn').addEventListener('click', refreshAssetPrice);

/* ---- inputs y cálculo ---- */
const buyInput = $('buyPrice'), sellInput = $('sellPrice'), profitCapInput = $('profitCapital');
[buyInput, sellInput, profitCapInput].forEach(inp => inp.addEventListener('input', computeProfit));

document.querySelectorAll('#profitModal .step-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    const targetId = btn.dataset.target;
    const dir = parseFloat(btn.dataset.dir);
    const input = $(targetId);
    const current = parseFloat(input.value) || 0;
    const step = stepFor(targetId === 'profitCapital' ? 'capital' : 'entry', current);
    let next = Math.max(step, current + dir * step);
    const decimals = Math.min(12, Math.max(0, -Math.floor(Math.log10(step))));
    next = parseFloat(next.toFixed(decimals));
    input.value = next;
    computeProfit();
  });
});

function computeProfit(){
  const buy = parseFloat(buyInput.value);
  const sell = parseFloat(sellInput.value);
  const cap = parseFloat(profitCapInput.value);

  const validBuy = validateField(buyInput, 'f-buy', buy > 0);
  const validSell = validateField(sellInput, 'f-sell', sell > 0);
  const validCap = validateField(profitCapInput, 'f-profit-capital', cap > 0);

  if(!validBuy || !validSell || !validCap){
    ['outQty', 'outSaleVal', 'outGain', 'outMult'].forEach(id => $(id).textContent = '—');
    return null;
  }

  const qty = cap / buy;
  const saleVal = qty * sell;
  const gain = saleVal - cap;
  const gainPct = (gain / cap) * 100;
  const mult = saleVal / cap;
  const priceChangePct = ((sell - buy) / buy) * 100;

  $('outQty').textContent = formatPrice(qty);
  $('outSaleVal').textContent = '$' + saleVal.toLocaleString('es-ES', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  $('gainCard').classList.toggle('neg', gain < 0);
  $('outGain').textContent = (gain >= 0 ? '+$' : '-$') + Math.abs(gain).toLocaleString('es-ES', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  $('outMult').textContent = numES(mult, 2) + 'x';

  $('sumBuyTotal').textContent = '$' + cap.toLocaleString('es-ES', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  $('sumPriceChange').textContent = (priceChangePct >= 0 ? '+' : '') + numES(priceChangePct, 2) + '%';
  const gainPctEl = $('sumGainPct');
  gainPctEl.textContent = (gainPct >= 0 ? '+' : '') + numES(gainPct, 2) + '%';
  gainPctEl.classList.toggle('pos', gainPct >= 0);
  gainPctEl.classList.toggle('neg', gainPct < 0);

  return { qty, saleVal, gain, gainPct, mult, priceChangePct };
}

$('btnProfitReset').addEventListener('click', () => {
  buyInput.value = '';
  sellInput.value = '';
  profitCapInput.value = 100;
  selectedAsset = null;
  lastPriceFetchTime = null;
  $('assetChip').style.display = 'none';
  $('assetPlaceholder').style.display = 'block';
  ['outQty', 'outSaleVal', 'outGain', 'outMult'].forEach(id => $(id).textContent = '—');
  ['f-buy', 'f-sell', 'f-profit-capital'].forEach(id => $(id).classList.remove('invalid'));
  $('sumBuyTotal').textContent = '—';
  $('sumPriceChange').textContent = '—';
  $('sumGainPct').textContent = '—';
});

$('btnProfitCopy').addEventListener('click', () => {
  const r = computeProfit();
  if(!r) return;
  const assetLabel = selectedAsset ? (selectedAsset.name + ' (' + selectedAsset.symbol.toUpperCase() + ')') : 'Activo manual';
  const text =
`SKILLCASH · Calculadora de Rentabilidad
Activo: ${assetLabel}
Precio de compra: $${buyInput.value}
Precio de venta: $${sellInput.value}
Cambio de precio: ${(r.priceChangePct >= 0 ? '+' : '')}${numES(r.priceChangePct, 2)}%
Ganancia: ${r.gainPct >= 0 ? '+' : ''}${numES(r.gainPct, 2)}%
Múltiplo: ${numES(r.mult, 2)}x
—
Herramienta educativa. No constituye asesoría financiera.`;
  navigator.clipboard.writeText(text).then(() => {
    const btn = $('btnProfitCopy');
    const original = btn.innerHTML;
    btn.innerHTML = '✓ Copiado';
    btn.classList.add('copied');
    setTimeout(() => { btn.innerHTML = original; btn.classList.remove('copied'); }, 1800);
  });
});
