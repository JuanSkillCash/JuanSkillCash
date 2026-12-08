// Validacion de la integracion con main (dic-2026): Estilo/Visibilidad + opciones de escala + leyenda + preferencias en la cuenta.
// Supabase va SIMULADO (no se toca la base real): se cuentan lecturas y escrituras que haria el grafico.
const { chromium } = require('playwright');
const BASE = 'http://localhost:' + (process.env.VAL_PORT || 8080) + '/herramientas/grafico-pro.html';
const OUT = process.env.VAL_OUT || './';
const proxy = process.env.HTTPS_PROXY ? { server: process.env.HTTPS_PROXY, bypass: 'localhost,127.0.0.1' } : undefined;
const IGN = /ERR_TUNNEL|ERR_CONNECTION|net::|Failed to load resource|WebSocket connection|CORS policy|status of 4\d\d|status of 5\d\d/;
const res = []; const ok = (name, cond, extra) => { res.push((cond ? 'PASA ' : 'FALLA') + ' ' + name + (extra ? ' :: ' + extra : '')); };
const STUB = `(function(){
  window.__sb = { selects: 0, upserts: [] };
  const remote = window.__sbRemote;
  const q = { select(){ return q; }, eq(){ return q; }, async maybeSingle(){ __sb.selects++; return { data: remote ? { state: remote } : null, error: null }; },
    upsert(row){ __sb.upserts.push(JSON.parse(JSON.stringify(row))); return Promise.resolve({ error: null }); } };
  window.supabase = { createClient(){ return { auth: { async getSession(){ return { data: { session: { user: { id: 'u-prueba' } } } }; } }, from(){ return q; } }; } };
})();`;
async function page(b, init){
  const ctx = await b.newContext({ viewport: { width: 1400, height: 860 } });
  await ctx.route('https://cdn.jsdelivr.net/npm/@supabase/**', r => r.fulfill({ contentType: 'application/javascript', body: STUB }));
  await ctx.route(/grafico-pro\/app\.js/, async r => { const resp = await r.fetch(); let body = await resp.text();
    body = body.replace('window.GP = {', "['state','indSeries'].forEach(k => Object.defineProperty(window, k, { get: () => eval(k), configurable: true })); Object.assign(window, { rebuildIndicators, saveState, scaleAction, openIndicatorSettings, renderLegend, loadSymbol });\nwindow.GP = {");
    r.fulfill({ response: resp, body }); });
  await ctx.addInitScript(init);
  const p = await ctx.newPage(); p.errs = [];
  p.on('pageerror', e => p.errs.push('PAGEERR ' + e.message)); p.on('console', m => { if(m.type() === 'error' && !IGN.test(m.text())) p.errs.push(m.text().slice(0, 200)); });
  return p;
}
(async () => {
  const b = await chromium.launch({ proxy });
  // ---------- 1) sin sesion: no se descarga supabase-js ----------
  let p = await page(b, () => {});
  let sbReq = 0; p.on('request', r => { if(/supabase/.test(r.url())) sbReq++; });
  await p.goto(BASE + '?s=BITGET:BTCUSDT.P&tf=1h');
  await p.waitForFunction(() => GP.bars.length > 50, null, { timeout: 30000 }); await p.waitForTimeout(2500);
  ok('sin sesion: 0 pedidos a Supabase', sbReq === 0, sbReq + ' pedidos');
  // ---------- 2) Estilo + escala combinados ----------
  await p.evaluate(() => { state.indicators = [{ id: 'e1', type: 'ema', params: {} }, { id: 'r1', type: 'rsi', params: {} }]; saveState(); rebuildIndicators(); });
  await p.waitForTimeout(800);
  const ema = () => p.evaluate(() => { const s = indSeries.find(x => x.ind.id === 'e1'); const se = Object.values(s.plots)[0]; const o = se.options(); return { color: o.color, w: o.lineWidth, ls: o.lineStyle, lv: o.lastValueVisible, scale: o.priceScaleId, vis: o.visible, prec: o.priceFormat && o.priceFormat.precision }; });
  const base = await ema();
  ok('EMA dibujada por defecto', base.vis && base.lv && base.scale === 'right', JSON.stringify(base));
  await p.evaluate(() => { const i = state.indicators[0]; i.style = { plots: { v: { color: '#ff0000', op: 50, width: 4, dash: 'dotted' } }, out: { prec: 3, scale: true, vals: true, args: true } }; saveState(); rebuildIndicators(); });
  await p.waitForTimeout(500);
  const st = await ema();
  ok('Estilo: color+opacidad', /rgba\(255, ?0, ?0, ?0\.5\)|#ff000080/i.test(st.color), st.color);
  ok('Estilo: grosor 4 y punteada', st.w === 4 && st.ls === 1, 'w=' + st.w + ' ls=' + st.ls);
  ok('Estilo: precision 3', st.prec === 3, String(st.prec));
  await p.evaluate(() => scaleAction('left')); await p.waitForTimeout(500);
  const lf = await ema();
  ok('Escala a la izquierda mueve tambien el indicador', lf.scale === 'left' && await p.evaluate(() => state.scaleOpts.left), lf.scale);
  ok('Escala izquierda conserva el Estilo', lf.w === 4 && lf.ls === 1, JSON.stringify(lf));
  await p.evaluate(() => scaleAction('left')); await p.waitForTimeout(300);
  await p.evaluate(() => scaleAction('indLabels')); await p.waitForTimeout(400);
  ok('Etiquetas de indicadores apagadas (menu escala)', (await ema()).lv === false);
  await p.evaluate(() => scaleAction('indLabels')); await p.waitForTimeout(400);
  ok('Etiquetas de vuelta', (await ema()).lv === true);
  await p.evaluate(() => { state.indicators[0].style.out.scale = false; saveState(); rebuildIndicators(); }); await p.waitForTimeout(300);
  ok('Etiqueta apagada desde Estilo del indicador', (await ema()).lv === false);
  await p.evaluate(() => scaleAction('onlyMain')); await p.waitForTimeout(400);
  const om = await p.evaluate(() => { const se = Object.values(indSeries.find(x => x.ind.id === 'e1').plots)[0]; return se.options().autoscaleInfoProvider ? String(se.options().autoscaleInfoProvider(() => ({ priceRange: { minValue: 1, maxValue: 2 } }))) : 'sin'; });
  ok('Solo precio a escala: la EMA no estira la escala', om === 'null', om);
  await p.evaluate(() => scaleAction('onlyMain'));
  // ---------- 3) Visibilidad por temporalidad ----------
  await p.evaluate(() => { state.indicators[0].vis = { hour: { on: false } }; saveState(); rebuildIndicators(); renderLegend(); }); await p.waitForTimeout(500);
  ok('Visibilidad: oculta en Horas', (await ema()).vis === false);
  ok('Leyenda marca el indicador apagado', await p.evaluate(() => !!document.querySelector('.gp-lg-row.is-off[data-ind="e1"]')));
  await p.evaluate(() => { delete state.indicators[0].vis; delete state.indicators[0].style; saveState(); rebuildIndicators(); renderLegend(); }); await p.waitForTimeout(500);
  ok('Por defecto de nuevo', (await ema()).vis === true);
  // ---------- 4) Leyenda: valores, entradas y estado de calentamiento ----------
  const lg = await p.evaluate(() => document.querySelector('.gp-lg-row[data-ind="e1"]')?.textContent || '');
  ok('Leyenda muestra la EMA con su valor', /\d/.test(lg), lg.slice(0, 80));
  await p.evaluate(() => { state.indicators.push({ id: 'big', type: 'ema', params: { length: 500 } }); saveState(); rebuildIndicators(); renderLegend(); }); await p.waitForTimeout(800);
  const lgw = await p.evaluate(() => document.querySelector('.gp-lg-row[data-ind="big"]')?.textContent || '');
  ok('Leyenda con aviso de calentamiento (EMA 500)', /historial|parcial|calculando/i.test(lgw), lgw.slice(0, 120));
  await p.evaluate(() => { state.indicators = state.indicators.filter(i => i.id !== 'big'); state.indicators[0].style = { out: { args: false, vals: false } }; saveState(); rebuildIndicators(); renderLegend(); }); await p.waitForTimeout(500);
  const lg2 = await p.evaluate(() => document.querySelector('.gp-lg-row[data-ind="e1"]')?.textContent || '');
  ok('Leyenda sin entradas ni valores (Estilo)', !/\d/.test(lg2), JSON.stringify(lg2));
  await p.evaluate(() => { delete state.indicators[0].style; saveState(); rebuildIndicators(); renderLegend(); });
  // ---------- 5) ventana de ajustes ----------
  await p.evaluate(() => openIndicatorSettings(state.indicators[0])); await p.waitForTimeout(500);
  const tabs = await p.evaluate(() => [...document.querySelectorAll('#gpSetModal [data-tab]')].map(t => t.textContent.trim()));
  ok('Ajustes: pestañas Entradas/Estilo/Visibilidad', tabs.join(',').includes('Estilo') && tabs.join(',').includes('Visibilidad'), tabs.join(','));
  await p.click('#gpSetModal [data-tab="style"]').catch(() => {}); await p.waitForTimeout(300);
  await p.screenshot({ path: OUT + 'int-estilo.png' });
  await p.selectOption('#gpSetModal select[name="_pl_v_w"]', '3').catch(e => res.push('nota: ' + e.message.slice(0, 80)));
  await p.click('#gpSetModal button[type="submit"]').catch(e => res.push('nota: ' + e.message.slice(0, 80))); await p.waitForTimeout(500);
  const w3 = await p.evaluate(() => state.indicators[0].style && state.indicators[0].style.plots && state.indicators[0].style.plots.v && state.indicators[0].style.plots.v.width);
  ok('Ajustes: cambiar grosor desde la ventana se guarda', w3 === 3, String(w3));
  const saved = await p.evaluate(() => JSON.parse(localStorage.getItem('skc-gp-estado-v1')));
  ok('Guardado local incluye style y scaleOpts', !!(saved.indicators[0].style && saved.scaleOpts), Object.keys(saved.scaleOpts || {}).join(','));
  ok('consola sin errores (pagina 1)', !p.errs.length, p.errs.join(' | '));
  await p.context().close();

  // ---------- 6) con sesion (Supabase SIMULADO): lectura, escritura, dedupe, scaleOpts remotos ----------
  const remote = { _t: Date.now() + 60000, indicators: [{ id: 'x1', type: 'sma', params: { len: 30 } }], scaleOpts: { left: true, indLabels: false }, favTfs: ['1h', '4h'] };
  p = await page(b, r => { localStorage.setItem('sb-nbvgyouzjscwtfukzxok-auth-token', '{"fake":1}'); window.__sbRemote = r; });
  await p.context().addInitScript(r => { window.__sbRemote = r; }, remote);
  await p.goto(BASE + '?s=BITGET:BTCUSDT.P&tf=1h');
  await p.waitForFunction(() => GP.bars.length > 50, null, { timeout: 30000 }); await p.waitForTimeout(3000);
  const r1 = await p.evaluate(() => ({ sel: __sb.selects, up: __sb.upserts.length, inds: state.indicators.map(i => i.type), left: state.scaleOpts.left, ilab: state.scaleOpts.indLabels, last: state.scaleOpts.lastLabel,
    side: Object.values(indSeries[0].plots)[0].options().priceScaleId, lv: Object.values(indSeries[0].plots)[0].options().lastValueVisible }));
  ok('con sesion: 1 lectura al cargar, 0 escrituras', r1.sel === 1 && r1.up === 0, JSON.stringify(r1));
  ok('preferencias de la cuenta aplicadas (indicador)', r1.inds.join() === 'sma');
  ok('scaleOpts de la cuenta aplicados (izquierda, sin etiquetas)', r1.left && !r1.ilab && r1.side === 'left' && r1.lv === false, JSON.stringify(r1));
  ok('scaleOpts incompletos completan sus valores por defecto', r1.last === true);
  // cambiar de par / temporalidad no escribe en la cuenta
  await p.click('#gpTfs [data-tf="15m"]').catch(() => {}); await p.waitForTimeout(2500);
  await p.evaluate(() => { state.symbol = 'BITGETS:BTCUSDT'; saveState(); loadSymbol(); }); await p.waitForTimeout(3000);
  ok('cambiar temporalidad y par: 0 escrituras (dedupe)', (await p.evaluate(() => __sb.upserts.length)) === 0, String(await p.evaluate(() => __sb.upserts.length)));
  // cambio real: varios cambios seguidos = 1 sola escritura
  await p.evaluate(() => { scaleAction('indLabels'); state.indicators[0].params.len = 40; saveState(); state.indicators[0].params.len = 50; saveState(); });
  await p.waitForTimeout(2500);
  const ups = await p.evaluate(() => __sb.upserts);
  ok('3 cambios seguidos = 1 escritura', ups.length === 1, String(ups.length));
  ok('la escritura lleva scaleOpts y no lleva par/temporalidad ni velas', ups[0] && ups[0].state.scaleOpts && ups[0].state.scaleOpts.indLabels === true && !('symbol' in ups[0].state) && !('tf' in ups[0].state) && !('watchlist' in ups[0].state),
    ups[0] ? Object.keys(ups[0].state).join(',') + ' / ' + JSON.stringify(ups[0]).length + ' bytes' : '');
  ok('consola sin errores (pagina 2)', !p.errs.length, p.errs.join(' | '));
  await p.context().close();

  // ---------- 7) con sesion, cuenta y navegador ya iguales: nada que escribir ----------
  p = await page(b, () => { localStorage.setItem('sb-nbvgyouzjscwtfukzxok-auth-token', '{"fake":1}'); const st = { _t: 1000, indicators: [], favTfs: ['1h'] }; localStorage.setItem('skc-gp-estado-v1', JSON.stringify(st)); window.__sbRemote = { _t: 1000, indicators: [], favTfs: ['1h'] }; });
  await p.goto(BASE + '?s=BITGET:BTCUSDT.P&tf=1h');
  await p.waitForFunction(() => GP.bars.length > 50, null, { timeout: 30000 }); await p.waitForTimeout(2000);
  await p.click('#gpTfs [data-tf="15m"]').catch(() => {}); await p.waitForTimeout(2500);
  ok('ya sincronizado + cambio de temporalidad: 0 escrituras', (await p.evaluate(() => __sb.upserts.length)) === 0, String(await p.evaluate(() => __sb.upserts.length)));
  // ---------- 8) otro aparato guardo despues: al abrir aqui manda la cuenta, no se pisa ----------
  p = await page(b, () => { localStorage.setItem('sb-nbvgyouzjscwtfukzxok-auth-token', '{"fake":1}'); localStorage.setItem('skc-gp-estado-v1', JSON.stringify({ _t: 1000, indicators: [{ id: 'a', type: 'rsi', params: {} }] })); window.__sbRemote = { _t: 2000, indicators: [{ id: 'b', type: 'ema', params: { length: 50 } }] }; });
  await p.goto(BASE + '?s=BITGET:BTCUSDT.P&tf=1h');
  await p.waitForFunction(() => GP.bars.length > 50, null, { timeout: 30000 }); await p.waitForTimeout(3000);
  const r8 = await p.evaluate(() => ({ inds: state.indicators.map(i => i.type + (i.params.length || '')), up: __sb.upserts.length, t: state._t }));
  ok('otro aparato: se aplican los ajustes de la cuenta y no se pisan', r8.inds.join() === 'ema50' && r8.up === 0, JSON.stringify(r8));
  await p.context().close();
  await b.close();
  console.log(res.join('\n'));
})().catch(e => { console.log(res.join('\n')); console.log('ERROR', e); process.exit(1); });
