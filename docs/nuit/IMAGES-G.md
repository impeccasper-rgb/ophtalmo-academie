# Images libres · Module G (pédiatrie et strabisme) · agent I2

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
