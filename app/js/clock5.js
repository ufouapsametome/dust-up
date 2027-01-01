/* Dust-Up: clockwork, batch 5 (8.7). Twelve more dull forts, taken apart and put together again as machines. Laid out like clock1.js: both rounds of each side by side, and everything about a fort written beside it.
   THE TWELVE PLANS (written before any of it was built, and brought up to date afterwards):
   c12 The Casting Couch 12, House of Tarts. IDEA: light the fart. Wind alone blows past; wind through a candle is a flame, and the house is made of cards. JOKE: NO OPEN FLAMES.
       WAY: the string, so that the candle comes down in front of the neck, then the cushion. WORSE: the cushion first, wind for nothing. ROUND 2: the candle is out, and a small cushion has the only flame.
   k19 The Sticky Floor 19, The Full Frontal. IDEA: a machine that makes breakfast, broken in two places, with one load of bread. JOKE: TOAST, CEREAL, BALLS.
       WAY: mend it, then the lever. ALSO: the cosy and the lever in one throw. WORSE: the lever first. ROUND 2: three places, and one of them is how brown the toast is.
   a13 The Attic 13, The Mile-High Club. IDEA: an airliner on a stand that lies on her nose or on her tail, and a drinks trolley without a brake. JOKE: WE GET YOU OFF ON TIME.
       WAY: tip her, let the trolley run and drop a deck, tip her back. ALSO: from lower down, with a pound. WORSE: hit the end that is already down. ROUND 2: three decks, and she starts the other way round.
   l18 The Laundry Room 18, Spin Me Right Round. IDEA: a washing machine only tickles them. On HEAVY and with a bowling ball in it, it does not. JOKE: the LOADMASTER 69, set to DELICATES.
       WAY: the knob, the ball, START. ALSO: Clod for a ball. WORSE: START on DELICATES, a lullaby; or on HEAVY before the ball is in, and the hatch is shut. ROUND 2: two machines and one ball.
   u16 Hard Wood 16, Dangling Participle. IDEA: a row of balls on chains gives at one end what it gets at the other, and the ones at the other end have somebody inside. JOKE: CRADLE THE BALLS.
       WAY: the rope of the iron ball at the end, then the first ball. WORSE: the first ball first, a click. ROUND 2: one of them is made of wool. ALSO: one pound for both.
   t5  Tin Can Station 5, Sixty-Nine. IDEA: a switch that turns gravity upside down, for them, for the ball in the maze, and for your throws. JOKE: THIS WAY UP.
       WAY: flip, wait, flip, wait, flip, and one for the one outside, before or after. WORSE: hurry. ROUND 2: patience goes round in circles. One flip has to come while the ball is rolling.
   m9  The Hairy Moon 9, The Dish. IDEA: a parabola sends everything it gets to one spot, and glints are five at once. JOKE: HAIRY MOON FM, GETS EVERYONE WITH AN ANTENNA.
       WAY: Shimmer, split just before the dish. WORSE: one at a time. ROUND 2: the dish is loose and looks too high. Bring it down first. ALSO: come from where it is looking.
   e5  Balls Deep 5, Overflowing Toilet. IDEA: a blocked toilet is a lift, and a toilet that is not blocked is a drain. JOKE: SS SKIDMARK.
       WAY: flood the room, and pull the plug so that the bowl drains just as the boat comes over it. WORSE: too soon, and she is left behind; too late, and she is parked on the pedal. ROUND 2: one flush leaks away. Two do not.
   q7  Saturday Smut 7, Wrong Hole. IDEA: a hole that can be rolled along and that lies down under the first thing it bumps into. JOKE: PORTABLE HOLE, GOES IN ANYWHERE.
       WAY: out of the way with whoever stands before the anvil, then the hole. WORSE: the hole first. ROUND 2: two floors and two holes.
   g6  Spin to Sin 6, Double Ds or Nothing. IDEA: a slot machine you can nudge, and a jackpot that comes out on top of them. JOKE: the name, and BIG NUTS.
       WAY: count, and leave the reel alone that is right already. WORSE: press everything once. ROUND 2: not enough throws for nudges. What the reels have in common is for the arm.
   w16 From Behind 16, Power Strip Tease. IDEA: which cord goes where. A magnet lets go when its plug is out, and an awning rolls up. JOKE: ONE PLUG AT A TIME, PLEASE.
       WAY: the awning, then what hangs over it. WORSE: the other way round, or the one with the shutter. ROUND 2: a strip plugged into the strip. Both anvils are on it, and both have an awning in the way. JOKE: NOW WITH A SECOND STRIPPER.
   z7  The Shit Heap 7, The One-Eyed Worm Farm. IDEA: a blind worm comes up in the hole nearest the thump. JOKE: QUIET! HE HEARS EVERYTHING.
       WAY: do not hit them. Land beside them, on the right side, so that one flies onto the next. ROUND 2: they are in his tunnel, and there is a mousetrap in it. */
(function (root, make) {
  if (typeof module === 'object' && module.exports) make(require('./levels.js'), require('./sim.js'));
  else make(root.Levels, root.Sim);
})(typeof globalThis !== 'undefined' ? globalThis : this, function (Levels) {
  'use strict';
  const { cos, sin, PI } = Math, rep = (n, f) => { for (let i = 0; i < n; i++) f(i); }, both = f => { f(-1); f(1); };
  const CLOCK = {
    /* HOUSE OF TARTS (Casting Couch 12). Was: a house of matches and sticks that anybody could kick over. Now it is a house of cards, shut in a cabinet with one low slot in the side, and the only thing that gets in there is a lit fart.
       The big cushion on the right breaks wind at the slot, and wind alone just blows past. A candle hangs above, on a string that runs through a brass pipe: only its low end, on the left, can be cut. Cut it, the candle comes down in front of the neck, and the next heavy bunny on the cushion sends a jet of flame into the cards. Fire goes from card to card and takes everybody who is standing between them.
       Other ways: Clod from high up skims the guard on the roof and comes down on the cushion, and then two throws do it. The cushion before the candle is wind for nothing.
       Round 2: the candle is out. A small cushion on the roof has a small flame of its own. Set it off first and it lights the candle, which hangs up there; cut the string first and the candle comes down cold, for good. */
    c12: {
      settle: 0, q: 'fluff clod fluff', tough: 1, star: ['shots', 2], pom: [10500, 14500], tip: 'No open flames. And no beans before bed',
      hints: ['One flame in there and the whole house goes up. That slot’s just big enough for some hot air.', 'The big cushion is only wind until there’s a candle in front of it. That candle hangs on a string.', 'Fluffer low through the string. Then Chode, over the top and down on the big cushion.'],
      lines: [['the string, the cushion, the guard', 'fluff:-1', 'clod:54:x18.9', 'fluff:74'], ['the string, then Clod past the guard and down onto the cushion', 'fluff:-1', 'clod:69.5'], ['the cushion first: does not work', 'fluff:60', 'clod:54:x18.9', 'fluff:0']],
      two: { q: 'fluff fluff clod', tough: 1, star: ['plain'], pom: [8500, 10500], tip: 'Somebody blew the candle out', hints: ['The candle’s up on the roof this time, and it’s out. Dropping it cold won’t light anybody’s fire.', 'There’s a little cushion up there with a little flame of its own, and it blows right at the candle.', 'Fluffer on the little cushion. Then Fluffer low through the string, and Chode on the big cushion.'], lines: [['a little light, the string, the cushion', 'fluff:39.5', 'fluff:-1', 'clod:54:x18.9'], ['the string first, like last time: does not work', 'fluff:-1', 'fluff:39.5', 'clod:54:x18.9']] },
      build(b, two) {
        const L = 10.2, R = 15.9, H = 6, X = 13.05, h = 1.9, a = .4, up = h * cos(a) + .1 * sin(a), s = 1.5, C = 16.9;
        b.panel(L + .2, R - .2, 0, H - .2, { c: ['#7a2f52', '#4a1a3c'], lines: .7, stripe: 'rgba(255,200,220,.1)', sw: .3 }); b.placard(['HOUSE OF TARTS', two ? 'NO SMOKING UPSTAIRS EITHER' : 'NO OPEN FLAMES'], 7.4, 0, 2.9, 1.7, { b: .92 });
        b.land('oak', [[L, 0], [L, H], [R, H], [R, 1.12], [R - .3, 1.12], [R - .3, H - .3], [L + .3, H - .3], [L + .3, 0]]); b.land('oak', [[R - .3, 0], [R - .3, .3], [R, .3], [R, 0]]);
        const frame = (x, y) => both(e => b.card(x + e * (h / 2 * sin(a) + .054), y + h / 2 * cos(a) + .05 * sin(a), e * a, h)), flats = (n, y) => { const l = (n * s + .32) / n; rep(n, i => b.card(X + (i - (n - 1) / 2) * l, y + .05, PI / 2, l - .02)); };
        let y = 0; for (let n = 3; n > 0; n--) { rep(n, i => { const x = X + (i - (n - 1) / 2) * s; frame(x, y); if (n > 1) b.bot('mini', x, y, { hpk: 5 }); }); y += up; if (n > 1) { flats(n - 1, y); y += .1; } }
        const top = two ? 5.5 : 3.3; b.taper(C, top, { h: .8, slow: .3, lit: two ? 0 : 1 }); b.groove(b.last(), -top, 0); b.string5([9.75, .45, 9.75, 2.3, 9.75, H - .15, C, H - .15 + (two ? 1.9 : 0), C, top + 1.15], [1, 4]);
        b.whoopee(19.2, 0, -1, { len: 4.4, aim: 3 }); if (two) { b.whoopee(11.3, H, 1, { w: 1.7, h: .95, neck: .1, need: .5, most: 2, len: 5, burn: 4.6, aim: 3 }); b.taper(13, H, { h: .4 }); }
        b.bot('sweeper', two ? 14.8 : 15, H);
      }
    },
    /* THE MILE-HIGH CLUB (Attic 13). Was: a suitcase on nothing and a table. Now a toy airliner on a stand, cut open from end to end, with everybody in the aisle and a drinks trolley without a brake.
       She is top-heavy: she lies on her nose or on her tail, and only somebody heavy who lands on the end that is up tips her over. The trolley runs to the low end, taking everybody in the aisle, drops through the hatch to the deck below, and waits there for the next tip. The bottom deck is open at the nose, and the ground crew is parked right under it.
       Round 1: nose down. Tail, then nose, and the nose takes a lob from almost straight above, because anything flatter bounces off toward the middle. Round 2: three decks, tail down. Nose, tail, nose. Last time's first throw hits the end that is already down, and does nothing. Tipping her back before the trolley has got through the hatch does nothing for you either.
       Another way, in both: throw lower, and pound at the right moment. It takes better timing and less room under the ceiling. */
    a13: {
      settle: 500, q: 'clod clod clod', tough: 1, star: ['shots', 2], pom: [18500, 22500], tip: 'Please return your robots to the upright position',
      hints: ['That drink cart has no brakes. It goes wherever the floor goes, and it stops for nobody.', 'She’s on her nose. Something heavy on her tail tips her over, and the cart drops a deck at the end.', 'Chode on the tail. When the cart’s down on the lower deck, Chode on the nose, from nearly straight above.'],
      lines: [['the tail, then the nose', 'clod:58', 'clod:76:-:1:2'], ['the same from lower down, with a pound each time', 'clod:45:1.7', 'clod:53:.85:1:2'], ['the nose first: does not work', 'clod:76', 'clod:58:-:1:2']],
      two: { q: 'clod clod clod clod', tough: 1, star: ['shots', 3], pom: [22500, 26500], tip: 'Three decks, and she likes it both ways', hints: ['Three decks, and this time she’s lying on her tail. Hitting the end that’s already down gets you nowhere.', 'Nose, tail, nose. The cart has to get all the way through each deck before you tip her again.', 'Chode nearly straight up and down onto the nose, wait. A normal lob onto the tail, wait. Then the nose again.'], lines: [['nose, tail, nose', 'clod:74', 'clod:58:-:1:2', 'clod:74:-:1:2'], ['the same with a pound every time', 'clod:60:1.15', 'clod:49:1.6:1:2', 'clod:60:1.15:1:2'], ['the tail first, like last time: does not work', 'clod:58', 'clod:74:-:1:2', 'clod:58:-:1:2']] },
      build(b, two) {
        const X = 15.6, Y = 2.9;
        b.land('tin', [[X - 1.5, 0], [X - 1.3, .25], [X - .3, .4], [X - .16, Y - .25], [X + .16, Y - .25], [X + .3, .4], [X + 1.3, .25], [X + 1.5, 0]]);
        if (!two) b.airliner(X, Y, { holes: [1], door: -1, at: -4.6, who: [[['mini', 5.5]], [['mini', -2.6], ['sweeper', -.8], ['mini', 1.1], ['mini', 2.8]], [['sweeper', 2.6], ['mini', .4], ['sweeper', -1.6], ['mini', -3.6]]] });
        else b.airliner(X, Y, { holes: [-1, 1], door: -1, at: 4.6, hold: 6, who: [[['mini', -6]], [['mini', 2.6], ['sweeper', .6], ['mini', -1.4]], [['mini', -2.6], ['mini', -.6], ['sweeper', 1.4]], [['sweeper', 2.6], ['mini', .4], ['sweeper', -1.6], ['mini', -3.6]]] });
        b.bot('sweeper', 8, 0); b.placard(['LAYOVER AIR', 'WE GET YOU OFF ON TIME'], 4.9, 0, 2.5, 1.5, { b: .92 });
      }
    },
    /* SPIN ME RIGHT ROUND (Laundry Room 18). Was: a fan on a basket. Now a washing machine with the front off, a knob, a START button and a bowling ball. It stands on DELICATES, and on DELICATES the drum only rocks them to sleep, whatever is in there with them.
       Round 1: three bunnies for three jobs. The knob, so that it spins; the ball, which lies in a dent by the hole in the top; and then START. On HEAVY with nothing in there it only tickles them, and the hatch stops a third of a turn away from the hole and stays shut. START on DELICATES does no harm, but it costs the bunny you needed.
       The other way, and the star: Clod goes in through the hole himself, and START before he has gone.
       Round 2: two of them, one on top of the other, and the knob is for both. The upper drum always stops half a turn round, so whatever is in it drops into the lower one. Knob, ball, upper START, wait for the ball to drop through, lower START. Or Clod instead of the ball, once more. The lower one first is a throw too many. */
    l18: {
      settle: 300, q: 'fluff clod fluff', tough: 1, star: ['noball'], pom: [5500, 6800], tip: 'Delicates only. Heavy loads at your own risk',
      hints: ['On DELICATES they only get rocked to sleep, whatever’s in there with them. There’s a knob for that.', 'On HEAVY it takes something heavy, and it has to be in there first. Once it has spun, the hatch won’t line up anymore.', 'Fluffer on the knob. Then Chode into the bowling ball, so that it drops into the drum. Then Fluffer on START.'],
      lines: [['the knob, the ball, START', 'fluff:22', 'clod:40', 'fluff:10'], ['Clod goes in himself, START at once', 'fluff:22', 'clod:64', 'fluff:10'], ['on DELICATES: does not work', 'fluff:10', 'clod:40', 'fluff:10'], ['on HEAVY before the ball is in: does not work', 'fluff:22', 'clod:10', 'fluff:40']],
      two: { q: 'fluff clod fluff fluff', tough: 1, star: ['noball'], pom: [7000, 8800], tip: 'The top one drops its load into the other', hints: ['Two machines, one ball. Whatever’s in the top one comes out at the bottom when it has spun. On DELICATES nothing does.', 'The lower START is no use before the ball is down there. The knob is for both.', 'Fluffer on the knob, Chode into the ball, Fluffer on the upper START. When the ball has dropped through, the lower START.'], lines: [['the knob, the ball, the upper START, the lower START', 'fluff:20', 'clod:50', 'fluff:30', 'fluff:11:-:1:7'], ['Clod goes in himself, then the same', 'fluff:20', 'clod:60', 'fluff:30', 'fluff:11:-:1:7'], ['the lower START first, like last time: does not work', 'fluff:20', 'clod:50', 'fluff:11', 'fluff:30:-:1:5']] },
      build(b, two) {
        const X = two ? 17 : 16.8, M = two ? b.washer(X, { R: 1.55, stack: 1, dent: -1.7, turn: [1.5, 1] }) : b.washer(X, { dent: -2.6 }), wall = X - M.W - .28; b.put('bowling', X - (two ? 1.7 : 2.6), M.top, { w: 1.04 }); M.y.forEach((y, i) => b.start(wall, two ? y - .2 : 2.1, i)); b.knob5(wall, two ? 3.9 : 4.25);
        const C = M.y.length - 1, inn = (i, L) => { for (const [k, dx, up = 0] of L) b.bot(k, X + dx, M.y[i] - Math.sqrt(M.R * M.R - dx * dx) + .3 + up); }; if (two) { inn(0, [['mini', -.6], ['mini', .5], ['mini', 0, .7]]); inn(1, [['mini', -.6], ['mini', .5], ['mini', 0, .7]]); } else inn(0, [['mini', -1.2], ['sweeper', -.1], ['mini', 1], ['mini', .3, .7]]);
      }
    },
    /* DANGLING PARTICIPLE (Hard Wood 16). Was: two logs on ropes between two tables. Now one of those rows of steel balls from a desk, and two of them are cages with a robot inside. What comes in at one end goes out at the other: hit the first, and whoever hangs last swings out and is slammed into the trunk.
       Round 1: iron hangs last, on a rope, so the cages are safe. Cut the rope through the upper window, and the ball comes down on the one below. Then Clod on the first ball through the lower window, twice: one cage each time, and the second has farther to swing. The first ball first only makes a noise.
       Round 2: the second ball is wool and swallows whatever it is given. It has to go as well, and brass pipes leave each rope open in a different place: just above the balls for the wool, close to the beam for the iron. Now and then one good hit slams both cages, and a pound just short of the first ball does it about every other time. */
    u16: {
      settle: 0, q: 'fluff clod clod clod', tough: 1, star: ['shots', 3], pom: [5300, 9300], tip: 'What goes in one end comes out the other',
      hints: ['Hit the first ball and it’s the last one that swings out. The ones in between just pass it on.', 'The iron ball at the end takes it for the cages. But it’s the only one on a rope.', 'Fluffer high, through the rope at the end. Then Chode on the first ball, through the lower window, twice.'],
      lines: [['the rope, then Clod on the first ball, twice', 'fluff:40.5', 'clod:22', 'clod:22'], ['the first ball first: does not work', 'fluff:22', 'clod:22', 'clod:22']],
      two: { q: 'fluff fluff clod clod', tough: 1, star: ['shots', 3], pom: [5300, 9300], tip: 'One of these balls has gone soft', hints: ['That ball of yarn swallows whatever it’s given. Nothing gets past it.', 'Both ropes have to go. The pipes are brass and can’t be cut, so look where each rope is bare.', 'Fluffer just over the first ball, Fluffer high at the far rope. Then Chode on the first ball, twice.'], lines: [['the wool, the rope, then Clod twice', 'fluff:30.5', 'fluff:39.5', 'clod:22', 'clod:22'], ['a pound just short of the first ball, for both at once', 'fluff:30.5', 'fluff:39.5', 'clod:29:.82:1:1.5', 'clod:22'], ['only the rope, like last time: does not work', 'fluff:41', 'fluff:-9', 'clod:22', 'clod:22']] },
      build(b, two) {
        const Y = 4.3, T = 8.4, X = 12.4;
        b.land('bark', [[10.6, T], [10.6, 9.3], [20.4, 9.3], [20.4, 0], [18.55, 0], [18.55, T]]); b.land('bark', [[10.6, 0], [10.6, 3.1], [11.2, 3.1], [11.2, 0]]); if (!two) { b.panel(10.72, 11.08, 3.1, T, { c: ['#7d5232', '#523420'], lines: 0 }); b.land('bark', [[10.6, 5.4], [10.6, 6.2], [11.2, 6.2], [11.2, 5.4]]); }
        b.cradle(X, Y, T, two ? 'iwccr' : 'iiccr', two ? { free: { w: [0, 6.1], r: [6.8, 9] } } : {}); b.bot('sweeper', 17.4, 0); b.placard(['CRADLE THE BALLS', two ? 'ONE OF THEM IS HAIRY' : 'THE LAST ONE GETS IT'], 6.3, 0, 2.9, 1.7, { b: .92 });
      }
    },
    /* SIXTY-NINE (Tin Can Station 5). Was: two tin huts and a gravity switch round the back that you never needed. Now the switch is the whole thing: every hit turns gravity upside down, for the robots, the bowling ball in the maze, and your own throws. The dots show it.
       Round 1: every flip sends the ball up or down a shaft and along the corridor at the end of it, over whoever is there. Three flips with a wait after each. Flip while it is still rolling and it comes back the way it came. The one outside falls up onto the ceiling of the balcony and back down, and nothing happens to him either way. He needs a bunny of his own: on the floor before anything else, or up there with a throw that falls upward. (At first there was no balcony, he fell into the sky, and hitting the switch three times was the whole level.)
       Round 2: the long way round is a loop, up, along, down and back, and patience alone goes round for ever. There is no balcony here, and the one outside does fall into the sky. The two in the middle are down a gap in the upper corridor, and the ball only drops in there if you flip while it is rolling over it, a window of not quite a second. It does not come out of there again, so go round first. */
    t5: {
      settle: 60, q: 'fluff fluff fluff fluff fluff', tough: 1, star: ['shots', 4], pom: [10500, 14500], tip: 'It works just as well upside down',
      hints: ['That switch turns everything on its head, your throws included. Look at the dots.', 'Every flip sends the ball on to the next corridor. Flip too soon and it rolls back where it came from.', 'Hit it, wait till the ball stops, hit it again, a lot lower, and once more. The one outside needs a bunny of his own.'],
      lines: [['three hits, and patience, and one for the one on the ceiling', 'fluff:27', 'fluff:2:-:1:4', 'fluff:27:-:1:4', 'fluff:31:-:1:2'], ['the one outside first, while he is still on the floor', 'fluff:-10', 'fluff:27', 'fluff:2:-:1:4', 'fluff:27:-:1:4'], ['three hits in a hurry: does not work', 'fluff:27', 'fluff:2:-:1:.3', 'fluff:27:-:1:.3', 'fluff:31']],
      two: { q: 'fluff fluff fluff fluff fluff', tough: 1, star: ['shots', 4], pom: [11500, 15500], tip: 'Upside down, timing is everything', hints: ['Waiting for it to stop takes the ball round and round. That gets everybody except the two in the middle.', 'It drops into the middle if you flip while it’s passing the gap. It won’t come out again, so go around first.', 'Flip, wait, flip, wait: that’s once around. Flip again, and the fourth as the ball comes up to the gap.'], lines: [['round, then into the middle', 'fluff:27', 'fluff:2:-:1:6', 'fluff:27:-:1:6', 'fluff:2:-:1:1.4'], ['into the middle first: does not work', 'fluff:27', 'fluff:2:-:1:1.4', 'fluff:27:-:1:4', 'fluff:2:-:1:5'], ['patience alone, like last time: does not work', 'fluff:27', 'fluff:2:-:1:5', 'fluff:27:-:1:6', 'fluff:2:-:1:5', 'fluff:27:-:1:6']] },
      build(b, two) {
        const hpk = 9; b.flip5(12.55, 5); b.panel(13.2, two ? 21.8 : 22.2, .2, 9.3, { c: ['#3b4c7e', '#202b52'], lines: 0 });
        if (!two) {
          b.land('tin', [[13, 0], [13, 9.5], [22.4, 9.5], [22.4, 0]], { holes: [[[13.5, .5], [13.5, 8.2], [17.9, 8.9], [17.9, 2.5], [20.7, 2.1], [20.7, 7.4], [20.45, 7.4], [20.45, 7.2], [18.7, 7.5], [18.7, 9], [21.9, 8.4], [21.9, .5], [16.7, 1.1], [16.7, 7.2], [14.7, 6.8], [14.7, .5]]] });
          for (const [k, x, y] of [['mini', 15.9, 7.1], ['sweeper', 18.3, .95], ['mini', 19.6, .8], ['mini', 19.2, 7.5], ['mini', 20, 7.4]]) b.bot(k, x, y, { hpk }); b.sock(15.4, 10);
          b.land('tin', [[8.6, 8.75], [8.9, 8.75], [8.9, 9.1], [13, 9.1], [13, 9.5], [8.6, 9.5]]);
        } else {
          b.land('tin', [[13, 0], [13, 9.5], [22, 9.5], [22, 0]], { holes: [[[13.5, .5], [13.5, 8.3], [21.5, 9], [21.5, 1.3]]] }); b.land('tin', [[14.7, 6.9], [16.4, 7.15], [16.7, 6.9], [16.7, 4.1], [19.5, 3.7], [19.5, 5.1], [18.3, 5.2], [18.3, 5.02], [18.1, 5.02], [18.1, 6.9], [18.4, 7.2], [20.3, 6.9], [20.3, 2.7], [14.7, 1.9]]);
          for (const [k, x, y] of [['mini', 15.6, 7.05], ['sweeper', 18.95, 3.9], ['mini', 18.9, 4.4], ['mini', 16.4, .85], ['sweeper', 18.6, 1.05]]) b.bot(k, x, y, { hpk });
        }
        b.put('bowling', 14.1, .5, { w: 1.0 }); b.mow5(); b.bot('sweeper', 10, 0);
      }
    },
    /* THE DISH (Hairy Moon 9). Was: a mast with a charger on it. Now a real dish: a parabola that gives back everything it gets, so that whatever is thrown at it from the slingshot meets in the horn in front of it, wherever on the dish it lands. Everybody who flies in is one bar of signal, and a bar lasts little more than a second. Enough bars at once, and whoever has an aerial is fried, bunker or no bunker.
       Round 1: three bars. One bunny is one bar, and two throws are too far apart. Shimmer split just before the dish is five small ones that all come back to the same place. Split too early and they fall short or spread too wide.
       Round 2: four bars, and the dish is loose and looks two notches too high. A hit on its lower half brings it down one, on its upper half it goes up one, and last time's warm-up throw makes it worse. Glints are too light to move it.
       The secret: leave it alone. It is looking up, so come from up there, nearly straight down, and split late. */
    m9: {
      settle: 0, q: 'fluff shimmer shimmer', star: ['shots', 2], pom: [5500, 9500], tip: 'Whatever you throw at it ends up in one hole',
      hints: ['Nothing gets into that bunker. But they’ve all got antennas, and the horn talks to every one of them.', 'Whatever hits the dish bounces into the horn. One bar each, and they don’t last. It takes three at once.', 'Herpes over the top of the horn. Split her just before she gets to the dish.'],
      lines: [['five glints off the dish', 'fluff:34', 'shimmer:35:1.4'], ['Shimmer in one piece: does not work', 'fluff:34', 'shimmer:34', 'shimmer:34']],
      two: { q: 'fluff fluff shimmer shimmer', star: ['shots', 3], pom: [5500, 9500], tip: 'Somebody left the dish loose', hints: ['The dish is looking too high now. It gives way a notch whenever somebody big hits it.', 'Hit it at the top and it leans back even more. Hit it at the bottom and it comes down.', 'Fluffer low, onto the bottom half, twice. Then Herpes, split just before the dish. It takes four bars.'], lines: [['the lower half twice, then five glints', 'fluff:14.5', 'fluff:14.5', 'shimmer:34:1.55'], ['or leave the dish alone and come down on it from where it is looking', 'fluff:-9', 'fluff:-9', 'shimmer:72:3.6', 'shimmer:72:3.6'], ['the upper half, like last time: does not work', 'fluff:34', 'fluff:34', 'shimmer:35:1.25', 'shimmer:35:1.25']] },
      build(b, two) {
        b.dish(22.3, 5.2, { f: 3.4, tilt: .28, loose: two ? 1 : 0, off: two ? 2 : 0 }); b.horn(17.7, 5.55, two ? 4 : 3);
        b.land('moon', [[8.2, 0], [8.6, 1.2], [9.4, 1.75], [13.2, 1.75], [14, 1.2], [14.4, 0]], { holes: [[[9, .25], [9, 1.3], [13.6, 1.3], [13.6, .25]]] }); for (const x of [9.6, 10.7, 11.8, 12.9]) b.bot('mini', x, .25, { hpk: 9 }); b.placard(['HAIRY MOON FM', two ? 'SOMEBODY LEFT IT LOOSE' : 'GETS EVERYONE WITH AN ANTENNA'], 6.1, 0, 2.7, 1.6, { b: .92 });
      }
    },
    /* WRONG HOLE (Saturday Smut 7). Was: a hole painted on a rock that came out somewhere else. Now a hole you can carry about. It stands on its edge like a wheel, and whoever hits it sends it rolling along the ledge until it bumps into something. That is what it falls flat under, and that is what goes through.
       Round 1: an anvil at the end of the ledge, right over two robots who are shut in below, and a sweeper standing in front of it. The hole is the first thing you see, and the first thing you hit, and then it is under the sweeper: the wrong hole, although a bunny can be dropped down it, and there is a sock down there. The right way round is to lob one over the hole onto the sweeper first.
       Round 2: another floor, and a hole for each. The anvil goes through the upper one, flattens whoever is under it, and then through the lower one. The lower hole can go first, under the robot who is standing on the spot: then the anvil falls through both in one go. */
    q7: {
      settle: 0, q: 'fluff fluff clod', tunnels: undefined, tough: 1, star: ['shots', 2], pom: [6500, 10500], tip: 'Make sure it’s the right hole',
      hints: ['The hole rolls till it bumps into something. That’s what it lies down under, and that’s what goes through.', 'You want the anvil to go through. Shame there’s somebody standing in front of it.', 'Lob Fluffer over the hole, onto the one in the way. Then give the hole a push.'],
      lines: [['clear the way, then the hole', 'fluff:76', 'fluff:26'], ['the hole first: does not work', 'fluff:26', 'fluff:76', 'clod:26']],
      two: { q: 'fluff fluff fluff clod', tunnels: undefined, tough: 1, star: ['shots', 3], pom: [8400, 12400], tip: 'Two holes. Don’t get excited', hints: ['There’s a floor in between now, and a hole for each. The anvil has to go down twice.', 'The upper hole is still no good as long as there’s somebody in its way.', 'Lob Fluffer onto the one upstairs. Push the upper hole, and then the lower one.'], lines: [['clear the way, the upper hole, the lower hole', 'fluff:75', 'fluff:44', 'fluff:20'], ['the lower hole first', 'fluff:20', 'fluff:75', 'fluff:44'], ['the upper hole first: does not work', 'fluff:44', 'fluff:75', 'fluff:20', 'clod:44']] },
      build(b, two) {
        const Y = two ? 6.4 : 3.9, X = 17, anvil = y => { b.put('anvil', X, y, { with: { quake5: two ? 2.5 : 1.9 } }); };
        b.panel(12.4, 21, 0, Y - .4, { c: ['#5a3a8c', '#2c1a52'], lines: .9, sw: .2 }); b.placard(['PORTABLE HOLE', two ? 'NOW WITH A SPARE' : 'GOES IN ANYWHERE'], 6.2, 0, 2.7, 1.6, { b: .92 });
        const floor = (y, i) => { b.ledge5(9.4, 21, y); b.hole5(10.3, y); };
        floor(Y, 0); if (two) floor(3.2, 1); const c = two ? 3.2 : Y; b.land('oak', [[11.9, 0], [11.9, c - .4], [12.4, c - .4], [12.4, 0]]); b.land('oak', [[21, 0], [21, two ? Y + .5 : c], [21.5, two ? Y + .5 : c], [21.5, 0]]);
        b.bot('sweeper', 13.7, Y); anvil(Y); if (two) { b.put('block', X, 0); b.bot('mini', 15.6, 0); b.bot('mini', 18.4, 0); b.bot('sweeper', X, 3.2); } else { b.put('block', 18.8, 0); b.bot('sweeper', 16.6, 0); b.bot('mini', 17.8, 0); b.sock(12.9, .7); }
      }
    },
    /* DOUBLE Ds OR NOTHING (Spin to Sin 6). Was: two swinging arms and a box. Now a slot machine, and everybody is in the tray where the money comes out. Three of a kind on the line pays.
       Every button nudges the reel of its own color on by one, and what comes next is right there above the line. Round 1: count. One reel is right already, and touching it means going all the way round again. The arm is out of order. Other threes pay as well, but they take a throw more.
       Round 2: too far for nudges alone. The arm works now, a lob over the sign, and it turns all three at once: what the reels have in common is its job, and the buttons do the rest. Everything else that pays takes all five throws. */
    g6: {
      settle: 0, q: 'fluff fluff fluff fluff', tough: 1, star: ['shots', 3], pom: [9300, 13300], tip: 'Nudge, nudge',
      hints: ['Three of a kind on the line pays out, right on top of them. Each button nudges the reel of its own color.', 'What’s above the line comes next. One reel has its double Ds already: leave it alone.', 'Two nudges for the pink reel and one for the blue one.'],
      lines: [['one nudge for one, two for the other', 'fluff:4', 'fluff:30', 'fluff:30'], ['every button once: does not work', 'fluff:4', 'fluff:17', 'fluff:30', 'fluff:4']],
      two: { q: 'fluff fluff fluff fluff fluff', tough: 1, star: ['shots', 4], pom: [9300, 13300], tip: 'Go on, give the arm a good yank', hints: ['Not enough bunnies for nudging alone. But the arm’s been fixed, and it turns all three at once.', 'Count how far each reel has to go. Whatever all three have in common is a job for the arm.', 'Lob Fluffer over the sign onto the arm, twice. Then one nudge for the pink reel and one for the blue.'], lines: [['the arm twice, and two nudges', 'fluff:60', 'fluff:60', 'fluff:4', 'fluff:17'], ['nudges only, like last time: does not work', 'fluff:4', 'fluff:17', 'fluff:4', 'fluff:17', 'fluff:30']] },
      build(b, two) {
        const X = 12.6, W = 7.4;
        b.slots(X, W, 6.9, two ? [['cherry', 'lemon', 'bell', 'dd', 'seven'], ['seven', 'cherry', 'dd', 'bell', 'lemon'], ['bell', 'seven', 'lemon', 'dd', 'cherry']] : [['cherry', 'lemon', 'dd', 'bell', 'seven'], ['dd', 'cherry', 'lemon', 'bell', 'seven'], ['bell', 'dd', 'lemon', 'cherry', 'seven']], two ? [[1.5, 2], [3.6, 0], [5.7, 1]] : [[1.5, 2], [3.6, 1], [5.7, 0]], two ? 6.6 : 0);
        for (const [k, dx] of [['mini', -2.5], ['sweeper', -1.1], ['mini', .2], ['sweeper', 1.5], ['mini', 2.7]]) b.bot(k, X + W / 2 + dx, .25, { hpk: 9 }); if (!two) b.sock(24.2, .8);
      }
    },
    /* POWER STRIP TEASE (From Behind 16). Was: three coils that hummed over three tables. Now a power strip and a nest of cords that all look the same. Knock a plug out, and whatever hung on that cord comes down. A spark runs along each of them, from its plug to what it feeds.
       Round 1: five plugs. Two hold anvils over the robots. An awning over the first lot stops theirs, and it is only out as long as it has power: that plug first, then the anvil. One holds up a steel shutter that falls over the others and shields them for good, and one is the lamp, which leaves you in the dark. The second anvil can go at any time.
       Round 2: somebody has plugged a second strip into the first. Both anvils hang on that one, and there is an awning over each lot now. Both awnings first, in any order, and then the one plug that drops everything at once. It is the second from the top, where last time's awning was, so last time's first throw drops both anvils onto the awnings.
       In Round 1 somebody who pulls plugs at random is right about one time in seven, in Round 2 one in twelve. (The first version of this level had four plugs, three throws and no awning in Round 1, and was right more than one time in three.) */
    w16: {
      settle: 0, hum: undefined, q: 'fluff fluff fluff fluff', tough: 1, star: ['shots', 3], pom: [10500, 14500], tip: 'Follow the cord. Don’t just yank it',
      hints: ['A magnet lets go when its plug comes out. An awning is the other way around: it’s only out while it has power.', 'So the awning comes off before the anvil over it. And one plug drops a shutter over the others: leave that one in.', 'The second plug from the top is the awning. Then the top one, and the second from the bottom.'],
      lines: [['the awning, then both weights', 'fluff:32', 'fluff:8', 'fluff:42'], ['a weight before the awning: does not work', 'fluff:8', 'fluff:32', 'fluff:42', 'fluff:-6']],
      two: { q: 'fluff fluff fluff fluff', hum: undefined, tough: 1, star: ['shots', 3], pom: [10500, 14500], tip: 'Never plug a strip into a strip', hints: ['There’s a second strip in there, plugged into the first. Whatever hangs on that one comes down all at once.', 'Both anvils hang on the second strip, and there’s an awning in the way of each. So that plug comes last.', 'The bottom plug and the middle one, for the awnings. Then the second from the top, and it all comes down.'], lines: [['both awnings, then the second strip', 'fluff:-6', 'fluff:21', 'fluff:32'], ['the second from the top first, like last time: does not work', 'fluff:32', 'fluff:-6', 'fluff:21', 'fluff:42']] },
      build(b, two) {
        const T = 8.2, A = 15.2, B = 20.4; b.land('dark', [[9.4, 0], [9.4, T + .7], [23.4, T + .7], [23.4, 0], [22.9, 0], [22.9, T], [10, T], [10, 0]]); b.panel(10, 22.9, 0, T, { c: ['#4a3f5c', '#2a2238'], lines: 0 });
        const post = x => b.land('tin', [[x - .12, 0], [x - .12, 1.5], [x + .12, 1.5], [x + .12, 0]]); for (const m of [A, B]) both(e => post(m + e * 1.95));
        const weight = (x, id) => { b.put('anvil', x, 5.6, { with: { quake5: 1.7, from5: 7 } }); b.power5(id, '', [x, 7.1]); }, awning = (x, y, id) => { b.put('plate5', x, y, { with: {} }); b.power5(id, 'roll'); };
        weight(A, two ? 'm' : 'a'); weight(B, two ? 'm' : 'b'); awning(A, 1.5, 'c'); if (two) awning(B, 1.1, 'f'); b.shutter5(B - 1.95, 1.63, 1, 'd');
        const lane = i => T - .22 - i * .17, S = 13.4, run = (x, i, y) => [[S, lane(i)], [x, lane(i)], [x, y]];
        const C = two ? { d: [6.5, 'shutter', [[10.7, 6.5], [11.5, 4.3], [12.4, 2.2], [12.9, 4.8], ...run(B - 1.95, 2, 5.75)]], m: [5.2, 'strip', [[10.7, 5.2], [11.5, 3.0], [12.4, 4.0], [12.3, 6.4], [S, lane(3)], [16.4, lane(3)], [16.95, 7.3]], [[[16.2, 7.05], [15.9, 6.75], [15.6, 7.25], [A, 7.3], [A, 7.1]], [[17.7, 7.05], [18.6, 6.55], [19.6, 6.8], [19.95, 7.35], [B, 7.35], [B, 7.1]]]], f: [3.9, 'awning', [[10.7, 3.9], [11.2, 5.5], [11.5, 7.1], [12.3, 7.85], [S, lane(0)], [21.7, lane(0)], [22.35, 7.75], [22.62, 7.1], [22.64, 4.4], [22.6, 2.4], [22.3, 1.3]]], e: [2.6, 'lamp', [[10.7, 2.6], [11.8, 4.7], [13.0, 5.7], [13.7, 7.1], [14.6, lane(1)], [21.4, lane(1)], [21.9, 7.1]]], c: [1.3, 'awning', [[10.7, 1.3], [11.6, 2.6], [12.6, 3.4], [12.8, 2.2], [12.3, 1.3], [13.15, 1.65]]] }
          : { b: [6.5, 'weight', [[10.7, 6.5], [11.7, 6.1], [12.05, 4.4], [12.45, 2.5], [13.05, 4.2], [13.2, 6.6], [14, lane(0)], [19.8, lane(0)], [B, 7.1]]], c: [5.2, 'awning', [[10.7, 5.2], [11.6, 4.9], [12.3, 5.6], [12.0, 6.8], [11.35, 5.8], [11.45, 3.4], [11.5, 1.8], [12.3, 1.0], [13.15, 1.65]]], d: [3.9, 'shutter', [[10.7, 3.9], [11.7, 3.0], [12.65, 4.6], [12.75, 6.9], [13.6, lane(1)], [17.9, lane(1)], [B - 1.95, 5.75]]], a: [2.6, 'weight', [[10.7, 2.6], [10.95, 4.4], [11.0, 6.4], [11.6, 7.45], [13, lane(3)], [14.6, lane(3)], [A, 7.1]]], e: [1.3, 'lamp', [[10.7, 1.3], [12.0, 1.9], [13.3, 3.1], [13.75, 5.2], [13.75, 6.9], [14.6, lane(2)], [17.2, lane(2)], [17.8, 7.1]]] };
        b.placard(['POWER STRIP', two ? 'NOW WITH A SECOND STRIPPER' : 'ONE PLUG AT A TIME, PLEASE'], 5.6, 0, 2.6, 1.6, { b: .92 }); for (const id in C) { const [y, what, P, fork] = C[id]; b.plug5(9.05, y, id, P, what, fork); }
        for (const [k, x] of [['mini', A - 1.1], ['sweeper', A], ['mini', A + 1.1], ['mini', B - 1.1], ['sweeper', B], ['mini', B + 1.1]]) b.bot(k, x, 0, { hpk: 9 });
      }
    },
    /* THE ONE-EYED WORM FARM (Shit Heap 7). Was: two huts on a rubbish heap. Now there is a worm in the heap. He is blind and goes by ear: whenever somebody lands on bare ground, he comes to the hole nearest the thump and rams up through it, and over each hole stands an outhouse with somebody in it.
       Hitting an outhouse does nothing. Round 1: which of the two you land between is one thing, and which one you land closer to is another. The outhouse flies away from the side the thump was on, exactly as far as the next one, so the right landing gets two at once, and two throws are enough for three.
       Round 2: they are in his tunnel, and he sweeps up everybody between him and the thump. But there is a mousetrap in there, and if he finds it he has had enough for the day. Drop somebody down the open hole onto it, and then a thump at the far end brings him all the way through. */
    z7: {
      settle: 0, q: 'fluff fluff fluff fluff', tough: 1, star: ['shots', 2], pom: [5500, 9500], tip: 'He’s blind, but he feels every thump',
      hints: ['Never mind hitting the outhouses. The worm only listens for somebody landing on the ground.', 'He comes up in the nearest one, and it flies off away from the thump. Far enough to come down on the next.', 'Land Fluffer between the first two, closer to the second. Then there again, closer to the first.'],
      lines: [['one onto the next, then the last one, as often as it takes', 'fluff:75.4', 'fluff:77.1', 'fluff:77.1', 'fluff:77.1'], ['the same with nothing to spare', 'fluff:75.4', 'fluff:77.1:-:1:2'], ['one at a time', 'fluff:68', 'fluff:75.4', 'fluff:77.1', 'fluff:77.1']],
      two: { q: 'fluff clod fluff', tough: 1, star: ['shots', 2], pom: [8700, 12700], tip: 'He’ll come a long way for a good thump', hints: ['They’re down in his tunnel now. He’ll take everybody between him and wherever you land.', 'Not with that mousetrap in there. Somebody has to set it off before he gets to it.', 'Fluffer down the open hole, onto the trap. Then Chode on the ground by the outhouse at the far end.'], lines: [['down the hole, then far off', 'fluff:73.3', 'clod:33'], ['far off first: does not work', 'fluff:30', 'clod:71', 'fluff:73.3']] },
      build(b, two) {
        const H = 2.6; b.placard(['WORM FARM', two ? 'NOBODY TRAP THE WORM' : 'QUIET! HE HEARS EVERYTHING'], 6.3, 0, 2.7, 1.6, { b: .92 });
        if (!two) { b.land('heap', [[9.7, 0], [10.2, H], [21.9, H], [22.4, 0]]); b.worm5({ H, y: .5, x0: 10, x1: 22.1, at: 1, holes: [[11.2, 'loo'], [16, 'loo'], [20.8, 'loo']], fling: 2.98 }); }
        else { const h = 16.2, w = .85; b.land('heap', [[9, 0], [9.4, H], [h - w - .3, H], [h - w, H - .35], [h - w, 1.45], [9.9, 1.45], [9.9, .5], [22.4, .5], [22.4, 1.45], [h + w, 1.45], [h + w, H - .35], [h + w + .3, H], [22.9, H], [23.3, 0]]); b.worm5({ H, y: .5, x0: 9, x1: 23.3, at: 0, sweep: 1, trap: h, holes: [[10.6, 'home'], [h, 'open'], [21.6, 'loo']], fling: 2.4 }); for (const [k, x] of [['mini', 12.4], ['mini', 13.9], ['sweeper', 18.6], ['mini', 20.2]]) b.bot(k, x, .5, { hpk: 9 }); }
      }
    },
    /* OVERFLOWING TOILET (Balls Deep 5). Was: a tap, a tile and a boat. Now a toilet, the old-fashioned kind with the tank high up on the wall, and it is blocked. The robots are sealed in the cabin of a boat on the bathroom floor, on the far side of the bowl.
       Round 1: a flush has nowhere to go, so it comes over the rim and floods the room, and the boat drifts across: over the bowl, and on, until she lies against the wall, right on top of the pedal that clears the pipe. So the pedal has to go down while she is on her way, and it takes somebody heavy, because it is under water and the lighter ones float. When the pipe clears it still takes a second for the water to go. Everything that is over the bowl by then goes down it. Too soon, and the boat is left behind on the floor. Too late, and she has gone past, or she is parked on it. A boat that has just gone past sometimes bumps into Clod and comes back: that is luck.
       A pound gets him there quickly, a lob over the wall takes longer and has to go sooner.
       Round 2: a higher rim, and a floor that leaks. One flush is gone before it gets that far. Two in a row, and then the same again. */
    e5: {
      settle: 60, water: { y: .35, then: 3.7, x0: 7.2 }, q: 'fluff clod clod', tough: 1, star: ['shots', 2], pom: [4300, 8500], tip: 'Do not flush. It’s blocked',
      hints: ['The boat’s sealed tight. The toilet’s blocked. If you flush, it can only come up.', 'A flush sends the boat across the room. Unblock it too early and she’s left behind, too late and she’s parked on the pedal.', 'Fluffer on the chain. When the boat’s halfway to the bowl, pound Chode down onto the pedal. It takes a while to drain.'],
      lines: [['flush, wait, a pound on the pedal while she is on her way', 'fluff:30', 'clod:40:.64:1:4.1'], ['the same with a lob, a little sooner', 'fluff:30', 'clod:82:-:1:2.9'], ['unblock it straight away: does not work', 'fluff:30', 'clod:40:.64:1:1', 'clod:40:.64'], ['unblock it when she is over the bowl: too late, does not work', 'fluff:30', 'clod:40:.64:1:6']],
      two: { q: 'fluff fluff clod clod', water: { y: .35, then: 4.6, x0: 7.2 }, tough: 1, star: ['shots', 3], pom: [4300, 8500], tip: 'One flush is never enough', hints: ['The rim’s higher and the floor leaks. One flush is gone before it gets that far.', 'Two, one straight after the other. Then it’s last time’s game: Chode on the pedal before the boat gets to the bowl.', 'Fluffer on the chain, twice, quick. When the boat’s halfway to the bowl, pound Chode down onto the pedal.'], lines: [['two flushes in a row, wait, a pound on the pedal', 'fluff:38.3', 'fluff:38.3', 'clod:47:.74:1:2.9'], ['the same with a lob, a little sooner', 'fluff:38.3', 'fluff:38.3', 'clod:81:-:1:1.3'], ['one flush, like last time: does not work', 'fluff:38.3', 'fluff:38.3:-:1:7', 'clod:46:.68:1:3']] },
      build(b, two) {
        const X = 14.8, H = two ? 3.3 : 2.4; b.toilet(X, H, two ? { step: 2.2, hold: 3.4, top: 4.6 } : { top: 3.7 }); const x = 21.4, d = b.steamer(x, { w: 4, h: .7, low: .45, cab: 3.1, tall: .95, name: 'SS SKIDMARK' });
        for (const [k, dx] of [['mini', -.95], ['mini', 0], ['mini', .95]]) b.bot(k, x + dx, d, { hpk: 9, wet: 1 });
      }
    },
    /* THE FULL FRONTAL (Sticky Floor 19). Was: boxes of cereal and a table on batteries. Now a machine that makes breakfast. The lever on the toaster, the toast in an arc through the hole in the cupboard, seven boxes of cereal, a meatball, the chute, the bridge, and in under the counter over everybody who is hiding there.
       It is broken in two places, and there is only one load of bread. Round 1: a cosy sits on the toaster, and the bridge is up, held by a string under the cupboard. Put both right, in any order, and only then the lever. Low into the cosy can take it off and catch the lever on the way down: two throws.
       Round 2: three things. The dial is on pale, and pale toast falls short (black goes too far: one notch, not two). A lid lies on the hole in the cupboard. And the bridge is up again. */
    k19: {
      settle: 60, q: 'fluff fluff fluff fluff', tough: 1, star: ['shots', 2], pom: [8000, 12000], tip: 'Breakfast makes itself. Mostly',
      hints: ['Toast, cereal, meatball. But it’s broken in two places, and there’s only one load of bread.', 'No toast gets out from under that cozy. And at the other end the meatball needs its bridge down.', 'Fluffer at the cozy, Fluffer through the string under the cupboard, and then the lever on the toaster.'],
      lines: [['the cosy, the string, the lever', 'fluff:18.5', 'fluff:24', 'fluff:9'], ['the string, then the cosy and the lever in one go', 'fluff:24', 'fluff:15'], ['the lever first: does not work', 'fluff:9', 'fluff:18.5', 'fluff:24']],
      two: { q: 'fluff fluff fluff fluff fluff', tough: 1, star: ['shots', 4], pom: [8300, 12300], tip: 'Nobody likes it pale', hints: ['Same breakfast, three things wrong with it. How far the toast flies depends on how long it’s been in.', 'One notch on the dial, the lid off the cupboard, and the bridge down again. The lever comes last.', 'Low at the dial, once. Along the top of the cupboard into the lid. Through the string. And then the lever.'], lines: [['the dial, the lid, the string, the lever', 'fluff:-4', 'fluff:46.8', 'fluff:24', 'fluff:9.5'], ['everything but the dial: does not work', 'fluff:46.8', 'fluff:24', 'fluff:9.5']] },
      build(b, two) {
        const C = 1.9, S = 5.5, W = .3, T = S + 2.8;
        b.land('oak', [[9.6, 0], [9.6, C], [16.1, C], [16.2, C + .4], [16.5, C + .4], [16.6, 1.5], [10.1, 1.5], [10.1, 0]]); const t = b.toaster5(11.2, C, two ? [[1.5, 9.5], [2.27, 12.85], [4.6, 13.2]] : [[2.27, 12.85]], 0, two ? [9.2, .9] : null); if (!two) b.put('cosy5', 11.2, t, { heavy: 2.2 });
        b.panel(13.2, 23.4, S, T - .2, { c: ['#8a5a3a', '#54301e'], lines: .9, sw: .2 }); b.land('cream', [[13, S], [13, T - .7], [13.35, T], [13.9, T], [13.9, T - .35], [13.3, T - .35], [13.3, S + W], [21.45, S + W], [21.6, S + W - .1], [21.6, S]]); b.land('cream', [[15.2, T], [23.8, T], [23.8, 0], [23.4, 0], [23.4, T - .35], [15.2, T - .35]]);
        b.boxes5(14.72, S + W, 7, .85); b.put('meat5', 21.22, S + W, { heavy: .3 }); b.mow5();
        b.land('oak', [[23.4, 3.6], [23.4, 0], [20.5, 0], [20.5, 1.75], [21.6, 2.15], [22.7, 2.8]]); b.land('oak', [[18.5, 0], [18.5, 1.0], [18.8, 1.0], [18.8, 0]]); b.gang5(18.65, 1.08, 2.0, .34); b.string5([16.9, S, 18.65, 3.08]);
        if (two) b.put('lid5', 14.55, T, { heavy: .25 });
        b.placard(['THE FULL FRONTAL', 'TOAST, CEREAL, BALLS'], 6.2, 0, 2.8, 1.6, { b: .92 });
        for (const [k, x] of [['mini', 10.9], ['sweeper', 12.2], ['mini', 13.6], ['sweeper', 15]]) b.bot(k, x, 0, { hpk: 9 });
      }
    }
  };
  Levels.batch(14, CLOCK);          // 14: the GAME these came with. The next batch of anything is 15
  return Levels;
});
