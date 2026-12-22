/* Capa «Medido» (dic-2026) - la usan Marea, Corrientes Cruzadas y Zonas de Carnada (La Guarida).
   Dibuja encima del mapa las posiciones reales que da el servidor. SOLO es visual: no cambia las zonas, ni las tarjetas, ni las tablas.
   Uso: SKCMedido.monta({ chart, series, token, precio, activo, disponible, fecha }). El boton y la nota los crea ella misma;
   si el servidor no la ofrece, no aparece nada. */
(function(){
'use strict';
const SRV = 'https://skillcash-marea.juanchodigital86.workers.dev', STORE = 'skc-capa-medido-v1', REFRESCO = 60e3, VIEJO = 20 * 60e3, C = '#2fe6c8', GRUPOS = [1, 2, 4, 5, 10, 20, 40, 50, 100, 200, 400];
const nf0 = new Intl.NumberFormat('es-CO', { maximumFractionDigits: 0 }), nf1 = new Intl.NumberFormat('es-CO', { minimumFractionDigits: 1, maximumFractionDigits: 1 });
const fM = m => m >= 100 ? '$' + nf0.format(m) + ' M' : m >= 1 ? '$' + nf1.format(m) + ' M' : m >= 0.001 ? '$' + nf0.format(m * 1e3) + ' mil' : '$0';
const pos = n => nf0.format(n) + (n === 1 ? ' posición' : ' posiciones');

function monta(o){
  const { chart, series } = o;
  let on = true, d = null, api = null, cargando = false, ultimo = 0, falla = false, hay = false, cursor = null;
  try { on = localStorage.getItem(STORE) !== '0'; } catch(e){}

  /* boton y nota */
  const btn = document.createElement('button'), nota = document.createElement('p');
  btn.type = 'button'; btn.className = 'bc-btn cm-btn'; btn.id = 'cmBtn'; btn.hidden = true; btn.innerHTML = '<i></i>Medido';
  btn.title = 'Mostrar u ocultar las posiciones reales encima del mapa';
  document.querySelector('.zc-botones').prepend(btn);
  nota.className = 'cm-nota'; nota.id = 'cmNota'; nota.hidden = true;
  document.querySelector('.zc-mapa-wrap .zc-leyenda').after(nota);
  btn.addEventListener('click', () => { on = !on; try { localStorage.setItem(STORE, on ? '1' : '0'); } catch(e){} pinta(); if(on && Date.now() - ultimo >= REFRESCO) trae(); });

  const sirve = () => o.disponible(), viva = () => d && Date.now() - d.at < VIEJO;
  /* filas que se dibujan: longs por debajo del precio y shorts por encima; lo que el precio en vivo ya cruzo no se muestra */
  function filas(g){
    const P0 = d.precio, P = o.precio() || P0, m = new Map();
    for(const f of d.filas){
      const p = f[0] * d.bf, lado = p + d.bf / 2 < P0 ? 'l' : 's';
      if(lado === 'l' ? p + d.bf / 2 >= P : p + d.bf / 2 <= P) continue;
      const k = Math.floor(f[0] / g), id = k + lado; let e = m.get(id); if(!e){ e = { pl: k * g * d.bf, ph: (k + 1) * g * d.bf, lado, v: 0, n: 0 }; m.set(id, e); }
      e.v += f[1]; e.n += f[2];
    }
    return Array.from(m.values()).filter(e => e.v > 0);
  }
  function pinta(){
    const ok = hay && sirve();
    btn.hidden = !ok; btn.setAttribute('aria-pressed', String(on)); nota.hidden = !(ok && on);
    if(ok && on){
      if(!d) nota.innerHTML = '<i></i><span><b>Medido</b> · El robot todavía está juntando las posiciones. Vuelve a mirar en unos minutos.</span>';
      else if(!viva()) nota.innerHTML = '<i></i><span><b>Medido</b> · No hay datos recientes de las posiciones reales, por eso no se dibujan.</span>';
      else { const s = { l: 0, s: 0, nl: 0, ns: 0 }; for(const f of filas(1)){ s[f.lado] += f.v; s['n' + f.lado] += f.n; }
        nota.innerHTML = `<i></i><span><b>Medido</b> · Posiciones reales que se liquidarían si el precio llega: <b>shorts arriba ${fM(s.s)}</b> (${pos(s.ns)}) · <b>longs abajo ${fM(s.l)}</b> (${pos(s.nl)}) · ${o.fecha(d.at)}${falla ? ' (no se pudo actualizar)' : ''} · ` +
          'Son una parte del mercado, no todo. Es solo para mirar: no cambia las zonas de este mapa.</span>'; }
    }
    if(api && api.requestUpdate) api.requestUpdate();
  }
  async function trae(){
    if(cargando || !sirve()) return; cargando = true; ultimo = Date.now();
    const ac = new AbortController(), t = setTimeout(() => ac.abort(), 20000);
    try {
      const tok = await o.token(); if(!tok) return;
      const r = await fetch(SRV + '/medido', { method: 'POST', signal: ac.signal, cache: 'no-store', headers: { Authorization: 'Bearer ' + tok, 'Content-Type': 'application/json' }, body: '{}' });
      const j = await r.json().catch(() => ({}));
      if(r.ok && j.ok && Array.isArray(j.filas) && j.bf > 0){ d = { at: j.at, precio: j.precio, bf: j.bf, filas: j.filas }; hay = true; falla = false; }
      else if(j.error === 'preparando'){ hay = true; falla = true; }
      else falla = true;
    } catch(e){ falla = true; } finally { clearTimeout(t); cargando = false; pinta(); }
  }

  /* dibujo: barras desde el borde izquierdo (el perfil del mapa va a la derecha) y una linea fina en las mas grandes de cada lado */
  function dibuja(c, W, H){
    if(!on || !viva() || !sirve() || !o.activo()) return;
    const pT = series.coordinateToPrice(0), pB = series.coordinateToPrice(H), P = o.precio() || d.precio; if(pT == null || pB == null) return;
    const y0 = series.priceToCoordinate(P), y1 = series.priceToCoordinate(P + d.bf); if(y0 == null || y1 == null) return;
    const px = Math.abs(y0 - y1) || 0.01, g = GRUPOS.find(x => x * px >= 3) || GRUPOS[GRUPOS.length - 1];
    const fs = filas(g).filter(f => f.ph >= pB && f.pl <= pT); if(!fs.length) return;
    const ancho = W * (W < 560 ? 0.24 : 0.17), mx = fs.reduce((a, f) => Math.max(a, f.v), 0), Y = p => series.priceToCoordinate(p);
    c.save();
    const s = c.createLinearGradient(0, 0, ancho * 1.25, 0); s.addColorStop(0, 'rgba(6,10,22,.72)'); s.addColorStop(0.7, 'rgba(6,10,22,.42)'); s.addColorStop(1, 'rgba(6,10,22,0)'); c.fillStyle = s; c.fillRect(0, 0, ancho * 1.25, H);
    const wd = f => Math.max(2, f.v / mx * ancho), caja1 = (txt, x, y, fuerte) => { c.font = `600 ${fuerte ? 12 : 11}px 'Space Grotesk', sans-serif`; const tw = c.measureText(txt).width; x = Math.min(x, W - tw - 12);
      c.fillStyle = 'rgba(6,10,22,.86)'; c.fillRect(x, y - 9, tw + 10, 18); c.fillStyle = fuerte ? '#fff' : C; c.textBaseline = 'middle'; c.fillText(txt, x + 5, y + 0.5); };
    for(const f of fs){ const a = Y(f.ph), b = Y(f.pl); if(a == null || b == null) continue; const h = Math.max(1, b - a - (b - a > 4 ? 1 : 0)), w = wd(f);
      c.globalAlpha = 0.45 + 0.5 * f.v / mx; c.fillStyle = C; c.fillRect(0, a, w, h); c.globalAlpha = 1; c.fillStyle = '#c9fff4'; c.fillRect(w - 1.5, a, 1.5, h); }
    const sel = cursor && cursor.x < W * 0.7 ? fs.find(f => cursor.p >= f.pl && cursor.p < f.ph) : null, ys = []; if(sel) ys.push(Y((sel.pl + sel.ph) / 2));
    for(const lado of ['s', 'l']) for(const f of fs.filter(x => x.lado === lado).sort((a, b) => b.v - a.v).slice(0, 2)){
      const y = Y((f.pl + f.ph) / 2); if(y == null || y < 0 || y > H) continue;
      c.strokeStyle = C; c.globalAlpha = 0.5; c.lineWidth = 1; c.setLineDash([2, 5]); c.beginPath(); c.moveTo(wd(f), y); c.lineTo(W, y); c.stroke(); c.setLineDash([]); c.globalAlpha = 1;
      if(y < 40 || y > H - 12 || ys.some(q => Math.abs(q - y) < 19)) continue; // arriba va la leyenda de la vela
      ys.push(y); caja1(fM(f.v), wd(f) + 4, y); }
    if(sel){ const y = Y((sel.pl + sel.ph) / 2); c.strokeStyle = '#fff'; c.lineWidth = 1; c.strokeRect(0.5, Y(sel.ph) - 0.5, wd(sel), Math.max(3, Y(sel.pl) - Y(sel.ph)));
      caja1(`Medido · ${sel.lado === 's' ? 'shorts' : 'longs'} ${fM(sel.v)}${sel.n ? ' · ' + pos(sel.n) : ''}`, wd(sel) + 4, y, true); }
    c.restore();
  }
  const r = { draw(t){ t.useMediaCoordinateSpace(({ context: c, mediaSize }) => dibuja(c, mediaSize.width, mediaSize.height)); } }, v = { renderer: () => r, zOrder: () => 'top' };
  series.attachPrimitive({ attached(p){ api = p; }, detached(){ api = null; }, paneViews(){ return [v]; }, updateAllViews(){} });
  chart.subscribeCrosshairMove(p => { const y = p.point ? series.coordinateToPrice(p.point.y) : null, antes = cursor; cursor = y == null ? null : { x: p.point.x, p: y }; if((cursor || antes) && on && d && api && api.requestUpdate) api.requestUpdate(); });

  trae();
  setInterval(() => { if(document.visibilityState !== 'visible' || !sirve()) return; if((on || !hay) && Date.now() - ultimo >= (hay ? REFRESCO : 5 * REFRESCO)) trae(); }, 5000);
  return { cambio(){ pinta(); if(sirve() && Date.now() - ultimo >= REFRESCO) trae(); }, estado: () => ({ on, hay, falla, filas: d ? d.filas.length : 0 }) };
}
window.SKCMedido = { monta };
})();
