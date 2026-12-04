// Modulo "rentabilidad-ventana" (abrir/cerrar la ventana de Rentabilidad). Se carga con <script src> en orden (ver index.html): todos
// comparten el mismo ambito global, igual que cuando eran un solo archivo (assets/js/app.js).
/* ========= CALCULADORA DE RENTABILIDAD ========= */
const profitModal = document.getElementById('profitModal');
const profitPanel = profitModal.querySelector('.modal-panel');
const openProfitCard = document.getElementById('openProfitCard');
const sbProfitItem = document.querySelector('.sb-item[data-tool="rentabilidad"]');
const closeProfit = document.getElementById('closeProfit');

function openProfitModal(){ openModalGeneric(profitModal, profitPanel, closeProfit); }
function closeProfitModal(){ closeModalGeneric(profitModal); }
openProfitCard.addEventListener('click', openProfitModal);
sbProfitItem.addEventListener('click', openProfitModal);
closeProfit.addEventListener('click', closeProfitModal);
profitModal.addEventListener('click', (e) => { if(e.target === profitModal) closeProfitModal(); });
