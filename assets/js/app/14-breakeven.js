// Modulo "breakeven" de lo que antes era assets/js/app.js (lineas 5320-5440), partido en dic-2026
// para que cada pagina cargue solo lo que usa. Se carga con <script src> en orden (ver
// index.html): todos comparten el mismo ambito global, igual que cuando eran un solo archivo.
/* ========= CALCULADORA DE BREAK-EVEN ========= */
const breakevenModal = document.getElementById('breakevenModal');
const breakevenPanel = breakevenModal.querySelector('.modal-panel');
const openBreakevenCard = document.getElementById('openBreakevenCard');
const sbBreakevenItem = document.querySelector('.sb-item[data-tool="breakeven"]');
const closeBreakeven = document.getElementById('closeBreakeven');

function openBreakevenModal(){ openModalGeneric(breakevenModal, breakevenPanel, closeBreakeven); computeBreakeven(); setRandomPromoText('promoTextBreakeven'); }
function closeBreakevenModal(){ closeModalGeneric(breakevenModal); }
openBreakevenCard.addEventListener('click', openBreakevenModal);
sbBreakevenItem.addEventListener('click', openBreakevenModal);
closeBreakeven.addEventListener('click', closeBreakevenModal);
breakevenModal.addEventListener('click', (e) => { if(e.target === breakevenModal) closeBreakevenModal(); });

let beMode = 'spot';
const BE_CASHBACK = 0.20; // 20% cashback de Bitunix sobre la comisión

document.querySelectorAll('#breakevenModal .mode-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    beMode = btn.dataset.bemode;
    document.querySelectorAll('#breakevenModal .mode-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    document.getElementById('beLevField').style.display = beMode === 'futuros' ? 'block' : 'none';
    document.getElementById('beLevNormalCard').style.display = beMode === 'futuros' ? 'block' : 'none';
    document.getElementById('beLevCashbackCard').style.display = beMode === 'futuros' ? 'block' : 'none';
    document.getElementById('beModeNote').textContent = beMode === 'spot'
      ? 'En Spot, la comisión se paga sobre tu capital al comprar y al vender.'
      : 'En Futuros, la comisión se paga sobre el tamaño de la posición (capital × apalancamiento) — por eso el % de movimiento de precio necesario no cambia con el apalancamiento, pero el rendimiento que necesitas sobre TU capital sí, porque el apalancamiento lo multiplica.';
    computeBreakeven();
  });
});

const beFeeEntryInput = document.getElementById('beFeeEntry');
const beFeeExitInput = document.getElementById('beFeeExit');
const beCapitalInput = document.getElementById('beCapital');
const beLevSlider = document.getElementById('beLevSlider');
const beLevVal = document.getElementById('beLevVal');

[beFeeEntryInput, beFeeExitInput, beCapitalInput].forEach(inp => inp.addEventListener('input', computeBreakeven));
beLevSlider.addEventListener('input', () => {
  beLevVal.textContent = beLevSlider.value + 'x';
  document.querySelectorAll('#breakevenModal .lev-chip').forEach(c => c.classList.toggle('active', c.dataset.lev === beLevSlider.value));
  computeBreakeven();
});
document.querySelectorAll('#breakevenModal .lev-chip').forEach(chip => {
  chip.addEventListener('click', () => {
    beLevSlider.value = chip.dataset.lev;
    beLevVal.textContent = chip.dataset.lev + 'x';
    document.querySelectorAll('#breakevenModal .lev-chip').forEach(c => c.classList.remove('active'));
    chip.classList.add('active');
    computeBreakeven();
  });
});
document.querySelectorAll('#breakevenModal .step-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    const targetId = btn.dataset.target;
    const dir = parseFloat(btn.dataset.dir);
    const input = document.getElementById(targetId);
    const current = parseFloat(input.value) || 0;
    const isFeeField = targetId === 'beFeeEntry' || targetId === 'beFeeExit';
    const step = isFeeField ? 0.01 : (current >= 1000 ? 100 : 10);
    let next = Math.max(step, current + dir * step);
    const decimals = isFeeField ? 2 : 2;
    next = parseFloat(next.toFixed(decimals));
    input.value = next;
    computeBreakeven();
  });
});

function computeBreakeven(){
  const feeEntryPct = parseFloat(beFeeEntryInput.value);
  const feeExitPct = parseFloat(beFeeExitInput.value);
  const capital = parseFloat(beCapitalInput.value);
  const lev = beMode === 'futuros' ? parseFloat(beLevSlider.value) : 1;

  const validFeeEntry = validateField(beFeeEntryInput, 'f-be-fee-entry', feeEntryPct > 0);
  const validFeeExit = validateField(beFeeExitInput, 'f-be-fee-exit', feeExitPct > 0);
  const validCapital = validateField(beCapitalInput, 'f-be-capital', capital > 0);
  if(!validFeeEntry || !validFeeExit || !validCapital){
    ['outBeNormal','outBeCashback','outFeeNormal','outFeeCashback','outBeLevNormal','outBeLevCashback'].forEach(id => document.getElementById(id).textContent = '—');
    return;
  }

  const feeEntryDecimal = feeEntryPct / 100;
  const feeExitDecimal = feeExitPct / 100;
  const feeEntryDecimalCB = feeEntryDecimal * (1 - BE_CASHBACK);
  const feeExitDecimalCB = feeExitDecimal * (1 - BE_CASHBACK);

  let bePctNormal, bePctCashback, feeDollarNormal, feeDollarCashback;

  if(beMode === 'spot'){
    bePctNormal = ((1 / ((1 - feeEntryDecimal) * (1 - feeExitDecimal))) - 1) * 100;
    bePctCashback = ((1 / ((1 - feeEntryDecimalCB) * (1 - feeExitDecimalCB))) - 1) * 100;
    feeDollarNormal = capital * (1 - (1 - feeEntryDecimal) * (1 - feeExitDecimal));
    feeDollarCashback = capital * (1 - (1 - feeEntryDecimalCB) * (1 - feeExitDecimalCB));
  } else {
    bePctNormal = feeEntryPct + feeExitPct;
    bePctCashback = (feeEntryPct + feeExitPct) * (1 - BE_CASHBACK);
    const notional = capital * lev;
    feeDollarNormal = notional * (feeEntryDecimal + feeExitDecimal);
    feeDollarCashback = notional * (feeEntryDecimalCB + feeExitDecimalCB);
  }

  const savings = feeDollarNormal - feeDollarCashback;

  document.getElementById('outBeNormal').textContent = numES(bePctNormal, 3) + '%';
  document.getElementById('outBeCashback').textContent = numES(bePctCashback, 3) + '%';
  document.getElementById('outFeeNormal').textContent = '$' + numES(feeDollarNormal, 2);
  document.getElementById('outFeeCashback').textContent = '$' + numES(feeDollarCashback, 2);
  document.getElementById('outSavings').textContent = '$' + numES(savings, 2);
  document.getElementById('outSavingsSub').textContent =
    'por esta operación — tu break-even baja de ' + numES(bePctNormal, 3) + '% a ' + numES(bePctCashback, 3) + '% solo por el cashback de Bitunix.';

  if(beMode === 'futuros'){
    const bePctLevNormal = bePctNormal * lev;
    const bePctLevCashback = bePctCashback * lev;
    document.getElementById('outBeLevNormal').textContent = numES(bePctLevNormal, 2) + '%';
    document.getElementById('outBeLevCashback').textContent = numES(bePctLevCashback, 2) + '%';
  }
}

