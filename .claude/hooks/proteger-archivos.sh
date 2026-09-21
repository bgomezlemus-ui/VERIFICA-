#!/bin/bash
# Bloquea ediciones accidentales sobre archivos que solo deben cambiar
# deliberadamente. Ajuste PATRONES_PROTEGIDOS según el proyecto.
ENTRADA=$(cat)

# Sin jq el hook no puede leer la llamada: deja pasar en lugar de bloquear todo
if ! command -v jq >/dev/null 2>&1; then
  exit 0
fi

HERRAMIENTA=$(echo "$ENTRADA" | jq -r '.tool_name')
ARCHIVO=""

if [ "$HERRAMIENTA" = "Edit" ] || [ "$HERRAMIENTA" = "Write" ]; then
  ARCHIVO=$(echo "$ENTRADA" | jq -r '.tool_input.file_path // empty')
fi

# Sin ruta de archivo no es una operación de archivo: se permite
if [ -z "$ARCHIVO" ]; then
  exit 0
fi

# ============================================================
# Archivos protegidos: reportes de crítico, dictámenes y
# verificaciones no se editan. Se regeneran o se archivan.
# ============================================================
PATRONES_PROTEGIDOS=(
  "settings.json"
  "verificacion.md"
  "decision-direccion.md"
  "sinodal-*.md"
  "carta-respuesta.md"
)

BASE=$(basename "$ARCHIVO")
for PATRON in "${PATRONES_PROTEGIDOS[@]}"; do
  # shellcheck disable=SC2053
  if [[ "$BASE" == $PATRON ]]; then
    echo "Archivo protegido: $BASE. Los dictámenes y verificaciones no se editan; se regeneran. Quite la protección en .claude/hooks/proteger-archivos.sh si el cambio es deliberado." >&2
    exit 2
  fi
done

exit 0
