import { z } from 'zod';

/**
 * Mensagens de erro padrão do Zod em português (pt-BR).
 *
 * Importado uma única vez no layout raiz, antes de qualquer schema ser usado.
 * Mensagens específicas de um campo continuam podendo ser passadas no schema:
 *   z.string().min(8, 'A senha deve ter pelo menos 8 caracteres')
 */
z.config(z.locales.ptBR());
