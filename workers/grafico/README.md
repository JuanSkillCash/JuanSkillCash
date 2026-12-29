# skillcash-grafico

Lo que Gráfico Pro guarda en la cuenta, los avisos por Telegram con la página cerrada y los gráficos compartidos con un enlace.
Dirección: `https://skillcash-grafico.juanchodigital86.workers.dev`

| Archivo | Qué hace |
|---|---|
| `worker.js` | La puerta: comprueba la sesión con Supabase y reparte. `Cuenta` (uno por persona) = sus dibujos. `Enlaces` = gráficos compartidos. |
| `reloj.js` | `Reloj` (uno solo): las alertas de todos. Revisa los precios cada 15 segundos y, cada minuto, la vela de 1 minuto que cerró (así no se escapa una mecha). |
| `reglas.js` | Cuándo se cumple una alerta. Mismas condiciones de `assets/js/grafico-pro/panel.js`: si cambian allá, cambian aquí. |
| `precios.js` | De qué exchange sale cada precio. |
| `aviso.js` | Token del bot cifrado, comprobación de GitHub (OIDC) y envío. |

Las alertas con indicadores usan los MISMOS archivos de la página (`assets/js/grafico-pro/indicadores*.js`), que `deploy.sh` sube junto con el
servidor. **Si cambia el cálculo de un indicador, volver a subir el servidor.**

## Pedidos
- `GET /ping`: lo mira el vigilante. `ok:false` si la última ronda es vieja, si falta el bot o si un exchange lleva 5 minutos sin dar precios.
- `POST /sync {dib:{casilla:rev}, al:rev, desde}`: lo que cambió en la cuenta y lo que avisó mientras la página estaba cerrada.
- `POST /dibujos {k, rev, lista}` y `POST /alertas {rev, lista}`: guardan. Si otro aparato guardó antes contestan 409 con lo guardado y la página junta los dos.
- `POST /telegram`: lee el permiso (`aviso_alertas`) y el chat, los dos con la sesión de la persona. `POST /prueba`: un mensaje de prueba.
- `POST /disparo`: la página (abierta) vio la alerta primero; Telegram sale de una y no se repite.
- Los espacios de trabajo usan la misma puerta de los dibujos, en la casilla `:ESPACIOS:mios` (una lista con id por espacio; se juntan igual).
- `POST /compartir {datos}` (con sesión, 40 al día) y `GET /compartido?id=`. Un enlace que nadie abre en un año se borra.
- `POST /borrar`: borra todo lo de esa persona (lo llama "Eliminar mi cuenta").

## Reglas
- **Solo escribe a quien dijo que sí** (`user_metadata.aviso_alertas`) y tiene Telegram conectado. Si bloquea el bot, se apaga solo.
- Topes: 200 alertas, 50 con Telegram, 10 de ellas con indicadores; 80 avisos al día; "cada vez" = máximo uno cada 5 minutos por alerta.
  Si la persona no entra en 90 días, se dejan de vigilar.
- Binance Futuros, Bitget, OKX y otros no le contestan (o le cortan) a Cloudflare: se usa el mismo par en Bybit Futuros o Binance y **el
  mensaje lo dice**. Si el precio de ese otro exchange no se parece al que veía la persona, no se vigila (sería otra moneda con la misma sigla).
- Lo que no tiene precio aquí (dominancias, datos económicos, fórmulas) solo avisa con la página abierta, y la página lo dice.

## Subirlo
```bash
ACC=<cuenta> sh workers/grafico/deploy.sh
```
El token del bot se entrega UNA vez con el workflow `configurar-avisos-telegram.yml` (destino `grafico`).
Pruebas: `MF=<carpeta con miniflare 4> node scripts/test_grafico_servidor.mjs` (55).
