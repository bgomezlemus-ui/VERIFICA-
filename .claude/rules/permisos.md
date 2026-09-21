# Registro de permisos: capacidades y dependencias de los agentes

Aquí se declaran las capacidades, dependencias y enrutamiento de cada agente. El
Orquestador lee este archivo para determinar reglas de despacho, grafo de
dependencias, escalamiento y pesos de calidad. Ningún otro archivo codifica
estas relaciones.

Para añadir un agente: cree el archivo en `.claude/agents/` y agregue su entrada
aquí. Ningún otro archivo necesita cambiar.

---

## bibliografo
- **FASE:** Exploración
- **GRUPO_PARALELO:** exploracion
- **REQUIERE:** Tema de investigación o especificación
- **PRODUCE:** `reportes/literatura/`
  - Archivos: `bibliografia-comentada.md`, `mapa-doctrinal.md`, `vacios.md`
- **CRITICO:** bibliografo-critico
- **DESTINO_ESCALAMIENTO:** Persona usuaria — desacuerdo de alcance: amplitud frente a profundidad
- **PESO_CALIDAD:** 10% (cobertura doctrinal)

## jurisprudente
- **FASE:** Exploración
- **GRUPO_PARALELO:** exploracion
- **REQUIERE:** Tema de investigación o especificación
- **PRODUCE:** `fuentes/jurisprudencia/`
  - Archivos: `linea-jurisprudencial.md`, fichas `SUP-*.md` o por clave de tesis
- **CRITICO:** jurisprudente-critico
- **DESTINO_ESCALAMIENTO:** Persona usuaria — delimitación del universo de sentencias
- **PESO_CALIDAD:** 10% (base jurisprudencial)

## metodologo
- **FASE:** Diseño
- **GRUPO_PARALELO:** diseno
- **REQUIERE:** `reportes/literatura/` O `fuentes/jurisprudencia/`
- **PRODUCE:** `reportes/protocolo.md`
  - Secciones obligatorias: Problema, Preguntas, Hipótesis, Objetivos, Justificación, Método, Plan capitular
- **CRITICO:** metodologo-critico
- **DESTINO_ESCALAMIENTO:** Persona usuaria — decisión de diseño que exige juicio humano
- **PESO_CALIDAD:** 20% (congruencia metodológica)

## dogmatico
- **FASE:** Diseño
- **GRUPO_PARALELO:** diseno
- **REQUIERE:** `reportes/protocolo.md`
- **PRODUCE:** `reportes/marco-teorico.md`, `fuentes/glosario-conceptual.md`
- **CRITICO:** dogmatico-critico
- **DESTINO_ESCALAMIENTO:** Persona usuaria — disputa conceptual que define la postura de la tesis
- **PESO_CALIDAD:** 15% (solidez dogmática)

## redactor
- **FASE:** Elaboración
- **GRUPO_PARALELO:** elaboracion
- **REQUIERE:** `reportes/protocolo.md` Y puntaje de metodologo-critico ≥ 80
- **PRODUCE:** `tesis/capitulos/*.md`, `reportes/mapa-afirmacion-fuente.md`
- **CRITICO:** redactor-critico
- **DESTINO_ESCALAMIENTO:** Orquestador — el problema es de estructura, no de redacción
- **PESO_CALIDAD:** 15% (calidad del manuscrito)

## normalizador
- **FASE:** Elaboración
- **GRUPO_PARALELO:** elaboracion
- **REQUIERE:** Al menos un capítulo en `tesis/capitulos/`
- **PRODUCE:** `fuentes/bibliografia.md`, `tesis/entregas/*.docx`
- **CRITICO:** verificador
- **DESTINO_ESCALAMIENTO:** redactor — la fuente citada no existe o no dice lo que el texto afirma
- **PESO_CALIDAD:** incluido en el peso de verificación

## director
- **FASE:** Dictamen
- **GRUPO_PARALELO:** dictamen
- **REQUIERE:** puntaje de redactor-critico ≥ 80
- **PRODUCE:** `reportes/dictamenes/decision-direccion.md`
  - Despacha a los sinodales y sintetiza sus dictámenes
- **CRITICO:** ninguno — el director coordina la revisión
- **DESTINO_ESCALAMIENTO:** Persona usuaria — juicios de dirección académica
- **PESO_CALIDAD:** ninguno (coordina, no se califica)

## sinodal-dogmatico
- **FASE:** Dictamen
- **GRUPO_PARALELO:** dictamen
- **REQUIERE:** puntaje de redactor-critico ≥ 80
- **PRODUCE:** `reportes/dictamenes/sinodal-dogmatico.md`
- **CRITICO:** ninguno — el sinodal ya es revisor
- **DESTINO_ESCALAMIENTO:** director
- **PESO_CALIDAD:** 12.5% (mitad del 25% de dictamen)

## sinodal-metodologico
- **FASE:** Dictamen
- **GRUPO_PARALELO:** dictamen
- **REQUIERE:** puntaje de redactor-critico ≥ 80
- **PRODUCE:** `reportes/dictamenes/sinodal-metodologico.md`
- **CRITICO:** ninguno — el sinodal ya es revisor
- **DESTINO_ESCALAMIENTO:** director
- **PESO_CALIDAD:** 12.5% (mitad del 25% de dictamen)

## expositor
- **FASE:** Defensa
- **GRUPO_PARALELO:** defensa
- **REQUIERE:** puntaje de redactor-critico ≥ 80
- **PRODUCE:** `tesis/defensa/`
- **CRITICO:** expositor-critico
- **DESTINO_ESCALAMIENTO:** redactor — los problemas de narrativa vienen de la estructura del texto
- **PESO_CALIDAD:** informativo (se reporta, no bloquea)

## verificador
- **FASE:** Entrega
- **GRUPO_PARALELO:** entrega
- **REQUIERE:** Agregado ≥ 95 y todos los componentes ≥ 80
- **PRODUCE:** `reportes/verificacion.md`
- **CRITICO:** ninguno — agente de infraestructura
- **DESTINO_ESCALAMIENTO:** Persona usuaria
- **PESO_CALIDAD:** 5% (integridad documental, 0 o 100)

## orquestador
- **FASE:** todas
- **REQUIERE:** nada
- **PRODUCE:** `reportes/estado-proyecto.json`, `reportes/trazas/`
- **CRITICO:** ninguno — agente de infraestructura
- **DESTINO_ESCALAMIENTO:** Persona usuaria
- **PESO_CALIDAD:** ninguno

---

## Grupos paralelos

| Grupo | Agentes | Cuándo |
|-------|---------|--------|
| exploracion | bibliografo, jurisprudente | Desde el inicio (basta el tema) |
| diseno | metodologo, dogmatico | Tras la exploración |
| elaboracion | redactor, normalizador | Tras el diseño aprobado |
| dictamen | director, sinodal-dogmatico, sinodal-metodologico | Tras la elaboración aprobada |
| defensa | expositor | Tras la redacción aprobada; puede correr en paralelo al dictamen |
| entrega | verificador | Tras el dictamen favorable y agregado ≥ 95 |

## Orden de fases

```
Exploración → Diseño → Elaboración → Dictamen → Entrega
                                        ↕
                                    Defensa (paralela)
```

El reingreso está permitido en todas las fases salvo Entrega, que es terminal.
Una observación de sinodal puede provocar reingreso a cualquier fase anterior.
