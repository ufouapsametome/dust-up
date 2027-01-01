#!/bin/bash
# bash quick.sh <app folder of the version before this one> [what you changed]      the check for an ordinary update, about five minutes (10.3). This is the one to use.
#   What you changed: the names of tests that go with it, the codes of levels you changed, or both:   t_lava      t_menus t_sizes      c5 k7      Nothing behind it is fine, too.
# It always does the same few things: no names clash, no level plays differently that was not meant to, the game starts and can be played, the menus and the touch work, and an update keeps everything that was won.
# On top come the tests you name, and for levels you name whether they can be won, on Hard as well, and whether their written ways work. Nothing else: levels nobody touched are not played through again.
# THE OWNER'S RULE (December 31, 2026): tests may take up to 30 minutes for one update. If they are likely to take longer, ask first. So this works out how long it will take, and stops if that is more, unless ASKED=1 stands in front of it.
# The full sweep of the whole game is check.sh, two hours. It is not part of an ordinary update.
cd "$(dirname "$0")" || exit 1
OLD=$(cd "$1" 2> /dev/null && pwd) || { echo "which folder holds the version before this one?"; exit 1; }; shift
D=/tmp/quick; rm -rf $D; mkdir -p $D; BAD=""; TESTS=""; IDS=""; NAMED=""; ALWAYS="t_flow t_menus t_touch t_update"
for a in $(echo "$@" | tr ',' ' '); do case $a in
  t_*) [ -e "$a.js" ] || { echo "there is no test called $a"; exit 1; }; echo " $ALWAYS $TESTS " | grep -q " $a " || TESTS="$TESTS $a";;
  bx*) NAMED="$NAMED $a"; echo "$TESTS " | grep -q " t_bonus " || TESTS="$TESTS t_bonus";;          # the bonus levels have rules of their own that the automated player knows nothing of
  *) a=${a%r}; node -e "process.exit(require('../app/js/levels.js').index('$a') >= 0 ? 0 : 1)" 2> /dev/null || { echo "$a is neither a test nor the code of a level (node codes.js finds a code)"; exit 1; }; IDS="$IDS $a"; NAMED="$NAMED $a";; esac; done
# seconds, as measured for 10.3 on two processors
secs() { case $1 in t_gags) echo 880;; t_sizes) echo 210;; t_hints) echo 130;; t_girls) echo 390;; t_pop) echo 280;; t_bonus) echo 90;; t_scenes) echo 520;; *) echo 60;; esac; }
N=$(echo $IDS | wc -w); T=$((250 + N * 15)); for t in $TESTS; do T=$((T + $(secs $t))); done; M=$(((T + 59) / 60))
echo "about $M minutes: the basics$([ $N -gt 0 ] && echo ", $N levels")${TESTS:+,$TESTS}"
if [ $M -gt 30 ] && [ "$ASKED" != 1 ]; then echo "STOPPED. That is more than the 30 minutes the owner allows without being asked. Name less, or tell them how long it takes and what for, and wait for a yes. Then put ASKED=1 in front."; exit 2; fi
run() { local name=$1 good=$2; shift 2; local t=$SECONDS; "$@" > $D/$name.txt 2>&1; if grep -Eq "$good" $D/$name.txt; then echo "ok    $name ($((SECONDS - t))s)"; else echo "LOOK  $name ($((SECONDS - t))s): $(tail -2 $D/$name.txt | tr '\n' ' ' | cut -c1-260)"; BAD="$BAD $name"; fi; }
run clash "made twice: none; level names used twice: none" node clash.js
run compare " 0 came out differently" node compare.js "$OLD"
CH=$(grep -E "^forts " $D/compare.txt | sed 's/.*changed //' | tr ' ' '\n' | sed 's/r$//' | grep . | sort -u | tr '\n' ' '); WANT=$(echo $NAMED | tr ' ' '\n' | grep . | sort -u | tr '\n' ' ')
EXTRA=$(comm -23 <(echo $CH | tr ' ' '\n' | grep . | sort -u) <(echo $WANT | tr ' ' '\n' | grep . | sort -u) | tr '\n' ' '); [ -z "$EXTRA" ] && echo "ok    no level changed that you did not name" || { echo "LOOK  levels that changed and were not named: $EXTRA"; BAD="$BAD changed"; }
if [ $N -gt 0 ]; then ALT=$(echo $IDS | tr ' ' '|'); RE="^($ALT)r?\$"
  run idle "; 0 with somebody knocked out" node idle.js "$RE"; run proof " 0 lacking something" node proof.js $D/proof.json 0 1 "$RE" 2; run hard "never won on Hard: none" node hard.js 0 1 1.3 "$RE"
  run lines "." node lab.js lines "($ALT)r?" -n 40; run after " 0 come out differently" node after.js "($ALT)" 3; run every " 0 with something to look at" node every.js "$RE"; run t_lines " 0 failed" node t_lines.js $IDS; fi
WAS=$(node -e "console.log(Math.max(8,...Object.keys(require('$OLD/js/levels.js').built||{})))")          # the GAME number of the version before: the made-up saves and codes have to come from there
for t in t_flow t_menus t_touch $TESTS; do case $t in t_bonus) run $t "^all [0-9]+ ok" node $t.js;; t_code) run $t " 0 failed" env GAME=$WAS node $t.js "$OLD";; t_sizes) run $t "^0 problems" node $t.js;; t_scenes) run $t "^bad 0 errors \[\] long *$" node $t.js;; *) run $t "(^|[^0-9])0 failed" node $t.js;; esac; done
run t_update "ok   everything is still there" env GAME=$WAS node t_update.js "$OLD" ../app
[ $N -gt 0 ] && { echo; echo "The written ways to win. Read this yourself: 75% or better, and 0 where it says it does not work"; cat $D/lines.txt; }
echo; [ -z "$BAD" ] && echo "ALL GOOD (after $(((SECONDS + 59) / 60)) minutes). Now look at what you changed in the game itself, and leave it at that." || echo "LOOK INTO:$BAD (details in $D)"
