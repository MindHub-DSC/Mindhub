import type { Repository } from 'typeorm';
import { traduzirFalhaDeConexao } from '../../compartilhado/infra/erros-de-banco.js';
import type {
  ConsultaServicos,
  PaginaDeServicos,
  PaginaPedida,
} from '../aplicacao/listar-servicos.js';
import { SituacaoPerfil } from '../dominio/situacao-perfil.js';
import { ServicoMapper } from './servico.mapper.js';
import type { ServicoOrmEntity } from './servico.orm-entity.js';

/**
 * Adaptador TypeORM da porta ConsultaServicos (UC04). Une o Serviço ao perfil
 * para aplicar RN01 (só perfis ATIVO) e ordena pela coluna técnica "ordem"
 * (P6). Somente leitura. Falhas de conexão viram ArmazenamentoIndisponivel.
 */
export class ConsultaServicosTypeOrm implements ConsultaServicos {
  constructor(private readonly orm: Repository<ServicoOrmEntity>) {}

  async listarPublicados({
    page,
    limit,
  }: PaginaPedida): Promise<PaginaDeServicos> {
    try {
      const elegiveis = () =>
        this.orm
          .createQueryBuilder('s')
          .innerJoin('s.perfil', 'p', 'p.situacao = :ativo', {
            ativo: SituacaoPerfil.ATIVO,
          });
      const [registros, total] = await Promise.all([
        elegiveis()
          .orderBy('s.ordem', 'ASC')
          .offset((page - 1) * limit)
          .limit(limit)
          .getMany(),
        elegiveis().getCount(),
      ]);
      return {
        itens: registros.map((registro) => ServicoMapper.paraDominio(registro)),
        total,
      };
    } catch (erro) {
      throw traduzirFalhaDeConexao(erro);
    }
  }
}
