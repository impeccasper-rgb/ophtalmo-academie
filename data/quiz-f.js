var G = (typeof window !== 'undefined') ? window : globalThis;
G.OPH = G.OPH || {};

// QCM du module F (neuro-ophtalmologie) : 2–3 par fiche. Même schéma que quiz-d (docs/SCHEMA.md §2). Sources : docs/FACTS.md § J.
G.OPH.quiz = (G.OPH.quiz || []).concat([
  {
    id: "F-001", module: "F", topic: "n-oedeme-papillaire", type: "cat", level: 1, trap: true,
    stem: "Femme de 27 ans, IMC 37 : céphalées depuis 6 semaines, pires le matin. Les deux papilles sont gonflées, vaisseaux voilés au bord. TA 128/80, examen neurologique normal. Quelle est la prochaine étape ?",
    figure: null,
    options: [
      "Ponction lombaire à l’urgence pour mesurer la pression d’ouverture",
      "IRM cérébrale avec veinographie le jour même",
      "Acétazolamide et revoir dans 4 semaines",
      "Champ visuel en clinique externe dans 2 semaines"
    ],
    answer: 1,
    explain: "Deux papilles gonflées avec une TA normale : imagerie cérébrale le jour même, avec veinographie, avant toute ponction. Une masse ou une thrombose veineuse doit être éliminée.",
    deep: "**Ce que c’est :** un œdème papillaire, donc une pression intracrânienne élevée jusqu’à preuve du contraire. Le profil (jeune femme avec obésité) évoque une HTIC idiopathique, mais c’est un diagnostic d’exclusion. **Pourquoi l’imagerie d’abord :** une ponction devant une masse ou une hydrocéphalie peut provoquer un engagement ; la veinographie cherche une thrombose veineuse cérébrale, qui demande une anticoagulation. **Ensuite :** ponction lombaire (pression d’ouverture, LCR), champ visuel, puis perte de poids et acétazolamide si l’HTIC idiopathique est confirmée.",
    why: [
      "Piège : la ponction vient après l’imagerie, jamais avant.",
      "Exact : l’imagerie avec veinographie élimine une masse, une hydrocéphalie ou une thrombose, le jour même.",
      "Traiter sans imagerie, c’est manquer une tumeur ou une thrombose.",
      "Deux semaines, c’est trop long : la cause peut être grave et la vision baisse sans bruit."
    ]
  },
  {
    id: "F-002", module: "F", topic: "n-oedeme-papillaire", type: "diagnostic", level: 2, trap: false,
    stem: "Homme de 22 ans adressé pour « papilles gonflées » vues par l’optométriste. Aucun symptôme. Papilles bosselées avec de petits corps jaunes brillants, vaisseaux nets, aucune hémorragie. Quel examen confirme le mieux ton hypothèse ?",
    figure: null,
    options: [
      "Échographie B ou autofluorescence de la papille",
      "Ponction lombaire avec pression d’ouverture",
      "Angio-TDM du polygone de Willis à l’urgence, le jour même",
      "VS et CRP"
    ],
    answer: 0,
    explain: "Papille bosselée, vaisseaux nets, sans hémorragie : drusen papillaires (pseudo-œdème). Calcifiés, ils brillent à l’échographie B, même à gain bas, et à l’autofluorescence.",
    deep: "**Ce que c’est :** un pseudo-œdème par drusen papillaires, dépôts calcifiés dans la tête du nerf. **Indices :** contour bosselé, corps réfringents, vaisseaux qui restent nets au bord, pas d’hémorragie ni d’hyperémie. **Comment confirmer :** échographie B (très échogènes, persistent à gain bas), autofluorescence ou OCT à haute pénétration. **Piège inverse :** au moindre doute, traiter comme un vrai œdème et faire l’imagerie le jour même.",
    why: [
      "Exact : les drusen calcifiés sont très échogènes et autofluorescents ; c’est la preuve d’un pseudo-œdème.",
      "La ponction n’a pas sa place devant un pseudo-œdème ; elle ne se fait jamais avant l’imagerie.",
      "L’angio-TDM cherche un anévrisme (paralysie du III), sans rapport avec la papille.",
      "VS et CRP servent à l’artérite après 50 ans ; ce patient a 22 ans et aucun œdème vrai."
    ]
  },
  {
    id: "F-003", module: "F", topic: "n-oedeme-papillaire", type: "physiopathologie", level: 2, trap: true,
    stem: "Une patiente avec une HTIC idiopathique voit double au loin, surtout en regardant à gauche. L’abduction gauche est limitée. Que signifie ce signe ?",
    figure: null,
    options: [
      "Une lésion du tronc cérébral gauche à chercher en urgence",
      "Un faux signe de localisation de l’HTIC",
      "Une myasthénie associée",
      "Un effet indésirable de l’acétazolamide"
    ],
    answer: 1,
    explain: "Le VI (nerf abducens) a un long trajet et s’étire quand la pression monte. Sa paralysie traduit l’HTIC, pas le siège d’une lésion ; elle régresse quand la pression baisse.",
    deep: "**Mécanisme :** le VI monte le long du clivus et franchit le sommet du rocher ; une pression intracrânienne élevée le tire vers le bas. **Conséquence :** paralysie du VI d’un côté ou des deux côtés, diplopie horizontale pire au loin et du côté atteint. **Ce qu’il faut retenir :** c’est un faux signe de localisation. Il confirme la gravité de l’HTIC et ne change pas l’imagerie, déjà faite le jour même.",
    why: [
      "Piège : une paralysie du VI dans l’HTIC ne localise pas une lésion du tronc.",
      "Exact : le VI, au long trajet, s’étire quand la pression monte ; faux signe de localisation.",
      "Une myasthénie fluctue et touche souvent les paupières ; rien ne l’évoque ici.",
      "L’acétazolamide donne des fourmillements et de la fatigue, pas une paralysie du VI."
    ]
  },
  {
    id: "F-004", module: "F", topic: "n-noia", type: "cat", level: 1, trap: true,
    stem: "Femme de 78 ans : ce matin, l’œil droit ne voit plus que la main bouger. Depuis 3 semaines, céphalée temporale et douleur de la mâchoire en mâchant. Papille droite pâle et gonflée, DPAR droit. La VS est demandée. Que fais-tu maintenant ?",
    figure: null,
    options: [
      "Attendre la biopsie de l’artère temporale avant de traiter",
      "Aspirine et revoir dans une semaine avec le résultat de la VS",
      "Corticostéroïdes le jour même, sans attendre la biopsie",
      "IRM cérébrale en externe"
    ],
    answer: 2,
    explain: "NOIA artéritique jusqu’à preuve du contraire : corticostéroïdes le jour même, après les prises de sang, sans attendre la biopsie. Sinon, l’autre œil peut être perdu en quelques jours.",
    deep: "**Ce que c’est :** une NOIA artéritique (artérite à cellules géantes) : âge, claudication de la mâchoire, céphalée, papille pâle et gonflée. **Quoi faire :** VS, CRP et plaquettes prélevées, puis méthylprednisolone IV 250–1000 mg/j jusqu’à 3 jours, puis prednisone 40–60 mg/j (EULAR 2018). **La biopsie :** dans les 2 semaines suivant le début des corticostéroïdes ; elle reste interprétable. **Pourquoi la hâte :** l’œil atteint récupère rarement ; on traite pour protéger l’autre.",
    why: [
      "Piège : attendre la biopsie, c’est risquer l’autre œil ; elle reste interprétable après le début du traitement.",
      "L’aspirine ne protège pas de l’artérite ; une semaine, c’est trop tard pour l’autre œil.",
      "Exact : l’ACG suspectée se traite le jour même, après les prises de sang.",
      "L’IRM ne fait pas le diagnostic d’ACG et retarde le traitement."
    ]
  },
  {
    id: "F-005", module: "F", topic: "n-noia", type: "diagnostic", level: 2, trap: false,
    stem: "Homme de 59 ans, diabétique, ronfle beaucoup. Au réveil, il a perdu la moitié inférieure du champ de l’œil gauche, sans douleur. Papille gauche gonflée en haut, avec une hémorragie en flammèche ; papille droite petite, sans excavation. Aucun symptôme d’artérite, VS et CRP normales. Quel est le diagnostic le plus probable ?",
    figure: null,
    options: [
      "NOIA non artéritique",
      "Névrite optique",
      "Occlusion de l’artère centrale de la rétine",
      "Œdème papillaire par hypertension intracrânienne"
    ],
    answer: 0,
    explain: "Perte indolore au réveil, déficit altitudinal, œdème d’un secteur et autre papille petite et pleine, sans signe d’artérite : NOIA non artéritique.",
    deep: "**Indices :** âge, diabète, apnée du sommeil probable, perte au réveil (hypotension nocturne), œdème du secteur supérieur qui explique le déficit inférieur, autre papille « à risque ». **Ce qui manque à l’ACG :** symptômes, papille pâle, VS et CRP élevées. **Quoi faire :** ophtalmologiste le jour même, champ visuel, dépister l’apnée du sommeil ; aucun traitement n’a prouvé qu’il rendait la vision.",
    why: [
      "Exact : perte indolore au réveil, œdème d’un secteur, papille à risque, aucun signe d’artérite.",
      "La névrite touche plutôt l’adulte jeune et fait mal aux mouvements des yeux.",
      "L’OACR blanchit la rétine avec une tache rouge cerise ; la papille n’est pas gonflée.",
      "L’œdème papillaire touche les deux papilles et respecte l’acuité au début."
    ]
  },
  {
    id: "F-006", module: "F", topic: "n-noia", type: "diagnostic", level: 1, trap: false,
    stem: "Devant une papille gonflée chez un patient de 74 ans, quel aspect fait le plus craindre une artérite à cellules géantes ?",
    figure: null,
    options: [
      "Œdème d’un secteur, rosé, avec une hémorragie en flammèche",
      "Papille bosselée aux vaisseaux nets",
      "Œdème pâle, blanc crayeux",
      "Excavation élargie et encoche du bord"
    ],
    answer: 2,
    explain: "Un œdème pâle, blanc crayeux, traduit l’ischémie sévère de l’artérite : VS, CRP, plaquettes et corticostéroïdes le jour même.",
    deep: "**Pourquoi blanc :** dans l’ACG, l’inflammation bouche les artères ciliaires postérieures ; l’infarctus est massif et la papille gonflée devient pâle, comme de la craie. **Par contraste :** la forme non artéritique donne plutôt un œdème rosé, segmentaire. **Ce que tu fais :** dès 50 ans, prises de sang le jour même ; ACG suspectée : corticostéroïdes sans attendre la biopsie.",
    why: [
      "Œdème segmentaire rosé : aspect habituel de la forme non artéritique.",
      "Papille bosselée aux vaisseaux nets : drusen, un pseudo-œdème.",
      "Exact : le blanc crayeux signe l’ischémie sévère de l’artérite.",
      "Excavation élargie avec encoche : glaucome, sans œdème."
    ]
  },
  {
    id: "F-007", module: "F", topic: "n-paralysies", type: "cat", level: 1, trap: true,
    stem: "Femme de 47 ans : céphalée intense depuis 2 jours, puis vision double. Ptosis droit, œil droit en bas et en dehors, pupille droite de 7 mm peu réactive. Que fais-tu ?",
    figure: { type: "neuro", cas: "iii-od" },
    options: [
      "Angio-TDM cérébrale immédiatement",
      "Glycémie et revoir dans 3 mois : probablement microvasculaire",
      "Test à la glace pour une myasthénie",
      "IRM en externe dans quelques semaines"
    ],
    answer: 0,
    explain: "III avec pupille atteinte et céphalée : anévrisme de la communicante postérieure jusqu’à preuve du contraire. Angio-TDM immédiatement ; une rupture peut tuer.",
    deep: "**Ce que c’est :** un III droit complet avec pupille dilatée. **Pourquoi l’anévrisme :** les fibres de la pupille courent à la surface du nerf ; une compression par dehors les touche tôt. **Quoi faire :** angio-TDM (ou angio-IRM) le jour même, neurochirurgie ou embolisation. **Le piège :** se rassurer d’un terrain vasculaire. Même à pupille normale, tout III récent demande une imagerie vasculaire le jour même ; pupille atteinte ou céphalée : immédiatement.",
    why: [
      "Exact : pupille atteinte et céphalée, c’est un anévrisme jusqu’à preuve du contraire.",
      "Piège : l’ischémie du diabète épargne souvent la pupille ; ici, elle est dilatée.",
      "La myasthénie n’atteint jamais la pupille.",
      "Quelques semaines, c’est laisser un anévrisme se rompre."
    ]
  },
  {
    id: "F-008", module: "F", topic: "n-paralysies", type: "diagnostic", level: 2, trap: false,
    stem: "Homme de 34 ans, une semaine après une chute à vélo : vision double verticale, pire en lisant. L’œil droit est plus haut ; l’écart augmente en regardant à gauche et en penchant la tête à droite. Quel nerf est atteint ?",
    figure: null,
    options: [
      "Le III droit (oculomoteur)",
      "Le VI gauche",
      "Le IV droit",
      "Le IV gauche"
    ],
    answer: 2,
    explain: "Hypertropie droite qui augmente en regard à gauche et en inclinant la tête à droite : paralysie du IV droit (oblique supérieur), souvent traumatique.",
    deep: "**Le test en 3 étapes :** quel œil est plus haut (droit), dans quel regard l’écart augmente (à gauche, quand l’œil droit est en dedans), de quel côté la tête l’aggrave (à droite). **Pourquoi :** l’oblique supérieur abaisse l’œil tourné en dedans ; il est aussi intorteur, d’où l’effet de l’inclinaison. **Le patient** penche la tête à gauche, du côté sain, pour voir simple.",
    why: [
      "Le III donne un ptosis et un œil en bas et en dehors, pas une hypertropie isolée.",
      "Le VI donne une diplopie horizontale, pas verticale.",
      "Exact : les trois étapes désignent l’oblique supérieur droit, donc le IV droit.",
      "Un IV gauche ferait monter l’œil gauche, pire en regard à droite."
    ]
  },
  {
    id: "F-009", module: "F", topic: "n-paralysies", type: "cat", level: 2, trap: true,
    stem: "Femme de 26 ans : céphalées depuis 1 mois, vision double horizontale, pire de loin. L’abduction gauche est limitée. Quel examen fais-tu en premier ?",
    figure: null,
    options: [
      "Test à la glace",
      "Fond d’œil",
      "Glycémie à jeun",
      "Prismes et revoir dans 3 mois"
    ],
    answer: 1,
    explain: "Paralysie du VI avec céphalées chez une jeune femme : chercher un œdème papillaire. Le VI est alors un faux signe de localisation d’une HTIC ; imagerie le jour même.",
    deep: "**Pourquoi le fond d’œil :** le VI, au long trajet, s’étire quand la pression intracrânienne monte. Un œdème papillaire bilatéral oriente vers une HTIC (tumeur, thrombose veineuse, HTIC idiopathique). **Ensuite :** TA, imagerie cérébrale avec veinographie le jour même, ponction lombaire après. **Le piège :** étiqueter « microvasculaire » une paralysie du VI chez une jeune patiente sans terrain vasculaire.",
    why: [
      "Le test à la glace sert au ptosis de la myasthénie ; il ne cherche pas une HTIC.",
      "Exact : le fond d’œil cherche un œdème papillaire, donc une HTIC.",
      "Une glycémie ne suffit pas : à 26 ans sans diabète, le microvasculaire est peu probable.",
      "Attendre 3 mois, c’est laisser une HTIC menacer la vision."
    ]
  },
  {
    id: "F-010", module: "F", topic: "n-nevrite", type: "cat", level: 1, trap: true,
    stem: "Femme de 24 ans : vision floue de l’œil droit depuis 4 jours, douleur en bougeant l’œil. Acuité 6/30, DPAR droit, fond d’œil normal. Quelle conduite ?",
    figure: null,
    options: [
      "Prednisone orale 1 mg/kg pendant 2 semaines, sans IRM",
      "IRM avec gadolinium et ophtalmologie dans les 24 h",
      "Rassurer : le fond d’œil est normal",
      "Ponction lombaire immédiate"
    ],
    answer: 1,
    explain: "Névrite optique typique (jeune femme, douleur aux mouvements, DPAR, papille normale) : ophtalmologie dans les 24 h et IRM avec gadolinium, qui estime le risque de SEP.",
    deep: "**Ce que c’est :** une névrite rétrobulbaire, d’où le fond d’œil normal. **Quoi faire :** IRM du cerveau et des orbites avec gadolinium ; des lésions de la substance blanche augmentent beaucoup le risque de SEP. **Traitement :** observation, ou méthylprednisolone IV 3 jours puis prednisone si la perte est sévère ; jamais de prednisone orale seule à 1 mg/kg, qui augmente les récidives (ONTT).",
    why: [
      "Piège : la prednisone orale seule à 1 mg/kg a augmenté les récidives dans l’ONTT.",
      "Exact : confirmer, puis IRM pour estimer le risque de SEP.",
      "Le fond d’œil est normal dans 2 névrites sur 3 : l’atteinte est derrière l’œil.",
      "La ponction n’est pas l’examen de première ligne d’une névrite typique."
    ]
  },
  {
    id: "F-011", module: "F", topic: "n-nevrite", type: "diagnostic", level: 2, trap: false,
    stem: "Devant une névrite optique, quel élément te fait doser les anticorps anti-aquaporine 4 et anti-MOG ?",
    figure: null,
    options: [
      "Douleur aux mouvements des yeux",
      "Femme de 30 ans",
      "Vision qui commence à remonter après 2 à 3 semaines de suivi",
      "Atteinte des deux yeux, avec une perte très sévère"
    ],
    answer: 3,
    explain: "Atteinte bilatérale et perte très sévère sont des signes atypiques : NMO ou maladie anti-MOG, à traiter vite et autrement que la SEP.",
    deep: "**Signes atypiques :** deux yeux, perte jusqu’à ne plus voir la lumière, gros œdème papillaire, aucune douleur, aucune récupération après 3 semaines, rechute à l’arrêt des corticostéroïdes. **Pourquoi c’est important :** la NMO et la maladie anti-MOG laissent plus de séquelles ; elles demandent des corticostéroïdes IV précoces, parfois des échanges plasmatiques, et certains traitements de la SEP les aggravent.",
    why: [
      "La douleur aux mouvements est typique de la névrite.",
      "L’âge et le sexe correspondent à la forme typique.",
      "Une récupération qui commence en 2 à 3 semaines est l’évolution habituelle.",
      "Exact : deux yeux et perte très sévère orientent vers une NMO ou une maladie anti-MOG."
    ]
  },
  {
    id: "F-012", module: "F", topic: "n-nevrite", type: "physiopathologie", level: 1, trap: false,
    stem: "Pourquoi la papille est-elle normale dans la plupart des névrites optiques ?",
    figure: null,
    options: [
      "Les vaisseaux de la papille sont épargnés par l’inflammation",
      "Le DPAR protège la papille",
      "L’atteinte est derrière l’œil (rétrobulbaire)",
      "La papille ne peut pas gonfler"
    ],
    answer: 2,
    explain: "Dans 2 cas sur 3, l’inflammation touche le nerf derrière le globe (névrite rétrobulbaire) : la papille, visible au fond d’œil, paraît normale au début.",
    deep: "**Rétrobulbaire :** le nerf est atteint dans l’orbite ou le canal optique ; la tête du nerf n’est pas gonflée. **Papillite :** dans environ 1 cas sur 3, l’inflammation est assez antérieure pour gonfler la papille. **Plus tard :** une pâleur de la papille peut apparaître après quelques semaines, signe de perte de fibres.",
    why: [
      "La névrite n’est pas une maladie des vaisseaux ; l’état des vaisseaux n’explique pas l’aspect de la papille.",
      "Le DPAR est un signe, il ne protège rien.",
      "Exact : l’atteinte est en arrière du globe, invisible au fond d’œil au début.",
      "La papille peut gonfler (papillite, environ 1 cas sur 3)."
    ]
  },
  {
    id: "F-013", module: "F", topic: "n-horner", type: "cat", level: 1, trap: true,
    stem: "Homme de 39 ans : douleur du cou et de la tempe gauches depuis un effort au gym, il y a 2 jours. Petite pupille gauche, paupière gauche plus basse de 2 mm, écart plus grand au noir. Que fais-tu ?",
    figure: { type: "neuro", cas: "horner-og-noir" },
    options: [
      "Test à l’apraclonidine, puis imagerie selon le résultat",
      "Angio-TDM ou angio-IRM tête et cou immédiatement",
      "Anti-inflammatoire et revoir dans 1 semaine",
      "Radiographie pulmonaire en externe"
    ],
    answer: 1,
    explain: "Horner douloureux et aigu : dissection carotidienne jusqu’à preuve du contraire. Angio-TDM ou angio-IRM tête et cou immédiatement ; le risque d’AVC est maximal dans les premiers jours.",
    deep: "**Ce que c’est :** un Horner gauche (myosis, ptosis léger, écart plus grand au noir) avec douleur du cou et de la tempe après un effort. **Pourquoi la dissection :** l’hématome de la paroi carotidienne comprime les fibres sympathiques qui l’entourent. **Quoi faire :** imagerie vasculaire immédiatement, puis antithrombotique avec l’équipe AVC. **Le piège :** retarder l’imagerie pour un test à l’apraclonidine, parfois faussement négatif au début.",
    why: [
      "Piège : le test peut être faussement négatif les premiers jours et ne doit jamais retarder l’imagerie.",
      "Exact : Horner douloureux = dissection jusqu’à preuve du contraire ; imagerie vasculaire immédiatement.",
      "Une semaine, c’est laisser le temps à un AVC.",
      "L’apex du poumon se cherche dans un Horner indolore ; ici, la douleur oriente vers la carotide."
    ]
  },
  {
    id: "F-014", module: "F", topic: "n-horner", type: "diagnostic", level: 1, trap: false,
    stem: "Anisocorie : pupille droite 6 mm, gauche 4 mm à la lumière ; 7 mm et 6,5 mm au noir. Pas de ptosis. Quelle pupille est anormale ?",
    figure: null,
    options: [
      "La gauche : elle est plus petite",
      "Aucune : l’écart change avec la lumière, c’est normal",
      "Les deux : l’écart dépasse 1 mm",
      "La droite : elle se contracte mal à la lumière"
    ],
    answer: 3,
    explain: "L’écart est plus grand à la lumière (2 mm) qu’au noir (0,5 mm) : c’est la grande pupille qui se contracte mal. Penser III, pupille d’Adie ou gouttes.",
    deep: "**La règle :** on compare l’écart à la lumière et au noir. Plus grand au noir : la petite pupille dilate mal (Horner). Plus grand à la lumière : la grande pupille se contracte mal (atteinte parasympathique : III, Adie, médicament). **Ici :** 2 mm à la lumière contre 0,5 mm au noir. **Ensuite :** ptosis ou diplopie, c’est un III (angio-TDM immédiatement) ; sinon pupille d’Adie ou mydriase par un médicament.",
    why: [
      "La petite pupille se contracte normalement à la lumière ; elle n’est pas en cause.",
      "Un écart qui change avec la lumière est justement ce qui désigne la pupille malade.",
      "Une seule pupille est anormale ; l’écart de 1 mm ne suffit pas à juger.",
      "Exact : écart plus grand à la lumière, donc la grande pupille se contracte mal."
    ]
  },
  {
    id: "F-015", module: "F", topic: "n-champ-visuel", type: "diagnostic", level: 1, trap: false,
    stem: "Homme de 49 ans : il accroche les voitures des deux côtés depuis quelques mois. Au champ visuel, chaque œil a perdu sa moitié temporale. Où est la lésion ?",
    figure: { type: "neuro", cas: "vf-bitemporal" },
    options: [
      "Nerf optique droit",
      "Chiasma optique",
      "Les deux cortex occipitaux",
      "Bandelette optique gauche"
    ],
    answer: 1,
    explain: "Les deux tempes : les fibres nasales, qui croisent au chiasma, sont touchées. Adénome hypophysaire jusqu’à preuve du contraire : IRM de la selle turcique.",
    deep: "**La règle :** les fibres de la rétine nasale voient le champ temporal et croisent au chiasma. Une lésion du chiasma éteint donc les deux tempes. **La cause :** adénome hypophysaire le plus souvent, qui pousse par en dessous (le haut des champs temporaux part d’abord) ; aussi craniopharyngiome, méningiome. **Quoi faire :** IRM de la selle turcique cette semaine, bilan hormonal ; céphalée brutale : apoplexie, urgence immédiatement.",
    why: [
      "Une lésion du nerf optique ne touche qu’un œil.",
      "Exact : les deux tempes = chiasma.",
      "Une atteinte occipitale donne une hémianopsie homonyme, la même moitié aux deux yeux.",
      "La bandelette gauche donne une hémianopsie homonyme droite."
    ]
  },
  {
    id: "F-016", module: "F", topic: "n-champ-visuel", type: "cat", level: 2, trap: true,
    stem: "Femme de 74 ans, suivie pour un glaucome : depuis hier, elle ne voit plus à droite. Au doigt, la moitié droite manque aux deux yeux, arrêtée net au milieu. Que fais-tu ?",
    figure: null,
    options: [
      "Augmenter le traitement du glaucome et refaire le champ dans 1 mois",
      "Urgence d’un centre de l’AVC immédiatement",
      "IRM de la selle turcique cette semaine",
      "Revoir en ophtalmologie dans 24 h"
    ],
    answer: 1,
    explain: "Hémianopsie homonyme droite brutale : AVC de l’hémisphère gauche jusqu’à preuve du contraire. Urgence immédiatement, comme tout AVC ; ce n’est pas le glaucome.",
    deep: "**Pourquoi pas le glaucome :** son déficit respecte le méridien horizontal et progresse lentement ; ici, le déficit s’arrête sur le méridien vertical et la même moitié manque aux deux yeux. **Où :** derrière le chiasma, à gauche (bandelette, radiations ou cortex occipital). **Quoi faire :** centre de l’AVC immédiatement, imagerie, thrombolyse ou thrombectomie selon le délai.",
    why: [
      "Piège : un déficit arrêté au méridien vertical n’est pas glaucomateux.",
      "Exact : homonyme et brutal = AVC, urgence immédiatement.",
      "L’IRM de la selle sert au déficit bitemporal.",
      "Un AVC ne peut pas attendre 24 h."
    ]
  },
  {
    id: "F-017", module: "F", topic: "n-paralysies", type: "cat", level: 2, trap: true,
    stem: "Diabétique de 72 ans : depuis hier, paupière gauche tombante et vision double. Œil gauche en bas et en dehors ; pupilles égales et réactives ; aucune douleur. Que fais-tu ?",
    figure: null,
    options: [
      "Revoir dans 3 mois : III microvasculaire typique",
      "Glycémie et aspirine, sans imagerie",
      "Angio-TDM ou angio-IRM le jour même",
      "Test à la glace pour une myasthénie"
    ],
    answer: 2,
    explain: "Une pupille épargnée rend l’ischémie plus probable, mais n’exclut pas l’anévrisme : tout III récent demande une imagerie vasculaire le jour même.",
    deep: "**Ce que c’est :** un III gauche à pupille épargnée chez un patient vasculaire, le tableau classique de l’ischémie microvasculaire. **Pourquoi l’imagerie quand même :** un anévrisme peut épargner la pupille au début, surtout si l’atteinte est partielle, et une série prospective trouve une autre cause chez environ 1 patient sur 6 présumé microvasculaire (Tamhankar, 2013). **Quoi faire :** angio-TDM ou angio-IRM le jour même ; si elle est normale, contrôle du terrain et récupération attendue en 3 mois.",
    why: [
      "Piège : attendre 3 mois sans imagerie, c’est risquer de manquer un anévrisme.",
      "Le terrain se traite, mais il ne remplace pas l’imagerie vasculaire.",
      "Exact : tout III récent, même à pupille épargnée, demande une imagerie vasculaire le jour même.",
      "Une myasthénie peut imiter un III, mais on élimine d’abord l’anévrisme."
    ]
  }
]);
