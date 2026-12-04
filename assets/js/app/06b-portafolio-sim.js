// Modulo "portafolio-sim" (partido de portafolio-sim en dic-2026). Se carga con <script src> en orden (ver index.html): todos
// comparten el mismo ambito global, igual que cuando eran un solo archivo (assets/js/app.js).
const portfolioModal = document.getElementById('portfolioModal');
const portfolioPanel = portfolioModal.querySelector('.modal-panel');
const openPortfolioCard = document.getElementById('openPortfolioCard');
const sbPortfolioItem = document.querySelector('.sb-item[data-tool="portafolio"]');
const closePortfolio = document.getElementById('closePortfolio');

function openPortfolioModal(){ openModalGeneric(portfolioModal, portfolioPanel, closePortfolio); }
function closePortfolioModal(){ closeModalGeneric(portfolioModal); }
openPortfolioCard.addEventListener('click', openPortfolioModal);
sbPortfolioItem.addEventListener('click', openPortfolioModal);
closePortfolio.addEventListener('click', closePortfolioModal);
portfolioModal.addEventListener('click', (e) => { if(e.target === portfolioModal) closePortfolioModal(); });
