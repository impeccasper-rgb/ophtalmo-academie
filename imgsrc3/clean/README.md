# imgsrc3/clean — versions « avant la réponse »

Copies des images libres (CC BY / CC BY-SA uniquement) dont les annotations de l'auteur
(flèches, pointes de flèche, astérisques, étoiles, compas, étiquettes « Healthy / ROP »)
désignent la réponse d'un exercice.

- Produites par `tools/clean_marks.py` (masques par image, inpainting OpenCV), à partir de `imgsrc3/web/`.
- Servies en `img/q/<ID>.jpg` ; le catalogue marque ces images `pre: 1`.
- Affichées **avant** la réponse (Voir, cas en images, quiz, cartes « Révéler ») ; l'original
  avec les flèches revient **après** la réponse (`Photo.pre`, `Photo.unveil` dans `src/core.js`).
- La ligne de crédit le signale (« annotations d'origine retirées de la version affichée avant la réponse »).
- Les images EyeRounds (CC BY-NC-ND) ne sont jamais modifiées : celles dont les flèches donnent
  la réponse sont listées dans `Photo.MARKED` et ne servent plus de question (exemples commentés).

Pour régénérer : `python3 tools/clean_marks.py` (ou `python3 tools/clean_marks.py IMG3-057`).
