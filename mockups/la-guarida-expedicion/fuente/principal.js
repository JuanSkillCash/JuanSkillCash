import * as T from 'three';
import { SECTORES, HERRAMIENTAS, LUGARES, demo } from './datos.js';
import { crearCiudad } from './ciudad.js';
import { crearSala } from './sala.js';
import { miniatura } from './hologramas.js';
const $ = s => document.querySelector(s), R = window.RECURSOS, esc = $('#escena'), ui = $('#ui');
const quieto = matchMedia('(prefers-reduced-motion:reduce)').matches;
const I = { mapa: '<path d="M3 17c4 0 4-10 9-10s5 6 9 6"/><circle cx="3" cy="17" r="1.5"/><circle cx="21" cy="13" r="1.5"/>', camara: '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="4"/>', arsenal: '<rect x="7" y="3" width="10" height="18" rx="4"/><path d="M7 17h10M10 11h4"/>', registro: '<path d="M6 3h12v18H6zM9 8h6M9 12h6M9 16h3"/>', atras: '<path d="M15 5l-7 7 7 7"/>', sig: '<path d="M9 5l7 7-7 7"/>', x: '<path d="M6 6l12 12M18 6L6 18"/>', candado: '<rect x="5" y="11" width="14" height="9" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/>', ok: '<path d="M5 12.5l4.5 4.5L19 7.5"/>', abierto: '<circle cx="12" cy="12" r="8.5"/><circle cx="12" cy="12" r="2.5"/>', obra: '<path d="M4 9h16v5H4zM7 14v6M17 14v6M8 9l3 5M13 9l3 5"/>', prueba: '<path d="M10 3v6l-5 9a2 2 0 0 0 2 3h10a2 2 0 0 0 2-3l-5-9V3M8 3h8M7.5 15h9"/>', tel: '<rect x="7" y="2.5" width="10" height="19" rx="2.5"/><path d="M11 18.5h2"/>', subir: '<path d="M4 17l6-6 4 4 6-8M15 7h5v5"/>' };
const ic = k => `<svg class="i" viewBox="0 0 24 24" aria-hidden="true">${I[k]}</svg>`;
const plata = n => '$' + Math.round(n).toString().replace(/\B(?=(\d{3})+$)/g, '.');
const RANGOS = SECTORES.filter(s => s.min != null), idx = id => SECTORES.findIndex(s => s.id === id), deS = id => HERRAMIENTAS.filter(h => h.s === id);
let D = demo(), vista = 'mapa', sel = 'cria', ocupado = false, movil = false, ciudad = null, sala = null, sobre = null;
const abierto = s => s.id === 'gratis' || (s.min != null && D.opero && D.volumen >= s.min);
const actual = () => [...RANGOS].reverse().find(abierto) || null, proximo = () => RANGOS.find(s => !abierto(s)) || null;
const est = h => h.real === 'construir' || h.real === 'pruebas' ? h.real : abierto(SECTORES[idx(h.s)]) ? (D.mias[h.id] ? 'desbloqueado' : 'disponible') : 'bloqueado';
const ET = { disponible: ['Disponible', 'abierto'], desbloqueado: ['Desbloqueada', 'ok'], bloqueado: ['Bloqueada', 'candado'], construir: ['En construcción', 'obra'], pruebas: ['En pruebas', 'prueba'] };
const chip = e => `<span class="es ${e}">${ic(ET[e][1])}${ET[e][0]}</span>`;
const falta = s => s.id === 'lab' ? 'Solo entra el equipo de SkillCash mientras se prueba.' : s.min === 0 ? 'Te falta hacer tu primera operación del mes.' : `Te faltan ${plata(s.min - D.volumen)} operados este mes.`;
const estS = s => s.id === 'lab' ? ['lab', 'Zona de pruebas'] : abierto(s) ? (actual() === s ? ['on yo', 'Estás aquí'] : ['on', 'Abierto']) : proximo() === s ? ['prox', 'Próximo destino'] : ['', 'Sellado'];
const cuenta = n => n === 1 ? '1 herramienta' : n + ' herramientas';
const nombres = l => l.map(h => h.nombre).join(', ').replace(/, ([^,]*)$/, ' y $1');

const NAV = [['mapa', 'Mapa'], ['camara', 'Cámara'], ['arsenal', 'Arsenal'], ['registro', 'Registro']], nav = () => NAV.map(([k, n]) => `<button data-ir="${k}">${ic(k)}${n}</button>`).join('');
ui.innerHTML = `<header id="cab"><div class="tit"><h1>La Guarida</h1><p>Explora las profundidades. Desbloquea tu tecnología.</p></div><button class="bt vol" data-ir="mapa">${ic('atras')}Mapa</button>
<nav id="nav" class="cristal" aria-label="Vistas">${nav()}</nav><div id="herr"><button class="bt" id="bTel" title="Ver cómo queda en el celular" aria-label="Ver cómo queda en el celular">${ic('tel')}</button></div></header>
<div id="mapa">${SECTORES.map(s => `<button class="est" data-est="${s.id}"><i class="nu"></i><span class="ro"><b>${s.corto}</b><span></span></span></button>`).join('')}</div>
<div id="dock"><section class="cristal" id="dSel"></section><section class="cristal" id="dPro"></section></div>
<section id="cam"><div class="txt"></div><div class="foso"></div></section><section id="ars"></section>
<div id="prof" class="cristal"></div><nav id="tab" class="cristal" aria-label="Vistas">${nav()}</nav>
<div id="sombra"></div><aside id="ficha" class="panel cristal" role="dialog" aria-label="Detalle de la herramienta"></aside><aside id="reg" class="panel cristal" role="dialog" aria-label="Registro de expedición"></aside><aside id="con" class="panel cristal" role="dialog" aria-label="Progreso"></aside>
<div id="anu" aria-live="polite"></div><div id="avi" class="cristal" role="status"></div>`;
document.body.insertAdjacentHTML('beforeend', `<button class="bt" id="salirTel">${ic('atras')}Volver a computador</button>`);
const estEl = SECTORES.map(s => $(`[data-est=${s.id}]`));

function pintar() {
  SECTORES.forEach((s, i) => { const [c, t] = estS(s), l = (LUGARES[movil ? 'alto' : 'ancho'][s.id]).lado; estEl[i].className = `est ${l} ${c}`; estEl[i].setAttribute('aria-pressed', s.id === sel); estEl[i].querySelector('.ro span').textContent = t; });
  document.querySelectorAll('[data-ir]').forEach(b => b.setAttribute('aria-current', b.dataset.ir === ($('#reg').classList.contains('ab') ? 'registro' : vista)));
  const s = SECTORES[idx(sel)], hs = deS(sel);
  $('#dSel').innerHTML = `<div class="fil"><h2>${s.nombre}</h2><button class="bt p" data-entrar>Entrar${ic('sig')}</button></div><p>${abierto(s) || s.id === 'lab' ? s.ambiente : falta(s)}</p><p class="op">${hs.length ? 'Guarda: ' + nombres(hs) + '.' : ''}</p>`;
  const a = actual(), p = proximo(), b = p ? (a ? a.min : 0) : 0, pc = p ? (p.min ? (D.volumen - b) / (p.min - b) * 100 : 0) : 100;
  $('#dPro').innerHTML = `<div class="fil"><div class="rgo">${a ? `<img src="${R[a.animal]}" alt="">` : ''}<div><small>Tu rango</small><b>${a ? a.nombre : 'Sin tiburón todavía'}</b></div></div>${p ? `<button class="bt" data-subir>${ic('subir')}<span class="solo-e">Simular que llego a ${p.corto}</span><span class="solo-m">Simular</span></button>` : `<button class="bt" data-reini>Empezar de nuevo</button>`}</div>
  <div class="bar"><i style="width:${Math.max(1.5, Math.min(100, pc))}%"></i></div><div class="fil"><span><span class="num" id="nVol">${plata(D.volumen)}</span>${p && p.min ? ` de ${plata(p.min)} para ${p.corto}` : p ? '. Haz tu primera operación' : ' operados. Es la cima.'}</span><button class="tx" data-con><span class="solo-e">Ver progreso</span><span class="solo-m">Detalle</span>${ic('sig')}</button></div>`;
  $('#prof').innerHTML = `<button class="bt" data-paso="-1" aria-label="Sector anterior" ${idx(sel) ? '' : 'disabled'}>${ic('atras')}</button><ol>${SECTORES.map(q => `<li class="${estS(q)[0]}" aria-current="${q.id === sel}"><button data-sec="${q.id}" title="${q.corto}" aria-label="${q.corto}"></button></li>`).join('')}</ol><button class="bt" data-paso="1" aria-label="Sector siguiente" ${idx(sel) < 8 ? '' : 'disabled'}>${ic('sig')}</button>`;
  pintaCam(); pintaArs();
}
function pintaCam() {
  const s = SECTORES[idx(sel)], hs = deS(sel), ab = abierto(s), p = proximo();
  $('#cam .txt').innerHTML = `<span class="es ${s.id === 'lab' ? 'pruebas' : ab ? 'disponible' : 'bloqueado'}">${ic(s.id === 'lab' ? 'prueba' : ab ? 'abierto' : 'candado')}${s.id === 'lab' ? 'Zona de pruebas' : ab ? 'Cámara abierta' : 'Cámara sellada'}</span><h2>${s.nombre}</h2><p class="lema">${s.lema}</p><p class="amb">${s.ambiente}</p>
  <dl class="dat"><dt>Requisito</dt><dd>${s.req}</dd>${s.rango ? `<dt>${s.id === 'lab' ? 'Ubicación' : 'Volumen'}</dt><dd>${s.rango}</dd>` : ''}<dt>Guarda</dt><dd>${cuenta(hs.length)}</dd>${!ab && s.id !== 'lab' ? `<dt>Te falta</dt><dd>${s.min ? plata(s.min - D.volumen) : 'Tu primera operación'}</dd>` : ''}</dl>
  <div class="acc"><button class="bt p" data-ir="arsenal">Ver su arsenal${ic('sig')}</button>${s === p ? `<button class="bt" data-subir>${ic('subir')}Simular que llego</button>` : ''}</div>`;
}
function pintaArs() {
  const s = SECTORES[idx(sel)], hs = deS(sel);
  $('#ars').innerHTML = `<header><h2>Arsenal ${{ gratis: 'gratis', lab: 'del Laboratorio' }[s.id] || 'del ' + s.nombre}</h2><p>${s.id === 'lab' ? 'Todo lo de aquí se está probando. Nada está abierto al público.' : abierto(s) ? 'Toca una cápsula para ver qué hace.' : 'Sellado. ' + falta(s)}</p></header><ul>${hs.map(h => { const e = est(h); return `<li class="${e}" data-h="${h.id}"><div class="hueco"></div><div class="pla cristal">${chip(e)}<h3>${h.nombre}</h3><p>${h.desc}</p><button class="tx">${e === 'disponible' ? 'Abrir cápsula' : e === 'desbloqueado' ? 'Ver herramienta' : e === 'bloqueado' ? 'Ver qué falta' : 'Ver el plano'}${ic('sig')}</button></div></li>`; }).join('')}</ul>`;
}
const mini = (h, e) => { try { return sala ? miniatura(sala.r, h.id, e === 'construir' || e === 'pruebas') : ''; } catch { return ''; } };

/* ---------- Paneles ---------- */
let volver = null;
const cerrar = () => { document.querySelectorAll('.panel,#sombra').forEach(p => p.classList.remove('ab')); pintar(); if (volver && volver.isConnected) volver.focus({ preventScroll: true }); volver = null; };
const abrir = id => { if (!volver) volver = document.activeElement; document.querySelectorAll('.panel').forEach(p => p.classList.toggle('ab', p.id === id)); $('#sombra').classList.add('ab'); const p = $('#' + id); p.scrollTop = 0; p.querySelector('.x').focus({ preventScroll: true }); };
const X = `<button class="bt x" data-cerrar aria-label="Cerrar">${ic('x')}</button>`;
function ficha(id) {
  const h = HERRAMIENTAS.find(q => q.id === id), s = SECTORES[idx(h.s)], e = est(h), ab = abierto(s), im = mini(h, e);
  const av = { bloqueado: `<b>${falta(s)}</b> Al llegar a ${s.corto}, esta cápsula se abre sola.`, construir: `<b>Todavía no existe.</b> Es una idea en construcción${ab ? '' : ', y al estar lista pedirá el rango ' + s.corto}.`, pruebas: `<b>Se está probando en el Laboratorio.</b> No está abierta al público.`, disponible: '<b>Ya la tienes ganada.</b> Abre la cápsula para sumarla a tu registro.', desbloqueado: `<b>Es tuya.</b> ${D.mias[id] ? `La descubriste el ${D.mias[id]} (fecha simulada).` : ''}` }[e];
  const ac = { bloqueado: s === proximo() ? `<button class="bt p" data-subir>${ic('subir')}Simular que llego a ${s.corto}</button>` : '', disponible: `<button class="bt p" data-reclamar="${id}">Abrir cápsula</button>`, desbloqueado: `<button class="bt p" data-demo="${h.nombre}">Abrir herramienta</button>` }[e] || '';
  $('#ficha').innerHTML = `${X}${im ? `<img class="mi" src="${im}" alt="">` : ''}${chip(e)}<h2>${h.nombre}</h2><p>${h.desc}</p>${h.sirve ? `<p>${h.sirve}</p>` : ''}<dl class="dat"><dt>Tiburón</dt><dd>${s.id === 'gratis' ? 'Ninguno, es gratis' : s.id === 'lab' ? 'Laboratorio' : s.corto}</dd><dt>Requisito</dt><dd>${s.req}</dd></dl><div class="avi">${av}</div>${ac}`; abrir('ficha');
}
function registro() {
  const fila = h => { const e = est(h); return `<button data-h="${h.id}"><img src="${mini(h, e)}" alt=""><span><b>${h.nombre}</b><small>${SECTORES[idx(h.s)].corto}</small></span><span class="der">${chip(e)}${D.mias[h.id] ? '<br>' + D.mias[h.id] : ''}</span></button>`; };
  const de = HERRAMIENTAS.filter(h => h.s !== 'lab'), m = de.filter(h => est(h) === 'desbloqueado'), l = de.filter(h => est(h) === 'disponible'), o = de.filter(h => !m.includes(h) && !l.includes(h));
  $('#reg').innerHTML = `${X}<h2>Registro de expedición</h2><p>Llevas ${m.length} de ${de.length} descubiertas. <span class="sim">Las fechas son simuladas.</span></p><div class="bar"><i style="width:${m.length / de.length * 100}%"></i></div>${l.length ? `<h3>Listas para abrir</h3><div class="lis">${l.map(fila).join('')}</div>` : ''}<h3>Descubiertas</h3><div class="lis">${m.map(fila).join('')}</div><h3>Por descubrir</h3><div class="lis por">${o.map(fila).join('')}</div>`; abrir('reg'); document.querySelectorAll('[data-ir]').forEach(b => b.setAttribute('aria-current', b.dataset.ir === 'registro'));
}
const aDes = v => { for (let i = 0; i < 6; i++) if (v <= RANGOS[i + 1].min) return i * 100 + (v - RANGOS[i].min) / (RANGOS[i + 1].min - RANGOS[i].min) * 100; return 600; }, deDes = x => { const i = Math.min(5, x / 100 | 0); return Math.round((RANGOS[i].min + (x - i * 100) / 100 * (RANGOS[i + 1].min - RANGOS[i].min)) / 100) * 100; };
function consola(solo) {
  const p = proximo(), hs = p ? deS(p.id) : [], cu = `<p>${p ? `Próximo destino: <b class="num">${p.nombre}</b>. ${falta(p)}` : 'Llegaste a lo más profundo de la ciudad.'}</p>${hs.length ? `<p>Ahí te espera: ${nombres(hs)}.</p>` : ''}${p ? `<button class="bt" data-subir style="margin:12px 0">${ic('subir')}Simular que llego a ${p.corto}</button>` : ''}<div class="esc">${RANGOS.map(s => `<div class="${abierto(s) ? 'on' : ''}"><img src="${R[s.animal]}" alt=""><b>${s.corto}${actual() === s ? ' <span class="yo">Estás aquí</span>' : ''}</b><span>${s.min ? plata(s.min) : '1ª operación'}</span></div>`).join('')}</div>`;
  if (solo) { $('#cVar').innerHTML = cu; $('#cVol').textContent = plata(D.volumen); return; }
  $('#con').innerHTML = `${X}<h2>Tu progreso</h2><p>El rango se gana operando en Bitunix. No se compra. Tu primer mes sube en vivo; después, lo que operes un mes define tu rango del siguiente.</p><div class="avi"><div class="fil"><span>Volumen del mes</span><b class="num" id="cVol">${plata(D.volumen)}</b></div><input type="range" min="0" max="600" step="1" value="${aDes(D.volumen)}" aria-label="Volumen simulado del mes"><span class="sim">Dato simulado. Mueve la barra para probar otros rangos.</span></div><div id="cVar">${cu}</div><button class="bt" data-reini>Empezar de nuevo</button>`; abrir('con');
}
let tAv; const aviso = t => { const a = $('#avi'); a.textContent = t; a.classList.add('ab'); clearTimeout(tAv); tAv = setTimeout(() => a.classList.remove('ab'), 3600); };

/* ---------- Viajes ---------- */
const cam = { x: 0, y: 0, z: 1, tt: .1, h: 0, oy: 0 }; let viaje = null, abiertoV = 1, selV = 1; const dormir = ms => new Promise(r => setTimeout(r, quieto ? Math.min(ms, 60) : ms));
function destino(v) {
  const A = ciudad ? ciudad.u.A.value : 1.78, al = esc.clientHeight / esc.clientWidth;
  if (v === 'mapa') { const H = esc.clientHeight, dk = $('#dock').offsetHeight + (movil ? 84 : 24), z = movil ? Math.max(.8, Math.min(1.05, (H - dk - $('#cab .tit').offsetHeight - 44) / .655 * A / esc.clientWidth)) : 1.03; // en celular, la ciudad queda completa por encima del muelle
    return { x: 0, y: 0, z, tt: .1, h: 0, oy: movil ? (dk / H - .5) * al + .43 / A * z : Math.max(al * dk / H * .36, ((dk + 78) / H - .5) * al + .335 / A * z * 1.02) }; }
  const l = LUGARES[movil ? 'alto' : 'ancho'][sel]; const z = l.z * (v === 'arsenal' ? 1.25 : 1), mx = Math.max(0, .5 - .5 / (z * .86) - .015); // sin asomarse fuera de la foto
  return { x: Math.max(-mx, Math.min(mx, l.cx - .5)), y: (.5 - l.cy) / A, z, tt: .62, h: v === 'arsenal' ? 1 : .55, oy: 0 };
}
const volar = (v, ms) => new Promise(r => { viaje = { a: { ...cam }, b: destino(v), t: 0, d: quieto ? .01 : ms / 1000, r }; });
async function ir(v, s = sel) {
  if (v === 'registro') return registro(); if (ocupado) return; const camb = s !== sel, antes = vista;
  if (v === antes && !camb) return; ocupado = true; document.querySelectorAll('.panel,#sombra').forEach(p => p.classList.remove('ab')); volver = null;
  try {
    if (v === 'mapa') { sel = s; vista = v; esc.classList.remove('dentro'); esc.dataset.vista = v; pintar(); await volar(v, 1300); }
    else if (antes !== 'mapa' && !camb) { vista = v; esc.dataset.vista = v; if (sala) { sala.modo(v === 'arsenal'); } pintar(); volar(v, 1100); await dormir(500); }
    else { esc.classList.remove('dentro'); if (antes !== 'mapa') await dormir(260); sel = s; vista = v; pintar(); esc.dataset.vista = v; const q = SECTORES[idx(s)], f = volar(v, antes === 'mapa' ? 1900 : 1500);
      if (sala) { await sala.entrar(q, abierto(q) || q.id === 'lab'); sala.arsenal(deS(s), est); sala.modo(false); } await dormir(antes === 'mapa' ? 1150 : 900); esc.classList.add('dentro'); if (sala) sala.modo(v === 'arsenal'); await f; }
  } finally { ocupado = false; }
}
async function subir() {
  const p = proximo(); if (!p || ocupado) return; cerrar(); if (vista !== 'mapa') await ir('mapa', p.id); else { sel = p.id; pintar(); }
  ocupado = true; const a = D.volumen, t0 = performance.now(), d = quieto ? 1 : 1500;
  await new Promise(r => { const f = t => { const k = Math.min(1, (t - t0) / d); D.volumen = Math.min(p.min - (k < 1 ? 1 : 0), a + (p.min - a) * k); const n = $('#nVol'); if (n) n.textContent = plata(D.volumen); const b = $('#dPro .bar i'), u = actual(), m = u ? u.min : 0; if (b) b.style.width = Math.min(100, (D.volumen - m) / Math.max(1, p.min - m) * 100) + '%'; k < 1 ? requestAnimationFrame(f) : r(); }; requestAnimationFrame(f); });
  D.opero = true; D.volumen = p.min; pintar(); await dormir(1500); // la ruta y el edificio se encienden
  if (sala) await sala.entrar(p, false); vista = 'camara'; esc.dataset.vista = 'camara'; const v = volar('camara', 1900); if (sala) { sala.arsenal(deS(p.id), est); sala.modo(false); } await dormir(1150); esc.classList.add('dentro'); await v; if (sala) sala.abrir(true);
  const li = deS(p.id).filter(h => est(h) === 'disponible'); $('#anu').innerHTML = `<h2>${p.corto} abierto</h2><p>${li.length ? nombres(li) + (li.length > 1 ? ' te esperan' : ' te espera') + ' en su cápsula.' : 'Sus herramientas todavía se están construyendo.'}</p>`; $('#anu').classList.add('ab'); await dormir(2300); $('#anu').classList.remove('ab'); ocupado = false;
}
function reiniciar() { D = demo(); if (sala && vista !== 'mapa') { sala.abrir(abierto(SECTORES[idx(sel)]) || sel === 'lab'); sala.arsenal(deS(sel), est); sala.modo(vista === 'arsenal'); } cerrar(); aviso('La expedición volvió al punto de partida.'); }
async function reclamar(id) { const h = HERRAMIENTAS.find(q => q.id === id); cerrar(); if (vista !== 'arsenal' || sel !== h.s) await ir('arsenal', h.s); await dormir(350); D.mias[id] = 'hoy'; if (sala) sala.cambiar(id, 'desbloqueado'); pintar(); aviso(`${h.nombre} ya está en tu registro.`); }

document.addEventListener('click', e => {
  const b = e.target.closest('[data-ir],[data-est],[data-entrar],[data-subir],[data-con],[data-reini],[data-paso],[data-sec],[data-h],[data-cerrar],[data-reclamar],[data-demo],#sombra,#bTel,#salirTel'); if (!b || b.disabled) return; const d = b.dataset;
  if (d.ir) return ir(d.ir); if (d.est) { if (ocupado) return; if (sel === d.est) return ir('camara'); sel = d.est; return pintar(); } if ('entrar' in d) return ir('camara'); if ('subir' in d) return subir(); if ('con' in d) return consola(); if ('reini' in d) return reiniciar();
  if (d.paso) return ir(vista, SECTORES[idx(sel) + +d.paso].id); if (d.sec) return ir(vista, d.sec); if (d.reclamar) return reclamar(d.reclamar); if (d.demo) return aviso(`En la página real, aquí se abriría ${d.demo}.`); if (d.h) return ficha(d.h); if ('cerrar' in d || b.id === 'sombra') return cerrar();
  document.body.classList.toggle('tel', b.id === 'bTel');
});
document.addEventListener('input', e => { if (e.target.type !== 'range') return; D.volumen = deDes(+e.target.value); D.opero = D.volumen > 0; consola(true); });
document.addEventListener('change', e => { if (e.target.type !== 'range') return; pintar(); if (sala && vista !== 'mapa') { const s = SECTORES[idx(sel)]; sala.abrir(abierto(s) || sel === 'lab'); sala.arsenal(deS(sel), est); sala.modo(vista === 'arsenal'); } });
document.addEventListener('keydown', e => { if (e.key === 'Escape') { if ($('.panel.ab')) cerrar(); else if (vista !== 'mapa') ir(vista === 'arsenal' ? 'camara' : 'mapa'); } if (/^Arrow(Left|Right)$/.test(e.key) && e.target.type !== 'range' && !$('.panel.ab') && !ocupado) { const n = SECTORES[idx(sel) + (e.key === 'ArrowRight' ? 1 : -1)]; if (n) vista === 'mapa' ? (sel = n.id, pintar()) : ir(vista, n.id); } });
const mira = { x: 0, y: 0, mx: 0, my: 0 }; let hoverEst = null;
esc.addEventListener('pointermove', e => { if (e.pointerType === 'touch') return; const r = esc.getBoundingClientRect(); mira.mx = (e.clientX - r.x) / r.width * 2 - 1; mira.my = (e.clientY - r.y) / r.height * 2 - 1; const li = e.target.closest && e.target.closest('li[data-h]'); sobre = li ? li.dataset.h : null; const q = e.target.closest && e.target.closest('[data-est]'); hoverEst = q ? q.dataset.est : null; });
esc.addEventListener('pointerleave', () => { mira.mx = mira.my = 0; sobre = hoverEst = null; });

/* ---------- Motor ---------- */
const cargar = k => new Promise((r, x) => { const i = new Image(); i.onload = () => { const t = new T.Texture(i); t.needsUpdate = true; r(t); }; i.onerror = x; i.src = R[k]; });
let rC = null, prC = 1, W = 0, H = 0, modoC = '';
async function tam() {
  W = esc.clientWidth; H = esc.clientHeight; if (!W || !H) return; movil = W <= 720; const m = W / H < 1 ? 'alto' : 'ancho';
  if (ciudad) { if (m !== modoC) { modoC = m; await ciudad.usar(m, LUGARES[m], SECTORES.map(s => s.id)); } rC.setPixelRatio(prC); rC.setSize(W, H, false); ciudad.u.alto.value = H / W; ciudad.u.ancho.value = movil ? .016 : .0085; }
  if (sala) sala.tam(W, H, Math.min(devicePixelRatio, movil ? 2 : 1.75)); pintar(); viaje = null; Object.assign(cam, destino(vista));
}
const caja = q => { if (!q) return null; const a = esc.getBoundingClientRect(), b = q.getBoundingClientRect(); return { x: b.x - a.x, y: b.y - a.y, w: b.width, h: b.height }; };
let ult = 0, lento = 0, cta = 0; const suave = k => k < .5 ? 4 * k * k * k : 1 - Math.pow(-2 * k + 2, 3) / 2;
function cuadro(ms) {
  requestAnimationFrame(cuadro); const real = (ms - ult) / 1000, dt = Math.min(.05, real); ult = ms; const t = quieto ? 20 : ms / 1000; cta++; if (!W) return;
  if (viaje) { const v = viaje; v.t = Math.min(1, v.t + Math.min(.12, real) / v.d); const k = suave(v.t); for (const q in cam) cam[q] = q === 'z' ? Math.exp(Math.log(v.a.z) + (Math.log(v.b.z) - Math.log(v.a.z)) * k) : v.a[q] + (v.b[q] - v.a[q]) * k; if (v.t >= 1) { viaje = null; v.r(); } }
  const f = 1 - Math.exp(-dt * 3); mira.x += (mira.mx - mira.x) * f; mira.y += (mira.my - mira.y) * f;
  const u = ciudad.u, ab = SECTORES.slice(0, 8).filter(abierto).length - 1; abiertoV += (ab - abiertoV) * (1 - Math.exp(-dt * 1.7)); selV += (Math.min(7, idx(sel)) - selV) * f * 1.4; u.abierto.value = abiertoV; u.sel.value = selV; u.t.value = t;
  u.C.value.set(cam.x, cam.y); u.Z.value = cam.z; u.tt.value = cam.tt; u.hondo.value = cam.h; u.off.value.set(0, cam.oy); u.par.value.set(-mira.x * .022, mira.y * .012); u.ver.value = Math.max(0, 1 - cam.h * 2.2);
  SECTORES.forEach((s, i) => { const l = u.luz.value[i], e = s.id === 'lab' ? .8 : abierto(s) ? 1 : proximo() === s ? .42 : .1; l.x += (e - l.x) * f * .6; l.y += (((s.id === sel || s.id === hoverEst) && vista === 'mapa' ? 1 : 0) - l.y) * f * 1.6; });
  const dentro = esc.classList.contains('dentro');
  if (rC && (!dentro || viaje || cta % 3 === 0)) { ciudad.pinta(rC, u.ver.value > .01); }
  if (vista === 'mapa' || viaje) SECTORES.forEach((s, i) => { const p = ciudad.proyecta(i), E = estEl[i], w = E.offsetWidth, h = E.offsetHeight, n = movil ? 14 : 16, l = E.classList; let x = p.x * W, y = p.y * H; if (l.contains('ab')) { x -= w / 2; y -= n; } else if (l.contains('ar')) { x -= w / 2; y -= h - n; } else if (l.contains('iz')) { x -= w - n; y -= h / 2; } else { x -= n; y -= h / 2; } if (vista === 'mapa' && !viaje) x = Math.max(6, Math.min(W - w - 6, x)); E.style.transform = `translate(${x.toFixed(1)}px,${y.toFixed(1)}px)`; });
  if (sala && (dentro || vista !== 'mapa')) { const ar = vista === 'arsenal'; sala.cuadro(t, dt, ar ? null : caja($('.foso')), ar ? [...document.querySelectorAll('.hueco')].map(caja) : null, mira, sala.lista.find(o => o.h.id === sobre)); }
  if (real < .2 && real > .028) lento++; else lento = Math.max(0, lento - .5); if (lento > 45 && prC > .6 && rC) { lento = 0; prC = Math.max(.6, prC * .75); rC.setPixelRatio(prC); rC.setSize(W, H, false); }
}
(async () => {
  ciudad = crearCiudad(cargar);
  try { rC = new T.WebGLRenderer({ canvas: $('#cCiudad'), antialias: false, powerPreference: 'high-performance' }); rC.outputColorSpace = T.LinearSRGBColorSpace; rC.autoClear = false; prC = Math.min(devicePixelRatio, 1.5); sala = crearSala($('#cSala'), cargar); }
  catch (e) { rC = sala = null; esc.style.background = `center 40%/cover url(${R.ciudad}) #07152B`; aviso('Este navegador no permite 3D. Se muestra una versión fija.'); }
  await tam(); new ResizeObserver(() => tam()).observe(esc); if (document.fonts) document.fonts.ready.then(() => tam()); requestAnimationFrame(cuadro); window.__maqueta = { ir, est: () => ({ vista, sel, ocupado, vol: D.volumen, mias: Object.keys(D.mias) }) };
})();
