#!/bin/sh
# Compila La Guarida 3D en un solo archivo (assets/js/guarida3d.js). Uso: sh scripts/guarida3d/construir.sh && python3 scripts/build_pages.py
# Necesita three@0.188 y esbuild: npm i --prefix <carpeta> three@0.188 esbuild  y luego  MODULOS=<carpeta>/node_modules sh scripts/guarida3d/construir.sh
set -e
AQUI=$(cd "$(dirname "$0")" && pwd); M=${MODULOS:?falta MODULOS=ruta/a/node_modules}
NODE_PATH="$M" "$M/.bin/esbuild" "$AQUI/principal.js" --bundle --minify --format=iife --target=es2021 --loader:.css=text --legal-comments=none \
  --banner:js='/* GENERADO: no editar. Fuente en scripts/guarida3d/ (construir.sh). Incluye three.js (MIT). */' --outfile="$AQUI/../../assets/js/guarida3d.js"
