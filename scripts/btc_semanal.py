#!/usr/bin/env python3
"""Velas semanales de Bitcoin para la pestana "Bitcoin y las portadas" (/herramientas/portadas): escribe assets/portadas/btc-semanal.json.

Guarda SOLO semanas ya cerradas (lunes a domingo, UTC): no cambian nunca, asi que esto no es un robot. Lo que falta hasta hoy lo pide la
pagina en vivo. Correrlo a mano solo si se quiere otra fecha de inicio (una portada mas vieja): python3 scripts/btc_semanal.py
Fuentes: Binance (BTCUSDT) desde el 14-ago-2017. Antes de eso Binance no existia: se arma con el precio de cierre de cada dia de Coin Metrics
(la apertura es el cierre de la semana anterior; el maximo y el minimo son los del cierre diario, por eso esas mechas salen mas cortas)."""
import datetime as dt, json, pathlib, urllib.request

INICIO = dt.date(2015, 1, 5)  # un lunes
SALIDA = pathlib.Path(__file__).resolve().parent.parent / 'assets' / 'portadas' / 'btc-semanal.json'
SEMANA = dt.timedelta(7)

def pide(url):
    with urllib.request.urlopen(url, timeout=40) as r:
        return json.load(r)

def lunes(d):
    return d - dt.timedelta(d.weekday())

def redondo(v):
    return round(v, 2) if v < 1000 else round(v)

binance = {dt.datetime.fromtimestamp(k[0] / 1000, dt.timezone.utc).date(): [float(v) for v in k[1:5]]
           for k in pide('https://data-api.binance.vision/api/v3/klines?symbol=BTCUSDT&interval=1w&limit=1000&startTime=0')}
dias = pide('https://community-api.coinmetrics.io/v4/timeseries/asset-metrics?assets=btc&metrics=PriceUSD&frequency=1d&page_size=10000&paging_from=start'
            f'&start_time={INICIO - SEMANA}&end_time={min(binance) + SEMANA * 8}')['data']
viejas = {}
for r in dias:
    viejas.setdefault(lunes(dt.date.fromisoformat(r['time'][:10])), []).append(float(r['PriceUSD']))

hoy, velas, sem = dt.datetime.now(dt.timezone.utc).date(), [], INICIO
while sem + SEMANA <= hoy:
    if sem in binance:
        v = binance[sem]
    else:
        c, antes = viejas[sem], viejas[sem - SEMANA][-1]
        assert len(c) == 7, (sem, len(c))
        v = [antes, max(c + [antes]), min(c + [antes]), c[-1]]
    velas.append([redondo(x) for x in v]); sem += SEMANA
# las dos fuentes tienen que empalmar: el cierre de la primera semana de Binance casi no puede diferir (despues, en 2017, cada exchange iba por su lado hasta un 3 %)
s = min(binance)
dif = viejas[s][-1] / binance[s][3] - 1
assert abs(dif) < .01, (s, dif)
SALIDA.write_text(json.dumps({'inicio': str(INICIO), 'binance': str(min(binance)), 'velas': velas}, separators=(',', ':')) + '\n')
print(len(velas), 'semanas, hasta la del', sem - SEMANA, '-', SALIDA.stat().st_size // 1024, 'KB')
