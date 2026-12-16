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
  ],

  "o-tumeurs-paupiere": [
    { id: "IMG3-104", license: "CC BY 2.0", caption: "Carcinome basocellulaire du bord libre inférieur",
      look: "Regarde le bord de la paupière inférieure, sous l’iris.",
      reveal: [
        "Nodule rosé, translucide et perlé, parcouru de fins vaisseaux (télangiectasies), sur le bord libre inférieur : carcinome basocellulaire.",
        "Il déforme le bord libre ; cherche aussi une perte de cils et un ulcère.",
        "Biopsie, puis exérèse à marges contrôlées."
      ] },
    { id: "IMG3-112", license: "CC BY 4.0", caption: "Carcinome sébacé : paupière supérieure éversée, nodule jaunâtre du tarse",
      look: "La paupière supérieure est retournée : regarde sa face interne, au-dessus de la cornée.",
      reveal: [
        "Nodule jaunâtre et irrégulier sur la face conjonctivale du tarse, en haut au centre : aspect typique du carcinome sébacé.",
        "La conjonctive autour est rouge et épaissie : c’est la « conjonctivite » d’un seul œil qui ne guérit pas.",
        "Faux chalazion qui récidive : biopsie de pleine épaisseur et biopsies de la conjonctive."
      ] }
  ],

  "o-ptosis": [
    { id: "IMG3-137", license: "CC BY 4.0", caption: "Ptosis acquis d’un œil : paupière basse sur le haut de l’iris (repères MRD1 des auteurs)",
      look: "Regarde où tombe le bord de la paupière supérieure par rapport à la pupille.",
      reveal: [
        "Le bord de la paupière supérieure couvre le haut de l’iris et arrive près du centre de la pupille : MRD1 très réduit.",
        "Les repères tracés par les auteurs mesurent cette distance (MRD1) en plusieurs points.",
        "Regarde aussi la pupille, la motilité et la fatigabilité : III, Horner ou myasthénie à éliminer."
      ] }
  ],

  "o-orbitopathie-thyroidienne": [
    { id: "IMG3-106", license: "CC BY 4.0", caption: "TDM axiale : muscles droits grossis, tendons épargnés, apex encombré (orbite gauche)",
      look: "Compare les muscles des deux orbites, puis regarde l’apex de l’orbite gauche (à droite de l’image).",
      reveal: [
        "Droits médial et latéral gauches épaissis (flèches jaunes), avec des tendons fins épargnés : orbitopathie thyroïdienne.",
        "À l’apex, les muscles grossis encombrent l’orbite et compriment le nerf optique (flèche rouge) : neuropathie compressive.",
        "Urgence : corticoïdes IV à haute dose, décompression si la vision ne remonte pas."
      ] },
    { id: "IMG3-138", license: "CC BY 4.0", caption: "Orbitopathie active : paupières gonflées, conjonctive rouge et œdémateuse",
      look: "Regarde la paupière supérieure, puis la conjonctive sous la cornée.",
      reveal: [
        "Paupière supérieure gonflée et rouge (flèche blanche, en haut à droite) : signe d’activité.",
        "Conjonctive injectée et œdémateuse, le chémosis (flèche grise, en bas à droite) : autre signe d’activité du score CAS.",
        "Maladie active : ophtalmologie cette semaine ; acuité, couleurs et DPAR à chaque visite."
      ] }
  ]
});
