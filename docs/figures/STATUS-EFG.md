# STATUS EFG · Urgences, neuro-ophtalmologie, pédiatrie (16 déc. 2026)

Approfondissement des modules E, F et G : audit clinique, trois fiches nouvelles, QCM portés à 28 par module, images libres, briefs de figures. Sources et doutes : docs/FACTS.md, **section N**. Aucun commit, aucune poussée.

## Fiches existantes : changements (FR et EN)
### E
- `u-oeil-rouge` : contagion de l’adénovirus « 10 à 14 jours après le début » (AAO PPP 2023, remplace « environ 2 semaines ») ; « Toi » : garder lentille et étui pour la culture ; photos IMG3-135 (injection ciliaire) et IMG3-129 (hémorragie sous-conjonctivale, domaine public) à la place d’OPH-005 et OPH-341 (NC-ND).
- `u-vision-brutale` : amaurose fugace « de moins de 48 h » = urgence d’un centre d’AVC ; plus ancienne = clinique de prévention de l’AVC le plus tôt possible (recommandations canadiennes 2020) ; renvoi à la nouvelle fiche Amaurose fugace.
- `u-globe-ouvert` : tétanos précisé (rappel si > 5 ans pour une plaie souillée, immunoglobulines si < 3 doses ou statut inconnu ; Guide canadien d’immunisation) dans la phase médicale et le bloc Québec.
- `u-hematome-retrobulbaire` : seuil **PIO > 40 mmHg** avec proptose dans l’arbre, le drapeau rouge, le bloc « Toi » et les signes (EyeWiki, syndrome compartimental de l’orbite) ; appoint « acétazolamide ou mannitol IV, antiémétique, antitussif ; jamais à la place du geste ».
- `u-fracture-orbite` : réparation de l’adulte si diplopie gênante après 2 à 3 semaines ou énophtalmie gênante, décision vers 3 à 4 semaines (EyeWiki relu ; les critères « > 2 mm » et « > 50 % » ne sont pas affirmés).
- `u-hyphema` : « lavage nécessaire dans environ 5 % des cas » (non sourcé) remplacé par « rarement nécessaire » ; agents topiques nommés (atropine 1 %, acétate de prednisolone 1 %).
- « À reconnaître aussi » (bonus E) : l’entrée « Corps étranger cornéen » est retirée (devenue une fiche) ; OPH-366 passe de bonus-E à la fiche.
### F
- Fiches relues sans erreur clinique trouvée (ACG, III, VI, Horner, champs, névrite) ; photos plus libres : IMG3-113 (drusen) remplace OPH-223 ; IMG3-115 (NOIA non artéritique) remplace OPH-221 ; IMG3-120 (papille pâle après névrite) ajoutée à `n-nevrite`.
### G
- `p-amblyopie` : délais de chirurgie de la cataracte dense chiffrés (4 à 6 semaines un œil, 6 à 8 semaines deux yeux) dans le levier, la phase chirurgie et la perle.
- `p-leucocorie` : bloc Québec « Leucocorie : appel direct à l’ophtalmologie, sans détour » (l’ancien « optométriste, examen dilaté le jour même » pouvait retarder l’ophtalmologiste) ; différentiel cataracte renvoie à la nouvelle fiche ; photos IMG3-080 (rétinoblastome) et IMG3-081 (Coats, différentiel) ajoutées.
- « À reconnaître aussi » (bonus G) : l’entrée « Cataracte congénitale » est retirée (devenue une fiche).

## Fiches nouvelles (FR + EN, HY, QCM, ORDER)
| Fiche | Module | Voir | Délai (`treatment.delai`) | QCM |
|---|---|---|---|---|
| `u-corps-etranger` · Corps étranger de la cornée | E | IMG3-090 (éclat de fer, point chaud 51 ; 44 ; r 5, central + 3 choix), IMG3-130, OPH-366 ; paire fluo normal / rayures verticales | 24h (immédiatement si globe ouvert possible) | E-019 à E-021 |
| `n-amaurose` · Amaurose fugace | F | figure d’anatomie « eye » (aucune photo libre au catalogue ; candidate IMG3-300) | immediat | F-018 à F-020 |
| `p-cataracte-congenitale` · Cataracte congénitale | G | simulateur reflet, cas `absent-od` ; repli : paire reflet normal / reflet anormal | 24h (examen au plus tard dans les 72 h) | G-015 à G-017 |
- Leurs mécanismes (Comprendre) ont été dessinés le 16 déc. dans src/figures-urgences.js, figures-neuro.js et figures-pedia.js (pas par moi) ; leur critique est dans les briefs (section c).
- Ajoutées **en fin** de `ORDER.E/F/G` (src/core.js) pour ne pas renuméroter les fiches publiées. Ordre pédagogique suggéré, si le coordinateur le souhaite : `u-corps-etranger` après `u-oeil-rouge` ; `n-amaurose` après `n-noia` ; `p-cataracte-congenitale` après `p-leucocorie`.
- Écartées : plaie de paupière (reste dans « À reconnaître aussi » E), nystagmus (bonus G) ; glaucome congénital déjà couvert par `g-dev` (module C).

## QCM
| Module | Avant | Après | Nouvelles | Images |
|---|---|---|---|---|
| E | 18 | **28** | E-019 à E-028 | IMG3-090, fluo fb-tracking, IMG3-135, IMG3-087, IMG3-086 |
| F | 17 | **28** | F-018 à F-028 | champ visuel homonyme, IMG3-113, IMG3-115 |
| G | 14 | **28** | G-015 à G-028 | IMG3-121, schéma Hirschberg, IMG3-081 |
- FR et EN, `deep` et `why` pour chaque option. Bonne réponse « la plus longue » : FR E 3/28, F 0/28, G 0/28 ; EN E 5/28, F 2/28, G 5/28 (plafond 35 %). Positions des réponses équilibrées. G-028 porte sur le traumatisme crânien non accidentel (sujet `p-bonus`, signalement au DPJ).

## Images
- Branchées depuis le catalogue (licences du catalogue, chaque image regardée) : IMG3-135, IMG3-129, IMG3-090, IMG3-130, IMG3-113, IMG3-115, IMG3-120, IMG3-080, IMG3-081. Point chaud ajouté dans data/voir-hotspots.js pour `u-corps-etranger`.
- Candidates nouvelles : **imgsrc3/pending-EFG.json** (schéma de sources.json, non fusionné), IMG3-300 à IMG3-304 : plaques de Hollenhorst (BMC Ophthalmol 2013, F), hypoplasie du nerf optique (Sci Rep 2017, G), albinisme et hypoplasie fovéolaire (Cureus 2023, G), toxocarose (BMC Ophthalmol 2022, G, adulte), hémorragies rétiniennes du traumatisme non accidentel (Sci Rep 2024, G). Fonds d’œil et OCT seulement, aucun visage ni enfant. Licences CC BY attendues (éditeurs BMC, Springer Nature, Cureus) mais **non lues sur les pages PMC** : à confirmer au build.
- Rejetées : Case Rep Ophthalmol 2025 (Hollenhorst, CC BY-NC), Indian J Ophthalmol (Medknow, NC), Am J Ophthalmol Case Rep (Elsevier, licence non affichée), NOVEL (NC).
- Suggestion non appliquée : `u-hematome-retrobulbaire` pourrait retrouver une photo en Voir (IMG3-087, domaine public, chémosis hémorragique, une seule région, vérifiée par I1 ; puis IMG3-083 en 2e) ; la passe 7 de la critique avait choisi le schéma dessiné.

## Briefs de figures (Comprendre)
- 21 fichiers `docs/figures/BRIEF-<fiche>.md` (E 7, F 7, G 7), alignés sur STYLE-PICTOGRAMME.md : paire normal/anormal, 4 étapes (vue, élément décisif, libellés FR/EN, mouvement), erreurs à éviter et défauts de la figure actuelle (vus sur un rendu des figures actuelles).
- Erreurs anatomiques relevées dans les figures actuelles : **`u-vision-brutale`** (les deux nerfs optiques croisent en entier au chiasma : seules les fibres nasales croisent) ; **`u-fracture-orbite`** (coupe coronale qui montre un œil de face avec iris et pupille) ; `u-hematome-retrobulbaire` (parois de l’orbite symétriques, rebord latéral trop en avant) ; `n-oedeme-papillaire` (profil et papille en face juxtaposés autour d’un bloc « crâne »). Repli Voir de `p-cataracte-congenitale` : la vue « leucocorie » convient à une cataracte dense, pas à une cataracte partielle (prévoir une vue « reflet terne ou taché »).

## Pour le coordinateur
- `src/sim-reflet.js` (non modifié) : ajouter `p-cataracte-congenitale` à `META.fiches` pour que la carte du Labo y renvoie.
- `src/learn.js` porte une modification non commitée qui n’est pas de moi (couvertures de modules E–H).
- Contrôles : `node tools/validate.js` OK (0 erreur), `validate-hy` OK, `check-delays` 0 problème, `wordcount-fiches` E/F/G FR et EN : aucun dépassement. `bash tools/gates.sh` (complet, 16 h 56) : **OK**, tests/run.py « 0 problem(s) », validate OK ; test_site.py --quick : 118/120, 2 échecs hors E/F/G (images de `g-gpao` et `reviser` non mises en cache hors ligne, service worker). Smoke test maison des 3 nouvelles fiches et de 3 fiches modifiées, 4 écrans, FR et EN, 390 px : 0 erreur console, 0 débordement.

## Questions pour un clinicien
1. Amaurose fugace : appliquer « moins de 48 h = urgence immédiatement » (recommandations canadiennes pour l’AIT) à la perte monoculaire transitoire, et « clinique de prévention secondaire de l’AVC » après 48 h, est-il conforme à la pratique québécoise ?
2. Corps étranger cornéen : « dans les 24 h » pour une particule centrale, profonde ou rouillée que le médecin ne peut pas retirer ; rôle de l’optométriste québécois (non mentionné) ?
3. Hématome rétrobulbaire : le seuil PIO > 40 mmHg (EyeWiki) convient-il comme repère pour l’urgentologue, avec baisse de vision ou DPAR ?
4. Hyphéma : nommer atropine 1 % et acétate de prednisolone 1 % comme exemples est-il conforme à l’usage local ?
5. Cataracte congénitale : fenêtres 4 à 6 semaines (un œil) et 6 à 8 semaines (deux yeux) affichées comme repères ; correspondent-elles à la pratique des centres pédiatriques québécois ?
6. QCM G-028 (traumatisme non accidentel) : formulation du signalement au DPJ adaptée à l’externe ?

## Incertitudes
- Les licences des 5 candidates (IMG3-300 à 304) et le contenu exact des figures (flèches, textes incrustés) sont à vérifier au téléchargement.
- `n-amaurose` n’a ni photo ni paire dessinée : son Voir montre la coupe horizontale « eye » (chargée de petites étiquettes) jusqu’à l’arrivée d’IMG3-300 ou d’une figure neuve.
