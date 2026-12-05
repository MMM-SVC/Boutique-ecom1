'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useEffect, useState } from 'react';
import { getProduct } from '@/lib/catalog';
import { formatPrice } from '@/lib/money';
import { priceCart } from '@/lib/pricing';
import { shopConfig } from '@/lib/shop-config';
import { useCart } from './CartProvider';
import { Icon } from './Icon';

export function CartView() {
  const { lines, ready, setQuantity, remove } = useCart();
  const [acceptTerms, setAcceptTerms] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [message, setMessage] = useState<string | null>(null);

  useEffect(() => {
    if (new URLSearchParams(window.location.search).get('paiement') === 'annule') {
      setMessage('Le paiement a été annulé. Ton panier est toujours là si tu souhaites réessayer.');
    }
  }, []);

  if (!ready) return <p className="muted" aria-busy="true">Chargement du panier…</p>;

  // Aperçu calculé dans le navigateur ; le serveur recalcule tout au moment du paiement.
  const cart = priceCart(lines);
  const unavailable = cart.errors.map((error) => error.slug);

  if (lines.length === 0) {
    return (
      <div className="empty">
        <p>Ton panier est vide.</p>
        <Link className="button" href="/#offres">Découvrir nos offres</Link>
      </div>
    );
  }

  const remaining = shopConfig.freeShippingThresholdCents - cart.subtotalCents;

  async function checkout() {
    setMessage(null);
    if (!acceptTerms) {
      setMessage('Merci d’accepter les conditions générales de vente pour continuer.');
      return;
    }
    setSubmitting(true);
    try {
      const response = await fetch('/api/checkout', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ items: lines, acceptTerms: true }),
      });
      const data = (await response.json().catch(() => ({}))) as { url?: string; error?: string };
      if (response.ok && data.url) {
        window.location.assign(data.url);
        return;
      }
      setMessage(data.error ?? 'Une erreur est survenue. Merci de réessayer.');
    } catch {
      setMessage('Connexion impossible. Vérifie ta connexion internet et réessaie.');
    }
    setSubmitting(false);
  }

  return (
    <div className="cart">
      <ul className="cart__items" aria-label="Articles du panier">
        {lines.map((line) => {
          const product = getProduct(line.slug);
          const priced = cart.lines.filter((item) => item.slug === line.slug);
          const lineTotal = priced.reduce((sum, item) => sum + item.lineTotalCents, 0);
          return (
            <li key={line.slug} className="cart-item">
              {product && (
                <Image className="cart-item__image" src={product.images[0].src} alt="" width={product.images[0].width} height={product.images[0].height} sizes="96px" />
              )}
              <div className="cart-item__details">
                {product ? <Link href={`/produits/${product.slug}`} className="cart-item__title">{product.shortName}</Link> : <span>Produit indisponible</span>}
                {product && <p className="muted small">{formatPrice(product.priceCents)} l’unité</p>}
                {priced.filter((item) => item.promo).map((item) => (
                  <p key={item.name} className="cart-item__promo">Offre duo : {item.quantity} × {formatPrice(item.unitPriceCents)}</p>
                ))}
                {unavailable.includes(line.slug) && <p className="error small">Cet article n’est pas disponible à la commande.</p>}
                <div className="cart-item__actions">
                  <div className="quantity quantity--small" role="group" aria-label={`Quantité pour ${product?.shortName ?? line.slug}`}>
                    <button type="button" className="quantity__button" aria-label="Diminuer la quantité" onClick={() => setQuantity(line.slug, line.quantity - 1)}>−</button>
                    <span className="quantity__value">{line.quantity}</span>
                    <button type="button" className="quantity__button" aria-label="Augmenter la quantité" onClick={() => setQuantity(line.slug, line.quantity + 1)}>+</button>
                  </div>
                  <button type="button" className="link-button" onClick={() => remove(line.slug)}>Retirer</button>
                </div>
              </div>
              <p className="cart-item__total">{formatPrice(lineTotal)}</p>
            </li>
          );
        })}
      </ul>

      <aside className="cart__summary" aria-labelledby="summary-title">
        <h2 id="summary-title" className="cart__summary-title">Récapitulatif</h2>
        <p className="cart__shipping-note">
          {cart.freeShipping ? (
            <><Icon name="truck" /> La livraison t’est offerte.</>
          ) : (
            <>Plus que <strong>{formatPrice(Math.max(0, remaining))}</strong> pour la livraison offerte (ou choisis le Reset 30 Jours™).</>
          )}
        </p>
        <dl className="cart__totals">
          <div><dt>Sous-total</dt><dd>{formatPrice(cart.subtotalCents)}</dd></div>
          {cart.savingsCents > 0 && <div><dt>Dont économie offre duo</dt><dd>−{formatPrice(cart.savingsCents)}</dd></div>}
          <div><dt>Livraison ({shopConfig.shippingLabel.toLowerCase()})</dt><dd>{cart.shippingCents === 0 ? 'Offerte' : formatPrice(cart.shippingCents)}</dd></div>
          <div className="cart__total"><dt>Total TTC</dt><dd>{formatPrice(cart.totalCents)}</dd></div>
        </dl>
        <p className="small muted">TVA incluse. {shopConfig.shippingDelay}. Le montant définitif est confirmé sur la page de paiement.</p>

        <label className="checkbox">
          <input type="checkbox" checked={acceptTerms} onChange={(event) => setAcceptTerms(event.target.checked)} />
          <span>
            J’ai lu et j’accepte les <Link href="/cgv" target="_blank">conditions générales de vente</Link> et la{' '}
            <Link href="/confidentialite" target="_blank">politique de confidentialité</Link>.
          </span>
        </label>

        <button type="button" className="button button--full" onClick={checkout} disabled={submitting || cart.errors.length > 0} aria-busy={submitting}>
          {submitting ? 'Redirection vers le paiement…' : 'Passer au paiement sécurisé'}
        </button>
        {message && <p className="error" role="alert">{message}</p>}
        <p className="small muted cart__secure"><Icon name="shield" /> Paiement sécurisé par Stripe. Nous ne voyons ni ne stockons jamais tes données bancaires.</p>
      </aside>
    </div>
  );
}
