import js from '@eslint/js';
import { defineConfig } from 'eslint/config';
import tseslint from 'typescript-eslint';

const message = 'No se desactivan pruebas. La excepción la decide la persona: docs/lenguaje.md.';

export default defineConfig(
  { ignores: ['dist/', 'coverage/'] },
  js.configs.recommended,
  {
    files: ['**/*.ts'],
    extends: [tseslint.configs.strictTypeChecked],
    languageOptions: {
      parserOptions: { projectService: true, tsconfigRootDir: import.meta.dirname },
    },
  },
  {
    files: ['**/*.test.ts'],
    rules: {
      'no-restricted-syntax': [
        'error',
        { selector: 'MemberExpression[property.name=/^(skip|skipIf|runIf|todo|fails)$/]', message },
        {
          selector:
            'CallExpression[callee.name=/^(describe|suite|it|test)$/] > ObjectExpression > Property[key.name=/^(skip|todo|fails)$/]',
          message,
        },
      ],
    },
  },
  {
    files: ['tests/aceptacion/pasos/**/*.ts'],
    rules: {
      'no-restricted-syntax': ['error', { selector: "Literal[value='skipped']", message }],
    },
  },
);
