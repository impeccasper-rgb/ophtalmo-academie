#!/usr/bin/env bash
# Rapatrie dans l'arbre de travail les images téléchargées par media.yml (imgsrc3/web, catalog3.json, build-log.json),
# sans toucher imgsrc3/sources.json ni le reste de l'arbre partagé.
set -euo pipefail
cd /home/claude/ophtalmo-academie
git fetch -q origin main
git checkout origin/main -- imgsrc3/web imgsrc3/catalog3.json imgsrc3/build-log.json
python3 - <<'EOF'
import json
d = json.load(open('imgsrc3/build-log.json'))
print('media.yml :', d.get('ok'), 'publiées,', d.get('skipped'), 'refusées')
for l in d.get('log', [])[-40:]:
    if l.get('status') != 'ok': print('  refus', l.get('id'), '-', l.get('msg', '')[:140])
EOF
ls imgsrc3/web | wc -l
