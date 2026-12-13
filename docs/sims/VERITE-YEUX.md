# Vérité de terrain · simulateurs « yeux » (Le Labo)

Ce document dit ce que les simulateurs `#sim-pupilles`, `#sim-cover`, `#sim-reflet` et `#sim-motilite` enseignent, et d'où vient chaque paramètre du moteur (src/sim-yeux.js, src/sim-reflet.js, src/sim-motilite.js). Même méthode que pour le B-scan (docs/bscan/) : sources écrites, puis vidéos pédagogiques regardées dans le navigateur intégré (aucun téléchargement), puis tableau de consensus. Tout ce qui n'est pas confirmé par une source est marqué **à valider par un clinicien**.

## 1. Sources

### Sources écrites (consultées le 13 déc. 2026)
| Code | Source | Ce qu'on en tire |
|---|---|---|
| W1 | EyeWiki, *Anisocoria* | Anisocorie physiologique ≤ 1 mm, jusqu'à 20 % de la population, « typically equal in light and dark ». Horner : plus marquée à l'obscurité. III : plus marquée à la lumière, ptosis, œil « down and out ». Adie : mauvaise réaction à la lumière, réaction de près conservée, pilocarpine 0,1 à 0,125 %. Pharmacologique : pas de réponse à la pilocarpine 1 %. |
| W2 | EyeWiki, *Relative Afferent Pupillary Defect* | Lampe balancée « alternating quickly », patient qui regarde au loin. Atteinte bilatérale symétrique : pas de DPAR (« bilateral APD »). Gradation en croix et filtres neutres comparables. Pièges : iris foncés, petites pupilles, anisocorie, défaut efférent. |
| W3 | Wikipedia, *Hirschberg test* (cite Eskridge 1988, Wheeler 1942) | Reflet normal légèrement nasal, environ 0,5 mm. |
| W4 | Pundlik et coll., *Transl Vis Sci Technol* 2019;8(1):19 | Ratio de Hirschberg théorique ≈ 22 Δ/mm ; mesuré 19,3 ± 1,8 Δ/mm (n = 25). |
| G | Fiches du module G (STATUS-G, « Pour S ») | Bruckner à environ 1 m, pièce sombre, les deux pupilles dans le même faisceau ; reflet blanc = urgence ; l'œil dévié ou le plus amétrope a le reflet le plus clair. Hirschberg à 33 cm, 1 mm ≈ 7° ≈ 15 Δ ; bord pupillaire ≈ 15°, mi-iris ≈ 30°, limbe ≈ 45°. Règles de direction du test de l'écran. |
| F | Fiches du module F (STATUS-F, « Pour S ») | Vocabulaire : « DPAR », « anisocorie plus marquée au noir / à la lumière », « paralysie du III (nerf oculomoteur) ». |

StatPearls (NCBI) n'a pas pu être consulté depuis le conteneur (page reCAPTCHA) : les paramètres qui en auraient dépendu sont marqués « à valider ».

### Vidéos regardées (YouTube, navigateur intégré, sans téléchargement)
| Code | Vidéo | Ce qu'on en tire |
|---|---|---|
| V1 | [How to examine RAPD](https://www.youtube.com/watch?v=HSYo7LhfV3A) (sam tapsell, 2 min 29) | **Transcription complète lue.** Regard au loin pour éviter la miose d'accommodation ; tailles comparées lumière allumée puis éteinte ; « constrict briskly then relax a little » ; balancer « quickly but pausing on each eye for around 2 seconds » ; DPAR : les deux pupilles se dilatent quand la lampe arrive sur l'œil atteint ; pas d'anisocorie dans un défaut afférent ; pas de DPAR par cataracte ni hémorragie du vitré ; DPAR léger possible dans l'amblyopie. |
| V2 | [Assessment of RAPD](https://www.youtube.com/watch?v=g0bmA2rS-0o) (H. Danesh-Meyer, 3 min 38) | **Transcription complète lue.** Salle sombre, regard au loin, lampe forte à 10 à 20 cm ; chaque pupille seule d'abord ; « hold the light at that eye for two to three seconds » et **la même durée sur chaque œil**, sinon DPAR artificiel (blanchiment inégal) ; juger sur 2 ou 3 passages, sinon laisser récupérer quelques secondes ; lampe tenue devant chaque œil, sans pivoter. Gradation : léger = l'œil atteint se contracte moins et relâche plus vite ; modéré = premier mouvement immobile ou dilatation ; sévère = dilatation franche d'emblée. |
| V3 | [Pupil 4, Clinical grading of an RAPD](https://www.youtube.com/watch?v=10IrHJBn6TY) (AP's Ophthalmology pearls, 3 min 04) | Description : gradation clinique et pupille amaurotique. |
| V4 | [RAPD, Marcus Gunn pupil](https://www.youtube.com/watch?v=AFYY1qxF0T0) (A. G. Lee, 8 min) | Repérée ; transcription non lue (voir limites). |
| V5 | [Relative Afferent Pupillary Defect](https://www.youtube.com/watch?v=WrNYqNH3b3A) (Kellogg Eye Center, 37 s) | Repérée (démonstration muette, sans sous-titres). |
| V6 | [Cover Test](https://www.youtube.com/watch?v=Wf8DGL7WE8U) (Kellogg Eye Center) | Repérée ; démonstration du test écran-découvert. |
| V7 | [Tropias versus phorias](https://www.youtube.com/watch?v=PRa7mPx2XVs) (T. Root, OphthoBook, 5 min 13) | **Transcription complète lue.** Hirschberg : « 1 mm off of the pupil equals about 7° of misalignment or 15 prism diopters » ; tropie = toujours déviée, vue au test écran-découvert ; phorie = seulement quand la fusion est rompue, vue au test alterné (« cross cover ») ; exemples : exotropie gauche ≈ 20 Δ, exophorie ≈ 10 Δ. |
| V8 | [Cover tests](https://www.youtube.com/watch?v=qsoRXzFbzTY) (AP's Ophthalmology pearls, 8 min) | **Transcription complète lue (traduction automatique).** Couverture, découverte, puis alterné ; cible de loin (une lettre une ou deux lignes au-dessus de la meilleure acuité) et cible de près accommodative ; **« la lumière d'une torche n'est pas une cible de fixation appropriée »** ; reflet cornéen noté d'abord ; à la découverte, l'œil qui reprend la fixation indique une préférence (strabisme constant), sinon tropie alternante ; phorie = mouvement de récupération par vergence fusionnelle, de même vitesse des deux côtés ; l'alterné montre la déviation totale, ne sépare ni phorie et tropie ni unilatérale et alternante ; cache translucide de Spielmann pour voir derrière ; pas de mouvement malgré une tropie : œil aveugle, pseudo-strabisme, restriction, fixation excentrique. |
| V9 | [Cover tests: direct, indirect, cover-uncover, alternate](https://www.youtube.com/watch?v=oLY3R6U060g) (Insight Ophthalmology) | Description : « the principle behind cover tests is the breaking of fusion ». |
| V10 | [Hirschberg test explained](https://www.youtube.com/watch?v=pXRkfOh0lfQ) (Dr Babita) | Repérée ; procédure et lecture du reflet. |
| V11 | [Corneal light reflex test](https://www.youtube.com/watch?v=j57G7N1CnOE) (Med School Made Easy) | Repérée. |
| V12 | [How to test extraocular movements](https://www.youtube.com/watch?v=MsBDVW-gdF0) (Kellogg Eye Center) | Repérée, non transcrite : la motilité s'appuie sur les fiches F et l'enseignement classique (§ M). |

## 2. Tableau de consensus et paramètres du moteur

### § P · Pupilles (`#sim-pupilles`)
| Paramètre du moteur | Valeur | Source | Statut |
|---|---|---|---|
| Durée par œil (étiquette « 2 à 3 s par œil ») | acceptée de 1,5 à 4,5 s (médiane) | V1 (« around 2 seconds »), V2 (« two to three seconds ») | confirmé |
| Même durée sur chaque œil (étiquette) | rapport des durées moyennes < 1,6 | V2 (DPAR artificiel sinon) | confirmé (seuil à valider) |
| Passage rapide entre les yeux | ≤ 0,6 s sans œil éclairé | W2, V1 (« quickly ») | seuil à valider |
| Salle sombre par défaut en mode DPAR | ambiance 0,012 contre 0,6 (salle éclairée) | V1 (« lights off ») | confirmé |
| Regard au loin | implicite ; le bouton « De près » sert à l'anisocorie | V1, W2 | confirmé |
| Réflexe consensuel, aucune anisocorie dans un défaut afférent | même commande aux deux pupilles | V1 | confirmé |
| Échappement pupillaire (redilatation sous la lampe) | réponse transitoire d'un œil adapté au noir, qui décroît (τ 1,2 s) | V1 (« constrict briskly then relax a little ») | forme confirmée, durée à valider |
| DPAR = les deux pupilles se dilatent à l'arrivée sur l'œil atteint | afférent réduit de 0,3 à 1,5 unité log | V1, W2 | confirmé |
| Gradation en mots | léger 0,3 ; modéré 0,6 à 0,9 ; sévère 1,2 à 1,5 unité log | V2 : le modèle reproduit ses trois tableaux (léger : moindre constriction puis redilatation ; modéré : immobile ou dilatation d'emblée ; sévère : dilatation franche) ; W2 (équivalence croix et filtres) | forme confirmée, correspondance en unités log à valider |
| Cataracte, même dense : pas de DPAR | afférent normal, pupille grisâtre | V1 | confirmé |
| Atteinte bilatérale symétrique : pas de DPAR | afférent 0,2 et 0,18 (écart invisible) | W2 | confirmé |
| Latence du réflexe | 0,24 s | physiologie de la pupille | à valider |
| Constriction rapide, redilatation lente | τ 0,2 s et 0,9 s | physiologie de la pupille | à valider |
| Réponse log-linéaire à l'éclairement | sur 2,5 unités log | modèle | à valider |
| Diamètres | maximum 7,4 − 0,035 × (âge − 20) mm (5,4 à 7,4), minimum 2,2 mm | usage courant | à valider |
| Anisocorie physiologique | 0,5 à 0,8 mm, identique lumière et obscurité | W1 | confirmé |
| Horner : plus marquée à l'obscurité | dilatation maximale réduite de 1,8 mm | W1 | confirmé |
| Horner : retard de dilatation | τ de redilatation 3,2 s (contre 0,9 s) | enseignement classique | à valider |
| Horner : ptosis léger et paupière inférieure remontée | MRD1 2,5 mm (contre 4,3), MRD2 4,3 mm (contre 5,3) | enseignement classique | valeurs à valider |
| III : plus marquée à la lumière, ptosis franc, œil en bas et en dehors | parasympathique 4 %, MRD1 −1,6 mm, regard 18° en dehors et 9° en bas | W1 | confirmé (valeurs à valider) |
| Adie : dissociation lumière-près, réponse de près lente | lumière 10 %, près 72 % avec τ 2,6 s et 6 s | W1 | forme confirmée, durées à valider |
| Pharmacologique : ni lumière ni près | parasympathique 0, pupille 7,8 mm ou plus | W1 | confirmé |
| Pilocarpine (texte de correction) | 0,1 % contracte l'Adie ; 1 % ne contracte pas la mydriase pharmacologique | W1 | confirmé |

### § C · Test de l'écran et Hirschberg (`#sim-cover`)
| Paramètre du moteur | Valeur | Source | Statut |
|---|---|---|---|
| Écran-découvert : regarder l'œil **non couvert** | consigne affichée « Couvre un œil, regarde l'autre » | G, V6, V7 | confirmé |
| Sens de la refixation | vers l'extérieur = ésotropie, vers le nez = exotropie, vers le bas = hypertropie | G | confirmé |
| Découvrement : regarder l'œil qui était couvert | phorie = mouvement de retour de cet œil seulement | V7, V9 | confirmé |
| Test alterné | supprime la fusion, montre la déviation totale, ne sépare pas tropie et phorie | V7, V9 | confirmé |
| Loi de Hering | l'œil couvert bouge autant et dans le même sens (version) | physiologie | confirmé |
| Saccade de refixation | latence 0,18 s ; durée 21 ms + 2,2 ms par degré | séquence principale des saccades ; V8 (« la rapidité des mouvements rend les petits écarts visibles ») | valeurs à valider |
| Cible du test de l'écran | cible fixée au loin ; la lampe (« Reflets ») sert seulement au Hirschberg | V8 | confirmé |
| Voir derrière le cache (correction d'une phorie) | cache rendu translucide | V8 (cache de Spielmann) | confirmé |
| Retour de fusion (phorie) | vergence τ 0,22 s, plus lente que la saccade de refixation d'une tropie | V8 (récupération par vergence fusionnelle) | forme confirmée, durée à valider |
| Dérive sous le cache (phorie) | τ 0,5 s, d'où « cache tenu 2 s » | enseignement courant | à valider |
| Déviations des cas | tropies 20 à 35 Δ (hyper 8 à 14 Δ) ; phories 8 à 14 Δ | choix pédagogique | — |
| Δ en degrés | atan(Δ/100) | définition | confirmé |
| Hirschberg : décalage du reflet | 1 mm pour 15 Δ (7°) | G, V7 | règle d'enseignement confirmée ; **à valider** : W4 mesure 19 à 22 Δ/mm, la règle sous-estime donc la déviation (signalé dans la correction) |
| Reflet normal | 0,5 mm nasal | W3 | confirmé |
| Pseudo-ésotropie | repli d'épicanthus sur le canthus interne ; reflets centrés, aucun mouvement | G | confirmé |

### § R · Reflet rouge (`#sim-reflet`)
| Paramètre du moteur | Valeur | Source | Statut |
|---|---|---|---|
| Distance | 1 m : les deux pupilles dans le même faisceau ; 30 cm : un seul œil ; 3 m : reflets pâles | G | confirmé |
| Salle sombre | pupilles 6,2 mm (3,2 mm en salle éclairée) | G | confirmé (diamètres à valider) |
| Normal | deux reflets rouge orangé égaux, reflets cornéens centrés | G | confirmé |
| Reflet blanc | leucocorie : « référer en ophtalmologie dans les 24 h, par appel direct, pour un examen au plus tard dans les 72 h » (formule de la fiche p-leucocorie) | G, critique passe 2 (référence canadienne : examen dans les 72 h) | confirmé |
| Reflet absent ou terne | obstacle (cataracte, sang) ; nourrisson : « sans délai » (privation, formule de p-amblyopie) | G | confirmé |
| Asymétrie | l'œil dévié (9°, environ 16 Δ) a le reflet le plus clair | G | confirmé |

### § M · Les 9 positions du regard (`#sim-motilite`)
| Paramètre du moteur | Valeur | Source | Statut |
|---|---|---|---|
| L'œil sain fixe la lampe ; l'œil atteint reçoit la même commande (Hering) | positions locales limitées par l'atteinte | physiologie | confirmé |
| Reflets cornéens relatifs à la lampe | 1 mm ≈ 15 Δ (même règle que le Hirschberg) | G, W4 | règle à valider (voir § C) |
| VI : abduction limitée, ésotropie qui augmente du côté atteint, pire de loin | œil bloqué à 2° d'abduction ; 6° (≈ 10 Δ) d'ésotropie en position primaire | F (« VI gauche : ésotropie qui augmente en regard à gauche ») | forme confirmée, valeurs à valider |
| IV : hypertropie qui augmente en adduction et en regard en bas | 3° en primaire, jusqu'à 11° (≈ 19 Δ) en bas et en dedans | F (« IV droit : hypertropie droite qui augmente en regard à gauche et tête inclinée à droite ») | forme confirmée, valeurs à valider |
| IV : test de Bielschowsky (tête inclinée) | +5° tête inclinée du côté atteint, −2° de l'autre côté ; visage pivoté de 12° | F (même phrase) | forme confirmée, valeurs à valider |
| III : ptosis, œil en bas et en dehors, mydriase ; abduction conservée | adduction bloquée à 12° d'abduction, verticalité entre −16° et −7°, pupille 7 mm | W1, F | confirmé (valeurs à valider) |
| Orbitopathie thyroïdienne : restriction du droit inférieur | élévation plafonnée à 3°, rétraction de la paupière supérieure (MRD1 6,7 mm) | enseignement classique ; fiche o-orbitopathie-thyroidienne | à valider |
| Fracture du plancher avec incarcération | élévation plafonnée à 4°, abaissement à −8° ; nausées, pouls lent chez l'enfant | enseignement classique ; fiche u-fracture-orbite ; CRITIQUE (« œil blanc », réflexe oculocardiaque) | à valider |
| Positions | 28° horizontal, 22° vertical | choix pédagogique | — |

### Vérification du sens de l'anisocorie (sortie du modèle, 13 déc. 5 h 17)
| Cas | Lumière OD / OG (mm) | Obscurité OD / OG (mm) | Près | Lampe sur OD |
|---|---|---|---|---|
| Horner OD | 2,86 / 3,38 (écart 0,52) | 4,41 / 6,15 (écart 1,74) : **plus marquée au noir** | les deux se contractent | les deux se contractent |
| III OD | 6,94 / 3,35 (écart 3,59) : **plus marquée à la lumière** | 7,07 / 6,05 (1,02) | OD immobile | OD immobile, OG se contracte (consensuel) |
| Adie OG | 3,57 / 6,98 (3,41) : **plus marquée à la lumière** | 6,79 / 7,33 (0,53) | OG −3,04 mm, lent (dissociation lumière-près) | OG immobile |
| Pharmacologique OD | 8,31 / 3,56 (4,75) : **plus marquée à la lumière** | 8,31 / 6,76 (1,55) | OD immobile | OD immobile |
| Physiologique | écart 0,52 | écart 0,52 : **identique** | normal | normal |
| DPAR OG | aucun écart | aucun écart | normal | normal |

### § D · Délais de référence des lignes « Suite » (alignés sur `treatment.refer` des fiches, critique passe 2)
| Cas du simulateur | Délai affiché | Fiche de référence |
|---|---|---|
| DPAR, névrite optique | dans les 24 h (IRM) | n-nevrite |
| DPAR, neuropathie ischémique après 50 ans | immédiatement (ACG) | n-noia |
| DPAR, occlusion de l'artère centrale | immédiatement, comme un AVC | u-vision-brutale, r-oacr |
| Atteinte bilatérale symétrique | dans les 24 h | n-nevrite (« immédiatement si les deux yeux » pour une névrite) : à valider |
| Cataracte | sans urgence (suivi régulier) | aucune fiche : à valider |
| Horner douloureux | à l'urgence immédiatement | n-horner |
| Horner indolore | cette semaine, imagerie de toute la voie | n-horner |
| III avec pupille atteinte | à l'urgence immédiatement | n-paralysies |
| IV ou VI isolé | dans les 24 h (immédiatement si céphalée, œdème papillaire, autre nerf) | n-paralysies |
| Orbitopathie thyroïdienne, diplopie récente | cette semaine ; immédiatement si acuité, couleurs ou DPAR | o-orbitopathie-thyroidienne |
| Incarcération du plancher | immédiatement | u-fracture-orbite |
| Strabisme constant (et reflet asymétrique) | cette semaine | p-strabisme, p-amblyopie |
| Leucocorie, reflet absent | dans les 24 h, par appel direct, examen au plus tard dans les 72 h | p-leucocorie |

## 3. Mots des examinateurs (repris tels quels dans les consignes)
- Lampe alternée : « regarde au loin », « éteins la lumière », « balance vite », « environ 2 secondes par œil », « les deux pupilles se dilatent » (V1 : *fix on a distant object*, *lights off*, *swing quickly*, *pausing on each eye for around 2 seconds*, *both pupils dilate*).
- Échappement : *constrict briskly then relax a little* (V1) ; dans le simulateur, « la légère redilatation sous la lampe est l'échappement normal, symétrique ».
- Test de l'écran : *cover-uncover*, *cross-cover*, *take up fixation*, *breaking of fusion* (V7, V9) ; dans le simulateur : « prendre la fixation », « revient quand on le découvre ».
- Technique de la lampe (V2) : *hold the light at that eye for two to three seconds*, *illuminate each pupil for the same amount of time*, *hold the light directly in front of the eye … not to pivot it*, *look for an initial response … as well as the speed of dilation* ; gradation *mild, moderate, severe* (dans le simulateur : léger, modéré, sévère).
- Test de l'écran (V8, traduction automatique) : « l'œil découvert va bouger pour prendre la fixation », « mouvement de récupération », « vergence fusionnelle », « l'obturateur est rapidement alterné entre les deux yeux », « obturateur Spielmann translucide ».

## 4. Erreurs fréquentes et réponse du simulateur
| Erreur | D'où | Ce que fait le simulateur |
|---|---|---|
| Rester entre les deux yeux (les pupilles se dilatent dans le noir et imitent un DPAR) | V1, W2 | étiquette « passage rapide » ; le tracé montre la dilatation pendant le passage |
| Rester trop longtemps sur un œil (l'échappement est pris pour un DPAR) | V1 | échappement modélisé, symétrique ; étiquette « 2 à 3 s par œil » |
| Faire le test en salle éclairée (petites pupilles, signe discret) | V1 | bascule de salle ; le DPAR y est deux fois moins visible ; étiquette « salle sombre » |
| Conclure « normal » devant une atteinte bilatérale symétrique | W2 | cas `bilateral` |
| Attribuer un DPAR à une cataracte | V1 | cas `cataracte-od` et `cataracte-og` |
| Ne pas soulever une paupière ptosée (III) | usage clinique | bouton « Paupières levées » ; étiquette « paupière soulevée » |
| Regarder l'œil couvert au lieu de l'autre | V7, V8 | consigne de la légende ; correction « l'œil X bouge… » |
| Passer plus de temps sur un œil que sur l'autre (DPAR artificiel) | V2 | étiquette « même durée sur chaque œil » |
| Faire fixer la lampe pendant le test de l'écran | V8 | la lampe « Reflets » est séparée du test ; la cible reste au loin |
| Retirer le cache trop vite (la phorie n'a pas le temps d'apparaître) | usage clinique | dérive τ 0,5 s ; étiquette « cache tenu 2 s » |
| Marquer une pause entre deux yeux au test alterné (la fusion revient) | V9 | fusion rétablie après 0,18 s ; étiquette « test alterné » |
| Prendre une pseudo-ésotropie pour une ésotropie | G | cas `pseudo-esotropie` (reflets centrés) |
| Bruckner à 30 cm, un œil à la fois (aucune comparaison possible) | G | bouton de distance ; étiquette « à environ 1 m, les deux yeux ensemble » |
| Motilité : ne tester que 4 directions (on rate le IV, qui se voit en bas et en dedans) | usage clinique | étiquette « les 9 positions » |
| III : oublier de soulever la paupière pour voir l'œil | usage clinique | bouton « Paupières levées » |

Les erreurs sans source vidéo (« usage clinique ») sont **à valider par un clinicien**.

## 5. Limites
- Le navigateur intégré était partagé avec d'autres agents : en arrière-plan, YouTube n'affichait pas le panneau de transcription. Quatre transcriptions complètes lues (V1, V2, V7, V8) en ouvrant brièvement mon propre onglet ; pour les autres, titres, durées et descriptions publiques seulement. L'accès direct à l'API de transcription a été refusé et n'a pas été contourné.
- Les captures d'écran de la page vidéo sont masquées par le navigateur : aucun délai n'a pu être mesuré image par image. Les constantes de temps (latence, constriction, redilatation, saccade, vergence) sont donc des estimations physiologiques, toutes marquées « à valider ».
- StatPearls (NCBI) inaccessible depuis le conteneur.
- La motilité a été construite en dernier, à partir des fiches F et de l'enseignement classique ; V12 (Kellogg) n'a pas pu être transcrite. Ses valeurs chiffrées sont toutes à valider.
