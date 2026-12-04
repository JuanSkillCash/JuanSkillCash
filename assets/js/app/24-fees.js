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

const quizModal = document.getElementById('quizModal');
const quizPanel = quizModal.querySelector('.modal-panel');
const openQuizCard = document.getElementById('openQuizCard');
const sbQuizItem = document.querySelector('.sb-item[data-tool="quiz"]');
const closeQuiz = document.getElementById('closeQuiz');

function openQuizModal(){ openModalGeneric(quizModal, quizPanel, closeQuiz); resetQuiz(); }
function closeQuizModal(){ closeModalGeneric(quizModal); }
openQuizCard.addEventListener('click', openQuizModal);
sbQuizItem.addEventListener('click', openQuizModal);
closeQuiz.addEventListener('click', closeQuizModal);
quizModal.addEventListener('click', (e) => { if(e.target === quizModal) closeQuizModal(); });

let quizCurrentIndex = 0;
let quizAnswers = [];

function resetQuiz(){
  quizCurrentIndex = 0;
  quizAnswers = [];
  document.getElementById('quizQuestionView').style.display = 'block';
  document.getElementById('quizResultView').style.display = 'none';
  renderQuizQuestion();
}

function renderQuizQuestion(){
  const q = QUIZ_QUESTIONS[quizCurrentIndex];
  document.getElementById('quizStepLabel').textContent = 'Pregunta ' + (quizCurrentIndex + 1) + ' de ' + QUIZ_QUESTIONS.length;
  document.getElementById('quizProgressFill').style.width = (((quizCurrentIndex + 1) / QUIZ_QUESTIONS.length) * 100) + '%';
  document.getElementById('quizQuestionText').textContent = q.text;
  const optsEl = document.getElementById('quizOptions');
  optsEl.innerHTML = '';
  q.options.forEach(opt => {
    const btn = document.createElement('button');
    btn.className = 'quiz-option';
    btn.type = 'button';
    btn.textContent = opt.text;
    btn.addEventListener('click', () => selectQuizAnswer(opt.points));
    optsEl.appendChild(btn);
  });
  document.getElementById('quizBackBtn').disabled = quizCurrentIndex === 0;
}

function selectQuizAnswer(points){
  quizAnswers[quizCurrentIndex] = points;
  if(quizCurrentIndex < QUIZ_QUESTIONS.length - 1){
    quizCurrentIndex++;
    renderQuizQuestion();
  } else {
    showQuizResult();
  }
}

document.getElementById('quizBackBtn').addEventListener('click', () => {
  if(quizCurrentIndex > 0){
    quizCurrentIndex--;
    renderQuizQuestion();
  }
});

function showQuizResult(){
  const total = quizAnswers.reduce((s, p) => s + p, 0);
  let key;
  if(total <= 24) key = 'conservador';
  else if(total <= 34) key = 'moderado';
  else key = 'agresivo';
  const profile = QUIZ_PROFILES[key];

  document.getElementById('quizQuestionView').style.display = 'none';
  document.getElementById('quizResultView').style.display = 'block';
  document.getElementById('quizResultIcon').textContent = profile.icon;
  const titleEl = document.getElementById('quizResultTitle');
  titleEl.textContent = profile.title;
  titleEl.className = 'quiz-result-title ' + key;
  document.getElementById('quizResultDesc').textContent = profile.desc;
  document.getElementById('quizAllocRows').innerHTML = profile.alloc
    .map(([name, pct]) => '<div class="quiz-alloc-row">' + name + '<b>' + pct + '%</b></div>')
    .join('');

  try{ localStorage.setItem('skillcash_risk_profile', key); } catch(err){ /* almacenamiento no disponible */ }
}
document.getElementById('quizRetakeBtn').addEventListener('click', resetQuiz);

