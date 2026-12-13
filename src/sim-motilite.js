/* ===== Le Labo · les 9 positions du regard (motilité), route #sim-motilite — fichier séparé, moteur de src/sim-yeux.js =====
   Le patient suit la lampe : l’œil sain fixe, l’œil atteint reçoit la même commande (Hering) mais ses limites mécaniques ou
   paralytiques le retiennent. Reflets cornéens relatifs à la lampe (1 mm ≈ 15 Δ, comme le Hirschberg).
   Vérité de terrain : docs/sims/VERITE-YEUX.md § M ; fiches n-paralysies, o-orbitopathie-thyroidienne, u-fracture-orbite. */
(function () {
  'use strict';
  var W = typeof window !== 'undefined' ? window : globalThis;
  if (W.__symLoaded) return;
  W.__symLoaded = true;
  function lang() { return (W.I18N && W.I18N.lang) || 'fr'; }
  function S(fr, en) { return lang() === 'en' ? en : fr; }
  function P(v) { return v == null ? '' : typeof v === 'string' ? v : (v[lang()] || v.fr); }
  function T2(fr, en) { return { fr: fr, en: en }; }
  function E(s) { return U.esc(s); }
  function clamp(v, a, b) { return Math.max(a, Math.min(b, v)); }
  var META = { id: 'motilite', route: 'sim-motilite', module: 'F', fiches: ['n-paralysies', 'o-orbitopathie-thyroidienne', 'u-fracture-orbite'], minutes: 4, order: 23,
    title: T2('Les 9 positions du regard', 'The 9 positions of gaze'), blurb: T2('Promène la lampe, regarde quel œil ne suit pas : III, IV, VI, thyroïde ou plancher ?', 'Move the light, see which eye lags: CN III, IV, VI, thyroid or orbital floor?') };
  var IDS = ['normal', 'vi-od', 'vi-og', 'iv-od', 'iv-og', 'iii-od', 'iii-og', 'thyroide-od', 'thyroide-og', 'plancher-od', 'plancher-og'];
  var WTS = { normal: 1.2 };
  var TXD = 28, TYD = 22;   // degrees of the 9 positions (horizontal, vertical)
  function sideOf(id) { return /-og$/.test(id) ? 1 : /-od$/.test(id) ? 0 : -1; }
  /* local gaze of the affected eye (h + = adduction, v + = up) for a target seen at local (th, tv) */
  function paretic(kind, th, tv) {
    var add = clamp(th / 30, 0, 1), down = clamp(-tv / 25, 0, 1);
    if (kind === 'vi') return [Math.max(th, -2) + 6 * (1 - add), tv];
    if (kind === 'iv') return [th, tv + 3 + 4 * add + 4 * add * down];
    if (kind === 'iii') return [Math.min(th, -12), clamp(tv, -16, -7)];
    if (kind === 'thyroide') return [th, Math.min(tv, 3) - (tv > -10 ? 1.5 : 0)];
    if (kind === 'plancher') return [th, clamp(tv, -8, 4)];
    return [th, tv];
  }
  function caseOf(id, r) {
    var s = sideOf(id), kind = id.replace(/-o[dg]$/, ''), sw = s ? T2('gauche', 'left') : T2('droit', 'right'), swf = s ? T2('gauche', 'left') : T2('droite', 'right'), A;
    var c = { id: id, kind: kind, side: s, iris: ['brown', 'blue', 'green', 'brown'][Math.floor(r() * 4)], u1: [4.3, 4.3], d: [3.6, 3.6] };
    var ag = function (a, b) { return a + Math.floor(r() * (b - a + 1)); };
    if (kind === 'normal') { A = ag(25, 60); c.stem = T2(A + ' ans. Bilan après un étourdissement bref. Aucune vision double.', 'Age ' + A + '. Check-up after brief dizziness. No double vision.'); }
    else if (kind === 'vi') { A = ag(55, 75); c.stem = T2(A + ' ans, diabétique. Vision double horizontale, pire de loin, depuis 2 jours.', 'Age ' + A + ', diabetic. Horizontal double vision, worse at distance, for 2 days.'); }
    else if (kind === 'iv') { A = ag(18, 50); c.stem = T2(A + ' ans. Vision double verticale depuis une chute à vélo avec choc à la tête.', 'Age ' + A + '. Vertical double vision since a bike fall with a head knock.'); }
    else if (kind === 'iii') { A = ag(42, 70); c.stem = T2(A + ' ans. Céphalée brutale. Vision double, paupière ' + swf.fr + ' tombée.', 'Age ' + A + '. Sudden headache. Double vision, ' + swf.en + ' lid drooping.'); c.u1[s] = -1.6; c.d[s] = 7; }
    else if (kind === 'thyroide') { A = ag(35, 60); c.stem = T2('Femme de ' + A + ' ans, hyperthyroïdie. Vision double quand elle regarde en haut.', 'Woman aged ' + A + ', hyperthyroidism. Double vision when looking up.'); c.u1[s] = 6.7; c.u1[1 - s] = 5.1; }
    else { A = ag(12, 17); c.stem = T2(A + ' ans. Coup de poing sur l’œil hier. Vision double vers le haut, nausées.', 'Age ' + A + '. Punched in the eye yesterday. Double vision looking up, nausea.'); }
    c.next = { normal: T2('Suite : rien à faire pour la motilité.', 'Next: nothing to do for eye movements.'), vi: T2('Suite : VI isolé chez un patient vasculaire : ophtalmologie dans les 24 h ; immédiatement si céphalée, œdème papillaire ou autre nerf atteint.', 'Next: isolated sixth nerve palsy in a vascular patient: ophthalmology within 24 h; immediately if headache, papilledema or another nerve involved.'), iv: T2('Suite : souvent après un traumatisme crânien : ophtalmologie dans les 24 h.', 'Next: often after head trauma: ophthalmology within 24 h.'), iii: T2('Suite : III avec pupille atteinte : à l’urgence immédiatement, angio-TDM (anévrisme).', 'Next: third nerve palsy involving the pupil: emergency department immediately, CT angiography (aneurysm).'), thyroide: T2('Suite : diplopie récente : ophtalmologie cette semaine ; immédiatement si l’acuité, les couleurs ou les pupilles (DPAR) changent.', 'Next: recent diplopia: ophthalmology this week; immediately if acuity, colour vision or the pupils (RAPD) change.'), plancher: T2('Suite : incarcération : immédiatement (TDM des orbites, chirurgie urgente), surtout chez l’enfant (nausées, pouls lent).', 'Next: entrapment: immediately (orbital CT, urgent surgery), especially in children (nausea, slow pulse).') }[kind];
    c.best = { normal: [1, 1], vi: [s ? 1 : -1, 0], iv: [s ? -1 : 1, -1], iii: [s ? -1 : 1, 0], thyroide: [0, 1], plancher: [0, 1] }[kind];   // decisive target (screen tx, ty)
    c.sign = { normal: T2('Les deux yeux suivent la lampe dans les 9 positions ; reflets centrés partout.', 'Both eyes follow the light in all 9 positions; centred reflexes everywhere.'),
      vi: T2('Regard vers la ' + (s ? 'gauche' : 'droite') + ' : l’œil ' + sw.fr + ' ne dépasse pas la ligne médiane. Abduction limitée, ésotropie qui augmente de ce côté : VI ' + sw.fr + '.', 'Gaze to the ' + sw.en + ': the ' + sw.en + ' eye does not pass the midline. Limited abduction, esotropia growing on that side: ' + sw.en + ' sixth nerve palsy.'),
      iv: T2('L’œil ' + sw.fr + ' est plus haut, surtout en regard en bas et vers le nez (regard vers l’autre côté) et tête inclinée vers l’épaule ' + (s ? 'gauche' : 'droite') + ' : IV ' + sw.fr + '.', 'The ' + sw.en + ' eye sits higher, most of all looking down and toward the nose (gaze to the other side) and with the head tilted to the ' + sw.en + ' shoulder: ' + sw.en + ' fourth nerve palsy.'),
      iii: T2('Ptosis, œil en bas et en dehors. Il ne rentre pas, ne monte pas, descend mal, mais s’écarte normalement (VI intact) : III ' + sw.fr + ', pupille dilatée.', 'Ptosis, eye down and out. It does not adduct or elevate and depresses poorly, but abducts normally (CN VI intact): ' + sw.en + ' third nerve palsy, dilated pupil.'),
      thyroide: T2('L’œil ' + sw.fr + ' ne monte pas : le droit inférieur, épaissi, le retient. Paupière supérieure rétractée : orbitopathie thyroïdienne.', 'The ' + sw.en + ' eye does not elevate: the thickened inferior rectus holds it back. Retracted upper lid: thyroid eye disease.'),
      plancher: T2('Après le coup, l’œil ' + sw.fr + ' ne monte pas et descend mal : droit inférieur incarcéré dans une fracture du plancher.', 'After the blow, the ' + sw.en + ' eye does not elevate and depresses poorly: inferior rectus trapped in an orbital floor fracture.') }[kind];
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
    el.innerHTML = '<p class="small muted" role="status">' + E(S('Chargement du simulateur…', 'Loading the simulator…')) + '</p>';
    need().then(function () { if (alive) stop = run(el, opt || {}); }, function () { if (alive) el.innerHTML = '<div class="callout amber small">' + E(S('Ce simulateur n’a pas pu démarrer ici.', 'This simulator could not start here.')) + '</div>'; });
    return (el.__syStop = function () { alive = false; if (stop) stop(); el.__syStop = null; });
  }
  function run(el, opt) {
    var G = OPH.simYeux.engine, uid = G.nextUid(), compact = !!opt.compact, c, code, F, t = { x: 0, y: 0 }, lift = false, tilt = 0, ans = {}, answered = false, revealed = false, seen = {}, tally = { ok: 0, n: 0 }, drag = false;
    function build(cd) {
      code = cd; var r = U.rng(U.hash('sym|' + cd)), id = cd[0] === 'k' ? cd.slice(1) : (function () { var tot = 0, i, x; IDS.forEach(function (k) { tot += WTS[k] || 1; }); x = r() * tot; for (i = 0; i < IDS.length; i++) { x -= WTS[IDS[i]] || 1; if (x <= 0) return IDS[i]; } return 'normal'; })();
      if (IDS.indexOf(id) < 0) id = 'normal';
      c = caseOf(id, r); t = { x: 0, y: 0 }; lift = false; tilt = 0; ans = {}; answered = false; revealed = false; seen = { '0,0': 1 };
      if (F) { F.ann.innerHTML = ''; F.svg.setAttribute('class', 'sy-face iris-' + c.iris); }
    }
    function gazeOf(i) {   // local [h, v] of eye i for the current target
      var th = t.x * TXD * G.nasal(i), tv = t.y * TYD;
      if (c.side !== i) return [th, tv];
      var g = paretic(c.kind, th, tv), ts = tilt === 0 ? 0 : (tilt < 0 ? 0 : 1) === c.side ? 1 : -1;   // Bielschowsky: a fourth nerve hypertropia grows with the head tilted to the affected side
      if (c.kind === 'iv' && ts) g = [g[0], g[1] + (ts > 0 ? 5 : -2)];
      return g;
    }
    function paint() {
      var eyes = [0, 1].map(function (i) { var g = gazeOf(i); return { h: g[0], v: g[1], d: c.d[i], u1: lift ? Math.max(c.u1[i], 4.4) : c.u1[i], u2: 5.3 }; });
      G.drawFace(F, { eyes: eyes, night: 0, lamp: null, lit: -1, occ: null, covered: -1, refl: null });
      for (var i = 0; i < 2; i++) {   // corneal reflex of the light the patient follows: centred on an eye that looks at it
        var g = gazeOf(i), th = t.x * TXD * G.nasal(i), tv = t.y * TYD, ci = G.irisAt({ h: g[0], v: g[1] }), rf = F.eyes[i].refl;
        rf.setAttribute('visibility', 'visible'); rf.setAttribute('transform', 'translate(' + (ci.x - (g[0] - th) / G.HIRSCH + 0.5).toFixed(2) + ' ' + (ci.y + (g[1] - tv) / G.HIRSCH).toFixed(2) + ')');
      }
      var tw = U.$('[data-tiltg]', F.svg); if (tw) tw.setAttribute('transform', tilt ? 'rotate(' + (tilt < 0 ? -12 : 12) + ' 0 4)' : '');
      var tg = U.$('[data-tgt]', F.svg); if (tg) tg.setAttribute('transform', 'translate(' + (t.x * 45).toFixed(1) + ' ' + (-t.y * 12.5).toFixed(1) + ')');
      U.$$('[data-pos]', el).forEach(function (b) { var p = b.getAttribute('data-pos').split(','); b.setAttribute('aria-pressed', String(+p[0] === Math.round(t.x) && +p[1] === Math.round(t.y) && Math.abs(t.x - Math.round(t.x)) < 0.05 && Math.abs(t.y - Math.round(t.y)) < 0.05)); });
    }
    function setT(x, y) { t.x = clamp(x, -1, 1); t.y = clamp(y, -1, 1); var k = Math.round(t.x) + ',' + Math.round(t.y); if (Math.abs(t.x - Math.round(t.x)) < 0.25 && Math.abs(t.y - Math.round(t.y)) < 0.25) seen[k] = 1; if (!revealed) F.ann.innerHTML = ''; paint(); }
    function grid() {
      var h = '<div class="sym-grid" role="group" aria-label="' + E(S('Les 9 positions du regard', 'The 9 positions of gaze')) + '">', ar = { '-1,1': '↖', '0,1': '↑', '1,1': '↗', '-1,0': '←', '0,0': '•', '1,0': '→', '-1,-1': '↙', '0,-1': '↓', '1,-1': '↘' };
      [1, 0, -1].forEach(function (y) { [-1, 0, 1].forEach(function (x) { var k = x + ',' + y; h += '<button type="button" class="btn sm" data-pos="' + k + '" aria-label="' + E(posName(x, y)) + '">' + ar[k] + '</button>'; }); });
      return h + '</div>';
    }
    function posName(x, y) {   // examiner's view: screen left = patient's right
      var v = y > 0 ? S('en haut', 'up') : y < 0 ? S('en bas', 'down') : '', hz = x < 0 ? S('à droite du patient', 'to the patient’s right') : x > 0 ? S('à gauche du patient', 'to the patient’s left') : '';
      return (x === 0 && y === 0) ? S('Position primaire', 'Primary position') : S('Regard ', 'Gaze ') + [v, hz].filter(Boolean).join(S(' et ', ' and '));
    }
    function tools() {
      var h = grid() + '<div class="sym-side"><p class="small muted">' + E(S('Glisse la lampe : le patient la suit.', 'Drag the light: the patient follows it.')) + '</p><div class="seg sy-seg" role="group" aria-label="' + E(S('Inclinaison de la tête (Bielschowsky)', 'Head tilt (Bielschowsky)')) + '"><button type="button" data-a="tiltR" aria-pressed="' + (tilt < 0) + '">' + E(S('Tête à D', 'Tilt R')) + '</button><button type="button" data-a="tiltL" aria-pressed="' + (tilt > 0) + '">' + E(S('Tête à G', 'Tilt L')) + '</button></div><button type="button" class="btn sm" data-a="lift" aria-pressed="' + lift + '">' + E(S('Paupières levées', 'Lids lifted')) + '</button>' + (compact ? '<button type="button" class="btn sm sy-reveal" data-a="reveal">' + E(S('Voir le signe', 'Show the sign')) + '</button>' : '') + '</div>';
      U.$('[data-tools]', el).innerHTML = h;
    }
    var FIELDS = function () { return [{ k: 'a', l: S('Atteinte', 'Problem'), o: [['normal', S('Normale', 'Normal')], ['iii', 'III'], ['iv', 'IV'], ['vi', 'VI'], ['thyroide', S('Thyroïde', 'Thyroid')], ['plancher', S('Plancher', 'Floor')]] }, { k: 'eye', l: S('Œil atteint', 'Affected eye'), o: [['0', 'OD'], ['1', lang() === 'en' ? 'OS' : 'OG']], off: !ans.a || ans.a === 'normal' }]; };
    function truth() { return { a: c.kind, eye: c.side >= 0 ? String(c.side) : null }; }
    function right() { return ans.a === c.kind && (c.kind === 'normal' || ans.eye === String(c.side)); }
    function note(a) { var n = { normal: S('Motilité normale', 'Normal eye movements'), iii: S('Paralysie du III', 'Third nerve palsy'), iv: S('Paralysie du IV', 'Fourth nerve palsy'), vi: S('Paralysie du VI', 'Sixth nerve palsy'), thyroide: S('Restriction thyroïdienne (droit inférieur)', 'Thyroid restriction (inferior rectus)'), plancher: S('Incarcération, fracture du plancher', 'Entrapment, orbital floor fracture') }[a.a] || '?'; return !a.a || a.a === 'normal' ? n : n + ' ' + (a.eye === '0' ? 'OD' : lang() === 'en' ? 'OS' : 'OG'); }
    function showSign() {
      revealed = true; lift = true; tilt = 0; F.ann.innerHTML = ''; setT(c.best[0], c.best[1]); tools();
      if (c.side >= 0) {
        var gi = gazeOf(c.side), p = G.toScreen(c.side, G.irisAt({ h: gi[0], v: gi[1] })), want = G.toScreen(c.side, G.irisAt({ h: t.x * TXD * G.nasal(c.side), v: t.y * TYD }));
        G.annLoop(F, p.x, p.y, 8.6, 7.6, 21);
        if (Math.abs(want.x - p.x) + Math.abs(want.y - p.y) > 0.8) G.annArrow(F, p.x, p.y, p.x + (want.x - p.x) * 2.2, p.y + (want.y - p.y) * 2.2, true);
      } else [0, 1].forEach(function (i) { var g = gazeOf(i), q = G.toScreen(i, G.irisAt({ h: g[0], v: g[1] })); G.annLoop(F, q.x, q.y, 7.4, 6.6, 23 + i); });
      var cap = U.$('[data-signcap]', el); if (cap) { cap.hidden = false; cap.textContent = P(c.sign); }
    }
    function card() {
      var x = U.$('[data-case]', el); if (!x) return;
      var h = '<div class="run-head"><span class="eyebrow">' + E(S('Cas · motilité', 'Case · eye movements')) + '</span>' + (tally.n ? '<span class="tag plain mono">' + tally.ok + ' / ' + tally.n + '</span>' : '') + '</div><p class="sy-stem">' + E(P(c.stem)) + '</p>';
      if (!answered) h += '<div class="sy-form" role="group" aria-label="' + E(S('Ta conclusion', 'Your conclusion')) + '">' + FIELDS().map(function (f) { return '<div class="sy-frow' + (f.off ? ' off' : '') + '"><span class="sy-fk">' + E(f.l) + '</span><div class="seg sy-seg" role="group" aria-label="' + E(f.l) + '">' + f.o.map(function (o) { return '<button type="button" data-f="' + f.k + '" data-v="' + o[0] + '" aria-pressed="' + (ans[f.k] === o[0]) + '"' + (f.off ? ' disabled' : '') + '>' + E(o[1]) + '</button>'; }).join('') + '</div></div>'; }).join('') +
        '<button type="button" class="btn primary sy-go" data-a="check"' + (ans.a && (ans.a === 'normal' || ans.eye) ? '' : ' disabled') + '>' + E(S('Comparer à la note attendue', 'Compare with the expected note')) + '</button></div>';
      else {
        var ok = right(), n9 = Object.keys(seen).filter(function (k) { return /^-?\d,-?\d$/.test(k); }).length, tag = function (on, tx) { return '<span class="tag plain' + (on ? ' ok' : '') + '">' + E((on ? '✓ ' : '○ ') + tx) + '</span>'; };
        h += '<div class="feedback ' + (ok ? 'ok' : 'bad') + '" role="status"><div class="verdict">' + E(ok ? S('Bien vu !', 'Nice catch!') : S('Pas tout à fait', 'Not quite')) + '</div><p class="small sy-notes"><span>' + E(S('Ta note :', 'Your note:')) + ' <b>' + E(note(ans)) + '</b></span><span>' + E(S('Note attendue :', 'Expected note:')) + ' <b>' + E(note(truth())) + '</b></span></p></div>' +
          '<div class="callout sy-rev"><div class="eyebrow">' + E(S('Signe décisif', 'Decisive sign')) + '</div><p>' + E(P(c.sign)) + '</p><p class="small">' + E(P(c.next)) + '</p></div>' +
          '<p class="small sy-gest">' + E(S('Tes gestes :', 'Your moves:')) + ' ' + tag(n9 >= 9, S('les 9 positions', 'all 9 positions') + ' (' + n9 + ')') + (c.kind === 'iii' ? ' ' + tag(seen.lift, S('paupière soulevée', 'lid lifted')) : '') + (c.kind === 'iv' ? ' ' + tag(seen['tilt-1'] && seen.tilt1, S('tête inclinée des deux côtés', 'head tilted both ways')) : '') + '</p>' +
          '<div class="sy-end"><button type="button" class="btn primary" data-a="next">' + E(S('Cas suivant', 'Next case')) + '</button><a class="btn sm" href="#sim-motilite?c=' + code + '">' + E(S('Lien de ce cas', 'Link to this case')) + '</a></div>';
      }
      x.innerHTML = h;
    }
    function onClick(ev) {
      var b = ev.target.closest('button'); if (!b || !el.contains(b)) return; var a = b.getAttribute('data-a');
      if (b.hasAttribute('data-f')) { if (answered) return; ans[b.getAttribute('data-f')] = b.getAttribute('data-v'); if (ans.a === 'normal') delete ans.eye; card(); return; }
      if (b.hasAttribute('data-pos')) { var p = b.getAttribute('data-pos').split(','); setT(+p[0], +p[1]); return; }
      if (a === 'lift') { lift = !lift; if (lift) seen.lift = 1; paint(); tools(); return; }
      if (a === 'tiltR' || a === 'tiltL') { var tv = a === 'tiltR' ? -1 : 1; tilt = tilt === tv ? 0 : tv; if (tilt) seen['tilt' + tilt] = 1; if (!revealed) F.ann.innerHTML = ''; paint(); tools(); return; }
      if (a === 'check') { if (!(ans.a && (ans.a === 'normal' || ans.eye))) return; answered = true; var ok = right(); tally.n++; if (ok) tally.ok++; try { if (W.Store && Store.p) { (Store.p.inv = Store.p.inv || {})['sy-motilite-' + c.id] = { ok: ok ? 1 : 0, t: Date.now() }; Store.touch(); } } catch (e) { } card(); showSign(); var nb = U.$('[data-a="next"]', el); if (nb) nb.focus({ preventScroll: true }); return; }
      if (a === 'next') { build('m' + (1 + Math.floor(Math.random() * 4094)).toString(16)); var cp = U.$('[data-signcap]', el); if (cp) cp.hidden = true; paint(); tools(); card(); return; }
      if (a === 'reveal') { if (revealed) { revealed = false; F.ann.innerHTML = ''; var cq = U.$('[data-signcap]', el); if (cq) cq.hidden = true; } else showSign(); return; }
    }
    function pt(ev) { var p = G.svgPt(F.svg, ev); if (p) setT(p.x / 45, -p.y / 12.5); }
    function onDown(ev) { drag = true; try { F.svg.setPointerCapture(ev.pointerId); } catch (e) { } pt(ev); ev.preventDefault(); }
    function onMove(ev) { if (drag) { pt(ev); ev.preventDefault(); } }
    function onUp() { drag = false; }
    function onKey(ev) { var k = ev.key, d = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, 1], ArrowDown: [0, -1] }[k]; if (!d) return; ev.preventDefault(); setT(Math.round(t.x) + d[0], Math.round(t.y) + d[1]); }
    try {
      var q0 = /[?&]c=(m[0-9a-f]{1,4})/.exec(location.hash || '');
      build(opt.cas ? 'k' + opt.cas : (!compact && q0) ? q0[1] : 'm' + (1 + Math.floor(Math.random() * 4094)).toString(16));
      el.classList.add('sy', 'sy-motilite'); if (compact) el.classList.add('sy-compact');
      el.innerHTML = '<div class="sy-main"><figure class="sy-stage"><div class="sy-face-wrap" data-stage tabindex="0" role="application" aria-label="' + E(S('Visage du patient qui suit une lampe. Flèches : déplacer la lampe d’une position à l’autre.', 'The patient follows a light. Arrows: move the light between positions.')) + '">' + G.faceSVG(uid) + '</div>' +
        '<figcaption class="small"><span>' + E(S('Vue de l’examinateur : la droite du patient est à gauche.', 'Examiner’s view: the patient’s right is on the left.')) + '</span><span class="sy-sim">' + E(S('Simulation', 'Simulation')) + '</span></figcaption></figure><div class="sy-tools sym-tools" data-tools></div>' + (compact ? '<p class="sy-signcap small" data-signcap hidden></p>' : '') + '</div>' + (compact ? '' : '<section class="card sy-case" data-case aria-live="polite"></section>');
      F = G.bindFace(el); F.svg.setAttribute('class', 'sy-face iris-' + c.iris);
      (function () { var NS = 'http://www.w3.org/2000/svg', g = document.createElementNS(NS, 'g'), bg = document.createElementNS(NS, 'rect'); g.setAttribute('data-tiltg', ''); [['x', -60], ['y', -40], ['width', 120], ['height', 90], ['class', 'sy-skin']].forEach(function (a) { bg.setAttribute(a[0], a[1]); }); Array.prototype.slice.call(F.svg.childNodes).forEach(function (n) { if (n.nodeName !== 'defs') g.appendChild(n); }); F.svg.appendChild(bg); F.svg.appendChild(g); })();
      F.svg.insertAdjacentHTML('beforeend', '<g data-tgt class="sym-tgt"><circle r="2.2" class="sym-tgt-h"/><circle r="1.3" class="sym-tgt-c"/></g>');
      var stg = U.$('[data-stage]', el); stg.addEventListener('pointerdown', onDown); stg.addEventListener('pointermove', onMove); stg.addEventListener('pointerup', onUp); stg.addEventListener('pointercancel', onUp); stg.addEventListener('keydown', onKey);
      el.addEventListener('click', onClick);
      tools(); paint(); card();
      W.__sym = { el: el, ready: true, kase: function () { return c; }, truth: truth, right: right, gaze: gazeOf, setT: setT };
    } catch (e) { try { console.error('sim-motilite', e); } catch (x) { } el.innerHTML = '<div class="callout amber small">' + E(S('Ce simulateur n’a pas pu démarrer ici.', 'This simulator could not start here.')) + '</div>'; }
    return function () { el.removeEventListener('click', onClick); if (W.__sym && W.__sym.el === el) W.__sym = null; };
  }
  var OPHG = W.OPH = W.OPH || {};
  OPHG.sims = OPHG.sims || [];
  if (!OPHG.sims.some(function (x) { return x.id === META.id; })) OPHG.sims.push({ id: META.id, route: META.route, module: META.module, fiches: META.fiches, title: META.title, blurb: META.blurb, minutes: META.minutes, order: META.order, mount: function (el, o) { o = o || {}; return mount(el, { cas: o.cas, compact: o.compact }); } });
  if (typeof Views !== 'undefined') Views[META.route] = {
    get title() { return P(META.title); },
    render: function () { var cr = typeof W.crumbs === 'function' ? W.crumbs([[S('Le Labo', 'The Lab'), 'labo'], [P(META.title), null]]) : ''; return '<div class="page sy-page">' + cr + '<div class="phead"><div class="eyebrow">' + E(S('Le Labo · simulateur', 'The Lab · simulator')) + '</div><h1>' + E(P(META.title)) + '</h1><p class="muted sy-lead">' + E(S('Promène la lampe dans les 9 positions, repère l’œil qui ne suit pas, écris ta conclusion.', 'Move the light through the 9 positions, spot the eye that lags, write your conclusion.')) + '</p></div><div data-sym></div></div>'; },
    after: function (host) { var x = U.$('[data-sym]', host); return x ? mount(x, {}) : null; }
  };
  OPHG.simMotilite = { mount: mount, ids: IDS, paretic: paretic };
})();
