# Guide pour les agents de code — site statique Maison Valène

Site vitrine + vente en HTML/CSS/JS pur, sans étape de build, ouvert en local
sur un Mac sans droits administrateur (aucun Node.js, Python, Homebrew…).
Langue : français, tutoiement côté client. Le site publié est le dossier `site/`.

## Règles non négociables

- **Aucune installation, aucun outil de build** : pas de npm, de framework, de
  module ES (`type="module"`), ni de `fetch` de fichiers locaux. Le site doit
  fonctionner en double-cliquant sur `site/index.html` (protocole `file://`).
- **Chemins relatifs** partout (`assets/…` à la racine, `../assets/…` dans
  `produits/`). Exception : `404.html` (chemins absolus `/…`).
- **Menu et pied de page dupliqués** dans chaque page : toute modification doit
  être reportée dans **tous** les `.html`.
- **Prix** : le prix affiché doit être identique au prix du lien Stripe. Un
  changement de prix touche la fiche produit, les cartes produit (toutes les
  pages), le bouton « Commander · X € », le JSON-LD, `data-prix` et le tableau
  du README. Rappeler à l'utilisatrice de modifier aussi le prix dans Stripe.
- **Paiement** : uniquement des liens `https://buy.stripe.com/…` dans
  `site/assets/js/config.js`. Jamais de clé Stripe, de secret, de mot de passe
  ou de donnée client dans le code ou Git. Ne jamais présenter `merci.html`
  comme une preuve de paiement.
- **CSP** (`site/_headers` et `site/.htaccess`, à garder identiques) : pas de
  script ni de style inline (ni attribut `style=`, ni `onclick=`), pas de
  domaine tiers sans mettre à jour la politique. Tout traceur d'audience ou
  publicitaire n'est chargé qu'après `window.MV.hasConsent('audience' | 'marketing')`.
- **Pas de contenu inventé présenté comme réel** : aucun avis client, note,
  chiffre de ventes, ni allégation santé (repousse, chute).
- **Mentions légales** : ne jamais remplacer un `[À COMPLÉTER]` ou
  `[À CONFIRMER]` par une valeur supposée ; demander à l'utilisatrice. Lister
  les nouvelles inconnues dans `docs/A-CONFIRMER.md`.
- Ne supprimer ni remplacer un contenu existant sans expliquer pourquoi.

## Conventions

- Styles uniquement dans `site/assets/css/style.css` (variables de marque dans
  `:root`), classes kebab-case façon BEM (`bloc__element--variante`).
- Comportements dans `site/assets/js/main.js` (ES5/ES2015 simple, IIFE, `defer`).
- Accessibilité : `alt` descriptifs en français, `aria-label` sur les
  boutons-icônes, `role="status"` pour les messages, navigation clavier.
- Images en WebP dans `site/assets/images/`, attributs `width`/`height` réels,
  `loading="lazy"` sauf pour l'image principale de la page.
- Nouvelle page : copier une page existante du même niveau, l'ajouter à
  `sitemap.xml` et, si besoin, au menu de toutes les pages.

## Vérifier

Ouvrir la page modifiée avec Live Server (ou en double-cliquant), console du
navigateur sans erreur, liens et images fonctionnels, affichage mobile
(outils de développement → mode appareil).
