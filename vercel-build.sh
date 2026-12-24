#!/bin/sh
# Builds the site on Vercel with an exact, checksum-verified Hugo version.
set -eu
HUGO_VERSION=0.173.0

if [ "${VERCEL_ENV:-}" = "production" ]; then host="${VERCEL_PROJECT_PRODUCTION_URL:-}"; else host="${VERCEL_URL:-}"; fi
if [ -z "$host" ]; then
  echo "No site address found. In Vercel, open Settings > Environment Variables and turn on access to System Environment Variables." >&2
  exit 1
fi

[ -f themes/PaperMod/theme.toml ] || git submodule update --init --depth 1

root="$(pwd)"
tmp="$(mktemp -d)"
cd "$tmp"
base="https://github.com/gohugoio/hugo/releases/download/v${HUGO_VERSION}"
file="hugo_${HUGO_VERSION}_linux-amd64.tar.gz"
curl -fsSLO "${base}/${file}"
curl -fsSL "${base}/hugo_${HUGO_VERSION}_checksums.txt" | grep " ${file}\$" | sha256sum -c -
tar -xzf "$file" hugo
cd "$root"

"$tmp/hugo" --gc --minify --environment production --baseURL "https://${host}/"
