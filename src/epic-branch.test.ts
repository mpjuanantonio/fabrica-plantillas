import { describe, expect, it } from 'vitest';
import { epicBranch } from './epic-branch.ts';

describe('epicBranch', () => {
  it('quita tildes, símbolos y espacios sobrantes', () => {
    expect(epicBranch('  ¿Página de estado? ')).toBe('epica/pagina-de-estado');
  });

  it('rechaza un título sin letras ni números', () => {
    expect(() => epicBranch('¿?')).toThrow('no tiene letras ni números');
  });
});
