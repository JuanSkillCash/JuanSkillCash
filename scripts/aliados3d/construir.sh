#!/bin/sh
# Compila las escenas de Aliados en un solo archivo (assets/js/aliados3d.js). Uso: MODULOS=<carpeta>/node_modules sh scripts/aliados3d/construir.sh && python3 scripts/build_pages.py
# Necesita three@0.188 y esbuild: npm i --prefix <carpeta> three@0.188 esbuild
set -e
AQUI=$(cd "$(dirname "$0")" && pwd); M=${MODULOS:?falta MODULOS=ruta/a/node_modules}
NODE_PATH="$M" "$M/.bin/esbuild" "$AQUI/principal.js" --bundle --minify --format=iife --target=es2021 --legal-comments=none \
  --banner:js='/* GENERADO: no editar. Fuente en scripts/aliados3d/ (construir.sh). Incluye three.js (MIT). */' --outfile="$AQUI/../../assets/js/aliados3d.js"
