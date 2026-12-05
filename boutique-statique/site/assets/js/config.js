/*
 * Réglages de la boutique — le seul fichier à modifier pour le paiement.
 *
 * LIENS DE PAIEMENT STRIPE
 * 1. Crée chaque lien dans ton tableau de bord Stripe : Catalogue de produits →
 *    créer le produit et son prix, puis Liens de paiement → Nouveau
 *    (le guide pas à pas est dans README.md, partie 3).
 * 2. Copie l'adresse du lien (elle commence par https://buy.stripe.com/)
 *    et colle-la entre les guillemets ci-dessous.
 * 3. Le prix encaissé est celui réglé dans Stripe : il doit être identique au
 *    prix affiché sur le site (sinon c'est une pratique trompeuse).
 *
 * Tant qu'un lien est vide, le bouton « Commander » affiche
 * « Le paiement en ligne ouvre bientôt » au lieu d'emmener vers Stripe.
 *
 * Ces liens sont publics : ce ne sont PAS des clés secrètes. Ne colle JAMAIS
 * ici une clé Stripe (sk_live_…, sk_test_…, rk_…) ni aucun mot de passe.
 */
window.BOUTIQUE = {
  liensPaiement: {
    'reset-30-jours': '',               // Reset 30 Jours™ · 49,90 € · livraison offerte
    'transformation-60-jours': '',      // Transformation 60 Jours™ · 79,90 € · livraison offerte
    'brosse-massante-cuir-chevelu': '', // Brosse E.S.N™ · 19,90 € + livraison
    'serum-exfoliant-cuir-chevelu': '', // Sérum exfoliant · 29,90 € + livraison
    'huile-fortifiante-romarin': '',    // Huile fortifiante au romarin · 29,90 € + livraison
    'duo-brosse-serum': '',             // Duo Brosse + Sérum · 44,80 € + livraison
    'scalp-club': ''                    // Scalp Club™ · bientôt disponible (abonnement)
  },

  /*
   * Version de la politique cookies. La changer (par ex. la date du jour)
   * redemande leur choix à tous les visiteurs : à faire si tu ajoutes un outil
   * de mesure d'audience ou un pixel publicitaire.
   */
  versionConsentement: '2026-12-05'
};
