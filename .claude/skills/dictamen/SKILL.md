---
name: dictamen
description: Dictamen simulado ante sinodales. El director revisa de entrada, asigna disposiciones, despacha dos sinodales a ciegas y sintetiza la decisión. Modos riguroso y segunda vuelta.
argument-hint: "[--riguroso] [--r2] [ruta del manuscrito]"
allowed-tools: Read,Write,Grep,Glob,Task
---

# Dictamen

Reproduce el trámite de revisión previo al examen de grado mediante el
**Director** y dos **Sinodales**.

**Entrada:** `$ARGUMENTS` — modo y ruta.

---

## Prerrequisito

Puntaje de redactor-critico ≥ 80 sobre los capítulos que se someten. Un
manuscrito no revisado no se turna: se informa y se remite a `/revisar`.

## Procedimiento

### 1. Revisión de entrada
El director lee el manuscrito completo y decide entre devolver sin turno o
turnar a sinodales. La devolución se razona en un párrafo y señala el agente que
debe intervenir. No se devuelve por defectos de forma subsanables.

### 2. Asignación de disposiciones
El director asigna una disposición distinta a cada sinodal, conforme a la tabla
por objeto predominante de `.claude/references/perfiles-sinodales.md`.

### 3. Dictamen a ciegas
Se despacha a sinodal-dogmatico y a sinodal-metodologico por separado. Ninguno
recibe el dictamen del otro ni la ronda en curso.

### 4. Síntesis
El director clasifica cada observación en INSUBSANABLE, SUBSANABLE o DE CRITERIO
y le asigna acción OBLIGATORIA, RECOMENDADA u OPTATIVA. Las contradicciones
entre sinodales se exponen; no se promedian.

### 5. Decisión
Aprobado, Observaciones menores, Observaciones mayores o Devuelto.

## Modos

| Modo | Efecto |
|------|--------|
| `/dictamen` | Trámite completo |
| `/dictamen --riguroso` | Disposiciones adversariales, gravedad máxima, para preparación |
| `/dictamen --r2` | Segunda vuelta: cada sinodal recibe solo sus propias observaciones previas |

## Regla de la refutación

Toda observación mayor indica qué evidencia haría cambiar de opinión al sinodal.
Una observación que ninguna corrección podría satisfacer se marca como
descalificación y no cuenta para el puntaje.

## Límite

Máximo tres rondas. A la tercera, el asunto escala a la persona usuaria con la
pregunta concreta que lo motivó.

## Después del dictamen

Ejecute `/atender` para clasificar y enrutar las observaciones. El dictamen no
se atiende dentro de esta habilidad: aquí solo se emite.
