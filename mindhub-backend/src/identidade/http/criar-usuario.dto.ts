import { z } from 'zod';

export const criarUsuarioSchema = z.strictObject({
  nome: z.string().trim().min(1).max(120),
  email: z.string().trim().toLowerCase().max(254).pipe(z.email()),
  // Sem trim: espaços fazem parte da senha. 8 a 128 caracteres (P2).
  senha: z.string().min(8).max(128),
});

export type CriarUsuarioDto = z.infer<typeof criarUsuarioSchema>;
