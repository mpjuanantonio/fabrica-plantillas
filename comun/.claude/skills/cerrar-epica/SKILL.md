---
name: cerrar-epica
description: Reúne las evidencias de una épica terminada, abre su PR hacia main y prepara la nota de cierre. Úsala cuando todas las tareas de la épica estén fusionadas.
---

# Cerrar una épica

1. **Comprueba** que todas las tareas del plan están fusionadas en `epica/<nombre>`, y pasa ahí las
   puertas de `docs/lenguaje.md`, también la que exige que no quede ningún escenario pendiente.
2. **Abre un único PR** hacia `main` con:
   - el resultado de cada escenario, copiado de la ejecución
   - los cambios delicados, con enlace al fichero
   - lo que quedó fuera o pendiente
   - un resumen de cinco líneas como máximo
3. **Elige una tarea al azar** y pide a la persona que la explique sin mirar el código. En las dos
   primeras épicas, recuérdale que toca leer el diff entero.
4. **Prepara la parte 5** del documento. Rellena solo lo que conste en PR y ejecuciones: horas, uso y
   aprendizaje los pone la persona. Propón una regla, prueba o skill por cada fallo repetido.
5. **No fusiones.** Aceptar la épica y publicarla le toca a la persona.
