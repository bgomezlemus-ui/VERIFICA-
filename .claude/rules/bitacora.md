# Registro

## BITACORA.md

Se añade al final de cada sesión o antes de una compresión de contexto.
**Reglas:** solo se añade, nunca se reescribe. Viñetas. Incluir rutas de archivo
y claves de confirmación cuando existan. Si el archivo no existe, se crea con el
encabezado `# Bitácora — VERIFICA`.

**Formato de entrada:**

```markdown
## AAAA-MM-DD HH:MM — [Título breve]

**Operaciones:**
- [Archivos creados, modificados o eliminados]

**Decisiones:**
- [Decisión adoptada] — [razón]

**Resultados:**
- [Hallazgos y productos]

**Confirmaciones:**
- `[clave]` [mensaje]

**Estado:**
- Concluido: [qué quedó terminado]
- Pendiente: [qué falta]
```

## Diario de investigación

Se añade a `reportes/diario-investigacion.md` cada vez que un agente concluye
trabajo: redactar un apartado, levantar una ficha, emitir una revisión, adoptar
una decisión de dirección o transitar de fase.
**Reglas:** solo se añade. Una entrada por invocación.

```markdown
### AAAA-MM-DD HH:MM — [Agente]
**Fase:** [Exploración/Diseño/Elaboración/Dictamen/Defensa/Entrega]
**Objetivo:** [archivo o tema]
**Puntaje:** [XX/100, APROBADO/REPROBADO o N/A]
**Veredicto:** [una línea con el hallazgo o la decisión]
**Reporte:** [ruta del reporte completo]
```

**Por qué existe:** los agentes lo leen para conocer el estado del trabajo. El
director consulta qué puntaje dio el crítico metodológico; el Orquestador,
qué fases pasaron; el redactor, qué observó el bibliógrafo.

## Estado del proyecto

El estado estructurado vive en `reportes/estado-proyecto.json`.

**Plantilla:** `plantillas/estado-proyecto.json`
**Disparadores:** se crea cuando concluye el primer agente; se actualiza tras
cada conclusión, puntaje o cambio de fase; se lee como primera acción al
recuperar una sesión.

**Relación con el diario:** el diario es contexto narrativo para personas —qué
pasó y por qué—. El estado es contexto estructurado para el Orquestador —dónde
estamos y qué sigue—. Son complementarios.
