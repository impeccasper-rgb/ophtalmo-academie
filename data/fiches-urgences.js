var G = (typeof window !== 'undefined') ? window : globalThis;
G.OPH = G.OPH || {};

// Module E · Urgences et traumatisme. Mêmes champs que les fiches du module D (docs/SCHEMA.md, STYLE-PEDAGO §8–9).
// Sources et doutes : docs/FACTS.md, section I. Mécanismes dessinés : src/figures-urgences.js.
// Les fiches de tri renvoient aux fiches existantes (g-crise, c-bacterienne, c-herpes, c-brulure, r-oacr, r-decollement…) au lieu de les répéter.
G.OPH.fiches = (G.OPH.fiches || []).concat([
{
  id: "u-oeil-rouge",
  module: "E",
  order: 1,
  title: "Œil rouge : trier en 5 questions",
  en: "Red eye: triage in 5 questions",
  tags: ["urgent", "frequent", "highyield"],
  oneLiner: "La plupart des yeux rouges sont bénins ; cinq questions repèrent ceux qui menacent la vision et partent immédiatement.",
  definition: "La plupart des yeux rouges sont bénins : conjonctivite, hémorragie sous-conjonctivale, épisclérite. Une baisse de vision, une vraie douleur, une pupille ou une cornée anormale signent une atteinte de l’œil lui-même.",
  anatomy: {
    text: "La conjonctive recouvre la sclère et l’intérieur des paupières ; ses vaisseaux bougent avec elle et rougissent surtout vers les culs-de-sac. Les vaisseaux ciliaires, plus profonds, entourent le limbe : une rougeur en couronne signale une inflammation de la cornée, de l’iris ou du corps ciliaire."
  },
  causal: {
    title: "Du rouge banal au rouge qui menace",
    steps: [
      { label: "Rougeur diffuse, vision normale", detail: "Vaisseaux conjonctivaux dilatés, plus rouges vers les culs-de-sac : conjonctivite virale, bactérienne ou allergique.", kind: "signe" },
      { label: "Nappe rouge bien limitée", detail: "Du sang sous la conjonctive, sans douleur ni baisse de vision : hémorragie sous-conjonctivale, bénigne.", kind: "signe" },
      { label: "Couronne rouge au limbe", detail: "Injection ciliaire : l’inflammation est dans l’œil (iritis, kératite, crise d’angle), souvent avec photophobie.", kind: "mecanisme" },
      { label: "Cornée trouble ou tache blanche", detail: "Œdème (crise d’angle) ou infiltrat (kératite, surtout avec lentilles) : la vision baisse.", kind: "lesion" },
      { label: "Pupille anormale", detail: "Petite et irrégulière (iritis), moyenne et figée (crise d’angle), en goutte (plaie du globe).", kind: "complication" }
    ],
    levers: [
      { at: 0, label: "Soins de soutien", detail: "Conjonctivite : compresses, larmes artificielles, hygiène des mains ; antibiotique topique seulement si l’écoulement est purulent." },
      { at: 2, label: "Lampe à fente immédiatement", detail: "Dès qu’un signe touche l’œil lui-même : couronne au limbe, cornée, pupille, vision." },
      { at: 4, label: "Immédiatement", detail: "Pupille figée avec douleur et halos (crise d’angle) ou pupille en goutte après un trauma (globe ouvert)." }
    ]
  },
  risk: [
    "Port de lentilles cornéennes (surtout la nuit, en piscine)",
    "Chirurgie ou injection oculaire récente",
    "Traumatisme, travail au marteau ou à la meuleuse sans lunettes",
    "Hypermétropie, plus de 50 ans, origine asiatique ou inuite (crise d’angle)",
    "Maladie auto-immune (uvéite, sclérite) ; nouveau-né (ophtalmie néonatale)"
  ],
  presentation: [
    "Bénin : rougeur diffuse, écoulement, sensation de sable, vision qui s’éclaircit en clignant",
    "Hémorragie sous-conjonctivale : nappe rouge vif, indolore, souvent découverte au miroir",
    "Grave : douleur profonde, photophobie, halos, nausées, vision qui reste floue",
    "Grave : couronne rouge au limbe, cornée terne ou blanche, pupille anormale"
  ],
  exam: {
    signs: [
      { sign: "Acuité de chaque œil, avec lunettes ou trou sténopéique", why: "Une acuité basse qui ne s’améliore pas au trou sténopéique sort du bénin." },
      { sign: "Injection ciliaire (couronne au limbe)", why: "Inflammation de la cornée ou de l’uvée ; la conjonctivite rougit surtout en périphérie." },
      { sign: "Pupille petite et irrégulière, moyenne et figée, ou en goutte", why: "Iritis, crise d’angle, plaie du globe : aucune n’est une conjonctivite." },
      { sign: "Cornée : tache blanche, prise de fluorescéine, aspect trouble", why: "Infiltrat (kératite), dendrite (herpès), abrasion ; œdème trouble (crise d’angle)." },
      { sign: "Photophobie consensuelle", why: "La lumière dans l’œil sain fait mal dans l’œil atteint : iritis ou kératite plutôt que conjonctivite." }
    ],
    tests: [
      { test: "Fluorescéine au bleu cobalt", when: "Tout œil rouge douloureux, tout porteur de lentilles", read: "Prise verte : défaut épithélial ; arborescence = herpès ; tache blanche sous la prise = infiltrat." },
      { test: "PIO", when: "Douleur, halos, pupille moyenne ; jamais si une plaie du globe est possible", read: "PIO très élevée avec pupille figée et cornée trouble : crise d’angle." },
      { test: "Prélèvements (Gram, culture, PCR)", when: "Nouveau-né ; écoulement purulent abondant ; lentilles avec infiltrat", read: "Guident le traitement (gonocoque, chlamydia, Pseudomonas)." }
    ]
  },
  ddx: [
    { dx: "Conjonctivite virale", clue: "Larmoiement, sensation de sable, ganglion prétragien ; l’autre œil suit souvent en quelques jours." },
    { dx: "Conjonctivite bactérienne", clue: "Écoulement purulent, paupières collées le matin ; hyperaiguë et abondante = gonocoque, urgent." },
    { dx: "Conjonctivite allergique", clue: "Démangeaisons au premier plan, aux deux yeux, terrain atopique." },
    { dx: "Hémorragie sous-conjonctivale", clue: "Nappe rouge vif bien limitée, indolore, vision normale." },
    { dx: "Épisclérite ou sclérite", clue: "Épisclérite : rougeur en secteur, peu douloureuse. Sclérite : douleur profonde qui réveille la nuit, teinte violacée ; urgente." }
  ],
  redFlags: [
    "Baisse de vision, vraie douleur ou photophobie : ophtalmologiste immédiatement",
    "Pupille anormale, cornée trouble ou tache blanche : lampe à fente immédiatement",
    "Lentilles, trauma ou projectile, nouveau-né : jamais traiter à l’aveugle"
  ],
  cat: {
    vignette: "Porteuse de lentilles, 24 ans : œil droit rouge et douloureux depuis hier, photophobie. Petite tache blanche sur la cornée.",
    algo: [
      { q: "Trauma, projectile ou produit chimique ?", yes: { t: "Chimique : irriguer d’abord. Plaie : coque, référer immédiatement.", urgent: true }, no: "", noGo: 1 },
      { q: "Nouveau-né, ou porteur de lentilles ?", yes: { t: "Lampe à fente immédiatement ; retirer les lentilles.", urgent: true }, no: "", noGo: 2 },
      { q: "Vision baissée, vraie douleur ou photophobie ?", yes: "", yesGo: 3, no: "", noGo: 4 },
      { q: "Pupille figée ou cornée trouble, blanche ?", yes: { t: "Crise d’angle ou kératite : ophtalmologiste immédiatement.", urgent: true }, no: { t: "Iritis, sclérite, herpès : ophtalmologiste immédiatement.", urgent: true } },
      { q: "Nappe rouge plate, bien limitée ?", yes: "Hémorragie sous-conjonctivale : rassurer, prendre la TA.", no: "Conjonctivite ou épisclérite : soins de soutien ; revoir si pire." }
    ],
    phases: [
      { phase: "observation", items: ["Hémorragie sous-conjonctivale : rassurer ; résorption en 2–3 semaines ; TA, INR si warfarine", "Conjonctivite virale : compresses froides, larmes artificielles, hygiène des mains ; contagieuse 10 à 14 jours après le début"] },
      { phase: "medical", items: ["Conjonctivite bactérienne : antibiotique topique ; porteur de lentilles : couvrir Pseudomonas", "Kératite, iritis, crise d’angle : traitement par l’ophtalmologiste (fiches dédiées)"] },
      { phase: "suivi", items: ["Revoir si pas mieux en 7–10 jours, si la vision baisse ou si la douleur apparaît"] }
    ],
    local: "Au Québec, l’optométriste peut voir un œil rouge sans référence et dirige vers l’ophtalmologiste au besoin. Les cas graves vont à l’urgence ophtalmologique d’un centre, souvent après un appel à l’ophtalmologiste de garde."
  },
  treatments: [
    { name: "Soins de soutien (conjonctivite virale)", how: "Compresses froides, larmes artificielles, hygiène des mains, pas de lentilles ni de maquillage.", why: "Adénovirus : guérison spontanée en 1 à 3 semaines.", pros: "Aucun effet indésirable.", cons: "Ne raccourcit pas l’infection ; très contagieuse.", cx: "Infiltrats sous la cornée : vision voilée pendant des semaines." },
    { name: "Antibiotique topique (conjonctivite bactérienne)", how: "Goutte ou onguent antibiotique quelques jours (ex. polymyxine B-triméthoprime, érythromycine).", why: "Écoulement purulent ; porteur de lentilles : fluoroquinolone qui couvre Pseudomonas.", pros: "Guérison un peu plus rapide.", cons: "Inutile dans la conjonctivite virale ou allergique.", cx: "Allergie de contact." },
    { name: "Hémorragie sous-conjonctivale", how: "Aucun traitement ; larmes artificielles si irritation.", why: "Le sang se résorbe en 2 à 3 semaines.", pros: "Bénigne.", cons: "Récidives : chercher HTA, trouble de coagulation, INR sous warfarine.", cx: "Après un trauma : chercher une plaie du globe." }
  ],
  pearls: [
    { q: "Comment distingues-tu la rougeur d’une conjonctivite de celle d’une iritis ?", a: "La conjonctivite rougit surtout en périphérie et vers les culs-de-sac. L’iritis fait une couronne rouge autour de la cornée (injection ciliaire), avec photophobie et petite pupille (fiche Uvéite antérieure aiguë)." },
    { q: "Pourquoi ne jamais prescrire de goutte anesthésiante à emporter ?", a: "Elle soulage, donc masque l’aggravation ; répétée, elle empêche l’épithélium de guérir et peut mener à une kératite grave, parfois jusqu’à la greffe. Elle sert seulement à examiner." },
    { q: "Œil rouge purulent chez un nouveau-né de 4 jours : que crains-tu ?", a: "Une ophtalmie du nouveau-né à gonocoque (2 à 5 jours après la naissance, écoulement abondant, perforation possible) ou à chlamydia (5 à 14 jours). Prélèvements, traitement systémique, ophtalmologiste et pédiatre immédiatement." }
  ],
  sources: [
    "Cronau H et al., Diagnosis and management of red eye in primary care, Am Fam Physician 2010;81:137-44",
    "EyeWiki (AAO) : Conjunctivitis ; Subconjunctival Hemorrhage ; Episcleritis ; Topical Anesthetic Abuse Keratopathy",
    "Société canadienne de pédiatrie : La prévention de l’ophtalmie néonatale (Moore DL, MacDonald NE, 2015)"
  ],
  treatment: {
    delai: "immediat",
    first: [
      "**Toi** : acuité de chaque œil, pupilles, fluorescéine ; retirer les lentilles et garder lentille et étui pour la culture. Aucun drapeau rouge : traiter la cause bénigne.",
      "**Ophtalmologiste** : lampe à fente, PIO, traitement de la cause (kératite, iritis, crise d’angle)."
    ],
    refer: "Référer en ophtalmologie : immédiatement si baisse de vision, vraie douleur, photophobie, pupille ou cornée anormale, lentilles, trauma ou nouveau-né ; sinon, suivi régulier par le médecin de famille et revoir si pas mieux en 7–10 jours.",
    pitfall: [
      "**Goutte anesthésiante à emporter** (tétracaïne, proparacaïne) : elle masque une kératite et ronge l’épithélium ; seulement pour examiner.",
      "**Corticoïde à l’aveugle** : il aggrave une kératite herpétique ou fongique et fait monter la PIO ; jamais sans lampe à fente."
    ],
    qc: ["L’optométriste voit l’œil rouge sans référence et dirige vers l’ophtalmologiste.", "Hémorragie sous-conjonctivale qui récidive : TA, INR si warfarine."]
  }
},
{
  id: "u-vision-brutale",
  module: "E",
  order: 2,
  title: "Baisse de vision brutale : trier en 4 questions",
  en: "Sudden vision loss: triage in 4 questions",
  tags: ["urgent", "highyield"],
  oneLiner: "Douleur, un œil ou deux, transitoire ou non, plus de 50 ans : quatre questions situent l’atteinte et le délai.",
  definition: "Une baisse de vision brutale vient des milieux de l’œil, de la rétine, du nerf optique ou du cerveau. Presque toutes se réfèrent immédiatement ; l’occlusion de l’artère centrale se traite comme un AVC.",
  anatomy: {
    text: "La lumière traverse la cornée, le cristallin et le vitré ; la rétine la transforme en signal, que le nerf optique porte au chiasma, puis les voies visuelles jusqu’au cortex occipital. Une atteinte en avant du chiasma touche un œil ; en arrière, elle touche les deux yeux, du même côté du champ."
  },
  causal: {
    title: "De l’œil au cerveau : où est la panne ?",
    steps: [
      { label: "Milieux : sang dans le vitré", detail: "Rétinopathie diabétique, déchirure de la rétine, trauma : vision voilée, reflet rouge terne, pas de DPAR franc.", kind: "lesion" },
      { label: "Rétine : artère bouchée ou décollée", detail: "Occlusion de l’artère centrale (indolore, rétine blanche), occlusion veineuse, décollement (rideau).", kind: "lesion" },
      { label: "Nerf optique : DPAR", detail: "NOIA (artéritique après 50 ans) ou névrite optique (adulte jeune, douleur aux mouvements des yeux).", kind: "lesion" },
      { label: "Derrière le chiasma : deux yeux", detail: "AVC occipital : même moitié du champ perdue aux deux yeux, pupilles et fond d’œil normaux.", kind: "complication" },
      { label: "Après 50 ans : l’artérite", detail: "L’artérite à cellules géantes peut emporter l’autre œil en quelques jours sans corticoïdes.", kind: "complication" }
    ],
    levers: [
      { at: 1, label: "OACR : comme un AVC", detail: "Urgence immédiate vers un centre d’AVC : IRM, carotides, rythme cardiaque." },
      { at: 4, label: "Corticoïdes sans attendre", detail: "ACG probable : VS, CRP, plaquettes et corticoïdes sans attendre la biopsie." },
      { at: 3, label: "Code AVC", detail: "Hémianopsie brutale : urgence neurologique." }
    ]
  },
  risk: [
    "Plus de 50 ans, HTA, diabète, fibrillation auriculaire, sténose carotidienne",
    "Myopie forte, chirurgie de la cataracte (décollement)",
    "Diabète ancien (hémorragie du vitré)",
    "Hypermétropie (crise d’angle) ; adulte jeune, sclérose en plaques (névrite)"
  ],
  presentation: [
    "Indolore, un œil : OACR, occlusion veineuse, décollement, hémorragie du vitré, NOIA",
    "Douloureuse : crise d’angle (œil rouge, halos), endophtalmie, névrite (douleur aux mouvements)",
    "Transitoire, un œil, quelques minutes : amaurose fugace, l’AIT de l’œil",
    "Les deux yeux, même côté du champ : AVC occipital"
  ],
  exam: {
    signs: [
      { sign: "DPAR à la lampe alternée", why: "Présent : grande partie de la rétine ou nerf optique ; absent : milieux, macula seule ou cerveau." },
      { sign: "Champ visuel au doigt, chaque œil", why: "Rideau (décollement), déficit en altitude (NOIA), même moitié aux deux yeux (cerveau)." },
      { sign: "Reflet rouge et fond d’œil", why: "Reflet terne : sang dans le vitré ; rétine blanche, tache rouge cerise : OACR ; papille gonflée : NOIA." },
      { sign: "Œil rouge, cornée trouble, pupille moyenne", why: "Crise d’angle : mesurer la PIO." },
      { sign: "Signes d’artérite après 50 ans", why: "Céphalée, cuir chevelu sensible, claudication de la mâchoire, douleurs des épaules : ACG jusqu’à preuve du contraire." }
    ],
    tests: [
      { test: "VS, CRP, plaquettes", when: "Dès 50 ans, devant une OACR, une NOIA ou une baisse inexpliquée", read: "Élevées : ACG probable ; corticoïdes sans attendre la biopsie." },
      { test: "Bilan d’AVC (IRM de diffusion, carotides, rythme)", when: "OACR, amaurose fugace, hémianopsie", read: "Même bilan qu’un AVC, sans délai." },
      { test: "Échographie B", when: "Fond d’œil invisible (sang, cataracte dense)", read: "Rétine décollée ou non sous l’hémorragie." }
    ]
  },
  ddx: [
    { dx: "Aura migraineuse", clue: "Zigzags scintillants aux deux yeux, qui s’étendent puis disparaissent en 20–30 min." },
    { dx: "Œdème papillaire", clue: "Éclipses visuelles de quelques secondes, céphalée, deux papilles gonflées (module neuro)." },
    { dx: "Baisse progressive découverte d’un coup", clue: "Cataracte ou DMLA d’un œil remarquée en cachant l’autre : début réellement brutal ?" },
    { dx: "Trouble fonctionnel", clue: "Examen objectif normal et cohérent ; diagnostic d’exclusion." }
  ],
  redFlags: [
    "Baisse indolore d’un œil, DPAR ou rétine blanche : AVC de l’œil, immédiatement",
    "Plus de 50 ans, céphalée ou claudication de la mâchoire : VS, CRP, corticoïdes sans attendre",
    "Même moitié du champ perdue aux deux yeux : AVC, urgence neurologique"
  ],
  cat: {
    vignette: "Homme de 71 ans, fibrillation auriculaire : perte indolore de la vision de l’œil droit il y a 2 h, DPAR droit.",
    algo: [
      { q: "Œil rouge et douloureux ?", yes: { t: "Crise d’angle, endophtalmie, kératite : ophtalmologiste immédiatement.", urgent: true }, no: "", noGo: 1 },
      { q: "Les deux yeux, même moitié du champ ?", yes: { t: "AVC occipital possible : urgence neurologique, code AVC.", urgent: true }, no: "", noGo: 2 },
      { q: "Plus de 50 ans avec signes d’artérite ?", yes: { t: "ACG : VS, CRP, plaquettes ; corticoïdes sans attendre.", urgent: true }, yesGo: 3, no: "", noGo: 3 },
      { q: "Transitoire, vision revenue ?", yes: { t: "Amaurose fugace, AIT de l’œil : bilan d’AVC immédiatement.", urgent: true }, no: { t: "Ophtalmologiste immédiatement ; névrite typique : dans les 24 h.", urgent: true } }
    ],
    phases: [
      { phase: "medical", items: ["OACR, amaurose fugace de moins de 48 h : urgence d’un centre d’AVC ; plus ancienne : clinique de prévention de l’AVC le plus tôt possible (fiche Amaurose fugace)", "Dès 50 ans : VS, CRP, plaquettes ; ACG suspectée : corticoïdes à haute dose sans attendre (fiche OACR)"] },
      { phase: "escalade", items: ["Décollement, hémorragie du vitré, crise d’angle, endophtalmie : ophtalmologiste immédiatement (fiches dédiées)", "Névrite optique typique : ophtalmologiste dans les 24 h ; NOIA : écarter l’ACG d’abord (bilan selon le module neuro)"] }
    ],
    local: "Au Québec, une OACR ou une amaurose fugace vue en clinique part à l’urgence d’un centre désigné pour l’AVC ; l’ophtalmologiste de garde est appelé en parallèle. Les fiches dédiées détaillent chaque cause."
  },
  treatments: [
    { name: "Filière AVC (OACR, amaurose fugace, hémianopsie)", how: "Urgence d’un centre d’AVC : IRM de diffusion, carotides, rythme cardiaque, prévention secondaire.", why: "Même maladie qu’un AVC, même risque dans les jours suivants.", pros: "Prévient l’AVC cérébral.", cons: "La vision de l’œil touché récupère rarement.", cx: "Retard si le patient est envoyé en clinique externe." },
    { name: "Corticoïdes pour l’ACG", how: "Corticoïdes à haute dose sans attendre, puis biopsie de l’artère temporale dans les 2 semaines.", why: "Protéger l’autre œil.", pros: "Très efficaces pour prévenir la cécité bilatérale.", cons: "Effets indésirables d’un traitement long.", cx: "Diabète, ostéoporose, infections." },
    { name: "Orientation vers l’ophtalmologiste", how: "Selon la cause : laser, chirurgie, injections, baisse de la PIO.", why: "Décollement, hémorragie du vitré, crise d’angle, endophtalmie, névrite.", pros: "Traitement de la cause, sans délai.", cons: "Dépend d’un examen dilaté.", cx: "Selon la cause." }
  ],
  pearls: [
    { q: "Pourquoi chercher un DPAR devant une baisse de vision brutale ?", a: "Il situe l’atteinte : présent, la rétine est largement touchée ou le nerf optique ; absent, pense aux milieux (sang dans le vitré), à la macula seule ou au cerveau." },
    { q: "Perte de vision d’un œil 5 minutes hier, normale aujourd’hui : tu rassures ?", a: "Non. Une amaurose fugace est un AIT de la rétine : même risque d’AVC dans les jours suivants. Bilan d’AVC sans délai et, dès 50 ans, VS et CRP." },
    { q: "Patient de 75 ans, baisse brutale d’un œil et claudication de la mâchoire : quand donnes-tu les corticoïdes ?", a: "Tout de suite, sans attendre la biopsie : l’artérite à cellules géantes peut emporter l’autre œil en quelques jours. La biopsie reste valable dans les 2 semaines." }
  ],
  sources: [
    "AAO Summary Benchmarks 2023, Retina : occlusions artérielles aiguës, référence immédiate vers un centre d’AVC",
    "Sudden Vision Loss: A Diagnostic Approach, Am Fam Physician 2025 (PubMed 39823616)",
    "EULAR 2018, vascularites des gros vaisseaux (Hellmich B et al., Ann Rheum Dis 2020)"
  ],
  treatment: {
    delai: "immediat",
    first: [
      "**Toi** : acuité, DPAR, champ au doigt de chaque œil, reflet rouge ; dès 50 ans, VS, CRP, plaquettes.",
      "**Selon la cause** : centre d’AVC (OACR, amaurose fugace, hémianopsie), corticoïdes (ACG), ophtalmologiste (le reste)."
    ],
    refer: "Référer : immédiatement, comme un AVC, pour une OACR ou une amaurose fugace de moins de 48 h ; immédiatement en ophtalmologie pour les autres baisses brutales, sauf la névrite optique typique (dans les 24 h) ; corticoïdes sans attendre si ACG possible.",
    pitfall: [
      "**Amaurose fugace rassurante** parce que la vision est revenue : c’est un AIT, le bilan d’AVC ne peut pas attendre.",
      "**Attendre la biopsie** avant les corticoïdes chez un patient de plus de 50 ans avec signes d’artérite : l’autre œil peut être perdu."
    ],
    qc: ["OACR vue en clinique : urgence d’un centre désigné pour l’AVC, ophtalmologiste prévenu.", "Corticoïdes de l’ACG : posologie dans la fiche OACR."]
  }
},
{
  id: "u-globe-ouvert",
  module: "E",
  order: 3,
  title: "Globe ouvert : plaie ou rupture",
  en: "Open globe: laceration or rupture",
  tags: ["urgent", "highyield", "piege"],
  oneLiner: "Trauma et pupille en goutte ou Seidel : coque rigide sans pression, à jeun, TDM, ophtalmologiste immédiatement ; rien dans l’œil.",
  definition: "La paroi de l’œil est ouverte de part en part par un objet tranchant ou un choc violent. Toute pression peut en chasser le contenu : on protège, on ne touche pas.",
  anatomy: {
    text: "La coque de l’œil est faite de la cornée en avant et de la sclère. Elle est plus mince au limbe et juste derrière l’insertion des muscles droits : c’est là qu’un choc fait éclater le globe. L’iris ou le vitré s’engagent dans la brèche et la bouchent souvent."
  },
  compare: {
    title: "De face : normal ou globe ouvert ?",
    normal: { figure: { type: "urg", cas: "oeil-normal" }, caption: "Pupille ronde, iris dans la chambre" },
    patho: { figure: { type: "urg", cas: "globe-ouvert" }, caption: "Pupille en goutte vers la plaie, iris sorti",
      reveal: ["Pupille en goutte : elle pointe vers 4 h, là où l’iris est attiré dans la plaie.", "Petite masse brune au limbe : de l’iris sorti par la plaie ; ne pas y toucher.", "Globe ouvert : coque rigide sans pression, à jeun, TDM, ophtalmologiste immédiatement."] }
  },
  causal: {
    title: "Du choc à l’œil perdu",
    steps: [
      { label: "Objet tranchant ou choc violent", detail: "Coupure, projectile à haute vitesse (marteau sur métal, meuleuse) ou choc direct (poing, balle, chute).", kind: "cause" },
      { label: "La paroi s’ouvre", detail: "Plaie à l’endroit de l’impact, ou éclatement là où la sclère est mince : limbe, derrière les muscles.", kind: "mecanisme" },
      { label: "Le contenu sort", detail: "L’humeur aqueuse fuit (Seidel), l’iris s’engage dans la plaie : pupille en goutte, chambre plate.", kind: "lesion" },
      { label: "Toute pression aggrave", detail: "Pansement compressif, palpation, effort de vomir : l’iris, le cristallin ou le vitré peuvent sortir.", kind: "complication" },
      { label: "Infection, perte de l’œil", detail: "Endophtalmie (surtout avec corps étranger), décollement de rétine ; rarement, ophtalmie sympathique de l’autre œil.", kind: "complication" }
    ],
    levers: [
      { at: 3, label: "Coque, à jeun, antiémétique", detail: "Coque rigide appuyée sur l’os, rien dessous ; analgésie et antiémétique pour éviter l’effort de vomir." },
      { at: 4, label: "Antibiotique IV, tétanos", detail: "Antibioprophylaxie systémique selon le protocole local ; tétanos mis à jour." },
      { at: 2, label: "Fermeture au bloc", detail: "L’ophtalmologiste ferme la plaie, en général dans les 24 h, et retire un corps étranger." }
    ]
  },
  risk: [
    "Marteler du métal, meuleuse, débroussailleuse sans lunettes de protection",
    "Feux d’artifice, armes à plomb ou à air comprimé",
    "Agression ; chute de la personne âgée sur un coin de meuble",
    "Chirurgie oculaire antérieure (greffe de cornée) : la cicatrice cède plus facilement"
  ],
  presentation: [
    "Trauma, puis douleur et baisse de vision souvent marquée",
    "Pupille en goutte qui pointe vers la plaie ; tissu brun (iris) à la surface",
    "Chambre antérieure plate ou trop profonde, hyphéma",
    "Hémorragie sous-conjonctivale dense et bombée tout autour de la cornée",
    "Parfois peu de signes : petite plaie refermée, corps étranger caché"
  ],
  exam: {
    signs: [
      { sign: "Pupille en goutte (irrégulière)", why: "L’iris est attiré vers la plaie : signe très évocateur d’un globe ouvert." },
      { sign: "Test de Seidel positif", why: "L’humeur aqueuse qui fuit dilue la fluorescéine en un ruisseau vert ; inutile si la plaie est évidente." },
      { sign: "Chémosis hémorragique à 360°", why: "Peut cacher une rupture de la sclère sous la conjonctive." },
      { sign: "Chambre antérieure anormale, hyphéma", why: "Plate (fuite en avant) ou trop profonde (rupture en arrière)." },
      { sign: "Ne pas mesurer la PIO", why: "La tonométrie appuie sur l’œil ; une PIO normale n’exclut rien." }
    ],
    tests: [
      { test: "Acuité visuelle, même grossière", when: "Dès l’arrivée, sans appuyer sur l’œil", read: "Valeur pronostique ; à noter avant toute intervention." },
      { test: "TDM des orbites sans contraste, coupes fines", when: "Tout globe ouvert possible, surtout après un projectile", read: "Contour du globe, air, corps étranger métallique ; sensibilité imparfaite (≈ 74 %)." },
      { test: "IRM", when: "Jamais tant qu’un corps étranger métallique est possible", read: "Le métal peut bouger et déchirer l’œil." }
    ]
  },
  ddx: [
    { dx: "Abrasion cornéenne", clue: "Prise de fluorescéine sans ruisseau, pupille ronde, chambre normale (fiche Érosion)." },
    { dx: "Hémorragie sous-conjonctivale simple", clue: "Plate, limitée, sans baisse de vision ; bombée à 360° après un choc, elle fait craindre une rupture." },
    { dx: "Hyphéma sur contusion", clue: "Globe fermé : sang dans la chambre, pupille ronde ; mêmes précautions jusqu’à preuve du contraire." },
    { dx: "Corps étranger cornéen superficiel", clue: "Visible à la surface, Seidel négatif ; projectile à haute vitesse : chercher un corps étranger intraoculaire." }
  ],
  redFlags: [
    "Pupille en goutte, tissu brun à la surface, Seidel positif : globe ouvert",
    "Projectile à haute vitesse (marteau, meuleuse) : corps étranger intraoculaire jusqu’à preuve du contraire",
    "Chémosis hémorragique à 360° après un choc : rupture cachée possible"
  ],
  cat: {
    vignette: "Homme de 38 ans, frappait du métal au marteau sans lunettes : douleur, vision floue, pupille en goutte vers 4 h.",
    algo: [
      { q: "Pupille en goutte, tissu sorti ou Seidel ?", yes: { t: "Globe ouvert : coque rigide, ophtalmologiste immédiatement.", urgent: true }, yesGo: 2, no: "", noGo: 1 },
      { q: "Projectile rapide ou chémosis à 360° ?", yes: { t: "Globe ouvert possible : mêmes précautions.", urgent: true }, yesGo: 2, no: "Globe fermé probable : examen complet, fiches dédiées." },
      { q: "Objet planté dans l’œil ?", yes: { t: "Ne pas le retirer : le stabiliser sans appuyer ; TDM.", urgent: true }, no: { t: "Coque, à jeun, TDM des orbites ; jamais d’IRM si métal.", urgent: true } }
    ],
    phases: [
      { phase: "medical", items: ["Coque rigide, à jeun, tête à 30°, analgésie, antiémétique", "Antibioprophylaxie IV selon le protocole local ; tétanos : rappel si le dernier date de plus de 5 ans, immunoglobulines si moins de 3 doses ou statut inconnu"] },
      { phase: "chirurgie", items: ["Fermeture de la plaie au bloc, en général dans les 24 h ; retrait d’un corps étranger intraoculaire"] },
      { phase: "suivi", items: ["Surveiller endophtalmie, décollement de rétine, glaucome ; lunettes de protection ensuite", "Toute baisse de vision de l’autre œil : consulter (ophtalmie sympathique, rare)"] }
    ],
    local: "Au Québec, le transfert se fait vers un centre avec ophtalmologiste de garde et bloc opératoire ; accident de travail : formulaires CNESST. Des lunettes de protection certifiées CSA préviennent la plupart de ces plaies."
  },
  treatments: [
    { name: "Protection et préparation", how: "Coque rigide appuyée sur l’os, à jeun, tête surélevée, analgésie, antiémétique, tétanos.", why: "Empêcher le contenu de sortir et préparer le bloc.", pros: "Simple, fait par toute l’équipe.", cons: "Ne remplace pas la fermeture.", cx: "Pansement compressif ou effort de vomir : le contenu sort." },
    { name: "Antibioprophylaxie systémique", how: "Antibiotique IV à large spectre selon le protocole local (souvent vancomycine et ceftazidime pendant 48 h).", why: "Prévenir l’endophtalmie post-traumatique, surtout avec corps étranger.", pros: "Réduit le risque d’infection.", cons: "Agent et durée varient selon les centres.", cx: "Effets indésirables des antibiotiques." },
    { name: "Fermeture chirurgicale", how: "Suture de la cornée ou de la sclère au bloc, retrait d’un corps étranger, parfois vitrectomie.", why: "Tout globe ouvert.", pros: "Rétablit l’étanchéité ; à faire tôt, en général dans les 24 h.", cons: "Plusieurs chirurgies souvent nécessaires.", cx: "Endophtalmie, décollement, glaucome, œil atrophique." }
  ],
  pearls: [
    { q: "Pourquoi une coque rigide et pas un pansement ?", a: "Un pansement compressif appuie sur le globe et peut chasser l’iris, le cristallin ou le vitré par la plaie. La coque repose sur l’os de l’orbite, sans toucher l’œil." },
    { q: "Pourquoi un antiémétique d’emblée ?", a: "Vomir fait monter brusquement la pression dans l’œil et peut en faire sortir le contenu. Même raison pour l’analgésie et pour ne jamais écarter les paupières de force." },
    { q: "Corps étranger métallique possible : quelle imagerie ?", a: "TDM des orbites en coupes fines, sans contraste. Jamais d’IRM tant qu’un métal est possible : il peut bouger et déchirer l’œil." }
  ],
  sources: [
    "EyeWiki (AAO) : Ruptured Globe (consulté le 13 déc. 2026)",
    "AAO EyeNet, Ophthalmic Pearls : Open Globe Injury (Wang, Deobhakta, août 2020)"
  ],
  treatment: {
    delai: "immediat",
    first: [
      "**Toi** : acuité ; coque rigide sans rien dessous ; à jeun, analgésie, antiémétique, tétanos ; antibiotique IV selon le protocole ; TDM des orbites.",
      "**Ophtalmologiste** : fermeture au bloc, en général dans les 24 h ; retrait d’un corps étranger."
    ],
    refer: "Référer en ophtalmologie : immédiatement, dès qu’un globe ouvert est possible ; appeler sans attendre l’imagerie, et ne rien mettre dans l’œil.",
    pitfall: [
      "**Onguent, gouttes ou pansement compressif** : rien ne doit entrer dans l’œil ni appuyer dessus avant la fermeture.",
      "**Retirer un objet planté** : il fait peut-être bouchon ; on le stabilise, l’ophtalmologiste le retire au bloc."
    ],
    qc: ["Transfert vers un centre avec ophtalmologiste de garde et bloc opératoire.", "Accident de travail : formulaires CNESST.", "Tétanos selon le Guide canadien d’immunisation : plaie souillée, rappel après 5 ans."]
  }
},
{
  id: "u-hematome-retrobulbaire",
  module: "E",
  order: 5,
  title: "Hématome rétrobulbaire",
  en: "Retrobulbar haemorrhage",
  tags: ["urgent", "highyield", "piege"],
  oneLiner: "Proptose tendue, DPAR et PIO très haute après un trauma ou une chirurgie : canthotomie et cantholyse sans attendre l’imagerie.",
  definition: "Du sang s’accumule derrière l’œil, dans une orbite fermée par l’os et les paupières. La pression écrase le nerf optique : il faut décomprimer dans les 2 heures.",
  anatomy: {
    text: "L’orbite est un cône osseux ouvert seulement en avant, où les tendons canthaux attachent les paupières au rebord. Son volume ne peut pas grossir : quelques millilitres de sang suffisent pour pousser l’œil en avant jusqu’à ce que les paupières le retiennent, puis la pression monte."
  },
  compare: {
    title: "Vue d’en haut : orbite normale ou hématome ?",
    normal: { figure: { type: "urg", cas: "orbite-normale" }, caption: "Globe en place, nerf souple" },
    patho: { figure: { type: "urg", cas: "hematome" }, caption: "Sang derrière l’œil, globe poussé en avant",
      reveal: ["Sang en rouge derrière l’œil : la boîte osseuse est pleine.", "Globe poussé en avant contre les paupières tendues, nerf optique étiré.", "Proptose tendue avec DPAR ou PIO élevée : canthotomie et cantholyse, sans attendre la TDM."] }
  },
  causal: {
    title: "Une boîte fermée qui se remplit",
    steps: [
      { label: "Saignement derrière l’œil", detail: "Trauma, chirurgie des paupières, de l’orbite ou des sinus, injection rétrobulbaire ; un anticoagulant l’aggrave.", kind: "cause" },
      { label: "La boîte ne peut pas grossir", detail: "Os en arrière et sur les côtés, paupières tenues par les tendons canthaux en avant : la pression monte.", kind: "mecanisme" },
      { label: "L’œil est poussé en avant", detail: "Proptose tendue, paupières dures et difficiles à ouvrir, résistance à la rétropulsion.", kind: "signe" },
      { label: "Le nerf optique souffre", detail: "PIO très élevée, DPAR, mouvements limités, vision qui chute.", kind: "lesion" },
      { label: "Perte de vision définitive", detail: "Le nerf et la rétine ne tolèrent cette pression que peu de temps : intervenir dans les 2 heures.", kind: "complication" }
    ],
    levers: [
      { at: 1, label: "Canthotomie et cantholyse", detail: "Couper le canthus latéral puis la branche inférieure du tendon canthal latéral : la paupière lâche, l’orbite se décomprime." },
      { at: 3, label: "Sans attendre l’imagerie", detail: "Le diagnostic est clinique ; la TDM vient après la décompression." },
      { at: 4, label: "Acétazolamide en appoint", detail: "Peut baisser la PIO, sans jamais retarder le geste." }
    ]
  },
  risk: [
    "Trauma du visage ou de l’orbite",
    "Chirurgie des paupières, de l’orbite ou des sinus ; injection rétrobulbaire",
    "Anticoagulant ou antiplaquettaire, trouble de la coagulation",
    "Toux, vomissements ou effort après une chirurgie"
  ],
  presentation: [
    "Douleur intense derrière l’œil, nausées",
    "Proptose, paupières tendues et ecchymotiques, difficiles à ouvrir",
    "Vision qui baisse, vision double, mouvements de l’œil limités",
    "Hémorragie sous-conjonctivale, chémosis"
  ],
  exam: {
    signs: [
      { sign: "Proptose tendue, résistance à la rétropulsion", why: "L’orbite est pleine : l’œil ne peut plus reculer." },
      { sign: "DPAR", why: "Le nerf optique souffre : signe d’urgence absolue." },
      { sign: "Baisse d’acuité", why: "Perte de vision en cours ; noter l’acuité avant et après le geste." },
      { sign: "PIO très élevée", why: "Reflète la pression dans l’orbite ; au-delà de 40 mmHg avec proptose : canthotomie. Ne pas la mesurer si le globe peut être ouvert." },
      { sign: "Mouvements de l’œil limités", why: "Annoncent l’atteinte du nerf, même avec une PIO normale." }
    ],
    tests: [
      { test: "Acuité, pupilles, PIO", when: "Tout trauma de l’orbite avec proptose", read: "Baisse de vision, DPAR ou PIO élevée avec proptose : décompression immédiate." },
      { test: "TDM des orbites", when: "Après la décompression, ou si le doute persiste et que la vision est intacte", read: "Collection derrière l’œil, globe étiré vers l’arrière, fracture associée." }
    ]
  },
  ddx: [
    { dx: "Globe ouvert", clue: "Pupille en goutte, Seidel, chémosis à 360° : canthotomie contre-indiquée ; coque et ophtalmologiste." },
    { dx: "Fracture de l’orbite", clue: "Énophtalmie plutôt que proptose, diplopie en élévation, joue engourdie." },
    { dx: "Cellulite orbitaire", clue: "Fièvre, sinusite, installation en jours plutôt qu’en minutes (module oculoplastie)." },
    { dx: "Hématome des paupières seul", clue: "Paupières gonflées mais orbite souple, vision et pupilles normales." }
  ],
  redFlags: [
    "Proptose tendue après un trauma ou une chirurgie : hématome rétrobulbaire",
    "Baisse de vision, DPAR ou PIO > 40 mmHg avec proptose : canthotomie sans attendre l’imagerie",
    "Sous anticoagulant : saignement plus fréquent et plus abondant"
  ],
  cat: {
    vignette: "Homme de 78 ans sous apixaban, chute sur le visage : œil gauche proptosé et dur, paupières tendues, vision 6/60, DPAR gauche.",
    algo: [
      { q: "Proptose tendue après trauma ou chirurgie ?", yes: "", yesGo: 1, no: "Autre cause : fracture, cellulite, globe ouvert (fiches dédiées)." },
      { q: "Globe ouvert possible ?", yes: { t: "Pas de canthotomie : coque rigide, ophtalmologiste immédiatement.", urgent: true }, no: "", noGo: 2 },
      { q: "Baisse de vision, DPAR ou PIO > 40 mmHg ?", yes: { t: "Canthotomie et cantholyse maintenant, avant la TDM.", urgent: true }, yesGo: 3, no: { t: "TDM et ophtalmologiste immédiatement ; réexaminer souvent.", urgent: true } },
      { q: "Vision et PIO meilleures après le geste ?", yes: "TDM des orbites ; surveiller vision et pupilles.", no: { t: "Vérifier la cantholyse inférieure, puis couper la supérieure.", urgent: true } }
    ],
    phases: [
      { phase: "medical", items: ["Appoint possible : acétazolamide IV 500 mg ou mannitol IV, antiémétique, antitussif ; jamais à la place du geste", "Anticoagulant : conduite discutée avec l’équipe selon son indication"] },
      { phase: "chirurgie", items: ["Canthotomie latérale et cantholyse inférieure au chevet, sous anesthésie locale : le geste qui sauve", "Évacuation de l’hématome au bloc si la pression reste haute"] },
      { phase: "suivi", items: ["Acuité, pupilles et PIO répétées ; la plaie du canthus est réparée plus tard, souvent sans difficulté"] }
    ],
    local: "Au Québec, le geste est fait par l’urgentologue formé ou l’ophtalmologiste de garde. Si la vision baisse, décomprimer avant tout transfert : le délai utile se compte en heures."
  },
  treatments: [
    { name: "Canthotomie latérale et cantholyse inférieure", how: "Anesthésie locale avec adrénaline, pince 20 secondes à 2 minutes sur le canthus, incision de 1 à 2 cm, puis section de la branche inférieure du tendon canthal latéral.", why: "Baisse de vision, DPAR, PIO élevée ou proptose tendue après un trauma ou une chirurgie.", pros: "Au chevet, en quelques minutes ; fait chuter la pression de l’orbite.", cons: "Geste invasif ; contre-indiqué si le globe peut être ouvert.", cx: "Saignement, infection, lésion de la glande lacrymale ou du muscle droit latéral, paupière mal positionnée." },
    { name: "Traitement médical d’appoint", how: "Acétazolamide IV 500 mg ; parfois corticoïde IV.", why: "Baisser la PIO en complément du geste.", pros: "Simple.", cons: "Ne remplace jamais la décompression.", cx: "Selon l’agent." },
    { name: "Évacuation chirurgicale", how: "Drainage de l’hématome ou décompression au bloc.", why: "Pression qui reste haute après la cantholyse.", pros: "Traite la cause.", cons: "Bloc opératoire, délai.", cx: "Selon le geste." }
  ],
  pearls: [
    { q: "Pourquoi ne pas attendre la TDM ?", a: "Le diagnostic est clinique et le nerf optique souffre en quelques heures : intervenir dans les 2 heures. La TDM vient après la décompression." },
    { q: "Que coupes-tu, exactement ?", a: "Le canthus latéral sur 1 à 2 cm, puis la branche inférieure du tendon canthal latéral, en visant vers le bas et le rebord. La paupière inférieure doit devenir libre ; sinon, la cantholyse est incomplète." },
    { q: "Quand la canthotomie est-elle contre-indiquée ?", a: "Quand le globe peut être ouvert (pupille irrégulière, hyphéma, iris hernié, Seidel) : la contre-indication est absolue. Coque rigide et ophtalmologiste immédiatement." }
  ],
  sources: [
    "EyeWiki (AAO) : Retrobulbar Hemorrhage (consulté le 13 déc. 2026)",
    "Manuel Merck (MSD) : How To Do Lateral Canthotomy (Brady CJ, révision 2025)",
    "Lateral canthotomy and cantholysis: a simple, vision-saving procedure, CJEM 2002;4(1):49-52"
  ],
  treatment: {
    delai: "immediat",
    first: [
      "**Toi** : acuité, pupilles, PIO ; si baisse de vision, DPAR ou PIO > 40 mmHg avec proptose, canthotomie et cantholyse inférieure maintenant, puis TDM.",
      "**Ophtalmologiste** : complète la décompression, évacue l’hématome au bloc si besoin."
    ],
    refer: "Référer en ophtalmologie : immédiatement, en appelant pendant que la décompression se prépare ; ne pas attendre l’imagerie ni le transfert si la vision baisse.",
    pitfall: [
      "**Attendre la TDM** avant la canthotomie : le nerf optique se perd pendant l’attente.",
      "**Canthotomie sur un globe ouvert** : contre-indication absolue ; chercher d’abord pupille irrégulière, hyphéma, Seidel."
    ],
    qc: ["Décomprimer avant tout transfert si la vision baisse.", "Sous anticoagulant : conduite discutée avec l’équipe, après le geste."]
  }
},
{
  id: "u-fracture-orbite",
  module: "E",
  order: 6,
  title: "Fracture du plancher de l’orbite",
  en: "Orbital floor fracture",
  tags: ["urgent", "highyield", "piege"],
  oneLiner: "Diplopie en élévation, joue engourdie : TDM, ne pas se moucher ; enfant à l’œil blanc qui vomit : trappe, chirurgie urgente.",
  definition: "Un choc sur l’œil fait monter la pression dans l’orbite et casse son plancher vers le sinus maxillaire. Chez l’enfant, l’os se referme comme une trappe sur le muscle : urgence chirurgicale.",
  anatomy: {
    text: "Le plancher de l’orbite est le toit du sinus maxillaire : un os très mince, traversé par le nerf infraorbitaire (V2), qui donne la sensibilité de la joue et de la lèvre supérieure. Le muscle droit inférieur repose juste au-dessus. Chez l’enfant, l’os est souple : il plie et revient en place."
  },
  compare: {
    title: "Coupe frontale : plancher normal ou fracture ?",
    normal: { figure: { type: "urg", cas: "plancher-normal" }, caption: "Plancher intact, droit inférieur au-dessus" },
    patho: { figure: { type: "urg", cas: "fracture" }, caption: "Plancher enfoncé dans le sinus",
      reveal: ["Plancher cassé et enfoncé dans le sinus maxillaire.", "Graisse et droit inférieur descendent dans la fracture : l’œil ne monte plus.", "Le nerf infraorbitaire (point jaune) passe dans le plancher : joue engourdie."] }
  },
  causal: {
    title: "Du choc à la trappe",
    steps: [
      { label: "Choc direct sur l’œil", detail: "Balle, poing, coude, genou : la pression monte d’un coup dans l’orbite.", kind: "cause" },
      { label: "Le plancher cède", detail: "L’os le plus mince casse vers le sinus maxillaire ; graisse et muscle peuvent y glisser.", kind: "mecanisme" },
      { label: "Muscle retenu, nerf touché", detail: "Diplopie en élévation, joue et lèvre supérieure engourdies (V2), air dans l’orbite.", kind: "signe" },
      { label: "Enfant : la trappe se referme", detail: "L’os souple revient en place et pince le droit inférieur : peu de signes externes, œil blanc.", kind: "lesion" },
      { label: "Muscle pincé, réflexe vagal", detail: "Nausées, vomissements, bradycardie (réflexe oculocardiaque) ; le muscle souffre s’il reste pincé.", kind: "complication" }
    ],
    levers: [
      { at: 2, label: "Ne pas se moucher", detail: "Pendant 4 à 6 semaines : l’air du sinus passerait dans l’orbite." },
      { at: 4, label: "Chirurgie urgente", detail: "Trappe avec muscle incarcéré : libérer le muscle idéalement dans les 24 à 48 h, d’autant plus tôt que l’enfant est jeune." },
      { at: 1, label: "Chirurgie différée", detail: "Adulte sans incarcération : attendre au moins 14 jours ; opérer si la diplopie gênante persiste." }
    ]
  },
  risk: [
    "Sports de balle ou de contact, coup de poing, chute",
    "Enfant ou adolescent : fracture en trappe",
    "Accident de la route, agression"
  ],
  presentation: [
    "Vision double en regardant en haut ou en bas",
    "Joue, aile du nez et lèvre supérieure engourdies",
    "Paupières enflées qui crépitent après s’être mouché (air)",
    "Œil enfoncé (énophtalmie), souvent quelques jours plus tard",
    "Enfant : œil blanc, nausées, vomissements, douleur aux mouvements des yeux"
  ],
  exam: {
    signs: [
      { sign: "Élévation limitée, diplopie en haut", why: "Droit inférieur ou graisse retenus dans la fracture." },
      { sign: "Hypoesthésie de la joue (V2)", why: "Le nerf infraorbitaire passe dans le plancher." },
      { sign: "Emphysème des paupières ou de l’orbite", why: "L’air du sinus passe par la fracture." },
      { sign: "Énophtalmie", why: "Le contenu de l’orbite fuit vers le sinus ; souvent retardée." },
      { sign: "Nausées, bradycardie aux mouvements des yeux", why: "Réflexe oculocardiaque : muscle incarcéré, surtout chez l’enfant." }
    ],
    tests: [
      { test: "Examen complet de l’œil", when: "Toute fracture de l’orbite", read: "Écarter d’abord globe ouvert, hyphéma, décollement, hématome rétrobulbaire." },
      { test: "TDM des orbites en coupes fines, reconstructions coronales", when: "Diplopie, hypoesthésie, énophtalmie ou choc important", read: "Fracture, hernie de graisse ou de muscle ; une trappe peut paraître presque normale." }
    ]
  },
  ddx: [
    { dx: "Œdème sans fracture", clue: "Mouvements limités par l’enflure, sans hypoesthésie ; mieux en quelques jours." },
    { dx: "Hématome rétrobulbaire", clue: "Proptose tendue plutôt qu’énophtalmie, PIO élevée, DPAR." },
    { dx: "Globe ouvert", clue: "Pupille en goutte, Seidel : passe avant la fracture." },
    { dx: "Paralysie d’un nerf oculomoteur", clue: "Diplopie sans fracture, souvent après un trauma crânien (module neuro)." }
  ],
  redFlags: [
    "Rupture du globe possible, ou acuité de 6/12 (20/40) ou moins : référence urgente",
    "Diplopie binoculaire en soulevant la paupière (regard en haut), avec œdème : référence urgente",
    "Muscle incarcéré (élévation impossible, douleur) ou enfant à l’œil blanc, nausées, bradycardie : chirurgie urgente"
  ],
  cat: {
    vignette: "Garçon de 12 ans, coup de genou au soccer : œil droit blanc, ne monte plus, nausées, pouls à 48.",
    algo: [
      { q: "Globe ouvert possible, DPAR ou proptose tendue ?", yes: { t: "Globe ouvert ou hématome rétrobulbaire : fiches dédiées, immédiatement.", urgent: true }, no: "", noGo: 1 },
      { q: "Enfant, œil blanc, nausées ou bradycardie ?", yes: { t: "Trappe : TDM, chirurgien de l’orbite immédiatement.", urgent: true }, no: "", noGo: 2 },
      { q: "Acuité ≤ 6/12, diplopie paupière soulevée ou muscle incarcéré ?", yes: { t: "Référence urgente en ophtalmologie, immédiatement.", urgent: true }, no: "", noGo: 3 },
      { q: "Fracture sans ces critères ?", yes: "TDM, pas de mouchage, ophtalmologiste en consultation dans 1 à 2 semaines.", no: "Contusion : examen complet de l’œil, consignes de retour." }
    ],
    phases: [
      { phase: "observation", items: ["Ne pas se moucher ; éviter éternuements forcés, efforts, natation et plongée pendant 4 à 6 semaines"] },
      { phase: "medical", items: ["Œdème qui empêche d’ouvrir l’œil : prednisone 1 mg/kg pendant 7 jours, puis dégression sur 4 jours, avec céphalexine ou clindamycine (Gram positif)"] },
      { phase: "chirurgie", items: ["Trappe ou incarcération sévère : libérer le muscle idéalement dans les 24 à 48 h", "Adulte sans incarcération : attendre au moins 14 jours ; opérer si une diplopie gênante persiste après 2 à 3 semaines ou si l’énophtalmie gêne ; décision vers 3 à 4 semaines"] },
      { phase: "suivi", items: ["Ophtalmologiste en consultation dans 1 à 2 semaines : diplopie, énophtalmie, sensibilité de la joue"] }
    ],
    local: "Au Québec, selon le centre, la fracture de l’orbite est opérée par l’ophtalmologiste (oculoplastie), la chirurgie plastique ou la chirurgie maxillo-faciale. Un enfant avec une trappe est transféré sans délai vers un centre pédiatrique."
  },
  treatments: [
    { name: "Précautions sinusiennes", how: "Ne pas se moucher ; éviter éternuements forcés, efforts, natation et plongée pendant 4 à 6 semaines.", why: "Toute fracture du plancher, qui ouvre l’orbite sur le sinus.", pros: "Évite l’emphysème et l’infection de l’orbite.", cons: "Contraignant.", cx: "Emphysème de l’orbite." },
    { name: "Libération urgente (trappe)", how: "Chirurgie : dégager le muscle pincé et réparer le plancher.", why: "Enfant avec trappe, incarcération sévère, réflexe oculocardiaque.", pros: "Évite la fibrose du muscle et la diplopie permanente.", cons: "Anesthésie générale sans attendre.", cx: "Diplopie résiduelle, hypoesthésie." },
    { name: "Réparation différée (adulte)", how: "Implant sur le plancher après au moins 2 semaines.", why: "Diplopie gênante qui persiste 2 à 3 semaines après le trauma.", pros: "Laisse l’œdème régresser ; la diplopie s’améliore souvent seule.", cons: "Inutile chez beaucoup.", cx: "Infection, déplacement de l’implant, rarement baisse de vision." }
  ],
  pearls: [
    { q: "Enfant après un coup à l’œil : œil blanc, vomissements, TDM presque normale. Tu rassures ?", a: "Non. Dans la fracture en trappe, l’os revient en place et la TDM peut paraître normale : l’incarcération est un diagnostic clinique. Élévation limitée, nausées, bradycardie : chirurgie urgente." },
    { q: "Pourquoi la joue est-elle engourdie ?", a: "Le nerf infraorbitaire (V2) passe dans le plancher de l’orbite : la fracture l’étire ou le comprime. Il donne la sensibilité de la joue, de l’aile du nez et de la lèvre supérieure." },
    { q: "Pourquoi interdire de se moucher ?", a: "La fracture ouvre l’orbite sur le sinus : se moucher y pousse de l’air et des germes ; les paupières gonflent et crépitent, et l’orbite peut s’infecter." }
  ],
  sources: [
    "CMAJ, « Orbital floor fracture » (Five things to know), 2021;193(8):E289 (consulté le 19 déc. 2026)",
    "EyeWiki (AAO) : Orbital Floor Fracture (consulté le 13 déc. 2026)",
    "EyeWiki (AAO) : White-Eyed Blow Out Fracture (consulté le 13 déc. 2026)"
  ],
  treatment: {
    delai: "immediat",
    first: [
      "**Toi** : acuité, pupilles, mouvements des yeux, sensibilité de la joue ; écarter globe ouvert et hématome rétrobulbaire ; TDM des orbites en coupes fines.",
      "**Chirurgien de l’orbite** : libère une trappe sans attendre ; sinon décide après environ 2 semaines."
    ],
    refer: "Référer : immédiatement si rupture du globe possible, acuité de 6/12 (20/40) ou moins, diplopie binoculaire paupière soulevée avec œdème, incarcération ou trappe de l’enfant ; sinon en consultation dans 1 à 2 semaines.",
    pitfall: [
      "**Se fier à l’œil blanc et à une TDM presque normale** chez l’enfant : la trappe passe inaperçue et le muscle souffre.",
      "**Se moucher** dans les semaines qui suivent : l’air du sinus passe dans l’orbite."
    ],
    qc: ["Selon le centre : ophtalmologie (oculoplastie), chirurgie plastique ou maxillo-faciale.", "Enfant avec une trappe : transfert sans délai vers un centre pédiatrique."]
  }
},
{
  id: "u-hyphema",
  module: "E",
  order: 4,
  title: "Hyphéma traumatique",
  en: "Traumatic hyphaema",
  tags: ["urgent", "frequent", "piege"],
  oneLiner: "Sang dans la chambre antérieure après un choc : écarter un globe ouvert, PIO, drépanocytose, tête surélevée ; ophtalmologiste immédiatement.",
  definition: "Un choc sur l’œil déchire un vaisseau de l’iris ou de l’angle : le sang se dépose au fond de la chambre antérieure. Les dangers : le resaignement des premiers jours et la PIO qui monte.",
  anatomy: {
    text: "La chambre antérieure, entre la cornée et l’iris, contient l’humeur aqueuse, qui sort par le trabéculum dans l’angle. Un choc étire brusquement l’iris et l’angle : un petit vaisseau se rompt, et les globules rouges peuvent boucher le trabéculum."
  },
  causal: {
    title: "Du choc au trabéculum bouché",
    steps: [
      { label: "Choc sur l’œil", detail: "Balle, rondelle de hockey, poing, élastique : le globe est écrasé d’avant en arrière.", kind: "cause" },
      { label: "Un vaisseau se rompt", detail: "Déchirure de l’iris ou du corps ciliaire dans l’angle ; le sang tombe au fond de la chambre.", kind: "lesion" },
      { label: "Le sang bouche la sortie", detail: "Globules rouges et caillot obstruent le trabéculum : la PIO monte.", kind: "mecanisme" },
      { label: "Resaignement", detail: "Surtout dans les 5 premiers jours, souvent plus grave que le premier saignement.", kind: "complication" },
      { label: "Cornée tachée, nerf abîmé", detail: "Une PIO haute qui dure tache la cornée de sang et abîme le nerf optique, plus vite chez le drépanocytaire.", kind: "complication" }
    ],
    levers: [
      { at: 3, label: "Tête surélevée, coque, repos", detail: "Le sang se dépose en bas, loin de l’axe visuel ; pas d’AAS ni d’AINS, qui favorisent le resaignement." },
      { at: 2, label: "Baisser la PIO", detail: "Bêtabloquant topique d’abord ; chez le drépanocytaire, ni inhibiteur de l’anhydrase carbonique ni hyperosmotique." },
      { at: 4, label: "Lavage de la chambre", detail: "PIO non contrôlée, hyphéma total qui persiste, cornée qui se tache : chirurgie." }
    ]
  },
  risk: [
    "Sports de balle et de bâton (hockey, squash, baseball), élastiques, jouets projectiles",
    "Drépanocytose ou trait drépanocytaire",
    "Anticoagulant, antiplaquettaire, AAS"
  ],
  presentation: [
    "Vision floue après un choc, parfois très baissée",
    "Sang déposé en niveau au bas de la chambre ; parfois seulement en suspension (microhyphéma)",
    "Douleur, photophobie ; nausées si la PIO monte"
  ],
  exam: {
    signs: [
      { sign: "Niveau de sang dans la chambre (grade I à IV)", why: "Moins du tiers, du tiers à la moitié, plus de la moitié, total : guide le suivi." },
      { sign: "PIO", why: "Peut monter en heures ou en jours ; à mesurer, sauf si un globe ouvert est possible." },
      { sign: "Signes de globe ouvert", why: "Pupille en goutte, Seidel, chémosis à 360° : passent avant tout (fiche Globe ouvert)." },
      { sign: "Hyphéma total sombre", why: "Caillot qui bloque la circulation de l’humeur aqueuse : PIO très élevée, cornée menacée." }
    ],
    tests: [
      { test: "Dépistage de la drépanocytose", when: "Patient à risque (origine africaine ou antillaise) dont le statut est inconnu", read: "Positif : seuils de PIO plus bas, ni inhibiteur de l’anhydrase carbonique ni hyperosmotique." },
      { test: "TDM des orbites", when: "Choc violent, globe ouvert ou fracture possibles", read: "Corps étranger, fracture, contour du globe." },
      { test: "Gonioscopie, plus tard", when: "Après la résorption, par l’ophtalmologiste", read: "Récession de l’angle : risque de glaucome des années plus tard." }
    ]
  },
  ddx: [
    { dx: "Globe ouvert", clue: "Pupille en goutte, Seidel, chémosis à 360° : coque, pas de PIO." },
    { dx: "Hyphéma spontané", clue: "Sans trauma : néovaisseaux (diabète, occlusion veineuse), implant, anticoagulant ; chercher la cause." },
    { dx: "Hypopyon", clue: "Niveau blanc-jaune de pus, pas de sang : endophtalmie, kératite, uvéite (fiches dédiées, dont Uvéite antérieure aiguë)." }
  ],
  redFlags: [
    "Pupille en goutte ou Seidel positif : traiter d’abord comme un globe ouvert",
    "PIO élevée, hyphéma total ou sombre : ophtalmologiste immédiatement",
    "Drépanocytose ou trait : seuils de PIO plus bas, pas d’inhibiteur de l’anhydrase carbonique"
  ],
  cat: {
    vignette: "Garçon de 14 ans, rondelle de hockey dans l’œil droit : vision floue, niveau de sang au tiers inférieur de la chambre.",
    algo: [
      { q: "Pupille en goutte, Seidel ou chémosis à 360° ?", yes: { t: "Globe ouvert : coque, pas de PIO, ophtalmologiste immédiatement.", urgent: true }, no: "", noGo: 1 },
      { q: "Drépanocytose ou trait drépanocytaire ?", yes: { t: "Ni IAC ni hyperosmotique ; seuils de PIO plus bas.", urgent: true }, yesGo: 2, no: "", noGo: 2 },
      { q: "PIO élevée ou hyphéma total ?", yes: { t: "Bêtabloquant topique, ophtalmologiste immédiatement.", urgent: true }, yesGo: 3, no: "Tête surélevée, coque, repos ; ophtalmologiste immédiatement.", noGo: 3 },
      { q: "Nouveau saignement dans les jours suivants ?", yes: { t: "Revoir immédiatement : PIO, lavage possible.", urgent: true }, no: "Contrôles rapprochés les 5 premiers jours." }
    ],
    phases: [
      { phase: "observation", items: ["Tête surélevée à 45° ou plus, coque rigide, repos relatif ; analgésie sans AAS ni AINS"] },
      { phase: "medical", items: ["Cycloplégique (atropine 1 %) et corticoïde topique (acétate de prednisolone 1 %) selon l’ophtalmologiste", "PIO élevée : bêtabloquant topique d’abord ; drépanocytose : éviter IAC, hyperosmotiques et apraclonidine"] },
      { phase: "chirurgie", items: ["Lavage de la chambre si PIO non contrôlée (≥ 50 mmHg plus de 5 jours ; > 25 mmHg plus de 24 h chez le drépanocytaire), hyphéma total qui persiste ou cornée qui se tache"] },
      { phase: "suivi", items: ["Contrôles rapprochés les 5 premiers jours (resaignement) ; à long terme, cataracte, récession de l’angle, glaucome"] }
    ],
    local: "Au Québec, l’hyphéma traumatique est vu sans délai par l’ophtalmologiste de garde ; la plupart des patients sont ensuite suivis en clinique externe, avec des visites rapprochées."
  },
  treatments: [
    { name: "Mesures générales", how: "Tête surélevée à 45° ou plus, coque rigide, repos relatif, acétaminophène plutôt qu’AAS ou AINS.", why: "Tout hyphéma traumatique.", pros: "Le sang se dépose loin de l’axe ; moins de resaignement.", cons: "Contraignant quelques jours.", cx: "Aucune." },
    { name: "Traitement topique", how: "Cycloplégique (spasme, photophobie) et corticoïde selon l’ophtalmologiste ; bêtabloquant si la PIO monte.", why: "Inflammation, PIO élevée.", pros: "Simple, en clinique externe.", cons: "Suivi rapproché nécessaire.", cx: "Selon l’agent." },
    { name: "Lavage de la chambre antérieure", how: "Évacuation du sang au bloc.", why: "PIO non contrôlée, hyphéma total qui persiste, cornée qui se tache.", pros: "Protège le nerf optique et la cornée.", cons: "Rarement nécessaire ; risque opératoire.", cx: "Resaignement, lésion du cristallin." }
  ],
  pearls: [
    { q: "Pourquoi demander si le patient est drépanocytaire ?", a: "Les globules rouges falciformes bouchent plus facilement le trabéculum et le nerf optique tolère moins la PIO. On évite les inhibiteurs de l’anhydrase carbonique et les hyperosmotiques, et on opère plus tôt (PIO > 25 mmHg plus de 24 h)." },
    { q: "Quand le resaignement survient-il ?", a: "Surtout dans les 5 premiers jours, et il est souvent plus grave que le premier saignement : d’où le repos et les contrôles rapprochés." },
    { q: "Pourquoi pas d’AAS ni d’AINS contre la douleur ?", a: "Ils augmentent le risque de resaignement. On donne de l’acétaminophène." }
  ],
  sources: [
    "EyeWiki (AAO) : Hyphema (consulté le 13 déc. 2026)",
    "AAO YO Info : 5 pearls for managing hyphema (Schmuter, Armstrong, Justin, 2024)"
  ],
  treatment: {
    delai: "immediat",
    first: [
      "**Toi** : acuité, écarter un globe ouvert, PIO, drépanocytose ; tête surélevée, coque, analgésie sans AAS ni AINS.",
      "**Ophtalmologiste** : grade, PIO, cycloplégique et corticoïde ; contrôles rapprochés les 5 premiers jours."
    ],
    refer: "Référer en ophtalmologie : immédiatement pour tout hyphéma traumatique ; resaignement et PIO se surveillent de près les 5 premiers jours.",
    pitfall: [
      "**Inhibiteur de l’anhydrase carbonique** (acétazolamide, dorzolamide) chez le drépanocytaire : il favorise la falciformation dans l’œil.",
      "**AAS ou AINS** contre la douleur : ils favorisent le resaignement."
    ],
    qc: ["Ophtalmologiste de garde sans délai ; suivi souvent en clinique externe.", "Sport : protection des yeux (visière ou grille au hockey)."]
  }
},
{
  id: "u-corps-etranger",
  module: "E",
  order: 7,
  title: "Corps étranger de la cornée",
  en: "Corneal foreign body",
  tags: ["frequent", "highyield", "piege"],
  oneLiner: "Sensation de grain après un meulage : éverser la paupière, retirer à l’aiguille sous lampe à fente ; projectile rapide : TDM, globe ouvert possible.",
  definition: "Une particule de métal, de verre ou de végétal se fiche dans la surface de la cornée ou sous la paupière. Le plus souvent bénigne une fois retirée, elle cache parfois une plaie pénétrante ou un corps étranger dans l’œil.",
  anatomy: {
    text: "L’épithélium, en surface de la cornée, se répare en 1 à 3 jours ; le stroma, dessous, cicatrise lentement et peut garder une opacité. Un éclat de fer s’oxyde en quelques heures et laisse un anneau de rouille dans le stroma superficiel. Une particule restée sous la paupière supérieure griffe la cornée à chaque clignement.",
    figure: { type: "cornea", highlight: ["epithelium", "stroma"] }
  },
  compare: {
    title: "Fluorescéine au bleu cobalt : normal ou corps étranger caché ?",
    normal: { figure: { type: "fluo", pattern: "normal" }, caption: "Aucune prise de fluorescéine" },
    patho: { figure: { type: "fluo", pattern: "fb-tracking" }, caption: "Rayures verticales vertes",
      reveal: ["Fines rayures verticales qui prennent la fluorescéine : une particule sous la paupière supérieure griffe la cornée à chaque clignement.", "Éverser la paupière supérieure et balayer le cul-de-sac avec un coton-tige humide.", "Rayures qui persistent après le retrait : revoir dans 1 à 2 jours."] }
  },
  causal: {
    title: "De l’éclat projeté à la cornée blessée",
    steps: [
      { label: "Particule projetée", detail: "Meulage, soudure, coupe ou martelage de métal, vent, branche ; le plus souvent sans lunettes de protection.", kind: "cause" },
      { label: "Fichée dans la cornée", detail: "Elle s’incruste dans l’épithélium ou le stroma superficiel ; sous la paupière, elle raye la cornée à chaque clignement.", kind: "mecanisme" },
      { label: "Grain, larmes, photophobie", detail: "Douleur au clignement, œil rouge ; prise de fluorescéine autour de la particule.", kind: "signe" },
      { label: "Anneau de rouille", detail: "Un éclat de fer s’oxyde en quelques heures : halo brun qui irrite et retarde la guérison.", kind: "lesion" },
      { label: "Infection, cicatrice, globe ouvert", detail: "Ulcère infecté (végétal, lentilles), opacité dans l’axe ; projectile rapide : plaie pénétrante cachée.", kind: "complication" }
    ],
    levers: [
      { at: 0, label: "Lunettes de protection", detail: "Certifiées CSA pour meuler, souder ou couper : elles préviennent la plupart de ces blessures." },
      { at: 1, label: "Retrait sous lampe à fente", detail: "Goutte anesthésiante, coton-tige humide ou aiguille 25 ou 27 G tenue de côté ; éverser la paupière supérieure." },
      { at: 4, label: "Antibiotique topique", detail: "Jusqu’à la guérison de l’épithélium ; porteur de lentilles : couverture antipseudomonas." }
    ]
  },
  risk: [
    "Meuler, souder, couper ou marteler du métal sans lunettes",
    "Jardinage, branches, travail de la terre (débris végétal : risque d’infection fongique)",
    "Port de lentilles cornéennes",
    "Perçage au-dessus de la tête, vent, sable"
  ],
  presentation: [
    "Sensation de grain, douleur au clignement",
    "Larmoiement, photophobie, œil rouge",
    "Point brun ou noir sur la cornée, parfois entouré d’un halo de rouille",
    "Rayures verticales à la fluorescéine : particule sous la paupière supérieure"
  ],
  exam: {
    signs: [
      { sign: "Histoire et acuité de chaque œil", why: "Type et vitesse du projectile, délai, lentilles ; une baisse marquée fait chercher une atteinte de l’axe ou une plaie." },
      { sign: "Éversion de la paupière supérieure", why: "Une particule sous la paupière donne des rayures verticales ; sans éversion, elle passe inaperçue." },
      { sign: "Particule et anneau de rouille à la lampe à fente", why: "Profondeur, position par rapport à l’axe visuel ; l’anneau de rouille se retire aussi." },
      { sign: "Seidel, pupille, chambre antérieure", why: "Ruisseau de fluorescéine, pupille irrégulière, chambre plate : globe ouvert, ne rien retirer." },
      { sign: "Infiltrat blanc autour de la particule", why: "Infection débutante : culture et ophtalmologiste, surtout si végétal ou lentilles." }
    ],
    tests: [
      { test: "Fluorescéine au bleu cobalt", when: "Tout œil avec sensation de corps étranger", read: "Prise autour de la particule ; rayures verticales = particule sous la paupière ; ruisseau vert = Seidel positif." },
      { test: "TDM des orbites en coupes fines", when: "Projectile à haute vitesse (marteau sur métal, meuleuse), Seidel ou pupille irrégulière", read: "Corps étranger dans l’œil ; jamais d’IRM tant qu’un métal est possible." },
      { test: "Lampe de Wood", when: "Pas de lampe à fente", read: "Sensibilité de 52 % pour la fluorescéine : un examen négatif ne rassure pas ; revoir si les symptômes durent 24 h." }
    ]
  },
  ddx: [
    { dx: "Abrasion cornéenne", clue: "Défaut épithélial sans particule ; ongle, branche, lentille (fiche Érosion)." },
    { dx: "Corps étranger intraoculaire", clue: "Marteau sur métal, meuleuse : plaie d’entrée minuscule, parfois peu de douleur ; TDM." },
    { dx: "Kératite par ultraviolets", clue: "Deux yeux, quelques heures après une soudure : fine kératite ponctuée, sans particule." },
    { dx: "Kératite infectieuse", clue: "Infiltrat blanc, réaction de chambre, porteur de lentilles : fiche Kératite bactérienne." }
  ],
  redFlags: [
    "Marteau sur métal ou meuleuse : corps étranger dans l’œil jusqu’à preuve du contraire, TDM",
    "Seidel positif ou pupille irrégulière : globe ouvert, ne rien retirer",
    "Infiltrat, ulcère, hyphéma, hypopyon ou baisse nette d’acuité : ophtalmologiste"
  ],
  cat: {
    vignette: "Homme de 45 ans, meulait sans lunettes : grain dans l’œil droit depuis hier. Point brun à 4 h, halo de rouille, Seidel négatif.",
    algo: [
      { q: "Marteau sur métal, Seidel ou pupille irrégulière ?", yes: { t: "Globe ouvert possible : coque, TDM, ophtalmologiste immédiatement.", urgent: true }, no: "", noGo: 1 },
      { q: "Particule visible à la lampe à fente ?", yes: "", yesGo: 2, no: "", noGo: 3 },
      { q: "Superficielle, hors de l’axe, sans infiltrat ?", yes: "Retirer : coton-tige humide ou aiguille ; antibiotique topique.", no: { t: "Centrale, profonde ou infiltrat : ophtalmologiste dans les 24 h.", urgent: true } },
      { q: "Rayures verticales à la fluorescéine ?", yes: "Éverser la paupière supérieure, balayer le cul-de-sac.", no: "Abrasion seule : fiche Érosion." }
    ],
    phases: [
      { phase: "medical", items: ["Après le retrait : antibiotique topique à large spectre (onguent d’érythromycine ou de bacitracine-polymyxine B) ; lentilles : fluoroquinolone (antipseudomonas)", "Analgésique par la bouche ; tétanos si indiqué ; ni AINS topique, ni corticoïde, ni cycloplégique, ni pansement : aucun bénéfice démontré"] },
      { phase: "chirurgie", items: ["Anneau de rouille : aiguille ou petite fraise à basse vitesse, souvent par l’ophtalmologiste", "Particule profonde ou plaie pénétrante : retrait au bloc"] },
      { phase: "suivi", items: ["Revoir à 24 h ; référer si les symptômes persistent ou s’aggravent (plus tôt si la douleur augmente)", "Pas de lentilles jusqu’à la guérison ; lunettes de protection au travail"] }
    ],
    local: "Au Québec, la particule superficielle est souvent retirée à l’urgence par un médecin formé à la lampe à fente ; sinon, l’ophtalmologiste de garde la voit dans les 24 h. Accident de travail : formulaires de la CNESST."
  },
  treatments: [
    { name: "Retrait sous lampe à fente", how: "Goutte anesthésiante ; coton-tige humide pour une particule libre, aiguille 25 ou 27 G tenue de côté, jamais de face, pour une particule fichée.", why: "Particule superficielle, une fois un globe ouvert écarté.", pros: "Rapide ; soulage aussitôt.", cons: "Demande une lampe à fente et un geste formé.", cx: "Perforation si l’aiguille arrive de face ; cicatrice." },
    { name: "Retrait de l’anneau de rouille", how: "Aiguille ou petite fraise rotative à basse vitesse.", why: "Halo de rouille après un éclat de fer.", pros: "Soulage et accélère la guérison.", cons: "Parfois en deux temps ; souvent fait par l’ophtalmologiste.", cx: "Défaut épithélial plus large, cicatrice dans l’axe." },
    { name: "Antibiotique topique", how: "Onguent d’érythromycine ou de bacitracine-polymyxine B jusqu’à la guérison ; lentilles : fluoroquinolone.", why: "Défaut épithélial après le retrait.", pros: "Peut prévenir la surinfection ; simple, peu coûteux.", cons: "Doit couvrir Pseudomonas chez le porteur de lentilles.", cx: "Allergie de contact." }
  ],
  pearls: [
    { q: "Pourquoi éverser la paupière supérieure ?", a: "Une particule collée sous la paupière raye la cornée à chaque clignement : fines rayures verticales à la fluorescéine. Sans éversion, elle passe inaperçue et la douleur persiste." },
    { q: "Il frappait du métal au marteau, a senti un petit choc, a peu mal. Tu retires ce que tu vois ?", a: "Pas avant d’avoir écarté un corps étranger dans l’œil : un éclat très rapide entre par une plaie minuscule. Seidel, pupille, TDM des orbites ; jamais d’IRM." },
    { q: "Pourquoi tenir l’aiguille de côté ?", a: "Approchée de face, elle peut perforer la cornée si le patient bouge. De côté, le biseau soulève la particule ; le patient fixe une cible, la tête appuyée." }
  ],
  mnemonic: { title: "Corps étranger : « Éverse, Seidel, Scanne »", text: "**Éverse** la paupière, cherche un **Seidel**, **scanne** (TDM) si le projectile était rapide." },
  sources: [
    "CMAJ, « Clinical evaluation of corneal foreign bodies includes lid eversion and fluorescein staining » (Five things to know), 2022;194(11):E419 (consulté le 19 déc. 2026)",
    "EyeWiki (AAO) : Removal of Corneal Foreign Bodies (consulté le 16 déc. 2026)",
    "Manuel Merck (MSD), édition canadienne : Corneal Abrasions and Corneal Foreign Bodies (consulté le 16 déc. 2026)"
  ],
  treatment: {
    delai: "24h",
    first: [
      "**Toi** : acuité, éversion de la paupière, fluorescéine, Seidel ; projectile rapide : coque et TDM. Particule superficielle hors de l’axe : retrait à la lampe à fente si tu es formé, puis antibiotique topique.",
      "**Ophtalmologiste** : particule centrale ou profonde, anneau de rouille, infiltrat ; retrait au bloc si plaie pénétrante."
    ],
    refer: "Référer en ophtalmologie : dans les 24 h si la particule est centrale, profonde, avec rouille, infiltrat ou ulcère, si tu ne peux pas la retirer ou si les symptômes persistent à 24 h ; immédiatement si un globe ouvert ou un corps étranger intraoculaire est possible, sans retirer l’objet.",
    pitfall: [
      "**Goutte anesthésiante à emporter** : elle masque une kératite et empêche l’épithélium de guérir.",
      "**IRM**, ou retrait d’emblée, après un marteau sur métal : chercher d’abord un corps étranger dans l’œil (TDM)."
    ],
    qc: ["Accident de travail : formulaires de la CNESST.", "Lunettes de protection certifiées CSA pour meuler, souder ou couper."]
  }
},
{
  id: "u-plaie-paupiere",
  module: "E",
  order: 8,
  title: "Plaie de la paupière : bord libre et canalicule",
  en: "Eyelid laceration: lid margin and canaliculus",
  tags: ["frequent", "piege"],
  oneLiner: "Plaie de la paupière : examiner l’œil d’abord ; bord libre, canalicule ou graisse touchés : ophtalmologiste dans les 24 h.",
  definition: "Une plaie de paupière paraît banale, mais peut cacher un globe blessé. Bord libre ou canalicule touché : réparation précise, sinon encoche ou larmoiement.",
  anatomy: {
    text: "Le bord libre porte les cils en avant et une ligne grise au milieu : c’est le repère de la suture. Le canalicule, dans la paupière en dedans du point lacrymal, draine les larmes vers le sac. Le septum orbitaire retient la graisse : graisse visible, c’est un septum percé."
  },
  compare: {
    title: "Bord libre : intact ou coupé ?",
    normal: { figure: { type: "oculo", view: "lid-normal" }, caption: "Cils et orifices alignés" },
    patho: { figure: { type: "oculo", view: "lid-lac" }, caption: "Plaie du bord libre : encoche",
      reveal: ["Le bord libre est interrompu : cils et orifices manquent sur la plaie.", "Mal réalignée, la ligne grise laisse une encoche permanente.", "Plaie en dedans du point lacrymal : penser au canalicule."] }
  },
  causal: {
    title: "De la coupure à l’encoche ou au larmoiement",
    steps: [
      { label: "Coup, verre ou morsure", detail: "Poing, pare-brise, éclat de verre, morsure de chien : la paupière est coupée ou arrachée.", kind: "cause" },
      { label: "Bord libre interrompu", detail: "Cils et orifices manquent sur la plaie ; mal réalignée, elle laisse une encoche.", kind: "lesion" },
      { label: "Canalicule sectionné", detail: "Plaie en dedans du point lacrymal, surtout à la paupière inférieure : le drainage des larmes est coupé.", kind: "lesion" },
      { label: "Graisse ou ptosis", detail: "Graisse visible : septum percé ; paupière qui ne s’ouvre plus : releveur atteint.", kind: "signe" },
      { label: "Globe blessé derrière", detail: "Une plaie en apparence banale peut cacher un globe ouvert ou un corps étranger.", kind: "complication" }
    ],
    levers: [
      { at: 4, label: "Examiner l’œil d’abord", detail: "Acuité, pupille, lampe à fente ; coque et TDM si un globe ouvert est possible." },
      { at: 2, label: "Rechercher le canalicule", detail: "Plaie en dedans du point ou point déplacé : l’ophtalmologiste sonde, puis répare sur un tuteur." },
      { at: 1, label: "Réparation par plans", detail: "Ligne grise du bord libre d’abord, puis tarse et peau ; idéalement dans les 24 h." }
    ]
  },
  risk: [
    "Accident de la route, bris de pare-brise ou de verre",
    "Bagarre, coup de poing ou de bague",
    "Morsure, surtout de chien",
    "Chute sur un objet, sport de contact, clou ou hameçon"
  ],
  presentation: [
    "Plaie de la paupière, souvent avec ecchymose et œdème",
    "Bord libre interrompu, cils manquants, encoche",
    "Larmoiement dès le premier jour : canalicule",
    "Graisse jaune dans la plaie ou paupière qui s’ouvre mal : plaie profonde"
  ],
  exam: {
    signs: [
      { sign: "Acuité, pupilles, lampe à fente", why: "Une plaie palpébrale peut cacher une blessure du globe : l’examen de l’œil passe avant la suture." },
      { sign: "Bord libre : continuité, ligne grise", why: "Toute interruption du bord libre se répare par l’ophtalmologiste." },
      { sign: "Point lacrymal déplacé, plaie en dedans du point", why: "Atteinte du canalicule jusqu’à preuve du contraire." },
      { sign: "Graisse visible, ptosis", why: "Septum perforé ; releveur possiblement atteint." },
      { sign: "Angle interne lâche, front insensible", why: "Tendon canthal interne rompu ; plaie près du rebord supraorbitaire : nerf et orbite." }
    ],
    tests: [
      { test: "Exploration de la plaie, paupière éversée", when: "Toute plaie, après l’examen du globe", read: "Profondeur, corps étranger, graisse ; un débris végétal se cultive après son retrait." },
      { test: "Sondage ou irrigation du canalicule (ophtalmologiste)", when: "Point lacrymal déplacé ou plaie en dedans du point", read: "Sonde visible dans la plaie, ou liquide qui sort par la plaie : canalicule coupé." },
      { test: "TDM des orbites et du massif facial (jamais d’IRM)", when: "Trauma pénétrant ou contondant sévère", read: "Corps étranger, fracture, globe." }
    ]
  },
  ddx: [
    { dx: "Plaie superficielle simple", clue: "Horizontale, dans un pli, moins du quart de la paupière, bord libre intact : soins locaux." },
    { dx: "Globe ouvert", clue: "Baisse de vision, pupille en goutte, Seidel : passe avant la paupière (fiche Globe ouvert)." },
    { dx: "Ecchymose ou œdème sans plaie", clue: "Peau intacte, mouvements et vision normaux ; fracture à chercher (fiche Fracture du plancher)." },
    { dx: "Fracture du rebord ou de l’orbite", clue: "Diplopie, joue engourdie, emphysème : TDM." }
  ],
  redFlags: [
    "Baisse de vision, pupille irrégulière ou tissu qui sort : globe ouvert, ophtalmologiste immédiatement",
    "Bord libre interrompu, plaie en dedans du point ou point déplacé : ophtalmologiste dans les 24 h",
    "Graisse visible, ptosis ou angle interne lâche : plaie profonde, ophtalmologiste dans les 24 h"
  ],
  cat: {
    vignette: "Homme de 30 ans, coup de poing : plaie de 1 cm de la paupière inférieure droite, en dedans du point lacrymal ; larmoiement.",
    algo: [
      { q: "Baisse de vision, pupille irrégulière, tissu qui sort ?", yes: { t: "Globe ouvert : coque, TDM, ophtalmologiste immédiatement.", urgent: true }, no: "", noGo: 1 },
      { q: "Bord libre interrompu ou plaie près du point ?", yes: { t: "Bord libre ou canalicule : ophtalmologiste dans les 24 h.", urgent: true }, no: "", noGo: 2 },
      { q: "Graisse visible, ptosis ou angle interne lâche ?", yes: { t: "Septum, releveur ou tendon : ophtalmologiste dans les 24 h.", urgent: true }, no: "", noGo: 3 },
      { q: "Plaie horizontale, superficielle, moins du quart ?", yes: "Soins locaux : irrigation, pommade antibiotique ou colle.", no: "Plaie simple : suture fine, points retirés à 5 à 7 jours." }
    ],
    phases: [
      { phase: "medical", items: ["Irrigation au sérum physiologique, retrait des débris", "Antibiotique oral seulement si plaie souillée ou morsure (morsure : amoxicilline-clavulanate) ; tétanos et rage selon le protocole local"] },
      { phase: "chirurgie", items: ["Bord libre, canalicule, graisse, releveur ou tendon canthal interne : réparation au bloc par l’ophtalmologiste, idéalement dans les 12 à 24 h", "Canalicule : tuteur laissé environ 2 à 3 mois ; dans les séries, la réparation différée de quelques jours donne des résultats comparables si l’œil a été examiné d’urgence"] },
      { phase: "suivi", items: ["Points du bord libre retirés à 5 à 10 jours ; encoche, larmoiement et fermeture de la paupière revus à 3 à 6 mois"] }
    ],
    local: "Selon le centre, la plaie complexe de la paupière est réparée par l’ophtalmologie (oculoplastie) ou la chirurgie plastique. Morsure : tétanos et rage selon le protocole local."
  },
  treatments: [
    { name: "Soins locaux", how: "Irrigation au sérum physiologique, retrait des débris, pommade antibiotique ou colle tissulaire.", why: "Plaie horizontale, superficielle, dans un pli, moins du quart de la paupière, bord libre intact.", pros: "Aucune suture.", cons: "Réservé aux plaies simples.", cx: "Infection, cicatrice." },
    { name: "Suture fine d’une plaie simple", how: "Fil 6-0 ou 7-0 ; pas de points profonds entre le tarse et le rebord orbitaire, qui peuvent percer le septum.", why: "Plaie cutanée simple, sans atteinte du bord libre ni du canalicule.", pros: "Rapide, sans bloc.", cons: "Points à retirer vers 5 à 7 jours.", cx: "Infection, cicatrice hypertrophique." },
    { name: "Réparation du bord libre", how: "Au bloc : point de repère dans la ligne grise, puis tarse, bord libre et peau.", why: "Plaie qui interrompt le bord libre.", pros: "Évite l’encoche.", cons: "Bloc et ophtalmologiste.", cx: "Encoche, lagophtalmie, cicatrice." },
    { name: "Réparation du canalicule", how: "Au bloc : retrouver les deux bouts, les suturer sur un tuteur laissé environ 2 à 3 mois.", why: "Plaie en dedans du point lacrymal.", pros: "Rétablit le drainage des larmes.", cons: "Tuteur à retirer plus tard.", cx: "Larmoiement résiduel, ectropion, perte du tuteur." }
  ],
  pearls: [
    { q: "Une plaie de paupière en apparence banale : que fais-tu avant de la suturer ?", a: "Tu examines l’œil : acuité, pupille, lampe à fente. Une plaie palpébrale peut cacher un globe ouvert ou un corps étranger ; la suture vient après." },
    { q: "Pourquoi chercher le canalicule quand la plaie est en dedans du point lacrymal ?", a: "Le canalicule passe là. Non réparé, il laisse un larmoiement permanent. Un point déplacé ou un larmoiement dès le premier jour est un indice ; l’ophtalmologiste sonde et pose un tuteur." },
    { q: "Pourquoi tout repose-t-il sur la ligne grise ?", a: "C’est le repère du bord libre : mal réalignée, elle laisse une encoche permanente. Le premier point de la réparation passe par elle." }
  ],
  mnemonic: { title: "Avant de suturer", text: "**Œil d’abord**, puis **bord libre**, **canalicule**, **graisse**." },
  sources: [
    "EyeWiki (AAO) : Eyelid Laceration ; Canalicular Laceration (Trauma) (consulté le 20 déc. 2026)",
    "AAO Editors’ Choice : « Is canalicular laceration repair a true emergency? » (série de 334 patients, consulté le 19 déc. 2026)",
    "Gland Surg 2022;11(11):1801-7 : 338 lacérations canaliculaires réparées sur tuteur bicanaliculaire (PMC9742051)"
  ],
  treatment: {
    delai: "24h",
    first: [
      "**Toi** : acuité, pupille, lampe à fente ; plaie simple : irrigation et soins locaux. Globe ouvert possible : coque et TDM.",
      "**Ophtalmologiste** : bord libre, canalicule, septum, releveur ; réparation au bloc."
    ],
    refer: "Référer en ophtalmologie : immédiatement si un globe ouvert est possible ; dans les 24 h si le bord libre, le canalicule, la graisse, le releveur ou le tendon canthal interne sont touchés ; plaie simple et superficielle : soins locaux.",
    pitfall: [
      "**Suturer sans examiner l’œil** : une plaie banale cache un globe ouvert ou un corps étranger.",
      "**Fermer une plaie en dedans du point** sans chercher le canalicule : larmoiement permanent."
    ],
    qc: ["Selon le centre : ophtalmologie (oculoplastie) ou chirurgie plastique.", "Morsure : tétanos et rage selon le protocole local ; chez l’enfant, penser à la maltraitance."]
  }
},
{
  id: "u-uveite",
  module: "E",
  order: 9,
  title: "Uvéite antérieure aiguë (iritis)",
  en: "Acute anterior uveitis (iritis)",
  tags: ["urgent", "highyield", "piege"],
  oneLiner: "Œil rouge douloureux, photophobie, petite pupille, couronne rouge au limbe : ophtalmologiste immédiatement, jamais de corticoïde à l’aveugle.",
  definition: "L’iris et le corps ciliaire s’enflamment : l’œil rouge fait mal et craint la lumière. Bien traitée, elle guérit en quelques semaines, mais récidive souvent.",
  anatomy: {
    text: "L’uvée antérieure, c’est l’iris et le corps ciliaire ; celui-ci fabrique l’humeur aqueuse et porte le muscle de l’accommodation. Leurs vaisseaux forment une barrière qui garde l’humeur aqueuse claire : quand elle cède, cellules et protéines entrent dans la chambre antérieure."
  },
  compare: {
    title: "Œil normal ou iritis ?",
    normal: { figure: { type: "urg", cas: "oeil-normal" }, caption: "Limbe blanc, pupille ronde" },
    patho: { figure: { type: "urg", cas: "uveite" }, caption: "Couronne rouge, petite pupille",
      reveal: ["Couronne rouge serrée autour de la cornée : injection ciliaire, l’inflammation est dans l’œil.", "Pupille petite, parfois irrégulière : spasme du sphincter, iris collé au cristallin (synéchies).", "Cornée claire : ni la cornée trouble d’une crise d’angle, ni la tache blanche d’une kératite."] }
  },
  causal: {
    title: "De l’iris enflammé à l’œil abîmé",
    steps: [
      { label: "Iris et corps ciliaire enflammés", detail: "Souvent sans cause trouvée ou liée au HLA-B27 ; parfois herpès, sarcoïdose, syphilis, chirurgie ou trauma.", kind: "cause" },
      { label: "Barrière rompue : Tyndall", detail: "Cellules et protéines passent dans l’humeur aqueuse : à la lampe à fente, le faisceau devient visible (Tyndall).", kind: "mecanisme" },
      { label: "Précipités sur l’endothélium", detail: "Les cellules se déposent à la face arrière de la cornée : fines, ou grosses et grasses dans les formes granulomateuses.", kind: "lesion" },
      { label: "Spasme, petite pupille, synéchies", detail: "Le muscle ciliaire et le sphincter de l’iris se contractent : douleur, photophobie, myosis ; l’iris peut coller au cristallin (synéchies postérieures).", kind: "signe" },
      { label: "PIO, cataracte, macula", detail: "PIO souvent basse (corps ciliaire au ralenti), parfois haute (herpès, cortisone) ; si l’inflammation dure ou récidive : cataracte, glaucome, œdème maculaire.", kind: "complication" }
    ],
    levers: [
      { at: 0, label: "Corticoïde topique", detail: "Prescrit par l’ophtalmologiste après la lampe à fente : il éteint l’inflammation, puis on le diminue lentement sur des semaines." },
      { at: 3, label: "Cycloplégique", detail: "Il relâche le muscle ciliaire (moins de douleur) et dilate la pupille : il prévient ou rompt les synéchies." },
      { at: 4, label: "Surveiller, chercher la cause", detail: "PIO et fond d’œil à chaque visite ; bilan si l’uvéite est sévère, bilatérale, récidivante ou granulomateuse." }
    ]
  },
  risk: [
    "HLA-B27 : environ la moitié des uvéites antérieures aiguës ; adulte de 20 à 40 ans, plus souvent un homme",
    "Spondylarthrite ankylosante, arthrite psoriasique ou réactive, maladie de Crohn ou colite ulcéreuse",
    "Épisode antérieur : récidives fréquentes, souvent d’un œil puis de l’autre",
    "Herpès oculaire ou zona ophtalmique",
    "Sarcoïdose, syphilis, tuberculose",
    "Chirurgie ou trauma récent de l’œil ; rarement un médicament (rifabutine, bisphosphonate)"
  ],
  presentation: [
    "Douleur sourde de l’œil et du sourcil, installée en heures ou en jours",
    "Photophobie, parfois consensuelle : la lumière dans l’œil sain fait mal dans l’œil atteint",
    "Rougeur en couronne autour de la cornée, larmoiement, sans écoulement purulent",
    "Vision un peu floue ; un seul œil le plus souvent"
  ],
  exam: {
    signs: [
      { sign: "Injection ciliaire (couronne rouge au limbe)", why: "L’inflammation est dans l’œil ; la conjonctivite rougit surtout vers les culs-de-sac." },
      { sign: "Pupille petite, peu réactive, parfois irrégulière", why: "Spasme du sphincter ; une pupille qui se dilate de façon irrégulière signe des synéchies postérieures." },
      { sign: "Cellules et Tyndall dans la chambre antérieure (lampe à fente)", why: "Le signe qui confirme l’uvéite ; cellules gradées de 0 à 4+ dans un faisceau de 1 mm sur 1 mm (classification SUN)." },
      { sign: "Précipités kératiques fins, ou en graisse de mouton", why: "En graisse de mouton : forme granulomateuse (sarcoïdose, tuberculose, syphilis, herpès), bilan nécessaire." },
      { sign: "Hypopyon", why: "Pus stérile au fond de la chambre : uvéite sévère (HLA-B27, Behçet) ; après une chirurgie, endophtalmie jusqu’à preuve du contraire." }
    ],
    tests: [
      { test: "Fluorescéine au bleu cobalt", when: "Tout œil rouge douloureux, avant toute goutte", read: "Une prise (dendrite, ulcère, infiltrat) oriente vers une kératite, pas une iritis." },
      { test: "Lampe à fente, PIO, fond d’œil dilaté (ophtalmologiste)", when: "À chaque épisode", read: "Cellules, précipités, synéchies ; PIO souvent basse, haute dans l’herpès ou sous cortisone ; œdème maculaire." },
      { test: "Syphilis, HLA-B27, radiographie pulmonaire", when: "Uvéite sévère, bilatérale, récidivante ou chronique (prescrits par l’ophtalmologiste)", read: "Cherchent une cause qui change le traitement : syphilis, spondylarthrite, sarcoïdose, tuberculose." },
      { test: "Questions ciblées : dos, intestin, peau, articulations", when: "Toute uvéite antérieure", read: "Douleur lombaire du matin, diarrhée chronique, psoriasis : spondylarthrite liée au HLA-B27 probable ; radiographie des sacro-iliaques, rhumatologie." }
    ]
  },
  ddx: [
    { dx: "Conjonctivite", clue: "Rougeur surtout en périphérie, écoulement, peu de douleur ; vision et pupille normales." },
    { dx: "Kératite (herpès, lentilles)", clue: "Prise de fluorescéine : dendrite, ulcère ou infiltrat blanc." },
    { dx: "Crise de fermeture de l’angle", clue: "Pupille moyenne figée, cornée trouble, PIO très haute, halos et nausées." },
    { dx: "Sclérite", clue: "Douleur profonde, nocturne, sclère violacée et sensible ; maladie générale." },
    { dx: "Endophtalmie", clue: "Après une chirurgie, une injection ou une plaie : baisse de vision, hypopyon, vitré trouble." }
  ],
  redFlags: [
    "Douleur, photophobie et petite pupille : ophtalmologiste immédiatement",
    "Chirurgie ou injection récente, ou hypopyon : endophtalmie à écarter immédiatement",
    "Uvéite qui récidive ou touche les deux yeux : chercher une maladie générale"
  ],
  cat: {
    vignette: "Homme de 32 ans, raideur du dos le matin : œil droit rouge et douloureux depuis 2 jours, photophobie, pupille droite plus petite.",
    algo: [
      { q: "Chirurgie, injection ou plaie récente de l’œil ?", yes: { t: "Endophtalmie possible : ophtalmologiste immédiatement.", urgent: true }, no: "", noGo: 1 },
      { q: "Douleur, photophobie, couronne rouge, petite pupille ?", yes: "", yesGo: 2, no: "Pas d’iritis : trier avec la fiche Œil rouge." },
      { q: "Cornée trouble ou prise de fluorescéine ?", yes: { t: "Kératite à craindre : ophtalmologiste immédiatement.", urgent: true }, no: { t: "Uvéite probable : ophtalmologiste immédiatement, sans corticoïde avant.", urgent: true }, noGo: 3 },
      { q: "Récidive, deux yeux ou maladie générale ?", yes: "Bilan ciblé : syphilis, HLA-B27, radiographie pulmonaire ; rhumatologie si dos ou intestin.", no: "Premier épisode d’un œil : traitement topique et suivi rapproché." }
    ],
    phases: [
      { phase: "medical", items: ["Acétate de prednisolone 1 %, prescrit par l’ophtalmologiste : 1 goutte toutes les 1 à 2 h d’éveil au début, selon l’intensité, puis diminution lente sur plusieurs semaines (souvent 6 ou plus)", "Cycloplégique : cyclopentolate 1 % jusqu’à 3 fois par jour (ou homatropine), crise d’angle écartée", "Herpès : antiviral oral (valacyclovir 1 g 3 fois par jour) avec le corticoïde ; PIO haute : hypotenseur oculaire"] },
      { phase: "suivi", items: ["Revoir dans les 48 h si possible, puis à chaque palier : PIO, cellules, fond d’œil", "Ne jamais arrêter la cortisone d’un coup : l’inflammation rebondit"] },
      { phase: "escalade", items: ["Uvéite sévère : injection de corticoïde autour de l’œil ou prednisone orale", "Récidives fréquentes ou maladie générale : immunomodulateur avec la rhumatologie (méthotrexate, biologique)"] }
    ],
    local: "Au Québec, l’optométriste voit l’œil rouge sans référence et dirige vers l’ophtalmologiste. Le diagnostic et le premier traitement se font à la lampe à fente, souvent à l’urgence ophtalmologique ; la rhumatologie suit la spondylarthrite."
  },
  treatments: [
    { name: "Corticoïde topique (acétate de prednisolone 1 %)", how: "Calme l’inflammation de l’iris et du corps ciliaire.", why: "Uvéite antérieure non infectieuse, confirmée à la lampe à fente.", pros: "Efficace, sans effet général.", cons: "Gouttes fréquentes ; un arrêt brutal fait rebondir l’inflammation.", cx: "Hausse de la PIO, cataracte, aggravation d’une kératite herpétique ou fongique." },
    { name: "Cycloplégique (cyclopentolate 1 %)", how: "Relâche le muscle ciliaire et dilate la pupille.", why: "Douleur, photophobie ; prévenir ou rompre les synéchies postérieures.", pros: "Soulage vite.", cons: "Vision de près floue, éblouissement.", cx: "Crise d’angle sur un angle étroit ; rarement, effets anticholinergiques chez la personne âgée." },
    { name: "Antiviral oral (uvéite herpétique)", how: "Freine le virus pendant que le corticoïde calme l’inflammation.", why: "Uvéite d’un œil avec PIO haute, atrophie de l’iris en plages ou cornée moins sensible.", pros: "Traite la cause ; une faible dose au long cours peut réduire les récidives.", cons: "Dose ajustée au rein.", cx: "Peu fréquentes." }
  ],
  pearls: [
    { q: "Sans lampe à fente, comment distingues-tu une iritis d’une conjonctivite ?", a: "Iritis : douleur, photophobie (parfois consensuelle), couronne rouge au limbe, petite pupille. Conjonctivite : rougeur surtout en périphérie, écoulement, vision et pupille normales." },
    { q: "Pourquoi ne pas prescrire toi-même une goutte de cortisone à cet œil rouge ?", a: "Sans lampe à fente, tu ne vois ni les cellules ni une kératite herpétique ou fongique, que la cortisone aggrave ; elle fait aussi monter la PIO." },
    { q: "Un homme de 30 ans fait sa troisième iritis, d’un œil puis de l’autre : que cherches-tu ?", a: "Une spondylarthrite liée au HLA-B27 : douleur lombaire du matin qui s’améliore en bougeant, diarrhée chronique (Crohn, colite), psoriasis. HLA-B27, rhumatologie ; la syphilis se cherche aussi." }
  ],
  sources: [
    "EyeWiki (AAO) : Acute Anterior Uveitis ; HLA-B27 Associated Acute Anterior Uveitis ; Herpes Simplex Uveitis (consultés le 20 déc. 2026)",
    "Xie JS, Ocampo V, Kaplan AJ, Anterior uveitis for the comprehensive ophthalmologist, Can J Ophthalmol 2025;60(2):69-78",
    "SUN Working Group, Standardization of Uveitis Nomenclature, Am J Ophthalmol 2005;140:509-16",
    "StatPearls : Iritis (NCBI Bookshelf, NBK430909)",
    "NHS Scotland, Eyecare guidelines, 7.1 Acute Anterior Uveitis (révisé en déc. 2025)"
  ],
  treatment: {
    delai: "immediat",
    first: [
      "**Toi** : acuité, pupilles, fluorescéine (écarter une kératite) ; demander chirurgie récente, herpès, dos, intestin, peau. Aucune goutte de cortisone.",
      "**Ophtalmologiste** : lampe à fente, PIO, fond d’œil ; corticoïde topique et cycloplégique ; bilan si récidive ou deux yeux."
    ],
    refer: "Référer en ophtalmologie : immédiatement pour tout œil rouge douloureux avec photophobie ou petite pupille ; le diagnostic se fait à la lampe à fente.",
    pitfall: [
      "**Corticoïde topique sans lampe à fente** : il aggrave une kératite herpétique ou fongique et fait monter la PIO.",
      "**Iritis qui récidive sans bilan** : spondylarthrite, maladie de Crohn, sarcoïdose ou syphilis passent inaperçues."
    ],
    qc: ["L’optométriste voit l’œil rouge sans référence et dirige vers l’ophtalmologiste.", "Spondylarthrite soupçonnée : rhumatologie ; le patient connu consulte dès le début d’une récidive."]
  }
}
]);

// « À reconnaître aussi » du module E (page du module, replié) : ce qui ne justifie pas une fiche complète ou renvoie à une autre fiche.
G.OPH.bonus = G.OPH.bonus || {};
G.OPH.bonus.E = [
  { title: "Plaie de la paupière", en: "Eyelid laceration", clue: "Plaie qui touche le bord libre ou l’angle interne (canalicule lacrymal), ou graisse visible dans la plaie.", action: "Chercher d’abord un globe ouvert ; bord libre, canalicule ou graisse : réparation par l’ophtalmologiste ; tétanos." },
  { title: "Kératite par ultraviolets", en: "Ultraviolet keratitis", clue: "Douleur vive aux deux yeux quelques heures après une soudure sans masque ou une journée au soleil sur la neige ; fine kératite ponctuée.", action: "Lubrifiants, analgésie par la bouche ; jamais d’anesthésiant à emporter ; guérit en 1 à 3 jours, revoir si ce n’est pas le cas." },
  { title: "Iritis traumatique", en: "Traumatic iritis", clue: "Dans les jours qui suivent un choc : photophobie, douleur, injection ciliaire, cellules dans la chambre antérieure.", action: "Ophtalmologiste : cycloplégique et corticoïde topique, contrôle de la PIO." },
  { title: "Mydriase traumatique", en: "Traumatic mydriasis", clue: "Pupille plus grande et irrégulière après un choc direct sur l’œil : sphincter de l’iris déchiré.", action: "Avant de conclure, écarter une atteinte du III (ptosis, diplopie, céphalée, trauma crânien) ; pas de traitement urgent sinon." },
  { title: "Commotion rétinienne", en: "Commotio retinae", clue: "Après un choc : rétine blanchâtre au pôle postérieur ou en périphérie, sans déchirure visible ; vision parfois baissée.", action: "Examen dilaté complet pour chercher déchirure et décollement ; récupération souvent spontanée en quelques semaines." }
];
