import { EsquemaInicialIdentidadeOferta1794334070122 } from './migrations/1794334070122-EsquemaInicialIdentidadeOferta.js';
import { SenhaHashDoUsuario1796000000000 } from './migrations/1796000000000-SenhaHashDoUsuario.js';

/**
 * Migrations registradas explicitamente (em vez de um glob de arquivos):
 * funciona igual no código compilado (CLI e start:prod) e no Vitest.
 * Ao gerar uma nova migration, acrescente a classe aqui, em ordem.
 */
export const MIGRACOES = [
  EsquemaInicialIdentidadeOferta1794334070122,
  SenhaHashDoUsuario1796000000000,
];
