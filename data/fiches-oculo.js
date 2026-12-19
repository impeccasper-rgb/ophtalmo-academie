var G = (typeof window !== 'undefined') ? window : globalThis;
G.OPH = G.OPH || {};

// Module H · Oculoplastie (paupières, orbite, voies lacrymales). Mêmes champs que les fiches du module D (docs/SCHEMA.md, STYLE-PEDAGO §8–9).
// Sources et doutes : docs/FACTS.md, sections L (13 déc.) et M (16 déc. : audit, CRDS, o-malpositions, o-paralysie-faciale). Mécanismes dessinés : src/figures-oculo.js.
// Renvois : fractures, hématome rétrobulbaire et plaies → module E ; Horner et III → module F ; obstruction lacrymale congénitale → module G.
G.OPH.fiches = (G.OPH.fiches || []).concat([
{
  id: "o-cellulite",
  module: "H",
  order: 1,
  title: "Cellulite préseptale ou orbitaire",
  en: "Preseptal or orbital cellulitis",
  tags: ["urgent", "highyield"],
  oneLiner: "Paupière rouge et gonflée : œil blanc, mobile, vision normale = préseptale ; proptose, douleur aux mouvements ou baisse de vision = orbitaire, urgence.",
  definition: "Une infection de la paupière reste en avant du septum orbitaire (préseptale) ou le franchit et gagne l’orbite (orbitaire). La forme orbitaire menace la vision et peut atteindre le cerveau.",
  anatomy: {
    text: "Le septum orbitaire, membrane tendue du rebord osseux au tarse, sépare la paupière (peau, muscle orbiculaire) du contenu de l’orbite : graisse, muscles, nerf optique. En dedans, la lame papyracée, paroi très mince, sépare l’orbite des cellules ethmoïdales. Les veines de l’orbite, sans valvules, se drainent vers le sinus caverneux."
  },
  causal: {
    title: "De la paupière à l’apex",
    steps: [
      { label: "Septum orbitaire", detail: "Tendu du rebord osseux au tarse, il sépare la paupière (préseptal) de l’orbite (postseptal) et freine l’infection.", kind: "cause" },
      { label: "Cellulite préseptale", detail: "Piqûre, plaie, orgelet, impétigo ou sinusite : infection en avant du septum. Œil blanc, mobile, vision normale.", kind: "lesion" },
      { label: "Sinusite ethmoïdale", detail: "Cause la plus fréquente de cellulite orbitaire, surtout chez l’enfant : l’infection franchit la lame papyracée.", kind: "mecanisme" },
      { label: "Abcès sous-périosté", detail: "Pus entre l’os et le périoste, en dedans : le globe est poussé en avant et en dehors, les mouvements font mal.", kind: "complication" },
      { label: "Apex et sinus caverneux", detail: "Nerf optique comprimé (baisse de vision, DPAR) ; thrombose du sinus caverneux, méningite, abcès cérébral.", kind: "complication" }
    ],
    levers: [
      { at: 1, label: "Antibiotique oral", detail: "Préseptale chez un patient en bon état : antibiotique par la bouche, revoir dans 24 à 48 h." },
      { at: 2, label: "Antibiotiques IV et TDM", detail: "Tout signe orbitaire : hospitalisation, antibiotiques IV, TDM des orbites et des sinus avec contraste, ORL et ophtalmologie." },
      { at: 3, label: "Drainage chirurgical", detail: "Abcès volumineux, vision menacée ou pas d’amélioration sous IV : drainage par l’ORL ou l’ophtalmologiste." }
    ]
  },
  risk: [
    "Enfant de moins de 5 ans (préseptale) ; enfant d’âge scolaire avec sinusite (orbitaire)",
    "Plaie, piqûre d’insecte, impétigo ou orgelet de la paupière",
    "Vaccination incomplète contre Haemophilus influenzae de type b",
    "Diabète, immunodépression ; infection dentaire chez l’adulte",
    "Chirurgie récente des sinus, de l’orbite ou des paupières"
  ],
  presentation: [
    "Paupière rouge, chaude, gonflée, presque toujours d’un seul côté",
    "Fièvre et rhinorrhée fréquentes chez l’enfant",
    "Orbitaire : douleur aux mouvements des yeux, diplopie, œil qui avance, chémosis",
    "Orbitaire grave : baisse de vision, DPAR, céphalée, altération de l’état général"
  ],
  exam: {
    signs: [
      { sign: "Acuité, pupilles (DPAR), vision des couleurs", why: "Ouvrir la paupière s’il le faut : une atteinte du nerf optique impose l’urgence." },
      { sign: "Motilité et douleur aux mouvements", why: "Normales dans la préseptale ; restreinte ou douloureuse dans l’orbitaire." },
      { sign: "Proptose, globe dévié, chémosis", why: "Signent une atteinte derrière le septum ; un abcès est possible." },
      { sign: "Fièvre, raideur de nuque, état de conscience, atteinte des deux yeux", why: "Cherchent une méningite ou une thrombose du sinus caverneux." }
    ],
    tests: [
      { test: "TDM des orbites et des sinus avec contraste", when: "Signe orbitaire ou examen impossible ; d’emblée si vision, DPAR, signes neurologiques ou enfant toxique", read: "Étapes de Chandler : œdème préseptal, cellulite orbitaire, abcès sous-périosté, abcès orbitaire, thrombose du sinus caverneux. IRM si extension intracrânienne suspectée." },
      { test: "FSC, CRP, hémocultures", when: "Cellulite orbitaire ou enfant fébrile", read: "Chez l’enfant, CRP > 120 mg/L ou leucocytes > 20 × 10⁹/L : risque plus élevé d’abcès à opérer." },
      { test: "Culture du pus", when: "Plaie purulente, abcès drainé", read: "Oriente l’antibiotique (Staphylococcus aureus dont SARM, streptocoques)." }
    ]
  },
  ddx: [
    { dx: "Œdème allergique ou piqûre", clue: "Prurit, paupière pâle et molle, peu de douleur, pas de fièvre." },
    { dx: "Chalazion ou orgelet enflammé", clue: "Nodule localisé de la paupière ; peut se compliquer d’une préseptale." },
    { dx: "Dacryocystite aiguë", clue: "Tuméfaction rouge sous le canthus interne, larmoiement, pus au reflux." },
    { dx: "Orbitopathie thyroïdienne, inflammation ou tumeur de l’orbite", clue: "Pas de fièvre, évolution plus lente ; rhabdomyosarcome chez l’enfant." },
    { dx: "Fracture de l’orbite ou hématome", clue: "Après un traumatisme : voir le module Urgences et traumatisme." },
    { dx: "Mucormycose rhino-orbitaire", clue: "Diabète en acidocétose ou immunodépression : escarre noire du nez ou du palais, ophtalmoplégie, peu de fièvre." }
  ],
  redFlags: [
    "Proptose, douleur aux mouvements, ophtalmoplégie ou chémosis : orbitaire, urgence immédiatement",
    "Baisse de vision ou DPAR : nerf optique menacé, urgence immédiatement",
    "Nourrisson, enfant d’allure toxique ou signes neurologiques : hospitaliser, antibiotiques IV"
  ],
  cat: {
    vignette: "Garçon de 7 ans, rhume depuis 5 jours : paupière gauche rouge et gonflée, fièvre, douleur quand il regarde de côté.",
    algo: [
      { q: "Proptose, mouvements douloureux, vision ou DPAR anormales ?", yes: { t: "Orbitaire : urgence, antibiotiques IV, TDM orbites et sinus.", urgent: true }, yesGo: 2, no: "", noGo: 1 },
      { q: "Nourrisson, allure toxique ou suivi impossible ?", yes: { t: "Hospitaliser : antibiotiques IV, réexaminer l’orbite.", urgent: true }, no: "Préseptale : antibiotique oral, revoir dans 24 à 48 h." },
      { q: "Abcès à la TDM ou vision menacée ?", yes: { t: "ORL et ophtalmologie sans délai : drainage à discuter.", urgent: true }, no: "IV poursuivis ; relais oral dès nette amélioration." }
    ],
    phases: [
      { phase: "medical", items: ["Préseptale : antibiotique oral 5 à 7 jours chez l’enfant (plus long chez l’adulte selon l’évolution) ; revoir dans 24 à 48 h", "Orbitaire : antibiotiques IV puis relais oral, 10 à 14 jours au total sans abcès chez l’enfant"] },
      { phase: "chirurgie", items: ["Abcès volumineux, vision menacée ou pas d’amélioration sous IV : drainage (ORL, ophtalmologie) ; beaucoup de petits abcès sous-périostés de l’enfant guérissent sous IV"] },
      { phase: "suivi", items: ["À l’hôpital : acuité, pupilles et motilité plusieurs fois par jour", "Préseptale à domicile : revenir sans attendre si douleur aux mouvements, œil qui avance ou vision qui baisse"] }
    ],
    local: "Chez l’enfant, la Société canadienne de pédiatrie (2026) propose la céphalexine après une plaie, l’amoxicilline si la préseptale vient d’une sinusite, et l’hospitalisation de toute cellulite orbitaire. Au Québec, une cellulite orbitaire ne passe pas par le CRDS : appel direct à l’ophtalmologiste de garde (priorité A du formulaire provincial) ou urgence."
  },
  treatments: [
    { name: "Antibiotique oral (préseptale)", how: "Couvre staphylocoques et streptocoques. Adulte : amoxicilline-clavulanate 875/125 mg 2 fois par jour après une sinusite ou sans porte d’entrée ; céphalexine 500 mg 4 fois par jour après une plaie ou une piqûre.", why: "Préseptale chez un patient en bon état, qu’on peut revoir dans 24 à 48 h.", pros: "À domicile.", cons: "SARM possible : ajouter le triméthoprime-sulfaméthoxazole si plaie purulente ou colonisation connue.", cx: "Échec : la cellulite devient orbitaire." },
    { name: "Antibiotiques IV (orbitaire)", how: "Ceftriaxone ou céfotaxime ; vancomycine si SARM suspecté ; métronidazole si forme grave ou extension intracrânienne.", why: "Cellulite orbitaire, préseptale grave, nourrisson, enfant toxique.", pros: "Couvre sinusite et staphylocoques ; relais oral dès amélioration.", cons: "Hospitalisation.", cx: "Allergie, diarrhée à Clostridioides difficile." },
    { name: "Drainage chirurgical", how: "Ouverture de l’abcès sous-périosté ou orbitaire, souvent avec les sinus, par l’ORL ou l’ophtalmologiste.", why: "Gros abcès, baisse de vision ou DPAR, pas d’amélioration sous IV.", pros: "Décomprime l’orbite, donne une culture.", cons: "Anesthésie générale.", cx: "Saignement, diplopie transitoire." }
  ],
  pearls: [
    { q: "La paupière est si gonflée qu’on ne voit pas l’œil : que fais-tu ?", a: "Tu l’ouvres (écarteur, aide) pour mesurer l’acuité, les pupilles et la motilité. Si l’examen reste impossible, tu traites comme une orbitaire : IV et TDM." },
    { q: "Pourquoi la sinusite ethmoïdale donne-t-elle une cellulite orbitaire ?", a: "La lame papyracée, paroi médiale de l’orbite, est mince et percée de vaisseaux : l’infection passe sous le périoste et forme un abcès sous-périosté médial." },
    { q: "Quelle complication redouter si l’autre œil se prend aussi ?", a: "La thrombose du sinus caverneux : atteinte des deux côtés, paralysies oculomotrices, céphalée, altération de l’état. Les veines de l’orbite, sans valvules, s’y drainent." }
  ],
  sources: [
    "Gill PJ et al., Preseptal and orbital cellulitis, Société canadienne de pédiatrie, Paediatr Child Health 2026;31(6):670-5",
    "EyeWiki : Preseptal Cellulitis ; Orbital Cellulitis (2026)",
    "StatPearls : Orbital Cellulitis ; Periorbital Cellulitis",
    "EyeWiki : Rhino-Orbital-Cerebral Mucormycosis (2026)",
    "AAO, Basic and Clinical Science Course, section 7 : Oculofacial Plastic and Orbital Surgery",
    "MSSS, formulaire AH-745 « Consultation en ophtalmologie » (accès priorisé aux services spécialisés)"
  ],
  treatment: {
    first: [
      "**Toi** : ouvrir la paupière ; acuité, pupilles, motilité, proptose. Préseptale en bon état : antibiotique oral, revoir dans 24 à 48 h.",
      "**Signe orbitaire** : urgences, antibiotiques IV, TDM des orbites et des sinus avec contraste ; ORL et ophtalmologie."
    ],
    refer: "Référer en ophtalmologie : immédiatement, avec l’ORL, devant un signe orbitaire ; dans les 24 h si une préseptale ne s’améliore pas après 24 à 48 h d’antibiotique oral.",
    pitfall: [
      "**Antibiotique oral** pour une « préseptale » avec douleur aux mouvements ou proptose : c’est une orbitaire.",
      "**Préseptale qui ne s’améliore pas en 24 à 48 h** gardée à l’oral : passer aux IV et faire la TDM."
    ],
    qc: ["Signe orbitaire : appel direct à l’ophtalmologiste de garde, pas de demande au CRDS.", "Enfant : guide de la Société canadienne de pédiatrie (2026) ; vérifier la vaccination contre Haemophilus influenzae de type b."]
  }
},
{
  id: "o-chalazion",
  module: "H",
  order: 2,
  title: "Chalazion et orgelet",
  en: "Chalazion and stye",
  tags: ["frequent", "piege"],
  oneLiner: "Nodule indolore dans la paupière = chalazion ; pustule douloureuse au bord libre = orgelet. Chaleur et massage d’abord ; biopsie si récidive au même endroit.",
  definition: "Le chalazion est un granulome indolore formé quand une glande de Meibomius bouchée laisse fuir son sébum dans le tarse. L’orgelet est une infection aiguë et douloureuse d’une glande de la paupière.",
  anatomy: {
    text: "Chaque paupière contient, dans son tarse, une rangée de glandes de Meibomius qui sécrètent la couche lipidique des larmes par des orifices situés au bord libre, en arrière des cils. Les glandes de Zeis (sébacées) et de Moll (sudoripares) s’ouvrent à la base des cils."
  },
  causal: {
    title: "De la glande bouchée au nodule",
    steps: [
      { label: "Glande de Meibomius", detail: "Elle sécrète le lipide des larmes par un orifice au bord libre, derrière les cils.", kind: "cause" },
      { label: "Orifice bouché", detail: "Blépharite, rosacée, dysfonction meibomienne : le sébum épaissi ne sort plus et s’accumule.", kind: "mecanisme" },
      { label: "Chalazion : granulome indolore", detail: "Le sébum fuit dans le tarse et provoque une réaction inflammatoire chronique, stérile : nodule ferme, peu douloureux.", kind: "lesion" },
      { label: "Orgelet : glande infectée", detail: "Infection aiguë, surtout à staphylocoque doré : glande de Zeis ou de Moll au bord libre (externe), de Meibomius (interne). Rouge, douloureux.", kind: "lesion" },
      { label: "Persistance ou récidive", detail: "Un chalazion qui dure peut déformer la cornée ; s’il récidive au même endroit chez l’adulte âgé, penser au carcinome sébacé.", kind: "complication" }
    ],
    levers: [
      { at: 1, label: "Chaleur, massage, hygiène", detail: "Compresses chaudes 10 à 15 min, 2 à 4 fois par jour, massage vers le bord libre, nettoyage des paupières : le sébum fluidifié s’écoule." },
      { at: 2, label: "Incision ou triamcinolone", detail: "Chalazion qui persiste après 4 à 6 semaines : incision et curetage par la conjonctive, ou injection de triamcinolone." },
      { at: 4, label: "Biopsie", detail: "Récidive au même endroit, cils perdus, bord libre déformé : envoyer le tissu en pathologie." }
    ]
  },
  risk: [
    "Blépharite postérieure, dysfonction meibomienne, Demodex des cils",
    "Rosacée",
    "Antécédent de chalazion ou d’orgelet",
    "Tabagisme",
    "Frottement des yeux, maquillage mal retiré, lentilles cornéennes"
  ],
  presentation: [
    "Chalazion : nodule rond, ferme, peu ou pas douloureux, à distance du bord libre, qui grossit sur des semaines",
    "Orgelet : bouton rouge et douloureux au bord libre, souvent avec un point de pus à la base d’un cil",
    "Paupière parfois gonflée autour ; vision normale",
    "Gros chalazion de la paupière supérieure : vision floue par astigmatisme"
  ],
  exam: {
    signs: [
      { sign: "Nodule ferme, indolore, dans le tarse", why: "Chalazion ; éverser la paupière montre souvent une zone rouge ou grise côté conjonctive." },
      { sign: "Pustule douloureuse au bord libre, centrée sur un cil", why: "Orgelet externe (glande de Zeis ou de Moll)." },
      { sign: "Orifices meibomiens bouchés, sécrétion épaisse à la pression", why: "Dysfonction meibomienne : le terrain des récidives." },
      { sign: "Madarose, ulcère, bord libre déformé, nodule jaune", why: "Signes de malignité : un chalazion atypique se biopsie." }
    ],
    tests: [
      { test: "Éversion de la paupière", when: "Tout nodule de la paupière supérieure", read: "Granulome visible côté conjonctive : chalazion ; voie d’abord de l’incision." },
      { test: "Pathologie du tissu curetté", when: "Récidive au même endroit, adulte âgé, aspect atypique", read: "Élimine un carcinome sébacé, qui imite le chalazion." }
    ]
  },
  ddx: [
    { dx: "Carcinome sébacé", clue: "Adulte âgé, paupière supérieure : « chalazion » qui récidive, cils perdus, bord libre épaissi, conjonctivite d’un seul œil qui ne guérit pas." },
    { dx: "Carcinome basocellulaire", clue: "Nodule perlé à télangiectasies, souvent ulcéré, paupière inférieure ; il ne fluctue pas." },
    { dx: "Cellulite préseptale", clue: "Toute la paupière rouge, chaude et gonflée ; fièvre possible." },
    { dx: "Kyste de Moll ou d’inclusion", clue: "Petite vésicule translucide ou nodule blanc lisse au bord libre." }
  ],
  redFlags: [
    "Chalazion qui récidive au même endroit chez l’adulte âgé : biopsie dans les semaines qui suivent, carcinome sébacé à éliminer",
    "Cils perdus, ulcère ou bord libre déformé : lésion d’allure maligne, biopsie (fiche Lésions malignes)",
    "Paupière entière rouge et gonflée, fièvre : cellulite, voir la fiche Cellulite"
  ],
  cat: {
    vignette: "Femme de 34 ans : bosse ferme, peu douloureuse, au milieu de la paupière supérieure depuis 3 semaines ; vision normale.",
    algo: [
      { q: "Paupière entière rouge, chaude, fièvre ?", yes: "Cellulite : voir la fiche Cellulite (préseptale ou orbitaire).", no: "", noGo: 1 },
      { q: "Récidive au même endroit ou cils perdus ?", yes: "Biopsie : ophtalmologie dans les semaines qui suivent.", no: "", noGo: 2 },
      { q: "Pustule douloureuse au bord libre ?", yes: "Orgelet : chaleur 2 à 4 fois par jour, guérison spontanée.", no: "", noGo: 3 },
      { q: "Chalazion qui persiste malgré les soins ?", yes: "Demande en ophtalmologie : incision et curetage, ou triamcinolone.", no: "Chaleur, massage, hygiène des paupières ; revoir dans 4 semaines." }
    ],
    phases: [
      { phase: "observation", items: ["Compresses chaudes 10 à 15 min, 2 à 4 fois par jour, puis massage vers le bord libre", "Hygiène quotidienne des paupières ; traiter la blépharite et la rosacée pour éviter les récidives"] },
      { phase: "medical", items: ["Antibiotiques oraux inutiles sans cellulite", "Récidives multiples avec rosacée : doxycycline orale au long cours, à faible dose, pour son effet anti-inflammatoire"] },
      { phase: "chirurgie", items: ["Chalazion qui persiste : incision et curetage par la conjonctive, ou injection de triamcinolone", "Tout tissu d’un chalazion récidivant ou atypique part en pathologie"] }
    ],
    local: "Au Québec, la demande passe par le CRDS (formulaire d’ophtalmologie) : chalazion qui persiste après 3 mois de traitement en priorité E (moins de 12 mois) ; lésion d’allure maligne en priorité D (moins de 3 mois). L’incision se fait au bureau, sous anesthésie locale ; chez l’enfant, parfois sous anesthésie générale."
  },
  treatments: [
    { name: "Compresses chaudes et massage", how: "La chaleur fluidifie le sébum ; le massage vers le bord libre l’aide à sortir par l’orifice.", why: "Premier traitement de tout chalazion et de tout orgelet.", pros: "Simple, sans risque ; beaucoup de chalazions se résorbent en quelques semaines à quelques mois.", cons: "Demande de la constance.", cx: "Brûlure si la compresse est trop chaude." },
    { name: "Incision et curetage", how: "Paupière éversée, pince à chalazion, incision verticale côté conjonctive et curetage du contenu.", why: "Chalazion qui persiste après 4 à 6 semaines ou qui gêne.", pros: "Résultat rapide ; donne du tissu pour la pathologie.", cons: "Acte au bureau ; ecchymose quelques jours.", cx: "Récidive, saignement, rarement encoche du bord libre." },
    { name: "Injection de triamcinolone", how: "Petite dose de corticostéroïde injectée dans le granulome, de préférence côté conjonctive.", why: "Chalazion qui persiste, près des voies lacrymales ou chez un patient qui refuse l’incision.", pros: "Rapide, sans incision.", cons: "Parfois une 2e injection.", cx: "Dépigmentation ou atrophie de la peau, surtout sur peau foncée." }
  ],
  pearls: [
    { q: "Quelle différence entre chalazion et orgelet ?", a: "Le chalazion est un granulome stérile, indolore, dans le tarse. L’orgelet est une infection aiguë, douloureuse, d’une glande au bord libre (Zeis, Moll) ou de Meibomius." },
    { q: "Tu prescris un antibiotique oral pour un orgelet ?", a: "Non. Chaleur et massage suffisent ; il guérit en une à deux semaines. L’antibiotique systémique sert seulement s’il y a une cellulite autour." },
    { q: "Pourquoi biopsier un chalazion qui revient au même endroit ?", a: "Le carcinome sébacé imite le chalazion, surtout à la paupière supérieure de l’adulte âgé. Retarder son diagnostic augmente le risque de métastases." }
  ],
  mnemonic: { title: "Chalazion qui revient au même endroit", text: "**Même endroit, âge avancé, paupière supérieure** : biopsie avant le 3e curetage." },
  sources: [
    "EyeWiki : Chalazion (révisé en septembre 2026) ; Hordeolum ; Sebaceous Gland Carcinoma",
    "StatPearls : Chalazion ; Hordeolum",
    "AAO, Basic and Clinical Science Course, section 7 : Oculofacial Plastic and Orbital Surgery",
    "MSSS, formulaire AH-745 « Consultation en ophtalmologie » (accès priorisé aux services spécialisés)"
  ],
  treatment: {
    first: [
      "**Toi** : compresses chaudes 10 à 15 min, 2 à 4 fois par jour, massage, hygiène des paupières. Pas d’antibiotique oral sans cellulite.",
      "**Ophtalmologiste** : incision et curetage ou triamcinolone si le chalazion persiste ; biopsie s’il récidive."
    ],
    refer: "Référer en ophtalmologie : suivi régulier, par le CRDS, pour un chalazion qui persiste malgré les soins ; dans les semaines qui suivent (biopsie) s’il récidive au même endroit, si des cils manquent ou si le bord libre est déformé.",
    pitfall: [
      "**Curetages répétés sans pathologie** d’un « chalazion » qui revient chez l’adulte âgé : carcinome sébacé manqué.",
      "**Antibiotique oral** pour un orgelet ou un chalazion sans cellulite : inutile."
    ],
    qc: ["CRDS : chalazion persistant en priorité E ; lésion d’allure maligne en priorité D.", "Enfant : anesthésie générale parfois nécessaire ; on attend si l’axe visuel est libre."]
  }
},
{
  id: "o-ptosis",
  module: "H",
  order: 3,
  title: "Ptosis",
  en: "Ptosis",
  tags: ["frequent", "highyield"],
  oneLiner: "Paupière basse : regarde la pupille. Grande = III, petite = Horner ; ptosis variable = myasthénie ; pli haut, bonne fonction = aponévrose.",
  definition: "Le ptosis est une paupière supérieure trop basse, qui couvre plus que le haut de la cornée. Souvent l’aponévrose du releveur s’est détachée avec l’âge ; parfois un nerf ou la jonction neuromusculaire lâche.",
  anatomy: {
    text: "Deux muscles lèvent la paupière : le releveur, innervé par le III, s’insère sur le tarse par son aponévrose et fait l’essentiel du travail ; le muscle de Müller, sous contrôle sympathique, ajoute 1 à 2 mm. Le bord libre couvre normalement 1 à 2 mm du haut de la cornée ; le pli palpébral est à 7 à 12 mm des cils."
  },
  causal: {
    title: "Quel moteur lâche ?",
    steps: [
      { label: "Deux moteurs", detail: "Le releveur (III) lève la paupière ; le muscle de Müller (sympathique) ajoute 1 à 2 mm.", kind: "cause" },
      { label: "Aponévrose désinsérée", detail: "Avec l’âge, les lentilles rigides ou une chirurgie de l’œil, l’aponévrose glisse du tarse : ptosis, pli haut, fonction du releveur gardée.", kind: "lesion" },
      { label: "Müller sans influx : Horner", detail: "Atteinte de la voie sympathique : ptosis de 1 à 2 mm et myosis du même côté.", kind: "signe" },
      { label: "Releveur sans influx : III", detail: "Paralysie du III : ptosis marqué, œil en bas et en dehors ; pupille dilatée si un anévrisme comprime le nerf.", kind: "signe" },
      { label: "Jonction fatigable : myasthénie", detail: "Les anticorps bloquent la jonction neuromusculaire : ptosis qui varie, pire le soir, amélioré par la glace.", kind: "mecanisme" }
    ],
    levers: [
      { at: 1, label: "Chirurgie du releveur", detail: "Avancement de l’aponévrose sur le tarse, ou résection du muscle de Müller : la paupière remonte." },
      { at: 3, label: "Imagerie immédiate", detail: "Ptosis avec pupille dilatée : angio-TDM ou angio-IRM tout de suite, à la recherche d’un anévrisme." },
      { at: 4, label: "Traitement de la myasthénie", detail: "Pyridostigmine et traitement immunitaire avec la neurologie ; urgences si la déglutition ou la respiration faiblissent." }
    ]
  },
  risk: [
    "Âge ; port prolongé de lentilles cornéennes, surtout rigides",
    "Chirurgie de l’œil (cataracte, injections), traumatisme de la paupière",
    "Myasthénie, maladies auto-immunes, thymome",
    "Diabète, hypertension : paralysie microvasculaire du III",
    "Ptosis présent à la naissance (releveur mal développé)"
  ],
  presentation: [
    "Paupière qui tombe, champ visuel du haut amputé, front plissé et menton levé pour voir",
    "Aponévrotique : installation lente, pli palpébral haut, paupière amincie au-dessus du tarse",
    "Myasthénie : ptosis qui varie dans la journée, pire le soir, diplopie par moments",
    "III ou Horner : signes pupillaires et oculomoteurs associés (module Neuro-ophtalmologie)"
  ],
  exam: {
    signs: [
      { sign: "MRD1 : du reflet cornéen au bord de la paupière", why: "Normal autour de 4 à 5 mm ; chiffre le ptosis et suit son évolution." },
      { sign: "Fonction du releveur : course de la paupière, sourcil bloqué", why: "Bonne (plus de 8 mm) dans l’aponévrotique ; faible (4 mm ou moins) dans le congénital ou le III." },
      { sign: "Pupilles et motilité", why: "Mydriase ou diplopie : III ; myosis : Horner ; motilité qui se fatigue : myasthénie." },
      { sign: "Fatigabilité, test de la glace", why: "Myasthénie : le ptosis s’aggrave au regard soutenu vers le haut et remonte après 2 min de glace." }
    ],
    tests: [
      { test: "Test de la glace", when: "Ptosis qui varie", read: "Paupière remontée d’au moins 2 mm après 2 min de glace : myasthénie probable." },
      { test: "Anticorps anti-récepteur de l’acétylcholine", when: "Myasthénie suspectée", read: "Souvent négatifs dans la forme oculaire pure : un résultat négatif ne l’écarte pas." },
      { test: "Angio-TDM ou angio-IRM cérébrale", when: "Ptosis avec pupille dilatée ou diplopie ; Horner douloureux", read: "Anévrisme, dissection carotidienne : le jour même." },
      { test: "Test à la phényléphrine (ophtalmologiste)", when: "Ptosis aponévrotique, avant de choisir la chirurgie", read: "La paupière remonte après la goutte : la résection du muscle de Müller donnera un bon résultat." },
      { test: "Champ visuel", when: "Avant une chirurgie fonctionnelle", read: "Documente l’amputation du champ supérieur." }
    ]
  },
  ddx: [
    { dx: "Dermatochalasis", clue: "Excès de peau qui pend sur les cils ; bord libre à sa place, MRD1 normal." },
    { dx: "Ptosis mécanique", clue: "Chalazion, tumeur ou paupière enflée qui alourdit le bord : palper la paupière." },
    { dx: "Rétraction de l’autre paupière (thyroïde)", clue: "La paupière « normale » est trop haute : sclère visible au-dessus du limbe." },
    { dx: "Énophtalmie ou hypotropie", clue: "Globe reculé ou plus bas : fausse impression de ptosis." },
    { dx: "Blépharospasme, hémispasme facial", clue: "Fermeture active, contractions ; le releveur n’est pas faible." }
  ],
  redFlags: [
    "Ptosis avec pupille dilatée ou diplopie : III, anévrisme possible, urgence immédiatement",
    "Ptosis léger, petite pupille, douleur au cou ou à la tête : Horner, dissection carotidienne, urgence immédiatement",
    "Ptosis variable avec difficulté à avaler, parler ou respirer : myasthénie, urgences immédiatement"
  ],
  cat: {
    vignette: "Femme de 72 ans, lentilles rigides depuis 30 ans : paupière droite basse depuis un an, pli palpébral haut, pupilles égales.",
    algo: [
      { q: "Pupille dilatée ou diplopie ?", yes: { t: "III possible : urgence immédiatement, angio-TDM ou angio-IRM.", urgent: true }, no: "", noGo: 1 },
      { q: "Petite pupille du même côté ?", yes: { t: "Horner : urgence si douleur ou début récent.", urgent: true }, no: "", noGo: 2 },
      { q: "Ptosis qui varie, pire le soir ?", yes: "Myasthénie : test de la glace, neurologie ; urgences si signes bulbaires.", no: "", noGo: 3 },
      { q: "Enfant : la paupière couvre la pupille ?", yes: "Risque d’amblyopie : ophtalmologie cette semaine.", no: "Aponévrotique probable : MRD1, releveur ; chirurgie si le champ est gêné." }
    ],
    phases: [
      { phase: "observation", items: ["Ptosis léger sans gêne : observation ; MRD1 et photos pour suivre"] },
      { phase: "medical", items: ["Myasthénie : pyridostigmine et traitement immunitaire avec la neurologie"] },
      { phase: "chirurgie", items: ["Aponévrotique : avancement de l’aponévrose du releveur, ou résection du muscle de Müller si la phényléphrine relève la paupière", "Fonction du releveur faible (congénital, III) : suspension au muscle frontal"] },
      { phase: "suivi", items: ["Enfant : réfraction et dépistage de l’amblyopie jusqu’à la chirurgie, puis après"] }
    ],
    local: "Au Québec, une diplopie avec atteinte de la pupille est une priorité A du formulaire provincial : appel direct à l’ophtalmologiste de garde ou urgence, pas de demande au CRDS. La chirurgie du ptosis se fait en oculoplastie ; un champ visuel documente la gêne fonctionnelle."
  },
  treatments: [
    { name: "Avancement de l’aponévrose du releveur", how: "Par une incision dans le pli, l’aponévrose est réinsérée et avancée sur le tarse.", why: "Ptosis aponévrotique avec une bonne fonction du releveur.", pros: "Réglage précis, pli palpébral refait.", cons: "Asymétrie possible, retouche parfois.", cx: "Sous- ou surcorrection, fermeture incomplète." },
    { name: "Résection du muscle de Müller", how: "Par la face interne de la paupière, on raccourcit le muscle de Müller et la conjonctive.", why: "Ptosis léger à modéré qui remonte au test à la phényléphrine.", pros: "Sans cicatrice sur la peau, résultat prévisible.", cons: "Réservée aux ptosis légers à modérés.", cx: "Sécheresse, sous-correction." },
    { name: "Suspension au muscle frontal", how: "Une fronde (silicone, fascia) relie la paupière au front : le sourcil lève la paupière.", why: "Fonction du releveur faible : ptosis congénital, III, myopathies.", pros: "Libère l’axe visuel de l’enfant.", cons: "La paupière descend mal au regard vers le bas.", cx: "Kératite d’exposition, extrusion de la fronde." }
  ],
  pearls: [
    { q: "Quels deux chiffres notes-tu devant un ptosis ?", a: "Le MRD1, du reflet cornéen au bord de la paupière (normal autour de 4 à 5 mm), et la fonction du releveur : course de la paupière du regard en bas au regard en haut, sourcil bloqué." },
    { q: "Ptosis et pupille dilatée du même côté : pourquoi l’urgence ?", a: "C’est un III avec atteinte de la pupille : un anévrisme de la communicante postérieure peut saigner. Angio-TDM ou angio-IRM immédiatement (module Neuro-ophtalmologie)." },
    { q: "Pourquoi un ptosis congénital qui couvre la pupille presse-t-il ?", a: "Le cerveau de l’enfant n’apprend pas à voir avec cet œil : amblyopie de privation, parfois aussi par astigmatisme. Ophtalmologie cette semaine, chirurgie rapide si l’axe visuel reste couvert." }
  ],
  compare: { title: "Normal vs ptosis aponévrotique", normal: { figure: { type: "oculo", view: "ptosis-normal" }, caption: "MRD1 de 4 à 5 mm, pli à sa place" }, patho: { figure: { type: "oculo", view: "ptosis-apo" }, caption: "Bord de paupière bas, pli haut", reveal: ["Bord libre sur le haut de la pupille : MRD1 réduit, autour de 2 mm.", "Pli palpébral plus haut : l’aponévrose a glissé.", "Pupille de taille normale : ni III ni Horner."] } },
  sources: [
    "EyeWiki : Blepharoptosis (révisé en septembre 2026) ; Aponeurotic Ptosis ; Ocular Myasthenia Gravis",
    "Morris CL, Chesnutt DA, Acquired ptosis: evaluation and management, AAO EyeNet 2005",
    "AAO, Basic and Clinical Science Course, sections 5 (neuro-ophtalmologie) et 7 (oculoplastie)"
  ],
  treatment: {
    first: [
      "**Toi** : MRD1, fonction du releveur, pupilles, motilité, fatigabilité. Ptosis avec mydriase ou Horner douloureux : urgences.",
      "**Ophtalmologiste** : chirurgie du releveur ou du Müller ; chez l’enfant, prévention de l’amblyopie."
    ],
    refer: "Référer en ophtalmologie : immédiatement (urgences) si ptosis avec pupille dilatée ou diplopie, Horner douloureux ou myasthénie avec signes bulbaires ; cette semaine si un ptosis congénital couvre la pupille ; suivi régulier pour un ptosis aponévrotique.",
    pitfall: [
      "**Ptosis « de l’âge » sans regarder les pupilles** : III compressif ou Horner manqués.",
      "**Anticorps négatifs** pris pour une myasthénie écartée : ils manquent souvent dans la forme oculaire."
    ],
    qc: ["Myasthénie : neurologie ; urgences si la déglutition ou la respiration faiblit.", "Horner et III : module Neuro-ophtalmologie."]
  }
},
{
  id: "o-orbitopathie-thyroidienne",
  module: "H",
  order: 4,
  title: "Orbitopathie thyroïdienne",
  en: "Thyroid eye disease",
  tags: ["frequent", "highyield"],
  oneLiner: "Regard fixe, yeux qui avancent, diplopie : orbitopathie de Graves. Vision ou couleurs qui baissent = nerf optique comprimé, urgence.",
  definition: "Une inflammation auto-immune de l’orbite, surtout dans la maladie de Basedow-Graves, fait gonfler la graisse et les muscles des yeux. Les paupières se rétractent, les yeux avancent et le nerf optique peut être comprimé.",
  anatomy: {
    text: "L’orbite est une boîte osseuse rigide, ouverte seulement en avant. Les muscles droits naissent à l’apex, autour du nerf optique, et s’attachent au globe par des tendons fins. Tout ce qui gonfle dans l’orbite pousse le globe en avant ou comprime le nerf à l’apex."
  },
  causal: {
    title: "De l’anticorps au nerf comprimé",
    steps: [
      { label: "Auto-immunité", detail: "Les anticorps anti-récepteur de la TSH activent les fibroblastes de l’orbite.", kind: "cause" },
      { label: "Graisse et muscles gonflent", detail: "Le contenu de l’orbite augmente dans une boîte rigide : le globe avance (exophtalmie).", kind: "mecanisme" },
      { label: "Muscles raides", detail: "Les muscles épaissis puis fibrosés ne s’étirent plus : diplopie restrictive, souvent par le droit inférieur.", kind: "lesion" },
      { label: "Cornée exposée", detail: "Paupière rétractée et globe en avant : la cornée sèche et peut s’ulcérer.", kind: "complication" },
      { label: "Neuropathie optique compressive", detail: "À l’apex, les muscles grossis écrasent le nerf : acuité et couleurs baissent, DPAR. Urgence.", kind: "complication" }
    ],
    levers: [
      { at: 0, label: "Arrêt du tabac, euthyroïdie", detail: "Le tabac aggrave et prolonge la maladie ; une thyroïde stable la calme." },
      { at: 3, label: "Lubrification, protection", detail: "Larmes le jour, gel la nuit, lunettes ; chirurgie si la cornée s’ulcère." },
      { at: 4, label: "Corticoïdes IV, décompression", detail: "Neuropathie : méthylprednisolone IV à haute dose, puis décompression orbitaire si la vision ne remonte pas en 1 à 2 semaines." }
    ]
  },
  risk: [
    "Maladie de Basedow-Graves (parfois Hashimoto ou thyroïde normale)",
    "Tabagisme : le facteur modifiable le plus fort",
    "Femme ; formes graves plus fréquentes chez l’homme âgé",
    "Iode radioactif, surtout chez le fumeur avec anticorps élevés",
    "Hypothyroïdie non corrigée après le traitement de la thyroïde"
  ],
  presentation: [
    "Regard fixe : paupière rétractée, sclère visible au-dessus du limbe",
    "Yeux qui avancent, paupières gonflées, conjonctive rouge",
    "Sable dans les yeux, larmoiement, sensibilité à la lumière",
    "Diplopie, surtout en regardant vers le haut"
  ],
  exam: {
    signs: [
      { sign: "Rétraction palpébrale, paupière en retard au regard vers le bas", why: "Signe le plus fréquent ; il oriente vers la thyroïde devant toute exophtalmie." },
      { sign: "Exophtalmie (exophtalmomètre de Hertel)", why: "Chiffre la protrusion et la suit ; souvent asymétrique." },
      { sign: "Acuité, vision des couleurs, DPAR, champ visuel", why: "Une baisse signe la neuropathie optique compressive, parfois sans grande exophtalmie : urgence." },
      { sign: "Fermeture des paupières, fluorescéine", why: "Fermeture incomplète et kératite d’exposition : la cornée est menacée." },
      { sign: "Motilité", why: "Élévation limitée (droit inférieur), abduction limitée (droit médial) : restriction." }
    ],
    tests: [
      { test: "TSH, T4 libre, T3, anticorps anti-récepteur de la TSH", when: "Toute orbitopathie suspectée", read: "Confirme la maladie de Graves ; l’orbitopathie peut précéder l’hyperthyroïdie." },
      { test: "TDM ou IRM des orbites", when: "Atteinte d’un seul côté, doute diagnostique, neuropathie suspectée, avant une chirurgie", read: "Ventre des muscles grossi, tendons épargnés ; apex encombré." },
      { test: "Score d’activité clinique (CAS) et gravité", when: "À chaque visite en ophtalmologie", read: "CAS de 3 sur 7 ou plus : maladie active, qui répond au traitement anti-inflammatoire. Gravité : légère, modérée à sévère, ou menaçant la vision." }
    ]
  },
  ddx: [
    { dx: "Cellulite orbitaire", clue: "Aiguë, fébrile, douloureuse, d’un seul côté." },
    { dx: "Inflammation orbitaire idiopathique (myosite)", clue: "Douleur brutale ; le muscle est grossi avec son tendon." },
    { dx: "Tumeur ou lymphome de l’orbite", clue: "Exophtalmie d’un seul côté, progressive, sans rétraction palpébrale." },
    { dx: "Fistule carotido-caverneuse", clue: "Vaisseaux conjonctivaux en tire-bouchon, souffle, PIO élevée." }
  ],
  redFlags: [
    "Acuité ou couleurs qui baissent, DPAR : neuropathie optique compressive, urgence immédiatement",
    "Ulcère de cornée sous des paupières qui ferment mal : exposition grave, urgence immédiatement",
    "Diplopie récente ou inflammation qui progresse : forme active, ophtalmologie cette semaine"
  ],
  cat: {
    vignette: "Femme de 45 ans, fumeuse, maladie de Graves traitée : yeux qui avancent, regard fixe, vision double en regardant en haut.",
    algo: [
      { q: "Acuité, couleurs ou DPAR anormales ?", yes: { t: "Neuropathie compressive : ophtalmologie immédiatement, corticoïdes IV.", urgent: true }, no: "", noGo: 1 },
      { q: "Paupières qui ferment mal, cornée qui colore ?", yes: "Larmes, gel la nuit ; ophtalmologie dans les 24 h.", no: "", noGo: 2 },
      { q: "Diplopie ou inflammation qui progresse ?", yes: "Forme active : ophtalmologie cette semaine, corticoïdes IV à discuter.", no: "Forme légère : tabac, euthyroïdie, larmes ; suivi régulier." }
    ],
    phases: [
      { phase: "observation", items: ["Forme légère : larmes le jour, gel la nuit, lunettes de soleil ; surveiller l’acuité, les couleurs et la motilité"] },
      { phase: "medical", items: ["Toutes les formes : arrêt du tabac, euthyroïdie stable", "Forme légère, active et récente : sélénium pendant 6 mois (EUGOGO 2021)", "Forme active modérée à sévère : méthylprednisolone IV 0,5 g par semaine pendant 6 semaines puis 0,25 g pendant 6 semaines, avec mycophénolate ; téprotumumab parmi les options de 2e ligne", "Neuropathie : méthylprednisolone IV 0,5 à 1 g par jour, 3 jours de suite"] },
      { phase: "chirurgie", items: ["Neuropathie qui ne répond pas en 1 à 2 semaines : décompression orbitaire urgente", "Maladie inactive : décompression, puis chirurgie du strabisme, puis des paupières, dans cet ordre"] },
      { phase: "suivi", items: ["Iode radioactif chez un patient à risque : prednisone orale de couverture, à diminuer sur 6 semaines à 3 mois"] }
    ],
    local: "Au Québec, l’orbitopathie se suit en ophtalmologie avec l’endocrinologie ; les formes actives modérées à sévères vont dans un centre qui a l’expérience de l’orbite. Le téprotumumab est homologué au Canada ; son remboursement public n’est pas acquis (au Québec, l’évaluation relève de l’INESSS)."
  },
  treatments: [
    { name: "Mesures de base", how: "Arrêt du tabac, euthyroïdie stable, larmes artificielles le jour et gel la nuit.", why: "Toutes les formes.", pros: "L’arrêt du tabac limite l’aggravation et améliore la réponse aux traitements.", cons: "Ne traite pas l’inflammation.", cx: "Aucune." },
    { name: "Méthylprednisolone IV", how: "Bolus hebdomadaires sur 12 semaines (forme active), ou à haute dose 3 jours de suite (neuropathie).", why: "Forme active modérée à sévère ; neuropathie compressive.", pros: "Agit vite sur l’inflammation et la compression.", cons: "Ne fait pas reculer une exophtalmie déjà fibreuse.", cx: "Atteinte du foie (surveiller les enzymes), hyperglycémie, hypertension." },
    { name: "Décompression orbitaire", how: "Une ou plusieurs parois osseuses, parfois de la graisse, sont retirées : l’orbite se décomprime.", why: "Neuropathie qui ne répond pas aux corticoïdes ; exophtalmie gênante une fois la maladie inactive.", pros: "Sauve le nerf optique ; recule le globe.", cons: "Anesthésie générale.", cx: "Diplopie nouvelle, engourdissement de la joue." },
    { name: "Téprotumumab ou sélénium", how: "Téprotumumab : anticorps anti-IGF-1R en perfusions ; sélénium : supplément pendant 6 mois.", why: "Téprotumumab : forme active modérée à sévère (2e ligne) ; sélénium : forme légère et active.", pros: "Le téprotumumab réduit l’exophtalmie et la diplopie.", cons: "Téprotumumab coûteux, remboursement à vérifier ; bénéfice du sélénium surtout en zone carencée.", cx: "Téprotumumab : atteinte de l’audition, hyperglycémie." }
  ],
  pearls: [
    { q: "Quel signe cherches-tu devant des yeux qui « fixent » ?", a: "La rétraction de la paupière supérieure : la sclère se voit au-dessus du limbe. C’est le signe le plus fréquent de l’orbitopathie thyroïdienne." },
    { q: "Pourquoi tester la vision des couleurs à chaque visite ?", a: "Elle baisse tôt dans la neuropathie optique compressive, parfois avant l’acuité, et même quand l’œil avance peu : une orbite serrée comprime davantage l’apex. Couleurs ternes ou DPAR : ophtalmologie immédiatement." },
    { q: "Que dis-tu au patient qui fume ?", a: "Le tabac aggrave l’orbitopathie, la prolonge et réduit l’effet des traitements : l’arrêt est le premier traitement." }
  ],
  compare: { title: "Normal vs rétraction palpébrale", normal: { figure: { type: "oculo", view: "ted-normal" }, caption: "La paupière couvre le haut du limbe" }, patho: { figure: { type: "oculo", view: "ted-retraction" }, caption: "Sclère visible au-dessus du limbe", reveal: ["Bande de sclère entre le limbe et la paupière : rétraction, signe le plus fréquent.", "Regard fixe : cherche aussi l’exophtalmie et une diplopie.", "Acuité et couleurs à vérifier à chaque visite."] } },
  sources: [
    "Bartalena L et al., The 2021 EUGOGO clinical practice guidelines for the medical management of Graves’ orbitopathy, Eur J Endocrinol 2021;185:G43-G67",
    "EyeWiki : Thyroid Eye Disease ; Dysthyroid Optic Neuropathy",
    "AAO, Basic and Clinical Science Course, section 7 : Oculofacial Plastic and Orbital Surgery",
    "Fondation canadienne de la thyroïde : homologation de Tepezza (téprotumumab) par Santé Canada"
  ],
  treatment: {
    first: [
      "**Toi** : acuité, couleurs, DPAR, fermeture des paupières. Arrêt du tabac, euthyroïdie, larmes le jour et gel la nuit.",
      "**Ophtalmologiste** : activité et gravité ; corticoïdes IV, décompression si le nerf est comprimé."
    ],
    refer: "Référer en ophtalmologie : immédiatement si acuité, couleurs ou DPAR anormales, ou ulcère de cornée ; dans les 24 h si la cornée se colore sous des paupières qui ferment mal ; cette semaine pour une diplopie récente ou une forme qui progresse ; suivi régulier pour une forme légère.",
    pitfall: [
      "**Iode radioactif** chez un fumeur avec orbitopathie active, sans prednisone de couverture : aggravation.",
      "**Neuropathie compressive** prise pour une « sécheresse » : acuité et couleurs non vérifiées."
    ],
    qc: ["Suivi conjoint ophtalmologie et endocrinologie.", "Programme d’arrêt tabagique : à proposer à chaque visite."]
  }
},
{
  id: "o-tumeurs-paupiere",
  module: "H",
  order: 5,
  title: "Lésions malignes des paupières",
  en: "Malignant eyelid tumours",
  tags: ["highyield", "piege"],
  oneLiner: "Cils perdus, ulcère, bord perlé ou déformé, « chalazion » qui récidive : malin jusqu’à preuve du contraire. Biopsie, puis marges contrôlées.",
  definition: "La paupière est une peau très exposée au soleil : le carcinome basocellulaire y est de loin le plus fréquent. Une lésion qui détruit le bord libre se biopsie, car l’épidermoïde, le sébacé et le mélanome peuvent métastaser.",
  anatomy: {
    text: "Le bord libre porte les cils en avant, la ligne grise au milieu et les orifices des glandes de Meibomius en arrière. Une tumeur maligne détruit cette architecture : cils perdus (madarose), orifices effacés, encoche. Au canthus interne, la tumeur peut suivre les plans profonds vers l’orbite et les voies lacrymales."
  },
  causal: {
    title: "Du soleil à la tumeur",
    steps: [
      { label: "Soleil et âge", detail: "Les UV cumulés abîment les cellules de la peau ; la paupière inférieure et le canthus interne sont les plus exposés.", kind: "cause" },
      { label: "Basocellulaire nodulaire", detail: "Environ 9 tumeurs malignes sur 10 : nodule perlé à télangiectasies, surtout paupière inférieure et canthus interne.", kind: "lesion" },
      { label: "Ulcère et madarose", detail: "Il s’ulcère au centre, ses bords roulent et il détruit les follicules : les cils tombent.", kind: "signe" },
      { label: "Carcinome sébacé", detail: "Né des glandes de Meibomius, surtout à la paupière supérieure de la personne âgée : faux chalazion qui récidive, conjonctivite d’un seul œil.", kind: "lesion" },
      { label: "Extension", detail: "Le basocellulaire envahit localement, parfois vers l’orbite ; l’épidermoïde, le sébacé et le mélanome peuvent gagner les ganglions.", kind: "complication" }
    ],
    levers: [
      { at: 0, label: "Protection solaire", detail: "Chapeau, lunettes, écran solaire ; examen de la peau à chaque visite." },
      { at: 2, label: "Biopsie", detail: "Toute lésion suspecte : biopsie avant le traitement définitif." },
      { at: 4, label: "Exérèse à marges contrôlées", detail: "Chirurgie de Mohs ou contrôle des marges pendant l’opération, puis reconstruction de la paupière." }
    ]
  },
  risk: [
    "Exposition solaire cumulée, peau claire, âge",
    "Antécédent de cancer de la peau",
    "Immunodépression, greffe d’organe : épidermoïde plus fréquent",
    "Radiothérapie antérieure de la région",
    "Syndromes héréditaires (Gorlin, Muir-Torre)"
  ],
  presentation: [
    "Nodule ou plaque de la paupière qui grossit lentement, sans douleur",
    "Croûte ou ulcère qui saigne et ne guérit pas",
    "Perte localisée de cils, bord libre encoché",
    "Paupière supérieure épaissie, conjonctivite d’un seul œil qui ne guérit pas (sébacé)"
  ],
  exam: {
    signs: [
      { sign: "Bord perlé, télangiectasies", why: "Typiques du basocellulaire nodulaire." },
      { sign: "Madarose, encoche, orifices meibomiens effacés", why: "La tumeur détruit l’architecture du bord libre : signe de malignité." },
      { sign: "Ulcère central à bords roulés, croûte qui saigne", why: "Basocellulaire ulcéré ou épidermoïde." },
      { sign: "Plaque plane, ferme, mal limitée, d’allure cicatricielle", why: "Basocellulaire sclérodermiforme : il s’étend plus loin qu’il ne paraît et récidive plus souvent." },
      { sign: "Ganglions prétragiens et sous-mandibulaires", why: "Métastase d’un épidermoïde, d’un sébacé ou d’un mélanome." },
      { sign: "Motilité, position du globe", why: "Lésion du canthus interne qui fixe l’œil : envahissement de l’orbite." }
    ],
    tests: [
      { test: "Biopsie (incisionnelle ou excisionnelle)", when: "Toute lésion suspecte", read: "Type et sous-type : guident la marge et la technique." },
      { test: "Biopsie de pleine épaisseur et biopsies de la conjonctive", when: "Carcinome sébacé suspecté", read: "Cherchent l’extension à la conjonctive, fréquente dans le sébacé." },
      { test: "TDM ou IRM de l’orbite, bilan des ganglions", when: "Canthus interne, récidive, tumeur agressive", read: "Extension à l’orbite ou à distance." }
    ]
  },
  ddx: [
    { dx: "Chalazion", clue: "Nodule ferme qui régresse avec la chaleur ; cils et bord libre intacts." },
    { dx: "Kératose séborrhéique, papillome", clue: "Lésion verruqueuse « posée » sur la peau ; bord libre intact." },
    { dx: "Kératoacanthome", clue: "Croissance rapide en quelques semaines, cratère central de kératine ; se traite comme un épidermoïde." },
    { dx: "Nævus", clue: "Pigmenté, stable, les cils le traversent ; tout changement mène à la biopsie." }
  ],
  redFlags: [
    "Cils perdus, ulcère, bord perlé ou bord libre déformé : lésion maligne probable, biopsie dans les semaines qui suivent",
    "« Chalazion » qui récidive au même endroit : carcinome sébacé à éliminer, biopsie",
    "Diplopie, œil fixé ou masse du canthus interne qui grossit : extension à l’orbite possible, ophtalmologie cette semaine"
  ],
  cat: {
    vignette: "Homme de 70 ans, agriculteur : nodule perlé de la paupière inférieure gauche depuis un an, croûte centrale, cils absents en regard.",
    algo: [
      { q: "Cils perdus, ulcère, perles, télangiectasies ou bord déformé ?", yes: "Lésion suspecte : biopsie ; demande au CRDS en priorité D.", yesGo: 2, no: "", noGo: 1 },
      { q: "« Chalazion » qui récidive au même endroit ?", yes: "Carcinome sébacé possible : biopsie, même demande.", yesGo: 2, no: "Lésion bénigne probable : photographier, revoir si elle change." },
      { q: "Diplopie, œil fixé ou canthus interne envahi ?", yes: "Extension possible : ophtalmologie cette semaine, imagerie de l’orbite.", yesGo: 3, no: "", noGo: 3 },
      { q: "Biopsie : carcinome confirmé ?", yes: "Exérèse à marges contrôlées (Mohs), puis reconstruction.", no: "Exérèse simple ou surveillance selon l’aspect." }
    ],
    phases: [
      { phase: "chirurgie", items: ["Basocellulaire et épidermoïde : exérèse à marges contrôlées (chirurgie de Mohs ou examen extemporané), puis reconstruction", "Carcinome sébacé : exérèse large, biopsies de la conjonctive, parfois ganglion sentinelle"] },
      { phase: "suivi", items: ["Examen de la peau et des paupières régulier : récidive et nouvelles lésions ; protection solaire", "Carcinome sébacé : chercher un syndrome de Muir-Torre (cancer colorectal)"] },
      { phase: "escalade", items: ["Tumeur avancée ou inopérable : radiothérapie, traitement systémique (inhibiteur de la voie Hedgehog pour un basocellulaire avancé) en oncologie"] }
    ],
    local: "Au Québec, la demande passe par le CRDS (formulaire d’ophtalmologie) : lésion d’allure maligne en priorité D (moins de 3 mois), d’allure bénigne en priorité E. La chirurgie de Mohs se fait surtout en dermatologie ; la reconstruction de la paupière revient à l’oculoplasticien."
  },
  treatments: [
    { name: "Biopsie", how: "Prélèvement d’une partie (incisionnelle) ou de toute la lésion (excisionnelle), sous anesthésie locale.", why: "Toute lésion suspecte avant le traitement définitif.", pros: "Diagnostic précis, rapide.", cons: "Une biopsie trop superficielle peut manquer un sébacé.", cx: "Saignement, cicatrice minime." },
    { name: "Chirurgie de Mohs", how: "Exérèse par couches ; chaque marge est examinée en entier au microscope pendant l’intervention.", why: "Basocellulaire et épidermoïde, surtout au canthus interne ou en récidive.", pros: "Plus faible taux de récidive, épargne le maximum de paupière.", cons: "Longue ; disponible dans certains centres.", cx: "Défaut à reconstruire, malposition de la paupière." },
    { name: "Exérèse avec contrôle extemporané et reconstruction", how: "Exérèse en pentagone ou plus large, marges vérifiées pendant l’opération, puis reconstruction de la paupière.", why: "Tumeurs du bord libre lorsque Mohs n’est pas disponible.", pros: "Un seul temps opératoire.", cons: "Contrôle des marges moins complet que Mohs.", cx: "Encoche, entropion ou ectropion, larmoiement." }
  ],
  pearls: [
    { q: "Quel est le cancer le plus fréquent des paupières, et où siège-t-il ?", a: "Le carcinome basocellulaire, environ 9 cas sur 10 : surtout la paupière inférieure, puis le canthus interne. Il métastase rarement mais détruit localement." },
    { q: "Pourquoi le canthus interne inquiète-t-il ?", a: "La tumeur y suit les plans profonds vers l’orbite et les voies lacrymales ; elle est plus difficile à enlever en entier." },
    { q: "Pourquoi la chirurgie de Mohs ?", a: "Toutes les marges sont examinées pendant l’intervention : on enlève toute la tumeur en gardant le plus de paupière possible, avec le plus faible taux de récidive." }
  ],
  mnemonic: { title: "Cinq signaux de malignité : un seul suffit", text: "**C**ils perdus, **U**lcère, **P**erles et télangiectasies, **B**ord libre déformé, **R**écidive au même endroit (« chalazion ») : biopsie." },
  compare: { title: "Bord libre normal vs basocellulaire", normal: { figure: { type: "oculo", view: "lid-normal" }, caption: "Cils alignés, orifices en rang" }, patho: { figure: { type: "oculo", view: "lid-bcc" }, caption: "Nodule perlé ulcéré, cils perdus", reveal: ["Nodule perlé à télangiectasies : basocellulaire.", "Ulcère central et cils absents : la tumeur détruit le bord libre.", "Biopsie, puis exérèse à marges contrôlées."] } },
  sources: [
    "EyeWiki : Basal Cell Carcinoma (révisé en septembre 2026) ; Squamous Cell Carcinoma of the Eyelid ; Sebaceous Gland Carcinoma",
    "Canadian Journal of Ophthalmology 2025;60(4):e589-e597 (doi 10.1016/j.jcjo.2025.01.008)",
    "StatPearls : Basal Cell Carcinoma ; Sebaceous Carcinoma",
    "AAO, Basic and Clinical Science Course, section 7 : Oculofacial Plastic and Orbital Surgery",
    "MSSS, formulaire AH-745 « Consultation en ophtalmologie » (accès priorisé aux services spécialisés)"
  ],
  treatment: {
    first: [
      "**Toi** : chercher madarose, ulcère, bord perlé, télangiectasies, bord libre déformé ; photographier, palper les ganglions.",
      "**Ophtalmologiste** : biopsie, puis exérèse à marges contrôlées (Mohs) et reconstruction."
    ],
    refer: "Référer en ophtalmologie : suivi régulier, dans les semaines qui suivent, pour toute lésion d’allure maligne (biopsie ; CRDS, priorité D) ; cette semaine si diplopie, œil fixé ou masse du canthus interne qui grossit vite.",
    pitfall: [
      "**Se fier à l’aspect** : dans une série montréalaise de 1 935 tumeurs, 2,32 % des cas avaient été pris à tort pour bénins en clinique : l’histologie était maligne.",
      "**Crème ou antibiotique** sur une « blépharite » d’un seul œil qui ne guérit pas : carcinome sébacé manqué.",
      "**Exérèse sans contrôle des marges** au canthus interne : récidive en profondeur vers l’orbite."
    ],
    qc: ["CRDS : lésion d’allure maligne en priorité D, d’allure bénigne en priorité E.", "Mohs surtout en dermatologie, reconstruction en oculoplastie ; protection solaire."]
  }
},
{
  id: "o-larmoiement",
  module: "H",
  order: 6,
  title: "Larmoiement de l’adulte et dacryocystite",
  en: "Adult tearing and dacryocystitis",
  tags: ["frequent", "piege"],
  oneLiner: "Œil qui coule : le plus souvent un œil sec qui larmoie par réflexe. D’un seul côté, penser obstruction ; sac rouge et douloureux = dacryocystite.",
  definition: "Le larmoiement vient d’un excès de larmes réflexe (œil sec, blépharite) ou d’un mauvais drainage : paupière mal placée, voies lacrymales bouchées. Quand le sac lacrymal bouché s’infecte, c’est une dacryocystite.",
  anatomy: {
    text: "Les larmes entrent par les points lacrymaux, au coin interne des paupières, puis passent par les canalicules, le sac lacrymal (sous le tendon canthal interne) et le canal lacrymonasal jusque dans le nez, sous le cornet inférieur. Le clignement fait fonctionner cette pompe."
  },
  causal: {
    title: "Trop de larmes ou pas assez de drainage",
    steps: [
      { label: "Drainage normal", detail: "Les larmes passent par les points, les canalicules, le sac puis le canal lacrymonasal vers le nez.", kind: "cause" },
      { label: "Larmoiement réflexe", detail: "Œil sec, blépharite, irritation : la glande produit trop, les voies sont libres. Cause la plus fréquente.", kind: "mecanisme" },
      { label: "Paupière mal placée", detail: "Ectropion ou paupière lâche : le point lacrymal ne trempe plus dans le lac de larmes.", kind: "lesion" },
      { label: "Canal bouché", detail: "Obstruction du canal lacrymonasal, surtout chez la femme âgée : larmes et mucus stagnent dans le sac.", kind: "lesion" },
      { label: "Dacryocystite", detail: "Le sac stagnant s’infecte : tuméfaction rouge et douloureuse sous le tendon canthal. Le sac est en avant du septum : la cellulite est d’abord préseptale.", kind: "complication" }
    ],
    levers: [
      { at: 1, label: "Traiter la surface", detail: "Larmes artificielles, hygiène des paupières : le larmoiement réflexe diminue." },
      { at: 3, label: "Dacryocystorhinostomie", detail: "Nouveau passage entre le sac et le nez : traite l’obstruction et prévient les récidives." },
      { at: 4, label: "Antibiotique", detail: "Antibiotique oral (IV si cellulite), compresses chaudes ; pas de sondage en phase aiguë." }
    ]
  },
  risk: [
    "Âge, femme (obstruction du canal lacrymonasal)",
    "Œil sec, blépharite, rosacée",
    "Paupières lâches, paralysie faciale",
    "Sinusite chronique, traumatisme ou chirurgie du nez",
    "Certains médicaments (docétaxel), radiothérapie de la région"
  ],
  presentation: [
    "Larmes qui coulent sur la joue, pires au vent et au froid",
    "Mucus au coin interne, paupières collées le matin (obstruction)",
    "Dacryocystite : tuméfaction rouge, chaude et douloureuse au coin interne, pus à la pression",
    "Vision brouillée qui s’éclaircit en clignant"
  ],
  exam: {
    signs: [
      { sign: "Position des paupières et des points lacrymaux", why: "Ectropion, point éversé ou rétréci : drainage inefficace." },
      { sign: "Film lacrymal, fluorescéine, bord des paupières", why: "Kératite ponctuée, blépharite : larmoiement réflexe." },
      { sign: "Reflux de mucus ou de pus à la pression du sac", why: "Obstruction du canal lacrymonasal ; pus = dacryocystite." },
      { sign: "Masse au-dessus du tendon canthal interne, larmes sanglantes", why: "Fait chercher une tumeur du sac : imagerie." }
    ],
    tests: [
      { test: "Test de disparition de la fluorescéine", when: "Larmoiement d’un côté", read: "Colorant encore présent après 5 min : drainage ralenti de ce côté." },
      { test: "Irrigation des voies lacrymales (ophtalmologiste)", when: "Obstruction suspectée, hors phase aiguë", read: "Reflux par l’autre point : canal bouché ; passage libre : cause fonctionnelle." },
      { test: "TDM des orbites et des sinus", when: "Dacryocystite avec signes orbitaires ; masse au-dessus du tendon", read: "Cellulite, abcès, tumeur du sac." }
    ]
  },
  ddx: [
    { dx: "Conjonctivite", clue: "Œil rouge, sécrétions, souvent des deux côtés ; drainage normal." },
    { dx: "Canaliculite", clue: "Point lacrymal rouge et saillant, concrétions jaunes à la pression (Actinomyces)." },
    { dx: "Cellulite préseptale", clue: "Toute la paupière est rouge ; la tuméfaction n’est pas centrée sur le sac." },
    { dx: "Tumeur du sac lacrymal", clue: "Masse ferme au-dessus du tendon canthal, larmes sanglantes." }
  ],
  redFlags: [
    "Dacryocystite avec proptose, douleur aux mouvements ou baisse de vision : cellulite orbitaire, urgence immédiatement",
    "Tuméfaction rouge et douloureuse du sac : dacryocystite, antibiotique et ophtalmologie dans les 24 h",
    "Masse au-dessus du tendon canthal ou larmes sanglantes : tumeur à éliminer, ophtalmologie cette semaine"
  ],
  cat: {
    vignette: "Femme de 68 ans : larmoiement gauche depuis un an, puis tuméfaction rouge et douloureuse au coin interne depuis 2 jours.",
    algo: [
      { q: "Proptose, mouvements douloureux ou vision qui baisse ?", yes: { t: "Cellulite orbitaire : urgence immédiatement, IV et TDM.", urgent: true }, no: "", noGo: 1 },
      { q: "Tuméfaction rouge et douloureuse du sac ?", yes: "Dacryocystite : antibiotique oral, ophtalmologie dans les 24 h.", no: "", noGo: 2 },
      { q: "Larmoiement d’un côté, mucus au reflux ?", yes: "Obstruction probable : ophtalmologie en suivi régulier pour irrigation.", no: "Réflexe ou paupière : larmes artificielles, hygiène des paupières." }
    ],
    phases: [
      { phase: "medical", items: ["Larmoiement réflexe : larmes artificielles, hygiène des paupières", "Dacryocystite : antibiotique oral actif sur staphylocoques et streptocoques, compresses chaudes ; IV si cellulite ; pas de sondage en phase aiguë"] },
      { phase: "chirurgie", items: ["Abcès du sac : incision et drainage", "Obstruction du canal ou dacryocystite qui récidive : dacryocystorhinostomie une fois l’infection éteinte", "Ectropion : resserrement de la paupière"] },
      { phase: "suivi", items: ["Dacryocystite traitée à l’oral : revoir dans 48 h"] }
    ],
    local: "Au Québec, le larmoiement chronique de l’adulte est une priorité E du formulaire d’ophtalmologie du CRDS (moins de 12 mois). La dacryocystorhinostomie est faite par l’oculoplasticien ou par l’ORL. L’obstruction congénitale du nourrisson est traitée dans le module Pédiatrie."
  },
  treatments: [
    { name: "Larmes artificielles et hygiène des paupières", how: "Stabilisent le film lacrymal et calment l’irritation qui déclenche le réflexe.", why: "Larmoiement réflexe sur œil sec ou blépharite.", pros: "Simple, sans risque.", cons: "Ne règle pas une obstruction.", cx: "Aucune." },
    { name: "Antibiotique (dacryocystite)", how: "Oral, actif sur staphylocoques et streptocoques (amoxicilline-clavulanate ou céphalexine chez l’adulte) ; IV si cellulite.", why: "Dacryocystite aiguë.", pros: "Guérit l’épisode aigu.", cons: "Récidive tant que le canal reste bouché.", cx: "Allergie, diarrhée." },
    { name: "Dacryocystorhinostomie", how: "Un passage est créé entre le sac et le nez, par la peau ou par le nez (endoscopie).", why: "Obstruction du canal lacrymonasal, dacryocystite qui récidive.", pros: "Succès élevé, prévient les récidives.", cons: "Chirurgie sous anesthésie.", cx: "Saignement du nez, fermeture du passage." }
  ],
  pearls: [
    { q: "Quelle est la cause la plus fréquente d’un œil qui coule chez l’adulte ?", a: "L’œil sec ou la blépharite : la surface irritée déclenche un larmoiement réflexe. Les voies lacrymales sont libres ; on traite la surface." },
    { q: "Tu sondes ou irrigues une dacryocystite aiguë ?", a: "Non. Le tissu enflammé est fragile : fausse route et diffusion de l’infection. Antibiotique d’abord ; l’irrigation et la chirurgie viennent après." },
    { q: "Pourquoi une masse au-dessus du tendon canthal inquiète-t-elle ?", a: "La dacryocystite gonfle sous le tendon. Une masse au-dessus, ou des larmes sanglantes, font chercher une tumeur du sac : imagerie et ophtalmologie." }
  ],
  compare: { title: "Drainage normal vs dacryocystite", normal: { figure: { type: "oculo", view: "lacri-normal" }, caption: "Larmes vers le nez par le sac" }, patho: { figure: { type: "oculo", view: "lacri-dacryo" }, caption: "Sac bouché, infecté, gonflé", reveal: ["Canal lacrymonasal bouché : les larmes stagnent dans le sac.", "Sac rouge et gonflé sous le tendon canthal : dacryocystite.", "Antibiotique oral, ophtalmologie dans les 24 h ; pas de sondage."] } },
  sources: [
    "EyeWiki : Dacryocystitis (2026) ; Nasolacrimal Duct Obstruction",
    "StatPearls : Dacryocystitis ; Epiphora",
    "AAO, Basic and Clinical Science Course, section 7 : Oculofacial Plastic and Orbital Surgery",
    "MSSS, formulaire AH-745 « Consultation en ophtalmologie » (accès priorisé aux services spécialisés)"
  ],
  treatment: {
    first: [
      "**Toi** : position des paupières, fluorescéine, pression sur le sac. Œil sec : larmes. Dacryocystite : antibiotique oral, compresses chaudes.",
      "**Ophtalmologiste** : irrigation, puis dacryocystorhinostomie si le canal est bouché."
    ],
    refer: "Référer en ophtalmologie : dans les 24 h pour une dacryocystite ; immédiatement si elle s’accompagne de signes orbitaires ; cette semaine pour une masse au-dessus du tendon canthal ou des larmes sanglantes ; suivi régulier (CRDS, priorité E) pour un larmoiement chronique.",
    pitfall: [
      "**Sondage ou irrigation** d’une dacryocystite aiguë : fausse route, diffusion de l’infection.",
      "**Gouttes antibiotiques seules** pour une dacryocystite : elles n’atteignent pas le sac."
    ],
    qc: ["Larmoiement chronique : CRDS, priorité E ; dacryocystorhinostomie en oculoplastie ou en ORL.", "Obstruction congénitale du nourrisson : module Pédiatrie."]
  }
},
{
  id: "o-malpositions",
  module: "H",
  order: 7,
  title: "Entropion, ectropion et trichiasis",
  en: "Entropion, ectropion and trichiasis",
  tags: ["frequent", "piege"],
  oneLiner: "Personne âgée, œil rouge qui larmoie : regarde le bord libre. Tourné vers l’œil = entropion ; éversé = ectropion ; quelques cils déviés = trichiasis.",
  definition: "Avec l’âge, la paupière inférieure se relâche : elle bascule vers l’œil (entropion) ou s’en écarte (ectropion). Dans le trichiasis, la paupière est en place mais des cils mal orientés frottent la cornée.",
  anatomy: {
    text: "La paupière a deux lamelles : en avant la peau et l’orbiculaire, en arrière le tarse et la conjonctive. Le tarse inférieur est tendu à l’horizontale par les tendons canthaux interne et externe, et tenu vers le bas par les rétracteurs. Quand ces attaches se relâchent ou qu’une lamelle se rétracte, le bord libre bascule."
  },
  causal: {
    title: "De la paupière lâche à la cornée",
    steps: [
      { label: "Bord libre en place", detail: "Tendons canthaux tendus, rétracteurs fixés au tarse : le bord touche le globe, les cils pointent en avant.", kind: "cause" },
      { label: "Laxité avec l’âge", detail: "Les tendons canthaux se distendent : au pincement, la paupière se décolle du globe et revient lentement.", kind: "mecanisme" },
      { label: "Entropion : bord vers l’œil", detail: "Rétracteurs désinsérés et orbiculaire préseptal qui chevauche le tarse : le bord bascule en dedans, les cils frottent la cornée.", kind: "lesion" },
      { label: "Ectropion : bord éversé", detail: "Paupière lâche, peau rétractée (soleil, cicatrice) ou orbiculaire paralysé (VII) : le bord s’éverse, le point lacrymal quitte les larmes.", kind: "lesion" },
      { label: "Trichiasis : cils déviés", detail: "Paupière en place, mais des cils poussent vers le globe : blépharite chronique, cicatrice, brûlure, pemphigoïde, trachome.", kind: "lesion" },
      { label: "Cornée qui souffre", detail: "Cils qui frottent ou cornée exposée : piqueté à la fluorescéine, abrasion, puis ulcère, surtout si la cornée est peu sensible.", kind: "complication" }
    ],
    levers: [
      { at: 1, label: "Resserrer la paupière", detail: "Bandelette tarsale externe : le tarse est raccourci et refixé au rebord orbitaire, la laxité disparaît." },
      { at: 2, label: "Ruban et lubrifiant", detail: "En attendant la chirurgie : ruban qui tire la peau vers la joue, larmes le jour, onguent la nuit ; sutures éversantes au cabinet." },
      { at: 4, label: "Épilation, électrolyse", detail: "Retirer les cils déviés à la pince ; détruire le follicule (électrolyse, radiofréquence) s’ils repoussent." }
    ]
  },
  risk: [
    "Âge : laxité des tendons canthaux",
    "Peau abîmée par le soleil, chirurgie ou cancer de la peau de la joue (ectropion cicatriciel)",
    "Paralysie faciale (ectropion paralytique)",
    "Blépharite chronique, brûlure, zona, pemphigoïde muqueuse, Stevens-Johnson (trichiasis, entropion cicatriciel)",
    "Gouttes pour le glaucome au long cours (cicatrice de la conjonctive)"
  ],
  presentation: [
    "Œil rouge, sensation de sable ou de corps étranger, larmoiement",
    "Entropion : cils invisibles, rentrés contre l’œil ; soulagement quand on tire la paupière vers le bas",
    "Ectropion : paupière inférieure éversée, conjonctive rouge exposée, larmes qui coulent sur la joue",
    "Trichiasis : quelques cils qui touchent la cornée ; douleur au clignement"
  ],
  exam: {
    signs: [
      { sign: "Bord libre au repos, puis après une fermeture forcée", why: "La fermeture forcée démasque un entropion intermittent." },
      { sign: "Pincement de la paupière (distraction, retour)", why: "Paupière qui se décolle nettement du globe ou revient lentement : laxité horizontale." },
      { sign: "Fluorescéine", why: "Piqueté ou abrasion là où les cils frottent ; infiltrat blanc = ulcère, urgence." },
      { sign: "Conjonctive tarsale et culs-de-sac", why: "Cicatrices, brides ou culs-de-sac raccourcis : entropion cicatriciel, maladie systémique à chercher." },
      { sign: "Masse, ulcère ou cils absents au bord libre", why: "Une tumeur peut tirer ou pousser la paupière : malposition mécanique, biopsie." }
    ],
    tests: [
      { test: "Fluorescéine sous lumière bleue", when: "Tout œil rouge avec une malposition ou des cils déviés", read: "Piqueté = frottement ou exposition ; infiltrat blanc ou ulcère : ophtalmologie immédiatement." },
      { test: "Éversion de la paupière, examen des culs-de-sac", when: "Entropion de la paupière supérieure, des deux yeux ou chez un patient jeune", read: "Cicatrices : pemphigoïde muqueuse, Stevens-Johnson, trachome, brûlure." }
    ]
  },
  ddx: [
    { dx: "Distichiasis", clue: "Rangée de cils en plus, qui sort des orifices meibomiens ; souvent congénitale." },
    { dx: "Épiblépharon de l’enfant", clue: "Repli de peau qui pousse les cils vers l’œil ; s’améliore souvent avec la croissance." },
    { dx: "Œil sec, conjonctivite", clue: "Bord libre en place, cils normaux ; le larmoiement est réflexe." },
    { dx: "Tumeur du bord libre", clue: "Masse, ulcère ou cils perdus qui déforment le bord : biopsie (fiche Lésions malignes)." },
    { dx: "Paralysie faciale", clue: "Ectropion avec fermeture incomplète et front qui ne se plisse pas : fiche Paralysie faciale." }
  ],
  redFlags: [
    "Infiltrat blanc ou ulcère de cornée sous des cils qui frottent : ophtalmologie immédiatement",
    "Cornée qui se colore en regard des cils ou d’une paupière éversée : ruban, onguent, ophtalmologie cette semaine",
    "Entropion cicatriciel, culs-de-sac raccourcis : pemphigoïde ou autre maladie systémique, ophtalmologie cette semaine"
  ],
  cat: {
    vignette: "Femme de 81 ans : œil gauche rouge, qui pique et larmoie depuis 2 mois. Les cils inférieurs ne se voient plus : ils frottent contre l’œil.",
    algo: [
      { q: "Infiltrat blanc ou ulcère à la fluorescéine ?", yes: { t: "Ulcère : ophtalmologie immédiatement.", urgent: true }, no: "", noGo: 1 },
      { q: "Bord libre tourné vers l’œil ou éversé ?", yes: "", yesGo: 2, no: "Cils déviés seuls : trichiasis, épilation ; électrolyse s’ils repoussent." },
      { q: "Cicatrices des culs-de-sac ?", yes: "Entropion cicatriciel : ophtalmologie cette semaine, cause à chercher.", no: "", noGo: 3 },
      { q: "La cornée se colore en regard ?", yes: "Ruban et onguent ; ophtalmologie cette semaine.", no: "Lubrifiant ; chirurgie de la paupière en suivi régulier." }
    ],
    phases: [
      { phase: "observation", items: ["Malposition légère sans atteinte de la cornée : lubrifiant, fluorescéine à chaque visite"] },
      { phase: "medical", items: ["Larmes le jour, onguent la nuit ; ruban adhésif qui remet le bord en place", "Trichiasis : épilation à la pince au cabinet ; les cils repoussent en quelques semaines"] },
      { phase: "chirurgie", items: ["Entropion ou ectropion par laxité : bandelette tarsale externe, avec réinsertion des rétracteurs pour l’entropion", "Sutures éversantes au cabinet chez le patient fragile : rapides, mais récidive fréquente", "Trichiasis localisé : électrolyse ou radiofréquence ; ectropion cicatriciel : greffe de peau"] },
      { phase: "suivi", items: ["Fluorescéine après la chirurgie ; récidive possible des années plus tard"] }
    ],
    local: "Au Québec, la chirurgie des malpositions se fait en oculoplastie, sous anesthésie locale. En attendant, la première ligne protège la cornée : ruban, lubrifiant, retour rapide si douleur ou baisse de vision."
  },
  treatments: [
    { name: "Lubrifiant et ruban", how: "Larmes et onguent protègent la cornée ; un ruban posé sur la peau remet le bord en place.", why: "En attendant la chirurgie ; patient qui ne peut pas être opéré.", pros: "Simple, immédiat.", cons: "Temporaire ; le ruban irrite la peau.", cx: "Abrasion si le ruban ouvre l’œil." },
    { name: "Bandelette tarsale externe", how: "Le tarse est raccourci et refixé au rebord orbitaire externe : la paupière est retendue contre le globe.", why: "Entropion et ectropion par laxité horizontale.", pros: "Corrige la cause commune ; anesthésie locale.", cons: "Ne corrige pas seule une désinsertion des rétracteurs ou une peau trop courte.", cx: "Surcorrection, angle externe arrondi, récidive." },
    { name: "Sutures éversantes", how: "Deux ou trois fils passés à travers la paupière tirent le bord vers l’extérieur.", why: "Entropion involutif chez un patient fragile ; solution rapide au cabinet.", pros: "Quelques minutes, sous anesthésie locale.", cons: "Récidive fréquente.", cx: "Surcorrection en ectropion." },
    { name: "Épilation et électrolyse", how: "Retirer les cils à la pince ; détruire le follicule par électrolyse, radiofréquence ou laser.", why: "Trichiasis de quelques cils.", pros: "Au cabinet, sans incision.", cons: "Après une épilation, les cils repoussent.", cx: "Cils qui repoussent encore plus déviés, cicatrice du bord libre." }
  ],
  pearls: [
    { q: "Personne âgée, œil rouge d’un seul côté depuis des semaines : quel geste fais-tu avant les gouttes ?", a: "Tu regardes le bord des paupières, au repos et après une fermeture forcée. Un entropion ou des cils déviés se voient à l’œil nu ; aucune goutte ne règle des cils qui frottent." },
    { q: "Pourquoi l’ectropion fait-il larmoyer ?", a: "Le point lacrymal ne trempe plus dans le lac de larmes et la pompe du clignement perd son efficacité : les larmes coulent sur la joue. La conjonctive exposée s’irrite aussi." },
    { q: "Quand un trichiasis doit-il inquiéter au-delà de l’œil ?", a: "Quand il touche les deux yeux avec des cicatrices des culs-de-sac : pemphigoïde muqueuse, Stevens-Johnson, trachome. Un trichiasis peut aussi révéler une tumeur du bord libre." }
  ],
  compare: { title: "Cornée normale vs kératite de frottement", normal: { figure: { type: "fluo", pattern: "normal" }, caption: "La cornée ne prend pas la fluorescéine" }, patho: { figure: { type: "fluo", pattern: "spk-inferior" }, caption: "Piqueté inférieur là où les cils frottent", reveal: ["Piqueté de fluorescéine dans le tiers inférieur : les cils de la paupière inférieure frottent la cornée.", "Regarde le bord libre : tourné vers l’œil (entropion) ou cils déviés (trichiasis).", "Infiltrat blanc ou ulcère : ophtalmologie immédiatement."] } },
  sources: [
    "EyeWiki : Entropion (2026) ; Ectropion ; Trichiasis (révisé en octobre 2026)",
    "AAO, Basic and Clinical Science Course, section 7 : Oculofacial Plastic and Orbital Surgery"
  ],
  treatment: {
    first: [
      "**Toi** : bord libre, cils, fluorescéine. Larmes le jour, onguent la nuit, ruban qui remet la paupière en place.",
      "**Ophtalmologiste** : bandelette tarsale ou sutures éversantes ; électrolyse d’un trichiasis qui récidive."
    ],
    refer: "Référer en ophtalmologie : suivi régulier pour une malposition sans atteinte de la cornée (chirurgie de la paupière) ; cette semaine si la cornée se colore ou si les culs-de-sac sont cicatriciels ; immédiatement devant un infiltrat ou un ulcère.",
    pitfall: [
      "**Gouttes antibiotiques en série** pour un œil rouge que des cils frottent : la cause reste.",
      "**Épilations répétées** sans chercher pourquoi les cils dévient : entropion, cicatrice ou tumeur du bord libre manqués."
    ],
    qc: ["Chirurgie des malpositions en oculoplastie, sous anesthésie locale.", "Entropion ou trichiasis des deux yeux avec cicatrices : penser à une pemphigoïde."]
  }
},
{
  id: "o-paralysie-faciale",
  module: "H",
  order: 8,
  title: "Paralysie faciale : protéger l’œil",
  en: "Facial palsy: protecting the eye",
  tags: ["frequent", "highyield"],
  oneLiner: "Paralysie faciale : l’œil ne ferme plus. Larmes le jour, onguent et fermeture la nuit ; cornée qui se colore, insensible ou ulcérée = ophtalmologie.",
  definition: "Quand le nerf facial (VII) est paralysé, l’orbiculaire ne ferme plus la paupière : c’est la lagophtalmie. La cornée exposée sèche, surtout la nuit, et peut s’ulcérer.",
  anatomy: {
    text: "L’orbiculaire, innervé par le VII, ferme la paupière et pompe les larmes vers le sac lacrymal ; le releveur (III) l’ouvre. À la fermeture, l’œil roule vers le haut (signe de Bell) et cache la cornée sous la paupière supérieure. La sensibilité de la cornée (V1) déclenche le clignement."
  },
  causal: {
    title: "De la paupière qui ne ferme plus à l’ulcère",
    steps: [
      { label: "Nerf facial paralysé", detail: "Paralysie de Bell le plus souvent ; aussi zona (Ramsay Hunt), Lyme, tumeur de la parotide ou de l’angle, traumatisme, chirurgie.", kind: "cause" },
      { label: "Orbiculaire inerte", detail: "La paupière ne ferme plus et le clignement est faible : les larmes s’étalent mal et s’évaporent.", kind: "mecanisme" },
      { label: "Cornée exposée la nuit", detail: "Le tiers inférieur de la cornée sèche en premier : piqueté à la fluorescéine, sable, larmoiement réflexe.", kind: "lesion" },
      { label: "Ectropion paralytique", detail: "La paupière inférieure tombe et s’éverse : le point lacrymal quitte les larmes, l’œil coule et s’expose encore plus.", kind: "lesion" },
      { label: "Ulcère, perforation", detail: "Risque majeur si le signe de Bell est faible ou si la cornée est insensible (V et VII atteints) : ulcère, infection, perforation.", kind: "complication" }
    ],
    levers: [
      { at: 0, label: "Prednisone dans les 72 h", detail: "Paralysie de Bell de l’adulte : corticostéroïde oral dans les 72 h ; antiviral ajouté seulement si la paralysie est sévère ou complète." },
      { at: 2, label: "Larmes, onguent, fermeture", detail: "Larmes sans agent de conservation le jour ; onguent et paupière fermée la nuit (ruban, chambre humide)." },
      { at: 4, label: "Couvrir la cornée", detail: "Ptosis protecteur par toxine botulique, tarsorraphie ou poids d’or dans la paupière supérieure." }
    ]
  },
  risk: [
    "Paralysie de Bell, la cause la plus fréquente",
    "Zona du ganglion géniculé (Ramsay Hunt), maladie de Lyme",
    "Chirurgie de la parotide ou d’un neurinome de l’acoustique, traumatisme du rocher",
    "Signe de Bell faible, cornée peu sensible, œil sec préexistant",
    "Patient sédaté aux soins intensifs : fermeture incomplète"
  ],
  presentation: [
    "Visage asymétrique : front qui ne se plisse pas, bouche qui tombe, œil qui ne ferme pas",
    "Œil qui pique, larmoie et rougit, pire le matin",
    "Vision floue qui s’éclaircit en clignant",
    "Paupière inférieure basse, larmes sur la joue"
  ],
  exam: {
    signs: [
      { sign: "Fermeture douce puis forcée (écart en mm)", why: "Mesure la lagophtalmie ; on la suit à chaque visite." },
      { sign: "Signe de Bell", why: "Faible ou absent : la cornée reste découverte à la fermeture, le risque d’ulcère est élevé." },
      { sign: "Sensibilité de la cornée (coton effilé)", why: "Cornée insensible et œil qui ne ferme pas : l’association la plus dangereuse." },
      { sign: "Fluorescéine", why: "Piqueté du tiers inférieur = exposition ; infiltrat ou ulcère = urgence." },
      { sign: "Front, autres nerfs crâniens, oreille", why: "Front épargné = atteinte centrale ; vésicules dans l’oreille = Ramsay Hunt ; autres nerfs touchés : pas une paralysie de Bell." }
    ],
    tests: [
      { test: "Fluorescéine sous lumière bleue", when: "Toute paralysie faciale, à chaque visite", read: "Piqueté inférieur : plus de lubrification, fermeture la nuit ; ulcère : ophtalmologie immédiatement." },
      { test: "IRM (ou TDM) du trajet du nerf facial", when: "Paralysie qui progresse, qui ne récupère pas, qui récidive ou qui s’accompagne d’autres déficits", read: "Cherche une tumeur (parotide, angle ponto-cérébelleux). Pas d’imagerie ni de bilan sanguin systématiques dans la paralysie de Bell typique." }
    ]
  },
  ddx: [
    { dx: "AVC (paralysie faciale centrale)", clue: "Front épargné, autres déficits neurologiques : urgences immédiatement." },
    { dx: "Syndrome de Ramsay Hunt", clue: "Douleur d’oreille, vésicules dans le conduit, parfois surdité ou vertige : antiviral et corticostéroïde." },
    { dx: "Tumeur de la parotide ou de l’angle", clue: "Installation lente, sur des semaines, récidive du même côté ou spasmes : imagerie." },
    { dx: "Maladie de Lyme", clue: "Piqûre de tique, érythème migrant, paralysie parfois des deux côtés : sérologie." },
    { dx: "Orbitopathie thyroïdienne", clue: "Fermeture incomplète par exophtalmie et rétraction, sans paralysie du visage." }
  ],
  redFlags: [
    "Infiltrat blanc ou ulcère de cornée, baisse de vision : ophtalmologie immédiatement",
    "Front épargné ou autres déficits neurologiques : AVC possible, urgences immédiatement",
    "Cornée qui se colore malgré les soins, insensible, ou signe de Bell absent : ophtalmologie dans les 24 h"
  ],
  cat: {
    vignette: "Homme de 52 ans : visage droit paralysé depuis hier, front compris. L’œil droit ne ferme pas, il pique et larmoie.",
    algo: [
      { q: "Front épargné ou autres déficits neurologiques ?", yes: { t: "AVC possible : urgences immédiatement.", urgent: true }, no: "", noGo: 1 },
      { q: "Infiltrat, ulcère ou baisse de vision ?", yes: { t: "Ophtalmologie immédiatement.", urgent: true }, no: "", noGo: 2 },
      { q: "Cornée qui se colore, insensible ou Bell absent ?", yes: "Onguent fréquent, fermeture la nuit ; ophtalmologie dans les 24 h.", yesGo: 3, no: "Larmes le jour, onguent et ruban la nuit.", noGo: 3 },
      { q: "Paralysie de Bell vue dans les 72 h ?", yes: "Prednisone orale ; antiviral en plus si paralysie complète.", no: "Protection de l’œil ; spécialiste si pas de récupération à 3 mois." }
    ],
    phases: [
      { phase: "medical", items: ["Paralysie de Bell vue dans les 72 h : prednisone orale, par exemple 50 mg par jour pendant 10 jours ; valacyclovir 1 g 3 fois par jour en plus si la paralysie est sévère ou complète", "Œil : larmes sans agent de conservation le jour, onguent la nuit ; fermeture par ruban ou chambre humide"] },
      { phase: "chirurgie", items: ["Ptosis protecteur par toxine botulique (environ 3 mois), tarsorraphie temporaire ou définitive", "Paralysie qui dure : poids d’or dans la paupière supérieure, resserrement de la paupière inférieure"] },
      { phase: "suivi", items: ["Fluorescéine à chaque visite tant que l’œil ne ferme pas", "Pas de récupération à 3 mois, aggravation ou récidive : imagerie et spécialiste du nerf facial"] }
    ],
    local: "Au Québec, la paralysie de Bell est surtout vue en première ligne et à l’urgence ; l’ophtalmologie intervient pour l’œil à risque. Après une piqûre de tique dans une région à risque, penser à la maladie de Lyme."
  },
  treatments: [
    { name: "Lubrification et fermeture nocturne", how: "Larmes sans agent de conservation jusqu’à toutes les heures, onguent la nuit, paupière fermée par ruban ou chambre humide.", why: "Toute fermeture incomplète.", pros: "Simple, efficace si bien fait.", cons: "Vision floue avec l’onguent.", cx: "Abrasion si le ruban laisse l’œil entrouvert." },
    { name: "Prednisone orale (± valacyclovir)", how: "Corticostéroïde dans les 72 h ; antiviral ajouté seulement si la paralysie est sévère ou complète.", why: "Paralysie de Bell de l’adulte.", pros: "Augmente la récupération complète.", cons: "Jamais d’antiviral seul.", cx: "Hyperglycémie, insomnie, troubles de l’humeur." },
    { name: "Ptosis protecteur ou tarsorraphie", how: "Toxine botulique dans le releveur (ptosis d’environ 3 mois), ou paupières suturées en partie l’une à l’autre.", why: "Kératite qui persiste malgré la lubrification ; cornée insensible.", pros: "Couvre la cornée rapidement.", cons: "Champ visuel réduit, aspect.", cx: "Diplopie transitoire après la toxine." },
    { name: "Poids d’or", how: "Petit poids placé dans la paupière supérieure : la gravité aide la fermeture.", why: "Paralysie durable avec lagophtalmie.", pros: "Réversible, discret.", cons: "Chirurgie.", cx: "Extrusion, ptosis." }
  ],
  pearls: [
    { q: "Paralysie de Bell : qu’est-ce qui menace vraiment la vision ?", a: "La cornée qui sèche parce que l’œil ne ferme pas, surtout la nuit. On protège l’œil dès le premier jour : larmes, onguent, fermeture." },
    { q: "Pourquoi tester le signe de Bell et la sensibilité de la cornée ?", a: "Si l’œil ne remonte pas à la fermeture ou si la cornée est insensible, rien ne la protège : l’ulcère vient vite. Ce patient va en ophtalmologie dans les 24 h." },
    { q: "Le front bouge du côté paralysé : qu’en conclus-tu ?", a: "Le front reçoit une commande des deux hémisphères : épargné, il oriente vers une atteinte centrale (AVC), pas vers une paralysie de Bell. Urgences immédiatement." }
  ],
  compare: { title: "Cornée normale vs kératite d’exposition", normal: { figure: { type: "fluo", pattern: "normal" }, caption: "La cornée ne prend pas la fluorescéine" }, patho: { figure: { type: "fluo", pattern: "spk-inferior" }, caption: "Piqueté du tiers inférieur : exposition", reveal: ["Piqueté de fluorescéine dans le tiers inférieur : la zone qui reste découverte la nuit.", "Mesure la fermeture, cherche le signe de Bell et teste la sensibilité de la cornée.", "Onguent et fermeture la nuit ; ulcère : ophtalmologie immédiatement."] } },
  sources: [
    "de Almeida JR et al., Management of Bell palsy: clinical practice guideline, CMAJ 2014;186(12):917-22",
    "Baugh RF et al., Clinical practice guideline: Bell’s palsy, Otolaryngol Head Neck Surg 2013;149(3 Suppl):S1-27",
    "EyeWiki : Exposure Keratopathy (2026)",
    "AAO, Basic and Clinical Science Course, section 7 : Oculofacial Plastic and Orbital Surgery"
  ],
  treatment: {
    first: [
      "**Toi** : fermeture, signe de Bell, fluorescéine, front et autres nerfs. Bell vu dans les 72 h : prednisone. Œil : larmes le jour, onguent et ruban la nuit.",
      "**Ophtalmologiste** : kératite qui persiste, cornée insensible : toxine botulique, tarsorraphie, poids d’or."
    ],
    refer: "Référer en ophtalmologie : dans les 24 h si la cornée se colore malgré les soins, si elle est insensible ou si le signe de Bell est absent ; immédiatement si ulcère ou baisse de vision ; suivi régulier tant que l’œil ne ferme pas.",
    pitfall: [
      "**Œil laissé ouvert la nuit** sans onguent ni fermeture : ulcère d’exposition en quelques jours.",
      "**Antiviral seul** dans une paralysie de Bell : inefficace ; le corticostéroïde est le traitement."
    ],
    qc: ["Prednisone dès la première ligne, dans les 72 h.", "Piqûre de tique dans une région à risque : sérologie de Lyme."]
  }
}
]);

G.OPH.bonus = G.OPH.bonus || {};
G.OPH.bonus.H = [
  { title: "Xanthélasma", en: "Xanthelasma", clue: "Plaques jaunes, molles et planes au coin interne des paupières, des deux côtés.", action: "Doser les lipides ; exérèse ou laser seulement pour l’esthétique." },
  { title: "Dermatochalasis", en: "Dermatochalasis", clue: "Peau de la paupière supérieure en excès qui pend sur les cils ; bord libre à sa place, MRD1 normal.", action: "Blépharoplastie si la peau ampute le champ supérieur ; sinon, chirurgie esthétique." },
  { title: "Syndrome de la paupière flasque", en: "Floppy eyelid syndrome", clue: "Homme obèse, paupières supérieures qui s’éversent toutes seules, conjonctivite papillaire chronique, pire du côté où il dort.", action: "Chercher une apnée du sommeil (étude du sommeil) ; écran protecteur la nuit, lubrifiant, resserrement si échec." },
  { title: "Mucormycose rhino-orbitaire", en: "Rhino-orbital mucormycosis", clue: "Diabétique en acidocétose ou immunodéprimé : escarre noire du nez ou du palais, ophtalmoplégie, baisse de vision.", action: "Urgences immédiatement : amphotéricine B liposomale, débridement chirurgical, biopsie." },
  { title: "Blépharospasme essentiel", en: "Benign essential blepharospasm", clue: "Fermeture involontaire et forcée des deux paupières, aggravée par la lumière et le stress, après 50 ans.", action: "Injections de toxine botulique tous les 3 à 4 mois ; éliminer une sécheresse ou une irritation qui l’entretient." }
];
