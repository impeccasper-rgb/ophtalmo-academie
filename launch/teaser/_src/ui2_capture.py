#!/usr/bin/env python3
"""Stills of the real interface for the feature reels 22 (« Ce soir ») and 23 (« Mes stages »), from a built copy of the site.
Photo-free screens only (drawn schemas, lists, plan); every raster image is replaced by a transparent pixel anyway.
  python3 ui2_capture.py <site-dir> fr|en      → ui2-frames/<lang>/{*.jpg,index.json} (432×960 CSS px, dpr 2.5)"""
import http.server, functools, threading, os, sys, json, base64
from playwright.sync_api import sync_playwright
HERE = os.path.dirname(os.path.abspath(__file__)); SITE = os.path.abspath(sys.argv[1]); LANG = sys.argv[2]; PORT = 8769
PIX = base64.b64decode('iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mNkYAAAAAYAAjCB0C8AAAAASUVORK5CYII=')
OUT = os.path.join(HERE, 'ui2-frames', LANG); os.makedirs(OUT, exist_ok=True)
RECT = '''(sel) => { const e = typeof sel === 'string' ? document.querySelector(sel) : sel; if (!e) return null; const r = e.getBoundingClientRect(); return [r.x, r.y, r.width, r.height]; }'''
def main():
    class Q(http.server.SimpleHTTPRequestHandler):
        def log_message(self, *a): pass
    s = http.server.ThreadingHTTPServer(('127.0.0.1', PORT), functools.partial(Q, directory=SITE)); threading.Thread(target=s.serve_forever, daemon=True).start()
    idx = {'vw': 432, 'vh': 960, 'shots': {}}
    with sync_playwright() as p:
        env = dict(os.environ); env.update({'LANGUAGE': 'sv', 'LANG': 'sv_SE.UTF-8'})   # date fields as a Canadian browser shows them (2027-01-11); the page language is set by ?lang and the context locale
        b = p.chromium.launch(args=['--no-sandbox', '--force-color-profile=srgb', '--lang=sv'], env=env)
        ctx = b.new_context(viewport={'width': 432, 'height': 960}, device_scale_factor=2.5, color_scheme='dark', locale='fr-CA' if LANG == 'fr' else 'en-CA', timezone_id='America/Toronto')
        ctx.route('**/*.{jpg,jpeg,png,webp,gif}', lambda r: r.fulfill(status=200, content_type='image/png', body=PIX) if ('/img/' in r.request.url or 'OPH' in r.request.url or 'IMG' in r.request.url) else r.continue_())
        ctx.route(lambda u: not u.startswith('http://127.0.0.1'), lambda r: r.abort())
        pg = ctx.new_page(); U = 'http://127.0.0.1:%d/?lang=%s#' % (PORT, LANG)
        def shot(name, rects):
            pg.screenshot(path=os.path.join(OUT, name + '.jpg'), type='jpeg', quality=92)
            idx['shots'][name] = {'f': name + '.jpg', 'rects': {k: pg.evaluate(RECT, v) for k, v in rects.items()}}
        def calm(): pg.add_style_tag(content='*,*::before,*::after{animation-duration:.001s!important;animation-delay:0s!important;transition-duration:.001s!important}')
        # ---- reel 22: fiche → « Ce soir » → « À revoir ce soir »
        pg.goto(U + 'o-ptosis/comprendre'); pg.wait_for_timeout(1800); calm()
        pg.evaluate("() => { const l = Store.p.later = Store.p.later || {}; const t = Date.now() - 36e5; l['g-crise'] = { on: 1, t: t }; l['c-herpes'] = { on: 1, t: t - 1000 }; Store.touch(); }")
        pg.wait_for_timeout(300)
        shot('fiche', {'btn': '.later-btn', 'h1': 'h1'})
        pg.click('.later-btn'); pg.wait_for_timeout(450)
        shot('saved', {'btn': '.later-btn', 'toast': '.toast, [role=status].toast, .toasts > *'})
        pg.goto(U + 'revoir'); pg.wait_for_timeout(1500); calm(); pg.wait_for_timeout(200)
        info = pg.evaluate('''() => { const rows = [...document.querySelectorAll('main a, main li, main .card')].filter(e => /Ptosis/.test(e.textContent) && e.getBoundingClientRect().height < 140 && e.getBoundingClientRect().height > 30);
          const st = [...document.querySelectorAll('main button, main a')].find(e => /séance du soir|tonight’s session/i.test(e.textContent)); const ti = rows.length ? [...rows[rows.length - 1].querySelectorAll('*')].find(e => e.children.length === 0 && e.textContent.trim() === 'Ptosis') : null; const R = e => { if (!e) return null; const r = e.getBoundingClientRect(); return [r.x, r.y, r.width, r.height]; };
          return { row: R(rows[rows.length - 1]), title: R(ti), start: R(st), sum: R(st && st.closest('.card')), startText: st && st.textContent.trim(), n: (document.querySelector('main h2') || {}).textContent }; }''')
        pg.screenshot(path=os.path.join(OUT, 'revoir.jpg'), type='jpeg', quality=92); idx['shots']['revoir'] = {'f': 'revoir.jpg', 'rects': info}
        # ---- reel 23: « Mes stages » → the dated plan follows the rotation date
        pg.evaluate("() => { Store.p.later = {}; Store.touch(); }")
        def plan(name, date, key):
            pg.goto(U + 'progression'); pg.wait_for_timeout(1300); calm()
            pg.select_option('.rot-m', 'B'); pg.fill('.rot-row input[type=date]', date)
            pg.evaluate("() => { document.body.style.paddingBottom = '700px'; document.documentElement.style.minHeight = '3600px'; document.querySelector('main').style.paddingBottom = '700px'; const c = document.querySelector('[data-rots]').closest('.card'); window.scrollTo(0, c.getBoundingClientRect().top + window.scrollY - 330); document.activeElement && document.activeElement.blur(); }"); pg.wait_for_timeout(250)
            shot('stages' + key, {'card': '.card:has([data-rots])', 'row': '.rot-row', 'sel': '.rot-m', 'save': '[data-act=save-dates]', 'date': '.rot-row input[type=date]'})
            pg.click('[data-act=save-dates]'); pg.wait_for_timeout(2600)   # let the toast go
            pg.goto(U + 'accueil'); pg.wait_for_timeout(300); pg.goto(U + 'progression'); pg.wait_for_timeout(1300); calm()
            ok = pg.evaluate('''() => { const cards = [...document.querySelectorAll('main .card')]; const c = cards.find(e => /PLAN JUSQU|PLAN UNTIL|plan jusqu|plan until/i.test((e.querySelector('.eyebrow') || {}).textContent || '')); if (!c) return null;
              const top = c.getBoundingClientRect().top + window.scrollY; window.scrollTo(0, top - 96); return c.querySelectorAll('li, label, .row').length; }''')
            pg.wait_for_timeout(300)
            info = pg.evaluate('''() => { const cards = [...document.querySelectorAll('main .card')]; const c = cards.find(e => /plan jusqu|plan until/i.test((e.querySelector('.eyebrow') || {}).textContent || '')); const R = e => { if (!e) return null; const r = e.getBoundingClientRect(); return [r.x, r.y, r.width, r.height]; };
              const leaf = [...c.querySelectorAll('*')].filter(e => e.children.length === 0 && e.textContent.trim()); const last = leaf.filter(e => /Début du stage|Rotation starts|starts/i.test(e.textContent)).pop();
              const dates = leaf.filter(e => /^[a-zé]{3}\\.? \\d|^[A-Z][a-z]{2},? /.test(e.textContent.trim())).map(e => [e.textContent.trim(), R(e)]);
              return { card: R(c), stage: R(last), stageText: last && last.textContent.trim(), dates: dates, text: c.innerText.slice(0, 600) }; }''')
            pg.screenshot(path=os.path.join(OUT, name + '.jpg'), type='jpeg', quality=92); idx['shots'][name] = {'f': name + '.jpg', 'rects': info}
        plan('plan1', '2027-01-11', '1'); plan('plan2', '2027-02-08', '2')
        b.close()
    json.dump(idx, open(os.path.join(OUT, 'index.json'), 'w'), indent=1, ensure_ascii=False)
    print(json.dumps(idx, ensure_ascii=False)[:3000])
main()
