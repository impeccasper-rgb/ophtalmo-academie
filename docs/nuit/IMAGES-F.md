# Images libres · Module F (neuro-ophtalmologie) · agent I2

## VERDICT (fichiers téléchargés, regardés avec Read et une grille de 10 %, 6 h 33)
- VÉRIFIÉ : IMG3-063 → n-oedeme-papillaire → point chaud (64 ; 47 ; 9). Papille très gonflée, bords effacés, vaisseaux voilés, hémorragies en flammèche au bord. Aucun visage, aucun texte. 1200 × 800, 59 Ko.
- VÉRIFIÉ : IMG3-065 → n-oedeme-papillaire (2e photo, bilatéralité) → point chaud (36 ; 51 ; 5) + autre papille (62 ; 49 ; 5), `all`. Deux papilles gonflées avec hémorragies (Optos). Aucun texte sauf « a », « b ». 1200 × 593, 89 Ko.
- VÉRIFIÉ : IMG3-136 → n-noia → point chaud (27 ; 52 ; 6) + autre papille (74 ; 50 ; 6), `all`. Deux papilles gonflées et pâles ; fond très tigré. Aucun visage. 787 × 396, 47 Ko.
- VÉRIFIÉ : IMG3-069 → n-noia (variante ou 2e photo) → point chaud (29 ; 25 ; 5). Papille crayeuse (flèche de la source) à côté de la papille normale. Petite image. 750 × 360, 20 Ko.
- VÉRIFIÉ : IMG3-071 → n-paralysies → point chaud (62 ; 56 ; 4) + panneau 1 (11 ; 55 ; 4). Anévrisme désigné par une flèche rouge sur chaque vue. Aucun texte sauf « 1 », « 2 ». 771 × 404, 44 Ko.
- VÉRIFIÉ (hors Voir) : IMG3-113 drusen (2e photo de n-oedeme-papillaire, pas de point chaud : signe central) ; IMG3-115 NOIA non artéritique (3e photo de n-noia) ; IMG3-120 papille droite pâle vs gauche normale (n-nevrite) ; IMG3-073 IRM de dissection, flèches vertes, aucun identifiant (n-horner, « Pour aller plus loin ») ; IMG3-076 et 077 Goldmann conformes (n-champ-visuel).
- IMG3-118 (IRM de névrite) : contenu conforme, aucun identifiant, mais la flèche de la source n’est pas lisible à 797 px et le rehaussement est discret : « Pour aller plus loin » seulement, jamais en Voir (légende corrigée sans « flèche »).
Toutes les zones passent les règles de tools/validate.js au calcul (aire ≤ 8 %, toucher au centre raté). Licences confirmées par le build : 063, 065, 136, 069, 071 = CC BY 4.0.

## Branchement rapide (prochaine session, 10 min)
Le run media.yml 49100678195 a publié les 16 images retenues à 6 h 29 (0 refus) ; les Voir F ci-dessous sont **vérifiés** sur les fichiers (voir le verdict en tête).
1. Vérifier que `imgsrc3/web/<id>.jpg` existe et que `imgsrc3/build-log.json` ne marque pas l’id `skip` ; regarder le fichier avec Read (visage, texte d’identification, signe).
2. Mettre l’entrée en **1re position** de la clé dans data/ext-neuro.js (FR) et data-en/fiches-neuro.js (EN), puis remplacer la ligne de la clé dans data/voir-hotspots.js. `license` = valeur de `catalog3.json`.
3. `node --check`, puis `bash tools/gates.sh --fast`.

| Fiche | Voir recommandé | Licence | État | Ligne pour data/voir-hotspots.js |
|---|---|---|---|---|
| n-oedeme-papillaire | IMG3-063 (remplace OPH-219) ; puis 065, 113 | CC BY 4.0 · DocSee04 (Commons) | **vérifié** | `"n-oedeme-papillaire": {"photo":"IMG3-063","x":64,"y":47,"r":9,"label":{"fr":"Papille gonflée, vaisseaux voilés","en":"Swollen disc, obscured vessels"}},` |
| n-noia | IMG3-136 (remplace OPH-274) ; puis 069, 115 | CC BY 4.0 · Tian et al., BMC Ophthalmol 2018 | **vérifié** | `"n-noia": {"photo":"IMG3-136","x":27,"y":52,"r":6,"all":true,"label":{"fr":"Œdème pâle, blanc crayeux","en":"Pale, chalk-white swelling"},"alt":[{"x":74,"y":50,"r":6,"label":{"fr":"Œdème pâle, blanc crayeux","en":"Pale, chalk-white swelling"},"hit":true}]},` |
| n-noia (variante) | IMG3-069 si 136 déplaît (fond tigré) : papille crayeuse à côté d’une papille normale, mais petite image | CC BY 4.0 · Yakub et al., Cureus 2025 | **vérifié** | `"n-noia": {"photo":"IMG3-069","x":29,"y":25,"r":5,"label":{"fr":"Œdème pâle, blanc crayeux","en":"Pale, chalk-white swelling"}},` |
| n-paralysies | IMG3-071 | CC BY 4.0 · Mirza et Gokhale, WikiJournal of Medicine 2016 (Commons) | **vérifié** | `"n-paralysies": {"photo":"IMG3-071","x":62,"y":56,"r":4,"label":{"fr":"Anévrisme de la communicante postérieure","en":"Posterior communicating artery aneurysm"},"alt":[{"x":11,"y":55,"r":4,"label":{"fr":"Anévrisme de la communicante postérieure","en":"Posterior communicating artery aneurysm"},"hit":true}]},` |
| n-nevrite | Aucune photo Voir (névrite rétrobulbaire : papille normale) : simulateur DPAR. 120 (papille pâle séquellaire) possible ; 118 (IRM) en « Pour aller plus loin » | CC BY 2.5 · Dooley et Foroozan 2010 | 118 pré-vérifié, 120 proposé | 120 : point chaud à mesurer sur le fichier (papille droite, panneau A) |
| n-horner | Aucune photo (pas de visage) : simulateur des pupilles. 073 (IRM de dissection) en « Pour aller plus loin » | CC BY 3.0 · Shankar Kikkeri et al., Cureus 2018 | proposé | — |
| n-champ-visuel | Simulateur « Voies optiques » ; 076 et 077 (Goldmann) en appoint | CC BY-SA 4.0 · RobertB3009 (Commons) | proposé | — |

Toutes ces lignes passent les règles de tools/validate.js au calcul (aire des zones justes ≤ 8 % ; toucher au centre raté).

### Textes prêts pour data/ext-neuro.js (1re photo de chaque clé)
- **IMG3-063** · caption « Œdème papillaire sévère (hypertension intracrânienne idiopathique) » / “Severe papilledema (idiopathic intracranial hypertension)” · look « Regarde le bord de la papille, puis les vaisseaux qui le franchissent. » / “Look at the disc margin, then at the vessels crossing it.” · reveal : « Papille très gonflée, aux bords effacés sur tout le pourtour. » / “Markedly swollen disc, margins blurred all around.” ; « Les vaisseaux sont voilés en franchissant le bord gonflé : c’est un vrai œdème. » / “Vessels are hidden where they cross the swollen margin: true disc swelling.” ; « Petites hémorragies en flammèche au bord de la papille : œdème actif. » / “Small flame haemorrhages at the disc margin: active swelling.”
- **IMG3-136** · caption « NOIA artéritique des deux yeux : papilles gonflées et pâles (artérite à cellules géantes prouvée par biopsie) » / “Bilateral arteritic AION: swollen, pale discs (biopsy-proven giant cell arteritis)” · look « Regarde la couleur des deux papilles, puis leurs bords. » / “Look at the colour of both discs, then at their margins.” · reveal : « Les deux papilles sont gonflées et pâles, blanc crayeux : œdème ischémique de l’artérite à cellules géantes. » / “Both discs are swollen and pale, chalk-white: ischaemic swelling of giant cell arteritis.” ; « Hémorragies et nodules cotonneux autour d’une papille (œil droit selon la source). » / “Haemorrhages and cotton wool spots around one disc (right eye per the source).” ; « Le fond très tigré, noté par la source, n’est pas le signe à retenir : c’est la papille pâle et gonflée. » / “The very tessellated fundus noted by the source is not the sign to remember: the pale swollen disc is.”
- **IMG3-071** · caption « Anévrisme de la communicante postérieure en angio-TDM (flèches rouges) » / “Posterior communicating artery aneurysm on CT angiography (red arrows)” · look « Suis la carotide interne jusqu’au bout, puis cherche la petite poche ronde. » / “Follow the internal carotid artery to its end, then find the small round pouch.” · reveal : « Petite poche arrondie sur la carotide interne, à l’origine de la communicante postérieure (flèches) : anévrisme. » / “Small round pouch on the internal carotid artery, at the origin of the posterior communicating artery (arrows): aneurysm.” ; « À droite, rendu 3D du même anévrisme. » / “Right: 3D rendering of the same aneurysm.”

Règle (critique, passe 1) : **3 images au plus par écran Voir, des signes cliniques seulement** ; l’imagerie de bilan va dans « Pour aller plus loin » ou nulle part ; aucune image de laboratoire.
États : **proposé** → **pré-vérifié** (image source regardée en grand avec une grille de 10 % dans le navigateur : contenu, visage, texte d’identification, point chaud ; le fichier publié est la même image redimensionnée, sans recadrage, donc les % sont identiques) → **vérifié** (fichier téléchargé regardé avec Read) ou **rejeté** (id dans `excluded`).
Points chauds au format de data/voir-hotspots.js (x, y en % ; r en % de la largeur) ; aire ≤ 8 % et toucher au centre raté vérifiés au calcul.
Licence lue à la source le 13 déc. 2026 (API Commons ; page PMC ; lien de licence de la notice PMC de l’article) ; le workflow la relit au build. Aucun visage.
Point chaud : centre du signe en % de l’image (x depuis la gauche, y depuis le haut), mesuré sur le fichier téléchargé.

## Retenues pour les fiches
| Fiche | Id | Ce que montre l’image | Licence et crédit | État | Point chaud |
|---|---|---|---|---|---|
| n-oedeme-papillaire | IMG3-063 | Œdème papillaire sévère OD (HTIC idiopathique), rétinographie 3888 px : **Voir, à mettre en premier** (remplace l’image EyeRounds) | CC BY 4.0 · DocSee04 (Commons) | pré-vérifié sur la source (grille 10 %, 05 h 05) : papille gonflée, bords effacés, vaisseaux voilés, hémorragies en flammèche au bord | `{"photo":"IMG3-063","x":63,"y":46,"r":9}` (aire 3,8 %, hors centre) |
| n-oedeme-papillaire | IMG3-065 | Optos ultra-grand champ, œdème sévère des deux yeux (a OD, b OG) : la bilatéralité | CC BY 4.0 · Sim et al., J Med Case Rep 2021 (PMC7852283, Fig. 3) | proposé | papille de chaque panneau |
| n-oedeme-papillaire | IMG3-113 | Drusen papillaires superficiels (pseudo-œdème), dépôts ronds à bords nets : paire piège avec 063 | CC BY 2.5 · Tuğcu et Özdemir, Turk J Ophthalmol 2016 (PMC5200836, Fig. 1) | proposé | drusen inférieurs (flèches) |
| n-noia | IMG3-136 | NOIA artéritique bilatérale (ACG prouvée par biopsie) : papilles gonflées pâles « blanc crayeux » : **Voir** | CC BY 4.0 · Tian et al., BMC Ophthalmol 2018 (PMC6208180, Fig. 1) | pré-vérifié (grille) : deux papilles gonflées et pâles, mais fond très tigré (choroïde visible, atrophie choroïdienne citée par la source) : signe moins pur que 069 | `{"photo":"IMG3-136","x":28,"y":50,"r":6,"all":true,"alt":[{"x":75,"y":45,"r":6,"hit":true}]}` |
| n-noia | IMG3-069 | NOIA artéritique : papille « blanc crayeux » (A) à côté de la papille adelphe normale (B) | CC BY 4.0 · Yakub et al., Cureus 2025 (PMC11923488, Fig. 1) | pré-vérifié (grille) : papille A pâle « crayeuse » en haut du cliché (flèche de la source), reflets du flash ; papille B normale rose orangé. Petite image (750 × 360) | `{"photo":"IMG3-069","x":30,"y":24,"r":5}` |
| n-noia | IMG3-115 | NOIA non artéritique : œdème papillaire, hémorragies en flammèche, nodules cotonneux (OD a, OG b) | CC BY 3.0 · Tarantini et al., Case Rep Med 2012 (PMC3313560, Fig. 1) | proposé | hémorragie péripapillaire |
| n-paralysies | IMG3-071 | Angio-TDM 2 vues dont rendu 3D : anévrisme de la communicante postérieure (en rouge) : **Voir** | CC BY 4.0 · Mirza et Gokhale, WikiJournal of Medicine 2016 (Commons) | pré-vérifié (grille) : anévrisme désigné par une flèche rouge sur chaque panneau ; aucun texte d’identification | `{"photo":"IMG3-071","x":62,"y":56,"r":4,"alt":[{"x":11,"y":55,"r":4,"hit":true}]}` |
| n-nevrite | IMG3-118 | IRM coronale T1 gado FS : rehaussement du nerf optique gauche (flèche). Imagerie de bilan : Voir seulement faute de signe photographiable (névrite rétrobulbaire = papille normale), sinon « Pour aller plus loin » | CC BY 2.5 · Dooley et Foroozan, J Ophthalmic Vis Res 2010 (PMC3379920, Fig. 1) | pré-vérifié (grille, 512 px) : nerf optique gauche (à droite de l’image) plus blanc ; flèche peu visible à cette taille ; aucun texte | `{"photo":"IMG3-118","x":71,"y":53,"r":6}` à confirmer |
| n-nevrite | IMG3-120 | Séquelle : papille droite pâle vs papille gauche normale (signe clinique) | CC BY 2.5 · idem (PMC3379920, Fig. 4) | proposé | papille droite |
| n-horner | IMG3-073 | IRM T1 axiale : double lumière de la carotide interne droite (dissection). Même remarque que 118 : bilan, pas de photo de visage possible | CC BY 3.0 · Shankar Kikkeri et al., Cureus 2018 (PMC6263518, Fig. 2) | proposé | flèches vertes de la source |
| n-champ-visuel | IMG3-076 | Goldmann : hémianopsie bitemporale | CC BY-SA 4.0 · RobertB3009 (Commons) | proposé | hémichamps temporaux |
| n-champ-visuel | IMG3-077 | Goldmann : hémianopsie homonyme droite | CC BY-SA 4.0 · RobertB3009 (Commons) | proposé | hémichamps droits |
| n-champ-visuel | IMG3-078 | IRM coronale de macroadénome : **rejeté** (05 h 08) : le bandeau DICOM montre l’hôpital, une date de naissance et la date de l’examen (identifiants) ; imagerie de bilan de toute façon | CC BY 2.0 · Chanson et Salenave (Commons) | rejeté | — |

Versions de licence (correction critique 3) : 113, 118, 120 = CC BY 2.5 ; 115 = CC BY 3.0 (lien de licence de la notice PMC de l’article ; le texte de l’article dit « Creative Commons Attribution License »).

## Paires pièges proposées (S’entraîner : « laquelle part à l’urgence ? »)
- n-oedeme-papillaire : IMG3-063 (vrai œdème, imagerie le jour même) vs IMG3-113 (drusen, pseudo-œdème).
- n-noia : IMG3-136 ou 069 (artéritique, corticoïdes sans attendre) vs IMG3-115 (non artéritique).
- n-champ-visuel : IMG3-076 (bitemporale, chiasma) vs IMG3-077 (homonyme, rétrochiasmatique).

## Retirées (critique passe 1, 05 h 03 : détail, bilan ou laboratoire), ids dans `excluded`
064 (même patiente que 063), 066 (IRM d’HTIC), 067 (planche des 4 stades), 068 (TDM de drusen), 070 (histologie d’ACG), 072 (angio-IRM, signe discret), 074 (2e dissection), 075 (Pancoast), 079 (2e adénome), 114 (drusen + autofluorescence), 116 (planche NOIA), 117 (champ altitudinal), 119 (FLAIR de SEP), 134 (névrite anti-MOG). Leurs fichiers disparaîtront au prochain passage du workflow.

## Écartées à la lecture (jamais ajoutées)
- Visages ou régions du visage : Commons « Oculomotor nerve palsy.png », « Horner syndrome.jpg » (nourrisson), PMC6263518 Fig. 1, PMC11923488 Fig. 2.
- Commons « Fundal photograph showing severe papilloedema in the right eye.jpg » (flou), « OpticNeuritisExample.jpg » (écran d’appareil), « Adenome hypophyse.JPG » (flèche sur la posthypophyse normale), série Goldmann de RobertB3009 (scotomes, quadranopsie : le simulateur les dessine).
- PMC6857275 (message ambigu), PMC10123965 (MELAS), relevés Humphrey de PMC8036017, PMC10868030 et PMC11306754 (licence non confirmée).
