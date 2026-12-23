"""Bitget: misma API v2 publica que delistings/bitget.py (mismo typo real "annoucements"),
categoria confirmada en el sondeo: annType=coin_listings. Trae de todo bajo este annType
(incluye ruido tipo "copy trading now supports N perpetual futures", filtrado por is_noise) -
aca es donde aparecen los casos reales de acciones taiwanesas/hot stock perps que confirmo
la investigacion (TWTSMUSDT = TSMC, CSTOCKUSDT, etc.)."""

from __future__ import annotations

import logging

from .common import (
    Row, classify_asset_class, detect_market, extract_tickers, is_noise,
    parse_delist_datetime,
)
from delistings.bitget import fecha_anuncio, recorre_anuncios  # noqa: E402 - misma API: un solo lugar que la lee

log = logging.getLogger("newlistings.bitget")

EXCHANGE = "bitget"
ANN_TYPE = "coin_listings"


def fetch(max_requests: int = 10) -> list[Row]:
    rows: list[Row] = []

    for item in recorre_anuncios(ANN_TYPE, max_requests):
        title = (item.get("annTitle") or "").strip()
        if not title or is_noise(title):
            continue
        url = item.get("annUrl", "")
        ann_id = item.get("annId")
        announced_at = fecha_anuncio(item)

        tickers = extract_tickers(title)
        if not tickers:
            log.warning(f"[bitget] no se pudieron sacar tickers de: {title!r} ({url})")
            continue

        market = detect_market(title)
        asset_class = classify_asset_class(title)
        listed_at = parse_delist_datetime(title, strict=True)
        for base in tickers:
            rows.append(Row(
                exchange=EXCHANGE, symbol=f"{base}USDT", pair_base=base,
                source_url=url or f"bitget:{ann_id}", title=title, asset_class=asset_class,
                announced_at=announced_at, listed_at=listed_at, market=market,
            ))

    log.info(f"[bitget] {len(rows)} filas")
    return rows
