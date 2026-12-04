"""Arma las etiquetas <script>/<link rel=preload> de los modulos de assets/js/app/ en index.html
(con ?v= = hash del contenido de cada archivo) y copia index.html a 404.html.

Uso: python3 scripts/build_pages.py   (correrlo despues de editar CUALQUIER archivo de assets/js/app/,
assets/css/app.css o assets/js/arrecife.js - asi nunca hay que cambiar un ?v= a mano)
"""
import glob, hashlib, json, os, re

def ver(path):
    return hashlib.sha1(open(path, 'rb').read()).hexdigest()[:8]

MODULES = sorted(glob.glob('assets/js/app/*.js'))

def module_tags(mods, kind):
    if kind == 'script':
        return '\n'.join(f'<script src="/{m}?v={ver(m)}"></script>' for m in mods)
    return '\n'.join(f'<link rel="preload" as="script" href="/{m}?v={ver(m)}">' for m in mods)

def fill_markers(html, mods):
    for kind in ('script', 'preload'):
        start, end = f'<!-- app-modules:{kind}:start -->', f'<!-- app-modules:{kind}:end -->'
        pat = re.compile(re.escape(start) + r'.*?' + re.escape(end), re.S)
        assert len(pat.findall(html)) == 1, kind
        html = pat.sub(lambda m: start + '\n' + module_tags(mods, kind) + '\n' + end, html)
    return html

def bump_static(html):
    for path in ['assets/css/app.css', 'assets/js/arrecife.js']:
        html = re.sub(r'/' + re.escape(path) + r'\?v=[0-9a-f]+', f'/{path}?v={ver(path)}', html)
    return html

# ---- paginas propias ----------------------------------------------------------------------------
# Cada una se arma a partir de index.html quitando lo que no usa. 'modules' = ademas de los core-*.
# 'categories' = .tool-section que se conservan; 'modals' = .modal-overlay (por id) que se conservan
# ademas de CORE_MODALS. Todo lo que se quita y se navega hacia alla pasa a ser una carga de
# pagina real (ver skcPageHas en 01-core-01-base.js).
CORE_MODALS = ['profileModal', 'telegramModal', 'legalModal', 'bitunixModal', 'colmGameModal', 'colmRouletteModal']
PAGES = {
    'herramientas/trading/calculadora': {
        'title': 'Calculadora de Futuros – SkillCash Tools',
        'description': 'Calculadora de futuros cripto USDT-M y Coin-M: precio de liquidación, stop loss, take profit, riesgo y beneficio con apalancamiento.',
        'tools': ['calculadora'],
        'categories': ['trading'],
        'modals': ['calcModal'],
        'modules': ['calculadora', 'calculadora-coinm'],
    },
}

def div_end(text, start):
    """indice justo despues del </div> que cierra el <div que empieza en start."""
    depth = 0
    for m in re.finditer(r'<!--.*?-->|<div\b|</div\s*>', text[start:], re.S):
        t = m.group(0)
        if t.startswith('<!--'):
            continue
        depth += -1 if t.startswith('</') else 1
        if depth == 0:
            return start + m.end()
    raise ValueError('div sin cierre')

def remove_divs(html, open_pat, keep):
    """quita cada <div> que case con open_pat (grupo 1 = su clave) salvo las de keep."""
    out, pos = [], 0
    for m in re.finditer(open_pat, html):
        if m.start() < pos or m.group(1) in keep:
            continue
        out.append(html[pos:m.start()])
        pos = div_end(html, m.start())
    out.append(html[pos:])
    return ''.join(out)

def module_name(path):
    return re.sub(r'^\d+[a-z]?-', '', os.path.basename(path)[:-3])

def build_page(base_html, route, cfg):
    html = base_html
    html = remove_divs(html, r'<div class="tool-section" data-category="([^"]+)"', set(cfg['categories']))
    html = remove_divs(html, r'<div class="modal-overlay[^"]*"[^>]*\bid="([^"]+)"', set(cfg['modals']) | set(CORE_MODALS))
    mods = [m for m in MODULES if module_name(m).startswith('core-') or module_name(m) in cfg['modules']]
    html = fill_markers(html, mods)
    page = {'tools': cfg['tools'], 'categories': cfg['categories'], 'indicadores': False}
    html = html.replace('<!-- app-modules:script:start -->',
                        '<script>window.SKC_PAGE = ' + json.dumps(page) + ';</script>\n<!-- app-modules:script:start -->', 1)
    # Mi Arrecife (arrecife.js) solo en la pagina completa
    html = re.sub(r'<script src="/assets/js/arrecife\.js\?v=[0-9a-f]+"></script>\n?', '', html)
    html = re.sub(r'<link rel="preload" as="script" href="/assets/js/arrecife\.js\?v=[0-9a-f]+">\n?', '', html)
    html = re.sub(r'<title>[^<]*</title>', '<title>' + cfg['title'] + '</title>', html, count=1)
    html = re.sub(r'(<meta name="description" content=")[^"]*(")', lambda m: m.group(1) + cfg['description'] + m.group(2), html, count=1)
    # vista previa al compartir (WhatsApp/redes) y URL canonica propias de esta pagina
    url = 'https://juanskillcash.com/' + route
    for prop, val in [('og:title', cfg['title']), ('og:description', cfg['description']), ('og:url', url)]:
        html = re.sub(r'(<meta property="' + prop + r'" content=")[^"]*(")', lambda m: m.group(1) + val + m.group(2), html, count=1)
    for name, val in [('twitter:title', cfg['title']), ('twitter:description', cfg['description'])]:
        html = re.sub(r'(<meta name="' + name + r'" content=")[^"]*(")', lambda m: m.group(1) + val + m.group(2), html, count=1)
    html = html.replace('</title>', '</title>\n<link rel="canonical" href="' + url + '">', 1)
    html = html.replace('<head>', '<head>\n<!-- PAGINA GENERADA por scripts/build_pages.py a partir de index.html - NO editar a mano -->', 1)
    # se guarda como <ruta>.html (no <ruta>/index.html): GitHub Pages sirve /a/b desde a/b.html
    # directo, mientras que una carpeta obliga a una redireccion extra /a/b -> /a/b/
    os.makedirs(os.path.dirname(route), exist_ok=True)
    open(route + '.html', 'w', encoding='utf-8').write(html)
    print(f'{route}.html: {len(html) // 1024} KB, {len(mods)} modulos')

if __name__ == '__main__':
    html = open('index.html', encoding='utf-8').read()
    html = bump_static(fill_markers(html, MODULES))
    open('index.html', 'w', encoding='utf-8').write(html)
    open('404.html', 'w', encoding='utf-8').write(html)
    print('index.html + 404.html:', len(MODULES), 'modulos')
    for route, cfg in PAGES.items():
        build_page(html, route, cfg)
