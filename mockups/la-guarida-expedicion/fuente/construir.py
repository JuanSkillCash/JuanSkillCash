#!/usr/bin/env python3
"""Junta todo en ../index.html (un solo archivo que abre con doble clic). Necesita: npm i three esbuild; NODE_DIR=carpeta de node_modules."""
import base64, json, os, subprocess, pathlib
F = pathlib.Path(__file__).parent; N = os.environ.get('NODE_DIR', str(F / 'node_modules'))
b = lambda p, m: f'data:{m};base64,' + base64.b64encode((F / p).read_bytes()).decode()
js = subprocess.run([N + '/.bin/esbuild', str(F / 'principal.js'), '--bundle', '--minify', '--format=iife', '--target=es2021', '--legal-comments=none'], env={**os.environ, 'NODE_PATH': N}, capture_output=True, text=True, check=True).stdout.replace('</script', '<\\/script')
im = {p.stem: b(f'img/{p.name}', 'image/webp') for p in sorted((F / 'img').glob('*.webp')) if p.stem != 'menu'}
fu = ''.join(f"@font-face{{font-family:{n};font-weight:{w};font-display:swap;src:url({b('fuentes/' + a, 'font/woff2')}) format('woff2')}}" for n, w, a in [('Inter', '100 900', 'inter-latin-wght-normal.woff2'), ('Poppins', '600 700', 'poppins-latin-700-normal.woff2'), ('Poppins', '800', 'poppins-latin-800-normal.woff2')])
css = fu + (F / 'estilo.css').read_text().replace('/*menu*/', b('img/menu.webp', 'image/webp'))
h = (F / 'pagina.html').read_text().replace('/*CSS*/', css).replace('/*RECURSOS*/{}', json.dumps(im)).replace('/*JS*/', js)
(F.parent / 'index.html').write_text(h); print(len(h) // 1024, 'KB')
