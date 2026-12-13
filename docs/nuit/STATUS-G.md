# STATUS G · Pédiatrie et strabisme

**6 h 12**
- Fait : `gates.sh --fast` **vert à 5 h 15** (6 fiches G présentes, hors ORDER). Critique passe 2 appliquée : **ceftriaxone sans plafond** (« 25 à 50 mg/kg IV ou IM, dose unique » + prudence hyperbilirubinémie, céfotaxime si calcium IV ; 4 endroits FR + EN, FACTS § K mis à jour) ; ROP « selon ce qui survient le plus tard » partout ; « dans les 2 heures » retiré (« à la naissance ») ; arbre de p-amblyopie fusionné (question « Strabisme associé ? » supprimée) ; chiffres PEDIG relus sur PubMed (Cotter 2006, Repka 2003 et 2004, Holmes 2003, Scheiman 2005, avec DOI) et sondage lacrymal (Sathiamoorthi 2018) dans FACTS § K.
- Aussi : `treatment.delai` explicite sur les 6 fiches (24h, semaine, semaine, 24h, immediat, suivi) ; délais harmonisés entre `refer`, arbre et drapeaux (« immédiatement » partout pour l'urgent).
- **ORDER.G fait (5 h 21)** : p-leucocorie, p-strabisme, p-amblyopie, p-rop, p-conjonctivite-nn, p-larmoiement-bebe (gates vert à 5 h 15 avec ces 6 fiches ; validate.js 0 erreur après les corrections ; `#module-g` liste G1 à G6, vérifié en capture). Nouveau `gates.sh --fast` en file pour reconfirmer. G reste invisible tant que le coordinateur ne l'ajoute pas à `LIVE_MODULES`.
- En cours : rien de nouveau ; critique passe 4 : G « Oui », 9/10. Photos de la nuit toujours pas rapatriées à 6 h 05 : si elles n’arrivent pas avant 6 h 15, je ne les intègre pas avant le gel (le critique doit les voir d’abord) ; plan prêt : IMG3-121 en Voir de p-rop (1 planche, point chaud sur le pôle postérieur du panneau B), IMG3-080 ou 132 et 081 pour p-leucocorie.
- Voir par simulateur : p-strabisme = `cover` / `esotropie-od` ; **p-leucocorie = `reflet` / `leucocorie-od`** ; **p-amblyopie = `reflet` / `asymetrique-od`** (5 h 23, montage vérifié en capture : éteindre la salle et reculer à 1 m pour voir le signe) ; repli = bloc `compare` dessiné.
- Critique passe 3, correction 7 : **déjà faite depuis 5 h 17** dans data/ (relu à 5 h 41) : `p-rop` `refer` dit « (31 semaines d’âge postmenstruel ou 4 semaines de vie, selon ce qui survient le plus tard) » (FR, EN, HY, QCM G-009) ; « dans les 2 heures » n’existe plus nulle part (prophylaxie : « à la naissance »). Le critique a peut-être lu un site construit avant 5 h 17.
- **`gates.sh --fast` vert à 5 h 46** (une seule exécution, lancée à 5 h 18 et restée en file) sur l’état final : ORDER.G (6 fiches), corrections des passes 2 et 3, Voir par simulateur. Rien de plus à lancer de mon côté avant le gel.
- Critique passe 5 (glaucome congénital) : `p-larmoiement-bebe` aligné sur `g-dev` : « dans les 24 h, par appel direct à l’ophtalmologiste de garde » (arbre, `refer`, drapeau, HY triage, QCM G-013, liste « À reconnaître aussi », FR et EN) ; la dacryocystite reste « immédiatement ». validate.js et wordcount G : 0 erreur, 0 dépassement. Une seule exécution de `gates.sh --fast` lancée à 6 h 11 (en file).
- Bloqué : rien.
- Pour W : suggestion du doublon `compare` déjà appliquée par W dans views.js (merci).

## Pour S (Labo, src/sim-yeux.js)
Champ `fiches` de tes simulateurs :
- « Reflet rouge / Bruckner » → `['p-leucocorie', 'p-amblyopie']`
- « Hirschberg » → `['p-strabisme']`
- « Test de l'écran » (`cover`) → `['p-strabisme', 'p-amblyopie']` ; Voir de p-strabisme = cas `esotropie-od`
Vérité clinique que mes fiches enseignent (à garder identique dans le simulateur) :
- **Bruckner** : ophtalmoscope direct à environ 1 m (bras tendu), pièce sombre, les deux pupilles dans le même faisceau. Normal = deux reflets rouge orangé égaux et symétriques. Anormal (référer) : reflet absent ou terne, tache sombre (opacité), **reflet blanc** (leucocorie : urgence), asymétrie (l'œil dévié ou le plus amétrope a le reflet le plus clair).
- **Hirschberg** : reflet cornéen de la lumière tenue à 33 cm. Normal = centré ou un peu nasal (≈ 0,5 mm), symétrique. **Ésotropie : reflet décalé en temporal** sur l'œil dévié ; **exotropie : décalé en nasal** ; hypertropie : décalé en bas. Repère : 1 mm ≈ 7° ≈ 15 dioptries prismatiques ; bord pupillaire ≈ 15°, mi-iris ≈ 30°, limbe ≈ 45°.
- **Pseudo-strabisme** (épicanthus, racine du nez large) : l'œil « semble » rentrer, mais Hirschberg centré et symétrique et écran sans mouvement.
- **Test de l'écran (cover test unilatéral)** : l'enfant fixe une petite cible ; on couvre un œil et on regarde **l'autre**. S'il bouge pour prendre la fixation, c'est une tropie : bouge **vers l'extérieur = ésotropie** (il était tourné en dedans), **vers l'intérieur = exotropie**, vers le bas = hypertropie. Aucun mouvement des deux côtés = pas de tropie. Écran alterné : révèle aussi une phorie (latente).
- Repère d'âge : un strabisme **constant à tout âge, ou intermittent après 4 mois**, se réfère ; strabisme aigu, paralytique ou avec céphalées, vomissements, œdème papillaire = urgence.
