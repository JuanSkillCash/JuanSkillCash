/* Laboratorio Submarino - PAGINA (21-dic-2026). Solo MUESTRA el resultado que calcula el servidor de SkillCash con la sesion
   de quien tiene acceso. Candado igual que La Guarida (WIP_UNLOCKED_USER_IDS). */
(function(){
'use strict';
const $ = s => document.querySelector(s);
const UNLOCKED = [
  'e4309251-6078-4233-aab3-6ab8d6c624e1', // Juan (dueño)
  '7fc2bf39-44e5-4055-aacb-e9f88bff6adc', // Jeison Velandia - probador
];
const SB_LS = 'sb-nbvgyouzjscwtfukzxok-auth-token';
function sessionUserId(){ try { const j = JSON.parse(localStorage.getItem(SB_LS) || 'null'); return j && j.user && j.user.id || null; } catch(e){ return null; } }
if(!UNLOCKED.includes(sessionUserId())){ $('#lbLock').hidden = false; $('#lbApp').classList.add('bc-locked'); return; }

const SRV = 'https://skillcash-marea.juanchodigital86.workers.dev', STORE = 'skc-laboratorio-v1';
const MAPAS = { carnada: { n: 1, nombre: 'Zonas de Carnada' }, marea: { n: 2, nombre: 'Marea de Liquidaciones' }, corrientes: { n: 3, nombre: 'Corrientes Cruzadas' } };
const ORDEN = ['carnada', 'marea', 'corrientes'];
// 4.º mapa: entró con la prueba ya empezada; se compara aparte y no cambia el resultado de los 3
const ORDEN4 = [...ORDEN, 'ecosonda']; MAPAS.ecosonda = { n: 4, nombre: 'Ecosonda de Liquidez' };
let tf = '15m'; try { tf = JSON.parse(localStorage.getItem(STORE) || '{}').tf || '15m'; } catch(e){}
let data = null;

const nf0 = new Intl.NumberFormat('es-CO', { maximumFractionDigits: 0 }), nf2 = new Intl.NumberFormat('es-CO', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
const fX = v => v == null || !isFinite(v) ? '–' : nf2.format(v) + 'x';
const fPct = v => v == null || !isFinite(v) ? '–' : nf0.format(v * 100) + ' %';
const fUsd = v => !(v > 0) ? '0' : v >= 1e6 ? nf2.format(v / 1e6) + ' M' : nf0.format(v);
const pad = n => String(n).padStart(2, '0');
const hhmm = d => { const h = d.getHours(), h12 = h % 12 || 12; return h12 + ':' + pad(d.getMinutes()) + (h < 12 ? ' a. m.' : ' p. m.'); };
const fDia = s => new Date(s + 'T12:00:00Z').toLocaleDateString('es-CO', { weekday: 'short', day: 'numeric', month: 'short' });
const fFecha = t => new Date(t).toLocaleDateString('es-CO', { day: 'numeric', month: 'short' });

const sbToken = () => window.SKCRapido.sesion(); // el token (si venció, lo renueva una sola ventana): assets/js/rapido.js
function estado(k, html){ const e = $('#lbEstado'); e.dataset.k = k; e.innerHTML = '<span>' + html + '</span>'; }

async function carga(){
  estado('cargando', 'Consultando el laboratorio…');
  const pide = sbToken();
  if(!data){ const u = await window.SKCRapido.ultimo('laboratorio', 'lab', 12 * 36e5); // lo último que se vio, mientras llega lo nuevo
    if(u && !data){ try { data = u.v; pinta(); estado('cargando', 'Resultado de las ' + hhmm(new Date(u.at)) + '. Actualizando…'); window.SKCRapido.listo(); } catch(e){ data = null; } } }
  const tok = await pide;
  if(!tok){ estado('error', 'Tu sesión venció. Vuelve a entrar a SkillCash e intenta de nuevo.'); return; }
  const ac = new AbortController(), t = setTimeout(() => ac.abort(), 30000);
  try {
    const r = await fetch(SRV + '/lab', { signal: ac.signal, cache: 'no-store', headers: { Authorization: 'Bearer ' + tok } });
    const j = await r.json().catch(() => ({}));
    if(!r.ok || !j.ok){ if(j.error === 'sin-acceso') window.SKCRapido.olvida('laboratorio'); estado('error', j.error === 'sin-acceso' ? 'Tu cuenta todavía no tiene acceso a esta herramienta.' : j.error === 'sin-sesion' ? 'Tu sesión venció. Vuelve a entrar a SkillCash e intenta de nuevo.' : 'No se pudo consultar el laboratorio. Intenta de nuevo en un momento.'); return; }
    data = j; pinta(); window.SKCRapido.recuerda('laboratorio', 'lab', j);
  } catch(e){ estado('error', 'No se pudo consultar el laboratorio. Intenta de nuevo en un momento.'); }
  finally { clearTimeout(t); window.SKCRapido.listo(); }
}

// valores de un mapa en la temporalidad elegida (o el promedio de las dos)
function de(m, J = data.justa || {}){
  if(tf !== 'todo') return J[tf] && J[tf][m];
  const a = J['15m'] && J['15m'][m], b = J['1h'] && J['1h'][m]; if(!a || !b) return a || b;
  const vs = [a.ventaja, b.ventaja].filter(v => v != null), ts = [a.tasa, b.tasa].filter(v => v != null), zs = [a.tasaAzar, b.tasaAzar].filter(v => v != null);
  const avg = x => x.length ? x.reduce((p, q) => p + q, 0) / x.length : null;
  return { dias: Math.max(a.dias, b.dias), n: a.n, usd: a.usd, ventaja: avg(vs), tasa: avg(ts), tasaAzar: avg(zs), diasGanados: a.diasGanados + b.diasGanados, diasTot: a.dias + b.dias };
}
function pinta(){
  const d = data, ini = fFecha(d.inicio || Date.parse('2026-12-21T12:00Z'));
  estado('ok', `<strong>Investigación activa</strong> desde el <strong>${ini}</strong>, sin fecha de fin · <strong>${nf0.format(d.nDias)}</strong> ${d.nDias === 1 ? 'día calificado' : 'días calificados'} · <strong>${nf0.format(d.nLiq)}</strong> liquidaciones reales registradas · actualizado ${hhmm(new Date(d.at))}`);
  // tarjetas
  const vals = ORDEN.map(m => [m, de(m)]), conV = vals.filter(([, v]) => v && v.ventaja != null).sort((a, b) => b[1].ventaja - a[1].ventaja);
  const lider = conV.length && d.nDias > 0 ? conV[0][0] : null;
  $('#lbCards').innerHTML = vals.map(([m, v]) => {
    const M = MAPAS[m], dt = v && (v.diasTot || v.dias) || 0, ok = v && v.ventaja != null;
    const tag = !ok ? '<span class="lb-tag lb-gris">Sin datos aún</span>' : m === lider ? '<span class="lb-tag">Va ganando</span>' : '';
    const pT = ok && v.tasa != null ? Math.min(100, v.tasa * 100) : 0, pA = ok && v.tasaAzar != null ? Math.min(100, v.tasaAzar * 100) : 0;
    return `<div class="lb-card${m === lider ? ' lb-lider' : ''}">${tag}
      <div class="lb-num">Mapa ${M.n}</div><h3>${M.nombre}</h3>
      <div class="lb-big">${fX(ok ? v.ventaja : null)}<small>vs. el azar</small></div>
      <div class="lb-barra" title="Verde: dinero liquidado que cayó en sus zonas fuertes. Rojo: lo que daría el azar."><i style="width:${pT}%"></i><b style="left:${pA}%"></b></div>
      <div class="lb-lin">Atrapó el <b>${fPct(ok ? v.tasa : null)}</b> del dinero liquidado (el azar: ${fPct(ok ? v.tasaAzar : null)}).</div>
      <div class="lb-lin">Mejor de los tres en <b>${ok ? v.diasGanados : 0}</b> de ${dt} ${tf === 'todo' ? 'días-temporalidad' : 'días'}.</div>
    </div>`; }).join('');
  // veredicto en palabras
  const V = $('#lbVeredicto');
  if(!d.nDias){ V.hidden = false; V.innerHTML = 'El laboratorio ya está guardando las liquidaciones y las fotos de los mapas. <b>La primera calificación sale mañana</b>, cuando se completen los datos de hoy.'; }
  else if(lider){ const v1 = conV[0][1], v2 = conV[1] && conV[1][1];
    const frase = v1.ventaja <= 1.05 ? 'pero ninguno supera claramente al azar todavía' : v2 && v1.ventaja - v2.ventaja < 0.05 ? `muy parejo con ${MAPAS[conV[1][0]].nombre}` : 'con ventaja clara';
    // la primera prueba (21 al 31-dic-2026) queda con su resultado fijo; la investigación sigue sumando días
    const p = d.primera, g = p && p.orden && p.orden[0];
    V.hidden = false; V.innerHTML = `Por ahora va adelante <b>${MAPAS[lider].nombre}</b> (${fX(v1.ventaja)} mejor que el azar), ${frase}.${d.nDias < 30 ? ' Con pocos días el orden todavía puede cambiar.' : ''} La investigación no se detiene: cada día suma.` +
      (g ? `<br><b>Primera prueba</b> (21 al 31 de diciembre de 2026): ganó <b>${MAPAS[g].nombre}</b> (${fX(p.puntaje[g])} mejor que el azar en ${p.nDias} días).`
        : Date.now() < Date.parse('2027-01-03T00:00Z') ? '<br>El resultado de la <b>primera prueba</b> (21 al 31 de diciembre) sale el <b>1 de enero</b> y después sigue corriendo.' : ''); }
  else V.hidden = true;
  pintaCuatro();
  // tabla por día
  const tfs = tf === 'todo' ? ['15m', '1h'] : [tf], filas = {};
  for (const t of tfs) for (const m of ORDEN) for (const x of (d.mapas[m] && d.mapas[m][t] && d.mapas[m][t].dias) || []) ((filas[x.dia] ||= {})[m] ||= []).push(x);
  const todos = Object.keys(filas).sort().reverse(), dias = todos.slice(0, 30);
  $('#lbDiasNota').textContent = (todos.length > 30 ? 'Últimos 30 días · ' : '') + 'Veces mejor que el azar (el mejor de cada día en verde)';
  const val = arr => { if(!arr) return null; const v = arr.map(x => x.ventaja).filter(x => x != null); return v.length ? v.reduce((a, b) => a + b, 0) / v.length : null; };
  $('#lbTabla').innerHTML = `<thead><tr><th>Día</th>${ORDEN.map(m => `<th>${MAPAS[m].nombre}</th>`).join('')}<th>Liquidaciones</th></tr></thead><tbody>` +
    (dias.length ? dias.map(dia => { const vs = ORDEN.map(m => val(filas[dia][m])), mx = Math.max(...vs.filter(v => v != null)), n = Math.max(...ORDEN.map(m => (filas[dia][m] || []).reduce((a, x) => Math.max(a, x.n), 0)));
      return `<tr><td>${fDia(dia)}</td>${vs.map((v, i) => `<td class="${v != null && v === mx && vs.filter(x => x != null).length > 1 ? 'lb-mejor' : ''}">${v != null ? fX(v) : filas[dia][ORDEN[i]] ? '<span class="bc-dim" title="Ese día no marcó zonas fuertes donde hubo liquidaciones">–</span>' : '<span class="bc-dim">pendiente</span>'}</td>`).join('')}<td>${nf0.format(n)}</td></tr>`; }).join('')
      : `<tr><td colspan="5" class="bc-dim">Todavía no hay días calificados.</td></tr>`) + '</tbody>';
}

// los 4 mapas, solo con los días que tienen los cuatro
function pintaCuatro(){
  const C = data.con4, sec = $('#lbCuatro'); sec.hidden = !C; if(!C) return;
  const vs = ORDEN4.map(m => [m, de(m, C.justa || {})]), con = vs.filter(([, v]) => v && v.ventaja != null).sort((a, b) => b[1].ventaja - a[1].ventaja), lider = C.nDias > 0 && con.length ? con[0][0] : null;
  const lista = [...con, ...vs.filter(x => !con.includes(x))], tfs = tf === 'todo' ? ['15m', '1h'] : [tf], porDia = {};
  for(const t of tfs) for(const x of (data.mapas.ecosonda && data.mapas.ecosonda[t] && data.mapas.ecosonda[t].dias) || []) if(x.ventaja != null && (!C.desde || x.dia >= C.desde)) (porDia[x.dia] ||= []).push(x.ventaja);
  $('#lbCuatroNota').textContent = C.desde ? `Desde el ${fDia(C.desde)} · ${C.nDias} ${C.nDias === 1 ? 'día calificado' : 'días calificados'}` : 'Todavía sin fecha de inicio';
  $('#lbCuatroTxt').innerHTML = !C.nDias ? `La <b>Ecosonda de Liquidez</b> (mapa 4) entró con la prueba ya empezada. Para que sea justo, los cuatro se comparan solo con los días completos que tienen los cuatro. <b>El primer resultado sale cuando termine su primer día completo</b> y lleguen los datos de ese día.`
    : `Con los mismos días para los cuatro, va adelante <b>${MAPAS[lider] ? MAPAS[lider].nombre : '–'}</b>${lider ? ` (${fX(con[0][1].ventaja)} mejor que el azar)` : ''}. Esto no cambia el resultado de los 3 mapas de arriba.`;
  $('#lbCuatroTabla').innerHTML = `<thead><tr><th>Mapa</th><th>Contra el azar</th><th>Atrapó</th><th>El azar</th><th>Mejor de los cuatro</th></tr></thead><tbody>` + lista.map(([m, v]) => { const okv = v && v.ventaja != null, dt = v && (v.diasTot || v.dias) || 0;
    return `<tr><td>${MAPAS[m].n} · ${MAPAS[m].nombre}</td><td class="${m === lider ? 'lb-mejor' : ''}">${fX(okv ? v.ventaja : null)}</td><td>${fPct(okv ? v.tasa : null)}</td><td>${fPct(okv ? v.tasaAzar : null)}</td><td>${okv ? `${v.diasGanados} de ${dt}` : '–'}</td></tr>`; }).join('') + '</tbody>';
  const ds = Object.keys(porDia).sort().slice(-14); $('#lbCuatroDias').innerHTML = ds.length ? '<b>La Ecosonda día por día:</b> ' + ds.map(d => `${fDia(d)} ${fX(porDia[d].reduce((a, b) => a + b, 0) / porDia[d].length)}`).join(' · ') : '';
}

for (const b of document.querySelectorAll('#lbTf [data-tf]')) {
  b.setAttribute('aria-checked', String(b.dataset.tf === tf));
  b.addEventListener('click', () => { tf = b.dataset.tf; try { localStorage.setItem(STORE, JSON.stringify({ tf })); } catch(e){}
    for (const x of document.querySelectorAll('#lbTf [data-tf]')) x.setAttribute('aria-checked', String(x === b)); if(data) pinta(); });
}
$('#lbRecargar').addEventListener('click', carga);
$('#lbAyBtn').addEventListener('click', () => { const a = $('#lbAyuda'), o = a.hidden; a.hidden = !o; $('#lbAyBtn').setAttribute('aria-expanded', String(o)); });
carga();
setInterval(() => { if(!document.hidden) carga(); }, 10 * 60e3);
})();
