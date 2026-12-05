import { NextResponse, type NextRequest } from 'next/server';
import { prisma } from '@/lib/db';
import { ConfigurationError, siteUrl } from '@/lib/env';
import { attachCheckoutSession, createPendingOrder } from '@/lib/orders';
import { priceCart } from '@/lib/pricing';
import { clientIp, rateLimit } from '@/lib/rate-limit';
import { shopConfig } from '@/lib/shop-config';
import { getStripe } from '@/lib/stripe';
import { checkoutRequestSchema } from '@/lib/validation';

const MAX_BODY_BYTES = 8 * 1024;

function error(status: number, message: string) {
  return NextResponse.json({ error: message }, { status });
}

/**
 * Crée une commande « en attente » puis une session Stripe Checkout (page de
 * paiement hébergée par Stripe : aucune donnée de carte ne transite ici).
 */
export async function POST(request: NextRequest) {
  // Protection CSRF : requête JSON obligatoire et provenant de notre origine.
  const origin = request.headers.get('origin');
  if (!origin || origin !== new URL(siteUrl()).origin) return error(403, 'Origine non autorisée.');
  if (!request.headers.get('content-type')?.includes('application/json')) return error(415, 'Format non pris en charge.');

  if (!rateLimit(`checkout:${clientIp(request.headers)}`, 10, 60_000)) {
    return error(429, 'Trop de tentatives. Merci de réessayer dans une minute.');
  }

  const raw = await request.text();
  if (raw.length > MAX_BODY_BYTES) return error(413, 'Requête trop volumineuse.');

  let body: unknown;
  try {
    body = JSON.parse(raw);
  } catch {
    return error(400, 'Requête invalide.');
  }
  const parsed = checkoutRequestSchema.safeParse(body);
  if (!parsed.success) {
    return error(400, 'Votre panier est invalide ou les conditions générales de vente n’ont pas été acceptées.');
  }

  const cart = priceCart(parsed.data.items);
  if (cart.errors.length > 0 || cart.lines.length === 0) {
    return error(409, 'Certains articles de votre panier ne sont plus disponibles. Merci de vérifier votre panier.');
  }

  try {
    const stripe = getStripe();
    const order = await createPendingOrder(prisma, cart);
    const base = siteUrl();

    const session = await stripe.checkout.sessions.create(
      {
        mode: 'payment',
        locale: 'fr',
        client_reference_id: order.id,
        metadata: { orderId: order.id, orderNumber: order.number },
        payment_intent_data: { metadata: { orderId: order.id, orderNumber: order.number } },
        line_items: cart.lines.map((line) => ({
          quantity: line.quantity,
          price_data: {
            currency: shopConfig.currency,
            unit_amount: line.unitPriceCents,
            product_data: { name: line.name },
          },
        })),
        shipping_address_collection: { allowed_countries: [...shopConfig.shippingCountries] },
        shipping_options: [
          {
            shipping_rate_data: {
              type: 'fixed_amount',
              display_name: cart.freeShipping ? `${shopConfig.shippingLabel} — offerte` : shopConfig.shippingLabel,
              fixed_amount: { amount: cart.shippingCents, currency: shopConfig.currency },
            },
          },
        ],
        phone_number_collection: { enabled: true },
        success_url: `${base}/commande/confirmation?session_id={CHECKOUT_SESSION_ID}`,
        cancel_url: `${base}/panier?paiement=annule`,
        expires_at: Math.floor(Date.now() / 1000) + 60 * 60,
      },
      { idempotencyKey: `checkout-${order.id}` },
    );

    await attachCheckoutSession(prisma, order.id, session.id);
    if (!session.url) return error(502, 'Le service de paiement est momentanément indisponible.');
    return NextResponse.json({ url: session.url });
  } catch (cause) {
    if (cause instanceof ConfigurationError) {
      console.error('[checkout] configuration', cause.message);
      return error(503, 'Le paiement en ligne n’est pas encore configuré sur cette boutique.');
    }
    console.error('[checkout] échec de création de session', cause instanceof Error ? cause.name : 'unknown');
    return error(502, 'Le service de paiement est momentanément indisponible. Merci de réessayer.');
  }
}
