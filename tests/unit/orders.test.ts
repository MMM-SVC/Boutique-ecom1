import { afterAll, beforeEach, describe, expect, it } from 'vitest';
import { SLUGS } from '@/lib/catalog';
import { prisma } from '@/lib/db';
import { ORDER_STATUS } from '@/lib/order-status';
import { attachCheckoutSession, createPendingOrder, generateOrderNumber, processStripeEvent } from '@/lib/orders';
import { priceCart } from '@/lib/pricing';
import { refundEvent, sessionEvent } from './helpers';

async function pendingOrder(sessionId: string) {
  const order = await createPendingOrder(prisma, priceCart([{ slug: SLUGS.reset, quantity: 1 }]));
  await attachCheckoutSession(prisma, order.id, sessionId);
  return order;
}

describe('cycle de vie des commandes (base SQLite de test)', () => {
  beforeEach(async () => {
    await prisma.stripeEvent.deleteMany();
    await prisma.order.deleteMany();
  });
  afterAll(async () => prisma.$disconnect());

  it('crée une commande en attente avec les montants calculés côté serveur', async () => {
    const order = await pendingOrder('cs_test_create');
    expect(order.status).toBe(ORDER_STATUS.PENDING);
    expect(order.totalCents).toBe(4990);
    expect(order.items).toHaveLength(1);
    expect(order.number).toMatch(/^MV-[2-9A-Z]{6}$/);
  });

  it('refuse de créer une commande depuis un panier invalide', async () => {
    await expect(createPendingOrder(prisma, priceCart([{ slug: SLUGS.club, quantity: 1 }]))).rejects.toThrow();
  });

  it('passe à PAID sur un paiement confirmé au bon montant', async () => {
    const order = await pendingOrder('cs_test_paid');
    const outcome = await processStripeEvent(
      prisma,
      sessionEvent('checkout.session.completed', { id: 'cs_test_paid', amount_total: 4990, metadata: { orderId: order.id } }),
    );
    expect(outcome).toBe('processed');
    const saved = await prisma.order.findUniqueOrThrow({ where: { id: order.id } });
    expect(saved.status).toBe(ORDER_STATUS.PAID);
    expect(saved.paidAt).not.toBeNull();
    expect(saved.email).toBe('client@example.com');
  });

  it('est idempotent : un événement rejoué n’est appliqué qu’une fois', async () => {
    const order = await pendingOrder('cs_test_dup');
    const event = sessionEvent('checkout.session.completed', { id: 'cs_test_dup', amount_total: 4990 }, 'evt_same_id');
    expect(await processStripeEvent(prisma, event)).toBe('processed');
    expect(await processStripeEvent(prisma, event)).toBe('duplicate');
    expect(await prisma.stripeEvent.count()).toBe(1);
    expect((await prisma.order.findUniqueOrThrow({ where: { id: order.id } })).status).toBe(ORDER_STATUS.PAID);
  });

  it('met en revue un paiement dont le montant ne correspond pas', async () => {
    const order = await pendingOrder('cs_test_amount');
    await processStripeEvent(prisma, sessionEvent('checkout.session.completed', { id: 'cs_test_amount', amount_total: 100 }));
    const saved = await prisma.order.findUniqueOrThrow({ where: { id: order.id } });
    expect(saved.status).toBe(ORDER_STATUS.NEEDS_REVIEW);
    expect(saved.paidAt).toBeNull();
  });

  it('ignore une session dont la métadonnée ne correspond pas à la commande', async () => {
    await pendingOrder('cs_test_meta');
    const outcome = await processStripeEvent(
      prisma,
      sessionEvent('checkout.session.completed', { id: 'cs_test_meta', amount_total: 4990, metadata: { orderId: 'autre' } }),
    );
    expect(outcome).toBe('order_not_found');
  });

  it('gère les paiements différés : en cours puis échoué', async () => {
    const order = await pendingOrder('cs_test_async');
    await processStripeEvent(prisma, sessionEvent('checkout.session.completed', { id: 'cs_test_async', amount_total: 4990, payment_status: 'unpaid' }));
    expect((await prisma.order.findUniqueOrThrow({ where: { id: order.id } })).status).toBe(ORDER_STATUS.PAYMENT_PROCESSING);
    await processStripeEvent(prisma, sessionEvent('checkout.session.async_payment_failed', { id: 'cs_test_async' }));
    expect((await prisma.order.findUniqueOrThrow({ where: { id: order.id } })).status).toBe(ORDER_STATUS.FAILED);
  });

  it('annule une session expirée mais ne touche pas une commande payée', async () => {
    const pending = await pendingOrder('cs_test_expired');
    await processStripeEvent(prisma, sessionEvent('checkout.session.expired', { id: 'cs_test_expired' }));
    expect((await prisma.order.findUniqueOrThrow({ where: { id: pending.id } })).status).toBe(ORDER_STATUS.CANCELED);

    const paid = await pendingOrder('cs_test_paid_then_expired');
    await processStripeEvent(prisma, sessionEvent('checkout.session.completed', { id: 'cs_test_paid_then_expired', amount_total: 4990 }));
    expect(await processStripeEvent(prisma, sessionEvent('checkout.session.expired', { id: 'cs_test_paid_then_expired' }))).toBe('ignored');
    expect((await prisma.order.findUniqueOrThrow({ where: { id: paid.id } })).status).toBe(ORDER_STATUS.PAID);
  });

  it('enregistre les remboursements partiels puis totaux', async () => {
    const order = await pendingOrder('cs_test_refund');
    await processStripeEvent(
      prisma,
      sessionEvent('checkout.session.completed', { id: 'cs_test_refund', amount_total: 4990, payment_intent: 'pi_refund_1' }),
    );
    await processStripeEvent(prisma, refundEvent('pi_refund_1', 4990, 1000));
    let saved = await prisma.order.findUniqueOrThrow({ where: { id: order.id } });
    expect(saved).toMatchObject({ status: ORDER_STATUS.PARTIALLY_REFUNDED, amountRefundedCents: 1000 });
    await processStripeEvent(prisma, refundEvent('pi_refund_1', 4990, 4990));
    saved = await prisma.order.findUniqueOrThrow({ where: { id: order.id } });
    expect(saved).toMatchObject({ status: ORDER_STATUS.REFUNDED, amountRefundedCents: 4990 });
  });

  it('ignore les types d’événements non gérés', async () => {
    expect(await processStripeEvent(prisma, sessionEvent('customer.created', { id: 'cs_x' }))).toBe('ignored');
  });

  it('génère des numéros de commande uniques', () => {
    const numbers = new Set(Array.from({ length: 500 }, generateOrderNumber));
    expect(numbers.size).toBe(500);
  });
});
