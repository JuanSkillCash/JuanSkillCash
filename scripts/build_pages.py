"""Arma las etiquetas <script>/<link rel=preload> de los modulos de assets/js/app/ en index.html
(con ?v= = hash del contenido de cada archivo) y copia index.html a 404.html.

Uso: python3 scripts/build_pages.py   (correrlo despues de editar CUALQUIER archivo de assets/js/app/,
assets/css/app.css o assets/js/arrecife.js - asi nunca hay que cambiar un ?v= a mano)
"""
import glob, hashlib, json, os, re

def ver(path):
    return hashlib.sha1(open(path, 'rb').read()).hexdigest()[:8]

# archivos que se cargan BAJO DEMANDA desde un modulo (loadScriptOnce('/ruta?v=...')): su ?v= se
# recalcula aqui, ANTES de calcular el ?v= de los modulos (cambia el contenido del modulo)
LAZY = {'assets/js/guarida-guia.js': 'assets/js/journal.js', 'assets/js/journal.js': 'assets/js/app/01-core-01-base.js', # en este orden: el primero le cambia el contenido al segundo
        'assets/js/progreso.js': 'assets/js/app/29d-core-06c-progreso.js', 'assets/js/nado.js': 'assets/js/app/29d-core-06c-progreso.js', 'assets/js/guarida3d.js': 'assets/js/app/29e-guarida3d.js',
        'assets/js/portadas-btc.js': 'assets/js/portadas.js', # antes que portadas.js: le cambia el contenido
        'assets/js/portadas.js': 'assets/js/app/29f-portadas.js', 'assets/css/portadas.css': 'assets/js/app/29f-portadas.js', 'assets/js/aliados3d.js': 'assets/js/app/29g-aliados.js',
        'assets/js/hero-progress.js': 'assets/js/app/01-core-01-base.js', 'assets/js/colmillos.js': 'assets/js/app/01-core-01-base.js'}
for _lazy, _mod in LAZY.items():
    _txt = open(_mod).read()
    _new = re.sub(r'/' + re.escape(_lazy) + r'\?v=[0-9a-z]+', f'/{_lazy}?v={ver(_lazy)}', _txt)
    if _new != _txt:
        open(_mod, 'w').write(_new)

MODULES = sorted(glob.glob('assets/js/app/*.js'))

def module_tags(mods, kind):
    if kind == 'script':
        return '\n'.join(f'<script src="/{m}?v={ver(m)}"></script>' for m in mods)
    return '\n'.join(f'<link rel="preload" as="script" href="/{m}?v={ver(m)}" fetchpriority="low">' for m in mods)

def fill_markers(html, mods):
    for kind in ('script', 'preload'):
        start, end = f'<!-- app-modules:{kind}:start -->', f'<!-- app-modules:{kind}:end -->'
        pat = re.compile(re.escape(start) + r'.*?' + re.escape(end), re.S)
        assert len(pat.findall(html)) == 1, kind
        html = pat.sub(lambda m: start + '\n' + module_tags(mods, kind) + '\n' + end, html)
    return html

# la portada no trae de entrada el modulo de indicadores: solo su direccion (ver skcNeedIndic en 01-core-01-base.js).
# Las paginas que lo usan de una vez (indicadores, Mi Arrecife) si lo traen.
INDIC = next(m for m in MODULES if m.endswith('-indicadores.js'))
def home_modules(html):
    html = fill_markers(html, [m for m in MODULES if m != INDIC])
    return html.replace('<!-- app-modules:script:start -->\n', f'<!-- app-modules:script:start -->\n<script>window.SKC_INDIC_SRC = "/{INDIC}?v={ver(INDIC)}";</script>\n', 1)

# en las paginas propias la portada nunca se muestra: escondida desde el principio no baja sus fotos ni se alcanza a ver
HIDE_HOME = '<style>#categoryOverviewGrid,#marketDashboardBlock,#favoritesSection,.hero-mascot,.crypto-ticker{display:none!important}</style>'

def bump_static(html):
    # TODO .js / .css del sitio que lleve ?v= (sw.js solo guarda los que traen el hash de su contenido)
    return re.sub(r'/(assets/[\w./-]+\.(?:js|css))\?v=[0-9a-z]+', lambda m: f'/{m.group(1)}?v={ver(m.group(1))}' if os.path.exists(m.group(1)) else m.group(0), html)

# ---- paginas propias ----------------------------------------------------------------------------
# Cada una se arma a partir de index.html quitando lo que no usa. 'modules' = ademas de los core-*.
# 'categories' = .tool-section que se conservan; 'modals' = .modal-overlay (por id) que se conservan
# ademas de CORE_MODALS. Todo lo que se quita y se navega hacia alla pasa a ser una carga de
# pagina real (ver skcPageHas en 01-core-01-base.js).
CORE_MODALS = ['profileModal', 'telegramModal', 'legalModal', 'bitunixModal']
# Un "paquete" por categoria: todas las paginas de esa categoria (la categoria y cada herramienta)
# traen lo mismo, asi moverse entre herramientas de la misma categoria sigue siendo instantaneo; solo
# cambiar de categoria carga otra pagina. Las rutas (titulo y descripcion de cada una) estan en
# scripts/pages.json. Mi Arrecife ('full': True) tiene su propia direccion pero es la pagina
# completa: sus widgets son pedazos reales de TODAS las demas herramientas e indicadores.
BUNDLES = {
    'trading': {
        'categories': ['trading'],
        'tools': ['calculadora', 'rentabilidad', 'dca'],
        'modals': ['calcModal', 'profitModal', 'dcaModal'],
        'modules': ['calculadora', 'calculadora-coinm', 'rentabilidad-ventana', 'rentabilidad', 'dca', 'dca-sim'],
    },
    'inversion': {
        'categories': ['inversion'],
        'tools': ['quiz', 'portafolio', 'correlacion', 'mcapcompare', 'fifreedom', 'delistradar', 'newlistradar', 'tokenscanner'],
        'modals': ['quizModal', 'portfolioModal', 'assetDetailModal', 'correlationModal', 'mcapCompareModal', 'fiFreedomModal', 'delistRadarModal', 'newListRadarModal', 'tokenScannerModal'],
        'modules': ['quiz', 'portafolio-sim', 'portafolio', 'correlacion', 'mcapcompare', 'fifreedom', 'radares', 'milista', 'tokenscanner'],
    },
    'guias': {
        'categories': ['guias'],
        'tools': ['glosario', 'mistakes', 'manual'],
        'modals': ['glossaryModal', 'mistakesModal', 'manualModal'],
        'modules': ['glosario-errores-manual'],
    },
    # 'extra_sections': secciones que se conservan (ocultas) sin ser categorias de la pagina - el
    # panel Calendario economico usa la tarjeta de Noticias > Calendario Economico
    'indicadores': {'categories': ['indicadores'], 'extra_sections': ['eventos-calendario'], 'indicadores': True, 'tools': [], 'modals': [], 'modules': ['indicadores']},
    'rangos': {'categories': ['rangos'], 'tools': ['panel-guarida', 'livechart', 'mapa-calor', 'lectura', 'olfato', 'journal', 'brujula', 'barreras', 'ojo', 'vmc', 'matrix', 'trampas', 'rango', 'estela', 'comparacion', 'oro', 'noche', 'carnada', 'marea', 'corrientes', 'ecosonda', 'laboratorio'], 'modals': [], 'modules': ['guarida3d']},
    'portafolio': {'full': True},
    'partners': {'categories': ['partners'], 'tools': [], 'modals': [], 'modules': ['aliados']},
    'campanas': {'categories': ['campanas'], 'tools': [], 'modals': [], 'modules': ['aliados']},
    # Tu Rango: su codigo pesado (assets/js/progreso.js) carga bajo demanda, no es un modulo
    'progreso': {'categories': ['progreso'], 'tools': [], 'modals': [], 'modules': []},
    # Portadas de The Economist (docs/portadas.md)
    'portadas': {'categories': ['portadas'], 'tools': [], 'modals': [], 'modules': ['portadas']},
    'eventos-youtube': {'categories': ['eventos-youtube'], 'tools': [], 'modals': [], 'modules': []},
    'eventos-calendario': {'categories': ['eventos-calendario'], 'tools': [], 'modals': [], 'modules': []},
    'eventos-noticias': {'categories': ['eventos-noticias'], 'tools': [], 'modals': [], 'modules': []},
}
PAGES_FILE = 'scripts/pages.json'
# direcciones viejas de herramientas que se mudaron: se escribe una paginita que lleva a la nueva
REDIRECTS = {
    'indicadores/radar-de-deslistados': 'herramientas/inversion/delistradar',
    'indicadores/radar-de-nuevos-listados': 'herramientas/inversion/newlistradar',
    'herramientas/trading/breakeven': 'herramientas/trading/calculadora',
    'herramientas/trading/fees': 'herramientas/trading/calculadora',
    'herramientas/seguridad/tokenscanner': 'herramientas/inversion/tokenscanner',
    # herramientas eliminadas (dic-2026, La Coraza completa + 3 de Zona de Caza): un link viejo lleva
    # al inicio ('') o a la categoria donde estaban
    'herramientas/seguridad': '',
    'herramientas/seguridad/checklist': '',
    'herramientas/seguridad/walletcompare': '',
    'herramientas/seguridad/approvals': '',
    'herramientas/seguridad/inheritance': '',
    'herramientas/trading/unitconverter': 'herramientas/trading',
    'herramientas/trading/pctcalc': 'herramientas/trading',
    'herramientas/trading/tzclock': 'herramientas/trading',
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

def set_meta(html, route, cfg):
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
    return html

def write_page(route, html, all_routes):
    # se guarda como <ruta>.html (no <ruta>/index.html): GitHub Pages sirve /a/b desde a/b.html
    # directo, mientras que una carpeta obliga a una redireccion extra /a/b -> /a/b/
    # Si la ruta ademas es "carpeta" de otras (ej. /indicadores tiene /indicadores/rsi-mensual), se
    # escribe tambien como <ruta>/index.html: asi funciona sirva GitHub el .html o la carpeta.
    os.makedirs(os.path.dirname(route) or '.', exist_ok=True)
    open(route + '.html', 'w', encoding='utf-8').write(html)
    if any(r.startswith(route + '/') for r in all_routes):
        os.makedirs(route, exist_ok=True)
        open(os.path.join(route, 'index.html'), 'w', encoding='utf-8').write(html)
    return len(html)

def build_page(base_html, page_cfg, all_routes):
    route = page_cfg['route']
    cfg = dict(BUNDLES[page_cfg['bundle']], title=page_cfg['title'], description=page_cfg['description'])
    html = base_html
    if cfg.get('full'):
        return write_page(route, set_meta(fill_markers(html, MODULES), route, cfg), all_routes)
    html = remove_divs(html, r'<div class="tool-section" data-category="([^"]+)"', set(cfg['categories']) | set(cfg.get('extra_sections', [])))
    html = remove_divs(html, r'<div class="modal-overlay[^"]*"[^>]*\bid="([^"]+)"', set(cfg['modals']) | set(CORE_MODALS))
    mods = [m for m in MODULES if module_name(m).startswith('core-') or module_name(m) in cfg['modules']]
    html = fill_markers(html, mods)
    page = {'tools': cfg['tools'], 'categories': cfg['categories'], 'indicadores': bool(cfg.get('indicadores')), 'home': bool(cfg.get('home'))}
    html = html.replace('<!-- app-modules:script:start -->',
                        '<script>window.SKC_PAGE = ' + json.dumps(page) + ';</script>\n<!-- app-modules:script:start -->', 1)
    # Mi Arrecife (arrecife.js) solo en la pagina completa
    html = re.sub(r'<script src="/assets/js/arrecife\.js\?v=[0-9a-f]+"></script>\n?', '', html)
    html = re.sub(r'<link rel="preload" as="script" href="/assets/js/arrecife\.js\?v=[0-9a-f]+"[^>]*>\n?', '', html)
    html = html.replace('</head>', HIDE_HOME + '\n</head>', 1)
    return write_page(route, set_meta(html, route, cfg), all_routes)

def write_redirect(old, new):
    url = 'https://juanskillcash.com/' + new
    os.makedirs(os.path.dirname(old), exist_ok=True)
    open(old + '.html', 'w', encoding='utf-8').write(
        '<!DOCTYPE html>\n<!-- PAGINA GENERADA por scripts/build_pages.py (REDIRECTS) - NO editar a mano -->\n'
        f'<html lang="es"><head><meta charset="utf-8"><title>SkillCash Tools</title><link rel="canonical" href="{url}">'
        f'<meta http-equiv="refresh" content="0; url=/{new}"><script>location.replace("/{new}" + location.search + location.hash)</script></head>'
        f'<body><a href="/{new}">Esta página cambió de lugar: continuar</a></body></html>\n')

# páginas hechas a mano que también van en Google (no las genera este script)
A_MANO = ['herramientas/grafico-pro']

def write_sitemap(routes):
    """sitemap.xml para Google = la home + cada pagina propia de pages.json (asi nunca queda con
    rutas viejas que ya no existen). La fecha solo cambia cuando cambia la lista de rutas."""
    import datetime
    body = ''.join(
        f'  <url>\n    <loc>https://juanskillcash.com/{r}</loc>\n    <changefreq>{"daily" if r.startswith("indicadores") or not r else "weekly"}</changefreq>\n'
        f'    <priority>{"1.0" if not r else ("0.8" if r.count("/") <= 1 else "0.6")}</priority>\n  </url>\n'
        for r in [''] + routes + A_MANO)
    old = open('sitemap.xml', encoding='utf-8').read() if os.path.exists('sitemap.xml') else ''
    if re.sub(r'\s*<lastmod>[^<]*</lastmod>', '', old).endswith(body + '</urlset>\n'):
        return
    today = datetime.date.today().isoformat()
    body = body.replace('</loc>\n', f'</loc>\n    <lastmod>{today}</lastmod>\n')
    open('sitemap.xml', 'w', encoding='utf-8').write(
        '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' + body + '</urlset>\n')

if __name__ == '__main__':
    html = open('index.html', encoding='utf-8').read()
    html = bump_static(home_modules(html))
    open('index.html', 'w', encoding='utf-8').write(html)
    open('404.html', 'w', encoding='utf-8').write(html)
    print('index.html + 404.html:', len(MODULES), 'modulos')
    pages = json.load(open(PAGES_FILE, encoding='utf-8'))
    routes = [p['route'] for p in pages]
    sizes = {}
    for p in pages:
        sizes.setdefault(p['bundle'], build_page(html, p, routes))
    for old, new in REDIRECTS.items():
        write_redirect(old, new)
    # las hechas a mano (Gráfico Pro, La Guarida...) no se generan: solo se les ponen al día los ?v= de sus archivos
    for f in [*glob.glob('herramientas/*.html'), 'mentoria.html', 'skillcash-partners.html']:
        t = open(f, encoding='utf-8').read()
        if 'window.SKC_PAGE' not in t and bump_static(t) != t:
            open(f, 'w', encoding='utf-8').write(bump_static(t))
            print('?v= al día en', f)
    write_sitemap([p['route'] for p in pages if p.get('sitemap', True)])
    for bundle, size in sizes.items():
        n = sum(1 for p in pages if p['bundle'] == bundle)
        print(f'  {bundle}: {n} paginas de {size // 1024} KB')
