/* ==========================================================================
   data.js — FICHIER UNIQUE DE PERSONNALISATION
   --------------------------------------------------------------------------
   Modifiez uniquement les valeurs ci-dessous pour personnaliser votre site.
   Ce fichier définit `window.PROFILE_DATA` et est chargé directement par
   une balise <script src="./data.js"> (aucun appel fetch(), fonctionne donc
   aussi bien sur GitHub Pages qu'en ouvrant index.html en local).

   Confidentialité : ne placez aucune donnée privée (adresse, téléphone,
   établissement, compte privé) dans ce fichier public.
   ========================================================================== */

window.PROFILE_DATA = {
  /* ------------------------------------------------------------------------
     MÉTADONNÉES & EN-TÊTE
     ------------------------------------------------------------------------ */
  meta: {
    pageTitle: "[TON_PSEUDO] — Espace Personnel",
    description:
      "Site personnel statique de [TON_PSEUDO] : profil, domaines, projets, passions et liens publics.",
    brandCode: "SYS // 03",
    brandName: "[TON_PSEUDO]",
  },

  /* ------------------------------------------------------------------------
     ONGLET 1 : ACCUEIL (HERO)
     ------------------------------------------------------------------------ */
  hero: {
    statusLabel: "STATUT // EN LIGNE",
    greeting: "ESPACE PERSONNEL",
    handle: "[TON_PSEUDO]",
    tagline: "[TA_PHRASE_D_ACCROCHE]",
    intro:
      "[COURTE_PRESENTATION_EDITABLE — Exemple : j'explore le code, les systèmes, la création numérique et les jeux de stratégie.]",
    // Courtes étiquettes affichées sous l'introduction (3 recommandées)
    highlights: [
      "Développement & Linux",
      "Cybersécurité & IA",
      "Création & Stratégie",
    ],
    // Boutons d'accès rapide vers les autres onglets
    // target doit être l'un de : "accueil" | "profil" | "projets" | "liens"
    quickActions: [
      { label: "Voir le profil", target: "profil", style: "primary" },
      { label: "Projets & Passions", target: "projets", style: "secondary" },
      { label: "Mes liens", target: "liens", style: "ghost" },
    ],
    // Légende affichée sous l'emblème géométrique décoratif (desktop)
    emblemCode: "INTERFACE // 01",
    emblemCaption: "MODE NOCTURNE",
  },

  /* ------------------------------------------------------------------------
     ONGLET 2 : PROFIL & STATS
     ------------------------------------------------------------------------ */
  profile: {
    sectionEyebrow: "FICHE // 02",
    sectionTitle: "Profil & Stats",
    subtitle: "Aperçu synthétique de mon profil et de mes principaux centres d'intérêt.",

    bioTitle: "À propos",
    bioParagraphs: [
      "[PARAGRAPHE_BIO_1 — Présentez en quelques phrases ce que vous aimez explorer, construire ou apprendre, sans partager de données personnelles sensibles.]",
      "[PARAGRAPHE_BIO_2 — Vous pouvez par exemple mentionner vos environnements favoris, votre curiosité technique ou votre manière d'aborder un nouveau projet.]",
    ],

    // 3 petites cartes d'informations générales non personnelles
    metaCards: [
      {
        label: "Focus actuel",
        value: "[TON_DOMAINE_PRINCIPAL]",
      },
      {
        label: "Environnement",
        value: "[TON_OS_OU_OUTIL_FAVORI]",
      },
      {
        label: "Disponibilité",
        value: "[EX : PROJETS & ÉCHANGES]",
      },
    ],

    statsTitle: "Radar des domaines",
    statsSubtitle: "Valeurs indicatives modifiables entre 0 et 100 dans data.js.",
    // 5 à 6 entrées offrent un graphique radar particulièrement équilibré.
    stats: [
      {
        label: "Développement & Linux",
        value: 90,
        note: "Scripts, outils web, terminal et automatisation.",
      },
      {
        label: "Cybersécurité & IA",
        value: 82,
        note: "Veille technique, compréhension des systèmes et modèles.",
      },
      {
        label: "Hardware",
        value: 74,
        note: "Composants, bricolage informatique et optimisation.",
      },
      {
        label: "Jeux vidéo",
        value: 88,
        note: "Univers marquants, game design et direction artistique.",
      },
      {
        label: "Échecs",
        value: 68,
        note: "Tactique, patience et progression par la pratique.",
      },
      {
        label: "Musique",
        value: 78,
        note: "Bandes originales, rythmes et ambiance de travail.",
      },
    ],
  },

  /* ------------------------------------------------------------------------
     ONGLET 3 : PROJETS & PASSIONS
     ------------------------------------------------------------------------ */
  projectsSection: {
    sectionEyebrow: "ARCHIVES // 03",
    sectionTitle: "Projets & Passions",
    subtitle:
      "Sélection éditable de réalisations et d'activités qui occupent mon temps libre.",
    // category : "projet" ou "passion" (utilisé par les filtres)
    // url : laissez vide "" si la carte n'a pas de lien externe
    items: [
      {
        category: "projet",
        status: "En cours",
        title: "[NOM_DU_PROJET_1]",
        description:
          "[DESCRIPTION_COURTE — Exemple : outil léger en ligne de commande ou interface web minimaliste pour automatiser une tâche quotidienne.]",
        tags: ["Web", "JavaScript", "Open source"],
        url: "https://github.com/VOTRE_COMPTE/VOTRE_DEPOT",
        urlLabel: "Voir le dépôt",
      },
      {
        category: "projet",
        status: "Prototype",
        title: "[NOM_DU_PROJET_2]",
        description:
          "[DESCRIPTION_COURTE — Exemple : expérimentation technique autour de Linux, du réseau, de la sécurité défensive ou d'un petit script utilitaire.]",
        tags: ["Linux", "Automatisation", "Lab"],
        url: "",
        urlLabel: "",
      },
      {
        category: "passion",
        status: "Régulier",
        title: "Échecs & réflexion",
        description:
          "[DESCRIPTION_COURTE — Exemple : parties rapides, analyse de positions clés et travail des ouvertures pour aiguiser la prise de décision.]",
        tags: ["Stratégie", "Tactique", "Analyse"],
        url: "",
        urlLabel: "",
      },
      {
        category: "passion",
        status: "Continu",
        title: "Musique & jeux vidéo",
        description:
          "[DESCRIPTION_COURTE — Exemple : découverte de bandes originales soignées, d'interfaces graphiques inventives et de mondes interactifs.]",
        tags: ["OST", "UI Design", "Jeux vidéo"],
        url: "",
        urlLabel: "",
      },
    ],
  },

  /* ------------------------------------------------------------------------
     ONGLET 4 : LIENS PUBLICS
     ------------------------------------------------------------------------ */
  linksSection: {
    sectionEyebrow: "RÉSEAU // 04",
    sectionTitle: "Liens",
    subtitle: "Retrouvez ici mes espaces publics et plateformes de partage.",
    // icon disponibles : "github" | "globe" | "chess" | "music" | "link"
    links: [
      {
        label: "GitHub",
        handle: "@[TON_COMPTE_GITHUB]",
        description: "Dépôts de code, scripts et expérimentations open source.",
        url: "https://github.com/VOTRE_COMPTE",
        icon: "github",
      },
      {
        label: "Notes / Site",
        handle: "[TON_DOMAINE_OU_PAGES]",
        description: "Carnet de bord technique, astuces et pages statiques.",
        url: "https://VOTRE_COMPTE.github.io/",
        icon: "globe",
      },
      {
        label: "Échecs",
        handle: "[TON_PSEUDO_ECHECS]",
        description: "Profil public de parties et d'exercices tactiques.",
        url: "https://lichess.org/",
        icon: "chess",
      },
      {
        label: "Musique",
        handle: "[TA_PLAYLIST_OU_PROFIL]",
        description: "Sélection de pistes et de bandes originales favorites.",
        url: "https://example.com/",
        icon: "music",
      },
    ],
  },

  /* ------------------------------------------------------------------------
     PIED DE PAGE
     ------------------------------------------------------------------------ */
  footer: {
    text: "© 2026 [TON_PSEUDO] — Site statique en HTML5, CSS3 et JavaScript pur.",
    note: "Prêt pour GitHub Pages · Sans traceurs",
  },
};
