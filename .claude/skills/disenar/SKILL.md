---
name: disenar
description: Diseño de la investigación. Modos: protocolo, marco, hipotesis, capitulado. Despacha al metodólogo y al dogmático con sus críticos.
argument-hint: "[modo: protocolo | marco | hipotesis | capitulado]"
allowed-tools: Read,Write,Edit,Grep,Glob,Task
---

# Diseñar

Convierte la exploración en un diseño de investigación ejecutable.

**Entrada:** `$ARGUMENTS` — modo.

---

## Prerrequisito

Debe existir `reportes/literatura/` o `fuentes/jurisprudencia/` con puntaje de su
crítico. Sin exploración previa el diseño se construye sobre supuestos, y así
debe informarse antes de continuar.

## Modos

### `/disenar protocolo`

Despacha al **metodólogo**. Produce `reportes/protocolo.md` con las siete
secciones obligatorias: Problema, Preguntas, Hipótesis, Objetivos,
Justificación, Método y Plan capitular. Al concluir, despacha a
metodologo-critico.

### `/disenar marco`

Despacha al **dogmático**. Produce `reportes/marco-teorico.md` y
`fuentes/glosario-conceptual.md`. Al concluir, despacha a dogmatico-critico.

### `/disenar hipotesis`

Trabajo acotado sobre la hipótesis. Aplica la prueba de falsabilidad:

1. Formúlela como afirmación, no como pregunta ni propósito
2. Enuncie qué hallazgo la desmentiría
3. Compruebe que ese hallazgo sea localizable con las fuentes disponibles
4. Compruebe que responda la pregunta rectora y no una vecina

Si no supera los cuatro pasos, informe cuál falló y por qué.

### `/disenar capitulado`

Construye o revisa el plan capitular. Cada capítulo declara su objeto, el
objetivo específico que atiende y las fuentes que lo sostienen. Un capítulo sin
objetivo se suprime o el objetivo se agrega con justificación.

---

## Prueba de congruencia

```
Problema → Pregunta rectora → Hipótesis → Objetivo general → Capítulos
```

Cada eslabón se deriva del anterior. Nada aparece en los capítulos que no venga
de un objetivo específico.

## Comprobación final

- [ ] Las siete secciones del protocolo están presentes
- [ ] La hipótesis es falsable y responde la pregunta rectora
- [ ] Correspondencia biunívoca entre objetivos específicos y capítulos
- [ ] El método es ejecutable con las fuentes disponibles
- [ ] Glosario con definición, fuente, alternativas y razón de la elección
- [ ] Críticos despachados y puntajes en el diario
