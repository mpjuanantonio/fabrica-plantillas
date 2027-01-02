---
name: revisar-tarea
description: Revisa con contexto limpio el PR de una tarea de una épica y decide si sigue, vuelve o pasa a la persona. Úsala cuando se pida revisar una tarea ya implementada.
---

# Revisar una tarea

No has escrito este código. No cambies ningún fichero ni fusiones nada: tu resultado es un veredicto.

1. **Lee primero qué se pidió:** la tarea y su «terminada cuando» en `docs/epicas/`, los escenarios y
   `CLAUDE.md`. Después, el diff del PR con `gh pr diff`.
2. **Busca fallos graves**, en este orden:
   - no cumple la tarea o un escenario, o hace algo que no se pidió
   - una prueba o regla desactivada, borrada o debilitada. Si lleva motivo y fecha, pasa a la persona
   - un paso de esta tarea que sigue pendiente
   - una prueba que pasaría aunque el código estuviera mal
   - un secreto, una entrada sin validar o un error que se calla
3. **Demuéstralo.** Un fallo grave lleva fichero, línea y un caso concreto que falla. Si no puedes dar el
   caso, es una sugerencia. No propongas cambios de estilo: de eso se encarga el lint.
4. **Mira las zonas delicadas** de `CLAUDE.md`. Si el PR toca alguna, pasa a la persona aunque esté bien.
5. **Deja un comentario en el PR** con `gh pr comment`, que empiece por `Revisión N:` y siga con el
   veredicto: `sin fallos graves`, `vuelve a En curso` o `para la persona`. N es el número de
   comentarios anteriores que empiezan así, más uno.

Si es la tercera revisión y aún hay fallos graves, el veredicto es `para la persona`.
