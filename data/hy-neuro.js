var G = (typeof window !== 'undefined') ? window : globalThis;
G.OPH = G.OPH || {};
G.OPH.hy = G.OPH.hy || {};
// Couche « high yield » du module F (neuro-ophtalmologie) : essentiels (Comprendre), mots troués, triage, indices (jeux de révision).
Object.assign(G.OPH.hy, {
  "n-oedeme-papillaire": {
    essentials: [
      "**Deux papilles gonflées** : pression intracrânienne élevée jusqu’à preuve du contraire.",
      "**TA** d’abord, puis **imagerie le jour même**, avec veinographie.",
      "**Ponction lombaire après** l’imagerie, jamais avant : risque d’engagement.",
      "L’**acuité reste normale** longtemps : suivre le **champ visuel** et l’OCT.",
      "HTIC idiopathique : **perte de poids** et **acétazolamide** ; perte visuelle rapide : chirurgie."
    ],
    cloze: [
      "Vision qui s’éteint quelques secondes en se levant : [[obscurcissements visuels transitoires|obscurcissements transitoires|obscurcissements]].",
      "Paralysie du [[VI|6|abducens]] dans l’HTIC : faux signe de localisation.",
      "HTIC idiopathique : pression d’ouverture d’au moins [[25]] cm d’eau chez l’adulte.",
      "Pseudo-œdème par drusen papillaires : confirmé à l’[[échographie B|échographie|écho B]].",
      "Médicament de première ligne de l’HTIC idiopathique : [[acétazolamide]]."
    ],
    triage: [
      { s: "Femme de 30 ans : céphalées depuis 3 semaines, deux papilles gonflées, acuité 6/6.", u: "urgent", why: "Œdème papillaire : TA, puis imagerie cérébrale le jour même, avant toute ponction." },
      { s: "Homme de 25 ans sans symptôme : papilles bosselées, vaisseaux nets, drusen brillants à l’échographie B.", u: "routine", why: "Pseudo-œdème confirmé : suivi régulier du champ visuel." },
      { s: "HTIC idiopathique connue sous acétazolamide : le champ visuel se rétrécit en 2 semaines.", u: "urgent", why: "La vision est menacée : neuro-ophtalmologie le jour même ; chirurgie à discuter." }
    ],
    cues: ["Deux papilles gonflées, vaisseaux voilés au bord", "Céphalée, obscurcissements visuels, acouphène pulsatile"]
  },
  "n-noia": {
    essentials: [
      "Perte de vision **brutale, indolore**, papille gonflée : **NOIA**.",
      "Dès **50 ans** : **VS, CRP, plaquettes** le jour même.",
      "ACG suspectée : **corticostéroïdes sans attendre la biopsie** ; l’autre œil est menacé.",
      "Papille **pâle, blanc crayeux** : ACG ; œdème d’un secteur : forme non artéritique.",
      "Forme non artéritique : **aucun traitement prouvé** ; dépister l’apnée du sommeil."
    ],
    cloze: [
      "Douleur de la mâchoire en mâchant après 50 ans : [[claudication de la mâchoire|claudication]], signe d’ACG.",
      "Papille petite et pleine, sans [[excavation]] : terrain de la NOIA non artéritique.",
      "Déficit typique de la NOIA : déficit [[altitudinal|altitudinal inférieur]] du champ visuel.",
      "ACG : biopsie de l’artère [[temporale]] dans les 2 semaines suivant le début des corticostéroïdes.",
      "ACG avec perte visuelle : [[méthylprednisolone|méthylprednisolone IV]] en premier, puis prednisone."
    ],
    triage: [
      { s: "Femme de 79 ans : vision floue de l’œil gauche depuis ce matin, céphalée temporale, douleur en mâchant.", u: "urgent", why: "ACG probable : VS, CRP, plaquettes et corticostéroïdes le jour même, sans attendre la biopsie." },
      { s: "Homme de 61 ans, apnée du sommeil : moitié inférieure du champ perdue au réveil, VS et CRP normales.", u: "urgent", why: "NOIA non artéritique probable : ophtalmologiste le jour même pour confirmer et éliminer l’ACG." },
      { s: "NOIA non artéritique il y a 4 mois, vision stable ; question sur l’autre œil.", u: "routine", why: "Suivi régulier ; traiter apnée, diabète et TA ; revenir le jour même si l’autre œil baisse." }
    ],
    cues: ["Papille pâle et gonflée, blanc crayeux", "Déficit altitudinal inférieur, DPAR, au réveil"]
  },
  "n-paralysies": {
    essentials: [
      "Diplopie qui **cesse en cachant un œil** : muscle ou nerf.",
      "**Pupille dilatée** : anévrisme, **angio-TDM immédiatement**.",
      "**Tout III récent** : angio-TDM ou angio-IRM **le jour même**, même pupille épargnée.",
      "**IV** : œil plus haut, **tête penchée du côté sain**.",
      "**VI** : abduction perdue ; **fond d’œil** pour chercher une HTIC."
    ],
    cloze: [
      "III comprimé : la [[pupille]] se dilate tôt, car ses fibres sont en surface du nerf.",
      "Anévrisme typique d’un III douloureux : artère [[communicante postérieure]].",
      "Paralysie du IV droit : la tête penche vers la [[gauche]].",
      "Le VI commande le muscle droit [[latéral|externe]].",
      "Paralysie microvasculaire : récupération attendue en [[3]] mois."
    ],
    triage: [
      { s: "Femme de 49 ans : céphalée violente, ptosis droit, œil droit en bas et en dehors, pupille droite dilatée.", u: "urgent", why: "III avec pupille atteinte : anévrisme possible, angio-TDM immédiatement." },
      { s: "Diabétique de 68 ans : diplopie horizontale depuis 2 jours, abduction gauche limitée, fond d’œil normal.", u: "rapide", why: "VI isolé probablement microvasculaire : ophtalmologie dans les 24 h, VS et CRP, IRM selon le tableau." },
      { s: "Diabétique de 70 ans : ptosis gauche, œil gauche en bas et en dehors, pupilles égales, aucune douleur.", u: "urgent", why: "Tout III récent, même à pupille épargnée : angio-TDM ou angio-IRM le jour même." }
    ],
    cues: ["Ptosis, œil en bas et en dehors, pupille dilatée", "Hypertropie, tête penchée du côté opposé"]
  },
  "n-nevrite": {
    essentials: [
      "Baisse de vision d’un œil, **douleur aux mouvements**, **DPAR**.",
      "**Papille normale** dans 2 cas sur 3 : névrite rétrobulbaire.",
      "**IRM** : lésions de la substance blanche, risque de **SEP**.",
      "**Jamais de prednisone orale seule** à 1 mg/kg (ONTT).",
      "Deux yeux, perte sévère, sans douleur : **NMO ou anti-MOG**."
    ],
    cloze: [
      "Signe pupillaire de la névrite : [[DPAR|déficit pupillaire afférent relatif]] du côté atteint.",
      "Un objet rouge paraît plus pâle de l’œil atteint : [[désaturation du rouge|dyschromatopsie]].",
      "Vision qui baisse à la chaleur ou à l’effort : phénomène d’[[Uhthoff]].",
      "ONTT : la [[méthylprednisolone|méthylprednisolone IV]] accélère la récupération sans changer la vision finale.",
      "Névrite atypique : doser les anticorps anti-[[MOG]] et anti-aquaporine 4."
    ],
    triage: [
      { s: "Femme de 29 ans : vision floue de l’œil gauche depuis 2 jours, douleur aux mouvements, DPAR gauche.", u: "rapide", why: "Névrite typique : ophtalmologie dans les 24 h et IRM rapide." },
      { s: "Homme de 35 ans : perte de vision des deux yeux en une semaine, presque sans douleur.", u: "urgent", why: "Forme atypique (NMO, anti-MOG) : bilan immédiatement, corticostéroïdes IV précoces." },
      { s: "Névrite il y a 6 mois, vision revenue à 6/6 ; couleurs un peu ternes.", u: "routine", why: "Séquelle habituelle : suivi régulier, neurologie pour la SEP." }
    ],
    cues: ["Douleur aux mouvements, DPAR, rouge délavé", "Papille normale, scotome central"]
  },
  "n-horner": {
    essentials: [
      "Écart plus grand **au noir** : la **petite** pupille est malade.",
      "Écart plus grand **à la lumière** : la **grande** (III, Adie, gouttes).",
      "Horner : **myosis et ptosis léger**.",
      "**Horner douloureux** : dissection carotidienne, **angio-TDM immédiatement**.",
      "Apraclonidine : l’écart s’inverse ; elle **ne retarde jamais** l’imagerie."
    ],
    cloze: [
      "Le ptosis du Horner vient de la paralysie du muscle de [[Müller]].",
      "Horner aigu avec douleur du cou : [[dissection carotidienne|dissection de la carotide|dissection]] jusqu’à preuve du contraire.",
      "Tumeur de l’apex du poumon qui donne un Horner : tumeur de [[Pancoast]].",
      "Horner chez l’enfant sans cause évidente : chercher un [[neuroblastome]].",
      "Grande pupille que la pilocarpine 1 % ne contracte pas : mydriase [[pharmacologique|médicamenteuse]]."
    ],
    triage: [
      { s: "Homme de 41 ans : douleur du cou à droite depuis hier, petite pupille droite, paupière droite un peu tombante.", u: "urgent", why: "Horner douloureux : dissection carotidienne possible, angio-TDM immédiatement." },
      { s: "Femme de 30 ans : pupilles inégales de 0,5 mm, même écart à la lumière et au noir, sans ptosis.", u: "routine", why: "Anisocorie physiologique : aucun examen urgent." },
      { s: "Fumeur de 66 ans : petite pupille gauche et ptosis léger découverts sur une photo, sans douleur, depuis quelques mois.", u: "rapide", why: "Horner indolore : imagerie de toute la voie cette semaine, dont l’apex du poumon." }
    ],
    cues: ["Petite pupille, ptosis léger, écart plus grand au noir", "Douleur du cou ou céphalée du même côté"]
  },
  "n-champ-visuel": {
    essentials: [
      "**Un œil** : lésion avant le chiasma (nerf optique).",
      "**Deux tempes** : chiasma, adénome hypophysaire.",
      "**Même moitié des deux yeux** : derrière le chiasma, côté opposé.",
      "Quadrant **supérieur** : temporal ; **inférieur** : pariétal.",
      "Homonyme **brutal** : AVC, **urgence immédiatement**."
    ],
    cloze: [
      "Adénome hypophysaire : hémianopsie [[bitemporale]].",
      "Quadranopsie homonyme supérieure : lésion de la boucle de [[Meyer]], dans le lobe temporal.",
      "Hémianopsie homonyme avec macula épargnée : lésion du cortex [[occipital]].",
      "Un déficit neurologique s’arrête sur le méridien [[vertical]] ; le glaucome, sur l’horizontal.",
      "Céphalée brutale et baisse de vision chez un patient avec un adénome : [[apoplexie hypophysaire|apoplexie]]."
    ],
    triage: [
      { s: "Femme de 68 ans : depuis 2 h, ne voit plus la moitié gauche de l’espace avec les deux yeux.", u: "urgent", why: "Hémianopsie homonyme brutale : AVC, urgence immédiatement." },
      { s: "Homme de 52 ans : accrochages répétés en voiture ; champ au doigt : les deux tempes manquent.", u: "rapide", why: "Hémianopsie bitemporale : IRM de la selle turcique cette semaine, bilan hormonal." },
      { s: "Patient suivi pour une hémianopsie occipitale stable depuis 2 ans.", u: "routine", why: "Suivi régulier ; conduite selon la norme de la SAAQ, réadaptation visuelle." }
    ],
    cues: ["Les deux tempes perdues", "Même moitié des deux yeux, macula épargnée"]
  },
  "n-amaurose": {
    essentials: [
      "Un œil qui s’éteint quelques minutes : **AIT de la rétine**.",
      "Moins de **48 h** : urgence d’un centre d’AVC **immédiatement**.",
      "Bilan : **angio-TDM tête et cou**, ECG, bilan sanguin.",
      "Dès **50 ans** : VS, CRP ; l’**artérite** donne aussi des pertes transitoires."
    ],
    cloze: [
      "Une amaurose fugace est un [[AIT|accident ischémique transitoire]] de la rétine.",
      "Embole jaune et brillant à une bifurcation artérielle : plaque de [[Hollenhorst]].",
      "Une sténose carotidienne symptomatique de 50 à [[99]] % se réfère en chirurgie vasculaire.",
      "Moins de [[48]] h après l’épisode : urgence d’un centre d’AVC.",
      "Des pertes de quelques secondes en se levant évoquent un œdème [[papillaire]]."
    ],
    triage: [
      { s: "Homme de 68 ans : hier soir, rideau noir sur l’œil droit 5 minutes, vision normale depuis.", u: "urgent", why: "AIT de la rétine de moins de 48 h : urgence d’un centre d’AVC immédiatement." },
      { s: "Femme de 74 ans : voile sur un œil quelques minutes ce matin, céphalée temporale, douleur en mâchant.", u: "urgent", why: "ACG possible : VS, CRP, plaquettes et corticostéroïdes le jour même, en plus du bilan d’AVC." },
      { s: "Femme de 25 ans : zigzags scintillants des deux côtés pendant 20 minutes, puis céphalée, comme d’habitude.", u: "routine", why: "Aura migraineuse typique, connue : suivi régulier par le médecin de famille." }
    ],
    cues: ["Rideau noir sur un œil, quelques minutes", "Embole jaune brillant à une bifurcation"]
  }
});
