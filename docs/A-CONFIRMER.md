# Éléments à confirmer avant la mise en vente

Rien n'a été inventé : ce qui n'était pas dans tes documents est marqué ici
(et dans le code par « À CONFIRMER » ou « [À COMPLÉTER] »).

## Entreprise et légal (bloquant)

| Question | Où le renseigner |
| --- | --- |
| Raison sociale, forme juridique, capital, siège, RCS/SIREN, n° TVA | `lib/shop-config.ts` → `seller` |
| Directeur de la publication, e-mail et téléphone de contact | `lib/shop-config.ts` |
| Hébergeur du site (nom, adresse, téléphone) | `lib/shop-config.ts` |
| Médiateur de la consommation (adhésion obligatoire) | `lib/shop-config.ts` |
| Relecture juridique des CGV, mentions légales, confidentialité, cookies, garantie | `app/cgv`, `app/mentions-legales`, `app/confidentialite`, `app/cookies`, `app/garantie` |
| Régime de TVA, ventes hors France (seuil 10 000 €, guichet OSS) | expert-comptable |
| Dépôt des marques Maison Valène, E.S.N™, Reset 30 Jours™, Transformation 60 Jours™, Scalp Club™ (le ™ n'a pas de valeur juridique en France) | INPI |

## Produits et fournisseur

| Question | Remarque |
| --- | --- |
| Coloris de la brosse | Ton offre dit « crème », les photos montrent une brosse **rose** : le site ne mentionne pas de couleur |
| Conseils d'utilisation du sérum (fréquence, rinçage ou non) | Texte prudent rédigé par défaut, à aligner sur le dossier produit (DIP) du fournisseur |
| Précautions d'emploi (huiles essentielles : femmes enceintes, enfants…) | À reprendre du dossier fournisseur |
| Droit d'utiliser les mentions « COSMOS NATURAL / ORGANIC — Ecocert » sous ta marque | Selon les règles COSMOS, la certification peut exiger une licence pour la marque qui commercialise : à vérifier avec le fournisseur |
| Personne responsable UE (NORD Beauty SIA d'après l'étiquette) et adresse fabricant (GPSR) | Indiquées sur les fiches produits d'après les photos d'étiquettes |
| Étiquettes en français | Obligatoires pour la vente en France (Code de la consommation) |
| Allégations : « fortifiante », « cheveux plus forts » | Restent cosmétiques ; ne jamais promettre de repousse ni d'effet sur la chute |
| Photos : 2 visuels non utilisés (femme tenant le sérum, flatlay de Noël) | Le texte des étiquettes y est déformé (images générées) ; autres photos à vérifier de la même façon, et ne pas montrer d'autres marques (ex. flacons en arrière-plan d'une photo de salle de bain) |

## Offres et prix

| Question | Remarque |
| --- | --- |
| « Valeur totale ~126 € / ~190 € » | La valeur attribuée aux bonus (PDF) peut être jugée trompeuse par la DGCCRF si ces prix ne sont pas réellement pratiqués. Recommandation : afficher la valeur seulement si les bonus sont vendus séparément à ce prix |
| Frais de livraison sous le seuil | Mis à **4,90 €** par défaut |
| Seuil de livraison offerte | « Dès le Reset » → mis à **49,90 €** d'achat **ou** un pack dans le panier |
| Pays livrés, transporteur, délais | France + 10 pays UE par défaut (`lib/shop-config.ts`) |
| Offre duo (sérum 24,90 € avec la brosse) | Appliquée automatiquement, une fois par brosse. Remarque : brosse + sérum = 44,80 € + 4,90 € de port = 49,70 €, quasi le prix du Reset (49,90 € port offert, avec les bonus) : c'est cohérent pour pousser vers le Reset |
| Garantie : produits couverts, délai pour réclamer, délai de remboursement, une demande par foyer ? | `app/garantie/page.tsx` |
| Rétractation : exclusion des produits descellés et des PDF | Mention et case de renonciation à valider par un juriste |
| Scalp Club™ | Affiché « Bientôt disponible » : choix sérum/huile, 1re recharge 14,90 €, bonus 3e recharge, CGV abonnement |
| Offre de lancement « check-in photo réservé aux 100 premières commandes du mois » | Non affichée : nécessite un suivi automatique du nombre de commandes |

## Outils et services

| Question | Impact |
| --- | --- |
| Compte Stripe (entreprise, IBAN, activation des reçus par e-mail) | Requis pour encaisser |
| Fournisseur d'e-mail (confirmation de commande, envoi des PDF, check-in J15) | Requis : la confirmation « sur support durable » est obligatoire (en attendant : activer les reçus Stripe) |
| Hébergeur + nom de domaine | Requis pour la mise en ligne |
| Outil d'analyse d'audience, pixels publicitaires (Meta, TikTok…) | Doivent passer par le bandeau de consentement (`hasConsent()`) |
| Logo officiel (SVG ou PNG transparent) | Un logo texte provisoire est affiché |
| Réseaux sociaux (Instagram, TikTok) | `lib/shop-config.ts` → `social` |
