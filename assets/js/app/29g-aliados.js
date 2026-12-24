// Modulo "aliados": la pagina de Aliados (/herramientas/partners). Enciende las escenas 3D (assets/js/aliados3d.js, se baja solo al abrirla) y pinta las
// campañas activas de Zoomex con lo que diga assets/aliados/campanas.json. Una campaña que ya cerro se quita sola. Como sumar una: docs/aliados.md
const SKC_ALIADOS_HASH = location.hash.slice(1); // #campanas: el arranque limpia la direccion, se guarda antes
const skcAliados = { lista: null, reloj: 0 };
const alEsc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const alIco = d => '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + d + '</svg>';
// "2026-12-31" (sin hora conocida) vale hasta que ese dia se acabe en todo el continente; con hora, hasta ese instante
const alCierre = c => /^\d{4}-\d\d-\d\d$/.test(c.cierra) ? Date.parse(c.cierra + 'T00:00:00Z') + 33 * 36e5 : Date.parse(c.cierra);
const alVivas = l => (l || []).filter(c => !(Date.now() > alCierre(c)));
function alFecha(c){
  if(/^\d{4}-\d\d-\d\d$/.test(c.cierra)) return 'Cierra el ' + new Date(c.cierra + 'T12:00:00Z').toLocaleDateString('es-CO', { day: 'numeric', month: 'long', timeZone: 'UTC' });
  const f = new Date(alCierre(c));
  return 'Cierra el ' + f.toLocaleDateString('es-CO', { day: 'numeric', month: 'long' }) + ' a las ' + f.toLocaleTimeString('es-CO', { hour: 'numeric', minute: '2-digit' }) + ' (tu hora)';
}
function alTarjeta(c){
  const conHora = c.cierra.length > 10;
  return '<article class="al-banner' + (c.destacada ? ' al-ancha' : '') + '" data-campana="' + alEsc(c.id) + '">' +
    '<div class="al-escena" data-escena="' + alEsc(c.escena) + '"></div><div class="al-texto">' +
    '<span class="al-etiqueta">' + alEsc(c.etiqueta) + '</span><h3>' + alEsc(c.titulo) + '</h3><p class="al-res">' + alEsc(c.resumen) + '</p>' +
    (c.premios ? '<ul class="al-premios">' + c.premios.map(p => '<li><b>' + alEsc(p[0]) + '</b><span>' + alEsc(p[1]) + '</span></li>').join('') + '</ul>' : '') +
    (c.datos ? '<div class="al-datos">' + c.datos.map(d => '<span>' + alEsc(d) + '</span>').join('') + '</div>' : '') +
    '<div class="al-cierre">' + (conHora ? '<div class="al-reloj" role="timer" data-fin="' + alCierre(c) + '">' + ['d', 'h', 'min', 's'].map(u => '<span><b>--</b><i>' + u + '</i></span>').join('') + '</div>' : '') +
    '<small>' + alIco('<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>') + alEsc(alFecha(c)) + '</small></div>' +
    '<a class="partner-cta" href="' + alEsc(c.link) + '" target="_blank" rel="noopener">' + alEsc(c.boton) + ' →</a>' +
    (c.pasos || c.ojo ? '<details class="al-como"><summary>' + (c.pasos ? 'Cómo se reclama' : 'Ten en cuenta') + alIco('<path d="m6 9 6 6 6-6"/>') + '</summary>' +
      (c.pasos ? '<ol>' + c.pasos.map(p => '<li>' + alEsc(p) + '</li>').join('') + '</ol>' : '') +
      (c.ojo || []).map(o => '<p>' + alEsc(o) + '</p>').join('') + '</details>' : '') +
    '</div></article>';
}
function alTic(){
  const caja = document.getElementById('alCampanas');
  if(!caja || caja.hidden || !caja.offsetParent){ clearInterval(skcAliados.reloj); skcAliados.reloj = 0; return; }
  let cerro = false;
  caja.querySelectorAll('.al-reloj').forEach(r => {
    const s = Math.floor((r.dataset.fin - Date.now()) / 1000);
    if(s < 0){ cerro = true; return; }
    const v = [Math.floor(s / 86400), Math.floor(s / 3600) % 24, Math.floor(s / 60) % 60, s % 60];
    r.querySelectorAll('b').forEach((b, i) => { const t = String(v[i]).padStart(2, '0'); if(b.textContent !== t) b.textContent = t; });
  });
  if(cerro) alPintaCampanas();
}
function alPrendeReloj(){ alTic(); if(!skcAliados.reloj) skcAliados.reloj = setInterval(alTic, 1000); }
function alPintaCampanas(){
  const btn = document.getElementById('alCampanasBtn'), caja = document.getElementById('alCampanas');
  if(!btn || !caja) return;
  const l = alVivas(skcAliados.lista);
  btn.hidden = !l.length;
  btn.querySelector('.al-cuantas').textContent = l.length;
  if(!l.length){ caja.hidden = true; return; }
  caja.querySelector('.al-lista-c').innerHTML = l.sort((a, b) => (b.destacada ? 1 : 0) - (a.destacada ? 1 : 0)).map(alTarjeta).join('');
  if(!caja.hidden) alEncender3D();
}
function alAbrir(si, bajar){
  const btn = document.getElementById('alCampanasBtn'), caja = document.getElementById('alCampanas');
  if(!btn || !caja || btn.hidden) return;
  caja.hidden = !si;
  btn.setAttribute('aria-expanded', si ? 'true' : 'false');
  if(!si) return;
  alPrendeReloj(); alEncender3D();
  if(bajar) requestAnimationFrame(() => caja.scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth', block: 'start' }));
}
// sin 3D (equipo lento, sin conexion) cada escena se queda con su foto quieta: la pagina funciona igual
function alEncender3D(){
  loadScriptOnce('/assets/js/aliados3d.js?v=1fa791b1').then(() => { // ?v= lo pone build_pages.py
    document.querySelectorAll('.tool-section[data-category="partners"] .al-escena').forEach(e => { if(e.offsetParent) window.SKCAliados3D.monta(e, e.parentElement); });
  }).catch(() => {});
}
// la llama showCategoryDetail('partners') (01-core-01-base.js) cada vez que se muestra la pagina
function skcShowAliados(){
  const btn = document.getElementById('alCampanasBtn');
  if(!btn) return;
  requestAnimationFrame(alEncender3D);
  if(!btn.dataset.lista){
    btn.dataset.lista = '1';
    btn.addEventListener('click', () => { const abre = btn.getAttribute('aria-expanded') !== 'true'; alAbrir(abre, abre); });
    document.getElementById('alCampanasCerrar').addEventListener('click', () => { alAbrir(false); btn.focus(); btn.scrollIntoView({ block: 'center' }); });
  }
  if(skcAliados.lista){ alPintaCampanas(); if(btn.getAttribute('aria-expanded') === 'true') alPrendeReloj(); return; }
  skcFetch('/assets/aliados/campanas.json').then(r => { if(!r.ok) throw new Error('campanas ' + r.status); return r.json(); })
    .then(l => { skcAliados.lista = l; alPintaCampanas(); if(SKC_ALIADOS_HASH === 'campanas') alAbrir(true, true); })
    .catch(() => { btn.hidden = true; }); // sin la lista no se muestra el boton; el registro sigue ahi
}
