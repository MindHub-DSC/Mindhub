import { z } from 'zod';

/**
 * Corpo de POST /auth/login. Aqui só o formato: campos obrigatórios e do tipo
 * certo, sem chaves extras. Vazio e limites são regras do serviço (F02, F03).
 */
export const loginSchema = z.strictObject({
  email: z.string(),
  senha: z.string(),
});

export type LoginDto = z.infer<typeof loginSchema>;
