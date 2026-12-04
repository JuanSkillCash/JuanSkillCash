// Modulo "calculadora" de lo que antes era assets/js/app.js (lineas 1293-1726), partido en dic-2026
// para que cada pagina cargue solo lo que usa. Se carga con <script src> en orden (ver
// index.html): todos comparten el mismo ambito global, igual que cuando eran un solo archivo.
/* ---- calculadora de trading ---- */
const calcModal = document.getElementById('calcModal');
const calcPanel = calcModal.querySelector('.modal-panel');
const openCalcCard = document.getElementById('openCalcCard');
const sbCalcItem = document.querySelector('.sb-item[data-tool="calculadora"]');
const closeCalc = document.getElementById('closeCalc');

function openModal(){
  openModalGeneric(calcModal, calcPanel, closeCalc);
  setFuturesMode('usdtm'); // siempre abre en USDT-M, recalcula por si cambiaron los defaults
}
function closeModal(){
  closeModalGeneric(calcModal);
}
openCalcCard.addEventListener('click', openModal);
sbCalcItem.addEventListener('click', openModal);
closeCalc.addEventListener('click', closeModal);
calcModal.addEventListener('click', (e) => { if(e.target === calcModal) closeModal(); });

/* ========= CALCULATOR ========= */
const $ = (id) => document.getElementById(id);
const entryInput = $('entry'), capitalInput = $('capital'), slInput = $('slpct'), tpInput = $('tppct');
const levSlider = $('levSlider'), levVal = $('levVal'), levQuick = $('levQuick');
let direction = 'long';
let marginMode = 'aislado';
let addMarginMode = 'no';
let addMarginRows = [];

const DEFAULTS = { entry: 0.01362, capital: 100, sl: 12, tp: 25, lev: 3, dir: 'long' };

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

function calc(){
  const entry = parseFloat(entryInput.value);
  const capital = parseFloat(capitalInput.value);
  const slPct = parseFloat(slInput.value);
  const tpPct = parseFloat(tpInput.value);
  const lev = parseFloat(levSlider.value);
  const crossExtraInput = $('crossExtraMargin');
  const crossExtra = marginMode === 'cruzado' ? (parseFloat(crossExtraInput.value) || 0) : 0;

  const validEntry = validateField(entryInput, 'f-entry', entry > 0);
  const validCapital = validateField(capitalInput, 'f-capital', capital >= 0);
  const validSL = validateField(slInput, 'f-sl', slPct >= 0);
  const validTP = validateField(tpInput, 'f-tp', tpPct >= 0);
  const validCross = marginMode !== 'cruzado' || validateField(crossExtraInput, 'f-cross-extra', crossExtra >= 0);

  if(!validEntry || !validCapital || !validSL || !validTP || !validCross || !isFinite(entry)){
    ['outEntry','outLiq','outSL','outTP'].forEach(id => $(id).textContent = '—');
    return;
  }

  // ---- ¿agregó margen a la posición? promedia el precio de entrada y suma el capital de todas las adiciones válidas ----
  let effectiveEntry = entry;
  let effectiveCapital = capital;
  if(addMarginMode === 'yes' && addMarginRows.length > 0){
    let totalPosSize = capital * lev;
    let totalQty = totalPosSize / entry;
    let totalAddedCapital = 0;
    let anyValid = false;

    addMarginRows.forEach(row => {
      if(row.price > 0 && row.capital > 0){
        const posSizeN = row.capital * lev;
        totalQty += posSizeN / row.price;
        totalPosSize += posSizeN;
        totalAddedCapital += row.capital;
        anyValid = true;
      }
    });

    if(anyValid){
      effectiveEntry = totalPosSize / totalQty;
      effectiveCapital = capital + totalAddedCapital;
      const numAdds = addMarginRows.filter(r => r.price > 0 && r.capital > 0).length;
      $('addMarginNote').innerHTML = '📊 Con ' + numAdds + (numAdds === 1 ? ' adición' : ' adiciones') + ', tu <b>precio de entrada promedio</b> pasa de ' + formatPrice(entry) + ' a <b>' + formatPrice(effectiveEntry) + '</b>, y tu capital total en la posición sube a <b>' + numES(effectiveCapital, 2) + ' USDT</b>. Los cálculos de abajo ya usan estos nuevos valores.';
    }
  }

  const posSize = effectiveCapital * lev;
  const effectiveMargin = marginMode === 'cruzado' ? (effectiveCapital + crossExtra) : effectiveCapital;
  const maintMarginPct = parseFloat($('maintMarginPct').value) || 0; // margen de mantenimiento (%), opcional — el colchón que el exchange te exige antes de liquidarte
  const liqMovePct = Math.max(0, ((effectiveMargin / posSize) - (maintMarginPct / 100)) * 100); // % price move to hit liquidation
  const liqImpossible = direction === 'long' && liqMovePct >= 100; // con este margen, ni un -100% de precio te liquida

  let liq, sl, tp;
  if(direction === 'long'){
    liq = liqImpossible ? 0 : effectiveEntry * (1 - (liqMovePct / 100));
    sl  = effectiveEntry * (1 - ((slPct / 100) / lev));
    tp  = effectiveEntry * (1 + ((tpPct / 100) / lev));
  } else {
    liq = effectiveEntry * (1 + (liqMovePct / 100));
    sl  = effectiveEntry * (1 + ((slPct / 100) / lev));
    tp  = effectiveEntry * (1 - ((tpPct / 100) / lev));
  }

  const loss = effectiveCapital * (slPct / 100);
  const gain = effectiveCapital * (tpPct / 100);
  const rr = slPct > 0 ? (tpPct / slPct) : 0;

  const slMovePct = slPct / lev;   // % price move to hit SL
  const tpMovePct = tpPct / lev;   // % price move to hit TP

  // ---- render result cards ----
  $('outEntry').textContent = formatPrice(effectiveEntry);
  $('outLiq').textContent = liqImpossible ? '🛡️ No se liquida' : formatPrice(liq);
  $('outSL').textContent = formatPrice(sl);
  $('outTP').textContent = formatPrice(tp);

  // ---- summary ----
  $('sumDir').textContent = direction === 'long' ? 'LONG 🟢' : 'SHORT 🔴';
  const rrEl = $('sumRR');
  rrEl.textContent = '1 : ' + numES(rr, 2);
  rrEl.classList.remove('rr-bad', 'rr-ok', 'rr-good');
  if(rr < 1) rrEl.classList.add('rr-bad');
  else if(rr < 2) rrEl.classList.add('rr-ok');
  else rrEl.classList.add('rr-good');
  $('sumSLmove').textContent = '-' + numES(slMovePct, 2) + '% precio';
  $('sumTPmove').textContent = '+' + numES(tpMovePct, 2) + '% precio';
  $('sumLoss').textContent = '-' + numES(loss, 2) + ' USDT';
  $('sumGain').textContent = '+' + numES(gain, 2) + ' USDT';
  $('sumPos').textContent = posSize.toLocaleString('es-ES', {minimumFractionDigits:2, maximumFractionDigits:2}) + ' USDT (' + lev + 'x)';

  return { entry: effectiveEntry, liq, sl, tp, loss, gain, rr, posSize, slMovePct, tpMovePct };
}

/* ---- direction toggle ---- */
document.querySelectorAll('#calcModal .dir-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    direction = btn.dataset.dir;
    document.querySelectorAll('#calcModal .dir-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    calc();
  });
});

/* ---- modo de margen: aislado / cruzado ---- */
$('maintMarginPct').addEventListener('input', calc);

document.querySelectorAll('#calcModal .mode-btn[data-marginmode]').forEach(btn => {
  btn.addEventListener('click', () => {
    marginMode = btn.dataset.marginmode;
    document.querySelectorAll('#calcModal .mode-btn[data-marginmode]').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    const crossFields = $('crossMarginFields');
    const note = $('marginModeNote');
    crossFields.style.display = marginMode === 'cruzado' ? 'grid' : 'none';
    if(marginMode === 'cruzado'){
      note.textContent = 'En modo cruzado, todo el saldo extra que dejes disponible también respalda esta posición: te alejas más de la liquidación, pero si te liquidan puedes perder el capital de arriba MÁS este margen adicional.';
    } else {
      note.textContent = 'En modo aislado, solo arriesgas el capital/margen que definiste arriba — si te liquidan, pierdes exactamente eso.';
    }
    calc();
  });
});

/* ---- ¿agregaste margen a la posición? (promedia el precio de entrada, hasta 3 adiciones) ---- */
function renderAddMarginRows(){
  const list = $('addMarginRowsList');
  list.innerHTML = '';
  addMarginRows.forEach((row, i) => {
    const rowEl = document.createElement('div');
    rowEl.className = 'dcaexit-tranche';
    rowEl.innerHTML = `
      <div class="dcaexit-tranche-num">${i + 1}</div>
      <div class="dcaexit-tranche-fields">
        <div>
          <span class="dcaexit-tranche-label">Precio al que agregaste</span>
          <input type="number" class="add-margin-price-input" data-idx="${i}" value="${row.price}" min="0" step="any">
        </div>
        <div>
          <span class="dcaexit-tranche-label">Capital adicional (USDT)</span>
          <input type="number" class="add-margin-capital-input" data-idx="${i}" value="${row.capital}" min="0" step="any">
        </div>
      </div>
      <button type="button" class="dcaexit-tranche-remove" data-idx="${i}" aria-label="Quitar adición">✕</button>
    `;
    list.appendChild(rowEl);
  });

  list.querySelectorAll('.add-margin-price-input').forEach(inp => {
    inp.addEventListener('input', () => {
      addMarginRows[parseInt(inp.dataset.idx)].price = parseFloat(inp.value) || 0;
      calc();
    });
  });
  list.querySelectorAll('.add-margin-capital-input').forEach(inp => {
    inp.addEventListener('input', () => {
      addMarginRows[parseInt(inp.dataset.idx)].capital = parseFloat(inp.value) || 0;
      calc();
    });
  });
  list.querySelectorAll('.dcaexit-tranche-remove').forEach(btn => {
    btn.addEventListener('click', () => {
      addMarginRows.splice(parseInt(btn.dataset.idx), 1);
      renderAddMarginRows();
      $('addMarginAddRowBtn').style.display = addMarginRows.length >= 3 ? 'none' : 'block';
      calc();
    });
  });
}
$('addMarginAddRowBtn').addEventListener('click', () => {
  if(addMarginRows.length >= 3) return;
  const lastPrice = addMarginRows.length > 0 ? addMarginRows[addMarginRows.length - 1].price : parseFloat(entryInput.value) || 0;
  addMarginRows.push({ price: lastPrice, capital: 50 });
  renderAddMarginRows();
  $('addMarginAddRowBtn').style.display = addMarginRows.length >= 3 ? 'none' : 'block';
  calc();
});

document.querySelectorAll('#addMarginToggle .mode-btn[data-addmargin]').forEach(btn => {
  btn.addEventListener('click', () => {
    addMarginMode = btn.dataset.addmargin;
    document.querySelectorAll('#addMarginToggle .mode-btn[data-addmargin]').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    const fields = $('addMarginFields');
    const note = $('addMarginNote');
    fields.style.display = addMarginMode === 'yes' ? 'block' : 'none';
    note.style.display = addMarginMode === 'yes' ? 'block' : 'none';
    if(addMarginMode === 'yes' && addMarginRows.length === 0){
      addMarginRows.push({ price: parseFloat(entryInput.value) || 0, capital: 50 });
      renderAddMarginRows();
    }
    calc();
  });
});

$('btnSwap').addEventListener('click', () => {
  direction = direction === 'long' ? 'short' : 'long';
  document.querySelectorAll('#calcModal .dir-btn').forEach(b => b.classList.toggle('active', b.dataset.dir === direction));
  calc();
});

/* ---- leverage slider + chips ---- */
levSlider.addEventListener('input', () => {
  levVal.textContent = levSlider.value + 'x';
  document.querySelectorAll('.lev-chip').forEach(c => c.classList.toggle('active', c.dataset.lev === levSlider.value));
  calc();
});
document.querySelectorAll('.lev-chip').forEach(chip => {
  chip.addEventListener('click', () => {
    levSlider.value = chip.dataset.lev;
    levVal.textContent = chip.dataset.lev + 'x';
    document.querySelectorAll('.lev-chip').forEach(c => c.classList.remove('active'));
    chip.classList.add('active');
    calc();
  });
});

/* ---- live inputs ---- */
[entryInput, capitalInput, slInput, tpInput].forEach(inp => inp.addEventListener('input', calc));
$('crossExtraMargin').addEventListener('input', calc);

/* ---- +/- steppers (mejora 4) ---- */
function createAssetIconEl(thumb){
  if(thumb){
    const img = document.createElement('img');
    img.src = thumb; img.alt = '';
    return img;
  }
  const span = document.createElement('span');
  span.className = 'item-row-icon-fallback';
  span.textContent = '💼';
  return span;
}

function stepFor(id, val){
  if(id === 'entry'){
    const abs = Math.abs(val) || 0.00001;
    const exp = Math.floor(Math.log10(abs));
    return Math.pow(10, exp - 2); // ~1% of the current magnitude
  }
  if(id === 'capital') return val >= 1000 ? 100 : 10;
  return 1; // sl% / tp%
}
document.querySelectorAll('.step-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    const targetId = btn.dataset.target;
    const dir = parseFloat(btn.dataset.dir);
    const input = $(targetId);
    const current = parseFloat(input.value) || 0;
    const step = stepFor(targetId, current);
    let next = current + dir * step;
    if(targetId !== 'entry') next = Math.max(0, next);
    else next = Math.max(step, next);
    // round to a sensible number of decimals based on the step size
    const decimals = Math.min(12, Math.max(0, -Math.floor(Math.log10(step))));
    next = parseFloat(next.toFixed(decimals));
    input.value = next;
    calc();
  });
});

/* ---- reset ---- */
$('btnReset').addEventListener('click', () => {
  entryInput.value = DEFAULTS.entry;
  capitalInput.value = DEFAULTS.capital;
  slInput.value = DEFAULTS.sl;
  tpInput.value = DEFAULTS.tp;
  levSlider.value = DEFAULTS.lev;
  levVal.textContent = DEFAULTS.lev + 'x';
  $('maintMarginPct').value = 0;
  direction = DEFAULTS.dir;
  document.querySelectorAll('#calcModal .dir-btn').forEach(b => b.classList.toggle('active', b.dataset.dir === direction));
  document.querySelectorAll('.lev-chip').forEach(c => c.classList.toggle('active', c.dataset.lev === String(DEFAULTS.lev)));
  marginMode = 'aislado';
  $('crossExtraMargin').value = 50;
  $('crossMarginFields').style.display = 'none';
  $('marginModeNote').textContent = 'En modo aislado, solo arriesgas el capital/margen que definiste arriba — si te liquidan, pierdes exactamente eso.';
  document.querySelectorAll('#calcModal .mode-btn[data-marginmode]').forEach(b => b.classList.toggle('active', b.dataset.marginmode === 'aislado'));
  addMarginMode = 'no';
  addMarginRows = [];
  renderAddMarginRows();
  $('addMarginAddRowBtn').style.display = 'block';
  $('addMarginFields').style.display = 'none';
  $('addMarginNote').style.display = 'none';
  document.querySelectorAll('#addMarginToggle .mode-btn[data-addmargin]').forEach(b => b.classList.toggle('active', b.dataset.addmargin === 'no'));
  calc();
});

/* ---- copy results ---- */
$('btnCopy').addEventListener('click', () => {
  const r = calc();
  if(!r) return;
  const text =
`SKILLCASH · Calculadora de Trading
Dirección: ${direction.toUpperCase()}
Entrada: ${formatPrice(r.entry)}
Apalancamiento: ${levSlider.value}x
Liquidación: ${formatPrice(r.liq)}
Stop Loss: ${formatPrice(r.sl)} (-${numES(r.slMovePct, 2)}%)
Take Profit: ${formatPrice(r.tp)} (+${numES(r.tpMovePct, 2)}%)
R:R → 1 : ${numES(r.rr, 2)}
—
Herramienta educativa. No constituye asesoría financiera.`;
  navigator.clipboard.writeText(text).then(() => {
    const btn = $('btnCopy');
    const original = btn.innerHTML;
    btn.innerHTML = '✓ Copiado';
    btn.classList.add('copied');
    setTimeout(() => { btn.innerHTML = original; btn.classList.remove('copied'); }, 1800);
  });
});

/* ---- shareable link (mejora 6) ---- */
$('btnLink').addEventListener('click', () => {
  const params = new URLSearchParams({
    tool: 'calculadora',
    entry: entryInput.value,
    capital: capitalInput.value,
    sl: slInput.value,
    tp: tpInput.value,
    lev: levSlider.value,
    dir: direction
  });
  const url = location.origin + location.pathname + '?' + params.toString();
  navigator.clipboard.writeText(url).then(() => {
    const btn = $('btnLink');
    const original = btn.innerHTML;
    btn.innerHTML = '✓ Enlace copiado';
    btn.classList.add('copied');
    setTimeout(() => { btn.innerHTML = original; btn.classList.remove('copied'); }, 1800);
  });
});

/* ---- load config from URL, then run the first calc ---- */
function loadFromURL(){
  const params = new URLSearchParams(location.search);
  if(!params.has('entry') && !params.has('tool')) return;
  if(params.has('entry')) entryInput.value = params.get('entry');
  if(params.has('capital')) capitalInput.value = params.get('capital');
  if(params.has('sl')) slInput.value = params.get('sl');
  if(params.has('tp')) tpInput.value = params.get('tp');
  if(params.has('lev')){
    const levValue = params.get('lev');
    levSlider.value = levValue;
    levVal.textContent = levValue + 'x';
    document.querySelectorAll('.lev-chip').forEach(c => c.classList.toggle('active', c.dataset.lev === levValue));
  }
  if(params.has('dir')){
    direction = params.get('dir') === 'short' ? 'short' : 'long';
    document.querySelectorAll('#calcModal .dir-btn').forEach(b => b.classList.toggle('active', b.dataset.dir === direction));
  }
  if(params.get('tool') === 'calculadora'){
    openModal();
  }
}

loadFromURL();
calc();

