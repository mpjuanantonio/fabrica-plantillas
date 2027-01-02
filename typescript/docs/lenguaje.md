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
| Sin pendientes | Ningún escenario a medias. Solo se exige en `main` | `npm run aceptacion:completa` |

## Escenarios de tareas sin hacer

La épica nace con todos sus escenarios. Los pasos que aún no tienen código devuelven `'pending'`, y cada
tarea cambia los suyos por la comprobación de verdad. Un paso sin escribir rompe la puerta siempre; uno
pendiente, solo en `main`.

## Desactivar una prueba

Está prohibido, pero puede hacer falta: por ejemplo, si falla por algo ajeno y bloquea un arreglo urgente.
Lo decide la persona y siempre lleva motivo y fecha. Un agente lo propone y espera.

- **Una prueba:** la excepción va justo encima, solo para esa línea. Al quitar el `skip`, el lint obliga a
  borrar también el comentario.

  ```ts
  // eslint-disable-next-line no-restricted-syntax -- MOTIVO. Hasta AAAA-MM-DD
  it.skip('calcula el total', () => {
  ```

- **Un escenario:** la persona lo comenta con `#` en su `.feature`, con el motivo y la fecha encima.
- **Ver las que hay:** `grep -rnE "no-restricted-syntax --|# .*Hasta" src tests`

No se quita la regla de `eslint.config.js` ni la puerta entera: eso las desactivaría todas.

## Configuración de las puertas (zona delicada)

`eslint.config.js`, `tsconfig.json`, `vitest.config.ts`, `cucumber.js`, `.prettierrc.json`,
`.prettierignore`, `.npmrc` y los scripts de `package.json`.

## Estilo

- Node ejecuta TypeScript sin compilar: los imports llevan `.ts` y no se usan `enum` ni `namespace`.

## Ejemplo que hay que borrar

`src/epic-branch*`, `tests/aceptacion/ejemplo.feature` y `tests/aceptacion/pasos/ejemplo.ts`. Va en el
mismo PR que las primeras pruebas propias, porque Vitest falla si no hay ninguna.
