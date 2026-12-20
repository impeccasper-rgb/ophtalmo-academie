/* ===== Emergency and trauma mechanism figures (module E) — drawn SVG, learner-paced, same registry and look as src/figures-retine.js =====
   Registry: OPH.mech[ficheId] = { steps: [{ svg, label }] } — rendered and stepped by Mech.html / Mech.go (figures-mech.js).
   Palette: identity tokens (cobalt, ink, paper/surface/sunk) and tissue tokens (--t-*); semantic red for blood; fluo = the decisive element of each step.
   Original schematics, labelled « Schéma » by Mech.html. Kits: front (eye seen from the front), path (eye → nerve → cortex, from above),
   orbit (axial orbit: globe, cone, lateral canthal tendon), coronal (orbit over the maxillary sinus). */
(function () {
  'use strict';
  var W = typeof window !== 'undefined' ? window : globalThis;
  W.OPH = W.OPH || {}; W.OPH.mech = W.OPH.mech || {};
  function fx0(s) { return W.fx ? W.fx(s) : s; }
  function addEN(map) { try { if (W.I18N && I18N.fx) Object.keys(map).forEach(function (k) { if (I18N.fx[k] == null) I18N.fx[k] = map[k]; }); } catch (e) { } }

  /* ---------- tokens and primitives (same conventions as figures-mech.js / figures-retine.js) ---------- */
  var C = 'var(--cobalt)', CW = 'var(--cobalt-wash)', INK = 'var(--ink)', I2 = 'var(--ink-2)', I3 = 'var(--ink-3)', SUNK = 'var(--sunk)', SURF = 'var(--surface)', FL = 'var(--fluo)', EDGE = 'var(--edge)', RED = 'var(--urgent)';
  var WHITE = 'var(--t-cup)', SCL = 'var(--t-sclera)', SCLE = 'var(--t-sclera-edge)', IRIS = 'var(--t-iris)', IRIS2 = 'var(--t-iris-2)', ART = 'var(--t-artery)', CORN = 'var(--t-cornea)', SKIN = 'var(--t-skin)', LID = 'var(--t-lid)', NERVE = 'var(--t-nerve)', NERVEE = 'var(--t-nerve-edge)', MUS = 'var(--t-muscle)', BONE = 'var(--t-sclera)', VIT = 'var(--t-vitreous)';
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function n1(v) { return Math.round(v * 10) / 10; }
  function at(o) { var s = ''; for (var k in o) if (o[k] != null && o[k] !== false) s += ' ' + k + '="' + o[k] + '"'; return s; }
  function P(d, fill, stroke, sw, x) { return '<path d="' + d + '"' + at({ fill: fill || 'none', stroke: stroke, 'stroke-width': stroke ? (sw || 1.5) : null }) + (x || '') + '/>'; }
  function O(cx, cy, r, fill, stroke, sw, x) { return '<circle' + at({ cx: n1(cx), cy: n1(cy), r: r, fill: fill || 'none', stroke: stroke, 'stroke-width': stroke ? (sw || 1.5) : null }) + (x || '') + '/>'; }
  function E(cx, cy, rx, ry, fill, stroke, sw, x) { return '<ellipse' + at({ cx: n1(cx), cy: n1(cy), rx: rx, ry: ry, fill: fill || 'none', stroke: stroke, 'stroke-width': stroke ? (sw || 1.5) : null }) + (x || '') + '/>'; }
  function R(x, y, w, h, fill, stroke, sw, rx, xx) { return '<rect' + at({ x: n1(x), y: n1(y), width: n1(w), height: n1(h), rx: rx, fill: fill || 'none', stroke: stroke, 'stroke-width': stroke ? (sw || 1.5) : null }) + (xx || '') + '/>'; }
  function Ln(x1, y1, x2, y2, stroke, sw, x) { return '<line' + at({ x1: n1(x1), y1: n1(y1), x2: n1(x2), y2: n1(y2), stroke: stroke || I3, 'stroke-width': sw || 1.5, 'stroke-linecap': 'round' }) + (x || '') + '/>'; }
  function T(x, y, s, anchor, cls) { return '<text class="' + (cls || 'lbl-sm') + '" x="' + n1(x) + '" y="' + n1(y) + '" text-anchor="' + (anchor || 'middle') + '">' + esc(fx0(s)) + '</text>'; }
  function Tb(x, y, s, anchor, cls) { var t = fx0(s), w = t.length * 5.6 + 8, x0 = anchor === 'middle' ? x - w / 2 : anchor === 'end' ? x - w + 4 : x - 4; return R(x0, y - 11, w, 15, SURF, null, 0, 3, ' fill-opacity=".9"') + T(x, y, s, anchor || 'start', cls); }
  function head(x, y, ang, col, sz) { sz = sz || 7; var a = ang * Math.PI / 180, b = 0.5; var p1 = [x - sz * Math.cos(a - b), y - sz * Math.sin(a - b)], p2 = [x - sz * Math.cos(a + b), y - sz * Math.sin(a + b)]; return '<path d="M' + n1(x) + ',' + n1(y) + ' L' + n1(p1[0]) + ',' + n1(p1[1]) + ' L' + n1(p2[0]) + ',' + n1(p2[1]) + ' Z" fill="' + (col || C) + '"/>'; }
  function Ar(d, x, y, ang, col, sw, dash) { return P(d, 'none', col || C, sw || 2, ' stroke-linecap="round"' + (dash ? ' stroke-dasharray="' + dash + '"' : '')) + head(x, y, ang, col || C, (sw || 2) * 3.4); }
  function arL(x1, y1, x2, y2, col, sw, dash) { return Ar('M' + x1 + ',' + y1 + ' L' + x2 + ',' + y2, x2, y2, Math.atan2(y2 - y1, x2 - x1) * 180 / Math.PI, col, sw, dash); }
  function flP(d, sw) { return P(d, 'none', EDGE, (sw || 3) + 3, ' stroke-linecap="round" stroke-linejoin="round"') + P(d, 'none', FL, sw || 3, ' stroke-linecap="round" stroke-linejoin="round"'); }
  function flO(cx, cy, r) { return O(cx, cy, r, 'none', EDGE, 5.5) + O(cx, cy, r, 'none', FL, 3); }
  function svg(inner, label) { return '<svg viewBox="0 0 360 200" role="img" aria-label="' + esc(label) + '" focusable="false">' + inner + '</svg>'; }
  if (typeof FS !== 'undefined') { P = FS.P; O = FS.O; E = FS.E; R = FS.R; Ln = FS.Ln; T = FS.T; Tb = FS.Tb; head = FS.head; Ar = FS.Ar; arL = FS.arL; flP = FS.flP; flO = FS.flO; svg = FS.svg; } // figure style « Pictogramme » (src/fig-style.js)
  function pol(cx, cy, r, deg) { var a = deg * Math.PI / 180; return [cx + r * Math.cos(a), cy + r * Math.sin(a)]; }
  function pt(p) { return n1(p[0]) + ',' + n1(p[1]); }
  // verdict sticker in the right column: kind 'ok' (benign) | 'red' (red flag) | 'go' (action)
  function verdict(x, y, txt, kind, sub) {
    var t = fx0(txt), w = Math.max(60, t.length * 6 + 14), fill = kind === 'red' ? RED : kind === 'go' ? FL : CW, cls = kind === 'red' ? 'lbl-sm lbl-b lbl-white' : 'lbl-sm lbl-b';
    return '<g transform="rotate(-4 ' + n1(x) + ' ' + n1(y) + ')">' + R(x - w / 2 + 2, y - 13, w, 22, EDGE, null, 0, 5) + R(x - w / 2, y - 15, w, 22, fill, EDGE, 1.2, 5) + (kind === 'go' ? T(x, y, txt, 'middle', cls).replace('<text ', '<text style="fill:var(--on-fluo)" ') : T(x, y, txt, 'middle', cls)) + '</g>' + (sub ? T(x, y + 24, sub, 'middle') : '');
  }

  /* ---------- kit U1: eye seen from the front (lids, sclera, limbus, cornea, iris, pupil) ---------- */
  var FX = 132, FY = 100, IR = 40; // centre of the cornea, iris radius
  function front(o) {
    o = o || {}; var s = '', H = o.hl;
    var lid = 'M22,100 Q132,8 242,100 Q132,192 22,100 Z';
    s += P(lid, SCL, SCLE, 1.4); // sclera inside the lid opening
    if (o.chemosis) s += P('M16,100 Q132,-2 248,100 Q132,202 16,100 Z', ART, null, 0, ' fill-opacity=".8"') + (H === 'chemosis' ? flP('M16,100 Q132,-2 248,100 Q132,202 16,100 Z', 2.4) : '');
    if (o.conj) { // diffuse conjunctival injection: tortuous vessels, densest toward the fornices, fading at the limbus
      var vd = 'M34,96 q18,-10 34,-4 q14,6 26,-2 M40,112 q16,8 30,2 q12,-4 22,4 M60,62 q14,8 28,4 M64,140 q14,-6 26,0 M230,96 q-18,-10 -34,-4 q-14,6 -26,-2 M224,112 q-16,8 -30,2 q-12,-4 -22,4 M204,62 q-14,8 -28,4 M200,140 q-14,-6 -26,0 M96,46 q10,10 22,8 M168,46 q-10,10 -22,8 M98,156 q10,-8 22,-6 M166,156 q-10,-8 -22,-6';
      s += P(vd, 'none', ART, 1.5, ' stroke-linecap="round"');
      if (H === 'conj') s += flP('M40,78 Q132,14 224,78', 2.6) + flP('M40,122 Q132,186 224,122', 2.6);
    }
    if (o.sch) { var sd = 'M176,72 C206,70 226,84 230,100 C226,118 204,128 180,124 C170,112 168,86 176,72 Z'; s += P(sd, ART, null, 0, ' fill-opacity=".9"') + (H === 'sch' ? flP(sd, 2.4) : ''); }
    if (o.sector) { var se = 'M44,90 q20,-6 40,-2 M46,104 q20,2 40,0 M50,118 q18,4 36,2'; s += H === 'sector' ? flP(se, 2.2) : P(se, 'none', ART, 2, ' stroke-linecap="round"'); }
    if (o.flush) { for (var a = 0; a < 360; a += 12) { var p0 = pol(FX, FY, IR + 2, a), p1 = pol(FX, FY, IR + 12, a); s += Ln(p0[0], p0[1], p1[0], p1[1], ART, 2.2); } if (H === 'flush') s += flO(FX, FY, IR + 8); }
    s += O(FX, FY, IR, IRIS, IRIS2, 1.2); // iris
    var pr = o.pupil === 'mid' ? 19 : o.pupil === 'small' ? 7 : 12;
    if (o.pupil === 'peaked') { var wa = o.wound || 35, tip = pol(FX, FY, IR - 3, wa), q1 = pol(FX, FY, 10, wa - 75), q2 = pol(FX, FY, 10, wa + 75); s += O(FX, FY, 11, EDGE) + P('M' + pt(q1) + ' L' + pt(tip) + ' L' + pt(q2) + ' Z', EDGE); if (H === 'pupil') s += flP('M' + pt(q1) + ' L' + pt(tip) + ' L' + pt(q2), 2.4); }
    else if (o.pupil === 'small') s += P('M' + n1(FX - 7) + ',' + FY + ' Q' + n1(FX - 6) + ',' + n1(FY - 8) + ' ' + FX + ',' + n1(FY - 7) + ' Q' + n1(FX + 8) + ',' + n1(FY - 5) + ' ' + n1(FX + 7) + ',' + n1(FY + 2) + ' Q' + n1(FX + 5) + ',' + n1(FY + 8) + ' ' + n1(FX - 2) + ',' + n1(FY + 7) + ' Q' + n1(FX - 8) + ',' + n1(FY + 6) + ' ' + n1(FX - 7) + ',' + FY + ' Z', EDGE);
    else s += E(FX, FY, pr, o.pupil === 'mid' ? pr - 2 : pr, EDGE);
    if (o.haze) s += O(FX, FY, IR, CORN, null, 0, ' fill-opacity="' + o.haze + '"');
    s += O(FX, FY, IR, 'none', CORN, 1.4); // limbus
    s += E(FX - 14, FY - 14, 6, 4, WHITE, null, 0, ' fill-opacity=".9"'); // corneal reflex
    if (o.infil) { s += O(FX + 12, FY + 12, 7, WHITE, I3, 1) + O(FX + 12, FY + 12, 9, WHITE, null, 0, ' fill-opacity=".35"'); if (H === 'infil') s += flO(FX + 12, FY + 12, 13); }
    if (o.hyphema) { // blood layered at the bottom of the anterior chamber; o.hyphema = fraction of the chamber height (0–1)
      var hf = Math.max(0.08, Math.min(1, +o.hyphema || 0.3)), hr = IR - 1, ly = FY + hr * (1 - 2 * hf), hx = Math.sqrt(Math.max(0, hr * hr - (ly - FY) * (ly - FY)));
      var hd = hf >= 1 ? 'M' + n1(FX - hr) + ',' + FY + ' A' + hr + ',' + hr + ' 0 1 0 ' + n1(FX + hr) + ',' + FY + ' A' + hr + ',' + hr + ' 0 1 0 ' + n1(FX - hr) + ',' + FY + ' Z'
        : 'M' + n1(FX - hx) + ',' + n1(ly) + ' A' + hr + ',' + hr + ' 0 ' + (hf > 0.5 ? 1 : 0) + ' 0 ' + n1(FX + hx) + ',' + n1(ly) + ' Z';
      s += P(hd, o.clot ? 'var(--t-choroid)' : ART, null, 0, ' fill-opacity=".92"'); if (H === 'hyphema') s += flP(hf >= 1 ? hd.replace(' Z', '') : 'M' + n1(FX - hx) + ',' + n1(ly) + ' L' + n1(FX + hx) + ',' + n1(ly), 2.4); }
    if (o.prolapse) { var pp = pol(FX, FY, IR + 1, o.wound || 35); s += E(pp[0], pp[1], 6, 5, IRIS, EDGE, 1); if (H === 'prolapse') s += flO(pp[0], pp[1], 10); }
    if (o.seidel) { var sp = pol(FX, FY, IR - 4, o.wound || 35), sdd = 'M' + pt(sp) + ' q4,14 -2,30 q-4,12 2,26'; s += P('M22,100 Q132,8 242,100 Q132,192 22,100 Z', 'var(--t-cobalt-bg)', null, 0, ' fill-opacity=".6"') + flP(sdd, 3) + O(sp[0], sp[1], 4, FL, EDGE, 1); }
    if (o.wound) { var w0 = pol(FX, FY, IR - 6, o.wound - 6), w1 = pol(FX, FY, IR + 8, o.wound + 6); s += H === 'wound' ? flP('M' + pt(w0) + ' L' + pt(w1), 3) : Ln(w0[0], w0[1], w1[0], w1[1], INK, 2.2); }
    if (o.impact) { var ip = pol(FX, FY, IR + 52, o.wound || 35), iq = pol(FX, FY, IR + 12, o.wound || 35); s += arL(n1(ip[0]), n1(ip[1]), n1(iq[0]), n1(iq[1]), INK, 2.4); }
    if (o.shield) { // rigid shield resting on the orbital rim: dome with holes, no pressure on the globe
      s += P('M10,60 Q132,-22 254,60 L254,150 Q132,226 10,150 Z', CW, H === 'shield' ? EDGE : C, H === 'shield' ? 3 : 2, ' fill-opacity=".55"');
      if (H === 'shield') s += flP('M10,60 Q132,-22 254,60', 3);
      [[90, 48], [132, 40], [174, 48], [70, 100], [194, 100]].forEach(function (q) { s += O(q[0], q[1], 3, SURF, C, 1); });
    }
    if (o.lidsLine !== false) s += P('M22,100 Q132,8 242,100', 'none', LID, 3) + P('M22,100 Q132,192 242,100', 'none', LID, 3);
    if (H === 'pupil' && o.pupil !== 'peaked') s += flO(FX, FY, pr + 6);
    if (o.side) s += o.side;
    return s;
  }
  // small pupils legend (right column): three pupil shapes with the decisive one in fluo
  function pupils(hl) {
    var s = '', items = [['small', 'Iritis'], ['mid', 'Crise d’angle'], ['peaked', 'Plaie du globe']];
    items.forEach(function (it, i) {
      var y = 34 + i * 58, x = 310;
      s += O(x, y, 15, IRIS, IRIS2, 1);
      if (it[0] === 'small') s += O(x, y, 4, EDGE); else if (it[0] === 'mid') s += E(x, y, 9, 8, EDGE); else s += P('M' + (x - 6) + ',' + y + ' A6,6 0 1 1 ' + (x + 5) + ',' + (y - 4) + ' L' + (x + 11) + ',' + (y + 9) + ' Z', EDGE);
      if (hl === it[0]) s += flO(x, y, 19);
      s += T(x, y + 30, it[1], 'middle', hl === it[0] ? 'lbl-sm lbl-b' : 'lbl-sm');
    });
    return s;
  }

  /* ---------- kit U2: the visual pathway seen from above (eyes left, occipital cortex right) ---------- */
  // eye 1 (affected) at top, eye 2 at bottom; nerves → chiasm → tracts → radiations → occipital lobes
  function path(o) {
    o = o || {}; var s = '', H = o.hl;
    var E1 = [46, 52], E2 = [46, 148], CH = [150, 100];
    function eye(c, sick) {
      var t = O(c[0], c[1], 24, VIT, SCLE, 1.6);
      if (sick && o.vit) t += O(c[0] + 4, c[1], 17, ART, null, 0, ' fill-opacity=".75"');
      t += E(c[0] - 18, c[1], 4, 10, 'var(--t-lens)', 'var(--t-lens-edge)', 1); // lens (front of the eye, to the left)
      var ra = 'M' + n1(c[0] + 8) + ',' + n1(c[1] - 22) + ' A24,24 0 0 1 ' + n1(c[0] + 8) + ',' + n1(c[1] + 22);
      t += P(ra, 'none', sick && o.ret ? WHITE : 'var(--t-retina)', 3.2);
      if (sick && H === 'vit') t += flO(c[0] + 4, c[1], 26);
      if (sick && H === 'ret') t += flP(ra, 2.2);
      return t;
    }
    // nerves and chiasm
    var n1d = 'M70,' + E1[1] + ' Q110,' + E1[1] + ' ' + (CH[0] - 8) + ',' + (CH[1] - 9), n2d = 'M70,' + E2[1] + ' Q110,' + E2[1] + ' ' + (CH[0] - 8) + ',' + (CH[1] + 9); // nerves end on the chiasm block: only the nasal fibres cross there
    s += P(n1d, 'none', NERVEE, o.swell ? 9 : 6, ' stroke-linecap="round"') + P(n1d, 'none', NERVE, o.swell ? 6 : 3.5, ' stroke-linecap="round"');
    s += P(n2d, 'none', NERVEE, 6, ' stroke-linecap="round"') + P(n2d, 'none', NERVE, 3.5, ' stroke-linecap="round"');
    if (H === 'nerve') s += flP('M74,' + E1[1] + ' Q100,' + E1[1] + ' 122,' + (E1[1] + 22), 3);
    // tracts → radiations → occipital lobes
    var tA = 'M' + (CH[0] + 8) + ',' + (CH[1] - 9) + ' Q190,70 220,64 Q260,58 292,62', tB = 'M' + (CH[0] + 8) + ',' + (CH[1] + 9) + ' Q190,130 220,136 Q260,142 292,138';
    s += R(CH[0] - 9, CH[1] - 16, 18, 32, NERVE, null, 0, 6); // chiasm
    s += P(tA, 'none', NERVEE, 5, ' stroke-linecap="round"') + P(tA, 'none', NERVE, 3, ' stroke-linecap="round"') + P(tB, 'none', NERVEE, 5, ' stroke-linecap="round"') + P(tB, 'none', NERVE, 3, ' stroke-linecap="round"');
    var L1 = 'M292,40 Q336,44 338,64 Q336,84 292,86 Z', L2 = 'M292,114 Q336,116 338,136 Q336,156 292,160 Z';
    s += P(L1, o.stroke ? ART : SUNK, I3, 1.2, o.stroke ? ' fill-opacity=".7"' : '') + P(L2, SUNK, I3, 1.2);
    if (H === 'cortex') s += flP(L1.replace(' Z', ''), 2.6);
    s += eye(E1, true) + eye(E2, false);
    if (o.gca) { var ga = 'M14,18 q8,6 4,12 q-4,6 4,12 q8,6 2,12'; s += P(ga, 'none', ART, 2.4, ' stroke-linecap="round"'); if (H === 'gca') s += flP(ga, 2); s += T(26, 12, 'Artère temporale', 'start'); }
    s += T(CH[0], CH[1] + 22, 'Chiasma', 'middle') + T(315, 104, 'Cortex', 'middle') + T(315, 116, 'occipital', 'middle');
    if (o.fields) s += fields(232, 176, o.fields);
    if (o.side) s += o.side;
    return s;
  }
  // visual fields of both eyes (left = right eye as seen by the patient); kind 'hemi' (same half lost in both) | 'one' (one eye) | 'none'
  function fields(x, y, kind) {
    var s = '', r = 13;
    [[x - 18, 'OD'], [x + 18, 'OG']].forEach(function (f, i) {
      s += O(f[0], y, r, SURF, I2, 1.2);
      if (kind === 'hemi') s += P('M' + f[0] + ',' + (y - r) + ' A' + r + ',' + r + ' 0 0 1 ' + f[0] + ',' + (y + r) + ' Z', INK, null, 0, ' fill-opacity=".75"');
      if (kind === 'one' && i === 0) s += O(f[0], y, r, INK, null, 0, ' fill-opacity=".75"');
    });
    return s;
  }

  /* ---------- kit U3: right orbit seen from above (axial): front at the top, apex at the bottom, lateral wall on the right ---------- */
  function orbit(o) {
    o = o || {}; var s = '', H = o.hl, dy = o.prop ? -14 : o.back ? -6 : 0, bl = o.blood || 0;
    var GXo = 128, GYo = 78 + dy, GRo = 36, AP = [122, 188];
    // bony walls (medial on the left, lateral on the right, which stops further back: the lateral rim)
    var med = 'M58,46 L70,60 L112,186', lat = 'M214,86 L206,96 L134,186';
    s += P('M40,40 L58,46 L70,60 L112,186 L104,196 L40,196 Z', BONE, SCLE, 1.2) + P('M232,80 L214,86 L206,96 L134,186 L142,196 L232,196 Z', BONE, SCLE, 1.2);
    if (H === 'walls') s += flP(med, 3) + flP(lat, 3);
    // retrobulbar blood: fills the cone behind the globe
    if (bl) { var by = GYo + GRo - 4, bd = 'M' + n1(GXo - 30 * bl - 10) + ',' + n1(by) + ' Q' + GXo + ',' + n1(by - 10) + ' ' + n1(GXo + 30 * bl + 14) + ',' + n1(by) + ' L' + n1(122 + 10 * bl) + ',' + n1(186 - 40 * (1 - bl)) + ' L' + n1(122 - 12 * bl) + ',' + n1(186 - 40 * (1 - bl)) + ' Z';
      s += P(bd, ART, null, 0, ' fill-opacity=".78"'); if (H === 'blood') s += flP(bd.replace(' Z', ''), 2.2); }
    // optic nerve from the back of the globe to the apex (stretched when the globe is pushed forward)
    var nd = 'M' + GXo + ',' + n1(GYo + GRo) + ' Q' + n1(GXo - 4 + (o.prop ? 0 : 6)) + ',' + n1((GYo + GRo + AP[1]) / 2) + ' ' + AP[0] + ',' + AP[1];
    s += P(nd, 'none', NERVEE, 9, ' stroke-linecap="round"') + P(nd, 'none', NERVE, 6, ' stroke-linecap="round"');
    if (H === 'nerve') s += flP(nd, 3);
    // recti along the walls
    s += P('M84,' + n1(GYo + 6) + ' L106,170', 'none', MUS, 5, ' stroke-linecap="round"') + P('M176,' + n1(GYo + 10) + ' L140,170', 'none', MUS, 5, ' stroke-linecap="round"');
    // globe
    s += O(GXo, GYo, GRo, VIT, SCLE, 1.6) + E(GXo, GYo - GRo + 8, 12, 5, 'var(--t-lens)', 'var(--t-lens-edge)', 1) + P('M' + n1(GXo - 16) + ',' + n1(GYo - GRo + 3) + ' Q' + GXo + ',' + n1(GYo - GRo - 6) + ' ' + n1(GXo + 16) + ',' + n1(GYo - GRo + 3), 'none', CORN, 2.4);
    if (H === 'globe') s += flO(GXo, GYo, GRo + 5);
    // lids in front of the globe, held at the lateral canthus by the lateral canthal tendon (to the lateral rim)
    var lidY = Math.min(GYo - GRo - 8, 34), cut = !!o.cut, lcx = cut ? 222 : 200, lcy = cut ? 60 : 52;
    var lidd = 'M58,46 Q' + GXo + ',' + n1(lidY - (o.prop ? 10 : 0)) + ' ' + lcx + ',' + lcy;
    s += P(lidd, 'none', LID, o.prop && !cut ? 6 : 5, ' stroke-linecap="round"');
    if (o.prop && !cut) s += P(lidd, 'none', INK, 1, ' stroke-dasharray="2 4"');
    if (H === 'lids') s += flP(lidd, 2.4);
    if (!cut) s += P('M200,52 L210,88', 'none', INK, 3.4, ' stroke-linecap="round"'); // lateral canthal tendon
    else s += P('M200,52 L203,62', 'none', INK, 3.4, ' stroke-linecap="round"') + P('M208,78 L210,88', 'none', INK, 3.4, ' stroke-linecap="round"');
    if (H === 'tendon') s += flP('M200,52 L210,88', 3);
    if (cut && H === 'cut') { s += flP('M196,72 L216,64', 3.4); s += arL(150, 60, 150, 44, C, 2) + arL(176, 118, 194, 104, C, 2); }
    if (o.push) s += arL(GXo, GYo + GRo + 26, GXo, GYo + GRo + 8, INK, 2.2) + arL(GXo - 26, GYo + GRo + 18, GXo - 18, GYo + GRo + 4, INK, 2) + arL(GXo + 26, GYo + GRo + 18, GXo + 18, GYo + GRo + 4, INK, 2);
    s += T(14, 30, 'Médial', 'start') + T(240, 76, 'Latéral', 'end');
    if (o.side) s += o.side;
    return s;
  }
  function gauge(x, y, val, label, hi) { // vertical bar 0–60 mmHg with the normal band
    var h = 110, top = y, v = Math.max(0, Math.min(60, val)), vy = top + h - h * v / 60;
    return R(x, top, 16, h, SURF, I3, 1, 3) + R(x, top + h - h * 21 / 60, 16, h * 11 / 60, CW, null, 0) + R(x + 2, vy, 12, top + h - vy, hi ? RED : C, null, 0, 2) +
      T(x + 8, top + h + 14, label, 'middle', 'lbl-sm lbl-b') + T(x + 8, top - 6, String(val), 'middle', 'lbl-sm lbl-b');
  }

  /* ---------- kit U4: right orbit in coronal section over the maxillary sinus (medial on the left) ---------- */
  function coronal(o) {
    o = o || {}; var s = '', H = o.hl, cx = 124, cy = 78;
    // bone frame: roof, lateral wall, floor (thin), medial wall (thin, ethmoid side); sinus below the floor
    s += P('M40,14 L208,14 L232,60 L224,132 L40,132 Z', BONE, SCLE, 1.2); // bone block
    s += P('M62,26 Q124,14 190,26 Q214,62 200,116 L58,116 Q50,70 62,26 Z', VIT, null, 0, ' fill-opacity=".9"'); // orbital fat space
    s += P('M54,140 L210,140 Q222,166 200,194 L64,194 Q46,168 54,140 Z', SUNK, I3, 1.2); // maxillary sinus (air)
    s += T(132, 182, 'Sinus maxillaire', 'middle');
    var fl0 = 'M58,116 L200,116';
    if (o.broken) { // floor fragment pushed down into the sinus, with fat and the inferior rectus herniating
      s += P('M58,116 L96,116 M150,116 L200,116', 'none', SCLE, 4) + P('M96,118 L112,150 L136,152 L150,118', 'none', SCLE, 3.4);
      s += P('M100,116 Q122,' + (o.trap ? 132 : 158) + ' 148,116 Z', 'var(--t-cup)', I3, 1, ' fill-opacity=".85"'); // herniated fat
      if (H === 'floor') s += flP('M96,118 L112,150 L136,152 L150,118', 3);
    } else if (o.trap) {
      s += P('M58,116 L110,116 M138,116 L200,116', 'none', SCLE, 4) + P('M110,116 L138,118', 'none', SCLE, 4); // hinged flap snapped back
      if (H === 'trap') s += flP('M106,116 L142,118', 3);
    } else s += P(fl0, 'none', SCLE, 4);
    // globe and recti
    s += O(cx, cy - 6, 30, VIT, SCLE, 1.6) + O(cx, cy - 6, 7, 'var(--t-nerve)', null, 0); // a coronal cut behind the globe: the globe in section and the optic nerve, no iris
    var irY = o.broken ? 112 : o.trap ? 114 : 104;
    s += E(cx, 36, 15, 5, MUS, null, 0) + E(80, cy - 4, 5, 14, MUS, null, 0) + E(170, cy - 4, 5, 14, MUS, null, 0); // SR, MR, LR
    if (o.trap) s += P('M108,' + (irY - 4) + ' Q124,' + (irY + 14) + ' 140,' + (irY - 4) + ' Q124,' + (irY + 2) + ' 108,' + (irY - 4) + ' Z', MUS, null, 0); // IR dragged into the slit
    else if (o.broken) s += E(cx, irY + 12, 15, 7, MUS, null, 0); else s += E(cx, irY, 15, 6, MUS, null, 0);
    if (H === 'muscle') s += flO(cx, irY + (o.broken ? 12 : 4), 18);
    // infraorbital nerve (V2) in the floor canal
    var nx = 166, ny = 120; s += O(nx, ny, 4, 'var(--t-nervefib)', INK, 0.8); if (H === 'nerve') s += flO(nx, ny, 9);
    if (o.air) { [[70, 40], [190, 46], [196, 96], [74, 100], [214, 30]].forEach(function (q) { s += O(q[0], q[1], 4, SURF, I2, 1); }); if (H === 'air') s += flO(200, 40, 18); }
    s += T(14, 10, 'Médial', 'start') + T(246, 10, 'Latéral', 'end');
    if (o.side) s += o.side;
    return s;
  }
  // two eyes asked to look up: the affected one (patient's right, on the left of the drawing) stays down
  function upgaze(x, y) {
    var s = '';
    [[x - 24, 1], [x + 24, 0]].forEach(function (e) { s += E(e[0], y, 18, 10, SCL, SCLE, 1.2) + O(e[0], y - (e[1] ? 0 : 5), 6, IRIS) + O(e[0], y - (e[1] ? 0 : 5), 2.6, EDGE); });
    return s + arL(x, y + 26, x, y + 12, C, 1.8) + T(x, y + 40, 'Regarde en haut', 'middle');
  }
  function heart(x, y, hl) {
    var d = 'M' + x + ',' + (y + 14) + ' C' + (x - 22) + ',' + (y - 2) + ' ' + (x - 10) + ',' + (y - 16) + ' ' + x + ',' + (y - 5) + ' C' + (x + 10) + ',' + (y - 16) + ' ' + (x + 22) + ',' + (y - 2) + ' ' + x + ',' + (y + 14) + ' Z';
    return P(d, RED, EDGE, 1) + (hl ? flP(d, 2) : '') + T(x, y + 32, 'Pouls 48', 'middle', 'lbl-sm lbl-b');
  }

  // steps is a function: the English labels must be registered BEFORE the drawings call fx() on their text
  function reg(id, steps, en) { if (en) addEN(en); if (typeof steps === 'function') steps = steps(); W.OPH.mech[id] = { steps: steps.map(function (st) { var lab = fx0(st[1]); return { svg: svg(st[0], lab), label: st[1] }; }) }; }

  /* ===== E1 · Œil rouge : trier ===== */
  reg('u-oeil-rouge', function () { return [
    [front({ conj: true, hl: 'conj', side: verdict(310, 70, 'Bénin', 'ok', 'Vision normale') + T(310, 132, 'Plus rouge', 'middle') + T(310, 146, 'en périphérie', 'middle') }), 'Rougeur diffuse, plus forte en périphérie : conjonctivite'],
    [front({ sch: true, hl: 'sch', side: verdict(310, 70, 'Bénin', 'ok', 'Indolore') + T(310, 132, 'Sang sous la', 'middle') + T(310, 146, 'conjonctive', 'middle') }), 'Nappe rouge plate et nette : hémorragie sous-conjonctivale'],
    [front({ flush: true, pupil: 'small', hl: 'flush', side: verdict(310, 70, 'Drapeau rouge', 'red', 'Photophobie') + T(310, 132, 'Iritis, kératite,', 'middle') + T(310, 146, 'crise d’angle', 'middle') }), 'Couronne rouge au limbe : l’inflammation est dans l’œil'],
    [front({ flush: true, conj: true, infil: true, haze: '.35', hl: 'infil', side: verdict(310, 70, 'Drapeau rouge', 'red', 'Vision baissée') + T(310, 132, 'Lentilles ?', 'middle') + T(310, 146, 'Kératite', 'middle') }), 'Tache blanche ou cornée trouble : kératite ou œdème'],
    [front({ flush: true, haze: '.5', pupil: 'mid', hl: 'pupil', side: pupils('mid') }), 'Pupille anormale : petite, moyenne figée ou en goutte']
  ]; }, {
    'Rougeur diffuse, plus forte en périphérie : conjonctivite': 'Diffuse redness, strongest at the periphery: conjunctivitis',
    'Nappe rouge plate et nette : hémorragie sous-conjonctivale': 'A flat, sharply bordered red patch: subconjunctival hemorrhage',
    'Couronne rouge au limbe : l’inflammation est dans l’œil': 'A red ring at the limbus: the inflammation is inside the eye',
    'Tache blanche ou cornée trouble : kératite ou œdème': 'A white spot or hazy cornea: keratitis or edema',
    'Pupille anormale : petite, moyenne figée ou en goutte': 'An abnormal pupil: small, fixed mid-dilated or peaked',
    'Bénin': 'Benign', 'Vision normale': 'Normal vision', 'Plus rouge': 'Redder', 'en périphérie': 'at the periphery', 'Indolore': 'Painless',
    'Sang sous la': 'Blood under the', 'conjonctive': 'conjunctiva', 'Drapeau rouge': 'Red flag', 'Photophobie': 'Photophobia', 'Iritis, kératite,': 'Iritis, keratitis,',
    'crise d’angle': 'angle closure', 'Vision baissée': 'Reduced vision', 'Lentilles ?': 'Contact lenses?', 'Kératite': 'Keratitis',
    'Iritis': 'Iritis', 'Crise d’angle': 'Angle closure', 'Plaie du globe': 'Open globe'
  });

  /* ===== E2 · Baisse de vision brutale ===== */
  function badge(txt, red) { var t = fx0(txt), w = t.length * 6 + 16; return R(352 - w, 6, w, 20, red ? RED : CW, EDGE, 1, 5) + T(352 - w / 2, 20, txt, 'middle', 'lbl-sm lbl-b' + (red ? ' lbl-white' : '')); }
  reg('u-vision-brutale', function () { return [
    [path({ vit: true, hl: 'vit', side: badge('DPAR : non') }), 'Sang dans le vitré : la lumière n’arrive plus à la rétine'],
    [path({ ret: true, hl: 'ret', side: badge('DPAR : oui', true) }), 'Rétine : artère bouchée (blanche) ou rétine décollée'],
    [path({ swell: true, hl: 'nerve', side: badge('DPAR : oui', true) }), 'Nerf optique : NOIA ou névrite, avec DPAR'],
    [path({ stroke: true, hl: 'cortex', fields: 'hemi', side: badge('Deux yeux', true) }), 'Derrière le chiasma : même moitié du champ perdue aux deux yeux'],
    [path({ ret: true, swell: true, gca: true, hl: 'gca', side: badge('VS, CRP', true) }), 'Après 50 ans : l’artérite menace aussi l’autre œil']
  ]; }, {
    'Sang dans le vitré : la lumière n’arrive plus à la rétine': 'Blood in the vitreous: light no longer reaches the retina',
    'Rétine : artère bouchée (blanche) ou rétine décollée': 'Retina: a blocked artery (white) or a detached retina',
    'Nerf optique : NOIA ou névrite, avec DPAR': 'Optic nerve: AION or neuritis, with an RAPD',
    'Derrière le chiasma : même moitié du champ perdue aux deux yeux': 'Behind the chiasm: the same half of the field lost in both eyes',
    'Après 50 ans : l’artérite menace aussi l’autre œil': 'Over 50: arteritis threatens the other eye too',
    'DPAR : non': 'RAPD: no', 'DPAR : oui': 'RAPD: yes', 'Deux yeux': 'Both eyes', 'VS, CRP': 'ESR, CRP', 'Artère temporale': 'Temporal artery',
    'Chiasma': 'Chiasm', 'Cortex': 'Cortex', 'occipital': 'occipital'
  });

  /* ===== E4 · Hématome rétrobulbaire ===== */
  reg('u-hematome-retrobulbaire', function () { return [
    [orbit({ blood: 0.45, hl: 'blood', side: verdict(304, 40, 'Saignement', 'red') + T(304, 80, 'Trauma, chirurgie,', 'middle') + T(304, 94, 'anticoagulant', 'middle') }), 'Le sang s’accumule derrière l’œil'],
    [orbit({ blood: 0.8, hl: 'walls', side: verdict(304, 40, 'Boîte fermée', 'ok') + T(304, 80, 'Os : ne cède pas', 'middle') + T(304, 94, 'Paupières : tenues', 'middle') + T(304, 108, 'par les tendons', 'middle') }), 'Os et paupières : la boîte ne peut pas grossir'],
    [orbit({ blood: 1, prop: true, push: true, hl: 'lids', side: verdict(304, 40, 'Proptose', 'red') + T(304, 80, 'Paupières dures,', 'middle') + T(304, 94, 'l’œil ne recule plus', 'middle') }), 'L’œil est poussé en avant, contre les paupières'],
    [orbit({ blood: 1, prop: true, push: true, hl: 'nerve', side: gauge(334, 30, 52, 'PIO', true) + verdict(290, 64, 'DPAR', 'red') + T(290, 100, 'Vision', 'middle') + T(290, 114, 'qui chute', 'middle') }), 'La pression écrase le nerf : DPAR, vision qui chute'],
    [orbit({ blood: 1, back: true, cut: true, hl: 'cut', side: gauge(334, 30, 24, 'PIO', false) + verdict(290, 64, 'Couper ici', 'go') + T(290, 100, 'Tendon canthal', 'middle') + T(290, 114, 'latéral, branche', 'middle') + T(290, 128, 'inférieure', 'middle') }), 'Couper le tendon canthal latéral : l’orbite se décomprime']
  ]; }, {
    'Le sang s’accumule derrière l’œil': 'Blood collects behind the eye',
    'Os et paupières : la boîte ne peut pas grossir': 'Bone and lids: the box cannot expand',
    'L’œil est poussé en avant, contre les paupières': 'The eye is pushed forward against the lids',
    'La pression écrase le nerf : DPAR, vision qui chute': 'The pressure crushes the nerve: RAPD, falling vision',
    'Couper le tendon canthal latéral : l’orbite se décomprime': 'Cut the lateral canthal tendon: the orbit decompresses',
    'Saignement': 'Bleeding', 'Trauma, chirurgie,': 'Trauma, surgery,', 'anticoagulant': 'anticoagulant', 'Boîte fermée': 'Closed box', 'Os : ne cède pas': 'Bone: does not give',
    'Paupières : tenues': 'Lids: held', 'par les tendons': 'by the tendons', 'Proptose': 'Proptosis', 'Paupières dures,': 'Hard lids,', 'l’œil ne recule plus': 'the eye will not go back',
    'PIO': 'IOP', 'DPAR': 'RAPD', 'Vision': 'Vision', 'qui chute': 'falling', 'Couper ici': 'Cut here', 'Tendon canthal': 'Lateral canthal', 'latéral, branche': 'tendon, inferior', 'inférieure': 'crus',
    'Médial': 'Medial', 'Latéral': 'Lateral'
  });

  /* ===== E5 · Fracture du plancher de l'orbite ===== */
  reg('u-fracture-orbite', function () { return [
    [coronal({ broken: true, hl: 'floor', side: verdict(300, 40, 'Plancher cassé', 'red') + T(300, 80, 'L’os le plus mince', 'middle') + T(300, 94, 'cède vers le sinus', 'middle') }), 'Un choc sur l’œil casse le plancher, l’os le plus mince'],
    [coronal({ broken: true, hl: 'muscle', side: upgaze(300, 62) + T(300, 128, 'Diplopie en haut', 'middle', 'lbl-sm lbl-b') }), 'Graisse et droit inférieur glissent dans la fracture : l’œil ne monte plus'],
    [coronal({ broken: true, air: true, hl: 'nerve', side: verdict(300, 40, 'Joue engourdie', 'red') + T(300, 80, 'Nerf V2 dans', 'middle') + T(300, 94, 'le plancher', 'middle') + T(300, 120, 'Air : ne pas', 'middle') + T(300, 134, 'se moucher', 'middle') }), 'Nerf infraorbitaire touché, air du sinus : joue engourdie, ne pas se moucher'],
    [coronal({ trap: true, hl: 'trap', side: verdict(300, 40, 'Enfant', 'red') + T(300, 80, 'L’os souple revient', 'middle') + T(300, 94, 'et pince le muscle', 'middle') + T(300, 120, 'Œil blanc', 'middle', 'lbl-sm lbl-b') }), 'Enfant : l’os se referme comme une trappe sur le muscle'],
    [coronal({ trap: true, hl: 'muscle', side: heart(300, 44, true) + T(300, 104, 'Nausées, malaise', 'middle') + verdict(300, 140, 'Chirurgie urgente', 'go') }), 'Muscle pincé : réflexe oculocardiaque, chirurgie urgente']
  ]; }, {
    'Un choc sur l’œil casse le plancher, l’os le plus mince': 'A blow to the eye breaks the floor, the thinnest bone',
    'Graisse et droit inférieur glissent dans la fracture : l’œil ne monte plus': 'Fat and the inferior rectus slip into the fracture: the eye no longer looks up',
    'Nerf infraorbitaire touché, air du sinus : joue engourdie, ne pas se moucher': 'Infraorbital nerve injured, sinus air: numb cheek, no nose blowing',
    'Enfant : l’os se referme comme une trappe sur le muscle': 'Child: the bone snaps shut like a trapdoor on the muscle',
    'Muscle pincé : réflexe oculocardiaque, chirurgie urgente': 'Pinched muscle: oculocardiac reflex, urgent surgery',
    'Plancher cassé': 'Broken floor', 'L’os le plus mince': 'The thinnest bone', 'cède vers le sinus': 'gives way into the sinus', 'Diplopie en haut': 'Diplopia on upgaze',
    'Regarde en haut': 'Looking up', 'Joue engourdie': 'Numb cheek', 'Nerf V2 dans': 'V2 nerve in', 'le plancher': 'the floor', 'Air : ne pas': 'Air: no nose', 'se moucher': 'blowing',
    'Enfant': 'Child', 'L’os souple revient': 'The soft bone springs', 'et pince le muscle': 'back and pinches the muscle', 'Œil blanc': 'White eye',
    'Nausées, malaise': 'Nausea, faintness', 'Chirurgie urgente': 'Urgent surgery', 'Pouls 48': 'Pulse 48', 'Sinus maxillaire': 'Maxillary sinus', 'Médial': 'Medial', 'Latéral': 'Lateral'
  });

  /* ===== E6 · Hyphéma traumatique ===== */
  function head30(x, y) { // patient lying with the head of the bed raised (≥ 45°)
    return P('M' + (x - 34) + ',' + (y + 30) + ' L' + (x + 34) + ',' + (y + 30), 'none', I3, 2) + P('M' + (x - 30) + ',' + (y + 28) + ' L' + (x + 6) + ',' + (y + 28) + ' L' + (x + 26) + ',' + (y + 4), 'none', C, 5, ' stroke-linecap="round" stroke-linejoin="round"') +
      O(x + 30, y - 4, 7, SKIN, I2, 1) + T(x, y + 46, '45° ou plus', 'middle', 'lbl-sm lbl-b');
  }
  reg('u-hyphema', function () { return [
    [front({ impact: true, hl: 'none', side: verdict(310, 70, 'Choc', 'red', 'Balle, rondelle, poing') + T(310, 132, 'Le globe est écrasé', 'middle') + T(310, 146, 'd’avant en arrière', 'middle') }), 'Un choc écrase le globe d’avant en arrière'],
    [front({ hyphema: 0.22, hl: 'hyphema', side: verdict(310, 70, 'Hyphéma', 'red', 'Niveau de sang') + T(310, 132, 'Vaisseau rompu', 'middle') + T(310, 146, 'dans l’angle', 'middle') }), 'Un vaisseau se rompt : le sang tombe au fond de la chambre'],
    [front({ hyphema: 0.45, flush: true, hl: 'hyphema', side: gauge(334, 30, 38, 'PIO', true) + T(290, 70, 'Le sang bouche', 'middle') + T(290, 84, 'le trabéculum', 'middle') + T(290, 112, 'Drépanocytose :', 'middle', 'lbl-sm lbl-b') + T(290, 126, 'pas d’IAC', 'middle') }), 'Le sang bouche la sortie de l’humeur aqueuse : la PIO monte'],
    [front({ hyphema: 1, clot: true, flush: true, hl: 'hyphema', side: verdict(310, 70, 'Resaignement', 'red', 'Surtout jours 1 à 5') + T(310, 132, 'Souvent pire', 'middle') + T(310, 146, 'que le premier', 'middle') }), 'Resaignement : souvent plus grave, surtout les 5 premiers jours'],
    [front({ hyphema: 0.18, shield: true, hl: 'shield', side: head30(310, 60) + T(310, 140, 'Coque, repos,', 'middle') + T(310, 154, 'sans AAS ni AINS', 'middle') }), 'Tête surélevée, coque, repos : le sang descend, loin de l’axe']
  ]; }, {
    'Un choc écrase le globe d’avant en arrière': 'A blow squashes the globe from front to back',
    'Un vaisseau se rompt : le sang tombe au fond de la chambre': 'A vessel tears: blood settles at the bottom of the chamber',
    'Le sang bouche la sortie de l’humeur aqueuse : la PIO monte': 'Blood blocks the aqueous outflow: IOP rises',
    'Resaignement : souvent plus grave, surtout les 5 premiers jours': 'Rebleeding: often worse, mostly in the first 5 days',
    'Tête surélevée, coque, repos : le sang descend, loin de l’axe': 'Head up, shield, rest: the blood settles away from the visual axis',
    'Choc': 'Blow', 'Balle, rondelle, poing': 'Ball, puck, fist', 'Le globe est écrasé': 'The globe is squashed', 'd’avant en arrière': 'front to back', 'Hyphéma': 'Hyphaema', 'Niveau de sang': 'Blood level',
    'Vaisseau rompu': 'Torn vessel', 'dans l’angle': 'in the angle', 'Le sang bouche': 'Blood blocks', 'le trabéculum': 'the meshwork', 'Drépanocytose :': 'Sickle cell:', 'pas d’IAC': 'no CAI',
    'Resaignement': 'Rebleed', 'Surtout jours 1 à 5': 'Mostly days 1 to 5', 'Souvent pire': 'Often worse', 'que le premier': 'than the first', '45° ou plus': '45° or more', 'Coque, repos,': 'Shield, rest,', 'sans AAS ni AINS': 'no aspirin or NSAID'
  });

  /* ===== E3 · Globe ouvert ===== */
  function list(items, hlIdx) { return items.map(function (t, i) { var y = 32 + i * 32; return (i === hlIdx ? R(266, y - 15, 90, 22, FL, EDGE, 1.2, 5) : R(266, y - 15, 90, 22, SURF, C, 1, 5)) + T(311, y, t, 'middle', 'lbl-sm lbl-b'); }).join(''); }
  reg('u-globe-ouvert', function () { return [
    [front({ wound: 35, impact: true, hl: 'wound', side: verdict(310, 70, 'Plaie', 'red', 'Limbe : zone mince') + T(310, 132, 'Marteau, meuleuse,', 'middle') + T(310, 146, 'chute, coup', 'middle') }), 'Un éclat ou un choc ouvre la paroi de l’œil'],
    [front({ wound: 35, prolapse: true, pupil: 'peaked', hl: 'pupil', side: verdict(310, 70, 'En goutte', 'red', 'Vers la plaie') + T(310, 132, 'Iris engagé', 'middle') + T(310, 146, 'dans la plaie', 'middle') }), 'L’iris s’engage dans la plaie : pupille en goutte'],
    [front({ wound: 35, prolapse: true, pupil: 'peaked', seidel: true, lidsLine: true, side: verdict(310, 70, 'Seidel +', 'red', 'Bleu cobalt') + T(310, 132, 'L’humeur aqueuse', 'middle') + T(310, 146, 'dilue la fluorescéine', 'middle') }), 'L’humeur aqueuse fuit : ruisseau vert au Seidel'],
    [front({ chemosis: true, pupil: 'normal', hl: 'chemosis', side: verdict(310, 70, 'Rupture ?', 'red', 'Vision effondrée') + T(310, 132, 'Sang bombé', 'middle') + T(310, 146, 'tout autour : 360°', 'middle') }), 'Rupture cachée : sang bombé tout autour de la cornée'],
    [front({ wound: 35, prolapse: true, pupil: 'peaked', shield: true, hl: 'shield', side: list(['À jeun', 'Antiémétique', 'Tétanos', 'Antibio IV', 'TDM, pas d’IRM'], -1) }), 'Coque rigide sur l’os, sans appuyer ; rien dans l’œil']
  ]; }, {
    'Un éclat ou un choc ouvre la paroi de l’œil': 'A fragment or a blow opens the wall of the eye',
    'L’iris s’engage dans la plaie : pupille en goutte': 'The iris plugs the wound: a peaked pupil',
    'L’humeur aqueuse fuit : ruisseau vert au Seidel': 'Aqueous leaks: a green stream on Seidel testing',
    'Rupture cachée : sang bombé tout autour de la cornée': 'Hidden rupture: bulging blood all around the cornea',
    'Coque rigide sur l’os, sans appuyer ; rien dans l’œil': 'A rigid shield on the bone, no pressure; nothing in the eye',
    'Plaie': 'Wound', 'Limbe : zone mince': 'Limbus: thin spot', 'Marteau, meuleuse,': 'Hammer, grinder,', 'chute, coup': 'fall, blow',
    'En goutte': 'Peaked', 'Vers la plaie': 'Toward the wound', 'Iris engagé': 'Iris caught', 'dans la plaie': 'in the wound',
    'Seidel +': 'Seidel +', 'Bleu cobalt': 'Cobalt blue', 'L’humeur aqueuse': 'Aqueous humour', 'dilue la fluorescéine': 'dilutes the fluorescein',
    'Rupture ?': 'Rupture?', 'Vision effondrée': 'Vision collapsed', 'Sang bombé': 'Bulging blood', 'tout autour : 360°': 'all around: 360°',
    'À jeun': 'Nil by mouth', 'Antiémétique': 'Antiemetic', 'Tétanos': 'Tetanus', 'Antibio IV': 'IV antibiotic', 'TDM, pas d’IRM': 'CT, no MRI'
  });

  /* ---------- « Voir » figures without a photo: Figures.urg (type 'urg', param cas), same pattern as Figures.neuro (module F) ---------- */
  function urgFigure(fig) {
    var CASES = {
      'oeil-normal': function () { return { svg: front({ lidsLine: true }), cap: 'Œil normal de face' }; },
      'globe-ouvert': function () { return { svg: front({ wound: 35, prolapse: true, pupil: 'peaked' }), cap: 'Œil blessé de face, à comparer' }; },
      'orbite-normale': function () { return { svg: orbit({}), cap: 'Orbite normale vue d’en haut' }; },
      'hematome': function () { return { svg: orbit({ blood: 1, prop: true }), cap: 'Orbite après la chute, à comparer' }; },
      'plancher-normal': function () { return { svg: coronal({}), cap: 'Orbite et sinus en coupe frontale' }; },
      'fracture': function () { return { svg: coronal({ broken: true }), cap: 'Orbite après le coup, à comparer' }; },
      'uveite': function () { return { svg: front({ flush: true, pupil: 'small', lidsLine: true }), cap: 'Œil rouge douloureux, à comparer' }; } // u-uveite (Dec 20): ciliary flush, small pupil, clear cornea
    };
    var f = CASES[fig && fig.cas], out = f ? f() : { svg: '', cap: '' };
    return { svg: typeof FS !== 'undefined' ? FS.wrap(out.svg, '0 0 252 200', fx0(out.cap)) : '<svg viewBox="0 0 252 200" role="img" aria-label="' + esc(fx0(out.cap)) + '" focusable="false">' + out.svg + '</svg>', cap: fx0(out.cap) };
  }
  addEN({ 'Œil normal de face': 'Normal eye, front view', 'Œil blessé de face, à comparer': 'Injured eye, front view: compare', 'Orbite normale vue d’en haut': 'Normal orbit seen from above',
    'Orbite après la chute, à comparer': 'Orbit after the fall: compare', 'Orbite et sinus en coupe frontale': 'Orbit and sinus, coronal section', 'Orbite après le coup, à comparer': 'Orbit after the blow: compare', 'Médial': 'Medial', 'Latéral': 'Lateral', 'Sinus maxillaire': 'Maxillary sinus',
    'Œil rouge douloureux, à comparer': 'Painful red eye: compare' });
  W.OPH.urgFigure = urgFigure;
  if (typeof Figures !== 'undefined' && !Figures.urg) Figures.urg = urgFigure;

  W.MechUrgences = { kit: { front: front, path: path, fields: fields, orbit: orbit, gauge: gauge, coronal: coronal, upgaze: upgaze, heart: heart, pupils: pupils, verdict: verdict, svg: svg } };
})();

/* ===== Dec 16 · u-corps-etranger, style « Pictogramme » (src/fig-style.js): a front view of the eye, the particle as the accent ===== */
(function () {
  'use strict';
  var W = typeof window !== 'undefined' ? window : globalThis;
  if (typeof FS === 'undefined' || !W.OPH || !W.OPH.mech) return;
  var K = FS.k, T = FS.T, fx0 = function (s) { return W.fx ? W.fx(s) : s; };
  function addEN(map) { try { if (W.I18N && I18N.fx) Object.keys(map).forEach(function (k) { if (I18N.fx[k] == null) I18N.fx[k] = map[k]; }); } catch (e) { } }
  function reg(id, steps, en) { if (en) addEN(en); if (typeof steps === 'function') steps = steps(); W.OPH.mech[id] = { steps: steps.map(function (st) { return { svg: FS.svg(st[0], fx0(st[1])), label: st[1] }; }) }; }
  var cx = 138, cy = 100, k = 0.95, fbx = cx + 17, fby = cy + 15;
  function eyeFB(o) {
    o = o || {}; var s = K.eye({ mrd: 4, lashes: false }, cx, cy, k);
    if (o.red) [[-62, -6], [-56, 14], [58, -10], [62, 10], [-48, -20], [50, 22]].forEach(function (q) { s += K.line('M' + (cx + q[0]) + ',' + (cy + q[1]) + ' q' + (q[0] < 0 ? 10 : -10) + ',4 ' + (q[0] < 0 ? 20 : -20) + ',2', K.INF, 2.2); });
    if (o.stain) s += '<circle class="fs-accf" cx="' + fbx + '" cy="' + fby + '" r="11" fill="' + K.ACC + '" opacity=".75"/>';
    if (o.rust) s += '<circle cx="' + fbx + '" cy="' + fby + '" r="8.5" fill="none" stroke="' + K.RUST + '" stroke-width="5"/>';
    if (o.infil) s += '<circle class="fs-accf" cx="' + fbx + '" cy="' + fby + '" r="13" fill="' + K.SO + '" stroke="' + K.INF + '" stroke-width="3"/>';
    if (o.fb) s += K.dot(fbx, fby, 4.2, K.DK);
    if (o.ring) s += K.ring(fbx, fby, 16);
    if (o.tears) s += K.drop(cx - 36, cy + 62) + K.drop(cx - 24, cy + 76);
    return s;
  }
  function spark() { return K.dot(306, 46, 5, K.DK) + K.ring(306, 46, 13) + [[0, 0], [10, -6], [-4, -10]].map(function (q) { return K.line('M' + (322 + q[0]) + ',' + (36 + q[1]) + ' l22,-14', K.LIN, 3, ' opacity=".7"'); }).join('') + K.arrow(296, 54, fbx + 18, fby - 10, K.LIN, 2.6); }
  reg('u-corps-etranger', function () { return [
    [eyeFB() + spark() + T(306, 92, 'Éclat de métal', 'middle'), 'Meulage, soudure, martelage : une particule part à grande vitesse'],
    [eyeFB({ fb: true, ring: true }) + T(fbx + 40, fby + 40, 'Corps étranger', 'middle'), 'Elle se fiche dans la cornée, ou raye sous la paupière à chaque clignement'],
    [eyeFB({ fb: true, stain: true, red: true, tears: true }) + T(fbx + 46, fby + 38, 'Prise de fluorescéine', 'middle'), 'Grain, larmes, photophobie : la fluorescéine entoure la particule'],
    [eyeFB({ fb: true, rust: true, ring: true }) + T(fbx + 44, fby + 40, 'Anneau de rouille', 'middle'), 'Un éclat de fer s’oxyde en quelques heures : un anneau de rouille'],
    [eyeFB({ infil: true, red: true }) + T(fbx + 44, fby + 40, 'Infiltrat', 'middle') + T(292, 40, 'Projectile rapide ?', 'middle'), 'Infection, cicatrice ; un projectile rapide peut cacher un globe ouvert']
  ]; }, {
    'Éclat de métal': 'Metal fragment', 'Corps étranger': 'Foreign body', 'Prise de fluorescéine': 'Fluorescein uptake', 'Anneau de rouille': 'Rust ring', 'Infiltrat': 'Infiltrate', 'Projectile rapide ?': 'High-speed projectile?',
    'Meulage, soudure, martelage : une particule part à grande vitesse': 'Grinding, welding, hammering: a particle flies off at speed',
    'Elle se fiche dans la cornée, ou raye sous la paupière à chaque clignement': 'It lodges in the cornea, or scratches from under the lid at every blink',
    'Grain, larmes, photophobie : la fluorescéine entoure la particule': 'Grittiness, tearing, photophobia: fluorescein surrounds the particle',
    'Un éclat de fer s’oxyde en quelques heures : un anneau de rouille': 'An iron fragment oxidises within hours: a rust ring',
    'Infection, cicatrice ; un projectile rapide peut cacher un globe ouvert': 'Infection, scarring; a high-speed projectile can hide an open globe'
  });
})();

/* ===== Dec 20 · u-uveite, style « Pictogramme »: the anterior segment in section (Mech.kit.ant, src/figures-mech.js, loaded with the page),
   one accent per step: inflamed iris, cells and flare, keratic precipitates, the pupil margin stuck to the lens (synechiae), the IOP ===== */
(function () {
  'use strict';
  var W = typeof window !== 'undefined' ? window : globalThis;
  var ANT = W.Mech && W.Mech.kit && W.Mech.kit.ant;
  if (typeof FS === 'undefined' || !ANT || !W.OPH || !W.OPH.mech) return;
  var fx0 = function (s) { return W.fx ? W.fx(s) : s; };
  function addEN(map) { try { if (W.I18N && I18N.fx) Object.keys(map).forEach(function (k) { if (I18N.fx[k] == null) I18N.fx[k] = map[k]; }); } catch (e) { } }
  function reg(id, steps, en) { if (en) addEN(en); if (typeof steps === 'function') steps = steps(); W.OPH.mech[id] = { steps: steps.map(function (st) { return { svg: FS.svg(st[0], fx0(st[1])), label: st[1] }; }) }; }
  // same frame as the kit (it draws inside translate(0,-24)): the flare under the drawing, the precipitates and synechiae over it
  function under(x) { return '<g transform="translate(0,-24)">' + x + '</g>'; }
  var FLARE = FS.P('M34,157 C46,76 314,76 326,157 Z', 'var(--cobalt-wash)', null, 0, ' opacity=".75"');
  function kp(acc) { return under([[222, 100.5], [201, 98.5], [180, 97.5], [159, 98.5], [138, 100.5]].map(function (p) { return FS.O(p[0], p[1], 3.4, acc ? 'var(--fluo)' : 'var(--surface)', acc ? null : 'var(--ink-3)', 1); }).join('')); }
  function syn() { return under(FS.O(159, 164.5, 3.4, 'var(--ink)') + FS.O(201, 164.5, 3.4, 'var(--ink)')); }
  reg('u-uveite', function () { return [
    [ANT({ iris: 'thick', iop: 0.3, hl: 'iris', tags: [[100, 150, 'Iris'], [46, 214, 'Corps ciliaire']] }), 'L’iris et le corps ciliaire s’enflamment'],
    [under(FLARE) + ANT({ iris: 'thick', cells: true, iop: 0.3, hl: 'cells', tags: [[284, 136, 'Tyndall']] }), 'Cellules et protéines dans l’humeur aqueuse : Tyndall'],
    [under(FLARE) + ANT({ iris: 'thick', cells: true, iop: 0.3, tags: [[268, 92, 'Précipités']] }) + kp(true), 'Les cellules collent à la cornée : précipités'],
    [under(FLARE) + ANT({ iris: 'thick', cells: true, iop: 0.3, hl: 'pupil', tags: [[120, 214, 'Synéchies']] }) + kp(false) + syn(), 'Spasme et petite pupille ; l’iris colle au cristallin'],
    [under(FLARE) + ANT({ iris: 'thick', cells: true, tm: 'clog', iop: 0.82, hl: 'iop' }) + kp(false) + syn(), 'Si elle dure : PIO, cataracte, œdème maculaire']
  ]; }, {
    'L’iris et le corps ciliaire s’enflamment': 'The iris and ciliary body become inflamed',
    'Cellules et protéines dans l’humeur aqueuse : Tyndall': 'Cells and protein in the aqueous: flare',
    'Les cellules collent à la cornée : précipités': 'Cells stick to the cornea: keratic precipitates',
    'Spasme et petite pupille ; l’iris colle au cristallin': 'Spasm and a small pupil; the iris sticks to the lens',
    'Si elle dure : PIO, cataracte, œdème maculaire': 'If it lasts: IOP, cataract, macular edema',
    'Iris': 'Iris', 'Corps ciliaire': 'Ciliary body', 'Tyndall': 'Flare', 'Précipités': 'Precipitates', 'Synéchies': 'Synechiae'
  });
})();
