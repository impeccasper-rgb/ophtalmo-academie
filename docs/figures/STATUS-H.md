# STATUS H · Oculoplastie, approfondissement du 16 décembre 2026

Agent H (reprise après interruption : rien n’avait été laissé dans l’arbre ni dans docs/figures). Sources et doutes : docs/FACTS.md, section **M**. Briefs de figures : `docs/figures/BRIEF-o-*.md` (8 fichiers).

## Catalogue
- `ORDER.H` (src/core.js, seule ligne modifiée) : 5 → **8 fiches** : o-cellulite, o-chalazion, o-ptosis, o-tumeurs-paupiere, o-orbitopathie-thyroidienne, **o-larmoiement** (écrite le 13 déc., gardée hors catalogue, auditée et ajoutée), **o-malpositions** et **o-paralysie-faciale** (nouvelles).
- Doublons vérifiés : plaie de paupière = bonus du module E ; kératopathie d’exposition = bonus du module B ; obstruction congénitale = `p-larmoiement-bebe` (G). Aucune fiche existante ne couvrait entropion, ectropion, trichiasis ni la protection de l’œil dans la paralysie faciale.

## Ce qui a changé, fiche par fiche (FR + EN)
- **Québec, partout** : référence alignée sur le **formulaire provincial d’ophtalmologie du CRDS (AH-745)** : échelle A ≤ 3 j, B ≤ 10 j, C ≤ 28 j, D ≤ 3 mois, E ≤ 12 mois ; priorité A (dont cellulite orbitaire et diplopie avec atteinte pupillaire) = appel direct à l’ophtalmologiste de garde, pas de demande au CRDS.
- **o-cellulite** : étapes de Chandler dans la lecture de la TDM ; mucormycose rhino-orbitaire ajoutée au diagnostic différentiel ; antibiotique oral de l’adulte précisé (amoxicilline-clavulanate après sinusite, céphalexine après plaie ou piqûre) ; Québec : cellulite orbitaire = appel direct (priorité A).
- **o-chalazion** : **erreur corrigée** : « diabète, grossesse » retirés des facteurs de risque (non retrouvés dans EyeWiki), remplacés par Demodex et tabagisme ; référence : chalazion persistant = CRDS priorité E (le formulaire demande 3 mois de traitement) ; récidive ou cils perdus = biopsie « dans les semaines qui suivent » (priorité D) au lieu de « cette semaine ».
- **o-ptosis** : test à la phényléphrine ajouté aux examens ; ptosis mécanique au diagnostic différentiel ; feuille « III possible » ; Québec : diplopie avec atteinte pupillaire = priorité A.
- **o-orbitopathie-thyroidienne** : neuropathie compressive **possible avec peu d’exophtalmie** (signe et perle) ; gravité EUGOGO dans le CAS ; téprotumumab : « remboursement public non acquis (INESSS au Québec) ».
- **o-tumeurs-paupiere** : délai de tête « suivi régulier, dans les semaines qui suivent (priorité D) » au lieu de « cette semaine » ; « cette semaine » réservé à diplopie, œil fixé, masse du canthus interne qui grossit ; nœud d’arbre ajouté pour ces signes ; signe du basocellulaire sclérodermiforme ; 2e photo IMG3-112 (carcinome sébacé, contrôlée le 13 déc.).
- **o-larmoiement** : sac lacrymal **préseptal** (la dacryocystite donne d’abord une cellulite préseptale) ; délai de tête « dans les 24 h » (dacryocystite), orbitaire « immédiatement » ; larmoiement chronique = priorité E ; entre au catalogue.
- **o-orbitopathie** : 2e photo IMG3-138 (orbitopathie active, contrôlée le 13 déc.).
- **o-malpositions** (nouvelle) : entropion, ectropion, trichiasis ; laxité horizontale, rétracteurs, orbiculaire qui chevauche ; ruban, lubrifiant, bandelette tarsale externe, sutures éversantes, électrolyse ; drapeaux : ulcère (immédiatement), cornée qui se colore et entropion cicatriciel (cette semaine). Voir = paire fluorescéine de l’app (normal / piqueté inférieur) en attendant une photo ou une vue `oculo`.
- **o-paralysie-faciale** (nouvelle) : lagophtalmie, signe de Bell, sensibilité de la cornée, front épargné = AVC ; prednisone dans les 72 h, antiviral seulement si paralysie sévère ou complète (CMAJ 2014) ; larmes, onguent, fermeture nocturne ; toxine botulique, tarsorraphie, poids d’or. Délai de tête « dans les 24 h » (cornée qui se colore, insensible, Bell absent). Voir = paire fluorescéine.
- **Bonus H** : entropion, ectropion, trichiasis, lagophtalmie retirés (fiches) ; ajout de dermatochalasis, syndrome de la paupière flasque (apnée du sommeil), mucormycose rhino-orbitaire.
- HY : 2 nouvelles clés (FR + EN), validate-hy OK (8 clés). Budgets de mots (wordcount H et H --en) : aucun dépassement. check-delays sur H (copie dans le scratchpad) : 0 problème FR et EN.

## QCM
- **17 → 33** (H-018 à H-033, FR + EN). Nouveaux : malpositions 3, paralysie faciale 3, larmoiement 2, tumeurs 2, orbitopathie 2, cellulite 1, ptosis 2, chalazion 1.
- **5 questions sur image** au total (H-017 existante ; nouvelles : H-024 IMG3-110, H-025 IMG3-112, H-027 IMG3-106, H-031 IMG3-137).
- Module H après ajout : niveaux 13 / 14 / 6 ; 8 pièges ; positions de la bonne réponse 9 / 9 / 8 / 7.

## Images
- `imgsrc3/pending-H.json` : **5 candidats** (IMG3-200 à IMG3-204 : lagophtalmie et kératite d’exposition, signe de Bell, ectropion sévère, trichiasis trachomateux), schéma de sources.json, **non téléchargés ni regardés**. Licence à relire au build (Cureus et PLoS = CC BY attendue). Risque de visage élevé pour IMG3-201, 202, 203 : la légende laisse penser à une vue large ; à rejeter si visage.
- Piste hors schéma (le pipeline ne lit que Commons et PMC) : Wellcome Collection, « Trachoma WHO grade: trachomatous trichiasis (TT) », **CC0**, gros plan de l’œil d’après la description (https://wellcomecollection.org/works/m3pafmuj).
- Rien n’a été ajouté à sources.json, rien n’a été poussé.

## Figures (écran Comprendre)
- 8 briefs écrits. Pendant le travail, `src/figures-oculo.js` a été redessiné (style Pictogramme) avec des mécanismes pour `o-malpositions` et `o-paralysie-faciale` ; leurs étapes correspondent aux étapes 0 à 4 du schéma causal des fiches, et les leviers (`at`) tombent juste. La section (c) de chaque brief critique cette nouvelle version.
- À ajouter dans `VIEWS` pour remplacer la paire fluorescéine de Voir : vue de face « entropion / bord normal » et « lagophtalmie / fermeture complète » (détails dans les briefs).

## Questions pour un clinicien
1. Aligner `o-tumeurs-paupiere` et `o-chalazion` sur la priorité D du formulaire (« dans les semaines ») : acceptable pour un carcinome sébacé suspect, ou garder « cette semaine » ?
2. Le formulaire AH-745 lu est la révision 2018-06 (PDF régional) ; la version dynamique actuelle du MSSS peut différer.
3. Paralysie faciale : « dans les 24 h » pour une cornée qui se colore, insensible ou un Bell absent ; prednisone 50 mg × 10 j comme exemple ; antiviral réservé aux formes sévères (CMAJ) alors que l’AAO-HNSF permet de l’offrir à tous.
4. Malpositions : « cette semaine » si la cornée se colore, « suivi régulier » sinon.
5. H-024 (IMG3-110) : lecture tirée de la légende de l’article ; le critique jugeait l’image peu lisible pour Voir. À regarder à la taille du QCM.
6. Téprotumumab : statut de remboursement (ACMTS provisoirement défavorable en 2025, décision qui ne s’applique pas au Québec ; INESSS inconnu).

## Contrôles
- `bash tools/gates.sh` (16 h 37 à 16 h 47) : **[gates] OK** ; tests/run.py **0 problem(s)** (les 4 écrans des 8 fiches H, à 1280 et 390 px) ; validate.js OK ; test_site.py --quick : 120 contrôles, 2 échecs hors module H (images de g-gpao et de « réviser » non mises en cache hors ligne).

## Incertitudes
- Je n’ai pas fait de captures à 390 px des 4 écrans des nouvelles fiches ; les contrôles de rendu sont ceux de `tools/gates.sh`.
- Les images candidates n’ont pas pu être regardées (aucun accès au téléchargement depuis le conteneur) : le cadrage est déduit des légendes.
