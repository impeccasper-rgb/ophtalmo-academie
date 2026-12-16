/* ===== Pediatric figures (module G) — drawn SVG, learner-paced, same registry and look as src/figures-mech.js =====
   1) Mechanisms: OPH.mech[ficheId] = { steps: [{ svg, label }] } — rendered and stepped by Mech.html (figures-mech.js).
   2) Static schematics for the « compare » blocks (Voir without any child photo): Figures.pedia({ type: 'pedia', view }).
   No child face, ever: two eyes drawn alone, a fundus seen en face, a timeline. Identity tokens only (anatomy --t-*, cobalt, ink);
   fluo = the decisive element of each step. Kits: eyes (frontal pair), globe (light path), fundus (premature retina), brain (amblyopia), timeline. */
(function () {
  'use strict';
  var W = typeof window !== 'undefined' ? window : globalThis;
  W.OPH = W.OPH || {}; W.OPH.mech = W.OPH.mech || {};
  function fx0(s) { return W.fx ? W.fx(s) : s; }
  function addEN(map) { try { if (W.I18N && I18N.fx) Object.keys(map).forEach(function (k) { if (I18N.fx[k] == null) I18N.fx[k] = map[k]; }); } catch (e) { } }

  addEN({ 'OD': 'OD', 'OG': 'OS', 'Normal': 'Normal', 'Reflet rouge': 'Red reflex', 'Reflet blanc': 'White reflex', 'Tumeur': 'Tumour', 'Cristallin opaque': 'Opaque lens',
    'Lumière': 'Light', 'Cache': 'Cover', 'Replis de peau': 'Skin folds', 'Reflet centré': 'Centred reflex', 'Reflet décalé': 'Displaced reflex',
    'Cortex visuel': 'Visual cortex', 'Image nette': 'Sharp image', 'Image floue': 'Blurred image', 'Supprimée': 'Suppressed', 'Lunettes': 'Glasses', 'Atropine': 'Atropine', 'ou atropine': 'or atropine',
    'Papille': 'Disc', 'Zone I': 'Zone I', 'Zone II': 'Zone II', 'Zone III': 'Zone III', 'Rétine sans vaisseaux': 'Avascular retina', 'Crête': 'Ridge', 'Décollement': 'Detachment', 'Laser': 'Laser', 'Anti-VEGF': 'Anti-VEGF',
    'J0': 'D0', 'J1': 'D1', 'J2': 'D2', 'J5': 'D5', 'J14': 'D14', 'Chimique': 'Chemical', 'Gonocoque': 'Gonococcus', 'Chlamydia': 'Chlamydia', 'Ulcère': 'Ulcer', 'Pneumonie': 'Pneumonia', 'Ceftriaxone': 'Ceftriaxone',
    'Sac lacrymal': 'Lacrimal sac', 'Canal lacrymonasal': 'Nasolacrimal duct', 'Membrane de Hasner': 'Valve of Hasner', 'Nez': 'Nose', 'Larmes': 'Tears', 'Sonde': 'Probe' });

  /* ---------- tokens and primitives (same conventions as figures-mech.js / figures-retine.js) ---------- */
  var C = 'var(--cobalt)', CW = 'var(--cobalt-wash)', INK = 'var(--ink)', I2 = 'var(--ink-2)', I3 = 'var(--ink-3)', SUNK = 'var(--sunk)', SURF = 'var(--surface)', LN = 'var(--line)', FL = 'var(--fluo)', EDGE = 'var(--edge)', RED = 'var(--urgent)', HY = 'var(--hy)';
  var SCL = 'var(--t-sclera)', SCLE = 'var(--t-sclera-edge)', IRIS = 'var(--t-iris)', IRIS2 = 'var(--t-iris-2)', PUP = 'var(--night-1)', FUN = 'var(--t-fundus)', FUN2 = 'var(--t-fundus-2)', RET = 'var(--t-retina)',
    SKIN = 'var(--t-skin)', LID = 'var(--t-lid)', LENS = 'var(--t-lens)', LENSE = 'var(--t-lens-edge)', DISC = 'var(--t-disc)', ART = 'var(--t-artery)', VEIN = 'var(--t-vein)', CONJ = 'var(--t-conj)', CORN = 'var(--t-cornea-edge)';
  var uid = 0;
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function n1(v) { return Math.round(v * 10) / 10; }
  function at(o) { var s = ''; for (var k in o) if (o[k] != null && o[k] !== false) s += ' ' + k + '="' + o[k] + '"'; return s; }
  function P(d, fill, stroke, sw, x) { return '<path d="' + d + '"' + at({ fill: fill || 'none', stroke: stroke, 'stroke-width': stroke ? (sw || 1.5) : null }) + (x || '') + '/>'; }
  function O(cx, cy, r, fill, stroke, sw, x) { return '<circle' + at({ cx: n1(cx), cy: n1(cy), r: r, fill: fill || 'none', stroke: stroke, 'stroke-width': stroke ? (sw || 1.5) : null }) + (x || '') + '/>'; }
  function E(cx, cy, rx, ry, fill, stroke, sw, x) { return '<ellipse' + at({ cx: n1(cx), cy: n1(cy), rx: rx, ry: ry, fill: fill || 'none', stroke: stroke, 'stroke-width': stroke ? (sw || 1.5) : null }) + (x || '') + '/>'; }
  function R(x, y, w, h, fill, stroke, sw, rx, xx) { return '<rect' + at({ x: n1(x), y: n1(y), width: n1(w), height: n1(h), rx: rx, fill: fill || 'none', stroke: stroke, 'stroke-width': stroke ? (sw || 1.5) : null }) + (xx || '') + '/>'; }
  function Ln(x1, y1, x2, y2, stroke, sw, x) { return '<line' + at({ x1: n1(x1), y1: n1(y1), x2: n1(x2), y2: n1(y2), stroke: stroke || I3, 'stroke-width': sw || 1.5, 'stroke-linecap': 'round' }) + (x || '') + '/>'; }
  function T(x, y, s, anchor, cls) { return '<text class="' + (cls || 'lbl-sm') + '" x="' + n1(x) + '" y="' + n1(y) + '" text-anchor="' + (anchor || 'middle') + '">' + esc(fx0(s)) + '</text>'; }
  function Tb(x, y, s, anchor) { var t = fx0(s), w = t.length * 5.6 + 8, x0 = anchor === 'middle' ? x - w / 2 : anchor === 'end' ? x - w + 4 : x - 4; return R(x0, y - 11, w, 15, SURF, null, 0, 3, ' fill-opacity=".9"') + T(x, y, s, anchor || 'start'); }
  function head(x, y, ang, col, sz) { sz = sz || 7; var a = ang * Math.PI / 180, b = 0.5; var p1 = [x - sz * Math.cos(a - b), y - sz * Math.sin(a - b)], p2 = [x - sz * Math.cos(a + b), y - sz * Math.sin(a + b)]; return '<path d="M' + n1(x) + ',' + n1(y) + ' L' + n1(p1[0]) + ',' + n1(p1[1]) + ' L' + n1(p2[0]) + ',' + n1(p2[1]) + ' Z" fill="' + (col || C) + '"/>'; }
  function Ar(d, x, y, ang, col, sw, dash) { return P(d, 'none', col || C, sw || 2, ' stroke-linecap="round"' + (dash ? ' stroke-dasharray="' + dash + '"' : '')) + head(x, y, ang, col || C, (sw || 2) * 3.4); }
  function arL(x1, y1, x2, y2, col, sw, dash) { return Ar('M' + n1(x1) + ',' + n1(y1) + ' L' + n1(x2) + ',' + n1(y2), x2, y2, Math.atan2(y2 - y1, x2 - x1) * 180 / Math.PI, col, sw, dash); }
  function flP(d, sw) { return P(d, 'none', EDGE, (sw || 3) + 3, ' stroke-linecap="round" stroke-linejoin="round"') + P(d, 'none', FL, sw || 3, ' stroke-linecap="round" stroke-linejoin="round"'); }
  function flO(cx, cy, r) { return O(cx, cy, r, 'none', EDGE, 5.5) + O(cx, cy, r, 'none', FL, 3); }
  function flArrow(x1, y1, x2, y2) { return arL(x1, y1, x2, y2, EDGE, 5) + arL(x1, y1, x2, y2, FL, 2.6); }
  function svg(inner, label) { return '<svg viewBox="0 0 360 200" role="img" aria-label="' + esc(label) + '" focusable="false">' + inner + '</svg>'; }
  if (typeof FS !== 'undefined') { P = FS.P; O = FS.O; E = FS.E; R = FS.R; Ln = FS.Ln; T = FS.T; Tb = FS.Tb; head = FS.head; Ar = FS.Ar; arL = FS.arL; flP = FS.flP; flO = FS.flO; svg = FS.svg; } // figure style « Pictogramme » (src/fig-style.js)
  function pol(cx, cy, r, deg) { var a = deg * Math.PI / 180; return [cx + r * Math.cos(a), cy + r * Math.sin(a)]; }
  function pt(p) { return n1(p[0]) + ',' + n1(p[1]); }

  /* ---------- kit 1: a pair of eyes seen from the front, no face (OD on the viewer's left) ----------
     o.cx [x OD, x OG], o.cy, o.w half-width, o.h half-height; per eye (arrays [OD, OG]):
     refl 'red'|'bright'|'white'|'dark'|'spot'|null (pupil glow at 1 m in the dark), dev px (+ = nasal, − = temporal), vdev px (+ = up).
     o.cr = corneal light reflex (Hirschberg), o.epi = epicanthal folds, o.cover 'OD'|'OG', o.move {eye, dx} refixation arrow,
     o.light 'pen'|'scope', o.dark = dark room, o.hl 'refl0'|'refl1'|'cr0'|'cr1'|'move'|'epi'|'cover'. */
  function eyes(o) {
    o = o || {}; var s = '', cxs = o.cx || [118, 242], cy = o.cy || 96, w = o.w || 50, h = o.h || 24, ir = o.ir || 17, pr = o.pr || (o.dark ? 8.5 : 6);
    var x0 = Math.max(4, cxs[0] - w - 22), x1 = cxs[1] + w + 22;
    s += R(x0, cy - h - 26, x1 - x0, 2 * h + 52, o.dark ? 'var(--night-1)' : 'var(--fg-wash)', null, 0, 26); // neutral panel, not a face
    for (var e = 0; e < 2; e++) {
      var cx = cxs[e], nas = e === 0 ? 1 : -1, dev = (o.dev || [0, 0])[e] || 0, vdev = (o.vdev || [0, 0])[e] || 0, ix = cx + nas * dev, iy = cy - vdev;
      var almond = 'M' + n1(cx - w) + ',' + cy + ' Q' + cx + ',' + n1(cy - 2 * h) + ' ' + n1(cx + w) + ',' + cy + ' Q' + cx + ',' + n1(cy + 2 * h) + ' ' + n1(cx - w) + ',' + cy + ' Z';
      var id = 'pdc' + (++uid);
      s += '<clipPath id="' + id + '"><path d="' + almond + '"/></clipPath>';
      s += P(almond, SCL, null, 0);
      s += '<g clip-path="url(#' + id + ')">' + O(ix, iy, ir, IRIS, IRIS2, 1.4);
      var rf = (o.refl || [])[e], pc = PUP;
      if (rf === 'red') pc = FUN; else if (rf === 'bright') pc = RET; else if (rf === 'white') pc = SCL; else if (rf === 'dark') pc = FUN2;
      s += O(ix, iy, pr, pc, rf === 'white' ? SCLE : null, 1);
      if (rf === 'spot') s += O(ix, iy, pr, FUN) + E(ix - 1.5, iy - 1, 3.4, 2.6, PUP);
      if (o.cr) s += O(cx + nas * 0.8, cy, o.crr || 2.8, SCL, EDGE, 0.9);
      if (o.epi) s += P('M' + n1(cx + nas * w * 0.55) + ',' + n1(cy - h * 1.3) + ' Q' + n1(cx + nas * w * 0.2) + ',' + cy + ' ' + n1(cx + nas * w * 0.55) + ',' + n1(cy + h * 1.3) + ' L' + n1(cx + nas * (w + 4)) + ',' + n1(cy + h) + ' L' + n1(cx + nas * (w + 4)) + ',' + n1(cy - h) + ' Z', SKIN, null, 0);
      s += '</g>';
      s += P(almond, 'none', LID, 2.4);
      if (o.labels !== false) s += T(cx, cy + h + 20, e === 0 ? 'OD' : 'OG', 'middle', (o.big ? 'lbl' : 'lbl-sm') + ' lbl-b' + (o.dark ? ' lbl-white' : ''));
      var hlR = o.hl === 'refl' + e || o.hl === 'refl01', hlC = o.hl === 'cr' + e || o.hl === 'cr01';
      if (hlR) s += flO(ix, iy, pr + 6);
      if (hlC) s += flO(cx + nas * 0.8, cy, 8);
      if (o.epi && o.hl === 'epi') s += flP('M' + n1(cx + nas * w * 0.55) + ',' + n1(cy - h * 1.1) + ' Q' + n1(cx + nas * w * 0.2) + ',' + cy + ' ' + n1(cx + nas * w * 0.55) + ',' + n1(cy + h * 1.1), 2.6);
      if (o.cover === (e === 0 ? 'OD' : 'OG')) {
        s += R(cx - w - 8, cy - h - 18, 2 * w + 16, 2 * h + 36, 'var(--ink-2)', o.hl === 'cover' ? FL : EDGE, o.hl === 'cover' ? 3 : 1.5, 10, ' fill-opacity=".92"');
        s += T(cx, cy + 4, 'Cache', 'middle', 'lbl-sm lbl-b lbl-white');
      }
    }
    if (o.move) { var me = o.move.eye === 'OG' ? 1 : 0, mcx = cxs[me], my = cy - h - 12; s += (o.hl === 'move' ? flArrow(mcx - o.move.dx / 2, my, mcx + o.move.dx / 2, my) : arL(mcx - o.move.dx / 2, my, mcx + o.move.dx / 2, my, C, 2.2)); }
    if (o.light === 'pen') s += R(173, 18, 14, 22, I2, EDGE, 1, 3) + P('M175,40 L180,48 L185,40 Z', FL, EDGE, 1) + T(180, 14, 'Lumière', 'middle', 'lbl-sm');
    if (o.light === 'scope') s += R(170, 14, 20, 26, I2, EDGE, 1, 4) + O(180, 27, 5, 'var(--night-1)', FL, 1.6) + T(180, 10, 'Lumière', 'middle', 'lbl-sm');
    return s;
  }

  /* ---------- kit 2: the light path in one eye (sagittal, cornea left) ---------- */
  function globe(o) {
    o = o || {}; var s = '', gx = o.gx || 294, gy = o.gy || 100, r = o.r || 46;
    s += O(gx, gy, r, SURF, SCLE, 1.6) + O(gx, gy, r - 4, 'none', RET, 3);
    s += P('M' + n1(gx - r + 8) + ',' + n1(gy - 24) + ' Q' + n1(gx - r - 12) + ',' + gy + ' ' + n1(gx - r + 8) + ',' + n1(gy + 24), 'none', CORN, 2.2); // cornea
    s += E(gx - r + 22, gy, 6, 16, o.cat ? SCL : LENS, o.cat ? SCLE : LENSE, 1.2) + (o.cat ? E(gx - r + 22, gy, 4, 10, SCLE) : ''); // lens
    s += P('M' + n1(gx + r - 2) + ',' + n1(gy - 6) + ' L' + n1(gx + r + 22) + ',' + n1(gy - 9) + ' L' + n1(gx + r + 22) + ',' + n1(gy + 9) + ' L' + n1(gx + r - 2) + ',' + n1(gy + 6), SUNK, I3, 1.2); // optic nerve
    if (o.tumor) { var tp = pol(gx, gy, r - 14, o.tumorAt || 8); s += E(tp[0], tp[1], 14, 18, SCL, o.hl === 'tumor' ? EDGE : SCLE, 1.4) + O(tp[0] - 3, tp[1] - 5, 2, SCLE) + O(tp[0] + 4, tp[1] + 4, 1.6, SCLE); if (o.hl === 'tumor') s += flO(tp[0], tp[1], 22); }
    if (o.ray) { // light in from the left, back out through the pupil
      var back = o.ray === 'white' ? SCLE : FUN;
      s += arL(gx - r - 34, gy - 8, gx - r + 26, gy - 4, I3, 1.6) + (o.ray === 'none' ? '' : arL(gx - r + 26, gy + 6, gx - r - 34, gy + 10, o.hl === 'ray' ? EDGE : back, o.hl === 'ray' ? 4 : 2.6) + (o.hl === 'ray' ? arL(gx - r + 26, gy + 6, gx - r - 34, gy + 10, FL, 2.2) : ''));
    }
    return s;
  }

  /* ---------- kit 3: premature retina seen en face (right eye: disc nasal = right), zones centred on the disc ---------- */
  var FX = 150, FY = 100, FR = 84, DX = 172, DY = 100; // ora circle, disc
  function fundus(o) {
    o = o || {}; var s = '', id = 'pfc' + (++uid);
    s += '<clipPath id="' + id + '"><circle cx="' + FX + '" cy="' + FY + '" r="' + FR + '"/></clipPath>';
    s += O(FX, FY, FR, FUN, I3, 1.2);
    s += '<g clip-path="url(#' + id + ')">';
    var vr = o.mature ? 120 : (o.vr || 46); // vascular front, radius from the disc
    if (!o.mature) s += P('M' + (FX - FR) + ',' + (FY - FR) + ' h' + 2 * FR + ' v' + 2 * FR + ' h-' + 2 * FR + ' Z M' + n1(DX + vr) + ',' + DY + ' A' + vr + ',' + vr + ' 0 1,0 ' + n1(DX - vr) + ',' + DY + ' A' + vr + ',' + vr + ' 0 1,0 ' + n1(DX + vr) + ',' + DY + ' Z', SURF, null, 0, ' fill-opacity="' + (o.hl === 'avasc' ? '.62' : '.5') + '" fill-rule="evenodd"');
    if (o.vegf) [[90, 60], [84, 128], [108, 160], [118, 34], [204, 160], [210, 40], [80, 96], [132, 172], [100, 84]].forEach(function (q) { s += O(q[0], q[1], 3.4, o.hl === 'vegf' ? FL : HY, o.hl === 'vegf' ? EDGE : null, 1.2); });
    [[-150, 1], [-110, -1], [150, -1], [110, 1], [-35, 1], [35, -1], [190, 1]].forEach(function (v, i) { // vessels from the disc to the front
      var a = v[0], L = Math.min(vr - 2, 118), d = 'M' + DX + ',' + DY, n = 10;
      for (var k = 1; k <= n; k++) { var t = k / n, rr = 6 + (L - 6) * t, off = o.plus ? Math.sin(t * Math.PI * 4) * 4.2 * (1 - t * 0.6) * v[1] : 0, p = pol(DX, DY, rr, a + off * 2); d += ' L' + pt(p); }
      var col = i % 2 ? VEIN : ART, sw = o.plus && L > 0 ? (i % 2 ? 3.4 : 2.8) : (i % 2 ? 1.8 : 1.4);
      s += P(d, 'none', col, sw, ' stroke-linecap="round" stroke-linejoin="round"');
      if (o.plus && o.hl === 'plus' && i < 4) s += P(d, 'none', FL, 0.9, ' stroke-linecap="round" stroke-opacity=".9"');
    });
    if (o.ridge) { // ridge at the vascular front (stage 2), tufts on it (stage 3)
      var ra = 'M' + n1(DX + vr * Math.cos(-2.6)) + ',' + n1(DY + vr * Math.sin(-2.6)) + ' A' + vr + ',' + vr + ' 0 0,0 ' + n1(DX + vr * Math.cos(2.6)) + ',' + n1(DY + vr * Math.sin(2.6));
      s += o.hl === 'ridge' ? flP(ra, 4) : P(ra, 'none', DISC, 5, ' stroke-linecap="round"');
      if (o.ridge === 3) for (var q = -140; q <= 140; q += 28) { var tp = pol(DX, DY, vr + 3, 180 + q * 0.62); s += O(tp[0], tp[1], 2.6, ART, null, 0, ' fill-opacity=".85"'); }
    }
    if (o.detach) s += E(FX - 34, FY + 6, 26, 40, SURF, o.hl === 'detach' ? EDGE : I2, o.hl === 'detach' ? 2.4 : 1.4, ' fill-opacity=".55" stroke-dasharray="4 3"') + (o.hl === 'detach' ? flO(FX - 34, FY + 6, 30) : '');
    if (o.laser) for (var lz = 0; lz < 26; lz++) { var la = 120 + lz * 4.6, lr = vr + 10 + (lz % 3) * 9, lp = pol(DX, DY, lr, la); s += O(lp[0], lp[1], 2.4, o.hl === 'laser' ? FL : 'var(--t-pigment)', o.hl === 'laser' ? EDGE : null, 0.8); }
    s += '</g>';
    if (o.zones) { // zone I (2 × disc–fovea), zone II (to the nasal ora), zone III = temporal crescent
      s += O(DX, DY, 30, 'none', I2, 1.2, ' stroke-dasharray="4 3"') + O(DX, DY, FR - (DX - FX), 'none', I2, 1.2, ' stroke-dasharray="4 3"');
      s += Tb(DX + 2, DY + 24, 'Zone I', 'middle') + Tb(DX - 4, DY - 70, 'Zone II', 'middle') + Tb(FX - FR + 4, FY + 4, 'Zone III', 'start');
    }
    s += O(DX, DY, 7, DISC, 'var(--t-disc-rim)', 1) + O(FX + 2, FY, 2.4, FUN2);
    if (o.label) s += Tb(28, 26, o.label, 'start');
    return s;
  }

  /* ---------- kit 4: two eyes → two images → visual cortex (amblyopia) ---------- */
  function glyphE(x, y, sz, col, op) { var u = sz / 5; return P('M' + n1(x) + ',' + n1(y) + ' h' + n1(4 * u) + ' v' + n1(u) + ' h' + n1(-3 * u) + ' v' + n1(u) + ' h' + n1(2.4 * u) + ' v' + n1(u) + ' h' + n1(-2.4 * u) + ' v' + n1(u) + ' h' + n1(3 * u) + ' v' + n1(u) + ' h' + n1(-4 * u) + ' Z', col, null, 0, op != null ? ' fill-opacity="' + op + '"' : ''); }
  function brain(o) {
    o = o || {}; var s = '', ys = [62, 138];
    for (var e = 0; e < 2; e++) {
      var y = ys[e], weak = o.weak === e, ex = 40;
      s += E(ex, y, 26, 13, SCL, LID, 2) + O(ex + (weak && o.turn ? 8 : 0), y, 8, IRIS) + O(ex + (weak && o.turn ? 8 : 0), y, 3.4, PUP);
      s += T(ex, y + 28, e === 0 ? 'OD' : 'OG', 'middle', 'lbl-sm lbl-b');
      if (o.patch === e) s += E(ex, y, 30, 17, 'var(--ink-2)', o.hl === 'patch' ? FL : EDGE, o.hl === 'patch' ? 3 : 1.4) + T(ex, y + 4, 'Cache', 'middle', 'lbl-sm lbl-b lbl-white');
      if (o.drop === e) s += P('M' + (ex - 22) + ',' + (y - 44) + ' q6,9 0,13 q-6,-4 0,-13 Z', o.hl === 'drop' ? FL : C, EDGE, 1) + T(ex - 12, y - 33, 'ou atropine', 'start', 'lbl-sm');
      if (o.glasses === e) s += O(ex, y, 22, 'none', o.hl === 'glasses' ? FL : INK, o.hl === 'glasses' ? 3 : 2) + (o.hl === 'glasses' ? O(ex, y, 22, 'none', EDGE, 1, ' stroke-dasharray="2 3"') : '');
      var blur = weak && !o.fixed, ix = 132, iy = y - 18;
      s += R(ix - 6, iy - 6, 48, 48, SURF, LN, 1.2, 6);
      if (blur) s += glyphE(ix + 3, iy + 3, 30, INK, 0.22) + glyphE(ix + 6, iy + 5, 30, INK, 0.22) + glyphE(ix + 1, iy + 6, 30, INK, 0.2);
      else s += glyphE(ix + 4, iy + 4, 30, INK);
      var sup = weak && o.suppress, line = 'M74,' + y + ' L120,' + y;
      s += P(line, 'none', I3, 1.6);
      var path = 'M182,' + y + ' Q238,' + y + ' 262,' + (100 + (e ? 14 : -14));
      s += sup ? P(path, 'none', I3, 2, ' stroke-dasharray="3 5"') : Ar(path, 262, 100 + (e ? 14 : -14), e ? -32 : 32, C, 2.2);
      if (sup) { var cxs = 226, cys = y + (e ? -10 : 10); s += (o.hl === 'suppress' ? flP('M' + (cxs - 7) + ',' + (cys - 7) + ' L' + (cxs + 7) + ',' + (cys + 7) + ' M' + (cxs + 7) + ',' + (cys - 7) + ' L' + (cxs - 7) + ',' + (cys + 7), 3) : P('M' + (cxs - 6) + ',' + (cys - 6) + ' L' + (cxs + 6) + ',' + (cys + 6) + ' M' + (cxs + 6) + ',' + (cys - 6) + ' L' + (cxs - 6) + ',' + (cys + 6), 'none', RED, 2.4)) + Tb(cxs, cys + (e ? -14 : 24), 'Supprimée', 'middle'); }
      if (o.hl === 'img' + e) s += flO(ix + 18, iy + 18, 30);
    }
    s += P('M268,72 Q300,54 330,74 Q350,100 330,126 Q300,146 268,128 Q256,100 268,72 Z', CW, C, 1.6) + T(300, 104, 'Cortex visuel', 'middle', 'lbl-sm lbl-b');
    if (o.hl === 'cortex') s += flO(300, 100, 40);
    if (o.age) s += Tb(262, 186, o.age, 'middle');
    return s;
  }

  /* ---------- kit 5: neonatal eye + day timeline (ophthalmia neonatorum) ---------- */
  var TL = { x0: 24, x1: 336, y: 168 }, DAYX = { 0: 24, 1: 60, 2: 96, 5: 168, 14: 300 };
  function nbEye(o) {
    o = o || {}; var s = '', cx = 180, cy = 70, w = 62, h = 20, sw = o.swell || 0;
    s += R(cx - w - 26, cy - h - 34, 2 * w + 52, 2 * h + 66, 'var(--fg-wash)', null, 0, 22);
    if (sw) for (var k = 1; k <= sw + 1; k++) s += P('M' + (cx - w + 6) + ',' + n1(cy - 6 - k * 7) + ' Q' + cx + ',' + n1(cy - 2 * h - 4 - k * 9) + ' ' + (cx + w - 6) + ',' + n1(cy - 6 - k * 7), 'none', LID, 3, ' stroke-linecap="round"') + (k <= sw ? P('M' + (cx - w + 12) + ',' + n1(cy + 8 + k * 6) + ' Q' + cx + ',' + n1(cy + 2 * h + k * 7) + ' ' + (cx + w - 12) + ',' + n1(cy + 8 + k * 6), 'none', LID, 3, ' stroke-linecap="round"') : '');
    var open = sw > 1 ? 0.45 : 1, almond = 'M' + (cx - w) + ',' + cy + ' Q' + cx + ',' + n1(cy - 2 * h * open) + ' ' + (cx + w) + ',' + cy + ' Q' + cx + ',' + n1(cy + 2 * h * open) + ' ' + (cx - w) + ',' + cy + ' Z';
    s += P(almond, o.red ? CONJ : SCL, null, 0);
    if (open > 0.5) s += O(cx, cy, 15, IRIS) + O(cx, cy, 5.5, PUP) + (o.ulcer ? O(cx + 4, cy - 3, 5, SCL, o.hl === 'ulcer' ? EDGE : SCLE, 1) + (o.hl === 'ulcer' ? flO(cx + 4, cy - 3, 11) : '') : '');
    s += P(almond, 'none', LID, 2.4);
    if (o.pus === 'heavy') { // thick creamy band on the lid margin, spilling down the cheek in two drips
      s += P('M' + (cx - w + 8) + ',' + (cy + 2) + ' Q' + cx + ',' + (cy + 16) + ' ' + (cx + w - 8) + ',' + (cy + 2) + ' Q' + cx + ',' + (cy + 26) + ' ' + (cx - w + 8) + ',' + (cy + 2) + ' Z', 'var(--t-lens)', LENSE, 1.2);
      s += P('M' + (cx - 22) + ',' + (cy + 14) + ' q-3,14 0,24 q5,4 7,-4 q-1,-10 -1,-20 Z M' + (cx + 16) + ',' + (cy + 15) + ' q-2,10 0,16 q4,3 6,-3 q-1,-7 -1,-13 Z', 'var(--t-lens)', LENSE, 1.2);
      if (o.hl === 'pus') s += flO(cx - 6, cy + 18, 26);
    }
    if (o.pus === 'muco') { // thinner strand on the lower margin, a blob at the inner corner
      s += P('M' + (cx - w + 14) + ',' + (cy + 4) + ' Q' + cx + ',' + (cy + 12) + ' ' + (cx + w - 14) + ',' + (cy + 4), 'none', 'var(--t-lens)', 3.4, ' stroke-linecap="round"') + E(cx + w - 6, cy + 3, 7, 5, 'var(--t-lens)', LENSE, 1);
      if (o.hl === 'pus') s += flO(cx + w - 6, cy + 4, 14);
    }
    if (o.tear) s += P('M' + (cx - 58) + ',' + (cy + 6) + ' q4,10 0,18 q-4,-8 0,-18 Z', CW, C, 1);
    return s;
  }
  function timeline(o) {
    o = o || {}; var s = '', y = TL.y;
    s += Ln(TL.x0, y, TL.x1, y, I3, 2);
    [0, 1, 2, 5, 14].forEach(function (d) { s += Ln(DAYX[d], y - 5, DAYX[d], y + 5, I3, 1.6) + T(DAYX[d], y + 20, 'J' + d, 'middle', 'lbl-sm'); });
    var win = { chem: [0, 1, 'Chimique'], gono: [2, 5, 'Gonocoque'], chla: [5, 14, 'Chlamydia'] };
    Object.keys(win).forEach(function (k) {
      var a = DAYX[win[k][0]], b = DAYX[win[k][1]], on = o.on === k;
      s += R(a + 2, y - 16, b - a - 4, 10, on ? FL : CW, on ? EDGE : null, 1.4, 4) + (on ? T((a + b) / 2, y - 22, win[k][2], 'middle', 'lbl-sm lbl-b') : '');
    });
    return s;
  }

  /* ---------- kit 6: lacrimal drainage (front view of the inner canthus, schematic) ---------- */
  function lacri(o) {
    o = o || {}; var s = '';
    s += R(20, 14, 320, 172, 'var(--fg-wash)', null, 0, 20);
    s += P('M70,58 Q140,20 210,58 Q140,96 70,58 Z', SCL, LID, 2.2) + O(140, 58, 13, IRIS) + O(140, 58, 5, PUP); // eye
    s += O(214, 52, 2.6, EDGE) + O(214, 66, 2.6, EDGE); // puncta
    s += P('M214,52 L236,50 M214,66 L236,66', 'none', CW, 5, ' stroke-linecap="round"') + P('M214,52 L236,50 M214,66 L236,66', 'none', C, 1.2);
    s += R(234, 40, 22, 40, CW, C, 1.4, 10); // sac
    s += P('M245,80 L249,152', 'none', CW, 10, ' stroke-linecap="round"') + P('M245,80 L249,152', 'none', C, 1.2); // duct
    s += P('M228,160 Q252,150 280,164', 'none', I3, 1.6) + T(300, 168, 'Nez', 'start', 'lbl-sm');
    if (o.block) s += R(241, 146, 16, 7, o.hl === 'block' ? FL : RED, EDGE, 1.2, 2);
    if (o.fill) s += R(236, 44, 18, 32, 'var(--t-lens)', null, 0, 8, ' fill-opacity=".8"');
    if (o.tears) s += P('M120,86 q4,10 0,18 q-4,-8 0,-18 Z M150,90 q4,10 0,18 q-4,-8 0,-18 Z', CW, C, 1);
    if (o.massage) s += (o.hl === 'massage' ? flArrow(268, 44, 268, 86) : arL(268, 44, 268, 86, C, 2.2)) + T(276, 40, 'Massage', 'start', 'lbl-sm');
    if (o.probe) s += P('M300,36 L236,52 L247,150', 'none', o.hl === 'probe' ? FL : I2, o.hl === 'probe' ? 3 : 2) + T(300, 30, 'Sonde', 'middle', 'lbl-sm');
    if (o.labels) s += Tb(245, 32, 'Sac lacrymal', 'middle') + Tb(238, 112, 'Canal lacrymonasal', 'end') + Tb(238, 146, 'Membrane de Hasner', 'end');
    return s;
  }

  function reg(id, steps, en) { if (en) addEN(en); W.OPH.mech[id] = { steps: steps.map(function (st) { var lab = fx0(st[1]); return { svg: svg(st[0], lab), label: st[1] }; }) }; }

  /* ===== G1 · Leucocorie et rétinoblastome ===== */
  var EY = { cx: [56, 152], cy: 100, w: 36, h: 17, ir: 13, pr: 8, dark: true };
  function ey(x) { var o = {}; for (var k in EY) o[k] = EY[k]; for (var j in x) o[j] = x[j]; return o; }
  reg('p-leucocorie', [
    [eyes(ey({ refl: ['red', 'red'], hl: 'refl01' })) + globe({ ray: 'red' }), 'Lumière renvoyée par le fond rouge : deux reflets égaux'],
    [eyes(ey({ refl: ['white', 'red'] })) + globe({ ray: 'white', tumor: true, hl: 'tumor' }), 'Une tumeur blanche de la rétine renvoie du blanc'],
    [eyes(ey({ refl: ['white', 'red'], hl: 'refl0' })) + globe({ ray: 'white', tumor: true, hl: 'ray' }), 'Reflet blanc d’un œil : leucocorie, urgence'],
    [eyes(ey({ refl: ['white', 'red'], dev: [9, 0], hl: 'refl0' })) + globe({ ray: 'white', tumor: true }), 'L’œil qui voit mal dévie : strabisme'],
    [eyes(ey({ refl: ['red', 'spot'], hl: 'refl1' })) + globe({ ray: 'none', cat: true }), 'Cristallin opaque : reflet absent ou taché']
  ], {
    'Lumière renvoyée par le fond rouge : deux reflets égaux': 'Light returned by the red fundus: two equal reflexes',
    'Une tumeur blanche de la rétine renvoie du blanc': 'A white retinal tumour sends back white light',
    'Reflet blanc d’un œil : leucocorie, urgence': 'White reflex in one eye: leukocoria, an emergency',
    'L’œil qui voit mal dévie : strabisme': 'The eye that sees poorly drifts: strabismus',
    'Cristallin opaque : reflet absent ou taché': 'Opaque lens: absent or spotted reflex'
  });

  /* ===== G2 · Strabisme de l'enfant ===== */
  reg('p-strabisme', [
    [eyes({ cr: true, light: 'pen', hl: 'cr0' }), 'Yeux alignés : reflets centrés et symétriques'],
    [eyes({ cr: true, light: 'pen', dev: [12, 0], hl: 'cr0' }), 'Ésotropie : œil tourné en dedans, reflet décalé en dehors'],
    [eyes({ cr: true, dev: [12, 0], cover: 'OG', hl: 'cover' }), 'On cache l’œil qui fixe et on regarde l’autre'],
    [eyes({ cr: true, dev: [0, 0], cover: 'OG', move: { eye: 'OD', dx: -26 }, hl: 'move' }), 'L’œil dévié bouge en dehors pour fixer : vraie ésotropie'],
    [eyes({ cr: true, epi: true, light: 'pen', hl: 'epi' }), 'Pseudo-strabisme : replis de peau, reflets centrés']
  ], {
    'Yeux alignés : reflets centrés et symétriques': 'Aligned eyes: centred, symmetric reflexes',
    'Ésotropie : œil tourné en dedans, reflet décalé en dehors': 'Esotropia: eye turned in, reflex shifted outward',
    'On cache l’œil qui fixe et on regarde l’autre': 'Cover the fixing eye and watch the other one',
    'L’œil dévié bouge en dehors pour fixer : vraie ésotropie': 'The deviated eye moves out to fixate: true esotropia',
    'Pseudo-strabisme : replis de peau, reflets centrés': 'Pseudostrabismus: skin folds, centred reflexes'
  });

  /* ===== G3 · Amblyopie ===== */
  reg('p-amblyopie', [
    [brain({ hl: 'cortex' }), 'Deux images nettes : le cerveau les fusionne'],
    [brain({ weak: 1, hl: 'img1' }), 'Un œil envoie une image floue ou déviée'],
    [brain({ weak: 1, suppress: true, hl: 'suppress' }), 'Le cerveau l’ignore : la vision de cet œil ne se développe pas'],
    [brain({ weak: 1, suppress: true, fixed: true, glasses: 1, hl: 'glasses' }), 'Lunettes d’abord : l’image redevient nette'],
    [brain({ weak: 1, fixed: true, glasses: 1, patch: 0, drop: 0, hl: 'patch', age: 'Avant 7 ans : meilleur gain' }), 'Cache ou atropine sur le bon œil : l’autre travaille']
  ], {
    'Deux images nettes : le cerveau les fusionne': 'Two sharp images: the brain fuses them',
    'Un œil envoie une image floue ou déviée': 'One eye sends a blurred or misaligned image',
    'Le cerveau l’ignore : la vision de cet œil ne se développe pas': 'The brain ignores it: that eye’s vision fails to develop',
    'Lunettes d’abord : l’image redevient nette': 'Glasses first: the image becomes sharp again',
    'Cache ou atropine sur le bon œil : l’autre travaille': 'Patch or atropine on the good eye: the other one works',
    'Avant 7 ans : meilleur gain': 'Before 7: best gain'
  });

  /* ===== G4 · Rétinopathie du prématuré ===== */
  reg('p-rop', [
    [fundus({ zones: true, hl: 'avasc' }), 'Prématuré : la périphérie n’a pas encore de vaisseaux'],
    [fundus({ vegf: true, hl: 'vegf', label: 'VEGF' }), 'Rétine en manque d’oxygène : le VEGF monte'],
    [fundus({ ridge: 3, hl: 'ridge' }), 'À la frontière, une crête puis des néovaisseaux'],
    [fundus({ ridge: 3, plus: true, hl: 'plus' }), 'Maladie « plus » : vaisseaux dilatés et tortueux'],
    [fundus({ ridge: 3, plus: true, detach: true, hl: 'detach' }), 'Sans traitement : traction et décollement']
  ], {
    'Prématuré : la périphérie n’a pas encore de vaisseaux': 'Preterm: the periphery has no vessels yet',
    'Rétine en manque d’oxygène : le VEGF monte': 'Oxygen-starved retina: VEGF rises',
    'À la frontière, une crête puis des néovaisseaux': 'At the border, a ridge, then new vessels',
    'Maladie « plus » : vaisseaux dilatés et tortueux': 'Plus disease: dilated, tortuous vessels',
    'Sans traitement : traction et décollement': 'Untreated: traction and detachment', 'VEGF': 'VEGF'
  });

  /* ===== G5 · Conjonctivite du nouveau-né ===== */
  reg('p-conjonctivite-nn', [
    [nbEye({ red: true, tear: true }) + timeline({ on: 'chem' }), 'Jour 1 : irritation chimique, discrète et brève'],
    [nbEye({ red: true, swell: 2, pus: 'heavy', hl: 'pus' }) + timeline({ on: 'gono' }), 'Jours 2 à 5 : gonocoque, pus abondant, paupières tendues'],
    [nbEye({ red: true, ulcer: true, hl: 'ulcer' }) + timeline({ on: 'gono' }), 'Le gonocoque traverse la cornée en 24 à 48 h'],
    [nbEye({ red: true, swell: 1, pus: 'muco', hl: 'pus' }) + timeline({ on: 'chla' }), 'Jours 5 à 14 : chlamydia, écoulement mucopurulent'],
    [nbEye({ red: true, pus: 'muco' }) + timeline({ on: 'chla' }) + Tb(312, 40, 'Pneumonie', 'middle'), 'Chlamydia : traitement par la bouche (pneumonie possible)']
  ], {
    'Jour 1 : irritation chimique, discrète et brève': 'Day 1: chemical irritation, mild and brief',
    'Jours 2 à 5 : gonocoque, pus abondant, paupières tendues': 'Days 2 to 5: gonococcus, copious pus, tense lids',
    'Le gonocoque traverse la cornée en 24 à 48 h': 'Gonococcus can perforate the cornea in 24 to 48 h',
    'Jours 5 à 14 : chlamydia, écoulement mucopurulent': 'Days 5 to 14: chlamydia, mucopurulent discharge',
    'Chlamydia : traitement par la bouche (pneumonie possible)': 'Chlamydia: oral treatment (pneumonia possible)'
  });

  /* ===== G6 · Obstruction congénitale du canal lacrymonasal ===== */
  reg('p-larmoiement-bebe', [
    [lacri({ labels: true }), 'Les larmes descendent du sac vers le nez'],
    [lacri({ block: true, fill: true, tears: true, hl: 'block' }), 'Membrane de Hasner fermée : larmes et mucus stagnent'],
    [lacri({ block: true, fill: true, massage: true, hl: 'massage' }), 'Massage du sac : la pression peut ouvrir la membrane'],
    [lacri({ probe: true, hl: 'probe' }), 'Toujours bouché vers 12 mois : sondage']
  ], {
    'Les larmes descendent du sac vers le nez': 'Tears drain from the sac to the nose',
    'Membrane de Hasner fermée : larmes et mucus stagnent': 'Valve of Hasner closed: tears and mucus pool',
    'Massage du sac : la pression peut ouvrir la membrane': 'Sac massage: pressure can open the membrane',
    'Toujours bouché vers 12 mois : sondage': 'Still blocked around 12 months: probing', 'Massage': 'Massage'
  });

  /* ---------- static schematics for « compare » blocks: { type: 'pedia', view } ---------- */
  // shown small (two side by side at 390 px): the drawing fills the frame
  function BIG(o) { var b = { cx: [92, 268], cy: 112, w: 70, h: 32, ir: 24, pr: 9, crr: 4.2, big: true }; for (var k in o) b[k] = o[k]; return b; }
  function ambStatic(aniso) { // what each eye sends, drawn big: two sharp E, or one blurred E that the brain drops
    var s = '';
    [[24, 'OD', false], [192, 'OG', aniso]].forEach(function (q) {
      var x = q[0], blur = q[2];
      s += R(x, 22, 144, 144, SURF, blur ? I3 : LN, blur ? 2 : 1.4, 12, blur ? ' stroke-dasharray="7 5"' : '');
      if (blur) s += glyphE(x + 30, 46, 96, INK, 0.2) + glyphE(x + 36, 50, 96, INK, 0.2) + glyphE(x + 26, 52, 96, INK, 0.18) + P('M' + (x + 14) + ',36 L' + (x + 130) + ',152', 'none', RED, 5, ' stroke-linecap="round" stroke-opacity=".85"');
      else s += glyphE(x + 32, 46, 96, INK);
      s += T(x + 72, 190, q[1], 'middle', 'lbl lbl-b');
    });
    return s;
  }
  function ZOOM(inner) { return '<g transform="translate(180,96) scale(1.45) translate(-180,-70)">' + inner + '</g>'; }
  var VIEWS = {
    'reflet-normal': function () { return [eyes(BIG({ refl: ['red', 'red'], dark: true, light: 'scope', pr: 13 })), 'Reflet rouge normal : égal des deux côtés']; },
    'leucocorie': function () { return [eyes(BIG({ refl: ['white', 'red'], dark: true, light: 'scope', pr: 13 })), 'Reflet blanc à droite : leucocorie']; },
    'hirsch-ortho': function () { return [eyes(BIG({ cr: true, light: 'pen' })), 'Reflets cornéens centrés : yeux alignés']; },
    'hirsch-et': function () { return [eyes(BIG({ cr: true, light: 'pen', dev: [18, 0] })), 'Reflet décalé en dehors à droite : ésotropie']; },
    'amb-normal': function () { return [ambStatic(false), 'Deux images nettes fusionnées']; },
    'amb-aniso': function () { return [ambStatic(true), 'Image floue supprimée : amblyopie']; },
    'rop-mature': function () { return [fundus({ mature: true }), 'Rétine vascularisée jusqu’au bord']; },
    'rop-plus': function () { return [fundus({ ridge: 3, plus: true }), 'Crête, néovaisseaux et maladie « plus »']; },
    'cnn-normal': function () { return [ZOOM(nbEye({})), 'Œil du nouveau-né normal']; },
    'cnn-gono': function () { return [ZOOM(nbEye({ red: true, swell: 2, pus: 'heavy' })), 'Pus abondant, paupières tendues']; },
    'lacri-normal': function () { return [lacri({}), 'Voies lacrymales perméables']; },
    'lacri-block': function () { return [lacri({ block: true, fill: true, tears: true }), 'Canal fermé en bas : larmes qui débordent']; }
  };
  addEN({ 'Reflet rouge normal : égal des deux côtés': 'Normal red reflex: equal on both sides', 'Reflet blanc à droite : leucocorie': 'White reflex on the right: leukocoria',
    'Reflets cornéens centrés : yeux alignés': 'Centred corneal reflexes: aligned eyes', 'Reflet décalé en dehors à droite : ésotropie': 'Reflex shifted outward on the right: esotropia',
    'Deux images nettes fusionnées': 'Two sharp images, fused', 'Image floue supprimée : amblyopie': 'Blurred image suppressed: amblyopia',
    'Rétine vascularisée jusqu’au bord': 'Retina vascularised to the edge', 'Crête, néovaisseaux et maladie « plus »': 'Ridge, new vessels and plus disease',
    'Œil du nouveau-né normal': 'Normal newborn eye', 'Pus abondant, paupières tendues': 'Copious pus, tense lids',
    'Voies lacrymales perméables': 'Open tear drainage', 'Canal fermé en bas : larmes qui débordent': 'Duct closed at the bottom: tears overflow' });
  function pedia(fig) { var v = VIEWS[fig && fig.view]; if (!v) return { svg: '', cap: '' }; var r = v(); return { svg: svg(r[0], fx0(r[1])), cap: fx0(r[1]) }; }
  if (typeof Figures !== 'undefined') Figures.pedia = pedia;
  W.MechPedia = { kit: { eyes: eyes, globe: globe, fundus: fundus, brain: brain, nbEye: nbEye, timeline: timeline, lacri: lacri, svg: svg }, views: Object.keys(VIEWS), pedia: pedia };
})();

/* ===== Dec 16 · p-cataracte-congenitale, style « Pictogramme »: the opaque lens as the accent, then the red reflex and the brain ===== */
(function () {
  'use strict';
  var W = typeof window !== 'undefined' ? window : globalThis;
  if (typeof FS === 'undefined' || !W.OPH || !W.OPH.mech) return;
  var K = FS.k, T = FS.T, fx0 = function (s) { return W.fx ? W.fx(s) : s; };
  function addEN(map) { try { if (W.I18N && I18N.fx) Object.keys(map).forEach(function (k) { if (I18N.fx[k] == null) I18N.fx[k] = map[k]; }); } catch (e) { } }
  function reg(id, steps, en) { if (en) addEN(en); if (typeof steps === 'function') steps = steps(); W.OPH.mech[id] = { steps: steps.map(function (st) { return { svg: FS.svg(st[0], fx0(st[1])), label: st[1] }; }) }; }
  function globe(o) { // sagittal globe, cornea to the left; the lens clear or opaque; light rays from the left
    o = o || {}; var s = K.dot(210, 100, 78, K.SO) + '<path d="M150,52 A60,60 0 0 0 150,148 Z" fill="' + K.CR + '"/>' + '<path d="M276,58 A78,78 0 0 1 276,142" fill="none" stroke="' + K.SK + '" stroke-width="8" stroke-linecap="round"/>';
    s += '<ellipse' + (o.opaque ? ' class="fs-accf"' : '') + ' cx="168" cy="100" rx="13" ry="32" fill="' + (o.opaque ? K.ACC : K.CR) + '"' + (o.opaque ? '' : ' opacity=".6"') + '/>';
    if (o.rays) [72, 100, 128].forEach(function (y) { s += K.arrow(40, y, o.opaque ? 150 : 276, o.opaque ? y : 100 + (y - 100) * 0.1, o.opaque ? K.LIN : K.ACC, 3); });
    return s;
  }
  function eyes(o) { // both eyes at 1 m in the dark: red reflexes
    var s = '';
    [[96, 'od'], [264, 'og']].forEach(function (e) { var bad = o && o.bad === e[1]; s += K.eye({ mrd: 4.5, pupil: 3.2, pupilCol: bad ? K.SO : K.INF }, e[0], 96, 0.62); if (bad) s += K.ring(e[0], 96, 24); });
    return s;
  }
  function cortex(o) { // two eyes feeding the visual cortex; the deprived eye's input fades
    var s = K.eye({ pupil: 2.6, pupilCol: K.SO }, 64, 64, 0.45) + K.eye({ pupil: 2.6, pupilCol: K.INF }, 64, 140, 0.45);
    s += K.line('M120,64 C190,64 220,92 262,96', K.MID, 6, ' stroke-dasharray="3 9"') + K.line('M120,140 C190,140 220,108 262,104', K.CR, 7);
    s += '<ellipse cx="300" cy="100" rx="44" ry="56" fill="' + K.MID + '"/><path class="fs-accf" d="M300,46 A44,56 0 0 1 300,156 Z" fill="' + K.ACC + '"/>';
    return s;
  }
  function nyst() { // nystagmus in both eyes, one eye turned in
    return K.eye({ pupil: 1.9 }, 96, 100, 0.62) + K.eye({ pupil: 1.9, gaze: -3.2 }, 264, 100, 0.62) +
      K.arrow(80, 44, 56, 44, K.ACC, 3.4) + K.arrow(112, 44, 136, 44, K.ACC, 3.4) + K.arrow(248, 44, 224, 44, K.ACC, 3.4) + K.arrow(280, 44, 304, 44, K.ACC, 3.4);
  }
  reg('p-cataracte-congenitale', function () { return [
    [globe({ opaque: true }) + T(168, 160, 'Cristallin opaque', 'middle'), 'Cristallin opaque dès la naissance (héréditaire, infection, métabolique)'],
    [globe({ opaque: true, rays: true }) + T(250, 160, 'Rétine sans image', 'middle'), 'Une opacité dense et centrale bloque l’image : la rétine ne reçoit rien de net'],
    [eyes({ bad: 'od' }) + T(96, 156, 'Reflet absent', 'middle') + T(264, 156, 'Reflet rouge', 'middle'), 'Test de Bruckner : reflet rouge absent, gris ou blanc du côté atteint'],
    [cortex() + T(300, 182, 'Cortex visuel', 'middle'), 'Le cortex ne se câble pas pour cet œil : amblyopie de privation, profonde et rapide'],
    [nyst() + T(96, 156, 'Nystagmus', 'middle') + T(264, 156, 'Strabisme', 'middle'), 'Non opérée tôt : nystagmus (2 yeux) ou strabisme (1 œil), vision basse']
  ]; }, {
    'Cristallin opaque': 'Opaque lens', 'Rétine sans image': 'No image on the retina', 'Reflet absent': 'No reflex', 'Reflet rouge': 'Red reflex', 'Cortex visuel': 'Visual cortex', 'Nystagmus': 'Nystagmus', 'Strabisme': 'Strabismus',
    'Cristallin opaque dès la naissance (héréditaire, infection, métabolique)': 'A lens opaque from birth (inherited, infection, metabolic)',
    'Une opacité dense et centrale bloque l’image : la rétine ne reçoit rien de net': 'A dense central opacity blocks the image: the retina receives nothing sharp',
    'Test de Bruckner : reflet rouge absent, gris ou blanc du côté atteint': 'Bruckner test: red reflex absent, grey or white on the affected side',
    'Le cortex ne se câble pas pour cet œil : amblyopie de privation, profonde et rapide': 'The cortex does not wire up for that eye: deprivation amblyopia, deep and fast',
    'Non opérée tôt : nystagmus (2 yeux) ou strabisme (1 œil), vision basse': 'If not operated early: nystagmus (both eyes) or strabismus (one eye), low vision'
  });
})();
