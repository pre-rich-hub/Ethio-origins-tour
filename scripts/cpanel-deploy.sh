#!/bin/bash
# Builds the frontend from this checkout on the cPanel server, tests it, swaps
# it in, and rolls back if the live site does not come up.
# Run by cPanel > Git Version Control > Deploy HEAD Commit (.cpanel.yml).
set -Eeuo pipefail

SRC=$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)
BASE=$HOME/ethio-origins
LIVE=$BASE/frontend
NEW=$BASE/frontend-new
PREV=$BASE/frontend-prev-$(date +%Y%m%d-%H%M%S)
LOGDIR=$HOME/deploy-logs
SITE=${SITE:-https://ethiooriginstour.com}
PORT_TEST=${PORT_TEST:-34731}

# cPanel waits for its tasks, so do the work in the background and log it.
if [ "${1:-}" != "--run" ]; then
  mkdir -p "$LOGDIR"
  setsid nohup /bin/bash "$SRC/scripts/cpanel-deploy.sh" --run > "$LOGDIR/frontend.log" 2>&1 < /dev/null &
  echo "Started. Progress: $LOGDIR/frontend.log"
  exit 0
fi

step() { echo "[$(date +%T)] $*"; }
trap 'step "FAILED at line $LINENO. The live site was not replaced, or was rolled back."' ERR

exec 9> "$LOGDIR/lock"
flock -n 9 || { step "Another deployment is running."; exit 1; }

if [ -x /opt/alt/alt-nodejs22/root/usr/bin/node ]; then
  export PATH=/opt/alt/alt-nodejs22/root/usr/bin:$PATH
fi
renice -n 15 $$ > /dev/null 2>&1 || true
export NEXT_TELEMETRY_DISABLED=1 UV_THREADPOOL_SIZE=2 TOKIO_WORKER_THREADS=2 RAYON_NUM_THREADS=2
unset HOSTNAME PORT || true
# Native modules start one thread per visible core. The server shows 32 cores but
# allows 100 processes/threads in total, so show the build only two of them.
export VIPS_CONCURRENCY=1
if command -v taskset > /dev/null; then
  first=$((RANDOM % $(nproc)))
  taskset -cp "$first,$(((first + 1) % $(nproc)))" $$ > /dev/null 2>&1 || true
fi
# The hosting shell caps address space; without this flag every WebAssembly
# instance (fetch, webpack hashing) reserves ~10 GB of it and fails.
export NODE_OPTIONS=--disable-wasm-trap-handler

TEST_PID=
cleanup() {
  [ -z "$TEST_PID" ] || kill "$TEST_PID" 2>/dev/null || true
  # The build rewrites these; cPanel refuses to deploy a modified checkout.
  git -C "$SRC" checkout -q -- frontend/next-env.d.ts frontend/tsconfig.json 2>/dev/null || true
}
trap cleanup EXIT

step "Commit $(git -C "$SRC" rev-parse --short HEAD 2>/dev/null || echo unknown), node $(node -v)"
test -f "$LIVE/app.cjs"
test -f "$LIVE/.env.production"

cd "$SRC/frontend"
cp "$LIVE/.env.production" .env.production
step "Limits: address space $(ulimit -v) KB, data $(ulimit -d) KB, processes $(ulimit -u), cores visible $(nproc)"
step "Installing packages"
NODE_ENV=development npm install --no-save --no-audit --no-fund --maxsockets=3
step "Building"
rm -rf .next
LOW_MEMORY_BUILD=1 NODE_ENV=production NODE_OPTIONS="$NODE_OPTIONS --max-old-space-size=900" \
  node node_modules/next/dist/bin/next build --webpack
test -f .next/standalone/server.js

step "Assembling"
rm -rf "$NEW"
cp -r .next/standalone "$NEW"
cp -r .next/static "$NEW/.next/static"
cp -r public "$NEW/public"
cp "$LIVE/app.cjs" "$NEW/app.cjs"
cp "$LIVE/.env.production" "$NEW/.env.production"
mkdir -p "$NEW/tmp"
# Photos the live site has already resized: without these, every release starts slow again.
if [ -d "$LIVE/.next/cache/images" ]; then
  mkdir -p "$NEW/.next/cache"
  cp -r "$LIVE/.next/cache/images" "$NEW/.next/cache/images" || rm -rf "$NEW/.next/cache/images"
fi
BUILD_ID=$(cat "$NEW/.next/BUILD_ID")

step "Testing build $BUILD_ID before it goes live"
(cd "$NEW" && exec env PORT="$PORT_TEST" NODE_ENV=production node app.cjs 9>&-) > "$LOGDIR/test-server.log" 2>&1 &
TEST_PID=$!
for _ in $(seq 30); do
  curl -s -o /dev/null -m 3 "http://127.0.0.1:$PORT_TEST/robots.txt" && break
  sleep 1
done
for path in / /contact /tours /destinations /destinations/lalibela /gallery /blog /about /sitemap.xml; do
  code=$(curl -s -o /dev/null -m 40 -w '%{http_code}' "http://127.0.0.1:$PORT_TEST$path" || true)
  step "  $code $path"
  [ "$code" = 200 ]
done
kill $TEST_PID
wait $TEST_PID 2>/dev/null || true

step "Swapping in the new version (previous: $PREV)"
mv "$LIVE" "$PREV"
mv "$NEW" "$LIVE" || { mv "$PREV" "$LIVE"; false; }
touch "$LIVE/tmp/restart.txt"

ok=0
for _ in $(seq 20); do
  sleep 3
  build=$(curl -s -o /dev/null -m 20 -w '%{http_code}' "$SITE/_next/static/$BUILD_ID/_buildManifest.js" || true)
  home=$(curl -s -o /dev/null -m 20 -w '%{http_code}' "$SITE/" || true)
  if [ "$build" = 200 ] && [ "$home" = 200 ]; then ok=1; break; fi
done
if [ "$ok" != 1 ]; then
  step "Live check failed (build $build, home $home). Rolling back."
  mv "$LIVE" "$BASE/frontend-failed-$(date +%H%M%S)"
  mv "$PREV" "$LIVE"
  mkdir -p "$LIVE/tmp" && touch "$LIVE/tmp/restart.txt"
  step "ROLLED BACK"
  exit 1
fi
step "DONE: build $BUILD_ID is live"

# Resize the admin's own photos now, so the first visitor does not wait for it.
{
  for path in / /tours /destinations /gallery /blog; do echo "$SITE$path"; done
  curl -s -m 40 "$SITE/sitemap.xml" | grep -oE "$SITE/tours/[a-z0-9-]+" | sort -u || true
} | while read -r page; do
  curl -s -m 40 "$page" || true
done | grep -oE '/_next/image\?url=%2Fapi[^" ]+' | sed 's/&amp;/\&/g' | grep -E 'w=(640|750|828|1080|1200|1920)&' | sort -u > "$LOGDIR/photos.txt" || true
while read -r photo; do
  curl -s -o /dev/null -m 40 -H 'Accept: image/webp' "$SITE$photo" || true
done < "$LOGDIR/photos.txt"
step "Prepared $(wc -l < "$LOGDIR/photos.txt") photo sizes"
