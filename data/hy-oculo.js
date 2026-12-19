var G = (typeof window !== 'undefined') ? window : globalThis;
G.OPH = G.OPH || {};
G.OPH.hy = G.OPH.hy || {};
// Couche « high yield » du module H (oculoplastie) : essentiels (Comprendre), mots troués, triage, indices (jeux de révision).
Object.assign(G.OPH.hy, {
  "o-cellulite": {
    essentials: [
      "Le **septum orbitaire** sépare la préseptale (paupière) de l’orbitaire (derrière lui).",
      "**Proptose, douleur aux mouvements, baisse de vision, DPAR** : orbitaire, urgence **immédiatement**.",
      "Cause la plus fréquente de l’orbitaire : la **sinusite ethmoïdale**, surtout chez l’enfant.",
      "Orbitaire : **antibiotiques IV**, **TDM des orbites et des sinus** avec contraste, ORL et ophtalmologie.",
      "Préseptale en bon état : **antibiotique oral**, revoir dans 24 à 48 h."
    ],
    cloze: [
      "La paroi médiale de l’orbite, très mince, s’appelle la lame [[papyracée]].",
      "La cause la plus fréquente de cellulite orbitaire chez l’enfant est la sinusite [[ethmoïdale]].",
      "Pus entre l’os et le périoste de l’orbite : abcès [[sous-périosté|sous périosté]].",
      "Atteinte des deux yeux, paralysies oculomotrices et céphalée : thrombose du sinus [[caverneux]].",
      "Cellulite orbitaire : TDM des orbites et des [[sinus]] avec contraste."
    ],
    triage: [
      { s: "Femme de 35 ans : paupière supérieure rouge et chaude après une piqûre ; œil blanc, mobile, vision 6/6.", u: "rapide", why: "Préseptale : antibiotique oral et revoir dans 24 à 48 h ; revenir si douleur aux mouvements ou œil qui avance." },
      { s: "Garçon de 6 ans, sinusite : paupière gonflée, douleur quand il regarde en haut, œil qui avance.", u: "urgent", why: "Cellulite orbitaire : urgences immédiatement, antibiotiques IV, TDM, ORL et ophtalmologie." },
      { s: "Homme de 50 ans : paupières un peu enflées et qui démangent au réveil, sans rougeur ni douleur.", u: "routine", why: "Œdème allergique probable : compresses froides, antihistaminique ; revenir si rougeur, fièvre ou douleur." }
    ],
    cues: ["Paupière rouge, proptose, douleur aux mouvements", "Sinusite ethmoïdale chez l’enfant"]
  },
  "o-chalazion": {
    essentials: [
      "**Chalazion** : nodule **indolore** dans le tarse, glande de Meibomius bouchée ; **orgelet** : pustule **douloureuse** au bord libre.",
      "D’abord **compresses chaudes** 10 à 15 min, 2 à 4 fois par jour, massage et hygiène des paupières.",
      "**Antibiotique oral inutile** sans cellulite autour.",
      "Persiste après 4 à 6 semaines : **incision et curetage** ou **triamcinolone**.",
      "Récidive au même endroit chez l’adulte âgé : **biopsie**, carcinome sébacé à éliminer."
    ],
    cloze: [
      "Le chalazion naît d’une glande de [[Meibomius]] bouchée.",
      "L’orgelet externe touche une glande de [[Zeis|Moll]] à la base d’un cil.",
      "Un « chalazion » qui récidive au même endroit doit faire penser au carcinome [[sébacé]].",
      "Chalazion qui persiste : incision et [[curetage]] par la conjonctive.",
      "Injection de triamcinolone sur peau foncée : risque de [[dépigmentation]]."
    ],
    triage: [
      { s: "Femme de 30 ans : bouton rouge, douloureux, au bord de la paupière inférieure depuis 2 jours, centré sur un cil.", u: "routine", why: "Orgelet : compresses chaudes ; guérison spontanée, pas d’antibiotique oral." },
      { s: "Homme de 72 ans : 3e « chalazion » au même endroit de la paupière supérieure en un an, cils absents en regard.", u: "rapide", why: "Carcinome sébacé à éliminer : ophtalmologie cette semaine pour biopsie." },
      { s: "Femme de 40 ans : nodule ferme et indolore de la paupière supérieure depuis 2 mois malgré les compresses.", u: "routine", why: "Chalazion persistant : ophtalmologie en rendez-vous non urgent pour incision et curetage ou triamcinolone." }
    ],
    cues: ["Nodule ferme et indolore de la paupière", "Pustule douloureuse au bord libre"]
  },
  "o-ptosis": {
    essentials: [
      "Regarde d’abord la **pupille** : dilatée = **III**, petite = **Horner**.",
      "Mesure le **MRD1** (normal 4 à 5 mm) et la **fonction du releveur**.",
      "Le plus fréquent : **aponévrotique**, pli haut, bonne fonction.",
      "**Myasthénie** : ptosis variable, pire le soir, amélioré par la **glace**.",
      "Enfant, pupille couverte : **amblyopie**, ophtalmologie cette semaine."
    ],
    cloze: [
      "Distance du reflet cornéen au bord de la paupière supérieure : [[MRD1]].",
      "Ptosis aponévrotique : pli palpébral [[haut|plus haut]], fonction du releveur conservée.",
      "Ptosis léger et myosis du même côté : syndrome de [[Horner]].",
      "Ptosis qui remonte après 2 min de froid : test de la [[glace]], myasthénie probable.",
      "Fonction du releveur faible chez l’enfant : suspension au muscle [[frontal]]."
    ],
    triage: [
      { s: "Homme de 58 ans, diabétique : ptosis droit et vision double depuis ce matin, pupille droite dilatée, céphalée.", u: "urgent", why: "III avec mydriase : anévrisme à éliminer, urgences immédiatement pour angio-TDM ou angio-IRM." },
      { s: "Femme de 75 ans : paupière gauche plus basse depuis 2 ans, pli haut, pupilles égales, aucune diplopie.", u: "routine", why: "Ptosis aponévrotique : ophtalmologie en suivi régulier, chirurgie si le champ est gêné." },
      { s: "Nourrisson de 3 mois : paupière droite qui couvre la pupille depuis la naissance.", u: "rapide", why: "Ptosis congénital avec axe couvert : risque d’amblyopie, ophtalmologie cette semaine." }
    ],
    cues: ["Paupière basse, pli haut, pupilles égales", "Ptosis et pupille dilatée du même côté"]
  },
  "o-orbitopathie-thyroidienne": {
    essentials: [
      "Signe le plus fréquent : **rétraction palpébrale** ; puis **exophtalmie** et diplopie.",
      "Pour tous : **arrêt du tabac**, **euthyroïdie**, **larmes** le jour et gel la nuit.",
      "Acuité, **couleurs** ou **DPAR** anormales : neuropathie compressive, **immédiatement**.",
      "Exposition : cornée qui **s’ulcère** = immédiatement ; qui se colore = **dans les 24 h**.",
      "**Iode radioactif** : risque d’aggravation, prednisone de couverture si à risque."
    ],
    cloze: [
      "Sclère visible au-dessus du limbe : [[rétraction]] palpébrale.",
      "Le facteur de risque modifiable le plus fort de l’orbitopathie est le [[tabac|tabagisme]].",
      "Muscle le plus souvent atteint : le droit [[inférieur]], d’où une élévation limitée.",
      "Ventre du muscle grossi, tendon épargné : orbitopathie [[thyroïdienne]].",
      "Neuropathie qui ne répond pas aux corticoïdes IV : [[décompression]] orbitaire."
    ],
    triage: [
      { s: "Femme de 50 ans, Graves : vision droite à 6/15 depuis une semaine, couleurs délavées, DPAR droit.", u: "urgent", why: "Neuropathie optique compressive : ophtalmologie immédiatement, corticoïdes IV à haute dose." },
      { s: "Homme de 44 ans, Graves stable : yeux un peu saillants, sable le soir, vision et couleurs normales.", u: "routine", why: "Forme légère : arrêt du tabac, larmes, gel la nuit ; suivi régulier en ophtalmologie." },
      { s: "Femme de 39 ans : diplopie apparue il y a 10 jours, paupières gonflées et rouges, Graves récent.", u: "rapide", why: "Forme active qui progresse : ophtalmologie cette semaine pour juger l’activité et traiter." }
    ],
    cues: ["Regard fixe, sclère au-dessus du limbe", "Couleurs délavées chez un patient Graves"]
  },
  "o-tumeurs-paupiere": {
    essentials: [
      "**Basocellulaire** : environ 9 cancers de paupière sur 10, surtout **paupière inférieure** et **canthus interne**.",
      "Cinq signaux : **C**ils perdus, **U**lcère, **P**erles et télangiectasies, **B**ord libre déformé, **R**écidive (« chalazion » au même endroit).",
      "Un seul signal suffit : **biopsie**, même si la lésion paraît bénigne.",
      "**Carcinome sébacé** : paupière supérieure, personne âgée, faux chalazion ou « conjonctivite » d’un seul œil.",
      "Traitement : exérèse à **marges contrôlées** (Mohs), puis reconstruction."
    ],
    cloze: [
      "Le cancer le plus fréquent des paupières est le carcinome [[basocellulaire]].",
      "Perte de cils sur une lésion de la paupière : [[madarose]], signe de malignité.",
      "Chirurgie qui examine toutes les marges pendant l’exérèse : chirurgie de [[Mohs]].",
      "Carcinome sébacé et cancer colorectal : syndrome de [[Muir-Torre]].",
      "Localisation la plus fréquente du basocellulaire : la paupière [[inférieure]]."
    ],
    triage: [
      { s: "Homme de 72 ans : nodule perlé de la paupière inférieure avec croûte centrale et cils absents, depuis 1 an.", u: "rapide", why: "Basocellulaire probable : biopsie (demande au CRDS, priorité D), puis exérèse à marges contrôlées." },
      { s: "Femme de 45 ans : petite lésion brune, plane, stable depuis 10 ans, cils intacts au travers.", u: "routine", why: "Nævus probable : photographier, revoir s’il change (taille, couleur, bord)." },
      { s: "Femme de 78 ans : paupière supérieure épaissie, rouge, cils tombés, « conjonctivite » d’un seul œil depuis 6 mois.", u: "rapide", why: "Carcinome sébacé à éliminer : biopsie de pleine épaisseur, demande au CRDS, priorité D." }
    ],
    cues: ["Nodule perlé, télangiectasies, cils perdus", "Faux chalazion de la paupière supérieure"]
  },
  "o-larmoiement": {
    essentials: [
      "Cause la plus fréquente : **œil sec** ou blépharite, larmoiement **réflexe**.",
      "D’un seul côté avec mucus au reflux : **obstruction** du canal lacrymonasal.",
      "**Dacryocystite** : sac rouge et douloureux sous le tendon ; **antibiotique oral**, dans les 24 h.",
      "**Pas de sondage** ni d’irrigation en phase aiguë.",
      "Masse **au-dessus** du tendon ou larmes sanglantes : tumeur à éliminer."
    ],
    cloze: [
      "Les larmes passent du sac lacrymal au nez par le canal [[lacrymonasal]].",
      "Intervention qui crée un passage entre le sac et le nez : [[dacryocystorhinostomie|DCR]].",
      "La dacryocystite gonfle [[sous|au-dessous]] le tendon canthal interne.",
      "Point lacrymal saillant avec concrétions jaunes : [[canaliculite]].",
      "Paupière inférieure éversée qui larmoie : [[ectropion]]."
    ],
    triage: [
      { s: "Femme de 70 ans : tuméfaction rouge, chaude et douloureuse au coin interne gauche, pus à la pression ; vision et mouvements normaux.", u: "rapide", why: "Dacryocystite : antibiotique oral, compresses chaudes, ophtalmologie dans les 24 h ; pas de sondage." },
      { s: "Homme de 66 ans : yeux qui coulent des deux côtés au vent, sable, bord des paupières rouge.", u: "routine", why: "Larmoiement réflexe sur œil sec et blépharite : larmes, hygiène des paupières." },
      { s: "Femme de 72 ans : dacryocystite depuis 3 jours, maintenant paupière gonflée, douleur aux mouvements, œil qui avance.", u: "urgent", why: "Cellulite orbitaire : urgences immédiatement, antibiotiques IV, TDM." }
    ],
    cues: ["Tuméfaction rouge sous le coin interne", "Larmoiement d’un côté, mucus au reflux"]
  },
  "o-malpositions": {
    essentials: [
      "Œil rouge chronique de la personne âgée : regarde le **bord libre** et les **cils**.",
      "**Entropion** : bord vers l’œil ; **ectropion** : bord éversé ; **trichiasis** : cils déviés seuls.",
      "Cause commune : la **laxité horizontale** ; chirurgie : **bandelette tarsale externe**.",
      "En attendant : **ruban**, larmes le jour, **onguent** la nuit.",
      "**Infiltrat ou ulcère** sous des cils qui frottent : ophtalmologie **immédiatement**."
    ],
    cloze: [
      "Paupière inférieure tournée vers l’œil, cils qui frottent : [[entropion]].",
      "Paupière inférieure éversée, larmes sur la joue : [[ectropion]].",
      "Cils déviés sur une paupière bien placée : [[trichiasis]].",
      "Chirurgie qui corrige la laxité horizontale : bandelette [[tarsale]] externe.",
      "Entropion des deux yeux avec culs-de-sac raccourcis : penser à une [[pemphigoïde]] muqueuse."
    ],
    triage: [
      { s: "Femme de 80 ans : cils inférieurs rentrés contre l’œil, piqueté à la fluorescéine, pas d’infiltrat.", u: "rapide", why: "Entropion avec atteinte de la cornée : ruban, onguent, ophtalmologie cette semaine." },
      { s: "Homme de 76 ans : paupière inférieure éversée, larmes sur la joue, cornée claire.", u: "routine", why: "Ectropion sans kératite : lubrifiant, chirurgie de la paupière en suivi régulier." },
      { s: "Femme de 85 ans, entropion connu : œil très douloureux, tache blanche sur la cornée.", u: "urgent", why: "Ulcère de cornée : ophtalmologie immédiatement." }
    ],
    cues: ["Cils rentrés contre la cornée", "Paupière inférieure éversée, larmes sur la joue"]
  },
  "o-paralysie-faciale": {
    essentials: [
      "Paralysie faciale : la menace pour l’œil est la **cornée qui sèche**, surtout la nuit.",
      "Pour tous : **larmes** le jour, **onguent** et **fermeture** la nuit.",
      "**Signe de Bell** absent ou cornée **insensible** : risque d’ulcère, ophtalmologie dans les 24 h.",
      "**Front épargné** : atteinte centrale, AVC possible, urgences **immédiatement**.",
      "Paralysie de Bell : **prednisone** dans les **72 h** ; jamais d’antiviral seul."
    ],
    cloze: [
      "Fermeture incomplète des paupières : [[lagophtalmie]].",
      "L’œil qui roule vers le haut à la fermeture : signe de [[Bell]].",
      "Paralysie faciale avec vésicules dans l’oreille : syndrome de [[Ramsay Hunt]].",
      "Paralysie de Bell : corticostéroïde oral dans les [[72]] heures.",
      "Paralysie qui dure : petit poids d’[[or]] placé dans la paupière supérieure."
    ],
    triage: [
      { s: "Homme de 45 ans : paralysie faciale gauche depuis hier, front compris ; cornée claire, signe de Bell présent.", u: "routine", why: "Paralysie de Bell : prednisone aujourd’hui, larmes et onguent ; ophtalmologie en suivi régulier tant que l’œil ne ferme pas." },
      { s: "Femme de 60 ans, opérée d’un neurinome de l’acoustique : l’œil ne ferme pas, cornée insensible, piqueté inférieur.", u: "rapide", why: "Cornée insensible et exposée : ophtalmologie dans les 24 h pour la couvrir." },
      { s: "Homme de 70 ans : bouche qui tombe à droite depuis 1 h, front normal, bras droit faible.", u: "urgent", why: "Paralysie faciale centrale : AVC possible, urgences immédiatement." }
    ],
    cues: ["Œil qui ne ferme pas, front immobile", "Piqueté inférieur, œil qui ne roule pas en haut"]
  }
});
