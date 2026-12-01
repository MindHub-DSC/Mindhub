import type {
  ConsultaServicos,
  PaginaDeServicos,
  PaginaPedida,
} from '../aplicacao/listar-servicos.js';
import type { Servico } from '../dominio/servico.js';

/**
 * Implementação em memória da porta ConsultaServicos, para testes rápidos.
 * Recebe a fonte dos Serviços (na ordem de registro) e a regra de elegibilidade
 * do perfil, em vez de conhecer outros repositórios.
 */
export class ConsultaServicosEmMemoria implements ConsultaServicos {
  constructor(
    private readonly servicos: () => Servico[],
    private readonly perfilAtivo: (perfilId: string) => boolean,
  ) {}

  listarPublicados({ page, limit }: PaginaPedida): Promise<PaginaDeServicos> {
    const elegiveis = this.servicos().filter((servico) =>
      this.perfilAtivo(servico.perfilId),
    );
    const inicio = (page - 1) * limit;
    return Promise.resolve({
      itens: elegiveis.slice(inicio, inicio + limit),
      total: elegiveis.length,
    });
  }
}
