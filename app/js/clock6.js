/* Dust-Up: clockwork, batch 6. Sixteen more dull forts, from The Shithole and Uranus, taken apart and put together again as machines. Laid out like clock5.js: both rounds of each side by side, and everything about a fort written beside it.
   THE SIXTEEN PLANS (the last four were asked for right after the first twelve) (written before any of it was built, and brought up to date afterwards):
   c19 The Casting Couch 19, Bedpost Notches. IDEA: a folding bed. JOKE: THE FOAM REMEMBERS. WAY: the pouf, then the push. ALSO: the push, then a pound. WORSE: the push alone, a tent. ROUND 2: they are lying on it.
   k12 The Sticky Floor 12, Sugar Rush. IDEA: a mint in a bottle of cola that can be tipped. JOKE: NOW WITH MORE HEAD. WAY: the string, wait, tip. WORSE: tip first. ROUND 2: the first bottle has to set off the second.
   k16 The Sticky Floor 16, Erotic Fan Fiction. IDEA: dirty pages on the wind. JOKE: HANDS ON THE TABLE. WAY: fans off, one, both. ALSO: a fan switched in midair. WORSE: the wrong fan, and the shredder has it. ROUND 2: a slow reader.
   a12 The Attic 12, Old Records. IDEA: the speed is what hurts. JOKE: DO NOT PLAY SLOWLY. WAY: 78, then 33 on the same record. WORSE: 33 while they are under glass. ROUND 2: breaking the glass first deafens two of them.
   l13 The Laundry Room 13, Commando Day. IDEA: a line that runs into a wringer, with an iron on it. JOKE: TAKE THEM OFF FIRST. WAY: one turn, cut, crank. WORSE: crank it all the way. ROUND 2: two irons, and the first one is at the door.
   l16 The Laundry Room 16, Clingy Ex. IDEA: they are tied together. JOKE: ONE BAG PER EX. WAY: loose on the left, then the suitcase. WORSE: the suitcase first. ROUND 2: a bag at each end.
   m18 The Hairy Moon 18, Total Eclipse of the Fart. IDEA: a cloud that blocks the sun. JOKE: DOME SWEET DOME. WAY: the cushion nearest the sun. WORSE: the other one. ROUND 2: two clouds at once.
   t6  Tin Can Station 6, Shorting Out the Vibrator. IDEA: what buzzes slides. JOKE: CREW MORALE. WAY: tip the board, then short it out. WORSE: short it out first, and they are in the ball pit. ROUND 2: two boards.
   t11 Tin Can Station 11, Vending Machine. IDEA: bait, and a tin that is stuck over it. JOKE: DO NOT HUMP MACHINE. WAY: chips, beans, hump. WORSE: no chips. ROUND 2: two of each, and the order matters.
   b13 The Chastity Belt 13, The Neighbors Can Hear. IDEA: two worlds are cogs. JOKE: WE CAN HEAR YOU TURNING. WAY: always the same way round. WORSE: over the middle, into the rock. ROUND 2: three worlds, and a rock that has to go.
   b16 The Chastity Belt 16, Threesome Problem. IDEA: a heart that goes to whoever is hit on most. JOKE: ASK ABOUT OPEN ORBITS. WAY: one, two, three. WORSE: the big one first. ROUND 2: another heart, the other way round.
   p17 Planet Sock 17, Pair of Pairs. IDEA: falling forever, and changing partners. JOKE: ALL PAIRS WELCOME. WAY: let it get fast, then swap. WORSE: too soon. ROUND 2: too late as well.
   k6  The Sticky Floor 5, Salt and Battery. IDEA: plain water does not carry a current. JOKE: SALT TO TASTE. WAY: salt, wait, switch. WORSE: the switch first, and the battery is flat. ROUND 2: two tanks and a shaker for one.
   a11 The Attic 11, Jimmy Hats. IDEA: a rubber hat lifts you, until it bursts. JOKE: ONE SIZE FITS MOST. WAY: pump, wait, pump. ALSO: a bunny is as good as a pin. WORSE: no patience. ROUND 2: thin ones and an extra strong one on one pump.
   m11 The Hairy Moon 11, Moon Base, Third Base. IDEA: when you swing decides where it goes. JOKE: GRAB A BAT. WAY: one straight, one late. WORSE: swing at nothing. ROUND 2: over a wall, and a fast one.
   b11 The Chastity Belt 11, It's a Small Willy After All. IDEA: a pebble that grows on every lap. JOKE: SIZE MATTERS. WAY: the horn, then the pebble. WORSE: the pebble alone. ROUND 2: turn the pebble and not the horn.
   The rules of all these parts are in gears6.js, their pictures in art11.js, their noises in fx6.js. */
(function (root, make) {
  if (typeof module === 'object' && module.exports) make(require('./levels.js'), require('./sim.js'));
  else make(root.Levels, root.Sim);
})(typeof globalThis !== 'undefined' ? globalThis : this, function (Levels) {
  'use strict';
  const { cos, sin, PI } = Math, rep = (n, f) => { for (let i = 0; i < n; i++) f(i); }, both = f => { f(-1); f(1); };
  const UP = PI / 2, DOWN = -PI / 2, LEFT = PI;
  const W6 = (x, y, r, o = {}) => ({ x, y, r, pull: 30, reach: r + 4.1, style: 'marble', ...o });
  const CLOCK = {
    /* BEDPOST NOTCHES (Casting Couch 19). Was: a ruler on crayons, with paint pots on it. Now a folding bed that stands up against its own bedpost, and comes down on whoever is underneath.
       The pouf holds it up like a tent. Round 1: down on the pouf from nearly straight above, which knocks it out, and then a push up high. The bed comes down flat, and its edge catches the near end of a board with a sweeper on the far end.
       Another way: push it over the pouf, and then pound the tent flat with Chode, on the far half of it, past the pouf. Anywhere else the pouf holds. A push on its own, the throw everybody makes first, makes the tent and nothing else.
       Round 2: they are lying on it. Somebody heavy who stamps on the striped foot throws all of them out and stands it up again, and now it can come down on the one who was hiding under it. Pushing first does nothing: it is down already. */
    c19: {
      settle: 0, q: 'clod fluff clod', tough: 1, star: ['shots', 2], pom: [5800, 9800], tip: 'Every notch is a robot who never called back', hints: ['That bed folds down if somebody leans on it. With that pouf under there, though, all it makes is a tent.', 'Get the pouf out of the way first, or bring something heavy down on the bed afterward.', 'Chode, nearly straight up, down on the pouf. Then Fluffer against the top of the bed.'],
      lines: [['pouf, push', 'clod:74', 'fluff:22'], ['push, and then a pound on top of it', 'clod:17', 'fluff:-20', 'clod:42:x16.2'], ['push first: does not work', 'fluff:20', 'clod:50']],
      two: { q: 'clod fluff fluff', tough: 1, star: ['shots', 2], pom: [9500, 13500], tip: 'They made their bed. Now they’re lying on it', hints: ['They’re on top of it this time, so nobody gets squashed until it stands up.', 'The striped end sticks out past the hinge. Something heavy on it and the other end jumps.', 'Chode in a lob, pounding the striped end. When the bed’s standing up, Fluffer against it.'], lines: [['stamp, push', 'clod:30:.8', 'fluff:20:-:1:2.5'], ['high stamp', 'clod:50:1', 'fluff:20:-:1:2.5'], ['push first, like last time: does not work', 'clod:14', 'fluff:20', 'fluff:20']] },
      build(b, two) {
        const X = two ? 13.2 : 12, Y = two ? 1.02 : .62;
        if (!two) { b.bed6(X, Y, 6.4); b.pouf6(15.35, 0, { w: 1.7 }); b.bot('mini', 13.5, 0, { hpk: 6 }); b.bot('mini', 17.2, 0, { hpk: 6 }); }
        else { b.bed6(X, Y, 6.2, { flat: 1, foot: .8 }); b.bot('mini', 15, Y + .25); b.bot('sweeper', 16.6, Y + .25); b.bot('mini', 18.4, Y + .25); b.bot('mini', 16, 0, { hpk: 6 }); }
        { const q = X + (two ? 6.8 : 7); b.land('oak', [[q - .35, 4.2], [q + 3.6, 4.2], [q + 3.6, 0], [q + 3.25, 0], [q + 3.25, 3.85], [q - .35, 3.85]]); }
        b.lob6(X + (two ? 6.8 : 7), Y + .1, .24, 3.2, -.3, 'sweeper');
        b.placard(['THE FOLD-AWAY', two ? 'SLEEPS THREE. ONCE' : 'THE FOAM REMEMBERS'], 6.4, 0, 2.8, 1.6, { b: .92 });
      }
    },
    /* SUGAR RUSH (Sticky Floor 12). Was: a pyramid of sugar cubes. Now cola and a mint. The mint hangs over the neck, takes a moment to work (FUSE in gears6.js), and then the bottle shoots a jet for as long as JET says. The bottle stands on a hinge, and the jet goes where it points.
       Round 1: the string, a wait, and then tip the bottle, so that the jet sweeps from the one who hovers over it down to the three on the crate. Another way: tip it early and use the last throw on the one up there. Tip it before the mint is in, and the mint misses.
       Round 2: a second bottle that is bolted down, with two of them right over it under a hood. Its mint hangs out of reach, but the first jet cuts that string on its way past, if it is still high enough by then. Tipped early, like last time, it goes by underneath. */
    k12: {
      settle: 0, q: 'fluff fluff fluff', tough: 1, star: ['shots', 2], pom: [8000, 12000], tip: 'One bottle, one mint. Stand well back', hints: ['Cola and mints don’t get along. There’s a mint on a string, right over the neck of that bottle.', 'It takes a moment to blow, and the bottle’s on a hinge. Where it points when it does is up to you.', 'Fluffer through the string, up high. Wait a moment, then Fluffer low into the bottle, so it falls over while it’s blowing.'],
      lines: [['mint, wait, tip it while it blows', 'fluff:41', 'fluff:14:-:1:1.1'], ['mint, tip it early, and one for him upstairs', 'fluff:41', 'fluff:14:-:1:.4', 'fluff:53'], ['tip first: does not work', 'fluff:14', 'fluff:41', 'fluff:20']],
      two: { q: 'fluff fluff fluff', tough: 1, star: ['shots', 2], pom: [9000, 13000], tip: 'Two bottles, and one of them won’t bend over', hints: ['The second one’s bolted down. All it can do is shoot straight up, and look who’s hiding up there.', 'You can’t reach the second mint’s string from outside. But that first bottle shoots a long way.', 'Fluffer through the first string. Just before it blows, Fluffer low into the bottle. It’ll do the rest.'], lines: [['mint, wait till it blows, tip it', 'fluff:44', 'fluff:14:-:1:.7'], ['tip it early, like last time: does not work', 'fluff:44', 'fluff:14', 'fluff:20']] },
      build(b, two) {
        const X = two ? 10.9 : 12.4, Y = .55, S = two ? 20.4 : 17.2;
        b.cola6(X, Y, 86); b.mint6(X, 5.6, two ? [X - 3.2, 4.6, X - 2, 8, X, 8] : [X - 3, 4.6, X - 1.8, 8, X, 8], two ? [1, 2] : undefined);
        if (!two) b.bot('hover', X, 8.7, { hpk: 3 });
        else {
          const Z = 17; b.cola6(Z, Y, 86, { bolted: 1 }); b.mint6(Z, 5.1, [Z + .7, 8.6, Z, 6.6]);
          b.land('tin', [[Z - 1.9, 6.9], [Z - 1.2, 8.1], [Z - 1.2, 10.6], [Z + 1.2, 10.6], [Z + 1.2, 8.1], [Z + 1.9, 6.9], [Z + 1.65, 6.9], [Z + .9, 8.1], [Z + .9, 10.3], [Z - .9, 10.3], [Z - .9, 8.1], [Z - 1.65, 6.9]]);
          b.bot('hover', Z, 8.6, { hpk: 6 }); b.bot('hover', Z, 9.35, { hpk: 6 });
        }
        b.land('oak', [[S, 0], [S, 1.25], [S + (two ? 3.4 : 5.2), 1.25], [S + (two ? 3.4 : 5.2), 0]]); (two ? [['mini', .8], ['sweeper', 2.2]] : [['mini', .8], ['sweeper', 2.2], ['mini', 3.7]]).forEach(([k, d]) => b.bot(k, S + d, 1.25, { hpk: 6 }));
        b.placard(['FIZZY BALLS', two ? 'TWICE THE HEAD' : 'NOW WITH MORE HEAD'], 6.3, 0, 2.8, 1.6, { b: .92 });
      }
    },
    /* EROTIC FAN FICTION (Sticky Floor 16). Was: a box on two batteries, and a fan beside it that had nothing to do with anything. Now a fan, and fiction. The pink button lets a page go (two for somebody heavy). It falls past two fans, and each one that is running carries it along, by one booth or by two. Whoever reads it is finished.
       Round 1: booth one with both fans off, booth two with the little one, and booth four with both. Booth three is a shredder. For the star there are only four throws: drop two pages, and switch the little fan on while the second one is still up there.
       Round 2: the little fan is on to begin with, booth two is the shredder, and the one in booth one is a slow reader who needs two pages. The star is for one hit that gives two of them something to read: both fans on, two pages, and the little fan off after the first one has gone past it. */
    k16: {
      settle: 0, q: 'clod fluff fluff fluff fluff', tough: 1, star: ['shots', 4], pom: [5600, 9600], tip: 'Pages come loose. So do the readers', hints: ['One page each is all it takes. They read it, they get hot, and that’s the end of them.', 'The pink button drops a page. The little fan carries it one booth over, the big one two, and both of them three.', 'Chode on the pink button, and wait. Little cord, pink button. Then the big cord, and the pink button again.'],
      lines: [['two pages, little fan, page, big fan, page', 'clod:46', 'fluff:26:-:1:2', 'fluff:42:-:1:1', 'fluff:8:-:1:2', 'fluff:42:-:1:1'], ['for the star: the little fan while the second page is still up there', 'clod:46', 'fluff:26:-:1:.1', 'fluff:8:-:1:2', 'fluff:42:-:1:1'], ['the big fan first: does not work', 'clod:8', 'fluff:42', 'fluff:42:-:1:2', 'fluff:26:-:1:2', 'fluff:42:-:1:1']],
      two: { q: 'fluff clod fluff fluff fluff fluff', tough: 1, star: ['split6'], pom: [7000, 8100], tip: 'The big one’s a slow reader', hints: ['The big one needs two pages before he goes off. And somebody left the little fan on.', 'The second booth’s a shredder now. Feed the big one first, with every fan off, and then the other two.', 'Little cord off, Chode on the pink button, wait. Big cord, pink button. Little cord, pink button.'], lines: [['the slow one first, then two booths on, then three', 'fluff:26', 'clod:46', 'fluff:8:-:1:3', 'fluff:42:-:1:1', 'fluff:26:-:1:3', 'fluff:42:-:1:1'], ['for the star: two pages, and the little fan off while the second one is still up there', 'fluff:8', 'clod:46:-:1:1', 'fluff:26:-:1:.2', 'fluff:8:-:1:3', 'fluff:42:-:1:1', 'fluff:42:-:1:1'], ['the slow one with the fan on, like last time: does not work', 'fluff:42', 'clod:46', 'fluff:42', 'fluff:26', 'fluff:8', 'fluff:42']] },
      build(b, two) {
        const L = 11.6, G = 2.7, X = L + 1.5, R = X + 3 * G + 1.35, T = 10;
        b.panel(L + .3, R, .2, T - .3, { c: ['#5c2a3e', '#2f1526'], lines: .8, stripe: 'rgba(255,190,150,.08)', sw: .4 });
        b.land('oak', [[L, 0], [L, T], [R + .3, T], [R + .3, 0], [R, 0], [R, T - .3], [L + .3, T - .3], [L + .3, 0]]);
        for (let i = 1; i < 4; i++) { const u = X + (i - .5) * G; b.land('oak', [[u - .12, 0], [u - .12, 1.9], [u + .12, 1.9], [u + .12, 0]]); }
        b.pages6(X, T - .8, 4, G, 0, two ? 'rxrr' : 'rrxr'); b.rack6(L - .4, 8.1); b.fan6(7.2, 1, two, L - .4, 5.5); b.fan6(4.6, 2, 0, L - .4, 2.9);
        (two ? ['max', 0, 'mini', 'sweeper'] : ['mini', 'sweeper', 0, 'mini']).forEach((k, i) => { if (k) b.bot(k, X + i * G, 0); });
        b.placard(['READING ROOM', two ? 'NO LICKING' : 'HANDS ON THE TABLE'], 6.6, 0, 2.8, 1.6, { b: .92 });
      }
    },
    /* OLD RECORDS (Attic 12). Was: spools and books. Now a gramophone. At 45 they dance, at 78 all the glass in the room goes, and 33 is the brown note. Whoever is under glass, or has something over his ears, hears nothing. The knob goes round 45, 33, 78, one place for somebody light and two for somebody heavy, also while a record is on.
       Round 1: 78 first, which frees two of them and drops a bowling ball on the one with earmuffs, and then back to 33 before the record is over. The needle first and then the knob takes one throw too many.
       Round 2: two pillows lie on a sheet of glass over two of them. Break it and they are over their ears. So 33 comes first, for those two, then 78, and then 33 again for the two under glass, all on one record. 78 first, like last time, loses. */
    a12: {
      settle: 0, q: 'clod fluff clod fluff', tough: 1, star: ['shots', 3], pom: [5800, 9800], tip: 'What breaks glass, and what breaks wind', hints: ['At 33 it plays the brown note, and nobody who hears it stays clean. But you can’t hear much through glass.', 'At 78 it’s shrill enough to break every glass in the room. And that bowling ball’s sitting on glass.', 'Chode on the knob, that’s 78. Fluffer on the needle. While it’s still playing, Chode on the knob again.'],
      lines: [['78, needle, 33 while it plays', 'clod:-2', 'fluff:14', 'clod:-2:-:1:1'], ['needle first, and then the knob: does not work', 'clod:15', 'fluff:-2', 'clod:-2', 'fluff:-2']],
      two: { q: 'clod fluff fluff clod fluff', tough: 1, star: ['shots', 4], pom: [6300, 10300], tip: 'She sleeps with two pillows. Not with you', hints: ['Break the glass under those pillows and they come down on two pairs of ears. No more music for them.', 'Two of them have nothing in front of them but air. Play them the brown note before you break anything.', 'Chode on the needle. Fluffer on the knob for 33, Fluffer again for 78, then Chode, all the way around to 33.'], lines: [['needle, 33, 78 and back to 33', 'clod:15', 'fluff:-2', 'fluff:-2:-:1:.6', 'clod:-2:-:1:.8'], ['78 first, like last time: does not work', 'clod:-2', 'fluff:14', 'fluff:-2:-:1:1', 'clod:-2', 'fluff:-2']] },
      build(b, two) {
        const X = 9.6; b.gramo6(X, 0);
        b.jar6(16.4, 0, 'mini'); b.jar6(18.3, 0, 'mini');
        if (!two) { b.bot('sweeper', 21.4, 0); b.deaf6(); b.land('oak', [[19.9, 0], [19.9, 3.4], [20.2, 3.4], [20.2, 0]]); b.land('oak', [[22.6, 0], [22.6, 3.4], [22.9, 3.4], [22.9, 0]]); const y = b.pane6(21.4, 3.4, 3); b.put('bowling', 21.4, y); }
        else { b.bot('mini', 20.7, 0); b.bot('mini', 22.1, 0); b.land('oak', [[19.5, 0], [19.5, 3], [19.8, 3], [19.8, 0]]); b.land('oak', [[23, 0], [23, 3], [23.3, 3], [23.3, 0]]); const y = b.pane6(21.4, 3, 3.8); b.put('pillow6', 20.6, y); b.put('pillow6', 22.2, y); }
        b.placard(['DIRTY OLD RECORDS', two ? 'EVERYTHING IS A GROOVE' : 'DO NOT PLAY SLOWLY'], 6, 0, 2.8, 1.6, { b: .92 });
      }
    },
    /* COMMANDO DAY (Laundry Room 13). Was: laundry baskets. Now a clothesline that runs into a wringer. Every turn of the crank brings everything one place nearer, two for somebody heavy. Robots go through it. Iron does not, and jams it for good.
       Round 1: one place, so that the iron hangs right over the tough one on the floor, cut it, and crank on. For the star, Fluffer touches the crank and then cuts the string on the same flight (39 degrees or so).
       Round 2: two irons, and the first one is one place from the wringer. Touch the crank before it is cut and all is lost. It hangs over one of the two on the floor, and the second comes to hang over the other after one turn. */
    l13: {
      settle: 0, q: 'fluff fluff clod fluff fluff', tough: 1, star: ['shots', 3], pom: [9500, 13500], tip: 'They forgot to get out of their pants first', hints: ['Every turn of the crank feeds the line into the wringer. Anybody still in his pants goes in with them.', 'Iron doesn’t go through a wringer. It stops it for good. One turn, though, and it’s right over the big one.', 'Fluffer on the crank. Fluffer through the iron’s string. Then Chode on the crank, and Fluffer to finish.'],
      lines: [['one place, cut the iron, two places, one more', 'fluff:49', 'fluff:36:-:1:1', 'clod:48', 'fluff:49:-:1:1'], ['for the star: the crank and the iron on one flight', 'fluff:39', 'fluff:49:-:1:1', 'clod:48:-:1:1'], ['the crank and nothing else: does not work', 'fluff:49', 'fluff:49:-:1:1', 'clod:48:-:1:1', 'fluff:49:-:1:1']],
      two: { q: 'clod fluff fluff fluff clod', tough: 1, star: ['plain'], pom: [10000, 12000], tip: 'Two irons, two big ones. Do the math', hints: ['The first iron’s one step away from the wringer. Touch that crank now and it’s jammed for good.', 'There’s somebody waiting under each of those irons. Drop one, then bring the other one over him.', 'Chode through the first string. Fluffer on the crank, Fluffer through the second string, and crank it all the way.'], lines: [['cut, one place, cut, one, two', 'clod:62', 'fluff:49', 'fluff:36:-:1:1', 'fluff:49:-:1:1', 'clod:48:-:1:1'], ['the crank first, like last time: does not work', 'clod:48', 'fluff:36', 'fluff:49', 'fluff:49']] },
      build(b, two) {
        const Y = 7.4, E = 21, G = 2.1;
        b.line6(8.4, Y, E, G, two ? [['iron', 1], ['mini', 2], ['iron', 3], ['sweeper', 4]] : [['mini', 1], ['sweeper', 2], ['iron', 3], ['mini', 4]]);
        if (two) b.bot('max', E - G, 0); b.bot('max', E - 2 * G, 0);
        b.placard(['PANTS WRUNG HERE', two ? 'NO IRONS. WE MEAN IT' : 'TAKE THEM OFF FIRST'], 5.9, 0, 2.8, 1.6, { b: .92 }); b.placard('WRINGER', E, Y + .45, 1.7, .6);
      }
    },
    /* CLINGY EX (Laundry Room 16). Was: boxes on batteries. Now three robots tied to one another with pantyhose, and to a suitcase, which would pull all of them off their shelf if the other end were not tied to a radiator.
       Round 1: the radiator end first, then the hose that holds the suitcase up. Dropping the suitcase first uses it up: it hangs on them, and they hang on the radiator.
       Round 2: baggage at both ends. Cut them loose on the left, drop the right one, and the left one hangs over somebody who has walls on both sides and nothing over his head. For the star, one flight cuts both of those. */
    l16: {
      settle: 0, q: 'fluff fluff fluff', tough: 1, star: ['shots', 2], pom: [8000, 12000], tip: 'If one of them goes, they all go', hints: ['They’re all tied to each other, and the last one’s tied to a whole lot of baggage.', 'That much baggage would drag them right off the shelf, if the other end weren’t tied to a radiator.', 'Fluffer through the hose by the radiator. Then Fluffer through the one that’s holding up the baggage.'],
      lines: [['the radiator, then the baggage', 'fluff:24', 'fluff:44'], ['the baggage first: does not work', 'fluff:44', 'fluff:24:-:1:1', 'fluff:24']],
      two: { q: 'fluff fluff fluff', tough: 1, star: ['shots', 2], pom: [9500, 13500], tip: 'Everybody has baggage. They have two', hints: ['Baggage at both ends now, and it balances. Nobody’s going anywhere until somebody lets go.', 'Cut them loose on the left and the right one takes them all. Which leaves a suitcase over somebody’s head.', 'Fluffer through the hose on the left. Then the one that’s holding up the right bag, then the left bag.'], lines: [['cut them loose on the left, drop the right one, drop the left one', 'fluff:24', 'fluff:43.9', 'fluff:35'], ['for the star: both hooks on one flight', 'fluff:24', 'fluff:43'], ['the baggage first: does not work', 'fluff:43.9', 'fluff:24:-:1:1', 'fluff:35']] },
      build(b, two) {
        const Y = 5.4, W = two ? 12.2 : 11.4, slick = { slick: 1 };
        /* the roof and the front, the shelf, and what it stands on */
        b.land('tin', [[W, Y + (two ? .5 : 1.55)], [W, Y + 2], [17, Y + 2], [17, Y + 1.7], [W + .3, Y + 1.7], [W + .3, Y + (two ? .5 : 1.55)]]); b.land('tin', [[W, Y - .35], [W, Y], [18, Y], [18, Y - .35], [15.4, Y - .35], [15.1, 0], [14.1, 0], [13.8, Y - .35]], slick);
        const B = b.bag6(19.4, 4.2, 3, .3, { aim: 0 }), row = [['mini', 13.7, Y], ['sweeper', 15.1, Y], ['mini', 16.5, Y], B];
        if (!two) { b.land('oak', [[8.6, 0], [8.6, 2.6], [10.2, 2.6], [10.2, 0]]); b.chain6([b.rad6(9.4, 2.6), ...row], .25, [[W, Y], [18, Y]]); }
        else { const A = b.bag6(10, 2.6, 3, .3, { aim: 0 }); b.chain6([A, ...row], .3, [[W, Y], [18, Y]]); b.hook6(A, 10, 9.2, [5.2, 7.3]); b.land('tin', [[9.1, 0], [9.1, .5], [9.35, .5], [9.35, 0]]); b.land('tin', [[10.65, 0], [10.65, .5], [10.9, .5], [10.9, 0]]); b.bot('mini', 10, 0, { hpk: 9 }); }
        b.hook6(B, 19.4, 9.2, [6.2, 7.8]); b.bot('sweeper', 19.2, 0, { hpk: 6 });
        b.placard(['LOST LOVE AND FOUND', two ? 'TWO BAGS PER EX' : 'ONE BAG PER EX'], 6, 0, 2.8, 1.6, { b: .92 });
      }
    },
    /* TOTAL ECLIPSE OF THE FART (Hairy Moon 18). Was: moon rocks on cans. Now everything runs on sunlight: the bubble over four of them, and the magnet that holds up a rock. A fart is a cloud. It climbs, it swells, and it puts out one beam after the other.
       Round 1: the near cushion. That close to the sun the two beams are close together, so that the bubble is down just when the rock comes. From the far cushion, the one with somebody on it, the cloud takes too long, and the rock bounces off the bubble. That one is for the last throw.
       Round 2: the wires are the other way round, and one cloud opens the bubble before the magnet. It takes two of them, so that the second one is in the lower beam when the first gets to the upper one. */
    m18: {
      settle: 0, q: 'clod fluff clod', tough: 1, star: ['shots', 2], pom: [8500, 12500], tip: 'He who smelt it, blocked it', hints: ['The bubble runs on sunlight. So does the magnet that’s holding up that rock.', 'A good fart blocks the sun. It floats up through one beam and then the other, and near the sun they’re close together.', 'Chode on the near cushion. The far one’s only there to fool you. Then Fluffer at whoever’s sitting on it.'],
      lines: [['the near cushion, then the one sitting on the other', 'clod:-11', 'fluff:4:-:1:4'], ['the one with somebody on it first: does not work', 'clod:6', 'fluff:-10', 'clod:-11']],
      two: { q: 'clod clod', tough: 1, star: ['plain'], pom: [6000, 7000], tip: 'One is never enough. Ask her', hints: ['Somebody swapped the wires. The bubble opens first now, and it’s shut again before the rock comes down.', 'Both beams have to be blocked at once. One cloud can’t be in two places. Two clouds can.', 'Chode on the cushion. When the cloud’s about halfway to the top beam, Chode on the cushion again.'], lines: [['one, wait till it is halfway up, and another', 'clod:4', 'clod:4:-:1:1.2'], ['one after the other at once: does not work', 'clod:4', 'clod:4:-:1:.2']] },
      build(b, two) {
        const S = [6.4, 9.6], X = 20.2, Z = 16.2, hi = two ? 7 : 5.9, lo = 1.9, post = (y0, y) => b.land('tin', [[Z - .12, y0], [Z - .12, y], [Z + .12, y], [Z + .12, y0]]);
        b.land('moon', [[X - 3, 0], [X - 2.7, .5], [X - 2.1, .45], [X - 1, .12], [X + 1, .12], [X + 2.1, .45], [X + 2.7, .5], [X + 3, 0]]); b.sun6(...S);
        b.dome6(X, .15, 2.35, 'a'); b.crane6(X + (two ? .325 : .45), 9.7, 'b', .9);
        for (const d of [-1.5, -.5, .5, 1.5]) b.bot(d === .5 ? 'sweeper' : 'mini', X + d, .3);
        /* Round 1: the lower cell runs the magnet, the upper one the bubble. Round 2: the other way round */
        post(0, lo); b.cell6(Z, lo, two ? 'a' : 'b'); post(lo + .9, hi); b.cell6(Z, hi, two ? 'b' : 'a');
        if (!two) { b.whoopee(10.7, 0, -1, { len: 1, aim: 3 }); b.bot('mini', 13, .88); } b.whoopee(two ? 12 : 13, 0, 1, { len: 1, aim: 3 });
        for (const o of b.things6()) if (o.k === 'whoop') o.gas6 = 1;
        b.placard(['DOME SWEET DOME', two ? 'PLEASE HOLD IT IN' : 'RUNS ON SUNSHINE'], 6.2, 0, 2.8, 1.6, { b: .92 });
      }
    },
    /* SHORTING OUT THE VIBRATOR (Tin Can Station 6). Was: batteries. Now a personal massager on a cord that shakes everything on a slope downhill. The button gives it a moment. Shocker shorts it out, and then it does not stop.
       Round 1: the board slopes down into the ball pit, where nothing happens to anybody. Tip it first, with somebody heavy on the end that is up, and they go off the far end instead. Short it out first and they are all in the pit.
       Round 2: two boards, one above the other, and only one Shocker. Both of them have to be tipped before she goes. */
    t6: {
      settle: 0, q: 'clod zip fluff', tough: 1, star: ['shots', 2], pom: [7000, 11000], tip: 'It does nothing until you turn it on', hints: ['That board’s only slippery while the thing on the box is buzzing.', 'Right now it all runs down into the ball pit, and they love it in there. But the board tips if you land on the high end.', 'Chode in a lob onto the high end of the board. Then Shocker into the toy, and zap.'],
      lines: [['tilt it, short it out', 'clod:54', 'zip:8:.5'], ['short it out first: does not work', 'clod:-10', 'zip:8:.5', 'fluff:50']],
      two: { q: 'clod clod zip fluff', tough: 1, star: ['shots', 3], pom: [9500, 13500], tip: 'One toy, two boards. Everybody gets a turn', hints: ['Two boards, and both of them run straight down into the ball pit.', 'Only Shocker gives it a buzz that’s long enough for everybody. So tip both boards before she goes.', 'Chode on the high end of the top board. Chode again, a bit steeper, on the lower one. Then Shocker, and zap.'], lines: [['both boards, short it out', 'clod:52', 'clod:62', 'zip:8:.5'], ['only the upper one: does not work', 'clod:52', 'clod:-10', 'zip:8:.5', 'fluff:-10']] },
      build(b, two) {
        b.land('tin', [[8.2, 0], [8.2, 1.6], [10.9, 1.6], [10.9, 0]]); const post = (x, y) => b.land('tin', [[x - .3, 0], [x - .15, y - .25], [x + .15, y - .25], [x + .3, 0]]), pit = (x0, x1, y) => { b.land('tin', [[x0, 0], [x0, y + 1.3], [x0 + .25, y + 1.3], [x0 + .25, y], [x1 - .25, y], [x1 - .25, y + 1.1], [x1, y + 1.1], [x1, 0]]); b.things6()[b.things6().length - 1].pit6 = [x0 + .25, x1 - .25, y]; };
        /* the ball pit: whoever ends up in there has it made */
        if (!two) { pit(11, 14.4, 2); post(16.8, 5.2); b.board6(16.8, 5.2, 9.4, -1, 9, [['mini', -2.7], ['sweeper', -1.2], ['mini', .3], ['mini', 1.6]]); }
        else { pit(11, 15.8, 1.6); post(19.2, 3.8); b.board6(19.2, 3.8, 7, -1, 9, [['mini', -1.3], ['sweeper', .4]]); b.land('tin', [[14.55, 1.6], [14.7, 7.15], [15, 7.15], [15.15, 1.6]]); b.board6(14.85, 7.4, 6.8, -1, 9, [['mini', -1.6], ['sweeper', -.2], ['mini', 1.1]]); }
        b.buzz6(9.6, 2, 8.0, 2.9);
        b.placard(['CREW MORALE', two ? 'PLEASE FORM A LINE' : 'ONE AT A TIME, PLEASE'], 5.9, 0, 2.8, 1.6, { b: .92 });
      }
    },
    /* VENDING MACHINE (Tin Can Station 11). Was: a stack of cans. Now a machine with four of them living in the bottom of it. They run to whatever snack they like. The tin always gets stuck, and a good hump gets it loose.
       Round 1: the chips land right under the stuck tin. Chips, beans, Chode, or beans, chips, a moment's wait, Chode. The other tin comes out straight away, and salad is salad.
       Round 2: two of them want chips and two want cookies, and there is a tin over each. Snacks do not last long, so both tins come first. Snacks first means that dinner is over before the second tin is there. */
    t11: {
      settle: 0, q: 'fluff fluff clod fluff', tough: 1, star: ['shots', 3], pom: [7400, 11400], tip: 'Nobody walks past an open bag of chips', hints: ['Whatever comes out, they run to it. As long as it isn’t salad.', 'One of those tins always gets stuck halfway. It’s heavy, and it’s right over the spot where the chips land.', 'Fluffer on A, for chips. Fluffer on C, for beans. When they’re all munching, Chode against the machine.'],
      lines: [['chips, beans, thump', 'fluff:40', 'fluff:20', 'clod:30'], ['beans, chips, let them get there, thump', 'fluff:20', 'fluff:40', 'clod:30:-:1:1.3'], ['no chips: does not work', 'fluff:20', 'fluff:31', 'clod:30', 'fluff:8']],
      two: { q: 'fluff fluff fluff fluff clod', tough: 1, star: ['plain'], pom: [7000, 8200], tip: 'They don’t all like the same thing. Perverts', hints: ['Two of them want chips and two want cookies. Each of them goes wherever his comes down.', 'Snacks get eaten, tins get stuck. So get both tins stuck before you call anybody to dinner.', 'Fluffer on A and Fluffer on D, for beans. Fluffer on B and Fluffer on C. Then Chode against the machine.'], lines: [['both tins first, then what they like, then a thump', 'fluff:40', 'fluff:8', 'fluff:20', 'fluff:31', 'clod:30'], ['chips first and cookies first: does not work', 'fluff:20', 'fluff:31', 'fluff:40:-:1:2', 'fluff:8:-:1:2', 'clod:30:-:1:1']] },
      build(b, two) {
        const L = 12.2, R = 20.6, H = 8.6, A = 14.3, B = 18.4, hi = 6.3, lo = 4.1;
        b.vend6(L, R, H, two ? [['A', A, hi, 'beans', 1], ['B', B, hi, 'cookies'], ['C', A, lo, 'chips'], ['D', B, lo, 'beans', 1]] : [['A', A, hi, 'chips'], ['B', B, hi, 'salad'], ['C', A, lo, 'beans', 1], ['D', B, lo, 'beans']],
[['A', 7.4], ['B', 5.7], ['C', 4.0], ['D', 2.3]], two ? [['mini', 12.98, 'chips'], ['sweeper', 15.95, 'cookies'], ['mini', 16.8, 'chips'], ['mini', 19.84, 'cookies']] : [['mini', 12.98, 'chips'], ['sweeper', 15.95, 'chips'], ['mini', 16.8, 'chips'], ['mini', 19.84, 'chips']]);
        b.placard(['IF ITEM IS STUCK', two ? 'FINE, HUMP MACHINE' : 'DO NOT HUMP MACHINE'], 7, 0, 2.8, 1.6, { b: .92 });
      }
    },
    /* THE NEIGHBORS CAN HEAR (Chastity Belt 13). Was: two worlds with cans on them. Now they touch, and turn each other like cogs, and whoever rides into the place where they meet is through. Hit a world under its middle and it goes one way, over it and it goes the other.
       Round 1: a rock sits on top of the small one, and jams them if they go that way round. So under the middle, three times. Going back and forth gets nobody anywhere.
       Round 2: three worlds and two rocks, one for each way round. The rock on the near side can be knocked off, and then over the middle, twice. Under the middle, like last time, runs into the other one. */
    b13: {
      settle: 0, q: 'clod fluff clod fluff', planets: [W6(11.8, 5.1, 1.9), W6(16.3, 4.4, 2.6)], tough: 1, star: ['shots', 3], pom: [11000, 15000], tip: 'When one of them moves, the other one feels it', hints: ['Those two touch. Turn one and the other turns with it, and nobody fits in between.', 'Hit it under the middle and it goes one way, over the middle and it goes the other. There’s a rock up top.', 'Stay low. Chode just under the middle, then Fluffer, then Chode, and always the same way around.'],
      lines: [['under the middle, every time', 'clod:4', 'fluff:1', 'clod:8'], ['over the middle: does not work', 'clod:22', 'fluff:22', 'clod:22', 'fluff:22']],
      two: { q: 'fluff clod clod fluff', planets: [W6(11, 5.1, 1.6), W6(15, 5.6, 2.4), W6(19.4, 4.4, 2.1)], tough: 1, star: ['shots', 3], pom: [10000, 14000], tip: 'Now there are three of them going at it', hints: ['Three of them, and two rocks. Whichever way you turn it, one of them ends up in the gears.', 'One of those rocks is on this side of the first one, out in the open. It doesn’t have to stay there.', 'Fluffer in a high lob, down on that rock. Then Chode over the middle, and Chode over the middle again.'], lines: [['the rock, then over the middle twice', 'fluff:45', 'clod:27', 'clod:30'], ['under the middle, like last time: does not work', 'fluff:3', 'clod:5', 'clod:5', 'fluff:3']] },
      build(b, two) {
        b.placard(['QUIET AFTER TEN', two ? 'YES, ALL THREE OF YOU' : 'WE CAN HEAR YOU TURNING'], two ? 10 : 11, 8.7, 3.6, 1.2); b.mill6();
        if (!two) { b.ride6('chock6', 0, 62); for (const [k, i, d] of [['mini', 0, 5], ['sweeper', 0, -55], ['mini', 0, 165], ['mini', 1, -150], ['sweeper', 1, 165], ['mini', 1, 95]]) b.ride6(k, i, d); }
        else { b.ride6('chock6', 1, -45); b.ride6('chock6', 0, 150); for (const [k, i, d] of [['mini', 0, 35], ['mini', 0, -30], ['mini', 1, 55], ['sweeper', 1, 170], ['mini', 2, 225], ['mini', 2, 130]]) b.ride6(k, i, d); }
      }
    },
    /* THREESOME PROBLEM (Chastity Belt 16). Was: worlds with rocks. Now an iron heart that falls for whichever world has been hit on the most. Every bunny who lands on one is a pass at it, Chode is two, and a world can only take so many: one, two and three.
       Round 1: the one that takes one, then the one that takes two, then the one that takes three. Start with the big one, and the heart never leaves it.
       Round 2: a blue heart as well, that goes to whoever has been hit on the least, and somebody on a wire between two worlds, who is only ever met by a heart that changes its mind. The top one, then the big one twice, and the two hearts pass each other. */
    b16: {
      settle: 0, q: 'fluff clod clod fluff', planets: [W6(10.6, 1.3, 1.4, { reach: 2.5 }), W6(13.4, 8.6, 1.5, { reach: 2.7 }), W6(19.8, 4.8, 2.2, { reach: 3.4 })], tough: 1, star: ['plain'], pom: [7500, 8500], tip: 'The heart goes to whoever’s been hit on most', hints: ['Land on one of them and you’ve hit on it. The heart falls for whoever’s been hit on the most.', 'Chode counts double. The little hearts show how much each one can take, and when it’s full it’s full.', 'Fluffer on the bottom one. Chode on the top one. Then Chode and Fluffer on the big one.'],
      lines: [['one, two, three', 'fluff:-6', 'clod:27', 'clod:11.5', 'fluff:12.5'], ['the big one first: does not work', 'fluff:13', 'clod:13', 'clod:27', 'fluff:-6']],
      two: { q: 'clod fluff clod fluff', planets: [W6(10.6, 1.3, 1.4, { reach: 2.5 }), W6(13.4, 8.6, 1.5, { reach: 2.7 }), W6(19.8, 4.8, 2.2, { reach: 3.4 })], tough: 1, star: ['shots', 3], pom: [10000, 14000], tip: 'Red likes them popular. Blue doesn’t', hints: ['The red heart goes where there’s been the most hitting on. The blue one goes where there’s been the least.', 'That one on the wire’s only in the way of a heart that’s changing its mind.', 'Chode on the top one. Then Fluffer and Chode on the big one, and watch those two trade places.'], lines: [['the top, the big one, the big one', 'clod:27', 'fluff:12', 'clod:12'], ['the big one, the top, the top', 'clod:12', 'fluff:27', 'clod:27'], ['one, two, three, like last time: does not work', 'clod:-3', 'fluff:27', 'clod:27', 'fluff:12']] },
      build(b, two) {
        b.placard(['IT’S COMPLICATED', two ? 'NOW WITH AN EX' : 'ASK ABOUT OPEN ORBITS'], 8.4, 5, 3.6, 1.2); b.tug6(two ? [9, 9, 9] : [1, 2, 3], two ? [1, 0, 0] : [0, 0, 0]);
        if (!two) { b.heart6(14.6, 4.4); b.fan66('sweeper', 0, 56); b.fan66('mini', 1, 200); b.fan66('mini', 1, 132); b.fan66('mini', 2, -38); b.fan66('mini', 2, -66); }
        else { b.heart6(9, 2.55, 0, 0); b.heart6(17, 8.8, 1); b.wire66('mini', 15.2, 6); b.fan66('sweeper', 0, 62); b.fan66('mini', 1, 175); b.fan66('mini', 1, 215); b.fan66('mini', 2, -40); b.fan66('mini', 2, -72); }
      }
    },
    /* PAIR OF PAIRS (Planet Sock 17). Was: socks in a wall. Now a ball that falls from one sock into the other, round and round, faster every time, and a clothespin that swaps the pairs, so that what goes in at the bottom comes out sideways.
       Round 1: wait until it is good and fast, or it stops halfway down the row. Round 2: the sock it comes out of is up on a ledge, and they are down in a box. Too slow falls short and too fast flies over, so it is a few times round and no more. The dial says how fast, and what is green on it is not the same in both. */
    p17: {
      settle: 0, q: 'fluff fluff fluff', tunnels: [{ a: [12.6, 1, UP], b: [12.6, 8.8, DOWN], hue: 0 }, { a: [23.4, 7, LEFT], b: [15, 1.1, 0], hue: 1 }], tough: 1, star: ['shots', 2], pom: [8500, 12500], tip: 'The longer you wait, the harder it comes', hints: ['Let that ball drop and it falls from one sock into the other forever, faster every time around.', 'The clothespin swaps the pairs. After that, whatever goes in at the bottom comes out sideways.', 'Fluffer through the string. When the needle’s well into the green, Fluffer into the clothespin.'],
      lines: [['cut it, let it gather speed, swap', 'fluff:36', 'fluff:8:-:1:3.6'], ['swap too soon: does not work', 'fluff:36', 'fluff:8:-:1:.3', 'fluff:0']],
      two: { q: 'fluff fluff fluff', tunnels: [{ a: [12.6, 1, UP], b: [12.6, 8.8, DOWN], hue: 0 }, { a: [23.4, 8, LEFT], b: [15, 5, 0], hue: 1 }], tough: 1, star: ['shots', 2], pom: [5500, 9500], tip: 'Too fast, and it’s over before it starts', hints: ['It comes out up on the ledge now, and they’re down in a box. Too slow drops short, too fast flies over.', 'Keep an eye on that needle. It has to be in the green, and it won’t stay there long.', 'Fluffer through the string. Let it go around a couple of times and no more, then Fluffer into the clothespin.'], lines: [['cut it, a few times round and no more, swap', 'fluff:36', 'fluff:8:-:1:1.2'], ['wait for it, like last time: does not work', 'fluff:36', 'fluff:8:-:1:3.6', 'fluff:0'], ['swap too soon: does not work', 'fluff:36', 'fluff:8', 'fluff:0']] },
      build(b, two) {
        b.peg6(9.2, 2.6, 12.6, { pit: two }); b.ball6(12.6, 4.4, [10.2, 6.6, 12.6, 7.6]);
        if (!two) { for (const x of [16.8, 18, 19.2, 20.4, 21.6]) { b.bot(x === 19.2 ? 'sweeper' : 'mini', x, 0); b.lane6(); } b.land('sock', [[22.8, 0], [22.8, 2], [23.2, 2], [23.2, 0]]); }
        else { b.land('sock', [[14.2, 0], [14.2, 3.9], [16, 3.9], [16, 0]]); b.land('sock', [[19.6, 0], [19.6, 3.8], [19.95, 3.8], [19.95, 1.6], [23.4, 1.6], [23.4, 3.35], [23.75, 3.35], [23.75, 0]]); for (const x of [20.7, 21.7, 22.7]) { b.bot(x === 21.7 ? 'sweeper' : 'mini', x, 1.6); b.lane6(); } }
        b.placard(['SWAP NIGHT', two ? 'NO SINGLES AFTER TEN' : 'ALL PAIRS WELCOME'], 6, 0, 2.8, 1.6, { b: .92 });
      }
    },
    /* SALT AND BATTERY (Sticky Floor 5). Was: salt shakers and batteries, and no reason for either. Now a tank of plain water with everybody on the bottom of it, a salt shaker over it, and a battery that is good for one jolt.
       Salt makes them float up to where the wires are, and it is what lets the current through. Somebody light gets one pinch out of the shaker and somebody heavy two, and it takes two. Round 1: a pinch, two more, wait until they are up, and the switch. The switch first, which is the easiest thing on the screen to hit, wastes the jolt.
       Another way: two light pinches, from the first and the third, and Chode for something else.
       Round 2: two tanks, and the shaker only hangs over the first. A bowling ball dropped into that one makes it run over into the second, with half of its salt. So the first has to be twice as salty as it needs to be, and the ball has to wait for that. The ball first, and only plain water goes over. */
    k6: {
      settle: 0, q: 'fluff clod fluff fluff', tough: 1, star: ['shots', 3], pom: [5500, 9500], tip: 'Plain water never did anything for anybody', hints: ['That battery’s only good for one jolt. And plain water doesn’t carry a thing.', 'Salt does, and it floats them up to the wires, too. But somebody light only gets a pinch out of that shaker.', 'Fluffer on the shaker, then Chode on the shaker. When they’re all floating up top, Fluffer on the switch.'],
      lines: [['two pinches and more, then the switch', 'fluff:40', 'clod:44', 'fluff:12:-:1:2.5'], ['all at once: does not work', 'fluff:12', 'clod:44', 'fluff:40', 'fluff:12:-:1:2']],
      two: { q: 'clod fluff clod fluff fluff', tough: 1, star: ['plain'], pom: [6000, 7000], tip: 'The shaker only reaches one of them', hints: ['Two tanks, one shaker and one jolt. Somehow the salt has to get from the first tank into the second.', 'Drop something big into a tank and it runs over. Only half the salt goes along, so make that first one twice as salty.', 'Chode, Fluffer and Chode on the shaker, and let it melt. Fluffer through the rope. Then the switch.'], lines: [['salt, salt, salt, the ball, the switch', 'clod:42', 'fluff:40', 'clod:42', 'fluff:52:-:1:3', 'fluff:12:-:1:4'], ['the ball first: does not work', 'clod:56', 'fluff:40', 'clod:42', 'fluff:40', 'fluff:12:-:1:3'], ['salt, and then the switch, like last time: does not work', 'clod:42', 'fluff:40', 'clod:12:-:1:2.5', 'fluff:52', 'fluff:12:-:1:3']] },
      build(b, two) {
        b.knife6(8.6, 2.75); b.land('oak', [[8, 0], [8, 2.2], [9.2, 2.2], [9.2, 0]]);
        if (!two) {
          b.brine6([[13, 20, 1, 3.6, 3]], 5); b.land('oak', [[12.6, 0], [12.6, 1], [20.4, 1], [20.4, 0]]); b.shaker6(16.5, 7.4);
          for (const [k, x] of [['mini', 14.4], ['sweeper', 16.5], ['mini', 18.6]]) { b.bot(k, x, 1); b.sunk6(0); }
        } else {
          b.brine6([[12, 16.4, 2, 3.4, 3], [17, 21.6, .6, 2.6, 1.9]], 5); b.land('oak', [[11.6, 0], [11.6, 2], [16.7, 2], [16.7, .6], [22, .6], [22, 0]]); b.shaker6(13, 8);
          for (const [k, x, y, i] of [['mini', 12.9, 2, 0], ['sweeper', 15.4, 2, 0], ['mini', 18, .6, 1], ['mini', 20.4, .6, 1]]) { b.bot(k, x, y); b.sunk6(i); }
          b.put('bowling', 15, 7.2); b.string5([15, 11, 15, 8]);
        }
        b.placard(['SLOW COOKER', two ? 'DO NOT OVERFILL' : 'SALT TO TASTE'], 5.7, 0, 2.8, 1.6, { b: .92 });
      }
    },
    /* JIMMY HATS (Attic 11). Was: cardboard boxes. Now three robots in rubber hats that hang on one pump. Enough air takes them up, too much bursts the hat, and it is the fall that hurts. A hat that bursts on the floor is just a hat less.
       Round 1: two puffs, wait until they are all the way up, one more for the two light ones, and another for the sweeper, whose hat holds more. Pumping without waiting bursts everything on the floor.
       Another way, and the star: pump once, and then put a bunny through all three hats, two of them on one flight that comes down through the gap in the roof.
       Round 2: two of the hats burst at two puffs, so Chode, who opens and is worth two, has to be spent on the one on the stool. Then one, wait, one, two, wait, one. */
    a11: {
      settle: 0, q: 'clod fluff fluff', tough: 1, star: ['pins6', 3], pom: [4500, 5500], tip: 'Going up doesn’t hurt. Coming down does', hints: ['All those hats hang on one pump. Enough air, and up they go. Too much, and pop.', 'A hat that bursts down on the floor hurts nobody. Give them time to get up there first.', 'Chode on the pump. When they’re all the way up, Fluffer on the pump. When two have popped, Fluffer again.'],
      lines: [['two, wait, one, wait, one', 'clod:-4', 'fluff:-4:-:1:4', 'fluff:-4:-:1:2'], ['for the star: up they go, and a bunny through every hat', 'clod:-4', 'fluff:48:-:1:3', 'fluff:27:-:1:0'], ['no patience: does not work', 'clod:-4', 'fluff:-4', 'fluff:-4']],
      two: { q: 'clod fluff fluff clod fluff', tough: 1, star: ['plain'], pom: [8000, 9500], tip: 'Two ultra thin, one extra strong', hints: ['Two of those hats are so thin that two puffs at once burst them right on the floor. And Chode is two puffs.', 'So Chode had better do something else first. Look who’s sitting up on that stool.', 'Chode at the one on the stool. Fluffer on the pump, wait, Fluffer again. Then Chode on it, wait, and Fluffer.'], lines: [['the one outside, one, wait, one, two, wait, one', 'clod:27', 'fluff:-4', 'fluff:-4:-:1:4', 'clod:-4:-:1:1', 'fluff:-4:-:1:4'], ['two at once, like last time: does not work', 'clod:-4', 'fluff:-4:-:1:4', 'fluff:-4:-:1:2', 'clod:-4:-:1:2', 'fluff:40']] },
      build(b, two) {
        const L = 13.4, R = 21.4; b.pump6(9.4, .5, 8.8);
        b.land('oak', [[L - .35, 0], [L - .35, 3.2], [L, 3.2], [L, 0]]); b.land('oak', [[R, 0], [R, 8.9], [L + 4.4, 8.9], [L + 4.4, 9.2], [R + .35, 9.2], [R + .35, 0]]);
        if (!two) { b.bot('mini', 14.9, 0); b.hat6(1, 3, 3.4, 1.7); b.bot('sweeper', 17.4, 0); b.hat6(2, 4, 3.2, 1.8); b.bot('mini', 19.9, 0); b.hat6(1, 3, 3.4, 1.7); }
        else { b.bot('mini', 14.9, 0); b.hat6(1, 2, 4.2, 2); b.bot('sweeper', 17.4, 0); b.hat6(3, 5, 3.2, 1.6); b.bot('mini', 19.9, 0); b.hat6(1, 2, 4.2, 2); b.land('oak', [[11.1, 0], [11.35, 3.9], [10.7, 4.2], [12.3, 4.2], [11.65, 3.9], [11.9, 0]]); b.bot('max', 11.5, 4.2); }
        b.placard(['RUBBER HATS', two ? 'NOW EXTRA STRONG' : 'ONE SIZE FITS MOST'], 6, 0, 2.8, 1.6, { b: .92 });
      }
    },
    /* MOON BASE, THIRD BASE (Hairy Moon 11). Was: cans with a rock beside them. Now baseball. The gong has a ball thrown, the pedal swings the bat, and where the ball is at that moment is where it goes: early is up, over the plate is straight, late is along the ground. The chalk says so.
       Round 1: one straight for the two on the shelf and one along the ground for the two in front of it, in either order. Two bunnies to spare, so one miss is allowed. A bunny takes a little under half a second to get to the pedal.
       Round 2: a wall in front of the lower two, so that one along the ground bounces back, and it takes one that goes up and comes down behind it. The first ball is slow and the second is not.
       The star, with three bunnies: have both balls thrown one right after the other. The second catches up with the first at the plate, and one swing meets both, one straight and one up. */
    m11: {
      settle: 0, q: 'fluff fluff fluff fluff fluff fluff', tough: 1, star: ['shots', 4], pom: [11000, 15000], tip: 'Keep your eye on the balls', hints: ['The gong has a ball thrown, and the pedal swings the bat. Up here you’ve got time to watch it come.', 'Swing early and it goes up. Right over the plate, and it goes straight. Nearly past, and it goes along the ground.', 'Gong, and then the pedal with the ball right over the plate. Gong again, and this time be a little late.'],
      lines: [['pitch, over the plate, pitch, nearly past', 'fluff:40', 'fluff:-8:-:1:1.93', 'fluff:40', 'fluff:-8:-:1:2.45'], ['swing at nothing: does not work', 'fluff:-8', 'fluff:40', 'fluff:-8', 'fluff:40', 'fluff:-8', 'fluff:-8']],
      two: { q: 'fluff fluff fluff fluff fluff', tough: 1, star: ['shots', 3], pom: [7000, 11000], tip: 'The first one’s slow. The second one isn’t', hints: ['There’s a wall in front of those two now. Along the ground is no good any more, but over the top is.', 'An early swing sends it way up, and it comes down right behind that wall. Then watch out for the fast one.', 'Gong, and the pedal with the ball right over the plate. Gong again, and hit the pedal while it’s still on its way.'], lines: [['pitch, over the plate, pitch, early', 'fluff:40', 'fluff:-8:-:1:4.7', 'fluff:40', 'fluff:-8:-:1:1.85'], ['for the star: two balls, one swing', 'fluff:40', 'fluff:40:-:1:0', 'fluff:-8:-:1:1.6'], ['nearly past, like last time: does not work', 'fluff:40', 'fluff:-8:-:1:5.5', 'fluff:40', 'fluff:-8:-:1:3.4', 'fluff:-8']] },
      build(b, two) {
        const px = 10.8, py = 2.3; b.gong6(8.4, 6.6); b.pedal6(8.4, .45); b.diamond6(two ? 22.6 : 22.4, 2.6, px, py, two ? [1.15, 3.2, 1.9] : [1.9, 1.9, 1.9], [[two ? 17.4 : 17.1, 7.6], [11.3, 4.6], [9, -4]], two ? 2.6 : 1.3);
        if (!two) { b.bot('mini', 14.2, 0); b.helmet6(); b.bot('sweeper', 15.6, 0); b.helmet6(); b.land('moon', [[18, 3.4], [18, 3.75], [21.4, 3.75], [21.4, 3.4]]); b.bot('mini', 18.8, 3.75); b.helmet6(); b.bot('mini', 20.4, 3.75); b.helmet6(); }
        else { b.land('moon', [[13.6, 0], [13.8, 2.6], [14.4, 2.6], [14.6, 0]]); for (const [k, x] of [['mini', 16.8], ['sweeper', 18]]) { b.bot(k, x, 0); b.helmet6(); } b.land('moon', [[18.6, 3.4], [18.6, 3.75], [21.8, 3.75], [21.8, 3.4]]); b.bot('mini', 19.4, 3.75); b.helmet6(); b.bot('mini', 21, 3.75); b.helmet6(); }
        b.placard('PITCHER', 23.1, 2.33, 1.5, .52); b.placard(['THIRD BASE', two ? 'BEWARE OF CURVES' : 'GRAB A BAT'], 5.6, 0, 2.6, 1.6, { b: .92 });
      }
    },
    /* IT'S A SMALL WILLY AFTER ALL (Chastity Belt 11). Was: one world with rocks on it. Now a pebble on a tee that goes round the world when it is knocked off, and a horn on its way. In at the narrow end and out at the wide one it grows by half, the other way it shrinks. Once it is big enough it takes everybody along, and on the last lap it sticks in the horn.
       Round 1: turn the horn round, then the pebble. The other order works too for as long as there is anything left of the pebble. The pebble alone, which everybody tries first, is gone after three laps.
       Round 2: the horn is bolted down, so the pebble has to go round the other way. The cat flap on top turns it back, once it stands up, and lets it through from the other side. The arch underneath stops it when it gets big, and only somebody heavy gets that off. Three things for three bunnies.
       The star: a little flatter than for the pebble alone and a little higher than for the flap, and one bunny does both. */
    b11: {
      settle: 0, q: 'fluff fluff clod', planets: [W6(16, 4.8, 2.3)], tough: 1, star: ['shots', 2], pom: [7000, 11000], tip: 'It’s not the size that counts. Wait, it is', hints: ['Knock that pebble off its tee and it goes around and around. Every time through the horn it changes size.', 'In at the wide end, out at the narrow one, and it’s smaller. Somebody ought to turn that horn around.', 'Fluffer over the top, onto the horn. Then Fluffer at the pebble, and let it go around.'],
      lines: [['turn the horn, off the tee', 'fluff:25', 'fluff:14'], ['off the tee first: does not work', 'fluff:14', 'fluff:4', 'clod:4']],
      two: { q: 'clod fluff fluff', planets: [W6(16, 4.8, 2.3)], tough: 1, star: ['shots', 2], pom: [7000, 11000], tip: 'The horn is bolted down. The pebble isn’t', hints: ['This horn won’t turn. So the pebble has to come through it the other way.', 'That’s a cat flap lying there on top. Stand it up and it turns the pebble back. And that arch is too low for a big one.', 'Chode low, to knock the arch off. Fluffer onto the flap up top. Then Fluffer at the pebble.'], lines: [['the arch, the flap, off the tee', 'clod:-8', 'fluff:24', 'fluff:13'], ['for the star: the arch, and then the flap and the pebble with one bunny', 'clod:-8', 'fluff:18.5'], ['the flap and the pebble, like last time: does not work', 'clod:24', 'fluff:13', 'fluff:24']] },
      build(b, two) {
        b.placard(['SIZE MATTERS', two ? 'NO OVERSIZE LOADS' : 'IN SMALL, OUT BIG'], 9.6, 9.2, 3.6, 1.2); b.pebble6(0, -90, 1.7, .3); b.horn6(0, two ? 95 : 50, 1.7, 0, two);
        if (two) { b.gate6(0, -12, 0); b.arch6(0, 180, .5); }
        for (const [k, d, p] of two ? [['mini', 25, 0], ['sweeper', 58, 0], ['mini', 140, .5], ['mini', -140, 0]] : [['mini', 0, 0], ['sweeper', 100, 0], ['mini', 140, .5], ['mini', -135, 0]]) b.round6(k, 0, d, p);
      }
    },
  };
  Levels.batch(17, CLOCK);          // 17: the GAME these came with, in 9.8, together with 16 (tidetv_levels.js) and 18 (clock56.js). The next batch of anything is 19
});
