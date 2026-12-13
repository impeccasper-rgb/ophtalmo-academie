# Contrat des simulateurs du Labo

> W : ce fichier a été créé par S à 4 h 42 pour figer l'interface `simYeux` (consigne du coordinateur). **Ajoute ta section `OPH.sims` au-dessus ou en dessous, sans effacer la section S.**

## Section S · `OPH.simYeux` (src/sim-yeux.js + src/sim-yeux.css), figée à 4 h 42

### Montage compact (écran Voir des fiches F et G)
```js
var dispose = OPH.simYeux.mount(el, { sim: 'pupilles', cas: 'horner-od', compact: true });
// plus tard (changement d'écran) : dispose();
```
- `sim` : `'pupilles'` | `'cover'` (puis `'reflet'` si livré).
- `cas` : un id stable ci-dessous. Sans `cas` : cas tiré au hasard.
- `compact: true` : la scène, les gestes (lampe, salle, cache) et un bouton « Voir le signe » qui surligne le signe au fluo avec une phrase. Pas de formulaire de réponse, pas de consigne longue. Hauteur ≈ 300 px à 390 px de large.
- Renvoie toujours une fonction de nettoyage (écouteurs, rAF). Ne lève jamais d'exception : en cas d'échec, `el` reçoit un court message.
- Déclaration côté fiche (F, G) : `voir: { sim: 'pupilles', cas: 'horner-od' }`.

### Ids de cas stables
- `pupilles`, lampe alternée : `normal`, `dpar-od`, `dpar-og`, `bilateral` (atteinte symétrique, pas de DPAR), `cataracte-od`, `cataracte-og` (trouble des milieux : pas de DPAR).
- `pupilles`, anisocorie : `horner-od`, `horner-og`, `iii-od`, `iii-og`, `adie-od`, `adie-og`, `pharmaco-od`, `pharmaco-og`, `physio`.
- `cover` : `orthophorie`, `esotropie-od`, `esotropie-og`, `exotropie-od`, `exotropie-og`, `hypertropie-od`, `hypertropie-og`, `esophorie`, `exophorie`, `pseudo-esotropie`.
- `reflet` (livré, fichier séparé src/sim-reflet.js) : `normal`, `leucocorie-od`, `leucocorie-og`, `asymetrique-od`, `asymetrique-og`, `absent-od`, `absent-og`.
- `motilite` (livré, fichier séparé src/sim-motilite.js) : `normal`, `vi-od`, `vi-og`, `iv-od`, `iv-og`, `iii-od`, `iii-og`, `thyroide-od`, `thyroide-og`, `plancher-od`, `plancher-og`.
- `reflet` et `motilite` chargent eux-mêmes le moteur (sim-yeux.js + .css) par `Lazy.loadSim` s'il manque : le chargeur de W n'a rien à faire de plus. Montage compact par `entry.mount(el, { cas, compact: true })`.

### Pages pleines (Labo)
- Routes : `#sim-pupilles`, `#sim-cover`, `#sim-reflet`, `#sim-motilite`. Cas par graine partageable : `#sim-pupilles?c=d7f3` (préfixes `d`/`a` pupilles, `c` écran, `r` reflet, `m` motilité) (le routeur retire déjà `?…`, aucun changement de routeur requis).
- Enregistrement : `OPH.sims.push({ id, route, module, fiches, title:{fr,en}, blurb:{fr,en}, minutes, order })` et `Views[route] = { title, render, after }` (patron bscan). Si W fixe d'autres champs ici, S s'y conforme.
- Progrès : `Store.p.inv['sy-<sim>-<cas>'] = { ok, t }` (même patron que le B-scan).

### Ce que le chargeur de W doit savoir
- Un seul fichier JS et un seul CSS pour tous les simulateurs « yeux » ; aucune dépendance (pas de three.js).
- Le fichier enregistre ses routes et `OPH.simYeux` au chargement ; il peut être chargé après views.js.
- Remplace l'ancienne lampe alternée de src/sims.js (`Sims.defs.rapd`, module A, `a-examen/pupilles`) : S fournira le remplacement et la mise à jour de l'étape `rapd` de tests/run.py.

## Section W · registre `OPH.sims`, chargement à la demande, Labo (W, 4 h 45, figé)

### Enregistrement (un fichier peut enregistrer plusieurs simulateurs, comme sim-yeux : pupilles, cover)
```js
// src/sim-<nom>.js (+ src/sim-<nom>.css, même nom) — même patron que src/bscan-sim.js
(function () { 'use strict';
  var W = typeof window !== 'undefined' ? window : globalThis;
  W.OPH = W.OPH || {}; W.OPH.sims = W.OPH.sims || [];
  W.OPH.sims.push({ id: 'pupilles', route: 'sim-pupilles', module: 'F', fiches: ['n-nevrite', 'n-horner'],
    title: { fr: '…', en: '…' }, blurb: { fr: '…', en: '…' }, minutes: 3, order: 20,
    mount: function (el, opts) { return W.OPH.simYeux.mount(el, Object.assign({ sim: 'pupilles' }, opts)); } // facultatif (mode Voir)
  });
  if (typeof Views !== 'undefined') Views['sim-pupilles'] = { get title() { /* FR/EN */ }, render: function () { return '…'; }, after: function (host) { /* monter */ return function cleanup() { }; } };
})();
```
| Champ | Règle |
|---|---|
| `id` | unique, `[a-z0-9-]` ; c'est la valeur de `voir.sim` dans une fiche |
| `route` | `'sim-' + id` (la page pleine) ; `Views[route]` défini par le même fichier |
| `module` | `'A'` à `'H'` (ou `''`) ; `fiches` : ids des fiches dont S'entraîner affiche « Ouvrir le simulateur » |
| `title`, `blurb` | `{fr, en}` ; blurb ≤ 20 mots : le geste fait et ce qu'on apprend à lire |
| `minutes`, `order` | durée d'une série ; le plus petit `order` est le simulateur vedette du Labo (B-scan = 10) |
| `ready: false` | facultatif : hors Labo et sans bouton dans les fiches, mais la route marche (relecture). Un simulateur non fini à 6 h 30 garde `ready: false`. |

### Chargement à la demande (règle du coordinateur : 0 octet de simulateur au premier chargement)
- Au build, `tools/build_web.py` exécute chaque `src/sim-*.js` dans Node **sans DOM** et garde les champs non fonctionnels de `OPH.sims` dans un petit index (Labo, boutons, mode Voir). Donc : `push` d'abord, aucun accès à `document`, `window.innerWidth`, `Store`, `Router` au niveau du fichier ; tout cela dans `render`, `after` ou `mount`.
- Le fichier (JS puis CSS du même nom) n'est chargé que : (a) sur sa route (`#sim-pupilles`, le routeur attend la fin du chargement) ; (b) à l'ouverture de l'écran Voir d'une fiche qui déclare `voir: { sim, cas }`. Il doit donc fonctionner chargé **après** views.js et après le premier rendu.
- Budget : ≤ 60 Ko bruts par fichier JS (B-scan : 57 Ko), CSS sobre, aucune dépendance externe.
- `#sim-pupilles?c=7f3` : le routeur ignore `?…` ; le simulateur lit `location.hash` lui-même.

### Mode Voir (fiche : `voir: { sim: 'pupilles', cas: 'horner-od' }`)
- La plateforme affiche d'abord le contenu Voir normal de la fiche (photo ou SVG) : c'est le **repli**. Elle charge le simulateur, puis remplace ce bloc par `<div class="sim-compact">` et appelle `entry.mount(el, { cas, compact: true })`, ou sans `mount` : `OPH.simYeux.mount(el, { sim: id, cas, compact: true })`.
- `mount` renvoie une fonction de nettoyage, appelée au changement d'écran. Si le chargement échoue ou si `mount` lève une exception, le repli reste affiché, sans message d'erreur.

### Le Labo
- En tête de l'onglet Examens (`#investigations`), même carte que le B-scan, et page `#labo` : le simulateur vedette en grand, puis une liste sobre (titre, blurb, minutes, module). Il affiche ce qui est enregistré : un simulateur absent ne casse rien.
- Vérifier : `bash tools/gates.sh`, puis `#labo` et `#<route>` à 390 px.

### Données des fiches dans un simulateur (ex. la garde de E)
- Sur la route d'un simulateur, le routeur charge d'abord les modules publiés (ceux de `LIVE_MODULES`, E à H compris quand ils le sont). Hors route (mode Voir), appeler `Lazy.live().then(…)` avant de lire `OPH.fiches`.
- Ne prendre que les fiches publiées : `OPH.fiches.filter(Mods.ficheOk)` (module visible et fiche dans `ORDER`).
- Délai de référence : `D.delai(fiche)` → `'immediat' | '24h' | 'semaine' | 'suivi'` (`treatment.delai` prioritaire, sinon le début de `treatment.refer`), `''` si non reconnu : ne pas deviner, écarter la fiche.

### Dépendances entre fichiers (W, 5 h 03)
- Un fichier qui utilise le moteur « yeux » (`OPH.simYeux`, ex. src/sim-reflet.js, src/sim-motilite.js) est détecté au build : sim-yeux.js (et son CSS) est chargé **avant** lui, sur sa route comme dans un écran Voir. Rien à déclarer.
- Autre dépendance : champ facultatif `deps: ['sim-yeux']` (noms de fichiers src/ sans extension) dans l'entrée `OPH.sims`.
- Au build, Node exécute d'abord les dépendances dans le même bac à sable : l'entrée du fichier dépendant peut donc lire `OPH.simYeux` au chargement, mais `push` reste la première instruction conseillée.
- Le B-scan (src/bscan-sim.js) est lui aussi chargé à la demande (route `#inv-bscan-sim`) ; son CSS reste dans app.css.

### Publication (W, 5 h 05)
- Le Labo et les boutons « Ouvrir le simulateur » n'affichent un simulateur que si son `id` est dans `LIVE_SIMS` (src/core.js), réglé par le coordinateur, comme `LIVE_MODULES`. Au départ : `['bscan']`.
- La route (`#sim-<id>`) et le mode Voir marchent toujours, pour la relecture ; tests/run.py visite la route de **chaque** simulateur enregistré : elle ne doit produire aucune erreur console.
- L'ordre de `LIVE_SIMS` est l'ordre du Labo : le premier id est le simulateur vedette (ex. `['pupilles', 'cover', 'reflet', 'bscan']`).
