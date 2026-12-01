import { z } from 'zod';

/**
 * Formato do :id nas rotas /especialistas/:id (UC22 e UC23). A fronteira
 * confere só o formato; a existência do perfil é decidida pelo caso de uso.
 */
export const idDePerfilSchema = z.uuid();
