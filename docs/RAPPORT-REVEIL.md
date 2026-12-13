# Ocelle — rapport de réveil (nuit du 13 décembre 2026)

Le rapport précédent (21 novembre) reste dans l'historique git.

## 1. À essayer en premier (3 minutes)
- **https://ocelle.net** : nouveau titre « L’ophtalmologie, signe par signe », 8 modules.
- **Le Labo** (onglet Examens, ou `#labo`) : 7 simulateurs. Commence par `#sim-pupilles` : balance la lampe d’un œil à l’autre, écris ta conclusion (« DPAR » + « OG »), compare. Chaque cas a un lien partageable.
- **Ce soir ou lundi ?** (`#ce-soir`) : toutes les fiches triées par délai de référence (immédiatement, dans les 24 h, cette semaine, suivi régulier).
- Une fiche par nouveau module : `#u-globe-ouvert/voir`, `#n-paralysies/decider`, `#p-strabisme/voir` (le simulateur remplace la photo), `#o-cellulite/decider`.

## 2. Ce qui est en ligne
| Module | Fiches (4 écrans, FR + EN) | QCM |
|---|---|---|
| E · Urgences et traumatisme | œil rouge (trier en 5 questions), baisse de vision brutale, globe ouvert, hyphéma, hématome rétrobulbaire, fracture de l’orbite | 18 |
| F · Neuro-ophtalmologie | œdème papillaire, NOIA, névrite optique, paralysies III/IV/VI, Horner et anisocorie, lésions des voies optiques | 17 |
| G · Pédiatrie et strabisme | leucocorie, strabisme, amblyopie, ROP, conjonctivite du nouveau-né, larmoiement du bébé | 14 |
| H · Oculoplastie | cellulite préseptale ou orbitaire, chalazion et orgelet, ptosis, tumeurs de paupière, orbitopathie thyroïdienne | 17 |

**23 nouvelles fiches et 64 QCM**, plus 2 QCM prêts pour o-larmoiement, fiche encore hors catalogue ; au même format que les modules existants (Voir, Comprendre, Décider, S’entraîner), avec des mécanismes dessinés et un traitement adapté au Québec.

**Le Labo**, la vitrine de ce qui distingue Ocelle : on fait l’examen au lieu de le réciter.
- Lampe alternée et anisocorie : DPAR gradé ; Horner, III, Adie, pharmacologique.
- Test de l’écran et Hirschberg : tropie ou phorie, pseudo-strabisme.
- Reflet rouge (Bruckner) : leucocorie.
- Motilité en 9 positions : III, IV, VI, thyroïde, incarcération, Bielschowsky.
- Voies optiques : on donne 2 champs visuels, l’apprenant trouve la lésion.
- Une garde aux urgences : patients tirés des fiches, l’apprenant décide du délai.
- Échographie B, déjà en ligne.

**Innovations de la nuit** :
- Le simulateur devient l’écran Voir des fiches où aucune photo n’est possible (strabisme, Horner, DPAR, leucocorie), ce qui règle aussi l’interdit des visages.
- L’apprenant compose sa conclusion au lieu de la choisir dans une liste.
- L’index des délais de référence, pensé pour la première ligne.
- Une vérité de terrain pour les simulateurs, tirée de vidéos d’examen et de sources écrites (`docs/sims/`).

**Images** : 44 nouvelles images libres (CC0, domaine public, CC BY, CC BY-SA). Chaque licence est vérifiée à la source puis revérifiée au téléchargement ; chaque image est regardée une à une, sans aucun visage reconnaissable ni enfant. Une douzaine sont déjà dans les fiches, le reste est prêt (`docs/nuit/IMAGES-*.md`).

## 3. Qualité
- **Critique sévère (Fable)** : 8 passes, plus une passe bonus, toutes les 15 minutes environ, de 4 h 33 à 6 h 47 (`docs/nuit/CRITIQUE-NUIT.md`). Notes finales :
  - site 8,5 ;
  - E 8,5, F 9, G 9, H 8,5 ;
  - Labo 9 ;
  - index 8,5.
- **2 erreurs cliniques trouvées et corrigées avant publication** : un plafond de ceftriaxone qui sous-dosait le nouveau-né (G), et un III partiel à pupille épargnée qui échappait à l’angiographie (F). Aucune erreur clinique ouverte.
- **Tests** : `tests/run.py` à 0 problème sur toutes les fiches et routes. `test_site.py` : 120 contrôles, avec seulement les 2 échecs hors ligne connus. Cibles tactiles de 44 px et aucun débordement à 360 px.
- **Poids** : le premier chargement passe de 936 à 912 Ko gzip, soit −2,6 % malgré 4 modules de plus. Les nouveaux modules et tous les simulateurs se chargent à la demande.

## 4. À valider par toi ou un clinicien
- `docs/FACTS.md`, sections **I à L**, rubriques « À valider par un clinicien ». En tête :
  - antibiotiques de la cellulite chez l’adulte ;
  - plafond de ceftriaxone selon la source canadienne ;
  - seuil de 3 ou 4 mois pour le strabisme du nourrisson ;
  - délais « dans les 2 h » (hématome) et « 24 à 48 h » (trappe) ;
  - sélénium et téprotumumab (accès au Québec) ;
  - névrite typique « dans les 24 h ».
- `docs/sims/VERITE-YEUX.md` : latences pupillaires et vitesses de refixation estimées, et le ratio de Hirschberg (15 Δ/mm enseigné, 19 à 22 Δ/mm mesuré).

## 5. Ce qui reste (prochaine session)
- Brancher les photos vérifiées mais pas encore utilisées, et afficher les photos sous le simulateur quand l’écran Voir en monte un (aujourd’hui, le simulateur cache le carrousel).
- Couvertures d’accueil pour G et H.
- Ajouter un `treatment.delai` « cas typique » à 6 fiches anciennes : le délai est aujourd’hui lu sur la première clause, souvent le pire cas.
- Fiche o-larmoiement (écrite, hors catalogue). Fiches de rétine r-cscr et r-hcq (jamais écrites).
- Bouton « Agrandir » des figures comparées à 28 px de haut, à porter à 44 px.
- Index de « Demande à Ocelle » (éteint) à étendre aux modules E à H avant de l’allumer.

## 6. Petites actions pour toi
1. Sur GitHub, supprime la branche `acces-test-nuit`, créée pour tester l’accès et que je n’ai pas pu effacer (aucune différence avec main).
2. Le courriel de permission à EyeRounds reste en attente : quelques fiches nouvelles utilisent encore des images EyeRounds déjà au catalogue.
3. Ton portable s’est mis en veille vers 5 h 53 (navigateur intégré déconnecté). Sans conséquence : l’analyse des vidéos était finie.
