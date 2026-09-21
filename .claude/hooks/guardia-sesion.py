#!/usr/bin/env python3
"""
Guardia de sesión — hook PreToolUse

Aplica los guardias declarados en .claude/state/guardias-sesion.json:
  - congelar: bloquea Edit/Write fuera de las rutas permitidas
  - cuidado:  bloquea órdenes destructivas de consola

Si no hay guardias activos o el archivo no existe, deja pasar de inmediato.
Código de salida 2 = llamada bloqueada; el mensaje va a stderr.
"""

import json
import os
import re
import sys
from pathlib import Path

PATRONES_DESTRUCTIVOS = [
    (r"\brm\s+(-[a-zA-Z]*\s+)*-[a-zA-Z]*[rf]", "borrado recursivo o forzado"),
    (r"\bgit\s+reset\s+--hard", "descarta trabajo no confirmado"),
    (r"\bgit\s+checkout\s+\.", "descarta modificaciones locales"),
    (r"\bgit\s+clean\b", "elimina archivos no rastreados"),
    (r"\bgit\s+push\s+.*--force(?!-with-lease)", "reescribe historia remota"),
    (r">\s*tesis/", "sobrescritura de manuscrito"),
    (r"\bshred\b", "borrado irreversible"),
    (r"\bmkfs\b", "formateo de sistema de archivos"),
]


def cargar_guardias() -> dict:
    proyecto = os.environ.get("CLAUDE_PROJECT_DIR", "")
    if not proyecto:
        return {}
    archivo = Path(proyecto) / ".claude" / "state" / "guardias-sesion.json"
    if not archivo.exists():
        return {}
    try:
        return json.loads(archivo.read_text(encoding="utf-8"))
    except (json.JSONDecodeError, OSError):
        return {}


def revisar_congelar(herramienta: str, entrada: dict, guardias: dict):
    congelar = guardias.get("congelar", {})
    if not congelar.get("activo", False):
        return True, ""
    if herramienta not in ("Edit", "Write", "NotebookEdit"):
        return True, ""

    ruta = entrada.get("file_path", "")
    if not ruta:
        return True, ""

    permitidos = congelar.get("permitidos", [])
    if not permitidos:
        return True, ""

    proyecto = os.environ.get("CLAUDE_PROJECT_DIR", "")
    try:
        relativa = str(Path(ruta).resolve().relative_to(Path(proyecto).resolve()))
    except (ValueError, OSError):
        relativa = ruta

    for permitido in permitidos:
        permitido = permitido.rstrip("/")
        if relativa == permitido or relativa.startswith(permitido + "/"):
            return True, ""

    return False, (
        f"Guardia congelar activo: '{relativa}' queda fuera de las rutas "
        f"permitidas ({', '.join(permitidos)}). Levante el bloqueo con "
        f"/congelar --off si la edición es deliberada."
    )


def revisar_cuidado(herramienta: str, entrada: dict, guardias: dict):
    cuidado = guardias.get("cuidado", {})
    if not cuidado.get("activo", False):
        return True, ""
    if herramienta != "Bash":
        return True, ""

    orden = entrada.get("command", "")
    if not orden:
        return True, ""

    for patron, razon in PATRONES_DESTRUCTIVOS:
        if re.search(patron, orden):
            return False, (
                f"Guardia cuidado activo: la orden coincide con un patrón "
                f"destructivo ({razon}). Desactive con /cuidado --off si la "
                f"operación es deliberada."
            )

    return True, ""


def main() -> int:
    try:
        datos = json.load(sys.stdin)
    except (json.JSONDecodeError, ValueError):
        return 0

    guardias = cargar_guardias()
    if not guardias:
        return 0

    herramienta = datos.get("tool_name", "")
    entrada = datos.get("tool_input", {}) or {}

    for revision in (revisar_congelar, revisar_cuidado):
        permitido, mensaje = revision(herramienta, entrada, guardias)
        if not permitido:
            print(mensaje, file=sys.stderr)
            return 2

    return 0


if __name__ == "__main__":
    sys.exit(main())
