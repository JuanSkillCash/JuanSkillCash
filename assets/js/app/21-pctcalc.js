// Modulo "pctcalc" de lo que antes era assets/js/app.js (lineas 6658-6754), partido en dic-2026
// para que cada pagina cargue solo lo que usa. Se carga con <script src> en orden (ver
// index.html): todos comparten el mismo ambito global, igual que cuando eran un solo archivo.
/* ========= CALCULADORA DE PORCENTAJES ========= */
const pctCalcModal = document.getElementById('pctCalcModal');
const pctCalcPanel = pctCalcModal.querySelector('.modal-panel');
const openPctCalcCard = document.getElementById('openPctCalcCard');
const sbPctCalcItem = document.querySelector('.sb-item[data-tool="pctcalc"]');
const closePctCalc = document.getElementById('closePctCalc');

function openPctCalcModal(){ openModalGeneric(pctCalcModal, pctCalcPanel, closePctCalc); computeAllPct(); }
function closePctCalcModal(){ closeModalGeneric(pctCalcModal); }
openPctCalcCard.addEventListener('click', openPctCalcModal);
sbPctCalcItem.addEventListener('click', openPctCalcModal);
closePctCalc.addEventListener('click', closePctCalcModal);
pctCalcModal.addEventListener('click', (e) => { if(e.target === pctCalcModal) closePctCalcModal(); });

document.querySelectorAll('#pctCalcTabs .cat-tab').forEach(tab => {
  tab.addEventListener('click', () => {
    document.querySelectorAll('#pctCalcTabs .cat-tab').forEach(t => t.classList.remove('active'));
    tab.classList.add('active');
    const mode = tab.dataset.pctmode;
    document.getElementById('pctPanelWhatpct').style.display = mode === 'whatpct' ? 'block' : 'none';
    document.getElementById('pctPanelPctof').style.display = mode === 'pctof' ? 'block' : 'none';
    document.getElementById('pctPanelChange').style.display = mode === 'change' ? 'block' : 'none';
    document.getElementById('pctPanelDiff').style.display = mode === 'diff' ? 'block' : 'none';
  });
});

function pctParse(id){
  const v = parseFloat(document.getElementById(id).value.replace(',', '.'));
  return isNaN(v) ? 0 : v;
}

function computeWhatpct(){
  const a = pctParse('pctA1');
  const b = pctParse('pctB1');
  const resultEl = document.getElementById('pctResultWhatpct');
  const subEl = document.getElementById('pctSubWhatpct');
  if(b === 0){ resultEl.textContent = '—'; subEl.textContent = 'El número B no puede ser 0'; return; }
  const pct = (a / b) * 100;
  resultEl.textContent = numES(pct, 2) + '%';
  subEl.textContent = a + ' es el ' + numES(pct, 2) + '% de ' + b;
}

function computePctof(){
  const pct = pctParse('pctA2');
  const of = pctParse('pctB2');
  const resultEl = document.getElementById('pctResultPctof');
  const subEl = document.getElementById('pctSubPctof');
  const result = (pct / 100) * of;
  resultEl.textContent = numES(result, 2);
  subEl.textContent = 'El ' + pct + '% de ' + of + ' es ' + numES(result, 2);
}

let pctChangeDirection = 'up';
document.querySelectorAll('#pctChangeDir .mode-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('#pctChangeDir .mode-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    pctChangeDirection = btn.dataset.dir;
    computeChange();
  });
});

function computeChange(){
  const a = pctParse('pctA3');
  const pct = pctParse('pctB3');
  const resultEl = document.getElementById('pctResultChange');
  const subEl = document.getElementById('pctSubChange');
  const factor = pctChangeDirection === 'up' ? (1 + pct / 100) : (1 - pct / 100);
  const result = a * factor;
  resultEl.textContent = numES(result, 2);
  const verb = pctChangeDirection === 'up' ? 'sube' : 'baja';
  subEl.textContent = 'Si ' + a + ' ' + verb + ' ' + pct + '%, el nuevo número es ' + numES(result, 2);
}

function computeDiff(){
  const a = pctParse('pctA4');
  const b = pctParse('pctB4');
  const resultEl = document.getElementById('pctResultDiff');
  const subEl = document.getElementById('pctSubDiff');
  if(a === 0){ resultEl.textContent = '—'; subEl.textContent = 'El número inicial no puede ser 0'; return; }
  const change = ((b - a) / a) * 100;
  const sign = change >= 0 ? '+' : '';
  resultEl.textContent = sign + numES(change, 2) + '%';
  subEl.textContent = 'De ' + a + ' a ' + b + ' es un cambio de ' + sign + numES(change, 2) + '%';
}

function computeAllPct(){
  computeWhatpct();
  computePctof();
  computeChange();
  computeDiff();
}
['pctA1','pctB1'].forEach(id => document.getElementById(id).addEventListener('input', computeWhatpct));
['pctA2','pctB2'].forEach(id => document.getElementById(id).addEventListener('input', computePctof));
['pctA3','pctB3'].forEach(id => document.getElementById(id).addEventListener('input', computeChange));
['pctA4','pctB4'].forEach(id => document.getElementById(id).addEventListener('input', computeDiff));

