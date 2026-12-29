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

# la busqueda filtrada de GitHub contesto con una lista vieja (24-dic-2026: "no corre desde el 20 dic", y corria cada hora)
C_ = lambda h, fin, ev="workflow_dispatch": {"created_at": H(h).isoformat().replace("+00:00", "Z"), "conclusion": fin, "event": ev}
real, vieja = V._github, {"workflow_runs": [C_(94, "success")]}
V.con_horario, _con = lambda: {"a.yml": ("A", 4)}, V.con_horario
V.datetime, _dtr = type("R", (datetime,), {"now": classmethod(lambda c, tz=None: AHORA)}), V.datetime
def falsa(completa):
    V._github = lambda ruta: {"workflow_runs": completa} if "status=" not in ruta and "event=" not in ruta else vieja
    return V.robots_parados(V.lee_robots(), AHORA), V.reloj_parado(AHORA)
r1 = falsa([C_(0, None), C_(1, "success"), C_(2, "success")])
r2 = falsa([C_(1, "failure"), C_(2, "failure"), C_(94, "success")])
r3 = falsa([C_(94, "success")])
V._github, V.con_horario, V.datetime = real, _con, _dtr
t("lista vieja de GitHub: no es un robot parado", r1 == ({}, {}), r1)
t("robot que de verdad falla sigue avisando", "la última corrida falló" in r2[0].get("robot:a.yml", "") and r2[1] == {}, r2)
t("robot y reloj parados de verdad siguen avisando", "no ha vuelto a correr" in r3[0].get("robot:a.yml", "") and "robot:reloj" in r3[1], r3)

from datetime import datetime as _dt, timezone as _tz
E = lambda h, **k: {"eventoES": "PCE", "evento": "PCE", "importancia": 3, "prevision": "0,2%", "actual": None, "fechaUTC": f"2026-12-22T{h:02d}:30:00.000Z", **k}
AH = _dt(2026, 12, 22, 18, 0, tzinfo=_tz.utc)
c = V.calendario_sin_actual([E(13), E(16), E(13, actual="0,2%"), E(13, importancia=1), E(13, prevision=None)], AH)
t("calendario: solo cuenta el que ya deberia tener dato", "1 evento(s): PCE" in c.get("dato:calendario-actual", ""), c)
t("calendario al dia = nada", V.calendario_sin_actual([E(13, actual="1")], AH) == {})

F = lambda *rondas: (lambda it: lambda: {"fuentes": next(it)})(iter(rondas))
t("noticias por moneda: todas contestan = nada", V.noticias_moneda(F({"A": "ok"}), 0) == {})
t("noticias por moneda: una falla de paso no avisa", V.noticias_moneda(F({"A": "HTTP 503", "B": "ok"}, {"A": "ok", "B": "HTTP 500"}), 0) == {})
n = V.noticias_moneda(F({"A": "HTTP 503", "B": "ok"}, {"A": "HTTP 503", "B": "ok"}), 0)
t("noticias por moneda: dos seguidas avisa cual", "A (HTTP 503)" in n.get("dato:noticias-moneda", "") and "B" not in n["dato:noticias-moneda"], n)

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
# --- dos fallas seguidas, exchanges, navegador robot (dic-2026) ---
F, S, C = "failure", "success", "cancelled"
r = V.fallas_seguidas([("update-gate-frequent.yml", "Gate", [F, S, F]), ("update-news-archive.yml", "Noticias", [F, C, F, S]), ("update-cryptocap-daily.yml", "Diario", [F, S]), ("sync-404.yml", "Publicar", [S, F]),
                       ("pages-build-deployment", "Pages", [F]), ("x.yml", "X", []), ("y.yml", "Y", [C, S])])
t("una falla suelta no; dos seguidas si; el diario y la publicacion a la primera", set(r) == {"robot:update-news-archive.yml", "robot:update-cryptocap-daily.yml", "robot:pages-build-deployment"} and "últimas 2 veces" in r["robot:update-news-archive.yml"], r)
fil = [{"radar": "new_listings", "exchange": "mexc", "status": "blocked"}, {"radar": "delistings", "exchange": "blofin", "status": "blocked"}, {"radar": "delistings", "exchange": "okx", "status": "ok"}]
ex = V.exchanges_cerrados(fil, AHORA)
t("exchange cerrado; el conocido no", list(ex) == ["exchange:new_listings:mexc"], ex)
p1, d1 = V.maduros({**ex, "robot:a": "A"}, {}, AHORA)
p2, d2 = V.maduros(ex, d1, AHORA + timedelta(hours=5))
p3, d3 = V.maduros(ex, d2, AHORA + timedelta(hours=6))
p4, d4 = V.maduros({}, d3, AHORA + timedelta(hours=7))
t("exchange: espera 6 horas, y si vuelve se olvida", p1 == {"robot:a": "A"} and p2 == {} and "Mexc no se deja leer" in list(p3.values())[0] and d4 == {}, (p1, p2, p3, d4))
g = lambda n, v, q: {"nombre": n, "vista": v, "que": q}
e1 = {"revisadas": ["pag:a:computador", "pag:a:celular"], "problemas": {"pag:a:computador:js": g("VIX", "computador", "falla"), "pag:a:celular:js": g("VIX", "celular", "falla")}}
m, st = V.decide_pagina(e1, {}, AHORA)
t("pagina: junta computador y celular", m.count("•") == 1 and "VIX (computador y celular): falla" in m, m)
m, st2 = V.decide_pagina(e1, st, AHORA + timedelta(hours=1))
t("pagina: no repite", m is None, m)
m, st3 = V.decide_pagina({"revisadas": ["pag:b:computador"], "problemas": {}}, st2, AHORA + timedelta(hours=2))
t("pagina: lo que no se miro se queda como estaba", m is None and len(st3["problemas"]) == 2, (m, st3))
m, st4 = V.decide_pagina(e1, st3, AHORA + timedelta(hours=25))
t("pagina: al otro dia recuerda", "Desde ayer" in (m or ""), m)
m, st5 = V.decide_pagina({"revisadas": e1["revisadas"], "problemas": {"pag:a:celular:ancho": g("VIX", "celular", "se sale")}}, st4, AHORA + timedelta(hours=26))
t("pagina: otra falla en la misma pagina avisa y la anterior se da por arreglada", "se sale" in m and "✅ Ya se ve bien:\n• VIX (computador y celular)" in m and len(st5["problemas"]) == 1, m)
m, _ = V.decide_pagina({"revisadas": ["pag:"], "problemas": {f"pag:{i}:computador:grafico": g(f"P{i}", "computador", "sin datos") for i in range(30)}}, {}, AHORA)
t("pagina: muchas con lo mismo = un renglon", "30 páginas (P0 (computador), P1" in m and m.count("•") == 1, m)
t("pagina: todo bien = silencio", V.decide_pagina({"revisadas": ["pag:a:celular"], "problemas": {}}, {}, AHORA)[0] is None)

# --- Claude entra solo a arreglar (24-dic-2026) ---
P2 = {**P, "robot:a": "A: no termina bien"}
t("despierta por algo nuevo, no al repetir ni cuando algo se arregla", V.toca_arreglar(P, {}, HOY) and V.toca_arreglar(P2, e, HOY) and not V.toca_arreglar(P, e, HOY + timedelta(days=1))
  and not V.toca_arreglar(P, {"problemas": P2, "avisado": HOY.isoformat()}, HOY) and not V.toca_arreglar({}, e, HOY + timedelta(days=9)))
t("y al recordar que sigue mal", V.toca_arreglar(P, e, HOY + timedelta(days=3)))

import os
class R_:
    def __init__(s, c, j=None): s.status_code, s._j = c, j or {}
    def json(s): return s._j
def prueba_despierta(vigia, clave="k", tarea=200):
    hechos = []
    def post(url, **k):
        hechos.append((url, k)); r = vigia if "vigia" in url else R_(tarea)
        if isinstance(r, Exception): raise r
        return r
    g, p, os.environ["ACTIONS_ID_TOKEN_REQUEST_URL"], os.environ["ACTIONS_ID_TOKEN_REQUEST_TOKEN"] = V.requests.get, V.requests.post, "http://x?a=1", "t"
    os.environ.pop("CLAUDE_DESPIERTA_TOKEN", None)
    if clave: os.environ["CLAUDE_DESPIERTA_TOKEN"] = clave
    V.requests.get, V.requests.post = lambda *a, **k: R_(200, {"value": "oidc"}), post
    try: return V.despierta_claude("algo fallo"), [u for u, _ in hechos], hechos
    finally: V.requests.get, V.requests.post = g, p
a = prueba_despierta(R_(200, {"ok": True})); b = prueba_despierta(R_(200, {"ok": False, "porque": "tope"}))
c = prueba_despierta(V.requests.ConnectionError()); d = prueba_despierta(R_(500), clave=None); x = prueba_despierta(R_(500), tarea=429)
t("el vigia despierta a Claude", a[0] and len(a[1]) == 1 and a[2][0][1]["json"] == {"oidc": "oidc", "texto": "algo fallo"}, a)
t("si el vigia dice que no (tope), se respeta", not b[0] and len(b[1]) == 1, b)
t("vigia dormido: directo, una sola vez", c[0] and c[1][1] == V.TAREA_CLAUDE and c[2][1][1]["json"] == {"text": "algo fallo"}, c)
t("sin clave o con error: no miente", not d[0] and len(d[1]) == 1 and not x[0] and len(x[1]) == 2, (d, x))

visto, real = [], V.despierta_claude
V.despierta_claude = lambda x: visto.append(x) or len(visto) == 1
try: t("el simulacro solo despierta a Claude, y si no entra lo dice", V.main("--simulacro") == 0 and V.main("--simulacro") == 1 and visto[0].startswith("SIMULACRO"), visto)
finally: V.despierta_claude = real

import avisa_juan
t("mensaje de Claude a Juan", avisa_juan.texto_del_evento({"inputs": {"texto": " ✅ Ya quedó\\nQué falló: x "}}) == "✅ Ya quedó\nQué falló: x" and avisa_juan.texto_del_evento({}) == "")

print(f"{ok} bien, {mal} mal")
raise SystemExit(1 if mal else 0)
