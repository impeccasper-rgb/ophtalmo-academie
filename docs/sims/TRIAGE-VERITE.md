# Vérité de terrain · « Une garde aux urgences » (src/sim-triage.js)

Principe : chaque patient est la vignette (`cat.vignette`) d'une fiche publiée. La bonne réponse est le délai de référence **de cette vignette**, sur l'échelle de STYLE-PEDAGO §9 : `immediat` (immédiatement, y compris le jour même), `24h` (dans les 24 h), `semaine` (cette semaine), `suivi` (suivi régulier, ou « en quelques semaines »).

Pourquoi une table : `treatment.refer` commence souvent par le pire cas (« immédiatement si… ; sinon… »). Son premier délai n'est donc pas forcément celui de la vignette (ex. `r-dpv` : la vignette est un DPV simple → 24 h, alors que la phrase commence par « immédiatement si nuée de corps flottants »). Ordre de priorité dans le simulateur :
1. `treatment.delai` posé par l'auteur de la fiche (F et E le posent) ;
2. sinon la table `TRUTH` ci-dessous, relue vignette par vignette contre la phrase `refer` de la fiche elle-même ;
3. sinon la fiche est **exclue** de la garde (jamais de délai deviné).

| Fiche | Vignette (résumé) | Délai | Appui (phrase de la fiche, sources de FACTS.md) |
|---|---|---|---|
| c-secheresse | brûlures le soir, dysfonction meibomienne | suivi | « Suivi régulier sinon » (aucun ulcère ni amincissement) |
| c-bacterienne | lentilles la nuit, infiltrat de 3 mm | immediat | « Le jour même pour tout ulcère » |
| c-atypiques | eau du robinet, infiltrat en anneau | immediat | « Le jour même » |
| c-herpes | dendrite, pas de zona | 24h | « Dans les 24 h pour toute kératite herpétique » |
| c-keratocone | 15 ans, astigmatisme qui progresse | semaine | « Cette semaine pour un jeune qui progresse » (pas d'hydrops) |
| c-fuchs | flou le matin, œdème | semaine | « Cette semaine si œdème qui gêne la vision » |
| c-greffe | greffé, rougeur, photophobie, vision ↓ | immediat | « Le jour même pour tout greffé avec RSVP » |
| c-brulure | base dans l'œil il y a 10 min | immediat | irrigation puis référence immédiate |
| g-gpao, g-hto, g-gpn, g-fermeture, g-pigmentaire | sans symptôme aigu | suivi | « en quelques semaines » / « suivi régulier » |
| g-crise, g-neovasculaire, g-postop | œil rouge douloureux, PIO haute ou bulle infectée | immediat | « immédiatement » / « le jour même » |
| g-secondaires | PIO 34 sous stéroïde, œil calme | semaine | « cette semaine » |
| r-decollement, r-oacr, r-hta, r-endophtalmie | rideau ; perte indolore + DPAR ; TA 230/140 + papilles ; hypopyon après injection | immediat | AAO Summary Benchmarks 2023 ; AHA 2021 (OACR) |
| r-ovr | flammèches d'une branche, œil blanc | semaine | « dans la semaine » |
| r-dmla | métamorphopsies depuis 5 jours | semaine | « moins d'une semaine » |
| r-dpv | anneau de Weiss, éclairs, 6/6, ni nuée ni rideau | 24h | « sinon examen dilaté dans les 24 h » (Hollands, JAMA 2009) |
| p-leucocorie | pupille blanche sur photo | 24h | « dans les 24 h, examen au plus tard dans les 72 h » |
| p-strabisme, p-amblyopie, p-rop | strabisme constant ; écart de 2 lignes ; grand prématuré | semaine | « cette semaine » |
| p-conjonctivite-nn | pus abondant au 4e jour | immediat | gonocoque : perforation en 24–48 h (MSD ; SCP 2015) |
| o-cellulite | douleur aux mouvements des yeux, fièvre | immediat | signe orbitaire : « immédiatement, avec l'ORL » |
| o-chalazion | bosse depuis 3 semaines, vision normale | suivi | référer seulement s'il persiste après 4–6 semaines |
| u-oeil-rouge, u-vision-brutale, u-globe-ouvert, u-hematome-retrobulbaire, u-fracture-orbite, u-hyphema | lentilles + infiltrat ; OACR ; globe ouvert ; proptose + DPAR sous anticoagulant ; trappe de l'enfant ; hyphéma après une rondelle | immediat | `treatment.delai` posé (FACTS § I) |

Exclues (vignette ambiguë sur l'échelle à 4 niveaux) : `c-erosion` (« dans les 48 h si pas guéri »), `c-pterygion` (« plus tôt si l'axe visuel est menacé »), `g-pxf` (PIO 32 : « en quelques semaines » à confirmer), `r-diabete` (dépistage jamais fait, aucune phrase de délai pour ce cas). Elles entreront dès que leur auteur posera `treatment.delai`.

Règles de la garde : 8 patients par garde, au moins 2 qui ne relèvent pas de « immédiatement », jamais deux fois la même fiche, tirage au hasard à chaque « Nouvelle garde ». Correction : délai attendu + phrase `refer` de la fiche + lien vers son écran Décider. Une réponse plus lente que la vérité est comptée « référé trop tard » (le bilan final les liste) ; plus rapide = « trop tôt » (sans danger, mais encombre la garde).

À valider par un clinicien : les délais de c-secheresse, c-keratocone, g-pigmentaire et o-chalazion (relus contre la fiche, pas contre une source externe cette nuit).

## Premier geste (cas E seulement)
Après le délai, les 6 vignettes du module E posent une 2e question facultative : le premier geste (3 choix, ordre mélangé, explication). Bonnes réponses : retirer la lentille et la garder pour la culture ; centre d'AVC ; coque rigide sans pression, à jeun ; canthotomie et cantholyse inférieure ; TDM et chirurgien de l'orbite sans attendre ; coque, tête surélevée, PIO. Appuis : fiches u-* et FACTS § I. Pour u-oeil-rouge, la garde montre un schéma (œil rouge, tache blanche) au lieu de la photo de Voir (crise d'angle), pour que l'image corresponde à la vignette.
