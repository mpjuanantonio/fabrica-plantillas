# 0001. TypeScript y puertas de la plantilla

Fecha: 2026-12-30 · Estado: aceptada

## Contexto

Los agentes trabajan en un contenedor con Node 24, 2 GB por programador y salida solo a GitHub y npm.

## Decisión

TypeScript sobre Node 24, con `tsc`, ESLint, Prettier, Vitest y Cucumber en español. Los secretos se
buscan con gitleaks en GitHub Actions.

## Alternativas descartadas

- **Java con Spring Boot:** obliga a ampliar la imagen y el proxy, y consume más memoria por agente.
- **Python:** también obliga a ampliar la imagen y el proxy.

## Consecuencias

- TypeScript se queda en 6.0: `typescript-eslint` 8.79 todavía no admite la 7.
- Las dependencias van con versión exacta y sin ejecutar scripts de instalación (`.npmrc`).
