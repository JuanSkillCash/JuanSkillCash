/* RANGO ESPERADO - PAGINA (23-dic-2026, TERMINADA). La Guarida, tiburon Tigre. Dice entre que precios lo
   normal es que se quede el precio en un plazo, y que tan probable es que toque un precio que escribas. NO dice si sube o baja.
   Solo DIBUJA: el rango, las probabilidades y los resultados los calcula el servidor de SkillCash cada hora.
   Candado: igual que La Guarida (solo dueño y probadores; WIP_UNLOCKED_USER_IDS en assets/js/app/01-core-01-base.js). */
(function(){
'use strict';
const LW = window.LightweightCharts, RAP = window.SKCRapido, $ = s => document.querySelector(s);

/* ------------------------------------------------ candado ------------------------------------------------ */
const UNLOCKED = ['e4309251-6078-4233-aab3-6ab8d6c624e1', '7fc2bf39-44e5-4055-aacb-e9f88bff6adc'];
function bloquea(){ $('#raLock').hidden = false; document.body.classList.add('bc-locked'); RAP.listo(); }
let uid = null; try { const j = JSON.parse(localStorage.getItem('sb-nbvgyouzjscwtfukzxok-auth-token') || 'null'); uid = j && j.user && j.user.id; } catch(e){}
if(!UNLOCKED.includes(uid)){ bloquea(); return; }

/* ------------------------------------------------ constantes y estado ------------------------------------------------ */
const HORA = 36e5, SRV = 'https://skillcash-rango.juanchodigital86.workers.dev';
const MON = { btc: ['Bitcoin', 'BTC'], eth: ['Ethereum', 'ETH'], bnb: ['BNB', 'BNB'], xrp: ['XRP', 'XRP'], sol: ['Solana', 'SOL'], doge: ['Dogecoin', 'DOGE'], ada: ['Cardano', 'ADA'], trx: ['Tron', 'TRX'],
  link: ['Chainlink', 'LINK'], avax: ['Avalanche', 'AVAX'], ltc: ['Litecoin', 'LTC'], sui: ['Sui', 'SUI'] };
// plazo (maximo un dia; m = minutos) -> texto, velas con que se dibuja y cuantas de historia se ven, y cuanto dura en horas
const PLZ = { m3: ['los próximos 3 minutos', '3 min', '1m', 6e4, 40, .05], m5: ['los próximos 5 minutos', '5 min', '1m', 6e4, 45, 1 / 12], m15: ['los próximos 15 minutos', '15 min', '1m', 6e4, 60, .25], m30: ['la próxima media hora', '30 min', '1m', 6e4, 90, .5],
  m60: ['la próxima hora', '1 hora', '5m', 3e5, 60, 1], 4: ['las próximas 4 horas', '4 horas', '15m', 9e5, 64, 4], 12: ['las próximas 12 horas', '12 horas', '1h', HORA, 60, 12], 24: ['las próximas 24 horas', '24 horas', '1h', HORA, 84, 24] };
const VELA = { '1m': '1 minuto', '5m': '5 minutos', '15m': '15 minutos', '1h': '1 hora' }, proximos = p => { const t = PLZ[p][0].replace(/^\S+ /, ''); return t[0].toUpperCase() + t.slice(1); }; // "los próximos 15 minutos" -> "Próximos 15 minutos"
const MINUTO = 6e4, ORDEN = Object.keys(PLZ).sort((a, b) => PLZ[a][5] - PLZ[b][5]), esCorto = p => PLZ[p][5] < 1, esMin = p => p[0] === 'm';
// un solo rango: el que se cumple 8 de cada 10 veces (es el K-esimo de los que manda el servidor). Juan pidio quitar el selector de seguridad (29-dic-2026): no volver a ponerlo
const K = 1, VECES = '8 de cada 10', PROM = 80;
// x = precio que la persona esta probando, por moneda. NO se guarda entre visitas: al volver parecia que era el precio actual
const STORE = 'skc-rango-estado-v1', st = { m: 'btc', p: '24', x: {} };
try { const g = JSON.parse(localStorage.getItem(STORE) || '{}'); if(MON[g.m]) st.m = g.m; if(PLZ[g.p]) st.p = String(g.p); } catch(e){}
const guarda = () => { try { localStorage.setItem(STORE, JSON.stringify({ m: st.m, p: st.p })); } catch(e){} };
const todo = {}, vivo = {}, deAntes = {}; // por moneda: respuesta del servidor, precio en vivo y hora de lo guardado (0 = es de ahora)

/* ------------------------------------------------ formato ------------------------------------------------ */
const nf = (v, d = 0) => Number(v).toLocaleString('es-CO', { minimumFractionDigits: d, maximumFractionDigits: d });
const dec = v => v >= 10000 ? 0 : v >= 1000 ? 1 : v >= 10 ? 2 : v >= .5 ? 4 : 5, usd = v => v == null || !isFinite(v) ? '–' : '$' + nf(v, dec(v));
const signo = (v, d = 1) => (v > 0 ? '+' : v < 0 ? '−' : '') + nf(Math.abs(v), d) + ' %';
const cien = p => p < .01 ? 'menos de 1' : p > .99 ? 'más de 99' : nf(p * 100);
// "12:00 p. m." se leia como medianoche: a las 12 en punto se dice con palabras
const hhmm = t => { const d = new Date(t), h = d.getHours(); return h % 12 === 0 && !d.getMinutes() ? (h ? '12:00 del mediodía' : '12:00 de la noche') : d.toLocaleTimeString('es-CO', { hour: 'numeric', minute: '2-digit' }); };
const lahora = t => (new Date(t).getHours() % 12 === 1 ? 'la ' : 'las ') + hhmm(t);
function cuando(t){
  const d = new Date(t), h = new Date(), dias = Math.round((new Date(d).setHours(0, 0, 0, 0) - new Date(h).setHours(0, 0, 0, 0)) / 864e5);
  return (dias === 0 ? 'hoy' : dias === 1 ? 'mañana' : dias === -1 ? 'ayer' : 'el ' + d.toLocaleDateString('es', { weekday: 'long', day: 'numeric' })) + ' a ' + lahora(t);
}
const punto = t => t.replace(/\.$/, '') + '.'; // "p. m." ya trae su punto
const fcorta = t => new Date(t).toLocaleDateString('es', { day: 'numeric', month: 'short', year: 'numeric' });
const datos = () => todo[st.m], foto = () => todo[st.m] && todo[st.m].foto, corto = () => todo[st.m] && todo[st.m].corto;
// todo sale del pronostico de este minuto (corto). Si no llega, los de 4 a 24 h siguen con el de la ultima hora
const base = (p = st.p) => corto() && corto().plazos[p] ? corto() : foto(), hay = p => !!(base(p) && base(p).plazos[p]), pred = (p = st.p) => base(p).plazos[p], banda = (p = st.p) => pred(p).bandas[K];
// el rango anterior del mismo plazo: el que ya tiene velas adentro. Los de minutos llegan con el pronostico del minuto y los de horas con el de la hora
const previo = (p = st.p) => { const f = esMin(p) ? corto() : foto(); return f && f.antes && f.antes[p] || null; };
const plazos = () => ORDEN.filter(hay);
const precioYa = () => vivo[st.m] || base() && base().precio;

/* ------------------------------------------------ servidor ------------------------------------------------ */
const estado = $('#raEstado');
function avisa(t, mal){ estado.hidden = !t; estado.classList.toggle('is-err', !!mal); estado.textContent = t || ''; }
const pidiendo = {}; let fallas = 0;
async function pide(m = st.m){
  if(pidiendo[m]) return; pidiendo[m] = true;
  try {
    const tok = await RAP.sesion(); if(!tok) throw Object.assign(new Error('sesion'), { status: 401 });
    const j = await RAP.pideJSON(SRV + '/rango', { method: 'POST', cache: 'no-store', headers: { Authorization: 'Bearer ' + tok, 'Content-Type': 'application/json' }, body: JSON.stringify({ moneda: m }), limite: 15000 });
    if(!j || !j.ok || !j.foto) throw new Error('servidor');
    if(!j.corto && todo[m] && fresco(todo[m].corto)) j.corto = todo[m].corto; pidioCorto = Date.now(); todo[m] = j; deAntes[m] = 0; RAP.recuerda('rango', m, { ...j, corto: null }); if(m === st.m){ fallas = 0; pinta(); }
  } catch(e){
    if(e.status === 403){ RAP.olvida('rango'); bloquea(); return; }
    if(m !== st.m) return; // ya esta mirando otra moneda
    fallas++;
    if(e.status === 401) avisa('Tu sesión se venció. Abre la página principal, entra de nuevo y vuelve aquí.', true);
    else if(!datos()) avisa(e.status === 503 ? `El servidor está preparando el primer pronóstico de ${MON[m][0]}. Se reintenta solo en un momento.` : `No pude traer el pronóstico de ${MON[m][0]}. Reintentando…`, true);
    else if(fallas > 2) avisos();
    RAP.listo();
  } finally { pidiendo[m] = false; }
}
/* el pronostico cambia cada minuto: se pide aparte y nunca se guarda (uno de 3 minutos viejo no sirve) */
const fresco = c => !!c && Date.now() - c.cierre < 2.5 * MINUTO; let pidioCorto = 0, yendoCorto = false;
async function pideCorto(){
  const m = st.m; if(yendoCorto || !datos() || deAntes[m]) return; yendoCorto = true; pidioCorto = Date.now();
  try {
    const tok = await RAP.sesion(), j = tok && await RAP.pideJSON(SRV + '/rango', { method: 'POST', cache: 'no-store', headers: { Authorization: 'Bearer ' + tok, 'Content-Type': 'application/json' }, body: JSON.stringify({ moneda: m, corto: 1 }), limite: 12000 });
    if(j && j.ok && j.corto && todo[m]) todo[m].corto = j.corto;
  } catch(e){} finally { yendoCorto = false; }
  if(todo[m] && !fresco(todo[m].corto)) todo[m].corto = null; if(m === st.m) pinta();
}
/* abre la moneda elegida: lo ultimo que se vio (con su hora) y, si hace falta, lo nuevo */
async function abre(){
  const m = st.m; if(!todo[m]){ const u = await RAP.ultimo('rango', m, 6 * HORA); if(u && u.v && u.v.foto && !todo[m]){ todo[m] = u.v; deAntes[m] = u.at; } }
  if(m !== st.m) return; if(datos()) pinta(); encuadra(); if(falta()) await pide(m); if(m === st.m) encuadra();
}
const faltaCorto = () => { const c = corto(); return Date.now() - pidioCorto > 8000 && (!c || Date.now() > c.cierre + MINUTO + 1500); };
const falta = () => { const f = foto(); return !f || !!deAntes[st.m] || Date.now() > f.cierre + HORA + 75e3; }; // hay un pronostico nuevo cada hora
function avisos(){
  const f = foto(); if(!f) return;
  if(!hay(st.p)) avisa(deAntes[st.m] ? 'Calculando…' : 'Los plazos de hasta 1 hora se calculan al momento y ahora no están llegando. Se reintenta solo; los de 4 a 24 horas siguen funcionando.', !deAntes[st.m]);
  else if(Date.now() - f.cierre > 3 * HORA) avisa('El servidor todavía no entrega un pronóstico nuevo. Este se hizo ' + cuando(f.cierre), true);
  else if(deAntes[st.m]) avisa('Actualizando… Mientras tanto ves lo guardado a ' + lahora(deAntes[st.m])); else avisa('');
}

/* ------------------------------------------------ grafico ------------------------------------------------ */
const css = v => getComputedStyle(document.documentElement).getPropertyValue(v).trim(), ACC = css('--bc-accent') || '#5b8def', HI = css('--bc-accent-hi') || '#86abff';
const chart = LW.createChart($('#raChart'), { autoSize: true, layout: { background: { color: css('--bc-chart') }, textColor: css('--bc-dim'), fontFamily: "'Space Grotesk',sans-serif", attributionLogo: false },
  grid: { vertLines: { color: 'rgba(43,68,130,.22)' }, horzLines: { color: 'rgba(43,68,130,.22)' } }, rightPriceScale: { borderColor: css('--bc-border') }, crosshair: { mode: LW.CrosshairMode.Normal },
  timeScale: { borderColor: css('--bc-border'), timeVisible: true, secondsVisible: false, rightOffset: 1 }, handleScale: { axisPressedMouseMove: { price: false } },
  localization: { locale: 'es-CO', priceFormatter: v => nf(v, dec(v)), timeFormatter: t => new Date(t * 1000).toLocaleString('es-CO', { day: 'numeric', month: 'short', hour: 'numeric', minute: '2-digit', timeZone: 'UTC' }) } });
// las horas se dibujan en la hora del aparato de quien mira (por eso el timeZone UTC de arriba)
const loc = ms => Math.floor(ms / 1000) - new Date(ms).getTimezoneOffset() * 60;
const velas = chart.addSeries(LW.CandlestickSeries, { upColor: '#00c48c', downColor: '#ff4d72', wickUpColor: '#00c48c', wickDownColor: '#ff4d72', borderVisible: false, priceLineVisible: false,
  lastValueVisible: false, autoscaleInfoProvider: orig => { const r = orig(); if(!r || !r.priceRange || !hay(st.p)) return r; const v = banda().concat(previo() ? previo().bandas[K] : []); r.priceRange.minValue = Math.min(r.priceRange.minValue, ...v); r.priceRange.maxValue = Math.max(r.priceRange.maxValue, ...v); return r; } });
const futuro = chart.addSeries(LW.LineSeries, { lineVisible: false, pointMarkersVisible: false, crosshairMarkerVisible: false, priceLineVisible: false, lastValueVisible: false, autoscaleInfoProvider: () => null });
let abanico = []; // [{ t (tiempo del grafico), b: [piso, techo] }]
/* las velas que ya pasaron dentro del rango anterior van en azul (celeste = subio, azul = bajo); las demas, en verde y rojo */
let barras = [], ventana = null; const SUBE = '#7fd4ff', BAJA = '#3f74ee';
const adentro = b => !!ventana && b.time >= ventana[0] && b.time < ventana[1], tinte = b => { if(!adentro(b)) return b; const c = b.close >= b.open ? SUBE : BAJA; return { ...b, color: c, wickColor: c }; };
function marca(){
  const a = previo(), paso = PLZ[st.p][3], v = a ? [loc(Math.floor(a.de / paso) * paso), loc(a.hasta)] : null; if(String(v) === String(ventana)) return;
  ventana = v; velas.setData(barras.map(tinte));
}
/* abanico: cuanto se puede alejar segun pasan las horas (une los plazos que entrega el servidor) */
function armaAbanico(){
  const f = base(), paso = PLZ[st.p][3], P = f.precio, H = p => p ? PLZ[p][5] : 0, nodos = [null].concat(plazos().filter(p => base(p) === f)), ini = Math.floor(f.cierre / paso) * paso, fin = pred().hasta, out = [];
  const en = (h, l) => { let i = 1; while(i < nodos.length - 1 && H(nodos[i]) < h - 1e-9) i++; const a = H(nodos[i - 1]), b = H(nodos[i]), y = n => n ? Math.log(f.plazos[n].bandas[K][l] / P) : 0, u = (Math.sqrt(h) - Math.sqrt(a)) / (Math.sqrt(b) - Math.sqrt(a)); return P * Math.exp(y(nodos[i - 1]) + u * (y(nodos[i]) - y(nodos[i - 1]))); };
  for(let t = ini; ; t += paso){ const h = Math.max(0, Math.min(PLZ[st.p][5], (t - f.cierre) / HORA)); out.push({ t: loc(t), b: h ? [en(h, 0), en(h, 1)] : [P, P] }); if(t >= fin) break; }
  return out;
}
/* el rango anterior, ¿se cumplio? Los de minutos traen hasta donde llego el precio; los de horas se leen de las velas (y les puede faltar un rato: sigue) */
function resultado(){
  const a = previo(), v = a ? barras.filter(adentro) : []; if(!v.length) return null;
  const [x, y] = a.bandas[K], lo = a.min || Math.min(...v.map(b => b.low)), hi = a.max || Math.max(...v.map(b => b.high)), bien = lo >= x && hi <= y, sigue = bien && !esMin(st.p) && a.hasta > Date.now(), hoy = new Date(a.de).toDateString() === new Date().toDateString(), dia = st.p === '24' && a.de % 864e5 === 0; // dia = va con la vela diaria: de 00:00 a 00:00 UTC (7 p. m. en Colombia)
  return { a, v, x, y, bien, sigue, dia, nombre: dia ? 'Rango del día' : 'Rango de ' + (hoy ? '' : 'ayer a ') + lahora(a.de), dice: sigue ? dia && v.length < 3 ? 'Acaba de empezar' : 'Hasta ahora se cumple' : bien ? 'Se cumplió' : 'No se cumplió' };
}
let refresca = () => {};
velas.attachPrimitive({ attached(p){ refresca = p.requestUpdate; }, detached(){}, updateAllViews(){},
  paneViews: () => [{ zOrder: () => 'bottom', renderer: () => ({ draw(tg){ tg.useMediaCoordinateSpace(({ context: c }) => {
    if(!abanico.length) return; const ts = chart.timeScale(), y = v => velas.priceToCoordinate(v), pts = abanico.map(a => ({ x: ts.timeToCoordinate(a.t), b: a.b.map(y) })).filter(a => a.x != null && a.b.every(v => v != null));
    if(pts.length < 2) return; c.font = "600 12.5px 'Space Grotesk',sans-serif"; const letra = (t, x, y, lado, color) => { c.textAlign = lado; c.fillStyle = color || '#cfd6e8'; c.fillText(t, x, y); };
    const alto = Math.min(pts[pts.length - 1].b[1], previo() ? y(previo().bandas[K][1]) : 1e9) - 16; // los letreros van a la misma altura, por encima de la etiqueta del techo
    // el rango anterior: recuadro del piso al techo, con las velas que ya pasaron adentro
    const R = resultado();
    if(R){ const { a, v: dentro } = R, m = ts.options().barSpacing / 2, x1 = ts.timeToCoordinate(dentro[0].time) - m, x2 = Math.min(ts.timeToCoordinate(dentro[dentro.length - 1].time) + m, Math.max(x1 + m, pts[0].x)), [y1, y2] = [y(a.bandas[K][1]), y(a.bandas[K][0])];
      c.globalAlpha = .1; c.fillStyle = HI; c.fillRect(x1, y1, x2 - x1, y2 - y1); c.globalAlpha = .6; c.strokeStyle = HI; c.lineWidth = 1; c.setLineDash([5, 4]); c.strokeRect(x1, y1, x2 - x1, y2 - y1); c.setLineDash([]); c.globalAlpha = 1; letra(c.measureText(R.nombre).width < x2 - 10 ? R.nombre : R.nombre.split(' a la')[0], x2 - 4, alto - 16, 'right'); letra(R.dice, x2 - 4, alto, 'right', R.sigue ? '' : R.bien ? css('--bc-buy') : css('--bc-sell')); }
    // el rango de ahora en adelante
    c.beginPath(); pts.forEach((a, i) => i ? c.lineTo(a.x, a.b[1]) : c.moveTo(a.x, a.b[1])); for(let i = pts.length - 1; i >= 0; i--) c.lineTo(pts[i].x, pts[i].b[0]); c.closePath(); c.globalAlpha = .24; c.fillStyle = HI; c.fill(); c.globalAlpha = 1;
    c.lineWidth = 2; c.strokeStyle = HI; for(const l of [0, 1]){ c.beginPath(); pts.forEach((a, i) => i ? c.lineTo(a.x, a.b[l]) : c.moveTo(a.x, a.b[l])); c.stroke(); }
    c.setLineDash([4, 4]); c.lineWidth = 1; c.strokeStyle = 'rgba(207,214,232,.45)'; c.beginPath(); c.moveTo(pts[0].x, pts[0].b[0]); c.lineTo(pts[pts.length - 1].x, pts[0].b[0]); c.stroke(); c.setLineDash([]);
    const t = proximos(st.p), x0 = pts[0].x + 8, i = t.indexOf(' '); // en celular no cabe en una linea
    if(c.measureText(t).width < ts.width() - x0 - 6) letra(t, x0, alto, 'left'); else { letra(t.slice(0, i), x0, alto - 16, 'left'); letra(t.slice(i + 1), x0, alto, 'left'); }
  }); } }) }] });
const linea = (o) => velas.createPriceLine(Object.assign({ price: 0, lineWidth: 1, lineStyle: LW.LineStyle.Dotted, axisLabelVisible: true, lineVisible: false }, o));
const lYa = linea({ color: '#f7f6fb', title: 'Precio actual', axisLabelVisible: false }), lTecho = linea({ color: ACC, title: 'Techo' }), lPiso = linea({ color: ACC, title: 'Piso' }); let lTuyo = null;
let claveVelas = '', turno = 0, ultVela = 0;
async function traeVelas(entero){
  const m = st.m, p = st.p, [, , tf, paso, hist] = PLZ[p], clave = m + tf, my = entero ? ++turno : turno;
  try {
    // si la pestaña estuvo escondida se piden todas las velas que faltan (con solo 2 quedaba un hueco sin velas antes del rango)
    const faltan = entero ? 300 : Math.min(300, Math.max(2, Math.ceil((loc(Date.now()) - ultVela) * 1000 / paso) + 1)), r = await RAP.pideJSON(`https://data-api.binance.vision/api/v3/klines?symbol=${MON[m][1]}USDT&interval=${tf}&limit=${faltan}`);
    if(my !== turno || !Array.isArray(r) || !r.length) return;
    const bs = r.map(b => ({ time: loc(+b[0]), open: +b[1], high: +b[2], low: +b[3], close: +b[4] })), u = bs[bs.length - 1];
    if(entero){ const d = dec(u.close); velas.applyOptions({ priceFormat: { type: 'price', precision: d, minMove: +Math.pow(10, -d).toFixed(d) } }); barras = bs; velas.setData(bs.map(tinte)); claveVelas = clave; }
    else if(claveVelas === clave) for(const b of bs) if(b.time >= ultVela){ if(barras.length && barras[barras.length - 1].time === b.time) barras.pop(); barras.push(b); velas.update(tinte(b)); }
    ultVela = u.time; vivo[m] = u.close; lYa.applyOptions({ price: u.close, axisLabelVisible: true }); $('#raGraf').textContent = ''; pintaVivo(); pintaAntes(); if(entero) pintaAbanico(); if(entero || faltan > 4) encuadra();
  } catch(e){ if(entero && my === turno) $('#raGraf').textContent = 'No pude traer las velas. Reintentando…'; }
}
function encuadra(){ if(!hay(st.p) || !abanico.length || claveVelas !== st.m + PLZ[st.p][2]) return; const n = velas.data().length; chart.priceScale('right').applyOptions({ autoScale: true });
  chart.timeScale().setVisibleLogicalRange({ from: n - PLZ[st.p][4] * (innerWidth < 720 ? .55 : 1), to: n + abanico.length + .5 }); }
function pintaAbanico(){
  if(claveVelas !== st.m + PLZ[st.p][2]) return; marca(); pintaAntes(); if(!hay(st.p)){ abanico = []; futuro.setData([]); refresca(); return; }
  abanico = armaAbanico(); futuro.setData(abanico.map(a => ({ time: a.t, value: a.b[0] })));
  const [a, b] = banda(); lTecho.applyOptions({ price: b }); lPiso.applyOptions({ price: a }); lineaTuya(); refresca();
}
function lineaTuya(){ if(lTuyo){ velas.removePriceLine(lTuyo); lTuyo = null; } const x = st.x[st.m]; if(x > 0 && hay(st.p)) lTuyo = linea({ price: x, color: '#d9a54a', title: 'Tu prueba', lineVisible: true, lineStyle: LW.LineStyle.Dashed }); }

/* ------------------------------------------------ textos y tablas ------------------------------------------------ */
/* debajo del grafico: que dijo el rango anterior y si se cumplio, y que es el nuevo */
function pintaAntes(){
  const R = resultado(), e = $('#raAntes'); document.querySelectorAll('.ra-vela').forEach(z => { z.textContent = VELA[PLZ[st.p][2]]; }); $('#raViene').textContent = proximos(st.p); e.hidden = !R; if(!R) return;
  e.innerHTML = `<b>${R.nombre}:</b> ${R.dia ? `va igual que la vela diaria, de ${cuando(R.a.de)} a ${punto(cuando(R.a.hasta))} Dijo` : 'dijo'} que el precio se quedaba entre ${usd(R.x)} y ${usd(R.y)}. Las velas azules son lo que ${R.sigue ? 'ha pasado' : 'pasó'}. <b class="${R.sigue ? '' : R.bien ? 'is-buy' : 'is-sell'}">${R.dice}${R.sigue ? R.dia ? '.</b>' : '</b>, y termina ' + punto(cuando(R.a.hasta)) : R.bien ? '.</b>' : ':</b> el precio se salió. Eso pasa 2 de cada 10 veces.'}`;
}
function pintaVivo(){
  const v = precioYa(); if(!hay(st.p) || !v) return; const [a, b] = banda(), pos = Math.max(0, Math.min(1, (v - a) / (b - a)));
  $('#raVivo').textContent = usd(v); $('#raPunto').style.left = (pos * 100).toFixed(1) + '%';
  $('#raDonde').textContent = v > b ? 'El precio ya pasó el techo de este rango.' : v < a ? 'El precio ya perdió el piso de este rango.' : pos > .85 ? 'Adentro, cerca del techo.' : pos < .15 ? 'Adentro, cerca del piso.' : 'Adentro del rango.';
}
const muestra = (si, est = si) => { document.querySelectorAll('.ra-dato').forEach(e => { e.hidden = !si; }); document.querySelectorAll('.ra-est').forEach(e => { e.hidden = !est; }); }; // sin datos de la moneda no se deja a la vista lo de otra
function pinta(){
  if(!foto()) return; pintaCumple(); if(!hay(st.p)){ muestra(false, true); pintaAbanico(); avisos(); RAP.listo(); return; }
  const f = base(), [a, b] = banda(), P = f.precio, [nombre, sigla] = MON[st.m], c = esCorto(st.p), min = f === corto();
  $('#raFrase').innerHTML = `En <b>${PLZ[st.p][0]}</b>, ${VECES} veces ${nombre} se queda <b>todo el tiempo</b> entre estos dos precios:`;
  $('#raPiso').textContent = usd(a); $('#raTecho').textContent = usd(b); $('#raPisoP').textContent = signo((a / P - 1) * 100, c ? 2 : 1); $('#raTechoP').textContent = signo((b / P - 1) * 100, c ? 2 : 1);
  $('#raPie').textContent = `Calculado a ${lahora(f.cierre)} con ${sigla} en ${usd(P)}. Se renueva cada ${min ? 'minuto' : 'hora'} y vale hasta ${cuando(pred().hasta)}`;
  $('#raOjoC').hidden = !c;
  $('#raTabla').innerHTML = '<thead><tr><th>Plazo</th><th>Piso</th><th>Techo</th><th>Se aleja</th><th>Vale hasta</th></tr></thead><tbody>' + plazos().map(p => { const [x, y] = banda(p), P = base(p).precio; return `<tr data-p="${p}"${p === st.p ? ' class="ra-sel"' : ''}><td><button type="button">${PLZ[p][1]}</button></td><td>${usd(x)}</td><td>${usd(y)}</td><td>± ${nf((y / P - 1) * 100, esCorto(p) ? 2 : 1)} %</td><td>${cuando(pred(p).hasta)}</td></tr>`; }).join('') + '</tbody>';
  pintaVivo(); pintaPrueba(); pintaAbanico(); avisos(); muestra(true); RAP.listo();
}
/* probabilidad de TOCAR un precio: se lee entre los puntos que entrega el servidor */
function toca(p, x){
  const P = base(p).precio, z = pred(p), arr = x > P, g = arr ? z.sube : z.baja, r = foto().reja, d = v => Math.abs(v - P); if(x === P) return 1;
  if(d(x) <= d(g[0])) return 1; if(d(x) >= d(g[g.length - 1])) return 1 - r[r.length - 1];
  let i = 1; while(d(g[i]) < d(x)) i++; const u = d(g[i]) - d(g[i - 1]); return 1 - (r[i - 1] + (r[i] - r[i - 1]) * (u > 0 ? (d(x) - d(g[i - 1])) / u : 0));
}
/* lee el precio como lo escribe la gente. "46.500" o "1.234" pueden ser miles o decimales: vale el que quede mas cerca del precio de la moneda */
const lee = (t, P) => { t = String(t).replace(/[^\d.,]/g, ''); if(!t) return NaN;
  const u = Math.max(t.lastIndexOf('.'), t.lastIndexOf(',')), con = u < 0 ? +t : +(t.slice(0, u).replace(/[.,]/g, '') + '.' + t.slice(u + 1)); if(!/^\d{1,3}([.,]\d{3})+$/.test(t)) return con;
  const miles = +t.replace(/[.,]/g, ''), lejos = v => Math.abs(Math.log(v / P)); return t.split(/[.,]/).length === 2 && P > 0 && con > 0 && lejos(con) < lejos(miles) ? con : miles; };
function pintaPrueba(){
  const f = base(), x = st.x[st.m], caja = $('#raRes'); lineaTuya();
  if(!(x > 0)){ caja.innerHTML = '<p class="bc-dim">Escribe un precio o toca una de las distancias de arriba.</p>'; return; }
  const v = precioYa(), P = f.precio, p = toca(st.p, x), ya = x > P ? v >= x : v <= x;
  const txt = ya ? 'El precio ya está ahí.' : p >= .7 ? 'Muy cerca: lo más normal es que lo toque.' : p >= .57 ? 'Cerca: es más probable que lo toque a que no.' : p >= .43 ? 'Casi cara o sello: lo toca más o menos la mitad de las veces.' : p >= .2 ? 'Queda dentro del movimiento normal: lo puede tocar sin que pase nada raro.' : p >= .05 ? 'Está lejos, pero de vez en cuando llega.' : 'Solo lo tocaría un movimiento fuera de lo común.';
  caja.innerHTML = `<p class="ra-prob"><b>${cien(p)}</b> de cada 100 veces ${MON[st.m][1]} <b>toca ${usd(x)}</b> (${signo((x / P - 1) * 100, Math.abs(x / P - 1) < .01 ? 2 : 1)}) en ${PLZ[st.p][0]}.</p><p class="ra-lec">${txt}</p><div class="ra-barras">` +
    plazos().map(q => { const z = toca(q, x); return `<div class="ra-b${q === st.p ? ' ra-sel' : ''}"><span>${PLZ[q][1]}</span><i><u style="width:${Math.max(1, z * 100).toFixed(1)}%"></u></i><b>${z < .01 ? '&lt;1' : nf(z * 100)}</b></div>`; }).join('') + '</div><p class="bc-dim ra-chico">Veces de cada 100 que lo toca en cada plazo, aunque después se devuelva.</p>';
}
/* pestaña "¿Acertó?": cuantos pronosticos hizo en cada plazo, cuantos acertaron y cuantos no; año por año; y los que va haciendo en vivo */
let de = 'una';
function pintaCumple(){
  const f = foto(), E = f.estudio, V = f.vivo, J = f.juntas, ps = ORDEN.filter(p => E.plazos[p]), anos = [...new Set(ps.flatMap(p => Object.keys(E.plazos[p].anos)))].sort(), k = K, prom = PROM, nombre = MON[st.m][0], tr = p => p === st.p ? ' class="ra-sel"' : '';
  const g = $('#raDe'); g.hidden = !J; g.children[0].textContent = nombre; [...g.children].forEach(b => { const x = b.dataset.v === (J ? de : 'una'); b.setAttribute('aria-checked', String(x)); b.tabIndex = x ? 0 : -1; });
  const O = J && de === 'juntas' ? J : E.plazos, si = p => O[p].si ? O[p].si[k] : Math.round(O[p].n * O[p].ok[k] / 100), fila = (t, n, a, c = '') => `<tr${c}><td>${t}</td><td>${nf(n)}</td><td class="ra-si">${nf(a)}</td><td class="ra-no">${nf(n - a)}</td><td><b>${nf(100 * a / n, 1)}</b></td></tr>`, suma = fn => ps.reduce((z, p) => z + fn(p), 0);
  $('#raProm').innerHTML = `Este rango promete acertar <b>${VECES}</b> veces. Esto fue lo que pasó:`;
  $('#raAcierta').innerHTML = '<thead><tr><th>Plazo</th><th>Pronósticos</th><th>Acertó</th><th>No acertó</th><th>De cada 100</th></tr></thead><tbody>' + ps.map(p => fila(PLZ[p][1], O[p].n, si(p), tr(p))).join('') + fila('Todos', suma(p => O[p].n), suma(si), ' class="ra-tot"') + '</tbody>';
  const mes = t => new Date(t).toLocaleDateString('es', { month: 'long', year: 'numeric', timeZone: 'UTC' });
  $('#raCasos').textContent = (O === J ? 'Hasta 1 hora: un pronóstico cada 7 minutos, desde enero de 2022. De 4 a 24 horas: uno cada hora, desde enero de 2020. Las monedas más nuevas empiezan después.' : `Hasta 1 hora: un pronóstico cada 7 minutos, desde ${mes(E.desdeC)}. De 4 a 24 horas: uno cada hora, desde ${mes(E.desde)}.`) + ' Es una prueba con precios que ya pasaron, y cada pronóstico usa solo lo que se sabía en ese momento. Como son tan seguidos, muchos se cruzan entre sí.';
  $('#raAnosT').textContent = `${nombre}: cuántos acertó de cada 100. Lo prometido es ${nf(prom)}.`;
  $('#raCumple').innerHTML = `<thead><tr><th>Plazo</th>${anos.map(y => `<th>${y}</th>`).join('')}</tr></thead><tbody>` + ps.map(p => `<tr${tr(p)}><td>${PLZ[p][1]}</td>${anos.map(y => { const v = E.plazos[p].anos[y]; return v ? `<td class="${Math.abs(v[k] - prom) > 5 ? 'ra-lejos' : ''}">${nf(v[k])}</td>` : '<td>–</td>'; }).join('')}</tr>`).join('') + '</tbody>';
  $('#raVivoH').textContent = `En vivo: ${nombre}`;
  $('#raVivoT').textContent = V ? `Pronósticos hechos de verdad desde el ${fcorta(esMin(st.p) && V.desdeC || V.desde || V.desdeC)}: uno cada cuarto de hora en los plazos de hasta 1 hora y uno cada hora en los demás. Se califican solos cuando se cumple el plazo. Un solo movimiento fuerte puede dañar varios seguidos: hay que mirarlos con semanas de datos.` : 'El registro en vivo empieza con el próximo pronóstico.';
  $('#raEnVivo').innerHTML = V ? ps.map(p => { const c = V.cuenta[p] || { n: 0, ok: [0, 0, 0, 0] }, u = (V.ult[p] || []).slice(-24);
    return `<div class="ra-v${p === st.p ? ' ra-sel' : ''}"><span>${PLZ[p][1]}</span><b>${c.n ? `${nf(c.ok[k])} de ${nf(c.n)}` : 'esperando'}</b><em>${u.map(z => `<i class="${z[2][k] ? 'si' : 'no'}" title="${cuando(z[0])}: ${z[2][k] ? 'acertó' : 'no acertó'}"></i>`).join('')}</em></div>`; }).join('') : '';
  const u = (V && V.ult[st.p] || []).slice(-12).reverse(); $('#raUltT').textContent = u.length ? `Los últimos de ${PLZ[st.p][1].replace('min', 'minutos')}` : ''; $('#raUlt').parentElement.hidden = !u.length;
  $('#raUlt').innerHTML = '<thead><tr><th>Se hizo</th><th>Precio</th><th>Se movió entre</th><th>¿Acertó?</th></tr></thead><tbody>' + u.map(z => `<tr><td>${cuando(z[0]).replace(/\s([ap])\.\s?m\./, '\u00a0$1.\u00a0m.')}</td><td>${usd(z[1])}</td><td>${usd(z[3])} y ${usd(z[4])}</td><td class="${z[2][k] ? 'ra-si' : 'ra-no'}"><b>${z[2][k] ? 'Sí' : 'No'}</b></td></tr>`).join('') + '</tbody>';
}

/* ------------------------------------------------ controles ------------------------------------------------ */
function grupo(id, clave, val){ const g = $(id); const pon = () => g.querySelectorAll('button').forEach(b => { const s = b.dataset.v === String(st[clave]); b.setAttribute('aria-checked', String(s)); b.tabIndex = s ? 0 : -1; });
  g.addEventListener('click', e => { const b = e.target.closest('button'); if(b) val(b.dataset.v); });
  g.addEventListener('keydown', e => { const d = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0; if(!d) return; e.preventDefault(); const l = [...g.querySelectorAll('button')], n = l[(l.findIndex(b => b.tabIndex === 0) + d + l.length) % l.length]; n.click(); n.focus(); }); pon(); return pon; }
const sel = $('#raMon'); sel.innerHTML = Object.entries(MON).map(([k, [n, c]]) => `<option value="${k}">${n === c ? n : n + ' (' + c + ')'}</option>`).join(''); sel.value = st.m;
sel.addEventListener('change', () => { if(sel.value === st.m) return; st.m = sel.value; fallas = 0; cambio(true, true); });
const pP = grupo('#raPlz', 'p', v => { st.p = v; cambio(claveVelas !== st.m + PLZ[st.p][2]); });
/* distancias rapidas: en minutos el precio se mueve decimas, no enteros */
function chips(){ const l = esCorto(st.p) ? [-.1, -.25, -.5, .1, .25, .5] : PLZ[st.p][5] < 12 ? [-.5, -1, -2, .5, 1, 2] : [-1, -2, -5, 1, 2, 5], k = l.join(); const c = $('#raChips'); if(c.dataset.k === k) return; c.dataset.k = k; c.innerHTML = l.map(d => `<button type="button" data-d="${d}">${d > 0 ? '+' : '−'}${nf(Math.abs(d), Math.abs(d) === .25 ? 2 : Math.abs(d) < 1 ? 1 : 0)} %</button>`).join(''); }
function cambio(nuevas, otra){
  guarda(); pP(); if(nuevas){ claveVelas = ''; abanico = []; barras = []; ventana = null; lYa.applyOptions({ axisLabelVisible: false }); velas.setData([]); futuro.setData([]); ultVela = 0; }
  if(otra){ if(lTuyo){ velas.removePriceLine(lTuyo); lTuyo = null; } if(!datos()){ muestra(false); avisa(`Trayendo el pronóstico de ${MON[st.m][0]}…`); } }
  ponPrecio(); chips(); if(datos()) pinta(); if(nuevas) traeVelas(true); else encuadra(); if(otra) abre(); else if(faltaCorto()) pideCorto();
}
$('#raDe').addEventListener('click', e => { const b = e.target.closest('button'); if(b && foto()){ de = b.dataset.v; pintaCumple(); } });
document.querySelectorAll('.bc-tab').forEach(b => b.addEventListener('click', () => { const t = b.dataset.tab; document.querySelectorAll('.bc-tab').forEach(x => x.setAttribute('aria-selected', String(x === b))); $('#raVRango').hidden = t !== 'rango'; $('#raVAciertos').hidden = t !== 'aciertos'; if(t === 'rango') requestAnimationFrame(encuadra); }));
const inp = $('#raPrecio'), ponPrecio = () => { const x = st.x[st.m]; inp.value = x > 0 ? x.toLocaleString('es-CO', { maximumFractionDigits: 6 }) : ''; };
let espera = 0;
inp.addEventListener('input', () => { clearTimeout(espera); espera = setTimeout(() => { const P = base() && base().precio, x = lee(inp.value, P); st.x[st.m] = x > 0 && P && x > P / 20 && x < P * 20 ? x : 0; guarda(); if(hay(st.p)) pintaPrueba(); }, 250); });
$('#raChips').addEventListener('click', e => { const b = e.target.closest('button'); if(!b || !hay(st.p)) return; const P = base().precio; st.x[st.m] = +(P * (1 + b.dataset.d / 100)).toFixed(P > 1000 ? 0 : dec(P)); guarda(); ponPrecio(); pintaPrueba(); });
$('#raTabla').addEventListener('click', e => { const r = e.target.closest('tr[data-p]'); if(r){ st.p = r.dataset.p; cambio(claveVelas !== st.m + PLZ[st.p][2]); } });

/* ------------------------------------------------ arranque y reloj ------------------------------------------------ */
chips(); ponPrecio(); traeVelas(true); abre();
let pasos = 0;
setInterval(() => {
  if(document.hidden) return; pasos++; traeVelas(!claveVelas);
  if(falta() && pasos % (foto() && !deAntes[st.m] ? 4 : 2) === 0) pide();
}, 10000);
setInterval(() => { if(!document.hidden && datos() && !pidiendo[st.m] && faltaCorto()) pideCorto(); }, 1000); // apenas cierra el minuto
document.addEventListener('visibilitychange', () => { if(!document.hidden){ traeVelas(!claveVelas); if(falta()) pide(); else if(faltaCorto()) pideCorto(); } });
window.RANGO = { get datos(){ return datos(); }, get abanico(){ return abanico; }, get barras(){ return barras; }, get ventana(){ return ventana; }, chart, velas, previo, resultado, proximos, lYa, st, toca, lee, plazos };
})();
