// Escenas 3D de Aliados (/herramientas/partners): un solo motor para todas. Cada <div class="al-escena" data-escena="bitunix"> recibe un lienzo; si el
// equipo no puede (sin 3D por hardware) se queda su foto quieta, que ya viene de fondo en el CSS. Lo que no se ve no se dibuja.
import * as T from 'three';
import { ligero } from './formas.js';
import { ESCENAS } from './escenas.js';
const menos = matchMedia('(prefers-reduced-motion: reduce)'), chico = innerWidth <= 760, liviana = chico || (navigator.hardwareConcurrency || 8) <= 4 || (navigator.deviceMemory || 8) <= 4;
let ren = null, fallo = false, vistas = [], corre = false, antes = 0, q = 1, lentos = 0, pesados = 0, cuadros = 0, W = 0, H = 0, reloj = 0;
const DPR = () => Math.min(window.devicePixelRatio || 1, liviana ? 1.5 : 2) * q;
function motor() {
  if (ren || fallo) return ren;
  try {
    const c = document.createElement('canvas'), op = { antialias: !liviana || (window.devicePixelRatio || 1) < 2, failIfMajorPerformanceCaveat: !window.SKC_ALIADOS_PRUEBA, powerPreference: 'high-performance' }, gl = c.getContext('webgl2', op); if (!gl) throw 0;
    const inf = gl.getExtension('WEBGL_debug_renderer_info'), nombre = String(gl.getParameter(inf ? inf.UNMASKED_RENDERER_WEBGL : gl.RENDERER)); if (!window.SKC_ALIADOS_PRUEBA && /swiftshader|llvmpipe|software|basic render/i.test(nombre)) throw 0; // dibujaria con el procesador: mejor la foto quieta
    ren = new T.WebGLRenderer({ canvas: c, context: gl, ...op }); ren.autoClear = false; ren.toneMapping = T.NeutralToneMapping; ren.shadowMap.enabled = true; ren.shadowMap.type = T.PCFShadowMap; ren.setClearColor(0x04080c, 1); ligero(liviana);
    c.addEventListener('webglcontextlost', e => { e.preventDefault(); apaga(); }); // vuelve la foto quieta
  } catch (e) { fallo = true; ren = null; }
  return ren;
}
function apaga() { fallo = true; vistas.forEach(v => { mira.unobserve(v.el); talla.unobserve(v.el); v.cv.remove(); }); vistas = []; }
function mide(v) { const r = v.el.getBoundingClientRect(), k = DPR(); v.lado = parseFloat(getComputedStyle(v.el).getPropertyValue('--lado')) || .5; v.w = Math.round(r.width * k); v.h = Math.round(r.height * k); if (!v.w || !v.h) return; v.q = q; if (v.cv.width !== v.w || v.cv.height !== v.h) { v.cv.width = v.w; v.cv.height = v.h; v.lista = false; v.cv.classList.remove('al-lista'); } if (v.e) { v.e.encuadra(v.w, v.h, v.lado); v.sucio = true; } }
async function arma(v) { // una por una y con los programas ya compilados, para que la pagina no se trabe
  if (v.e || v.armando) return; v.armando = true; await (arma.fila = (arma.fila || Promise.resolve()).then(() => new Promise(r => setTimeout(r, 30))));
  try { const e = ESCENAS[v.id](ren, liviana); if (e.inicio != null) v.t = e.inicio; mide(v); e.encuadra(v.w || 600, v.h || 400, v.lado); e.cuadro(v.t, .016, 0, 0); e.camara(0, 0, .016); if (ren.compileAsync) await ren.compileAsync(e.es, e.cam); v.e = e; v.sucio = true; arranca(); } catch (x) { console.warn('Aliados 3D', v.id, x); v.cv.remove(); vistas = vistas.filter(o => o !== v); }
}
// cambiar el tamaño borra el lienzo: por eso se mide justo antes de dibujar, y mientras tanto se ve la foto de fondo (nunca negro)
function pinta(v, dt) {
  if (v.q !== q) mide(v); if (!v.w || !v.h) return; const w = Math.max(W, v.w), h = Math.max(H, v.h); if (w !== W || h !== H) { W = w; H = h; ren.setPixelRatio(1); ren.setSize(W, H, false); }
  v.t += dt; v.e.cuadro(v.t, dt, v.mx, v.my); v.e.camara(v.mx, v.my, dt); ren.setViewport(0, 0, v.w, v.h); ren.setScissor(0, 0, v.w, v.h); ren.setScissorTest(true); ren.clear(); v.e.pinta(ren, v.t);
  v.cx.drawImage(ren.domElement, 0, H - v.h, v.w, v.h, 0, 0, v.w, v.h); if (!v.lista) { v.lista = true; v.cv.classList.add('al-lista'); }
}
function cuadro(ahora) {
  const ver = vistas.filter(v => v.ve && v.e); if (document.hidden || !ver.length || (menos.matches && !ver.some(v => v.sucio))) { corre = false; return; } requestAnimationFrame(cuadro);
  const paso = ahora - antes; if (liviana && paso < 30) return; antes = ahora; const dt = Math.min(.05, paso / 1000);
  for (const v of ver) { if (menos.matches && !v.sucio) continue; v.sucio = false; pinta(v, menos.matches ? 0 : dt); }
  // si el equipo no da, baja la nitidez de a poco (nunca sube sola: se veria el salto)
  if (++cuadros > 8 && paso > 180) { if (++pesados > 12 && !window.SKC_ALIADOS_PRUEBA) return apaga(); } else pesados = Math.max(0, pesados - .25); // ni asi puede: se queda la foto
  if (cuadros > 20 && paso < 400) { if (paso > (liviana ? 52 : 34)) lentos++; else lentos = Math.max(0, lentos - .5); if (lentos > 14 && q > .55) { q *= .82; lentos = 0; W = H = 0; } }
}
function arranca() { if (corre || fallo || document.hidden) return; corre = true; antes = performance.now(); requestAnimationFrame(cuadro); }
const mira = new IntersectionObserver(l => l.forEach(x => { const v = vistas.find(o => o.el === x.target); if (!v) return; v.ve = x.isIntersecting; if (v.ve) { if (v.e) arranca(); else arma(v); } }), { rootMargin: '80px' }), talla = new ResizeObserver(l => l.forEach(x => { const v = vistas.find(o => o.el === x.target); if (!v) return; mide(v); if (v.e && v.ve) pinta(v, 0); arranca(); }));
document.addEventListener('visibilitychange', arranca); menos.addEventListener('change', () => { vistas.forEach(v => { v.sucio = true; }); arranca(); });
window.SKCAliados3D = {
  // el = la .al-escena; zona = la caja entera donde se sigue el mouse
  monta(el, zona = el) {
    if (!ESCENAS[el.dataset.escena] || vistas.some(v => v.el === el) || !motor()) return false;
    const cv = document.createElement('canvas'); cv.className = 'al-lienzo'; cv.setAttribute('aria-hidden', 'true'); el.append(cv);
    const v = { el, cv, cx: cv.getContext('2d', { alpha: false }), id: el.dataset.escena, e: null, ve: false, mx: 0, my: 0, t: 1.5 + reloj++ * 2.3, lado: .5, w: 0, h: 0, sucio: true }; vistas.push(v);
    zona.addEventListener('pointermove', e => { const r = el.getBoundingClientRect(), x = r.left + r.width * v.lado; v.mx = Math.max(-1, Math.min(1, (e.clientX - x) / (r.width * .5))); v.my = Math.max(-1, Math.min(1, -(e.clientY - r.top - r.height * .45) / (r.height * .6))); }, { passive: true });
    zona.addEventListener('pointerleave', () => { v.mx = v.my = 0; }); el.addEventListener('click', () => { if (v.e && v.e.toca && !menos.matches) v.e.toca(); });
    mide(v); mira.observe(el); talla.observe(el); return true;
  },
  estado: () => ({ fallo, q, liviana, vistas: vistas.map(v => ({ id: v.id, ve: v.ve, lista: !!v.lista, w: v.w, h: v.h })) }),
};
