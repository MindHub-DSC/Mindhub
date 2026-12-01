import type { HashDeSenha } from '../dominio/hash-de-senha.js';
import { Usuario } from '../dominio/usuario.js';
import type { UsuariosRepositorio } from '../dominio/usuarios.repositorio.js';

export interface CadastrarUsuarioCommand {
  nome: string;
  email: string;
  senha: string;
}

/**
 * UC01 — Cadastrar Usuário. Coordena criação e registro.
 * A senha vira hash antes de chegar ao domínio (RN05).
 * A unicidade do email é garantida pelo repositório (restrição única no
 * banco), que sinaliza EmailJaCadastrado; a tradução para HTTP fica na fronteira.
 */
export class CadastrarUsuario {
  constructor(
    private readonly usuarios: UsuariosRepositorio,
    private readonly hashDeSenha: HashDeSenha,
  ) {}

  async executar(comando: CadastrarUsuarioCommand): Promise<Usuario> {
    const senhaHash = await this.hashDeSenha.gerar(comando.senha);
    const usuario = Usuario.cadastrar({
      nome: comando.nome,
      email: comando.email,
      senhaHash,
    });
    await this.usuarios.adicionar(usuario);
    return usuario;
  }
}
