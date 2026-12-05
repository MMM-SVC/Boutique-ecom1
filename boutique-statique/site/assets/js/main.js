/*
 * Maison Valène — comportements du site (sans dépendance, sans module :
 * fonctionne aussi en ouvrant les fichiers directement depuis le Mac).
 *
 * 1. Boutons « Commander » → liens de paiement Stripe (assets/js/config.js)
 * 2. Galerie photos des fiches produits
 * 3. Filtres, recherche et tri de la page Boutique
 * 4. Bandeau cookies (Accepter / Refuser / Personnaliser) + window.MV.hasConsent()
 */
(function () {
  'use strict';

  var config = window.BOUTIQUE || { liensPaiement: {}, versionConsentement: '1' };

  /* 1. Paiement ------------------------------------------------------------ */

  // Seuls les liens de paiement Stripe sont acceptés (protection contre une faute de frappe
  // ou un lien piégé collé par erreur).
  function lienValide(url) {
    return typeof url === 'string' && /^https:\/\/buy\.stripe\.com\/[A-Za-z0-9_]+$/.test(url.trim());
  }

  document.querySelectorAll('[data-paiement]').forEach(function (bouton) {
    var cle = bouton.getAttribute('data-paiement');
    var url = (config.liensPaiement || {})[cle];
    var statut = bouton.parentElement.querySelector('.buy__status');

    if (lienValide(url)) {
      bouton.setAttribute('href', url.trim());
      return;
    }

    if (url) {
      console.warn('Lien de paiement ignoré pour « ' + cle + ' » : il doit commencer par https://buy.stripe.com/');
    }
    bouton.addEventListener('click', function (event) {
      event.preventDefault();
      if (statut) {
        statut.classList.add('buy__status--error');
        statut.textContent = 'Le paiement en ligne ouvre bientôt. Écris-nous pour réserver ta commande.';
      }
    });
  });

  /* 2. Galerie ------------------------------------------------------------- */

  var principale = document.querySelector('[data-galerie-principale]');
  if (principale) {
    var vignettes = document.querySelectorAll('.gallery__thumb');
    vignettes.forEach(function (vignette) {
      vignette.addEventListener('click', function () {
        principale.src = vignette.getAttribute('data-src');
        principale.alt = vignette.getAttribute('data-alt');
        principale.width = Number(vignette.getAttribute('data-width'));
        principale.height = Number(vignette.getAttribute('data-height'));
        vignettes.forEach(function (v) {
          v.setAttribute('aria-current', v === vignette ? 'true' : 'false');
        });
      });
    });
  }

  /* 3. Boutique : catégories, recherche, tri -------------------------------- */

  var grille = document.querySelector('[data-boutique-grille]');
  if (grille) {
    var params = new URLSearchParams(window.location.search);
    var categories = ['pack', 'soin', 'accessoire', 'abonnement'];
    var categorie = categories.indexOf(params.get('categorie')) >= 0 ? params.get('categorie') : '';
    var recherche = (params.get('q') || '').slice(0, 80);
    var tri = params.get('tri') || 'pertinence';

    var form = document.querySelector('[data-boutique-filtres]');
    form.querySelector('[name="q"]').value = recherche;
    form.querySelector('[name="categorie"]').value = categorie;
    var select = form.querySelector('[name="tri"]');
    if (select.querySelector('option[value="' + tri + '"]')) select.value = tri;
    else tri = 'pertinence';
    if (!categorie) form.querySelector('[name="categorie"]').disabled = true; // URL plus propre

    var normaliser = function (texte) {
      return texte.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase();
    };
    var aiguille = normaliser(recherche);
    var cartes = Array.prototype.slice.call(grille.querySelectorAll('.product-card'));
    var visibles = 0;

    cartes.forEach(function (carte) {
      var ok = (!categorie || carte.getAttribute('data-categorie') === categorie) &&
        (!aiguille || normaliser(carte.getAttribute('data-recherche')).indexOf(aiguille) >= 0);
      carte.hidden = !ok;
      if (ok) visibles += 1;
    });

    var valeur = function (carte, attribut) { return Number(carte.getAttribute(attribut)); };
    cartes.sort(function (a, b) {
      if (tri === 'prix-croissant') return valeur(a, 'data-prix') - valeur(b, 'data-prix');
      if (tri === 'prix-decroissant') return valeur(b, 'data-prix') - valeur(a, 'data-prix');
      return valeur(a, 'data-position') - valeur(b, 'data-position');
    });
    cartes.forEach(function (carte) { grille.appendChild(carte); });

    // Liens de catégories : conservent la recherche et le tri.
    document.querySelectorAll('[data-categorie-lien]').forEach(function (lien) {
      var cle = lien.getAttribute('data-categorie-lien');
      var p = new URLSearchParams();
      if (recherche) p.set('q', recherche);
      if (cle) p.set('categorie', cle);
      if (tri !== 'pertinence') p.set('tri', tri);
      var qs = p.toString();
      lien.setAttribute('href', 'boutique.html' + (qs ? '?' + qs : ''));
      if (cle === categorie) lien.setAttribute('aria-current', 'page');
      else lien.removeAttribute('aria-current');
    });

    var compteur = document.querySelector('[data-boutique-compteur]');
    compteur.textContent = visibles + ' produit' + (visibles > 1 ? 's' : '') + (recherche ? ' pour « ' + recherche + ' »' : '');
    document.querySelector('[data-boutique-vide]').hidden = visibles > 0;
  }

  /* 4. Cookies ------------------------------------------------------------- */
  /*
   * La boutique n'utilise aujourd'hui AUCUN traceur soumis au consentement.
   * Pour ajouter un outil de mesure d'audience ou un pixel publicitaire plus tard,
   * charge-le uniquement si window.MV.hasConsent('audience') (ou 'marketing')
   * renvoie true, et écoute l'événement « mv-consent-change » pour réagir au choix.
   * Pense aussi à autoriser son domaine dans _headers et .htaccess (Content-Security-Policy).
   */
  var CLE = 'mv-consent';
  var SIX_MOIS = 1000 * 60 * 60 * 24 * 182;

  function lireConsentement() {
    try {
      var r = JSON.parse(window.localStorage.getItem(CLE) || 'null');
      if (!r || r.version !== config.versionConsentement) return null;
      if (Date.now() - new Date(r.date).getTime() > SIX_MOIS) return null;
      return r;
    } catch (erreur) {
      return null;
    }
  }

  window.MV = {
    hasConsent: function (categorie) {
      var r = lireConsentement();
      return Boolean(r && r.choices && r.choices[categorie] === true);
    }
  };

  function enregistrer(choix) {
    var record = { version: config.versionConsentement, date: new Date().toISOString(), choices: choix };
    try { window.localStorage.setItem(CLE, JSON.stringify(record)); } catch (erreur) { /* navigation privée */ }
    window.dispatchEvent(new CustomEvent('mv-consent-change', { detail: record }));
  }

  function el(tag, attrs, texte) {
    var n = document.createElement(tag);
    Object.keys(attrs || {}).forEach(function (k) { n.setAttribute(k, attrs[k]); });
    if (texte) n.textContent = texte;
    return n;
  }

  var racine = document.querySelector('link[rel="stylesheet"]').getAttribute('href').replace('assets/css/style.css', '');
  var bandeau = null;

  function ouvrirBandeau(personnaliser) {
    if (bandeau) bandeau.remove();
    var actuel = lireConsentement();
    var choix = actuel ? actuel.choices : { audience: false, marketing: false };

    bandeau = el('div', { class: 'consent', role: 'dialog', 'aria-modal': 'false', 'aria-labelledby': 'consent-title' });
    bandeau.appendChild(el('p', { id: 'consent-title', class: 'consent__title' }, 'Vos choix en matière de cookies'));
    var texte = el('p', { class: 'consent__text' }, 'Nous utilisons uniquement les éléments nécessaires au fonctionnement de la boutique. Avec votre accord, nous pourrions aussi mesurer l’audience ou personnaliser nos publicités. ');
    texte.appendChild(el('a', { href: racine + 'cookies.html' }, 'En savoir plus'));
    bandeau.appendChild(texte);

    var options = null;
    if (personnaliser) {
      options = el('fieldset', { class: 'consent__options' });
      options.appendChild(el('legend', { class: 'visually-hidden' }, 'Catégories de cookies'));
      [['necessaire', 'Nécessaires (toujours actifs)'], ['audience', 'Mesure d’audience'], ['marketing', 'Publicité personnalisée']].forEach(function (o) {
        var label = el('label');
        var input = el('input', { type: 'checkbox', name: o[0] });
        if (o[0] === 'necessaire') { input.checked = true; input.disabled = true; } else { input.checked = choix[o[0]] === true; }
        label.appendChild(input);
        label.appendChild(document.createTextNode(' ' + o[1]));
        options.appendChild(label);
      });
      bandeau.appendChild(options);
    }

    var actions = el('div', { class: 'consent__actions' });
    function bouton(libelle, classe, action) {
      var b = el('button', { type: 'button', class: classe }, libelle);
      b.addEventListener('click', function () { action(); bandeau.remove(); bandeau = null; });
      actions.appendChild(b);
      return b;
    }
    bouton('Tout refuser', 'button button--outline button--small', function () { enregistrer({ audience: false, marketing: false }); });
    if (personnaliser) {
      bouton('Enregistrer mes choix', 'button button--outline button--small', function () {
        enregistrer({ audience: options.querySelector('[name="audience"]').checked, marketing: options.querySelector('[name="marketing"]').checked });
      });
    } else {
      var perso = el('button', { type: 'button', class: 'button button--outline button--small' }, 'Personnaliser');
      perso.addEventListener('click', function () { ouvrirBandeau(true); });
      actions.appendChild(perso);
    }
    bouton('Tout accepter', 'button button--small', function () { enregistrer({ audience: true, marketing: true }); });
    bandeau.appendChild(actions);
    document.body.appendChild(bandeau);
  }

  document.querySelectorAll('[data-cookies-ouvrir]').forEach(function (b) {
    b.addEventListener('click', function () { ouvrirBandeau(true); });
  });
  if (!lireConsentement()) ouvrirBandeau(false);
})();
