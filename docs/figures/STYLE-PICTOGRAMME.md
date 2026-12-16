# Style « Pictogramme » des figures dessinées (16 déc. 2026)

Choisi par l'auteur parmi 6 directions (ligne claire, aplats doux, papier, feutre, pictogramme, plan coté) : **formes pleines, aucun trait fin, une seule couleur d'accent pour l'élément décisif, légende numérotée sous le dessin.**

## Où ça vit
- `src/fig-style.js` (objet `FS`) : primitives communes `P O E R Ln T Tb head Ar arL flP flO flE svg wrap`. Chargé avant toutes les figures (`tools/build_web.py`, `tools/build.py`).
- Chaque fichier de mécanismes (`figures-mech/retine/urgences/neuro/pedia/oculo.js`) garde sa géométrie et remplace ses primitives locales par celles de `FS` (ligne « FS » sous ses helpers). Changer `FS` change toutes les figures.
- `src/figures-oculo.js` (module H) est entièrement redessiné dans ce style (kits `eye`, `lid`, `llid`, `orbit`, `lacri`, `margin`).
- Couleurs : variables `--fg-*` dans `src/styles.css`, pour les 2 thèmes (`--fg-solid` globe/tarse/nerf, `--fg-mid` os, `--fg-skin`, `--fg-muscle`, `--fg-pink` Müller/conjonctive/sac, `--fg-fat`, `--fg-cornea`, `--fg-iris`, `--fg-inflam`, `--fg-lash`, `--fg-acc` accent).

## Règles
1. **Un seul accent par étape** (`--fg-acc`, la fluorescéine) : la structure qui explique l'étape. Tout le reste en couleurs de tissu.
2. **Pas de contour d'encre** sur une forme pleine : `FS` le remplace par un liseré couleur du fond (effet « découpe ») qui sépare les formes qui se touchent.
3. **Les mots** : un nom (> 5 caractères) devient une pastille numérotée à sa place + une ligne de légende sous le dessin. Un jeton court ou une mesure (« PIO », « MRD1 », « 10 mm ») reste écrit sur le dessin. Une colonne de 2 lignes ou plus au même x reste du texte (note).
4. **Minimaliste** : seulement les structures qui enseignent l'étape. Pas de texture, pas de dégradé, pas de cils « en peigne » décoratifs.
5. **Exactitude** : l'anatomie prime sur le style (ex. aponévrose du releveur sur la face antérieure du tarse, Müller au bord supérieur du tarse, septum entre espace préseptal et orbite).

## Mouvement
`src/styles.css`, toujours désactivé par `prefers-reduced-motion` ou `html.no-motion` :
- à chaque étape, l'accent se dessine (`.fs-acc`, `stroke-dashoffset`) ou grandit (`.fs-accf`), puis les pastilles apparaissent une à une, puis la légende ;
- les cartes de modules de l'accueil montent l'une après l'autre ; l'image de couverture se rapproche doucement au survol.
