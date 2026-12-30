/* Grafico Pro - MIS OPERACIONES (29-dic-2026, pedido de Juan): las operaciones de la Bitacora dibujadas sobre las velas del
   activo abierto (entrada, salida y cuanto dejaron) y su lista en el panel de la derecha. Solo se leen: aqui no se crea ni se
   cambia nada de la Bitacora. Cada persona ve unicamente las suyas (tabla trade_journal_trades con su sesion y RLS).
   Los precios son los de la operacion real; si el grafico es de otro exchange pueden quedar un poco fuera de la vela.
   Depende de GPApp (app.js: cuenta, goTo) y GPPanel (panel.js). */
(function(){
'use strict';
const A = window.GPApp, P = window.GPPanel; if(!A || !P) return;
const $ = s => document.querySelector(s), esc = A.escapeHtml, state = A.state, U = window.GPDibujos.util;
const box = $('#gpOpsBody'); if(!box) return;
const CAMPOS = 'id,symbol,side,status,leverage,margin,qty,entry_price,exit_price,stop_loss,take_profit,pnl,fees,funding,opened_at,closed_at', TOPE = 4000, VIEJO = 60e3;
let ops = null, cuando = 0, pidiendo = null, falla = false, filtro = 'activo', serie = null, pide = () => {}, zonas = [], marcada = null;

/* 1000PEPE, kPEPE y PEPE son la misma moneda con el precio multiplicado: [moneda, por cuanto] */
function moneda(s){ s = String(s || '').toUpperCase(); const m = /^(1000000|10000|1000|1M)([A-Z].*)$/.exec(s); return m ? [m[2], m[1] === '1M' ? 1e6 : +m[1]] : [s, 1]; }
const quitaPar = s => String(s || '').toUpperCase().replace(/[-_/]/g, '').replace(/(\.P|PERP|SWAP)$/, '').replace(/(USDT|USDC|USD|FDUSD)$/, '');
const num = v => v == null || v === '' || !isFinite(+v) ? null : +v;
function normal(r){
  const [base, x] = moneda(quitaPar(r.symbol)), t = v => v ? Math.floor(new Date(v).getTime() / 1000) : null;
  return { id: r.id, sym: String(r.symbol || '').toUpperCase(), base, x, largo: r.side === 'long', abierta: r.status === 'open', lev: num(r.leverage), qty: num(r.qty), margen: num(r.margin),
    e: num(r.entry_price), s: num(r.exit_price), sl: num(r.stop_loss), tp: num(r.take_profit), neto: r.pnl == null ? null : (num(r.pnl) || 0) - (num(r.fees) || 0) + (num(r.funding) || 0), t0: t(r.opened_at), t1: t(r.closed_at) };
}
async function trae(forzar){
  const c = A.cuenta; if(!c || c.estado !== 'ok') return;
  if(pidiendo || !forzar && ops && Date.now() - cuando < VIEJO) return pidiendo;
  pidiendo = (async () => {
    try {
      let desde = null;
      const cfg = await c.sb.from('trade_journal_settings').select('journal_start_date').eq('user_id', c.uid).maybeSingle(); // "empezar de cero desde": igual que en la Bitacora
      if(cfg.data && cfg.data.journal_start_date) desde = cfg.data.journal_start_date + 'T00:00:00';
      const all = [];
      for(let i = 0; i < TOPE; i += 1000){
        let q = c.sb.from('trade_journal_trades').select(CAMPOS).eq('user_id', c.uid).order('opened_at', { ascending: false }).range(i, i + 999);
        if(desde) q = q.gte('opened_at', new Date(desde).toISOString());
        const { data, error } = await q; if(error) throw error;
        all.push(...(data || [])); if(!data || data.length < 1000) break;
      }
      ops = all.map(normal).filter(o => o.t0 && o.e > 0); cuando = Date.now(); falla = false;
    } catch(e){ falla = true; console.warn('Gráfico Pro: operaciones', e && e.message || e); }
    pidiendo = null; pinta(); pide(); A.leyenda();
  })();
  return pidiendo;
}
/* las del activo abierto, con el precio puesto en la escala de este grafico */
function delActivo(){
  if(!ops) return [];
  const id = state.symbol, p = A.parseSymbolId(id); if(!p || p.adapter.dataKind) return [];
  let b = String(A.baseOf(id) || ''); const k = /^k[A-Z]/.test(b); const [base, x] = k ? [b.slice(1), 1000] : moneda(b);
  return ops.filter(o => o.base === base).map(o => x === o.x ? o : Object.assign({}, o, { e: o.e * x / o.x, s: o.s && o.s * x / o.x, sl: o.sl && o.sl * x / o.x, tp: o.tp && o.tp * x / o.x }));
}
const activa = () => state.opsOn !== false;
/* fila "Mis operaciones" de la leyenda (app.js): cuantas hay en este activo y si se estan viendo. Se llama con cada movimiento del mouse: guarda la cuenta */
let cta = {};
function leyenda(){ if(!ops) return null; if(cta.ops !== ops || cta.s !== state.symbol) cta = { ops, s: state.symbol, n: delActivo().length }; return cta.n ? { n: cta.n, on: activa() } : null; }
function enciende(v){ state.opsOn = v == null ? !activa() : !!v; A.saveState(); if(!activa()) ficha.hidden = true; $('#gpOpsOn').checked = activa(); pide(); A.leyenda(); if(activa()) trae(); }
const plata = v => (v > 0 ? '+' : '') + U.fmtMoney(v, '$');

/* ---------------- dibujo sobre las velas ---------------- */
const color = o => getComputedStyle(document.documentElement).getPropertyValue(o.abierta || o.neto == null ? '--gp-accent' : o.neto >= 0 ? '--gp-up' : '--gp-dn').trim() || '#5b8def';
function indice(bars, t){ let a = 0, b = bars.length - 1; if(!bars.length || t < bars[0].time) return -1; while(a < b){ const m = (a + b + 1) >> 1; if(bars[m].time <= t) a = m; else b = m - 1; } return a; }
const renderer = { draw(target){
  zonas = [];
  if(!serie || !activa() || A.replaying()) return;
  const L = delActivo(), bars = A.bars(), ts = A.chart.timeScale(), r = ts.getVisibleLogicalRange(); if(!L.length || !bars.length || !r) return;
  target.useMediaCoordinateSpace(({ context: c, mediaSize }) => {
    c.save(); c.textBaseline = 'middle'; c.font = '600 11px "Space Grotesk", sans-serif';
    const ancho = ts.options().barSpacing || 6, cabe = ancho > 3 || L.length < 12; let puestas = [];
    L.forEach(o => {
      const i0 = indice(bars, o.t0), i1 = o.t1 ? indice(bars, o.t1) : bars.length - 1; if(i1 < 0 || i0 < 0 && o.t1 == null) return;
      if(Math.max(i0, i1) < r.from - 1 || Math.max(0, i0) > r.to + 1) return;
      const x0 = i0 < 0 ? null : ts.logicalToCoordinate(i0), y0 = serie.priceToCoordinate(o.e), col = A.themeInk(color(o)), fuerte = marcada === o.id; if(y0 == null) return;
      const x1 = ts.logicalToCoordinate(i1), y1 = o.s ? serie.priceToCoordinate(o.s) : null;
      c.strokeStyle = col; c.fillStyle = col; c.lineWidth = fuerte ? 2.5 : 1.5;
      if(o.abierta && x0 != null){ // abierta: su entrada sigue hasta el borde, con el stop y el objetivo
        c.setLineDash([]); c.beginPath(); c.moveTo(x0, y0); c.lineTo(mediaSize.width, y0); c.stroke();
        [[o.sl, '--gp-dn', 'Stop'], [o.tp, '--gp-up', 'Objetivo']].forEach(([p, v, n]) => { const y = p > 0 ? serie.priceToCoordinate(p) : null; if(y == null) return; const k = A.themeInk(getComputedStyle(document.documentElement).getPropertyValue(v).trim());
          c.strokeStyle = c.fillStyle = k; c.setLineDash([5, 4]); c.beginPath(); c.moveTo(x0, y); c.lineTo(mediaSize.width, y); c.stroke(); c.textAlign = 'right'; c.fillText(n, mediaSize.width - 6, y - 8); });
        c.fillStyle = col;
      } else if(x0 != null && x1 != null && y1 != null){ c.setLineDash([4, 3]); c.beginPath(); c.moveTo(x0, y0); c.lineTo(x1, y1); c.stroke(); }
      c.setLineDash([]);
      const tam = fuerte ? 8 : 6;
      if(x0 != null){ const d = o.largo ? 1 : -1; c.beginPath(); c.moveTo(x0, y0); c.lineTo(x0 - tam, y0 + d * tam * 1.5); c.lineTo(x0 + tam, y0 + d * tam * 1.5); c.closePath(); c.fill(); zonas.push({ x: x0, y: y0 + d * 5, id: o.id }); }
      if(x1 != null && y1 != null){ c.beginPath(); c.arc(x1, y1, tam - 1.5, 0, 7); c.fill(); c.strokeStyle = 'rgba(255,255,255,.75)'; c.lineWidth = 1; c.stroke(); zonas.push({ x: x1, y: y1, id: o.id }); }
      const xt = o.abierta ? x0 : x1, yt = o.abierta ? y0 : y1;
      if((cabe || fuerte) && xt != null && yt != null){
        const txt = o.abierta ? (o.largo ? 'Largo' : 'Corto') + ' abierto' + (o.lev ? ' ' + o.lev + 'x' : '') : o.neto == null ? '' : plata(o.neto); if(!txt) return;
        const w = c.measureText(txt).width + 12, arriba = o.abierta ? !o.largo : (o.s >= o.e); let ly = yt + (arriba ? -17 : 17), lx = Math.max(2, Math.min(mediaSize.width - w - 2, xt - w / 2));
        if(!fuerte && puestas.some(q => Math.abs(q[1] - ly) < 17 && lx < q[0] + q[2] && lx + w > q[0])) return; // no se encima sobre otra
        puestas.push([lx, ly, w]); c.fillStyle = color(o); c.beginPath(); if(c.roundRect) c.roundRect(lx, ly - 9, w, 18, 5); else c.rect(lx, ly - 9, w, 18); c.fill();
        c.fillStyle = '#fff'; c.textAlign = 'left'; c.fillText(txt, lx + 6, ly + 0.5);
      }
    });
    c.restore();
  });
} };
const prim = { attached(p){ serie = p.series; pide = p.requestUpdate; }, detached(){ serie = null; }, paneViews: () => [{ renderer: () => renderer, zOrder: () => 'top' }], updateAllViews(){} };
let enganchada = null;
function engancha(){ const s = A.series(); if(s && s !== enganchada){ enganchada = s; try { s.attachPrimitive(prim); } catch(e){ console.warn(e); } } }
if(Array.isArray(A._onIndicators)) A._onIndicators.push(engancha);
engancha();

/* ---------------- ficha al pasar el mouse (o tocar) por una operacion ---------------- */
const ficha = document.createElement('div'); ficha.className = 'gp-ops-tip'; ficha.hidden = true; $('#gpChart').parentElement.appendChild(ficha);
const fecha = t => t ? window.GPZona.corta(t) : '—';
const duro = o => { const m = Math.round((o.t1 - o.t0) / 60); return m < 60 ? m + ' min' : m < 2880 ? Math.round(m / 60 * 10) / 10 + ' h' : Math.round(m / 1440) + ' días'; };
function textoFicha(o){
  const px = v => v ? A.fmtPx(v, state.symbol) : '—';
  return '<b>' + (o.largo ? 'Largo' : 'Corto') + (o.lev ? ' ' + o.lev + 'x' : '') + ' · ' + esc(o.sym) + '</b>' + (o.neto != null && !o.abierta ? '<strong class="' + (o.neto >= 0 ? 'gp-up' : 'gp-dn') + '">' + plata(o.neto) + '</strong>' : o.abierta ? '<strong>Abierta</strong>' : '') +
    '<span>Entrada ' + px(o.e) + ' · ' + fecha(o.t0) + '</span>' + (o.s ? '<span>Salida ' + px(o.s) + ' · ' + fecha(o.t1) + '</span><span>Duró ' + duro(o) + (o.margen && o.neto != null ? ' · ' + (o.neto / o.margen * 100).toFixed(1) + '% del margen' : '') + '</span>' : '');
}
A.chart.subscribeCrosshairMove(p => {
  const pt = p && p.point; let z = null, d = 14;
  if(pt && (p.paneIndex == null || p.paneIndex === 0)) zonas.forEach(q => { const k = Math.hypot(q.x - pt.x, q.y - pt.y); if(k < d){ d = k; z = q; } });
  if(!z){ if(!ficha.hidden) ficha.hidden = true; return; }
  const o = delActivo().find(x => x.id === z.id); if(!o) return;
  ficha.innerHTML = textoFicha(o); ficha.hidden = false;
  const w = ficha.parentElement.clientWidth, off = $('#gpChart').offsetLeft; ficha.style.left = Math.max(4, Math.min(w - ficha.offsetWidth - 4, off + z.x + 14)) + 'px'; ficha.style.top = Math.max(4, z.y - ficha.offsetHeight - 12) + 'px';
});

/* ---------------- panel ---------------- */
function resumen(L){ const c = L.filter(o => !o.abierta && o.neto != null), g = c.filter(o => o.neto > 0).length, t = c.reduce((s, o) => s + o.neto, 0);
  return c.length ? '<div class="gp-ops-sum"><span><b class="' + (t >= 0 ? 'gp-up' : 'gp-dn') + '">' + plata(t) + '</b>ganancia neta</span><span><b>' + g + ' de ' + c.length + '</b>ganadas</span></div>' : ''; }
function fila(o){
  return '<button type="button" class="gp-ops-row" data-op="' + esc(o.id) + '"><span class="gp-ops-lado ' + (o.largo ? 'gp-up' : 'gp-dn') + '">' + (o.largo ? 'Largo' : 'Corto') + '</span><span class="gp-ops-txt"><b>' + esc(o.sym) + (o.lev ? ' <small>' + o.lev + 'x</small>' : '') + '</b><small>' + fecha(o.t0) + (o.t1 ? ' · ' + duro(o) : '') + '</small></span>' +
    '<span class="gp-ops-neto ' + (o.abierta || o.neto == null ? '' : o.neto >= 0 ? 'gp-up' : 'gp-dn') + '">' + (o.abierta ? 'Abierta' : o.neto == null ? '—' : plata(o.neto)) + '</span></button>';
}
function pinta(){
  if(state.side !== 'operaciones') return;
  const c = A.cuenta, tabs = $('#gpOpsTabs'), base = A.baseOf(state.symbol) || ''; $('#gpOpsOn').checked = activa();
  tabs.innerHTML = [['activo', base || 'Este activo'], ['todas', 'Todas']].map(([k, n]) => '<button type="button" data-op-f="' + k + '"' + (k === filtro ? ' class="is-on"' : '') + '>' + esc(n) + '</button>').join('');
  const vacio = h => { box.innerHTML = '<div class="gp-sp-empty">' + h + '</div>'; };
  if(!c || c.estado === 'no') return vacio('<p>Inicia sesión en juanskillcash.com para ver tus operaciones sobre las velas.</p>');
  if(c.estado === 'falla' || falla && !ops) return vacio('<p>No se pudieron traer tus operaciones.</p><button type="button" class="gp-primary" data-op-re>Reintentar</button>');
  if(!ops) return vacio('<p>Buscando tus operaciones…</p>');
  const L = filtro === 'activo' ? delActivo() : ops;
  if(!L.length) return vacio(ops.length ? '<p>No tienes operaciones guardadas en ' + esc(base) + '.</p>' : '<p>Todavía no tienes operaciones en tu Bitácora. Cuando registres una (o se traiga sola de Bitunix), sale aquí y sobre las velas.</p>');
  box.innerHTML = resumen(L) + L.slice(0, 300).map(fila).join('') + (L.length > 300 ? '<p class="gp-nw-nada">Se ven las 300 más recientes de ' + L.length + '.</p>' : '');
}
/* que grafico abrir para una operacion de otro activo: el mismo exchange de ahora si lo tiene; si no, Binance Futuros */
function simbolo(o){
  const p = A.parseSymbolId(state.symbol), q = (o.x > 1 ? String(o.x) : '') + o.base + 'USDT', perp = /\.P$/.test(state.symbol);
  return p && /^(BINANCE|BINANCEF|BYBIT|BYBITS|BITGET|BITGETS)$/.test(p.ex) && (perp || o.x === 1) ? p.ex + ':' + q + (perp ? '.P' : '') : 'BINANCEF:' + q + '.P';
}
async function ve(id){
  const o = ops && ops.find(x => x.id === id); if(!o) return;
  marcada = id; if(!activa()) enciende(true);
  if(!delActivo().some(x => x.id === id)){ const s = simbolo(o); if(!A.parseSymbolId(s)) return; A.openSymbol(s); for(let i = 0; i < 60 && !(state.symbol === s && A.symbolInfo() && A.symbolInfo().id === s && A.bars().length); i++) await new Promise(r => setTimeout(r, 200)); }
  if(!A.wide()) document.body.classList.remove('gp-watch-open');
  const ok = await A.goTo(o.t0, o.t1 || null); if(!ok) A.toast('Esa operación es más vieja que las velas que da este exchange en ' + A.tfLabel(state.tf) + '. Prueba con una temporalidad mayor.', 6000);
  pinta(); pide();
}
$('#gpOpsOn').addEventListener('change', e => enciende(e.target.checked));
$('#gpOpsTabs').addEventListener('click', e => { const b = e.target.closest('[data-op-f]'); if(b){ filtro = b.dataset.opF; pinta(); } });
box.addEventListener('click', e => { const r = e.target.closest('[data-op]'); if(r) ve(r.dataset.op); else if(e.target.closest('[data-op-re]')){ falla = false; pinta(); trae(true); } });
window.GPOperaciones = { leyenda, enciende, show(){ pinta(); trae(); }, onSymbol(){ marcada = null; ficha.hidden = true; pinta(); }, refresca: () => trae(true),
  _debug: { pon(L){ ops = L.map(normal).filter(o => o.t0 && o.e > 0); cuando = Date.now(); pinta(); pide(); A.leyenda(); }, normal, delActivo, zonas: () => zonas, ve } };
if(A.cuenta) A.cuenta.on(c => { pinta(); if(c.estado === 'ok' && !window.GPVisita) setTimeout(() => trae(), 2500); }); // despues de las velas: no compite con el grafico. Apagadas tambien: su fila de la leyenda es la que las vuelve a encender
})();
