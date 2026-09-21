---
name: explorar
description: Exploración de fuentes y levantamiento de la especificación. Modos: entrevista, doctrina, jurisprudencia, legislacion. Despacha al bibliógrafo y al jurisprudente con sus críticos.
argument-hint: "[modo: entrevista | doctrina | jurisprudencia | legislacion] [tema]"
allowed-tools: Read,Write,Edit,Grep,Glob,Task,WebSearch,WebFetch
---

# Explorar

Establece qué se ha dicho y qué se ha resuelto sobre el problema.

**Entrada:** `$ARGUMENTS` — modo y, en su caso, tema.

---

## Modos

### `/explorar entrevista`

Levanta la especificación mediante preguntas, una a la vez. No avance a la
siguiente sin respuesta.

1. ¿Qué problema jurídico concreto motiva el trabajo? No el tema: el problema
2. ¿Quién resulta afectado y de qué manera?
3. ¿Qué respuesta da hoy el derecho vigente?
4. ¿Por qué esa respuesta resulta insatisfactoria?
5. ¿Qué sostiene usted que debería ocurrir?
6. ¿Qué tendría que encontrar para concluir que está equivocado?
7. ¿Con qué fuentes cuenta y a cuáles tiene acceso real?
8. ¿Qué delimitación acepta: materia, periodo, órgano?

La respuesta a la sexta pregunta es la prueba de falsabilidad. Si no hay
respuesta, el trabajo todavía no tiene hipótesis y así debe informarse.

**Producto:** `reportes/especificacion.md`

### `/explorar doctrina [tema]`

Despacha al **bibliógrafo**: fichas, bibliografía comentada, mapa doctrinal y
declaración de vacíos. Al concluir, despacha a bibliografo-critico.

### `/explorar jurisprudencia [tema]`

Despacha al **jurisprudente**. Antes de cualquier búsqueda exige definir el
universo: criterio de selección, fuente del listado, periodo, órgano y unidad de
análisis. Al concluir, despacha a jurisprudente-critico.

### `/explorar legislacion [tema]`

Levanta el marco normativo en `fuentes/legislacion/marco-normativo.md`:
ordenamiento, preceptos, fecha de última reforma, régimen transitorio y fecha de
verificación.

---

## Reglas comunes

- **Sin acceso a la fuente no hay ficha.** Lo no consultado se registra como
  pendiente y se informa. Nunca se ficha por el título ni por el resumen
- **Las fuentes contrarias a la hipótesis se fichan igual.** Su omisión es la
  falla que primero detecta el sinodado
- **El vacío se acredita.** Se declara señalando dónde se buscó

## Comprobación final

- [ ] Fichas completas, con página o expediente
- [ ] Vigencia verificada y fechada en las fichas jurisprudenciales
- [ ] Pendientes registrados e informados
- [ ] Crítico despachado y puntaje en el diario
