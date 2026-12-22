/* Velocidad (22-dic-2026): lo comparten Gráfico Pro, el Panel y las herramientas de La Guarida para abrir rápido y no
   quedarse pegadas. NO calcula nada: solo pide, recuerda y entrega.
   - pideJSON: pedido con LÍMITE DE TIEMPO (antes uno que nunca contestaba dejaba la pantalla vacía para siempre). Si la
     dirección tiene una gemela, a los pocos segundos se le pregunta también a la otra y sirve la que llegue antes.
   - sesion: el token de la sesión; si venció lo renueva UNA sola ventana (con varias herramientas abiertas se pisaban).
   - memoria del navegador (IndexedDB, compartida por todas las páginas): velas CERRADAS, que ya no cambian, y lo último que
     vio cada herramienta (por usuario). Siempre se comprueba lo guardado contra lo nuevo; si no cuadra, se baja otra vez.
   - listo: le avisa al Panel que la herramienta ya se ve, para que abra la siguiente.
   Todo es opcional: si el navegador no deja guardar, cada cosa se pide como siempre. */
(function(){
'use strict';
if(window.SKCRapido) return;
const DIA = 864e5, sleep = ms => new Promise(r => setTimeout(r, ms));

/* ------------------------------------------------ pedidos ------------------------------------------------ */
const GEMELAS = [['https://data-api.binance.vision/', 'https://api.binance.com/']];
const LIMITE = 12000, ESPERA = 2500;
function gemelaDe(url){ for(const [a, b] of GEMELAS) if(String(url).startsWith(a)) return b + String(url).slice(a.length); return null; }
async function una(url, o, ms){
  const ac = new AbortController(), ext = o && o.signal; let vencio = false;
  const corta = () => ac.abort(), t = setTimeout(() => { vencio = true; ac.abort(); }, ms);
  if(ext){ if(ext.aborted) ac.abort(); else ext.addEventListener('abort', corta, { once: true }); }
  try {
    const r = await fetch(url, Object.assign({}, o, { signal: ac.signal }));
    if(!r.ok){
      const e = new Error('HTTP ' + r.status); e.status = r.status;
      const ra = Number(r.headers.get('retry-after')); if(ra > 0) e.retryAfter = Math.min(120000, ra * 1000);
      throw e;
    }
    return await r.json();
  } catch(e){ if(vencio){ const x = new Error('sin respuesta'); x.lento = true; throw x; } throw e; }
  finally { clearTimeout(t); if(ext) ext.removeEventListener('abort', corta); }
}
/* o = opciones de fetch + { limite: ms, espera: ms antes de preguntarle también a la gemela } */
function pideJSON(url, o){
  const { limite, espera, ...f } = o || {}, ms = limite || LIMITE, alt = f.method && f.method !== 'GET' ? null : gemelaDe(url);
  if(!alt) return una(url, f, ms);
  return new Promise((ok, no) => {
    const a = new AbortController(), b = new AbortController(); let hecho = false, falla = null, lanzada = false, segundaFallo = false;
    const fin = (fn, v) => { if(hecho) return; hecho = true; clearTimeout(t); a.abort(); b.abort(); fn(v); };
    const segunda = () => { if(lanzada || hecho) return; lanzada = true;
      una(alt, Object.assign({}, f, { signal: b.signal }), ms).then(v => fin(ok, v), () => { segundaFallo = true; if(falla) fin(no, falla); }); };
    const t = setTimeout(segunda, espera || ESPERA);
    una(url, Object.assign({}, f, { signal: a.signal }), ms).then(v => fin(ok, v), e => {
      falla = e;
      if(e.status && e.status < 500 && ![403, 418, 429, 451].includes(e.status)) return fin(no, e); // el pedido está mal: la otra diría lo mismo
      if(segundaFallo) fin(no, e); else segunda();
    });
  });
}

/* ------------------------------------------------ sesión ------------------------------------------------ */
const SB_URL = 'https://nbvgyouzjscwtfukzxok.supabase.co', SB_ANON = 'sb_publishable_uxAz2gqnTnMQup_lonppvw_0_EdXlRz', SB_LS = 'sb-nbvgyouzjscwtfukzxok-auth-token';
const leeSesion = () => { try { return JSON.parse(localStorage.getItem(SB_LS) || 'null'); } catch(e){ return null; } };
const sirve = j => !!(j && j.access_token) && (!j.expires_at || j.expires_at * 1000 - Date.now() > 60e3);
/* de a uno entre todas las ventanas (y con el mismo turno que usa la librería de la cuenta). Si el turno no llega pronto, se sigue igual. */
async function deAUno(nombre, ms, fn){
  if(!(navigator.locks && navigator.locks.request)) return fn();
  const ac = new AbortController(), t = setTimeout(() => ac.abort(), ms); let entro = false;
  try { return await navigator.locks.request(nombre, { signal: ac.signal }, () => { entro = true; clearTimeout(t); return fn(); }); }
  catch(e){ if(entro) throw e; return fn(); }
  finally { clearTimeout(t); }
}
let renovando = null;
async function renueva(){
  const j = leeSesion(); if(!j || !j.access_token) return null;
  if(sirve(j)) return j.access_token; // otra ventana ya la renovó
  if(!j.refresh_token) return null;
  for(let i = 0; i < 2; i++){
    try {
      const n = await una(SB_URL + '/auth/v1/token?grant_type=refresh_token', { method: 'POST', headers: { apikey: SB_ANON, 'Content-Type': 'application/json' }, body: JSON.stringify({ refresh_token: j.refresh_token }) }, 8000);
      if(!n || !n.access_token) return null;
      const cur = leeSesion();
      if(cur && cur.refresh_token !== j.refresh_token && cur.access_token) return cur.access_token;
      try { localStorage.setItem(SB_LS, JSON.stringify(Object.assign({}, j, n))); } catch(e){}
      return n.access_token;
    } catch(e){
      const cur = leeSesion(); if(cur && cur.refresh_token !== j.refresh_token && sirve(cur)) return cur.access_token;
      if(e.status && e.status < 500) break; // rechazada de verdad: no se insiste
      if(!i) await sleep(700);
    }
  }
  return j.expires_at && j.expires_at * 1000 > Date.now() + 5e3 ? j.access_token : null; // falló la red pero todavía sirve
}
function sesion(){
  const j = leeSesion(); if(!j || !j.access_token) return Promise.resolve(null);
  if(sirve(j)) return Promise.resolve(j.access_token);
  if(!renovando) renovando = deAUno('lock:' + SB_LS, 5000, renueva).catch(() => null).finally(() => { renovando = null; });
  return renovando;
}
const usuario = () => { const j = leeSesion(); return j && j.user && j.user.id || null; };

/* ------------------------------------------------ memoria (IndexedDB) ------------------------------------------------ */
const BD = 'skc-rapido', ALM = 'k', MAXIMO = 90;
let abierta = null;
function bd(){
  if(!abierta) abierta = new Promise((ok, no) => {
    const r = indexedDB.open(BD, 1);
    r.onupgradeneeded = () => { r.result.createObjectStore(ALM, { keyPath: 'k' }).createIndex('at', 'at'); };
    r.onsuccess = () => { const d = r.result; d.onversionchange = () => { d.close(); abierta = null; }; d.onclose = () => { abierta = null; }; ok(d); };
    r.onerror = () => no(r.error); r.onblocked = () => no(new Error('ocupada'));
  }).catch(() => null);
  return abierta;
}
const conTope = (p, ms) => Promise.race([p, sleep(ms).then(() => null)]).catch(() => null);
const lee = (k, ms) => conTope((async () => { const d = await bd(); if(!d) return null;
  return new Promise(ok => { const q = d.transaction(ALM).objectStore(ALM).get(k); q.onsuccess = () => ok(q.result || null); q.onerror = () => ok(null); }); })(), ms || 1200);
let limpio = false;
async function guarda(k, v){
  try {
    const d = await bd(); if(!d) return false;
    return await new Promise(ok => { const t = d.transaction(ALM, 'readwrite'); t.objectStore(ALM).put({ k, at: Date.now(), v });
      t.oncomplete = () => { ok(true); if(!limpio){ limpio = true; setTimeout(limpia, 8000); } }; t.onerror = t.onabort = () => ok(false); });
  } catch(e){ return false; }
}
/* se queda con lo más reciente y bota lo que tenga más de 20 días */
async function limpia(){
  const d = await bd(); if(!d) return;
  try {
    const s = d.transaction(ALM, 'readwrite').objectStore(ALM), c = s.count();
    c.onsuccess = () => { let sobran = c.result - MAXIMO; const q = s.index('at').openCursor();
      q.onsuccess = () => { const u = q.result; if(!u) return; if(sobran > 0 || Date.now() - u.value.at > 20 * DIA){ sobran--; u.delete(); u.continue(); } }; };
  } catch(e){}
}
async function borra(prefijo){
  try { const d = await bd(); if(!d) return;
    await new Promise(ok => { const t = d.transaction(ALM, 'readwrite'); t.objectStore(ALM).delete(IDBKeyRange.bound(prefijo, prefijo + '\uffff')); t.oncomplete = t.onerror = t.onabort = () => ok(); }); } catch(e){}
}

/* ---- lo último que vio cada herramienta (por usuario; sin sesión no se guarda ni se lee) ---- */
async function ultimo(herr, clave, maxMs){
  const u = usuario(); if(!u) return null;
  const g = await lee('r|' + u + '|' + herr + '|' + clave);
  return g && Date.now() - g.at <= maxMs ? { v: g.v, at: g.at } : null;
}
const recuerda = (herr, clave, v) => { const u = usuario(); return u ? guarda('r|' + u + '|' + herr + '|' + clave, v) : Promise.resolve(false); };
const olvida = herr => { const u = usuario(); return u ? borra('r|' + u + '|' + herr + '|') : Promise.resolve(); };

/* ------------------------------------------------ velas cerradas ------------------------------------------------ */
const kV = (id, tf) => 'v|' + id + '|' + tf, TOPE_VELAS = 6000, VIEJA = 10 * DIA; // cada 10 días se bajan de nuevo completas
function empaca(bs){ const a = new Float64Array(bs.length * 6); bs.forEach((b, i) => { const j = i * 6; a[j] = b.time; a[j + 1] = b.open; a[j + 2] = b.high; a[j + 3] = b.low; a[j + 4] = b.close; a[j + 5] = b.volume || 0; }); return a; }
function desempaca(a){ const n = a.length / 6 | 0, out = new Array(n); for(let i = 0, j = 0; i < n; i++, j += 6) out[i] = { time: a[j], open: a[j + 1], high: a[j + 2], low: a[j + 3], close: a[j + 4], volume: a[j + 5] }; return out; }
/* -> { velas, fin (true = desde el inicio del par), nace } o null */
async function velas(id, tf){
  const g = await lee(kV(id, tf));
  if(!g || !g.v || !g.v.a || !g.v.a.length || Date.now() - g.v.nace > VIEJA) return null;
  return { velas: desempaca(g.v.a), fin: !!g.v.fin, nace: g.v.nace };
}
/* bs = SOLO velas cerradas, en orden. Se unen con las que ya había si empalman (las nuevas mandan) */
async function guardaVelas(id, tf, bs, fin){
  if(!bs || bs.length < 50) return;
  const p = await velas(id, tf); let nace = Date.now(), todo = bs;
  if(p){ const v = p.velas, f = bs[0].time, u = bs[bs.length - 1].time;
    if(v[v.length - 1].time >= f && v[0].time <= u){ const antes = v.filter(b => b.time < f); if(antes.length){ nace = p.nace; fin = p.fin; } todo = antes.concat(bs, v.filter(b => b.time > u)); } }
  if(todo.length > TOPE_VELAS){ todo = todo.slice(-TOPE_VELAS); fin = false; }
  return guarda(kV(id, tf), { a: empaca(todo), fin: !!fin, nace });
}
const igual = (a, b) => Math.abs(a - b) <= Math.abs(b) * 1e-9;
/* lo nuevo tiene que empezar antes de que termine lo guardado y repetir exactamente las mismas velas */
function empalma(viejas, nuevas){
  if(!nuevas.length || nuevas[0].time > viejas[viejas.length - 1].time) return false;
  const m = new Map(viejas.slice(-1500).map(b => [b.time, b])); let vistas = 0;
  for(const b of nuevas){ const o = m.get(b.time); if(!o) continue; vistas++;
    if(!igual(o.open, +b.open) || !igual(o.high, +b.high) || !igual(o.low, +b.low) || !igual(o.close, +b.close)) return false; }
  return vistas > 0;
}
const limpiaVelas = bs => { const m = new Map(); for(const b of bs) m.set(b.time, { time: b.time, open: +b.open, high: +b.high, low: +b.low, close: +b.close, volume: +b.volume || 0 }); return [...m.values()].sort((a, b) => a.time - b.time); };
/* las últimas n velas de un par (la última puede estar en curso). D = GPDatos. Con lo guardado solo se piden las que faltan;
   la primera vez, la página más nueva y luego todas las de atrás a la vez (antes, una detrás de otra). */
async function historial(D, id, tf, n){
  const ps = D.parseSymbolId(id); if(!ps) throw new Error('Símbolo no válido: ' + id);
  const ad = ps.adapter, ms = D.TF_MS[tf], per = Math.min(ad.maxLimit || 1000, n), ahora = () => D.serverNow ? D.serverNow() : Date.now();
  const fijo = ms > 0 && ms <= 6048e5; let out = null, fin = false;
  const g = fijo ? await velas(id, tf) : null;
  if(g && (g.velas.length >= n || g.fin || !ad.historyLimit)){
    const faltan = Math.ceil((ahora() - g.velas[g.velas.length - 1].time * 1000) / ms) + 3;
    if(faltan <= per){
      const cola = await ad.getBars(ps.sym, tf, null, Math.max(10, faltan));
      if(cola && empalma(g.velas, cola)){ out = g.velas.filter(b => b.time < cola[0].time).concat(cola); fin = g.fin; }
    }
  }
  if(!out){
    out = await ad.getBars(ps.sym, tf, null, per) || [];
    if(out.length < per || ad.historyLimit) fin = true;
  }
  if(!out.length) throw new Error('sin velas');
  out = limpiaVelas(out);
  for(let v = 0; v < 12 && out.length < n && !fin && !ad.historyLimit; v++){
    const p0 = out[0].time * 1000, falta = n - out.length, antes = out.length;
    if(ad.fullHistory && fijo && falta > per){
      const k = Math.min(6, Math.ceil(falta / per)), pags = await Promise.all(Array.from({ length: k }, (_, i) => ad.getBars(ps.sym, tf, p0 - i * per * ms, per)));
      if(pags.some(p => (p || []).length < per)) fin = true;
      out = limpiaVelas([].concat(...pags.map(p => p || []), out));
    } else {
      const want = Math.min(per, falta), p = await ad.getBars(ps.sym, tf, p0, want) || [];
      if(p.length < want) fin = true;
      out = limpiaVelas(p.concat(out));
    }
    if(out.length === antes) break;
  }
  const cierra = ahora(), ult = out[out.length - 1];
  if(fijo) guardaVelas(id, tf, ult.time * 1000 + ms > cierra - 2000 ? out.slice(0, -1) : out, fin && out.length <= TOPE_VELAS);
  return out.slice(-n);
}

/* ------------------------------------------------ historiales largos en columnas {t,o,h,l,c,...} ------------------------------------------------ */
const kC = c => 'c|' + c;
async function columnas(clave){
  const g = await lee(kC(clave), 2500); if(!g || !g.v || !g.v.t || !g.v.t.length || Date.now() - g.v.nace > VIEJA) return null;
  const d = {}; for(const k of g.v.campos) d[k] = Array.from(g.v[k]);
  d.at = 0; d.visto = g.at; d.desde = g.v.desde; d.nace = g.v.nace; if(g.v.ref) d.ref = g.v.ref; // at 0 = hay que ponerlas al día
  return d;
}
function guardaColumnas(clave, d, campos, desde){
  const v = { campos, desde, nace: d.nace || Date.now(), ref: d.ref || null }; for(const k of campos) v[k] = Float64Array.from(d[k]);
  return guarda(kC(clave), v);
}
/* o: { clave, campos: ['t','o',...] (t en segundos), url: (inicioMs) => dirección, desde (ms), ms, por (velas por pedido), maximo, onProg } -> velas cerradas desde o.desde.
   filas = formato de Binance: [abre, o, h, l, c, v, ...] */
const COL = { t: 0, o: 1, h: 2, l: 3, c: 4, v: 5 };
async function bajaColumnas(o){
  const { clave, campos, ms, por } = o;
  const baja = async (ini, prog) => {
    const ahora = Date.now(), ss = []; for(let s = ini; s < ahora; s += por * ms) ss.push(s);
    const tro = new Array(ss.length); let hechos = 0, sig = 0;
    const uno = async k => { for(let i = 0; ; i++){
      try { tro[k] = await pideJSON(o.url(ss[k]), { limite: 15000 }); break; }
      catch(e){ if(i >= 3) throw e; await sleep(e.retryAfter || 800 * (i + 1)); } }
      hechos++; if(prog && o.onProg) o.onProg(hechos / ss.length); };
    await Promise.all(Array.from({ length: 6 }, async () => { while(sig < ss.length) await uno(sig++); }));
    const d = {}; for(const k of campos) d[k] = []; let ult = -1;
    for(const tr of tro) for(const f of tr || []){ const t = Math.floor(f[0] / 1000); if(t <= ult || f[0] + ms > ahora) continue; ult = t;
      for(const k of campos) d[k].push(k === 't' ? t : +f[COL[k]]); }
    return d;
  };
  const g = o.previo || await columnas(clave); let d = null, igualito = false;
  if(g && g.desde <= o.desde && g.t.length > 10){
    const n = g.t.length, corte = Math.max(0, n - 4), cola = await baja(g.t[corte] * 1000, false), pos = new Map(g.t.slice(corte).map((t, i) => [t, corte + i]));
    let bien = cola.t.length > 0 && cola.t[0] === g.t[corte];
    cola.t.forEach((t, i) => { const j = pos.get(t); if(j != null) for(const k of campos) if(k !== 't' && !igual(g[k][j], cola[k][i])) bien = false; });
    if(bien && cola.t.length >= n - corte){
      igualito = cola.t.length === n - corte; d = {};
      for(const k of campos) d[k] = g[k].slice(0, corte).concat(cola[k]);
      d.nace = g.nace; if(igualito && g.ref) d.ref = g.ref;
    }
  }
  if(!d) d = await baja(o.desde, true);
  const todo = d, lim = Math.floor(o.desde / 1000); let i0 = 0; while(i0 < d.t.length && d.t[i0] < lim) i0++; // la ventana corre con el tiempo
  if(o.maximo && d.t.length - i0 > o.maximo) i0 = d.t.length - o.maximo;
  if(i0){ const x = { nace: d.nace }; for(const k of campos) x[k] = d[k].slice(i0); d = x; }
  d.at = Date.now(); d.desde = o.desde; d.nace = d.nace || d.at;
  if(!igualito || i0) guardaColumnas(clave, d, campos, o.desde); // sin ref: cambió el contenido
  return d;
}
const guardaRef = async (clave, ref) => { const g = await lee(kC(clave), 2500); if(g && g.v && g.v.ref !== ref){ g.v.ref = ref; await guarda(kC(clave), g.v); } };

/* ------------------------------------------------ últimas velas de 1 minuto (futuros) ------------------------------------------------ */
const enMarcha = {};
function recientes(sym, n){
  const k = sym + '|' + n;
  return enMarcha[k] || (enMarcha[k] = deAUno('skc-rec-' + sym, 9000, () => traeRecientes(sym, n)).finally(() => { delete enMarcha[k]; }));
}
async function traeRecientes(sym, n){
  const M = 6e4, clave = 'm|' + sym, ini = Math.ceil((Date.now() - n * M) / M) * M, g = await lee(clave); let base = [];
  if(g && Array.isArray(g.v) && g.v.length) base = g.v.filter(f => f[0] >= ini);
  if(!base.length || base[0][0] > ini + 5 * M) base = []; // lo guardado no alcanza hasta el principio
  if(base.length) base.length = Math.max(0, base.length - 3); // las 3 últimas se vuelven a pedir
  const a = base.length ? base[base.length - 1][0] + M : ini, ss = []; for(let s = a; s < Date.now() - M; s += 1500 * M) ss.push(s);
  if(base.length && !ss.length) return base;
  const pags = await Promise.all(ss.map(async s => {
    const url = `https://fapi.binance.com/fapi/v1/klines?symbol=${sym}&interval=1m&limit=${Math.min(1500, Math.ceil((Date.now() - s) / M) + 2)}&startTime=${s}`;
    try { return await pideJSON(url, { limite: 9000 }); } catch(e){ if(e.status && e.status < 500 && e.status !== 429) throw e; await sleep(600); return pideJSON(url, { limite: 12000 }); } }));
  const out = base.slice(); let ult = out.length ? out[out.length - 1][0] : 0;
  for(const p of pags) for(const f of p){ const t = +f[0]; if(t <= ult || t + M > Date.now()) continue; ult = t; out.push([t, +f[1], +f[2], +f[3], +f[4], +f[7], +f[10]]); }
  if(out.length > 100) guarda(clave, out);
  return out;
}

/* ------------------------------------------------ aviso al Panel ------------------------------------------------ */
function listo(){ if(!document.documentElement.dataset.listo) document.documentElement.dataset.listo = '1'; }

window.SKCRapido = { pideJSON, sesion, deAUno, ultimo, recuerda, olvida, velas, guardaVelas, empalma, historial, columnas, bajaColumnas, guardaRef, recientes, listo, lee, guarda, borra };
})();
