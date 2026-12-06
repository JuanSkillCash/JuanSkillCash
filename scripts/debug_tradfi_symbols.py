"""Lista (solo lectura) los activos tradicionales (acciones, indices, metales, divisas) que tienen
como perpetuos Bitget y Bitunix, para ponerles nombre en el buscador del Grafico Pro."""
import requests, json
bg = requests.get('https://api.bitget.com/api/v2/mix/market/contracts?productType=usdt-futures', timeout=30).json()['data']
rwa = [c['baseCoin'] for c in bg if c.get('isRwa') == 'YES']
print('BITGET isRwa', len(rwa)); print(' '.join(sorted(rwa)))
print('BITGET claves', sorted(bg[0].keys()))
bx = requests.get('https://fapi.bitunix.com/api/v1/futures/market/trading_pairs', timeout=30).json()['data']
print('BITUNIX claves', sorted(bx[0].keys()))
# Bitunix no marca RWA: se listan las bases que coinciden con las de Bitget RWA + sospechosas
rs = set(rwa)
print('BITUNIX con base RWA de Bitget:', ' '.join(sorted(p['base'] for p in bx if p['base'] in rs)))
print('BITUNIX quote USD (no USDT):', ' '.join(sorted(p['symbol'] for p in bx if p['quote'] == 'USD')))
