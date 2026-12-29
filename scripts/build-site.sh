#!/bin/bash
# Dựng trang web như trên GitHub Pages vào dist-site/: năm 1 ở ngoài cùng, năm N ở nam-N/. Danh sách năm: PUBLISHED trong src/roadmap.ts.
set -euo pipefail
cd "$(dirname "$0")/.."
npx tsc -b
rm -rf dist-site
for y in $(npx tsx -e "import('./src/roadmap.ts').then((r) => console.log(r.PUBLISHED.join(' ')))"); do
  out=dist-site; [ "$y" = 1 ] || out="dist-site/nam-$y"
  VITE_YEAR="$y" npx vite build --mode single --outDir "$out" --logLevel warn
done
ls -lh dist-site/index.html dist-site/nam-*/index.html
