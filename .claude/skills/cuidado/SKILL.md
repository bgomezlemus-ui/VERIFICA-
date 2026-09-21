---
name: cuidado
description: Bloquea órdenes destructivas de consola durante la sesión. Úsese cuando el repositorio contenga trabajo no confirmado.
argument-hint: "[--on] [--off] [--estado]"
allowed-tools: Read,Write,Bash
---

# Cuidado

Impide que una orden de consola destruya trabajo no confirmado.

**Entrada:** `$ARGUMENTS` — `--on`, `--off` o `--estado`.

---

## Cómo funciona

Escribe `.claude/state/guardias-sesion.json` con el guardia activo. El hook
`guardia-sesion.py` intercepta las llamadas a `Bash` y bloquea las órdenes que
coincidan con los patrones prohibidos.

```json
{ "cuidado": { "activo": true } }
```

## Órdenes bloqueadas

| Patrón | Razón |
|--------|-------|
| `rm -rf` | Borrado recursivo |
| `git reset --hard` | Descarta trabajo no confirmado |
| `git checkout .` | Descarta modificaciones locales |
| `git clean` | Elimina archivos no rastreados |
| `git push --force` | Reescribe historia remota |
| `> archivo` sobre rutas de `tesis/` | Sobrescritura de manuscrito |

## Uso

| Orden | Efecto |
|-------|--------|
| `/cuidado --on` | Activa el guardia |
| `/cuidado --off` | Lo desactiva |
| `/cuidado --estado` | Informa si está activo |

## Cuándo conviene

- Siempre que haya trabajo sin confirmar
- Antes de operaciones de reorganización de archivos
- Al trabajar con varias ramas

## Advertencia

El guardia reduce el riesgo; no lo elimina. La única protección efectiva del
trabajo es confirmarlo y enviarlo a la rama remota con frecuencia.
