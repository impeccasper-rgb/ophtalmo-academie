#!/usr/bin/env bash
# Contrôles complets sous verrou partagé (plusieurs agents travaillent dans le même arbre).
# Usage : bash tools/gates.sh            -> build site/, tests/run.py, validate.js, test_site.py --quick
#         bash tools/gates.sh --fast     -> sans test_site.py
set -o pipefail
cd /home/claude/ophtalmo-academie || exit 2
LOCK=/tmp/claude-0/-home-claude/48201f62-0d4f-5281-b310-ecd57583383e/scratchpad/gates.lock
mkdir -p "$(dirname "$LOCK")"
exec 9>"$LOCK"
echo "[gates] attente du verrou…"; flock 9; echo "[gates] verrou obtenu $(date +%H:%M:%S)"
fail=0
for f in data/*.js data-en/*.js src/*.js; do node --check "$f" >/dev/null 2>&1 || { echo "SYNTAXE: $f"; node --check "$f" 2>&1 | head -5; fail=1; }; done
[ $fail -eq 0 ] || { echo "[gates] ÉCHEC syntaxe"; exit 1; }
python3 tools/build_web.py 2>&1 | tail -3 || { echo "[gates] ÉCHEC build_web"; exit 1; }
python3 tools/build.py 2>&1 | tail -2 || { echo "[gates] ÉCHEC build.py (dist/)"; exit 1; }
python3 tests/run.py 2>&1 | tail -15 | tee /tmp/claude-0/-home-claude/48201f62-0d4f-5281-b310-ecd57583383e/scratchpad/gates-run.txt
grep -qE "(^| )0 problem" /tmp/claude-0/-home-claude/48201f62-0d4f-5281-b310-ecd57583383e/scratchpad/gates-run.txt || { echo "[gates] ÉCHEC tests/run.py"; fail=1; }
node tools/validate.js 2>&1 | tail -8 || { echo "[gates] ÉCHEC validate.js"; fail=1; }
if [ "$1" != "--fast" ]; then
  python3 tests/web/test_site.py --no-build --quick 2>&1 | tail -12
fi
[ $fail -eq 0 ] && echo "[gates] OK $(date +%H:%M:%S)" || { echo "[gates] ÉCHEC"; exit 1; }
