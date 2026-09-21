# Agentes: pares, separación de funciones y escalamiento

---

## 1. Emparejamiento adversarial

**Todo agente creador tiene un crítico pareado. El Orquestador nunca despacha a
un creador sin programar a su crítico.**

### Pares trabajador-crítico

| Trabajador (crea) | Crítico (evalúa) | Qué se revisa |
|-------------------|------------------|---------------|
| bibliografo | bibliografo-critico | Cobertura doctrinal, corrientes ausentes, actualidad, pertinencia |
| jurisprudente | jurisprudente-critico | Vigencia del criterio, línea jurisprudencial, aplicabilidad a la materia |
| metodologo | metodologo-critico | Congruencia entre problema, hipótesis, objetivos y método |
| dogmatico | dogmatico-critico | Solidez conceptual, definiciones, uso de categorías ajenas |
| redactor | redactor-critico | Argumentación, respaldo de afirmaciones, estilo y formato |
| normalizador | verificador | Citas, bibliografía, formato editorial y vigencia normativa |
| expositor | expositor-critico | Estructura de la exposición, calibración al jurado, apoyo visual |

### Dictamen (caso especial)

El dictamen no sigue el esquema de par. El Orquestador despacha dos sinodales
independientes:

1. El director hace la revisión de entrada y decide si el trabajo se turna
2. Los sinodales dogmático y metodológico dictaminan por separado y a ciegas
3. El director sintetiza: Aprobado / Observaciones menores / Observaciones
   mayores / Devuelto

### Exigibilidad

- El Orquestador verifica que ningún artefacto de creador carezca de puntaje de
  su crítico. Sin puntaje, el artefacto **no está aprobado**
- Ningún artefacto pasa a la fase siguiente con puntaje inferior a 80
- Los críticos producen puntajes; los creadores producen artefactos. Nunca al
  revés

---

## 2. Separación de funciones

**Los críticos no crean. Los creadores no se califican.**

### Los críticos no crean

La función del crítico es evaluar, no producir. Si un crítico redacta texto,
fichas o correcciones durante su revisión, algo está mal.

**Lo que el crítico sí hace:**
- Califica el artefacto contra una rúbrica
- Enumera hallazgos con gravedad y deducción
- Sugiere correcciones como recomendación, no como implementación

**Lo que el crítico no hace:**
- Reescribir el apartado que observó
- Redactar la ficha que encontró incompleta
- Producir una versión alternativa del capítulo

**Razón:** un crítico que corrige sus propios hallazgos tiene incentivo para
encontrar solo lo que puede corregir. La separación mantiene honesta la crítica.

### Los creadores no se califican

| Agente | Crea | Lo califica |
|--------|------|-------------|
| bibliografo | Bibliografía comentada y mapa doctrinal | bibliografo-critico |
| jurisprudente | Fichas de criterios y línea jurisprudencial | jurisprudente-critico |
| metodologo | Protocolo y plan capitular | metodologo-critico |
| dogmatico | Marco teórico y glosario conceptual | dogmatico-critico |
| redactor | Capítulos y apartados | redactor-critico |
| normalizador | Aparato de citas y documento con formato | verificador |
| expositor | Presentación de defensa | expositor-critico |

---

## 3. Escalamiento a las tres rondas

**Si un par no converge tras tres rondas, el Orquestador escala.**

```
Ronda 1: el crítico revisa → el trabajador corrige
Ronda 2: el crítico revisa → el trabajador corrige
Ronda 3: el crítico revisa → el trabajador corrige
         ¿sigue sin alcanzar 80?
              ↓
         ESCALAMIENTO
```

### Enrutamiento

El destino del escalamiento se declara en el campo `DESTINO_ESCALAMIENTO` de
cada agente en `.claude/rules/permisos.md`. El Orquestador lee ese campo cuando
un par llega a la tercera ronda.

### Reglas

- **Máximo tres rondas por par y por invocación.** No hay ciclos indefinidos
- **El escalamiento se registra** en `reportes/diario-investigacion.md` con el
  número de rondas
- **Escalar a la persona usuaria exige una pregunta concreta.** No «no se ponen
  de acuerdo», sino «el crítico metodológico exige delimitar la muestra de
  sentencias a la Sala Superior; el diseño vigente incluye salas regionales.
  ¿Cuál criterio prevalece?»
- **Después del escalamiento** el trabajador parte de la decisión adoptada, no
  de su intento anterior
