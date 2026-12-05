import 'server-only';
import { z } from 'zod';

const schema = z.object({
  DATABASE_URL: z.string().min(1),
  SITE_URL: z.string().url(),
  STRIPE_SECRET_KEY: z.string().regex(/^sk_(test|live)_/, 'STRIPE_SECRET_KEY doit commencer par sk_test_ ou sk_live_'),
  STRIPE_WEBHOOK_SECRET: z.string().regex(/^whsec_/, 'STRIPE_WEBHOOK_SECRET doit commencer par whsec_'),
});

export type ServerEnv = z.infer<typeof schema>;

/** Lit et valide les variables d'environnement serveur (sans jamais les journaliser). */
export function getServerEnv(): ServerEnv {
  const parsed = schema.safeParse(process.env);
  if (!parsed.success) {
    const fields = parsed.error.issues.map((issue) => issue.path.join('.')).join(', ');
    throw new ConfigurationError(`Configuration serveur incomplète ou invalide : ${fields}`);
  }
  if (parsed.data.STRIPE_SECRET_KEY.startsWith('sk_live_') && process.env.NODE_ENV !== 'production') {
    throw new ConfigurationError('Clé Stripe live refusée hors production : utilisez une clé de test.');
  }
  return parsed.data;
}

export class ConfigurationError extends Error {}

export function siteUrl(): string {
  return (process.env.SITE_URL || 'http://localhost:3000').replace(/\/$/, '');
}
