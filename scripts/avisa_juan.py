"""Le manda UN mensaje de Telegram a Juan, solo a el. Lo lanza Claude (avisa-juan.yml) para contarle que falla arreglo o que necesita que
decida. Ver docs/vigilante.md, "Arreglos automaticos". El texto se lee del evento y no se imprime: los registros de Actions son publicos."""
from __future__ import annotations

import json
import os
import sys

from vigila_robots import manda


def texto_del_evento(evento: dict) -> str:
    return str((evento.get("inputs") or {}).get("texto") or "").replace("\\n", "\n").strip()[:3900]


if __name__ == "__main__":
    with open(os.environ["GITHUB_EVENT_PATH"], encoding="utf8") as f:
        texto = texto_del_evento(json.load(f))
    if not texto:
        sys.exit("no hay nada que mandar")
    if not manda(texto):
        sys.exit("Telegram no recibio el mensaje")
    print(f"enviado ({len(texto)} letras)")
