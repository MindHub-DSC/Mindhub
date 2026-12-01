import { Catch, HttpStatus, Logger } from '@nestjs/common';
import type { ArgumentsHost, ExceptionFilter } from '@nestjs/common';
import { responderErro } from '../../compartilhado/http/responder-erro.js';
import {
  ConsultaIndisponivel,
  CredenciaisInvalidas,
  DadosDeLoginInvalidos,
} from '../dominio/erros-de-login.js';

/**
 * Traduz os erros do UC25 para HTTP. A recusa de credenciais é sempre a
 * mesma (RN01) e a falha técnica nunca expõe a causa (RN04): ela só vai ao log.
 */
@Catch(CredenciaisInvalidas, DadosDeLoginInvalidos, ConsultaIndisponivel)
export class ErrosDeLoginFilter implements ExceptionFilter {
  private readonly logger = new Logger('Login');

  catch(
    erro: CredenciaisInvalidas | DadosDeLoginInvalidos | ConsultaIndisponivel,
    host: ArgumentsHost,
  ): void {
    if (erro instanceof CredenciaisInvalidas) {
      responderErro(host, HttpStatus.UNAUTHORIZED, erro.message);
    } else if (erro instanceof DadosDeLoginInvalidos) {
      responderErro(host, HttpStatus.BAD_REQUEST, erro.message);
    } else {
      this.logger.error(
        `Consulta do login indisponível: ${descrever(erro.cause)}`,
      );
      responderErro(host, HttpStatus.SERVICE_UNAVAILABLE, erro.message);
    }
  }
}

/** Só o código e a mensagem da causa; nunca o corpo do pedido. */
function descrever(causa: unknown): string {
  if (typeof causa !== 'object' || causa === null) return 'desconhecida';
  const { code, message } = causa as { code?: unknown; message?: unknown };
  const partes = [code, message].filter(
    (p) => typeof p === 'string' && p.length > 0,
  );
  return partes.length > 0 ? partes.join(' ') : 'desconhecida';
}
