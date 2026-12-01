import type { HashDeSenha } from '../dominio/hash-de-senha.js';

/** Esqueleto: só o necessário para os testes rodarem (RED do PRE-1). */
export class ScryptHashDeSenha implements HashDeSenha {
  async gerar(_senha: string): Promise<string> {
    return '';
  }

  async conferir(_senha: string, _hash: string): Promise<boolean> {
    return false;
  }
}
