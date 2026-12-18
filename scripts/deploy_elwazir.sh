#!/usr/bin/env bash
# Deploy the static site to https://sharia.elwazir.org/ (self-hosted Caddy).
set -euo pipefail
cd "$(dirname "$0")/.."

SLUG=sharia
HOST=admin@ssh.elwazir.org
DEST=/mnt/ZFS/elwazir-apps/www/$SLUG
SSH_CMD='ssh -o ProxyCommand="cloudflared access ssh --hostname %h"'

OUT="$(mktemp -d)"
trap 'rm -rf "$OUT"' EXIT

cp index.html manifest.json sw.js "$OUT"/
cp -R assets css icons js "$OUT"/

if [[ ! -f "$OUT/index.html" ]]; then
  echo "index.html missing from output; refusing to deploy" >&2
  exit 1
fi

chmod -R u=rwX,go=rX "$OUT"

eval "$SSH_CMD" "$HOST" "mkdir -p '$DEST'"
rsync -az --delete --exclude='.*' -e "$SSH_CMD" "$OUT"/ "$HOST:$DEST/"
echo "Deployed to https://$SLUG.elwazir.org/"
