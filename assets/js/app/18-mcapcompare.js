// Modulo "mcapcompare" de lo que antes era assets/js/app.js (lineas 6102-6402), partido en dic-2026
// para que cada pagina cargue solo lo que usa. Se carga con <script src> en orden (ver
// index.html): todos comparten el mismo ambito global, igual que cuando eran un solo archivo.
/* ========= COMPARADOR DE MARKET CAP ========= */
const mcapCompareModal = document.getElementById('mcapCompareModal');
const mcapComparePanel = mcapCompareModal.querySelector('.modal-panel');
const openMcapCompareCard = document.getElementById('openMcapCompareCard');
const sbMcapCompareItem = document.querySelector('.sb-item[data-tool="mcapcompare"]');
const closeMcapCompare = document.getElementById('closeMcapCompare');

function openMcapCompareModal(){
  openModalGeneric(mcapCompareModal, mcapComparePanel, closeMcapCompare);
  if(!mcapMySelected.marketCap || !mcapTargetSelected.marketCap) refreshMcapBothAssets();
  else computeMcapActive();
  setRandomPromoText('promoTextMcap');
}
function closeMcapCompareModal(){ closeModalGeneric(mcapCompareModal); }
openMcapCompareCard.addEventListener('click', openMcapCompareModal);
sbMcapCompareItem.addEventListener('click', openMcapCompareModal);
closeMcapCompare.addEventListener('click', closeMcapCompareModal);
mcapCompareModal.addEventListener('click', (e) => { if(e.target === mcapCompareModal) closeMcapCompareModal(); });

let mcapMySelected = { id: 'solana', name: 'Solana', symbol: 'sol', thumb: '', price: null, marketCap: null, circulatingSupply: null };
let mcapTargetSelected = { id: 'bitcoin', name: 'Bitcoin', symbol: 'btc', thumb: '', price: null, marketCap: null, circulatingSupply: null };

async function fetchMcapAssetData(coinId){
  const res = await fetch(cgUrl('https://api.coingecko.com/api/v3/coins/markets?vs_currency=usd&ids=' + encodeURIComponent(coinId)));
  const data = await res.json();
  const entry = data && data[0];
  if(!entry) throw new Error('sin datos');
  return {
    price: entry.current_price,
    marketCap: entry.market_cap,
    circulatingSupply: entry.circulating_supply,
    thumb: entry.image
  };
}

/* ---- búsqueda: Tu moneda ---- */
const mcapMyAssetInput = document.getElementById('mcapMyAssetSearch');
const mcapMyAssetDropdown = document.getElementById('mcapMyAssetDropdown');
let mcapMySearchAbort = null;
let mcapMySearchDebounce = null;

mcapMyAssetInput.addEventListener('input', () => {
  const q = mcapMyAssetInput.value.trim();
  clearTimeout(mcapMySearchDebounce);
  if(q.length < 2){ mcapMyAssetDropdown.classList.remove('show'); mcapMyAssetDropdown.innerHTML = ''; return; }
  mcapMySearchDebounce = setTimeout(() => runMcapAssetSearch(q, 'my'), 320);
});
document.addEventListener('click', (e) => {
  if(!mcapMyAssetInput.contains(e.target) && !mcapMyAssetDropdown.contains(e.target)){
    mcapMyAssetDropdown.classList.remove('show');
  }
});

/* ---- búsqueda: Moneda meta ---- */
const mcapTargetAssetInput = document.getElementById('mcapTargetAssetSearch');
const mcapTargetAssetDropdown = document.getElementById('mcapTargetAssetDropdown');
let mcapTargetSearchAbort = null;
let mcapTargetSearchDebounce = null;

mcapTargetAssetInput.addEventListener('input', () => {
  const q = mcapTargetAssetInput.value.trim();
  clearTimeout(mcapTargetSearchDebounce);
  if(q.length < 2){ mcapTargetAssetDropdown.classList.remove('show'); mcapTargetAssetDropdown.innerHTML = ''; return; }
  mcapTargetSearchDebounce = setTimeout(() => runMcapAssetSearch(q, 'target'), 320);
});
document.addEventListener('click', (e) => {
  if(!mcapTargetAssetInput.contains(e.target) && !mcapTargetAssetDropdown.contains(e.target)){
    mcapTargetAssetDropdown.classList.remove('show');
  }
});

async function runMcapAssetSearch(query, which){
  const dropdown = which === 'my' ? mcapMyAssetDropdown : mcapTargetAssetDropdown;
  const abortRef = which === 'my' ? 'mcapMySearchAbort' : 'mcapTargetSearchAbort';
  if(window[abortRef]) window[abortRef].abort();
  const controller = new AbortController();
  window[abortRef] = controller;
  dropdown.innerHTML = '<div class="asset-loading">Buscando…</div>';
  dropdown.classList.add('show');
  try{
    const res = await fetch(cgUrl('https://api.coingecko.com/api/v3/search?query=' + encodeURIComponent(query)), { signal: controller.signal });
    const data = await res.json();
    const coins = (data.coins || []).slice(0, 8);
    if(coins.length === 0){
      dropdown.innerHTML = '<div class="asset-empty">No se encontraron resultados</div>';
      return;
    }
    dropdown.innerHTML = '';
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
      opt.addEventListener('click', () => selectMcapAsset(c, which));
      dropdown.appendChild(opt);
    });
  } catch(err){
    if(err.name === 'AbortError') return;
    dropdown.innerHTML = '<div class="asset-empty">No se pudo conectar. Intenta de nuevo.</div>';
  }
}

async function selectMcapAsset(coin, which){
  const dropdown = which === 'my' ? mcapMyAssetDropdown : mcapTargetAssetDropdown;
  const input = which === 'my' ? mcapMyAssetInput : mcapTargetAssetInput;
  dropdown.classList.remove('show');
  input.value = '';

  const imgId = which === 'my' ? 'mcapMyAssetImg' : 'mcapTargetAssetImg';
  const nameId = which === 'my' ? 'mcapMyAssetName' : 'mcapTargetAssetName';
  const priceId = which === 'my' ? 'mcapMyAssetPrice' : 'mcapTargetAssetPrice';
  document.getElementById(imgId).src = coin.thumb;
  document.getElementById(nameId).textContent = coin.name + ' (' + coin.symbol.toUpperCase() + ')';
  document.getElementById(priceId).textContent = 'Cargando datos…';

  try{
    const info = await fetchMcapAssetData(coin.id);
    const selected = { id: coin.id, name: coin.name, symbol: coin.symbol, thumb: coin.thumb, ...info };
    if(which === 'my') mcapMySelected = selected; else mcapTargetSelected = selected;
    document.getElementById(priceId).textContent = 'Market cap: ' + numES(info.marketCap, 0) + ' USD';
  } catch(err){
    document.getElementById(priceId).textContent = 'No se pudo obtener el dato — intenta de nuevo';
    return;
  }
  computeMcapActive();
}

async function refreshMcapBothAssets(){
  try{
    const [myInfo, targetInfo] = await Promise.all([
      fetchMcapAssetData(mcapMySelected.id),
      fetchMcapAssetData(mcapTargetSelected.id)
    ]);
    mcapMySelected = { ...mcapMySelected, ...myInfo };
    mcapTargetSelected = { ...mcapTargetSelected, ...targetInfo };
    document.getElementById('mcapMyAssetPrice').textContent = 'Market cap: ' + numES(myInfo.marketCap, 0) + ' USD';
    document.getElementById('mcapTargetAssetPrice').textContent = 'Market cap: ' + numES(targetInfo.marketCap, 0) + ' USD';
    if(myInfo.thumb) document.getElementById('mcapMyAssetImg').src = myInfo.thumb;
    if(targetInfo.thumb) document.getElementById('mcapTargetAssetImg').src = targetInfo.thumb;
  } catch(err){
    document.getElementById('mcapErrorNote').textContent = '⚠️ No se pudo cargar los datos iniciales. Busca de nuevo tu moneda o la moneda meta para reintentar.';
  }
  computeMcapActive();
}

document.getElementById('btnMcapSwap').addEventListener('click', function(){
  [mcapMySelected, mcapTargetSelected] = [mcapTargetSelected, mcapMySelected];
  document.getElementById('mcapMyAssetName').textContent = mcapMySelected.name + ' (' + mcapMySelected.symbol.toUpperCase() + ')';
  document.getElementById('mcapTargetAssetName').textContent = mcapTargetSelected.name + ' (' + mcapTargetSelected.symbol.toUpperCase() + ')';
  document.getElementById('mcapMyAssetImg').src = mcapMySelected.thumb || '';
  document.getElementById('mcapTargetAssetImg').src = mcapTargetSelected.thumb || '';
  document.getElementById('mcapMyAssetPrice').textContent = mcapMySelected.marketCap ? 'Market cap: ' + numES(mcapMySelected.marketCap, 0) + ' USD' : 'Cargando datos…';
  document.getElementById('mcapTargetAssetPrice').textContent = mcapTargetSelected.marketCap ? 'Market cap: ' + numES(mcapTargetSelected.marketCap, 0) + ' USD' : 'Cargando datos…';
  this.style.transform = 'rotate(180deg)';
  setTimeout(() => { this.style.transform = 'rotate(0deg)'; }, 300);
  computeMcapActive();
});

function computeMcap(){
  const errorNote = document.getElementById('mcapErrorNote');
  errorNote.textContent = '';

  if(!mcapMySelected.marketCap || !mcapTargetSelected.marketCap || !mcapMySelected.circulatingSupply){
    document.getElementById('mcapHypoPrice').textContent = '—';
    document.getElementById('mcapMultText').textContent = 'Esperando datos de ambas monedas…';
    return;
  }

  if(mcapMySelected.id === mcapTargetSelected.id){
    errorNote.textContent = '💡 Elegiste la misma moneda en ambos campos — elige una Moneda B distinta para comparar.';
  }

  const hypoPrice = mcapTargetSelected.marketCap / mcapMySelected.circulatingSupply;
  const multiplier = hypoPrice / mcapMySelected.price;
  const isLoss = multiplier < 1;

  document.getElementById('mcapResultLabel').textContent = '📌 Si ' + mcapMySelected.name + ' tuviera la capitalización de ' + mcapTargetSelected.name + '...';
  document.getElementById('mcapHypoPrice').textContent = formatPrice(hypoPrice) + '\u00A0USD';

  const pctChange = (multiplier - 1) * 100;
  const multText = isLoss
    ? '⚠️ Esto sería una PÉRDIDA de ' + numES(Math.abs(pctChange), 1) + '% frente al precio actual (' + formatPrice(mcapMySelected.price) + ' USD) — ' + mcapTargetSelected.name + ' tiene una capitalización más baja que ' + mcapMySelected.name + '.'
    : 'Eso sería ' + numES(multiplier, 2) + 'x el precio actual (' + formatPrice(mcapMySelected.price) + ' USD) — una ganancia de ' + numES(pctChange, 1) + '%.';
  document.getElementById('mcapMultText').textContent = multText;
  document.getElementById('mcapResultBox').classList.toggle('is-loss', isLoss);
}

/* ---- modo "Vs. el Top de mercado": en vez de comparar contra UNA Moneda B, recorre el top N
   del mercado (CoinGecko, ordenado por capitalización) y muestra, fila por fila, qué precio
   tendría la Moneda A si alcanzara la capitalización de cada una ---- */
let mcapMode = 'single';
const mcapRankCache = {};
const mcapRankFetchPromise = {};

function computeMcapActive(){
  if(mcapMode === 'ranking') computeMcapRanking();
  else computeMcap();
}

function setMcapMode(mode){
  mcapMode = mode;
  document.getElementById('mcapModeSingleBtn').classList.toggle('active', mode === 'single');
  document.getElementById('mcapModeRankingBtn').classList.toggle('active', mode === 'ranking');
  document.getElementById('mcapTargetPickerCol').style.display = mode === 'single' ? '' : 'none';
  document.getElementById('mcapSwapCol').style.display = mode === 'single' ? '' : 'none';
  document.getElementById('mcapRankTopNCol').style.display = mode === 'ranking' ? '' : 'none';
  document.getElementById('mcapSingleResultRow').style.display = mode === 'single' ? '' : 'none';
  document.getElementById('mcapRankingSection').style.display = mode === 'ranking' ? '' : 'none';
  document.getElementById('mcapHowtoText').innerHTML = mode === 'single'
    ? '🧮 Elige la <strong>Moneda A</strong> (la que tienes o te interesa) y la <strong>Moneda B</strong> (la capitalización que quieres imitar) — te mostramos qué precio tendría A si todo su suministro circulante valiera lo mismo que el mercado total de B hoy.'
    : '🧮 Elige la <strong>Moneda A</strong> — te mostramos, moneda por moneda, qué precio tendría si alcanzara la capitalización del top del mercado que elijas abajo.';
  document.getElementById('mcapErrorNote').textContent = '';
  computeMcapActive();
}
document.getElementById('mcapModeSingleBtn').addEventListener('click', () => setMcapMode('single'));
document.getElementById('mcapModeRankingBtn').addEventListener('click', () => setMcapMode('ranking'));
document.getElementById('mcapRankTopNSelect').addEventListener('change', () => { if(mcapMode === 'ranking') computeMcapRanking(); });

async function fetchMcapRankList(topN){
  if(mcapRankCache[topN]) return mcapRankCache[topN];
  if(!mcapRankFetchPromise[topN]){
    mcapRankFetchPromise[topN] = fetch(cgUrl('https://api.coingecko.com/api/v3/coins/markets?vs_currency=usd&order=market_cap_desc&per_page=' + topN + '&page=1&sparkline=false'))
      .then(res => res.json())
      .then(data => { mcapRankCache[topN] = Array.isArray(data) ? data : []; return mcapRankCache[topN]; })
      .catch(err => { delete mcapRankFetchPromise[topN]; throw err; });
  }
  return mcapRankFetchPromise[topN];
}

async function computeMcapRanking(){
  const headEl = document.getElementById('mcapRankHead');
  const loadingEl = document.getElementById('mcapRankLoading');
  const errorEl = document.getElementById('mcapRankError');
  const listEl = document.getElementById('mcapRankList');

  if(!mcapMySelected.marketCap || !mcapMySelected.circulatingSupply || !mcapMySelected.price){
    headEl.textContent = '¿Y si tu moneda alcanzara la capitalización de...?';
    loadingEl.style.display = 'flex';
    errorEl.style.display = 'none';
    listEl.style.display = 'none';
    return;
  }

  headEl.textContent = '¿Y si ' + mcapMySelected.name + ' alcanzara la capitalización bursátil de...?';
  loadingEl.style.display = 'flex';
  errorEl.style.display = 'none';
  listEl.style.display = 'none';

  const topN = Number(document.getElementById('mcapRankTopNSelect').value) || 100;
  const mySelectedAtStart = mcapMySelected;
  let coins;
  try{
    coins = await fetchMcapRankList(topN);
  } catch(err){
    loadingEl.style.display = 'none';
    errorEl.style.display = 'flex';
    return;
  }
  // si el usuario cambio de Moneda A o de modo mientras esta peticion estaba en vuelo, este
  // resultado ya quedo obsoleto - no pisar lo que se este mostrando ahora
  if(mcapMySelected !== mySelectedAtStart || mcapMode !== 'ranking') return;

  const rows = coins.filter(c => c.id !== mcapMySelected.id && c.market_cap > 0);

  loadingEl.style.display = 'none';
  if(!rows.length){
    errorEl.style.display = 'flex';
    return;
  }
  listEl.style.display = 'block';
  listEl.innerHTML = '<div class="mcap-rank-list">' + rows.map((c, idx) => {
    const hypoPrice = c.market_cap / mcapMySelected.circulatingSupply;
    const multiplier = hypoPrice / mcapMySelected.price;
    const isLoss = multiplier < 1;
    const pctChange = (multiplier - 1) * 100;
    const profitText = (!isLoss && multiplier >= 10)
      ? numES(multiplier, 0) + 'x'
      : (pctChange >= 0 ? '+' : '') + numES(pctChange, 1) + '%';
    return '<div class="mcap-rank-row">' +
      '<div class="mcap-rank-idx">' + (idx + 1) + '</div>' +
      '<div class="mcap-rank-coin">' +
        '<img src="' + (c.image || '') + '" alt="" onerror="this.style.visibility=\'hidden\'">' +
        '<div class="mcap-rank-coin-info">' +
          '<div class="mcap-rank-coin-name">' + escapeHtml(c.name) + ' (' + escapeHtml((c.symbol || '').toUpperCase()) + ')</div>' +
          '<div class="mcap-rank-coin-mcap">' + fmtUsdBig(c.market_cap) + '</div>' +
        '</div>' +
      '</div>' +
      '<div class="mcap-rank-stats">' +
        '<div class="mcap-rank-stat"><div class="mcap-rank-stat-label">Precio actual</div><div class="mcap-rank-stat-val">' + formatPrice(mcapMySelected.price) + '</div></div>' +
        '<div class="mcap-rank-stat"><div class="mcap-rank-stat-label">Precio potencial</div><div class="mcap-rank-stat-val">' + formatPrice(hypoPrice) + '</div></div>' +
        '<div class="mcap-rank-stat"><div class="mcap-rank-stat-label">Potencial</div><div class="mcap-rank-stat-val ' + (isLoss ? 'neg' : 'pos') + '">' + profitText + '</div></div>' +
      '</div>' +
    '</div>';
  }).join('') + '</div>';
}

