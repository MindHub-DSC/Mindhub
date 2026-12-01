import { z } from 'zod';

/**
 * Formato aceito em PATCH /especialistas/:id (UC23). Só os atributos
 * alteráveis; qualquer outro (id, usuarioId, situacao, criadoEm…) é recusado
 * na fronteira, como no cadastro. Os limites de tamanho e repetição são
 * invariantes do domínio. "Ao menos um atributo" também é verificado lá.
 */
export const alterarPerfilSchema = z.strictObject({
  descricao: z.string().optional(),
  especialidades: z.array(z.string()).optional(),
});

export type AlterarPerfilRequest = z.infer<typeof alterarPerfilSchema>;
