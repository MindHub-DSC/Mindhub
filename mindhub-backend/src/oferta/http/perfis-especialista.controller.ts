import {
  Body,
  Controller,
  Get,
  Inject,
  Param,
  Patch,
  Post,
  UseFilters,
} from '@nestjs/common';
import { AlterarPerfilEspecialista } from '../aplicacao/alterar-perfil-especialista.js';
import { CadastrarPerfilEspecialista } from '../aplicacao/cadastrar-perfil-especialista.js';
import { ConsultarPerfilEspecialista } from '../aplicacao/consultar-perfil-especialista.js';
import { alterarPerfilSchema } from './alterar-perfil.dto.js';
import type { AlterarPerfilRequest } from './alterar-perfil.dto.js';
import { cadastrarPerfilSchema, paraResposta } from './cadastrar-perfil.dto.js';
import type {
  CadastrarPerfilRequest,
  PerfilEspecialistaResponse,
} from './cadastrar-perfil.dto.js';
import { idDePerfilSchema } from './consultar-perfil.dto.js';
import { ErrosDeOfertaFilter } from './erros-de-oferta.filter.js';

/** Fronteira HTTP de UC02, UC22 e UC23: recebe, valida o formato e traduz. Não decide regras. */
@Controller('especialistas')
@UseFilters(ErrosDeOfertaFilter)
export class PerfisEspecialistaController {
  constructor(
    @Inject(CadastrarPerfilEspecialista)
    private readonly cadastrarPerfil: CadastrarPerfilEspecialista,
    @Inject(ConsultarPerfilEspecialista)
    private readonly consultarPerfil: ConsultarPerfilEspecialista,
    @Inject(AlterarPerfilEspecialista)
    private readonly alterarPerfil: AlterarPerfilEspecialista,
  ) {}

  @Post()
  async cadastrar(
    @Body({ schema: cadastrarPerfilSchema }) dados: CadastrarPerfilRequest,
  ): Promise<PerfilEspecialistaResponse> {
    const perfil = await this.cadastrarPerfil.executar(dados);
    return paraResposta(perfil);
  }

  @Get(':id')
  async consultar(
    @Param('id', { schema: idDePerfilSchema }) id: string,
  ): Promise<PerfilEspecialistaResponse> {
    return paraResposta(await this.consultarPerfil.executar(id));
  }

  @Patch(':id')
  async alterar(
    @Param('id', { schema: idDePerfilSchema }) id: string,
    @Body({ schema: alterarPerfilSchema }) dados: AlterarPerfilRequest,
  ): Promise<PerfilEspecialistaResponse> {
    return paraResposta(await this.alterarPerfil.executar({ id, ...dados }));
  }
}
