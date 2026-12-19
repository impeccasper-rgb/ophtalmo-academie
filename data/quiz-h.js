var G = (typeof window !== 'undefined') ? window : globalThis;
G.OPH = G.OPH || {};

// QCM du module H (oculoplastie) : 3 à 5 par fiche (H-001 à H-017 : nuit du 13 déc. ; H-018 à H-033 : approfondissement du 16 déc.). Même schéma que quiz-d (docs/SCHEMA.md §2). Sources : docs/FACTS.md, section L.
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
    stem: "TDM des orbites avec contraste chez un patient fébrile dont la paupière droite est rouge et gonflée. Que montre l’orbite droite, en dehors du globe ?",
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
  },
  {
    id: "H-018", module: "H", topic: "o-malpositions", type: "diagnostic", level: 1, trap: false,
    stem: "Femme de 82 ans : œil droit rouge et larmoyant depuis 2 mois, sensation de sable. Les cils de la paupière inférieure ne se voient plus et le bord libre est tourné vers l’œil ; quand on tire la peau vers la joue, la gêne disparaît. Quel diagnostic ?",
    figure: null,
    options: [
      "Ectropion involutif de la paupière inférieure",
      "Conjonctivite bactérienne chronique",
      "Trichiasis sur une paupière bien placée",
      "Entropion involutif de la paupière inférieure"
    ],
    answer: 3,
    explain: "Bord libre tourné vers l’œil, cils qui frottent, soulagement quand on remet la paupière en place : entropion involutif, par laxité et désinsertion des rétracteurs.",
    deep: "**Le mécanisme :** avec l’âge, les tendons canthaux se distendent, les rétracteurs se désinsèrent et l’orbiculaire préseptal chevauche le tarse : le bord bascule vers l’œil. **Quoi faire :** fluorescéine, ruban et lubrifiant en attendant ; chirurgie (bandelette tarsale externe et réinsertion des rétracteurs) en suivi régulier, cette semaine si la cornée se colore.",
    why: [
      "L’ectropion éverse le bord ; ici, il est tourné vers l’œil.",
      "Une conjonctivite ne fait ni disparaître les cils ni basculer le bord libre.",
      "Dans le trichiasis, la paupière est en place ; seuls quelques cils dévient.",
      "Exact : bord tourné vers l’œil, cils qui frottent, soulagement quand on tire la paupière."
    ]
  },
  {
    id: "H-019", module: "H", topic: "o-malpositions", type: "cat", level: 2, trap: false,
    stem: "Homme de 79 ans : paupière inférieure gauche éversée depuis un an, larmes sur la joue, conjonctive rouge exposée. Au pincement, la paupière se décolle nettement du globe et revient lentement. Cornée claire à la fluorescéine. Quelle conduite ?",
    figure: null,
    options: [
      "Lubrifiant ; chirurgie de resserrement en suivi régulier",
      "Sondage des voies lacrymales pour le larmoiement",
      "Gouttes antibiotiques pendant 10 jours",
      "Ophtalmologie immédiatement pour une tarsorraphie"
    ],
    answer: 0,
    explain: "Ectropion involutif par laxité horizontale, sans atteinte de la cornée : lubrifiant et chirurgie de la paupière (bandelette tarsale externe) en suivi régulier.",
    deep: "**Pourquoi il larmoie :** le point lacrymal ne trempe plus dans le lac de larmes ; les voies sont souvent libres. **Le geste clé :** le pincement chiffre la laxité ; la fluorescéine dit si la cornée souffre. **Quoi faire :** larmes et onguent ; bandelette tarsale externe en oculoplastie ; cette semaine seulement si la cornée se colore.",
    why: [
      "Exact : ectropion par laxité, cornée intacte = lubrifiant et chirurgie programmée.",
      "Le larmoiement vient du point éversé, pas d’un canal bouché.",
      "Ce n’est pas une infection ; un antibiotique ne change rien.",
      "Sans kératite ni ulcère, rien ne presse ; la tarsorraphie n’est pas le traitement de l’ectropion."
    ]
  },
  {
    id: "H-020", module: "H", topic: "o-malpositions", type: "physiopathologie", level: 3, trap: false,
    stem: "Femme de 68 ans : trichiasis et entropion des deux paupières supérieures, qui récidivent après deux épilations. À l’éversion : conjonctive cicatricielle, brides entre la paupière et le globe, culs-de-sac raccourcis. Quel mécanisme et quelle démarche ?",
    figure: null,
    options: [
      "Laxité des tendons canthaux : bandelette tarsale externe",
      "Spasme de l’orbiculaire : toxine botulique seule",
      "Lamelle postérieure rétractée : chercher une pemphigoïde",
      "Dysfonction meibomienne : compresses et doxycycline"
    ],
    answer: 2,
    explain: "Entropion des deux côtés avec brides et culs-de-sac raccourcis : entropion cicatriciel, la conjonctive rétractée enroule le bord vers l’œil. On cherche une maladie systémique (pemphigoïde muqueuse, Stevens-Johnson) avant d’opérer.",
    deep: "**Le mécanisme :** la lamelle postérieure (tarse et conjonctive) se rétracte et enroule le bord vers le globe. **Les causes :** pemphigoïde muqueuse, Stevens-Johnson, trachome, brûlure, gouttes au long cours. **Quoi faire :** ophtalmologie cette semaine ; biopsie de la conjonctive si une pemphigoïde est suspectée ; opérer sans contrôler l’inflammation aggrave la cicatrice.",
    why: [
      "La laxité donne un entropion involutif de la paupière inférieure, sans brides.",
      "Un spasme peut démasquer un entropion, mais n’explique pas les brides.",
      "Exact : brides et culs-de-sac raccourcis = entropion cicatriciel, cause systémique à chercher.",
      "La dysfonction meibomienne ne crée ni brides ni culs-de-sac raccourcis."
    ]
  },
  {
    id: "H-021", module: "H", topic: "o-paralysie-faciale", type: "cat", level: 2, trap: false,
    stem: "Homme de 41 ans : depuis ce matin, tout le côté gauche du visage est paralysé, front compris. L’œil gauche ne ferme pas complètement mais roule vers le haut ; cornée claire, sensibilité normale. Aucun autre déficit. Quelle conduite ?",
    figure: null,
    options: [
      "Valacyclovir seul pendant 7 jours",
      "Prednisone orale ; larmes le jour, onguent et fermeture la nuit",
      "IRM cérébrale en urgence avant tout traitement",
      "Tarsorraphie dès aujourd’hui pour protéger la cornée"
    ],
    answer: 1,
    explain: "Paralysie de Bell typique vue tôt : prednisone dans les 72 h et protection de l’œil. Pas d’imagerie systématique ; la tarsorraphie vise une kératite qui persiste.",
    deep: "**Le traitement :** corticostéroïde oral dans les 72 h (par exemple prednisone 50 mg par jour pendant 10 jours) ; antiviral seulement en plus, si la paralysie est sévère ou complète. **L’œil :** larmes le jour, onguent et paupière fermée la nuit ; fluorescéine à chaque visite. **Quand référer :** cornée qui se colore malgré les soins, insensible, ou signe de Bell absent : ophtalmologie dans les 24 h.",
    why: [
      "Un antiviral seul n’est pas recommandé dans la paralysie de Bell.",
      "Exact : prednisone dans les 72 h et protection de la cornée.",
      "Sans signe atypique, l’imagerie n’est pas systématique et ne doit pas retarder le traitement.",
      "Cornée claire et signe de Bell présent : la lubrification suffit pour l’instant."
    ]
  },
  {
    id: "H-022", module: "H", topic: "o-paralysie-faciale", type: "diagnostic", level: 2, trap: true,
    stem: "Femme de 74 ans, fibrillation auriculaire : depuis 1 heure, la bouche tombe à droite et la joue droite est molle. Elle ferme bien les yeux et plisse normalement les deux côtés du front. Quel est le diagnostic le plus probable ?",
    figure: null,
    options: [
      "Paralysie de Bell droite",
      "Syndrome de Ramsay Hunt droit",
      "Ectropion paralytique droit",
      "AVC avec paralysie faciale centrale"
    ],
    answer: 3,
    explain: "Front épargné, début brutal, fibrillation auriculaire : paralysie faciale centrale, AVC jusqu’à preuve du contraire. Urgences immédiatement.",
    deep: "**Le piège :** toute paralysie faciale n’est pas une paralysie de Bell. **Pourquoi le front compte :** il reçoit une commande des deux hémisphères ; une lésion centrale l’épargne, une atteinte du nerf (Bell) le paralyse. **Quoi faire :** code AVC, urgences immédiatement.",
    why: [
      "Piège : la paralysie de Bell paralyse aussi le front et la fermeture de l’œil.",
      "Le Ramsay Hunt atteint le nerf lui-même (front compris), avec des vésicules dans l’oreille.",
      "L’ectropion paralytique est une conséquence d’une atteinte du nerf, pas une cause.",
      "Exact : front épargné et début brutal = atteinte centrale, AVC à éliminer."
    ]
  },
  {
    id: "H-023", module: "H", topic: "o-paralysie-faciale", type: "cat", level: 3, trap: false,
    stem: "Homme de 58 ans, 2 semaines après l’exérèse d’un neurinome de l’acoustique droit : paralysie faciale droite complète, l’œil ne roule pas vers le haut à la fermeture, cornée insensible au coton, piqueté inférieur malgré les larmes. Quelle conduite ?",
    figure: null,
    options: [
      "Ophtalmologie dans les 24 h pour couvrir la cornée",
      "Larmes artificielles 4 fois par jour, revoir dans 3 mois",
      "Gouttes antibiotiques et pansement occlusif serré",
      "Attendre que le nerf récupère avant tout geste"
    ],
    answer: 0,
    explain: "V et VII atteints, signe de Bell absent, kératite malgré les larmes : risque d’ulcère par exposition et par cornée insensible. Ophtalmologie dans les 24 h pour couvrir la cornée (ptosis protecteur, tarsorraphie).",
    deep: "**Pourquoi c’est grave :** une cornée insensible ne déclenche plus le clignement ni la douleur d’alarme, et sans signe de Bell elle reste découverte. **Quoi faire :** onguent fréquent, fermeture la nuit ; ptosis protecteur par toxine botulique ou tarsorraphie, puis poids d’or si la paralysie dure. **À retenir :** l’ulcère peut perforer sans douleur.",
    why: [
      "Exact : cornée insensible, Bell absent et kératite = couvrir la cornée rapidement.",
      "Trop peu, trop tard : la kératite progresse déjà malgré les larmes.",
      "Un pansement mal posé frotte ; les antibiotiques ne protègent pas de l’exposition.",
      "Si le nerf récupère, ce sera en mois ; la cornée n’attend pas."
    ]
  },
  {
    id: "H-024", module: "H", topic: "o-larmoiement", type: "image", level: 2, trap: false,
    stem: "Femme de 50 ans : tuméfaction rouge et douloureuse au coin interne gauche, paupière gonflée ; vision et mouvements normaux. TDM avec contraste (coupes coronale et axiale). Quelle structure est distendue au coin interne gauche (à droite des images) ?",
    figure: { type: "photo", id: "IMG3-110" },
    options: [
      "Le droit médial, grossi par une myosite",
      "Un abcès sous-périosté de la paroi médiale",
      "Le sac lacrymal, distendu par l’infection",
      "Le globe, déformé par une rupture"
    ],
    answer: 2,
    explain: "Collection arrondie au coin interne, en avant du septum, avec infiltration de la paupière : sac lacrymal distendu, dacryocystite aiguë avec cellulite préseptale. Antibiotique, ophtalmologie dans les 24 h ; IV si signes orbitaires.",
    deep: "**Lecture :** le sac lacrymal est dans sa fosse, au coin interne, en avant du septum : sa distension reste préseptale. **Quoi faire :** antibiotique oral actif sur staphylocoques et streptocoques, compresses chaudes ; pas de sondage en phase aiguë ; dacryocystorhinostomie à froid. **Surveiller :** douleur aux mouvements, proptose, vision (cellulite orbitaire).",
    why: [
      "Le droit médial longe la paroi, derrière le septum ; il n’est pas au coin interne superficiel.",
      "Un abcès sous-périosté forme une lentille le long de la paroi médiale, derrière le septum.",
      "Exact : sac lacrymal distendu au coin interne = dacryocystite avec cellulite préseptale.",
      "Aucun traumatisme ; le globe garde sa forme."
    ]
  },
  {
    id: "H-025", module: "H", topic: "o-tumeurs-paupiere", type: "image", level: 2, trap: false,
    stem: "Femme de 77 ans : « chalazion » de la paupière supérieure gauche curetté deux fois en un an, et rougeur de cet œil qui ne guérit pas. La paupière est éversée sur la photo. Quelle conduite ?",
    figure: { type: "photo", id: "IMG3-112" },
    options: [
      "Troisième curetage et compresses chaudes",
      "Goutte antibiotique-corticoïde pendant 2 semaines",
      "Injection de triamcinolone dans la lésion",
      "Biopsie de pleine épaisseur et de la conjonctive"
    ],
    answer: 3,
    explain: "Nodule jaunâtre sur la face conjonctivale, récidive au même endroit, œil rouge qui ne guérit pas chez une personne âgée : carcinome sébacé jusqu’à preuve du contraire. Biopsie de pleine épaisseur et biopsies de la conjonctive.",
    deep: "**Lecture :** sur la paupière supérieure éversée, nodule jaunâtre du tarse ; le jaune vient des lipides de la tumeur sébacée. **Pourquoi la biopsie :** le carcinome sébacé imite le chalazion et la conjonctivite chronique, et s’étend dans la conjonctive. **Quoi faire :** ophtalmologie ; biopsie de pleine épaisseur et biopsies cartographiques de la conjonctive ; chercher un syndrome de Muir-Torre.",
    why: [
      "Un 3e curetage sans pathologie retarde le diagnostic.",
      "Les gouttes masquent l’inflammation et retardent le diagnostic.",
      "Un corticostéroïde peut faire régresser un temps une tumeur.",
      "Exact : récidive au même endroit et nodule jaunâtre = biopsie, carcinome sébacé à éliminer."
    ]
  },
  {
    id: "H-026", module: "H", topic: "o-tumeurs-paupiere", type: "cat", level: 3, trap: false,
    stem: "Homme de 66 ans : plaque plane, ferme, blanchâtre et mal limitée au canthus interne droit depuis 2 ans, d’allure cicatricielle, sans ulcère ; quelques cils manquent. La biopsie montre un carcinome basocellulaire sclérodermiforme. Quel traitement ?",
    figure: null,
    options: [
      "Chirurgie de Mohs, puis reconstruction en oculoplastie",
      "Exérèse à 2 mm de la lésion visible, sans contrôle des marges",
      "Imiquimod en crème pendant 6 semaines",
      "Surveillance photographique tous les 6 mois"
    ],
    answer: 0,
    explain: "Basocellulaire sclérodermiforme du canthus interne : il s’étend au-delà de ce qu’on voit et récidive souvent. Exérèse avec contrôle de toutes les marges (Mohs), puis reconstruction.",
    deep: "**Pourquoi Mohs :** chaque marge est examinée pendant l’intervention ; c’est la technique au plus faible taux de récidive, surtout au canthus interne et pour les formes mal limitées. **Le danger :** au canthus interne, la tumeur suit les plans profonds vers l’orbite et les voies lacrymales. **Au Québec :** Mohs surtout en dermatologie, reconstruction par l’oculoplasticien.",
    why: [
      "Exact : forme mal limitée du canthus interne = marges contrôlées (Mohs).",
      "Une marge fixe sans contrôle laisse souvent de la tumeur dans cette forme infiltrante.",
      "L’imiquimod est moins efficace que l’exérèse ; il ne convient pas à cette forme.",
      "Une tumeur prouvée ne se surveille pas : elle progresse vers l’orbite."
    ]
  },
  {
    id: "H-027", module: "H", topic: "o-orbitopathie-thyroidienne", type: "image", level: 2, trap: false,
    stem: "Femme de 55 ans, maladie de Graves : vision gauche à 6/15 et couleurs ternes depuis 10 jours. TDM axiale avec contraste. Que montre l’orbite gauche (à droite de l’image) ?",
    figure: { type: "photo", id: "IMG3-106" },
    options: [
      "Une tumeur de l’apex qui envahit le nerf optique",
      "Muscles droits grossis, tendons épargnés, apex encombré",
      "Un abcès sous-périosté de la paroi médiale",
      "Un hématome rétrobulbaire qui tend le globe"
    ],
    answer: 1,
    explain: "Ventres des droits médial et latéral gauches grossis, tendons fins épargnés, apex encombré qui comprime le nerf : orbitopathie thyroïdienne avec neuropathie compressive. Ophtalmologie immédiatement, méthylprednisolone IV.",
    deep: "**Lecture :** dans l’orbitopathie, le ventre du muscle grossit et le tendon reste fin ; dans une myosite, le tendon est pris aussi. **Pourquoi l’urgence :** à l’apex, les muscles grossis écrasent le nerf optique (flèche rouge). **Quoi faire :** méthylprednisolone IV 0,5 à 1 g par jour, 3 jours de suite ; décompression orbitaire si la vision ne remonte pas en 1 à 2 semaines.",
    why: [
      "Pas de masse distincte : ce sont les muscles eux-mêmes qui sont grossis.",
      "Exact : muscles grossis, tendons épargnés, apex encombré = orbitopathie avec compression.",
      "Ni collection le long de la paroi ni contexte infectieux.",
      "Ni traumatisme ni sang ; le globe garde sa forme."
    ]
  },
  {
    id: "H-028", module: "H", topic: "o-orbitopathie-thyroidienne", type: "cat", level: 3, trap: true,
    stem: "Homme de 66 ans, fumeur, orbitopathie de Graves active : l’œil droit avance à peine (2 mm de plus qu’à gauche), mais sa vision est passée de 6/6 à 6/12 en 3 semaines, avec un DPAR droit. Que conclus-tu ?",
    figure: null,
    options: [
      "Peu d’exophtalmie : neuropathie improbable, revoir dans 3 mois",
      "Cataracte probable : ophtalmologie en suivi régulier",
      "Sécheresse d’exposition : larmes et gel la nuit suffisent",
      "Neuropathie compressive : ophtalmologie immédiatement"
    ],
    answer: 3,
    explain: "Baisse d’acuité et DPAR dans une orbitopathie active : neuropathie optique compressive, même avec peu d’exophtalmie. Une orbite serrée se décomprime mal vers l’avant et l’apex est écrasé.",
    deep: "**Le piège :** croire que la neuropathie suit l’exophtalmie. **Les faits :** l’exophtalmie n’est pas corrélée à la neuropathie ; des paupières serrées et un apex encombré augmentent la pression sur le nerf. **Quoi faire :** ophtalmologie immédiatement ; couleurs, champ visuel ; méthylprednisolone IV à haute dose, décompression si échec.",
    why: [
      "Piège : la neuropathie survient souvent avec peu d’exophtalmie.",
      "Une cataracte ne donne pas de DPAR.",
      "La sécheresse ne donne pas de DPAR et n’explique pas cette baisse.",
      "Exact : acuité qui baisse et DPAR = neuropathie compressive, urgence."
    ]
  },
  {
    id: "H-029", module: "H", topic: "o-cellulite", type: "cat", level: 2, trap: false,
    stem: "Femme de 47 ans, diabète mal contrôlé, admise en acidocétose : douleur de l’orbite gauche, paupière gonflée, ophtalmoplégie, vision à 6/60. Une plaque noire recouvre le cornet nasal gauche. Peu de fièvre. Quelle est la priorité ?",
    figure: null,
    options: [
      "Mucormycose : amphotéricine B et débridement en urgence",
      "Cellulite préseptale : céphalexine orale, revoir dans 48 h",
      "Orbitopathie thyroïdienne : corticoïdes IV et glycémie",
      "Zona ophtalmique : valacyclovir oral et lubrifiants"
    ],
    answer: 0,
    explain: "Acidocétose, escarre noire du nez, ophtalmoplégie et baisse de vision : mucormycose rhino-orbitaire. Urgence vitale : amphotéricine B liposomale, débridement chirurgical, biopsie, ORL et ophtalmologie.",
    deep: "**Le terrain :** acidocétose diabétique, immunodépression, déféroxamine. **Le signe :** escarre noire de la muqueuse du nez ou du palais ; atteinte de l’apex (ophtalmoplégie, baisse de vision). **Quoi faire :** urgences immédiatement ; amphotéricine B liposomale, débridement de tout le tissu nécrosé, parfois exentération ; corriger l’acidocétose.",
    why: [
      "Exact : acidocétose, escarre noire et atteinte de l’apex = mucormycose, traitement immédiat.",
      "Une préseptale ne donne ni ophtalmoplégie ni escarre.",
      "L’orbitopathie ne donne pas d’escarre ; des corticoïdes aggraveraient l’infection.",
      "Le zona donne des vésicules sur le front, pas d’escarre du nez."
    ]
  },
  {
    id: "H-030", module: "H", topic: "o-larmoiement", type: "anatomie", level: 3, trap: false,
    stem: "Pourquoi une dacryocystite aiguë donne-t-elle le plus souvent une cellulite préseptale plutôt qu’orbitaire ?",
    figure: null,
    options: [
      "Le canal lacrymonasal draine le pus vers le nez",
      "Les veines du sac se drainent vers la joue",
      "Le sac lacrymal est situé en avant du septum",
      "La lame papyracée protège le sac lacrymal"
    ],
    answer: 2,
    explain: "Le sac lacrymal occupe sa fosse en avant du septum orbitaire : l’infection reste d’abord préseptale. Elle peut toutefois franchir le septum et devenir orbitaire.",
    deep: "**Anatomie :** le sac est logé dans la fosse lacrymale, entre les crêtes lacrymales antérieure et postérieure, devant le septum. **Conséquence :** la dacryocystite gonfle sous le tendon canthal et infiltre la paupière. **À surveiller :** douleur aux mouvements, proptose ou baisse de vision : l’infection a gagné l’orbite, IV et TDM.",
    why: [
      "Le canal est justement bouché dans la dacryocystite : il ne draine plus rien.",
      "Le drainage veineux n’explique pas où siège la cellulite.",
      "Exact : sac en avant du septum = cellulite d’abord préseptale.",
      "La lame papyracée sépare l’orbite de l’ethmoïde, pas le sac de l’orbite."
    ]
  },
  {
    id: "H-031", module: "H", topic: "o-ptosis", type: "image", level: 1, trap: false,
    stem: "Femme de 70 ans : paupière gauche basse depuis 2 ans, pupilles égales et réactives, motilité normale. Les auteurs ont tracé des repères du reflet cornéen au bord de la paupière supérieure. Quelle mesure chiffrent-ils, et que montre-t-elle ?",
    figure: { type: "photo", id: "IMG3-137" },
    options: [
      "Fonction du releveur, ici normale",
      "Hauteur du pli palpébral, ici trop basse",
      "Fente palpébrale, ici élargie",
      "MRD1, ici nettement réduit"
    ],
    answer: 3,
    explain: "Le MRD1 va du reflet cornéen au bord de la paupière supérieure ; il est normal autour de 4 à 5 mm. Ici, la paupière descend sur le haut de l’iris : MRD1 réduit, ptosis.",
    deep: "**Les deux chiffres du ptosis :** le MRD1 (position de la paupière) et la fonction du releveur (course de la paupière du regard en bas au regard en haut, sourcil bloqué). **Ici :** pupilles égales et motilité normale, donc ni III ni Horner ; un ptosis aponévrotique est probable si la fonction du releveur est bonne.",
    why: [
      "La fonction du releveur est une course, du regard en bas au regard en haut.",
      "Le pli se mesure du bord libre au pli de la peau.",
      "La fente va d’un bord libre à l’autre ; ici, elle est rétrécie.",
      "Exact : du reflet cornéen au bord de la paupière supérieure = MRD1, réduit ici."
    ]
  },
  {
    id: "H-032", module: "H", topic: "o-ptosis", type: "cat", level: 3, trap: false,
    stem: "Homme de 39 ans : douleur au cou du côté droit depuis une manipulation cervicale il y a 2 jours. Paupière droite un peu basse (1 à 2 mm) et pupille droite plus petite, surtout dans le noir. Motilité normale. Quelle conduite ?",
    figure: null,
    options: [
      "Angio-TDM ou angio-IRM de la tête et du cou immédiatement",
      "Test de la glace et anticorps anti-récepteur de l’acétylcholine",
      "Chirurgie du muscle de Müller en électif",
      "Anti-inflammatoire et contrôle dans 2 semaines"
    ],
    answer: 0,
    explain: "Ptosis léger, myosis plus marqué dans le noir et douleur cervicale après une manipulation : Horner douloureux, dissection carotidienne jusqu’à preuve du contraire. Imagerie vasculaire immédiatement.",
    deep: "**Le mécanisme :** la voie sympathique longe la carotide ; une dissection l’interrompt : le muscle de Müller perd son tonus (ptosis de 1 à 2 mm) et la pupille se dilate mal (anisocorie plus grande dans le noir). **Le risque :** AVC. **Quoi faire :** urgences immédiatement, angio-TDM ou angio-IRM de la tête et du cou (module Neuro-ophtalmologie).",
    why: [
      "Exact : Horner douloureux = dissection carotidienne à éliminer immédiatement.",
      "La myasthénie ne touche pas la pupille.",
      "Opérer la paupière manquerait une dissection.",
      "Attendre expose au risque d’AVC."
    ]
  },
  {
    id: "H-033", module: "H", topic: "o-chalazion", type: "physiopathologie", level: 2, trap: false,
    stem: "Femme de 29 ans : gros chalazion de la paupière supérieure droite depuis 2 mois ; elle voit flou de près et de loin de cet œil. Pourquoi la vision baisse-t-elle ?",
    figure: null,
    options: [
      "L’inflammation gagne le nerf optique",
      "Le nodule appuie sur la cornée : astigmatisme",
      "Le sébum trouble le film lacrymal en permanence",
      "Le chalazion bloque le drainage des larmes"
    ],
    answer: 1,
    explain: "Un gros chalazion de la paupière supérieure appuie sur la cornée et la déforme : astigmatisme. La vision revient quand le nodule disparaît (chaleur, incision ou triamcinolone).",
    deep: "**Le mécanisme :** effet de masse sur la cornée, qui devient plus courbe dans un axe. **Chez l’enfant :** cet astigmatisme peut causer une amblyopie ; on traite plus tôt. **Quoi faire :** compresses chaudes ; incision et curetage ou triamcinolone s’il persiste.",
    why: [
      "Un chalazion reste dans le tarse ; il n’atteint pas le nerf optique.",
      "Exact : effet de masse sur la cornée = astigmatisme.",
      "Le film peut être instable, mais cela n’explique pas une baisse durable de la vision.",
      "Les larmes se drainent par les points lacrymaux, au coin interne."
    ]
  },
  {
    id: "H-034", module: "H", topic: "o-tumeurs-paupiere", type: "cat", level: 1, trap: true,
    stem: "Un médecin enlève une petite lésion nodulaire de la paupière, d’allure bénigne à l’examen. Que fait-il de la pièce ?",
    figure: null,
    options: [
      "La jeter : elle paraissait bénigne",
      "L’envoyer en pathologie, comme toute lésion enlevée",
      "L’envoyer seulement si elle a saigné",
      "L’envoyer seulement si le patient a plus de 70 ans"
    ],
    answer: 1,
    explain: "Dans une série montréalaise de 1 935 tumeurs palpébrales, 2,32 % des cas avaient été pris pour bénins en clinique alors que l’histologie était maligne. Toute lésion enlevée part en pathologie.",
    deep: "**Le chiffre :** l’aspect trompe, même pour des cliniciens expérimentés ; seule l’histologie tranche. **Quoi faire :** envoyer chaque pièce en pathologie ; devant un signal de malignité (cils perdus, ulcère, perles, bord déformé, récidive), biopsier d’emblée.",
    why: [
      "Certaines lésions prises pour bénignes en clinique sont malignes : on ne jette jamais la pièce.",
      "Exact : l’histologie seule confirme la bénignité.",
      "Le saignement n’est pas un critère : une lésion maligne peut ne jamais saigner.",
      "L’âge n’exclut rien : une lésion maligne s’observe à tout âge adulte."
    ]
  },
  {
    id: "H-035", module: "H", topic: "o-tumeurs-paupiere", type: "image", level: 2, trap: false,
    stem: "Homme de 70 ans, agriculteur : nodule indolore de la paupière inférieure qui grossit depuis un an. Que montre la photo et que fais-tu ?",
    figure: { type: "photo", id: "IMG3-104" },
    options: [
      "Chalazion : compresses chaudes, puis revoir",
      "Orgelet : antibiotique topique",
      "Nodule perlé à télangiectasies : biopsie, basocellulaire probable",
      "Kyste bénin : photographier et ne rien faire"
    ],
    answer: 2,
    explain: "Nodule translucide, perlé, parcouru de fins vaisseaux sur le bord de la paupière inférieure, qui grossit chez un agriculteur : carcinome basocellulaire jusqu’à preuve du contraire. Biopsie, puis exérèse à marges contrôlées.",
    deep: "**Lecture :** les perles et les télangiectasies sont les signes du basocellulaire nodulaire ; cherche aussi des cils perdus et un ulcère. **Pourquoi pas un chalazion :** il est ferme, dans le tarse, et régresse avec la chaleur. **Quoi faire :** biopsie, puis chirurgie de Mohs ou contrôle des marges, puis reconstruction.",
    why: [
      "Un chalazion est un nodule ferme du tarse, sans vaisseaux fins en surface ; il régresse avec la chaleur.",
      "Un orgelet est une pustule rouge et douloureuse centrée sur un cil, qui évolue en jours.",
      "Exact : perles + télangiectasies + croissance lente = biopsie.",
      "Une lésion qui grossit ne se présume pas bénigne : l’histologie décide."
    ]
  },
  {
    id: "H-036", module: "H", topic: "o-tumeurs-paupiere", type: "diagnostic", level: 2, trap: false,
    stem: "Femme de 45 ans : petite lésion brune, plane, du bord de la paupière inférieure, stable depuis 10 ans ; les cils la traversent et le bord libre est intact. Que fais-tu ?",
    figure: null,
    options: [
      "Biopsie en urgence",
      "Photographier et revoir si elle change",
      "Chirurgie de Mohs d’emblée",
      "Cryothérapie de la lésion"
    ],
    answer: 1,
    explain: "Lésion pigmentée stable, cils conservés, bord libre intact : aucun des cinq signaux de malignité. Nævus probable : photographier, revoir, biopsier si taille, couleur ou bord changent.",
    deep: "**Pourquoi observer :** cils intacts, absence d’ulcère, de perles et de déformation du bord libre ; la stabilité sur 10 ans rassure. **Piège :** « bénin » ne dispense pas d’un suivi : tout changement mène à la biopsie. **Pièce enlevée :** toujours en pathologie.",
    why: [
      "Sans signal de malignité ni changement, une biopsie en urgence n’apporte rien.",
      "Exact : nævus probable, photo de référence et suivi.",
      "La chirurgie de Mohs traite un cancer prouvé, pas une lésion stable sans signal.",
      "Détruire une lésion pigmentée sans histologie peut masquer un mélanome."
    ]
  }
]);
