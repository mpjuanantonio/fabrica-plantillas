import { defineConfig } from 'vitest/config';

export default defineConfig({
  test: {
    include: ['src/**/*.test.ts'],
    // Un `it.only` olvidado dejaría pruebas sin ejecutar: siempre es un fallo.
    allowOnly: false,
  },
});
