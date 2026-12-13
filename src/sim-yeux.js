/* ===== Le Labo · simulateurs d’examen des yeux (moteur « paire d’yeux », SVG, sans dépendance) =====
   Routes : #sim-pupilles (lampe alternée, anisocorie) et #sim-cover (test de l’écran, Hirschberg).
   Écran Voir des fiches : OPH.simYeux.mount(el, { sim, cas, compact: true }) → fonction de nettoyage (docs/nuit/CONTRAT-SIMS.md).
   Vérité de terrain et source de chaque paramètre : docs/sims/VERITE-YEUX.md.
   Conventions : l’examinateur fait face au patient, donc l’œil droit (OD) est à GAUCHE de l’écran.
   Unités : mm sur la scène, degrés pour le regard, Δ (dioptries prismatiques) pour les déviations.
   Aucun mouvement décoratif : chaque mouvement est la réponse physiologique à un geste de l’apprenant (STYLE-PEDAGO § 4). */
(function () {
  'use strict';
  var W = typeof window !== 'undefined' ? window : globalThis;   // the build reads OPH.sims in Node, without DOM
  if (W.__syLoaded) return;
  W.__syLoaded = true;
  var DEG = Math.PI / 180, EYE_X = 29.5, IRIS_R = 5.9, ROT_R = 10.2, HIRSCH = 7, PD_MM = 15;
  var VB = [-46, -15, 92, 38], uidN = 0;

  /* ---------- i18n (same pattern as bscan-sim: S(key, fr, en), keys collected in KEYS) ---------- */
  var KEYS = {};
  function lang() { return (W.I18N && W.I18N.lang) || 'fr'; }
  function S(key, fr, en) {
    KEYS['sy.' + key] = { fr: fr, en: en };
    var L = lang();
    try { var d = W.I18N && W.I18N.dict && W.I18N.dict[L]; if (d && d['sy.' + key] != null) return d['sy.' + key]; } catch (e) { }
    return L === 'en' ? en : fr;
  }
  function P(v) { return v == null ? '' : typeof v === 'string' ? v : (v[lang()] || v.fr); }
  function T2(fr, en) { return { fr: fr, en: en }; }
  function E(s) { return U.esc(s); }
  function clamp(v, a, b) { return Math.max(a, Math.min(b, v)); }
  function f2(x) { return (Math.round(x * 100) / 100).toString(); }
  function num(x, k) { var s = x.toFixed(k == null ? 1 : k); return lang() === 'en' ? s : s.replace('.', ','); }
  function eyeS(i) { return i ? S('og', 'OG', 'OS') : 'OD'; }
  function sideW(s, fem) { return { fr: s ? 'gauche' : (fem ? 'droite' : 'droit'), en: s ? 'left' : 'right' }; }
  function nasal(i) { return i ? -1 : 1; }   // screen sign of "nasal" for each eye (OD is on the left)
  function reduced() { return U.reduced(); }

  /* ---------- the face: one SVG, two eyes, a lamp, a cover ---------- */
  function lrng(seed) { var x = seed >>> 0 || 1; return function () { x ^= x << 13; x ^= x >>> 17; x ^= x << 5; return ((x >>> 0) % 1e9) / 1e9; }; }
  var TEX = (function () {
    var r = lrng(11), s = '';
    for (var k = 0; k < 32; k++) { var a = k / 32 * 2 * Math.PI + r() * .14, r0 = 2.3 + r() * .5, r1 = 4.3 + r() * 1.3; s += 'M' + f2(Math.cos(a) * r0) + ' ' + f2(Math.sin(a) * r0) + 'L' + f2(Math.cos(a) * r1) + ' ' + f2(Math.sin(a) * r1); }
    return '<path class="sy-tex" d="' + s + '"/>';
  })();
  /* lid margins in eye-local mm (+x = nasal, +y = down); u1 = MRD1 (margin above the pupil centre), u2 = MRD2 */
  function lidD(u1, u2) {
    var cu = u1 / 0.75, cl = u2 / 0.75, up = 'M-14 -0.6C-7 ' + f2(-cu) + ' 6 ' + f2(-cu) + ' 14 0.6';
    return { up: up, fis: up + 'C6 ' + f2(cl) + ' -7 ' + f2(cl) + ' -14 -0.6Z', lo: 'M-14 -0.6C-7 ' + f2(cl) + ' 6 ' + f2(cl) + ' 14 0.6' };
  }
  function faceSVG(uid) {
    var box = 'x="' + VB[0] + '" y="' + VB[1] + '" width="' + VB[2] + '" height="' + VB[3] + '"';
    var h = '<svg class="sy-face" viewBox="' + VB.join(' ') + '" data-face focusable="false" aria-hidden="true"><defs>' +
      '<radialGradient id="sy-ir' + uid + '" cx="0" cy="0" r="' + IRIS_R + '" gradientUnits="userSpaceOnUse"><stop offset=".25" class="sy-i2"/><stop offset="1" class="sy-i1"/></radialGradient>' +
      '<radialGradient id="sy-sc' + uid + '" cx="0" cy="0" r="15" gradientUnits="userSpaceOnUse"><stop offset=".4" class="sy-s1"/><stop offset="1" class="sy-s2"/></radialGradient>' +
      '<radialGradient id="sy-ho' + uid + '"><stop offset=".3" stop-color="#000"/><stop offset="1" stop-color="#000" stop-opacity="0"/></radialGradient>' +
      '<linearGradient id="sy-bm' + uid + '" x1="0" y1="1" x2="0" y2="0"><stop offset="0" class="sy-b1"/><stop offset="1" class="sy-b2"/></linearGradient>' +
      '<mask id="sy-mk' + uid + '" maskUnits="userSpaceOnUse" ' + box + '><rect ' + box + ' fill="#fff"/><ellipse data-hole cx="0" cy="0" rx="17" ry="13" fill="url(#sy-ho' + uid + ')" visibility="hidden"/></mask>' +
      '<clipPath id="sy-cl' + uid + '0"><path data-fis="0"/></clipPath><clipPath id="sy-cl' + uid + '1"><path data-fis="1"/></clipPath></defs>' +
      '<rect class="sy-skin" ' + box + '/><path class="sy-nose" d="M-6.5 -15C-3 -6 -3.2 8 -5.5 23M6.5 -15C3 -6 3.2 8 5.5 23"/>';
    for (var i = 0; i < 2; i++) {
      h += '<g transform="translate(' + (i ? EYE_X : -EYE_X) + ' 0) scale(' + (i ? -1 : 1) + ' 1)">' +
        '<path class="sy-crease" data-crease="' + i + '"/><path class="sy-brow" d="M-17 -12.4C-9 -15.6 5 -15.4 15.5 -11.6"/>' +
        '<g clip-path="url(#sy-cl' + uid + i + ')"><rect x="-15" y="-10" width="30" height="20" fill="url(#sy-sc' + uid + ')"/><ellipse class="sy-car" cx="12.7" cy="0.4" rx="1.5" ry="1.8"/>' +
        '<g data-iris="' + i + '"><circle r="' + IRIS_R + '" fill="url(#sy-ir' + uid + ')"/>' + TEX + '<circle class="sy-limb" r="5.72"/><circle class="sy-pup" data-pup="' + i + '" r="2"/></g>' +
        '<path class="sy-lsh" data-lsh="' + i + '"/><g data-refl="' + i + '" visibility="hidden"><circle class="sy-rg" r="1"/><circle class="sy-rf" r=".42"/></g></g>' +
        '<path class="sy-lash" data-lash="' + i + '"/><path class="sy-low" data-low="' + i + '"/>' +
        '<g data-epi="' + i + '" visibility="hidden"><path class="sy-epi" d="M9 -7.5C12.4 -4.6 11.6 -1.8 11.4 0.4C11.2 2.6 12 4.2 14.2 5.4L18 5.4L18 -7.5Z"/><path class="sy-epil" d="M9 -7.5C12.4 -4.6 11.6 -1.8 11.4 0.4C11.2 2.6 12 4.2 14.2 5.4"/></g></g>';
    }
    h += '<rect class="sy-night" data-night ' + box + ' mask="url(#sy-mk' + uid + ')" opacity="0"/>' +
      '<polygon class="sy-beam" data-beam fill="url(#sy-bm' + uid + ')" visibility="hidden"/>' +
      '<g data-lamp visibility="hidden"><rect class="sy-lamp" x="-1.7" y="13.4" width="3.4" height="11" rx="1.2"/><rect class="sy-lamp2" x="-2" y="12" width="4" height="2.2" rx=".7"/><circle class="sy-bulb" cy="12" r="1.15"/></g>' +
      '<g data-occ visibility="hidden"><rect class="sy-occ" x="-2.1" y="10" width="4.2" height="16" rx="1.6"/><circle class="sy-occ" r="12.4"/><circle class="sy-occ-hi" r="10.6"/></g>' +
      '<g data-ann></g>' +
      '<g class="sy-tagl"><rect x="-34" y="-14.2" width="9" height="4.4" rx="1.2"/><text x="-29.5" y="-10.9">' + E(eyeS(0)) + '</text><rect x="25" y="-14.2" width="9" height="4.4" rx="1.2"/><text x="29.5" y="-10.9">' + E(eyeS(1)) + '</text></g></svg>';
    return h;
  }
  function bindFace(host) {
    var svg = U.$('[data-face]', host), q = function (s) { return U.$(s, svg); };
    return {
      svg: svg, night: q('[data-night]'), hole: q('[data-hole]'), beam: q('[data-beam]'), lamp: q('[data-lamp]'), occ: q('[data-occ]'), ann: q('[data-ann]'),
      eyes: [0, 1].map(function (i) { var g = function (k) { return q('[data-' + k + '="' + i + '"]'); }; return { fis: g('fis'), iris: g('iris'), pup: g('pup'), lsh: g('lsh'), refl: g('refl'), lash: g('lash'), low: g('low'), epi: g('epi'), crease: g('crease') }; })
    };
  }
  function setA(el, k, v) { v = String(v); if (el.getAttribute(k) !== v) el.setAttribute(k, v); }
  function vis(el, on) { setA(el, 'visibility', on ? 'visible' : 'hidden'); }
  /* eye-local geometry of one eye: iris centre (mm), corneal reflex (mm) */
  function irisAt(e) { return { x: ROT_R * Math.sin(e.h * DEG), y: -ROT_R * Math.sin(e.v * DEG) }; }
  function reflexAt(e, kind) { var c = irisAt(e); return { x: c.x - e.h / HIRSCH + (kind === 'hirsch' ? 0.5 : 0), y: c.y + e.v / HIRSCH + (kind === 'lamp' ? 1.1 : 0) }; }
  function toScreen(i, p) { return { x: (i ? EYE_X : -EYE_X) + p.x * nasal(i), y: p.y }; }
  /* s.eyes[i] = { h, v (deg; +h nasal, +v up), d (pupil mm), u1, u2 (MRD1/2), epi, cat, crease }; s.night 0..1; s.lamp x|null; s.lit -1/0/1;
     s.occ x|null; s.occA opacity; s.covered -1/0/1; s.refl 'lamp'|'hirsch'|null */
  function drawFace(F, s) {
    for (var i = 0; i < 2; i++) {
      var e = s.eyes[i], R = F.eyes[i], c = irisAt(e), up = -c.y, L = lidD(e.u1 + 0.9 * up, e.u2 - 0.3 * up);
      setA(R.iris, 'transform', 'translate(' + f2(c.x) + ' ' + f2(c.y) + ') scale(' + Math.cos(e.h * DEG).toFixed(3) + ' ' + Math.cos(e.v * DEG).toFixed(3) + ')');
      setA(R.pup, 'r', (e.d / 2).toFixed(3)); R.pup.classList.toggle('cat', !!e.cat);
      setA(R.fis, 'd', L.fis); setA(R.lash, 'd', L.up); setA(R.lsh, 'd', L.up); setA(R.low, 'd', L.lo);
      var cr = -(e.crease || 10.3) / 0.75; setA(R.crease, 'd', 'M-13.6 -2.2C-7 ' + f2(cr) + ' 6 ' + f2(cr) + ' 13.4 -1.4');
      vis(R.epi, !!e.epi);
      var rk = s.refl === 'hirsch' ? (s.covered !== i ? 'hirsch' : null) : (s.refl === 'lamp' && s.lit === i ? 'lamp' : null);
      vis(R.refl, !!rk);
      if (rk) { var p = reflexAt(e, rk); setA(R.refl, 'transform', 'translate(' + f2(p.x) + ' ' + f2(p.y) + ')'); }
    }
    setA(F.night, 'opacity', (s.night || 0).toFixed(2));
    var lampOn = s.lamp != null;
    vis(F.lamp, lampOn); vis(F.beam, lampOn); vis(F.hole, lampOn && s.night > 0);
    if (lampOn) {
      var x = s.lamp; setA(F.lamp, 'transform', 'translate(' + f2(x) + ' 0)'); setA(F.hole, 'cx', f2(x));
      setA(F.beam, 'points', f2(x - 1) + ',12.2 ' + f2(x + 1) + ',12.2 ' + f2(x + 7.5) + ',-4 ' + f2(x - 7.5) + ',-4');
    }
    vis(F.occ, s.occ != null);
    if (s.occ != null) { setA(F.occ, 'transform', 'translate(' + f2(s.occ) + ' 0)'); setA(F.occ, 'opacity', s.occA == null ? 1 : s.occA); }
  }
  function svgPt(svg, ev) { var m = svg.getScreenCTM(); if (!m) return null; var p = svg.createSVGPoint(); p.x = ev.clientX; p.y = ev.clientY; p = p.matrixTransform(m.inverse()); return { x: p.x, y: p.y }; }
  function eyeAtX(x) { return Math.abs(x + EYE_X) < 10 ? 0 : Math.abs(x - EYE_X) < 10 ? 1 : -1; }

  /* ---------- annotations: the brand marker loop (motion.js) and arrows ---------- */
  function loopD(cx, cy, rx, ry, seed) {
    if (W.Motion && Motion.loop) return Motion.loop(cx, cy, rx, ry, seed);
    var d = '', n = 24; for (var k = 0; k <= n; k++) { var a = -2 + k / n * 7; d += (k ? 'L' : 'M') + f2(cx + Math.cos(a) * rx) + ' ' + f2(cy + Math.sin(a) * ry); } return d;
  }
  function annLoop(F, cx, cy, rx, ry, seed) {
    var g = F.ann, anim = !reduced();
    if (W.Motion && Motion.marker) { Motion.marker(g, loopD(cx, cy, rx, ry, seed || 3), '', 0.05, 0.7, anim); return; }
    g.insertAdjacentHTML('beforeend', '<path class="mo-path halo" d="' + loopD(cx, cy, rx, ry) + '"/><path class="mo-path" d="' + loopD(cx, cy, rx, ry) + '"/>');
  }
  function arrowD(x1, y1, x2, y2) {
    var a = Math.atan2(y2 - y1, x2 - x1), k = 1.6, b1 = a + 2.55, b2 = a - 2.55;
    return 'M' + f2(x1) + ' ' + f2(y1) + 'L' + f2(x2) + ' ' + f2(y2) + 'M' + f2(x2 + Math.cos(b1) * k) + ' ' + f2(y2 + Math.sin(b1) * k) + 'L' + f2(x2) + ' ' + f2(y2) + 'L' + f2(x2 + Math.cos(b2) * k) + ' ' + f2(y2 + Math.sin(b2) * k);
  }
  function annArrow(F, x1, y1, x2, y2, sign) { F.ann.insertAdjacentHTML('beforeend', '<path class="sy-arh" d="' + arrowD(x1, y1, x2, y2) + '"/><path class="sy-ar' + (sign ? ' sign' : '') + '" d="' + arrowD(x1, y1, x2, y2) + '"/>'); }
  /* movement arrow beside eye i: sx = screen direction (±1) of a horizontal move, sy = +1 for a downward move */
  function annMove(F, i, sx, sy, sign) { var ex = i ? EYE_X : -EYE_X; if (sx) annArrow(F, ex - sx * 3.2, 8.9, ex + sx * 3.2, 8.9, sign); /* under the eye: the OD/OG chips sit above it */ if (sy) { var x = ex - nasal(i) * 16.2; annArrow(F, x, -sy * 3.2, x, sy * 3.2, sign); } }
  function annTag(F, x, y, txt) { F.ann.insertAdjacentHTML('beforeend', '<g class="sy-stk" transform="translate(' + f2(x) + ' ' + f2(y) + ') rotate(-5)"><rect x="' + f2(-txt.length * 0.95 - 1.4) + '" y="-2.6" width="' + f2(txt.length * 1.9 + 2.8) + '" height="4.4" rx=".8"/><text y="0.75">' + E(txt) + '</text></g>'); }
  /* pupil arrows (reduced motion): outward = dilation, inward = constriction */
  function annPupil(F, i, e, delta) {
    if (Math.abs(delta) < 0.12) return;
    var c = toScreen(i, irisAt(e)), r = e.d / 2, out = delta > 0;
    [0, 90, 180, 270].forEach(function (a) { var ca = Math.cos((a + 45) * DEG), sa = Math.sin((a + 45) * DEG), r1 = r + (out ? 0.5 : 2.4), r2 = r + (out ? 2.4 : 0.5); F.ann.insertAdjacentHTML('beforeend', '<path class="sy-arh thin" d="' + arrowD(c.x + ca * r1, c.y + sa * r1, c.x + ca * r2, c.y + sa * r2) + '"/><path class="sy-ar thin" d="' + arrowD(c.x + ca * r1, c.y + sa * r1, c.x + ca * r2, c.y + sa * r2) + '"/>'); });
  }

  /* ---------- seeded cases ---------- */
  function pickW(list, w, r) { var tot = 0, i; for (i = 0; i < list.length; i++) tot += w[list[i]] || 1; var x = r() * tot; for (i = 0; i < list.length; i++) { x -= w[list[i]] || 1; if (x <= 0) return list[i]; } return list[list.length - 1]; }
  function sideOf(id) { return /-og$/.test(id) ? 1 : /-od$/.test(id) ? 0 : -1; }
  function newCode(prefix) { return prefix + (1 + Math.floor(Math.random() * 4094)).toString(16); }
  function rngOf(code) { return U.rng(U.hash('sy|' + code)); }
  function irisOf(r) { return ['brown', 'brown', 'blue', 'green'][Math.floor(r() * 4)]; }

  /* pupils. Model (docs/sims/VERITE-YEUX.md § P): pretectal drive = ambient + Σ afferent × light × (1 + onset transient);
     response R is log-linear in illuminance; both pupils receive the same drive (consensual reflex) after ~0.24 s;
     constriction fast (τ 0.2 s), redilation slow (τ 0.9 s); the onset transient fades over ~1.2 s (pupillary escape). */
  var P_IDS = { dpar: ['normal', 'dpar-od', 'dpar-og', 'bilateral', 'cataracte-od', 'cataracte-og'], aniso: ['horner-od', 'horner-og', 'iii-od', 'iii-og', 'adie-od', 'adie-og', 'pharmaco-od', 'pharmaco-og', 'physio'] };
  var P_W = { normal: 2, 'dpar-od': 3, 'dpar-og': 3, bilateral: 1.4, 'cataracte-od': 1, 'cataracte-og': 1, 'horner-od': 2, 'horner-og': 2, 'iii-od': 1.4, 'iii-og': 1.4, 'adie-od': 1.4, 'adie-og': 1.4, 'pharmaco-od': 1, 'pharmaco-og': 1, physio: 1.6 };
  var AMB = { dark: 0.012, lit: 0.6 }, LAT = 0.24, TAU_A = 1.2, DT = 1 / 60;
  function Rof(E) { return clamp((Math.log(E) / Math.LN10 + 2) / 2.5, 0, 1); }
  function pupilCase(id, r) {
    var s = sideOf(id), kind = id.replace(/-o[dg]$/, ''), mode = P_IDS.dpar.indexOf(id) >= 0 ? 'dpar' : 'aniso', sw = sideW(s), swf = sideW(s, true);
    var age = function (a, b) { return a + Math.floor(r() * (b - a + 1)); }, A;
    var c = { sim: 'pupilles', id: id, mode: mode, side: s, kind: kind, iris: irisOf(r), aff: [1, 1], par: [1, 1], nearG: [0.35, 0.35], tauN: [[0.5, 0.8], [0.5, 0.8]], dmin: [2.2, 2.2], tauC: [0.2, 0.2], tauD: [0.9, 0.9], off: [0, 0], u1: [4.3, 4.3], u2: [5.3, 5.3], gaze: [[0, 0], [0, 0]], cat: [0, 0] };
    if (kind === 'normal') { A = age(22, 60); c.stem = T2(A + ' ans. Céphalées de tension. Vision normale des deux yeux.', 'Age ' + A + '. Tension headaches. Normal vision in both eyes.'); c.next = T2('Suite : rien à faire pour les pupilles.', 'Next: nothing to do for the pupils.'); }
    else if (kind === 'dpar') {
      var v = Math.floor(r() * 3);
      if (v === 0) { A = age(20, 40); c.logU = [0.3, 0.6, 0.9][Math.floor(r() * 3)]; c.stem = T2(A + ' ans. Douleur en bougeant l’œil ' + sw.fr + ', vision délavée depuis 3 jours.', 'Age ' + A + '. Pain on moving the ' + sw.en + ' eye, washed-out vision for 3 days.'); c.next = T2('Suite : névrite optique probable : ophtalmologie dans les 24 h, pour confirmer et lancer l’IRM.', 'Next: likely optic neuritis: ophthalmology within 24 h, to confirm and order the MRI.'); }
      else if (v === 1) { A = age(56, 76); c.logU = [0.3, 0.6, 0.9][Math.floor(r() * 3)]; c.stem = T2(A + ' ans. Au réveil, le bas de la vue de l’œil ' + sw.fr + ' est voilé.', 'Age ' + A + '. On waking, the lower half of the ' + sw.en + ' eye’s vision is dim.'); c.next = T2('Suite : neuropathie optique ischémique : ophtalmologie immédiatement ; dès 50 ans, l’artérite (ACG) se traite avant d’atteindre l’autre œil.', 'Next: ischemic optic neuropathy: ophthalmology immediately; from age 50, giant cell arteritis must be treated before it reaches the other eye.'); }
      else { A = age(62, 82); c.logU = [0.9, 1.2, 1.5][Math.floor(r() * 3)]; c.stem = T2(A + ' ans. Perte de vision brutale et indolore de l’œil ' + sw.fr + ', il y a une heure.', 'Age ' + A + '. Sudden painless loss of vision in the ' + sw.en + ' eye an hour ago.'); c.next = T2('Suite : occlusion de l’artère centrale possible : immédiatement, comme un AVC.', 'Next: possible central retinal artery occlusion: immediately, like a stroke.'); }
      c.aff[s] = Math.pow(10, -c.logU);
    } else if (kind === 'cataracte') { A = age(64, 84); c.cat[s] = 1; c.stem = T2(A + ' ans. Vision embrouillée de l’œil ' + sw.fr + ' depuis des mois.', 'Age ' + A + '. Blurred vision in the ' + sw.en + ' eye for months.'); c.next = T2('Suite : cataracte : référence en ophtalmologie sans urgence (suivi régulier).', 'Next: cataract: non-urgent ophthalmology referral (regular follow-up).'); }
    else if (kind === 'bilateral') { A = age(40, 65); c.aff = [0.2, 0.18]; c.stem = T2(A + ' ans. La vision des deux yeux baisse lentement. Alcool, tabac, repas sautés.', 'Age ' + A + '. Vision slowly fading in both eyes. Alcohol, smoking, skipped meals.'); c.next = T2('Suite : neuropathie optique bilatérale possible : ophtalmologie dans les 24 h ; l’absence de DPAR ne rassure pas.', 'Next: possible bilateral optic neuropathy: ophthalmology within 24 h; the absence of an RAPD is not reassuring.'); }
    else if (kind === 'horner') {
      if (r() < 0.6) { A = age(34, 54); c.stem = T2(A + ' ans. Douleur au cou depuis un effort hier. Paupière ' + swf.fr + ' un peu tombante.', 'Age ' + A + '. Neck pain since lifting yesterday. ' + (s ? 'Left' : 'Right') + ' lid slightly droopy.'); c.next = T2('Suite : Horner douloureux = dissection carotidienne possible : à l’urgence immédiatement (angio-TDM ou angio-IRM).', 'Next: painful Horner = possible carotid dissection: emergency department immediately (CT or MR angiography).'); }
      else { A = age(56, 74); c.stem = T2(A + ' ans, fumeur. Toux depuis 2 mois. Paupière ' + swf.fr + ' un peu tombante.', 'Age ' + A + ', smoker. Cough for 2 months. ' + (s ? 'Left' : 'Right') + ' lid slightly droopy.'); c.next = T2('Suite : Horner indolore : cette semaine, imagerie de toute la voie sympathique, apex pulmonaire compris.', 'Next: painless Horner: this week, imaging of the whole sympathetic pathway, lung apex included.'); }
      c.horner = 1; c.tauD[s] = 3.2; c.u1[s] = 2.5; c.u2[s] = 4.3;
    } else if (kind === 'iii') { A = age(42, 70); c.stem = T2(A + ' ans. Céphalée brutale, la pire de sa vie. Vision double, paupière ' + swf.fr + ' fermée.', 'Age ' + A + '. Sudden headache, the worst ever. Double vision, ' + sw.en + ' lid closed.'); c.next = T2('Suite : III avec pupille atteinte : à l’urgence immédiatement, angio-TDM (anévrisme).', 'Next: third nerve palsy involving the pupil: emergency department immediately, CT angiography (aneurysm).'); c.par[s] = 0.04; c.nearG[s] = 0; c.u1[s] = -1.6; c.gaze[s] = [-18, -9]; c.iii = 1; }
    else if (kind === 'adie') { A = age(24, 44); c.stem = T2('Femme de ' + A + ' ans. A vu au miroir une pupille plus grande. Lecture floue de ce côté.', 'Woman aged ' + A + '. Noticed one larger pupil in the mirror. Blurred reading on that side.'); c.next = T2('Suite : bénin. Ophtalmologie sans urgence ; la pilocarpine diluée (0,1 %) la contracte.', 'Next: benign. Routine ophthalmology; dilute pilocarpine (0.1%) constricts it.'); c.par[s] = 0.1; c.tauC[s] = 1.2; c.nearG[s] = 0.72; c.tauN[s] = [2.6, 6]; c.adie = 1; }
    else if (kind === 'pharmaco') { A = age(22, 48); c.stem = T2(A + ' ans. Pupille ' + swf.fr + ' dilatée découverte ce matin. Se sent bien.', 'Age ' + A + '. ' + (s ? 'Left' : 'Right') + ' pupil found dilated this morning. Feels well.'); c.next = T2('Suite : demander ce qui a touché l’œil (timbre de scopolamine, aérosol). La pilocarpine 1 % ne la contracte pas.', 'Next: ask what touched the eye (scopolamine patch, inhaler). Pilocarpine 1% does not constrict it.'); c.par[s] = 0; c.nearG[s] = 0; c.pharm = 1; }
    else { A = age(18, 60); c.side = s = Math.floor(r() * 2); c.stem = T2(A + ' ans. Pupilles inégales remarquées sur une photo. Aucun symptôme.', 'Age ' + A + '. Unequal pupils noticed in a photo. No symptoms.'); c.next = T2('Suite : aucun examen de plus.', 'Next: no further tests.'); c.off[s] = 0.5 + r() * 0.3; }
    c.age = A; var dmax = clamp(7.4 - 0.035 * (A - 20), 5.4, 7.4); c.dmax = [dmax, dmax];
    if (c.horner) c.dmax[s] = Math.max(c.dmin[s] + 1.9, dmax - 1.8);
    if (c.iii) c.dmax[s] = dmax + 0.9; if (c.adie) c.dmax[s] = dmax + 0.4; if (c.pharm) c.dmax[s] = Math.max(dmax + 1.4, 7.8);
    return c;
  }
  function PupilModel(c) {
    var m = { t: 0, d: [0, 0], ad: [0, 0], N: [0, 0], buf: [], lit: -1, dark: c.mode === 'dpar', near: false, hist: [], lastH: -1 };
    m.target = function (i, R, N) { return c.dmin[i] + (c.dmax[i] - c.dmin[i]) * (1 - clamp(c.par[i] * R + c.nearG[i] * N, 0, 1)) + c.off[i]; };
    m.steady = function (i, dark) { return m.target(i, Rof(dark ? AMB.dark : AMB.lit), 0); };
    m.reset = function () { var R = Rof(m.dark ? AMB.dark : AMB.lit); m.buf = []; for (var k = 0; k < Math.round(LAT / DT); k++) m.buf.push(R); for (var i = 0; i < 2; i++) { m.d[i] = m.target(i, R, 0); m.ad[i] = 0; m.N[i] = 0; } m.hist = []; m.t = 0; m.lastH = -1; };
    m.step = function () {
      var Ei = m.dark ? AMB.dark : AMB.lit, i;
      for (i = 0; i < 2; i++) { var L = m.lit === i ? 1 : 0; m.ad[i] += (L - m.ad[i]) * DT / TAU_A; Ei += c.aff[i] * L * (1 + Math.max(0, L - m.ad[i])); }
      m.buf.push(Rof(Ei)); var R = m.buf.shift();
      for (i = 0; i < 2; i++) {
        var nt = m.near ? 1 : 0; m.N[i] += (nt - m.N[i]) * (1 - Math.exp(-DT / (nt > m.N[i] ? c.tauN[i][0] : c.tauN[i][1])));
        var tg = m.target(i, R, m.N[i]); m.d[i] += (tg - m.d[i]) * (1 - Math.exp(-DT / (tg < m.d[i] ? c.tauC[i] : c.tauD[i])));
      }
      m.t += DT;
      if (m.t - m.lastH >= 0.0499) { m.lastH = m.t; m.hist.push([m.t, m.d[0], m.d[1], m.lit]); if (m.hist.length > 1600) m.hist.shift(); }
    };
    m.run = function (sec) { var n = Math.round(sec / DT); for (var k = 0; k < n; k++) m.step(); };
    return m;
  }

  /* cover test. dev = (X_OD − X_OG, Y_OD − Y_OG) in degrees when fusion is suspended (Hering: versions move both eyes alike).
     Tropia: the fellow eye fixes; phoria: fusion keeps both straight until one eye is covered. Δ → deg: atan(Δ/100). */
  var C_IDS = ['orthophorie', 'esotropie-od', 'esotropie-og', 'exotropie-od', 'exotropie-og', 'hypertropie-od', 'hypertropie-og', 'esophorie', 'exophorie', 'pseudo-esotropie'];
  var C_W = { orthophorie: 1.2, 'esotropie-od': 1.4, 'esotropie-og': 1.4, 'exotropie-od': 1.2, 'exotropie-og': 1.2, 'hypertropie-od': 0.8, 'hypertropie-og': 0.8, esophorie: 1, exophorie: 1.2, 'pseudo-esotropie': 1.4 };
  var STEMS = [T2('Dépistage visuel de routine avant l’école.', 'Routine vision screening before school.'), T2('Les parents trouvent qu’un œil « part » sur les photos.', 'The parents think one eye “wanders” in photos.'), T2('Fatigue des yeux en fin de journée, surtout en lisant.', 'Tired eyes at the end of the day, mostly when reading.'), T2('Les parents trouvent que l’œil « rentre », surtout quand il regarde de côté.', 'The parents think the eye “turns in”, mostly when looking sideways.')];
  var ADULT = [STEMS[2], T2('Examen de la vue pour le permis de conduire.', 'Eye exam for a driver’s licence.'), T2('Maux de tête après une longue journée à l’écran.', 'Headaches after a long day at the screen.')];
  function coverCase(id, r) {
    var s = sideOf(id), kind = id.replace(/-o[dg]$/, ''), pick = function (a) { return a[Math.floor(r() * a.length)]; };
    var c = { sim: 'cover', id: id, kind: kind, side: s, iris: irisOf(r), tropia: /tropie/.test(kind), dev: { x: 0, y: 0 }, pd: 0, dir: '', epi: kind === 'pseudo-esotropie', pref: s >= 0 ? 1 - s : (r() < 0.5 ? 0 : 1) };
    var A = 3 + Math.floor(r() * 5), st = pick([STEMS[0], STEMS[1]]);
    if (kind === 'esotropie') { c.pd = pick([20, 25, 30, 35]); c.dir = 'eso'; st = pick([STEMS[1], STEMS[3]]); }
    else if (kind === 'exotropie') { c.pd = pick([20, 25, 30]); c.dir = 'exo'; st = STEMS[1]; }
    else if (kind === 'hypertropie') { c.pd = pick([8, 10, 12, 14]); c.dir = 'hyper'; A = 24 + Math.floor(r() * 30); st = T2('Vision double verticale depuis une chute à vélo.', 'Vertical double vision since a bike fall.'); }
    else if (kind === 'esophorie') { c.pd = pick([8, 10, 12]); c.dir = 'eso'; }
    else if (kind === 'exophorie') { c.pd = pick([8, 10, 12, 14]); c.dir = 'exo'; }
    else if (kind === 'pseudo-esotropie') { A = 1 + Math.floor(r() * 2); st = STEMS[3]; }
    if (kind === 'esophorie' || kind === 'exophorie' || kind === 'orthophorie') { if (r() < 0.5) { A = 16 + Math.floor(r() * 40); st = pick(ADULT); } }
    var th = Math.atan(c.pd / 100) / DEG;
    if (c.dir === 'eso') c.dev.x = th; else if (c.dir === 'exo') c.dev.x = -th; else if (c.dir === 'hyper') c.dev.y = s === 0 ? th : -th;
    c.age = A; c.stem = T2(A + ' ans. ' + st.fr, 'Age ' + A + '. ' + st.en);
    c.next = c.tropia ? (kind === 'hypertropie' ? T2('Suite : diplopie après un traumatisme (paralysie du IV ?) : ophtalmologie dans les 24 h.', 'Next: diplopia after trauma (fourth nerve palsy?): ophthalmology within 24 h.') : T2('Suite : référer en ophtalmologie cette semaine (strabisme constant) ; chercher une amblyopie.', 'Next: refer to ophthalmology this week (constant strabismus); look for amblyopia.'))
      : /phorie$/.test(kind) && kind !== 'orthophorie' ? T2('Suite : une phorie est fréquente ; référer seulement si elle donne des symptômes.', 'Next: a phoria is common; refer only if it causes symptoms.')
        : c.epi ? T2('Suite : rassurer, et revoir si le doute persiste : un vrai strabisme peut coexister.', 'Next: reassure, and recheck if doubt persists: a true strabismus can coexist.') : T2('Suite : rien à faire.', 'Next: nothing to do.');
    return c;
  }
  function CoverModel(c) {
    var m = { X: [0, 0], Y: [0, 0], mv: [[], []], q: [], occ: -1, fix: c.pref, fused: !c.tropia };
    m.desired = function () { var D = m.fused ? { x: 0, y: 0 } : c.dev; return m.fix === 0 ? [[0, 0], [-D.x, -D.y]] : [[D.x, D.y], [0, 0]]; };
    m.init = function () { var d = m.desired(); m.X = [d[0][0], d[1][0]]; m.Y = [d[0][1], d[1][1]]; m.mv = [[], []]; m.q = []; };
    m.end = function (i) { var x = m.X[i], y = m.Y[i]; m.mv[i].forEach(function (v) { x += v.dx; y += v.dy; }); return [x, y]; };
    m.pos = function (i, t) {
      var x = m.X[i], y = m.Y[i];
      for (var k = 0; k < m.mv[i].length; k++) { var v = m.mv[i][k], p = t < v.t0 ? 0 : v.kind === 's' ? (function (u) { u = clamp(u, 0, 1); return u * u * (3 - 2 * u); })((t - v.t0) / v.dur) : 1 - Math.exp(-(t - v.t0) / v.tau); x += v.dx * p; y += v.dy * p; if (t < v.t0 + (v.kind === 's' ? v.dur : 5 * v.tau)) break; }
      return [x, y];
    };
    m.commit = function (t) { for (var i = 0; i < 2; i++) { while (m.mv[i].length) { var v = m.mv[i][0]; if (t >= v.t0 + (v.kind === 's' ? v.dur : 5 * v.tau)) { m.X[i] += v.dx; m.Y[i] += v.dy; m.mv[i].shift(); } else break; } } };
    m.cover = function (occ, t) { if (occ === m.occ) return false; m.occ = occ; m.q.push({ at: t + 0.18, occ: occ }); return true; };
    m.apply = function (occ, t) {
      var nf = occ === -1 ? (c.tropia ? c.pref : m.fix) : 1 - occ, i;
      var cur = [m.pos(0, t), m.pos(1, t)];
      for (i = 0; i < 2; i++) { m.X[i] = cur[i][0]; m.Y[i] = cur[i][1]; m.mv[i] = []; }
      var off = [m.X[nf], m.Y[nf]], t1 = t;
      if (Math.abs(off[0]) + Math.abs(off[1]) > 0.3) { var amp = Math.sqrt(off[0] * off[0] + off[1] * off[1]), dur = 0.021 + 0.0022 * amp; for (i = 0; i < 2; i++) m.mv[i].push({ kind: 's', t0: t, dur: dur, dx: -off[0], dy: -off[1] }); t1 = t + dur; }
      m.fix = nf; m.fused = occ === -1 && !c.tropia;
      var d = m.desired(), o = 1 - nf, e = m.end(o), dx = d[o][0] - e[0], dy = d[o][1] - e[1];
      if (Math.abs(dx) + Math.abs(dy) > 0.2) m.mv[o].push({ kind: 'v', t0: t1, tau: m.fused ? 0.22 : 0.5, dx: dx, dy: dy });
    };
    m.tick = function (t) { while (m.q.length && m.q[0].at <= t) { var ev = m.q.shift(); m.apply(ev.occ, ev.at); } m.commit(t); };
    m.flush = function () { while (m.q.length) { var ev = m.q.shift(); m.apply(ev.occ, ev.at); } for (var i = 0; i < 2; i++) { var e = m.end(i); m.X[i] = e[0]; m.Y[i] = e[1]; m.mv[i] = []; } };
    m.busy = function () { return m.q.length || m.mv[0].length || m.mv[1].length; };
    return m;
  }

  /* ---------- meta (Labo cards) ---------- */
  var META = {
    pupilles: { id: 'pupilles', route: 'sim-pupilles', module: 'F', fiches: ['n-nevrite', 'n-horner', 'n-paralysies', 'u-vision-brutale'], minutes: 5, order: 20,
      title: T2('Lampe alternée et anisocorie', 'Swinging light and anisocoria'), blurb: T2('Balance la lampe, éteins la salle : trouve le DPAR et la pupille anormale.', 'Swing the light, dim the room: find the RAPD and the abnormal pupil.') },
    cover: { id: 'cover', route: 'sim-cover', module: 'G', fiches: ['p-strabisme', 'p-amblyopie'], minutes: 5, order: 21,
      title: T2('Test de l’écran et Hirschberg', 'Cover test and Hirschberg'), blurb: T2('Pose le cache, regarde l’autre œil : tropie ou phorie ?', 'Place the cover, watch the other eye: tropia or phoria?') }
  };

  function valBadge(txt) { var lab = S('val', 'À valider par un clinicien', 'To be validated by a clinician'); return '<details class="bs3-val"><summary aria-label="' + E(lab) + '" title="' + E(lab) + '">i</summary><span><b>' + E(lab) + '.</b> ' + E(txt) + '</span></details>'; }
  /* ---------- one simulator instance ---------- */
  function mount(el, opt) {
    opt = opt || {};
    if (el.__syStop) { try { el.__syStop(); } catch (e) { } }   // one simulator per element
    var sim = opt.sim === 'cover' ? 'cover' : 'pupilles', compact = !!opt.compact, uid = ++uidN, alive = true, raf = 0, last = 0, io = null, visible = true;
    var c, m, F, code, mode = 'dpar', ans = {}, answered = false, revealed = false, tally = { ok: 0, n: 0 }, tech = {}, drag = false, lastSay = '', sayT = 0, ffTimer = 0, reCheck = 0;
    var st = { lamp: null, occ: null, occA: 1, hirsch: false, lift: false, under: false };
    try {
      var q0 = /[?&]c=([dac][0-9a-f]{1,4})/.exec(location.hash || '');
      if (opt.cas) code = 'k' + opt.cas; else if (!compact && q0 && (sim === 'cover') === (q0[1][0] === 'c')) code = q0[1]; else code = null;
    } catch (e) { code = newCode(sim === 'cover' ? 'c' : 'd'); }

    function build(cd) {
      code = cd; var r = rngOf(cd), id;
      if (cd[0] === 'k') id = cd.slice(1);
      else if (sim === 'cover') id = pickW(C_IDS, C_W, r);
      else id = pickW(P_IDS[cd[0] === 'a' ? 'aniso' : 'dpar'], P_W, r);
      if (sim === 'cover') { if (C_IDS.indexOf(id) < 0) id = 'orthophorie'; c = coverCase(id, r); m = CoverModel(c); m.init(); }
      else { if (P_IDS.dpar.indexOf(id) < 0 && P_IDS.aniso.indexOf(id) < 0) id = 'normal'; c = pupilCase(id, r); mode = c.mode; m = PupilModel(c); m.reset(); }
      ans = {}; answered = false; revealed = false; st.lamp = null; st.occ = null; st.occA = 1; st.hirsch = false; st.lift = false; st.under = false; drag = false;
      tech = { segs: [], since: performance.now() / 1000, darkSw: true, room: { lit: false, dark: false }, near: false, lift: false, cov: [0, 0], held: false, alt: 0, unc: false, lastOcc: -1, occT: 0, offT: -10, hir: false };
      if (F) { F.ann.innerHTML = ''; F.svg.setAttribute('class', 'sy-face iris-' + c.iris); }
    }
    function eyesState(t) {
      var out = [];
      for (var i = 0; i < 2; i++) {
        var e = { h: 0, v: 0, d: 3.5, u1: 4.3, u2: 5.3, epi: false, cat: 0 };
        if (sim === 'pupilles') { e.d = m.d[i]; e.h = c.gaze[i][0]; e.v = c.gaze[i][1]; e.u1 = st.lift ? Math.max(c.u1[i], 4.6) : c.u1[i]; e.u2 = c.u2[i]; e.cat = c.cat[i]; }
        else { var p = m.pos(i, t); e.h = p[0] * nasal(i); e.v = p[1]; e.d = st.hirsch ? 3.2 : 4.4; e.epi = c.epi; }
        out.push(e);
      }
      return out;
    }
    function paint(t) {
      if (!F) return;
      var s = { eyes: eyesState(t), night: 0, lamp: null, lit: -1, occ: null, occA: st.occA, covered: -1, refl: null };
      if (sim === 'pupilles') { s.night = m.dark ? 0.64 : 0; s.lamp = st.lamp; s.lit = m.lit; s.refl = 'lamp'; }
      else { s.occ = st.occ; s.covered = m.occ; s.refl = st.hirsch ? 'hirsch' : null; }
      drawFace(F, s);
    }
    /* ----- animation loop: runs only while something moves (battery), never on its own ----- */
    function frame(now) {
      raf = 0; if (!alive) return;
      if (!el.isConnected) { dispose(); return; }
      var t = now / 1000, dt = clamp(t - (last || t), 0, 0.1); last = t;
      if (sim === 'pupilles') { var n = Math.round(dt / DT); for (var k = 0; k < n; k++) m.step(); }
      else m.tick(t);
      paint(t); hud(t);
      if (sim === 'pupilles' ? (t - sayT < 14 || drag) : (m.busy() || drag || (m.occ >= 0 && t - tech.occT < 12))) kick(); else last = 0;
    }
    function kick() { if (!alive) return; if (!visible || document.hidden) return; if (!raf) raf = requestAnimationFrame(frame); }
    function onVis() { if (!document.hidden) { last = 0; kick(); } }

    /* ----- gestures ----- */
    function gesture() {
      var now = performance.now() / 1000; sayT = now;
      if (reduced()) { ffwd(); return; }
      F.ann.innerHTML = '';
      clearTimeout(reCheck); var before = sim === 'pupilles' ? [m.d[0], m.d[1]] : null;
      if (before) reCheck = setTimeout(function () { if (alive) sr(describe(before)); }, 1100);
      last = 0; kick();
    }
    /* reduced motion: no animation. The model jumps forward, arrows and the trace show what moved. */
    function ffwd() {
      F.ann.innerHTML = '';
      if (sim === 'pupilles') {
        var b = [m.d[0], m.d[1]]; m.run(1.6); paint(0);
        var es = eyesState(0); annPupil(F, 0, es[0], m.d[0] - b[0]); annPupil(F, 1, es[1], m.d[1] - b[1]); trace(false); sr(describe(b));
      } else {
        var t = performance.now() / 1000, p0 = [m.pos(0, t), m.pos(1, t)]; m.flush(); paint(t + 10);
        for (var i = 0; i < 2; i++) { var dx = m.X[i] - p0[i][0], dy = m.Y[i] - p0[i][1]; if (Math.abs(dx) + Math.abs(dy) > 0.4 && m.occ !== i) annMove(F, i, Math.abs(dx) >= Math.abs(dy) ? (dx > 0 ? 1 : -1) : 0, Math.abs(dy) > Math.abs(dx) ? (dy > 0 ? -1 : 1) : 0, false); }
        sr(moveWords(p0));
      }
    }
    function describe(b) {
      var d0 = m.d[0] - b[0], d1 = m.d[1] - b[1], w = function (d) { return d > 0.12 ? S('dil', 'se dilate', 'dilates') : d < -0.12 ? S('con', 'se contracte', 'constricts') : S('sta', 'ne bouge presque pas', 'barely moves'); };
      return S('pd', 'Pupille droite', 'Right pupil') + ' ' + num(m.d[0]) + ' mm, ' + w(d0) + '. ' + S('pg', 'Pupille gauche', 'Left pupil') + ' ' + num(m.d[1]) + ' mm, ' + w(d1) + '.';
    }
    function moveWords(p0) {
      var out = [];
      for (var i = 0; i < 2; i++) { var dx = (m.X[i] - p0[i][0]) * nasal(i), dy = m.Y[i] - p0[i][1]; if (m.occ === i || Math.abs(dx) + Math.abs(dy) < 0.4) continue; out.push((i ? S('og.m', 'L’œil gauche', 'The left eye') : S('od.m', 'L’œil droit', 'The right eye')) + ' ' + (Math.abs(dy) > Math.abs(dx) ? (dy > 0 ? S('mv.up', 'monte', 'moves up') : S('mv.dn', 'descend', 'moves down')) : (dx > 0 ? S('mv.in', 'bouge vers le nez', 'moves toward the nose') : S('mv.out', 'bouge vers l’extérieur', 'moves outward'))) + '.'); }
      return out.length ? out.join(' ') : S('mv.none', 'Aucun œil visible ne bouge.', 'No visible eye moves.');
    }
    function sr(txt) { var x = U.$('[data-sr]', el); if (x) x.textContent = txt; }
    function lampTo(x) {
      var now = performance.now() / 1000; st.lamp = x == null ? null : clamp(x, -40, 40);
      var lit = x == null ? -1 : eyeAtX(x);
      if (lit !== m.lit) { tech.segs.push({ eye: m.lit, dur: now - tech.since, dark: m.dark }); tech.since = now; m.lit = lit; gesture(); }
      else { paint(now); hud(now); }
    }
    function coverTo(x, keep) {
      var now = performance.now() / 1000; st.occ = x == null ? null : clamp(x, -40, 40);
      var occ = x == null ? -1 : eyeAtX(x);
      if (!keep && occ === -1 && !drag) st.occ = null;
      if (occ !== m.occ) {
        var gap = now - tech.occT;
        if (m.occ >= 0) { if (gap >= 1.5) { tech.held = true; if (occ === -1) tech.unc = true; } }
        if (occ >= 0) { tech.cov[occ] = 1; if (tech.lastOcc >= 0 && tech.lastOcc !== occ && (m.occ === 1 - occ || now - tech.offT < 0.45)) tech.alt++; tech.lastOcc = occ; }
        else tech.offT = now;
        tech.occT = now; m.cover(occ, now); gesture();
      } else { paint(now); }
      st.under = false; st.occA = 1;
    }
    function onDown(ev) {
      var p = svgPt(F.svg, ev); if (!p) return; drag = true; try { F.svg.setPointerCapture(ev.pointerId); } catch (e) { }
      if (sim === 'pupilles') lampTo(p.x); else { var hit = eyeAtX(p.x); if (hit >= 0 && hit === m.occ && !ev.__drag) { drag = false; coverTo(null); return; } coverTo(p.x, true); }
      ev.preventDefault(); kick();
    }
    function onMove(ev) { if (!drag) return; var p = svgPt(F.svg, ev); if (!p) return; if (sim === 'pupilles') lampTo(p.x); else coverTo(p.x, true); ev.preventDefault(); }
    function onUp() { if (!drag) return; drag = false; if (sim === 'cover' && m.occ === -1) { st.occ = null; paint(performance.now() / 1000); } }
    function onKey(ev) {
      var k = ev.key, done = true;
      if (k === 'ArrowLeft') sim === 'pupilles' ? lampTo(-EYE_X) : coverTo(-EYE_X);
      else if (k === 'ArrowRight') sim === 'pupilles' ? lampTo(EYE_X) : coverTo(EYE_X);
      else if (k === 'ArrowDown' || k === 'Escape') sim === 'pupilles' ? lampTo(st.lamp == null ? null : 0) : coverTo(null);
      else done = false;
      if (done) ev.preventDefault();
    }

    /* ----- tools (exam gestures only: no settings panel) ----- */
    function tools() {
      var b = function (a, label, pressed, extra) { return '<button type="button" class="btn sm" data-a="' + a + '"' + (pressed != null ? ' aria-pressed="' + pressed + '"' : '') + (extra || '') + '>' + E(label) + '</button>'; }, h = '';
      if (sim === 'pupilles') {
        if (mode === 'dpar') h = b('lamp0', S('t.lod', 'Lampe OD', 'Light OD'), m.lit === 0) + b('lamp1', S('t.log', 'Lampe OG', 'Light OS'), m.lit === 1) + b('room', S('t.dark', 'Salle sombre', 'Dim room'), m.dark);
        else h = '<div class="seg sy-seg" role="group" aria-label="' + E(S('t.room', 'Éclairage de la salle', 'Room lighting')) + '">' + b('lit', S('t.lit2', 'Salle éclairée', 'Lit room'), !m.dark) + b('dark', S('t.dark2', 'Sombre', 'Dim'), m.dark) + '</div>' + b('near', S('t.near', 'De près', 'Near'), m.near) + b('lift', S('t.lift', 'Paupières levées', 'Lids lifted'), st.lift) + (st.lamp != null ? b('off', S('t.off', 'Lampe éteinte', 'Light off')) : '');
      } else {
        h = b('cov0', S('t.c0', 'Cache OD', 'Cover OD'), m.occ === 0) + b('cov1', S('t.c1', 'Cache OG', 'Cover OS'), m.occ === 1) + b('unc', S('t.unc', 'Découvrir', 'Uncover')) + b('hir', S('t.hir', 'Reflets', 'Reflexes'), st.hirsch, ' title="Hirschberg"');
      }
      if (compact) h += '<button type="button" class="btn sm sy-reveal" data-a="reveal">' + E(sim === 'cover' ? S('t.rev.c', 'Voir le signe', 'Show the sign') : S('t.rev', 'Voir le signe', 'Show the sign')) + '</button>';
      var x = U.$('[data-tools]', el); if (x) x.innerHTML = h;
    }
    function hud(t) {
      var x = U.$('[data-say]', el); if (!x) return; var txt;
      if (sim === 'pupilles') {
        if (m.lit >= 0) txt = (m.lit ? S('h.og', 'Lampe sur l’OG', 'Light on OS') : S('h.od', 'Lampe sur l’OD', 'Light on OD')) + ' · ' + num(Math.max(0, t - tech.since)) + ' s';
        else txt = st.lamp != null ? S('h.mid', 'Lampe entre les yeux', 'Light between the eyes') : (mode === 'dpar' ? S('h.go', 'Balance la lampe : 2 à 3 s par œil.', 'Swing the light: 2 to 3 s per eye.') : S('h.go2', 'Compare lumière, obscurité et près.', 'Compare light, dark and near.'));
        if (!m.dark && mode === 'dpar') txt += ' · ' + S('h.lit', 'salle éclairée', 'lit room');
      } else {
        txt = m.occ >= 0 ? (m.occ ? S('h.c1', 'OG couvert : regarde l’OD', 'OS covered: watch OD') : S('h.c0', 'OD couvert : regarde l’OG', 'OD covered: watch OS')) + ' · ' + num(Math.max(0, t - tech.occT)) + ' s' : S('h.cgo', 'Couvre un œil, regarde l’autre.', 'Cover one eye, watch the other.');
      }
      if (txt !== lastSay) { lastSay = txt; x.textContent = txt; }
    }

    /* ----- pupillogram: the learner’s own exam, for the reveal and for reduced motion ----- */
    function trace(show, marks) {
      var box = U.$('[data-trace]', el); if (!box) return;
      if (!show && !reduced()) { box.hidden = true; return; }
      var H = m.hist; if (H.length < 2) { box.hidden = true; return; }
      var t1 = H[H.length - 1][0], t0 = Math.max(H[0][0], t1 - 14), X = function (t) { return 8 + (t - t0) / Math.max(4, t1 - t0) * 82; }, Y = function (d) { return 19 - (d - 1.5) / 7 * 17; };
      var pts = [[], []], bars = '', run = null, mk = '';
      H.forEach(function (h) { if (h[0] < t0) return; pts[0].push(f2(X(h[0])) + ',' + f2(Y(h[1]))); pts[1].push(f2(X(h[0])) + ',' + f2(Y(h[2]))); });
      for (var k = 0; k < H.length; k++) { var h = H[k]; if (h[0] < t0) continue; if (!run || run.eye !== h[3]) { if (run && run.eye >= 0) bars += '<rect class="sy-tl' + run.eye + '" x="' + f2(X(run.a)) + '" y="21" width="' + f2(Math.max(0.6, X(h[0]) - X(run.a))) + '" height="1.8"/>'; run = { eye: h[3], a: h[0] }; if (marks && h[3] === marks.eye && k > 0) mk += '<rect class="sy-tmk" x="' + f2(X(h[0]) - 0.6) + '" y="1" width="5.5" height="19.5"/>'; } }
      if (run && run.eye >= 0) bars += '<rect class="sy-tl' + run.eye + '" x="' + f2(X(run.a)) + '" y="21" width="' + f2(Math.max(0.6, X(t1) - X(run.a))) + '" height="1.8"/>';
      box.innerHTML = '<svg viewBox="0 0 92 24" role="img" aria-label="' + E(S('tr.aria', 'Tracé du diamètre des pupilles pendant ton examen', 'Trace of pupil diameter during your exam')) + '">' + mk +
        '<path class="sy-tax" d="M8 2V20H90"/><text class="sy-tt" x="7" y="3.4" text-anchor="end">8</text><text class="sy-tt" x="7" y="19.6" text-anchor="end">2</text><text class="sy-tt" x="1" y="11.5">mm</text>' +
        '<polyline class="sy-t0" points="' + pts[0].join(' ') + '"/><polyline class="sy-t1" points="' + pts[1].join(' ') + '"/>' + bars + '</svg>' +
        '<p class="sy-tcap small"><span class="sy-k0">' + E(S('tr.od', 'OD : trait plein', 'OD: solid')) + '</span> · <span class="sy-k1">' + E(S('tr.og', 'OG : pointillé', 'OS: dashed')) + '</span> · ' + E(S('tr.bar', 'barres : œil éclairé', 'bars: lit eye')) + (marks ? ' · <mark>' + E(S('tr.mk', 'fluo : arrivée sur l’œil atteint', 'fluo: light reaches the affected eye')) + '</mark>' : '') + '</p>';
      box.hidden = false;
    }

    /* ----- answer: the learner writes the note in 2 or 3 taps ----- */
    function fields() {
      if (sim === 'cover') return [
        { k: 'type', l: S('q.type', 'Le test montre', 'The test shows'), o: [['none', S('o.none', 'Rien', 'Nothing')], ['tropie', S('o.tropie', 'Tropie', 'Tropia')], ['phorie', S('o.phorie', 'Phorie', 'Phoria')]] },
        { k: 'dir', l: S('q.dir', 'Sens', 'Direction'), o: [['eso', S('o.eso', 'Éso', 'Eso')], ['exo', S('o.exo', 'Exo', 'Exo')], ['hyper', S('o.hyper', 'Hyper', 'Hyper')]], off: ans.type === 'none' || !ans.type },
        { k: 'eye', l: S('q.eye', 'Œil dévié', 'Deviated eye'), o: [['0', 'OD'], ['1', eyeS(1)]], off: ans.type !== 'tropie' }];
      if (mode === 'dpar') return [{ k: 'dpar', l: S('q.dpar', 'DPAR', 'RAPD'), o: [['none', S('o.abs', 'Absent', 'None')], ['0', 'OD'], ['1', eyeS(1)]] }];
      return [{ k: 'eye', l: S('q.abn', 'Pupille anormale', 'Abnormal pupil'), o: [['0', 'OD'], ['1', eyeS(1)], ['none', S('o.nei', 'Aucune', 'Neither')]] },
        { k: 'cause', l: S('q.cause', 'Cause', 'Cause'), o: [['horner', 'Horner'], ['iii', S('o.iii', 'III', 'CN III')], ['adie', 'Adie'], ['pharmaco', S('o.pha', 'Pharmaco', 'Drug')], ['physio', S('o.phy', 'Physio', 'Physiologic')]] }];
    }
    function ready() { if (sim === 'cover') return ans.type === 'none' || (ans.type === 'phorie' && ans.dir) || (ans.type === 'tropie' && ans.dir && ans.eye != null); if (mode === 'dpar') return ans.dpar != null; return ans.eye != null && ans.cause; }
    function truth() {
      if (sim === 'cover') { var tp = c.tropia ? 'tropie' : (c.kind === 'esophorie' || c.kind === 'exophorie') ? 'phorie' : 'none'; return { type: tp, dir: tp === 'none' ? null : c.dir, eye: tp === 'tropie' ? String(c.side) : null }; }
      if (mode === 'dpar') return { dpar: c.kind === 'dpar' ? String(c.side) : 'none' };
      return { eye: c.kind === 'physio' ? 'none' : String(c.side), cause: c.kind };
    }
    function isRight() {
      var tr = truth();
      if (sim === 'cover') return ans.type === tr.type && (tr.type === 'none' || ans.dir === tr.dir) && (tr.type !== 'tropie' || ans.eye === tr.eye);
      if (mode === 'dpar') return ans.dpar === tr.dpar;
      return ans.eye === tr.eye && ans.cause === tr.cause;
    }
    function noteOf(a, isTruth) {
      var sd = function (v) { return v === '0' ? S('n.d', 'droit', 'right') : S('n.g', 'gauche', 'left'); };
      if (sim === 'cover') {
        if (a.type === 'none' || !a.type) return isTruth && c.epi ? S('n.pseudo', 'Orthotropie : pseudo-ésotropie (épicanthus)', 'Orthotropia: pseudoesotropia (epicanthus)') : S('n.ortho', 'Pas de déviation (orthophorie)', 'No deviation (orthophoria)');
        var dn = { eso: S('n.eso', 'Éso', 'Eso'), exo: S('n.exo', 'Exo', 'Exo'), hyper: S('n.hyp', 'Hyper', 'Hyper') }[a.dir] || '?';
        return dn + (a.type === 'tropie' ? S('n.tro', 'tropie', 'tropia') + ' ' + (a.eye === '0' ? 'OD' : a.eye === '1' ? eyeS(1) : '?') : S('n.pho', 'phorie', 'phoria')) + (isTruth && c.pd ? ', ≈ ' + c.pd + ' Δ' : '');
      }
      if (mode === 'dpar') { if (a.dpar === 'none') return S('n.nodpar', 'Pas de DPAR', 'No RAPD'); var g = isTruth ? ' (' + (c.logU >= 1.2 ? S('g3', 'sévère', 'severe') : c.logU >= 0.6 ? S('g2', 'modéré', 'moderate') : S('g1', 'léger', 'mild')) + ', ≈ ' + num(c.logU) + ' ' + S('logu', 'unité log', 'log unit') + ')' : ''; return S('n.dpar', 'DPAR', 'RAPD') + ' ' + sd(a.dpar) + g; }
      var cn = { horner: S('c.horner', 'Syndrome de Horner', 'Horner syndrome'), iii: S('c.iii', 'Paralysie du III', 'Third nerve palsy'), adie: S('c.adie', 'Pupille d’Adie', 'Adie pupil'), pharmaco: S('c.pharm', 'Mydriase pharmacologique', 'Pharmacologic mydriasis'), physio: S('c.physio', 'Anisocorie physiologique', 'Physiologic anisocoria') }[a.cause] || '?';
      return cn + (a.cause !== 'physio' && a.eye && a.eye !== 'none' ? ' ' + sd(a.eye) : '');
    }
    /* the decisive sign, in words, with the measured numbers of this case */
    function signText() {
      var sw = c.side >= 0 ? sideW(c.side) : null, D = function (i, dark) { return num(m.steady(i, dark)); };
      if (sim === 'pupilles') {
        if (c.kind === 'dpar') return T2('Quand la lampe arrive sur l’œil ' + sw.fr + ', les deux pupilles se dilatent au lieu de se contracter : ce nerf optique transmet moins de lumière.', 'When the light reaches the ' + sw.en + ' eye, both pupils dilate instead of constricting: that optic nerve carries less light.');
        if (c.kind === 'normal') return T2('Les deux pupilles se contractent autant, quel que soit l’œil éclairé. La légère redilatation sous la lampe est l’échappement normal, symétrique.', 'Both pupils constrict equally whichever eye is lit. The slight redilation under the light is normal escape, the same on both sides.');
        if (c.kind === 'cataracte') return T2('Réponse égale des deux côtés : une cataracte, même dense, ne donne pas de DPAR. Pupille grisâtre à ' + sw.fr.replace('droit', 'droite') + ' : le cristallin.', 'Equal response on both sides: a cataract, even dense, does not cause an RAPD. The greyish pupil on the ' + sw.en + ' is the lens.');
        if (c.kind === 'bilateral') return T2('Réflexes faibles mais égaux : la lampe alternée compare un œil à l’autre, donc une atteinte symétrique ne donne pas de DPAR.', 'Weak but equal reflexes: the swinging light compares one eye with the other, so a symmetric disease gives no RAPD.');
        var L = S('s.lum', 'Lumière', 'Light') + ' : OD ' + D(0, false) + ' / ' + eyeS(1) + ' ' + D(1, false) + ' mm · ' + S('s.obs', 'obscurité', 'dark') + ' : OD ' + D(0, true) + ' / ' + eyeS(1) + ' ' + D(1, true) + ' mm. ';
        if (c.kind === 'horner') return T2(L + 'Écart plus grand à l’obscurité : la petite pupille ne se dilate pas (et lentement). Ptosis léger, paupière inférieure remontée : Horner ' + sw.fr + '.', L + 'Larger difference in the dark: the small pupil fails to dilate (and does so slowly). Mild ptosis, raised lower lid: ' + sw.en + ' Horner.');
        if (c.kind === 'iii') return T2(L + 'Écart plus grand à la lumière : la grande pupille ne se contracte pas. Ptosis franc, œil en bas et en dehors : III ' + sw.fr + ' avec atteinte pupillaire.', L + 'Larger difference in light: the large pupil does not constrict. Complete ptosis, eye down and out: ' + sw.en + ' third nerve palsy involving the pupil.');
        if (c.kind === 'adie') return T2(L + 'Écart plus grand à la lumière. La grande pupille réagit à peine à la lumière mais se contracte lentement de près : dissociation lumière-près.', L + 'Larger difference in light. The large pupil barely reacts to light but slowly constricts at near: light-near dissociation.');
        if (c.kind === 'pharmaco') return T2(L + 'Grande pupille fixe : ni la lumière ni la vision de près ne la contractent. Pas de ptosis, regard normal.', L + 'Large fixed pupil: neither light nor near effort constricts it. No ptosis, normal eye position.');
        return T2(L + 'Même écart, moins de 1 mm, à la lumière et à l’obscurité ; réflexes normaux, pas de ptosis.', L + 'Same difference, under 1 mm, in light and dark; normal reflexes, no ptosis.');
      }
      var fixE = c.side >= 0 ? 1 - c.side : 0, mmv = c.pd / PD_MM, w = { eso: T2('vers l’extérieur', 'outward'), exo: T2('vers le nez', 'toward the nose'), hyper: T2('vers le bas', 'downward') }[c.dir];
      var hz = { eso: T2('en temporal', 'temporally'), exo: T2('en nasal', 'nasally'), hyper: T2('vers le bas', 'downward') }[c.dir];
      if (c.tropia) return T2('Cache sur l’œil ' + sideW(fixE).fr + ' : l’œil ' + sw.fr + ' bouge ' + w.fr + ' pour prendre la fixation. Reflet décalé ' + hz.fr + ' d’environ ' + num(mmv) + ' mm, soit ≈ ' + c.pd + ' Δ.', 'Cover the ' + sideW(fixE).en + ' eye: the ' + sw.en + ' eye moves ' + w.en + ' to take up fixation. Reflex shifted ' + hz.en + ' by about ' + num(mmv) + ' mm, about ' + c.pd + ' Δ.');
      if (c.kind === 'esophorie' || c.kind === 'exophorie') { var dd = c.dir === 'eso' ? T2('en dedans', 'inward') : T2('en dehors', 'outward'), back = c.dir === 'eso' ? T2('vers l’extérieur', 'outward') : T2('vers le nez', 'toward the nose'); return T2('L’œil découvert ne bouge jamais. Sous le cache, l’œil dévie ' + dd.fr + ', puis revient ' + back.fr + ' quand on le découvre : phorie. Reflets centrés.', 'The uncovered eye never moves. Under the cover, the eye drifts ' + dd.en + ', then returns ' + back.en + ' when uncovered: phoria. Centred reflexes.'); }
      if (c.epi) return T2('Les replis d’épicanthus cachent le blanc nasal : l’œil semble rentrer. Reflets centrés et symétriques, aucun mouvement à l’écran.', 'Epicanthal folds hide the nasal white: the eye seems to turn in. Centred, symmetric reflexes, no movement on cover testing.');
      return T2('Aucun mouvement, ni au cache ni au découvrement. Reflets centrés et symétriques.', 'No movement on covering or uncovering. Centred, symmetric reflexes.');
    }
    /* fluo marker on the scene where the sign is */
    function showSign() {
      revealed = true; F.ann.innerHTML = ''; var t = performance.now() / 1000;
      if (sim === 'pupilles') {
        if (mode === 'aniso') { m.dark = c.kind === 'horner' || c.kind === 'physio'; m.near = false; st.lift = !!c.iii; st.lamp = null; m.lit = -1; if (reduced()) m.run(8); else { gesture(); } F.ann.innerHTML = ''; paint(t); }
        var es = eyesState(t), tg = c.side >= 0 && c.kind !== 'cataracte' && c.kind !== 'normal' && c.kind !== 'bilateral' ? [c.side] : [0, 1];
        if (c.kind === 'physio') tg = [c.side];
        tg.forEach(function (i) { var p = toScreen(i, irisAt(es[i])); annLoop(F, p.x, p.y, c.iii || c.horner ? 9.5 : 7.4, c.iii || c.horner ? 8.6 : 6.6, 5 + i); });
        if (c.kind === 'dpar') annTag(F, c.side ? EYE_X - 20 : -EYE_X + 20, -10.2, S('tag.dil', 'se dilatent !', 'dilate!'));
        trace(mode === 'dpar', c.kind === 'dpar' ? { eye: c.side } : null); tools();
      } else {
        st.hirsch = true; var e;
        if (c.tropia) { coverTo(null); m.flush(); e = toScreen(c.side, irisAt({ h: m.X[c.side] * nasal(c.side), v: m.Y[c.side] })); annLoop(F, e.x, e.y, 8.4, 7.4, 7); if (c.dir === 'hyper') annMove(F, c.side, 0, 1, true); else annMove(F, c.side, (c.dir === 'eso' ? -1 : 1) * nasal(c.side), 0, true); }
        else if (c.kind === 'esophorie' || c.kind === 'exophorie') { var ce = 1 - c.pref; coverTo(ce ? EYE_X : -EYE_X); m.flush(); st.occA = 0.3; st.under = true; e = toScreen(ce, irisAt({ h: m.X[ce] * nasal(ce), v: 0 })); annLoop(F, e.x, e.y, 8.4, 7.4, 8); annMove(F, ce, (c.dir === 'eso' ? -1 : 1) * nasal(ce), 0, true); annTag(F, ce ? EYE_X : -EYE_X, 14.2, S('tag.under', 'sous le cache', 'under the cover')); }
        else { coverTo(null); m.flush(); [0, 1].forEach(function (i) { var p = toScreen(i, reflexAt({ h: 0, v: 0 }, 'hirsch')); annLoop(F, p.x, p.y, 3.2, 3, 9 + i); }); if (c.epi) annTag(F, -EYE_X + 13, 8.6, S('tag.epi', 'épicanthus', 'epicanthus')); }
        paint(t + 10); tools();
      }
      var cap = U.$('[data-signcap]', el); if (cap) { cap.hidden = false; cap.textContent = P(signText()); }
    }
    function techTags() {
      var out = [], tag = function (ok, txt) { out.push('<span class="tag plain' + (ok ? ' ok' : '') + '">' + E((ok ? '✓ ' : '○ ') + txt) + '</span>'); };
      if (sim === 'pupilles' && mode === 'dpar') {
        var segs = tech.segs.concat([{ eye: m.lit, dur: performance.now() / 1000 - tech.since, dark: m.dark }]), lit = segs.filter(function (s) { return s.eye >= 0; }), sw = 0, prev = -1, gaps = [], i;
        for (i = 0; i < segs.length; i++) { if (segs[i].eye >= 0) { if (prev >= 0 && segs[i].eye !== prev) sw++; prev = segs[i].eye; } else if (i > 0 && i < segs.length - 1) gaps.push(segs[i].dur); }
        var mid = lit.slice(1, -1).map(function (s) { return s.dur; }).sort(function (a, b) { return a - b; }), med = mid.length ? mid[Math.floor(mid.length / 2)] : 0;
        var per = [0, 1].map(function (e) { var d = lit.slice(0, -1).filter(function (x) { return x.eye === e; }).map(function (x) { return x.dur; }); return d.length ? d.reduce(function (a, b) { return a + b; }, 0) / d.length : 0; });
        tag(sw >= 3, S('k.sw', 'au moins 3 passages', 'at least 3 swings')); tag(per[0] > 0 && per[1] > 0 && per[0] / per[1] < 1.6 && per[1] / per[0] < 1.6, S('k.eq', 'même durée sur chaque œil', 'same time on each eye')); tag(med >= 1.5 && med <= 4.5, S('k.dw', '2 à 3 s par œil', '2 to 3 s per eye')); tag(gaps.length > 0 && Math.max.apply(null, gaps) <= 0.6 || (sw >= 1 && !gaps.length), S('k.fast', 'passage rapide', 'quick crossing')); tag(lit.length > 0 && lit.every(function (s) { return s.dark; }), S('k.dark', 'salle sombre', 'dim room'));
      } else if (sim === 'pupilles') { tag(tech.room.lit && tech.room.dark, S('k.ld', 'lumière et obscurité comparées', 'light and dark compared')); tag(tech.near, S('k.near', 'vision de près testée', 'near response tested')); if (c.iii) tag(tech.lift, S('k.lift', 'paupière soulevée', 'lid lifted')); }
      else { tag(tech.cov[0] && tech.cov[1], S('k.both', 'chaque œil couvert', 'each eye covered')); tag(tech.held, S('k.held', 'cache tenu 2 s', 'cover held 2 s')); tag(tech.alt >= 2, S('k.alt', 'test alterné', 'alternate cover')); tag(tech.hir, S('k.hir', 'reflets regardés', 'reflexes checked')); }
      return out.join(' ');
    }
    function card() {
      var x = U.$('[data-case]', el); if (!x) return; var h, mt = sim === 'pupilles' ? (mode === 'dpar' ? S('m.dpar', 'Lampe alternée', 'Swinging light') : S('m.aniso', 'Anisocorie', 'Anisocoria')) : S('m.cover', 'Test de l’écran', 'Cover test');
      var tl = tally.n ? '<span class="tag plain mono" title="' + E(S('tally', 'Bonnes réponses', 'Correct answers')) + '">' + tally.ok + ' / ' + tally.n + '</span>' : '';
      if (sim === 'pupilles') h = '<div class="run-head"><div class="seg sy-seg sy-mode" role="group" aria-label="' + E(S('m.aria', 'Type de cas', 'Case type')) + '"><button type="button" data-mode="d" aria-pressed="' + (mode === 'dpar') + '">' + E(S('m.dpar', 'Lampe alternée', 'Swinging light')) + '</button><button type="button" data-mode="a" aria-pressed="' + (mode === 'aniso') + '">' + E(S('m.aniso', 'Anisocorie', 'Anisocoria')) + '</button></div>' + tl + '</div>';
      else h = '<div class="run-head"><span class="eyebrow">' + E(S('case', 'Cas', 'Case')) + ' · ' + E(mt) + '</span>' + tl + '</div>';
      h += '<p class="sy-stem">' + E(P(c.stem)) + '</p>';
      if (!answered) {
        h += '<div class="sy-form" role="group" aria-label="' + E(S('q.aria', 'Ta conclusion', 'Your conclusion')) + '">' +
          fields().map(function (f) { return '<div class="sy-frow' + (f.off ? ' off' : '') + '"><span class="sy-fk">' + E(f.l) + '</span><div class="seg sy-seg" role="group" aria-label="' + E(f.l) + '">' + f.o.map(function (o) { return '<button type="button" data-f="' + f.k + '" data-v="' + o[0] + '" aria-pressed="' + (ans[f.k] === o[0]) + '"' + (f.off ? ' disabled' : '') + '>' + E(o[1]) + '</button>'; }).join('') + '</div></div>'; }).join('') +
          '<button type="button" class="btn primary sy-go" data-a="check"' + (ready() ? '' : ' disabled') + '>' + E(S('q.check', 'Comparer à la note attendue', 'Compare with the expected note')) + '</button></div>';
      } else {
        var ok = isRight();
        h += '<div class="feedback ' + (ok ? 'ok' : 'bad') + '" role="status"><div class="verdict">' + E(ok ? S('v.ok', 'Bien vu !', 'Nice catch!') : S('v.no', 'Pas tout à fait', 'Not quite')) + '</div>' +
          '<p class="small sy-notes"><span>' + E(S('v.mine', 'Ta note :', 'Your note:')) + ' <b>' + E(noteOf(ans)) + '</b></span><span>' + E(S('v.exp', 'Note attendue :', 'Expected note:')) + ' <b>' + E(noteOf(truth(), true)) + '</b></span></p></div>' +
          '<div class="callout sy-rev"><div class="eyebrow">' + E(S('v.sign', 'Signe décisif', 'Decisive sign')) + '</div><p>' + E(P(signText())) + '</p><p class="small">' + E(P(c.next)) + '</p>' + (sim === 'cover' && c.tropia ? valBadge(S('val.hir', 'La règle 1 mm ≈ 15 Δ est celle de l’enseignement ; les mesures publiées donnent plutôt 19 à 22 Δ par mm : elle sous-estime la déviation.', 'The 1 mm ≈ 15 Δ rule is the teaching rule; published measurements give about 19 to 22 Δ per mm, so it underestimates the deviation.')) : '') + '</div>' +
          '<p class="small sy-gest">' + E(S('v.gest', 'Tes gestes :', 'Your moves:')) + ' ' + techTags() + '</p>' +
          '<div class="sy-end"><button type="button" class="btn primary" data-a="next">' + E(S('v.next', 'Cas suivant', 'Next case')) + '</button><a class="btn sm" href="#' + META[sim].route + '?c=' + code + '">' + E(S('v.link', 'Lien de ce cas', 'Link to this case')) + '</a></div>';
      }
      x.innerHTML = h;
    }
    function check() {
      if (!ready() || answered) return; answered = true; var ok = isRight(); tally.n++; if (ok) tally.ok++;
      try { if (W.Store && Store.p) { (Store.p.inv = Store.p.inv || {})['sy-' + sim + '-' + c.id] = { ok: ok ? 1 : 0, t: Date.now() }; Store.touch(); } } catch (e) { }
      showSign(); card();
      var nb = U.$('[data-a="next"]', el); if (nb) nb.focus({ preventScroll: true });
      try { var cb = U.$('[data-case]', el).getBoundingClientRect(); if (cb.top > W.innerHeight - 120) U.$('.sy-stage', el).scrollIntoView({ block: 'start', behavior: 'auto' }); } catch (e) { }
    }
    function hard(cd) { if (sim !== 'pupilles' || cd[0] !== 'd') return false; var r = rngOf(cd), id = pickW(P_IDS.dpar, P_W, r); if (!/^dpar/.test(id)) return false; var x = pupilCase(id, r); return x.iris === 'brown' && x.logU <= 0.3; }
    function fresh(pre) { var cd = newCode(pre); for (var k = 0; k < 24 && tally.n < 4 && hard(cd); k++) cd = newCode(pre); return cd; }
    function next(cd) {
      build(cd || fresh(sim === 'cover' ? 'c' : (mode === 'aniso' ? 'a' : 'd'))); trace(false); paint(performance.now() / 1000); tools(); card(); hud(0); sr('');
      var cap = U.$('[data-signcap]', el); if (cap) cap.hidden = true;
      if (reduced()) trace(false);
    }
    function onClick(ev) {
      var b = ev.target.closest('button,[data-a]'); if (!b || !el.contains(b)) return;
      var a = b.getAttribute('data-a'), now = performance.now() / 1000;
      if (b.hasAttribute('data-f')) { if (answered) return; ans[b.getAttribute('data-f')] = b.getAttribute('data-v'); if (sim === 'pupilles' && ans.cause === 'physio' && b.getAttribute('data-f') === 'cause') ans.eye = 'none'; if (sim === 'cover' && ans.type !== 'tropie') delete ans.eye; if (sim === 'cover' && ans.type === 'none') delete ans.dir; card(); var nb = U.$('[data-f="' + b.getAttribute('data-f') + '"][data-v="' + b.getAttribute('data-v') + '"]', el); if (nb) nb.focus({ preventScroll: true }); return; }
      if (b.hasAttribute('data-mode')) { var md = b.getAttribute('data-mode'); if ((md === 'a') !== (mode === 'aniso')) next(fresh(md)); return; }
      if (a === 'check') { check(); return; }
      if (a === 'next') { next(); return; }
      if (a === 'reveal') { if (revealed) { revealed = false; F.ann.innerHTML = ''; st.occA = 1; st.under = false; trace(false); var cp = U.$('[data-signcap]', el); if (cp) cp.hidden = true; paint(now); tools(); } else showSign(); return; }
      if (a === 'lamp0') lampTo(m.lit === 0 ? 0 : -EYE_X);
      else if (a === 'lamp1') lampTo(m.lit === 1 ? 0 : EYE_X);
      else if (a === 'off') lampTo(null);
      else if (a === 'room' || a === 'lit' || a === 'dark') { m.dark = a === 'room' ? !m.dark : a === 'dark'; tech.room[m.dark ? 'dark' : 'lit'] = true; if (m.lit >= 0) { tech.segs.push({ eye: m.lit, dur: now - tech.since, dark: !m.dark }); tech.since = now; } gesture(); }
      else if (a === 'near') { m.near = !m.near; if (m.near) tech.near = true; gesture(); }
      else if (a === 'lift') { st.lift = !st.lift; if (st.lift) tech.lift = true; paint(now); }
      else if (a === 'cov0') coverTo(-EYE_X);
      else if (a === 'cov1') coverTo(EYE_X);
      else if (a === 'unc') coverTo(null);
      else if (a === 'hir') { st.hirsch = !st.hirsch; if (st.hirsch) tech.hir = true; paint(now); }
      else return;
      tools();
    }
    function dispose() {
      if (!alive) return; alive = false; cancelAnimationFrame(raf); clearTimeout(reCheck); clearTimeout(ffTimer); el.removeEventListener('click', onClick); if (el.__syStop === dispose) el.__syStop = null;
      document.removeEventListener('visibilitychange', onVis);
      try { if (io) io.disconnect(); } catch (e) { }
      if (W.__sy && W.__sy.el === el) W.__sy = null;
    }

    /* ----- shell ----- */
    try {
      build(code || fresh(sim === 'cover' ? 'c' : 'd'));
      el.classList.add('sy', 'sy-' + sim); if (compact) el.classList.add('sy-compact');
      el.innerHTML = '<div class="sy-main"><figure class="sy-stage"><div class="sy-face-wrap" data-stage tabindex="0" role="application" aria-label="' + E(sim === 'pupilles' ? S('st.p', 'Visage du patient. Glisse ou touche pour placer la lampe. Flèches gauche et droite : lampe sur l’œil droit ou gauche.', 'Patient’s face. Drag or tap to place the light. Left and right arrows: light on the right or left eye.') : S('st.c', 'Visage du patient. Touche un œil pour le couvrir, retouche pour découvrir. Flèches : cache sur l’œil droit ou gauche ; Échap : découvrir.', 'Patient’s face. Tap an eye to cover it, tap again to uncover. Arrows: cover the right or left eye; Escape: uncover.')) + '">' + faceSVG(uid) + '</div>' +
        '<figcaption class="small"><span data-say aria-hidden="true"></span><span class="sy-sim">' + E(S('simu', 'Simulation', 'Simulation')) + '</span></figcaption></figure>' +
        '<div class="sy-trace" data-trace hidden></div><div class="sy-tools" data-tools></div>' + (compact ? '<p class="sy-signcap small" data-signcap hidden></p>' : '') + '<p class="sr-only" aria-live="polite" data-sr></p></div>' +
        (compact ? '' : '<section class="card sy-case" data-case aria-live="polite"></section>');
      F = bindFace(el); F.svg.setAttribute('class', 'sy-face iris-' + c.iris);
      var stg = U.$('[data-stage]', el);
      stg.addEventListener('pointerdown', onDown); stg.addEventListener('pointermove', onMove); stg.addEventListener('pointerup', onUp); stg.addEventListener('pointercancel', onUp); stg.addEventListener('keydown', onKey);
      el.addEventListener('click', onClick); document.addEventListener('visibilitychange', onVis);
      if ('IntersectionObserver' in W) { io = new IntersectionObserver(function (es) { visible = es[es.length - 1].isIntersecting; if (visible) { last = 0; kick(); } }); io.observe(stg); }
      paint(performance.now() / 1000); tools(); card(); hud(0);
      el.__syStop = dispose;
      W.__sy = { el: el, sim: sim, ready: true, code: function () { return code; }, kase: function () { return c; }, model: function () { return m; }, truth: truth, right: isRight, act: function (a) { var b = U.$('[data-a="' + a + '"]', el); if (b) b.click(); }, answer: function (o) { ans = o; card(); check(); }, next: next, tech: function () { return tech; } };
    } catch (e) {
      alive = false; try { console.error('sim-yeux', e); } catch (x) { }
      el.innerHTML = '<div class="callout amber small">' + E(S('fail', 'Ce simulateur n’a pas pu démarrer ici.', 'This simulator could not start here.')) + '</div>';
    }
    return dispose;
  }

  /* ---------- pages (Le Labo) ---------- */
  function page(sim) {
    var meta = META[sim];
    var lead = function () { return sim === 'pupilles' ? S('lead.p', 'Fais l’examen, écris ta conclusion, compare-la à la note attendue.', 'Do the exam, write your conclusion, compare it with the expected note.') : S('lead.c', 'Couvre, découvre, alterne : le mouvement de l’œil te donne la réponse.', 'Cover, uncover, alternate: the eye movement gives you the answer.'); };
    return {
      get title() { return P(meta.title); },
      render: function () { var cr = typeof W.crumbs === 'function' ? W.crumbs([[S('labo', 'Le Labo', 'The Lab'), 'labo'], [P(meta.title), null]]) : ''; return '<div class="page sy-page">' + cr + '<div class="phead"><div class="eyebrow">' + E(S('eyebrow', 'Le Labo · simulateur', 'The Lab · simulator')) + '</div><h1>' + E(P(meta.title)) + '</h1><p class="muted sy-lead">' + E(lead()) + '</p></div><div data-sy="' + sim + '"></div></div>'; },
      after: function (host) { var x = U.$('[data-sy]', host); return x ? mount(x, { sim: sim }) : null; }
    };
  }
  var OPHG = W.OPH = W.OPH || {};
  OPHG.sims = OPHG.sims || [];
  ['pupilles', 'cover'].forEach(function (k) {
    var mt = META[k];
    if (!OPHG.sims.some(function (x) { return x.id === mt.id; })) OPHG.sims.push({ id: mt.id, route: mt.route, module: mt.module, fiches: mt.fiches, title: mt.title, blurb: mt.blurb, minutes: mt.minutes, order: mt.order, mount: function (el, o) { o = o || {}; return mount(el, { sim: k, cas: o.cas, compact: o.compact }); } });
    if (typeof Views !== 'undefined') Views[mt.route] = page(k);
  });
  OPHG.simYeux = { engine: { faceSVG: faceSVG, bindFace: bindFace, drawFace: drawFace, irisAt: irisAt, reflexAt: reflexAt, toScreen: toScreen, nasal: nasal, svgPt: svgPt, eyeAtX: eyeAtX, annLoop: annLoop, annArrow: annArrow, annMove: annMove, annTag: annTag, EYE_X: EYE_X, ROT_R: ROT_R, HIRSCH: HIRSCH, nextUid: function () { return ++uidN; } }, mount: mount, keys: KEYS, ids: { pupilles: P_IDS.dpar.concat(P_IDS.aniso), cover: C_IDS }, pupilCase: pupilCase, coverCase: coverCase, PupilModel: PupilModel, CoverModel: CoverModel, meta: META };
})();
