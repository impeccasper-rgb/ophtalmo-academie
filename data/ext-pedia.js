var G = (typeof window !== 'undefined') ? window : globalThis;
G.OPH = G.OPH || {};

// Module G (pédiatrie) : photos des fiches. Aucune photo d'enfant (visage ou œil externe) : fonds d'œil seulement.
// license = licence de l'image telle qu'au catalogue (imgsrc3/catalog3.json). Images intactes (redimensionnées seulement) ; annotations en calque.
G.OPH.photos = G.OPH.photos || {};
(function (add) { Object.keys(add).forEach(function (k) { G.OPH.photos[k] = (G.OPH.photos[k] || []).concat(add[k]); }); })({

  "p-leucocorie": [
    { id: "IMG3-132", license: "CC BY 4.0", caption: "Rétinoblastome d’un nourrisson de 5 mois : (a) avant traitement ; (b) même œil après chimiothérapie intra-artérielle",
      look: "Sur le panneau a, cherche ce qui renverrait un reflet blanc.",
      reveal: [
        "Panneau a : grosse masse blanche surélevée près de la papille, et un second foyer blanc plus bas : rétinoblastome.",
        "C’est cette masse blanche qui renvoie la lumière et blanchit la pupille : la leucocorie.",
        "Panneau b : le même œil 13 mois après le début de la chimiothérapie intra-artérielle ; les tumeurs ont régressé."
      ] },
    { id: "IMG3-080", license: "CC BY 2.5", caption: "Rétinoblastome : masse blanc crème surélevée en rétine supérieure",
      look: "Regarde le haut du cliché, puis la papille et la macula plus bas.",
      reveal: [
        "Masse ronde blanc crème et surélevée en haut : rétinoblastome.",
        "Plus bas, papille et macula : la tumeur est en dehors du centre, la vision centrale peut sembler bonne.",
        "Une telle masse renvoie un reflet blanc sous certains angles : leucocorie."
      ] },
    { id: "IMG3-081", license: "CC BY-SA 3.0 de", caption: "Maladie de Coats : exsudats jaunes sous la rétine (diagnostic différentiel)",
      look: "Compare la couleur de cette lésion au blanc crayeux d’un rétinoblastome.",
      reveal: [
        "Vaste plage jaune d’exsudats autour de vaisseaux anormaux : maladie de Coats.",
        "Jaune et exsudatif, sans masse blanche calcifiée : le contraire du rétinoblastome.",
        "Garçon, un seul œil le plus souvent ; il donne aussi une leucocorie et se réfère dans les mêmes délais."
      ] }
  ],

  "p-rop": [
    { id: "IMG3-121", license: "CC BY 4.0", caption: "Fond d’œil de prématuré : (A) rétine saine ; (B) rétinopathie du prématuré avec maladie « plus »",
      look: "Compare les vaisseaux autour de la papille dans les deux panneaux.",
      reveal: [
        "Panneau B : autour de la papille, veines dilatées et artères tortueuses : la maladie « plus ».",
        "La maladie « plus » signe une ROP active : avec un stade 2 ou 3 en zone II, c’est une ROP de type 1, à traiter dans les 48 à 72 h.",
        "Panneau A : vaisseaux fins et droits d’une rétine saine. Étiquettes en anglais de la source."
      ] }
  ]
});
