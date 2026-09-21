# Protocolo de atención de observaciones

**Cuando llega un dictamen —real o simulado—, `/atender` clasifica cada
observación y la enruta al agente que corresponde.**

## Clasificación

| Clasificación | Significado | Se enruta a |
|---------------|-------------|-------------|
| **NUEVA INVESTIGACIÓN** | Exige buscar fuentes, criterios o datos que no están en el trabajo | bibliógrafo o jurisprudente → su crítico |
| **REDISEÑO** | Afecta hipótesis, objetivos o método | metodólogo → metodologo-critico |
| **PRECISIÓN CONCEPTUAL** | Una categoría está mal definida o se usa con dos sentidos | dogmático → dogmatico-critico |
| **ACLARACIÓN** | Basta reformular o desarrollar el texto | redactor → redactor-critico |
| **DISCREPANCIA** | La observación es discutible y exige respuesta razonada | Se marca para decisión de la persona usuaria |
| **MENOR** | Erratas, formato, numeración | normalizador |

## Flujo

```
Llega el dictamen
        │
        ▼
  /atender clasifica cada observación
        │
        ├── NUEVA INVESTIGACIÓN → bibliógrafo / jurisprudente → redactor incorpora
        ├── REDISEÑO           → metodólogo → redactor ajusta los capítulos afectados
        ├── PRECISIÓN          → dogmático → glosario y capítulos
        ├── ACLARACIÓN         → redactor → redactor-critico
        ├── DISCREPANCIA       → decide la persona usuaria → se redacta la respuesta
        └── MENOR              → normalizador
        │
        ▼
  Manuscrito corregido → redactor-critico → el director vuelve a revisar
        │
        ▼
  Carta de respuesta con el mapa observación-corrección
```

## Reglas

- Se usan los mismos agentes, de modo dirigido. No se reinicia el flujo completo
- Una sola observación puede activar varios pares
- La carta de respuesta asocia cada observación con la corrección concreta y con
  la página donde consta
- Las observaciones clasificadas como DISCREPANCIA siempre se someten a la
  persona usuaria. **Claude nunca redacta por cuenta propia una réplica a un
  sinodal**
- El Orquestador lleva el control de qué observaciones están atendidas y cuáles
  siguen pendientes, en `reportes/dictamenes/control-observaciones.md`
- Una observación no se da por atendida porque se haya redactado algo: se da por
  atendida cuando el crítico correspondiente vuelve a calificar ≥ 80
