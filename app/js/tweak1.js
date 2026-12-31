/* Dust-Up: tightened forts, batch 1 (8.2). Twelve ordinary forts, both rounds of each, that already had a good idea in them and let you ignore it. They have kept their names, their places and most of their furniture. What changed is where things stand:
   a wall in the way, a roof overhead, a ledge moved, a gap closed, so that the idea is now the way through. Laid out like clock1.js: everything about a fort is written beside it. No new parts and no new pictures; everything in here is from levels.js, wild.js and gears.js to gears4.js.
   In each pair Round 2 asks a different question, and the answer from Round 1 does not work there. lines: the ways that are known to work (the first one is the intended one), and some that must not. */
(function (root, make) {
  if (typeof module === 'object' && module.exports) make(require('./levels.js'), require('./sim.js'));
  else make(root.Levels, root.Sim);
})(typeof globalThis !== 'undefined' ? globalThis : this, function (Levels) {
  'use strict';
  const PI = Math.PI, TWEAK = {
    /* BUMPING UGLIES (Casting Couch 7). Was: a seesaw beside two robots anybody could hit. Now they sit in a well, and the jug on the seesaw drops in from above. Chode lands on the end that is up in the air: the seesaw takes care of the robot under it, the jug of the other two.
       Round 2: the well has a lid, and a bell opens it. The secret: the bell hangs exactly on the way to the seesaw, so one good lob rings it and slams. */
    c8: {
      settle: true, q: 'clod fluff', tough: 0.45, star: ['shots', 1], pom: [6600, 10500], tip: 'What goes down hard sends something else up',
      hints: ['Nobody gets through those piles of porn from the front.', 'One end of that seesaw is up in the air, begging for somebody heavy.', 'Slam Chode down on the high end. The jug flies over the pile and lands in their laps.'],
      lines: [['slam the high end', 'clod:42:x12.6']],
      two: { q: 'clod clod', tough: 0.45, star: ['shots', 1], pom: [6700, 10500], tip: 'Ring first. Nobody likes a surprise entry',
        hints: ['Same seesaw, but they have put a lid on it.', 'The bell opens the lid. It hangs right where somebody might fly past.', 'Ring the bell, then slam the high end. One really good lob does both.'],
        lines: [['the bell and the seesaw in one lob', 'clod:52:x12.6'], ['the bell first, then the seesaw', 'clod:54', 'clod:40:x12.6'], ['the seesaw with the lid shut: does not work', 'clod:42:x12.6', 'clod:42:x12.6']] },
      build(b, two) {
        b.prop('wedge', 14.4, 0, 1.1, 1.5);
        b.lay('ruler', 14.455, 1.5956, -0.58, { w: 5.4, strong: 9, heavy: 9 });
        b.lay('mug', 16.762, 0.929, -0.58);
        b.bot('sweeper', 12.1, 0);
        if (!two) {
          const X = 22; b.prop('mags', X - 2.6, 0, .8, 3.3); b.prop('mags', X + 2.6, 0, .9, 4.4);
          const y = b.put('book', X, 0, { w: 3.2 }), t = b.hut('matchv', X, y, 2.1, 'stick', { post: { strong: .83 }, roof: { w: 3.2 } });
          b.bot('sweeper', X, y); b.bot('mini', X, t);
        } else {
          const X = 21.4, h = 3.4, f = .1; b.land('quilt', [[X - 3.1, 0], [X - 2.95, h], [X - 2.2, h], [X - 2.15, f], [X + 2.1, f], [X + 2.15, h], [X + 3, h], [X + 3.2, 0]]);
          b.hatch(X, h, 4.3, 'L'); b.bell(10.2, 8.7, 'L', 1);
          const y = b.put('book', X, f, { w: 3.2 }), t = b.hut('matchv', X, y, 2.1, 'stick', { post: { strong: .83 }, roof: { w: 3.2 } });
          b.bot('sweeper', X, y); b.bot('mini', X, t);
        }
      }
    },
    /* MONEY SHOT (Sticky Floor 6). Was: towels in front, a sponge behind, and robots standing in the open. Now a shelf covers them, and the only way in is off the sponge and back under it. Overshoot and you land on the shelf and roll back onto the one on top, which is just as well.
       Round 2: two floors, and two heights to hit. */
    k5: {
      q: 'fluff fluff fluff clod', tough: 0.55, star: ['shots', 2], pom: [9300, 13300], tip: 'Some shots only work off the wall',
      hints: ['The front is blocked and there is a shelf on top. That leaves the rear.', 'The sponge throws back whatever you throw at it.', 'Just over the towels, into the middle of the sponge, and bounce back in under the shelf.'],
      lines: [['off the sponge, then the one on top', 'fluff:22', 'fluff:30']],
      two: { q: 'fluff fluff fluff fluff clod', tough: 0.6, star: ['shots', 3], pom: [11800, 15800], tip: 'Upstairs and downstairs both want some',
        hints: ['Two floors, two sponges. Do the math.', 'The top sponge sends you in upstairs, the bottom one downstairs.', 'Steeper for the top sponge. Flatter, just over the towels, for the bottom one.'],
        lines: [['upstairs, then downstairs', 'fluff:40', 'fluff:30', 'fluff:30'], ['the angle from Round 1: does not work', 'fluff:22', 'fluff:22', 'fluff:22', 'fluff:22', 'clod:22']] },
      build(b, two) {
        const S = 19.8;
        if (!two) {
          const w = 2.2, H = 2.8;
          b.prop('towel', 12.2, 0, 1.9, H); b.ledge('nail', 13.1 + w / 2, H, w, .2);
          b.bot('sweeper', 14, 0); const y = b.stack('sugar', 15.4, 0, 2); b.bot('mini', 15.4, y); b.bot('mini', 12.2, H);
          b.prop('sponge', S, 0, 1.1, 5.6); b.aim(2, [-.55, 1]); b.sock(21.5, 6.8);
        } else {
          const w = 2.2, H = 2.5, T = 4.8, S = 22, h = 5.1;
          b.prop('towel', 12.2, 0, 1.9, T); b.ledge('nail', 13.1 + w / 2, H, w, .2); b.ledge('nail', 13.1 + w / 2, T, w, .2);
          b.bot('sweeper', 14, 0); b.bot('mini', 15.4, 0); b.bot('sweeper', 13.85, H); b.bot('mini', 14.97, H);
          b.prop('sponge', S, 0, 1.1, h); b.aim(2, [-.55, 1.4]); b.prop('sponge', S, h, 1.1, 2.9); b.aim(2, [-.55, -.2]);
        }
      }
    },
    /* FULL LOAD, once Blowing a Full Load (The Laundry Room 7, once The Skidmark Room). Was: a rickety tower with a bowling ball on top that fell over however you hit it. Now it is a shaft with glass floors and a hole in the roof, and the ball beside the hole goes through everybody on the way down.
       Round 2: the ball is on the far side of the hole, where a push is no use. Tacky pulls. And there is a charger that gets them up again, unless all three go down at once: that is the star. */
    l7: {
      q: 'fluff', tough: 0.6, star: ['plain'], pom: [5000, 5600], tip: 'It’s all about getting the ball in the hole',
      hints: ['Nobody gets in from the side. The floors in there are glass, though.', 'There is a hole in the roof, and a bowling ball right next to it.', 'Hit the ball from the left. It drops in the hole and goes all the way down.'],
      lines: [['the ball, into the hole', 'fluff:29.5']],
      two: { q: 'fluff tacky', tough: 0.6, star: ['dock'], pom: [5600, 6300], tip: 'Pull, don’t push',
        hints: ['The ball is on the wrong side of the hole. Pushing it makes it worse.', 'Sticky can pull. And as long as that charger is there, they keep getting up again.', 'Fluffer flat along the floor into the charger. Then stick Sticky to the ball and yank.'],
        lines: [['the charger, then pull the ball', 'fluff:-2', 'tacky:31:s.3'], ['leave the charger alone and pull the ball', 'fluff:80', 'tacky:31:s.3']] },
      build(b, two) {
        /* a shaft with glass floors. Nobody gets in from the sides, and only the hole in the roof lets anything down */
        const X = 15.8, g = 1.35, H = 1.4, T = 3 * H + .3, k = two ? .74 : .63;
        for (const e of [-1, 1]) b.prop('pipe', X + e * (g + .3), 0, .6, T);
        [['sweeper'], ['mini'], ['mini']].forEach(([w], f) => { const y = f * H + (f ? .2 : 0); b.bot(w, X, y); if (f) { for (const e of [-1, 1]) b.prop('nail', X + e * (g - .12), y - .42, .2, .22); b.put('slide', X, y - .2, { w: 2 * g - .06, h: .2 }); } });
        for (const e of [-1, 1]) b.float('tile', X + e * (k + 1.3), T + .12, 1.3 * 2, 0, .24);
        const y = T + .24;
        if (!two) { b.put('bowling', X - 1.7, y); b.put('mug', X + 1.5, y, { h: 1.1, w: 1.1, strong: 4 }); }
        else { b.put('bowling', X + 1.7, y, { heavy: 5 }); if (!0) b.put('dock', 12.2, 0); }
      }
    },
    /* SIDE DOOR, once Side Boob (Planet Sock 11, once Planet Cumsock). Was: a sock tunnel nobody needed. Now there is a wall in front and a roof on top, and the sock is the way round. A rubber ball waits at the exit.
       Round 2: the high sock leads back to where you came from. The low one comes out up on a ledge, behind a bowling ball. */
    p11: {
      q: 'fluff clod fluff', tough: 0.6, star: ['multi', 4], pom: [6900, 10900], tip: 'Front’s closed. Go round the back', tunnels: [{ a: [10.8, 6.4, PI], b: [21.8, 1.1, PI] }],
      hints: ['The wall is solid. That sock up there is not.', 'Whoever goes in the top sock comes out of the bottom one, right behind them.', 'Into the high sock. The rubber ball by the exit helps.'],
      lines: [['through the sock', 'fluff:33.5'], ['and with Clod', 'clod:37']],
      two: { q: 'fluff fluff clod', tough: 0.6, star: ['multi', 4], pom: [6900, 10900], tip: 'Not every hole goes where you want it to', tunnels: [{ a: [9.6, .95, PI], b: [23.2, 3.3, PI] }, { a: [11.4, 7, PI], b: [8.6, 5.2, PI] }],
        hints: ['The high sock spits you right back out.', 'There is another one down low. Its other end is up on the ledge, behind a bowling ball.', 'Flat and low, into the bottom sock. You shove the ball off the ledge and it rolls through the lot.'],
        lines: [['the low sock', 'fluff:-3'], ['the high sock, as in Round 1: does not work', 'fluff:36', 'fluff:36', 'clod:37']] },
      build(b, two) {
        if (!two) {
          b.land('sock', [[11.7, 0], [12, 4.2], [12.5, 4.6], [17.6, 4.6], [17.8, 4.2], [17.6, 3.9], [12.9, 3.9], [12.8, 0]]);
          b.bot('sweeper', 14, 0); b.bot('mini', 15.4, 0); b.bot('mini', 16.6, 0); b.bot('mini', 17.8, 0); b.put('superball', 19.7, 0);
        } else {
          const y = 2.6; b.land('sock', [[11.7, 0], [12, 4.2], [12.5, 4.6], [16.6, 4.6], [16.8, 4.2], [16.6, 3.9], [12.9, 3.9], [12.8, .3], [19, .3], [19.1, y], [22.6, y], [22.9, 0]]);
          b.bot('sweeper', 14, .3); b.bot('mini', 15.3, .3); b.bot('mini', 16.4, .3); b.bot('mini', 17.5, .3); b.put('bowling', 20.2, y);
        }
      }
    },
    /* POCKET POOL (Hairy Moon 6). Was: four towers and two Pockets, and any tug would do. Now there is one Pocket, a big one in the middle who only goes down under a heap of rocks, and a boulder in front that stops the flat throw.
       Round 2: he sits in a hole, with a pile of rocks on either side of it. She has to be right above him. */
    m5: {
      q: 'pocket fluff', tough: 0.8, star: ['shots', 1], pom: [11000, 15000], tip: 'Get right in the middle and squeeze',
      hints: ['You won’t crush the big bastard by throwing things at him.', 'Gloryhole sucks in everything around her. Rocks too.', 'Over the big rock in front, and tap when she is in the middle of the four towers.'],
      lines: [['a tug in the middle', 'pocket:21:1.25']],
      two: { q: 'pocket fluff', tough: 0.8, star: ['shots', 1], pom: [7700, 12200], tip: 'One hole, two loads',
        hints: ['He’s in a hole, with rocks piled up on both sides of it.', 'Gloryhole can suck in both piles at once, if she is in the right spot.', 'Tap when she is right above the hole, higher than the rocks.'],
        lines: [['a tug above the hole', 'pocket:22:1.4'], ['too soon, on the near side: does not work', 'pocket:22:1', 'fluff:40']] },
      build(b, two) {
        if (!two) { b.prop('crater', 10.1, 0, 1.4, 3.4); [[11.9, 4], [13.6, 2], [16.8, 2], [18.5, 4]].forEach(([x, n]) => { const y = b.stack('rock', x, 0, n); b.bot('mini', x, y); }); b.bot('max', 15.2, 0); }
        else {
          const H = 2.4, c = 16, w = 1.9; b.land('moon', [[9.6, 0], [10.4, H], [c - w, H], [c - w + .3, 0]]); b.land('moon', [[c + w - .3, 0], [c + w, H], [21.6, H], [22.4, 0]]);
          b.stack('rock', c - w - .7, H, 3); b.stack('rock', c + w + .7, H, 3); b.stack('rock', c - w - 1.9, H, 1); b.bot('mini', c - w - 1.9, H + .85); b.stack('rock', c + w + 1.9, H, 1); b.bot('mini', c + w + 1.9, H + .85);
          b.bot('max', c, 0);
        }
      }
    },
    /* WALK OF SHAME (Floater Harbor 5). Was: two robots on a plank, held down by an anchor nobody looked at, because they were easy to hit. Now they have an awning. Take the weight off the other end instead.
       Round 2: this time the anchor on the pier has the roof, and another one hangs over the tip of the plank. Cut it loose and it tips the plank, rolls off the end and lands in the boat. */
    d5: {
      q: 'fluff clod', tough: 0.5, star: ['multi', 3], pom: [5900, 6200], tip: 'That anchor’s the only thing keeping it up',
      hints: ['You can’t hit the two on the plank. You don’t have to.', 'What is holding down the other end of that plank?', 'Fluffer flat into the boat. Then Chode over the awning and into the anchor.'],
      lines: [['the boat, then the anchor', 'fluff:15', 'clod:37']],
      two: { q: 'fluff', tough: 0.5, star: ['plain'], pom: [5000, 5900], tip: 'Something heavy is about to go down on them',
        hints: ['This time nobody gets at the anchor on the pier.', 'There is another one, hanging right over the tip of the plank.', 'Cut the rope, up high. The anchor tips the plank and rolls on down into the boat.'],
        lines: [['cut the rope', 'fluff:54']] },
      build(b, two) {
        const X = 20.2, y = b.prop('pier', X, 0, 3.4, 4.2), B = two ? 12.8 : 13.2;
        if (!two) {
          b.put('plank', X - 2.4, y, { w: 5.4 }); b.put('anchor', X - .3, y + .24, { w: 1.35, h: 1.6, heavy: .8 }); b.bot('mini', X - 4.5, y + .24); b.bot('mini', X - 3.3, y + .24);
          b.land('dock', [[X - 5.8, 4.5], [X - 5.9, 5.8], [X - 5.6, 6.05], [X - 3, 6.05], [X - 3, 5.75], [X - 5.5, 5.7], [X - 5.5, 4.5]]);
        } else {
          b.put('plank', X - 2.9, y, { w: 6.4, strong: 4 }); b.put('anchor', X - .3, y + .24, { heavy: .8 }); b.bot('mini', X - 4.2, y + .24); b.bot('mini', X - 3.2, y + .24);
          const r = 7; b.land('dock', [[X - 4.6, r], [X - 4.6, r + .35], [X + 1.4, r + .5], [X + 1.7, r + .2], [X + 1.7, 4.2], [X + 1.4, 4.2], [X + 1.4, r]]);
          b.hang('anchor', X - 5.7, 8.2, 11.4, { heavy: 2 });
        }
        const d = b.boat(B, 4); b.bot('mini', B - .8, d); b.bot('mini', B + .8, d);
      }
    },
    /* PADDED BRAS (Reverse Cowgirl 2). Was: three false fronts with a robot behind each, and it made no difference where you hit them. Now they are sturdy, they stand just close enough to knock each other over, and crates hide everything but the top half of the first one. One bunny.
       Round 2: the robots have moved round to the front, and pushed over, the houses fall away from them. Tacky flies over the lot and comes back. */
    n2: {
      q: 'fluff', tough: 0.45, star: ['neat', 0], pom: [6000, 6900], tip: 'They’re all front. Give them a shove up top',
      hints: ['Those houses are nothing but front. Like a padded bra.', 'One goes over, and the rest go down on each other.', 'Over the crates, into the top half of the first house.'],
      lines: [['the top of the first one', 'fluff:11']],
      two: { q: 'tacky fluff', tough: 0.42, star: ['shots', 1], pom: [7900, 12000], tip: 'From behind, if you don’t mind',
        hints: ['They have moved round to the front. Push a house over now, and it falls away from them.', 'Sticky always snaps back. What is standing in her way when she does?', 'Throw Sticky over the last house and let her snap back. They all fall toward you.'],
        lines: [['over the last one, and back', 'tacky:40:s.3']] },
      build(b, two) {
        const o = { strong: 2, heavy: 1.3 };
        if (!two) b.stack('crate', 9.2, 0, 2), [10.8, 14, 17.3, 20.7].forEach((x, i) => { b.put('front', x, 0, { h: 3.5 + i * .25, ...o }); b.bot(0 || i !== 3 ? 'mini' : 'sweeper', x + 1.9, 0); });
        else { b.put('crate', 9.05, 0); [12.05, 15.3, 18.6, 21.9].forEach((x, i) => { b.put('front', x, 0, { h: 3.9 + i * .3, ...o }); b.bot(i % 2 ? 'mini' : 'sweeper', x - 1.7, 0); }); }
      }
    },
    /* NO RETURNS ON USED TOYS (Spin to Sin 12). Was: a conveyor belt without a button, so it never ran. Now it has one, and an anvil on it, and somebody big at the end. The presents ahead of the anvil land first and break its fall, so they have to go.
       Round 2: he rides the belt himself. Lob over the top onto the button, because the flat way cuts the rope before he is there. */
    g12: {
      q: 'clod fluff', tough: 0.8, star: ['multi', 2], pom: [7000, 7200], tip: 'Somebody’s getting an anvil for Christmas',
      hints: ['The red button starts the belt, and whatever is on it lands on the big bastard’s head.', 'Presents are soft. If they get there first, the anvil lands on presents.', 'Smash the presents with Chode. Then hit the red button.'],
      lines: [['smash the presents, then the button', 'clod:20', 'fluff:36:-:1:2'], ['the button straight away: does not work', 'fluff:36']],
      two: { q: 'fluff fluff fluff', tough: 0.9, star: ['cut', 1], pom: [5400, 9300], tip: 'Get him to come before you drop it',
        hints: ['He won’t come out by himself. The belt can bring him.', 'The flat way to the button goes right through the rope, and the anvil hits nothing.', 'Lob high over everything onto the button. When he has come out under the anvil, cut the rope.'],
        lines: [['the button from above, then the rope', 'fluff:64', 'fluff:42:-:1:3', 'fluff:26:-:1:3'], ['the flat way cuts the rope too soon: does not work', 'fluff:38', 'fluff:38', 'fluff:26']] },
      build(b, two) {
        if (two) {
          const y = b.belt(15.2, 1.8, 6.6, -2.4), L = 12; b.float('stagebox', L + .15, y + .3, .3, 0, .6);
          b.bot('max', 17.2, y, { hpk: .9 }); b.bot('mini', 17.4, y + 2);
          b.land('show', [[15.75, y + 1.5], [15.75, y + .92], [15.45, y + .92], [15.35, y + 2], [19, y + 2], [19.3, y + 1.6], [19.3, 0], [18.9, 0], [18.9, y + 1.5]]);
          b.push('buzzer', 20.8, 5.2, 0, 1.1, 1.1); b.hang('anvil', 13.1, 5.6, 10.2, { two: false });
          return;
        }
        const y = b.belt(13.6, 2.2, 6, 3.6), X = 13.6; b.put('anvil', X - 2.2, y, { heavy: 1 }); b.put('prize', X, y); b.put('prize', X + 1.8, y); b.bot('mini', X, y + 1.1);
        b.bot('max', X + 4.1, 0, { hpk: 1.6 }); b.push('buzzer', 20.6, 5.4, 0, 1.1, 1.1);
        b.land('show', [[X + 3.2, 5], [X + 3.2, 3.8], [X + 2.9, 3.8], [X + 2.8, 5.4], [X + 5.2, 5.4], [X + 5.6, 4.8], [X + 5.6, 0], [X + 5.2, 0], [X + 5.2, 5]]);
        b.bot('mini', X + 1.8, y + 1.1);
      }
    },
    /* STRAW UP THE SCARECROW (Eggplant Patch 5). Was: a table with robots on it. Now it is a pair of scales with one leg, and somebody big has taken shelter under the far arm. Take the load off the near arm and the far one comes down on him.
       Round 2: the arms are under a roof, so nothing can be knocked off. Turnip lifts the near one from below. */
    v5: {
      q: 'clod fluff', tough: 1.25, star: ['multi', 4], pom: [9600, 13500], tip: 'It takes two to stay up',
      hints: ['The big bastard is under cover. Nothing gets at him from above.', 'It’s a balance. Take a load off one arm, and the other one goes down.', 'Knock the load off the near arm with a flat Chode. The far arm goes down on him.'],
      lines: [['the load off the near arm', 'clod:19']],
      two: { q: 'turnip clod', tough: 1.1, star: ['multi', 3], pom: [9500, 13500], tip: 'Stiffy knows how to get it up',
        hints: ['They have put a roof over everything. There is still a gap underneath.', 'Stiffy grows straight up and lifts whatever is above him.', 'Flat, in under the near arm, and tap before he gets to the post. One arm up, the other one down.'],
        lines: [['a vine under the near arm', 'turnip:1:.7']] },
      build(b, two) {
        b.put('log', 14, 0, { h: 3.2, w: .7, strong: 3 }); const y = b.put('plank', 14, 3.2, { w: 6.4, strong: 4 }), K = 'pot', o = { heavy: two ? 2 : 1, strong: 3 };
        let t = b.put(K, 11.5, y, o); b.put(K, 16.5, y, o); b.bot('mini', 11.5, t); b.bot('mini', 16.5, t); b.bot('sweeper', 14, y);
        b.bot('max', 17.2, 0, { hpk: two ? .7 : 1.15 });
        if (!two) b.land('lawn', [[15.2, 6.2], [15.4, 6.7], [19, 6.7], [19.4, 6.2], [19.4, 0], [19, 0], [18.8, 6.1]]);
        else b.land('lawn', [[10, 3.2], [9.8, 6.4], [10.2, 6.7], [19, 6.7], [19.4, 6.2], [19.4, 0], [19, 0], [18.8, 6.1], [10.3, 6.1], [10.3, 3.2]]);
      }
    },
    /* WHERE I STASH MY NUTS (Hard Wood 12). Was: a row of acorns that mostly fell on nobody. Now there is one big one, held by a peg, and a den with a ramp that takes it right through everybody.
       Round 2: the branch slopes the other way, and the nut has to double back underneath. A wall hides all but the tip of the peg. */
    u12: {
      settle: 300, q: 'fluff clod', tough: 0.6, star: ['multi', 3], pom: [6900, 7100], tip: 'One good nut is all it takes',
      hints: ['They’re tucked away in there, and you can’t get at them from outside.', 'That nut is only held back by one peg.', 'Fly in just over the end of the branch and knock the nut through its peg. Then lob one onto the roof.'],
      lines: [['the nut, then the roof', 'fluff:25', 'clod:64']],
      two: { q: 'fluff fluff', tough: 0.6, star: ['multi', 3], pom: [6900, 7100], tip: 'My nut hangs to the left today',
        hints: ['The nut rolls the other way now. Follow the ramps with your eyes.', 'The wall hides most of the peg. Just not the tip.', 'Just over the wall, into the tip of the peg. The nut drops, turns round and rolls in. The roof comes last.'],
        lines: [['the tip of the peg, then the roof', 'fluff:32', 'fluff:67']] },
      build(b, two) {
        const R = two ? .55 : .7, nut = (x, y) => b.lay('acorn', x, y, 0, { w: R * 2, h: R * 2, heavy: two ? 8 : 5, strong: 4 }), sl = .9, peg = (x, y, a, h) => b.lay('twig', x, y, a, { w: .45, h, weak: true, heavy: two ? 16 : 30, strong: two ? 5 : 12 });
        const roof = two ? 14.6 : 16.2, den = [[22.6, 0], [22.6, 3.4], [22.2, 3.6], [roof + .2, 3.6], [roof, 3.2], [roof + .2, 2.9], [22, 2.7], [22, .2], [16.8, .2 + sl]];
        b.land('bark', two ? [[8.9, 0], ...den, [9.4, 3], [9.4, 4.4], [8.9, 4.4]] : [[13.2, 0], ...den, [15, 2], [13.4, 2.15]]);
        for (const x of [18, 19.2, 20.4]) b.bot('mini', x, .2 + sl * (22 - x) / 5.2, { a: -sl / 5.2 });
        b.bot('sweeper', 19.4, 3.6);
        if (!two) {
          const t = .16, w = 3, cx = 13.7 - w / 2, cy = 3.5, c = Math.cos(t), q = Math.sin(t), at = (l, h) => [cx + l * c + h * q, cy - l * q + h * c];
          b.prop('branch', cx, 0, .8, cy - .1); b.float('branch', cx, cy, w, -t, .24);
          nut(...at(w / 2 - .56 - R, .12 + R + .01)); peg(...at(w / 2 - .3, .97), -t, 1.7);
        } else {
          const t = .16, w = 3.2, cx = 12.5, cy = 4.4, c = Math.cos(t), q = Math.sin(t), at = (l, h) => [cx + l * c - h * q, cy + l * q + h * c], th = 2.2;
          b.float('branch', cx, cy, w, t, .24); b.prop('branch', cx + 1.7, 3.6, .3, 2.4);
          nut(...at(-w / 2 + .56 + R, .12 + R + .01)); peg(...at(-w / 2 + .3, .12 + th / 2), t, th);
        }
      }
    },
    /* SIZE MATTERS (Four-Letter Town 7). Was: three towers that fell over when you touched them. Now a wall keeps you off them, and the switch does it: turn one kind of letter round, and all of them can’t stand each other. It takes a second or two, and then they walk apart.
       Round 2: a second switch on the flat way past the first. Off again. */
    y7: {
      q: 'rerun clod', tough: 1, star: ['multi', 4], pom: [6000, 9800], tip: 'Opposites attract. Two of a kind, not so much',
      hints: ['Red sticks to blue. Two of the same color can’t stand each other.', 'The magnet switch makes all the letters the same color.', 'Over the towers and into the switch. Then sit back and watch.'],
      lines: [['the switch', 'rerun:36'], ['or from above', 'rerun:65']],
      two: { q: 'rerun clod', tough: 0.85, star: ['multi', 5], pom: [7400, 11300], tip: 'On. Off. Make up your damn mind',
        hints: ['Two switches. The second one undoes the first.', 'The flat way hits both, and nothing happens.', 'Come down steeply on the first switch and miss the second.'],
        lines: [['one switch, from above', 'rerun:60'], ['both switches: does not work', 'rerun:36', 'clod:38']] },
      build(b, two) {
        const j = two ? .03 : 0, spell = (x, y, L) => { L.forEach((ch, i) => { y = b.letter(ch.toUpperCase(), x + (i % 2 ? j : -j), y, ch === ch.toUpperCase() ? 1 : -1); }); return y; };
        if (!two) {
          b.land('door', [[9, 0], [9.2, 4.8], [9.7, 4.8], [9.8, 0]]);
          let y = spell(11.4, 0, ['A', 'b', 'A', 'b']); b.bot('mini', 11.4, y); y = spell(13.6, 0, ['Q', 'q', 'Q', 'q', 'Q']); b.bot('mini', 13.6, y); y = spell(15.8, 0, ['w', 'W', 'w']); b.bot('mini', 15.8, y); b.bot('mini', 14.7, 0); b.push('poles', 19.4, 6);
        } else {
          b.land('door', [[9, 0], [9.2, 4.8], [9.7, 4.8], [9.8, 0]]);
          [[11.5, ['p', 'O', 'o', 'P']], [13.8, ['S', 's', 'A']], [16.1, ['k', 'C', 'i', 'D']]].forEach(([x, w]) => b.bot('mini', x, spell(x, 0, w))); b.bot('mini', 12.65, 0); b.bot('mini', 14.95, 0);
          b.push('poles', 19.4, 6); b.push('poles', 22.6, 4.7);
        }
      }
    },
    /* COIL, RECOIL, REGRET (From Behind 13). Was: two coils that hummed over a fort nobody needed them for. Now the coil is a crane: it only picks up what has been touched, so nudge the anvil, and it is carried over the hole and dropped.
       Round 2: the hole is too far off for one coil. The first one takes the anvil halfway, and a second nudge brings it within reach of the other. */
    w13: {
      q: 'fluff fluff', tough: 0.7, star: ['multi', 3], pom: [6800, 6900], tip: 'Touch it first. Then it gets picked up',
      hints: ['The coil hums after every throw and picks up iron. But only iron that somebody has touched.', 'Give the anvil a little nudge and let the coil do the lifting.', 'Fluffer flat into the anvil. The coil drops it in the hole. A little higher gets the other two.'],
      lines: [['a nudge, then the other two', 'fluff:12', 'fluff:20.5']],
      two: { q: 'fluff fluff fluff', tough: 0.7, star: ['shots', 2], pom: [5400, 9300], tip: 'It takes two goes to get it in',
        hints: ['The hole is too far away for one go.', 'The first coil brings the anvil halfway. From there the second one can reach it.', 'Nudge the anvil, wait until it is down, and nudge it again. The last throw is for the one on the far side.'],
        lines: [['two nudges, then the last one', 'fluff:13', 'fluff:14:-:1:1', 'fluff:24.5']] },
      build(b, two) {
        const H = 2.4, X = two ? 18.4 : 15.2, w = 1.2, E = two ? 22 : 20.6; b.land('dark', [[9.4, 0], [9.8, H], [X - w, H], [X - w, 0]]); b.land('dark', [[X + w, 0], [X + w, H], [E, H], [E + .4, 0]]);
        b.mag(X, 6, { coil: true, R: 5 }); b.put('anvil', two ? 11.9 : 12.4, H); b.bot('max', X, 0, { hpk: 1.5 });
        if (two) { b.mag(14, 6, { coil: true, R: 4.6 }); b.bot('mini', 20.8, H); } else { b.bot('mini', 17.6, H); b.bot('mini', 19, H); }
      }
    }
  };
  Levels.batch(13, TWEAK);          // 13: the GAME these came with. The next batch of anything is 14
  return Levels;
});
