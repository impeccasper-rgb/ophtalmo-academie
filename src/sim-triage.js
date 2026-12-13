/* ===== « Une garde aux urgences » — triage simulator (module E), route #sim-triage =====
   The patients are the published fiches themselves (all live modules, A to H): their vignette (cat.vignette, ≤ 25 words),
   their first photo (or their drawn key sign) and the referral delay of that vignette ('immediat' | '24h' | 'semaine' | 'suivi'):
   the author's treatment.delai, else the reviewed table TRUTH below. Nothing is written twice: the bank grows with the site.
   8 patients per shift, drawn at random; the learner decides the delay, then reads the reasoned correction and opens the fiche.
   Learner-paced, no timer, no animation that runs by itself. Ground truth and sources: docs/sims/TRIAGE-VERITE.md.
   Loaded on demand (src/labo.js): no DOM access at file level. */
(function () {
  'use strict';
  var W = typeof window !== 'undefined' ? window : globalThis;
  W.OPH = W.OPH || {}; W.OPH.sims = W.OPH.sims || [];
  var ROUTE = 'sim-triage', N = 8;
  W.OPH.sims.push({
    id: 'triage', route: ROUTE, module: 'E', fiches: ['u-oeil-rouge', 'u-vision-brutale', 'u-globe-ouvert', 'u-hematome-retrobulbaire', 'u-fracture-orbite', 'u-hyphema'],
    title: { fr: 'Une garde aux urgences', en: 'A night on call' },
    blurb: { fr: 'Huit patients arrivent : décide du délai de référence, puis lis la correction.', en: 'Eight patients arrive: decide how soon they need the ophthalmologist, then read why.' },
    minutes: 6, order: 30
  });

  var S = function (fr, en) { return W.I18N && I18N.lang === 'en' ? en : fr; };
  var LEVELS = ['immediat', '24h', 'semaine', 'suivi'];
  function lab(k) {
    return { immediat: S('Immédiatement', 'Immediately'), '24h': S('Dans les 24 h', 'Within 24 h'), semaine: S('Cette semaine', 'This week'), suivi: S('Suivi régulier', 'Routine follow-up') }[k] || k;
  }
  function sub(k) {
    return { immediat: S('le jour même, souvent la nuit', 'the same day, often tonight'), '24h': S('demain au plus tard', 'tomorrow at the latest'), semaine: S('dans quelques jours', 'within days'), suivi: S('rendez-vous habituel', 'usual appointment') }[k] || '';
  }
  function esc(s) { return W.U && U.esc ? U.esc(s) : String(s == null ? '' : s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function md(s) { return W.U && U.md ? U.md(s) : esc(s); }

  /* ---------- ground truth of each vignette (docs/sims/TRIAGE-VERITE.md) ----------
     The delay must be the one of THIS vignette, not the first delay named in treatment.refer (which often opens with the worst case).
     Priority: the author's explicit treatment.delai, then this reviewed table. A fiche with neither is left out of the shift. */
  var TRUTH = {
    'c-secheresse': 'suivi', 'c-bacterienne': 'immediat', 'c-atypiques': 'immediat', 'c-herpes': '24h', 'c-keratocone': 'semaine', 'c-fuchs': 'semaine',
    'c-greffe': 'immediat', 'c-brulure': 'immediat',
    'g-gpao': 'suivi', 'g-hto': 'suivi', 'g-gpn': 'suivi', 'g-fermeture': 'suivi', 'g-crise': 'immediat', 'g-pigmentaire': 'suivi', 'g-neovasculaire': 'immediat',
    'g-secondaires': 'semaine', 'g-postop': 'immediat',
    'r-decollement': 'immediat', 'r-oacr': 'immediat', 'r-ovr': 'semaine', 'r-dmla': 'semaine', 'r-hta': 'immediat', 'r-dpv': '24h', 'r-endophtalmie': 'immediat',
    'p-leucocorie': '24h', 'p-strabisme': 'semaine', 'p-amblyopie': 'semaine', 'p-rop': 'semaine', 'p-conjonctivite-nn': 'immediat',
    'o-cellulite': 'immediat', 'o-chalazion': 'suivi'
  };
  /* first gesture, for the module E vignettes written by hand (optional second question, after the delay) */
  var GESTE = {
    'u-oeil-rouge': { fr: ['Retirer la lentille et la garder pour la culture', 'Goutte anesthésiante pour la nuit', 'Corticoïde topique pour calmer l’œil'], en: ['Remove the lens and keep it for culture', 'Anaesthetic drops for the night', 'Topical corticosteroid to calm the eye'],
      why: { fr: 'Kératite sur lentille : lentille et étui pour la culture ; anesthésiant et corticoïde aggravent l’infection.', en: 'Contact lens keratitis: lens and case for culture; anaesthetic and steroid drops worsen the infection.' } },
    'u-vision-brutale': { fr: ['L’envoyer à l’urgence d’un centre d’AVC', 'Massage oculaire, puis rendez-vous demain', 'Gouttes hypotensives et revoir dans une semaine'], en: ['Send to a stroke centre emergency department', 'Ocular massage, then an appointment tomorrow', 'IOP-lowering drops and review in a week'],
      why: { fr: 'OACR = AVC de l’œil : centre d’AVC sans délai ; massage et gouttes n’ont pas de bénéfice prouvé.', en: 'CRAO is a stroke of the eye: stroke centre without delay; massage and drops have no proven benefit.' } },
    'u-globe-ouvert': { fr: ['Coque rigide sans pression, à jeun', 'Pansement compressif bien serré', 'Onguent antibiotique dans l’œil'], en: ['Rigid shield without pressure, nil by mouth', 'A firm pressure patch', 'Antibiotic ointment in the eye'],
      why: { fr: 'Globe ouvert : rien ne doit appuyer ni entrer dans l’œil avant la fermeture.', en: 'Open globe: nothing may press on or enter the eye before closure.' } },
    'u-hematome-retrobulbaire': { fr: ['Canthotomie et cantholyse inférieure', 'TDM des orbites d’abord', 'Pansement compressif'], en: ['Canthotomy and inferior cantholysis', 'Orbital CT first', 'Pressure patch'],
      why: { fr: 'Syndrome compartimental de l’orbite avec DPAR : décomprimer maintenant, la TDM vient après.', en: 'Orbital compartment syndrome with an RAPD: decompress now, CT comes after.' } },
    'u-fracture-orbite': { fr: ['TDM et chirurgien de l’orbite sans attendre', 'Antiémétique et congé', 'Revoir dans 2 semaines'], en: ['CT and orbital surgeon without waiting', 'Antiemetic and discharge', 'Review in 2 weeks'],
      why: { fr: 'Trappe avec muscle incarcéré : les vomissements et la bradycardie viennent du muscle pincé ; chirurgie urgente.', en: 'Trapdoor with an entrapped muscle: the vomiting and bradycardia come from the pinched muscle; urgent surgery.' } },
    'u-hyphema': { fr: ['Coque, tête surélevée, mesure de la PIO', 'AINS contre la douleur', 'Repos couché à plat'], en: ['Shield, head up, measure the IOP', 'NSAID for the pain', 'Bed rest lying flat'],
      why: { fr: 'Hyphéma : tête surélevée pour que le sang descende, PIO ; les AINS favorisent le resaignement.', en: 'Hyphaema: head up so the blood settles, IOP; NSAIDs promote rebleeding.' } }
  };
  function geste(c) { var g = GESTE[c.id]; if (!g) return null; var L = W.I18N && I18N.lang === 'en' ? 'en' : 'fr'; return { opts: g[L], why: g.why[L] }; }
  function truth(f) { var d = f && f.treatment && f.treatment.delai; return LEVELS.indexOf(d) >= 0 ? d : (TRUTH[f && f.id] || ''); }

  /* ---------- the bank: every published fiche with a vignette and a reviewed delay ---------- */
  function modulesLive() {
    var ms = (typeof CLIN !== 'undefined' ? CLIN : ['B', 'C', 'D', 'E', 'F', 'G', 'H']).filter(function (m) { return !W.Mods || Mods.live(m) || m === 'E'; });
    return ms;
  }
  function bank() {
    var out = [];
    modulesLive().forEach(function (m) {
      (W.D && D.ordered ? D.ordered(m) : []).forEach(function (f) {
        var v = f && f.cat && f.cat.vignette, d = truth(f);
        if (!v || LEVELS.indexOf(d) < 0) return;
        out.push({ id: f.id, f: f, vignette: v, delai: d });
      });
    });
    return out;
  }
  function shuffle(a) { for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)), t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
  // a shift: 8 patients, at least 2 that do not need tonight (so that « immediately » is not always right), never the same fiche twice
  function draw(all) {
    var hot = shuffle(all.filter(function (c) { return c.delai === 'immediat'; })), cold = shuffle(all.filter(function (c) { return c.delai !== 'immediat'; }));
    var nCold = Math.min(cold.length, Math.max(2, Math.round(N * cold.length / Math.max(1, all.length)))), pick = cold.slice(0, nCold).concat(hot.slice(0, N - nCold));
    if (pick.length < N) pick = pick.concat(cold.slice(nCold, nCold + N - pick.length));
    return shuffle(pick).slice(0, N);
  }

  /* ---------- the key sign of a patient: the fiche's first photo, else its drawn figure ---------- */
  // hub fiches whose first photo shows another case than their vignette: show the drawn step that matches the vignette instead
  // (drawn with the module E kits, without the step's caption or verdict, so that nothing gives the answer away)
  var SIGN = { 'u-oeil-rouge': function (K) { return K.svg(K.front({ flush: true, conj: true, infil: true, haze: '.35' }), S('Œil rouge, tache blanche sur la cornée', 'Red eye, white spot on the cornea')); } };
  function sign(c) {
    var K = W.MechUrgences && W.MechUrgences.kit;
    if (SIGN[c.id] && K) return '<figure class="st-media st-fig" style="margin:0">' + SIGN[c.id](K) + '<span class="schema-badge">' + esc(S('Schéma', 'Schematic')) + '</span></figure>';
    // order (brief): an openly licensed photo of the fiche, else its drawn sign, else (last resort) its EyeRounds photo
    var ph = (W.OPH.photos && W.OPH.photos[c.id]) || [], free = null, any = null;
    for (var i = 0; i < ph.length && !free; i++) { var e0 = W.D && D.cat ? D.cat(ph[i].id) : null; if (!e0) continue; if (!any) any = e0; if (e0.license && !/NC/i.test(e0.license)) free = e0; }
    var img = function (e) { return '<figure class="st-media" style="margin:0"><img src="' + Photo.src(e.id) + '" width="' + (e.tw || 440) + '" height="' + (e.th || 300) + '" alt="' + esc(S('Signe clé du patient', 'The patient’s key sign')) + '" decoding="async">' + Photo.credit(e, true) + '</figure>'; };
    if (free && W.Photo) return img(free);
    var f = c.f, fig = (f.compare && f.compare.patho && f.compare.patho.figure) || (f.anatomy && f.anatomy.figure);
    if (fig && W.Figures && Figures.render) return '<figure class="st-media st-fig" style="margin:0">' + Figures.render(fig) + '</figure>';
    var m = W.OPH.mech && W.OPH.mech[c.id];
    if (m && m.steps && m.steps.length) return '<figure class="st-media st-fig" style="margin:0">' + m.steps[Math.min(1, m.steps.length - 1)].svg + '<span class="schema-badge">' + esc(S('Schéma', 'Schematic')) + '</span></figure>';
    return any && W.Photo ? img(any) : '';
  }

  /* ---------- state and screens ---------- */
  var st = null;
  function fresh() { var all = bank(); st = { all: all.length, list: draw(all), i: 0, ans: [], done: false }; st.list.forEach(function (c) { if (GESTE[c.id]) c.order = shuffle([0, 1, 2]); }); }
  function head() {
    var n = st.list.length, ok = st.ans.filter(function (a) { return a.ok; }).length;
    return '<div class="st-head"><span class="eyebrow">' + esc(S('Patient', 'Patient')) + ' ' + Math.min(st.i + 1, n) + '/' + n + '</span>' +
      '<ol class="st-dots" aria-hidden="true">' + st.list.map(function (_, k) { var a = st.ans[k]; return '<li class="' + (a ? (a.ok ? 'ok' : a.under ? 'under' : 'over') : k === st.i ? 'cur' : '') + '"></li>'; }).join('') + '</ol>' +
      '<span class="st-score mono" aria-label="' + esc(S('Bonnes réponses : ', 'Right answers: ') + ok + '/' + st.ans.length) + '">' + ok + '/' + st.ans.length + '</span></div>';
  }
  function patient() {
    var c = st.list[st.i], a = st.ans[st.i];
    var opts = LEVELS.map(function (k) {
      var cls = 'st-opt' + (a ? (k === c.delai ? ' right' : k === a.pick ? ' wrong' : ' dim') : '');
      return '<button type="button" class="' + cls + '" data-st="pick" data-k="' + k + '"' + (a ? ' disabled aria-pressed="' + (k === a.pick) + '"' : '') + '><b>' + esc(lab(k)) + '</b><span>' + esc(sub(k)) + '</span></button>';
    }).join('');
    var h = '<div class="st-case">' + sign(c) + '<p class="st-vig">' + md(c.vignette) + '</p></div>' +
      '<p class="st-q"><b>' + esc(S('Ophtalmologiste, dans quel délai ?', 'Ophthalmologist: how soon?')) + '</b></p><div class="st-opts" role="group" aria-label="' + esc(S('Délai de référence', 'Referral delay')) + '">' + opts + '</div>';
    if (a) h += verdict(c, a);
    return h;
  }
  function verdict(c, a) {
    var f = c.f, tr = f.treatment || {}, title = W.I18N && I18N.title ? I18N.title(f) : f.title;
    // quote only the clause of treatment.refer whose own delay is the expected one (refer often opens with the worst case)
    var parts = Array.isArray(tr.refer) ? tr.refer : String(tr.refer || '').split(/\s*;\s*/), refer = '';
    for (var pi = 0; pi < parts.length && !refer; pi++) { var cl = String(parts[pi] || ''); if (cl && W.D && D.delai && D.delai({ treatment: { refer: cl } }) === c.delai) refer = cl.charAt(0).toUpperCase() + cl.slice(1); }
    var gap = LEVELS.indexOf(a.pick) - LEVELS.indexOf(c.delai);
    var msg = a.ok ? S('Bon délai.', 'Right delay.') : gap > 0 ? S('Trop tard : ce patient attendrait alors que son œil est menacé.', 'Too late: this patient would wait while the eye is at risk.') : S('Trop tôt : sans danger, mais cela encombre la garde.', 'Too early: safe, but it clogs the on-call list.');
    var last = st.i >= st.list.length - 1;
    return '<div class="st-verdict ' + (a.ok ? 'ok' : gap > 0 ? 'under' : 'over') + '" role="status" aria-live="polite">' +
      (a.ok ? '<span class="sticker">' + esc(S('Bien vu !', 'Nice catch!')) + '</span>' : '') +
      '<p><b>' + esc(msg) + '</b> ' + esc(S('Délai attendu :', 'Expected:')) + ' <b>' + esc(lab(c.delai)) + '</b>.</p>' +
      '<p class="small"><span class="muted">' + esc(title) + (refer ? ' · </span>' + md(refer) : '</span>') + '</p>' +
      gesteHtml(c, a) +
      '<div class="row st-row"><a class="btn ghost sm" href="#' + esc(c.id) + '/decider">' + esc(S('Ouvrir la fiche', 'Open the topic')) + '</a>' +
      '<button type="button" class="btn primary sm" data-st="next">' + esc(last ? S('Fin de la garde', 'End of the shift') : S('Patient suivant', 'Next patient')) + ' →</button></div></div>';
  }
  function gesteHtml(c, a) {
    var g = geste(c); if (!g) return '';
    var h = '<div class="st-geste"><p class="st-q"><b>' + esc(S('Et ton premier geste ?', 'And your first move?')) + '</b></p><div class="st-opts st-opts1">' +
      c.order.map(function (k) { var cls = 'st-opt' + (a.g != null ? (k === 0 ? ' right' : k === a.g ? ' wrong' : ' dim') : ''); return '<button type="button" class="' + cls + '" data-st="geste" data-g="' + k + '"' + (a.g != null ? ' disabled' : '') + '><b>' + esc(g.opts[k]) + '</b></button>'; }).join('') + '</div>';
    if (a.g != null) h += '<p class="small">' + (a.g === 0 ? '<b>' + esc(S('Bon geste.', 'Right move.')) + '</b> ' : '') + esc(g.why) + '</p>';
    return h + '</div>';
  }
  function end() {
    var ok = st.ans.filter(function (a) { return a.ok; }).length, hot = st.list.filter(function (c) { return c.delai === 'immediat'; }).length;
    var caught = st.list.filter(function (c, k) { return c.delai === 'immediat' && st.ans[k] && st.ans[k].pick === 'immediat'; }).length;
    var under = st.list.map(function (c, k) { return { c: c, a: st.ans[k] }; }).filter(function (x) { return x.a && x.a.under; });
    var gN = st.list.filter(function (c) { return GESTE[c.id]; }).length, gOk = st.ans.filter(function (x) { return x && x.g === 0; }).length;
    return '<div class="st-end"><p class="st-big mono">' + ok + '/' + st.list.length + '</p>' +
      '<p>' + esc(S('Urgences immédiates repérées :', 'Immediate emergencies caught:')) + ' <b>' + caught + '/' + hot + '</b></p>' +
      (gN ? '<p>' + esc(S('Premiers gestes justes :', 'Right first moves:')) + ' <b>' + gOk + '/' + gN + '</b></p>' : '') +
      (under.length ? '<div class="callout red"><span class="eyebrow">' + esc(S('Référés trop tard', 'Referred too late')) + '</span><ul class="blist">' + under.map(function (x) { return '<li><a href="#' + esc(x.c.id) + '/decider">' + esc(W.I18N && I18N.title ? I18N.title(x.c.f) : x.c.f.title) + '</a> : ' + esc(lab(x.c.delai)) + '</li>'; }).join('') + '</ul></div>' :
        '<p class="muted">' + esc(S('Aucun patient référé trop tard.', 'No patient referred too late.')) + '</p>') +
      '<div class="row st-row"><button type="button" class="btn primary" data-st="again">' + esc(S('Nouvelle garde', 'New shift')) + '</button><a class="btn ghost" href="#labo">' + esc(S('Le Labo', 'The Lab')) + '</a></div></div>';
  }
  function body() {
    if (!st || !st.list.length) return '<p class="muted">' + esc(S('Aucun cas disponible pour l’instant.', 'No case available yet.')) + '</p>';
    return head() + (st.done ? end() : patient());
  }
  function render() {
    return '<div class="page st-page"><h1 class="h2">' + esc(S('Une garde aux urgences', 'A night on call')) + '</h1>' +
      '<p class="muted small">' + esc(S('Chaque patient vient d’une fiche. Décide quand il doit voir l’ophtalmologiste.', 'Each patient comes from a topic. Decide when they must see the ophthalmologist.')) + '</p>' +
      '<div class="st-body" data-st-body>' + (st ? body() : '') + '</div></div>';
  }
  function save() {
    try { if (W.Store && Store.p) { Store.p.inv = Store.p.inv || {}; var ok = st.ans.filter(function (a) { return a.ok; }).length, prev = Store.p.inv['st-triage'] || {}; Store.p.inv['st-triage'] = { ok: ok >= 6, best: Math.max(prev.best || 0, ok), t: Date.now() }; if (Store.saveLocal) Store.saveLocal(); } } catch (e) { }
  }
  function mount(host) {
    var box = host.querySelector('[data-st-body]'); if (!box) return function () { };
    var alive = true, paint = function (focusSel) { if (!alive) return; box.innerHTML = body(); var el = focusSel && box.querySelector(focusSel); if (el && el.focus) el.focus(); };
    var start = function () { fresh(); paint(); };
    if (W.Lazy && Lazy.live) Promise.all([Lazy.live(), Lazy.loadMod ? Lazy.loadMod('E') : null]).then(start, start); else start();
    var onClick = function (ev) {
      var b = ev.target.closest && ev.target.closest('[data-st]'); if (!b || !st) return;
      var act = b.getAttribute('data-st');
      if (act === 'pick' && !st.ans[st.i]) {
        var k = b.getAttribute('data-k'), c = st.list[st.i], gap = LEVELS.indexOf(k) - LEVELS.indexOf(c.delai);
        st.ans[st.i] = { pick: k, ok: gap === 0, under: gap > 0 }; paint('[data-st="next"]');
      } else if (act === 'geste' && st.ans[st.i] && st.ans[st.i].g == null) {
        st.ans[st.i].g = +b.getAttribute('data-g'); paint('[data-st="next"]');
      } else if (act === 'next') {
        if (st.i >= st.list.length - 1) { st.done = true; save(); paint('[data-st="again"]'); } else { st.i++; paint('.st-opt'); }
        try { host.scrollIntoView({ block: 'start', behavior: 'auto' }); } catch (e) { }
      } else if (act === 'again') start();
    };
    host.addEventListener('click', onClick);
    return function () { alive = false; host.removeEventListener('click', onClick); };
  }
  if (typeof Views !== 'undefined') Views[ROUTE] = { get title() { return S('Une garde aux urgences', 'A night on call'); }, render: render, after: function (host) { return mount(host); } };
})();
