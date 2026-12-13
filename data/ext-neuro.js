var G = (typeof window !== 'undefined') ? window : globalThis;
G.OPH = G.OPH || {};

// Module F (neuro-ophtalmologie) : photos des fiches. La 1re photo de chaque clé est celle de « Voir » (data/voir-hotspots.js).
// license = licence de l’image telle qu’au catalogue (imgsrc3/catalog3.json pour IMG3-*, EyeRounds CC BY-NC-ND 3.0 pour OPH-*).
// Images intactes (redimensionnées seulement) ; chaque image a été regardée avant d’écrire sa légende. Aucun visage.
G.OPH.photos = G.OPH.photos || {};
(function (add) { Object.keys(add).forEach(function (k) { G.OPH.photos[k] = (G.OPH.photos[k] || []).concat(add[k]); }); })({

  "n-oedeme-papillaire": [
    { id: "IMG3-028", license: "CC BY 3.0", caption: "Œdème papillaire avec hémorragies",
      look: "Suis un vaisseau du centre de la papille vers la rétine : reste-t-il net au bord ?",
      reveal: [
        "Papille surélevée, aux bords flous sur tout le pourtour.",
        "Vaisseaux voilés en franchissant le bord gonflé ; hémorragies en flammèches autour.",
        "Vrai œdème : TA, puis imagerie cérébrale immédiatement ; l’autre œil est presque toujours atteint."
      ] },
    { id: "OPH-219", license: "CC BY-NC-ND 3.0", caption: "Œdème papillaire sévère des deux yeux",
      look: "Compare les deux papilles.",
      reveal: [
        "Les deux papilles sont gonflées, aux bords effacés : l’atteinte bilatérale oriente vers une pression intracrânienne élevée.",
        "Hémorragies en flammèches tout autour : œdème actif et sévère."
      ] },
    { id: "OPH-223", license: "CC BY-NC-ND 3.0", caption: "Drusen papillaires : pseudo-œdème des deux yeux",
      look: "Suis les flèches, puis vérifie si les vaisseaux restent nets sur la papille.",
      reveal: [
        "Corps jaunes brillants au bord des papilles (flèches) : drusen.",
        "Vaisseaux nets sur la papille, aucune hémorragie : pas de vrai œdème ; l’échographie B confirme les drusen calcifiés."
      ] }
  ],

  "n-noia": [
    { id: "OPH-274", license: "CC BY-NC-ND 3.0", caption: "NOIA artéritique : papille pâle et gonflée (artérite à cellules géantes)",
      look: "Regarde la couleur de la papille, puis ses bords.",
      reveal: [
        "Papille gonflée et très pâle, blanc crayeux : œdème ischémique de l’artérite à cellules géantes.",
        "Bords flous ; les vaisseaux restent visibles sur la papille.",
        "Ce blanc crayeux impose VS, CRP, plaquettes et corticostéroïdes le jour même."
      ] },
    { id: "OPH-221", license: "CC BY-NC-ND 3.0", caption: "NOIA non artéritique : papille gonflée (œil gauche)",
      look: "Examine les bords de la papille, à droite de l’image, et les vaisseaux qui la croisent.",
      reveal: [
        "Bords de la papille flous, d’aspect gonflé, sans pâleur crayeuse.",
        "Cliché un peu voilé dans l’ensemble : juge l’œdème sur les bords de la papille, pas sur la netteté globale.",
        "Macula normale : la perte de vision vient du nerf, pas de la rétine."
      ] }
  ]

});
