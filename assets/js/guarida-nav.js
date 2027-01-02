/* Barra rápida de La Guarida (21-dic-2026, pedido de Juan: "pasar de una herramienta a otra más fácil").
   Se mete sola en la cabecera de cada herramienta de La Guarida con página propia: botón "Herramientas" (lista de todas,
   la abierta marcada) + flechas ‹ › (anterior / siguiente). La ve todo el mundo; lo del Laboratorio, solo Juan (assets/js/acceso.js).
   Herramienta nueva con página propia: sumarla a TOOLS y cargar este archivo + guarida-nav.css en su página.
   En Gráfico Pro sale junto al logo (colores de su tema: bloque "CAMBIAR DE HERRAMIENTA" de grafico-pro.css). */
(function(){
'use strict';
const ACC = window.SKCAcceso; if(!ACC) return;
// dentro de un recuadro del Panel de La Guarida: sin barra ni botón de volver (el recuadro ya trae su nombre y "abrir en grande")
if(window.top !== window){ document.documentElement.classList.add('gn-embed'); return; }

// g = caja donde vive (mismo orden que La Guarida). Las flechas pasan solo entre las de la misma caja.
const CAJAS = { guarida: ['La Guarida', ''], ind: ['Indicadores', '#laboratorio-indicadores'], map: ['Mapas de liquidación', '#laboratorio-mapas'], his: ['Historial de pruebas', '#laboratorio-historial'] };
const TOOLS = [
  { g: 'guarida', n: 1, name: 'Gráfico Pro', href: '/herramientas/grafico-pro' },
  { g: 'guarida', n: 2, name: 'Lectura del Mercado', href: '/herramientas/lectura-del-mercado' },
  { g: 'guarida', n: 3, name: 'Olfato del Cazador', href: '/herramientas/olfato' },
  { g: 'guarida', n: 4, name: 'Panel de La Guarida', href: '/herramientas/panel-guarida' },
  { g: 'guarida', n: 5, name: 'Rango Esperado', href: '/herramientas/rango-esperado' },
  { g: 'guarida', n: 6, name: 'Bitácora del Cazador', href: '/bitacora', sinFlecha: 1 }, // vive en la pagina principal, sin esta barra: solo va en la lista
  { g: 'guarida', n: 7, name: 'Trampas del Océano', href: '/herramientas/trampas-del-oceano' },
  { g: 'guarida', n: 8, name: 'Barreras de Coral', href: '/herramientas/barreras-de-coral' },
  { g: 'ind', n: 1, name: 'Brújula del Océano', href: '/herramientas/brujula-del-oceano' },
  { g: 'ind', n: 2, name: 'Ojo del Depredador', href: '/herramientas/ojo-del-depredador' },
  { g: 'ind', n: 3, name: 'VMC', href: '/herramientas/vmc' },
  { g: 'ind', n: 4, name: 'Matrix', href: '/herramientas/matrix' },
  { g: 'ind', n: 5, name: 'Estela del Tiburón', href: '/herramientas/estela-del-tiburon' },
  { g: 'ind', n: '★', name: 'Comparación de indicadores', href: '/herramientas/comparacion-de-indicadores' },
  { g: 'map', n: 1, name: 'Zonas de Carnada', href: '/herramientas/zonas-de-carnada' },
  { g: 'map', n: 2, name: 'Marea de Liquidaciones', href: '/herramientas/marea-de-liquidaciones' },
  { g: 'map', n: 3, name: 'Corrientes Cruzadas', href: '/herramientas/corrientes-cruzadas' },
  { g: 'map', n: 4, name: 'Ecosonda de Liquidez', href: '/herramientas/ecosonda-de-liquidez' },
  { g: 'map', n: '★', name: 'Comparación de mapas', href: '/herramientas/laboratorio-submarino' },
  { g: 'his', n: 1, name: 'Cruce de Aroon en oro', href: '/herramientas/cruce-aroon-oro' }, // no funciono: solo queda como historial
  { g: 'his', n: 2, name: 'Compra nocturna de oro con CCI', href: '/herramientas/cci-nocturno-oro' },
].filter(t => t.g === 'guarida' || ACC.esDueno());
// si a esta persona todavía no se le abre, dice de qué tiburón es
const mio = ACC.usuario() ? ACC.memoria(ACC.usuario()) : -1, cierra = t => { const h = Object.keys(ACC.TABLA).find(k => ACC.TABLA[k].u === t.href), n = h && ACC.TABLA[h].n; return h && (mio !== null || ACC.esProbador()) && !ACC.puede(h, mio, ACC.usuario() || 'nadie').ok ? ACC.RANGOS[n][1].replace('Tiburón ', '') : ''; };
const here = location.pathname.replace(/\.html$/, '').replace(/\/$/, '');
const idx = TOOLS.findIndex(t => t.href === here);
const grupo = idx >= 0 ? TOOLS[idx].g : 'guarida', nav = TOOLS.filter(t => t.href && t.g === grupo && !t.sinFlecha); // las de su caja, en orden
const pos = nav.findIndex(t => t.href === here);
const prev = pos > 0 ? nav[pos - 1] : nav[nav.length - 1], next = pos >= 0 && pos < nav.length - 1 ? nav[pos + 1] : nav[0];

// Gráfico Pro (30-dic-2026, pedido de Juan): va junto al logo, sin flechas (al lado de la moneda parecería que cambian de moneda)
const GP = document.querySelector('.gp-top .gp-home');
const host = document.querySelector('.bc-top .bc-back') || document.querySelector('.of-top .of-back') || GP;
if(!host) return;
const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const ICO = {
  izq: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M15 18l-6-6 6-6"/></svg>',
  der: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 18l6-6-6-6"/></svg>',
  grid: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><rect x="3.5" y="3.5" width="7" height="7" rx="1.5"/><rect x="13.5" y="3.5" width="7" height="7" rx="1.5"/><rect x="3.5" y="13.5" width="7" height="7" rx="1.5"/><rect x="13.5" y="13.5" width="7" height="7" rx="1.5"/></svg>',
};
const box = document.createElement('div');
box.className = GP ? 'gn gn-gp gn-corto' : 'gn';
const flechas = !GP && nav.length > 1;
box.innerHTML =
  (!flechas ? '' : `<a class="gn-flecha" href="${prev.href}" title="Anterior: ${esc(prev.name)}" aria-label="Herramienta anterior: ${esc(prev.name)}">${ICO.izq}</a>`) +
  `<button type="button" class="gn-btn" aria-haspopup="true" aria-expanded="false" title="Cambiar de herramienta">${ICO.grid}<span>Herramientas</span><i class="gn-caret" aria-hidden="true">▾</i></button>` +
  (!flechas ? '' : `<a class="gn-flecha" href="${next.href}" title="Siguiente: ${esc(next.name)}" aria-label="Herramienta siguiente: ${esc(next.name)}">${ICO.der}</a>`) +
  `<div class="gn-pop" role="menu" hidden><div class="gn-pop-head">La Guarida<a href="/herramientas/rangos">Ver todas las tarjetas</a></div><div class="gn-lista">` +
  TOOLS.map((t, i) => (i && t.g !== TOOLS[i - 1].g ? `<div class="gn-caja">Laboratorio · ${esc(CAJAS[t.g][0])}<a href="/herramientas/rangos${CAJAS[t.g][1]}">Ver</a></div>` : '') + (t.href
    ? `<a role="menuitem" class="gn-item${i === idx ? ' gn-aqui' : ''}" href="${t.href}"${i === idx ? ' aria-current="page"' : ''}><b>${t.n}</b><span>${esc(t.name)}</span>${i === idx ? '<em>Aquí</em>' : cierra(t) ? `<em class="gn-cerr">${esc(cierra(t))}</em>` : ''}</a>`
    : `<span class="gn-item gn-off" aria-disabled="true"><b>${t.n}</b><span>${esc(t.name)}</span><em>Pronto</em></span>`)).join('') +
  `</div></div>`;
host.insertAdjacentElement('afterend', box);
const btn = box.querySelector('.gn-btn'), pop = box.querySelector('.gn-pop');
if(GP){
  // la lista es un menú más de Gráfico Pro (.gp-menu): se cierra con los demás. Va fuera de la barra porque la barra recorta lo que se sale
  pop.id = 'gnPop'; pop.classList.add('gp-menu'); btn.dataset.menu = pop.id; document.body.appendChild(pop);
  // el nombre "Herramientas" solo si cabe (cambia con la pantalla, las temporalidades favoritas y los datos del perpetuo)
  const aire = document.querySelector('.gp-top .gp-grow'); let txt = 104; // lo que ocupa el nombre: se mide al ponerlo, para que no se quede poniendo y quitando
  if(aire && window.ResizeObserver) new ResizeObserver(() => requestAnimationFrame(() => { const w = aire.clientWidth; if(box.classList.contains('gn-corto')){ if(w > txt + 8){ const w0 = box.offsetWidth; box.classList.remove('gn-corto'); txt = Math.max(txt, box.offsetWidth - w0); } } else if(w < 6) box.classList.add('gn-corto'); })).observe(aire); // en el cuadro siguiente: cambiar el tamaño mientras se mide daba un aviso de error
}
const ubica = () => { const b = btn.getBoundingClientRect(), y = Math.round(b.bottom + 6), chico = innerWidth <= 760; Object.assign(pop.style, { top: y + 'px', left: (chico ? 10 : Math.round(b.left)) + 'px', width: chico ? innerWidth - 20 + 'px' : '', maxHeight: Math.min(innerHeight - y - 12, 620) + 'px' }); };
const abre = v => { if(GP && v){ if(window.GPApp && GPApp.closeMenus) GPApp.closeMenus(pop); ubica(); } pop.hidden = !v; btn.setAttribute('aria-expanded', String(v)); if(v){ const a = pop.querySelector('.gn-aqui') || pop.querySelector('a.gn-item'); if(a){ a.focus({ preventScroll: true }); a.scrollIntoView({ block: 'nearest' }); } } };
btn.addEventListener('click', e => { e.stopPropagation(); abre(pop.hidden); });
document.addEventListener('click', e => { if(!pop.hidden && !box.contains(e.target) && !pop.contains(e.target)) abre(false); });
document.addEventListener('keydown', e => { if(e.key === 'Escape' && !pop.hidden){ abre(false); btn.focus(); } });
})();
