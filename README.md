# VERIFICA

Andamiaje de Claude Code para una tesis de maestría en derecho electoral sobre
la valoración racional de la prueba indiciaria. El repositorio reúne el acervo
de fuentes, el manuscrito y un sistema de agentes que revisan el trabajo unos de
otros antes de que cualquier apartado se considere terminado.

La arquitectura está adaptada de [clo-author](https://github.com/hugosantanna/clo-author),
andamiaje de investigación empírica en economía, cuya lógica de pares
trabajador-crítico, compuertas de calidad y simulación de dictamen se conserva.
Lo sustituido es el dominio: donde el original identifica efectos causales y
compila LaTeX, este identifica premisas normativas y jurisprudenciales y produce
un `.docx` conforme a los criterios editoriales de Posgrado de la UMSNH.

---

## Arranque

En una sesión de Claude Code abierta sobre este repositorio:

```
Lee CLAUDE.md y ayúdame a configurar el proyecto.
```

Después, cualquiera de estas dos vías:

```
/explorar entrevista        # levanta la especificación de la investigación
/proyecto                   # flujo completo orquestado
```

---

## Configuración inicial

1. Complete los `[MARCADORES]` de `CLAUDE.md` con los datos del programa, el
   título y la dirección de tesis
2. Revise `.claude/references/perfil-dominio.md`: materia, líneas de
   investigación, órganos jurisdiccionales y fuentes de consulta
3. Elija el sistema de citas en `.claude/references/sistema-de-citas.md` y no lo
   cambie a mitad del trabajo
4. Ejecute `/normalizar bibliografia` para convertir el inventario del acervo en
   bibliografía formateada

---

## Habilidades

| Comando | Función |
|---------|---------|
| `/proyecto` | Flujo completo: protocolo → capítulos → dictamen → entrega |
| `/explorar` | Doctrina, jurisprudencia, legislación y entrevista de protocolo |
| `/disenar` | Protocolo, marco teórico, hipótesis y plan capitular |
| `/redactar` | Redacción de apartados con las reglas de estilo del proyecto |
| `/revisar` | Revisión de calidad de capítulos, citas y fuentes |
| `/dictamen` | Dictamen simulado: director y dos sinodales |
| `/atender` | Clasificación de observaciones y carta de respuesta |
| `/defensa` | Presentación para el examen de grado |
| `/entregar` | Compulsa final y generación del `.docx` |
| `/normalizar` | Citas, bibliografía, formato y exportación |
| `/bitacora` | Cierre de sesión y estado del proyecto |
| `/congelar` | Bloqueo de directorios |
| `/cuidado` | Bloqueo de órdenes destructivas |

---

## Agentes

Dieciocho agentes en pares trabajador-crítico. Los críticos no editan archivos y
los creadores no se califican a sí mismos. Si un par no converge en tres rondas,
el asunto escala conforme a `.claude/rules/agentes.md`.

| Fase | Trabajador | Crítico |
|------|-----------|---------|
| Exploración | Bibliógrafo | bibliografo-critico |
| Exploración | Jurisprudente | jurisprudente-critico |
| Diseño | Metodólogo | metodologo-critico |
| Diseño | Dogmático | dogmatico-critico |
| Elaboración | Redactor | redactor-critico |
| Elaboración | Normalizador | Verificador |
| Dictamen | Director + sinodal dogmático + sinodal metodológico | — |
| Defensa | Expositor | expositor-critico |
| Infraestructura | Orquestador, Verificador | — |

---

## Dictamen simulado

`/dictamen` reproduce el trámite de revisión previo al examen de grado:

1. El director realiza una revisión de entrada y decide si el trabajo se turna a
   sinodales o se devuelve
2. Dos sinodales dictaminan por separado, con disposiciones intelectuales
   distintas: garantista, epistemológico, normativista, procesalista o empírica
3. Cada observación mayor indica qué evidencia haría cambiar de opinión al
   sinodal
4. El director sintetiza y clasifica: INSUBSANABLE / SUBSANABLE / DE CRITERIO,
   con acciones OBLIGATORIA / RECOMENDADA / OPTATIVA

Modos adicionales: `--riguroso` para dictamen adversarial de preparación y
`--r2` para la segunda vuelta con memoria de las observaciones previas.

---

## Acervo de fuentes

El inventario de las obras cargadas al repositorio está en
[`fuentes/acervo-digital.md`](fuentes/acervo-digital.md), con catorce registros
de doctrina probatoria, jurisprudencia electoral y legislación. Las fichas de
lectura se guardan en `fuentes/fichas/` con la misma clave del inventario.

---

## Advertencia sobre el alcance

El andamiaje ordena el trabajo y lo somete a revisión, pero no sustituye la
verificación humana. Toda cita normativa, todo criterio jurisprudencial y toda
atribución doctrinal debe comprobarse contra la fuente antes de la entrega. Los
invariantes de `.claude/rules/invariantes.md` existen para hacer explícita esa
obligación, no para relevar de ella.
