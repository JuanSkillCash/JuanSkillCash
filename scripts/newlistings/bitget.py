"""Bitget: misma API v2 publica que delistings/bitget.py (mismo typo real "annoucements"),
categoria confirmada en el sondeo: annType=coin_listings. Trae de todo bajo este annType
(incluye ruido tipo "copy trading now supports N perpetual futures", filtrado por is_noise) -
aca es donde aparecen los casos reales de acciones taiwanesas/hot stock perps que confirmo
la investigacion (TWTSMUSDT = TSMC, CSTOCKUSDT, etc.)."""

from __future__ import annotations

import logging
import re

from .common import (
    Row, classify_asset_class, detect_market, extract_tickers, is_noise,
    parse_delist_datetime,
)
from delistings.bitget import _fetch_article_text, fecha_anuncio, recorre_anuncios  # noqa: E402 - misma API: un solo lugar que la lee

log = logging.getLogger("newlistings.bitget")

EXCHANGE = "bitget"
ANN_TYPE = "coin_listings"

_PAR_USDT_RE = re.compile(r"\b([A-Z0-9]{1,15}?)USDT\b")
# "PUMPUSDC now launched for futures trading": otro par de una moneda que ya estaba, no es un listado nuevo
_SOLO_USDC_RE = re.compile(r"^[A-Z0-9]+USDC now launched", re.IGNORECASE)
# "CATLHKD (CATL) and ZIJINHKD (Zijin Mining)": acciones de Hong Kong, el simbolo va ANTES del parentesis
_HKD_RE = re.compile(r"\b([A-Z0-9]{1,12}HKD)\s*\(")
# "Bitget to list spot stock asset rANT": acciones tokenizadas, con una r minuscula adelante
_RTOKEN_RE = re.compile(r"\br[A-Z0-9]{1,14}\b")
# "Bitget lists 12 Hong Kong stock Quanto perpetual futures, including ...": el titulo solo nombra algunas
_CUANTAS_RE = re.compile(r"\blists? (\d+) ", re.IGNORECASE)
_Y_OTRAS_RE = re.compile(r"\band (\d+) other\b", re.IGNORECASE)  # "Listing of TWTSMUSDT (TSMC) and 7 Other Popular ..."


def saca_monedas(title: str, lee_cuerpo=lambda: "") -> list[str]:
    """TODAS las monedas del aviso. El extractor comun se queda con la primera de "Listing of HONUSDT,
    QTUMETFUSDT and NTSKUSDT" y con ninguna de "Lists XLFUSDT and FXIUSDT"."""
    tickers = list(dict.fromkeys(_PAR_USDT_RE.findall(title) or _HKD_RE.findall(title)))
    if not tickers and "stock asset" in title.lower():
        tickers = [t.upper() for t in _RTOKEN_RE.findall(title)]
    m, otras = _CUANTAS_RE.search(title), _Y_OTRAS_RE.search(title)
    total = int(m.group(1)) if m else len(tickers) + int(otras.group(1)) if otras else 0
    if total > len(tickers):
        # el resto esta en el cuerpo; solo se cree si sale justo la cantidad que dice el titulo
        cuerpo = list(dict.fromkeys(_PAR_USDT_RE.findall(lee_cuerpo())))
        if len(cuerpo) == total:
            return cuerpo
        log.warning(f"[bitget] {title!r}: dice {total} y en el cuerpo salieron {len(cuerpo)}, se usan las del titulo")
    return tickers or extract_tickers(title)


def clase(title: str, base: str) -> str:
    return "stock" if base.endswith("HKD") else classify_asset_class(title)


def fetch(max_requests: int = 25) -> list[Row]:  # 9 de cada 10 avisos son de copy trading: 25 paginas = unas 6 semanas
    rows: list[Row] = []

    for item in recorre_anuncios(ANN_TYPE, max_requests):
        title = (item.get("annTitle") or "").strip()
        if not title or is_noise(title) or _SOLO_USDC_RE.search(title) or item.get("annSubType") == "copy_trading":
            continue
        url = item.get("annUrl", "")
        ann_id = item.get("annId")
        announced_at = fecha_anuncio(item)

        tickers = saca_monedas(title, lambda: _fetch_article_text(url))
        if not tickers:
            log.warning(f"[bitget] no se pudieron sacar tickers de: {title!r} ({url})")
            continue

        # la API lo dice ("Stock Perps" son futuros y por el titulo salian como spot)
        market = item["annSubType"] if item.get("annSubType") in ("spot", "futures") else detect_market(title)
        listed_at = parse_delist_datetime(title, strict=True)
        for base in tickers:
            rows.append(Row(
                exchange=EXCHANGE, symbol=f"{base}USDT", pair_base=base,
                source_url=url or f"bitget:{ann_id}", title=title, asset_class=clase(title, base),
                announced_at=announced_at, listed_at=listed_at, market=market,
            ))

    log.info(f"[bitget] {len(rows)} filas")
    return rows
