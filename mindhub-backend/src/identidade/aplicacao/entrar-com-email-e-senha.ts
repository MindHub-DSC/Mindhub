import { randomUUID } from 'node:crypto';
import type { BuscaDeUsuarioPorEmail } from '../dominio/busca-de-usuario-por-email.js';
import type { EmissorDeCredencial } from '../dominio/emissor-de-credencial.js';
import {
  ConsultaIndisponivel,
  CredenciaisInvalidas,
  DadosDeLoginInvalidos,
} from '../dominio/erros-de-login.js';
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
  /** Hash de uma senha qualquer, para conferir algo quando o e-mail não existe (RN02). */
  private hashFicticio?: Promise<string>;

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
    // RN03: a mesma normalização do cadastro (trim e minúsculas).
    const email = comando.email.trim().toLowerCase();
    let usuario;
    try {
      usuario = await this.usuarios.buscarPorEmail(email);
    } catch (erro) {
      // RN04: nada da causa vai na mensagem; ela fica em `cause` para o log.
      throw new ConsultaIndisponivel({ cause: erro });
    }
    if (usuario === null) {
      this.hashFicticio ??= this.hashDeSenha.gerar(randomUUID());
      await this.hashDeSenha.conferir(comando.senha, await this.hashFicticio);
      throw new CredenciaisInvalidas();
    }
    const confere = await this.hashDeSenha.conferir(
      comando.senha,
      usuario.senhaHash ?? '',
    );
    if (!confere) {
      throw new CredenciaisInvalidas();
    }
    const accessToken = await this.emissor.emitir(usuario.id);
    return {
      accessToken,
      usuario: { id: usuario.id, nome: usuario.nome, email: usuario.email },
    };
  }
}
