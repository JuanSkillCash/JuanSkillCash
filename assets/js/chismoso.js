/* El chismoso (dic-2026, pedido de Juan): si algo le falla a quien está mirando la página, se le cuenta al servidor del
   vigía, que le escribe a Juan por Telegram. NO cambia nada de la página y NO manda datos personales: solo qué falló, en
   qué página y qué navegador era. Nunca la cuenta, montos, ni lo que la persona escribe (las direcciones van sin parámetros).
   Va de PRIMERO entre los scripts de cada página, para alcanzar a ver lo que falle en los demás. Cuenta:
     js       un error en NUESTRO código (lo de extensiones del navegador se ignora)
     archivo  un .js, .css o imagen nuestra que no cargó
     servidor uno de nuestros servidores contestó con error 5xx
     dato     una fuente que falla varias veces seguidas mientras el resto del internet de la persona sí funciona
     grafico  un gráfico que lleva más de un minuto en error o "cargando" a la vista
     blanca   la página salió en blanco
   Cuántas personas hacen falta para avisar lo decide el servidor. Los navegadores automáticos (pruebas, robots) no cuentan nada. */
(function(){
'use strict';
if(window.SKCChismoso) return;
var A = 'https://skillcash-vigia.juanchodigital86.workers.dev/reporte', UA = navigator.userAgent || '', prueba = false, D = document, L = location;
try { prueba = localStorage.getItem('skc-chismoso-prueba') === '1'; } catch(e){}
if(!prueba && (L.hostname !== 'juanskillcash.com' || navigator.webdriver || /bot|crawl|spider|headless|lighthouse|preview|vigia/i.test(UA))) return;

var dichos = {}, van = 0, saliendo = false;
// número al azar que cambia cada día: solo sirve para saber si le pasó a una persona o a varias
function persona(){
  var d = new Date().toISOString().slice(0, 10), g, n = Math.random().toString(36).slice(2, 12) + 'x0';
  try { g = JSON.parse(localStorage.getItem('skc-chismoso') || '{}'); if(g.d === d && g.s) return g.s; localStorage.setItem('skc-chismoso', JSON.stringify({ d: d, s: n })); } catch(e){}
  return n;
}
function navegador(){
  var m = /(Edg|OPR|SamsungBrowser|Firefox|FxiOS|CriOS|Chrome|Version)\/(\d+)/.exec(UA) || [], n = { Edg: 'Edge', OPR: 'Opera', SamsungBrowser: 'Samsung', FxiOS: 'Firefox', CriOS: 'Chrome', Version: 'Safari' };
  return (n[m[1]] || m[1] || 'otro') + ' ' + (m[2] || '') + (/iPhone|iPad/.test(UA) ? ' · iPhone' : /Android/.test(UA) ? ' · Android' : ' · computador');
}
function cuenta(t, m){
  m = String(m).slice(0, 260);
  if(dichos[t + m] || van >= 6) return; // cada cosa una vez, y máximo 6 por visita
  dichos[t + m] = 1; van++;
  var s = JSON.stringify({ t: t, m: m, p: L.pathname, s: persona(), n: navegador() });
  try { if(navigator.sendBeacon && navigator.sendBeacon(A, s)) return; } catch(e){}
  try { pedir.call(window, A, { method: 'POST', body: s, keepalive: true }).catch(function(){}); } catch(e){}
}
var corto = function(u){ return String(u || '').replace(L.origin, '').replace(/[?#].*$/, ''); };
var nuestro = function(u){ return String(u || '').indexOf(L.origin + '/') === 0; };
var AJENO = /(chrome|moz|safari(-web)?|webkit-masked-url)[\w-]*extension|webkit-masked-url|userscript|<anonymous>:|gtag|evaluat/i;
var RED = /failed to fetch|networkerror|load failed|network request failed|aborted|abort|the operation was|timeout|timed out|sin respuesta|cancel+ed|conexi[oó]n|HTTP \d/i; // eso lo cuenta "dato"
var RUIDO = /^script error|resizeobserver|quotaexceeded|the play\(\) request|notallowederror|securityerror|not allowed|access is denied|insecure|indexeddb|idb|database|extension context/i;

function error(msg, archivo, linea, col, pila){
  msg = String(msg || '').replace(/^Uncaught\s+/, ''); pila = String(pila || '');
  if(!msg || saliendo || RUIDO.test(msg) || RED.test(msg) || AJENO.test(pila) || AJENO.test(archivo || '')) return;
  if(!archivo){ var m = pila.match(/(https?:\/\/[^\s)]+?):(\d+)(?::(\d+))?/); if(m){ archivo = m[1]; linea = m[2]; col = m[3]; } }
  if(!nuestro(archivo)) return;
  cuenta('js', msg.slice(0, 180) + ' (' + (corto(archivo).split('/').pop() || 'la página') + ':' + (linea || '?') + ')');
}
addEventListener('error', function(e){
  var x = e.target;
  if(x && x !== window && x.tagName){
    var u = x.currentSrc || x.src || x.href; if(!u || saliendo || !navigator.onLine || !/\.\w{2,5}$/.test(corto(u))) return; // <img src=""> apunta a la propia pagina
    if(nuestro(u) || /cdn\.jsdelivr\.net/.test(u)) setTimeout(function(){ if(!saliendo && navigator.onLine) cuenta('archivo', corto(u)); }, 1500);
    return;
  }
  error(e.message, e.filename, e.lineno, e.colno, e.error && e.error.stack);
}, true);
addEventListener('unhandledrejection', function(e){
  var r = e.reason; if(!r || r.name === 'AbortError') return;
  error(r.name && r.message ? r.name + ': ' + r.message : r.message || (typeof r === 'string' ? r : ''), '', 0, 0, r.stack);
});
addEventListener('pagehide', function(){ saliendo = true; });
addEventListener('pageshow', function(){ saliendo = false; });

/* ---- pedidos: solo se MIRA cómo terminan; quien los hizo recibe exactamente lo mismo ---- */
var pedir = window.fetch, hosts = {}, ultimoBien = 0;
var CASA = /\.juanchodigital86\.workers\.dev$|\.supabase\.co$/;
function termino(u, bien, status){
  var h = u.host, now = Date.now(), x = hosts[h] || (hosts[h] = { n: 0, desde: 0 });
  if(bien){ x.n = 0; ultimoBien = now; x.bien = now; return; }
  if(saliendo || D.hidden || !navigator.onLine) return;
  if(status >= 500 && CASA.test(h)) return cuenta('servidor', status + ' en ' + h.split('.')[0].replace(/^nbv\w+/, 'base de datos') + u.pathname.replace(/[0-9a-f-]{20,}|\d{3,}/gi, '#'));
  if(!x.n++) x.desde = now;
  // tres seguidas durante más de 40 s, y mientras tanto otra dirección sí contestó: no es el internet de la persona
  if(x.n >= 3 && now - x.desde > 40000 && now - ultimoBien < 60000) cuenta('dato', h + (status ? ' (error ' + status + ')' : ' (no contesta)'));
}
if(pedir) window.fetch = function(a){
  var p = pedir.apply(this, arguments);
  try {
    var u = new URL(typeof a === 'string' ? a : a && a.url || String(a), L.href), t0 = Date.now();
    if(u.protocol === 'https:' && u.href !== A) p.then(function(r){ termino(u, r.status < 500 && r.status !== 429, r.status); },
      function(e){ if(!(e && e.name === 'AbortError' && Date.now() - t0 < 9000)) termino(u, false, 0); }); // un pedido cancelado a propósito no es una falla
  } catch(e){}
  return p;
};

/* ---- gráficos pegados (los avisos de error y de carga de los indicadores terminan en Error / Loading) ---- */
var pegados = {};
function graficos(){
  if(D.hidden || saliendo || !navigator.onLine) return;
  var now = Date.now(), vistos = {};
  D.querySelectorAll('.indic-panel [id$="Error"], .indic-panel [id$="Loading"], .gp-retry').forEach(function(e){
    if(e.offsetParent === null) return;
    var c = e.closest('.indic-panel'), k = c ? c.getAttribute('data-indic') + (/Error$/.test(e.id) ? ' (error)' : ' (se quedó cargando)') : 'Gráfico Pro (error)';
    vistos[k] = 1;
    if(!pegados[k]) pegados[k] = now; else if(now - pegados[k] > 60000) cuenta('grafico', k);
  });
  for(var k in pegados) if(!vistos[k]) delete pegados[k];
}
setInterval(graficos, 10000);
addEventListener('load', function(){ setTimeout(function(){ if(!saliendo && !D.hidden && D.body && (D.body.innerText || '').trim().length < 40) cuenta('blanca', 'sin texto 12 s después de cargar'); }, 12000); });
window.SKCChismoso = { cuenta: cuenta };
})();
