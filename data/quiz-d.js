var G = (typeof window !== 'undefined') ? window : globalThis;
G.OPH = G.OPH || {};

// QCM du module D (rétine) : 2–3 par fiche, niveau externe / R1. Même schéma que quiz-b / quiz-c (docs/SCHEMA.md §2).
G.OPH.quiz = (G.OPH.quiz || []).concat([
  {
    id: "D-001", module: "D", topic: "r-decollement", type: "cat", level: 1, trap: false,
    stem: "Homme myope de 62 ans : depuis ce matin, éclairs dans l’œil gauche et une dizaine de nouveaux corps flottants. Acuité 6/6, champ normal au doigt, fond d’œil non dilaté normal au bureau. Quelle conduite ?",
    figure: null,
    options: [
      "Rassurer : décollement du vitré bénin, revoir au besoin",
      "Examen dilaté par l’ophtalmologiste le jour même",
      "Revoir dans 6 semaines si les symptômes persistent",
      "IRM cérébrale pour éliminer une aura migraineuse"
    ],
    answer: 1,
    explain: "Une nuée de corps flottants nouveaux rend une déchirure probable. Elle est en périphérie, invisible sans dilatation : examen dilaté le jour même, laser si on la trouve.",
    deep: "**Ce que c’est :** probablement un décollement postérieur du vitré (DPV), mais une nuée de corps flottants nouveaux fait craindre une déchirure de la rétine. **Pourquoi pas rassurer :** la déchirure est en périphérie, invisible sans dilatation ; environ 14 % des patients avec éclairs ou corps flottants aigus en ont une, et une dizaine de nouveaux corps flottants augmente nettement ce risque (Hollands, JAMA 2009). **Quoi faire :** examen dilaté avec dépression sclérale le jour même ; une déchirure se traite au laser avant de devenir un décollement.",
    why: [
      "Piège : un fond d’œil non dilaté ne voit pas la périphérie, où naissent les déchirures.",
      "Exact : la nuée de corps flottants rend une déchirure probable ; elle se traite au laser si on la trouve tôt.",
      "Six semaines, c’est laisser une déchirure évoluer vers un décollement.",
      "Une aura touche les deux yeux et disparaît en 20–30 min ; elle n’explique pas des corps flottants."
    ]
  },
  {
    id: "D-002", module: "D", topic: "r-decollement", type: "physiopathologie", level: 1, trap: false,
    stem: "Une patiente décrit une ombre grise qui monte depuis le bas de son champ visuel droit depuis ce matin. Quelle partie de la rétine est décollée ?",
    figure: null,
    options: [
      "La rétine supérieure",
      "La rétine inférieure",
      "La macula seulement",
      "La rétine nasale"
    ],
    answer: 0,
    explain: "L’image est inversée sur la rétine : un rideau qui monte du bas du champ vient de la rétine supérieure. Ce décollement gagne vite la macula : le jour même.",
    deep: "**Règle :** l’image est inversée sur la rétine ; un déficit du champ inférieur correspond à la rétine supérieure. **Pourquoi c’est pressant :** un décollement supérieur gagne vite la macula, car le liquide descend avec la gravité. **Quoi faire :** ophtalmologiste de garde le jour même, avant que la vision centrale tombe.",
    why: [
      "Exact : champ inférieur = rétine supérieure ; c’est le décollement qui menace le plus vite la macula.",
      "La rétine inférieure décollée donnerait un rideau qui descend du haut du champ.",
      "Une atteinte de la macula seule donne une tache centrale, pas un rideau qui monte.",
      "La rétine nasale correspond au champ temporal, sur le côté."
    ]
  },
  {
    id: "D-003", module: "D", topic: "r-decollement", type: "cat", level: 2, trap: true,
    stem: "Homme opéré hier d’un décollement de rétine par vitrectomie avec une bulle de gaz. Il doit être opéré d’urgence pour une appendicite. Quel agent l’anesthésiste doit-il éviter ?",
    figure: null,
    options: [
      "Propofol",
      "Rocuronium",
      "Sévoflurane",
      "Protoxyde d’azote"
    ],
    answer: 3,
    explain: "Le protoxyde d’azote diffuse dans la bulle de gaz intraoculaire : elle gonfle, la PIO s’envole et l’artère centrale peut se fermer. Le signaler à l’anesthésiste.",
    deep: "**Le piège :** le protoxyde d’azote diffuse dans la bulle de gaz intraoculaire bien plus vite que l’azote n’en sort ; la bulle gonfle, la PIO monte brutalement et peut fermer l’artère centrale de la rétine. **Quoi faire :** signaler la bulle à l’anesthésiste ; pas de protoxyde d’azote tant qu’elle persiste, ni avion ni altitude.",
    why: [
      "Le propofol ne modifie pas le volume d’une bulle de gaz.",
      "Le rocuronium (curare) ne modifie pas le volume d’une bulle de gaz.",
      "Le sévoflurane n’entraîne pas l’expansion d’une bulle intraoculaire.",
      "Exact : le protoxyde d’azote fait gonfler la bulle, la PIO s’envole et l’œil peut perdre sa perfusion."
    ]
  },
  {
    id: "D-004", module: "D", topic: "r-oacr", type: "cat", level: 1, trap: false,
    stem: "Homme de 72 ans, hypertendu : perte de vision brutale et indolore de l’œil droit il y a 2 heures. DPAR droit, rétine pâle avec une tache rouge cerise. Tu le vois en clinique. Quelle conduite ?",
    figure: null,
    options: [
      "Massage oculaire et rendez-vous en ophtalmologie demain",
      "Aspirine, retour à domicile et IRM en externe",
      "Urgence immédiatement, comme un AVC ; VS et CRP",
      "Gouttes hypotensives et contrôle dans une semaine"
    ],
    answer: 2,
    explain: "Perte de vision brutale et indolore avec tache rouge cerise : OACR, un AVC de l’œil. Urgence : immédiatement (le jour même), comme un AVC ; VS, CRP et plaquettes dès 50 ans.",
    deep: "**Ce que c’est :** une occlusion de l’artère centrale de la rétine, c’est-à-dire un AVC de l’œil. **Pourquoi l’urgence :** le risque d’AVC cérébral est élevé dans les jours qui suivent ; le bilan (IRM de diffusion, carotides, rythme cardiaque, échographie) se fait immédiatement, et la thrombolyse se discute en centre de l’AVC si le début date de moins de 4,5 h. **Après 50 ans :** VS, CRP et plaquettes pour éliminer une artérite à cellules géantes.",
    why: [
      "Le massage n’a aucun bénéfice prouvé et le délai fait manquer le bilan d’AVC urgent.",
      "Un bilan en externe laisse passer la fenêtre où le risque d’AVC est le plus élevé.",
      "Exact : c’est un AVC de l’œil ; urgence immédiate, et artérite à éliminer.",
      "Les gouttes hypotensives n’ont pas montré de bénéfice et retardent le bilan."
    ]
  },
  {
    id: "D-005", module: "D", topic: "r-oacr", type: "physiopathologie", level: 2, trap: false,
    stem: "Dans une occlusion de l’artère centrale de la rétine, pourquoi la fovéa paraît-elle rouge cerise au milieu d’une rétine blanche ?",
    figure: null,
    options: [
      "La choroïde intacte se voit à travers la fovéa",
      "Une hémorragie sous-rétinienne se forme sous la fovéa",
      "Les cônes de la fovéa contiennent un pigment rouge",
      "L’artère ciliorétinienne se dilate pour compenser"
    ],
    answer: 0,
    explain: "La fovéa n’a pas de rétine interne à blanchir : nourrie par la choroïde, intacte, elle reste rouge au milieu d’une rétine pâle.",
    deep: "**Mécanisme :** l’artère centrale nourrit les couches internes de la rétine, qui blanchissent quand elles manquent d’oxygène. La fovéa n’a pas de couches internes : elle dépend de la choroïde, qui reste perfusée. On voit donc la choroïde rouge au centre d’une rétine pâle.",
    why: [
      "Exact : sans rétine interne à blanchir, la fovéa laisse voir la choroïde perfusée.",
      "Il n’y a pas de sang hors des vaisseaux : c’est un effet de contraste.",
      "La couleur ne vient pas des cônes mais de la choroïde sous-jacente.",
      "Une artère ciliorétinienne épargne une zone près de la papille ; elle n’explique pas la tache centrale."
    ]
  },
  {
    id: "D-006", module: "D", topic: "r-oacr", type: "cat", level: 2, trap: true,
    stem: "Femme de 78 ans : perte de vision brutale de l’œil gauche, céphalée temporale et douleur de la mâchoire en mâchant depuis 3 semaines. VS 85 mm/h, CRP élevée. La biopsie de l’artère temporale est prévue dans 5 jours. Quand commencer les corticostéroïdes ?",
    figure: null,
    options: [
      "Après le résultat de la biopsie",
      "Après une échographie des artères temporales",
      "Seulement si l’autre œil devient symptomatique",
      "Maintenant, sans attendre la biopsie"
    ],
    answer: 3,
    explain: "Artérite à cellules géantes probable avec atteinte visuelle : corticostéroïdes à haute dose maintenant. La biopsie reste valable si elle est faite dans les 2 semaines.",
    deep: "**Ce que c’est :** une artérite à cellules géantes probable (âge, céphalée, claudication de la mâchoire, VS et CRP élevées) avec atteinte de la vision. **Pourquoi maintenant :** l’autre œil peut être perdu en quelques jours ; la biopsie reste interprétable si elle est faite dans les 2 semaines suivant le début des corticostéroïdes. **Quoi faire :** corticostéroïdes à haute dose immédiatement, avec l’équipe (médecine interne ou rhumatologie).",
    why: [
      "Piège : attendre la biopsie expose l’autre œil à une perte définitive.",
      "L’imagerie peut aider au diagnostic, mais elle ne doit pas retarder le traitement.",
      "Quand l’autre œil devient symptomatique, il est souvent trop tard pour le sauver.",
      "Exact : on traite dès la suspicion ; la biopsie dans les 2 semaines reste valable."
    ]
  },
  {
    id: "D-007", module: "D", topic: "r-ovr", type: "diagnostic", level: 1, trap: false,
    stem: "Homme hypertendu de 70 ans : vision floue de l’œil gauche au réveil. Hémorragies en flammèches dans les quatre quadrants, veines dilatées et tortueuses, papille congestive. Quel est le diagnostic ?",
    figure: null,
    options: [
      "Occlusion de l’artère centrale de la rétine",
      "Rétinopathie diabétique non proliférante légère",
      "Occlusion de la veine centrale de la rétine",
      "Décollement postérieur du vitré"
    ],
    answer: 2,
    explain: "Hémorragies dans les quatre quadrants et veines tortueuses : occlusion de la veine centrale. Une branche reste dans un secteur limité par le raphé horizontal.",
    deep: "**Ce que c’est :** une occlusion de la veine centrale : le sang reflue dans tout le territoire veineux, d’où des hémorragies dans les quatre quadrants et des veines dilatées et tortueuses. Une occlusion de branche, elle, reste dans un secteur limité par le raphé horizontal. **Quoi faire :** ophtalmologie dans la semaine (OCT, angiographie), bilan TA, glycémie, lipides, FSC ; surveiller l’iris et l’angle chaque mois au début.",
    why: [
      "L’OACR donne une rétine blanche et une tache rouge cerise, avec peu ou pas d’hémorragies.",
      "Une rétinopathie diabétique légère montre quelques microanévrismes aux deux yeux, pas des hémorragies diffuses d’un œil.",
      "Exact : hémorragies des quatre quadrants et veines tortueuses = veine centrale.",
      "Le DPV donne des corps flottants et des éclairs, sans hémorragies rétiniennes diffuses."
    ]
  },
  {
    id: "D-008", module: "D", topic: "r-ovr", type: "cat", level: 2, trap: false,
    stem: "Femme de 74 ans, occlusion ischémique de la veine centrale de l’œil droit il y a 3 semaines (DPAR, nombreux nodules cotonneux). Quel suivi surveille la complication la plus redoutée ?",
    figure: null,
    options: [
      "Champ visuel tous les 6 mois",
      "Examen de l’iris et gonioscopie chaque mois",
      "IRM cérébrale de contrôle à 3 mois",
      "Échographie B et photos du fond d’œil à chaque visite"
    ],
    answer: 1,
    explain: "Après une occlusion ischémique de la veine centrale, la complication redoutée est le glaucome néovasculaire : iris non dilaté et gonioscopie chaque mois pendant 6 mois.",
    deep: "**La complication redoutée :** le glaucome néovasculaire. La rétine ischémique libère du VEGF ; des néovaisseaux poussent sur l’iris et dans l’angle, souvent dans les 3 premiers mois. **Quoi faire :** examen de l’iris non dilaté et gonioscopie chaque mois pendant 6 mois ; laser panrétinien (et anti-VEGF) dès l’apparition de néovaisseaux.",
    why: [
      "Le champ visuel ne détecte pas les néovaisseaux de l’iris, et 6 mois, c’est trop tard.",
      "Exact : on cherche la rubéose et les néovaisseaux de l’angle chaque mois au début.",
      "L’occlusion veineuse n’est pas un AVC ; l’IRM n’est pas le suivi.",
      "L’échographie sert si le fond d’œil est caché ; elle ne montre pas l’angle."
    ]
  },
  {
    id: "D-009", module: "D", topic: "r-diabete", type: "cat", level: 1, trap: false,
    stem: "Homme de 50 ans : diabète de type 2 diagnostiqué cette semaine, vision normale. Quand faire examiner sa rétine (Diabetes Canada) ?",
    figure: null,
    options: [
      "Dans 5 ans, puis chaque année",
      "Maintenant, puis aux 1–2 ans si aucune rétinopathie",
      "Seulement si sa vision baisse",
      "Maintenant, puis aux 5 ans si l’examen est normal"
    ],
    answer: 1,
    explain: "Type 2 : dépistage au diagnostic, car la rétinopathie peut déjà être là, puis aux 1–2 ans sans rétinopathie. Type 1 : chaque année dès 5 ans d’évolution.",
    deep: "**Règle :** dans le type 2, le diabète évolue souvent depuis des années au diagnostic ; une rétinopathie peut déjà être présente. Le dépistage se fait donc **au diagnostic**, par photographies rétiniennes ou fond d’œil dilaté, puis **aux 1–2 ans** s’il n’y a pas de rétinopathie (plus souvent s’il y en a). **Type 1 :** dépistage annuel dès 5 ans d’évolution, à partir de 15 ans.",
    why: [
      "Attendre 5 ans, c’est la règle du type 1, pas du type 2.",
      "Exact : au diagnostic, puis aux 1–2 ans sans rétinopathie.",
      "La rétinopathie, même proliférante, peut ne donner aucun symptôme.",
      "Cinq ans est un intervalle trop long : 1–2 ans sans rétinopathie."
    ]
  },
  {
    id: "D-010", module: "D", topic: "r-diabete", type: "cat", level: 2, trap: false,
    stem: "Femme de 34 ans, diabète de type 1 depuis 20 ans. Les photos de dépistage montrent des néovaisseaux sur la papille ; vision 6/6, aucun symptôme. Quelle conduite ?",
    figure: null,
    options: [
      "Contrôle des photos dans 1 an",
      "Intensifier l’insuline et revoir dans 3 mois",
      "Ophtalmologiste en quelques jours",
      "Aspirine pour prévenir l’hémorragie du vitré"
    ],
    answer: 2,
    explain: "Néovaisseaux sur la papille : forme proliférante, muette jusqu’à l’hémorragie. Ophtalmologiste en quelques jours pour laser panrétinien ou anti-VEGF.",
    deep: "**Ce que c’est :** une rétinopathie diabétique proliférante (néovaisseaux sur la papille), muette jusqu’à ce qu’elle saigne. **Pourquoi vite :** les néovaisseaux saignent dans le vitré et tirent la rétine ; le laser panrétinien ou les anti-VEGF les font régresser. **Glycémie :** à améliorer, mais une baisse très rapide de l’HbA1c peut aggraver transitoirement la rétinopathie : les yeux d’abord.",
    why: [
      "Un an, c’est l’intervalle d’un œil sans rétinopathie, pas d’une forme proliférante.",
      "Le contrôle glycémique aide à long terme ; il ne traite pas des néovaisseaux, et une baisse rapide peut aggraver.",
      "Exact : forme proliférante, traitement oculaire sans tarder.",
      "L’aspirine ne modifie ni l’évolution de la rétinopathie ni le risque d’hémorragie du vitré (Diabetes Canada)."
    ]
  },
  {
    id: "D-011", module: "D", topic: "r-dmla", type: "cat", level: 1, trap: false,
    stem: "Femme de 79 ans avec des drusens connus : depuis 4 jours, les lignes du carrelage ondulent devant son œil gauche. Acuité 6/12 à gauche. Quelle conduite ?",
    figure: null,
    options: [
      "Ophtalmologie en quelques jours : forme humide possible",
      "Rassurer : cataracte, revoir dans 6 mois",
      "Commencer l’AREDS2 et revoir dans 3 mois",
      "Grille d’Amsler à domicile, consulter si la tache grossit"
    ],
    answer: 0,
    explain: "Métamorphopsies nouvelles avec drusens : forme humide jusqu’à preuve du contraire. OCT et anti-VEGF en quelques jours ; plus on traite tôt, plus la vision est préservée.",
    deep: "**Ce que c’est :** des métamorphopsies nouvelles chez une patiente avec des drusens : néovaisseaux (forme humide) jusqu’à preuve du contraire. **Pourquoi vite :** le liquide et le sang sous la macula abîment les photorécepteurs ; plus les anti-VEGF commencent tôt, plus la vision est préservée. **Quoi faire :** ophtalmologie en quelques jours (OCT, angiographie, anti-VEGF).",
    why: [
      "Exact : métamorphopsies nouvelles = forme humide possible, OCT en quelques jours.",
      "La cataracte voile la vision ; elle ne fait pas onduler les lignes.",
      "L’AREDS2 ralentit la forme intermédiaire ; il ne traite pas des néovaisseaux actifs.",
      "L’Amsler sert à repérer le changement ; ici, le changement est déjà là."
    ]
  },
  {
    id: "D-012", module: "D", topic: "r-dmla", type: "cat", level: 2, trap: true,
    stem: "Homme de 70 ans, fumeur depuis 50 ans : gros drusens aux deux yeux (DMLA intermédiaire). Il demande quel supplément prendre. Que lui proposes-tu ?",
    figure: null,
    options: [
      "Aucun : les suppléments ne servent à rien",
      "Oméga-3 à haute dose seulement",
      "AREDS2 et arrêt du tabac",
      "La formule AREDS d’origine, avec bêtacarotène"
    ],
    answer: 2,
    explain: "Forme intermédiaire : AREDS2 et arrêt du tabac. La formule d’origine au bêtacarotène augmente le risque de cancer du poumon chez le fumeur.",
    deep: "**Ce que dit la preuve :** dans la forme intermédiaire, la formule AREDS ralentit l’évolution vers la forme avancée (environ 25 %). **Le piège :** la formule d’origine contenait du bêtacarotène, qui augmente le risque de cancer du poumon chez les fumeurs ; l’AREDS2 l’a remplacé par la lutéine et la zéaxanthine. **Quoi faire :** AREDS2 (vitamines C et E, lutéine, zéaxanthine, zinc, cuivre) et arrêt du tabac.",
    why: [
      "Faux dans la forme intermédiaire : la formule AREDS ralentit la progression.",
      "Les oméga-3 n’ont pas montré de bénéfice dans l’AREDS2.",
      "Exact : AREDS2 sans bêtacarotène, et cesser de fumer.",
      "Piège : le bêtacarotène augmente le risque de cancer du poumon chez le fumeur."
    ]
  },
  {
    id: "D-013", module: "D", topic: "r-hta", type: "cat", level: 1, trap: false,
    stem: "Homme de 45 ans à l’urgence : céphalée, vision floue, TA 232/138. Fond d’œil : papilles gonflées, nodules cotonneux, hémorragies en flammèches. Créatinine élevée. Quelle conduite ?",
    figure: null,
    options: [
      "Nifédipine sublinguale pour normaliser la TA en 30 min",
      "Hospitaliser, antihypertenseur IV, baisse graduelle de la TA",
      "Retour à domicile, nouvel antihypertenseur oral, suivi dans un mois",
      "IRM cérébrale d’abord, traiter la TA selon le résultat"
    ],
    answer: 1,
    explain: "Urgence hypertensive avec atteinte d’organes : hospitaliser, antihypertenseur IV, baisse graduelle (environ 10–15 % la 1re heure, pas plus de 25 % le 1er jour). Une chute brutale cause une ischémie.",
    deep: "**Ce que c’est :** une urgence hypertensive (TA très haute avec atteinte d’organes : rétinopathie sévère, rein). **Pourquoi graduellement :** les organes se sont adaptés à une pression haute ; une chute brutale peut causer une ischémie du cerveau, du rein ou du nerf optique. **Quoi faire :** hospitaliser, antihypertenseur IV titrable, baisse d’environ 10–15 % de la pression moyenne la 1re heure et pas plus de 25 % le 1er jour, puis relais oral.",
    why: [
      "Piège : la nifédipine sublinguale fait chuter la TA de façon imprévisible ; normaliser en 30 min est dangereux.",
      "Exact : urgence hypertensive, baisse contrôlée en milieu surveillé.",
      "Une atteinte d’organe ne se gère pas à domicile.",
      "L’imagerie suit les signes neurologiques ; elle ne doit pas retarder le traitement de la TA."
    ]
  },
  {
    id: "D-014", module: "D", topic: "r-hta", type: "diagnostic", level: 2, trap: false,
    stem: "Au fond d’œil d’une femme de 66 ans hypertendue, tu vois des artérioles fines et des croisements artère-veine pincés, sans hémorragie ni œdème papillaire. TA 150/92, aucun symptôme. Comment classer cette rétinopathie ?",
    figure: null,
    options: [
      "Sévère (maligne) : urgence hypertensive",
      "Modérée : chercher une atteinte d’organe aiguë",
      "Absente : variante normale",
      "Légère : HTA chronique à mieux contrôler"
    ],
    answer: 3,
    explain: "Artérioles fines et croisements pincés sans hémorragie ni papille gonflée : forme légère de Wong-Mitchell, signe d’HTA ancienne. On ajuste le traitement en externe.",
    deep: "**Classification de Wong et Mitchell :** légère = artérioles fines, croisements pincés, fils de cuivre ; modérée = hémorragies, microanévrismes, nodules cotonneux, exsudats ; sévère = forme modérée avec papille gonflée. **Ici :** forme légère, signe d’une HTA ancienne ; on ajuste le traitement en externe, sans baisse rapide.",
    why: [
      "Il faudrait une papille gonflée pour parler de forme sévère.",
      "Il faudrait des hémorragies, nodules cotonneux ou exsudats.",
      "Des croisements pincés sont des signes d’HTA chronique, pas une variante normale.",
      "Exact : forme légère ; mieux contrôler l’HTA en externe."
    ]
  },
  {
    id: "D-015", module: "D", topic: "r-dpv", type: "diagnostic", level: 1, trap: false,
    stem: "Femme de 63 ans : depuis hier, un anneau gris flotte devant l’œil droit et elle voit des éclairs brefs au coin de l’œil le soir. Vision 6/6, champ normal. Diagnostic le plus probable ?",
    figure: null,
    options: [
      "Aura migraineuse visuelle",
      "Décollement postérieur du vitré",
      "Occlusion de l’artère centrale de la rétine",
      "Uvéite antérieure aiguë"
    ],
    answer: 1,
    explain: "Anneau flottant (anneau de Weiss) et éclairs brefs d’un œil après 50 ans : décollement postérieur du vitré. Environ 1 sur 7 cache une déchirure : examen dilaté dans les 24 h.",
    deep: "**Ce que c’est :** le vitré, liquéfié avec l’âge, s’est détaché de la papille ; le tissu arraché autour d’elle flotte sous forme d’anneau (anneau de Weiss). Les éclairs viennent de la traction du vitré sur la rétine périphérique. **Quoi faire :** examen dilaté avec dépression sclérale dans les 24 h (le jour même si nuée de corps flottants, sang ou rideau) et consignes de retour.",
    why: [
      "L’aura touche les deux yeux et dessine des zigzags qui disparaissent en 20–30 min ; elle ne fait pas d’anneau flottant.",
      "Exact : anneau de Weiss et éclairs = DPV ; examen dilaté dans les 24 h.",
      "L’OACR fait perdre la vision brutalement, sans corps flottants ni éclairs.",
      "L’uvéite antérieure donne un œil rouge, douloureux et photophobe."
    ]
  },
  {
    id: "D-016", module: "D", topic: "r-dpv", type: "cat", level: 2, trap: false,
    stem: "Homme de 66 ans : examen dilaté le jour même pour des corps flottants, DPV sans déchirure. Quelle consigne lui donnes-tu en partant ?",
    figure: null,
    options: [
      "Aucun suivi : le DPV est toujours bénin",
      "Repos au lit, tête surélevée, pendant une semaine",
      "Gouttes anti-inflammatoires pour faire disparaître les corps flottants",
      "Revenir le jour même si les symptômes changent"
    ],
    answer: 3,
    explain: "Une déchirure peut apparaître dans les semaines suivant un DPV (environ 3 % en 6 semaines). Le patient doit revenir le jour même si les symptômes changent : nuée, éclairs persistants, rideau, baisse de vision.",
    deep: "**Pourquoi :** le vitré continue de tirer sur la rétine périphérique après le décollement ; une déchirure peut se former plus tard (Hollands, JAMA 2009 : 3,4 % dans les 6 semaines, risque plus élevé si de nouveaux corps flottants apparaissent). **Quoi faire :** consignes écrites, réexamen prévu selon l’ophtalmologiste.",
    why: [
      "Faux : une déchirure peut survenir dans les semaines qui suivent.",
      "Le repos au lit n’empêche pas une déchirure ; il n’est pas recommandé ici.",
      "Aucune goutte ne fait disparaître les corps flottants.",
      "Exact : consignes de retour claires, réexamen prévu."
    ]
  },
  {
    id: "D-017", module: "D", topic: "r-endophtalmie", type: "cat", level: 1, trap: false,
    stem: "Femme de 79 ans, injection d’anti-VEGF il y a 2 jours : œil droit rouge, douloureux, vision qui baisse. Tu vois un petit niveau blanc en bas de la chambre antérieure. Quelle conduite ?",
    figure: null,
    options: [
      "Gouttes antibiotiques et contrôle dans 48 h",
      "Ophtalmologiste le jour même",
      "Corticostéroïde topique et compresses froides",
      "Antibiotique oral et rendez-vous dans la semaine"
    ],
    answer: 1,
    explain: "Douleur, rougeur, baisse de vision et hypopyon quelques jours après une injection : endophtalmie. Ponction et antibiotiques intravitréens le jour même ; la rétine peut être perdue en quelques heures.",
    deep: "**Ce que c’est :** une infection du vitré, le plus souvent par des bactéries de la flore des paupières entrées par l’aiguille. **Pourquoi pas des gouttes ou des comprimés :** ils n’atteignent pas assez le vitré ; seuls les antibiotiques injectés dans le vitré (vancomycine 1 mg/0,1 mL et ceftazidime 2,25 mg/0,1 mL) traitent l’infection. **Quoi faire :** appeler l’ophtalmologiste de garde ou le chirurgien maintenant.",
    why: [
      "Les gouttes n’atteignent pas le vitré ; 48 h, c’est trop tard.",
      "Exact : endophtalmie, antibiotiques intravitréens le jour même.",
      "Un corticostéroïde seul masquerait une infection qui progresse.",
      "Un antibiotique oral pénètre mal dans le vitré ; une semaine, c’est trop tard."
    ]
  },
  {
    id: "D-018", module: "D", topic: "r-endophtalmie", type: "cat", level: 2, trap: true,
    stem: "Homme de 72 ans, cataracte il y a 6 jours : endophtalmie avec hypopyon ; il ne perçoit plus que la lumière. Selon l’Endophthalmitis Vitrectomy Study, quelle prise en charge ?",
    figure: null,
    options: [
      "Antibiotiques intraveineux seuls",
      "Ponction et injection, sans vitrectomie",
      "Gouttes antibiotiques fortifiées aux heures",
      "Vitrectomie immédiate et antibiotiques intravitréens"
    ],
    answer: 3,
    explain: "Dans l’EVS, quand la vision est réduite à la perception lumineuse, la vitrectomie immédiate triple les chances de retrouver 20/40 (33 % contre 11 %). Les antibiotiques IV n’ont rien ajouté.",
    deep: "**Ce que dit l’EVS (1995) :** 420 patients avec endophtalmie dans les 6 semaines suivant une cataracte. Vision « mouvements de la main » ou mieux : ponction et injection aussi efficaces que la vitrectomie. Perception lumineuse seulement : vitrectomie nettement meilleure (20/40 : 33 % contre 11 % ; perte sévère : 20 % contre 47 %). Antibiotiques IV : aucun bénéfice. **Le piège :** croire que la voie IV suffit.",
    why: [
      "Piège : dans l’EVS, les antibiotiques IV n’ont rien ajouté ; ils ne remplacent pas les injections.",
      "C’est la conduite si la vision est « mouvements de la main » ou mieux, pas à la perception lumineuse.",
      "Les gouttes fortifiées traitent une kératite, pas une infection du vitré.",
      "Exact : perception lumineuse seulement = vitrectomie immédiate."
    ]
  },
  // ---------- lot nuit 2 (haiku-ad) ----------
  {
    id: "D-019", module: "D", topic: "r-diabete", type: "cat", level: 1, trap: false,
    stem: "Femme de 27 ans, diabète de type 1 depuis 15 ans, qui planifie une grossesse. Vision normale, aucun examen de la rétine depuis deux ans. Quand doit-elle voir un ophtalmologiste ?",
    figure: null,
    options: [
      "Seulement après l’accouchement, pour ne pas exposer l’enfant aux examens",
      "Avant la conception, idéalement, puis au 1er trimestre de la grossesse",
      "Seulement si elle a des symptômes visuels pendant la grossesse",
      "Une seule fois, à la fin du 3e trimestre"
    ],
    answer: 1,
    explain: "La grossesse peut faire progresser la rétinopathie diabétique. On fait un examen avant la conception idéalement, puis au 1er trimestre, au besoin pendant la grossesse et dans l’année qui suit.",
    why: [
      "Faux : l’examen après l’accouchement ne suffit pas ; il faut aussi le faire avant la conception.",
      "Exact : examen avant la conception idéalement, puis au 1er trimestre.",
      "Faux : la rétinopathie peut progresser sans symptôme ; on ne dépiste pas seulement les symptômes.",
      "Faux : le moment prévu est avant la conception et au 1er trimestre, pas en fin de grossesse."
    ]
  },
  {
    id: "D-020", module: "D", topic: "r-dmla", type: "cat", level: 1, trap: false,
    stem: "Homme de 66 ans avec quelques petits drusens dans les deux yeux, sans gros drusens, sans atrophie et sans néovaisseaux. Il demande s’il doit prendre un supplément AREDS2. Que réponds-tu ?",
    figure: null,
    options: [
      "Oui, dès maintenant, pour ralentir la progression vers la forme avancée",
      "Non : pas de bénéfice dans la forme précoce ; suivi et arrêt du tabac",
      "Oui, la formule d’origine au bêtacarotène, pour apporter de la vitamine A",
      "Oui, seulement si la lecture de près devient difficile"
    ],
    answer: 1,
    explain: "Les suppléments AREDS2 visent la DMLA intermédiaire ou avancée à un œil. L’AREDS n’a montré aucun bénéfice dans la forme précoce : on fait un suivi, un Amsler et on arrête le tabac.",
    why: [
      "Faux : l’AREDS n’a montré aucun bénéfice dans la forme précoce.",
      "Exact : le supplément vise la forme intermédiaire ou avancée à un œil, pas les petits drusens.",
      "Faux : le bêtacarotène augmente le risque de cancer du poumon chez le fumeur ; il ne sert pas ici.",
      "Faux : la lecture de près ne décide pas du supplément ; c’est le stade de la DMLA qui compte."
    ]
  },
  {
    id: "D-021", module: "D", topic: "r-oacr", type: "cat", level: 2, trap: true,
    stem: "Homme de 74 ans, OACR depuis 2 h, vu à l’urgence d’un centre de l’AVC. Le neurologue te demande ce que les essais récents ont montré sur la thrombolyse IV dans l’OACR. Que réponds-tu ?",
    figure: null,
    options: [
      "Une récupération visuelle nettement supérieure à l’aspirine",
      "Aucun risque quand elle est faite avant 4,5 h",
      "Pas de gain visuel démontré, et plus d’effets indésirables : décision au cas par cas avec l’équipe de l’AVC",
      "Elle est contre-indiquée dans toute OACR"
    ],
    answer: 2,
    explain: "Dans TenCRAOS, la ténectéplase n’a pas amélioré la vision de façon significative par rapport à l’aspirine, et elle a causé plus d’effets indésirables, dont une hémorragie intracrânienne mortelle.",
    why: [
      "Faux : la différence de récupération n’était pas significative (p = 0,69).",
      "Faux : la thrombolyse comporte un risque d’hémorragie, même tôt.",
      "Exact : pas de gain visuel significatif, et plus d’effets indésirables, dont une hémorragie fatale.",
      "Elle n’est pas contre-indiquée : l’équipe de l’AVC la discute avant 4,5 h, sans bénéfice visuel démontré."
    ]
  },
  {
    id: "D-022", module: "D", topic: "r-decollement", type: "cat", level: 2, trap: false,
    stem: "Homme de 58 ans, décollement de rétine supérieur bulleux avec une déchirure en haut, macula encore attachée. Tu discutes du traitement avec l’ophtalmologiste. Selon l’essai PIVOT, que faut-il retenir de la rétinopexie pneumatique comparée à la vitrectomie ?",
    figure: null,
    options: [
      "Acuité à 1 an moins bonne, mais succès primaire plus élevé et moins de reprises",
      "Réservée aux décollements où la macula est détachée, jamais aux bulleux supérieurs",
      "Meilleure acuité à 1 an, mais succès primaire plus faible et plus de réinterventions",
      "Aucune différence d’acuité ni de succès, seul le coût change d’un centre à l’autre"
    ],
    answer: 2,
    explain: "Dans PIVOT, la rétinopexie pneumatique a donné une meilleure acuité à 1 an que la vitrectomie, mais un succès primaire plus faible et plus de réinterventions. Le choix se discute avec le chirurgien.",
    why: [
      "Faux : c’est l’inverse, avec la pneumatique la meilleure acuité à 1 an va de pair avec un succès primaire plus faible.",
      "Faux : la rétinopexie pneumatique vise les déchirures supérieures, pas seulement la macula détachée.",
      "Exact : meilleure acuité à 1 an, mais succès primaire plus faible et plus de réinterventions.",
      "Faux : l’essai montre des différences d’acuité à 1 an et de succès primaire."
    ]
  },
  {
    id: "D-023", module: "D", topic: "r-dpv", type: "cat", level: 1, trap: false,
    stem: "Homme de 61 ans, décollement postérieur du vitré (DPV) il y a une semaine. Ce matin, voile brutal et pluie de corps flottants dans l’œil droit. Le fond d’œil est caché par le sang. Quelle est la conduite ?",
    figure: null,
    options: [
      "Rassurer et revoir dans 6 semaines, car le DPV est bénin",
      "Échographie B et examen ophtalmologique le jour même : une déchirure est fréquente",
      "Gouttes antibiotiques, puis contrôle si le voile persiste après une semaine",
      "Anti-VEGF intravitréen sans examen, puisque le sang vient du vitré"
    ],
    answer: 1,
    explain: "Une hémorragie du vitré avec un DPV signale souvent une déchirure. Le fond d’œil étant caché, on fait une échographie B le jour même ; l’ophtalmologiste traite la déchirure si elle est trouvée.",
    why: [
      "Faux : un voile brutal avec du sang n’est pas bénin ; une déchirure doit être exclue le jour même.",
      "Exact : forte probabilité de déchirure ; fond caché, on fait une échographie B le jour même.",
      "Faux : des gouttes ne traitent pas une déchirure, et on n’attend pas une semaine.",
      "Faux : on ne traite pas sans diagnostic ; l’examen vient d’abord."
    ]
  },
  {
    id: "D-024", module: "D", topic: "r-oacr", type: "cat", level: 1, trap: false,
    stem: "Femme de 70 ans, OACR d’un œil il y a 6 h, traitée en urgence. Elle demande quel est le pronostic visuel. Quelle réponse est la plus juste ?",
    figure: null,
    options: [
      "Presque toujours une vision normale en quelques jours",
      "Le pronostic dépend seulement de l’âge, pas du délai de prise en charge",
      "Moins de 20 % des patients retrouvent une vision fonctionnelle",
      "Une récupération complète dans la plupart des cas si l’on agit dans les 24 h"
    ],
    answer: 2,
    explain: "Dans l’OACR, moins de 20 % des patients retrouvent une vision fonctionnelle. Ce pronostic réservé ne retarde pas la prise en charge, qui reste une urgence comme pour un AVC.",
    why: [
      "Faux : la plupart des patients ne retrouvent pas une vision fonctionnelle.",
      "Faux : le pronostic ne dépend pas seulement de l’âge ; la prise en charge reste une urgence.",
      "Exact : moins de 20 % retrouvent une vision fonctionnelle, d’où un pronostic souvent réservé.",
      "Faux : la récupération complète n’est pas la règle dans l’OACR."
    ]
  },
  {
    id: "D-025", module: "D", topic: "r-oacr", type: "cat", level: 2, trap: false,
    stem: "Femme de 77 ans, artérite à cellules géantes suspectée : perte de vision d’un œil depuis 2 jours, céphalée, VS et CRP élevées. Quel traitement corticostéroïde est le plus juste ?",
    figure: null,
    options: [
      "Prednisone 10 mg par jour et attendre le résultat de la biopsie avant d’aller plus haut",
      "Méthylprednisolone IV 250 à 1000 mg par jour jusqu’à 3 jours, puis prednisone 40 à 60 mg par jour",
      "Prednisone 150 mg par jour dès le premier jour, car une dose plus haute agit plus vite",
      "Attendre le résultat de la biopsie avant toute dose, pour ne pas fausser l’histologie"
    ],
    answer: 1,
    explain: "Avec une perte visuelle, on donne de la méthylprednisolone IV 250 à 1000 mg/j jusqu’à 3 jours, puis la prednisone 40 à 60 mg/j, sans attendre la voie orale. Au-delà de 60 mg/j, aucun bénéfice démontré.",
    why: [
      "Faux : une dose aussi basse ne suffit pas, et la biopsie ne doit pas retarder le traitement.",
      "Exact : bolus IV en cas de perte visuelle, puis prednisone 40 à 60 mg/j sans retard.",
      "Faux : au-delà de 60 mg/j, aucun bénéfice n’est démontré.",
      "Faux : la biopsie se fait dans les 2 semaines, mais le traitement ne doit pas attendre son résultat."
    ]
  },
  {
    id: "D-026", module: "D", topic: "r-diabete", type: "cat", level: 1, trap: false,
    stem: "Homme de 63 ans, diabète de type 2. Rétinopathie non proliférante, avec un œdème maculaire qui touche le centre de la macula : vision 6/12. Quelle option de traitement est la plus adaptée ?",
    figure: null,
    options: [
      "Laser panrétinien d’emblée, pour réduire le VEGF de la rétine périphérique",
      "Anti-VEGF intravitréen, mensuel au début : meilleure vision que le laser pour l’œdème central",
      "Observation seule, car l’œdème central régresse en général tout seul avec le temps",
      "Vitrectomie d’emblée, pour retirer le vitré qui tire sur la macula"
    ],
    answer: 1,
    explain: "Dans l’œdème maculaire diabétique qui touche le centre, les anti-VEGF intravitréens donnent une meilleure vision que le laser ; ils se donnent d’abord chaque mois. Le laser panrétinien vise surtout la forme proliférante.",
    why: [
      "Faux : le laser panrétinien traite la périphérie ; il est surtout réservé à la forme proliférante.",
      "Exact : les anti-VEGF font mieux que le laser pour l’œdème central, avec des injections mensuelles au début.",
      "Faux : un œdème qui touche le centre fait baisser la vision ; on ne se contente pas de l’observer.",
      "Faux : la vitrectomie n’est pas le traitement d’emblée de cet œdème maculaire."
    ]
  },
  {
    id: "D-027", module: "D", topic: "r-hcq", type: "cat", level: 1, trap: false,
    stem: "Femme de 55 ans, 62 kg, lupus : hydroxychloroquine 400 mg/jour depuis 6 mois, aucun symptôme visuel. Quelle est la bonne conduite ?",
    figure: null,
    options: [
      "Poursuivre telle quelle : 400 mg/jour est la dose standard",
      "Faire baisser la dose avec le prescripteur : près de 6,5 mg/kg/jour",
      "Arrêter le médicament et référer en urgence en ophtalmologie",
      "Calculer la dose sur le poids idéal de la patiente"
    ],
    answer: 1,
    explain: "La limite est de 5 mg/kg/jour de poids réel : pour 62 kg, environ 310 mg. À 400 mg, la dose dépasse 6 mg/kg. On ajuste avec le prescripteur ; ni urgence ni arrêt.",
    deep: "**Le calcul :** 400 mg ÷ 62 kg ≈ 6,5 mg/kg/jour, au-dessus de 5 mg/kg. **Pourquoi c’est important :** le risque de toxicité rétinienne dépend de la dose par kilo de poids réel et de la durée ; à 5 mg/kg ou moins, il reste inférieur à 2 % pendant 10 ans. **Quoi faire :** prévenir le prescripteur, qui pèse aussi le contrôle de la maladie. Une dose fixe de 400 mg ne respecte 5 mg/kg qu’à partir de 80 kg ; le poids idéal n’est plus recommandé, car il fait surdoser les personnes minces.",
    why: [
      "Piège : 400 mg convient à partir de 80 kg ; ici, la dose est trop haute.",
      "Exact : 5 mg/kg de poids réel donne environ 310 mg ; on ajuste avec le prescripteur.",
      "Aucun signe de toxicité : ni urgence ni arrêt ; le médicament est souvent précieux pour la maladie.",
      "Le poids idéal n’est plus recommandé : il fait surdoser les personnes minces."
    ]
  },
  {
    id: "D-028", module: "D", topic: "r-hcq", type: "cat", level: 1, trap: false,
    stem: "Femme de 60 ans, polyarthrite : hydroxychloroquine 300 mg/jour (60 kg) depuis 7 ans, reins normaux, aucun symptôme. Son fond d’œil dilaté de routine est normal. Que faut-il prévoir ?",
    figure: null,
    options: [
      "OCT maculaire et champ visuel 10-2, puis chaque année",
      "Rien de plus : un fond d’œil normal suffit",
      "Une grille d’Amsler à domicile, revue dans 5 ans",
      "Arrêter le médicament par précaution et le remplacer par un autre antirhumatismal"
    ],
    answer: 0,
    explain: "Après 5 ans, le dépistage est annuel : OCT maculaire et champ 10-2. Un fond d’œil normal n’écarte pas une toxicité débutante ; l’œil de bœuf est un stade tardif.",
    deep: "**Ce qu’on cherche :** une atteinte silencieuse et irréversible des photorécepteurs autour de la fovéa. **Pourquoi pas le fond d’œil :** il reste normal au début ; la maculopathie en œil de bœuf est tardive. **Calendrier :** examen de base la 1re année, puis dépistage annuel à partir de 5 ans sans facteur de risque (AAO 2016, énoncé commun de 2020, Association canadienne de rhumatologie). La dose, ici 5 mg/kg, est dans la cible.",
    why: [
      "Exact : OCT maculaire et champ 10-2 chaque année après 5 ans.",
      "Piège : le fond d’œil est normal au début ; il ne dépiste pas.",
      "L’Amsler et la vision des couleurs ne sont pas des tests de dépistage de l’hydroxychloroquine.",
      "Aucun signe de toxicité : on dépiste, on n’arrête pas par précaution."
    ]
  },
  {
    id: "D-029", module: "D", topic: "r-hcq", type: "diagnostic", level: 2, trap: true,
    stem: "Quatre patients prennent la même dose raisonnable d’hydroxychloroquine depuis 3 ans. Lequel faut-il dépister chaque année, sans attendre 5 ans ?",
    figure: null,
    options: [
      "Un homme de 74 ans, sans autre maladie",
      "Une femme de 38 ans, sans autre médicament",
      "Un homme de 50 ans qui a une maladie du foie",
      "Une femme de 62 ans qui prend aussi du tamoxifène"
    ],
    answer: 3,
    explain: "Le tamoxifène multiplie le risque d’environ 4 à 5 fois. L’âge et la maladie du foie n’ont pas de lien démontré avec la toxicité ; l’insuffisance rénale, elle, compte.",
    deep: "**Facteurs de risque :** dose par kilo, durée, insuffisance rénale (le médicament s’accumule), tamoxifène (rapport de cotes d’environ 4,6 dans l’étude de Melles et Marmor, 2014) et maladie de la macula déjà présente. **Pièges :** l’âge et la maladie du foie n’ont pas de lien démontré (AAO 2016). **Quoi faire :** avec un facteur de risque, dépistage annuel sans attendre 5 ans.",
    why: [
      "L’âge seul n’est pas un facteur de risque démontré.",
      "Sans facteur de risque : dépistage annuel à partir de 5 ans.",
      "La maladie du foie n’est pas un facteur de risque démontré ; c’est la maladie rénale qui compte.",
      "Exact : le tamoxifène multiplie le risque d’environ 4 à 5 fois."
    ]
  },
  {
    id: "D-030", module: "D", topic: "r-hcq", type: "cat", level: 2, trap: true,
    stem: "Homme de 66 ans, hydroxychloroquine depuis 9 ans à 5 mg/kg. Le champ 10-2 de dépistage montre un défaut paracentral isolé ; l’OCT est normal, le patient ne se plaint de rien. Quelle est la suite ?",
    figure: null,
    options: [
      "Arrêter l’hydroxychloroquine dès aujourd’hui, puis revoir la dose",
      "Refaire le test ; s’il se confirme, rétinologue",
      "Ignorer le résultat : un seul champ ne compte pas",
      "Demander une angiographie à la fluorescéine"
    ],
    answer: 1,
    explain: "Un défaut de champ isolé n’est pas définitif : on refait le test. S’il se répète ou si l’OCT change, rétinologue (autofluorescence, ERG multifocal) et arrêt décidé avec le prescripteur.",
    deep: "**Principe :** un résultat limite ne justifie pas d’arrêter le médicament ; on refait le test ou on réfère pour autofluorescence et ERG multifocal. **Pourquoi :** le champ donne des faux positifs (fatigue, erreurs), et l’hydroxychloroquine est souvent précieuse pour la maladie de fond. **Décision :** partagée entre le patient, le prescripteur et l’ophtalmologiste (énoncé commun de 2020).",
    why: [
      "Piège : on n’arrête pas à la légère sur un résultat limite ; la décision est partagée.",
      "Exact : confirmer, puis rétinologue et décision partagée avec le prescripteur.",
      "Un défaut isolé peut être un faux positif, mais on le vérifie ; on ne l’ignore pas.",
      "L’angiographie à la fluorescéine n’est pas un test de dépistage recommandé."
    ]
  },
  {
    id: "D-031", module: "D", topic: "r-hcq", type: "diagnostic", level: 2, trap: false,
    stem: "Homme d’origine asiatique, 58 ans, hydroxychloroquine à dose adéquate depuis 7 ans. Quelle adaptation du dépistage est recommandée ?",
    figure: null,
    options: [
      "OCT à balayage plus large et champ 24-2 ou 30-2",
      "Aucun dépistage : le risque est plus faible",
      "Seulement le champ 10-2, comme pour tous les patients, sans élargir l’OCT",
      "Un fond d’œil dilaté chaque année suffit, sans OCT ni champ visuel"
    ],
    answer: 0,
    explain: "Chez les patients d’origine asiatique, l’atteinte est plutôt péricentrale, près des arcades vasculaires. Un OCT étroit et un 10-2 peuvent la manquer : on élargit l’OCT et on utilise un 24-2 ou un 30-2.",
    deep: "**Ce qui change :** le siège de l’atteinte. Elle se trouve loin de la fovéa, près des arcades vasculaires, au lieu de l’anneau parafovéal classique. **Quoi faire :** OCT à balayage plus large et champ 24-2 ou 30-2 (AAO 2016 ; énoncé commun de 2020). Le reste du calendrier est le même.",
    why: [
      "Exact : l’atteinte est péricentrale ; on élargit l’OCT et le champ.",
      "Faux : c’est le siège de l’atteinte qui change ; le dépistage reste nécessaire.",
      "Un 10-2 seul peut manquer une atteinte plus loin de la fovéa.",
      "Le fond d’œil seul n’est pas un test de dépistage."
    ]
  },
  {
    id: "D-032", module: "D", topic: "r-hcq", type: "diagnostic", level: 2, trap: false,
    stem: "Femme de 46 ans, traitée pour une tuberculose depuis 4 mois : baisse bilatérale, indolore et symétrique de la vision centrale, difficulté avec le rouge et le vert, fond d’œil normal. Quel médicament est le plus probablement en cause ?",
    figure: null,
    options: [
      "Éthambutol",
      "Topiramate",
      "Amiodarone",
      "Prednisone"
    ],
    answer: 0,
    explain: "L’éthambutol cause une neuropathie optique toxique : perte bilatérale, indolore et symétrique de la vision centrale, dyschromatopsie rouge-vert, fond d’œil souvent normal au début. Vérifier la vision chaque mois ; arrêt avec le prescripteur.",
    deep: "**Ce que c’est :** une neuropathie optique toxique, dépendante de la dose et de la durée (reins, âge, hypertension). **Indices :** perte bilatérale, indolore, symétrique, dyschromatopsie, fond d’œil souvent normal au début. **Quoi faire :** examen de base avant le traitement, vérification mensuelle de la vision centrale, arrêt décidé avec le prescripteur : stopper vite compte, et seule une partie des patients récupèrent.",
    why: [
      "Exact : neuropathie optique toxique, bilatérale, indolore, avec dyschromatopsie.",
      "Le topiramate donne une fermeture de l’angle des deux yeux avec myopie brutale, pas cette perte indolore.",
      "L’amiodarone donne surtout une cornée verticillée bénigne ; sa neuropathie optique est rare et gonfle la papille.",
      "La prednisone peut élever la PIO et causer une cataracte, pas ce tableau."
    ]
  }
]);
