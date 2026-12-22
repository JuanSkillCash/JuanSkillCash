#!/usr/bin/env python3
"""Volumen de los 7 tiburones para que naden en todo el sitio (assets/js/nado.js).
Pasa los mapas de volumen de La Guarida 3D (assets/img/guarida3d/vol-*.png) al encuadre de las
imagenes de rango (assets/img/rangos/*.webp, 900x487) y los junta en una sola imagen liviana:
una fila por tiburon; a la izquierda el relieve, a la derecha que tan lejos del cuerpo esta cada
punto de una aleta. Imprime las medidas (MEDIDAS) que van en nado.js.
Uso: python3 scripts/nado_volumen.py   (correrlo solo si cambia una ilustracion de rango)"""
import json, re, numpy as np
from PIL import Image
G, R, W, H = 'assets/img/guarida3d/', 'assets/img/rangos/', 226, 122
F = json.loads(re.search(r'FICHAS = (\{.*\});', open('scripts/guarida3d/fichas.js').read()).group(1))
ids = ['cria', 'explorador', 'cazador', 'depredador', 'gran_blanco', 'ballena', 'alfa']
hoja, med = Image.new('L', (W * 2, H * len(ids))), {}
caja = lambda im: im.convert('RGBA').getchannel('A').point(lambda a: 255 * (a > 8)).getbbox()
for i, n in enumerate(ids):
    f, t, r = F[n], Image.open(f'{G}tib-{n}.webp'), Image.open(f'{R}{n}.webp')
    a, b = caja(t), caja(r); e = (b[2] - b[0]) / (a[2] - a[0]); ox, oy = b[0] - a[0] * e, (b[1] + b[3]) / 2 - (a[1] + a[3]) / 2 * e
    v = np.asarray(Image.open(f'{G}vol-{n}.png').convert('RGB')).astype('f4'); alt = (v[..., 0] * 256 + v[..., 1]) / 65535 * 255; k = 900 / W; q = v.shape[1] / t.width
    for j, c in enumerate([alt, v[..., 2]]): # celda (x, y) de la hoja -> punto del mapa original (fuera del recorte se repite el borde)
        m = Image.fromarray(np.pad(c, 200, mode='edge')).transform((W, H), Image.AFFINE, (k / e * q, 0, (0 - ox) / e * q + 200, 0, k / e * q, (0 - oy) / e * q + 200), Image.BICUBIC)
        hoja.paste(Image.fromarray(np.clip(np.asarray(m), 0, 255).astype('u1')), (j * W, i * H))
    kk = t.width * e / r.width; med[n] = [round(x, 4) for x in ((ox + t.width * e / 2) / r.width - .5, .5 * r.height / r.width - (oy + t.height * e / 2) / r.width + f['y'][1] * kk, f['p'][1] * kk, f['y'][0], f['p'][0], kk, f['z'] * kk)]
hoja.save(R + 'volumen.webp', quality=88, method=6); print(json.dumps(med))
