// Modulo "portadas": la parte liviana de "Portadas de The Economist" (/herramientas/portadas, grupo Comunidad del menu): analisis de las
// portadas de The Economist, pista por pista. Lo pesado (assets/js/portadas.js + assets/css/portadas.css) se baja al abrirla.
// Los textos y las zonas de cada portada viven en assets/portadas/<fecha>/datos.json. Como sumar una: docs/portadas.md
const SKC_PORTADA_INICIAL = location.hash.slice(1); // #2026-12-19: el arranque limpia la direccion, se guarda antes
function skcPortadasEstilo(){
  const href = '/assets/css/portadas.css?v=2a6089b4'; // ?v= lo pone build_pages.py
  if(document.querySelector('link[data-portadas]')) return Promise.resolve();
  return new Promise((ok, mal) => {
    const l = document.createElement('link');
    l.rel = 'stylesheet'; l.href = href; l.dataset.portadas = '1';
    l.onload = () => ok(); l.onerror = () => { l.remove(); mal(new Error('no se pudo cargar ' + href)); };
    document.head.appendChild(l);
  });
}
// la llama showCategoryDetail('portadas') (01-core-01-base.js) cada vez que se muestra la pagina
function skcShowPortadas(){
  const box = document.getElementById('skcPortadas');
  if(!box || box.dataset.lista) return;
  box.innerHTML = '<p class="skc-prog-loading">Abriendo la portada…</p>';
  Promise.all([skcPortadasEstilo(), loadScriptOnce('/assets/js/portadas.js?v=1aea73ec')]) // ?v= lo pone build_pages.py
    .then(() => window.skcPortadasPinta(box, SKC_PORTADA_INICIAL))
    .then(() => { box.dataset.lista = '1'; })
    .catch(() => {
      box.innerHTML = '<p class="skc-prog-loading">No se pudo cargar. Revisa tu conexión.<br><button type="button" class="a-btn" style="margin-top:14px">Reintentar</button></p>';
      box.querySelector('button').addEventListener('click', skcShowPortadas);
    });
}
