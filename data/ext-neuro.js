var G = (typeof window !== 'undefined') ? window : globalThis;
G.OPH = G.OPH || {};

// Module F (neuro-ophtalmologie) : photos des fiches. La 1re photo de chaque clé est celle de « Voir » (data/voir-hotspots.js).
// license = licence de l’image telle qu’au catalogue (imgsrc3/catalog3.json pour IMG3-*, EyeRounds CC BY-NC-ND 3.0 pour OPH-*).
// Images intactes (redimensionnées seulement) ; chaque image a été regardée avant d’écrire sa légende. Aucun visage.
G.OPH.photos = G.OPH.photos || {};
(function (add) { Object.keys(add).forEach(function (k) { G.OPH.photos[k] = (G.OPH.photos[k] || []).concat(add[k]); }); })({

  "n-oedeme-papillaire": [
    { id: "IMG3-063", license: "CC BY 4.0", caption: "Œdème papillaire sévère, œil droit (HTIC idiopathique)",
      look: "Repère la papille, puis suis un vaisseau qui en sort : reste-t-il net au bord ?",
      reveal: [
        "Papille très gonflée et blanchâtre, aux bords effacés, à droite de l’image.",
        "Vaisseaux masqués en franchissant le bord gonflé ; hémorragies en flammèches tout autour.",
        "Macula intacte, à gauche : l’acuité reste longtemps normale. TA, puis imagerie cérébrale immédiatement."
      ] },
    { id: "IMG3-065", license: "CC BY 4.0", caption: "Œdème papillaire sévère des deux yeux (imagerie grand champ)",
      look: "Compare les deux papilles.",
      reveal: [
        "Les deux papilles sont gonflées, aux bords effacés, entourées d’hémorragies : atteinte des deux yeux.",
        "Bilatéral : pression intracrânienne élevée jusqu’à preuve du contraire.",
        "Couleurs non naturelles : imagerie grand champ à balayage laser."
      ] },
    { id: "OPH-223", license: "CC BY-NC-ND 3.0", caption: "Drusen papillaires : pseudo-œdème des deux yeux",
      look: "Suis les flèches, puis vérifie si les vaisseaux restent nets sur la papille.",
      reveal: [
        "Corps jaunes brillants au bord des papilles (flèches) : drusen.",
        "Vaisseaux nets sur la papille, aucune hémorragie : pas de vrai œdème ; l’échographie B confirme les drusen calcifiés."
      ] }
  ],

  "n-noia": [
    { id: "IMG3-136", license: "CC BY 4.0", caption: "NOIA artéritique des deux yeux (artérite à cellules géantes prouvée)",
      look: "Regarde la couleur des deux papilles, puis leurs bords.",
      reveal: [
        "Deux papilles gonflées et pâles, « blanc crayeux » : ischémie sévère de l’artérite.",
        "Hémorragies en flammèches au bord des papilles.",
        "Les deux yeux atteints : c’est ce que les corticostéroïdes donnés le jour même visent à éviter."
      ] },
    { id: "OPH-221", license: "CC BY-NC-ND 3.0", caption: "NOIA non artéritique : papille gonflée (œil gauche)",
      look: "Examine les bords de la papille, à droite de l’image, et les vaisseaux qui la croisent.",
      reveal: [
        "Bords de la papille flous, d’aspect gonflé, sans pâleur crayeuse.",
        "Cliché un peu voilé dans l’ensemble : juge l’œdème sur les bords de la papille, pas sur la netteté globale.",
        "Macula normale : la perte de vision vient du nerf, pas de la rétine."
      ] }
  ],

  "n-paralysies": [
    { id: "IMG3-071", license: "CC BY 4.0", caption: "Angio-TDM : anévrisme de l’artère communicante postérieure",
      look: "Suis les flèches rouges.",
      reveal: [
        "Petit sac arrondi au bout des flèches : anévrisme de la communicante postérieure.",
        "Il touche le III qui passe à côté : pupille dilatée, ptosis, œil en bas et en dehors.",
        "Tout III récent : angio-TDM le jour même, immédiatement si pupille atteinte ou céphalée."
      ] }
  ]

});
