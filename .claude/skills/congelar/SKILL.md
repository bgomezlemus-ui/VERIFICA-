---
name: congelar
description: Bloquea directorios contra ediciones accidentales durante la sesión. Úsese al trabajar sobre un capítulo cuando el resto del manuscrito ya está aprobado.
argument-hint: "[rutas permitidas] | --off | --estado"
allowed-tools: Read,Write,Bash
---

# Congelar

Restringe la escritura a los directorios que se declaren. Todo lo demás queda
bloqueado mientras dure la sesión.

**Entrada:** `$ARGUMENTS` — rutas permitidas, o `--off`, o `--estado`.

---

## Cómo funciona

La habilidad escribe `.claude/state/guardias-sesion.json` con los directorios
permitidos. El hook `guardia-sesion.py`, registrado en `PreToolUse`, bloquea
toda escritura fuera de esa lista.

```json
{
  "congelar": {
    "activo": true,
    "permitidos": ["tesis/capitulos/capitulo-03.md", "reportes/"]
  }
}
```

## Uso

| Orden | Efecto |
|-------|--------|
| `/congelar tesis/capitulos/capitulo-03.md` | Solo ese archivo y los reportes quedan escribibles |
| `/congelar --off` | Levanta el bloqueo |
| `/congelar --estado` | Informa qué está permitido |

## Cuándo conviene

- Al atender una observación puntual sobre un capítulo ya aprobado
- Al trabajar sobre el aparato de fuentes sin tocar el manuscrito
- Antes de una entrega, para impedir modificaciones al texto compulsado

## Advertencia

El bloqueo dura la sesión y vive en `.claude/state/`, que no se versiona. No
sustituye al control de versiones: la protección real es la rama y la
confirmación de cambios.
