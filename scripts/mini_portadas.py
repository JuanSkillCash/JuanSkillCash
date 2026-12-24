#!/usr/bin/env python3
"""Portadas de The Economist: hace la miniatura (mini.webp) de cada portada que no la tenga, o cuya portada sea mas nueva.
La usan los montones del estante y la fila de portadas. Correrlo despues de sumar o cambiar una portada. Necesita Pillow."""
import pathlib
from PIL import Image

RAIZ = pathlib.Path(__file__).resolve().parent.parent / 'assets' / 'portadas'
for foto in sorted(RAIZ.glob('*/portada.webp')):
    mini = foto.with_name('mini.webp')
    if mini.exists() and mini.stat().st_mtime >= foto.stat().st_mtime:
        continue
    im = Image.open(foto).convert('RGB')
    im.thumbnail((240, 330), Image.LANCZOS)
    im.save(mini, quality=78, method=6)
    print(mini.relative_to(RAIZ), mini.stat().st_size // 1024, 'KB')
