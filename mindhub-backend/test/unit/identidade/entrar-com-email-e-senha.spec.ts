import {
  ConsultaIndisponivel,
  CredenciaisInvalidas,
  DadosDeLoginInvalidos,
} from '../../../src/identidade/dominio/erros-de-login.js';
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

  // F03
  it.each([
    ['e-mail com 255 caracteres', `${'a'.repeat(243)}@example.com`, 'senha-1'],
    ['senha com 129 caracteres', 'ana@example.com', 'x'.repeat(129)],
  ])(
    'should reject the login when a field exceeds the limit (CA03): %s',
    async (_caso, email, senha) => {
      const cenario = criarCenarioDeLogin();
      cenario.cadastrar({ email: 'ana@example.com', senha: 'senha-1' });

      await expect(
        cenario.servico.executar({ email, senha }),
      ).rejects.toBeInstanceOf(DadosDeLoginInvalidos);

      expect(cenario.buscas).toEqual([]);
      expect(cenario.hash.conferidos).toEqual([]);
    },
  );

  // F03, caracterização: o limite é inclusivo (254 e 128 ainda passam)
  it('should accept the login when the fields are exactly at the limit (CA03, characterization)', async () => {
    const cenario = criarCenarioDeLogin();
    const email = `${'a'.repeat(242)}@example.com`;
    const senha = 'x'.repeat(128);
    expect(email).toHaveLength(254);
    const pessoa = cenario.cadastrar({ email, senha });

    const resultado = await cenario.servico.executar({ email, senha });

    expect(resultado.usuario.id).toBe(pessoa.id);
  });

  // F04
  it('should reject the login when the password is wrong (CA04)', async () => {
    const cenario = criarCenarioDeLogin();
    const ana = cenario.cadastrar({
      email: 'ana@example.com',
      senha: 'senha-correta-1',
    });

    await expect(
      cenario.servico.executar({
        email: 'ana@example.com',
        senha: 'senha-errada-2',
      }),
    ).rejects.toBeInstanceOf(CredenciaisInvalidas);

    expect(cenario.hash.conferidos).toEqual([
      { senha: 'senha-errada-2', hash: ana.senhaHash },
    ]);
    expect(cenario.emitidos).toEqual([]);
  });

  // F05
  it('should reject with the same error when the email is unknown (CA05)', async () => {
    const cenario = criarCenarioDeLogin();
    cenario.cadastrar({ email: 'ana@example.com', senha: 'senha-correta-1' });

    const porSenhaErrada = await cenario.servico
      .executar({ email: 'ana@example.com', senha: 'senha-errada-2' })
      .catch((erro: unknown) => erro);
    cenario.hash.conferidos.length = 0;
    const porEmailInexistente = await cenario.servico
      .executar({ email: 'ninguem@example.com', senha: 'qualquer-senha-3' })
      .catch((erro: unknown) => erro);

    expect(porEmailInexistente).toBeInstanceOf(CredenciaisInvalidas);
    expect((porEmailInexistente as Error).message).toBe(
      (porSenhaErrada as Error).message,
    );
    expect((porEmailInexistente as Error).name).toBe(
      (porSenhaErrada as Error).name,
    );
    // RN02: uma senha é conferida mesmo sem usuário, para não revelar pelo tempo.
    expect(cenario.hash.conferidos).toHaveLength(1);
    expect(cenario.hash.conferidos[0]?.senha).toBe('qualquer-senha-3');
    expect(cenario.emitidos).toEqual([]);
  });

  // F06
  it('should accept the login when the email has uppercase or spaces (CA06)', async () => {
    const cenario = criarCenarioDeLogin();
    const ana = cenario.cadastrar({
      email: 'ana@example.com',
      senha: 'senha-correta-1',
    });

    const resultado = await cenario.servico.executar({
      email: '  ANA@Example.COM  ',
      senha: 'senha-correta-1',
    });

    expect(cenario.buscas).toEqual(['ana@example.com']);
    // A resposta traz o e-mail cadastrado, não o digitado.
    expect(resultado.usuario).toEqual({
      id: ana.id,
      nome: 'Ana',
      email: 'ana@example.com',
    });
  });

  // F07
  it('should report a failure without the cause when the lookup fails (CA07)', async () => {
    const causa = new Error('connect ECONNREFUSED 10.0.0.5:5432 senha=segredo');
    const cenario = criarCenarioDeLogin({ falhaNaBusca: causa });

    const erro = await cenario.servico
      .executar({ email: 'ana@example.com', senha: 'senha-correta-1' })
      .catch((e: unknown) => e);

    expect(erro).toBeInstanceOf(ConsultaIndisponivel);
    const mensagem = (erro as Error).message;
    expect(mensagem).not.toContain('ECONNREFUSED');
    expect(mensagem).not.toContain('segredo');
    expect(mensagem).not.toContain('ana@example.com');
    expect((erro as Error).cause).toBe(causa);
    expect(cenario.hash.conferidos).toEqual([]);
    expect(cenario.emitidos).toEqual([]);
  });
});
