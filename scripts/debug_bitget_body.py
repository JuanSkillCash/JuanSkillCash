"""Diagnostico puntual (no guarda nada): en que parte de la pagina de un aviso de Bitget salen los pares, para leer solo
el aviso y no los "avisos relacionados" del costado."""
import re
import sys

import requests
from bs4 import BeautifulSoup

sys.path.insert(0, "scripts")
from delistings.common import DEFAULT_HEADERS, html_to_text  # noqa: E402

URLS = [
    "https://www.bitget.com/en/support/articles/12560603903633",  # titulo: 4 pares, 25 dic
    "https://www.bitget.com/en/support/articles/12560603903313",  # futuros PNUT y LYN
    "https://www.bitget.com/en/support/articles/12560603903082",  # quita margen: no es un retiro
]
PAR = re.compile(r"\b[A-Z0-9]{2,15}/(?:USDT|USDC|USD|BTC|ETH|BNB)\b")


def ruta(el):
    p, out = el.parent, []
    while p is not None and p.name not in ("body", "[document]"):
        out.append(f"{p.name}#{p.get('id')}.{'.'.join(p.get('class') or [])[:60]}({len(PAR.findall(p.get_text(' ')))} pares, {len(p.get_text())} letras)")
        p = p.parent
    return out


for url in URLS:
    print(f"\n{'=' * 20} {url}")
    resp = requests.get(url, headers=DEFAULT_HEADERS, timeout=20)
    s = BeautifulSoup(resp.text, "html.parser")
    texto = html_to_text(resp.text)
    print("status", resp.status_code, "html", len(resp.text), "texto", len(texto), "pares", len(set(PAR.findall(texto))))
    print("h1:", [h.get_text(strip=True)[:120] for h in s.find_all("h1")], "| article:", len(s.find_all("article")), "| __NEXT_DATA__:", bool(s.find(id="__NEXT_DATA__")))
    vistos = 0
    ultima = None
    for nodo in s.find_all(string=PAR):
        if nodo.parent.name in ("script", "style"):
            continue
        r = ruta(nodo)
        if r != ultima:
            print("-", repr(str(nodo)[:140]))
            print("   ", " < ".join(r[:9]))
            vistos += 1
        ultima = r
        if vistos > 7:
            break
    print("--- texto ---")
    print(re.sub(r"\n\s*\n+", "\n", texto)[:3500])
