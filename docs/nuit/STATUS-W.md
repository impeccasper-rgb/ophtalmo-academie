# COMPTE RENDU FINAL DE W (6 h 40)

## Production vérifiée (https://ocelle.net, poussée a4949a8, 6 h 29-6 h 31)
Contexte neuf (cache vide), service worker bloqué, 390 et 1280 px, FR et EN : **0 erreur console, 0 requête en échec, 0 débordement**.
- Titre « L’ophtalmologie, signe par signe » / "Ophthalmology, sign by sign" : tient dans sa boîte, ne touche pas la photo, aux 4 combinaisons.
- Accueil à 8 modules : A, B 14, C 13, D 8, E 6, F 3, G 6, H 5 fiches ; 2 146 px à 390 (FR).
- Labo : 4 simulateurs listés (lampe alternée en vedette, écran, reflet rouge, B-scan) ; `#sim-pupilles`, `#sim-cover`, `#sim-reflet` dessinés et sans erreur.
- `#ce-soir` : 2 590 px à 390, 2 332 à 1280 ; « Immédiatement si… » ouvert (30), 3 groupes repliés.
- Première fiche de chaque nouveau module, écran Voir : u-oeil-rouge, n-oedeme-papillaire, p-leucocorie, o-cellulite : rendues, sans erreur.

## Poids du premier chargement, avant et après la nuit
| | Avant (git HEAD de la veille) | Après (arbre final) |
|---|---|---|
| JS du premier chargement, FR, gzip 6 (construction locale) | 51 scripts, 936,3 Ko | 51 scripts, **912,0 Ko (−2,6 %)** à 6 h 38 ; 901,6 Ko (−3,7 %) avant l'entrée au catalogue des 44 images de la nuit (catalog.js 25,7 → 35,5 Ko) |
| Même mesure, telle que servie par GitHub Pages | 938 Ko (docs/QA-DEMO.md) | **912 Ko** (curl sur la production, 6 h 31) |
| JS ajouté pour un visiteur anglophone | 456,5 Ko | 448,9 Ko |
| Tout js/ (y compris à la demande) | 1 392,8 Ko | 1 695,3 Ko à 6 h 38 (+21,7 % ; plafond +25 % = 1 741 Ko) : modules E à H 262,9 Ko, simulateurs 72,8 Ko, chargés seulement sur leur route (ou 6 s après `load` pour les modules visibles) |
| app.css gzip | 27,9 Ko | 29,1 Ko |
Comment : E à H, l'EN de E à H, le B-scan et tous les simulateurs hors du premier chargement (js/labo.js porte le manifeste) ; allègement des espaces et commentaires à la construction, vérifié par Node (`slim_js`, désactivable par `OCELLE_NO_SLIM=1`).
TTI 4G simulé : aucun écart net mesurable sur cette machine à 2 cœurs (lots alternés base/nuit : de −0,1 à +0,46 s selon la charge ; base seule de 5,3 à 6,4 s).

## Ce qui reste à faire
1. `src/sim-yeux.js` fait 67 Ko bruts (budget 60 Ko) : moteur commun + 2 simulateurs ; à scinder si un 3e s'y ajoute.
2. Couvertures des modules G et H : aucune image libre contrôlée ; pas de bande pour l'instant (choisir une image recadrée, sans visage).
3. Budget total : 46 Ko de marge avant +25 % (1 741 Ko), soit environ 4 fiches complètes (≈ 12 Ko gzip chacune : FR, EN, QCM, HY, figures) ; au-delà, prévoir une vraie minification au build ou retirer du contenu.
4. « Demande à Ocelle » (éteint) : tools/build_chat_index.js ne lit que les données de A à D ; à étendre aux modules E à H avant de l'allumer.
5. Correctif d'arbre non encore poussé : la casse des lignes de `#ce-soir` (critique passe 6) est faite (src/labo.js, vérifiée : 0 ligne en minuscule, FR et EN) ; `gates.sh --fast` OK à 6 h 38 sur l'arbre qui la contient.
6. File d'attente des gates (2 cœurs, 5 instances) : 15 à 25 min d'attente ; les tests restent sous verrou à dessein (en parallèle, ils deviendraient instables sur cette machine).
7. tests/web/test_site.py : 2 échecs connus « images hors ligne » (seules les images vues sont en cache).
8. catalog.js (premier chargement) a pris 9,8 Ko gzip avec les 44 images de la nuit, qui ne servent qu'aux fiches E à H : les charger avec leur module (catalogue scindé au build) rendrait ces octets au premier chargement.

# PRÊT À POUSSER (6 h 16) : correctifs de la critique passe 5
1. **Titre du héros** : une seule règle fait foi (src/web.css, « hero title ») ; les tailles de styles.css 631 et 898, web.css 194, 283 et 305 sont retirées. Sous 760 px, le titre prend toute la largeur au-dessus de la photo (la photo passe à côté du sous-titre). Mesuré à 360, 390, 430, 768, 1024 et 1280 px, FR et EN : 2 lignes « L’ophtalmologie, / signe par signe », texte = boîte (0 débordement), ne touche plus la photo, aucune césure affichée (la césure douce reste un simple filet).
2. **« Reprendre »** : seulement une fiche (chargée ou non), une capsule, une section du module A ou une page de module, avec son titre lisible. Après `#ce-soir`, `#labo`, un simulateur ou les QCM : « Commencer : l’œil en coupe » ; après `#u-hyphema/decider` : « Reprendre : Hyphéma traumatique » vers le bon écran.
3. **`#ce-soir`** : 2 477 px à 390 px (7 368 avant). Une ligne par fiche sans vignette (titre + code, condition sur une ligne), « Immédiatement si… » ouvert, les 3 autres groupes repliés (même accordéon que « Pour aller plus loin »).
4. **Groupes** : « Immédiatement si… », « Dans les 24 h si… », « Cette semaine si… », « Suivi régulier » (EN : "Immediately if…", etc.).
Vérifié sur une construction locale de 6 h 15 : validate.js OK ; accueil, module-e à -h, Apprendre, Progression, QCM, recherche, Labo, Ce soir ou lundi, Réviser à 390 et 1280 px (FR) et 390 px (EN) : 0 erreur console, 0 débordement. **`bash tools/gates.sh --fast` : OK à 6 h 27** sur l'arbre qui contient ces 4 correctifs (construction de 6 h 21 : tests/run.py 0 problème sur 59 fiches et 269 QCM ; validate.js OK).

# (précédent) PRÊT À POUSSER (6 h 10)
Pousse l'état de 6 h 10 plutôt que celui de 6 h 05 : sans la correction du titre (ci-dessous), « L’ophtalmologie, » est coupé net à 360-390 px. Depuis la vérification de 6 h 04 : `LIVE_SIMS` (une ligne) et le titre (césure douce + une règle CSS), tous deux vérifiés à la main ; mon `gates.sh --fast` est dans la file.
Arbre avec E à H visibles (`LIVE_MODULES` = A à H) : `bash tools/gates.sh --fast` **OK à 6 h 04** (construction de 5 h 59 qui contient l'état publié : tests/run.py 0 problème sur 59 fiches, 269 QCM, toutes les routes ; validate.js OK, revérifié à 6 h 05). Détail des 5 points ci-dessous.
**6 h 07 : `LIVE_SIMS = ['pupilles', 'cover', 'reflet', 'bscan']`** (src/core.js, une ligne). Ton message de commit de 5 h 25 annonce « le Labo avec 3 simulateurs », mais la production n'en listait qu'un (le B-scan) : les 3 n'étaient joignables que par leur route. Feu vert du critique (passe 2) ; lampe alternée en vedette. Garde, motilité et voies optiques restent hors liste. Pour revenir en arrière : remettre `['bscan']`.
**6 h 10 : titre du héros à 360-390 px** : « L’ophtalmologie, » ne tenait pas dans la colonne à côté de la carte photo (mot coupé net, 225 px pour 124 px). Césure douce dans `home.h1` (FR et EN) et taille `clamp(1.5rem, 7,4vw, 2.1rem)` sous 600 px : « L’ophtal- / mologie, / signe / par signe », plus de débordement (vérifié à 360 et 390, FR et EN).

# CÂBLAGE FAIT (4 h 52)

## Mise en visibilité de E à H (5 h 57, demande du coordinateur, tout dans le même état de l'arbre)
1. Cartes d'accueil : E = IMG3-060 (hyphéma, CC BY-SA 2.5), F = IMG3-028 (œdème papillaire, CC BY 3.0) ; G et H sans bande (aucune image libre contrôlée pour eux). Grille de 2 colonnes sous 600 px : accueil à 390 px = 2 137 px avec 8 modules (2 153 px avant avec 4).
2. `home.h1` « L’ophtalmologie, signe par signe » / "Ophthalmology, sign by sign" ; `DESC` (méta, og, manifeste) et la méta de tools/build.py au nouveau texte ; `modA.lead` ne cite plus « cornée et glaucome ». Restent, volontairement : la carte « Cas en images » (décrit son contenu réel : cornée, glaucome, général) et launch/LANDING.md (texte marketing, hors site).
3. Compteur D : l'accueil disait 8 parce que 8 fiches existent ; `ORDER.D` listait aussi `r-cscr` et `r-hcq`, jamais écrites. Retirées d'`ORDER` (notées en commentaire), et validate.js vérifie maintenant pour **tous** les modules que chaque id d'`ORDER` a sa fiche.
4. Navigation entre écrans : précédent et suivant sur une ligne, libellé long coupé par une ellipse (titre complet en infobulle) ; `u-globe-ouvert/voir` à 390 px : les deux boutons à 711 px, la barre d'onglets à 780 px.
5. `LIVE_MODULES = ['A','B','C','D','E','F','G','H']`. Vérifié à 390 et 1280 px (FR) et 390 px (EN) : accueil, module-e à module-h, Apprendre, Progression, QCM (257), recherche, Labo, Ce soir ou lundi, Réviser : 0 erreur console, 0 débordement. `LIVE_SIMS` inchangé (`['bscan']`) : à toi d'ajouter `'pupilles', 'cover', 'reflet'` (feu vert passe 2) si tu veux qu'ils partent avec E à H.

## Mode d'emploi pour E, F, G, H (5 lignes)
1. **Catalogue** : une fiche finie (FR + EN + QCM) entre au catalogue quand son id est dans `ORDER['F']` (src/core.js, `ORDER`). Hors `ORDER`, sa route marche pour la relecture (`#n-xxx/voir`) mais elle n'apparaît dans aucune liste ni aucun compteur.
2. **QCM** : data/quiz-<lettre>.js (`id: 'F-001'`, `module: 'F'`, `topic` = id de fiche ou `n-bonus` / `u-bonus` / `p-bonus` / `o-bonus`) ; l'EN des QCM va dans data-en/fiches-<module>.js (`G.OPH_EN.quiz`), comme pour D.
3. **Fichiers** : data/fiches-, quiz-, hy-, ext-<module>.js, src/figures-<module>.js et data-en/fiches-<module>.js sont pris automatiquement (un absent est ignoré) et **chargés à la demande** : rien d'autre à câbler, aucune balise à ajouter.
4. **Tester** : `bash tools/gates.sh` (tests/run.py visite les 4 écrans de toutes vos fiches, dans `ORDER` ou non) ; à la main : `python3 tools/build_web.py --out <scratchpad>/site-X`, puis `#module-f` et `#n-xxx/voir` (le module se charge quand on l'ouvre) ; `node tools/wordcount-fiches.js F --en`.
5. **Visibilité** : le module apparaît (accueil, hub, tiroir, recherche, QCM, progression) seulement quand le coordinateur ajoute sa lettre à `LIVE_MODULES` (src/core.js). `D.delai(fiche)` renvoie `'immediat' | '24h' | 'semaine' | 'suivi'` (champ `treatment.delai` prioritaire, sinon le début de `treatment.refer`), `''` si inconnu.

## Fait
- Source unique (src/core.js) : `MODS` (préfixe, sujet bonus, nom de fichier), `CLIN`, `ORDER` (E à H vides), `LIVE_MODULES = ['A','B','C','D']`, `Mods.shown/ofId/inCat/qIn/qOk/keyOk`. `D.ordered` ne liste que les ids d'`ORDER` (aucune fiche B à D perdue, vérifié).
- Repris partout : i18n (`mod.X`, `modseg.X`, boucle), learn (`HY.mod` par préfixe, `p-` ≠ `phy-` ; `COVER` E à H vides = couverture unie ; `modSeg` ; hub ; lignes de Progression l1 à l8), views (`module-x`, `express-x` pour B à H ; cartes d'accueil ; QCM ; recherche filtrée), quiz (sessions mixtes sans modules cachés), validate.js (modules et sujets lus dans core.js, `ORDER` E à H vérifié contre data/, EN des QCM dans data-en/fiches-<module>.js), validate-hy.js (préfixes de `MODS`), build.py et build_web.py (fichiers dérivés de `MODS`, absents ignorés, `src/sim-*` par glob), tests/run.py (sert site/, toutes les fiches de D à H, `#investigations`, `#labo`, chaque simulateur).
- tools/wordcount-fiches.js : modules B à H (fiches, ext, hy, EN).
- tools/gates.sh : espace manquant dans le `grep` de tests/run.py (« 0 problem » était toujours lu comme un échec).
- Le Labo (src/labo.js, src/labo.css) : en tête de l'onglet Examens et page `#labo` ; contrat dans docs/nuit/CONTRAT-SIMS.md (section W) ; boutons « Ouvrir le simulateur » dans S'entraîner ; mode Voir par simulateur (`voir: { sim, cas }`).
- Chargement différé : modules E à H (FR, EN, figures) et simulateurs hors du premier chargement (js/lazy.js), le routeur attend, les modules visibles sont préchargés après le premier rendu.

## Poids (site construit, gzip niveau 6 ; TTI : 390 px, 4G 60 ms / 9 Mbit/s, CPU × 4, serveur gzip local HTTP/1.1, cache vide, médiane de 3)
| Mesure | Avant (git HEAD) | Maintenant (5 h 03) |
|---|---|---|
| JS au 1er chargement, FR | 51 scripts, 936,3 Ko | 52 scripts, **927,5 Ko (−0,9 %)** : B-scan, simulateurs et modules E à H à la demande |
| JS ajouté en anglais | 456,5 Ko | 456,5 Ko (l'EN de E à H arrive avec son module) |
| Tout js/ (y compris à la demande, précaché par le service worker) | 1 392,8 Ko | 1 596,7 Ko (+14,6 %, sous le plafond de +25 % du critique) |
| TTI simulé 4G, accueil FR, E à H cachés | 5,84 s | 5,87 s (écart dans le bruit, ± 0,3 s sur cette machine partagée) |
| TTI simulé 4G, accueil FR, E, F, H publiés (essai local) | 5,84 s | 6,02 s (médiane ; [6,0 ; 5,7 ; 6,8]) : préchargement repoussé à 6 s après `load`, accueil complet sans lui |

Méthode : `python3 weight.py <site>` compte les `<script src>` d'index.html (gzip 6), puis Playwright + CDP (réseau 4G, CPU × 4), TTI = fin de la dernière tâche longue avant 5 s de calme. Scripts dans le scratchpad de W, reproductibles.

## Comment marche le chargement à la demande (pour la relecture)
- `tools/build_web.py` écrit js/lazy.js (`OPH_LAZY`) : pour chaque module E à H, ses fichiers FR et EN, le nombre de fiches au catalogue, leurs titres et les ids de QCM au catalogue (accueil et compteurs justes avant le chargement) ; pour chaque simulateur, ses champs (lus par Node sans DOM), son JS, son CSS et ses dépendances.
- `src/labo.js` (`Lazy`) : une route qui en a besoin (module, fiche, simulateur, vues globales : Apprendre, Réviser, QCM, Progression, Recherche, « Ce soir ou lundi ? ») affiche « Chargement… » puis la vraie vue. Les modules publiés sont préchargés 6 s après `load`. EN : la surcouche du module est fusionnée à son arrivée (même règle que `I18N.applyContent`).
- Build mono-fichier (tools/build.py, dist/) : tout est en ligne, rien n'attend.

## Fait aussi (5 h 03)
- `bscan-sim.js` à la demande (critique passe 1, point 1) ; promo du B-scan sur `#inv-bscan` gardée (CSS dans app.css).
- Dépendances de simulateurs : sim-yeux chargé avant tout fichier qui utilise `OPH.simYeux` (sim-reflet, sim-motilite), ou champ `deps` (CONTRAT-SIMS).
- Mode Voir par simulateur testé avec `OPH.simYeux.mount` (fiche F, cas `horner-od`) : monté à la place de la photo, repli conservé si échec.
- « Ce soir ou lundi ? » (`#ce-soir`) : fiches publiées triées par `D.delai`, rangées du hub Apprendre (lien sous la bannière Examens), lignes compactes existantes.
- Image du jour : images à licence ouverte (lc = open) ou schémas maison seulement, jamais une image d'un module chargé à la demande (repli : tout le panier si vide).

## Poussée de 5 h 25
- `bash tools/gates.sh --fast` : **OK à 5 h 25** (tests/run.py : 0 problème sur 55 fiches, 258 QCM, toutes les routes D à H et les 7 simulateurs ; validate.js OK). Dernier test_site complet (5 h 08) : 118/120, les 2 échecs connus « images hors ligne » (docs/QA-DEMO.md).
- Rien à retenir de mon côté : E à H cachés (`LIVE_MODULES` inchangé), le Labo en tête d'Examens, B-scan à la demande.
- **Nouveau, même principe que `LIVE_MODULES`** : `LIVE_SIMS = ['bscan']` (src/core.js). Le Labo et les boutons « Ouvrir le simulateur » ne montrent que ces ids ; les routes des autres (`#sim-pupilles`, `#sim-cover`, `#sim-triage`) marchent pour la relecture et sont testées par tests/run.py. Ajoute `'pupilles'`, `'cover'`, `'reflet'` (feu vert du critique, passe 2), puis `'triage'`, `'motilite'`, `'voies-optiques'` quand tu les juges prêts. L'ordre de la liste est l'ordre du Labo : le premier est le simulateur vedette (ex. `['pupilles', 'cover', 'reflet', 'bscan']`).

## 5 h 12
- Simulateurs vus par le chargeur : pupilles, cover (sim-yeux, 67,6 Ko : moteur partagé + 2 simulateurs), reflet (18,7 Ko) et motilite (22,1 Ko) chargés **après** sim-yeux (détection automatique), triage (13,2 Ko), voies-optiques (24,7 Ko). Les 7 routes s'ouvrent sans erreur à 360 et 390 px.
- Suggestion de G appliquée (views.js) : sans photo ni `voir.sim`, Comprendre ne répète plus la figure de comparaison déjà montrée dans Voir (ne touche que des fiches E à H : aucune fiche A à D n'est sans photo).
- validate.js : une fiche E à H dans `ORDER` sans surcouche EN ou avec des QCM sans EN = ERREUR (la règle « FR + EN » du brief, vérifiée automatiquement).
- tests/run.py : erreurs console du démarrage et des chargements à la demande désormais signalées (avant, effacées par la première route).
- Contrôle A à D, base contre maintenant : 203 QCM, 35 fiches, 72 clés HY, 891 cartes de révision des deux côtés (aucun compteur changé).

## Budget total (critique : +25 % = 1,73 Mo gzip au plus) : point à 5 h 14
- Tout js/ : 1 663 Ko gzip (+19,4 %). Dont modules E à H 208 Ko (≈ 12 Ko par fiche FR + EN + QCM + HY + figures, 17 fiches) et simulateurs 75 Ko (sim-yeux 66 Ko bruts : au-dessus des 60 Ko demandés, mais moteur partagé + 2 simulateurs).
- Projection : environ 6 fiches de plus avant le plafond de +25 %. Au-delà, il faudra couper (le critique : « mieux vaut 5 fiches excellentes que 8 moyennes »). Rien de cela ne touche le premier chargement (928,9 Ko, −0,8 %).

## 5 h 36 : allègement sans risque du JS livré (tools/build_web.py, `slim_js`)
- À la construction : lignes de commentaire, blocs de commentaire qui commencent et finissent une ligne, indentation et lignes vides retirés. Aucun renommage, aucune réécriture de code. Sûr parce qu'aucune chaîne du projet ne court sur plusieurs lignes (pas de gabarit `…`, pas de `\` en fin de ligne : sinon le fichier est laissé tel quel), et chaque fichier allégé est compilé par Node ; en cas d'erreur, ou sans Node, l'original part. L'URL (`?v=`) reste le hachage de la source. Désactivable : `OCELLE_NO_SLIM=1`.
- Mesures (gzip 6) : premier chargement FR **901,0 Ko (−3,8 % contre la base de 936,3)** ; tout js/ 1 675,8 Ko (+20,3 %, contre +23,5 % sans l'allègement) : environ 4 à 6 fiches de marge de plus sous le plafond de +25 %.
- Vérifié sur la version allégée : 17 routes en FR/EN/1280 sans erreur, 107 routes à 360 px (sombre, clair), 96 écrans EN des modules E à H, mode Voir monté, B-scan, pupilles, garde. `bash tools/gates.sh` complet lancé à 5 h 36 (file d'attente de 6).

## 5 h 52
- Cibles tactiles : « Agrandir » des figures (Voir et Comprendre des fiches sans photo) ne faisait que 40 px au toucher (la figure coupe son débordement). Correction dans src/web.css : zone de toucher agrandie vers le haut. Vérifié : toutes les cibles ≥ 44 px sur 105 routes (fiches E à H, simulateurs, Labo, « Ce soir ou lundi ? »).
- tests/run.py attend la fin d'un chargement à la demande avant de juger une route (évite un faux « vue presque vide »).
- **File d'attente des gates** : 5 à 6 instances en attente, 15 à 25 min avant d'obtenir le verrou (tests/run.py dure ~4 min avec 59 fiches). Proposition, **non appliquée sans ton accord** : ne garder le verrou que pour la construction et une copie privée de site/ (≈ 40 s), puis lancer run.py et test_site (`--site <copie>`) hors verrou. Gain : la file disparaît. Risque : plusieurs Chrome en même temps, tests plus lents (le B-scan WebGL surtout). Remplacement atomique (`mv`), sans casser les instances en cours.

## En cours
- Contrôle de poids et intégration toutes les 20 min (gates, routes, i18n, console, 360 px, cibles 44 px, CRITIQUE-NUIT).

## Titre du héros : proposition finale (critique passe 2, point 9 : à appliquer **avant** de rendre un module E à H visible ; le coordinateur s'en charge)
- `home.h1` : « L'ophtalmologie, signe par signe » / "Ophthalmology, sign by sign". Ne liste aucun module, reste vrai avec 8 ; le sous-titre « Apprends à voir le signe qui compte » reste.
- Clé à changer : `'home.h1'` dans src/i18n.js : `['L’ophtalmologie, signe par signe', 'Ophthalmology, sign by sign']`.
- Même mise en ligne : `DESC` de tools/build_web.py (méta description, manifeste) liste aussi les modules. Proposition : FR « Apprends à voir le signe qui compte : de l’urgence à la rétine, en images, cas, simulateurs et jeux. Gratuit, sans pub. » / EN "Learn to see the sign that matters: from the emergency room to the retina, through images, cases, simulators and games. Free, no ads." 

## À corriger par les autres agents
- ~~E (5 h 05) : `u-hematome-retrobulbaire`, `cat.phases` hors d'ordre~~ : corrigé à 5 h 06.
- Rappel (validate.js, nouveau à 5 h 06) : une fiche E à H dans `ORDER` doit avoir sa surcouche EN (titre au moins) dans data-en/fiches-<module>.js et ses QCM en EN, sinon ERREUR ; sans QCM : avertissement.
