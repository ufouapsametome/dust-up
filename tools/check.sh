#!/bin/bash
# bash check.sh <app folder of the version before this one> [codes]      everything that has to hold before a new version goes out, five to ten minutes on two processors.
# One line for each check; the details are left in /tmp/check. Name the forts you rebuilt: "c11 k11". Without any, it is the newest batch of clockwork forts (Levels.built) if the version before did not have it yet.
# If it did, no fort is meant to have changed at all, and the checks that need a list of forts take every clockwork fort there is.
# It ends with ALL GOOD, or with a list of what to look into.
cd "$(dirname "$0")" || exit 1
OLD=$(cd "$1" 2> /dev/null && pwd) || { echo "which folder holds the version before this one?"; exit 1; }
D=/tmp/check; rm -rf $D; mkdir -p $D; BAD=""
built() { node -e "const B=require('$1').built||{},k=Math.max(8,...Object.keys(B));console.log('$2'==='all'?Object.values(B).flat().join(' '):'$2'==='game'?k:B[k].join(' '))"; }
WAS=$(built "$OLD/js/levels.js" game); if [ -n "$2" ]; then IDS=$2; WANT=$2; elif [ "$(built ../app/js/levels.js game)" -gt "$WAS" ]; then IDS=$(built ../app/js/levels.js new); WANT=$IDS; else IDS=$(built ../app/js/levels.js all); WANT=""; fi
RE="^($(echo $IDS | tr ' ' '|'))r?\$"
echo "forts: $IDS (both rounds). The version before this one was GAME $WAS"
run() { local name=$1 good=$2; shift 2; local t=$SECONDS; "$@" > $D/$name.txt 2>&1; if grep -Eq "$good" $D/$name.txt; then echo "ok    $name ($((SECONDS - t))s)"; else echo "LOOK  $name ($((SECONDS - t))s): $(tail -2 $D/$name.txt | tr '\n' ' ' | cut -c1-260)"; BAD="$BAD $name"; fi; }
run idle "; 0 with somebody knocked out" node idle.js "$RE"                       # nobody is knocked out and nothing breaks until something has been thrown at it
run proof " 0 lacking something" node proof.js $D/proof.json 0 1 "$RE" 2           # each can be won, can earn three pompoms and can earn its star
run hard "never won on Hard: none" node hard.js 0 1 1.3 "$RE"                      # and can be won on Hard
run lines "." node lab.js lines "($(echo $IDS | tr ' ' '|'))r?" -n 40              # the written ways to win. Read this one yourself: 75% or better, and 0 where it says it does not work
run every " 0 with something to look at" node every.js "$RE"                       # each opens, draws and plays in the real page
run t_lines " 0 failed" node t_lines.js $IDS                                       # the first written way to win, in the real page: same score, star, replay
run twins " 0 differ" node twins.js                                               # the page and the scripts build the same forts
run overlap "915x412.* 0 to look at" node overlap.js 915x412                      # nothing important sits under a button
run compare "0 came out differently" node compare.js "$OLD"                       # everything else still plays exactly as it did
CH=$(grep -E "^forts " $D/compare.txt | sed 's/.*changed //' | tr ' ' '\n' | sed 's/r$//' | grep . | sort -u | tr '\n' ' '); WANT=$(echo $WANT | tr ' ' '\n' | grep . | sort -u | tr '\n' ' '); [ "$CH" = "$WANT" ] && echo "ok    ${WANT:+only those }${WANT:-no }forts changed" || { echo "LOOK  forts that changed: $CH"; BAD="$BAD changed"; }
for t in t_flow t_menus t_touch t_end t_cartoon t_gags t_tips; do run $t " 0 failed" node $t.js; done          # t_tips (8.4): the tip and the note beside the launcher cover nothing, in any level
run t_code " 0 failed" env GAME=$WAS node t_code.js "$OLD"; run t_update "ok   everything is still there" env GAME=$WAS node t_update.js "$OLD" ../app
echo; cat $D/lines.txt; echo; [ -z "$BAD" ] && echo "ALL GOOD (after $((SECONDS / 60)) minutes)" || echo "LOOK INTO:$BAD"
