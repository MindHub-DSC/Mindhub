import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module.js';
import { configurarApp } from './configurar-app.js';
import { carregarArquivoEnv } from './config/ambiente.js';

async function bootstrap() {
  carregarArquivoEnv();
  const app = await NestFactory.create(AppModule);
  configurarApp(app);
  await app.listen(process.env.PORT ?? 3000);
}
await bootstrap();
