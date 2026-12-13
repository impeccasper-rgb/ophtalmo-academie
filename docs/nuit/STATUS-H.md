# STATUS H · Oculoplastie

**05 h 38** (réponse au point d’horaire de 5 h 36)
- **Toutes les fiches sont déjà rédigées et contrôlées, FR + EN** : o-cellulite (au catalogue), o-chalazion, o-ptosis, o-orbitopathie-thyroidienne, o-tumeurs-paupiere, o-larmoiement. validate.js complet OK ; wordcount H et H --en sans dépassement ; check-delays (copie H) 0 problème FR et EN ; 17 QCM H-001…017 dont 1 sur image (TDM de l’abcès) ; HY, mécanismes, FACTS §L, bonus H.
- **o-chalazion est finie** (Voir OPH-018 + point chaud, captures 390 FR + EN). Mes gates --fast tournent enfin (verrou obtenu vers 5 h 37) : elle entre dans ORDER.H dès qu’ils passent.
- **o-ptosis et o-tumeurs-paupiere** : contenu fini ; il manque seulement la photo de Voir (IMG3-137, IMG3-104). Dès qu’elles sont dans imgsrc3/web, je les regarde, je pose le point chaud et je les ajoute à ORDER.H après les gates.
- Repli si les photos tardent : schémas statiques déjà écrits (Figures.oculo dans src/figures-oculo.js : « ptosis-normal / ptosis-apo », « lid-normal / lid-bcc », « ted-normal / ted-retraction », « lacri-normal / lacri-dacryo ») pour des blocs compare. **Pour W** : il faudrait ajouter à `FIG` de tools/validate.js une ligne `oculo: { view: v => typeof v === 'string' && /^[a-z0-9-]+$/.test(v) }` (comme `pedia`) ; je ne touche pas à validate.js moi-même.
- o-orbitopathie-thyroidienne et o-larmoiement restent hors catalogue tant que o-chalazion, o-ptosis et o-tumeurs ne sont pas au catalogue et propres.

**Confirmation (critique passe 2), o-cellulite réglée :** `treatment.refer` = « Référer en ophtalmologie : immédiatement, avec l’ORL, devant un signe orbitaire ; dans les 24 h si une préseptale ne s’améliore pas après 24 à 48 h d’antibiotique oral. » Contrôle partout « revoir dans 24 à 48 h ».

**05 h 40** (critique passe 3) : schémas de repli posés. `Figures.oculo` + type `oculo` ajouté à `FIG` de tools/validate.js (1 ligne, comme `pedia`) ; blocs compare (normal / pathologique, « Révéler les anomalies ») dans o-ptosis, o-tumeurs-paupiere, o-orbitopathie-thyroidienne, o-larmoiement, FR + EN. validate.js complet OK, wordcount OK, captures 390 sans erreur console. Dès que mes gates --fast passent : o-chalazion, o-ptosis, o-tumeurs-paupiere entrent dans ORDER.H, puis une seule exécution de gates pour confirmer (retrait si échec). o-orbitopathie ensuite, o-larmoiement en dernier.

**05 h 42** : gates --fast **OK à 5 h 40** (0 problème, validate OK). ORDER.H = o-cellulite, o-chalazion, o-ptosis, o-tumeurs-paupiere (4 fiches ; module H prêt à être rendu visible). Une seule exécution de gates --fast de confirmation est en file (lancée 5 h 41) ; si elle échoue, je retire les 3 ajouts. o-orbitopathie-thyroidienne entrera après cette confirmation, o-larmoiement en dernier.

**05 h 58** (critique passe 4)
- Confirmation : l’exécution partagée de tests/run.py terminée à 5 h 56 (arbre avec ORDER.H à 4 fiches depuis 5 h 41) : **0 problème**.
- Point 1 corrigé : le repli de o-tumeurs-paupiere est un gros plan du bord libre inférieur avec bord perlé roulé, reflets, télangiectasies, ulcère central croûteux, encoche et cils absents (madarose), boucle fluo sur la lésion ; même gros plan à l’étape 3 du mécanisme. Captures 390 FR, 0 erreur console.
- Point 2 noté : OPH-018 reste le Voir de o-chalazion ; IMG3-096 seulement après rapatriement des images et contrôle des visages par le critique.
- **o-orbitopathie-thyroidienne ajoutée à ORDER.H** (complète, repli compare « rétraction palpébrale », validate OK) ; ma seule exécution de gates --fast en file (depuis 5 h 41) la vérifiera ; retrait si échec.
- o-larmoiement : complète et validée (FR + EN, 2 QCM, repli « dacryocystite »), **gardée hors catalogue** : je l’ajoute seulement sur ton feu vert.

**06 h 05** : **gates --fast OK à 6 h 04** (0 problème) avec ORDER.H = o-cellulite, o-chalazion, o-ptosis, o-tumeurs-paupiere, o-orbitopathie-thyroidienne (5 fiches). Repli de o-orbitopathie amélioré : la bande de sclère au-dessus du limbe est marquée au fluo. o-larmoiement prête, hors catalogue, en attente de ton feu vert. Plus aucune exécution de gates de ma part sauf correction demandée.

**06 h 16** (critique passe 5, point 7) : confirmé pour o-orbitopathie-thyroidienne. Téprotumumab et sélénium n’apparaissent que dans `treatments` (bloc niveau 2, « Pratique clinique », replié), dans `cat.phases` et `cat.local` (bloc niveau 3, replié) et dans la liste repliée des sources. Au niveau par défaut (Fondamentaux), Voir, Comprendre et Décider n’en disent rien : essentiels HY, drapeaux, arbre et Traitement {first, refer, pitfall, qc} ne parlent que de rétraction, exophtalmie, tabac, euthyroïdie, larmes et des 2 urgences (neuropathie compressive, ulcère de cornée). Le sélénium reste un distracteur du QCM H-010 (S’entraîner).
