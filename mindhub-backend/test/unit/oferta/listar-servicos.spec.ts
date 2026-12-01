import { randomUUID } from 'node:crypto';
import {
  ListarServicos,
  LIMITE_MAXIMO,
  LIMITE_PADRAO,
  ParametrosDePaginaInvalidos,
  type ConsultaServicos,
} from '../../../src/oferta/aplicacao/listar-servicos.js';
import { Servico } from '../../../src/oferta/dominio/servico.js';
import { ConsultaServicosEmMemoria } from '../../../src/oferta/infra/consulta-servicos.em-memoria.js';

function servicoDe(perfilId: string, titulo: string): Servico {
  return Servico.publicar({
    perfilId,
    titulo,
    descricao: 'Descrição',
    modeloContratacao: 'SOB_PROPOSTA',
    agora: new Date('2026-12-01T12:00:00.000Z'),
  });
}

/** UC04 (recorte "listar Serviços"): regras do serviço de aplicação, CA de paginação. */
describe('ListarServicos (serviço de aplicação)', () => {
  const consulta = { listarPublicados: vi.fn() };
  const servico = new ListarServicos(consulta as ConsultaServicos);

  beforeEach(() => {
    consulta.listarPublicados.mockReset();
    consulta.listarPublicados.mockResolvedValue({ itens: [], total: 0 });
  });

  it('sem parâmetros usa page 1 e limit 20 (P4) e devolve a página', async () => {
    const itens = [servicoDe(randomUUID(), 'A')];
    consulta.listarPublicados.mockResolvedValue({ itens, total: 1 });

    const pagina = await servico.executar({});

    expect(LIMITE_PADRAO).toBe(20);
    expect(consulta.listarPublicados).toHaveBeenCalledWith({
      page: 1,
      limit: 20,
    });
    expect(pagina).toEqual({ itens, page: 1, limit: 20, total: 1 });
  });

  it('repassa page e limit informados', async () => {
    await servico.executar({ page: 3, limit: 5 });
    expect(consulta.listarPublicados).toHaveBeenCalledWith({
      page: 3,
      limit: 5,
    });
  });

  it('aceita o teto de 100 itens (P4)', async () => {
    expect(LIMITE_MAXIMO).toBe(100);
    await servico.executar({ limit: 100 });
    expect(consulta.listarPublicados).toHaveBeenCalledWith({
      page: 1,
      limit: 100,
    });
  });

  it.each([
    [{ page: 0 }],
    [{ page: -1 }],
    [{ page: 1.5 }],
    [{ limit: 0 }],
    [{ limit: 101 }],
    [{ limit: 2.5 }],
    [{ page: Number.NaN }],
  ])('recusa %j sem consultar o armazenamento (FE-01)', async (entrada) => {
    await expect(servico.executar(entrada)).rejects.toBeInstanceOf(
      ParametrosDePaginaInvalidos,
    );
    expect(consulta.listarPublicados).not.toHaveBeenCalled();
  });

  it('propaga a falha do armazenamento sem resultado parcial (FE-02)', async () => {
    const falha = new Error('armazenamento fora');
    consulta.listarPublicados.mockRejectedValue(falha);
    await expect(servico.executar({})).rejects.toBe(falha);
  });
});

describe('ConsultaServicosEmMemoria', () => {
  const ativo = randomUUID();
  const suspenso = randomUUID();

  function montar(servicos: Servico[]) {
    return new ConsultaServicosEmMemoria(
      () => servicos,
      (perfilId) => perfilId === ativo,
    );
  }

  it('só lista Serviços de perfis ATIVO (RN01, P3)', async () => {
    const consulta = montar([
      servicoDe(ativo, 'visível'),
      servicoDe(suspenso, 'oculto'),
    ]);
    const { itens, total } = await consulta.listarPublicados({
      page: 1,
      limit: 20,
    });
    expect(itens.map((s) => s.titulo)).toEqual(['visível']);
    expect(total).toBe(1);
  });

  it('mantém a ordem de registro e pagina (P6)', async () => {
    const consulta = montar(
      ['A', 'B', 'C', 'D', 'E'].map((t) => servicoDe(ativo, t)),
    );
    const p2 = await consulta.listarPublicados({ page: 2, limit: 2 });
    expect(p2.itens.map((s) => s.titulo)).toEqual(['C', 'D']);
    expect(p2.total).toBe(5);
  });

  it('página além do fim devolve lista vazia e o total (P5)', async () => {
    const consulta = montar([servicoDe(ativo, 'A')]);
    const { itens, total } = await consulta.listarPublicados({
      page: 9,
      limit: 20,
    });
    expect(itens).toEqual([]);
    expect(total).toBe(1);
  });

  it('sem Serviços devolve lista vazia, sem erro (FA-01)', async () => {
    const { itens, total } = await montar([]).listarPublicados({
      page: 1,
      limit: 20,
    });
    expect(itens).toEqual([]);
    expect(total).toBe(0);
  });
});
