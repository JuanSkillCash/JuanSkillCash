/* REGLA DE ACCESO DE LA GUARIDA (30-dic-2026, pedido de Juan). Un solo lugar para saber qué herramienta abre cada tiburón y qué días está abierta para
   todos. La cargan TODAS las páginas del sitio y las hechas a mano de La Guarida, antes que sus propios archivos.
     - Hasta el 4 de enero de 2027, 12 de la noche hora de Colombia: todo lo de afuera abierto, solo hace falta una cuenta (gratis).
     - Después: cada una se abre con su tiburón, y los días 1, 2 y 3 de CADA mes se abren solas las del Tigre y el Martillo.
     - Lo que no está en TABLA es del Laboratorio: solo entra Juan.
   Aquí solo se DIBUJA el candado: quien de verdad decide es cada servidor, con esta misma tabla. Si se cambia algo aquí hay que cambiarlo allá (repositorio
   privado) y volver a subirlos; una prueba compara las dos. */
(function(){
'use strict';
if(window.SKCAcceso) return;
const DUENO = 'e4309251-6078-4233-aab3-6ab8d6c624e1', PROBADORES = ['7fc2bf39-44e5-4055-aacb-e9f88bff6adc']; // el probador entra a todo lo de afuera, no al Laboratorio
// el número de cada tiburón es su lugar en esta lista; -1 = gratis
const RANGOS = [['cria', 'Tiburón Tigre', ''], ['explorador', 'Tiburón Martillo', '$10.000'], ['cazador', 'Tiburón Mako', '$50.000'], ['depredador', 'Tiburón Toro', '$150.000'],
  ['gran_blanco', 'Gran Tiburón Blanco', '$300.000'], ['ballena', 'Tiburón Ballena', '$400.000'], ['alfa', 'Megalodón', '$500.000']];
const TABLA = { // n = tiburón que la abre · libre = ni siquiera pide cuenta
  'livechart':     { n: -1, t: 'Gráfico Pro', u: '/herramientas/grafico-pro', libre: 1 },
  'mapa-calor':    { n: -1, t: 'Mapa de Calor', u: '/herramientas/mapa-de-calor', libre: 1 }, // Versión 1 (Corrientes Cruzadas) y Versión 2 (Ecosonda)
  'lectura':       { n: 0, t: 'Lectura del Mercado', u: '/herramientas/lectura-del-mercado' },
  'olfato':        { n: 0,  t: 'Olfato del Cazador', u: '/herramientas/olfato' },
  'panel-guarida': { n: 0,  t: 'Panel de La Guarida', u: '/herramientas/panel-guarida' },
  'rango':         { n: 1,  t: 'Rango Esperado', u: '/herramientas/rango-esperado' },
  'journal':       { n: 1,  t: 'Bitácora del Cazador', u: '/bitacora' },
  'trampas':       { n: 2,  t: 'Trampas del Océano', u: '/herramientas/trampas-del-oceano' },
  'barreras':      { n: 3,  t: 'Barreras de Coral', u: '/herramientas/barreras-de-coral' },
};
const TODO = 6, FIN_DE_ANO = Date.UTC(2027, 0, 5, 5), DIAS = 3, MES = 1, BOGOTA = 5 * 36e5; // Colombia no cambia de hora

/* ---- los días gratis ---- */
function gratis(t = Date.now()){ // { n: hasta qué tiburón está abierto para todos, hasta: cuándo se cierra } o null
  if(t < FIN_DE_ANO) return { n: TODO, hasta: FIN_DE_ANO };
  const d = new Date(t - BOGOTA); if(d.getUTCDate() > DIAS) return null;
  return { n: MES, hasta: Date.UTC(d.getUTCFullYear(), d.getUTCMonth(), DIAS + 1) + BOGOTA };
}
const proxima = (t = Date.now()) => { const d = new Date(t - BOGOTA); return Date.UTC(d.getUTCFullYear(), d.getUTCMonth() + 1, 1) + BOGOTA; }; // el próximo día 1
const MESES = ['enero', 'febrero', 'marzo', 'abril', 'mayo', 'junio', 'julio', 'agosto', 'septiembre', 'octubre', 'noviembre', 'diciembre'];
const dia = t => { const d = new Date(t - BOGOTA); return d.getUTCDate() + ' de ' + MESES[d.getUTCMonth()]; }, ultimo = g => dia(g.hasta - 1); // el último día completo

/* ---- quién es y qué tiburón tiene ---- */
const LS = 'sb-nbvgyouzjscwtfukzxok-auth-token', SB = 'https://nbvgyouzjscwtfukzxok.supabase.co', ANON = 'sb_publishable_uxAz2gqnTnMQup_lonppvw_0_EdXlRz', MEM = 'skc-acceso';
function usuario(){ try { const j = JSON.parse(localStorage.getItem(LS) || 'null'); return j && j.user && j.user.id || null; } catch(e){ return null; } }
const esDueno = (id = usuario()) => id === DUENO, esProbador = (id = usuario()) => id === DUENO || PROBADORES.includes(id);
// el tiburón de este mes según la fila que escribe el robot; la del mes pasado sirve mientras el robot recalcula (vale lo que se ganó allá); una más vieja, no
function nivelDeFila(f, t = Date.now()){
  if(!f || !f.month) return -1;
  const d = new Date(t), mes = k => new Date(Date.UTC(d.getUTCFullYear(), d.getUTCMonth() + k, 1)).toISOString().slice(0, 7), lugar = id => RANGOS.findIndex(r => r[0] === id);
  return f.month === mes(0) ? lugar(f.current_rank) : f.month === mes(-1) ? lugar(f.live_rank || f.current_rank) : -1;
}
function memoria(id){ try { const m = JSON.parse(localStorage.getItem(MEM) || 'null'); return m && m.id === id && m.mes === new Date().toISOString().slice(0, 7) ? m.n : null; } catch(e){ return null; } }
function recuerda(id, n){ try { localStorage.setItem(MEM, JSON.stringify({ id, n, mes: new Date().toISOString().slice(0, 7) })); } catch(e){} }
async function token(){
  if(window.SKCRapido) return window.SKCRapido.sesion();
  if(typeof sbClient === 'undefined') return null;
  const { data } = await sbClient.auth.getSession(); return data && data.session ? data.session.access_token : null;
}
let pidiendo = null;
/* pregunta el tiburón de quien está mirando. undefined = no se pudo saber */
function leeNivel(){
  return pidiendo = pidiendo || (async () => {
    const id = usuario(); if(!id) return -1; if(esProbador(id)) return TODO;
    const tok = await token(); if(!tok) return undefined;
    const ac = new AbortController(), t = setTimeout(() => ac.abort(), 8000);
    try {
      const r = await fetch(SB + '/rest/v1/user_exchange_volume?select=month,current_rank,live_rank&exchange=eq.bitunix&user_id=eq.' + id + '&limit=1', { signal: ac.signal, cache: 'no-store', headers: { apikey: ANON, Authorization: 'Bearer ' + tok } });
      if(!r.ok) return undefined;
      const n = nivelDeFila((await r.json())[0]); recuerda(id, n); return n;
    } finally { clearTimeout(t); }
  })().catch(() => undefined).finally(() => { pidiendo = null; });
}

/* ---- la regla ---- */
/* ¿se puede abrir `h` con ese tiburón? -> { ok, por: 'sesion' | 'rango' | 'laboratorio', gratis: { hasta } si está abierta solo por los días gratis } */
function puede(h, n, id = usuario(), t = Date.now()){
  const x = Object.prototype.hasOwnProperty.call(TABLA, h) ? TABLA[h] : null;
  if(!x) return esDueno(id) ? { ok: true } : { ok: false, por: 'laboratorio' };
  if(x.libre) return { ok: true };
  if(!id) return { ok: false, por: 'sesion' };
  if(x.n < 0 || esProbador(id) || n != null && n >= x.n) return { ok: true };
  const g = gratis(t); return g && g.n >= x.n ? { ok: true, gratis: g } : { ok: false, por: 'rango' };
}
/* con lo que ya se sabe contesta de una; si haría falta cerrar, primero pregunta el tiburón. Si no se puede saber, deja pasar: el servidor decide */
async function revisa(h){
  const id = usuario(), r = puede(h, memoria(id), id); if(r.ok || r.por !== 'rango') return r;
  const n = await leeNivel(); return n === undefined ? { ok: true, duda: 1 } : puede(h, n, id);
}

/* ---- textos ---- */
const monto = n => n < 0 ? 'Gratis' : RANGOS[n][2] || '1ª operación';
const como = n => n > 0 ? 'con ' + RANGOS[n][2] + ' operados en el mes' : 'con tu primera operación del mes';
function motivo(h, por){ // [título, explicación]
  const x = TABLA[h];
  if(por === 'laboratorio' || !x) return ['Esta herramienta está en pruebas', 'Todavía no está abierta al público.'];
  if(por === 'sesion') return ['Entra con tu cuenta para usar ' + x.t, 'Crear la cuenta es gratis y toma menos de un minuto.'];
  const mio = memoria(usuario());
  return [x.t + ' se abre con el ' + RANGOS[x.n][1], 'Es decir, ' + como(x.n) + ' en Bitunix con tu cuenta conectada.' + (mio !== null ? mio < 0 ? ' Ahora mismo no tienes tiburón.' : ' Tú vas en ' + RANGOS[mio][1] + '.' : '') +
    (x.n <= MES ? ' También se abre para todos los primeros ' + DIAS + ' días de cada mes: la próxima vez, el ' + dia(proxima()) + '.' : '')];
}
const corto = (h, por) => { const m = motivo(h, por); return '🔒 ' + (por === 'rango' ? m[0] + ': ' + como(TABLA[h].n) + '.' : m[0] + '.'); };

/* ---- la puerta de las páginas hechas a mano ---- */
let cerrada = false;
function cierra(h, por){ // pinta el aviso que ya trae la página (.bc-lock u .of-lock)
  const L = document.querySelector('.bc-lock, .of-lock'); if(!L) return false;
  por = por || (!TABLA[h] ? 'laboratorio' : usuario() ? 'rango' : 'sesion'); cerrada = true;
  const m = motivo(h, por), clase = (L.querySelector('a') || {}).className || '', a = (href, txt, c) => { const e = document.createElement('a'); e.href = href; e.textContent = txt; e.className = c; if(window.top !== window) e.target = '_top'; return e; };
  L.querySelector('h2').textContent = m[0]; L.querySelector('p').textContent = m[1]; L.querySelectorAll('a').forEach(e => e.remove());
  const fila = document.createElement('div'); fila.style.cssText = 'display:flex;flex-wrap:wrap;gap:10px;justify-content:center'; L.querySelector('h2').parentNode.appendChild(fila);
  if(por === 'sesion') fila.append(a('/login/?next=' + encodeURIComponent(TABLA[h].u), 'Entrar o crear mi cuenta', clase));
  if(por === 'rango') fila.append(a('/herramientas/progreso', 'Ver mi tiburón', clase));
  fila.append(a('/herramientas/rangos', por === 'laboratorio' ? 'Ir a La Guarida' : 'Volver a La Guarida', por === 'laboratorio' ? clase : clase.replace(/\b(bc|of)-primary\b/, m => m === 'of-primary' ? 'of-primary' : '').trim()));
  L.hidden = false; document.body.classList.add('bc-locked', 'of-locked');
  if(window.SKCRapido) window.SKCRapido.listo();
  return false;
}
/* true = puede entrar ya; una promesa = hay que preguntar su tiburón. Si no puede, deja puesto el aviso */
function entra(h){
  const id = usuario(), r = puede(h, memoria(id), id);
  if(!r.ok && r.por !== 'rango') return cierra(h, r.por);
  if(r.gratis && r.gratis.hasta - Date.now() < 2e9) setTimeout(() => leeNivel().then(n => { if(n !== undefined && !puede(h, n).ok) cierra(h, 'rango'); }), r.gratis.hasta - Date.now() + 1500); // se acabaron los días gratis con la página abierta
  return r.ok || leeNivel().then(n => n === undefined || puede(h, n, id).ok || cierra(h, 'rango'));
}
window.SKCAcceso = { DUENO, PROBADORES, RANGOS, TABLA, FIN_DE_ANO, TODO, MES, DIAS, gratis, proxima, dia, ultimo, usuario, esDueno, esProbador, nivelDeFila, memoria, recuerda, leeNivel, puede, revisa, monto, como, motivo, corto, entra, cierra, get cerrada(){ return cerrada; } };
})();
