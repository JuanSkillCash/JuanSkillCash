/* Laboratorio Submarino - PAGINA (21-dic-2026). Solo MUESTRA el resultado que calcula el servidor de SkillCash con la sesion
   de quien tiene acceso. Candado igual que La Guarida (WIP_UNLOCKED_USER_IDS). */
(function(){
'use strict';
const $ = s => document.querySelector(s);
const UNLOCKED = [
  'e4309251-6078-4233-aab3-6ab8d6c624e1', // Juan (dueño)
  '7fc2bf39-44e5-4055-aacb-e9f88bff6adc', // Jeison Velandia - probador
];
const SB_URL = 'https://nbvgyouzjscwtfukzxok.supabase.co', SB_ANON = 'sb_publishable_uxAz2gqnTnMQup_lonppvw_0_EdXlRz', SB_LS = 'sb-nbvgyouzjscwtfukzxok-auth-token';
function sessionUserId(){ try { const j = JSON.parse(localStorage.getItem(SB_LS) || 'null'); return j && j.user && j.user.id || null; } catch(e){ return null; } }
if(!UNLOCKED.includes(sessionUserId())){ $('#lbLock').hidden = false; $('#lbApp').classList.add('bc-locked'); return; }

const SRV = 'https://skillcash-marea.juanchodigital86.workers.dev', STORE = 'skc-laboratorio-v1';
const MAPAS = { carnada: { n: 11, nombre: 'Zonas de Carnada' }, marea: { n: 12, nombre: 'Marea de Liquidaciones' }, corrientes: { n: 13, nombre: 'Corrientes Cruzadas' } };
const ORDEN = ['carnada', 'marea', 'corrientes'];
// 4.º mapa: entró con la prueba ya empezada; se compara aparte y no cambia el resultado de los 3
const ORDEN4 = [...ORDEN, 'ecosonda']; MAPAS.ecosonda = { n: 14, nombre: 'Ecosonda de Liquidez' };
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

async function sbToken(){
  let j = null; try { j = JSON.parse(localStorage.getItem(SB_LS) || 'null'); } catch(e){}
  if(!j || !j.access_token) return null;
  if(!j.expires_at || j.expires_at * 1000 - Date.now() > 60e3) return j.access_token;
  if(!j.refresh_token) return null;
  try {
    const r = await fetch(SB_URL + '/auth/v1/token?grant_type=refresh_token', { method: 'POST', headers: { apikey: SB_ANON, 'Content-Type': 'application/json' }, body: JSON.stringify({ refresh_token: j.refresh_token }) });
    if(!r.ok) return null;
    const n = await r.json(); if(!n || !n.access_token) return null;
    try { localStorage.setItem(SB_LS, JSON.stringify(Object.assign({}, j, n))); } catch(e){}
    return n.access_token;
  } catch(e){ return null; }
}
function estado(k, html){ const e = $('#lbEstado'); e.dataset.k = k; e.innerHTML = '<span>' + html + '</span>'; }

async function carga(){
  estado('cargando', 'Consultando el laboratorio…');
  const tok = await sbToken();
  if(!tok){ estado('error', 'Tu sesión venció. Vuelve a entrar a SkillCash e intenta de nuevo.'); return; }
  const ac = new AbortController(), t = setTimeout(() => ac.abort(), 30000);
  try {
    const r = await fetch(SRV + '/lab', { signal: ac.signal, cache: 'no-store', headers: { Authorization: 'Bearer ' + tok } });
    const j = await r.json().catch(() => ({}));
    if(!r.ok || !j.ok){ estado('error', j.error === 'sin-acceso' ? 'Tu cuenta todavía no tiene acceso a esta herramienta.' : j.error === 'sin-sesion' ? 'Tu sesión venció. Vuelve a entrar a SkillCash e intenta de nuevo.' : 'No se pudo consultar el laboratorio. Intenta de nuevo en un momento.'); return; }
    data = j; pinta();
  } catch(e){ estado('error', 'No se pudo consultar el laboratorio. Intenta de nuevo en un momento.'); }
  finally { clearTimeout(t); }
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
  const total = Math.max(1, Math.round((d.fin - Math.floor(d.inicio / 864e5) * 864e5) / 864e5));
  estado('ok', `Prueba del <strong>${ini}</strong> al <strong>${fFecha(d.fin - 864e5)}</strong> · <strong>${d.nDias}</strong> de ${total} días calificados · <strong>${nf0.format(d.nLiq)}</strong> liquidaciones reales registradas · actualizado ${hhmm(new Date(d.at))}`);
  // tarjetas
  const vals = ORDEN.map(m => [m, de(m)]), conV = vals.filter(([, v]) => v && v.ventaja != null).sort((a, b) => b[1].ventaja - a[1].ventaja);
  const lider = conV.length && d.nDias > 0 ? conV[0][0] : null;
  $('#lbCards').innerHTML = vals.map(([m, v]) => {
    const M = MAPAS[m], dt = v && (v.diasTot || v.dias) || 0, ok = v && v.ventaja != null;
    const tag = !ok ? '<span class="lb-tag lb-gris">Sin datos aún</span>' : m === lider ? `<span class="lb-tag">${d.terminado ? '🏆 Ganador' : 'Va ganando'}</span>` : '';
    const pT = ok && v.tasa != null ? Math.min(100, v.tasa * 100) : 0, pA = ok && v.tasaAzar != null ? Math.min(100, v.tasaAzar * 100) : 0;
    return `<div class="lb-card${m === lider ? ' lb-lider' : ''}">${tag}
      <div class="lb-num">Herramienta ${M.n}</div><h3>${M.nombre}</h3>
      <div class="lb-big">${fX(ok ? v.ventaja : null)}<small>vs. el azar</small></div>
      <div class="lb-barra" title="Verde: dinero liquidado que cayó en sus zonas fuertes. Rojo: lo que daría el azar."><i style="width:${pT}%"></i><b style="left:${pA}%"></b></div>
      <div class="lb-lin">Atrapó el <b>${fPct(ok ? v.tasa : null)}</b> del dinero liquidado (el azar: ${fPct(ok ? v.tasaAzar : null)}).</div>
      <div class="lb-lin">Mejor de los tres en <b>${ok ? v.diasGanados : 0}</b> de ${dt} ${tf === 'todo' ? 'días-temporalidad' : 'días'}.</div>
    </div>`; }).join('');
  // veredicto en palabras
  const V = $('#lbVeredicto');
  if(!d.nDias){ V.hidden = false; V.innerHTML = 'El laboratorio ya está guardando las liquidaciones y las fotos de los mapas. <b>La primera calificación sale mañana</b>, cuando se completen los datos de hoy. El resultado final, el <b>1 de enero</b>.'; }
  else if(lider){ const v1 = conV[0][1], v2 = conV[1] && conV[1][1];
    const frase = v1.ventaja <= 1.05 ? 'pero ninguno supera claramente al azar todavía' : v2 && v1.ventaja - v2.ventaja < 0.05 ? `muy parejo con ${MAPAS[conV[1][0]].nombre}` : 'con ventaja clara';
    V.hidden = false; V.innerHTML = d.terminado
      ? `<b>Resultado final:</b> el mapa más acertado con la liquidez real fue <b>${MAPAS[lider].nombre}</b> (${fX(v1.ventaja)} mejor que el azar), ${frase}.`
      : `Por ahora va adelante <b>${MAPAS[lider].nombre}</b> (${fX(v1.ventaja)} mejor que el azar), ${frase}. Con pocos días el orden todavía puede cambiar: el resultado final sale el <b>1 de enero</b>.`; }
  else V.hidden = true;
  pintaCuatro();
  // tabla por día
  const tfs = tf === 'todo' ? ['15m', '1h'] : [tf], filas = {};
  for (const t of tfs) for (const m of ORDEN) for (const x of (d.mapas[m] && d.mapas[m][t] && d.mapas[m][t].dias) || []) ((filas[x.dia] ||= {})[m] ||= []).push(x);
  const dias = Object.keys(filas).sort().reverse();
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
  $('#lbCuatroTxt').innerHTML = !C.nDias ? `La <b>Ecosonda de Liquidez</b> (herramienta 14) entró con la prueba ya empezada. Para que sea justo, los cuatro se comparan solo con los días completos que tienen los cuatro. <b>El primer resultado sale cuando termine su primer día completo</b> y lleguen los datos de ese día.`
    : `Con los mismos días para los cuatro, ${data.terminado ? 'ganó' : 'va adelante'} <b>${MAPAS[lider] ? MAPAS[lider].nombre : '–'}</b>${lider ? ` (${fX(con[0][1].ventaja)} mejor que el azar)` : ''}. Esto no cambia el resultado de los 3 mapas de arriba.`;
  $('#lbCuatroTabla').innerHTML = `<thead><tr><th>Mapa</th><th>Contra el azar</th><th>Atrapó</th><th>El azar</th><th>Mejor de los cuatro</th></tr></thead><tbody>` + lista.map(([m, v]) => { const okv = v && v.ventaja != null, dt = v && (v.diasTot || v.dias) || 0;
    return `<tr><td>${MAPAS[m].n} · ${MAPAS[m].nombre}</td><td class="${m === lider ? 'lb-mejor' : ''}">${fX(okv ? v.ventaja : null)}</td><td>${fPct(okv ? v.tasa : null)}</td><td>${fPct(okv ? v.tasaAzar : null)}</td><td>${okv ? `${v.diasGanados} de ${dt}` : '–'}</td></tr>`; }).join('') + '</tbody>';
  const ds = Object.keys(porDia).sort(); $('#lbCuatroDias').innerHTML = ds.length ? '<b>La Ecosonda día por día:</b> ' + ds.map(d => `${fDia(d)} ${fX(porDia[d].reduce((a, b) => a + b, 0) / porDia[d].length)}`).join(' · ') : '';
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
