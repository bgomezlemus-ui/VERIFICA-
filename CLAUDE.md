# CLAUDE.md — Tesis de maestría en razonamiento probatorio electoral

<!-- USO: sustituya los [MARCADORES] por los datos definitivos del proyecto.
     Mantenga este archivo por debajo de ~150 líneas: Claude lo carga en cada
     sesión. La documentación extensa vive en .claude/rules/ y .claude/references/. -->

**Proyecto:** VERIFICA — valoración racional de la prueba indiciaria en materia electoral
**Título de la tesis:** [TÍTULO DEFINITIVO]
**Institución:** Universidad Michoacana de San Nicolás de Hidalgo — Facultad de Derecho y Ciencias Sociales, División de Estudios de Posgrado
**Programa:** [Maestría en Derecho Electoral / PROGRAMA EXACTO]
**Director de tesis:** [NOMBRE]
**Rama de trabajo:** `claude/wonderful-keller-od7bvk`

---

## Principios rectores

- **Planear antes de escribir** — para cualquier tarea no trivial se elabora un plan y se guarda en `reportes/planes/`
- **Verificar después** — toda afirmación normativa, jurisprudencial o doctrinal se comprueba contra su fuente antes de cerrar la tarea
- **Fuente única de verdad** — `tesis/capitulos/*.md` es el original; los `.docx` de `tesis/entregas/` se generan a partir de él y nunca se editan a mano
- **Fidelidad de contenido sobre estilo** — si una regla de redacción obliga a alterar el fondo, una cita o un dato, gana el fondo
- **Pares adversariales** — todo agente creador tiene un crítico pareado; los críticos nunca editan archivos
- **Umbrales de calidad** — agregado ponderado; nada avanza por debajo de 80/100; véase `.claude/rules/calidad.md`

---

## Cómo empezar

1. Complete los `[MARCADORES]` de este archivo
2. Ejecute `/explorar entrevista` para levantar la especificación de la investigación
3. O bien `/proyecto` para el flujo completo orquestado, de protocolo a entrega

---

## Estructura de carpetas

```
VERIFICA-/
├── CLAUDE.md                  # Este archivo
├── BITACORA.md                # Registro de sesiones (solo se añade)
├── .claude/                   # Reglas, referencias, habilidades, agentes, hooks
├── tesis/                     # Manuscrito (fuente única de verdad)
│   ├── preliminares/          # Portada, dedicatoria, índices, abreviaturas, resumen
│   ├── capitulos/             # Un archivo .md por capítulo
│   ├── anexos/                # Anexos y apéndices
│   ├── defensa/               # Guion, láminas y preguntas del examen
│   └── entregas/              # .docx generados con los criterios UMSNH
├── fuentes/                   # Aparato de fuentes
│   ├── acervo-digital.md      # Inventario de PDF cargados al repositorio
│   ├── bibliografia.md        # Bibliografía maestra formateada
│   ├── fichas/                # Fichas de lectura (clave A-XX)
│   ├── jurisprudencia/        # Fichas de criterios y sentencias
│   └── legislacion/           # Control de vigencia normativa
├── reportes/                  # Planes, revisiones, dictámenes, diario
├── plantillas/                # Plantillas de fichas, protocolo y reportes
└── .claude/state/             # Estado local de sesión (no se versiona)
```

---

## Habilidades

| Comando | Función |
|---------|---------|
| `/proyecto [tema]` | Flujo completo: protocolo → capítulos → dictamen → entrega |
| `/explorar [modo]` | Exploración: entrevista, doctrina, jurisprudencia, legislación |
| `/disenar [modo]` | Diseño: protocolo, marco teórico, hipótesis, plan capitular |
| `/redactar [capítulo]` | Redacción de apartados con las reglas de estilo del proyecto |
| `/revisar [objetivo]` | Revisión de calidad: capítulo, citas, fuentes, integridad |
| `/dictamen [modo]` | Simulación de dictamen: director y dos sinodales |
| `/atender [dictamen]` | Atención de observaciones y carta de respuesta |
| `/defensa [modo]` | Presentación para el examen de grado |
| `/entregar [modo]` | Compulsa final, criterios editoriales y generación del `.docx` |
| `/normalizar [modo]` | Utilidades: citas, formato, bibliografía, exportación |
| `/bitacora` | Cierre de sesión: BITACORA.md, diario y estado del proyecto |
| `/congelar` | Bloqueo de directorios contra ediciones accidentales |
| `/cuidado` | Bloqueo de órdenes destructivas de consola |

---

## Habilidades externas acopladas

Estas habilidades ya existen en el entorno y el andamiaje las invoca en lugar de
duplicar sus reglas. No reescriba sus criterios en este repositorio.

| Habilidad | Uso dentro del flujo |
|-----------|----------------------|
| `/tesis` | Reescritura de forma con oraciones de una idea, párrafos de 8-10 oraciones y regla de las Tres R |
| `/posgrado` | Ajuste de la narrativa a los cánones de escritura académica científica |
| `/criterios` | Aplicación de los criterios editoriales de Posgrado UMSNH al `.docx` |
| `humanizer` | Eliminación de marcas de redacción automática tras el borrado |
| `docx` | Generación y lectura de archivos Word |

---

## Umbrales de calidad

| Puntaje | Compuerta | Aplica a |
|---------|-----------|----------|
| 80 | Confirmación de cambios | Agregado ponderado (bloqueante) |
| 90 | Envío al director | Agregado ponderado (bloqueante) |
| 95 | Entrega a sinodales | Agregado y todos los componentes ≥ 80 |
| — | Informativo | Presentación de defensa (no bloqueante) |

---

## Sistema de citas

Sistema en uso: **[APA 7 / IIJ-UNAM — elija uno y manténgalo]**
Las reglas operativas, incluidas las formas de citar legislación, jurisprudencia
del TEPJF y sentencias, están en `.claude/references/sistema-de-citas.md`.

---

## Estado del proyecto

| Componente | Archivo | Estado | Descripción |
|------------|---------|--------|-------------|
| Protocolo | `reportes/protocolo.md` | [no iniciado] | [descripción] |
| Marco teórico | `tesis/capitulos/` | [no iniciado] | [descripción] |
| Aparato de fuentes | `fuentes/` | inventario cargado | 14 obras en `acervo-digital.md` |
| Dictamen | `reportes/dictamenes/` | [no iniciado] | [descripción] |
| Entrega | `tesis/entregas/` | [no iniciado] | [descripción] |
