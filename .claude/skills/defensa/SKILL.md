---
name: defensa
description: Preparación del examen de grado. Modos: guion, laminas, preguntas, ensayo. Despacha al expositor y a su crítico.
argument-hint: "[modo: guion | laminas | preguntas | ensayo] [minutos]"
allowed-tools: Read,Write,Edit,Grep,Glob,Task
---

# Defensa

Prepara la exposición del examen de grado mediante el **Expositor**.

**Entrada:** `$ARGUMENTS` — modo y duración concedida.

---

## Prerrequisito

Puntaje de redactor-critico ≥ 80 sobre los capítulos que se exponen. Una defensa
construida sobre texto no aprobado se rehace cuando el texto cambie.

## Modos

### `/defensa guion [minutos]`
Construye el guion con la distribución de tiempo: planteamiento 15%, estado de
la cuestión 15%, postura 20%, demostración 35%, conclusión 15%. Ajuste al tiempo
que conceda el programa.

### `/defensa laminas`
Una idea por lámina. Sin párrafos para leer en voz alta. Toda cifra y toda cita
de las láminas debe constar en el manuscrito.

### `/defensa preguntas`
Produce las preguntas que formularía cada disposición de
`.claude/references/perfiles-sinodales.md`, con la respuesta y la remisión al
capítulo y página donde consta. Las observaciones no atendidas del dictamen son
preguntas seguras.

### `/defensa ensayo`
Simula el examen: el expositor presenta y las disposiciones interrogan. Se
registra qué pregunta quedó sin respuesta satisfactoria y se remite al capítulo
que debe reforzarse.

## Reglas

- **La conclusión se anuncia al inicio.** El sinodado no espera el desenlace
- **Terminología idéntica a la del glosario.** Explicar un término de otro modo
  en la defensa revela imprecisión conceptual
- **Nada que no esté en la tesis.** Un argumento nuevo en la defensa es un
  argumento sin respaldo documental

## Puntaje

El puntaje de expositor-critico es informativo: se reporta y no bloquea la
entrega.
