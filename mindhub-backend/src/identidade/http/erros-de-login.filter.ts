import { Catch } from '@nestjs/common';
import type { ArgumentsHost, ExceptionFilter } from '@nestjs/common';

/** Esqueleto: sem tradução ainda (RED do ADP-1). */
@Catch()
export class ErrosDeLoginFilter implements ExceptionFilter {
  catch(_erro: unknown, _host: ArgumentsHost): void {}
}
