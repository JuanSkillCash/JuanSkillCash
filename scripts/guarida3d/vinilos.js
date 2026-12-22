// Vinilos pegados en el cristal de las salas (assets/img/guarida3d/vinilos.webp): publicidad sin enlace. Uno debajo del otro, de 1000 x 440 cada uno.
// No es un dibujo a color: cada canal dice que hay en ese punto. Rojo = pelicula esmerilada, verde = letra blanca, azul = verde de Bitunix; negro = vidrio limpio.
// Para cambiar un texto: editarlo aqui, correr  node scripts/guarida3d/vinilos.js  y subir V en principal.js. Otro vinilo = otra <section> (y VINILOS en galeria.js).
const { chromium } = require('playwright'), fs = require('fs'), path = require('path'), { execFileSync } = require('child_process');
const R = path.join(__dirname, '../..'), b64 = (f, t) => `data:${t};base64,${fs.readFileSync(path.join(R, f)).toString('base64')}`;
const pie = fs.readFileSync(path.join(R, 'index.html'), 'utf8'), icono = n => (pie.match(new RegExp(`aria-label="${n}">\\s*<svg[^>]*>(.*?)</svg>`)) || [])[1]; // los mismos iconos del pie de pagina
const HILOS = '<path d="M12.186 24h-.007c-3.581-.024-6.334-1.205-8.184-3.509C2.35 18.44 1.5 15.586 1.472 12.01v-.017c.03-3.579.879-6.43 2.525-8.482C5.845 1.205 8.6.024 12.18 0h.014c2.746.02 5.043.725 6.826 2.098 1.677 1.29 2.858 3.13 3.509 5.467l-2.04.569c-1.104-3.96-3.898-5.984-8.304-6.015-2.91.022-5.11.936-6.54 2.717C4.307 6.504 3.616 8.914 3.589 12c.027 3.086.718 5.496 2.057 7.164 1.43 1.783 3.631 2.698 6.54 2.717 2.623-.02 4.358-.631 5.8-2.045 1.647-1.613 1.618-3.593 1.09-4.798-.31-.71-.873-1.3-1.634-1.75-.192 1.352-.622 2.446-1.284 3.272-.886 1.102-2.14 1.704-3.73 1.79-1.202.065-2.361-.218-3.259-.801-1.063-.689-1.685-1.74-1.752-2.964-.065-1.19.408-2.285 1.33-3.082.88-.76 2.119-1.207 3.583-1.291a13.853 13.853 0 0 1 3.02.142c-.126-.742-.375-1.332-.75-1.757-.513-.586-1.308-.883-2.359-.89h-.029c-.844 0-1.992.232-2.721 1.32L7.734 7.847c.98-1.454 2.568-2.256 4.478-2.256h.044c3.194.02 5.097 1.975 5.287 5.388.108.046.216.094.321.142 1.49.7 2.58 1.761 3.154 3.07.797 1.82.871 4.79-1.548 7.158-1.85 1.81-4.094 2.628-7.277 2.65Zm1.003-11.69c-.242 0-.487.007-.739.021-1.836.103-2.98.946-2.916 2.143.067 1.256 1.452 1.839 2.784 1.767 1.224-.065 2.818-.543 3.086-3.71a10.5 10.5 0 0 0-2.215-.221z"/>'; // el del pie de pagina, en grande, se ve como una mancha
const ic = n => n === 'Threads' ? `<svg viewBox="-1.6 -1.6 27.2 27.2" fill="#ff0">${HILOS}</svg>` : `<svg viewBox="0 0 24 24" fill="#ff0">${icono(n)}</svg>`;
const HTML = `<style>
@font-face{font-family:P;font-weight:500;src:url(${b64('assets/fonts/Poppins-Medium.ttf', 'font/ttf')})}@font-face{font-family:P;font-weight:700;src:url(${b64('assets/fonts/Poppins-Bold.ttf', 'font/ttf')})}@font-face{font-family:P;font-weight:800;src:url(${b64('assets/fonts/Poppins-ExtraBold.ttf', 'font/ttf')})}
*{margin:0;box-sizing:border-box}body{background:#000;width:1000px;font-family:P;color:#ff0}
section{width:1000px;height:440px;padding:10px}.v{height:100%;border-radius:34px;background:#f00;position:relative;display:flex;flex-direction:column;align-items:center;justify-content:center}
.v:before{content:"";position:absolute;inset:15px;border:3px solid rgb(255,105,0);border-radius:21px}
p{font-weight:500;font-size:42px;line-height:1.1}.cod{font-weight:800;font-size:122px;line-height:1.04;letter-spacing:.035em;margin-right:-.035em}
h2{font-weight:800;font-size:88px;line-height:1;letter-spacing:-.015em;margin-bottom:26px}.r{display:grid;grid-template-columns:auto auto;gap:14px 26px;align-items:center;font-weight:700;font-size:56px;line-height:1}.r span{display:flex;gap:14px;justify-content:flex-end}.r svg{width:58px;height:58px;display:block}
canvas{display:block;margin:12px 0 22px}
</style><section><div class="v"><canvas width="560" height="104"></canvas><p>Regístrate con el código</p><div class="cod">SKLL20</div></div></section>
<section><div class="v"><h2>Sígueme</h2><div class="r"><span>${ic('TikTok')}</span>@juanskll<span>${ic('Instagram')}${ic('Threads')}</span>@juanskillcash</div></div></section>`;
(async () => {
  const b = await chromium.launch(), p = await b.newPage({ viewport: { width: 1000, height: 880 } }); await p.setContent(HTML);
  await p.evaluate(async src => { // logo: la hoja verde va en azul (tinta de Bitunix) y las letras blancas en verde (tinta blanca), sobre la pelicula
    await document.fonts.ready; const i = new Image(); i.src = src; await i.decode(); const c = document.querySelector('canvas'), g = c.getContext('2d'); g.imageSmoothingQuality = 'high'; g.drawImage(i, 0, 0, c.width, c.height);
    const d = g.getImageData(0, 0, c.width, c.height), q = d.data; for (let k = 0; k < q.length; k += 4) { const hoja = q[k + 1] - q[k + 2] > 90, a = q[k + 3]; q[k] = 255; q[k + 1] = hoja ? 0 : a; q[k + 2] = hoja ? a : 0; q[k + 3] = 255; } g.putImageData(d, 0, 0);
  }, b64('assets/img/logo-partner-wordmark.png', 'image/png'));
  const tmp = path.join(require('os').tmpdir(), 'vinilos.png'); await p.screenshot({ path: tmp }); await b.close();
  execFileSync('python3', ['-c', 'import sys; from PIL import Image; Image.open(sys.argv[1]).convert("RGB").save(sys.argv[2], lossless=True, method=6)', tmp, path.join(R, 'assets/img/guarida3d/vinilos.webp')]); fs.unlinkSync(tmp);
})();
