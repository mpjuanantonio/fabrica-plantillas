# NOMBRE-DEL-PROYECTO

Qué es y para quién: `docs/producto.md`. Decisiones ya tomadas: `docs/decisiones/`.
Si el código y esos documentos no coinciden, para y pregunta.

Comandos, estilo y configuración propios del lenguaje:

@docs/lenguaje.md

## Cómo se trabaja

- Cada épica tiene su documento en `docs/epicas/` y su rama `epica/<nombre>`.
- Cada tarea va en su rama `tarea/<épica>-<n>`, con un PR hacia la rama de la épica.
- Skills: `planificar-epica`, `implementar-tarea`, `revisar-tarea` y `cerrar-epica`.
- La persona decide qué se construye, aprueba el plan y acepta el resultado. No lo hagas por ella.

## Reglas

1. Haz solo lo que pide la tarea. Lo demás que encuentres, anótalo en el PR.
2. Primero la prueba que falla, después el código que la arregla.
3. No desactives, borres ni debilites una prueba o una regla de lint para que pase una puerta.
   Si hace falta una excepción, la decide la persona: `docs/lenguaje.md`.
4. No escribas secretos en ficheros, commits ni registros. El repositorio es público.
5. No añadas dependencias sin explicar en el PR por qué hacen falta.
6. Tras tres intentos fallidos con el mismo problema, para y explica qué has probado.

## Zonas delicadas

Para y pide permiso antes de tocar:

- accesos y secretos
- migraciones de datos
- los `.feature` de `tests/aceptacion/`: los escribe la persona; tú solo escribes los pasos
- `.github/`, `.claude/`, `.gitleaks*` y la configuración de las puertas (lista en `docs/lenguaje.md`)

## Idioma

- Código e identificadores en inglés. Documentación, escenarios, commits y mensajes en español.
