import { z } from 'zod';
import type { ResultadoDaListagem } from '../aplicacao/listar-servicos.js';
import type { Servico } from '../dominio/servico.js';

const inteiroEmTexto = z
  .string()
  .regex(/^\d+$/, 'deve ser um número inteiro não negativo')
  .transform(Number);

/**
 * Query de GET /servicos (UC04, P4). A fronteira confere só o formato: texto
 * de dígitos e nenhum parâmetro não previsto (FE-01 → 400). Os limites de
 * page e limit são regra do serviço de aplicação.
 */
export const listarServicosQuerySchema = z.strictObject({
  page: inteiroEmTexto.optional(),
  limit: inteiroEmTexto.optional(),
});

export type ListarServicosQuery = z.infer<typeof listarServicosQuerySchema>;

/** Item da listagem pública (P7): sem situacao, publicadoEm nem ordem. */
export interface ServicoPublicoResponse {
  id: string;
  perfilId: string;
  titulo: string;
  descricao: string;
  modeloContratacao: string;
  condicoes: {
    preco: number;
    moeda: string;
    duracaoMinutos: number;
    modalidade: string;
  } | null;
}

export interface ListagemDeServicosResponse {
  items: ServicoPublicoResponse[];
  page: number;
  limit: number;
  total: number;
}

/** Cada campo público é copiado explicitamente; nada vaza por referência. */
export function paraItemPublico(servico: Servico): ServicoPublicoResponse {
  const condicoes = servico.condicoes;
  return {
    id: servico.id,
    perfilId: servico.perfilId,
    titulo: servico.titulo,
    descricao: servico.descricao,
    modeloContratacao: servico.modeloContratacao,
    condicoes: condicoes && {
      preco: condicoes.preco,
      moeda: condicoes.moeda,
      duracaoMinutos: condicoes.duracaoMinutos,
      modalidade: condicoes.modalidade,
    },
  };
}

export function paraListagem(
  resultado: ResultadoDaListagem,
): ListagemDeServicosResponse {
  return {
    items: resultado.itens.map(paraItemPublico),
    page: resultado.page,
    limit: resultado.limit,
    total: resultado.total,
  };
}
