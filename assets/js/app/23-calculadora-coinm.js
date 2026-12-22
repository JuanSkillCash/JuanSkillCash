// Modulo "calculadora-coinm" de lo que antes era assets/js/app.js (lineas 7241-7552), partido en dic-2026
// para que cada pagina cargue solo lo que usa. Se carga con <script src> en orden (ver
// index.html): todos comparten el mismo ambito global, igual que cuando eran un solo archivo.
/* ========= CALCULADORA DE FUTUROS: USDT-M / Coin-M (un solo modal, un toggle) =========
   Antes eran dos herramientas separadas (Calculadora de Trading y Calculadora Coin-M) -
   mismo esqueleto de formulario (direccion, apalancamiento, SL/TP, modo de margen), la unica
   diferencia real es en que moneda esta el margen. Se combinaron en un solo modal (calcModal)
   con un toggle arriba; la seccion de Coin-M quedo con el mismo id "coinmModal" que tenia su
   modal viejo (ya no es un overlay propio, es una seccion interna) para no tener que tocar
   los selectores "#coinmModal ..." de mas abajo que ya apuntaban ahi. */
const futModeUsdtmBtn = document.getElementById('futModeUsdtmBtn');
const futModeCoinmBtn = document.getElementById('futModeCoinmBtn');
const usdtmFutSection = document.getElementById('usdtmFutSection');
const coinmSection = document.getElementById('coinmModal');
const calcSubEl = document.getElementById('calcSubEl');
let futuresMode = 'usdtm';
function setFuturesMode(mode){
  futuresMode = mode;
  futModeUsdtmBtn.classList.toggle('active', mode === 'usdtm');
  futModeCoinmBtn.classList.toggle('active', mode === 'coinm');
  usdtmFutSection.style.display = mode === 'usdtm' ? '' : 'none';
  coinmSection.style.display = mode === 'coinm' ? '' : 'none';
  // los campos de comisiones y su resultado son los mismos para los dos modos: se mudan de seccion
  ['futFeesIn', 'futFeesOut', 'futFeesMonth'].forEach(id => {
    const slot = document.querySelector('[data-fut-slot="' + id + '-' + mode + '"]');
    if(slot) slot.appendChild(document.getElementById(id));
  });
  if(mode === 'usdtm'){
    calcSubEl.textContent = 'USDT-M: Entrada · Liquidación · SL · TP · Break-even · Comisiones';
    calc();
  } else {
    calcSubEl.textContent = 'Coin-M: tu margen está en la propia moneda, no en USDT';
    computeCoinm();
    refreshCoinmDefaultAsset();
  }
}
futModeUsdtmBtn.addEventListener('click', () => setFuturesMode('usdtm'));
futModeCoinmBtn.addEventListener('click', () => setFuturesMode('coinm'));

/* ---- búsqueda de activo (mismo patrón que DCA / Rentabilidad) ---- */
const coinmAssetInput = document.getElementById('coinmAssetSearch');
const coinmAssetDropdown = document.getElementById('coinmAssetDropdown');
let coinmSearchAbort = null;
let coinmSearchDebounce = null;
let coinmSelectedAsset = { id: 'bitcoin', name: 'Bitcoin', symbol: 'btc', thumb: '', price: 65000 };

coinmAssetInput.addEventListener('input', () => {
  const q = coinmAssetInput.value.trim();
  clearTimeout(coinmSearchDebounce);
  if(q.length < 2){ coinmAssetDropdown.classList.remove('show'); coinmAssetDropdown.innerHTML = ''; return; }
  coinmSearchDebounce = setTimeout(() => runCoinmAssetSearch(q), 320);
});

async function runCoinmAssetSearch(query){
  if(coinmSearchAbort) coinmSearchAbort.abort();
  coinmSearchAbort = new AbortController();
  coinmAssetDropdown.innerHTML = '<div class="asset-loading">Buscando…</div>';
  coinmAssetDropdown.classList.add('show');
  try{
    const res = await fetch(cgUrl('https://api.coingecko.com/api/v3/search?query=' + encodeURIComponent(query)), { signal: coinmSearchAbort.signal });
    const data = await res.json();
    const coins = (data.coins || []).slice(0, 8);
    if(coins.length === 0){
      coinmAssetDropdown.innerHTML = '<div class="asset-empty">No se encontraron resultados</div>';
      return;
    }
    coinmAssetDropdown.innerHTML = '';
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
      opt.addEventListener('click', () => selectCoinmAsset(c));
      coinmAssetDropdown.appendChild(opt);
    });
  } catch(err){
    if(err.name === 'AbortError') return;
    coinmAssetDropdown.innerHTML = '<div class="asset-empty">No se pudo conectar. Intenta de nuevo.</div>';
  }
}

document.addEventListener('click', (e) => {
  if(!coinmAssetInput.contains(e.target) && !coinmAssetDropdown.contains(e.target)){
    coinmAssetDropdown.classList.remove('show');
  }
});

async function selectCoinmAsset(coin){
  coinmAssetDropdown.classList.remove('show');
  coinmAssetInput.value = '';
  document.getElementById('coinmAssetImg').src = coin.thumb;
  document.getElementById('coinmAssetName').textContent = coin.name + ' (' + coin.symbol.toUpperCase() + ')';
  document.getElementById('coinmAssetPrice').textContent = 'Cargando precio…';
  try{
    const price = await fetchCryptoPriceUSD(coin.id, coin.symbol);
    coinmSelectedAsset = { id: coin.id, name: coin.name, symbol: coin.symbol, thumb: coin.thumb, price: (typeof price === 'number' ? price : 100) };
    document.getElementById('coinmAssetPrice').textContent = 'Precio actual: ' + formatPrice(coinmSelectedAsset.price) + ' USD';
    document.getElementById('coinmEntry').value = coinmSelectedAsset.price;
  } catch(err){
    coinmSelectedAsset = { id: coin.id, name: coin.name, symbol: coin.symbol, thumb: coin.thumb, price: 100 };
    document.getElementById('coinmAssetPrice').textContent = 'No se pudo obtener el precio — usando $100 de referencia';
  }
  computeCoinm();
}

/* ---- trae logo y precio real de la moneda predefinida (Bitcoin) la primera vez que se abre el modal ---- */
async function refreshCoinmDefaultAsset(){
  if(coinmSelectedAsset.thumb) return; // ya tiene datos reales, no hace falta pedir de nuevo
  try{
    const res = await fetch(cgUrl('https://api.coingecko.com/api/v3/coins/markets?vs_currency=usd&ids=' + encodeURIComponent(coinmSelectedAsset.id)));
    const data = await res.json();
    const entry = data && data[0];
    if(entry){
      coinmSelectedAsset = { ...coinmSelectedAsset, price: entry.current_price, thumb: entry.image };
      document.getElementById('coinmAssetImg').src = entry.image;
      document.getElementById('coinmAssetPrice').textContent = 'Precio actual: ' + formatPrice(entry.current_price) + ' USD';
      document.getElementById('coinmEntry').value = entry.current_price;
      computeCoinm();
    }
  } catch(err){ /* si falla, se queda con el precio de respaldo hasta que el usuario busque manualmente */ }
}

/* ---- dirección long/short ---- */
let coinmDirection = 'long';
let coinmMarginMode = 'aislado';

document.querySelectorAll('#coinmModal .mode-btn[data-coinmmarginmode]').forEach(btn => {
  btn.addEventListener('click', () => {
    coinmMarginMode = btn.dataset.coinmmarginmode;
    document.querySelectorAll('#coinmModal .mode-btn[data-coinmmarginmode]').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    const crossFields = document.getElementById('coinmCrossMarginFields');
    const note = document.getElementById('coinmMarginModeNote');
    if(coinmMarginMode === 'cruzado'){
      crossFields.style.display = 'grid';
      note.textContent = 'En modo cruzado, todo el saldo extra que dejes disponible (en la misma moneda) también respalda esta posición: te alejas más de la liquidación, pero si te liquidan puedes perder el margen de arriba MÁS este margen adicional.';
    } else {
      crossFields.style.display = 'none';
      note.textContent = 'En modo aislado, solo arriesgas el margen que definiste arriba — si te liquidan, pierdes exactamente eso (en la moneda).';
    }
    computeCoinm();
  });
});
document.querySelectorAll('#coinmModal .dir-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    coinmDirection = btn.dataset.dir;
    document.querySelectorAll('#coinmModal .dir-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    computeCoinm();
  });
});

/* ---- apalancamiento ---- */
const coinmLevSlider = document.getElementById('coinmLevSlider');
const coinmLevVal = document.getElementById('coinmLevVal');
coinmLevSlider.addEventListener('input', () => {
  coinmLevVal.textContent = coinmLevSlider.value + 'x';
  document.querySelectorAll('#coinmLevQuick .lev-chip').forEach(c => c.classList.toggle('active', c.dataset.lev === coinmLevSlider.value));
  computeCoinm();
});
document.querySelectorAll('#coinmLevQuick .lev-chip').forEach(chip => {
  chip.addEventListener('click', () => {
    coinmLevSlider.value = chip.dataset.lev;
    coinmLevVal.textContent = chip.dataset.lev + 'x';
    document.querySelectorAll('#coinmLevQuick .lev-chip').forEach(c => c.classList.remove('active'));
    chip.classList.add('active');
    computeCoinm();
  });
});

/* ---- inputs y steppers ---- */
const coinmEntryInput = document.getElementById('coinmEntry');
const coinmMarginInput = document.getElementById('coinmMargin');
const coinmSlInput = document.getElementById('coinmSlPct');
const coinmTpInput = document.getElementById('coinmTpPct');
[coinmEntryInput, coinmMarginInput, coinmSlInput, coinmTpInput].forEach(inp => inp.addEventListener('input', computeCoinm));
document.getElementById('coinmCrossExtraMargin').addEventListener('input', computeCoinm);
document.getElementById('coinmMaintMarginPct').addEventListener('input', computeCoinm);

document.querySelectorAll('#coinmModal .step-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    const targetId = btn.dataset.target;
    const dir = parseFloat(btn.dataset.dir);
    const input = document.getElementById(targetId);
    const current = parseFloat(input.value) || 0;
    let step;
    if(targetId === 'coinmEntry'){
      const abs = Math.abs(current) || 0.00001;
      step = Math.pow(10, Math.floor(Math.log10(abs)) - 2);
    } else if(targetId === 'coinmMargin' || targetId === 'coinmCrossExtraMargin'){
      step = current >= 1 ? 0.01 : 0.001;
    } else {
      step = 1;
    }
    let next = current + dir * step;
    next = targetId === 'coinmEntry' ? Math.max(step, next) : Math.max(0, next);
    const decimals = Math.min(12, Math.max(0, -Math.floor(Math.log10(step))));
    next = parseFloat(next.toFixed(decimals));
    input.value = next;
    computeCoinm();
  });
});

/* ---- cálculo principal ---- */
function computeCoinm(){
  const entry = parseFloat(coinmEntryInput.value);
  const margin = parseFloat(coinmMarginInput.value);
  const slPct = parseFloat(coinmSlInput.value);
  const tpPct = parseFloat(coinmTpInput.value);
  const lev = parseFloat(coinmLevSlider.value);
  const symbol = (coinmSelectedAsset.symbol || 'BTC').toUpperCase();
  const crossExtraInput = document.getElementById('coinmCrossExtraMargin');
  const crossExtra = coinmMarginMode === 'cruzado' ? (parseFloat(crossExtraInput.value) || 0) : 0;

  const validEntry = validateField(coinmEntryInput, 'f-coinm-entry', entry > 0);
  const validMargin = validateField(coinmMarginInput, 'f-coinm-margin', margin > 0);
  const validSL = validateField(coinmSlInput, 'f-coinm-sl', slPct >= 0);
  const validTP = validateField(coinmTpInput, 'f-coinm-tp', tpPct >= 0);
  const validCross = coinmMarginMode !== 'cruzado' || validateField(crossExtraInput, 'f-coinm-cross-extra', crossExtra >= 0);

  if(!validEntry || !validMargin || !validSL || !validTP || !validCross || !isFinite(entry)){
    ['outCoinmEntry','outCoinmLiq','outCoinmSl','outCoinmTp'].forEach(id => document.getElementById(id).textContent = '—');
    renderFutFees(null);
    return;
  }

  document.getElementById('coinmMarginUSD').textContent = '≈ ' + numES(margin * entry, 2) + ' USD al precio de entrada';

  // precio de liquidación (fórmula de contratos inversos, ignora comisiones/funding).
  // effMargin es el margen que realmente respalda la posición: solo el tuyo en aislado,
  // el tuyo + el adicional disponible en cruzado (por eso te alejas más de la liquidación).
  const effMargin = coinmMarginMode === 'cruzado' ? (margin + crossExtra) : margin;
  const coinmMaintMarginPct = parseFloat(document.getElementById('coinmMaintMarginPct').value) || 0;
  const marginRatio = Math.max(0, (effMargin / (margin * lev)) - (coinmMaintMarginPct / 100));
  let liq, liqImpossible = false;
  if(coinmDirection === 'long'){
    liq = entry / (1 + marginRatio);
  } else {
    if(marginRatio >= 1){
      liqImpossible = true;
      liq = Infinity;
    } else {
      liq = entry / (1 - marginRatio);
    }
  }

  const slMove = (slPct / 100) * entry;
  const tpMove = (tpPct / 100) * entry;
  const slPrice = coinmDirection === 'long' ? entry - slMove : entry + slMove;
  const tpPrice = coinmDirection === 'long' ? entry + tpMove : entry - tpMove;

  document.getElementById('outCoinmEntry').textContent = formatPrice(entry) + ' USD';
  document.getElementById('outCoinmLiq').textContent = liqImpossible ? '🛡️ No se liquida' : formatPrice(liq) + ' USD';
  document.getElementById('outCoinmSl').textContent = formatPrice(Math.max(slPrice, 0)) + ' USD';
  document.getElementById('outCoinmTp').textContent = formatPrice(tpPrice) + ' USD';

  renderFutFees({ coinm: true, long: coinmDirection === 'long', entry, notional: margin * lev * entry, margin: margin * entry, sl: slPrice, tp: tpPrice });

  function gainsAt(exitPrice){
    // ganancia del trade apalancado (en USD, evaluada al precio de salida) — igual que un lineal al mismo lev
    const tradeUSD = margin * lev * (coinmDirection === 'long' ? (exitPrice - entry) : (entry - exitPrice));
    // revalorización (o depreciación) de tu propio margen, porque está en la moneda
    const collateralUSD = margin * (coinmDirection === 'long' ? (exitPrice - entry) : (entry - exitPrice));
    const totalUSD = tradeUSD + collateralUSD;
    return { tradeUSD, collateralUSD, totalUSD };
  }

  const atTP = gainsAt(tpPrice);
  document.getElementById('outCoinmTradeGainTP').textContent = numES(atTP.tradeUSD, 2) + ' USD';
  document.getElementById('outCoinmCollateralGainTP').textContent = numES(atTP.collateralUSD, 2) + ' USD';
  document.getElementById('outCoinmTotalGainTP').textContent = numES(atTP.totalUSD, 2) + ' USD';

  const atSL = gainsAt(Math.max(slPrice, 0.0000001));
  document.getElementById('outCoinmTradeLossSL').textContent = numES(atSL.tradeUSD, 2) + ' USD';
  document.getElementById('outCoinmCollateralLossSL').textContent = numES(atSL.collateralUSD, 2) + ' USD';
  document.getElementById('outCoinmTotalLossSL').textContent = numES(atSL.totalUSD, 2) + ' USD';
  const lossCard = document.getElementById('outCoinmTotalLossSL').closest('.res-card');

  // comparación contra una cuenta lineal (USDT-M) equivalente: ahí solo hay ganancia del trade, sin revalorización del margen
  const vsLinearEl = document.getElementById('outCoinmVsLinear');
  const vsLinearSub = document.getElementById('outCoinmVsLinearSub');
  const extra = atTP.collateralUSD;
  vsLinearEl.textContent = 'Coin-M: ' + numES(atTP.totalUSD, 2) + ' USD   vs   USDT-M: ' + numES(atTP.tradeUSD, 2) + ' USD';
  vsLinearSub.textContent = extra >= 0
    ? '✅ Con Coin-M ganas ' + numES(extra, 2) + ' USD MÁS que en una cuenta USDT-M con el mismo apalancamiento — esa diferencia es la revalorización de tu margen, que en USDT-M no existe porque tu margen ya está en dólares.'
    : '⚠️ Con Coin-M pierdes ' + numES(Math.abs(extra), 2) + ' USD MÁS que en una cuenta USDT-M con el mismo apalancamiento — porque tu margen (en la moneda) también se deprecia junto con el precio.';

  // ---- ganancia REAL en la moneda (no en USD) ----
  // lo de arriba (tradeUSD/collateralUSD/totalUSD) es lineal en USD porque convertimos al
  // precio de salida - eso es correcto, pero NO es lo mismo que cuánta moneda te queda si no
  // vendes. La formula real de un contrato inverso es PnL_coin = (margin*lev*entry) * (1/entry
  // - 1/salida) para long (y el espejo para short) - eso SI es no-lineal: crece cada vez mas
  // lento mientras mas sube el precio, y en un long tiene un techo matematico en margin*lev
  // (ni con precio infinito puedes ganar mas moneda que eso). en un short es al reves (sin
  // techo matematico segun el precio se acerca a 0), por eso el techo solo se muestra en long.
  function coinGainAt(exitPrice){
    if(!(exitPrice > 0)) return 0;
    return coinmDirection === 'long'
      ? margin * lev * (1 - entry / exitPrice)
      : margin * lev * (entry / exitPrice - 1);
  }
  const tpMoveFrac = tpPct / 100;
  const price2xTp = coinmDirection === 'long'
    ? entry * (1 + 2 * tpMoveFrac)
    : entry * Math.max(0.0000001, 1 - 2 * tpMoveFrac);
  document.getElementById('coinmCoinSymbolA').textContent = symbol;
  document.getElementById('coinmCoinSymbolB').textContent = symbol;
  document.getElementById('outCoinmCoinGainTP').textContent = numES(coinGainAt(tpPrice), 6) + ' ' + symbol;
  document.getElementById('outCoinmCoinGain2xTP').textContent = numES(coinGainAt(price2xTp), 6) + ' ' + symbol;
  const coinCapCard = document.getElementById('coinmCoinCapCard');
  if(coinmDirection === 'long'){
    coinCapCard.style.display = '';
    document.getElementById('outCoinmCoinCap').textContent = numES(margin * lev, 6) + ' ' + symbol;
  } else {
    coinCapCard.style.display = 'none';
  }
}

