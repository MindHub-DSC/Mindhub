import { existsSync, readFileSync } from 'node:fs';
import { parseEnv } from 'node:util';
import { z } from 'zod';

/**
 * Lê o arquivo .env da pasta atual, sem sobrescrever variáveis já definidas
 * no ambiente. Assim, o terminal (ou o setup dos testes) tem prioridade.
 */
export function carregarArquivoEnv(caminho = '.env'): void {
  if (!existsSync(caminho)) return;
  const valores = parseEnv(readFileSync(caminho, 'utf8'));
  for (const [chave, valor] of Object.entries(valores)) {
    process.env[chave] ??= valor;
  }
}

const ambienteDoBancoSchema = z.object({
  DB_HOST: z.string().min(1),
  DB_PORT: z.coerce.number().int().positive(),
  DB_USER: z.string().min(1),
  DB_PASSWORD: z.string().min(1),
  DB_NAME: z.string().min(1),
});

export type AmbienteDoBanco = z.infer<typeof ambienteDoBancoSchema>;

/** Variáveis de conexão validadas. A mensagem de erro cita nomes, nunca valores. */
export function lerAmbienteDoBanco(): AmbienteDoBanco {
  carregarArquivoEnv();
  const resultado = ambienteDoBancoSchema.safeParse(process.env);
  if (!resultado.success) {
    const faltando = resultado.error.issues.map((i) => i.path.join('.'));
    throw new Error(
      `Configuração do banco inválida ou ausente: ${faltando.join(', ')}. ` +
        'Copie .env.example para .env.',
    );
  }
  return resultado.data;
}

const ambienteDeAutenticacaoSchema = z.object({
  // HS256 (P3): segredo de pelo menos 32 caracteres, fora do Git.
  JWT_SECRET: z.string().min(32),
});

export type AmbienteDeAutenticacao = z.infer<
  typeof ambienteDeAutenticacaoSchema
>;

/** Segredo da credencial de acesso. A mensagem de erro cita o nome, nunca o valor. */
export function lerAmbienteDeAutenticacao(): AmbienteDeAutenticacao {
  carregarArquivoEnv();
  const resultado = ambienteDeAutenticacaoSchema.safeParse(process.env);
  if (!resultado.success) {
    throw new Error(
      'Configuração de autenticação inválida ou ausente: JWT_SECRET ' +
        '(mínimo de 32 caracteres). Copie .env.example para .env.',
    );
  }
  return resultado.data;
}

/** Origem padrão do frontend em desenvolvimento (servidor do Vite). */
const ORIGEM_PADRAO_DO_FRONTEND = 'http://localhost:5173';

/**
 * Origens que podem chamar a API pelo navegador: `CORS_ORIGINS`, separadas por
 * vírgula, ou o servidor de desenvolvimento do frontend se a variável faltar.
 */
export function lerOrigensPermitidas(): string[] {
  carregarArquivoEnv();
  const configuradas = (process.env.CORS_ORIGINS ?? '')
    .split(',')
    .map((origem) => origem.trim())
    .filter((origem) => origem.length > 0);
  return configuradas.length > 0 ? configuradas : [ORIGEM_PADRAO_DO_FRONTEND];
}
