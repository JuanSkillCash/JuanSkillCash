// Modulo "fifreedom" de lo que antes era assets/js/app.js (lineas 6403-6519), partido en dic-2026
// para que cada pagina cargue solo lo que usa. Se carga con <script src> en orden (ver
// index.html): todos comparten el mismo ambito global, igual que cuando eran un solo archivo.
/* ========= TIEMPO HASTA LA LIBERTAD FINANCIERA ========= */
const fiFreedomModal = document.getElementById('fiFreedomModal');
const fiFreedomPanel = fiFreedomModal.querySelector('.modal-panel');
const openFiFreedomCard = document.getElementById('openFiFreedomCard');
const sbFiFreedomItem = document.querySelector('.sb-item[data-tool="fifreedom"]');
const closeFiFreedom = document.getElementById('closeFiFreedom');

function openFiFreedomModal(){ openModalGeneric(fiFreedomModal, fiFreedomPanel, closeFiFreedom); computeFiFreedom(); setRandomPromoText('promoTextFi'); }
function closeFiFreedomModal(){ closeModalGeneric(fiFreedomModal); }
openFiFreedomCard.addEventListener('click', openFiFreedomModal);
sbFiFreedomItem.addEventListener('click', openFiFreedomModal);
closeFiFreedom.addEventListener('click', closeFiFreedomModal);
fiFreedomModal.addEventListener('click', (e) => { if(e.target === fiFreedomModal) closeFiFreedomModal(); });

const fiGoalInput = document.getElementById('fiGoal');
const fiCurrentInput = document.getElementById('fiCurrent');
const fiMonthlyInput = document.getElementById('fiMonthly');
const fiReturnSlider = document.getElementById('fiReturnSlider');
const fiReturnVal = document.getElementById('fiReturnVal');

[fiGoalInput, fiCurrentInput, fiMonthlyInput].forEach(inp => inp.addEventListener('input', computeFiFreedom));

fiReturnSlider.addEventListener('input', () => {
  fiReturnVal.textContent = fiReturnSlider.value + '%';
  document.querySelectorAll('#fiReturnQuick .lev-chip').forEach(c => c.classList.toggle('active', c.dataset.return === fiReturnSlider.value));
  computeFiFreedom();
});
document.querySelectorAll('#fiReturnQuick .lev-chip').forEach(chip => {
  chip.addEventListener('click', () => {
    fiReturnSlider.value = chip.dataset.return;
    fiReturnVal.textContent = chip.dataset.return + '%';
    document.querySelectorAll('#fiReturnQuick .lev-chip').forEach(c => c.classList.remove('active'));
    chip.classList.add('active');
    computeFiFreedom();
  });
});

document.querySelectorAll('#fiFreedomModal .step-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    const targetId = btn.dataset.target;
    const dir = parseFloat(btn.dataset.dir);
    const input = document.getElementById(targetId);
    const current = parseFloat(input.value) || 0;
    const step = current >= 1000 ? 500 : (current >= 100 ? 50 : 10);
    let next = Math.max(0, current + dir * step);
    input.value = next;
    computeFiFreedom();
  });
});

function computeFiFreedom(){
  const goal = parseFloat(fiGoalInput.value);
  const current = parseFloat(fiCurrentInput.value) || 0;
  const monthly = parseFloat(fiMonthlyInput.value);
  const annualReturn = parseFloat(fiReturnSlider.value) / 100;
  const monthlyReturn = annualReturn / 12;

  const validGoal = validateField(fiGoalInput, 'f-fi-goal', goal > 0);
  const validCurrent = validateField(fiCurrentInput, 'f-fi-current', current >= 0);
  const validMonthly = validateField(fiMonthlyInput, 'f-fi-monthly', monthly > 0);
  if(!validGoal || !validCurrent || !validMonthly) return;

  const capWarning = document.getElementById('fiCapWarning');

  if(current >= goal){
    document.getElementById('fiTimeResult').textContent = '¡Ya la alcanzaste! 🎉';
    document.getElementById('fiDateResult').textContent = 'Lo que ya tienes ahorrado supera tu meta.';
    document.getElementById('outFiContributed').textContent = numES(current, 2) + ' USD';
    document.getElementById('outFiGrowth').textContent = '—';
    document.getElementById('outFiMonths').textContent = '0';
    document.getElementById('outFiContribPct').textContent = '100%';
    capWarning.style.display = 'none';
    return;
  }

  // simulación mes a mes hasta alcanzar la meta (tope de 50 años para evitar bucles infinitos)
  let balance = current;
  let contributed = current;
  let months = 0;
  const maxMonths = 600;
  while(balance < goal && months < maxMonths){
    balance = balance * (1 + monthlyReturn) + monthly;
    contributed += monthly;
    months++;
  }

  if(months >= maxMonths && balance < goal){
    document.getElementById('fiTimeResult').textContent = 'Más de 50 años';
    document.getElementById('fiDateResult').textContent = 'Con estos números, no llegarías a tu meta en un plazo razonable — sube el aporte mensual o el rendimiento esperado.';
    capWarning.style.display = 'block';
    capWarning.textContent = '⚠️ La simulación se detuvo en 50 años sin alcanzar la meta. Prueba con un aporte mensual más alto o revisa si tu meta es razonable para tu horizonte de tiempo.';
    document.getElementById('outFiContributed').textContent = numES(contributed, 2) + ' USD';
    document.getElementById('outFiGrowth').textContent = numES(balance - contributed, 2) + ' USD';
    document.getElementById('outFiMonths').textContent = '600+';
    document.getElementById('outFiContribPct').textContent = numES((contributed / balance) * 100, 1) + '%';
    return;
  }

  capWarning.style.display = 'none';
  const years = Math.floor(months / 12);
  const remMonths = months % 12;
  const timeText = (years > 0 ? years + (years === 1 ? ' año' : ' años') : '') + (years > 0 && remMonths > 0 ? ' y ' : '') + (remMonths > 0 ? remMonths + (remMonths === 1 ? ' mes' : ' meses') : (years === 0 ? '0 meses' : ''));

  const targetDate = new Date();
  targetDate.setMonth(targetDate.getMonth() + months);
  const dateStr = targetDate.toLocaleDateString('es-ES', { year: 'numeric', month: 'long' });

  document.getElementById('fiTimeResult').textContent = timeText;
  document.getElementById('fiDateResult').textContent = 'Llegarías a tu meta aproximadamente en ' + dateStr + '.';

  const growth = balance - contributed;
  document.getElementById('outFiContributed').textContent = numES(contributed, 2) + ' USD';
  document.getElementById('outFiGrowth').textContent = numES(growth, 2) + ' USD';
  document.getElementById('outFiMonths').textContent = String(months);
  document.getElementById('outFiContribPct').textContent = numES((contributed / balance) * 100, 1) + '%';
}

