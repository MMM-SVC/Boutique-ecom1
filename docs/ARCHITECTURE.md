# Architecture — boutique Maison Valène

## 1. Vue d'ensemble

```
Navigateur ──HTTPS──▶ Application Next.js (pages + API)
   │                     │  lib/catalog.ts   (prix = source de vérité)
   │                     │  lib/pricing.ts   (calcul serveur)
   │                     ├──▶ Base de données (commandes, événements Stripe)
   │                     └──▶ API Stripe (création de session de paiement)
   │
   └──redirection──▶ Stripe Checkout (page de paiement hébergée, 3-D Secure)
                         │
                         └──webhook signé──▶ /api/webhooks/stripe ──▶ statut « PAID »
```

### Parcours d'achat

1. Le client ajoute des produits : le panier (identifiants + quantités uniquement)
   est stocké dans son navigateur (`localStorage`).
2. Il accepte les CGV et clique « Passer au paiement sécurisé ».
3. `POST /api/checkout` : contrôle d'origine, limitation de débit, validation stricte (Zod),
   **recalcul des prix côté serveur** depuis `lib/catalog.ts`, création d'une commande
   `PENDING`, puis création d'une session Stripe Checkout avec ces montants (clé d'idempotence).
4. Le client paie sur la page Stripe (la carte ne transite jamais par notre serveur).
5. Stripe envoie un webhook signé. `/api/webhooks/stripe` vérifie la signature, enregistre
   l'identifiant de l'événement (idempotence) et compare le montant payé au total de la commande :
   égal → `PAID`, différent → `NEEDS_REVIEW`.
6. La page `/commande/confirmation` lit le statut en base : elle n'est jamais une preuve de paiement.

### Statuts de commande

`PENDING` → `PAYMENT_PROCESSING` (paiement différé) → `PAID` / `FAILED` / `CANCELED` (session expirée)
→ `PARTIALLY_REFUNDED` / `REFUNDED`. `NEEDS_REVIEW` : incohérence de montant à vérifier.

## 2. Frontières de confiance

| Zone | Confiance | Règle |
| --- | --- | --- |
| Navigateur (panier, formulaires) | Aucune | Tout est revalidé côté serveur ; prix ignorés |
| API `/api/checkout` | Publique | Origine vérifiée, JSON strict, 8 Ko max, 10 requêtes/min/IP |
| Webhook Stripe | Publique mais signée | Rejet de tout événement sans signature valide |
| Base de données | Privée | Accessible uniquement par l'application |
| Stripe | Prestataire | Données carte, 3-D Secure, remboursements |

## 3. Modèle de données

Voir `prisma/schema.prisma` et les migrations dans `prisma/migrations/`.

- `Order` : numéro lisible, statut, montants (centimes), e-mail, adresse de livraison, ids Stripe.
- `OrderItem` : lignes figées au moment de la commande (nom, prix unitaire, quantité).
- `StripeEvent` : identifiants des événements déjà traités (idempotence).

Le catalogue n'est pas en base : 6 références, modifiées rarement, versionnées avec le code
et relues par le serveur. Un back-office produits n'est utile qu'avec un catalogue plus large.

## 4. Sécurité

- **Paiement** : Stripe Checkout hébergé → périmètre PCI DSS réduit (SAQ A, à confirmer avec Stripe).
  Aucune donnée carte stockée ni journalisée.
- **En-têtes** : CSP avec nonce par requête (`proxy.ts`), HSTS, `nosniff`, `X-Frame-Options: DENY`,
  `Referrer-Policy`, `Permissions-Policy` (`next.config.ts`). En-tête `X-Powered-By` désactivé.
- **Entrées** : schémas Zod stricts, React échappe les sorties, Prisma utilise des requêtes paramétrées.
- **CSRF** : l'API de commande exige `Content-Type: application/json` et une origine identique à `SITE_URL`.
- **Secrets** : uniquement en variables d'environnement ; `.env` ignoré par Git ; clé Stripe live refusée hors production.
- **Logs** : pas de données personnelles ni de secrets ; seuls types d'événements et noms d'erreurs.
- **Limitation de débit** : en mémoire (une instance). Avec plusieurs instances, utiliser le WAF de
  l'hébergeur ou un stockage partagé (Redis). L'en-tête `x-forwarded-for` doit être posé par le proxy de l'hébergeur.

## 5. Choix techniques (ADR)

### ADR-001 — Application Next.js autonome plutôt qu'une plateforme e-commerce
- **Contexte** : abandon de Shopify à la demande de la fondatrice ; souhait de faire évoluer le site soi-même avec Claude Code.
- **Décision** : Next.js + TypeScript, un seul projet pour les pages et l'API.
- **Conséquences** : maîtrise totale et coûts faibles, mais l'équipe porte la maintenance
  (mises à jour, sécurité, back-office). Alternative écartée : WooCommerce (plugins nombreux, surface d'attaque).

### ADR-002 — Stripe Checkout hébergé
- **Décision** : page de paiement Stripe plutôt qu'un formulaire de carte intégré.
- **Pourquoi** : PCI réduit, 3-D Secure / SCA géré, moyens de paiement locaux, remboursements depuis le tableau de bord.
- **Limite** : personnalisation visuelle limitée de la page de paiement.

### ADR-003 — Catalogue dans le code
- **Décision** : `lib/catalog.ts` plutôt qu'une table produits + back-office.
- **Pourquoi** : 6 produits, pas d'interface d'administration à sécuriser (MFA, rôles) dans un premier temps.
- **À revoir** si le catalogue dépasse ~20 références ou si une personne non technique doit le modifier.

### ADR-004 — SQLite en local, PostgreSQL en production
- **Décision** : Prisma permet de changer de moteur en modifiant `provider` et `DATABASE_URL`.
- **Attention** : régénérer les migrations pour PostgreSQL avant le premier déploiement (`prisma migrate dev` sur une base Postgres vide).

### ADR-005 — Prisma 6 (et non 7/8)
- Prisma 7+ impose des adaptateurs de pilote ; la v6 est stable et documentée.
- `npm audit` signale des vulnérabilités dans l'outil en ligne de commande Prisma (dépendances `effect`, `deepmerge-ts`),
  utilisé au build et aux migrations, pas pendant le service des pages. Risque jugé faible ; migration vers Prisma 7 à planifier.

### ADR-006 — Pas de compte client au lancement
- Commande sans compte (e-mail et adresse saisis sur Stripe) : moins de données personnelles, pas de mots de passe à protéger.
- Si des comptes deviennent nécessaires : utiliser une solution éprouvée (Auth.js / fournisseur d'identité) avec hachage robuste, MFA admin, limitation des tentatives.

### ADR-007 — Pas d'avis clients fictifs
- Aucun avis inventé n'est affiché (pratique commerciale trompeuse). Ajouter une section avis uniquement avec de vrais avis vérifiables.

## 6. Ce qui n'est pas encore fait (phases suivantes)

| Élément | Pourquoi | Piste |
| --- | --- | --- |
| E-mail de confirmation de commande + envoi des PDF | Aucun fournisseur d'e-mail choisi | Resend / Brevo / Postmark, déclenché sur `PAID` |
| Back-office (commandes, expéditions) | Stripe suffit au lancement | Admin protégé (MFA, rôles, journal d'audit) |
| Abonnement Scalp Club™ | Règles commerciales à confirmer | Stripe Billing (mode `subscription`) + portail client |
| Check-in photo J15, garantie | Processus manuel au départ | Formulaire d'envoi sécurisé + stockage privé |
| Newsletter | Outil non choisi, consentement à recueillir | Double opt-in via l'outil d'e-mailing |
| Mesure d'audience | Aucun outil choisi | Outil exempté de consentement ou chargé via `hasConsent()` |
| Stock | Modèle logistique à confirmer | Champ stock + décrément sur `PAID` |
| Facturation | À définir avec l'expert-comptable | Factures Stripe ou outil de facturation |

## Déploiement

1. Hébergement Node.js avec HTTPS automatique, région UE de préférence.
2. Environnements séparés : local → préproduction (clés Stripe test) → production (clés live).
3. Variables : `DATABASE_URL`, `SITE_URL`, `STRIPE_SECRET_KEY`, `STRIPE_WEBHOOK_SECRET`.
4. Pipeline : CI verte (types, tests, build, parcours) → déploiement préproduction → recette → production.
5. Migrations : sauvegarde de la base, puis `npm run db:deploy`. Retour arrière : restaurer la sauvegarde et redéployer la version précédente.
6. Supervision : sonde `GET /api/health`, alertes d'erreurs (ex. Sentry, en veillant aux données personnelles), alertes Stripe (échecs de webhook).
