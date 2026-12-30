/* Grafico Pro - guia corta de la primera visita (dic-2026, pedido de Juan). Cinco pasos que senalan cada parte. NO tapa ni bloquea nada:
   se puede usar el grafico mientras se lee. Sale una sola vez (skc-gp-guia) y solo a quien nunca habia entrado; se vuelve a abrir desde
   la rueda de Configuracion. */
(function(){
'use strict';
const A = window.GPApp; if(!A || A.embed) return;
const K = 'skc-gp-guia', $ = s => document.querySelector(s), ve = e => { if(!e) return null; const r = e.getBoundingClientRect(); return r.width > 4 && r.height > 4 && r.right > 0 && r.left < innerWidth && r.bottom > 0 && r.top < innerHeight ? r : null; };
const PASOS = [
  ['#gpSymBtn', 'Busca lo que quieras ver', 'Cripto, acciones, oro, dominancia, CPI… Toca aquí o simplemente empieza a escribir.'],
  ['#gpTfs', 'Elige la temporalidad', 'De segundos a 1 mes. Con la flechita encuentras más, marcas tus favoritas o pones la tuya, como 45 minutos.'],
  ['#gpIndBtn', 'Agrega indicadores', 'Más de 40, con buscador. Interés abierto, liquidaciones y funding están en “Futuros y flujo”.'],
  ['#gpTools', 'Dibuja', 'Líneas, Fibonacci y más. Con “Largo” o “Corto” ves tu operación en dólares: cuánto ganas, cuánto pierdes y dónde te liquidan.'],
  ['#gpShot', 'Compártelo', 'Desde la cámara descargas la imagen o creas un enlace con tus dibujos. A la derecha tienes tus listas, alertas y noticias.'],
];
let caja = null, aro = null, i = 0, antes = null;
function cierra(){ if(!caja) return; caja.remove(); aro.remove(); caja = aro = null; removeEventListener('resize', coloca); try { localStorage.setItem(K, '1'); localStorage.removeItem('skc-gp-guia-espera'); } catch(e){} if(antes && antes.focus) antes.focus({ preventScroll: true }); }
function coloca(){
  if(!caja) return; const r = ve($(PASOS[i][0])), w = caja.offsetWidth, h = caja.offsetHeight, m = 10;
  if(!r){ aro.hidden = true; caja.style.left = Math.max(m, (innerWidth - w) / 2) + 'px'; caja.style.top = Math.max(m, innerHeight - h - 90) + 'px'; return; }
  const x = Math.max(4, r.left - 4), y = Math.max(4, r.top - 4), x2 = Math.min(innerWidth - 4, r.right + 4), y2 = Math.min(innerHeight - 4, r.bottom + 4);
  aro.hidden = false; Object.assign(aro.style, { left: x + 'px', top: y + 'px', width: x2 - x + 'px', height: y2 - y + 'px' });
  const alto = y2 - y > innerHeight * 0.4; // la barra de dibujo de la izquierda: la tarjeta va al lado
  const L = alto ? (x2 + m + w < innerWidth ? x2 + m : x - w - m) : r.left + r.width / 2 - w / 2, T = alto ? Math.max(70, innerHeight * 0.22) : y2 + m + h < innerHeight ? y2 + m : y - h - m;
  caja.style.left = Math.max(m, Math.min(L, innerWidth - w - m)) + 'px'; caja.style.top = Math.max(m, Math.min(T, innerHeight - h - m)) + 'px';
}
function pinta(){
  const p = PASOS[i], fin = i === PASOS.length - 1;
  caja.innerHTML = '<div class="gp-guia-n">' + (i + 1) + ' de ' + PASOS.length + '</div><b>' + p[1] + '</b><p>' + p[2] + '</p><div class="gp-guia-b"><button type="button" class="gp-link" data-g="x">' + (fin ? 'Cerrar' : 'Saltar') + '</button>' + (i ? '<button type="button" class="gp-set-reset" data-g="a">Atrás</button>' : '') + '<button type="button" class="gp-primary" data-g="s">' + (fin ? '¡Listo!' : 'Siguiente') + '</button></div>';
  coloca();
}
function abre(){
  if(caja) return; antes = document.activeElement; i = 0;
  aro = document.createElement('div'); aro.className = 'gp-guia-aro'; aro.setAttribute('aria-hidden', 'true');
  caja = document.createElement('div'); caja.className = 'gp-guia'; caja.setAttribute('role', 'dialog'); caja.setAttribute('aria-label', 'Guía rápida de Gráfico Pro');
  document.body.append(aro, caja); pinta(); addEventListener('resize', coloca);
  caja.addEventListener('click', e => { const b = e.target.closest('[data-g]'); if(!b) return; if(b.dataset.g === 'x' || b.dataset.g === 's' && i === PASOS.length - 1){ cierra(); return; } i += b.dataset.g === 'a' ? -1 : 1; pinta(); const s = caja.querySelector('[data-g="s"]'); if(s) s.focus({ preventScroll: true }); });
}
document.addEventListener('keydown', e => { if(e.key === 'Escape' && caja) cierra(); });
document.addEventListener('click', e => { if(e.target.closest('[data-guia]')){ const m = e.target.closest('.gp-modal'); if(m) A.closeModal(m); abre(); } });
window.GPGuia = { abre, cierra };
if(window.GPVisita || window.__gpNueva !== true) return;
if(window.top !== window){ try { localStorage.setItem('skc-gp-guia-espera', '1'); } catch(e){} return; } // en un recuadro del Panel de La Guarida estorba: sale cuando lo abra en grande
let n = 0; const t = setInterval(() => { if(A.bars().length && !document.body.classList.contains('gp-modal-open')){ clearInterval(t); setTimeout(() => { if(!document.body.classList.contains('gp-modal-open')) abre(); }, 900); } else if(++n > 40) clearInterval(t); }, 400);
})();
