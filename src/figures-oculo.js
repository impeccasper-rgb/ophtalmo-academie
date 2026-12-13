/* ===== Oculoplastics mechanism figures (module H) — drawn SVG, learner-paced, same registry and look as src/figures-retine.js =====
   Registry: OPH.mech[ficheId] = { steps: [{ svg, label }] } — rendered and stepped by Mech.html / Mech.go (figures-mech.js).
   Palette: identity tokens (cobalt, ink, paper/surface/sunk); semantic washes for inflammation and pus; fluo = the decisive element of each step.
   Original schematics, labelled « Schéma » by Mech.html. Kits: orbit (axial section, anterior left), lid (sagittal upper lid), front (eye seen from the front). */
(function () {
  'use strict';
  var W = typeof window !== 'undefined' ? window : globalThis;
  W.OPH = W.OPH || {}; W.OPH.mech = W.OPH.mech || {};
  function fx0(s) { return W.fx ? W.fx(s) : s; }
  function addEN(map) { try { if (W.I18N && I18N.fx) Object.keys(map).forEach(function (k) { if (I18N.fx[k] == null) I18N.fx[k] = map[k]; }); } catch (e) { } }
  // words drawn inside the SVGs: registered BEFORE any drawing (the figures are built at load time with fx)
  addEN({ 'Paupière': 'Eyelid', 'Orbite': 'Orbit', 'Ethmoïde': 'Ethmoid', 'Lame papyracée': 'Lamina papyracea', 'Abcès': 'Abscess', 'Sinus': 'Cavernous', 'caverneux': 'sinus', 'Vision': 'Vision',
    'Glande de Meibomius': 'Meibomian gland', 'Orifice bouché': 'Blocked orifice', 'Chalazion': 'Chalazion', 'Orgelet': 'Stye', 'Chaleur, massage': 'Heat, massage',
    'Releveur (III)': 'Levator (CN III)', 'Müller (sympathique)': 'Müller (sympathetic)', 'Aponévrose désinsérée': 'Disinserted aponeurosis', 'Müller sans influx': 'Müller denervated',
    'Releveur sans III': 'Levator without CN III', 'Releveur (III) et Müller': 'Levator (CN III) and Müller', 'Jonction fatigable': 'Fatigable junction', 'MRD1': 'MRD1', 'glace': 'ice',
    'Fibroblastes': 'Fibroblasts', 'Exophtalmie': 'Proptosis', 'Muscle épaissi': 'Thickened muscle', 'Cornée exposée': 'Exposed cornea', 'Apex': 'Apex',
    'Nez': 'Nose', 'Glande lacrymale': 'Lacrimal gland', 'Points lacrymaux': 'Puncta', 'Sac lacrymal': 'Lacrimal sac', 'Canal lacrymonasal': 'Nasolacrimal duct', 'Point éversé': 'Everted punctum', 'Canal bouché': 'Blocked duct', 'Sac infecté': 'Infected sac', 'Larmes en excès': 'Excess tears' });

  /* ---------- tokens and primitives (same conventions as figures-retine.js) ---------- */
  var C = 'var(--cobalt)', CW = 'var(--cobalt-wash)', INK = 'var(--ink)', I2 = 'var(--ink-2)', I3 = 'var(--ink-3)', SUNK = 'var(--sunk)', SURF = 'var(--surface)', FL = 'var(--fluo)', EDGE = 'var(--edge)', RED = 'var(--urgent)', HY = 'var(--hy)';
  var REDW = 'var(--urgent-wash)', HYW = 'var(--hy-wash)', MUS = 'var(--t-muscle)';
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
  function arL(x1, y1, x2, y2, col, sw, dash) { return Ar('M' + x1 + ',' + y1 + ' L' + x2 + ',' + y2, x2, y2, Math.atan2(y2 - y1, x2 - x1) * 180 / Math.PI, col, sw, dash); }
  function flP(d, sw) { return P(d, 'none', EDGE, (sw || 3) + 3, ' stroke-linecap="round" stroke-linejoin="round"') + P(d, 'none', FL, sw || 3, ' stroke-linecap="round" stroke-linejoin="round"'); }
  function flO(cx, cy, r) { return O(cx, cy, r, 'none', EDGE, 5.5) + O(cx, cy, r, 'none', FL, 3); }
  function flE(cx, cy, rx, ry) { return E(cx, cy, rx, ry, 'none', EDGE, 5.5) + E(cx, cy, rx, ry, 'none', FL, 3); }
  function svg(inner, label) { return '<svg viewBox="0 0 360 200" role="img" aria-label="' + esc(label) + '" focusable="false">' + inner + '</svg>'; }
  function spindle(x0, y0, x1, y1, w, tendon) { // extraocular muscle: thin tendon at the globe (x0,y0), belly of width w, thin at the apex
    var dx = x1 - x0, dy = y1 - y0, L = Math.hypot(dx, dy), nx = -dy / L, ny = dx / L, a = [], b = [], k, t, h, tf = tendon == null ? 0.16 : tendon;
    for (k = 0; k <= 16; k++) { t = k / 16; h = t < tf ? 1 : Math.max(1, (w / 2) * Math.sin(Math.PI * (t - tf) / (1 - tf))); a.push(n1(x0 + dx * t + nx * h) + ',' + n1(y0 + dy * t + ny * h)); b.unshift(n1(x0 + dx * t - nx * h) + ',' + n1(y0 + dy * t - ny * h)); }
    return 'M' + a.join(' L') + ' L' + b.join(' L') + ' Z';
  }

  /* ---------- kit O1: one orbit in axial section (anterior left, apex right; temple up, nose and ethmoid down) ---------- */
  var AX = 288, AY = 100; // orbital apex
  function medY(x) { return 172 - (x - 84) * (172 - (AY + 8)) / (AX - 84); } // medial wall (lamina papyracea)
  function latY(x) { return 26 + (x - 84) * (AY - 8 - 26) / (AX - 84); } // lateral wall
  function orbit(o) {
    o = o || {}; var s = '', gx = 142 - (o.shift ? 12 : 0) - (o.prop ? 16 : 0), gy = 100 - (o.shift ? 9 : 0), gr = 38;
    var skin = o.pre ? 'M78,16 Q16,100 76,184' : o.prop ? 'M78,16 Q34,100 76,184' : 'M78,16 Q44,100 76,184', sep = o.prop ? 'M84,28 Q48,100 84,170' : 'M84,28 Q60,100 84,170';
    // orbit content (fat) behind the septum, between the walls
    s += P(sep.replace('M84,28', 'M84,28 L' + AX + ',' + (AY - 8) + ' L' + AX + ',' + (AY + 8) + ' L84,170').replace(/ Q(\d+),100 84,170$/, '') + ' Q' + (o.prop ? 48 : 60) + ',100 84,28 Z', o.ted ? 'var(--hy-wash)' : HYW, null, 0, o.ted ? ' fill-opacity="1"' : ' fill-opacity=".75"');
    if (o.fibro) [[200, 76], [222, 116], [176, 124], [246, 96], [196, 136], [160, 70]].forEach(function (q) { s += O(q[0], q[1], 2.4, HY); });
    // walls: lateral (thick bone), medial = lamina papyracea (thin), rims
    s += P('M74,16 L' + AX + ',' + (AY - 14) + ' L' + AX + ',' + (AY - 8) + ' L84,28 Z', SUNK, I3, 1.2);
    s += P('M70,166 L84,170 L88,186 L70,186 Z', SUNK, I3, 1.2);
    s += Ln(84, 170, AX, AY + 8, o.hl === 'sinus' ? I2 : I3, 1.6);
    // ethmoid air cells under the medial wall
    for (var i = 0; i < 6; i++) { var cx0 = 100 + i * 30, top = medY(cx0 + 26) + 3, sick = o.sinus && i > 0 && i < 5; s += R(cx0, top, 26, Math.min(20, 198 - top), sick ? HYW : SURF, sick ? HY : I3, sick ? 1.6 : 1, 3); }
    s += T(150, 196, 'Ethmoïde', 'middle');
    if (o.cross) { var cp = [178, medY(178)]; s += o.hl === 'sinus' ? flP('M' + (cp[0] + 4) + ',' + (cp[1] + 18) + ' L' + (cp[0] - 4) + ',' + (cp[1] - 22), 3.4) + head(cp[0] - 5, cp[1] - 26, -101, EDGE, 13) + head(cp[0] - 5, cp[1] - 25, -101, FL, 10) : arL(cp[0] + 4, cp[1] + 18, cp[0] - 4, cp[1] - 22, HY, 2); }
    // subperiosteal abscess: a lens of pus along the medial wall
    if (o.spa) { var a0 = 150, a1 = 238, d = 'M' + a0 + ',' + n1(medY(a0)) + ' Q' + ((a0 + a1) / 2) + ',' + n1(medY((a0 + a1) / 2) - 30) + ' ' + a1 + ',' + n1(medY(a1)) + ' Z'; s += P(d, HYW, HY, 1.6) + (o.hl === 'spa' ? flP(d, 2.6) : ''); }
    // recti, optic nerve, globe
    var mw = o.ted ? 24 : 10;
    s += P(spindle(gx + 8, gy - gr + 3, AX - 4, AY - 6, mw), MUS, o.hl === 'mus' ? EDGE : null, 1, ' fill-opacity="' + (o.ted ? '.85' : '.6') + '"');
    s += P(spindle(gx + 8, gy + gr - 3, AX - 4, AY + 6, mw), MUS, o.hl === 'mus' ? EDGE : null, 1, ' fill-opacity="' + (o.ted ? '.85' : '.6') + '"');
    if (o.hl === 'mus') s += flP(spindle(gx + 8, gy + gr - 3, AX - 4, AY + 6, mw), 2.2);
    var nv = 'M' + (gx + gr) + ',' + gy + ' C' + (gx + gr + 34) + ',' + (gy - 8) + ' ' + (AX - 44) + ',' + (AY + 8) + ' ' + AX + ',' + AY;
    s += P(nv, 'none', I3, 10, ' stroke-linecap="round"') + P(nv, 'none', SURF, 6.6, ' stroke-linecap="round"');
    s += O(gx, gy, gr, SURF, I3, 1.6) + E(gx - gr + 10, gy, 5, 14, SURF, C, 1.2);
    s += P('M' + (gx - gr + 10) + ',' + (gy - 24) + ' Q' + (gx - gr - 12) + ',' + gy + ' ' + (gx - gr + 10) + ',' + (gy + 24), o.hl === 'cornea' ? 'none' : 'none', C, 2.4);
    if (o.dry) s += P('M' + (gx - gr + 2) + ',' + (gy - 14) + ' Q' + (gx - gr - 6) + ',' + gy + ' ' + (gx - gr + 2) + ',' + (gy + 14), 'none', RED, 2, ' stroke-dasharray="2 3"');
    if (o.hl === 'cornea') s += flP('M' + (gx - gr + 10) + ',' + (gy - 24) + ' Q' + (gx - gr - 12) + ',' + gy + ' ' + (gx - gr + 10) + ',' + (gy + 24), 2.6);
    if (o.fibro && o.hl === 'fat') [[200, 76], [222, 116], [176, 124], [246, 96], [196, 136], [160, 70]].forEach(function (q) { s += O(q[0], q[1], 4.2, FL, EDGE, 1.4); });
    // eyelids in front of the septum (preseptal space)
    var lid = skin + ' L84,170 ' + sep.replace(/^M84,28 Q(\d+),100 84,170$/, 'Q$1,100 84,28') + ' Z';
    s += P(lid, o.pre ? REDW : SURF, I3, 1.2);
    s += o.hl === 'septum' ? flP(sep, 2.6) : P(sep, 'none', o.pre ? C : I2, o.pre ? 2.2 : 1.4, o.pre ? '' : ' stroke-dasharray="4 3"');
    if (o.hl === 'pre') s += flP(skin, 2.6);
    if (o.prop) s += o.hl === 'prop' ? flP('M' + (gx - gr - 14) + ',' + (gy - 50) + ' L' + (gx - gr - 40) + ',' + (gy - 50), 3) + head(gx - gr - 42, gy - 50, 180, FL, 9) : arL(gx - gr - 14, gy - 50, gx - gr - 40, gy - 50, C, 2);
    // apex and cavernous sinus
    if (o.apex) {
      s += R(302, 86, 46, 28, CW, C, 1.2, 6) + T(325, 130, 'Sinus', 'middle') + T(325, 143, 'caverneux', 'middle');
      s += arL(AX + 2, AY, 300, AY, RED, 2) + (o.hl === 'apex' ? flO(AX - 6, AY, 14) : '');
    }
    if (o.crowd) { s += o.hl === 'crowd' ? flO(AX - 14, AY, 15) : O(AX - 14, AY, 15, 'none', I2, 1.2, ' stroke-dasharray="3 3"'); }
    if (o.view) s += pview(o.view, o.hl === 'view');
    // landmarks
    if (o.lab) o.lab.forEach(function (l) { s += Tb(l[0], l[1], l[2], l[3]); });
    return s;
  }
  function pview(v, hl) { // what the patient sees (small field circle, top right)
    var cx = 326, cy = 40, r = 24, s = O(cx, cy, r, SURF, hl ? EDGE : I3, hl ? 2 : 1.2);
    if (v === 'dim') s += O(cx, cy, r - 2, I3, null, 0, ' fill-opacity=".55"') + (hl ? flO(cx, cy, r + 4) : '');
    if (v === 'double') s += O(cx - 6, cy, 8, 'none', INK, 1.8) + O(cx + 6, cy - 3, 8, 'none', INK, 1.8, ' stroke-opacity=".5"') + (hl ? flO(cx, cy, r + 4) : '');
    return s + T(cx, cy + r + 13, 'Vision', 'middle');
  }

  /* ---------- kit O2: front view of one eye (centred on the corneal light reflex at 0,0; scale k) ---------- */
  function front(o, tx, ty, k) {
    o = o || {}; var s = '', mrd = o.mrd == null ? 17 : o.mrd, low = 22, crease = o.crease == null ? 30 : o.crease, pr = o.pupil || 8, cyU = -2 * mrd - 3, cyL = 2 * low - 3;
    var upper = 'M-60,3 Q0,' + cyU + ' 60,2', lower = 'M-60,3 Q0,' + cyL + ' 60,2';
    var uy = function (x) { var t = (x + 60) / 120; return (1 - t) * (1 - t) * 3 + 2 * t * (1 - t) * cyU + t * t * 2; }, ly = function (x) { var t = (x + 60) / 120; return (1 - t) * (1 - t) * 3 + 2 * t * (1 - t) * cyL + t * t * 2; };
    s += P(upper + ' Q0,' + cyL + ' -60,3 Z', SURF, null, 0); // white of the eye
    s += O(0, 0, 22, CW, C, 1.4) + O(0, 0, pr, EDGE) + (mrd > 2 ? O(-3, -3, 2.2, '#fff') : '');
    if (o.hlPupil) s += flO(0, 0, pr + 5);
    // lids (skin) cover the globe outside the fissure
    s += P('M-74,-58 L74,-58 L74,2 L60,2 Q0,' + cyU + ' -60,3 L-74,3 Z', SUNK, null, 0);
    s += P('M-74,3 L-60,3 Q0,' + cyL + ' 60,2 L74,2 L74,50 L-74,50 Z', SUNK, null, 0);
    s += P('M-50,' + n1(uy(-50) - crease * 0.55) + ' Q0,' + n1(-mrd - crease * 1.6) + ' 50,' + n1(uy(50) - crease * 0.55), 'none', o.hlCrease ? EDGE : I3, o.hlCrease ? 3.4 : 1.3, ' stroke-linecap="round"');
    if (o.hlCrease) s += P('M-50,' + n1(uy(-50) - crease * 0.55) + ' Q0,' + n1(-mrd - crease * 1.6) + ' 50,' + n1(uy(50) - crease * 0.55), 'none', FL, 2, ' stroke-linecap="round"');
    var bald = o.bald || [99, 99], baldL = o.baldL || [99, 99];
    for (var x = -48; x <= 48; x += 8) { if (x >= bald[0] && x <= bald[1]) continue; var y0 = uy(x); s += P('M' + x + ',' + n1(y0) + ' q' + n1(x * 0.06) + ',-6 ' + n1(x * 0.1 + (x < 0 ? -2 : 2)) + ',-9', 'none', INK, 1.3, ' stroke-linecap="round"'); }
    for (x = -40; x <= 40; x += 10) { if (x >= baldL[0] && x <= baldL[1]) continue; var y1 = ly(x); s += P('M' + x + ',' + n1(y1) + ' q' + n1(x * 0.04) + ',4 ' + n1(x * 0.06) + ',6', 'none', INK, 1.1, ' stroke-linecap="round"'); }
    s += P(upper, 'none', INK, 2) + P(lower, 'none', INK, 1.6);
    if (o.orifices) for (x = -44; x <= 44; x += 8) s += O(x, n1(ly(x) - 1.6), 1.1, o.hlOrif ? FL : I2, o.hlOrif ? EDGE : null, 0.6);
    if (o.hlSclera) s += flE(0, n1(-(mrd + 22) / 2), 20, n1(Math.max(4, (mrd - 22) / 2 + 2)));
    if (o.mrdLine) { s += flP('M0,-1 L0,' + n1(-mrd + 1), 2.4) + Tb(8, n1(-mrd / 2 + 4), 'MRD1', 'start'); }
    if (o.nodule) { s += E(14, n1(uy(14) - 14), 11, 8, REDW, I2, 1.2) + E(11, n1(uy(14) - 17), 4, 2.4, SURF, null, 0, ' fill-opacity=".8"'); if (o.hlNod) s += flE(14, n1(uy(14) - 14), 16, 12); }
    if (o.stye) { s += E(-24, n1(uy(-24) - 3), 9, 7, REDW, RED, 1) + O(-24, n1(uy(-24) - 2), 2.8, HY, INK, 0.8); if (o.hlStye) s += flO(-24, n1(uy(-24) - 3), 12); }
    if (o.bcc) { // nodular basal cell carcinoma on the lower lid, near the medial canthus
      var bx = -30, by = n1(ly(-30) + 7);
      s += E(bx, by, 15, 10, SURF, I2, 1.4) + E(bx, by, 13, 8, 'none', C, 1, ' stroke-opacity=".5"');
      s += P('M' + (bx - 10) + ',' + (by - 3) + ' q4,-3 7,0 t7,0 M' + (bx - 6) + ',' + (by + 4) + ' q3,2 6,0 t6,1', 'none', RED, 0.9);
      if (o.ulcer) s += E(bx, by, 8, 5.4, I3, INK, 1, ' fill-opacity=".85"') + E(bx, by, 11, 7.4, 'none', SURF, 1.6, ' stroke-opacity=".9"');
      if (o.hlBcc) s += flE(bx, by, 20, 14);
      if (o.hlBald) s += flE(bx, by, 10, 7);
    }
    if (o.seb) { s += P(upper, 'none', HY, 6, ' stroke-opacity=".55"') + E(18, n1(uy(18) - 8), 13, 7, HYW, HY, 1.2); if (o.hlSeb) s += flE(16, n1(uy(16) - 7), 22, 11); }
    if (o.margin) s += o.dash ? E(o.margin[0], o.margin[1], o.margin[2], o.margin[3], 'none', EDGE, 5.5, ' stroke-dasharray="6 4"') + E(o.margin[0], o.margin[1], o.margin[2], o.margin[3], 'none', FL, 3, ' stroke-dasharray="6 4"') : flE(o.margin[0], o.margin[1], o.margin[2], o.margin[3]);
    if (o.ice) s += R(-44, -78, 40, 24, CW, C, 1.6, 6) + T(-24, -62, 'glace', 'middle');
    if (o.up) s += o.hlUp ? flP('M0,' + n1(-mrd - 4) + ' L0,' + n1(-mrd - 20), 2.6) + head(0, n1(-mrd - 22), -90, FL, 9) : arL(0, -mrd - 4, 0, -mrd - 20, C, 2);
    if (o.warm) [[-40, -70], [-20, -74], [0, -70]].forEach(function (q) { s += P('M' + q[0] + ',' + q[1] + ' q4,-5 0,-10 t0,-10', 'none', RED, 1.6, ' stroke-linecap="round"'); });
    return '<g transform="translate(' + tx + ' ' + ty + ') scale(' + k + ')">' + s + '</g>';
  }

  /* ---------- kit O3: upper eyelid in sagittal section (skin left, globe right) ---------- */
  function lid(o) {
    o = o || {}; var s = '', drop = o.drop || 0; // drop = how far the margin has fallen (px)
    s += R(118, 0, 242, 200, HYW, null, 0, 0, ' fill-opacity=".55"'); // orbital fat
    s += P('M118,0 L196,0 L190,12 Q164,20 128,12 Z', SUNK, I3, 1.2); // orbital rim (frontal bone)
    s += O(256, 108, 72, SURF, I3, 1.6); // globe
    s += P('M187,84 Q172,108 187,132', 'none', C, 2.6); // cornea
    // levator muscle and aponeurosis, Müller muscle
    var apo = drop ? 'M226,36 Q204,44 194,60' : 'M226,36 Q204,44 194,60 L180,' + (86 + drop);
    s += P('M362,20 Q300,22 226,36', 'none', o.weakLev ? I3 : MUS, 9, ' stroke-linecap="round"' + (o.weakLev ? ' stroke-dasharray="3 4"' : ''));
    s += P('M236,42 Q218,50 202,' + (64 + drop), 'none', o.weakMul ? I3 : MUS, 3.4, ' stroke-linecap="round"' + (o.weakMul ? ' stroke-dasharray="2 3"' : ''));
    if (o.hl === 'motors') s += flP('M362,20 Q300,22 226,36', 2.4) + flP('M236,42 Q218,50 202,' + (64 + drop), 2);
    if (o.hl === 'mul') s += flP('M236,42 Q218,50 202,' + (64 + drop), 2.4);
    if (o.hl === 'lev') s += flP('M362,20 Q300,22 226,36', 2.6);
    // eyelid: skin in front, conjunctiva behind; tarsus with a meibomian gland; lashes at the margin
    var my = 92 + drop, fy = 60 + drop;
    s += P('M136,10 Q148,50 ' + (166) + ',' + my + ' L190,' + my + ' Q192,' + (fy + 14) + ' 208,' + fy + ' L200,' + (fy - 12) + ' L170,24 L150,14 Z', SURF, I3, 1.2);
    s += P('M171,' + (my - 1) + ' L189,' + (my - 1) + ' Q190,' + (fy + 18) + ' 202,' + (fy + 2) + ' L190,' + (fy + 2) + ' Q178,' + (fy + 18) + ' 171,' + (my - 1) + ' Z', CW, C, 1.2);
    for (var i = 0; i < 5; i++) s += E(150 + i * 3.4, 30 + i * 12 + drop * (i / 6), 3.6, 4.6, MUS, null, 0, ' fill-opacity=".45"'); // orbicularis
    s += P(apo, 'none', o.hl === 'apo' ? EDGE : C, o.hl === 'apo' ? 5 : 2.4, ' stroke-linecap="round"');
    if (o.hl === 'apo') s += P(apo, 'none', FL, 2.6, ' stroke-linecap="round"');
    if (drop) { s += P('M194,60 L188,' + (66 + drop * 0.4), 'none', C, 2.4, ' stroke-linecap="round" stroke-dasharray="3 3"'); if (o.hl === 'gap') s += flE(186, 70 + drop * 0.5, 9, 14); }
    s += P('M150,14 Q170,30 194,58', 'none', I2, 1.2, ' stroke-dasharray="4 3"'); // orbital septum
    // meibomian gland (duct and acini) opening at the posterior lid margin
    var gx = 182, gd = 'M' + gx + ',' + (my - 1) + ' Q' + (gx + 2) + ',' + (fy + 26) + ' ' + (gx + 12) + ',' + (fy + 8);
    s += P(gd, 'none', o.plug ? HY : I2, o.dilate ? 4 : 2, ' stroke-linecap="round"');
    [[gx + 3, fy + 24], [gx + 6, fy + 17], [gx + 10, fy + 11]].forEach(function (q) { s += E(q[0], q[1], o.dilate ? 3.6 : 2.6, 2.2, o.plug ? HYW : SURF, o.plug ? HY : I2, 0.9); });
    if (o.hl === 'gland') s += flP(gd, 2);
    if (o.plug) s += O(gx, my - 1, 2.8, HY, INK, 0.8) + (o.hl === 'plug' ? flO(gx, my - 1, 7) : '');
    if (o.granu) { s += O(gx + 2, fy + 20, 9, REDW, I2, 1.2) + O(gx + 2, fy + 20, 4, HYW, HY, 0.8); if (o.hl === 'granu') s += flO(gx + 2, fy + 20, 13); }
    // lashes and their glands (Zeis, Moll)
    s += P('M168,' + my + ' q-8,7 -20,6 M171,' + (my + 1) + ' q-6,9 -17,11', 'none', INK, 1.6, ' stroke-linecap="round"');
    s += O(171, my - 7, 2.4, o.stye ? HY : SURF, o.stye ? RED : I2, 1);
    if (o.stye) { s += O(171, my - 7, 7, REDW, RED, 1, ' fill-opacity=".7"') + O(171, my - 7, 2.6, HY, INK, 0.8); if (o.hl === 'stye') s += flO(171, my - 7, 11); }
    if (o.drain) s += arL(gx - 2, my + 2, gx - 6, my + 16, C, 1.8);
    if (o.warm) [[132, 40], [128, 58], [132, 76]].forEach(function (q) { s += P('M' + q[0] + ',' + q[1] + ' q-6,-4 -12,0 t-12,0', 'none', RED, 1.6, ' stroke-linecap="round"'); });
    // lower lid
    s += P('M168,140 L188,140 Q192,166 208,190 L206,200 L150,200 Q160,170 168,140 Z', SURF, I3, 1.2);
    if (o.lab) o.lab.forEach(function (l) { s += Tb(l[0], l[1], l[2], l[3]); });
    return s;
  }

  /* ---------- kit O4: magnified upper eyelid in sagittal section (skin left, globe right); local frame 0..200, placed with tx, k ---------- */
  function lid2(o, tx, k, ty) {
    o = o || {}; var s = '', d = o.drop || 0, my = 150 + d; // my = lid margin height (drops with ptosis)
    var gxs = function (y) { return 250 - Math.sqrt(170 * 170 - (y - 100) * (y - 100)); }; // globe surface
    var post = function (y) { return gxs(y - d) - 2; }, skin = function (y) { var t = y / my; return post(0) - 84 + (post(my) - 58 - (post(0) - 84)) * t + 10 * Math.sin(Math.PI * t); };
    var pts = function (f, y0, y1, n) { var a = []; for (var i = 0; i <= n; i++) { var y = y0 + (y1 - y0) * i / n; a.push(n1(f(y)) + ',' + n1(y)); } return a; };
    // globe and cornea
    var g = pts(gxs, -10, 210, 22); s += P('M' + g.join(' L') + ' L240,210 L240,-10 Z', SURF, null, 0) + P('M' + g.join(' L'), 'none', I3, 1.6);
    s += P('M' + pts(function (y) { return gxs(y) - 5 * Math.sin(Math.PI * (y - 128) / 90); }, 128, 218, 12).join(' L'), 'none', C, 2.6);
    // eyelid body
    var front = pts(skin, 0, my, 16), back = pts(post, my, 0, 16);
    s += P('M' + front.join(' L') + ' Q' + n1((skin(my) + post(my)) / 2) + ',' + n1(my + 7) + ' ' + back.join(' L') + ' Z', SURF, I3, 1.3);
    // orbicularis (cut fibres)
    for (var y = 14; y < my - 20; y += 16) s += E(skin(y) + 13, y, 4, 5.4, MUS, null, 0, ' fill-opacity=".45"');
    // tarsus
    var t0 = my - 92, tf = function (y) { return post(y) - 30; }, tb = function (y) { return post(y) - 3; };
    var tar = 'M' + pts(tf, t0, my - 2, 8).join(' L') + ' L' + pts(tb, my - 2, t0, 8).join(' L') + ' Z';
    s += P(tar, CW, C, 1.2);
    // levator aponeurosis (onto the front of the tarsus) and Müller muscle (to its upper border), septum
    var apoEnd = o.gap ? [tf(t0 - 26) - 2, t0 - 26] : [tf(my - 44), my - 44];
    var apo = 'M' + n1(post(0) - 40) + ',-4 Q' + n1(tf(t0) - 10) + ',' + n1(t0 - 20) + ' ' + n1(apoEnd[0]) + ',' + n1(apoEnd[1]);
    s += P(apo, 'none', o.weakLev ? I3 : C, 2.6, ' stroke-linecap="round"' + (o.weakLev ? ' stroke-dasharray="3 4"' : ''));
    if (o.hl === 'apo' || o.hl === 'lev') s += flP(apo, 2.4);
    if (o.gap) { s += P('M' + n1(apoEnd[0]) + ',' + n1(apoEnd[1] + 6) + ' L' + n1(tf(my - 44)) + ',' + n1(my - 44), 'none', I3, 1.2, ' stroke-dasharray="2 3"'); if (o.hl === 'gap') s += flE(tf(t0 - 6), t0 - 6, 10, 22); }
    var mul = 'M' + n1(post(0) - 16) + ',-4 Q' + n1(post(t0) - 12) + ',' + n1(t0 - 30) + ' ' + n1(post(t0) - 14) + ',' + n1(t0);
    s += P(mul, 'none', o.weakMul ? I3 : MUS, 4, ' stroke-linecap="round"' + (o.weakMul ? ' stroke-dasharray="2 3"' : ''));
    if (o.hl === 'mul' || o.hl === 'motors') s += flP(mul, 2.2);
    if (o.hl === 'motors') s += flP(apo, 2.2);
    s += P('M' + n1(skin(0) + 22) + ',-4 Q' + n1(skin(t0) + 30) + ',' + n1(t0 - 40) + ' ' + n1(tf(t0) - 6) + ',' + n1(t0 - 14), 'none', I2, 1.2, ' stroke-dasharray="4 3"');
    // meibomian gland: duct + acini, opening at the posterior lid margin
    var gx = function (y) { return post(y) - 16; }, duct = 'M' + pts(gx, my, t0 + 8, 8).join(' L');
    s += P(duct, 'none', o.plug ? HY : I2, o.dilate ? 5 : 2.2, ' stroke-linecap="round"');
    for (var j = 0; j < 6; j++) { var yy = t0 + 14 + j * 12, side = j % 2 ? 6 : -6; s += E(gx(yy) + side, yy, o.dilate ? 5 : 4, 3.4, o.plug ? HYW : SURF, o.plug ? HY : I2, 0.9); }
    if (o.hl === 'gland') s += flP(duct, 2.4);
    if (o.plug) s += O(gx(my), my - 1, 3.6, HY, INK, 0.9) + (o.hl === 'plug' ? flO(gx(my), my - 1, 9) : '');
    if (o.granu) { s += O(gx(my - 46), my - 46, 17, REDW, I2, 1.3) + O(gx(my - 46), my - 46, 8, HYW, HY, 1); if (o.hl === 'granu') s += flO(gx(my - 46), my - 46, 22); }
    // lashes, follicle and gland of Zeis at the front of the margin
    var lx = skin(my) + 10;
    s += P('M' + n1(lx + 4) + ',' + n1(my - 26) + ' L' + n1(lx) + ',' + n1(my), 'none', I2, 1.2);
    s += P('M' + n1(lx) + ',' + n1(my) + ' q-10,10 -26,10 M' + n1(lx + 4) + ',' + n1(my + 1) + ' q-8,12 -22,16', 'none', INK, 1.8, ' stroke-linecap="round"');
    s += E(lx + 9, my - 16, 4, 6, o.stye ? HY : SURF, o.stye ? RED : I2, 1);
    if (o.stye) { s += O(lx + 9, my - 12, 13, REDW, RED, 1, ' fill-opacity=".75"') + O(lx + 8, my - 6, 5, HY, INK, 0.9); if (o.hl === 'stye') s += flO(lx + 8, my - 9, 17); }
    if (o.drain) s += arL(gx(my) - 1, my + 4, gx(my) - 8, my + 24, C, 2);
    if (o.warm) [[0.15], [0.45], [0.75]].forEach(function (q) { var y = my * q[0]; s += P('M' + n1(skin(y) - 6) + ',' + n1(y) + ' q-6,-5 -12,0 t-12,0', 'none', RED, 1.8, ' stroke-linecap="round"'); });
    var out = '<g transform="translate(' + tx + ' ' + (ty || 0) + ') scale(' + k + ')">' + s + '</g>';
    if (o.lab) o.lab.forEach(function (l) { out += Tb(l[0], l[1], l[2], l[3]); });
    return out;
  }

  /* ---------- kit O5: lacrimal drainage, front view of the right medial canthus (nose left, eye right) ---------- */
  function lacri(o) {
    o = o || {}; var s = '', ect = !!o.ect;
    s += P('M0,0 L76,0 Q66,100 84,200 L0,200 Z', SUNK, I3, 1.2); // side of the nose
    s += T(30, 186, 'Nez', 'middle');
    // eye (fissure, iris) and lids
    var lowM = ect ? 'M150,100 Q186,152 250,150 Q300,146 340,106' : 'M150,100 Q245,150 340,105';
    s += P('M150,100 Q245,40 340,95 L340,105 ' + (ect ? 'Q300,146 250,150 Q186,152 150,100' : 'Q245,150 150,100') + ' Z', SURF, null, 0);
    s += O(252, 99, 30, CW, C, 1.4) + O(252, 99, 10, EDGE) + O(248, 95, 2.6, '#fff');
    s += P('M150,100 Q245,40 340,95', 'none', INK, 2) + P(lowM, 'none', INK, 1.8);
    if (ect) s += P('M176,128 Q214,150 250,149', 'none', RED, 3, ' stroke-opacity=".55"'); // exposed red conjunctiva
    // lacrimal gland (upper outer), tear film flow
    s += P('M300,22 q10,-10 22,-4 q12,2 14,12 q-2,10 -14,12 q-14,2 -22,-6 z', o.more ? REDW : SURF, I2, 1.2) + T(356, 52, 'Glande lacrymale', 'end');
    // puncta, canaliculi, sac, nasolacrimal duct, medial canthal tendon
    var lp = ect ? [176, 132] : [166, 111];
    s += P('M166,89 L166,82 L124,94', 'none', C, 2.4, ' stroke-linecap="round"') + P('M' + lp[0] + ',' + lp[1] + ' L' + lp[0] + ',' + (lp[1] + 7) + ' L124,106', 'none', C, 2.4, ' stroke-linecap="round"');
    s += O(166, 89, 2.6, SURF, INK, 1.2) + O(lp[0], lp[1], 2.6, SURF, INK, 1.2);
    if (o.hl === 'punctum') s += flO(lp[0], lp[1], 9);
    var sw = o.sac ? 8 : 0, sacFill = o.infect ? REDW : o.sac ? HYW : CW, sacEdge = o.infect ? RED : C;
    s += R(100 - sw / 2, 66 - sw / 3, 24 + sw, 56 + sw, sacFill, sacEdge, o.infect ? 2 : 1.4, 11);
    if (o.infect) s += E(122, 112, 22, 16, REDW, RED, 1.2, ' fill-opacity=".55"');
    if (o.hl === 'sac') s += flE(114, 102, 26, 36);
    s += P('M112,' + (122 + sw * 0.6) + ' L108,192', 'none', o.block ? I3 : C, 6, ' stroke-linecap="round"') + P('M112,' + (122 + sw * 0.6) + ' L108,192', 'none', SURF, 2.6, ' stroke-linecap="round"');
    if (o.block) { s += Ln(100, 150, 120, 162, RED, 3) + Ln(120, 150, 100, 162, RED, 3); if (o.hl === 'block') s += flO(110, 156, 14); }
    s += Ln(90, 92, 150, 100, I2, 4) ; // medial canthal tendon
    // tears: normal flow or overflow
    if (!o.block && !ect) s += o.hl === 'flow' ? flP('M300,104 Q230,126 172,112', 2.2) + flP('M118,124 L110,186', 2.2) : Ar('M300,104 Q230,126 176,113', 176, 113, 190, C, 1.6, '4 3');
    if (o.more || o.block || ect) [[196, 156], [206, 172], [192, 186]].forEach(function (q) { s += P('M' + q[0] + ',' + q[1] + ' q-4,7 0,10 q4,-3 0,-10 z', CW, C, 1.2); });
    if (o.hl === 'over') s += flE(200, 172, 16, 24);
    if (o.lab) o.lab.forEach(function (l) { s += Tb(l[0], l[1], l[2], l[3]); });
    return s;
  }

  function reg(id, steps, en) { if (en) addEN(en); W.OPH.mech[id] = { steps: steps.map(function (st) { var lab = fx0(st[1]); return { svg: svg(st[0], lab), label: st[1] }; }) }; }

  /* ===== H1 · Cellulite préseptale ou orbitaire ===== */
  reg('o-cellulite', [
    [orbit({ hl: 'septum', lab: [[4, 100, 'Paupière', 'start'], [196, 66, 'Orbite', 'middle']] }), 'Le septum sépare la paupière de l’orbite'],
    [orbit({ pre: true, hl: 'pre', lab: [[4, 100, 'Paupière', 'start'], [196, 66, 'Orbite', 'middle']] }), 'Préseptale : paupière gonflée, œil blanc et mobile'],
    [orbit({ pre: true, sinus: true, cross: true, hl: 'sinus', lab: [[262, 180, 'Lame papyracée', 'middle']] }), 'Sinusite ethmoïdale : l’infection franchit la lame papyracée'],
    [orbit({ pre: true, sinus: true, spa: true, shift: true, prop: true, hl: 'spa', lab: [[196, 112, 'Abcès', 'middle']] }), 'Abcès sous-périosté : le globe est poussé en avant'],
    [orbit({ pre: true, sinus: true, spa: true, shift: true, prop: true, apex: true, view: 'dim', hl: 'apex' }), 'À l’apex : nerf optique et sinus caverneux menacés']
  ], {
    'Paupière': 'Eyelid', 'Orbite': 'Orbit', 'Ethmoïde': 'Ethmoid', 'Lame papyracée': 'Lamina papyracea', 'Abcès': 'Abscess', 'Sinus': 'Cavernous', 'caverneux': 'sinus', 'Vision': 'Vision',
    'Le septum sépare la paupière de l’orbite': 'The septum separates the eyelid from the orbit',
    'Préseptale : paupière gonflée, œil blanc et mobile': 'Preseptal: swollen lid, white and mobile eye',
    'Sinusite ethmoïdale : l’infection franchit la lame papyracée': 'Ethmoid sinusitis: infection crosses the lamina papyracea',
    'Abcès sous-périosté : le globe est poussé en avant': 'Subperiosteal abscess: the globe is pushed forward',
    'À l’apex : nerf optique et sinus caverneux menacés': 'At the apex: optic nerve and cavernous sinus at risk'
  });

  /* ===== H2 · Chalazion et orgelet ===== */
  reg('o-chalazion', [
    [lid2({ hl: 'gland' }, 98, 1.2, -12) + front({ orifices: true, hlOrif: true }, 58, 150, 0.68) + Tb(300, 30, 'Glande de Meibomius', 'middle'), 'Glandes de Meibomius : le lipide des larmes sort au bord libre'],
    [lid2({ plug: true, dilate: true, hl: 'plug' }, 98, 1.2, -12) + front({ orifices: true }, 58, 150, 0.68) + Tb(300, 30, 'Orifice bouché', 'middle'), 'Orifice bouché (blépharite, rosacée) : le sébum s’accumule'],
    [lid2({ plug: true, dilate: true, granu: true, hl: 'granu' }, 98, 1.2, -12) + front({ nodule: true, hlNod: true }, 58, 150, 0.68) + Tb(300, 30, 'Chalazion', 'middle'), 'Le sébum fuit dans le tarse : granulome indolore, le chalazion'],
    [lid2({ stye: true, hl: 'stye' }, 98, 1.2, -12) + front({ stye: true, hlStye: true }, 58, 150, 0.68) + Tb(300, 30, 'Orgelet', 'middle'), 'Orgelet : infection aiguë d’une glande du bord libre, douloureuse'],
    [lid2({ warm: true, drain: true, hl: 'gland' }, 98, 1.2, -12) + front({ orifices: true, warm: true }, 58, 150, 0.68) + Tb(300, 30, 'Chaleur, massage', 'middle'), 'Chaleur et massage fluidifient le sébum ; sinon incision ou triamcinolone']
  ], {
    'Glande de Meibomius': 'Meibomian gland', 'Orifice bouché': 'Blocked orifice', 'Chalazion': 'Chalazion', 'Orgelet': 'Stye', 'Chaleur, massage': 'Heat, massage',
    'Glandes de Meibomius : le lipide des larmes sort au bord libre': 'Meibomian glands: tear lipid exits at the lid margin',
    'Orifice bouché (blépharite, rosacée) : le sébum s’accumule': 'Blocked orifice (blepharitis, rosacea): the secretion builds up',
    'Le sébum fuit dans le tarse : granulome indolore, le chalazion': 'It leaks into the tarsus: a painless granuloma, the chalazion',
    'Orgelet : infection aiguë d’une glande du bord libre, douloureuse': 'Stye: an acute, painful infection of a lid-margin gland',
    'Chaleur et massage fluidifient le sébum ; sinon incision ou triamcinolone': 'Heat and massage thin the secretion; otherwise incision or triamcinolone'
  });

  /* ===== H3 · Ptosis ===== */
  reg('o-ptosis', [
    [front({ mrdLine: true }, 84, 104, 1.05) + lid2({ hl: 'motors' }, 196, 0.82) + Tb(262, 196, 'Releveur (III) et Müller', 'middle'), 'Deux moteurs lèvent la paupière ; MRD1 normal ≈ 4–5 mm'],
    [front({ mrd: 7, crease: 50, hlCrease: true, mrdLine: true }, 84, 104, 1.05) + lid2({ drop: 16, gap: true, hl: 'gap' }, 196, 0.82) + Tb(262, 196, 'Aponévrose désinsérée', 'middle'), 'Aponévrose désinsérée : ptosis, pli haut, bonne fonction'],
    [front({ mrd: 12, pupil: 5, hlPupil: true }, 84, 104, 1.05) + lid2({ drop: 6, weakMul: true, hl: 'mul' }, 196, 0.82) + Tb(262, 196, 'Müller sans influx', 'middle'), 'Müller sans influx sympathique : ptosis léger et myosis (Horner)'],
    [front({ mrd: 0, pupil: 12 }, 84, 104, 1.05) + lid2({ drop: 34, weakLev: true, hl: 'lev' }, 196, 0.82) + Tb(262, 196, 'Releveur sans III', 'middle'), 'Releveur sans influx (III) : ptosis marqué, pupille dilatée'],
    [front({ mrd: 8, ice: true, up: true, hlUp: true }, 84, 104, 1.05) + lid2({ drop: 16 }, 196, 0.82) + Tb(262, 196, 'Jonction fatigable', 'middle'), 'Myasthénie : ptosis variable, que la glace améliore']
  ], {
    'Releveur (III)': 'Levator (CN III)', 'Müller (sympathique)': 'Müller (sympathetic)', 'Aponévrose désinsérée': 'Disinserted aponeurosis', 'Müller sans influx': 'Müller denervated',
    'Releveur sans III': 'Levator without CN III', 'Jonction fatigable': 'Fatigable junction', 'MRD1': 'MRD1', 'glace': 'ice',
    'Deux moteurs lèvent la paupière ; MRD1 normal ≈ 4–5 mm': 'Two motors lift the lid; normal MRD1 ≈ 4–5 mm',
    'Aponévrose désinsérée : ptosis, pli haut, bonne fonction': 'Disinserted aponeurosis: ptosis, high crease, good function',
    'Müller sans influx sympathique : ptosis léger et myosis (Horner)': 'Müller without sympathetic drive: mild ptosis and miosis (Horner)',
    'Releveur sans influx (III) : ptosis marqué, pupille dilatée': 'Levator without drive (CN III): marked ptosis, dilated pupil',
    'Myasthénie : ptosis variable, que la glace améliore': 'Myasthenia: variable ptosis that ice improves'
  });

  /* ===== H4 · Orbitopathie thyroïdienne ===== */
  reg('o-orbitopathie-thyroidienne', [
    [orbit({ fibro: true, hl: 'fat', lab: [[196, 66, 'Fibroblastes', 'middle']] }), 'Anticorps anti-récepteur de la TSH : les fibroblastes de l’orbite s’activent'],
    [orbit({ fibro: true, ted: true, prop: true, hl: 'prop', lab: [[60, 34, 'Exophtalmie', 'middle']] }), 'Graisse et muscles gonflent : le globe avance (exophtalmie)'],
    [orbit({ fibro: true, ted: true, prop: true, hl: 'mus', view: 'double', lab: [[214, 150, 'Muscle épaissi', 'middle']] }), 'Muscles raides : l’œil tourne mal, diplopie restrictive'],
    [orbit({ fibro: true, ted: true, prop: true, dry: true, hl: 'cornea', lab: [[60, 34, 'Cornée exposée', 'middle']] }), 'Paupière rétractée, globe en avant : la cornée s’assèche'],
    [orbit({ fibro: true, ted: true, prop: true, crowd: true, view: 'dim', hl: 'crowd', lab: [[262, 140, 'Apex', 'middle']] }), 'À l’apex, les muscles écrasent le nerf optique : urgence']
  ], {
    'Fibroblastes': 'Fibroblasts', 'Exophtalmie': 'Proptosis', 'Muscle épaissi': 'Thickened muscle', 'Cornée exposée': 'Exposed cornea', 'Apex': 'Apex',
    'Anticorps anti-récepteur de la TSH : les fibroblastes de l’orbite s’activent': 'TSH-receptor antibodies switch on orbital fibroblasts',
    'Graisse et muscles gonflent : le globe avance (exophtalmie)': 'Fat and muscles swell: the globe moves forward (proptosis)',
    'Muscles raides : l’œil tourne mal, diplopie restrictive': 'Stiff muscles: the eye moves poorly, restrictive diplopia',
    'Paupière rétractée, globe en avant : la cornée s’assèche': 'Retracted lid, forward globe: the cornea dries out',
    'À l’apex, les muscles écrasent le nerf optique : urgence': 'At the apex, the muscles crush the optic nerve: an emergency'
  });

  /* ===== H5 · Lésions malignes des paupières ===== */
  reg('o-tumeurs-paupiere', [
    [front({ orifices: true, margin: [0, 24, 58, 9] }, 180, 92, 1.75), 'Bord libre normal : cils alignés, orifices des glandes en rang'],
    [front({ orifices: true, bcc: true, hlBcc: true }, 180, 92, 1.75), 'Basocellulaire nodulaire : nodule perlé, télangiectasies'],
    ['<g transform="translate(52 4) scale(1.6)">' + margin({ bcc: true, hl: true }) + '</g>', 'Il s’ulcère et ronge le bord libre ; les cils tombent'],
    [front({ seb: true, bald: [8, 32], hlSeb: true }, 180, 92, 1.75), 'Carcinome sébacé : faux chalazion qui récidive, paupière épaissie'],
    [front({ orifices: true, bcc: true, ulcer: true, baldL: [-44, -16], margin: [-30, 28, 26, 18], dash: true }, 180, 92, 1.75), 'Biopsie, puis exérèse à marges contrôlées (Mohs)']
  ], {
    'Bord libre normal : cils alignés, orifices des glandes en rang': 'Normal lid margin: lashes in line, gland openings in a row',
    'Basocellulaire nodulaire : nodule perlé, télangiectasies': 'Nodular basal cell carcinoma: pearly nodule, telangiectasias',
    'Il s’ulcère et ronge le bord libre ; les cils tombent': 'It ulcerates and erodes the lid margin; the lashes fall out',
    'Carcinome sébacé : faux chalazion qui récidive, paupière épaissie': 'Sebaceous carcinoma: a recurring “chalazion”, a thickened lid',
    'Biopsie, puis exérèse à marges contrôlées (Mohs)': 'Biopsy, then excision with controlled margins (Mohs)'
  });

  /* ===== H6 · Larmoiement de l’adulte et dacryocystite ===== */
  reg('o-larmoiement', [
    [lacri({ hl: 'flow', lab: [[200, 186, 'Canal lacrymonasal', 'start'], [150, 60, 'Sac lacrymal', 'end']] }), 'Les larmes passent par les points, le sac puis le canal vers le nez'],
    [lacri({ more: true, hl: 'over', lab: [[226, 186, 'Larmes en excès', 'start']] }), 'Œil sec ou irrité : larmoiement réflexe, voies libres'],
    [lacri({ ect: true, hl: 'punctum', lab: [[200, 190, 'Point éversé', 'start']] }), 'Paupière éversée : le point ne trempe plus dans les larmes'],
    [lacri({ block: true, sac: true, hl: 'block', lab: [[136, 168, 'Canal bouché', 'start']] }), 'Canal lacrymonasal bouché : les larmes stagnent dans le sac'],
    [lacri({ block: true, sac: true, infect: true, hl: 'sac', lab: [[150, 60, 'Sac infecté', 'end']] }), 'Dacryocystite : le sac infecté gonfle sous le tendon canthal']
  ], {
    'Les larmes passent par les points, le sac puis le canal vers le nez': 'Tears drain through the puncta, the sac, then the duct into the nose',
    'Œil sec ou irrité : larmoiement réflexe, voies libres': 'Dry or irritated eye: reflex tearing, open drainage',
    'Paupière éversée : le point ne trempe plus dans les larmes': 'Everted lid: the punctum no longer dips into the tears',
    'Canal lacrymonasal bouché : les larmes stagnent dans le sac': 'Blocked nasolacrimal duct: tears pool in the sac',
    'Dacryocystite : le sac infecté gonfle sous le tendon canthal': 'Dacryocystitis: the infected sac swells below the canthal tendon'
  });

  /* ---------- kit O6: close-up of the lower lid margin (normal or nodular basal cell carcinoma), frame 160 × 118 ---------- */
  function margin(o) {
    o = o || {}; var s = '', t = !!o.bcc, cx = 80, cy = 66;
    s += R(0, 0, 160, 118, SUNK, null, 0); // lid skin
    s += P('M0,0 L160,0 L160,40 Q80,46 0,40 Z', SURF, null, 0); // globe (conjunctiva)
    s += P('M40,0 Q80,40 120,0', CW, C, 1.2); // lower part of the iris
    var mg = t ? 'M0,40 Q30,44 56,44 Q70,52 80,53 Q90,52 104,44 Q130,44 160,40' : 'M0,40 Q80,46 160,40';
    s += P(mg, 'none', INK, 2); // lid margin
    for (var x = 6; x <= 154; x += 8) { if (t && x > 50 && x < 110) continue; s += O(x, 44.5 - Math.abs(x - 80) * 0.05, 1.3, I2); } // meibomian openings
    for (x = 4; x <= 156; x += 6) { if (t && x > 50 && x < 110) continue; var y0 = 48 - Math.abs(x - 80) * 0.05; s += P('M' + x + ',' + n1(y0) + ' q' + (x < 80 ? -3 : 3) + ',7 ' + (x < 80 ? -5 : 5) + ',13', 'none', INK, 1.4, ' stroke-linecap="round"'); } // lashes
    if (t) {
      s += E(cx, cy, 28, 20, SURF, I2, 1.4) + E(cx, cy, 25, 17, 'none', SURF, 5) + E(cx, cy, 25, 17, 'none', I3, 0.8, ' stroke-opacity=".5"'); // rolled pearly border
      s += P('M' + (cx - 20) + ',' + (cy - 11) + ' q8,-7 18,-8', 'none', '#fff', 2.2, ' stroke-linecap="round" stroke-opacity=".85"') + P('M' + (cx + 8) + ',' + (cy + 15) + ' q9,-2 15,-9', 'none', '#fff', 1.8, ' stroke-linecap="round" stroke-opacity=".7"'); // pearly sheen
      s += P('M' + (cx - 26) + ',' + (cy + 2) + ' q5,-4 9,0 t9,1 M' + (cx + 16) + ',' + (cy - 10) + ' q4,3 8,1 t6,4 M' + (cx - 6) + ',' + (cy + 18) + ' q4,-3 8,0', 'none', RED, 1.1); // telangiectasias
      s += E(cx, cy + 1, 11, 7.5, I3, INK, 1, ' fill-opacity=".9"') + E(cx - 3, cy, 4, 2.4, HY, null, 0, ' fill-opacity=".9"') + E(cx + 4, cy + 3, 3, 1.8, HY, null, 0, ' fill-opacity=".8"'); // central ulcer, crust
      if (o.hl) s += flE(cx, cy - 4, 36, 26);
    } else if (o.hl) s += flE(80, 46, 70, 10);
    return s;
  }

  /* ---------- « Voir » schematics without a photo: Figures.oculo({ type: 'oculo', view }) for the compare blocks (normal vs pathological) ---------- */
  var VIEWS = {
    'ptosis-normal': ['f', { mrdLine: true }, 'Paupière normale : MRD1 de 4 à 5 mm'],
    'ptosis-apo': ['f', { mrd: 7, crease: 50, mrdLine: true }, 'Ptosis aponévrotique : MRD1 réduit, pli haut'],
    'ted-normal': ['f', {}, 'La paupière couvre le haut du limbe'],
    'ted-retraction': ['f', { mrd: 33, hlSclera: true }, 'Rétraction : sclère visible au-dessus du limbe'],
    'lid-normal': ['m', {}, 'Bord libre normal'],
    'lid-bcc': ['m', { bcc: true, hl: true }, 'Basocellulaire : nodule perlé ulcéré, cils perdus'],
    'lacri-normal': ['l', {}, 'Drainage normal vers le nez'],
    'lacri-dacryo': ['l', { block: true, sac: true, infect: true }, 'Dacryocystite : sac bouché, infecté']
  };
  addEN({ 'Paupière normale : MRD1 de 4 à 5 mm': 'Normal lid: MRD1 of 4 to 5 mm', 'Ptosis aponévrotique : MRD1 réduit, pli haut': 'Aponeurotic ptosis: low MRD1, high crease',
    'La paupière couvre le haut du limbe': 'The lid covers the top of the limbus', 'Rétraction : sclère visible au-dessus du limbe': 'Retraction: sclera visible above the limbus',
    'Bord libre normal': 'Normal lid margin', 'Basocellulaire : nodule perlé ulcéré, cils perdus': 'Basal cell carcinoma: ulcerated pearly nodule, lost lashes',
    'Drainage normal vers le nez': 'Normal drainage into the nose', 'Dacryocystite : sac bouché, infecté': 'Dacryocystitis: blocked, infected sac' });
  function oculoFigure(fig) {
    var v = VIEWS[fig && fig.view]; if (!v) return { svg: '', cap: '' };
    var inner = v[0] === 'f' ? front(v[1], 80, 62, 1) : v[0] === 'm' ? margin(v[1]) : lacri(v[1]), vb = v[0] === 'l' ? '60 0 300 200' : '0 0 160 118', cap = fx0(v[2]);
    return { svg: '<svg viewBox="' + vb + '" role="img" aria-label="' + esc(cap) + '" focusable="false">' + inner + '</svg>', cap: cap };
  }
  W.OPH.oculoFigure = oculoFigure;
  if (typeof Figures !== 'undefined' && !Figures.oculo) Figures.oculo = oculoFigure;

  W.MechOculo = { kit: { orbit: orbit, lid: lid, lid2: lid2, front: front, lacri: lacri, margin: margin, svg: svg } };
})();
