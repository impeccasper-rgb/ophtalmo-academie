# Nuit du 13 décembre 2026 : 4 nouveaux modules + le Labo

Sections de docs/FACTS.md : I = E (urgences), J = F (neuro), K = G (pédiatrie), L = H (oculoplastie).

## Décisions du coordinateur après la passe 0 du critique (4 h 45)
1. **Le simulateur devient l'écran Voir** des fiches sans photo possible (strabisme, reflet rouge, Horner, DPAR). S expose `OPH.simYeux.mount(el, {cas, compact:true})` ; W fait monter ce mode compact dans Voir quand la fiche déclare `voir: {sim:'<id>', cas:'<cas>'}`, en le chargeant à la demande. Chaque fiche concernée garde un SVG statique de repli.
2. **Délai de référence normalisé.** `treatment.refer` commence toujours par l'une des formules de STYLE-PEDAGO §9 (« immédiatement », « dans les 24 h », « cette semaine », « suivi régulier »). W en tire `D.delai(fiche)` pour toutes les fiches de A à H. La garde (E) et l'index « Ce soir ou lundi ? » (W, si le temps le permet) s'en servent.
3. **Labo** : dans l'onglet Examens (#investigations), en tête, avec la même carte que le B-scan. Pas de 6e onglet ni de nouvelle section d'accueil.
4. **Simulateurs chargés seulement sur leur route** ou à l'ouverture d'une fiche qui les embarque. Budget : 60 Ko bruts par simulateur (le B-scan en fait 57). Ordre de S : pupilles et DPAR, puis test de l'écran, puis reflet rouge, puis motilité.
5. **Voies optiques (F)** : le mode 2 d'abord (deux champs donnés, trouver la lésion) ; le mode 1 sert de correction.
6. **Visages** : une photo est cadrée sur un seul œil ou une seule région, sans les deux yeux ni le nez, et ne montre jamais un enfant. Le critique refusera toute personne reconnaissable.
7. Non retenu cette nuit (trop lourd) : les « paires pièges » dans le mini-jeu.

Le propriétaire dort. Il a donné carte blanche jusqu'à environ 7 h (heure de Montréal) avec un mandat clair : faire passer Ocelle à un autre cap, avec quelque chose de révolutionnaire, qui se distingue de la concurrence et vise l'innovation, **sans baisser la qualité**. Tout est mis en ligne sur https://ocelle.net par le coordinateur.

Un critique (modèle Fable) relit le travail toutes les 15 minutes jusqu'à 6 h 30. Ses remarques sont dans `docs/nuit/CRITIQUE-NUIT.md`, et le coordinateur te transmet celles qui te concernent.

## Échéancier (heure de Montréal)
- **4 h 45** : ton plan court (`docs/nuit/PLAN-<toi>.md`, 15 lignes max), lu par le critique.
- **5 h 30** : au moins 2 fiches complètes (FR + EN), qui passent les contrôles.
- **6 h 30** : gel du contenu. Ensuite, seulement des corrections demandées par le critique ou le coordinateur.
- **6 h 50** : dernier état propre. Le coordinateur fait la poussée finale.

Mieux vaut 5 fiches excellentes que 8 moyennes. Une fiche entamée qui ne sera pas finie à 6 h 30 doit rester hors du catalogue (`ORDER`).

## Les 3 nouveaux modules
| Lettre | Module (FR / EN) | Préfixe de fiche | Préfixe de QCM | Fichiers propres |
|---|---|---|---|---|
| E | Urgences et traumatisme / Emergencies and trauma | `u-` | `E-` | data/fiches-urgences.js, data/quiz-e.js, data/hy-urgences.js, data/ext-urgences.js, data-en/fiches-urgences.js, src/figures-urgences.js, src/sim-triage.js (+ .css) |
| F | Neuro-ophtalmologie / Neuro-ophthalmology | `n-` | `F-` | data/fiches-neuro.js, data/quiz-f.js, data/hy-neuro.js, data/ext-neuro.js, data-en/fiches-neuro.js, src/figures-neuro.js, src/sim-voies-optiques.js (+ .css) |
| G | Pédiatrie et strabisme / Pediatrics and strabismus | `p-` | `G-` | data/fiches-pedia.js, data/quiz-g.js, data/hy-pedia.js, data/ext-pedia.js, data-en/fiches-pedia.js, src/figures-pedia.js |
| H | Oculoplastie (paupières, orbite, voies lacrymales) / Oculoplastics (lids, orbit, lacrimal) | `o-` | `H-` | data/fiches-oculo.js, data/quiz-h.js, data/hy-oculo.js, data/ext-oculo.js, data-en/fiches-oculo.js, src/figures-oculo.js |
| — | Le Labo : simulateurs d'examen (moteur « yeux ») | — | — | src/sim-yeux.js (+ .css), docs/sims/ |

Répartition pour éviter les doublons :
- La cellulite préseptale ou orbitaire va en H.
- La fracture de l'orbite et les plaies vont en E ; H y renvoie.
- Le ptosis va en H ; le Horner et le III vont en F, avec des renvois croisés.

## Demande du propriétaire (4 h 24)
« Critique-toi à chaque étape pour être sûr de produire ce qu'il y a de mieux. Attention à ne pas trop te perdre dans les détails ni à alourdir le site web : on garde le même principe de présentation des connaissances. »
Concrètement :
- Même présentation que les modules existants, avec les mêmes composants.
- Aucun nouveau type d'écran, sauf les simulateurs du Labo.
- Les détails vont dans « Pour aller plus loin » (replié), ou disparaissent.

### Autocritique obligatoire après chaque fiche (avant de passer à la suivante)
1. Lance `node tools/wordcount-fiches.js`. Ta fiche respecte-t-elle les plafonds de mots de chaque écran ? Sinon, coupe.
2. Chaque phrase visible sert-elle à reconnaître, décider ou traiter ? Sinon, coupe-la ou replie-la.
3. Fais une capture à 390 px des 4 écrans. Regarde-les vraiment : rien ne déborde, rien n'est trop dense, la figure se lit.
4. Est-ce le niveau et le ton des fiches du module D ? Un ophtalmologiste y trouverait-il une erreur ?
5. Note en une ligne dans ton STATUS ce que l'autocritique t'a fait corriger.

Le module D (rétine) est le **modèle à copier** : schéma des fiches, fichiers, surcouche EN (QCM EN inclus dans data-en/fiches-retine.js), photos (data/ext-retine.js), couche HY (data/hy-retine.js), mécanismes (src/figures-retine.js). Fiche de référence de bout en bout : `r-decollement`.

## Lire d'abord (15 min max)
docs/BRIEF-MODULES.md, docs/STYLE-PEDAGO.md (budgets de mots, arbre v2, bloc Traitement), brand/BRAND.md, docs/SCHEMA.md, docs/RIGHTS.md, la dernière passe de docs/CRITIQUE-SEVERE.md, puis les fichiers du module D cités plus haut.

## Règles de qualité (non négociables)
- 4 écrans par fiche : Voir, Comprendre, Décider, S'entraîner. Respecte les budgets de mots de STYLE-PEDAGO. Les arbres suivent le format v2 `{q, yes, no, yesGo?, noGo?}`. Le bloc Traitement `{first, refer, pitfall, qc}` est adapté au Québec, avec des délais de référence clairs.
- Chaque affirmation clinique est vérifiée à la source : AAO PPP/EyeWiki, StatPearls, NANOS, AAPOS, Société canadienne d'ophtalmologie, Société canadienne de pédiatrie, INESSS, CPS, ACEP, etc. Elle est consignée dans docs/FACTS.md, dans une **nouvelle section par module** (I = urgences, J = neuro, K = pédiatrie). Ce qui n'est pas sûr va sous « à valider par un clinicien ». Les posologies sont celles d'usage courant au Canada.
- L'anglais est complet et naturel, avec les mêmes clés que le français.
- Ne nomme jamais le public (« externe », « R1 », « résident ») dans le contenu. Pas de « selon la source ». Pas de tiret cadratin dans les phrases du contenu. Aucun nom de personne réelle du projet.
- La DA est « Fluorescéine », sombre par défaut. Le fluo est réservé au signe décisif, aux CTA et aux récompenses. Mécanismes en SVG maison, avancés au toucher, jamais en lecture automatique. Utilise les tokens de couleur, jamais une couleur en dur qui ne marche que dans un thème.
- Accessibilité : cibles tactiles d'au moins 44 px, `aria-label`, réduction du mouvement respectée, lisible à 360 px.

## Images
- Priorité : images libres réutilisables (CC0, domaine public, CC BY, CC BY-SA) via `imgsrc3/sources.json`. Le workflow `media.yml` télécharge, revérifie la licence et commit sur main à chaque poussée qui touche sources.json. Le conteneur n'accède ni à Wikimedia ni à PMC : vérifie la licence par WebFetch sur la page source.
- Les images EyeRounds déjà au catalogue (`imgsrc/catalog.json`, `imgsrc2/catalog2.json`, ids `OPH-*`) peuvent être réutilisées en surcouche. **N'ajoute aucune nouvelle image EyeRounds cette nuit** (la permission d'EyeRounds est en attente).
- Aucun visage identifiable, encore moins d'enfant. Pour le strabisme, le reflet rouge et les pupilles, utilise les simulateurs et des schémas dessinés.
- Chaque photo porte sa licence dans les données. Les photos ne sont jamais retouchées : les annotations sont des calques.

## Coordination (arbre unique, plusieurs agents en parallèle)
- Dossier : /home/claude/ophtalmo-academie. **Ne pousse jamais et ne commit jamais.** Le coordinateur publie avec tools/push.py quand les contrôles passent.
- Écris dans **tes** fichiers. Dans les fichiers partagés (src/core.js, src/i18n.js, src/learn.js, src/views.js, tools/*.py, tools/validate*.js, tests/run.py, data/voir-hotspots.js, docs/FACTS.md, imgsrc3/sources.json), fais des modifications courtes et ciblées. Relis le fichier juste avant de le modifier, puisque d'autres agents y écrivent aussi.
- Un fichier JS doit **toujours** rester valide : écris des fichiers complets, puis lance `node --check <fichier>`. Une erreur de syntaxe casse le site de tout le monde.
- Contrôles complets, sous verrou partagé : `bash tools/gates.sh`. Ne lance jamais tests/run.py ni test_site.py en dehors de ce script.
- Pour tes propres captures, construis dans ton dossier : `python3 tools/build_web.py --out /tmp/claude-0/-home-claude/48201f62-0d4f-5281-b310-ecd57583383e/scratchpad/site-<toi>`, puis sers-le sur un port à toi (8100 + n). Playwright et Chromium sont installés ; `require('playwright')` fonctionne.
- Toutes les 20 minutes environ, mets à jour `docs/nuit/STATUS-<toi>.md` en 5 lignes : fait, en cours, bloqué, besoin des autres.
- Jamais de message, de courriel, ni de création de compte. Ne télécharge jamais de vidéo YouTube : on les regarde dans le navigateur intégré.
