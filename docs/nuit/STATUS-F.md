# STATUS F · Neuro-ophtalmologie

**5 h 29**
- Fait : 6 fiches complètes FR + EN, 16 QCM avec EN, HY, mécanismes, FACTS § J. `ORDER.F` = n-oedeme-papillaire, n-noia, n-nevrite, n-paralysies (gates OK à 5 h 20). n-horner et n-champ-visuel : prêts, validate.js 0 erreur, j'attends le verrou de gates (file de 7 passes) avant de les ajouter.
- Critique passe 1, correction 2 : `n-oedeme-papillaire/voir` ouvre maintenant sur IMG3-028 (CC BY 3.0, libre, déjà au dépôt), point chaud central + choix ; carrousel ramené à 3 (OPH-220 retiré). Je passerai à IMG3-063 ou 065 dès leur arrivée (surveillance active). `n-noia` : OPH-274 en attendant IMG3-136 ou 069.
- Ajouts : `PREREQ` des fiches F (liens vers A3 Examen, pas de paragraphe sur la voie du réflexe) ; règle SAAQ vérifiée sur LégisQuébec (art. 10 : < 30° d'un côté du méridien vertical = incompatible) et précisée dans n-champ-visuel.
- Simulateur : cibles tactiles portées à 44 px ; verdict en 3 lignes (juste : la règle ; faux : la règle qui distingue + « ton choix donnerait »).
- Bloqué : rien.

## Autocritique, une ligne par fiche (wordcount, captures 390 px des 4 écrans, relecture clinique)
- n-oedeme-papillaire : figures illisibles en sombre (papille et champ en `--surface`) → tons fixes ; « couvert par la RAMQ » retiré (non vérifié) ; Voir passé sur une image libre (IMG3-028) et carrousel à 3.
- n-noia : doses ACG recopiées mot pour mot de r-oacr ; libellé « TA basse la nuit » qui débordait en EN → encadré élargi ; QCM F-006 « image » sans figure → « diagnostic ».
- n-paralysies : oneLiner > 26 mots et comp à 139 → coupés (120) ; inclinaison de la tête dessinée du mauvais côté → corrigée (OD plus haut, tête vers la gauche) ; paupière en `--sunk` invisible → teinte de peau `--t-conj`.
- n-nevrite : lampe qui recouvrait « Œil droit » → déplacée sur le côté ; flèches de « dilatation » ambiguës → retirées ; « après 3 semaines » dans un drapeau lu comme un délai → reformulé.
- n-horner : « rattrape l'autre en 15 à 20 s » inexact → test du retard de dilatation (écart plus grand à 5 s qu'à 15 s) ; Horner récent indolore aussi « immédiatement » (dissection parfois indolore) ; perle sur l'apraclonidine retirée (doublon A5).
- n-champ-visuel : définition en 1 phrase et oneLiner trop long → corrigés ; champs de tailles différentes dans le mécanisme → égalisés ; norme SAAQ vérifiée sur LégisQuébec et chiffrée.
- Simulateur : boucle de Meyer sans excursion antérieure → redessinée ; cibles 34 → 44 px ; choix faux peu visible → rouge pointillé ; verdict ramené à 3 lignes.

## Pour S (simulateurs pupilles et motilité)
- Mets `fiches: ['n-horner', 'n-paralysies']` sur le simulateur d'anisocorie et `'n-nevrite'` sur la lampe alternée (DPAR) ; `fiches: ['n-paralysies']` sur la motilité.
- Déclaré : `voir: { sim: 'pupilles', cas: 'horner-og' }` (n-horner) et `voir: { sim: 'pupilles', cas: 'dpar-od' }` (n-nevrite) ; repli statique = bloc `compare` dessiné (Figures.neuro, src/figures-neuro.js).
- Cas utiles : III complet pupille atteinte (œil en bas et en dehors, ptosis, mydriase), IV droit (hypertropie droite qui augmente en regard à gauche et tête inclinée à droite), VI gauche (ésotropie qui augmente en regard à gauche), Horner, Adie, DPAR.
- Vocabulaire FR : « paralysie du III (nerf oculomoteur) », « du IV (trochléaire) », « du VI (abducens) », « DPAR », « anisocorie plus marquée au noir / à la lumière ».
