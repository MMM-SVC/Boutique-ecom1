'use client';

import Link from 'next/link';
import { useEffect, useState } from 'react';
import { shopConfig } from '@/lib/shop-config';

/**
 * Gestion du consentement aux cookies (recommandations CNIL) :
 * Accepter / Refuser / Personnaliser avec la même facilité, choix modifiable
 * à tout moment, preuve du choix (date + version) conservée dans le navigateur.
 *
 * Aujourd'hui la boutique n'utilise AUCUN traceur soumis au consentement.
 * Avant d'ajouter un outil de mesure d'audience ou un pixel publicitaire,
 * le charger uniquement si hasConsent('audience' | 'marketing') est vrai.
 */
const STORAGE_KEY = 'mv-consent';
const OPEN_EVENT = 'mv-consent-open';
export const CHANGE_EVENT = 'mv-consent-change';

export type ConsentCategory = 'audience' | 'marketing';
type ConsentRecord = { version: string; date: string; choices: Record<ConsentCategory, boolean> };

function readConsent(): ConsentRecord | null {
  try {
    const record = JSON.parse(window.localStorage.getItem(STORAGE_KEY) ?? 'null') as ConsentRecord | null;
    return record?.version === shopConfig.consentVersion ? record : null;
  } catch {
    return null;
  }
}

export function hasConsent(category: ConsentCategory): boolean {
  return readConsent()?.choices[category] === true;
}

export function CookieConsent() {
  const [open, setOpen] = useState(false);
  const [customize, setCustomize] = useState(false);
  const [choices, setChoices] = useState<Record<ConsentCategory, boolean>>({ audience: false, marketing: false });

  useEffect(() => {
    const existing = readConsent();
    if (existing) setChoices(existing.choices);
    else setOpen(true);
    const reopen = () => {
      setCustomize(true);
      setOpen(true);
    };
    window.addEventListener(OPEN_EVENT, reopen);
    return () => window.removeEventListener(OPEN_EVENT, reopen);
  }, []);

  const save = (next: Record<ConsentCategory, boolean>) => {
    const record: ConsentRecord = { version: shopConfig.consentVersion, date: new Date().toISOString(), choices: next };
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(record));
    window.dispatchEvent(new CustomEvent(CHANGE_EVENT, { detail: record }));
    setChoices(next);
    setOpen(false);
    setCustomize(false);
  };

  if (!open) return null;

  return (
    <div className="consent" role="dialog" aria-modal="false" aria-labelledby="consent-title">
      <p id="consent-title" className="consent__title">Vos choix en matière de cookies</p>
      <p className="consent__text">
        Nous utilisons uniquement les cookies nécessaires au fonctionnement de la boutique (panier, paiement). Avec
        votre accord, nous pourrions aussi mesurer l’audience ou personnaliser nos publicités.{' '}
        <Link href="/cookies">En savoir plus</Link>
      </p>

      {customize && (
        <fieldset className="consent__options">
          <legend className="visually-hidden">Catégories de cookies</legend>
          <label>
            <input type="checkbox" checked disabled /> Nécessaires (toujours actifs)
          </label>
          <label>
            <input
              type="checkbox"
              checked={choices.audience}
              onChange={(event) => setChoices({ ...choices, audience: event.target.checked })}
            />{' '}
            Mesure d’audience
          </label>
          <label>
            <input
              type="checkbox"
              checked={choices.marketing}
              onChange={(event) => setChoices({ ...choices, marketing: event.target.checked })}
            />{' '}
            Publicité personnalisée
          </label>
        </fieldset>
      )}

      <div className="consent__actions">
        <button type="button" className="button button--outline button--small" onClick={() => save({ audience: false, marketing: false })}>
          Tout refuser
        </button>
        {customize ? (
          <button type="button" className="button button--outline button--small" onClick={() => save(choices)}>
            Enregistrer mes choix
          </button>
        ) : (
          <button type="button" className="button button--outline button--small" onClick={() => setCustomize(true)}>
            Personnaliser
          </button>
        )}
        <button type="button" className="button button--small" onClick={() => save({ audience: true, marketing: true })}>
          Tout accepter
        </button>
      </div>
    </div>
  );
}

export function ManageCookiesButton() {
  return (
    <button type="button" className="link-button" onClick={() => window.dispatchEvent(new Event(OPEN_EVENT))}>
      Gérer mes cookies
    </button>
  );
}
