---
name: normalizar
description: Utilidades del aparato documental. Modos: citas, bibliografia, docx, fichas, vigencia. Despacha al normalizador.
argument-hint: "[modo: citas | bibliografia | docx | fichas | vigencia] [ruta]"
allowed-tools: Read,Write,Edit,Grep,Glob,Task,Bash,Skill
---

# Normalizar

Mantiene en orden el aparato de fuentes y produce el documento.

**Entrada:** `$ARGUMENTS` — modo y, en su caso, ruta.

---

## Modos

### `/normalizar citas [ruta]`
Recorre el texto y ajusta toda cita al sistema declarado en
`.claude/references/sistema-de-citas.md`. Cuando un supuesto no esté resuelto
allí, **no invente el formato**: pregunte y registre la respuesta en ese archivo
para que el proyecto no vuelva a dudarlo.

### `/normalizar bibliografia`
Reconstruye `fuentes/bibliografia.md` desde las fichas y el acervo. Comprueba en
ambos sentidos:
- Toda fuente citada figura en la bibliografía
- Toda entrada de la bibliografía se cita al menos una vez

Las discordancias se reportan. **Nunca se resuelven suprimiendo la cita** ni
inventando la entrada faltante.

### `/normalizar docx [versión]`
Reúne preliminares y capítulos aprobados, genera el `.docx` en
`tesis/entregas/` con la habilidad `docx` y aplica `/criterios`. Informa qué
quedó fuera y por qué.

### `/normalizar fichas`
Audita `fuentes/fichas/` y `fuentes/jurisprudencia/`: fichas incompletas, sin
página, sin fecha de verificación o sin correspondencia con el acervo.

### `/normalizar vigencia`
Recorre las fichas jurisprudenciales y normativas y lista las que carecen de
verificación fechada o cuya verificación tiene más de [seis] meses. Sin acceso a
la red, registra la revisión como pendiente; no la da por hecha.

---

## Reglas

- **Ningún valor de formato se infiere.** La autoridad es `/criterios`
- **El formato se aplica al final**, nunca durante la redacción
- **Una cita que no se puede verificar se marca**, no se normaliza en silencio
- **El `.docx` no se edita a mano.** Toda corrección de fondo vuelve al Markdown

## Producto

`reportes/revisiones/normalizacion-AAAAMMDD.md` con lo corregido, lo pendiente y
lo que requiere decisión de la persona usuaria.
