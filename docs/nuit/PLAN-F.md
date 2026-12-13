# Plan F · Neuro-ophtalmologie (agent F, 4 h 40)

1. Cible : 5 fiches complètes FR + EN plutôt que 6 ; une fiche non finie à 6 h 30 reste hors `ORDER.F`.
2. Ordre : n-oedeme-papillaire (5 h 05) → n-noia (5 h 30) → n-paralysies (5 h 55) → simulateur « Voies optiques » (6 h 15) → n-nevrite, puis n-horner si le temps le permet ; n-champ-visuel seulement si tout le reste est livré.
3. Chaque fiche = r-decollement champ pour champ : Voir (photo + point chaud), Comprendre (`OPH.mech` 4–5 étapes au toucher), Décider (≤ 3 drapeaux, arbre v2, vignette ≤ 25 mots, Traitement {first, refer, pitfall, qc}), 2–3 QCM `F-0xx`, couche HY, EN complet (QCM EN inclus), sources dans FACTS § J.
4. Fichiers : data/fiches-neuro.js, quiz-f.js, hy-neuro.js, ext-neuro.js, data-en/fiches-neuro.js, src/figures-neuro.js, src/sim-voies-optiques.js (+ .css). Partagés : une ligne par fiche dans data/voir-hotspots.js, section J de docs/FACTS.md.
5. Figures : 3 kits SVG maison réutilisés (papille en face ; schéma des voies vues d'en haut, partagé avec le simulateur ; œil et muscles pour la motilité). Tokens seulement, fluo = signe décisif.
6. Renvois sans doublon : `papille-oedeme`, `pupilles-neuro` (A5), `r-oacr` (ACG), `g-crise` (III douloureux ≠ crise), module H pour le ptosis ; simulateurs pupilles et motilité de S via leur champ `fiches`.
7. Photos : OPH-219/220, IMG3-028, OPH-223 (pseudo-œdème), OPH-274, OPH-221 ; chaque image regardée avant tout point chaud. Pupilles et paupières : schémas seulement, aucun visage.
8. Clinique sourcée (NANOS, AAO/EyeWiki, StatPearls, ONTT, IIHTT, EULAR/ACR ACG, SCO) ; posologies canadiennes ; doutes sous « à valider par un clinicien ».
9. Autocritique après chaque fiche : wordcount (copie locale du script, module F), captures 390 px des 4 écrans, relecture clinique ; une ligne dans STATUS-F.
10. Simulateur : mode 1 (toucher une lésion → 2 champs + nom), mode 2 (2 champs → toucher la lésion, correction motivée), cas au hasard ; vérité dans docs/sims/VOIES-VERITE.md.
11. Risque principal : le temps. Je coupe le détail (« Pour aller plus loin ») avant de couper la qualité.
