# Checklist sécurité, conformité et mise en production

Légende : ✅ fait dans le code · ⬜ à faire · 👤 validation humaine ou professionnelle requise.
Cette checklist ne vaut ni audit de sécurité, ni validation juridique.

## Paiement
- ✅ Page de paiement hébergée par Stripe, aucune donnée carte stockée ou journalisée
- ✅ Montants calculés côté serveur, prix envoyés par le navigateur refusés (testé)
- ✅ Webhooks : signature vérifiée (testé), traitement idempotent (testé), montant contrôlé (testé)
- ✅ Statuts : en attente, en cours, payé, échoué, annulé, remboursé, remboursé partiellement, à vérifier
- ✅ La page « merci » n'est pas une preuve de paiement
- ✅ Clé live refusée hors production
- ⬜ Tests en mode test Stripe : succès, refus (`4000 0000 0000 0002`), 3-D Secure (`4000 0027 6000 3184`), remboursement total et partiel, webhook rejoué
- ⬜ Activer les reçus Stripe par e-mail, renseigner l'URL des CGV dans Stripe
- 👤 Confirmer le périmètre PCI DSS (SAQ A) avec Stripe

## Sécurité applicative
- ✅ HTTPS forcé (HSTS) — l'hébergeur doit fournir le certificat
- ✅ CSP avec nonce, `nosniff`, `X-Frame-Options`, `Referrer-Policy`, `Permissions-Policy`
- ✅ Validation stricte des entrées (Zod), sorties échappées (React), requêtes paramétrées (Prisma)
- ✅ Protection CSRF de l'API (origine + JSON), taille de requête limitée, limitation de débit (testé)
- ✅ Messages d'erreur non bavards, aucun secret dans le code ni dans Git (`.env` ignoré)
- ⬜ Limitation de débit partagée / WAF si plusieurs instances (voir ARCHITECTURE §4)
- ⬜ `npm audit` et mises à jour mensuelles des dépendances ; migrer Prisma 6 → 7
- ⬜ Comptes hébergeur, Stripe, domaine, GitHub : MFA activé, accès nominatifs
- 👤 Test d'intrusion / revue de sécurité avant lancement (OWASP Top 10, ASVS niveau 1)

## Données personnelles (RGPD)
- ✅ Minimisation : pas de compte client, données saisies sur Stripe
- ✅ Politique de confidentialité (brouillon structuré)
- ⬜ Registre des traitements, durées de conservation, purge des commandes anciennes
- ⬜ Contrats de sous-traitance (DPA) : Stripe, hébergeur, e-mail, transporteur, fournisseur
- ⬜ Procédure de demande d'exercice des droits et de violation de données
- 👤 Relecture de la politique de confidentialité

## Cookies
- ✅ Bandeau Accepter / Refuser / Personnaliser, aussi faciles l'un que l'autre ; choix modifiable (lien pied de page) ; preuve (date + version)
- ✅ Aucun traceur soumis au consentement installé
- ⬜ Tout futur outil d'audience ou pixel publicitaire doit être chargé via `hasConsent()` (voir `components/CookieConsent.tsx`)

## E-commerce France / UE
- ✅ Prix TTC, frais de livraison affichés avant paiement, récapitulatif modifiable
- ✅ Acceptation des CGV avant paiement ; bouton final de paiement sur Stripe (« Payer »)
- ✅ Informations produit : composition (INCI), contenance, précautions, personne responsable, PAO
- ✅ Pages : CGV, mentions légales, confidentialité, cookies, livraison & retours (formulaire de rétractation), garantie, contact, FAQ
- ⬜ Confirmation de commande par e-mail (support durable) avec les mentions requises
- ⬜ Envoi des PDF (programme, guides) après paiement
- 👤 Toutes les mentions `[À COMPLÉTER]` renseignées (voir `docs/A-CONFIRMER.md`)
- 👤 CGV, garantie commerciale, exclusions de rétractation validées par un juriste
- 👤 Médiateur de la consommation désigné
- 👤 TVA / OSS validés par un expert-comptable
- 👤 Conformité cosmétique (règlement 1223/2009, étiquetage FR) et GPSR validées avec le fournisseur
- 👤 Allégations marketing et « valeur totale » validées

## Qualité, accessibilité, SEO
- ✅ Mobile d'abord, navigation clavier, lien d'évitement, focus visible, textes alternatifs, structure sémantique
- ✅ Images optimisées (WebP/AVIF, tailles adaptées), polices auto-hébergées
- ✅ Titres et descriptions uniques, URLs propres, `sitemap.xml`, `robots.txt`, données structurées produit
- ⬜ Audit Lighthouse et contrastes (objectif WCAG 2.2 AA) sur l'environnement de préproduction
- ⬜ Vérifier l'applicabilité de l'acte européen sur l'accessibilité (exemption microentreprise possible)

## Exploitation
- ✅ Sonde `GET /api/health`, CI (types, tests, audit, build, parcours)
- ⬜ Environnements séparés (préproduction avec clés test, production avec clés live)
- ⬜ PostgreSQL managé, sauvegardes chiffrées quotidiennes, **test de restauration** documenté
- ⬜ Supervision des erreurs et alertes (échecs de webhook dans Stripe, disponibilité)
- ⬜ Procédure d'incident : qui prévenir, comment couper les ventes, comment communiquer
- ⬜ Rotation des secrets en cas de départ d'un collaborateur ou de fuite

## Critère de lancement
Aucune mise en production tant que : un test critique échoue, un secret est exposé,
le paiement n'est pas vérifié côté serveur, ou les mentions légales essentielles ne sont pas complétées.
