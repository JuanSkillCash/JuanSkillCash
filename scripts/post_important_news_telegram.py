"""
Manda a Telegram TODAS las noticias cripto nuevas de news_archive (Juan, 23-nov-2026: "quiero que
envíes todas las noticias crypto al telegram menos las que dice: Esto es lo que sucedió en Crypto
hoy..." - antes este script solo mandaba las que la IA del Worker clasificaba "importancia: alta";
ese filtro se quitó).

Lee de news_archive (ya poblada cada 30 min por update_news_archive.py) en vez de pedirle de nuevo
al Worker - evita gastar cupo de Workers AI dos veces y reusa el mismo historial que ya alimenta
el buscador del sitio.

Dos filtros de TÍTULO (ninguno usa IA, a propósito - más confiable que pedirle a un modelo que lo
adivine, y Juan los puede ampliar en cualquier momento):

1. Monedas excluidas (pedido explícito de Juan, 20-nov-2026): si el título menciona XRP, Stellar
   (XLM), Hedera (HBAR) o Flare/Songbird (FLR/SGB), se descarta - lista fija en EXCLUDED_KEYWORDS.
2. Resumen diario "Esto es lo que sucedió en Crypto hoy..." (pedido explícito de Juan,
   23-nov-2026): un titular recurrente de resumen del día (no es una noticia puntual) se descarta -
   ver es_recap(): por su enlace, que no depende de cómo lo diga el traductor, y por el título.

"telegram_enviado" se marca en true tanto si la noticia se mandó de verdad como si se descartó por
cualquiera de los dos filtros - en los dos casos ya se "resolvió" esa fila y no hace falta
revisarla de nuevo en la próxima corrida.

Variables de entorno requeridas:
    SUPABASE_URL
    SUPABASE_SERVICE_ROLE_KEY
    TELEGRAM_BOT_TOKEN
"""

from __future__ import annotations

import logging
import os
import re
import sys
import time
from datetime import datetime, timezone

import requests

logging.basicConfig(level=logging.INFO, format="%(levelname)s: %(message)s")
log = logging.getLogger("post_important_news_telegram")

SUPABASE_URL = os.environ.get("SUPABASE_URL", "").rstrip("/")
SUPABASE_KEY = os.environ.get("SUPABASE_SERVICE_ROLE_KEY", "")
TELEGRAM_BOT_TOKEN = os.environ.get("TELEGRAM_BOT_TOKEN", "")
TABLE = "news_archive"

# Mismo chat que ya usa el boletín diario (post_crypto_bulletin_telegram.py). El tema/hilo es OTRO
# (el de "Análisis Crypto" es 8549, usado por el boletín) - Juan pasó el link de este, el de
# noticias: https://t.me/juanskll/8540
TELEGRAM_CHAT = "@juanskll"
TELEGRAM_THREAD_ID = 8540

# Palabras que descartan una noticia aunque la IA la haya marcado "alta" (pedido explícito de
# Juan, 20-nov-2026: "excluir todo lo relacionado con xrp, xlm, hbar, Flare... cryptos ISO").
# \b = límite de palabra, para no hacer match a mitad de otra palabra.
EXCLUDED_KEYWORDS = ["xrp", "ripple", "xlm", "stellar", "hbar", "hedera", "flr", "sgb", "flare", "songbird"]
EXCLUDED_PATTERN = re.compile(r"\b(?:" + "|".join(EXCLUDED_KEYWORDS) + r")\b", re.IGNORECASE)

# Resumen diario tipo "Esto es lo que sucedió en Crypto hoy..." (Juan, 23-nov-2026) - no es una
# noticia puntual, es un recap. "sucedió|pasó" cubre variaciones del mismo titular día a día.
EXCLUDED_TITLE_PATTERN = re.compile(r"lo que (?:ha )?(?:sucedi[oó]|sucedido|pas[oó]|pasado|ocurri[oó]|ocurrido) (?:hoy )?en (?:el (?:mundo|mercado) )?(?:de )?(?:las? )?cr[iy]pto\w*", re.IGNORECASE)
RECAP_LINK = "what-happened-in-crypto-today"


def es_recap(row: dict) -> bool:
    return RECAP_LINK in (row.get("link") or "") or bool(EXCLUDED_TITLE_PATTERN.search(row.get("title") or ""))


# Juan, 30-nov-2026: "llegan mas de 30 al dia, son muchas, algunas no tan relevantes - bajale un
# poquito". Se vuelve a usar la "importancia" que ya calcula la IA del Worker de noticias (alta/baja
# segun los 12 temas que Juan eligio el 20-nov), pero sin volver al extremo de "solo alta":
#   - importancia ALTA: se manda siempre.
#   - importancia BAJA (o sin clasificar): como maximo 1 cada 2 horas (solo en la corrida de las horas
#     pares UTC, minuto 0-29) -> maximo 12 al dia. Se prefiere una alcista/bajista sobre una neutral;
#     las demas bajas de esa corrida se descartan (se marcan resueltas, igual que los otros filtros).
# Esperado: ~15-20 al dia en vez de 30+. Para bajar mas: subir BAJA_CADA_HORAS o poner 0 en BAJA_POR_TURNO.
BAJA_CADA_HORAS = 2
BAJA_POR_TURNO = 1

MAX_PER_RUN = 8  # tope de seguridad - si algo saliera mal y hubiera un montón pendiente, no inundar el canal de una

# Juan, 30-nov-2026: "me llegan todas de golpe, me llegan 10 de golpe, que feo eso". En vez de
# mandar el lote entero en el mismo segundo, se espera este tiempo entre una noticia y la
# siguiente. 3 min x 7 esperas (8 noticias) = 21 min, por debajo de los 30 min entre corridas -
# lo que no alcance a salir en esta corrida queda pendiente para la siguiente (telegram_enviado
# sigue en false). El workflow tiene "concurrency" para que dos corridas nunca manden lo mismo.
GAP_SECONDS = 180

# Juan, 30-nov-2026: "las noticias son muy largas, que el resumen sea un poquito más corto, solo
# un poquiito". Se recorta SOLO el párrafo largo del mensaje de Telegram (la vista detallada del
# sitio sigue con el párrafo completo, y la llamada a la IA del Worker no se toca): se conservan
# frases completas mientras no pasen de este número de palabras (el párrafo original es de 50-90).
MAX_DETALLE_WORDS = 55


def _sb_headers() -> dict:
    return {
        "apikey": SUPABASE_KEY,
        "Authorization": f"Bearer {SUPABASE_KEY}",
        "Content-Type": "application/json",
    }


def fetch_pendientes() -> list[dict]:
    resp = requests.get(
        f"{SUPABASE_URL}/rest/v1/{TABLE}",
        params={
            "category": "eq.crypto",
            "telegram_enviado": "eq.false",
            "select": "id,link,title,resumen,resumen_largo,source,imagen,importancia,sentimiento",
            "order": "published_at.asc",
            "limit": str(MAX_PER_RUN),
        },
        headers=_sb_headers(), timeout=20,
    )
    if resp.status_code != 200:
        raise RuntimeError(f"no se pudo leer {TABLE} ({resp.status_code}): {resp.text[:300]}")
    return resp.json()


def marca_resuelta(row_id: int) -> None:
    resp = requests.patch(
        f"{SUPABASE_URL}/rest/v1/{TABLE}",
        params={"id": f"eq.{row_id}"},
        json={"telegram_enviado": True},
        headers={**_sb_headers(), "Prefer": "return=minimal"},
        timeout=20,
    )
    if resp.status_code >= 300:
        log.warning(f"no se pudo marcar telegram_enviado en la fila {row_id} ({resp.status_code}): {resp.text[:300]}")


def _recortar_detalle(texto: str) -> str:
    """Corta en límite de frase para no pasar de MAX_DETALLE_WORDS palabras (siempre deja al
    menos la primera frase completa, nunca corta una frase a la mitad)."""
    frases = re.split(r"(?<=[.!?])\s+", texto.strip())
    out, palabras = [], 0
    for f in frases:
        n = len(f.split())
        if out and palabras + n > MAX_DETALLE_WORDS:
            break
        out.append(f)
        palabras += n
    return " ".join(out)


def build_caption(row: dict) -> str:
    # Juan, 20-nov-2026, segundo pedido (el primero fue "que el texto no sea tan largo", por eso
    # antes se usaba "resumen" corto + el link al final): ahora pidió lo contrario - "que no
    # traigan el link y tuviera un poco más de detalles claves el texto, está muy simple" y luego
    # "quizás un poquito más largo" todavía. Se quita el link del todo y se usan LOS DOS campos que
    # ya arma la misma llamada a Workers AI (no son llamadas nuevas): "resumen" (la frase corta de
    # contexto) seguido de "resumen_largo" (el párrafo de 50-90 palabras que también alimenta la
    # "vista detallada" del sitio) - juntos dan más cuerpo al mensaje sin tocar esa llamada a la
    # IA. "Fuente" al final da de dónde salió la noticia sin que sea un link clickeable.
    titulo = (row.get("title") or "").strip()
    resumen = (row.get("resumen") or "").strip()
    detalle = _recortar_detalle(row.get("resumen_largo") or "")
    fuente = (row.get("source") or "").strip()
    partes = [f"🚨 {titulo}"]
    if resumen:
        partes.append(resumen)
    if detalle and detalle != resumen:
        partes.append(detalle)
    if fuente:
        partes.append(f"Fuente: {fuente}")
    return "\n\n".join(partes)


def send_to_telegram(caption: str, imagen: str | None) -> None:
    base = f"https://api.telegram.org/bot{TELEGRAM_BOT_TOKEN}"
    if imagen:
        # Telegram acepta mandarle la URL de la foto directo (sendPhoto con photo=<url>), no hace
        # falta descargarla y subirla nosotros - mismo truco que usan sitios con bots de noticias
        resp = requests.post(
            f"{base}/sendPhoto",
            data={"chat_id": TELEGRAM_CHAT, "message_thread_id": TELEGRAM_THREAD_ID, "photo": imagen, "caption": caption[:1024]},
            timeout=30,
        )
        if resp.status_code >= 300:
            # la URL de la imagen puede fallar (medio la borró, timeout del lado de Telegram al
            # descargarla, etc.) - no es motivo para perder la noticia entera, se reintenta como
            # mensaje de texto plano antes de darse por vencido
            log.warning(f"sendPhoto falló ({resp.status_code}): {resp.text[:300]} - reintentando como texto")
            resp = requests.post(
                f"{base}/sendMessage",
                data={"chat_id": TELEGRAM_CHAT, "message_thread_id": TELEGRAM_THREAD_ID, "text": caption},
                timeout=30,
            )
    else:
        resp = requests.post(
            f"{base}/sendMessage",
            data={"chat_id": TELEGRAM_CHAT, "message_thread_id": TELEGRAM_THREAD_ID, "text": caption},
            timeout=30,
        )
    if resp.status_code >= 300:
        raise RuntimeError(f"Telegram respondió {resp.status_code}: {resp.text[:500]}")


def main() -> None:
    if not SUPABASE_URL or not SUPABASE_KEY:
        log.error("Faltan SUPABASE_URL o SUPABASE_SERVICE_ROLE_KEY en el entorno.")
        sys.exit(1)
    if not TELEGRAM_BOT_TOKEN:
        log.error("Falta TELEGRAM_BOT_TOKEN en el entorno.")
        sys.exit(1)
    if TELEGRAM_THREAD_ID is None:
        log.error(
            "TELEGRAM_THREAD_ID sigue sin configurar (ver TODO en este archivo) - "
            "falta que Juan pase el link del tema de Telegram donde van estas alertas."
        )
        sys.exit(1)

    pendientes = fetch_pendientes()
    if not pendientes:
        log.info("sin noticias cripto nuevas - nada que mandar.")
        return

    ahora = datetime.now(timezone.utc)
    turno_baja = ahora.hour % BAJA_CADA_HORAS == 0 and ahora.minute < 30
    # la noticia "baja" que se manda en este turno: la primera alcista/bajista, o si no hay, la primera
    candidatas_baja = [r for r in pendientes if (r.get("importancia") or "baja") != "alta"]
    preferidas = [r for r in candidatas_baja if (r.get("sentimiento") or "") in ("alcista", "bajista")]
    elegidas_baja = set(r["id"] for r in (preferidas + [r for r in candidatas_baja if r not in preferidas])[:BAJA_POR_TURNO]) if turno_baja else set()

    enviadas, excluidas_moneda, excluidas_recap, excluidas_baja = 0, 0, 0, 0
    for row in pendientes:
        titulo = row.get("title") or ""
        if EXCLUDED_PATTERN.search(titulo):
            log.info(f"excluida por filtro de monedas (fila {row['id']}): {titulo[:80]}")
            marca_resuelta(row["id"])
            excluidas_moneda += 1
            continue
        if es_recap(row):
            log.info(f"excluida por ser el recap diario (fila {row['id']}): {titulo[:80]}")
            marca_resuelta(row["id"])
            excluidas_recap += 1
            continue
        if (row.get("importancia") or "baja") != "alta" and row["id"] not in elegidas_baja:
            log.info(f"no enviada por importancia baja (fila {row['id']}): {titulo[:80]}")
            marca_resuelta(row["id"])
            excluidas_baja += 1
            continue
        if enviadas:
            time.sleep(GAP_SECONDS)
        try:
            send_to_telegram(build_caption(row), row.get("imagen"))
            marca_resuelta(row["id"])
            enviadas += 1
        except Exception as e:  # noqa: BLE001 - un fallo puntual de Telegram no debe tumbar el resto del lote
            log.warning(f"no se pudo mandar la fila {row['id']} ({titulo[:80]}): {e}")

    log.info(
        f"Listo. {enviadas} mandadas, {excluidas_moneda} excluidas por filtro de monedas, "
        f"{excluidas_recap} excluidas por ser el recap diario, {excluidas_baja} no enviadas por importancia baja "
        f"(turno de baja: {'si' if turno_baja else 'no'}), {len(pendientes)} revisadas."
    )


if __name__ == "__main__":
    main()
