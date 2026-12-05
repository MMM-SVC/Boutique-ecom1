# Guide pour les agents de code — boutique Maison Valène

Boutique e-commerce autonome (Next.js 16 App Router, React 19, TypeScript,
Prisma 6, Stripe Checkout). Langue du site : français, tutoiement côté client.
Le cahier des charges et les points ouverts sont dans `docs/`.

## Règles non négociables

- **Prix côté serveur** : un montant ne vient jamais du navigateur. Le serveur
  recalcule tout avec `lib/pricing.ts` à partir de `lib/catalog.ts`.
- **Paiement** : seul un webhook Stripe à signature vérifiée peut passer une
  commande à `PAID` (`lib/orders.ts`). Ne jamais marquer une commande payée
  depuis une page de retour ou un appel client.
- **Idempotence** : tout nouveau traitement d'événement passe par
  `processStripeEvent` (enregistrement `StripeEvent` dans la même transaction).
- **Aucune donnée carte**, aucun secret ni donnée personnelle dans le code, les
  logs, les tests ou Git. Les secrets vivent dans `.env` (ignoré) ; mettre à jour
  `.env.example` (valeurs factices) quand une variable est ajoutée.
- **Validation** : chaque entrée d'API passe par un schéma Zod `.strict()`.
- **CSP** : pas de script inline ni de domaine tiers sans mettre à jour
  `proxy.ts`. Tout traceur d'audience ou publicitaire n'est chargé qu'après
  `hasConsent()` (`components/CookieConsent.tsx`).
- **Pas de contenu inventé présenté comme réel** : aucun avis client, note,
  chiffre de ventes ou allégation santé (repousse, chute) fictifs.
- **Mentions légales** : ne pas remplacer un `[À COMPLÉTER]` par une valeur
  supposée ; demander à l'utilisatrice. Lister les nouvelles inconnues dans
  `docs/A-CONFIRMER.md`.
- **Base de données** : modifier `prisma/schema.prisma` puis créer une migration
  versionnée (`npx prisma migrate dev --name <nom>`). Jamais de reset sur une
  base autre que la base de test.

## Conventions

- Next.js 16 : `proxy.ts` remplace `middleware.ts` ; `params` et `searchParams`
  sont des `Promise` (les `await`). Doc embarquée : `node_modules/next/dist/docs/`.
- Variables serveur lues à l'exécution : `SITE_URL` (pas de `NEXT_PUBLIC_` pour
  ce qui sert aux contrôles de sécurité : ces variables sont figées au build).
- Montants en centimes (`Int`), affichage via `formatPrice` (`lib/money.ts`).
- Composants serveur par défaut ; `'use client'` seulement si état ou événements.
- Styles dans `app/globals.css` (variables de marque en tête de fichier), classes
  en kebab-case façon BEM (`bloc__element--variante`).
- Accessibilité : libellés sur les boutons-icônes, `role="status"`/`alert` pour
  les messages, navigation clavier, `alt` descriptifs en français.
- Images dans `public/images/` en WebP, largeur et hauteur réelles passées à
  `next/image`.

## Vérifications avant de terminer une tâche

```bash
npm run lint && npm test && npm run build
```

Pour un changement d'interface ou de parcours : `npm run test:e2e` (après build,
avec `DATABASE_URL=file:./e2e.db npx prisma migrate deploy` la première fois).
Ajouter ou adapter les tests des fonctionnalités critiques (prix, commande,
paiement, sécurité).

## Carte du projet

```
app/                 pages et routes API (checkout, webhooks/stripe, health)
components/          interface (CartProvider, CartView, CookieConsent…)
lib/catalog.ts       produits, prix, textes, INCI, images
lib/shop-config.ts   livraison, remises, identité vendeur, version du consentement
lib/pricing.ts       calcul du panier (pur, partagé client/serveur)
lib/orders.ts        commandes + traitement des webhooks Stripe
prisma/              schéma + migrations
tests/unit           Vitest (base SQLite de test recréée à chaque lancement)
tests/e2e            Playwright (desktop + mobile)
docs/                architecture & ADR, checklist de mise en ligne, points à confirmer
archive/             ancien thème Shopify (référence uniquement, ne pas modifier)
```
