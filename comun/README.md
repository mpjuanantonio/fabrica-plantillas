# NOMBRE-DEL-PROYECTO

Creado con la plantilla `NOMBRE-DE-PLANTILLA` de `fabrica-plantillas`, versión `VERSION-DE-PLANTILLA`.

- Qué es y para quién: `docs/producto.md`
- Comandos y puertas: `docs/lenguaje.md`
- Decisiones: `docs/decisiones/`
- Épicas: `docs/epicas/`

## Ramas

| Rama | Sale de | Entra en | Fusión |
| --- | --- | --- | --- |
| `main` | | | Solo por PR |
| `epica/<nombre>` | `main` | `main` | Merge, cuando la persona acepta la épica |
| `tarea/<épica>-<n>` | `epica/<nombre>` | `epica/<nombre>` | Squash |

GitHub exige `calidad` y `secretos` en verde para fusionar.
