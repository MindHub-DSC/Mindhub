import { randomUUID } from 'node:crypto';
import type { INestApplication } from '@nestjs/common';
import request from 'supertest';
import type { App } from 'supertest/types.js';
import { ArmazenamentoIndisponivel } from '../../../src/compartilhado/infra/erros-de-banco.js';
import { PerfilEspecialista } from '../../../src/oferta/dominio/perfil-especialista.js';
import type { PerfisEspecialistaRepositorio } from '../../../src/oferta/dominio/perfis-especialista.repositorio.js';
import { iniciarAppHttpSemBanco } from '../../support/app-http-sem-banco.js';
import { PerfisEspecialistaEmMemoria } from '../../support/perfis-especialista.em-memoria.js';

const agora = new Date('2026-11-10T17:00:00.000Z');

/**
 * Contrato HTTP de C2 sem banco: a fronteira real (controller, pipe e filtros)
 * sobre o repositório em memória. Não substitui o e2e com PostgreSQL.
 */
describe('Contrato HTTP de /especialistas (sem banco)', () => {
  let perfis: PerfisEspecialistaEmMemoria;
  let app: INestApplication<App>;

  async function subir(repositorio: PerfisEspecialistaRepositorio = perfis) {
    app = await iniciarAppHttpSemBanco(repositorio);
    return app;
  }

  async function perfilRegistrado(
    situacao: 'ATIVO' | 'SUSPENSO' = 'ATIVO',
  ): Promise<PerfilEspecialista> {
    const perfil = PerfilEspecialista.reconstituir({
      id: randomUUID(),
      usuarioId: randomUUID(),
      descricao: 'Consultora de produto',
      especialidades: ['Discovery', 'Métricas'],
      situacao,
      criadoEm: agora,
    });
    await perfis.adicionar(perfil);
    return perfil;
  }

  beforeEach(() => {
    perfis = new PerfisEspecialistaEmMemoria();
  });

  afterEach(async () => {
    await app.close();
  });

  describe('UC22 — GET /especialistas/:id', () => {
    it('200 com exatamente os seis campos do perfil existente', async () => {
      const perfil = await perfilRegistrado();
      await subir();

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
        criadoEm: '2026-11-10T17:00:00.000Z',
      });
      expect(Object.keys(resposta.body as object).sort()).toEqual(
        [
          'criadoEm',
          'descricao',
          'especialidades',
          'id',
          'situacao',
          'usuarioId',
        ].sort(),
      );
    });

    it('404 com a mensagem de domínio quando o UUID não tem perfil', async () => {
      await subir();

      const resposta = await request(app.getHttpServer()).get(
        `/especialistas/${randomUUID()}`,
      );

      expect(resposta.status).toBe(404);
      expect(resposta.body).toEqual({
        statusCode: 404,
        message: 'Perfil de especialista não encontrado.',
      });
    });

    it('400 na fronteira quando o id não é UUID, sem consultar o repositório', async () => {
      const espiao = vi.spyOn(perfis, 'buscarPorId');
      await subir();

      const resposta = await request(app.getHttpServer()).get(
        '/especialistas/abc',
      );

      expect(resposta.status).toBe(400);
      expect(espiao).not.toHaveBeenCalled();
    });

    it('devolve o perfil SUSPENSO com situacao "SUSPENSO"', async () => {
      const perfil = await perfilRegistrado('SUSPENSO');
      await subir();

      const resposta = await request(app.getHttpServer()).get(
        `/especialistas/${perfil.id}`,
      );

      expect(resposta.status).toBe(200);
      expect((resposta.body as { situacao: string }).situacao).toBe(
        'SUSPENSO',
      );
    });

    it('503 genérico, sem causa nem SQL, quando o armazenamento falha', async () => {
      const quebrado = {
        buscarPorId: () =>
          Promise.reject(
            new ArmazenamentoIndisponivel({
              cause: new Error('connect ECONNREFUSED 127.0.0.1:5433 SELECT'),
            }),
          ),
      } as unknown as PerfisEspecialistaRepositorio;
      await subir(quebrado);

      const resposta = await request(app.getHttpServer()).get(
        `/especialistas/${randomUUID()}`,
      );

      expect(resposta.status).toBe(503);
      expect(JSON.stringify(resposta.body)).not.toMatch(
        /ECONNREFUSED|SELECT|5433/,
      );
    });

    it('não altera o armazenamento (a consulta só lê)', async () => {
      const perfil = await perfilRegistrado();
      await subir();

      await request(app.getHttpServer()).get(`/especialistas/${perfil.id}`);

      expect(perfis.chamadasDeAdicionar).toBe(1);
      expect(perfis.chamadasDeAtualizar).toBe(0);
      expect((await perfis.buscarPorId(perfil.id))?.descricao).toBe(
        'Consultora de produto',
      );
    });
  });

  describe('UC23 — PATCH /especialistas/:id', () => {
    const camposDaResposta = [
      'criadoEm',
      'descricao',
      'especialidades',
      'id',
      'situacao',
      'usuarioId',
    ];

    it('200 com o perfil atualizado e exatamente os seis campos, gravado de fato', async () => {
      const perfil = await perfilRegistrado();
      await subir();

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
        criadoEm: '2026-11-10T17:00:00.000Z',
      });
      expect(Object.keys(resposta.body as object).sort()).toEqual(
        camposDaResposta,
      );
      const relido = await request(app.getHttpServer()).get(
        `/especialistas/${perfil.id}`,
      );
      expect((relido.body as { descricao: string }).descricao).toBe(
        'Nova descrição',
      );
    });

    it('só a descrição: as especialidades continuam iguais', async () => {
      const perfil = await perfilRegistrado();
      await subir();

      const resposta = await request(app.getHttpServer())
        .patch(`/especialistas/${perfil.id}`)
        .send({ descricao: 'Só a descrição' });

      expect(resposta.status).toBe(200);
      expect(
        (resposta.body as { especialidades: string[] }).especialidades,
      ).toEqual(['Discovery', 'Métricas']);
    });

    it('404 com a mensagem de domínio quando o UUID não tem perfil', async () => {
      await subir();

      const resposta = await request(app.getHttpServer())
        .patch(`/especialistas/${randomUUID()}`)
        .send({ descricao: 'Qualquer' });

      expect(resposta.status).toBe(404);
      expect(resposta.body).toEqual({
        statusCode: 404,
        message: 'Perfil de especialista não encontrado.',
      });
    });

    it('400 na fronteira quando o id não é UUID, sem gravar', async () => {
      const espiao = vi.spyOn(perfis, 'atualizar');
      await subir();

      const resposta = await request(app.getHttpServer())
        .patch('/especialistas/abc')
        .send({ descricao: 'Qualquer' });

      expect(resposta.status).toBe(400);
      expect(espiao).not.toHaveBeenCalled();
    });

    it.each([
      ['descrição só com espaços', { descricao: '   ' }],
      ['descrição acima de 2000 caracteres', { descricao: 'a'.repeat(2001) }],
      ['especialidades repetidas', { especialidades: ['A', 'a'] }],
      ['lista de especialidades vazia', { especialidades: [] }],
    ])('400 do domínio para valor inválido (%s) e nada é gravado', async (_c, corpo) => {
      const perfil = await perfilRegistrado();
      await subir();

      const resposta = await request(app.getHttpServer())
        .patch(`/especialistas/${perfil.id}`)
        .send(corpo);

      expect(resposta.status).toBe(400);
      expect(typeof (resposta.body as { message: unknown }).message).toBe(
        'string',
      );
      const lido = await perfis.buscarPorId(perfil.id);
      expect(lido?.descricao).toBe('Consultora de produto');
      expect(lido?.especialidades).toEqual(['Discovery', 'Métricas']);
      expect(perfis.chamadasDeAtualizar).toBe(0);
    });

    it.each([
      ['id', { id: randomUUID() }],
      ['usuarioId', { usuarioId: randomUUID() }],
      ['situacao', { situacao: 'SUSPENSO' }],
      ['criadoEm', { criadoEm: '2020-01-01T00:00:00.000Z' }],
      ['campo desconhecido', { apelido: 'x' }],
    ])('400 na fronteira para atributo não alterável (%s) e nada é gravado', async (_c, extra) => {
      const perfil = await perfilRegistrado();
      await subir();

      const resposta = await request(app.getHttpServer())
        .patch(`/especialistas/${perfil.id}`)
        .send({ descricao: 'Nova', ...extra });

      expect(resposta.status).toBe(400);
      expect(perfis.chamadasDeAtualizar).toBe(0);
      expect((await perfis.buscarPorId(perfil.id))?.descricao).toBe(
        'Consultora de produto',
      );
    });

    it.each([
      ['descrição que não é texto', { descricao: 123 }],
      ['especialidades que não é lista', { especialidades: 'Discovery' }],
      ['descrição nula', { descricao: null }],
    ])('400 na fronteira para tipo errado (%s)', async (_c, corpo) => {
      const perfil = await perfilRegistrado();
      await subir();

      const resposta = await request(app.getHttpServer())
        .patch(`/especialistas/${perfil.id}`)
        .send(corpo);

      expect(resposta.status).toBe(400);
      expect(perfis.chamadasDeAtualizar).toBe(0);
    });

    it('400 para corpo vazio, com a mensagem do domínio, e nada é gravado', async () => {
      const perfil = await perfilRegistrado();
      await subir();

      const resposta = await request(app.getHttpServer())
        .patch(`/especialistas/${perfil.id}`)
        .send({});

      expect(resposta.status).toBe(400);
      expect(resposta.body).toEqual({
        statusCode: 400,
        message: 'Informe ao menos um atributo a alterar.',
      });
      expect(perfis.chamadasDeAtualizar).toBe(0);
    });

    it('200 quando o valor enviado é igual ao atual', async () => {
      const perfil = await perfilRegistrado();
      await subir();

      const resposta = await request(app.getHttpServer())
        .patch(`/especialistas/${perfil.id}`)
        .send({ descricao: 'Consultora de produto' });

      expect(resposta.status).toBe(200);
    });

    it('altera perfil SUSPENSO e ele continua SUSPENSO', async () => {
      const perfil = await perfilRegistrado('SUSPENSO');
      await subir();

      const resposta = await request(app.getHttpServer())
        .patch(`/especialistas/${perfil.id}`)
        .send({ descricao: 'Editado' });

      expect(resposta.status).toBe(200);
      expect((resposta.body as { situacao: string }).situacao).toBe(
        'SUSPENSO',
      );
    });

    it('duas alterações em sequência deixam o valor da última', async () => {
      const perfil = await perfilRegistrado();
      await subir();

      await request(app.getHttpServer())
        .patch(`/especialistas/${perfil.id}`)
        .send({ descricao: 'Primeira' })
        .expect(200);
      await request(app.getHttpServer())
        .patch(`/especialistas/${perfil.id}`)
        .send({ descricao: 'Segunda' })
        .expect(200);

      expect((await perfis.buscarPorId(perfil.id))?.descricao).toBe('Segunda');
    });

    it('503 genérico quando a gravação falha, sem expor a causa, e o perfil fica como estava', async () => {
      const perfil = await perfilRegistrado();
      const quebrado: PerfisEspecialistaRepositorio = {
        adicionar: (p) => perfis.adicionar(p),
        buscarPorUsuario: (u) => perfis.buscarPorUsuario(u),
        buscarPorId: (id) => perfis.buscarPorId(id),
        atualizar: () =>
          Promise.reject(
            new ArmazenamentoIndisponivel({
              cause: new Error('UPDATE perfis_especialista ECONNRESET'),
            }),
          ),
      };
      await subir(quebrado);

      const resposta = await request(app.getHttpServer())
        .patch(`/especialistas/${perfil.id}`)
        .send({ descricao: 'Nova descrição' });

      expect(resposta.status).toBe(503);
      expect(JSON.stringify(resposta.body)).not.toMatch(
        /UPDATE|ECONNRESET|perfis_especialista/,
      );
      expect((await perfis.buscarPorId(perfil.id))?.descricao).toBe(
        'Consultora de produto',
      );
    });
  });

  describe('UC02 — POST /especialistas (regressão, CA14)', () => {
    it('continua respondendo 201 com o perfil ATIVO', async () => {
      await subir();

      const resposta = await request(app.getHttpServer())
        .post('/especialistas')
        .send({
          usuarioId: randomUUID(),
          descricao: 'Consultora',
          especialidades: ['Discovery'],
        });

      expect(resposta.status).toBe(201);
      expect((resposta.body as { situacao: string }).situacao).toBe('ATIVO');
    });
  });
});
