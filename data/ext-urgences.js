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
    { id: "OPH-005", license: "CC BY-NC-ND 3.0", caption: "Hémorragie sous-conjonctivale : rassurer",
      look: "Regarde les bords de la nappe rouge, puis la cornée.",
      reveal: [
        "Nappe rouge vif, plate et bien limitée, sous la conjonctive : du sang, pas des vaisseaux dilatés.",
        "Cornée claire, pupille ronde : aucun drapeau rouge.",
        "Résorption en 2 à 3 semaines. Après un trauma, une nappe bombée tout autour de la cornée fait chercher une plaie du globe."
      ] },
    { id: "OPH-341", license: "CC BY-NC-ND 3.0", caption: "Conjonctivite folliculaire (paupière inférieure abaissée)",
      look: "Regarde la face interne de la paupière inférieure.",
      reveal: [
        "Follicules : petites élevures pâles et rondes, groupées dans le cul-de-sac inférieur.",
        "Ils évoquent une conjonctivite virale (adénovirus) ou à chlamydia.",
        "Vision normale, pas de vraie douleur : soins de soutien et hygiène des mains."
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

  "bonus-E": [
    { id: "OPH-366", license: "CC BY-NC-ND 3.0", caption: "Corps étranger métallique de la cornée, à la lampe à fente",
      look: "Suis la fente lumineuse sur la cornée.",
      reveal: ["Petit point sombre dans l’épaisseur superficielle de la cornée : corps étranger métallique.", "Autour d’un éclat de fer, un anneau de rouille se forme et se retire aussi.", "Projectile à haute vitesse : chercher un corps étranger intraoculaire (TDM)."] },
    { id: "OPH-280", license: "CC BY-NC-ND 3.0", caption: "Commotion rétinienne après un tir de plomb (montage du fond d’œil)",
      look: "Compare la couleur de la rétine à gauche du montage avec celle de la macula.",
      reveal: ["Zone blanchâtre de la rétine périphérique : commotion rétinienne (œdème de Berlin).", "Aucune déchirure visible ici, mais l’examen dilaté complet est obligatoire.", "Récupération souvent spontanée en quelques semaines."] }
  ]
});
