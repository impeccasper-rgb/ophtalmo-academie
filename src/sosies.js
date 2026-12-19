/* ===== Sosies : two look-alike findings, the learner taps the one the question asks for, then reads the criterion that tells them apart =====
   Openly licensed catalogue images only (CC0, public domain, CC BY, CC BY-SA; no EyeRounds), no identifiable face, no child, pre-reveal copies
   without the authors' arrows (Photo.pre / Photo.unveil). Each criterion and action comes from the fiche it links to (docs: STATUS-opus, nuit 2).
   Reuses the one-at-a-time Runner (src/learn.js) and the credits (Photo.credit). The two images are buttons named « Image A » / « Image B ». */
'use strict';
var Sosies = (function () {
  var P = function (v) { return window.I18N ? I18N.pick(v) : (v && v.fr) || ''; };
  // a = the image the question asks for (sides drawn at random each round); act = the action, only when it differs between the two
  var PAIRS = [
    { id: 'paupiere', fiche: 'o-tumeurs-paupiere',
      q: { fr: 'Laquelle a une allure maligne ?', en: 'Which one looks malignant?' },
      a: { img: 'IMG3-104', lab: { fr: 'Carcinome basocellulaire', en: 'Basal cell carcinoma' } },
      b: { img: 'IMG3-094', lab: { fr: 'Chalazion', en: 'Chalazion' } },
      key: { fr: 'Allure maligne : nodule perlé à fins vaisseaux sur le bord libre, cils perdus ; chalazion : nodule ferme dans la paupière, bord libre et cils intacts.',
             en: 'Looks malignant: a pearly nodule with fine vessels on the lid margin, lost lashes; chalazion: a firm nodule in the lid, margin and lashes intact.' },
      act: { fr: 'Allure maligne : biopsie, référence dans les semaines qui suivent ; chalazion : chaleur et massage d’abord.',
             en: 'Looks malignant: biopsy, referral in the coming weeks; chalazion: warm compresses and massage first.' } },
    { id: 'papille', fiche: 'n-oedeme-papillaire',
      q: { fr: 'Lequel est un vrai œdème papillaire ?', en: 'Which one is true papilloedema?' },
      a: { img: 'IMG3-063', lab: { fr: 'Œdème papillaire (hypertension intracrânienne)', en: 'Papilloedema (raised intracranial pressure)' } },
      b: { img: 'IMG3-113', lab: { fr: 'Drusen papillaires : pseudo-œdème', en: 'Optic disc drusen: pseudo-oedema' } },
      key: { fr: 'Vrai œdème : bords effacés, vaisseaux voilés à la traversée du bord ; drusen : papille surélevée sans vaisseaux masqués, dépôts ronds à bords nets.',
             en: 'True oedema: blurred margins, vessels veiled where they cross the disc edge; drusen: an elevated disc without obscured vessels, round deposits with sharp edges.' },
      act: { fr: 'Vrai œdème : imagerie cérébrale immédiatement ; drusen possibles : les confirmer à l’échographie B.',
             en: 'True oedema: brain imaging immediately; possible drusen: confirm them on B-scan ultrasound.' } },
    { id: 'occlusion', fiche: 'r-oacr',
      q: { fr: 'Laquelle est une occlusion de l’artère centrale ?', en: 'Which one is a central retinal artery occlusion?' },
      a: { img: 'IMG3-029', lab: { fr: 'Occlusion de l’artère centrale', en: 'Central retinal artery occlusion' } },
      b: { img: 'IMG3-030', crop: 'left', lab: { fr: 'Occlusion de la veine centrale', en: 'Central retinal vein occlusion' } }, // composite: only its fundus half (left) is shown
      key: { fr: 'Artère : rétine blanche, œdémateuse, tache rouge cerise ; veine centrale : hémorragies dans les 4 quadrants, veines dilatées et tortueuses.',
             en: 'Artery: white, oedematous retina, cherry-red spot; central vein: haemorrhages in all 4 quadrants, dilated and tortuous veins.' },
      act: { fr: 'Artère : immédiatement, comme un AVC ; veine centrale : dans la semaine (le jour même si l’œil est rouge et douloureux avec une PIO haute).',
             en: 'Artery: immediately, like a stroke; central vein: within the week (the same day if the eye is red and painful with a high IOP).' } },
    { id: 'rouge', fiche: 'u-oeil-rouge',
      q: { fr: 'Laquelle est une hémorragie sous-conjonctivale ?', en: 'Which one is a subconjunctival haemorrhage?' },
      a: { img: 'IMG3-129', lab: { fr: 'Hémorragie sous-conjonctivale', en: 'Subconjunctival haemorrhage' } },
      b: { img: 'IMG3-088', lab: { fr: 'Épisclérite', en: 'Episcleritis' } },
      key: { fr: 'Hémorragie : nappe rouge vif, bien limitée, indolore, qui masque les vaisseaux ; épisclérite : vaisseaux dilatés dans un secteur, qu’on voit un à un, peu douloureuse.',
             en: 'Haemorrhage: a bright red, well-defined, painless sheet that hides the vessels; episcleritis: dilated vessels in one sector, each one visible, mildly painful.' } }
  ];
  var AB = ['A', 'B'];
  function ok(p) { var R = window.OPH_RESTRICTED || {}; return [p.a.img, p.b.img].every(function (id) { return D.cat(id) && !R[id] && !Photo.marked(id); }); }
  function pool() { return PAIRS.filter(ok); }
  function side(s, k) {
    var e = D.cat(s.img);
    return '<figure class="sos-side" style="margin:0"><button type="button" class="sos-pick" data-sos="' + k + '" aria-label="' + U.esc(t('sos.img', { l: AB[k] })) + '">' +
      '<img src="' + Photo.pre(s.img) + '"' + Photo.preAttr(s.img) + ' alt="" decoding="async"' + (s.crop === 'left' ? ' class="sos-crop"' : '') + '><span class="sos-n" aria-hidden="true">' + AB[k] + '</span><span class="sos-mark" aria-hidden="true"></span></button>' +
      '<figcaption><span class="sos-lab" hidden><b>' + AB[k] + '</b> · ' + U.esc(P(s.lab)) + '</span></figcaption></figure>';
  }
  function render(it, body, record, next) {
    var sides = it.flip ? [it.p.b, it.p.a] : [it.p.a, it.p.b], right = it.flip ? 1 : 0;
    // the credits of both images under the pair (each image keeps its licence line, adjacent to it)
    var cred = '<div class="sos-cred">' + sides.map(function (s, k) { return '<div><b>' + AB[k] + '</b> · ' + Photo.credit(D.cat(s.img), true).replace(/^<div class="credit">|<\/div>$/g, '') + '</div>'; }).join('') + '</div>';
    body.innerHTML = '<p class="sos-q" id="sos-q"><b>' + U.esc(P(it.p.q)) + '</b> <span class="small muted">' + t('sos.how') + '</span></p><div class="sos-pair" role="group" aria-labelledby="sos-q">' + sides.map(side).join('') + '</div>' + cred + '<div data-fb></div>';
    function pick(k) {
      if (body._done) return; body._done = true; var good = k === right;
      Photo.unveil(body);
      U.$$('.sos-side', body).forEach(function (f, j) { var b = U.$('.sos-pick', f); b.disabled = true; f.classList.add(j === right ? 'correct' : 'other'); if (j === k) f.classList.add('chosen'); if (j === k && !good) f.classList.add('wrong'); U.$('.sos-mark', f).textContent = j === right ? '\u2713' : (j === k ? '\u2717' : ''); });
      U.$$('.sos-lab', body).forEach(function (l) { l.hidden = false; });
      record(good, it.p.fiche);
      Store.p.games = Store.p.games || {}; var g = Store.p.games.sosies || { n: 0 }; g.n++; g.r = g.r || {}; g.r[it.p.id] = good ? 1 : 0; g.t = Date.now(); Store.p.games.sosies = g; Store.touch();
      // the verdict box stays short (its sticker never squeezes the criterion), the criterion and the action follow, in the same live region
      U.$('[data-fb]', body).innerHTML = '<div class="stack sos-fb" role="status"><div class="feedback ' + (good ? 'ok' : 'bad') + '"><div class="verdict">' + (good ? t('quiz.v.ok') : U.esc(t('sos.was', { l: AB[right] }))) + '</div></div>' +
        '<div class="sos-why"><p><b>' + t('sos.key') + '</b> ' + U.esc(P(it.p.key)) + '</p>' + (it.p.act ? '<p><b>' + t('sos.act') + '</b> ' + U.esc(P(it.p.act)) + '</p>' : '') +
        '<p class="small"><a href="#' + it.p.fiche + '/voir">' + U.esc(t('srs.open', { t: D.title(it.p.fiche) })) + '</a></p></div></div>' + nextBtn();
      var nb = U.$('[data-next]', body); if (nb) nb.focus({ preventScroll: true });
    }
    body._pick = pick;
    body.onclick = function (ev) {
      var b = ev.target.closest('[data-sos]'); if (b) { pick(+b.getAttribute('data-sos')); return; }
      if (ev.target.closest('[data-next]')) { body._done = false; next(); }
    };
  }
  function start(host, back) {
    // missed pairs come back first, then the new ones, then the ones already right
    var make = function () { var r = ((Store.p.games || {}).sosies || {}).r || {}, rank = function (p) { return r[p.id] === 0 ? 0 : r[p.id] == null ? 1 : 2; };
      return U.shuffle(pool()).sort(function (a, b) { return rank(a) - rank(b); }).map(function (p) { return { p: p, flip: Math.random() < .5 }; }); };
    var items = make(); if (!items.length) { host.innerHTML = '<div class="empty">' + t('sos.none') + '</div>'; return null; }
    Runner(host, items, { title: t('sos.h'), render: render, reload: make, back: back });
    // A / B (or 1 / 2) choose, as on the quiz
    var key = function (ev) {
      if (!document.body.contains(host) || /input|textarea|select/i.test((ev.target && ev.target.tagName) || '') || ev.ctrlKey || ev.metaKey || ev.altKey) return;
      var b = U.$('[data-body]', host), k = { a: 0, b: 1, '1': 0, '2': 1 }[String(ev.key).toLowerCase()];
      if (b && b._pick && k != null && !b._done) { ev.preventDefault(); b._pick(k); }
    };
    document.addEventListener('keydown', key);
    return function () { document.removeEventListener('keydown', key); };
  }
  if (typeof Views !== 'undefined') Views.sosies = {
    get title() { return t('sos.h'); },
    render: function () {
      return '<div class="page">' + crumbs([[t('nav.review'), 'reviser'], [t('sos.h'), null]]) + '<div class="phead"><div class="eyebrow">' + t('sos.eyebrow') + ' · <span class="tag plain">' + t('sos.proto') + '</span></div><h1>' + t('sos.h') + '</h1><p class="muted" style="max-width:62ch">' + t('sos.lead') + '</p></div><div data-sosies></div></div>';
    },
    after: function (host) { return start(U.$('[data-sosies]', host), 'reviser'); }
  };
  return { pairs: PAIRS, pool: pool, start: start };
})();
