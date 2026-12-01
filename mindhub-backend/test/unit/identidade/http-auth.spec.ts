import { StandardSchemaValidationPipe } from '@nestjs/common';
import type { INestApplication } from '@nestjs/common';
import { APP_PIPE } from '@nestjs/core';
import { Test } from '@nestjs/testing';
import request from 'supertest';
import type { App } from 'supertest/types.js';
import { EntrarComEmailESenha } from '../../../src/identidade/aplicacao/entrar-com-email-e-senha.js';
import { AuthController } from '../../../src/identidade/http/auth.controller.js';
import { criarCenarioDeLogin } from '../../support/cenario-de-login.js';

/** ADP-1 (não é fatia) — contrato HTTP de POST /auth/login, sem banco. */
describe('POST /auth/login (contrato HTTP, sem banco)', () => {
  let app: INestApplication<App>;

  async function subir(cenario: ReturnType<typeof criarCenarioDeLogin>) {
    const modulo = await Test.createTestingModule({
      controllers: [AuthController],
      providers: [
        { provide: EntrarComEmailESenha, useValue: cenario.servico },
        { provide: APP_PIPE, useClass: StandardSchemaValidationPipe },
      ],
    }).compile();
    app = modulo.createNestApplication<INestApplication<App>>();
    await app.init();
    return request(app.getHttpServer());
  }

  afterEach(async () => {
    await app?.close();
  });

  it('should answer 200 with the token and the user when the credentials are valid (RF01)', async () => {
    const cenario = criarCenarioDeLogin();
    const ana = cenario.cadastrar({
      email: 'ana@example.com',
      senha: 'senha-correta-1',
    });
    const http = await subir(cenario);

    const resposta = await http
      .post('/auth/login')
      .send({ email: 'ana@example.com', senha: 'senha-correta-1' });

    expect(resposta.status).toBe(200);
    expect(resposta.body).toEqual({
      accessToken: `token-de:${ana.id}`,
      usuario: { id: ana.id, nome: 'Ana', email: 'ana@example.com' },
    });
  });

  it('should answer 401 with the same body for a wrong password and an unknown email (RN01)', async () => {
    const cenario = criarCenarioDeLogin();
    cenario.cadastrar({ email: 'ana@example.com', senha: 'senha-correta-1' });
    const http = await subir(cenario);

    const senhaErrada = await http
      .post('/auth/login')
      .send({ email: 'ana@example.com', senha: 'senha-errada-2' });
    const desconhecido = await http
      .post('/auth/login')
      .send({ email: 'ninguem@example.com', senha: 'senha-errada-2' });

    expect(senhaErrada.status).toBe(401);
    expect(desconhecido.status).toBe(401);
    expect(desconhecido.body).toEqual(senhaErrada.body);
    expect(senhaErrada.body).toEqual({
      statusCode: 401,
      message: 'E-mail ou senha inválidos.',
    });
  });

  it.each([
    ['campo vazio', { email: '', senha: 'senha-1' }],
    [
      'campo acima do limite',
      { email: 'ana@example.com', senha: 'x'.repeat(129) },
    ],
    [
      'chave extra',
      { email: 'ana@example.com', senha: 'senha-1', papel: 'ADMIN' },
    ],
    ['senha ausente', { email: 'ana@example.com' }],
    ['tipo errado', { email: 'ana@example.com', senha: 12345678 }],
  ])('should answer 400 for %s (RF02)', async (_caso, corpo) => {
    const cenario = criarCenarioDeLogin();
    const http = await subir(cenario);

    const resposta = await http.post('/auth/login').send(corpo);

    expect(resposta.status).toBe(400);
    expect(cenario.buscas).toEqual([]);
  });

  it('should answer 503 without the cause when the lookup fails (RN04)', async () => {
    const cenario = criarCenarioDeLogin({
      falhaNaBusca: new Error(
        'connect ECONNREFUSED 10.0.0.5:5432 senha=segredo',
      ),
    });
    const http = await subir(cenario);

    const resposta = await http
      .post('/auth/login')
      .send({ email: 'ana@example.com', senha: 'senha-correta-1' });

    expect(resposta.status).toBe(503);
    expect(JSON.stringify(resposta.body)).not.toMatch(
      /ECONNREFUSED|segredo|10\.0\.0\.5/,
    );
  });
});
