---
name: entregar
description: Compulsa final y generación del documento. Verifica integridad, aplica los criterios editoriales UMSNH y produce el .docx entregable. Fase terminal del flujo.
argument-hint: "[modo: compulsa | documento | final] [versión]"
allowed-tools: Read,Write,Edit,Grep,Glob,Task,Bash,Skill
---

# Entregar

Cierra el trabajo: comprueba, formatea y produce el documento.

**Entrada:** `$ARGUMENTS` — modo y etiqueta de versión.

---

## Prerrequisitos

- Agregado ponderado ≥ 95
- Todos los componentes ≥ 80
- Dictamen con decisión Aprobado u Observaciones menores atendidas

Si falta alguno: **deténgase** e informe cuál, con su puntaje actual.

## Secuencia obligatoria

```
1. /entregar compulsa   → verificador comprueba integridad documental
2. /normalizar bibliografia → correspondencia de fuentes en ambos sentidos
3. /normalizar docx     → genera el .docx desde los capítulos vigentes
4. /criterios           → aplica los criterios editoriales de Posgrado UMSNH
5. /entregar final      → verificador comprueba el documento formateado
```

El orden no se altera. Aplicar formato antes de la compulsa obliga a repetirlo.

## Modos

### `/entregar compulsa`
Despacha al **verificador** sobre los capítulos en Markdown: correspondencia de
fuentes, identificación normativa y jurisprudencial, vigencia, trazabilidad e
integridad del capitulado. Resultado APROBADO o REPROBADO, sin escala.

### `/entregar documento [versión]`
Genera el `.docx` en `tesis/entregas/` mediante el normalizador y aplica
`/criterios`. La versión se etiqueta con fecha y destinatario, por ejemplo
`tesis_v3_direccion_20260921.docx`.

### `/entregar final`
Segunda pasada del verificador sobre el documento ya formateado: INV-17 a
INV-22. Una sola comprobación reprobada reprueba la entrega.

## Reglas

- **El `.docx` es derivado.** Nunca se corrige el fondo en el documento: se
  corrige el capítulo en Markdown y se regenera
- **Lo que no se pudo comprobar se declara no comprobado**, y eso reprueba
- **La entrega es terminal.** No hay reingreso: hay una nueva entrega con versión
  distinta y constancia en la bitácora

## Comprobación final

- [ ] Verificador APROBADO en compulsa y en documento formateado
- [ ] Sin marcas `[SIN FUENTE]` ni `[PENDIENTE]`
- [ ] Índice concordante con contenido y paginación
- [ ] Glosario de abreviaturas completo
- [ ] Documento generado desde los capítulos vigentes, no de una versión anterior
- [ ] Entrada en BITACORA.md con versión, destinatario y fecha
