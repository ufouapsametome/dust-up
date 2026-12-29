/* Dust-Up: clockwork, batch 4, the last one. Six more of the dullest forts, taken apart and put together again as machines. Laid out like clock1.js: both rounds of each side by side, and everything about a fort written beside it.
   THE SIX PLANS (written before any of it was built, and brought up to date afterwards):
   c5  Under the Couch 3, Domino Effect. IDEA: the dominoes ring a bell, the bell wakes the cat, and the cat takes one swipe through the cat flap. JOKE: DO NOT WAKE.
       WAY: unlock the flap, then the dominoes. ALSO: start the dominoes and beat them to the lock. WORSE: the dominoes first, and she bumps her nose on a locked flap and goes back to sleep.
       ROUND 2: there is a tin mouse on the roof, and it is hers. She goes where the mouse is, so put the mouse where the robots are.
   k7  The Kitchen Floor 7, Glassware. IDEA: people in glass houses. Their own peach stone flies round and round in there for as long as the glass holds. JOKE: SHATTERPROOF, FROM THE INSIDE.
       WAY: do not touch the glass. Cut the string of their slingshot. WORSE: break a pane, and the stone goes out through the hole.
       ROUND 2: there is a window open already. Shut it first: another string holds up the blind.
   m6  The Lint Moon 4, Hover Cover. IDEA: two removal men carry a slab with rocks on it. Whoever goes first, everything slides off on his side, and the slab comes down when both have gone. JOKE: CAREFUL SINCE TUESDAY.
       WAY: the one over the crater first, then the other. ALSO: rock the slab. WORSE: the other way round, and the rocks roll off where nobody is.
       ROUND 2: three men and two slabs. The one in the middle holds an end of each: leave him until last.
   p6  Planet Sock 5, Milk Bar. IDEA: a bubble lifts whatever it closes around, and lets go of it where it pops. JOKE: NO BLOWING BUBBLES.
       WAY: they are safe in their glasses. Through the sock and onto the pump, and pop them while they are up. WORSE: knock the glasses off the pipe, with the robots in them.
       ROUND 2: they have got out of the glasses and behind the counter. What goes up now is a cherry, and it comes out over their heads: wait for it.
   o16 The Patio 16, Weed Whackers. IDEA: a mower cannot leave a weed alone. Plant one, and he comes for it, whatever is in the way. JOKE: NO WEED TOO FAR.
       WAY: a weed beyond the far end of the lawn: he mows through his friends and off the edge. WORSE: knock the mower out. He was working for you.
       ROUND 2: two of them, and no edge. A weed exactly between them.
   i3  The Shopping List 3, Polly Wants a Robot. IDEA: a needle in a case points at Polly for as long as she pulls, and turns the short way round. JOKE: SOUVENIR OF THE NORTH POLE.
       WAY: low on the near side, then low on the far side: the needle sweeps the bottom. WORSE: over the top, where a pea is waiting to drop in its way.
       ROUND 2: this needle has two ends, and the peas are lower down. Keep Polly high, and the other end does the sweeping. */
(function (root, make) {
  if (typeof module === 'object' && module.exports) make(require('./levels.js'), require('./sim.js'));
  else make(root.Levels, root.Sim);
})(typeof globalThis !== 'undefined' ? globalThis : this, function (Levels) {
  'use strict';
  const { cos, sin, PI } = Math, rep = (n, f) => { for (let i = 0; i < n; i++) f(i); }, both = f => { f(-1); f(1); };
  const CLOCK = {
    /* DOMINO EFFECT. Nobody can reach the corridor, and a second floor keeps everybody off all but the first four dominoes. The bell wakes the cat; three quarters of a second later she takes one swipe along the corridor. If the flap is locked she bumps her nose and goes back to sleep, and there are no dominoes left to try it with again.
       The secret: one bunny can do both, because the dominoes take their time. Fluff at 20 knocks the first one over and with a hop at .8 goes on to the lock, or she takes the lock first (27) and hops back at 1.7. In Round 2 it is 26 with a hop at 1.4, and it wants some luck.
       In Round 2 the roof slopes toward the hole, so the mouse gets there wherever it was pushed to begin with. If it takes the slow way, wait for it. */
    c5: {
      settle: 0, q: 'fluff fluff fluff', tough: 1, star: ['shots', 2], pom: [5500, 9500], tip: 'Let sleeping pussy lie',
      hints: ['Nobody gets into that corridor. But a pussy lives at the end of it.', 'The dominoes ring the bell, and the bell wakes the pussy. Look at her flap, though.', 'Unlock her flap first, up on the roof. Then push the first domino.'],
      lines: [['the lock, then the dominoes', 'fluff:31', 'fluff:22'], ['start the dominoes and beat them to the lock', 'fluff:21', 'fluff:31'], ['the dominoes first, and too slow: she bumps her nose', 'fluff:21', 'fluff:31:-:1:5']],
      two: { q: 'fluff fluff fluff fluff', tough: 1, star: ['shots', 2], pom: [9500, 13500], hints: ['She couldn’t give a shit about robots.', 'This pussy goes wherever her toy is.', 'Push her toy mouse along the roof until it drops into the corridor. Then the dominoes.'], lines: [['the mouse, then the dominoes', 'fluff:30', 'fluff:22:-:1:2'], ['the dominoes first: she takes the mouse off the roof, and that is that', 'fluff:22', 'fluff:30:-:1:5', 'fluff:22']] },
      build(b, two) {
        const A = 9.4, S = 1, U = .4, D = 2.1, L = 14.3, X = 21.2, C = 4, R = C + .3, E = two ? X - .84 : X, W = 3.4, H = 6.3, l = two ? .07 : 0;
        b.cat(X, two ? [[l * 7, 1.6 - l * 7, 6.6, l], [R, 1.3, 7]] : [[0, 1.7, 6.7]], { w: W, h: H, by: 'M' });
        /* stairs, and the lane under the landing. A second floor over the landing keeps everybody off the dominoes but the first few */
        const st = [[A, 0]]; rep(4, i => st.push([A + i * S, D + (3 - i) * U], [A + i * S + S, D + (3 - i) * U])); b.land('oak', [...st.slice(0, -1), [E, D], [E, D - .33], [L, D - .33], [L, 0]]);
        b.land('oak', two ? [[14.2, C], [14.2, R + .5], [14.45, R + .5], [14.45, R + .2], [17.7, R + .08], [18.7, R + .08], [E, R], [E, D], [E - .16, D], [E - .16, C]] : [[14.2, C], [14.2, R + .34], [14.45, R + .34], [14.45, R], [X, R], [X, C]]);
        if (two) { b.land('oak', [[L, 0], [X, l * 7], [X, 0]]); b.land('oak', [[X, D - .33], [X + .3, D - .33], [X + .3, R], [X, R]]); b.land('oak', [[X, R + 1.3], [X, H], [X + W, H], [X + W, 0], [X + W - .3, 0], [X + W - .3, H - .3], [X + .3, H - .3], [X + .3, R + 1.3]]); }
        else b.land('oak', [[X, D - .33], [X, H], [X + W, H], [X + W, 0], [X + W - .3, 0], [X + W - .3, H - .3], [X + .3, H - .3], [X + .3, D - .33]]);
        let h = 1.3, m = 1.5; const dom = (x, y) => { b.put('domino', x, y, { w: .1 + h * .12, h, heavy: m, strong: 9 }); };
        rep(4, i => dom(A + i * S + .55, D + (3 - i) * U)); let x = A + 3 * S + .55; while (x + .62 * h < E - 1.15) { h *= 1.025; m *= 1.1; x += .62 * h; dom(x, D); }
        b.bell(E - .62, D + .62, 'M', .8);
        const f = x => l * (x - L); b.bot('mini', 16, f(16)); b.bot('sweeper', 17.6, f(17.6)); b.bot('mini', 19.2, f(19.2));
        if (two) { b.placard('HERS', 16.5, R + .1, 1.2, 1.1, { b: .52 }); b.put('toymouse', 18.2, R + .08); } else b.catlock(20.2, R + .55);
        b.placard(two ? ['PUSSY ASLEEP', 'AGAIN'] : 'PUSSY ASLEEP', 11.7, .5, 3.1, 1);
      }
    },
    /* GLASSWARE. The stone goes round for nine seconds, always at the same speed, and whoever it touches is out. For as long as the glass holds it takes the same way every time, and that way gets everybody. But once it has been round for 1.3 seconds it finds the first hole there is. Glass goes at the touch of a bunny, and a knock on a joint takes the pane beside it. 32 to 44 degrees clears the roof and still cuts the string.
       The secret, Round 2: both strings with one bunny, so that the blind is down before the stone has found the window. 40 degrees without a hop, or 37 with one at 1.1, or 43 with one at 1.5. */
    k7: {
      settle: 0, q: 'fluff fluff fluff fluff', tough: 1, star: ['spareMat', 'glass'], pom: [12000, 16000], tip: 'People in glass houses should wear pants',
      hints: ['It really is shatterproof, from the inside. Like a good condom.', 'Break a pane, and their own peach stone shoots out through the hole.', 'Fly over the roof and cut the string on the way. Do not touch the glass.'],
      lines: [['cut the string, and touch nothing else', 'fluff:35'], ['through the glass: does not work', 'fluff:12', 'fluff:35', 'fluff:12']],
      two: { q: 'fluff fluff fluff fluff', tough: 1, star: ['shots', 2], pom: [12000, 16000], hints: ['Somebody left a window open. Probably the farting.', 'There are two strings. One of them holds up the blind.', 'Cut the high string on the right first, and the blind comes down. Then the other one.'], lines: [['shut the window, then cut the string', 'fluff:50', 'fluff:35:-:1:2'], ['the string first: does not work', 'fluff:35', 'fluff:50:-:1:9', 'fluff:35']] },
      build(b, two) {
        const A = 12.2, B = 19.6, H = 4.3, M = 2.66; b.placard(['SHATTERPROOF', two ? 'NOW WITH LESS FART' : 'FROM THE INSIDE'], 8.2, 0, 3.1, 1.9, { b: 1.02 });
        b.glazed([[A, .15], [A, M], [A, H], [14.67, H], [17.13, H], [B, H], ...(two ? [] : [[B, M]])]);
        if (two) { b.glazed([[B, M], [B, .15]]); b.rollo(B, M + .15, H - .15, 6.7, 9.2); } else b.glazed([[B, M], [B, .15]]);
        b.pit(12.95, 1, 40, A - .06, H, 10.9, 7.7);
        const y = 2.1; b.ledge('nail', 16, y, 2.2, .16); b.solid(); b.bot('mini', 15.4, y); b.bot('mini', 16.6, y);
        b.bot('sweeper', 15.4, 0); b.bot('sweeper', 18, 0);
      }
    },
    /* HOVER COVER. Whoever is knocked out lets go, and the one who is left lets the free end down slowly: everything on the slab rolls off on the side of the one who has gone. With nobody left it simply drops. The neck of a crater is wide enough for a rock and too narrow for a bunny. What they hold is a chain, so nobody can cut it. Clod reaches the far man at 37 to 41 and the near one at 28 to 35; in Round 2 it is 31, 37 and 41 to 44 from left to right.
       Another way, and the slogan means it: a bump against the near end (Clod at 21) sets the slab rocking, and if it is left alone for ten seconds the rocks walk off the far end by themselves, into the crater, with both men still up there. In Round 2 from left to right works about two times in three. */
    m6: {
      settle: 0, q: 'clod clod clod clod', tough: 1, star: ['shots', 2], pom: [14500, 18500], tip: 'You get your rocks off, we roll',
      hints: ['Whoever lets go first gets the whole load on his side.', 'The boulders belong in the hole. The slab belongs on the big bastard.', 'The far one first, over the head of the near one. Then the near one.'],
      lines: [['the far one first, over the top, then the near one', 'clod:39', 'clod:31:-:1:5'], ['rock the slab and wait, and the rocks roll off by themselves. Then the far one and the near one', 'clod:22', 'clod:39:-:1:13', 'clod:31:-:1:4'], ['the near one first: does not work', 'clod:31', 'clod:39:-:1:5', 'clod:39:-:1:2', 'clod:39:-:1:2']],
      two: { q: 'clod clod clod clod', tough: 1, star: ['shots', 3], pom: [14500, 18500], hints: ['The one in the middle is holding an end of each. Lucky Pierre.', 'Two craters, so the boulders have to roll outward, both ways.', 'The two at the ends first, in any order. The one in the middle last.'], lines: [['the outer two, then the middle one', 'clod:31', 'clod:41:-:1:4', 'clod:37:-:1:4'], ['from the far one to the near one: does not work', 'clod:41', 'clod:37:-:1:5', 'clod:31:-:1:5', 'clod:31:-:1:2']] },
      build(b, two) {
        const M = (...p) => b.hill('moon', p, null, {}); b.placard([two ? 'HARD & SON & SON' : 'HARD & SON', two ? 'STILL HARD' : 'ERECTIONS SINCE TUESDAY'], 5.95, 0, 3.5, 2, { b: 1.15 });
        if (!two) {
          const P = 1.5, C = 18.2, n = .43, y = b.movers([[11.4, 6.2], [17.6, 8.8]], 5.2, { hpk: .7 }), rock = x => b.put('boulder', x, y, { w: .78, h: .78, heavy: 3, strong: 9 });
          rock(14.6); rock(15.5);
          /* high ground, and a hole in it with a neck that a rock goes through and a bunny does not. The far rim stops whatever comes rolling */
          M([8.6, 0], [9.3, P], [C - .95, P], [C - n, P - .22], [C - n, P - .45], [C - .7, P - .6], [C - .7, 0]); M([C + 3.4, 0], [C + 3.1, 3.6], [C + 2.7, 5.2], [C + 2, 5.4], [C + 1.6, 4.9], [C + 1.35, 3.1], [C + .9, P + .7], [C + n, P - .22], [C + n, P - .45], [C + .7, P - .6], [C + .7, 0]);
          b.bot('mini', C, 0);
          b.bot('max', 12.4, P);
        } else {
          const P = 1.3, n = .43, X = [10.9, 15.2, 19.5], y = b.movers([[X[0], 6], [X[1], 8.1], [X[2], 9.5]], 4.7, { hpk: .7 }), rock = x => b.put('boulder', x, y, { w: .78, h: .78, heavy: 3, strong: 9 }), A = 11, B = 19.4;
          rock(12.7); rock(17.7);
          M([A - 3, 0], [A - 2.3, P - .1], [A - 1.05, P + 1.15], [A - .8, P + .75], [A - n, P - .22], [A - n, P - .45], [A - .7, P - .6], [A - .7, 0]); M([A + .7, 0], [A + .7, P - .6], [A + n, P - .45], [A + n, P - .22], [A + .95, P], [B - .95, P], [B - n, P - .22], [B - n, P - .45], [B - .7, P - .6], [B - .7, 0]); M([B + 3.4, 0], [B + 3.1, 3.4], [B + 2.7, 4.9], [B + 2, 5.1], [B + 1.6, 4.6], [B + 1.35, 2.9], [B + .9, P + .7], [B + n, P - .22], [B + n, P - .45], [B + .7, P - .6], [B + .7, 0]);
          b.bot('mini', A, 0); b.bot('mini', B, 0); b.bot('max', X[1], P, { hpk: .65 });
        }
      }
    },
    /* MILK BAR. In a glass nothing can hurt them, whether it is standing or lying on the floor. The pump sends up a bubble in every glass that is still on its pipe. They go up, stay for four and a half seconds and come down again, so there is time to aim, and the pump works as often as you like. 24 to 28 degrees goes through all three bubbles. Hit the glasses first, and they slide off the pipe with the robots in them.
       Round 2: a bubble goes into the sock over its glass and comes out of the other sock of the same color. Popped too soon, the cherry drops back into the glass and nothing is lost. Left alone, it is set down gently on somebody's head, and that cherry is gone.
       The secret, Round 2, needs no cherry at all: 11 degrees, off the rim of the first glass, a hop at .8, and she comes over the counter at walking pace. About every second time. */
    p6: {
      settle: 0, q: 'fluff shimmer fluff shimmer', tough: 1, star: ['popped', 3], pom: [8500, 12500], tip: 'Do not blow. Bubbles, I mean',
      tunnels: [{ a: [9.9, 1.25, PI], b: [20.9, 3.5, -PI / 2], hue: 1 }],
      hints: ['In a glass that thick, nobody can lay a finger on them.', 'The pump is at the other end of the pipe, and the sock comes out right above it. Pump it.', 'Into the sock, and up they go in bubbles. Pop them before they come back down.'],
      lines: [['the pump, then pop them all', 'fluff:-3', 'shimmer:26:-:1:2.2'], ['straight at the glasses: does not work', 'fluff:12', 'shimmer:12', 'fluff:12', 'shimmer:12']],
      two: {
        q: 'fluff fluff fluff', tough: 1, star: ['popped', 2], pom: [4000, 8000], tunnels: [{ a: [11.8, 6.5, -PI / 2], b: [18, 4.9, -PI / 2], hue: 0 }, { a: [14.2, 6.5, -PI / 2], b: [20.6, 4.9, -PI / 2], hue: 1 }],
        hints: ['This time only the cherries are in the glasses.', 'A bubble drops its load wherever it’s popped.', 'Hit the pump, wait until the cherries hang over their heads, and pop them. Pop those cherries.'], lines: [['the pump, wait, then pop them over their heads', 'fluff:-8', 'fluff:26:-:1:3'], ['pop them at once: does not work', 'fluff:-8', 'fluff:26:-:1:.4', 'fluff:26:-:1:.4']]
      },
      build(b, two) {
        const T = 1;
        if (!two) {
          b.land('cream', [[11.2, 0], [11.2, T], [18.7, T], [18.7, 0]]); b.pump(20.9); b.aim(3);
          b.placard('NO BLOWING IN THE MILK', 14.95, .13, 5, .74); for (const x of [12.6, 14.9, 17.2]) b.shake(x, T, 'mini', [[0, 3.35]]);
        } else {
          b.land('cream', [[10.6, 0], [10.6, T], [15.4, T], [15.4, 0]]); b.pump(8.8); b.aim(3);
          b.placard('CHERRIES POPPED HERE', 13, .13, 3.8, .74); const y = T + .72; [[11.8, 18], [14.2, 20.6]].forEach(([x, u]) => { b.shake(x, T, 'cherry', [[0, 6.3 - y], [u - x, 4.7 - y, 1], [u - x, 3.7 - y]], { hold: 5, oneway: 1 }); });
          b.land('cream', [[16.1, 0], [16.1, 2.4], [16.5, 2.4], [16.5, 0]]); b.awning(16.5, 22.3, 6.15, [[16.7, 2.4], [22.1, 0]]); b.bot('mini', 18, 0); b.bot('sweeper', 20.6, 0);
        }
      }
    },
    /* WEED WHACKERS. Nothing interests a mower but a weed, and only one that grows no higher up than he is. The nearest one will do. He takes a moment to notice, and another to notice that it is gone, and in between he sees nothing at all: not his friends, not the edge, not the other mower. Turnip has to be tapped, or nothing grows.
       Round 1 also goes in two steps: a weed at the far end of the lawn (36, tapped at x 18.4) and then one beyond it. Round 2: anything within a unit of the exact middle will do. A weed under one of the outer gaps gets whoever stands there, but the mowers move, and then the middle has moved too: it is still under the gap in the middle, but only just. */
    o16: {
      settle: 0, q: 'turnip turnip turnip', tough: .9, star: ['mown', 3], pom: [8500, 12500], tip: 'No bush too small',
      hints: ['He’s harmless, as long as nothing grows. Like you in cold water.', 'Show him a weed and he takes the shortest way to it. Somebody is always in the way.', 'Plant one beyond the far end of the lawn. He won’t look where he’s going.'],
      lines: [['a weed beyond the far end', 'turnip:38:x20.8'], ['a weed at the far end, and then one beyond it', 'turnip:36:x18.4', 'turnip:38:x20.8:1:3'], ['knock the mower out: does not work', 'turnip:12', 'turnip:38:x20.8', 'turnip:38:x20.8']],
      two: { q: 'turnip turnip turnip', tough: 1.3, star: ['crashed'], pom: [9000, 13000], hints: ['They both want it, and they both want it first. Nobody likes sloppy seconds.', 'A weed that’s nearer to one of them only does half the job. Story of your life.', 'Dive into the gap in the middle, so both of them have the same distance to come.'], lines: [['a weed exactly between them', 'turnip:44:x15.6'], ['a weed too near to one of them: does not work', 'turnip:44:x12.5', 'turnip:44:x18.7'], ['too near, and then between where they are now', 'turnip:44:x12.5', 'turnip:44:x15.6:1:4']] },
      build(b, two) {
        if (!two) {
          const A = 9.4, E = 19.2, H = 2.3; b.land('lawn', [[A, 0], [A, H], [E, H], [E, 0]]); b.awning(11.8, 17.3, 4.9, [[12, H], [17.1, H]]); b.placard(['BUSH TRIMMING', 'NO BUSH TOO FAR'], 14.3, .55, 3.9, 1.2);
          b.keen(10.5, H); b.bot('mini', 13.4, H); b.bot('sweeper', 15.6, H); b.bot('mini', 18.2, H);
        } else {
          const A = 9.3, B = 22.7, H = 2.75, G = [12.9, 16, 19.1], g = .84; b.placard(['BUSH TRIMMING', 'TWICE AS HORNY'], 6.6, 0, 3, 1.8, { b: .98 });
          for (const [x, u] of [[A - .5, A], [B, B + .5]]) b.land('bark', [[x, 0], [x, H], [u, H], [u, 0]]); let x = A - .5; for (const q of [...G, B + .5 + g]) { b.awning(x, q - g, H + .2, q === G[0] ? [] : [[(x + q - g) / 2, 0]]); x = q + g; }
          b.keen(10.5, 0, 1, [A, B]); b.keen(21.5, 0, -1, [A, B]); b.bot('mini', 12.9, 0); b.bot('mini', 19.1, 0);
        }
      }
    },
    /* POLLY WANTS A ROBOT. Nothing gets into the case but a magnet's pull. The needle follows Polly for as long as she pulls, by the shorter way, and stays where she leaves it. So she has to pull low on this side first (needle down on the left), and then low on the far side: now the shorter way is along the bottom. Over the top the pea falls off its shelf and jams the hole at the bottom. The second Polly takes the robot at the gift shop along.
       Round 2: the peas are at the sides, so the needle must not go down there at all. High on this side and high beyond it, and it is the blue end that goes along the bottom, first one way and then the other. Two Pollys are enough for all three. */
    i3: {
      settle: 0, q: 'polly polly polly', tough: 1, star: ['shots', 2], pom: [6000, 10000], tip: 'Points at Cougar. Everything does',
      hints: ['It points at Cougar for as long as she pulls, and it swings the short way round.', 'Over the top there’s a pea waiting to jam it. It has to go round underneath. Under is better anyway.', 'Let Cougar pull low on this side. Then throw her over it, and let her pull low on the far side.'],
      lines: [['low on this side, then low on the far side', 'polly:-4:.5', 'polly:62:2.5'], ['the far side first: does not work', 'polly:62:2.5', 'polly:-4:.5', 'polly:62:2.5']],
      two: { q: 'polly polly fluff', tough: 1, star: ['shots', 2], pom: [6500, 10500], hints: ['This needle has two ends, and it swings both ways.', 'Down low, the peas get in the way.', 'Keep Cougar high, first on this side and then beyond it. The blue end sweeps the bottom.'], lines: [['high on this side, then high beyond it', 'polly:38:.75', 'polly:50:1.8'], ['low and low, like last time: does not work', 'polly:-4:.5', 'polly:62:2.5', 'fluff:59']] },
      build(b, two) {
        const X = 14.9, Y = 4.15, R = 3.1, at = d => [X + R * sin(d * PI / 180), Y - R * cos(d * PI / 180)], arc = (d0, d1, n = 12) => Array.from({ length: n + 1 }, (_, i) => at(d0 + (d1 - d0) * i / n));
        b.hill('door', [[X - 2.6, 0], [X - 2.2, .7], [X + 2.2, .7], [X + 2.6, 0]], null, {});
        const pea = (x, y, stop) => { b.ledge('nail', X + x, Y + y, .46, .2); if (stop) b.solid(); b.put('pea', X + x, Y + y, { w: .72, h: .72 }); };
        if (!two) {
          /* round from the hole at the bottom, up the far side, over the top and down the near side, where the seats are */
          b.compass(X, Y, R, 90, { tip: 2.72, floor: [[X + .5, Y - 3.27], [X + 1.26, Y - 3.27], [X + 1.26, Y - 2.84], ...arc(25, 180), ...arc(181, 310), [X - 1.35, Y - 2], [X - 1.35, Y - 2.79], [X - 1.1, Y - 2.9], [X + .5, Y - 2.9]] });
          b.cased(() => { b.bot('mini', X - .68, Y - 2.9, { hpk: 5 }); b.bot('mini', X + .16, Y - 2.9, { hpk: 5 }); b.bot('mini', X - 1.86, Y - 2, { hpk: 5 }); });
          pea(.95, 1.7);
        } else {
          b.compass(X, Y, R, 90, { tip: 2.72, tail: 1, t: 'NOW SWINGS BOTH WAYS', floor: [[X - .38, Y - 3.27], [X + .38, Y - 3.27], [X + .38, Y - 2.6], ...arc(33, 180), ...arc(181, 327), [X - .38, Y - 2.6]] });
          b.cased(() => both(e => b.bot('sweeper', X + e * 1.03, Y - 2.6, { hpk: 5 })));
          both(e => pea(e * 1.9, .4, 1));
        }
        b.bot('mini', X + 6.7, 0); b.placard(['SEX', 'SHOP'], X + 8, 0, 1.5, 2, { b: 1 }); b.aim(3, [-1, -.5]);
      }
    }
  };
  Levels.batch(12, CLOCK);          // 12: the GAME these came with. 13 is tweak1.js
  return Levels;
});
