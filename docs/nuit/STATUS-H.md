# STATUS H · Oculoplastie

**05 h 38** (réponse au point d’horaire de 5 h 36)
- **Toutes les fiches sont déjà rédigées et contrôlées, FR + EN** : o-cellulite (au catalogue), o-chalazion, o-ptosis, o-orbitopathie-thyroidienne, o-tumeurs-paupiere, o-larmoiement. validate.js complet OK ; wordcount H et H --en sans dépassement ; check-delays (copie H) 0 problème FR et EN ; 17 QCM H-001…017 dont 1 sur image (TDM de l’abcès) ; HY, mécanismes, FACTS §L, bonus H.
- **o-chalazion est finie** (Voir OPH-018 + point chaud, captures 390 FR + EN). Mes gates --fast tournent enfin (verrou obtenu vers 5 h 37) : elle entre dans ORDER.H dès qu’ils passent.
- **o-ptosis et o-tumeurs-paupiere** : contenu fini ; il manque seulement la photo de Voir (IMG3-137, IMG3-104). Dès qu’elles sont dans imgsrc3/web, je les regarde, je pose le point chaud et je les ajoute à ORDER.H après les gates.
- Repli si les photos tardent : schémas statiques déjà écrits (Figures.oculo dans src/figures-oculo.js : « ptosis-normal / ptosis-apo », « lid-normal / lid-bcc », « ted-normal / ted-retraction », « lacri-normal / lacri-dacryo ») pour des blocs compare. **Pour W** : il faudrait ajouter à `FIG` de tools/validate.js une ligne `oculo: { view: v => typeof v === 'string' && /^[a-z0-9-]+$/.test(v) }` (comme `pedia`) ; je ne touche pas à validate.js moi-même.
- o-orbitopathie-thyroidienne et o-larmoiement restent hors catalogue tant que o-chalazion, o-ptosis et o-tumeurs ne sont pas au catalogue et propres.

**Confirmation (critique passe 2), o-cellulite réglée :** `treatment.refer` = « Référer en ophtalmologie : immédiatement, avec l’ORL, devant un signe orbitaire ; dans les 24 h si une préseptale ne s’améliore pas après 24 à 48 h d’antibiotique oral. » Contrôle partout « revoir dans 24 à 48 h ».

**05 h 40** (critique passe 3) : schémas de repli posés. `Figures.oculo` + type `oculo` ajouté à `FIG` de tools/validate.js (1 ligne, comme `pedia`) ; blocs compare (normal / pathologique, « Révéler les anomalies ») dans o-ptosis, o-tumeurs-paupiere, o-orbitopathie-thyroidienne, o-larmoiement, FR + EN. validate.js complet OK, wordcount OK, captures 390 sans erreur console. Dès que mes gates --fast passent : o-chalazion, o-ptosis, o-tumeurs-paupiere entrent dans ORDER.H, puis une seule exécution de gates pour confirmer (retrait si échec). o-orbitopathie ensuite, o-larmoiement en dernier.
