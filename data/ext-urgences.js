var G = (typeof window !== 'undefined') ? window : globalThis;
G.OPH = G.OPH || {};

// Module E (urgences et traumatisme) : photos des fiches. La 1re photo de chaque clé est celle de « Voir » (data/voir-hotspots.js).
// license = licence de l’image telle qu’au catalogue (imgsrc3/catalog3.json pour IMG3-*, EyeRounds CC BY-NC-ND 3.0 pour OPH-*).
// Préférence du projet : à qualité égale, une image réutilisable commercialement (CC0, domaine public, CC BY, CC BY-SA).
// Un seul œil ou une seule région par photo, jamais un visage ni un enfant. Images intactes ; les annotations sont des calques.
G.OPH.photos = G.OPH.photos || {};
(function (add) { Object.keys(add).forEach(function (k) { G.OPH.photos[k] = (G.OPH.photos[k] || []).concat(add[k]); }); })({

  "u-oeil-rouge": [
    { id: "IMG3-054", license: "CC BY 3.0", caption: "Œil rouge avec drapeau rouge : crise de fermeture de l’angle",
      look: "Regarde la pupille, puis la transparence de la cornée.",
      reveal: [
        "Pupille moyenne (semi-mydriase), un peu ovale : dans une crise d’angle, elle ne réagit plus à la lumière.",
        "Cornée terne, d’aspect dépoli : œdème causé par une PIO très élevée.",
        "Rougeur jusqu’au limbe : ce n’est pas une conjonctivite. PIO et ophtalmologiste immédiatement (fiche Crise d’angle)."
      ] },
    { id: "IMG3-135", license: "CC BY 4.0", caption: "Injection ciliaire : couronne rouge collée au limbe",
      look: "Regarde où la rougeur est la plus forte : au bord de la cornée ou loin vers les culs-de-sac ?",
      reveal: [
        "Couronne rouge serrée autour de la cornée : injection ciliaire, l’inflammation est dans l’œil.",
        "Cornée un peu terne et fibrine blanche dans la chambre antérieure (flèche) : ce n’est pas une conjonctivite.",
        "Ici, glaucome néovasculaire sur ischémie oculaire : lampe à fente et ophtalmologiste immédiatement."
      ] },
    { id: "IMG3-129", license: "Public domain", caption: "Hémorragie sous-conjonctivale : rassurer",
      look: "Regarde les bords de la nappe rouge, puis la cornée.",
      reveal: [
        "Nappe rouge vif, plate et bien limitée, sous la conjonctive : du sang, pas des vaisseaux dilatés.",
        "Cornée claire, pupille ronde : aucun drapeau rouge.",
        "Résorption en 2 à 3 semaines ; prendre la TA. Après un trauma, une nappe bombée tout autour de la cornée fait chercher une plaie du globe."
      ] }
  ],

  "u-vision-brutale": [
    { id: "IMG3-029", license: "CC BY-SA 4.0", caption: "Perte de vision brutale et indolore : occlusion de l’artère centrale de la rétine",
      look: "Regarde la couleur de la rétine, puis le centre de la macula.",
      reveal: [
        "Tache rouge cerise au centre : la fovéa, sans rétine interne, laisse voir la choroïde intacte.",
        "Rétine pâle tout autour : les couches internes manquent d’oxygène.",
        "C’est un AVC de l’œil : centre d’AVC immédiatement ; dès 50 ans, VS, CRP et plaquettes (fiche OACR)."
      ] },
    { id: "IMG3-034", license: "CC BY-SA 4.0", caption: "Baisse de vision avec rideau : décollement de rétine sur déchirure",
      look: "Cherche la déchirure dans la moitié inférieure de l’image.",
      reveal: [
        "Déchirure en fer à cheval en bas : le vitré liquide passe dessous et décolle la rétine.",
        "Indolore, un œil, rideau qui progresse : ophtalmologiste immédiatement (fiche Décollement de rétine).",
        "Couleurs non naturelles : photo grand champ à balayage laser."
      ] }
  ],

  "u-hyphema": [
    { id: "IMG3-060", license: "CC BY-SA 2.5", caption: "Hyphéma traumatique occupant la moitié de la chambre antérieure",
      look: "Regarde la moitié inférieure de la chambre antérieure, derrière la cornée.",
      reveal: [
        "Sang rouge sombre déposé dans la moitié inférieure de la chambre, avec un niveau horizontal : hyphéma de grade II.",
        "Rougeur de la conjonctive : le choc a été violent.",
        "Écarter un globe ouvert, mesurer la PIO, demander la drépanocytose ; ophtalmologiste immédiatement."
      ] }
  ],

  "u-corps-etranger": [
    { id: "IMG3-090", license: "CC BY-SA 3.0", caption: "Éclat de fer fiché près du bord de la cornée",
      look: "Cherche le petit point sombre sur la cornée, à gauche de la pupille.",
      reveal: [
        "Petit point noir sur la cornée, à gauche de la pupille : éclat de fer, avec un début de rouille.",
        "Conjonctive rouge du côté de l’éclat : la cornée est irritée.",
        "Retrait à la lampe à fente, puis anneau de rouille ; projectile rapide : TDM d’abord."
      ] },
    { id: "IMG3-130", license: "CC BY-SA 4.0", caption: "Petit corps étranger près du limbe, œil calme",
      look: "Regarde le bord de la cornée, du côté gauche de l’image.",
      reveal: [
        "Point sombre de moins d’un millimètre près du limbe, à gauche : corps étranger discret.",
        "Œil blanc et calme : la gêne peut être légère, d’où l’intérêt de la lampe et de la fluorescéine.",
        "Toujours éverser la paupière supérieure : une seconde particule peut s’y cacher."
      ] },
    { id: "OPH-366", license: "CC BY-NC-ND 3.0", caption: "Corps étranger métallique de la cornée, à la lampe à fente",
      look: "Suis la fente lumineuse sur la cornée.",
      reveal: ["Petit point sombre dans l’épaisseur superficielle de la cornée : corps étranger métallique.", "Autour d’un éclat de fer, un anneau de rouille se forme et se retire aussi.", "Projectile à haute vitesse : chercher un corps étranger intraoculaire (TDM)."] }
  ],

  "bonus-E": [
    { id: "OPH-280", license: "CC BY-NC-ND 3.0", caption: "Commotion rétinienne après un tir de plomb (montage du fond d’œil)",
      look: "Compare la couleur de la rétine à gauche du montage avec celle de la macula.",
      reveal: ["Zone blanchâtre de la rétine périphérique : commotion rétinienne (œdème de Berlin).", "Aucune déchirure visible ici, mais l’examen dilaté complet est obligatoire.", "Récupération souvent spontanée en quelques semaines."] }
  ],

  "u-globe-ouvert": [
    { id: "IMG3-101", license: "CC BY 4.0", caption: "Seidel positif à la lumière bleue après une plaie pénétrante",
      look: "Regarde où la fluorescéine pâlit, puis vers où elle coule.",
      reveal: [
        "Zone plus sombre sur la cornée : l’humeur aqueuse qui fuit dilue la fluorescéine.",
        "Coulées vertes vers le bas : le liquide s’écoule de la plaie, Seidel positif.",
        "Plaie de pleine épaisseur : globe ouvert ; coque rigide, à jeun, ophtalmologiste immédiatement."
      ] },
    { id: "IMG3-100", license: "CC BY 4.0", caption: "Plaie pénétrante par un clou : pupille irrégulière",
      look: "Compare le contour de la pupille à un cercle.",
      reveal: [
        "Pupille irrégulière, déformée : l’iris est attiré vers la plaie.",
        "Rougeur de la conjonctive du côté nasal.",
        "Un corps étranger a pu entrer : TDM des orbites, jamais d’IRM."
      ] }
  ],

  "u-fracture-orbite": [
    { id: "IMG3-084", license: "CC BY 4.0", caption: "TDM coronale : fracture du plancher de l’orbite gauche",
      look: "Compare le toit des deux sinus maxillaires, sous les orbites.",
      reveal: [
        "Graisse, droit inférieur et oblique inférieur font hernie dans le sinus maxillaire gauche (flèche).",
        "Le plancher, os le plus mince de l’orbite, a cédé vers le bas.",
        "Fracture survenue en se mouchant : après une fracture du plancher, ne pas se moucher."
      ] },
    { id: "IMG3-085", license: "CC BY 4.0", caption: "Fracture en trappe : droit inférieur passé dans le sinus",
      look: "Suis les deux flèches sous l’orbite droite (à gauche de l’image).",
      reveal: [
        "Droit inférieur (flèche courbe) et graisse (flèche droite) passés dans le sinus maxillaire.",
        "La fracture est presque invisible : une trappe se manque facilement à la TDM.",
        "Muscle incarcéré : diagnostic clinique, chirurgie urgente."
      ] }
  ]
});
