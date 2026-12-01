/** Porta do hash de senha (RN05, ADR-0006). */
export interface HashDeSenha {
  /** Gera o hash de uma senha (inclui o sal e os parâmetros). */
  gerar(senha: string): Promise<string>;
  /** Informa se a senha corresponde ao hash. Hash malformado dá false. */
  conferir(senha: string, hash: string): Promise<boolean>;
}

export const HASH_DE_SENHA = Symbol('HashDeSenha');
