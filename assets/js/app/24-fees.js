// Modulo "fees" de lo que antes era assets/js/app.js (lineas 7553-7745), partido en dic-2026
// para que cada pagina cargue solo lo que usa. Se carga con <script src> en orden (ver
// index.html): todos comparten el mismo ambito global, igual que cuando eran un solo archivo.
/* ========= CALCULADORA DE COMISIONES ========= */
const feesModal = document.getElementById('feesModal');
const feesPanel = feesModal.querySelector('.modal-panel');
const openFeesCard = document.getElementById('openFeesCard');
const sbFeesItem = document.querySelector('.sb-item[data-tool="fees"]');
const closeFees = document.getElementById('closeFees');

function openFeesModal(){ openModalGeneric(feesModal, feesPanel, closeFees); computeFees(); setRandomPromoText('promoTextFees'); }
function closeFeesModal(){ closeModalGeneric(feesModal); }
openFeesCard.addEventListener('click', openFeesModal);
sbFeesItem.addEventListener('click', openFeesModal);
closeFees.addEventListener('click', closeFeesModal);
feesModal.addEventListener('click', (e) => { if(e.target === feesModal) closeFeesModal(); });

const feesVolumeInput = document.getElementById('feesVolume');
const feesMakerPctInput = document.getElementById('feesMakerPct');
const feesTakerPctInput = document.getElementById('feesTakerPct');
const feesMakerSlider = document.getElementById('feesMakerSlider');
const feesSplitVal = document.getElementById('feesSplitVal');

feesMakerSlider.addEventListener('input', () => {
  const m = feesMakerSlider.value;
  feesSplitVal.textContent = m + '% Maker (límite) / ' + (100 - m) + '% Taker (mercado)';
  document.querySelectorAll('#feesStyleQuick .curated-asset-btn').forEach(b => b.classList.toggle('active', b.dataset.makerpct === m));
  computeFees();
});

document.querySelectorAll('#feesStyleQuick .curated-asset-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    const m = btn.dataset.makerpct;
    feesMakerSlider.value = m;
    feesSplitVal.textContent = m + '% Maker (límite) / ' + (100 - m) + '% Taker (mercado)';
    document.querySelectorAll('#feesStyleQuick .curated-asset-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    computeFees();
  });
});
[feesVolumeInput, feesMakerPctInput, feesTakerPctInput].forEach(inp => inp.addEventListener('input', computeFees));

document.querySelectorAll('#feesModal .step-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    const targetId = btn.dataset.target;
    const dir = parseFloat(btn.dataset.dir);
    const input = document.getElementById(targetId);
    const current = parseFloat(input.value) || 0;
    let step;
    if(targetId === 'feesVolume') step = current >= 5000 ? 500 : 100;
    else step = 0.01;
    let next = Math.max(0, current + dir * step);
    const decimals = targetId === 'feesVolume' ? 2 : 4;
    next = parseFloat(next.toFixed(decimals));
    input.value = next;
    computeFees();
  });
});

const FEES_PRESETS = {
  spot: { maker: 0.10, taker: 0.10 },
  futuros: { maker: 0.02, taker: 0.06 },
  vip: { maker: 0.00, taker: 0.03 }
};
document.querySelectorAll('#feesModal .mode-btn[data-feespreset]').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('#feesModal .mode-btn[data-feespreset]').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    const preset = FEES_PRESETS[btn.dataset.feespreset];
    feesMakerPctInput.value = preset.maker;
    feesTakerPctInput.value = preset.taker;
    computeFees();
  });
});

function computeFees(){
  const volume = parseFloat(feesVolumeInput.value);
  const makerPct = parseFloat(feesMakerPctInput.value);
  const takerPct = parseFloat(feesTakerPctInput.value);
  const makerShare = parseFloat(feesMakerSlider.value) / 100;
  const takerShare = 1 - makerShare;

  const validVolume = validateField(feesVolumeInput, 'f-fees-volume', volume > 0);
  const validMaker = validateField(feesMakerPctInput, 'f-fees-maker', makerPct >= 0);
  const validTaker = validateField(feesTakerPctInput, 'f-fees-taker', takerPct >= 0);
  if(!validVolume || !validMaker || !validTaker) return;

  const makerPaid = volume * makerShare * (makerPct / 100);
  const takerPaid = volume * takerShare * (takerPct / 100);
  const totalMonth = makerPaid + takerPaid;
  const totalYear = totalMonth * 12;
  const effectivePct = volume > 0 ? (totalMonth / volume) * 100 : 0;
  const allTakerTotal = volume * (takerPct / 100);

  document.getElementById('outFeesMakerPaid').textContent = numES(makerPaid, 2) + ' USD';
  document.getElementById('outFeesTakerPaid').textContent = numES(takerPaid, 2) + ' USD';
  document.getElementById('outFeesTotalMonth').textContent = numES(totalMonth, 2) + ' USD';
  document.getElementById('outFeesTotalYear').textContent = numES(totalYear, 2) + ' USD';
  document.getElementById('outFeesEffectivePct').textContent = numES(effectivePct, 3) + '%';
  document.getElementById('outFeesAllTaker').textContent = numES(allTakerTotal, 2) + ' USD';

  const tipNote = document.getElementById('feesMakerTipNote');
  const diffVsAllTaker = allTakerTotal - totalMonth;
  if(diffVsAllTaker > 0.01){
    tipNote.innerHTML = '💡 Operar más como <b>Maker (límite)</b> en vez de <b>Taker (mercado)</b> te está ahorrando <b>' + numES(diffVsAllTaker, 2) + ' USD al mes</b> — si fueras 100% Taker pagarías eso de más.';
  } else {
    tipNote.innerHTML = '💡 Tu comisión Maker y Taker son casi iguales en este exchange — en ese caso no hay mucha ventaja en usar órdenes límite solo por el costo.';
  }

  const cashback = totalMonth * 0.20;
  document.getElementById('outFeesCashback').textContent = 'Recuperas ' + numES(cashback, 2) + ' USD/mes (' + numES(cashback * 12, 2) + ' USD/año)';
  document.getElementById('outFeesCashbackSub').textContent = 'Con eso, tu comisión mensual real baja de ' + numES(totalMonth, 2) + ' a ' + numES(totalMonth - cashback, 2) + ' USD.';
}
