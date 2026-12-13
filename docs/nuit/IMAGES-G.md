# Images libres · Module G (pédiatrie et strabisme) · agent I2

## VERDICT (fichiers téléchargés, regardés avec Read et une grille de 10 %, 6 h 33)
- VÉRIFIÉ : IMG3-132 → p-leucocorie → point chaud (27 ; 28 ; 13) + 2e tumeur (66 ; 36 ; 6). Panneau (a) : grosse masse blanche près de la papille et une plus petite ; panneau (b) : régression calcifiée. Fond d’œil seulement, aucun visage. 792 × 1200, 98 Ko.
- VÉRIFIÉ : IMG3-080 → p-leucocorie (variante ou 2e photo) → point chaud (39 ; 19 ; 12). Masse blanc crème au bord supérieur, papille et macula en dessous. Aucun visage, aucun texte. 658 × 614, 41 Ko.
- VÉRIFIÉ : IMG3-121 → p-rop → point chaud (73 ; 52 ; 9). Panneau B : vaisseaux du pôle postérieur dilatés et tortueux autour de la papille ; panneau A plus sombre ; étiquettes « Healthy retina » / « ROP retina » de la source. 706 × 317, 30 Ko.
- VÉRIFIÉ (hors Voir) : IMG3-081 Coats, grande plage d’exsudats jaunes au centre (2e ou 3e photo de p-leucocorie ; si point chaud : (42 ; 45 ; 13) avec `central` et 3 choices).
Toutes les zones passent les règles de tools/validate.js au calcul (aire ≤ 8 %, toucher au centre raté). Licences confirmées par le build : 132, 121 = CC BY 4.0 ; 080 = CC BY 2.5.

## Branchement rapide (prochaine session, 10 min)
Le run media.yml 49100678195 a publié les images à 6 h 29 (0 refus) ; les Voir G ci-dessous sont **vérifiés** sur les fichiers (voir le verdict en tête). Aucune n’est une photo externe d’enfant.
1. Vérifier que `imgsrc3/web/<id>.jpg` existe et que `imgsrc3/build-log.json` ne marque pas l’id `skip` ; regarder le fichier avec Read.
2. Ajouter la photo en **1re position** de la clé (fichier des photos du module G, FR, et sa surcouche EN) ; si la fiche garde le simulateur comme Voir, mettre la photo en 2e position, sans point chaud. `license` = valeur de `catalog3.json`.
3. `node --check`, puis `bash tools/gates.sh --fast`.

| Fiche | Voir recommandé | Licence | État | Ligne pour data/voir-hotspots.js |
|---|---|---|---|---|
| p-leucocorie | IMG3-132 ; puis 080 (rétinoblastome seul), 081 (Coats, paire piège) | CC BY 4.0 · Schefler et Kim, F1000Research 2018 (PMC5911936, Fig. 1) | **vérifié** | `"p-leucocorie": {"photo":"IMG3-132","x":27,"y":28,"r":13,"label":{"fr":"Masse rétinienne blanche","en":"White retinal mass"},"alt":[{"x":66,"y":36,"r":6,"label":{"fr":"Masse rétinienne blanche","en":"White retinal mass"},"hit":true}]},` |
| p-leucocorie (variante) | IMG3-080 : une seule masse, au bord supérieur du cliché | CC BY 2.5 · Tero Kivelä, Helsinki (Commons) | **vérifié** | `"p-leucocorie": {"photo":"IMG3-080","x":39,"y":19,"r":12,"label":{"fr":"Masse rétinienne blanche","en":"White retinal mass"}},` |
| p-rop | IMG3-121 (seule image retenue) | CC BY 4.0 · Dai et al., Int J Mol Sci 2021 (PMC8124946, Fig. 1) | **vérifié** | `"p-rop": {"photo":"IMG3-121","x":73,"y":52,"r":9,"label":{"fr":"Vaisseaux dilatés et tortueux","en":"Dilated, tortuous vessels"}},` |
| p-conjonctivite-nn, p-strabisme, p-amblyopie, p-larmoiement-bebe | aucune photo (laboratoire exclu, aucun œil d’enfant) : schémas et simulateurs | — | — | — |

Ces lignes passent les règles de tools/validate.js au calcul (aire ≤ 8 % ; toucher au centre raté). IMG3-081 (Coats) a son signe au centre : si on lui donne un point chaud, `"central":true` et 3 `choices`.

### Textes prêts (1re photo de chaque clé)
- **IMG3-132** · caption « Rétinoblastome au fond d’œil : masses blanches (en haut) ; régression calcifiée après traitement (en bas) » / “Retinoblastoma on fundoscopy: white masses (top); calcified regression after treatment (bottom)” · look « Panneau du haut : cherche ce qui cache la rétine orangée. » / “Top panel: find what hides the orange retina.” · reveal : « Grosse masse blanche arrondie près de la papille, et une seconde plus petite : rétinoblastome multifocal. » / “Large round white mass near the disc, and a second smaller one: multifocal retinoblastoma.” ; « Ces masses blanches renvoient la lumière : c’est l’origine du reflet blanc (leucocorie). » / “These white masses reflect light: this is where the white reflex (leukocoria) comes from.” ; « En bas, après chimiothérapie : tumeurs régressées et calcifiées. » / “Bottom, after chemotherapy: regressed, calcified tumours.”
- **IMG3-121** · caption « Rétinopathie du prématuré : rétine normale (A) et maladie « plus » (B) » / “Retinopathy of prematurity: normal retina (A) and plus disease (B)” · look « Compare les vaisseaux autour de la papille en A et en B. » / “Compare the vessels around the disc in A and B.” · reveal : « En B, veines dilatées et artères tortueuses au pôle postérieur : maladie « plus ». » / “In B, dilated veins and tortuous arteries at the posterior pole: plus disease.” ; « En A, vaisseaux fins et réguliers. » / “In A, thin, regular vessels.” ; « La maladie « plus » signe une ROP active et sévère : elle pèse lourd dans la décision de traiter. » / “Plus disease marks active, severe ROP: it weighs heavily in the decision to treat.”

Règle (critique, passe 1) : **3 images au plus par écran Voir, des signes cliniques seulement** ; aucune image de laboratoire ; imagerie de bilan hors des fiches.
Règle absolue : aucun visage ni œil externe d’enfant. Seulement fond d’œil et RetCam. Strabisme, amblyopie, reflet rouge, conjonctivite du nouveau-né, larmoiement : simulateurs et schémas (rien à chercher).
États : **proposé** → **pré-vérifié** (source regardée en grand avec une grille de 10 % ; même image que le fichier publié, % identiques) → **vérifié** (fichier téléchargé regardé avec Read) ou **rejeté** (id dans `excluded`). Points chauds au format de data/voir-hotspots.js. Licence lue à la source le 13 déc. 2026 ; le workflow la relit au build.

## Retenues pour les fiches
| Fiche | Id | Ce que montre l’image | Licence et crédit | État | Point chaud |
|---|---|---|---|---|---|
| p-leucocorie | IMG3-080 | Fond d’œil : rétinoblastome, masse ronde blanc crème surélevée (658 × 614) | CC BY 2.5 · Tero Kivelä, Helsinki (Commons « Retinoblastooma.jpg ») | pré-vérifié (grille) : masse blanc crème au bord supérieur du cliché (en partie coupée), papille et macula en dessous ; 658 × 614 | `{"photo":"IMG3-080","x":38,"y":17,"r":10}` |
| p-leucocorie | IMG3-132 | Fond d’œil d’un nourrisson : grosses lésions blanches maculaire et inféronasale (a), régression après traitement (b) | CC BY 4.0 · Schefler et Kim, F1000Research 2018 (PMC5911936, Fig. 1) | pré-vérifié (grille) : (a) grosse tumeur blanche près de la papille + petite tumeur temporale ; (b) régression calcifiée « en fromage blanc » | `{"photo":"IMG3-132","x":25,"y":27,"r":13,"alt":[{"x":67,"y":36,"r":6,"hit":true}]}` |
| p-leucocorie | IMG3-081 | Maladie de Coats : exsudats jaunes (diagnostic différentiel) | CC BY-SA 3.0 de · claudioverfuerth (Commons) | pré-vérifié (grille) : grande plage d’exsudats jaunes au centre ; signe central | `{"photo":"IMG3-081","x":42,"y":45,"r":13,"central":true}` (+ 3 choices) |
| p-rop | IMG3-121 | Rétine saine (A) vs maladie « plus » (B : artères tortueuses, veines dilatées), étiquettes de la source : **Voir** | CC BY 4.0 · Dai et al., Int J Mol Sci 2021 (PMC8124946, Fig. 1) | pré-vérifié (grille) : panneau B, vaisseaux du pôle postérieur nettement dilatés et tortueux autour de la papille ; panneau A plus sombre | `{"photo":"IMG3-121","x":72,"y":45,"r":9}` (aire 6 %) |

p-leucocorie : Voir recommandé = IMG3-132 (panneau a, tumeur blanche typique), puis 080 et 081.
p-conjonctivite-nn, p-strabisme, p-amblyopie, p-larmoiement-bebe : aucune image (laboratoire exclu, aucun œil d’enfant).

## Paires pièges proposées (S’entraîner : « laquelle part à l’urgence ? »)
- p-leucocorie : IMG3-080 ou 132 (rétinoblastome) vs IMG3-081 (Coats).
- p-rop : IMG3-121, panneau A (normal) vs panneau B (« plus »).

## Retirées (critique passe 1, 05 h 03), ids dans `excluded`
082 (échographie B), 133 (TDM), 131 (planche RetCam de 6 panneaux, 05 h 05), 122 à 125 (planches de ROP), 126 et 127 (Gram), 128 (culture de Chlamydia). Leurs fichiers disparaîtront au prochain passage du workflow.

## Écartées à la lecture (jamais ajoutées)
- Visages d’enfants : Commons « Gonococcal ophthalmia neonatorum.jpg », « OSC Microbio 21 02 neonatorum.jpg », « Retinoblastoma.jpg » (NCI), « Rb whiteeye.PNG », « Dacryostenosis Blocked Tear Duct.png » (dessin d’un visage de bébé) ; PMC1586012 Fig. 1 ; PMC10612210.
- Commons « Rb Retina Scan.jpg » (en-têtes RetCam : risque d’identifiant). PMC1586012 Fig. 2 (276 px). PMC5554974 (image trouble). PMC10050411, PMC7391810, PMC8564954 (licence non confirmée). PMC12392977 (manuscrit d’auteur NIH, sans licence CC).
