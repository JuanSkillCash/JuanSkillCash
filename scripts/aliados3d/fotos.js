// Fotos quietas de las escenas (assets/img/aliados/*.webp): lo que se ve mientras carga la 3D o si el equipo no puede. Correr despues de construir.sh:
// node scripts/aliados3d/fotos.js   (nombre.webp = apaisada, objeto a la derecha; nombre-m.webp = centrada, para celular y campañas en dos columnas)
const { chromium } = require('playwright'), fs = require('fs'), path = require('path'), R = path.join(__dirname, '../..');
(async () => {
  const b = await chromium.launch({ args: ['--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
  for (const [ids, suf, w, h, lado] of [[['bitunix', 'zoomex', 'navidad'], '', 1300, 580, .75], [['bitunix', 'zoomex', 'navidad', 'btc', 'posicion'], '-m', 760, 460, .5]]) for (const id of ids) {
    const p = await b.newPage({ viewport: { width: w, height: h }, reducedMotion: 'reduce' }); p.on('pageerror', e => console.log(id, e.message));
    await p.addInitScript(() => { window.SKC_ALIADOS_PRUEBA = 1; for (const k of ['hardwareConcurrency', 'deviceMemory']) Object.defineProperty(Navigator.prototype, k, { get: () => 8 }); });
    await p.goto('about:blank'); await p.setContent(`<style>body{margin:0}.al-escena{position:relative;height:${h}px;--lado:${id === 'navidad' && !suf ? .72 : lado}}canvas{position:absolute;width:100%;height:100%}</style><div class="al-escena" data-escena="${id}"></div>`);
    await p.evaluate(() => { window.SKC_ALIADOS_PRUEBA = 1; }); await p.addScriptTag({ path: path.join(R, 'assets/js/aliados3d.js') }); await p.evaluate(() => SKCAliados3D.monta(document.querySelector('.al-escena')));
    await p.waitForFunction(() => document.querySelector('.al-lista'), null, { timeout: 90000 }); const d = await p.evaluate(() => document.querySelector('canvas').toDataURL('image/webp', .84)); const f = path.join(R, 'assets/img/aliados', id + suf + '.webp'); fs.writeFileSync(f, Buffer.from(d.split(',')[1], 'base64')); console.log(path.basename(f), Math.round(fs.statSync(f).size / 1024) + ' KB'); await p.close();
  }
  await b.close();
})();
