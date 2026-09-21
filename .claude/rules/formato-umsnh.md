# Formato editorial — Posgrado UMSNH

**Autoridad:** la habilidad `/criterios`
(`anthropic-skills:criterios-editoriales-posgrado-umsnh`) contiene los criterios
editoriales de la División de Estudios de Posgrado de la Facultad de Derecho y
Ciencias Sociales de la UMSNH y es la única fuente autorizada para aplicarlos.

Este archivo es una lista de comprobación operativa, no una reproducción de los
criterios. **Ningún agente debe inferir, completar ni inventar un valor de
formato que no aparezca aquí ni en la habilidad.** Ante discrepancia, prevalece
la habilidad; ante laguna, se consulta a la persona usuaria.

---

## Qué cubre la habilidad `/criterios`

- Márgenes de 2.5 y 3 cm
- Arial 12 en el cuerpo, con interlineado 1.5
- Numeración romana en preliminares y arábiga a partir del cuerpo
- Sangría de primera línea de 1.25 cm y espaciado anterior y posterior en cero
- Los cinco niveles de título y subtítulo
- Cursivas y negritas en los casos permitidos
- Citas textuales largas en párrafo aparte
- Notas al pie en Times New Roman 10
- Formato de tablas
- Glosario de abreviaturas

## Qué no cubre

- El sistema de citas, que se rige por `.claude/references/sistema-de-citas.md`
- La corrección de estilo, que se rige por `/tesis` y `/posgrado`
- La revisión de fondo, que corresponde a los agentes de este andamiaje

---

## Cuándo se aplica

El formato editorial se aplica **al final**, sobre el `.docx` generado, nunca
durante la redacción. Los capítulos viven en Markdown en `tesis/capitulos/`
precisamente para que la discusión de fondo no se mezcle con la tipografía.

Secuencia obligatoria en `/entregar`:

1. `/normalizar docx` convierte los capítulos aprobados en un `.docx` en
   `tesis/entregas/`
2. `/criterios` aplica los criterios editoriales sobre ese archivo
3. El verificador coteja INV-17 a INV-22 sobre el resultado
4. Si el verificador reprueba, se corrige el `.docx` con `/criterios`, no a mano

## Regla del original único

El `.docx` es un producto derivado. Si se edita a mano y luego se regenera desde
los capítulos, las correcciones se pierden. Toda corrección de fondo se hace en
`tesis/capitulos/*.md` y solo después se regenera el documento.
