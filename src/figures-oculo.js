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
  if (typeof FS !== 'undefined') { P = FS.P; O = FS.O; E = FS.E; R = FS.R; Ln = FS.Ln; T = FS.T; Tb = FS.Tb; head = FS.head; Ar = FS.Ar; arL = FS.arL; flP = FS.flP; flO = FS.flO; flE = FS.flE; svg = FS.svg; } // figure style « Pictogramme » (src/fig-style.js)
  function spindle(x0, y0, x1, y1, w, tendon) { // extraocular muscle: thin tendon at the globe (x0,y0), belly of width w, thin at the apex
    var dx = x1 - x0, dy = y1 - y0, L = Math.hypot(dx, dy), nx = -dy / L, ny = dx / L, a = [], b = [], k, t, h, tf = tendon == null ? 0.16 : tendon;
    for (k = 0; k <= 16; k++) { t = k / 16; h = t < tf ? 1 : Math.max(1, (w / 2) * Math.sin(Math.PI * (t - tf) / (1 - tf))); a.push(n1(x0 + dx * t + nx * h) + ',' + n1(y0 + dy * t + ny * h)); b.unshift(n1(x0 + dx * t - nx * h) + ',' + n1(y0 + dy * t - ny * h)); }
    return 'M' + a.join(' L') + ' L' + b.join(' L') + ' Z';
  }


  /* ===== Dec 16 redraw, style « Pictogramme » (src/fig-style.js): solid shapes, one accent (--fg-acc) for the decisive structure,
     numbered legend. Tissue colours: --fg-skin, --fg-muscle, --fg-pink (Müller, conjunctiva, sac), --fg-fat, --fg-cornea, --fg-iris,
     --fg-inflam (inflammation, infection), --fg-solid (globe, tarsus, nerve), --fg-mid (bone). ===== */
  var K = FS.k, SK = K.SK, MU = K.MU, PK = K.PK, FAT = K.FAT, CR = K.CR, IR = K.IR, SO = K.SO, MID = K.MID, BG = K.BG, DK = K.DK, LIN = K.LIN, ACC = K.ACC, INF = K.INF, AIR = K.AIR, LASH = K.LASH, line = K.line, blob = K.blob, dot = K.dot, ring = K.ring, oval = K.oval, arrow = K.arrow, curved = K.curved, bolt = K.bolt, cut = K.cut, icepack = K.icepack, warmpack = K.warmpack, drop = K.drop, eye = K.eye;

  /* ---------- kit L: the upper eyelid in sagittal section, anterior to the right (world 720 × 400, 12 units per mm),
     placed with lid(o, ox, oy, k): x' = ox + (x − 300)·k, y' = oy + y·k. Levator and its aponeurosis to the anterior tarsus,
     Müller to the upper tarsal border, tarsus with one Meibomian gland, skin with its crease, globe and cornea. ---------- */
  function lidGeo(o) {
    var mrd = o.mrd == null ? 4.5 : o.mrd, my = 300 - mrd * 12, mx = 430 + Math.sqrt(Math.max(0, 94 * 94 - (my - 300) * (my - 300))) + 3, tt = my - 120;
    return { my: my, mx: mx, tt: tt };
  }
  var X0 = 392; // left edge of the section in world units (the front of the globe stays in view)
  function lid(o, ox, oy, k) {
    o = o || {}; var g = lidGeo(o), my = g.my, mx = g.mx, tt = g.tt, id = 'ol' + (K.uid()), s = '', hl = o.hl;
    s += '<clipPath id="' + id + '"><rect x="' + X0 + '" y="0" width="' + n1((360 - ox) / k) + '" height="' + n1(Math.min(400, (200 - oy) / k)) + '" rx="' + n1(10 / k) + '"/></clipPath>';
    s += '<g transform="translate(' + n1(ox) + ' ' + n1(oy) + ') scale(' + k + ') translate(-' + X0 + ' 0)"><g clip-path="url(#' + id + ')">';
    s += blob('M0,0 H540 Q584,0 584,40 Q584,64 562,64 Q544,64 542,48 Q540,26 516,26 H0 Z', MID); // orbital roof and rim
    s += dot(368, 300, 144, SO) + blob('M494,231 A94,94 0 0 1 494,369 Z', CR) + R(472, 236, 11, 50, IR, null, 0, 5.5) + R(472, 314, 11, 50, IR, null, 0, 5.5);
    var levC = hl === 'lev' || hl === 'motors' ? ACC : o.lev === 'weak' ? MID : MU;
    s += blob('M300,40 C380,36 420,37 446,44 L446,62 C420,66 380,68 300,70 Z', levC);
    var apo = o.apo === 'dis' ? 'M446,46 C496,58 ' + n1(mx + 2) + ',' + n1(tt - 46) + ' ' + n1(mx - 2) + ',' + n1(tt - 12) : 'M446,46 C500,58 ' + n1(mx + 14) + ',' + n1(tt + 20) + ' ' + n1(mx + 12) + ',' + n1(my - 44);
    s += line(apo, hl === 'apo' ? ACC : SO, hl === 'apo' ? 9 : 7);
    if (o.apo === 'dis') s += line('M' + n1(mx + 4) + ',' + n1(tt + 6) + ' L' + n1(mx + 12) + ',' + n1(my - 44), SO, 4, ' stroke-dasharray="2 9" opacity=".7"');
    var mulC = hl === 'mul' || hl === 'motors' ? ACC : o.mul === 'weak' ? MID : PK;
    s += line('M430,66 C470,72 ' + n1(mx - 12) + ',' + n1(tt - 40) + ' ' + n1(mx - 14) + ',' + n1(tt + 2), mulC, 13);
    // tarsus, with one Meibomian gland and its orifice at the posterior lid margin
    var tar = 'M' + n1(mx) + ',' + n1(my) + ' C' + n1(mx - 4) + ',' + n1(my - 40) + ' ' + n1(mx - 11) + ',' + n1(tt + 34) + ' ' + n1(mx - 15) + ',' + n1(tt) +
      ' L' + n1(mx - 3) + ',' + n1(tt - 2) + ' C' + n1(mx + 1) + ',' + n1(tt + 34) + ' ' + n1(mx + 9) + ',' + n1(my - 40) + ' ' + n1(mx + 14) + ',' + n1(my) + ' Z';
    s += blob(tar, SO);
    if (o.gland || o.plug || o.granu) {
      var gw = o.dilate ? 9 : 5.5, gcol = hl === 'gland' || hl === 'plug' ? ACC : FAT;
      s += line('M' + n1(mx - 6) + ',' + n1(tt + 14) + ' C' + n1(mx - 4) + ',' + n1(tt + 60) + ' ' + n1(mx) + ',' + n1(my - 30) + ' ' + n1(mx + 2) + ',' + n1(my - 2), gcol, gw);
      if (o.plug) s += dot(mx + 2, my + 2, 7, DK) + (hl === 'plug' ? ring(mx + 2, my + 2, 13) : '');
      if (o.granu) s += '<ellipse cx="' + n1(mx + 8) + '" cy="' + n1(my - 62) + '" rx="22" ry="30" fill="' + (hl === 'granu' ? ACC : FAT) + '" stroke="' + BG + '" stroke-width="4"/>';
    }
    // skin: brow, crease, pretarsal skin to the anterior lid margin, lashes
    var cr = tt + 44 - (o.apo === 'dis' ? 18 : 0);
    s += line('M612,0 C630,36 604,66 582,80 C566,' + n1(cr - 30) + ' 556,' + n1(cr - 6) + ' 550,' + n1(cr) + ' C' + n1(mx + 30) + ',' + n1(cr + 30) + ' ' + n1(mx + 24) + ',' + n1(my - 26) + ' ' + n1(mx + 16) + ',' + n1(my + 2) + ' L' + n1(mx) + ',' + n1(my + 2), SK, 10);
    for (var j = 0; j < 3; j++) s += line('M' + n1(mx + 13 + j * 2) + ',' + n1(my + 2) + ' q' + (14 + j * 4) + ',' + (10 - j * 3) + ' ' + (26 + j * 6) + ',' + (-6 - j * 6), LASH, 4.5);
    if (o.stye) s += '<ellipse cx="' + n1(mx + 22) + '" cy="' + n1(my - 8) + '" rx="17" ry="15" fill="' + (hl === 'stye' ? ACC : INF) + '" stroke="' + BG + '" stroke-width="4"/>';
    if (o.warm) s += line('M' + n1(mx + 70) + ',' + n1(my - 110) + ' q10,12 0,24 t0,24 M' + n1(mx + 92) + ',' + n1(my - 104) + ' q10,12 0,24 t0,24', ACC, 6) + arrow(mx + 2, my + 6, mx + 2, my + 40, ACC, 6);
    if (o.drive) s += bolt(o.drive === 'mul' ? 452 : 330, o.drive === 'mul' ? 92 : 10, ACC);
    if (o.cutLev) s += cut(330, 55);
    if (o.cutMul) s += cut(458, 90);
    s += '</g></g>';
    return s;
  }
  function lidPt(o, ox, oy, k, which) { // where a part of kit L lands in the figure (for its numbered badge)
    var g = lidGeo(o || {}), p = { lev: [424, 52], apo: [o && o.apo === 'dis' ? g.mx + 2 : g.mx + 18, g.tt - (o && o.apo === 'dis' ? 34 : -10)], mul: [g.mx - 30, g.tt - 26], tar: [g.mx - 2, g.tt + 64], gland: [g.mx - 4, g.tt + 40], granu: [g.mx + 8, g.my - 62], stye: [g.mx + 22, g.my - 8], plug: [g.mx + 2, g.my + 2], skin: [g.mx + 40, g.tt + 20] }[which];
    return [ox + (p[0] - X0) * k, oy + p[1] * k];
  }
  function badge(xy, txt, dx, dy) { return T(xy[0] + (dx || 0), xy[1] + (dy || 0) + 4, txt, 'middle'); } // T() turns a name into a numbered badge + legend line

  /* ---------- kit O: one orbit in axial section, anterior left, apex right, temple up, nose down ----------
     o: pre (preseptal swelling), sinus (ethmoiditis), cross (spread through the lamina), spa (subperiosteal abscess), shift, prop,
        ted (thick muscles, tendons spared), fibro, crowd (apical crowding), dry (exposed cornea), hl */
  function orbit(o) {
    o = o || {}; var s = '', hl = o.hl, gx = 132 - (o.prop ? 22 : 0), gy = 100 - (o.shift ? 10 : 0), gr = 36;
    var fatC = o.ted || hl === 'fat' ? FAT : AIR, fatOp = '';
    s += blob('M78,22 L300,94 L300,106 L80,178 Q46,100 78,22 Z', fatC, fatOp + (hl === 'fat' ? ' class="fs-acc"' : ''));
        if (o.fibro) [[176, 66], [212, 84], [190, 132], [242, 120], [228, 92], [160, 142], [262, 104]].forEach(function (q) { s += dot(q[0], q[1], hl === 'fat' ? 5 : 3.4, hl === 'fat' ? ACC : DK, hl === 'fat' ? ' class="fs-accf" stroke="' + BG + '" stroke-width="2"' : ''); });
    s += blob('M60,6 L304,86 L304,96 L66,22 Z', MID) + blob('M66,178 L304,104 L304,114 L70,194 Z', o.cross ? MID : MID); // walls: lateral (thick), medial lamina papyracea
    for (var i = 0; i < 5; i++) { var cx0 = 104 + i * 38, top = 184 - (cx0 - 66) * (80 / 238) + 6; s += R(cx0, top, 30, Math.min(26, 200 - top), o.sinus && i < 4 ? (hl === 'sinus' ? ACC : INF) : AIR, null, 0, 6); }
    if (o.cross) s += arrow(170, 168, 182, 138, INF, 3.6) + arrow(214, 156, 224, 128, INF, 3.6);
    // muscles: medial and lateral recti (tendons spared in TED), optic nerve to the apex, cavernous sinus beyond
    var mw = o.ted ? 26 : 13;
    s += blob(spindle(gx + 8, gy - 30, 298, 95, mw, o.ted ? 0.22 : 0.16), hl === 'mus' ? ACC : MU) + blob(spindle(gx + 8, gy + 30, 298, 105, mw, o.ted ? 0.22 : 0.16), hl === 'mus' ? ACC : MU);
    var nw = o.crowd ? 5 : 9;
    s += blob('M' + (gx + gr - 4) + ',' + (gy - 7) + ' C210,' + (gy - 7) + ' 270,' + (100 - nw) + ' 304,' + (100 - nw * 0.6) + ' L304,' + (100 + nw * 0.6) + ' C270,' + (100 + nw) + ' 210,' + (gy + 7) + ' ' + (gx + gr - 4) + ',' + (gy + 7) + ' Z', hl === 'apex' || hl === 'crowd' ? ACC : SO);
    s += '<ellipse cx="324" cy="100" rx="18" ry="22" fill="' + (hl === 'apex' ? ACC : PK) + '"/>';
    if (o.spa) s += blob('M150,160 Q190,124 250,128 Q260,134 252,140 Q200,150 150,168 Z', hl === 'spa' ? ACC : INF);
    // globe, cornea, lids in front of the septum
    s += dot(gx, gy, gr, SO) + blob('M' + (gx - 30) + ',' + (gy - 20) + ' A24,24 0 0 0 ' + (gx - 30) + ',' + (gy + 20) + ' Z', hl === 'cornea' ? ACC : CR);
    var lidF = o.pre ? 'M66,14 Q-6,100 70,190 L84,178 Q46,100 80,22 Z' : 'M66,14 Q18,100 70,190 L84,178 Q50,100 80,22 Z';
    s += blob(lidF, o.pre ? (hl === 'pre' ? ACC : INF) : SK);
    s += line('M80,22 Q' + (o.prop ? 40 : 50) + ',100 84,178', hl === 'septum' ? ACC : LIN, hl === 'septum' ? 5 : 3, hl === 'septum' ? '' : ' stroke-dasharray="1 7"');
    if (o.prop) s += arrow(gx - 34, 38, gx - 62, 38, hl === 'prop' ? ACC : LIN, 3.4);
    if (o.dry) s += line('M' + (gx - 54) + ',' + (gy - 24) + ' q-6,24 0,48', ACC, 4);
    if (o.crowd) s += ring(282, 100, 20);
    if (hl === 'apex') s += ring(300, 100, 26);
    return s;
  }

  /* ---------- kit A: lacrimal drainage, front view of a left eye (nose on the left of the picture) ---------- */
  function lacri(o) {
    o = o || {}; var s = '', hl = o.hl, ect = !!o.ect;
    s += line('M84,8 C92,60 80,130 52,196', SK, 7); // side of the nose
    s += blob('M290,36 C318,24 346,40 344,62 C332,74 300,70 288,58 Z', hl === 'gland' ? ACC : PK); // lacrimal gland, superotemporal
    // eye
    var up = 'M170,110 C200,74 280,66 344,94', lo = ect ? ' C300,146 230,162 178,150 Z' : ' C300,136 220,142 170,110 Z';
    var lid0 = 'la' + K.uid();
    s += blob(up + lo, SO) + '<clipPath id="' + lid0 + '"><path d="' + up + lo + '"/></clipPath><g clip-path="url(#' + lid0 + ')">' + dot(258, 106, 34, IR) + dot(258, 106, 12, DK) + '</g>';
    s += line(up, SK, 7) + line('M344,94' + lo.replace(' Z', ''), SK, 4, ' opacity=".8"');
    // puncta, canaliculi, sac, nasolacrimal duct
    var lp = ect ? [184, 152] : [178, 120];
    var sacW = o.sac ? 34 : 24, sacC = o.infect ? (hl === 'sac' ? ACC : INF) : hl === 'sac' ? ACC : PK;
    s += line('M176,100 C160,96 146,98 132,104', PK, 7);
    if (o.cut) { // torn lower canaliculus: a stump at the punctum, a gap, a stump at the sac (accent on the gap)
      s += line('M' + lp[0] + ',' + lp[1] + ' C' + (lp[0] - 8) + ',' + (lp[1] + 2) + ' 160,122 156,122', PK, 7) + line('M146,118 C142,114 138,112 132,110', PK, 7);
      s += line('M151,111 L151,130', hl === 'cut' ? ACC : DK, 4) + (hl === 'cut' ? ring(151, 120, 15) : '');
    } else s += line('M' + lp[0] + ',' + lp[1] + ' C' + (lp[0] - 18) + ',' + (lp[1] + 4) + ' 148,118 132,110', PK, 7);
    s += R(118 - sacW / 2, 62, sacW, 70, sacC, null, 0, sacW / 2);
    if (o.infect) s += '<ellipse cx="118" cy="112" rx="40" ry="38" fill="' + INF + '" opacity=".28"/>';
    s += R(110, 128, 16, 66, o.block ? MID : PK, null, 0, 8);
    s += line('M98,86 L170,106', o.hl === 'tendon' ? ACC : SO, 6); // medial canthal tendon, in front of the sac (the sac fundus rises just above it)
    if (o.block) s += R(104, 148, 28, 10, hl === 'block' ? ACC : DK, null, 0, 5);
    s += dot(176, 100, 4.5, DK) + dot(lp[0], lp[1], 4.5, DK);
    if (hl === 'punctum') s += ring(lp[0], lp[1], 11);
    // tears
    if (hl === 'flow') s += curved('M292,66 C270,96 220,104 188,108', 190, 108, 185, ACC, 4) + arrow(118, 140, 118, 186, ACC, 4);
    else if (!o.block && !ect && !o.more) s += curved('M292,66 C270,96 220,104 190,108', 192, 108, 185, LIN, 2.6);
    if (o.more || o.block || ect || o.cut) [[214, 150], [226, 166], [208, 180]].forEach(function (q) { s += drop(q[0], q[1], hl === 'over' ? ACC : CR); });
    return s;
  }

  /* ---------- kit M: close-up of the lower lid margin, front view (frame 360 × 200, or scaled) ---------- */
  function margin(o, tx, ty, k) {
    o = o || {}; k = k || 1; var s = '', cx = 180, cy = 112, gap = o.bcc || o.seb, hl = o.hl;
    var mid = 'om' + (K.uid());
    s += '<g transform="translate(' + (tx || 0) + ' ' + (ty || 0) + ') scale(' + k + ')' + (o.upper ? ' translate(0 200) scale(1 -1)' : '') + '"><clipPath id="' + mid + '"><rect x="8" y="4" width="344" height="192" rx="26"/></clipPath><g clip-path="url(#' + mid + ')">';
    s += R(0, 0, 360, 200, SK, null, 0, 0); // lid skin
    s += blob('M0,0 H360 V60 Q180,74 0,60 Z', SO) + blob('M110,0 Q180,64 250,0 Z', IR) + blob('M152,0 Q180,24 208,0 Z', DK); // globe, iris, pupil
    if (o.seb) s += blob('M60,66 Q180,92 300,66 L300,140 Q180,170 60,140 Z', FAT) + (hl === 'seb' ? oval(180, 108, 132, 52) : '');
    s += line('M0,62 Q180,78 360,62', PK, 7); // lid margin
    var lac = o.lac, nlac = function (x) { return lac && x > 164 && x < 196; };
    for (var x = 14; x <= 346; x += 16) { if (nlac(x)) continue; if (gap && x > 108 && x < 252) continue; s += dot(x, 70 - Math.abs(x - 180) * 0.045 + 1, 3.6, DK); } // Meibomian orifices
    for (x = 10; x <= 350; x += 13) { if (nlac(x)) continue; if (gap && x > 100 && x < 260) continue; var y0 = 78 - Math.abs(x - 180) * 0.045; s += line('M' + x + ',' + n1(y0) + ' q' + (x < 180 ? -4 : 4) + ',10 ' + (x < 180 ? -7 : 7) + ',20', DK, 4); } // lashes
    if (o.bcc) {
      s += '<ellipse cx="' + cx + '" cy="' + cy + '" rx="56" ry="38" fill="' + PK + '"/><ellipse cx="' + cx + '" cy="' + cy + '" rx="46" ry="29" fill="' + SO + '"/>'; // rolled pearly border
      s += line('M' + (cx - 44) + ',' + (cy - 8) + ' q8,-8 16,0 t14,2 M' + (cx + 20) + ',' + (cy - 22) + ' q6,6 14,2 t10,6', INF, 2.6); // telangiectasias
      if (o.ulcer !== false) s += '<ellipse cx="' + cx + '" cy="' + (cy + 2) + '" rx="18" ry="11" fill="' + DK + '"/>';
      if (hl === 'bcc') s += oval(cx, cy, 70, 50);
    }
    if (lac) { // laceration through the lid margin: a dark wedge, fat in the wound (fat), sutures across it (suture)
      if (o.suture) s += line('M180,60 L180,150', DK, 3) + line('M162,78 H198 M160,102 H200 M162,126 H198', ACC, 4.5);
      else s += blob('M166,60 L194,60 L185,152 L175,152 Z', DK);
      if (o.fat) s += '<ellipse cx="180" cy="128" rx="17" ry="13" fill="' + (hl === 'fat' ? ACC : FAT) + '"/>';
      if (hl === 'lac') s += oval(180, 106, 40, 58);
      if (hl === 'globe') s += oval(180, 22, 112, 40);
    }
    if (o.margin) s += '<ellipse cx="' + cx + '" cy="' + cy + '" rx="84" ry="60" fill="none" stroke="' + ACC + '" stroke-width="4" stroke-dasharray="10 8"/>';
    s += '</g>';
    if (hl === 'margin') s += oval(180, 70, 164, 18);
    return s + '</g>';
  }


  /* ---------- kit LL: the lower eyelid in sagittal section, anterior to the right, drawn in the right half (x 180–360) ----------
     o: lax (pulled off the globe), ent (rolled in), ect (rolled out), trich (one lash turned back), spk (keratitis), hl */
  function llid(o) {
    o = o || {}; var s = '', hl = o.hl, id = 'll' + (K.uid()), rot = o.ent ? -30 : o.ect ? 34 : 0, dx = o.lax ? 16 : 0;
    s += '<clipPath id="' + id + '"><rect x="184" y="4" width="172" height="192" rx="18"/></clipPath><g clip-path="url(#' + id + ')">';
    s += dot(150, 0, 130, SO) + blob('M226,-60 A90,90 0 0 1 226,52 Z', CR); // globe and the lower edge of the cornea (top of the panel)
    if (o.spk) [[246, 30], [252, 44], [256, 58], [242, 50]].forEach(function (q) { s += dot(q[0], q[1], 3.4, ACC, ' class="fs-accf"'); });
    s += '<g transform="translate(' + dx + ' 0) rotate(' + rot + ' 282 150)">';
    s += blob('M259,72 C262,120 262,160 256,200 L306,200 C306,150 304,110 300,72 Z', SK); // the lower lid
    s += blob('M259,72 C262,120 262,160 256,200 L263,200 C268,160 268,120 266,72 Z', o.ect && hl === 'conj' ? ACC : PK); // conjunctiva on its back
    s += R(265, 74, 11, 42, SO, null, 0, 4); // tarsus (≈ 4 mm)
    for (var i = 0; i < 6; i++) s += '<ellipse cx="288" cy="' + (86 + i * 19) + '" rx="7" ry="8" fill="' + (hl === 'orb' ? ACC : MU) + '"/>'; // orbicularis
    s += line('M270,118 C262,150 248,176 230,200', o.ent ? MID : hl === 'ret' ? ACC : MU, 7, o.ent ? ' stroke-dasharray="3 7"' : ''); // retractors to the lower tarsal border
    var lc = (o.ent || o.trich) && hl === 'lash' ? ACC : LASH;
    s += line('M296,72 q16,6 24,22', o.ent ? lc : LASH, 4) + line('M299,74 q18,2 28,14', o.ent ? lc : LASH, 4);
    if (o.trich) s += line('M276,70 q-6,-16 -22,-26', hl === 'lash' ? ACC : LASH, 4);
    if (o.ent) s += '<ellipse cx="290" cy="62" rx="7" ry="8" fill="' + MU + '"/>' + arrow(304, 120, 304, 70, LIN, 3); // preseptal orbicularis riding up over the tarsus
    s += '</g>';
    if (o.lax) s += arrow(316, 140, 346, 140, hl === 'lax' ? ACC : LIN, 3.6);
    return s + '</g>';
  }
  var LZ = [180, -10, 0.68]; // the section sits in the right half of every two-panel step
  function reg(id, steps, en) { if (en) addEN(en); if (typeof steps === 'function') steps = steps(); W.OPH.mech[id] = { steps: steps.map(function (st) { var lab = fx0(st[1]); return { svg: svg(st[0], lab), label: st[1] }; }) }; } // steps as a function: drawn after the EN words are registered
  function two(eyeO, lidO, extra) { return eye(eyeO, 86, 104, 0.62) + lid(lidO, LZ[0], LZ[1], LZ[2]) + (extra || ''); } // front view left, section right

  /* ===== H1 · Cellulite préseptale ou orbitaire ===== */
  reg('o-cellulite', function () { return [
    [orbit({ hl: 'septum' }) + T(60, 196, 'Septum orbitaire', 'middle') + T(40, 30, 'Paupière', 'middle') + T(122, 150, 'Orbite', 'middle'), 'Le septum sépare la paupière de l’orbite'],
    [orbit({ pre: true, hl: 'pre' }) + T(40, 30, 'Paupière', 'middle') + T(122, 150, 'Orbite', 'middle'), 'Préseptale : paupière gonflée, œil blanc et mobile'],
    [orbit({ pre: true, sinus: true, cross: true, hl: 'sinus' }) + T(154, 196, 'Ethmoïde', 'middle') + T(250, 150, 'Lame papyracée', 'middle'), 'Sinusite ethmoïdale : l’infection franchit la lame papyracée'],
    [orbit({ pre: true, sinus: true, spa: true, shift: true, prop: true, hl: 'spa' }) + T(204, 140, 'Abcès sous-périosté', 'middle'), 'Abcès sous-périosté : le globe est poussé en avant'],
    [orbit({ pre: true, sinus: true, spa: true, shift: true, prop: true, hl: 'apex' }) + T(270, 74, 'Nerf optique', 'middle') + T(334, 132, 'Sinus caverneux', 'middle'), 'À l’apex : nerf optique et sinus caverneux menacés']
  ]; }, {
    'Paupière': 'Eyelid', 'Orbite': 'Orbit', 'Ethmoïde': 'Ethmoid', 'Lame papyracée': 'Lamina papyracea', 'Septum orbitaire': 'Orbital septum', 'Abcès sous-périosté': 'Subperiosteal abscess', 'Nerf optique': 'Optic nerve', 'Sinus caverneux': 'Cavernous sinus',
    'Le septum sépare la paupière de l’orbite': 'The septum separates the eyelid from the orbit',
    'Préseptale : paupière gonflée, œil blanc et mobile': 'Preseptal: swollen lid, white and mobile eye',
    'Sinusite ethmoïdale : l’infection franchit la lame papyracée': 'Ethmoid sinusitis: infection crosses the lamina papyracea',
    'Abcès sous-périosté : le globe est poussé en avant': 'Subperiosteal abscess: the globe is pushed forward',
    'À l’apex : nerf optique et sinus caverneux menacés': 'At the apex: optic nerve and cavernous sinus at risk'
  });

  /* ===== H2 · Chalazion et orgelet ===== */
  function lidT(o, which, txt, dx, dy) { return badge(lidPt(o, LZ[0], LZ[1], LZ[2], which), txt, dx, dy); }
  reg('o-chalazion', function () { return [
    [eye({ mrd: 4 }, 86, 104, 0.62) + lid({ gland: true, hl: 'gland' }, LZ[0], LZ[1], LZ[2]) + lidT({}, 'gland', 'Glande de Meibomius', -22, 0) + lidT({}, 'tar', 'Tarse', 22, 10), 'Glandes de Meibomius : le lipide des larmes sort au bord libre'],
    [eye({ mrd: 4 }, 86, 104, 0.62) + '<circle cx="96" cy="83" r="5" fill="' + ACC + '"/>' + lid({ gland: true, plug: true, dilate: true, hl: 'plug' }, LZ[0], LZ[1], LZ[2]) + lidT({}, 'plug', 'Orifice bouché', -20, 8), 'Orifice bouché (blépharite, rosacée) : le sébum s’accumule'],
    [eye({ mrd: 4 }, 86, 104, 0.62) + '<ellipse cx="100" cy="66" rx="16" ry="10" fill="' + ACC + '"/>' + lid({ gland: true, plug: true, dilate: true, granu: true, hl: 'granu' }, LZ[0], LZ[1], LZ[2]) + lidT({}, 'granu', 'Chalazion', 26, 0), 'Le sébum fuit dans le tarse : granulome indolore, le chalazion'],
    [eye({ mrd: 4 }, 86, 104, 0.62) + '<ellipse cx="104" cy="96" rx="12" ry="9" fill="' + ACC + '"/>' + lid({ stye: true, hl: 'stye' }, LZ[0], LZ[1], LZ[2]) + lidT({}, 'stye', 'Orgelet', 22, 6), 'Orgelet : infection aiguë d’une glande du bord libre, douloureuse'],
    [eye({ mrd: 4 }, 86, 104, 0.62) + warmpack(86, 36) + lid({ gland: true, warm: true, hl: 'gland' }, LZ[0], LZ[1], LZ[2]) + T(316, 30, 'Chaleur, massage', 'middle'), 'Chaleur et massage fluidifient le sébum ; sinon incision ou triamcinolone']
  ]; }, {
    'Glande de Meibomius': 'Meibomian gland', 'Tarse': 'Tarsus', 'Orifice bouché': 'Blocked orifice', 'Chalazion': 'Chalazion', 'Orgelet': 'Stye', 'Chaleur, massage': 'Heat, massage',
    'Glandes de Meibomius : le lipide des larmes sort au bord libre': 'Meibomian glands: tear lipid exits at the lid margin',
    'Orifice bouché (blépharite, rosacée) : le sébum s’accumule': 'Blocked orifice (blepharitis, rosacea): the secretion builds up',
    'Le sébum fuit dans le tarse : granulome indolore, le chalazion': 'It leaks into the tarsus: a painless granuloma, the chalazion',
    'Orgelet : infection aiguë d’une glande du bord libre, douloureuse': 'Stye: an acute, painful infection of a lid-margin gland',
    'Chaleur et massage fluidifient le sébum ; sinon incision ou triamcinolone': 'Heat and massage thin the secretion; otherwise incision or triamcinolone'
  });

  /* ===== H3 · Ptosis ===== */
  reg('o-ptosis', function () { return [
    [two({ hl: 'mrd' }, { hl: 'motors', drive: 'lev' }) + lidT({}, 'lev', 'Releveur (III)', 0, -16) + lidT({}, 'mul', 'Müller (sympathique)', -24, 4) + T(110, 64, 'MRD1', 'start'), 'Deux moteurs lèvent la paupière ; MRD1 normal ≈ 4–5 mm'],
    [two({ mrd: 1.5, crease: 11, hl: 'crease', mrdLine: true }, { mrd: 1.5, apo: 'dis', hl: 'apo' }) + lidT({ mrd: 1.5, apo: 'dis' }, 'apo', 'Aponévrose désinsérée', 18, 0), 'Aponévrose désinsérée : ptosis, pli haut, bonne fonction'],
    [two({ mrd: 3, mrd2: 4.6, pupil: 1.2, hl: 'pupil' }, { mrd: 3, mul: 'weak', hl: 'mul', cutMul: true }) + lidT({ mrd: 3 }, 'mul', 'Müller sans influx', -24, 4), 'Müller sans influx sympathique : ptosis léger et myosis (Horner)'],
    [two({ mrd: 0.6, pupil: 3.2, gaze: 2.4, gazeY: 1.6, hl: 'pupil' }, { mrd: 0.6, lev: 'weak', hl: 'lev', cutLev: true }) + lidT({ mrd: 0.6 }, 'lev', 'Releveur sans III', 0, -16), 'Releveur sans influx (III) : ptosis marqué, pupille dilatée'],
    [two({ mrd: 1.5, ice: true, up: true, mrdLine: true }, { mrd: 1.5, hl: 'lev' }) + T(86, 196, 'Test de la glace', 'middle') + lidT({ mrd: 1.5 }, 'lev', 'Jonction fatigable', 0, -16), 'Myasthénie : ptosis variable, que la glace améliore']
  ]; }, {
    'Releveur (III)': 'Levator (CN III)', 'Müller (sympathique)': 'Müller (sympathetic)', 'Aponévrose désinsérée': 'Disinserted aponeurosis', 'Müller sans influx': 'Müller denervated',
    'Releveur sans III': 'Levator without CN III', 'Jonction fatigable': 'Fatigable junction', 'MRD1': 'MRD1', 'Test de la glace': 'Ice test',
    'Deux moteurs lèvent la paupière ; MRD1 normal ≈ 4–5 mm': 'Two motors lift the lid; normal MRD1 ≈ 4–5 mm',
    'Aponévrose désinsérée : ptosis, pli haut, bonne fonction': 'Disinserted aponeurosis: ptosis, high crease, good function',
    'Müller sans influx sympathique : ptosis léger et myosis (Horner)': 'Müller without sympathetic drive: mild ptosis and miosis (Horner)',
    'Releveur sans influx (III) : ptosis marqué, pupille dilatée': 'Levator without drive (CN III): marked ptosis, dilated pupil',
    'Myasthénie : ptosis variable, que la glace améliore': 'Myasthenia: variable ptosis that ice improves'
  });

  /* ===== H4 · Orbitopathie thyroïdienne ===== */
  reg('o-orbitopathie-thyroidienne', function () { return [
    [orbit({ fibro: true, hl: 'fat' }) + T(206, 76, 'Fibroblastes', 'middle'), 'Anticorps anti-récepteur de la TSH : les fibroblastes de l’orbite s’activent'],
    [orbit({ fibro: true, ted: true, prop: true, hl: 'prop' }) + T(96, 24, 'Exophtalmie', 'middle'), 'Graisse et muscles gonflent : le globe avance (exophtalmie)'],
    [orbit({ fibro: true, ted: true, prop: true, hl: 'mus' }) + T(226, 136, 'Muscle épaissi', 'middle') + T(132, 150, 'Tendon épargné', 'middle'), 'Muscles raides : l’œil tourne mal, diplopie restrictive'],
    [orbit({ fibro: true, ted: true, prop: true, dry: true, hl: 'cornea' }) + T(60, 196, 'Cornée exposée', 'middle'), 'Paupière rétractée, globe en avant : la cornée s’assèche'],
    [orbit({ fibro: true, ted: true, prop: true, crowd: true, hl: 'crowd' }) + T(262, 132, 'Apex', 'middle') + T(250, 70, 'Nerf optique', 'middle'), 'À l’apex, les muscles écrasent le nerf optique : urgence']
  ]; }, {
    'Fibroblastes': 'Fibroblasts', 'Exophtalmie': 'Proptosis', 'Muscle épaissi': 'Thickened muscle', 'Tendon épargné': 'Tendon spared', 'Cornée exposée': 'Exposed cornea', 'Apex': 'Apex',
    'Anticorps anti-récepteur de la TSH : les fibroblastes de l’orbite s’activent': 'TSH-receptor antibodies switch on orbital fibroblasts',
    'Graisse et muscles gonflent : le globe avance (exophtalmie)': 'Fat and muscles swell: the globe moves forward (proptosis)',
    'Muscles raides : l’œil tourne mal, diplopie restrictive': 'Stiff muscles: the eye moves poorly, restrictive diplopia',
    'Paupière rétractée, globe en avant : la cornée s’assèche': 'Retracted lid, forward globe: the cornea dries out',
    'À l’apex, les muscles écrasent le nerf optique : urgence': 'At the apex, the muscles crush the optic nerve: an emergency'
  });

  /* ===== H5 · Lésions malignes des paupières ===== */
  reg('o-tumeurs-paupiere', function () { return [
    [margin({ hl: 'margin' }) + T(44, 128, 'Cils', 'middle') + T(320, 48, 'Orifices des glandes', 'middle'), 'Bord libre normal : cils alignés, orifices des glandes en rang'],
    [margin({ bcc: true, ulcer: false, hl: 'bcc' }) + T(262, 150, 'Bord perlé', 'middle') + T(116, 150, 'Télangiectasies', 'middle'), 'Basocellulaire nodulaire : nodule perlé, télangiectasies'],
    [margin({ bcc: true, hl: 'bcc' }) + T(180, 176, 'Ulcère', 'middle') + T(300, 96, 'Cils perdus', 'middle'), 'Il s’ulcère et ronge le bord libre ; les cils tombent'],
    [margin({ seb: true, upper: true, hl: 'seb' }) + T(180, 26, 'Paupière supérieure épaissie', 'middle'), 'Carcinome sébacé : faux chalazion qui récidive, paupière épaissie'],
    [margin({ bcc: true, margin: true }) + T(296, 172, 'Marges contrôlées', 'middle'), 'Biopsie, puis exérèse à marges contrôlées (Mohs)']
  ]; }, {
    'Cils': 'Lashes', 'Orifices des glandes': 'Gland openings', 'Bord perlé': 'Pearly border', 'Télangiectasies': 'Telangiectasias', 'Ulcère': 'Ulcer', 'Cils perdus': 'Lost lashes', 'Paupière épaissie': 'Thickened lid', 'Paupière supérieure épaissie': 'Thickened upper lid', 'Marges contrôlées': 'Controlled margins',
    'Bord libre normal : cils alignés, orifices des glandes en rang': 'Normal lid margin: lashes in line, gland openings in a row',
    'Basocellulaire nodulaire : nodule perlé, télangiectasies': 'Nodular basal cell carcinoma: pearly nodule, telangiectasias',
    'Il s’ulcère et ronge le bord libre ; les cils tombent': 'It ulcerates and erodes the lid margin; the lashes fall out',
    'Carcinome sébacé : faux chalazion qui récidive, paupière épaissie': 'Sebaceous carcinoma: a recurring “chalazion”, a thickened lid',
    'Biopsie, puis exérèse à marges contrôlées (Mohs)': 'Biopsy, then excision with controlled margins (Mohs)'
  });

  /* ===== H6 · Larmoiement de l’adulte et dacryocystite ===== */
  reg('o-larmoiement', function () { return [
    [lacri({ hl: 'flow' }) + T(318, 26, 'Glande lacrymale', 'middle') + T(150, 84, 'Sac lacrymal', 'middle') + T(146, 176, 'Canal lacrymonasal', 'middle'), 'Les larmes passent par les points, le sac puis le canal vers le nez'],
    [lacri({ more: true, hl: 'over' }) + T(262, 184, 'Larmes en excès', 'middle'), 'Œil sec ou irrité : larmoiement réflexe, voies libres'],
    [lacri({ ect: true, hl: 'punctum' }) + T(206, 172, 'Point éversé', 'middle'), 'Paupière éversée : le point ne trempe plus dans les larmes'],
    [lacri({ block: true, sac: true, hl: 'block' }) + T(150, 160, 'Canal bouché', 'middle'), 'Canal lacrymonasal bouché : les larmes stagnent dans le sac'],
    [lacri({ block: true, sac: true, infect: true, hl: 'sac' }) + T(160, 56, 'Sac infecté', 'middle'), 'Dacryocystite : le sac infecté gonfle sous le tendon canthal']
  ]; }, {
    'Glande lacrymale': 'Lacrimal gland', 'Sac lacrymal': 'Lacrimal sac', 'Canal lacrymonasal': 'Nasolacrimal duct', 'Larmes en excès': 'Excess tears', 'Point éversé': 'Everted punctum', 'Canal bouché': 'Blocked duct', 'Sac infecté': 'Infected sac',
    'Les larmes passent par les points, le sac puis le canal vers le nez': 'Tears drain through the puncta, the sac, then the duct into the nose',
    'Œil sec ou irrité : larmoiement réflexe, voies libres': 'Dry or irritated eye: reflex tearing, open drainage',
    'Paupière éversée : le point ne trempe plus dans les larmes': 'Everted lid: the punctum no longer dips into the tears',
    'Canal lacrymonasal bouché : les larmes stagnent dans le sac': 'Blocked nasolacrimal duct: tears pool in the sac',
    'Dacryocystite : le sac infecté gonfle sous le tendon canthal': 'Dacryocystitis: the infected sac swells below the canthal tendon'
  });


  /* ===== H7 · Entropion, ectropion et trichiasis ===== */
  function lo2(eo, lo, extra) { return eye(eo, 86, 92, 0.62) + llid(lo) + (extra || ''); }
  reg('o-malpositions', function () { return [
    [lo2({ lashes: true, mrd2: 5.6 }, { hl: 'ret' }) + T(228, 170, 'Rétracteurs', 'middle') + T(330, 110, 'Orbiculaire', 'middle'), 'Bord libre en place : le bord touche le globe, les cils pointent en avant'],
    [lo2({ lashes: true, mrd2: 6.4 }, { lax: true, hl: 'lax' }) + T(330, 166, 'Laxité', 'middle'), 'Avec l’âge, les tendons canthaux se distendent : la paupière se décolle'],
    [lo2({ lower: 'ent', spk: true, hl: 'lash' }, { ent: true, spk: true, hl: 'lash' }) + T(236, 92, 'Cils contre la cornée', 'middle') + T(330, 40, 'Orbiculaire préseptal', 'middle'), 'Entropion : le bord bascule en dedans, les cils frottent la cornée'],
    [lo2({ lower: 'ect', punctum: true, hl: 'punct' }, { ect: true, hl: 'conj' }) + T(30, 150, 'Point lacrymal', 'middle') + T(250, 186, 'Conjonctive exposée', 'middle'), 'Ectropion : le bord s’éverse, le point lacrymal quitte les larmes'],
    [lo2({ lower: 'trich', spk: true, hl: 'lash' }, { trich: true, spk: true, hl: 'lash' }) + T(236, 92, 'Cil dévié', 'middle'), 'Trichiasis : paupière en place, mais des cils poussent vers l’œil']
  ]; }, {
    'Rétracteurs': 'Retractors', 'Orbiculaire': 'Orbicularis', 'Orbiculaire préseptal': 'Preseptal orbicularis', 'Laxité': 'Laxity', 'Cils contre la cornée': 'Lashes on the cornea', 'Conjonctive exposée': 'Exposed conjunctiva', 'Point lacrymal': 'Punctum', 'Cil dévié': 'Misdirected lash',
    'Bord libre en place : le bord touche le globe, les cils pointent en avant': 'Lid margin in place: it touches the globe, lashes point forward',
    'Avec l’âge, les tendons canthaux se distendent : la paupière se décolle': 'With age the canthal tendons stretch: the lid pulls away',
    'Entropion : le bord bascule en dedans, les cils frottent la cornée': 'Entropion: the margin rolls in, lashes rub the cornea',
    'Ectropion : le bord s’éverse, le point lacrymal quitte les larmes': 'Ectropion: the margin turns out, the punctum leaves the tear lake',
    'Trichiasis : paupière en place, mais des cils poussent vers l’œil': 'Trichiasis: lid in place, but lashes grow toward the eye'
  });

  /* ===== H8 · Paralysie faciale : protéger l’œil ===== */
  function fp(o, extra) { return eye(o, 150, 92, 0.78) + (extra || ''); }
  reg('o-paralysie-faciale', function () { return [
    [fp({ orb: 'ok', vii: 'cut', hl: 'vii', lashes: true }) + T(318, 178, 'Nerf facial (VII)', 'middle'), 'Le nerf facial (VII) ne commande plus l’orbiculaire'],
    [fp({ orb: 'weak', mrd: -2.2, lashes: true, hl: 'orb' }) + T(150, 186, 'Orbiculaire inerte', 'middle') + T(274, 60, 'Lagophtalmie', 'middle'), 'L’œil ne ferme plus : la fente reste ouverte en essayant de fermer'],
    [fp({ orb: 'weak', mrd: -2.2, bell: true, spk: true, lashes: true }) + T(150, 186, 'Tiers inférieur exposé', 'middle') + T(274, 60, 'Signe de Bell', 'middle'), 'La nuit, le tiers inférieur de la cornée sèche en premier'],
    [fp({ orb: 'weak', lower: 'ect', hl: 'ect' }, drop(196, 168) + drop(206, 182)) + T(150, 186, 'Ectropion paralytique', 'middle'), 'La paupière inférieure tombe et s’éverse : l’œil coule et s’expose'],
    [fp({ orb: 'weak', mrd: -2.2, spk: true, ulcer: true, lashes: true }) + T(150, 186, 'Ulcère', 'middle'), 'Sans protection : ulcère, infection, perforation']
  ]; }, {
    'Nerf facial (VII)': 'Facial nerve (CN VII)', 'Orbiculaire inerte': 'Paralysed orbicularis', 'Lagophtalmie': 'Lagophthalmos', 'Tiers inférieur exposé': 'Lower third exposed', 'Signe de Bell': 'Bell phenomenon', 'Ectropion paralytique': 'Paralytic ectropion', 'Ulcère': 'Ulcer',
    'Le nerf facial (VII) ne commande plus l’orbiculaire': 'The facial nerve (CN VII) no longer drives the orbicularis',
    'L’œil ne ferme plus : la fente reste ouverte en essayant de fermer': 'The eye no longer closes: a gap stays open on trying to close',
    'La nuit, le tiers inférieur de la cornée sèche en premier': 'At night the lower third of the cornea dries first',
    'La paupière inférieure tombe et s’éverse : l’œil coule et s’expose': 'The lower lid sags and turns out: the eye waters and is exposed',
    'Sans protection : ulcère, infection, perforation': 'Unprotected: ulcer, infection, perforation'
  });

  /* ===== E8 · Plaie de la paupière (module E, figures tirées des kits M et A) ===== */
  reg('u-plaie-paupiere', function () { return [
    [margin({ hl: 'margin' }) + T(44, 128, 'Cils', 'middle') + T(320, 48, 'Orifices des glandes', 'middle'), 'Bord libre intact : cils, orifices et ligne grise alignés'],
    [margin({ lac: true, hl: 'lac' }) + T(300, 130, 'Plaie', 'middle') + T(72, 48, 'Encoche', 'middle'), 'Plaie du bord libre : mal réalignée, elle laisse une encoche'],
    [lacri({ cut: true, hl: 'cut' }) + T(150, 176, 'Canalicule coupé', 'middle'), 'Plaie en dedans du point : canalicule coupé, les larmes débordent'],
    [margin({ lac: true, fat: true, hl: 'fat' }) + T(300, 130, 'Graisse visible', 'middle'), 'Graisse dans la plaie : septum percé, releveur à vérifier'],
    [margin({ lac: true, hl: 'globe' }) + T(300, 26, 'Globe', 'middle') + T(300, 130, 'Plaie', 'middle'), 'Derrière une plaie banale : le globe, à examiner avant de suturer']
  ]; }, {
    'Plaie': 'Wound', 'Encoche': 'Notch', 'Canalicule coupé': 'Torn canaliculus', 'Graisse visible': 'Visible fat', 'Globe': 'Globe',
    'Bord libre intact : cils, orifices et ligne grise alignés': 'Intact lid margin: lashes, openings and grey line aligned',
    'Plaie du bord libre : mal réalignée, elle laisse une encoche': 'Lid-margin laceration: badly aligned, it leaves a notch',
    'Plaie en dedans du point : canalicule coupé, les larmes débordent': 'Wound medial to the punctum: torn canaliculus, tears overflow',
    'Graisse dans la plaie : septum percé, releveur à vérifier': 'Fat in the wound: septum breached, check the levator',
    'Derrière une plaie banale : le globe, à examiner avant de suturer': 'Behind an ordinary wound: the globe, to examine before suturing'
  });

  /* ---------- « Voir » schematics without a photo: Figures.oculo({ type: 'oculo', view }) for the compare blocks (normal vs pathological) ---------- */
  var VIEWS = {
    'ptosis-normal': ['f', { mrdLine: true }, 'Paupière normale : MRD1 de 4 à 5 mm'],
    'ptosis-apo': ['f', { mrd: 1.5, crease: 11, mrdLine: true }, 'Ptosis aponévrotique : MRD1 réduit, pli haut'],
    'ted-normal': ['f', {}, 'La paupière couvre le haut du limbe'],
    'ted-retraction': ['f', { mrd: 8, crease: 6 }, 'Rétraction : sclère visible au-dessus du limbe'],
    'lid-normal': ['m', {}, 'Bord libre normal'],
    'lid-bcc': ['m', { bcc: true }, 'Basocellulaire : nodule perlé ulcéré, cils perdus'],
    'lid-lac': ['m', { lac: true }, 'Plaie du bord libre : cils interrompus, encoche'],
    'lacri-normal': ['l', {}, 'Drainage normal vers le nez'],
    'lacri-dacryo': ['l', { block: true, sac: true, infect: true }, 'Dacryocystite : sac bouché, infecté']
  };
  addEN({ 'Plaie du bord libre : cils interrompus, encoche': 'Lid-margin laceration: lashes interrupted, a notch', 'Paupière normale : MRD1 de 4 à 5 mm': 'Normal lid: MRD1 of 4 to 5 mm', 'Ptosis aponévrotique : MRD1 réduit, pli haut': 'Aponeurotic ptosis: low MRD1, high crease',
    'La paupière couvre le haut du limbe': 'The lid covers the top of the limbus', 'Rétraction : sclère visible au-dessus du limbe': 'Retraction: sclera visible above the limbus',
    'Bord libre normal': 'Normal lid margin', 'Basocellulaire : nodule perlé ulcéré, cils perdus': 'Basal cell carcinoma: ulcerated pearly nodule, lost lashes',
    'Drainage normal vers le nez': 'Normal drainage into the nose', 'Dacryocystite : sac bouché, infecté': 'Dacryocystitis: blocked, infected sac' });
  function oculoFigure(fig) {
    var v = VIEWS[fig && fig.view]; if (!v) return { svg: '', cap: '' };
    var inner = v[0] === 'f' ? eye(v[1], 120, 82, 0.66) : v[0] === 'm' ? margin(v[1]) : lacri(v[1]), vb = v[0] === 'f' ? '0 0 240 150' : v[0] === 'm' ? '0 0 360 200' : '30 0 330 200', cap = fx0(v[2]);
    return { svg: typeof FS !== 'undefined' ? FS.wrap(inner, vb, cap) : '<svg viewBox="' + vb + '" role="img" aria-label="' + esc(cap) + '" focusable="false">' + inner + '</svg>', cap: cap };
  }
  W.OPH.oculoFigure = oculoFigure;
  if (typeof Figures !== 'undefined' && !Figures.oculo) Figures.oculo = oculoFigure;

  W.MechOculo = { kit: { orbit: orbit, lid: lid, eye: eye, lacri: lacri, margin: margin, svg: svg } };
})();
