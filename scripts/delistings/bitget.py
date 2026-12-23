"""Bitget: API v2 oficial y publica (sin auth). Ojo: el path real tiene un typo
("annoucements", sin la segunda "n") - confirmado en la investigacion, no es un error de
quien escribio esto."""

from __future__ import annotations

import logging
import time
from datetime import datetime, timezone

import requests

from .common import (
    Row, DEFAULT_HEADERS, ExchangeBlocked, extract_delist_date_from_body, extract_tickers,
    extract_tickers_from_body, detect_market,
    is_noise, is_delay_notice, html_to_text, parse_delist_datetime,
    classify_asset_class, fetch_known_delist_dates,
)

log = logging.getLogger("delistings.bitget")

EXCHANGE = "bitget"
LIST_URL = "https://api.bitget.com/api/v2/public/annoucements"  # typo real de la API
MAX_BODY_FETCHES = 15
POR_PAGINA = 10


def _epoch_ms_to_dt(s) -> datetime | None:
    try:
        return datetime.fromtimestamp(int(s) / 1000, tz=timezone.utc)
    except (TypeError, ValueError):
        return None


def fecha_anuncio(item: dict) -> datetime | None:
    # hasta el 23-dic-2026 se llamaba cTime; desde ese dia, createdTime
    return _epoch_ms_to_dt(item.get("createdTime") or item.get("cTime"))


def lee_pagina(payload: dict) -> tuple[list[dict], str | None]:
    """(avisos, cursor de la pagina siguiente). El 23-dic-2026 Bitget paso `data` de una lista de
    avisos a {"list": [...], "cursor": "..."} sin avisar: se aceptan las dos formas, y cualquier
    otra se reporta en vez de reventar o de pasar por "no hay avisos"."""
    if payload.get("code") != "00000":
        raise ExchangeBlocked(f"[bitget] respuesta con code!=00000: {payload.get('msg')}")
    data = payload.get("data") or []
    items, cursor = (data.get("list"), data.get("cursor")) if isinstance(data, dict) else (data, None)
    if not isinstance(items, list) or any(not isinstance(i, dict) for i in items):
        raise ExchangeBlocked(f"[bitget] cambio la forma de la respuesta: {str(data)[:200]}")
    if len(items) < POR_PAGINA:
        return items, None
    return items, str(cursor or items[-1].get("annId") or "") or None


def trae_pagina(ann_type: str, cursor: str | None) -> tuple[list[dict], str | None]:
    params = {"language": "en_US", "annType": ann_type, "limit": POR_PAGINA}
    if cursor:
        params["cursor"] = cursor
    resp = requests.get(LIST_URL, params=params, headers=DEFAULT_HEADERS, timeout=30)
    if resp.status_code != 200:
        raise ExchangeBlocked(f"[bitget] listado respondio {resp.status_code}: {resp.text[:300]}")
    return lee_pagina(resp.json())


def recorre_anuncios(ann_type: str, max_requests: int):
    """Avisos de todas las paginas. Si falla la PRIMERA se avisa (ExchangeBlocked); si falla una de
    las siguientes, se queda con lo ya leido."""
    cursor = None
    for n in range(max_requests):
        try:
            items, cursor = trae_pagina(ann_type, cursor)
        except (ExchangeBlocked, requests.RequestException, ValueError) as e:
            if n == 0:
                raise ExchangeBlocked(str(e))
            log.warning(f"[bitget] pagina {n + 1} no se pudo leer, se sigue con lo ya leido: {e}")
            return
        if n == 0 and not items:
            raise ExchangeBlocked(f"[bitget] {ann_type}: la lista de avisos llego vacia")
        yield from items
        if not cursor:
            return
        time.sleep(1)


def _fetch_article_text(url: str) -> str:
    try:
        resp = requests.get(url, headers=DEFAULT_HEADERS, timeout=12)
        if resp.status_code != 200:
            log.warning(f"[bitget] articulo {url} respondio {resp.status_code}")
            return ""
        return html_to_text(resp.text)
    except requests.RequestException as e:
        log.warning(f"[bitget] fallo trayendo articulo {url}: {e}")
        return ""


def fetch(max_requests: int = 10) -> list[Row]:
    rows: list[Row] = []
    body_fetches_left = MAX_BODY_FETCHES
    known_dates = fetch_known_delist_dates(EXCHANGE)

    for item in recorre_anuncios("symbol_delisting", max_requests):
        title = (item.get("annTitle") or "").strip()
        if not title or is_noise(title):
            continue
        url = item.get("annUrl", "")
        ann_id = item.get("annId")
        source_url = url or f"bitget:{ann_id}"
        announced_at = fecha_anuncio(item)

        if is_delay_notice(title):
            # regla comun #5: esto actualiza el delist_at de una fila ya existente, no
            # crea una fila nueva - el orquestador decide que hacer con esto (por ahora
            # se deja pasar igual que cualquier otro anuncio: el upsert por
            # (exchange,symbol,source_url) de todas formas no pisa la fila original
            # porque source_url es distinto; se deja registrado para revisar a mano)
            log.info(f"[bitget] aviso de retraso de deslistado (revisar a mano): {title!r}")

        delist_at = known_dates.get(source_url)
        fetched_body = False
        body_text = None
        if delist_at is None and url and source_url not in known_dates and body_fetches_left > 0:
            body_fetches_left -= 1
            fetched_body = True
            body_text = _fetch_article_text(url)
            delist_at = extract_delist_date_from_body(body_text, announced_at) if body_text else None
        if delist_at is None:
            delist_at = parse_delist_datetime(title)

        market = detect_market(title)
        tickers = extract_tickers(title)
        if not tickers and body_text:
            # titulo generico tipo "Notice of Delisting 6 Spot Trading Pairs on ..." (visto
            # desde fines de octubre 2026) - la lista real de tickers vive en el cuerpo
            tickers = extract_tickers_from_body(body_text)
        if not tickers and not body_text and url and body_fetches_left > 0:
            # el cuerpo no se trajo arriba porque ya teniamos delist_at cacheado, pero sin
            # tickers en el titulo igual hace falta para saber que par es
            body_fetches_left -= 1
            fetched_body = True
            body_text = _fetch_article_text(url)
            tickers = extract_tickers_from_body(body_text) if body_text else []
        if not tickers:
            log.warning(f"[bitget] no se pudieron sacar tickers de: {title!r} ({url})")
            continue

        for base in tickers:
            rows.append(Row(
                exchange=EXCHANGE, symbol=f"{base}USDT", pair_base=base,
                source_url=source_url, title=title, asset_class=classify_asset_class(title),
                announced_at=announced_at, delist_at=delist_at, market=market,
            ))
        if fetched_body:
            time.sleep(0.5)

    log.info(f"[bitget] {len(rows)} filas")
    return rows
