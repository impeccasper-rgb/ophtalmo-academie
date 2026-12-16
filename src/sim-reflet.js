/* ===== Le Labo · reflet rouge (test de Bruckner), route #sim-reflet — fichier séparé (critique passe 1) =====
   Réutilise le moteur « paire d’yeux » de src/sim-yeux.js (OPH.simYeux.engine) et le charge à la demande s’il manque.
   Geste : salle sombre, ophtalmoscope direct à environ 1 m, les deux pupilles dans le même faisceau, on compare.
   Vérité de terrain : docs/sims/VERITE-YEUX.md § R ; fiche p-leucocorie (module G). */
(function () {
  'use strict';
  var W = typeof window !== 'undefined' ? window : globalThis;
  if (W.__syrLoaded) return;
  W.__syrLoaded = true;
  var KEYS = {};
  function lang() { return (W.I18N && W.I18N.lang) || 'fr'; }
  function S(key, fr, en) { KEYS['syr.' + key] = { fr: fr, en: en }; return lang() === 'en' ? en : fr; }
  function P(v) { return v == null ? '' : typeof v === 'string' ? v : (v[lang()] || v.fr); }
  function T2(fr, en) { return { fr: fr, en: en }; }
  function E(s) { return U.esc(s); }
  var META = { id: 'reflet', route: 'sim-reflet', module: 'G', fiches: ['p-leucocorie', 'p-amblyopie', 'p-cataracte-congenitale'], minutes: 3, order: 22,
    title: T2('Reflet rouge (Bruckner)', 'Red reflex (Bruckner)'), blurb: T2('Éteins, recule à 1 m, compare les deux reflets : normal, asymétrique, absent ou blanc ?', 'Dim the room, step back to 1 m, compare both reflexes: normal, unequal, absent or white?') };
  var IDS = ['normal', 'leucocorie-od', 'leucocorie-og', 'asymetrique-od', 'asymetrique-og', 'absent-od', 'absent-og'];
  var WTS = { normal: 2.2, 'leucocorie-od': 1, 'leucocorie-og': 1, 'asymetrique-od': 1, 'asymetrique-og': 1, 'absent-od': 1, 'absent-og': 1 };
  function sideOf(id) { return /-og$/.test(id) ? 1 : /-od$/.test(id) ? 0 : -1; }
  function caseOf(id, r) {
    var s = sideOf(id), kind = id.replace(/-o[dg]$/, ''), c = { id: id, kind: kind, side: s, iris: ['brown', 'blue', 'green', 'brown'][Math.floor(r() * 4)], gaze: [[0, 0], [0, 0]] };
    var mo = 2 + Math.floor(r() * 10), yr = 2 + Math.floor(r() * 3);
    if (kind === 'normal') c.stem = r() < 0.5 ? T2('Bébé de ' + mo + ' mois, visite de suivi de routine.', 'Baby aged ' + mo + ' months, routine well-baby visit.') : T2('Enfant de ' + yr + ' ans, examen de routine.', 'Child aged ' + yr + ', routine check-up.');
    else if (kind === 'leucocorie') c.stem = T2('Enfant de ' + (12 + Math.floor(r() * 12)) + ' mois. Sur une photo au flash, une pupille paraît pâle.', 'Child aged ' + (12 + Math.floor(r() * 12)) + ' months. In a flash photo, one pupil looks pale.');
    else if (kind === 'absent') c.stem = T2('Bébé de ' + (5 + Math.floor(r() * 4)) + ' semaines. Les parents trouvent qu’il suit mal des yeux.', 'Baby aged ' + (5 + Math.floor(r() * 4)) + ' weeks. The parents feel he follows poorly with his eyes.');
    else { c.stem = T2('Enfant de ' + yr + ' ans. Les parents trouvent qu’un œil « part » parfois.', 'Child aged ' + yr + '. The parents think one eye sometimes “wanders”.'); c.gaze[s] = [9, 0]; }
    c.next = { normal: T2('Suite : rien à faire ; refaire le test à chaque visite de suivi.', 'Next: nothing to do; repeat the test at every well-child visit.'), leucocorie: T2('Suite : référer en ophtalmologie dans les 24 h, par appel direct, pour un examen au plus tard dans les 72 h : rétinoblastome à exclure.', 'Next: refer to ophthalmology within 24 h, by direct phone call, for an exam within 72 h at the latest: rule out retinoblastoma.'), absent: T2('Suite : référer en ophtalmologie dans les 24 h, par appel direct, pour un examen au plus tard dans les 72 h : cataracte congénitale ?', 'Next: refer to ophthalmology within 24 h, by direct phone call, for an exam within 72 h at the latest: congenital cataract?'), asymetrique: T2('Suite : référer en ophtalmologie cette semaine : strabisme ou anisométropie, risque d’amblyopie.', 'Next: refer to ophthalmology this week: strabismus or anisometropia, risk of amblyopia.') }[kind];
    return c;
  }
  function need() {
    if (W.OPH && OPH.simYeux && OPH.simYeux.engine) return Promise.resolve();
    var ent = W.Lazy && Lazy.manifest && (Lazy.manifest.sims || []).filter(function (x) { return x.id === 'pupilles'; })[0];
    return ent ? Lazy.loadSim(ent).then(function () { if (!(W.OPH && OPH.simYeux && OPH.simYeux.engine)) throw new Error('engine'); }) : Promise.reject(new Error('engine'));
  }
  function mount(el, opt) {
    if (el.__syStop) { try { el.__syStop(); } catch (e) { } }   // one simulator per element
    var alive = true, stop = null;
    el.innerHTML = '<p class="small muted" role="status">' + E(S('load', 'Chargement du simulateur…', 'Loading the simulator…')) + '</p>';
    need().then(function () { if (alive) stop = run(el, opt || {}); }, function () { if (alive) el.innerHTML = '<div class="callout amber small">' + E(S('fail', 'Ce simulateur n’a pas pu démarrer ici.', 'This simulator could not start here.')) + '</div>'; });
    return (el.__syStop = function () { alive = false; if (stop) stop(); el.__syStop = null; });
  }
  function run(el, opt) {
    var G = OPH.simYeux.engine, uid = G.nextUid(), compact = !!opt.compact, c, code, F, st, ans = {}, answered = false, revealed = false, tally = { ok: 0, n: 0 }, tech = {};
    function build(cd) {
      code = cd; var r = U.rng(U.hash('syr|' + cd)), id = cd[0] === 'k' ? cd.slice(1) : (function () { var tot = 0, i, x; IDS.forEach(function (k) { tot += WTS[k]; }); x = r() * tot; for (i = 0; i < IDS.length; i++) { x -= WTS[IDS[i]]; if (x <= 0) return IDS[i]; } return 'normal'; })();
      if (IDS.indexOf(id) < 0) id = 'normal';
      c = caseOf(id, r); st = { dark: false, dist: 30, aim: 0 }; ans = {}; answered = false; revealed = false; tech = { dark: false, far: false };
      if (F) { F.ann.innerHTML = ''; F.svg.setAttribute('class', 'sy-face iris-' + c.iris); }
    }
    function fill(i) {
      var k = c.kind, ab = c.side === i;
      if (ab && k === 'leucocorie') return 'w'; if (ab && k === 'absent') return 'd'; if (ab && k === 'asymetrique') return 'b'; return 'r';
    }
    function inBeam(i) { return st.dist !== 30 || st.aim === i; }
    function paint() {
      var d = st.dark ? 6.2 : 3.2, s = { eyes: [0, 1].map(function (i) { return { h: c.gaze[i][0], v: c.gaze[i][1], d: d, u1: 4.3, u2: 5.3 }; }), night: st.dark ? 0.72 : 0, lamp: null, lit: -1, occ: null, covered: -1, refl: null };
      G.drawFace(F, s);
      var hole = F.svg.querySelector('[data-hole]'), cx = st.dist === 30 ? (st.aim ? G.EYE_X : -G.EYE_X) : 0;
      hole.setAttribute('cx', cx.toFixed(1)); hole.setAttribute('rx', st.dist === 30 ? '13' : st.dist === 100 ? '52' : '62'); hole.setAttribute('ry', st.dist === 30 ? '11' : '24'); hole.setAttribute('visibility', st.dark ? 'visible' : 'hidden');
      for (var i = 0; i < 2; i++) {
        var on = inBeam(i), p = F.eyes[i].pup, f = fill(i);
        p.style.fill = on ? 'url(#syr-' + f + uid + ')' : ''; p.style.opacity = on ? (st.dist === 300 ? 0.6 : st.dark ? 1 : 0.55) : '';
        var rf = F.eyes[i].refl; rf.setAttribute('visibility', on ? 'visible' : 'hidden');
        if (on) { var q = G.reflexAt({ h: c.gaze[i][0], v: c.gaze[i][1] }, 'hirsch'); rf.setAttribute('transform', 'translate(' + q.x.toFixed(2) + ' ' + q.y.toFixed(2) + ')'); }
      }
      var say = U.$('[data-say]', el); if (say) say.textContent = !st.dark ? S('h.lit', 'Salle éclairée : petites pupilles, reflets difficiles à comparer.', 'Lit room: small pupils, reflexes hard to compare.') : st.dist === 30 ? S('h.30', 'À 30 cm, un seul œil dans le faisceau.', 'At 30 cm, only one eye is in the beam.') : st.dist === 100 ? S('h.100', 'À 1 m : les deux pupilles dans le même faisceau.', 'At 1 m: both pupils in the same beam.') : S('h.300', 'À 3 m : reflets petits et pâles.', 'At 3 m: small, faint reflexes.');
    }
    function tools() {
      var b = function (a, l, on) { return '<button type="button" data-a="' + a + '" aria-pressed="' + !!on + '">' + E(l) + '</button>'; };
      var h = '<div class="seg sy-seg" role="group" aria-label="' + E(S('t.room', 'Salle', 'Room')) + '">' + b('lit', S('t.lit', 'Éclairée', 'Lit'), !st.dark) + b('dark', S('t.dark', 'Sombre', 'Dim'), st.dark) + '</div>' +
        '<div class="seg sy-seg" role="group" aria-label="' + E(S('t.dist', 'Distance', 'Distance')) + '">' + b('d30', '30 cm', st.dist === 30) + b('d100', '1 m', st.dist === 100) + b('d300', '3 m', st.dist === 300) + '</div>';
      if (compact) h += '<button type="button" class="btn sm sy-reveal" data-a="reveal">' + E(S('t.rev', 'Voir le signe', 'Show the sign')) + '</button>';
      U.$('[data-tools]', el).innerHTML = h;
    }
    var FIELDS = function () { return [{ k: 'r', l: S('q.r', 'Reflets', 'Reflexes'), o: [['normal', S('o.n', 'Normaux', 'Normal')], ['asym', S('o.a', 'Asymétriques', 'Unequal')], ['absent', S('o.d', 'Absent, terne', 'Absent, dull')], ['blanc', S('o.w', 'Blanc', 'White')]] }, { k: 'eye', l: S('q.eye', 'Œil anormal', 'Abnormal eye'), o: [['0', 'OD'], ['1', lang() === 'en' ? 'OS' : 'OG']], off: !ans.r || ans.r === 'normal' }]; };
    function truth() { return { r: { normal: 'normal', leucocorie: 'blanc', absent: 'absent', asymetrique: 'asym' }[c.kind], eye: c.side >= 0 ? String(c.side) : null }; }
    function right() { var t = truth(); return ans.r === t.r && (t.r === 'normal' || ans.eye === t.eye); }
    function note(a) { var n = { normal: S('n.n', 'Reflets rouges normaux et symétriques', 'Normal, symmetric red reflexes'), asym: S('n.a', 'Reflets asymétriques', 'Unequal reflexes'), absent: S('n.d', 'Reflet absent ou terne', 'Absent or dull reflex'), blanc: S('n.w', 'Reflet blanc (leucocorie)', 'White reflex (leukocoria)') }[a.r] || '?'; return a.r === 'normal' || !a.r ? n : n + ' ' + (a.eye === '0' ? 'OD' : lang() === 'en' ? 'OS' : 'OG'); }
    function sign() {
      var sd = c.side ? T2('gauche', 'left') : T2('droit', 'right');
      if (c.kind === 'normal') return T2('Deux reflets rouge orangé, égaux et symétriques, et les reflets cornéens centrés.', 'Two equal, symmetric red-orange reflexes, with centred corneal reflexes.');
      if (c.kind === 'leucocorie') return T2('Reflet blanc dans l’œil ' + sd.fr + ' : leucocorie.', 'White reflex in the ' + sd.en + ' eye: leukocoria.');
      if (c.kind === 'absent') return T2('Reflet sombre et terne dans l’œil ' + sd.fr + ' : un obstacle (cataracte, sang) bloque la lumière.', 'Dark, dull reflex in the ' + sd.en + ' eye: something (cataract, blood) blocks the light.');
      return T2('Reflet plus clair dans l’œil ' + sd.fr + ', dont le reflet cornéen est décalé : l’œil dévié (ou le plus amétrope) a le reflet le plus clair.', 'Brighter reflex in the ' + sd.en + ' eye, whose corneal reflex is off-centre: the deviated (or more ametropic) eye has the brighter reflex.');
    }
    function showSign() {
      revealed = true; st.dark = true; st.dist = 100; paint(); tools(); F.ann.innerHTML = '';
      var tg = c.side >= 0 ? [c.side] : [0, 1];
      tg.forEach(function (i) { var p = G.toScreen(i, G.irisAt({ h: c.gaze[i][0], v: c.gaze[i][1] })); G.annLoop(F, p.x, p.y, 6.6, 6, 11 + i); });
      if (c.side >= 0) G.annTag(F, c.side ? G.EYE_X - 16.5 : -G.EYE_X + 16.5, -10.6, { leucocorie: S('tag.w', 'blanc !', 'white!'), absent: S('tag.d', 'terne !', 'dull!'), asymetrique: S('tag.b', 'plus clair', 'brighter') }[c.kind]);
      var cap = U.$('[data-signcap]', el); if (cap) { cap.hidden = false; cap.textContent = P(sign()); }
    }
    function card() {
      var x = U.$('[data-case]', el); if (!x) return;
      var h = '<div class="run-head"><span class="eyebrow">' + E(S('case', 'Cas · reflet rouge', 'Case · red reflex')) + '</span>' + (tally.n ? '<span class="tag plain mono">' + tally.ok + ' / ' + tally.n + '</span>' : '') + '</div><p class="sy-stem">' + E(P(c.stem)) + '</p>';
      if (!answered) h += '<div class="sy-form" role="group" aria-label="' + E(S('q.aria', 'Ta conclusion', 'Your conclusion')) + '">' + FIELDS().map(function (f) { return '<div class="sy-frow' + (f.off ? ' off' : '') + '"><span class="sy-fk">' + E(f.l) + '</span><div class="seg sy-seg" role="group" aria-label="' + E(f.l) + '">' + f.o.map(function (o) { return '<button type="button" data-f="' + f.k + '" data-v="' + o[0] + '" aria-pressed="' + (ans[f.k] === o[0]) + '"' + (f.off ? ' disabled' : '') + '>' + E(o[1]) + '</button>'; }).join('') + '</div></div>'; }).join('') +
        '<button type="button" class="btn primary sy-go" data-a="check"' + (ans.r && (ans.r === 'normal' || ans.eye) ? '' : ' disabled') + '>' + E(S('q.check', 'Comparer à la note attendue', 'Compare with the expected note')) + '</button></div>';
      else {
        var ok = right(), tag = function (on, t) { return '<span class="tag plain' + (on ? ' ok' : '') + '">' + E((on ? '✓ ' : '○ ') + t) + '</span>'; };
        h += '<div class="feedback ' + (ok ? 'ok' : 'bad') + '" role="status"><div class="verdict">' + E(ok ? S('v.ok', 'Bien vu !', 'Nice catch!') : S('v.no', 'Pas tout à fait', 'Not quite')) + '</div><p class="small sy-notes"><span>' + E(S('v.mine', 'Ta note :', 'Your note:')) + ' <b>' + E(note(ans)) + '</b></span><span>' + E(S('v.exp', 'Note attendue :', 'Expected note:')) + ' <b>' + E(note(truth())) + '</b></span></p></div>' +
          '<div class="callout sy-rev"><div class="eyebrow">' + E(S('v.sign', 'Signe décisif', 'Decisive sign')) + '</div><p>' + E(P(sign())) + '</p><p class="small">' + E(P(c.next)) + '</p></div>' +
          '<p class="small sy-gest">' + E(S('v.gest', 'Tes gestes :', 'Your moves:')) + ' ' + tag(tech.dark, S('k.dark', 'salle sombre', 'dim room')) + ' ' + tag(tech.far, S('k.far', 'à environ 1 m, les deux yeux ensemble', 'at about 1 m, both eyes together')) + '</p>' +
          '<div class="sy-end"><button type="button" class="btn primary" data-a="next">' + E(S('v.next', 'Cas suivant', 'Next case')) + '</button><a class="btn sm" href="#sim-reflet?c=' + code + '">' + E(S('v.link', 'Lien de ce cas', 'Link to this case')) + '</a></div>';
      }
      x.innerHTML = h;
    }
    function onClick(ev) {
      var b = ev.target.closest('button'); if (!b || !el.contains(b)) return; var a = b.getAttribute('data-a');
      if (b.hasAttribute('data-f')) { if (answered) return; ans[b.getAttribute('data-f')] = b.getAttribute('data-v'); if (ans.r === 'normal') delete ans.eye; card(); return; }
      if (a === 'check') { if (!(ans.r && (ans.r === 'normal' || ans.eye))) return; answered = true; var ok = right(); tally.n++; if (ok) tally.ok++; try { if (W.Store && Store.p) { (Store.p.inv = Store.p.inv || {})['sy-reflet-' + c.id] = { ok: ok ? 1 : 0, t: Date.now() }; Store.touch(); } } catch (e) { } showSign(); card(); var nb = U.$('[data-a="next"]', el); if (nb) nb.focus({ preventScroll: true }); return; }
      if (a === 'next') { build('r' + (1 + Math.floor(Math.random() * 4094)).toString(16)); var cp = U.$('[data-signcap]', el); if (cp) cp.hidden = true; paint(); tools(); card(); return; }
      if (a === 'reveal') { if (revealed) { revealed = false; F.ann.innerHTML = ''; var cq = U.$('[data-signcap]', el); if (cq) cq.hidden = true; } else showSign(); return; }
      if (a === 'lit' || a === 'dark') { st.dark = a === 'dark'; if (st.dark) tech.dark = true; }
      else if (a === 'd30' || a === 'd100' || a === 'd300') { st.dist = +a.slice(1); if (st.dist === 100 && st.dark) tech.far = true; }
      else return;
      if (st.dist === 100 && st.dark) tech.far = true;
      if (!revealed) F.ann.innerHTML = '';
      paint(); tools();
    }
    function onDown(ev) { var p = G.svgPt(F.svg, ev); if (!p) return; var i = G.eyeAtX(p.x); if (i >= 0 && st.dist === 30) { st.aim = i; paint(); } }
    try {
      var q0 = /[?&]c=(r[0-9a-f]{1,4})/.exec(location.hash || '');
      build(opt.cas ? 'k' + opt.cas : (!compact && q0) ? q0[1] : 'r' + (1 + Math.floor(Math.random() * 4094)).toString(16));
      el.classList.add('sy', 'sy-reflet'); if (compact) el.classList.add('sy-compact');
      el.innerHTML = '<div class="sy-main"><figure class="sy-stage"><div class="sy-face-wrap" data-stage tabindex="0" role="application" aria-label="' + E(S('st', 'Visage de l’enfant vu à travers l’ophtalmoscope. À 30 cm, touche un œil pour viser.', 'The child’s face seen through the ophthalmoscope. At 30 cm, tap an eye to aim.')) + '">' + G.faceSVG(uid) + '</div>' +
        '<figcaption class="small"><span data-say></span><span class="sy-sim">' + E(S('simu', 'Simulation', 'Simulation')) + '</span></figcaption></figure><div class="sy-tools" data-tools></div>' + (compact ? '<p class="sy-signcap small" data-signcap hidden></p>' : '') + '</div>' + (compact ? '' : '<section class="card sy-case" data-case aria-live="polite"></section>');
      F = G.bindFace(el); F.svg.setAttribute('class', 'sy-face iris-' + c.iris);
      F.svg.querySelector('defs').insertAdjacentHTML('beforeend', [['r', 'syr-r1', 'syr-r2', 'syr-r3'], ['b', 'syr-b1', 'syr-b2', 'syr-b3'], ['w', 'syr-w1', 'syr-w2', 'syr-w3'], ['d', 'syr-d1', 'syr-d2', 'syr-d3']].map(function (g) { return '<radialGradient id="syr-' + g[0] + uid + '"><stop offset="0" class="' + g[1] + '"/><stop offset=".55" class="' + g[2] + '"/><stop offset="1" class="' + g[3] + '"/></radialGradient>'; }).join(''));
      U.$('[data-stage]', el).addEventListener('pointerdown', onDown); el.addEventListener('click', onClick);
      paint(); tools(); card();
      W.__syr = { el: el, ready: true, kase: function () { return c; }, truth: truth, right: right, state: function () { return st; } };
    } catch (e) { try { console.error('sim-reflet', e); } catch (x) { } el.innerHTML = '<div class="callout amber small">' + E(S('fail', 'Ce simulateur n’a pas pu démarrer ici.', 'This simulator could not start here.')) + '</div>'; }
    return function () { el.removeEventListener('click', onClick); if (W.__syr && W.__syr.el === el) W.__syr = null; };
  }
  var OPHG = W.OPH = W.OPH || {};
  OPHG.sims = OPHG.sims || [];
  if (!OPHG.sims.some(function (x) { return x.id === META.id; })) OPHG.sims.push({ id: META.id, route: META.route, module: META.module, fiches: META.fiches, title: META.title, blurb: META.blurb, minutes: META.minutes, order: META.order, mount: function (el, o) { o = o || {}; return mount(el, { cas: o.cas, compact: o.compact }); } });
  if (typeof Views !== 'undefined') Views[META.route] = {
    get title() { return P(META.title); },
    render: function () { var cr = typeof W.crumbs === 'function' ? W.crumbs([[S('labo', 'Le Labo', 'The Lab'), 'labo'], [P(META.title), null]]) : ''; return '<div class="page sy-page">' + cr + '<div class="phead"><div class="eyebrow">' + E(S('eyebrow', 'Le Labo · simulateur', 'The Lab · simulator')) + '</div><h1>' + E(P(META.title)) + '</h1><p class="muted sy-lead">' + E(S('lead', 'Éteins, recule, compare les deux reflets, puis écris ta conclusion.', 'Dim the room, step back, compare both reflexes, then write your conclusion.')) + '</p></div><div data-syr></div></div>'; },
    after: function (host) { var x = U.$('[data-syr]', host); return x ? mount(x, {}) : null; }
  };
  OPHG.simReflet = { mount: mount, keys: KEYS, ids: IDS };
})();
