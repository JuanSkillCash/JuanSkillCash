# Prompt de investigación: "Gráfico Pro" (nuestro TradingView)

Para pegar en un chat normal de Claude con investigación profunda (Research) activada.
El resultado se guarda en `docs/investigacion-grafico-pro.md` y sirve de base para construirlo.

---

Necesito una investigación MUY profunda y exhaustiva. Tómate el tiempo que necesites, revisa
todas las fuentes que puedas y verifica cada dato.

## Contexto (quién soy y qué tengo)

Soy Juan, de SkillCash (juanskillcash.com), una plataforma de herramientas para traders de cripto
en español. Soy partner oficial de Bitunix. Mis usuarios desbloquean herramientas según su volumen
de trading mensual en Bitunix. La primera herramienta que quiero construir es un **"Gráfico Pro"**:
un gráfico de trading lo más parecido posible a TradingView, con todo lo que TradingView hoy
limita o cobra, para que mis usuarios no tengan que pagar TradingView.

Cómo está hecho mi sitio hoy (restricciones técnicas reales):
- Sitio estático en **GitHub Pages**: HTML + JavaScript puro, sin frameworks y sin servidor propio
  siempre encendido.
- Tengo **Supabase** (Postgres, autenticación, guardado de datos por usuario) y **Cloudflare
  Workers** (con Workers AI) para hacer de intermediario o cachear datos.
- Tengo **GitHub Actions** para robots programados (por ejemplo, cada hora).
- Ya tengo un "Gráfico en Vivo" básico hecho con **TradingView Lightweight Charts 4.1.3**.
- Público: principalmente Latinoamérica. Muchos entran desde el celular.
- Más adelante, sobre este gráfico voy a montar mis propios indicadores (probados con backtesting)
  y señales. Por eso el gráfico tiene que permitir agregar indicadores propios con facilidad.

## Lo que quiero que investigues

### 1. Qué tiene TradingView y qué cobra
- Lista completa de las funciones del gráfico de TradingView: tipos de gráfico, temporalidades,
  herramientas de dibujo, indicadores, alertas, multi-gráfico, plantillas, replay, etc.
- Qué es gratis y qué es de pago HOY (planes y límites actuales). Por ejemplo: número de
  indicadores por gráfico, gráficos por pestaña, alertas, temporalidades de segundos, bar replay,
  volume profile y lo que hayan limitado últimamente.
- Ordena todo por importancia para un trader de cripto de futuros/perpetuos: qué es imprescindible,
  qué es "muy deseable" y qué es secundario.

### 2. Librerías y proyectos para construirlo (GitHub y otros)
Compara a fondo TODAS las opciones serias, por ejemplo:
- TradingView **Lightweight Charts** (versión actual, plugins, primitivas de dibujo).
- TradingView **Advanced Charts / Charting Library**: ¿se puede usar gratis en un sitio como el mío?
  Requisitos de licencia, cómo se solicita, restricciones y qué pasa si el sitio tiene funciones
  de pago o de afiliado.
- **KLineChart**, **ECharts**, **Highcharts Stock**, **SciChart**, **AnyChart**, **ChartIQ**,
  **react-financial-charts**, **TechanJS**, **NightVision**/**trading-vue-js**, **chart.js
  financial** y cualquier otro que encuentres.
- Proyectos de código abierto que ya hayan replicado TradingView (clones, "tradingview
  alternative", terminales de trading open source) y que se puedan reusar o estudiar.

Para cada opción:
- licencia (¿puedo usarla en un sitio con funciones de pago/afiliado?)
- costo
- tamaño
- rendimiento con muchas velas
- si funciona bien en celular
- herramientas de dibujo incluidas
- indicadores incluidos
- facilidad para crear indicadores propios
- multi-gráfico
- actividad del proyecto (último commit, estrellas, mantenimiento)
- si funciona con JavaScript puro, sin React

Termina con una recomendación clara y su porqué.

### 3. Datos: varias monedas, varios exchanges, spot y perpetuos
Quiero que el usuario busque una moneda (por ejemplo, SOL) y elija de qué exchange y de qué
mercado la ve, como en TradingView: "SOLUSDT Binance spot", "SOLUSDT.P Bitunix perpetuo",
"SOL-USDT OKX", etc.
- APIs públicas y gratuitas de velas (klines) e historial, y websockets de tiempo real, de:
  Bitunix (prioridad, soy partner), Binance (spot y futuros), Bybit, OKX, Bitget, Coinbase,
  Kraken, KuCoin, Gate, MEXC, HTX, Hyperliquid y otros relevantes.
- Para cada uno:
  - endpoints exactos
  - límites de uso (rate limits)
  - cuánto historial dan
  - temporalidades disponibles
  - si permiten llamar DIRECTO desde el navegador (CORS) o necesitan intermediario
  - bloqueos por país (por ejemplo, Binance o Bybit desde EE. UU.)
- Librerías que unifican exchanges (por ejemplo **CCXT / ccxt.pro** en navegador) y si sirven aquí.
- Agregadores de datos (CoinGecko, CryptoCompare, Kaiko, CoinAPI, etc.): gratis vs. pago.
- Datos extra que TradingView cobra o que los traders de futuros quieren: open interest, funding
  rate, liquidaciones, long/short ratio, order book / profundidad, volumen por precio. ¿De dónde
  salen gratis?
- Acciones, índices y materias primas (oro, petróleo, S&P 500): ¿hay fuentes gratis y legales?
- Arquitectura recomendada para MI caso (estático + Cloudflare Workers + Supabase):
  - qué se pide desde el navegador
  - qué pasa por un Worker con caché
  - cómo no pasarse de los límites con muchos usuarios
  - cómo unificar los formatos de todos los exchanges

### 4. Funciones a implementar (especificación)
Para cada función importante de TradingView, explica cómo implementarla con la librería
recomendada y cuánto trabajo tiene. Incluye al menos:
- **Tipos de gráfico**: velas, Heikin Ashi, línea, área, barras, Renko.
- **Temporalidades**: incluidas las personalizadas y las de segundos si hay datos.
- **Herramientas de dibujo**: línea de tendencia, horizontal, rayo, canal, Fibonacci (retroceso y
  extensión), rectángulo, posición larga/corta (riesgo/beneficio), texto, medir. Que se guarden por
  usuario y por moneda.
- **Indicadores**: los más usados (EMA/SMA, RSI, MACD, Bollinger, estocástico, VWAP, ATR,
  SuperTrend, Ichimoku, volume profile, etc.). Cuántos a la vez, configurables.
- **Indicadores propios**: cómo dejar listo un "motor" para cargar mis indicadores después, como
  un mini Pine Script. ¿Existen intérpretes de Pine Script en JavaScript? ¿PineTS u otros?
- **Multi-gráfico**: 2, 4 o más gráficos sincronizados (cursor, temporalidad, moneda).
- **Comparar** varias monedas en un mismo gráfico.
- **Alertas** de precio y de indicador. Cómo dispararlas sin servidor siempre encendido:
  ¿Cloudflare Workers con Cron? ¿Telegram? ¿Notificaciones push?
- **Bar replay** (reproducir el pasado vela por vela).
- **Guardar diseños/plantillas** por usuario en Supabase, y sincronizarlos entre dispositivos.
- **Lista de seguimiento** (watchlist) con precios en vivo, a un lado del gráfico.
- **Captura/compartir** el gráfico como imagen.
- Que funcione muy bien en **celular** (gestos, tamaños, rendimiento).

### 5. Legal y riesgos
- Licencias: qué puedo y qué no puedo hacer con cada librería y con los datos de cada exchange
  (términos de uso de sus APIs, mostrar datos en un sitio con monetización, atribución obligatoria
  como el logo de TradingView en Lightweight Charts).
- Riesgos de depender de APIs gratuitas (cambios, bloqueos, límites) y cómo mitigarlos.

## Formato de la respuesta que quiero
1. **Resumen ejecutivo** en español sencillo (soy no técnico): qué recomiendas y por qué.
2. **Tabla comparativa** de librerías.
3. **Tabla de exchanges y APIs**: endpoints, límites, CORS, historial.
4. **Arquitectura recomendada** para mi stack, con un diagrama simple.
5. **Lista de funciones priorizada en fases**:
   - Fase 1 (lo mínimo para lanzar).
   - Fase 2.
   - Fase 3.
   Para cada función: dificultad (baja/media/alta) y cómo se haría.
6. **Repositorios de GitHub** útiles, con enlace, licencia, estrellas y para qué sirve cada uno.
7. **Riesgos legales y técnicos**, y cómo evitarlos.
8. **Fuentes**: enlace de todo lo que afirmes; marca claramente lo que no pudiste verificar.

Sé exhaustivo. Prefiero un informe larguísimo y bien verificado a uno corto.
