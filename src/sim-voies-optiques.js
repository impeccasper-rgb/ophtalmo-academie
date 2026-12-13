/* ===== « Voies optiques » — visual pathway simulator (module F), route #sim-voies-optiques =====
   Mode « S'entraîner » (default, the one that makes the learner produce an answer): two visual fields are given,
   the learner taps where the lesion is, then reads a reasoned correction. The correction redraws the fields that HIS
   choice would give (the « explore » display), next to the given ones. Mode « Explorer »: tap a site, see its fields.
   Drawing: original SVG, superior view (patient's left on the left), fields shown as the patient sees them (Humphrey
   convention: left eye chart on the left, its temporal half on the left). Learner-paced: nothing moves by itself.
   Ground truth and sources: docs/sims/VOIES-VERITE.md. Loaded on demand (src/labo.js): no DOM access at file level. */
(function () {
  'use strict';
  var W = typeof window !== 'undefined' ? window : globalThis;
  W.OPH = W.OPH || {}; W.OPH.sims = W.OPH.sims || [];
  var ROUTE = 'sim-voies-optiques';
  W.OPH.sims.push({
    id: 'voies-optiques', route: ROUTE, module: 'F', fiches: ['n-champ-visuel', 'n-nevrite', 'n-noia'],
    title: { fr: 'Voies optiques : trouve la lésion', en: 'Visual pathways: find the lesion' },
    blurb: { fr: 'Deux champs visuels sont donnés : touche le site de la lésion, puis compare ce que ton choix donnerait.', en: 'Two visual fields are given: tap the site of the lesion, then compare what your choice would give.' },
    minutes: 4, order: 25,
    mount: function (el, opts) { return compactMount(el, opts || {}); }
  });

  var S = function (fr, en) { return W.I18N && I18N.lang === 'en' ? en : fr; };
  function esc(s) { return W.U && U.esc ? U.esc(s) : String(s == null ? '' : s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function n1(v) { return Math.round(v * 10) / 10; }

  /* ---------- ground truth (docs/sims/VOIES-VERITE.md) ----------
     Field coordinates: x > 0 = patient's right, y > 0 = up, for BOTH eyes. Ops: all | half R/L | quad R/L + S/I | central | spare (macula kept) | keep (wedge kept).
     Each site: its regions, canonical fields (variant 0), extra variants, name, why. 'g' = left, 'd' = right (patient's side). */
  var SITES = {
    'nerf-g': { k: 'nerf', side: 'g', v: [
      { og: [{ t: 'all' }], od: [], n: ['Cécité monoculaire gauche', 'Left monocular blindness'] },
      { og: [{ t: 'central' }], od: [], n: ['Scotome central gauche', 'Left central scotoma'] }] },
    'nerf-d': { k: 'nerf', side: 'd', v: [
      { og: [], od: [{ t: 'all' }], n: ['Cécité monoculaire droite', 'Right monocular blindness'] },
      { og: [], od: [{ t: 'central' }], n: ['Scotome central droit', 'Right central scotoma'] }] },
    'chiasma': { k: 'chiasma', side: '', v: [
      { og: [{ t: 'half', s: 'L' }], od: [{ t: 'half', s: 'R' }], n: ['Hémianopsie bitemporale', 'Bitemporal hemianopia'] },
      { og: [{ t: 'quad', s: 'L', q: 'S' }], od: [{ t: 'quad', s: 'R', q: 'S' }], n: ['Quadranopsie bitemporale supérieure', 'Superior bitemporal quadrantanopia'] }] },
    'bandelette-g': { k: 'bandelette', side: 'g', v: [
      { og: [{ t: 'half', s: 'R' }, { t: 'keep', a0: 12, a1: 40 }], od: [{ t: 'half', s: 'R' }], n: ['Hémianopsie homonyme droite incongruente', 'Incongruous right homonymous hemianopia'] }] },
    'bandelette-d': { k: 'bandelette', side: 'd', v: [
      { og: [{ t: 'half', s: 'L' }], od: [{ t: 'half', s: 'L' }, { t: 'keep', a0: 140, a1: 168 }], n: ['Hémianopsie homonyme gauche incongruente', 'Incongruous left homonymous hemianopia'] }] },
    'meyer-g': { k: 'meyer', side: 'g', v: [
      { og: [{ t: 'quad', s: 'R', q: 'S' }], od: [{ t: 'quad', s: 'R', q: 'S' }], n: ['Quadranopsie homonyme supérieure droite', 'Right superior homonymous quadrantanopia'] }] },
    'meyer-d': { k: 'meyer', side: 'd', v: [
      { og: [{ t: 'quad', s: 'L', q: 'S' }], od: [{ t: 'quad', s: 'L', q: 'S' }], n: ['Quadranopsie homonyme supérieure gauche', 'Left superior homonymous quadrantanopia'] }] },
    'parietal-g': { k: 'parietal', side: 'g', v: [
      { og: [{ t: 'quad', s: 'R', q: 'I' }], od: [{ t: 'quad', s: 'R', q: 'I' }], n: ['Quadranopsie homonyme inférieure droite', 'Right inferior homonymous quadrantanopia'] }] },
    'parietal-d': { k: 'parietal', side: 'd', v: [
      { og: [{ t: 'quad', s: 'L', q: 'I' }], od: [{ t: 'quad', s: 'L', q: 'I' }], n: ['Quadranopsie homonyme inférieure gauche', 'Left inferior homonymous quadrantanopia'] }] },
    'occipital-g': { k: 'occipital', side: 'g', v: [
      { og: [{ t: 'half', s: 'R' }, { t: 'spare' }], od: [{ t: 'half', s: 'R' }, { t: 'spare' }], n: ['Hémianopsie homonyme droite, macula épargnée', 'Right homonymous hemianopia, macular sparing'] }] },
    'occipital-d': { k: 'occipital', side: 'd', v: [
      { og: [{ t: 'half', s: 'L' }, { t: 'spare' }], od: [{ t: 'half', s: 'L' }, { t: 'spare' }], n: ['Hémianopsie homonyme gauche, macula épargnée', 'Left homonymous hemianopia, macular sparing'] }] }
  };
  // why each kind of site gives its fields (3 lines at most on the phone)
  var WHY = {
    nerf: ['Un seul œil atteint : la lésion est avant le chiasma, dans le nerf optique (névrite, NOIA, compression). DPAR du même côté.', 'Only one eye is affected: the lesion is in front of the chiasm, in the optic nerve (neuritis, AION, compression). RAPD on the same side.'],
    chiasma: ['Au chiasma croisent les fibres nasales, qui voient les champs temporaux. Un adénome hypophysaire les comprime par en dessous : le haut des champs temporaux part d’abord.', 'The nasal fibres, which see the temporal fields, cross at the chiasm. A pituitary adenoma presses on them from below: the upper temporal fields go first.'],
    bandelette: ['Derrière le chiasma, chaque bandelette porte la moitié opposée du champ des deux yeux ; ses fibres ne sont pas encore alignées, d’où des déficits différents d’un œil à l’autre.', 'Behind the chiasm, each optic tract carries the opposite half of the field of both eyes; its fibres are not yet aligned, hence defects that differ between the eyes.'],
    meyer: ['La boucle de Meyer, dans le lobe temporal, porte la rétine inférieure, qui voit le champ supérieur : « en haut, du côté opposé ».', 'Meyer’s loop, in the temporal lobe, carries the inferior retina, which sees the superior field: “up, on the opposite side”.'],
    parietal: ['Les radiations pariétales portent la rétine supérieure, qui voit le champ inférieur du côté opposé.', 'The parietal radiations carry the superior retina, which sees the inferior field on the opposite side.'],
    occipital: ['Au cortex occipital, les fibres des deux yeux sont alignées : déficits identiques. La macula, à double irrigation, est souvent épargnée (AVC de l’artère cérébrale postérieure).', 'In the occipital cortex, the fibres of both eyes are aligned: identical defects. The macula, with a dual blood supply, is often spared (posterior cerebral artery stroke).']
  };
  var NAME = { 'nerf-g': ['Nerf optique gauche', 'Left optic nerve'], 'nerf-d': ['Nerf optique droit', 'Right optic nerve'], chiasma: ['Chiasma optique', 'Optic chiasm'],
    'bandelette-g': ['Bandelette optique gauche', 'Left optic tract'], 'bandelette-d': ['Bandelette optique droite', 'Right optic tract'],
    'meyer-g': ['Boucle de Meyer gauche (lobe temporal)', 'Left Meyer’s loop (temporal lobe)'], 'meyer-d': ['Boucle de Meyer droite (lobe temporal)', 'Right Meyer’s loop (temporal lobe)'],
    'parietal-g': ['Radiations optiques pariétales gauches', 'Left parietal optic radiations'], 'parietal-d': ['Radiations optiques pariétales droites', 'Right parietal optic radiations'],
    'occipital-g': ['Cortex occipital gauche', 'Left occipital cortex'], 'occipital-d': ['Cortex occipital droit', 'Right occipital cortex'] };
  function L2(a) { return a ? S(a[0], a[1]) : ''; }
  var POST = { bandelette: 1, meyer: 1, parietal: 1, occipital: 1 };

  // reasoned hint for a wrong tap: the first rule that separates the chosen site from the true one
  function hint(pick, truth) {
    var p = SITES[pick], t = SITES[truth];
    if (t.k === 'nerf' && p.k === 'nerf') return S('L’œil qui ne voit plus est du côté de la lésion : avant le chiasma, le nerf optique ne porte qu’un œil.', 'The eye that no longer sees is on the side of the lesion: in front of the chiasm, the optic nerve carries one eye only.');
    if (t.k === 'nerf' && p.k !== 'nerf') return S('Un seul œil est atteint : une lésion au chiasma ou derrière toucherait les deux yeux.', 'Only one eye is affected: a lesion at the chiasm or behind it would affect both eyes.');
    if (t.k !== 'nerf' && p.k === 'nerf') return S('Les deux yeux sont atteints : une lésion d’un seul nerf optique ne touche qu’un œil.', 'Both eyes are affected: a lesion of one optic nerve affects only one eye.');
    if (t.k === 'chiasma') return S('Ce sont les deux moitiés temporales qui manquent, pas la même moitié des deux yeux : seules les fibres qui croisent au chiasma sont touchées.', 'It is the two temporal halves that are missing, not the same half in both eyes: only the fibres that cross at the chiasm are affected.');
    if (p.k === 'chiasma') return S('La même moitié du champ manque aux deux yeux (homonyme) : la lésion est derrière le chiasma.', 'The same half of the field is missing in both eyes (homonymous): the lesion is behind the chiasm.');
    if (p.side !== t.side) return S('Le champ droit est vu par l’hémisphère gauche, et inversement : la lésion est du côté opposé au déficit.', 'The right field is seen by the left hemisphere, and vice versa: the lesion is on the side opposite the defect.');
    if ((p.k === 'meyer' || p.k === 'parietal') || (t.k === 'meyer' || t.k === 'parietal')) return S('Champ supérieur : boucle de Meyer (lobe temporal). Champ inférieur : radiations pariétales. Hémichamp entier : bandelette ou cortex.', 'Superior field: Meyer’s loop (temporal lobe). Inferior field: parietal radiations. Whole hemifield: tract or cortex.');
    return S('Déficits identiques avec macula épargnée : cortex occipital. Déficits différents d’un œil à l’autre : bandelette optique.', 'Identical defects with macular sparing: occipital cortex. Defects that differ between the eyes: optic tract.');
  }

  /* ---------- drawing: superior view, viewBox 0 0 360 470 ---------- */
  var CH = { g: { cx: 92, cy: 70, r: 50 }, d: { cx: 268, cy: 70, r: 50 } };
  var A = 'var(--cobalt)', B = 'var(--hy)', INK = 'var(--ink)', I2 = 'var(--ink-2)', I3 = 'var(--ink-3)', SURF = 'var(--surface)', SUNK = 'var(--sunk)', PAPER = 'var(--chrome-ink)', EDGE = 'var(--edge)', FL = 'var(--fluo)', RED = 'var(--urgent)';
  // fibre paths: A = right hemifield (left temporal + right nasal retina → left hemisphere); B = left hemifield
  var PATHS = {
    ogT: 'M84,188 L164,236 L164,256 L118,300', ogN: 'M98,190 L174,236 L192,256 L242,300',
    odT: 'M276,188 L196,236 L196,256 L242,300', odN: 'M262,190 L186,236 L168,256 L118,300',
    meyG: 'M118,300 C88,282 52,290 54,330 C56,392 100,424 146,430', parG: 'M118,300 C118,346 126,392 150,426',
    meyD: 'M242,300 C272,282 308,290 306,330 C304,392 260,424 214,430', parD: 'M242,300 C242,346 234,392 210,426'
  };
  // tap targets: 44 px bands (CSS stroke-width) and 44 px discs at 360 px
  var HIT = {
    'nerf-g': { d: 'M96,198 L146,228' }, 'nerf-d': { d: 'M264,198 L214,228' }, chiasma: { c: [180, 246, 22] },
    'bandelette-g': { d: 'M150,272 L126,294' }, 'bandelette-d': { d: 'M210,272 L234,294' },
    'meyer-g': { d: 'M70,292 C52,304 52,360 66,396' }, 'meyer-d': { d: 'M290,292 C308,304 308,360 294,396' },
    'parietal-g': { d: 'M121,330 C123,360 128,386 136,404' }, 'parietal-d': { d: 'M239,330 C237,360 232,386 224,404' },
    'occipital-g': { c: [150, 438, 22] }, 'occipital-d': { c: [210, 438, 22] }
  };
  var uid = 0;
  function field(eye, ops, small) {
    var c = CH[eye], cx = c.cx, cy = c.cy, r = c.r, id = 'vo-clip' + (++uid), s = '';
    if (small) { cx = 0; cy = 0; r = 40; }
    var half = function (side) { return side === 'R' ? 'M' + cx + ',' + (cy - r) + ' A' + r + ',' + r + ' 0 0 1 ' + cx + ',' + (cy + r) + ' Z' : 'M' + cx + ',' + (cy - r) + ' A' + r + ',' + r + ' 0 0 0 ' + cx + ',' + (cy + r) + ' Z'; };
    var quad = function (side, q) { var sx = side === 'R' ? 1 : -1, sy = q === 'S' ? -1 : 1; return 'M' + cx + ',' + cy + ' L' + cx + ',' + (cy + sy * r) + ' A' + r + ',' + r + ' 0 0 ' + (sx * sy > 0 ? 0 : 1) + ' ' + (cx + sx * r) + ',' + cy + ' Z'; };
    var wedge = function (a0, a1, rr) { var p0 = [cx + rr * Math.cos(a0 * Math.PI / 180), cy - rr * Math.sin(a0 * Math.PI / 180)], p1 = [cx + rr * Math.cos(a1 * Math.PI / 180), cy - rr * Math.sin(a1 * Math.PI / 180)]; return 'M' + cx + ',' + cy + ' L' + n1(p0[0]) + ',' + n1(p0[1]) + ' A' + rr + ',' + rr + ' 0 0 0 ' + n1(p1[0]) + ',' + n1(p1[1]) + ' Z'; };
    s += '<defs><clipPath id="' + id + '"><circle cx="' + cx + '" cy="' + cy + '" r="' + r + '"/></clipPath></defs>';
    s += '<circle cx="' + cx + '" cy="' + cy + '" r="' + r + '" fill="' + PAPER + '" stroke="' + I3 + '" stroke-width="1.2"/><g clip-path="url(#' + id + ')">';
    var D = ' fill="' + EDGE + '" fill-opacity=".86"', K = ' fill="' + PAPER + '"';
    (ops || []).forEach(function (o) {
      if (o.t === 'all') s += '<rect x="' + (cx - r) + '" y="' + (cy - r) + '" width="' + 2 * r + '" height="' + 2 * r + '"' + D + '/>';
      else if (o.t === 'half') s += '<path d="' + half(o.s) + '"' + D + '/>';
      else if (o.t === 'quad') s += '<path d="' + quad(o.s, o.q) + '"' + D + '/>';
      else if (o.t === 'central') s += '<circle cx="' + cx + '" cy="' + cy + '" r="' + n1(r * 0.3) + '"' + D + '/>';
      else if (o.t === 'spare') s += '<circle cx="' + cx + '" cy="' + cy + '" r="' + n1(r * 0.16) + '"' + K + '/>';
      else if (o.t === 'keep') s += '<path d="' + wedge(o.a0, o.a1, r * 0.98) + '"' + K + '/>';
    });
    s += '</g><line x1="' + (cx - r) + '" y1="' + cy + '" x2="' + (cx + r) + '" y2="' + cy + '" stroke="' + EDGE + '" stroke-opacity=".35" stroke-dasharray="2 3"/><line x1="' + cx + '" y1="' + (cy - r) + '" x2="' + cx + '" y2="' + (cy + r) + '" stroke="' + EDGE + '" stroke-opacity=".35" stroke-dasharray="2 3"/>';
    var bx = cx + (eye === 'g' ? -1 : 1) * r * 0.3; // blind spot, temporal
    s += '<ellipse cx="' + n1(bx) + '" cy="' + n1(cy + r * 0.04) + '" rx="' + n1(r * 0.07) + '" ry="' + n1(r * 0.1) + '" fill="' + EDGE + '" fill-opacity=".86"/><circle cx="' + cx + '" cy="' + cy + '" r="2" fill="' + A + '"/>';
    return s;
  }
  function charts(fields, title) {
    var s = '';
    ['g', 'd'].forEach(function (e) { var c = CH[e]; s += field(e, fields[e === 'g' ? 'og' : 'od']) + '<text class="lbl-sm" x="' + c.cx + '" y="' + (c.cy - c.r - 6) + '" text-anchor="middle">' + esc(e === 'g' ? S('Œil gauche', 'Left eye') : S('Œil droit', 'Right eye')) + '</text>'; });
    if (title) s += '<text class="lbl-sm vo-tt" x="180" y="' + 74 + '" text-anchor="middle">' + esc(title) + '</text>';
    return s;
  }
  function anatomy() {
    var s = '', P = function (d, col, w, x) { return '<path d="' + d + '" fill="none" stroke="' + col + '" stroke-width="' + (w || 3) + '" stroke-linecap="round" stroke-linejoin="round"' + (x || '') + '/>'; };
    // brain outline (superior view), eyes, chiasm region
    s += '<path d="M180,196 C112,196 44,240 40,330 C38,400 98,462 180,462 C262,462 322,400 320,330 C316,240 248,196 180,196 Z" fill="' + SUNK + '" stroke="' + I3 + '" stroke-width="1" stroke-dasharray="3 4"/>';
    ['g', 'd'].forEach(function (e) { var x = e === 'g' ? 92 : 268; s += '<circle cx="' + x + '" cy="168" r="22" fill="' + SURF + '" stroke="' + I2 + '" stroke-width="1.4"/><path d="M' + (x - 9) + ',150 Q' + x + ',142 ' + (x + 9) + ',150" fill="none" stroke="' + I2 + '" stroke-width="1.4"/>'; });
    s += P(PATHS.ogT, A) + P(PATHS.odN, A) + P(PATHS.meyG, A, 2.6) + P(PATHS.parG, A, 2.6);
    s += P(PATHS.ogN, B) + P(PATHS.odT, B) + P(PATHS.meyD, B, 2.6) + P(PATHS.parD, B, 2.6);
    s += '<ellipse cx="118" cy="300" rx="9" ry="6" fill="' + SURF + '" stroke="' + I2 + '"/><ellipse cx="242" cy="300" rx="9" ry="6" fill="' + SURF + '" stroke="' + I2 + '"/>';
    s += '<path d="M126,440 Q150,452 174,440" fill="none" stroke="' + A + '" stroke-width="5" stroke-linecap="round"/><path d="M186,440 Q210,452 234,440" fill="none" stroke="' + B + '" stroke-width="5" stroke-linecap="round"/>';
    var T = function (x, y, t, a) { return '<text class="lbl-sm vo-lab" x="' + x + '" y="' + y + '" text-anchor="' + (a || 'start') + '">' + esc(t) + '</text>'; };
    s += T(14, 216, S('Nerf optique', 'Optic nerve')) + T(180, 284, S('Chiasma', 'Chiasm'), 'middle') + T(14, 292, S('Bandelette', 'Optic tract')) + T(180, 314, S('Corps genouillés', 'Lateral geniculates'), 'middle');
    s += T(90, 348, S('Boucle de', 'Meyer’s'), 'middle') + T(90, 360, S('Meyer', 'loop'), 'middle') + T(180, 366, S('Radiations', 'Parietal'), 'middle') + T(180, 378, S('pariétales', 'radiations'), 'middle') + T(180, 470, S('Cortex occipital', 'Occipital cortex'), 'middle');
    return s;
  }
  function hits(sel, truth, pick, reveal) {
    var s = '';
    Object.keys(HIT).forEach(function (k) {
      var h = HIT[k], cls = 'vo-hit' + (sel === k ? ' sel' : '') + (reveal && k === truth ? ' truth' : '') + (reveal && k === pick && pick !== truth ? ' wrong' : '');
      var shape = h.d ? '<path d="' + h.d + '"/>' : '<circle cx="' + h.c[0] + '" cy="' + h.c[1] + '" r="' + h.c[2] + '"/>';
      s += '<g class="' + cls + '" data-vo-site="' + k + '" role="button" tabindex="0" aria-label="' + esc(L2(NAME[k])) + '"' + (sel === k ? ' aria-pressed="true"' : '') + '>' + shape + '</g>';
    });
    return s;
  }
  function scene(o) {
    return '<svg class="vo-svg" viewBox="0 0 360 474" role="group" aria-label="' + esc(S('Voies visuelles vues d’en haut, champs visuels au-dessus des yeux', 'Visual pathways seen from above, visual fields above the eyes')) + '">' +
      charts(o.fields) + anatomy() + hits(o.sel, o.truth, o.pick, o.reveal) + '</svg>';
  }
  function mini(fields, cap) { // the fields a given site would produce (correction display)
    var s = '<svg viewBox="-46 -50 192 98" class="vo-mini" role="img" aria-label="' + esc(cap) + '"><g>' + field('g', fields.og, true) + '</g><g transform="translate(100,0)">' + field('d', fields.od, true) + '</g></svg>';
    return '<figure class="vo-minifig">' + s + '<figcaption class="small">' + esc(cap) + '</figcaption></figure>';
  }

  /* ---------- state ---------- */
  var st = null;
  function pickCase(prev) {
    var keys = Object.keys(SITES), list = [];
    keys.forEach(function (k) { SITES[k].v.forEach(function (_, i) { list.push([k, i]); }); });
    var c; do { c = list[Math.floor(Math.random() * list.length)]; } while (prev && list.length > 1 && c[0] === prev[0] && c[1] === prev[1]);
    return c;
  }
  function fresh() { st = { mode: 'train', c: pickCase(null), sel: null, done: false, n: 0, ok: 0, explore: null }; }
  function caseFields(c) { var v = SITES[c[0]].v[c[1]]; return { og: v.og, od: v.od }; }
  function body() {
    var h = '<div class="vo-seg seg" role="group" aria-label="' + esc(S('Mode', 'Mode')) + '">' +
      '<button type="button" data-vo="mode" data-m="train" aria-pressed="' + (st.mode === 'train') + '">' + esc(S('S’entraîner', 'Practise')) + '</button>' +
      '<button type="button" data-vo="mode" data-m="explore" aria-pressed="' + (st.mode === 'explore') + '">' + esc(S('Explorer', 'Explore')) + '</button></div>';
    if (st.mode === 'explore') {
      var e = st.explore, f = e ? { og: SITES[e].v[0].og, od: SITES[e].v[0].od } : { og: [], od: [] };
      h += '<p class="vo-q">' + esc(e ? L2(NAME[e]) + ' : ' + L2(SITES[e].v[0].n) : S('Touche un site sur le schéma : les deux champs se dessinent.', 'Tap a site on the diagram: both fields are drawn.')) + '</p>';
      h += scene({ fields: f, sel: e }) + (e ? '<p class="small vo-why">' + esc(L2(WHY[SITES[e].k])) + '</p>' : '');
      return h;
    }
    var c = st.c, truth = c[0], v = SITES[truth].v[c[1]], f = caseFields(c);
    h += '<div class="vo-head"><span class="eyebrow">' + esc(S('Cas', 'Case')) + ' ' + (st.done ? st.n : st.n + 1) + '</span><span class="mono vo-score">' + st.ok + '/' + st.n + '</span></div>';
    h += '<p class="vo-q"><b>' + esc(S('Où est la lésion ?', 'Where is the lesion?')) + '</b> ' + esc(S('Touche le site sur le schéma.', 'Tap the site on the diagram.')) + '</p>';
    h += scene({ fields: f, sel: st.sel, truth: truth, pick: st.sel, reveal: st.done });
    if (!st.done) {
      h += '<div class="row vo-row"><span class="small muted vo-pick">' + esc(st.sel ? L2(NAME[st.sel]) : S('Aucun site choisi', 'No site chosen')) + '</span>' +
        '<button type="button" class="btn primary" data-vo="check"' + (st.sel ? '' : ' disabled') + '>' + esc(S('Vérifier', 'Check')) + '</button></div>';
    } else {
      var ok = st.sel === truth;
      h += '<div class="vo-verdict ' + (ok ? 'ok' : 'no') + '" role="status" aria-live="polite">' + (ok ? '<span class="sticker">' + esc(S('Bien vu !', 'Nice catch!')) + '</span>' : '') +
        '<p><b>' + esc(L2(v.n)) + '</b> · ' + esc(L2(NAME[truth])) + '</p>' +
        '<p class="small">' + esc(ok ? L2(WHY[SITES[truth].k]) : hint(st.sel, truth)) + '</p>' +
        (ok ? '' : '<div class="vo-cmp">' + mini(f, S('Champs donnés', 'Given fields')) + mini({ og: SITES[st.sel].v[0].og, od: SITES[st.sel].v[0].od }, S('Ton choix donnerait', 'Your choice would give')) + '</div>') +
        '<div class="row vo-row">' + (SITES[truth].k === 'nerf' ? '<a class="btn ghost sm" href="#n-nevrite/voir">' + esc(S('Fiche névrite optique', 'Optic neuritis fiche')) + '</a>' : '') +
        '<button type="button" class="btn primary" data-vo="next">' + esc(S('Cas suivant', 'Next case')) + ' →</button></div></div>';
    }
    return h;
  }
  function render() {
    return '<div class="page vo-page"><h1 class="h2">' + esc(S('Voies optiques : trouve la lésion', 'Visual pathways: find the lesion')) + '</h1>' +
      '<p class="muted small">' + esc(S('Champs visuels vus par le patient ; schéma vu d’en haut, côté gauche du patient à gauche.', 'Visual fields as the patient sees them; diagram seen from above, patient’s left on the left.')) + '</p>' +
      '<div class="vo-body" data-vo-body>' + (st ? body() : '') + '</div></div>';
  }
  function save(ok) {
    try { if (W.Store && Store.p) { Store.p.inv = Store.p.inv || {}; Store.p.inv['vo-' + st.c[0] + '-' + st.c[1]] = { ok: ok ? 1 : 0, t: Date.now() }; if (Store.saveLocal) Store.saveLocal(); else if (Store.touch) Store.touch(); } } catch (e) { }
  }
  function mount(host) {
    var box = host.querySelector('[data-vo-body]'); if (!box) return function () { };
    var alive = true;
    var paint = function (focusSel) { if (!alive) return; box.innerHTML = body(); var el = focusSel && box.querySelector(focusSel); if (el && el.focus) { try { el.focus({ preventScroll: true }); } catch (e) { el.focus(); } } };
    if (!st) fresh(); paint();
    var choose = function (k) {
      if (st.mode === 'explore') { st.explore = k; paint('[data-vo-site="' + k + '"]'); return; }
      if (st.done) return; st.sel = k; paint('[data-vo="check"]');
    };
    var onClick = function (ev) {
      var t = ev.target, g = t.closest && t.closest('[data-vo-site]'); if (g) { choose(g.getAttribute('data-vo-site')); return; }
      var b = t.closest && t.closest('[data-vo]'); if (!b) return;
      var act = b.getAttribute('data-vo');
      if (act === 'mode') { st.mode = b.getAttribute('data-m'); paint(); }
      else if (act === 'check' && st.sel && !st.done) { st.done = true; st.n++; var ok = st.sel === st.c[0]; if (ok) st.ok++; save(ok); paint('[data-vo="next"]'); }
      else if (act === 'next') { st.c = pickCase(st.c); st.sel = null; st.done = false; paint(); try { host.scrollIntoView({ block: 'start', behavior: 'auto' }); } catch (e) { } }
    };
    var onKey = function (ev) { if (ev.key !== 'Enter' && ev.key !== ' ') return; var g = ev.target.closest && ev.target.closest('[data-vo-site]'); if (g) { ev.preventDefault(); choose(g.getAttribute('data-vo-site')); } };
    host.addEventListener('click', onClick); host.addEventListener('keydown', onKey);
    return function () { alive = false; host.removeEventListener('click', onClick); host.removeEventListener('keydown', onKey); };
  }
  /* ---------- compact mode (« Voir » of a fiche): one given case, tap the site, check, short reasoned verdict ---------- */
  function compactMount(el, opts) {
    var site = SITES[opts.cas] ? opts.cas : 'chiasma', v = SITES[site].v[0], f = { og: v.og, od: v.od }, cs = { sel: null, done: false }, alive = true;
    var paint = function (focusSel) {
      if (!alive) return;
      var h = '<div class="vo-compact"><p class="vo-q"><b>' + esc(S('Où est la lésion ?', 'Where is the lesion?')) + '</b> ' + esc(S('Touche le site, puis vérifie.', 'Tap the site, then check.')) + '</p>' +
        scene({ fields: f, sel: cs.sel, truth: site, pick: cs.sel, reveal: cs.done });
      if (!cs.done) h += '<div class="row vo-row"><span class="small muted vo-pick">' + esc(cs.sel ? L2(NAME[cs.sel]) : S('Aucun site choisi', 'No site chosen')) + '</span><button type="button" class="btn primary sm" data-vo="check"' + (cs.sel ? '' : ' disabled') + '>' + esc(S('Vérifier', 'Check')) + '</button></div>';
      else h += '<div class="vo-verdict ' + (cs.sel === site ? 'ok' : 'no') + '" role="status" aria-live="polite">' + (cs.sel === site ? '<span class="sticker">' + esc(S('Bien vu !', 'Nice catch!')) + '</span>' : '') +
        '<p><b>' + esc(L2(v.n)) + '</b> · ' + esc(L2(NAME[site])) + '</p>' + (cs.sel === site ? '' : '<p class="small">' + esc(hint(cs.sel, site)) + '</p>') +
        '<div class="row vo-row"><a class="btn ghost sm" href="#' + ROUTE + '">' + esc(S('Autres cas au Labo', 'More cases in the Lab')) + '</a><button type="button" class="btn ghost sm" data-vo="again">' + esc(S('Recommencer', 'Start again')) + '</button></div></div>';
      el.innerHTML = h + '</div>';
      var x = focusSel && el.querySelector(focusSel); if (x && x.focus) { try { x.focus({ preventScroll: true }); } catch (e) { } }
    };
    var onClick = function (ev) {
      var t = ev.target, g = t.closest && t.closest('[data-vo-site]');
      if (g) { if (!cs.done) { cs.sel = g.getAttribute('data-vo-site'); paint('[data-vo="check"]'); } return; }
      var b = t.closest && t.closest('[data-vo]'); if (!b) return;
      if (b.getAttribute('data-vo') === 'check' && cs.sel) { cs.done = true; paint(); }
      else if (b.getAttribute('data-vo') === 'again') { cs = { sel: null, done: false }; paint(); }
    };
    var onKey = function (ev) { if (ev.key !== 'Enter' && ev.key !== ' ') return; var g = ev.target.closest && ev.target.closest('[data-vo-site]'); if (g && !cs.done) { ev.preventDefault(); cs.sel = g.getAttribute('data-vo-site'); paint('[data-vo="check"]'); } };
    try { paint(); el.addEventListener('click', onClick); el.addEventListener('keydown', onKey); } catch (e) { }
    return function () { alive = false; el.removeEventListener('click', onClick); el.removeEventListener('keydown', onKey); };
  }

  if (typeof Views !== 'undefined') Views[ROUTE] = { get title() { return S('Voies optiques', 'Visual pathways'); }, render: render, after: function (host) { return mount(host); } };
  W.VoiesSim = { sites: SITES, hint: hint, route: ROUTE };
})();
