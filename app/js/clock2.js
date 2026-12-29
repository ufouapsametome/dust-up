/* Dust-Up: clockwork, batch 2. Six more of the dullest forts, taken apart and put together again as machines. Laid out like clock1.js: both rounds of each side by side, and everything about a fort written beside it.
   THE SIX PLANS (written before any of it was built, and put right afterward where the building changed them. What each fort does, and how it is beaten, is in the comment above it):
   t7  Tin Can Station 7, Airlock. IDEA: when the window goes, the air takes everybody with it who has an open way to the window, and nobody else. JOKE: SHUT THE DOOR BEFORE OPENING SPACE.
       ROUND 2: two doors on one button, never both open, and a crew that rolls downhill as far as the window sill. Last time's answer empties an empty airlock.
   r6  Sponge Reef 6, Glass-Bottom Boat. IDEA: a boat is a scale. Load one end and she tips and sheds it; load both ends at once and she stays level and goes down. JOKE: MAXIMUM LOAD 1 ANVIL.
       ROUND 2: she is not under the crane: a line holds her back against the current. Last time's answer drops both anvils in the sea. (The first plan, tourists sunbathing on the roof, fell to direct hits.)
   c13 Under the Couch 13, Overdue. IDEA: a pendulum goes higher if it is pushed in time, like a swing, and stops if it is pushed against. JOKE: LAST WOUND 1987.
       ROUND 2: the pendulum hangs in front of the crew like a curtain. Throwing in time with it (last time) hits it; now it has to be up and out of the way.
   b6  Marble Belt 6, Ball of Yarn. IDEA: pull the ball of yarn away and the scarf they are standing on comes undone, a stitch at a time. JOKE: DO NOT PULL.
       ROUND 2: they have pulled the scarf over their heads. Pulling it off only uncovers them. (The first plan, a knot and a second ball round the back, could not be reached by anything a person could aim.)
   m14 Lint Moon 14, Hover Patrol. IDEA: after every throw the patrol moves on one post, and whoever is knocked out drops his rock where he is. JOKE: THIS AREA IS PATROLLED, ONE POST A THROW.
       ROUND 2: a rock too big for the chimney, and its carrier the only one over anybody to begin with. Last time's answer stops the chimney up. (A boss who took two rocks made the first throw have to miss: neat, and nobody who was not counting could ever win it.)
   q3  Saturday Cartoons 3, Thin Air (it took the place of a5, Baggage Claim, which is under Ideas waiting in HANDOFF.md). IDEA: nothing falls until it notices, and whatever is fast enough never notices. JOKE: BRIDGE OUT.
       ROUND 2: that goes for bunnies too. Two balls, two gaps, two bunnies and nobody heavy: one of them has to run. */
(function (root, make) {
  if (typeof module === 'object' && module.exports) make(require('./levels.js'), require('./sim.js'));
  else make(root.Levels, root.Sim);
})(typeof globalThis !== 'undefined' ? globalThis : this, function (Levels) {
  'use strict';
  const { cos, sin, PI } = Math, rep = (n, f) => { for (let i = 0; i < n; i++) f(i); }, both = f => { f(-1); f(1); };
  const CLOCK = {
    /* BALL OF YARN. A scarf is knitted round the far side of a marble, three robots are standing on it, and the ball of yarn it came out of is in a basket that opens toward the slingshot. The yarn runs from the ball to the scarf: move the ball away by more than its slack and the scarf comes undone behind it, a stitch every quarter of a second, and they drop one after another.
       Round 1: Fluff for the lookout on this side, Tacky into the basket and a tap. Pushing the ball only gives it slack. A low throw swings right round the back and finds the sock. Round 2: the scarf is on the near side and they are under it, shut in by its hem. Nothing gets through; Tacky pulls it off, and comes back through whoever she uncovered. The long way round the marble and in at the open top end works too. */
    b6: {
      tip: 'Do not pull it', q: 'fluff tacky fluff', tough: 1, star: ['shots', 2], pom: [6000, 10000], hints: ['The scarf they’re standing on came out of that ball of yarn. Like anal beads.', 'Pushing the ball only gives it slack. It has to be yanked. Sticky sticks to whatever she hits, and a tap yanks her back.', 'Fluffer at the one on this side. Then Sticky into the basket, and tap.'], lines: [['the lookout, then pull', 'fluff:8', 'tacky:33:s.2'], ['pushing it: does not work', 'fluff:31', 'tacky:8:-', 'fluff:31']], planets: [{ x: 16.2, y: 4.4, r: 2.2, pull: 30, reach: 7.2, style: 'marble' }],
      two: { q: 'fluff tacky fluff fluff', tough: 1, star: ['shots', 3], pom: [4500, 8500], tip: 'They pulled it over their heads. Kinky', hints: ['Nobody gets hit through the scarf. It’s a full-body condom.', 'It’s the same scarf, and it came out of the same ball of yarn.', 'Sticky into the basket, and tap. Once the scarf comes off, nail whoever is left.'], lines: [['knock, pull the roof off, then the last one', 'fluff:8', 'tacky:31.5:s.2', 'fluff:6'], ['the long way round, in at the open end', 'fluff:-8', 'tacky:31.5:s.2', 'fluff:6']] },
      build(b, two) {
        const W = (x, y, w, h, a = 0) => b.float('wicker', x, y, w, a, h), bx = 12.6, by = 8.6, t = Math.atan2(2.62 - by, 2.7 - bx);
        /* round 1: they are standing on it. Round 2: they have pulled it over their heads */
        if (!two) { b.scarf('S', 0, 15, 115, 12, 1.9); for (const d of [36, 62, 98]) b.on(0, d, () => b.bot('mini', 0, 2.0)); b.on(0, -95, () => b.bot('mini', 0, 0)); }
        else { b.scarf('S', 0, -22, -122, 12, 1.9, { hem: 1 }); for (const d of [-45, -72, -100]) b.on(0, d, () => b.bot('mini', 0, 0)); }
        /* a knitting basket, open toward the slingshot, and the ball of yarn in it */
        b.tilt(bx, by, t, () => { W(bx - .68, by, .2, 1.56); both(e => W(bx - .2, by + e * .68, 1.16, .2)); }); b.clew(bx, by + .55, 'S', 0); b.placard('DO NOT PULL IT', 10.2, 9, 2, .6);
        if (!two) b.sock(19, .6);
      }
    },
    /* HOVER PATROL. Four posts and three hovering robots, each with a rock on a rope. As the next bunny hops up, they all move on one post. Whoever is knocked out drops his rock where he is; a rock goes down the chimney of the bunker and a bunny does not. Post 2 is over the chimney, post 3 over the one outside.
       Round 1: the one over the far post first, then twice whoever has come over the chimney (one rock is enough for the boss). The nearest one first wastes a rock and the round with it. Round 2: one of the rocks is too big for the chimney, and at the start its carrier is the only one over anybody. Knock him out there and the chimney is stopped up for good. The nearest one first (his rock is not needed), or a throw that hits nothing at all, moves the big rock on over the one outside. */
    m14: {
      settle: 0, tip: 'They move on after every throw. Like your ex', q: 'fluff fluff fluff fluff', tough: .8, star: ['shots', 3], pom: [14000, 18000], hints: ['After each throw the patrol moves on one post. Knock one out and he drops his rock right where he is.', 'A rock down the chimney is the only way into that bunker. The far post is right over the other one.', 'The one on the far side first. Then, each time, whoever is hanging over the chimney.'],
      lines: [['each as he comes over somebody', 'fluff:31', 'fluff:25:-:1:2.5', 'fluff:25:-:1:2.5'], ['the nearest one first: does not work', 'fluff:15', 'fluff:38:-:1:2.5', 'fluff:25:-:1:2.5', 'fluff:25:-:1:2.5']],
      two: { q: 'fluff fluff fluff fluff', tough: .8, star: ['shots', 3], pom: [14000, 18000], tip: 'The big one won’t fit. She said so', hints: ['The big rock would plug the chimney for good. Too big for that hole.', 'Only one of them is over somebody, and he’s the one to leave alone. A throw at anything else still moves them all on one post.', 'The nearest one first. Then the big one, over the far post. Then the last one, over the chimney.'], lines: [['the one with nothing under him, then the big one, then the chimney', 'fluff:12', 'fluff:32:-:1:2.5', 'fluff:25:-:1:2.5'], ['whoever is over somebody, like last time: does not work', 'fluff:21', 'fluff:38:-:1:2.5', 'fluff:31:-:1:2.5', 'fluff:12:-:1:2.5', 'fluff:25:-:1:2.5']] },
      build(b, two) {
        const M = (...p) => b.hill('moon', p, null, {}), X = 15.2, P = [[10.6, 3.8], [X, 5.6], [19.2, 7.2], [12.2, 9.2]];
        /* the bunker: a funnel, a chute that a small rock goes down and a bunny does not, and somebody at the bottom of it */
        M([13.3, 0], [13.3, 3.3], [13.7, 3.3], [X - .41, 2.4], [X - .41, 1.6], [13.75, 1.6], [13.75, 0]); M([17.1, 0], [17.1, 3.3], [16.7, 3.3], [X + .41, 2.4], [X + .41, 1.6], [16.65, 1.6], [16.65, 0]);
        b.bot('max', X, 0, { hpk: .5 }); b.bot('sweeper', 19.2, 0); b.placard(['THIS HOLE IS PATROLLED', 'ONE POST A THROW'], 8.3, 0, 2.5, 1.9, { b: .82 });
        b.patrol(P, two ? [[1, .62], [0, .36], [3, .36]] : [[0, .36], [2, .36], [3, .36]], { heavy: 4 });
      }
    },
    /* THIN AIR. Three ledges and two gaps in a cartoon. A ball on the first ledge; whatever leaves a ledge fast keeps going, and whatever leaves it slowly stops, looks down and drops.
       Round 1: Fluff high over everything for the one on the far ledge, then Clod low into the ball: it crosses the first gap, clears the pillar and its sentry, and lands on the boss in the second. A gentle push drops the ball in the first gap, where there is nobody; Clod can still go himself. Round 2: a ball for each gap and nobody heavy. Fluff along the first ledge pushes the first ball in, runs on across thin air and nudges the second. Zip takes the far side. The secret: Fluff at 17 degrees with a hop .8 of a second later does all three by herself, about one try in four. */
    q3: {
      settle: 0, tip: 'Don’t look down. Shrinkage', q: 'fluff clod fluff', tough: 1, star: ['shots', 2], pom: [6500, 10500], hints: ['In a cartoon nothing falls until it notices there’s nothing underneath. Whatever goes fast enough never notices. Like a streaker.', 'Push the ball gently and it stops over the first gap and looks down. It has to make it to the second. Don’t be gentle.', 'Fluffer high, over everything, to the far side. Then Chode, low and hard, into the ball.'],
      lines: [['over their heads first, then the ball, hard', 'fluff:25', 'clod:17'], ['without the ball: Clod goes himself', 'fluff:16', 'clod:17', 'fluff:25'], ['Clod half asleep: does not work', 'fluff:25', 'clod:17:-:.45', 'fluff:16']],
      two: { q: 'fluff zip', tough: 1, star: ['shots', 2], pom: [5000, 6500], tip: 'Run like your pants are down', hints: ['That goes for bunnies too. Don’t look at your own junk.', 'A ball for each gap, and nobody heavy to push them. Fluffer doesn’t have to stop at one ball.', 'Fluffer low, along the top of the first ledge. Then Shocker over everything to the far side.'], lines: [['one bunny, two jobs', 'fluff:16', 'zip:23.5:x12'], ['both over the top: does not work', 'fluff:25', 'zip:23.5:x12']] },
      build(b, two) {
        const H = 2.8, A = [8.6, 12], B = [13.5, 14.9], C = [16.8, 20.2], mesa = ([l, r], y = 0, h = H) => b.prop('mesa', (l + r) / 2, y, r - l, h);
        mesa(A); mesa(B); mesa(C); mesa([11.5, 17.3], 5.5, .7);
        b.put('bowling', 9.7, H, { with: { aim: 2 } }); if (two) b.put('bowling', 14.2, H);
        b.bot('sweeper', 15.85, 0, { hpk: 5 }); b.bot('mini', two ? 12.75 : 14.3, two ? 0 : H); b.bot('sweeper', 18.8, H);
        b.placard('BALLS OUT', 11.2, H, 1.3, 1.25, { b: .5 }); b.sock(15.85, 3.3);
      }
    },
    /* GLASS-BOTTOM BOAT. Tourists shut in the cabin of a boat, a wet deck at either end of her, an anvil hanging over each deck, and a diver under each anvil.
       Round 1: one throw through both ropes. Both anvils land together, she stays level and goes down with all hands, on top of the divers. One anvil alone tips her, slides off the wet deck and gets one diver. Round 2: she is upstream, held by a line from the end of the crane. A low throw cuts it, the current brings her under the anvils and against the pillar, and then it is last time's throw. Last time's throw first puts both anvils in the sea. */
    r6: {
      tip: 'Maximum load: one anvil. She can’t take two', q: 'fluff fluff fluff', tough: 1, star: ['shots', 1], pom: [15500, 19500], hints: ['The tourists are shut in the cabin, high and dry. A boat only goes down if she’s loaded evenly at both ends.', 'One anvil on one end and she bucks it straight off. They have to land together. Spit roast.', 'One throw, high enough to go through both ropes. Double penetration.'],
      lines: [['one throw through both ropes', 'fluff:31'], ['one rope, and then the other: does not work', 'fluff:40:-:.78', 'fluff:31:-:1:7', 'fluff:31:-:1:2']],
      two: { q: 'fluff fluff fluff', tough: 1, star: ['shots', 2], pom: [11500, 15500], tip: 'She’s not under you yet', hints: ['The line from the end of the crane is all that’s holding her back.', 'Cut the ropes now and the anvils land in the sea. Let her go first, and wait for her to come.', 'A low throw through the line. Wait until she has stopped under the crane. Then one throw through both ropes.'], lines: [['let her go, wait for her, then both ropes', 'fluff:15', 'fluff:33:-:1:4.5'], ['both ropes first, like last time: does not work', 'fluff:33', 'fluff:15:-:1:2', 'fluff:33:-:1:4']], water: { y: 1.9, flow: 1.1 } },
      build(b, two) {
        const X = 15, S = two ? 10.2 : X, tall = 1.3, d = b.steamer(S, { h: 1.3, heavy: 3.2, tall, wet: .05 }), T = 7.1, L = two ? 4.4 : X - 3.6, P = two ? 3.3 : 4.6;
        b.bot('mini', S - 1.05, d, { hpk: 2.5 }); b.bot('sweeper', S + .1, d, { hpk: 2.5 }); b.bot('mini', S + 1.1, d, { hpk: 2.5 });
        /* the crane: a pillar of reef on the far side, and an arm out over the water with a weight on a rope for each end of her */
        b.hill('reef', [[X + P + .7, 0], [X + P + .9, T + .5], [L, T + .5], [L, T], [X + P + .1, T], [X + P, 0]], null, {});
        both(e => { b.hang('anvil', X + e * 2.47, d + (two ? 1.75 : .8), T, { two: false, heavy: 1.3 }); b.bot('diver', X + e * 1.9, 0); });
        b.placard(['MAXIMUM LOAD', '1 ANVIL'], X, T - .98, 2.1, .9);
        if (two) b.rope(0, [-3.1, 1.1], [L + .4, T]);                // the line that holds her back against the current
      }
    },
    /* OVERDUE. The pendulum of a long-case clock, and robots on brackets just outside its swing, at 19, 33 and 42 degrees. Nothing but the weight can reach them.
       Round 1: one Fluff gets it to 22 degrees. Another as it starts away again, 41. Clod the same way, past 60. (Clod alone makes 36, and Clod after one Fluff 39: neither reaches the top bracket.) Anything thrown as the weight comes toward the slingshot takes the swing out of it. Round 2: they are on a plinth behind it, and it hangs in the way like a curtain. Wind it up with Fluff and Clod, then throw as it passes the bottom on its way out: by the time she gets there it is up at the far end and she goes under it. */
    c13: {
      settle: 0, tip: 'Last wound up in 1987. Still swinging', q: 'fluff fluff clod fluff', tough: 1, star: ['shots', 3], pom: [4500, 8500], hints: ['A pendulum is a swinging dick. One push doesn’t get it far.', 'Push again as it swings away and it goes higher. Push as it comes at you and it stops. Rhythm, you virgin.', 'Fluffer at the weight. Let it swing out and back, and throw again when it’s as close as it comes. Then Chode, the same way.'],
      lines: [['a push, another in time with it, and a big one', 'fluff:12', 'fluff:12:-:1:2.8', 'clod:12:-:1:2.1'], ['pushing as it comes toward you: does not work', 'fluff:12', 'fluff:12:-:1:.5', 'clod:12:-:1:.5', 'fluff:12:-:1:.5']],
      two: { q: 'fluff clod fluff fluff', tough: 1, star: ['shots', 3], pom: [5500, 9500], tip: 'Somebody’s taking cover behind it', hints: ['Nothing gets past the pendulum while it just hangs there.', 'Get it swinging high, like before. There’s room to slip by while it’s up at the far end.', 'Fluffer, then Chode when it’s as close as it comes. Then throw as it passes the bottom on its way out, a little higher than before.'], lines: [['wind it up, then go when it has gone', 'fluff:12', 'clod:12:-:1:2.6', 'fluff:15:-:1:4'], ['in time with it, like last time: does not work', 'fluff:12', 'clod:12:-:1:2.6', 'fluff:12:-:1:2.8', 'fluff:12:-:1:2.8']] },
      build(b, two) {
        const px = 15, py = 8.6, l = 7.35, R = l - .75, oak = (...p) => b.hill('oak', p, null, {}), at = d => [px + R * sin(d * PI / 180), py - R * cos(d * PI / 180)], env = x => py - Math.sqrt((l + .03) * (l + .03) - (x - px) * (x - px));
        /* the case: a beam for the pendulum to hang from, a roof, and a back wall on the far side */
        oak([px - 1.4, py + .25], [px - 1.4, py + .7], [24.4, py + .7], [24.4, 0], [24, 0], [24, py + .25]);
        b.pendulum(px, py, l); b.placard(['WELL HUNG', 'SINCE 1987'], 22.3, 7, 1.9, .95);
        /* a station: a bracket just outside the swing, where the disc gets to at d degrees, and somebody standing on it who is in the way */
        const station = (d, who, off = .45, len = .7) => { const r = d * PI / 180, e = d < 0 ? -1 : 1, x = px + (l + .12) * sin(r), y = py - (l + .12) * cos(r); oak([x, y - .28], [x, y], [x + e * len, y], [x + e * len, y - .28]); b.bot(who, x + e * off, y); };
        if (!two) {
          station(19, 'mini'); station(33, 'mini'); station(42, 'mini', .3);
        } else { oak([16.1, 0], [16.1, 1], [24, 1], [24, 0]); b.bot('mini', 18.4, 1); b.bot('sweeper', 20.2, 1); b.bot('mini', 22, 1); }
      }
    },
    /* AIRLOCK. A sealed room with a door that a red button outside works, and a window at the far end of the station. When the window breaks, the air takes whoever has an open way to it: a shut door between is shelter.
       Round 1: the button, then over the roof into the window. The window first takes only the doorman. The secret: one Fluff, thrown almost flat (2 to 3.5 degrees) and tapped half a second later, goes through the button and hops the roof into the window by herself. About one try in four. Round 2: two doors on the one button, never both open, three robots that roll downhill, and a sill under the window that stops them rolling out. Button (they roll into the lock), button (it shuts behind them and they roll on), window. */
    t7: {
      settle: 0, tip: 'Mind the draft. It sucks', q: 'fluff fluff fluff', tough: 1.4, star: ['shots', 2], pom: [10600, 14600],
      hints: ['When a window goes, the air goes, and it sucks off everybody it can reach.', 'They’re shut in. The red button outside works the door.', 'One along the floor into the red button. Then one over the roof into the window.'],
      lines: [['the door, then the window', 'fluff:1', 'fluff:23.5'], ['the window first, and then dawdle: does not work', 'fluff:23.5', 'fluff:1:-:1:3.5', 'fluff:23.5:-:1:1']],
      two: { q: 'fluff fluff fluff fluff', tough: 1.4, star: ['shots', 3], pom: [7600, 11600], tip: 'One door at a time. Front, then back', hints: ['Two doors on one button, and never both open. This crew rolls downhill, like shit.', 'They have to be in the last room when the window goes. The sill stops them rolling out on their own.', 'The button. Wait for them to roll in. The button again, and wait. Then the window.'], lines: [['in, shut the door behind them, out', 'fluff:1', 'fluff:1:-:1:2.5', 'fluff:22.5:-:1:2.5'], ['the door and the window, like last time: does not work', 'fluff:1', 'fluff:22.5:-:1:3', 'fluff:1:-:1:3.5', 'fluff:22.5:-:1:3'], ['the window first of all: does not work', 'fluff:22.5', 'fluff:1:-:1:3.5', 'fluff:1:-:1:3', 'fluff:1:-:1:3']] },
      build(b, two) {
        const T = (...p) => b.hill('tin', p, null, {}), W = 21.1, t = .3;
        if (!two) {
          const L = 11.4, D = 17, R = 2.6;
          T([L, 0], [L, R], [D + t, R], [D + t, 1.7], [D, 1.7], [D, R - t], [L + t, R - t], [L + t, 0]);
          b.slider(D + t / 2, 0, t, 1.7, 'A'); b.plunger(L - .8, 1.9, 'A'); b.placard(['AIRLOCK', 'SHUT THE DOOR BEFORE YOU BLOW'], 13.4, R, 3, .95);
          b.window(W, .1, 3.5, { strong: 2.2 }); b.prop('bulkhead', W, 3.6, .5, 4.1);
          b.bot('max', 12.6, 0); b.bot('sweeper', 14.4, 0); b.bot('mini', 15.8, 0); b.bot('sweeper', 19.4, 0);
        } else {
          const L = 9.5, A = 13.1, B = 18, R = 3.4, r = 2.6, S = W - .9, f = x => x > B + t ? (S - x) * .04 : (S - B - t) * .04 + (B + t - x) * .07;
          /* the floor runs downhill as far as the sill under the window */
          T([L, 0], [L, R], [A + t, R], [A + t, r], [B + t, r], [B + t, r - t], [A + t, r - t], [A, r - t], [A, R - t], [L + t, R - t], [L + t, f(L + t)], [B + t, f(B + t)], [S, 0], [S, .38], [W - .15, .38], [W - .15, 0]);
          b.slider(A + t / 2, f(A + t), t, r - t - f(A + t) + .03, 'A'); b.slider(B + t / 2, f(B + t), t, r - t - f(B + t) + .03, 'A', { open: 1 }); b.plunger(L - .8, 1.9, 'A'); b.placard(['CREW QUARTERS', 'ONE HOLE AT A TIME'], 11.3, R, 2.6, .95);
          b.window(W, .1, 3.5, { strong: 2.2 }); b.prop('bulkhead', W, 3.6, .5, 4.1);
          for (const x of [12.6, 11.63, 10.66]) b.bot('sudsy', x, f(x) + .01, { hpk: 5 }); b.bot('mini', W - .55, .38);
        }
      }
    }
  };
  Levels.batch(10, CLOCK);          // 10: the GAME these came with. The next batch is 11
  return Levels;
});
