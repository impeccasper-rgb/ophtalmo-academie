var G = (typeof window !== 'undefined') ? window : globalThis;
G.OPH = G.OPH || {};
G.OPH.hy = G.OPH.hy || {};
// Couche « high yield » du module E (urgences et traumatisme) : essentiels (Comprendre), mots troués, triage, indices (jeux de révision).
Object.assign(G.OPH.hy, {
  "u-oeil-rouge": {
    essentials: [
      "**Cinq questions** : vision, vraie douleur ou photophobie, pupille, cornée, contexte (lentilles, trauma, nouveau-né).",
      "Rougeur **diffuse**, vision normale, sans douleur : conjonctivite, hémorragie sous-conjonctivale ou épisclérite.",
      "**Couronne rouge au limbe**, cornée trouble ou pupille anormale : l’œil lui-même est atteint, **immédiatement**.",
      "**Lentilles** et œil rouge douloureux : kératite jusqu’à preuve du contraire ; retirer la lentille.",
      "Jamais de **goutte anesthésiante à emporter** ni de **corticoïde** sans lampe à fente."
    ],
    cloze: [
      "Rougeur en couronne autour de la cornée : injection [[ciliaire]], l’inflammation est dans l’œil.",
      "Pupille moyenne figée, cornée trouble, halos et nausées : crise de fermeture de l’[[angle]].",
      "Porteur de lentilles avec un infiltrat blanc : couvrir [[Pseudomonas]].",
      "Nouveau-né de 3 jours, écoulement purulent abondant : penser au [[gonocoque|Neisseria gonorrhoeae|N. gonorrhoeae]].",
      "La goutte [[anesthésiante|anesthésique]] sert à examiner, jamais à emporter."
    ],
    triage: [
      { s: "Homme de 55 ans : nappe rouge vif sur la sclère au réveil, aucune douleur, vision normale.", u: "routine", why: "Hémorragie sous-conjonctivale : rassurer, prendre la TA ; revoir si elle récidive." },
      { s: "Femme de 62 ans, hypermétrope : œil rouge très douloureux, halos, vomissements, pupille moyenne figée.", u: "urgent", why: "Crise d’angle : PIO, traitement et ophtalmologiste immédiatement." },
      { s: "Porteur de lentilles de 30 ans : œil rouge, douleur et photophobie depuis 12 h.", u: "urgent", why: "Kératite à craindre : retirer la lentille, ophtalmologiste immédiatement." }
    ],
    cues: ["Pupille moyenne figée, cornée trouble, œil rouge", "Nappe rouge plate, indolore, vision normale"]
  },
  "u-globe-ouvert": {
    essentials: [
      "**Pupille en goutte**, tissu brun, Seidel positif : **globe ouvert**.",
      "**Coque rigide** sur l’os ; **ni pression, ni goutte, ni onguent**.",
      "**À jeun**, **antiémétique**, analgésie, tétanos, antibiotique IV.",
      "**TDM** en coupes fines ; **jamais d’IRM** si du métal est possible.",
      "Objet planté : **ne pas le retirer** ; ophtalmologiste **immédiatement**."
    ],
    cloze: [
      "L’humeur aqueuse qui fuit dilue la fluorescéine : test de [[Seidel]] positif.",
      "La pupille pointe vers la plaie : pupille en [[goutte|larme]].",
      "Corps étranger métallique possible : [[TDM|tomodensitométrie|scanner]] des orbites, jamais d’IRM.",
      "Un [[antiémétique|anti-émétique]] évite que l’effort de vomir chasse le contenu de l’œil.",
      "Après un choc, une hémorragie sous-conjonctivale bombée à [[360]]° peut cacher une rupture."
    ],
    triage: [
      { s: "Homme de 29 ans, meuleuse sans lunettes : petite douleur, vision 6/9, minuscule plaie de la cornée.", u: "urgent", why: "Projectile à haute vitesse : corps étranger intraoculaire possible ; coque, TDM, ophtalmologiste immédiatement." },
      { s: "Femme de 81 ans, chute sur le coin d’une table : chémosis hémorragique à 360°, perçoit seulement la lumière.", u: "urgent", why: "Rupture du globe probable, cachée sous la conjonctive : coque, à jeun, TDM, ophtalmologiste immédiatement." },
      { s: "Adolescent de 14 ans, ongle dans l’œil : prise de fluorescéine linéaire, pupille ronde, Seidel négatif.", u: "rapide", why: "Abrasion cornéenne : traitement et contrôle selon la fiche Érosion, consignes de retour." }
    ],
    cues: ["Pupille en goutte après un coup de marteau", "Ruisseau vert de fluorescéine sur fond bleu"]
  },
  "u-vision-brutale": {
    essentials: [
      "**Quatre questions** : douleur, un œil ou deux, transitoire ou non, plus de 50 ans avec artérite.",
      "Indolore, un œil, **DPAR**, rétine blanche : **AVC de l’œil**, centre d’AVC immédiatement.",
      "**Amaurose fugace** revenue à la normale : AIT, bilan d’AVC **sans délai**.",
      "Dès **50 ans** : VS, CRP, plaquettes ; **corticoïdes** sans attendre si artérite possible.",
      "Même moitié du champ perdue **aux deux yeux** : AVC occipital, fond d’œil normal."
    ],
    cloze: [
      "Perte de vision transitoire d’un œil pendant quelques minutes : amaurose [[fugace]].",
      "Un trouble des milieux, comme du sang dans le [[vitré]], donne peu ou pas de DPAR.",
      "Même moitié du champ perdue aux deux yeux : hémianopsie latérale [[homonyme]].",
      "Claudication de la mâchoire à 75 ans avec baisse de vision : artérite à cellules [[géantes]].",
      "Fond d’œil invisible derrière une hémorragie du vitré : [[échographie B|échographie|écho B]]."
    ],
    triage: [
      { s: "Femme de 68 ans : voile noir sur l’œil gauche pendant 5 minutes hier, examen normal aujourd’hui.", u: "urgent", why: "Amaurose fugace, un AIT : bilan d’AVC sans délai ; VS et CRP dès 50 ans." },
      { s: "Homme diabétique de 58 ans : vision voilée de l’œil droit depuis ce matin, reflet rouge terne, pas de DPAR.", u: "urgent", why: "Hémorragie du vitré probable : ophtalmologiste immédiatement, échographie B pour voir la rétine." },
      { s: "Femme de 30 ans : vision floue de l’œil droit depuis 3 jours, douleur quand elle bouge les yeux, DPAR droit.", u: "rapide", why: "Névrite optique probable : ophtalmologiste dans les 24 h ; bilan selon le module de neuro-ophtalmologie." }
    ],
    cues: ["Perte indolore d’un œil, DPAR, tache rouge cerise", "Voile noir de 5 minutes, revenu à la normale"]
  },
  "u-hematome-retrobulbaire": {
    essentials: [
      "**Proptose tendue** après un trauma ou une chirurgie : hématome rétrobulbaire.",
      "Baisse de vision, **DPAR** ou **PIO élevée** : **canthotomie et cantholyse** maintenant.",
      "**Sans attendre l’imagerie** : la TDM vient après.",
      "Couper la **branche inférieure** du tendon canthal latéral ; la paupière devient libre.",
      "**Globe ouvert possible** : canthotomie contre-indiquée."
    ],
    cloze: [
      "Proptose tendue, DPAR et PIO à 50 mmHg après une chute : [[canthotomie]] et cantholyse sans attendre la TDM.",
      "On coupe la branche [[inférieure]] du tendon canthal latéral.",
      "Le délai utile pour décomprimer l’orbite se compte en [[heures]] : agir dans les 2 heures.",
      "Pupille irrégulière et Seidel positif : la canthotomie est [[contre-indiquée]].",
      "Un [[anticoagulant|anticoagulants]] rend l’hématome plus fréquent et plus abondant."
    ],
    triage: [
      { s: "Homme de 78 ans sous apixaban, chute : œil gauche proptosé et dur, vision 6/60, DPAR gauche.", u: "urgent", why: "Hématome rétrobulbaire avec atteinte du nerf : canthotomie et cantholyse maintenant, TDM ensuite." },
      { s: "Femme de 60 ans, 2 h après une blépharoplastie : douleur croissante, paupières tendues, vision qui baisse.", u: "urgent", why: "Hémorragie de l’orbite après chirurgie : décompression et chirurgien ou ophtalmologiste immédiatement." },
      { s: "Homme de 25 ans, coup de poing : paupières gonflées et bleues, orbite souple, vision 6/6, pupilles normales.", u: "rapide", why: "Hématome des paupières sans signe orbitaire : examen complet de l’œil, TDM si fracture suspectée." }
    ],
    cues: ["Proptose tendue, paupières dures, DPAR après une chute", "Couper la branche inférieure du tendon canthal latéral"]
  },
  "u-fracture-orbite": {
    essentials: [
      "Plancher fracturé : **diplopie en élévation**, **joue engourdie** (V2), emphysème, énophtalmie.",
      "Écarter d’abord **globe ouvert** et **hématome rétrobulbaire** ; **acuité ≤ 6/12** ou **diplopie paupière soulevée** : référence urgente.",
      "**Enfant**, **œil blanc**, nausées, **bradycardie** : trappe, **chirurgie urgente**.",
      "**TDM** en coupes fines ; une trappe peut sembler normale à la TDM.",
      "**Ne pas se moucher** 4 à 6 semaines ; adulte sans incarcération : chirurgie différée."
    ],
    cloze: [
      "Le nerf [[infraorbitaire|infra-orbitaire|V2]] passe dans le plancher : joue engourdie.",
      "Muscle pincé dans la trappe : bradycardie par réflexe [[oculocardiaque|oculo-cardiaque]].",
      "Fracture en trappe de l’enfant : œil [[blanc]], peu de signes externes.",
      "Après une fracture du plancher : ne pas se [[moucher]].",
      "Le muscle le plus souvent incarcéré est le droit [[inférieur]]."
    ],
    triage: [
      { s: "Garçon de 12 ans, coup de genou : œil droit blanc, ne monte plus, nausées, pouls à 48.", u: "urgent", why: "Fracture en trappe avec muscle incarcéré : TDM et chirurgie urgente." },
      { s: "Homme de 35 ans, coup de poing il y a 2 jours : joue engourdie, pas de vision double même paupière soulevée, vision 6/6.", u: "rapide", why: "Fracture du plancher sans critère d’urgence : TDM, ne pas se moucher, ophtalmologiste en consultation dans 1 à 2 semaines." },
      { s: "Femme de 40 ans : paupières qui crépitent après s’être mouchée, au lendemain d’un coup ; vision et mouvements normaux.", u: "rapide", why: "Emphysème sur fracture : TDM, ne plus se moucher, examen complet de l’œil." }
    ],
    cues: ["Enfant, œil blanc, vomissements, élévation impossible", "Joue engourdie, diplopie en haut après un coup"]
  },
  "u-hyphema": {
    essentials: [
      "Sang au fond de la chambre après un choc : **écarter d’abord un globe ouvert**.",
      "Mesurer la **PIO** ; demander si le patient est **drépanocytaire**.",
      "**Tête surélevée** (45° ou plus), **coque**, repos ; **ni AAS ni AINS**.",
      "Drépanocytose : **ni inhibiteur de l’anhydrase carbonique ni hyperosmotique**.",
      "**Resaignement** surtout dans les **5 premiers jours** : ophtalmologiste immédiatement, puis contrôles rapprochés."
    ],
    cloze: [
      "Sang déposé en niveau dans la chambre antérieure : [[hyphéma|hyphema]].",
      "Le resaignement survient surtout dans les [[5]] premiers jours.",
      "Chez le drépanocytaire, éviter l’[[acétazolamide|acetazolamide]], qui favorise la falciformation.",
      "Tête surélevée à [[45]]° ou plus : le sang se dépose loin de l’axe visuel.",
      "Plus tard, la [[gonioscopie]] cherche une récession de l’angle."
    ],
    triage: [
      { s: "Garçon de 14 ans, rondelle de hockey dans l’œil : niveau de sang au tiers inférieur de la chambre.", u: "urgent", why: "Hyphéma traumatique : écarter un globe ouvert, PIO, tête surélevée, coque ; ophtalmologiste immédiatement." },
      { s: "Femme de 22 ans avec trait drépanocytaire : petit hyphéma après un coup, PIO 30 mmHg.", u: "urgent", why: "Seuils plus bas chez le drépanocytaire : bêtabloquant topique, pas d’acétazolamide ; ophtalmologiste immédiatement." },
      { s: "Homme de 30 ans, hyphéma il y a 3 jours, suivi en clinique externe : vision qui baisse de nouveau ce soir.", u: "urgent", why: "Resaignement probable : revoir immédiatement, PIO." }
    ],
    cues: ["Niveau de sang au bas de la chambre", "Trait drépanocytaire : pas d’acétazolamide"]
  },
  "u-corps-etranger": {
    essentials: [
      "Grain après un meulage : **éverser la paupière**, puis fluorescéine.",
      "**Marteau sur métal** : corps étranger dans l’œil jusqu’à preuve du contraire, **TDM**.",
      "Retrait au coton-tige ou à l’**aiguille tenue de côté**, sous lampe à fente.",
      "Éclat de fer : **anneau de rouille** en quelques heures, à retirer aussi."
    ],
    cloze: [
      "Des rayures verticales à la fluorescéine font éverser la paupière [[supérieure]].",
      "Après un marteau sur métal, l’imagerie de choix est la [[TDM|tomodensitométrie]] des orbites.",
      "Un éclat de fer laisse un anneau de [[rouille]] dans le stroma.",
      "L’aiguille approche la cornée de [[côté|biais]], jamais de face.",
      "Un ruisseau vert qui dilue la fluorescéine : test de [[Seidel]] positif."
    ],
    triage: [
      { s: "Soudeur de 38 ans : point brun hors de l’axe, halo de rouille, Seidel négatif, vision 6/6.", u: "rapide", why: "Retrait à la lampe à fente par un médecin formé, sinon ophtalmologiste dans les 24 h." },
      { s: "Homme de 50 ans : il frappait un ciseau à froid au marteau, petit choc à l’œil, pupille un peu irrégulière.", u: "urgent", why: "Corps étranger dans l’œil possible : coque, TDM, ophtalmologiste immédiatement." }
    ],
    cues: ["Rayures verticales à la fluorescéine", "Halo brun autour d’un point noir"]
  },
  "u-plaie-paupiere": {
    essentials: [
      "**Examiner l’œil d’abord** : un globe ouvert peut se cacher.",
      "Bord libre coupé ou plaie **en dedans du point** : **canalicule**, 24 h.",
      "**Graisse** visible ou ptosis : septum percé.",
      "Simple, horizontale, superficielle : soins locaux."
    ],
    cloze: [
      "Une plaie en dedans du point lacrymal menace le [[canalicule]].",
      "Le repère de la réparation du bord libre est la ligne [[grise]].",
      "Avant de suturer une plaie de paupière, examiner l’[[œil|globe]].",
      "Graisse visible dans la plaie : le [[septum]] orbitaire est percé.",
      "Imagerie de choix devant un corps étranger possible : [[TDM|tomodensitométrie]] des orbites, jamais d’IRM."
    ],
    triage: [
      { s: "Homme de 30 ans, coup de poing : plaie de 1 cm de la paupière inférieure, en dedans du point, larmoiement.", u: "urgent", why: "Lacération canaliculaire probable : ophtalmologiste dans les 24 h ; examiner l’œil d’abord." },
      { s: "Femme de 25 ans : petite plaie cutanée horizontale de la paupière supérieure, dans un pli, bord libre intact, vision 6/6.", u: "rapide", why: "Plaie simple et superficielle : irrigation et soins locaux ; tétanos selon le protocole." },
      { s: "Homme de 60 ans, chute sur une branche : plaie de la paupière, pupille irrégulière, vision 6/60.", u: "urgent", why: "Globe ouvert possible : coque, TDM, ophtalmologiste immédiatement." }
    ],
    cues: ["Cils interrompus sur le bord libre", "Plaie en dedans du point lacrymal"]
  },
  "u-uveite": {
    essentials: [
      "**Douleur, photophobie, couronne rouge au limbe, petite pupille** : penser iritis.",
      "Seule la **lampe à fente** confirme : cellules et **Tyndall** dans la chambre antérieure.",
      "**Jamais de corticoïde** sans lampe à fente : herpès, champignon, PIO.",
      "Ophtalmologiste **immédiatement** ; œil opéré récemment : penser **endophtalmie**.",
      "**Récidive** ou deux yeux : **HLA-B27**, spondylarthrite, MICI, sarcoïdose, syphilis."
    ],
    cloze: [
      "Cellules et protéines visibles dans le faisceau de la lampe à fente : effet [[Tyndall]].",
      "L’iris collé au cristallin rend la pupille irrégulière : synéchies [[postérieures]].",
      "Gros précipités gras sur l’endothélium : précipités en graisse de [[mouton]], forme granulomateuse.",
      "Uvéite d’un œil avec PIO très haute et atrophie de l’iris en plages : penser à l’[[herpès|HSV]].",
      "Le [[cycloplégique|cyclopentolate]] relâche le muscle ciliaire et prévient les synéchies."
    ],
    triage: [
      { s: "Homme de 28 ans : œil gauche rouge et douloureux depuis hier, photophobie, pupille gauche plus petite, cornée claire.", u: "urgent", why: "Uvéite antérieure probable : ophtalmologiste immédiatement, aucune goutte de cortisone avant la lampe à fente." },
      { s: "Femme de 74 ans opérée de cataracte il y a 4 jours : œil rouge, douloureux, vision en baisse.", u: "urgent", why: "Endophtalmie jusqu’à preuve du contraire : ophtalmologiste immédiatement." },
      { s: "Homme de 35 ans suivi pour une uvéite liée au HLA-B27 : œil calme, gouttes de cortisone en diminution comme prévu.", u: "routine", why: "Suivi prévu : PIO et inflammation à chaque palier ; consulter dès le début d’une récidive." }
    ],
    cues: ["Couronne rouge au limbe, petite pupille, photophobie", "Précipités sur l’endothélium, Tyndall"]
  }
});
