// Los tiburones de los rangos NADAN en todo el sitio (el mismo nado de La Guarida 3D). Toma cualquier <img> de /assets/img/rangos/, le da
// volumen con volumen.webp (scripts/nado_volumen.py) y dobla el cuerpo por su columna con la onda de un pez. Sin three.js: un solo contexto
// WebGL para todos y cada tiburon se copia a su <canvas>, que ocupa el lugar exacto de la imagen (mismas clases, mismo tamaño).
// Si el equipo no puede, no da abasto o la persona pidio menos movimiento, queda la imagen de siempre.
// Lo carga skcPideNado() (29d-core-06c-progreso.js) solo cuando hay tiburones en la pagina.
(function(){
  'use strict';
  if(window.skcNado) return;
  const RUTA = '/assets/img/rangos/', FILAS = ['cria', 'explorador', 'cazador', 'depredador', 'gran_blanco', 'ballena', 'alfa'], N = 32, AS = 487 / 900;
  // centro de la columna (x, y, z), inclinacion (y, z), tamaño y relieve de cada uno: los imprime scripts/nado_volumen.py
  const MEDIDAS = {"cria": [-0.0006, -0.0069, 0.1547, -0.0111, 0.4146, 0.976, 0.3872], "explorador": [0.0, -0.0154, 0.1978, 0.0848, 0.4705, 0.9762, 0.4583], "cazador": [0.0, -0.0141, 0.1739, -0.0659, 0.4389, 0.9765, 0.4025], "depredador": [0.0, -0.0266, 0.1677, 0.0949, 0.4064, 0.9769, 0.4497], "gran_blanco": [-0.0006, -0.0141, 0.1428, 0.2212, 0.3985, 0.9756, 0.3937], "ballena": [0.0, 0.0215, 0.1708, 0.0928, 0.3945, 0.9769, 0.4735], "alfa": [-0.0011, -0.0113, 0.1831, 0.1138, 0.4093, 0.9676, 0.459]};
  // f = coletazos por segundo, lam = largo de la onda, amp = barrido de la cola, rig = que tan rigido va el cuerpo (igual que en la 3D)
  const NADO = { cria: [.62, 1.02, .100, 1], explorador: [.56, 1.05, .100, 1.05], cazador: [.80, 1.35, .086, 1.7], depredador: [.52, 1.12, .096, 1.2], gran_blanco: [.46, 1.25, .092, 1.5], ballena: [.30, 1.15, .096, 1.25], alfa: [.36, 1.25, .092, 1.45] };
  const VERT = `#version 300 es
  in vec3 pos; in vec3 nor; in vec2 uv; in float aleta; uniform vec4 E[${N + 1}]; uniform float V[${N + 1}]; uniform vec3 eA, eU, eL, cen; uniform vec4 giro; uniform float L, t, on; out vec2 vu; out vec3 vN, vN0; out float vs;
  void main(){ vu = uv; float s = dot(pos, eA), l = dot(pos, eL), u = dot(pos, eU), sb = .5 - s / L, k = clamp(sb * -1. + 1., 0., 1.) * ${N}.; k = min(k, ${N}. - .001); int i = int(k); float f = fract(k), h = L / ${N}., f2 = f * f, f3 = f2 * f; vec4 a = E[i], b = E[i + 1];
    vec2 p = a.xy * (2.*f3 - 3.*f2 + 1.) + a.zw * h * (f3 - 2.*f2 + f) + b.xy * (3.*f2 - 2.*f3) + b.zw * h * (f3 - f2), c = normalize(mix(a.zw, b.zw, f)); float vel = mix(V[i], V[i + 1], f), w = aleta * smoothstep(.10, .24, sb), q = w * (1. - smoothstep(.75, .9, sb)) * on;
    l += -vel * w * w * .16 + sin(t * .55 + s * 3.) * .012 * q; u += sin(t * .43 + 1.) * .009 * q; vec3 P = eA * (p.x - c.y * l) + eL * (p.y + c.x * l) + eU * u;
    float na = dot(nor, eA), nl = dot(nor, eL); vec3 n = eA * (c.x * na - c.y * nl) + eL * (c.y * na + c.x * nl) + eU * dot(nor, eU);
    float cy = cos(giro.x), sy = sin(giro.x), cz = cos(giro.y), sz = sin(giro.y); P = vec3(P.x * cy + P.z * sy, P.y, P.z * cy - P.x * sy); n = vec3(n.x * cy + n.z * sy, n.y, n.z * cy - n.x * sy); P.xy = vec2(P.x * cz - P.y * sz, P.x * sz + P.y * cz);
    P *= 1. - .025 * on; P.xy += cen.xy + giro.zw; vN = n; vN0 = nor; vs = sb; float pe = 1. - .22 * on * P.z; gl_Position = vec4(P.x * 2., P.y * ${(2 / AS).toFixed(5)}, -P.z * .8 * pe, pe); }`;
  const FRAG = `#version 300 es
  precision highp float; in vec2 vu; in vec3 vN, vN0; in float vs; uniform sampler2D tex; uniform float t, on; out vec4 o;
  float dif(vec3 n){ return .40 + .50 * smoothstep(-.55, 1., n.y) + .28 * max(0., dot(n, normalize(vec3(.35, .55, .75)))); }
  void main(){ vec4 c = texture(tex, vu, -.6); if(c.a < .02) discard; vec3 N = normalize(vN); if(!gl_FrontFacing) N = -N; float r = clamp(dif(N) / dif(normalize(vN0)), .45, 1.7); vec3 k = c.rgb / c.a;
    float ne = smoothstep(.10, .30, k.g - k.r) * smoothstep(.25, .55, k.g), pu = 1. + .22 * sin(vs * 9. - t * 1.5) * on; o = vec4(min(k * mix(r, 1., ne * .7) * mix(1., pu, ne), 1.) * c.a, c.a); }`; // en reposo da exactamente la imagen original

  const menos = matchMedia('(prefers-reduced-motion: reduce)'), tactil = matchMedia('(pointer: coarse)').matches, SEL = `img[src*="${RUTA}"]:not([src*="originales"])`;
  let gl = null, lienzo = null, prog = null, u = {}, volumen = null, muerto = false, reloj = 0, antes = 0, raf = 0, paso = 1000 / 30, detalle = 1, costo = 0, cuenta = 0, turno = 0;
  const especies = {}, vivos = new Map(), vistos = new WeakSet();
  const imagen = src => new Promise((si, no) => { const i = new Image(); i.onload = () => si(i); i.onerror = no; i.src = src; });

  function arranca(){
    const op = { alpha: true, premultipliedAlpha: true, antialias: true, failIfMajorPerformanceCaveat: !window.SKC_NADO_PRUEBA, powerPreference: 'low-power' }, prueba = c => { try{ gl = c.getContext('webgl2', op); }catch(e){} return gl && (lienzo = c); };
    if(!(window.OffscreenCanvas && OffscreenCanvas.prototype.transferToImageBitmap && prueba(new OffscreenCanvas(256, 64))) && !prueba(Object.assign(document.createElement('canvas'), { width: 256, height: 64 }))) return false;
    lienzo.addEventListener('webglcontextlost', e => { e.preventDefault(); apaga(); });
    const s = (tipo, txt) => { const x = gl.createShader(tipo); gl.shaderSource(x, txt); gl.compileShader(x); if(!gl.getShaderParameter(x, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(x)); return x; };
    prog = gl.createProgram(); gl.attachShader(prog, s(gl.VERTEX_SHADER, VERT)); gl.attachShader(prog, s(gl.FRAGMENT_SHADER, FRAG)); ['pos', 'nor', 'uv', 'aleta'].forEach((n, i) => gl.bindAttribLocation(prog, i, n)); gl.linkProgram(prog);
    if(!gl.getProgramParameter(prog, gl.LINK_STATUS)) throw new Error(gl.getProgramInfoLog(prog));
    gl.useProgram(prog); ['E', 'V', 'eA', 'eU', 'eL', 'cen', 'giro', 'L', 't', 'on', 'tex'].forEach(n => u[n] = gl.getUniformLocation(prog, n));
    gl.enable(gl.DEPTH_TEST); gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA); gl.enable(gl.SCISSOR_TEST); gl.clearColor(0, 0, 0, 0);
    return true;
  }
  const norma = v => { const m = Math.hypot(...v); return v.map(x => x / m); }, dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
  async function especie(id){
    const [img, vol] = await Promise.all([imagen(RUTA + id + '.webp'), volumen = volumen || imagen(RUTA + 'volumen.webp?v=1')]);
    const [cx, cy, cz, iy, iz, k, rz] = MEDIDAS[id], eA = norma([1, iy, iz]), L = Math.hypot(1, iy, iz) * k, eU = norma([-eA[0] * eA[1], 1 - eA[1] * eA[1], -eA[2] * eA[1]]);
    let eL = [eA[1] * eU[2] - eA[2] * eU[1], eA[2] * eU[0] - eA[0] * eU[2], eA[0] * eU[1] - eA[1] * eU[0]]; if(eL[2] < 0) eL = eL.map(x => -x);
    const W = 226, H = 122, c = document.createElement('canvas'); c.width = W * 2; c.height = H; const g = c.getContext('2d', { willReadFrequently: true }); g.drawImage(vol, 0, FILAS.indexOf(id) * H, W * 2, H, 0, 0, W * 2, H); const d = g.getImageData(0, 0, W * 2, H).data;
    const lee = (a, b, m) => { a = Math.min(W - 1.001, Math.max(0, a * W - .5)); b = Math.min(H - 1.001, Math.max(0, b * H - .5)); const i = a | 0, j = b | 0, p = a - i, q = b - j, o = (x, y) => d[(y * W * 2 + x + m * W) * 4] / 255; return (o(i, j) * (1 - p) + o(i + 1, j) * p) * (1 - q) + (o(i, j + 1) * (1 - p) + o(i + 1, j + 1) * p) * q; };
    const rel = (a, b) => lee(a, b, 0) * rz;
    const nx = 128, ny = Math.round(nx * AS), e = .011, D = new Float32Array((nx + 1) * (ny + 1) * 9), v = (x, y) => y * (nx + 1) + x;
    c.width = nx + 1; c.height = ny + 1; g.drawImage(img, 0, 0, nx + 1, ny + 1); const px = g.getImageData(0, 0, nx + 1, ny + 1).data, al = (x, y) => px[v(Math.min(nx, Math.max(0, x)), Math.min(ny, Math.max(0, y))) * 4 + 3] > 3;
    const ix = []; for(let y = 0; y < ny; y++) for(let x = 0; x < nx; x++) if(al(x, y) || al(x + 1, y) || al(x, y + 1) || al(x + 1, y + 1)) ix.push(v(x, y), v(x, y + 1), v(x + 1, y), v(x, y + 1), v(x + 1, y + 1), v(x + 1, y));
    for(let y = 0; y <= ny; y++) for(let x = 0; x <= nx; x++){ const a = x / nx, b = y / ny, eb = e / AS, n = norma([-(rel(a + e, b) - rel(a - e, b)) / (2 * e), -(rel(a, b - eb) - rel(a, b + eb)) / (2 * e), 1]); D.set([a - .5 - cx, (.5 - b) * AS - cy, rel(a, b) - cz, ...n, a, b, lee(a, b, 1)], v(x, y) * 9); }
    // la aleta de la cola es una lamina: se alisa para que de canto no salga dentada
    const us = new Set(ix), P = i => [D[i * 9], D[i * 9 + 1], D[i * 9 + 2]], sb = i => .5 - dot(P(i), eA) / L; let l0 = 0, n0 = 0; for(const i of us){ const b = sb(i); if(b > .80 && b < .87){ l0 += dot(P(i), eL); n0++; } } l0 /= n0 || 1;
    for(const i of us){ const w = Math.min(1, Math.max(0, (sb(i) - .74) / .12)), q = w * w * (3 - 2 * w); if(q <= 0) continue; const p = P(i), m = (l0 - dot(p, eL)) * q; for(let j = 0; j < 3; j++) D[i * 9 + j] = p[j] + eL[j] * m; const n = norma([0, 1, 2].map(j => D[i * 9 + 3 + j] * (1 - q * .85) + eL[j] * q * .85)); D.set(n, i * 9 + 3); }
    const vao = gl.createVertexArray(); gl.bindVertexArray(vao); gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ARRAY_BUFFER, D, gl.STATIC_DRAW); [[3, 0], [3, 12], [2, 24], [1, 32]].forEach(([n, o], i) => { gl.enableVertexAttribArray(i); gl.vertexAttribPointer(i, n, gl.FLOAT, false, 36, o); });
    gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, new Uint16Array(ix), gl.STATIC_DRAW); gl.bindVertexArray(null);
    const tex = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, tex); gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, true); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, img); gl.generateMipmap(gl.TEXTURE_2D);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
    return { vao, tex, n: ix.length, L, eA, eU, eL, cen: [cx, cy, cz], nado: NADO[id] };
  }

  // un paso del nado: la columna es una onda que crece de la cabeza a la cola
  const E = new Float32Array((N + 1) * 4), V = new Float32Array(N + 1);
  function nada(z, dt){
    const s = z.sp, [f, lam, amp, rig] = s.nado; z.on = Math.min(1, z.on + dt / 1.1); z.t += dt; const t = z.t, on = z.on * z.on * (3 - 2 * z.on);
    const quiere = .92 + .22 * Math.sin(t * .23 + z.az) * Math.sin(t * .37 + 1) + .10 * Math.sin(t * .9), vira = .11 * Math.sin(t * .21 + z.az); z.fz += (quiere - z.fz) * Math.min(1, dt * 1.6); z.gi += (vira - z.gi) * Math.min(1, dt * 1.2);
    const w = f * 6.2832 * (.55 + .45 * z.fz); z.fase += w * dt; const k = 6.2832 / lam, am = amp * (z.an < 130 ? 1.35 : 1) * (.25 + .75 * z.fz) * on, // en chiquito se mueve un poco mas, para que se note
      gi = z.gi * on, en = b => .16 + .84 * Math.pow(Math.max(0, b), 1.45 * rig);
    const y = b => am * (en(b) - .088 * Math.exp(-(((b - .26) / .2) ** 2))) * Math.sin(k * b - z.fase) + gi * (b - .4) * (b - .4), d = 1 / N; let x = 0; const X = [];
    for(let i = N; i >= 0; i--){ const b = 1 - i * d, yy = y(b), th = -Math.atan((y(b + .004) - yy) / .004); if(i < N) x -= Math.cos(th) * d; X[i] = [x, yy, th]; V[i] = -am * en(b) * w * Math.cos(k * b - z.fase); }
    const c = X[Math.round(N * .5)][0]; for(let i = 0; i <= N; i++){ const a = X[i]; E.set([(a[0] - c) * s.L, a[1] * s.L, Math.cos(a[2]), Math.sin(a[2])], i * 4); }
    gl.useProgram(prog); gl.bindVertexArray(s.vao); gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, s.tex); gl.uniform1i(u.tex, 0); gl.uniform4fv(u.E, E); gl.uniform1fv(u.V, V); gl.uniform3fv(u.eA, s.eA); gl.uniform3fv(u.eU, s.eU); gl.uniform3fv(u.eL, s.eL); gl.uniform3fv(u.cen, s.cen); gl.uniform1f(u.L, s.L); gl.uniform1f(u.t, t); gl.uniform1f(u.on, on);
    gl.uniform4f(u.giro, on * (.055 * Math.sin(t * .21 + z.az) - .01), on * .016 * Math.cos(t * .31 + z.az), on * .004 * Math.sin(t * .19), on * (.007 * Math.sin(t * .31 + z.az) + .003 * Math.sin(t * .77))); gl.drawElements(gl.TRIANGLES, s.n, gl.UNSIGNED_SHORT, 0);
  }
  function mide(z){ // tamaño del dibujo = tamaño en pantalla (sin contar giros ni escalas de sus cajas)
    const an = z.c.offsetWidth || z.an; if(!an) return; z.an = an; const w = Math.max(24, Math.min(900, Math.round(an * Math.min(2, devicePixelRatio || 1) * (an > 70 ? detalle : 1)))); if(z.w !== w){ z.w = w; z.h = Math.round(w * AS); z.nuevo = true; }
  }
  const oculto = c => !!c.closest('.skc-deck-card:not(.is-active)'); // en el mazo solo nada el de la carta de encima
  // cada tiburon tiene su puesto en el lienzo comun, que solo mide lo necesario
  let firma = '';
  function acomoda(zs){
    const f = zs.map(z => z.n + ':' + z.w).join(); if(f === firma) return; firma = f;
    const W = zs.some(z => z.w > 512) ? 1024 : zs.some(z => z.w > 200) || zs.length > 4 ? 512 : 256; let x = 0, y = 0, alto = 0;
    for(const z of zs){ if(x + z.w > W){ x = 0; y += alto + 2; alto = 0; } z.px = x; z.py = y; x += z.w + 2; alto = Math.max(alto, z.h); }
    const H = [32, 64, 128, 256, 384, 512, 768, 1024, 1536, 2048].find(h => h >= y + alto) || 4096; if(lienzo.width !== W || lienzo.height !== H){ lienzo.width = W; lienzo.height = H; }
  }
  function pinta(lista, dt){
    if(!lista.length) return; const H = lienzo.height;
    for(const z of lista){ gl.viewport(z.px, z.py, z.w, z.h); gl.scissor(z.px, z.py, z.w, z.h); gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT); nada(z, dt * (z.saltos || 1)); }
    const foto = lienzo.transferToImageBitmap ? lienzo.transferToImageBitmap() : lienzo; // una sola copia por cuadro para todos
    for(const z of lista){ if(z.nuevo){ z.c.width = z.w; z.c.height = z.h; z.nuevo = false; } else z.g.clearRect(0, 0, z.w, z.h); z.g.drawImage(foto, z.px, H - z.py - z.h, z.w, z.h, 0, 0, z.w, z.h); }
    if(foto.close) foto.close();
  }
  function cuadro(ms){
    raf = 0; if(muerto) return; const hay = [...vivos.values()].filter(z => z.ve); if(!hay.length || document.hidden){ antes = 0; return; } raf = requestAnimationFrame(cuadro);
    if(!antes) antes = ms - paso; const va = ms - antes; if(va < paso - 3) return; antes = ms; const dt = Math.min(.08, va / 1000); turno++;
    if(turno % 10 === 1) tapa = document.querySelector('.skc-share-top,.skc-evo'); // con una ventana encima, los de atras descansan
    const lista = []; for(const z of hay){ if(tapa && !tapa.contains(z.c)) continue; if(turno % 20 === z.n % 20){ if(!z.c.isConnected){ quita(z); continue; } mide(z); } if(z.mazo && oculto(z.c)) continue; const chico = z.an < 72; if(chico && (turno + z.n) % 2) continue; z.saltos = chico ? 2 : 1; lista.push(z); } // los chiquitos, a la mitad de cuadros
    const t0 = performance.now(); try{ acomoda(hay); pinta(lista, dt); }catch(e){ apaga(); return; } costo += performance.now() - t0; cuenta++;
    if(cuenta >= 45){ const m = costo / cuenta; costo = cuenta = 0; if(m > 9 && !window.SKC_NADO_PRUEBA){ if(paso < 40) { paso = 50; detalle = .75; vivos.forEach(mide); } else if(m > 16) apaga(); } else if(m < 2.5 && !tactil && paso < 40 && paso > 20 && (navigator.hardwareConcurrency || 4) > 4) paso = 1000 / 60; } // se acomoda solo a cada equipo
  }
  const sigue = () => { if(!raf && !muerto) raf = requestAnimationFrame(cuadro); };

  function quita(z){ ojo.unobserve(z.c); vivos.delete(z.c); }
  function apaga(){ muerto = true; cancelAnimationFrame(raf); raf = 0; vivos.forEach(z => { if(z.c.isConnected) z.c.replaceWith(z.img); }); vivos.clear(); } // vuelve la imagen de siempre
  let num = 0, tapa = null;
  async function adopta(img){
    const id = (img.getAttribute('src').match(/rangos\/(\w+)\.webp/) || [])[1]; if(!MEDIDAS[id]) return;
    if(!gl && !arranca()){ muerto = true; return; }
    const sp = await (especies[id] = especies[id] || especie(id)); if(muerto || !img.isConnected) return;
    if(!img.complete || !img.naturalWidth) await new Promise(r => { img.addEventListener('load', r, { once: true }); img.addEventListener('error', r, { once: true }); }); if(muerto || !img.isConnected || !img.offsetWidth) { vistos.delete(img); return; }
    const c = document.createElement('canvas'), z = { c, img, sp, g: null, on: 0, t: 0, az: num * 2.4, fz: 1, gi: 0, fase: num * 1.9, n: num++, ve: true, an: img.offsetWidth, mazo: !!img.closest('.skc-deck-card') };
    c.className = img.className; c.classList.add('skc-nada'); if(img.getAttribute('style')) c.setAttribute('style', img.getAttribute('style')); c.style.aspectRatio = '900/487'; c.setAttribute('aria-hidden', 'true'); c.dataset.tib = id; z.g = c.getContext('2d');
    mide(z); acomoda([...vivos.values()].filter(q => q.ve).concat(z)); pinta([z], 0); img.replaceWith(c); vivos.set(c, z); ojo.observe(c); sigue(); // el primer cuadro es identico a la imagen: no se nota el cambio
  }
  const ojo = new IntersectionObserver(es => { for(const e of es){ const z = vivos.get(e.target); if(z){ z.ve = e.isIntersecting; if(z.ve) sigue(); } else if(e.isIntersecting && e.target.tagName === 'IMG'){ ojo.unobserve(e.target); adopta(e.target).catch(() => { muerto = !gl || gl.isContextLost(); }); } } }, { rootMargin: '80px' });
  document.addEventListener('visibilitychange', () => { if(!document.hidden) sigue(); });
  window.skcNado = {
    busca(raiz){ if(muerto || menos.matches) return; (raiz || document).querySelectorAll(SEL).forEach(i => { if(vistos.has(i)) return; vistos.add(i); ojo.observe(i); }); },
    estado: () => ({ vivos: vivos.size, viendo: [...vivos.values()].filter(z => z.ve).length, paso: Math.round(paso), detalle, muerto, gl: !!gl, costo: cuenta ? costo / cuenta : 0 }),
  };
})();
