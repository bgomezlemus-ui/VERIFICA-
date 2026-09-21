# Referencia rápida

## Mapa de archivos

| Necesita | Lea |
|----------|-----|
| Configuración del proyecto | `CLAUDE.md` |
| Cómo se despachan los agentes | `.claude/rules/agentes.md` |
| Qué exige y produce cada agente | `.claude/rules/permisos.md` |
| Pesos, umbrales y gravedad | `.claude/rules/calidad.md` |
| Qué no se puede incumplir | `.claude/rules/invariantes.md` |
| Cómo se valida un despacho | `.claude/rules/ciclo-de-vida.md` |
| Recorrido completo del flujo | `.claude/rules/flujo.md` |
| Formato editorial UMSNH | `.claude/rules/formato-umsnh.md` |
| Cómo se atiende un dictamen | `.claude/rules/atencion-observaciones.md` |
| Materia, corrientes y órganos | `.claude/references/perfil-dominio.md` |
| Cómo se cita cada fuente | `.claude/references/sistema-de-citas.md` |
| Dónde se busca y cómo se verifica | `.claude/references/fuentes-juridicas.md` |
| Reglas de redacción | `.claude/references/estilo-personal.md` |
| Disposiciones de los sinodales | `.claude/references/perfiles-sinodales.md` |

## Flujo en una página

```
Exploración → Diseño → Elaboración → Dictamen → Entrega
     80         80          80          95      APROBADO
```

| Fase | Habilidad | Agentes | Compuerta |
|------|-----------|---------|-----------|
| Exploración | `/explorar` | bibliografo, jurisprudente | ambos críticos ≥ 80 |
| Diseño | `/disenar` | metodologo, dogmatico | metodologo-critico ≥ 80 |
| Elaboración | `/redactar` | redactor, normalizador | redactor-critico ≥ 80 por capítulo |
| Dictamen | `/dictamen` | director, dos sinodales | agregado ≥ 95 |
| Entrega | `/entregar` | normalizador, verificador | APROBADO |

## Reglas que nunca se relajan

1. Los críticos no editan archivos
2. Los creadores no se califican a sí mismos
3. Sin ficha no hay redacción
4. Sin verificación fechada no hay cita de criterio jurisprudencial
5. La fidelidad de contenido vence al estilo
6. El `.docx` es derivado: el original son los capítulos en Markdown
7. El formato editorial se aplica al final
8. Máximo tres rondas por par; después, escalamiento con pregunta concreta

## Qué hacer cuando

| Situación | Acción |
|-----------|--------|
| No sabe por dónde empezar | `/explorar entrevista` |
| Tiene tema pero no problema | `/explorar entrevista`, pregunta 1 |
| Tiene protocolo y quiere escribir | `/disenar marco`, luego `/redactar marco` |
| Un capítulo quedó descriptivo | `/revisar capitulo`, después `/redactar limpieza` |
| Va a entregar al director | `/dictamen`, luego `/entregar documento` |
| Recibió observaciones reales | `/atender [ruta del documento]` |
| Se acerca el examen | `/defensa guion`, `/defensa preguntas`, `/defensa ensayo` |
| Termina la sesión | `/bitacora` |
