// Modulo "correlacion" de lo que antes era assets/js/app.js (lineas 7746-7942), partido en dic-2026
// para que cada pagina cargue solo lo que usa. Se carga con <script src> en orden (ver
// index.html): todos comparten el mismo ambito global, igual que cuando eran un solo archivo.
/* ========= MONITOR DE CORRELACIÓN ========= */
const correlationModal = document.getElementById('correlationModal');
const correlationPanel = correlationModal.querySelector('.modal-panel');
const openCorrelationCard = document.getElementById('openCorrelationCard');
const sbCorrelationItem = document.querySelector('.sb-item[data-tool="correlacion"]');
const closeCorrelation = document.getElementById('closeCorrelation');

function openCorrelationModal(){ openModalGeneric(correlationModal, correlationPanel, closeCorrelation); }
function closeCorrelationModal(){ closeModalGeneric(correlationModal); }
openCorrelationCard.addEventListener('click', openCorrelationModal);
sbCorrelationItem.addEventListener('click', openCorrelationModal);
closeCorrelation.addEventListener('click', closeCorrelationModal);
correlationModal.addEventListener('click', (e) => { if(e.target === correlationModal) closeCorrelationModal(); });

let corrSelectedAssets = [];
let corrPeriodDays = 30;
let corrSearchDebounce = null;
let corrSearchAbort = null;

const corrAssetInput = document.getElementById('corrAssetSearch');
const corrAssetDropdown = document.getElementById('corrAssetDropdown');

corrAssetInput.addEventListener('input', () => {
  const q = corrAssetInput.value.trim();
  clearTimeout(corrSearchDebounce);
  if(q.length < 2){ corrAssetDropdown.classList.remove('show'); corrAssetDropdown.innerHTML = ''; return; }
  corrSearchDebounce = setTimeout(() => runCorrAssetSearch(q), 320);
});
document.addEventListener('click', (e) => {
  if(!corrAssetInput.contains(e.target) && !corrAssetDropdown.contains(e.target)){
    corrAssetDropdown.classList.remove('show');
  }
});

async function runCorrAssetSearch(query){
  if(corrSelectedAssets.length >= 5){
    corrAssetDropdown.innerHTML = '<div class="asset-empty">Ya tienes 5 monedas — quita una para agregar otra.</div>';
    corrAssetDropdown.classList.add('show');
    return;
  }
  if(corrSearchAbort) corrSearchAbort.abort();
  corrSearchAbort = new AbortController();
  corrAssetDropdown.innerHTML = '<div class="asset-loading">Buscando…</div>';
  corrAssetDropdown.classList.add('show');
  try{
    const res = await fetch(cgUrl('https://api.coingecko.com/api/v3/search?query=' + encodeURIComponent(query)), { signal: corrSearchAbort.signal });
    const data = await res.json();
    const coins = (data.coins || []).filter(c => !corrSelectedAssets.some(a => a.id === c.id)).slice(0, 8);
    if(coins.length === 0){
      corrAssetDropdown.innerHTML = '<div class="asset-empty">No se encontraron resultados</div>';
      return;
    }
    corrAssetDropdown.innerHTML = '';
    coins.forEach(c => {
      const opt = document.createElement('div');
      opt.className = 'asset-option';
      const img = document.createElement('img'); img.src = c.thumb; img.alt = '';
      const name = document.createElement('span'); name.className = 'asset-option-name'; name.textContent = c.name;
      const sym = document.createElement('span'); sym.className = 'asset-option-sym'; sym.textContent = c.symbol;
      opt.append(img, name, sym);
      opt.addEventListener('click', () => addCorrAsset(c));
      corrAssetDropdown.appendChild(opt);
    });
  } catch(err){
    if(err.name === 'AbortError') return;
    corrAssetDropdown.innerHTML = '<div class="asset-empty">No se pudo conectar. Intenta de nuevo.</div>';
  }
}

function addCorrAsset(coin){
  if(corrSelectedAssets.length >= 5) return;
  if(corrSelectedAssets.some(a => a.id === coin.id)) return;
  corrSelectedAssets.push({ id: coin.id, name: coin.name, symbol: coin.symbol, thumb: coin.thumb });
  corrAssetDropdown.classList.remove('show');
  corrAssetInput.value = '';
  renderCorrSelected();
}
function removeCorrAsset(id){
  corrSelectedAssets = corrSelectedAssets.filter(a => a.id !== id);
  renderCorrSelected();
}
function renderCorrSelected(){
  const wrap = document.getElementById('corrSelected');
  wrap.innerHTML = '';
  corrSelectedAssets.forEach(a => {
    const chip = document.createElement('div');
    chip.className = 'corr-chip';
    const img = document.createElement('img'); img.src = a.thumb; img.alt = '';
    const label = document.createElement('span'); label.textContent = a.symbol.toUpperCase();
    const delBtn = document.createElement('button');
    delBtn.type = 'button';
    delBtn.innerHTML = '✕';
    delBtn.addEventListener('click', () => removeCorrAsset(a.id));
    chip.append(img, label, delBtn);
    wrap.appendChild(chip);
  });
}

document.querySelectorAll('#correlationModal .corr-period-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    corrPeriodDays = parseInt(btn.dataset.days, 10);
    document.querySelectorAll('#correlationModal .corr-period-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
  });
});

function pearsonCorrelation(a, b){
  const n = Math.min(a.length, b.length);
  if(n === 0) return 0;
  const meanA = a.slice(0, n).reduce((s, x) => s + x, 0) / n;
  const meanB = b.slice(0, n).reduce((s, x) => s + x, 0) / n;
  let num = 0, denA = 0, denB = 0;
  for(let i = 0; i < n; i++){
    const da = a[i] - meanA, db = b[i] - meanB;
    num += da * db; denA += da * da; denB += db * db;
  }
  const den = Math.sqrt(denA * denB);
  return den === 0 ? 0 : num / den;
}
function pricesToReturns(prices){
  const returns = [];
  for(let i = 1; i < prices.length; i++){
    const prev = prices[i - 1], cur = prices[i];
    if(prev > 0) returns.push((cur - prev) / prev);
  }
  return returns;
}

document.getElementById('corrCalcBtn').addEventListener('click', async () => {
  if(corrSelectedAssets.length < 2){
    alert('Agrega al menos 2 monedas para calcular la correlación.');
    return;
  }
  const btn = document.getElementById('corrCalcBtn');
  btn.disabled = true;
  const original = btn.textContent;
  btn.textContent = 'Calculando...';
  const wrap = document.getElementById('corrMatrixWrap');
  wrap.innerHTML = '<div class="asset-loading">Trayendo datos históricos…</div>';
  document.getElementById('corrLegend').style.display = 'none';

  try{
    const returnsByAsset = {};
    for(let i = 0; i < corrSelectedAssets.length; i++){
      const asset = corrSelectedAssets[i];
      if(i > 0) await new Promise(resolve => setTimeout(resolve, 1300)); // pausa para no golpear el límite de CoinGecko
      wrap.innerHTML = '<div class="asset-loading">Trayendo datos de ' + asset.symbol.toUpperCase() + ' (' + (i + 1) + '/' + corrSelectedAssets.length + ')…</div>';

      const res = await fetch(cgUrl('https://api.coingecko.com/api/v3/coins/' + encodeURIComponent(asset.id) + '/market_chart?vs_currency=usd&days=' + corrPeriodDays));
      const rawText = await res.text();
      let json;
      try{
        json = JSON.parse(rawText);
      } catch(parseErr){
        if(/throttl/i.test(rawText)){
          throw new Error('CoinGecko está limitando las solicitudes en este momento — espera unos 30-60 segundos e intenta de nuevo.');
        }
        throw new Error('Respuesta inesperada del servidor de precios para ' + asset.symbol.toUpperCase() + '.');
      }
      if(!json.prices || json.prices.length < 2){
        const apiMsg = json.status && json.status.error_message ? json.status.error_message : null;
        throw new Error('Sin datos históricos para ' + asset.symbol.toUpperCase() + (apiMsg ? ' (' + apiMsg + ')' : '.'));
      }
      const prices = json.prices.map(p => p[1]);
      returnsByAsset[asset.id] = pricesToReturns(prices);
    }

    let html = '<table class="corr-matrix"><thead><tr><th></th>';
    corrSelectedAssets.forEach(a => { html += '<th>' + a.symbol.toUpperCase() + '</th>'; });
    html += '</tr></thead><tbody>';
    corrSelectedAssets.forEach(rowAsset => {
      html += '<tr><th>' + rowAsset.symbol.toUpperCase() + '</th>';
      corrSelectedAssets.forEach(colAsset => {
        if(rowAsset.id === colAsset.id){
          html += '<td class="corr-cell-self">1.00</td>';
        } else {
          const r = pearsonCorrelation(returnsByAsset[rowAsset.id], returnsByAsset[colAsset.id]);
          const abs = Math.abs(r);
          const cls = abs >= 0.7 ? 'corr-cell-high' : (abs >= 0.3 ? 'corr-cell-mid' : 'corr-cell-low');
          html += '<td class="' + cls + '">' + numES(r, 2) + '</td>';
        }
      });
      html += '</tr>';
    });
    html += '</tbody></table>';
    wrap.innerHTML = html;
    document.getElementById('corrLegend').style.display = 'flex';
  } catch(err){
    const detail = err && err.message ? err.message : 'Revisa tu conexión e intenta de nuevo.';
    wrap.innerHTML = '<div class="asset-empty">No se pudo calcular. ' + detail + '</div>';
  } finally {
    btn.disabled = false;
    btn.textContent = original;
  }
});


