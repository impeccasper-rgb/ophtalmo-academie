/* ===== Learning layer: reading depth & display settings, high-yield cards, spaced repetition, games, progression ===== */
'use strict';

/* ---------- reading depth & display settings ---------- */
var DEPTHS = {
  1: { t: t('depth.1'), en: t('depth.1.en'), d: t('depth.1.d') },
  2: { t: t('depth.2'), en: t('depth.2.en'), d: t('depth.2.d') },
  3: { t: t('depth.3'), en: t('depth.3.en'), d: t('depth.3.d') }
};
var Settings = {
  hostTheme: undefined,
  get: function () {
    var s = Store.p.settings || {};
    return { depth: +s.depth || 1, size: s.size || 'm', theme: s.theme || 'dark', motion: s.motion !== false, mod: s.mod || '' };
  },
  set: function (k, v) {
    var s = Object.assign({}, Store.p.settings || {}); s[k] = v; s.t = Date.now();
    Store.p.settings = s; Settings.apply(); Store.touch();
  },
  sysDark: function () { try { return window.matchMedia('(prefers-color-scheme: dark)').matches; } catch (e) { return false; } },
  watch: function () {
    if (Settings._watching) return; Settings._watching = true;
    var on = function () { if (Settings.get().theme === 'auto') Settings.apply(); };
    try { var mq = window.matchMedia('(prefers-color-scheme: dark)'); if (mq.addEventListener) mq.addEventListener('change', on); else if (mq.addListener) mq.addListener(on); } catch (e) { }
    document.addEventListener('visibilitychange', function () { if (!document.hidden) on(); }); // iOS: appearance may change while the app is in the background
  },
  apply: function () {
    Settings.watch();
    var s = Settings.get(), r = document.documentElement;
    if (Settings.hostTheme === undefined) Settings.hostTheme = r.hasAttribute('data-theme-boot') ? null : r.getAttribute('data-theme');
    r.setAttribute('data-depth', String(s.depth));
    r.setAttribute('data-size', s.size);
    // auto: follow the host theme (artifact) or the system appearance, set explicitly so it also works where the
    // CSS media query is not re-evaluated (WKWebView after an appearance change); updated live by the listener below
    if (s.theme === 'auto') { if (Settings.hostTheme) r.setAttribute('data-theme', Settings.hostTheme); else r.setAttribute('data-theme', Settings.sysDark() ? 'dark' : 'light'); }
    else r.setAttribute('data-theme', s.theme);
    r.classList.toggle('no-motion', !s.motion);
  }
};
function depthSeg(small) {
  var d = Settings.get().depth;
  return '<div class="seg depth-seg' + (small ? ' sm' : '') + '" role="radiogroup" aria-label="' + t('depth.aria') + '">' + [1, 2, 3].map(function (k) {
    return '<button type="button" role="radio" data-act="depth" data-v="' + k + '" aria-checked="' + (d === k) + '" title="' + U.esc(DEPTHS[k].d) + '">' + DEPTHS[k].t + '</button>';
  }).join('') + '</div>';
}
Actions.depth = function (el) { Settings.set('depth', +el.getAttribute('data-v')); var y = window.scrollY; Router.refresh(true); Shell.render(); U.$$('[data-act="depth"]').forEach(function (b) { var on = b.getAttribute('data-v') === String(Settings.get().depth); b.setAttribute(b.getAttribute('role') === 'radio' ? 'aria-checked' : 'aria-pressed', on); }); window.scrollTo(0, y); };
Actions.size = function (el) { Settings.set('size', el.getAttribute('data-v')); Router.refresh(true); };
Actions.theme = function (el) { Settings.set('theme', el.getAttribute('data-v')); Router.refresh(true); if (window.Shell && Shell.syncTheme) Shell.syncTheme(); };
Actions.themeq = function (el) { Settings.set('theme', el.getAttribute('data-v')); if (window.Shell && Shell.syncTheme) Shell.syncTheme(); };
Actions.motion = function (el) { Settings.set('motion', el.getAttribute('data-v') === 'on'); Router.refresh(true); };
Actions['mv-open'] = function (el) { var mv = el.closest('.mv'); if (!mv) return; var on = !mv.classList.contains('open'); mv.classList.toggle('open', on); el.setAttribute('aria-expanded', String(on)); el.textContent = on ? t('mv.hide') : el.getAttribute('data-label'); Figures.hydrate(mv); };
function mvMore(need, label) { return '<button type="button" class="btn sm ghost mv-more" data-need="' + need + '" data-act="mv-open" data-label="' + U.esc(label) + '" aria-expanded="false">' + U.esc(label) + '</button>'; }
function dz(level, html) { return html ? (level > 1 ? '<div data-dz="' + level + '">' + html + '</div>' : html) : ''; }

/* ---------- high-yield helpers ---------- */
var HY = {
  get: function (id) { return (OPH.hy && OPH.hy[id]) || null; },
  title: function (id) {
    if (/^a5-/.test(id)) { var r = HY.recog(id.slice(3)); return r ? I18N.title(r) : id; }
    if (/^phy-/.test(id)) { var p = ((OPH.A && OPH.A.physio) || []).filter(function (x) { return x.id === id.slice(4); })[0]; return p ? I18N.title(p) : id; }
    if (/^ex-/.test(id)) { var e = ((OPH.A && OPH.A.exam) || []).filter(function (x) { return x.id === id.slice(3); })[0]; return e ? I18N.title(e) : id; }
    return D.title(id);
  },
  href: function (id) { if (/^a5-/.test(id)) return 'a-retine'; if (/^phy-/.test(id)) return 'a-physiologie'; if (/^ex-/.test(id)) { var x = id.slice(3); return ['oct', 'topographie', 'champs-visuels', 'speculaire'].indexOf(x) >= 0 ? 'a-imagerie' : 'a-examen'; } return id; },
  mod: function (id) { if (/^(a5|phy|ex)-/.test(id)) return 'A'; if (id === 'b-bases') return 'B'; if (id === 'c-bases') return 'C'; return Mods.ofId(id) || 'C'; }, // prefixes: MODS in src/core.js ('p-' never matches 'phy-')
  recog: function (rid) { return ((OPH.A && OPH.A.recog) || []).filter(function (r) { return r.id === rid; })[0] || null; },
  keys: function (mod) { return Object.keys(OPH.hy || {}).filter(function (k) { return (!mod || HY.mod(k) === mod) && Mods.keyOk(k); }); },
  essentials: function (id, title) {
    var h = HY.get(id); if (!h || !h.essentials) return '';
    return '<div class="hy-box"><div class="hy-h"><span class="hy-badge">High yield</span><b>' + U.esc(title || t('hy.title')) + '</b></div><ul class="hy-list">' + h.essentials.map(function (s) { return '<li>' + U.md(s) + '</li>'; }).join('') + '</ul></div>';
  },
  parseCloze: function (s) {
    var m = s.match(/\[\[([^\]]+)\]\]/); if (!m) return null;
    var parts = m[1].split('|').map(function (x) { return x.trim(); });
    return { before: s.slice(0, m.index), after: s.slice(m.index + m[0].length), answer: parts[0], ok: parts.map(function (x) { return x.toLowerCase(); }) };
  }
};

/* ---------- generic one-at-a-time runner ---------- */
function Runner(host, items, opts) {
  var st = { i: 0, ok: 0, done: [] };
  function head() { return '<div class="run-head"><span class="eyebrow">' + U.esc(opts.title) + '</span><span class="mono small">' + Math.min(st.i + 1, items.length) + ' / ' + items.length + '</span></div><div class="pbar"><i style="width:' + (100 * st.i / Math.max(1, items.length)) + '%"></i></div>'; }
  function draw() {
    if (st.i >= items.length) {
      var pct = items.length ? Math.round(100 * st.ok / items.length) : 0;
      host.innerHTML = '<div class="card stack run-end"><div class="eyebrow">' + U.esc(t('run.done', { t: opts.title })) + '</div><div class="acuity-big">' + st.ok + ' / ' + items.length + '</div><p class="small muted">' + (pct >= 80 ? t('run.p80') : pct >= 50 ? t('run.p50') : t('run.p0')) + '</p>' +
        (st.done.filter(function (d) { return !d.ok && d.ref; }).length ? '<div class="small"><b>' + t('run.torev') + '</b> ' + st.done.filter(function (d) { return !d.ok && d.ref; }).map(function (d) { return '<a href="#' + HY.href(d.ref) + '">' + U.esc(HY.title(d.ref)) + '</a>'; }).filter(function (v, k, a) { return a.indexOf(v) === k; }).join(' · ') + '</div>' : '') +
        '<div class="row"><button class="btn primary" data-again>' + t('run.again') + '</button>' + (opts.back ? '<a class="btn ghost" href="#' + opts.back + '">' + t('common.back') + '</a>' : '') + '</div></div>';
      if (opts.onEnd) opts.onEnd(st);
      return;
    }
    host.innerHTML = '<div class="run card">' + head() + '<div data-body></div></div>';
    opts.render(items[st.i], U.$('[data-body]', host), function (ok, ref) { st.done.push({ ok: ok, ref: ref }); if (ok) st.ok++; }, function () { st.i++; draw(); });
  }
  host.onclick = function (ev) { if (ev.target.closest('[data-again]')) { if (opts.reload) items = opts.reload(); st = { i: 0, ok: 0, done: [] }; draw(); } };
  draw();
}
function nextBtn(label) { return '<div class="row"><button type="button" class="btn primary" data-next>' + (label || t('common.next')) + '</button></div>'; }

/* ---------- mots troués (cloze) ---------- */
var Cloze = {
  pool: function (mod, onlyKey) {
    var out = [];
    HY.keys(mod).forEach(function (k) { if (onlyKey && k !== onlyKey) return; (OPH.hy[k].cloze || []).forEach(function (s, i) { var c = HY.parseCloze(s); if (c) out.push({ id: k + '#' + i, key: k, c: c }); }); });
    return out;
  },
  distractors: function (item, n) {
    var mod = HY.mod(item.key), all = Cloze.pool(mod).map(function (x) { return x.c.answer; }), seen = {}, ans = item.c.answer.toLowerCase();
    var cands = all.filter(function (a) { var l = a.toLowerCase(); if (seen[l] || item.c.ok.indexOf(l) >= 0 || l === ans) return false; seen[l] = 1; return true; });
    var isNum = /\d/.test(item.c.answer);
    cands.sort(function (a, b) { var sa = (/\d/.test(a) === isNum ? 0 : 10) + Math.abs(a.length - item.c.answer.length) / 4, sb = (/\d/.test(b) === isNum ? 0 : 10) + Math.abs(b.length - item.c.answer.length) / 4; return sa - sb; });
    return U.shuffle(cands.slice(0, 10)).slice(0, n);
  },
  render: function (item, body, record, next) {
    var opts = U.shuffle([item.c.answer].concat(Cloze.distractors(item, 3)));
    body.innerHTML = '<p class="cloze-s">' + U.esc(item.c.before) + '<span class="blank" data-blank>______</span>' + U.esc(item.c.after) + '</p>' +
      '<div class="chips cloze-opts">' + opts.map(function (o) { return '<button type="button" class="chip big" data-o="' + U.esc(o) + '">' + U.esc(o) + '</button>'; }).join('') + '<button type="button" class="chip big ghost" data-o="">' + t('quiz.idk') + '</button></div><div data-fb></div>';
    body.onclick = function (ev) {
      var b = ev.target.closest('[data-o]'); if (b && !body._done) {
        body._done = true; var v = b.getAttribute('data-o'), ok = !!v && item.c.ok.indexOf(v.toLowerCase()) >= 0;
        U.$$('[data-o]', body).forEach(function (x) { x.disabled = true; var xv = x.getAttribute('data-o'); if (xv && item.c.ok.indexOf(xv.toLowerCase()) >= 0) x.classList.add('correct'); else if (x === b) x.classList.add('wrong'); });
        var bl = U.$('[data-blank]', body); bl.textContent = item.c.answer; bl.classList.add(ok ? 'ok' : 'bad');
        Store.p.cloze = Store.p.cloze || {}; Store.p.cloze[item.id] = { ok: ok ? 1 : 0, t: Date.now() }; Store.touch();
        record(ok, item.key);
        U.$('[data-fb]', body).innerHTML = '<div class="feedback ' + (ok ? 'ok' : 'bad') + '"><div class="verdict">' + (ok ? t('quiz.v.ok') : U.esc(t('cloze.answer', { a: item.c.answer }))) + '</div><div class="small"><a href="#' + HY.href(item.key) + '">' + U.esc(HY.title(item.key)) + '</a></div>' + nextBtn() + '</div>';
        var nb = U.$('[data-next]', body); if (nb) nb.focus({ preventScroll: true });
        return;
      }
      if (ev.target.closest('[data-next]')) { body._done = false; next(); }
    };
  },
  start: function (host, mod, n, onlyKey, back) {
    var make = function () {
      var pool = Cloze.pool(mod, onlyKey), score = function (x) { var r = Store.p.cloze && Store.p.cloze[x.id]; return r ? (r.ok ? 2 : 0) : 1; };
      pool = U.shuffle(pool).sort(function (a, b) { return score(a) - score(b); });
      return pool.slice(0, n || 10);
    };
    var items = make();
    if (!items.length) { host.innerHTML = '<div class="empty">' + t('cloze.soon') + '</div>'; return; }
    Runner(host, items, { title: t('game.cloze'), render: Cloze.render, reload: make, back: back });
  }
};

/* ---------- flashcards with spaced repetition (Leitner) ---------- */
var SRS = {
  INT: [0, 0.5, 1, 2, 4, 8].map(function (d) { return d * 864e5; }),
  decks: { patron: t('deck.patron'), images: t('deck.images'), essentiel: t('deck.essentiel'), drapeaux: t('deck.drapeaux'), mnemo: t('deck.mnemo'), vocab: t('deck.vocab') },
  all: function () {
    if (SRS._all) return SRS._all;
    var out = [];
    OPH.fiches.forEach(function (f) {
      if (!Mods.ficheOk(f)) return; // modules not live (LIVE_MODULES) and fiches outside ORDER stay out of the review decks
      f.pearls.forEach(function (p, i) { out.push({ id: 'p:' + f.id + ':' + i, deck: 'patron', mod: f.module, ref: f.id, front: p.q, back: p.a }); });
      out.push({ id: 'r:' + f.id, deck: 'drapeaux', mod: f.module, ref: f.id, front: t('srs.redflags', { t: f.title }), list: f.redFlags });
      if (f.mnemonic) out.push({ id: 'm:' + f.id, deck: 'mnemo', mod: f.module, ref: f.id, front: f.mnemonic.title + ' (' + f.title + ')', back: f.mnemonic.text });
    });
    ((OPH.A && OPH.A.recog) || []).forEach(function (r) { if (r.pearl) out.push({ id: 'p:a5-' + r.id, deck: 'patron', mod: 'A', ref: 'a5-' + r.id, front: r.pearl.q, back: r.pearl.a }); });
    Object.keys(OPH.hy || {}).forEach(function (k) { var h = OPH.hy[k]; if (h.essentials && Mods.keyOk(k)) out.push({ id: 'e:' + k, deck: 'essentiel', mod: HY.mod(k), ref: k, front: t('srs.essential', { t: HY.title(k) }), list: h.essentials }); });
    var keyTitle = function (k) { return /^a5-/.test(k) ? HY.title(k) : D.fiche(k) ? D.fiche(k).title : null; };
    Object.keys(OPH.photos || {}).forEach(function (k) {
      var tt = Mods.keyOk(k) && keyTitle(k); if (!tt) return;
      (OPH.photos[k] || []).forEach(function (p) { if (D.cat(p.id) && !Photo.marked(p.id)) out.push({ id: 'i:' + k + ':' + p.id, deck: 'images', mod: /^a5-/.test(k) ? 'A' : D.fiche(k).module, ref: k, img: p.id, front: t('srs.whatimg'), hint: p.look, back: '**' + tt + '** : ' + p.caption, list: p.reveal }); });
    });
    var gl = OPH.glossary || {};
    Object.keys(gl).forEach(function (term) { out.push({ id: 'v:' + term, deck: 'vocab', mod: '', ref: null, front: term, back: gl[term] }); });
    SRS._all = out; return out;
  },
  state: function (id) { return (Store.p.srs || {})[id] || null; },
  due: function (c, now) { var s = SRS.state(c.id); return s && s.due <= now; },
  queue: function (decks, mod, newLimit) {
    var now = Date.now(), cards = SRS.all().filter(function (c) { return decks.indexOf(c.deck) >= 0 && (!mod || !c.mod || c.mod === mod); });
    var due = cards.filter(function (c) { return SRS.due(c, now); }).sort(function (a, b) { return SRS.state(a.id).due - SRS.state(b.id).due; });
    var fresh = U.shuffle(cards.filter(function (c) { return !SRS.state(c.id); })).slice(0, newLimit == null ? 15 : newLimit);
    return due.concat(fresh);
  },
  counts: function (decks, mod) {
    var now = Date.now(), cards = SRS.all().filter(function (c) { return decks.indexOf(c.deck) >= 0 && (!mod || !c.mod || c.mod === mod); });
    var r = { total: cards.length, seen: 0, due: 0, known: 0 };
    cards.forEach(function (c) { var s = SRS.state(c.id); if (s) { r.seen++; if (s.due <= now) r.due++; if (s.b >= 3) r.known++; } });
    return r;
  },
  rate: function (c, g) { // g: 0 = je ne savais pas, 1 = hésitant, 2 = je savais
    Store.p.srs = Store.p.srs || {};
    var s = Store.p.srs[c.id] || { b: 0, n: 0 };
    if (g === 0) s.b = 0; else if (g === 1) s.b = Math.max(1, s.b); else s.b = Math.min(5, s.b + 1);
    s.n++; s.t = Date.now(); s.due = s.t + (g === 0 ? 2 * 60e3 : g === 1 ? Math.max(6 * 36e5, SRS.INT[s.b] / 2) : SRS.INT[s.b]);
    Store.p.srs[c.id] = s; Store.touch();
  },
  face: function (c, back) {
    var scope = Gloss.scope();
    var img = c.img && D.cat(c.img) ? '<button type="button" class="fc-img" data-act="lightbox" data-id="' + c.img + '" data-cap="' + (back ? U.esc(D.cat(c.img).title) : t('img.hiddencap')) + '"' + (back ? '' : ' data-quiz="1"') + '><img src="' + (back ? Photo.src(c.img) : Photo.pre(c.img)) + '" alt="' + t('img.clin') + '"></button>' : '';
    if (!back) return img + '<div class="fc-q">' + U.md(c.front) + '</div>' + (c.hint ? '<details class="fc-hint"><summary>' + t('srs.hint') + '</summary><span class="small">' + U.md(c.hint) + '</span></details>' : '');
    return img + '<div class="fc-q small muted">' + U.md(c.front) + '</div>' + (c.back ? '<div class="fc-a">' + T(c.back, scope) + '</div>' : '') + (c.list ? '<ul class="blist fc-list">' + c.list.map(function (x) { return '<li>' + T(x, scope) + '</li>'; }).join('') + '</ul>' : '') +
      (c.img && D.cat(c.img) ? Photo.credit(D.cat(c.img)) : '') + (c.ref ? '<div class="small"><a href="#' + HY.href(c.ref) + '">' + U.esc(t('srs.open', { t: HY.title(c.ref) })) + '</a></div>' : '');
  },
  run: function (host, cards, title, back) {
    if (!cards.length) { host.innerHTML = '<div class="card stack"><b>' + t('srs.empty') + '</b><span class="small muted">' + t('srs.empty.d') + '</span>' + (back ? '<a class="btn" href="#' + back + '">' + t('common.back') + '</a>' : '') + '</div>'; return; }
    var q = cards.slice(), st = { flipped: false, n: 0, known: 0, total: cards.length };
    function draw() {
      if (!q.length) { host.innerHTML = '<div class="card stack run-end"><div class="eyebrow">' + U.esc(t('srs.session.done', { t: title })) + '</div><div class="acuity-big">' + st.known + ' / ' + st.total + '</div><p class="small muted">' + t('srs.session.d') + '</p><div class="row">' + (back ? '<a class="btn primary" href="#' + back + '">' + t('srs.finish') + '</a>' : '') + '</div></div>'; return; }
      var c = q[0];
      host.innerHTML = '<div class="run card"><div class="run-head"><span class="eyebrow">' + U.esc(title) + ' · ' + U.esc(SRS.decks[c.deck] || '') + '</span><span class="mono small">' + t('srs.left', { n: q.length }) + '</span></div><div class="pbar"><i style="width:' + (100 * (st.total - q.length) / Math.max(1, st.total)) + '%"></i></div>' +
        '<div class="fc' + (st.flipped ? ' flipped' : '') + '" data-fc><div class="fc-face">' + SRS.face(c, st.flipped) + '</div></div>' +
        (st.flipped ? '<div class="fc-rate" role="group" aria-label="' + t('srs.rate.aria') + '"><button type="button" class="btn rate0" data-g="0"><kbd>1</kbd> ' + t('srs.r0') + '</button><button type="button" class="btn rate1" data-g="1"><kbd>2</kbd> ' + t('srs.r1') + '</button><button type="button" class="btn rate2" data-g="2"><kbd>3</kbd> ' + t('srs.r2') + '</button></div>' : '<div class="row"><button type="button" class="btn primary" data-flip><kbd>' + t('srs.space') + '</kbd> ' + t('srs.flip') + '</button></div>') + '</div>';
    }
    function rate(g) { var c = q.shift(); SRS.rate(c, g); if (g === 2) st.known++; if (g === 0) q.push(c); st.flipped = false; draw(); }
    host.onclick = function (ev) {
      if (ev.target.closest('[data-act="lightbox"]')) return;
      if (ev.target.closest('[data-flip]') || (!st.flipped && ev.target.closest('[data-fc]') && !ev.target.closest('details'))) { st.flipped = true; draw(); return; }
      var g = ev.target.closest('[data-g]'); if (g) rate(+g.getAttribute('data-g'));
    };
    var key = function (ev) { if (!document.body.contains(host) || /input|textarea|select/i.test((ev.target.tagName || ''))) return; if (!st.flipped && (ev.key === ' ' || ev.key === 'Enter')) { ev.preventDefault(); st.flipped = true; draw(); } else if (st.flipped && /^[123]$/.test(ev.key)) rate(+ev.key - 1); };
    document.addEventListener('keydown', key); host._cleanup = function () { document.removeEventListener('keydown', key); };
    draw();
    return host._cleanup;
  }
};

/* ---------- game: quel diagnostic ? (authentic images) ---------- */
var ImgGame = {
  pool: function (mod) {
    var out = [], byPhoto = {};
    Object.keys(OPH.photos || {}).forEach(function (k) {
      var m = /^a5-/.test(k) ? 'A' : (D.fiche(k) ? D.fiche(k).module : null); if (!m || !Mods.keyOk(k)) return;
      (OPH.photos[k] || []).forEach(function (p) { (byPhoto[p.id] = byPhoto[p.id] || []).push(k); if ((!mod || m === mod) && !Photo.marked(p.id)) out.push({ key: k, p: p, mod: m }); });
    });
    out.forEach(function (x) { x.keys = byPhoto[x.p.id]; });
    return out;
  },
  render: function (it, body, record, next) {
    var keys = Object.keys(OPH.photos).filter(function (k) { return (/^a5-/.test(k) ? 'A' : (D.fiche(k) ? D.fiche(k).module : null)) === it.mod && it.keys.indexOf(k) < 0; });
    var opts = U.shuffle([it.key].concat(U.shuffle(keys).slice(0, 3)));
    body.innerHTML = '<div class="game-img"><button type="button" class="ph-img" data-act="lightbox" data-id="' + it.p.id + '" data-cap="' + t('img.hiddencap') + '" data-quiz="1"><img src="' + Photo.pre(it.p.id) + '"' + Photo.preAttr(it.p.id) + ' alt="' + t('img.toid') + '"></button></div><p class="small muted">' + t('game.img.q') + '</p>' +
      '<div class="opts">' + opts.map(function (k, j) { return '<button type="button" class="opt" data-k="' + k + '"><span class="key">' + (j + 1) + '</span><span>' + U.esc(HY.title(/^a5-/.test(k) ? k : k)) + '</span></button>'; }).join('') + '</div><div data-fb></div>';
    body.onclick = function (ev) {
      var b = ev.target.closest('[data-k]'); if (b && !body._done) {
        body._done = true; var k = b.getAttribute('data-k'), ok = it.keys.indexOf(k) >= 0;
        Photo.unveil(body); U.$$('[data-k]', body).forEach(function (x) { x.disabled = true; if (it.keys.indexOf(x.getAttribute('data-k')) >= 0) x.classList.add('correct'); else if (x === b) x.classList.add('wrong'); });
        record(ok, it.key);
        Store.p.games = Store.p.games || {}; var g = Store.p.games.img || { best: 0, cur: 0 }; g.cur = ok ? g.cur + 1 : 0; g.best = Math.max(g.best, g.cur); g.t = Date.now(); Store.p.games.img = g; Store.touch();
        U.$('[data-fb]', body).innerHTML = '<div class="feedback ' + (ok ? 'ok' : 'bad') + '"><div class="verdict">' + (ok ? t('quiz.v.ok') : U.esc(t('game.img.was', { t: HY.title(it.key) }))) + (g.cur > 1 ? t('game.streak', { n: g.cur }) : '') + '</div>' + Photo.card(it.p) + '<div class="small"><a href="#' + HY.href(it.key) + '">' + t('game.openfiche') + '</a> · ' + t('game.best', { n: g.best }) + '</div>' + nextBtn() + '</div>';
        return;
      }
      if (ev.target.closest('[data-next]')) { body._done = false; next(); }
    };
  },
  start: function (host, mod, n, back) {
    var make = function () { return U.shuffle(ImgGame.pool(mod)).slice(0, n || 10); };
    var items = make(); if (!items.length) { host.innerHTML = '<div class="empty">' + t('game.img.none') + '</div>'; return; }
    Runner(host, items, { title: t('game.img'), render: ImgGame.render, reload: make, back: back });
  }
};

/* ---------- game: urgent ou pas ? (triage) ---------- */
var URG = { urgent: t('urg.urgent'), rapide: t('urg.rapide'), routine: t('urg.routine') };
var Triage = {
  pool: function (mod) { var out = []; HY.keys(mod).forEach(function (k) { (OPH.hy[k].triage || []).forEach(function (t, i) { out.push({ id: k + '#' + i, key: k, t: t }); }); }); return out; },
  render: function (it, body, record, next) {
    body.innerHTML = '<p class="triage-s">' + U.esc(it.t.s) + '</p><p class="small muted">' + t('tri.q') + '</p><div class="triage-btns">' + ['urgent', 'rapide', 'routine'].map(function (u) { return '<button type="button" class="btn tri-' + u + '" data-u="' + u + '">' + URG[u] + '</button>'; }).join('') + '</div><div data-fb></div>';
    body.onclick = function (ev) {
      var b = ev.target.closest('[data-u]'); if (b && !body._done) {
        body._done = true; var ok = b.getAttribute('data-u') === it.t.u;
        U.$$('[data-u]', body).forEach(function (x) { x.disabled = true; if (x.getAttribute('data-u') === it.t.u) x.classList.add('correct'); else if (x === b) x.classList.add('wrong'); });
        record(ok, it.key);
        U.$('[data-fb]', body).innerHTML = '<div class="feedback ' + (ok ? 'ok' : 'bad') + '"><div class="verdict">' + (ok ? t('tri.ok') : t('tri.answer', { a: URG[it.t.u] })) + '</div><div>' + T(it.t.why, Gloss.scope()) + '</div><div class="small"><a href="#' + HY.href(it.key) + '">' + U.esc(HY.title(it.key)) + '</a></div>' + nextBtn() + '</div>';
        return;
      }
      if (ev.target.closest('[data-next]')) { body._done = false; next(); }
    };
  },
  start: function (host, mod, n, onlyKey, back) {
    var make = function () { var p = Triage.pool(mod).filter(function (x) { return !onlyKey || x.key === onlyKey; }); return U.shuffle(p).slice(0, n || 10); };
    var items = make(); if (!items.length) { host.innerHTML = '<div class="empty">' + t('tri.soon') + '</div>'; return; }
    Runner(host, items, { title: t('game.tri'), render: Triage.render, reload: make, back: back });
  }
};

/* ---------- game: associe (tap-to-match cues ↔ diagnoses) ---------- */
var Match = {
  start: function (host, mod, back) {
    function round() {
      var keys = U.shuffle(HY.keys(mod).filter(function (k) { return (OPH.hy[k].cues || []).length; })).slice(0, 5);
      if (keys.length < 3) { host.innerHTML = '<div class="empty">' + t('match.few') + '</div>'; return; }
      var left = U.shuffle(keys.map(function (k) { var c = OPH.hy[k].cues; return { k: k, t: c[Math.floor(Math.random() * c.length)] }; })), right = U.shuffle(keys.slice());
      var st = { sel: null, done: 0, miss: 0, t0: Date.now() };
      host.innerHTML = '<div class="run card"><div class="run-head"><span class="eyebrow">' + t('match.h') + '</span><span class="mono small" data-score>0 / ' + keys.length + '</span></div><p class="small muted">' + t('match.d') + '</p><div class="match"><div class="mcol">' +
        left.map(function (x) { return '<button type="button" class="mcard cue" data-cue="' + x.k + '">' + U.esc(x.t) + '</button>'; }).join('') + '</div><div class="mcol">' +
        right.map(function (k) { return '<button type="button" class="mcard dx" data-dx="' + k + '">' + U.esc(HY.title(k)) + '</button>'; }).join('') + '</div></div><div data-fb></div></div>';
      host.onclick = function (ev) {
        var c = ev.target.closest('[data-cue]'), d = ev.target.closest('[data-dx]');
        if (c && !c.disabled) { U.$$('[data-cue]', host).forEach(function (x) { x.classList.remove('sel'); }); c.classList.add('sel'); st.sel = c; return; }
        if (d && !d.disabled) {
          if (!st.sel) { U.toast(t('match.first')); return; }
          if (st.sel.getAttribute('data-cue') === d.getAttribute('data-dx')) { st.sel.disabled = d.disabled = true; st.sel.classList.remove('sel'); st.sel.classList.add('matched'); d.classList.add('matched'); st.sel = null; st.done++; }
          else { st.miss++; d.classList.add('nope'); setTimeout(function () { d.classList.remove('nope'); }, 450); }
          U.$('[data-score]', host).textContent = st.done + ' / ' + keys.length;
          if (st.done === keys.length) {
            var sec = Math.round((Date.now() - st.t0) / 1000);
            Store.p.games = Store.p.games || {}; var g = Store.p.games.match || { n: 0 }; g.n++; g.last = { miss: st.miss, sec: sec }; g.t = Date.now(); Store.p.games.match = g; Store.touch();
            U.$('[data-fb]', host).innerHTML = '<div class="feedback ok"><div class="verdict">' + t('match.done', { k: keys.length, s: sec, n: st.miss }) + '</div><div class="row"><button class="btn primary" data-round>' + t('match.new') + '</button>' + (back ? '<a class="btn ghost" href="#' + back + '">' + t('common.back') + '</a>' : '') + '</div></div>';
          }
          return;
        }
        if (ev.target.closest('[data-round]')) round();
      };
    }
    round();
  }
};

/* ---------- error reports ---------- */
var Report = {
  html: function (where) {
    return '<div class="report" data-report="' + U.esc(where) + '"><button type="button" class="btn sm ghost" data-act="report-open">' + t('rep.open') + '</button><div data-rform hidden><label class="small" for="rp-' + U.esc(where) + '">' + t('rep.q') + '</label><textarea id="rp-' + U.esc(where) + '" rows="3" maxlength="1200"></textarea><div class="row"><button type="button" class="btn sm primary" data-act="report-send">' + t('rep.save') + '</button><button type="button" class="btn sm ghost" data-act="report-cancel">' + t('common.cancel') + '</button></div></div></div>';
  },
  save: function (where, text) {
    var rec = { where: where, text: text, t: Date.now() };
    Store.p.reports = (Store.p.reports || []).concat([rec]).slice(-50); Store.touch();
    if (Store.db && Store.uid) { try { Store.db.collection('data/users/' + Store.uid).doc('report-' + rec.t).set(rec).catch(function () { }); } catch (e) { } }
  }
};
Actions['report-open'] = function (el) { var f = U.$('[data-rform]', el.closest('[data-report]')); f.hidden = false; el.hidden = true; U.$('textarea', f).focus(); };
Actions['report-cancel'] = function (el) { var r = el.closest('[data-report]'); U.$('[data-rform]', r).hidden = true; U.$('[data-act="report-open"]', r).hidden = false; };
Actions['report-send'] = function (el) { var r = el.closest('[data-report]'), ta = U.$('textarea', r), v = (ta.value || '').trim(); if (!v) { U.toast(t('rep.empty')); return; } Report.save(r.getAttribute('data-report'), v); ta.value = ''; Actions['report-cancel'](el); U.toast(t('rep.saved')); };
function reviewMeta(where) {
  return '<div class="meta-box"><div class="small">' + t('meta.review') + '</div>' + Report.html(where) + '</div>';
}

/* ---------- views: réviser hub and game routes ---------- */
function modSeg(cur) { return '<div class="seg" data-modseg role="radiogroup" aria-label="Module">' + [['', t('modseg.all')], ['A', t('modseg.A')]].concat(Mods.shown().map(function (m) { return [m, t('modseg.' + m)]; })).map(function (x) { return '<button type="button" data-act="setmod" data-v="' + x[0] + '" aria-pressed="' + (cur === x[0]) + '">' + x[1] + '</button>'; }).join('') + '</div>'; }
Actions['quiz-wrong'] = function () { var mod = Settings.get().mod; Quiz.start(mod ? { modules: [mod], wrong: true } : { wrong: true }, t('rev.wrong')); };
Actions.setmod = function (el) { Settings.set('mod', el.getAttribute('data-v')); Router.refresh(true); };
var DAILY = ['patron', 'images', 'drapeaux', 'essentiel'];
Views.reviser = {
  title: t('nav.review'), render: function () {
    var mod = Settings.get().mod, c = SRS.counts(DAILY, mod), q = SRS.queue(DAILY, mod, 15);
    var nCloze = Cloze.pool(mod).length, nTri = Triage.pool(mod).length, nImg = ImgGame.pool(mod).length;
    var nErr = Prog.qs(mod).filter(function (qq) { var a = Store.p.answers[qq.id]; return a && (!a.last || a.conf === 'unsure'); }).length;
    var errTile = nErr ? '<button type="button" class="mode-tile err-tile" data-act="quiz-wrong"><span class="mode-ic" aria-hidden="true">↺</span><span class="stack" style="gap:2px"><b>' + t('rev.wrong') + '</b><span class="small muted">' + t('rev.wrong.d') + '</span><span class="xs mono">' + t('rev.nq', { n: nErr }) + '</span></span></button>' : '';
    var R0 = window.OPH_RESTRICTED || {}, pic = function (id) { return D.cat(id) && !R0[id] ? '<img src="' + Photo.src(id) + '" alt="" loading="lazy">' : ''; };
    var VIS = { cartes: pic('OPH-001'), 'jeu-images': pic('OPH-057') || pic('OPH-002'), cas: pic('OPH-131') };
    var tile = function (href, k, ttl, d, n) { return '<a class="mode-tile t-' + href + '" href="#' + href + '"><span class="mode-ic' + (VIS[href] ? ' pic' : '') + '" aria-hidden="true">' + (VIS[href] || k) + '</span><span class="stack" style="gap:2px"><b>' + ttl + '</b><span class="small muted">' + d + '</span>' + (n != null ? '<span class="xs mono">' + n + '</span>' : '') + '</span></a>'; };
    return '<div class="page">' + crumbs([[t('nav.home'), 'accueil'], [t('nav.review'), null]]) + '<div class="phead"><div class="eyebrow">' + t('rev.eyebrow') + '</div><h1>' + t('rev.h1') + '</h1><p class="muted" style="max-width:62ch">' + t('rev.lead') + '</p></div>' + Later.card('rev') + modSeg(mod) +
      '<div class="today card"><div class="stack" style="gap:4px"><div class="eyebrow">' + t('rev.today') + '</div><b class="today-n">' + t('rev.ncards', { n: q.length }) + '</b><span class="small muted">' + t('rev.today.d', { due: c.due, fresh: Math.max(0, q.length - c.due), known: c.known, total: c.total }) + '</span></div><a class="btn primary" href="#cartes">' + t('rev.start') + '</a></div>' +
      '<div class="mode-grid">' + errTile +
      tile('cartes', '▤', t('game.cards'), t('rev.cards.d'), t('rev.ncards2', { n: c.total })) +
      tile('mots-troues', '▁', t('game.cloze'), t('rev.cloze.d'), t('rev.nphr', { n: nCloze })) +
      tile('jeu-images', '◉', t('game.img'), t('rev.img.d'), t('rev.nimg', { n: nImg })) +
      tile('triage', '⚑', t('game.tri'), t('rev.tri.d'), t('rev.nvig', { n: nTri })) +
      tile('associe', '⇄', t('game.match'), t('rev.match.d'), null) +
      tile('quiz', '✓', t('rev.mcq'), t('rev.mcq.d'), t('rev.nq', { n: Prog.qs().length })) +
      tile('cas', '➜', t('rev.cases'), t('rev.cases.d'), t('rev.ncases', { n: OPH.cases.length })) +
      tile('cartes-vocab', 'Aa', t('deck.vocab'), t('rev.vocab.d'), t('rev.nterms', { n: Object.keys(OPH.glossary || {}).length })) +
      (window.Sosies && Views.sosies && Sosies.pool().length ? tile('sosies', 'A|B', t('sos.h'), t('sos.d'), t('sos.n', { n: Sosies.pool().length }) + ' · ' + t('sos.proto')) : '') +
      '</div></div>';
  }
};
function gameView(title, starter) { return { title: title, keep: false, render: function () { return '<div class="page">' + crumbs([[t('nav.review'), 'reviser'], [title, null]]) + '<h1 class="sr-only">' + U.esc(title) + '</h1>' + modSeg(Settings.get().mod) + '<div data-game></div></div>'; }, after: function (host) { return starter(U.$('[data-game]', host), Settings.get().mod); } }; }
Views.cartes = gameView(t('game.cards'), function (el, mod) {
  var decks = DAILY.slice(), sel = '<div class="chips deck-chips">' + DAILY.map(function (d) { return '<button type="button" class="chip" data-deck="' + d + '" aria-pressed="true">' + SRS.decks[d] + '</button>'; }).join('') + '</div><div data-run></div>';
  el.innerHTML = sel; var run = U.$('[data-run]', el), cleanup = null;
  function go() { if (cleanup) cleanup(); cleanup = SRS.run(run, SRS.queue(decks, mod, 15), t('game.cards'), 'reviser'); }
  el.addEventListener('click', function (ev) { var b = ev.target.closest('[data-deck]'); if (!b) return; var d = b.getAttribute('data-deck'), i = decks.indexOf(d); if (i >= 0 && decks.length > 1) decks.splice(i, 1); else if (i < 0) decks.push(d); b.setAttribute('aria-pressed', String(decks.indexOf(d) >= 0)); go(); });
  go(); return function () { if (cleanup) cleanup(); };
});
Views['cartes-vocab'] = gameView(t('deck.vocab'), function (el, mod) { return SRS.run(el, SRS.queue(['vocab'], '', 20), t('deck.vocab'), 'reviser'); });
Views['mots-troues'] = gameView(t('game.cloze'), function (el, mod) { Cloze.start(el, mod, 10, null, 'reviser'); });
Views['jeu-images'] = gameView(t('game.img'), function (el, mod) { ImgGame.start(el, mod, 10, 'reviser'); });
Views.triage = gameView(t('game.tri'), function (el, mod) { Triage.start(el, mod, 10, null, 'reviser'); });
Views.associe = gameView(t('game.match'), function (el, mod) { Match.start(el, mod, 'reviser'); });

/* ---------- inline trainers inside a fiche / section ---------- */
function trainBlock(key, opts) {
  opts = opts || {};
  var h = HY.get(key), parts = [];
  if (h && h.triage && h.triage.length && opts.triage !== false) parts.push('<div class="stack"><h3 class="h4">' + t('train.tri') + '</h3><div data-inline-triage="' + key + '"></div></div>');
  if (h && h.cloze && h.cloze.length) parts.push('<div class="stack"><h3 class="h4">' + t('train.cloze') + '</h3><div data-inline-cloze="' + key + '"></div></div>');
  return parts.join('');
}
function mountTrainers(host) {
  U.$$('[data-inline-cloze]', host).forEach(function (el) { Cloze.start(el, '', 5, el.getAttribute('data-inline-cloze')); });
  U.$$('[data-inline-triage]', host).forEach(function (el) { Triage.start(el, '', 3, el.getAttribute('data-inline-triage')); });
}

/* ---------- photo carousel (big image first) ---------- */
Photo.carousel = function (list, opts) {
  opts = opts || {};
  if (!list || !list.length) return '';
  list = list.filter(function (p) { return !Photo.marked(p.id); }).concat(list.filter(function (p) { return Photo.marked(p.id); })); // worked examples last: the first slide stays a question
  var id = 'car' + Math.floor(Math.random() * 1e7);
  return '<div class="carousel" data-car="' + id + '" data-i="0">' + list.map(function (p, i) { return '<div class="car-slide"' + (i ? ' hidden' : '') + ' data-slide="' + i + '">' + Photo.card(p, opts) + '</div>'; }).join('') +
    (list.length > 1 ? '<div class="car-nav"><button type="button" class="btn sm" data-car-step="-1" aria-label="' + t('car.prev') + '">‹</button><span class="mono small" data-car-count>1 / ' + list.length + '</span><button type="button" class="btn sm" data-car-step="1" aria-label="' + t('car.next') + '">›</button></div><div class="car-thumbs">' +
      list.map(function (p, i) { return '<button type="button" class="car-th' + (i ? '' : ' on') + '" data-car-go="' + i + '" aria-label="' + t('car.n', { n: i + 1 }) + '"><img loading="lazy" src="' + (opts.voir || opts.quiz || (p.reveal && p.reveal.length) ? Photo.pre(p.id) : Photo.src(p.id)) + '" alt=""></button>'; }).join('') + '</div>' : '') + '</div>';
};
document.addEventListener('click', function (ev) {
  var b = ev.target.closest && ev.target.closest('[data-car-step],[data-car-go]'); if (!b) return;
  var car = b.closest('[data-car]'), slides = U.$$('[data-slide]', car), i = +car.getAttribute('data-i');
  var n = b.hasAttribute('data-car-go') ? +b.getAttribute('data-car-go') : (i + (+b.getAttribute('data-car-step')) + slides.length) % slides.length;
  slides.forEach(function (s, k) { s.hidden = k !== n; }); car.setAttribute('data-i', n);
  var cnt = U.$('[data-car-count]', car); if (cnt) cnt.textContent = (n + 1) + ' / ' + slides.length;
  U.$$('[data-car-go]', car).forEach(function (t, k) { t.classList.toggle('on', k === n); });
});

/* ---------- progression view ---------- */
Views.progression = {
  title: t('nav.progress'), render: function () {
    var all = Prog.stat(), ac = Prog.acuity(all.mastery), s = Settings.get();
    // optotype chart: one line per shown module, letters smaller line after line (l1…l8 in src/styles.css)
    var OPTO = ['A', 'B&nbsp;F', 'C&nbsp;P&nbsp;Z', 'D&nbsp;E&nbsp;F&nbsp;P', 'E&nbsp;F&nbsp;P&nbsp;Z', 'F&nbsp;P&nbsp;Z&nbsp;E&nbsp;D', 'P&nbsp;Z&nbsp;E&nbsp;D&nbsp;F', 'Z&nbsp;E&nbsp;D&nbsp;F&nbsp;P&nbsp;C'];
    var lines = ['A'].concat(Mods.shown()).map(function (m, i) { return [m, 'l' + Math.min(i + 1, 8), L.modules[m], 'module-' + m.toLowerCase(), OPTO[Math.min(i, 7)]]; }).map(function (l) {
      var st = Prog.stat(l[0]), a = Prog.acuity(st.mastery), opto = l[4];
      return '<a class="chart-line ' + l[1] + '" href="#' + l[3] + '"><span class="opto">' + opto + '<small>Module ' + l[0] + ' · ' + l[2] + '</small></span><span class="acu">' + a.m + '<br><span class="xs">' + t('prog.line', { a: st.mastered, b: st.shaky, c: st.wrong }) + '</span></span></a>';
    }).join('');
    var c = SRS.counts(Object.keys(SRS.decks), ''), cl = Store.p.cloze || {}, clN = Object.keys(cl).length, clOk = Object.keys(cl).filter(function (k) { return cl[k].ok; }).length;
    var reps = (Store.p.reports || []).slice().reverse();
    var opt = function (act, v, label, cur) { return '<button type="button" data-act="' + act + '" data-v="' + v + '" aria-pressed="' + (cur === v) + '">' + label + '</button>'; };
    return '<div class="page">' + crumbs([[t('nav.home'), 'accueil'], [t('nav.progress'), null]]) + '<div class="phead"><div class="eyebrow">' + t('nav.progress') + '</div><h1>' + t('prog.h1') + '</h1></div>' +
      '<div class="chart" aria-label="' + t('prog.chart.aria') + '">' + lines + '<div class="chart-foot"><span>' + t('prog.acuity') + '<b class="mono">' + ac.m + ' (' + ac.i + ')</b></span><span class="muted">' + t('prog.acuity.d') + '</span></div></div>' +
      '<div class="grid3"><div class="card stack"><div class="eyebrow">' + t('game.cards') + '</div><b class="today-n">' + c.known + ' / ' + c.total + '</b><span class="small muted">' + t('prog.cards.d', { seen: c.seen, due: c.due }) + '</span><a class="btn sm" href="#cartes">' + t('prog.review') + '</a></div>' +
      '<div class="card stack"><div class="eyebrow">' + t('game.cloze') + '</div><b class="today-n">' + clOk + ' / ' + clN + '</b><span class="small muted">' + t('prog.cloze.d') + '</span><a class="btn sm" href="#mots-troues">' + t('prog.continue') + '</a></div>' +
      '<div class="card stack"><div class="eyebrow">' + t('prog.mcq') + '</div><b class="today-n">' + all.answered + ' / ' + all.total + '</b><span class="small muted">' + t('prog.mcq.d', { w: all.wrong, s: all.shaky }) + '</span><a class="btn sm" href="#quiz">' + t('prog.mcq.btn') + '</a></div></div>' +
      '<div class="card stack"><div class="eyebrow">' + t('prog.plan') + '</div>' + Plan.html() + '</div>' +
      '<div class="card stack"><div class="eyebrow">' + t('prog.display') + '</div>' +
      (window.I18N ? '<div class="row"><span class="small" style="min-width:9rem">' + t('i18n.lang') + '</span>' + I18N.switchHtml() + '</div>' : '') +
      '<div class="row"><span class="small" style="min-width:9rem">' + t('depth.aria') + '</span>' + depthSeg(true) + '</div>' +
      '<div class="row"><span class="small" style="min-width:9rem">' + t('prog.size') + '</span><div class="seg sm">' + opt('size', 's', 'A−', s.size) + opt('size', 'm', 'A', s.size) + opt('size', 'l', 'A+', s.size) + opt('size', 'xl', 'A++', s.size) + '</div></div>' +
      '<div class="row"><span class="small" style="min-width:9rem">' + t('prog.theme') + '</span><div class="seg sm">' + opt('theme', 'auto', t('prog.auto'), s.theme) + opt('theme', 'light', t('prog.light'), s.theme) + opt('theme', 'dark', t('prog.dark'), s.theme) + '</div></div>' +
      '<div class="row"><span class="small" style="min-width:9rem">' + t('prog.motion') + '</span><div class="seg sm">' + opt('motion', 'on', t('prog.on'), s.motion ? 'on' : 'off') + opt('motion', 'off', t('prog.off'), s.motion ? 'on' : 'off') + '</div></div>' + (window.Privacy ? Privacy.settingsRow() : '') + '</div>' +
      '<div class="card stack"><div class="eyebrow">' + t('prog.dates') + '</div><p class="small muted">' + t('prog.dates.d') + '</p>' + Plan.rotsHtml() +
      '<div class="row"><button class="btn" data-act="reset-ask">' + t('prog.reset') + '</button><span data-reset></span></div></div>' +
      (reps.length ? '<div class="card stack"><div class="eyebrow">' + t('prog.reports', { n: reps.length }) + '</div><ul class="blist small">' + reps.slice(0, 10).map(function (r) { return '<li><b>' + U.esc(HY.title(r.where) || r.where) + '</b> : ' + U.esc(r.text) + '</li>'; }).join('') + '</ul><span class="xs muted">' + t('prog.reports.d') + '</span><div class="row"><button type="button" class="btn sm" data-act="reports-copy">' + t('rep.copy') + '</button></div></div>' : '') +
      '</div>';
  }
};

/* ---------- apprendre hub (all modules, visual) ---------- */
// D: openly licensed (CC BY-SA 4.0) retinal detachment; C: a real optic disc photo (not an OCT print under the title); E–H: catalogue id to fill by
// the module agent (open licence preferred), empty = plain cover
var COVER = { A: 'OPH-192', B: 'OPH-001', C: 'IMG3-055', D: 'IMG3-034', E: 'IMG3-060', F: 'IMG3-118', G: 'IMG3-080', H: 'IMG3-104' }; // C: advanced glaucomatous disc (CC BY-SA 3.0), E: hyphema (CC BY-SA 2.5), F: optic neuritis MRI (CC BY 2.5), G: retinoblastoma fundus (CC BY 2.5, no child shown), H: eyelid BCC, eye-region crop (CC BY 2.0)
var COVER_POS = { F: 'center 45%;background-size:114% auto', G: 'center 30%', H: '0 80%;background-size:128% auto' }; // keep the lesion in the band; H also hides the source's blank right margin
function coverStyle(m) { return COVER[m] ? 'background-image:url(' + Photo.src(COVER[m]) + ')' + (COVER_POS[m] ? ';background-position:' + COVER_POS[m] : '') : ''; }
/* same cover, fetched only when the card nears the screen (U.lazyBg after each render): the home loads its hero first, not 8 covers below the fold */
function coverAttr(m) { return COVER[m] ? ' style="' + (COVER_POS[m] ? 'background-position:' + COVER_POS[m] : '') + '" data-bg="' + Photo.src(COVER[m]) + '"' : ''; }
var THUMB_ALIAS = { 'a-physiologie': 'a-gonioscopie', 'a-examen': 'a-lampe', 'a-imagerie': 'a-oct', 'a-retine': 'a5-retinopathie-diabetique' };
function thumbFor(key) {
  // real photo first (fiche photos, alias, a photo question on this topic), then the fiche's own schematic; never an empty tile
  var R = window.OPH_RESTRICTED || {}, ok = function (id) { return id && D.cat(id) && !R[id] ? id : null; };
  var p = photosFor(key)[0] || (THUMB_ALIAS[key] && photosFor(THUMB_ALIAS[key])[0]), id = p && ok(p.id);
  if (!id) { var q = OPH.quiz.filter(function (x) { return x.topic === key && x.figure && x.figure.type === 'photo' && ok(x.figure.id); })[0]; id = q && q.figure.id; }
  if (id) return '<img loading="lazy" src="' + Photo.src(id) + '" alt="">';
  var f = D.fiche(key), fig = f && ((f.compare && f.compare.patho && f.compare.patho.figure) || (f.anatomy && f.anatomy.figure));
  if (fig && typeof Figures[fig.type] === 'function') { try { return '<span class="thumb-svg" aria-hidden="true">' + Figures[fig.type](fig, {}).svg.replace(/ role="(img|group)"/, '').replace(/ aria-label="[^"]*"/, '') + '</span>'; } catch (e) { } }
  return '<span class="nothumb" aria-hidden="true"></span>';
}
Views.apprendre = {
  title: t('nav.learn'), render: function () {
    var row = function (id, n, title, sub) { var dot = Prog.ficheDone(id) ? 'done' : (Prog.ficheSeen(id) ? 'seen' : ''); return '<a class="lrow" href="#' + id + '"><span class="lthumb">' + thumbFor(id) + '</span><span class="stack" style="gap:2px;min-width:0"><span class="xs mono muted">' + n + '</span><b>' + U.esc(title) + '</b>' + (sub ? '<span class="xs muted">' + U.esc(sub) + '</span>' : '') + '</span>' + Prog.dot(dot) + '</a>'; };
    var A = A_SECTIONS.map(function (s) { return row(s.id, s.n, s.title, s.blurb); }).join('');
    var mod = function (m) { var cap = CAPS[m]; return (cap ? row(cap, m + '0', t('nav.foundations'), t('learn.first')) : '') + D.ordered(m).map(function (f, i) { return row(f.id, m + (i + 1), I18N.title(f), ''); }).join(''); };
    var dd = Settings.get().depth, col = function (m, title, html) { var s = Prog.stat(m, dd); return '<section class="lcol" id="lcol-' + m + '"><div class="lcover"' + coverAttr(m) + '><span class="eyebrow">Module ' + m + '</span><b>' + title + '</b><span class="xs">' + Later.lvlTxt(s.mastered, s.total, dd) + '</span></div><div class="stack" style="gap:6px">' + html + '</div></section>'; };
    return '<div class="page">' + crumbs([[t('nav.home'), 'accueil'], [t('nav.learn'), null]]) + '<div class="phead"><div class="eyebrow">' + t('learn.eyebrow') + '</div><h1>' + t('learn.h1') + '</h1><p class="muted">' + t('learn.lead') + '</p>' + depthSeg() + '</div>' +
      (Views.investigations ? '<a class="card link inv-banner" href="#investigations"><span class="eyebrow">' + t('brand.method') + '</span><h3>' + t('nav.inv') + '</h3><span class="small muted">' + t('learn.inv.d') + '</span></a>' : '') +
      (Views['ce-soir'] ? '<a class="labo-all" href="#ce-soir">' + (I18N.lang === 'en' ? 'Tonight or Monday? Topics by referral delay\u00a0→' : 'Ce soir ou lundi ? Les fiches par délai de référence\u00a0→') + '</a>' : '') + '<nav class="chips mod-jump" aria-label="' + U.esc(t('learn.jump')) + '">' + ['A'].concat(Mods.shown()).map(function (m) { return '<button type="button" class="chip" data-act="goto" data-target="lcol-' + m + '" title="' + U.esc(L.modules[m]) + '" aria-label="' + U.esc('Module ' + m + ' · ' + L.modules[m]) + '">' + m + '</button>'; }).join('') + '</nav>' + '<div class="lgrid">' + col('A', L.modules.A, A) + Mods.shown().map(function (m) { return col(m, L.modules[m], mod(m)); }).join('') + '</div></div>';
  }
};

/* ---------- image du jour + série (streak) avec un gel par semaine ---------- */
var Streak = {
  iso: function (d) { d = d || new Date(); var p = function (n) { return (n < 10 ? '0' : '') + n; }; return d.getFullYear() + '-' + p(d.getMonth() + 1) + '-' + p(d.getDate()); },
  add: function (iso, n) { var d = Dates.parse(iso); d.setDate(d.getDate() + n); return Streak.iso(d); },
  week: function (iso) { var d = Dates.parse(iso); d.setDate(d.getDate() - (d.getDay() + 6) % 7); return Streak.iso(d); }, // Monday of that week
  get: function () { var s = Store.p.streak || {}; return { n: s.n || 0, best: s.best || 0, last: s.last || '', freeze: s.freeze || {}, days: s.days || {}, t: s.t || 0 }; },
  current: function () {
    var s = Streak.get(), td = Streak.iso(); if (!s.last) return 0;
    if (s.last === td || s.last === Streak.add(td, -1)) return s.n;
    if (s.last === Streak.add(td, -2) && !s.freeze[Streak.week(Streak.add(td, -1))]) return s.n; // yesterday missed: today's image still saves the series with the weekly freeze
    return 0;
  },
  doneToday: function () { return Streak.get().last === Streak.iso(); },
  freezeLeft: function () { return Streak.get().freeze[Streak.week(Streak.iso())] ? 0 : 1; },
  complete: function () {
    var s = Streak.get(), td = Streak.iso(), y = Streak.add(td, -1), used = false;
    if (s.last === td) return s;
    if (s.last === y) s.n++;
    else if (s.last === Streak.add(td, -2) && !s.freeze[Streak.week(y)]) { s.freeze[Streak.week(y)] = y; s.n++; used = true; }
    else s.n = 1;
    s.last = td; s.best = Math.max(s.best, s.n); s.days[td] = 1;
    Object.keys(s.days).sort().slice(0, -60).forEach(function (k) { delete s.days[k]; });
    Object.keys(s.freeze).sort().slice(0, -8).forEach(function (k) { delete s.freeze[k]; });
    s.t = Date.now(); Store.p.streak = s; Store.touch();
    s.usedFreeze = used; return s;
  },
  html: function () {
    var n = Streak.current(), fl = Streak.freezeLeft();
    return '<span class="streak" title="' + U.esc(t('streak.best', { n: Streak.get().best })) + '"><b class="mono">' + n + '</b> ' + t('streak.days', { n: n }) + '</span><span class="xs muted">' + (fl ? t('streak.freeze1') : t('streak.freeze0')) + '</span>';
  }
};
var Daily = {
  pool: function () {
    // openly licensed images only (CC0, public domain, CC BY, CC BY-SA: catalogue lc = 'open') or own schematics; never a module loaded on
    // demand (the image of the day must not change once it arrives); everything as before if nothing qualifies
    var out = [], all = [], open = function (id) { var e = id && D.cat(id); return !!(e && e.lc === 'open'); };
    ((window.OPH && OPH.invPractice) || []).forEach(function (p) { if (!p || !p.options || p.options.length < 2) return; var x = { kind: 'inv', id: p.id, item: p }, m = OPH.invMedia && OPH.invMedia[p.media]; if (m && m.photo && Photo.marked(m.photo)) return; all.push(x); if (!(m && m.kind === 'photo') || open(m.photo)) out.push(x); });
    SRS.all().forEach(function (c) { if (c.deck !== 'images' || !c.img || (window.Lazy && Lazy.isLazy(c.mod) && !(Lazy.isDeferred && Lazy.isDeferred(c.mod)))) return; var x = { kind: 'card', id: c.id, card: c }; all.push(x); if (open(c.img)) out.push(x); });
    // B–D arrive just after the home: their cards from the build's list until then (same ids and same filters as SRS.all, so the same pick)
    if (window.Lazy && Lazy.imgStubs) Lazy.imgStubs().forEach(function (s) { var k = s[0], id = s[1]; if (!Mods.keyOk(k) || !D.cat(id) || Photo.marked(id)) return; var x = { kind: 'card', id: 'i:' + k + ':' + id, card: { id: 'i:' + k + ':' + id, deck: 'images', mod: Mods.ofId(k), ref: k, img: id, stub: true } }; all.push(x); if (open(id)) out.push(x); });
    return (out.length ? out : all).sort(function (a, b) { return a.id < b.id ? -1 : a.id > b.id ? 1 : 0; });
  },
  today: function () { var p = Daily.pool(); return p.length ? p[U.hash('ocelle-' + Streak.iso()) % p.length] : null; },
  photoOf: function (d) {
    if (!d) return null;
    if (d.kind === 'card') return d.card.img;
    var m = OPH.invMedia && OPH.invMedia[d.item.media]; return m && m.kind === 'photo' && m.photo && D.cat(m.photo) ? m.photo : null;
  },
  card: function () {
    var d = Daily.today(); if (!d) return '';
    var ph = Daily.photoOf(d), done = Streak.doneToday();
    return '<a class="next-step daily-card' + (done ? ' done' : '') + '" href="#image-du-jour">' + (ph ? '<span class="daily-th"><img loading="lazy" src="' + Photo.pre(ph) + '" alt=""></span>' : '') +
      '<span class="eyebrow">' + t('daily.title') + '</span><b>' + (done ? t('daily.done') : t('daily.cta')) + '</b><span class="small daily-streak">' + Streak.html() + '</span></a>';
  },
  finish: function (host) {
    var before = Streak.doneToday(), s = Streak.complete(), box = U.$('[data-dailyend]', host);
    if (box) { box.hidden = false; box.innerHTML = '<div class="card stack daily-end"><div class="eyebrow">' + t('daily.title') + '</div><b class="today-n">' + t('streak.days.n', { n: Streak.current() }) + '</b>' +
      '<span class="small muted">' + (before ? t('daily.again') : s.usedFreeze ? t('streak.used') : t('daily.back')) + '</span><div class="row"><a class="btn primary" href="#investigations">' + t('feat.more') + '</a><a class="btn" href="#reviser">' + t('nav.review') + '</a></div></div>'; }
    Shell.render();
  }
};
Views['image-du-jour'] = {
  title: t('daily.title'), render: function () {
    var d = Daily.today();
    return '<div class="page read" style="margin:0 auto;width:100%">' + crumbs([[t('nav.home'), 'accueil'], [t('daily.title'), null]]) +
      '<div class="phead"><div class="eyebrow">' + U.esc(Dates.fmt(Streak.iso())) + '</div><h1>' + t('daily.title') + '</h1><p class="muted">' + t('daily.lead') + '</p><div class="row daily-streak">' + Streak.html() + '</div></div>' +
      (d ? '<div data-daily></div><div data-dailyend hidden></div>' : '<div class="empty">' + t('daily.none') + '</div>') + '</div>';
  },
  after: function (host) {
    var d = Daily.today(), el = U.$('[data-daily]', host); if (!d || !el) return;
    if (d.kind === 'inv' && window.Inv) return Inv.practice(el, [d.item], { title: t('daily.title'), onEnd: function () { Daily.finish(host); } });
    var c = d.card, flipped = false;
    function draw() {
      el.innerHTML = '<div class="run card"><div class="fc' + (flipped ? ' flipped' : '') + '" data-fc><div class="fc-face">' + SRS.face(c, flipped) + '</div></div>' +
        (flipped ? '<div class="fc-rate" role="group" aria-label="' + t('srs.rate.aria') + '"><button type="button" class="btn rate0" data-g="0">' + t('srs.r0') + '</button><button type="button" class="btn rate1" data-g="1">' + t('srs.r1') + '</button><button type="button" class="btn rate2" data-g="2">' + t('srs.r2') + '</button></div>'
          : '<div class="row"><button type="button" class="btn primary" data-flip>' + t('srs.flip') + '</button></div>') + '</div>';
    }
    el.onclick = function (ev) {
      if (ev.target.closest('[data-act="lightbox"]')) return;
      if (!flipped && (ev.target.closest('[data-flip]') || (ev.target.closest('[data-fc]') && !ev.target.closest('details')))) { flipped = true; draw(); return; }
      var g = ev.target.closest('[data-g]'); if (g) { SRS.rate(c, +g.getAttribute('data-g')); U.$$('[data-g]', el).forEach(function (b) { b.disabled = true; }); Daily.finish(host); }
    };
    draw();
  }
};

/* ---------- cas vedette (lien de campagne #cas-vedette) ---------- */
var FEATURED = { id: 'p-fondoeil-6' };
Views['cas-vedette'] = {
  title: t('feat.title'), render: function () {
    var pr = (window.OPH && OPH.invPractice) || [], it = pr.filter(function (p) { return p.id === FEATURED.id; })[0] || pr.filter(function (p) { var m = OPH.invMedia && OPH.invMedia[p.media]; return m && m.kind === 'photo'; })[0];
    FEATURED.item = it;
    return '<div class="page featured">' + '<div class="phead"><div class="eyebrow">' + t('feat.title') + ' · ' + t('brand.name') + '</div><h1>' + t('feat.h1') + '</h1><p class="muted">' + t('brand.method') + ' ' + t('feat.lead') + '</p></div>' +
      (it && window.Inv ? '<div data-feat></div>' : '<div class="empty">' + t('daily.none') + '</div>') +
      '<div class="card stack feat-cta"><b>' + t('brand.tagline') + '</b><span class="small muted">' + t('feat.cta.d') + '</span><div class="row"><a class="btn primary" href="#investigations">' + t('feat.more') + '</a><a class="btn" href="#cas">' + t('cas.title') + '</a><a class="btn ghost" href="#accueil">' + t('feat.home') + '</a></div></div>' +
      '<p class="xs muted">' + t('disclaimer') + ' · <a href="#confidentialite">' + t('nav.privacy') + '</a></p></div>';
  },
  after: function (host) {
    document.documentElement.classList.add('focus-view');
    var el = U.$('[data-feat]', host), clean = null;
    if (el && FEATURED.item) clean = Inv.practice(el, [FEATURED.item], { title: t('feat.title'), onEnd: function () { var c = U.$('.feat-cta', host); if (c) { c.classList.add('ok-pop'); c.scrollIntoView({ block: 'nearest', behavior: U.reduced() ? 'auto' : 'smooth' }); } } });
    return function () { document.documentElement.classList.remove('focus-view'); if (typeof clean === 'function') clean(); };
  }
};

/* ---------- copier mes signalements ---------- */
Actions['reports-copy'] = function () {
  var txt = (Store.p.reports || []).map(function (r) { return '[' + new Date(r.t).toISOString().slice(0, 10) + '] ' + (HY.title(r.where) || r.where) + ' (' + r.where + ') : ' + r.text; }).join('\n');
  if (!txt) return;
  var ok = function () { U.toast(t('rep.copied')); }, fallback = function () { var ta = document.createElement('textarea'); ta.value = txt; ta.setAttribute('readonly', ''); ta.style.position = 'fixed'; ta.style.opacity = '0'; document.body.appendChild(ta); ta.select(); try { document.execCommand('copy'); ok(); } catch (e) { U.toast(t('rep.copyfail')); } ta.remove(); };
  try { if (navigator.clipboard && window.isSecureContext) navigator.clipboard.writeText(txt).then(ok, fallback); else fallback(); } catch (e) { fallback(); }
};

/* ---------- « À revoir ce soir »: save a fiche, a module A entry or a case in one gesture (Store.p.later, synced like the progress),
   then an evening session that reuses the « toucher le signe » cards (Photo.voirCard) and the QCM engine (Quiz.mount) ---------- */
var LATER_ICO = '<svg class="later-ico" viewBox="0 0 20 20" width="20" height="20" aria-hidden="true" focusable="false"><path d="M5.6 3h8.8a1.1 1.1 0 0 1 1.1 1.1v12.8L10 13.3l-5.5 3.6V4.1A1.1 1.1 0 0 1 5.6 3z"/></svg>';
var Later = {
  map: function () { return Store.p.later || {}; },
  on: function (id) { var x = Later.map()[id]; return !!(x && x.on); },
  aItem: function (id) {
    var m = /^(a-anatomie|a-physiologie|a-examen|a-imagerie|a-retine)\/([^/]+)$/.exec(id || ''); if (!m || typeof aItems !== 'function') return null;
    Later._a = Later._a || {}; if (!Later._a[m[1]]) { try { Later._a[m[1]] = aItems(m[1]); } catch (e) { Later._a[m[1]] = []; } }
    var list = Later._a[m[1]], i = list.map(function (x) { return x.id; }).indexOf(m[2]);
    return i >= 0 ? { page: m[1], id: m[2], title: list[i].title, n: ((A_SECTIONS.filter(function (s) { return s.id === m[1]; })[0] || {}).n || 'A') + '.' + (i + 1) } : null;
  },
  kind: function (id) { return D.caseById(id) ? 'cas' : /^a-(anatomie|physiologie|examen|imagerie|retine)\//.test(id) ? 'a' : 'fiche'; },
  /* still shown to learners (a fiche of a module loading on demand counts from the build's manifest) */
  ok: function (id) {
    var k = Later.kind(id); if (k === 'cas') return true; if (k === 'a') return !!Later.aItem(id);
    var f = D.fiche(id); return f ? Mods.ficheOk(f) : !!(window.Lazy && Lazy.title(id) && Mods.live(Mods.ofId(id)));
  },
  list: function () { var l = Later.map(); return Object.keys(l).filter(function (k) { return l[k] && l[k].on && Later.ok(k); }).sort(function (a, b) { return (l[b].t || 0) - (l[a].t || 0); }); },
  set: function (id, on) {
    var l = Store.p.later = Store.p.later || {}, now = Date.now();
    l[id] = { on: on ? 1 : 0, t: now };
    Object.keys(l).forEach(function (k) { if (!l[k].on && now - (l[k].t || 0) > 90 * 864e5) delete l[k]; }); // removals sync for 90 days, then go
    Store.touch();
  },
  title: function (id) { var c = D.caseById(id); if (c) return c.title; var a = Later.aItem(id); if (a) return a.title; return D.title(id); },
  href: function (id) { return Later.kind(id) === 'fiche' ? id + '/voir' : id; },
  code: function (id) {
    var k = Later.kind(id); if (k === 'cas') return t('cas.eyebrow1', { m: D.caseById(id).module }); if (k === 'a') return Later.aItem(id).n;
    var m = Mods.ofId(id), i = (ORDER[m] || []).indexOf(id); return m + (i + 1) + ' · ' + (L.modules[m] || '');
  },
  thumb: function (id) { var k = Later.kind(id); if (k === 'cas' && typeof caseThumb === 'function') return caseThumb(D.caseById(id)); return thumbFor(k === 'a' ? Later.aItem(id).page : id); },
  /* QCM of an element: the fiche's own; for a module A entry, the section's QCM that name the entry */
  qids: function (id) {
    var k = Later.kind(id); if (k === 'cas') return [];
    if (k === 'a') {
      // the entry's own word (its id, e.g. « pupilles » → « pupill ») or its title, in the stem or the explanation
      var a = Later.aItem(id), n = function (s) { return String(s || '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, ''); }, ws = [n(a.title), n(a.id).replace(/-/g, ' ').slice(0, 6)].filter(function (w) { return w.length >= 5; });
      return ws.length ? OPH.quiz.filter(function (q) { var x = n(q.stem + ' ' + q.explain); return q.topic === a.page && ws.some(function (w) { return x.indexOf(w) >= 0; }); }).map(function (q) { return q.id; }) : [];
    }
    return OPH.quiz.filter(function (q) { return q.topic === id && Mods.qIn(q); }).map(function (q) { return q.id; });
  },
  /* the QCM of the learner's level and below (Essentiel = level 1, Approfondi = 1–2, Expert = all); all of them when none is that easy */
  atLevel: function (ids, d) { if (d >= 3) return ids; var l = ids.filter(function (id) { var q = Quiz.byId(id); return q && Prog.lvl(q) <= d; }); return l.length ? l : ids; },
  mastered: function (qid) { var a = Store.p.answers[qid]; return !!(a && a.last && a.conf !== 'unsure'); },
  stat: function (id, d) { var ids = Later.atLevel(Later.qids(id), d); return { n: ids.length, ok: ids.filter(Later.mastered).length }; },
  sum: function (ids, d) { return ids.reduce(function (a, id) { var s = Later.stat(id, d); a.n += s.n; a.ok += s.ok; return a; }, { n: 0, ok: 0 }); },
  bar: function (s, d) {
    if (!s || !s.n) return '';
    var pct = Math.round(100 * s.ok / s.n), lab = t('later.lvlq', { a: s.ok, b: s.n, n: s.n, l: DEPTHS[d].t });
    return '<span class="later-bar"><span class="pbar" role="progressbar" aria-valuemin="0" aria-valuemax="' + s.n + '" aria-valuenow="' + s.ok + '" aria-label="' + U.esc(lab) + '"><i style="width:' + pct + '%"></i></span><span class="xs mono">' + U.esc(lab) + '</span></span>';
  },
  /* « 3 / 24 · Essentiel » on one line; the full sentence for screen readers */
  lvlTxt: function (a, b, d) { return '<span aria-hidden="true">' + a + ' / ' + b + ' · ' + U.esc(DEPTHS[d].t) + '</span><span class="sr-only">' + U.esc(t('learn.mastered.lvl', { a: a, b: b, l: DEPTHS[d].t })) + '</span>'; },
  /* « toucher le signe » images of an element: [{ p, key }] (voir key as on the element's own screen), never the author-marked ones */
  photos: function (id) {
    var k = Later.kind(id), R = window.OPH_RESTRICTED || {}, key, list = [];
    if (k === 'cas') return [];
    if (k === 'fiche') { key = id; list = photosFor(id); }
    else { var a = Later.aItem(id); if (a.page === 'a-retine') { key = a.id; list = photosFor('a5-' + a.id); } else if (a.page === 'a-anatomie') { key = 'a-anatomie'; list = a.id === 'photos' ? photosFor('a-anatomie') : []; } else { key = 'a-' + a.id; list = photosFor('a-' + a.id); } }
    return list.filter(function (p) { return D.cat(p.id) && !R[p.id] && !Photo.marked(p.id); }).map(function (p) { return { p: p, key: key }; });
  },
  /* a short session: 1 image and 2 QCM per element, elements taken until ≈ 6 minutes (0.5 min an image, 0.75 min a QCM);
     the ones already practised during this visit go last, so « Continuer » takes the next ones */
  MINS: 6, done: {},
  plan: function () {
    var d = Settings.get().depth, all = Later.list(), ids = [], imgs = [], qs = [], cases = [], m = 0;
    all = all.filter(function (id) { return !Later.done[id]; }).concat(all.filter(function (id) { return Later.done[id]; }));
    all.some(function (id) {
      if (Later.kind(id) === 'cas') { if (cases.length < 2) { cases.push(id); ids.push(id); } return false; }
      var im = Later.photos(id).slice(0, 1), q = Later.atLevel(Later.qids(id), d);
      q = q.filter(function (x) { return !Later.mastered(x); }).concat(q.filter(Later.mastered)).slice(0, 2);
      var c = im.length * 0.5 + q.length * 0.75; if (ids.length && m + c > Later.MINS) return true;
      m += c; ids.push(id);
      im.forEach(function (x) { imgs.push({ id: id, p: x.p, key: x.key }); }); q.forEach(function (x) { qs.push({ id: id, q: x }); });
      return false;
    });
    return { ids: ids, imgs: imgs, qs: qs, cases: cases, mins: Math.max(1, Math.min(Later.MINS, Math.round(m))), left: all.length - ids.length };
  },
  /* one-gesture toggle on a fiche, a module A entry or a case (44 px, aria-pressed, filled vs outlined icon: not colour alone) */
  btn: function (id) { var on = Later.on(id); return '<button type="button" class="later-btn" data-act="later" data-id="' + U.esc(id) + '" aria-pressed="' + on + '" aria-label="' + U.esc(t('later.btn')) + '" title="' + U.esc(t('later.btn.title')) + '">' + LATER_ICO + '<span class="l-long">' + t('later.btn') + '</span><span class="l-short" aria-hidden="true">' + t('later.btn.s') + '</span></button>'; }, // phones: « Ce soir » (the name stays « Revoir ce soir »)
  /* home and Réviser: only when the list is not empty */
  card: function (where) {
    var ids = Later.list(); if (!ids.length) return '';
    var d = Settings.get().depth, s = Later.sum(ids, d), names = ids.slice(0, 3).map(function (id) { return U.esc(Later.title(id)); }).join(' · ') + (ids.length > 3 ? ' …' : '');
    if (where === 'home') return '<a class="next-step later-card" href="#revoir"><span class="eyebrow">' + LATER_ICO + t('later.h1') + '</span><b>' + t('later.n', { n: ids.length }) + '</b><span class="small later-names">' + names + '</span>' + Later.bar(s, d) + '</a>';
    return '<div class="card stack later-card later-rev"><div class="eyebrow">' + LATER_ICO + t('later.h1') + '</div><b>' + t('later.n', { n: ids.length }) + '</b><span class="small later-names">' + names + '</span>' + Later.bar(s, d) +
      '<div class="row"><a class="btn primary" href="#revoir/seance">' + t('later.start', { m: Later.plan().mins }) + '</a><a class="btn ghost" href="#revoir">' + t('later.list') + '</a></div></div>';
  },
  /* home before the modules E–H arrive: their saved fiches count once loaded (the card is patched in place) */
  ensure: function (host) {
    if (!window.Lazy) return; var need = {};
    Later.list().forEach(function (id) { var m = Mods.ofId(id); if (m && Lazy.isLazy(m) && !Lazy.loaded(m)) need[m] = 1; });
    var ms = Object.keys(need); if (!ms.length) return;
    Promise.all(ms.map(Lazy.loadMod)).then(function () { var c = host && U.$('.later-card', host); if (c && document.body.contains(c)) c.outerHTML = Later.card('home'); }, function () { });
  }
};
Later.sync = function (id) { var on = Later.on(id); U.$$('[data-act="later"]').forEach(function (b) { if (b.getAttribute('data-id') === id) b.setAttribute('aria-pressed', String(on)); }); };
/* toast with « Annuler » and « Voir la liste »: polite live region, stays while hovered or focused (6 s otherwise) */
Later.toast = function (id, on) {
  var old = U.$('.later-toast'); if (old) old.remove();
  var el = document.createElement('div'); el.className = 'toast later-toast'; el.setAttribute('role', 'status'); el.setAttribute('aria-live', 'polite');
  el.innerHTML = '<span>' + (on ? t('later.saved') : t('later.removed')) + '</span><span class="row tight"><button type="button" class="btn sm" data-later-undo>' + t('later.undo') + '</button>' + (on ? '<a class="btn sm" href="#revoir">' + t('later.list') + '</a>' : '') + '</span>';
  document.body.appendChild(el);
  var hold = false, tm = null, kill = function () { if (!hold && document.body.contains(el)) el.remove(); };
  var arm = function () { clearTimeout(tm); tm = setTimeout(kill, 6000); };
  el.addEventListener('mouseenter', function () { hold = true; }); el.addEventListener('mouseleave', function () { hold = false; arm(); });
  el.addEventListener('focusin', function () { hold = true; }); el.addEventListener('focusout', function () { hold = false; arm(); });
  el.addEventListener('click', function (ev) { if (ev.target.closest('[data-later-undo]')) { Later.set(id, !on); Later.sync(id); el.remove(); } else if (ev.target.closest('a')) el.remove(); });
  var gone = function () { window.removeEventListener('hashchange', gone); if (document.body.contains(el)) el.remove(); }; // a new screen: the toast does not follow
  window.addEventListener('hashchange', gone);
  arm();
};
Actions.later = function (el) { var id = el.getAttribute('data-id'), on = !Later.on(id); Later.set(id, on); Later.sync(id); Later.toast(id, on); };
Actions['later-rm'] = function (el) { Later.set(el.getAttribute('data-id'), false); U.toast(t('later.removed')); Router.refresh(); };
Views.revoir = {
  title: t('later.h1'), render: function () {
    var ids = Later.list(), d = Settings.get().depth;
    var head = crumbs([[t('nav.review'), 'reviser'], [t('later.h1'), null]]) + '<div class="phead"><div class="eyebrow">' + LATER_ICO + t('later.eyebrow') + '</div><h1>' + t('later.h1') + '</h1><p class="muted" style="max-width:62ch">' + t('later.lead') + '</p></div>';
    if (!ids.length) return '<div class="page">' + head + '<div class="empty later-empty"><b>' + t('later.empty') + '</b><span class="small">' + t('later.empty.d') + '</span><a class="btn primary" href="#apprendre">' + t('later.empty.go') + '</a></div></div>';
    var P = Later.plan(), s = Later.sum(ids, d);
    var rows = ids.map(function (id) {
      var tt = Later.title(id);
      return '<div class="later-row"><a class="lrow" href="#' + U.esc(Later.href(id)) + '"><span class="lthumb">' + Later.thumb(id) + '</span><span class="stack" style="gap:2px;min-width:0"><span class="xs mono muted">' + U.esc(Later.code(id)) + '</span><b>' + U.esc(tt) + '</b>' + Later.bar(Later.stat(id, d), d) + '</span></a>' +
        '<button type="button" class="later-rm" data-act="later-rm" data-id="' + U.esc(id) + '" aria-label="' + U.esc(t('later.rm1', { t: tt })) + '" title="' + U.esc(t('later.rm1', { t: tt })) + '"><span aria-hidden="true">×</span></button></div>';
    }).join('');
    var any = P.imgs.length + P.qs.length + P.cases.length;
    return '<div class="page">' + head +
      '<div class="card stack later-top"><div class="row later-top-r"><b>' + t('later.n', { n: ids.length }) + '</b><span class="row tight"><span class="xs muted">' + t('f.level') + '</span>' + depthSeg(true) + '</span></div>' + Later.bar(s, d) +
      (any ? '<div class="row"><a class="btn primary" href="#revoir/seance">' + t('later.start', { m: P.mins }) + '</a><span class="xs muted">' + [P.imgs.length ? t('later.nimg', { n: P.imgs.length }) : '', P.qs.length ? t('later.nq', { n: P.qs.length }) : ''].filter(Boolean).join(', ') + (P.left ? ' · ' + t('later.next.n', { n: P.left }) : '') + '</span></div>' : '<span class="small muted">' + t('later.nothing') + '</span>') + '</div>' +
      '<div class="a-list later-list">' + rows + '</div></div>';
  }
};
Views['revoir/seance'] = {
  title: t('later.sess.t'), track: false, render: function () {
    return '<div class="page read" style="margin:0 auto;width:100%">' + crumbs([[t('nav.review'), 'reviser'], [t('later.h1'), 'revoir'], [t('later.sess.t'), null]]) + '<h1 class="sr-only">' + t('later.sess.t') + '</h1><div data-later-sess></div></div>';
  },
  after: function (host) {
    var box = U.$('[data-later-sess]', host), P = Later.plan(), t0 = Date.now(), st = { i: 0, img: {} }, mo = null;
    if (!P.ids.length) { location.replace('#revoir'); return; }
    var total = P.imgs.length + (P.qs.length ? 1 : 0);
    function head(lab, i, n) { return '<div class="run-head"><span class="eyebrow">' + U.esc(lab) + '</span><span class="mono small">' + i + ' / ' + n + '</span></div><div class="pbar"><i style="width:' + (100 * (i - 1) / Math.max(1, n)).toFixed(0) + '%"></i></div>'; }
    function drawImg() {
      if (st.i >= P.imgs.length) return drawQ();
      var x = P.imgs[st.i];
      box.innerHTML = '<div class="run card later-run">' + head(t('later.part1') + ' · ' + Later.title(x.id), st.i + 1, P.imgs.length) + Photo.card(x.p, { voir: x.key }) +
        '<div class="row later-nav"><button type="button" class="btn primary" data-lnext hidden>' + t('later.next') + ' →</button><button type="button" class="btn ghost" data-lskip>' + t('later.skip') + '</button></div></div>';
      try { Figures.hydrate(box); } catch (e) { }
    }
    function drawQ() {
      if (!P.qs.length) return drawEnd();
      box.innerHTML = '<div class="later-part"><div data-lq></div></div>';
      Quiz.mount(U.$('[data-lq]', box), P.qs.map(function (x) { return x.q; }), { title: t('later.part2'), onEnd: function () { drawEnd(); } });
      var bq = U.$('[data-lq]', box); if (bq) { if (bq.scrollIntoView) bq.scrollIntoView({ block: 'nearest' }); try { bq.focus({ preventScroll: true }); } catch (e) { } }
    }
    function drawEnd() {
      var d = Settings.get().depth, ga = 0, gb = 0;
      var rows = P.ids.map(function (id) {
        var tt = Later.title(id), saved = (Later.map()[id] || {}).t || 0, res = [], done;
        if (Later.kind(id) === 'cas') {
          var cr = Store.p.cases[id]; done = !!(cr && cr.t > saved);
          res.push(done ? t('later.case.done') + ' · ' + cr.score + ' %' : '<a href="#' + U.esc(id) + '">' + t('later.case') + ' →</a>');
        } else {
          var qi = P.qs.filter(function (x) { return x.id === id; }).map(function (x) { return x.q; }), im = P.imgs.filter(function (x) { return x.id === id && st.img[x.p.id] != null; });
          var qok = qi.filter(function (q) { var a = Store.p.answers[q]; return a && a.t >= t0 && a.last && a.conf !== 'unsure'; }).length, iok = im.filter(function (x) { return st.img[x.p.id] === 1; }).length;
          ga += qok + iok; gb += qi.length + im.length;
          if (im.length) res.push(t('later.res.img', { a: iok, b: im.length })); if (qi.length) res.push(t('later.res.q', { a: qok, b: qi.length }));
          done = qi.length + im.length > 0 && qok === qi.length && iok === im.length;
        }
        return '<li class="later-res"><div class="stack" style="gap:4px;min-width:0"><a href="#' + U.esc(Later.href(id)) + '"><b>' + U.esc(tt) + '</b></a><span class="small">' + res.join(' · ') + '</span>' + Later.bar(Later.stat(id, d), d) + '</div>' +
          '<label class="later-chk"><input type="checkbox" data-lrm="' + U.esc(id) + '"' + (done ? ' checked' : '') + '><span>' + t('later.rm') + '</span></label></li>';
      }).join('');
      P.ids.forEach(function (id) { Later.done[id] = 1; });
      box.innerHTML = '<div class="card stack later-end"><div class="eyebrow">' + t('later.end.h') + '</div>' + (gb ? '<b class="today-n">' + t('later.end.score', { a: ga, b: gb }) + '</b>' : '') + '<p class="small muted">' + t('later.end.d') + '</p><ul class="later-res-list">' + rows + '</ul>' +
        '<div class="row"><button type="button" class="btn primary" data-lapply>' + t('later.apply') + '</button>' + (P.left ? '<button type="button" class="btn" data-lapply data-more>' + t('later.more', { n: P.left }) + '</button>' : '') + '<a class="btn ghost" href="#revoir">' + t('later.back') + '</a></div></div>';
      var h1 = U.$('.later-end .eyebrow', box); if (h1) { h1.setAttribute('tabindex', '-1'); try { h1.focus({ preventScroll: true }); } catch (e) { } }
      window.scrollTo(0, 0);
    }
    var onClick = function (ev) {
      var tg = ev.target;
      if (tg.closest('[data-lnext]') || tg.closest('[data-lskip]')) { st.i++; drawImg(); window.scrollTo(0, 0); return; }
      if (tg.closest('[data-lapply]')) {
        var rm = U.$$('[data-lrm]', box).filter(function (c) { return c.checked; }).map(function (c) { return c.getAttribute('data-lrm'); }), l = Store.p.later = Store.p.later || {}, now = Date.now();
        rm.forEach(function (id) { l[id] = { on: 0, t: now }; }); Store.touch();
        U.toast(t('later.applied', { k: Later.list().length, n: Later.list().length }));
        if (tg.closest('[data-more]') && Later.list().length) Router.refresh(); else location.hash = Later.list().length ? 'revoir' : 'reviser'; // « Continuer »: the next elements
      }
    };
    // the « toucher le signe » card marks itself done (data-done: ok / hint / shown): score it, then offer « Suivant »
    var onDone = function () {
      var vc = U.$('[data-voir][data-done]', box), x = P.imgs[st.i]; if (!vc || !x || st.img[x.p.id] != null) return;
      var countable = vc.hasAttribute('data-key') || !!U.$('[data-act="voir-opt"]', vc), dn = vc.getAttribute('data-done');
      if (countable) st.img[x.p.id] = dn === 'ok' ? 1 : 0;
      var nb = U.$('[data-lnext]', box), sk = U.$('[data-lskip]', box); if (sk) sk.hidden = true; if (nb) { nb.hidden = false; try { nb.focus({ preventScroll: true }); } catch (e) { } }
    };
    // same keys as the full-page quiz: 1–5 answer, Enter goes on
    var onKey = function (ev) {
      if (/input|select|textarea/i.test((ev.target && ev.target.tagName) || '')) return;
      var qh = U.$('[data-lq]', box); if (!qh) return;
      if (/^[1-5]$/.test(ev.key) && qh.onkeydown) qh.onkeydown(ev);
      if (ev.key === 'Enter' && !(ev.target.closest && ev.target.closest('button, a, input, label'))) { var n = U.$('[data-next]', qh); if (n) { ev.preventDefault(); n.click(); } }
    };
    document.addEventListener('keydown', onKey);
    box.addEventListener('click', onClick);
    if (window.MutationObserver) { mo = new MutationObserver(onDone); mo.observe(box, { subtree: true, attributes: true, attributeFilter: ['data-done'] }); }
    if (P.imgs.length) drawImg(); else drawQ();
    return function () { box.removeEventListener('click', onClick); document.removeEventListener('keydown', onKey); if (mo) mo.disconnect(); };
  }
};

/* ---------- offline: the images of what the learner opens stay available (service worker message « warm », tools/build_web.py) ----------
   A fiche opened: its images (4 screens, QCM, spot-the-sign) are kept in the background, once per session, never on « save data ».
   An image neither kept nor reachable shows the worker's neutral frame (no broken image). */
var Offline = {
  ok: function () { try { return !!(navigator.serviceWorker && navigator.serviceWorker.controller); } catch (e) { return false; } },
  saver: function () { try { return !!(navigator.connection && navigator.connection.saveData); } catch (e) { return false; } },
  /* catalogue images inside data (any string that is an image id of the catalogue, at any depth) */
  ids: function (list) {
    var out = {}, walk = function (x, d) {
      if (x == null || d > 9) return;
      if (typeof x === 'string') { if (x.length < 16 && D.cat(x)) out[x] = 1; return; }
      if (Array.isArray(x)) { for (var i = 0; i < x.length; i++) walk(x[i], d + 1); return; }
      if (typeof x === 'object') for (var k in x) if (Object.prototype.hasOwnProperty.call(x, k)) walk(x[k], d + 1);
    };
    list.forEach(function (x) { walk(x, 0); });
    return Object.keys(out).filter(function (id) { return !(window.OPH_RESTRICTED && OPH_RESTRICTED[id]); });
  },
  ficheParts: function (f) {
    var parts = [f, (OPH.photos || {})[f.id], OPH.voirHotspots && OPH.voirHotspots[f.id]];
    (OPH.quiz || []).forEach(function (q) { if (q && q.topic === f.id) parts.push(q); });
    return parts;
  },
  urls: function (ids) { var l = []; ids.forEach(function (id) { var e = D.cat(id); l.push(Photo.src(id)); if (e && e.pre) l.push('img/q/' + id + '.jpg'); }); return l; },
  warm: function (urls) { if (!Offline.ok() || !urls.length) return false; try { navigator.serviceWorker.controller.postMessage({ type: 'warm', urls: urls }); return true; } catch (e) { return false; } },
  _f: {},
  fiche: function (fid) {
    if (Offline._f[fid] || !Offline.ok() || Offline.saver()) return; Offline._f[fid] = 1;
    var go = function () { var f = D.fiche(fid); if (f) Offline.warm(Offline.urls(Offline.ids(Offline.ficheParts(f)))); };
    if (window.requestIdleCallback) requestIdleCallback(go, { timeout: 3000 }); else setTimeout(go, 800);
  }
};
