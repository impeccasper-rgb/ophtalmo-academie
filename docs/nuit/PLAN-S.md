# Plan S (Labo : simulateurs d'examen des yeux) — 4 h 40
1. Moteur « paire d'yeux » SVG dans src/sim-yeux.js (+ .css) : par œil sclère, iris, pupille (mm), paupières (ptosis, épicanthus), reflet cornéen, regard (h, v en degrés). Accessoires : lampe, cache, salle claire/sombre. Tokens `--t-*`, sombre par défaut, 44 px, réduction du mouvement = flèches + tracé statique.
2. Modèle physiologique, pas d'animation décorative : pupilles = réflexe consensuel (latence ~0,2 s, constriction rapide, redilatation lente, échappement), DPAR = défaut afférent en unités log ; cover = saccade de refixation (tropie, rapide) contre mouvement de fusion (phorie, plus lent).
3. sim-pupilles (module F) : lampe alternée (normal, DPAR D/G gradé 0,3 à 1,2 log, atteinte bilatérale symétrique) + anisocorie lumière/obscurité/près (Horner, III, Adie, pharmacologique, physiologique). Réponse, puis correction motivée avec signe au fluo et tracé pupillaire de SES propres gestes.
4. sim-cover (module G) : cache sur OD/OG, découvrir, test alterné, Hirschberg (ratio à vérifier : 15 Δ/mm classique contre ~21 Δ/mm mesuré). Cas : ortho, ET/XT D/G, hyper D/G, éso/exophorie, pseudo-ésotropie. Réponse en 3 champs (type, direction, œil).
5. Le geste compte : chaque sim note la technique (durée par œil, vitesse du balayage, les deux yeux couverts, test alterné fait).
6. Cas tirés au hasard (illimité), séries de 5, progression enregistrée comme bscan (Store.p.inv).
7. Vérité de terrain : docs/sims/VERITE-YEUX.md (EyeWiki, StatPearls, AAO + vidéos YouTube dans le navigateur intégré si joignable, sinon noté). Chaque paramètre du moteur y est sourcé.
8. Priorité absolue : 1 et 2 impeccables à 6 h. sim-motilite (3) seulement s'il reste du temps et au même niveau ; sim-reflet (4) probablement reporté.
9. Enregistrement : contrat de l'agent Plateforme (docs/nuit/CONTRAT-SIMS.md), sinon patron bscan (OPH.sims.push + Views). Vérif : node --check, gates --fast, captures 360/390 px clair et sombre.
