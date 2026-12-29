/* Grafico Pro - lo que va en la cuenta (dic-2026, pedido de Juan): dibujos, alertas y espacios de trabajo iguales en todos los aparatos, y las alertas
   que la persona marque le llegan por Telegram aunque la pagina este cerrada. Servidor: workers/grafico (ver su README).
   - Sin sesion no hace nada: todo sigue guardandose solo en el navegador, como siempre.
   - Lo que manda es el navegador; el servidor guarda la ultima version de cada "casilla" (los dibujos de un par, o las alertas) con un
     numero (rev). Si dos aparatos cambian lo mismo se juntan pieza por pieza: nunca se pierde un dibujo. Si uno lo borro y el otro lo
     movio, se queda el movido.
   - skc-gp-nube:<uid> recuerda como quedo cada casilla la ultima vez que se guardo (una huella por pieza): asi se sabe que cambio.
   - Si en este navegador entra OTRA persona, lo de la anterior no se mezcla: lo que ya esta a salvo en su cuenta se quita de aqui y lo
     que no alcanzo a guardarse queda aparte (skc-gp-aparte:<uid>) hasta que vuelva.
   window.GPNube = { listo, ahora, tg, permiso, prueba, disparo, sinPrecio, api, on } */
(function(){
const A = window.GPApp; if(!A || A.embed || window.GPVisita) return; // los paneles del multigrafico los guarda la pagina principal
const API = window.GP_GRAFICO_API || 'https://skillcash-grafico.juanchodigital86.workers.dev';
const DIB = /^skc-gp-dibujos((?:@p[2-9])?:.+)$/, PRE = 'skc-gp-dibujos', AKEY = 'skc-gp-alertas';
const WSK = ':ESPACIOS:mios', WKEY = 'skc-gp-espacios-v1', llave = k => k === WSK ? WKEY : PRE + k; // los espacios de trabajo usan una casilla mas, igual que los dibujos de un par
const lee = (k, d) => { try { const x = JSON.parse(localStorage.getItem(k)); return x == null ? d : x; } catch(e){ return d; } };
const pon = (k, v) => { try { localStorage.setItem(k, typeof v === 'string' ? v : JSON.stringify(v)); return true; } catch(e){ return false; } };
const huella = s => { let a = 0x811c9dc5, b = 5381; for(let i = 0; i < s.length; i++){ const c = s.charCodeAt(i); a = Math.imul(a ^ c, 16777619); b = Math.imul(b, 33) + c | 0; } return (a >>> 0).toString(36) + (b >>> 0).toString(36) + s.length.toString(36); };
const idDe = x => x && x.id != null && x.id !== '' ? String(x.id) : 'h' + huella(JSON.stringify(x));
const huellas = L => { const o = {}; L.forEach(x => { o[idDe(x)] = huella(JSON.stringify(x)); }); return o; };
/* junta lo de aqui y lo de la cuenta. base = huellas de la ultima vez que estaban iguales */
function junta(base, aqui, alla){
  base = base || {};
  const M = L => new Map(L.map(x => [idDe(x), x])), a = M(aqui), b = M(alla), h = x => huella(JSON.stringify(x)), sale = new Map();
  a.forEach((x, id) => { const y = b.get(id);
    if(y) sale.set(id, h(x) === h(y) ? x : h(x) === base[id] ? y : x);   // cambio alla -> lo de alla; si no, lo de aqui
    else if(base[id] === undefined || h(x) !== base[id]) sale.set(id, x); }); // nuevo aqui, o alla lo borraron pero aqui se cambio
  let antes = null; const orden = [...sale.keys()];
  b.forEach((y, id) => { if(!a.has(id) && (base[id] === undefined || h(y) !== base[id])){ sale.set(id, y); const i = antes == null ? -1 : orden.indexOf(antes); orden.splice(antes == null ? orden.length : i + 1, 0, id); } if(sale.has(id)) antes = id; });
  return orden.map(id => sale.get(id));
}
let uid = null, C = null, B = null, listo = false, corriendo = null, otra = false, reloj = 0, ultimoPide = 0, sinRed = 0;
let tg = { estado: 'espera', si: false, chat: false, nota: '' }, sinPrecio = [];
const oyen = []; const avisa = () => oyen.forEach(f => { try { f(); } catch(e){ console.warn(e); } });
const visto = {}, noCabe = new Set(); // visto: el texto exacto que ya se comparo (para no leer todo otra vez)
const guardaB = () => pon('skc-gp-nube:' + uid, B);

async function pide(ruta, cuerpo){
  const tok = await C.token(); if(!tok) throw Object.assign(new Error('sin sesión'), { status: 401 });
  const c = new AbortController(), t = setTimeout(() => c.abort(), 20000);
  try {
    const r = await fetch(API + ruta, { method: 'POST', signal: c.signal, headers: { 'Content-Type': 'application/json', Authorization: 'Bearer ' + tok }, body: JSON.stringify(cuerpo || {}) });
    const j = await r.json().catch(() => null);
    if(!r.ok && r.status !== 409) throw Object.assign(new Error(j && j.error || 'servidor ' + r.status), { status: r.status, j });
    return Object.assign({ status: r.status }, j);
  } finally { clearTimeout(t); }
}
const casillas = () => { const out = []; for(let i = 0; i < localStorage.length; i++){ const k = localStorage.key(i), m = DIB.exec(k || ''); if(m && m[1] !== WSK) out.push(m[1]); else if(k === WKEY) out.push(WSK); } return out; };
/* pone lo juntado en el navegador y en los graficos abiertos. false = no hubo espacio (entonces NO se toca la base: si no, pareceria que se borro) */
function aplicaDib(k, lista, cruda){ const s = JSON.stringify(lista); if(s === cruda) return true; if(!pon(llave(k), s)){ noCabe.add(k); return false; } if(k === WSK){ if(window.GPEspacios) window.GPEspacios.repinta(); } else if(A.recogeDibujos) A.recogeDibujos(PRE + k); return true; }
function aplicaAl(lista, cruda){ const s = JSON.stringify(lista); if(s === cruda) return true; if(!pon(AKEY, s)) return false; if(window.GPPanel) window.GPPanel.recargaAlertas(); return true; }

async function baja(){
  const revs = {}; Object.keys(B.dib).forEach(k => { revs[k] = B.dib[k].rev; });
  const r = await pide('/sync', { dib: revs, al: B.al.rev, desde: B.desde || 0 }); ultimoPide = Date.now();
  Object.keys(r.dibujos.cambios || {}).forEach(k => {
    if(!DIB.test(PRE + k) || noCabe.has(k)) return;
    const x = r.dibujos.cambios[k], cruda = localStorage.getItem(llave(k)), aqui = lee(llave(k), []); if(!Array.isArray(aqui) || !Array.isArray(x.lista)) return;
    const b = B.dib[k];
    if(aplicaDib(k, junta(b && b.h, aqui, x.lista), cruda)){ B.dib[k] = { rev: x.rev, o: huella(JSON.stringify(x.lista)), h: huellas(x.lista) }; delete visto[k]; }
  });
  const al = r.alertas || {};
  if(Array.isArray(al.lista)){ const cruda = localStorage.getItem(AKEY); if(aplicaAl(junta(B.al.h, lee(AKEY, []), al.lista), cruda)) B.al = { rev: al.rev, o: huella(JSON.stringify(al.lista)), h: huellas(al.lista) }; }
  if(al.tg) ponTg(al.tg); if(Array.isArray(al.sinPrecio)) sinPrecio = al.sinPrecio;
  const D = (al.disparos || []).slice().sort((a, b) => a.t - b.t);
  if(D.length && window.GPPanel){ const N = window.GPPanel.notifs(); // lo que aviso mientras la pagina estaba cerrada
    D.forEach(d => { if(d.t <= (B.desde || 0) || N.some(n => n.aid === d.id && Math.abs(n.t - d.t) < 12e4)) return;
      window.GPPanel.notify('alert', '🔔 ' + A.shortLabel(d.sym) + ': ' + (d.txt || 'se cumplió tu alerta'), 'Con la página cerrada · Precio: ' + A.fmtPx(d.precio, d.sym) + (d.de ? ' (' + d.de + ')' : '') + (d.tg ? ' · Enviada por Telegram.' : ''), { sym: d.sym, aid: d.id, price: d.precio, t: d.t }); });
    B.desde = D[D.length - 1].t; }
  guardaB();
  if(r.dibujos.mas) await baja();
}
async function sube(){
  const todas = new Set(casillas().concat(Object.keys(B.dib)));
  for(const k of todas){
    if(noCabe.has(k)) continue;
    const cruda = localStorage.getItem(llave(k)); if(cruda != null && visto[k] === cruda) continue;
    let lista = lee(llave(k), cruda == null || cruda === '' ? [] : null); if(!Array.isArray(lista)) continue; // danado: no se toca
    const b = B.dib[k] || { rev: 0, o: huella('[]'), h: {} };
    if(huella(JSON.stringify(lista)) === b.o){ if(cruda != null) visto[k] = cruda; continue; }
    let rev = b.rev;
    for(let i = 0; i < 4; i++){
      let r; try { r = await pide('/dibujos', { k, rev, lista }); }
      catch(e){ if(e.status === 413){ noCabe.add(k); A.toast(k === WSK ? '⚠ Tus espacios de trabajo ocupan demasiado: siguen en este navegador, pero no se guardan en tu cuenta. Borra alguno que no uses.' : '⚠ Los dibujos de ' + k.replace(/^.*?:[A-Z]+:|^:/, '') + ' ocupan demasiado: siguen en este navegador, pero no se guardan en tu cuenta.', 9000); break; } throw e; }
      if(r.status === 409){ const ahora = lee(llave(k), []); const s0 = localStorage.getItem(llave(k)); lista = junta((B.dib[k] || {}).h, Array.isArray(ahora) ? ahora : [], r.lista || []); if(!aplicaDib(k, lista, s0)) break; rev = r.rev; B.dib[k] = { rev, o: huella(JSON.stringify(r.lista || [])), h: huellas(r.lista || []) }; continue; }
      B.dib[k] = { rev: r.rev, o: huella(JSON.stringify(lista)), h: huellas(lista) }; guardaB(); break;
    }
  }
  if(window.GPPanel && window.GPPanel.completaAlertas) window.GPPanel.completaAlertas(); // la linea dibujada o los ajustes del indicador pudieron cambiar
  let al = lee(AKEY, []); if(!Array.isArray(al) || huella(JSON.stringify(al)) === (B.al.o || huella('[]'))) return;
  let rev = B.al.rev || 0;
  for(let i = 0; i < 4; i++){
    const r = await pide('/alertas', { rev, lista: al });
    if(r.status === 409){ const cruda = localStorage.getItem(AKEY); al = junta(B.al.h, lee(AKEY, []), r.lista || []); if(!aplicaAl(al, cruda)) return; rev = r.rev; B.al = { rev, o: huella(JSON.stringify(r.lista || [])), h: huellas(r.lista || []) }; continue; }
    B.al = { rev: r.rev, o: huella(JSON.stringify(al)), h: huellas(al) }; if(Array.isArray(r.sinPrecio)) sinPrecio = r.sinPrecio; guardaB(); avisa(); return;
  }
}
/* una sola vuelta a la vez, tambien entre pestanas */
function ahora(bajar){
  if(!listo) return Promise.resolve(false); if(corriendo){ otra = otra || (bajar ? 2 : 1); return corriendo; }
  const vuelta = async () => { try { B = lee('skc-gp-nube:' + uid, null) || B; if(bajar || !ultimoPide) await baja(); await sube(); sinRed = 0; return true; }
    catch(e){ sinRed++; if(e.status === 401) listo = false; else if(sinRed <= 6) programa(Math.min(3e5, 5000 * 2 ** sinRed)); console.warn('Gráfico Pro: la cuenta no contestó', e.message); return false; } };
  corriendo = (navigator.locks ? navigator.locks.request('skc-gp-nube', vuelta) : vuelta()).finally(() => { corriendo = null; if(otra){ const b = otra === 2; otra = false; programa(b ? 100 : 1500, b); } });
  return corriendo;
}
let conBaja = false;
function programa(ms, bajar){ if(!listo) return; conBaja = conBaja || !!bajar; clearTimeout(reloj); reloj = setTimeout(() => { const b = conBaja; conBaja = false; ahora(b); }, ms); }
window.addEventListener('storage', e => { if(e.key && (DIB.test(e.key) || e.key === AKEY || e.key === WKEY)) programa(2500); }); // un panel u otra pestana guardo algo
document.addEventListener('visibilitychange', () => { if(!document.hidden && Date.now() - ultimoPide > 45e3) programa(300, true); else if(document.hidden && reloj && listo) ahora(false); });
window.addEventListener('online', () => { sinRed = 0; programa(800, true); });
setInterval(() => { if(!document.hidden && Date.now() - ultimoPide > 18e4) programa(0, true); }, 6e4);

/* ---- otra persona en el mismo navegador ---- */
function cambiaDueno(antes, ahora_){
  if(antes && antes !== ahora_){
    const b = lee('skc-gp-nube:' + antes, { dib: {}, al: {} }), aparte = lee('skc-gp-aparte:' + antes, { dib: {}, al: [] });
    casillas().forEach(k => { const L = lee(llave(k), []); if(!Array.isArray(L)) return; const h = (b.dib[k] || {}).h || {}, faltan = L.filter(x => h[idDe(x)] !== huella(JSON.stringify(x))); if(faltan.length) aparte.dib[k] = junta({}, faltan, aparte.dib[k] || []); });
    const L = lee(AKEY, []), h = (b.al || {}).h || {}; aparte.al = junta({}, L.filter(x => h[idDe(x)] !== huella(JSON.stringify(x))), aparte.al || []);
    if((Object.keys(aparte.dib).length || aparte.al.length) && !pon('skc-gp-aparte:' + antes, aparte)) return false; // sin espacio para apartarlo: no se toca nada
    casillas().forEach(k => localStorage.removeItem(llave(k))); localStorage.removeItem(AKEY); localStorage.removeItem('skc-gp-nube:' + antes);
    localStorage.removeItem('skc-gp-nube:' + ahora_); // se baja todo de nuevo
  }
  const mio = lee('skc-gp-aparte:' + ahora_, null);
  if(mio){ let bien = true; Object.keys(mio.dib || {}).forEach(k => { bien = pon(llave(k), junta({}, lee(llave(k), []), mio.dib[k])) && bien; }); if((mio.al || []).length) bien = pon(AKEY, junta({}, lee(AKEY, []), mio.al)) && bien; if(bien) localStorage.removeItem('skc-gp-aparte:' + ahora_); }
  if(antes !== ahora_){ pon('skc-gp-nube-dueno', JSON.stringify(ahora_)); if(antes || mio){ A.recogeDibujos && A.recogeDibujos(); window.GPPanel && window.GPPanel.recargaAlertas(); } }
  return true;
}

/* ---- Telegram: permiso propio (conectar Telegram NO es permiso) ---- */
function ponTg(t){ tg = { estado: 'ok', si: !!t.si, chat: !!t.chat, nota: t.nota || '' }; avisa(); }
async function relee(){ const r = await pide('/telegram'); ponTg(r); return tg; }
async function permiso(si){ // guarda la respuesta en la cuenta (aviso_alertas) y se lo dice al servidor
  const { data, error } = await C.sb.auth.updateUser({ data: { aviso_alertas: !!si, aviso_alertas_fecha: new Date().toISOString() } });
  if(error || !data || !data.user) throw error || new Error('sin respuesta');
  try { return await relee(); } catch(e){ await C.sb.auth.updateUser({ data: { aviso_alertas: !si } }).catch(() => {}); throw e; } // el servidor no se entero: se deja como estaba
}

A.cuenta.on(c => {
  if(c.estado !== 'ok'){ tg.estado = c.estado; avisa(); return; }
  C = c; uid = c.uid; if(!cambiaDueno(lee('skc-gp-nube-dueno', null), uid)){ tg.estado = 'falla'; avisa(); return; }
  B = lee('skc-gp-nube:' + uid, null) || { dib: {}, al: { rev: 0, h: {} }, desde: Date.now() }; if(!B.dib) B.dib = {}; if(!B.al) B.al = { rev: 0, h: {} };
  listo = true;
  ahora(true).then(async bien => { if(!bien){ if(tg.estado === 'espera') tg.estado = 'falla'; avisa(); return; } // conecto Telegram o cambio el permiso en otra parte de la pagina
    const { data } = await C.sb.auth.getUser().catch(() => ({ data: null })), quiere = data && data.user ? (data.user.user_metadata || {}).aviso_alertas === true : tg.si; if(!tg.chat || (quiere !== tg.si && tg.nota !== 'bloqueado')) await relee().catch(() => {}); });
});
window.GPNube = { listo: () => listo, uid: () => uid, ahora, cambio: () => programa(2000), tg: () => tg, relee, permiso, prueba: () => pide('/prueba'), pide, api: API, sinPrecio: () => sinPrecio, noCabe: k => noCabe.has(k), on: f => { oyen.push(f); },
  disparo: (id, precio, barra) => { if(listo) pide('/disparo', { id, precio, barra }).catch(() => {}); }, _debug: { junta, huella, base: () => B, cambiaDueno } };
})();
