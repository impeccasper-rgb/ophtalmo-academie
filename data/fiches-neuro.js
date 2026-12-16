var G = (typeof window !== 'undefined') ? window : globalThis;
G.OPH = G.OPH || {};

// Module F · Neuro-ophtalmologie. Mêmes champs que les fiches du module D (docs/SCHEMA.md, STYLE-PEDAGO §8–9).
// Sources et doutes : docs/FACTS.md, section J. Mécanismes dessinés : src/figures-neuro.js.
// Renvois sans doublon : A5 « papille-oedeme » et « pupilles-neuro », capsules pupilles et champs visuels du module A, r-oacr (ACG).
G.OPH.fiches = (G.OPH.fiches || []).concat([
{
  id: "n-oedeme-papillaire",
  module: "F",
  order: 1,
  title: "Œdème papillaire et hypertension intracrânienne",
  en: "Papilledema and raised intracranial pressure",
  tags: ["urgent", "highyield", "piege"],
  oneLiner: "Deux papilles gonflées : pression intracrânienne élevée jusqu’à preuve du contraire ; tension artérielle, puis imagerie cérébrale le jour même.",
  definition: "La pression intracrânienne élevée gonfle les deux papilles. Une masse ou une thrombose veineuse cérébrale doit être éliminée le jour même.",
  anatomy: {
    text: "Le nerf optique baigne dans le liquide cérébrospinal (LCR) : sa gaine prolonge les méninges jusqu’à l’arrière du globe. Quand la pression du LCR monte, elle comprime le nerf et bloque le transport dans les axones à la lame criblée : la papille gonfle. Au sens strict, l’œdème papillaire (papilledema) est ce gonflement par hypertension intracrânienne (HTIC)."
  },
  causal: {
    title: "De la pression du LCR à la papille gonflée",
    steps: [
      { label: "Pression intracrânienne élevée", detail: "Masse, thrombose veineuse cérébrale, hydrocéphalie, méningite ; sinon HTIC idiopathique.", kind: "cause" },
      { label: "Gaine du nerf sous pression", detail: "Le LCR sous pression distend la gaine du nerf optique jusqu’au globe.", kind: "mecanisme" },
      { label: "Transport axonal bloqué", detail: "À la lame criblée, le flux dans les axones s’arrête : les fibres gonflent.", kind: "mecanisme" },
      { label: "Deux papilles gonflées", detail: "Bords flous, vaisseaux voilés au bord, hémorragies en flammèches ; acuité longtemps normale.", kind: "signe" },
      { label: "Atrophie optique", detail: "Sans traitement, les axones meurent : le champ se rétrécit, puis la vision centrale tombe.", kind: "complication" }
    ],
    levers: [
      { at: 0, label: "Imagerie le jour même", detail: "IRM avec veinographie (sinon TDM avec veinographie), avant toute ponction : masse, thrombose, hydrocéphalie." },
      { at: 1, label: "Ponction lombaire ensuite", detail: "Pression d’ouverture en décubitus latéral et analyse du LCR, seulement après l’imagerie." },
      { at: 4, label: "Protéger le nerf", detail: "HTIC idiopathique : perte de poids et acétazolamide ; perte visuelle rapide : chirurgie en urgence." }
    ]
  },
  risk: [
    "HTIC idiopathique : femme en âge de procréer, obésité ou prise de poids récente",
    "Médicaments : tétracyclines (minocycline, doxycycline), isotrétinoïne et vitamine A, lithium, arrêt des corticostéroïdes",
    "Thrombose veineuse cérébrale : grossesse, post-partum, contraception hormonale, thrombophilie",
    "Tumeur cérébrale, hydrocéphalie, méningite"
  ],
  presentation: [
    "Céphalée pire couché ou au réveil, nausées",
    "Obscurcissements visuels transitoires : la vision s’éteint quelques secondes en se levant ou en se penchant",
    "Acouphène pulsatile (« battement » dans l’oreille)",
    "Diplopie horizontale (paralysie du VI, nerf abducens)",
    "Acuité souvent normale au début"
  ],
  exam: {
    signs: [
      { sign: "Deux papilles gonflées, vaisseaux voilés au bord", why: "Le signe le plus fiable d’un vrai œdème : les fibres gonflées cachent les vaisseaux qui franchissent le bord." },
      { sign: "Hémorragies en flammèches, nodules cotonneux, veines engorgées", why: "Œdème actif ; absents dans le pseudo-œdème des drusen." },
      { sign: "Pouls veineux spontané", why: "Présent, il rend une HTIC peu probable ; absent chez 10 à 20 % des gens normaux." },
      { sign: "Tache aveugle agrandie au champ visuel", why: "Premier déficit ; puis rétrécissement périphérique, souvent nasal inférieur." },
      { sign: "Abduction limitée (paralysie du VI)", why: "Faux signe de localisation : il traduit la pression, pas le siège de la cause." }
    ],
    tests: [
      { test: "Tension artérielle", when: "Immédiatement, devant deux papilles gonflées", read: "180/120 mm Hg ou plus : urgence hypertensive, pas une HTIC." },
      { test: "IRM cérébrale avec veinographie (sinon TDM avec veinographie)", when: "Le jour même, à l’urgence", read: "Masse, hydrocéphalie, thrombose ; HTIC idiopathique : selle turcique vide, gaines distendues, sinus transverses rétrécis." },
      { test: "Ponction lombaire", when: "Après l’imagerie, si elle n’a pas montré de masse", read: "Pression d’ouverture d’au moins 25 cm d’eau chez l’adulte (28 chez l’enfant) avec LCR normal : HTIC idiopathique." },
      { test: "Champ visuel automatisé, OCT de la papille", when: "Au diagnostic, puis à chaque visite", read: "Mesurent la gravité et guident le traitement ; l’acuité baisse trop tard pour servir d’alarme." },
      { test: "Échographie B, autofluorescence, OCT", when: "Si un pseudo-œdème (drusen) est possible", read: "Drusen calcifiés : très échogènes, encore visibles à gain bas." }
    ]
  },
  ddx: [
    { dx: "Drusen papillaires (pseudo-œdème)", clue: "Papille bosselée, vaisseaux nets, sans hémorragie ; confirmés à l’échographie B ou à l’autofluorescence." },
    { dx: "Neuropathie optique ischémique antérieure", clue: "Un seul œil, perte de vision brutale, DPAR : fiche NOIA." },
    { dx: "Névrite optique avec papille gonflée", clue: "Un œil, douleur aux mouvements, DPAR, couleurs ternes." },
    { dx: "Rétinopathie hypertensive maligne", clue: "TA très élevée, exsudats, nodules cotonneux : urgence hypertensive." },
    { dx: "Papille petite et pleine (hypermétropie)", clue: "Aspect congénital stable, vaisseaux nets, sans signe d’œdème actif." }
  ],
  redFlags: [
    "Deux papilles gonflées : TA, puis imagerie cérébrale immédiatement",
    "Céphalée avec vomissements, fièvre ou déficit neurologique : urgence immédiate",
    "Vision ou champ visuel qui baisse : risque de cécité, neuro-ophtalmologie immédiatement"
  ],
  cat: {
    vignette: "Femme de 28 ans, IMC 36 : céphalées matinales depuis 1 mois, vision qui s’éteint en se levant. Deux papilles gonflées.",
    algo: [
      { q: "Vaisseaux voilés au bord des papilles ?", yes: "", yesGo: 1, no: "Pseudo-œdème possible : confirmer les drusen (échographie B)." },
      { q: "TA à 180/120 mm Hg ou plus ?", yes: { t: "Urgence hypertensive : urgence immédiatement.", urgent: true }, no: { t: "Imagerie cérébrale le jour même, avant toute ponction.", urgent: true }, noGo: 2 },
      { q: "Masse, thrombose ou hydrocéphalie ?", yes: { t: "Traiter la cause : neurochirurgie ou anticoagulation.", urgent: true }, no: "Ponction lombaire : pression d’ouverture, LCR.", noGo: 3 },
      { q: "Pression d’au moins 25 cm d’eau, LCR normal ?", yes: "HTIC idiopathique : perte de poids, acétazolamide.", yesGo: 4, no: "Autre cause à chercher : neuro-ophtalmologie." },
      { q: "Vision ou champ qui chute vite ?", yes: { t: "Forme fulminante : chirurgie en urgence.", urgent: true }, no: "Suivi rapproché : champ visuel et OCT." }
    ],
    phases: [
      { phase: "medical", items: ["HTIC idiopathique : perte de poids de 5 à 10 % ; acétazolamide 500 mg 2 f.p.j., augmenté selon la tolérance (jusqu’à 4 g/j dans l’essai IIHTT)", "Arrêter le médicament en cause (tétracycline, isotrétinoïne, vitamine A)", "Thrombose veineuse cérébrale : anticoagulation, avec la neurologie"] },
      { phase: "chirurgie", items: ["Perte visuelle rapide ou malgré le traitement : dérivation du LCR, fenestration de la gaine du nerf optique ou stent du sinus veineux"] },
      { phase: "suivi", items: ["Champ visuel et OCT à chaque visite ; l’acuité baisse tard", "Grossesse : l’acétazolamide se discute avec l’obstétrique ; la perte de poids est reportée"] }
    ],
    local: "Au Québec, l’optométriste ou le médecin qui voit deux papilles gonflées dirige le patient vers l’urgence d’un hôpital le jour même, pour l’imagerie. La neuro-ophtalmologie se trouve surtout dans les centres universitaires."
  },
  treatments: [
    { name: "Perte de poids", how: "Perte de 5 à 10 % du poids : programme encadré, parfois chirurgie bariatrique.", why: "HTIC idiopathique avec surpoids : agit sur la cause.", pros: "Peut mener à la rémission.", cons: "Lente : ne protège pas seule une vision menacée.", cx: "Rechute si le poids revient." },
    { name: "Acétazolamide", how: "Inhibiteur de l’anhydrase carbonique : le LCR est moins produit. 500 mg 2 f.p.j. au départ, augmenté selon la tolérance.", why: "HTIC idiopathique avec atteinte visuelle.", pros: "Avec la perte de poids, améliore le champ visuel (essai IIHTT).", cons: "Fourmillements, fatigue, goût métallique des boissons gazeuses.", cx: "Calculs rénaux, acidose métabolique.", pitfall: "Ne remplace jamais l’imagerie : on traite une HTIC idiopathique prouvée." },
    { name: "Chirurgie : dérivation, fenestration, stent veineux", how: "Dérivation du LCR, fenestration de la gaine du nerf optique ou stent d’un sinus transverse rétréci.", why: "Perte visuelle rapide (forme fulminante) ou qui progresse malgré le traitement.", pros: "Protège vite la vision.", cons: "Interventions de centre spécialisé.", cx: "Obstruction ou infection de la dérivation ; thrombose du stent." }
  ],
  pearls: [
    { q: "Acuité 6/6 et deux papilles gonflées : tu rassures ?", a: "Non. Dans l’HTIC, l’acuité reste normale jusqu’à un stade avancé ; la perte commence en périphérie (tache aveugle agrandie, champ nasal inférieur). Le champ visuel et l’OCT mesurent la gravité." },
    { q: "Pourquoi l’imagerie avant la ponction lombaire ?", a: "Retirer du LCR devant une masse ou une hydrocéphalie obstructive peut provoquer un engagement cérébral. L’imagerie cherche aussi une thrombose veineuse cérébrale, qui se traite par anticoagulation." },
    { q: "Diplopie horizontale avec HTIC : la lésion est-elle dans le tronc cérébral ?", a: "Pas forcément. Le VI a un long trajet et s’étire quand la pression monte : c’est un faux signe de localisation, qui régresse quand la pression baisse." }
  ],
  mnemonic: { title: "Deux papilles gonflées : « TA, image, ponction »", text: "**TA** d’abord (hypertension maligne), **image** le jour même (masse, thrombose), **ponction** seulement après." },
  sources: [
    "Friedman DI, Liu GT, Digre KB. Revised diagnostic criteria for the pseudotumor cerebri syndrome in adults and children. Neurology 2013;81:1159-65",
    "NORDIC IIH Study Group (IIHTT). Acetazolamide in idiopathic intracranial hypertension and mild visual loss. JAMA 2014;311:1641-51",
    "Mollan SP et al. Idiopathic intracranial hypertension: consensus guidelines on management. J Neurol Neurosurg Psychiatry 2018;89:1088-100",
    "EyeWiki : Papilledema ; Idiopathic Intracranial Hypertension. StatPearls : Papilledema"
  ],
  treatment: {
    delai: "immediat",
    first: [
      "**Toi** : TA, acuité, champ au doigt, mouvements des yeux ; chercher céphalée, obscurcissements, acouphène pulsatile. Imagerie le jour même, jamais de ponction avant.",
      "**Neurologie et ophtalmologie** : ponction lombaire après l’imagerie ; HTIC idiopathique : perte de poids, acétazolamide, champ visuel suivi."
    ],
    refer: "Référer à l’urgence : immédiatement, pour l’imagerie cérébrale qui cherche une masse ou une thrombose avant toute ponction ; la neuro-ophtalmologie suit ensuite la vision.",
    pitfall: [
      "**Ponction lombaire avant l’imagerie** : risque d’engagement s’il y a une masse.",
      "**Acuité normale** prise pour un bon signe : le champ visuel baisse d’abord, sans bruit."
    ],
    qc: ["L’optométriste ou le médecin dirige vers l’urgence le jour même, pas vers une clinique externe."]
  }
},
{
  id: "n-noia",
  module: "F",
  order: 2,
  title: "Neuropathie optique ischémique antérieure (NOIA)",
  en: "Anterior ischemic optic neuropathy (AION)",
  tags: ["urgent", "highyield", "piege"],
  oneLiner: "Perte de vision brutale, indolore, papille gonflée : dès 50 ans, VS, CRP et plaquettes, puis corticostéroïdes le jour même si l’artérite est suspectée.",
  definition: "Un infarctus de la tête du nerf optique gonfle la papille et coupe la vision d’un œil. Dès 50 ans, l’artérite à cellules géantes est la cause à éliminer d’abord.",
  anatomy: {
    text: "La tête du nerf optique est nourrie par les artères ciliaires postérieures courtes, branches de l’artère ophtalmique, et non par l’artère centrale de la rétine. Une papille petite et pleine, sans excavation (« disc at risk »), entasse les fibres dans un canal étroit : l’œdème ischémique s’y comprime lui-même. Dans l’artérite à cellules géantes (ACG), l’inflammation bouche ces artères ciliaires."
  },
  causal: {
    title: "De la papille à l’étroit à l’œil qui ne voit plus",
    steps: [
      { label: "Papille petite et pleine", detail: "Fibres entassées dans un canal étroit : le terrain de la forme non artéritique.", kind: "cause" },
      { label: "Perfusion qui chute", detail: "Hypotension nocturne, apnée du sommeil, diabète ; dans l’ACG, artères ciliaires bouchées par l’inflammation.", kind: "mecanisme" },
      { label: "Infarctus, papille gonflée", detail: "Le nerf gonfle, souvent dans un secteur ; l’œdème comprime les fibres voisines.", kind: "mecanisme" },
      { label: "Champ altitudinal, DPAR", detail: "Moitié du champ perdue, souvent l’inférieure, souvent au réveil ; DPAR du côté atteint.", kind: "signe" },
      { label: "ACG : l’autre œil menacé", detail: "Sans corticostéroïdes, l’artérite peut atteindre l’autre œil en quelques jours.", kind: "complication" }
    ],
    levers: [
      { at: 4, label: "Corticostéroïdes le jour même", detail: "ACG suspectée : VS, CRP et plaquettes prélevées, puis corticostéroïdes sans attendre la biopsie." },
      { at: 1, label: "Facteurs vasculaires", detail: "Forme non artéritique : dépister l’apnée du sommeil, équilibrer le diabète et la TA." },
      { at: 2, label: "Aucun traitement prouvé", detail: "Forme non artéritique : ni la chirurgie du nerf ni les corticostéroïdes n’ont prouvé qu’ils rendaient la vision." }
    ]
  },
  risk: [
    "ACG : 50 ans ou plus (surtout après 70 ans), femme, pseudopolyarthrite rhizomélique",
    "Forme non artéritique : papille petite et pleine, hypertension, diabète, apnée du sommeil",
    "Hypotension (nocturne, chirurgie, hémorragie) ; amiodarone, inhibiteurs de la PDE5",
    "Sémaglutide : effet indésirable très rare reconnu par l’Agence européenne des médicaments (2025)"
  ],
  presentation: [
    "Perte de vision brutale, indolore, d’un œil, souvent au réveil",
    "Une moitié du champ perdue, le plus souvent l’inférieure",
    "ACG : céphalée temporale, douleur de la mâchoire en mâchant, cuir chevelu sensible, fièvre, perte de poids, douleurs des épaules",
    "ACG : vision voilée quelques minutes (amaurose fugace) ou diplopie avant la perte"
  ],
  exam: {
    signs: [
      { sign: "DPAR du côté atteint", why: "Atteinte du nerf optique, confirmée au chevet sans instrument." },
      { sign: "Papille gonflée dans un secteur, hémorragie en flammèche", why: "Aspect habituel de la forme non artéritique : œdème plutôt hyperémique." },
      { sign: "Papille pâle et gonflée, « blanc crayeux »", why: "Évoque fortement l’ACG : corticostéroïdes le jour même." },
      { sign: "Autre papille petite, sans excavation", why: "Terrain de la forme non artéritique ; s’il manque après 50 ans, penser encore plus à l’ACG." },
      { sign: "Artère temporale indurée, douloureuse, sans pouls", why: "ACG ; une artère normale ne l’élimine pas." }
    ],
    tests: [
      { test: "VS, CRP, formule sanguine (plaquettes)", when: "Immédiatement, dès 50 ans", read: "Élevées, ou plaquettes hautes : ACG probable ; une VS normale ne l’exclut pas." },
      { test: "Biopsie de l’artère temporale (ou échographie : signe du halo)", when: "Dans les 2 semaines suivant le début des corticostéroïdes", read: "Artérite granulomateuse ; une biopsie négative n’écarte pas une ACG très probable." },
      { test: "Champ visuel automatisé", when: "Au diagnostic, par l’ophtalmologiste", read: "Déficit altitudinal ou arciforme ; base du suivi." },
      { test: "IRM des orbites avec gadolinium", when: "Tableau atypique : douleur, jeune âge, aggravation après 2 semaines", read: "Cherche une névrite, une compression ou une infiltration du nerf." }
    ]
  },
  ddx: [
    { dx: "Névrite optique", clue: "Plus jeune, douleur aux mouvements des yeux, récupération en quelques semaines." },
    { dx: "Occlusion de l’artère centrale de la rétine", clue: "Rétine blanche, tache rouge cerise ; même urgence d’ACG : fiche OACR." },
    { dx: "Œdème papillaire (HTIC)", clue: "Deux papilles gonflées, acuité conservée : fiche œdème papillaire." },
    { dx: "Neuropathie optique compressive", clue: "Perte lente et progressive, papille souvent normale puis pâle : imagerie." }
  ],
  redFlags: [
    "50 ans ou plus : VS, CRP, plaquettes immédiatement ; corticostéroïdes dès que l’ACG est suspectée",
    "Papille pâle et gonflée, céphalée, douleur de la mâchoire : ACG jusqu’à preuve du contraire",
    "Perte de vision brutale d’un œil : ophtalmologiste immédiatement"
  ],
  cat: {
    vignette: "Femme de 76 ans : vision de l’œil droit perdue au réveil, céphalée temporale et douleur en mâchant depuis 3 semaines.",
    algo: [
      { q: "Perte de vision d’un œil, papille gonflée ?", yes: "", yesGo: 1, no: "Papille normale : névrite, OACR ou compression à chercher." },
      { q: "50 ans ou plus ?", yes: { t: "VS, CRP, plaquettes immédiatement.", urgent: true }, yesGo: 2, no: "Plus jeune : névrite optique d’abord ; IRM." },
      { q: "Symptômes d’ACG, papille pâle ou VS/CRP élevées ?", yes: { t: "ACG : méthylprednisolone IV, puis prednisone ; biopsie en 2 semaines.", urgent: true }, no: "NOIA non artéritique probable.", noGo: 3 },
      { q: "Apnée, diabète ou hypertension mal contrôlés ?", yes: "Traiter avec le médecin de famille ; dépister l’apnée.", no: "Suivi : champ visuel, autre œil." }
    ],
    phases: [
      { phase: "medical", items: ["50 ans ou plus : VS, CRP, plaquettes ; ACG avec perte visuelle : méthylprednisolone IV 250–1000 mg/j jusqu’à 3 jours, puis prednisone 40–60 mg/j (EULAR 2018)", "Forme non artéritique : aucun traitement n’a prouvé qu’il rendait la vision ; dépister l’apnée du sommeil, équilibrer le diabète et la TA"] },
      { phase: "suivi", items: ["ACG : rhumatologie ; corticostéroïdes diminués sur des mois, protection osseuse ; tocilizumab pour épargner les corticostéroïdes", "Forme non artéritique : environ 4 patients sur 10 regagnent au moins 3 lignes en 6 mois ; l’autre œil est atteint chez environ 15 % en 5 ans"] }
    ],
    local: "Au Québec, VS, CRP et formule sanguine se demandent à l’urgence le jour même. La biopsie de l’artère temporale se fait en chirurgie, selon l’hôpital ; elle ne retarde jamais les corticostéroïdes."
  },
  treatments: [
    { name: "Corticostéroïdes à haute dose (ACG)", how: "Méthylprednisolone IV 250–1000 mg/j jusqu’à 3 jours si perte visuelle, puis prednisone 40–60 mg/j, diminuée sur des mois.", why: "ACG suspectée ou prouvée.", pros: "Protège l’autre œil.", cons: "Glycémie, humeur, sommeil, infections.", cx: "Ostéoporose, diabète, cataracte, glaucome cortisonique.", pitfall: "Attendre la biopsie pour commencer." },
    { name: "Tocilizumab (ACG)", how: "Anti-IL-6 sous-cutané chaque semaine, prescrit par la rhumatologie.", why: "ACG : épargner les corticostéroïdes, prévenir les rechutes.", pros: "Plus de rémissions soutenues, moins de corticostéroïdes (essai GiACTA).", cons: "Coût ; masque la CRP pendant le suivi.", cx: "Infections ; perforation digestive, rare." },
    { name: "Prise en charge vasculaire (forme non artéritique)", how: "Dépister et traiter l’apnée du sommeil ; équilibrer le diabète et la TA, avec le médecin de famille.", why: "NOIA non artéritique.", pros: "Réduit les facteurs de risque, peut-être pour l’autre œil.", cons: "Ne rend pas la vision perdue.", cx: "Hypotension si la TA est trop abaissée, surtout le soir." }
  ],
  pearls: [
    { q: "Pourquoi les corticostéroïdes avant la biopsie ?", a: "Sans traitement, l’ACG peut atteindre l’autre œil en quelques jours. La biopsie reste interprétable plusieurs semaines après le début des corticostéroïdes : on la fait dans les 2 semaines." },
    { q: "VS normale à 78 ans avec douleur de la mâchoire en mâchant : tu écartes l’ACG ?", a: "Non. Une minorité de patients atteints ont une VS normale ; la CRP est plus sensible et les symptômes priment. Claudication de la mâchoire et papille pâle et gonflée : corticostéroïdes le jour même." },
    { q: "Pourquoi regarder l’autre papille ?", a: "Une papille petite et pleine, sans excavation, est le terrain de la forme non artéritique. Si ce terrain manque chez un patient de plus de 50 ans, l’ACG devient encore plus probable." }
  ],
  mnemonic: { title: "NOIA après 50 ans : « Sang, stéroïdes, biopsie »", text: "**Sang** (VS, CRP, plaquettes) le jour même, **stéroïdes** dès la suspicion, **biopsie** dans les 2 semaines : jamais dans l’ordre inverse." },
  sources: [
    "Hellmich B et al. 2018 update of the EULAR recommendations for the management of large vessel vasculitis. Ann Rheum Dis 2020;79:19-30",
    "Ischemic Optic Neuropathy Decompression Trial Research Group. JAMA 1995;273:625-32",
    "Stone JH et al. Trial of tocilizumab in giant-cell arteritis (GiACTA). N Engl J Med 2017;377:317-28",
    "EyeWiki : Arteritic and Non-Arteritic Anterior Ischemic Optic Neuropathy. StatPearls : Giant Cell Arteritis"
  ],
  treatment: {
    delai: "immediat",
    first: [
      "**Toi, maintenant** : acuité, DPAR, symptômes d’ACG ; dès 50 ans, VS, CRP, plaquettes le jour même. ACG suspectée : corticostéroïdes sans attendre.",
      "**Ophtalmologiste et rhumatologie** : ACG avec perte visuelle : méthylprednisolone IV en premier, puis prednisone ; biopsie ou échographie temporale."
    ],
    refer: "Référer en ophtalmologie : immédiatement, car dès 50 ans l’ACG doit être traitée avant d’atteindre l’autre œil.",
    pitfall: [
      "**Corticostéroïdes reportés** jusqu’à la biopsie quand l’ACG est suspectée : l’autre œil peut être perdu.",
      "**VS normale** prise pour une exclusion : CRP, plaquettes et symptômes comptent autant."
    ],
    qc: ["Biopsie temporale dans les 2 semaines suivant le début des corticostéroïdes."]
  }
},
{
  id: "n-paralysies",
  module: "F",
  order: 3,
  title: "Paralysies du III, du IV et du VI",
  en: "Third, fourth and sixth nerve palsies",
  tags: ["urgent", "highyield", "piege"],
  voir: { sim: "pupilles", cas: "iii-od" },
  oneLiner: "Ptosis et pupille dilatée avec diplopie : anévrisme jusqu’à preuve du contraire, angio-TDM le jour même. IV : tête penchée ; VI : chercher une HTIC.",
  definition: "Un nerf des muscles de l’œil atteint fait voir double. III avec pupille dilatée : anévrisme jusqu’à preuve du contraire.",
  compare: {
    title: "Regard de face : normal ou paralysie ?",
    normal: { figure: { type: "neuro", cas: "regard-normal" }, caption: "Regard de face normal" },
    patho: { figure: { type: "neuro", cas: "iii-od" }, caption: "Œil droit à comparer",
      reveal: [
        "Paupière droite tombée (ptosis) : le releveur est paralysé.",
        "Œil droit en bas et en dehors : seuls le droit latéral (VI) et l’oblique supérieur (IV) tirent encore.",
        "Pupille droite dilatée : le III est comprimé ; anévrisme jusqu’à preuve du contraire, angio-TDM le jour même."
      ] }
  },
  anatomy: {
    text: "Le III (nerf oculomoteur) commande quatre muscles de l’œil, le releveur de la paupière et, par des fibres qui courent à sa surface, la constriction de la pupille. Il passe près de l’artère communicante postérieure, où naissent des anévrismes. Le IV (trochléaire) commande l’oblique supérieur, qui abaisse l’œil tourné en dedans. Le VI (abducens) commande le droit latéral, qui porte l’œil en dehors ; son long trajet à la base du crâne le rend sensible à l’HTIC."
  },
  causal: {
    title: "Du nerf à la diplopie",
    steps: [
      { label: "Fibres de la pupille en surface", detail: "Dans le III, les fibres qui contractent la pupille courent à la périphérie du nerf.", kind: "cause" },
      { label: "Anévrisme : pupille dilatée", detail: "Un anévrisme de la communicante postérieure comprime le nerf par dehors : la pupille se dilate tôt.", kind: "mecanisme" },
      { label: "Diabète : pupille épargnée", detail: "L’ischémie des petits vaisseaux touche le cœur du nerf et épargne souvent la pupille ; l’imagerie vasculaire reste la règle.", kind: "mecanisme" },
      { label: "IV : œil plus haut, tête penchée", detail: "Diplopie verticale, pire en regardant en bas et du côté opposé ; la tête penche du côté sain.", kind: "signe" },
      { label: "VI : abduction perdue, penser HTIC", detail: "Ésotropie pire de loin et du côté atteint ; un VI peut traduire une HTIC.", kind: "signe" }
    ],
    levers: [
      { at: 1, label: "Angio-TDM le jour même", detail: "Tout III récent : angio-TDM ou angio-IRM le jour même, immédiatement si pupille atteinte ou céphalée ; puis neurochirurgie ou embolisation." },
      { at: 2, label: "Terrain vasculaire, IRM", detail: "IV ou VI isolé chez un patient vasculaire : glycémie, TA, IRM ; récupération attendue en 3 mois." },
      { at: 4, label: "Fond d’œil devant un VI", detail: "Chercher un œdème papillaire : un VI peut être le premier signe d’une HTIC." }
    ]
  },
  risk: [
    "Anévrisme : céphalée, tabac, hypertension, polykystose rénale, antécédent familial",
    "Microangiopathie : 50 ans ou plus, diabète, hypertension, dyslipidémie",
    "Traumatisme crânien, même mineur : le IV est le plus vulnérable",
    "HTIC, tumeur, inflammation, infection ; après 50 ans, l’artérite à cellules géantes"
  ],
  presentation: [
    "Diplopie binoculaire : elle disparaît quand on cache un œil",
    "III : paupière qui tombe, œil en bas et en dehors, parfois pupille dilatée et céphalée",
    "IV : diplopie verticale ou oblique, pire en lisant ou en descendant l’escalier ; tête inclinée",
    "VI : diplopie horizontale pire de loin et du côté atteint"
  ],
  exam: {
    signs: [
      { sign: "Pupille dilatée, peu réactive, du côté du III", why: "Compression : anévrisme jusqu’à preuve du contraire, angio-TDM immédiatement." },
      { sign: "Ptosis, œil en bas et en dehors, adduction et élévation limitées", why: "Tout III récent, même à pupille normale : imagerie vasculaire le jour même." },
      { sign: "Hypertropie qui augmente en regard opposé et tête penchée du même côté", why: "Paralysie du IV (test en 3 étapes de Parks-Bielschowsky)." },
      { sign: "Abduction limitée, ésotropie pire de loin", why: "Paralysie du VI ; regarder le fond d’œil à la recherche d’un œdème papillaire." },
      { sign: "Plusieurs nerfs atteints, ptosis qui varie", why: "Sinus caverneux ou apex de l’orbite ; ptosis variable : myasthénie." }
    ],
    tests: [
      { test: "Angio-TDM (ou angio-IRM) cérébrale", when: "Tout III récent : le jour même ; immédiatement si pupille atteinte ou céphalée", read: "Anévrisme de la communicante postérieure : neurochirurgie ou embolisation en urgence." },
      { test: "IRM cérébrale avec gadolinium", when: "Paralysie sans cause claire, patient jeune, plusieurs nerfs, aggravation", read: "Tumeur, inflammation, démyélinisation, atteinte du sinus caverneux." },
      { test: "Glycémie, HbA1c, TA ; dès 50 ans, VS et CRP", when: "Le jour même", read: "Terrain microvasculaire ; l’ACG peut aussi donner une diplopie." },
      { test: "Fond d’œil", when: "Devant toute paralysie du VI", read: "Œdème papillaire : HTIC, imagerie le jour même." }
    ]
  },
  ddx: [
    { dx: "Myasthénie", clue: "Ptosis et diplopie qui varient dans la journée ; pupille toujours normale." },
    { dx: "Orbitopathie thyroïdienne", clue: "Muscle épaissi et raide (souvent le droit inférieur), rétraction de la paupière, exophtalmie." },
    { dx: "Strabisme ancien qui décompense", clue: "Vieilles photos avec la tête penchée (IV congénital), grande amplitude de fusion verticale." },
    { dx: "Fracture du plancher de l’orbite", clue: "Traumatisme, élévation limitée, joue engourdie : module Urgences." },
    { dx: "Diplopie monoculaire", clue: "Persiste en cachant l’autre œil : cause optique (cataracte, astigmatisme, sécheresse)." }
  ],
  redFlags: [
    "Tout III récent : angio-TDM ou angio-IRM le jour même ; immédiatement si pupille dilatée ou céphalée",
    "Plusieurs nerfs atteints, déficit neurologique ou œdème papillaire : imagerie immédiatement",
    "50 ans ou plus, céphalée ou douleur de la mâchoire : VS, CRP, plaquettes (ACG)"
  ],
  cat: {
    vignette: "Femme de 52 ans : céphalée intense depuis hier, paupière droite tombée, vision double. Pupille droite dilatée.",
    algo: [
      { q: "La diplopie disparaît-elle en cachant un œil ?", yes: "", yesGo: 1, no: "Diplopie monoculaire : cause optique, examen de routine." },
      { q: "Paralysie du III : ptosis, œil en dehors ?", yes: "", yesGo: 2, no: "", noGo: 3 },
      { q: "Pupille atteinte ou céphalée ?", yes: { t: "Anévrisme possible : angio-TDM immédiatement.", urgent: true }, no: { t: "Angio-TDM ou angio-IRM le jour même ; normale : suivi microvasculaire.", urgent: true } },
      { q: "Plusieurs nerfs, déficit neurologique, œdème papillaire ?", yes: { t: "Imagerie cérébrale immédiatement.", urgent: true }, no: "", noGo: 4 },
      { q: "50 ans ou plus, diabète ou hypertension ?", yes: "IV ou VI isolé : VS, CRP, IRM ; récupération attendue en 3 mois.", no: "Plus jeune, sans terrain : IRM cérébrale rapide." }
    ],
    phases: [
      { phase: "medical", items: ["Anévrisme : embolisation ou clip en neurochirurgie, en urgence", "Microvasculaire : glycémie, TA, lipides ; aspirine selon le risque cardiovasculaire", "Diplopie : cacher un œil (cache, verre dépoli) en attendant la récupération"] },
      { phase: "chirurgie", items: ["Diplopie stable depuis 6 mois : prismes, toxine botulinique ou chirurgie du strabisme"] },
      { phase: "suivi", items: ["Revoir l’évolution ; pas de récupération à 3 mois, nouveau signe ou aggravation : IRM"] }
    ],
    local: "Au Québec, l’angio-TDM se fait à l’urgence de la plupart des hôpitaux ; la neurochirurgie vasculaire est concentrée dans les centres tertiaires, souvent après transfert."
  },
  treatments: [
    { name: "Traitement de l’anévrisme", how: "Embolisation par voie endovasculaire (spirales) ou clip chirurgical.", why: "III par anévrisme de la communicante postérieure.", pros: "Prévient la rupture ; le III récupère souvent en partie.", cons: "Centre de neurochirurgie, souvent après transfert.", cx: "AVC, rupture pendant l’intervention." },
    { name: "Prise en charge microvasculaire", how: "Équilibrer glycémie, TA et lipides ; cacher un œil pour la diplopie ; revoir l’évolution.", why: "Paralysie isolée chez un patient vasculaire, imagerie sans autre cause.", pros: "Récupération spontanée, le plus souvent en 3 mois.", cons: "Diplopie gênante pendant des semaines.", cx: "Pas de récupération à 3 mois : chercher une autre cause." },
    { name: "Prismes, toxine botulinique, chirurgie", how: "Prismes sur les lunettes ; toxine dans le muscle opposé ; chirurgie des muscles si la déviation est stable depuis 6 mois.", why: "Diplopie qui persiste.", pros: "Rend la vision simple de face.", cons: "Le champ de vision simple reste limité.", cx: "Surcorrection, diplopie résiduelle." }
  ],
  pearls: [
    { q: "Pourquoi la pupille compte-t-elle dans un III ?", a: "Les fibres qui contractent la pupille courent à la surface du nerf. Un anévrisme qui comprime de l’extérieur les touche tôt ; l’ischémie du diabète touche le centre et les épargne souvent. Mais une pupille normale ne suffit pas : tout III récent demande une imagerie vasculaire le jour même." },
    { q: "Hypertropie droite qui augmente en regardant à gauche et en penchant la tête à droite : quel nerf ?", a: "Le IV droit (oblique supérieur droit). Le patient penche la tête à gauche, du côté sain, pour garder la vision simple." },
    { q: "Paralysie du VI chez une jeune femme avec céphalées : premier examen ?", a: "Le fond d’œil. Un œdème papillaire oriente vers une HTIC ; le VI est alors un faux signe de localisation. Imagerie le jour même." }
  ],
  mnemonic: { title: "Diplopie : « Pupille, Penche, Papille »", text: "**Pupille** dilatée : anévrisme ; **Penche** : IV ; **Papille** devant un VI : HTIC." },
  sources: [
    "EyeWiki : Third Nerve Palsy ; Fourth Nerve Palsy ; Sixth Nerve Palsy",
    "Tamhankar MA et al. Isolated third, fourth, and sixth cranial nerve palsies from presumed microvascular versus other causes: a prospective study. Ophthalmology 2013;120:2264-9",
    "StatPearls : Oculomotor Nerve Palsy ; Trochlear Nerve Palsy ; Abducens Nerve Palsy",
    "Biousse V, Newman NJ. Neuro-Ophthalmology Illustrated, 3e éd. Thieme 2019"
  ],
  treatment: {
    delai: "immediat",
    first: [
      "**Toi** : cacher un œil (diplopie binoculaire ?), pupilles, paupières, mouvements des yeux, fond d’œil ; dès 50 ans, VS et CRP. Tout III récent : angio-TDM le jour même, immédiatement si pupille atteinte.",
      "**Urgence, neurologie, ophtalmologie** : angio-TDM ou IRM selon le tableau ; cache ou prisme pour la diplopie."
    ],
    refer: "Référer à l’urgence : immédiatement si III avec pupille atteinte, céphalée ou plusieurs nerfs, car un anévrisme peut se rompre ; tout autre III récent, le jour même pour l’angio-TDM. IV ou VI isolé chez un patient vasculaire : dans les 24 h en ophtalmologie.",
    pitfall: [
      "**Pupille normale** prise pour une garantie : un III à pupille épargnée, surtout partiel, peut cacher un anévrisme.",
      "**Paralysie du VI** sans fond d’œil : l’œdème papillaire d’une HTIC passe inaperçu."
    ],
    qc: ["Neurochirurgie vasculaire dans les centres tertiaires : appeler avant le transfert."]
  }
},
{
  id: "n-nevrite",
  module: "F",
  order: 4,
  title: "Névrite optique",
  en: "Optic neuritis",
  tags: ["urgent", "highyield", "frequent"],
  voir: { sim: "pupilles", cas: "dpar-od" },
  oneLiner: "Baisse de vision d’un œil en quelques jours, douleur aux mouvements, DPAR et rouge délavé : IRM, puis chercher les signes d’une forme atypique.",
  definition: "Une inflammation du nerf optique baisse la vision d’un œil en quelques jours, avec douleur aux mouvements. Elle peut révéler une sclérose en plaques.",
  compare: {
    title: "Lampe passée de l’œil gauche à l’œil droit",
    normal: { figure: { type: "neuro", cas: "lampe-od-normal" }, caption: "Réponse normale" },
    patho: { figure: { type: "neuro", cas: "dpar-od" }, caption: "Réponse à comparer",
      reveal: [
        "La lampe arrive sur l’œil droit et les deux pupilles se dilatent au lieu de rester petites.",
        "C’est un DPAR droit : le nerf optique droit transmet moins de lumière.",
        "Les deux pupilles restent égales : la voie qui les contracte (le III) est intacte."
      ] }
  },
  anatomy: {
    text: "Le nerf optique porte environ 1,2 million d’axones, entourés de myéline derrière la lame criblée. Dans la névrite, l’inflammation démyélinise le nerf : la conduction ralentit puis se bloque. Le plus souvent, l’atteinte est derrière l’œil (rétrobulbaire) et la papille paraît normale. Les fibres de la macula, nombreuses et fines, souffrent le plus : vision centrale et couleurs. Le DPAR est expliqué dans la capsule Pupilles du module A."
  },
  causal: {
    title: "De l’inflammation à l’œil qui voit gris",
    steps: [
      { label: "Myéline enflammée", detail: "Lymphocytes contre la myéline du nerf : sclérose en plaques (SEP), parfois anticorps anti-MOG ou anti-aquaporine 4 (NMO).", kind: "cause" },
      { label: "Gaine tirée : douleur", detail: "Le nerf gonflé tire sur sa gaine, attachée aux muscles de l’œil : douleur aux mouvements.", kind: "mecanisme" },
      { label: "Conduction bloquée", detail: "Les fibres démyélinisées conduisent mal : vision floue, couleurs ternes, surtout le rouge.", kind: "mecanisme" },
      { label: "DPAR, scotome central", detail: "Moins de signal lumineux de cet œil : DPAR ; papille normale dans 2 cas sur 3.", kind: "signe" },
      { label: "Récupération, puis SEP possible", detail: "La vision remonte en quelques semaines ; des lésions à l’IRM prédisent la SEP.", kind: "complication" }
    ],
    levers: [
      { at: 0, label: "IRM avec gadolinium", detail: "Cerveau et orbites : confirme la névrite et cherche des lésions de SEP ; anticorps anti-AQP4 et anti-MOG si atypique." },
      { at: 2, label: "Méthylprednisolone IV", detail: "1 g/j pendant 3 jours, puis prednisone orale : récupération plus rapide, même vision finale (ONTT)." },
      { at: 4, label: "Traitement de fond", detail: "Neurologie : un traitement précoce de la SEP réduit les poussées quand l’IRM montre des lésions." }
    ]
  },
  risk: [
    "Femme de 18 à 45 ans",
    "SEP connue, ou épisode neurologique passé (engourdissement, faiblesse, vertige, vision double)",
    "Formes atypiques : enfant (anti-MOG), ascendance asiatique ou africaine (NMO plus fréquente), infection ou vaccin récents"
  ],
  presentation: [
    "Baisse de vision d’un œil en quelques heures à quelques jours",
    "Douleur derrière l’œil, pire aux mouvements (environ 9 patients sur 10)",
    "Couleurs ternes, surtout le rouge",
    "Vision qui baisse à la chaleur ou à l’effort (phénomène d’Uhthoff)"
  ],
  exam: {
    signs: [
      { sign: "DPAR du côté atteint", why: "Signe objectif d’une atteinte du nerf ; s’il manque, douter (sauf atteinte des deux yeux)." },
      { sign: "Rouge délavé (désaturation du rouge)", why: "Un objet rouge paraît plus pâle de l’œil atteint : test simple au chevet." },
      { sign: "Scotome central ou cæcocentral", why: "Les fibres maculaires sont les plus touchées." },
      { sign: "Papille normale (2 cas sur 3) ou un peu gonflée", why: "Rétrobulbaire le plus souvent ; un gros œdème avec hémorragies ou exsudats est atypique." }
    ],
    tests: [
      { test: "IRM du cerveau et des orbites avec gadolinium", when: "Rapidement, dans les jours qui suivent", read: "Nerf rehaussé ; lésions de la substance blanche : risque de SEP élevé." },
      { test: "Champ visuel, vision des couleurs, OCT", when: "Au diagnostic et au suivi", read: "Scotome central ; l’OCT montre plus tard l’amincissement des fibres." },
      { test: "Anticorps anti-aquaporine 4 et anti-MOG", when: "Forme atypique, bilatérale ou sévère", read: "Positifs : NMO ou maladie anti-MOG ; traitement différent de la SEP." },
      { test: "VS, CRP dès 50 ans ; syphilis, sarcoïdose selon le contexte", when: "Tableau atypique", read: "Cherche une artérite ou une autre cause inflammatoire." }
    ]
  },
  ddx: [
    { dx: "NOIA", clue: "Plus de 50 ans, indolore, au réveil, œdème d’un secteur, déficit altitudinal : fiche NOIA." },
    { dx: "Neuropathie optique compressive", clue: "Perte lente, progressive, sans douleur : IRM." },
    { dx: "Neuropathie optique héréditaire de Leber", clue: "Jeune homme : perte indolore d’un œil, puis de l’autre en quelques semaines." },
    { dx: "Maladie de la macula", clue: "Pas de DPAR franc ; anomalie au fond d’œil ou à l’OCT maculaire." },
    { dx: "Neuropathie toxique ou carentielle", clue: "Les deux yeux, lentement : alcool et tabac, carence en B12, éthambutol, méthanol." }
  ],
  redFlags: [
    "Les deux yeux, perte sévère ou aucune douleur : forme atypique, bilan immédiatement",
    "Vision qui ne remonte pas, ou rechute à l’arrêt des corticostéroïdes : chercher NMO ou anti-MOG",
    "50 ans ou plus : penser NOIA et artérite (VS, CRP)"
  ],
  cat: {
    vignette: "Femme de 27 ans : vision floue de l’œil droit depuis 3 jours, douleur en bougeant l’œil, couleurs ternes. DPAR droit.",
    algo: [
      { q: "Douleur aux mouvements, DPAR, rouge délavé ?", yes: "", yesGo: 1, no: "Autre cause : rétine, NOIA, compression ; ophtalmologie." },
      { q: "Deux yeux, perte sévère ou sans douleur ?", yes: { t: "Forme atypique : IRM et anticorps immédiatement.", urgent: true }, no: "", noGo: 2 },
      { q: "50 ans ou plus ?", yes: "Penser NOIA et artérite : VS, CRP.", no: "Névrite typique : IRM rapide.", noGo: 3 },
      { q: "Perte sévère ou récupération rapide souhaitée ?", yes: "Méthylprednisolone IV 3 jours, puis prednisone orale.", yesGo: 4, no: "Observation : la vision remonte souvent seule.", noGo: 4 },
      { q: "Lésions de la substance blanche à l’IRM ?", yes: "Risque de SEP élevé : neurologie, traitement de fond.", no: "Risque plus faible : suivre la récupération." }
    ],
    phases: [
      { phase: "medical", items: ["Méthylprednisolone IV 1 g/j pendant 3 jours, puis prednisone 1 mg/kg/j pendant 11 jours (ONTT) : récupération plus rapide, même vision à 1 an", "Jamais de prednisone orale seule à 1 mg/kg : plus de récidives dans l’ONTT", "NMO ou anti-MOG : corticostéroïdes IV précoces ; échanges plasmatiques si la vision ne remonte pas"] },
      { phase: "suivi", items: ["Neurologie : IRM et traitement de fond de la SEP si lésions", "Revoir après 3 à 4 semaines : la vision doit remonter, sinon revoir le diagnostic"] }
    ],
    local: "Au Québec, l’IRM rapide passe souvent par l’urgence ou la neurologie ; les cliniques de SEP sont dans les centres universitaires."
  },
  treatments: [
    { name: "Méthylprednisolone IV, puis prednisone orale", how: "1 g/j IV pendant 3 jours, puis prednisone 1 mg/kg/j pendant 11 jours, diminuée en 4 jours (ONTT).", why: "Perte sévère, œil unique, forme atypique, besoin de récupérer vite.", pros: "Récupération plus rapide.", cons: "Pas de meilleure vision finale.", cx: "Insomnie, humeur, glycémie, brûlures d’estomac.", pitfall: "Prednisone orale seule à 1 mg/kg : plus de récidives." },
    { name: "Observation", how: "Pas de traitement ; revoir après 3 à 4 semaines.", why: "Névrite typique, perte modérée.", pros: "Évite les corticostéroïdes ; la vision remonte seule le plus souvent.", cons: "Récupération plus lente.", cx: "Forme atypique manquée si on ne revoit pas le patient." },
    { name: "Traitement de fond de la SEP", how: "Immunomodulateur choisi par la neurologie (interféron bêta, glatiramère ou autre).", why: "Lésions évocatrices de SEP à l’IRM.", pros: "Moins de poussées ; passage à la SEP retardé (essai CHAMPS).", cons: "Injections ou suivi sanguin.", cx: "Selon le médicament : syndrome grippal, atteinte du foie, infections." }
  ],
  pearls: [
    { q: "Papille normale et baisse de vision d’un œil chez une jeune femme : tu rassures ?", a: "Non. Dans 2 névrites sur 3, l’inflammation est derrière l’œil : la papille paraît normale. Le DPAR et le rouge délavé font le diagnostic au chevet." },
    { q: "Pourquoi éviter la prednisone orale seule à 1 mg/kg ?", a: "Dans l’ONTT, ce schéma n’a pas accéléré la récupération et a augmenté les récidives. On donne soit la méthylprednisolone IV suivie de prednisone, soit rien." },
    { q: "Quels signes font penser à une NMO ou à une maladie anti-MOG ?", a: "Les deux yeux, une perte très sévère, un gros œdème papillaire, aucune récupération après 3 semaines ou une rechute à l’arrêt des corticostéroïdes. On dose les anticorps anti-aquaporine 4 et anti-MOG." }
  ],
  mnemonic: { title: "Névrite typique : « Jeune, Douleur, DPAR »", text: "**Jeune** femme, **douleur** aux mouvements, **DPAR** et rouge délavé : IRM ; signe atypique : anticorps." },
  sources: [
    "Beck RW et al. A randomized, controlled trial of corticosteroids in the treatment of acute optic neuritis (ONTT). N Engl J Med 1992;326:581-8",
    "Optic Neuritis Study Group. Multiple sclerosis risk after optic neuritis: final ONTT follow-up. Arch Neurol 2008;65:727-32",
    "Petzold A et al. Diagnosis and classification of optic neuritis. Lancet Neurol 2022;21:1120-34",
    "EyeWiki : Optic Neuritis. StatPearls : Optic Neuritis"
  ],
  treatment: {
    delai: "24h",
    first: [
      "**Toi** : acuité, DPAR, objet rouge comparé entre les yeux, champ au doigt, fond d’œil. Deux yeux, perte sévère ou aucune douleur : urgence immédiatement.",
      "**Ophtalmologie et neurologie** : IRM avec gadolinium ; méthylprednisolone IV si perte sévère ; bilan de SEP."
    ],
    refer: "Référer en ophtalmologie : dans les 24 h, pour confirmer et lancer l’IRM ; immédiatement si les deux yeux sont atteints, si la perte est sévère ou si un signe est atypique.",
    pitfall: [
      "**Prednisone orale seule à 1 mg/kg** : plus de récidives dans l’ONTT.",
      "**Papille normale** prise pour un examen normal : la névrite est souvent rétrobulbaire."
    ],
    qc: ["IRM rapide souvent par l’urgence ou la neurologie ; cliniques de SEP dans les centres universitaires."]
  }
},
{
  id: "n-horner",
  module: "F",
  order: 5,
  title: "Syndrome de Horner et anisocorie",
  en: "Horner syndrome and anisocoria",
  tags: ["urgent", "highyield", "piege"],
  voir: { sim: "pupilles", cas: "horner-og" },
  oneLiner: "Écart plus grand au noir : la petite pupille est malade (Horner) ; à la lumière, la grande. Horner douloureux : dissection carotidienne.",
  definition: "Une atteinte de la voie sympathique rend une pupille petite et la paupière tombante. Aigu et douloureux : dissection carotidienne jusqu’à preuve du contraire.",
  compare: {
    title: "Les deux pupilles à l’obscurité",
    normal: { figure: { type: "neuro", cas: "pupilles-noir" }, caption: "Pupilles égales à l’obscurité" },
    patho: { figure: { type: "neuro", cas: "horner-og-noir" }, caption: "Pupilles à comparer",
      reveal: [
        "Pupille gauche plus petite : à l’obscurité, elle se dilate mal.",
        "Paupière gauche un peu plus basse (1 à 2 mm).",
        "Petite pupille anormale et ptosis léger : Horner gauche ; douleur du cou ou céphalée = dissection, imagerie immédiatement."
      ] }
  },
  anatomy: {
    text: "La voie sympathique de l’œil compte trois neurones : de l’hypothalamus à la moelle cervicothoracique, puis de la moelle au ganglion cervical supérieur en passant par l’apex du poumon, puis le long de la carotide interne jusqu’à l’orbite. Elle dilate la pupille et relève un peu la paupière (muscle de Müller). Une lésion n’importe où sur ce long trajet donne un Horner : AVC du tronc cérébral, tumeur de l’apex du poumon, dissection de la carotide."
  },
  causal: {
    title: "De la voie coupée à la petite pupille",
    steps: [
      { label: "Trois neurones", detail: "Hypothalamus, moelle et apex du poumon, puis carotide interne jusqu’à l’œil.", kind: "cause" },
      { label: "Carotide disséquée", detail: "Un hématome dans la paroi comprime les fibres sympathiques qui l’entourent.", kind: "mecanisme" },
      { label: "Myosis, plus visible au noir", detail: "Le dilatateur ne travaille plus : la pupille se dilate mal et en retard à l’obscurité.", kind: "signe" },
      { label: "Ptosis de 1 à 2 mm", detail: "Le muscle de Müller ne relève plus la paupière ; la paupière inférieure peut remonter un peu.", kind: "signe" },
      { label: "Dissection : risque d’AVC", detail: "Le caillot dans la paroi peut partir vers le cerveau dans les jours qui suivent.", kind: "complication" }
    ],
    levers: [
      { at: 1, label: "Angio-TDM ou angio-IRM", detail: "Tête et cou, immédiatement si le Horner est aigu ou douloureux : dissection, AVC, masse." },
      { at: 2, label: "Apraclonidine si doute", detail: "La pupille du Horner, hypersensible, se dilate : l’écart s’inverse. Ne retarde jamais l’imagerie." },
      { at: 4, label: "Antithrombotique", detail: "Dissection : antiplaquettaire ou anticoagulant, choisi avec l’équipe AVC." }
    ]
  },
  risk: [
    "Dissection carotidienne : traumatisme ou manipulation du cou, effort, toux violente",
    "Tumeur de l’apex du poumon (Pancoast) : fumeur, douleur de l’épaule",
    "AVC du tronc cérébral (syndrome de Wallenberg)",
    "Chirurgie ou cathéter du cou ou du thorax ; chez l’enfant, neuroblastome"
  ],
  presentation: [
    "Paupière un peu tombante et pupille plus petite d’un côté, souvent remarquées par l’entourage",
    "Dissection : douleur du cou, de la face ou céphalée du même côté, parfois acouphène pulsatile",
    "Signes d’AVC : faiblesse, trouble de la parole, vertige",
    "Peau moins moite d’un côté du visage, selon le niveau de l’atteinte"
  ],
  exam: {
    signs: [
      { sign: "Écart des pupilles plus grand à l’obscurité", why: "La petite pupille se dilate mal : c’est elle qui est anormale." },
      { sign: "Retard de dilatation de la petite pupille", why: "Lumière éteinte, l’écart est plus grand à 5 secondes qu’à 15 secondes : la pupille malade se dilate lentement." },
      { sign: "Ptosis de 1 à 2 mm, du même côté", why: "Muscle de Müller ; un ptosis important oriente plutôt vers un III." },
      { sign: "Réflexe à la lumière conservé, pas de DPAR", why: "La voie qui contracte la pupille et le nerf optique sont intacts." }
    ],
    tests: [
      { test: "Angio-TDM ou angio-IRM tête et cou", when: "Immédiatement si Horner aigu, douloureux ou avec signes neurologiques", read: "Dissection carotidienne, AVC, masse du cou." },
      { test: "Apraclonidine 0,5 % ou 1 % dans les deux yeux", when: "Si le diagnostic de Horner est douteux ; à éviter chez le nourrisson", read: "Après 30 à 60 min, la petite pupille se dilate : écart inversé = Horner." },
      { test: "Imagerie de toute la voie : cerveau, cou, apex du poumon", when: "Horner indolore, récent ou inexpliqué", read: "Tumeur de l’apex, lésion du tronc cérébral ou de la moelle." }
    ]
  },
  ddx: [
    { dx: "Anisocorie physiologique", clue: "Écart de 1 mm ou moins, le même à la lumière et au noir, sans ptosis." },
    { dx: "Paralysie du III", clue: "Grande pupille, écart plus grand à la lumière, avec ptosis et diplopie : fiche paralysies." },
    { dx: "Pupille tonique d’Adie", clue: "Grande pupille qui réagit mal à la lumière, mieux de près ; souvent une femme jeune." },
    { dx: "Mydriase par un médicament", clue: "Grande pupille fixe : gouttes, timbre de scopolamine, inhalateur ; la pilocarpine 1 % ne la contracte pas." },
    { dx: "Myosis par un médicament ou une synéchie", clue: "Pilocarpine, opiacés ; iris collé au cristallin après une uvéite." }
  ],
  redFlags: [
    "Horner avec douleur du cou, de la face ou céphalée : dissection, imagerie immédiatement",
    "Faiblesse, trouble de la parole ou vertige : AVC, urgence immédiatement",
    "Grande pupille avec ptosis ou diplopie : III, anévrisme possible"
  ],
  cat: {
    vignette: "Homme de 44 ans : douleur à gauche du cou depuis 2 jours, paupière gauche tombante, petite pupille gauche.",
    algo: [
      { q: "Écart plus grand à l’obscurité ?", yes: "La petite pupille est anormale : Horner probable.", yesGo: 1, no: "", noGo: 2 },
      { q: "Récent, douloureux ou signes neurologiques ?", yes: { t: "Dissection ou AVC : angio-TDM immédiatement.", urgent: true }, no: "Ancien et indolore : imagerie de toute la voie, cette semaine." },
      { q: "Écart plus grand à la lumière ?", yes: "", yesGo: 3, no: "Écart égal, sans ptosis : anisocorie physiologique." },
      { q: "Ptosis ou diplopie ?", yes: { t: "III : angio-TDM immédiatement (anévrisme).", urgent: true }, no: "Adie ou gouttes : pilocarpine diluée, ophtalmologie." }
    ],
    phases: [
      { phase: "medical", items: ["Dissection : antiplaquettaire ou anticoagulant, avec l’équipe AVC", "Tumeur de l’apex du poumon : bilan et traitement en oncologie thoracique"] },
      { phase: "suivi", items: ["Myosis et ptosis persistent souvent sans gêner ; ptosis gênant : chirurgie de la paupière (module Oculoplastie)"] }
    ],
    local: "Au Québec, l’angio-TDM tête et cou se fait à l’urgence ; une dissection est suivie par l’équipe AVC (neurologie vasculaire)."
  },
  treatments: [
    { name: "Traitement de la dissection", how: "Antiplaquettaire ou anticoagulant pendant quelques mois, choisi par l’équipe AVC.", why: "Dissection carotidienne.", pros: "Réduit le risque d’AVC.", cons: "Risque de saignement.", cx: "Hémorragie, surtout sous anticoagulant." },
    { name: "Traitement de la cause", how: "Tumeur de l’apex : oncologie ; AVC du tronc cérébral : neurologie ; lésion du cou : chirurgie.", why: "Horner d’une autre cause.", pros: "Traite ce qui menace la vie.", cons: "Le Horner persiste souvent.", cx: "Selon la cause." },
    { name: "Chirurgie du ptosis", how: "Raccourcir le muscle de Müller ou l’aponévrose du releveur, une fois la cause stable.", why: "Ptosis gênant.", pros: "Paupières symétriques.", cons: "N’agit pas sur la pupille.", cx: "Asymétrie, correction insuffisante ou excessive." }
  ],
  pearls: [
    { q: "Écart des pupilles plus grand à l’obscurité : quelle pupille est anormale ?", a: "La petite. Au noir, les deux pupilles devraient se dilater ; celle qui reste petite a perdu son innervation sympathique : Horner, ou anisocorie physiologique si l’écart est minime, sans ptosis ni retard de dilatation." },
    { q: "Pourquoi un Horner douloureux est-il une urgence ?", a: "Une dissection de la carotide interne comprime les fibres sympathiques qui l’entourent. Le caillot peut partir vers le cerveau : angio-TDM ou angio-IRM immédiatement, puis traitement antithrombotique." },
    { q: "Grande pupille fixe, sans ptosis ni diplopie, après un timbre contre le mal des transports : que suspectes-tu ?", a: "Une mydriase par la scopolamine (le timbre touché puis l’œil frotté). La pilocarpine 1 % ne la contracte pas, alors qu’elle contracte la pupille d’un III. Sans ptosis ni diplopie, ce n’est pas un III." }
  ],
  mnemonic: { title: "Anisocorie : « Noir, petite ; lumière, grande »", text: "**Noir** : la **petite** est malade (Horner). **Lumière** : la **grande** (III, Adie, gouttes)." },
  sources: [
    "EyeWiki : Horner Syndrome ; Anisocoria. StatPearls : Horner Syndrome",
    "Biousse V et al. Ophthalmologic manifestations of internal carotid artery dissection. Am J Ophthalmol 1998;126:565-77",
    "AAO, Basic and Clinical Science Course, section 5 : Neuro-Ophthalmology, « The Patient With Pupillary Abnormalities »"
  ],
  treatment: {
    delai: "immediat",
    first: [
      "**Toi** : comparer les pupilles à la lumière et au noir, paupières, mouvements des yeux ; chercher douleur du cou, céphalée, signes d’AVC. Horner douloureux : urgence immédiatement.",
      "**Urgence, neurologie, ophtalmologie** : angio-TDM ou angio-IRM tête et cou ; apraclonidine si doute, sans retarder l’imagerie."
    ],
    refer: "Référer à l’urgence : immédiatement si le Horner est aigu, douloureux ou avec signes neurologiques, car une dissection menace d’AVC. Horner ancien et indolore : cette semaine en ophtalmologie, pour l’imagerie de toute la voie.",
    pitfall: [
      "**Test à l’apraclonidine** qui retarde l’imagerie d’un Horner douloureux : il peut être faussement négatif au début.",
      "**Grande pupille** jugée malade alors que l’écart est plus grand au noir : c’est la petite qui est atteinte."
    ],
    qc: ["Angio-TDM tête et cou à l’urgence ; une dissection est suivie par l’équipe AVC."]
  }
},
{
  id: "n-champ-visuel",
  module: "F",
  order: 6,
  title: "Champ visuel : localiser la lésion",
  en: "Visual field defects: localising the lesion",
  tags: ["urgent", "highyield"],
  voir: { sim: "voies-optiques", cas: "chiasma" },
  oneLiner: "Un œil : nerf ; deux tempes : chiasma ; même moitié des deux yeux : derrière le chiasma. Homonyme et brutal : AVC.",
  definition: "Le déficit du champ visuel dit où est la lésion. Un œil : le nerf ; les deux tempes : le chiasma ; la même moitié des deux yeux : le cerveau.",
  compare: {
    title: "Champs visuels des deux yeux",
    normal: { figure: { type: "neuro", cas: "vf-normal" }, caption: "Champs normaux" },
    patho: { figure: { type: "neuro", cas: "vf-bitemporal" }, caption: "Champs à comparer",
      reveal: [
        "Chaque œil a perdu sa moitié temporale : à gauche pour l’œil gauche, à droite pour l’œil droit.",
        "Les deux tempes : la lésion est au chiasma, là où croisent les fibres nasales.",
        "Adénome hypophysaire jusqu’à preuve du contraire : IRM de la selle turcique."
      ] }
  },
  anatomy: {
    text: "Les fibres de la rétine nasale de chaque œil croisent au chiasma ; celles de la rétine temporale restent du même côté. Derrière le chiasma, chaque bandelette, chaque radiation optique et chaque cortex occipital portent donc la moitié opposée du champ des deux yeux. Les fibres de la rétine inférieure passent par le lobe temporal (boucle de Meyer), celles de la rétine supérieure par le lobe pariétal."
  },
  causal: {
    title: "De la lésion au déficit",
    steps: [
      { label: "Fibres nasales croisées", detail: "Au chiasma, les fibres nasales croisent : chaque hémisphère voit la moitié opposée du monde.", kind: "cause" },
      { label: "Nerf optique : un œil", detail: "Avant le chiasma, la lésion ne touche qu’un œil : scotome central ou cécité, DPAR.", kind: "lesion" },
      { label: "Chiasma : les deux tempes", detail: "Adénome hypophysaire : hémianopsie bitemporale, d’abord en haut.", kind: "lesion" },
      { label: "Derrière : même moitié", detail: "Bandelette, radiations ou cortex : hémianopsie homonyme du côté opposé à la lésion.", kind: "lesion" },
      { label: "Occipital : macula épargnée", detail: "AVC de l’artère cérébrale postérieure : déficits identiques aux deux yeux, centre souvent épargné.", kind: "signe" }
    ],
    levers: [
      { at: 2, label: "IRM de la selle turcique", detail: "Hémianopsie bitemporale : IRM et bilan hormonal ; céphalée brutale (apoplexie) : urgence." },
      { at: 3, label: "Bilan d’AVC", detail: "Hémianopsie homonyme brutale : urgence d’un centre de l’AVC, comme tout AVC." },
      { at: 4, label: "Conduite et réadaptation", detail: "Hémianopsie complète : norme de la SAAQ en général non respectée ; balayage, prismes." }
    ]
  },
  risk: [
    "AVC : âge, hypertension, fibrillation auriculaire, diabète, tabac",
    "Adénome hypophysaire : céphalées, troubles hormonaux (galactorrhée, aménorrhée, acromégalie)",
    "Tumeur, traumatisme ou chirurgie du lobe temporal (épilepsie) : boucle de Meyer"
  ],
  presentation: [
    "Se cogne d’un côté, renverse ce qui est posé d’un côté",
    "Lit mal : perd le début ou la fin des lignes",
    "Souvent peu conscient du déficit, surtout s’il est pariétal",
    "Céphalée brutale avec baisse de vision ou diplopie : apoplexie hypophysaire"
  ],
  exam: {
    signs: [
      { sign: "Déficit d’un seul œil", why: "Lésion avant le chiasma : nerf optique (DPAR) ou rétine (visible au fond d’œil)." },
      { sign: "Les deux champs temporaux absents", why: "Chiasma : adénome hypophysaire jusqu’à preuve du contraire." },
      { sign: "Même moitié du champ des deux yeux, arrêtée au méridien vertical", why: "Derrière le chiasma, du côté opposé ; le glaucome, lui, respecte le méridien horizontal." },
      { sign: "Quadrant supérieur ou inférieur des deux yeux", why: "Supérieur : lobe temporal (boucle de Meyer) ; inférieur : lobe pariétal." }
    ],
    tests: [
      { test: "Champ au doigt, œil par œil", when: "À tout patient qui voit mal, lit mal ou se cogne", read: "Repère vite un déficit bitemporal ou homonyme." },
      { test: "Champ visuel automatisé (Humphrey)", when: "Pour confirmer et suivre", read: "Arrêt au méridien vertical : neurologique ; déficits identiques : lésion plus postérieure." },
      { test: "IRM cérébrale (TDM si AVC aigu)", when: "Immédiatement si brutal ; sinon cette semaine", read: "AVC, tumeur, adénome hypophysaire." }
    ]
  },
  ddx: [
    { dx: "Glaucome", clue: "Déficit arciforme qui respecte le méridien horizontal ; papille excavée." },
    { dx: "Maladie de la rétine", clue: "Déficit d’un œil qui correspond à une lésion du fond d’œil (décollement, occlusion)." },
    { dx: "Héminégligence", clue: "Lésion pariétale droite : le patient ignore la gauche même sans déficit du champ." },
    { dx: "Trouble fonctionnel", clue: "Champ en tube qui ne s’élargit pas avec la distance ; examen par ailleurs normal." }
  ],
  redFlags: [
    "Hémianopsie homonyme brutale : AVC, urgence immédiatement",
    "Céphalée brutale avec baisse de vision ou diplopie : apoplexie hypophysaire, urgence immédiatement",
    "Hémianopsie bitemporale : IRM de la selle turcique cette semaine"
  ],
  cat: {
    vignette: "Homme de 71 ans, fibrillation auriculaire : depuis ce matin, se cogne à droite. Champ au doigt : moitié droite absente aux deux yeux.",
    algo: [
      { q: "Déficit d’un seul œil ?", yes: "Nerf optique ou rétine : DPAR, fond d’œil ; fiches NOIA, névrite.", no: "", noGo: 1 },
      { q: "Les deux champs temporaux ?", yes: "", yesGo: 2, no: "", noGo: 3 },
      { q: "Céphalée brutale ou vision qui chute ?", yes: { t: "Apoplexie hypophysaire : urgence immédiatement.", urgent: true }, no: "Chiasma : IRM de la selle cette semaine." },
      { q: "Même moitié du champ des deux yeux ?", yes: "", yesGo: 4, no: "Autre aspect : glaucome, rétine ; champ visuel complet." },
      { q: "Début brutal ?", yes: { t: "AVC : centre de l’AVC immédiatement.", urgent: true }, no: "Tumeur possible : IRM cette semaine." }
    ],
    phases: [
      { phase: "medical", items: ["AVC : thrombolyse ou thrombectomie selon le délai, puis prévention secondaire avec l’équipe AVC", "Adénome hypophysaire : endocrinologie (prolactinome : cabergoline) ; neurochirurgie si le chiasma est comprimé"] },
      { phase: "suivi", items: ["Champ visuel pour suivre la récupération", "Conduite automobile : vérifier la norme de la SAAQ ; réadaptation visuelle (balayage, prismes)"] }
    ],
    local: "Au Québec, une hémianopsie homonyme complète ne respecte en général pas les normes de la SAAQ pour conduire : le médecin en informe le patient."
  },
  treatments: [
    { name: "Traitement de l’AVC", how: "Thrombolyse ou thrombectomie si le patient arrive tôt ; puis antithrombotique, statine et TA, avec l’équipe AVC.", why: "Hémianopsie homonyme par AVC.", pros: "Limite l’infarctus et prévient la récidive.", cons: "Fenêtres de temps courtes.", cx: "Hémorragie." },
    { name: "Traitement de l’adénome hypophysaire", how: "Prolactinome : cabergoline ; autres adénomes qui compriment : chirurgie par voie transsphénoïdale.", why: "Compression du chiasma.", pros: "Le champ récupère souvent après la décompression.", cons: "Suivi endocrinien prolongé.", cx: "Insuffisance hypophysaire, fuite de LCR, diabète insipide." },
    { name: "Réadaptation visuelle", how: "Apprendre à balayer vers le côté aveugle ; prismes ; aides à la lecture.", why: "Hémianopsie qui persiste.", pros: "Aide à se déplacer et à lire.", cons: "Ne rend pas le champ perdu.", cx: "Vision double avec certains prismes." }
  ],
  pearls: [
    { q: "Pourquoi un adénome hypophysaire fait-il perdre les deux tempes ?", a: "Il pousse le chiasma par en dessous, là où croisent les fibres nasales. Ces fibres voient les champs temporaux : les deux tempes s’éteignent, d’abord en haut." },
    { q: "Comment distinguer au champ visuel un déficit neurologique d’un glaucome ?", a: "Le déficit neurologique s’arrête net sur le méridien vertical ; celui du glaucome s’arrête sur le méridien horizontal (ressaut nasal, déficit arciforme)." },
    { q: "Hémianopsie homonyme droite, macula épargnée, mêmes déficits aux deux yeux : où est la lésion ?", a: "Dans le cortex occipital gauche, souvent par un AVC de l’artère cérébrale postérieure. Le pôle occipital, à double irrigation, garde la vision centrale." }
  ],
  mnemonic: { title: "Où est la lésion ? « Un œil, deux tempes, deux moitiés »", text: "**Un œil** : nerf. **Deux tempes** : chiasma. **Deux moitiés pareilles** : derrière le chiasma, côté opposé." },
  sources: [
    "StatPearls : Neuroanatomy, Visual Pathway ; Visual Field Defects",
    "EyeWiki : Visual Field Defects ; Homonymous Hemianopia ; Pituitary Apoplexy",
    "AAO, Basic and Clinical Science Course, section 5 : Neuro-Ophthalmology, « The Patient With Visual Field Loss »"
  ],
  treatment: {
    delai: "immediat",
    first: [
      "**Toi** : champ au doigt œil par œil, acuité, DPAR, fond d’œil. Déficit brutal : urgence immédiatement, comme un AVC.",
      "**Neurologie et ophtalmologie** : IRM ; champ visuel automatisé ; adénome : endocrinologie et neurochirurgie."
    ],
    refer: "Référer à l’urgence : immédiatement si le déficit est brutal (AVC) ou avec une céphalée brutale (apoplexie). Déficit bitemporal ou homonyme ancien : cette semaine, pour l’IRM.",
    pitfall: [
      "**Hémianopsie** mise sur le compte d’un glaucome connu : un déficit arrêté au méridien vertical est neurologique.",
      "**Champ testé les deux yeux ouverts** : il cache le déficit d’un seul œil ; tester œil par œil."
    ],
    qc: ["Champ binoculaire de moins de 30° continus de chaque côté du méridien vertical : essentiellement incompatible avec la conduite (règlement de la SAAQ) ; le dire au patient."]
  }
},
{
  id: "n-amaurose",
  module: "F",
  order: 7,
  title: "Amaurose fugace : perte de vision transitoire d’un œil",
  en: "Amaurosis fugax: transient monocular vision loss",
  tags: ["urgent", "highyield", "piege"],
  oneLiner: "Un œil éteint quelques minutes, puis revenu : AIT de la rétine. Moins de 48 h : urgence ; dès 50 ans : VS, CRP.",
  definition: "La vision d’un œil s’éteint quelques minutes, comme un rideau, puis revient. Un petit embole a bouché une artère de la rétine : c’est un AIT, avec le même risque d’AVC.",
  anatomy: {
    text: "La rétine est nourrie par l’artère centrale de la rétine, branche de l’artère ophtalmique, elle-même première branche de la carotide interne. Un embole venu d’une plaque carotidienne ou du cœur peut s’y bloquer quelques minutes puis se fragmenter : la vision revient. L’œil et le cerveau partagent la même carotide : un AIT de la rétine annonce parfois un AVC.",
    figure: { type: "eye", highlight: ["acr", "retine", "nerf-optique"] }
  },
  causal: {
    title: "De la plaque carotidienne à l’œil qui s’éteint",
    steps: [
      { label: "Plaque ou caillot en amont", detail: "Athérome de la carotide interne, fibrillation auriculaire, valve cardiaque ; plus rarement dissection ou artérite.", kind: "cause" },
      { label: "Embole dans l’artère de la rétine", detail: "Un fragment de cholestérol, de plaquettes ou de fibrine se bloque dans l’artère centrale ou une branche.", kind: "mecanisme" },
      { label: "Rideau noir quelques minutes", detail: "Vision d’un œil voilée ou noire, souvent en rideau, indolore ; quelques minutes, rarement plus d’une heure.", kind: "signe" },
      { label: "Plaque de Hollenhorst", detail: "Parfois, un embole jaune et brillant reste visible à une bifurcation artérielle au fond d’œil.", kind: "signe" },
      { label: "AVC dans les jours suivants", detail: "Le risque est maximal dans les premiers jours : AVC cérébral, ou occlusion définitive de l’artère centrale.", kind: "complication" }
    ],
    levers: [
      { at: 4, label: "Urgence si moins de 48 h", detail: "Comme un AIT : urgence d’un centre d’AVC, imagerie du cerveau et des vaisseaux (angio-TDM tête et cou), ECG, bilan sanguin." },
      { at: 0, label: "Prévention secondaire", detail: "Antiplaquettaire, statine, TA ; anticoagulant si fibrillation auriculaire ; chirurgie carotidienne si sténose symptomatique de 50 à 99 %." },
      { at: 2, label: "Dès 50 ans : VS, CRP", detail: "L’artérite à cellules géantes donne aussi des pertes transitoires : corticostéroïdes sans attendre si elle est suspectée." }
    ]
  },
  risk: [
    "50 ans ou plus, hypertension, diabète, tabac, dyslipidémie",
    "Sténose carotidienne connue, souffle carotidien",
    "Fibrillation auriculaire, valve cardiaque, infarctus récent",
    "Céphalée, claudication de la mâchoire, douleurs des épaules (ACG)",
    "Douleur du cou après un effort ou un trauma (dissection)"
  ],
  presentation: [
    "Un seul œil s’éteint, en rideau ou en voile, quelques minutes, sans douleur",
    "Vision redevenue normale à l’arrivée : examen souvent normal",
    "Parfois faiblesse, engourdissement ou trouble de la parole : AIT cérébral associé",
    "Pertes de quelques secondes en se levant : penser plutôt à un œdème papillaire"
  ],
  exam: {
    signs: [
      { sign: "Un seul œil, vérifié œil caché", why: "Les deux yeux, même moitié du champ : cerveau (occipital), pas la rétine." },
      { sign: "Plaque de Hollenhorst au fond d’œil", why: "Embole jaune brillant à une bifurcation : origine carotidienne probable ; son absence n’exclut rien." },
      { sign: "Rétine blanche, tache rouge cerise", why: "La perte n’était pas transitoire : OACR, même filière AVC." },
      { sign: "Souffle carotidien, pouls irrégulier, TA", why: "Sténose carotidienne, fibrillation auriculaire, hypertension." },
      { sign: "Artère temporale indurée, sensible", why: "Après 50 ans : ACG à écarter le jour même." }
    ],
    tests: [
      { test: "Angio-TDM tête et cou (sinon angio-IRM ou échographie carotidienne)", when: "Le jour même ; à l’urgence si moins de 48 h", read: "Sténose de 50 à 99 % de la carotide du même côté : chirurgie vasculaire rapide." },
      { test: "ECG, puis monitorage du rythme", when: "Le jour même", read: "Fibrillation auriculaire : anticoagulation." },
      { test: "VS, CRP, formule sanguine (plaquettes)", when: "Dès 50 ans, le jour même", read: "Élevées : ACG probable, corticostéroïdes sans attendre la biopsie." },
      { test: "IRM cérébrale de diffusion", when: "Selon l’équipe AVC", read: "Infarctus cérébral silencieux chez une part des patients : risque plus élevé." }
    ]
  },
  ddx: [
    { dx: "Obscurcissements de l’œdème papillaire", clue: "Quelques secondes, souvent aux deux yeux, en se levant ; papilles gonflées." },
    { dx: "Aura migraineuse", clue: "Zigzags scintillants qui s’étendent en 20 à 30 minutes, du même côté du champ des deux yeux, puis céphalée." },
    { dx: "AIT occipital", clue: "Même moitié du champ aux deux yeux : cerveau, même urgence." },
    { dx: "Flou du film lacrymal", clue: "Flou qui s’éclaircit en clignant, sans rideau noir." },
    { dx: "Occlusion de l’artère centrale qui dure", clue: "La vision ne revient pas : fiche OACR, même filière AVC." }
  ],
  redFlags: [
    "Perte transitoire d’un œil dans les 48 dernières heures : urgence immédiatement, comme un AIT",
    "Faiblesse, engourdissement ou trouble de la parole associés : code AVC",
    "50 ans ou plus avec céphalée ou claudication de la mâchoire : VS, CRP, corticostéroïdes sans attendre"
  ],
  cat: {
    vignette: "Homme de 67 ans, fumeur : hier soir, rideau noir sur l’œil gauche pendant 5 minutes, puis vision normale. Examen normal ce matin.",
    algo: [
      { q: "Un seul œil, l’autre caché ?", yes: "", yesGo: 1, no: { t: "Deux yeux, même moitié : AIT occipital, urgence AVC.", urgent: true } },
      { q: "Quelques secondes en se levant, papilles gonflées ?", yes: { t: "Œdème papillaire : imagerie cérébrale le jour même.", urgent: true }, no: "", noGo: 2 },
      { q: "Épisode dans les 48 dernières heures ?", yes: { t: "Urgence d’un centre d’AVC immédiatement.", urgent: true }, yesGo: 3, no: { t: "Clinique de prévention de l’AVC le plus tôt possible.", urgent: true }, noGo: 3 },
      { q: "50 ans ou plus avec signes d’artérite ?", yes: { t: "VS, CRP, plaquettes ; corticostéroïdes sans attendre.", urgent: true }, no: "Bilan d’AVC complet ; fond d’œil dilaté par l’ophtalmologiste." }
    ],
    phases: [
      { phase: "medical", items: ["Moins de 48 h : urgence d’un centre d’AVC (angio-TDM tête et cou, ECG, bilan sanguin) ; plus tard : clinique de prévention de l’AVC le plus tôt possible", "Antiplaquettaire, statine, TA, diabète, arrêt du tabac ; anticoagulant si fibrillation auriculaire", "ACG suspectée : corticostéroïdes à haute dose sans attendre (fiche NOIA)"] },
      { phase: "chirurgie", items: ["Sténose carotidienne symptomatique de 50 à 99 % : endartériectomie ou endoprothèse, sans délai, selon la chirurgie vasculaire"] },
      { phase: "suivi", items: ["Ophtalmologiste : fond d’œil dilaté (embole, ischémie) ; tout nouvel épisode : urgence"] }
    ],
    local: "Au Québec, une amaurose fugace de moins de 48 h part à l’urgence d’un centre désigné pour l’AVC ; au-delà, la clinique de prévention secondaire de l’AVC la voit en priorité. L’ophtalmologiste fait le fond d’œil, sans retarder ce bilan."
  },
  treatments: [
    { name: "Bilan et prévention en filière AVC", how: "Angio-TDM tête et cou, ECG et monitorage, bilan sanguin ; antiplaquettaire, statine, TA, diabète, tabac.", why: "Toute amaurose fugace d’allure embolique.", pros: "Réduit le risque d’AVC des jours et semaines suivants.", cons: "Bilan à l’hôpital si moins de 48 h.", cx: "Saignement sous antithrombotique." },
    { name: "Anticoagulation", how: "Anticoagulant oral choisi avec l’équipe AVC.", why: "Fibrillation auriculaire ou autre source cardiaque.", pros: "Prévient les emboles d’origine cardiaque.", cons: "Suivi, interactions.", cx: "Hémorragie." },
    { name: "Revascularisation carotidienne", how: "Endartériectomie ou endoprothèse carotidienne.", why: "Sténose symptomatique de 50 à 99 % du même côté.", pros: "Réduit le risque d’AVC, surtout si elle est faite tôt.", cons: "Risque opératoire ; inutile si la sténose est faible.", cx: "AVC autour de l’intervention, atteinte de nerfs du cou." },
    { name: "Corticostéroïdes (ACG)", how: "Méthylprednisolone IV 250 à 1000 mg/j jusqu’à 3 jours à envisager, puis prednisone 40 à 60 mg/j, sans attendre la biopsie.", why: "Perte transitoire avec signes d’artérite après 50 ans.", pros: "Protège les deux yeux.", cons: "Effets indésirables d’un traitement long.", cx: "Diabète, ostéoporose, infections." }
  ],
  pearls: [
    { q: "Vision revenue, examen normal : peux-tu rassurer et revoir en clinique ?", a: "Non. Une amaurose fugace est un AIT de la rétine : plus de la moitié des AVC qui suivent un AIT surviennent dans les 48 à 72 h. Moins de 48 h : urgence d’un centre d’AVC immédiatement." },
    { q: "Comment distinguer une amaurose fugace d’une aura migraineuse ?", a: "L’amaurose touche un seul œil, en rideau ou voile noir, sans scintillement, en quelques minutes. L’aura fait des zigzags lumineux qui s’étendent en 20 à 30 minutes, du même côté du champ des deux yeux." },
    { q: "Que cherches-tu au fond d’œil ?", a: "Une plaque de Hollenhorst : un embole jaune et brillant à une bifurcation artérielle, souvent du cholestérol venu de la carotide. Son absence n’exclut rien : le bilan d’AVC reste nécessaire." }
  ],
  sources: [
    "Cœur + AVC, Recommandations canadiennes pour les pratiques optimales de soins de l’AVC, prévention secondaire, 7e éd. (2020) : triage et évaluation de l’AIT",
    "AAO EyeNet : Retinal TIAs, a medical emergency (Biousse, Subramanian, Trobe)",
    "Hellmich B et al. 2018 update of the EULAR recommendations for the management of large vessel vasculitis. Ann Rheum Dis 2020;79:19-30"
  ],
  treatment: {
    delai: "immediat",
    first: [
      "**Toi** : un œil ou deux, durée, symptômes neurologiques ; acuité, champ, fond d’œil, TA, pouls, souffle carotidien ; dès 50 ans, VS, CRP, plaquettes.",
      "**Urgence et équipe AVC** : angio-TDM tête et cou, ECG, prévention secondaire ; l’ophtalmologiste fait le fond d’œil dilaté."
    ],
    refer: "Référer à l’urgence : immédiatement si l’épisode date de moins de 48 h, comme un AIT ; plus ancien, clinique de prévention de l’AVC le plus tôt possible ; corticostéroïdes sans attendre si une ACG est possible.",
    pitfall: [
      "**Rassurer** parce que la vision est revenue : le risque d’AVC est maximal dans les premiers jours.",
      "**Adresser en clinique externe d’ophtalmologie** au lieu de la filière AVC : le bilan carotidien et cardiaque est retardé."
    ],
    qc: ["Moins de 48 h : urgence d’un centre désigné pour l’AVC.", "Plus ancien : clinique de prévention secondaire de l’AVC, en priorité."]
  }
}
]);
