#!/bin/sh
# Sube el servidor skillcash-grafico. Uso: ACC=<cuenta de Cloudflare> [PRIMERA=1] sh workers/grafico/deploy.sh   (la clave la pone el entorno)
# PRIMERA=1: solo la primera vez (crea los tres almacenes y una CLAVE al azar para cifrar el token del bot). Despues, la CLAVE se conserva.
# Antes de subir: MF=<carpeta con miniflare> node scripts/test_grafico_servidor.mjs
set -e
cd "$(dirname "$0")/../.."
API="https://api.cloudflare.com/client/v4/accounts/$ACC/workers/scripts/skillcash-grafico"
DO='{"type":"durable_object_namespace","name":"CUENTA","class_name":"Cuenta"},{"type":"durable_object_namespace","name":"RELOJ","class_name":"Reloj"},{"type":"durable_object_namespace","name":"ENLACES","class_name":"Enlaces"}'
if [ -n "$PRIMERA" ]; then
  EXTRA='"bindings":['"$DO"',{"type":"secret_text","name":"CLAVE","text":"'"$(head -c 32 /dev/urandom | od -An -tx1 | tr -d ' \n')"'"}],"migrations":{"new_tag":"v1","new_sqlite_classes":["Cuenta","Reloj","Enlaces"]}'
else
  EXTRA='"bindings":['"$DO"'],"keep_bindings":["secret_text"]'
fi
META=$(mktemp); trap 'rm -f "$META"' EXIT; chmod 600 "$META"
printf '%s' '{"main_module":"worker.js","compatibility_date":"2026-08-01","compatibility_flags":["global_fetch_strictly_public"],"observability":{"enabled":true},'"$EXTRA"'}' > "$META"
M=';type=application/javascript+module'
set -- -F "metadata=@$META;type=application/json"
for f in worker reloj reglas precios aviso ventana; do set -- "$@" -F "$f.js=@workers/grafico/$f.js$M"; done
for f in indicadores indicadores-osc indicadores-mas; do set -- "$@" -F "$f.js=@assets/js/grafico-pro/$f.js$M"; done # los MISMOS de la pagina: si cambian, volver a subir
curl -sS -X PUT "$API" "$@" | python3 -c 'import sys,json; r=json.load(sys.stdin); print("subido" if r.get("success") else r.get("errors")); sys.exit(0 if r.get("success") else 1)'
[ -z "$PRIMERA" ] || curl -sS -X POST "$API/subdomain" -H 'Content-Type: application/json' -d '{"enabled":true}' | python3 -c 'import sys,json; r=json.load(sys.stdin); print("direccion:", r.get("success"))'
