# Éléments à confirmer avant la mise en vente

Rien n'a été inventé : ce qui n'était pas dans tes documents est marqué ici et,
dans les pages, par « [À COMPLÉTER] » ou « [À CONFIRMER] ».

## Entreprise et légal (bloquant)

| Question | Où le renseigner |
| --- | --- |
| Raison sociale, forme juridique, capital, siège, RCS/SIREN, n° TVA | `mentions-legales.html`, `cgv.html`, `confidentialite.html`, `livraison-retours.html`, `contact.html` |
| Directeur de la publication, e-mail et téléphone de contact | `mentions-legales.html`, `contact.html` (+ e-mail dans les autres pages légales) |
| Hébergeur du site (nom, adresse, téléphone) | `mentions-legales.html`, `confidentialite.html` |
| Médiateur de la consommation (adhésion obligatoire) | `mentions-legales.html`, `cgv.html` |
| Relecture juridique des CGV, mentions légales, confidentialité, cookies, garantie, rétractation | pages légales |
| Régime de TVA, ventes hors France (seuil 10 000 €, guichet OSS) | expert-comptable |
| Dépôt des marques Maison Valène, E.S.N™, Reset 30 Jours™, Transformation 60 Jours™, Scalp Club™ (le ™ n'a pas de valeur juridique en France) | INPI |

## Produits et fournisseur

| Question | Remarque |
| --- | --- |
| Coloris de la brosse | Ton offre dit « crème », les photos montrent une brosse **rose** : le site ne mentionne pas de couleur |
| Conseils d'utilisation du sérum (fréquence, rinçage ou non) | Texte prudent par défaut, à aligner sur le dossier produit (DIP) du fournisseur |
| Précautions d'emploi (huiles essentielles : femmes enceintes, enfants…) | À reprendre du dossier fournisseur |
| Droit d'utiliser les mentions « COSMOS NATURAL / ORGANIC — Ecocert » sous ta marque | La certification peut exiger une licence pour la marque qui commercialise : à vérifier avec le fournisseur |
| Personne responsable UE (NORD Beauty SIA d'après l'étiquette) et adresse fabricant (GPSR) | Indiquées sur les fiches produits d'après les photos d'étiquettes |
| Étiquettes en français | Obligatoires pour la vente en France |
| Allégations : « fortifiante », « cheveux plus forts » | Restent cosmétiques ; ne jamais promettre de repousse ni d'effet sur la chute |
| Photos | Vérifier qu'aucune ne montre un texte d'étiquette déformé ou une autre marque |

## Offres, prix et livraison

| Question | Remarque |
| --- | --- |
| « Valeur totale ~126 € / ~190 € » et « Valeur 29 € / 19 €… » des bonus | Peut être jugé trompeur (DGCCRF) si ces prix ne sont pas réellement pratiqués. À n'afficher que si les bonus sont vendus séparément à ce prix |
| Frais de livraison des produits à l'unité | **4,90 €** par défaut, à régler identiquement dans chaque lien Stripe |
| Livraison offerte | Avec le Reset et la Transformation. Le seuil « dès 49,90 € d'achat » du projet précédent n'existe plus : sans panier, Stripe ne peut pas appliquer de seuil entre produits |
| Pays livrés, transporteur, délais | À choisir ; la liste doit être la même dans Stripe et dans `livraison-retours.html` |
| Offre duo (sérum 24,90 € avec la brosse) | Lien de paiement dédié « Duo Brosse + Sérum » à 44,80 € |
| Garantie : produits couverts, délai pour réclamer, délai de remboursement, une demande par foyer ? | `garantie.html` |
| Rétractation : exclusion des produits descellés et des PDF | Mention et renonciation à valider par un juriste (case possible dans Stripe : « champ personnalisé ») |
| Scalp Club™ | Affiché « Bientôt disponible » : choix sérum/huile, 1re recharge 14,90 €, CGV abonnement. Faisable plus tard avec un lien Stripe en mode abonnement |
| Offre « check-in photo réservé aux 100 premières commandes du mois » | Non affichée |

## Outils et services

| Question | Impact |
| --- | --- |
| Compte Stripe (entreprise, IBAN, reçus par e-mail, URL des CGV) | Requis pour encaisser |
| Envoi des PDF (programme, guides) et check-in J15 | Manuel au départ ; automatisable avec un outil d'e-mail (Brevo, etc.) relié à Stripe |
| Hébergeur + nom de domaine | Requis pour la mise en ligne |
| Outil d'audience, pixels publicitaires (Meta, TikTok…) | Doivent passer par le bandeau de consentement et être autorisés dans `_headers` / `.htaccess` |
| Logo officiel (SVG ou PNG transparent) | Un logo texte provisoire est affiché |
| Réseaux sociaux (Instagram, TikTok) | Liens à ajouter dans le pied de page |
