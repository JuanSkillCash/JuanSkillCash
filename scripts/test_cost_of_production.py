"""Pruebas sin red de update_cost_of_production_daily.py: python scripts/test_cost_of_production.py"""
from datetime import date, datetime, timezone

import update_cost_of_production_daily as m

u = lambda *a: int(datetime(*a, tzinfo=timezone.utc).timestamp())
d = m.dificultad_por_dia([[u(2026, 12, 12, 9), 2, 134.0, .9], [u(2026, 12, 8, 3), 1, 145.0, 1.1]], date(2026, 12, 15))
assert d == {"2026-12-09": 145.0, "2026-12-10": 145.0, "2026-12-11": 145.0, "2026-12-12": 145.0, "2026-12-13": 134.0, "2026-12-14": 134.0}, d

c = m.combina({"2026-12-01": 1, "2026-12-03": 3}, {"2026-12-02": 9, "2026-12-03": 9, "2026-12-04": 4})
assert c == {"2026-12-01": 1, "2026-12-03": 3, "2026-12-04": 4}, c
assert m.combina({}, {"a": 1}) == {"a": 1}

f = m.arma_filas({"difficulty": {"2026-12-01": 5}, "price_usd": {"2026-12-01": 7, "2026-12-02": 8}})
assert f == [{"date": "2026-12-01", "difficulty": 5, "price_usd": 7}, {"date": "2026-12-02", "price_usd": 8}], f

envios = []
m.requests.post = lambda url, json, **k: envios.append(json) or type("R", (), {"status_code": 201})()
m.upsert_rows(f)
assert all(len({tuple(x) for x in e}) == 1 for e in envios) and sum(map(len, envios)) == 2, envios
assert m.intenta("x", lambda: 1 / 0 if False else (_ for _ in ()).throw(RuntimeError("503"))) == {}
print("ok")
