#!/usr/bin/env bash
# Builds the site for GitHub Pages and publishes dist/ to the gh-pages branch.
#
# Alan adı (domain): public/CNAME dosyasına yalnızca alan adını yazın, ör.
#   alpagutiha.com
# Dosya varsa site alan adının köküne (https://alan-adi/) göre build edilir ve
# CNAME dosyası yayına gider. Yoksa https://<kullanıcı>.github.io/<depo>/ kullanılır.
set -euo pipefail
cd "$(dirname "$0")/.."
REPO_URL=$(git remote get-url origin)
OWNER=$(echo "$REPO_URL" | sed -E 's#.*github.com[:/]([^/]+)/.*#\1#' | tr '[:upper:]' '[:lower:]')
NAME=$(basename -s .git "$REPO_URL")

if [ -s public/CNAME ]; then
  DOMAIN=$(tr -d '[:space:]' < public/CNAME)
  SITE="https://${DOMAIN}"
  BASE_PATH="/"
  URL="https://${DOMAIN}/"
else
  SITE="https://${OWNER}.github.io"
  BASE_PATH="/${NAME}"
  URL="https://${OWNER}.github.io/${NAME}/"
fi

SITE="$SITE" BASE_PATH="$BASE_PATH" npm run build
touch dist/.nojekyll
# development notes that ride next to the images are not part of the site
find dist -name '*.json' -path '*/img/*' -delete

cd dist
git init -q -b gh-pages
git add -A
git commit -q -m "Yayın: $(date '+%Y-%m-%d %H:%M')"
git push -q -f "$REPO_URL" gh-pages
rm -rf .git
echo "Yayınlandı: ${URL}"
