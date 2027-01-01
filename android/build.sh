#!/usr/bin/env bash
# Builds Dust-Up.apk from app/ (the game) and android/ (the shell around it).
# Needs: a JDK, Node, and the Ubuntu packages aapt apksigner zipalign dalvik-exchange libandroid-23-java.
# The signing key is android/dustup.jks and its password is in android/key.txt. Keep both: Android only installs an
# update over the game, with progress kept, when it is signed with this same key. Raise CODE for every new build.
set -euo pipefail
cd "$(dirname "$0")/.."
NAME=10.16; CODE=59; OUT=${1:-Dust-Up.apk}
JAR=$(ls /usr/lib/android-sdk/platforms/android-23/android.jar)
T=$(mktemp -d); trap 'rm -rf "$T"' EXIT; mkdir -p "$T/stub" "$T/cls" "$T/assets"
# some handoff packages came in parts, with the music or the painted pictures of the cutaway gags in a file of their own. Without those the app would build, and be silent, or show the old drawings
for f in app/js/music/theme.js app/js/music/mac_49.js app/js/music/win_mars.js app/js/music/win_mail.js app/js/music/win_lodge.js app/img/campaign-nice-package.webp app/img/campaign-shag-lodge.webp app/img/title-aisle.avif app/img/logo-plain.avif app/img/logo-gold.avif app/img/logo-rainbow.avif app/css/last-sale.css app/img/last-sale-play.avif app/img/last-sale-sheet.avif app/img/places/couch.avif app/img/places/coats.avif android/res/mipmap-xxxhdpi/ic_dust_up_foreground.webp app/js/girls/cheri.js app/img/girls/cheri-4.avif app/js/rectall.js app/js/rectall3_levels.js app/js/parcel2_levels.js app/js/shag_more_levels.js app/js/order.js app/js/toys.js app/js/jeers.js app/js/lava_lamps.js app/js/laundry.js app/img/laundry-washer.avif app/img/laundry-dryer.avif app/img/laundry-bits.avif app/js/puke.js app/img/room-shaft.webp app/js/dream.js app/img/gags/mac_01_03.avif app/img/gags/mac_49_07.avif app/img/gags/mac_38_08_foot.avif app/img/gags/mac_48_07.avif app/js/film/mac_40_02.js app/js/macabre_novelas.js app/js/music/mac_60.js app/img/gags/mac_60_07.avif app/js/bonus.js app/js/bonus_pop.js app/css/bonus.css app/js/bonus_levels6.js app/js/bonus_art6.js app/js/music/b13theremin.js app/js/clock7.js app/js/clock8.js app/js/gears7.js app/js/art12.js app/js/fx7.js app/js/epics.js app/js/epic_labor.js app/js/epic_clock.js app/js/epic_rake.js app/js/epic_tit.js app/js/epic_wind.js app/js/epic_desk.js app/css/epics.css app/fonts_epics.css app/js/music/ep_labor.js app/js/music/ep_clock.js app/js/music/ep_rake.js app/js/music/ep_tit.js app/js/music/ep_wind.js app/js/music/ep_desk.js; do [ -s "$f" ] || { echo "missing: $f. Has every file of the handoff package been unzipped into the same folder?"; exit 1; }; done
for f in $(grep -o '\(src\|href\)="[a-z][^":]*"' app/index.html | cut -d'"' -f2 | sort -u); do [ -s "app/$f" ] || { echo "missing: app/$f, a file app/index.html asks for"; exit 1; }; done          # 9.3
[ "$(ls app/img/places/*.avif | wc -l)" -ge 45 ] || { echo "missing: pictures in app/img/places, one for each of the 45 places"; exit 1; }          # 10.6
[ "$(ls app/img/repaint/*.avif | wc -l)" -ge 54 ] || { echo "missing: pictures in app/img/repaint, the repainted things of 10.7. Without them the old drawings show"; exit 1; }          # 10.7
for f in $(grep -o "img/gags/[a-z0-9_]*\.avif" app/js/macabre_art.js | grep -v mac_01_c | sort -u); do [ -s "app/$f" ] || { echo "missing: app/$f, a picture macabre_art.js asks for"; exit 1; }; done
grep -q "VERSION = '$NAME'" app/js/main.js || { echo "app/js/main.js does not say $NAME"; exit 1; }
javac -nowarn -Xlint:-options -source 8 -target 8 -bootclasspath "$JAR" -d "$T/stub" android/stub/android/webkit/*.java
javac -nowarn -Xlint:-options -source 8 -target 8 -bootclasspath "$JAR" -cp "$T/stub" -d "$T/cls" android/src/app/dustup/game/*.java
dalvik-exchange --dex --min-sdk-version=26 --output="$T/classes.dex" "$T/cls"
cp -r app/. "$T/assets/"
node tools/lean.js "$T/assets"          # 10.0: the notes in the code stay in app/, they are not in the app
find "$T" -exec touch -t 202612280000 {} +
aapt package -f -M android/AndroidManifest.xml -S android/res -A "$T/assets" -I "$JAR" --min-sdk-version 26 --target-sdk-version 36 --version-code $CODE --version-name $NAME -0 arsc -0 avif -F "$T/raw.apk" > /dev/null
(cd "$T" && aapt add raw.apk classes.dex > /dev/null)
zipalign -f -z -p 4 "$T/raw.apk" "$T/aligned.apk"
P=$(cat android/key.txt)
apksigner sign --ks android/dustup.jks --ks-key-alias dustup --ks-pass "pass:$P" --key-pass "pass:$P" --min-sdk-version 26 --v1-signing-enabled false --out "$OUT" "$T/aligned.apk"
rm -f "$OUT.idsig"
apksigner verify --min-sdk-version 26 "$OUT" && echo "built $OUT ($(stat -c %s "$OUT") bytes)"
node tools/weigh.js "$OUT"          # 10.0: what is in it, by weight. Stops if it is over the limit in tools/budget.json
