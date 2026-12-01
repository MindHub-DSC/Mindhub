import type { Servico } from '../dominio/servico.js';

/** P4 (UC04, 01/12/2026): página 1, 20 itens por padrão, no máximo 100. */
export const PAGINA_PADRAO = 1;
export const LIMITE_PADRAO = 20;
export const LIMITE_MAXIMO = 100;

export interface PaginaPedida {
  page: number;
  limit: number;
}

export interface PaginaDeServicos {
  itens: Servico[];
  /** Total de Serviços elegíveis, não só os da página. */
  total: number;
}

export interface ResultadoDaListagem extends PaginaDeServicos {
  page: number;
  limit: number;
}

/**
 * Porta de consulta própria do UC04 (somente leitura, 01-01 §8): devolve só
 * os Serviços publicados de perfis ATIVO (RN01), na ordem de registro (P6).
 */
export interface ConsultaServicos {
  listarPublicados(pagina: PaginaPedida): Promise<PaginaDeServicos>;
}

export const CONSULTA_SERVICOS = Symbol('ConsultaServicos');

/** FE-01: parâmetros de paginação fora do formato aceito. */
export class ParametrosDePaginaInvalidos extends Error {
  constructor(motivo: string) {
    super(motivo);
    this.name = 'ParametrosDePaginaInvalidos';
  }
}

/**
 * UC04 (recorte "listar Serviços sem critério", FA-02). Só coordena: valida
 * a paginação e delega à consulta. Não altera nenhum estado (POS-02).
 */
export class ListarServicos {
  constructor(private readonly consulta: ConsultaServicos) {}

  async executar(
    entrada: { page?: number; limit?: number } = {},
  ): Promise<ResultadoDaListagem> {
    const page = entrada.page ?? PAGINA_PADRAO;
    const limit = entrada.limit ?? LIMITE_PADRAO;
    if (!Number.isInteger(page) || page < 1) {
      throw new ParametrosDePaginaInvalidos(
        'page deve ser um inteiro maior ou igual a 1.',
      );
    }
    if (!Number.isInteger(limit) || limit < 1 || limit > LIMITE_MAXIMO) {
      throw new ParametrosDePaginaInvalidos(
        `limit deve ser um inteiro entre 1 e ${LIMITE_MAXIMO}.`,
      );
    }
    const { itens, total } = await this.consulta.listarPublicados({
      page,
      limit,
    });
    return { itens, page, limit, total };
  }
}
