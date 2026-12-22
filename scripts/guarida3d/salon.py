# Ciudad que se ve por el ventanal de las salas (assets/img/guarida3d/salon.webp). Sale de ciudad.webp, la misma foto del mapa, con las luces mucho mas
# prendidas: ventanas, calles y torres. La ciudad es co-protagonista (Juan, 22-dic-2026, con fotos de restaurantes con vista a la ciudad). El agua y los
# edificios siguen azules y de noche; lo calido son SOLO las lucecitas. Uso: python3 scripts/guarida3d/salon.py
from pathlib import Path
import numpy as np
from PIL import Image, ImageFilter
D = Path(__file__).resolve().parents[2] / 'assets/img/guarida3d'
f = Image.open(D / 'ciudad.webp').convert('RGB').resize((2560, 1440), Image.LANCZOS); H, W = 1440, 2560
im8 = lambda m: Image.fromarray((np.clip(m, 0, 1) * 255).astype(np.uint8))
bor = lambda im, r: np.asarray(im.filter(ImageFilter.GaussianBlur(r)), np.float32) / 255
Y = lambda c: c @ np.array([.3, .55, .15], np.float32)
n = np.asarray(f, np.float32) / 255; a = bor(f, .5); yy = np.linspace(1, 0, H, dtype=np.float32)[:, None]  # yy: 1 arriba, 0 abajo
ciudad = np.clip((.80 - yy) / .10, 0, 1)  # la superficie del agua no lleva lucecitas
# lo que brilla mas que su alrededor = ventanas y calles prendidas
d = np.clip(Y(n) - Y(bor(f, 7)), 0, 1); tib = np.clip((n[..., 0] - n[..., 2] * .72) * 5, 0, 1); frio = np.clip((n[..., 2] - n[..., 0] * 1.15) * 4, 0, 1)
luz = np.clip((d - .018 - .022 * frio) * 7.5, 0, 1) * ciudad * (1 - .50 * frio)  # las frias, menos: si no, el agua se llena de puntitos blancos
AM = np.array([1., .56, .20], np.float32); CR = np.array([1., .74, .42], np.float32); CI = np.array([.42, .82, 1.], np.float32)
rng = np.random.default_rng(7); g = np.asarray(Image.fromarray((rng.random((90, 160)) * 255).astype(np.uint8)).resize((W, H), Image.NEAREST), np.float32)[..., None] / 255
tono = AM * g + CR * (1 - g); k = np.clip(tib + (1 - frio) * .75, 0, 1)[..., None]; col = tono * k + CI * (1 - k)
roca = np.clip((.27 - yy) / .05, 0, 1) * np.clip((.36 - np.linspace(0, 1, W, dtype=np.float32)[None, :]) / .06, 0, 1); luz *= 1 - roca  # las piedras de abajo no
a = a * np.array([.74, .84, .96], np.float32) + luz[..., None] * col * .80
# el halo de cada luz y, abajo entre los edificios, el resplandor de la ciudad entera
cal = luz * k[..., 0]
def halo(m, r): return bor(im8(m), r)[..., None]
a += AM * (halo(cal, 2.4) * .50 + halo(cal, 11) * .62 + halo(np.clip(cal * 1.6, 0, 1), 46) * .55)
a += CI * (halo(luz * (1 - k[..., 0]), 9) * .45)
a += np.array([1., .60, .30], np.float32) * halo(np.clip(cal * 2.2, 0, 1), 90) * np.exp(-((yy - .34) / .17) ** 2)[..., None] * .42  # resplandor de la ciudad a lo lejos
m = a.max(-1, keepdims=True); a *= np.where(m > .70, .70 + .30 * np.tanh((m - .70) / .45), m) / np.maximum(m, 1e-4)  # sin quemar: lo calido se queda calido, no se vuelve blanco
a = bor(im8(a), .35)  # un pelo fuera de foco: el tiburon es lo unico del todo nitido
im8(a).save(D / 'salon.webp', quality=76, method=6); print((D / 'salon.webp').stat().st_size // 1024, 'KB')
