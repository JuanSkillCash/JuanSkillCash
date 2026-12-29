#!/bin/sh
# Despliega skillcash-noticias con la API de Cloudflare (sin wrangler). Uso: ACC=<account id> sh deploy.sh
set -e
cd "$(dirname "$0")"
API="https://api.cloudflare.com/client/v4/accounts/$ACC/workers/scripts/${NOMBRE:-skillcash-noticias}"
AUTH="Authorization: Bearer ${CF_TOKEN:-x}"
META=$(mktemp); trap 'rm -f "$META"' EXIT
cat > "$META" <<JSON
{"main_module":"worker.js","compatibility_date":"2026-11-09",
 "observability":{"enabled":true,"head_sampling_rate":1,"logs":{"enabled":true,"head_sampling_rate":1,"persist":true,"invocation_logs":true}},
 "bindings":[{"type":"ai","name":"AI"}]}
JSON
M="type=application/javascript+module"
curl -s -X PUT "$API" -H "$AUTH" -F "metadata=@$META;type=application/json" -F "worker.js=@worker.js;$M" -F "moneda.js=@moneda.js;$M" -F "monedas.js=@monedas.js;$M" | grep -o '"success": *[a-z]*\|"message": *"[^"]*"' | head -3
