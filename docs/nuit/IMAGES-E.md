# IMAGES-E · Urgences et traumatisme (agent I1)

**Verdict 06 h 32 (Read sur les fichiers construits à 6 h 29 ; un seul œil ou une région, aucune personne reconnaissable) :**
- VÉRIFIÉ : IMG3-101 → u-globe-ouvert (Voir) → point chaud (50 ; 48 ; 7), Seidel positif : zone sombre où l'humeur aqueuse dilue la fluorescéine
- VÉRIFIÉ : IMG3-100 → u-globe-ouvert (2e photo) → point chaud (47 ; 50 ; 9), pupille irrégulière. Le signe est discret et ce n'est pas une vraie pupille « en goutte » : ne pas l'écrire
- VÉRIFIÉ : IMG3-083 → u-hematome-retrobulbaire (Voir) → point chaud (33 ; 25 ; 7), pôle postérieur du globe droit en pointe (signe du médiator)
- VÉRIFIÉ : IMG3-084 → u-fracture-orbite (Voir) → point chaud (68 ; 52 ; 7), hernie dans le toit du sinus maxillaire gauche
- VÉRIFIÉ : IMG3-085 → u-fracture-orbite (2e photo) → point chaud (36 ; 49 ; 5), droit inférieur et graisse droits incarcérés (fracture en trappe)
- VÉRIFIÉ : IMG3-135 → u-oeil-rouge (Voir) → point chaud (17 ; 58 ; 9), couronne rouge au limbe (injection ciliaire)
- VÉRIFIÉ : IMG3-087 → u-hematome-retrobulbaire (2e photo) → point chaud (55 ; 57 ; 14), chémosis hémorragique entre des paupières tendues
- VÉRIFIÉ (2e photo, photo un peu floue) : IMG3-129 → u-oeil-rouge → point chaud (40 ; 52 ; 10), nappe rouge plate sous-conjonctivale ; domaine public, peut remplacer OPH-005 (EyeRounds)

Mis à jour : 06 h 31 (heure de Montréal). Licence lue à la source (API Commons `extmetadata` ou page PMC avec mention Creative Commons) ; le workflow la relit au build. États : proposé → téléchargé → vérifié (regardé avec Read) / rejeté. Point chaud : centre du signe en % (x depuis la gauche, y depuis le haut) et rayon r en %, mesurés sur l'image téléchargée avec une grille. Règles : un seul œil ou une seule région, pas de nez, jamais un enfant en photo ; 3 images au plus par écran Voir, signes cliniques d'abord.

## Branchement rapide (pour la prochaine session)

| Fiche | Voir recommandé | Point chaud pré-mesuré (x ; y ; r, en %) | Licence | État | 2e et 3e photos |
|---|---|---|---|---|---|
| u-globe-ouvert | **IMG3-101** (Seidel positif, lampe de Wood) | (50 ; 48 ; 7) zone sombre où l'humeur aqueuse dilue la fluorescéine ; coulées vertes vers (55 ; 80) | CC BY 4.0, Cesarz et al., Cureus 2025, PMC11957738 fig. 2 | **vérifié** 06 h 30 (Read) | IMG3-100 (vérifiée : pupille irrégulière (47 ; 50 ; 9), signe discret, pas de « goutte ») ; IMG3-102 (TDM, globe gauche raccourci (78 ; 22 ; 10)) |
| u-hematome-retrobulbaire | **IMG3-083** (TDM axiale, signe du médiator) | (33 ; 25 ; 7) pôle postérieur du globe droit étiré en pointe | CC BY 4.0, Schwitkis et al., CPCEM 2018, PMC6075486 image 1 | **vérifié** 06 h 31 | IMG3-087 (photo vérifiée, chémosis hémorragique (55 ; 57 ; 14), domaine public) |
| u-fracture-orbite | **IMG3-084** (TDM coronale, hernie dans le sinus) | (68 ; 52 ; 7) graisse et droit inférieur gauches dans le toit du sinus maxillaire | CC BY 4.0, Mohebbi et al., CPCEM 2017, PMC5965452 image 3 | **vérifié** 06 h 31 | IMG3-085 (trappe, droit inférieur incarcéré (35,5 ; 48 ; 5)) ; IMG3-086 (sans flèche, CC BY-SA 4.0, à mesurer) |
| u-oeil-rouge | **IMG3-135** (injection ciliaire) | (17 ; 58 ; 9) couronne rouge collée au limbe à 9 h ; fibrine (flèche) vers (60 ; 60) | CC BY 4.0, Zainuddin et al., Cureus 2025, PMC12126846 fig. 1 | **vérifié** 06 h 31 | IMG3-129 (hémorragie sous-conjonctivale (38 ; 55 ; 9), domaine public, remplace OPH-005 EyeRounds) ; IMG3-088 (épisclérite (55 ; 35 ; 15), CC BY-SA 4.0) |
| u-hyphema | IMG3-092 (niveau de sang) ou IMG3-091 (hyphéma total) | 092 : (50 ; 65 ; 15) ; 091 : (65 ; 45 ; 20) | 092 CC BY 4.0 (BMC Ophthalmol 2014, cause zostérienne à dire) ; 091 CC BY-SA 4.0 | pré-mesuré (grille 10 %, à affiner) | IMG3-060 déjà au catalogue et déjà utilisée par E |
| u-corps-etranger | IMG3-090 (éclat de fer, rouille) | (52 ; 43 ; 4) | CC BY-SA 3.0, E van Herk | pré-mesuré (grille 10 %, à affiner) | IMG3-130 (point au limbe (19 ; 54 ; 4), CC BY-SA 4.0) |
| u-vision-brutale | IMG3-029 (déjà au catalogue, déjà branchée par E) | — | CC BY-SA 4.0 | vérifié (catalogue) | — |

Lignes prêtes pour data/voir-hotspots.js (images construites par le run 49100678195 à 6 h 29, licence relue au build ; à coller quand imgsrc3/catalog3.json local les contient) :
- `"u-globe-ouvert": {"photo":"IMG3-101","x":50,"y":48,"r":7,"label":{"fr":"Fuite d’humeur aqueuse (Seidel positif)","en":"Aqueous leak (positive Seidel)"}}`
- `"u-hematome-retrobulbaire": {"photo":"IMG3-083","x":33,"y":25,"r":7,"label":{"fr":"Globe étiré en pointe (médiator)","en":"Tented globe (guitar pick)"}}`
- `"u-fracture-orbite": {"photo":"IMG3-084","x":68,"y":52,"r":7,"label":{"fr":"Hernie dans le sinus maxillaire","en":"Herniation into the maxillary sinus"}}`
- `"u-oeil-rouge": {"photo":"IMG3-135","x":17,"y":58,"r":9,"label":{"fr":"Couronne rouge au limbe","en":"Red ring at the limbus"}}`

## Toutes les images proposées

| Fiche | Id | Ce que montre l'image | Licence · crédit | État | Point chaud |
|---|---|---|---|---|---|
| u-globe-ouvert | IMG3-100 | 2e photo · Plaie pénétrante (pistolet à clous), œil gauche cadré serré : injection conjonctivale nasale, pupille déformée | CC BY 4.0 · Cesarz et al., Cureus 2025 (PMC11957738, fig. 1) | vérifié 06 h 30 (Read, 750 × 396) : un seul œil ; pupille irrégulière discrète, pas de « goutte » ; peau médiale au canthus en bord gauche, rien d'identifiable | (47 ; 50 ; 9) pupille irrégulière ; injection nasale (30 ; 47) |
| u-globe-ouvert | IMG3-101 | **Voir** · Seidel positif à la lampe de Wood : ruisseau d'humeur aqueuse qui dilue la fluorescéine | CC BY 4.0 · Cesarz et al., Cureus 2025 (fig. 2) | vérifié 06 h 30 (Read, 750 × 444) : un seul œil, signe net | (50 ; 48 ; 7) zone sombre où l'humeur aqueuse dilue la fluorescéine ; coulées vertes (55 ; 80) |
| u-globe-ouvert | IMG3-102 | TDM axiale : globe gauche raccourci (flèche bleue) contre globe droit normal (flèche rouge) | CC BY 4.0 · Cesarz et al., Cureus 2025 (fig. 3) | téléchargé 06 h 29 (build ok, licence relue) ; pas encore regardé | pré-mesure : globe gauche raccourci (78 ; 22 ; r 10) |
| u-hematome-retrobulbaire | IMG3-083 | **Voir** · TDM axiale : hématome rétro-orbitaire, sclère postérieure en pointe (signe du médiator) ; flèches et médiator dessinés dans la figure | CC BY 4.0 · Schwitkis et al., CPCEM 2018 (PMC6075486, image 1) | vérifié 06 h 31 (Read, 795 × 765) | (33 ; 25 ; 7) pôle postérieur du globe droit en pointe (flèches jaunes) |
| u-hematome-retrobulbaire | IMG3-087 | Photo : syndrome compartimental orbitaire sur hémorragie rétrobulbaire, œil gauche, cadrage serré | Domaine public (gouv. É.-U.) · Ballard et al., J Spec Oper Med 2009 (Commons « Retrobulbarbleed.jpg ») | vérifié 06 h 32 (Read, 595 × 552) : une seule région oculaire, rien d'identifiable | (55 ; 57 ; 14) chémosis hémorragique entre des paupières tendues |
| u-fracture-orbite | IMG3-084 | **Voir** · TDM coronale : fracture du plancher gauche, graisse + droit inférieur + oblique inférieur dans le sinus maxillaire (flèche) | CC BY 4.0 · Mohebbi et al., CPCEM 2017 (PMC5965452, image 3) | vérifié 06 h 31 (Read, 763 × 575) | (68 ; 52 ; 7) hernie dans le toit du sinus maxillaire gauche (au-dessus de la flèche) |
| u-fracture-orbite | IMG3-085 | TDM coronale, fenêtre tissus mous : fracture en trappe, droit inférieur incarcéré dans l'antre maxillaire | CC BY 4.0 · Summers et al., CPCEM 2017 (PMC5965448, image 4) | vérifié 06 h 34 (Read, 759 × 595) | (36 ; 49 ; 5) droit inférieur et graisse incarcérés (flèches) |
| u-fracture-orbite | IMG3-086 | TDM coronale : fracture du plancher gauche, sans flèche (bonne pour un point chaud) | CC BY-SA 4.0 · James Heilman, MD (Commons « FractLeftOrbitFloor.png ») | téléchargé 06 h 29 (build ok, licence relue) ; pas encore regardé | à mesurer |
| u-oeil-rouge | IMG3-135 | **Voir** · Injection ciliaire franche (couronne rouge au limbe), cornée un peu trouble, fibrine dans la chambre antérieure ; œil seul | CC BY 4.0 · Zainuddin et al., Cureus 2025 (PMC12126846, fig. 1) | vérifié 06 h 31 (Read, 750 × 568) : œil seul | (17 ; 58 ; 9) couronne rouge au limbe à 9 h ; fibrine (flèche) (60 ; 60) |
| u-oeil-rouge | IMG3-129 | Hémorragie sous-conjonctivale spontanée, œil gauche cadré serré (pendant « bénin » d'une paire piège avec IMG3-135) | Domaine public · auteur Commons (PD-self) | vérifié 06 h 33 (Read, 1200 × 900) : un seul œil ; photo un peu floue | (40 ; 52 ; 10) nappe rouge sous-conjonctivale nasale |
| u-oeil-rouge | IMG3-088 | Épisclérite d'une femme de 40 ans : injection localisée à un secteur, un seul œil | CC BY-SA 4.0 · Imrankabirhossain (Commons « Episcleritis.jpg ») | téléchargé 06 h 29 (build ok, licence relue) ; pas encore regardé | pré-mesure : vaisseaux épiscléraux d'un secteur (55 ; 35 ; r 15) |
| u-corps-etranger | IMG3-090 | Éclat de fer près du limbe, début de rouille ; paupière inférieure tirée par un doigt, un seul œil | CC BY-SA 3.0 · E van Herk (Commons « Foreign body in eye.jpg ») | téléchargé 06 h 29 (build ok, licence relue) ; pas encore regardé | pré-mesure : point de rouille près du limbe (52 ; 43 ; r 4) |
| u-corps-etranger | IMG3-130 | Point sombre sur la cornée près du limbe, œil blanc et calme (signe discret) | CC BY-SA 4.0 · Soldier of Wasteland (Commons « Foreign body on cornea.png ») | téléchargé 06 h 29 (build ok, licence relue) ; pas encore regardé | pré-mesure : point sombre au limbe (19 ; 54 ; r 4) |
| u-hyphema | IMG3-091 | Hyphéma total à la lampe à fente (chambre antérieure seule) | CC BY-SA 4.0 · Imrankabirhossain (Commons « Total hyphema.jpg ») | téléchargé 06 h 29 (build ok, licence relue) ; pas encore regardé | pré-mesure : chambre antérieure pleine de sang (65 ; 45 ; r 20) |
| u-hyphema | IMG3-092 | Hyphéma important avec niveau et injection ciliaire, iris masqué ; cause non traumatique (uvéite du zona) à dire dans la légende | CC BY 4.0 · Okunuki et al., BMC Ophthalmol 2014 (Commons, .webp) | téléchargé 06 h 29 (build ok, licence relue) ; pas encore regardé | pré-mesure : sang déclive avec niveau (50 ; 65 ; r 15) |
| u-oeil-rouge | IMG3-089 | Uvéite antérieure, injection ciliaire (472 px) | CC BY 4.0 · Duman et al., Burns & Trauma 2015 | rejeté (retirée avant téléchargement : 3 images au plus par Voir ; IMG3-135 meilleure) | — |
| u-globe-ouvert | IMG3-103 | TDM axiale : chambre antérieure effondrée | CC BY 4.0 · CPCEM 2018 (PMC6075488) | rejeté (retirée : 3 images au plus par Voir, TDM en double) | — |

## Notes pour l'agent E
- u-oeil-rouge : IMG3-129 (domaine public) peut remplacer OPH-005 (EyeRounds, NC-ND) pour l'hémorragie sous-conjonctivale. Paire piège : IMG3-129 (bénin) contre IMG3-135 (injection ciliaire, urgent).
- u-vision-brutale : rien de nouveau ; au catalogue, IMG3-029 (tache rouge cerise, CC BY-SA 4.0) et IMG3-034 (déchirure en fer à cheval).
- Les points chauds seront mesurés dès que le workflow aura téléchargé les images (vers 5 h 10).

## Rejetés à la recherche (jamais ajoutés)
- Commons « Globe rupture.jpg » et « Globe rupture1.jpg » (S Bhimji, « CC BY 4.0 » sur Commons) : copiés de StatPearls (NBK551637), livre sous CC BY-NC-ND 4.0. Provenance douteuse.
- Commons « OJO-7-22-g003.jpg » (petit hyphéma, PMC4008895, Oman J Ophthalmol) : revue Medknow, licence d'origine probablement NC ; « CC BY 4.0 » sur Commons non prouvé.
- PMC5965452 image 1 : visage (deux yeux).
- PMC6075488 image 1 (plaie cornéenne étoilée) : cadrage avec front et racine du nez.
- PMC6876914, PMC9637430, PMC8714046 (Cureus, globe rompu) : visage ou profil visible.
- PMC6253309 (Community Eye Health, hernie d'iris) : revue sous licence NC.
- PMC12594235 image 2 (après cantholyse) : deux yeux.
- PMC7359477 fig. 1 (BMC Ophthalmol 2020, hernie d'iris sur plaie cornéenne, CC BY 4.0) : garçon de 13 ans (enfant).
- PMC8123265 (J Clin Med 2021, corps étrangers intraoculaires) : fig. 1 enfant de 8 ans ; fig. 2 visage partiel ; fig. 3 et 4 composites avec TDM.
- PMC11492541 (plaies pénétrantes de l'enfant) : CC BY-NC-ND et graphiques seulement.

## Paires pièges proposées (« laquelle part à l'urgence ? »)
- u-oeil-rouge : IMG3-129 (hémorragie sous-conjonctivale, rassurer) contre IMG3-135 (injection ciliaire, ophtalmologiste le jour même).
- u-fracture-orbite : IMG3-085 (trappe, droit inférieur incarcéré : chirurgie urgente) contre IMG3-084 (grande fracture avec hernie de graisse : chirurgie différée possible).
- u-globe-ouvert : IMG3-101 (Seidel positif : globe ouvert) contre IMG3-129 (nappe plate sans trauma : bénin).
