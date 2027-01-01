# fabrica-plantillas

Plantillas para los proyectos de la fábrica. Cada proyecto junta `comun/` con la plantilla de su lenguaje.

| Carpeta | Contenido |
| --- | --- |
| `comun/` | Reglas y skills para los agentes, documentos, reglas de rama y búsqueda de secretos |
| `typescript/` | TypeScript sobre Node 24: tipos, lint, tests y escenarios |

Un proyecto es una copia: los que ya existen no reciben los cambios posteriores. Su `README.md` dice con
qué versión se creó.

## Crear un proyecto

1. Generarlo en una carpeta nueva, que le da el nombre:

   ```bash
   ./nuevo-proyecto typescript ../mi-proyecto
   ```

2. Crear en GitHub un repositorio público vacío con ese nombre y subir `main`.
3. En **Settings › Rules › Rulesets › New ruleset › Import a ruleset**, importar
   `main.json`, `epicas.json` y `aprobacion.json` de `.github/rulesets`. Va después del primer push,
   porque a partir de ahí `main` solo admite PR.
4. En **Settings › Advanced Security**, comprobar que **Push protection** está activada.
5. En **Settings › General**, activar **Automatically delete head branches**.
6. Rellenar `docs/producto.md` y borrar el ejemplo que indica `docs/lenguaje.md`.

## Quién puede fusionar

| Regla | Dónde | Qué exige | Excepciones |
| --- | --- | --- | --- |
| `main` | `main` | PR con `calidad` y `secretos` en verde | Nadie |
| `epicas` | `epica/*` | PR con `calidad` y `secretos` en verde | Nadie |
| `aprobacion` | `main` | Una aprobación | El dueño, en un PR |

La aprobación va en una regla aparte porque GitHub no deja aprobar los PR propios. El dueño puede
fusionar los suyos, pero las puertas también le obligan a él. Los agentes necesitan siempre su aprobación.

## Añadir una plantilla

Se hace con el primer proyecto que la necesite, no antes. Tiene que incluir:

- `.github/workflows/calidad.yml`, con un trabajo llamado `calidad`
- `docs/lenguaje.md`, con los comandos, la configuración delicada y el ejemplo que hay que borrar
- `.gitignore`, solo con lo propio del lenguaje
- escenarios en `tests/aceptacion/`

Ningún otro fichero puede repetirse en `comun/`. Además, hay que:

- añadir su trabajo en `.github/workflows/calidad.yml`
- comprobar que la imagen de los agentes trae el lenguaje y que el proxy permite su registro de paquetes
