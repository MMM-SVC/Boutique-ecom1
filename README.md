# Maison Valène Paris — boutique en ligne

Boutique e-commerce du **Scalp Care System** (Méthode E.S.N™) : brosse massante,
sérum exfoliant, huile fortifiante au romarin, packs Reset 30 Jours™ et
Transformation 60 Jours™.

> **Version sans installation** : le dossier [`boutique-statique/`](boutique-statique/README.md)
> contient la boutique en simples fichiers HTML/CSS (ouverture par double-clic,
> paiement par liens Stripe, publication par glisser-déposer). C'est la version
> à utiliser sur un ordinateur sans droits d'installation. Le reste de ce dépôt
> est la version Next.js (serveur Node.js requis).

> **Statut : développement / préproduction.** La boutique n'est pas prête à
> vendre tant que les éléments de [`docs/A-CONFIRMER.md`](docs/A-CONFIRMER.md)
> et la [checklist de mise en ligne](docs/CHECKLIST-MISE-EN-LIGNE.md) ne sont
> pas traités.

## Technologies

| Rôle | Choix |
| --- | --- |
| Application (pages + API) | Next.js 16 (App Router), React 19, TypeScript |
| Base de données | Prisma 6 + SQLite en local (PostgreSQL recommandé en production) |
| Paiement | Stripe Checkout (page de paiement hébergée par Stripe) + webhooks signés |
| Validation | Zod |
| Tests | Vitest (unitaires + intégration sur base de test), Playwright (parcours) |

Détails et justification : [`docs/ARCHITECTURE.md`](docs/ARCHITECTURE.md).

## Travailler sans rien installer (Mac géré, pas de droits admin) : GitHub Codespaces

Le projet contient une configuration `.devcontainer/` : un Codespace (ordinateur
dans le cloud, Node.js déjà installé) se prépare tout seul.

1. Dans VS Code, installer l'extension **GitHub Codespaces** (éditeur : GitHub).
2. Palette de commandes (`Cmd + Maj + P`) → **Codespaces: Create New Codespace** →
   choisir le dépôt `MMM-SVC/Boutique-ecom1`, puis la branche du projet.
   (Ou depuis github.com : bouton vert **Code** → onglet **Codespaces** → **Create codespace**.)
3. Attendre la fin de la préparation (installation et base de données automatiques, 2 à 4 minutes).
4. Dans le terminal du Codespace :

```bash
npm run dev
```

5. VS Code propose d'ouvrir le port 3000 dans le navigateur : c'est le site.

Les modifications se font comme en local ; penser à enregistrer son travail avec Git
(onglet « Contrôle de code source » → Valider → Synchroniser). Arrêter le Codespace
quand on ne s'en sert pas (il s'arrête seul après 30 minutes d'inactivité).

## Installation locale

Prérequis : Node.js 20.9 ou plus récent (22 recommandé).

```bash
npm install
```

```bash
cp .env.example .env
```

Renseigner `.env` (jamais commité). Créer la base locale :

```bash
npx prisma migrate dev
```

Lancer le site sur http://localhost:3000 :

```bash
npm run dev
```

Sans clé Stripe, tout fonctionne sauf le paiement : le panier affiche
« Le paiement en ligne n'est pas encore configuré ».

### Tester le paiement (mode test Stripe)

1. Créer un compte Stripe, rester en **mode test**, copier la clé secrète `sk_test_…` dans `STRIPE_SECRET_KEY`.
2. Installer la [Stripe CLI](https://docs.stripe.com/stripe-cli), puis transférer les webhooks vers le site local :

```bash
stripe listen --forward-to localhost:3000/api/webhooks/stripe
```

3. Copier le secret `whsec_…` affiché dans `STRIPE_WEBHOOK_SECRET`, relancer `npm run dev`.
4. Payer avec la carte de test `4242 4242 4242 4242` (date future, CVC quelconque), ou `4000 0027 6000 3184` pour tester 3-D Secure.
5. La page de confirmation affiche « Merci » uniquement après réception du webhook signé.

## Tests

Tests unitaires et d'intégration (prix, validation, commandes, webhooks, sécurité de l'API) :

```bash
npm test
```

Parcours complets dans un vrai navigateur (nécessite un build) :

```bash
npm run build
```

```bash
DATABASE_URL=file:./e2e.db npx prisma migrate deploy
```

```bash
npm run test:e2e
```

Vérification des types :

```bash
npm run lint
```

La CI GitHub (`.github/workflows/ci.yml`) exécute tout cela à chaque push.

## Structure

```
app/                 pages (accueil, boutique, produits, panier, commande, pages légales) et API
  api/checkout       création de la commande + session Stripe
  api/webhooks/stripe  réception des événements de paiement (signature vérifiée)
  api/health         sonde de supervision
components/          composants d'interface (panier, en-tête, bandeau cookies…)
lib/catalog.ts       ★ catalogue : produits, prix, textes, INCI, images
lib/shop-config.ts   ★ paramètres : livraison, offre duo, identité du vendeur
lib/pricing.ts       calcul du panier (partagé navigateur / serveur)
lib/orders.ts        cycle de vie des commandes et traitement des webhooks
prisma/              schéma et migrations versionnées
public/images/       photos optimisées (WebP)
proxy.ts             Content-Security-Policy par requête
tests/               tests unitaires/intégration (unit) et parcours (e2e)
docs/                architecture, décisions, checklist, points à confirmer
archive/shopify-theme/  ancien thème Shopify, conservé pour référence
```

## Modifier la boutique

- **Prix, textes, ingrédients, photos d'un produit** : `lib/catalog.ts`.
- **Frais et seuil de livraison, remise duo, pays livrés, coordonnées du vendeur** : `lib/shop-config.ts`.
- **Textes de la page d'accueil** : `app/page.tsx` ; **FAQ** : `components/Faq.tsx` et `app/faq/page.tsx`.
- **Couleurs et typographie** : variables en haut de `app/globals.css`.
- **Nouvelle photo** : la déposer dans `public/images/` (WebP, 1200 px de large max).

Après chaque modification : `npm test` puis `npm run build`.

## Déploiement

Voir [`docs/ARCHITECTURE.md`](docs/ARCHITECTURE.md#déploiement) et la
[checklist de mise en ligne](docs/CHECKLIST-MISE-EN-LIGNE.md). En résumé :

1. Hébergeur Node.js avec HTTPS (ex. Vercel, Render, Railway, Scalingo, ou serveur dédié), région UE.
2. Base PostgreSQL managée avec sauvegardes chiffrées (changer `provider` dans `prisma/schema.prisma`).
3. Variables d'environnement définies dans l'interface de l'hébergeur, jamais dans Git.
4. `npm run db:deploy` avant chaque mise en production (avec sauvegarde préalable).
5. Webhook Stripe de production pointant vers `https://votre-domaine/api/webhooks/stripe`
   (événements : `checkout.session.completed`, `checkout.session.async_payment_succeeded`,
   `checkout.session.async_payment_failed`, `checkout.session.expired`, `charge.refunded`).

## Exploitation au quotidien

- **Commandes et remboursements** : tableau de bord Stripe (rembourser depuis Stripe :
  le webhook met la commande à jour automatiquement).
- **Consulter les commandes en base** (local) : `npm run db:studio`.
- **Commande au statut `NEEDS_REVIEW`** : paiement reçu avec un montant inattendu,
  à vérifier manuellement dans Stripe avant expédition.
- **Supervision** : surveiller `GET /api/health` (renvoie 503 si la base est injoignable).
