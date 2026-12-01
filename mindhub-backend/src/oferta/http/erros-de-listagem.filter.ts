import { Catch, HttpStatus } from '@nestjs/common';
import type { ArgumentsHost, ExceptionFilter } from '@nestjs/common';
import { responderErro } from '../../compartilhado/http/responder-erro.js';
import { ParametrosDePaginaInvalidos } from '../aplicacao/listar-servicos.js';

/**
 * Traduz o erro da listagem (UC04) para HTTP. A falha de armazenamento (503)
 * continua no filtro global; o domínio e a aplicação não conhecem status.
 */
@Catch(ParametrosDePaginaInvalidos)
export class ErrosDeListagemFilter implements ExceptionFilter {
  catch(erro: ParametrosDePaginaInvalidos, host: ArgumentsHost): void {
    responderErro(host, HttpStatus.BAD_REQUEST, erro.message);
  }
}
