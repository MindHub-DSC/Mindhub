import type { BuscaDeUsuarioPorEmail } from '../dominio/busca-de-usuario-por-email.js';
import type { EmissorDeCredencial } from '../dominio/emissor-de-credencial.js';
import { DadosDeLoginInvalidos } from '../dominio/erros-de-login.js';
import type { HashDeSenha } from '../dominio/hash-de-senha.js';

export interface EntrarComEmailESenhaCommand {
  email: string;
  senha: string;
}

export interface ResultadoDoLogin {
  accessToken: string;
  usuario: { id: string; nome: string; email: string };
}

const LIMITE_DO_EMAIL = 254;
const LIMITE_DA_SENHA = 128;

/** UC25 — Entrar com e-mail e senha. */
export class EntrarComEmailESenha {
  constructor(
    private readonly usuarios: BuscaDeUsuarioPorEmail,
    private readonly hashDeSenha: HashDeSenha,
    private readonly emissor: EmissorDeCredencial,
  ) {}

  async executar(
    comando: EntrarComEmailESenhaCommand,
  ): Promise<ResultadoDoLogin> {
    if (
      comando.email.trim() === '' ||
      comando.senha === '' ||
      comando.email.trim().length > LIMITE_DO_EMAIL ||
      comando.senha.length > LIMITE_DA_SENHA
    ) {
      throw new DadosDeLoginInvalidos();
    }
    const usuario = await this.usuarios.buscarPorEmail(comando.email);
    const accessToken = await this.emissor.emitir(usuario!.id);
    return {
      accessToken,
      usuario: { id: usuario!.id, nome: usuario!.nome, email: usuario!.email },
    };
  }
}
