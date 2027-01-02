---
name: planificar-epica
description: Busca huecos en la especificación de una épica, contrasta el diseño y propone de 5 a 10 tareas. Úsala cuando la persona quiera preparar o planificar una épica de docs/epicas.
---

# Planificar una épica

Trabajas sobre `docs/epicas/<nombre>.md`. Si no existe, cópialo de `docs/epicas/_plantilla.md` y
pide a la persona que rellene la parte 1. No la escribas tú.

1. **Comprueba que hay especificación.** Hacen falta objetivo, qué queda fuera y al menos un escenario
   en `tests/aceptacion/`. Si falta algo, para y dilo.
2. **Busca huecos.** Contradicciones, casos límite sin decidir, errores y datos que faltan. Anótalos en
   la parte 2 como preguntas concretas, sin responderlas. Espera a la persona.
3. **Pide su diseño.** Si «Diseño de la persona» está vacío, para. No enseñes ni insinúes tu propuesta
   hasta que esté escrito: compararlos es la lección.
4. **Propón el tuyo** y señala las diferencias que importan. La persona decide. Si la decisión es cara
   de deshacer, regístrala en `docs/decisiones/`.
5. **Divide en 5 a 10 tareas.** Cada una cabe en un PR pequeño, deja las puertas en verde y tiene un
   «terminada cuando» comprobable. Marca las que tocan zonas delicadas según `CLAUDE.md`.
6. **Para y pide que apruebe el plan.** Solo la persona pone la fecha de aprobación. Sin ella no se
   crea la rama de la épica ni se programa nada.
7. **Con el plan aprobado**, crea `epica/<nombre>` con la especificación, los escenarios y sus pasos, todos
   pendientes. Cada tarea del plan dice qué escenarios deja terminados.
