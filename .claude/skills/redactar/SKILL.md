---
name: redactar
description: Redacción de capítulos y apartados con las reglas de estilo del proyecto. Modos por apartado más los modos limpieza y estilo. Despacha al redactor y a su crítico.
argument-hint: "[capítulo o modo: introduccion | marco | analisis | conclusiones | resumen | limpieza | estilo] [ruta]"
allowed-tools: Read,Write,Edit,Grep,Glob,Task,Skill
---

# Redactar

Escribe el manuscrito mediante el **Redactor**.

**Entrada:** `$ARGUMENTS` — apartado o modo, y en su caso la ruta.

---

## 1. Reunión de contexto

Antes de escribir una sola línea:

1. Lea `reportes/protocolo.md`: qué objetivo atiende este apartado
2. Lea `reportes/marco-teorico.md` y `fuentes/glosario-conceptual.md`
3. Lea las fichas que sostienen el apartado, en `fuentes/fichas/` y
   `fuentes/jurisprudencia/`
4. Lea `.claude/references/estilo-personal.md`
5. Lea los capítulos ya redactados, para no repetir y para enlazar

**Si las fichas del apartado no existen: deténgase.** Informe qué falta y
remita a `/explorar`. Redactar primero y buscar la fuente después produce
afirmaciones insostenibles y conduce al plagio involuntario.

## 2. Orden de redacción

Marco teórico → capítulos de análisis → conclusiones → introducción. La
introducción se redacta al final.

## 3. Modos

| Modo | Qué hace |
|------|----------|
| `/redactar marco` | Redacta el capítulo de marco teórico desde el glosario |
| `/redactar analisis [n]` | Redacta el capítulo de análisis indicado |
| `/redactar conclusiones` | Redacta las conclusiones contra la hipótesis |
| `/redactar introduccion` | Redacta la introducción, al final del proceso |
| `/redactar resumen` | Redacta el resumen y las palabras clave |
| `/redactar limpieza [ruta]` | Pasada de estilo con `humanizer` y `/tesis` |
| `/redactar estilo [rutas]` | Calibra la voz desde textos propios ya aprobados |

## 4. Reglas de redacción

- **Cada párrafo declara su movimiento** antes de escribirse, conforme a la
  tabla de `estilo-personal.md`
- **Analizar, no describir.** Exponer sin extraer consecuencia es relleno
- **Toda afirmación remite a su ficha.** Lo que carezca de respaldo se marca
  `[SIN FUENTE]` y se informa; no se redondea con una cita aproximada
- **Fidelidad sobre estilo.** Ninguna regla de forma autoriza a alterar el fondo
- **El capítulo abre con encuadre y cierra con recapitulación**
- **La conclusión responde la hipótesis.** Una conclusión que cambia de tema es
  el defecto que más observan los sinodales

## 5. Pasada de limpieza

Tras el borrado, invoque `humanizer` para eliminar marcas de redacción
automática y `/tesis` cuando el apartado requiera reescritura íntegra conforme a
las reglas del curso. El resultado se relee contra las fichas: la reescritura no
debe haber alterado ninguna atribución.

## 6. Comprobación previa a la entrega del borrador

- [ ] Todo párrafo tiene movimiento identificable y oración temática
- [ ] Toda afirmación doctrinal lleva cita con página
- [ ] Toda cita normativa indica artículo, fracción e inciso
- [ ] Todo criterio está identificado y vigente
- [ ] Sin marcas `[SIN FUENTE]` pendientes de resolver
- [ ] Terminología conforme al glosario
- [ ] Mapa afirmación-fuente actualizado
- [ ] Sin primera persona del singular
- [ ] Sin repeticiones de contenido ya expuesto
- [ ] redactor-critico despachado
