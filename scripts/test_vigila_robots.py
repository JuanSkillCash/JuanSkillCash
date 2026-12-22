"""Prueba de vigila_robots.py sin internet: python scripts/test_vigila_robots.py"""
from datetime import date, datetime, timedelta, timezone

import vigila_robots as V

HOY = date(2026, 12, 22)
AHORA = datetime(2026, 12, 22, 13, 0, tzinfo=timezone.utc)
ok = mal = 0


def t(n, c, x=""):
    global ok, mal
    ok, mal = (ok + 1, mal) if c else (ok, mal + 1)
    print("ok   " if c else "FALLA", n, "" if c else x)


H = lambda n: AHORA - timedelta(hours=n)
r = V.datos_atrasados([("Dom", date(2026, 12, 21), 1), ("Dom", date(2026, 12, 22), 1), ("PMI", date(2026, 11, 30), 45)], HOY)
t("dentro del margen no avisa", r == {}, r)
r = V.datos_atrasados([("Dom", date(2026, 12, 10), 1), ("Dom", date(2026, 12, 4), 1), ("Dom", date(2026, 12, 22), 1)], HOY)
t("un renglon por grupo, con la fecha mas vieja", r == {"dato:Dom": "Dom: último dato del 4 dic (hace 18 días)"}, r)
r = V.datos_atrasados([("A", None, 1), ("B", RuntimeError("x"), 1), ("C", RuntimeError("x"), 1), ("C", date(2026, 12, 4), 1)], HOY)
t("vacio o ilegible tambien avisa", "ningún dato" in r["dato:A"] and "no pude leer" in r["dato:B"] and "4 dic" in r["dato:C"], r)
r = V.robots_parados([("a.yml", "A", 8, H(2), "failure"), ("b.yml", "B", 80, H(63), "success")], AHORA)
t("una falla suelta o el fin de semana no avisan", r == {}, r)
r = V.robots_parados([("a.yml", "A", 8, H(24 * 18), "failure"), ("b.yml", "B", 8, H(30), "success"), ("c.yml", "C", 8, None, None), ("d.yml", "D", 8, RuntimeError(), None)], AHORA)
t("robot que falla, que no corre, que nunca sirvio", "desde el 4 dic; la última corrida falló" in r["robot:a.yml"] and "no ha vuelto a correr" in r["robot:b.yml"]
  and "nunca" in r["robot:c.yml"] and "no pude revisar" in r["robot:d.yml"], r)

from datetime import datetime as _dt, timezone as _tz
E = lambda h, **k: {"eventoES": "PCE", "evento": "PCE", "importancia": 3, "prevision": "0,2%", "actual": None, "fechaUTC": f"2026-12-22T{h:02d}:30:00.000Z", **k}
AH = _dt(2026, 12, 22, 21, 0, tzinfo=_tz.utc)
c = V.calendario_sin_actual([E(13), E(16), E(13, actual="0,2%"), E(13, importancia=1), E(13, prevision=None)], AH)
t("calendario: solo cuenta el que ya deberia tener dato", "1 evento(s): PCE" in c.get("dato:calendario-actual", ""), c)
t("calendario al dia = nada", V.calendario_sin_actual([E(13, actual="1")], AH) == {})

P = {"dato:Dom": "Dom: último dato del 4 dic (hace 18 días)"}
m, e = V.decide({}, {}, HOY)
t("todo bien = silencio", m is None and e == {}, m)
m, e = V.decide(P, {}, HOY)
t("problema nuevo = avisa", m and "Dom: último dato" in m and "Claude" in m and e["avisado"] == "2026-12-22", m)
m2, e2 = V.decide(P, e, HOY + timedelta(days=1))
t("al otro dia no repite", m2 is None and e2 == e, m2)
m3, e3 = V.decide(P, e2, HOY + timedelta(days=3))
t("a los 3 dias recuerda", m3 is not None and e3["avisado"] == "2026-12-25", m3)
m4, e4 = V.decide({**P, "robot:a": "A: no termina bien"}, e3, HOY + timedelta(days=4))
t("se suma otro = avisa ese dia", m4 and "A: no termina bien" in m4, m4)
m5, e5 = V.decide(P, e4, HOY + timedelta(days=5))
t("se arregla uno: lo dice y sigue el otro", m5 and "Ya se arregló: A." in m5 and "Dom: último" in m5, m5)
m6, e6 = V.decide({}, e5, HOY + timedelta(days=6))
t("se arregla todo", m6 and "Ya se arregló: Dom." in m6 and "al día" in m6 and "⚠️" not in m6 and e6["problemas"] == {}, m6)
m7, e7 = V.decide({}, e6, HOY + timedelta(days=20))
t("y vuelve el silencio", m7 is None, m7)
t("mensaje largo cabe en Telegram", len(V.arma({f"dato:{i}": "x" * 200 for i in range(60)})) <= 4000)
w = V.con_horario()
t("todo robot con horario esta en la lista", set(w) == set(V.ROBOTS), set(w) ^ set(V.ROBOTS))
print(f"{ok} bien, {mal} mal")
raise SystemExit(1 if mal else 0)
