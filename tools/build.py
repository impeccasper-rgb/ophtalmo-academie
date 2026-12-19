#!/usr/bin/env python3
"""Assemble the single-page app into dist/index.html (+ dist/img/ supporting files)."""
import ast, glob, json, os, re, shutil, sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SRC, DATA, DIST = (os.path.join(ROOT, d) for d in ('src', 'data', 'dist'))
os.makedirs(DIST, exist_ok=True)

def jpeg_size(path):
    """(w, h) of a JPEG without Pillow; None if unreadable."""
    try:
        with open(path, 'rb') as f:
            if f.read(2) != b'\xff\xd8': return None
            while True:
                b = f.read(1)
                while b and b != b'\xff': b = f.read(1)
                while b == b'\xff': b = f.read(1)
                if not b: return None
                m = b[0]
                if m in (0xD8, 0x01) or 0xD0 <= m <= 0xD7: continue
                ln = int.from_bytes(f.read(2), 'big')
                if 0xC0 <= m <= 0xCF and m not in (0xC4, 0xC8, 0xCC):
                    d = f.read(5); return int.from_bytes(d[3:5], 'big'), int.from_bytes(d[1:3], 'big')
                f.seek(ln - 2, 1)
    except Exception:
        return None


# Commons pages sometimes give a placeholder instead of a name ("myself", "own work"): never show it as an author
def unnamed_author(a):
    return 'auteur non nommé (Wikimedia Commons)' if (a or '').strip().lower() in ('myself', 'self', 'own work', 'me', 'i', 'author') else (a or '')


def catalog3(root):
    """imgsrc3/catalog3.json: openly licensed images (Wikimedia / PMC). Skipped when absent."""
    p = os.path.join(root, 'imgsrc3', 'catalog3.json')
    if not os.path.exists(p): return []
    out = []
    for e in json.load(open(p, encoding='utf-8')):
        if not e.get('id') or not os.path.exists(os.path.join(root, 'imgsrc3', 'web', e['id'] + '.jpg')): continue
        w, h = e.get('w') or e.get('width'), e.get('h') or e.get('height')
        if not (w and h): w, h = jpeg_size(os.path.join(root, 'imgsrc3', 'web', e['id'] + '.jpg')) or (440, 330)
        tw = 440; th = round(h * tw / w)
        # title/caption may be bilingual {fr, en}: i18n.js picks the language at load
        d = {'id': e['id'], 'title': e.get('title', ''), 'caption': e.get('caption', ''), 'page_url': e.get('page_url') or e.get('source_url', ''), 'module': e.get('module', ''), 'kind': e.get('kind', 'clinical'),
             'tw': tw, 'th': th, 'license': e.get('license', ''), 'license_url': e.get('license_url', ''), 'author': unnamed_author(e.get('author', '')), 'source_url': e.get('source_url', ''),
             'share_alike': bool(e.get('share_alike')) or '-SA' in e.get('license', '').upper().replace(' ', '-'), 'exam': e.get('exam', ''), 'src': 'imgsrc3'}
        if os.path.exists(os.path.join(root, 'imgsrc3', 'clean', e['id'] + '.jpg')): d['pre'] = 1  # copy without the author's arrows, shown before the reveal (tools/clean_marks.py)
        out.append(d)
    return out


# catalog → data/catalog.js
cat = json.load(open(os.path.join(ROOT, 'imgsrc', 'catalog.json'), encoding='utf-8'))
slim = [dict({k: e.get(k) for k in ('id', 'title', 'caption', 'page_url', 'module', 'kind', 'tw', 'th')}, src='imgsrc') for e in cat if e['id'] not in ('OPH-185', 'OPH-186')]
cat2 = json.load(open(os.path.join(ROOT, 'imgsrc2', 'catalog2.json'), encoding='utf-8'))
for e in cat2:
    tw = 440; th = round(e['fh'] * tw / e['fw'])
    d = {'id': e['id'], 'title': e['title'], 'caption': e['caption'], 'page_url': e['page_url'], 'module': e['module'], 'kind': 'clinical', 'tw': tw, 'th': th, 'dossier': e.get('dossier', ''), 'src': 'imgsrc2'}
    if not e.get('cc'): d['cc'] = False
    slim.append(d)
slim += catalog3(ROOT)
with open(os.path.join(DATA, 'catalog.js'), 'w', encoding='utf-8') as f:
    f.write("var G = (typeof window !== 'undefined') ? window : globalThis;\nG.OPH = G.OPH || {};\nG.OPH.catalog = " + json.dumps([{k: v for k, v in e.items() if k != 'src'} for e in slim], ensure_ascii=False) + ";\n")

data_order = ['catalog', 'module-a', 'capsules', 'fiches-cornee', 'fiches-cornee-2', 'fiches-glaucome', 'fiches-retine', 'quiz-a', 'quiz-b', 'quiz-c', 'quiz-c2', 'quiz-d', 'quiz-photos', 'cases', 'photos', 'images',
              'ext-a5-a', 'ext-a5-b', 'ext-cornee-a', 'ext-cornee-b', 'ext-glaucome-a', 'ext-glaucome-b', 'ext-photos', 'ext-retine', 'ext-links', 'hy-module-a', 'hy-cornee', 'hy-glaucome', 'hy-retine', 'investigations', 'inv-media', 'cases-images', 'cases-open', 'voir-hotspots']
src_order = ['core', 'i18n', 'fig-style', 'figures-a', 'figures-b', 'sims', 'quiz', 'learn', 'sosies', 'investigations', 'motion', 'tree', 'figures-mech', 'figures-retine', 'privacy', 'views']

# Clinical modules after B–D (E–H…, docs/nuit/BRIEF-NUIT.md): file names derived from MODS / CLIN in src/core.js, the single source of truth.
# Agents create these files during the night: an absent file is skipped silently. tools/build_web.py reads the same block.
def core_literal(name):
    src = open(os.path.join(SRC, 'core.js'), encoding='utf-8').read()
    m = re.search(r'^var %s = (.*?);$' % name, src, re.M | re.S)
    return ast.literal_eval(m.group(1))
MODS, CLIN = core_literal('MODS'), core_literal('CLIN')
NEW_MODULES = [m for m in CLIN if m not in ('B', 'C', 'D')]
def module_data(m): return ['fiches-' + MODS[m]['file'], 'quiz-' + m.lower(), 'hy-' + MODS[m]['file'], 'ext-' + MODS[m]['file']]
# a module may also need another module's figure file (E: the eyelid-laceration fiche draws with Figures.oculo, src/figures-oculo.js)
SRC_EXTRA = {'E': ['figures-oculo']}
def module_src(m): return ['figures-' + MODS[m]['file']] + [x for x in SRC_EXTRA.get(m, []) if x != 'figures-' + MODS[m]['file']]
# Exam simulators (docs/nuit/CONTRAT-SIMS.md): every src/sim-*.js / .css, sorted, after investigations and before views
SIMS_JS = sorted(os.path.basename(p)[:-3] for p in glob.glob(os.path.join(SRC, 'sim-*.js')))
# a file that uses the « yeux » engine (OPH.simYeux) comes after src/sim-yeux.js
_SIMS_ALL = list(SIMS_JS)  # list.sort() hides the list from its own key function
SIMS_JS.sort(key=lambda n: (1 if n != 'sim-yeux' and 'sim-yeux' in _SIMS_ALL and re.search(r'\bsimYeux\b', open(os.path.join(SRC, n + '.js'), encoding='utf-8').read()) else 0, n))
SIMS_CSS = sorted(os.path.basename(p) for p in glob.glob(os.path.join(SRC, 'sim-*.css')))
src_order = src_order[:src_order.index('investigations') + 1] + SIMS_JS + src_order[src_order.index('investigations') + 1:]
src_order = src_order[:src_order.index('figures-retine') + 1] + list(dict.fromkeys(x for m in NEW_MODULES for x in module_src(m))) + src_order[src_order.index('figures-retine') + 1:]
src_order = src_order[:src_order.index('views')] + ['labo'] + src_order[src_order.index('views'):]  # Le Labo (single-file build: everything inline, no js/lazy.js)

def js(path):
    s = open(path, encoding='utf-8').read()
    return re.sub(r'</(script)', r'<\\/\1', s, flags=re.I)

parts = []
parts.append('<title>Ocelle · l’ophtalmologie en images</title>')
parts.append('<meta name="claude:viewport-fit-sides" content="cover">')
parts.append('<meta name="description" content="Apprends à voir le signe qui compte, de l’urgence à la rétine : images, cas et simulateurs d’examen. Gratuit, sans pub, en français et en anglais.">')
parts.append('<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>')
parts.append('<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wght@12..96,200..800&family=Atkinson+Hyperlegible+Next:wght@400;500;600;700&family=Atkinson+Hyperlegible+Mono:wght@400;600&display=swap">')
parts.append('<style>\n' + '\n'.join(open(os.path.join(SRC, c), encoding='utf-8').read() for c in ['styles.css', 'investigations.css'] + SIMS_CSS + ['labo.css', 'tree.css', 'web.css'] if os.path.exists(os.path.join(SRC, c))) + '\n</style>')
parts.append('''<a class="skip-link" href="#view" data-act="skip">Aller au contenu</a>
<div class="shell">
<aside class="rail" id="rail" aria-label="Navigation"></aside>
<div style="min-width:0">
<header class="topbar"><button type="button" class="btn sm" data-act="menu" aria-label="Ouvrir le menu" aria-controls="drawer">Menu</button><a class="brand" href="#accueil"><svg class="logo" viewBox="0 0 1024 1024" aria-hidden="true"><rect width="1024" height="1024" rx="236" fill="#0A2547"/><circle cx="512" cy="512" r="282" fill="#2F4EE6"/><circle cx="512" cy="512" r="116" fill="#050E1D"/><path d="M336 236A330 330 0 0 0 336 788" fill="none" stroke="#EAF3FF" stroke-opacity=".85" stroke-width="40" stroke-linecap="round"/><circle cx="660" cy="364" r="66" fill="#B6F04E"/></svg><span><b>Ocelle</b><span>L’ophtalmo en images</span></span></a></header>
<main class="main" id="view" tabindex="-1"><div class="page"><p class="muted">Chargement de la classe…</p></div></main>
</div></div>
<nav class="tabbar" id="tabbar" aria-label="Navigation rapide"></nav>
<div class="drawer" id="drawer" hidden><div class="scrim" data-act="close-drawer"></div><div class="panel" role="dialog" aria-label="Menu"></div></div>
<div class="lightbox" id="lightbox" hidden role="dialog" aria-label="Image agrandie"></div>''')
missing = []
for name in data_order:
    p = os.path.join(DATA, name + '.js')
    if os.path.exists(p):
        parts.append('<script>\n' + js(p) + '\n</script>')
    else:
        missing.append(name)
for name in [x for m in NEW_MODULES for x in module_data(m)]:  # absent → skipped silently (written during the night)
    p = os.path.join(DATA, name + '.js')
    if os.path.exists(p): parts.append('<script>\n' + js(p) + '\n</script>')
for name in sorted(glob.glob(os.path.join(ROOT, 'data-en', '*.js'))):
    parts.append('<script>\n' + js(name) + '\n</script>')
for name in src_order:
    p = os.path.join(SRC, name + '.js')
    if os.path.exists(p):
        parts.append('<script>\n' + js(p) + '\n</script>')
html = '\n'.join(parts)
open(os.path.join(DIST, 'index.html'), 'w', encoding='utf-8').write(html)
# local preview with the same skeleton the Artifact host adds at publish time
skeleton = ('<!doctype html><html><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">'
            '<style>:root{color-scheme:light;padding-top:env(safe-area-inset-top,0px);padding-bottom:env(safe-area-inset-bottom,0px)}'
            'body{margin:0;font:14px system-ui,sans-serif}img{max-width:100%}[hidden]{display:none!important}</style></head><body>')
open(os.path.join(DIST, 'preview.html'), 'w', encoding='utf-8').write(skeleton + html + '</body></html>')

# images
img_dir = os.path.join(DIST, 'img')
os.makedirs(img_dir, exist_ok=True)
shutil.rmtree(os.path.join(img_dir, 't'), ignore_errors=True)  # single image size since the 2nd catalogue (file-count limit)
n = 0
for e in slim:
    src, dst = os.path.join(ROOT, e['src'], 'web', e['id'] + '.jpg'), os.path.join(img_dir, e['id'] + '.jpg')
    if not os.path.exists(src): continue  # image not in this checkout (e.g. restricted rights)
    if not os.path.exists(dst) or os.path.getmtime(dst) < os.path.getmtime(src):
        shutil.copy2(src, dst)
    n += 1
q_dir = os.path.join(img_dir, 'q'); shutil.rmtree(q_dir, ignore_errors=True); os.makedirs(q_dir)
for e in slim:  # pre-reveal copies without the author's arrows (tools/clean_marks.py)
    if e.get('pre'): shutil.copy2(os.path.join(ROOT, 'imgsrc3', 'clean', e['id'] + '.jpg'), os.path.join(q_dir, e['id'] + '.jpg'))
size = os.path.getsize(os.path.join(DIST, 'index.html'))
imgbytes = sum(os.path.getsize(os.path.join(dp, f)) for dp, _, fs in os.walk(img_dir) for f in fs)
print('index.html %.1f KB · images %d files %.1f MB · missing data: %s' % (size / 1024, n, imgbytes / 1e6, ', '.join(missing) or 'none'))
