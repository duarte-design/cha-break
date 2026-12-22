#!/usr/bin/env bash
# Puts the site on the public internet with GitHub Pages. Run only on the owner's word.
#   reviews/scripts/go-live.sh            publish from the current branch
#   reviews/scripts/go-live.sh --off      take it down (stops deploying and unpublishes Pages)
# Needs no paid account, domain or secret. A custom domain or Cloudflare can replace it later.
set -euo pipefail
REPO=$(gh api repos/{owner}/{repo} --jq .full_name 2>/dev/null || git remote get-url origin | sed -E 's#.*[:/]([^/]+/[^/.]+)(\.git)?$#\1#')
BRANCH=$(git rev-parse --abbrev-ref HEAD)
OWNER=${REPO%/*}; NAME=${REPO#*/}
URL="https://${OWNER}.github.io/${NAME}"
setvar() { gh api -X PATCH "repos/$REPO/actions/variables/$1" -f name="$1" -f value="$2" >/dev/null 2>&1 || gh api -X POST "repos/$REPO/actions/variables" -f name="$1" -f value="$2" >/dev/null; }
if [ "${1:-}" = "--off" ]; then
  setvar PAGES_DEPLOY false
  gh api -X DELETE "repos/$REPO/pages" >/dev/null 2>&1 || true
  echo "Fora do ar: $URL"; exit 0
fi
cd "$(dirname "$0")/.."
SITE_URL="$URL" node build/preflight.mjs || { echo "Ainda há bloqueios acima. Nada foi publicado."; exit 1; }
gh api -X POST "repos/$REPO/pages" -f build_type=workflow >/dev/null 2>&1 || gh api -X PUT "repos/$REPO/pages" -f build_type=workflow >/dev/null
gh api -X POST "repos/$REPO/environments/github-pages/deployment-branch-policies" -f name="$BRANCH" -f type=branch >/dev/null 2>&1 || true
setvar SITE_URL "$URL"; setvar PAGES_BRANCH "$BRANCH"; setvar PAGES_DEPLOY true
date -u +%Y-%m-%dT%H:%MZ > content/published-at.txt
git add content/published-at.txt && git commit -qm "Publicar o site" && git push -q origin "$BRANCH"
echo "Publicando em: $URL (acompanhe em Actions)"
