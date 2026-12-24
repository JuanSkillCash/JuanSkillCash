"""Bitget: API v2 oficial y publica (sin auth). Ojo: el path real tiene un typo
("annoucements", sin la segunda "n") - confirmado en la investigacion, no es un error de
quien escribio esto."""

from __future__ import annotations

import logging
import re
import time
from datetime import datetime, timedelta, timezone

import requests
from bs4 import BeautifulSoup

from .common import (
    Row, DEFAULT_HEADERS, ExchangeBlocked, extract_delist_date_from_body,
    detect_market,
    is_noise, is_delay_notice, parse_delist_datetime,
    classify_asset_class, fetch_known_delist_dates, texto_por_bloques,
)

log = logging.getLogger("delistings.bitget")

EXCHANGE = "bitget"
LIST_URL = "https://api.bitget.com/api/v2/public/annoucements"  # typo real de la API
MAX_BODY_FETCHES = 30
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


# quitar margen, prestamos o bots de un par no es retirarlo: el par se sigue operando
# y si el retiro se suspende o se aplaza sin fecha, la moneda sigue ("postponing the delisting of BCHUSD", dic-2026)
_NO_ES_RETIRO_RE = re.compile(
    r"\bmargin\b|crypto loan|spot bot trading|multi-asset mode|\b(?:postpon\w*|suspend\w*) (?:the )?delisting", re.IGNORECASE)
# "Notice of Delisting 4 Spot Trading Pairs on ...": cuantos pares dice el propio titulo
_CUANTOS_RE = re.compile(r"\bDelisting (\d+) (?:\w+ )?Spot Trading Pairs?\b", re.IGNORECASE)
_FECHA_PUBLICADO_RE = re.compile(r"\d{4}-\d{2}-\d{2} \d{2}:\d{2}")


def solo_el_aviso(html: str) -> str:
    """Texto del aviso y nada mas: desde despues del titulo hasta "Related articles". Leyendo la pagina
    entera, los avisos relacionados del final metian sus monedas en este (dic-2026: un aviso de 4 pares
    salio con 41). Sin titulo no se adivina: devuelve ""."""
    s = BeautifulSoup(html or "", "html.parser")
    for x in s.select('a[href*="/support/articles/"]'):
        x.decompose()
    h1 = s.find("h1")
    if h1 is None:
        return ""
    propios = set(map(id, h1.descendants))
    renglones = texto_por_bloques(n for n in h1.next_elements if id(n) not in propios).split("\n")
    fin = next((i for i, r in enumerate(renglones) if r.lower() == "related articles"), len(renglones))
    # la fecha suelta de arriba es la de publicacion, no la del retiro
    texto = "\n".join(r for r in renglones[:fin] if not _FECHA_PUBLICADO_RE.fullmatch(r))
    return texto.replace("（", "(").replace("）", ")")


# las acciones tokenizadas llevan una r minuscula adelante (rAAOX/USDT)
_PAR_RE = re.compile(r"\b(r?[A-Z0-9]{1,15})/(?:USDT|USDC|USD|BTC|ETH|BNB|EUR)\b")


# en los titulos el par va pegado (DOTUSD, PNUTUSDC, 4USDT) o con barra (CRO/USDT)
_PAR_TITULO_RE = re.compile(r"\b([A-Z0-9]{1,15}?)/?(?:USDT|USDC|USD)\b")
_MAYUSCULAS_RE = re.compile(r"\b(?=[A-Z0-9]*[A-Z])[A-Z0-9]{2,15}\b")
_SIGLAS = {"UTC", "USDT", "USDC", "USD", "UTA", "API", "ETF", "VIP", "AI", "RWA", "TP", "SL"}


def monedas_del_titulo(title: str) -> list[str]:
    """Las monedas van siempre en MAYUSCULA y las palabras no: el extractor comun pegaba la frase entera ("Delisting Due to
    Stock Split" -> DUETOSTOCKSPLIT, "Delisting Schedule for the ACE" -> SCHEDULE) y nadie que siguiera ACE se enteraba."""
    if _CUANTOS_RE.search(title):  # "Delisting 18 rToken Spot Trading Pairs": estan en el cuerpo
        return []
    t = title.replace("，", ",")
    return list(dict.fromkeys(_PAR_TITULO_RE.findall(t) or [x for x in _MAYUSCULAS_RE.findall(t) if x not in _SIGLAS]))


_RENGLON_RETIRO_RE = re.compile(r"^Delisting(?: of [A-Z0-9, /]+| Time| Date)?\s*:\s*(.+)$", re.IGNORECASE | re.MULTILINE)
_DIA_RE = re.compile(r"\b([A-Z][a-z]{2})[a-z]*\.? (\d{1,2}),? (\d{4})\b")


def fecha_rotulada(cuerpo: str) -> datetime | None:
    """"Delisting of ACE: 10:00 on December 11, 2026 (UTC)" / "Delisting Time: June 9, 2026 at 15:00 (UTC+8)". Manda sobre
    las demas fechas del aviso (el de ACE trae cinco y salia la del incidente)."""
    for r in _RENGLON_RETIRO_RE.findall(cuerpo):
        dia, hora, zona = _DIA_RE.search(r), re.search(r"\b(\d{1,2}:\d{2})\b", r), re.search(r"UTC([+-]\d{1,2})", r)
        try:
            dt = datetime.strptime(" ".join(dia.groups()) + " " + (hora.group(1) if hora else "0:00"), "%b %d %Y %H:%M") if dia else None
        except ValueError:
            continue
        if dt:
            return (dt - timedelta(hours=int(zona.group(1)) if zona and hora else 0)).replace(tzinfo=timezone.utc)
    return None


def _tickers_del_cuerpo(title: str, body_text: str) -> list[str]:
    tickers = list(dict.fromkeys(t.upper() for t in _PAR_RE.findall(body_text)))
    m = _CUANTOS_RE.search(title)
    if m and len(tickers) > int(m.group(1)):
        log.warning(f"[bitget] {title!r}: salieron {len(tickers)} monedas y el titulo dice {m.group(1)}, no se usan")
        return []
    return tickers


def _fetch_article_text(url: str) -> str:
    try:
        resp = requests.get(url, headers=DEFAULT_HEADERS, timeout=12)
        if resp.status_code != 200:
            log.warning(f"[bitget] articulo {url} respondio {resp.status_code}")
            return ""
        return solo_el_aviso(resp.text)
    except requests.RequestException as e:
        log.warning(f"[bitget] fallo trayendo articulo {url}: {e}")
        return ""


def fetch(max_requests: int = 10) -> list[Row]:
    rows: list[Row] = []
    body_fetches_left = MAX_BODY_FETCHES
    known_dates = fetch_known_delist_dates(EXCHANGE)

    for item in recorre_anuncios("symbol_delisting", max_requests):
        title = (item.get("annTitle") or "").strip()
        if not title or is_noise(title) or _NO_ES_RETIRO_RE.search(title):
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

        market = detect_market(title)
        # una fecha guardada que no es posterior al aviso salio de leer mal la pagina: se vuelve a buscar
        delist_at = known_dates.get(source_url)
        if delist_at and announced_at and delist_at <= announced_at:
            delist_at = None
        fetched_body = False
        body_text = None
        if delist_at is None and url and body_fetches_left > 0:
            body_fetches_left -= 1
            fetched_body = True
            body_text = _fetch_article_text(url)
            delist_at = fecha_rotulada(body_text) or (
                extract_delist_date_from_body(body_text, announced_at, futuros=market == "futures") if body_text else None)
        if delist_at is None:
            # si esta vez no se pudo leer, se deja la que habia en vez de borrarla
            delist_at = parse_delist_datetime(title, strict=True) or known_dates.get(source_url)

        tickers = monedas_del_titulo(title)
        if not tickers and body_text:
            # titulo generico tipo "Notice of Delisting 6 Spot Trading Pairs on ..." (visto
            # desde fines de octubre 2026) - la lista real de tickers vive en el cuerpo
            tickers = _tickers_del_cuerpo(title, body_text)
        if not tickers and not body_text and url and body_fetches_left > 0:
            # el cuerpo no se trajo arriba porque ya teniamos delist_at cacheado, pero sin
            # tickers en el titulo igual hace falta para saber que par es
            body_fetches_left -= 1
            fetched_body = True
            body_text = _fetch_article_text(url)
            tickers = _tickers_del_cuerpo(title, body_text) if body_text else []
        if not tickers:
            log.warning(f"[bitget] no se pudieron sacar tickers de: {title!r} ({url})")
            continue

        for base in tickers:
            rows.append(Row(
                exchange=EXCHANGE, symbol=f"{base}USDT", pair_base=base,
                source_url=source_url, title=title, asset_class="stock" if "rtoken" in title.lower() else classify_asset_class(title),
                announced_at=announced_at, delist_at=delist_at, market=market,
            ))
        if fetched_body:
            time.sleep(0.5)

    log.info(f"[bitget] {len(rows)} filas")
    return rows
