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
    stem: "Homme de 35 ans : fracture du plancher de l’orbite droite à la TDM après un coup de poing. Légère diplopie en haut, vision et pupilles normales, pas de bradycardie ni de douleur vive. Que lui conseilles-tu ?",
    figure: null,
    options: [
      "Se moucher souvent pour dégager le sinus",
      "Ne pas se moucher pendant 4 à 6 semaines",
      "Chirurgie dans les 24 h pour toute fracture du plancher",
      "Aucun suivi : la vision est normale"
    ],
    answer: 1,
    explain: "Sans incarcération sévère, on attend : précautions sinusiennes (ne pas se moucher 4 à 6 semaines) et ophtalmologiste cette semaine. Chirurgie seulement si la diplopie gênante persiste après 2 à 3 semaines.",
    deep: "**Ce que c’est :** une fracture du plancher de l’adulte sans incarcération sévère. **Pourquoi attendre :** l’œdème régresse et la diplopie s’améliore souvent seule ; opérer tout de suite n’apporte rien. **Quoi faire :** ne pas se moucher, éviter les efforts 4 à 6 semaines ; revoir dans la semaine ; chirurgie si la diplopie gênante persiste 2 à 3 semaines après le trauma.",
    why: [
      "Se moucher pousse l’air du sinus dans l’orbite.",
      "Exact : précautions sinusiennes, puis réévaluation cette semaine.",
      "La chirurgie urgente vaut pour la trappe et l’incarcération sévère, pas pour toute fracture.",
      "Il faut revoir la diplopie et l’énophtalmie, qui décident d’une chirurgie."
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
  }
]);
