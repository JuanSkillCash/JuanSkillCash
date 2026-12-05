"""Recorta una ilustracion de tiburon de rango (docs/rangos-tiburones-cicatrices.md): encuadre 122:66
sin el sello "Made with AI", voltea si mira a la izquierda (flip=1) y quita el fondo liso.
Uso: python3 scripts/recortar_tiburon_rango.py <origen.jpg> assets/img/rangos/<id>.webp <flip 0|1> <x0> <y0>
Deja vistas previas sobre fondo oscuro y claro en el scratchpad (cambiar la ruta si hace falta)."""
import sys
from PIL import Image, ImageOps
import numpy as np
from scipy import ndimage
src, dst, flip = sys.argv[1], sys.argv[2], sys.argv[3] == '1'
x0, y0 = int(sys.argv[4]), int(sys.argv[5])
im = Image.open(src).convert('RGB')
a0 = np.asarray(im).astype(float)
bg = np.median(np.concatenate([a0[100:300,5:40].reshape(-1,3), a0[-120:-10,5:300].reshape(-1,3)]),axis=0)
W=1180; H=round(W*66/122)
c = im.crop((x0,y0,x0+W,y0+H))
if flip: c = ImageOps.mirror(c)
arr = np.asarray(c).astype(float)
d = np.sqrt(((arr-bg)**2).sum(-1))
solid = ndimage.binary_closing(d > 22, iterations=3)
solid = ndimage.binary_fill_holes(solid)
lab, n = ndimage.label(solid); sizes = ndimage.sum(solid, lab, range(1,n+1))
solid = ndimage.binary_fill_holes(lab == (np.argmax(sizes)+1))
soft = np.clip((d-6)/22,0,1)
inner = ndimage.binary_erosion(solid, iterations=2)
alpha = np.where(inner, 1.0, np.where(solid, soft, 0.0))
alpha = ndimage.gaussian_filter(alpha, 0.8)
a3 = np.clip(alpha,1e-3,1)[...,None]
col = np.clip((arr - (1-a3)*bg)/a3, 0, 255)
out = Image.fromarray(np.dstack([col, alpha*255]).astype(np.uint8),'RGBA').resize((900, round(900*H/W)), Image.LANCZOS)
out.save(dst, 'WEBP', quality=88, method=6)
for name,cc in [('dark',(12,16,52)),('light',(240,242,248))]:
    b = Image.new('RGBA', out.size, cc+(255,)); b.alpha_composite(out); b.convert('RGB').save(f'/tmp/prev-rango-{name}.png')
print('bg', bg)
