# Worker: datos públicos de mercado (`skillcash-mercados`)

Intermediario con caché para el **Gráfico Pro** (`/herramientas/grafico-pro`). Hoy solo sirve la
API REST pública de futuros de **Bitunix** (velas, lista de pares, tickers y funding), porque
Bitunix no manda cabecera CORS y el navegador no puede leerla directo (comprobado con
`.github/workflows/debug-bitunix-market.yml`). No usa claves.

- **Bybit (plan B, dic-2026)**: `/bybit/v5/market/{kline,instruments-info,tickers}`. El navegador le
  pide a Bybit directo; solo si Bybit no responde desde la red del usuario usa esta ruta.
  (Bitget no la necesita: sí manda CORS.)
- Dirección: `https://skillcash-mercados.juanchodigital86.workers.dev/bitunix/api/v1/futures/market/kline?symbol=SOLUSDT&interval=1h&limit=200`
- Solo acepta pedidos desde juanskillcash.com (y `localhost` para pruebas).
- Caché: velas viejas 1 día; última página de velas 5–60 s; tickers 4 s; funding 30 s; pares 1 h.
  Si Bitunix falla, entrega la última copia buena (cabecera `X-Skc-Stale: 1`).
- Plan gratis de Cloudflare: 100.000 pedidos/día entre todos los Workers. Si algún día se pasa,
  el plan de $5/mes quita ese tope.

Se despliega por la API de Cloudflare (sin bindings ni secretos): subir `worker.js` como módulo
con el nombre `skillcash-mercados` y activar su subdominio `workers.dev`.
