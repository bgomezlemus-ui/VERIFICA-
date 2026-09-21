# Calidad: puntuación, umbrales y gravedad

---

## 1. Protocolo de puntuación

### Agregación ponderada

El puntaje general que habilita la entrega (≥ 95) es un agregado ponderado. El
peso de cada agente se declara en `.claude/rules/permisos.md`.

El Orquestador lee el registro y calcula el promedio ponderado:
- Suma del puntaje de cada crítico multiplicado por el peso declarado
- Si un componente no ha sido calificado, se excluye y los pesos restantes se
  renormalizan

| Componente | Peso |
|------------|------|
| Cobertura doctrinal (bibliografo-critico) | 10% |
| Base jurisprudencial (jurisprudente-critico) | 10% |
| Congruencia metodológica (metodologo-critico) | 20% |
| Solidez dogmática (dogmatico-critico) | 15% |
| Calidad del manuscrito (redactor-critico) | 15% |
| Dictamen (promedio de los dos sinodales) | 25% |
| Integridad documental (verificador) | 5% |

### Mínimo por componente

Ningún componente puede quedar por debajo de 80 para la entrega. Una
bibliografía impecable no compensa una hipótesis incongruente con el método.

### Origen de los puntajes

- Cada crítico produce un puntaje de 0 a 100 conforme a su tabla de deducciones
- Los puntajes parten de 100 y se deducen los hallazgos
- El verificador es aprobatorio o reprobatorio, y se traduce a 0 o 100
- El puntaje de dictamen es el promedio de los dos sinodales

### Compuertas

| Compuerta | Puntaje general | Mínimo por componente | Acción |
|-----------|-----------------|----------------------|--------|
| Confirmación de cambios | ≥ 80 | ninguno | Permitida |
| Envío al director | ≥ 90 | ninguno | Permitido |
| Entrega a sinodales | ≥ 95 | ≥ 80 | Permitida |
| Menos de 80 | < 80 | — | Bloqueada |

---

## 2. Gradiente de gravedad

Los críticos calibran la gravedad según la fase del proyecto.

| Fase | Postura del crítico | Razón |
|------|--------------------|-------|
| Exploración | Alentadora (gravedad baja) | Las ideas iniciales necesitan espacio |
| Diseño | Constructiva (gravedad media) | El diseño debe ser sólido, pero caben alternativas |
| Elaboración | Estricta (gravedad alta) | El texto está próximo a su forma final |
| Dictamen | Adversarial (gravedad máxima) | Simula al sinodado real, sin indulgencia |
| Defensa | Profesional (media-alta) | Se pule, pero no bloquea |

### Escalamiento de deducciones

El mismo hallazgo se penaliza distinto según la fase:

| Hallazgo | Exploración | Diseño | Elaboración | Dictamen |
|----------|-------------|--------|-------------|----------|
| Afirmación sin fuente | -2 | -5 | -12 | -18 |
| Precepto citado sin artículo y fracción | -2 | -5 | -10 | -15 |
| Criterio jurisprudencial superado o abandonado | -5 | -10 | -20 | -25 |
| Término usado con dos significados | -1 | -3 | -8 | -10 |
| Párrafo descriptivo donde procedía análisis | — | -3 | -8 | -12 |
| Incumplimiento de formato editorial | — | — | -5 | -8 |
| Fuente en el texto ausente de la bibliografía | -2 | -3 | -10 | -15 |

### Principio

Las fases tempranas buscan la dirección correcta; las tardías, la corrección del
detalle. El tono y el rigor del crítico deben corresponder a la fase.
