---
name: bitacora
description: Cierre de sesión. Registra operaciones, decisiones y pendientes en BITACORA.md, actualiza el diario de investigación y el estado del proyecto, y deja preparada la continuación.
argument-hint: "[--breve] [--estado]"
allowed-tools: Read,Write,Edit,Grep,Glob,Bash
---

# Bitácora

Deja la sesión cerrada de modo que la siguiente empiece sin reconstruir nada.

**Entrada:** `$ARGUMENTS` — modo.

---

## Procedimiento

1. **Recorrer lo hecho.** Revise los archivos modificados en la sesión con
   `git status` y `git diff --stat`
2. **Añadir a `BITACORA.md`** una entrada con el formato de
   `.claude/rules/bitacora.md`: operaciones, decisiones con su razón,
   resultados, confirmaciones y estado
3. **Añadir al diario** `reportes/diario-investigacion.md` una entrada por cada
   agente que haya trabajado, con fase, objetivo, puntaje, veredicto y reporte
4. **Actualizar** `reportes/estado-proyecto.json`
5. **Registrar pendientes**, con el detalle suficiente para retomarlos sin
   releer la conversación

## Reglas

- **Solo se añade.** La bitácora no se reescribe ni se resume
- **Las decisiones se registran con su razón.** Una decisión sin razón obliga a
  volver a discutirla
- **Los pendientes se escriben como instrucciones**, no como recordatorios
  vagos. «Verificar vigencia de SUP-JDC-XXXX/AAAA en el portal del TEPJF» sirve;
  «revisar jurisprudencia» no
- **Las fuentes pendientes de consultar** se anotan siempre, con su razón

## Modos

| Modo | Efecto |
|------|--------|
| `/bitacora` | Cierre completo |
| `/bitacora --breve` | Solo la entrada de BITACORA.md |
| `/bitacora --estado` | Informa el estado sin escribir |

## Comprobación final

- [ ] BITACORA.md con la entrada de la sesión
- [ ] Diario con una entrada por agente despachado
- [ ] Estado del proyecto actualizado
- [ ] Pendientes redactados como instrucciones ejecutables
- [ ] Cambios confirmados en la rama de trabajo
