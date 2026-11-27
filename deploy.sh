#!/usr/bin/env bash
set -euo pipefail
cd "$(dirname "$0")"
: "${CLOUDFLARE_ACCOUNT_ID:?Set CLOUDFLARE_ACCOUNT_ID}" "${CLOUDFLARE_API_TOKEN:?Set CLOUDFLARE_API_TOKEN}"
for app in locator-inside-pipe router-cached-hash; do
  (cd "$app" && npm ci && npm run build)
done
for app in locator-inside-pipe router-cached-hash; do
  (cd "$app" && npx --yes wrangler@4 deploy)
done
