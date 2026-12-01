import { DadosDeLoginInvalidos } from '../../../src/identidade/dominio/erros-de-login.js';
import { criarCenarioDeLogin } from '../../support/cenario-de-login.js';

/** UC25 — Entrar com e-mail e senha (núcleo, repositório em memória). */
describe('UC25 — Entrar com e-mail e senha', () => {
  // F01
  it('should return the access token and the user when credentials are valid (CA01)', async () => {
    const cenario = criarCenarioDeLogin();
    const ana = cenario.cadastrar({
      email: 'ana@example.com',
      senha: 'senha-correta-1',
    });

    const resultado = await cenario.servico.executar({
      email: 'ana@example.com',
      senha: 'senha-correta-1',
    });

    expect(resultado).toEqual({
      accessToken: `token-de:${ana.id}`,
      usuario: { id: ana.id, nome: 'Ana', email: 'ana@example.com' },
    });
    expect(JSON.stringify(resultado)).not.toContain('senha');
    expect(JSON.stringify(resultado)).not.toContain('hash-de');
  });

  // F02
  it.each([
    ['e-mail vazio', '', 'senha-correta-1'],
    ['e-mail só com espaços', '   ', 'senha-correta-1'],
    ['senha vazia', 'ana@example.com', ''],
  ])(
    'should reject the login when a field is empty (CA02): %s',
    async (_caso, email, senha) => {
      const cenario = criarCenarioDeLogin();
      cenario.cadastrar({ email: 'ana@example.com', senha: 'senha-correta-1' });

      await expect(
        cenario.servico.executar({ email, senha }),
      ).rejects.toBeInstanceOf(DadosDeLoginInvalidos);

      expect(cenario.buscas).toEqual([]);
      expect(cenario.hash.conferidos).toEqual([]);
      expect(cenario.emitidos).toEqual([]);
    },
  );
});
