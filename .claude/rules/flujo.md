# Flujo de trabajo

---

## 1. El recorrido completo

```
Exploración → Diseño → Elaboración → Dictamen → Entrega
   │             │          │            │          │
bibliógrafo   metodólogo  redactor    director   verificador
jurisprudente dogmático   normalizador sinodales
```

Cada fase produce artefactos que la siguiente exige. Ninguna fase avanza sin el
puntaje del crítico correspondiente.

---

## 2. Exploración

**Propósito:** establecer qué se ha dicho y qué se ha resuelto sobre el
problema, antes de comprometer una postura.

El bibliógrafo levanta la bibliografía comentada y el mapa doctrinal, esto es,
qué corrientes existen, quién sostiene qué y dónde están los desacuerdos. El
jurisprudente reconstruye la línea jurisprudencial: qué ha resuelto la autoridad
jurisdiccional electoral, con qué argumentos y con qué evolución.

**Salida:** `reportes/literatura/` y `fuentes/jurisprudencia/`
**Compuerta:** ambos críticos ≥ 80 para pasar a Diseño

Regla de oro de esta fase: un vacío de investigación no se declara por no haber
encontrado literatura; se declara tras acreditar dónde se buscó.

---

## 3. Diseño

**Propósito:** fijar el problema, la hipótesis y el método, y construir el
aparato conceptual con el que se trabajará.

El metodólogo produce el protocolo. El dogmático construye el marco teórico y el
glosario conceptual, donde cada categoría queda definida y adscrita a un autor o
a una corriente.

**Salida:** `reportes/protocolo.md`, `reportes/marco-teorico.md`,
`fuentes/glosario-conceptual.md`
**Compuerta:** metodologo-critico ≥ 80 para iniciar la redacción

La hipótesis debe ser falsable con las fuentes disponibles. Una hipótesis que
ninguna fuente podría desmentir se devuelve.

---

## 4. Elaboración

**Propósito:** redactar el manuscrito y mantener en orden su aparato de fuentes.

El redactor escribe capítulo por capítulo, con las reglas de estilo del proyecto
y el mapa afirmación-fuente al día. El normalizador mantiene la bibliografía, el
formato de citas y la generación del documento.

**Salida:** `tesis/capitulos/*.md`, `fuentes/bibliografia.md`
**Compuerta:** redactor-critico ≥ 80 por capítulo

Orden recomendado de redacción: marco teórico, análisis, conclusiones,
introducción. La introducción se redacta al final, cuando ya se sabe qué
introduce.

---

## 5. Dictamen

**Propósito:** someter el trabajo a una revisión adversarial antes de que lo
haga el sinodado real.

El director hace la revisión de entrada. Si el trabajo la supera, dos sinodales
dictaminan por separado y el director sintetiza.

**Salida:** `reportes/dictamenes/`
**Compuerta:** dictamen favorable y agregado ≥ 95 para la entrega

---

## 6. Entrega

**Propósito:** comprobar que el documento está completo, verificado y con el
formato exigido.

El verificador coteja los invariantes de integridad y formato. El normalizador
genera el `.docx` mediante `/criterios`.

**Salida:** `tesis/entregas/`, `reportes/verificacion.md`
Fase terminal: no hay reingreso, solo una nueva entrega con versión distinta.

---

## 7. Modo de planeación

Para cualquier tarea no trivial se elabora un plan antes de escribir. El plan se
guarda en `reportes/planes/` con fecha y se somete a aprobación de la persona
usuaria. Tareas triviales, como corregir una cita o ajustar un encabezado, no
requieren plan.

---

## 8. Reingreso

Una observación de sinodal puede devolver el trabajo a cualquier fase anterior.
El reingreso no reinicia el flujo completo: solo se vuelve a despachar a los
agentes cuyos artefactos quedaron afectados, y sus críticos vuelven a calificar.

| Observación | Reingreso a |
|-------------|-------------|
| Falta una corriente doctrinal | Exploración (bibliógrafo) |
| El criterio citado fue superado | Exploración (jurisprudente) |
| La hipótesis no corresponde al método | Diseño (metodólogo) |
| La categoría se emplea con dos sentidos | Diseño (dogmático) |
| El apartado describe en lugar de analizar | Elaboración (redactor) |
| La cita no corresponde al formato | Elaboración (normalizador) |
