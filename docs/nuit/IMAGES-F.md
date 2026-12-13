# Images libres · Module F (neuro-ophtalmologie) · agent I2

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
