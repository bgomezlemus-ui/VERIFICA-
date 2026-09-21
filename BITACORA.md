# Bitácora — VERIFICA

Registro de sesiones. Solo se añade; nunca se reescribe ni se resume. El formato
de cada entrada consta en `.claude/rules/bitacora.md`.

---

## 2026-09-21 — Instalación del andamiaje de investigación

**Operaciones:**
- Se creó `CLAUDE.md` con la configuración del proyecto y los marcadores pendientes de completar
- Se reescribió `README.md` con la descripción del proyecto, el arranque y el catálogo de habilidades
- Se creó `.claude/rules/` con diez reglas: agentes, permisos, calidad, invariantes, ciclo de vida, bitácora, flujo, formato UMSNH, atención de observaciones y meta-gobernanza
- Se creó `.claude/references/` con cinco archivos de calibración: perfil de dominio, sistema de citas, fuentes jurídicas, estilo y perfiles de sinodal
- Se crearon dieciocho agentes en `.claude/agents/` y trece habilidades en `.claude/skills/`
- Se crearon dos hooks en `.claude/hooks/` y `.claude/settings.json`
- Se creó el árbol de trabajo: `tesis/`, `fuentes/`, `reportes/` y `plantillas/`
- Se trasladó el acervo del README a `fuentes/acervo-digital.md`, con catorce registros catalogados

**Decisiones:**
- Se adoptó la arquitectura de clo-author —pares trabajador-crítico, compuertas de calidad y dictamen simulado— y se sustituyó el dominio de economía empírica por el de investigación jurídica
- El manuscrito vive en Markdown y el `.docx` es producto derivado — los criterios editoriales de la UMSNH se aplican al final mediante `/criterios`, no durante la redacción
- El andamiaje invoca las habilidades ya existentes del entorno —`/tesis`, `/posgrado`, `/criterios`, `humanizer`, `docx`— en lugar de duplicar sus reglas
- Ningún agente puede inferir un formato de cita ni un valor de formato editorial que no conste en las referencias: debe preguntar

**Resultados:**
- Cincuenta y nueve archivos Markdown, veintidós invariantes de contenido, dieciocho agentes y trece habilidades
- Los dos hooks se probaron con cinco casos: bloqueo de orden destructiva, paso de orden inocua, bloqueo y paso de escritura bajo congelamiento, y bloqueo de archivo protegido
- Verificación de coherencia sin incidencias: frontmatter válido, nombres concordantes y ningún invariante citado sin definir

**Estado:**
- Concluido: andamiaje instalado y verificado
- Pendiente: completar los `[MARCADORES]` de `CLAUDE.md` — título, programa, dirección de tesis y fecha objetivo
- Pendiente: elegir el sistema de citas en `.claude/references/sistema-de-citas.md` y validar cada supuesto contra el manual correspondiente
- Pendiente: completar la delimitación en `.claude/references/perfil-dominio.md` — pregunta de investigación, hipótesis, periodo y órgano
- Pendiente: ejecutar `/explorar entrevista` para levantar la especificación de la investigación
