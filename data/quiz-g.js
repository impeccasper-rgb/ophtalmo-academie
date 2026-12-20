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
  },
  {
    id: "G-015", module: "G", topic: "p-cataracte-congenitale", type: "cat", level: 1, trap: false,
    stem: "Bébé de 3 semaines : au dépistage, reflet rouge absent à droite, normal à gauche. Grossesse et naissance sans particularité. Quelle conduite ?",
    figure: null,
    options: [
      "Appel direct en ophtalmologie, examen dans les 72 h",
      "Refaire le test du reflet à la visite de vaccination de 2 mois",
      "Échographie cérébrale de dépistage",
      "Gouttes antibiotiques et revoir dans 1 semaine"
    ],
    answer: 0,
    explain: "Reflet absent chez un nourrisson : cataracte dense ou tumeur à éliminer. Appel direct en ophtalmologie dans les 24 h, pour un examen au plus tard dans les 72 h ; une cataracte dense d’un œil s’opère vers 4 à 6 semaines.",
    deep: "**Ce que c’est :** probablement une cataracte congénitale d’un œil ; un rétinoblastome doit aussi être exclu. **Pourquoi vite :** pendant les deux premiers mois, le cortex visuel se câble ; chaque semaine perdue aggrave l’amblyopie de privation. **La suite :** chirurgie, lentille cornéenne, cache.",
    why: [
      "Exact : appel direct, examen dans les 72 h.",
      "Attendre 2 mois laisse passer la meilleure fenêtre chirurgicale.",
      "Le problème est dans l’œil : c’est l’ophtalmologiste qui l’examine.",
      "Il n’y a pas d’infection : le reflet absent vient d’une opacité."
    ]
  },
  {
    id: "G-016", module: "G", topic: "p-cataracte-congenitale", type: "cat", level: 2, trap: false,
    stem: "Bébé de 5 semaines : cataracte dense des deux yeux confirmée par l’ophtalmologiste. Aucune histoire familiale, examen général normal. Quel bilan est indiqué ?",
    figure: null,
    options: [
      "Aucun : une cataracte des deux yeux est toujours héréditaire",
      "Caryotype seulement",
      "Sérologies TORCH, syphilis et sucres réducteurs dans l’urine",
      "IRM cérébrale avant la chirurgie"
    ],
    answer: 2,
    explain: "Cataracte des deux yeux sans histoire familiale : chercher une infection congénitale (TORCH, syphilis) et une galactosémie (sucres réducteurs dans l’urine), avec calcium, phosphore et glucose ; génétique si traits dysmorphiques.",
    deep: "**Pourquoi :** certaines causes se traitent ou changent la prise en charge générale (galactosémie : régime sans galactose). **Un seul œil :** le bilan général est rarement utile. **En parallèle :** la chirurgie n’attend pas, vers 6 à 8 semaines.",
    why: [
      "Beaucoup de cataractes des deux yeux ont une cause infectieuse, métabolique ou syndromique.",
      "Le caryotype ne cherche ni infection ni maladie métabolique.",
      "Exact : bilan infectieux et métabolique.",
      "L’IRM n’est pas un examen de routine d’une cataracte isolée."
    ]
  },
  {
    id: "G-017", module: "G", topic: "p-cataracte-congenitale", type: "physiopathologie", level: 2, trap: true,
    stem: "Les parents d’un bébé de 2 mois opéré d’une cataracte de l’œil droit demandent pourquoi on ne lui a pas posé un implant, comme à leur grand-mère. Quelle réponse est juste ?",
    figure: null,
    options: [
      "L’implant intraoculaire est interdit chez l’enfant au Canada",
      "Avant 6 mois, plus de complications, sans meilleure vision",
      "L’implant empêcherait de traiter l’amblyopie par le cache plus tard",
      "Un œil d’enfant en croissance ne peut jamais recevoir d’implant"
    ],
    answer: 1,
    explain: "Dans l’essai IATS, l’implant posé dans les premiers mois n’a pas donné une meilleure vision qu’une lentille cornéenne, avec plus de complications et de réinterventions. L’implant se pose surtout après 1 an.",
    deep: "**Pourquoi :** l’œil du nourrisson est petit, réagit fort à l’inflammation et grandit vite ; la puissance utile change beaucoup. **Ce qu’on fait :** lentille cornéenne d’aphaque, ou lunettes si les deux yeux sont opérés, puis cache sur le bon œil. **À vie :** surveiller la PIO ; environ 1 enfant sur 5 fait un glaucome.",
    why: [
      "Ce n’est pas interdit : l’implant est souvent posé après 1 an.",
      "Exact : c’est le résultat de l’essai IATS.",
      "Le cache se fait aussi avec un implant.",
      "Les enfants plus âgés reçoivent souvent un implant."
    ]
  },
  {
    id: "G-018", module: "G", topic: "p-amblyopie", type: "cat", level: 2, trap: false,
    stem: "Garçon de 5 ans : amblyopie droite par anisométropie, 6/24 au départ, 6/15 après 16 semaines de lunettes bien portées, puis plus de progrès. Quelle est la prochaine étape ?",
    figure: null,
    options: [
      "Arrêter les lunettes, qui n’aident plus",
      "Chirurgie réfractive au laser",
      "Attendre 6 mois de plus avec les lunettes seules",
      "Cache 2 h par jour sur l’œil gauche, ou atropine"
    ],
    answer: 3,
    explain: "Une fois la vision stabilisée avec les lunettes, on pénalise le bon œil : cache 2 h par jour pour une amblyopie modérée, ou atropine 1 % dans le bon œil, aussi efficace.",
    deep: "**L’ordre :** lunettes d’abord, jusqu’à ce que la vision plafonne, puis cache ou atropine. **Pourquoi 2 h :** pour l’amblyopie modérée, 2 h par jour font autant que 6 h (PEDIG). **Suivi :** toutes les 6 à 12 semaines ; diminuer progressivement, car la récidive est fréquente.",
    why: [
      "Les lunettes restent nécessaires : sans elles, l’image redevient floue.",
      "La chirurgie réfractive n’a pas de place ici.",
      "La vision plafonne : attendre fait perdre la période sensible.",
      "Exact : pénalisation du bon œil, lunettes maintenues."
    ]
  },
  {
    id: "G-019", module: "G", topic: "p-amblyopie", type: "diagnostic", level: 1, trap: true,
    stem: "Fillette de 4 ans : 6/18 à l’œil gauche au dépistage. Yeux droits, réfraction presque égale. Au fond d’œil dilaté, la papille gauche est pâle. Quel est le diagnostic le plus juste ?",
    figure: null,
    options: [
      "Atteinte du nerf optique à explorer, pas une amblyopie",
      "Amblyopie par anisométropie, à traiter par cache et lunettes",
      "Amblyopie par strabisme",
      "Amblyopie de privation"
    ],
    answer: 0,
    explain: "L’amblyopie est un diagnostic d’exclusion : l’œil doit être sain. Une papille pâle signe une atteinte du nerf optique : examen par l’ophtalmologiste et imagerie selon son avis.",
    deep: "**Le piège :** conclure à l’amblyopie devant toute baisse d’un œil chez l’enfant. **Ici :** réfraction égale, yeux droits, papille pâle : rien n’explique une amblyopie. **Délai :** ophtalmologiste rapidement ; IRM selon son avis (compression, gliome du nerf optique).",
    why: [
      "Exact : un œil anormal exclut l’amblyopie.",
      "La réfraction est presque égale : pas d’anisométropie.",
      "Les yeux sont droits : pas de strabisme.",
      "Rien ne bloque l’image : pas de privation."
    ]
  },
  {
    id: "G-020", module: "G", topic: "p-rop", type: "image", level: 1, trap: false,
    stem: "Né à 27 semaines, maintenant à 35 semaines d’âge postmenstruel : l’ophtalmologiste compare deux fonds d’œil de prématuré. Que montre le panneau B ?",
    figure: { type: "photo", id: "IMG3-121" },
    options: [
      "Une rétine normale, vascularisée jusqu’au bord de l’ora serrata",
      "Des hémorragies rétiniennes de la naissance",
      "Une maladie « plus » : vaisseaux dilatés et tortueux",
      "Un décollement total de la rétine (stade 5)"
    ],
    answer: 2,
    explain: "Veines dilatées et artères tortueuses au pôle postérieur : maladie « plus », signe d’une ROP active et sévère. Avec un stade 2 ou 3 en zone II, c’est une ROP de type 1 : traitement dans les 48 à 72 h.",
    deep: "**Ce que c’est :** la maladie « plus » de la classification ICROP3. **Pourquoi elle compte :** elle fait passer une ROP au type 1 (ETROP), qui se traite par laser ou anti-VEGF dans les 48 à 72 h. **Panneau A :** vaisseaux fins et réguliers.",
    why: [
      "Le panneau B montre des vaisseaux anormaux, pas une rétine normale.",
      "Les hémorragies de la naissance sont des taches rouges, pas des vaisseaux tortueux.",
      "Exact : maladie « plus ».",
      "Aucune rétine décollée n’est visible."
    ]
  },
  {
    id: "G-021", module: "G", topic: "p-rop", type: "cat", level: 3, trap: true,
    stem: "Né à 26 semaines, en cours de dépistage de la ROP (zone II, stade 2, sans maladie « plus »), il est transféré demain vers l’hôpital de sa région. Que dois-tu faire avant le transfert ?",
    figure: null,
    options: [
      "Rien : l’hôpital de la région reprendra le dépistage au besoin",
      "Confier le suivi à un ophtalmologiste formé, rendez-vous écrit",
      "Arrêter le dépistage : il n’y a pas de maladie « plus »",
      "Traiter au laser avant le départ, par précaution"
    ],
    answer: 1,
    explain: "Le transfert est le moment où les examens se perdent. La responsabilité du dépistage est remise formellement à un ophtalmologiste formé à la ROP, avec la date du prochain examen écrite.",
    deep: "**Le piège :** croire que le dépistage suivra tout seul. **Pourquoi :** une ROP de type 1 doit être traitée dans les 48 à 72 h ; un examen manqué peut coûter la vision. **Ici :** zone II, stade 2, sans « plus » : pas de traitement, mais un suivi rapproché (SCP 2026).",
    why: [
      "Laisser le dépistage au hasard est la grande cause de cécité évitable par ROP.",
      "Exact : un responsable nommé et un rendez-vous écrit.",
      "Le dépistage continue jusqu’à la vascularisation complète ou 50 semaines d’âge postmenstruel.",
      "Une ROP de stade 2 en zone II sans « plus » ne se traite pas : on la suit."
    ]
  },
  {
    id: "G-022", module: "G", topic: "p-conjonctivite-nn", type: "physiopathologie", level: 2, trap: false,
    stem: "Bébé de 3 semaines traité par érythromycine orale pour une conjonctivite à chlamydia : vomissements en jet après chaque boire depuis 2 jours. Que crains-tu ?",
    figure: null,
    options: [
      "Une sténose hypertrophique du pylore",
      "Une allergie à l’érythromycine",
      "Une méningite à chlamydia",
      "Un reflux gastro-œsophagien banal du nourrisson"
    ],
    answer: 0,
    explain: "Un macrolide, surtout l’érythromycine, donné avant 6 semaines de vie augmente le risque de sténose du pylore : vomissements en jet. Évaluation pédiatrique et échographie le jour même.",
    deep: "**Ce que c’est :** une sténose hypertrophique du pylore, complication connue des macrolides chez le jeune nourrisson. **Pourquoi c’est important :** déshydratation et alcalose possibles. **À retenir :** le risque existe avec les macrolides avant 6 semaines ; prévenir les parents dès la prescription.",
    why: [
      "Exact : complication des macrolides avant 6 semaines.",
      "Une allergie donne plutôt une éruption, pas des vomissements en jet.",
      "La chlamydia donne une pneumonie, pas une méningite.",
      "Des vomissements en jet qui s’aggravent ne sont pas un reflux banal."
    ]
  },
  {
    id: "G-023", module: "G", topic: "p-conjonctivite-nn", type: "diagnostic", level: 1, trap: false,
    stem: "Bébé de 1 jour : léger écoulement clair et yeux un peu rouges, 12 h après l’onguent d’érythromycine. Il boit bien, aucune fièvre. Quel diagnostic est le plus probable ?",
    figure: null,
    options: [
      "Conjonctivite à gonocoque",
      "Conjonctivite à chlamydia",
      "Kératite herpétique néonatale",
      "Conjonctivite chimique"
    ],
    answer: 3,
    explain: "Dans les 24 premières heures après la pommade, une irritation légère est une conjonctivite chimique : elle guérit en 24 à 48 h. Le gonocoque apparaît plutôt entre J2 et J5, avec un pus abondant.",
    deep: "**La règle des jours :** J1, chimique ; J2–J5, gonocoque ; J5–J14, chlamydia ; herpès vers J6–J14, avec vésicules. **Ce qui rassure :** écoulement léger et clair, enfant bien. **Revoir si :** le pus devient abondant ou la cornée se trouble.",
    why: [
      "Le gonocoque donne un pus abondant, plutôt entre J2 et J5.",
      "La chlamydia apparaît plutôt entre J5 et J14.",
      "L’herpès donne des vésicules et apparaît plus tard.",
      "Exact : irritation par la pommade, guérit en 24 à 48 h."
    ]
  },
  {
    id: "G-024", module: "G", topic: "p-larmoiement-bebe", type: "cat", level: 2, trap: false,
    stem: "Bébé de 5 semaines : tuméfaction rouge, chaude et dure sous le coin interne de l’œil gauche, fièvre à 38,6 °C, il boit moins. Quelle conduite ?",
    figure: null,
    options: [
      "Massage du sac et compresses tièdes à la maison",
      "Hospitalisation, antibiotiques IV, ophtalmologiste immédiatement",
      "Gouttes antibiotiques et revoir dans 1 semaine",
      "Sondage du canal lacrymonasal en clinique externe, la semaine prochaine"
    ],
    answer: 1,
    explain: "Dacryocystite aiguë du nourrisson : l’infection du sac lacrymal peut gagner l’orbite ou se généraliser. Hospitalisation, antibiotiques IV et ophtalmologiste immédiatement ; le sondage vient après la phase aiguë.",
    deep: "**Ce que c’est :** une infection du sac lacrymal sur une obstruction du canal. **Pourquoi IV :** chez le nourrisson, l’infection peut gagner l’orbite ou se généraliser. **Le piège :** le massage et les gouttes, utiles ou suffisants pour l’obstruction simple, ne traitent pas un sac infecté.",
    why: [
      "Le massage soigne l’obstruction simple, pas une infection du sac avec fièvre.",
      "Exact : dacryocystite du nourrisson, traitement IV.",
      "Les gouttes seules ne traitent pas une infection du sac.",
      "Le sondage se fait après la phase aiguë, pas à sa place."
    ]
  },
  {
    id: "G-025", module: "G", topic: "p-strabisme", type: "image", level: 2, trap: false,
    stem: "Hirschberg chez un enfant de 2 ans, lumière tenue à 33 cm : tu vois les reflets ci-dessous. Que conclus-tu ?",
    figure: { type: "pedia", view: "hirsch-et" },
    options: [
      "Exotropie de l’œil droit",
      "Reflets normaux : pseudo-strabisme",
      "Ésotropie de l’œil droit",
      "Hypertropie de l’œil droit"
    ],
    answer: 2,
    explain: "Le reflet de l’œil droit tombe en dehors du centre de la pupille : l’œil est tourné en dedans, ésotropie droite. À confirmer au test de l’écran ; un strabisme constant se réfère cette semaine.",
    deep: "**La règle :** le reflet part à l’opposé de la déviation. **Œil en dedans :** reflet en dehors ; **œil en dehors :** reflet en dedans ; **œil en haut :** reflet en bas. **Toujours :** vérifier le reflet rouge, car un strabisme peut révéler un rétinoblastome ou une cataracte.",
    why: [
      "Une exotropie déplacerait le reflet vers le nez.",
      "Les reflets ne sont pas centrés et symétriques.",
      "Exact : reflet décalé en dehors, œil tourné en dedans.",
      "Une hypertropie déplacerait le reflet vers le bas."
    ]
  },
  {
    id: "G-026", module: "G", topic: "p-strabisme", type: "cat", level: 1, trap: false,
    stem: "Garçon de 3 ans, hypermétrope de +4,00 aux deux yeux : depuis 2 mois, ses yeux « rentrent », surtout quand il regarde des images de près. Reflets rouges égaux, aucun signe neurologique. Quel est le premier traitement ?",
    figure: null,
    options: [
      "Lunettes de la correction complète sous cycloplégie",
      "Chirurgie des muscles droits internes",
      "Cache sur l’œil qui dévie",
      "Toxine botulinique dans les deux muscles droits internes"
    ],
    answer: 0,
    explain: "Ésotropie accommodative : l’effort pour voir net malgré l’hypermétropie fait converger les yeux. Les lunettes de la correction complète, mesurée sous cycloplégie, suffisent souvent à redresser les yeux.",
    deep: "**Ce que c’est :** une ésotropie accommodative, vers 2 à 3 ans chez l’enfant hypermétrope. **Pourquoi les lunettes :** elles suppriment l’effort d’accommodation, donc la convergence. **La suite :** traiter une amblyopie associée ; chirurgie seulement si une déviation persiste malgré les lunettes.",
    why: [
      "Exact : corriger l’hypermétropie redresse souvent les yeux.",
      "La chirurgie vient seulement si la déviation persiste avec les lunettes.",
      "On cache le bon œil, pas l’œil dévié, et seulement s’il y a une amblyopie.",
      "La toxine n’est pas le traitement d’une ésotropie accommodative."
    ]
  },
  {
    id: "G-027", module: "G", topic: "p-leucocorie", type: "image", level: 2, trap: false,
    stem: "Garçon de 6 ans : leucocorie de l’œil droit remarquée sur des photos. Voici le fond d’œil. Quel diagnostic cette image évoque-t-elle surtout ?",
    figure: { type: "photo", id: "IMG3-081" },
    options: [
      "Rétinoblastome calcifié",
      "Maladie de Coats",
      "Toxocarose oculaire",
      "Rétinopathie du prématuré"
    ],
    answer: 1,
    explain: "Vaste plage d’exsudats jaunes autour de vaisseaux anormaux, chez un garçon, d’un seul œil : maladie de Coats. Elle donne aussi une leucocorie et se réfère dans les mêmes délais que le rétinoblastome.",
    deep: "**Ce qui distingue :** le rétinoblastome est une masse blanc crème, souvent calcifiée ; la maladie de Coats est jaune, exsudative, avec des vaisseaux dilatés. **Pourquoi le même délai :** seul l’ophtalmologiste peut trancher, parfois avec l’échographie et l’IRM. **Terrain :** plus souvent un garçon, un seul œil.",
    why: [
      "Le rétinoblastome est une masse blanc crème, pas une plage d’exsudats jaunes.",
      "Exact : exsudats jaunes et vaisseaux anormaux.",
      "La toxocarose donne un granulome blanc avec des tractions.",
      "La ROP touche l’ancien grand prématuré, en périphérie."
    ]
  },
  {
    id: "G-028", module: "G", topic: "p-bonus", type: "cat", level: 2, trap: false,
    stem: "Nourrisson de 4 mois, amené pour somnolence et vomissements ; l’histoire est vague. Au fond d’œil dilaté : hémorragies rétiniennes nombreuses, dans plusieurs couches, jusqu’en périphérie. Que dois-tu faire en plus des soins urgents ?",
    figure: null,
    options: [
      "Revoir dans 2 semaines pour vérifier la résorption",
      "Attribuer les hémorragies à l’accouchement",
      "Signaler la situation au DPJ, comme la loi l’exige",
      "Attendre la confirmation par l’imagerie avant d’agir"
    ],
    answer: 2,
    explain: "Hémorragies rétiniennes nombreuses, multicouches, jusqu’en périphérie chez un nourrisson somnolent : traumatisme crânien non accidentel à évoquer. Tout professionnel qui a un motif raisonnable de croire un enfant en danger doit le signaler au DPJ.",
    deep: "**Ce qui oriente :** nombre, plusieurs couches, extension jusqu’en périphérie ; les hémorragies de la naissance disparaissent en quelques semaines. **L’obligation :** Loi sur la protection de la jeunesse, art. 39 : signalement sans délai, même sans certitude. **En parallèle :** imagerie cérébrale, bilan pédiatrique, photos du fond d’œil.",
    why: [
      "Attendre la résorption fait perdre des preuves et laisse l’enfant exposé.",
      "À 4 mois, les hémorragies de la naissance ont disparu depuis longtemps.",
      "Exact : signalement obligatoire, sans attendre la certitude.",
      "La loi exige un signalement sans délai, sur un motif raisonnable."
    ]
  },
  {
    id: "G-029", module: "G", topic: "p-larmoiement-bebe", type: "cat", level: 2, trap: true,
    stem: "Bébé de 5 mois : larmoiement et cils collés depuis la naissance, œil blanc. Les parents notent qu’il craint la lumière et que la cornée de l’œil droit semble plus grosse. Quelle est la conduite ?",
    figure: null,
    options: [
      "Massage du sac lacrymal et revoir à 12 mois",
      "Appel direct à l’ophtalmologiste de garde, dans les 24 h",
      "Gouttes antibiotiques en continu jusqu’à la guérison",
      "Sondage du canal lacrymonasal cette semaine"
    ],
    answer: 1,
    explain: "Photophobie et grosse cornée : glaucome congénital jusqu’à preuve du contraire, pas un canal bouché. Appel direct à l’ophtalmologiste de garde, examen dans les 24 h.",
    deep: "**Ce qui change tout :** la photophobie et la cornée plus grosse sortent ce larmoiement du canal bouché : c’est un glaucome congénital. **Pourquoi c’est urgent :** la pression abîme le nerf optique de l’enfant. **Quoi faire :** appel direct à l’ophtalmologiste de garde, dans les 24 h ; le massage et le sondage vers 12 mois concernent le canal bouché simple.",
    why: [
      "Piège : le massage et l’attente conviennent au canal bouché simple, pas à une cornée anormale.",
      "Exact : glaucome congénital possible, appel direct dans les 24 h.",
      "Des gouttes antibiotiques en continu sont inutiles sans pus et ne règlent pas un glaucome.",
      "Le sondage se discute vers 12 mois pour un canal bouché ; il ne traite pas un glaucome."
    ]
  },
  {
    id: "G-030", module: "G", topic: "p-conjonctivite-nn", type: "cat", level: 2, trap: false,
    stem: "Nouveau-né de 3 jours : pus abondant aux deux yeux, paupières gonflées, cornée un peu trouble. Quelle est la conduite ?",
    figure: null,
    options: [
      "Gouttes antibiotiques et revoir dans 48 h",
      "Observer : irritation chimique après la pommade",
      "Macrolide oral seulement, car une chlamydia est la cause la plus probable",
      "Gram, culture, ceftriaxone et ophtalmologiste immédiatement"
    ],
    answer: 3,
    explain: "Pus abondant à J3 avec la cornée touchée : gonocoque jusqu’à preuve du contraire, qui perfore la cornée en 24 à 48 h. Prélèvements, ceftriaxone, hospitalisation et ophtalmologiste immédiatement.",
    deep: "**Le calendrier :** J1 chimique, J2 à J5 gonocoque, J5 à J14 chlamydia. À J3, un pus abondant évoque le gonocoque. **Pourquoi c’est urgent :** il perfore la cornée en 24 à 48 h. **Quoi faire :** Gram, culture, ceftriaxone et hospitalisation le jour même, ophtalmologiste immédiatement ; dépister et traiter la mère.",
    why: [
      "Piège : des gouttes seules laissent un gonocoque non traité et la cornée se perfore.",
      "L’irritation chimique survient dans les 24 h après la pommade, pas à J3 avec du pus abondant.",
      "La chlamydia arrive plus tard, entre J5 et J14, et un pus abondant à J3 n’en est pas le tableau.",
      "Exact : gonocoque probable, ceftriaxone et ophtalmologiste immédiatement."
    ]
  },
  {
    id: "G-031", module: "G", topic: "p-amblyopie", type: "cat", level: 1, trap: false,
    stem: "Garçon de 8 ans, amblyopie de l’œil gauche découverte aujourd’hui : acuité 6/24 à gauche, 6/6 à droite. Les parents croient qu’il est trop tard. Que réponds-tu ?",
    figure: null,
    options: [
      "Pas trop tard : la moitié des enfants s’améliorent entre 7 et 12 ans",
      "Trop tard : après 7 ans, le cerveau visuel ne répond plus assez",
      "Commencer par un cache sur l’œil droit, les lunettes ensuite",
      "Seule la chirurgie du strabisme peut encore améliorer l’acuité"
    ],
    answer: 0,
    explain: "Le gain est maximal avant 7 ans, mais entre 7 et 12 ans la moitié des enfants s’améliorent encore. On corrige d’abord la réfraction (lunettes), puis cache ou atropine sur le bon œil.",
    deep: "**Ce que c’est :** une amblyopie, un œil qui voit mal faute d’image nette dans l’enfance. **Le piège :** « trop vieux pour traiter » : entre 7 et 12 ans, la moitié des enfants s’améliorent encore. **Quoi faire :** réfraction sous cycloplégie et lunettes d’abord, puis cache ou atropine sur le bon œil ; référer cette semaine.",
    why: [
      "Exact : la moitié des enfants s’améliorent encore entre 7 et 12 ans.",
      "Piège : le gain est maximal avant 7 ans, mais il reste possible ensuite.",
      "Un cache sans lunettes laisse l’œil amblyope flou : on corrige d’abord la réfraction.",
      "L’amblyopie se traite par les lunettes, le cache ou l’atropine ; la chirurgie ne la traite pas."
    ]
  }
]);
