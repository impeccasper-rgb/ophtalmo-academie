/* R22 · « Garde-la pour ce soir » and R23 · « Ton stage, ton plan » — stills of the real interface (ui2_capture.py: photo-free screens,
   rasters blanked), a virtual camera, taps, marker loops and large captions. One idea per reel: the same fiche before and after the tap (22),
   the same plan before and after a new rotation date (23). */
var UI2 = (function () {
  var U = {}, EZ = K.EZ, WX = 72, WY = 410, WW = 876, WH = 1250, END = 14.5;
  var GL = function (w) { return '<span style="color:var(--fluo)" class="gl">' + w + '</span>'; };
  function tf(v) { return 'translate(' + (WW / 2 - v[0] * v[2]).toFixed(1) + 'px,' + (WH / 2 - v[1] * v[2]).toFixed(1) + 'px) scale(' + v[2].toFixed(4) + ')'; }
  U.reel = async function (S, key) {
    K.T = END + H.END; H.scene(S);
    var lang = H.lang, base = 'ui2-frames/' + lang + '/', idx = await (await fetch(base + 'index.json')).json(), sh = idx.shots, T = H.t;
    var C = U.CONF[key](sh), CAM = [];
    C.cam.forEach(function (c) { var hh = WH / c[1][2] / 2, hw = WW / c[1][2] / 2; c[1] = [Math.min(Math.max(c[1][0], hw), 432 - hw), Math.min(Math.max(c[1][1], hh), 960 - hh), c[1][2]]; });   // never look outside the capture
    var isCut = function (t) { return C.shots.some(function (sx) { return sx[0] === t; }); }, mv = function (c) { return isCut(c[0]) ? 0 : .4; };   // a camera change on a shot change is a hard cut, never a pan across the new screen
    C.cam.forEach(function (c, i) { if (i) CAM.push([c[0] - .001, C.cam[i - 1][1]]); CAM.push([c[0] + mv(c), c[1]]); }); CAM.push([END, C.cam[C.cam.length - 1][1]]);
    function camAt(t) { var v = C.cam[0][1]; C.cam.forEach(function (c) { if (c[0] + mv(c) <= t + 1e-6) v = c[1]; }); return v; }
    function P(c, t) { var v = camAt(t); return [WX + WW / 2 + (c[0] - v[0]) * v[2], WY + WH / 2 + (c[1] - v[1]) * v[2], v[2]]; }
    K.div(S, 'left:' + (WX - 6) + 'px;top:' + (WY - 6) + 'px;width:' + (WW + 12) + 'px;height:' + (WH + 12) + 'px;border-radius:42px;border:3px solid rgba(90,104,255,.95);box-shadow:0 0 50px rgba(74,87,255,.5),0 30px 80px rgba(0,0,0,.6);background:#0b1038');
    var win = K.div(S, 'left:' + WX + 'px;top:' + WY + 'px;width:' + WW + 'px;height:' + WH + 'px;border-radius:36px;overflow:hidden;background:#060a2a');
    var cam = K.div(win, 'left:0;top:0;width:432px;height:960px;transform-origin:0 0');
    K.track(cam, CAM.map(function (c) { return [c[0], { transform: tf(c[1]) }, EZ.io]; }));
    for (var i = 0; i < C.shots.length; i++) { var s = C.shots[i], im = document.createElement('img'); im.style.cssText = 'position:absolute;left:0;top:0;width:432px;height:960px'; im.src = base + sh[s[1]].f; cam.appendChild(im); await im.decode(); K.cut(im, s[0], i + 1 < C.shots.length ? C.shots[i + 1][0] : null); if (s[0] > 0) H.flash(S, s[0], .35); }
    (C.spots || []).forEach(function (sp) { var r = sp[2], e = K.div(cam, 'left:' + (r[0] - 4) + 'px;top:' + (r[1] - 4) + 'px;width:' + (r[2] + 8) + 'px;height:' + (r[3] + 8) + 'px;border-radius:18px;box-shadow:0 0 0 2000px rgba(4,6,26,.86);z-index:3'); K.cut(e, sp[0], sp[1]); });
    H.beam(S, [[0, 120], [.1, 120], [1.9, 960]], 380, 1340, 0, 2.05, .7);
    (C.taps || []).forEach(function (tp) { var p = P(tp[1], tp[0]);
      var dot = K.div(S, 'left:' + (p[0] - 26) + 'px;top:' + (p[1] - 26) + 'px;width:52px;height:52px;border-radius:50%;background:rgba(255,255,255,.55);border:4px solid #fff;box-shadow:0 0 0 4px rgba(10,15,64,.5);z-index:50');
      K.track(dot, [[0, { opacity: 0, transform: 'scale(1.5)' }], [tp[0] - .35, { opacity: 0, transform: 'scale(1.5)' }, EZ.out], [tp[0] - .05, { opacity: 1, transform: 'scale(1)' }], [tp[0] + .05, { opacity: 1, transform: 'scale(.85)' }], [tp[0] + .35, { opacity: 0, transform: 'scale(1)' }]]);
      K.tap(S, p[0], p[1], tp[0], '#ffffff'); });
    (C.loops || []).forEach(function (l, i) { var r = l[2], p = P([r[0] + r[2] / 2, r[1] + r[3] / 2], l[0] + .01), sc = p[2];
      var ov = K.svgBox(S, 'left:0;top:0;width:1080px;height:1920px;z-index:52', '0 0 1080 1920'); K.cut(ov, l[0], l[1]);
      var pad = l[3] || [26, 20]; K.loop(ov, p[0], p[1], r[2] / 2 * sc + pad[0], r[3] / 2 * sc + pad[1], 11 + i * 7, l[0], .55, { filter: 'url(#glowA)', tilt: -.06, w: 7, hw: 11 }); });
    (C.stickers || []).forEach(function (st, i) { var tx = T(st[3]), p = P(st[2], st[0] + .01), e = K.div(S, 'left:' + Math.max(84, Math.min(p[0] + (st[4] || 0), 620)) + 'px;top:' + (p[1] + (st[5] || 0)) + 'px;font-size:' + (st[6] || 56) + 'px;z-index:55', '<span class="sticker dk"' + (st[8] ? ' style="box-shadow:3px 4px 0 #05060f"' : '') + '>' + tx + '</span>');
      if (st[8]) K.track(e, [[0, { opacity: 0, transform: 'scale(.9) rotate(' + st[7] + 'deg)' }], [st[0], { opacity: 0, transform: 'scale(.9) rotate(' + st[7] + 'deg)' }, EZ.out], [st[0] + .3, { opacity: 1, transform: 'scale(1) rotate(' + st[7] + 'deg)' }], [st[1], { opacity: 1, transform: 'scale(1) rotate(' + st[7] + 'deg)' }], [st[1] + .18, { opacity: 0, transform: 'scale(1) rotate(' + st[7] + 'deg)' }]]);   // flat: no overshoot next to small text
      else K.pop(e, st[0], st[7] != null ? st[7] : (i % 2 ? 5 : -5), .3, st[1]); H.reg('sticker-' + (i + 1), tx, st[0] + .3, st[1], 'label'); });
    var eb = T({ fr: 'Vraie interface · Ocelle', en: 'Real interface · Ocelle' }); H.eyebrow(S, eb, .05, END - .2); H.reg('eyebrow', eb, .35, END - .2, 'label');
    C.caps.forEach(function (c, i) { var tx = T(c[2]), e = K.div(S, 'left:72px;top:186px;width:876px;color:#fff;font-size:' + (c[3] || 84) + 'px', '<div class="dsp">' + tx + '</div>'); K.cut(e, c[0], c[1]); K.track(e, [[c[0], { transform: 'translateY(22px)' }, EZ.out], [c[0] + .25, { transform: 'translateY(0px)' }]]); H.reg('caption-' + (i + 1), tx, c[0] + .25, c[1]); });
    H.endCard(S, END);
    return { cuts: C.cuts.concat([END, K.T]) };
  };
  var Z = WW / 432;
  U.CONF = {
    /* 22: the fiche, one tap on « Ce soir », then the same fiche waiting in « À revoir ce soir » */
    soir: function (sh) {
      var b = sh.fiche.rects.btn, bc = [b[0] + b[2] / 2, b[1] + b[3] / 2], R = sh.revoir.rects, st = R.start, sm = R.sum, ti = R.title || R.row;
      var VA = [216, 308, Z], VB = [432 - 132, b[1] + b[3] / 2 + 46, 3.1], VC = [216, sm[1] - 16 + WH / 2.14 / 2, 2.14], VD = [190, sm[1] + 232, 2.6];
      return { shots: [[0, 'fiche'], [4, 'saved'], [7, 'revoir']], cam: [[0, VA], [3, VB], [7, VC], [10.5, VD]], cuts: [0, 3, 4, 7, 10.5],
        taps: [[4, bc]],
        loops: [[3.45, 4, b], [7.7, 10.5, [ti[0] - 6, ti[1] - 4, ti[2] + 12 > 120 ? 96 : ti[2] + 12, ti[3] + 8]], [11.1, END, st]],
        stickers: [[4, 6.8, [b[0] - 96, b[1] + b[3] + 30], { fr: 'fiche ajoutée ✓', en: 'topic saved ✓' }, 0, 0, 60]],
        caps: [[0, 3, { fr: 'Entre deux<br>' + GL('patients') + '&nbsp;?', en: 'Between two<br>' + GL('patients') + '?' }, 96],
          [3, 7, { fr: 'Garde cette fiche<br>pour ' + GL('ce soir') + '.', en: 'Keep this topic<br>for ' + GL('tonight') + '.' }],
          [7, 10.5, { fr: 'Retrouve-la<br>' + GL('ce soir') + '.', en: 'Find it again<br>' + GL('tonight') + '.' }],
          [10.5, END, { fr: '3 images. 6 QCM.<br>' + GL('6 minutes') + '.', en: '3 images. 6 MCQs.<br>' + GL('6 minutes') + '.' }]] };
    },
    /* 23: the rotation and its date, then the dated plan; a later rotation and the same steps move (two dates called out in large type) */
    stage: function (sh) {
      var r1 = sh.stages1.rects, p1 = sh.plan1.rects, p2 = sh.plan2.rects, sv = [r1.save[0] + r1.save[2] / 2, r1.save[1] + r1.save[3] / 2];
      var card = r1.card, VA = [216, card[1] + card[3] / 2, 2.14], VB = [216, r1.row[1] + 34, 2.3], VP = [216, 68 + WH / 2.14 / 2, 2.14];
      var dr = function (p, k) { var d = p.dates[k][1]; return [d[0] - 5, d[1] + 3, 112, d[3] - 6]; }, N = p1.dates.length - 1;
      var big = function (p, k, t0, t1) { var d = p.dates[k]; return [t0, t1, [252, d[1][1] + d[1][3] / 2], d[0], 0, -35, 36, k === N ? 1 : -1, true]; };   // on its own date line, clear of the task titles above and below
      return { shots: [[0, 'stages1'], [6.5, 'plan1'], [10.5, 'plan2']], cam: [[0, VA], [3.5, VB], [6.5, VP]], cuts: [0, 3.5, 5.5, 6.5, 10.5],
        taps: [[5.5, sv]],
        spots: [[.01, 6.5, card], [6.51, 10.5, p1.card], [10.51, END, p2.card]],
        loops: [[4.1, 6.5, [r1.row[0] - 2, r1.row[1] - 2, r1.date[0] + r1.date[2] - r1.row[0] + 4, r1.row[3] + 4]], [7, 10.5, dr(p1, 2), [16, 11]], [7.3, 10.5, dr(p1, N), [16, 11]], [10.9, END, dr(p2, 2), [16, 11]], [11.2, END, dr(p2, N), [16, 11]]],
        stickers: [big(p1, 2, 7.1, 10.3), big(p1, N, 7.4, 10.3), big(p2, 2, 10.9, END), big(p2, N, 11.2, END)],
        caps: [[0, 3.5, { fr: 'Ton stage<br>commence ' + GL('quand') + '&nbsp;?', en: 'When does your<br>rotation ' + GL('start') + '?' }, 88],
          [3.5, 6.5, { fr: 'Entre<br>' + GL('sa date') + '.', en: 'Enter<br>' + GL('its date') + '.' }],
          [6.5, 10.5, { fr: 'Ton calendrier de<br>révision est ' + GL('prêt') + '.', en: 'Your review<br>calendar is ' + GL('ready') + '.' }, 80],
          [10.5, END, { fr: 'Stage reporté&nbsp;?<br>Ton plan ' + GL('s’ajuste') + '.', en: 'Rotation moved?<br>Your plan ' + GL('adapts') + '.' }, 80]] };
    }
  };
  return U;
})();
