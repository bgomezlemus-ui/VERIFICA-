# Ciclo de vida: protocolo de validación de entregas

Reglas de validación para el despacho y la conclusión de cada agente. El
Orquestador las ejecuta antes y después de toda invocación.

---

## Validación previa al despacho

Antes de despachar a cualquier agente, el Orquestador lee su entrada en
`permisos.md` y comprueba:

1. **Que existan los artefactos de REQUIERE:**
   - Rutas de archivo: confirmar al menos una coincidencia
   - Compuertas de puntaje, por ejemplo «metodologo-critico ≥ 80»: leer el
     último puntaje registrado en `reportes/diario-investigacion.md`
   - Directorios: confirmar que no estén vacíos

2. **Que estén presentes las secciones obligatorias**, cuando se especifiquen:
   - Leer el artefacto y comprobar cada encabezado exigido
   - Ejemplo: el protocolo debe contener Problema, Preguntas, Hipótesis,
     Objetivos, Justificación, Método y Plan capitular

3. **Si la validación previa falla:**
   - No despachar al agente
   - Informar: «No es posible despachar a [agente]: falta [artefacto o sección]»
   - Sugerir: «Ejecute [habilidad] primero para producir [artefacto]»

---

## Validación posterior a la conclusión

Una vez que el agente concluye y antes de avanzar:

1. **Que existan los artefactos de PRODUCE**
2. **Que estén presentes las secciones obligatorias** del artefacto de salida
3. **Que el crítico pareado haya emitido puntaje** y que quede registrado en el
   diario de investigación
4. **Si la validación posterior falla:**
   - No avanzar de fase
   - Informar: «[agente] concluyó con salida incompleta: [detalle]»
   - Volver a despachar señalando las omisiones concretas

---

## Principio de falla temprana

Cuando una validación falla:
- Se informa de inmediato, con mensaje accionable
- Nunca se despacha a un agente con insumos faltantes «a ver si sale»
- Nunca se avanza más allá de un agente con salidas faltantes
- El Orquestador incluye la falla de validación en su reporte
