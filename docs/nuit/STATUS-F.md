# STATUS F · Neuro-ophtalmologie

**6 h 10 · décision appliquée** : ma passe de gates (relancée 5 h 52) n'a toujours pas le verrou ; n-paralysies (corrigée à 5 h 44, arbre final à 5 h 53) ne peut pas être revalidée avant 6 h 15 → **retirée d'`ORDER.F`**, comme demandé. `ORDER.F` = n-oedeme-papillaire, n-noia, n-nevrite. n-paralysies, n-horner et n-champ-visuel restent complètes (FR + EN + QCM), hors catalogue, routes actives pour relecture ; à ajouter seulement après une passe de gates verte et l'accord du coordinateur.

**5 h 52**
- **Critique passe 3, correction 1 (MAJEUR) faite** : n-paralysies, tout III récent → angio-TDM ou angio-IRM le jour même, immédiatement si pupille atteinte ou céphalée. Arbre réécrit (« Ptosis ou œil en bas et en dehors ? » → « Pupille atteinte ou céphalée ? » oui : immédiatement / non : le jour même), drapeau, `refer`, tests, levier, perle, piège, HY (essentiel + triage d'un III à pupille épargnée), QCM F-007 corrigé, F-017 ajouté ; FR et EN ; FACTS § J sourcé (Tamhankar 2013 vérifié). validate 0 erreur, délais FR/EN 0 problème, wordcount dans les plafonds (comp 118/117, déc 165/175).
- Correction 2 : `n-paralysies` → `voir: {sim:'pupilles', cas:'iii-od'}`, schéma gardé en repli. Correction 3 : n-nevrite reste « dans les 24 h » (E s'aligne).
- Gates : ma passe de 5 h 22 a obtenu le verrou à 5 h 46 puis a été coupée à 5 h 50 par mon propre `timeout` (il comptait l'attente) : aucun résultat. Relancée une seule fois à 5 h 52, sans limite. Elle valide l'état actuel (n-paralysies corrigée comprise) ; ensuite n-horner et n-champ-visuel dans `ORDER.F`. Si elle ne passe pas avant 6 h 15, je retire n-paralysies d'`ORDER.F` comme demandé.
- Images libres (IMG3-063/065/113/136/069/115) : toujours pas au dépôt ; surveillance active. n-oedeme-papillaire ouvre déjà sur IMG3-028 (libre).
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
