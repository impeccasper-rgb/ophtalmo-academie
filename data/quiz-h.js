var G = (typeof window !== 'undefined') ? window : globalThis;
G.OPH = G.OPH || {};

// QCM du module H (oculoplastie) : 2–3 par fiche. Même schéma que quiz-d (docs/SCHEMA.md §2). Sources : docs/FACTS.md, section L.
G.OPH.quiz = (G.OPH.quiz || []).concat([
  {
    id: "H-001", module: "H", topic: "o-cellulite", type: "cat", level: 1, trap: false,
    stem: "Garçon de 6 ans, rhume depuis une semaine : paupière gauche rouge et gonflée depuis hier, fièvre à 38,9 °C. Il a mal quand il regarde de côté et l’œil gauche avance un peu. Quelle conduite ?",
    figure: null,
    options: [
      "Amoxicilline-clavulanate par la bouche et revoir dans 48 h",
      "Urgences : antibiotiques IV, TDM des orbites et des sinus",
      "Compresses chaudes et antihistaminique oral",
      "Corticostéroïde oral pour réduire l’œdème"
    ],
    answer: 1,
    explain: "Douleur aux mouvements et proptose : la cellulite est orbitaire, pas préseptale. Urgences immédiatement : antibiotiques IV, TDM des orbites et des sinus avec contraste, ORL et ophtalmologie.",
    deep: "**Ce que c’est :** une cellulite orbitaire, le plus souvent par sinusite ethmoïdale chez l’enfant. **Pourquoi pas l’oral :** la douleur aux mouvements et la proptose signent une atteinte derrière le septum ; un abcès sous-périosté peut comprimer le nerf optique. **Quoi faire :** hospitaliser, antibiotiques IV, TDM des orbites et des sinus avec contraste, avis ORL et ophtalmologie ; acuité et pupilles surveillées.",
    why: [
      "Piège : l’oral convient à une préseptale ; ici, les signes orbitaires imposent l’IV.",
      "Exact : un signe orbitaire = hospitalisation, antibiotiques IV, imagerie, ORL et ophtalmologie.",
      "Les compresses chaudes traitent un orgelet, pas une infection de l’orbite.",
      "Un corticostéroïde ne remplace pas l’antibiotique ; son usage systématique n’est pas recommandé."
    ]
  },
  {
    id: "H-002", module: "H", topic: "o-cellulite", type: "physiopathologie", level: 1, trap: false,
    stem: "Chez l’enfant, par quelle paroi l’infection d’une sinusite gagne-t-elle le plus souvent l’orbite ?",
    figure: null,
    options: [
      "Le plancher, au-dessus du sinus maxillaire",
      "La paroi médiale, ou lame papyracée",
      "Le toit, sous le sinus frontal",
      "La paroi latérale, du côté de la tempe"
    ],
    answer: 1,
    explain: "La lame papyracée, mince comme du papier, sépare l’orbite des cellules ethmoïdales. La sinusite ethmoïdale est la première cause de cellulite orbitaire, souvent avec un abcès sous-périosté médial.",
    deep: "**Anatomie :** la paroi médiale de l’orbite (lame papyracée de l’ethmoïde) est très mince et percée de vaisseaux. **Conséquence :** une ethmoïdite passe sous le périoste et forme un abcès sous-périosté médial, qui pousse le globe en avant et en dehors. **Quoi faire :** TDM des orbites et des sinus avec contraste dès qu’un signe orbitaire apparaît.",
    why: [
      "Le plancher peut être touché par une sinusite maxillaire, mais bien moins souvent.",
      "Exact : la lame papyracée sépare l’orbite de l’ethmoïde, source la plus fréquente.",
      "Le sinus frontal se développe tard ; il touche le toit surtout chez l’adolescent.",
      "La paroi latérale, épaisse, ne borde aucun sinus."
    ]
  },
  {
    id: "H-003", module: "H", topic: "o-cellulite", type: "cat", level: 2, trap: true,
    stem: "Femme de 45 ans : paupière supérieure droite rouge, chaude et gonflée depuis 2 jours, après une piqûre. Œil blanc, vision 6/6, pupilles normales, mouvements libres et indolores. Que fais-tu ?",
    figure: null,
    options: [
      "Gouttes antibiotiques et compresses chaudes",
      "Hospitalisation et antibiotiques IV d’emblée, par prudence",
      "Céphalexine par la bouche, revoir dans 24 à 48 h",
      "TDM des orbites en urgence avant l’antibiotique"
    ],
    answer: 2,
    explain: "Aucun signe orbitaire : cellulite préseptale. Antibiotique oral qui couvre staphylocoques et streptocoques, et revoir dans 24 à 48 h ; IV et TDM si elle ne s’améliore pas.",
    deep: "**Ce que c’est :** une cellulite préseptale après une piqûre ; vision, pupilles et motilité normales écartent l’orbitaire. **Le piège :** les gouttes n’atteignent pas les tissus de la paupière. **Quoi faire :** antibiotique oral (céphalexine, ou amoxicilline-clavulanate) ; ajouter une couverture du SARM si la plaie est purulente ; revoir dans 24 à 48 h et passer aux IV avec TDM si rien ne s’améliore.",
    why: [
      "Piège : les gouttes ne traitent pas une infection de la peau et du tissu de la paupière.",
      "Sans signe orbitaire ni allure toxique, l’oral avec un suivi rapproché suffit.",
      "Exact : préseptale = antibiotique oral et réévaluation dans 24 à 48 h.",
      "La TDM n’est pas utile sans signe orbitaire ; elle ne doit pas retarder l’antibiotique."
    ]
  },
  {
    id: "H-004", module: "H", topic: "o-chalazion", type: "cat", level: 1, trap: false,
    stem: "Femme de 28 ans : bouton rouge et douloureux au bord de la paupière inférieure depuis 2 jours, avec un point jaune à la base d’un cil. Paupière peu gonflée autour, pas de fièvre. Que proposes-tu ?",
    figure: null,
    options: [
      "Compresses chaudes, 2 à 4 fois par jour",
      "Céphalexine par la bouche pendant 7 jours",
      "Incision et curetage dès cette semaine",
      "Injection de triamcinolone dans la lésion"
    ],
    answer: 0,
    explain: "Orgelet externe : infection aiguë d’une glande à la base d’un cil. Compresses chaudes et massage ; il guérit seul en une à deux semaines. Pas d’antibiotique oral sans cellulite.",
    deep: "**Ce que c’est :** un orgelet externe, infection aiguë (souvent à staphylocoque doré) d’une glande de Zeis ou de Moll. **Quoi faire :** compresses chaudes 10 à 15 min, 2 à 4 fois par jour, hygiène des paupières ; il se draine et guérit seul. **Quand faire plus :** antibiotique systémique seulement si une cellulite s’étend autour ; ophtalmologie si un nodule persiste après des semaines.",
    why: [
      "Exact : la chaleur fluidifie le contenu et l’aide à se drainer.",
      "Piège : un antibiotique oral n’aide pas un orgelet sans cellulite autour.",
      "L’incision se discute pour un chalazion qui persiste, pas pour un orgelet de 2 jours.",
      "La triamcinolone s’adresse au chalazion chronique, pas à une infection aiguë."
    ]
  },
  {
    id: "H-005", module: "H", topic: "o-chalazion", type: "cat", level: 2, trap: true,
    stem: "Homme de 74 ans : troisième « chalazion » en un an au même endroit de la paupière supérieure gauche, déjà curetté deux fois. Les cils manquent en regard et la conjonctive de cet œil reste rouge. Quelle est la prochaine étape ?",
    figure: null,
    options: [
      "Nouveau curetage et compresses chaudes",
      "Doxycycline orale pendant 3 mois",
      "Injection de triamcinolone dans la lésion",
      "Biopsie envoyée en pathologie"
    ],
    answer: 3,
    explain: "Récidive au même endroit chez l’adulte âgé, cils perdus, œil rouge d’un seul côté : carcinome sébacé jusqu’à preuve du contraire. Biopsie, ophtalmologie cette semaine.",
    deep: "**Le piège :** le carcinome sébacé imite le chalazion ou une conjonctivite chronique d’un seul œil, surtout à la paupière supérieure de la personne âgée. **Signes d’alerte :** récidive au même endroit, madarose, bord libre épaissi, rougeur qui ne guérit pas. **Quoi faire :** biopsie (souvent de pleine épaisseur, parfois des biopsies de la conjonctive), ophtalmologie cette semaine ; retarder augmente le risque de métastases.",
    why: [
      "Piège : un 3e curetage sans pathologie retarde le diagnostic d’un cancer.",
      "La doxycycline prévient des chalazions sur rosacée ; elle ne diagnostique rien ici.",
      "Un corticostéroïde peut masquer temporairement une tumeur.",
      "Exact : récidive au même endroit et madarose = biopsie, carcinome sébacé à éliminer."
    ]
  },
  {
    id: "H-006", module: "H", topic: "o-chalazion", type: "physiopathologie", level: 1, trap: false,
    stem: "Quelle glande est en cause dans un chalazion ?",
    figure: null,
    options: [
      "Glande lacrymale principale",
      "Glande de Moll, sudoripare du cil",
      "Glande de Meibomius du tarse",
      "Cellules caliciformes de la conjonctive"
    ],
    answer: 2,
    explain: "Le chalazion naît d’une glande de Meibomius bouchée : son sébum fuit dans le tarse et provoque un granulome indolore.",
    deep: "**Mécanisme :** les glandes de Meibomius, dans le tarse, sécrètent la couche lipidique des larmes par des orifices au bord libre. Quand l’orifice se bouche (blépharite, rosacée), le sébum s’accumule puis fuit dans le tarse : réaction lipogranulomateuse stérile, le chalazion. **À retenir :** l’orgelet, lui, est une infection aiguë d’une glande de Zeis ou de Moll (externe) ou de Meibomius (interne).",
    why: [
      "La glande lacrymale principale, dans l’orbite, sécrète la partie aqueuse des larmes.",
      "La glande de Moll est en cause dans l’orgelet externe, pas dans le chalazion.",
      "Exact : glande de Meibomius bouchée, sébum qui fuit dans le tarse.",
      "Les cellules caliciformes sécrètent le mucus des larmes ; elles ne forment pas de nodule."
    ]
  },
  {
    id: "H-007", module: "H", topic: "o-ptosis", type: "cat", level: 1, trap: true,
    stem: "Homme de 62 ans, diabétique : paupière gauche tombée depuis ce matin, vision double et céphalée. La pupille gauche est plus grande que la droite et réagit mal. Quelle conduite ?",
    figure: null,
    options: [
      "Paralysie microvasculaire : glycémie et contrôle dans 1 mois",
      "Urgences : angio-TDM ou angio-IRM cérébrale immédiatement",
      "Test de la glace et anticorps anti-récepteur de l’acétylcholine",
      "Ptosis aponévrotique : chirurgie du releveur en électif"
    ],
    answer: 1,
    explain: "Ptosis, diplopie et pupille dilatée : III avec atteinte pupillaire. Un anévrisme de la communicante postérieure peut saigner : imagerie vasculaire immédiatement.",
    deep: "**Ce que c’est :** une paralysie du III qui touche la pupille. Les fibres pupillaires sont en surface du nerf : un anévrisme qui comprime le nerf les atteint tôt. **Le piège :** le diabète oriente vers une atteinte microvasculaire, qui épargne en général la pupille ; ici, la mydriase impose d’éliminer l’anévrisme. **Quoi faire :** urgences immédiatement, angio-TDM ou angio-IRM ; voir le module Neuro-ophtalmologie.",
    why: [
      "Piège : une mydriase ne s’explique pas par une atteinte microvasculaire sans éliminer l’anévrisme.",
      "Exact : III avec pupille dilatée = imagerie vasculaire immédiatement.",
      "La myasthénie ne touche jamais la pupille.",
      "L’aponévrose ne donne ni diplopie ni mydriase."
    ]
  },
  {
    id: "H-008", module: "H", topic: "o-ptosis", type: "diagnostic", level: 1, trap: false,
    stem: "Femme de 76 ans, lentilles rigides depuis 30 ans : paupière droite basse depuis 2 ans. MRD1 à 1 mm à droite, 4 mm à gauche ; pli palpébral droit très haut ; fonction du releveur 14 mm des deux côtés ; pupilles égales. Quel diagnostic ?",
    figure: null,
    options: [
      "Ptosis myogène par myopathie",
      "Syndrome de Horner droit",
      "Ptosis aponévrotique droit",
      "Paralysie partielle du III droit"
    ],
    answer: 2,
    explain: "Pli haut, bonne fonction du releveur, pupilles égales, âge et lentilles rigides : l’aponévrose du releveur s’est désinsérée du tarse. C’est la cause la plus fréquente de ptosis acquis.",
    deep: "**Les indices :** pli palpébral haut (l’aponévrose qui le forme a glissé), fonction du releveur bonne (le muscle va bien), pupilles égales, facteurs de risque (âge, lentilles rigides). **Quoi faire :** ophtalmologie en suivi régulier ; chirurgie (avancement de l’aponévrose) si le champ visuel est gêné.",
    why: [
      "Une myopathie donne une fonction du releveur faible, souvent des deux côtés.",
      "Le Horner donne un ptosis de 1 à 2 mm avec un myosis : les pupilles sont égales ici.",
      "Exact : pli haut et bonne fonction du releveur = aponévrose désinsérée.",
      "Un III réduit la fonction du releveur et la motilité ; ici, elles sont normales."
    ]
  },
  {
    id: "H-009", module: "H", topic: "o-ptosis", type: "physiopathologie", level: 2, trap: false,
    stem: "Femme de 34 ans : ptosis gauche et vision double qui apparaissent en fin de journée. Après 2 minutes de glace sur la paupière, elle remonte de 3 mm. Quel mécanisme explique ce ptosis ?",
    figure: null,
    options: [
      "Aponévrose du releveur détachée du tarse",
      "Interruption de la voie sympathique du Müller",
      "Compression du III par un anévrisme",
      "Anticorps contre la jonction neuromusculaire"
    ],
    answer: 3,
    explain: "Ptosis qui se fatigue et remonte au froid : myasthénie. Les anticorps bloquent la jonction neuromusculaire ; le froid ralentit la dégradation de l’acétylcholine et améliore la transmission.",
    deep: "**Mécanisme :** dans la myasthénie, des anticorps (souvent anti-récepteur de l’acétylcholine) réduisent la transmission neuromusculaire ; l’effort répété l’épuise, d’où un ptosis pire le soir. **Le test :** le froid améliore la transmission ; une paupière qui remonte d’au moins 2 mm après 2 minutes de glace rend la myasthénie probable. **Quoi faire :** neurologie ; urgences si la déglutition, la parole ou la respiration faiblissent.",
    why: [
      "L’aponévrose désinsérée donne un ptosis stable, pas de fatigabilité ni de diplopie.",
      "Le Horner donne un ptosis léger fixe avec un myosis, sans diplopie.",
      "Un III compressif donne une pupille dilatée et un ptosis stable.",
      "Exact : fatigabilité et test de la glace positif = jonction neuromusculaire bloquée."
    ]
  },
  {
    id: "H-010", module: "H", topic: "o-orbitopathie-thyroidienne", type: "cat", level: 1, trap: false,
    stem: "Femme de 48 ans, maladie de Graves, exophtalmie depuis 6 mois. Depuis une semaine, la vision de l’œil droit baisse à 6/12 et les couleurs paraissent délavées ; DPAR droit. Que fais-tu ?",
    figure: null,
    options: [
      "Larmes artificielles et contrôle dans 3 mois",
      "Sélénium oral pendant 6 mois",
      "Ophtalmologie immédiatement, corticoïdes IV",
      "Iode radioactif pour mieux contrôler la thyroïde"
    ],
    answer: 2,
    explain: "Baisse d’acuité, couleurs délavées et DPAR : neuropathie optique compressive. Ophtalmologie immédiatement : méthylprednisolone IV à haute dose, décompression si la vision ne remonte pas.",
    deep: "**Ce que c’est :** les muscles grossis compriment le nerf optique à l’apex. **Pourquoi l’urgence :** la perte de vision peut devenir définitive. **Quoi faire :** méthylprednisolone IV 0,5 à 1 g par jour, 3 jours de suite ; décompression orbitaire urgente si la réponse est absente ou faible en 1 à 2 semaines (EUGOGO 2021).",
    why: [
      "Piège : les larmes traitent la surface, pas un nerf comprimé.",
      "Le sélénium vise les formes légères ; il ne traite pas une neuropathie.",
      "Exact : neuropathie compressive = corticoïdes IV à haute dose sans délai.",
      "L’iode radioactif peut aggraver l’orbitopathie."
    ]
  },
  {
    id: "H-011", module: "H", topic: "o-orbitopathie-thyroidienne", type: "cat", level: 2, trap: true,
    stem: "Homme de 52 ans, fumeur, maladie de Graves avec une orbitopathie légère et active (paupières un peu gonflées, rétraction). On prévoit un traitement à l’iode radioactif. Quel conseil donnes-tu ?",
    figure: null,
    options: [
      "Aucune précaution : l’iode n’agit que sur la thyroïde",
      "Arrêt du tabac et prednisone orale de couverture",
      "Décompression orbitaire avant l’iode",
      "Lunettes de soleil seulement, sans autre mesure"
    ],
    answer: 1,
    explain: "L’iode radioactif peut aggraver une orbitopathie, surtout chez le fumeur dont la maladie est active. Arrêt du tabac et prednisone orale de couverture, diminuée sur quelques semaines à 3 mois.",
    deep: "**Le piège :** croire l’iode sans effet sur l’orbite. **Les faits :** l’iode radioactif peut déclencher ou aggraver l’orbitopathie, surtout chez le fumeur, avec une maladie active ou des anticorps élevés. **Quoi faire :** arrêt du tabac ; prednisone orale de couverture (EUGOGO 2021 : 0,3 à 0,5 mg/kg au départ chez le patient à risque, arrêtée après 3 mois) ; dans une forme active modérée à sévère, on préfère d’autres traitements de la thyroïde.",
    why: [
      "Piège : l’iode radioactif peut aggraver l’orbitopathie.",
      "Exact : tabac arrêté et prednisone de couverture limitent l’aggravation.",
      "La décompression vise une neuropathie ou une exophtalmie inactive, pas la prévention.",
      "Les lunettes protègent la surface mais ne préviennent pas l’aggravation."
    ]
  },
  {
    id: "H-012", module: "H", topic: "o-orbitopathie-thyroidienne", type: "diagnostic", level: 1, trap: false,
    stem: "Quel est le signe le plus fréquent de l’orbitopathie thyroïdienne ?",
    figure: null,
    options: [
      "Rétraction de la paupière supérieure",
      "Paralysie du nerf abducens (VI)",
      "Ptosis des deux paupières supérieures",
      "Myosis bilatéral et réactif"
    ],
    answer: 0,
    explain: "La rétraction de la paupière supérieure, avec la sclère visible au-dessus du limbe, est le signe le plus fréquent ; l’exophtalmie et la diplopie restrictive suivent.",
    deep: "**Le signe :** paupière supérieure rétractée, regard fixe, retard de la paupière au regard vers le bas. **Pourquoi :** inflammation et fibrose du releveur et du muscle de Müller, et stimulation sympathique. **À retenir :** une exophtalmie avec rétraction palpébrale oriente vers la thyroïde ; une exophtalmie d’un seul côté sans rétraction fait chercher une tumeur.",
    why: [
      "Exact : la rétraction palpébrale est le signe le plus fréquent.",
      "La diplopie de l’orbitopathie est restrictive (droit inférieur, droit médial), pas une paralysie du VI.",
      "L’orbitopathie rétracte les paupières ; un ptosis fait chercher autre chose, dont une myasthénie associée.",
      "L’orbitopathie ne touche pas la pupille."
    ]
  },
  {
    id: "H-013", module: "H", topic: "o-tumeurs-paupiere", type: "diagnostic", level: 1, trap: false,
    stem: "Homme de 71 ans, ancien couvreur : nodule de la paupière inférieure droite depuis un an, bord perlé, petits vaisseaux à la surface, croûte centrale ; les cils manquent en regard. Quel est le diagnostic le plus probable ?",
    figure: null,
    options: [
      "Carcinome basocellulaire",
      "Chalazion chronique de la paupière",
      "Kératose séborrhéique",
      "Orgelet externe surinfecté"
    ],
    answer: 0,
    explain: "Bord perlé, télangiectasies, ulcère croûteux et madarose chez un adulte exposé au soleil : carcinome basocellulaire, le cancer le plus fréquent des paupières. Biopsie, ophtalmologie cette semaine.",
    deep: "**Les indices :** nodule perlé à télangiectasies, ulcère central (bords roulés), perte de cils (la tumeur détruit les follicules), paupière inférieure, exposition solaire. **Quoi faire :** biopsie, puis exérèse à marges contrôlées (chirurgie de Mohs) et reconstruction. **À retenir :** il métastase rarement mais détruit localement, surtout au canthus interne.",
    why: [
      "Exact : bord perlé, télangiectasies et madarose = basocellulaire.",
      "Un chalazion ne détruit pas les cils et n’a pas de télangiectasies perlées.",
      "La kératose séborrhéique est « posée » sur la peau et respecte le bord libre.",
      "L’orgelet est aigu et douloureux ; il ne dure pas un an."
    ]
  },
  {
    id: "H-014", module: "H", topic: "o-tumeurs-paupiere", type: "cat", level: 2, trap: true,
    stem: "Femme de 79 ans : « conjonctivite » de l’œil gauche depuis 6 mois malgré trois traitements de gouttes. La paupière supérieure gauche est épaissie, jaunâtre par endroits, et les cils y sont clairsemés. Quelle conduite ?",
    figure: null,
    options: [
      "Nouvelle goutte antibiotique-corticoïde pour 2 semaines",
      "Compresses chaudes et hygiène des paupières",
      "Biopsie de la paupière, ophtalmologie cette semaine",
      "Culture conjonctivale et revoir dans 3 mois"
    ],
    answer: 2,
    explain: "Inflammation d’un seul œil qui ne guérit pas, paupière supérieure épaissie et cils perdus chez une personne âgée : carcinome sébacé jusqu’à preuve du contraire. Biopsie de pleine épaisseur et de la conjonctive.",
    deep: "**Le piège :** le carcinome sébacé imite une blépharoconjonctivite chronique d’un seul côté ou un chalazion qui revient. **Pourquoi c’est grave :** il s’étend dans la conjonctive et peut gagner les ganglions ; le retard diagnostique aggrave le pronostic. **Quoi faire :** ophtalmologie cette semaine ; biopsie de pleine épaisseur et biopsies de la conjonctive ; chercher un syndrome de Muir-Torre.",
    why: [
      "Piège : un nouveau traitement de gouttes retarde encore le diagnostic d’un cancer.",
      "La chaleur soulage une blépharite, pas une tumeur.",
      "Exact : inflammation unilatérale chronique et madarose = biopsie, carcinome sébacé à éliminer.",
      "Trois mois d’attente laissent la tumeur s’étendre."
    ]
  },
  {
    id: "H-015", module: "H", topic: "o-larmoiement", type: "cat", level: 1, trap: true,
    stem: "Femme de 70 ans : depuis 2 jours, tuméfaction rouge, chaude et très douloureuse sous le coin interne de l’œil gauche, qui larmoie depuis des mois. Du pus sort à la pression. Vision et mouvements normaux. Que fais-tu ?",
    figure: null,
    options: [
      "Sondage et irrigation des voies lacrymales dès aujourd’hui",
      "Antibiotique oral ; ophtalmologie dans les 24 h",
      "Gouttes antibiotiques seules pendant 7 jours",
      "Dacryocystorhinostomie en urgence ce soir"
    ],
    answer: 1,
    explain: "Dacryocystite aiguë sans signe orbitaire : antibiotique oral actif sur staphylocoques et streptocoques, compresses chaudes, ophtalmologie dans les 24 h. Pas de sondage en phase aiguë.",
    deep: "**Ce que c’est :** une infection du sac lacrymal en amont d’un canal lacrymonasal bouché. **Le piège :** sonder ou irriguer un tissu enflammé crée de fausses routes et diffuse l’infection. **Quoi faire :** antibiotique oral (IV si cellulite), compresses chaudes, drainage d’un abcès si besoin ; dacryocystorhinostomie une fois l’infection éteinte pour éviter les récidives.",
    why: [
      "Piège : le sondage en phase aiguë crée de fausses routes et diffuse l’infection.",
      "Exact : antibiotique oral et ophtalmologie dans les 24 h ; IV si signes orbitaires.",
      "Les gouttes n’atteignent pas le sac lacrymal infecté.",
      "La dacryocystorhinostomie se fait à froid, une fois l’infection éteinte."
    ]
  },
  {
    id: "H-016", module: "H", topic: "o-larmoiement", type: "diagnostic", level: 1, trap: false,
    stem: "Homme de 66 ans : les yeux coulent des deux côtés, surtout au vent et en lisant ; sensation de sable, bord des paupières rouge. L’irrigation montre des voies lacrymales perméables. Cause la plus probable ?",
    figure: null,
    options: [
      "Œil sec et blépharite : larmoiement réflexe",
      "Obstruction acquise des deux canaux lacrymonasaux",
      "Dacryocystite chronique des deux côtés",
      "Paralysie faciale des deux côtés"
    ],
    answer: 0,
    explain: "Voies perméables, sable, bord des paupières rouge, larmes au vent : l’œil sec et la blépharite déclenchent un larmoiement réflexe. On traite la surface : larmes artificielles, hygiène des paupières.",
    deep: "**Le raisonnement :** un larmoiement vient d’un excès de production ou d’un défaut de drainage ; ici le drainage est libre. **La cause :** la surface irritée (œil sec, blépharite) déclenche la sécrétion réflexe de la glande lacrymale. **Quoi faire :** larmes artificielles, compresses chaudes, hygiène des paupières ; pas de chirurgie lacrymale.",
    why: [
      "Exact : drainage libre et surface irritée = larmoiement réflexe.",
      "L’irrigation est perméable : il n’y a pas d’obstruction.",
      "Une dacryocystite donne une tuméfaction du sac et du pus au reflux.",
      "Une paralysie faciale empêche la fermeture ; elle serait évidente à l’examen."
    ]
  },
  {
    id: "H-017", module: "H", topic: "o-cellulite", type: "image", level: 2, trap: false,
    stem: "TDM des orbites avec contraste chez un patient fébrile dont la paupière droite est rouge et gonflée. Que montrent les pointes de flèche, en dehors du globe droit ?",
    figure: { type: "photo", id: "IMG3-057" },
    options: [
      "Une cellulite préseptale seule",
      "Un abcès de l’orbite à paroi rehaussée",
      "Une fracture de la paroi latérale",
      "Un hématome sous-périosté traumatique"
    ],
    answer: 1,
    explain: "Collection à paroi rehaussée en dehors du globe droit : abcès de l’orbite. Hospitalisation, antibiotiques IV, avis ORL et ophtalmologie pour un drainage.",
    deep: "**Lecture :** une collection liquidienne entourée d’une paroi qui prend le contraste, derrière le septum et contre le globe : abcès. Les tissus mous en avant du globe droit sont aussi épaissis (atteinte de la paupière). **Quoi faire :** antibiotiques IV, ORL et ophtalmologie sans délai ; acuité, pupilles et motilité surveillées ; drainage selon la taille et la vision.",
    why: [
      "Une préseptale seule reste en avant du septum, sans collection contre le globe.",
      "Exact : collection à paroi rehaussée contre le globe = abcès de l’orbite.",
      "Une fracture se lit sur l’os ; les flèches désignent ici une collection des tissus mous.",
      "Sans traumatisme ni contenu dense de sang, l’hématome n’explique pas une paroi rehaussée."
    ]
  }
]);
