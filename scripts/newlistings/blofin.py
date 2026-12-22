"""Blofin: HTML Next.js con __NEXT_DATA__, paginado (?page=N), confirmado en la
investigacion. Dos categorias separadas (Futures-Listing / Spot-Listing) - el market sale
directo de cual URL se consulto, no hace falta adivinar por texto.
Dic-2026: su pagina responde 403 a los robots. Cuando no deja leerla, los futuros nuevos salen de la API publica
oficial de BloFin (la lista de contratos trae la fecha en que se listo cada uno); los de spot quedan sin fuente."""

from __future__ import annotations

import json
import logging
import re
import time
from datetime import datetime, timedelta, timezone

import requests

from .common import (
    Row, DEFAULT_HEADERS, ExchangeBlocked, classify_asset_class_or_ticker, is_noise, split_run, urls_guardadas,
)

log = logging.getLogger("newlistings.blofin")

EXCHANGE = "blofin"
SECTIONS = [
    ("https://blofin.com/en/support/Announcement/Futures-Listing", "futures"),
    ("https://blofin.com/en/support/Announcement/Spot-Listing", "spot"),
]

API_URL = "https://openapi.blofin.com/api/v1/market/instruments"

_NEXT_DATA_RE = re.compile(r'<script id="__NEXT_DATA__"[^>]*>(.*?)</script>', re.S)
_FUTURES_LIST_RE = re.compile(r"to List\s+(.*?)\s*:", re.IGNORECASE)
_FUTURES_PREIPO_PREFIX_RE = re.compile(r"^([A-Z0-9]{1,15})USDT\s+Pre-IPO", re.IGNORECASE)
_SPOT_RE = re.compile(
    r"to List\s+([A-Z0-9]{1,15})/(?:USDT|USD|USDC)\s+for (?:xStocks\s+)?Spot Trading\s*(?:\((\d{4})-(\d{1,2})-(\d{1,2})\))?",
    re.IGNORECASE,
)


def _fetch_page(url: str, page: int) -> tuple[list[dict], int]:
    full_url = url if page == 1 else f"{url}?page={page}"
    resp = requests.get(full_url, headers=DEFAULT_HEADERS, timeout=30)
    if resp.status_code != 200:
        log.warning(f"[blofin] {full_url} respondio {resp.status_code}")
        return [], 1
    m = _NEXT_DATA_RE.search(resp.text)
    if not m:
        log.warning(f"[blofin] no se encontro __NEXT_DATA__ en {full_url}")
        return [], 1
    try:
        data = json.loads(m.group(1))
    except json.JSONDecodeError:
        return [], 1
    page_props = ((data.get("props") or {}).get("pageProps") or {})
    return page_props.get("articles") or [], int(page_props.get("totalPages") or 1)


def _parse_date(s: str) -> datetime | None:
    if not s:
        return None
    try:
        return datetime.strptime(s, "%B %d, %Y at %I:%M %p").replace(tzinfo=timezone.utc)
    except ValueError:
        return None


_CLASES = {"stocks": "stock", "commodities": "commodity", "indices": "index", "crypto": "crypto"}


def filas_de_api(data: dict, ya: set[str], ahora: datetime, dias: int = 30) -> list[Row]:
    rows = []
    for c in data.get("data") or []:
        base, ms = (c.get("baseCurrency") or "").upper(), str(c.get("listTime") or "")
        if not base or not ms.isdigit() or c.get("state") != "live" or (c.get("quoteCurrency") or "").upper() != "USDT" or base in ya:
            continue
        cuando = datetime.fromtimestamp(int(ms) / 1000, timezone.utc)
        if not ahora - timedelta(days=dias) <= cuando <= ahora + timedelta(days=30):
            continue
        title = f"BloFin Futures: {base}USDT Perpetual Contract"
        rows.append(Row(
            exchange=EXCHANGE, symbol=f"{base}USDT", pair_base=base, source_url=f"https://blofin.com/futures/{base}-USDT",
            title=title, asset_class=_CLASES.get((c.get("assetClass") or "").lower()) or classify_asset_class_or_ticker(title, base),
            announced_at=min(cuando, ahora), listed_at=cuando, market="futures",
        ))
    return rows


def _fetch_api() -> list[Row]:
    try:
        r = requests.get(API_URL, headers={"Accept": "application/json"}, timeout=30)
        data = r.json() if r.status_code == 200 else {}
    except (requests.RequestException, ValueError) as e:
        raise ExchangeBlocked(f"[blofin] ni la pagina ni la API respondieron: {type(e).__name__}")
    if not data.get("data"):
        raise ExchangeBlocked(f"[blofin] ni la pagina ni la API trajeron datos (API: {r.status_code})")
    # lo que ya se anuncio antes desde la pagina no se repite con la direccion de la API
    ya = {b for u, (b, m) in urls_guardadas(EXCHANGE).items() if m == "futures" and "/futures/" not in u}
    rows = filas_de_api(data, ya, datetime.now(timezone.utc))
    log.info(f"[blofin] API oficial: {len(data['data'])} contratos, {len(rows)} nuevos en 30 dias")
    return rows


def fetch(max_pages: int = 3) -> list[Row]:
    rows: list[Row] = []
    for base_url, market in SECTIONS:
        page = 1
        total_pages = 1
        while page <= total_pages and page <= max_pages:
            articles, total_pages = _fetch_page(base_url, page)
            if not articles:
                break

            for art in articles:
                title = (art.get("title") or "").strip()
                if not title or is_noise(title):
                    continue
                href = art.get("href", "")
                url = href if href.startswith("http") else "https://blofin.com" + href
                announced_at = _parse_date(art.get("date", ""))

                if market == "futures":
                    m = _FUTURES_LIST_RE.search(title)
                    if m:
                        tickers = split_run(m.group(1))
                    else:
                        m2 = _FUTURES_PREIPO_PREFIX_RE.search(title)
                        tickers = [m2.group(1).upper()] if m2 else []
                    listed_at = None
                else:
                    m = _SPOT_RE.search(title)
                    if m:
                        tickers = [m.group(1).upper()]
                        if m.group(2):
                            y, mo, d = int(m.group(2)), int(m.group(3)), int(m.group(4))
                            listed_at = datetime(y, mo, d, tzinfo=timezone.utc)
                        else:
                            listed_at = None
                    else:
                        tickers = []
                        listed_at = None

                if not tickers:
                    log.warning(f"[blofin] no se pudieron sacar tickers de: {title!r} ({url})")
                    continue

                for base in tickers:
                    asset_class = classify_asset_class_or_ticker(title, base)
                    rows.append(Row(
                        exchange=EXCHANGE, symbol=f"{base}USDT", pair_base=base,
                        source_url=url, title=title, asset_class=asset_class,
                        announced_at=announced_at, listed_at=listed_at, market=market,
                    ))

            page += 1
            if page <= total_pages and page <= max_pages:
                time.sleep(0.5)

    if not rows:
        rows = _fetch_api()
    log.info(f"[blofin] {len(rows)} filas")
    return rows
