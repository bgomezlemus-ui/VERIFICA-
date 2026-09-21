# Meta-gobernanza: naturaleza dual del repositorio

Este repositorio es a la vez un trabajo de investigación y un andamiaje
reutilizable para investigación jurídica.

## Trabajo de investigación

- Se desarrolla una tesis concreta, con su acervo, sus capítulos y sus dictámenes
- Se acumula contexto institucional propio: programa, dirección, sinodales
- Se prueba y ajusta la arquitectura sobre un caso real

## Andamiaje reutilizable

- El flujo —explorar, diseñar, redactar, dictaminar, entregar— y las reglas de
  pares adversariales sirven a cualquier tesis jurídica
- Las diferencias de materia se resuelven en `.claude/references/perfil-dominio.md`
  y `.claude/references/sistema-de-citas.md`, no en las reglas ni en los agentes

## La regla única

Antes de confirmar un cambio, pregúntese: **¿le serviría esto a otra persona que
escribiera una tesis jurídica distinta?**

- **Sí** → se versiona (flujo, habilidades, agentes, reglas, plantillas)
- **No** → permanece local en `.claude/state/` (rutas de la máquina, datos
  personales, credenciales, preferencias de la sesión)

## Promoción de aprendizajes

Cuando un patrón se repite en tres o más revisiones, confirmado por la persona
usuaria:

| Tipo | Destino | Requisito |
|------|---------|-----------|
| PATRÓN (acierto replicable) | Buena práctica en el protocolo del agente pertinente | Aprobación |
| FRICCIÓN (falla recurrente) | Ajuste del prompt del agente o de la rúbrica | Aprobación |
| ALTO DESEMPEÑO (excelencia sostenida) | Nuevo invariante INV-XX o regla adicional | Aprobación |

**Restricción:** la promoción siempre exige aprobación de la persona usuaria. El
sistema propone; la persona decide. No hay automodificación autónoma de reglas,
invariantes ni prompts de agentes.
