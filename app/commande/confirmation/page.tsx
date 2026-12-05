import type { Metadata } from 'next';
import Link from 'next/link';
import { ClearCart } from '@/components/ClearCart';
import { prisma } from '@/lib/db';
import { formatPrice } from '@/lib/money';
import { ORDER_STATUS } from '@/lib/order-status';

export const metadata: Metadata = { title: 'Confirmation de commande', robots: { index: false } };

type Props = { searchParams: Promise<{ session_id?: string }> };

/**
 * Page de retour après paiement. Elle n'est PAS une preuve de paiement :
 * elle affiche le statut enregistré à partir du webhook Stripe vérifié.
 */
export default async function ConfirmationPage({ searchParams }: Props) {
  const sessionId = (await searchParams).session_id;
  const order =
    sessionId && /^cs_[A-Za-z0-9_]{10,200}$/.test(sessionId)
      ? await prisma.order.findUnique({ where: { stripeSessionId: sessionId }, include: { items: true } })
      : null;

  if (!order) {
    return (
      <div className="container container--narrow page text-center">
        <h1>Commande introuvable</h1>
        <p>Nous ne retrouvons pas cette commande. Si tu as été débité·e, écris-nous via la page contact.</p>
        <Link className="button" href="/contact">Nous contacter</Link>
      </div>
    );
  }

  const paid = order.status === ORDER_STATUS.PAID;
  return (
    <div className="container container--narrow page text-center">
      {paid && <ClearCart />}
      <p className="eyebrow">Commande {order.number}</p>
      {paid ? (
        <>
          <h1>Merci pour ta commande !</h1>
          <p>Ton paiement est confirmé. Tu vas recevoir un e-mail de confirmation{order.email ? ` à ${order.email}` : ''}.</p>
        </>
      ) : order.status === ORDER_STATUS.PENDING || order.status === ORDER_STATUS.PAYMENT_PROCESSING ? (
        <>
          <h1>Paiement en cours de vérification</h1>
          <p>Nous attendons la confirmation de ton paiement par notre prestataire. Actualise cette page dans quelques instants.</p>
          <Link className="button button--outline" href={`/commande/confirmation?session_id=${sessionId}`}>Actualiser</Link>
        </>
      ) : (
        <>
          <h1>Paiement non abouti</h1>
          <p>Ton paiement n’a pas été finalisé. Aucun montant n’a été débité pour cette tentative.</p>
          <Link className="button" href="/panier">Retour au panier</Link>
        </>
      )}

      <dl className="order-summary">
        {order.items.map((item) => (
          <div key={item.id}><dt>{item.quantity} × {item.name}</dt><dd>{formatPrice(item.unitPriceCents * item.quantity)}</dd></div>
        ))}
        <div><dt>Livraison</dt><dd>{order.shippingCents === 0 ? 'Offerte' : formatPrice(order.shippingCents)}</dd></div>
        <div className="cart__total"><dt>Total TTC</dt><dd>{formatPrice(order.totalCents)}</dd></div>
      </dl>
      <Link className="link" href="/">Retour à l’accueil</Link>
    </div>
  );
}
