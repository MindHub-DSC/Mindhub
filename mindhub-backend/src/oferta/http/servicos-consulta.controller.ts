import { Controller, Get, Inject, Query, UseFilters } from '@nestjs/common';
import { ListarServicos } from '../aplicacao/listar-servicos.js';
import { ErrosDeListagemFilter } from './erros-de-listagem.filter.js';
import {
  listarServicosQuerySchema,
  paraListagem,
} from './listar-servicos.dto.js';
import type {
  ListagemDeServicosResponse,
  ListarServicosQuery,
} from './listar-servicos.dto.js';

/**
 * Fronteira HTTP de leitura do UC04 (recorte "listar Serviços"). Fica em um
 * controller próprio para não misturar a consulta com a publicação (UC03).
 */
@Controller('servicos')
@UseFilters(ErrosDeListagemFilter)
export class ServicosConsultaController {
  constructor(
    @Inject(ListarServicos)
    private readonly listarServicos: ListarServicos,
  ) {}

  @Get()
  async listar(
    @Query({ schema: listarServicosQuerySchema }) consulta: ListarServicosQuery,
  ): Promise<ListagemDeServicosResponse> {
    return paraListagem(await this.listarServicos.executar(consulta));
  }
}
