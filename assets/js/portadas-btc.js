/* Pestana "Bitcoin y las portadas" de /herramientas/portadas (25-dic-2026, pedido de Juan): UN solo grafico semanal de Bitcoin con todas las
   portadas de cripto juntas. Cada una sale en miniatura con una flecha hacia la semana en que se publico. Se baja al abrir la pestana (portadas.js).
   Las portadas salen de assets/portadas/indice.json (tipo "cripto"): al sumar una, aparece aqui sola. Las semanas ya cerradas estan en
   assets/portadas/btc-semanal.json (scripts/btc_semanal.py) y lo que falta hasta hoy se pide en vivo. Ver docs/portadas.md */
(function(){
const DIA = 864e5, SEM = 7 * DIA, NS = 'http://www.w3.org/2000/svg';
const PLAZOS = [[4, '1 mes'], [13, '3 meses'], [26, '6 meses'], [52, '1 año']];
const MES = ['ene','feb','mar','abr','may','jun','jul','ago','sep','oct','nov','dic'];
const dolar = v => '$' + v.toLocaleString('es-CO', { maximumFractionDigits: v < 10 ? 2 : 0 });
const pct = v => { const n = Math.round(v * 100); return (n < 0 ? '−' : n > 0 ? '+' : '') + Math.abs(n) + '\u00a0%'; };
const dia = t => { const d = new Date(t); return d.getUTCDate() + ' ' + MES[d.getUTCMonth()] + ' ' + d.getUTCFullYear(); };
const tono = v => v < 0 ? 'baja' : 'sube';

/* ---------- precio ---------- */
const lee = async (url, ms) => { const r = await skcFetch(url, null, ms); if(!r.ok) throw new Error(url + ' ' + r.status); return r.json(); };
async function nuevas(desde, cierre){ // de la ultima semana guardada hasta hoy; la ultima vela es la de esta semana, que sigue abierta
  try{
    const k = await lee('https://api.binance.com/api/v3/klines?symbol=BTCUSDT&interval=1w&limit=1000&startTime=' + desde, 8000);
    if(k.length && k[0][0] === desde) return k.map(x => [+x[1], +x[2], +x[3], +x[4]]);
  }catch(e){ /* en algunos paises Binance no responde: se arma con el precio diario de Coin Metrics */ }
  const d = (await lee('https://community-api.coinmetrics.io/v4/timeseries/asset-metrics?assets=btc&metrics=PriceUSD&frequency=1d&page_size=10000&paging_from=start&start_time=' + new Date(desde).toISOString().slice(0, 10), 15000)).data, v = [];
  d.forEach(r => {
    const i = Math.floor((Date.parse(r.time.slice(0, 10)) - desde) / SEM), p = +r.PriceUSD;
    if(!v[i]) v[i] = [i ? v[i - 1][3] : cierre, p, p, p];
    v[i][1] = Math.max(v[i][1], v[i][0], p); v[i][2] = Math.min(v[i][2], v[i][0], p); v[i][3] = p;
  });
  return v;
}

window.skcPortadasBtc = async function(caja, op){ // op = { indice, esc, I, mini, corta, quieto, LW, analisis }
  const { esc, I, LW } = op, base = await lee('/assets/portadas/btc-semanal.json', 15000), inicio = Date.parse(base.inicio), velas = base.velas.slice();
  let alDia = true;
  try{ velas.push(...await nuevas(inicio + velas.length * SEM, velas[velas.length - 1][3])); }catch(e){ alDia = false; }
  const lunes = i => inicio + i * SEM, ultima = velas.length - 1, abierta = lunes(ultima + 1) > Date.now(), cerradas = velas.length - (abierta ? 1 : 0), hoy = velas[ultima][3];
  const todas = op.indice.filter(x => x.tipo === 'cripto' && /^\d{4}-\d\d-\d\d$/.test(x.id)).sort((a, b) => a.id < b.id ? -1 : 1).map(x => {
    const i = Math.floor((Date.parse(x.id) - inicio) / SEM);
    if(i < 0 || i > ultima) return { x, i: -1 };
    const c = velas[i][3], ano = velas.slice(i + 1, i + 53), fin = i + 52 < cerradas;
    return { x, i, c, r: PLAZOS.map(([n]) => i + n < cerradas ? velas[i + n][3] / c - 1 : null), fin, tag: fin ? velas[i + 52][3] / c - 1 : i < ultima ? hoy / c - 1 : null,
      alto: ano.length ? Math.max(...ano.map(v => v[1])) : null, bajo: ano.length ? Math.min(...ano.map(v => v[2])) : null };
  });
  const P = todas.filter(p => p.i >= 0);
  let sel = null;

  /* ---------- armado ---------- */
  const conAno = P.filter(p => p.fin), arriba = conAno.filter(p => p.tag >= 0).length, abajo = conAno.length - arriba;
  const celda = (p, k) => '<span class="pt-btc-n ' + (p.r[k] === null ? '' : tono(p.r[k])) + '" data-l="' + PLAZOS[k][1] + '">' + (p.r[k] === null ? '<small>Falta</small>' : pct(p.r[k])) + '</span>';
  caja.innerHTML = '<section class="skc-plate pt-bloque pt-btc"><h3 class="pt-h">Qué hizo Bitcoin después de cada portada</h3>' +
      '<p class="pt-sub">Cada flecha marca la semana en que salió la portada. El porcentaje es cuánto había cambiado el precio un año después. Toca una portada para acercarla.</p>' +
      '<div class="pt-btc-g"><div class="pt-btc-dice" aria-live="polite"></div>' +
      '<div class="pt-btc-marco"><div class="pt-btc-graf" role="img" aria-label="Precio semanal de Bitcoin con las portadas marcadas"></div><svg class="pt-btc-capa" aria-hidden="true"></svg><div class="pt-btc-tapas">' +
        P.map((p, k) => '<button type="button" class="pt-btc-tapa" data-btc="' + k + '" aria-label="' + esc(p.x.titulo + ', ' + p.x.fecha + (p.tag === null ? '' : '. ' + (p.fin ? 'Un año después: ' : 'Hasta hoy: ') + pct(p.tag))) + '"><img src="' + esc(op.mini(p.x)) + '" alt="" decoding="async">' +
          (p.tag === null ? '' : '<b class="' + tono(p.tag) + '">' + (p.fin ? '' : 'hoy ') + pct(p.tag) + '</b>') + '</button>').join('') + '</div></div>' +
      '<div class="pt-btc-mandos"><button type="button" class="pt-b pt-btc-ver" data-btc-m="analisis" hidden>Ver su análisis</button><button type="button" class="pt-b pt-btc-todas" data-btc-m="todas" hidden>' + I.todo + '<span>Ver todas</span></button>' +
      '<button type="button" class="pt-b" data-btc-m="ant" aria-label="Portada anterior">' + I.ant + '</button><button type="button" class="pt-b" data-btc-m="sig" aria-label="Portada siguiente">' + I.sig + '</button></div></div></section>' +
    '<section class="skc-plate pt-bloque"><h3 class="pt-h">Todas las portadas, una al lado de la otra</h3><p class="pt-sub">' +
      (conAno.length ? 'Un año después, Bitcoin estaba más arriba en ' + arriba + ' y más abajo en ' + abajo + '. Son muy pocas portadas para sacar una regla: sirve para pensar, no es una señal.' : '') + '</p>' +
      '<div class="pt-btc-tabla"><div class="pt-btc-fila es-cab" aria-hidden="true"><span></span><span>Portada</span><span>Esa semana</span>' + PLAZOS.map(p => '<span>' + p[1] + ' después</span>').join('') + '</div>' +
      todas.slice().reverse().map(p => p.i < 0
        ? '<div class="pt-btc-fila es-antes"><img src="' + esc(op.mini(p.x)) + '" alt="" loading="lazy"><span class="pt-btc-t"><b>' + esc(p.x.titulo) + '</b><i>' + esc(op.corta(p.x.fecha)) + '</i></span><span class="pt-btc-nada">' + (p.x.id < '2009' ? 'Bitcoin no existía: nació en enero de 2009.' : 'No tenemos el precio de esa semana.') + '</span></div>'
        : '<button type="button" class="pt-btc-fila" data-btc="' + P.indexOf(p) + '" data-fila="1"><img src="' + esc(op.mini(p.x)) + '" alt="" loading="lazy"><span class="pt-btc-t"><b>' + esc(p.x.titulo) + '</b><i>' + esc(op.corta(p.x.fecha)) + '</i></span><span class="pt-btc-p" data-l="Esa semana">' + dolar(p.c) + '</span>' + PLAZOS.map((_, k) => celda(p, k)).join('') + '</button>').join('') + '</div></section>' +
    '<p class="pt-pie">El precio de cada portada es el cierre de la semana en que salió (de lunes a domingo), y desde ahí se cuentan los meses. ' + (alDia ? '' : 'No se pudo traer lo más nuevo: el precio llega hasta la semana del ' + dia(lunes(ultima)) + '. ') +
      'Precio: Binance desde agosto de 2017; antes de eso, el cierre de cada día según Coin Metrics, por eso esas velas tienen las mechas más cortas. Gráfico hecho con Lightweight Charts™ de <a href="https://www.tradingview.com/" target="_blank" rel="noopener noreferrer">TradingView</a>. No es un consejo de inversión. Portadas © The Economist, mostradas para comentarlas; SkillCash no tiene relación con la revista.</p>';
  const q = s => caja.querySelector(s), graf = q('.pt-btc-graf'), capa = q('.pt-btc-capa'), dice = q('.pt-btc-dice'), tapas = [...caja.querySelectorAll('.pt-btc-tapa')];

  /* ---------- grafico ---------- */
  const lienzo = document.createElement('canvas').getContext('2d', { willReadFrequently: true });
  const color = (css, a) => { // el grafico no entiende var() ni color-mix(): se resuelve a rgba
    const s = document.createElement('i'); s.style.color = css; caja.appendChild(s); lienzo.clearRect(0, 0, 1, 1); lienzo.fillStyle = getComputedStyle(s).color; s.remove();
    lienzo.fillRect(0, 0, 1, 1); const d = lienzo.getImageData(0, 0, 1, 1).data; return 'rgba(' + d[0] + ',' + d[1] + ',' + d[2] + ',' + (a === undefined ? 1 : a) + ')';
  };
  const tinta = () => ({ layout: { background: { type: 'solid', color: color('var(--pt-caja)') }, textColor: color('var(--muted2)') }, grid: { vertLines: { color: color('var(--accent)', .07) }, horzLines: { color: color('var(--accent)', .1) } },
    crosshair: { vertLine: { color: color('var(--accent)', .6), labelBackgroundColor: color('color-mix(in srgb,var(--accent) 60%,#0b1024)') }, horzLine: { color: color('var(--accent)', .6), labelBackgroundColor: color('color-mix(in srgb,var(--accent) 60%,#0b1024)') } } });
  const tintaVelas = () => { const v = color('var(--green)'), r = color('var(--red)'); return { upColor: v, wickUpColor: v, borderUpColor: v, downColor: r, wickDownColor: r, borderDownColor: r }; };
  const fechas = cerca => (t, tipo) => { const d = new Date(t * 1000); return tipo === 0 ? String(d.getUTCFullYear()) : !cerca ? '' : tipo === 1 ? MES[d.getUTCMonth()] + ' ' + d.getUTCFullYear() : d.getUTCDate() + ' ' + MES[d.getUTCMonth()]; }; // con todo a la vista, solo los años
  const g = LW.createChart(graf, { autoSize: true, ...tinta(), rightPriceScale: { mode: LW.PriceScaleMode.Logarithmic, borderVisible: false, entireTextOnly: true }, timeScale: { borderVisible: false, minBarSpacing: .2, fixLeftEdge: true,
    tickMarkFormatter: fechas(false) },
    handleScroll: { vertTouchDrag: false }, localization: { priceFormatter: dolar, timeFormatter: t => 'Semana del ' + dia(t * 1000) } });
  g.applyOptions({ layout: { fontFamily: getComputedStyle(caja).fontFamily, fontSize: 12, attributionLogo: false } });
  const serie = g.addSeries(LW.CandlestickSeries, { ...tintaVelas(), priceLineVisible: false, priceFormat: { type: 'custom', formatter: dolar, minMove: .01 } });
  serie.setData(velas.map((v, i) => ({ time: lunes(i) / 1000, open: v[0], high: v[1], low: v[2], close: v[3] })));
  const ts = g.timeScale();

  /* ---------- portadas y flechas encima del grafico ---------- */
  const nuevo = (t, at, txt) => { const e = document.createElementNS(NS, t); for(const k in at) e.setAttribute(k, at[k]); if(txt) e.textContent = txt; return e; };
  function reparte(xs, paso, a, b){ // las separa lo justo para que no se tapen, sin cambiar el orden (asi las flechas no se cruzan)
    if(xs.length * paso > b - a) paso = (b - a) / xs.length;
    const gr = xs.map(x => ({ n: 1, s: x }));
    const borde = z => { const m = (z.n - 1) * paso / 2; return Math.min(b - paso / 2 - m, Math.max(a + paso / 2 + m, z.s / z.n)); };
    for(let i = 1; i < gr.length;){ // junta los grupos que se pisan y centra cada grupo en sus semanas
      if(borde(gr[i]) - borde(gr[i - 1]) < (gr[i].n + gr[i - 1].n) * paso / 2 - .01){ gr[i - 1].n += gr[i].n; gr[i - 1].s += gr[i].s; gr.splice(i, 1); if(i > 1) i--; } else i++;
    }
    return gr.flatMap(z => Array.from({ length: z.n }, (_, k) => borde(z) + (k - (z.n - 1) / 2) * paso));
  }
  let margen = '', pend = 0;
  function coloca(){
    pend = 0;
    const W = ts.width(), H = graf.clientHeight - ts.height(), r = ts.getVisibleLogicalRange();
    if(!W || H < 50 || !r) return;
    const cerca = r.to - r.from < 260, m = cerca ? 'c' : 'l';
    if(m !== margen){ margen = m; g.priceScale('right').applyOptions({ scaleMargins: cerca ? { top: .07, bottom: .33 } : { top: .06, bottom: .1 } }); ts.applyOptions({ tickMarkFormatter: fechas(cerca) }); return pide(); } // de cerca, abajo queda libre para las portadas
    const tw = tapas[0].offsetWidth, th = tapas[0].offsetHeight, y = v => serie.priceToCoordinate(v);
    const v = P.map((p, k) => ({ p, k, x: ts.logicalToCoordinate(p.i), alto: y(velas[p.i][1]), bajo: y(velas[p.i][2]) })).filter(o => o.x > 0 && o.x < W && o.alto !== null);
    v.forEach(o => { o.abajo = cerca || H - o.bajo >= o.alto; });
    [true, false].forEach(l => { const f = v.filter(o => o.abajo === l), c = reparte(f.map(o => o.x), tw + 8, 4, W - 4); f.forEach((o, i) => { o.cx = c[i]; }); });
    capa.setAttribute('viewBox', '0 0 ' + W + ' ' + H); capa.style.width = W + 'px'; capa.style.height = H + 'px'; capa.replaceChildren();
    tapas.forEach((t, k) => { t.hidden = !v.some(o => o.k === k); });
    if(sel !== null){ // el ano que siguio y el precio que tenia al salir
      const p = P[sel], a = ts.logicalToCoordinate(p.i), b = ts.logicalToCoordinate(Math.min(p.i + 52, ultima)), yc = y(p.c);
      capa.append(nuevo('rect', { x: a, y: 0, width: Math.max(0, b - a), height: H, class: 'pt-btc-ano' }));
      if(yc !== null) capa.append(nuevo('path', { d: 'M' + a + ' ' + yc + 'H' + b, class: 'pt-btc-nivel' }));
      if(b - a > 110) capa.append(nuevo('text', { x: a + 9, y: 19, class: 'pt-btc-letra' }, p.fin ? 'El año siguiente' : 'Desde que salió'));
    }
    v.forEach(o => {
      const t = tapas[o.k], arr = o.abajo ? H - th - 6 : 6, y0 = o.abajo ? arr - 3 : arr + th + 3, y1 = o.abajo ? o.bajo + 7 : o.alto - 7, s = o.abajo ? 1 : -1;
      t.style.transform = 'translate(' + (o.cx - tw / 2).toFixed(1) + 'px,' + arr.toFixed(1) + 'px)'; t.classList.toggle('es-arriba', !o.abajo);
      const apaga = sel !== null && sel !== o.k ? ' apagada' : ''; t.classList.toggle('apagada', !!apaga); t.classList.toggle('on', sel === o.k);
      if((y0 - y1) * s < 12) return; // la portada ya esta pegada a su vela
      const med = (y0 + y1 + 9 * s) / 2, d = 'M' + o.cx.toFixed(1) + ' ' + y0.toFixed(1) + 'C' + o.cx.toFixed(1) + ' ' + med.toFixed(1) + ' ' + o.x.toFixed(1) + ' ' + med.toFixed(1) + ' ' + o.x.toFixed(1) + ' ' + (y1 + 9 * s).toFixed(1);
      const gr = nuevo('g', { class: 'pt-btc-flecha' + apaga });
      gr.append(nuevo('path', { d, class: 'halo' }), nuevo('path', { d, class: 'raya' }), nuevo('path', { d: 'M' + o.x + ' ' + y1 + 'l-6 ' + 11 * s + 'h12z', class: 'punta' }));
      capa.append(gr);
    });
  }
  const pide = () => { if(!pend) pend = requestAnimationFrame(coloca); };
  serie.attachPrimitive({ updateAllViews: pide }); // avisa cada vez que el grafico se redibuja: moverlo, acercarlo, cambiar de tamano o estirar la escala

  /* ---------- una portada o todas ---------- */
  let viaje = 0;
  function mira(a, b){ // acerca o aleja con un movimiento corto, para no perder el hilo de donde queda
    cancelAnimationFrame(viaje); viaje = 0;
    const de = ts.getVisibleLogicalRange();
    if(!de || op.quieto()) return ts.setVisibleLogicalRange({ from: a, to: b });
    const t0 = performance.now(), paso = t => { const u = Math.min(1, (t - t0) / 650), k = 1 - Math.pow(1 - u, 3); ts.setVisibleLogicalRange({ from: de.from + (a - de.from) * k, to: de.to + (b - de.to) * k }); viaje = u < 1 ? requestAnimationFrame(paso) : 0; };
    viaje = requestAnimationFrame(paso);
  }
  const texto = (a, b) => { dice.innerHTML = '<b>' + a + '</b><span>' + b + '</span>'; };
  function cabecera(){
    if(sel === null) return texto('Bitcoin, vela semanal', (alDia ? 'Hoy está en ' : 'Último precio: ') + dolar(hoy));
    const p = P[sel];
    texto(esc(p.x.titulo) + ' <i>' + esc(op.corta(p.x.fecha)) + '</i>', 'Esa semana cerró en ' + dolar(p.c) + '. ' + (p.alto === null ? '' : (p.fin ? 'El año siguiente' : 'Desde entonces') + ': máximo ' + dolar(p.alto) + ' y mínimo ' + dolar(p.bajo) + '.'));
  }
  const tramo = () => { if(sel === null) return [0, ultima + velas.length * .015]; const i = P[sel].i; return [Math.max(0, i - (graf.clientWidth < 600 ? 12 : 26)), i + 58]; };
  function elige(k){
    sel = k; suyo = false; cabecera();
    caja.querySelectorAll('.pt-btc-fila[data-btc]').forEach(f => f.setAttribute('aria-pressed', String(+f.dataset.btc === k && k !== null)));
    serie.applyOptions({ lastValueVisible: k === null }); // de cerca, la ultima vela que se ve no es el precio de hoy
    q('[data-btc-m="todas"]').hidden = q('[data-btc-m="analisis"]').hidden = k === null;
    mira(...tramo()); pide();
  }
  caja.addEventListener('click', e => {
    const b = e.target.closest('button'); if(!b) return;
    const m = b.dataset.btcM;
    if(b.dataset.btc !== undefined){
      const k = +b.dataset.btc; elige(k === sel ? null : k);
      if(b.dataset.fila) q('.pt-btc').scrollIntoView({ behavior: op.quieto() ? 'auto' : 'smooth', block: 'start' });
    }
    else if(m === 'todas') elige(null);
    else if(m === 'analisis') op.analisis(P[sel].x.id);
    else if(m) elige(sel === null ? (m === 'sig' ? 0 : P.length - 1) : (sel + (m === 'sig' ? 1 : -1) + P.length) % P.length);
  });
  g.subscribeCrosshairMove(e => {
    const v = e.time && e.seriesData.get(serie);
    if(!v) return cabecera();
    const sem = 'Semana del ' + dia(e.time * 1000);
    texto(sel === null ? sem : esc(P[sel].x.titulo), (sel === null ? 'Abrió en ' : sem + ': abrió en ') + dolar(v.open) + ' y ' + (abierta && e.time === lunes(ultima) / 1000 ? 'va en ' : 'cerró en ') + dolar(v.close) + ' (' + pct(v.close / v.open - 1) + ')');
  });
  let tema = ''; const miraTema = () => { const s = getComputedStyle(document.documentElement), t = s.getPropertyValue('--bg') + s.getPropertyValue('--accent'); if(t === tema) return; tema = t; g.applyOptions(tinta()); serie.applyOptions(tintaVelas()); };
  miraTema(); new MutationObserver(miraTema).observe(document.documentElement, { attributes: true, attributeFilter: ['style', 'data-tono'] }); // "Color del sitio"
  // se reacomoda al girar el celular o esconder el menu, y tambien si la escala de precios se ensancha (le quita semanas al borde derecho).
  // Lo segundo no, si la persona ya movio el grafico a su gusto
  let ancho = 0, suyo = false;
  const acomoda = () => {
    const w = graf.clientWidth; if(!w || (w === ancho && (suyo || viaje))) return;
    if(w !== ancho){ ancho = w; cancelAnimationFrame(viaje); viaje = 0; suyo = false; }
    const [from, to] = tramo(); ts.setVisibleLogicalRange({ from, to }); pide();
  };
  ts.subscribeSizeChange(() => requestAnimationFrame(acomoda)); requestAnimationFrame(acomoda);
  ['pointerdown', 'wheel', 'touchstart'].forEach(t => graf.addEventListener(t, () => { suyo = true; cancelAnimationFrame(viaje); viaje = 0; }, { passive: true, capture: true }));
  cabecera();
};
})();
