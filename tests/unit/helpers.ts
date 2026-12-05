import type Stripe from 'stripe';

let counter = 0;

export function sessionEvent(
  type: string,
  session: Partial<Stripe.Checkout.Session> & { id: string },
  id = `evt_test_${++counter}_${Date.now()}`,
): Stripe.Event {
  return {
    id,
    object: 'event',
    type,
    data: {
      object: {
        object: 'checkout.session',
        currency: 'eur',
        payment_status: 'paid',
        customer_details: { email: 'client@example.com', name: 'Client Test' },
        collected_information: null,
        payment_intent: `pi_test_${counter}`,
        ...session,
      },
    },
  } as unknown as Stripe.Event;
}

export function refundEvent(paymentIntent: string, amount: number, refunded: number): Stripe.Event {
  return {
    id: `evt_refund_${++counter}_${Date.now()}`,
    object: 'event',
    type: 'charge.refunded',
    data: { object: { object: 'charge', payment_intent: paymentIntent, amount, amount_refunded: refunded } },
  } as unknown as Stripe.Event;
}
