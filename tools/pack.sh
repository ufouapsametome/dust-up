#!/bin/bash
# bash pack.sh <number> [where to put it]      puts the handoff package together: the folder this project sits in (HANDOFF.md, Dust-Up project, Reference) becomes "Dust-Up handoff <number>.zip".
# It stops if something is missing, if a number in one place does not match the same number in another, or if the package is too big to attach to a chat.
set -e
N=$1; [ -n "$N" ] || { echo "which number? The one before this is in the first line of HANDOFF.md"; exit 1; }
P=$(cd "$(dirname "$0")/.." && pwd); TOP=$(dirname "$P"); OUT=${2:-$(dirname "$TOP")}; mkdir -p "$OUT"; ZIP="$OUT/Dust-Up handoff $N.zip"
for f in "$TOP/HANDOFF.md" "$P/README.md" "$P/android/dustup.jks" "$P/android/key.txt" "$P/app/index.html" "$P/tools/check.sh" "$P/tools/lab.js" "$TOP/Reference"; do [ -e "$f" ] || { echo "missing: $f"; exit 1; }; done
V=$(sed -n "s/.*VERSION = '\([0-9.]*\)'.*/\1/p" "$P/app/js/main.js" | head -1)
grep -q "^NAME=$V;" "$P/android/build.sh" || { echo "android/build.sh does not say $V"; exit 1; }
head -1 "$TOP/HANDOFF.md" | grep -q "handoff $N, version $V" || { echo "the first line of HANDOFF.md should say: # Dust-Up handoff $N, version $V"; exit 1; }
head -1 "$P/README.md" | grep -q "Dust-Up $V" || { echo "the first line of README.md does not say $V"; exit 1; }
STRAY=$(cd "$TOP" && find . -name '*.apk' -o -name node_modules -o -name '*.wav' -o -name '.DS_Store' -o -name '*.log' | head -5); [ -z "$STRAY" ] || { echo "does not belong in the package: $STRAY"; exit 1; }
rm -f "$ZIP"; (cd "$(dirname "$TOP")" && zip -qr9 "$ZIP" "$(basename "$TOP")" -x '*.apk')
S=$(stat -c %s "$ZIP"); echo "$ZIP: $((S / 1000)) KB of 30000"; [ "$S" -lt 29900000 ] || { echo "TOO BIG to attach. See \"The next package\" in HANDOFF.md"; exit 1; }
unzip -tq "$ZIP" | tail -1
