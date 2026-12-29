#!/bin/bash
# Gói riêng một năm: npm run pack:year -- 2 → goi/economics-academy-nam-2.zip (thư mục nam-2/, đặt cạnh trang năm 1).
set -euo pipefail
cd "$(dirname "$0")/.."
y="${1:?Thiếu số năm}"; tmp="$(mktemp -d)"; mkdir -p goi "$tmp/nam-$y"
npx tsc -b
VITE_YEAR="$y" npx vite build --mode single --outDir "$tmp/build" --emptyOutDir --logLevel warn
cp "$tmp/build/index.html" "$tmp/nam-$y/"
npx tsx scripts/bang.ts "$y" > "$tmp/bang.md"
sed -e "/{{BANG}}/{r $tmp/bang.md" -e 'd;}' scripts/pages/README-nam.md | sed "s/nam-2/nam-$y/g; s/năm 2/năm $y/g" > "$tmp/nam-$y/README.md"
rm -f "goi/economics-academy-nam-$y.zip"; out="$PWD/goi/economics-academy-nam-$y.zip"
(cd "$tmp" && zip -qrX "$out" "nam-$y")
ls -lh "$out"
