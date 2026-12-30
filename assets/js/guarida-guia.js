/* Recorrido de "cómo se usa" de las herramientas de La Guarida (30-dic-2026, pedido de Juan): la primera vez que alguien abre una, le va señalando cada
   parte con su explicación y un botón Siguiente. Se repite con el botón "¿Cómo se usa?". Sale una sola vez por navegador (la clave `k` de cada una).
   - Herramienta nueva que salga del Laboratorio: sumarla a GUIAS y cargar este archivo en su página. Un paso = [qué señala, título, texto]; "a ^ b" = la caja b donde está a.
     Un paso que no se ve en esa pantalla se salta solo. `lista`: lo que ya tiene que verse para empezar (sin datos no sale, y tampoco se da por visto).
   - Los textos dicen QUÉ es cada cosa y cómo se usa, nunca cómo se calcula. No cambia nada de lo que la persona tenía puesto.
   - Dentro de un recuadro del Panel no sale. Tampoco le sale solo a un navegador robot (el vigilante y las pruebas): ver scripts/test_guia_guarida.js.
   Gráfico Pro tiene la suya (grafico-pro/guia.js), que no oscurece el gráfico. */
(function(){
'use strict';
if(window.SKCGuia) return;
const GUIAS = {
  lectura: { k: 'skc-guia-lectura', ruta: 'lectura-del-mercado', raiz: 'main', lista: '#lmAssets button', pasos: [
    ['.lm-barra', 'Escoge la moneda', 'Toca la que quieras y cambia todo lo de abajo. En los aros de cada logo, <b class="gg-v">verde</b> es para arriba y <b class="gg-r">rojo</b> para abajo. Con <b>Buscar cripto</b> sumas cualquier otra y quitas las que no te interesen: la barra queda como tú la dejes.'],
    ['.lm-hero', 'Los dos medidores', 'La aguja te dice si la moneda viene para arriba, para abajo o sin rumbo claro. Un medidor es de <b>estos días</b> y el otro de <b>estas semanas</b>. La frase te lo resume.'],
    ['#lmPistas ^ .vm-card', 'Las 5 pistas', 'Con ellas se mueve la aguja. Cada una dice si apunta para arriba, para abajo o para ningún lado. Con <b>Días</b> y <b>Semanas</b> cambias el plazo.'],
    ['#lmHist ^ .lm-fila', 'Cómo venía', 'El precio pintado con lo que decía la lectura cada día: verde para arriba, rojo para abajo y gris sin rumbo claro. La torta cuenta cuántos días hubo de cada una.'],
    ['#lmMar ^ .lm-fila', 'Cómo está el precio', 'Qué tanto se está moviendo, si está cerca del piso o del techo del mes, y qué pasó otras veces que la lectura decía lo mismo.'],
    ['#lmNoticias ^ .vm-card', 'Noticias fuertes', 'Las de Estados Unidos que pueden mover el precio de golpe, y cuánto falta para la próxima. Recuerda: todo esto te ayuda a ubicarte, no es una señal de compra ni de venta.'],
  ] },
  rango: { k: 'skc-guia-rango', ruta: 'rango-esperado', raiz: 'main', lista: '.ra-hoy', antes: '[data-tab="rango"]', pasos: [
    ['#raMon ^ .ra-mon', 'Escoge la moneda', 'Todo lo que ves abajo es de la moneda que pongas aquí.'],
    ['#raPlz', '¿Cuánto tiempo hacia adelante?', 'Desde los próximos 3 minutos hasta las próximas 24 horas. Entre más tiempo, más ancho el rango, porque el precio alcanza a moverse más.'],
    ['.ra-hoy', 'El piso y el techo', '8 de cada 10 veces, el precio se queda todo ese tiempo entre estos dos precios. El punto es dónde está ahora. <b>No dice si va a subir o a bajar.</b>'],
    ['#raChart ^ .vm-card', 'Míralo en el gráfico', 'La parte sombreada de la derecha es lo que viene: hasta dónde puede llegar. El recuadro punteado es el rango anterior, para que veas si se cumplió.'],
    ['#raPrecio ^ .vm-card', 'Prueba un precio', 'Escribe un precio, o toca una de las distancias, y te dice qué tan probable es que lo toque.'],
    ['#raTabla ^ .vm-card', 'Todos los plazos juntos', 'El piso y el techo de cada plazo en una sola tabla. Toca una fila para verla en grande.'],
    ['[data-tab="aciertos"]', '¿Y sí acierta?', 'Aquí lo compruebas: cuántas veces se ha cumplido el rango, año por año y en vivo.'],
  ] },
  trampas: { k: 'skc-guia-trampas', ruta: 'trampas-del-oceano', raiz: 'main', lista: '#trAhora', antes: '[data-tab="trampas"]', pasos: [
    ['.tr-act', 'Escoge qué mirar', 'Oro, Nasdaq, S&amp;P 500 y 100 criptos. Con la lupa los buscas por nombre, y con la estrella dejas fijos los tuyos.'],
    ['#trTfs', 'De cuánto es cada vela', 'En <b>4H</b>, cada vela dura 4 horas. El semáforo mira las velas del tamaño que escojas aquí.'],
    ['#trAhora', 'El semáforo', 'Cuando una vela cierra por encima del techo o por debajo del piso, se prende una luz: <b class="gg-r">roja</b>, probable trampa; <b class="gg-a">amarilla</b>, dudosa; <b class="gg-v">verde</b>, probablemente no es trampa. Si titila, la vela no ha cerrado y todavía puede cambiar.'],
    ['.tr-regla-card', '¿Dónde cierra la vela?', 'La etiqueta blanca es el precio de ahora. Mira qué luz saldría según el precio donde cierre. <b>7 de 10</b> quiere decir que 7 de cada 10 veces terminó en trampa.'],
    ['.tr-chart-card', 'El gráfico', 'Las mismas zonas de color, adelante del precio. Las luces de antes quedan marcadas con ✕ si terminaron en trampa y con ✓ si no. Con los botones de arriba prendes o apagas cada cosa.'],
    ['#trUltCard', 'Cómo terminaron', 'Las últimas luces y en qué acabó cada una. Toca una y te lleva a esa vela en el gráfico.'],
    ['.bc-tabs', 'Hay más para ver', '<b>¿Dónde engañan más?</b> te compara todos los activos. <b>En observación</b> te muestra cómo les va a las luces verdes. Es una ayuda para no caer en trampas, no una señal de compra ni de venta.'],
  ] },
  barreras: { k: 'skc-guia-barreras', ruta: 'barreras-de-coral', raiz: 'main', lista: '#bcFoot > *', pasos: [
    ['#bcAssets', 'Escoge la moneda', 'Toca aquí y elige la que quieras ver.'],
    ['#bcTfs', 'De cuánto es cada vela', 'Desde 5 minutos hasta 1 semana. En las más cortas, los recuadros cambian más seguido.'],
    ['#bcChart', 'Los recuadros', '<b class="gg-v">Verde</b> es un piso: el precio bajó hasta ahí y rebotó. <b class="gg-r">Rojo</b> es un techo: subió hasta ahí y lo devolvieron. Con borde punteado, la zona se rompió y ahora hace el papel contrario. Más toques, zona más conocida.'],
    ['#bcFoot', 'El resumen', 'Cuántos pisos y techos hay ahora. Es un mapa de dónde podría frenar el precio, no una señal de compra ni de venta: cualquier zona se puede romper.'],
    ['#bcSettingsBtn', 'A tu gusto', 'Cambia los colores, el tamaño del texto o muestra también las zonas que ya se rompieron.'],
  ] },
  panel: { k: 'skc-guia-panel', ruta: 'panel-guarida', raiz: 'main', lista: '#pgTabs > *', pasos: [
    ['#pgTabs', 'Tus paneles', 'Aquí juntas varias herramientas en una sola pantalla. Puedes tener varios paneles: con <b>+</b> creas otro y con el lápiz le cambias el nombre.'],
    ['#pgAdd', 'Agrega herramientas', 'Toca aquí y escoge cualquiera de La Guarida. Queda metida en tu panel.'],
    ['.pg-w-head', 'Muévelas', 'Arrastra una herramienta desde esta barra y suéltala donde quieras.'],
    ['.pg-grid .ui-resizable-se', 'Cámbiales el tamaño', 'Arrastra desde esta esquina para agrandarla o achicarla. Todo se guarda solo.'],
    ['[data-recarga] ^ .pg-w-head', 'Los botones de cada una', 'Con la flecha en círculo la vuelves a cargar, con el cuadrito la abres en grande y con la <b>✕</b> la quitas del panel.'],
  ] },
  olfato: { k: 'skc-olfato-recorrido-v1', ruta: 'olfato', raiz: '.of-app', lista: '#ofShareBtn:not([disabled])', sinBoton: 1, pasos: [ // ese botón se prende cuando ya hay datos; el de la guía está en la ayuda "?" de su cabecera
    ['#ofRead', '🦈 La lectura del cazador', 'Aquí te resumo en palabras cómo está el mercado ahora mismo. Si solo tienes 10 segundos, lee esto.'],
    ['.of-pulse', '🌡️ La temperatura', 'El RSI promedio de tus activos: <b class="gg-r">rojo</b> = caliente (subieron mucho), <b class="gg-v">verde</b> = frío (cayeron mucho). Toca una temporalidad para cambiarla.'],
    ['#ofCoinsBtn', '🎯 ¿Qué quieres olfatear?', 'Elige el grupo: las criptos más grandes, acciones, índices, oro… o arma tu propia lista con “Elegir a mano”.'],
    ['#ofBoard', '📡 El radar', 'Cada columna es una temporalidad y muestra solo las monedas en zona extrema. <b>Toca una tarjeta</b> para ver su detalle, probar una regla con el pasado o crearle una alerta.'],
    ['#ofMore', '🔎 Análisis a fondo', 'Cuando quieras más: el historial de la temperatura, las narrativas (memes, IA, RWA…), la memoria del tiburón y la bitácora de cruces.'],
    ['#ofAlertsBtn', '🔔 Tus alertas', 'Aquí ves todas las alertas que creaste. Te aviso mientras esta página esté abierta, aunque estés en otra pestaña.'],
  ] },
  bitacora: { k: 'skc-guia-bitacora', raiz: '#journalPageView', lista: '.jr-tabs', antes: '.jr-tab[data-tab="resumen"]', sinBoton: 1, pasos: [ // vive en la página principal: la llama journal.js, que también pone su botón
    ['.jr-head [data-act="new"]', 'Anota una operación', 'Escribe el par, a cuánto entraste, a cuánto saliste y cuánto ganaste o perdiste. También puedes apuntar por qué entraste y cómo te sentías.'],
    ['.jr-tab[data-tab="ajustes"]', 'O deja que lleguen solas', 'Conecta tu cuenta de Bitunix y las operaciones de futuros que cierres llegan aquí sin que las escribas.'],
    ['.jr-filters', 'Escoge qué ver', 'Las fechas que te interesan y, si quieres, solo un par, solo long o short, o solo las ganadoras. Los números de abajo cambian con eso.'],
    ['.jr-hero, #jrPane .jr-big', 'Cuánto llevas', 'Lo que has ganado o perdido en esas fechas, con las comisiones ya descontadas. Más abajo salen tu porcentaje de aciertos, tu mejor y tu peor operación y tus rachas.'],
    ['.jr-tabs', 'Míralo de varias formas', '<b>Operaciones</b> es la lista completa. <b>Calendario</b> te muestra cada día en verde o en rojo. <b>Análisis</b> te dice con qué par, qué día y a qué hora te va mejor.'],
    ['.jr-tabs .jr-help', '¿No entiendes una palabra?', 'Toca cualquiera de estas bolitas y te la explico en español sencillo.'],
  ] },
};

const CSS = `
.gg{--gg-luz:#4fd1ff;--gg-caja:linear-gradient(170deg,#13224a,#0f1c3b);--gg-tit:#f7f6fb;--gg-txt:#d6dcec;--gg-bot:#5b8def;--gg-bot-t:#06102a;position:fixed;inset:0;z-index:10000}
.gg-sitio{--gg-luz:var(--sb-glow);--gg-caja:var(--caja,var(--bg2));--gg-tit:var(--white);--gg-txt:var(--muted2);--gg-bot:var(--white);--gg-bot-t:var(--bg)}
.gg-hueco{position:fixed;border-radius:14px;pointer-events:none;box-shadow:0 0 0 2px var(--gg-luz),0 0 22px 2px color-mix(in srgb,var(--gg-luz) 45%,transparent),0 0 0 9999px rgba(3,5,12,.72);transition:left .25s,top .25s,width .25s,height .25s}
.gg-nota{position:fixed;box-sizing:border-box;width:min(340px,calc(100vw - 16px));max-height:calc(100vh - 16px);overflow:auto;padding:14px 16px 12px;border-radius:16px;border:1px solid color-mix(in srgb,var(--gg-luz) 35%,transparent);background:var(--gg-caja);color:var(--gg-txt);box-shadow:0 22px 50px rgba(0,0,0,.55);text-align:left;animation:gg-sale .2s}
.gg-nota small{display:block;color:var(--gg-luz);font-size:11px;font-weight:700;letter-spacing:.08em;text-transform:uppercase}
.gg-nota h3{margin:4px 0 6px;font-size:17px;line-height:1.25;font-weight:700;color:var(--gg-tit)}
.gg-nota p{margin:0;font-size:14px;line-height:1.55;color:var(--gg-txt)}
.gg-nota p b{color:var(--gg-tit)} .gg-nota p .gg-v{color:#00e5a0} .gg-nota p .gg-r{color:#ff5c85} .gg-nota p .gg-a{color:#ffc247}
:root[data-tono="claro"] .gg-nota p .gg-v{color:#087a4c} :root[data-tono="claro"] .gg-nota p .gg-r{color:#c2183f}
.gg-pie{display:flex;align-items:center;gap:6px;margin-top:12px}
.gg-pie button{min-height:38px;padding:8px 10px;border:0;border-radius:10px;background:none;color:var(--gg-txt);font:inherit;font-size:13.5px;font-weight:600;cursor:pointer}
.gg-pie button:first-child{margin-right:auto;padding-left:0;font-weight:400;text-decoration:underline;text-underline-offset:3px}
.gg-pie .gg-sigue{padding:8px 15px;background:var(--gg-bot);color:var(--gg-bot-t);font-weight:700}
.gg-pie button:focus-visible,.gg-abre:focus-visible{outline:2px solid var(--gg-luz,#4fd1ff);outline-offset:2px}
.gg-abre{display:inline-flex;align-items:center;gap:6px;flex:none;height:32px;margin-left:auto;padding:0 11px;border-radius:8px;border:1px solid var(--bc-border-2,rgba(255,255,255,.2));background:transparent;color:var(--bc-text-2,#c9d3ea);font:inherit;font-size:13px;white-space:nowrap;cursor:pointer}
.gg-abre:hover{color:#fff;background:var(--bc-surface,rgba(255,255,255,.06))}
.gg-abre svg{width:16px;height:16px;flex:none}
.bc-tabs ~ .gg-abre,.bc-gear ~ .gg-abre,.zc-sub ~ .gg-abre{margin-left:0}
@media (max-width:1180px){ .gg-abre{width:32px;padding:0;justify-content:center} .gg-abre span{display:none} }
@media (max-width:1000px){ .bc-top .zc-sub ~ .gg-abre{margin-left:auto} }
@media (max-width:820px){ .bc-top .bc-tabs ~ .gg-abre{margin-left:auto} .gg-pie button{min-height:42px} }
@media (max-width:380px){ .bc-top{gap:6px} }
@keyframes gg-sale{from{opacity:0;transform:translateY(5px)}}
@media (prefers-reduced-motion:reduce){ .gg-hueco{transition:none} .gg-nota{animation:none} }`;

const ve = e => { if(!e) return null; const r = e.getBoundingClientRect(); return r.width > 2 && r.height > 2 ? r : null; };
const visto = k => { try { return !!localStorage.getItem(k); } catch(e){ return true; } };
// lo que señala un paso; se busca cada vez porque algunas herramientas vuelven a pintar sus partes
function parte(s){ const [a, b] = s.split(' ^ '); for(const e of document.querySelectorAll(a)){ const x = b ? e.closest(b) : e; if(ve(x)) return x; } return null; }

let G = null, pasos = [], i = 0, capa = null, hueco, nota, antes = null, reloj = 0;
function coloca(){
  if(!capa) return;
  if(!parte(G.raiz)){ cierra(false); return; } // salió de la herramienta (atrás del navegador)
  const e = parte(pasos[i][0]); if(!e) return;
  const r = e.getBoundingClientRect(), W = innerWidth, H = innerHeight, m = 8, s = 12, w = nota.offsetWidth, h = nota.offsetHeight, entre = (v, max) => Math.max(m, Math.min(v, max - m));
  const x1 = Math.max(4, r.left - 6), x2 = Math.min(W - 4, r.right + 6); let y1 = Math.max(4, r.top - 6), y2 = Math.min(H - 4, r.bottom + 6);
  let x = entre((x1 + x2 - w) / 2, W - w), y = entre((y1 + y2 - h) / 2, H - h);
  if(y2 + s + h <= H - m) y = y2 + s;
  else if(y1 - s - h >= m) y = y1 - s - h;
  else if(x2 + s + w <= W - m) x = x2 + s;
  else if(x1 - s - w >= m) x = x1 - s - w;
  else if(y1 < H - h - 110){ y = H - h - m; y2 = y - s; } // no cabe por ningún lado: abajo, y se señala lo que queda a la vista
  else { y = m; y1 = y + h + s; }
  Object.assign(hueco.style, { left: x1 + 'px', top: y1 + 'px', width: x2 - x1 + 'px', height: Math.max(0, y2 - y1) + 'px' }); Object.assign(nota.style, { left: x + 'px', top: y + 'px' });
}
function pinta(){
  const [s, t, txt] = pasos[i], e = parte(s), fin = i === pasos.length - 1;
  nota.innerHTML = '<small>' + (i + 1) + ' de ' + pasos.length + '</small><h3 id="ggT">' + t + '</h3><p id="ggP">' + txt + '</p><div class="gg-pie">' + (fin ? '<span style="margin-right:auto"></span>' : '<button type="button" data-g="x">Saltar</button>') +
    (i ? '<button type="button" data-g="a">← Atrás</button>' : '') + '<button type="button" class="gg-sigue" data-g="s">' + (fin ? '¡Listo!' : 'Siguiente →') + '</button></div>';
  nota.style.animation = 'none'; void nota.offsetWidth; nota.style.animation = '';
  if(e){
    if(e.scrollLeft) e.scrollLeft = 0; // una fila de pestañas corrida hacia un lado se muestra desde el principio
    const r = e.getBoundingClientRect(), h = nota.offsetHeight, alto = r.height + h + 60 > innerHeight;
    if(r.top < 60 || r.bottom > innerHeight - 20 || r.left < 0 || r.right > innerWidth || (alto && r.top > 200)){ const a = e.style.scrollMarginTop; e.style.scrollMarginTop = '16px'; e.scrollIntoView({ block: alto ? 'start' : 'center', inline: 'nearest', behavior: 'instant' }); e.style.scrollMarginTop = a; }
  }
  coloca(); nota.querySelector('[data-g="s"]').focus({ preventScroll: true });
}
function ve_a(n){ if(n >= pasos.length) cierra(true); else if(n >= 0){ i = n; pinta(); } }
function cierra(ya){
  if(!capa) return; capa.remove(); capa = null; clearInterval(reloj);
  removeEventListener('resize', coloca); removeEventListener('scroll', coloca, true); document.removeEventListener('keydown', tecla, true);
  if(ya !== false) try { localStorage.setItem(G.k, '1'); } catch(e){}
  if(antes && antes.isConnected && antes !== document.body) antes.focus({ preventScroll: true });
}
function tecla(e){
  if(e.key === 'Escape') cierra(true); else if(e.key === 'ArrowRight') ve_a(i + 1); else if(e.key === 'ArrowLeft') ve_a(i - 1);
  else if(e.key === 'Tab'){ const b = [...nota.querySelectorAll('button')], n = b.indexOf(document.activeElement); b[(n + (e.shiftKey ? -1 : 1) + b.length) % b.length].focus({ preventScroll: true }); }
  else return; // Enter y espacio: el botón que tiene el foco
  e.preventDefault(); e.stopImmediatePropagation();
}
function estilo(){ if(document.getElementById('ggCSS')) return; const s = document.createElement('style'); s.id = 'ggCSS'; s.textContent = CSS; document.head.appendChild(s); }
function abre(id){
  const g = GUIAS[id || aqui]; if(!g || capa) return false;
  const v = g.antes && document.querySelector(g.antes); if(v && v.getAttribute('aria-selected') !== 'true' && !v.classList.contains('on')) v.click(); // los pasos son de la primera pestaña
  const p = g.pasos.filter(x => parte(x[0])); if(!p.length) return false;
  estilo(); G = g; pasos = p; i = 0; antes = document.activeElement;
  capa = document.createElement('div'); capa.className = 'gg' + (g === GUIAS.bitacora ? ' gg-sitio' : ''); capa.innerHTML = '<div class="gg-hueco"></div><div class="gg-nota" role="dialog" aria-modal="true" aria-labelledby="ggT" aria-describedby="ggP"></div>';
  [hueco, nota] = capa.children; document.body.appendChild(capa);
  capa.addEventListener('click', e => { e.stopPropagation(); const b = e.target.closest('[data-g]'); if(b) b.dataset.g === 'x' ? cierra(true) : ve_a(i + (b.dataset.g === 's' ? 1 : -1)); else if(!nota.contains(e.target)) ve_a(i + 1); });
  document.addEventListener('keydown', tecla, true); addEventListener('resize', coloca); addEventListener('scroll', coloca, { passive: true, capture: true });
  pinta(); reloj = setInterval(coloca, 200); // los datos siguen llegando y mueven las cosas de sitio
  return true;
}

/* la primera vez: espera a que la herramienta tenga sus datos a la vista y a que no haya nada abierto encima */
let espera = 0;
function inicia(id){
  const g = GUIAS[id]; clearInterval(espera); if(!g || window.top !== window || navigator.webdriver || visto(g.k)) return;
  let bien = 0, n = 0;
  espera = setInterval(() => {
    if(capa || ++n > 300){ clearInterval(espera); return; }
    const raiz = parte(g.raiz), c = document.elementFromPoint(innerWidth / 2, innerHeight / 2);
    bien = !document.hidden && raiz && raiz.contains(c) && parte(g.lista) ? bien + 1 : 0;
    if(bien >= 3){ clearInterval(espera); if(!visto(g.k)) abre(id); }
  }, 400);
}

const ruta = location.pathname.replace(/\.html$/, '').split('/').pop(), aqui = Object.keys(GUIAS).find(k => GUIAS[k].ruta === ruta);
window.SKCGuia = { abre, cierra, inicia, GUIAS };
if(!aqui || window.top !== window) return; // en el Panel de La Guarida cada herramienta va en un recuadro: ahí no sale
const top = document.querySelector('.bc-top');
if(top && !GUIAS[aqui].sinBoton){
  estilo(); const b = document.createElement('button'); b.type = 'button'; b.className = 'gg-abre'; b.title = '¿Cómo se usa?';
  b.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M9.5 9.5a2.5 2.5 0 1 1 3.5 2.3c-.6.3-1 .9-1 1.6"/><path d="M12 17v.01"/></svg><span>¿Cómo se usa?</span>';
  b.setAttribute('aria-label', '¿Cómo se usa?'); b.addEventListener('click', () => abre(aqui)); top.appendChild(b);
}
inicia(aqui);
})();
