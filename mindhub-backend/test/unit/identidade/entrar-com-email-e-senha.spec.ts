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
});
