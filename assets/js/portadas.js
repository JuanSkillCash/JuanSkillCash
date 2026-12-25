/* "Portadas de The Economist" (/herramientas/portadas): cada portada es una investigacion que se recorre. Se carga solo al abrir la pagina
   (29f-portadas.js). Aqui NO hay textos de ninguna portada: todo sale de assets/portadas/indice.json y <fecha>/datos.json.
   Zonas: [centro x, centro y, radio x, radio y] como fraccion de la imagen (0 a 1). Ver docs/portadas.md */
(function(){
const NS = 'http://www.w3.org/2000/svg';
const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const ico = d => '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + d + '</svg>';
const I = { ant: ico('<path d="m15 5-7 7 7 7"/>'), sig: ico('<path d="m9 5 7 7-7 7"/>'), play: ico('<path d="M8 5v14l11-7z"/>'), pausa: ico('<path d="M9 5v14M15 5v14"/>'),
  fuera: ico('<path d="M14 4h6v6M20 4l-9 9M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5"/>'),
  todo: ico('<path d="M9 4H4v5M15 4h5v5M9 20H4v-5M15 20h5v-5"/>'), hilo: ico('<circle cx="5" cy="6" r="2"/><circle cx="19" cy="10" r="2"/><circle cx="8" cy="19" r="2"/><path d="m7 6.7 10 2.6M17.4 11.3 9.5 17.6"/>') };
const FUENTE = { titular: 'Lo dice la portada', revista: 'Lo contó la revista', probable: 'Probable', sin: 'Sin explicación' };
const quieto = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
const angosto = () => matchMedia('(max-width: 900px)').matches;
const lee = k => { try{ return JSON.parse(localStorage.getItem(k) || '{}') || {}; }catch(e){ return {}; } };
const pide = url => skcFetch(url).then(r => { if(!r.ok) throw new Error(url + ' ' + r.status); return r.json(); });
const fechaCorta = iso => { const [a, m, d] = iso.split('-').map(Number); return d + ' ' + ['ene','feb','mar','abr','may','jun','jul','ago','sep','oct','nov','dic'][m - 1] + ' ' + a; };

let D = null, indice = [], box = null, oye = false, el = {}, votos = {}, act = null, hilo = null, tour = null, medida = null;
const LL = () => 'skc-portada-' + D.id; // el veredicto de cada quien se guarda solo en su navegador
const pista = id => D.pistas.find(p => p.id === id);
const punto = p => p.punto || p.zona; // donde va su boton y la chinche del hilo
const claves = () => D.pistas.filter(p => p.clave);

/* ---------- el estante: un monton de revistas por mes y uno por cada edicion especial (`tipo` en indice.json) ---------- */
const MES = ['Enero','Febrero','Marzo','Abril','Mayo','Junio','Julio','Agosto','Septiembre','Octubre','Noviembre','Diciembre'];
const ESPECIAL = { anual: ['Anual', '<circle cx="12" cy="12" r="8.5"/><path d="M3.5 12h17M12 3.5c3 3 3 14 0 17M12 3.5c-3 3-3 14 0 17"/>'], navidad: ['Navidad', '<path d="M12 3 7 10h3l-4 6h12l-4-6h3zM12 16v5"/>'],
  cripto: ['Cripto', '<circle cx="12" cy="12" r="9"/><path d="M9.4 8.2h3.9a1.9 1.9 0 0 1 0 3.8H9.4zM9.4 12h4.4a1.9 1.9 0 0 1 0 3.8H9.4zM11.4 6.4v1.8M11.4 15.8v1.8"/>'] };
const ARCHIVO = 'https://www.economist.com/weeklyedition/archive'; // todas las portadas, en la pagina de la revista (24-dic-2026, pedido de Juan)
const corta = f => f.replace(/ de (\p{L}+|\d+)/gu, (m, w) => ' ' + (isNaN(w) ? w.slice(0, 3) : w)); // "31 oct al 6 nov 2026"
const mini = x => x.imagen.replace('portada.webp', 'mini.webp');
const cuantas = n => n + (n === 1 ? ' portada' : ' portadas');
const mesDe = x => { const m = x.id.slice(0, 7); return x.tipo && !indice.some(y => !y.tipo && y.id.startsWith(m)) ? x.tipo : m; }; // una especial sin mas portadas de su mes (la anual, las navidades viejas) solo va en su monton
let monton = null; // clave del monton abierto: 'todas', 'navidad', '2026-12'...
const enMonton = k => indice.filter(x => k === 'todas' || x.tipo === k || mesDe(x) === k);
const nombreMonton = k => k === 'todas' ? 'Todas' : ESPECIAL[k] ? ESPECIAL[k][0] : MES[+k.slice(5) - 1];
function pila(k){
  const v = enMonton(k), on = k === monton, orden = k === 'todas' ? v.filter((x, i) => i % Math.max(1, Math.floor(v.length / 5)) === 1 || v.length < 5) : ESPECIAL[k] ? v : v.filter(x => !x.tipo).concat(v.filter(x => x.tipo)); // la especial ya tiene su propio monton
  const abanico = orden.slice(0, k === 'todas' ? 5 : 3).reverse();
  return '<button type="button" class="pt-pila' + (on ? ' on' : '') + '" data-monton="' + k + '" aria-pressed="' + on + '"><span class="pt-hojas n' + abanico.length + '">' + abanico.map(x => '<img src="' + esc(mini(x)) + '" alt="" loading="lazy" decoding="async">').join('') +
    (ESPECIAL[k] ? '<em>' + ico(ESPECIAL[k][1]) + '</em>' : '') + '</span><b>' + nombreMonton(k) + '</b><i>' + cuantas(v.length) + '</i></button>';
}
function pintaArchivo(reparte){
  const c = box.querySelector('.pt-archivo'); if(!c) return;
  if(!monton || !enMonton(monton).some(x => x.id === D.id) && !reparte) monton = mesDe(indice.find(x => x.id === D.id));
  const viejo = c.querySelector('.pt-estante'), corrido = viejo ? viejo.scrollLeft : null, meses = [...new Set(indice.map(mesDe))].filter(m => !ESPECIAL[m]);
  let h = pila('todas') + Object.keys(ESPECIAL).filter(k => enMonton(k).length).map(pila).join(''), ano = '';
  meses.forEach(m => { if(m.slice(0, 4) !== ano){ ano = m.slice(0, 4); h += '<span class="pt-ano">' + ano + '</span>'; } h += pila(m); });
  c.innerHTML = '<div class="pt-arch-t"><h3 class="pt-h">¿Qué portadas quieres ver?</h3><p class="pt-sub">Cada montón es un mes. Toca uno para abrirlo.</p><a class="pt-b pt-oficial" href="' + ARCHIVO + '" target="_blank" rel="noopener noreferrer">' + I.fuera + '<span>Archivo oficial de The Economist</span></a></div>' +
    '<div class="pt-riel"><div class="pt-estante" role="group" aria-label="Portadas por mes y ediciones especiales">' + h + '</div>' +
    '<button type="button" class="pt-b pt-corre" data-corre="-1" aria-label="Ver los montones de antes">' + I.ant + '</button><button type="button" class="pt-b pt-corre" data-corre="1" aria-label="Ver más montones">' + I.sig + '</button></div>' +
    '<div class="pt-fila' + (reparte ? ' reparte' : '') + '" role="group" aria-label="' + nombreMonton(monton) + '">' + enMonton(monton).map((x, i) =>
      '<button type="button" class="pt-tapa' + (x.id === D.id ? ' on' : '') + '" aria-current="' + (x.id === D.id) + '" data-portada="' + esc(x.id) + '" style="--i:' + Math.min(i, 8) + '"><img src="' + esc(mini(x)) + '" alt="" loading="lazy" decoding="async"><span><b>' + esc(x.titulo) + '</b><i>' + esc(corta(x.fecha)) + '</i>' +
      (x.tipo ? '<em>' + esc(x.tipo === 'navidad' ? 'Navidad · Vale por dos semanas' : x.edicion === 'Edición semanal' ? ESPECIAL[x.tipo][0] : x.edicion) + '</em>' : '') + '</span></button>').join('') + '</div>';
  const e = c.querySelector('.pt-estante'), p = e.querySelector('.on'), f = c.querySelector('.pt-fila'), t = f.querySelector('.on');
  e.scrollLeft = corrido === null ? Math.max(0, p.offsetLeft - (e.clientWidth - p.offsetWidth) / 2) : corrido;
  if(t) f.scrollLeft = t.offsetLeft - 4;
  const orilla = () => { c.querySelector('[data-corre="-1"]').hidden = e.scrollLeft < 4; c.querySelector('[data-corre="1"]').hidden = e.scrollLeft + e.clientWidth > e.scrollWidth - 4; };
  e.addEventListener('scroll', orilla, { passive: true }); orilla();
}

/* ---------- pestanas: el analisis de cada portada, y el grafico de Bitcoin con todas las de cripto juntas (portadas-btc.js) ---------- */
const PESTANAS = { portadas: ['Portadas', 'El análisis de cada una', '<rect x="4" y="3" width="11" height="15" rx="1.5"/><path d="M18 6.5 20 7l-3 14-9-1.6M7.5 7h4M7.5 10.5h4"/>'],
  bitcoin: ['Bitcoin y las portadas', 'Qué hizo el precio después de cada una', '<path d="M3 17l5-5 4 3 8-9M20 6h-5M20 6v5M3 21h18"/>'] };
const vista = k => box.querySelector('.pt-vista[data-vista="' + k + '"]');
function pestanas(){
  box.innerHTML = '<div class="pt-tabs" role="tablist" aria-label="Qué quieres ver">' + Object.keys(PESTANAS).map(k => '<button type="button" role="tab" id="pt-tab-' + k + '" aria-controls="pt-vista-' + k + '" data-tab="' + k + '">' + ico(PESTANAS[k][2]) + '<b>' + PESTANAS[k][0] + '</b><span>' + PESTANAS[k][1] + '</span></button>').join('') + '</div>' +
    Object.keys(PESTANAS).map(k => '<div class="pt-vista" role="tabpanel" id="pt-vista-' + k + '" aria-labelledby="pt-tab-' + k + '" data-vista="' + k + '"></div>').join('');
}
const direccion = h => { if(indice.length > 1) replaceRoute(history.state, routePathForCategory('portadas') + '#' + h); };
function pestana(k){
  if(k !== 'portadas') paraTour();
  box.querySelectorAll('[data-tab]').forEach(b => { const on = b.dataset.tab === k; b.setAttribute('aria-selected', String(on)); b.tabIndex = on ? 0 : -1; });
  box.querySelectorAll('.pt-vista').forEach(v => { v.hidden = v.dataset.vista !== k; });
  direccion(k === 'bitcoin' ? k : D.id);
  if(k === 'bitcoin') cargaBtc();
}
async function cargaBtc(){
  const v = vista('bitcoin'); if(v.dataset.lista) return; v.dataset.lista = '1';
  v.innerHTML = '<p class="skc-prog-loading">Abriendo el gráfico…</p>';
  try{
    const antes = window.LightweightCharts; // el Grafico en Vivo usa otra version de la misma libreria: no se la cambiamos
    await loadScriptOnce('/assets/vendor/lightweight-charts-5.3.0/lightweight-charts.standalone.production.js');
    const LW = cargaBtc.LW = cargaBtc.LW || window.LightweightCharts; if(antes) window.LightweightCharts = antes;
    await loadScriptOnce('/assets/js/portadas-btc.js?v=e30b9b60'); // ?v= lo pone build_pages.py
    await window.skcPortadasBtc(v, { indice, esc, I, mini, corta, quieto, LW, analisis: id => carga(id).then(() => { pestana('portadas'); alaVista(); }).catch(() => showWipToast('⚠️ No se pudo cargar esa portada. Intenta de nuevo.')) });
  }catch(e){
    delete v.dataset.lista; v.innerHTML = '<p class="skc-prog-loading">No se pudo cargar el gráfico. Revisa tu conexión.<br><button type="button" class="a-btn" data-otra-btc style="margin-top:14px">Reintentar</button></p>';
  }
}

/* ---------- armado ---------- */
function armazon(){
  const n = D.pistas.length;
  vista('portadas').innerHTML =
    (indice.length > 1 ? '<section class="skc-plate pt-archivo"></section>' : '') +
    '<section class="skc-plate pt-mesa"><div class="pt-izq"><div class="pt-escena" tabindex="0" role="group" aria-label="Portada interactiva. Usa las flechas para pasar de pista en pista.">' +
      '<div class="pt-lienzo"><img class="pt-foto" src="' + esc(D.imagen) + '" alt="Portada de The Economist, ' + esc(D.fecha) + '" draggable="false">' +
      '<svg class="pt-capa" viewBox="0 0 ' + D.ancho + ' ' + D.alto + '" preserveAspectRatio="none" aria-hidden="true"><defs><mask id="ptHueco"><rect width="100%" height="100%" fill="#fff"/><g class="pt-huecos"></g></mask></defs>' +
      '<rect class="pt-sombra" width="100%" height="100%" mask="url(#ptHueco)"/><g class="pt-hilo"></g><g class="pt-aro"></g></svg>' +
      '<div class="pt-puntos">' + D.pistas.map(p => '<button type="button" class="pt-punto' + (p.clave ? ' es-clave' : '') + '" data-pista="' + p.id + '" style="left:' + punto(p)[0] * 100 + '%;top:' + punto(p)[1] * 100 + '%" aria-label="' + esc(p.nombre) + '">' + (p.clave ? claves().indexOf(p) + 1 : '') + '</button>').join('') + '</div></div>' +
      '<div class="pt-cuenta" aria-hidden="true"><i></i></div></div>' +
    '<div class="pt-mandos"><button type="button" class="pt-b" data-m="ant" aria-label="Pista anterior">' + I.ant + '</button>' +
      '<button type="button" class="pt-b pt-b-tour" data-m="tour">' + I.play + '<span>Recorrido</span></button>' +
      '<button type="button" class="pt-b" data-m="sig" aria-label="Pista siguiente">' + I.sig + '</button>' +
      '<button type="button" class="pt-b pt-b-todo" data-m="todo">' + I.todo + '<span>Ver completa</span></button></div></div>' +
    '<div class="pt-panel" aria-live="polite"></div></section>' +
    '<section class="skc-plate pt-bloque"><h3 class="pt-h">El hilo rojo</h3><p class="pt-sub">Pistas que juntas cuentan una historia. Toca una para ver el hilo sobre la portada.</p><div class="pt-hilos">' +
      D.hilos.map(h => '<button type="button" class="pt-hilo-b" data-hilo="' + h.id + '">' + I.hilo + '<b>' + esc(h.nombre) + '</b><span>' + h.ids.length + ' pistas</span></button>').join('') + '</div></section>' +
    '<section class="skc-plate pt-bloque"><h3 class="pt-h">Las ' + n + ' pistas</h3><p class="pt-sub">Cada recorte es un pedacito de la portada. Tócalo para verlo de cerca.</p><div class="pt-recortes">' + D.pistas.map(recorte).join('') + '</div></section>' +
    '<section class="skc-plate pt-bloque pt-teoria"><h3 class="pt-h">La teoría completa</h3><div class="pt-actos">' + D.teoria.map(t => '<article class="pt-caja"><h4>' + esc(t[0]) + '</h4><p>' + esc(t[1]) + '</p></article>').join('') + '</div>' +
      '<div class="pt-caja pt-otra"><h4>La otra cara</h4>' + D.otra_cara.map(t => '<p>' + esc(t) + '</p>').join('') + '</div></section>' +
    // teorias que circulan sobre la portada completa (opcional): [titulo, 'Teoría' | 'Falso', texto]
    (D.internet && D.internet.length ? '<section class="skc-plate pt-bloque"><h3 class="pt-h">Lo que circula en internet</h3><p class="pt-sub">Teorías que la gente comparte sobre la portada completa. No son nuestras y ninguna está comprobada.</p><div class="pt-actos">' +
      D.internet.map(t => '<article class="pt-caja"><h4>' + esc(t[0]) + ' <em' + (t[1] === 'Falso' ? ' class="es-falso"' : '') + '>' + esc(t[1]) + '</em></h4><p>' + esc(t[2]) + '</p></article>').join('') + '</div></section>' : '') +
    '<section class="skc-plate pt-bloque pt-bloque-com" hidden><h3 class="pt-h">Lo que dice la gente<span class="pt-com-n"></span></h3><p class="pt-sub">Cuenta qué ves tú en la portada. Para comentar una pista en especial, ábrela y escribe ahí.</p>' + cajaCom('') + '</section>' +
    '<p class="pt-pie">Esto es una interpretación para pensar y conversar: no son hechos comprobados ni consejos de inversión. Portada © The Economist, mostrada para comentarla; SkillCash no tiene relación con la revista.' +
      (D.fuentes && D.fuentes.length ? '<br>Fuentes: ' + D.fuentes.map(f => '<a href="' + esc(f[1]) + '" target="_blank" rel="noopener noreferrer">' + esc(f[0]) + '</a>').join(' · ') : '') + '</p>';
  const q = s => box.querySelector(s);
  el = { mesa: q('.pt-mesa'), escena: q('.pt-escena'), lienzo: q('.pt-lienzo'), huecos: q('.pt-huecos'), hilo: q('.pt-hilo'), aro: q('.pt-aro'), panel: q('.pt-panel'), cuenta: q('.pt-cuenta i'), tour: q('[data-m="tour"]') };
  pintaArchivo(false);
}
function recorte(p){
  const T = 76, a = p.zona[2] * D.ancho, b = p.zona[3] * D.alto, [x, y] = p.recorte || p.zona, r = p.recorte ? p.recorte[2] * D.ancho : Math.max(Math.min(a, b) * 1.2, Math.max(a, b) * .85), k = T / (2 * r);
  const w = D.ancho * k, h = D.alto * k, lim = (v, t) => Math.min(0, Math.max(T - t, v));
  return '<button type="button" class="pt-recorte" data-pista="' + p.id + '"><i style="background-image:url(' + esc(D.imagen) + ');background-size:' + w.toFixed(1) + 'px ' + h.toFixed(1) + 'px;background-position:' +
    lim(T / 2 - x * w, w).toFixed(1) + 'px ' + lim(T / 2 - y * h, h).toFixed(1) + 'px"></i><span>' + esc(p.nombre) + '</span></button>';
}

/* ---------- camara ---------- */
function mide(){
  const W = el.escena.clientWidth, H = el.escena.clientHeight, r = D.ancho / D.alto, iw = Math.min(W, H * r);
  medida = { W, H, iw, ih: iw / r };
  el.lienzo.style.width = iw + 'px'; el.lienzo.style.height = iw / r + 'px';
}
function camara(z){ // z = zona o null (portada completa)
  const { W, H, iw, ih } = medida;
  let s = 1, tx = (W - iw) / 2, ty = (H - ih) / 2;
  if(z){
    s = Math.max(1.15, Math.min(4, W * .7 / (2 * z[2] * iw), H * .7 / (2 * z[3] * ih)));
    const pone = (c, t, V) => t * s <= V ? (V - t * s) / 2 : Math.min(0, Math.max(V - t * s, V / 2 - c * t * s));
    tx = pone(z[0], iw, W); ty = pone(z[1], ih, H);
  }
  // grosor parejo del circulo y del hilo sin importar el acercamiento: --u = cuantas unidades del dibujo mide 1 px de pantalla
  el.lienzo.style.setProperty('--u', (D.ancho / (iw * s)).toFixed(4));
  el.lienzo.style.transform = 'translate(' + tx.toFixed(1) + 'px,' + ty.toFixed(1) + 'px) scale(' + s.toFixed(4) + ')';
}
const cajaDe = ids => { // zona que abarca varias pistas
  const q = ids.map(id => pista(id).zona), x0 = Math.min(...q.map(z => z[0] - z[2])), x1 = Math.max(...q.map(z => z[0] + z[2])), y0 = Math.min(...q.map(z => z[1] - z[3])), y1 = Math.max(...q.map(z => z[1] + z[3]));
  return [(x0 + x1) / 2, (y0 + y1) / 2, (x1 - x0) / 2, (y1 - y0) / 2];
};
const nuevo = (t, at) => { const e = document.createElementNS(NS, t); for(const k in at) e.setAttribute(k, at[k]); return e; };
// circulo de marcador, hecho a mano: da un poco mas de una vuelta y no cierra perfecto
function aroMano(z){
  const cx = z[0] * D.ancho, cy = z[1] * D.alto, a = z[2] * D.ancho * 1.05, b = z[3] * D.alto * 1.05, pts = [];
  for(let i = 0; i <= 46; i++){ const t = -2.2 + i / 46 * 6.9, k = 1 + .035 * Math.sin(t * 1.7 + 1) + i / 46 * .035; pts.push((cx + a * k * Math.cos(t)).toFixed(1) + ' ' + (cy + b * k * Math.sin(t)).toFixed(1)); }
  return 'M' + pts.join('L');
}
function capa(ids, conHilo){
  el.huecos.replaceChildren(); el.aro.replaceChildren(); el.hilo.replaceChildren();
  ids.forEach(id => {
    const z = pista(id).zona;
    el.huecos.appendChild(nuevo('ellipse', { cx: z[0] * D.ancho, cy: z[1] * D.alto, rx: z[2] * D.ancho * 1.04, ry: z[3] * D.alto * 1.04, fill: '#000' }));
    if(!conHilo){ const d = aroMano(z); ['pt-aro-b', 'pt-aro-r'].forEach(c => el.aro.appendChild(nuevo('path', { d, class: c, pathLength: 1 }))); }
  });
  if(conHilo){
    const c = ids.map(id => { const z = punto(pista(id)); return [z[0] * D.ancho, z[1] * D.alto]; });
    const d = 'M' + c.map(p => p.map(v => v.toFixed(1)).join(' ')).join('L');
    ['pt-cuerda-b', 'pt-cuerda'].forEach(k => el.hilo.appendChild(nuevo('path', { d, class: k, pathLength: 1 })));
    c.forEach(p => el.hilo.appendChild(nuevo('circle', { cx: p[0], cy: p[1], r: 6, class: 'pt-chinche' })));
  }
}

/* ---------- panel ---------- */
const barras = n => '<span class="pt-barras" role="img" aria-label="Nivel de sospecha ' + n + ' de 5">' + [1, 2, 3, 4, 5].map(i => '<i' + (i <= n ? ' class="on"' : '') + '></i>').join('') + '</span>';
function resumenVotos(){
  const v = Object.values(votos), m = v.filter(x => x === 'mensaje').length;
  if(!v.length) return '<p class="pt-vere">Cuando revises una pista, di si te parece casualidad o mensaje. Aquí verás tu veredicto.</p>';
  const pc = Math.round(m / v.length * 100);
  return '<div class="pt-vere"><b>Tu veredicto</b><div class="pt-medidor"><i style="width:' + pc + '%"></i></div><span>De ' + v.length + (v.length === 1 ? ' pista revisada, ' : ' pistas revisadas, ') + m + (m === 1 ? ' te parece' : ' te parecen') + ' mensaje.</span></div>';
}
function panelInicio(){
  el.panel.innerHTML = '<div class="pt-kick">' + esc(D.edicion) + '</div><h2 class="pt-tit">' + esc(D.titulo) + '</h2><p class="pt-fecha">' + esc(D.fecha) + '</p><p class="pt-entrada">' + esc(D.entrada) + '</p>' +
    '<button type="button" class="pt-empieza" data-m="tour">' + I.play + 'Empezar el recorrido</button><p class="pt-ayuda">O toca cualquier parte de la portada. Los puntos con número son las ' + claves().length + ' pistas clave.</p><ol class="pt-claves">' + claves().map((p, i) => '<li><button type="button" data-pista="' + p.id + '"><i>' + (i + 1) + '</i>' + esc(p.nombre) + '</button></li>').join('') + '</ol>' + resumenVotos();
}
function panelPista(p){
  const v = votos[p.id], lista = tour ? claves() : D.pistas, i = lista.indexOf(p);
  el.panel.innerHTML = '<div class="pt-kick"><span>' + (i >= 0 ? 'Pista ' + (i + 1) + ' de ' + lista.length : 'Pista') + '</span><span class="pt-sos">Sospecha ' + barras(p.sospecha) + '</span></div><h2 class="pt-tit">' + esc(p.nombre) + '</h2>' +
    '<div class="pt-capa-t"><h4>Lo que se ve</h4><p>' + esc(p.ve) + '</p></div>' +
    '<div class="pt-capa-t"><h4>La explicación oficial <em class="es-' + p.fuente + '">' + FUENTE[p.fuente] + '</em></h4><p>' + esc(p.oficial) + '</p></div>' +
    (p.redes ? '<div class="pt-capa-t es-redes"><h4>Lo que dicen en internet</h4><p>' + esc(p.redes) + '</p></div>' : '') +
    '<div class="pt-capa-t es-teoria"><h4>La teoría</h4><p>' + esc(p.teoria) + '</p></div>' +
    (p.mercado ? '<div class="pt-capa-t"><h4>Ojo de trader</h4><p>' + esc(p.mercado) + '</p></div>' : '') +
    '<div class="pt-voto" role="group" aria-label="Tu veredicto"><span>¿Tú qué crees?</span><button type="button" data-voto="casualidad" aria-pressed="' + (v === 'casualidad') + '">Casualidad</button><button type="button" data-voto="mensaje" aria-pressed="' + (v === 'mensaje') + '">Mensaje</button></div>' + cajaCom(p.id);
}
function panelHilo(h){
  el.panel.innerHTML = '<div class="pt-kick">El hilo rojo</div><h2 class="pt-tit">' + esc(h.nombre) + '</h2><div class="pt-capa-t es-teoria"><p>' + esc(h.texto) + '</p></div><div class="pt-pasos">' +
    h.ids.map(id => '<button type="button" data-pista="' + id + '">' + esc(pista(id).nombre) + '</button>').join('') + '</div>';
}
function pinta(){
  const abierto = !!(act || hilo);
  el.mesa.classList.toggle('abierta', abierto); el.mesa.classList.toggle('con-hilo', !!hilo);
  mide(); // en celular la portada se encoge al abrir una pista
  if(hilo){ capa(hilo.ids, true); camara(cajaDe(hilo.ids)); panelHilo(hilo); }
  else if(act){ capa([act.id]); camara(act.zona); panelPista(act); }
  else { capa([]); camara(null); panelInicio(); }
  el.panel.scrollTop = 0;
  if(!quieto()){ el.panel.classList.remove('entra'); void el.panel.offsetWidth; el.panel.classList.add('entra'); }
  box.querySelectorAll('.pt-recorte,.pt-punto').forEach(b => { b.classList.toggle('on', !!act && b.dataset.pista === act.id); });
  box.querySelectorAll('.pt-recorte').forEach(b => { b.dataset.voto = votos[b.dataset.pista] || ''; });
  if(com) pintaCom();
  box.querySelectorAll('.pt-hilo-b').forEach(b => b.setAttribute('aria-pressed', String(!!hilo && b.dataset.hilo === hilo.id)));
}
function alaVista(){ // si la portada quedo fuera de la pantalla (se toco un recorte o un hilo de mas abajo)
  const r = el.mesa.getBoundingClientRect(), alto = parseFloat(getComputedStyle(el.mesa).scrollMarginTop) || 0;
  if(r.top < alto - 4 || r.top > innerHeight * .35) el.mesa.scrollIntoView({ behavior: quieto() ? 'auto' : 'smooth', block: 'start' });
}
function abre(p, mover){ hilo = null; act = p; pinta(); if(mover !== false) alaVista(); }
function abreHilo(h){ paraTour(); act = null; hilo = h; pinta(); alaVista(); }
function completa(){ paraTour(); act = hilo = null; pinta(); }
function paso(d){
  const l = tour ? claves() : D.pistas, i = act ? l.indexOf(act) : (d > 0 ? -1 : 0);
  if(tour && d > 0 && i === l.length - 1){ completa(); return; }
  abre(l[(i + d + l.length) % l.length]);
  if(tour) cuentaAtras();
}

/* ---------- recorrido: pasa solo por las pistas clave, con tiempo para leer cada una ---------- */
function cuentaAtras(){
  clearTimeout(tour.reloj);
  const p = act, letras = (p.ve + p.oficial + p.teoria + (p.redes || '') + (p.mercado || '')).length;
  tour.queda = Math.max(9000, letras * 58); arranca();
}
function arranca(){
  tour.desde = Date.now(); tour.total = tour.total && tour.pausado ? tour.total : tour.queda; tour.pausado = false;
  const hecho = 1 - tour.queda / tour.total;
  el.cuenta.style.transition = 'none'; el.cuenta.style.transform = 'scaleX(' + hecho + ')'; void el.cuenta.offsetWidth;
  el.cuenta.style.transition = 'transform ' + tour.queda + 'ms linear'; el.cuenta.style.transform = 'scaleX(1)';
  tour.reloj = setTimeout(() => paso(1), tour.queda); botonTour();
}
function pausa(){
  clearTimeout(tour.reloj); tour.queda = Math.max(1500, tour.queda - (Date.now() - tour.desde)); tour.pausado = true;
  const t = getComputedStyle(el.cuenta).transform; el.cuenta.style.transition = 'none'; el.cuenta.style.transform = t; botonTour();
}
function empiezaTour(){ tour = {}; abre(claves()[0]); cuentaAtras(); }
function paraTour(){ if(!tour) return; clearTimeout(tour.reloj); tour = null; el.cuenta.style.transition = 'none'; el.cuenta.style.transform = 'scaleX(0)'; botonTour(); }
function botonTour(){
  const va = tour && !tour.pausado;
  el.tour.innerHTML = (va ? I.pausa : I.play) + '<span>' + (va ? 'Pausar' : tour ? 'Seguir' : 'Recorrido') + '</span>';
  el.mesa.classList.toggle('en-tour', !!tour);
}

/* ---------- toques ---------- */
function enPortada(e){ // tocar cualquier parte de la pista sirve, no solo el puntico: gana la zona mas ajustada
  const r = el.lienzo.getBoundingClientRect(), x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height;
  const hit = D.pistas.map(p => ({ p, d: Math.hypot((x - p.zona[0]) / p.zona[2], (y - p.zona[1]) / p.zona[3]), t: p.zona[2] * p.zona[3] })).filter(q => q.d <= 1.05).sort((a, b) => a.t - b.t)[0];
  return hit && hit.p;
}
function clic(e){
  const b = e.target.closest('button');
  if(b && box.contains(b)){
    if(b.dataset.c) accionCom(b);
    else if(b.dataset.tab) pestana(b.dataset.tab);
    else if(b.dataset.otraBtc !== undefined) cargaBtc();
    else if(b.dataset.pista){ paraTour(); abre(pista(b.dataset.pista)); }
    else if(b.dataset.hilo){ const h = D.hilos.find(x => x.id === b.dataset.hilo); if(hilo === h) completa(); else abreHilo(h); }
    else if(b.dataset.voto){
      if(votos[act.id] === b.dataset.voto) delete votos[act.id]; else votos[act.id] = b.dataset.voto;
      try{ localStorage.setItem(LL(), JSON.stringify(votos)); }catch(err){}
      el.panel.querySelectorAll('[data-voto]').forEach(x => x.setAttribute('aria-pressed', String(votos[act.id] === x.dataset.voto)));
      const c = box.querySelector('.pt-recorte[data-pista="' + act.id + '"]'); if(c) c.dataset.voto = votos[act.id] || '';
    }
    else if(b.dataset.monton){ monton = b.dataset.monton; pintaArchivo(true); box.querySelector('.pt-pila.on').focus({ preventScroll: true }); }
    else if(b.dataset.corre){ const e = box.querySelector('.pt-estante'); e.scrollBy({ left: b.dataset.corre * e.clientWidth * .7, behavior: quieto() ? 'auto' : 'smooth' }); }
    else if(b.dataset.portada) carga(b.dataset.portada).catch(() => showWipToast('⚠️ No se pudo cargar esa portada. Intenta de nuevo.'));
    else if(b.dataset.m === 'todo') completa();
    else if(b.dataset.m === 'tour'){ if(!tour) empiezaTour(); else if(tour.pausado) arranca(); else pausa(); }
    else if(b.dataset.m) paso(b.dataset.m === 'sig' ? 1 : -1);
    return;
  }
  if(e.target.closest('.pt-escena')){
    if(act || hilo){ completa(); return; } // con una pista abierta, tocar la imagen vuelve a la portada completa
    const p = enPortada(e); if(p) abre(p);
  }
}
function tecla(e){
  if(e.target.closest('textarea')) return; // escribiendo un comentario
  if(e.key === 'ArrowRight') paso(1); else if(e.key === 'ArrowLeft') paso(-1); else if(e.key === 'Escape' && (act || hilo)) completa(); else return;
  e.preventDefault();
}

/* ---------- comentarios (scripts/sql/create_portada_comentarios.sql) ----------
   Una sola lista por portada; se pinta en dos partes: dentro de cada pista (los de esa pista) y abajo (todos). Si la tabla aun no
   existe en la base, no se muestra nada. Las reglas de verdad (enlaces, insultos, limites, quien borra) las pone la base, no esta pagina. */
const MAX = 400;
const REGLA = { sin_enlaces: 'No se permiten enlaces en los comentarios.', muy_seguido: 'Vas muy rápido. Espera unos segundos y publica de nuevo.', limite_del_dia: 'Llegaste al máximo de comentarios por hoy.' };
let com = null, borrador = {}, cuantos = {};
const comInicio = () => ({ lista: null, estado: 'cargando', uid: currentUser ? currentUser.id : null });
const esDueno = () => !!currentUser && currentUser.id === 'e4309251-6078-4233-aab3-6ab8d6c624e1'; // solo muestra botones: el permiso lo revisa la base
const nCom = id => com && com.lista ? com.lista.filter(c => c.pista === id && !c.oculto).length : 0;
function hace(iso){
  const m = Math.round((Date.now() - new Date(iso)) / 60000);
  return m < 1 ? 'ahora' : m < 60 ? 'hace ' + m + ' min' : m < 1440 ? 'hace ' + Math.round(m / 60) + ' h' : m < 43200 ? 'hace ' + Math.round(m / 1440) + ' d' : fechaCorta(iso.slice(0, 10));
}
async function cargaCom(){
  const mia = com = Object.assign(comInicio(), { lista: com && com.portada === D.id ? com.lista : null, portada: D.id });
  let r;
  try{ r = await Promise.race([sbClient.rpc('portada_comentarios_lista', { p_portada: D.id }), new Promise((ok, mal) => setTimeout(() => mal(new Error('tarda')), 15000))]); }
  catch(e){ r = { error: e }; }
  if(mia !== com) return; // mientras tanto cambio de portada o de cuenta
  if(r.error || !Array.isArray(r.data)) com.estado = /PGRST202|42883/.test(r.error && r.error.code) ? 'no' : 'falla';
  else { com.lista = r.data; com.estado = 'ok'; }
  pintaCom(true);
}
const cajaCom = id => '<div class="pt-com" data-com="' + (id || '') + '" hidden><div class="pt-com-form"></div><p class="pt-com-msg" role="status"></p><div class="pt-com-lista"></div></div>';
function pintaCom(conForm){
  box.querySelectorAll('.pt-com').forEach(c => {
    const id = c.dataset.com;
    c.hidden = com.estado === 'no'; const bl = c.closest('.pt-bloque-com'); if(bl) bl.hidden = c.hidden;
    if(conForm || !c.querySelector('.pt-com-form').firstChild) formCom(c, id);
    const l = com.lista && com.lista.filter(x => !id || x.pista === id), caja = c.querySelector('.pt-com-lista');
    if(!l){ caja.innerHTML = com.estado === 'falla' ? '<p class="pt-com-nada">No se pudieron cargar los comentarios. <button type="button" class="pt-com-l" data-c="otra">Reintentar</button></p>' : '<p class="pt-com-nada">Cargando comentarios…</p>'; return; }
    const ver = cuantos[id] || (id ? 4 : 8);
    caja.innerHTML = l.length ? l.slice(0, ver).map(x => unCom(x, id)).join('') + (l.length > ver ? '<button type="button" class="pt-b pt-com-mas" data-c="mas">Ver más comentarios</button>' : '')
      : '<p class="pt-com-nada">' + (id ? 'Nadie ha comentado esta pista. Empieza tú.' : 'Todavía no hay comentarios. Empieza tú.') + '</p>';
  });
  const h = box.querySelector('.pt-com-n'); if(h) h.textContent = com.lista && com.lista.length ? ' (' + com.lista.length + ')' : '';
  box.querySelectorAll('.pt-recorte').forEach(b => { const n = nCom(b.dataset.pista), i = b.querySelector('i'); i.innerHTML = n ? '<em title="' + n + (n === 1 ? ' comentario' : ' comentarios') + '">' + n + '</em>' : ''; });
}
function unCom(x, id){
  const p = !id && x.pista && pista(x.pista);
  return '<article class="pt-un' + (x.oculto ? ' es-oculto' : '') + '" data-id="' + esc(x.id) + '"><header><b>' + esc(x.nombre) + '</b><time>' + hace(x.creado) + '</time>' +
    (p ? '<button type="button" class="pt-com-p" data-pista="' + p.id + '">' + esc(p.nombre) + '</button>' : '') + '</header><p>' + esc(x.texto) + '</p>' +
    (x.oculto ? '<small>' + (esDueno() ? 'Oculto: solo lo ven tú y quien lo escribió.' : 'En revisión: por ahora solo lo ves tú.') + '</small>' : '') +
    (x.mio || esDueno() ? '<footer>' + (esDueno() ? '<button type="button" class="pt-com-l" data-c="ver">' + (x.oculto ? 'Mostrar' : 'Ocultar') + '</button>' : '') + '<button type="button" class="pt-com-l" data-c="borra">Borrar</button></footer>' : '') + '</article>';
}
function formCom(c, id){
  const f = c.querySelector('.pt-com-form'), t = borrador[id] || '';
  f.innerHTML = currentUser
    ? '<textarea rows="2" maxlength="' + MAX + '" aria-label="Tu comentario" placeholder="' + (id ? '¿Qué ves tú en esta pista?' : '¿Qué crees que quiere decir esta portada?') + '">' + esc(t) + '</textarea><div class="pt-com-pie"><span>' + t.length + '/' + MAX + '</span><button type="button" class="pt-b pt-com-ok" data-c="publica">Publicar</button></div>'
    : '<button type="button" class="pt-b pt-com-entra" data-c="entra">Inicia sesión para comentar</button>';
}
async function accionCom(b){
  const c = b.closest('.pt-com'), id = c.dataset.com, a = b.dataset.c, dice = (t, mal) => { const m = c.querySelector('.pt-com-msg'); m.textContent = t; m.classList.toggle('mal', !!mal); };
  if(a === 'entra') return openAuthModal();
  if(a === 'otra') return cargaCom();
  if(a === 'mas'){ cuantos[id] = (cuantos[id] || (id ? 4 : 8)) + 12; return pintaCom(); }
  if(a === 'publica'){
    const ta = c.querySelector('textarea'), texto = ta.value.trim(), de = D.id;
    if(texto.length < 3) return dice('Escribe al menos unas palabras.', true);
    b.disabled = true; dice('Publicando…');
    let error, data; try{ ({ data, error } = await sbClient.from('portada_comentarios').insert({ portada: de, pista: id || null, texto }).select('oculto').maybeSingle()); }catch(e){ error = e; }
    b.disabled = false;
    if(error){ const k = Object.keys(REGLA).find(x => String(error.message).includes(x)); return dice(k ? REGLA[k] : 'No se pudo publicar. Revisa tu conexión e intenta de nuevo.', true); }
    delete borrador[id]; if(ta.value.trim() === texto){ ta.value = ''; cuentaLetras(ta); }
    dice(data && data.oculto ? 'Tu comentario quedó en revisión antes de mostrarse.' : '¡Publicado!');
    return D.id === de ? cargaLista() : null;
  }
  const x = com.lista.find(y => y.id === b.closest('.pt-un').dataset.id); if(!x) return;
  if(a === 'borra' && !confirm('¿Borrar este comentario?')) return;
  b.disabled = true;
  const t = sbClient.from('portada_comentarios');
  let error; try{ ({ error } = await (a === 'borra' ? t.delete() : t.update({ oculto: !x.oculto })).eq('id', x.id)); }catch(e){ error = e; }
  if(error){ b.disabled = false; return dice('No se pudo. Intenta de nuevo.', true); }
  cargaLista();
}
async function cargaLista(){ // refresca solo la lista, sin tocar lo que la persona este escribiendo
  const de = D.id; let r; try{ r = await sbClient.rpc('portada_comentarios_lista', { p_portada: de }); }catch(e){ return; }
  if(D.id === de && !r.error && Array.isArray(r.data)){ com.lista = r.data; com.estado = 'ok'; pintaCom(); }
}
function cuentaLetras(ta){ ta.closest('.pt-com').querySelector('.pt-com-pie span').textContent = ta.value.length + '/' + MAX; ta.style.height = 'auto'; ta.style.height = Math.min(220, ta.scrollHeight + 2) + 'px'; }

async function carga(id){
  const d = await pide('/assets/portadas/' + encodeURIComponent(id) + '/datos.json');
  if(tour) paraTour();
  D = d; act = hilo = null; votos = lee(LL()); borrador = {}; cuantos = {}; com = comInicio();
  armazon(); pinta(); cargaCom();
  direccion(D.id);
}
window.skcPortadasPinta = async function(donde, inicial){
  indice = (await pide('/assets/portadas/indice.json')).sort((a, b) => a.id < b.id ? 1 : -1); // por fecha, la mas nueva primero (el id ES la fecha)
  box = donde; pestanas();
  await carga((indice.find(x => x.id === inicial) || indice.find(x => x.tipo !== 'anual')).id);
  pestana(inicial === 'bitcoin' ? inicial : 'portadas');
  if(oye) return; oye = true;
  box.addEventListener('click', clic);
  box.addEventListener('keydown', e => {
    if(e.target.closest('.pt-mesa')) tecla(e);
    else if(e.target.dataset.tab && /^Arrow(Left|Right)$/.test(e.key)){ const o = box.querySelector('[data-tab]:not([aria-selected="true"])'); pestana(o.dataset.tab); o.focus(); e.preventDefault(); }
  });
  box.addEventListener('input', e => { if(e.target.matches('.pt-com textarea')){ borrador[e.target.closest('.pt-com').dataset.com] = e.target.value; cuentaLetras(e.target); } });
  box.addEventListener('focusin', e => { if(tour && !tour.pausado && e.target.matches('.pt-com textarea')) pausa(); }); // el recorrido no le quita la pista a quien esta escribiendo
  sbClient.auth.onAuthStateChange(() => setTimeout(() => { if((currentUser ? currentUser.id : null) !== com.uid) cargaCom(); }, 0)); // entro o salio de su cuenta
  new ResizeObserver(() => { // cambio de tamano, menu lateral, o volver a mostrarse la pagina
    const est = box.querySelector('.pt-estante'); if(est) est.dispatchEvent(new Event('scroll')); // las flechas del estante, segun lo que quepa
    if(!el.escena || !el.escena.clientWidth || (medida && el.escena.clientWidth === medida.W && el.escena.clientHeight === medida.H)) return;
    mide(); el.lienzo.style.transition = 'none'; camara(hilo ? cajaDe(hilo.ids) : act ? act.zona : null); void el.lienzo.offsetWidth; el.lienzo.style.transition = '';
  }).observe(box);
  // el recorrido espera si la persona se va a otra pestana o a otra parte del sitio
  document.addEventListener('visibilitychange', () => { if(tour && !tour.pausado && document.hidden) pausa(); });
  new IntersectionObserver(v => { if(tour && !tour.pausado && !v[v.length - 1].isIntersecting) pausa(); }).observe(box);
};
})();
