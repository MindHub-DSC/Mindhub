import { StandardSchemaValidationPipe } from '@nestjs/common';
import type { INestApplication } from '@nestjs/common';
import { APP_PIPE } from '@nestjs/core';
import { Test } from '@nestjs/testing';
import request from 'supertest';
import type { App } from 'supertest/types.js';
import { afterEach, vi } from 'vitest';
import { configurarApp } from '../../../src/configurar-app.js';
import { EntrarComEmailESenha } from '../../../src/identidade/aplicacao/entrar-com-email-e-senha.js';
import { AuthController } from '../../../src/identidade/http/auth.controller.js';
import { criarCenarioDeLogin } from '../../support/cenario-de-login.js';

/** ADP-2 (não é fatia) — a tela, em outra origem, consegue chamar a API (CORS). */
describe('CORS da API (ADP-2)', () => {
  let app: INestApplication<App>;

  async function subir() {
    const cenario = criarCenarioDeLogin();
    cenario.cadastrar({ email: 'ana@example.com', senha: 'senha-correta-1' });
    const modulo = await Test.createTestingModule({
      controllers: [AuthController],
      providers: [
        { provide: EntrarComEmailESenha, useValue: cenario.servico },
        { provide: APP_PIPE, useClass: StandardSchemaValidationPipe },
      ],
    }).compile();
    app = modulo.createNestApplication<INestApplication<App>>();
    configurarApp(app);
    await app.init();
    return request(app.getHttpServer());
  }

  afterEach(async () => {
    vi.unstubAllEnvs();
    await app?.close();
  });

  const preVoo = (http: ReturnType<typeof request>, origem: string) =>
    http
      .options('/auth/login')
      .set('Origin', origem)
      .set('Access-Control-Request-Method', 'POST')
      .set('Access-Control-Request-Headers', 'content-type');

  it('should answer the preflight for the default frontend origin (ADP-2)', async () => {
    const http = await subir();

    const resposta = await preVoo(http, 'http://localhost:5173');

    expect(resposta.status).toBe(204);
    expect(resposta.headers['access-control-allow-origin']).toBe(
      'http://localhost:5173',
    );
    expect(resposta.headers['access-control-allow-methods']).toMatch(/POST/);
    expect(resposta.headers['access-control-allow-headers']).toMatch(
      /content-type/i,
    );
  });

  it('should send the CORS header on the login itself (ADP-2)', async () => {
    const http = await subir();

    const resposta = await http
      .post('/auth/login')
      .set('Origin', 'http://localhost:5173')
      .send({ email: 'ana@example.com', senha: 'senha-correta-1' });

    expect(resposta.status).toBe(200);
    expect(resposta.headers['access-control-allow-origin']).toBe(
      'http://localhost:5173',
    );
  });

  it('should not allow an origin that is not configured (ADP-2)', async () => {
    const http = await subir();

    const resposta = await preVoo(http, 'http://site-de-terceiros.example');

    expect(resposta.headers['access-control-allow-origin']).toBeUndefined();
  });

  it('should read the allowed origins from CORS_ORIGINS (ADP-2)', async () => {
    vi.stubEnv(
      'CORS_ORIGINS',
      'http://app.exemplo.test, http://outro.exemplo.test',
    );
    const http = await subir();

    const permitida = await preVoo(http, 'http://outro.exemplo.test');
    const padraoSubstituido = await preVoo(http, 'http://localhost:5173');

    expect(permitida.headers['access-control-allow-origin']).toBe(
      'http://outro.exemplo.test',
    );
    expect(
      padraoSubstituido.headers['access-control-allow-origin'],
    ).toBeUndefined();
  });
});
