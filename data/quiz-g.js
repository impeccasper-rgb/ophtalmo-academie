var G = (typeof window !== 'undefined') ? window : globalThis;
G.OPH = G.OPH || {};

// QCM du module G (pédiatrie et strabisme) : 2–3 par fiche. Même schéma que quiz-d (docs/SCHEMA.md §2).
G.OPH.quiz = (G.OPH.quiz || []).concat([
  {
    id: "G-001", module: "G", topic: "p-leucocorie", type: "cat", level: 1, trap: true,
    stem: "Fillette de 15 mois : ses parents montrent une photo au flash où sa pupille droite est blanche. À ton examen, les reflets rouges te semblent égaux et elle suit bien les objets. Quelle conduite ?",
    figure: null,
    options: [
      "Rassurer : un reflet de flash est souvent trompeur",
      "Ophtalmologiste, examen dilaté dans les 72 h",
      "Revoir le reflet à la prochaine vaccination",
      "Demander une TDM des orbites avant de référer"
    ],
    answer: 1,
    explain: "Un reflet blanc sur une photo se prend au sérieux, même si ton examen est normal : la tumeur ne blanchit la pupille que sous certains angles. Appel direct en ophtalmologie, examen dilaté dans les 72 h.",
    deep: "**Ce que c’est :** une leucocorie rapportée, donc un rétinoblastome jusqu’à preuve du contraire. **Pourquoi pas rassurer :** ton reflet au bureau peut être normal si la tumeur est en périphérie ou si l’angle ne la montre pas ; seul le fond d’œil dilaté tranche. **Pourquoi pas la TDM :** rayons X à éviter chez un porteur possible de RB1 ; l’IRM se fait en centre spécialisé, après l’examen. **Quoi faire :** appel direct à l’ophtalmologie, examen dans les 72 h (lignes directrices canadiennes).",
    why: [
      "Piège : un examen normal au bureau n’élimine pas une tumeur que la photo a révélée.",
      "Exact : la photo suffit ; fond d’œil dilaté par l’ophtalmologiste dans les 72 h.",
      "Attendre des semaines laisse une tumeur grossir et sortir de l’œil.",
      "La TDM irradie un enfant peut-être porteur de RB1 et retarde l’examen qui tranche."
    ]
  },
  {
    id: "G-002", module: "G", topic: "p-leucocorie", type: "diagnostic", level: 2, trap: false,
    stem: "Garçon de 3 ans : son œil gauche tourne en dedans depuis 2 mois. Au test de Bruckner, le reflet de l’œil gauche est blanc-jaune, celui de droite rouge. Quel diagnostic faut-il éliminer d’abord ?",
    figure: null,
    options: [
      "Ésotropie accommodative",
      "Pseudo-strabisme par épicanthus",
      "Paralysie du VI gauche",
      "Rétinoblastome de l’œil gauche"
    ],
    answer: 3,
    explain: "Un strabisme avec un reflet anormal évoque une cause organique : une tumeur de la macula empêche de fixer, l’œil dévie. Rétinoblastome à éliminer, ophtalmologiste dans les 72 h.",
    deep: "**Le raisonnement :** un strabisme n’est « fonctionnel » qu’une fois le reflet rouge vérifié. Ici le reflet de l’œil dévié est anormal : l’œil dévie parce qu’il voit mal. **Ce que c’est :** rétinoblastome jusqu’à preuve du contraire (le strabisme est son deuxième mode de découverte), puis cataracte, maladie de Coats, toxocarose. **Quoi faire :** ophtalmologiste dans les 72 h.",
    why: [
      "Une ésotropie accommodative n’explique pas un reflet blanc-jaune.",
      "Le pseudo-strabisme a des reflets normaux et symétriques.",
      "Une paralysie du VI ne change pas la couleur du reflet.",
      "Exact : strabisme et reflet anormal = rétinoblastome à éliminer en premier."
    ]
  },
  {
    id: "G-003", module: "G", topic: "p-leucocorie", type: "physiopathologie", level: 1, trap: false,
    stem: "Nouveau-né de 3 semaines : reflet rouge absent à gauche, normal à droite. Quelle cause est la plus probable à cet âge, et quel est l’enjeu ?",
    figure: null,
    options: [
      "Cataracte congénitale : opérer dans les premières semaines",
      "Conjonctivite chimique : elle guérit seule en 48 h",
      "Rétinopathie du prématuré : laser dans la semaine",
      "Glaucome congénital : gouttes hypotensives et suivi annuel"
    ],
    answer: 0,
    explain: "Un cristallin opaque bloque le reflet. Une cataracte dense prive la rétine d’image nette pendant la période critique : amblyopie profonde si elle n’est pas opérée dans les premières semaines.",
    deep: "**Ce que c’est :** une cataracte congénitale, cause la plus fréquente d’un reflet absent à la naissance (un rétinoblastome reste à éliminer). **Pourquoi c’est pressant :** le cerveau ne reçoit aucune image nette de cet œil ; l’amblyopie de privation est la plus profonde et la plus rapide. **Quoi faire :** ophtalmologiste sans délai ; chirurgie d’une cataracte dense dans les premières semaines de vie, puis correction optique et occlusion.",
    why: [
      "Exact : cataracte dense, amblyopie de privation ; chirurgie dans les premières semaines.",
      "Une conjonctivite rougit l’œil mais n’éteint pas le reflet rouge.",
      "Un enfant né à terme n’a pas de rétinopathie du prématuré ; elle ne se voit pas ainsi.",
      "Le glaucome congénital donne une grosse cornée trouble et du larmoiement, pas un reflet absent isolé ; il s’opère."
    ]
  },
  {
    id: "G-004", module: "G", topic: "p-strabisme", type: "diagnostic", level: 1, trap: true,
    stem: "Bébé de 8 mois à la racine du nez large : ses parents trouvent que ses yeux « rentrent ». Au Hirschberg, les reflets sont centrés et symétriques ; au test de l’écran, aucun œil ne bouge. Quelle conclusion ?",
    figure: null,
    options: [
      "Ésotropie du nourrisson : chirurgie avant 2 ans",
      "Pseudo-strabisme : rassurer et revérifier",
      "Paralysie du VI : imagerie le jour même",
      "Amblyopie : cache sur l’œil droit dès ce soir"
    ],
    answer: 1,
    explain: "Reflets centrés et aucun mouvement à l’écran : les yeux sont alignés. Les replis de peau du coin interne (épicanthus) cachent la sclère nasale et donnent l’illusion d’un strabisme.",
    deep: "**Ce que c’est :** un pseudo-strabisme, très fréquent chez le nourrisson au nez large. **Comment trancher :** le Hirschberg (reflets centrés, symétriques) et le test de l’écran (aucun mouvement de refixation) sont normaux. **Quoi faire :** rassurer, revérifier aux visites suivantes ; référer au moindre doute, car un vrai strabisme peut coexister.",
    why: [
      "Une ésotropie du nourrisson décale le reflet et fait bouger l’œil à l’écran.",
      "Exact : examen normal, illusion créée par l’épicanthus.",
      "Une paralysie du VI limite l’abduction et décale le reflet.",
      "Rien ici n’indique une baisse de vision d’un œil."
    ]
  },
  {
    id: "G-005", module: "G", topic: "p-strabisme", type: "physiopathologie", level: 1, trap: false,
    stem: "Enfant de 3 ans qui fixe une petite image. Tu caches son œil gauche : son œil droit bouge vers l’extérieur pour fixer. Que conclus-tu ?",
    figure: null,
    options: [
      "Exotropie droite",
      "Yeux alignés, examen normal",
      "Ésotropie droite",
      "Hypertropie gauche"
    ],
    answer: 2,
    explain: "Un œil qui bouge pour prendre la fixation quand on cache l’autre est un œil dévié (tropie). S’il bouge vers l’extérieur, c’est qu’il était tourné en dedans : ésotropie droite.",
    deep: "**La règle du test de l’écran :** on cache l’œil qui fixe et on regarde l’autre. Pas de mouvement = pas de tropie. Mouvement vers l’extérieur = l’œil était en dedans (ésotropie) ; vers l’intérieur = il était en dehors (exotropie) ; vers le bas = il était en haut (hypertropie). **Ensuite :** référer en ophtalmologie, chercher une amblyopie de l’œil droit.",
    why: [
      "Un œil en exotropie bougerait vers l’intérieur pour fixer.",
      "Un mouvement de refixation prouve une déviation.",
      "Exact : l’œil droit était tourné en dedans.",
      "Le mouvement est horizontal et concerne l’œil droit, pas une déviation verticale du gauche."
    ]
  },
  {
    id: "G-006", module: "G", topic: "p-strabisme", type: "cat", level: 2, trap: true,
    stem: "Garçon de 4 ans : son œil gauche tourne en dedans depuis 5 jours. Il a des céphalées le matin et a vomi deux fois. L’œil gauche va mal vers l’extérieur. Quelle conduite ?",
    figure: null,
    options: [
      "Lunettes après une réfraction sous cycloplégie",
      "Cache sur l’œil droit 2 h par jour, puis revoir",
      "Urgence, immédiatement : fond d’œil et imagerie",
      "Référer en ophtalmologie dans le mois"
    ],
    answer: 2,
    explain: "Ésotropie aiguë avec abduction limitée, céphalées matinales et vomissements : paralysie du VI par hypertension intracrânienne jusqu’à preuve du contraire. Urgence, immédiatement.",
    deep: "**Le piège :** traiter comme un strabisme banal de l’enfant. **Ce que c’est :** le VI, au long trajet intracrânien, est le nerf le plus souvent atteint par une hypertension intracrânienne (tumeur de la fosse postérieure, hydrocéphalie). **Quoi faire :** urgence, immédiatement : examen neurologique, fond d’œil (œdème papillaire) et imagerie cérébrale.",
    why: [
      "Les lunettes traitent une ésotropie accommodative, pas une paralysie aiguë.",
      "Piège : l’occlusion retarde le diagnostic d’une cause intracrânienne.",
      "Exact : strabisme aigu paralytique avec signes d’hypertension intracrânienne.",
      "Un mois de délai est dangereux devant ces signes neurologiques."
    ]
  },
  {
    id: "G-007", module: "G", topic: "p-amblyopie", type: "cat", level: 1, trap: true,
    stem: "Fillette de 4 ans : 6/6 à droite, 6/18 à gauche. Yeux droits, reflets rouges égaux, fond d’œil normal. La réfraction sous cycloplégie montre +4,00 à gauche, +0,50 à droite. Quelle est la première étape du traitement ?",
    figure: null,
    options: [
      "Cache sur l’œil droit 6 h par jour",
      "Lunettes portées à temps plein",
      "Atropine 1 % dans l’œil gauche",
      "Chirurgie des muscles de l’œil gauche"
    ],
    answer: 1,
    explain: "Amblyopie par anisométropie : on commence par des lunettes à temps plein. Environ 3 enfants sur 4 gagnent au moins 2 lignes avec elles seules ; le cache vient ensuite si la vision plafonne.",
    deep: "**Ce que c’est :** une amblyopie de l’œil gauche, qui envoie depuis toujours une image floue (hypermétropie de +4,00, contre +0,50 à droite). **Pourquoi pas le cache d’emblée :** sans correction optique, l’œil amblyope reste flou même forcé à travailler. **Quoi faire :** lunettes à temps plein, réévaluation après quelques mois, puis cache 2 h par jour ou atropine 1 % dans le bon œil si l’acuité plafonne (PEDIG).",
    why: [
      "Piège : le cache vient après les lunettes, pas avant ; et 2 h suffisent si l’amblyopie est modérée.",
      "Exact : correction optique d’abord, souvent suffisante.",
      "L’atropine se met dans le bon œil, pas dans l’œil amblyope.",
      "Les yeux sont droits : aucune indication de chirurgie."
    ]
  },
  {
    id: "G-008", module: "G", topic: "p-amblyopie", type: "cat", level: 2, trap: false,
    stem: "Garçon de 8 ans : amblyopie gauche jamais traitée, 6/24 malgré 4 mois de lunettes bien portées. Ses parents demandent s’il est trop tard. Que réponds-tu ?",
    figure: null,
    options: [
      "Oui : après 7 ans, la vision ne change plus",
      "Non : la chirurgie corrige l’amblyopie à tout âge de la vie",
      "Non : ajouter un cache ou de l’atropine sur le bon œil",
      "Oui : il suffit de protéger l’œil droit"
    ],
    answer: 2,
    explain: "Entre 7 et 12 ans, ajouter cache ou atropine aux lunettes améliore encore environ la moitié des enfants (contre 1 sur 4 avec les lunettes seules). Le gain est moindre qu’avant 7 ans, mais réel.",
    deep: "**Ce que montrent les études :** dans l’essai PEDIG de 2005 (7 à 17 ans), 53 % des 7 à 12 ans ont gagné au moins 2 lignes avec cache, atropine et activités de près, contre 25 % avec les lunettes seules ; chez les adolescents, le bénéfice concernait surtout ceux jamais traités. **Quoi faire :** cache sur l’œil droit quelques heures par jour ou atropine 1 %, suivi rapproché.",
    why: [
      "Faux : le gain diminue après 7 ans mais reste possible, surtout si l’amblyopie n’a jamais été traitée.",
      "La chirurgie aligne les yeux ; elle ne traite pas l’amblyopie.",
      "Exact : un traitement en plus des lunettes améliore encore la moitié des enfants de 7 à 12 ans.",
      "Protéger le bon œil est utile, mais ce n’est pas un traitement."
    ]
  },
  {
    id: "G-009", module: "G", topic: "p-rop", type: "cat", level: 1, trap: true,
    stem: "Né à 28 semaines, 1 300 g, évolution stable en néonatalogie. Faut-il dépister une rétinopathie du prématuré, et quand ?",
    figure: null,
    options: [
      "Non : son poids dépasse 1 200 g",
      "Oui : premier examen à 32 semaines d’âge postmenstruel",
      "Oui : examen dès la première semaine de vie, à l’unité néonatale",
      "Seulement s’il a reçu de l’oxygène"
    ],
    answer: 1,
    explain: "Moins de 30 semaines suffit, quel que soit le poids. Premier examen à 31 semaines d’âge postmenstruel ou à 4 semaines de vie, selon ce qui survient le plus tard : ici 32 semaines.",
    deep: "**Critères de la SCP (2026) :** poids de naissance de moins de 1 200 g, ou âge gestationnel de moins de 30 semaines, quel que soit l’autre critère ; certains enfants de 30 à 31 semaines à risque (prise de poids faible, évolution instable, ventriculomégalie). **Quand :** à 31 semaines d’âge postmenstruel ou à 4 semaines de vie, selon ce qui survient le plus tard ; né à 28 semaines, il aura 4 semaines de vie à 32 semaines.",
    why: [
      "Piège : un seul critère suffit ; moins de 30 semaines le qualifie.",
      "Exact : 4 semaines de vie tombent à 32 semaines d’âge postmenstruel.",
      "Trop tôt : la ROP n’apparaît pas avant quelques semaines.",
      "L’oxygène est un facteur de risque, pas un critère obligatoire."
    ]
  },
  {
    id: "G-010", module: "G", topic: "p-rop", type: "cat", level: 2, trap: false,
    stem: "Au fond d’œil d’un ancien prématuré de 26 semaines, l’ophtalmologiste note une ROP en zone II, stade 3, avec maladie « plus ». Quelle conduite ?",
    figure: null,
    options: [
      "Réexaminer dans 2 semaines, puis décider du traitement",
      "Vitrectomie dans la journée",
      "Laser ou anti-VEGF dans les 48 à 72 h",
      "Gouttes de corticostéroïde et revoir"
    ],
    answer: 2,
    explain: "Stade 3 en zone II avec maladie « plus » : ROP de type 1. Traitement par laser de la rétine sans vaisseaux, ou anti-VEGF, dans les 48 à 72 h.",
    deep: "**Le type 1 (ETROP) :** toute ROP en zone I avec maladie « plus » ; stade 3 en zone I sans « plus » ; stade 2 ou 3 en zone II avec « plus ». **Quoi faire :** laser presque confluent ou anti-VEGF dans les 48 à 72 h (SCP 2026). **Pourquoi pas attendre :** la maladie « plus » signe une activité qui mène au décollement.",
    why: [
      "Deux semaines laissent progresser vers le décollement.",
      "La vitrectomie traite un décollement (stades 4 et 5), pas un stade 3.",
      "Exact : ROP de type 1, traitement dans les 48 à 72 h.",
      "Les corticostéroïdes n’ont aucun rôle dans la ROP."
    ]
  },
  {
    id: "G-011", module: "G", topic: "p-conjonctivite-nn", type: "cat", level: 1, trap: true,
    stem: "Bébé de 4 jours : pus jaune abondant aux deux yeux, qui revient aussitôt essuyé ; paupières tendues. La mère n’a pas eu de dépistage prénatal. Quelle conduite ?",
    figure: null,
    options: [
      "Gouttes de tobramycine et revoir dans 48 h",
      "Prélèvements et ceftriaxone le jour même, à l’hôpital",
      "Massage du sac lacrymal et compresses tièdes",
      "Érythromycine orale pendant 14 jours, à domicile, sans prélèvement"
    ],
    answer: 1,
    explain: "Pus abondant entre J2 et J5 : gonocoque jusqu’à preuve du contraire. Gram, culture et TAAN, puis ceftriaxone le jour même, hospitalisation et examen de la cornée.",
    deep: "**Ce que c’est :** une conjonctivite gonococcique probable (début, abondance du pus, absence de dépistage maternel). **Pourquoi c’est urgent :** le gonocoque traverse un épithélium cornéen intact et peut perforer la cornée en 24 à 48 h ; il peut aussi se disséminer. **Quoi faire :** prélèvements, ceftriaxone 25 à 50 mg/kg IV ou IM en dose unique (céfotaxime si hyperbilirubinémie ou calcium IV), irrigations, recherche de chlamydia, traitement des parents.",
    why: [
      "Piège : les gouttes seules ne traitent pas un gonocoque et 48 h suffisent à perforer la cornée.",
      "Exact : urgence, traitement général le jour même.",
      "Le massage concerne l’obstruction du canal lacrymonasal, avec un œil blanc.",
      "L’érythromycine orale traite la chlamydia, pas un gonocoque."
    ]
  },
  {
    id: "G-012", module: "G", topic: "p-conjonctivite-nn", type: "cat", level: 2, trap: false,
    stem: "Bébé de 11 jours : écoulement mucopurulent de l’œil droit, paupières un peu gonflées, aucune fièvre. La TAAN conjonctivale est positive pour Chlamydia trachomatis. Quel traitement ?",
    figure: null,
    options: [
      "Onguent d’érythromycine pendant 14 jours",
      "Ceftriaxone IM en dose unique",
      "Azithromycine orale pendant 3 jours",
      "Aucun : la guérison spontanée est habituelle"
    ],
    answer: 2,
    explain: "La chlamydia colonise aussi le nez et la gorge, avec un risque de pneumonie : traitement oral (azithromycine 20 mg/kg/j pendant 3 jours, ou érythromycine 50 mg/kg/j pendant 14 jours), et traitement des parents.",
    deep: "**Pourquoi par la bouche :** un traitement local laisse le réservoir nasopharyngé, source de pneumonie vers 4 à 12 semaines. **Lequel :** azithromycine 20 mg/kg une fois par jour pendant 3 jours, ou érythromycine 50 mg/kg/j en 4 doses pendant 14 jours (SCP) ; avant 6 semaines, surveiller une sténose du pylore. **Autour :** dépister et traiter la mère et son partenaire.",
    why: [
      "Un onguent ne traite pas le portage nasopharyngé ni la pneumonie.",
      "La ceftriaxone vise le gonocoque, pas la chlamydia.",
      "Exact : macrolide oral, et traitement des parents.",
      "Non traitée, la chlamydia persiste et peut donner une pneumonie."
    ]
  },
  {
    id: "G-013", module: "G", topic: "p-larmoiement-bebe", type: "diagnostic", level: 1, trap: true,
    stem: "Bébé de 2 mois : ses yeux larmoient depuis quelques semaines. Il ferme les yeux à la lumière et ses cornées paraissent grandes et un peu troubles. Quel diagnostic crains-tu ?",
    figure: null,
    options: [
      "Obstruction congénitale du canal lacrymonasal",
      "Glaucome congénital",
      "Conjonctivite à chlamydia du nouveau-né",
      "Kératite bactérienne sur abrasion"
    ],
    answer: 1,
    explain: "Larmoiement, photophobie et cornées grandes et troubles : glaucome congénital. La pression étire l’œil du bébé et œdématie la cornée. Dans les 24 h, par appel direct à l’ophtalmologiste de garde : le traitement est chirurgical.",
    deep: "**Le piège :** conclure à un canal bouché parce que l’enfant larmoie. **Ce qui distingue :** l’obstruction lacrymale laisse l’œil blanc, la cornée claire et de taille normale, sans photophobie. Ici, la triade larmoiement, photophobie et blépharospasme, avec des cornées grandes et troubles, signe un glaucome congénital. **Quoi faire :** dans les 24 h, par appel direct à l’ophtalmologiste de garde (voir la fiche du glaucome congénital).",
    why: [
      "Piège : un canal bouché ne donne ni photophobie ni cornée trouble ou grosse.",
      "Exact : triade du glaucome congénital avec grosses cornées troubles.",
      "La chlamydia donne un écoulement mucopurulent, pas une grosse cornée.",
      "Une kératite donne un œil rouge et douloureux d’un côté, pas deux grosses cornées."
    ]
  },
  {
    id: "G-014", module: "G", topic: "p-larmoiement-bebe", type: "cat", level: 1, trap: false,
    stem: "Bébé de 4 mois : larmoiement de l’œil droit depuis la naissance, cils collés le matin. Œil blanc, cornée claire, reflux de mucus quand on appuie au coin interne. Quelle conduite ?",
    figure: null,
    options: [
      "Sondage du canal dès cette semaine",
      "Gouttes antibiotiques pendant un mois, puis revoir au besoin",
      "Massage du sac, nettoyage, revoir vers 12 mois",
      "Échographie des voies lacrymales"
    ],
    answer: 2,
    explain: "Obstruction congénitale du canal lacrymonasal non compliquée : la plupart guérissent seules avant 1 an. Massage du sac et nettoyage ; sondage vers 12 mois si le larmoiement persiste.",
    deep: "**Ce que c’est :** une membrane restée fermée au bas du canal (valve de Hasner). **Pourquoi attendre :** environ deux tiers guérissent seuls à 6 mois et la plupart avant 1 an ; le sondage réussit le mieux entre 12 et 15 mois. **Quand s’inquiéter :** photophobie ou grosse cornée (glaucome congénital), tuméfaction rouge du sac (dacryocystite).",
    why: [
      "Trop tôt : la plupart guérissent seules ; on sonde vers 12 mois.",
      "Sans pus, les gouttes antibiotiques ne débouchent rien.",
      "Exact : massage, nettoyage, sondage vers 12 mois si besoin.",
      "Aucun examen d’imagerie n’est utile pour ce tableau typique."
    ]
  }
]);
