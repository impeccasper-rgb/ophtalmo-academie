/* ===== Neuro-ophthalmology mechanism figures (module F) — drawn SVG, learner-paced, same registry and look as src/figures-retine.js =====
   Registry: OPH.mech[ficheId] = { steps: [{ svg, label }] } — rendered and stepped by Mech.html / Mech.go (figures-mech.js).
   Palette: identity tokens (cobalt, ink, paper/surface/sunk); semantic red only for blood; fluo = the decisive element of each step.
   Original schematics, labelled « Schéma » by Mech.html. Kits: nerve (optic nerve + sheath, sagittal), disc (fundus en face),
   field (simplified visual field chart, patient's view), eyes (front view: gaze, lids, pupils) — the last one is also the static
   fallback of the « Voir » screen when the pupil simulator (OPH.simYeux) is not loaded. */
(function () {
  'use strict';
  var W = typeof window !== 'undefined' ? window : globalThis;
  W.OPH = W.OPH || {}; W.OPH.mech = W.OPH.mech || {};
  function fx0(s) { return W.fx ? W.fx(s) : s; }
  function addEN(map) { try { if (W.I18N && I18N.fx) Object.keys(map).forEach(function (k) { if (I18N.fx[k] == null) I18N.fx[k] = map[k]; }); } catch (e) { } }

  addEN({ 'Gaine du nerf': 'Nerve sheath', 'LCR': 'CSF', 'Crâne': 'Skull', 'Lame criblée': 'Lamina cribrosa', 'Globe': 'Globe', 'Papille (de face)': 'Disc (en face)',
    'Champ visuel': 'Visual field', 'Tache aveugle': 'Blind spot', 'Papille pâle': 'Pale disc', 'Flux axonal bloqué': 'Axonal flow blocked',
    'Pas d’excavation': 'No cup', 'Artères ciliaires': 'Ciliary arteries', 'TA basse la nuit': 'Low BP at night', 'Autre œil': 'Fellow eye',
    'VS, CRP, plaquettes': 'ESR, CRP, platelets', 'Œil droit': 'Right eye', 'Œil gauche': 'Left eye', 'Secteur infarci': 'Infarcted sector' });

  /* ---------- tokens and primitives (same conventions as figures-retine.js) ---------- */
  var PAPER = 'var(--chrome-ink)', DISC = 'var(--t-disc)', PALE = 'var(--t-cup)'; // fixed light tones (same in both themes): VF paper, disc tissue, pale disc
  var C = 'var(--cobalt)', CW = 'var(--cobalt-wash)', INK = 'var(--ink)', I2 = 'var(--ink-2)', I3 = 'var(--ink-3)', SUNK = 'var(--sunk)', SURF = 'var(--surface)', FL = 'var(--fluo)', EDGE = 'var(--edge)', RED = 'var(--urgent)', HY = 'var(--hy)';
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function n1(v) { return Math.round(v * 10) / 10; }
  function at(o) { var s = ''; for (var k in o) if (o[k] != null && o[k] !== false) s += ' ' + k + '="' + o[k] + '"'; return s; }
  function P(d, fill, stroke, sw, x) { return '<path d="' + d + '"' + at({ fill: fill || 'none', stroke: stroke, 'stroke-width': stroke ? (sw || 1.5) : null }) + (x || '') + '/>'; }
  function O(cx, cy, r, fill, stroke, sw, x) { return '<circle' + at({ cx: n1(cx), cy: n1(cy), r: n1(r), fill: fill || 'none', stroke: stroke, 'stroke-width': stroke ? (sw || 1.5) : null }) + (x || '') + '/>'; }
  function E(cx, cy, rx, ry, fill, stroke, sw, x) { return '<ellipse' + at({ cx: n1(cx), cy: n1(cy), rx: n1(rx), ry: n1(ry), fill: fill || 'none', stroke: stroke, 'stroke-width': stroke ? (sw || 1.5) : null }) + (x || '') + '/>'; }
  function R(x, y, w, h, fill, stroke, sw, rx, xx) { return '<rect' + at({ x: n1(x), y: n1(y), width: n1(w), height: n1(h), rx: rx, fill: fill || 'none', stroke: stroke, 'stroke-width': stroke ? (sw || 1.5) : null }) + (xx || '') + '/>'; }
  function Ln(x1, y1, x2, y2, stroke, sw, x) { return '<line' + at({ x1: n1(x1), y1: n1(y1), x2: n1(x2), y2: n1(y2), stroke: stroke || I3, 'stroke-width': sw || 1.5, 'stroke-linecap': 'round' }) + (x || '') + '/>'; }
  function T(x, y, s, anchor, cls) { return '<text class="' + (cls || 'lbl-sm') + '" x="' + n1(x) + '" y="' + n1(y) + '" text-anchor="' + (anchor || 'middle') + '">' + esc(fx0(s)) + '</text>'; }
  function Tb(x, y, s, anchor) { var t = fx0(s), w = t.length * 5.6 + 8, x0 = anchor === 'middle' ? x - w / 2 : anchor === 'end' ? x - w + 4 : x - 4; return R(x0, y - 11, w, 15, SURF, null, 0, 3, ' fill-opacity=".9"') + T(x, y, s, anchor || 'start'); }
  function head(x, y, ang, col, sz) { sz = sz || 7; var a = ang * Math.PI / 180, b = 0.5; var p1 = [x - sz * Math.cos(a - b), y - sz * Math.sin(a - b)], p2 = [x - sz * Math.cos(a + b), y - sz * Math.sin(a + b)]; return '<path d="M' + n1(x) + ',' + n1(y) + ' L' + n1(p1[0]) + ',' + n1(p1[1]) + ' L' + n1(p2[0]) + ',' + n1(p2[1]) + ' Z" fill="' + (col || C) + '"/>'; }
  function arL(x1, y1, x2, y2, col, sw) { return P('M' + n1(x1) + ',' + n1(y1) + ' L' + n1(x2) + ',' + n1(y2), 'none', col || C, sw || 2, ' stroke-linecap="round"') + head(x2, y2, Math.atan2(y2 - y1, x2 - x1) * 180 / Math.PI, col || C, (sw || 2) * 3.4); }
  function flP(d, sw) { return P(d, 'none', EDGE, (sw || 3) + 3, ' stroke-linecap="round" stroke-linejoin="round"') + P(d, 'none', FL, sw || 3, ' stroke-linecap="round" stroke-linejoin="round"'); }
  function flO(cx, cy, r) { return O(cx, cy, r, 'none', EDGE, 5.5) + O(cx, cy, r, 'none', FL, 3); }
  function flE(cx, cy, rx, ry) { return E(cx, cy, rx, ry, 'none', EDGE, 5.5) + E(cx, cy, rx, ry, 'none', FL, 3); }
  function svg(inner, label) { return '<svg viewBox="0 0 360 200" role="img" aria-label="' + esc(label) + '" focusable="false">' + inner + '</svg>'; }
  if (typeof FS !== 'undefined') { P = FS.P; O = FS.O; E = FS.E; R = FS.R; Ln = FS.Ln; T = FS.T; Tb = FS.Tb; head = FS.head; arL = FS.arL; flP = FS.flP; flO = FS.flO; flE = FS.flE; svg = FS.svg; } // figure style « Pictogramme » (src/fig-style.js)
  function pol(cx, cy, r, deg) { var a = deg * Math.PI / 180; return [cx + r * Math.cos(a), cy + r * Math.sin(a)]; }
  function pt(p) { return n1(p[0]) + ',' + n1(p[1]); }
  var uid = 0;

  /* ---------- kit N1: back of the globe + optic nerve in its sheath (sagittal), skull on the right ---------- */
  function nerve(o) {
    o = o || {}; var s = '', gx = 52, gy = 100, gr = 46, x0 = gx + gr - 2, x1 = 196;
    s += O(gx, gy, gr, SURF, I3, 1.6) + O(gx, gy, gr - 4, CW, null, 0, ' fill-opacity=".7"');
    // sheath (dura) and subarachnoid space (CSF, cobalt wash); distended near the globe when o.dist
    var sh = o.dist ? 'M' + x0 + ',84 C' + (x0 + 8) + ',62 ' + (x0 + 42) + ',62 ' + (x0 + 62) + ',77 L' + x1 + ',80 L' + x1 + ',120 L' + (x0 + 62) + ',123 C' + (x0 + 42) + ',138 ' + (x0 + 8) + ',138 ' + x0 + ',116 Z'
      : 'M' + x0 + ',84 L' + x1 + ',84 L' + x1 + ',116 L' + x0 + ',116 Z';
    s += P(sh, CW, o.hl === 'sheath' ? EDGE : C, o.hl === 'sheath' ? 2.4 : 1.4);
    if (o.hl === 'sheath') s += flP(sh.replace(/ Z$/, ''), 2.4);
    // nerve fibres
    s += R(x0, 90, x1 - x0, 20, o.atrophy ? SUNK : SURF, I2, 1.2, 3);
    for (var i = 0; i < 3; i++) s += Ln(x0 + 6, 95 + i * 5, x1 - 4, 95 + i * 5, I3, 0.8, o.atrophy ? ' stroke-dasharray="3 4"' : '');
    s += Ln(x0 + 1, 88, x0 + 1, 112, I2, 2.2, ' stroke-dasharray="2 2"'); // lamina cribrosa
    // skull / intracranial end
    s += R(x1, 60, 30, 80, SUNK, I3, 1.2, 12) + T(x1 + 15, 54, 'Crâne', 'middle');
    if (o.press) [87, 113].forEach(function (y) { s += arL(x1 + 2, y, x1 - (o.dist ? 70 : 44), y, o.hl === 'press' ? INK : C, 1.6); });
    if (o.hl === 'press') s += flE(x1 - 30, 100, 36, 22);
    // disc swelling bulging into the globe; axonal stasis just in front of the lamina
    if (o.swell) s += P('M' + (x0 + 1) + ',86 Q' + (x0 - 18) + ',100 ' + (x0 + 1) + ',114 Z', DISC, o.hl === 'bulge' ? EDGE : I2, 1.6);
    if (o.stasis) for (var k = 0; k < 7; k++) s += O(x0 - 4 - (k % 3) * 3, 92 + k * 2.6, 1.6, o.hl === 'bulge' ? INK : I2);
    if (o.hl === 'bulge') s += flO(x0 - 6, 100, 15);
    if (o.label !== false) s += T(x0 + 50, 150, o.dist ? 'Gaine du nerf' : 'LCR', 'middle') + T(x0 - 2, 136, 'Lame criblée', 'end');
    return s;
  }

  /* ---------- kit N2: fundus en face centred on the disc ---------- */
  function disc(o) {
    o = o || {}; var cx = o.cx || 290, cy = o.cy || 96, fr = o.fr || 58, dr = o.swell ? (o.dr || 14) + 6 : (o.dr || 14), s = '', id = 'oph-nclip' + (++uid);
    s += '<defs><clipPath id="' + id + '"><circle cx="' + cx + '" cy="' + cy + '" r="' + (fr - 1) + '"/></clipPath></defs>';
    s += O(cx, cy, fr, CW, C, 1.2) + '<g clip-path="url(#' + id + ')">';
    // vessels: temporal arcades (to the right) and nasal branches (to the left); artery thin red, vein thicker cobalt
    [-1, 1].forEach(function (sy) {
      var v = 'M' + cx + ',' + (cy + sy * 3) + ' C' + (cx + 18) + ',' + (cy + sy * 30) + ' ' + (cx + 46) + ',' + (cy + sy * 40) + ' ' + (cx + 70) + ',' + (cy + sy * 34);
      var a = 'M' + cx + ',' + (cy + sy * 2) + ' C' + (cx + 14) + ',' + (cy + sy * 22) + ' ' + (cx + 44) + ',' + (cy + sy * 30) + ' ' + (cx + 70) + ',' + (cy + sy * 24);
      var n = 'M' + cx + ',' + (cy + sy * 3) + ' C' + (cx - 10) + ',' + (cy + sy * 24) + ' ' + (cx - 26) + ',' + (cy + sy * 36) + ' ' + (cx - 40) + ',' + (cy + sy * 52);
      s += P(v, 'none', C, o.engorged ? 3.6 : 2.6, ' stroke-linecap="round"') + P(n, 'none', C, 2, ' stroke-linecap="round"') + P(a, 'none', RED, 1.6, ' stroke-linecap="round"');
    });
    // disc
    var dfill = o.chalky || o.pale ? PALE : DISC;
    if (o.sector) { // sectoral swelling: upper half of the rim raised and blurred
      s += O(cx, cy, dr, dfill, I3, 1.4);
      var sp = 'M' + pt(pol(cx, cy, dr + 7, 180)) + ' A' + (dr + 7) + ',' + (dr + 7) + ' 0 0 1 ' + pt(pol(cx, cy, dr + 7, 0)) + ' L' + pt(pol(cx, cy, dr - 3, 0)) + ' A' + (dr - 3) + ',' + (dr - 3) + ' 0 0 0 ' + pt(pol(cx, cy, dr - 3, 180)) + ' Z';
      s += P(sp, DISC, I2, 1, ' fill-opacity=".9" stroke-dasharray="2 2"');
    } else {
      s += O(cx, cy, dr, dfill, o.swell ? I2 : I3, o.swell ? 2 : 1.4);
    }
    if (!o.swell && !o.sector && !o.small) s += O(cx + 3, cy, dr * 0.42, 'var(--t-cup)', null, 0); // physiological cup
    if (o.swell) { s += O(cx, cy, dr, 'none', o.chalky ? PALE : DISC, 9, ' stroke-opacity=".85"') + O(cx, cy, dr + 6, 'none', I3, 1, ' stroke-dasharray="2 2"'); } // fibres veil the vessels at the margin
    if (o.hem) for (var i = 0; i < (o.hem > 1 ? 8 : 2); i++) { var a2 = (o.hem > 1 ? -160 + i * 44 : (i ? -70 : -115)), p = pol(cx, cy, dr + 9, a2); s += '<g transform="rotate(' + n1(a2) + ' ' + pt(p) + ')">' + E(p[0], p[1], 7, 2.4, RED, null, 0) + '</g>'; }
    if (o.cws) [[-40, 1], [50, 1]].forEach(function (c) { var p = pol(cx, cy, dr + 20, c[0]); s += E(p[0], p[1], 5, 3.4, SURF, I3, 0.8); });
    s += '</g>';
    if (o.hl === 'margin') s += flO(cx, cy, dr + 7);
    if (o.hl === 'sector') s += flP('M' + pt(pol(cx, cy, dr + 12, 185)) + ' A' + (dr + 12) + ',' + (dr + 12) + ' 0 0 1 ' + pt(pol(cx, cy, dr + 12, -5)), 3);
    if (o.hl === 'disc') s += flO(cx, cy, dr + 6);
    if (o.label) s += Tb(cx, cy + fr + 16, o.label, 'middle');
    return s;
  }

  /* ---------- kit N3: simplified visual field chart (patient's view, one eye) ---------- */
  function field(o) {
    o = o || {}; var cx = o.cx || 290, cy = o.cy || 96, r = o.r || 46, s = '', id = 'oph-nfclip' + (++uid), eye = o.eye || 'OD', bx = cx + (eye === 'OD' ? 1 : -1) * r * 0.33;
    s += '<defs><clipPath id="' + id + '"><circle cx="' + cx + '" cy="' + cy + '" r="' + r + '"/></clipPath></defs>';
    s += O(cx, cy, r, PAPER, I3, 1.4) + '<g clip-path="url(#' + id + ')">';
    var D = EDGE + '" fill-opacity=".82', d = '';
    if (o.def === 'altInf') d += R(cx - r, cy, 2 * r, r, D);
    if (o.def === 'altSup') d += R(cx - r, cy - r, 2 * r, r, D);
    if (o.def === 'constrict') d += P('M' + (cx - r) + ',' + (cy - r) + ' H' + (cx + r) + ' V' + (cy + r) + ' H' + (cx - r) + ' Z M' + cx + ',' + (cy - r * 0.5) + ' A' + (r * 0.5) + ',' + (r * 0.5) + ' 0 1 0 ' + cx + ',' + (cy + r * 0.5) + ' A' + (r * 0.5) + ',' + (r * 0.5) + ' 0 1 0 ' + cx + ',' + (cy - r * 0.5) + ' Z', EDGE, null, 0, ' fill-opacity=".82" fill-rule="evenodd"');
    if (o.def === 'central') d += O(cx, cy, r * 0.28, EDGE, null, 0, ' fill-opacity=".82"');
    (o.ops || []).forEach(function (q) { // same ops as the pathway simulator: all | half R/L | quad | spare
      if (q.t === 'all') d += R(cx - r, cy - r, 2 * r, 2 * r, D);
      else if (q.t === 'half') d += P('M' + cx + ',' + (cy - r) + ' A' + r + ',' + r + ' 0 0 ' + (q.s === 'R' ? 1 : 0) + ' ' + cx + ',' + (cy + r) + ' Z', EDGE, null, 0, ' fill-opacity=".82"');
      else if (q.t === 'spare') d += O(cx, cy, r * 0.16, PAPER);
    });
    s += d + '</g>';
    s += Ln(cx - r, cy, cx + r, cy, EDGE, 0.8, ' stroke-dasharray="2 3" stroke-opacity=".45"') + Ln(cx, cy - r, cx, cy + r, EDGE, 0.8, ' stroke-dasharray="2 3" stroke-opacity=".45"');
    s += E(bx, cy + 2, o.bigBlind ? 9 : 4, o.bigBlind ? 11 : 5.5, EDGE, null, 0, ' fill-opacity=".82"') + O(cx, cy, 2.2, C);
    if (o.hl === 'blind') s += flE(bx, cy + 2, 14, 16);
    if (o.hl === 'def') s += o.def === 'altInf' ? flP('M' + (cx - r + 4) + ',' + (cy + 2) + ' H' + (cx + r - 4), 3) : o.def === 'altSup' ? flP('M' + (cx - r + 4) + ',' + (cy - 2) + ' H' + (cx + r - 4), 3) : flO(cx, cy, r + 4);
    s += T(cx, cy - r - 8, o.title || ('Champ visuel' + ''), 'middle') + T(cx, cy + r + 15, eye === 'OD' ? 'Œil droit' : 'Œil gauche', 'middle');
    return s;
  }

  function reg(id, steps, en) { if (en) addEN(en); W.OPH.mech[id] = { steps: steps.map(function (st) { var lab = fx0(st[1]); return { svg: svg(st[0], lab), label: st[1] }; }) }; }

  /* ===== F1 · Œdème papillaire (hypertension intracrânienne) ===== */
  reg('n-oedeme-papillaire', [
    [nerve({ press: true, hl: 'press' }) + disc({ label: 'Papille (de face)' }), 'Le LCR sous pression gagne le nerf'],
    [nerve({ press: true, dist: true, hl: 'sheath' }) + disc({ label: 'Papille (de face)' }), 'La gaine du nerf se distend'],
    [nerve({ press: true, dist: true, swell: true, stasis: true, hl: 'bulge' }) + disc({ swell: true, label: 'Papille (de face)' }), 'Flux axonal bloqué : la papille gonfle'],
    [nerve({ dist: true, swell: true, stasis: true }) + disc({ swell: true, hem: 2, cws: true, engorged: true, hl: 'margin', label: 'Papille (de face)' }), 'Bords flous, vaisseaux voilés, hémorragies'],
    [nerve({ atrophy: true }) + field({ def: 'constrict', bigBlind: true, hl: 'def' }), 'Sans traitement : atrophie, champ rétréci']
  ], {
    'Le LCR sous pression gagne le nerf': 'CSF under pressure reaches the nerve',
    'La gaine du nerf se distend': 'The nerve sheath distends',
    'Flux axonal bloqué : la papille gonfle': 'Axonal flow blocked: the disc swells',
    'Bords flous, vaisseaux voilés, hémorragies': 'Blurred margins, veiled vessels, hemorrhages',
    'Sans traitement : atrophie, champ rétréci': 'Untreated: atrophy, constricted field'
  });

  /* ===== F2 · NOIA (neuropathie optique ischémique antérieure) ===== */
  function pcaRing(cx, cy, r, low) { return O(cx, cy, r, 'none', RED, 2, low ? ' stroke-dasharray="3 5" stroke-opacity=".7"' : '') + Tb(cx, cy + r + 16, 'Artères ciliaires', 'middle'); }
  function sideNight() { return R(206, 40, 150, 112, SURF, I3, 1.2, 8) + T(281, 62, 'TA basse la nuit', 'middle') + P('M232,86 C254,88 262,124 282,124 C302,124 310,88 332,86', 'none', C, 2.4, ' stroke-linecap="round"') + arL(282, 84, 282, 114, RED, 1.8); }
  function sideGCA() { return R(216, 40, 132, 112, SURF, I3, 1.2, 8) + O(282, 92, 22, CW, C, 1.2) + O(282, 92, 7, DISC, I3, 1.2) + flO(282, 92, 30) + T(282, 136, 'Autre œil', 'middle') + T(282, 168, 'VS, CRP, plaquettes', 'middle'); }
  reg('n-noia', [
    [disc({ cx: 96, cy: 96, fr: 72, dr: 15, small: true, hl: 'disc', label: 'Pas d’excavation' }) + sideNight(), 'Petite papille pleine : fibres à l’étroit'],
    [disc({ cx: 96, cy: 96, fr: 72, dr: 15, small: true }) + pcaRing(96, 96, 30, true) + sideNight(), 'La perfusion chute, souvent la nuit'],
    [disc({ cx: 96, cy: 96, fr: 72, dr: 15, small: true, sector: true, hem: 1, hl: 'sector', label: 'Secteur infarci' }), 'Infarctus d’un secteur : œdème segmentaire'],
    [disc({ cx: 96, cy: 96, fr: 72, dr: 15, small: true, sector: true, hem: 1 }) + field({ cx: 282, cy: 96, r: 48, def: 'altInf', hl: 'def' }), 'Champ altitudinal inférieur, DPAR'],
    [disc({ cx: 96, cy: 96, fr: 72, dr: 15, swell: true, chalky: true, hl: 'disc' }) + sideGCA(), 'ACG : papille blanc crayeux, autre œil menacé']
  ], {
    'Petite papille pleine : fibres à l’étroit': 'Small crowded disc: fibres packed tight',
    'La perfusion chute, souvent la nuit': 'Perfusion drops, often at night',
    'Infarctus d’un secteur : œdème segmentaire': 'A sector infarcts: segmental swelling',
    'Champ altitudinal inférieur, DPAR': 'Inferior altitudinal field defect, RAPD',
    'ACG : papille blanc crayeux, autre œil menacé': 'GCA: chalk-white disc, fellow eye at risk'
  });

  /* ---------- kit N4: the two eyes seen from the front (no face: eyes, lids, pupils only). Patient's right eye (OD) on the viewer's left ---------- */
  var IRIS = 'var(--t-iris)', IRIS2 = 'var(--t-iris-2)';
  function eye1(cx, cy, e, k) {
    e = e || {}; var s = '', id = 'oph-neye' + (++uid), w = 46, h = 25, gx = e.gx || 0, gy = e.gy || 0, pr = (e.pup || 3) * 2.1;
    var alm = 'M' + (cx - w) + ',' + cy + ' Q' + cx + ',' + (cy - h * 1.6) + ' ' + (cx + w) + ',' + cy + ' Q' + cx + ',' + (cy + h * 1.6) + ' ' + (cx - w) + ',' + cy + ' Z';
    s += '<defs><clipPath id="' + id + '"><path d="' + alm + '"/></clipPath></defs>';
    s += P(alm, PAPER, null, 0) + '<g clip-path="url(#' + id + ')">';
    s += O(cx + gx, cy + gy, 18, IRIS, IRIS2, 1.4) + O(cx + gx, cy + gy, pr, EDGE) + O(cx + gx - 5, cy + gy - 6, 2.2, PAPER);
    if (e.ptosis) { var ly = cy - h * 0.9 + e.ptosis * 34; s += R(cx - w - 2, cy - h * 2, 2 * w + 4, ly - (cy - h * 2), 'var(--t-conj)', null, 0, 0) + P('M' + (cx - w) + ',' + (ly + 4) + ' Q' + cx + ',' + (ly - 4) + ' ' + (cx + w) + ',' + (ly + 4), 'none', I2, 2); }
    s += '</g>' + P(alm, 'none', I2, 1.6);
    if (e.hl === 'pupil') s += flO(cx + gx, cy + gy, pr + 6);
    if (e.hl === 'eye') s += flE(cx, cy, w + 6, h + 10);
    if (e.hl === 'lid') s += flP('M' + (cx - w + 4) + ',' + (cy - h * 0.9 + e.ptosis * 34 + 2) + ' Q' + cx + ',' + (cy - h * 0.9 + e.ptosis * 34 - 6) + ' ' + (cx + w - 4) + ',' + (cy - h * 0.9 + e.ptosis * 34 + 2), 3);
    if (k) s += T(cx, cy + h + 26, k, 'middle');
    return s;
  }
  function eyes(o) { // o.od, o.og: { gx, gy, pup (mm), ptosis (0–1), hl }; o.title: line above; o.tilt: degrees (head tilt shown by rotating the pair)
    o = o || {}; var cy = o.cy || 100, s = eye1(112, cy, o.od, 'Œil droit') + eye1(248, cy, o.og, 'Œil gauche');
    if (o.light) { var od = o.light === 'od', tx = od ? 36 : 324, ex = od ? 78 : 282, sg = od ? 1 : -1; // torch on the temporal side, beam slanting up into the eye
      s += P('M' + (tx + sg * 8) + ',' + (cy + 40) + ' L' + ex + ',' + (cy - 6) + ' L' + (ex + sg * 14) + ',' + (cy + 16) + ' Z', HY, null, 0, ' fill-opacity=".4"') + '<g transform="rotate(' + (od ? -40 : 40) + ' ' + tx + ' ' + (cy + 48) + ')">' + R(tx - 7, cy + 38, 14, 24, I2, null, 0, 3) + '</g>' + T(tx, cy + 78, 'Lampe', 'middle'); }
    if (o.tilt) s = '<g transform="rotate(' + o.tilt + ' 180 ' + cy + ')">' + s + '</g>';
    if (o.look) s += arL(o.look > 0 ? 150 : 210, 30, o.look > 0 ? 210 : 150, 30, C, 2);
    if (o.title) s += Tb(180, o.look ? 52 : 34, o.title, 'middle');
    return s;
  }

  /* ---------- kit N5: the third nerve in cross-section (pupillary fibres on the surface) + the eye it drives ---------- */
  function n3(o) {
    o = o || {}; var cx = 96, cy = 104, r = 44, s = '';
    s += O(cx, cy, r, CW, C, 1.4) + O(cx, cy, r - 11, SURF, I2, 1.2);
    for (var i = 0; i < 14; i++) { var p = pol(cx, cy, 12 + (i % 3) * 7, i * 47); s += O(p[0], p[1], 2, I3); }
    if (o.isch) s += O(cx, cy, 24, SUNK, I2, 1, ' stroke-dasharray="3 3"') + T(cx, cy + 4, 'Ischémie', 'middle');
    if (o.aneu) s += O(cx + 46, cy - 40, 24, RED, EDGE, 1.2, ' fill-opacity=".85"') + T(cx + 46, cy - 70, 'Anévrisme', 'middle');
    if (o.hl === 'ring') s += flO(cx, cy, r - 5);
    if (o.hl === 'aneu') s += flP('M' + pt(pol(cx, cy, r + 3, -80)) + ' A' + (r + 3) + ',' + (r + 3) + ' 0 0 1 ' + pt(pol(cx, cy, r + 3, 0)), 3.4);
    if (o.hl === 'isch') s += flO(cx, cy, 27);
    s += T(cx, cy + r + 18, 'Fibres de la pupille (surface)', 'middle');
    return s;
  }

  /* ---------- « Voir » figures without a photo: Figures.neuro (type 'neuro', param cas), also used as the static fallback of the pupil simulator ---------- */
  var CASES = {
    'regard-normal': function () { return { svg: eyes({ od: { pup: 3 }, og: { pup: 3 } }), cap: 'Regard de face normal' }; },
    'iii-od': function () { return { svg: eyes({ od: { gx: -14, gy: 9, pup: 6.5, ptosis: 0.55 }, og: { pup: 3 } }), cap: 'Paralysie du III droit avec pupille atteinte' }; },
    'horner-og-lumiere': function () { return { svg: eyes({ od: { pup: 3 }, og: { pup: 2.5, ptosis: 0.12 }, title: 'Lumière' }), cap: 'Horner gauche à la lumière : écart faible' }; },
    'horner-og-noir': function () { return { svg: eyes({ od: { pup: 6.5 }, og: { pup: 4.2, ptosis: 0.12 }, title: 'Obscurité' }), cap: 'Horner gauche à l’obscurité : écart plus grand' }; },
    'pupilles-normales': function () { return { svg: eyes({ od: { pup: 3.2 }, og: { pup: 3.2 } }), cap: 'Pupilles égales' }; },
    'pupilles-noir': function () { return { svg: eyes({ od: { pup: 6.5 }, og: { pup: 6.5 }, title: 'Obscurité' }), cap: 'Pupilles égales à l’obscurité' }; },
    'lampe-od-normal': function () { return { svg: eyes({ od: { pup: 2.4 }, og: { pup: 2.4 }, light: 'od', cy: 90 }), cap: 'Lampe passée sur l’œil droit : les deux pupilles restent petites' }; },
    'dpar-od': function () { return { svg: eyes({ od: { pup: 4.4 }, og: { pup: 4.4 }, light: 'od', cy: 90 }), cap: 'Lampe passée sur l’œil droit : les deux pupilles se dilatent' }; }
  };
  function neuroFigure(fig) { // tight viewBox around the eyes: the figure stays legible in the two-column « Voir » comparison at 360 px
    var f = CASES[fig && fig.cas]; var out = f ? f() : { svg: '', cap: '' }, vb = /^(horner|pupilles-noir)/.test(fig && fig.cas) ? '52 16 256 146' : /^(lampe|dpar)/.test(fig && fig.cas) ? '18 50 290 126' : /^vf-/.test(fig && fig.cas) ? '48 30 264 152' : '52 54 256 106';
    return { svg: typeof FS !== 'undefined' ? FS.wrap(out.svg, vb, fx0(out.cap)) : '<svg viewBox="' + vb + '" role="img" aria-label="' + esc(fx0(out.cap)) + '" focusable="false">' + out.svg + '</svg>', cap: fx0(out.cap) };
  }
  W.OPH.neuroFigure = neuroFigure;
  if (typeof Figures !== 'undefined' && !Figures.neuro) Figures.neuro = neuroFigure;
  addEN({ 'Regard de face normal': 'Normal primary gaze', 'Paralysie du III droit avec pupille atteinte': 'Right third nerve palsy with pupil involvement', 'Lumière': 'Light', 'Obscurité': 'Dark',
    'Horner gauche à la lumière : écart faible': 'Left Horner in the light: small difference', 'Horner gauche à l’obscurité : écart plus grand': 'Left Horner in the dark: larger difference',
    'Pupilles égales': 'Equal pupils', 'Pupilles égales à l’obscurité': 'Equal pupils in the dark', 'Lampe': 'Light', 'Lampe passée sur l’œil droit : les deux pupilles restent petites': 'Light swung to the right eye: both pupils stay small',
    'Lampe passée sur l’œil droit : les deux pupilles se dilatent': 'Light swung to the right eye: both pupils dilate', 'Ischémie': 'Ischemia', 'Anévrisme': 'Aneurysm', 'Fibres de la pupille (surface)': 'Pupil fibres (surface)',
    'Tête inclinée à gauche (côté sain)': 'Head tilted to the left (healthy side)', 'Regard à gauche': 'Looking left' });

  /* ===== F3 · Paralysies du III, du IV et du VI ===== */
  reg('n-paralysies', [
    [n3({ hl: 'ring' }) + eye1(272, 100, { pup: 3 }, 'Œil droit'), 'Fibres de la pupille à la surface du III'],
    [n3({ aneu: true, hl: 'aneu' }) + eye1(272, 100, { gx: -14, gy: 9, pup: 6.5, ptosis: 0.55, hl: 'pupil' }, 'Œil droit'), 'Anévrisme : compression, pupille dilatée'],
    [n3({ isch: true, hl: 'isch' }) + eye1(272, 100, { gx: -14, gy: 9, pup: 3, ptosis: 0.55 }, 'Œil droit'), 'Diabète : ischémie centrale, pupille épargnée'],
    [eyes({ od: { gy: -8, pup: 3, hl: 'eye' }, og: { pup: 3 }, tilt: 12, title: 'Tête inclinée à gauche (côté sain)' }), 'IV : œil plus haut, tête inclinée'],
    [eyes({ od: { gx: 15, pup: 3 }, og: { gx: 0, pup: 3, hl: 'eye' }, look: 1, title: 'Regard à gauche' }), 'VI : l’œil ne part pas en dehors']
  ], {
    'Fibres de la pupille à la surface du III': 'Pupil fibres on the surface of the third nerve',
    'Anévrisme : compression, pupille dilatée': 'Aneurysm: compression, dilated pupil',
    'Diabète : ischémie centrale, pupille épargnée': 'Diabetes: central ischemia, pupil spared',
    'IV : œil plus haut, tête inclinée': 'Fourth: higher eye, head tilt',
    'VI : l’œil ne part pas en dehors': 'Sixth: the eye does not turn out'
  });

  /* ===== F4 · Névrite optique ===== */
  function inflamed(hl) { var x0 = 96, s = R(x0 + 24, 89, 46, 22, HY, null, 0, 4, ' fill-opacity=".55"'); for (var i = 0; i < 5; i++) s += O(x0 + 30 + i * 9, 100 + (i % 2 ? 4 : -4), 2.2, RED); return s + (hl ? flE(x0 + 47, 100, 30, 18) : ''); }
  function colors(hl) { return R(222, 52, 120, 108, SURF, I3, 1.2, 8) + T(282, 72, 'Objet rouge', 'middle') + O(252, 104, 18, RED) + O(312, 104, 18, RED, null, 0, ' fill-opacity=".32"') + T(252, 140, 'Œil gauche', 'middle') + T(312, 140, 'Œil droit', 'middle') + (hl ? flO(312, 104, 24) : ''); }
  function pain(hl) { return P('M30,60 A40,40 0 0 1 74,52', 'none', C, 2, ' stroke-linecap="round"') + arL(66, 50, 76, 54, C, 2) + P('M30,140 A40,40 0 0 0 74,148', 'none', C, 2, ' stroke-linecap="round"') + T(8, 176, 'Douleur aux mouvements', 'start') + (hl ? flE(140, 100, 34, 24) : ''); }
  function brainMS(hl) { var s = E(282, 100, 62, 50, SUNK, I3, 1.2) + E(270, 96, 8, 16, SURF, I3, 1) + E(294, 96, 8, 16, SURF, I3, 1); [[256, 82], [304, 76], [262, 116], [310, 112]].forEach(function (p) { s += E(p[0], p[1], 6, 4, PAPER, I2, 1); }); return s + T(282, 168, 'IRM : lésions de SEP', 'middle') + (hl ? flE(282, 96, 66, 46) : ''); }
  reg('n-nevrite', [
    [nerve({ label: false }) + inflamed(true) + T(160, 166, 'Nerf enflammé, papille souvent normale', 'middle'), 'La myéline du nerf s’enflamme'],
    [nerve({ label: false }) + inflamed(false) + pain(true), 'Gaine tirée aux mouvements : douleur'],
    [nerve({ label: false }) + inflamed(false) + colors(true), 'Conduction bloquée : rouge délavé'],
    [eyes({ od: { pup: 4.4, hl: 'pupil' }, og: { pup: 4.4 }, light: 'od', title: 'Lampe sur l’œil droit : dilatation' }), 'Moins de lumière transmise : DPAR'],
    [nerve({ label: false }) + brainMS(true), 'Lésions à l’IRM : risque de SEP']
  ], {
    'La myéline du nerf s’enflamme': 'The myelin of the nerve is inflamed',
    'Gaine tirée aux mouvements : douleur': 'Sheath pulled on eye movement: pain',
    'Conduction bloquée : rouge délavé': 'Conduction blocked: washed-out red',
    'Moins de lumière transmise : DPAR': 'Less light signal: RAPD',
    'Lésions à l’IRM : risque de SEP': 'MRI lesions: risk of multiple sclerosis',
    'Nerf enflammé, papille souvent normale': 'Inflamed nerve, disc often normal', 'Objet rouge': 'Red object', 'Douleur aux mouvements': 'Pain on eye movement',
    'IRM : lésions de SEP': 'MRI: MS lesions', 'Lampe sur l’œil droit : dilatation': 'Light on the right eye: dilation'
  });

  /* ===== F5 · Syndrome de Horner : the three-neuron sympathetic pathway (side view) ===== */
  var SY = { n1: 'M196,42 L196,150', n2: 'M196,150 C206,176 232,182 244,170 C254,156 252,128 250,108', n3: 'M250,104 C246,82 220,66 188,60 C150,54 110,60 74,64' };
  function sympa(o) {
    o = o || {}; var s = '';
    s += P('M206,198 Q246,150 292,198 Z', SUNK, I3, 1) + T(204, 194, 'Apex du poumon', 'end');
    s += P('M266,198 C262,150 252,112 214,84 C184,62 126,62 74,66', 'none', 'var(--t-artery)', 9, ' stroke-opacity=".4" stroke-linecap="round"') + T(268, 76, 'Carotide interne', 'start');
    s += O(52, 66, 20, PAPER, I2, 1.4) + O(40, 66, 6, IRIS) + T(52, 102, 'Œil', 'middle');
    s += O(196, 36, 7, CW, C, 1.4) + T(208, 40, 'Hypothalamus', 'start') + T(188, 150, 'Moelle (C8 à T2)', 'end') + E(250, 106, 7, 5, CW, C, 1.4) + T(262, 112, 'Ganglion cervical', 'start');
    [SY.n1, SY.n2, SY.n3].forEach(function (d, i) { s += P(d, 'none', C, 2.4, ' stroke-linecap="round"' + (o.cut && i === 2 ? ' stroke-dasharray="5 5"' : '')); });
    if (o.hl === 'path') s += flP(SY.n1, 2.6) + flP(SY.n2, 2.6) + flP(SY.n3, 2.6);
    if (o.dissect) s += P('M236,92 C226,82 214,76 200,72', 'none', RED, 7, ' stroke-linecap="round"') + T(132, 100, 'Hématome de paroi', 'middle');
    if (o.hl === 'dissect') s += flE(220, 82, 28, 16);
    if (o.emb) s += E(150, 28, 52, 22, SUNK, I3, 1) + T(150, 32, 'Cerveau', 'middle') + arL(196, 66, 168, 44, RED, 1.8) + O(198, 68, 3.4, RED);
    if (o.hl === 'emb') s += flE(150, 28, 56, 26);
    return s;
  }
  reg('n-horner', [
    [sympa({ hl: 'path' }), 'Trois neurones, du cerveau jusqu’à l’œil'],
    [sympa({ dissect: true, cut: true, hl: 'dissect' }), 'Dissection : la paroi comprime les fibres'],
    [eyes({ od: { pup: 6.5 }, og: { pup: 4.2, hl: 'pupil' }, title: 'Obscurité' }), 'Petite pupille, écart plus grand au noir'],
    [eyes({ od: { pup: 3.6 }, og: { pup: 2.8, ptosis: 0.22, hl: 'lid' }, title: 'Lumière' }), 'Paupière plus basse de 1 à 2 mm'],
    [sympa({ dissect: true, cut: true, emb: true, hl: 'emb' }), 'Caillot de la dissection : risque d’AVC']
  ], {
    'Trois neurones, du cerveau jusqu’à l’œil': 'Three neurons, from the brain to the eye',
    'Dissection : la paroi comprime les fibres': 'Dissection: the wall compresses the fibres',
    'Petite pupille, écart plus grand au noir': 'Small pupil, larger difference in the dark',
    'Paupière plus basse de 1 à 2 mm': 'Lid 1 to 2 mm lower',
    'Caillot de la dissection : risque d’AVC': 'Clot from the dissection: stroke risk',
    'Apex du poumon': 'Lung apex', 'Carotide interne': 'Internal carotid', 'Œil': 'Eye', 'Hypothalamus': 'Hypothalamus', 'Moelle (C8 à T2)': 'Spinal cord (C8 to T2)',
    'Ganglion cervical': 'Cervical ganglion', 'Hématome de paroi': 'Wall hematoma', 'Cerveau': 'Brain'
  });

  /* ===== F6 · Champ visuel : localiser la lésion (mini pathway, superior view, patient's left on the left) ===== */
  var VA = 'var(--cobalt)', VB = HY;
  var VP = { ogT: 'M64,40 L104,78 L104,92 L80,116', ogN: 'M76,42 L108,78 L118,94 L140,116', odT: 'M156,40 L116,78 L116,92 L140,116', odN: 'M144,42 L112,78 L102,94 L80,116',
    radG: 'M80,116 C62,142 74,170 100,184', radD: 'M140,116 C158,142 146,170 120,184' };
  var VSITE = { 'nerf-g': [86, 58], chiasma: [110, 86], 'bandelette-g': [92, 104], 'occipital-g': [98, 182] };
  function voies(o) {
    o = o || {}; var s = '', L = function (d, col) { return P(d, 'none', col, 2.6, ' stroke-linecap="round" stroke-linejoin="round"'); };
    s += O(70, 30, 12, PAPER, I2, 1.2) + O(150, 30, 12, PAPER, I2, 1.2) + T(70, 12, 'OG', 'middle') + T(150, 12, 'OD', 'middle');
    s += L(VP.ogT, VA) + L(VP.odN, VA) + L(VP.radG, VA) + L(VP.ogN, VB) + L(VP.odT, VB) + L(VP.radD, VB);
    s += P('M84,186 Q98,194 108,186', 'none', VA, 4, ' stroke-linecap="round"') + P('M112,186 Q122,194 136,186', 'none', VB, 4, ' stroke-linecap="round"');
    if (o.cross) s += flO(110, 86, 13);
    if (o.site) { var p = VSITE[o.site]; s += Ln(p[0] - 6, p[1] - 6, p[0] + 6, p[1] + 6, RED, 3) + Ln(p[0] - 6, p[1] + 6, p[0] + 6, p[1] - 6, RED, 3) + flO(p[0], p[1], 13); }
    s += field({ cx: 244, cy: 100, r: 36, eye: 'OS', ops: o.og, title: ' ' }) + field({ cx: 322, cy: 100, r: 36, eye: 'OD', ops: o.od, title: ' ' });
    return s;
  }
  function vfPair(og, od) { // two fields side by side (OG left, OD right), for the « Voir » fallback
    return field({ cx: 112, cy: 100, r: 56, eye: 'OS', ops: og, title: ' ' }) + field({ cx: 248, cy: 100, r: 56, eye: 'OD', ops: od, title: ' ' });
  }
  CASES['vf-normal'] = function () { return { svg: vfPair([], []), cap: 'Champs visuels normaux' }; };
  CASES['vf-bitemporal'] = function () { return { svg: vfPair([{ t: 'half', s: 'L' }], [{ t: 'half', s: 'R' }]), cap: 'Champs visuels à comparer' }; };
  reg('n-champ-visuel', [
    [voies({ cross: true }), 'Les fibres nasales croisent au chiasma'],
    [voies({ site: 'nerf-g', og: [{ t: 'all' }] }), 'Nerf optique : un seul œil'],
    [voies({ site: 'chiasma', og: [{ t: 'half', s: 'L' }], od: [{ t: 'half', s: 'R' }] }), 'Chiasma : les deux tempes'],
    [voies({ site: 'bandelette-g', og: [{ t: 'half', s: 'R' }], od: [{ t: 'half', s: 'R' }] }), 'Derrière le chiasma : même moitié, côté opposé'],
    [voies({ site: 'occipital-g', og: [{ t: 'half', s: 'R' }, { t: 'spare' }], od: [{ t: 'half', s: 'R' }, { t: 'spare' }] }), 'Cortex occipital : macula souvent épargnée']
  ], {
    'Les fibres nasales croisent au chiasma': 'Nasal fibres cross at the chiasm',
    'Nerf optique : un seul œil': 'Optic nerve: one eye only',
    'Chiasma : les deux tempes': 'Chiasm: both temporal fields',
    'Derrière le chiasma : même moitié, côté opposé': 'Behind the chiasm: same half, opposite side',
    'Cortex occipital : macula souvent épargnée': 'Occipital cortex: macula often spared',
    'OG': 'LE', 'OD': 'RE', 'Champs visuels normaux': 'Normal visual fields', 'Champs visuels à comparer': 'Visual fields to compare'
  });

  W.OPH.neuroKit = { nerve: nerve, disc: disc, field: field, eyes: eyes, svg: svg };
})();


/* ===== Dec 16 · n-amaurose, style « Pictogramme »: from the carotid plaque to the retinal artery, the embolus as the accent ===== */
(function () {
  'use strict';
  var W = typeof window !== 'undefined' ? window : globalThis;
  if (typeof FS === 'undefined' || !W.OPH || !W.OPH.mech) return;
  var K = FS.k, T = FS.T, fx0 = function (s) { return W.fx ? W.fx(s) : s; };
  function addEN(map) { try { if (W.I18N && I18N.fx) Object.keys(map).forEach(function (k) { if (I18N.fx[k] == null) I18N.fx[k] = map[k]; }); } catch (e) { } }
  function reg(id, steps, en) { if (en) addEN(en); if (typeof steps === 'function') steps = steps(); W.OPH.mech[id] = { steps: steps.map(function (st) { return { svg: FS.svg(st[0], fx0(st[1])), label: st[1] }; }) }; }
  var ART = K.MU;
  function carotid(o) { // common carotid splitting into internal (to the eye) and external carotid
    o = o || {}; var s = K.line('M70,196 L70,120', ART, 16) + K.line('M70,124 C70,96 92,80 104,56 L118,22', ART, 12) + K.line('M70,124 C66,100 46,84 40,60 L34,24', ART, 10, ' opacity=".7"');
    if (o.plaque) s += '<path class="' + (o.hl ? 'fs-accf' : '') + '" d="M72,128 C84,118 86,102 82,96 C74,104 70,116 72,128 Z" fill="' + (o.hl ? K.ACC : K.FAT) + '"/>';
    if (o.emb) s += K.dot(108, 48, 5, K.ACC, ' class="fs-accf"') + K.arrow(112, 40, 122, 18, K.LIN, 2.6);
    return s;
  }
  function fundus(o) { // the posterior pole: disc, the arterial tree, a branch occluded by an embolus
    o = o || {}; var cx = 246, cy = 100, s = K.dot(cx, cy, 86, K.SK) + K.dot(cx - 30, cy, 14, K.SO);
    [[-30, 0, 40, -58], [-30, 0, 60, -20], [-30, 0, 60, 30], [-30, 0, 30, 64]].forEach(function (b, i) { s += K.line('M' + (cx + b[0]) + ',' + (cy + b[1]) + ' C' + (cx + 6) + ',' + (cy + b[3] * 0.4) + ' ' + (cx + b[2] * 0.6) + ',' + (cy + b[3] * 0.9) + ' ' + (cx + b[2]) + ',' + (cy + b[3]), ART, i === 1 && o.pale ? 2 : 4); });
    s += K.dot(cx + 4, cy, 5, K.INF, ' opacity=".9"'); // fovea
    if (o.pale) s += '<path d="M' + (cx + 4) + ',' + (cy - 58) + ' C' + (cx + 70) + ',' + (cy - 40) + ' ' + (cx + 76) + ',' + (cy - 4) + ' ' + (cx + 60) + ',' + (cy - 8) + ' C' + (cx + 30) + ',' + (cy - 20) + ' ' + (cx + 10) + ',' + (cy - 30) + ' ' + (cx + 4) + ',' + (cy - 58) + ' Z" fill="' + K.SO + '" opacity=".75"/>';
    if (o.emb) s += '<path class="fs-accf" d="M' + (cx + 16) + ',' + (cy - 20) + ' l6,-5 l6,5 l-6,5 z" fill="' + K.ACC + '"/>' + (o.ring ? K.ring(cx + 22, cy - 20, 13) : '');
    return s;
  }
  function field(o) { // what the patient sees with the affected eye: a curtain coming down
    var cx = 250, cy = 100, r = 70, id = 'am' + K.uid();
    return K.dot(cx, cy, r, K.SO) + '<clipPath id="' + id + '"><circle cx="' + cx + '" cy="' + cy + '" r="' + r + '"/></clipPath><g clip-path="url(#' + id + ')"><rect class="fs-accf" x="' + (cx - r) + '" y="' + (cy - r) + '" width="' + 2 * r + '" height="' + r * 1.15 + '" fill="' + K.DK + '"/></g>' +
      K.arrow(cx + r + 18, cy - 44, cx + r + 18, cy + 6, K.ACC, 4);
  }
  function brain() { return '<ellipse cx="250" cy="96" rx="84" ry="62" fill="' + K.MID + '"/><path d="M250,40 C246,70 254,120 250,156" stroke="' + K.BG + '" stroke-width="4" fill="none"/>' + '<ellipse class="fs-accf" cx="214" cy="84" rx="26" ry="20" fill="' + K.ACC + '"/>' + K.dot(250, 96, 0.1, K.BG); }
  reg('n-amaurose', function () { return [
    [carotid({ plaque: true, hl: true }) + K.eye({}, 250, 96, 0.7) + T(120, 132, 'Plaque', 'start') + T(130, 30, 'Carotide interne', 'start'), 'Une plaque de la carotide, ou un caillot du cœur, en amont'],
    [carotid({ plaque: true, emb: true }) + fundus({ emb: true }) + T(246, 196, 'Embole', 'middle'), 'Un embole se bloque dans l’artère centrale de la rétine ou une branche'],
    [field() + T(250, 196, 'Rideau noir', 'middle') + T(90, 100, 'Quelques minutes', 'middle'), 'Rideau noir sur un œil, indolore, quelques minutes'],
    [fundus({ emb: true, ring: true }) + T(320, 40, 'Plaque de Hollenhorst', 'middle'), 'Parfois, un embole jaune et brillant reste visible à une bifurcation'],
    [brain() + T(250, 186, 'AVC', 'middle') + T(84, 100, 'Les premiers jours', 'middle'), 'Risque maximal d’AVC ou d’OACR dans les jours suivants : bilan urgent']
  ]; }, {
    'Plaque': 'Plaque', 'Carotide interne': 'Internal carotid', 'Embole': 'Embolus', 'Rideau noir': 'Black curtain', 'Quelques minutes': 'A few minutes', 'Plaque de Hollenhorst': 'Hollenhorst plaque', 'AVC': 'Stroke', 'Les premiers jours': 'The first days',
    'Une plaque de la carotide, ou un caillot du cœur, en amont': 'A carotid plaque, or a clot from the heart, upstream',
    'Un embole se bloque dans l’artère centrale de la rétine ou une branche': 'An embolus lodges in the central retinal artery or a branch',
    'Rideau noir sur un œil, indolore, quelques minutes': 'A black curtain over one eye, painless, for a few minutes',
    'Parfois, un embole jaune et brillant reste visible à une bifurcation': 'Sometimes a bright yellow embolus stays visible at a bifurcation',
    'Risque maximal d’AVC ou d’OACR dans les jours suivants : bilan urgent': 'Stroke or CRAO risk peaks in the following days: urgent work-up'
  });
})();
