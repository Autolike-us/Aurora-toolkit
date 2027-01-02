#!/usr/bin/env bash
# Rebuilds the promo videos. All five: ./build.sh   One or more: ./build.sh reply tiktok
set -euo pipefail
cd "$(dirname "$0")"
node studios/mk.cjs
node tools/mk.cjs
for name in "${@:-facebook instagram tiktok extract reply}"; do for k in $name; do
  (cd "build/$k" && node song.js && node engine/render.js video && node engine/render.js mux && node engine/render.js verify)
  echo "Done: promo-videos/build/$k/out/$k.mp4"
done; done
