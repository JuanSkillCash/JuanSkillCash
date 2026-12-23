"""CoinW: no tiene una pagina de "solo deslistados" como latest-listings (confirmado en
diagnostico: la raiz de announcement-center no trae ningun link de deslistado) - los avisos
de deslistado viven mezclados con todo lo demas (mantenimiento, ajustes de precision,
politicas) en /help-center/announcement-center/more, paginada via ?page=N, con la fecha
codificada en la URL de cada aviso igual que en newlistings/coinw.py. El titulo trae el/los
tickers en MAYUSCULA justo despues de "Delisting of" ("Delisting of QNT, PANW, ... USDT-M
Perpetual Futures", "Announcement on the Delisting of the ULTIMA Trading Pair") - los avisos
vagos sin ticker especifico ("Announcement on the Delisting of Certain Trading Pairs") no
tienen ningun token en mayuscula ahi, asi que se descartan solos sin necesitar una lista de
palabras prohibidas.

23-dic-2026: se leia con networkidle, que en esta pagina no llega nunca (30 s perdidos por pagina): casi todas
las corridas se pasaban de los 120 s y no se guardaba nada. Los avisos aparecen a los ~2 s, asi que se espera
por ellos, con un solo navegador para todo. Y solo se miran los titulos que hablan de un retiro, leyendo solo el
aviso: antes un dividendo o un mantenimiento quedaba guardado como retiro de la moneda que saliera en el costado."""

from __future__ import annotations

import logging
import re
import time
from datetime import datetime, timedelta, timezone

from bs4 import BeautifulSoup

from .common import (
    DEFAULT_HEADERS, Row, ExchangeBlocked, extract_delist_date_from_body, extract_tickers_from_body,
    detect_market, is_noise, parse_delist_datetime, classify_asset_class, fetch_known_delist_dates,
    texto_por_bloques,
)

log = logging.getLogger("delistings.coinw")

EXCHANGE = "coinw"
BASE_URL = "https://www.coinw.com"
LIST_URL = BASE_URL + "/help-center/announcement-center/more"
LINK_SEL = 'a[href*="/announcement-center/more/2"]'  # .../more/2026-12-23/titulo/8318
AVISO_SEL = ".content-detail"

_HREF_DATE_RE = re.compile(r"/more/(\d{4})-(\d{2})-(\d{2})/")
_ES_RETIRO_RE = re.compile(r"delist", re.IGNORECASE)
_DELISTING_OF_TAIL_RE = re.compile(
    r"Delisting of\s+(?:the\s+)?(.+?)(?:\s+USDT-(?:M|Margined|TradFi)\b|\s+(?:Perpetual|Trading Pairs?)\b|$)", re.IGNORECASE)
_CAPS_TOKEN_RE = re.compile(r"\b([A-Z0-9]*[A-Z][A-Z0-9]*)\b")
_FRASE_RETIRO_RE = re.compile(
    r"\bwill (?:\w+ )?(?:delist|(?:cease|suspend|stop|terminate) trading)\b|\bCoinW delisted\b", re.IGNORECASE)
_ZONA = r"\(UTC([+-]\d{1,2})?\)"
_FECHA_RE = re.compile(  # "08:00 on November 25, 2026 (UTC)", "17:00 (UTC+8) on November 27, 2026", "November 17, 2026, 10:00 (UTC)"
    rf"(?:(\d{{1,2}}:\d{{2}})\s*(?:{_ZONA})?\s+on\s+)?([A-Z][a-z]{{2,8}})\s+(\d{{1,2}}),\s*(\d{{4}})(?:,\s*(\d{{1,2}}:\d{{2}}))?(?:\s*{_ZONA})?")
_PUBLICADO_RE = re.compile(r"Published on|Last Update", re.IGNORECASE)

MAX_BODY_FETCHES = 25
SEGUNDOS_PARA_CUERPOS = 75  # el orquestador corta a los 120 s y ahi se pierde TODO lo leido
DIAS_BUSCANDO_FECHA = 60


def _extract_tickers(title: str) -> list[str]:
    m = _DELISTING_OF_TAIL_RE.search(title)
    if not m:
        return []
    out = []
    # "TRIO(Ordinals)", "FORM(NEW)": lo del parentesis no es otra moneda
    for tok in _CAPS_TOKEN_RE.findall(re.sub(r"\([^)]*\)", " ", m.group(1))):
        for quote in ("USDT", "USDC"):  # "JIOUSDT and XANUSDT", "PNUT/USDT"
            tok = tok.removesuffix(quote)
        if len(tok) > 1 and tok not in out:
            out.append(tok)
    return out


def solo_el_aviso(html: str) -> str:
    """Texto del aviso, sin menus, costados ni la fecha en que se publico (no es la del retiro)."""
    s = BeautifulSoup(html or "", "html.parser")
    aviso = s.select_one(AVISO_SEL)
    if aviso is None:
        return ""
    return "\n".join(r for r in texto_por_bloques(aviso.descendants).split("\n") if not _PUBLICADO_RE.search(r))


def fecha_de_retiro(cuerpo: str) -> datetime | None:
    """CoinW lo dice siempre en una frase: "will cease trading of X/USDT starting December 30, 2026" o "will
    delist the X Perpetual Contract at 15:00 on December 8, 2026 (UTC+8)". La hora se pasa a UTC."""
    for r in cuerpo.split("\n"):
        if not _FRASE_RETIRO_RE.search(r):
            continue
        for m in _FECHA_RE.finditer(r):
            hora1, zona1, mes, dia, anio, hora2, zona2 = m.groups()
            hora = hora1 or hora2
            try:
                dt = datetime.strptime(f"{mes[:3]} {dia} {anio} {hora or '00:00'}", "%b %d %Y %H:%M")
            except ValueError:
                continue
            return (dt - timedelta(hours=int(zona1 or zona2 or 0) if hora else 0)).replace(tzinfo=timezone.utc)
    return None


def lee_lista(html: str) -> list[tuple[str, str]]:
    """[(titulo, direccion)] de los avisos de una pagina, sin repetir."""
    out = {}
    for a in BeautifulSoup(html, "html.parser").select(LINK_SEL):
        span = a.find("span")
        title = (span or a).get_text(strip=True)
        href = a.get("href", "")
        if title:
            out.setdefault(href if href.startswith("http") else BASE_URL + href, title)
    return [(t, u) for u, t in out.items()]


def _abre(page, url: str, selector: str, segundos: int = 20) -> str:
    page.goto(url, wait_until="domcontentloaded", timeout=segundos * 1000)
    try:
        page.wait_for_selector(selector, timeout=segundos * 1000, state="attached")
    except Exception:
        pass  # sin eso en la pagina, quien llama ve que no hay nada y lo reporta
    return page.content()


def _fila(page, title: str, url: str, known: datetime | None, puede_abrir) -> tuple[list[str], datetime | None, datetime | None]:
    """(monedas, fecha del aviso, fecha del retiro)."""
    dm = _HREF_DATE_RE.search(url)
    announced_at = datetime(*(int(x) for x in dm.groups()), tzinfo=timezone.utc) if dm else None
    market = detect_market(title)
    tickers = _extract_tickers(title)
    # una fecha guardada que no es posterior al aviso salio de leer mal la pagina: se vuelve a buscar
    delist_at = known if known and (announced_at is None or known > announced_at) else None
    reciente = announced_at is None or datetime.now(timezone.utc) - announced_at < timedelta(days=DIAS_BUSCANDO_FECHA)
    if (not tickers or (delist_at is None and reciente)) and puede_abrir():
        try:
            cuerpo = solo_el_aviso(_abre(page, url, AVISO_SEL, 12))
        except Exception as e:
            log.warning(f"[coinw] fallo trayendo articulo {url}: {e}")
            cuerpo = ""
        delist_at = delist_at or fecha_de_retiro(cuerpo) or extract_delist_date_from_body(cuerpo, announced_at, futuros=market == "futures")
        # titulos vagos ("Delisting of Certain Trading Pairs"): las monedas estan en el cuerpo
        tickers = tickers or extract_tickers_from_body(cuerpo)
    return tickers, announced_at, delist_at or parse_delist_datetime(title, strict=True) or known


def fetch(max_pages: int = 3) -> list[Row]:
    from playwright.sync_api import sync_playwright

    known_dates = fetch_known_delist_dates(EXCHANGE)
    inicio = time.monotonic()
    abiertos = 0

    def puede_abrir() -> bool:
        nonlocal abiertos
        if abiertos >= MAX_BODY_FETCHES or time.monotonic() - inicio > SEGUNDOS_PARA_CUERPOS:
            return False
        abiertos += 1
        return True

    avisos: dict[str, str] = {}
    rows: list[Row] = []
    with sync_playwright() as pw:
        browser = pw.chromium.launch()
        try:
            page = browser.new_page(user_agent=DEFAULT_HEADERS["User-Agent"])
            for n in range(1, max_pages + 1):
                error, lista = "", []
                for _ in range(2 if n == 1 else 1):
                    try:
                        lista = lee_lista(_abre(page, LIST_URL if n == 1 else f"{LIST_URL}?page={n}", LINK_SEL))
                    except Exception as e:
                        error = f": {e}"
                    if lista:
                        break
                if not lista:
                    if n == 1:
                        raise ExchangeBlocked(f"[coinw] no salio ningun aviso en /more{error}")
                    log.warning(f"[coinw] pagina {n} sin avisos, se sigue con lo ya leido{error}")
                    break
                for title, url in lista:
                    avisos.setdefault(url, title)
            log.info(f"[coinw] {len(avisos)} avisos en {time.monotonic() - inicio:.0f} s")

            for url, title in avisos.items():
                if not _ES_RETIRO_RE.search(title) or is_noise(title):
                    continue
                tickers, announced_at, delist_at = _fila(page, title, url, known_dates.get(url), puede_abrir)
                if not tickers:
                    log.warning(f"[coinw] no se pudieron sacar tickers de: {title!r} ({url})")
                    continue
                for base in tickers:
                    rows.append(Row(
                        exchange=EXCHANGE, symbol=f"{base}USDT", pair_base=base,
                        source_url=url, title=title, asset_class=classify_asset_class(title),
                        announced_at=announced_at, delist_at=delist_at, market=detect_market(title),
                    ))
        finally:
            browser.close()

    log.info(f"[coinw] {len(rows)} filas ({abiertos} avisos abiertos, {time.monotonic() - inicio:.0f} s)")
    return rows
