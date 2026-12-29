#!/bin/bash
# Tạo hai gói zip trong goi/. Chạy sau build:single.
set -euo pipefail
cd "$(dirname "$0")/.."
mkdir -p goi
out="$PWD/goi"; tmp="$(mktemp -d)"
mkdir "$tmp/economics-academy"
cp dist-single/index.html "$tmp/economics-academy/"
npx tsx scripts/bang.ts > "$tmp/bang.md"
sed -e "/{{BANG}}/{r $tmp/bang.md" -e 'd;}' scripts/pages/README.md > "$tmp/economics-academy/README.md"
rm -f "$out/economics-academy-github-pages.zip" "$out/economics-academy-ma-nguon.zip"
(cd "$tmp" && zip -qrX "$out/economics-academy-github-pages.zip" economics-academy)
zip -qrX "$out/economics-academy-ma-nguon.zip" . -x '.git/*' 'docs/*' 'test-results/*' 'node_modules/*' 'dist/*' 'dist-single/*' 'dist-site/*' 'goi/*' '.claude/*' 'node_modules/.vite*' '*.tsbuildinfo' '*.DS_Store'
ls -lh "$out"
