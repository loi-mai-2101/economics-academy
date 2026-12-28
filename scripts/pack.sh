#!/bin/bash
# Tạo hai gói zip trong goi/. Chạy sau build:single.
set -euo pipefail
cd "$(dirname "$0")/.."
mkdir -p goi
out="$PWD/goi"; tmp="$(mktemp -d)"
mkdir "$tmp/economics-academy"
cp dist-single/index.html scripts/pages/README.md "$tmp/economics-academy/"
rm -f "$out/economics-academy-github-pages.zip" "$out/economics-academy-ma-nguon.zip"
(cd "$tmp" && zip -qrX "$out/economics-academy-github-pages.zip" economics-academy)
zip -qrX "$out/economics-academy-ma-nguon.zip" . -x 'node_modules/*' 'dist/*' 'dist-single/*' 'goi/*' '.claude/*' '*.tsbuildinfo' '*.DS_Store'
ls -lh "$out"
