import { NextResponse, type NextRequest } from 'next/server';
import { prisma } from '@/lib/db';
import { getServerEnv } from '@/lib/env';
import { processStripeEvent } from '@/lib/orders';
import { getStripe } from '@/lib/stripe';

/**
 * Webhook Stripe : seule source de vérité du statut de paiement.
 * La signature est vérifiée sur le corps brut ; tout événement non signé est rejeté.
 */
export async function POST(request: NextRequest) {
  const signature = request.headers.get('stripe-signature');
  if (!signature) return NextResponse.json({ error: 'Signature manquante.' }, { status: 400 });

  const payload = await request.text();
  let event;
  try {
    event = getStripe().webhooks.constructEvent(payload, signature, getServerEnv().STRIPE_WEBHOOK_SECRET);
  } catch {
    return NextResponse.json({ error: 'Signature invalide.' }, { status: 400 });
  }

  try {
    const outcome = await processStripeEvent(prisma, event);
    if (outcome === 'order_not_found') console.warn('[webhook] commande introuvable pour', event.type, event.id);
    return NextResponse.json({ received: true, outcome });
  } catch (cause) {
    console.error('[webhook] échec de traitement', event.type, event.id, cause instanceof Error ? cause.name : 'unknown');
    // 500 : Stripe renverra l'événement plus tard.
    return NextResponse.json({ error: 'Traitement impossible.' }, { status: 500 });
  }
}
