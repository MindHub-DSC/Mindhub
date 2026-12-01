import { randomUUID } from 'node:crypto';
import type { INestApplication } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import request from 'supertest';
import type { App } from 'supertest/types.js';
import type { DataSource } from 'typeorm';
import { iniciarAppDeTeste } from '../support/app-de-teste.js';
import { limparDadosDosUsuarios } from '../support/limpeza.js';

/** UC25 — POST /auth/login de ponta a ponta, com o PostgreSQL de testes. */
describe('UC25 — Entrar com e-mail e senha (E2E, PostgreSQL)', () => {
  let app: INestApplication<App>;
  let banco: DataSource;
  const usuariosDoTeste: string[] = [];

  beforeAll(async () => {
    ({ app, banco } = await iniciarAppDeTeste());
  });

  afterEach(async () => {
    await limparDadosDosUsuarios(banco, usuariosDoTeste.splice(0));
  });

  afterAll(async () => {
    await app.close();
  });

  async function cadastrar(email: string, senha: string): Promise<string> {
    const resposta = await request(app.getHttpServer())
      .post('/usuarios')
      .send({ nome: 'Ana', email, senha })
      .expect(201);
    usuariosDoTeste.push(resposta.body.id);
    return resposta.body.id;
  }

  const login = (corpo: object) =>
    request(app.getHttpServer()).post('/auth/login').send(corpo);

  it('should log in with the registered credentials and return a verifiable token (CA01)', async () => {
    const email = `login-${randomUUID()}@exemplo.test`;
    const senha = `senha-${randomUUID()}`;
    const id = await cadastrar(email, senha);

    const resposta = await login({ email: `  ${email.toUpperCase()}  `, senha });

    expect(resposta.status).toBe(200);
    expect(resposta.body.usuario).toEqual({ id, nome: 'Ana', email });
    const verificador = new JwtService({ secret: process.env.JWT_SECRET });
    const conteudo = await verificador.verifyAsync<{ sub: string }>(
      resposta.body.accessToken,
    );
    expect(conteudo.sub).toBe(id);
    expect(JSON.stringify(resposta.body)).not.toMatch(/scrypt|senha/);
  });

  it('should refuse a wrong password and an unknown email with the same 401 (RN01)', async () => {
    const email = `login-${randomUUID()}@exemplo.test`;
    await cadastrar(email, 'senha-correta-1');

    const senhaErrada = await login({ email, senha: 'senha-errada-2' });
    const desconhecido = await login({
      email: `nao-existe-${randomUUID()}@exemplo.test`,
      senha: 'senha-errada-2',
    });

    expect(senhaErrada.status).toBe(401);
    expect(desconhecido.status).toBe(401);
    expect(desconhecido.body).toEqual(senhaErrada.body);
  });

  it('should refuse a user registered before the password existed (RN06)', async () => {
    const id = randomUUID();
    const email = `antigo-${randomUUID()}@exemplo.test`;
    await banco.query(
      'INSERT INTO identidade.usuarios (id, nome, email) VALUES ($1, $2, $3)',
      [id, 'Antigo', email],
    );
    usuariosDoTeste.push(id);

    const resposta = await login({ email, senha: 'qualquer-senha-1' });

    expect(resposta.status).toBe(401);
  });
});
