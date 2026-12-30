import assert from 'node:assert/strict';
import { Given, Then, When } from '@cucumber/cucumber';
import { epicBranch } from '../../../src/epic-branch.ts';

interface Contexto {
  titulo: string;
  rama: string;
}

Given('que la épica se titula {string}', function (this: Contexto, titulo: string) {
  this.titulo = titulo;
});

When('pido el nombre de su rama', function (this: Contexto) {
  this.rama = epicBranch(this.titulo);
});

Then('la rama es {string}', function (this: Contexto, esperada: string) {
  assert.equal(this.rama, esperada);
});
