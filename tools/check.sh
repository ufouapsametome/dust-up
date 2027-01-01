#!/bin/bash
# THE FULL SWEEP: the whole game, 40 minutes with a few levels named, two hours with none. NOT for an ordinary update: that is quick.sh, five minutes. The owner wants to be asked before this one (December 31, 2026), so it does nothing unless ASKED=1 stands in front of it.
# ASKED=1 bash check.sh <app folder of the version before this one> [codes]
# One line for each check; the details are left in /tmp/check. Name the forts you rebuilt: "c11 k11". Without any, it is every batch of rebuilt forts (Levels.built) that the version before did not have yet (9.8: up to 9.7 only the newest one, and 9.8 brought three).
# If it had them all, no fort is meant to have changed at all, and the checks that need a list of forts take every fort that has its ways to win written beside it: the clockwork, the tightened ones and the three newest campaigns: 340 levels since 9.8, both rounds of each. Not the bonus levels (10.1): they have rules of their own that the automated player knows nothing of, and t_bonus sees to them.
# It ends with ALL GOOD, or with a list of what to look into.
cd "$(dirname "$0")" || exit 1
[ "$ASKED" = 1 ] || { echo "STOPPED. This is the full sweep of the whole game: 40 minutes to two hours. For an ordinary update use quick.sh, five minutes. If you think the change calls for this one, tell the owner why and how long it takes, and wait for a yes. Then put ASKED=1 in front."; exit 2; }
OLD=$(cd "$1" 2> /dev/null && pwd) || { echo "which folder holds the version before this one?"; exit 1; }
D=/tmp/check; rm -rf $D; mkdir -p $D; BAD=""
built() { node -e "const B=require('$1').built||{},L=require('$1'),k=Math.max(8,...Object.keys(B));console.log('$2'==='all'?L.defs.filter(d=>d.lines&&!d.bonus13).map(d=>d.id).join(' '):'$2'==='game'?k:Object.keys(B).filter(n=>+n>+'$3').flatMap(n=>B[n]).join(' '))"; }
WAS=$(built "$OLD/js/levels.js" game); if [ -n "$2" ]; then IDS=$2; WANT=$2; elif [ "$(built ../app/js/levels.js game)" -gt "$WAS" ]; then IDS=$(built ../app/js/levels.js new "$WAS"); WANT=$IDS; else IDS=$(built ../app/js/levels.js all); WANT=""; fi
RE="^($(echo $IDS | tr ' ' '|'))r?\$"
echo "forts: $IDS (both rounds). The version before this one was GAME $WAS"
run() { local name=$1 good=$2; shift 2; local t=$SECONDS; "$@" > $D/$name.txt 2>&1; if grep -Eq "$good" $D/$name.txt; then echo "ok    $name ($((SECONDS - t))s)"; else echo "LOOK  $name ($((SECONDS - t))s): $(tail -2 $D/$name.txt | tr '\n' ' ' | cut -c1-260)"; BAD="$BAD $name"; fi; }
run clash "made twice: none; level names used twice: none" node clash.js                                         # no two parts of the game use the same name (8.9)
run idle "; 0 with somebody knocked out" node idle.js "$RE"                       # nobody is knocked out and nothing breaks until something has been thrown at it
run proof " 0 lacking something" node proof.js $D/proof.json 0 1 "$RE" 2           # each can be won, can earn three pompoms and can earn its star
run hard "never won on Hard: none" node hard.js 0 1 1.3 "$RE"                      # and can be won on Hard
run lines "." node lab.js lines "($(echo $IDS | tr ' ' '|'))r?" -n 40              # the written ways to win. Read this one yourself: 75% or better, and 0 where it says it does not work
run after " 0 come out differently" node after.js "($(echo $IDS | tr ' ' '|'))" 3      # a level plays the same stepped the way the page does it as in the scripts (9.7)
run every " 0 with something to look at" node every.js "$RE"                       # each opens, draws and plays in the real page
run t_lines " 0 failed" node t_lines.js $IDS                                       # the first written way to win, in the real page: same score, star, replay
run twins " 0 differ" node twins.js                                               # the page and the scripts build the same forts
run overlap "915x412.* 0 to look at" node overlap.js 915x412                      # nothing important sits under a button
run stuck "; 0 with a game that never ended" node stuck.js "^(tr|dss|bx)[0-9]+r?\$|$RE" -n 6 -soon 60          # a lost game comes to its end by itself: somebody throws at random, in every level named, in the bonus levels, and wherever it used to go wrong (10.1)
run compare "0 came out differently" node compare.js "$OLD"                       # everything else still plays exactly as it did
CH=$(grep -E "^forts " $D/compare.txt | sed 's/.*changed //' | tr ' ' '\n' | sed 's/r$//' | grep . | sort -u | tr '\n' ' '); WANT=$(echo $WANT | tr ' ' '\n' | grep . | sort -u | tr '\n' ' '); [ "$CH" = "$WANT" ] && echo "ok    ${WANT:+only those }${WANT:-no }forts changed" || { echo "LOOK  forts that changed: $CH"; BAD="$BAD changed"; }
for t in t_flow t_menus t_touch t_end t_cartoon t_gags t_tips t_meet t_mail t_lodge t_rectall3; do run $t " 0 failed" node $t.js; done          # t_tips (8.4): the tip and the note beside the launcher cover nothing, in any level
run t_aisle " 0 failed" node t_aisle.js                                            # the Discount Aisle: the title, its three signs, the nine posters, and what happens when a picture is missing (9.9)
run t_bonus "^all [0-9]+ ok" node t_bonus.js                                       # the 48 bonus levels: each can be won, opens when it should, and comes along in the progress code
run t_lava " 0 failed" node t_lava.js                                               # the lava lamps: every level that has one, that nothing of a lamp is in front of whoever rides it, that the wax and the platform are where they should be, and the scene in which they are ridden (10.3)
run t_epics " 0 failed" node t_epics.js                                             # the six epics: every chapter of both rounds in the real page, saving, losing, pausing, screens of every shape (10.12)
run epic_ways "all ways work" node epic_ways.js                                     # and whether a hand that shakes can win them
run t_repaint " 0 failed" node t_repaint.js                                         # the repainted things: every picture is there and used, and without them the old drawings do it (10.7)
run t_laundry " 0 failed" node t_laundry.js                                         # the washer and the dryer in The Laundry Room: the windows are where the secret and the stories expect them, nothing moves outside them, every round opens (10.4)
run t_pop " 0 failed" node t_pop.js                                                 # the pop-up that says so when one has opened: when it comes and when not, that the level behind it stands still, and that all 48 fit on every screen (10.2)
run t_dev " 0 failed" node t_dev.js                                                 # every level unlocked, the cutaways every time (9.0)
run t_puke " 0 failed" node t_puke.js                                              # stress vomit (9.0)
run t_girls " 0 failed" node t_girls.js                                            # the pin-up breaks (8.8), about six minutes of it
run t_apart " 0 failed" node t_apart.js                                            # a pin-up girl and a cutaway keep apart (9.6)
run t_code " 0 failed" env GAME=$WAS node t_code.js "$OLD"; run t_update "ok   everything is still there" env GAME=$WAS node t_update.js "$OLD" ../app
echo; cat $D/lines.txt; echo; [ -z "$BAD" ] && echo "ALL GOOD (after $((SECONDS / 60)) minutes)" || echo "LOOK INTO:$BAD"
