# fabrica-plantilla

Punto de partida de los proyectos de la fábrica: TypeScript, puertas de calidad y skills para
trabajar por épicas.

## Uso diario

Requisito: Node 24.

```bash
npm ci
```

```bash
npm run puertas
```

| Puerta | Qué comprueba | Comando |
| --- | --- | --- |
| Tipos | TypeScript estricto | `npm run tipos` |
| Lint | ESLint sin avisos y formato de Prettier | `npm run lint` |
| Tests | Vitest, en `src/**/*.test.ts` | `npm run test` |
| Aceptación | Escenarios de `tests/aceptacion`, en español | `npm run aceptacion` |
| Secretos | gitleaks, en el historial y en los ficheros | Solo en GitHub |

GitHub las repite en cada PR como `calidad` y `secretos`. Sin las dos en verde no se puede fusionar.

## Ramas

| Rama | Sale de | Entra en | Fusión |
| --- | --- | --- | --- |
| `main` | | | Solo por PR |
| `epica/<nombre>` | `main` | `main` | Merge, cuando la persona acepta la épica |
| `tarea/<épica>-<n>` | `epica/<nombre>` | `epica/<nombre>` | Squash |

## Crear un proyecto

GitHub copia los ficheros de la plantilla, pero **no** las reglas de rama ni los ajustes.

1. Pulsar **Use this template › Create a new repository**, público.
2. En **Settings › Rules › Rulesets › New ruleset › Import a ruleset**, importar
   `.github/rulesets/main.json` y después `.github/rulesets/epicas.json`.
3. En **Settings › Advanced Security**, comprobar que **Push protection** está activada.
4. En **Settings › General**, activar **Automatically delete head branches**.
5. Cambiar el nombre en `package.json` y en `CLAUDE.md`, y rellenar `docs/producto.md`.
6. Borrar el ejemplo: `src/epic-branch*`, `tests/aceptacion/ejemplo.feature` y sus pasos.
   Tiene que ir en el mismo PR que las primeras pruebas propias, porque Vitest falla si no hay ninguna.
