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
  setRandomPromoText('promoTextFut');
}
function closeModal(){
  closeModalGeneric(calcModal);
}
openCalcCard.addEventListener('click', openModal);
sbCalcItem.addEventListener('click', openModal);
closeCalc.addEventListener('click', closeModal);
calcModal.addEventListener('click', (e) => { if(e.target === calcModal) closeModal(); });

/* ========= CALCULATOR ========= */
const entryInput = $('entry'), capitalInput = $('capital'), slInput = $('slpct'), tpInput = $('tppct');
const levSlider = $('levSlider'), levVal = $('levVal'), levQuick = $('levQuick');
let direction = 'long';
let marginMode = 'aislado';
let addMarginMode = 'no';
let addMarginRows = [];

const DEFAULTS = { entry: 0.01362, capital: 100, sl: 12, tp: 25, lev: 3, dir: 'long' };

/* ---- break-even y comisiones (dic-2026: antes eran dos calculadoras aparte) ----
   Un solo juego de campos (#futFeesIn / #futFeesOut / #futFeesMonth) que setFuturesMode() muda entre
   USDT-M y Coin-M. En USDT-M la comision se cobra en USDT sobre el valor de la posicion en ese momento;
   en Coin-M se cobra en la moneda, por eso las dos formulas del break-even no son iguales. */
const FUT_FEES_KEY = 'skc-fut-comisiones', FUT_FEES_DEFAULTS = { in: 0.06, out: 0.06, ops: 20 };
const FUT_CASHBACK = 0.20; // 20% cashback de Bitunix sobre la comisión
const FUT_FEE_LIMIT = 0.02; // tarifa tipica de una orden limite en futuros (%)
const futFeeIn = $('futFeeIn'), futFeeOut = $('futFeeOut'), futOps = $('futOps');
const futRecalc = () => (typeof futuresMode !== 'undefined' && futuresMode === 'coinm') ? computeCoinm() : calc();
function setFutFees(v){ futFeeIn.value = v.in; futFeeOut.value = v.out; if(v.ops !== undefined) futOps.value = v.ops; }
try{
  const g = JSON.parse(localStorage.getItem(FUT_FEES_KEY) || 'null');
  if(g && [g.in, g.out, g.ops].every(x => Number.isFinite(x) && x >= 0)) setFutFees(g);
} catch(err){ /* almacenamiento no disponible */ }
// se recuerdan en el navegador: la comision depende del exchange de cada quien, no de cada operacion
function saveFutFees(){
  const v = { in: parseFloat(futFeeIn.value), out: parseFloat(futFeeOut.value), ops: parseFloat(futOps.value) };
  if(!Object.values(v).every(x => Number.isFinite(x) && x >= 0)) return;
  try{ localStorage.setItem(FUT_FEES_KEY, JSON.stringify(v)); } catch(err){ /* almacenamiento no disponible */ }
}
[futFeeIn, futFeeOut, futOps].forEach(inp => inp.addEventListener('input', () => { saveFutFees(); futRecalc(); }));
document.querySelectorAll('.fut-fee-chips button').forEach(btn => {
  btn.addEventListener('click', () => { $(btn.dataset.fee).value = btn.dataset.v; saveFutFees(); futRecalc(); });
});

// precio al que la operacion queda en cero, ya pagadas las dos comisiones (a = abrir, b = cerrar, en fraccion)
function futBreakeven(coinm, long, entry, a, b){
  if(coinm) return long ? entry * (1 + b) / (1 - a) : entry * (1 - b) / (1 + a);
  return long ? entry * (1 + a) / (1 - b) : entry * (1 - a) / (1 + b);
}
// lo que cuesta cada punta si se cierra en `exit`, en dolares
function futFeesAt(coinm, notional, entry, exit, a, b){
  const r = exit / entry;
  return coinm ? { in: notional * a * r, out: notional * b } : { in: notional * a, out: notional * b * r };
}
// o = { coinm, long, entry, notional, margin (en dolares), sl, tp } o null si los datos de la operacion no sirven
function renderFutFees(o){
  const unit = o && o.coinm ? ' USD' : ' USDT';
  const money = n => numES(n, 2, Math.abs(n) > 0 && Math.abs(n) < 0.1 ? 4 : 2) + unit;
  const signed = n => (n >= 0 ? '+' : '-') + money(Math.abs(n));
  const pct = n => (n >= 0 ? '+' : '-') + numES(Math.abs(n), 2, 3) + '%';
  const feeIn = parseFloat(futFeeIn.value), feeOut = parseFloat(futFeeOut.value), ops = parseFloat(futOps.value);
  document.querySelectorAll('.fut-fee-chips button').forEach(c => c.classList.toggle('active', parseFloat($(c.dataset.fee).value) === parseFloat(c.dataset.v)));
  const okIn = validateField(futFeeIn, 'f-fee-in', feeIn >= 0 && feeIn < 50);
  const okOut = validateField(futFeeOut, 'f-fee-out', feeOut >= 0 && feeOut < 50);
  const okOps = validateField(futOps, 'f-fut-ops', ops >= 0);
  const note = $('futFeeNote'), limitNote = $('futLimitNote');
  if(!o || !okIn || !okOut || !(o.notional > 0)){
    ['outFutBe','outFutBeMove','outFutFeeIn','outFutFeeOut','sumFutFee','sumFutFeePct','sumFutNetSL','sumFutNetTP','sumFutNetRR','outFutMonth','outFutYear','outFutCbMonth','outFutCbYear','outFutCb','outFutCbSub'].forEach(id => $(id).textContent = '—');
    note.style.display = limitNote.style.display = 'none';
    return null;
  }
  const at = (a, b) => {
    const be = futBreakeven(o.coinm, o.long, o.entry, a, b), f = futFeesAt(o.coinm, o.notional, o.entry, be, a, b);
    return { be, move: (be / o.entry - 1) * 100, in: f.in, out: f.out, total: f.in + f.out };
  };
  const a = feeIn / 100, b = feeOut / 100, r = at(a, b), cb = at(a * (1 - FUT_CASHBACK), b * (1 - FUT_CASHBACK));
  const net = price => {
    const exit = Math.max(price, 0), f = futFeesAt(o.coinm, o.notional, o.entry, exit, a, b);
    return o.notional * (exit / o.entry - 1) * (o.long ? 1 : -1) - f.in - f.out;
  };
  const netTP = net(o.tp), netSL = net(o.sl), rr = netTP > 0 && netSL < 0 ? netTP / -netSL : 0;

  $('outFutBe').textContent = formatPrice(r.be) + (o.coinm ? ' USD' : '');
  $('outFutBeMove').textContent = pct(r.move) + ' precio';
  $('outFutFeeIn').textContent = money(r.in);
  $('outFutFeeOut').textContent = money(r.out);
  $('sumFutFee').textContent = money(r.total);
  $('sumFutFeePct').textContent = numES(r.total / o.margin * 100, 2) + '%';
  const tpEl = $('sumFutNetTP');
  tpEl.textContent = signed(netTP);
  tpEl.classList.toggle('pos', netTP > 0); tpEl.classList.toggle('neg', netTP <= 0);
  $('sumFutNetSL').textContent = signed(netSL);
  const rrEl = $('sumFutNetRR');
  rrEl.textContent = '1 : ' + numES(rr, 2);
  rrEl.classList.remove('rr-bad', 'rr-ok', 'rr-good');
  rrEl.classList.add(rr < 1 ? 'rr-bad' : rr < 2 ? 'rr-ok' : 'rr-good');
  note.style.display = '';
  note.innerHTML = netTP <= 0
    ? '⚠️ <b>Tu Take Profit no alcanza a pagar las comisiones.</b> Aunque el precio llegue ahí, cierras perdiendo: tu TP tiene que quedar más allá de ' + formatPrice(r.be) + '.'
    : 'Si cierras en <b>' + formatPrice(r.be) + '</b> no ganas ni pierdes. ' + (o.long ? 'Por encima' : 'Por debajo') + ' de ese precio ya es ganancia de verdad.' + (o.coinm ? ' Las cuentas de aquí son solo del trade, sin contar lo que suba o baje tu margen.' : '');

  if(okOps){
    const month = r.total * ops, saved = (r.total - cb.total) * ops, lim = at(FUT_FEE_LIMIT / 100, FUT_FEE_LIMIT / 100).total * ops;
    $('outFutMonth').textContent = money(month);
    $('outFutYear').textContent = money(month * 12);
    $('outFutCbMonth').textContent = '+' + money(saved);
    $('outFutCbYear').textContent = '+' + money(saved * 12);
    const showLim = month - lim > 0.01 && (feeIn > FUT_FEE_LIMIT || feeOut > FUT_FEE_LIMIT);
    limitNote.style.display = showLim ? '' : 'none';
    if(showLim) limitNote.innerHTML = '💡 Si abrieras y cerraras siempre con órdenes <b>límite</b> (0,02%), pagarías ' + money(lim) + ' al mes: <b>' + money(month - lim) + ' menos</b>.';
  } else {
    ['outFutMonth','outFutYear','outFutCbMonth','outFutCbYear'].forEach(id => $(id).textContent = '—');
    limitNote.style.display = 'none';
  }
  $('outFutCb').textContent = 'Te devuelven ' + money(r.total - cb.total);
  $('outFutCbSub').textContent = 'en esta operación — tu break-even queda más cerca: de ' + formatPrice(r.be) + ' (' + pct(r.move) + ') a ' + formatPrice(cb.be) + ' (' + pct(cb.move) + ').';
  return r;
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
    renderFutFees(null);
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

  const fees = renderFutFees({ coinm: false, long: direction === 'long', entry: effectiveEntry, notional: posSize, margin: effectiveCapital, sl, tp });

  return { entry: effectiveEntry, liq, sl, tp, loss, gain, rr, posSize, slMovePct, tpMovePct, fees };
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
  document.querySelectorAll('#levQuick .lev-chip').forEach(c => c.classList.toggle('active', c.dataset.lev === levSlider.value));
  calc();
});
document.querySelectorAll('#levQuick .lev-chip').forEach(chip => {
  chip.addEventListener('click', () => {
    levSlider.value = chip.dataset.lev;
    levVal.textContent = chip.dataset.lev + 'x';
    document.querySelectorAll('#levQuick .lev-chip').forEach(c => c.classList.remove('active'));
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
  if(id === 'futFeeIn' || id === 'futFeeOut') return 0.01;
  if(id === 'futOps') return val >= 50 ? 10 : 1;
  return 1; // sl% / tp%
}
// solo los de esta seccion (dic-2026): antes escuchaba los de TODA la pagina y cada + / - de las otras
// calculadoras, que tienen su propio manejador, sumaba 1 de mas
document.querySelectorAll('#usdtmFutSection .step-btn').forEach(btn => {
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
    const isFee = targetId === 'futFeeIn' || targetId === 'futFeeOut';
    const decimals = isFee ? 4 : Math.min(12, Math.max(0, -Math.floor(Math.log10(step))));
    next = parseFloat(next.toFixed(decimals));
    input.value = next;
    if(isFee || targetId === 'futOps') saveFutFees();
    futRecalc();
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
  setFutFees(FUT_FEES_DEFAULTS);
  saveFutFees();
  direction = DEFAULTS.dir;
  document.querySelectorAll('#calcModal .dir-btn').forEach(b => b.classList.toggle('active', b.dataset.dir === direction));
  document.querySelectorAll('#levQuick .lev-chip').forEach(c => c.classList.toggle('active', c.dataset.lev === String(DEFAULTS.lev)));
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
`SKILLCASH · Calculadora de Futuros
Dirección: ${direction.toUpperCase()}
Entrada: ${formatPrice(r.entry)}
Apalancamiento: ${levSlider.value}x
Liquidación: ${formatPrice(r.liq)}
Stop Loss: ${formatPrice(r.sl)} (-${numES(r.slMovePct, 2)}%)
Take Profit: ${formatPrice(r.tp)} (+${numES(r.tpMovePct, 2)}%)
R:R → 1 : ${numES(r.rr, 2)}${r.fees ? `
Break-even: ${formatPrice(r.fees.be)} (${r.fees.move >= 0 ? '+' : '-'}${numES(Math.abs(r.fees.move), 2, 3)}%)
Comisiones: ${numES(r.fees.total, 2, r.fees.total < 0.1 ? 4 : 2)} USDT` : ''}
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
    dir: direction,
    fin: futFeeIn.value,
    fout: futFeeOut.value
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
// se lee ya mismo: el ruteo inicial (30-core-07-arranque.js) limpia la direccion antes de usarla
const CALC_URL_QUERY = location.search;
function loadFromURL(){
  const params = new URLSearchParams(CALC_URL_QUERY);
  if(!params.has('entry') && !params.has('tool')) return;
  if(params.has('entry')) entryInput.value = params.get('entry');
  if(params.has('capital')) capitalInput.value = params.get('capital');
  if(params.has('sl')) slInput.value = params.get('sl');
  if(params.has('tp')) tpInput.value = params.get('tp');
  if(params.has('lev')){
    const levValue = params.get('lev');
    levSlider.value = levValue;
    levVal.textContent = levValue + 'x';
    document.querySelectorAll('#levQuick .lev-chip').forEach(c => c.classList.toggle('active', c.dataset.lev === levValue));
  }
  if(params.has('dir')){
    direction = params.get('dir') === 'short' ? 'short' : 'long';
    document.querySelectorAll('#calcModal .dir-btn').forEach(b => b.classList.toggle('active', b.dataset.dir === direction));
  }
  if(params.has('fin')) futFeeIn.value = params.get('fin');
  if(params.has('fout')) futFeeOut.value = params.get('fout');
  if(params.get('tool') === 'calculadora' && !calcModal.classList.contains('inline-mode')) openModal();
  calc();
}

calc();
// al final del arranque: openModal() usa funciones de modulos que cargan despues de este (partido en
// archivos, llamarla aqui mismo fallaba y el enlace compartido no abria la calculadora)
document.addEventListener('DOMContentLoaded', loadFromURL);

