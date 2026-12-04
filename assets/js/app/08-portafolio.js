// Modulo "portafolio" de lo que antes era assets/js/app.js (lineas 3288-4562), partido en dic-2026
// para que cada pagina cargue solo lo que usa. Se carga con <script src> en orden (ver
// index.html): todos comparten el mismo ambito global, igual que cuando eran un solo archivo.
/* ---- portafolios ---- */
// "Failed to fetch" es un error de RED puro (sin conexión, o algo bloqueando la petición, como
// un adblocker) — el navegador ni siquiera llegó a recibir respuesta del servidor. Mostrar ese
// texto en inglés tal cual no le dice nada al usuario sobre qué hacer, así que se traduce a un
// mensaje accionable en vez de solo mostrar el error crudo
function friendlyErrMsg(err){
  if(err && err.message === 'Failed to fetch'){
    return 'No hay conexión a internet en este momento (o algo la está bloqueando, como un adblocker o modo avión). Revisa tu conexión e intenta de nuevo.';
  }
  return (err && err.message) ? err.message : 'Ocurrió un error inesperado. Intenta de nuevo.';
}
let portfolios = [];
let selectedPortfolio = null;
let portfolioItems = [];

const portfolioListEl = document.getElementById('portfolioList');
const portfolioEmptyMsg = document.getElementById('portfolioEmptyMsg');
const newPortfolioBtn = document.getElementById('newPortfolioBtn');
const newPortfolioForm = document.getElementById('newPortfolioForm');
const newPortfolioName = document.getElementById('newPortfolioName');
const portfolioDetail = document.getElementById('portfolioDetail');
const newPortfolioExplain = document.getElementById('newPortfolioExplain');
let newPortfolioMode = 'plan';

const PORTFOLIO_MODE_EXPLAIN = {
  plan: {
    title: '📋 Plan (%)',
    text: 'Es para <b>diseñar una estrategia</b>, sin que ese portafolio exista todavía (o sin importar cuánto tienes realmente). Por cada activo solo metes un <b>% objetivo</b> — por ejemplo "quiero 40% BTC, 30% ETH, 30% SOL". No pide cantidad, ni precio de compra, ni fecha. Sirve para responder <b>"¿cómo debería repartir mi dinero?"</b>'
  },
  holdings: {
    title: '💼 Holdings reales',
    text: 'Es para <b>registrar lo que de verdad tienes comprado</b>. Por cada activo metes cuánto tienes, a qué precio lo compraste, y cuándo. Con esos datos reales, la herramienta te calcula tu <b>ganancia o pérdida real</b> comparando tu precio de compra contra el precio actual. Sirve para responder <b>"esto es lo que tengo, ¿cuánto he ganado o perdido?"</b>'
  }
};
function updatePortfolioModeExplain(){
  const info = PORTFOLIO_MODE_EXPLAIN[newPortfolioMode];
  document.getElementById('newPortfolioExplainTitle').textContent = info.title;
  document.getElementById('newPortfolioExplainText').innerHTML = info.text;
}

newPortfolioBtn.addEventListener('click', () => {
  const opening = newPortfolioForm.style.display === 'none';
  newPortfolioForm.style.display = opening ? 'block' : 'none';
  newPortfolioExplain.style.display = opening ? 'block' : 'none';
  if(opening){ portfolioDetail.style.display = 'none'; updatePortfolioModeExplain(); }
  newPortfolioName.value = '';
});
document.getElementById('cancelNewPortfolioBtn').addEventListener('click', () => {
  newPortfolioForm.style.display = 'none';
  newPortfolioExplain.style.display = 'none';
});
document.querySelectorAll('#newPortfolioForm .mode-tab').forEach(tab => {
  tab.addEventListener('click', () => {
    newPortfolioMode = tab.dataset.mode;
    document.querySelectorAll('#newPortfolioForm .mode-tab').forEach(t => t.classList.remove('active'));
    tab.classList.add('active');
    updatePortfolioModeExplain();
  });
});

async function loadPortfolios(){
  const { data, error } = await sbClient.from('portfolios').select('*').eq('user_id', currentUser.id).order('created_at', { ascending: false });
  if(error){ console.error(error); return; }
  portfolios = data || [];
  renderPortfolioList();
}

function renderPortfolioList(){
  portfolioListEl.innerHTML = '';
  portfolioEmptyMsg.style.display = portfolios.length === 0 ? 'block' : 'none';
  portfolios.forEach(p => {
    const row = document.createElement('div');
    row.className = 'portfolio-list-item' + (selectedPortfolio && selectedPortfolio.id === p.id ? ' active' : '');
    const name = document.createElement('span');
    name.className = 'pli-name';
    name.textContent = p.name;
    const mode = document.createElement('span');
    mode.className = 'pli-mode';
    mode.textContent = p.mode === 'plan' ? 'PLAN' : 'HOLDINGS';
    row.append(name, mode);
    row.addEventListener('click', () => selectPortfolio(p));
    portfolioListEl.appendChild(row);
  });
}

document.getElementById('createPortfolioBtn').addEventListener('click', async () => {
  const name = newPortfolioName.value.trim() || 'Mi portafolio';
  const btn = document.getElementById('createPortfolioBtn');
  btn.disabled = true;
  try{
    const { data, error } = await sbClient.from('portfolios')
      .insert({ user_id: currentUser.id, name, mode: newPortfolioMode })
      .select().single();
    if(error) throw error;
    newPortfolioForm.style.display = 'none';
    newPortfolioExplain.style.display = 'none';
    await loadPortfolios();
    selectPortfolio(data);
  } catch(err){
    alert('No se pudo crear el portafolio: ' + friendlyErrMsg(err));
  } finally {
    btn.disabled = false;
  }
});

async function selectPortfolio(p){
  selectedPortfolio = p;
  renderPortfolioList();
  document.getElementById('portfolioDetailName').textContent = p.name + (p.mode === 'plan' ? ' · Plan (%)' : ' · Holdings');
  portfolioDetail.style.display = 'block';
  newPortfolioForm.style.display = 'none';
  newPortfolioExplain.style.display = 'none';
  pendingAsset = null;
  renderPendingItem();
  avgSimOpen = false;
  document.getElementById('avgSimBox').innerHTML = '';
  await loadPortfolioItems();
}

document.getElementById('renamePortfolioBtn').addEventListener('click', () => {
  if(!selectedPortfolio) return;
  const nameEl = document.getElementById('portfolioDetailName');
  if(document.getElementById('renamePortfolioInput')) return; // ya está editando
  const currentName = selectedPortfolio.name;
  nameEl.style.display = 'none';
  const input = document.createElement('input');
  input.type = 'text';
  input.id = 'renamePortfolioInput';
  input.value = currentName;
  input.style.cssText = "font-size:15px;font-weight:700;color:var(--white);background:none;border:none;border-bottom:1px dashed var(--border2);padding:2px 2px 4px 0;font-family:inherit;max-width:220px";
  nameEl.parentNode.insertBefore(input, nameEl);
  input.focus();
  input.select();

  async function saveRename(){
    const newName = input.value.trim();
    input.remove();
    nameEl.style.display = '';
    if(!newName || newName === currentName) return;
    const { error } = await sbClient.from('portfolios').update({ name: newName }).eq('id', selectedPortfolio.id);
    if(error){ alert('No se pudo renombrar: ' + friendlyErrMsg(error)); return; }
    selectedPortfolio.name = newName;
    nameEl.textContent = newName + (selectedPortfolio.mode === 'plan' ? ' · Plan (%)' : ' · Holdings');
    await loadPortfolios();
  }
  input.addEventListener('blur', saveRename);
  input.addEventListener('keydown', (e) => {
    if(e.key === 'Enter') input.blur();
    if(e.key === 'Escape'){ input.removeEventListener('blur', saveRename); input.remove(); nameEl.style.display = ''; }
  });
});

document.getElementById('copyPortfolioBtn').addEventListener('click', () => {
  if(!selectedPortfolio) return;
  const btn = document.getElementById('copyPortfolioBtn');
  if(portfolioItems.length === 0){
    alert('Este portafolio todavía no tiene activos para copiar.');
    return;
  }
  const isPlan = selectedPortfolio.mode === 'plan';
  const lines = [];
  lines.push('SKILLCASH · Respaldo de portafolio');
  lines.push('Nombre: ' + selectedPortfolio.name);
  lines.push('Modo: ' + (isPlan ? 'Plan de asignación (%)' : 'Holdings reales'));
  lines.push('Fecha de exportación: ' + new Date().toLocaleDateString('es-ES', { day: 'numeric', month: 'long', year: 'numeric' }));
  lines.push('—');
  portfolioItems.forEach((item, idx) => {
    lines.push((idx + 1) + '. ' + item.asset_name + ' (' + item.asset_symbol.toUpperCase() + ')');
    if(isPlan){
      lines.push('   % objetivo: ' + Number(item.target_pct) + '%');
    } else {
      lines.push('   Cantidad: ' + formatPrice(Number(item.quantity)));
      lines.push('   Precio de compra: $' + item.buy_price);
      lines.push('   Fecha de compra: ' + (item.purchased_at ? formatDateEs(item.purchased_at) : 'sin fecha'));
    }
  });
  lines.push('—');
  lines.push('Generado desde el Simulador de Portafolio de SkillCash.');

  navigator.clipboard.writeText(lines.join('\n')).then(() => {
    const original = btn.innerHTML;
    btn.innerHTML = '✓';
    btn.classList.add('copied');
    setTimeout(() => { btn.innerHTML = original; btn.classList.remove('copied'); }, 1800);
  }).catch(() => {
    alert('No se pudo copiar. Intenta de nuevo.');
  });
});

document.getElementById('deletePortfolioBtn').addEventListener('click', async () => {
  if(!selectedPortfolio) return;
  if(!confirm('¿Eliminar "' + selectedPortfolio.name + '" y todos sus activos? Esta acción no se puede deshacer.')) return;
  const { error } = await sbClient.from('portfolios').delete().eq('id', selectedPortfolio.id);
  if(error){ alert('No se pudo eliminar: ' + friendlyErrMsg(error)); return; }
  selectedPortfolio = null;
  portfolioDetail.style.display = 'none';
  await loadPortfolios();
});

/* ---- activos del portafolio (Cripto / Acciones / Índices / Materias primas) ---- */
const portfolioAssetInput = document.getElementById('portfolioAssetSearch');
const portfolioAssetDropdown = document.getElementById('portfolioAssetDropdown');
const portfolioItemsList = document.getElementById('portfolioItemsList');
const portfolioItemsEmpty = document.getElementById('portfolioItemsEmpty');
const pendingItemBox = document.getElementById('pendingItemBox');
let pendingAsset = null;
let portfolioSearchDebounce = null;
let portfolioSearchAbort = null;
let activePortfolioAssetCategory = 'cripto';

document.querySelectorAll('#portfolioCatTabs .cat-tab').forEach(tab => {
  tab.addEventListener('click', () => {
    document.querySelectorAll('#portfolioCatTabs .cat-tab').forEach(t => t.classList.remove('active'));
    tab.classList.add('active');
    activePortfolioAssetCategory = tab.dataset.cat;

    pendingAsset = null;
    renderPendingItem();
    portfolioAssetInput.value = '';
    portfolioAssetDropdown.classList.remove('show');
    portfolioAssetDropdown.innerHTML = '';

    if(activePortfolioAssetCategory === 'indices' || activePortfolioAssetCategory === 'materias'){
      document.getElementById('portfolioAssetSearchWrap').style.display = 'none';
      renderPortfolioCuratedList(activePortfolioAssetCategory);
      document.getElementById('portfolioCuratedAssetList').style.display = 'flex';
    } else {
      document.getElementById('portfolioCuratedAssetList').style.display = 'none';
      document.getElementById('portfolioAssetSearchWrap').style.display = 'block';
      portfolioAssetInput.placeholder = activePortfolioAssetCategory === 'acciones'
        ? 'Busca una acción para agregar (ej. Apple, Tesla...)'
        : 'Busca un activo para agregar...';
    }
  });
});

function renderPortfolioCuratedList(cat){
  const list = cat === 'indices' ? CURATED_INDICES : CURATED_COMMODITIES;
  const container = document.getElementById('portfolioCuratedAssetList');
  container.innerHTML = '';
  list.forEach(item => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'curated-asset-btn';
    btn.innerHTML = '<span class="curated-asset-emoji">' + item.emoji + '</span><span class="curated-asset-name">' + item.name + '</span>';
    btn.addEventListener('click', () => selectCuratedPendingAsset(item, cat));
    container.appendChild(btn);
  });
}

portfolioAssetInput.addEventListener('input', () => {
  const q = portfolioAssetInput.value.trim();
  clearTimeout(portfolioSearchDebounce);
  if(q.length < 2){ portfolioAssetDropdown.classList.remove('show'); portfolioAssetDropdown.innerHTML = ''; return; }
  portfolioSearchDebounce = setTimeout(() => runPortfolioAssetSearch(q), 320);
});
document.addEventListener('click', (e) => {
  if(!portfolioAssetInput.contains(e.target) && !portfolioAssetDropdown.contains(e.target)){
    portfolioAssetDropdown.classList.remove('show');
  }
});

async function runPortfolioAssetSearch(query){
  if(activePortfolioAssetCategory === 'acciones') return runPortfolioStockSearch(query);
  return runPortfolioCryptoSearch(query);
}

async function runPortfolioCryptoSearch(query){
  if(portfolioSearchAbort) portfolioSearchAbort.abort();
  portfolioSearchAbort = new AbortController();
  portfolioAssetDropdown.innerHTML = '<div class="asset-loading">Buscando…</div>';
  portfolioAssetDropdown.classList.add('show');
  try{
    const res = await fetch(cgUrl('https://api.coingecko.com/api/v3/search?query=' + encodeURIComponent(query)), { signal: portfolioSearchAbort.signal });
    const data = await res.json();
    const coins = (data.coins || []).slice(0, 8);
    if(coins.length === 0){
      portfolioAssetDropdown.innerHTML = '<div class="asset-empty">No se encontraron resultados</div>';
      return;
    }
    portfolioAssetDropdown.innerHTML = '';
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
      opt.addEventListener('click', () => selectPendingAsset(c));
      portfolioAssetDropdown.appendChild(opt);
    });
  } catch(err){
    if(err.name === 'AbortError') return;
    portfolioAssetDropdown.innerHTML = '<div class="asset-empty">No se pudo conectar. Intenta de nuevo.</div>';
  }
}

async function runPortfolioStockSearch(query){
  if(portfolioSearchAbort) portfolioSearchAbort.abort();
  portfolioSearchAbort = new AbortController();
  portfolioAssetDropdown.innerHTML = '<div class="asset-loading">Buscando…</div>';
  portfolioAssetDropdown.classList.add('show');
  try{
    const res = await fetch(tdUrl('https://api.twelvedata.com/symbol_search?symbol=' + encodeURIComponent(query)), { signal: portfolioSearchAbort.signal });
    const data = await res.json();
    let results = (data.data || []).filter(r => r.instrument_type === 'Common Stock' || r.instrument_type === 'ETF' || !r.instrument_type);
    results = results.slice(0, 8);
    if(results.length === 0){
      portfolioAssetDropdown.innerHTML = '<div class="asset-empty">No se encontraron resultados</div>';
      return;
    }
    portfolioAssetDropdown.innerHTML = '';
    results.forEach(r => {
      const opt = document.createElement('div');
      opt.className = 'asset-option';
      const name = document.createElement('span');
      name.className = 'asset-option-name'; name.textContent = r.instrument_name || r.symbol;
      const sym = document.createElement('span');
      sym.className = 'asset-option-sym'; sym.textContent = r.symbol;
      opt.append(name, sym);
      opt.addEventListener('click', () => selectStockPendingAsset(r));
      portfolioAssetDropdown.appendChild(opt);
    });
  } catch(err){
    if(err.name === 'AbortError') return;
    portfolioAssetDropdown.innerHTML = '<div class="asset-empty">No se pudo conectar. Intenta de nuevo.</div>';
  }
}

function selectPendingAsset(coin){
  pendingAsset = { id: coin.id, name: coin.name, symbol: coin.symbol, thumb: coin.thumb };
  portfolioAssetDropdown.classList.remove('show');
  portfolioAssetInput.value = '';
  renderPendingItem();
}

function selectStockPendingAsset(r){
  pendingAsset = { id: 'stock:' + r.symbol, name: r.instrument_name || r.symbol, symbol: r.symbol, thumb: '' };
  portfolioAssetDropdown.classList.remove('show');
  portfolioAssetInput.value = '';
  renderPendingItem();
}

function selectCuratedPendingAsset(item, cat){
  const prefix = cat === 'indices' ? 'idx:' : 'com:';
  pendingAsset = { id: prefix + item.id, name: item.name, symbol: item.symbol, thumb: '', emoji: item.emoji };
  renderPendingItem();
}

function renderPendingItem(){
  if(!pendingAsset){ pendingItemBox.innerHTML = ''; return; }
  const isPlan = selectedPortfolio.mode === 'plan';
  const today = new Date().toISOString().slice(0, 10);
  const iconHtml = pendingAsset.thumb
    ? '<img src="' + escapeHtml(pendingAsset.thumb) + '" alt="">'
    : '<span style="font-size:22px;line-height:1">' + escapeHtml(pendingAsset.emoji || '💼') + '</span>';
  pendingItemBox.innerHTML = `
    <div class="pending-item">
      <div class="pending-item-head">
        ${iconHtml}
        <span>${escapeHtml(pendingAsset.name)} (${escapeHtml(pendingAsset.symbol.toUpperCase())})</span>
      </div>
      <div class="pending-item-fields ${isPlan ? 'single' : ''}">
        ${isPlan
          ? '<input type="number" id="pendingPct" placeholder="% objetivo" min="0" max="100" step="any">'
          : '<input type="number" id="pendingQty" placeholder="Cantidad" step="any"><input type="number" id="pendingBuyPrice" placeholder="Precio de compra (USD)" step="any">'
        }
      </div>
      ${isPlan ? '' : `
      <div class="pending-item-fields single">
        <input type="date" id="pendingDate" value="${today}" max="${today}">
      </div>`}
      <div class="pending-item-actions">
        <button class="pending-confirm" id="pendingConfirmBtn" type="button">Agregar</button>
        <button class="pending-cancel" id="pendingCancelBtn" type="button">Cancelar</button>
      </div>
    </div>`;
  document.getElementById('pendingCancelBtn').addEventListener('click', () => { pendingAsset = null; renderPendingItem(); });
  document.getElementById('pendingConfirmBtn').addEventListener('click', confirmAddItem);
}

async function confirmAddItem(){
  if(!pendingAsset || !selectedPortfolio) return;
  const isPlan = selectedPortfolio.mode === 'plan';
  const payload = {
    portfolio_id: selectedPortfolio.id,
    asset_id: pendingAsset.id,
    asset_name: pendingAsset.name,
    asset_symbol: pendingAsset.symbol,
    asset_thumb: pendingAsset.thumb
  };
  if(isPlan){
    const pct = parseFloat(document.getElementById('pendingPct').value);
    if(!(pct > 0)){ alert('Ingresa un % mayor a 0.'); return; }
    payload.target_pct = pct;
  } else {
    const qty = parseFloat(document.getElementById('pendingQty').value);
    const buyPrice = parseFloat(document.getElementById('pendingBuyPrice').value);
    const dateVal = document.getElementById('pendingDate').value;
    if(!(qty > 0) || !(buyPrice > 0)){ alert('Ingresa cantidad y precio de compra válidos.'); return; }
    payload.quantity = qty;
    payload.buy_price = buyPrice;
    payload.purchased_at = dateVal || new Date().toISOString().slice(0, 10);
  }
  const btn = document.getElementById('pendingConfirmBtn');
  btn.disabled = true;
  try{
    const { error } = await sbClient.from('portfolio_items').insert(payload);
    if(error) throw error;
    pendingAsset = null;
    renderPendingItem();
    await loadPortfolioItems();
  } catch(err){
    alert('No se pudo agregar: ' + friendlyErrMsg(err));
  } finally {
    btn.disabled = false;
  }
}

let livePricesCache = {};
let activeAssetFilter = '';

async function loadPortfolioItems(){
  if(!selectedPortfolio) return;
  const { data, error } = await sbClient.from('portfolio_items').select('*').eq('portfolio_id', selectedPortfolio.id).order('created_at');
  if(error){ console.error(error); return; }
  portfolioItems = data || [];
  activeAssetFilter = '';
  await refreshLivePricesAndRender();
}

async function refreshLivePricesAndRender(){
  const isPlan = selectedPortfolio.mode === 'plan';
  livePricesCache = {};
  if(!isPlan && portfolioItems.length > 0){
    const uniqueIds = [...new Set(portfolioItems.map(i => i.asset_id))];
    const cryptoIds = uniqueIds.filter(id => !id.startsWith('stock:') && !id.startsWith('idx:') && !id.startsWith('com:'));
    const stockIds = uniqueIds.filter(id => id.startsWith('stock:'));
    const idxIds = uniqueIds.filter(id => id.startsWith('idx:'));
    const comIds = uniqueIds.filter(id => id.startsWith('com:'));

    // cripto: un solo batch a CoinGecko (con cambio 24h para el resumen de arriba)
    if(cryptoIds.length > 0){
      try{
        const res = await fetch(cgUrl('https://api.coingecko.com/api/v3/simple/price?ids=' + encodeURIComponent(cryptoIds.join(',')) + '&vs_currencies=usd&include_24hr_change=true'));
        const data = await res.json();
        Object.assign(livePricesCache, data);
      } catch(err){ /* si falla, se muestra solo lo registrado */ }
    }

    // acciones: una consulta por símbolo a Twelve Data
    for(const sid of stockIds){
      const symbol = sid.slice('stock:'.length);
      try{
        const res = await fetch(tdUrl('https://api.twelvedata.com/quote?symbol=' + encodeURIComponent(symbol)));
        const data = await res.json();
        const price = parseFloat(data.close);
        if(!isNaN(price)) livePricesCache[sid] = { usd: price };
      } catch(err){ /* silencioso */ }
    }

    // índices (vía ETF proxy escalado)
    for(const iid of idxIds){
      const curatedId = iid.slice('idx:'.length);
      const item = CURATED_INDICES.find(c => c.id === curatedId);
      if(!item) continue;
      try{
        const res = await fetch(tdUrl('https://api.twelvedata.com/quote?symbol=' + encodeURIComponent(item.proxy)));
        const data = await res.json();
        const proxyPrice = parseFloat(data.close);
        if(!isNaN(proxyPrice)) livePricesCache[iid] = { usd: proxyPrice * item.scale };
      } catch(err){ /* silencioso */ }
    }

    // materias primas (vía ETF proxy escalado)
    for(const cid of comIds){
      const curatedId = cid.slice('com:'.length);
      const item = CURATED_COMMODITIES.find(c => c.id === curatedId);
      if(!item) continue;
      try{
        const res = await fetch(tdUrl('https://api.twelvedata.com/quote?symbol=' + encodeURIComponent(item.proxy)));
        const data = await res.json();
        const proxyPrice = parseFloat(data.close);
        if(!isNaN(proxyPrice)) livePricesCache[cid] = { usd: proxyPrice * item.scale };
      } catch(err){ /* silencioso */ }
    }
  }
  renderPortfolioItems();
  renderPieChart();
  renderSectorBreakdown();
}

function formatDateEs(dateStr){
  try{
    const d = new Date(dateStr + 'T00:00:00');
    return d.toLocaleDateString('es-ES', { day: 'numeric', month: 'short', year: 'numeric' });
  } catch(err){ return dateStr; }
}

function populateAssetFilter(){
  const select = document.getElementById('assetFilterSelect');
  const row = document.getElementById('assetFilterRow');
  row.style.display = portfolioItems.length > 0 ? 'flex' : 'none';
  const uniqueAssets = [];
  const seen = new Set();
  portfolioItems.forEach(i => {
    if(!seen.has(i.asset_id)){ seen.add(i.asset_id); uniqueAssets.push(i); }
  });
  select.innerHTML = '<option value="">Todas las monedas</option>' +
    uniqueAssets.map(a => '<option value="' + a.asset_id + '">' + a.asset_name + ' (' + a.asset_symbol.toUpperCase() + ')</option>').join('');
  if(!seen.has(activeAssetFilter)) activeAssetFilter = '';
  select.value = activeAssetFilter;
}
document.getElementById('assetFilterSelect').addEventListener('change', (e) => {
  activeAssetFilter = e.target.value;
  renderPortfolioItems();
});

function renderPortfolioItems(){
  portfolioItemsEmpty.style.display = portfolioItems.length === 0 ? 'block' : 'none';
  portfolioItemsList.innerHTML = '';
  populateAssetFilter();

  const isPlanCheck = selectedPortfolio.mode === 'plan';
  const avgSimBtn = document.getElementById('openAvgSimBtn');
  avgSimBtn.style.display = (!isPlanCheck && portfolioItems.length > 0) ? 'block' : 'none';
  if(isPlanCheck || portfolioItems.length === 0){
    avgSimOpen = false;
    document.getElementById('avgSimBox').innerHTML = '';
  } else if(avgSimOpen){
    renderAvgSimBox();
  }

  if(portfolioItems.length === 0){
    document.getElementById('portfolioTotals').innerHTML = '';
    return;
  }

  const isPlan = selectedPortfolio.mode === 'plan';
  const filtered = activeAssetFilter ? portfolioItems.filter(i => i.asset_id === activeAssetFilter) : portfolioItems;

  let totalTargetPct = 0;
  let totalInvested = 0, totalCurrentValue = 0, total24hAgoValue = 0;

  if(isPlan){
    filtered.forEach(item => {
      const row = document.createElement('div');
      row.className = 'item-row';
      const img = createAssetIconEl(item.asset_thumb);
      const info = document.createElement('div');
      info.className = 'item-row-info';
      const nameEl = document.createElement('div');
      nameEl.className = 'item-row-name';
      nameEl.textContent = item.asset_name + ' (' + item.asset_symbol.toUpperCase() + ')';
      const subEl = document.createElement('div');
      subEl.className = 'item-row-sub';
      subEl.textContent = 'Objetivo de asignación';

      const valWrap = document.createElement('div');
      valWrap.className = 'item-row-val';
      const mainInput = document.createElement('input');
      mainInput.type = 'number';
      mainInput.className = 'irv-pct-input';
      mainInput.min = '0';
      mainInput.max = '100';
      mainInput.step = 'any';
      totalTargetPct += Number(item.target_pct) || 0;
      mainInput.value = Number(item.target_pct);
      mainInput.addEventListener('change', () => updatePortfolioItemPct(item.id, mainInput.value));
      const pctSign = document.createElement('span');
      pctSign.className = 'irv-main';
      pctSign.style.marginLeft = '2px';
      pctSign.textContent = '%';
      valWrap.append(mainInput, pctSign);

      info.append(nameEl, subEl);

      const delBtn = document.createElement('button');
      delBtn.className = 'item-row-del';
      delBtn.innerHTML = '✕';
      delBtn.addEventListener('click', () => deletePortfolioItem(item.id));

      row.append(img, info, valWrap, delBtn);
      portfolioItemsList.appendChild(row);
    });
  } else {
    // ---- agrupar movimientos por moneda: una sola fila por activo ----
    const groups = {};
    filtered.forEach(item => {
      if(!groups[item.asset_id]){
        groups[item.asset_id] = { id: item.asset_id, name: item.asset_name, symbol: item.asset_symbol, thumb: item.asset_thumb, qty: 0, invested: 0, count: 0 };
      }
      const g = groups[item.asset_id];
      const qty = Number(item.quantity) || 0;
      const buyPrice = Number(item.buy_price) || 0;
      g.qty += qty;
      g.invested += qty * buyPrice;
      g.count += 1;
      totalInvested += qty * buyPrice;

      const priceData = livePricesCache[item.asset_id];
      const currentPrice = priceData && typeof priceData.usd === 'number' ? priceData.usd : null;
      const itemCurrentValue = currentPrice !== null ? qty * currentPrice : qty * buyPrice;
      totalCurrentValue += itemCurrentValue;
      const change24h = priceData && typeof priceData.usd_24h_change === 'number' ? priceData.usd_24h_change : null;
      total24hAgoValue += change24h !== null ? itemCurrentValue / (1 + change24h / 100) : itemCurrentValue;
    });

    Object.values(groups).forEach(g => {
      const row = document.createElement('div');
      row.className = 'item-row asset-group-row';
      const img = createAssetIconEl(g.thumb);
      const info = document.createElement('div');
      info.className = 'item-row-info';
      const nameEl = document.createElement('div');
      nameEl.className = 'item-row-name';
      nameEl.textContent = g.name + ' (' + g.symbol.toUpperCase() + ')';
      const subEl = document.createElement('div');
      subEl.className = 'item-row-sub';
      subEl.textContent = formatPrice(g.qty) + ' · ' + g.count + (g.count === 1 ? ' compra' : ' compras') + ' · ver detalle ›';

      const valWrap = document.createElement('div');
      valWrap.className = 'item-row-val';
      const mainEl = document.createElement('div');
      mainEl.className = 'irv-main';
      const subValEl = document.createElement('div');
      subValEl.className = 'irv-sub';

      const priceData = livePricesCache[g.id];
      const currentPrice = priceData && typeof priceData.usd === 'number' ? priceData.usd : null;
      if(currentPrice !== null){
        const currentValue = g.qty * currentPrice;
        const gain = currentValue - g.invested;
        const gainPct = g.invested > 0 ? (gain / g.invested) * 100 : 0;
        mainEl.textContent = '$' + currentValue.toLocaleString('es-ES', {minimumFractionDigits:2, maximumFractionDigits:2});
        subValEl.textContent = (gain >= 0 ? '+' : '-') + '$' + numES(Math.abs(gain), 2) + ' (' + (gainPct >= 0 ? '+' : '') + numES(gainPct, 1) + '%)';
        subValEl.classList.add(gain >= 0 ? 'pos' : 'neg');
      } else {
        mainEl.textContent = '$' + numES(g.invested, 2);
        subValEl.textContent = 'Sin precio en vivo';
      }

      info.append(nameEl, subEl);
      valWrap.append(mainEl, subValEl);
      row.append(img, info, valWrap);
      row.style.cursor = 'pointer';
      row.addEventListener('click', () => openAssetDetailModal(g.id));
      portfolioItemsList.appendChild(row);
    });
  }

  renderPortfolioTotals(isPlan, totalTargetPct, totalInvested, totalCurrentValue, total24hAgoValue);
}

function showPfTooltip(tooltipEl, containerEl, html, clientX, clientY){
  tooltipEl.innerHTML = html;
  tooltipEl.classList.add('show');
  const containerRect = containerEl.getBoundingClientRect();
  let left = clientX - containerRect.left + 14;
  let top = clientY - containerRect.top + 14;
  const tw = tooltipEl.offsetWidth, th = tooltipEl.offsetHeight;
  if(left + tw > containerRect.width) left = clientX - containerRect.left - tw - 14;
  if(top + th > containerRect.height) top = clientY - containerRect.top - th - 14;
  if(left < 4) left = 4;
  if(top < 4) top = 4;
  tooltipEl.style.left = left + 'px';
  tooltipEl.style.top = top + 'px';
}
function hidePfTooltip(tooltipEl){ tooltipEl.classList.remove('show'); }

function renderPieChart(){
  const section = document.getElementById('pieChartSection');
  if(!selectedPortfolio || portfolioItems.length === 0){ section.innerHTML = ''; return; }
  const isPlan = selectedPortfolio.mode === 'plan';
  const colors = ['#ff2f4f','#f0b23d','#2ecc71','#4a9eff','#c77dff','#ff7ab6','#ffd166','#06d6a0'];

  const groups = {};
  portfolioItems.forEach(item => {
    if(!groups[item.asset_id]) groups[item.asset_id] = { name: item.asset_name, symbol: item.asset_symbol, value: 0 };
    if(isPlan){
      groups[item.asset_id].value += Number(item.target_pct) || 0;
    } else {
      const priceData = livePricesCache[item.asset_id];
      const currentPrice = priceData && typeof priceData.usd === 'number' ? priceData.usd : Number(item.buy_price);
      groups[item.asset_id].value += Number(item.quantity) * currentPrice;
    }
  });

  const entries = Object.values(groups);
  const total = entries.reduce((s, e) => s + e.value, 0);
  if(total <= 0){ section.innerHTML = ''; return; }

  let acc = 0;
  const slices = entries.map((e, idx) => {
    const startPct = (acc / total) * 100;
    acc += e.value;
    const endPct = (acc / total) * 100;
    const pct = (e.value / total) * 100;
    return { name: e.name, symbol: e.symbol, value: e.value, pct, startPct, endPct, color: colors[idx % colors.length] };
  });

  const stops = slices.map(s => s.color + ' ' + s.startPct + '% ' + s.endPct + '%').join(', ');
  const legend = slices.map((s, idx) => {
    return '<div class="pie-legend-row" data-slice-idx="' + idx + '"><span class="pie-legend-dot" style="background:' + s.color + '"></span>' + escapeHtml(s.name) + ' (' + escapeHtml(s.symbol.toUpperCase()) + ')<b>' + numES(s.pct, 1) + '%</b></div>';
  }).join('');

  section.innerHTML =
    '<div class="pie-section" id="pieSectionBox">' +
      '<div class="pie-chart" id="pieChartCanvas" style="background:conic-gradient(' + stops + ')"></div>' +
      '<div class="pie-legend">' + legend + '</div>' +
      '<div class="pf-tooltip" id="pieTooltip"></div>' +
    '</div>';

  const box = document.getElementById('pieSectionBox');
  const canvas = document.getElementById('pieChartCanvas');
  const tooltip = document.getElementById('pieTooltip');

  function tooltipHtmlFor(s){
    return '<div class="pf-tooltip-title"><span class="pf-tooltip-dot" style="background:' + s.color + '"></span>' + escapeHtml(s.name) + ' (' + escapeHtml(s.symbol.toUpperCase()) + ')</div>' +
      '<div class="pf-tooltip-row"><span>% del portafolio</span><b>' + numES(s.pct, 1) + '%</b></div>' +
      (isPlan ? '' : '<div class="pf-tooltip-row"><span>Valor</span><b>$' + s.value.toLocaleString('es-ES', { minimumFractionDigits: 2, maximumFractionDigits: 2 }) + '</b></div>');
  }

  function sliceAtClientPoint(clientX, clientY){
    const rect = canvas.getBoundingClientRect();
    const cx = rect.left + rect.width / 2, cy = rect.top + rect.height / 2;
    const dx = clientX - cx, dy = clientY - cy;
    const dist = Math.sqrt(dx * dx + dy * dy);
    const outerR = rect.width / 2;
    const innerR = outerR * (35 / 55); // el hueco de la dona (::after inset:20px sobre una caja de 110px) deja un radio interno de 35 dentro de un radio externo de 55
    if(dist > outerR || dist < innerR) return null;
    let angleDeg = Math.atan2(dx, -dy) * 180 / Math.PI; // 0° arriba (12 en punto), aumenta en sentido horario — igual que conic-gradient
    if(angleDeg < 0) angleDeg += 360;
    const pct = (angleDeg / 360) * 100;
    return slices.find(s => pct >= s.startPct && pct < s.endPct) || null;
  }

  canvas.addEventListener('mousemove', (e) => {
    const s = sliceAtClientPoint(e.clientX, e.clientY);
    if(!s){ hidePfTooltip(tooltip); return; }
    showPfTooltip(tooltip, box, tooltipHtmlFor(s), e.clientX, e.clientY);
  });
  canvas.addEventListener('mouseleave', () => hidePfTooltip(tooltip));
  canvas.addEventListener('click', (e) => {
    const s = sliceAtClientPoint(e.clientX, e.clientY);
    if(!s){ hidePfTooltip(tooltip); return; }
    showPfTooltip(tooltip, box, tooltipHtmlFor(s), e.clientX, e.clientY);
  });

  box.querySelectorAll('.pie-legend-row').forEach(row => {
    const s = slices[parseInt(row.dataset.sliceIdx, 10)];
    row.addEventListener('mouseenter', (e) => showPfTooltip(tooltip, box, tooltipHtmlFor(s), e.clientX, e.clientY));
    row.addEventListener('mousemove', (e) => showPfTooltip(tooltip, box, tooltipHtmlFor(s), e.clientX, e.clientY));
    row.addEventListener('mouseleave', () => hidePfTooltip(tooltip));
    row.addEventListener('click', (e) => showPfTooltip(tooltip, box, tooltipHtmlFor(s), e.clientX, e.clientY));
  });

  if(pieOutsideClickHandler) document.removeEventListener('click', pieOutsideClickHandler);
  pieOutsideClickHandler = (e) => { if(!box.contains(e.target)) hidePfTooltip(tooltip); };
  document.addEventListener('click', pieOutsideClickHandler);
}
let pieOutsideClickHandler = null;

/* ---- diversificación por sector (L1, DeFi, Stablecoin, Memecoin, Tradicional, Otras) ---- */
const SECTOR_MAP = {
  // Layer 1
  bitcoin: 'l1', ethereum: 'l1', solana: 'l1', cardano: 'l1', polkadot: 'l1', 'avalanche-2': 'l1',
  binancecoin: 'l1', tron: 'l1', near: 'l1', cosmos: 'l1', algorand: 'l1', ripple: 'l1',
  litecoin: 'l1', 'bitcoin-cash': 'l1', stellar: 'l1', 'hedera-hashgraph': 'l1',
  'internet-computer': 'l1', aptos: 'l1', sui: 'l1', 'the-open-network': 'l1', kaspa: 'l1',
  // Layer 2
  'matic-network': 'l2', arbitrum: 'l2', optimism: 'l2', starknet: 'l2', 'immutable-x': 'l2', mantle: 'l2',
  // Stablecoins
  tether: 'stable', 'usd-coin': 'stable', dai: 'stable', 'binance-usd': 'stable',
  'true-usd': 'stable', 'first-digital-usd': 'stable', 'paypal-usd': 'stable', 'usds': 'stable',
  // DeFi
  uniswap: 'defi', aave: 'defi', 'curve-dao-token': 'defi', maker: 'defi',
  'compound-governance-token': 'defi', 'havven': 'defi', 'lido-dao': 'defi',
  'pancakeswap-token': 'defi', 'the-graph': 'defi', chainlink: 'defi', 'injective-protocol': 'defi',
  'jupiter-exchange-solana': 'defi', 'raydium': 'defi', 'orca': 'defi', '1inch': 'defi', 'sushi': 'defi',
  'dodo': 'defi', 'gmx': 'defi', 'dydx': 'defi', 'jito-governance-token': 'defi',
  // Memecoins — esta lista se va a quedar corta siempre (nace una memecoin nueva todos los días),
  // así que si falta alguna, se agrega apenas se reporte
  dogecoin: 'meme', 'shiba-inu': 'meme', pepe: 'meme', floki: 'meme', bonk: 'meme',
  'dogwifcoin': 'meme', 'book-of-meme': 'meme', popcat: 'meme', 'based-brett': 'meme',
  ponke: 'meme', retardio: 'meme', 'mog-coin': 'meme', 'cat-in-a-dogs-world': 'meme',
  'peanut-the-squirrel': 'meme', 'gigachad-2': 'meme', 'myro': 'meme', 'wen-4': 'meme',
  'act-i-the-ai-prophecy': 'meme', 'fartcoin': 'meme', 'goatseus-maximus': 'meme',
  'ai-companions': 'meme', 'spx6900': 'meme', 'turbo': 'meme', 'brett-2': 'meme'
};
const SECTOR_INFO = {
  l1: { label: '⛓️ Layer 1', color: '#4a9eff' },
  l2: { label: '🧩 Layer 2', color: '#c77dff' },
  defi: { label: '🏦 DeFi', color: '#f0b23d' },
  stable: { label: '💵 Stablecoin', color: '#2ecc71' },
  meme: { label: '🐸 Memecoin', color: '#ff7ab6' },
  trad: { label: '📈 Tradicional', color: '#ffd166' },
  other: { label: '❓ Otras', color: '#847e93' }
};

function classifySector(assetId){
  if(assetId.startsWith('stock:') || assetId.startsWith('idx:') || assetId.startsWith('com:')) return 'trad';
  return SECTOR_MAP[assetId] || 'other';
}

function renderSectorBreakdown(){
  const section = document.getElementById('sectorBreakdownSection');
  if(!selectedPortfolio || portfolioItems.length === 0){ section.innerHTML = ''; return; }
  const isPlan = selectedPortfolio.mode === 'plan';

  // primero se agrupa por moneda (un activo puede tener varios movimientos/compras) y luego esos
  // grupos se suman por sector, para poder mostrar en el tooltip qué monedas exactas componen cada
  // segmento de la barra sin listar la misma moneda repetida
  const coinGroups = {};
  portfolioItems.forEach(item => {
    if(!coinGroups[item.asset_id]) coinGroups[item.asset_id] = { name: item.asset_name, symbol: item.asset_symbol, value: 0, sector: classifySector(item.asset_id) };
    if(isPlan){
      coinGroups[item.asset_id].value += Number(item.target_pct) || 0;
    } else {
      const priceData = livePricesCache[item.asset_id];
      const currentPrice = priceData && typeof priceData.usd === 'number' ? priceData.usd : Number(item.buy_price);
      coinGroups[item.asset_id].value += Number(item.quantity) * currentPrice;
    }
  });
  const coins = Object.values(coinGroups);

  const sectorTotals = {};
  coins.forEach(c => { sectorTotals[c.sector] = (sectorTotals[c.sector] || 0) + c.value; });

  const total = Object.values(sectorTotals).reduce((s, v) => s + v, 0);
  if(total <= 0){ section.innerHTML = ''; return; }

  // orden fijo para que la barra no "baile" de posición cada vez que se recalcula
  const sectorOrder = ['l1', 'l2', 'defi', 'stable', 'meme', 'trad', 'other'];
  const present = sectorOrder.filter(s => sectorTotals[s] > 0);

  const bar = present.map(s => {
    const pct = (sectorTotals[s] / total) * 100;
    return '<div class="sector-bar-seg" data-sector="' + s + '" style="width:' + pct + '%;background:' + SECTOR_INFO[s].color + '"></div>';
  }).join('');

  const legend = present.map(s => {
    const pct = (sectorTotals[s] / total) * 100;
    return '<div class="sector-legend-row" data-sector="' + s + '"><span class="sector-legend-dot" style="background:' + SECTOR_INFO[s].color + '"></span>' + SECTOR_INFO[s].label + '<b>' + numES(pct, 1) + '%</b></div>';
  }).join('');

  section.innerHTML =
    '<div class="sector-section" id="sectorSectionBox">' +
      '<div class="sector-section-title">🗂️ Diversificación por sector</div>' +
      '<div class="sector-bar">' + bar + '</div>' +
      '<div class="sector-legend">' + legend + '</div>' +
      '<div class="pf-tooltip" id="sectorTooltip"></div>' +
    '</div>';

  const box = document.getElementById('sectorSectionBox');
  const tooltip = document.getElementById('sectorTooltip');

  function tooltipHtmlFor(sectorKey){
    const info = SECTOR_INFO[sectorKey];
    const sectorTotal = sectorTotals[sectorKey];
    const sectorCoins = coins.filter(c => c.sector === sectorKey).sort((a, b) => b.value - a.value);
    const rows = sectorCoins.map(c => {
      const coinPct = (c.value / sectorTotal) * 100;
      return '<div class="pf-tooltip-row"><span>' + escapeHtml(c.name) + ' (' + escapeHtml(c.symbol.toUpperCase()) + ')</span><b>' + numES(coinPct, 1) + '%</b></div>';
    }).join('');
    return '<div class="pf-tooltip-title">' + info.label + '<span style="margin-left:auto;color:var(--muted2);font-weight:400">' + numES((sectorTotal / total) * 100, 1) + '%</span></div>' + rows;
  }

  box.querySelectorAll('.sector-bar-seg, .sector-legend-row').forEach(el => {
    const sectorKey = el.dataset.sector;
    el.addEventListener('mouseenter', (e) => showPfTooltip(tooltip, box, tooltipHtmlFor(sectorKey), e.clientX, e.clientY));
    el.addEventListener('mousemove', (e) => showPfTooltip(tooltip, box, tooltipHtmlFor(sectorKey), e.clientX, e.clientY));
    el.addEventListener('mouseleave', () => hidePfTooltip(tooltip));
    el.addEventListener('click', (e) => showPfTooltip(tooltip, box, tooltipHtmlFor(sectorKey), e.clientX, e.clientY));
  });

  if(sectorOutsideClickHandler) document.removeEventListener('click', sectorOutsideClickHandler);
  sectorOutsideClickHandler = (e) => { if(!box.contains(e.target)) hidePfTooltip(tooltip); };
  document.addEventListener('click', sectorOutsideClickHandler);
}
let sectorOutsideClickHandler = null;

async function updatePortfolioItemPct(id, newValue){
  const pct = parseFloat(String(newValue).replace(',', '.'));
  if(!isFinite(pct) || pct < 0){ await loadPortfolioItems(); return; } // valor inválido, se restaura el que había
  const { error } = await sbClient.from('portfolio_items').update({ target_pct: pct }).eq('id', id);
  if(error){ alert('No se pudo actualizar el %: ' + friendlyErrMsg(error)); return; }
  await loadPortfolioItems();
}

async function updatePortfolioMovement(id, qtyRaw, priceRaw, dateRaw){
  const qty = parseFloat(String(qtyRaw).replace(',', '.'));
  const price = parseFloat(String(priceRaw).replace(',', '.'));
  if(!isFinite(qty) || qty <= 0 || !isFinite(price) || price < 0){
    alert('Revisa la cantidad y el precio — deben ser números válidos.');
    return;
  }
  const payload = { quantity: qty, buy_price: price };
  if(dateRaw) payload.purchased_at = dateRaw;
  const { error } = await sbClient.from('portfolio_items').update(payload).eq('id', id);
  if(error){ alert('No se pudo actualizar la compra: ' + friendlyErrMsg(error)); return; }
  editingMovementId = null;
  await loadPortfolioItems();
  if(currentDetailAssetId) renderAssetDetail();
}

async function deletePortfolioItem(id){
  const { error } = await sbClient.from('portfolio_items').delete().eq('id', id);
  if(error){ alert('No se pudo eliminar: ' + friendlyErrMsg(error)); return; }
  await loadPortfolioItems();
}

/* ========= SIMULADOR DE COSTO PROMEDIO (no guarda nada) ========= */
/* ========= DETALLE DE ACTIVO (movimientos individuales) ========= */
const assetDetailModal = document.getElementById('assetDetailModal');
const assetDetailPanel = assetDetailModal.querySelector('.modal-panel');
const closeAssetDetail = document.getElementById('closeAssetDetail');
let currentDetailAssetId = null;
let editingMovementId = null;
let addMovOpen = false;

function openAssetDetailModal(assetId){
  currentDetailAssetId = assetId;
  addMovOpen = false;
  // Intercambio visual directo (sin pasar por closeModalGeneric/openModalGeneric) para no
  // disparar dos veces la navegación de historial (history.back + pushState) casi al mismo
  // tiempo, lo que producía una condición de carrera y cerraba el modal recién abierto.
  portfolioModal.classList.remove('open');
  assetDetailModal.classList.add('open');
  activeModalPanel = assetDetailPanel;
  renderAssetDetail();
  setTimeout(() => { closeAssetDetail.focus(); }, 60);
}
function closeAssetDetailModal(){
  assetDetailModal.classList.remove('open');
  currentDetailAssetId = null;
  editingMovementId = null;
  addMovOpen = false;
  portfolioModal.classList.add('open');
  activeModalPanel = portfolioPanel;
}
closeAssetDetail.addEventListener('click', closeAssetDetailModal);
assetDetailModal.addEventListener('click', (e) => { if(e.target === assetDetailModal) closeAssetDetailModal(); });

document.getElementById('openAddMovBtn').addEventListener('click', () => {
  addMovOpen = !addMovOpen;
  renderAddMovBox();
});
function renderAddMovBox(){
  const box = document.getElementById('addMovBox');
  if(!addMovOpen){ box.innerHTML = ''; return; }
  const today = new Date().toISOString().slice(0, 10);
  box.innerHTML = `
    <div class="pending-item">
      <div class="pending-item-fields">
        <input type="number" id="addMovQty" placeholder="Cantidad" step="any">
        <input type="number" id="addMovPrice" placeholder="Precio de compra (USD)" step="any">
      </div>
      <div class="pending-item-fields single">
        <input type="date" id="addMovDate" value="${today}" max="${today}">
      </div>
      <div class="pending-item-actions">
        <button class="pending-confirm" id="addMovConfirmBtn" type="button">Agregar compra</button>
        <button class="pending-cancel" id="addMovCancelBtn" type="button">Cancelar</button>
      </div>
    </div>`;
  document.getElementById('addMovCancelBtn').addEventListener('click', () => { addMovOpen = false; renderAddMovBox(); });
  document.getElementById('addMovConfirmBtn').addEventListener('click', confirmAddMovement);
}
async function confirmAddMovement(){
  if(!currentDetailAssetId || !selectedPortfolio) return;
  const first = portfolioItems.find(i => i.asset_id === currentDetailAssetId);
  if(!first) return;
  const qty = parseFloat(document.getElementById('addMovQty').value);
  const buyPrice = parseFloat(document.getElementById('addMovPrice').value);
  const dateVal = document.getElementById('addMovDate').value;
  if(!(qty > 0) || !(buyPrice > 0)){ alert('Ingresa cantidad y precio de compra válidos.'); return; }
  const btn = document.getElementById('addMovConfirmBtn');
  btn.disabled = true;
  try{
    const { error } = await sbClient.from('portfolio_items').insert({
      portfolio_id: selectedPortfolio.id,
      asset_id: first.asset_id,
      asset_name: first.asset_name,
      asset_symbol: first.asset_symbol,
      asset_thumb: first.asset_thumb,
      quantity: qty,
      buy_price: buyPrice,
      purchased_at: dateVal || new Date().toISOString().slice(0, 10),
    });
    if(error) throw error;
    addMovOpen = false;
    renderAddMovBox();
    await loadPortfolioItems();
    renderAssetDetail();
  } catch(err){
    alert('No se pudo agregar: ' + friendlyErrMsg(err));
  } finally {
    btn.disabled = false;
  }
}

function renderAssetDetail(){
  if(!currentDetailAssetId) return;
  const movements = portfolioItems
    .filter(i => i.asset_id === currentDetailAssetId)
    .sort((a, b) => new Date(a.purchased_at || a.created_at) - new Date(b.purchased_at || b.created_at));

  if(movements.length === 0){ closeAssetDetailModal(); return; }
  const first = movements[0];
  document.getElementById('assetDetailTitleEl').textContent = first.asset_name + ' (' + first.asset_symbol.toUpperCase() + ')';

  let totalQty = 0, totalInvested = 0;
  movements.forEach(m => {
    totalQty += Number(m.quantity) || 0;
    totalInvested += (Number(m.quantity) || 0) * (Number(m.buy_price) || 0);
  });
  const avgCost = totalQty > 0 ? totalInvested / totalQty : 0;
  const priceData = livePricesCache[currentDetailAssetId];
  const currentPrice = priceData && typeof priceData.usd === 'number' ? priceData.usd : null;
  const currentValue = currentPrice !== null ? totalQty * currentPrice : totalInvested;
  const gain = currentValue - totalInvested;
  const gainPct = totalInvested > 0 ? (gain / totalInvested) * 100 : 0;

  document.getElementById('assetDetailSummary').innerHTML =
    '<div class="summary-grid">' +
      '<div class="sum-row"><span class="s-label">Cantidad total</span><span class="s-val">' + formatPrice(totalQty) + '</span></div>' +
      '<div class="sum-row"><span class="s-label">Costo promedio</span><span class="s-val">$' + avgCost.toLocaleString('es-ES', {minimumFractionDigits:2, maximumFractionDigits:8}) + '</span></div>' +
      '<div class="sum-row"><span class="s-label">Total invertido</span><span class="s-val">$' + totalInvested.toLocaleString('es-ES', {minimumFractionDigits:2, maximumFractionDigits:2}) + '</span></div>' +
      '<div class="sum-row"><span class="s-label">Valor actual</span><span class="s-val">$' + currentValue.toLocaleString('es-ES', {minimumFractionDigits:2, maximumFractionDigits:2}) + '</span></div>' +
      '<div class="sum-row full"><span class="s-label">Ganancia / Pérdida total</span><span class="s-val ' + (gain >= 0 ? 'pos' : 'neg') + '">' + (gain >= 0 ? '+' : '-') + '$' + numES(Math.abs(gain), 2) + ' (' + (gainPct >= 0 ? '+' : '') + numES(gainPct, 1) + '%)</span></div>' +
    '</div>';

  const list = document.getElementById('assetDetailMovements');
  list.innerHTML = '';
  const titleEl = document.createElement('div');
  titleEl.className = 'summary-title';
  titleEl.style.marginTop = '18px';
  titleEl.textContent = 'Movimientos individuales (' + movements.length + ')';
  list.appendChild(titleEl);

  movements.forEach(m => {
    const invested = (Number(m.quantity) || 0) * (Number(m.buy_price) || 0);
    const row = document.createElement('div');
    row.className = 'item-row';

    if(editingMovementId === m.id){
      row.style.cssText = 'flex-direction:column;align-items:stretch;gap:8px';
      row.innerHTML = `
        <div class="pending-item-fields">
          <input type="number" id="editMovQty" placeholder="Cantidad" step="any" value="${m.quantity}">
          <input type="number" id="editMovPrice" placeholder="Precio de compra (USD)" step="any" value="${m.buy_price}">
        </div>
        <div class="pending-item-fields single">
          <input type="date" id="editMovDate" value="${m.purchased_at ? String(m.purchased_at).slice(0,10) : ''}" max="${new Date().toISOString().slice(0,10)}">
        </div>
        <div class="pending-item-actions">
          <button class="pending-confirm" id="editMovSaveBtn" type="button">Guardar</button>
          <button class="pending-cancel" id="editMovCancelBtn" type="button">Cancelar</button>
        </div>
      `;
      list.appendChild(row);
      document.getElementById('editMovSaveBtn').addEventListener('click', async () => {
        await updatePortfolioMovement(m.id, document.getElementById('editMovQty').value, document.getElementById('editMovPrice').value, document.getElementById('editMovDate').value);
      });
      document.getElementById('editMovCancelBtn').addEventListener('click', () => {
        editingMovementId = null;
        renderAssetDetail();
      });
      return;
    }

    const info = document.createElement('div');
    info.className = 'item-row-info';
    const nameEl = document.createElement('div');
    nameEl.className = 'item-row-name';
    nameEl.textContent = formatPrice(Number(m.quantity)) + ' ' + m.asset_symbol.toUpperCase();
    const subEl = document.createElement('div');
    subEl.className = 'item-row-sub';
    subEl.textContent = 'compra $' + m.buy_price + (m.purchased_at ? ' · ' + formatDateEs(m.purchased_at) : '');
    info.append(nameEl, subEl);

    const valWrap = document.createElement('div');
    valWrap.className = 'item-row-val';
    const mainEl = document.createElement('div');
    mainEl.className = 'irv-main';
    mainEl.textContent = '$' + numES(invested, 2);
    valWrap.appendChild(mainEl);

    const editBtn = document.createElement('button');
    editBtn.className = 'item-row-del';
    editBtn.innerHTML = '✏️';
    editBtn.title = 'Editar esta compra';
    editBtn.addEventListener('click', () => {
      editingMovementId = m.id;
      renderAssetDetail();
    });

    const delBtn = document.createElement('button');
    delBtn.className = 'item-row-del';
    delBtn.innerHTML = '✕';
    delBtn.addEventListener('click', async () => {
      await deletePortfolioItem(m.id);
      if(currentDetailAssetId) renderAssetDetail();
    });

    row.append(info, valWrap, editBtn, delBtn);
    list.appendChild(row);
  });
}

document.getElementById('copyAssetDetailBtn').addEventListener('click', () => {
  if(!currentDetailAssetId || !selectedPortfolio) return;
  const movements = portfolioItems.filter(i => i.asset_id === currentDetailAssetId);
  if(movements.length === 0) return;
  const first = movements[0];
  const lines = [];
  lines.push('SKILLCASH · Movimientos de ' + first.asset_name + ' (' + first.asset_symbol.toUpperCase() + ')');
  lines.push('Portafolio: ' + selectedPortfolio.name);
  lines.push('Fecha de exportación: ' + new Date().toLocaleDateString('es-ES', { day: 'numeric', month: 'long', year: 'numeric' }));
  lines.push('—');
  movements.forEach((m, idx) => {
    lines.push((idx + 1) + '. Cantidad: ' + formatPrice(Number(m.quantity)) + ' · Precio: $' + m.buy_price + ' · Fecha: ' + (m.purchased_at ? formatDateEs(m.purchased_at) : 'sin fecha'));
  });
  lines.push('—');
  lines.push('Generado desde el Simulador de Portafolio de SkillCash.');

  navigator.clipboard.writeText(lines.join('\n')).then(() => {
    const btn = document.getElementById('copyAssetDetailBtn');
    const original = btn.innerHTML;
    btn.innerHTML = '✓ Copiado';
    btn.classList.add('copied');
    setTimeout(() => { btn.innerHTML = original; btn.classList.remove('copied'); }, 1800);
  }).catch(() => { alert('No se pudo copiar. Intenta de nuevo.'); });
});

function getPortfolioAssetGroups(){
  const groups = {};
  portfolioItems.forEach(item => {
    if(!groups[item.asset_id]){
      groups[item.asset_id] = { id: item.asset_id, name: item.asset_name, symbol: item.asset_symbol, thumb: item.asset_thumb, qty: 0, invested: 0 };
    }
    const g = groups[item.asset_id];
    g.qty += Number(item.quantity) || 0;
    g.invested += (Number(item.quantity) || 0) * (Number(item.buy_price) || 0);
  });
  Object.values(groups).forEach(g => { g.avgCost = g.qty > 0 ? g.invested / g.qty : 0; });
  return groups;
}

let avgSimOpen = false;

document.getElementById('openAvgSimBtn').addEventListener('click', () => {
  avgSimOpen = !avgSimOpen;
  if(avgSimOpen) renderAvgSimBox();
  else document.getElementById('avgSimBox').innerHTML = '';
});

function renderAvgSimBox(){
  const groups = getPortfolioAssetGroups();
  const assets = Object.values(groups);
  if(assets.length === 0){ document.getElementById('avgSimBox').innerHTML = ''; return; }

  const optionsHtml = assets.map(a =>
    '<option value="' + escapeHtml(a.id) + '">' + escapeHtml(a.name) + ' (' + escapeHtml(a.symbol.toUpperCase()) + ')</option>'
  ).join('');

  document.getElementById('avgSimBox').innerHTML = `
    <div class="avg-sim-box">
      <div class="avg-sim-title">🧮 Simulación — no se guarda, es solo una vista previa</div>
      <select class="avg-sim-select" id="avgSimAsset">${optionsHtml}</select>
      <div class="avg-sim-current" id="avgSimCurrent"></div>
      <div class="avg-sim-fields">
        <div>
          <label class="avg-sim-label" for="avgSimQty" id="avgSimQtyLabel">Cantidad que vas a comprar</label>
          <input type="number" id="avgSimQty" placeholder="Ej: 0.05" step="any">
        </div>
        <div>
          <label class="avg-sim-label" for="avgSimPrice" id="avgSimPriceLabel">Precio de compra por unidad (USD)</label>
          <input type="number" id="avgSimPrice" placeholder="Ej: 65,000" step="any">
        </div>
      </div>
      <div class="avg-sim-actions">
        <button class="a-btn" id="avgSimCalcBtn" type="button">Calcular nuevo costo promedio</button>
      </div>
      <div class="avg-sim-result" id="avgSimResult"></div>
    </div>`;

  const select = document.getElementById('avgSimAsset');
  function updateCurrentLabel(){
    const g = groups[select.value];
    document.getElementById('avgSimCurrent').innerHTML =
      'Ahora tienes <b>' + formatPrice(g.qty) + '</b> ' + g.symbol.toUpperCase() +
      ' con un costo promedio de <b>$' + g.avgCost.toLocaleString('es-ES', {minimumFractionDigits:2, maximumFractionDigits:8}) + '</b>.';
    document.getElementById('avgSimQtyLabel').textContent = 'Cantidad de ' + g.symbol.toUpperCase() + ' que vas a comprar';
    document.getElementById('avgSimPriceLabel').textContent = 'Precio de compra por ' + g.symbol.toUpperCase() + ' (USD)';
    document.getElementById('avgSimResult').classList.remove('show');
    const priceInput = document.getElementById('avgSimPrice');
    const liveData = livePricesCache[select.value];
    if(liveData && typeof liveData.usd === 'number' && !priceInput.value){
      priceInput.value = liveData.usd;
    }
  }
  select.addEventListener('change', updateCurrentLabel);
  updateCurrentLabel();

  document.getElementById('avgSimCalcBtn').addEventListener('click', () => {
    const g = groups[select.value];
    const newQty = parseFloat(document.getElementById('avgSimQty').value);
    const newPrice = parseFloat(document.getElementById('avgSimPrice').value);
    const resultEl = document.getElementById('avgSimResult');
    if(!(newQty > 0) || !(newPrice > 0)){
      resultEl.innerHTML = '<div class="avg-sim-result-row" style="color:var(--red)">Ingresa una cantidad y un precio válidos.</div>';
      resultEl.classList.add('show');
      return;
    }
    const totalQty = g.qty + newQty;
    const totalInvested = g.invested + (newQty * newPrice);
    const newAvgCost = totalQty > 0 ? totalInvested / totalQty : 0;
    const change = g.avgCost > 0 ? ((newAvgCost - g.avgCost) / g.avgCost) * 100 : 0;

    resultEl.innerHTML =
      '<div class="avg-sim-result-row"><span>Costo promedio actual</span><b>$' + g.avgCost.toLocaleString('es-ES', {minimumFractionDigits:2, maximumFractionDigits:8}) + '</b></div>' +
      '<div class="avg-sim-result-row"><span>Costo promedio si compras</span><b>$' + newAvgCost.toLocaleString('es-ES', {minimumFractionDigits:2, maximumFractionDigits:8}) + '</b></div>' +
      '<div class="avg-sim-result-row"><span>Cambio</span><b>' + (change >= 0 ? '+' : '') + numES(change, 2) + '%</b></div>' +
      '<div class="avg-sim-result-row"><span>Cantidad total después</span><b>' + formatPrice(totalQty) + ' ' + g.symbol.toUpperCase() + '</b></div>' +
      '<div class="avg-sim-result-row"><span>Total invertido después</span><b>$' + totalInvested.toLocaleString('es-ES', {minimumFractionDigits:2, maximumFractionDigits:2}) + '</b></div>';
    resultEl.classList.add('show');
  });
}

function renderPortfolioTotals(isPlan, totalTargetPct, totalInvested, totalCurrentValue, total24hAgoValue){
  const totalsEl = document.getElementById('portfolioTotals');
  if(isPlan){
    const over = totalTargetPct > 100;
    const colors = ['#ff2f4f','#f0b23d','#2ecc71','#4a9eff','#c77dff','#ff7ab6'];
    let segs = '';
    portfolioItems.forEach((item, idx) => {
      const w = totalTargetPct > 0 ? (Number(item.target_pct) / Math.max(totalTargetPct, 100)) * 100 : 0;
      segs += '<div class="alloc-bar-seg" style="width:' + w + '%;background:' + colors[idx % colors.length] + '"></div>';
    });
    totalsEl.innerHTML =
      '<div class="alloc-bar-wrap">' +
        '<div class="alloc-bar">' + segs + '</div>' +
        '<div class="alloc-bar-label ' + (over ? 'over' : (totalTargetPct === 100 ? 'ok' : '')) + '">' +
          '<span>Asignado</span><b>' + numES(totalTargetPct, 1) + '%</b>' +
        '</div>' +
      '</div>' +
      (over ? '<div class="alloc-over-warning"><span class="icon">⚠️</span><span>La suma pasa de <b>100%</b> (' + numES(totalTargetPct, 1) + '%) — edita los números de la lista de abajo para corregirlo.</span></div>' : '');
  } else {
    const gain = totalCurrentValue - totalInvested;
    const gainPct = totalInvested > 0 ? (gain / totalInvested) * 100 : 0;
    const change24h = totalCurrentValue - total24hAgoValue;
    const change24hPct = total24hAgoValue > 0 ? (change24h / total24hAgoValue) * 100 : 0;
    const has24h = total24hAgoValue > 0;
    totalsEl.innerHTML =
      '<div class="pf-headline">' +
        '<div class="pf-headline-label">Valor actual del portafolio</div>' +
        '<div class="pf-headline-value">$' + totalCurrentValue.toLocaleString('es-ES',{minimumFractionDigits:2,maximumFractionDigits:2}) + '</div>' +
        '<div class="pf-headline-chips">' +
          (has24h ? '<span class="pf-headline-chip ' + (change24h >= 0 ? 'pos' : 'neg') + '">24h: ' + (change24h >= 0 ? '+' : '-') + '$' + numES(Math.abs(change24h), 2) + ' (' + (change24hPct >= 0 ? '+' : '') + numES(change24hPct, 1) + '%)</span>' : '') +
          '<span class="pf-headline-chip ' + (gain >= 0 ? 'pos' : 'neg') + '">P/G total: ' + (gain >= 0 ? '+' : '-') + '$' + numES(Math.abs(gain), 2) + ' (' + (gainPct >= 0 ? '+' : '') + numES(gainPct, 1) + '%)</span>' +
        '</div>' +
      '</div>' +
      '<div class="summary-grid" style="margin-top:14px">' +
        '<div class="sum-row"><span class="s-label">Total invertido</span><span class="s-val">$' + totalInvested.toLocaleString('es-ES',{minimumFractionDigits:2,maximumFractionDigits:2}) + '</span></div>' +
        '<div class="sum-row"><span class="s-label">Valor actual</span><span class="s-val">$' + totalCurrentValue.toLocaleString('es-ES',{minimumFractionDigits:2,maximumFractionDigits:2}) + '</span></div>' +
        '<div class="sum-row full"><span class="s-label">Ganancia / Pérdida total</span><span class="s-val ' + (gain >= 0 ? 'pos' : 'neg') + '">' + (gain >= 0 ? '+' : '-') + '$' + numES(Math.abs(gain), 2) + ' (' + (gainPct >= 0 ? '+' : '') + numES(gainPct, 1) + '%)</span></div>' +
      '</div>';
  }
}

