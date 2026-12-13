#!/usr/bin/env bash
# Pousse SEULEMENT imgsrc3/sources.json vers main (déclenche .github/workflows/media.yml),
# sans toucher l'arbre de travail partagé (passe par un worktree temporaire).
set -euo pipefail
D=/home/claude/ophtalmo-academie
WT=/tmp/claude-0/-home-claude/48201f62-0d4f-5281-b310-ecd57583383e/scratchpad/wt-img
cd "$D"
python3 -c "import json;json.load(open('imgsrc3/sources.json'))"
git fetch -q origin main
rm -rf "$WT"; git worktree prune
git worktree add -q --detach "$WT" origin/main
cp imgsrc3/sources.json "$WT/imgsrc3/sources.json"
cd "$WT"
if git diff --quiet; then echo "sources.json : rien de nouveau"; else
  git -c user.name=Claude -c user.email=noreply@anthropic.com commit -qam "Images libres : nouvelles sources pour les modules urgences, neuro, pédiatrie et oculoplastie" \
    -m "Co-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>"
  git push -q origin HEAD:main && echo "sources.json poussé : media.yml va tourner"
fi
cd "$D"; git worktree remove --force "$WT"
