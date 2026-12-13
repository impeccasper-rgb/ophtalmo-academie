# Plan W (plateforme, intégration, qualité technique)

1. 4 h 45 → 5 h 05 : câblage générique. Une seule source de vérité dans src/core.js (`MODS`, `CLIN`, `LIVE_MODULES`), reprise par i18n, learn, views, validate*, build*, tests/run.py. E à H : routes actives, invisibles tant qu'ils ne sont pas dans `LIVE_MODULES`.
2. Build : fichiers de BRIEF-NUIT ajoutés aux ordres de build, absents ignorés en silence ; `src/sim-*.js|css` par glob trié.
3. 5 h 05 : `bash tools/gates.sh` vert, « CÂBLAGE FAIT » + mode d'emploi dans STATUS-W.
4. 5 h 05 → 5 h 35 : le Labo (`#labo`), contrat `OPH.sims` dans docs/nuit/CONTRAT-SIMS.md (écrit en premier), points d'entrée (accueil, tiroir, barre, Investigations, S'entraîner).
5. 5 h 35 → 6 h 50 : poids. Mesure avant/après (gzip JS du premier chargement, TTI 4G simulé). Méthode visée : données E à H (FR et EN) hors du premier chargement, chargées à la demande par module, et le routeur attend avant d'afficher une vue qui en dépend. Budget : +5 % gzip au plus.
6. Toutes les 20 min : gates, bogues d'intégration (routes, i18n, console, 360 px, cibles 44 px), CRITIQUE-NUIT. Erreurs des autres agents notées dans STATUS-W (« À corriger par … »), pas réécrites.
