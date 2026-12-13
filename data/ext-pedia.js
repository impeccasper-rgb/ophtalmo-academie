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
