import 'server-only';
import Stripe from 'stripe';
import { getServerEnv } from './env';

let client: Stripe | undefined;

export function getStripe(): Stripe {
  if (!client) {
    client = new Stripe(getServerEnv().STRIPE_SECRET_KEY, {
      appInfo: { name: 'maison-valene-boutique' },
      maxNetworkRetries: 2,
    });
  }
  return client;
}
