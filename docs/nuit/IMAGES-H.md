# IMAGES-H · Oculoplastie (agent I1)

**Verdict 06 h 32 (Read sur les fichiers construits à 6 h 29 ; un seul œil ou une région, aucune personne reconnaissable) :**
- VÉRIFIÉ : IMG3-093 → o-chalazion (Voir) → point chaud (63 ; 41 ; 8), nodule du bord de la paupière supérieure
- REJETÉ : IMG3-096, retirée de sources.json à 5 h 01, donc absente du catalogue (règle « 3 images par Voir » ; diagnostic ambigu entre chalazion et orgelet interne). En 2e et 3e photos de o-chalazion : IMG3-095 (orgelet) et IMG3-094 (chalazion, œil fermé), téléchargées mais pas encore regardées
- VÉRIFIÉ : IMG3-104 → o-tumeurs-paupiere (Voir) → point chaud (30 ; 70 ; 8), nodule perlé à fins vaisseaux du bord libre inférieur (bande blanche de la figure source à droite, non recadrée)
- VÉRIFIÉ : IMG3-137 → o-ptosis (Voir) → point chaud (50 ; 50 ; 8), bord de la paupière sur le haut de l'iris (repères MRD1 des auteurs dans l'image)
- VÉRIFIÉ : IMG3-106 → o-orbitopathie-thyroidienne (Voir) → point chaud (55 ; 34 ; 5), apex encombré et nerf optique comprimé
- VÉRIFIÉ (2e photo) : IMG3-095 → o-chalazion → point chaud (65 ; 64 ; 7), pustule jaune au bord libre inférieur (orgelet)
- VÉRIFIÉ (2e photo) : IMG3-112 → o-tumeurs-paupiere → point chaud (47 ; 45 ; 9), nodules jaunâtres sur la face conjonctivale de la paupière supérieure éversée (carcinome sébacé)
- VÉRIFIÉ (2e photo, signe clinique) : IMG3-138 → o-orbitopathie-thyroidienne → point chaud (72 ; 70 ; 8), chémosis et injection (flèche grise) ; paupière supérieure gonflée (flèche blanche)
- VÉRIFIÉ mais pas pour Voir : IMG3-110 → o-larmoiement. Cadrage correct, mais le sac distendu reste peu lisible à 742 px sur 2 panneaux. Pour Voir, préférer IMG3-099 (TDM avec flèche rouge sur le sac), qui n'a pas été relue avec Read cette nuit

Mis à jour : 06 h 31 (heure de Montréal). Licence lue à la source (API Commons `extmetadata` ou page PMC avec mention Creative Commons) ; le workflow la relit au build. États : proposé → téléchargé → vérifié (regardé avec Read) / rejeté. Point chaud : centre du signe en % (x depuis la gauche, y depuis le haut) et rayon r en %, mesurés sur l'image téléchargée avec une grille. Règles : un seul œil ou une seule région, pas de nez, jamais un enfant en photo ; 3 images au plus par écran Voir, signes cliniques d'abord.

## Branchement rapide (pour la prochaine session)

| Fiche | Voir recommandé | Point chaud pré-mesuré (x ; y ; r, en %) | Licence | État | 2e et 3e photos |
|---|---|---|---|---|---|
| o-chalazion | **IMG3-093** (chalazion, un seul œil) | (63 ; 41 ; 8) nodule au bord de la paupière supérieure | CC BY-SA 3.0, Kotek1986 (Commons « Gradowka.jpg ») | **vérifié** 06 h 31 | IMG3-095 (orgelet, pustule au bord libre (73 ; 65 ; 10)) ; IMG3-094 (chalazion, œil fermé (52 ; 40 ; 10)) |
| o-tumeurs-paupiere | **IMG3-104** (CBC kystique perlé) | (30 ; 70 ; 8) nodule perlé à fins vaisseaux, bord libre inférieur | CC BY 2.0, J Med Life 2014, PMC4813613 fig. 3 | **vérifié** 06 h 32 | IMG3-112 (carcinome sébacé (55 ; 50 ; 18), CC BY 4.0) |
| o-orbitopathie-thyroidienne | **IMG3-106** (TDM axiale) ; ou IMG3-138 si l'on veut un signe clinique d'abord | 106 : (55 ; 34 ; 5) apex encombré, nerf optique comprimé (flèche rouge) ; droit médial vers (52 ; 22) | CC BY 4.0, Chiew et al., Cureus 2025, PMC12638460 fig. 3 | **vérifié** 06 h 32 | IMG3-138 (paupières gonflées, chémosis (72 ; 72 ; 10), CC BY 4.0) ; IMG3-098 (IRM sans flèche, droit médial (38 ; 26 ; 5), CC BY-SA 4.0) |
| o-ptosis | **IMG3-137** (un seul œil, ptosis, repères MRD1 des auteurs) | (50 ; 50 ; 8) bord de la paupière sur le haut de l'iris | CC BY 4.0, Arq Bras Oftalmol 2024, PMC11627282 fig. 1 | **vérifié** 06 h 32 | sinon schéma maison |
| o-cellulite | IMG3-057 (déjà au catalogue et branchée) | (27,5 ; 17,5) déjà dans voir-hotspots.js | CC BY 4.0 | vérifié (catalogue) | IMG3-109 (abcès sous-périosté, CC BY 2.0, à mesurer) ; IMG3-111 (abcès après dacryocystite, globe en pointe, CC BY 4.0, à mesurer) |
| o-larmoiement | IMG3-099 (TDM axiale, flèche rouge sur le sac) | à mesurer : sur la source, la flèche pointe le sac vers (47 ; 17) | CC BY-SA 4.0, James Heilman, MD (Commons) | téléchargée, pas relue avec Read | IMG3-110 (vérifiée, signe peu lisible sur 2 panneaux) |

Lignes prêtes pour data/voir-hotspots.js (images construites par le run 49100678195 à 6 h 29, licence relue au build ; à coller quand imgsrc3/catalog3.json local les contient) :
- `"o-chalazion": {"photo":"IMG3-093","x":63,"y":41,"r":8,"label":{"fr":"Nodule de la paupière supérieure","en":"Upper-lid nodule"}}`
- `"o-tumeurs-paupiere": {"photo":"IMG3-104","x":30,"y":70,"r":8,"label":{"fr":"Nodule perlé à fins vaisseaux","en":"Pearly nodule with fine vessels"}}`
- `"o-orbitopathie-thyroidienne": {"photo":"IMG3-106","x":55,"y":34,"r":5,"label":{"fr":"Apex encombré, nerf optique comprimé","en":"Crowded apex, compressed optic nerve"}}`
- `"o-ptosis": {"photo":"IMG3-137","x":50,"y":50,"r":8,"label":{"fr":"Paupière sur le haut de l’iris","en":"Lid over the upper iris"}}`

## Toutes les images proposées

| Fiche | Id | Ce que montre l'image | Licence · crédit | État | Point chaud |
|---|---|---|---|---|---|
| o-chalazion | IMG3-093 | **Voir** · Chalazion ancien (≈ 4 mois) : nodule arrondi de la paupière supérieure, un seul œil (600 × 500 px) | CC BY-SA 3.0 · Kotek1986 (Commons « Gradowka.jpg ») | vérifié 06 h 31 (Read, 600 × 500) : un seul œil, sourcil, pas de nez ; âge non précisé par la source | (63 ; 41 ; 8) nodule au bord de la paupière supérieure |
| o-chalazion | IMG3-095 | Orgelet externe : pustule jaunâtre au bord libre de la paupière inférieure, un seul œil | CC BY-SA 3.0 · James Heilman, MD (Commons « Stye22012.JPG ») | vérifié 06 h 33 (Read, 1200 × 862) | (65 ; 64 ; 7) pustule jaune au bord libre inférieur |
| o-chalazion | IMG3-094 | Chalazion de la paupière supérieure droite, œil fermé, un seul œil (1758 × 1583 px) | CC BY-SA 3.0 · Poupig (Commons « ChalazionR.jpg ») | téléchargé 06 h 29 (build ok, licence relue) ; pas encore regardé | pré-mesure : voussure de la paupière supérieure (52 ; 40 ; r 10) |
| o-tumeurs-paupiere | IMG3-104 | **Voir** · Carcinome basocellulaire kystique : nodule perlé, translucide, fins vaisseaux, bord de la paupière inférieure, un seul œil | CC BY 2.0 · J Med Life 2014 (PMC4813613, fig. 3) | vérifié 06 h 32 (Read, 751 × 398 ; bande blanche de la figure source à droite, non recadrée) | (30 ; 70 ; 8) nodule perlé à fins vaisseaux du bord libre inférieur |
| o-tumeurs-paupiere | IMG3-112 | Carcinome sébacé de la paupière, aspect typique (faux chalazion) | CC BY 4.0 · J Radiat Res 2019 (PMC6805970, fig. 1) | vérifié 06 h 33 (Read, 760 × 613) | (47 ; 45 ; 9) nodules jaunâtres sur la face conjonctivale éversée |
| o-tumeurs-paupiere | IMG3-105 | Carcinome basocellulaire ulcéré du bord libre inférieur (a, c) + histologie (b, d), homme de 73 ans | CC BY 4.0 · Graefes Arch 2020 (PMC7550312, fig. 1) | rejeté (retirée 5 h 16 : moitié histologie, dérive labo) | — |
| o-orbitopathie-thyroidienne | IMG3-106 | **Voir** · TDM axiale injectée : droits médial et latéral gauches grossis, tendons épargnés, apex encombré, nerf optique comprimé (flèches) | CC BY 4.0 · Chiew et al., Cureus 2025 (PMC12638460, fig. 3) | vérifié 06 h 32 (Read, 750 × 587) | (55 ; 34 ; 5) apex encombré, nerf optique comprimé (flèche rouge) ; droit médial (52 ; 22) |
| o-orbitopathie-thyroidienne | IMG3-138 | Signe clinique · Œil gauche seul : paupières gonflées et rouges (flèche blanche), chémosis et injection (flèche grise), orbitopathie active ; homme de 67 ans | CC BY 4.0 · Chiew et al., Cureus 2025 (PMC12638460, fig. 2) | vérifié 06 h 33 (Read, 750 × 673) : un seul œil | (72 ; 70 ; 8) chémosis et injection (flèche grise) |
| o-orbitopathie-thyroidienne | IMG3-098 | IRM axiale : droits médiaux grossis, sans flèche (bonne pour « trouve le signe ») | CC BY-SA 4.0 · Tran et Reeves (Commons, version éditée) | téléchargé 06 h 29 (build ok, licence relue) ; pas encore regardé | pré-mesure : droit médial grossi (38 ; 26 ; r 5) |
| o-cellulite | IMG3-057 | Déjà au catalogue : TDM, abcès orbitaire latéral | CC BY 4.0 | vérifié (catalogue) | x 27,5 ; y 17,5 (déjà dans voir-hotspots) |
| o-cellulite | IMG3-109 | TDM axiale : cellulite rétroseptale avec abcès sous-périosté, origine sinusienne (Chandler 3), série pédiatrique (TDM, non identifiable) | CC BY 2.0 · Basraoui et al., Pan Afr Med J 2018 (PMC6191269, fig. 5) | téléchargé 06 h 29 (build ok, licence relue) ; pas encore regardé | à mesurer |
| o-cellulite | IMG3-111 | TDM : abcès orbitaire inféro-médial après dacryocystite, globe postérieur en pointe (perte de vision) | CC BY 4.0 · Pfeiffer et al., Case Rep Ophthalmol Med 2016 (PMC5075612, fig. 3) | téléchargé 06 h 29 (build ok, licence relue) ; pas encore regardé | à mesurer |
| o-larmoiement | IMG3-110 | TDM coronale et axiale : sac lacrymal gauche distendu, dacryocystite aiguë avec cellulite préseptale | CC BY 4.0 · Pfeiffer et al., Case Rep Ophthalmol Med 2016 (PMC5075612, fig. 1) | vérifié 06 h 33 (Read, 742 × 326) : signe peu lisible à cette taille, pas pour Voir | — |
| o-larmoiement | IMG3-099 | TDM axiale : dacryocystite, flèche rouge sur le sac lacrymal | CC BY-SA 4.0 · James Heilman, MD (Commons « Dacryocystitis2017.png ») | téléchargé 06 h 29 (build ok, licence relue) ; pas encore regardé | à mesurer |
| o-ptosis | IMG3-137 | **Voir (proposé)** · Un seul œil d'adulte (série de ptosis unilatéraux) : paupière supérieure basse sur le haut de l'iris ; repères MRD1 tracés par les auteurs ; sourcil visible, rien d'identifiable | CC BY 4.0 · Arq Bras Oftalmol 2024 (PMC11627282, fig. 1) | vérifié 06 h 32 (Read, 450 × 436) : un seul œil d'adulte, sourcil, repères MRD1 des auteurs dans l'image | (50 ; 50 ; 8) bord de la paupière sur le haut de l'iris |
| o-chalazion | IMG3-096 | Paupière inférieure éversée, face conjonctivale | CC BY-SA 3.0 · Michal Klajban | rejeté (retirée avant téléchargement : 3 images au plus par Voir ; diagnostic ambigu) | — |
| o-orbitopathie-thyroidienne | IMG3-097 | IRM axiale avec flèches (original de IMG3-098) | CC BY-SA 2.0 | rejeté (retirée : doublon) | — |
| o-orbitopathie-thyroidienne | IMG3-107 | TDM et IRM composites, formes rares | CC BY 4.0 | rejeté (retirée : imagerie secondaire, 3 par Voir) | — |
| o-orbitopathie-thyroidienne | IMG3-108 | IRM, indices musculaires | CC BY 4.0 | rejeté (retirée : imagerie secondaire, 3 par Voir) | — |

## Notes pour l'agent H
- Paire piège possible : chalazion IMG3-093 contre carcinome sébacé IMG3-112.
- o-ptosis : IMG3-137 est la seule photo libre trouvée d'un ptosis cadré sur un seul œil ; sinon, schéma maison.
- Les points chauds seront mesurés dès que le workflow aura téléchargé les images (vers 5 h 10).

## Rejetés à la recherche (jamais ajoutés)
- Commons « External hordeolum.jpg » : garçon de 8 ans (enfant).
- Commons « Chalazion.JPG », « Chalazion2 01242005.jpg », « Ptosis 2018-08-31 17.41.20.jpg » : visage ou deux yeux.
- Commons « Left side Dacryocystitis woman 80 years.jpg » : aile du nez visible (règle « pas le nez »).
- BCC : PMC8941098, PMC8016385, PMC3380669, PMC8003955, PMC12469173, PMC5177785 (visages, même masqués) ; PMC5267792 (visage partiel) ; PMC9400936 (diagnostic final incertain) ; PMC5629276 (carcinome mucineux, rare).
- Carcinome sébacé PMC6787852 : visage.
- Ptosis : PMC8800210, PMC3040461, PMC7033695, PMC6642474 (deux yeux ou visage) ; PMC10907453 (enfants).
- Cellulite préseptale (Commons « Celulitis … ») : visage ou deux yeux.

## Paires pièges proposées (« laquelle part à l'urgence ? » / « laquelle biopsier ? »)
- o-chalazion / o-tumeurs-paupiere : IMG3-093 (chalazion) contre IMG3-112 (carcinome sébacé, faux chalazion : biopsie).
- o-tumeurs-paupiere : IMG3-104 (nodule perlé du bord libre, carcinome basocellulaire) contre IMG3-095 (orgelet : pustule aiguë et douloureuse).
- o-cellulite : IMG3-110 (dacryocystite avec cellulite préseptale) contre IMG3-109 (abcès sous-périosté, Chandler 3 : hospitalisation).
