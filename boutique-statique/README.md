# Maison Valène Paris — site de la boutique (version statique)

Un site **100 % fichiers** (HTML, CSS, JavaScript) : rien à installer, pas de
serveur, pas de base de données. Tu l'ouvres sur ton Mac, tu le modifies dans
VS Code, puis tu le publies en glissant un dossier chez un hébergeur.

Le paiement passe par des **liens de paiement Stripe** : le client clique sur
« Commander », arrive sur la page de paiement sécurisée de Stripe (carte,
Apple Pay…), saisit son adresse, paie. Tu vois et gères les commandes dans ton
tableau de bord Stripe.

> **Pas encore prêt à vendre** : complète d'abord les `[À COMPLÉTER]` des pages
> légales et suis la [checklist de mise en ligne](docs/CHECKLIST-MISE-EN-LIGNE.md).
> Les questions ouvertes sont dans [docs/A-CONFIRMER.md](docs/A-CONFIRMER.md).

---

## 1. Ouvrir le site sur ton Mac

**Méthode simple** : dans le Finder, ouvre le dossier `site` et double-clique
sur `index.html`. Le site s'ouvre dans ton navigateur.

**Méthode confortable (recommandée)** : l'extension VS Code **Live Server**
(c'est une extension, pas un logiciel à installer sur le Mac).

1. Dans VS Code : *Fichier → Ouvrir le dossier…* → choisis ce dossier
   (celui qui contient ce README).
2. VS Code propose d'installer l'extension recommandée **Live Server** :
   accepte (sinon : icône Extensions à gauche, cherche « Live Server » de Ritwick Dey).
3. Clique sur **Go Live** en bas à droite. Le site s'ouvre et **se recharge
   tout seul** à chaque fois que tu enregistres un fichier (`Cmd + S`).

## 2. Modifier la boutique

```
site/                        ← le site (c'est ce dossier qu'on publie)
  index.html                 accueil
  boutique.html              liste des produits (filtres, recherche, tri)
  produits/*.html            une page par produit
  faq.html, contact.html, garantie.html, livraison-retours.html
  cgv.html, mentions-legales.html, confidentialite.html, cookies.html   ← pages légales
  merci.html                 page affichée après le paiement
  404.html                   page « introuvable »
  assets/css/style.css       couleurs, polices, mise en page
  assets/js/config.js        ★ les liens de paiement Stripe
  assets/js/main.js          boutons, galerie, filtres, bandeau cookies
  assets/images/             photos (WebP)
  assets/fonts/              polices (déjà incluses)
  _headers, .htaccess        sécurité pour l'hébergeur (ne pas supprimer)
  robots.txt, sitemap.xml    référencement
docs/                        points à confirmer, checklist (non publiés)
```

| Je veux changer… | Où |
| --- | --- |
| Un texte, une description | Le fichier `.html` de la page : modifie le texte entre les balises |
| Un prix | Partout où il apparaît (voir l'astuce ci-dessous) **et** dans Stripe |
| Les couleurs ou polices | En haut de `site/assets/css/style.css` (bloc `:root`) |
| Une photo | Dépose-la dans `site/assets/images/` (WebP, 1600 px de large max), puis change le nom du fichier dans le HTML et mets à jour `width`/`height` |
| Le menu ou le pied de page | Ils sont recopiés dans chaque page : utilise la recherche globale |

**Astuce — modifier partout d'un coup** : `Cmd + Maj + F` (rechercher dans tous
les fichiers), tape le texte à changer (ex. `29,90 €`), clique sur la flèche à
gauche pour afficher le champ *Remplacer*, vérifie les résultats, puis
*Remplacer tout*. C'est la méthode pour le menu, le pied de page, les prix, ton
e-mail de contact et ton nom de domaine.

Tu peux aussi demander à **Claude Code** dans VS Code : « change le prix du
sérum en 31,90 € partout ». Les règles du projet sont dans `AGENTS.md`.

## 3. Brancher le paiement Stripe

1. Crée un compte sur stripe.com et reste en **mode test** pour commencer
   (interrupteur « Mode test » en haut du tableau de bord).
2. **Paramètres → Informations publiques** : renseigne le nom de la boutique,
   l'e-mail du support et l'**adresse de tes CGV** (`https://ton-domaine.fr/cgv.html`).
3. **Paramètres → E-mails clients** : active les **reçus de paiement réussis**.
4. **Catalogue de produits** : crée un produit par offre, avec **exactement le
   même prix que sur le site** :

   | Clé dans `config.js` | Produit | Prix | Livraison |
   | --- | --- | --- | --- |
   | `reset-30-jours` | Reset 30 Jours™ | 49,90 € | offerte |
   | `transformation-60-jours` | Transformation 60 Jours™ | 79,90 € | offerte |
   | `brosse-massante-cuir-chevelu` | Brosse E.S.N™ | 19,90 € | 4,90 € |
   | `serum-exfoliant-cuir-chevelu` | Sérum exfoliant 30 ml | 29,90 € | 4,90 € |
   | `huile-fortifiante-romarin` | Huile fortifiante au romarin 30 ml | 29,90 € | 4,90 € |
   | `duo-brosse-serum` | Duo Brosse + Sérum exfoliant | 44,80 € | 4,90 € |

5. Pour chaque produit : **Liens de paiement → Nouveau**, choisis le produit, puis :
   - *Autoriser les clients à modifier la quantité* : oui (maximum 10) ;
   - *Collecter l'adresse de livraison* : oui, et choisis les pays livrés ;
   - *Frais d'expédition* : crée un tarif « Livraison offerte » (0 €) pour les
     packs et « Livraison standard suivie » (4,90 €) pour le reste ;
   - *Exiger que les clients acceptent vos conditions d'utilisation* : oui ;
   - onglet *Après le paiement* → *Ne pas afficher la page de confirmation* →
     rediriger vers `https://ton-domaine.fr/merci.html` ;
   - crée le lien et **copie son adresse** (`https://buy.stripe.com/…`).
6. Colle chaque adresse dans `site/assets/js/config.js`, entre les guillemets
   de la bonne ligne. Enregistre.
7. Teste : clique sur « Commander », paie avec la carte de test
   `4242 4242 4242 4242` (date future, code au hasard). Vérifie la commande dans
   Stripe → *Paiements*, et le reçu par e-mail.
8. Quand tout est prêt : refais les produits et liens en **mode production**
   et remplace les liens de test dans `config.js`.

Bon à savoir :
- **La page `merci.html` ne prouve pas un paiement** (n'importe qui peut
  l'ouvrir). Avant d'expédier, vérifie toujours que le paiement apparaît
  « Réussi » dans Stripe.
- Les liens de paiement sont publics, ce ne sont pas des secrets. En revanche,
  **ne colle jamais une clé Stripe** (`sk_…`, `rk_…`) dans le site.
- Commandes, adresses de livraison, remboursements : tout se fait dans Stripe
  (*Paiements* → la commande → *Rembourser*). Active l'appli mobile Stripe pour
  être notifiée de chaque vente.
- Une commande = un produit (pas de panier multi-produits). C'est pour cela que
  le duo brosse + sérum a son propre lien.
- Les PDF (programme, guides) ne partent pas automatiquement : envoie-les après
  chaque vente, ou ajoute-les plus tard via un outil d'e-mail (voir A-CONFIRMER).

## 4. Compléter les pages légales

Cherche `[À COMPLÉTER` et `[À CONFIRMER` dans tout le projet (`Cmd + Maj + F`) :
raison sociale, SIREN, adresse, e-mail, hébergeur, médiateur… Remplace chaque
mention par ta vraie information. Quand une page est validée, supprime aussi
le paragraphe d'avertissement jaune (`<p class="draft-notice" …>`).

Fais relire CGV, garantie et rétractation par un professionnel du droit.

## 5. Publier

Avant de publier : remplace `https://www.votre-domaine.fr` par ton vrai domaine
dans tous les fichiers (`Cmd + Maj + F`).

**Netlify (le plus simple, gratuit pour démarrer)**
1. Crée un compte sur netlify.com.
2. Va sur *Sites* → zone « Drag and drop » (ou app.netlify.com/drop).
3. Glisse le **dossier `site`** (pas le dossier parent).
4. Le site est en ligne. *Domain management* pour brancher ton nom de domaine
   (le HTTPS est automatique).
5. Pour mettre à jour : *Deploys* → glisse à nouveau le dossier `site`.

**Cloudflare Pages** : *Workers & Pages → Créer → Pages → Charger des
fichiers* → glisse le dossier `site`.

**OVH, o2switch, Hostinger (hébergement web classique)** : envoie le
*contenu* du dossier `site` dans le dossier `www` (ou `public_html`) avec le
gestionnaire de fichiers de l'hébergeur, ou une extension VS Code SFTP. Active
le certificat SSL (HTTPS) dans l'espace client. Le fichier `.htaccess` est
invisible dans le Finder (`Cmd + Maj + .` pour l'afficher) : il doit bien être envoyé.

Après publication, ouvre ton site et vérifie : pages, photos, boutons
« Commander », bandeau cookies, page 404 (tape une adresse qui n'existe pas).
