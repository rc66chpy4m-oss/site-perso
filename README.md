# Site personnel statique (HTML5 / CSS3 / JavaScript)

Site personnel léger, 100 % en français, conçu avec des formes géométriques originales en CSS et SVG (sans framework, sans étape de build et sans ressource protégée par droit d'auteur), prêt à être publié sur **GitHub Pages**.

## Fichiers du projet

- `index.html` — Structure sémantique et accessible (navigation par onglets WAI-ARIA, widget date + lune, vagues SVG).
- `styles.css` — Palette bleu nuit / cobalt / cyan électrique, découpes diagonales (`clip-path`), onglets inclinés, mode responsive et support de `prefers-reduced-motion`.
- `data.js` — **Fichier unique à modifier** : contient `window.PROFILE_DATA` (pseudo, accroche, bio, stats, projets, passions, liens et pied de page).
- `app.js` — Rendu dynamique sans `fetch()`, date française, calcul astronomique de la phase lunaire en SVG, graphique radar SVG, filtres et particules géométriques.
- `favicon.svg` — Icône géométrique originale.
- `.nojekyll` — Indique à GitHub Pages de servir les fichiers statiques tels quels.

## Personnaliser le contenu

Ouvrez `data.js` et remplacez tous les textes entre crochets (`[TON_PSEUDO]`, `[TA_PHRASE_D_ACCROCHE]`, etc.) par vos propres informations publiques.

> **Confidentialité :** ne mettez aucune donnée personnelle sensible (nom complet, adresse, téléphone, école ou comptes privés) dans `data.js`, car le fichier est public sur GitHub Pages.

## Tester en local

Vous pouvez :
- ouvrir directement `index.html` dans votre navigateur (`data.js` est chargé via une balise `<script>` classique, sans `fetch()`), ou
- lancer un petit serveur HTTP local dans ce dossier si vous souhaitez tester les transitions comme sur GitHub Pages.

## Publier sur GitHub Pages

1. Créez un dépôt GitHub (par exemple `mon-site`).
2. Déposez tous les fichiers de ce dossier à la racine du dépôt (y compris `.nojekyll`).
3. Dans **Settings → Pages** du dépôt :
   - **Source** : `Deploy from a branch`
   - **Branch** : `main` / `/ (root)`
4. Enregistrez : tous les chemins étant relatifs (`./styles.css`, `./data.js`, `./app.js`, `./favicon.svg`), le site fonctionne immédiatement sur `https://<compte>.github.io/<repo>/`.
