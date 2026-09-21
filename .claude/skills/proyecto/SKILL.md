---
name: proyecto
description: Flujo completo orquestado de la tesis, de la exploración a la entrega. Despacha a todos los agentes en su orden, con sus críticos y sus compuertas de calidad.
argument-hint: "[tema o ruta del protocolo] [--desde fase]"
allowed-tools: Read,Write,Edit,Grep,Glob,Task,Bash,Skill
---

# Proyecto

Ejecuta el flujo completo mediante el **Orquestador**. Es la habilidad de mayor
alcance: conviene usarla para avanzar de fase, no para tareas puntuales.

**Entrada:** `$ARGUMENTS` — tema, ruta del protocolo o fase de reanudación.

---

## Antes de empezar

1. Lea `CLAUDE.md` y compruebe que los `[MARCADORES]` estén completos. Si el
   título, el programa o el sistema de citas siguen sin definirse, pregunte
   antes de avanzar
2. Lea `reportes/estado-proyecto.json`. Si existe, el flujo se reanuda donde
   quedó; no se reinicia
3. Presente el plan de fases y pida aprobación. Guárdelo en `reportes/planes/`

## Recorrido

```
Exploración   → bibliografo ‖ jurisprudente → críticos         → compuerta 80
Diseño        → metodologo → dogmatico      → críticos         → compuerta 80
Elaboración   → redactor (por capítulo)     → redactor-critico → compuerta 80
Dictamen      → director → sinodales        → síntesis         → compuerta 95
Entrega       → normalizador → verificador  → APROBADO
```

## Reglas de ejecución

- **Pausa entre fases.** Al cerrar cada fase se informa el agregado y se pide
  continuación. El flujo no corre de principio a fin sin intervención humana
- **La compuerta no se negocia.** Un componente por debajo de 80 detiene el
  avance, aunque el agregado alcance
- **Los capítulos se redactan de uno en uno**, cada uno con su revisión. No se
  redacta el manuscrito completo antes de la primera crítica
- **El escalamiento se informa de inmediato**, con la pregunta concreta que lo
  motivó

## Modos

| Modo | Efecto |
|------|--------|
| `/proyecto [tema]` | Flujo completo desde la exploración |
| `/proyecto --desde diseno` | Reanuda en la fase indicada |
| `/proyecto --estado` | Informa fase, agregado y pendientes, sin despachar |

## Comprobación final

- [ ] Estado del proyecto actualizado
- [ ] Diario de investigación con una entrada por agente despachado
- [ ] Traza generada en `reportes/trazas/`
- [ ] BITACORA.md con el resumen de la sesión
