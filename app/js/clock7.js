/* Dust-Up: five forts, four that were too clever for their own good and one that was plain dull, taken apart and put together again as things you can throw at.
   Laid out like clock6.js: both rounds of each side by side, and everything about a fort written beside it. Batch 20.
   What was wrong with the four: the slingshot had become a remote control. The robots could not be hit, everything hung on pressing the right button at the right moment, and once the order was known there was nothing left to get wrong.
   These five have no new machines at all: no new rules, no new pictures, no new noises. Everything in them is the game's own physics, and every throw is a throw.
   THE FIVE PLANS:
   k16 The Sticky Floor 16, Erotic Fan Fiction. KEPT: the fan. IDEA: a fan robot blows back whatever lands in front of him, and the back door of the reading room is right behind that spot. WAY: a lob over the shelves into the gap, then the fan from above. WORSE: the fan first, and nothing gets in any more. ROUND 2: a room twice as deep, so she has to be blown in twice.
   m11 The Hairy Moon 11, Moon Base, Third Base. KEPT: the balls. IDEA: the bunny is the bat. A light hitter bunts and the ball rolls in the front door of the dugout; a heavy hitter sends it onto the roof, and the roof runs down to a chimney. WAY: Fluffer at the low tee, Chode at the high one. WORSE: two swings at the wrong balls. ROUND 2: one ball is lead and sits on the other tee, so the hitters swap.
   e7  Balls Deep 7, Diving Board. This one was built for Balls Deep 4, The Motion of the Ocean. The owner liked that level as it was and had this put in the place of a dull one instead, as it stood. IDEA: nothing reaches a raft under a pier, but one end of it sticks out, and a raft is a seesaw. WAY: Chode, lobbed high and pounded down on the end that sticks out. WORSE: anything aimed at them. ROUND 2: four of them, tougher, and one Chode.
   v7  The Eggplant Patch 7, Lost in the Bush. KEPT: the hedge with its floors. IDEA: two shelves on hinges, each held up by one carrot, over a pond. WAY: through the hole in the hedge into the carrot. ROUND 2: the hole has moved, the carrots no longer depend on each other, and it takes one low and one high.
   u6  The Hard Wood 6, Came In Like a Wrecking Ball. KEPT: the ball. IDEA: a real one, on a real rope, tied back. WAY: cut the tie, let her open the tower, and then Chode down the hole she made. WORSE: Chode first, who bounces off the roof. ROUND 2: tougher robots and a bunny fewer.
   Ways to win that nobody would guess are in the comment above each fort. */
(function (root, make) {
  if (typeof module === 'object' && module.exports) make(require('./levels.js'), require('./sim.js'));
  else make(root.Levels, root.Sim);
})(typeof globalThis !== 'undefined' ? globalThis : this, function (Levels) {
  'use strict';
  const sign = (b, t, x = 6.1) => b.placard(t, x, .5, 2.7, .9);
  const CLOCK = {
    /* EROTIC FAN FICTION (Sticky Floor 16). Was: a rack of pages, two fans on cords and a shredder, five or six throws at three small switches with a wait after each.
       Now the fan is a fan robot, the kind that blows low shots back, and he is the way in. The reading room is a box with its back to the slingshot and shelves on top; its only door faces the fan.
       Whoever comes down between the door and the fan is blown straight in. 67 to 73 degrees clears the shelves and lands there; 63 to 66 comes down on the fan himself, which is how he goes at the end.
       Knock the fan out first and the room is shut for good: that is the throw everybody makes first. A secret: now and then one lob bounces in and takes the fan with her.
       Round 2: the room is twice as deep. The first one in only gets the two by the door, and whoever is knocked out lies in the way for a moment, so it takes a second trip. */
    k16: {
      settle: 0, q: 'fluff fluff fluff', tough: 1, star: ['shots', 2], pom: [8000, 12000], tip: 'Back door’s open, and somebody left the fan on',
      hints: ['Nobody gets through that wall of smut from the front. The only way in is around the back.', 'That fan blows back whatever lands in front of it. Right now, back is exactly where you want to go.', 'Lob Fluffer clear over the shelves, so she comes down between the door and the fan. Do the fan last, from above.'],
      lines: [['over the top, and the fan does the rest', 'fluff:68', 'fluff:65.5'], ['the fan first: does not work', 'fluff:64', 'fluff:70', 'fluff:70']],
      two: { q: 'fluff fluff fluff fluff', tough: 1, star: ['shots', 3], pom: [9500, 13500], tip: 'Deeper room, same draft. Pull out and go again',
        hints: ['Same back door, but the room is twice as deep. One trip only gets the two by the door.', 'The fan doesn’t get tired. Land in front of it again, and it sends her in for the ones at the back.', 'Two lobs over the shelves, one after the other. Don’t touch the fan until the room is empty.'],
        lines: [['in, in again, and then the fan', 'fluff:68.5', 'fluff:68', 'fluff:65.5', 'fluff:65.5'], ['the fan first: does not work', 'fluff:64', 'fluff:70', 'fluff:70', 'fluff:70']] },
      build(b, two) {
        const H = (...p) => b.hill('cream', p, null, {}), L = two ? 10.2 : 11.4, R = 16.6, T = 2.7;
        sign(b, ['READING ROOM', two ? 'NOW WITH A BACK ROOM' : 'USE THE REAR ENTRANCE']);
        H([L, 0], [L, T + .4], [R, T + .4], [R, T], [L + .4, T], [L + .4, 0]);
        H([L, T + .4], [L, 6.2], [L + 2.2, 6.2], [L + 2.2, T + .4]);
        if (two) { b.bot('mini', 11.3, 0); b.bot('mini', 12.5, 0); b.bot('mini', 14.4, 0); b.bot('sweeper', 15.5, 0); }
        else { b.bot('mini', 12.6, 0); b.bot('mini', 13.9, 0); b.bot('sweeper', 15.2, 0); }
        b.bot('fan', 22.6, 0);
      }
    },
    /* MOON BASE, THIRD BASE (Hairy Moon 11). Was: a pitching machine, a gong and a pedal, six Fluffers at the same two spots, and everything decided by when the pedal went down, to the tenth of a second.
       Now the bunny is the bat. Two balls on two tees: one on a tee in front, one on a little ledge higher up. A dugout with a front door only a ball fits through, and behind it a chimney that the dugout roof runs down to.
       A light hitter bunts: off Fluffer the ball comes down short of the dugout and rolls in the door (4 to 8 degrees at the low tee, 37 and 38 at the high one). A heavy hitter sends it long: off Chode it lands on the roof and runs down into the chimney (0 to 3 at the low tee, 35 to 39 at the high one).
       So each ball can do either job, and there are two balls for two jobs. The batboy stands in the open. At 9 degrees Fluffer's bunt takes him along, which is the star.
       Round 2: the ball on the tee in front is lead (the eight ball, because the hints call it the black one), and the other is light. Off Fluffer the lead one only gets as far as the batboy; off Chode it rolls in the door. The light one flies to the roof for anybody. So the hitters swap tees. Chode goes first here, because a Fluffer who has just hit the high ball tends to come down on the low one. */
    m11: {
      settle: 0, q: 'fluff clod fluff', tough: 1, star: ['shots', 2], pom: [5000, 9000], tip: 'Keep your eye on the balls',
      hints: ['Nobody throws anything through those roofs. A ball that rolls in low, or drops down the chimney, is another matter.', 'Fluffer only bunts: her ball lands short and rolls in the front door. Chode sends it long, onto the roof, and the roof runs down to the chimney.', 'Fluffer flat at the ball on the tee. Chode up at the ball on the little ledge. Whoever’s left gets the batboy.'],
      lines: [['a bunt for the dugout, a long ball for the chimney', 'fluff:6', 'clod:37:-:1:2', 'fluff:12:-:1:2'], ['the other way round', 'fluff:37.5', 'clod:1.5:-:1:2', 'fluff:12:-:1:2'], ['for the star: the bunt takes the batboy along', 'fluff:9', 'clod:37:-:1:2'], ['the heavy hitter bunts: does not work', 'fluff:14', 'clod:12', 'fluff:34.5']],
      two: { q: 'clod fluff fluff', tough: 1, star: ['shots', 2], pom: [4000, 8000], tip: 'Somebody switched the balls. One’s a shot put',
        hints: ['The black one is lead. Fluffer can’t get it any farther than the batboy’s head.', 'So the heavy hitter takes the heavy ball, low and flat, and it rolls in the front door. The light one flies for anybody.', 'Chode flat at the black ball on the tee. Then Fluffer up at the ball on the little ledge. The batboy is anybody’s.'],
        lines: [['heavy ball, heavy hitter', 'clod:4', 'fluff:36.5:-:1:2', 'fluff:12:-:1:2'], ['for the star: the lead ball takes the batboy along', 'clod:8', 'fluff:36.5:-:1:2'], ['last time, the long ball off the ledge: does not work', 'clod:37', 'fluff:6:-:1:2', 'fluff:12:-:1:2']] },
      build(b, two) {
        const M = (...p) => b.hill('moon', p, null, {}), ball = (x, y, k, m) => { b.put(k, x, y, { w: .7, h: .7, heavy: m, ...(k === 'pool' ? { with: { n: 8 } } : {}) }); b.aim(3); };
        sign(b, ['THIRD BASE', two ? 'MIND THE HEAVY BALLS' : 'BALLS IN, NOBODY OUT'], 5.4);
        b.prop('tee', 8.6, 0, .34, 2.3); ball(8.6, 2.3, two ? 'pool' : 'base6', two ? 7 : 2.6); b.float('wire', 7.0, 4.5, .6); ball(7.0, 4.66, 'base6', two ? 1 : 2.6);
        M([13.6, 1.2], [13.6, 1.5], [17.7, 1.3], [17.7, 0], [17.4, 0], [17.4, 1.0], [13.9, 1.2], [13.9, .85], [13.6, .85]);
        M([18.55, 1.0], [18.55, 4.8], [19.5, 4.8], [19.5, 0], [19.2, 0], [19.2, 1.0]);
        b.bot(two ? 'mini' : 'sweeper', 15.6, 0); b.bot('mini', 18.12, 0); b.bot('mini', 11.2, 0);
      }
    },
    /* DIVING BOARD (Balls Deep 7). Was: an ordinary fort, a plank with an anchor on it, a boat and a diver, that the automated player won two times in three.
       (Built for Balls Deep 4 and moved here: see the plans above. The pier is the board now, and Chode does the diving.)
       Now it is one belly flop, and where it lands. Three robots on a raft under a pier: nothing thrown from above gets in there, and the pool wall stops everything flat.
       But the near end of the raft sticks out from under the pier, and a raft is a seesaw. Chode, lobbed high and pounded down on that end (60 to 70 degrees, tapped over it: between x = 13.2 and 13.7, a good tenth of a second at that angle), sends the other end up into the pier and everybody into the water.
       A lob of about 74 degrees that comes down on it without a tap does the same. Too far left is only a splash, and too far right is the pier. Fluffer floats, and does nothing of the kind: she is there to find that out.
       Round 2: four of them, tougher, and only one Chode, so the one belly flop has to be a good one. */
    e7: {
      settle: 0, q: 'clod fluff clod', tough: 1, star: ['shots', 1], pom: [9000, 13000], tip: 'It’s not the size of the boat', water: { y: 3 },
      hints: ['They’re dry under that pier, and nothing you throw gets in there from above.', 'One end of that raft sticks out from under the pier. A raft is a seesaw, if whoever lands on it is fat enough.', 'Lob Chode high, and pound him down on the end of the raft that sticks out. Everybody on the other end goes swimming.'],
      lines: [['a belly flop on the end that sticks out', 'clod:68:x13.4'], ['straight at them: does not work', 'clod:50', 'fluff:50', 'clod:58']],
      two: { q: 'fluff clod', tough: 1.2, star: ['multi', 4], pom: [5000, 6800], tip: 'One fat bunny, one good splash. Make it count',
        hints: ['Four on the raft now, and only one of your two is heavy enough to tip it.', 'Fluffer floats like a cork. Get her out of the way, and save the belly flop for somebody who sinks.', 'Throw Fluffer anywhere. Then lob Chode high, and pound him down on the end of the raft that sticks out.'],
        lines: [['a belly flop on the end that sticks out', 'fluff:50', 'clod:68:x13.4'], ['straight at them: does not work', 'fluff:50', 'clod:50']] },
      build(b, two) {
        const D = (...p) => b.hill('deep', p, null, {});
        D([14.5, 4.7], [14.5, 5.0], [19.4, 5.0], [19.4, 0], [19.1, 0], [19.1, 4.7]);
        const y = b.raft(15.17, 3.6, { strong: 9 }); b.bot('mini', 15.0, y); b.bot('sweeper', 15.95, y); b.bot('mini', 16.75, y); if (two) b.bot('mini', 15.5, y + .5);
      }
    },
    /* LOST IN THE BUSH (Eggplant Patch 7). Was: robots walking about in a hedge, and one bell that turned all of them round. Ring, wait 2.4 seconds, ring.
       Now the hedge has two shelves on hinges in it, slippery with wet leaves, and each is held up at its free end by a single carrot. Under the far end of the lower one is the pond.
       Round 1: the only hole in the hedge is halfway up. The upper carrot stands on the lower shelf. Through the hole into that carrot (16 to 20 degrees): the upper shelf comes down on the two below it, and whoever is on it slides. 16 and 17 take everybody; after 18 to 20 one is left up at the hinge, and a second one through the same hole gets him.
       Round 2: the hedge has grown over that hole and left one at the bottom and a smaller one higher up, and the upper carrot stands on a twig of its own. A low one knocks out the lower carrot and that shelf tips its two into the pond; then the high one, 16 to 19. One very good high one does it all, more often if she hops about a second in (17 degrees): that is the star.
       The lost sock is where it always was, high on the right. */
    v7: {
      settle: 0, q: 'fluff fluff fluff', tough: 1, star: ['shots', 1], pom: [7000, 11000], tip: 'The whole bush is held up by two carrots', water: { y: .9, x0: 17.3, x1: 20.6 },
      hints: ['There’s one hole in that hedge, halfway up. Whatever goes in there meets a carrot.', 'Each shelf hangs on a hinge and rests on one carrot. The leaves are wet, and it’s a long way down to the pond.', 'Fluffer through the hole, a little below the middle of it, into the carrot. If somebody’s still up there afterward, do it again.'],
      lines: [['through the hole into the carrot, twice', 'fluff:19', 'fluff:17'], ['for the star: one good one', 'fluff:16.5'], ['over the top: does not work', 'fluff:50', 'fluff:60', 'fluff:70']],
      two: { q: 'fluff fluff', tough: 1.15, star: ['shots', 1], pom: [5500, 7000], tip: 'The bush grew back. There’s a new hole down low',
        hints: ['Two holes this time, one at the bottom and one higher up. Two bunnies, and a tougher crowd.', 'The low hole leads to the carrot under the bottom shelf. The high one, same as before, to the one on top.', 'Fluffer low along the ground through the bottom hole. Then Fluffer through the small hole above it, into the other carrot.'],
        lines: [['the low carrot, then the high one', 'fluff:-5', 'fluff:18'], ['the high one, like last time, and again', 'fluff:19', 'fluff:19'], ['for the star: one good high one, and a hop at the end of it', 'fluff:17.25:1.3'], ['over the top: does not work', 'fluff:50', 'fluff:60']] },
      build(b, two) {
        const G = (...p) => b.hill('lawn', p, null, {}), board = (cx, y, w, hx, lo, hi) => { b.put('flap', cx, y - .13, { w, heavy: 2, with: { slick: true } }); b.bolt(b.last(), -1, hx, y, { lo, hi }); };
        sign(b, ['THE BUSH', two ? 'FRESHLY TRIMMED' : 'WET AND SLIPPERY'], 8.2);
        if (two) G([12.2, 1.5], [12.2, 2.9], [12.6, 2.9], [12.6, 1.5]); else G([12.2, 0], [12.2, 2.8], [12.6, 2.8], [12.6, 0]); G([12.2, 4.4], [12.2, 7.4], [21, 7.4], [21, 0], [20.6, 0], [20.6, 7], [12.6, 7], [12.6, 4.4]);
        board(15.2, 2.2, 5, 12.7, -.02, .5); b.put('carrot', 16.6, 0, { h: 2.07 });
        board(18.0, 4.6, 5, 20.5, -.45, .02); if (two) { b.float('branch', 15.9, 2.55, .8, 0, .2); b.put('carrot', 15.9, 2.65, { h: 1.82 }); } else b.put('carrot', 15.9, 2.33, { h: 2.14 });
        b.bot('mini', 14.3, 2.33); b.bot('mini', 15.1, 2.33); b.bot('sweeper', 17.6, 4.73); b.bot('mini', 19, 4.73);
        b.sock(24.4, 4.4);
      }
    },
    /* CAME IN LIKE A WRECKING BALL (Hard Wood 6). Was: a winch and a release, two buttons and a wait of three and a half seconds, and a ball that could not simply be swung at anything.
       Now it is a real ball on a real rope, tied back to the end of the gantry by a second one. A fence keeps every flat throw off the tower, and whoever comes down on top of it just sits on the roof: Chode slammed onto it first does nothing at all.
       Cut the tie (a lob through it, 50 or 51 degrees) and she swings into the top of the tower, and goes on swinging into whatever drops into her way. That opens it up. Then Chode, lobbed and pounded down the hole she made (36 to 54 degrees, tapped over the tower), goes through the floors that are left.
       Round 2: the same yard with a tougher crew and three bunnies instead of four. */
    u6: {
      settle: 0, q: 'fluff clod fluff clod', tough: 1, star: ['shots', 2], pom: [10000, 16000], tip: 'She’s tied back. She’d much rather swing',
      hints: ['That fence stops everything flat, and whoever lands on the roof just sits there. Chode included.', 'The ball’s held back by the short rope at the end of the gantry. Any bunny who flies through a rope cuts it.', 'Lob Fluffer through the short rope. When the ball has opened the tower up, lob Chode and pound him down the hole.'],
      lines: [['cut her loose, then down the hole she made', 'fluff:50.5', 'clod:46:x16.8'], ['Chode first: does not work', 'clod:46:x16.8', 'fluff:20', 'clod:46:x16.8']],
      two: { q: 'fluff clod fluff', tough: 1.15, star: ['shots', 2], pom: [10000, 14500], tip: 'Tougher crowd, one bunny fewer, same big ball',
        hints: ['Same yard, but this crew has been lifting. One Chode is all you get.', 'So don’t waste him on a roof. Let the ball open the tower first, and send him down the hole afterward.', 'Fluffer through the short rope. Wait for the ball to do its worst. Then Chode, pounded down the middle of what’s left.'],
        lines: [['cut her loose, then down the hole', 'fluff:50.5', 'clod:46:x16.8'], ['Chode first: does not work', 'clod:46:x16.8', 'fluff:50.5']] },
      build(b, two) {
        const B = (...p) => b.hill('bark', p, null, {});
        sign(b, ['DEMOLITION', two ? 'HARD HATS. HARDER HEADS' : 'STAND CLEAR OF THE BALL']);
        B([7.6, 10.3], [7.6, 10.6], [20.2, 10.6], [20.2, 0], [19.9, 0], [19.9, 10.3]);
        b.put('bowling', 9.9, 6.6, { w: 1.4, h: 1.4, heavy: 1.4 }); const i = b.last(); b.rope(i, [0, .6], [13.8, 10.3]); b.rope(i, [-.5, .3], [8.0, 10.3]);
        B([15.3, 0], [15.3, 5.7], [15.55, 5.7], [15.55, 0]);
        b.floors('beam', 17.3, 0, 2.2, 'plank', 3, two ? 'mini sweeper sweeper sweeper mini' : 'mini sweeper mini sweeper mini');
      }
    },
  };
  Levels.batch(20, CLOCK);          // 20: the GAME these came with. 19 went to the epics of 10.12 (GAME in epics.js), a version earlier. The next batch of anything is 21
});
