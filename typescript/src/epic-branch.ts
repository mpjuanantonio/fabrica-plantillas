/** EJEMPLO: bórralo con sus pruebas al empezar un proyecto. */
export function epicBranch(title: string): string {
  const slug = title
    .normalize('NFD')
    .replace(/\p{Diacritic}/gu, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');

  if (slug === '') throw new Error('El título de la épica no tiene letras ni números');
  return `epica/${slug}`;
}
