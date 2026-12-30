# TypeScript sobre Node 24

## Comandos

- `npm ci`: instala las versiones exactas del lockfile
- `npm run puertas`: tipos, lint, tests y escenarios. Pásalo antes de cada commit
- `npm run formato`: corrige el formato

| Puerta | Qué comprueba | Comando |
| --- | --- | --- |
| Tipos | TypeScript estricto | `npm run tipos` |
| Lint | ESLint sin avisos y formato de Prettier | `npm run lint` |
| Tests | Vitest, en `src/**/*.test.ts` | `npm run test` |
| Aceptación | Cucumber, en `tests/aceptacion` | `npm run aceptacion` |

## Configuración de las puertas (zona delicada)

`eslint.config.js`, `tsconfig.json`, `vitest.config.ts`, `cucumber.js`, `.prettierrc.json`,
`.prettierignore`, `.npmrc` y los scripts de `package.json`.

## Estilo

- Node ejecuta TypeScript sin compilar: los imports llevan `.ts` y no se usan `enum` ni `namespace`.

## Ejemplo que hay que borrar

`src/epic-branch*`, `tests/aceptacion/ejemplo.feature` y `tests/aceptacion/pasos/ejemplo.ts`. Va en el
mismo PR que las primeras pruebas propias, porque Vitest falla si no hay ninguna.
