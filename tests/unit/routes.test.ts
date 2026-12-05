import Stripe from 'stripe';
import { afterAll, beforeEach, describe, expect, it, vi } from 'vitest';
import { NextRequest } from 'next/server';

const createSession = vi.fn();
vi.mock('@/lib/stripe', async () => {
  const actual = await vi.importActual<typeof import('stripe')>('stripe');
  const real = new actual.default('sk_test_fake_key_for_unit_tests');
  return { getStripe: () => ({ checkout: { sessions: { create: createSession } }, webhooks: real.webhooks }) };
});

import { POST as checkout } from '@/app/api/checkout/route';
import { POST as webhook } from '@/app/api/webhooks/stripe/route';
import { prisma } from '@/lib/db';
import { ORDER_STATUS } from '@/lib/order-status';
import { resetRateLimits } from '@/lib/rate-limit';

const ORIGIN = 'http://localhost:3000';

function checkoutRequest(body: unknown, headers: Record<string, string> = {}) {
  return new NextRequest(`${ORIGIN}/api/checkout`, {
    method: 'POST',
    headers: { origin: ORIGIN, 'content-type': 'application/json', 'x-forwarded-for': '203.0.113.7', ...headers },
    body: typeof body === 'string' ? body : JSON.stringify(body),
  });
}

describe('POST /api/checkout', () => {
  beforeEach(async () => {
    resetRateLimits();
    createSession.mockReset();
    createSession.mockImplementation(async (params) => ({ id: `cs_test_${Math.random().toString(36).slice(2, 12)}`, url: 'https://checkout.stripe.com/c/pay/test', params }));
    await prisma.order.deleteMany();
  });
  afterAll(async () => prisma.$disconnect());

  it('crée une commande et une session avec les prix du serveur', async () => {
    const response = await checkout(checkoutRequest({ items: [{ slug: 'brosse-massante-cuir-chevelu', quantity: 1 }, { slug: 'serum-exfoliant-cuir-chevelu', quantity: 1 }], acceptTerms: true }));
    expect(response.status).toBe(200);
    expect(await response.json()).toEqual({ url: 'https://checkout.stripe.com/c/pay/test' });

    const [params, options] = createSession.mock.calls[0];
    expect(params.line_items.map((l: { price_data: { unit_amount: number } }) => l.price_data.unit_amount)).toEqual([1990, 2490]);
    expect(params.shipping_options[0].shipping_rate_data.fixed_amount.amount).toBe(490);
    expect(options.idempotencyKey).toMatch(/^checkout-/);

    const order = await prisma.order.findFirstOrThrow();
    expect(order).toMatchObject({ status: ORDER_STATUS.PENDING, totalCents: 1990 + 2490 + 490 });
    expect(order.stripeSessionId).toMatch(/^cs_test_/);
  });

  it('refuse une origine étrangère (CSRF)', async () => {
    const response = await checkout(checkoutRequest({ items: [{ slug: 'reset-30-jours', quantity: 1 }], acceptTerms: true }, { origin: 'https://evil.example' }));
    expect(response.status).toBe(403);
    expect(createSession).not.toHaveBeenCalled();
  });

  it('refuse un corps invalide ou falsifié', async () => {
    expect((await checkout(checkoutRequest('{pas du json'))).status).toBe(400);
    expect((await checkout(checkoutRequest({ items: [{ slug: 'reset-30-jours', quantity: 1, priceCents: 1 }], acceptTerms: true }))).status).toBe(400);
    expect((await checkout(checkoutRequest({ items: [{ slug: 'reset-30-jours', quantity: 1 }], acceptTerms: false }))).status).toBe(400);
  });

  it('refuse un produit indisponible', async () => {
    const response = await checkout(checkoutRequest({ items: [{ slug: 'scalp-club', quantity: 1 }], acceptTerms: true }));
    expect(response.status).toBe(409);
  });

  it('limite le nombre de tentatives par IP', async () => {
    const body = { items: [{ slug: 'reset-30-jours', quantity: 1 }], acceptTerms: true };
    for (let i = 0; i < 10; i++) expect((await checkout(checkoutRequest(body))).status).toBe(200);
    expect((await checkout(checkoutRequest(body))).status).toBe(429);
  });
});

describe('POST /api/webhooks/stripe', () => {
  const secret = 'whsec_fake_secret_for_unit_tests';
  const stripe = new Stripe('sk_test_fake_key_for_unit_tests');

  function webhookRequest(payload: string, signature?: string) {
    return new NextRequest(`${ORIGIN}/api/webhooks/stripe`, {
      method: 'POST',
      headers: signature ? { 'stripe-signature': signature } : {},
      body: payload,
    });
  }

  it('rejette un événement sans signature ou mal signé', async () => {
    const payload = JSON.stringify({ id: 'evt_forged', type: 'checkout.session.completed', data: { object: {} } });
    expect((await webhook(webhookRequest(payload))).status).toBe(400);
    const forged = stripe.webhooks.generateTestHeaderString({ payload, secret: 'whsec_mauvais_secret' });
    expect((await webhook(webhookRequest(payload, forged))).status).toBe(400);
  });

  it('accepte un événement correctement signé', async () => {
    const payload = JSON.stringify({ id: `evt_signed_${Date.now()}`, object: 'event', type: 'customer.created', data: { object: {} } });
    const signature = stripe.webhooks.generateTestHeaderString({ payload, secret });
    const response = await webhook(webhookRequest(payload, signature));
    expect(response.status).toBe(200);
    expect(await response.json()).toMatchObject({ received: true, outcome: 'ignored' });
  });
});
