export default {
  // Un paso pendiente no rompe la puerta: es de una tarea de la épica que aún no se ha hecho.
  // En main sí la rompe, con `npm run aceptacion:completa`.
  strict: false,
  language: 'es',
  paths: ['tests/aceptacion/**/*.feature'],
  import: ['tests/aceptacion/pasos/**/*.ts'],
};
