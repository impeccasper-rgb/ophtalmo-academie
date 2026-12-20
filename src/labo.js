/* ===== Le Labo (exam simulators) + on-demand loading (clinical modules E–H, simulators) =====
   Contract for simulator authors: docs/nuit/CONTRAT-SIMS.md.
   window.OPH_LAZY (js/lazy.js) is written by tools/build_web.py: the files of the modules built after B–D and of the simulators,
   which index.html does NOT load. It is absent in the single-file build (tools/build.py): there everything is inline, already loaded. */
'use strict';
var Lazy = (function () {
  var M = window.OPH_LAZY || {}, mods = M.mods || {}, loaded = {}, inflight = {}, files = {}, gates = {};
  // B–D (M.defer): left out of the first screen only; every other route waits for them, and they load as soon as the home is drawn
  var defer = (M.defer || []).filter(function (m) { return !!mods[m]; });
  var S = function (fr, en) { return window.I18N && I18N.lang === 'en' ? en : fr; };
  function script(src) {
    if (files[src]) return files[src];
    return (files[src] = new Promise(function (res, rej) {
      var s = document.createElement('script'); s.src = src; s.async = false; // ordered execution, parallel download
      s.onload = function () { res(); }; s.onerror = function () { delete files[src]; rej(new Error('lazy: ' + src)); };
      document.head.appendChild(s);
    }));
  }
  function css(href) {
    if (files[href]) return files[href];
    return (files[href] = new Promise(function (res) {
      var l = document.createElement('link'); l.rel = 'stylesheet'; l.href = href;
      l.onload = l.onerror = function () { res(); }; document.head.appendChild(l);
    }));
  }
  /* English overlay of content loaded after boot: same merge as I18N.applyContent(), only for what is not merged yet (idempotent) */
  var doneK = {};
  function applyEN() {
    var O = window.OPH, E = window.OPH_EN; if (!O || !E || !window.I18N || I18N.lang !== 'en' || !I18N._merge) return;
    var byId = function (arr, ov) { arr.forEach(function (it) { if (it && it.id != null && ov[it.id] && !it._en) { I18N._merge(it, ov[it.id]); I18N._mark(it); } }); };
    Object.keys(E).forEach(function (k) {
      var over = E[k], cur = O[k];
      if (k === 'glossary' && over && I18N._isObj(cur)) { // B–C add French terms (ext-* files): same renaming as I18N.applyContent(), idempotent
        Object.keys(over).forEach(function (term) {
          var v = over[term]; if (cur[term] == null) return;
          if (typeof v === 'string') cur[term] = v;
          else if (v && (v.def || v.term)) { var def = v.def || cur[term]; if (v.term && v.term !== term) delete cur[term]; cur[v.term || term] = def; }
        });
        return;
      }
      if (!over || k === 'glossary' || k === 'A') return; // applied at boot (shared content)
      if (Array.isArray(cur)) { byId(cur, over); return; }
      if (!I18N._isObj(cur)) return;
      Object.keys(over).forEach(function (key) {
        var c = cur[key]; if (c == null) return;
        if (Array.isArray(c) && !Array.isArray(over[key]) && I18N._isObj(over[key])) byId(c, over[key]);
        else if (I18N._isObj(c)) { if (!c._en) { I18N._merge(c, over[key]); I18N._mark(c); } }
        else if (!doneK[k + '\u0001' + key]) { var tmp = { v: c }; I18N._merge(tmp, { v: over[key] }); cur[key] = tmp.v; doneK[k + '\u0001' + key] = 1; }
      });
    });
  }
  function caches() {
    if (window.Quiz) Quiz._m = null;
    if (window.SRS) SRS._all = null;
    try { if (window.Gloss && Gloss.build) Gloss.build(); } catch (e) { }
  }
  /* one clinical module: its French data, then (English page) its overlay, in one ordered batch */
  function loadMod(m) {
    if (!mods[m] || loaded[m]) return Promise.resolve();
    if (inflight[m]) return inflight[m];
    var en = !!(window.I18N && I18N.lang === 'en'), urls = (mods[m].fr || []).concat(en ? mods[m].en || [] : []);
    return (inflight[m] = Promise.all(urls.map(script)).then(function () {
      try { if (window.OPH_RIGHTS_WALK) OPH_RIGHTS_WALK(); } catch (e) { } // same image-rights filter as at boot (tools/build_web.py)
      if (en) applyEN();
      loaded[m] = true; delete inflight[m]; caches();
    }, function (e) { delete inflight[m]; throw e; }));
  }
  function liveMods() { return Object.keys(mods).filter(function (m) { return !loaded[m] && window.Mods && Mods.live(m); }); }
  /* views that list or count the whole catalogue wait for the live modules */
  var GLOBAL = ['apprendre', 'recherche', 'quiz', 'quiz-run', 'reviser', 'cartes', 'cartes-vocab', 'mots-troues', 'jeu-images', 'triage', 'associe', 'progression', 'ce-soir', 'revoir'];
  function needs(name) {
    var base = String(name || '').split('/')[0], out = [];
    var mm = /^(?:module|express)-([a-z])$/.exec(base), m = mm ? mm[1].toUpperCase() : (window.Mods ? Mods.ofId(base) : '');
    if (m && mods[m] && !loaded[m]) out.push(m);
    // whole-catalogue views and every simulator (a simulator may draw its cases from all published fiches, e.g. the triage)
    if (GLOBAL.indexOf(base) >= 0 || (window.Labo && Labo.byRoute(base))) liveMods().forEach(function (k) { if (out.indexOf(k) < 0) out.push(k); });
    // B–D: every screen but the home (cases, atlas, capsules, module A links… all read them)
    if (base && base !== 'accueil') defer.forEach(function (k) { if (!loaded[k] && out.indexOf(k) < 0) out.push(k); });
    return out;
  }
  /* a simulator file, after the files it needs (deps: e.g. the « yeux » engine); scripts are inserted in order, executed in order */
  function loadSim(e) {
    if (!e || !e.js) return Promise.resolve();
    var parts = (e.deps || []).concat([{ js: e.js, css: e.css }]), wait = [];
    parts.forEach(function (d) { if (d.css) wait.push(css(d.css)); if (d.js) wait.push(script(d.js)); });
    return Promise.all(wait);
  }
  /* router hook (Views.resolve): a light « loading » view while the data of the route arrive, then the real view */
  function gate(name) {
    var base = String(name || '').split('/')[0], ms = needs(name);
    var se = !(typeof Views !== 'undefined' && Views[base]) && window.Labo ? Labo.byRoute(base) : null;
    if (se && !se.js) se = null;
    if (!ms.length && !se) { delete gates[name]; return null; }
    if (gates[name]) return gates[name];
    return (gates[name] = { title: S('Chargement…', 'Loading…'), track: false,
      render: function () { return '<div class="page"><p class="muted lazy-wait" role="status" aria-live="polite">' + S('Chargement…', 'Loading…') + '</p></div>'; },
      after: function (host) {
        var alive = true, home = '<a class="btn" href="#accueil">' + S('Accueil', 'Home') + '</a>';
        var retry = '<div class="row"><a class="btn primary" href="#' + U.esc(name) + '" data-act="lazy-retry">' + S('Réessayer', 'Try again') + '</a>' + home + '</div>';
        // a very slow network: after 12 s the learner is told, and can retry or go home (the page still opens if the files arrive)
        var slow = setTimeout(function () { var w = alive && U.$('.lazy-wait', host); if (w) w.insertAdjacentHTML('afterend', '<p class="small muted">' + S('C’est long : vérifie la connexion.', 'This is taking a while: check your connection.') + '</p>' + retry); }, 12000);
        Promise.all(ms.map(loadMod).concat(se ? [loadSim(se)] : [])).then(function () {
          clearTimeout(slow); delete gates[name]; if (alive && Router.parse() === name) { Shell.render(); Router.refresh(); }
        }, function () {
          clearTimeout(slow); delete gates[name]; if (!alive) return;
          host.innerHTML = '<div class="page"><div class="callout amber" role="alert"><span class="small">' + S('Ce contenu n’a pas pu se charger. Vérifie la connexion.', 'This content could not load. Check your connection.') + '</span></div>' + retry + '</div>';
        });
        return function () { alive = false; clearTimeout(slow); };
      } });
  }
  /* after the first render, quietly fetch the live modules (home and hub counts become complete, no wait later) */
  function prefetch() {
    if (!liveMods().length) return;
    var norm = function (h) { return h.replace(/<span class="mod-img"[^>]*>/g, '<span class="mod-img">'); }; // a cover already shown (lazy background) is not a change
    var patch = function () {
      try { Shell.render(); } catch (e) { }
      // home already shown: patch the module grid, the hero buttons and the next step in place (the hero animation and the image of the day stay)
      if (Router.cur === 'accueil' && Views.accueil) try {
        var tmp = document.createElement('div'); tmp.innerHTML = Views.accueil.render();
        ['.mod-grid', '.hero-text .row'].forEach(function (sel) { var a = document.querySelector('#view ' + sel), b = tmp.querySelector(sel); if (a && b && norm(a.innerHTML) !== norm(b.innerHTML)) { a.innerHTML = b.innerHTML; U.lazyBg(a); } }); // unchanged: untouched (no repaint)
        var na = document.querySelector('#view [data-next]'), nb = tmp.querySelector('[data-next]'); if (na && nb && na.outerHTML !== nb.outerHTML && !na.contains(document.activeElement)) na.outerHTML = nb.outerHTML;
      } catch (e) { }
    };
    var go = function (list) { list = list.filter(function (m) { return !loaded[m]; }); if (list.length) Promise.all(list.map(loadMod)).then(patch, function () { }); };
    // B–D: as soon as the page is idle after the first screen (every other screen needs them)
    if (defer.length) { var first = function () { go(defer.filter(function (m) { return Mods.live(m); })); }; if (window.requestIdleCallback) requestIdleCallback(first, { timeout: 1000 }); else setTimeout(first, 100); }
    // the others: 6 s after load (outside the interactivity window), or as soon as the learner reaches for the navigation or a module card
    var started = false, once = function () { if (started) return; started = true; document.removeEventListener('pointerdown', intent, true); go(liveMods()); };
    var intent = function (ev) { if (ev.target && ev.target.closest && ev.target.closest('#tabbar, #rail, #drawer, .mod-card, .topbar')) once(); };
    document.addEventListener('pointerdown', intent, true);
    setTimeout(function () { if (window.requestIdleCallback) requestIdleCallback(once, { timeout: 4000 }); else once(); }, 6000);
  }
  if (typeof window !== 'undefined' && window.addEventListener) window.addEventListener('load', function () { setTimeout(prefetch, 60); });
  if (typeof Actions !== 'undefined') Actions['lazy-retry'] = function () { setTimeout(function () { Router.refresh(); }, 0); };
  return {
    gate: gate, loadMod: loadMod, loadSim: loadSim, needs: needs, applyEN: applyEN, manifest: M,
    isLazy: function (m) { return !!mods[m]; }, loaded: function (m) { return !mods[m] || !!loaded[m]; },
    /* B–D: loaded right after the home (not « on demand »: they count in the image of the day) */
    isDeferred: function (m) { return defer.indexOf(m) >= 0; },
    /* photos of the deferred modules not loaded yet, from the build ([fiche id, image id]): the image-of-the-day pool stays the same */
    imgStubs: function () { var l = []; defer.forEach(function (m) { if (!loaded[m]) l = l.concat(mods[m].img || []); }); return l; },
    /* before a module's data arrive, the build's figures keep home cards and counters right: catalogued fiches, their titles, QCM ids */
    n: function (m) { return mods[m] && !loaded[m] ? mods[m].n || 0 : 0; },
    qstubs: function (m) { return mods[m] && !loaded[m] ? (mods[m].q || []).map(function (id) { return { id: id, module: m, stub: true }; }) : []; },
    title: function (id) { for (var m in mods) { var x = mods[m].t && mods[m].t[id]; if (x) return window.I18N && I18N.lang === 'en' ? x[1] || x[0] : x[0]; } return ''; },
    /* the published (live) modules, e.g. before a simulator draws cases from every fiche */
    live: function () { return Promise.all(liveMods().map(loadMod)); },
    /* tests and review: every module of the manifest, live or not */
    loadAll: function () { return Promise.all(Object.keys(mods).map(loadMod)); }
  };
})();

var Labo = (function () {
  var S = function (fr, en) { return window.I18N && I18N.lang === 'en' ? en : fr; };
  var P = function (v) { return v && typeof v === 'object' ? (window.I18N && I18N.lang === 'en' ? v.en || v.fr : v.fr || v.en) || '' : String(v || ''); };
  // the B-scan simulator (src/bscan-sim.js) predates the registry: same fields, its own route
  var BSCAN = { id: 'bscan', route: 'inv-bscan-sim', module: 'D', fiches: ['r-dpv', 'r-decollement', 'r-diabete'], minutes: 5, order: 10,
    title: { fr: 'Échographie B : tiens la sonde', en: 'B-scan: hold the probe' },
    blurb: { fr: 'Pose la sonde sur un œil 3D et lis l’image qui répond : 5 cas.', en: 'Place the probe on a 3D eye and read the live image: 5 cases.' } };
  function all() {
    var by = {}, order = [];
    [BSCAN].concat((Lazy.manifest && Lazy.manifest.sims) || [], (window.OPH && OPH.sims) || []).forEach(function (e) {
      if (!e || !e.id) return;
      if (!by[e.id]) order.push(e.id);
      by[e.id] = Object.assign({}, by[e.id] || {}, e); // runtime entry (functions) over the build index (file names)
    });
    return order.map(function (k) { return by[k]; }).sort(function (a, b) { return (a.order == null ? 99 : a.order) - (b.order == null ? 99 : b.order); });
  }
  function shown() { // listed: published by the coordinator (LIVE_SIMS in src/core.js, in that order: the first is the featured one), not ready: false, present
    var live = typeof LIVE_SIMS === 'undefined' ? null : LIVE_SIMS;
    return all().filter(function (e) { return e.ready !== false && e.route && (!live || live.indexOf(e.id) >= 0) && (e.id !== 'bscan' || e.js || (typeof Views !== 'undefined' && Views['inv-bscan-sim'])); })
      .sort(function (a, b) { return live ? live.indexOf(a.id) - live.indexOf(b.id) : 0; });
  }
  function byRoute(r) { var l = all(); for (var i = 0; i < l.length; i++) if (l[i].route === r) return l[i]; return null; }
  function byId(id) { var l = all(); for (var i = 0; i < l.length; i++) if (l[i].id === id) return l[i]; return null; }
  function modLab(m) { return m && typeof L !== 'undefined' && L.modules[m] ? 'Module ' + m + ' · ' + L.modules[m] : ''; }
  function mins(e) { return e.minutes ? S(e.minutes + ' min', e.minutes + ' min') : ''; }
  var ICON = '<svg viewBox="0 0 20 20" width="20" height="20" aria-hidden="true" focusable="false" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M7.5 2.8h5M8.5 2.8v5L4 15.4a1.3 1.3 0 0 0 1.1 1.9h9.8a1.3 1.3 0 0 0 1.1-1.9L11.5 7.8v-5"/><path d="M6.2 12.2h7.6"/></svg>';
  /* featured simulator: the cobalt field, one call to action (fluo) */
  function feature(e) {
    return '<a class="labo-feat" href="#' + U.esc(e.route) + '"><span class="eyebrow">' + U.esc(S('Le Labo · simulateur vedette', 'The Lab · featured simulator')) + '</span>' +
      '<b class="labo-feat-t">' + U.esc(P(e.title)) + '</b><span class="labo-feat-d">' + U.esc(P(e.blurb)) + '</span>' +
      '<span class="labo-feat-row"><span class="btn primary">' + U.esc(S('Commencer', 'Start')) + '</span><span class="xs">' + U.esc([mins(e), modLab(e.module)].filter(Boolean).join(' · ')) + '</span></span></a>';
  }
  /* the others: a sober list (no wall of identical cards) */
  function row(e) {
    return '<a class="labo-row" href="#' + U.esc(e.route) + '"><span class="labo-ic">' + ICON + '</span><span class="stack" style="gap:2px;min-width:0"><b>' + U.esc(P(e.title)) + '</b><span class="small muted">' + U.esc(P(e.blurb)) + '</span></span><span class="xs mono muted labo-min">' + U.esc(mins(e)) + '</span></a>';
  }
  function block(list) { return list.length ? feature(list[0]) + (list.length > 1 ? '<div class="labo-list">' + list.slice(1).map(row).join('') + '</div>' : '') : ''; }
  /* top of the Examens tab (#investigations): same card family as the B-scan, then the list */
  function hubSection() {
    var l = shown(); if (!l.length) return '';
    return '<section class="labo-sec" aria-label="' + U.esc(S('Le Labo : simulateurs d’examen', 'The Lab: exam simulators')) + '">' + block(l) +
      '<a class="small labo-all" href="#labo">' + U.esc(S('Tous les simulateurs du Labo →', 'All simulators in the Lab →')) + '</a></section>';
  }
  function view() {
    return {
      get title() { return S('Le Labo · simulateurs d’examen', 'The Lab · exam simulators'); },
      render: function () {
        var l = shown();
        return '<div class="page labo-page">' + (typeof crumbs === 'function' ? crumbs([[t('nav.inv'), 'investigations'], [S('Le Labo', 'The Lab'), null]]) : '') +
          '<div class="phead"><div class="eyebrow">' + U.esc(S('Le Labo · simulateurs d’examen', 'The Lab · exam simulators')) + '</div><h1>' + U.esc(S('Fais l’examen, lis le signe', 'Do the exam, read the sign')) + '</h1>' +
          '<p class="muted" style="max-width:62ch">' + U.esc(S('Un geste, une image qui répond, une décision. On s’entraîne à examiner, pas seulement à cocher.', 'One gesture, an image that responds, one decision. Practise the exam, not just the multiple choice.')) + '</p></div>' +
          (l.length ? block(l) : '<div class="empty">' + U.esc(S('Aucun simulateur pour l’instant.', 'No simulator yet.')) + '</div>') + '</div>';
      }
    };
  }
  /* « S'entraîner » screen of a fiche: one link per simulator that lists the fiche */
  function ficheCta(fid) {
    var l = shown().filter(function (e) { return (e.fiches || []).indexOf(fid) >= 0; });
    return l.map(function (e) {
      return '<a class="labo-row labo-cta" href="#' + U.esc(e.route) + '"><span class="labo-ic">' + ICON + '</span><span class="stack" style="gap:2px;min-width:0"><span class="eyebrow">' + U.esc(S('Ouvrir le simulateur', 'Open the simulator')) + '</span><b>' + U.esc(P(e.title)) + '</b><span class="small muted">' + U.esc(P(e.blurb)) + '</span></span><span class="xs mono muted labo-min">' + U.esc(mins(e)) + '</span></a>';
    }).join('');
  }
  /* « Voir » screen of a fiche that declares voir: { sim, cas }: the compact simulator replaces the photo or SVG (kept as fallback) */
  function voirMount(host, f) {
    var box = host && host.querySelector('[data-voir-sim]'); if (!box || !f || !f.voir || !f.voir.sim) return null;
    var e = byId(f.voir.sim), alive = true, dispose = null;
    var mount = function () {
      if (!alive) return;
      var ent = byId(f.voir.sim) || {}, el = document.createElement('div'); el.className = 'sim-compact';
      var opts = { cas: f.voir.cas, compact: true }, fallback = box.innerHTML;
      box.innerHTML = ''; box.appendChild(el);
      try {
        dispose = typeof ent.mount === 'function' ? ent.mount(el, opts) : (window.OPH && OPH.simYeux && OPH.simYeux.mount ? OPH.simYeux.mount(el, Object.assign({ sim: f.voir.sim }, opts)) : null);
        if (dispose == null && typeof ent.mount !== 'function' && !(window.OPH && OPH.simYeux)) throw new Error('no mount');
      } catch (err) { box.innerHTML = fallback; dispose = null; if (window.console) console.warn('sim voir ' + f.voir.sim, err); }
    };
    if (e && e.js) Lazy.loadSim(e).then(mount, function () { });
    else if (e || (window.OPH && OPH.simYeux)) mount();
    return function () { alive = false; if (typeof dispose === 'function') { try { dispose(); } catch (err) { } } };
  }
  function routes() { return all().map(function (e) { return e.route; }).filter(Boolean).concat(['labo']); }
  /* link to a simulator from its exam page (same markup and style as the B-scan promo: src/bscan-sim.css stays in app.css) */
  function promo(id) {
    var e = byId(id); if (!e || !e.route || e.ready === false) return '';
    return '<a class="bs3-promo" href="#' + U.esc(e.route) + '"><b>' + U.esc(P(e.title)) + '</b><span class="small">' + U.esc(P(e.blurb)) + '</span></a>';
  }
  if (typeof Views !== 'undefined') Views.labo = view();
  return { all: all, shown: shown, byRoute: byRoute, byId: byId, hubSection: hubSection, ficheCta: ficheCta, voirMount: voirMount, routes: routes, promo: promo, BSCAN: BSCAN };
})();

/* ===== « Ce soir ou lundi ? » : the published fiches sorted by referral delay (D.delai), with the module cards; no new component ===== */
(function () {
  if (typeof Views === 'undefined') return;
  var S = function (fr, en) { return window.I18N && I18N.lang === 'en' ? en : fr; };
  // the delay comes from the first clause of « Quand référer », often conditional: the condition is shown under each title (critique passe 5)
  var GROUPS = [['immediat', S('Immédiatement si…', 'Immediately if…')], ['24h', S('Dans les 24 h si…', 'Within 24 hours if…')], ['semaine', S('Cette semaine si…', 'This week if…')], ['suivi', S('Suivi régulier', 'Routine follow-up')]];
  function firstClause(f) { // the condition of « Quand référer », capitalised like every other row (critique passe 6)
    var r = f.treatment && f.treatment.refer; r = Array.isArray(r) ? r[0] : r;
    var c = String(r || '').split(/\s[—–]\s/)[0].replace(/^(Référer|Refer)[^:]*:\s*/i, '').trim();
    return c.charAt(0).toUpperCase() + c.slice(1);
  }
  Views['ce-soir'] = {
    get title() { return S('Ce soir ou lundi ?', 'Tonight or Monday?'); },
    render: function () {
      var by = {}, pos = {}; CLIN.forEach(function (m) { D.ordered(m).forEach(function (f, i) { pos[f.id] = [m, i + 1]; }); });
      OPH.fiches.filter(Mods.ficheOk).sort(function (a, b) { return (pos[a.id][0] + ('0' + pos[a.id][1]).slice(-2)) < (pos[b.id][0] + ('0' + pos[b.id][1]).slice(-2)) ? -1 : 1; })
        .forEach(function (f) { var d = D.delai(f); if (d) (by[d] = by[d] || []).push(f); });
      var code = function (f) { return f.module + pos[f.id][1]; };
      // one compact row per fiche, no thumbnail (index, not a gallery): title + code, the condition of « Quand référer », progress dot
      var card = function (f) { var dot = Prog.ficheDone(f.id) ? 'done' : (Prog.ficheSeen(f.id) ? 'seen' : ''); return '<a class="lrow ce-row" href="#' + f.id + '/decider"><span class="stack" style="gap:1px;min-width:0"><b>' + U.esc(I18N.title(f)) + ' <span class="xs mono muted">' + U.esc(code(f)) + '</span></b><span class="xs muted ce-cond">' + U.md(firstClause(f)) + '</span></span>' + Prog.dot(dot) + '</a>'; };
      var list = function (g) { return '<div class="stack" style="gap:4px">' + by[g[0]].map(card).join('') + '</div>'; };
      return '<div class="page">' + crumbs([[t('nav.learn'), 'apprendre'], [S('Ce soir ou lundi ?', 'Tonight or Monday?'), null]]) +
        '<div class="phead"><div class="eyebrow">' + U.esc(S('Quand référer en ophtalmologie', 'When to refer to ophthalmology')) + '</div><h1>' + U.esc(S('Ce soir ou lundi ?', 'Tonight or Monday?')) + '</h1>' +
        '<p class="muted" style="max-width:62ch">' + U.esc(S('Le délai de référence de chaque fiche, tiré de son bloc Traitement. Touche une fiche pour décider.', 'The referral delay of each topic, from its Treatment block. Tap a topic to decide.')) + '</p></div>' +
        // the most urgent group open, the 3 others folded (same accordion as « Pour aller plus loin »)
        GROUPS.filter(function (g) { return by[g[0]]; }).map(function (g, i) { return i === 0 ? '<h2 class="h3">' + U.esc(g[1]) + ' <span class="xs mono muted">' + by[g[0]].length + '</span></h2>' + list(g) : '<details class="acc ce-acc"><summary>' + U.esc(g[1]) + ' · ' + by[g[0]].length + '</summary><div class="acc-b">' + list(g) + '</div></details>'; }).join('') + '</div>';
    }
  };
})();
