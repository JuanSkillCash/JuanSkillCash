// Modulo "walletcompare" de lo que antes era assets/js/app.js (lineas 5115-5209), partido en dic-2026
// para que cada pagina cargue solo lo que usa. Se carga con <script src> en orden (ver
// index.html): todos comparten el mismo ambito global, igual que cuando eran un solo archivo.
/* ========= COMPARADOR DE WALLETS ========= */
const walletCompareModal = document.getElementById('walletCompareModal');
const walletComparePanel = walletCompareModal.querySelector('.modal-panel');
const openWalletCompareCard = document.getElementById('openWalletCompareCard');
const sbWalletCompareItem = document.querySelector('.sb-item[data-tool="walletcompare"]');
const closeWalletCompare = document.getElementById('closeWalletCompare');

function openWalletCompareModal(){ openModalGeneric(walletCompareModal, walletComparePanel, closeWalletCompare); computeWalletCompare(); renderWcCompareTable(); }
function closeWalletCompareModal(){ closeModalGeneric(walletCompareModal); }
openWalletCompareCard.addEventListener('click', openWalletCompareModal);
sbWalletCompareItem.addEventListener('click', openWalletCompareModal);
closeWalletCompare.addEventListener('click', closeWalletCompareModal);
walletCompareModal.addEventListener('click', (e) => { if(e.target === walletCompareModal) closeWalletCompareModal(); });

let wcFreq = 'diario';
const WC_FREQ_SCORE = { diario: 0, semanal: 1, mensual: 2, raravez: 3 };

document.querySelectorAll('#wcFreqToggle .mode-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('#wcFreqToggle .mode-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    wcFreq = btn.dataset.freq;
    computeWalletCompare();
  });
});

const wcAmountInput = document.getElementById('wcAmount');
wcAmountInput.addEventListener('input', computeWalletCompare);

document.querySelectorAll('#walletCompareModal .step-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    const targetId = btn.dataset.target;
    const dir = parseFloat(btn.dataset.dir);
    const input = document.getElementById(targetId);
    const current = parseFloat(input.value) || 0;
    const step = current >= 1000 ? 500 : 100;
    let next = Math.max(step, current + dir * step);
    input.value = next;
    computeWalletCompare();
  });
});

function computeWalletCompare(){
  const amount = parseFloat(wcAmountInput.value);
  const validAmount = validateField(wcAmountInput, 'f-wc-amount', amount > 0);
  if(!validAmount) return;

  let amountScore;
  if(amount < 500) amountScore = 0;
  else if(amount < 3000) amountScore = 1;
  else if(amount < 15000) amountScore = 2;
  else amountScore = 3;

  const freqScore = WC_FREQ_SCORE[wcFreq];
  const total = amountScore * 1.5 + freqScore;

  const titleEl = document.getElementById('wcRecommendationTitle');
  const textEl = document.getElementById('wcRecommendationText');

  if(total < 1.5){
    titleEl.textContent = '🔥 Todo en Hot Wallet';
    textEl.textContent = 'Con este monto y esta frecuencia, tener todo en una wallet caliente tiene sentido — el costo/incomodidad de una wallet fría no compensa el riesgo, que ya es bajo por el monto.';
  } else if(total < 3.5){
    titleEl.textContent = '⚖️ Mixto — más en Hot';
    textEl.textContent = 'Guarda una parte pequeña en una wallet fría como reserva, pero opera con la mayoría en caliente — sigues necesitando agilidad para lo que haces seguido.';
  } else if(total < 5.5){
    titleEl.textContent = '⚖️ Mixto — más en Cold';
    textEl.textContent = 'La mayoría de tu capital debería estar en una wallet fría. Deja en caliente solo lo que vayas a mover o usar en el corto plazo.';
  } else {
    titleEl.textContent = '🧊 Todo en Cold Wallet';
    textEl.textContent = 'Con este monto y esta frecuencia de movimiento, una wallet fría (hardware) es claramente lo recomendado — el riesgo de tenerlo todo conectado a internet ya no vale la pena.';
  }
}

function renderWcCompareTable(){
  const rows = [
    ['', 'Hot Wallet', 'Cold Wallet'],
    ['Seguridad frente a hackeos', 'Media/baja', 'Alta'],
    ['Comodidad para operar', 'Alta', 'Baja/media'],
    ['Velocidad de transacción', 'Inmediata', 'Requiere conectar el dispositivo'],
    ['Costo', 'Gratis', '$50–$200 (una vez)'],
    ['Riesgo de pérdida física', 'Bajo (recuperable con backup)', 'Si pierdes el dispositivo sin respaldo, pierdes el acceso'],
    ['Ideal para', 'Lo que usas seguido', 'Ahorro a largo plazo']
  ];
  const table = document.getElementById('wcCompareTable');
  table.innerHTML = rows.map((row, ri) =>
    row.map((cell, ci) => {
      let cls = 'wc-cell';
      if(ri === 0) cls += ' wc-head';
      else if(ci === 0) cls += ' wc-label';
      return '<div class="' + cls + '">' + cell + '</div>';
    }).join('')
  ).join('');
}

