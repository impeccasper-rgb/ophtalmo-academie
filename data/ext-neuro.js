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
    { id: "IMG3-113", license: "CC BY 2.5", caption: "Drusen papillaires superficiels : faux œdème papillaire",
      look: "Regarde le bas de la papille (flèches), puis les vaisseaux qui en sortent.",
      reveal: [
        "Dépôts ronds, jaunâtres, à bords nets dans la partie inférieure de la papille : drusen.",
        "Les vaisseaux restent nets sur la papille et il n’y a pas d’hémorragie : pas de vrai œdème.",
        "L’échographie B ou l’autofluorescence confirme les drusen ; sans eux, deux papilles gonflées font chercher une HTIC le jour même."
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
    { id: "IMG3-115", license: "CC BY 3.0", caption: "NOIA non artéritique des deux yeux : papilles gonflées, hémorragies en flammèche",
      look: "Regarde la couleur des papilles, puis ce qui les entoure.",
      reveal: [
        "Papilles gonflées, plutôt hyperhémiées que pâles, avec des hémorragies en flammèche au bord : NOIA non artéritique.",
        "Panneau b : petits nodules cotonneux autour de la papille.",
        "Comparer à la papille pâle et crayeuse de l’artérite : dès 50 ans, VS et CRP le jour même dans les deux cas."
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
,

  "n-nevrite": [
    { id: "IMG3-120", license: "CC BY 2.5", caption: "Après une névrite optique droite : papille droite pâle (A), papille gauche normale (B)",
      look: "Compare la couleur des deux papilles.",
      reveal: [
        "Papille droite (A) pâle, surtout du côté temporal : perte de fibres après la névrite.",
        "Papille gauche (B) rose orangé, normale.",
        "Au stade aigu, la papille est souvent normale : c’est le DPAR et le rouge délavé qui font le diagnostic."
      ] }
  ]
});
