---
name: implementar-tarea
description: Implementa una sola tarea de una épica con el plan aprobado, desde la prueba que falla hasta el PR hacia la rama de la épica. Úsala cuando se pida hacer o corregir una tarea de docs/epicas.
---

# Implementar una tarea

1. **Lee** la tarea, su especificación y sus escenarios. Si el plan no tiene fecha de aprobación, o una
   tarea de la que depende no está fusionada, para.
2. **Crea la rama** `tarea/<épica>-<n>` desde `epica/<épica>` actualizada.
3. **Escribe primero la prueba** y comprueba que falla por el motivo esperado. Si la tarea tiene pasos
   pendientes, cámbialos por la comprobación de verdad. Los de otras tareas no se tocan.
4. **Escribe lo mínimo** para que pase. Después, ordena el código sin cambiar lo que hace.
5. **Pasa las puertas** con el comando de `docs/lenguaje.md`. Si falla, arregla la causa; nunca la prueba ni la regla.
6. **Revisa tu diff** contra la tarea: ¿sobra algo?, ¿falta algún caso?, ¿toca una zona delicada?
7. **Abre el PR** hacia `epica/<épica>`, nunca hacia `main`, con la plantilla rellena. En «Cómo se ha
   comprobado» pon lo que has ejecutado y su resultado, no lo que debería pasar.

Para y pregunta si la especificación no cubre un caso, si hace falta tocar una zona delicada o si llevas
tres intentos fallidos con el mismo problema.
