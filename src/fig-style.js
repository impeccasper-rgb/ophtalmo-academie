/* ===== Figure style « Pictogramme » (Dec 16): one drawing vocabulary shared by every drawn schematic =====
   Chosen by the author over 6 directions: solid shapes, no thin outlines, a single accent for the decisive element,
   and a numbered legend instead of labels floating on the drawing.
   The mechanism files (src/figures-mech.js, figures-retine.js, figures-urgences/neuro/pedia/oculo.js) keep their own geometry
   and call these primitives instead of their local ones (see the « FS » line under their helpers), so every figure changes together.
   Colours are CSS variables (--fg-*, set in src/styles.css for both themes). */
var FS = (function () {
  'use strict';
  var W = typeof window !== 'undefined' ? window : globalThis;
  function fx0(s) { return W.fx ? W.fx(s) : s; }
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function n1(v) { return Math.round(v * 10) / 10; }
  function at(o) { var s = ''; for (var k in o) if (o[k] != null && o[k] !== false) s += ' ' + k + '="' + o[k] + '"'; return s; }

  var BG = 'var(--fg-bg)', LINE = 'var(--fg-line)', DARK = 'var(--fg-dark)', ACC = 'var(--fg-acc)';
  var INK = /^var\(--(ink|ink-2|ink-3|edge|line|line-2|t-label)\)$/;
  function ink(c) { return !c || INK.test(String(c).trim()); }
  var FILL = { 'var(--ink)': DARK, 'var(--edge)': DARK, 'var(--fluo)': ACC, 'var(--surface)': 'var(--fg-solid)', 'var(--sunk)': 'var(--fg-mid)', 'var(--paper)': BG, 'var(--cobalt-wash)': 'var(--fg-wash)', 'var(--ink-3)': 'var(--fg-mute)', 'var(--ink-2)': 'var(--fg-mute)', 'var(--line)': 'var(--fg-mid)',
    // realistic tissue tokens → the pictogram palette, so every drawn eye, lid and muscle reads the same across modules
    'var(--t-iris)': 'var(--fg-iris)', 'var(--t-skin)': 'var(--fg-skin)', 'var(--t-lid)': 'var(--fg-skin)', 'var(--t-sclera)': 'var(--fg-solid)', 'var(--t-cornea)': 'var(--fg-cornea)',
    'var(--t-muscle)': 'var(--fg-muscle)', 'var(--t-conj)': 'var(--fg-pink)', 'var(--t-lens)': 'var(--fg-solid)', 'var(--t-nerve)': 'var(--fg-solid)' };
  function fillOf(f) { return FILL[String(f).trim()] || f; }
  function strokeOf(c) { return ink(c) ? LINE : /^var\(--fluo\)$/.test(c) ? ACC : c; }
  function has(x, k) { return x && x.indexOf(k + '=') >= 0; }
  function round(x) { return (has(x, 'stroke-linecap') ? '' : ' stroke-linecap="round"') + (has(x, 'stroke-linejoin') ? '' : ' stroke-linejoin="round"'); }

  /* A filled shape: solid, no ink outline. An ink outline becomes a thin gap in the background colour, which keeps
     touching shapes apart (pictogram « knockout »). A coloured outline (cobalt, red, accent) stays and thickens.
     A line (no fill): one confident weight, round ends. */
  function paint(tag, geo, fill, stroke, sw, x) {
    var f = fill || 'none', w = sw || 1.5;
    if (f !== 'none') {
      var st = !stroke ? '' : ink(stroke) ? ' stroke="' + BG + '" stroke-width="' + n1(Math.max(1.6, w * 1.2)) + '"' : ' stroke="' + strokeOf(stroke) + '" stroke-width="' + n1(Math.max(2.4, w * 1.5)) + '"';
      var ff = fillOf(f);
      return '<' + tag + geo + (ff === ACC ? ' class="fs-accf"' : '') + ' fill="' + ff + '"' + st + (st ? round(x) : '') + (x || '') + '/>';
    }
    if (!stroke) return '<' + tag + geo + ' fill="none"' + (x || '') + '/>';
    return '<' + tag + geo + ' fill="none" stroke="' + strokeOf(stroke) + '" stroke-width="' + n1(Math.max(2.2, w * 1.6)) + '"' + round(x) + (x || '') + '/>';
  }
  function P(d, fill, stroke, sw, x) { return paint('path', ' d="' + d + '"', fill, stroke, sw, x); }
  function O(cx, cy, r, fill, stroke, sw, x) { return paint('circle', at({ cx: n1(cx), cy: n1(cy), r: r }), fill, stroke, sw, x); }
  function E(cx, cy, rx, ry, fill, stroke, sw, x) { return paint('ellipse', at({ cx: n1(cx), cy: n1(cy), rx: rx, ry: ry }), fill, stroke, sw, x); }
  function R(x, y, w, h, fill, stroke, sw, rx, xx) { return paint('rect', at({ x: n1(x), y: n1(y), width: n1(w), height: n1(h), rx: rx == null ? 2 : rx }), fill, stroke, sw, xx); }
  function Ln(x1, y1, x2, y2, stroke, sw, x) { return paint('line', at({ x1: n1(x1), y1: n1(y1), x2: n1(x2), y2: n1(y2) }), 'none', stroke || 'var(--ink-3)', sw || 1.5, x); }

  /* arrows: thicker shaft, wide round-cornered head */
  function head(x, y, ang, col, sz) {
    sz = (sz || 7) * 1.15; var a = ang * Math.PI / 180, b = 0.55;
    var p1 = [x - sz * Math.cos(a - b), y - sz * Math.sin(a - b)], p2 = [x - sz * Math.cos(a + b), y - sz * Math.sin(a + b)];
    var c = strokeOf(col || 'var(--cobalt)');
    return '<path d="M' + n1(x) + ',' + n1(y) + ' L' + n1(p1[0]) + ',' + n1(p1[1]) + ' L' + n1(p2[0]) + ',' + n1(p2[1]) + ' Z" fill="' + c + '" stroke="' + c + '" stroke-width="1.5" stroke-linejoin="round"/>';
  }
  function Ar(d, x, y, ang, col, sw, dash) { return P(d, 'none', col || 'var(--cobalt)', sw || 2, dash ? ' stroke-dasharray="' + dash + '"' : '') + head(x, y, ang, col || 'var(--cobalt)', (sw || 2) * 3.2); }
  function arL(x1, y1, x2, y2, col, sw, dash) { return Ar('M' + x1 + ',' + y1 + ' L' + x2 + ',' + y2, x2, y2, Math.atan2(y2 - y1, x2 - x1) * 180 / Math.PI, col, sw, dash); }
  /* the decisive element: a solid accent stroke, with a gap in the background colour so it reads on any shape */
  function flP(d, sw) { var w = (sw || 3) * 1.5; return '<path d="' + d + '" fill="none" stroke="' + BG + '" stroke-width="' + n1(w + 3) + '" stroke-linecap="round" stroke-linejoin="round"/><path class="fs-acc" d="' + d + '" fill="none" stroke="' + ACC + '" stroke-width="' + n1(w) + '" stroke-linecap="round" stroke-linejoin="round"/>'; }
  function flO(cx, cy, r) { return '<circle cx="' + n1(cx) + '" cy="' + n1(cy) + '" r="' + r + '" fill="none" stroke="' + BG + '" stroke-width="7"/><circle class="fs-acc" cx="' + n1(cx) + '" cy="' + n1(cy) + '" r="' + r + '" fill="none" stroke="' + ACC + '" stroke-width="4"/>'; }
  function flE(cx, cy, rx, ry) { return '<ellipse cx="' + n1(cx) + '" cy="' + n1(cy) + '" rx="' + rx + '" ry="' + ry + '" fill="none" stroke="' + BG + '" stroke-width="7"/><ellipse class="fs-acc" cx="' + n1(cx) + '" cy="' + n1(cy) + '" rx="' + rx + '" ry="' + ry + '" fill="none" stroke="' + ACC + '" stroke-width="4"/>'; }

  /* Words. A short token (≤ 5 characters, or a measure with digits: « PIO », « MRD1 », « 10 mm ») stays on the drawing.
     A name becomes a numbered badge at that spot, and svg() writes the matching legend under the drawing. */
  function shortTok(t) { return t.length <= 5 || (/\d/.test(t) && t.length <= 12); }
  function T(x, y, s, anchor, cls) {
    var t = fx0(s), a = anchor || 'middle';
    if (shortTok(t)) return '<text class="fs-tok" x="' + n1(x) + '" y="' + n1(y) + '" text-anchor="' + a + '">' + esc(t) + '</text>';
    return '<text class="fs-q" x="' + n1(x) + '" y="' + n1(y) + '" text-anchor="' + a + '">' + esc(t) + '</text>';
  }
  function Tb(x, y, s, anchor) { return T(x, y, s, anchor || 'start'); }

  var LEG_TOP = 212, ROW = 17, VB_W = 360, VB_H = 248; // every figure gets the same legend band, so the stage never jumps between steps
  function unesc(s) { return s.replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/&amp;/g, '&'); }
  function legendize(inner, vbw, top) {
    vbw = vbw || VB_W; top = top || LEG_TOP;
    var names = [], re = /<text class="fs-q" x="([-\d.]+)" y="([-\d.]+)" text-anchor="(\w+)">([^<]*)<\/text>/g, all = [], m;
    while ((m = re.exec(inner))) all.push({ x: +m[1], y: +m[2], a: m[3] });
    // a column of 2+ words at the same x, 10–24 units apart, is a short note, not a set of names: it stays as text
    var note = {};
    all.forEach(function (p, i) { all.forEach(function (q, j) { if (i !== j && p.a === q.a && Math.abs(p.x - q.x) < 1 && Math.abs(p.y - q.y) >= 9 && Math.abs(p.y - q.y) <= 32) { note[p.x + ',' + p.y] = 1; } }); });
    var body = inner.replace(re, function (_, x, y, a, t) {
      if (note[(+x) + ',' + (+y)]) return '<text class="fs-note" x="' + x + '" y="' + y + '" text-anchor="' + a + '">' + t + '</text>';
      var k = names.indexOf(t); if (k < 0) { names.push(t); k = names.length - 1; }
      var bx = +x + (a === 'start' ? 8 : a === 'end' ? -8 : 0), by = +y - 4;
      return '<g class="fs-bdg" style="--i:' + k + '"><circle cx="' + n1(bx) + '" cy="' + n1(by) + '" r="8.5" fill="var(--fg-solid)" stroke="' + BG + '" stroke-width="2.2"/><text x="' + n1(bx) + '" y="' + n1(by + 3.6) + '" text-anchor="middle">' + (k + 1) + '</text></g>';
    });
    if (!names.length) return { body: body, legend: '', rows: 0 };
    var x = 10, y = top, out = '';
    names.forEach(function (t, i) {
      var w = 20 + unesc(t).length * 6.3;
      if (x + w > vbw - 6 && x > 10) { x = 10; y += ROW; }
      out += '<g class="fs-leg" style="--i:' + i + '"><circle cx="' + n1(x + 6) + '" cy="' + n1(y - 3.5) + '" r="6.5" fill="var(--fg-solid)"/><text class="fs-leg-n" x="' + n1(x + 6) + '" y="' + n1(y - 0.6) + '" text-anchor="middle">' + (i + 1) + '</text><text class="fs-leg-t" x="' + n1(x + 16) + '" y="' + n1(y) + '">' + t + '</text></g>';
      x += w + 10;
    });
    return { body: body, legend: out, rows: Math.round((y - top) / ROW) + 1 };
  }
  /* compare figures with their own viewBox (Figures.oculo / neuro / urg / pedia): same legend under the drawing */
  function wrap(inner, vb, label) {
    var p = String(vb).split(/\s+/).map(Number), L = legendize(inner, p[2], p[1] + p[3] + 14), h = p[3] + (L.rows ? 14 + L.rows * ROW : 0);
    return '<svg class="fs" viewBox="' + p[0] + ' ' + p[1] + ' ' + p[2] + ' ' + h + '" role="img" aria-label="' + esc(label) + '" focusable="false">' + L.body + (L.legend ? '<g class="fs-legend">' + L.legend + '</g>' : '') + '</svg>';
  }
  function svg(inner, label) {
    var L = legendize(inner), h = L.rows > 2 ? LEG_TOP + L.rows * ROW + 2 : VB_H;
    return '<svg class="fs" viewBox="0 0 ' + VB_W + ' ' + h + '" role="img" aria-label="' + esc(label) + '" focusable="false">' + L.body + (L.legend ? '<g class="fs-legend">' + L.legend + '</g>' : '') + '</svg>';
  }

  /* ===== shared pictogram kit (Dec 16): tissue tokens, solid shapes, accent rings, arrows and a front view of one eye,
     used by src/figures-oculo.js and by any module that needs an eye seen from the front ===== */
  var k = (function () {
  var SK = 'var(--fg-skin)', MU = 'var(--fg-muscle)', PK = 'var(--fg-pink)', FAT = 'var(--fg-fat)', CR = 'var(--fg-cornea)', IR = 'var(--fg-iris)',
    SO = 'var(--fg-solid)', MID = 'var(--fg-mid)', BG = 'var(--fg-bg)', DK = 'var(--fg-dark)', LIN = 'var(--fg-line)', ACC = 'var(--fg-acc)', INF = 'var(--fg-inflam)', AIR = 'var(--fg-wash)', LASH = 'var(--fg-lash)', RUST = 'var(--fg-rust)';
  var uidN = 0;
  function line(d, col, w, x) { return '<path' + (col === ACC ? ' class="fs-acc" pathLength="1"' : '') + ' d="' + d + '" fill="none" stroke="' + col + '" stroke-width="' + w + '" stroke-linecap="round" stroke-linejoin="round"' + (x || '') + '/>'; }
  function blob(d, col, x) { return '<path' + (col === ACC ? ' class="fs-accf"' : '') + ' d="' + d + '" fill="' + col + '"' + (x || '') + '/>'; }
  function dot(cx, cy, r, col, x) { return '<circle cx="' + n1(cx) + '" cy="' + n1(cy) + '" r="' + r + '" fill="' + col + '"' + (x || '') + '/>'; }
  function ring(cx, cy, r, x) { return '<circle cx="' + n1(cx) + '" cy="' + n1(cy) + '" r="' + r + '" fill="none" stroke="' + BG + '" stroke-width="7"/><circle class="fs-acc" cx="' + n1(cx) + '" cy="' + n1(cy) + '" r="' + r + '" fill="none" stroke="' + ACC + '" stroke-width="3.6"' + (x || '') + '/>'; }
  function oval(cx, cy, rx, ry) { return '<ellipse cx="' + n1(cx) + '" cy="' + n1(cy) + '" rx="' + rx + '" ry="' + ry + '" fill="none" stroke="' + BG + '" stroke-width="7"/><ellipse class="fs-acc" cx="' + n1(cx) + '" cy="' + n1(cy) + '" rx="' + rx + '" ry="' + ry + '" fill="none" stroke="' + ACC + '" stroke-width="3.6"/>'; }
  function arrow(x1, y1, x2, y2, col, w) { // straight arrow, solid head
    col = col || LIN; w = w || 3; var a = Math.atan2(y2 - y1, x2 - x1), h = w * 3.2, b = 0.5;
    return line('M' + n1(x1) + ',' + n1(y1) + ' L' + n1(x2 - Math.cos(a) * h * 0.6) + ',' + n1(y2 - Math.sin(a) * h * 0.6), col, w) +
      '<path d="M' + n1(x2) + ',' + n1(y2) + ' L' + n1(x2 - h * Math.cos(a - b)) + ',' + n1(y2 - h * Math.sin(a - b)) + ' L' + n1(x2 - h * Math.cos(a + b)) + ',' + n1(y2 - h * Math.sin(a + b)) + ' Z" fill="' + col + '" stroke="' + col + '" stroke-width="1.5" stroke-linejoin="round"/>';
  }
  function curved(d, x2, y2, ang, col, w) { col = col || LIN; w = w || 3; var a = ang * Math.PI / 180, h = w * 3.2, b = 0.5; return line(d, col, w) + '<path d="M' + n1(x2) + ',' + n1(y2) + ' L' + n1(x2 - h * Math.cos(a - b)) + ',' + n1(y2 - h * Math.sin(a - b)) + ' L' + n1(x2 - h * Math.cos(a + b)) + ',' + n1(y2 - h * Math.sin(a + b)) + ' Z" fill="' + col + '"/>'; }
  function bolt(x, y, col) { return '<path d="M' + x + ',' + y + ' l-7,13 h7 l-4,11 l12,-16 h-7 l4,-8 z" fill="' + (col || ACC) + '"/>'; } // nerve drive
  function cut(x, y) { return line('M' + (x - 6) + ',' + (y - 6) + ' L' + (x + 6) + ',' + (y + 6) + ' M' + (x + 6) + ',' + (y - 6) + ' L' + (x - 6) + ',' + (y + 6), INF, 3.6); } // drive cut
  function icepack(x, y) { return R(x - 18, y - 9, 36, 18, CR, null, 0, 6) + line('M' + (x - 6) + ',' + y + ' h12 M' + x + ',' + (y - 6) + ' v12 M' + (x - 4) + ',' + (y - 4) + ' l8,8 M' + (x + 4) + ',' + (y - 4) + ' l-8,8', DK, 1.6); }
  function warmpack(x, y) { return R(x - 22, y - 10, 44, 20, INF, null, 0, 8) + line('M' + (x - 10) + ',' + (y - 16) + ' q5,-6 0,-12 M' + x + ',' + (y - 16) + ' q5,-6 0,-12 M' + (x + 10) + ',' + (y - 16) + ' q5,-6 0,-12', INF, 2.6); }
  function drop(x, y, col) { return '<path d="M' + x + ',' + y + ' q-5,8 0,11 q5,-3 0,-11 z" fill="' + (col || CR) + '"/>'; }

  /* ---------- kit F: one eye seen from the front, centred on the pupil (cx, cy), 8 units per mm × k ----------
     o: mrd (MRD1, mm), mrd2, pupil (radius, mm), crease (mm above the margin), hl: 'mrd' | 'crease' | 'pupil' | 'sclera' | 'lid', ice, mrdLine */
  function eye(o, cx, cy, k) {
    o = o || {}; k = k || 1; var u = 8 * k, mrd = o.mrd == null ? 4.5 : o.mrd, m = cy - mrd * u, lo = cy + (o.mrd2 == null ? 5.6 : o.mrd2) * u, w = 14.5 * u, s = '';
    var up = 'M' + n1(cx - w) + ',' + n1(cy + 1 * u) + ' C' + n1(cx - w * 0.68) + ',' + n1(m + 0.8 * u) + ' ' + n1(cx - w * 0.25) + ',' + n1(m) + ' ' + n1(cx + 0.6 * u) + ',' + n1(m) +
      ' C' + n1(cx + w * 0.42) + ',' + n1(m) + ' ' + n1(cx + w * 0.82) + ',' + n1(m + 1.8 * u) + ' ' + n1(cx + w) + ',' + n1(cy - 0.3 * u);
    var low = ' C' + n1(cx + w * 0.68) + ',' + n1(lo - 0.6 * u) + ' ' + n1(cx + w * 0.25) + ',' + n1(lo) + ' ' + n1(cx) + ',' + n1(lo) + ' C' + n1(cx - w * 0.42) + ',' + n1(lo) + ' ' + n1(cx - w * 0.82) + ',' + n1(cy + 3.6 * u) + ' ' + n1(cx - w) + ',' + n1(cy + 1 * u) + ' Z';
    var id = 'oe' + (++uidN), ir = 5.75 * u, pr = (o.pupil || 1.9) * u;
    s += '<clipPath id="' + id + '"><path d="' + up + low + '"/></clipPath>';
    s += blob(up + low, SO);
    if (o.hl === 'sclera' && mrd > 5.75) s += '<g clip-path="url(#' + id + ')">' + R(cx - ir, m, 2 * ir, cy - ir - m, ACC, null, 0, 0) + '</g>';
    var iy = cy - (o.bell ? 3.4 * u : 0) + (o.gazeY || 0) * u, ix = cx + (o.gaze || 0) * u;
    s += '<g clip-path="url(#' + id + ')">' + dot(ix, iy, ir, IR) + dot(ix, iy, pr, o.pupilCol || DK) +
      (o.lower === 'ect' ? R(cx - w, lo - 2.6 * u, 2 * w, 3 * u, o.hl === 'ect' ? ACC : PK, null, 0, 0) : '') +
      (o.spk ? [[-14, 3.4], [-6, 4.2], [4, 3.8], [12, 4.4], [-1, 2.8], [8, 2.9], [-10, 4.8]].map(function (q) { return dot(cx + q[0] * k * 1.4, cy + q[1] * u, 2.2 * k + 0.6, ACC, ' class="fs-accf"'); }).join('') : '') +
      (o.ulcer ? '<ellipse class="fs-accf" cx="' + n1(cx + 2 * u) + '" cy="' + n1(cy + 3 * u) + '" rx="' + n1(2.2 * u) + '" ry="' + n1(1.6 * u) + '" fill="' + SO + '" stroke="' + ACC + '" stroke-width="' + n1(2.4 * k + 0.6) + '"/>' : '') + '</g>';
    if (o.hl === 'pupil') s += ring(ix, iy, pr + 4);
    var cr = m - (o.crease || 8) * u;
    s += line('M' + n1(cx - w * 0.86) + ',' + n1(cr + 3 * u) + ' Q' + n1(cx) + ',' + n1(cr - 2.4 * u) + ' ' + n1(cx + w * 0.86) + ',' + n1(cr + 3.6 * u), o.hl === 'crease' ? ACC : SK, (o.hl === 'crease' ? 4.4 : 3.4) * k + 0.6, o.hl === 'crease' ? '' : ' opacity=".55"');
    s += line(up, o.hl === 'lid' ? ACC : SK, 6 * k + 1);
    s += line('M' + n1(cx + w) + ',' + n1(cy - 0.3 * u) + low.replace(' Z', ''), SK, 2.6 * k + 0.6, ' opacity=".8"');
    if (o.mrdLine || o.hl === 'mrd') s += line('M' + n1(cx) + ',' + n1(cy) + ' V' + n1(m + 3 * k), o.hl === 'mrd' ? ACC : LIN, 3.6 * k + 0.4) + dot(cx, cy, 3.4 * k + 0.6, o.hl === 'mrd' ? ACC : LIN);
    // lower lashes: in place, turned in onto the cornea (entropion), or one misdirected lash (trichiasis)
    if (o.lashes || o.lower) for (var q = -3; q <= 3; q++) {
      var lx = cx + q * 2.8 * u, ly = lo - Math.abs(q) * 0.45 * u + 1.2 * k;
      var inward = o.lower === 'ent' || (o.lower === 'trich' && q === 0);
      s += line('M' + n1(lx) + ',' + n1(ly) + (inward ? ' q' + n1(1.5 * u) + ',' + n1(-1.6 * u) + ' ' + n1(1 * u) + ',' + n1(-3.2 * u) : ' q' + n1(q * 0.4 * u) + ',' + n1(1.2 * u) + ' ' + n1(q * 0.6 * u) + ',' + n1(2.4 * u)), inward && o.hl === 'lash' ? ACC : LASH, 2.6 * k + 0.6);
    }
    if (o.orb) { s += '<ellipse cx="' + n1(cx) + '" cy="' + n1(cy + 0.6 * u) + '" rx="' + n1(w * 1.12) + '" ry="' + n1(9.5 * u) + '" fill="none" stroke="' + (o.orb === 'weak' ? MID : o.hl === 'orb' ? ACC : MU) + '" stroke-width="' + n1(4.6 * k + 1) + '"' + (o.orb === 'weak' ? ' stroke-dasharray="' + n1(3 * k + 2) + ' ' + n1(4 * k + 3) + '"' : '') + '/>'; }
    if (o.vii) { var vx = cx + w * 1.12 + 26 * k, vy = cy + 4 * u; s += line('M' + n1(vx + 30 * k) + ',' + n1(vy + 30 * k) + ' L' + n1(vx) + ',' + n1(vy) + ' M' + n1(vx) + ',' + n1(vy) + ' l' + n1(-16 * k) + ',' + n1(-30 * k) + ' M' + n1(vx) + ',' + n1(vy) + ' l' + n1(-22 * k) + ',' + n1(-8 * k) + ' M' + n1(vx) + ',' + n1(vy) + ' l' + n1(-18 * k) + ',' + n1(14 * k), o.hl === 'vii' ? ACC : CR, 3.4 * k + 0.8) + (o.vii === 'cut' ? cut(vx + 14 * k, vy + 14 * k) : ''); }
    if (o.punctum) { var px = cx - w * 0.8, py = lo - 1.2 * u + (o.lower === 'ect' ? 1.4 * u : 0); s += dot(px, py, 2.6 * k + 1, DK) + (o.hl === 'punct' ? ring(px, py, 6 * k + 4) : ''); } // lower punctum, medial end
    if (o.ice) s += icepack(cx, cr - 16 * k);
    if (o.up) s += arrow(cx + w + 8 * k, cy + 2 * u, cx + w + 8 * k, cy - 4 * u, ACC, 3.4 * k + 0.4);
    return s;
  }
    return { uid: function () { return ++uidN; }, SK: SK, MU: MU, PK: PK, FAT: FAT, CR: CR, IR: IR, SO: SO, MID: MID, BG: BG, DK: DK, LIN: LIN, ACC: ACC, INF: INF, AIR: AIR, LASH: LASH, RUST: RUST, line: line, blob: blob, dot: dot, ring: ring, oval: oval, arrow: arrow, curved: curved, bolt: bolt, cut: cut, icepack: icepack, warmpack: warmpack, drop: drop, eye: eye };
  })();
  return { P: P, O: O, E: E, R: R, Ln: Ln, T: T, Tb: Tb, head: head, Ar: Ar, arL: arL, flP: flP, flO: flO, flE: flE, svg: svg, wrap: wrap, legendize: legendize, k: k };
})();
if (typeof window !== 'undefined') window.FS = FS;
