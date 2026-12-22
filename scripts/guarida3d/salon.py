# Ciudad que se ve por el ventanal de las salas (assets/img/guarida3d/salon.webp). Sale de ciudad.webp, la misma foto del mapa: un poco fuera de
# foco (el protagonista es el tiburon) y con sus lucecitas prendidas; sigue siendo de noche (a Juan le encanta asi). Aqui NO se agrega luz calida: esa va adentro, en el salon (Juan). Uso: python3 scripts/guarida3d/salon.py
from pathlib import Path
import numpy as np
from PIL import Image, ImageFilter
D = Path(__file__).resolve().parents[2] / 'assets/img/guarida3d'
f = Image.open(D / 'ciudad.webp').convert('RGB').resize((2048, 1152), Image.LANCZOS)
bor = lambda im, r: np.asarray(im.filter(ImageFilter.GaussianBlur(r)), np.float32) / 255
a = bor(f, 1.7)
Y = lambda c: c @ np.array([.3, .55, .15], np.float32)
# levanta apenas las sombras, sin quemar lo que ya brilla
y = Y(a)[..., None]; a = a * (1 + .16 * np.exp(-((y - .20) / .20) ** 2)) + np.array([.000, .006, .014], np.float32)
# las luces de la ciudad dejan un halo suave, con el color que ya tenian
n = np.asarray(f, np.float32) / 255; cal = np.clip(n[..., 0] - n[..., 2] * .92, 0, 1) * np.clip((Y(n) - .16) * 2.2, 0, 1)
def halo(m, r): return bor(Image.fromarray((np.clip(m, 0, 1) * 255).astype(np.uint8)), r)[..., None]
a += np.array([1., .70, .36], np.float32) * (halo(cal * 2.2, 2.2) * .30 + halo(cal * 2.6, 12) * .22)
bri = np.clip(Y(n) - .52, 0, 1) * 1.6; a += np.array([.55, .85, 1.], np.float32) * halo(bri, 9) * .35
a = np.where(a > .75, .75 + .25 * np.tanh((a - .75) / .25), a)
Image.fromarray((np.clip(a, 0, 1) * 255).astype(np.uint8)).save(D / 'salon.webp', quality=74, method=6)
print((D / 'salon.webp').stat().st_size // 1024, 'KB')
