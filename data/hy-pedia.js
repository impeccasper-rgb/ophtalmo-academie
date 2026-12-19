var G = (typeof window !== 'undefined') ? window : globalThis;
G.OPH = G.OPH || {};
G.OPH.hy = G.OPH.hy || {};
// Couche « high yield » du module G (pédiatrie et strabisme) : essentiels (Comprendre), mots troués, triage, indices (jeux de révision).
Object.assign(G.OPH.hy, {
  "p-leucocorie": {
    essentials: [
      "**Reflet blanc** chez l’enfant : **rétinoblastome** jusqu’à preuve du contraire.",
      "Ophtalmologiste **dans les 72 h** ; une photo au flash suffit.",
      "**Bruckner** à chaque visite : deux reflets rouges égaux.",
      "**Strabisme** : toujours regarder le reflet rouge."
    ],
    cloze: [
      "Le test de [[Bruckner]] compare les deux reflets rouges à environ 1 m.",
      "Le rétinoblastome naît de la perte des deux copies du gène [[RB1]].",
      "Reflet blanc chez un enfant : ophtalmologiste dans les [[72 h|72 heures|3 jours]].",
      "Après la leucocorie, le deuxième mode de découverte du rétinoblastome est le [[strabisme]].",
      "Pour l’imagerie d’un rétinoblastome, on préfère l’[[IRM]] à la TDM."
    ],
    triage: [
      { s: "Garçon de 18 mois : sa mère a vu une pupille blanche sur des photos de Noël. Il joue normalement.", u: "urgent", why: "Leucocorie : rétinoblastome à éliminer ; appel direct en ophtalmologie, examen dans les 72 h." },
      { s: "Bébé de 2 mois : reflet rouge absent à droite au bureau ; il fixe mal de cet œil.", u: "urgent", why: "Cataracte congénitale ou tumeur : appel direct dans les 24 h, examen dilaté dans les 72 h ; une cataracte dense s’opère dans les premières semaines." },
      { s: "Fillette de 4 ans : reflets rouges égaux, reflets cornéens centrés, acuité 6/9 aux deux yeux.", u: "routine", why: "Examen normal pour l’âge : poursuivre le dépistage aux visites habituelles." }
    ],
    cues: ["Pupille blanche sur une photo au flash", "Reflet rouge absent ou asymétrique au Bruckner"]
  },
  "p-strabisme": {
    essentials: [
      "**Hirschberg** : reflet décalé **en dehors** = ésotropie ; **en dedans** = exotropie.",
      "**Test de l’écran** : l’œil qui bouge pour fixer est dévié.",
      "**Constant**, ou encore présent **après 4 mois** : référer.",
      "**Aigu**, paralytique, céphalées ou vomissements : **urgence, immédiatement**."
    ],
    cloze: [
      "Œil tourné en dedans : le reflet cornéen est décalé en [[dehors|temporal]].",
      "Au Hirschberg, 1 mm de décalage du reflet vaut environ [[7°|7 degrés|7 °]] de déviation.",
      "Larges replis de peau au coin interne, reflets centrés : [[pseudo-strabisme|pseudostrabisme|épicanthus]].",
      "Ésotropie d’un enfant hypermétrope, corrigée par les lunettes : ésotropie [[accommodative]].",
      "Ésotropie aiguë avec céphalées et vomissements : paralysie du [[VI|sixième nerf|nerf abducens]] par hypertension intracrânienne."
    ],
    triage: [
      { s: "Garçon de 4 ans : œil gauche tourné en dedans depuis 5 jours, céphalées le matin, vomissements.", u: "urgent", why: "Paralysie du VI possible par hypertension intracrânienne : urgence, immédiatement ; fond d’œil et imagerie." },
      { s: "Bébé de 7 mois : œil droit tourné en dedans en permanence depuis 3 mois, reflets rouges égaux.", u: "rapide", why: "Ésotropie constante après 4 mois : référer cette semaine ; amblyopie à prévenir, chirurgie souvent avant 2 ans." },
      { s: "Bébé de 6 mois, racine du nez large : reflets centrés, aucun mouvement au test de l’écran.", u: "routine", why: "Pseudo-strabisme : rassurer, revérifier l’alignement aux visites suivantes." }
    ],
    cues: ["Reflet cornéen décalé en dehors d’un œil", "Œil qui bouge pour fixer quand on cache l’autre"]
  },
  "p-amblyopie": {
    essentials: [
      "**Amblyopie** : œil sain qui voit mal, faute d’image nette dans l’enfance.",
      "Causes : **strabisme**, **anisométropie**, **privation** (la plus urgente).",
      "**Lunettes d’abord**, puis **cache** ou **atropine** sur le bon œil.",
      "Gain maximal **avant 7 ans** ; encore utile jusqu’à 12 ans."
    ],
    cloze: [
      "Différence de réfraction entre les deux yeux : [[anisométropie]].",
      "Amblyopie modérée : un cache [[2 h|2 heures|deux heures]] par jour est aussi efficace que 6 h.",
      "L’atropine 1 % se met dans le [[bon œil|œil sain|meilleur œil]].",
      "Cataracte congénitale dense : amblyopie de [[privation]].",
      "On parle d’amblyopie devant un écart d’au moins [[2 lignes|deux lignes]] d’acuité, sans lésion."
    ],
    triage: [
      { s: "Bébé de 6 semaines : ptosis gauche complet qui couvre la pupille depuis la naissance.", u: "urgent", why: "Privation : amblyopie rapide et profonde ; ophtalmologiste sans délai." },
      { s: "Garçon de 4 ans : 6/6 à droite, 6/15 à gauche au dépistage, yeux droits, reflets égaux.", u: "rapide", why: "Amblyopie probable : référer cette semaine pour une réfraction sous cycloplégie et des lunettes." },
      { s: "Fillette de 9 ans : amblyopie traitée, acuité stable à 6/9 depuis 2 ans.", u: "routine", why: "Suivi régulier ; protéger le bon œil lors des sports à risque." }
    ],
    cues: ["Écart de 2 lignes d’acuité, œil sain", "Refus qu’on cache le bon œil"]
  },
  "p-rop": {
    essentials: [
      "Dépister si **< 30 semaines** ou **< 1 200 g**.",
      "Premier examen : **31 semaines** d’âge postmenstruel ou **4 semaines** de vie, le plus tard des deux.",
      "**Type 1** : laser ou anti-VEGF **dans les 48 à 72 h**.",
      "Congé ou transfert : **rendez-vous écrit**, responsable nommé."
    ],
    cloze: [
      "Vaisseaux du pôle postérieur dilatés et tortueux : maladie [[plus|« plus »]].",
      "La zone I est un cercle centré sur la [[papille]], de rayon égal à deux fois la distance papille-fovéa.",
      "Néovaisseaux qui sortent de la rétine sur la crête : stade [[3|trois]].",
      "Facteur de croissance en cause dans la ROP : le [[VEGF]].",
      "Tout enfant dépisté revoit l’ophtalmologiste à [[6 à 9 mois|6-9 mois]] d’âge corrigé."
    ],
    triage: [
      { s: "Né à 26 semaines, âgé de 3 semaines, stable sous oxygène ; aucun fond d’œil prévu.", u: "rapide", why: "Répond aux critères : planifier dès maintenant le premier examen, à 31 semaines d’âge postmenstruel." },
      { s: "Fond d’œil d’un prématuré : zone II, stade 3, avec maladie « plus ».", u: "urgent", why: "ROP de type 1 : laser ou anti-VEGF dans les 48 à 72 h." },
      { s: "Né à 34 semaines, 2 100 g, évolution simple.", u: "routine", why: "Hors critères : pas de dépistage de la ROP ; suivi pédiatrique habituel." }
    ],
    cues: ["Crête à la frontière de la rétine sans vaisseaux", "Vaisseaux postérieurs dilatés et tortueux"]
  },
  "p-conjonctivite-nn": {
    essentials: [
      "**J1** chimique, **J2–J5** gonocoque, **J5–J14** chlamydia.",
      "Pus abondant : **gonocoque**, ceftriaxone et hospitalisation **le jour même**.",
      "Chlamydia : **macrolide oral** (pneumonie possible), pas de gouttes seules.",
      "Prévention : **dépister et traiter la mère** pendant la grossesse."
    ],
    cloze: [
      "Diplocoques Gram [[négatif|négatifs]] intracellulaires : gonocoque.",
      "Conjonctivite gonococcique du nouveau-né : [[ceftriaxone]] 25 à 50 mg/kg, dose unique.",
      "Chlamydia du nouveau-né : azithromycine 20 mg/kg/j pendant [[3 jours|trois jours|3 j]].",
      "Érythromycine orale avant 6 semaines : risque de sténose du [[pylore]].",
      "Au Québec, la prophylaxie oculaire utilise l’onguent d’[[érythromycine]] 0,5 %."
    ],
    triage: [
      { s: "Bébé de 3 jours : pus jaune qui revient aussitôt essuyé, paupières très gonflées.", u: "urgent", why: "Gonocoque probable : Gram, culture, ceftriaxone et hospitalisation le jour même ; examiner la cornée." },
      { s: "Bébé de 10 jours : écoulement mucopurulent d’un œil, boit bien, pas de fièvre.", u: "rapide", why: "Chlamydia possible : TAAN, antibiotique oral si positive ; dépister les parents." },
      { s: "Bébé de 3 semaines : œil blanc, larmes et sécrétions collantes le matin depuis la naissance.", u: "routine", why: "Obstruction du canal lacrymonasal probable : massage, nettoyage, revoir au suivi." }
    ],
    cues: ["Pus abondant à J3, paupières tendues", "Écoulement mucopurulent vers J10"]
  },
  "p-larmoiement-bebe": {
    essentials: [
      "Larmoiement, **œil blanc**, cils collés : canal lacrymonasal bouché.",
      "La plupart guérissent **seules avant 1 an** : massage et nettoyage.",
      "Persiste **vers 12 mois** : sondage.",
      "**Photophobie, grosse cornée** : glaucome congénital, **référer dans les 24 h**."
    ],
    cloze: [
      "La membrane qui ferme le bas du canal lacrymonasal s’appelle la valve de [[Hasner]].",
      "Le sondage d’une obstruction persistante se fait vers [[12 mois|1 an|un an]].",
      "Tuméfaction rouge et douloureuse sous le coin interne chez un bébé : [[dacryocystite]].",
      "Larmoiement, photophobie et grosse cornée trouble : glaucome [[congénital]].",
      "Le massage du sac lacrymal se fait en appuyant puis en glissant vers le [[bas]]."
    ],
    triage: [
      { s: "Bébé de 2 mois : larmoiement des deux yeux, fuit la lumière, cornées grandes et un peu troubles.", u: "urgent", why: "Glaucome congénital : dans les 24 h, par appel direct à l’ophtalmologiste de garde ; traitement chirurgical." },
      { s: "Bébé de 5 semaines : tuméfaction rouge, chaude et dure sous le coin interne gauche, fièvre.", u: "urgent", why: "Dacryocystite du nourrisson : antibiotiques IV et ophtalmologie le jour même." },
      { s: "Bébé de 4 mois : larmoiement de l’œil droit depuis la naissance, cils collés le matin, œil blanc.", u: "routine", why: "Obstruction du canal : massage, nettoyage ; sondage vers 12 mois si elle persiste." }
    ],
    cues: ["Œil blanc, cils collés, larmes qui débordent", "Reflux de mucus quand on appuie sur le sac"]
  },
  "p-cataracte-congenitale": {
    essentials: [
      "Reflet rouge **absent ou terne** chez le nourrisson : ophtalmologiste **dans les 24 h**.",
      "Dense d’un œil : chirurgie vers **4 à 6 semaines** ; des deux yeux, vers 6 à 8.",
      "Deux yeux sans histoire familiale : bilan **TORCH** et **galactosémie**.",
      "Après la chirurgie : **lentille**, **cache** et **PIO à vie**."
    ],
    cloze: [
      "Le test de [[Bruckner|Brückner]] compare les deux reflets rouges à environ 1 m.",
      "Une cataracte dense d’un œil s’opère vers [[4 à 6|4-6]] semaines de vie.",
      "Sans implant, l’œil opéré est [[aphaque]] : lentille cornéenne ou lunettes.",
      "Environ 1 enfant opéré sur 5 développe un [[glaucome]].",
      "Cataracte des deux yeux non opérée tôt : apparition d’un [[nystagmus]]."
    ],
    triage: [
      { s: "Bébé de 3 semaines : reflet rouge absent à droite au dépistage, normal à gauche.", u: "urgent", why: "Cataracte dense possible : appel direct en ophtalmologie, examen au plus tard dans les 72 h." },
      { s: "Bébé de 4 mois : nystagmus apparu, ne fixe pas, pupilles grises aux deux yeux.", u: "urgent", why: "Privation des deux yeux déjà installée : ophtalmologiste sans délai." },
      { s: "Enfant de 6 ans opéré d’une cataracte à 2 mois, porte sa lentille, vision stable.", u: "routine", why: "Suivi régulier : PIO, amblyopie, réfraction, à vie." }
    ],
    cues: ["Reflet rouge absent à la naissance", "Pupille grise, nystagmus chez un nourrisson"]
  }
});
