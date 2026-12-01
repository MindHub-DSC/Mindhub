import { randomUUID } from 'node:crypto';
import type { INestApplication } from '@nestjs/common';
import request from 'supertest';
import type { App } from 'supertest/types.js';
import type { DataSource } from 'typeorm';
import { iniciarAppDeTeste } from '../support/app-de-teste.js';
import { limparDadosDosUsuarios } from '../support/limpeza.js';

/**
 * UC22 (GET) e UC23 (PATCH) de ponta a ponta:
 * HTTP → controller → aplicação → domínio → portas → TypeORM → PostgreSQL.
 * Cada cenário cria o próprio usuário e perfil pela API (UC01 e UC02) e, no
 * fim, apaga só os dados desse usuário. O estado é relido direto no banco.
 */
describe('UC22 e UC23 — Consultar e Alterar Perfil de Especialista (E2E, PostgreSQL)', () => {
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

  async function prepararPerfil(): Promise<{
    id: string;
    usuarioId: string;
    criadoEm: string;
  }> {
    const usuario = await request(app.getHttpServer())
      .post('/usuarios')
      .send({
        nome: 'Ana',
        email: `e2e-${randomUUID()}@exemplo.test`,
        senha: 'senha-de-teste-1',
      })
      .expect(201);
    const usuarioId = (usuario.body as { id: string }).id;
    usuariosDoTeste.push(usuarioId);
    const perfil = await request(app.getHttpServer())
      .post('/especialistas')
      .send({
        usuarioId,
        descricao: 'Consultora de produto',
        especialidades: ['Discovery', 'Métricas'],
      })
      .expect(201);
    return perfil.body as { id: string; usuarioId: string; criadoEm: string };
  }

  function registroNoBanco(id: string) {
    return banco.query(
      `SELECT id, usuario_id, descricao, especialidades, situacao, criado_em
         FROM oferta.perfis_especialista WHERE id = $1`,
      [id],
    ) as Promise<Array<Record<string, unknown>>>;
  }

  describe('UC22 — GET /especialistas/:id', () => {
    it('200 com o mesmo perfil devolvido no cadastro', async () => {
      const perfil = await prepararPerfil();

      const resposta = await request(app.getHttpServer()).get(
        `/especialistas/${perfil.id}`,
      );

      expect(resposta.status).toBe(200);
      expect(resposta.body).toEqual({
        id: perfil.id,
        usuarioId: perfil.usuarioId,
        descricao: 'Consultora de produto',
        especialidades: ['Discovery', 'Métricas'],
        situacao: 'ATIVO',
        criadoEm: perfil.criadoEm,
      });
    });

    it('404 para UUID sem perfil', async () => {
      const resposta = await request(app.getHttpServer()).get(
        `/especialistas/${randomUUID()}`,
      );

      expect(resposta.status).toBe(404);
      expect(resposta.body).toEqual({
        statusCode: 404,
        message: 'Perfil de especialista não encontrado.',
      });
    });

    it('400 para id que não é UUID', async () => {
      const resposta = await request(app.getHttpServer()).get(
        '/especialistas/abc',
      );

      expect(resposta.status).toBe(400);
    });

    it('devolve o perfil SUSPENSO com a situação gravada', async () => {
      const perfil = await prepararPerfil();
      await banco.query(
        `UPDATE oferta.perfis_especialista SET situacao = 'SUSPENSO' WHERE id = $1`,
        [perfil.id],
      );

      const resposta = await request(app.getHttpServer()).get(
        `/especialistas/${perfil.id}`,
      );

      expect(resposta.status).toBe(200);
      expect((resposta.body as { situacao: string }).situacao).toBe(
        'SUSPENSO',
      );
    });

    it('a consulta não altera o registro no banco', async () => {
      const perfil = await prepararPerfil();
      const antes = await registroNoBanco(perfil.id);

      await request(app.getHttpServer())
        .get(`/especialistas/${perfil.id}`)
        .expect(200);

      expect(await registroNoBanco(perfil.id)).toEqual(antes);
    });
  });

  describe('UC23 — PATCH /especialistas/:id', () => {
    it('200, devolve o perfil atualizado e grava no PostgreSQL', async () => {
      const perfil = await prepararPerfil();

      const resposta = await request(app.getHttpServer())
        .patch(`/especialistas/${perfil.id}`)
        .send({ descricao: '  Nova descrição ', especialidades: ['Gestão'] });

      expect(resposta.status).toBe(200);
      expect(resposta.body).toEqual({
        id: perfil.id,
        usuarioId: perfil.usuarioId,
        descricao: 'Nova descrição',
        especialidades: ['Gestão'],
        situacao: 'ATIVO',
        criadoEm: perfil.criadoEm,
      });
      const [registro] = await registroNoBanco(perfil.id);
      expect(registro).toMatchObject({
        descricao: 'Nova descrição',
        especialidades: ['Gestão'],
        situacao: 'ATIVO',
        usuario_id: perfil.usuarioId,
      });
    });

    it('só a descrição: as especialidades do banco continuam iguais', async () => {
      const perfil = await prepararPerfil();

      await request(app.getHttpServer())
        .patch(`/especialistas/${perfil.id}`)
        .send({ descricao: 'Só a descrição' })
        .expect(200);

      const [registro] = await registroNoBanco(perfil.id);
      expect(registro).toMatchObject({
        descricao: 'Só a descrição',
        especialidades: ['Discovery', 'Métricas'],
      });
    });

    it('404 para UUID sem perfil e nada é criado', async () => {
      const id = randomUUID();

      const resposta = await request(app.getHttpServer())
        .patch(`/especialistas/${id}`)
        .send({ descricao: 'Qualquer' });

      expect(resposta.status).toBe(404);
      expect(await registroNoBanco(id)).toHaveLength(0);
    });

    it('400 para id que não é UUID', async () => {
      const resposta = await request(app.getHttpServer())
        .patch('/especialistas/abc')
        .send({ descricao: 'Qualquer' });

      expect(resposta.status).toBe(400);
    });

    it.each([
      ['descrição só com espaços', { descricao: '   ' }],
      ['especialidades repetidas', { especialidades: ['A', 'a'] }],
      ['corpo vazio', {}],
      ['atributo não alterável (situacao)', { situacao: 'SUSPENSO' }],
      ['atributo não alterável (usuarioId)', { usuarioId: randomUUID() }],
    ])('400 para %s e uma alteração recusada não grava nada', async (_caso, corpo) => {
      const perfil = await prepararPerfil();
      const antes = await registroNoBanco(perfil.id);

      const resposta = await request(app.getHttpServer())
        .patch(`/especialistas/${perfil.id}`)
        .send(corpo);

      expect(resposta.status).toBe(400);
      expect(await registroNoBanco(perfil.id)).toEqual(antes);
    });

    it('altera perfil SUSPENSO sem mudar a situação gravada', async () => {
      const perfil = await prepararPerfil();
      await banco.query(
        `UPDATE oferta.perfis_especialista SET situacao = 'SUSPENSO' WHERE id = $1`,
        [perfil.id],
      );

      await request(app.getHttpServer())
        .patch(`/especialistas/${perfil.id}`)
        .send({ descricao: 'Editado' })
        .expect(200);

      const [registro] = await registroNoBanco(perfil.id);
      expect(registro).toMatchObject({
        descricao: 'Editado',
        situacao: 'SUSPENSO',
      });
    });

    it('duas alterações em sequência deixam o valor da última (ADR-0001)', async () => {
      const perfil = await prepararPerfil();

      await request(app.getHttpServer())
        .patch(`/especialistas/${perfil.id}`)
        .send({ descricao: 'Primeira' })
        .expect(200);
      await request(app.getHttpServer())
        .patch(`/especialistas/${perfil.id}`)
        .send({ descricao: 'Segunda' })
        .expect(200);

      const [registro] = await registroNoBanco(perfil.id);
      expect(registro).toMatchObject({ descricao: 'Segunda' });
    });

    it('a resposta de erro não expõe SQL, stack nem detalhes internos', async () => {
      const resposta = await request(app.getHttpServer())
        .patch(`/especialistas/${randomUUID()}`)
        .send({ descricao: 'Qualquer' })
        .expect(404);

      expect(JSON.stringify(resposta.body)).not.toMatch(
        /UPDATE|SELECT|perfis_especialista|stack/i,
      );
    });
  });
});
