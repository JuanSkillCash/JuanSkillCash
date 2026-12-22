"""MEXC: mismo enfoque que delistings/mexc.py (HTML via Playwright, requests simple da 403 -
confirmado de nuevo en el sondeo). Slug real confirmado: /announcements/new-listings (hermano
exacto de /announcements/delistings que ya usa el otro scraper)."""

from __future__ import annotations

import logging
import re
import time

from bs4 import BeautifulSoup

from delistings.mexc import lee_paginas
from .common import (
    Row, DEFAULT_HEADERS, classify_asset_class, detect_market, extract_tickers, is_noise,
    split_run, _strip_quote_suffix,
)

log = logging.getLogger("newlistings.mexc")

EXCHANGE = "mexc"
BASE = "https://www.mexc.com"
LIST_URL_TMPL = "https://www.mexc.com/announcements/new-listings?page={page}"

_ARTICLE_HREF_SEL = 'a[href*="/announcements/article/"]'

# "First in Market: MEXC to List PH, WM, KMI and MDLZ Stock Futures Trading on Oct 20"
_COMMA_STOCK_FUTURES_RE = re.compile(
    r"to [Ll]ist\s+([A-Z0-9]+(?:\s*,\s*[A-Z0-9]+)*(?:,?\s*and\s+[A-Z0-9]+)?)\s+Stock Futures\b",
)
# "MEXC to List MPLXUSDT Futures in Innovation Zone..." / "MEXC to List GTCUSDT Futures on..."
# "First in Market: QUADRA Now Live on MEXC Meme+"
_NOW_LIVE_RE = re.compile(r"([A-Z0-9]{2,15}) Now Live on MEXC")
_TICKER_FUTURES_RE = re.compile(r"to [Ll]ist\s+([A-Z0-9]{2,15})\s+Futures\b")


def _mexc_tickers(title: str) -> list[str]:
    tickers = extract_tickers(title)
    if tickers:
        return tickers
    m = _COMMA_STOCK_FUTURES_RE.search(title)
    if m:
        return split_run(m.group(1))
    m = _TICKER_FUTURES_RE.search(title)
    if m:
        return [_strip_quote_suffix(m.group(1))]
    m = _NOW_LIVE_RE.search(title)
    if m:
        return [m.group(1)]
    return []


def fetch(max_pages: int = 3) -> list[Row]:
    htmls = lee_paginas(LIST_URL_TMPL, max_pages)

    rows: list[Row] = []
    for page_num, html in enumerate(htmls, start=1):
        soup = BeautifulSoup(html, "html.parser")
        links = soup.select(_ARTICLE_HREF_SEL)
        if not links:
            if page_num == 1:
                log.warning("[mexc] no se encontro ningun link de articulo")
            break

        seen_urls = set()
        for a in links:
            title = a.get_text(strip=True)
            href = a.get("href", "")
            if not href:
                continue
            url = href if href.startswith("http") else BASE + href
            if url in seen_urls or not title or title == "Report Misconduct" or is_noise(title):
                continue
            seen_urls.add(url)

            tickers = _mexc_tickers(title)
            if not tickers:
                log.warning(f"[mexc] no se pudieron sacar tickers de: {title!r} ({url})")
                continue

            market = detect_market(title)
            asset_class = classify_asset_class(title)
            for base in tickers:
                rows.append(Row(
                    exchange=EXCHANGE, symbol=f"{base}USDT", pair_base=base,
                    source_url=url, title=title, asset_class=asset_class, market=market,
                ))
        time.sleep(1)

    log.info(f"[mexc] {len(rows)} filas")
    return rows
