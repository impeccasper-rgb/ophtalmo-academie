# Vérité de terrain · simulateur « Voies optiques » (src/sim-voies-optiques.js)

Agent F, nuit du 13 décembre 2026. Chaque site de lésion du simulateur, le déficit qu'il produit et la règle qui le justifie. Ce que le simulateur affiche vient de la table `SITES` du fichier ; ce document en est la référence relue.

## Conventions du dessin
- Schéma vu d'en haut, comme si on regardait par-dessus la tête du patient : le côté gauche du patient est à gauche du dessin (œil gauche à gauche).
- Champs visuels « vus par le patient », comme un relevé de Humphrey : graphique de l'œil gauche à gauche, sa moitié temporale à gauche ; tache aveugle du côté temporal, un peu sous l'horizontale. Noir = non vu.
- Couleurs des fibres : cobalt = hémichamp droit (rétine temporale gauche + rétine nasale droite → hémisphère gauche) ; ambre (`--hy`) = hémichamp gauche.

## Sites, déficits, règles
| Site (id) | Déficit affiché | Règle | Sources |
|---|---|---|---|
| Nerf optique G/D (`nerf-g`, `nerf-d`) | Cécité monoculaire ; variante : scotome central | Avant le chiasma, un nerf ne porte qu'un œil ; DPAR du même côté. Scotome central : névrite, NOIA, compression, toxique. | 1, 2, 3 |
| Chiasma (`chiasma`) | Hémianopsie bitemporale ; variante : quadranopsie bitemporale supérieure | Les fibres nasales (champs temporaux) croisent au chiasma. Adénome hypophysaire : compression par en dessous, fibres nasales inférieures d'abord, donc champs temporaux supérieurs d'abord. | 1, 2, 3, 4 |
| Bandelette G/D (`bandelette-*`) | Hémianopsie homonyme controlatérale, incongruente | Derrière le chiasma, chaque voie porte l'hémichamp opposé des deux yeux ; dans la bandelette, les fibres correspondantes des deux yeux ne sont pas encore alignées. DPAR possible du côté opposé (non affiché). | 1, 2, 3 |
| Boucle de Meyer G/D (`meyer-*`, lobe temporal) | Quadranopsie homonyme supérieure controlatérale (« pie in the sky ») | Les fibres de la rétine inférieure (champ supérieur) font une boucle en avant autour de la corne temporale du ventricule latéral. | 1, 2, 3 |
| Radiations pariétales G/D (`parietal-*`) | Quadranopsie homonyme inférieure controlatérale (« pie on the floor ») | Les fibres de la rétine supérieure (champ inférieur) passent par le lobe pariétal. | 1, 2, 3 |
| Cortex occipital G/D (`occipital-*`) | Hémianopsie homonyme controlatérale congruente, macula épargnée | Au cortex, les fibres des deux yeux sont alignées : déficits identiques. Épargne maculaire fréquente (pôle occipital à double irrigation : cérébrale postérieure et collatérales de la cérébrale moyenne), typiquement après un AVC de l'artère cérébrale postérieure. | 1, 2, 3 |

## Choix de simplification (assumés)
- Pas de corps genouillé latéral comme site à toucher (sectoranopies : niveau spécialiste) ; pas de scotome jonctionnel ni de pôle occipital isolé (scotome hémianopsique central). À ajouter seulement si le module s'étoffe.
- L'incongruence de la bandelette est dessinée par un secteur conservé dans un seul œil : c'est une illustration, pas un relevé réel.
- Le rayon de l'épargne maculaire (environ 16 % du rayon du graphique) est schématique.
- Les déficits sont complets (noir) : un relevé réel montre des seuils gradués.

## Correction motivée
La correction tient en trois lignes : le nom du déficit et le vrai site ; puis, si la réponse est juste, la règle de la ligne ci-dessus ; si elle est fausse, une règle qui distingue le site choisi du vrai site (un œil ou deux ; bitemporal ou homonyme ; côté opposé au déficit ; champ supérieur Meyer, inférieur pariétal ; congruent avec macula épargnée = occipital, incongruent = bandelette), avec les champs que le site choisi produirait, à côté des champs donnés. Le bouton « Explorer » montre les champs de chaque site.

## Sources
1. StatPearls : « Neuroanatomy, Visual Pathway » ; « Visual Field Defects » (NCBI Bookshelf).
2. EyeWiki (AAO) : « Visual Field Defects » ; « Homonymous Hemianopia ».
3. AAO, Basic and Clinical Science Course, section 5 : Neuro-Ophthalmology, chapitre « The Patient With Visual Field Loss ».
4. EyeWiki : « Pituitary Apoplexy » et « Pituitary Adenoma » (quadranopsie bitemporale supérieure de la compression par en dessous).

Non rouvertes cette nuit (EyeWiki n'est pas joignable depuis le conteneur) : règles classiques de neuro-anatomie, concordantes dans les quatre sources. À relire par un clinicien : le libellé « macula épargnée, souvent » de l'occipital et la mention de la double irrigation.
