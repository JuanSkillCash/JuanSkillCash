# Fuentes de datos de cada indicador/herramienta del sitio

Referencia de con qué fuente externa y con qué mecanismo se actualiza cada indicador o gráfico
de datos reales del sitio (`index.html`). Generado para responder la duda de Juan: "esto se
actualiza con esto, esto otro con esto otro" — para no tener que adivinar la próxima vez que algo
se vea desactualizado.

Dos mecanismos posibles:
- **En vivo (navegador)**: el navegador le pega directo a la API externa cada vez que el usuario
  abre esa herramienta. Siempre está fresco, no depende de ningún robot ni de Supabase.
- **Robot (GitHub Actions → Supabase)**: un workflow corre un script de Python en un horario fijo,
  guarda el dato en una tabla de Supabase, y el frontend lee esa tabla. Puede atrasarse si el
  robot falla o si la fuente original (ej. FRED) publica tarde.

**Robots parados del 4 al 22-dic-2026 (arreglado).** Los robots diario y macro instalaban la librería `tvDatafeed`
desde el GitHub de otra persona; ese repositorio dejó de estar disponible y la instalación fallaba antes de empezar.
Ahora las velas de TradingView (CRYPTOCAP, DXY, PMI, VIX) las trae `scripts/velas_tv.py`, código propio que solo usa
paquetes de PyPI. Reglas que quedan:
- No instalar nada con `pip install git+https://...` de repositorios ajenos.
- `datetime` va en UTC y sin zona: es parte de la clave de las tablas; con otra forma se duplicarían filas.
- Cada paso del robot diario corre aunque otro falle, y cada corrida pide 45-60 días, así un hueco se rellena solo.
- Si la última vela llega vieja, el robot sale en rojo en vez de darla por buena.
- Los pasos con `continue-on-error` fallan SIN poner la corrida en rojo: "época de halving" estuvo así desde el
  31-oct-2026 porque Bitview renombró sus series a `halving_epoch_N_supply`. Al revisar los robots, mirar la última
  FECHA de cada tabla, no solo el color de la corrida.
- Bitview (STH-MVRV y época de halving): el índice 0 de "day1" es el 2009-01-01. Hasta el 22-dic-2026 se usaba el
  2009-01-02 y todo quedaba guardado con un día de más (comprobado contra los cierres de BTC de 2018 a 2026).
- Costo base de Treasuries y ETFs (`treasury_cost_basis_daily`, `etf_cost_basis_daily`): los robots los siguen guardando, pero
  NINGUNA página los muestra desde el 10-oct-2026 (el gráfico se retiró a propósito; quedó solo el título y las notas).
- Costo base de los ETFs: el precio de BTC sale de blockchain.info; si no responde tras 3 intentos, de la apertura diaria
  de Binance (la apertura, no el cierre: es lo que equivale al valor que blockchain.info da para cada fecha).
- **Aviso automático (22-dic-2026)**: `vigila-robots.yml` + `scripts/vigila_robots.py`, cada hora, le escribe a Juan por
  Telegram (solo a su chat) si un dato se quedó viejo o un robot dejó de terminar bien; recuerda cada 3 días y avisa al
  arreglarse. Es una de las cuatro partes del vigilante: ver docs/vigilante.md. Dato o robot nuevo: sumarlo a `DATOS` / `ROBOTS`. Ver el estado sin mandar nada: `--mirar`.
- Pruebas sin internet: `python scripts/test_velas_tv.py`. Ver datos reales sin guardar: `python scripts/velas_tv.py CRYPTOCAP:BTC.D`.

## Macro (FRED / TradingView) — tabla `fred_series_history` y `macro_tv_history`

Todas estas se recalculan varias veces al día vía `update-macro-realtime.yml` (ventanas horarias
alrededor de cada publicación oficial EEUU) + un respaldo diario a las 00:30 UTC dentro de
`update-cryptocap-daily.yml`.

| Indicador (UI) | Fuente | Mecanismo | Script |
|---|---|---|---|
| Inflación CPI / CPI YoY | FRED (`CPIAUCSL`, `CPILFESL`) | Robot | `update_fred_series_daily.py` |
| PCE | FRED (`PCEPI`) | Robot | `update_fred_series_daily.py` |
| PPI | FRED (`PPIACO`) | Robot | `update_fred_series_daily.py` |
| Nómina no agrícola / desempleo | FRED (`PAYEMS`, `UNRATE`) | Robot | `update_fred_series_daily.py` |
| Solicitudes de desempleo | FRED (`ICSA`) | Robot | `update_fred_series_daily.py` |
| Tasa de interés de la Fed | FRED (`DFF`) | Robot | `update_fred_series_daily.py` |
| M2 (oferta monetaria) | FRED (`M2SL`) | Robot | `update_fred_series_daily.py` |
| PIB (crecimiento real) | FRED (`A191RL1Q225SBEA`) | Robot | `update_fred_series_daily.py` |
| Liquidez Neta (Fed − TGA − RRP) | FRED (`WALCL`, `WTREGEN`, `RRPONTSYD`) | Robot | `update_fred_series_daily.py` |
| **VIX** | **TradingView** (`TVC:VIX`, vía `scripts/velas_tv.py`) — escribe en `fred_series_history` con `series_id=VIXCLS` para no tocar el frontend | Robot | `update_macro_tv_daily.py` *(cambiado hoy; antes era FRED, con 1-2 días de rezago)* |
| DXY | TradingView (`TVC:DXY`) | Robot | `update_macro_tv_daily.py` |
| PMI manufacturero | TradingView (`ECONOMICS:USBCOI`) | Robot | `update_macro_tv_daily.py` |
| ~~Rendimientos del Tesoro (DGS2/5/10/20/30, T10Y2Y)~~ | ~~FRED~~ | **Eliminado hoy** — no se mostraba en ninguna página del sitio | — |

## Cripto — gráficos en vivo (sin robot, tabla ninguna)

| Indicador (UI) | Fuente | Mecanismo |
|---|---|---|
| **Bandas Log de ETH** (la "cosa logarítmica" de ETH) | **Coin Metrics Community API** (`community-api.coinmetrics.io`, gratis/sin llave) — histórico diario completo de ETH. Si falla, respaldo a CoinGecko (`coins/ethereum/market_chart`, solo últimos 364 días) | En vivo, recalculado cada vez que se abre la herramienta |
| **Rainbow Chart (BTC, regresión logarítmica)** | Mismo historial diario que usa "Ciclos de Halving" (Coin Metrics) — la curva central es una regresión fija calculada una vez sobre 2009-2021, no se recalcula con cada carga | En vivo |
| ETH/BTC, Ciclos de Halving | Coin Metrics Community API | En vivo |
| Bitcoin y las portadas (pestaña de Portadas de The Economist) | Semanas cerradas guardadas en `assets/portadas/btc-semanal.json` + lo último en vivo de Binance (si no contesta, Coin Metrics) | En vivo, sin robot |
| Simulador de portafolio, buscador de monedas, DCA, Comparador de correlación, precios "simple price" | CoinGecko (`api.coingecko.com`, proxiado vía `cgUrl()`) | En vivo, bajo demanda |
| Gráficos de velas BTC/ETH (ej. calculadora de futuros) | **Binance** (`api.binance.com/api/v3/klines`, `fapi.binance.com` para futuros) | En vivo |
| Capitalización total / dominancia (dashboard, boletín) | CoinGecko (`global`) en vivo para el dashboard; además hay un snapshot diario guardado en `cryptocap_history` | En vivo (dashboard) + Robot diario (histórico) — `update_cryptocap_daily.py`, 00:30 UTC |

## Cripto — robots (Supabase)

| Indicador (UI) | Fuente | Tabla | Script | Frecuencia |
|---|---|---|---|---|
| Fear & Greed (valor actual) | CoinMarketCap | `cmc_fng_latest` | `update_cmc_fng_latest.py` | Cada hora (`0 * * * *`) |
| Fear & Greed (histórico) | CoinMarketCap | `cmc_fng_history` | `update_cmc_fng_daily.py` | Diario, dentro de `update-cryptocap-daily.yml` |
| Market cap histórico (snapshot) | CoinGecko | `cryptocap_history` | `update_cryptocap_daily.py` | Diario (00:30 UTC) |
| Tendencias de Google | Google Trends | `google_trends_history` | `update_google_trends_daily.py` | Diario |
| STH-MVRV | (on-chain) | `sth_mvrv_history` | `update_sth_mvrv_daily.py` | Diario |
| Ganancia/pérdida por época | (on-chain) | `epoch_profit_loss_daily` | `update_epoch_profit_loss_daily.py` | Diario |
| Costo de producción BTC | (minería) | `cost_of_production_history` | `update_cost_of_production_daily.py` | Diario |
| Costo base del Tesoro (empresas con BTC) | CoinGecko | — | `update_treasury_cost_basis_daily.py` | Diario |

## Exchanges — delistados / nuevos listados

| Indicador (UI) | Fuente | Tabla | Script | Frecuencia |
|---|---|---|---|---|
| Deslistados (14 exchanges con API oficial) | APIs oficiales de cada exchange | `exchange_delistings` | `update_exchange_delistings.py` | Cada hora |
| Nuevos listados (14 exchanges) | APIs oficiales de cada exchange | `exchange_new_listings` | `update_new_listings.py` | Cada hora (`:15`) |
| Deslistados/listados de **Gate** | WebSocket público de Gate (`wss://api.gateio.ws/ws/v4/ann`) — su API REST completa está bloqueada por Akamai para la IP de GitHub Actions, así que esto es el respaldo | `exchange_delistings` / `exchange_new_listings` | `update_gate_frequent.py` | Cada 15 min (más frecuente que el resto porque el WebSocket solo entrega el último anuncio, no historial) |

## Afiliados / Bitunix

| Indicador (UI) | Fuente | Tabla | Script | Frecuencia |
|---|---|---|---|---|
| Rango de Manada / volumen de trading | API de Bitunix (solo lectura) | `user_exchange_volume`, `user_exchange_volume_history` | `update_bitunix_volume.py` | Cada hora (`:20`) |
| Estado de conexión Bitunix | API de Bitunix | `user_exchange_connections` | `update_bitunix_connections.py` | Cada hora (`:20`) |
| Bitácora (sincronización de operaciones) | API de Bitunix | `trade_journal_sync`, `trade_journal_trades` | `sync_journal_partner.py` | Diario (4:59 UTC) |

## Cómo se piden los datos en la página (22-dic-2026, revisión de velocidad)

- **La portada no trae `27-indicadores.js`** (es el módulo más pesado): lo baja después de cargar, o al instante si alguien abre
  un indicador. Desde otro módulo se usa `skcNeedIndic(() => ...)` (`01-core-01-base.js`); nunca llamar directo a una función de
  indicadores desde un módulo común.
- **Ningún pedido espera para siempre**: `skcFetch` (corta a los 20 s) para APIs y `skcLeeBase` (`06-core-supabase.js`) para la base.
  Si un gráfico falla sale el botón "Reintentar", se reintenta solo, y con la página abierta se refresca cada 30 min
  (`INDIC_LOADERS` / `INDIC_CACHES`; un indicador nuevo se suma ahí).
- **Noticias**: primero se pintan las guardadas en `news_archive` y luego las reemplaza el Worker.
- **Cinta de precios**: UNA conexión con Binance (dirección alterna si no contesta y Bitget de respaldo). Los logos de monedas se piden
  todos juntos con `skcCoinLogos(ids)`.
- **Reservas de gobiernos**: CoinGecko (`governments/public_treasury/bitcoin`, por el proxy). Si no contesta, se muestra lo último leído
  o la lista guardada (`GOV_BTC_HOLDINGS`), siempre diciendo de cuándo es.
- **Proxy de APIs con clave** (`workers/api-proxy`): solo acepta pedidos desde el sitio y solo las rutas de su lista `RUTAS`; una ruta
  nueva de CoinGecko, Twelve Data o CryptoCompare se suma ahí.
- **`sw.js`** guarda en el navegador los .js y .css que llevan `?v=` (comprobando que el contenido sea el de esa versión). Nunca guarda datos ni páginas.
- **Radares, Bitget (23-dic-2026)**: su API pasó `data` de lista a `{"list", "cursor"}` y `cTime` a `createdTime` sin avisar; los dos radares
  comparten la lectura (`recorre_anuncios` en `scripts/delistings/bitget.py`). **CoinW**: su página nunca queda "en silencio"
  (`networkidle` = 30 s perdidos); se espera por los avisos. En los dos, las monedas salen SOLO del aviso (`solo_el_aviso`), nunca de la
  página entera: los "avisos relacionados" metían monedas falsas (un aviso de 4 pares quedó con 41) y eso llega por Telegram a quien
  sigue la moneda. Margen, préstamos, dividendos y mantenimientos no son retiros. En Nuevos Listados, `saca_monedas` (`newlistings/bitget.py`) saca TODAS las del
  aviso (si el título dice "12" y nombra 2, las demás salen del cuerpo) y la API dice si es spot o futuros. Pruebas: `scripts/test_bitget_avisos.py`,
  `scripts/test_coinw_avisos.py`. En Nuevos Listados de CoinW una lista vacía cuenta como falla (24-dic-2026): antes salía
  "OK" con 0 monedas y el vigilante no se enteraba; leer de verdad sin guardar: workflow manual `debug-bitget-body.yml`.
- **Radares, vacío = falla (24-dic-2026)**: un exchange que llega con 0 avisos cuenta como falla (`exige_avisos` en `delistings/common.py`), así el
  vigilante se entera. Solo Gate y Kraken pueden dar 0 (`CERO_ES_NORMAL`), porque sus lectores comprueban aparte si leyeron la lista.
- **La campanita (Mi Lista)**: `scripts/watchlist_notify.py` compara en cada corrida lo que la gente sigue con lo leído Y con los retiros ya guardados que
  están por venir: si un exchange no se deja leer, el aviso sale igual. Un aviso por persona, comunicado y MONEDA (la moneda va pegada a `source_url`,
  `...#CAT`). Para comprobar que a nadie le falta uno: workflow `limpia-radares.yml` con «campanita» marcado (`revisa_campanita.py`, solo lee). Pruebas:
  `scripts/test_radares.py`.
- **Radares**: BloFin no deja leer su página a los robots; sus futuros (nuevos y retirados) salen de su API oficial y los de spot quedan sin fuente. Kraken: RSS de su blog (`rss/asset-listings.xml`).

## Eventos y Noticias (Workers de Cloudflare, no pasan por Supabase)

En vivo desde el navegador, pero el navegador no le pega directo a la fuente externa (casi
ninguna trae cabeceras CORS) - le pega a un Worker propio de Cloudflare que hace de intermediario,
agrega/traduce/colorea, y cachea unos minutos en el borde. Ver `workers/<carpeta>/README.md` de
cada uno para cómo redesplegarlo si hay que actualizar el código.

| Indicador (UI) | Fuente real | Worker | Caché |
|---|---|---|---|
| Noticias Cripto / Macro y Economía | RSS de Decrypt/Cointelegraph (cripto; Decrypt reemplazó a CoinDesk el 28-dic-2026, que bloqueó a los robots) y MarketWatch/Investing.com (macro), traducidos y resumidos con Workers AI (Llama 3.1) | `workers/rss-news/` (`skillcash-noticias`) | 30 min |
| **Botón Noticias de Gráfico Pro** (una moneda) | Medios: `news_archive` + sección de la moneda en Cointelegraph + Decrypt, CriptoNoticias, BeInCrypto (RSS) y CoinDesk (su canal de Telegram). Redes: canales públicos de Telegram (Watcher Guru, unfolded., Wu Blockchain, Lookonchain, Whale Alert, Anuncios de Binance) y el oficial del proyecto. Mercado: `news_archive` + CriptoNoticias + BeInCrypto. X no se lee (cobra por publicación): solo un botón que la abre | el mismo `skillcash-noticias`, `?moneda=HYPE` (`moneda.js`) | respuesta 45 s; canales 40 s; medios 3-4 min; traducción 10 días |
| Conferencias en Vivo (¿está este canal en vivo ahora?) | Scraping de la página pública `youtube.com/channel/<ID>/live` (no hay API oficial gratis que alcance para revisar 9 canales seguido) | `workers/youtube-live-check/` (`skillcash-youtube-live`) | 60 s |
| **Calendario Económico** | **Solo EE.UU. desde el 22-dic-2026.** 3 fuentes combinadas (rediseñado 14-nov-2026, TradingView descartado - exigía fingir la cabecera Origin de su propia página): **Forex Factory** (`ff_calendar_thisweek.json`, horario/previsión/anterior, refrescada por un Cron Trigger cada 30 min y guardada en KV - nunca se le pide directo por visita, eso causaba 429) + **sitios oficiales** de EE.UU. (cada dato se lee donde se publica: Census, BEA, Conference Board, Fed regionales…; ver `intentaOficial` en el Worker) + **FRED** (necesita el secreto `FRED_API_KEY` en el Worker). Nasdaq respondía 403 al Worker y dejó de ser la fuente del "Actual" (22-dic-2026). La semana siguiente sale de la agenda oficial (`preliminar: true`) hasta que Forex Factory publica la suya el domingo. Sin fuente automática: inventarios de crudo, ADP semanal y PMI de S&P + **BLS** (IPC, nóminas NFP, desempleo, salario por hora y PPI de EE.UU., oficial; lo trae un robot de GitHub que el Worker lanza a las 8:20 NY los días de IPC, ver README del Worker) | `workers/economic-calendar/` (`skillcash-calendario`) + `.github/workflows/ipc-bls-rapido.yml` | 15 min (1 min si hay un evento de alta importancia publicado hace menos de 30 min y todavía sin dato "Actual") |

## Telegram (no son indicadores del sitio, solo envíos)

Los 3 workflows de Telegram (`post-crypto-bulletin-telegram-daily.yml`, `post-fng-telegram-daily.yml`,
`post-dominance-telegram-daily.yml`) dependen de un disparo manual (`workflow_dispatch`) porque el
`schedule` nativo de GitHub Actions en este repo llega atrasado 3-6 horas — se disparan a mano cada
mañana a la hora correcta. No afectan ningún dato del sitio, solo el mensaje que se envía al canal.

**Alertas de noticias cripto clave** (`update-news-archive.yml`, agregada 20-nov-2026): va como un
2º paso dentro del mismo workflow que guarda el historial de noticias (`scripts/post_important_news_telegram.py`,
con `continue-on-error: true` mientras falta configurar `TELEGRAM_THREAD_ID` — ver TODO en ese
archivo). Lee de `news_archive`, no pide nada nuevo a ninguna fuente — usa el campo `importancia`
(alta/baja) que ya viene de la misma llamada a Workers AI que arma `resumen`/`sentimiento` en
`workers/rss-news/worker.js`.

## Gráfico Pro: los mismos datos como gráficos (dic-2026)

`assets/js/grafico-pro/macro.js` lee, en vivo desde el navegador, las MISMAS tablas de arriba (no hay robot nuevo):
`cryptocap_history` (TOTAL, TOTAL2, TOTAL3, OTHERS, dominancias, capitalización de BTC/ETH), `fred_series_history`
(CPI, PCE, PPI, nóminas, desempleo, subsidios, tasa Fed, M2, balance Fed, TGA, RRP, PIB, VIX) y `macro_tv_history`
(DXY, PMI `ECONOMICS:USBCOI`). Si un gráfico de estos se ve atrasado, la causa es el robot de esa tabla, no Gráfico Pro.

**Datos de futuros (29-dic-2026)**: `assets/js/grafico-pro/derivados.js`, en vivo desde el navegador y sin robot.

| Dato | De dónde sale | Hasta dónde llega |
|---|---|---|
| Interés abierto | el exchange abierto (Binance, Bybit) y, si no lo da, Gate | Binance 30 días; Gate 2000 velas (en 1D, desde 2023) |
| Liquidaciones | Gate | 2000 velas (en 1D, desde 2023) |
| Funding | Binance Futuros o Gate | todo el historial en Binance |
| Largos contra cortos | Binance Futuros o Gate | Binance 30 días |
| Delta y CVD | velas de Binance (traen aparte lo comprado a mercado) | todo |

**Dibujos, alertas y enlaces**: `workers/grafico` (Cloudflare), no Supabase. Los precios de las alertas con la página cerrada los pide ese servidor; Binance
Futuros, Bitget y OKX no le contestan, así que usa el mismo par en Bybit Futuros o Binance y el mensaje lo dice.
