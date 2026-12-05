import { randomBytes } from 'node:crypto';
import { Prisma, type PrismaClient } from '@prisma/client';
import type Stripe from 'stripe';
import type { PricedCart } from './pricing';
import { ORDER_STATUS, type OrderStatus } from './order-status';

/**
 * Cycle de vie des commandes.
 *
 * Règle d'or : une commande ne passe à « PAID » que sur un événement Stripe
 * dont la signature a été vérifiée (voir app/api/webhooks/stripe/route.ts) et
 * dont le montant correspond exactement au total calculé par le serveur.
 * La page de retour « merci » ne modifie jamais le statut.
 */

type Db = PrismaClient;

const NUMBER_ALPHABET = '23456789ABCDEFGHJKLMNPQRSTUVWXYZ';

export function generateOrderNumber(): string {
  const bytes = randomBytes(6);
  let suffix = '';
  for (const byte of bytes) suffix += NUMBER_ALPHABET[byte % NUMBER_ALPHABET.length];
  return `MV-${suffix}`;
}

export async function createPendingOrder(db: Db, cart: PricedCart) {
  if (cart.errors.length > 0 || cart.lines.length === 0) {
    throw new Error('Impossible de créer une commande à partir d’un panier invalide.');
  }
  return db.order.create({
    data: {
      number: generateOrderNumber(),
      status: ORDER_STATUS.PENDING,
      subtotalCents: cart.subtotalCents,
      shippingCents: cart.shippingCents,
      totalCents: cart.totalCents,
      items: {
        create: cart.lines.map((line) => ({
          productSlug: line.slug,
          name: line.name,
          unitPriceCents: line.unitPriceCents,
          quantity: line.quantity,
        })),
      },
    },
    include: { items: true },
  });
}

export async function attachCheckoutSession(db: Db, orderId: string, sessionId: string) {
  return db.order.update({ where: { id: orderId }, data: { stripeSessionId: sessionId } });
}

export type EventOutcome = 'processed' | 'duplicate' | 'ignored' | 'order_not_found';

/** Statuts finaux qu'un événement tardif ne doit pas écraser. */
const SETTLED: OrderStatus[] = [
  ORDER_STATUS.PAID,
  ORDER_STATUS.REFUNDED,
  ORDER_STATUS.PARTIALLY_REFUNDED,
  ORDER_STATUS.NEEDS_REVIEW,
];

/**
 * Applique un événement Stripe vérifié. Idempotent : l'identifiant de
 * l'événement est enregistré dans la même transaction que la mise à jour de la
 * commande ; un doublon est ignoré, et une erreur annule tout pour que Stripe
 * puisse renvoyer l'événement.
 */
export async function processStripeEvent(db: Db, event: Stripe.Event): Promise<EventOutcome> {
  if (await db.stripeEvent.findUnique({ where: { id: event.id } })) return 'duplicate';
  try {
    return await db.$transaction(async (tx) => {
      await tx.stripeEvent.create({ data: { id: event.id, type: event.type } });
      return applyEvent(tx as unknown as Db, event);
    });
  } catch (error) {
    if (error instanceof Prisma.PrismaClientKnownRequestError && error.code === 'P2002') {
      return 'duplicate';
    }
    throw error;
  }
}

async function applyEvent(db: Db, event: Stripe.Event): Promise<EventOutcome> {
  switch (event.type) {
    case 'checkout.session.completed':
    case 'checkout.session.async_payment_succeeded':
      return handleSessionPaidOrProcessing(db, event.data.object as Stripe.Checkout.Session);
    case 'checkout.session.async_payment_failed':
      return updateFromSession(db, event.data.object as Stripe.Checkout.Session, ORDER_STATUS.FAILED);
    case 'checkout.session.expired':
      return updateFromSession(db, event.data.object as Stripe.Checkout.Session, ORDER_STATUS.CANCELED);
    case 'charge.refunded':
      return handleRefund(db, event.data.object as Stripe.Charge);
    default:
      return 'ignored';
  }
}

async function findOrderForSession(db: Db, session: Stripe.Checkout.Session) {
  const order = await db.order.findUnique({ where: { stripeSessionId: session.id } });
  if (!order) return null;
  // Contrôle croisé : la métadonnée posée à la création doit correspondre.
  if (session.metadata?.orderId && session.metadata.orderId !== order.id) return null;
  return order;
}

async function handleSessionPaidOrProcessing(db: Db, session: Stripe.Checkout.Session): Promise<EventOutcome> {
  const order = await findOrderForSession(db, session);
  if (!order) return 'order_not_found';
  if (SETTLED.includes(order.status as OrderStatus)) return 'ignored';

  const shipping = session.collected_information?.shipping_details ?? null;
  const customer = {
    email: session.customer_details?.email ?? null,
    customerName: shipping?.name ?? session.customer_details?.name ?? null,
    shippingAddress: shipping?.address ? JSON.stringify(shipping.address) : null,
    stripePaymentIntentId: typeof session.payment_intent === 'string' ? session.payment_intent : session.payment_intent?.id ?? null,
  };

  if (session.payment_status !== 'paid') {
    // Moyen de paiement différé (ex. virement) : on attend l'événement async.
    await db.order.update({ where: { id: order.id }, data: { ...customer, status: ORDER_STATUS.PAYMENT_PROCESSING } });
    return 'processed';
  }

  const amountMatches = session.amount_total === order.totalCents && session.currency === order.currency;
  await db.order.update({
    where: { id: order.id },
    data: {
      ...customer,
      status: amountMatches ? ORDER_STATUS.PAID : ORDER_STATUS.NEEDS_REVIEW,
      paidAt: amountMatches ? new Date() : null,
    },
  });
  return 'processed';
}

async function updateFromSession(db: Db, session: Stripe.Checkout.Session, status: OrderStatus): Promise<EventOutcome> {
  const order = await findOrderForSession(db, session);
  if (!order) return 'order_not_found';
  if (SETTLED.includes(order.status as OrderStatus)) return 'ignored';
  await db.order.update({ where: { id: order.id }, data: { status } });
  return 'processed';
}

async function handleRefund(db: Db, charge: Stripe.Charge): Promise<EventOutcome> {
  const paymentIntentId = typeof charge.payment_intent === 'string' ? charge.payment_intent : charge.payment_intent?.id;
  if (!paymentIntentId) return 'order_not_found';
  const order = await db.order.findUnique({ where: { stripePaymentIntentId: paymentIntentId } });
  if (!order) return 'order_not_found';
  const fullyRefunded = charge.amount_refunded >= charge.amount;
  await db.order.update({
    where: { id: order.id },
    data: {
      amountRefundedCents: charge.amount_refunded,
      status: fullyRefunded ? ORDER_STATUS.REFUNDED : ORDER_STATUS.PARTIALLY_REFUNDED,
    },
  });
  return 'processed';
}
