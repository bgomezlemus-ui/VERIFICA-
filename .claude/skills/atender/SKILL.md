---
name: atender
description: Atención de observaciones de dictamen. Clasifica cada observación, la enruta al agente competente, lleva el control de pendientes y produce la carta de respuesta.
argument-hint: "[ruta del dictamen] [--control]"
allowed-tools: Read,Write,Edit,Grep,Glob,Task
---

# Atender

Convierte un dictamen en trabajo enrutado y verificable.

**Entrada:** `$ARGUMENTS` — ruta del dictamen o `--control` para ver pendientes.

---

## 1. Clasificación

Lea el dictamen y clasifique cada observación conforme a
`.claude/rules/atencion-observaciones.md`:

| Clase | Se enruta a |
|-------|-------------|
| NUEVA INVESTIGACIÓN | bibliógrafo o jurisprudente |
| REDISEÑO | metodólogo |
| PRECISIÓN CONCEPTUAL | dogmático |
| ACLARACIÓN | redactor |
| DISCREPANCIA | decisión de la persona usuaria |
| MENOR | normalizador |

Presente la clasificación completa y pida confirmación antes de despachar. Una
clasificación equivocada envía la observación al agente que no puede resolverla.

## 2. Control de pendientes

Mantenga `reportes/dictamenes/control-observaciones.md`:

```markdown
| # | Observación | Clase | Acción | Enrutada a | Estado | Puntaje del crítico |
|---|-------------|-------|--------|-----------|--------|---------------------|
| O-1 | [resumen] | SUBSANABLE | OBLIGATORIA | redactor | atendida | 86 |
```

**Una observación no se da por atendida porque se haya redactado algo.** Se da
por atendida cuando el crítico correspondiente vuelve a calificar ≥ 80.

## 3. Discrepancias

Las observaciones clasificadas como DISCREPANCIA se presentan a la persona
usuaria con tres elementos: qué observó el sinodal, qué sostiene el trabajo y
qué consecuencia tendría ceder. **Claude nunca redacta por cuenta propia una
réplica a un sinodal.** Una vez decidido, se redacta la respuesta con el tono
del proyecto.

## 4. Carta de respuesta

Producto final en `reportes/dictamenes/carta-respuesta.md`. Cada observación se
asocia con la corrección concreta y con la ubicación donde consta:

```markdown
### O-1 — [Observación del sinodal]
**Atención:** [qué se modificó]
**Ubicación:** [capítulo, apartado y página]
```

## Comprobación final

- [ ] Toda observación clasificada y enrutada
- [ ] Todas las OBLIGATORIAS atendidas con puntaje ≥ 80 de su crítico
- [ ] Las DISCREPANCIAS resueltas por decisión de la persona usuaria
- [ ] Carta de respuesta con ubicación verificable de cada corrección
- [ ] Control de pendientes actualizado
