import { randomUUID } from 'node:crypto';
import type { INestApplication } from '@nestjs/common';
import request from 'supertest';
import type { App } from 'supertest/types.js';
import type { DataSource } from 'typeorm';
import { iniciarAppDeTeste } from '../support/app-de-teste.js';
import { limparDadosDosUsuarios } from '../support/limpeza.js';

/**
 * UC04 (recorte "listar Serviços") de ponta a ponta: UC01 cria o usuário, UC02
 * o perfil, UC03 publica e GET /servicos lista, no PostgreSQL de testes.
 */
describe('UC04 — Listar Serviços (E2E, jornada UC01 → UC02 → UC03 → UC04)', () => {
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

  async function prepararEspecialista(): Promise<string> {
    const usuario = await request(app.getHttpServer())
      .post('/usuarios')
      .send({ nome: 'Ana', email: `e2e-${randomUUID()}@exemplo.test` })
      .expect(201);
    usuariosDoTeste.push(usuario.body.id);
    await request(app.getHttpServer())
      .post('/especialistas')
      .send({
        usuarioId: usuario.body.id,
        descricao: 'Consultora de produto',
        especialidades: ['Discovery'],
      })
      .expect(201);
    return usuario.body.id;
  }

  const publicar = (corpo: object) =>
    request(app.getHttpServer()).post('/servicos').send(corpo).expect(201);

  const listar = (consulta = '') =>
    request(app.getHttpServer()).get(`/servicos${consulta}`);

  it('Serviço publicado aparece na listagem só com os campos públicos', async () => {
    const usuarioId = await prepararEspecialista();
    const criado = await publicar({
      usuarioId,
      titulo: 'Mentoria de produto',
      descricao: 'Sessões de discovery',
      modeloContratacao: 'RESERVA_DIRETA',
      condicoes: {
        preco: 15000,
        moeda: 'BRL',
        duracaoMinutos: 60,
        modalidade: 'ONLINE',
      },
    });

    const resposta = await listar('?limit=100').expect(200);

    expect(resposta.body.page).toBe(1);
    expect(resposta.body.limit).toBe(100);
    expect(resposta.body.total).toBeGreaterThanOrEqual(1);
    const item = resposta.body.items.find(
      (s: { id: string }) => s.id === criado.body.id,
    );
    expect(item).toEqual({
      id: criado.body.id,
      perfilId: criado.body.perfilId,
      titulo: 'Mentoria de produto',
      descricao: 'Sessões de discovery',
      modeloContratacao: 'RESERVA_DIRETA',
      condicoes: {
        preco: 15000,
        moeda: 'BRL',
        duracaoMinutos: 60,
        modalidade: 'ONLINE',
      },
    });
  });

  it('Serviço de perfil SUSPENSO não aparece (RN01)', async () => {
    const usuarioId = await prepararEspecialista();
    const criado = await publicar({
      usuarioId,
      titulo: 'Será ocultado',
      descricao: 'x',
      modeloContratacao: 'SOB_PROPOSTA',
    });
    await banco.query(
      `UPDATE oferta.perfis_especialista SET situacao = 'SUSPENSO' WHERE usuario_id = $1`,
      [usuarioId],
    );

    const resposta = await listar('?limit=100').expect(200);

    expect(resposta.body.items.map((s: { id: string }) => s.id)).not.toContain(
      criado.body.id,
    );
  });

  it('página além do fim: 200 com lista vazia (FA-01)', async () => {
    const resposta = await listar('?page=100000&limit=100').expect(200);
    expect(resposta.body.items).toEqual([]);
  });

  it.each([
    '?page=0',
    '?page=-1',
    '?limit=0',
    '?limit=101',
    '?page=abc',
    '?foo=1',
  ])('parâmetros inválidos %s: 400 (FE-01)', async (consulta) => {
    const resposta = await listar(consulta).expect(400);
    expect(resposta.body.statusCode).toBe(400);
  });

  it('POST /servicos continua funcionando ao lado do GET (regressão do UC03)', async () => {
    const usuarioId = await prepararEspecialista();
    await publicar({
      usuarioId,
      titulo: 'Regressão',
      descricao: 'x',
      modeloContratacao: 'SOB_PROPOSTA',
    });
  });
});
