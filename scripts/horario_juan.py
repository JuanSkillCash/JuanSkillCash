"""¿Se le puede preguntar algo a Juan ahora? Lo usa Claude cuando arregla una falla solo (docs/vigilante.md, "Arreglos automaticos").
Juan, 24-dic-2026: en horario laboral de Colombia (lunes a viernes hasta las 4:30 p. m., sin festivos) lo extremo se le pregunta;
fuera de ese horario se arregla sin preguntar y se le cuenta despues.

Uso: python3 scripts/horario_juan.py                     -> "LABORAL ..." o "LIBRE ..."
     python3 scripts/horario_juan.py --prueba            -> comprueba los festivos (sin internet)
"""
from __future__ import annotations

import sys
from datetime import date, datetime, time, timedelta, timezone

COLOMBIA = timezone(timedelta(hours=-5))  # sin horario de verano
ABRE, CIERRA = time(8, 0), time(16, 30)


def pascua(a: int) -> date:
    b, c = divmod(a, 100)
    d, e, f = a % 19, b // 4, b % 4
    g = (19 * d + b - e - (b - (b + 8) // 25 + 1) // 3 + 15) % 30
    h = (32 + 2 * f + 2 * (c // 4) - g - c % 4) % 7
    m = (d + 11 * g + 22 * h) // 451
    mes, dia = divmod(g + h - 7 * m + 114, 31)
    return date(a, mes, dia + 1)


def festivos(a: int) -> set[date]:
    lunes = lambda d: d + timedelta(days=-d.weekday() % 7)  # Ley Emiliani: pasa al lunes siguiente
    p = pascua(a)
    fijos = [(1, 1), (5, 1), (7, 20), (8, 7), (12, 8), (12, 25)]
    # el 9 de julio (Virgen de Chiquinquira) es festivo desde 2026
    movibles = [(1, 6), (3, 19), (6, 29), (8, 15), (10, 12), (11, 1), (11, 11)] + ([(7, 9)] if a >= 2026 else [])
    return ({date(a, *x) for x in fijos} | {lunes(date(a, *x)) for x in movibles}
            | {p + timedelta(days=n) for n in (-3, -2, 43, 64, 71)})  # Jueves y Viernes Santo, Ascension, Corpus, Sagrado Corazon


def horario(ahora: datetime) -> tuple[bool, str]:
    c = ahora.astimezone(COLOMBIA)
    if c.date() in festivos(c.year):
        return False, "es festivo en Colombia"
    if c.weekday() > 4:
        return False, "es fin de semana"
    if not ABRE <= c.time() < CIERRA:
        return False, "son más de las 4:30 p. m." if c.time() >= CIERRA else "todavía no son las 8 a. m."
    return True, "día y hora de trabajo"


def prueba() -> None:
    f = festivos(2027)
    esperados = "01-01 01-11 03-22 03-25 03-26 05-01 05-10 05-31 06-07 07-05 07-12 07-20 08-07 08-16 10-18 11-01 11-15 12-08 12-25".split()
    assert sorted(x.strftime("%m-%d") for x in f) == esperados, sorted(f)
    c = lambda *x: horario(datetime(*x, tzinfo=COLOMBIA))[0]
    assert c(2026, 12, 23, 10, 0) and c(2026, 12, 23, 16, 29) and not c(2026, 12, 23, 16, 30) and not c(2026, 12, 23, 7, 59)
    assert not c(2026, 12, 25, 10, 0) and not c(2026, 12, 26, 10, 0) and not c(2027, 1, 11, 10, 0) and c(2027, 1, 12, 10, 0)
    assert horario(datetime(2026, 12, 23, 21, 29, tzinfo=timezone.utc))[0] and not horario(datetime(2026, 12, 23, 21, 30, tzinfo=timezone.utc))[0]
    print("horario: ok")


if __name__ == "__main__":
    if "--prueba" in sys.argv:
        prueba()
    else:
        ahora = datetime.now(timezone.utc)
        si, porque = horario(ahora)
        print(f"{'LABORAL' if si else 'LIBRE'}: {porque} (en Colombia son las {ahora.astimezone(COLOMBIA):%H:%M del %Y-%m-%d})")
