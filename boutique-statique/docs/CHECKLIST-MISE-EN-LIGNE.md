# Checklist de mise en ligne

Légende : ✅ déjà fait dans le site · ⬜ à faire · 👤 validation humaine ou professionnelle.
Cette checklist ne remplace ni un audit de sécurité, ni une validation juridique.

## Paiement (Stripe)
- ✅ Paiement sur la page hébergée par Stripe : aucune donnée de carte ne passe par le site
- ✅ Seuls les liens `https://buy.stripe.com/…` sont acceptés par les boutons « Commander »
- ✅ La page `merci.html` n'affirme pas que le paiement a réussi (et n'est pas indexée)
- ⬜ Produits et prix créés dans Stripe **identiques** aux prix affichés
- ⬜ Pour chaque lien : quantité modifiable, adresse de livraison, pays livrés, frais d'expédition, acceptation des CGV, redirection vers `merci.html`
- ⬜ Reçus par e-mail activés, URL des CGV et e-mail du support renseignés dans Stripe
- ⬜ Tests en mode test : paiement réussi (`4242 4242 4242 4242`), refusé (`4000 0000 0000 0002`), 3-D Secure (`4000 0027 6000 3184`), remboursement
- ⬜ Liens de production (mode live) collés dans `config.js` à la place des liens de test
- ⬜ Avant chaque expédition : vérifier le paiement « Réussi » dans Stripe
- ⬜ Double authentification (MFA) activée sur Stripe, l'hébergeur, le nom de domaine

## Sécurité du site
- ✅ Aucun secret dans les fichiers ; aucun script ni style inline
- ✅ En-têtes de sécurité prêts (`_headers` pour Netlify/Cloudflare, `.htaccess` pour Apache) : CSP, HSTS, nosniff, anti-iframe
- ⬜ HTTPS actif chez l'hébergeur
- ⬜ Après publication : vérifier les en-têtes (ex. securityheaders.com)

## Données personnelles et cookies
- ✅ Aucun compte client, aucun formulaire : les coordonnées sont saisies chez Stripe
- ✅ Bandeau Accepter / Refuser / Personnaliser, choix modifiable (pied de page), preuve (date + version)
- ✅ Aucun traceur soumis au consentement installé
- ⬜ Contrats de sous-traitance (DPA) : Stripe, hébergeur, outil d'e-mail, transporteur
- 👤 Relecture de la politique de confidentialité et de la politique cookies

## E-commerce France / UE
- ✅ Prix TTC, frais de livraison affichés sur les fiches et sur la page de paiement
- ✅ Informations produit : composition (INCI), contenance, précautions, personne responsable, PAO
- ✅ Pages : CGV, mentions légales, confidentialité, cookies, livraison & retours (formulaire de rétractation), garantie, contact, FAQ
- ⬜ Envoi des PDF (programme, guides) après chaque vente
- 👤 Toutes les mentions `[À COMPLÉTER]` / `[À CONFIRMER]` renseignées (voir `A-CONFIRMER.md`), avertissements « Brouillon » retirés
- 👤 CGV, garantie commerciale, exclusions de rétractation validées par un juriste
- 👤 Médiateur de la consommation désigné
- 👤 TVA / OSS validés par un expert-comptable
- 👤 Conformité cosmétique (règlement 1223/2009, étiquetage FR, GPSR) validée avec le fournisseur
- 👤 Allégations marketing et « valeur totale » validées

## Publication
- ⬜ `https://www.votre-domaine.fr` remplacé par le vrai domaine dans tous les fichiers
- ⬜ Dossier `site` publié, nom de domaine branché
- ⬜ Vérification en ligne : pages, photos, boutons Commander, bandeau cookies, page 404, affichage mobile
- ⬜ Site déclaré dans Google Search Console avec `sitemap.xml`

## Critère de lancement
Pas de mise en vente tant que les mentions légales essentielles ne sont pas
complétées, que les prix du site et de Stripe diffèrent, ou qu'un test de paiement échoue.
