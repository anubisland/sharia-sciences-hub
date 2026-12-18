#!/usr/bin/env bash
# Deploy the static site to https://sharia.elwazir.org/ (self-hosted Caddy).
set -euo pipefail
cd "$(dirname "$0")/.."

SLUG=sharia
HOST=ssh.elwazir.org
DEST=/mnt/ZFS/elwazir-apps/www/$SLUG

OUT="$(mktemp -d)"
trap 'rm -rf "$OUT"' EXIT

cp index.html manifest.json sw.js "$OUT"/
cp -R assets css icons js "$OUT"/

if [[ ! -f "$OUT/index.html" ]]; then
  echo "index.html missing from output; refusing to deploy" >&2
  exit 1
fi


# mktemp is 0700 and macOS rsync has no --chmod: make everything world-readable for Caddy.
chmod -R u=rwX,go=rX "$OUT"
# Refuse symlinks: they could point outside the staged tree once on the server.
links=$(find "$OUT" -type l)
[ -z "$links" ] || { echo "symlinks in staged output; refusing to deploy:" >&2; echo "$links" >&2; exit 1; }

ssh "$HOST" "mkdir -p '$DEST'"
rsync -az --safe-links --delete-excluded --delete --exclude='.*' -e ssh "$OUT"/ "$HOST:$DEST/"
echo "Deployed to https://$SLUG.elwazir.org/"
