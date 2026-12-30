/* Prueba del recorrido "¿Cómo se usa?" de La Guarida (assets/js/guarida-guia.js) con datos simulados: no toca ningún servidor.
   Uso, con la raíz servida (python3 -m http.server 8765):  BASE=http://localhost:8765 node scripts/test_guia_guarida.js
   Recorre el Panel y la Bitácora, que se dejan abrir sin servidor. Las demás herramientas usan el mismo motor: sus pasos se miran abriéndolas con sus datos. */
const fs = require('fs'), path = require('path'), { chromium } = require('playwright');
const BASE = process.env.BASE || 'http://localhost:8765', RAIZ = path.join(__dirname, '..');
const YO = 'aaaaaaaa-0000-4000-8000-000000000001', FILA = JSON.stringify([{ month: new Date().toISOString().slice(0, 7), current_rank: 'alfa', live_rank: 'alfa' }]); // una persona cualquiera, con todo abierto
const SUPA = `window.supabase={createClient(){const s=()=>{const v=JSON.parse(localStorage.getItem('sb-nbvgyouzjscwtfukzxok-auth-token')||'null');return v?{access_token:v.access_token,user:v.user}:null};
const from=()=>{const q=new Proxy({},{get:(_,k)=>k==='then'?(f,g)=>Promise.resolve({data:[],error:null}).then(f,g):k==='single'||k==='maybeSingle'?async()=>({data:null}):()=>q});return q};
return{auth:{getSession:async()=>({data:{session:s()}}),getUser:async()=>({data:{user:s()&&s().user}}),updateUser:async()=>({data:{user:s()&&s().user}}),onAuthStateChange(f){setTimeout(()=>f('INITIAL_SESSION',s()),30);return{data:{subscription:{unsubscribe(){}}}}}},
from,rpc:async()=>({data:null}),functions:{invoke:async()=>({data:{}})},channel(){const c={on:()=>c,subscribe:()=>c};return c},removeChannel(){}}}};`;
let mal = 0; const ok = (n, b, x = '') => { if (!b) mal++; console.log((b ? 'OK   ' : 'MAL  ') + n + (b || !x ? '' : '  ' + x)); };

(async () => {
  const nav = await chromium.launch();
  const abre = async (ruta, o = {}) => { // sin: no ha entrado con su cuenta
    const ctx = await nav.newContext({ viewport: o.cel ? { width: 390, height: 844 } : { width: 1400, height: 900 }, hasTouch: !!o.cel, isMobile: !!o.cel }), H = { 'access-control-allow-origin': '*', 'access-control-allow-headers': '*' };
    await ctx.addInitScript(([id, robot]) => {
      if (!robot) Object.defineProperty(Navigator.prototype, 'webdriver', { get: () => false });
      if (id) localStorage.setItem('sb-nbvgyouzjscwtfukzxok-auth-token', JSON.stringify({ access_token: 'tok-de-prueba', refresh_token: 'r', expires_at: Math.floor(Date.now() / 1000) + 36000, user: { id, email: 'x@x.co', user_metadata: { aviso_racha: false, aviso_tiburon: false }, created_at: '2026-01-01' } }));
    }, [o.sin ? '' : YO, !!o.robot]);
    await ctx.route(u => u.origin !== BASE, r => { const u = r.request().url(); return u.includes('supabase-js@') ? r.fulfill({ body: SUPA, contentType: 'text/javascript' }) : /supabase\.co|workers\.dev/.test(u) ? r.fulfill({ headers: H, contentType: 'application/json', body: u.includes('user_exchange_volume') ? FILA : '[]' }) : r.abort(); });
    await ctx.route(BASE + '/bitacora', r => r.fulfill({ contentType: 'text/html; charset=utf-8', body: fs.readFileSync(path.join(RAIZ, 'index.html'), 'utf8') })); // en el sitio real lo hace 404.html
    await ctx.routeWebSocket(/^wss:/, () => {});
    const p = await ctx.newPage(); p.errs = []; p.setDefaultTimeout(20000); p.on('pageerror', e => p.errs.push(e.message));
    await p.goto(BASE + ruta, { waitUntil: 'domcontentloaded' }); return p;
  };
  const mira = p => p.evaluate(() => { const b = s => document.querySelector(s).getBoundingClientRect(), N = b('.gg-nota'), H = b('.gg-hueco'); return { n: document.querySelector('.gg-nota small').textContent, mal: (N.left < 0 || N.top < 0 || N.right > innerWidth || N.bottom > innerHeight ? 'fuera ' : '') + (!(N.left >= H.right || N.right <= H.left || N.top >= H.bottom || N.bottom <= H.top) ? 'tapa ' : '') + (H.width < 20 || H.height < 16 ? 'chico' : '') }; });
  const recorre = async (id, ruta, cel) => {
    const n = id + (cel ? ' celular' : ' computador'), p = await abre(ruta, { cel });
    try {
      await p.waitForSelector('.gg-nota'); const total = await p.evaluate(id => SKCGuia.GUIAS[id].pasos.length, id), mal = []; let i = 0;
      for (; i < 12; i++) { let m, t = 0; do { await p.waitForTimeout(400); m = await mira(p); } while (m.mal && ++t < 5); /* se acomoda con una animación */ if (m.mal || m.n !== (i + 1) + ' de ' + total) mal.push(JSON.stringify(m)); await p.click('.gg-sigue'); if (!await p.$('.gg')) break; }
      ok(n + ': salen los ' + total + ' pasos, a la vista y sin tapar lo que señalan', i + 1 === total && !mal.length, i + 1 + ' ' + mal.join());
      if (id === 'panel') { await p.waitForTimeout(3000); const fs = p.frames().slice(1), r = await Promise.all(fs.map(f => f.evaluate(() => !!document.querySelector('.gg,.gp-guia-aro')).catch(() => false))); ok(n + ': en los recuadros no sale', fs.length > 0 && !r.includes(true)); }
      await p.reload({ waitUntil: 'domcontentloaded' }); const boton = id === 'panel' ? '.gg-abre' : '.jr-head [data-act="guia"]'; await p.waitForSelector(boton); await p.waitForTimeout(3000);
      ok(n + ': no vuelve a salir sola', !await p.$('.gg')); await p.click(boton); await p.waitForSelector('.gg-nota'); ok(n + ': el botón la repite', /^1 de/.test((await mira(p)).n));
      await p.keyboard.press('Escape'); ok(n + ': Esc la cierra', !await p.$('.gg')); ok(n + ': sin errores', !p.errs.length, p.errs.join(' | '));
    } catch (e) { ok(n, false, e.message.slice(0, 200)); }
    await p.context().close();
  };
  const robot = async () => { const p = await abre('/herramientas/panel-guarida.html', { robot: true }); await p.waitForSelector('.gg-abre'); await p.waitForTimeout(5000); ok('a un navegador robot no le sale', !await p.$('.gg')); await p.context().close(); };
  const cerrada = async () => { const p = await abre('/herramientas/panel-guarida.html', { sin: true }); await p.waitForSelector('.bc-lock:not([hidden])'); await p.waitForTimeout(5000); ok('con la herramienta cerrada no sale ni se da por vista', !await p.$('.gg') && !await p.evaluate(() => localStorage.getItem('skc-guia-panel'))); await p.context().close(); };
  await Promise.all([recorre('panel', '/herramientas/panel-guarida.html'), recorre('panel', '/herramientas/panel-guarida.html', true), recorre('bitacora', '/bitacora'), recorre('bitacora', '/bitacora', true), robot(), cerrada()]);
  await nav.close(); console.log(mal ? mal + ' MAL' : 'TODO BIEN'); process.exit(mal ? 1 : 0);
})();
