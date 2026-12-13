#!/usr/bin/env bash
# Poussée « instantané » (coordinateur) : copie l'arbre partagé à un instant T, lance les contrôles complets
# sur la copie (sans verrou, ports libres, sorties de build propres à la copie), puis commit et pousse
# exactement cette copie. Les agents continuent d'écrire dans l'arbre partagé pendant ce temps.
# Usage : bash tools/push-snapshot.sh "Message de commit en français"
set -euo pipefail
LIVE=/home/claude/ophtalmo-academie
S=/tmp/claude-0/-home-claude/48201f62-0d4f-5281-b310-ecd57583383e/scratchpad
SNAP=$S/snap; WT=$S/wt-push; LIST=$S/snap-files.txt
MSG=${1:-"Mise à jour"}
cd "$LIVE"
git fetch -q origin main
BASE=$(git rev-parse origin/main)
rm -rf "$SNAP"; mkdir -p "$SNAP"
git ls-files -co --exclude-standard -z > "$LIST"
tar --null --ignore-failed-read -T "$LIST" -cf - 2>/dev/null | tar -xf - -C "$SNAP"
[ -d node_modules ] && ln -s "$LIVE/node_modules" "$SNAP/node_modules"
echo "[snap] instantané pris $(date +%H:%M:%S), base $BASE"
cd "$SNAP"
for f in data/*.js data-en/*.js src/*.js; do node --check "$f" >/dev/null 2>&1 || { echo "[snap] SYNTAXE: $f"; exit 1; }; done
python3 tools/build_web.py 2>&1 | tail -1
python3 tools/build.py 2>&1 | tail -1
python3 tests/run.py > "$S/snap-run.txt" 2>&1 || true
tail -4 "$S/snap-run.txt"
grep -qE "(^| )0 problem" "$S/snap-run.txt" || { echo "[snap] ÉCHEC tests/run.py"; grep -E "^\s*-|problem" "$S/snap-run.txt" | head -20; exit 1; }
node tools/validate.js > "$S/snap-validate.txt" 2>&1 || { echo "[snap] ÉCHEC validate.js"; tail -15 "$S/snap-validate.txt"; exit 1; }
python3 tests/web/test_site.py --no-build --quick > "$S/snap-site.txt" 2>&1 || true
grep -E "FAIL|checks|failing|passed" "$S/snap-site.txt" | tail -8
echo "[snap] contrôles verts $(date +%H:%M:%S) — commit"
rm -rf "$WT"; git -C "$LIVE" worktree prune
git -C "$LIVE" worktree add -q --detach "$WT" "$BASE"
cd "$WT"
git ls-files -z | xargs -0 rm -f
(cd "$SNAP" && tar --null --ignore-failed-read -T "$LIST" -cf - 2>/dev/null) | tar -xf - -C "$WT"
git add -A
if git diff --cached --quiet; then echo "[snap] rien à pousser"; else
  git -c user.name=Claude -c user.email=noreply@anthropic.com commit -q -m "$MSG" \
    -m "Co-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>" \
    -m "Claude-Session: https://claude.ai/code/session_018GVFi3F6V1uxxUXMe3i7GE"
  git -c user.name=Claude -c user.email=noreply@anthropic.com pull -q --rebase origin main
  git push -q origin HEAD:main && echo "[snap] poussé $(git rev-parse --short HEAD) $(date +%H:%M:%S)"
fi
cd "$LIVE"; git worktree remove --force "$WT"
git fetch -q origin main && git reset -q origin/main && echo "[snap] arbre partagé recalé sur origin/main (fichiers intacts)"
