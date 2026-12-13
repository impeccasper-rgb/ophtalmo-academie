var G = (typeof window !== 'undefined') ? window : globalThis;
G.OPH = G.OPH || {};

// Module H (oculoplastie) : photos des fiches. La 1re photo de chaque clé est celle de « Voir » (data/voir-hotspots.js).
// license = licence de l’image telle qu’au catalogue (imgsrc3/catalog3.json pour IMG3-*).
// Règle de la nuit : un seul œil ou une seule région, jamais les deux yeux ni le nez, jamais un enfant.
// Images intactes (redimensionnées seulement) ; les trouvailles sont décrites en texte, les annotations sont des calques.
G.OPH.photos = G.OPH.photos || {};
(function (add) { Object.keys(add).forEach(function (k) { G.OPH.photos[k] = (G.OPH.photos[k] || []).concat(add[k]); }); })({

  "o-cellulite": [
    { id: "IMG3-057", license: "CC BY 4.0", caption: "TDM axiale avec contraste : abcès orbitaire en dehors du globe droit",
      look: "Compare les tissus autour des deux globes, puis regarde en dehors du globe droit (à gauche de l’image).",
      reveal: [
        "Collection à paroi rehaussée en dehors du globe droit (pointes de flèche) : abcès orbitaire.",
        "Tissus mous épaissis en avant et en dehors du globe droit : la paupière est aussi infiltrée.",
        "Abcès de l’orbite : hospitalisation, antibiotiques IV, avis ORL et ophtalmologie pour un drainage."
      ] }
  ],

  "o-chalazion": [
    { id: "OPH-018", license: "CC BY-NC-ND 3.0", caption: "Dysfonction meibomienne : sécrétion épaisse exprimée d’un orifice du bord libre",
      look: "Regarde le bord de la paupière inférieure, entre les cils et l’œil.",
      reveal: [
        "Sécrétion blanche, épaisse comme de la pâte, sortie d’un orifice meibomien à la pression : le sébum ne s’écoule plus.",
        "C’est le terrain du chalazion : quand l’orifice se bouche, le sébum fuit dans le tarse et forme un granulome.",
        "Prévention des récidives : chaleur, massage, hygiène des paupières, traitement de la rosacée."
      ] }
  ]
});
