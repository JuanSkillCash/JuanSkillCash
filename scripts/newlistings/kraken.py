"""Kraken: su centro de ayuda NO tiene categoria de nuevos listados (se confirmo navegando
"Trading" entero - solo hay delistings). La fuente real es el blog oficial (WordPress),
categoria "Asset Listings" (id 1789, slug asset-listings): blog.kraken.com/wp-json/wp/v2/posts.
Patron unico y consistente: "{TICKER} is available for trading!" - todo spot cripto.
Dic-2026: Kraken cambio su blog y esa API de WordPress ahora da 404. Si falla, se lee el RSS de la misma categoria y,
si tampoco esta, la pagina de la categoria (los avisos conservan su direccion: .../asset-listings/<x>-is-available-for-trading)."""

from __future__ import annotations

import html
import logging
import re
import time
import xml.etree.ElementTree as ET
from datetime import datetime, timezone
from email.utils import parsedate_to_datetime
from urllib.parse import urljoin

import requests
from bs4 import BeautifulSoup

from .common import Row, DEFAULT_HEADERS, ExchangeBlocked, is_noise, urls_guardadas

log = logging.getLogger("newlistings.kraken")

EXCHANGE = "kraken"
LIST_URL = "https://blog.kraken.com/wp-json/wp/v2/posts"
CATEGORY_ID = 1789  # "Asset Listings", confirmado via /wp-json/wp/v2/categories?slug=asset-listings

CATEGORY_URL = "https://blog.kraken.com/category/product/asset-listings"
RSS_URL = "https://blog.kraken.com/rss/asset-listings.xml"  # comprobado el 22-dic-2026
_SLUG_RE = re.compile(r"/asset-listings/([a-z0-9]{1,15})-is-available-for-trading", re.IGNORECASE)
_TITLE_RE = re.compile(r"^([A-Za-z0-9]{1,15})\s+is available for trading!?$", re.IGNORECASE)


def _parse_date_gmt(s: str) -> datetime | None:
    if not s:
        return None
    try:
        return datetime.fromisoformat(s).replace(tzinfo=timezone.utc)
    except ValueError:
        return None


def _get_with_retries(params: dict, max_retries: int = 3):
    resp = None
    for attempt in range(max_retries):
        resp = requests.get(LIST_URL, params=params, headers=DEFAULT_HEADERS, timeout=30)
        if resp.status_code != 429:
            return resp
        wait = resp.headers.get("Retry-After")
        try:
            wait = float(wait)
        except (TypeError, ValueError):
            wait = 2 ** (attempt + 2)  # 4s, 8s, 16s
        log.warning(f"[kraken] 429, esperando {wait}s antes de reintentar (intento {attempt + 1}/{max_retries})")
        time.sleep(wait)
    return resp


def _row(base: str, url: str, title: str, announced_at: datetime | None) -> Row:
    return Row(exchange=EXCHANGE, symbol=f"{base}USDT", pair_base=base, source_url=url.split("?")[0].rstrip("/"),
               title=title, asset_class="crypto", announced_at=announced_at, market="spot")


def filas_de_rss(xml: str) -> list[Row]:
    rows = []
    for item in ET.fromstring(xml).iter("item"):
        title = html.unescape(item.findtext("title") or "").strip()
        m = _TITLE_RE.match(title)
        if not m:
            continue
        try:
            fecha = parsedate_to_datetime(item.findtext("pubDate") or "").astimezone(timezone.utc)
        except (TypeError, ValueError):
            fecha = None
        rows.append(_row(m.group(1).upper(), (item.findtext("link") or "").strip(), title, fecha))
    return rows


def filas_de_html(pagina: str) -> list[Row]:
    rows, vistos = [], set()
    for a in BeautifulSoup(pagina, "html.parser").select('a[href*="-is-available-for-trading"]'):
        url = urljoin(CATEGORY_URL, a["href"]).split("?")[0].rstrip("/")
        m = _SLUG_RE.search(url)
        if not m or url in vistos:
            continue
        vistos.add(url)
        rows.append(_row(m.group(1).upper(), url, f"{m.group(1).upper()} is available for trading!", None))
    return rows


def fecha_de_aviso(pagina: str) -> datetime | None:
    m = re.search(r'"datePublished"\s*:\s*"([^"]+)"', pagina) or \
        re.search(r'<meta[^>]+article:published_time[^>]+content="([^"]+)"', pagina) or \
        re.search(r'<time[^>]+datetime="([^"]+)"', pagina)
    try:
        f = datetime.fromisoformat(m.group(1).replace("Z", "+00:00")) if m else None
    except ValueError:
        return None
    return f.replace(tzinfo=timezone.utc) if f and f.tzinfo is None else f


def _fetch_sin_wordpress() -> list[Row]:
    """Plan B: RSS de la categoria y, si no hay, su pagina. Falla (y el Radar lo muestra) si ninguna trae avisos."""
    vistos = []
    for url, leer in ((RSS_URL, filas_de_rss), (CATEGORY_URL + "/feed", filas_de_rss), (CATEGORY_URL, filas_de_html)):
        try:
            r = requests.get(url, headers=DEFAULT_HEADERS, timeout=30)
            rows = leer(r.text) if r.status_code == 200 else []
            vistos.append(f"{url} -> {r.status_code}, {len(rows)} avisos")
        except (requests.RequestException, ET.ParseError) as e:
            rows = []
            vistos.append(f"{url} -> {type(e).__name__}")
        if rows:
            log.info(f"[kraken] {vistos[-1]}")
            # lo ya guardado no se vuelve a subir: el RSS solo trae el dia y le quitaria la hora exacta que ya tiene
            guardados = urls_guardadas(EXCHANGE)
            rows = [f for f in rows if f.source_url not in guardados]
            for fila in [f for f in rows if not f.announced_at][:12]:
                try:
                    r = requests.get(fila.source_url, headers=DEFAULT_HEADERS, timeout=20)
                    fila.announced_at = fecha_de_aviso(r.text) if r.status_code == 200 else None
                except requests.RequestException:
                    pass
                time.sleep(0.4)
            return rows
    raise ExchangeBlocked("[kraken] sin avisos: " + "; ".join(vistos))


def fetch(max_pages: int = 3) -> list[Row]:
    rows: list[Row] = []
    for page in range(1, max_pages + 1):
        params = {
            "categories": CATEGORY_ID, "per_page": 50, "page": page,
            "_fields": "date_gmt,title,link",
        }
        resp = _get_with_retries(params)
        if resp.status_code != 200:
            if page == 1:
                log.info(f"[kraken] la API del blog respondio {resp.status_code}: se prueba el RSS y la pagina")
                return _fetch_sin_wordpress()
            log.warning(f"[kraken] pagina {page} respondio {resp.status_code}: {resp.text[:300]}")
            break
        items = resp.json()
        if not items:
            break

        for item in items:
            raw_title = (item.get("title") or {}).get("rendered") or ""
            title = html.unescape(raw_title).strip()
            if not title or is_noise(title):
                continue
            url = item.get("link", "")
            announced_at = _parse_date_gmt(item.get("date_gmt", ""))

            m = _TITLE_RE.match(title)
            if not m:
                log.warning(f"[kraken] no se pudieron sacar tickers de: {title!r} ({url})")
                continue
            base = m.group(1).upper()

            rows.append(Row(
                exchange=EXCHANGE, symbol=f"{base}USDT", pair_base=base,
                source_url=url, title=title, asset_class="crypto",
                announced_at=announced_at, market="spot",
            ))

        if len(items) < 50:
            break
        time.sleep(0.5)

    log.info(f"[kraken] {len(rows)} filas")
    return rows or _fetch_sin_wordpress()
