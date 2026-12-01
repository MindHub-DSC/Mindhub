import type { BuscaDeUsuarioPorEmail } from '../dominio/busca-de-usuario-por-email.js';
import type { EmissorDeCredencial } from '../dominio/emissor-de-credencial.js';
import type { HashDeSenha } from '../dominio/hash-de-senha.js';

export interface EntrarComEmailESenhaCommand {
  email: string;
  senha: string;
}

export interface ResultadoDoLogin {
  accessToken: string;
  usuario: { id: string; nome: string; email: string };
}

/** UC25 — Entrar com e-mail e senha. Esqueleto: só o necessário para os testes rodarem (RED da F01). */
export class EntrarComEmailESenha {
  constructor(
    private readonly usuarios: BuscaDeUsuarioPorEmail,
    private readonly hashDeSenha: HashDeSenha,
    private readonly emissor: EmissorDeCredencial,
  ) {}

  async executar(
    _comando: EntrarComEmailESenhaCommand,
  ): Promise<ResultadoDoLogin> {
    return { accessToken: '', usuario: { id: '', nome: '', email: '' } };
  }
}
