import { z } from 'zod';
import { shopConfig } from './shop-config';

/**
 * Schéma strict de la requête de commande : seuls des identifiants produit et
 * des quantités sont acceptés. Tout autre champ (prix, total…) est refusé.
 */
export const checkoutRequestSchema = z
  .object({
    items: z
      .array(
        z
          .object({
            slug: z.string().regex(/^[a-z0-9-]{1,64}$/),
            quantity: z.number().int().min(1).max(shopConfig.maxQuantityPerLine),
          })
          .strict(),
      )
      .min(1)
      .max(20),
    acceptTerms: z.literal(true),
  })
  .strict();

export type CheckoutRequest = z.infer<typeof checkoutRequestSchema>;
