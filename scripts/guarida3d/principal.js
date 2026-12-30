// La Guarida en 3D: interfaz. La carga y la monta assets/js/app/29e-guarida3d.js solo cuando la persona elige esta version.
import * as T from 'three';
import CSS from './estilo.css';
import { SECTORES, MINIMOS, LUGARES, leerHerramientas } from './datos.js';
import { crearCiudad } from './ciudad.js';
import { crearGaleria } from './galeria.js';
import { pintar as pintarPantalla } from './pantallas.js';
import { lee as leeTema, hoja, fondo, claro } from './tema.js';
const RUTA = '/assets/img/guarida3d/', V = '?v=6', menos = matchMedia('(prefers-reduced-motion:reduce)'), raton = matchMedia('(hover:hover)'); let quieto = menos.matches; menos.addEventListener('change', e => { quieto = e.matches; });
const I = { mapa: '<path d="M3 17c4 0 4-10 9-10s5 6 9 6"/><circle cx="3" cy="17" r="1.5"/><circle cx="21" cy="13" r="1.5"/>', sala: '<path d="M2 13c4-5 9-6 14-3l5-4-1 6 1 5-5-3c-5 3-10 2-14-1z"/><path d="M10 8l2-4 2 5"/>', herr: '<rect x="3" y="4" width="18" height="12" rx="2"/><path d="M8 20h8M12 16v4M7 12l3-3 2 2 4-4"/>', registro: '<path d="M6 3h12v18H6zM9 8h6M9 12h6M9 16h3"/>', atras: '<path d="M15 5l-7 7 7 7"/>', sig: '<path d="M9 5l7 7-7 7"/>', x: '<path d="M6 6l12 12M18 6L6 18"/>', candado: '<rect x="5" y="11" width="14" height="9" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/>', ok: '<path d="M5 12.5l4.5 4.5L19 7.5"/>', abierto: '<circle cx="12" cy="12" r="8.5"/><circle cx="12" cy="12" r="2.5"/>', prueba: '<path d="M10 3v6l-5 9a2 2 0 0 0 2 3h10a2 2 0 0 0 2-3l-5-9V3M8 3h8M7.5 15h9"/>', subir: '<path d="M4 17l6-6 4 4 6-8M15 7h5v5"/>', ojo: '<path d="M2 12s4-6.500 10-6.500S22 12 22 12s-4 6.500-10 6.500S2 12 2 12z"/><circle cx="12" cy="12" r="2.500"/>' };
const ic = k => `<svg class="i" viewBox="0 0 24 24" aria-hidden="true">${I[k]}</svg>`, hx = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const plata = n => '$' + Math.round(n).toString().replace(/\B(?=(\d{3})+$)/g, '.');
const guarda = { lee(k) { try { return JSON.parse(localStorage.getItem(k)) || {}; } catch { return {}; } }, pon(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch { /* sin espacio */ } } };
const RANGOS = SECTORES.filter(s => s.i != null), idx = id => SECTORES.findIndex(s => s.id === id), LISTA = '/assets/img/rangos/';

// host: elemento vacio y fijo; ops: { progreso(), simple(), medidas() }
export async function montar(host, ops) {
  const raiz = host.attachShadow({ mode: 'open' }); leeTema(); raiz.innerHTML = `<style>${hoja(CSS)}</style><main id="escena" data-vista="mapa" class="carga"><canvas id="lz" aria-hidden="true"></canvas><div id="agua" class="ab"></div><div id="velo"></div><div id="ui"></div><div id="cargando" role="status"><b>Bajando a La Guarida</b><i></i></div></main>`;
  const $ = s => raiz.querySelector(s), $$ = s => [...raiz.querySelectorAll(s)], esc = $('#escena'), ui = $('#ui'); esc.classList.toggle('claro', claro());
  let HER = leerHerramientas(), P = { rankIdx: -1, volumen: 0, cima: false, cargado: false }, previa = null, vis = guarda.lee('skc-guarida3d-visitas'), vista = 'mapa', sel = 'cria', ocupado = false, movil = false, vivo = false, L = { x: 0, y: 0, w: 1, h: 1 }, W = 0, H = 0;
  const deS = id => HER.filter(h => h.s === id), D = () => previa || P;
  // suyo = lo abre su tiburon; abierto = eso, o uno de los dias gratis (assets/js/acceso.js). En la vista de prueba no se cuentan los dias gratis, para ver los candados
  const ACC = window.SKCAcceso, suyo = s => s.id === 'gratis' || s.id === 'lab' || (s.i != null && D().rankIdx >= s.i), regalo = s => { const g = !previa && !suyo(s) && ACC.gratis(); return g && g.n >= s.i ? g : null; };
  const abierto = s => suyo(s) || !!regalo(s), actual = () => [...RANGOS].reverse().find(suyo) || null, proximo = () => RANGOS.find(s => !suyo(s)) || null;
  const est = h => h.real !== 'lista' ? h.real : abierto(SECTORES[idx(h.s)]) ? (vis[h.id] ? 'visitada' : 'disponible') : 'bloqueado';
  const ET = { disponible: ['Disponible', 'abierto'], visitada: ['Disponible', 'ok'], bloqueado: ['Bloqueada', 'candado'], pruebas: ['En pruebas', 'prueba'], fallida: ['No funcionó', 'x'] };
  const LAB = idx('lab') >= 0, IR_LAB = !LAB ? '' : `<button type="button" class="bt" data-lab>Ver el Laboratorio${ic('sig')}</button>`; // un tiburon sin herramientas manda a lo que esta en pruebas
  const chip = e => `<span class="es ${e}">${ic(ET[e][1])}${ET[e][0]}</span>`;
  const abre = s => s.i === 0 ? 'tu primera operación del mes' : `${plata(MINIMOS[s.i])} operados en el mes`, hasta = s => { const g = regalo(s); return g && deS(s.id).length ? `Abierto para todos hasta el ${ACC.ultimo(g)}, 12 de la noche (hora de Colombia). Después se abre con ${abre(s)}.` : ''; };
  const falta = s => (s.i && D().volumen > 0 && D().volumen < MINIMOS[s.i] ? `Te faltan ${plata(MINIMOS[s.i] - D().volumen)} operados este mes.` : `Se abre con ${abre(s)}.`) + (s.i <= ACC.MES ? ` También se abre para todos los primeros ${ACC.DIAS} días de cada mes.` : '');
  const estS = s => s.id === 'lab' ? ['lab', 'En pruebas'] : suyo(s) ? (actual() === s ? ['on yo', 'Estás aquí'] : ['on', 'Abierto']) : regalo(s) ? ['on', deS(s.id).length ? 'Abierto hoy' : 'Muy pronto'] : proximo() === s ? ['prox', 'Próximo destino'] : ['', 'Cerrado'];
  const nombres = l => l.map(h => h.nombre).join(', ').replace(/, ([^,]*)$/, ' y $1'), cuenta = n => n === 1 ? '1 herramienta' : n + ' herramientas';

  const NAV = [['mapa', 'Mapa'], ['sala', 'Tiburón'], ['herr', 'Herramientas'], ['registro', 'Registro']], nav = () => NAV.map(([k, n]) => `<button type="button" data-ir="${k}">${ic(k)}<span>${n}</span></button>`).join('');
  ui.innerHTML = `<header id="cab"><button type="button" class="bt sal solo-m" data-fuera aria-label="Salir de La Guarida">${ic('atras')}</button><div class="tit"><h1>La Guarida</h1><p>Cada tiburón abre nuevas herramientas.</p></div><button type="button" class="bt vol" data-ir="mapa">${ic('atras')}Mapa</button>
<nav id="nav" class="cristal" aria-label="Vistas">${nav()}</nav><div class="sw cristal" role="group" aria-label="Versión de La Guarida"><button type="button" data-simple>Simple</button><button type="button" aria-pressed="true">3D</button></div></header>
<div id="mapa">${SECTORES.map(s => `<button type="button" class="est" data-est="${s.id}"><i class="nu"></i><span class="ro"><b>${s.corto}</b><span></span></span></button>`).join('')}</div>
<div id="dock"><section class="cristal" id="dSel"></section><section class="cristal" id="dPro"></section></div>
<section id="sala"><div class="txt"></div><div class="foso"></div></section><section id="ars"></section>
<div id="prof" class="cristal"></div><nav id="tab" class="cristal" aria-label="Vistas">${nav()}</nav><button type="button" id="previa" class="cristal" data-salir></button>
<div id="sombra"></div><aside id="ficha" class="panel" role="dialog" aria-modal="true" aria-label="Detalle de la herramienta"></aside><aside id="reg" class="panel cristal" role="dialog" aria-modal="true" aria-label="Registro"></aside><aside id="con" class="panel cristal" role="dialog" aria-modal="true" aria-label="Tu progreso"></aside>
<div id="anu" aria-live="polite"></div><div id="avi" class="cristal" role="status"></div>`;
  const estEl = SECTORES.map(s => $(`[data-est=${s.id}]`));

  function pintar() {
    SECTORES.forEach((s, i) => { const [c, t] = estS(s), l = LUGARES[movil ? 'alto' : 'ancho'][s.id].lado; estEl[i].className = `est ${l} ${c}`; estEl[i].setAttribute('aria-pressed', s.id === sel); estEl[i].querySelector('.ro span').textContent = t; });
    marcaNav(); const s = SECTORES[idx(sel)], hs = deS(sel), a = actual(), p = proximo();
    $('#dSel').innerHTML = `<div class="fil"><h2>${s.nombre}</h2><button type="button" class="bt bajo" data-con>Progreso</button><button type="button" class="bt p" data-entrar>Entrar${ic('sig')}</button></div><p>${abierto(s) ? hasta(s) || s.ambiente : falta(s)}</p><p class="op">${hs.length ? hx(sel === 'lab' ? cuenta(hs.length) + ' en pruebas.' : nombres(hs) + '.') : ''}</p>`;
    const base = p ? (a ? MINIMOS[a.i] : 0) : 0, meta = p ? MINIMOS[p.i] : 0, pc = p ? (meta > base ? (D().volumen - base) / (meta - base) * 100 : 0) : 100;
    const frase = p ? (meta ? `<span class="num" id="nVol">${plata(D().volumen)}</span> de ${plata(meta)} para ${p.corto}` : 'Haz tu primera operación') : D().cima ? 'Tienes toda la ciudad abierta' : `<span class="num">${plata(D().volumen)}</span> operados este mes`;
    $('#dPro').innerHTML = `<div class="fil"><div class="rgo">${a ? `<img src="${LISTA}${a.animal}.webp" alt="">` : ''}<div><small>${previa ? 'Viendo como' : 'Tu rango'}</small><b>${!P.cargado && !previa ? 'Cargando…' : a ? a.nombre : 'Sin tiburón todavía'}</b></div></div>${previa && p ? `<button type="button" class="bt" data-subir>${ic('subir')}<span class="solo-e">Ver cómo se abre ${p.corto}</span><span class="solo-m">Abrir ${p.corto}</span></button>` : `<button type="button" class="bt" data-con>Ver progreso${ic('sig')}</button>`}</div>
  <div class="bar"><i style="width:${Math.max(1.5, Math.min(100, pc))}%"></i></div><div class="fil fr"><span>${frase}</span>${previa && p ? `<button type="button" class="tx" data-con>Progreso${ic('sig')}</button>` : ''}</div>`; nadan('#dPro');
    $('#prof').innerHTML = `<button type="button" class="bt" data-paso="-1" aria-label="Sector anterior" ${idx(sel) ? '' : 'disabled'}>${ic('atras')}</button><ol>${SECTORES.map(q => `<li class="${estS(q)[0]}" aria-current="${q.id === sel}"><button type="button" data-sec="${q.id}" title="${q.corto}" aria-label="${q.corto}"></button></li>`).join('')}</ol><button type="button" class="bt" data-paso="1" aria-label="Sector siguiente" ${idx(sel) < SECTORES.length - 1 ? '' : 'disabled'}>${ic('sig')}</button>`;
    const pv = $('#previa'); pv.classList.toggle('ab', !!previa); esc.classList.toggle('probando', !!previa); pv.innerHTML = previa ? `${ic('ojo')}<span><span class="solo-e">Vista de prueba: </span><b>${a ? a.corto : 'sin tiburón'}</b></span>${ic('x')}` : '';
    pintaSala(); pintaArs();
  }
  const marcaNav = () => $$('[data-ir]').forEach(b => b.setAttribute('aria-current', b.dataset.ir === ($('#reg').classList.contains('ab') ? 'registro' : vista)));
  function pintaSala() {
    const s = SECTORES[idx(sel)], hs = deS(sel), ab = abierto(s), p = proximo();
    $('#sala .txt').innerHTML = `<span class="es ${s.id === 'lab' ? 'pruebas' : ab ? 'disponible' : 'bloqueado'}">${ic(s.id === 'lab' ? 'prueba' : ab ? 'abierto' : 'candado')}${s.id === 'lab' ? 'Zona de pruebas' : ab ? 'Abierto' : 'Cerrado'}</span><h2>${s.nombre}</h2><p class="lema">${s.lema}</p><p class="amb">${s.ambiente}</p>
  <dl class="dat"><dt>${s.i == null ? 'Acceso' : 'Se abre con'}</dt><dd>${s.req}</dd>${s.rango && s.id !== 'lab' ? `<dt>Volumen del mes</dt><dd>${s.rango}</dd>` : ''}<dt>Herramientas</dt><dd>${hs.length || 'Muy pronto'}</dd>${hasta(s) ? `<dt>Hoy</dt><dd>Gratis hasta el ${ACC.ultimo(regalo(s))}</dd>` : ''}${!suyo(s) && s.i ? `<dt>Te falta</dt><dd>${plata(MINIMOS[s.i] - D().volumen)}</dd>` : ''}</dl>
  <div class="acc">${hs.length ? `<button type="button" class="bt p" data-ir="herr"><span class="solo-e">Ver sus herramientas</span><span class="solo-m">${previa && s === p ? 'Herramientas' : 'Ver sus herramientas'}</span>${ic('sig')}</button>` : IR_LAB}${previa && s === p ? `<button type="button" class="bt" data-subir>${ic('subir')}Ver cómo se abre</button>` : ''}</div>`;
  }
  /* ---------- Pantallas ---------- */
  let lienzos = [], firma = '';
  const accion = (h, e) => e !== 'bloqueado' ? `<button type="button" class="bt ${e === 'pruebas' || e === 'fallida' ? '' : 'p'}" data-abrir="${h.id}">Abrir${ic('sig')}</button>` : '';
  function pintaArs() {
    const s = SECTORES[idx(sel)], hs = deS(sel), n = hs.length, f = sel + hs.map(h => est(h)).join() + D().volumen + movil; if (f === firma) return; firma = f;
    const cols = n > 5 ? 5 : n, a = $('#ars'); a.className = n > 5 ? 'muchas' + (n > 10 ? ' mas' : '') : 'n' + n; // mas de 2 filas: la pared se desplaza
    a.innerHTML = `<header><h2>${s.id === 'gratis' ? 'Herramientas gratis' : s.id === 'lab' ? 'En pruebas' : s.nombre}</h2><p>${s.id === 'lab' ? 'Aquí se prueba todo antes de darlo por terminado, y queda lo que no funcionó.' : !abierto(s) ? falta(s) : !n ? '' : hasta(s) ? hasta(s) : s.id === 'gratis' ? 'Para todos, sin operar nada.' : 'Lo que abre este tiburón.'}</p></header>${n ? '' : `<div class="nada"><p>Muy pronto. Este tiburón todavía no tiene herramientas${LAB ? ': lo nuevo se prueba primero en el Laboratorio' : ''}.</p>${IR_LAB}</div>`}<ul style="--n:${cols}">${hs.map((h, i) => { const e = est(h), c = i % cols - (cols - 1) / 2; return `<li class="pan ${e}" data-h="${h.id}" style="--g:${(-c * (cols > 3 ? 7 : 9)).toFixed(1)}deg;--z:${(c * c * (cols > 3 ? 9 : 14)).toFixed(0)}px;--d:${i * 90}ms"><div class="vid"><canvas data-pan="${hx(h.nombre)}" data-e="${e}"></canvas>${e === 'bloqueado' ? `<span class="ca">${ic('candado')}</span>` : ''}${chip(e)}</div><div class="inf"><h3>${h.num && h.num !== '★' && s.id !== 'lab' ? `<small>${h.num}</small>` : ''}${hx(h.nombre)}</h3><p>${hx(h.desc)}</p><div class="pie">${accion(h, e)}<button type="button" class="tx" data-ver="${h.id}">${e === 'bloqueado' ? 'Qué falta' : 'Detalles'}</button></div></div></li>`; }).join('')}</ul>`;
    lienzos = $$('#ars canvas'); if (vio) { vio.disconnect(); lienzos.forEach(c => vio.observe(c)); }
  }
  const vio = 'IntersectionObserver' in window ? new IntersectionObserver(l => l.forEach(x => { x.target._v = x.isIntersecting; }), { root: null }) : null;
  const pinta1 = (c, t, viva = 0) => { const r = c.clientWidth, d = Math.min(devicePixelRatio || 1, 2); if (!r) return; const k = Math.max(d, 300 / r), w = Math.round(r * k), h = Math.round(c.clientHeight * k); if (c.width !== w || c.height !== h) { c.width = w; c.height = h; } pintarPantalla(c, c.dataset.pan, c.dataset.e === 'bloqueado' ? 7.3 : t, viva); };
  // cada miniatura tiene su propio reloj, que no se reinicia al cambiar de pestaña ni al abrir su detalle. En reposo va despacio, para no competir con la lectura; con el mouse o el teclado encima toma vida
  const REPOSO = .30, VIVA = .85, relojes = {}, encima = p => (raton.matches && p.matches(':hover')) || !!p.querySelector(':focus-visible');
  function miniatura(c, seg, quiere) { const r = relojes[c.dataset.pan] || (relojes[c.dataset.pan] = { t: 20 + Math.random() * 9, v: 0 }); if (!quieto) { r.v += (quiere - r.v) * (1 - Math.exp(-seg * 3)); r.t += seg * (REPOSO + (VIVA - REPOSO) * r.v); } else if (c._p) return; pinta1(c, r.t, quieto ? 0 : r.v); c._p = 1; }

  /* ---------- Paneles ---------- */
  let volver = null, tFicha = 0;
  const cerrar = () => { $$('.panel,#sombra').forEach(p => p.classList.remove('ab')); $$('.zoom').forEach(z => z.classList.remove('zoom')); marcaNav(); if (volver && volver.isConnected) volver.focus({ preventScroll: true }); volver = null; };
  const abrir = id => { if (!volver) volver = raiz.activeElement; $$('.panel').forEach(p => p.classList.toggle('ab', p.id === id)); $('#sombra').classList.add('ab'); const p = $('#' + id); p.scrollTop = 0; p.querySelector('.x').focus({ preventScroll: true }); };
  const X = `<button type="button" class="bt x" data-cerrar aria-label="Cerrar">${ic('x')}</button>`;
  function ficha(id) {
    const h = HER.find(q => q.id === id); if (!h) return; const s = SECTORES[idx(h.s)], e = est(h), f = $('#ficha');
    let av = { bloqueado: `<b>${falta(s)}</b> Al llegar a ${s.corto}, esta pantalla se enciende sola.`, pruebas: `<b>Se está probando.</b> Puede cambiar o no llegar a quedarse.`, fallida: `<b>Se probó y no funcionó.</b> Queda aquí como historial, con sus resultados.`, disponible: 'Todavía no la has abierto.', visitada: vis[id] ? `La abriste por última vez el ${vis[id]} en este aparato.` : '' }[e];
    if (regalo(s)) av = `<b>Gratis hasta el ${ACC.ultimo(regalo(s))}.</b> Después se abre con ${abre(s)}.`;
    f.innerHTML = `${X}<div class="vid"><canvas data-pan="${hx(h.nombre)}" data-e="${e}"></canvas>${e === 'bloqueado' ? `<span class="ca">${ic('candado')}</span>` : ''}</div><div class="cue">${chip(e)}<h2>${hx(h.nombre)}</h2>${h.desc ? `<p>${hx(h.desc)}</p>` : ''}<p class="avi">${av}</p><dl class="dat"><dt>Tiburón</dt><dd>${s.id === 'gratis' ? 'Ninguno, es gratis' : s.id === 'lab' ? 'Laboratorio' : s.corto}</dd>${s.i == null ? '' : `<dt>Se abre con</dt><dd>${s.req}</dd>`}</dl><div class="acc">${accion(h, e)}${previa && e === 'bloqueado' && s === proximo() ? `<button type="button" class="bt" data-subir>${ic('subir')}Ver cómo se abre</button>` : ''}</div><small class="mu">Dibujo de muestra: no son datos del mercado.</small></div>`;
    // la pantalla viene hacia uno desde el lugar donde estaba
    const o = $(`.pan[data-h="${CSS_esc(id)}"]`), r = o && o.offsetParent && vista === 'herr' ? o.getBoundingClientRect() : null; f.style.transition = 'none'; f.classList.remove('ab'); f.style.setProperty('--ox', '0px'); f.style.setProperty('--oy', '40px'); f.style.setProperty('--os', '.94');
    if (r) { const k = f.getBoundingClientRect(), w = f.offsetWidth, hh = f.offsetHeight; void k; const cx = L.x + L.w / 2, cy = L.y + L.h / 2; f.style.setProperty('--ox', (r.x + r.width / 2 - cx).toFixed(0) + 'px'); f.style.setProperty('--oy', (r.y + r.height / 2 - cy).toFixed(0) + 'px'); f.style.setProperty('--os', Math.max(.2, Math.min(r.width / w, r.height / hh * 1.2)).toFixed(3)); o.classList.add('zoom'); }
    void f.offsetWidth; f.style.transition = ''; tFicha = performance.now(); abrir('ficha');
  }
  const CSS_esc = s => window.CSS && CSS_API.escape ? CSS_API.escape(s) : s.replace(/"/g, '');
  function registro() {
    const fila = h => { const e = est(h), s = SECTORES[idx(h.s)]; return `<button type="button" data-ver="${h.id}"><span class="ptl"><canvas data-pan="${hx(h.nombre)}" data-e="${e}"></canvas></span><span><b>${hx(h.nombre)}</b><small>${s.corto}</small></span><span class="der">${chip(e)}${vis[h.id] ? `<small>${vis[h.id]}</small>` : ''}</span></button>`; };
    const de = HER.filter(h => h.s !== 'lab'), g = k => de.filter(h => k.includes(est(h))), T0 = [['Abiertas para ti', g(['disponible', 'visitada'])], ['Por desbloquear', g(['bloqueado'])]], ya = g(['disponible', 'visitada']).length;
    $('#reg').innerHTML = `${X}<h2>Registro</h2><p>Tienes ${ya} de ${de.length} herramientas abiertas. La fecha es la última vez que la abriste en este aparato.</p><div class="bar"><i style="width:${ya / de.length * 100}%"></i></div>${T0.filter(([, l]) => l.length).map(([t, l]) => `<h3>${t}</h3><div class="lis">${l.map(fila).join('')}</div>`).join('')}`;
    abrir('reg'); marcaNav(); requestAnimationFrame(() => $$('#reg canvas').forEach(c => pinta1(c, 23.4)));
  }
  function nadan(q) { if (window.skcPideNado) window.skcPideNado($(q)); } // los tiburones de los paneles tambien nadan (assets/js/nado.js)
  function consola() {
    const p = proximo(), a = actual(), hs = p ? deS(p.id) : [];
    $('#con').innerHTML = `${X}<h2>Tu progreso</h2><p>El rango se gana operando en Bitunix, no se compra. Tu primer mes sube en vivo; después, lo que operes en un mes define tu rango del siguiente.</p>
  <div class="avi">${p ? `Próximo destino: <b>${p.nombre}</b>. ${falta(p)}${hs.length ? ` Ahí te espera: ${hx(nombres(hs))}.` : ''}` : D().cima && !previa ? '<b>Tienes todo abierto.</b> Tu cuenta entra a toda La Guarida.' : '<b>Llegaste a lo más profundo de la ciudad.</b>'}</div>
  <div class="esc">${RANGOS.map(s => `<div class="${suyo(s) ? 'on' : ''}"><img src="${LISTA}${s.animal}.webp" alt="" loading="lazy"><b>${s.corto}${a === s ? ' <span class="yo">Estás aquí</span>' : ''}</b><span>${s.i ? plata(MINIMOS[s.i]) : '1ª operación'}</span></div>`).join('')}</div>
  <button type="button" class="bt" data-rango>Ver Tu Rango completo${ic('sig')}</button>
  ${P.cima ? `<div class="avi pv"><b>Ver como otro tiburón</b><p>Solo tú y los probadores ven esto. Sirve para mirar cómo se ve lo que está cerrado y cómo se abre. No cambia nada de tu cuenta.</p><div class="ops">${[['-1', 'Sin tiburón'], ...RANGOS.map(s => [s.i, s.corto])].map(([i, n]) => `<button type="button" class="opc ${previa && previa.rankIdx === +i ? 'on' : ''}" data-como="${i}">${n}</button>`).join('')}</div>${previa ? '<button type="button" class="bt" data-salir>Volver a mi vista</button>' : ''}</div>` : ''}`; nadan('#con'); abrir('con');
  }
  let tAv; const aviso = t => { const a = $('#avi'); a.textContent = t; a.classList.add('ab'); clearTimeout(tAv); tAv = setTimeout(() => a.classList.remove('ab'), 3600); };

  /* ---------- Viajes ---------- */
  const cam = { x: 0, y: 0, z: 1, tt: .1, h: 0, oy: 0 }; let viaje = null, abiertoV = -1, selV = 1, ciudad = null, sala = null, r3 = null, enSala = false; const dormir = ms => new Promise(r => setTimeout(r, quieto ? Math.min(ms, 60) : ms));
  function destino(v) {
    const A = ciudad.u.A.value, al = L.h / L.w;
    if (v === 'mapa') { const dk = $('#dock').offsetHeight + (movil ? 78 : 24);
      if (movil) { const z = Math.max(.8, Math.min(1.05, (L.h - dk - $('#cab').offsetHeight - 44) / .655 * A / L.w)); return { x: 0, y: 0, z, tt: .1, h: 0, oy: (dk / L.h - .5) * al + .43 / A * z }; } // la ciudad queda completa por encima del muelle
      // computador: del Megalodon (.24) al Laboratorio (.835) tienen que caber entre la cabecera y el muelle, con sus etiquetas
      const ab = dk + 40, ar = L.h - 104, z = Math.max(.77, Math.min(1.03, (ar - ab) / (.595 / A * L.w))); return { x: 0, y: 0, z, tt: .1, h: 0, oy: (ab + ar) / 2 / L.w - .5 * al + .0375 / A * z }; }
    const l = LUGARES[movil ? 'alto' : 'ancho'][sel], z = l.z, mx = Math.max(0, .5 - .5 / (z * .86) - .015); return { x: Math.max(-mx, Math.min(mx, l.cx - .5)), y: (.5 - l.cy) / A, z, tt: .62, h: .4, oy: 0 };
  }
  const volar = (v, ms) => new Promise(r => { if (viaje) viaje.r(); viaje = { a: { ...cam }, b: destino(v), t: 0, d: quieto ? .01 : ms / 1000, r }; });
  const agua = si => $('#agua').classList.toggle('ab', si), ponVista = v => { vista = v; esc.dataset.vista = v; };
  const pedir = (v, s) => { if (v === 'mapa' && vista !== 'mapa' && !ocupado && ops.atras()) return; return ir(v, s); }; // al mapa se vuelve por el historial del navegador
  async function ir(v, s = sel) {
    if (v === 'registro') return registro(); if (ocupado || !vivo) return; const camb = s !== sel, antes = vista; if (v === antes && !camb) { cerrar(); return; } ocupado = true; cerrar();
    if (antes === 'mapa') ops.entro();
    try {
      const q = SECTORES[idx(s)];
      if (v === 'mapa') { agua(true); await dormir(420); sel = s; ponVista(v); esc.classList.remove('dentro'); pintar(); enSala = false; sucio = true; Object.assign(cam, destino('sala')); agua(false); await volar('mapa', 1700); }
      else if (antes !== 'mapa' && !camb) { ponVista(v); marcaNav(); if (v === 'herr') enciende(); await dormir(450); }
      else { esc.classList.remove('dentro'); const lista = sala.prepara(q).catch(() => {}); sel = s; let f; if (antes === 'mapa') { pintar(); esc.dataset.vista = v; f = volar('sala', 1700); await dormir(1150); } agua(true); await dormir(430); await lista; ponVista(v); pintar(); await sala.entrar(q, abierto(q), v === 'herr', quieto); enSala = sucio = true; if (f) await f; agua(false); esc.classList.add('dentro'); if (v === 'herr') enciende(); await dormir(400); }
    } finally { ocupado = false; }
  }
  const enciende = () => { const a = $('#ars'); a.scrollTop = 0; a.classList.remove('va'); void a.offsetWidth; a.classList.add('va'); };
  async function subir() { // solo en vista de prueba: como se ve ganar el siguiente tiburon
    const p = proximo(); if (!p || ocupado || !previa) return; cerrar(); if (vista !== 'mapa') { await ir('mapa', p.id); } else { sel = p.id; pintar(); await dormir(300); }
    ocupado = true; ops.entro(); const a = previa.volumen, meta = MINIMOS[p.i], t0 = performance.now(), d = quieto ? 1 : 1500; let base = actual() ? MINIMOS[actual().i] : 0;
    await new Promise(r => { const f = t => { const k = Math.min(1, (t - t0) / d); previa.volumen = a + (meta - a) * k; const n = $('#nVol'), b = $('#dPro .bar i'); if (n) n.textContent = plata(previa.volumen); if (b) b.style.width = Math.min(100, (previa.volumen - base) / Math.max(1, meta - base) * 100) + '%'; k < 1 ? requestAnimationFrame(f) : r(); }; requestAnimationFrame(f); });
    previa.rankIdx = p.i; pintar(); await dormir(1500); const f = volar('sala', 1700); await dormir(1100); agua(true); await dormir(430); ponVista('sala'); pintar(); await sala.entrar(p, false, false, quieto); enSala = sucio = true; agua(false); await f; await dormir(1500); sala.abrir(true); esc.classList.add('dentro');
    const li = deS(p.id); $('#anu').innerHTML = `<h2>${p.corto} abierto</h2><p>${li.length ? hx(nombres(li)) + (li.length > 1 ? ' ya son tuyas.' : ' ya es tuya.') : 'Todavía no tiene herramientas.'}</p>`; $('#anu').classList.add('ab'); await dormir(2600); $('#anu').classList.remove('ab'); ocupado = false;
  }
  function refresca() { if (enSala) sala.abrir(abierto(SECTORES[idx(sel)])); firma = ''; pintar(); }
  function verComo(i) { previa = i == null ? null : { rankIdx: i, volumen: i < 0 ? 0 : i === 0 ? 3200 : MINIMOS[i] + ((MINIMOS[i + 1] || MINIMOS[i] * 1.2) - MINIMOS[i]) * .4, cima: false }; cerrar(); refresca(); aviso(previa ? 'Vista de prueba. Tu cuenta no cambia.' : 'Volviste a tu vista.'); }
  async function abrirHerr(id) { const h = HER.find(q => q.id === id); if (!h || !h.abre) return; vis[id] = new Date().toLocaleDateString('es', { day: 'numeric', month: 'short', year: 'numeric' }); guarda.pon('skc-guarida3d-visitas', vis); try { sessionStorage.setItem('skc-g3d-volver', JSON.stringify({ v: vista, s: sel, t: Date.now() })); } catch { /* privado */ } agua(true); setTimeout(() => agua(false), 2600); await dormir(260); h.abre.click(); }

  raiz.addEventListener('click', e => {
    const b = e.target.closest('[data-simple],[data-fuera],[data-ir],[data-est],[data-entrar],[data-subir],[data-con],[data-como],[data-salir],[data-rango],[data-paso],[data-sec],[data-abrir],[data-lab],[data-ver],[data-h],[data-cerrar],#sombra'); if (!b || b.disabled) return; const d = b.dataset;
    if ('simple' in d) return ops.simple(); if ('fuera' in d) return ops.salir(); if (d.ir) return pedir(d.ir); if (d.est) { if (ocupado) return; if (sel === d.est) return ir('sala'); sel = d.est; return pintar(); } if ('entrar' in d) return ir('sala'); if ('subir' in d) return subir(); if ('con' in d) return consola(); if (d.como != null) return verComo(+d.como); if ('salir' in d) return verComo(null); if ('rango' in d) return ops.rango();
    if (d.paso) { const n = SECTORES[idx(sel) + +d.paso]; return n && ir(vista, n.id); } if (d.sec) return ir(vista, d.sec); if (d.abrir) return abrirHerr(d.abrir); if ('lab' in d) return ir('herr', 'lab'); if (d.ver) return ficha(d.ver); if (d.h) return ficha(d.h); if ('cerrar' in d || b.id === 'sombra') return cerrar();
  });
  const teclas = e => { if (!vivo || e.defaultPrevented || document.querySelector('.modal-overlay.open,.modal-overlay.show')) return; if (e.key === 'Escape') { if ($('.panel.ab')) cerrar(); else if (vista !== 'mapa') pedir(vista === 'herr' ? 'sala' : 'mapa'); } if (/^Arrow(Left|Right)$/.test(e.key) && !/INPUT|TEXTAREA|SELECT/.test((document.activeElement || {}).tagName) && !$('.panel.ab') && !ocupado) { const n = SECTORES[idx(sel) + (e.key === 'ArrowRight' ? 1 : -1)]; if (n) vista === 'mapa' ? (sel = n.id, pintar()) : ir(vista, n.id); } };
  document.addEventListener('keydown', teclas);
  // Tab no se sale de un panel abierto
  raiz.addEventListener('keydown', e => { const p = $('.panel.ab'); if (e.key !== 'Tab' || !p) return; const q = [...p.querySelectorAll('button:not([disabled])')]; if (!q.length) return; const a = raiz.activeElement; if (e.shiftKey && a === q[0]) { e.preventDefault(); q.at(-1).focus(); } else if (!e.shiftKey && a === q.at(-1)) { e.preventDefault(); q[0].focus(); } });
  const mira = { x: 0, y: 0, mx: 0, my: 0 }; let hoverEst = null, dedo = null;
  esc.addEventListener('pointermove', e => { if (e.pointerType === 'touch') return; const lim = v => Math.max(-1, Math.min(1, v)); mira.mx = lim((e.clientX - L.x) / L.w * 2 - 1); mira.my = lim((e.clientY - L.y) / L.h * 2 - 1); const q = e.target.closest && e.target.closest('[data-est]'); hoverEst = q ? q.dataset.est : null; });
  esc.addEventListener('pointerleave', () => { mira.mx = mira.my = 0; hoverEst = null; });
  // celular: deslizar de lado en la sala cambia de tiburon
  esc.addEventListener('touchstart', e => { dedo = vista === 'sala' && e.touches.length === 1 && !$('.panel.ab') ? [e.touches[0].clientX, e.touches[0].clientY] : null; }, { passive: true });
  esc.addEventListener('touchend', e => { if (!dedo) return; const t = e.changedTouches[0], x = t.clientX - dedo[0], y = t.clientY - dedo[1]; dedo = null; if (Math.abs(x) > 60 && Math.abs(x) > Math.abs(y) * 1.8) { const n = SECTORES[idx(sel) + (x < 0 ? 1 : -1)]; if (n) ir('sala', n.id); } }, { passive: true });

  /* ---------- Ritmo: UN solo mando para todo lo que se mueve solo ----------
     Mapa y Tiburon = la ciudad viva. Herramientas, el detalle de una herramienta y el Registro = lectura: la MISMA escena se frena suave hasta quedar quieta y ahi se deja de
     dibujar. Nada se reinicia: el reloj se detiene y despues sigue donde iba. Con "menos movimiento" el ritmo es siempre 0. Algo nuevo que se mueva solo debe usar `vida`
     (el tiempo que avanza la escena) y no `dt` (el tiempo real, para lo que tiene que llegar a su sitio: camara, luces, resaltados) */
  const eReg = $('#reg'), eFic = $('#ficha'), FRENA = 1.2, SIGUE = .9; let marcha = 1, ritmo = 1, sucio = true, pintadas = 0, tibListo = false;
  const leyendo = () => vista === 'herr' || eReg.classList.contains('ab') || eFic.classList.contains('ab');
  // el tiburon chiquito del muelle lo mueve nado.js: con el Registro encima se deja su ultima pose, y al cerrar sigue donde iba
  function muelle(si) { const r = $('#dPro .rgo'), q = r && r.querySelector('canvas.skc-nada'), f = r && r.querySelector('canvas.foto'); if (si && q && !f) { const c = document.createElement('canvas'); c.className = 'foto'; c.width = q.width; c.height = q.height; c.getContext('2d').drawImage(q, 0, 0); q.before(c); q.style.display = 'none'; } else if (!si && f) { f.remove(); if (q) q.style.display = ''; } }
  // donde descansa el tiburon mientras se ven las herramientas: arriba a la derecha, entre la cabecera y las pantallas
  const descanso = () => { const a = $('#ars'), u = a.querySelector('ul'); return { der: L.x + L.w, y: L.y + (movil ? L.h * .5 : ($('#nav').offsetHeight + 14 + a.offsetTop + u.offsetTop) / 2) }; };

  /* ---------- Motor ---------- */
  const ligero = innerWidth <= 900 || (navigator.hardwareConcurrency || 8) <= 4 || (navigator.deviceMemory || 8) <= 4;
  const cargar = k => new Promise((r, x) => { const i = new Image(); i.decoding = 'async'; i.onload = () => { const t = new T.Texture(i); t.needsUpdate = true; r(t); }; i.onerror = () => x(new Error('imagen ' + k)); i.src = RUTA + k + V; });
  let pr = Math.min(devicePixelRatio || 1, ligero ? 1.6 : 1.5), modoC = '', idC = 0, nT = 0;
  r3 = new T.WebGLRenderer({ canvas: $('#lz'), antialias: !ligero || (devicePixelRatio || 1) < 2, powerPreference: 'high-performance' }); r3.outputColorSpace = T.LinearSRGBColorSpace; r3.autoClear = false; r3.setClearColor(fondo, 1);
  // el color del sitio cambia sin recargar: applySkcTheme (index.html) lo escribe en <html>
  new MutationObserver(() => { if (!leeTema()) return; $('style').textContent = hoja(CSS); esc.classList.toggle('claro', claro()); r3.setClearColor(fondo, 1); sucio = true; $$('canvas').forEach(c => { c._p = 0; }); if ($('#reg').classList.contains('ab')) $$('#reg canvas').forEach(c => pinta1(c, 23.4)); }).observe(document.documentElement, { attributes: true, attributeFilter: ['style', 'data-tono'] });
  ciudad = crearCiudad(cargar, ligero); sala = crearGaleria(cargar, ligero);
  let remedir = false; const medida = () => { remedir = true; }; // cambiar el tamaño borra el lienzo: se hace justo antes de pintar, nunca despues, o parpadea
  const aplicaMedida = () => { remedir = false; r3.setPixelRatio(pr); r3.setSize(W, H, false); sala.tam(W, H, pr); };
  async function tam() {
    const yo = ++nT, m0 = ops.medidas(); W = host.clientWidth; H = host.clientHeight; if (!W || !H) return; L = { x: m0.izq, y: m0.arr, w: W - m0.izq - m0.der, h: H - m0.arr }; movil = L.w <= 720; ui.style.cssText = `left:${L.x}px;top:${L.y}px;width:${L.w}px;height:${L.h}px`; esc.classList.toggle('movil', movil);
    const m = L.w / L.h < 1 ? 'alto' : 'ancho'; if (m !== modoC) { await ciudad.usar(m, LUGARES[m], SECTORES.map(s => s.id)); if (yo !== nT) return; modoC = m; } medida(); lienzos.forEach(c => { c._p = 0; }); const vx = (L.x + L.w / 2) / W - .5, vy = .5 - (L.y + L.h / 2) / H; ciudad.u.marco.value.set(W / L.w, H / L.w, vx * W / L.w, vy * H / L.w); ciudad.u.ancho.value = movil ? .013 : .0075; pintar(); if (!viaje) Object.assign(cam, destino(vista === 'mapa' ? 'mapa' : 'sala')); else viaje.b = destino(vista === 'mapa' ? 'mapa' : 'sala');
  }
  const caja = q => { const b = q.getBoundingClientRect(); return { x: b.x, y: b.y, w: b.width, h: b.height }; };
  let ult = 0, lento = 0, avisado = false, cta = 0, reloj = 0, tPan = 0; const suave = k => k < .5 ? 4 * k * k * k : 1 - Math.pow(-2 * k + 2, 3) / 2;
  function cuadro(ms) {
    if (!vivo) return; idC = requestAnimationFrame(cuadro); cta++; if (ligero && !viaje && cta % 2) return; // celular: 30 cuadros por segundo, suficiente y sin gastar bateria
    const real = (ms - ult) / 1000, dt = Math.min(.05, Math.max(.001, real)); ult = ms; if (!W || !modoC) return; if (remedir) { aplicaMedida(); sucio = true; }
    const lee = leyendo(); marcha = quieto ? 0 : Math.max(0, Math.min(1, marcha + (lee ? -dt / FRENA : dt / SIGUE))); ritmo = marcha * marcha * (3 - 2 * marcha); const vida = dt * ritmo, t = 20 + (reloj += vida);
    let falta = !!viaje; const va = (v, m, k) => { if (Math.abs(m - v) < .0015) return m; falta = true; return v + (m - v) * k; }; // va: se acerca a su sitio y avisa mientras no haya llegado
    if (viaje) { const v = viaje; v.t = Math.min(1, v.t + Math.min(.12, real) / v.d); const k = suave(v.t); for (const q in cam) cam[q] = q === 'z' ? Math.exp(Math.log(v.a.z) + (Math.log(v.b.z) - Math.log(v.a.z)) * k) : v.a[q] + (v.b[q] - v.a[q]) * k; if (v.t >= 1) { viaje = null; v.r(); } }
    const f = 1 - Math.exp(-dt * 3); mira.x = va(mira.x, lee || quieto ? 0 : mira.mx, f); mira.y = va(mira.y, lee || quieto ? 0 : mira.my, f); const u = ciudad.u;
    if (!enSala) {
      const ab = SECTORES.slice(0, 8).filter(abierto).length - 1; abiertoV = va(abiertoV, ab, 1 - Math.exp(-dt * 1.7)); selV = va(selV, Math.min(7, idx(sel)), f * 1.4); u.abierto.value = abiertoV; u.sel.value = selV;
      u.C.value.set(cam.x, cam.y); u.Z.value = cam.z; u.tt.value = cam.tt; u.hondo.value = cam.h; u.off.value.set(0, cam.oy); u.par.value.set(-mira.x * .022, mira.y * .012); u.ver.value = Math.max(0, 1 - cam.h * 2.6);
      SECTORES.forEach((s, i) => { const l = u.luz.value[i], e = s.id === 'lab' ? .8 : abierto(s) ? 1 : proximo() === s ? .42 : .1; l.x = va(l.x, e, f * .6); l.y = va(l.y, (s.id === sel || s.id === hoverEst) && vista === 'mapa' ? 1 : 0, f * 1.6); }); if (ciudad.listo() !== tibListo) { tibListo = !tibListo; sucio = true; }
      if (ritmo || falta || sucio) { ciudad.anima(t, vida, Math.min(4.2, L.w / 1100 * 2.6 + .8) * pr * .52); r3.clear(); ciudad.pinta(r3, u.ver.value > .01); sucio = false; pintadas++; }
      SECTORES.forEach((s, i) => { const p = ciudad.proyecta(i), E = estEl[i], w = E.offsetWidth, h = E.offsetHeight, n = movil ? 14 : 16, l = E.classList; let x = p.x * W - L.x, y = p.y * H - L.y; if (l.contains('ab')) { x -= w / 2; y -= n; } else if (l.contains('ar')) { x -= w / 2; y -= h - n; } else if (l.contains('iz')) { x -= w - n; y -= h / 2; } else { x -= n; y -= h / 2; } if (vista === 'mapa' && !viaje) x = Math.max(6, Math.min(L.w - w - 6, x)); E.style.transform = `translate(${x.toFixed(1)}px,${y.toFixed(1)}px)`; });
    } else { if (sala.cuadro(t, dt, vida, vista === 'sala' || !sala.listo || sucio ? caja($('.foso')) : null, vista === 'herr' ? 1 : 0, mira, descanso())) falta = true; if (ritmo || falta || sucio) { r3.clear(); sala.pinta(r3); sucio = false; pintadas++; } }
    // miniaturas: unas 20 veces por segundo y solo las que se ven. Con el detalle o el Registro abiertos, las de atras descansan
    if (ms - tPan > 48) { const seg = Math.min(.1, (ms - tPan) / 1000); tPan = ms; muelle(lee); if (eFic.classList.contains('ab')) { const c = eFic.querySelector('canvas'); if (c) miniatura(c, seg, .5); } else if (vista === 'herr' && !eReg.classList.contains('ab')) for (const c of lienzos) if (c._v !== false && (c.dataset.e !== 'bloqueado' || !c._p || c.width < 2)) miniatura(c, seg, encima(c.closest('.pan')) ? 1 : 0); }
    // si el aparato no da abasto, baja la calidad de a poco hasta que vaya fluido
    const tope = ligero ? .043 : .024; if (real > tope && real < .3) lento++; else lento = Math.max(0, lento - .35); if (lento > 40) { lento = 0; if (pr > .62) { pr = Math.max(.6, pr * .82); medida(); } else if (u.pasos.value > 7) u.pasos.value = 7; else if (!avisado) { avisado = true; aviso('Si la sientes lenta, arriba puedes pasar a la vista simple.'); } }
  }
  const arranca = () => { cancelAnimationFrame(idC); ult = performance.now(); sucio = true; if (vivo && !document.hidden) idC = requestAnimationFrame(cuadro); };
  document.addEventListener('visibilitychange', arranca); $('#lz').addEventListener('webglcontextlost', e => { e.preventDefault(); vivo = false; ops.falla(); });
  const obs = new ResizeObserver(() => { if (vivo) tam(); }); obs.observe(host);
  async function progreso() { const p = await ops.progreso().catch(() => null); P = p ? { ...p, cargado: true } : { ...P, cargado: true }; const a = actual(); if (vista === 'mapa' && !ocupado && !progreso.ya) { sel = a ? a.id : 'gratis'; progreso.ya = 1; } if (enSala) sala.abrir(abierto(SECTORES[idx(sel)])); firma = ''; pintar(); if (vista === 'mapa' && modoC && !viaje) Object.assign(cam, destino('mapa')); }
  return {
    async mostrar(donde) { vivo = true; HER = leerHerramientas(); vis = guarda.lee('skc-guarida3d-visitas'); firma = ''; if (!donde) { ponVista('mapa'); esc.classList.remove('dentro'); enSala = false; } await tam(); if (!vivo) return; pintar(); arranca(); progreso();
      if (donde && donde.s && idx(donde.s) >= 0) { progreso.ya = 1; sel = donde.s; const q = SECTORES[idx(sel)]; await sala.prepara(q); await sala.entrar(q, abierto(q), donde.v !== 'sala', quieto); enSala = sucio = true; ponVista(donde.v === 'sala' ? 'sala' : 'herr'); if (vista === 'herr') marcha = 0; pintar(); Object.assign(cam, destino('sala')); esc.classList.add('dentro'); if (vista === 'herr') enciende(); } esc.classList.remove('carga'); agua(false); },
    async alMapa() { while (ocupado) await dormir(80); if (vivo && vista !== 'mapa') await ir('mapa'); },
    volvio() { agua(false); arranca(); },
    ocultar() { vivo = false; cancelAnimationFrame(idC); cerrar(); agua(false); },
    refresca: tam, ir, estado: () => ({ vista, sel, ocupado, vivo, previa, pr, enSala, rank: D().rankIdx, n: HER.length, ritmo, reloj, pintadas }), _: { sala, mira, ciudad, relojes, nitido(k) { pr = k; lento = -1e9; medida(); }, avanza(seg) { for (let i = 0; i < seg * 25; i++) { reloj += .04; enSala ? sala.cuadro(20 + reloj, .04, .04, vista === 'sala' || !sala.listo ? caja($('.foso')) : null, vista === 'herr' ? 1 : 0, mira, descanso()) : ciudad.anima(20 + reloj, .04, 2); } } }, // solo para las pruebas
  };
}
const CSS_API = window.CSS;
window.SkcGuarida3D = { montar };
