import { randomUUID } from 'node:crypto';
import { StandardSchemaValidationPipe } from '@nestjs/common';
import type { INestApplication } from '@nestjs/common';
import { Test } from '@nestjs/testing';
import request from 'supertest';
import type { App } from 'supertest/types.js';
import { ArmazenamentoIndisponivelFilter } from '../../../src/compartilhado/http/armazenamento-indisponivel.filter.js';
import { ArmazenamentoIndisponivel } from '../../../src/compartilhado/infra/erros-de-banco.js';
import {
  ListarServicos,
  ParametrosDePaginaInvalidos,
} from '../../../src/oferta/aplicacao/listar-servicos.js';
import { Servico } from '../../../src/oferta/dominio/servico.js';
import { ServicosConsultaController } from '../../../src/oferta/http/servicos-consulta.controller.js';

/**
 * Fronteira HTTP do UC04 (recorte "listar Serviços") com o serviço de
 * aplicação simulado: roteamento, schema da query, serialização, não
 * exposição de campos internos e tradução de erros.
 */
describe('GET /servicos (fronteira HTTP, serviço simulado)', () => {
  let app: INestApplication<App>;
  const listarServicos = { executar: vi.fn() };

  beforeAll(async () => {
    const modulo = await Test.createTestingModule({
      controllers: [ServicosConsultaController],
      providers: [{ provide: ListarServicos, useValue: listarServicos }],
    }).compile();
    app = modulo.createNestApplication<INestApplication<App>>();
    app.useGlobalPipes(new StandardSchemaValidationPipe());
    app.useGlobalFilters(new ArmazenamentoIndisponivelFilter());
    await app.init();
  });

  beforeEach(() => {
    listarServicos.executar.mockReset();
  });

  afterAll(async () => {
    await app.close();
  });

  const listar = (consulta = '') =>
    request(app.getHttpServer()).get(`/servicos${consulta}`);

  function servicoReserva(): Servico {
    return Servico.publicar({
      perfilId: randomUUID(),
      titulo: 'Mentoria',
      descricao: 'Discovery',
      modeloContratacao: 'RESERVA_DIRETA',
      condicoes: {
        preco: 15000,
        moeda: 'BRL',
        duracaoMinutos: 60,
        modalidade: 'ONLINE',
      },
      agora: new Date('2026-12-01T12:00:00.000Z'),
    });
  }

  it('sem parâmetros: 200 e delega com a consulta vazia (padrões ficam no serviço)', async () => {
    listarServicos.executar.mockResolvedValue({
      itens: [],
      page: 1,
      limit: 20,
      total: 0,
    });

    const resposta = await listar().expect(200);

    expect(listarServicos.executar).toHaveBeenCalledWith({});
    expect(resposta.body).toEqual({ items: [], page: 1, limit: 20, total: 0 });
  });

  it('converte page e limit da query em números', async () => {
    listarServicos.executar.mockResolvedValue({
      itens: [],
      page: 2,
      limit: 5,
      total: 0,
    });
    await listar('?page=2&limit=5').expect(200);
    expect(listarServicos.executar).toHaveBeenCalledWith({ page: 2, limit: 5 });
  });

  it('item público: só os campos aprovados (P7), sem situacao, publicadoEm nem ordem', async () => {
    const servico = servicoReserva();
    // O serviço simulado devolve um objeto com propriedades internas extras.
    const comExtras = Object.assign(Object.create(servico) as Servico, {
      ordem: 7,
      notaInterna: 'segredo',
    });
    listarServicos.executar.mockResolvedValue({
      itens: [comExtras],
      page: 1,
      limit: 20,
      total: 1,
    });

    const resposta = await listar().expect(200);

    expect(resposta.body).toEqual({
      items: [
        {
          id: servico.id,
          perfilId: servico.perfilId,
          titulo: 'Mentoria',
          descricao: 'Discovery',
          modeloContratacao: 'RESERVA_DIRETA',
          condicoes: {
            preco: 15000,
            moeda: 'BRL',
            duracaoMinutos: 60,
            modalidade: 'ONLINE',
          },
        },
      ],
      page: 1,
      limit: 20,
      total: 1,
    });
  });

  it('Serviço Sob Proposta: condicoes null', async () => {
    const servico = Servico.publicar({
      perfilId: randomUUID(),
      titulo: 'Sob proposta',
      descricao: 'x',
      modeloContratacao: 'SOB_PROPOSTA',
      agora: new Date('2026-12-01T12:00:00.000Z'),
    });
    listarServicos.executar.mockResolvedValue({
      itens: [servico],
      page: 1,
      limit: 20,
      total: 1,
    });
    const resposta = await listar().expect(200);
    expect(resposta.body.items[0].condicoes).toBeNull();
  });

  it.each(['?page=abc', '?limit=xyz', '?page=', '?foo=1'])(
    'query %s fora do formato: 400 sem chamar o serviço (FE-01)',
    async (consulta) => {
      const resposta = await listar(consulta).expect(400);
      expect(resposta.body.statusCode).toBe(400);
      expect(listarServicos.executar).not.toHaveBeenCalled();
    },
  );

  it('page ou limit fora da regra: 400 com a mensagem do serviço', async () => {
    listarServicos.executar.mockRejectedValue(
      new ParametrosDePaginaInvalidos(
        'limit deve ser um inteiro entre 1 e 100.',
      ),
    );
    const resposta = await listar('?limit=101').expect(400);
    expect(resposta.body).toEqual({
      statusCode: 400,
      message: 'limit deve ser um inteiro entre 1 e 100.',
    });
  });

  it('falha de armazenamento: 503 genérico, sem detalhes internos (FE-02)', async () => {
    listarServicos.executar.mockRejectedValue(
      new ArmazenamentoIndisponivel({
        cause: new Error('ECONNREFUSED 10.0.0.1:5432'),
      }),
    );
    const resposta = await listar().expect(503);
    expect(JSON.stringify(resposta.body)).not.toMatch(
      /ECONNREFUSED|10\.0\.0\.1/,
    );
  });
});
