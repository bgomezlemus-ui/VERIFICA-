---
name: revisar
description: Revisión de calidad. Enruta al crítico que corresponde según el objetivo: capítulo, estilo, fuentes, citas, protocolo, marco o todo. No modifica archivos.
argument-hint: "[objetivo: capitulo | estilo | fuentes | citas | protocolo | marco | todo] [ruta]"
allowed-tools: Read,Grep,Glob,Task
---

# Revisar

Somete un artefacto a su crítico. **Esta habilidad nunca edita archivos:**
produce reportes con puntaje y hallazgos.

**Entrada:** `$ARGUMENTS` — objetivo y, en su caso, ruta.

---

## Enrutamiento

| Objetivo | Crítico despachado | Reporte |
|----------|-------------------|---------|
| `capitulo [ruta]` | redactor-critico, seis categorías | `reportes/revisiones/` |
| `estilo [ruta]` | redactor-critico, modo abreviado | `reportes/revisiones/` |
| `fuentes` | bibliografo-critico | `reportes/revisiones/` |
| `citas` | jurisprudente-critico y verificador | `reportes/revisiones/` |
| `protocolo` | metodologo-critico | `reportes/revisiones/` |
| `marco` | dogmatico-critico | `reportes/revisiones/` |
| `todo` | todos los críticos aplicables, en paralelo | `reportes/revisiones/` |

Sin argumento: pregunte qué se revisa. No suponga.

## Gravedad

El nivel se toma de la fase en curso, conforme a `.claude/rules/calidad.md`, y se
comunica al crítico en su despacho. Un mismo hallazgo se penaliza distinto en
exploración que en dictamen.

## Lectura en frío

Los críticos se despachan sin contexto de la ronda, sin los reportes anteriores
y sin el proceso del trabajador. Quien invoca esta habilidad no debe adelantar
al crítico lo que se corrigió ni lo que el trabajador intentó.

## Reglas

- **El crítico no corrige.** Si un reporte contiene texto corregido, se descarta
  y se vuelve a despachar
- **Todo hallazgo cita archivo, línea y frase exacta**
- **Toda deducción cita su invariante** cuando lo tenga
- **El puntaje se registra en el diario de investigación**, siempre

## Después de la revisión

Presente el puntaje con el desglose por categoría, no solo la cifra. Si el
puntaje es inferior a 80, indique qué agente debe intervenir y ofrezca
despacharlo. No corrija usted mismo los hallazgos en la misma invocación: la
corrección corresponde al trabajador y su nueva versión vuelve a revisión.
