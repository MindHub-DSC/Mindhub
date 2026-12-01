import { CadastrarUsuario } from '../../../src/identidade/aplicacao/cadastrar-usuario.js';
import type { HashDeSenha } from '../../../src/identidade/dominio/hash-de-senha.js';
import type { Usuario } from '../../../src/identidade/dominio/usuario.js';
import type { UsuariosRepositorio } from '../../../src/identidade/dominio/usuarios.repositorio.js';
import { criarUsuarioSchema } from '../../../src/identidade/http/criar-usuario.dto.js';

/** PRE-1 (não é fatia) — RF03 e RN05: senha obrigatória, guardada só como hash. */
describe('Cadastrar usuário com senha (PRE-1)', () => {
  const hasher: HashDeSenha = {
    gerar: async (senha) => `hash-de(${senha.length})`,
    conferir: async () => true,
  };

  function repositorioEmMemoria() {
    const gravados: Usuario[] = [];
    const repo: UsuariosRepositorio = {
      adicionar: async (u) => {
        gravados.push(u);
      },
      existe: async () => false,
    };
    return { repo, gravados };
  }

  it('should store only the hash of the password when the user signs up (RN05)', async () => {
    const { repo, gravados } = repositorioEmMemoria();
    const servico = new CadastrarUsuario(repo, hasher);

    const usuario = await servico.executar({
      nome: 'Ana',
      email: 'ana@example.com',
      senha: 'senha-secreta-1',
    });

    expect(gravados).toHaveLength(1);
    expect(gravados[0]?.senhaHash).toBe('hash-de(15)');
    expect(JSON.stringify(usuario)).not.toContain('senha-secreta-1');
  });

  it.each([
    ['sem senha', { nome: 'Ana', email: 'ana@example.com' }],
    [
      'senha curta',
      { nome: 'Ana', email: 'ana@example.com', senha: '1234567' },
    ],
    [
      'senha longa',
      { nome: 'Ana', email: 'ana@example.com', senha: 'x'.repeat(129) },
    ],
  ])('should reject the signup %s (P2)', (_nome, dados) => {
    expect(criarUsuarioSchema.safeParse(dados).success).toBe(false);
  });

  it('should accept a password with 8 to 128 characters (P2)', () => {
    for (const senha of ['12345678', 'x'.repeat(128)]) {
      expect(
        criarUsuarioSchema.safeParse({
          nome: 'Ana',
          email: 'ana@example.com',
          senha,
        }).success,
      ).toBe(true);
    }
  });
});
