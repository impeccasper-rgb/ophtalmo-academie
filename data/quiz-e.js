var G = (typeof window !== 'undefined') ? window : globalThis;
G.OPH = G.OPH || {};

// QCM du module E (urgences et traumatisme) : 2–3 par fiche. Même schéma que quiz-d (docs/SCHEMA.md §2), avec « deep ».
G.OPH.quiz = (G.OPH.quiz || []).concat([
  {
    id: "E-001", module: "E", topic: "u-oeil-rouge", type: "cat", level: 1, trap: false,
    stem: "Femme de 34 ans, porteuse de lentilles : œil gauche rouge et douloureux depuis la veille, photophobie. Une petite tache blanche est visible sur la cornée. Quelle conduite ?",
    figure: null,
    options: [
      "Antibiotique topique, puis revoir dans une semaine",
      "Ophtalmologiste immédiatement, sans la lentille",
      "Goutte de corticoïde pour calmer l’inflammation",
      "Goutte anesthésiante pour la nuit, revoir demain"
    ],
    answer: 1,
    explain: "Lentilles, douleur, photophobie et tache blanche : kératite bactérienne jusqu’à preuve du contraire. Retirer la lentille, ophtalmologiste immédiatement pour prélèvement et antibiotique intensif.",
    deep: "**Ce que c’est :** une kératite bactérienne probable ; chez le porteur de lentilles, Pseudomonas est le germe à craindre, et il peut perforer la cornée en peu de temps. **Pourquoi immédiatement :** l’ophtalmologiste gratte l’infiltrat pour la culture et commence un antibiotique intensif (fiche Kératite bactérienne). **Pièges :** un corticoïde ou une goutte anesthésiante à emporter aggravent l’infection ; garder la lentille et son étui pour la culture.",
    why: [
      "Une semaine, c’est laisser un ulcère à Pseudomonas progresser ; la dose et le choix relèvent de l’ophtalmologiste.",
      "Exact : kératite jusqu’à preuve du contraire ; prélèvement et antibiotique intensif immédiatement.",
      "Un corticoïde sans lampe à fente aggrave une kératite infectieuse.",
      "Une goutte anesthésiante à emporter masque l’aggravation et abîme l’épithélium."
    ]
  },
  {
    id: "E-002", module: "E", topic: "u-oeil-rouge", type: "diagnostic", level: 1, trap: false,
    stem: "Homme de 70 ans sous apixaban : nappe rouge vif, plate et bien limitée sur la sclère de l’œil droit depuis ce matin. Ni douleur ni écoulement, acuité 6/6, cornée claire. Quelle conduite ?",
    figure: null,
    options: [
      "Ophtalmologiste immédiatement, par précaution",
      "Antibiotique topique pendant 7 jours",
      "Rassurer et prendre la TA",
      "Cesser l’apixaban jusqu’à la résorption"
    ],
    answer: 2,
    explain: "Hémorragie sous-conjonctivale : bénigne, sans drapeau rouge. Rassurer, prendre la TA ; elle se résorbe en 2 à 3 semaines sans traitement.",
    deep: "**Ce que c’est :** du sang sous la conjonctive, souvent après un effort, une toux ou sous anticoagulant. **Pourquoi rassurer :** vision normale, aucune douleur, cornée claire, pupille normale : aucun drapeau rouge. **Quoi vérifier :** la TA ; un INR sous warfarine ; un bilan de coagulation si les épisodes se répètent. Après un trauma, une nappe bombée tout autour de la cornée fait chercher une plaie du globe.",
    why: [
      "Aucun drapeau rouge : pas besoin de l’ophtalmologiste en urgence.",
      "Il n’y a pas d’infection : l’antibiotique est inutile.",
      "Exact : bénin ; la TA vaut d’être prise, la récidive mérite un bilan.",
      "Le risque d’arrêter l’anticoagulant dépasse de loin celui d’une hémorragie sous-conjonctivale."
    ]
  },
  {
    id: "E-003", module: "E", topic: "u-oeil-rouge", type: "cat", level: 2, trap: true,
    stem: "Homme de 41 ans : œil droit rouge depuis 3 jours, douleur, photophobie, vision 6/12. Fluorescéine négative. La rougeur forme une couronne autour de la cornée et la pupille droite est plus petite. Un collègue propose des gouttes de corticoïde. Ta réponse ?",
    figure: null,
    options: [
      "D’accord : c’est une conjonctivite irritative",
      "Non : lampe à fente d’abord, immédiatement",
      "D’accord, avec une goutte anesthésiante en plus",
      "Non : antibiotique seul, revoir dans une semaine"
    ],
    answer: 1,
    explain: "Photophobie, injection ciliaire, petite pupille : iritis probable. Le corticoïde est son traitement, mais seulement après la lampe à fente, qui écarte une kératite herpétique et mesure la PIO.",
    deep: "**Ce que c’est :** une uvéite antérieure (iritis) probable : couronne rouge au limbe, photophobie, myosis, vision un peu baissée. **Le piège :** le corticoïde traite l’iritis, mais à l’aveugle il peut aggraver une kératite herpétique ou fongique et faire monter la PIO. **Quoi faire :** ophtalmologiste immédiatement ; lampe à fente (cellules dans la chambre antérieure), PIO, puis corticoïde et cycloplégique prescrits et suivis par lui.",
    why: [
      "Une conjonctivite ne fait ni couronne au limbe, ni photophobie, ni myosis.",
      "Exact : iritis probable ; le corticoïde vient après la lampe à fente, prescrit par l’ophtalmologiste.",
      "Une goutte anesthésiante à emporter est toujours une erreur.",
      "Ce n’est pas une infection bactérienne, et une semaine laisse l’inflammation s’installer."
    ]
  },
  {
    id: "E-004", module: "E", topic: "u-globe-ouvert", type: "cat", level: 1, trap: false,
    stem: "Homme de 38 ans : il frappait un clou au marteau quand quelque chose a heurté son œil droit. Vision 6/24, pupille en goutte vers 4 h. Quelle conduite initiale ?",
    figure: null,
    options: [
      "Pansement compressif, puis ophtalmologiste le lendemain matin",
      "IRM des orbites pour localiser le fragment métallique",
      "Coque rigide, à jeun, TDM ; appeler l’ophtalmologiste",
      "Onguent antibiotique et rendez-vous en clinique demain"
    ],
    answer: 2,
    explain: "Marteau sur métal et pupille en goutte : globe ouvert avec corps étranger possible. Coque rigide sans pression, à jeun, antiémétique, tétanos, antibiotique IV, TDM des orbites, ophtalmologiste immédiatement.",
    deep: "**Ce que c’est :** un globe ouvert, probablement par un éclat métallique projeté à haute vitesse ; la pupille pointe vers la plaie. **Quoi faire :** coque rigide appuyée sur l’os, rien dessous ; à jeun, analgésie, antiémétique, tétanos, antibiotique IV selon le protocole ; TDM des orbites en coupes fines ; ophtalmologiste immédiatement pour une fermeture au bloc, en général dans les 24 h. **Pièges :** pansement compressif, onguent, IRM.",
    why: [
      "Un pansement compressif appuie sur le globe et peut en chasser le contenu ; attendre au lendemain retarde la fermeture.",
      "L’IRM peut déplacer un fragment métallique et déchirer l’œil : TDM seulement.",
      "Exact : protéger sans appuyer, préparer le bloc et appeler sans attendre l’imagerie.",
      "Rien ne doit entrer dans un globe ouvert avant la fermeture, et c’est une urgence immédiate."
    ]
  },
  {
    id: "E-005", module: "E", topic: "u-globe-ouvert", type: "cat", level: 2, trap: true,
    stem: "Tu viens de poser une coque rigide sur un œil avec une plaie cornéenne qui laisse sortir de l’iris. L’infirmière propose une goutte anesthésiante et un onguent antibiotique pour le confort du patient. Que réponds-tu ?",
    figure: null,
    options: [
      "D’accord pour les deux, c’est plus confortable",
      "L’onguent seulement, pour prévenir l’infection",
      "La goutte seulement, pour mieux examiner l’œil",
      "Aucun des deux"
    ],
    answer: 3,
    explain: "Rien dans un globe ouvert avant la fermeture : un onguent peut pénétrer dans l’œil, et toute manipulation risque de faire sortir son contenu. Antibiotique par voie IV, analgésie par voie générale.",
    deep: "**Le piège :** vouloir bien faire avec des gouttes ou un onguent. **Pourquoi non :** l’onguent peut entrer dans l’œil par la plaie et l’instillation oblige à écarter les paupières, ce qui appuie sur le globe. **Quoi faire :** coque rigide, analgésie et antiémétique par voie générale, antibiotique IV selon le protocole, ophtalmologiste immédiatement.",
    why: [
      "Les deux obligent à manipuler l’œil, et l’onguent peut entrer par la plaie.",
      "L’antibioprophylaxie se donne par voie IV ; l’onguent peut pénétrer dans l’œil.",
      "L’examen détaillé revient à l’ophtalmologiste ; écarter les paupières appuie sur le globe.",
      "Exact : rien dans l’œil avant la fermeture ; analgésie et antibiotique par voie générale."
    ]
  },
  {
    id: "E-006", module: "E", topic: "u-globe-ouvert", type: "diagnostic", level: 2, trap: false,
    stem: "Femme de 81 ans, chute sur le coin d’une table : œil gauche avec une hémorragie sous-conjonctivale bombée tout autour de la cornée ; elle perçoit seulement la lumière. Pupille ronde, pas de plaie visible. Que crains-tu ?",
    figure: null,
    options: [
      "Une hémorragie sous-conjonctivale bénigne",
      "Une rupture de la sclère cachée sous la conjonctive",
      "Une conjonctivite hémorragique virale",
      "Une simple contusion des paupières"
    ],
    answer: 1,
    explain: "Choc violent, chémosis hémorragique à 360° et vision effondrée : rupture du globe cachée jusqu’à preuve du contraire. Coque, à jeun, TDM, ophtalmologiste immédiatement.",
    deep: "**Ce que c’est :** une rupture du globe probable. Le choc fait éclater la sclère là où elle est mince (limbe, derrière les muscles) ; la conjonctive intacte et le sang par-dessus cachent la plaie. **Indices :** chémosis hémorragique bombé à 360°, vision très basse, chambre anormale. **Quoi faire :** coque rigide, à jeun, antiémétique, TDM des orbites, ophtalmologiste immédiatement ; pas de tonométrie.",
    why: [
      "Une hémorragie bénigne est plate et limitée, sans baisse de vision ; ici, tout va contre.",
      "Exact : la sclère éclate sous une conjonctive intacte ; la vision effondrée le confirme presque.",
      "Le contexte est un choc direct, pas une infection, et la vision ne serait pas effondrée.",
      "Une contusion des paupières n’explique ni le chémosis à 360° ni la perte de vision."
    ]
  },
  {
    id: "E-007", module: "E", topic: "u-vision-brutale", type: "cat", level: 1, trap: false,
    stem: "Femme de 68 ans, hypertendue : hier, un voile noir a couvert la vision de son œil gauche pendant 5 minutes, puis tout est revenu. Ce matin, examen et fond d’œil normaux. Quelle conduite ?",
    figure: null,
    options: [
      "Rassurer : la vision et l’examen sont normaux",
      "Ophtalmologie en clinique externe d’ici un mois",
      "Bilan d’AVC sans délai ; VS et CRP",
      "Aspirine, puis IRM en clinique externe dans quelques semaines"
    ],
    answer: 2,
    explain: "Amaurose fugace : un AIT de la rétine, avec le même risque d’AVC dans les jours suivants. Bilan d’AVC sans délai et, dès 50 ans, VS et CRP pour l’artérite.",
    deep: "**Ce que c’est :** une amaurose fugace, l’AIT de l’œil : un embole (carotide, cœur) a bouché brièvement l’artère de la rétine. **Pourquoi sans délai :** le risque d’AVC est le plus élevé dans les premiers jours ; le bilan (IRM de diffusion, carotides, rythme cardiaque) se fait comme pour un AIT. **Dès 50 ans :** VS, CRP et plaquettes, car l’artérite à cellules géantes peut aussi donner des épisodes transitoires.",
    why: [
      "Piège : un examen normal après un AIT n’enlève pas le risque d’AVC des jours suivants.",
      "Un mois, c’est rater la période où le risque d’AVC est le plus haut.",
      "Exact : AIT de la rétine ; bilan d’AVC sans délai, et l’artérite à éliminer.",
      "Un bilan dans quelques semaines arrive après la fenêtre où l’AVC est le plus probable."
    ]
  },
  {
    id: "E-008", module: "E", topic: "u-vision-brutale", type: "diagnostic", level: 2, trap: false,
    stem: "Homme de 66 ans : depuis ce matin, il se cogne contre les objets à sa droite. Acuité 6/6 aux deux yeux, pupilles et fond d’œil normaux. Au champ au doigt, la moitié droite du champ manque aux deux yeux. Où est la lésion ?",
    figure: null,
    options: [
      "Le nerf optique droit",
      "Le chiasma optique",
      "La voie visuelle gauche, après le chiasma",
      "La rétine nasale des deux yeux"
    ],
    answer: 2,
    explain: "Même moitié du champ perdue aux deux yeux, pupilles et fond d’œil normaux : lésion derrière le chiasma, du côté opposé (voie visuelle gauche). Brutal à 66 ans : AVC jusqu’à preuve du contraire, urgence neurologique.",
    deep: "**Règle :** en avant du chiasma, la lésion touche un œil ; en arrière, elle touche la même moitié du champ des deux yeux (hémianopsie latérale homonyme), du côté opposé à la lésion. **Indices :** pupilles et fond d’œil normaux, car la voie est atteinte après la rétine et le nerf. **Quoi faire :** code AVC, imagerie cérébrale sans délai ; le patient ne doit pas conduire.",
    why: [
      "Le nerf optique droit donnerait une baisse de l’œil droit seulement, avec un DPAR.",
      "Le chiasma donne une perte des deux moitiés externes (bitemporale), pas de la même moitié.",
      "Exact : même moitié droite aux deux yeux = voie visuelle gauche, derrière le chiasma ; AVC à craindre.",
      "La rétine nasale des deux yeux correspond aux deux champs temporaux, pas à la même moitié."
    ]
  },
  {
    id: "E-009", module: "E", topic: "u-vision-brutale", type: "physiopathologie", level: 2, trap: true,
    stem: "Homme diabétique de 58 ans : depuis ce matin, l’œil droit ne fait que compter les doigts. Reflet rouge terne, fond d’œil invisible, pas de DPAR franc. Que suggère l’absence de DPAR ?",
    figure: null,
    options: [
      "Une atteinte du nerf optique droit",
      "Un trouble des milieux ; la rétine semble fonctionner",
      "Une occlusion de l’artère centrale de la rétine",
      "Un décollement total de la rétine droite"
    ],
    answer: 1,
    explain: "Un trouble des milieux, même dense (hémorragie du vitré), donne peu ou pas de DPAR : la rétine reçoit encore assez de lumière. Échographie B et ophtalmologiste immédiatement pour voir la rétine derrière le sang.",
    deep: "**Mécanisme :** le DPAR mesure la quantité de signal transmise par la rétine et le nerf. Le sang dans le vitré diffuse la lumière sans la bloquer complètement : peu ou pas de DPAR. **Le piège :** une baisse sévère sans DPAR n’est pas une atteinte du nerf. Un DPAR net derrière une hémorragie ferait craindre une rétine décollée. **Quoi faire :** échographie B, ophtalmologiste immédiatement (déchirure, décollement, rétinopathie proliférante).",
    why: [
      "Une atteinte du nerf optique donne un DPAR franc.",
      "Exact : les milieux troubles diffusent la lumière ; la rétine et le nerf transmettent encore.",
      "Une OACR donne un DPAR et une rétine blanche, avec un reflet rouge souvent conservé.",
      "Un décollement total donne un DPAR net ; c’est justement ce qu’on cherche à l’échographie B."
    ]
  },
  {
    id: "E-010", module: "E", topic: "u-hematome-retrobulbaire", type: "cat", level: 1, trap: false,
    stem: "Homme de 78 ans sous apixaban, chute sur le visage il y a 1 h : œil gauche proptosé, paupières dures, vision 6/60, DPAR gauche, PIO 54 mmHg. Aucun signe de globe ouvert. Prochaine étape ?",
    figure: null,
    options: [
      "TDM des orbites d’abord, puis décider selon l’image",
      "Canthotomie et cantholyse, maintenant",
      "Mannitol IV, puis réévaluer dans deux heures",
      "Pansement compressif pour arrêter le saignement"
    ],
    answer: 1,
    explain: "Proptose tendue, DPAR, PIO très haute et vision qui baisse : syndrome compartimental de l’orbite. Canthotomie latérale et cantholyse inférieure maintenant ; la TDM vient après.",
    deep: "**Ce que c’est :** un hématome rétrobulbaire, favorisé par l’anticoagulant, dans une orbite qui ne peut pas grossir. **Pourquoi maintenant :** le nerf optique souffre déjà (DPAR, 6/60) ; le délai utile se compte en heures, et le diagnostic est clinique. **Quoi faire :** canthotomie latérale et cantholyse inférieure au chevet, puis TDM ; acétazolamide en appoint seulement ; ophtalmologiste immédiatement.",
    why: [
      "Attendre l’image laisse le nerf optique s’abîmer ; le diagnostic est clinique.",
      "Exact : décompression au chevet ; la TDM viendra après.",
      "Un traitement médical ne remplace jamais la décompression, et deux heures, c’est trop.",
      "Un pansement compressif augmente encore la pression dans l’orbite."
    ]
  },
  {
    id: "E-011", module: "E", topic: "u-hematome-retrobulbaire", type: "anatomie", level: 2, trap: false,
    stem: "Pendant la canthotomie pour un hématome rétrobulbaire, quelle structure faut-il couper pour libérer la paupière et décomprimer l’orbite ?",
    figure: null,
    options: [
      "La branche inférieure du tendon canthal latéral",
      "Le tendon canthal médial, près des voies lacrymales",
      "Le muscle droit latéral, au ras du globe",
      "Le septum de la paupière supérieure"
    ],
    answer: 0,
    explain: "On coupe le canthus latéral, puis la branche inférieure du tendon canthal latéral : la paupière inférieure devient libre et l’orbite se décomprime.",
    deep: "**Anatomie :** les tendons canthaux attachent les paupières au rebord de l’orbite ; tant qu’ils tiennent, la paupière bloque l’œil poussé en avant. **Le geste :** incision du canthus latéral de 1 à 2 cm, puis section de la branche inférieure du tendon, en visant vers le bas et le rebord. **Contrôle :** la paupière inférieure doit devenir libre ; si la pression reste haute, couper la branche supérieure.",
    why: [
      "Exact : la paupière inférieure devient libre et la pression chute.",
      "Le tendon médial est loin du geste et proche des voies lacrymales, qu’on abîmerait.",
      "Couper un muscle droit n’ouvre pas l’orbite et abîme la motilité.",
      "Le septum n’est pas ce qui retient l’œil ; le geste porte sur le tendon canthal latéral."
    ]
  },
  {
    id: "E-012", module: "E", topic: "u-hematome-retrobulbaire", type: "cat", level: 2, trap: true,
    stem: "Après une chute, un homme a une proptose tendue de l’œil droit, une pupille en goutte et un hyphéma. La PIO n’est pas mesurée. Un collègue prépare une canthotomie. Que fais-tu ?",
    figure: null,
    options: [
      "Tu l’aides : la proptose impose la décompression",
      "Tu l’arrêtes : coque, ophtalmologiste",
      "Tu mesures d’abord la PIO au tonomètre à aplanation",
      "Tu demandes d’abord une IRM des orbites en urgence"
    ],
    answer: 1,
    explain: "Pupille en goutte et hyphéma après un choc : globe ouvert probable. La canthotomie est alors contre-indiquée ; coque rigide, à jeun, TDM, ophtalmologiste immédiatement.",
    deep: "**Le piège :** voir la proptose et oublier de chercher un globe ouvert. **Pourquoi non :** sur un globe ouvert, la canthotomie est une contre-indication absolue ; manipuler l’orbite peut faire sortir le contenu de l’œil. **Quoi faire :** coque rigide sans pression, à jeun, antiémétique, TDM des orbites (jamais d’IRM si du métal est possible), ophtalmologiste immédiatement.",
    why: [
      "Une pupille en goutte et un hyphéma font craindre un globe ouvert : contre-indication absolue.",
      "Exact : globe ouvert probable ; protéger, ne pas décomprimer.",
      "La tonométrie appuie sur un globe peut-être ouvert.",
      "L’IRM est interdite tant qu’un corps étranger métallique est possible, et elle retarde la prise en charge."
    ]
  },
  {
    id: "E-013", module: "E", topic: "u-fracture-orbite", type: "cat", level: 1, trap: true,
    stem: "Garçon de 12 ans, coup de genou au visage au soccer : l’œil droit est blanc, sans ecchymose, mais il ne monte plus ; nausées, vomissements, pouls à 48. Quelle conduite ?",
    figure: null,
    options: [
      "Glace et revoir dans 2 semaines si la diplopie persiste",
      "TDM et chirurgien de l’orbite immédiatement",
      "Antiémétique et congé : simple commotion",
      "IRM cérébrale pour une cause centrale des vomissements"
    ],
    answer: 1,
    explain: "Œil blanc, élévation impossible, nausées et bradycardie chez un enfant : fracture du plancher en trappe avec muscle incarcéré. TDM et chirurgie urgente, idéalement dans les 24 à 48 h.",
    deep: "**Ce que c’est :** une fracture en trappe : l’os souple de l’enfant s’ouvre puis se referme sur le droit inférieur. **Pourquoi c’est trompeur :** peu de signes externes (œil blanc) et TDM parfois presque normale ; nausées, vomissements et bradycardie viennent du réflexe oculocardiaque. **Quoi faire :** TDM des orbites en coupes fines et chirurgien de l’orbite immédiatement ; libérer le muscle tôt évite la fibrose et la diplopie permanente.",
    why: [
      "Attendre laisse le muscle pincé souffrir : la trappe est une urgence.",
      "Exact : trappe avec muscle incarcéré ; chirurgie urgente.",
      "Piège : les vomissements et la bradycardie viennent du muscle pincé, pas d’une commotion.",
      "La cause est dans l’orbite ; l’IRM retarde et ne montre pas mieux la trappe."
    ]
  },
  {
    id: "E-014", module: "E", topic: "u-fracture-orbite", type: "anatomie", level: 1, trap: false,
    stem: "Après un coup de poing sur l’œil gauche, un homme a la joue, l’aile du nez et la lèvre supérieure engourdies. Quelle structure est atteinte ?",
    figure: null,
    options: [
      "Le nerf infraorbitaire, branche de V2",
      "Le nerf facial dans la glande parotide",
      "Le nerf optique, comprimé à l’apex de l’orbite",
      "Le nerf oculomoteur commun, dans le sinus caverneux"
    ],
    answer: 0,
    explain: "Le nerf infraorbitaire (V2) passe dans le plancher de l’orbite : une fracture du plancher l’étire ou le comprime et engourdit la joue, l’aile du nez et la lèvre supérieure.",
    deep: "**Anatomie :** le plancher de l’orbite est le toit du sinus maxillaire ; le nerf infraorbitaire, branche du nerf maxillaire (V2), y chemine avant de sortir sous l’orbite. **Ce que ça signifie :** une hypoesthésie de la joue après un coup oriente fortement vers une fracture du plancher. **Quoi faire :** examen complet de l’œil, TDM des orbites, ne pas se moucher.",
    why: [
      "Exact : le nerf infraorbitaire traverse le plancher ; la joue s’engourdit.",
      "Le nerf facial est moteur pour le visage ; il ne donne pas la sensibilité de la joue.",
      "Le nerf optique porte la vision, pas la sensibilité de la joue.",
      "Le III est moteur pour l’œil et la paupière ; il ne donne pas la sensibilité de la joue."
    ]
  },
  {
    id: "E-015", module: "E", topic: "u-fracture-orbite", type: "cat", level: 2, trap: false,
    stem: "Homme de 35 ans : fracture du plancher de l’orbite droite à la TDM après un coup de poing. Joue engourdie, pas de vision double même paupière soulevée, acuité 6/6, pupilles normales. Que lui conseilles-tu ?",
    figure: null,
    options: [
      "Se moucher souvent pour dégager le sinus",
      "Ne pas se moucher pendant 4 à 6 semaines",
      "Chirurgie dans les 24 h pour toute fracture du plancher",
      "Aucun suivi : la vision est normale"
    ],
    answer: 1,
    explain: "Sans critère d’urgence (ni diplopie paupière soulevée, ni acuité de 6/12 ou moins, ni incarcération) : précautions sinusiennes (ne pas se moucher 4 à 6 semaines) et consultation dans 1 à 2 semaines. Chirurgie seulement si une diplopie gênante ou une énophtalmie apparaît et persiste.",
    deep: "**Ce que c’est :** une fracture du plancher de l’adulte sans critère d’urgence. **Pourquoi attendre :** l’œdème régresse ; opérer tout de suite n’apporte rien. **Quoi faire :** ne pas se moucher, éviter les efforts 4 à 6 semaines ; ophtalmologiste en consultation dans 1 à 2 semaines ; chirurgie si une diplopie gênante ou une énophtalmie persiste 2 à 3 semaines après le trauma.",
    why: [
      "Se moucher pousse l’air du sinus dans l’orbite.",
      "Exact : précautions sinusiennes, puis consultation en ophtalmologie dans 1 à 2 semaines.",
      "La chirurgie urgente vaut pour la trappe et l’incarcération sévère, pas pour toute fracture.",
      "Il faut revoir la motilité et l’énophtalmie, qui décident d’une chirurgie."
    ]
  },
  {
    id: "E-016", module: "E", topic: "u-hyphema", type: "cat", level: 1, trap: false,
    stem: "Garçon de 14 ans, rondelle de hockey dans l’œil droit il y a 1 h : vision floue, niveau de sang au tiers inférieur de la chambre antérieure, pupille ronde, pas de Seidel. Quelle conduite ?",
    figure: null,
    options: [
      "AINS contre la douleur, puis revoir en clinique dans une semaine",
      "Coque, tête surélevée ; ophtalmologiste immédiatement",
      "Pansement compressif et repos couché à plat",
      "Rassurer : le sang se résorbe toujours seul"
    ],
    answer: 1,
    explain: "Hyphéma traumatique : coque rigide, tête surélevée, repos, analgésie sans AAS ni AINS, PIO et dépistage de la drépanocytose ; ophtalmologiste immédiatement, puis contrôles rapprochés les 5 premiers jours.",
    deep: "**Ce que c’est :** un hyphéma de grade I, globe fermé (pupille ronde, Seidel négatif). **Les dangers :** le resaignement, surtout dans les 5 premiers jours, et la PIO qui monte quand le sang bouche le trabéculum. **Quoi faire :** coque, tête surélevée à 45° ou plus, repos, acétaminophène ; PIO, drépanocytose ; ophtalmologiste immédiatement.",
    why: [
      "Les AINS favorisent le resaignement, et une semaine laisse la PIO et le resaignement sans surveillance.",
      "Exact : protéger, laisser le sang descendre, et faire voir l’œil sans délai.",
      "Un pansement compressif appuie sur l’œil, et couché à plat, le sang couvre la pupille.",
      "Le sang se résorbe souvent, mais le resaignement et la PIO peuvent coûter l’œil."
    ]
  },
  {
    id: "E-017", module: "E", topic: "u-hyphema", type: "cat", level: 2, trap: true,
    stem: "Femme de 22 ans avec trait drépanocytaire : petit hyphéma après un coup de coude, PIO 32 mmHg. Quel médicament faut-il éviter ?",
    figure: null,
    options: [
      "Timolol topique",
      "Acétazolamide",
      "Acétaminophène par la bouche",
      "Cycloplégique topique"
    ],
    answer: 1,
    explain: "Chez le drépanocytaire, les inhibiteurs de l’anhydrase carbonique (acétazolamide, dorzolamide) acidifient l’humeur aqueuse et favorisent la falciformation. Bêtabloquant topique d’abord ; chirurgie plus tôt si la PIO reste > 25 mmHg plus de 24 h.",
    deep: "**Le piège :** donner le réflexe « acétazolamide » contre une PIO haute. **Pourquoi non :** il acidifie l’humeur aqueuse ; les globules rouges falciformes bouchent davantage le trabéculum, et le nerf optique supporte mal la PIO. Les hyperosmotiques sont aussi à éviter. **Quoi faire :** bêtabloquant topique, ophtalmologiste immédiatement ; lavage de la chambre si la PIO dépasse 25 mmHg plus de 24 h.",
    why: [
      "Le bêtabloquant topique est le premier choix pour baisser la PIO.",
      "Exact : l’acétazolamide favorise la falciformation dans l’œil.",
      "L’acétaminophène est l’analgésique à préférer (ni AAS ni AINS).",
      "Le cycloplégique soulage le spasme et la photophobie ; il n’aggrave pas la falciformation."
    ]
  },
  {
    id: "E-018", module: "E", topic: "u-hyphema", type: "physiopathologie", level: 1, trap: false,
    stem: "Après un hyphéma traumatique, quand le resaignement survient-il le plus souvent ?",
    figure: null,
    options: [
      "Dans les 5 premiers jours",
      "Seulement pendant les premières heures",
      "Après 3 à 4 semaines, à la reprise du sport",
      "Une fois le sang complètement résorbé"
    ],
    answer: 0,
    explain: "Le resaignement survient surtout dans les 5 premiers jours et il est souvent plus grave que le premier saignement : repos, tête surélevée et contrôles rapprochés pendant cette période.",
    deep: "**Mécanisme :** le caillot qui bouche le vaisseau rompu se rétracte et se dissout dans les jours qui suivent ; le vaisseau peut alors saigner de nouveau. **Ce que ça change :** repos relatif, tête surélevée, ni AAS ni AINS, et contrôles rapprochés les 5 premiers jours ; revenir immédiatement si la vision baisse de nouveau.",
    why: [
      "Exact : surtout dans les 5 premiers jours, souvent plus grave que le premier saignement.",
      "Le risque dure plusieurs jours, pas seulement quelques heures.",
      "Le risque principal est bien plus précoce.",
      "Une fois le sang résorbé, le risque principal devient le glaucome par récession de l’angle."
    ]
  },
  {
    id: "E-019", module: "E", topic: "u-corps-etranger", type: "image", level: 1, trap: false,
    stem: "Homme de 42 ans : hier, il meulait sans lunettes ; depuis, sensation de grain dans l’œil droit. Seidel négatif, pupille ronde. Que montre la photo et que fais-tu ?",
    figure: { type: "photo", id: "IMG3-090" },
    options: [
      "Hémorragie sous-conjonctivale : rassurer, larmes artificielles",
      "Ulcère dendritique : antiviral et ophtalmologiste",
      "Éclat de fer cornéen : retrait à la lampe à fente",
      "Pinguécula irritée : lubrifiant et suivi régulier"
    ],
    answer: 2,
    explain: "Point noir sur la cornée après un meulage, Seidel négatif : corps étranger métallique superficiel. Retrait au coton-tige ou à l’aiguille sous lampe à fente, puis antibiotique topique ; l’anneau de rouille se retire aussi.",
    deep: "**Ce que c’est :** un éclat de fer fiché dans l’épithélium, avec un début de rouille. **Pourquoi ce geste :** sans projectile à haute vitesse ni Seidel, la particule est superficielle : un médecin formé la retire sous lampe à fente ; sinon, ophtalmologiste dans les 24 h. **Piège :** jamais de goutte anesthésiante à emporter.",
    why: [
      "La rougeur n’est pas le signe à retenir : il y a un point noir sur la cornée.",
      "Un dendrite est une arborisation verte à la fluorescéine, pas un point noir après un meulage.",
      "Exact : corps étranger superficiel, retrait puis antibiotique topique.",
      "Une pinguécula est une élevure jaunâtre de la conjonctive, pas un point noir sur la cornée."
    ]
  },
  {
    id: "E-020", module: "E", topic: "u-corps-etranger", type: "image", level: 2, trap: false,
    stem: "Femme de 30 ans : grain dans l’œil gauche depuis un coup de vent sur un chantier. La fluorescéine donne l’image ci-dessous ; aucune particule sur la cornée. Quel geste fais-tu ?",
    figure: { type: "fluo", pattern: "fb-tracking" },
    options: [
      "Éverser la paupière supérieure",
      "Prescrire une goutte anesthésiante",
      "Poser un pansement compressif 24 h",
      "Demander une IRM des orbites"
    ],
    answer: 0,
    explain: "Fines rayures verticales : une particule cachée sous la paupière supérieure raye la cornée à chaque clignement. On éverse la paupière et on balaie le cul-de-sac avec un coton-tige humide.",
    deep: "**Ce que c’est :** des stries verticales de fluorescéine, typiques d’un corps étranger sous la paupière. **Pourquoi :** la particule n’est pas sur la cornée, elle est collée à la face interne de la paupière. **Après :** antibiotique topique jusqu’à la guérison ; revoir si la douleur persiste.",
    why: [
      "Exact : la particule est sous la paupière supérieure.",
      "Une goutte anesthésiante sert à examiner, jamais à emporter.",
      "Le pansement compressif n’aide pas la guérison et laisse la particule en place.",
      "L’IRM n’a pas de place ici, et elle est dangereuse si un métal est possible."
    ]
  },
  {
    id: "E-021", module: "E", topic: "u-corps-etranger", type: "cat", level: 3, trap: true,
    stem: "Homme de 51 ans : il frappait un ciseau à froid au marteau et a senti un petit choc à l’œil droit. Peu de douleur, vision 6/9, minuscule plaie cornéenne qui prend à peine la fluorescéine. Quelle conduite ?",
    figure: null,
    options: [
      "Antibiotique topique et contrôle dans 48 h",
      "IRM des orbites pour localiser le métal",
      "Chercher et retirer la particule à l’aiguille, sous lampe à fente",
      "Coque rigide, TDM des orbites, ophtalmologiste immédiatement"
    ],
    answer: 3,
    explain: "Marteau sur métal : un éclat très rapide peut traverser la cornée par une plaie minuscule et rester dans l’œil. Coque rigide, TDM des orbites en coupes fines, ophtalmologiste immédiatement ; jamais d’IRM.",
    deep: "**Le piège :** peu de douleur et une petite plaie rassurent à tort. **Pourquoi la TDM :** elle montre un corps étranger métallique dans l’œil ; l’IRM peut le déplacer et déchirer l’œil. **La suite :** fermeture et retrait au bloc, antibioprophylaxie selon le protocole, tétanos.",
    why: [
      "Traiter la surface sans chercher un corps étranger dans l’œil laisse passer une endophtalmie.",
      "L’IRM peut faire bouger un éclat métallique : contre-indiquée.",
      "Fouiller une plaie peut-être pénétrante risque d’ouvrir le globe : TDM d’abord.",
      "Exact : corps étranger dans l’œil jusqu’à preuve du contraire."
    ]
  },
  {
    id: "E-022", module: "E", topic: "u-oeil-rouge", type: "image", level: 2, trap: false,
    stem: "Homme de 72 ans : œil droit rouge et douloureux depuis 3 jours, vision floue. Quel signe domine cette photo, et quelle conduite en découle ?",
    figure: { type: "photo", id: "IMG3-135" },
    options: [
      "Rougeur des culs-de-sac : conjonctivite virale, compresses et larmes artificielles",
      "Injection ciliaire : lampe à fente et ophtalmologiste immédiatement",
      "Nappe sous-conjonctivale : rassurer et prendre la TA",
      "Secteur rouge épiscléral : AINS oral et revoir en 3 semaines"
    ],
    answer: 1,
    explain: "Couronne rouge serrée autour de la cornée, cornée terne, fibrine dans la chambre : injection ciliaire. L’inflammation est dans l’œil : lampe à fente, PIO et ophtalmologiste immédiatement.",
    deep: "**Ce que c’est :** une injection ciliaire, signe que la cornée, l’iris ou le corps ciliaire sont atteints. **Ici :** un glaucome néovasculaire sur ischémie oculaire, mais iritis, kératite et crise d’angle donnent la même couronne. **Pourquoi immédiatement :** vision floue et douleur sont deux drapeaux rouges.",
    why: [
      "La conjonctivite rougit surtout la périphérie et les culs-de-sac, pas une couronne au limbe.",
      "Exact : couronne au limbe, vision floue, douleur : l’œil lui-même est atteint.",
      "Il n’y a pas de nappe de sang plate, et la douleur sort du bénin.",
      "L’épisclérite touche un secteur, sans baisse de vision ni fibrine dans la chambre."
    ]
  },
  {
    id: "E-023", module: "E", topic: "u-oeil-rouge", type: "cat", level: 1, trap: false,
    stem: "Enseignante de 28 ans : œil droit rouge depuis 2 jours, larmoiement, sensation de sable, ganglion prétragien ; l’œil gauche commence. Vision 6/6, cornée claire. Pendant combien de temps est-elle contagieuse ?",
    figure: null,
    options: [
      "Environ 24 h après le début des gouttes antibiotiques",
      "Seulement tant que l’écoulement est purulent",
      "Elle n’est pas contagieuse si la vision est normale",
      "Environ 10 à 14 jours après le début des symptômes"
    ],
    answer: 3,
    explain: "Conjonctivite virale à adénovirus : très contagieuse, environ 10 à 14 jours après le début. Hygiène des mains, serviette à part, éviter les contacts proches ; l’antibiotique est inutile.",
    deep: "**Ce que c’est :** une conjonctivite virale (larmoiement, sable, ganglion prétragien, l’autre œil qui suit). **Pourquoi pas d’antibiotique :** il ne raccourcit ni la maladie ni la contagion. **Quand revoir :** pas mieux en 7 à 10 jours, vision qui baisse, douleur ou photophobie (infiltrats de la cornée).",
    why: [
      "Les antibiotiques ne changent rien à un adénovirus.",
      "La conjonctivite virale coule clair : la contagion ne dépend pas du pus.",
      "Une vision normale n’empêche pas la transmission.",
      "Exact : environ 10 à 14 jours ; hygiène des mains et pas de contact proche."
    ]
  },
  {
    id: "E-024", module: "E", topic: "u-vision-brutale", type: "cat", level: 2, trap: true,
    stem: "Homme de 63 ans : il y a 4 jours, rideau noir sur l’œil gauche pendant 10 minutes. Vu aujourd’hui en clinique : examen normal, VS et CRP normales. Où l’orientes-tu ?",
    figure: null,
    options: [
      "Clinique de prévention de l’AVC, le plus tôt possible",
      "Aucun suivi : l’épisode date de plus de 48 h",
      "Ophtalmologiste en clinique externe d’ici 3 mois, sans urgence",
      "Neurologue sur la liste d’attente habituelle"
    ],
    answer: 0,
    explain: "Amaurose fugace de plus de 48 h : le risque d’AVC reste élevé. Évaluation par une équipe de prévention de l’AVC le plus tôt possible : angio-TDM tête et cou, ECG, prévention secondaire.",
    deep: "**Pourquoi pas l’urgence :** les recommandations canadiennes envoient à l’urgence les AIT de moins de 48 h ; au-delà, l’évaluation reste prioritaire, par un clinicien expert de l’AVC. **Pourquoi pas rassurer :** une sténose carotidienne opérable ou une fibrillation auriculaire peuvent être en cause. **VS et CRP normales :** l’ACG devient moins probable.",
    why: [
      "Exact : AIT de la rétine de plus de 48 h, évaluation prioritaire.",
      "Le risque d’AVC ne disparaît pas après 48 h : il faut le bilan.",
      "Trois mois, c’est trop tard pour prévenir l’AVC.",
      "La liste d’attente habituelle retarde un bilan qui doit être prioritaire."
    ]
  },
  {
    id: "E-025", module: "E", topic: "u-globe-ouvert", type: "cat", level: 2, trap: false,
    stem: "Homme de 33 ans : plaie de la cornée par un fil de clôture rouillé. Vaccination de base complète ; dernier rappel antitétanique il y a 7 ans. Que fais-tu pour le tétanos ?",
    figure: null,
    options: [
      "Rien : le rappel date de moins de 10 ans",
      "Immunoglobulines seules, sans vaccin",
      "Rappel du vaccin, sans immunoglobulines",
      "Vaccin et immunoglobulines antitétaniques"
    ],
    answer: 2,
    explain: "Plaie souillée chez un patient bien vacciné : rappel si le dernier date de plus de 5 ans. Les immunoglobulines sont réservées à une vaccination incomplète (moins de 3 doses) ou inconnue.",
    deep: "**La règle (Guide canadien d’immunisation) :** plaie propre et mineure, rappel après 10 ans ; toute autre plaie, rappel après 5 ans. **Immunoglobulines :** seulement si moins de 3 doses ou statut inconnu, pour une plaie qui n’est pas propre et mineure. **Le reste :** coque rigide, à jeun, antibiotique IV, TDM, ophtalmologiste immédiatement.",
    why: [
      "Le seuil de 10 ans vaut pour une plaie propre et mineure, pas pour un fil rouillé.",
      "Les immunoglobulines ne servent que si la vaccination de base est incomplète ou inconnue.",
      "Exact : plaie souillée, dernier rappel il y a plus de 5 ans.",
      "Les immunoglobulines sont inutiles chez un patient qui a reçu ses 3 doses."
    ]
  },
  {
    id: "E-026", module: "E", topic: "u-hematome-retrobulbaire", type: "image", level: 2, trap: false,
    stem: "Après une chute sur le visage, cet homme sous anticoagulant a l’œil gauche de la photo : paupières dures, impossibles à ouvrir, vision 6/60, DPAR gauche. Aucun signe de globe ouvert. Quel est le premier geste ?",
    figure: { type: "photo", id: "IMG3-087" },
    options: [
      "TDM des orbites, puis décider selon l’image",
      "Canthotomie latérale et cantholyse inférieure",
      "Compresses froides et revoir dans 2 heures",
      "Pansement compressif pour arrêter le saignement"
    ],
    answer: 1,
    explain: "Paupières tendues, chémosis hémorragique, baisse de vision et DPAR : syndrome compartimental de l’orbite. Canthotomie et cantholyse maintenant, avant la TDM : le nerf optique se perd en quelques heures.",
    deep: "**Ce que c’est :** un hématome rétrobulbaire qui comprime le nerf optique dans une orbite fermée. **Pourquoi avant la TDM :** le diagnostic est clinique ; intervenir idéalement dans les 2 heures. **Seuil :** baisse de vision, DPAR, ou PIO au-delà de 40 mmHg avec proptose. **Contre-indication :** globe ouvert possible.",
    why: [
      "Attendre la TDM fait perdre le temps qui sauve le nerf optique.",
      "Exact : décompression immédiate au chevet.",
      "Deux heures d’attente peuvent coûter la vision.",
      "Un pansement compressif ajoute de la pression sur une orbite déjà pleine."
    ]
  },
  {
    id: "E-027", module: "E", topic: "u-fracture-orbite", type: "image", level: 1, trap: false,
    stem: "Homme de 29 ans, coup de poing sur l’œil gauche : vision double en regardant en haut, joue gauche engourdie. Voici sa TDM coronale. Quelle consigne donnes-tu dès maintenant ?",
    figure: { type: "photo", id: "IMG3-086" },
    options: [
      "Masser l’œil pour réduire l’enflure",
      "Porter une coque rigide jour et nuit",
      "Faire des exercices de regard vers le haut, plusieurs fois par jour",
      "Ne pas se moucher pendant plusieurs semaines"
    ],
    answer: 3,
    explain: "Fracture du plancher de l’orbite gauche : l’orbite communique avec le sinus maxillaire. Se moucher y pousse de l’air et des germes : précautions sinusiennes pendant 4 à 6 semaines. La diplopie en regardant en haut impose aussi une référence urgente en ophtalmologie.",
    deep: "**Ce que montre la TDM :** le plancher de l’orbite gauche cassé et enfoncé vers le sinus maxillaire. **Pourquoi ne pas se moucher :** emphysème de l’orbite et risque d’infection. **La suite :** examen complet de l’œil ; la diplopie en haut impose une référence urgente en ophtalmologie (sans critère d’urgence : consultation dans 1 à 2 semaines) ; chirurgie si une diplopie gênante persiste après 2 à 3 semaines ou si l’énophtalmie gêne.",
    why: [
      "Masser l’œil n’a aucun rôle et peut être dangereux après un trauma.",
      "La coque sert au globe ouvert, pas à la fracture du plancher.",
      "Des exercices ne libèrent pas un muscle retenu et n’ont pas de place ici.",
      "Exact : précautions sinusiennes pendant 4 à 6 semaines."
    ]
  },
  {
    id: "E-028", module: "E", topic: "u-hyphema", type: "cat", level: 3, trap: false,
    stem: "Garçon de 16 ans, hyphéma traumatique de grade I depuis hier, PIO 22 mmHg ; parents originaires d’Haïti, statut drépanocytaire inconnu. Que fais-tu avant de choisir un traitement de la PIO ?",
    figure: null,
    options: [
      "Mesurer l’INR et le temps de céphaline activée",
      "Demander un dépistage de la drépanocytose",
      "Faire une échographie B de l’œil touché",
      "Faire une gonioscopie le jour même"
    ],
    answer: 1,
    explain: "Origine africaine ou antillaise et statut inconnu : dépister la drépanocytose. Chez le drépanocytaire ou le porteur du trait, on évite les inhibiteurs de l’anhydrase carbonique et les hyperosmotiques, et les seuils de PIO sont plus bas.",
    deep: "**Pourquoi :** les globules rouges falciformes bouchent plus vite le trabéculum et le nerf optique tolère moins la PIO. **Conséquences :** ni acétazolamide ni dorzolamide ; chirurgie si la PIO dépasse 25 mmHg plus de 24 h. **Pourquoi pas la gonioscopie maintenant :** elle appuie sur l’œil et peut faire resaigner ; elle se fait plus tard.",
    why: [
      "Un bilan de coagulation peut servir, mais il ne change pas le choix du traitement de la PIO.",
      "Exact : le statut drépanocytaire guide le traitement et les seuils.",
      "L’échographie B n’aide pas à choisir le traitement de la PIO.",
      "La gonioscopie se fait après la résorption : elle peut faire resaigner."
    ]
  },
  {
    id: "E-029", module: "E", topic: "u-fracture-orbite", type: "image", level: 2, trap: true,
    stem: "Homme de 32 ans, coup de poing à l’œil gauche hier. Acuité 6/6. Quand on soulève la paupière enflée, il voit double en regardant en haut. Voici la TDM coronale. Quelle est la conduite ?",
    figure: { type: "photo", id: "IMG3-084" },
    options: [
      "Référence urgente en ophtalmologie, sans attendre",
      "Ne pas se moucher et consulter dans 1 à 2 semaines",
      "Attendre 3 semaines avant tout avis",
      "Rassurer : l’acuité est normale"
    ],
    answer: 0,
    explain: "Diplopie binoculaire quand on soulève la paupière (regard en haut) avec œdème périoculaire : critère de référence urgente, même si l’acuité est normale. La TDM montre la hernie dans le sinus maxillaire.",
    deep: "**Ce que montre la TDM :** plancher de l’orbite cassé, graisse et muscle herniés dans le sinus. **Pourquoi urgent :** la diplopie binoculaire paupière soulevée peut signer une incarcération musculaire. **Les autres critères :** rupture du globe possible, acuité de 6/12 (20/40) ou moins, incarcération à la TDM. **Dans tous les cas :** ne pas se moucher 4 à 6 semaines.",
    why: [
      "Exact : diplopie binoculaire paupière soulevée avec œdème = référence urgente.",
      "La consultation dans 1 à 2 semaines vaut pour la fracture sans critère d’urgence ; ici il y en a un.",
      "Attendre sans avis risque de laisser un muscle incarcéré.",
      "Une acuité normale n’écarte pas l’incarcération : la diplopie décide."
    ]
  },
  {
    id: "E-030", module: "E", topic: "u-fracture-orbite", type: "cat", level: 2, trap: true,
    stem: "Femme de 28 ans, ballon de soccer à l’œil droit hier : TDM avec fracture du plancher sans hernie visible, œil calme, pas de diplopie. Acuité 6/15 à droite, 6/6 à gauche. Que fais-tu ?",
    figure: null,
    options: [
      "Consultation en ophtalmologie dans 1 à 2 semaines",
      "Ne pas se moucher et revoir au besoin",
      "Prednisone orale et contrôle dans 4 semaines",
      "Référence urgente : acuité de 6/12 ou moins"
    ],
    answer: 3,
    explain: "Une acuité de 6/12 (20/40) ou moins après une fracture du plancher est un critère de référence urgente : il faut écarter un globe ouvert, un hyphéma, un décollement ou une neuropathie optique.",
    deep: "**Pourquoi urgent :** la fracture n’explique pas à elle seule une baisse d’acuité ; c’est le globe ou le nerf optique qu’il faut examiner. **Les autres critères :** rupture du globe possible, diplopie binoculaire paupière soulevée avec œdème, incarcération à la TDM. **Sinon :** consultation en 1 à 2 semaines, sans se moucher.",
    why: [
      "Le délai de 1 à 2 semaines vaut sans critère d’urgence ; ici l’acuité en est un.",
      "Les précautions sinusiennes sont utiles mais ne règlent pas la baisse d’acuité.",
      "Un corticoïde n’explique ni ne traite une baisse d’acuité inexpliquée.",
      "Exact : acuité de 6/12 ou moins = référence urgente."
    ]
  },
  {
    id: "E-031", module: "E", topic: "u-corps-etranger", type: "cat", level: 2, trap: true,
    stem: "Homme de 40 ans : éclat de fer superficiel retiré de la cornée, hors de l’axe, anneau de rouille compris ; Seidel négatif, pas de lentilles. Quelle prescription est la plus appropriée ?",
    figure: null,
    options: [
      "Pansement compressif pendant 24 h",
      "Antibiotique topique à large spectre, puis revoir à 24 h",
      "Cycloplégique et corticoïde topique d’emblée",
      "Goutte anesthésiante à utiliser au besoin"
    ],
    answer: 1,
    explain: "Après le retrait : antibiotique topique à large spectre, analgésique par la bouche, tétanos si indiqué, et réévaluation à 24 h. Pansement, AINS topique, corticoïde et cycloplégique n’améliorent ni la douleur ni la guérison.",
    deep: "**Ce qui aide :** l’antibiotique peut prévenir la surinfection (couverture antipseudomonas chez le porteur de lentilles) ; la réévaluation à 24 h attrape l’évolution défavorable. **Ce qui n’aide pas :** pansement, AINS topique, corticoïde, cycloplégique. **Piège :** l’anesthésique à emporter masque la douleur et ralentit la guérison.",
    why: [
      "Le pansement n’améliore ni la douleur ni la guérison.",
      "Exact : antibiotique topique, analgésique par la bouche, relecture à 24 h.",
      "Corticoïde et cycloplégique n’améliorent pas la guérison dans cette situation.",
      "L’anesthésique à emporter masque une kératite et empêche l’épithélium de guérir."
    ]
  },
  {
    id: "E-033", module: "E", topic: "u-plaie-paupiere", type: "cat", level: 2, trap: true,
    stem: "Homme de 30 ans, coup de poing : plaie de 1 cm de la paupière inférieure droite, en dedans du point lacrymal, larmoiement depuis le coup. Acuité 6/6, pupille ronde. Quel est le meilleur plan ?",
    figure: null,
    options: [
      "La suturer tout de suite au 6-0 et revoir dans 5 jours",
      "Ophtalmologiste dans les 24 h : lacération canaliculaire probable",
      "Pommade antibiotique et revoir dans 2 semaines",
      "IRM des orbites avant toute décision"
    ],
    answer: 1,
    explain: "Plaie en dedans du point lacrymal avec larmoiement : lacération canaliculaire jusqu’à preuve du contraire. L’ophtalmologiste sonde et répare sur un tuteur, idéalement dans les 24 h.",
    deep: "**Ce que c’est :** le canalicule court dans la paupière, en dedans du point ; coupé et non réparé, il laisse un larmoiement permanent. **Pourquoi 24 h :** la réparation est précise et se fait au bloc ; l’œil lui-même a été examiné d’abord (normal ici). **Pièges :** une suture cutanée seule referme sur le canalicule coupé ; si un corps étranger est possible, TDM, jamais d’IRM.",
    why: [
      "Une suture cutanée seule laisse le canalicule coupé : larmoiement permanent.",
      "Exact : plaie en dedans du point et larmoiement = canalicule ; ophtalmologiste dans les 24 h.",
      "Les soins locaux ne conviennent qu’à une plaie simple et superficielle qui épargne le bord libre et le canalicule.",
      "L’IRM n’est pas indiquée ; si un corps étranger est possible, la TDM est l’imagerie de choix."
    ]
  },
  {
    id: "E-034", module: "E", topic: "u-plaie-paupiere", type: "cat", level: 2, trap: true,
    stem: "Homme de 55 ans, chute sur une branche : petite plaie de la paupière d’allure bénigne, mais il rapporte une vision floue et la pupille est un peu ovale. Que fais-tu d’abord ?",
    figure: null,
    options: [
      "Suturer la paupière, puis examiner l’œil",
      "Soins locaux et revoir dans 1 semaine",
      "Coque rigide, TDM, ophtalmologiste immédiatement : globe ouvert possible",
      "Pommade antibiotique et pansement compressif"
    ],
    answer: 2,
    explain: "Plaie de paupière avec baisse de vision et pupille irrégulière : globe ouvert jusqu’à preuve du contraire. L’œil passe avant la paupière ; coque, TDM, ophtalmologiste immédiatement.",
    deep: "**Pourquoi l’œil d’abord :** une plaie de paupière peut cacher une blessure pénétrante ou un corps étranger. **Quoi faire :** coque rigide sans pression, à jeun, TDM des orbites (jamais d’IRM), ophtalmologiste immédiatement. **Piège :** le pansement compressif ou la manipulation du globe.",
    why: [
      "Suturer d’abord retarde le diagnostic d’un globe ouvert.",
      "Les soins locaux et un délai d’une semaine sont dangereux avec une baisse de vision et une pupille irrégulière.",
      "Exact : examiner l’œil avant la paupière ; coque, TDM, ophtalmologiste immédiatement.",
      "Un pansement compressif peut chasser le contenu de l’œil par la plaie."
    ]
  },
  {
    id: "E-035", module: "E", topic: "u-uveite", type: "diagnostic", level: 1, trap: false,
    stem: "Homme de 29 ans : œil droit rouge et douloureux depuis 2 jours, il plisse les yeux à la lumière, vision un peu floue. Rougeur serrée autour de la cornée, pupille droite plus petite, pas d’écoulement. Quel est le diagnostic le plus probable ?",
    figure: null,
    options: [
      "Uvéite antérieure (iritis)",
      "Conjonctivite virale débutante",
      "Crise de fermeture de l’angle",
      "Hémorragie sous-conjonctivale"
    ],
    answer: 0,
    explain: "Douleur, photophobie, couronne rouge au limbe (injection ciliaire) et petite pupille : l’inflammation est dans l’œil, c’est une iritis. La lampe à fente la confirme : cellules et Tyndall dans la chambre antérieure.",
    deep: "**Ce que c’est :** une inflammation de l’iris et du corps ciliaire ; le spasme du sphincter rétrécit la pupille, celui du muscle ciliaire fait mal. **Ce qui la distingue :** la conjonctivite rougit surtout vers les culs-de-sac sans toucher la pupille ; la crise d’angle donne une pupille moyenne figée et une cornée trouble. **Quoi faire :** ophtalmologiste immédiatement, sans goutte de cortisone avant.",
    why: [
      "Exact : douleur, photophobie, injection ciliaire et petite pupille signent une iritis.",
      "La conjonctivite rougit surtout en périphérie, avec écoulement, sans vraie douleur ni pupille anormale.",
      "La crise d’angle donne une pupille moyenne figée, une cornée trouble et une PIO très haute.",
      "L’hémorragie sous-conjonctivale est une nappe rouge plate et indolore, avec une pupille normale."
    ]
  },
  {
    id: "E-036", module: "E", topic: "u-uveite", type: "cat", level: 1, trap: true,
    stem: "Femme de 41 ans, vue au sans rendez-vous : œil gauche rouge et douloureux depuis hier, photophobie, couronne rouge au limbe, pupille gauche plus petite. Aucune prise de fluorescéine ; pas de lampe à fente sur place. Quelle conduite ?",
    figure: null,
    options: [
      "Goutte de prednisolone 1 % et revoir dans 1 semaine",
      "Ophtalmologiste immédiatement, sans cortisone avant",
      "Antibiotique topique et revoir si pas mieux en 7 jours",
      "Anti-inflammatoire oral, lunettes de soleil, suivi régulier"
    ],
    answer: 1,
    explain: "Iritis probable : le diagnostic et le traitement se font à la lampe à fente, par l’ophtalmologiste, immédiatement. Une goutte de cortisone donnée à l’aveugle peut aggraver une kératite herpétique ou fongique et faire monter la PIO.",
    deep: "**Pourquoi pas de cortisone :** sans lampe à fente, on ne voit ni les cellules de l’uvéite ni une kératite que la cortisone aggrave ; elle fait aussi monter la PIO. **Ce que fera l’ophtalmologiste :** corticoïde topique dégressif et cycloplégique, PIO et fond d’œil. **Piège :** l’antibiotique pour une « conjonctivite » retarde le diagnostic.",
    why: [
      "Piège : une cortisone à l’aveugle aggrave une kératite herpétique ou fongique et fait monter la PIO.",
      "Exact : iritis probable, la lampe à fente d’abord ; aucune goutte de cortisone avant.",
      "L’antibiotique ne traite pas une iritis et retarde le diagnostic d’une semaine.",
      "Un anti-inflammatoire oral ne remplace pas l’examen à la lampe à fente ; le délai est dangereux."
    ]
  },
  {
    id: "E-037", module: "E", topic: "u-uveite", type: "physiopathologie", level: 2, trap: false,
    stem: "Dans une uvéite antérieure, l’ophtalmologiste prescrit un cycloplégique en plus du corticoïde topique. À quoi sert-il surtout ?",
    figure: null,
    options: [
      "À baisser la PIO en ouvrant le trabéculum",
      "À remplacer le corticoïde si la PIO monte",
      "À calmer le spasme, prévenir les synéchies",
      "À traiter une infection herpétique associée"
    ],
    answer: 2,
    explain: "Le cycloplégique relâche le muscle ciliaire (moins de douleur et de photophobie) et dilate la pupille : l’iris ne colle plus au cristallin, et des synéchies récentes peuvent se rompre.",
    deep: "**Mécanisme :** dans l’iritis, le muscle ciliaire et le sphincter de l’iris se contractent : douleur et petite pupille ; l’iris enflammé colle au cristallin (synéchies postérieures). **Le cycloplégique** paralyse ces muscles : soulagement et pupille dilatée. **Précaution :** il se donne une fois la crise d’angle écartée.",
    why: [
      "Il ne baisse pas la PIO ; il peut même déclencher une crise sur un angle étroit.",
      "Il ne remplace pas le corticoïde, seul à éteindre l’inflammation.",
      "Exact : relâcher le muscle ciliaire et dilater la pupille, contre la douleur et les synéchies.",
      "L’uvéite herpétique se traite par un antiviral oral, pas par le cycloplégique."
    ]
  },
  {
    id: "E-038", module: "E", topic: "u-uveite", type: "diagnostic", level: 2, trap: true,
    stem: "Femme de 46 ans : troisième uvéite de l’œil gauche en 2 ans, toujours le même œil. PIO à 38 mmHg pendant la crise, atrophie de l’iris en plages, cornée moins sensible. Quelle cause crains-tu d’abord ?",
    figure: null,
    options: [
      "Uvéite liée au HLA-B27",
      "Uvéite de la sarcoïdose",
      "Dispersion pigmentaire",
      "Uvéite herpétique"
    ],
    answer: 3,
    explain: "Uvéite d’un seul œil, récidivante, avec PIO haute, atrophie de l’iris en plages et cornée moins sensible : l’herpès est la cause à craindre. L’ophtalmologiste ajoute un antiviral oral au corticoïde topique.",
    deep: "**Indices :** l’uvéite herpétique touche un œil, élève souvent beaucoup la PIO et laisse des plages d’atrophie de l’iris ; la cornée est moins sensible. **Traitement :** antiviral oral (valacyclovir 1 g 3 fois par jour) avec le corticoïde topique ; hypotenseur si la PIO est haute. **Piège :** la cortisone seule, sans antiviral.",
    why: [
      "L’uvéite liée au HLA-B27 passe souvent d’un œil à l’autre, avec une PIO plutôt basse et sans atrophie en plages.",
      "La sarcoïdose donne plutôt une uvéite granulomateuse des deux yeux.",
      "La dispersion pigmentaire élève la PIO sans uvéite qui récidive ni cornée moins sensible.",
      "Exact : un œil, PIO haute, atrophie de l’iris en plages, cornée moins sensible : herpès."
    ]
  },
  {
    id: "E-039", module: "E", topic: "u-uveite", type: "cat", level: 2, trap: false,
    stem: "Homme de 34 ans : deuxième iritis en un an, l’autre œil cette fois. Depuis des mois, une douleur lombaire le réveille la nuit et une raideur matinale cède en bougeant. Une fois l’œil traité, quelle démarche s’impose ?",
    figure: null,
    options: [
      "HLA-B27, radiographie des sacro-iliaques, rhumatologie",
      "Aucun bilan : l’iritis récidive souvent sans aucune cause",
      "IRM cérébrale pour une sclérose en plaques",
      "Antibiotique oral pour une arthrite réactive"
    ],
    answer: 0,
    explain: "Iritis qui récidive d’un œil puis de l’autre et douleur lombaire inflammatoire : spondylarthrite liée au HLA-B27 probable. HLA-B27, radiographie des sacro-iliaques et rhumatologie ; un traitement de fond peut réduire les récidives.",
    deep: "**Indices :** environ la moitié des uvéites antérieures aiguës sont liées au HLA-B27 ; elles touchent l’adulte jeune et passent souvent d’un œil à l’autre. Une douleur lombaire nocturne avec raideur matinale qui cède en bougeant évoque une spondylarthrite. **Démarche :** HLA-B27, radiographie des sacro-iliaques, rhumatologie ; la syphilis se cherche aussi devant une uvéite qui récidive.",
    why: [
      "Exact : récidive et douleur lombaire inflammatoire : chercher une spondylarthrite liée au HLA-B27.",
      "Une iritis qui récidive mérite un bilan : une maladie générale traitable peut se cacher.",
      "Rien n’évoque ici une maladie neurologique ; l’IRM cérébrale n’est pas indiquée.",
      "L’arthrite réactive fait partie des maladies liées au HLA-B27 ; un antibiotique à l’aveugle ne remplace pas le bilan."
    ]
  },
  {
    id: "E-045", module: "E", topic: "u-plaie-paupiere", type: "cat", level: 1, trap: false,
    stem: "Femme de 40 ans, chute sur une table basse : plaie de 2 cm de la paupière supérieure, qui traverse la peau et dépasse le quart de la largeur de la paupière ; bord libre intact, loin du point lacrymal, pas de graisse visible. Acuité 6/6, pupille ronde. Quelle suite ?",
    figure: null,
    options: [
      "Réparation au bloc par l’ophtalmologiste dans les 24 h",
      "TDM des orbites et du massif facial d’emblée",
      "Antibiotique oral pendant 10 jours, sans soins de la plaie",
      "Irrigation, retrait des débris, puis suture fine"
    ],
    answer: 3,
    explain: "Bord libre intact, pas de graisse, œil indemne : plaie simple. Trop étendue pour la colle ou la pommade seules : irrigation, retrait des débris, suture fine, points retirés à 5 à 7 jours.",
    deep: "**Indices :** plaie loin du point lacrymal, bord libre intact, sans graisse ni ptosis ; l’œil est examiné d’abord et reste normal. **Démarche :** irrigation, retrait des débris, suture fine (la colle ou la pommade suffisent pour une plaie horizontale, superficielle, de moins du quart de la paupière) ; l’antibiotique oral ne se donne que si la plaie est souillée ou s’il s’agit d’une morsure.",
    why: [
      "Bord libre intact, pas de graisse ni de ptosis : la réparation au bloc est réservée aux plaies complexes.",
      "Aucun trauma sévère ni indice de fracture ou de corps étranger : la TDM n’est pas nécessaire.",
      "L’antibiotique oral se réserve aux plaies souillées et aux morsures ; il ne remplace pas les soins de la plaie.",
      "Exact : plaie simple, soins locaux et suture fine."
    ]
  },
  {
    id: "E-046", module: "E", topic: "u-plaie-paupiere", type: "cat", level: 2, trap: true,
    stem: "Homme de 45 ans, éclat de verre : plaie de 2 cm de la paupière supérieure gauche, avec de la graisse jaune visible dans la plaie. Acuité 6/6, pupille ronde. Que signifie la graisse et que fais-tu ?",
    figure: null,
    options: [
      "Graisse du tissu sous la peau, sans gravité : suture simple en urgence",
      "Septum percé : plaie profonde, ophtalmologiste dans les 24 h",
      "Œdème de la paupière : compresses froides, retour dans une semaine",
      "Canalicule sectionné : sondage et réparation sur place sans ophtalmologiste"
    ],
    answer: 1,
    explain: "La graisse visible signe un septum orbitaire percé : plaie profonde, releveur possiblement atteint. Ophtalmologiste dans les 24 h, après l’examen de l’œil.",
    deep: "**Indices :** le septum orbitaire retient la graisse ; graisse visible, c’est un septum percé. Le releveur de la paupière peut être atteint : chercher un ptosis. **Démarche :** examiner l’œil d’abord, puis ophtalmologiste dans les 24 h ; ce n’est pas une plaie à suturer à la légère.",
    why: [
      "Piège : la graisse n’est pas banale ici, elle montre que le septum est percé.",
      "Exact : graisse visible, septum percé, plaie profonde : ophtalmologiste dans les 24 h.",
      "Il n’y a pas d’œdème seul : la plaie est ouverte et profonde.",
      "Le canalicule se cherche près du point lacrymal, pas pour une graisse visible ; son sondage revient à l’ophtalmologiste."
    ]
  },
  {
    id: "E-047", module: "E", topic: "u-vision-brutale", type: "cat", level: 1, trap: false,
    stem: "Homme de 74 ans, fibrillation auriculaire : perte indolore de la vision de l’œil droit depuis 3 heures. DPAR droit, rétine pâle avec une tache rouge cerise à la macula. Où l’envoies-tu ?",
    figure: null,
    options: [
      "Consultation d’ophtalmologie la semaine prochaine, puis bilan cardiaque",
      "Clinique d’ophtalmologie dans les 24 h, avec VS et CRP au préalable",
      "Collyre hypotenseur et retour seulement si une douleur apparaît",
      "Urgence d’un centre d’AVC : IRM, carotides, rythme"
    ],
    answer: 3,
    explain: "Perte indolore, DPAR, rétine pâle et tache rouge cerise : occlusion de l’artère centrale de la rétine. Elle se traite comme un AVC : urgence d’un centre d’AVC, immédiatement.",
    deep: "**Indices :** perte indolore d’un œil, DPAR, rétine blanche avec tache rouge cerise, fibrillation auriculaire comme source d’embole. **Démarche :** urgence immédiate vers un centre d’AVC (IRM de diffusion, carotides, rythme cardiaque) ; l’ophtalmologiste est appelé en parallèle.",
    why: [
      "Attendre une semaine perd le temps utile : l’artère centrale se traite comme un AVC.",
      "VS et CRP servent pour une artérite après 50 ans, mais ne remplacent pas la filière AVC.",
      "Rien n’évoque un glaucome aigu : l’œil n’est pas douloureux ni rouge.",
      "Exact : occlusion de l’artère centrale, urgence d’un centre d’AVC."
    ]
  },
  {
    id: "E-048", module: "E", topic: "u-vision-brutale", type: "cat", level: 2, trap: true,
    stem: "Femme de 26 ans : baisse de vision de l’œil gauche depuis 2 jours, avec douleur aux mouvements des yeux. Acuité 6/24, DPAR gauche, fond d’œil normal. Quel délai pour l’ophtalmologiste ?",
    figure: null,
    options: [
      "Dans les 24 h : névrite optique probable",
      "Immédiatement, par le centre d’AVC, comme une occlusion artérielle",
      "Corticoïdes à haute dose sans attendre, comme pour une artérite",
      "Suivi régulier en ophtalmologie, sans urgence particulière"
    ],
    answer: 0,
    explain: "Adulte jeune, douleur aux mouvements, DPAR et fond d’œil normal : névrite optique typique. Ophtalmologiste dans les 24 h ; l’artérite et l’AVC de l’œil visent d’autres profils.",
    deep: "**Indices :** la névrite optique touche l’adulte jeune, avec douleur aux mouvements des yeux ; la papille est souvent normale. **Démarche :** névrite typique : ophtalmologiste dans les 24 h ; les corticoïdes sans attendre sont pour l’artérite après 50 ans, et la filière AVC pour une perte indolore avec rétine pâle.",
    why: [
      "Exact : névrite optique typique, ophtalmologiste dans les 24 h.",
      "Piège : la filière AVC concerne la perte indolore avec rétine pâle, pas ce tableau douloureux.",
      "L’artérite à cellules géantes se cherche après 50 ans, avec céphalée ou claudication de la mâchoire.",
      "Une baisse de vision brutale ne se suit pas en routine : le délai est de 24 h."
    ]
  }
]);
