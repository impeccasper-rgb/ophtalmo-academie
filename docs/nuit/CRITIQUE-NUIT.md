# Critique de nuit (13 déc. 2026)

Le critique n'édite que ce fichier. Passes les plus récentes en haut.

## Passe 8 — 06:45 (bonus après le gel)

### Verdicts
| Élément | Verdict | Motif |
|---|---|---|
| `n-horner` → ORDER.F | **OUI** | Clinique conforme à la source ; 4 écrans à 390 px sans erreur ni débordement ; Voir par simulateur (`horner-og` : petite pupille et ptosis léger à gauche, cohérent avec la vignette) ; `wordcount F` : 0 dépassement ; EN complet. |
| `n-champ-visuel` → ORDER.F | **OUI** | Idem ; Voir = Voies optiques compact (cas chiasma : deux hémichamps temporaux noirs) ; règle de la SAAQ exacte. |
| `triage` → LIVE_SIMS | **OUI** | Citation corrigée : le retour cite la clause de `refer` dont le délai est celui attendu (vérifié sur Fuchs : « Cette semaine » / « Cette semaine si œdème qui gêne la vision »). Le bouton « Agrandir » de 68 × 28 px est celui du composant de figure partagé par toutes les fiches, pas un défaut du simulateur. |

`validate.js` OK et `node --check` propre sur data/, data-en/ et src/ au moment de ce relevé.

### Affirmations vérifiées à la source
| Affirmation | Fiche | Verdict | Source |
|---|---|---|---|
| Horner aigu et douloureux = urgence neurologique, dissection carotidienne, angio-TDM ou angio-IRM du cou | n-horner | Exact (« should be considered a neurologic emergency ») | https://eyewiki.aao.org/Horner_Syndrome |
| Anisocorie plus marquée au noir, retard de dilatation | n-horner | Exact | même source |
| Apraclonidine 0,5 % : inversion de l'anisocorie ; faux négatif au début | n-horner | Exact (sensibilisation en 5 à 8 jours) | même source |
| Horner isolé sans cause : imagerie du cou et du thorax (apex) | n-horner | Exact | même source |
| Champ de moins de 30° de chaque côté du méridien vertical : essentiellement incompatible avec la conduite (classes 5, 6 et 8) | n-champ-visuel | Exact | https://www.legisquebec.gouv.qc.ca/en/document/cr/C-24.2, r. 40.1 |

Non relus à la source, jugés conformes à l'enseignement courant : atteinte bitemporale d'abord supérieure par compression du chiasma, épargne maculaire dans l'AVC de la cérébrale postérieure, test à la pilocarpine 1 % pour la mydriase pharmacologique.

### Corrections (MINEURES, aucune ne bloque)
1. **[F]** `n-champ-visuel`, bloc Québec : écrire « de chaque côté du méridien vertical » (texte du règlement) plutôt que « d'un côté ».
2. **[F]** `n-horner` : l'apraclonidine est à éviter chez le nourrisson ; une demi-phrase en « Pour aller plus loin » suffit, ou rien si la fiche ne vise que l'adulte.
3. **[W]** Bouton « Agrandir » des figures comparées : 68 × 28 px sur tout le site, sous la cible de 44 px. Défaut antérieur à la nuit, à corriger à la prochaine session.

### Ce qui est excellent
`n-champ-visuel/voir` : la fiche s'ouvre sur deux champs et le schéma des voies, et l'apprenant doit toucher le chiasma avant de lire quoi que ce soit.

## Passe 7 — 06:36 (dernier contrôle)

### POUSSÉE FINALE : OK, avec 3 réserves précises
1. **LIVE_SIMS** : ajouter `motilite` et `voies-optiques`. `triage` seulement si la correction 1 est faite ; sinon le laisser hors liste (la route directe reste).
2. **IMG3-093** (orgelet, `o-chalazion`) : seule image douteuse. Un seul œil, personne non reconnaissable, mais sujet d'allure jeune et âge inconnu. Si la page source ne dit pas « adulte », la retirer et garder OPH-018.
3. **Lancer les contrôles sur un arbre figé** : à 6 h 32, `validate.js` signalait `data/ext-neuro.js: missing ) after argument list` (fichier en cours d'écriture par F) ; à 6 h 33, tout passait (`node --check` sur data/, data-en/, src/ : 0 erreur). Refaire `node --check` et gates après la dernière écriture des agents, juste avant de pousser.

### Production (a4949a8, sans cache, relevé à 6 h 32)
Titre du héros **bon en ligne** : largeur du texte = largeur de la boîte à 360, 390, 430, 768 et 1280 px en FR, à 390 et 1280 px en EN ; 2 lignes avec césure douce. `#ce-soir` : 2 582 px.

### Simulateurs non listés (joués à 390 px, sombre et clair ; 0 erreur console, 0 débordement, cibles ≥ 44 px sauf mention)
| Simulateur | LIVE_SIMS | Motif |
|---|---|---|
| `#sim-motilite` | **OUI** | Un écran (844 px). 6 cas joués : VI gauche et droit (abduction limitée, ésotropie qui augmente du côté atteint), IV gauche (œil plus haut, pire en bas et vers le nez et tête inclinée du même côté), incarcération du plancher (l'œil ne monte pas ; « immédiatement, surtout chez l'enfant »), normal ×2. Tout est juste. Même retour d'examinateur que la lampe alternée (« Tes gestes : les 9 positions, tête inclinée des deux côtés »). 24,1 Ko. |
| `#sim-voies-optiques` | **OUI** | Mode 2 en premier (« S'entraîner »), mode 1 en second (« Explorer »). 5 cas joués : nerf optique, chiasma, radiations pariétales (quadranopsie inférieure controlatérale) : justes. La correction montre « Champs donnés » contre « Ton choix donnerait » : excellent. Réserve mineure : 994 px, le bouton « Vérifier » est sous la ligne de flottaison. 27,5 Ko. |
| `#sim-triage` | **OUI après la correction 1, sinon NON** | 8 patients joués, 8 délais attendus conformes aux fiches ; « Trop tôt : sans danger, mais cela encombre la garde » et « Et ton premier geste ? » sont très bons. Mais un retour se contredit (correction 1). 18,7 Ko. |

### Photos de la nuit branchées en Voir (13 regardées une à une)
| Image | Verdict | Remarque |
|---|---|---|
| IMG3-101 (fluorescéine) | OK | Gros plan, aucun visage. |
| IMG3-083 (TDM) | OK, mais pas en première position | Flèches, astérisques et étiquette « Guitar Pick » incrustés : le signe est déjà montré, et le texte est en anglais. Aucune donnée d'identité. |
| IMG3-084 (TDM coronale) | OK | Une flèche incrustée. |
| IMG3-135 (segment antérieur) | OK | Un œil, une flèche. |
| IMG3-063, 136 (fonds d'œil) | OK | |
| IMG3-071 (angiographie) | OK | Chiffres 1 et 2 incrustés. |
| IMG3-132 (rétinoblastome, fond d'œil) | OK | Rétine seulement, aucun visage d'enfant. |
| IMG3-121 (ROP) | OK | Titres « Healthy retina / ROP retina » incrustés en anglais. |
| IMG3-093 (orgelet) | **Douteuse** | Un œil et un sourcil, non reconnaissable ; âge inconnu, allure jeune. Voir réserve 2. |
| IMG3-104 (lésion de paupière) | OK | Bande blanche vide sur le quart droit de l'image : recadrage à refaire plus tard. |
| IMG3-106 (TDM) | OK | Aucune donnée d'identité (seul un « P » d'orientation). |
| IMG3-137 (ptosis) | OK | Un œil, adulte, grille de mesure incrustée. |

Aucun visage reconnaissable, aucun nom, date ou numéro de dossier incrusté.

### Corrections
1. **MAJEUR [E]** `#sim-triage`, retour du cas kératocône : « Délai attendu : Cette semaine. » suivi de la citation « Kératocône · Dans les 24 h si baisse brutale avec cornée blanche ». Le retour cite la première clause de `refer`, qui ne correspond pas au délai attendu (table TRUTH). Correctif d'une ligne dans `src/sim-triage.js` : n'afficher la citation que si `D.delai` de la clause citée égale le délai attendu, sinon afficher seulement le titre de la fiche et « Ouvrir la fiche ». Concerne toutes les fiches B dont `refer` est un tableau.
2. **MINEUR [E]** `#sim-triage` en thème clair : bouton « Agrandir » de 70 × 28 px (sous 44 px).
3. **MINEUR [F]** `#sim-voies-optiques` : ramener sous 844 px (schéma moins haut) ou coller « Vérifier » au-dessus de la barre d'onglets.
4. **MINEUR [E] [I1]** IMG3-083 : ne pas l'utiliser comme première image Voir (signe déjà fléché) ; IMG3-104 : recadrer la bande blanche.

### Bilan des 8 passes
Corrections cliniques demandées et faites : ceftriaxone du nouveau-né (plafond retiré), III récent (angiographie pour tous), cohérence des délais (OACR, névrite, cellulite, ROP). Aucune erreur clinique ouverte. Reste pour la prochaine session : glaucome congénital à deux délais (`g-dev` contre `p-larmoiement-bebe`), deux délais chiffrés à sourcer en E (« 2 heures », « 24 à 48 h »), schémas de repli de H à remplacer par les photos contrôlées.

### Ce qui est excellent
`#sim-voies-optiques` en mode 2 : deux champs, on touche la lésion, et la correction pose côte à côte les champs donnés et ceux que le choix aurait produits. L'erreur devient l'explication.

## Passe 6 — 06:28

### Liste finale avant la poussée de 6 h 50
**Aucune correction indispensable de contenu. Aucune fiche à retirer d'ORDER.** Une seule condition : que l'instantané du titre soit bien en ligne (voir « Production »). Les mineurs ci-dessous peuvent attendre la prochaine session.

### Arbre local (reconstruit, `validate.js` OK, `wordcount E` : 0 dépassement)
- **Titre du héros : corrigé.** Mesuré à 360, 390, 430, 768 et 1280 px, FR et EN : largeur du texte = largeur de la boîte partout (0 débordement), 2 lignes, la photo passe sous le titre en étroit (titre jusqu'à 182 px, photo à partir de 194 px à 390).
- **« Reprendre »** : affiche un titre de fiche (« Reprendre : Conjonctivite du nouveau-né »), plus d'identifiant de route.
- **`#ce-soir`** : 2 638 px (7 368 avant), une ligne par fiche, « Immédiatement si… » ouvert, trois groupes repliés.
- **`o-orbitopathie-thyroidienne`** : téprotumumab et sélénium absents des 4 écrans par défaut. Seule occurrence visible : « Sélénium oral pendant 6 mois » comme mauvaise réponse d'un QCM. Conforme.
- 4 hubs, Labo, Examens, `#sim-pupilles`, 6 écrans de fiches : 0 erreur, 0 débordement, 0 image cassée.

### Production (https://ocelle.net, sans cache, service worker bloqué, relevé à 6 h 24 puis 6 h 27)
- En ligne : 8 modules, 4 hubs, Labo avec la lampe alternée en vedette, `#ce-soir`, fiches E à H : 0 erreur console, 0 requête échouée, 0 image cassée.
- **Pas encore en ligne à 6 h 27 : le correctif du titre** (texte de 225 px dans 124, 154 et 194 px à 360, 390 et 430 px ; « L'ophtalmol » toujours tronqué, FR et EN) et `#ce-soir` compact (7 368 px). À revérifier dès que l'instantané de 6 h 28 est déployé ; je le referai en passe 7.

### Nouvelles fiches entrées dans ORDER.E avant le gel : lues en entier et vérifiées
| Affirmation | Fiche | Verdict | Source |
|---|---|---|---|
| Canthotomie sans attendre l'imagerie ; contre-indiquée si globe ouvert possible ; pince 20 s à 2 min ; branche inférieure d'abord, supérieure si la pression persiste | u-hematome-retrobulbaire | Exact sur tous les points | https://www.merckmanuals.com/en-ca/professional/eye-disorders/how-to-do-eye-procedures/how-to-do-lateral-canthotomy |
| Adulte sans incarcération : attendre au moins 14 jours ; prednisone 0,75 à 1 mg/kg 5 à 7 jours ; ne pas se moucher 4 à 6 semaines ; incarcération sévère = urgent | u-fracture-orbite | Exact (« prudent to wait at least 14 days ») | https://eyewiki.aao.org/Orbital_Floor_Fracture |
| Trappe de l'enfant : libération « dans les 24 à 48 h » | u-fracture-orbite | Non confirmé par la page lue (elle dit « urgent » sans chiffre) ; affirmation classique, à sourcer dans FACTS § I | à compléter |
| « Intervenir dans les 2 heures » | u-hematome-retrobulbaire | Non confirmé par la page lue (aucun chiffre) ; à sourcer ou écrire « le plus tôt possible » | à compléter |

### Notes finales de contenu
| Périmètre | Note |
|---|---|
| Site, accueil à 8 modules (local) | 8,5 / 10 |
| E (6 fiches) | 8,5 / 10 |
| F (4 fiches) | 9 / 10 |
| G (6 fiches) | 9 / 10 |
| H (5 fiches) | 8,5 / 10 |
| Labo (3 simulateurs + B-scan) | 9 / 10 |
| « Ce soir ou lundi ? » | 8,5 / 10 |

### Corrections restantes (toutes MINEURES, aucune ne bloque 6 h 50)
1. **[E]** `u-hematome-retrobulbaire` (« dans les 2 heures ») et `u-fracture-orbite` (« 24 à 48 h ») : deux délais chiffrés non retrouvés dans les sources lues. Les sourcer dans FACTS § I ou les remplacer par « sans délai ».
2. **[coordinateur, C et G]** Glaucome congénital : `g-dev` (data/ext-glaucome-b.js, ligne 150) dit « dans les 24 h », `p-larmoiement-bebe` dit « immédiatement ». Toujours deux délais.
3. **[H, I1]** `o-chalazion/voir` ouvre sur OPH-018 (EyeRounds, filigrane). Voir de o-ptosis, o-tumeurs-paupiere et o-orbitopathie-thyroidienne : schémas de repli corrects mais petits (170 px). À remplacer quand les photos seront contrôlées.
4. **[W]** `#ce-soir` : les lignes des modules B commencent par une majuscule (« Le jour même »), celles de C à H par une minuscule (« immédiatement ») ; unifier.
5. **[E]** `u-globe-ouvert/voir` : poser IMG3-100 après contrôle.

### Suivi de la passe 5
Faites (local) : 1 (titre), 2 (« Reprendre »), 4 et 5 (index compact, « Immédiatement si… »), 6 (feuille de `u-vision-brutale` : 8 mots), 7 (thyroïde). Ouverte : 3 (glaucome congénital).
Photos de la nuit : imgsrc3/web contient 47 fichiers, le dernier est IMG3-062 ; aucune image IMG3-063 à 137 n'est arrivée, donc aucun contrôle de visage possible. Aucune n'est utilisée dans une fiche visible : rien à retenir de ce côté.

### Ce qui est excellent
La nuit a tenu la consigne du propriétaire : 21 fiches nouvelles sans un seul dépassement de budget de mots, aucun nouveau type d'écran hors Labo, et le premier chargement n'a pas grossi (950 Ko gzip contre 936 au départ).

## Passe 5 — 06:10

Base : arbre local reconstruit (LIVE_MODULES = A à H, LIVE_SIMS = 4), `validate.js` OK. Parcourus à 390 px : accueil (FR, EN), 4 hubs, `#ce-soir` (FR, EN), `#labo`, `#recherche` (5 requêtes), `#apprendre`, 10 écrans de fiches tirés dans E, F, G, H. 0 erreur console, 0 débordement de page, 0 image cassée.

### À corriger avant ou juste après la poussée de 6 h 17
**Le nouveau titre du héros déborde sous la photo.** Mesuré : à 360, 390 et 430 px, le texte du `h1` fait 225 px dans une boîte de 124, 154 et 194 px ; « L'ophtalmologie » passe sous la photo et se lit « L'ophtalmol ». Idem en anglais (« Ophthalmology, »). À 768 px il dépasse de 16 px, à 1280 px de 22 px et touche la photo. C'est le premier écran du site. Si l'instantané est déjà parti, corriger dans la poussée suivante sans attendre 6 h 50.

### Notes
| Périmètre | Note | Motif |
|---|---|---|
| Accueil à 8 modules | 7 / 10 | Grille 2 colonnes réussie (2 129 px), couvertures E et F propres ; mais titre tronqué. |
| Hubs E, F, G, H | 8,5 / 10 | Vignettes dessinées de G sans visage ; H à 5 fiches. |
| « Ce soir ou lundi ? » | 7,5 / 10 | Juste, utile, mais 7 368 px de cartes. |
| Recherche | 9 / 10 | « strabisme », « hyphéma », « ptosis », « III », « leucocorie » : la bonne fiche en premier ou en deuxième. |
| E, F, G, H (fiches) | 8,5 à 9 | Inchangé ; schéma de o-tumeurs-paupiere refait (bord libre agrandi, cils perdus, lésion entourée). |

### Contrôle de l'index « Ce soir ou lundi ? » (54 fiches, comparées une à une à `treatment.refer`)
- Aucune erreur de classement : chaque fiche est dans le groupe de la première formule de son `refer`.
- Sentinelles toutes en « immédiat » : r-oacr, g-crise, r-decollement, r-endophtalmie, n-paralysies (III), n-noia (ACG), u-globe-ouvert, c-brulure, o-cellulite, p-conjonctivite-nn.
- Seules les fiches d'ORDER sont listées (u-hematome-retrobulbaire, u-fracture-orbite, n-horner, n-champ-visuel, o-larmoiement absentes : correct).
- Une contradiction entre modules : voir correction 3.

### Corrections
1. **MAJEUR, premier écran [W]** Titre du héros (FR et EN) : débordement mesuré ci-dessus. Corriger en CSS : taille fluide plus petite sous 480 px (le mot « L'ophtalmologie » doit tenir dans 154 px à 390, soit environ 22 px de corps), ou photo sous le titre à cette largeur ; `overflow-wrap: anywhere` en filet de sécurité. Revérifier à 360, 390, 430, 768 et 1280 px dans les deux langues.
2. **MAJEUR [W]** Bouton principal de l'accueil après une visite de l'index : « Reprendre : ce-soir ». L'identifiant de route s'affiche à la place d'un titre. « Reprendre » ne doit pointer que vers une fiche ou un module (titre lisible) ; sinon garder « Commencer ».
3. **MINEUR clinique [coordinateur, module C]** Glaucome congénital : `g-dev` dit « dans les 24 h », `p-larmoiement-bebe` dit « ophtalmologiste immédiatement » pour le même tableau (photophobie, grosse cornée). L'index les sépare donc. Aligner `g-dev` sur « immédiatement » ou G sur « dans les 24 h » ; je recommande « dans les 24 h, par appel direct » aux deux endroits (urgence chirurgicale en jours, pas en heures).
4. **MAJEUR lourdeur [W]** `#ce-soir` : 7 368 px à 390 px (54 cartes avec vignette). C'est la page la plus longue du site après `#apprendre`. Garder le groupe « Immédiatement » ouvert, replier « 24 h », « Cette semaine » et « Suivi » (composant « Pour aller plus loin » existant), et passer à une ligne par fiche sans vignette. Cible : moins de 3 000 px.
5. **MINEUR [W]** Index : 29 fiches sur 54 en « immédiat » parce que la première formule l'emporte (o-ptosis, c-surface, r-hta, o-orbitopathie y figurent pour leur forme grave). La condition affichée sous le titre sauve la lecture ; renommer le groupe « Immédiatement si… » ou afficher la pastille « Urgent » seulement quand le délai est inconditionnel.
6. **MINEUR [E]** `u-vision-brutale`, feuille finale à 13 mots : toujours ouverte.
7. **MINEUR [H]** `o-orbitopathie-thyroidienne` est entrée dans ORDER.H (5 fiches) : confirmer que téprotumumab et sélénium ne sont visibles que dans « Pour aller plus loin » ; je la relis en passe 6.

### Suivi de la passe 4
Faites : 1 (couvertures et grille), 2 (titre posé, mais voir correction 1), 4 (schéma des tumeurs), 5 (navigation sur une ligne : vérifié sur `u-globe-ouvert/voir`), 7 (compteur D cohérent avec ORDER). Ouvertes : 3 (OPH-018 en tête de o-chalazion, attend les images), 6.

### Ce qui est excellent
La recherche après l'ouverture des modules : « III » renvoie n-paralysies puis o-ptosis, « ptosis » renvoie H puis F puis G. Les renvois entre modules que le brief demandait se retrouvent sans effort.

## Passe 4 — 05:54

### Production (https://ocelle.net, 390 px, FR et EN, 22 chargements)
Rien de cassé. Accueil, `#r-decollement/voir` et `/decider`, `#investigations`, `#labo`, `#sim-pupilles`, `#sim-cover`, `#sim-reflet`, `#inv-bscan-sim`, `#module-e`, `#p-strabisme/voir` : 0 erreur console, 0 requête échouée, 0 image cassée, 0 débordement, dans les deux langues. Les 3 simulateurs tiennent en 844 px.

### Essai « 8 modules visibles » (copie locale du site construit, LIVE_MODULES forcé à A–H ; dépôt non touché)
0 erreur sur accueil, `#module-e` à `-h`, `#progression`, `#quiz`, `#labo`, à 390 et 1280 px. Un défaut visible : voir correction 1.

### Prêt à rendre visible (6 h 15)
| Module | Verdict | Fiches |
|---|---|---|
| **E** | **Oui** | u-oeil-rouge, u-vision-brutale, u-globe-ouvert, u-hyphema |
| **F** | **Oui, avec n-paralysies** | arbre corrigé et vérifié : tout III → question pupille ou céphalée → angio-TDM immédiatement, sinon angio le jour même ; drapeau, `refer`, piège et QCM alignés |
| **G** | **Oui** | 6 fiches |
| **H** | **Oui** | o-cellulite, o-chalazion, o-ptosis, o-tumeurs-paupiere (4 au catalogue, `wordcount H` : 0 dépassement) |
| Condition commune | **Corrections 1 et 2 d'abord** | couvertures des cartes de module et titre du héros |

Avis sur le titre et la méta : « L'ophtalmologie, signe par signe » est juste, court et reste vrai à 8 modules : oui. Méta : bonne, mais elle tait ce que personne d'autre n'a ; mettre les simulateurs avant les jeux : « Apprends à voir le signe qui compte, de l'urgence à la rétine : images, cas et simulateurs d'examen. Gratuit, sans pub, en français et en anglais. »

### Notes
| Périmètre | Note | Motif |
|---|---|---|
| Production | 8,5 / 10 | Mise en ligne propre ; Labo et 3 simulateurs fonctionnels en FR et EN. |
| E | 8,5 / 10 | Voir du globe ouvert : paire normal / pupille en goutte avec « Révéler » ; acceptable en attendant la photo. |
| F | 9 / 10 | `n-paralysies/voir` par simulateur (`iii-od`, « Paupières levées », lumière, sombre, de près) : meilleur écran Voir de la nuit. |
| G | 9 / 10 | « Au plus tard des deux » ajouté ; « 2 heures » retiré ; hub du module avec 6 vignettes dessinées, sans visage. |
| H | 8 / 10 | Texte sûr. Voir de o-ptosis et o-tumeurs : schémas de repli de 170 px, corrects mais pauvres. |
| Accueil à 8 modules | 6 / 10 | Voir correction 1. |

### Corrections
1. **MAJEUR, avant de rendre visible [W]** Accueil à 8 modules : les cartes E, F, G, H ont une **bande de couverture noire vide** de 85 px (COVER non défini). Quatre rectangles noirs à la suite ont l'air d'images cassées, et l'accueil passe de 2 153 à 3 107 px à 390 px. Deux sorties : (a) couvertures prises dans ce qui existe et est libre : E = IMG3-060 (hyphéma), F = IMG3-028 (œdème papillaire), G et H = la vignette dessinée de leur première fiche (celles du hub `#module-g`) ; ou (b) supprimer la bande pour les modules sans couverture. Idéalement, cartes de module sur 2 colonnes à 390 px pour revenir sous 2 400 px.
2. **MAJEUR, avant de rendre visible [W]** Titre du héros : la production affiche encore « Cornée, glaucome et rétine ». Le remplacer dans le même commit que LIVE_MODULES.
3. **MINEUR [H] [I1]** `o-chalazion/voir` ouvre sur OPH-018 (EyeRounds, NC-ND, filigrane et signature incrustés). Permis par le brief, mais c'est la première image du module. Dès que IMG3-096 est contrôlée, la mettre en premier.
4. **MINEUR [H]** `o-tumeurs-paupiere/voir` : le schéma de repli (un ovale sous la paupière) ne montre ni perle, ni ulcère, ni cils perdus, soit les trois signes que la fiche enseigne. Dessiner au moins la madarose et le bord perlé, ou passer à IMG3-105 dès qu'elle est vue.
5. **MINEUR [W] [E]** `u-globe-ouvert/voir` à 390 px : le lien « ← Baisse de vision brutale : trier en 4 questions » prend toute la ligne et pousse le bouton « Comprendre → » dessous, à moitié sous la barre d'onglets. Tronquer le libellé du lien précédent (titre court ou « ← Précédente »).
6. **MINEUR [E]** `u-vision-brutale`, feuille finale : « OACR, décollement, vitré, NOIA : immédiatement ; névrite : dans les 24 h. » fait 13 mots pour un plafond de 12 ; « vitré » → retirer ou fusionner.
7. **MINEUR [coordinateur]** Module D affiche « 8 fiches » sur l'accueil alors qu'ORDER.D en liste 10 : vérifier le compteur (r-hcq et r-endophtalmie ?) avant d'afficher « 4 fiches » pour E, F et H à côté.

### Suivi de la passe 3
Toutes faites : 1 (III), 2 (Voir du globe ouvert, version de repli), 3 (H à 4 fiches avec replis), 4 (`n-paralysies/voir` par simulateur), 5 (névrite à 24 h), 7 (ROP, prophylaxie), 8 (`#sim-reflet` : « 72 h » présent dans les trois suites). Ouverte : 6 (héros), reprise en correction 2.
Images de la nuit : toujours absentes ; aucune n'est dans une fiche au catalogue (seules IMG3-028, 029, 057, 060 et OPH-018, déjà présentes avant la nuit, sont utilisées). Règle maintenue : pas de photo de la nuit dans une fiche visible avant contrôle.

### Ce qui est excellent
`n-paralysies/voir` : ptosis complet à droite, bouton « Paupières levées » pour découvrir l'œil en bas et en dehors et la mydriase, puis lumière, sombre et de près. Le signe se découvre par le geste de l'examen, sans photo de patient.

## Passe 3 — 05:38

Base : site reconstruit ; `validate.js` OK ; `wordcount` E et F : 0 dépassement ; 32 écrans à 390 px parcourus (8 fiches × 4), 0 erreur console, 0 débordement, 0 image cassée. Lus en entier : u-vision-brutale, u-hyphema, n-nevrite, n-paralysies. Lus en diagonale (drapeaux, arbre, traitement) : les 5 autres fiches H.

### Prêt à rendre visible (pour 6 h 15)
| Module | Verdict | Condition |
|---|---|---|
| **G** | **Oui** | Ceftriaxone corrigée : 0 plafond affiché (FR, EN, QCM), céfotaxime si hyperbilirubinémie ou calcium IV ajouté. |
| **E** | **Oui** | Les 4 fiches au catalogue sont justes. Reste non bloquant : correction 2. |
| **F** | **Après la correction 1** | `n-paralysies` : l'arbre laisse partir un III sans angiographie. Les 3 autres fiches sont prêtes. À défaut, sortir `n-paralysies` d'ORDER.F et rendre F visible à 3 fiches. |
| **H** | **Oui dès 3 fiches au catalogue** | o-cellulite et o-chalazion sont bonnes ; une seule fiche visible ferait un module vide. Voir correction 3. |
| Tous | — | [W] changer le titre du héros avant le premier module visible (correction 6). |

### Notes
| Périmètre | Note | Motif |
|---|---|---|
| Site, Labo dans Examens | 8,5 / 10 | Carte vedette B-scan + lien « Tous les simulateurs » en tête, même carte, pas de 6e onglet. Premier écran propre. |
| E (4 fiches) | 8,5 / 10 | Hyphéma conforme à la source point par point. Photos libres en Voir (IMG3-029, IMG3-060). |
| F (4 fiches) | 8 / 10 | ONTT et IONDT exacts ; `n-nevrite/voir` par la lampe alternée ; un défaut d'arbre sur le III. |
| G (6 fiches) | 9 / 10 | Correction faite ; `p-strabisme/voir` et `p-leucocorie/voir` par simulateur : l'idée 1 fonctionne. |
| H (6 fiches écrites, 1 au catalogue) | 8,5 / 10 | Contenu sûr et court ; H n'est pas en retard sur le texte, seulement sur les photos. |

### Affirmations vérifiées à la source (5)
| Affirmation | Fiche | Verdict | Source |
|---|---|---|---|
| Drépanocytose : éviter inhibiteurs de l'anhydrase carbonique, hyperosmotiques, apraclonidine ; lavage si PIO > 25 mmHg plus de 24 h (≥ 50 mmHg plus de 5 jours sinon) ; resaignement dans les 5 jours ; tête à 45° ; ni AAS ni AINS | u-hyphema | Exact sur tous les points | https://eyewiki.aao.org/Hyphema |
| III : angiographie seulement si pupille atteinte ou céphalée (arbre, question 2) | n-paralysies | **Insuffisant** : « All patients with a new onset 3rd nerve palsy require a CTA or MRA » ; la règle de la pupille ne vaut que pour un III complet et isolé | https://pressbooks.pub/casebasedneuroophthalmology/chapter/third-nerve-palsy |
| Microvasculaire : récupération en 3 mois, sinon chercher autre chose | n-paralysies | Exact | même source |
| NOIA non artéritique : environ 4 sur 10 gagnent 3 lignes à 6 mois ; autre œil 15 % en 5 ans | n-noia | Exact (42,7 % et 14,7 %, IONDT) | https://pmc.ncbi.nlm.nih.gov/articles/PMC3799463 |
| ONTT : prednisone orale seule inefficace et plus de récidives | n-nevrite | Confirmé par le communiqué du NEI ; le schéma posologique (1 g/j 3 jours, puis 1 mg/kg 11 jours) n'a pas pu être relu (page PubMed vide) | https://www.nei.nih.gov/about/news-and-events/news/oral-corticosteroids-alone-found-ineffective-optic-neuritis |

### Corrections
1. **MAJEUR clinique [F]** `n-paralysies/decider`, question 2 « III avec pupille atteinte ou céphalée ? » : un III partiel à pupille normale chez un diabétique de 60 ans descend jusqu'à « Microvasculaire probable : VS, CRP, IRM ; revoir », sans imagerie des artères. La fiche le dit pourtant dans son piège. Réécrire : question « Paralysie du III (ptosis, œil en dehors) ? » ; Oui → « Angio-TDM le jour même ; immédiatement si pupille ou céphalée ». La branche microvasculaire ne garde que le IV et le VI isolés, et le III complet à pupille normale après angiographie. Même correction en EN et dans le QCM s'il reprend la règle.
2. **MAJEUR [E]** `u-globe-ouvert/voir` : toujours un schéma muet (877 px, aucune consigne). En attendant IMG3-100 : une légende d'une ligne (« Seidel positif : la fluorescéine est balayée par l'humeur aqueuse ») et le bouton « Révéler » déjà utilisé par `n-paralysies/voir`.
3. **MAJEUR [H]** Ne pas attendre IMG3-137 et IMG3-104 : entrer o-ptosis et o-tumeurs-paupiere au catalogue avec les schémas de repli déjà écrits, et poser la photo quand elle arrive. Ordre : o-chalazion, o-ptosis, o-tumeurs-paupiere, puis o-larmoiement ; o-orbitopathie-thyroidienne en dernier (téprotumumab et sélénium doivent rester sous « Pour aller plus loin »).
4. **MINEUR [F]** `n-paralysies/voir` : paire de schémas « normal / pathologique » de 170 px de large, illisible à 390 px. S a le cas `iii-od` : déclarer `voir: {sim:'pupilles', cas:'iii-od'}` comme `n-nevrite`, schéma en repli.
5. **MINEUR [E] [F]** `u-vision-brutale` envoie la névrite « ophtalmologiste immédiatement », `n-nevrite` dit « dans les 24 h ». Dans la feuille finale de l'arbre de tri, retirer la névrite de la liste « immédiatement » ou écrire « le jour même à 24 h ».
6. **MINEUR [W]** Titre du héros « Cornée, glaucome et rétine » : toujours pas remplacé. À faire avant 6 h 15.
7. **MINEUR [G]** `p-rop`, `refer` : « (31 semaines d'âge postmenstruel ou 4 semaines de vie) » : ajouter « au plus tard des deux ». « Dans les 2 heures suivant la naissance » (prophylaxie) : toujours non sourcé.
8. **MINEUR [S]** `src/sim-reflet.js` : vérifier que la suite du cas de cataracte dit bien « dans les 72 h » (non reconfirmé à l'écran cette passe).

### Suivi de la passe 2
Faites : 1 (ceftriaxone), 3 (`n-oedeme-papillaire/voir` ouvre sur IMG3-028, CC BY 3.0), 8 (amblyopie : 3 questions), question 4 du globe ouvert supprimée, o-cellulite unifiée. Ouvertes : 2 (Voir du globe ouvert), 4 et 5 (ROP), 9 (héros). Images de la nuit : toujours pas rapatriées, donc contrôle des visages non fait ; aucune photo de la nuit ne doit entrer dans une fiche visible avant que je l'aie vue.

### Ce qui est excellent
`p-strabisme/voir` : le test de l'écran remplace la photo, quatre boutons, « Voir le signe », puis « En deux phrases ». Aucun visage d'enfant, et l'apprenant fait le geste avant de lire.

## Passe 2 — 05:14

Base : site reconstruit ; `node tools/validate.js` : OK ; `wordcount G` : 0 dépassement. 6 fiches G lues en entier (drapeaux, arbre, traitement, questions, sources). `#sim-pupilles`, `#sim-cover`, `#sim-reflet` joués à 390 px, sombre et clair : gestes faits, conclusion comparée, 0 erreur console, 0 bouton sous 44 px, hauteur 844 px (un écran).

### Feu vert pour la poussée de 5 h 25
Rien de ce qui est en ligne aujourd'hui (LIVE_MODULES = A à D, o-cellulite dans ORDER.H mais H non visible) ne doit être retenu. **Ne pas rendre G visible** tant que la correction 1 n'est pas faite. Les 3 simulateurs peuvent partir.

### Notes
| Périmètre | Note | Motif |
|---|---|---|
| Site (A à D) | 8 / 10 | Premier chargement : 950,6 Ko gzip (967,6 en passe 1) : le B-scan est passé à la demande. |
| G (6 fiches) | 8,5 / 10 | ROP, leucocorie, prophylaxie : conformes aux sources lues. Une posologie à corriger. |
| E, F | 8 / 10 | Parenthèses « (le jour même) » et tirets retirés. Écrans Voir en attente des images. |
| H | 8,5 / 10 | Inchangé (o-chalazion en cours, non lu). |
| Simulateurs (S) | 9 / 10 | Physiologie juste sur les cas joués, thème clair propre, fichiers séparés (sim-reflet 18,7 Ko, sim-motilite 22,1 Ko). |
| Images | 7,5 / 10 | Plus aucune licence « version not stated » (0 sur 9). Photos toujours pas visibles. |

### Affirmations vérifiées à la source (6)
| Affirmation | Fiche | Verdict | Source |
|---|---|---|---|
| Dépistage ROP : < 1 200 g ou < 30 semaines ; 30 à 31 semaines avec facteur de risque ; type 1 traité en 48 à 72 h ; examen à 6 à 9 mois d'âge corrigé ; arrêt à 50 semaines | p-rop | Exact (SCP, 23 oct. 2026 ; né à 29 sem. : 1er examen à 33 sem., 4 sem. de vie) | https://cps.ca/documents/position/retinopathy-of-prematurity-screening |
| Reflet blanc : examen dilaté dans les 72 h, photo comprise | p-leucocorie | Exact | https://www.cosprc.ca/wp-content/uploads/2017/10/COS_RetinoblastomaCPGs_Dec09.pdf |
| Québec : onguent d'érythromycine offert à tous, plus encadré par règlement depuis le 28 juin 2017 | p-conjonctivite-nn | Exact (l'offre systématique « demeure la norme de bonne pratique ») | https://publications.msss.gouv.qc.ca/msss/fichiers/2017/17-06-28-prevention_conjonctivite.pdf |
| Ceftriaxone 25 à 50 mg/kg, dose unique, **maximum 125 mg** | p-conjonctivite-nn | **Faux pour la source citée** : les CDC 2021 disent « not to exceed 250 mg » | https://www.cdc.gov/std/treatment-guidelines/gonorrhea-neonates.htm |
| Cellulite : 5 à 7 jours (préseptale), 10 à 14 jours (orbitaire sans abcès) | o-cellulite | Exact (passe 1) | https://cps.ca/en/documents/position/preseptal-orbital-cellulitis |
| Hirschberg ≈ 15 Δ/mm ; cache sur l'œil fixateur : l'œil ésotrope part en dehors ; DPAR : les deux pupilles se dilatent à l'arrivée sur l'œil atteint | sims | Cohérent avec docs/sims/VERITE-YEUX.md et joué : ésotropie OG 1,7 mm = 25 Δ ; DPAR droit, rayon 1,8 contre 1,5 | docs/sims/VERITE-YEUX.md |

Non vérifié à la source cette passe : sondage lacrymal vers 12 mois (cohérent avec la pratique, à lire en passe 3), chiffres PEDIG de p-amblyopie.

### Corrections
1. **MAJEUR, à faire avant de rendre G visible [G]** `p-conjonctivite-nn` (bloc Traitement et « Pour aller plus loin », FR et EN, 4 occurrences) : « maximum 125 mg » sous une liste de sources qui cite les CDC 2021 (250 mg). FACTS § K le reconnaît déjà (« à confirmer »). Un nouveau-né de 3,5 kg à 50 mg/kg reçoit 175 mg : le plafond de 125 mg le sous-dose selon les CDC. Afficher « 25 à 50 mg/kg IV ou IM, dose unique » sans plafond, et ajouter en piège ou en « plus loin » : prudence si hyperbilirubinémie ; céfotaxime 100 mg/kg si calcium IV.
2. **MAJEUR [E]** toujours ouvert : `u-globe-ouvert/voir` (schéma sans consigne) et l'arbre à 4 questions dont la dernière a deux branches identiques. À faire dès que IMG3-100 arrive ; la question 4 peut être supprimée maintenant.
3. **MAJEUR [F]** toujours ouvert : `n-oedeme-papillaire/voir` ouvre sur l'image EyeRounds ; à inverser dès que IMG3-065 ou 067 est rapatriée.
4. **MINEUR [G]** `p-rop/decider`, `refer` : « (31 semaines d'âge postmenstruel ou 4 semaines de vie) » ne dit pas lequel des deux. Écrire « au plus tard des deux ». La fiche vise l'unité néonatale : la garder au niveau le plus court, 4 planches ROP (IMG3-122 à 125) réduites à 1 ou 2.
5. **MINEUR [G]** `p-conjonctivite-nn`, traitement « Prophylaxie à la naissance : dans les 2 heures » : la position MSSS lue ne donne pas ce délai ; le retirer ou le sourcer dans FACTS.
6. **MINEUR [S]** `#sim-reflet`, cas « Bébé de 7 semaines », suite : « référer rapidement » sans délai. Aligner sur G : « ophtalmologiste dans les 72 h ». Vérifier toutes les lignes « Suite » des 3 simulateurs contre les délais des fiches (`D.delai`).
7. **MINEUR [S]** `#sim-pupilles` : iris brun très foncé sur peau foncée en salle sombre, DPAR léger de 0,3 unité log : la pupille se distingue mal de l'iris à 390 px. Garder ce piège pour un cas tardif ; premier cas avec iris plus clair ou DPAR modéré.
8. **MINEUR [G]** `p-amblyopie/decider`, question 2 : les deux branches réfèrent « cette semaine » ; fusionner en une feuille (« Référer cette semaine : cycloplégie, lunettes ») et gagner une question.
9. **MINEUR [W]** Titre du héros toujours « Cornée, glaucome et rétine » : appliquer « L'ophtalmologie, signe par signe » avant de rendre un module E à H visible.

### Suivi de la passe 1
Faites : 3 (licences), 6 en partie (cas à 3 ans retiré des tirages vus, page en 844 px), 7 (parenthèses et tirets : 0 restant), 10 (B-scan à la demande ; délai de p-leucocorie non revérifié). Ouvertes : 1, 2 (attente des images), 4 (tri des images), 8 (question 4 du globe ouvert), 9 (24 h contre 24–48 h dans o-cellulite, non revérifié).

### Ce qui est excellent
`#sim-cover` : après la comparaison, la note attendue, le signe décisif en une phrase (« cache sur l'œil droit : l'œil gauche bouge vers l'extérieur »), la mesure en dioptries et la liste « tes gestes » cochée. C'est un retour d'examinateur, pas une correction de QCM.

## Passe 1 — 04:59

Base : site reconstruit depuis l'arbre de travail ; 20 écrans à 390 px capturés (u-oeil-rouge, u-globe-ouvert, n-oedeme-papillaire, n-noia, o-cellulite), plus `#labo`, `#sim-pupilles`, `#sim-cover` ; g-crise, r-decollement, `#module-d`, accueil, `#investigations` revisités. 0 erreur console partout. G lu dans drafts/pedia-g/. 72 entrées IMG3-063 à 133 passées au filtre (licence, mots-clés de visage et d'enfant) ; fichiers pas encore téléchargés, donc aucun contrôle visuel des photos.

### Notes
| Périmètre | Note | Motif |
|---|---|---|
| Site (A à D) | 8 / 10 | Aucune régression. Premier chargement mesuré : 967,6 Ko gzip, soit +3 % (W annonce 944,6 ; même ordre). Modules E à H et sim-yeux hors du premier chargement : vérifié dans index.html. |
| Câblage et Labo (W) | 9 / 10 | Routes hors catalogue, chargement à la demande, wordcount étendu, Labo dans Examens : tout ce qui était demandé en passe 0. |
| E (2 fiches) | 8 / 10 | Contenu juste et bref ; `wordcount E` : 0 dépassement. Le Voir du globe ouvert n'est pas au niveau. |
| F (2 fiches) | 8 / 10 | Doses ACG identiques à r-oacr, chiffres IIHTT et IONDT exacts. Voir ouvre sur une image EyeRounds. |
| G (2 brouillons) | 8,5 / 10 | Délai de 72 h, piège de la photo au flash, Voir par simulateur déjà déclaré avec le bon id de cas. |
| H (1 fiche) | 8,5 / 10 | Durées et antibiotiques conformes au document SCP du 3 mars 2026 (lu à la source). |
| Simulateurs pupilles et écran (S) | 8,5 / 10 | Geste, yeux sans visage, conclusion écrite puis comparée : c'est l'idée 4, bien faite. Cibles ≥ 44 px (0 bouton trop petit sur 22). |
| Images (I1, I2) | 7 / 10 | Licences toutes réutilisables, aucune NC ni ND. Mais 9 licences sans version et une dérive vers le détail. |

Erreur clinique : aucune trouvée dans les 7 fiches lues (arbres, drapeaux, traitement, questions du patron).

### Corrections
1. **MAJEUR [E]** `u-globe-ouvert/voir` : le schéma (disque orange, trait fluo sur fond bleu) n'a ni consigne, ni geste, ni pupille ; on ne comprend pas que c'est un Seidel. C'est le seul écran Voir lu cette nuit sans « touche le signe ». Dès que IMG3-100 (plaie pénétrante, CC BY 4.0) est téléchargée : photo en premier avec point chaud sur la pupille en goutte ; le schéma Seidel passe en 2e, avec sa légende.
2. **MAJEUR [F]** `n-oedeme-papillaire/voir` : la première image est EyeRounds (CC BY-NC-ND, filigrane visible, deux fonds d'œil trop petits à 390 px) alors que la permission est en attente. Ouvrir sur une image libre (IMG3-065 ou IMG3-067) ; carrousel de 4 à 3 images, comme `r-decollement`. Même règle pour `n-noia` (IMG3-115).
3. **MAJEUR [I2]** 9 entrées en « CC BY (version not stated) » : IMG3-067 et IMG3-113 à 120. Une licence CC s'attribue avec sa version et son lien. Lire la version sur la page de licence de l'article ; sinon l'entrée reste hors des fiches.
4. **MAJEUR [I1] [I2] [G] [F]** Dérive vers le détail : Gram de gonocoque (IMG3-126), culture de Chlamydia (IMG3-128), 4 planches de ROP (IMG3-122 à 125), Pancoast en TDM (IMG3-075), selle vide (IMG3-066), FLAIR de SEP (IMG3-119). Aucune ne montre un signe que le lecteur doit reconnaître à l'œil. Règle : 3 images au plus par écran Voir, des signes cliniques ; l'imagerie de bilan en « Pour aller plus loin » ou nulle part. 72 images ajoutées : publier le poids total dans STATUS-I1 et I2, cible ≤ 200 Ko par image.
5. **MAJEUR préventif [S]** `src/sim-yeux.js` fait 66,8 Ko (22,6 Ko gzip) pour le moteur et 2 simulateurs. Avec reflet rouge et motilité dans le même fichier, une fiche qui monte le mode compact chargera environ 120 Ko. Avant d'ajouter : un fichier par simulateur (`sim-reflet.js`, `sim-motilite.js`) qui réutilise le moteur.
6. **MINEUR [S]** `#sim-cover` : le cas « 3 ans. Fatigue des yeux en fin de journée, surtout en lisant » n'est pas crédible à 3 ans (mettre 9 ans). La page fait 1 042 px et le bouton « Comparer » est sous la ligne de flottaison : n'afficher « Sens » et « Œil » qu'après le choix « Tropie » ou « Phorie ». STATUS-S liste d'anciens ids (`et-od`, `bilat`) ; les vrais sont dans CONTRAT-SIMS (`esotropie-od`, `bilateral`).
7. **MINEUR [E] [F]** « immédiatement (le jour même) » : 8 occurrences dans fiches-urgences et fiches-neuro. Deux délais dans une formule ; garder « immédiatement ». 3 tirets cadratins dans `treatment.refer` de fiches-neuro.js (lignes 115, 225, 348) : remplacer par deux-points ou « car ».
8. **MINEUR [E]** `u-globe-ouvert/decider`, question 4 (« Corps étranger métallique possible ? ») : les deux branches donnent la TDM. Supprimer la question ; la feuille devient « TDM en coupes fines ; jamais d'IRM ». `u-oeil-rouge` : `refer` dit « immédiatement » pour le porteur de lentilles, l'arbre dit « le jour même » ; choisir.
9. **MINEUR [H]** `o-cellulite` : `refer` dit « revoir dans les 24 h », `first` et l'arbre disent « 24–48 h » ; unifier.
10. **MINEUR [G] [W]** `p-leucocorie/decider`, question 3 : « Référer en ophtalmologie » sans délai ; ajouter « cette semaine ». [W] `bscan-sim.js` (57 Ko) est encore dans le premier chargement : le passer à la demande comme sim-yeux.

### Suivi de la passe 0
Corrigées : 1 (wordcount), 2 (poids et chargement différé), 4 (Labo dans Examens ; titre du héros proposé, pas encore appliqué), 9 (interface figée, repli). En cours : 3, 5, 6, 7, 8 (photos à voir après téléchargement : IMG3-087, 096, 100, 105 sont des photos de région oculaire à contrôler pour le cadrage).

### Ce qui est excellent
Le simulateur de lampe alternée : deux yeux sans visage, un geste, puis « écris ta conclusion » et comparaison à la note attendue. Aucun concurrent recensé ne fait produire la conclusion.

## Passe 0 — 04:33 (référence et plan)

Base : site construit depuis l'arbre de travail, servi en local, 14 captures (390 et 1280 px) regardées une à une : accueil, `r-decollement` ×4, `#investigations`, `#inv-bscan-sim`. 0 erreur console. Aucun fichier de la nuit n'existe encore dans data/ ou src/. Plans lus : PLAN-F, PLAN-H, STATUS-I2 (E, G, S, W, I1 pas encore déposés, échéance 4 h 45).

### Notes
| Périmètre | Note | Motif |
|---|---|---|
| Site actuel (barre à tenir) | 8 / 10 | `r-decollement` : 1 photo + « touche le signe », mécanisme 5 étapes au toucher, arbre pas à pas avec vignette, 3 questions du patron. `wordcount` : 0 dépassement en B et C. |
| Simulateur B-scan (barre du Labo) | 9 / 10 | Sonde 3D + image recalculée + consigne en 3 lignes, tout tient dans 844 px. C'est la référence : un geste, une image qui répond, une phrase. |
| Plan de la nuit (BRIEF) | 6,5 / 10 | Bons modules, mais 6 simulateurs + 4 modules + EN en 2 h 30 : trop large. Voir corrections 1 à 4. |
| PLAN-F | 8 / 10 | Ordre réaliste, renvois A5 prévus, vérité du simulateur écrite. Simulateur à recentrer (correction 5). |
| PLAN-H | 7 / 10 | Renvois E/F/G nets. Fiche thyroïde et tumeurs : risque de détail et de visages (corrections 7, 8). |

### Barre de qualité mesurée (à respecter par E, F, G, H, S)
- Voir : 1 photo plein cadre, 1 consigne, crédit + licence sous l'image. Rien d'autre au-dessus de la ligne de flottaison à 390 px.
- Comprendre : figure d'abord, libellé d'étape ≤ 8 mots, puis 3 à 5 points.
- Décider : ≤ 3 drapeaux, vignette ≤ 25 mots, 1 question à la fois, boutons Oui/Non de 44 px.
- Simulateur : geste, réponse visuelle, 3 lignes de texte. Pas de panneau de réglages.

### Corrections (triées par gravité)
1. **MAJEUR [W]** `tools/wordcount-fiches.js` ligne 13 : `FILES` ne connaît que B et C. L'étape 1 de l'autocritique obligatoire est donc inutilisable pour E, F, G, H (PLAN-F parle déjà d'une « copie locale »). Ajouter D, E, F, G, H à `FILES` (fiches, ext, hy, EN) avant 5 h, sinon chaque agent mesure autrement.
2. **MAJEUR [W]** Poids. Aujourd'hui `index.html` charge 53 scripts synchrones : 4,7 Mo bruts, 1,38 Mo gzip, aucun chargeur différé dans `src/`. La nuit ajoute environ 25 fichiers. Règle : `sim-yeux.js`, `sim-triage.js`, `sim-voies-optiques.js` (et leurs CSS) chargés seulement sur leur route ou à l'ouverture d'une fiche qui les embarque ; budget ≤ 60 Ko bruts par simulateur (B-scan = 57 Ko) ; publier le total gzip avant/après dans STATUS-W. Au-delà de +25 % (1,73 Mo), c'est un défaut.
3. **MAJEUR [S]** Six simulateurs en une nuit, c'est la qualité du B-scan divisée par six. OcuLearning a déjà lampe à fente, gonio, fond d'œil, réfracteur et voies visuelles (reports/, tableau comparatif). Ce qu'il n'a pas : lampe alternée, test de l'écran, garde. Ordre imposé : pupilles et DPAR → test de l'écran → reflet rouge → motilité. Un simulateur non fini à 6 h 30 reste hors Labo.
4. **MAJEUR [W]** Navigation. La barre du bas a déjà 5 onglets et l'accueil fait 2 278 px à 390. Le Labo entre dans l'onglet « Examens » (`#investigations`), en tête, avec la même carte que le B-scan : pas de 6e onglet, pas de nouvelle section d'accueil. Le titre du héros « Cornée, glaucome et rétine » devient faux dès qu'un module E à H est publié : le remplacer par une formule qui ne liste pas les modules.
5. **MAJEUR [F]** `sim-voies-optiques` : le mode 1 (toucher la lésion, voir les champs) existe chez OcuLearning. Seul le mode 2 (deux champs donnés, trouver la lésion, correction motivée) fait produire une réponse (STYLE-PEDAGO § 4). Livrer le mode 2 d'abord ; le mode 1 devient la correction. Si le temps manque, pas de mode 1.
6. **MAJEUR [F]** Doublons avec A : capsules `pupille`, `pupilles`, `champs-visuels`, `papille` (data/module-a.js) et A5 `papille-oedeme`, `pupilles-neuro`. Les fiches `n-*` ne réexpliquent pas la voie du réflexe : un lien, pas un paragraphe. `n-noia` : doses de corticoïdes de l'ACG identiques au mot près à `r-oacr` (méthylprednisolone IV 250 à 1000 mg/j jusqu'à 3 jours si perte visuelle, sinon prednisone 40 à 60 mg/j, biopsie dans les 2 semaines).
7. **MAJEUR [H]** `o-orbitopathie-thyroidienne` : téprotumumab et sélénium sont du détail de spécialité. Hors de l'écran par défaut : visibles = reconnaître (rétraction, exophtalmie), arrêt du tabac, euthyroïdie, lubrification, et l'urgence (neuropathie optique compressive, exposition cornéenne). Le reste replié ou supprimé.
8. **BLOQUANT potentiel [H] [G] [I1] [I2]** Visages. Paupières, ptosis, strabisme, leucocorie : toute photo doit être recadrée sur un seul œil ou une seule région, sans les deux yeux ni le nez, et jamais un enfant. Le critique refusera toute image où une personne est reconnaissable, quelle que soit la licence. Aucune nouvelle image EyeRounds (règle du brief).
9. **MAJEUR [G] [S]** G dépend entièrement de S pour Voir (strabisme, reflet rouge). Prévoir dès maintenant un repli : un SVG maison statique par fiche, pour qu'aucune fiche `p-*` ne soit bloquée si `sim-yeux` glisse. Interface à figer avant 5 h : `OPH.simYeux.mount(el, {cas, compact:true})`.
10. **MINEUR [coordinateur]** BRIEF-NUIT : le titre dit « 3 nouvelles sections », le tableau en a 4 ; FACTS n'a pas de lettre pour H (PLAN-H a pris « L », à confirmer pour tous). Accueil 1280 px : l'image du jour affiche un dessin au filigrane « EyeRounds.org » alors que la permission est en attente ; choisir une image libre pour l'image du jour.

### Points cliniques que le critique vérifiera à la source dès la passe 1
Aucune erreur signalée à ce stade (aucun contenu écrit). Liste de contrôle, pas des reproches :
- E : globe ouvert (coque rigide, aucune pression, aucune goutte ni onguent, à jeun, antiémétique, tétanos, TDM et non IRM si corps étranger métallique possible) ; brûlure chimique (irrigation avant tout examen, pH cible) ; hématome rétrobulbaire (canthotomie sans attendre l'imagerie) ; fracture du plancher de l'enfant avec incarcération (« œil blanc », réflexe oculocardiaque).
- F : III avec pupille (angio-TDM le jour même) ; Horner douloureux (dissection carotidienne) ; œdème papillaire (imagerie avant ponction lombaire, pression artérielle) ; névrite optique (pas de prednisone orale seule à dose standard, ONTT).
- G : leucocorie (délai de référence), âge limite de l'amblyopie, ésotropie du nourrisson vs pseudo-strabisme, obstruction lacrymale congénitale (délai de sondage).
- H : cellulite orbitaire vs préseptale (critères d'imagerie, antibiotiques et doses pédiatriques), chalazion récidivant (carcinome sébacé).

### 5 idées d'innovation (classées par impact/effort, toutes dans les 4 écrans existants)
1. **[S + G, F] Le simulateur devient l'écran « Voir ».** Pour les fiches sans photo possible (strabisme, leucocorie, DPAR, Horner), « touche le signe » devient « fais l'examen pour révéler le signe » : mini-simulateur compact monté à la place de la photo. Même principe, aucun nouvel écran, et cela règle l'interdit des visages. Personne ne le fait. Effort : une option `compact` dans `sim-yeux`. 45 min.
2. **[E + W] La garde tirée des fiches, pas écrite à part.** `sim-triage` pioche ses patients dans les vignettes et `treatment.refer` de toutes les fiches (A à H) : une vignette, une photo, une seule décision « maintenant / 24 h / cette semaine / suivi ». Zéro contenu nouveau, 60 cas dès le premier jour, et le triage est la lacune mesurée (37 % repèrent toutes les urgences, market/ANALYSE § 2). Demande un champ `delai` normalisé par fiche. 1 h 30.
3. **[I1, I2 + E, F, G, H] Paires pièges.** Dans S'entraîner, le mini-jeu existant reçoit deux images côte à côte : « laquelle part à l'urgence ? » (œdème papillaire vs drusen OPH-223, préseptale vs orbitaire, chalazion vs carcinome sébacé, pseudo-strabisme vs ésotropie). L'entraînement par cas contrastés est ce que les QCM classiques et eyeGuru (flèche déjà posée) ne font pas. Les agents images fournissent 1 paire par fiche. 1 h.
4. **[S] Écrire la conclusion, pas la choisir.** Après le geste (lampe alternée, écran), l'apprenant compose sa note en 2 ou 3 touches (« DPAR » + « OG » ; « ésotropie » + « OD » + « alternante »), puis la compare à la note attendue. Cas générés par graine, lien partageable (`#labo-pupilles?c=7f3`). OcuLearning simule la technique ; ici on note le résultat. 1 h.
5. **[W] Index « ce soir ou lundi ? ».** Une vue du catalogue triée par délai de référence (immédiat, 24 h, semaine), construite depuis `treatment.refer`, avec les cartes existantes. C'est la boucle « utilité au travail » d'Eye Handbook (market/ANALYSE § 1c), en version québécoise et sans publicité. Réutilise le champ `delai` de l'idée 2. 45 min.

### Ce qui est excellent
Le B-scan et l'écran Voir de `r-decollement` : un geste, une image, presque pas de texte. Toute nouveauté de la nuit doit pouvoir se poser à côté sans paraître plus bavarde.
