var G = (typeof window !== 'undefined') ? window : globalThis;
G.OPH = G.OPH || {};

// Module G · Pédiatrie et strabisme. Mêmes champs que les fiches du module D (docs/SCHEMA.md, STYLE-PEDAGO §8–9).
// Sources et doutes : docs/FACTS.md, section K. Mécanismes et schémas : src/figures-pedia.js (OPH.mech, figure « pedia »).
// Aucune photo d'enfant : « Voir » = schéma comparé (compare) ou simulateur du Labo (voir.sim), photos de fond d'œil seulement.
G.OPH.fiches = (G.OPH.fiches || []).concat([
{
  id: "p-leucocorie",
  module: "G",
  order: 1,
  title: "Leucocorie et rétinoblastome",
  en: "Leukocoria and retinoblastoma",
  tags: ["urgent", "highyield", "piege"],
  oneLiner: "Reflet pupillaire blanc chez un enfant : rétinoblastome jusqu’à preuve du contraire ; ophtalmologiste dans les 72 h, même si l’enfant semble bien voir.",
  definition: "La leucocorie est un reflet blanc dans la pupille, à la place du reflet rouge. Chez l’enfant, c’est un rétinoblastome jusqu’à preuve du contraire : ophtalmologiste dans les 72 h.",
  voir: { sim: "reflet", cas: "leucocorie-od" },
  compare: {
    title: "Le reflet rouge, à 1 m dans la pénombre",
    normal: { figure: { type: "pedia", view: "reflet-normal" }, caption: "Deux reflets rouges égaux" },
    patho: { figure: { type: "pedia", view: "leucocorie" }, caption: "Reflet blanc à droite",
      reveal: [
        "Pupille droite blanche : la lumière revient d’une masse blanche, pas du fond d’œil rouge.",
        "Leucocorie : rétinoblastome jusqu’à preuve du contraire, ophtalmologiste dans les 72 h.",
        "Un reflet absent ou taché (cataracte) se réfère aussi vite."
      ] }
  },
  anatomy: {
    text: "Le reflet rouge est la lumière renvoyée par la rétine et la choroïde à travers une cornée, un cristallin et un vitré transparents. Toute opacité sur ce trajet (cataracte, vitré trouble, tumeur ou rétine décollée) l’éteint, le tache ou le blanchit. Le rétinoblastome naît de la rétine immature, presque toujours avant 5 ans, quand une cellule perd les deux copies du gène RB1."
  },
  causal: {
    title: "Du reflet rouge au reflet blanc",
    steps: [
      { label: "Deux copies de RB1 perdues", detail: "Une cellule de la rétine immature perd les deux copies du gène RB1 ; chez près de la moitié des enfants, la première perte touche tout le corps : forme héréditaire, souvent une mutation nouvelle.", kind: "cause" },
      { label: "Tumeur blanche dans la rétine", detail: "Elle grossit vers le vitré ou sous la rétine, souvent avec des calcifications.", kind: "lesion" },
      { label: "Reflet blanc : leucocorie", detail: "La tumeur renvoie une lumière blanche ; souvent vue d’abord par les parents sur une photo au flash.", kind: "signe" },
      { label: "Strabisme", detail: "Une tumeur de la macula empêche de fixer : l’œil dévie. C’est le deuxième mode de découverte.", kind: "signe" },
      { label: "Sortie de l’œil", detail: "Sans traitement : nerf optique, orbite, cerveau. Pris tôt, le rétinoblastome guérit dans 98 % des cas au Canada.", kind: "complication" }
    ],
    levers: [
      { at: 2, label: "Reflet rouge à chaque visite", detail: "Dès la naissance et à chaque visite de suivi : un reflet blanc, absent ou asymétrique se réfère." },
      { at: 3, label: "Ophtalmologiste dans les 72 h", detail: "Examen dilaté complet, souvent sous anesthésie : confirme la tumeur, son étendue et l’état de l’autre œil." },
      { at: 4, label: "Centre spécialisé", detail: "Chimiothérapie (intra-artérielle, intraveineuse ou intravitréenne), laser, cryothérapie, curiethérapie ou énucléation ; conseil génétique." }
    ]
  },
  risk: [
    "Moins de 5 ans, surtout avant 2 ans",
    "Parent, frère ou sœur atteint de rétinoblastome",
    "Rétinoblastome d’un œil : l’autre œil est à risque si la forme est héréditaire",
    "Délétion 13q (retard de développement, traits dysmorphiques)"
  ],
  presentation: [
    "Pupille blanche remarquée par les parents, souvent sur une photo au flash",
    "Strabisme nouveau",
    "Reflet rouge absent ou asymétrique au dépistage",
    "Forme avancée : œil rouge, douloureux ou gros, hétérochromie",
    "L’enfant joue normalement : l’autre œil masque la perte de vision"
  ],
  exam: {
    signs: [
      { sign: "Reflet blanc, absent ou asymétrique (Bruckner)", why: "Le signe d’appel : il se réfère sans attendre qu’un second examen le confirme." },
      { sign: "Strabisme", why: "Une tumeur maculaire empêche la fixation ; tout strabisme exige un reflet rouge." },
      { sign: "Masse blanche vascularisée, calcifications, essaimage dans le vitré", why: "Vue au fond d’œil dilaté par l’ophtalmologiste, souvent sous anesthésie." },
      { sign: "Hétérochromie, hyphéma, pseudo-hypopion", why: "Formes avancées : un œil rouge d’enfant avec reflet anormal se voit le jour même." }
    ],
    tests: [
      { test: "Reflet rouge (test de Bruckner)", when: "À chaque visite de suivi dès la naissance, et devant tout strabisme", read: "Ophtalmoscope direct à environ 1 m, pièce sombre, les deux pupilles dans le faisceau : deux reflets rouges égaux = normal." },
      { test: "Fond d’œil dilaté par l’ophtalmologiste", when: "Dans les 72 h devant une leucocorie", read: "Confirme la tumeur, son étendue et l’état de l’autre œil." },
      { test: "Échographie B, IRM des orbites et du cerveau", when: "Par l’équipe spécialisée", read: "Calcifications à l’échographie ; IRM pour le nerf optique et le cerveau. On évite la TDM : rayons X chez un porteur possible de RB1." },
      { test: "Recherche d’une mutation de RB1 dans le sang", when: "Tout enfant atteint, puis sa famille", read: "Atteinte des deux yeux = porteur presque certain ; guide le dépistage de la fratrie." }
    ]
  },
  ddx: [
    { dx: "Cataracte congénitale", clue: "Cristallin opaque, reflet absent ou taché ; une cataracte dense s’opère vers 4 à 8 semaines (fiche Cataracte congénitale)." },
    { dx: "Maladie de Coats", clue: "Garçon, un œil : vaisseaux rétiniens dilatés et exsudats jaunes, sans calcification." },
    { dx: "Rétinopathie du prématuré avancée", clue: "Ancien grand prématuré : rétine tirée ou décollée derrière le cristallin." },
    { dx: "Toxocarose oculaire", clue: "Enfant plus âgé, contact avec des chiots : granulome blanc, tractions, inflammation." },
    { dx: "Persistance du vitré primitif", clue: "Dès la naissance : œil plus petit, membrane blanche derrière le cristallin." }
  ],
  redFlags: [
    "Reflet blanc, sur une photo ou à l’examen : ophtalmologiste dans les 72 h",
    "Reflet absent ou asymétrique, ou strabisme avec reflet anormal : même délai",
    "Parent ou fratrie atteints de rétinoblastome : dépistage spécialisé dès la naissance"
  ],
  cat: {
    vignette: "Bébé de 14 mois : sur des photos au flash, la pupille gauche est blanche. Il joue normalement.",
    algo: [
      { q: "Reflet blanc, sur une photo ou à l’examen ?", yes: { t: "Rétinoblastome à éliminer : ophtalmologiste dans les 72 h.", urgent: true }, no: "", noGo: 1 },
      { q: "Reflet absent, terne ou asymétrique ?", yes: { t: "Cataracte ou tumeur possible : ophtalmologiste dans les 72 h.", urgent: true }, no: "", noGo: 2 },
      { q: "Strabisme ou nystagmus ?", yes: "Référer en ophtalmologie cette semaine : cause organique à éliminer.", no: "", noGo: 3 },
      { q: "Parent ou fratrie avec rétinoblastome ?", yes: "Référer cette semaine : dépistage spécialisé dès la naissance.", no: "Normal : suivi régulier, reflet rouge à chaque visite." }
    ],
    phases: [
      { phase: "medical", items: ["Chimiothérapie intra-artérielle, intraveineuse ou intravitréenne selon le stade, en centre spécialisé"] },
      { phase: "laser", items: ["Laser ou cryothérapie des petites tumeurs, souvent après la chimiothérapie"] },
      { phase: "chirurgie", items: ["Énucléation d’un œil sans espoir visuel, pour sauver la vie ; curiethérapie par plaque pour une tumeur moyenne"] },
      { phase: "suivi", items: ["Examens rapprochés sous anesthésie ; dépistage de la fratrie selon RB1", "Porteur de RB1 : risque de second cancer (sarcomes) ; éviter les rayons X inutiles"] }
    ],
    local: "Au Québec, l’examen de la vue chez l’optométriste est couvert par la RAMQ avant 18 ans : il peut faire l’examen dilaté initial et diriger d’urgence. Le rétinoblastome se traite dans un centre pédiatrique tertiaire doté d’une équipe d’oncologie oculaire."
  },
  treatments: [
    { name: "Chimiothérapie intra-artérielle", how: "Un cathéter monté jusqu’à l’artère ophtalmique livre la chimiothérapie directement à l’œil.", why: "Tumeur d’un seul œil, avancée mais encore conservable.", pros: "Fortes doses dans l’œil, peu de toxicité générale.", cons: "Radiologie interventionnelle, centres experts seulement.", cx: "Occlusion vasculaire de l’œil, atteinte cutanée du front." },
    { name: "Chimiothérapie intraveineuse", how: "Plusieurs cycles par voie veineuse, puis traitement local des tumeurs réduites.", why: "Atteinte des deux yeux, ou risque d’extension hors de l’œil.", pros: "Traite les deux yeux et le risque d’extension.", cons: "Toxicité générale.", cx: "Neutropénie, infections, perte auditive." },
    { name: "Traitements locaux", how: "Laser ou cryothérapie des petites tumeurs ; plaque radioactive suturée sur la sclère (curiethérapie) pour une tumeur moyenne.", why: "Petites tumeurs, ou consolidation après la chimiothérapie.", pros: "Gardent l’œil et souvent la vision.", cons: "Plusieurs séances sous anesthésie.", cx: "Cicatrices rétiniennes, cataracte." },
    { name: "Énucléation", how: "Ablation de l’œil avec un implant orbitaire, puis une prothèse.", why: "Œil sans espoir visuel, ou signes de risque d’extension.", pros: "Guérit la plupart des tumeurs limitées à l’œil ; analyse du nerf optique.", cons: "Perte de l’œil.", cx: "Exposition ou migration de l’implant." }
  ],
  pearls: [
    { q: "Une mère montre une photo au flash où la pupille de son enfant est blanche. Ton examen est normal. Tu rassures ?", a: "Non. Un reflet blanc sur une photo se prend au sérieux : la tumeur ne blanchit la pupille que sous certains angles. Référer pour un examen dilaté dans les 72 h." },
    { q: "Pourquoi un enfant atteint de rétinoblastome peut-il sembler bien voir ?", a: "L’autre œil voit normalement, et un tout-petit ne se plaint pas d’un œil qui baisse. Ce sont la leucocorie et le strabisme qui alertent, pas la vision." },
    { q: "Rétinoblastome des deux yeux : qu’est-ce que cela implique pour la famille ?", a: "L’enfant est presque toujours porteur d’une mutation de RB1 : chacun de ses futurs enfants a 50 % de risque de l’hériter. Test génétique, puis dépistage de la fratrie dès la naissance." }
  ],
  mnemonic: { title: "« Rouge, ça va ; blanc, on court »", text: "**Rouge** et égal : normal. **Blanc**, absent ou asymétrique : ophtalmologiste dans les **72 h**." },
  sources: [
    "Gallie BL et al., National Retinoblastoma Strategy : Canadian Guidelines for Care, Can J Ophthalmol 2009;44(Suppl 2)",
    "Société canadienne de pédiatrie, Vision screening in infants, children and youth (Amit M), Paediatr Child Health 2009;14:246-8",
    "AAP, Red reflex examination in neonates, infants, and children, Pediatrics 2008;122:1401-4",
    "EyeWiki : Retinoblastoma ; Leukocoria"
  ],
  treatment: {
    first: [
      "**Toi** : reflet rouge des deux yeux à 1 m, dans la pénombre ; demande à voir la photo. Reflet blanc, absent ou asymétrique : appelle l’ophtalmologie, pas une simple lettre.",
      "**Ophtalmologiste** : fond d’œil dilaté, souvent sous anesthésie ; imagerie et traitement en centre spécialisé."
    ],
    delai: "24h",
    refer: "Référer en ophtalmologie : dans les 24 h, par appel direct, pour un examen au plus tard dans les 72 h ; cette semaine si strabisme, nystagmus ou antécédent familial ; pris tôt, le rétinoblastome guérit dans 98 % des cas.",
    pitfall: [
      "**Photo au flash** jugée banale parce que ton examen est normal : la tumeur ne blanchit la pupille que sous certains angles.",
      "**Strabisme** référé sans regarder le reflet rouge : c’est le deuxième mode de découverte du rétinoblastome."
    ],
    qc: ["Leucocorie : appel direct à l’ophtalmologie, sans détour par une lettre ou un autre rendez-vous.", "Traitement dans un centre pédiatrique tertiaire avec oncologie oculaire."]
  }
},
{
  id: "p-strabisme",
  module: "G",
  order: 2,
  title: "Strabisme de l’enfant",
  en: "Childhood strabismus",
  tags: ["frequent", "highyield", "piege"],
  oneLiner: "Un œil qui dévie : Hirschberg et test de l’écran le confirment ; tout strabisme constant se réfère, un strabisme aigu est une urgence.",
  definition: "Le strabisme est un défaut d’alignement : un œil fixe, l’autre dévie en dedans (ésotropie), en dehors (exotropie) ou en hauteur. Il menace la vision de l’œil dévié et peut révéler une maladie grave.",
  voir: { sim: "cover", cas: "esotropie-od" },
  compare: {
    title: "Hirschberg : où tombe le reflet de la lumière ?",
    normal: { figure: { type: "pedia", view: "hirsch-ortho" }, caption: "Reflets centrés" },
    patho: { figure: { type: "pedia", view: "hirsch-et" }, caption: "Reflet décalé à droite",
      reveal: [
        "Œil droit tourné en dedans : le reflet tombe en dehors du centre de la pupille.",
        "Ésotropie droite : au test de l’écran, cet œil bougerait vers l’extérieur pour fixer.",
        "Pseudo-strabisme : malgré l’aspect, les reflets restent centrés et symétriques."
      ] }
  },
  anatomy: {
    text: "Six muscles par œil, commandés par les nerfs III, IV et VI, alignent les deux axes visuels sur la même cible ; le cerveau fusionne alors les deux images, ce qui donne la vision binoculaire et le relief. Ce réglage se construit dans les premiers mois : des déviations brèves et variables sont fréquentes jusqu’à 3 ou 4 mois, puis les yeux restent alignés."
  },
  causal: {
    title: "De la déviation à l’amblyopie",
    steps: [
      { label: "Réfraction, fusion ou lésion", detail: "Hypermétropie forte (l’effort d’accommodation fait converger), fusion immature du nourrisson, œil qui voit mal (cataracte, tumeur) ou paralysie d’un nerf.", kind: "cause" },
      { label: "Un œil dévie", detail: "En dedans (ésotropie), en dehors (exotropie) ou en hauteur ; de façon constante ou intermittente.", kind: "mecanisme" },
      { label: "Reflet cornéen décalé", detail: "Décalé en dehors si l’œil tourne en dedans ; au test de l’écran, l’œil dévié bouge pour fixer.", kind: "signe" },
      { label: "Image de l’œil dévié supprimée", detail: "Pour éviter de voir double, le cerveau ignore cet œil : amblyopie et perte du relief.", kind: "complication" }
    ],
    levers: [
      { at: 0, label: "Lunettes", detail: "Corriger l’hypermétropie suffit souvent à redresser une ésotropie accommodative." },
      { at: 3, label: "Traiter l’amblyopie", detail: "Cache ou atropine sur le bon œil, tant que l’enfant est jeune." },
      { at: 1, label: "Chirurgie des muscles", detail: "Reculer ou raccourcir des muscles droits ; l’ésotropie du nourrisson s’opère souvent avant 2 ans." }
    ]
  },
  risk: [
    "Prématurité, paralysie cérébrale, retard de développement",
    "Hypermétropie forte ou différence de réfraction entre les yeux",
    "Parents ou fratrie avec strabisme ou amblyopie",
    "Syndromes génétiques (trisomie 21), craniosynostose",
    "Œil qui voit mal : cataracte, rétinoblastome, cicatrice"
  ],
  presentation: [
    "Œil qui « louche », remarqué par les parents, surtout fatigué ou en fixant de près",
    "Tête penchée ou tournée",
    "Un œil fermé au soleil (exotropie intermittente)",
    "Enfant plus grand : vision double ou maux de tête, à considérer comme acquis"
  ],
  exam: {
    signs: [
      { sign: "Hirschberg décentré", why: "Lumière tenue à 33 cm : reflet décalé en dehors = ésotropie, en dedans = exotropie ; chaque millimètre de décalage vaut environ 7°." },
      { sign: "Mouvement de refixation au test de l’écran", why: "On couvre l’œil qui fixe : si l’autre bouge pour fixer, c’est une tropie ; en dehors = ésotropie, en dedans = exotropie." },
      { sign: "Épicanthus, racine du nez large", why: "Pseudo-strabisme : l’œil semble rentrer, mais reflets centrés et aucun mouvement à l’écran." },
      { sign: "Mouvement limité, ptosis, pupille anormale", why: "Strabisme paralytique (VI, III, IV) : chercher une cause neurologique." },
      { sign: "Reflet rouge anormal, papilles gonflées", why: "Strabisme révélateur d’un rétinoblastome, d’une cataracte ou d’une hypertension intracrânienne." }
    ],
    tests: [
      { test: "Hirschberg et test de l’écran", when: "À chaque visite dès 6 mois, et dès qu’un parent signale une déviation", read: "Reflets centrés et aucun mouvement = yeux alignés ; tout mouvement de refixation = tropie à référer." },
      { test: "Reflet rouge (Bruckner)", when: "Devant tout strabisme", read: "Blanc, absent ou asymétrique : ophtalmologiste dans les 72 h." },
      { test: "Acuité de chaque œil", when: "Dès 3 ans, avec une échelle adaptée à l’âge", read: "Écart de 2 lignes ou plus entre les yeux : amblyopie probable." },
      { test: "Réfraction sous cycloplégie et fond d’œil", when: "Par l’ophtalmologiste ou l’optométriste", read: "Révèle l’hypermétropie cachée ; élimine une cause organique." }
    ]
  },
  ddx: [
    { dx: "Pseudo-strabisme", clue: "Épicanthus ou nez large : reflets centrés, aucun mouvement à l’écran ; rassurer et revoir au besoin." },
    { dx: "Déviation transitoire du nourrisson", clue: "Avant 3 ou 4 mois, brève et variable : normale. Constante, ou encore présente après 4 mois : référer." },
    { dx: "Ésotropie accommodative", clue: "Vers 2 à 3 ans, enfant hypermétrope : la déviation se corrige avec les lunettes." },
    { dx: "Paralysie du VI", clue: "Ésotropie qui augmente en regard latéral, abduction limitée : urgence si aiguë (voir les paralysies oculomotrices)." },
    { dx: "Exotropie intermittente", clue: "Œil qui part en dehors au loin, fatigué ou au soleil ; suivi, chirurgie si fréquente." }
  ],
  redFlags: [
    "Strabisme aigu, paralytique, ou avec céphalées, vomissements ou papilles gonflées : urgence, immédiatement",
    "Strabisme avec reflet rouge anormal : ophtalmologiste dans les 72 h",
    "Strabisme constant, ou encore présent après 4 mois : référer"
  ],
  cat: {
    vignette: "Bébé de 7 mois : depuis 3 mois, l’œil droit tourne en dedans en permanence. Reflets rouges égaux.",
    algo: [
      { q: "Aigu, paralytique, céphalées ou vomissements ?", yes: { t: "Urgence, immédiatement : examen neurologique et imagerie.", urgent: true }, no: "", noGo: 1 },
      { q: "Reflet rouge anormal ?", yes: { t: "Ophtalmologiste dans les 72 h : tumeur ou cataracte.", urgent: true }, no: "", noGo: 2 },
      { q: "Hirschberg décentré ou mouvement à l’écran ?", yes: "", yesGo: 3, no: "Pseudo-strabisme probable : rassurer, revérifier à la prochaine visite." },
      { q: "Constant, ou encore présent après 4 mois ?", yes: "Référer cette semaine : prévenir l’amblyopie.", no: "Intermittent avant 4 mois : normal ; revoir à 4 mois." }
    ],
    phases: [
      { phase: "observation", items: ["Pseudo-strabisme, déviation transitoire avant 4 mois : revérifier l’alignement aux visites suivantes"] },
      { phase: "medical", items: ["Lunettes de la réfraction sous cycloplégie ; traitement de l’amblyopie par cache ou atropine"] },
      { phase: "chirurgie", items: ["Recul ou raccourcissement des muscles droits ; ésotropie du nourrisson souvent opérée entre 6 mois et 2 ans"] },
      { phase: "suivi", items: ["Jusqu’à 8 à 10 ans : récidive, amblyopie, vision binoculaire"] }
    ],
    local: "Au Québec, l’examen chez l’optométriste est couvert par la RAMQ avant 18 ans, et la RAMQ rembourse jusqu’à 300 $ de lunettes par période de 24 mois avant 18 ans. Le strabisme se confie à l’ophtalmologiste, souvent en centre pédiatrique."
  },
  treatments: [
    { name: "Lunettes", how: "Correction complète de l’hypermétropie mesurée après gouttes cycloplégiques.", why: "Ésotropie accommodative ; défaut de réfraction qui nuit à l’alignement ou à la vision.", pros: "Simple ; redresse souvent seule l’ésotropie accommodative.", cons: "Port constant à faire accepter.", cx: "Aucune ; une sous-correction laisse la déviation." },
    { name: "Traitement de l’amblyopie", how: "Cache sur le bon œil quelques heures par jour, ou atropine 1 % dans le bon œil.", why: "Œil dévié qui voit moins bien.", pros: "Récupère la vision s’il est commencé tôt.", cons: "Adhésion difficile, suivi rapproché.", cx: "Baisse transitoire du bon œil, surveillée." },
    { name: "Chirurgie des muscles oculomoteurs", how: "Recul ou raccourcissement d’un ou plusieurs muscles droits, sous anesthésie générale, en chirurgie d’un jour.", why: "Ésotropie du nourrisson, exotropie fréquente, déviation qui persiste malgré les lunettes.", pros: "Aligne les yeux ; faite tôt, meilleure chance de vision binoculaire.", cons: "Parfois plus d’une intervention.", cx: "Sous- ou surcorrection, infection, rarement perforation de la sclère." }
  ],
  pearls: [
    { q: "Bébé de 6 mois aux yeux qui « rentrent », avec une large racine du nez. Vrai ou pseudo-strabisme ?", a: "Reflets centrés et symétriques au Hirschberg, aucun mouvement au test de l’écran : pseudo-strabisme (épicanthus). Au moindre doute, ou si les parents insistent, référer : un vrai strabisme peut coexister." },
    { q: "Pourquoi ne pas « attendre que ça passe » devant un strabisme constant ?", a: "Le cerveau supprime l’image de l’œil dévié : chez le petit, l’amblyopie s’installe en quelques semaines ou mois. Un strabisme constant ne disparaît pas en grandissant." },
    { q: "Enfant de 5 ans : ésotropie apparue en une semaine, céphalées le matin, vomissements. Que crains-tu ?", a: "Une paralysie du VI par hypertension intracrânienne (tumeur de la fosse postérieure, hydrocéphalie). Urgence, immédiatement : examen neurologique, fond d’œil et imagerie." }
  ],
  mnemonic: { title: "Le reflet part à l’opposé", text: "Œil **en dedans** : reflet **en dehors**. Œil **en dehors** : reflet **en dedans**." },
  sources: [
    "AAO Preferred Practice Pattern : Esotropia and Exotropia (Pediatric Ophthalmology/Strabismus Panel, 2022)",
    "Société canadienne de pédiatrie, Vision screening in infants, children and youth, Paediatr Child Health 2009;14:246-8",
    "EyeWiki : Infantile Esotropia ; Pseudostrabismus ; Accommodative Esotropia",
    "StatPearls : Strabismus ; Hirschberg Test"
  ],
  treatment: {
    first: [
      "**Toi** : Hirschberg, test de l’écran et reflet rouge ; depuis quand, constant ou non, céphalées ou vomissements.",
      "**Ophtalmologiste** : réfraction sous cycloplégie, fond d’œil ; lunettes, traitement de l’amblyopie, chirurgie au besoin."
    ],
    delai: "semaine",
    refer: "Référer en ophtalmologie : cette semaine pour tout strabisme constant ou encore présent après 4 mois ; l’amblyopie se prévient tôt ; immédiatement si aigu, paralytique ou avec céphalées et vomissements.",
    pitfall: [
      "**« Il va le perdre en grandissant »** : un strabisme constant ne disparaît pas seul, et l’amblyopie s’installe.",
      "**Pseudo-strabisme** conclu sans Hirschberg ni test de l’écran : un vrai strabisme passe inaperçu."
    ],
    qc: ["Optométriste couvert par la RAMQ avant 18 ans.", "Lunettes remboursées par la RAMQ jusqu’à 300 $ par 24 mois avant 18 ans."]
  }
},
{
  id: "p-amblyopie",
  module: "G",
  order: 3,
  title: "Amblyopie",
  en: "Amblyopia",
  tags: ["frequent", "highyield"],
  oneLiner: "Un œil sain qui voit mal : le cerveau l’a ignoré pendant l’enfance ; dépister tôt, lunettes d’abord, puis cache ou atropine, idéalement avant 7 ans.",
  definition: "L’amblyopie est une baisse de vision d’un œil sain, faute d’image nette transmise au cerveau pendant l’enfance. Elle se prévient et se traite tôt : lunettes, puis cache ou atropine.",
  voir: { sim: "reflet", cas: "asymetrique-od" },
  compare: {
    title: "Ce que reçoit le cerveau",
    normal: { figure: { type: "pedia", view: "amb-normal" }, caption: "Deux images nettes" },
    patho: { figure: { type: "pedia", view: "amb-aniso" }, caption: "Image floue supprimée",
      reveal: [
        "L’œil gauche envoie une image floue (anisométropie) : le cerveau la supprime.",
        "Sans traitement, la vision de cet œil ne se développe pas, même s’il est sain.",
        "Les lunettes rendent l’image nette ; le cache ou l’atropine obligent le cerveau à s’en servir."
      ] }
  },
  anatomy: {
    text: "Les connexions entre chaque œil et le cortex visuel se construisent pendant les premières années, à condition que les deux yeux envoient une image nette et alignée : c’est la période critique, très sensible avant 7 ans. Si un œil envoie une image floue, déviée ou absente, ses connexions s’affaiblissent au profit de l’autre œil."
  },
  causal: {
    title: "De l’image floue à l’œil négligé",
    steps: [
      { label: "Strabisme, anisométropie ou privation", detail: "Œil dévié ; défaut de réfraction plus fort d’un côté ; ou image bloquée (cataracte, ptosis complet, opacité cornéenne).", kind: "cause" },
      { label: "Image floue ou décalée", detail: "Le cortex reçoit de cet œil une image moins nette que l’autre, ou décalée.", kind: "mecanisme" },
      { label: "Le cerveau supprime cet œil", detail: "Ses connexions corticales régressent pendant la période critique.", kind: "mecanisme" },
      { label: "Œil sain qui voit mal", detail: "Écart d’au moins 2 lignes d’acuité entre les yeux, sans lésion qui l’explique ; relief diminué.", kind: "signe" },
      { label: "Gain qui diminue avec l’âge", detail: "Plus le traitement est tardif, moins il récupère ; un adulte amblyope perd beaucoup si son bon œil est atteint.", kind: "complication" }
    ],
    levers: [
      { at: 0, label: "Lever la privation", detail: "Cataracte congénitale dense : chirurgie vers 4 à 6 semaines (un œil) ou 6 à 8 semaines (deux yeux) ; ptosis complet : chirurgie précoce." },
      { at: 1, label: "Lunettes d’abord", detail: "Portées à temps plein, elles font gagner 2 lignes ou plus à environ 3 enfants sur 4 dans l’amblyopie par anisométropie." },
      { at: 2, label: "Cache ou atropine", detail: "Sur le bon œil : cache 2 h par jour si l’amblyopie est modérée, ou atropine 1 % ; l’œil amblyope doit travailler." }
    ]
  },
  risk: [
    "Strabisme",
    "Anisométropie : différence de réfraction entre les yeux",
    "Hypermétropie ou astigmatisme forts des deux yeux",
    "Cataracte congénitale, ptosis, opacité cornéenne",
    "Prématurité, retard de développement, antécédents familiaux"
  ],
  presentation: [
    "Souvent aucune plainte : l’enfant voit bien de l’autre œil",
    "Échec au dépistage de l’acuité entre 3 et 5 ans",
    "L’enfant refuse qu’on cache le bon œil (il pleure, écarte la main)",
    "Strabisme ou reflet rouge asymétrique"
  ],
  exam: {
    signs: [
      { sign: "Écart d’acuité d’au moins 2 lignes", why: "Amblyopie probable une fois la réfraction corrigée et l’œil examiné." },
      { sign: "Refus de l’occlusion d’un seul œil", why: "Chez le petit qui ne lit pas encore : il tolère qu’on cache l’œil faible, pas le bon." },
      { sign: "Strabisme, reflet rouge asymétrique", why: "Causes à chercher ; un reflet anormal se réfère dans les 72 h." },
      { sign: "Œil normal à l’examen", why: "L’amblyopie est un diagnostic d’exclusion : rien d’organique n’explique la baisse." }
    ],
    tests: [
      { test: "Acuité de chaque œil", when: "Au moins une fois entre 3 et 5 ans, puis à l’âge scolaire", read: "Échelle adaptée à l’âge (images, lettres HOTV, E), un œil caché à la fois." },
      { test: "Hirschberg, test de l’écran, reflet rouge", when: "À chaque visite dès 6 mois", read: "Repèrent le strabisme et les opacités qui causent l’amblyopie." },
      { test: "Réfraction sous cycloplégie et fond d’œil", when: "Par l’optométriste ou l’ophtalmologiste", read: "Mesure l’anisométropie et l’hypermétropie cachée ; élimine une lésion." }
    ]
  },
  ddx: [
    { dx: "Lésion organique méconnue", clue: "Rétinoblastome, cataracte, atteinte du nerf optique : fond d’œil dilaté avant de parler d’amblyopie." },
    { dx: "Défaut de réfraction non corrigé", clue: "La vision redevient normale avec les lunettes : pas d’amblyopie." },
    { dx: "Baisse de vision fonctionnelle", clue: "Enfant d’âge scolaire, examen normal, acuité incohérente d’un test à l’autre." }
  ],
  redFlags: [
    "Reflet rouge absent ou blanc chez le nourrisson : privation, ophtalmologiste sans délai",
    "Ptosis qui couvre la pupille chez le nourrisson : référer sans délai",
    "Baisse d’acuité avec fond d’œil anormal ou douleur : ce n’est pas une amblyopie"
  ],
  cat: {
    vignette: "Fillette de 4 ans : 6/6 à droite, 6/18 à gauche au dépistage. Yeux droits, reflets rouges égaux.",
    algo: [
      { q: "Reflet anormal ou ptosis couvrant la pupille ?", yes: { t: "Privation : ophtalmologiste sans délai.", urgent: true }, no: "", noGo: 1 },
      { q: "Écart d’au moins 2 lignes entre les yeux ?", yes: "Amblyopie probable : référer cette semaine, réfraction sous cycloplégie.", no: "", noGo: 2 },
      { q: "Acuité des deux yeux sous la norme ?", yes: "Référer cette semaine : défaut de réfraction des deux yeux.", no: "Normal : suivi régulier aux visites habituelles." }
    ],
    phases: [
      { phase: "medical", items: ["Lunettes à temps plein, puis réévaluation après quelques mois", "Cache sur le bon œil 2 h par jour (6 h si l’amblyopie est sévère) ou atropine 1 % dans le bon œil"] },
      { phase: "chirurgie", items: ["Cataracte congénitale dense : vers 4 à 6 semaines (un œil) ou 6 à 8 semaines (deux yeux) ; ptosis complet : chirurgie précoce ; strabisme : selon l’ophtalmologiste"] },
      { phase: "suivi", items: ["Visites toutes les 6 à 12 semaines pendant le traitement ; arrêt progressif, car la récidive est fréquente", "Amblyopie profonde : lunettes de protection en polycarbonate pour le bon œil"] }
    ],
    local: "Au Québec, l’examen chez l’optométriste est couvert par la RAMQ avant 18 ans, et la RAMQ rembourse jusqu’à 300 $ de lunettes par période de 24 mois. L’atropine 1 % en gouttes s’obtient sur ordonnance."
  },
  treatments: [
    { name: "Lunettes", how: "Correction complète de la réfraction mesurée sous cycloplégie, portée à temps plein.", why: "Première étape de toute amblyopie par anisométropie ou strabisme.", pros: "Améliore seule la vision de la majorité des enfants en quelques mois.", cons: "Port constant à faire accepter.", cx: "Aucune." },
    { name: "Occlusion (cache)", how: "Cache adhésif sur le bon œil : 2 h par jour si l’amblyopie est modérée, 6 h si elle est sévère.", why: "Amblyopie qui persiste malgré les lunettes.", pros: "Efficace et peu coûteux.", cons: "Adhésion difficile, irritation de la peau.", cx: "Baisse transitoire du bon œil, surveillée ; récidive à l’arrêt." },
    { name: "Atropine 1 % (pénalisation)", how: "Une goutte dans le bon œil, chaque jour ou les fins de semaine : sa vision de près devient floue.", why: "Amblyopie modérée, ou refus du cache.", pros: "Aussi efficace que le cache dans l’amblyopie modérée ; souvent mieux acceptée.", cons: "Éblouissement, flou de près du bon œil.", cx: "Rares effets généraux (rougeur du visage, fièvre) ; baisse transitoire du bon œil." }
  ],
  pearls: [
    { q: "Fillette de 4 ans : 6/18 à gauche, œil gauche normal à l’examen. Pourquoi commencer par des lunettes ?", a: "Si l’anisométropie est la cause, une image nette suffit souvent à relancer la vision : environ 3 enfants sur 4 gagnent au moins 2 lignes avec les lunettes seules. Le cache vient ensuite si la vision plafonne." },
    { q: "Jusqu’à quel âge l’amblyopie se traite-t-elle ?", a: "Le gain est maximal avant 7 ans. Entre 7 et 12 ans, ajouter cache ou atropine aux lunettes améliore encore la moitié des enfants (contre 1 sur 4 avec les lunettes seules) ; à l’adolescence, surtout si l’amblyopie n’a jamais été traitée." },
    { q: "Pourquoi une cataracte congénitale dense est-elle une urgence, et pas une anisométropie ?", a: "Aucune image nette n’atteint la rétine : l’amblyopie de privation est la plus profonde et la plus rapide. Une cataracte dense s’opère vers 4 à 6 semaines (un œil) ou 6 à 8 semaines (deux yeux) ; une anisométropie se corrige par des lunettes, sans urgence." }
  ],
  mnemonic: { title: "Trois causes : « dévié, flou, bloqué »", text: "**Dévié** (strabisme), **flou** (anisométropie), **bloqué** (privation, la plus urgente)." },
  sources: [
    "AAO Preferred Practice Pattern : Amblyopia (Pediatric Ophthalmology/Strabismus Panel, 2022)",
    "PEDIG : Cotter SA et al., Ophthalmology 2006 (lunettes seules) ; Repka MX et al., Arch Ophthalmol 2003 (cache 2 h = 6 h) ; Holmes JM et al., Ophthalmology 2003 (6 h = temps plein) ; Repka MX et al., Ophthalmology 2004 (atropine) ; Scheiman MM et al., Arch Ophthalmol 2005 (7 à 17 ans)",
    "Société canadienne de pédiatrie, Vision screening in infants, children and youth, Paediatr Child Health 2009;14:246-8",
    "EyeWiki : Amblyopia ; StatPearls : Amblyopia"
  ],
  treatment: {
    first: [
      "**Toi** : acuité de chaque œil dès 3 ans, Hirschberg, test de l’écran, reflet rouge ; ne conclus à l’amblyopie qu’avec un œil sain à l’examen.",
      "**Optométriste ou ophtalmologiste** : réfraction sous cycloplégie et lunettes ; l’ophtalmologiste ajoute cache ou atropine et suit la vision."
    ],
    delai: "semaine",
    refer: "Référer en optométrie ou en ophtalmologie : cette semaine devant un écart d’acuité d’au moins 2 lignes ou un strabisme ; chaque mois compte pendant la période critique ; sans délai si privation chez le nourrisson (reflet absent, ptosis complet).",
    pitfall: [
      "**Cache sans lunettes** : on corrige d’abord la réfraction, sinon l’œil amblyope reste flou.",
      "**« Trop vieux pour traiter »** à 8 ans : entre 7 et 12 ans, la moitié des enfants s’améliorent encore."
    ],
    qc: ["Optométriste couvert par la RAMQ avant 18 ans ; lunettes remboursées jusqu’à 300 $ par 24 mois.", "Atropine 1 % sur ordonnance."]
  }
},
{
  id: "p-rop",
  module: "G",
  order: 4,
  title: "Rétinopathie du prématuré",
  en: "Retinopathy of prematurity (ROP)",
  tags: ["urgent", "highyield"],
  oneLiner: "Grand prématuré : rétine périphérique mal vascularisée. Dépister dès l’admission ; traiter une ROP de type 1 dans les 48 à 72 h.",
  definition: "La rétinopathie du prématuré (ROP) est une croissance anormale des vaisseaux d’une rétine immature. Dépistée et traitée à temps, elle n’aveugle presque plus ; manquée, elle décolle la rétine.",
  compare: {
    title: "Rétine de prématuré, vue de face",
    normal: { figure: { type: "pedia", view: "rop-mature" }, caption: "Vaisseaux jusqu’au bord" },
    patho: { figure: { type: "pedia", view: "rop-plus" }, caption: "Crête et maladie « plus »",
      reveal: [
        "Les vaisseaux s’arrêtent à une crête : au-delà, la rétine n’a pas de vaisseaux.",
        "Néovaisseaux sur la crête (stade 3) ; vaisseaux du pôle postérieur dilatés et tortueux (maladie « plus »).",
        "ROP de type 1 : laser ou anti-VEGF dans les 48 à 72 h."
      ] }
  },
  anatomy: {
    text: "Les vaisseaux de la rétine poussent de la papille vers la périphérie pendant la grossesse et n’atteignent le bord (ora serrata) que vers le terme. Chez le grand prématuré, la périphérie n’a pas encore de vaisseaux. La classification ICROP3 décrit la ROP par sa zone (I à III, centrées sur la papille), son stade (1 à 5) et la présence d’une maladie « plus »."
  },
  causal: {
    title: "De la rétine inachevée au décollement",
    steps: [
      { label: "Naissance trop précoce", detail: "La rétine n’a pas fini de se vasculariser : plus la naissance est précoce, plus la zone de rétine sans vaisseaux est grande.", kind: "cause" },
      { label: "Hyperoxie, puis VEGF", detail: "L’oxygène relatif freine d’abord la croissance des vaisseaux ; la rétine qui mûrit manque ensuite d’oxygène et sécrète du VEGF.", kind: "mecanisme" },
      { label: "Crête, puis néovaisseaux", detail: "Ligne de démarcation (stade 1), crête (stade 2), puis néovaisseaux qui sortent de la rétine (stade 3).", kind: "lesion" },
      { label: "Maladie « plus »", detail: "Vaisseaux du pôle postérieur dilatés et tortueux : la maladie est active.", kind: "signe" },
      { label: "Traction et décollement", detail: "Stade 4 (partiel) ou 5 (total) : vision très menacée, même opérée.", kind: "complication" }
    ],
    levers: [
      { at: 0, label: "Qui dépister", detail: "Moins de 1 200 g ou moins de 30 semaines, et certains enfants de 30 à 31 semaines à risque ; premier examen à 31 semaines d’âge postmenstruel ou à 4 semaines de vie, selon ce qui survient le plus tard." },
      { at: 3, label: "Type 1 : traiter en 48–72 h", detail: "Laser de la rétine sans vaisseaux, ou injection d’anti-VEGF dans le vitré." },
      { at: 4, label: "Suivre après la sortie", detail: "Examen complet à 6 à 9 mois d’âge corrigé (myopie, strabisme, amblyopie) ; suivi prolongé après anti-VEGF." }
    ]
  },
  risk: [
    "Âge gestationnel de moins de 30 semaines",
    "Poids de naissance de moins de 1 200 g",
    "Oxygène prolongé ou fluctuant",
    "Faible prise de poids, sepsis, transfusions",
    "Évolution instable (vasopresseurs)"
  ],
  presentation: [
    "Aucun signe visible de l’extérieur : seul le dépistage la trouve",
    "Découverte au fond d’œil dilaté, à l’unité néonatale",
    "Forme manquée : leucocorie, nystagmus, strabisme"
  ],
  exam: {
    signs: [
      { sign: "Ligne de démarcation, puis crête", why: "Stades 1 et 2 : frontière entre rétine vascularisée et rétine sans vaisseaux." },
      { sign: "Néovaisseaux sur la crête", why: "Stade 3 : prolifération qui sort de la rétine." },
      { sign: "Vaisseaux postérieurs dilatés et tortueux", why: "Maladie « plus » : activité, critère de traitement." },
      { sign: "Rétine décollée", why: "Stades 4 et 5 : chirurgie en centre spécialisé." }
    ],
    tests: [
      { test: "Fond d’œil dilaté à l’ophtalmoscope indirect", when: "Premier examen à 31 semaines d’âge postmenstruel ou à 4 semaines de vie, selon ce qui survient le plus tard, puis selon l’ophtalmologiste", read: "Zone, stade, maladie « plus » (ICROP3) ; fixe la date du prochain examen." },
      { test: "Imagerie grand champ", when: "Selon le centre, parfois en télémédecine", read: "Documente l’évolution ; ne remplace pas l’ophtalmologiste." },
      { test: "Examen ophtalmologique complet", when: "À 6 à 9 mois d’âge corrigé, pour tout enfant qui répondait aux critères", read: "Myopie, strabisme, amblyopie, séquelles." }
    ]
  },
  ddx: [
    { dx: "Rétine immature sans ROP", clue: "Vascularisation incomplète, sans ligne ni crête : examens jusqu’à vascularisation complète." },
    { dx: "Hémorragies rétiniennes du nouveau-né", clue: "Fréquentes après un accouchement vaginal ; disparaissent en quelques semaines, sans crête." },
    { dx: "Vitréorétinopathie exsudative familiale", clue: "Enfant né à terme, antécédents familiaux : périphérie sans vaisseaux semblable." }
  ],
  redFlags: [
    "Prématuré qui répond aux critères sans premier examen planifié : le planifier aujourd’hui",
    "Transfert ou congé avant la fin du dépistage : rendez-vous écrit et responsable nommé",
    "ROP de type 1 : traitement dans les 48 à 72 h"
  ],
  cat: {
    vignette: "Né à 27 semaines, 940 g, maintenant âgé de 4 semaines. Aucun fond d’œil n’est planifié.",
    algo: [
      { q: "< 30 semaines ou < 1 200 g ?", yes: "", yesGo: 2, no: "", noGo: 1 },
      { q: "30 à 31 semaines avec facteur de risque ?", yes: "", yesGo: 2, no: "Pas de dépistage de la ROP." },
      { q: "Premier fond d’œil planifié ?", yes: "", yesGo: 3, no: { t: "Le planifier aujourd’hui avec l’ophtalmologiste.", urgent: true } },
      { q: "ROP de type 1 à l’examen ?", yes: { t: "Laser ou anti-VEGF dans les 48 à 72 h.", urgent: true }, no: "Examens répétés selon l’ophtalmologiste, jusqu’à maturité." }
    ],
    phases: [
      { phase: "observation", items: ["Examens répétés à 1 à 3 semaines d’intervalle selon la zone et le stade, jusqu’à vascularisation complète ou 50 semaines d’âge postmenstruel"] },
      { phase: "medical", items: ["Anti-VEGF dans le vitré (bévacizumab, ranibizumab), surtout en zone I ; suivi prolongé : réactivation possible"] },
      { phase: "laser", items: ["Photocoagulation presque confluente de la rétine sans vaisseaux, souvent sous anesthésie générale"] },
      { phase: "chirurgie", items: ["Décollement (stades 4 et 5) : vitrectomie ou cerclage en centre spécialisé"] },
      { phase: "suivi", items: ["Examen complet à 6 à 9 mois d’âge corrigé, puis myopie, strabisme, amblyopie, décollement tardif"] }
    ],
    local: "Au Québec, le dépistage se fait à l’unité néonatale par un ophtalmologiste formé à la ROP, et le traitement dans un centre tertiaire. Au transfert ou au congé, la responsabilité du suivi est confiée formellement à un ophtalmologiste qui a cette expertise, avec un rendez-vous écrit."
  },
  treatments: [
    { name: "Laser de la rétine sans vaisseaux", how: "Photocoagulation presque confluente de toute la périphérie sans vaisseaux, au chevet ou en salle.", why: "ROP de type 1, surtout en zone II.", pros: "Très efficace, effet définitif.", cons: "Souvent sous anesthésie générale avec intubation ; sacrifie la rétine périphérique.", cx: "Myopie forte, cataracte, rarement saignement." },
    { name: "Anti-VEGF dans le vitré", how: "Injection de bévacizumab ou de ranibizumab dans l’œil.", why: "ROP de type 1 en zone I, ROP agressive.", pros: "Rapide ; la rétine peut poursuivre sa vascularisation ; moins de myopie.", cons: "Réactivation tardive possible ; données de sécurité générale à long terme limitées.", cx: "Endophtalmie, réactivation, périphérie restée sans vaisseaux." },
    { name: "Chirurgie du décollement", how: "Vitrectomie qui préserve le cristallin, ou cerclage.", why: "Stades 4 et 5.", pros: "Peut sauver une vision utile au stade 4A (fovéa encore à plat).", cons: "Résultats médiocres aux stades avancés.", cx: "Cataracte, glaucome, échec." }
  ],
  pearls: [
    { q: "Né à 29 semaines, 1 350 g, évolution simple : faut-il le dépister ?", a: "Oui : moins de 30 semaines suffit, quel que soit le poids (SCP, 2026). Premier examen à 33 semaines d’âge postmenstruel, soit à 4 semaines de vie." },
    { q: "Pourquoi un enfant traité par anti-VEGF garde-t-il un suivi prolongé ?", a: "L’anti-VEGF éteint la maladie, mais la rétine finit de se vasculariser lentement : la ROP peut se réactiver des semaines plus tard. Le suivi reste confié à un ophtalmologiste qui a l’expertise de la ROP." },
    { q: "Un ancien prématuré de 2 ans n’a jamais revu l’ophtalmologiste. Que crains-tu ?", a: "Myopie forte, strabisme, amblyopie, voire décollement tardif. Tout enfant qui répondait aux critères de dépistage doit avoir un examen complet vers 6 à 9 mois d’âge corrigé." }
  ],
  mnemonic: { title: "ICROP : « Où, quel stade, plus ? »", text: "**Où** : zones I à III. **Stade** : 1 à 5. **Plus** : vaisseaux dilatés, tortueux." },
  sources: [
    "Société canadienne de pédiatrie, Retinopathy of prematurity : Strategies to optimize screening and management (Altit G et al., Fetus and Newborn Committee, octobre 2026)",
    "ICROP3 : International Classification of Retinopathy of Prematurity, Third Edition, Ophthalmology 2021;128:e51-e68",
    "ETROP Cooperative Group, Arch Ophthalmol 2003;121:1684-94 (définition du type 1)",
    "EyeWiki : Retinopathy of Prematurity"
  ],
  treatment: {
    first: [
      "**Toi (unité néonatale)** : dès l’admission, repérer chaque enfant qui répond aux critères et planifier le premier examen ; au congé ou au transfert, transmettre le rendez-vous.",
      "**Ophtalmologiste** : examens dilatés répétés ; laser ou anti-VEGF dans les 48 à 72 h si ROP de type 1."
    ],
    delai: "24h",
    refer: "Référer en ophtalmologie : dans les 24 h suivant l’admission, pour planifier le premier examen (31 semaines d’âge postmenstruel ou 4 semaines de vie, selon ce qui survient le plus tard).",
    pitfall: [
      "**Congé ou transfert** sans rendez-vous de ROP : l’examen manqué est la grande cause de cécité évitable.",
      "**Plus de 1 200 g** jugé hors critères : moins de 30 semaines suffit, et certains enfants de 30 à 31 semaines à risque se dépistent aussi."
    ],
    qc: ["Dépistage à l’unité néonatale ; traitement en centre tertiaire.", "Au transfert, suivi confié par écrit à un ophtalmologiste formé à la ROP."]
  }
},
{
  id: "p-conjonctivite-nn",
  module: "G",
  order: 5,
  title: "Conjonctivite du nouveau-né",
  en: "Neonatal conjunctivitis (ophthalmia neonatorum)",
  tags: ["urgent", "piege"],
  oneLiner: "Œil qui coule le premier mois : le jour de début oriente. Pus abondant à J2–J5 : gonocoque, urgence ; J5–J14 : chlamydia, traitement oral.",
  definition: "La conjonctivite du nouveau-né survient dans les 4 premières semaines de vie. Le gonocoque peut perforer la cornée en 1 à 2 jours : tout pus abondant se prélève et se traite le jour même.",
  compare: {
    title: "Œil du nouveau-né : normal ou purulent ?",
    normal: { figure: { type: "pedia", view: "cnn-normal" }, caption: "Œil normal" },
    patho: { figure: { type: "pedia", view: "cnn-gono" }, caption: "Pus abondant, paupières tendues",
      reveal: [
        "Pus abondant qui revient dès qu’on l’essuie, paupières gonflées et tendues.",
        "Entre J2 et J5 : gonocoque jusqu’à preuve du contraire, urgence, immédiatement.",
        "Gram, culture et TAAN de l’écoulement, puis ceftriaxone sans attendre les résultats."
      ] }
  },
  anatomy: {
    text: "Le nouveau-né se contamine en traversant la filière génitale : gonocoque, Chlamydia trachomatis, herpès. Ses paupières sont souvent un peu gonflées et ses larmes rares les premières semaines, mais un vrai écoulement purulent n’est jamais normal. Le gonocoque traverse un épithélium cornéen intact, d’où le risque de perforation rapide."
  },
  causal: {
    title: "Du canal de naissance à la cornée",
    steps: [
      { label: "Contamination à l’accouchement", detail: "Gonocoque ou chlamydia du col maternel, non dépistés ou non traités pendant la grossesse.", kind: "cause" },
      { label: "J2–J5 : gonocoque", detail: "Pus abondant qui revient aussitôt essuyé, paupières tendues, chémosis.", kind: "signe" },
      { label: "Cornée perforée en 24–48 h", detail: "Le gonocoque traverse un épithélium intact : ulcère, perforation, cécité.", kind: "complication" },
      { label: "J5–J14 : chlamydia", detail: "Écoulement mucopurulent, paupières gonflées ; portage dans le nez et la gorge, pneumonie possible vers 4 à 12 semaines.", kind: "signe" }
    ],
    levers: [
      { at: 0, label: "Dépister et traiter la mère", detail: "Gonorrhée et chlamydia au bilan prénatal, répétés si risque : c’est la vraie prévention." },
      { at: 1, label: "Ceftriaxone le jour même", detail: "25 à 50 mg/kg IV ou IM, dose unique, irrigations salines, hospitalisation ; céfotaxime si hyperbilirubinémie ou calcium IV." },
      { at: 3, label: "Antibiotique oral pour la chlamydia", detail: "Azithromycine 20 mg/kg/j pendant 3 jours, ou érythromycine 50 mg/kg/j en 4 doses pendant 14 jours." }
    ]
  },
  risk: [
    "Mère sans dépistage prénatal, ou infection non traitée",
    "Infection transmissible sexuellement chez la mère ou son partenaire",
    "Rupture prolongée des membranes",
    "Pas de prophylaxie oculaire à la naissance"
  ],
  presentation: [
    "J0–J1 : œil rouge, léger écoulement après la pommade (irritation chimique)",
    "J2–J5 : pus abondant, paupières gonflées et tendues (gonocoque)",
    "J5–J14 : écoulement mucopurulent, paupières gonflées (chlamydia)",
    "Vers J6–J14 : vésicules des paupières, cornée atteinte (herpès)"
  ],
  exam: {
    signs: [
      { sign: "Pus abondant qui revient aussitôt essuyé", why: "Gonocoque jusqu’à preuve du contraire : prélèvements et ceftriaxone le jour même." },
      { sign: "Cornée trouble ou ulcérée", why: "Perforation menaçante : ophtalmologiste immédiatement." },
      { sign: "Vésicules de la paupière, kératite", why: "Herpès néonatal : acyclovir IV et recherche d’une atteinte générale." },
      { sign: "Toux, respiration rapide chez un enfant de 1 à 3 mois", why: "Pneumonie à chlamydia : le traitement doit être général." }
    ],
    tests: [
      { test: "Gram et culture de l’écoulement", when: "Toute conjonctivite purulente du premier mois, avant les antibiotiques", read: "Diplocoques Gram négatif intracellulaires = gonocoque." },
      { test: "TAAN gonocoque et chlamydia sur prélèvement conjonctival", when: "Au même moment", read: "Pour la chlamydia, gratter la conjonctive : le germe est dans les cellules, pas seulement dans le pus." },
      { test: "PCR herpès et bilan général", when: "Vésicules, kératite, enfant abattu", read: "Herpès néonatal : urgence pédiatrique." },
      { test: "Dépistage de la mère et du partenaire", when: "Toute infection confirmée", read: "Traiter les parents évite la réinfection de l’enfant." }
    ]
  },
  ddx: [
    { dx: "Conjonctivite chimique", clue: "Dans les 24 premières heures après la pommade ; légère, elle guérit en 24 à 48 h." },
    { dx: "Obstruction du canal lacrymonasal", clue: "Larmoiement et sécrétions collantes, œil blanc ; massage du sac." },
    { dx: "Glaucome congénital", clue: "Larmoiement, photophobie, grosse cornée trouble : urgence (voir glaucome congénital)." },
    { dx: "Dacryocystite", clue: "Tuméfaction rouge sous le coin interne de l’œil : antibiotiques IV, urgence." }
  ],
  redFlags: [
    "Pus abondant dans les premiers jours : gonocoque, urgence, immédiatement",
    "Cornée trouble ou ulcérée : ophtalmologiste immédiatement",
    "Vésicules, fièvre ou enfant abattu : herpès ou infection générale"
  ],
  cat: {
    vignette: "Bébé de 4 jours : pus jaune abondant aux deux yeux, paupières tendues. Pas de dépistage prénatal.",
    algo: [
      { q: "Pus abondant, ou cornée trouble ?", yes: { t: "Gram, culture, ceftriaxone ; ophtalmologiste immédiatement.", urgent: true }, no: "", noGo: 1 },
      { q: "Vésicules, fièvre ou enfant abattu ?", yes: { t: "Herpès ou sepsis : pédiatrie immédiatement, acyclovir IV.", urgent: true }, no: "", noGo: 2 },
      { q: "Début entre J5 et J14, écoulement mucopurulent ?", yes: "TAAN de chlamydia ; antibiotique oral si positive.", no: "", noGo: 3 },
      { q: "Dans les 24 h après la pommade ?", yes: "Irritation chimique : observer, guérison en 48 h.", no: "Prélever et traiter selon le germe ; revoir en 24 h." }
    ],
    phases: [
      { phase: "medical", items: ["Gonocoque : ceftriaxone 25 à 50 mg/kg IV ou IM, dose unique, hospitalisation, irrigations salines répétées ; hyperbilirubinémie ou calcium IV : céfotaxime 100 mg/kg à la place", "Chlamydia : azithromycine 20 mg/kg/j pendant 3 jours, ou érythromycine 50 mg/kg/j en 4 doses pendant 14 jours", "Herpès : acyclovir IV avec la pédiatrie"] },
      { phase: "suivi", items: ["Traiter la mère et son partenaire ; revoir la cornée", "Macrolide avant 6 semaines : surveiller une sténose du pylore (vomissements en jet)"] }
    ],
    local: "Au Québec, l’onguent d’érythromycine 0,5 % reste offert à tous les nouveau-nés à la naissance, mais il n’est plus obligatoire depuis 2017 (MSSS). La prévention qui compte est le dépistage et le traitement de la mère pendant la grossesse."
  },
  treatments: [
    { name: "Ceftriaxone (gonocoque)", how: "25 à 50 mg/kg IV ou IM en dose unique, avec la pédiatrie, et des irrigations salines répétées jusqu’à disparition du pus.", why: "Conjonctivite gonococcique prouvée ou suspectée (pus abondant, diplocoques au Gram).", pros: "Une seule dose suffit pour l’œil.", cons: "Hospitalisation ; chercher une infection disséminée.", cx: "Prudence en cas d’hyperbilirubinémie, surtout chez le prématuré ; céfotaxime 100 mg/kg IV ou IM à la place, en particulier si du calcium IV est donné." },
    { name: "Macrolide oral (chlamydia)", how: "Azithromycine 20 mg/kg une fois par jour pendant 3 jours, ou érythromycine 50 mg/kg/j en 4 doses pendant 14 jours.", why: "Conjonctivite à chlamydia confirmée.", pros: "Traite aussi le portage dans le nez et la gorge, et prévient la pneumonie.", cons: "Échec possible : revoir l’enfant.", cx: "Sténose hypertrophique du pylore avant 6 semaines." },
    { name: "Prophylaxie à la naissance", how: "Onguent d’érythromycine 0,5 % : un ruban dans chaque cul-de-sac inférieur, à la naissance.", why: "Offerte à tous les nouveau-nés au Québec.", pros: "Simple.", cons: "Efficacité contestée, surtout contre la chlamydia ; ne remplace pas le dépistage maternel.", cx: "Irritation chimique légère et brève." },
    { name: "Acyclovir IV (herpès)", how: "Par voie veineuse avec la pédiatrie, plus traitement de la cornée par l’ophtalmologiste.", why: "Vésicules, kératite herpétique, herpès néonatal.", pros: "Limite l’atteinte générale.", cons: "Hospitalisation prolongée.", cx: "Toxicité rénale, neutropénie." }
  ],
  pearls: [
    { q: "Bébé de 4 jours, pus abondant : pourquoi pas de simples gouttes antibiotiques ?", a: "Le gonocoque peut perforer la cornée en 24 à 48 h et se disséminer : ceftriaxone par voie générale le jour même, à l’hôpital, avec des irrigations. Les gouttes seules ne suffisent pas." },
    { q: "Chlamydia à 10 jours de vie : pourquoi un traitement par la bouche ?", a: "Le germe colonise aussi le nez et la gorge : une pneumonie peut suivre vers 4 à 12 semaines. Le macrolide oral traite les deux ; les gouttes laissent le réservoir." },
    { q: "La pommade d’érythromycine à la naissance protège-t-elle bien ?", a: "Imparfaitement : elle prévient mal la chlamydia. La vraie prévention est le dépistage et le traitement de la mère pendant la grossesse ; au Québec, la pommade reste offerte à tous." }
  ],
  mnemonic: { title: "La règle des jours", text: "**J1** : chimique. **J2–J5** : gonocoque, urgence. **J5–J14** : chlamydia, traitement par la bouche." },
  sources: [
    "Société canadienne de pédiatrie, Reducing perinatal infection risk in newborns of mothers who received inadequate prenatal care (Bitnun A et al., 2023, mis à jour en 2024)",
    "MSSS, Prévention de la conjonctivite néonatale (position du 28 juin 2017)",
    "CDC, Sexually Transmitted Infections Treatment Guidelines 2021 : gonococcal and chlamydial infections among neonates",
    "EyeWiki : Ophthalmia Neonatorum ; StatPearls : Ophthalmia Neonatorum"
  ],
  treatment: {
    first: [
      "**Toi** : jour de début, abondance du pus, aspect de la cornée, dépistage prénatal de la mère ; Gram, culture et TAAN avant les antibiotiques.",
      "**Pédiatrie et ophtalmologie** : ceftriaxone et hospitalisation si gonocoque ; macrolide oral si chlamydia ; examen de la cornée."
    ],
    delai: "immediat",
    refer: "Référer en ophtalmologie : immédiatement si pus abondant dans les premiers jours ou cornée trouble ; le gonocoque perfore la cornée en 24 à 48 h ; dans les 24 h pour les autres conjonctivites purulentes du premier mois.",
    pitfall: [
      "**Gouttes antibiotiques seules** pour un pus abondant à J3 : gonocoque non traité, cornée perforée.",
      "**Mère et partenaire** ni dépistés ni traités : l’enfant se réinfecte."
    ],
    qc: ["Onguent d’érythromycine 0,5 % offert à tous les nouveau-nés, sans obligation depuis 2017.", "Gonorrhée et chlamydia sont à déclaration obligatoire : la santé publique joint les partenaires."]
  }
},
{
  id: "p-larmoiement-bebe",
  module: "G",
  order: 6,
  title: "Larmoiement du bébé",
  en: "Tearing in infants (congenital nasolacrimal duct obstruction)",
  tags: ["frequent", "piege"],
  oneLiner: "Bébé qui larmoie, œil blanc : obstruction du canal lacrymonasal, qui guérit seule le plus souvent ; photophobie ou grosse cornée : glaucome congénital.",
  definition: "Chez le bébé, un larmoiement avec des sécrétions collantes et un œil blanc vient le plus souvent d’une membrane restée fermée au bas du canal lacrymonasal. La plupart guérissent seules avant 1 an ; sinon, un sondage débouche le canal.",
  compare: {
    title: "Voies lacrymales du bébé",
    normal: { figure: { type: "pedia", view: "lacri-normal" }, caption: "Canal ouvert" },
    patho: { figure: { type: "pedia", view: "lacri-block" }, caption: "Canal fermé en bas",
      reveal: [
        "La membrane au bas du canal (valve de Hasner) est restée fermée : les larmes stagnent et débordent.",
        "Sécrétions collantes le matin, mais œil blanc et cornée claire.",
        "Larmoiement avec photophobie ou grosse cornée : glaucome congénital, ophtalmologiste de garde dans les 24 h."
      ] }
  },
  anatomy: {
    text: "Les larmes entrent par les points lacrymaux, suivent les canalicules jusqu’au sac lacrymal, puis descendent par le canal lacrymonasal sous le cornet inférieur du nez. À la naissance, une fine membrane (valve de Hasner) ferme parfois le bas du canal : c’est l’obstruction congénitale, fréquente, qui s’ouvre le plus souvent seule dans les premiers mois."
  },
  causal: {
    title: "De la membrane fermée au sondage",
    steps: [
      { label: "Membrane de Hasner fermée", detail: "Le bas du canal lacrymonasal ne s’est pas ouvert à la naissance.", kind: "cause" },
      { label: "Larmes et mucus stagnent", detail: "Larmoiement, sécrétions collantes le matin, croûtes sur les cils ; œil blanc.", kind: "signe" },
      { label: "Ouverture spontanée", detail: "La plupart des canaux s’ouvrent seuls dans la première année.", kind: "mecanisme" },
      { label: "Sac infecté", detail: "Rarement, dacryocystite : tuméfaction rouge et douloureuse sous le coin interne, fièvre.", kind: "complication" }
    ],
    levers: [
      { at: 1, label: "Massage du sac", detail: "Pression ferme du doigt sur le sac, vers le bas, plusieurs fois par jour ; nettoyer les sécrétions." },
      { at: 2, label: "Sondage vers 12 mois", detail: "Si le larmoiement persiste : sonde passée dans le canal pour ouvrir la membrane." },
      { at: 3, label: "Antibiotiques IV", detail: "Dacryocystite du nourrisson : hospitalisation, puis sondage." }
    ]
  },
  risk: [
    "Fréquent chez le nouveau-né, sans facteur particulier",
    "Trisomie 21, fentes faciales, anomalies craniofaciales",
    "Antécédents familiaux d’obstruction lacrymale"
  ],
  presentation: [
    "Larmoiement d’un ou des deux yeux depuis les premières semaines",
    "Sécrétions collantes, cils agglutinés le matin",
    "Œil blanc, cornée claire, pas de photophobie",
    "Reflux de mucus par les points lacrymaux quand on appuie sur le sac"
  ],
  exam: {
    signs: [
      { sign: "Lac de larmes, cils collés, œil blanc", why: "Tableau typique de l’obstruction du canal." },
      { sign: "Reflux de mucus à la pression du sac", why: "Confirme l’obstruction en aval du sac." },
      { sign: "Photophobie, grosse cornée ou cornée trouble", why: "Glaucome congénital, pas une obstruction lacrymale : ophtalmologiste de garde dans les 24 h." },
      { sign: "Tuméfaction rouge et chaude sous le coin interne", why: "Dacryocystite : antibiotiques IV, urgence." }
    ],
    tests: [
      { test: "Examen des cornées et de leur taille", when: "Tout bébé qui larmoie", read: "Cornée claire et de taille normale ; grosse ou trouble : glaucome congénital." },
      { test: "Pression sur le sac lacrymal", when: "À l’examen", read: "Reflux de mucus par les points lacrymaux : obstruction du canal." },
      { test: "Test de disparition de la fluorescéine", when: "Par l’ophtalmologiste, au besoin", read: "Colorant qui persiste après 5 minutes : drainage ralenti." }
    ]
  },
  ddx: [
    { dx: "Glaucome congénital", clue: "Larmoiement, photophobie, blépharospasme, grosse cornée trouble : ophtalmologiste dans les 24 h (voir glaucome congénital)." },
    { dx: "Conjonctivite du nouveau-né", clue: "Pus abondant, œil rouge, dans le premier mois : prélèvements et traitement." },
    { dx: "Dacryocystocèle", clue: "Dès la naissance, masse bleutée sous le coin interne : référer rapidement (infection, gêne respiratoire)." },
    { dx: "Corps étranger, abrasion, trichiasis", clue: "Larmoiement aigu d’un œil, œil rouge : examen à la fluorescéine." }
  ],
  redFlags: [
    "Larmoiement avec photophobie, grosse cornée ou cornée trouble : glaucome congénital, ophtalmologiste de garde dans les 24 h",
    "Tuméfaction rouge et douloureuse du coin interne, fièvre : dacryocystite, urgence",
    "Masse bleutée du coin interne dès la naissance : dacryocystocèle, référer sans tarder"
  ],
  cat: {
    vignette: "Bébé de 3 mois : larmoiement de l’œil gauche depuis la naissance, cils collés le matin. Œil blanc.",
    algo: [
      { q: "Photophobie, grosse cornée ou cornée trouble ?", yes: { t: "Glaucome congénital : appel direct à l’ophtalmologiste de garde, dans les 24 h.", urgent: true }, no: "", noGo: 1 },
      { q: "Tuméfaction rouge du sac, fièvre ?", yes: { t: "Dacryocystite : antibiotiques IV, ophtalmologiste immédiatement.", urgent: true }, no: "", noGo: 2 },
      { q: "Œil blanc, sécrétions collantes, reflux au massage ?", yes: "", yesGo: 3, no: "Autre cause : examen dans les 24 h." },
      { q: "Encore présent vers 12 mois ?", yes: "Référer, suivi régulier : sondage du canal.", no: "Suivi régulier : massage, nettoyage, patience." }
    ],
    phases: [
      { phase: "observation", items: ["Massage du sac plusieurs fois par jour, nettoyage des paupières ; la plupart guérissent avant 1 an"] },
      { phase: "medical", items: ["Gouttes antibiotiques seulement si sécrétions purulentes ; dacryocystite : antibiotiques IV"] },
      { phase: "chirurgie", items: ["Sondage vers 12 mois (souvent entre 9 et 15 mois) ; échec : nouveau sondage avec tube de silicone ou dilatation par ballonnet"] },
      { phase: "suivi", items: ["Revoir après le sondage ; récidive rare"] }
    ],
    local: "Au Québec, le sondage se fait en ophtalmologie pédiatrique, souvent sous anesthésie générale brève en chirurgie d’un jour. L’optométriste, couvert par la RAMQ avant 18 ans, peut vérifier la cornée et diriger vers l’ophtalmologiste."
  },
  treatments: [
    { name: "Massage du sac lacrymal", how: "Le doigt appuie sur le sac, au coin interne, puis glisse vers le bas, quelques fois par jour.", why: "Toute obstruction congénitale non compliquée.", pros: "Simple, sans risque ; peut ouvrir la membrane.", cons: "Efficacité modeste par rapport à l’évolution naturelle.", cx: "Aucune." },
    { name: "Sondage du canal lacrymonasal", how: "Une sonde fine passe par le point lacrymal jusqu’au nez et ouvre la membrane, sous brève anesthésie.", why: "Larmoiement qui persiste vers 12 mois.", pros: "Guérit environ 9 enfants sur 10 avant 15 mois.", cons: "Moins efficace après 15 mois.", cx: "Faux passage, saignement nasal léger, échec." },
    { name: "Intubation en silicone ou dilatation par ballonnet", how: "Tube laissé quelques semaines dans les voies lacrymales, ou ballonnet gonflé dans le canal.", why: "Échec du sondage.", pros: "Rattrape la plupart des échecs.", cons: "Anesthésie générale ; retrait du tube.", cx: "Déplacement du tube, irritation." }
  ],
  pearls: [
    { q: "Bébé de 2 mois qui larmoie et fuit la lumière, cornées un peu troubles. Obstruction lacrymale ?", a: "Non. Photophobie et cornée trouble ou grosse évoquent un glaucome congénital : appel direct à l’ophtalmologiste de garde, dans les 24 h ; le traitement est chirurgical. L’obstruction lacrymale laisse l’œil blanc, la cornée claire et l’enfant à l’aise à la lumière." },
    { q: "Larmoiement depuis la naissance, bébé de 4 mois, œil blanc : tu réfères pour un sondage ?", a: "Pas encore. La plupart des canaux s’ouvrent seuls avant 1 an : massage, nettoyage, et sondage vers 12 mois si le larmoiement persiste." },
    { q: "Pourquoi ne pas attendre 2 ou 3 ans avant de sonder ?", a: "Le sondage réussit dans environ 9 cas sur 10 entre 12 et 15 mois, moins bien ensuite : passé 15 mois, l’échec et le recours à des gestes plus lourds augmentent." }
  ],
  mnemonic: { title: "Œil blanc ou cornée trouble ?", text: "**Œil blanc**, cornée claire : canal bouché, patience. **Photophobie, grosse cornée** : glaucome congénital, 24 h." },
  sources: [
    "Sathiamoorthi S et al., Spontaneous resolution and timing of intervention in congenital nasolacrimal duct obstruction, JAMA Ophthalmol 2018;136:1281-6",
    "EyeWiki : Congenital Nasolacrimal Duct Obstruction ; Primary Congenital Glaucoma",
    "StatPearls : Nasolacrimal Duct Obstruction"
  ],
  treatment: {
    first: [
      "**Toi** : regarde les cornées (claires, de taille normale ?) et la lumière (photophobie ?) ; montre le massage du sac aux parents.",
      "**Ophtalmologiste** : sondage vers 12 mois si le larmoiement persiste ; dans les 24 h si glaucome congénital, immédiatement si dacryocystite."
    ],
    delai: "suivi",
    refer: "Référer en ophtalmologie : suivi régulier, sondage vers 12 mois ; dans les 24 h, par appel direct, si photophobie ou cornée anormale ; immédiatement si dacryocystite (cellulite orbitaire, sepsis).",
    pitfall: [
      "**Glaucome congénital** pris pour un canal bouché : regarde toujours la taille et la clarté des cornées.",
      "**Gouttes antibiotiques en continu** pour un canal bouché : inutiles sans pus, elles ne débouchent rien."
    ],
    qc: ["Sondage en ophtalmologie pédiatrique, souvent en chirurgie d’un jour.", "Optométriste couvert par la RAMQ avant 18 ans."]
  }
},
{
  id: "p-cataracte-congenitale",
  module: "G",
  order: 7,
  title: "Cataracte congénitale",
  en: "Congenital cataract",
  tags: ["urgent", "highyield", "piege"],
  oneLiner: "Reflet rouge absent ou terne chez un nourrisson : cataracte jusqu’à preuve du contraire ; une cataracte dense s’opère vers 4 à 8 semaines.",
  definition: "Le cristallin est opaque dès la naissance et prive la rétine d’une image nette. Dense, la cataracte cause l’amblyopie la plus profonde : elle s’opère dans les premières semaines.",
  voir: { sim: "reflet", cas: "absent-od" },
  compare: {
    title: "Le reflet rouge, à 1 m dans la pénombre",
    normal: { figure: { type: "pedia", view: "reflet-normal" }, caption: "Deux reflets rouges égaux" },
    patho: { figure: { type: "pedia", view: "leucocorie" }, caption: "Reflet anormal à droite",
      reveal: [
        "Pupille droite sans reflet rouge : quelque chose bloque la lumière entre la cornée et la rétine.",
        "Chez le nourrisson, une cataracte dense rend la pupille terne, grise ou blanche.",
        "Reflet absent, terne ou blanc : ophtalmologiste dans les 24 h, par appel direct."
      ] }
  },
  anatomy: {
    text: "Le cristallin, lentille transparente derrière l’iris, focalise l’image sur la rétine. Pendant les deux premiers mois, le cortex visuel a besoin d’une image nette pour se câbler : c’est la période la plus sensible. Une opacité dense et centrale, qui cache le fond d’œil, prive la rétine de toute image nette.",
    figure: { type: "eye", highlight: ["cristallin", "pupille"] }
  },
  causal: {
    title: "Du cristallin opaque à l’amblyopie",
    steps: [
      { label: "Cristallin opaque", detail: "Héréditaire, infection pendant la grossesse (rubéole, toxoplasmose), galactosémie, syndrome génétique, ou sans cause trouvée.", kind: "cause" },
      { label: "Image bloquée", detail: "Une opacité dense et centrale empêche toute image nette d’atteindre la rétine.", kind: "mecanisme" },
      { label: "Reflet rouge absent ou terne", detail: "Au test de Bruckner : reflet absent, taché, gris ou blanc ; asymétrique si un seul œil est atteint.", kind: "signe" },
      { label: "Amblyopie de privation", detail: "Le cortex visuel ne se câble pas pour cet œil : la plus profonde et la plus rapide des amblyopies.", kind: "lesion" },
      { label: "Nystagmus, strabisme", detail: "Cataracte dense des deux yeux non opérée tôt : nystagmus ; d’un seul œil : strabisme. La vision reste basse.", kind: "complication" }
    ],
    levers: [
      { at: 2, label: "Reflet rouge à chaque visite", detail: "Dès la naissance, puis à chaque visite de suivi : un reflet absent, terne ou asymétrique se réfère." },
      { at: 1, label: "Chirurgie dans les semaines", detail: "Cataracte dense d’un œil vers 4 à 6 semaines ; des deux yeux vers 6 à 8 semaines, un œil à la fois." },
      { at: 3, label: "Corriger, puis rééduquer", detail: "Lentille cornéenne ou lunettes d’aphaque, puis cache sur le bon œil si un seul œil a été opéré." }
    ]
  },
  risk: [
    "Parent atteint de cataracte de l’enfance",
    "Infection pendant la grossesse (rubéole, toxoplasmose, cytomégalovirus, herpès, syphilis)",
    "Trisomie 21 et autres syndromes génétiques",
    "Galactosémie et autres maladies métaboliques",
    "Prématurité"
  ],
  presentation: [
    "Reflet rouge absent, terne ou blanc au dépistage du nouveau-né",
    "Pupille grise ou blanche remarquée par les parents",
    "Bébé qui ne fixe pas et ne suit pas un visage vers 6 à 8 semaines",
    "Nystagmus ou strabisme qui apparaissent"
  ],
  exam: {
    signs: [
      { sign: "Reflet rouge absent, terne ou asymétrique (Bruckner)", why: "Le signe d’appel : il se réfère sans attendre une seconde visite." },
      { sign: "Opacité visible dans la pupille", why: "Blanche, grise ou en étoile ; parfois visible seulement en regardant le reflet." },
      { sign: "Fixation et poursuite absentes", why: "Cataracte dense des deux yeux : l’enfant ne fixe pas vers 6 à 8 semaines." },
      { sign: "Nystagmus", why: "Il signe une privation des deux yeux déjà installée : traitement sans délai." },
      { sign: "Œil plus petit, ou cornée grande et trouble", why: "Persistance du vitré primitif (œil plus petit) ; glaucome congénital (cornée grande et trouble)." }
    ],
    tests: [
      { test: "Reflet rouge (test de Bruckner)", when: "À la naissance et à chaque visite de suivi", read: "Ophtalmoscope direct à environ 1 m, pièce sombre : deux reflets rouges égaux = normal." },
      { test: "Examen dilaté par l’ophtalmologiste", when: "Au plus tard dans les 72 h devant un reflet anormal", read: "Densité, taille et siège de l’opacité ; fond d’œil, ou échographie B s’il est invisible." },
      { test: "Bilan si les deux yeux sont atteints", when: "Sans histoire familiale", read: "Sérologies TORCH et syphilis, sucres réducteurs dans l’urine (galactosémie), calcium, phosphore, glucose ; génétique si traits dysmorphiques." }
    ]
  },
  ddx: [
    { dx: "Rétinoblastome", clue: "Reflet blanc, masse blanche au fond d’œil : fiche Leucocorie." },
    { dx: "Persistance du vitré primitif", clue: "Un seul œil, plus petit, membrane blanche derrière le cristallin dès la naissance." },
    { dx: "Glaucome congénital", clue: "Larmoiement, photophobie, cornée grande et trouble : voir le glaucome congénital." },
    { dx: "Rétinopathie du prématuré avancée", clue: "Ancien grand prématuré : rétine décollée derrière le cristallin." }
  ],
  redFlags: [
    "Reflet rouge absent, terne ou blanc : ophtalmologiste dans les 24 h, par appel direct",
    "Nystagmus chez un nourrisson qui fixe mal : privation des deux yeux, même délai",
    "Cataracte des deux yeux sans histoire familiale : bilan infectieux et métabolique"
  ],
  cat: {
    vignette: "Bébé de 3 semaines : au dépistage, reflet rouge absent à droite, normal à gauche. Grossesse et naissance sans particularité.",
    algo: [
      { q: "Reflet absent, terne, blanc ou asymétrique ?", yes: { t: "Ophtalmologiste dans les 24 h, par appel direct.", urgent: true }, yesGo: 1, no: "Normal : refaire le reflet à chaque visite." },
      { q: "Opacité dense, fond d’œil invisible ?", yes: "", yesGo: 2, no: "Opacité partielle : lunettes, cache, suivi rapproché." },
      { q: "Un seul œil atteint ?", yes: { t: "Chirurgie vers 4 à 6 semaines, puis lentille et cache.", urgent: true }, no: "", noGo: 3 },
      { q: "Histoire familiale de cataracte ?", yes: { t: "Chirurgie vers 6 à 8 semaines, un œil à la fois.", urgent: true }, no: { t: "Bilan TORCH et métabolique ; chirurgie vers 6 à 8 semaines.", urgent: true } }
    ],
    phases: [
      { phase: "observation", items: ["Opacité petite ou périphérique, reflet visible autour : suivi rapproché de la vision ; lunettes et cache au besoin"] },
      { phase: "chirurgie", items: ["Cataracte dense d’un œil : vers 4 à 6 semaines ; des deux yeux : vers 6 à 8 semaines, une semaine d’écart entre les yeux", "Implant intraoculaire surtout après 1 an ; avant 6 mois, plus de complications (essai IATS)"] },
      { phase: "suivi", items: ["Lentille cornéenne ou lunettes d’aphaque dès la chirurgie ; cache sur le bon œil si un seul œil est opéré", "PIO à vie : environ 1 enfant opéré sur 5 développe un glaucome", "Amblyopie, strabisme, opacité de l’axe : suivi jusqu’à l’âge adulte"] }
    ],
    local: "Au Québec, le reflet rouge fait partie de l’examen du nouveau-né et des visites de suivi. La chirurgie se fait en centre pédiatrique tertiaire ; la RAMQ rembourse les lunettes avant 18 ans, jusqu’à 300 $ par période de 24 mois."
  },
  treatments: [
    { name: "Chirurgie de la cataracte", how: "Ablation du cristallin, avec ouverture de la capsule postérieure et vitrectomie antérieure, sous anesthésie générale.", why: "Cataracte dense ou centrale qui bloque l’image.", pros: "Lève la privation pendant la période critique.", cons: "Anesthésie générale ; parfois plusieurs interventions.", cx: "Glaucome (environ 1 enfant sur 5), opacité de l’axe, décollement de rétine plus tard." },
    { name: "Correction optique de l’aphaquie", how: "Lentille cornéenne d’aphaque, ou lunettes si les deux yeux sont opérés ; implant intraoculaire surtout après 1 an.", why: "L’œil opéré sans implant n’a plus de lentille pour focaliser.", pros: "Image nette dès les jours qui suivent ; puissance ajustable à la croissance.", cons: "Lentille à poser chaque jour, pertes fréquentes.", cx: "Kératite liée à la lentille." },
    { name: "Traitement de l’amblyopie", how: "Cache sur le bon œil plusieurs heures par jour après la chirurgie d’un seul œil.", why: "Amblyopie de privation qui persiste après la chirurgie.", pros: "Indispensable au gain de vision.", cons: "Adhésion difficile, pendant des années.", cx: "Baisse transitoire du bon œil, surveillée." }
  ],
  pearls: [
    { q: "Pourquoi une cataracte dense est-elle urgente chez le nourrisson ?", a: "Pendant les deux premiers mois, le cortex visuel doit recevoir une image nette pour se câbler. Opérée vers 4 à 6 semaines (un œil) ou 6 à 8 semaines (deux yeux), la vision peut se développer ; plus tard, l’amblyopie et le nystagmus s’installent." },
    { q: "Faut-il poser un implant chez un bébé de 2 mois ?", a: "Le plus souvent non. Dans l’essai IATS, l’implant posé dans les premiers mois n’a pas donné une meilleure vision qu’une lentille cornéenne, et a causé plus de complications et de réinterventions. L’implant se pose surtout après 1 an." },
    { q: "Après la chirurgie, l’enfant est-il guéri ?", a: "Non. Il faut corriger l’aphaquie, traiter l’amblyopie par le cache et surveiller la PIO à vie : environ 1 enfant opéré sur 5 développe un glaucome." }
  ],
  sources: [
    "EyeWiki (AAO) : Cataracts in Children, Congenital and Acquired (consulté le 16 déc. 2026)",
    "Infant Aphakia Treatment Study Group (Lambert SR et al.), JAMA Ophthalmol 2014;132:676-82 (résultats à 4,5 ans)",
    "Société canadienne de pédiatrie, Vision screening in infants, children and youth, Paediatr Child Health 2009;14:246-8"
  ],
  treatment: {
    delai: "24h",
    first: [
      "**Toi** : reflet rouge des deux yeux à 1 m, dans la pénombre, à chaque visite ; fixation et poursuite. Reflet anormal : appelle l’ophtalmologie le jour même.",
      "**Ophtalmologiste** : examen dilaté au plus tard dans les 72 h ; chirurgie dans les premières semaines, correction optique, cache, suivi de la PIO."
    ],
    refer: "Référer en ophtalmologie : dans les 24 h, par appel direct, pour un examen au plus tard dans les 72 h ; une cataracte dense s’opère vers 4 à 6 semaines (un œil) ou 6 à 8 semaines (deux yeux).",
    pitfall: [
      "**Reflet « un peu terne »** recontrôlé à la visite suivante : les semaines perdues ne se rattrapent pas.",
      "**Chirurgie sans rééducation** : sans lentille ni cache, l’œil opéré reste amblyope."
    ],
    qc: ["Chirurgie en centre pédiatrique tertiaire.", "Lunettes remboursées par la RAMQ avant 18 ans, jusqu’à 300 $ par 24 mois."]
  }
}
]);

// « À reconnaître aussi » (module G) : sans fiche, un indice et le bon geste.
G.OPH.bonus = G.OPH.bonus || {};
G.OPH.bonus.G = [
  { title: "Glaucome congénital", en: "Congenital glaucoma", clue: "Larmoiement, photophobie, blépharospasme ; cornée grande et trouble.", action: "Dans les 24 h, par appel direct à l’ophtalmologiste de garde : traitement chirurgical (voir le glaucome congénital)." },
  { title: "Nystagmus du nourrisson", en: "Infantile nystagmus", clue: "Yeux qui oscillent, apparus dans les premiers mois ; l’enfant fixe mal.", action: "Référer en ophtalmologie : chercher une cause de mauvaise vision (cataracte, rétine, nerf optique)." },
  { title: "Hémangiome infantile de la paupière", en: "Periocular infantile haemangioma", clue: "Masse rouge ou bleutée qui grossit les premiers mois et ferme l’œil ou déforme la cornée.", action: "Référer rapidement : risque d’amblyopie ; propranolol oral selon l’équipe." },
  { title: "Traumatisme crânien non accidentel", en: "Abusive head trauma", clue: "Nourrisson somnolent ou irritable : hémorragies rétiniennes nombreuses, dans plusieurs couches.", action: "Urgence : examen dilaté, imagerie ; signalement obligatoire à la DPJ." }
];
