import { EntrarComEmailESenha } from '../../src/identidade/aplicacao/entrar-com-email-e-senha.js';
import type { BuscaDeUsuarioPorEmail } from '../../src/identidade/dominio/busca-de-usuario-por-email.js';
import type { EmissorDeCredencial } from '../../src/identidade/dominio/emissor-de-credencial.js';
import type { HashDeSenha } from '../../src/identidade/dominio/hash-de-senha.js';
import { Usuario } from '../../src/identidade/dominio/usuario.js';

/** Hash de mentira, determinístico, só para os testes do UC25 em memória. */
export class HashDeTeste implements HashDeSenha {
  readonly gerados: string[] = [];
  readonly conferidos: Array<{ senha: string; hash: string }> = [];

  async gerar(senha: string): Promise<string> {
    this.gerados.push(senha);
    return `hash-de:${senha}`;
  }

  async conferir(senha: string, hash: string): Promise<boolean> {
    this.conferidos.push({ senha, hash });
    return hash === `hash-de:${senha}`;
  }
}

/** Monta o serviço de login com usuários em memória e dublês observáveis. */
export function criarCenarioDeLogin(opcoes?: { falhaNaBusca?: Error }) {
  const usuarios = new Map<string, Usuario>();
  const buscas: string[] = [];
  const hash = new HashDeTeste();
  const emitidos: string[] = [];

  const busca: BuscaDeUsuarioPorEmail = {
    buscarPorEmail: async (email) => {
      buscas.push(email);
      if (opcoes?.falhaNaBusca) throw opcoes.falhaNaBusca;
      return usuarios.get(email) ?? null;
    },
  };
  const emissor: EmissorDeCredencial = opcoes?.emissor ?? {
    emitir: async (usuarioId) => {
      emitidos.push(usuarioId);
      return `token-de:${usuarioId}`;
    },
  };

  return {
    servico: new EntrarComEmailESenha(busca, hash, emissor),
    hash,
    buscas,
    emitidos,
    cadastrar(dados: { nome?: string; email: string; senha: string }) {
      const usuario = Usuario.reconstituir({
        id: crypto.randomUUID(),
        nome: dados.nome ?? 'Ana',
        email: dados.email,
        senhaHash: `hash-de:${dados.senha}`,
      });
      usuarios.set(usuario.email, usuario);
      return usuario;
    },
  };
}
