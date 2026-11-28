#!/usr/bin/env bash
# Builds the site for GitHub Pages and publishes dist/ to the gh-pages branch.
set -euo pipefail
cd "$(dirname "$0")/.."
REPO_URL=$(git remote get-url origin)
OWNER=$(echo "$REPO_URL" | sed -E 's#.*github.com[:/]([^/]+)/.*#\1#' | tr '[:upper:]' '[:lower:]')
NAME=$(basename -s .git "$REPO_URL")
SITE="https://${OWNER}.github.io" BASE_PATH="/${NAME}" npm run build
touch dist/.nojekyll
cd dist
git init -q -b gh-pages
git add -A
git commit -q -m "Yayın: $(date '+%Y-%m-%d %H:%M')"
git push -q -f "$REPO_URL" gh-pages
rm -rf .git
echo "Yayınlandı: https://${OWNER}.github.io/${NAME}/"
