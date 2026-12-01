import type { INestApplication } from '@nestjs/common';
import { lerOrigensPermitidas } from './config/ambiente.js';

/**
 * Configuração da aplicação HTTP compartilhada pelo `main.ts` e pelos testes.
 * CORS: só as origens de `CORS_ORIGINS` (padrão: o servidor de desenvolvimento
 * do frontend) podem chamar a API a partir de um navegador.
 */
export function configurarApp(app: INestApplication): void {
  app.enableCors({
    origin: lerOrigensPermitidas(),
    methods: ['GET', 'POST', 'PATCH'],
    allowedHeaders: ['Content-Type', 'Authorization'],
  });
}
