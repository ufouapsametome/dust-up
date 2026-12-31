/* Dust-Up: Total Rectall, levels 11 to 20 of every place, both rounds of each side by side, written the way rectall_levels2.js does it. */
(function (root, make) {
  if (typeof module === 'object' && module.exports) { require('./rectall3_rules.js'); make(require('./levels.js'), require('./sim.js')); }
  else make(root.Levels, root.Sim);
})(typeof globalThis !== 'undefined' ? globalThis : this, function (Levels, Sim) {
  'use strict';
  const { cos, sin, PI, min, max, abs } = Math, W = Levels.WORLDS.findIndex(w => w.key === 'rectall');
  const CLINIC = ['#3f7f92', '#2b5b6c'], CUSTOMS = ['#7a4a52', '#573640'], HEIGHTS = ['#4a2a5c', '#2e173e'], SHAFT = ['#3a2a4e', '#231733'], ad = (x, y, a, c, w = 1.15, h = 1.55, pic) => ['post9', x, y, a, w * 1.3, h * 1.25, c, pic];
  const box = (x0, x1, y0, y1) => [[x0, y0], [x1, y0], [x1, y1], [x0, y1]];

  const FORTS = {
    /* ================ RECTALL, INC. ================ */
    tr41: {
      world: 0, name: 'In One Ear', q: 'fluff fluff fluff', tough: 1, star: ['shots', 2], pom: [13000, 17000], tip: 'Pink makes your ears grow',
      hints: ['Whoever swallows the pink one grows a pair of ears. And you know how everybody here is about ears.', 'Plowboy keeps the door shut, but he would drop everything for a rabbit. So who should be the rabbit?', 'The one on the far side, with the shredder in between. Hit the plunger for his pill, and only then take care of him.'],
      lines: [['ears for the one across the shredder, then him', 'fluff:34', 'fluff:54:-:1:3'], ['the one across the shredder first: nobody left to follow', 'fluff:54', 'fluff:34', 'fluff:10']],
      two: { q: 'fluff fluff fluff fluff', tough: 1, star: ['shots', 3], pom: [17000, 21000],
        hints: ['There are robots on both sides of him now, and a pill at each end.', 'One end is a wall. The other end is a shredder. He only gets to visit one of them last.', 'The pill by the wall first. When he is through with that side, the one across the shredder.'],
        lines: [['the wall first, then the shredder, then the last one', 'fluff:-1', 'fluff:33:-:1:4', 'fluff:54:-:1:3'], ['the shredder first', 'fluff:33', 'fluff:-1:-:1:3', 'fluff:54:-:1:3', 'fluff:10']] },
      build(b, two) {
        const Y = 2.2, C = 4.1, X = two ? 20.7 : 20.6, P = Y + 1.2; b.placard(['HEARING TESTS', 'SPEAK UP'], 4.9, 0, 3.2, 2.15, { b: 1.3 });
        b.panel(two ? 8.5 : 9, X, Y, C, { c: CLINIC, lines: 1.1, bits: [['eye9', two ? 14.8 : 16.6, 3.32, .4]] }); b.land('clinic', box(two ? 8.5 : 9, X, 0, Y)); b.land('clinic', two ? [[8, 0], [8.5, 0], [8.5, C], [X, C], [X, C + .5], [8, C + .5]] : [[9.6, C], [X, C], [X, C + .5], [15.2, C + .5], [15, C + 1.1], [14.7, C + 1.1], [14.5, C + .5], [9.6, C + .5]]);
        b.vat(X + .2, X + 2.8, 0, 1.6, { look: 'shred' }); b.land('clinic', box(X + 2.9, X + 5.3, 0, P));
        if (two) { b.guy('sweeper', 9.3, Y, { face: 1 }); b.pill('pink', 9.3, 3.7, { by: 'B' }); b.bot('mini', 10.9, Y); b.bot('sweeper', 12.4, Y); b.guy('plowboy', 14.7, Y); b.bot('mini', 16.9, Y); b.bot('sweeper', 18.4, Y); b.bot('mini', 19.8, Y); b.land('clinic', box(7, 8, 0, 1.1)); b.plunger(7.5, 1.6, 'B'); }
        else { b.guy('plowboy', 10.6, Y); b.bot('mini', 13, Y); b.bot('sweeper', 15, Y); b.bot('mini', 16.9, Y); b.bot('sweeper', 18.8, Y); b.pill('pink', 13, 3.7, { by: 'B' }); b.plunger(12.6, C + 1, 'B'); }
        b.land('clinic', box(X - 1.2, X, C + .5, C + 1.7)); b.plunger(X - 1.8, C + 1.05, 'A'); b.bot('mini', X + 4.1, P); b.pill('pink', X + 4.1, 7, { by: 'A' });
      }
    },
    tr42: {
      world: 0, name: 'A Little Prick', q: 'quickie fluff fluff', tough: 1, star: ['shots', 2], pom: [15500, 19500], tip: 'She pricks the first one she meets',
      hints: ['Head Nurse makes house calls. Whoever is in her way gets what is next on her tray.', 'What is next is red, and you know what red does. She only has the one.', 'A double on the side where they all stand in line. The first one gets the shot, and the rest get him.'],
      lines: [['to the right, where the line is', 'quickie:47:x21', 'fluff:9:-:1:2'], ['to the left: she wastes it on one', 'quickie:20:x10', 'fluff:12', 'fluff:7:-:1:2']],
      two: { q: 'quickie quickie fluff', tough: 1, star: ['multi', 5], pom: [21000, 25000],
        hints: ['Two shots on the tray, a red one and a blue one, in that order. And one of them stands in a glass tube.', 'You know what red does to a line. What does blue do to somebody who has no room to grow?', 'The line first, for the red one. Then the tube, and stand back. She does not.'],
        lines: [['red for the line, blue for the tube', 'quickie:47:x21', 'quickie:49:x10:1:3'], ['the tube first', 'quickie:49:x10', 'quickie:47:x21:1:3', 'fluff:12']] },
      build(b, two) {
        const Y = 1.6, C = Y + 1.55; b.placard(['NEXT', 'PLEASE'], 6, 0, 3, 2.15, { b: 1.3 }); b.land('clinic', box(9.4, 27, 0, Y)); b.land('clinic', box(18.6, 27, C, C + .5)); b.panel(18.6, 27, Y, C, { c: CLINIC, lines: 1.1, bits: [['neon9', 22.8, C - .36, 'TAKE A NUMBER', 0.3, '#8ff4ff', 4]] });
        if (two) { b.matron9(16.2, Y, 'red blue', { face: -1 }); b.guy('mini', 13.2, Y, { tube: 1 }); b.bot('sweeper', 11.7, Y); b.bot('mini', 10.3, Y); } else { b.matron9(16, Y, 'red', { face: -1 }); b.bot('sweeper', 12.4, Y); }
        b.bot('max', 19.8, Y); b.bot('mini', 21.8, Y); b.bot('sweeper', 23.3, Y); b.bot('mini', 24.8, Y); if (two) b.bot('sweeper', 26.1, Y);
      }
    },
    tr43: {
      world: 0, name: 'Take It Orally', q: 'fluff fluff clod', tough: 1, star: ['shots', 2], pom: [11500, 15500], tip: 'You are what you eat',
      hints: ['No Quickie today. But whoever swallows the pink one is just as good, for as long as it lasts.', 'Whoever flies through it is what he will run after. There is a shredder on his way, but somebody has put a lid on it.', 'One flat one in under the canopy, past the robot up there and into the plunger. Then through the pill, the flat way or the steep one. He falls for both.'],
      lines: [['under the canopy, and then through the pill', 'fluff:29', 'fluff:40:-:1:2'], ['through the pill first, and then under him', 'fluff:40', 'fluff:29:-:1:1'], ['through the pill, the steep way', 'fluff:29', 'fluff:68:-:1:2'], ['no plunger: there is a lid between him and the shredder', 'fluff:40', 'fluff:68:-:1:2']],
      two: { q: 'clod fluff fluff', tough: 1, star: ['shots', 2], pom: [10500, 14500],
        hints: ['It hangs right over the balcony now, and whoever flies through it flies on, over the wall.', 'One of them does not have to fly on. He can come straight down.', 'Through the pill with Chode, and slam. And there is a lid on that shredder: one flat one in under the canopy.'],
        lines: [['through the pill, and slam, and then the lid', 'clod:49:x21.4', 'fluff:30:-:1:1'], ['without the slam: Plowboy follows him out there just the same', 'clod:49', 'fluff:30:-:1:1']] },
      build(b, two) {
        const Y = 2, C = 3.9, D = two ? 1.6 : 0; b.placard(['WITH FOOD', 'OR AS FOOD'], 5, 0, 3.2, 2.15, { b: 1.3 }); b.panel(9.6 - D, 18 - D, Y, C, { c: CLINIC, lines: 1.1, bits: [['neon9', 13.8 - D, C - .42, 'PHARMACY', 0.34, '#7aff9a', 4]] }); b.land('clinic', box(9.6 - D, 18 - D, 0, Y)); b.land('clinic', box(10.2 - D, 18 - D, C, C + .5));
        b.guy('plowboy', 11.4 - D, Y); b.bot('mini', 13.6 - D, Y); b.bot('sweeper', 15 - D, Y); b.bot('mini', 16.4 - D, Y); b.vat(18.1 - D, 21.4 - D, 0, 1.3, { look: 'shred' }); b.bot(two ? 'mini' : 'sweeper', 14.8 - D, C + .5); b.slider(19.72 - D, Y - .34, 3.5, .3, 'A'); b.plunger(16.9 - D, C + 1, 'A'); b.land('clinic', [[17.5 - D, C + .5], [17.9 - D, C + .5], [17.9 - D, 6.75], [13.8 - D, 6.75], [13.8 - D, 6.35], [17.5 - D, 6.35]]);
        if (two) { b.land('clinic', [[19.9, 0], [23.2, 0], [23.2, 2.7], [20.3, 2.7], [20.3, 3.1], [19.9, 3.1]]); b.pill('pink', 21.4, 5.1); }
        else { b.land('clinic', [[21.5, 0], [26.6, 0], [26.6, 4.8], [26, 4.8], [26, 2.7], [21.9, 2.7], [21.9, 3], [21.5, 3]]); b.pill('pink', 17.5, 7.3); }
      }
    },
    tr44: {
      world: 0, name: 'Double-Blind Study', q: 'quickie fluff fluff', tough: 1, star: ['shots', 2], pom: [10500, 14500], tip: 'It goes on behind the mirror, too',
      hints: ['That is one of those mirrors with a room behind it. A double in front of it is a double behind it as well.', 'The farther it is from the glass on this side, the farther in it is on the other.', 'He should end up in the shredder at the far end. So tap early, a long way in front of the mirror.'],
      lines: [['far in front of the glass', 'quickie:14:x8', 'fluff:45:-:1:3'], ['close to it: he only has a look', 'quickie:14:x13', 'fluff:45:-:1:3']],
      two: { q: 'quickie fluff fluff', tough: 1, star: ['multi', 6], pom: [17500, 21500],
        hints: ['There is one on either side of the glass now, and a shredder for each of them.', 'A double is in two places at once in here. Why not in the right two?', 'As far in front of the glass as the shredder out here is. In there it is just as far.'],
        lines: [['in front of the shredder out here, and the same in there', 'quickie:14:x8', 'fluff:41:-:1:3'], ['near the glass: they both stop short', 'quickie:20:x12.5', 'fluff:41:-:1:3']] },
      build(b, two) {
        const Y = 1.6, C = 5.2, M = 15.6, R = 26.4, pit = 22.4; if (!two) b.placard(['QUIET PLEASE', 'WE ARE WATCHING'], 5.6, 0, 3.6, 2.15, { b: 1.3 });
        b.panel(M, R, Y, C, { c: CLINIC, lines: 1.1, bits: [['neon9', 19.4, C - .5, 'OBSERVATION', 0.36, '#8ff4ff', 4], ad(R - 1.6, 3.5, ['SMILE', 'WE ARE WATCHING'], '#e8607a', 1.35, 1.6)] }); b.land('clinic', box(two ? 9.4 : M - .1, pit, 0, Y)); b.land('clinic', [[R, 0], [R + .5, 0], [R + .5, C + .5], [M - .1, C + .5], [M - .1, C], [R, C]]); b.vat(pit, R, 0, 1.2, { look: 'shred' });
        if (two) { b.vat(6.6, 9.4, 0, 1.2, { look: 'shred' }); b.land('clinic', box(6.2, 6.6, 0, 1.2)); b.guy('plowboy', 13.6, Y); b.bot('sweeper', 11.4, Y); }
        b.mirror9(M, Y, M, C); b.guy('plowboy', M + 1.9, Y, { face: -1 }); for (const [k, x] of [['mini', M + 3.8], ['sweeper', M + 5], ['mini', M + 6.1]]) b.bot(k, x, Y); b.bot(two ? 'sweeper' : 'mini', 22, C + .5);
      }
    },
    tr45: {
      world: 0, name: 'Organ Donor', boss: true, q: 'fluff fluff quickie quickie', tough: 1, star: ['multi', 5], pom: [11500, 15500], tip: 'Some donations leave a big hole. This one fills it',
      hints: ['He could reach every last one of them if there were a road. There are two holes in it.', 'The organ is exactly as wide as the first hole. The second one has a lid.', 'Cut the organ loose, close the lid, and only then a double at the far end where he can see it from the door.'],
      lines: [['the organ, the lid, and then the double', 'fluff:46', 'fluff:-1', 'quickie:55:x24.2:1:2'], ['no lid: he does not get far', 'fluff:46', 'fluff:90', 'quickie:55:x24.2:1:2']],
      two: { q: 'fluff fluff quickie quickie', tough: 1, star: ['shots', 3], pom: [13500, 17500],
        hints: ['One on each side now, and each of them has a hole in his road.', 'Mend both roads first. They have to meet in the middle, where the shredder is.', 'The organ, the lid, and then one double right over the shredder, low enough for both of them to see.'],
        lines: [['the organ, the lid, and a double in the middle', 'fluff:46', 'fluff:-1', 'quickie:27:x18.4:1:2']] },
      build(b, two) {
        const Y = 2.4, C = Y + (two ? 2.2 : 2.6), G = 13.2; b.placard(['GIVE', 'GENEROUSLY'], 4.8, 0, 3.1, 2.15, { b: 1.3 }); b.land('clinic', box(7, 8.2, 0, 1.1)); b.plunger(7.6, 1.6, 'A');
        b.land('clinic', [[8.6, 0], [17, 0], [17, Y], [14.4, Y], [14.4, .5], [12, .5], [12, Y], [8.6, Y]]); b.guy('plowboy', 10, Y); b.bot('sweeper', 15.3, Y); b.bot('mini', 16.4, Y);
        if (!two) {
          const R = 22; b.land('clinic', box(19, R, 0, Y)); b.land('clinic', box(17, 19, 0, .6)); b.panel(14.6, R, Y, C, { c: CLINIC, lines: 1.1, bits: [['neon9', (14.6 + R) / 2, C - .42, 'DONORS WELCOME', 0.32, '#ffd86a', 4]] }); b.land('clinic', [[14.8, C], [14.8, Y + 1.65], [15.1, Y + 1.65], [15.1, C], [R, C], [R, C + .5], [14.8, C + .5]]); b.slider(18, Y - .3, 2, .3, 'A', { open: 1 });
          b.bot('mini', 20, Y); b.bot('sweeper', 21.2, Y); b.vat(R + .2, R + 3, 0, 1.8, { look: 'shred' }); b.land('clinic', box(R + 3.1, R + 3.7, 0, 3.6));
        } else {
          const R = 27.4; b.vat(17, 20.2, 0, 1.8, { look: 'shred' }); b.land('clinic', box(20.2, 21.9, 0, Y)); b.land('clinic', box(23.9, R, 0, Y)); b.land('clinic', box(21.9, 23.9, 0, .6)); b.panel(20.2, R, Y, C, { c: CLINIC, lines: 1.1, bits: [['neon9', (20.2 + R) / 2, C - .42, 'DONORS WELCOME', 0.32, '#ffd86a', 4]] }); b.land('clinic', box(20.6, R, C, C + .5)); b.slider(22.9, Y - .3, 2, .3, 'A', { open: 1 });
          b.guy('plowboy', 25.6, Y, { face: -1 }); b.bot('sweeper', 21.1, Y);
        }
        b.hang('organ9', G, 5, 10.2, { two: false });
      }
    },
    tr46: {
      world: 0, name: 'Bedside Manner', q: 'quickie fluff fluff', tough: 1, star: ['shots', 2], pom: [15000, 19000], tip: 'She has something that will make him come running',
      hints: ['Plowboy cannot see outside, and nobody can get in there to call him. But he can see everybody in the room.', 'Head Nurse has a pink one on her tray. Who should get it, if he is to run all the way through?', 'A double up in the sky to the right of her, where only she can see it. Then one more through the skylight, into his back.'],
      lines: [['she goes right, he comes running, and one in the back', 'quickie:51:x21', 'fluff:79:-:1:2'], ['she goes left: he stops halfway', 'quickie:52:x13', 'fluff:79:-:1:4', 'fluff:74:-:1:2']],
      two: { q: 'quickie quickie fluff fluff', tough: 1, star: ['multi', 5], pom: [15000, 19000],
        hints: ['There is a blue one on top of the pink one now. She hands them out in that order.', 'Somebody has to take the blue one. It had better be somebody he runs over anyway.', 'A double to the left of her, high up. Then one to the right. Then the skylight.'],
        lines: [['blue to the left, pink to the right, and one in the back', 'quickie:45:x13', 'quickie:51:x21:1:3', 'fluff:81:-:1:2'], ['to the right first', 'quickie:51:x21', 'quickie:45:x13:1:3', 'fluff:81:-:1:2']] },
      build(b, two) {
        const Y = 1.6, C = 3.9, R = 23.2; b.placard(['VISITING HOURS', 'ARE OVER'], 5.4, 0, 3.6, 2.15, { b: 1.3 }); b.panel(8.9, R, Y, C, { c: CLINIC, lines: 1.1, bits: [['neon9', 12, C - .42, 'WARD 69', 0.34, '#8ff4ff', 4]] });
        b.land('clinic', [[8.4, 0], [R + .5, 0], [R + .5, C + .5], [two ? 18.7 : 19.1, C + .5], [two ? 18.7 : 19.1, C], [R, C], [R, Y], [8.9, Y], [8.9, C], [two ? 15 : 14.6, C], [two ? 15 : 14.6, C + .5], [8.4, C + .5]]);
        b.guy('plowboy', 10.2, Y, { face: 1, hpk: .5 }); b.bot('sweeper', 12.4, Y); b.bot('mini', 13.9, Y); b.bot('sweeper', 15.3, Y); b.matron9(17.3, Y, two ? 'blue pink' : 'pink', { face: -1 }); b.bot('mini', 21.4, Y);
      }
    },
    tr47: {
      world: 0, name: 'Glass Ceiling', q: 'fluff fluff quickie fluff quickie', tough: 1, star: ['shots', 4], pom: [14500, 18500], tip: 'Green is gas. What goes up must hold it in',
      hints: ['Green gives him gas, and he goes up like a balloon. After a few seconds he has to let go, and then he comes down again.', 'Upstairs there is work for a plow. But the hatch he came through is still open under him.', 'The plunger for the pill. While he is up there, the plunger for the hatch. Then a double at the far end, past all of them.'],
      lines: [['up, shut the hatch, then a double past the end', 'fluff:-1', 'fluff:31:-:1:.8', 'quickie:57:x22.4:1:4', 'fluff:10:-:1:2'], ['no hatch: he goes up, and comes right back down', 'fluff:-1', 'fluff:90', 'quickie:57:x22.4:1:4', 'fluff:10:-:1:2']],
      two: { q: 'fluff fluff fluff fluff fluff fluff', tough: 1, star: ['multi', 5], pom: [16000, 20000],
        hints: ['Nobody here to make a double for him. But there is a pink one as well, over the one at the far end.', 'Up with him, shut the hatch, and only then the ears: they do not last forever.', 'Green, hatch, pink. The one with the ears you do yourself, and then whoever is left downstairs.'],
        lines: [['green, hatch, pink', 'fluff:-1', 'fluff:31:-:1:.8', 'fluff:74:-:1:4', 'fluff:53:-:1:3', 'fluff:10']] },
      build(b, two) {
        const G = .6, F = 4.1, U = F + .5, L = 9.4, H = 13.8, R = 21.2; b.placard(['PLEASE HOLD', 'IT IN'], 5, 0, 3.2, 2.15, { b: 1.3 });
        b.panel(L, R, G, F, { c: CLINIC, lines: 1.1, bits: [['eye9', 19.8, 2.75, .55]] }); b.panel(11.8, R, U, U + 3, { c: CLINIC, lines: 1, bits: [ad(R - 1.5, U + 1.95, ['BLOATED?', 'ASK FOR GREEN'], '#5cb83a', 1.35, 1.6)] }); b.land('clinic', box(L, R, 0, G)); b.land('clinic', box(L - .4, H - 1.2, F, U)); b.land('clinic', box(H + 1.2, R, F, U)); b.land('clinic', [[11.4, U], [11.8, U], [11.8, U + 3], [17.2, U + 3], [17.2, U + 3.5], [11.4, U + 3.5]]);
        b.slider(H, F + .02, 2.4, .5, 'B', { open: 1 }); b.guy('plowboy', H, G); b.pill('green', H, 3.3, { by: 'A' }); b.bot('mini', 16.6, G); b.bot('mini', 18.2, G);
        b.land('clinic', box(7.6, 8.6, 0, 1.1)); b.land('clinic', box(8.6, 9, 0, 1.9)); b.plunger(8.1, 1.6, 'A'); b.plunger(10.8, U + .5, 'B'); for (const [k, x] of [['sweeper', 16.4], ['mini', 17.9], ['sweeper', 19.2], ['mini', 20.5]]) b.bot(k, x, U); b.vat(R + .2, R + 2.8, 0, 2, { look: 'goo' }); b.land('clinic', box(R + 2.9, R + 4, 0, two ? U : U + .4));
        if (two) { b.bot('mini', R + 3.45, U); b.pill('pink', R + 3.45, 8, { by: 'C' }); b.plunger(14.6, U + 4, 'C'); b.land('clinic', box(15.2, 15.6, U + 3.5, U + 5)); }
      }
    },
    tr48: {
      world: 0, name: 'Passing Gas', q: 'quickie quickie fluff fluff', tough: 1, star: ['shots', 3], pom: [10500, 14500], tip: 'With enough of a run-up, anybody can fly',
      hints: ['There is a green one hanging over his road. If he takes it at full speed, he goes up and he goes on.', 'Upstairs they are standing in line for him. He only has to get there first.', 'A double way off to the right, so that he gets a running start. When he has come down upstairs, another one past the end of the line.'],
      lines: [['run, fly, plow, and one in the back', 'quickie:55:x15', 'quickie:40:x22:1:4', 'fluff:35:-:1:2']],
      two: { q: 'fluff quickie quickie clod clod', tough: 1, star: ['shots', 4], pom: [13500, 17500],
        hints: ['It would be the same flight, if it were not for that door.', 'The plunger on the porch opens it. And there is one more of them up there, on the ledge outside.', 'Open the door before he takes off. Then run, fly, plow, and one in the back.'],
        lines: [['the door, then run, fly, plow, and one in the back', 'fluff:0', 'quickie:55:x15:1:1', 'quickie:40:x22:1:5', 'clod:39:-:1:2'], ['no door: he bounces off it', 'fluff:90', 'quickie:55:x15:1:1', 'quickie:40:x22:1:5', 'clod:39:-:1:2']] },
      build(b, two) {
        const Y = 1.2, U = 4.4, E = 18.2, R = 26; b.placard(['RUNWAY', 'NO SMOKING'], 5, 0, 3.2, 2.15, { b: 1.3 }); b.land('clinic', [[8.2, 0], [15.6, 0], [15.6, Y], [8.6, Y], [8.6, Y + 1.7], [8.2, Y + 1.7]]); b.vat(15.7, E - .2, 0, .9, { look: 'shred' });
        b.panel(E, R, U, U + 3.7, { c: CLINIC, lines: 1.1, bits: [ad(24.5, U + 2.2, ['BEANS', 'ALL YOU CAN EAT'], '#c8783a', 1.4, 1.7), ['neon9', 20.7, U + 3.1, 'ARRIVALS', 0.4, '#ffd86a', 4]] }); b.land('clinic', [[E, 0], [R + .5, 0], [R + .5, U + 4.2], [E, U + 4.2], [E, U + 3.7], [R, U + 3.7], [R, U], [E, U]]);
        b.guy('plowboy', 9.6, Y, { face: 1 }); b.pill('green', 11.2, Y + .55); for (const [k, x] of [['wife', 22.2], [two ? 'wife' : 'mini', 23.7], ['sweeper', 25]]) b.bot(k, x, U);
        if (two) { b.slider(E + .2, U, .4, 3.7, 'A'); b.land('clinic', box(6.9, 8.2, 0, 1.1)); b.plunger(7.4, 1.6, 'A'); b.bot('mini', 23, U + 4.2); }
      }
    },
    tr49: {
      world: 0, name: 'Get a Second Opinion', q: 'quickie quickie fluff fluff fluff', tough: 1, star: ['shots', 3], pom: [18000, 22000], tip: 'What is good for one is good for the other',
      hints: ['The two rooms are the same, only the other way around. And so are the two nurses.', 'Red for the line, blue for the one in the tube. Red comes first on both trays.', 'So first a double way out here, in front of the glass: it is way in there as well. Then one close to the glass.'],
      lines: [['far from the glass, then close to it', 'quickie:12:x10.5', 'quickie:12:x15.6:1:3', 'fluff:5', 'fluff:5'], ['close to it first', 'quickie:12:x15.6', 'quickie:12:x10.5:1:3', 'fluff:5', 'fluff:5']],
      two: { q: 'quickie quickie fluff fluff fluff', tough: 1, star: ['multi', 4], pom: [18000, 22000],
        hints: ['Look again. In there somebody has moved the furniture.', 'The line is right behind the glass now, and the tube is at the far end. And the one out here has blue on top.', 'So this time close to the glass first, and then far away from it.'],
        lines: [['close to the glass, then far from it', 'quickie:15:x14.6', 'quickie:12:x10:1:3', 'fluff:22', 'fluff:22'], ['like last time', 'quickie:12:x10.5', 'quickie:12:x15.6:1:3', 'fluff:5', 'fluff:5']] },
      build(b, two) {
        const Y = 1.6, C = 4.4, M = 17.2; b.placard(['SEE ALSO', 'NEXT DOOR'], 5, 0, 3.2, 2.15, { b: 1.3 }); b.land('clinic', box(9, 26.4, 0, Y)); b.panel(M, 25.9, Y, C, { c: CLINIC, lines: 1.1, bits: [['neon9', 21.5, C - .45, 'ROOM B', 0.36, '#8ff4ff', 4]] }); b.land('clinic', [[25.9, Y], [26.4, Y], [26.4, C + .5], [M - .1, C + .5], [M - .1, C], [25.9, C]]); b.mirror9(M, Y, M, C);
        for (const d of [-1, 1]) { const t = two && d > 0 ? 1 : 0; b.guy('mini', M + d * (t ? 6.1 : 1.9), Y, { tube: 1 }); b.matron9(M + d * 3.95, Y, two && d < 0 ? 'blue red' : 'red blue', { face: -d }); b.bot('sweeper', M + d * (t ? 2 : 5.95), Y); if (!t) b.bot('mini', M + d * 7.3, Y); else b.bot('mini', M + .75, Y); }
      }
    },
    tr50: {
      world: 0, name: 'Hostile Takeover', boss: true, q: 'quickie fluff quickie fluff', tough: 1, star: ['multi', 6], pom: [20500, 24500], tip: 'Everything rests on two plaster posts',
      hints: ['Both organs stand on plaster, and both crowds stand right below. Plaster stops everybody but a plow, and whoever has had the blue one.', 'He can only do one of them: once an organ has come down there is a hole behind him. And only one of them can be reached from outside.', 'Him to the right, with a double past the far end. And a bunny through the blue pill into the post on the left.'],
      lines: [['him to the right, the blue one to the left', 'quickie:55:x24.3', 'fluff:30:-:1:3'], ['him to the left: nobody can get to the other one', 'quickie:40:x9.5', 'fluff:35.7:-:1:4', 'quickie:59:x24.4', 'fluff:35.7']],
      two: { q: 'fluff fluff quickie fluff quickie', tough: 1, star: ['shots', 4], pom: [16500, 20500],
        hints: ['He is downstairs now, right in the middle, and there is a green one over his head. The hatch and the pill are on the same plunger.', 'Up he goes. While he is up there, hit it again, and he has a floor under him. From then on you know the way.', 'The plunger twice, a double past the far end, and then a bunny through the blue one into the post on the left.'],
        lines: [['up, shut the hatch, him to the right, and the blue one', 'fluff:0', 'fluff:0:-:1:.8', 'quickie:54:x24.3:1:5', 'fluff:29:-:1:3']] },
      build(b, two) {
        const G = .6, F = 3.6, U = 4.1, H = 15.5, R = 22.6; b.placard(['UNDER NEW', 'MANAGEMENT'], 5, 0, 3.2, 2.15, { b: 1.3 }); b.land('clinic', [[8.6, 0], [R, 0], [R, G], [9, G], [9, F], [10.9, F], [10.9, U], [8.6, U]]); b.panel(9, R, G, F, { c: CLINIC, lines: 1.1, bits: [...two ? [] : [ad(15.5, 2.3, ['ORGANS', 'WANTED'], '#a87a3a', 1.2, 1.5)]] }); b.panel(13.9, 17.1, U, U + 3.7, { c: CLINIC, lines: 1, bits: [['neon9', 15.5, U + 3.15, 'BOARD ROOM', 0.3, '#ffd86a', 2.8]] });
        if (two) { b.land('clinic', box(14.4, H - 1.05, F, U)); b.land('clinic', box(H + 1.05, 16.7, F, U)); b.slider(H, F + .02, 2.1, .5, 'A'); b.guy('plowboy', H, G, { face: 1 }); b.pill('green', H, 3, { by: 'A' }); for (const d of [-1, 1]) b.land('clinic', box(H + d * 1.55 - .15, H + d * 1.55 + .15, G, G + .55)); b.land('clinic', box(6.9, 8.2, 0, 1.1)); b.plunger(7.4, 1.6, 'A'); }
        else { b.land('clinic', box(14.4, 16.7, F, U)); b.guy('plowboy', H, U); } b.land('clinic', box(13.9, 17.1, U + 3.7, U + 4.2)); b.land('clinic', box(20.1, R, F, U));
        for (const x of [12.65, 18.4]) { b.put('slab9', x, F + .08, { w: 3.4, h: .42 }); b.put('cast', x, U, { w: .8, h: 3 }); b.put('organ9', x, U + 3); for (const d of [-1, 0, 1]) b.bot('mini', x + d * .87, G); }
        b.pill('blue', 9.7, 5.8); b.bot('sweeper', 20.8, U); b.bot('mini', 22, U); b.vat(R + .2, R + 2.9, 0, 2, { look: 'shred' }); b.land('clinic', box(R + 3, R + 3.8, 0, U + .3));
      }
    },
    /* ================ NOTHING TO DECLARE ================ */
    tr51: {
      world: 1, name: 'Honorable Discharge', q: 'quickie quickie fluff fluff', tough: 1, star: ['friendly9', 5], pom: [16000, 20000], tip: 'He shoots first. He falls over later',
      hints: ['Sergeant Discharge shoots at doubles. He only ever shoots straight ahead, and it goes through all of them.', 'It also kicks him back a step. And there is not much of a step behind him.', 'A double on the left first. That kicks him to the right, where there is room. Then one on the right. Then him.'],
      lines: [['left, right, and then him', 'quickie:49:x13', 'quickie:48:x20:1:2', 'fluff:73:-:1:1'], ['right first: he is gone, and the ones on the left are not', 'quickie:48:x20', 'quickie:49:x13:1:2', 'fluff:73:-:1:1']],
      two: { q: 'quickie fluff quickie fluff fluff', tough: 1, star: ['friendly9', 5], pom: [16000, 20000],
        hints: ['That is a steel door on the right. A shot that hits steel comes back the way it went.', 'The plunger on the porch opens it.', 'Left first, as before. Then the door. Then right, and then him.'],
        lines: [['left, the door, right, and then him', 'quickie:49:x13', 'fluff:0', 'quickie:48:x20:1:1', 'fluff:73:-:1:1'], ['left, right, no door: his own shot comes back', 'quickie:49:x13', 'fluff:90', 'quickie:48:x20:1:2', 'fluff:73:-:1:1']] },
      build(b, two) {
        const Y = 2, C = 3.8, p0 = 13.4, p1 = 16, m = 19.4; b.placard(['HAVE YOUR', 'PAPERS READY'], 5, 0, 3.2, 2.15, { b: 1.3 }); b.panel(9, 13, Y, C, { c: CUSTOMS, lines: 1.1, bits: [['neon9', 11, C - .36, 'GATE A', 0.3, '#ffb43a', 3]] }); b.panel(m + .6, 25.6, Y, C, { c: CUSTOMS, lines: 1.1, bits: [['neon9', (m + 26.2) / 2, C - .36, 'NOTHING TO SEE', 0.3, '#ffb43a', 4]] });
        b.land('customs', [[8.6, 0], [p0, 0], [p0, Y], [9, Y], [9, C], [13, C], [13, C + .5], [8.6, C + .5]]); b.vat(p0, p1, 0, 1.3, { look: 'goo' }); b.land('customs', [[p1, 0], [26, 0], [26, C + .5], [m + .6, C + .5], [m + .6, C], [25.6, C], [25.6, Y], [p1, Y]]);
        b.sarge9(16.8, Y); for (const [k, x] of [['mini', 9.9], ['sweeper', 11.2], ['mini', 12.6], ['sweeper', 21.5], ['mini', 22.9], ['sweeper', 24.4]]) b.bot(k, x, Y);
        if (two) { b.plate9(m + .75, Y + .87, 90, 1.7, { by: 'A', to: 0 }); b.land('customs', box(7, 8.6, 0, 1.1)); b.plunger(7.7, 1.6, 'A'); }
      }
    },
    tr52: {
      world: 1, name: 'Friendly Fire', q: 'quickie fluff fluff', tough: 1, star: ['shots', 2], pom: [11500, 15500], tip: 'A plow is a plate',
      hints: ['Nobody out here can get at the Sergeant. But he has a gun, and there is somebody out there who is made of steel in front.', 'A shot that hits the plow comes back. A shot that hits the other end of him does not.', 'A double between the two of them, over the skylight. Plowboy has a boot on his wheel, so all he can do is turn around, and the Sergeant does the rest. Then a flat one in the back for Plowboy.'],
      lines: [['a double between the two of them, and one in the back', 'quickie:25:x17.5', 'fluff:6:-:1:2'], ['a double out in front: he gets it in the back', 'quickie:20:x8', 'fluff:6:-:1:2', 'fluff:6:-:1:1']],
      two: { q: 'quickie quickie fluff fluff', tough: 1, star: ['friendly9', 3], pom: [15500, 19500],
        hints: ['There is a sergeant at either end now, and glass over everything in between. No bunny gets through that. A look does.', 'The board in the middle keeps them apart. So one double for each of them, on his side of the board. And think about which way Plowboy looks when it is all over.', 'The left one first: his booth is the only way in. Then the right one, so that Plowboy looks the other way. And then a flat one through the empty booth, into his back.'],
        lines: [['the left one, the right one, and through the empty booth', 'quickie:32:x14.2', 'quickie:38:x20:1:3', 'fluff:8:-:1:2'], ['the right one first: in the end he looks at you', 'quickie:38:x20', 'quickie:32:x14.2:1:3', 'fluff:8:-:1:2']] },
      build(b, two) {
        const Y = 1.6, C = 3.9; b.placard(['NO RETURNS', 'WITHOUT RECEIPT'], 5, 0, 3.4, 2.15, { b: 1.3 }); b.land('customs', box(9, 26, 0, Y));
        if (!two) { b.panel(10.2, 25.5, Y, C, { c: CUSTOMS, lines: 1.1, bits: [['neon9', 20.6, C - .42, 'LOST AND FOUND', 0.32, '#ffb43a', 4]] }); b.land('customs', [[10.2, 2.95], [10.6, 2.95], [10.6, C - .5], [14.4, C - .5], [14.4, C], [10.2, C]]); b.land('customs', [[25.5, Y], [26, Y], [26, C + .5], [18.6, C + .5], [18.6, C], [25.5, C]]); b.guy('plowboy', 12.2, Y, { boot: 1, hpk: .6 }); b.bot('mini', 17.4, Y); b.bot('sweeper', 19.6, Y); b.sarge9(22.6, Y, { hpk: 2.5 }); }
        else { const m = 17.2; b.panel(9.4, 11.9, Y, C, { c: CUSTOMS, lines: 1.1, bits: [['neon9', 10.65, C - .42, 'IN', 0.34, '#7aff9a', 2]] }); b.panel(22.9, 25.6, Y, C, { c: CUSTOMS, lines: 1.1, bits: [['neon9', 24.25, C - .42, 'OUT', 0.34, '#ff8a6a', 2]] }); b.land('customs', box(9.4, 11.9, C, C + .5)); for (const [x0, x1] of [[11.9, m - .3], [m + .3, 22.9]]) { b.land('glass9', box(x0, x1, C + .1, C + .35)); b.clear(); } b.land('customs', [[25.6, Y], [26, Y], [26, C + .5], [22.9, C + .5], [22.9, C], [25.6, C]]); b.sarge9(10.8, Y, { face: 1, hpk: 2.5 }); b.sarge9(24, Y, { hpk: 2.5 }); b.guy('plowboy', m, Y, { boot: 1, face: 1, hpk: .6 }); b.land('customs', box(m - .3, m + .3, Y + 1.3, 6.1)); b.bot('mini', 14.6, Y); b.bot('sweeper', 20.2, Y); }
      }
    },
    tr53: {
      world: 1, name: 'Going Ballistic', q: 'fluff quickie fluff quickie quickie', tough: 1, star: ['shots', 4], pom: [9500, 13500], tip: 'Steel sends it on. Which way is up to you',
      hints: ['They live in a tower with a floor made of ceiling tiles, and nobody gets in there. Except from below.', 'The plate at the foot of the tower stands straight up. The way it is now, whatever he shoots at it comes right back.', 'Turn the plate and make him shoot: it goes up through all the floors. Then turn it back, and make him shoot again.'],
      lines: [['turn it, shoot, turn it back, shoot', 'fluff:0', 'quickie:56:x16:1:1', 'fluff:0:-:1:1', 'quickie:64:x14:1:1'], ['no plunger: it comes right back', 'fluff:90', 'quickie:56:x16:1:1', 'fluff:0:-:1:1', 'quickie:64:x14:1:1']],
      two: { q: 'quickie fluff quickie fluff', tough: 1, star: ['friendly9', 4], pom: [13500, 17500],
        hints: ['Two towers now, and only a short bit of road behind him. Two shots, and he is off the end of it.', 'So neither of them can be wasted. The plate in front lets everything through until you turn it.', 'One shot for the far tower. Turn the plate. One for the near tower, and the kick takes care of him.'],
        lines: [['the far tower, turn the plate, the near tower', 'quickie:62:x14', 'fluff:0', 'quickie:62:x14:1:1']] },
      build(b, two) {
        const Y = 1.4, L = Y + .31; b.land('customs', box(8.6, 24, 0, Y)); b.land('customs', box(7, 8.6, 0, 1.1)); b.plunger(7.7, 1.6, 'A');
        const tower = (x, n, k) => { const T = 3 + n * 1.5; b.panel(x - 1.35, x + 1.35, 3, T, { c: CUSTOMS, lines: 1 }); b.land('customs', box(x - 1.75, x - 1.35, x < 13 ? Y : 2.9, T + .4)); b.land('customs', box(x + 1.35, x + 1.75, 2.9, T + .4)); b.land('customs', box(x - 1.75, x + 1.75, T, T + .4)); for (let i = 0; i < n; i++) { b.put('slab9', x, 3 + i * 1.5, { w: 2.66, h: .28 }); b.bot(k[i], x, 3.28 + i * 1.5); } };
        if (!two) { tower(11.4, 3, ['mini', 'sweeper', 'mini']); b.plate9(11.4, L, 90, 1.7, { by: 'A', to: -45 }); b.sarge9(21.4, Y); b.land('customs', box(24, 24.5, 0, Y + 1.6)); }
        else { tower(10.9, 3, ['mini', 'sweeper', 'mini']); tower(15.4, 2, ['sweeper', 'mini']); b.plate9(10.9, L, -45, 1.7); b.plate9(15.4, L + .42, 0, 1.7, { by: 'A', to: -45 }); b.sarge9(22, Y); b.vat(24.1, 26.6, 0, .9, { look: 'goo' }); b.land('customs', box(26.8, 27.4, 0, 2.6)); }
      }
    },
    tr54: {
      world: 1, name: 'Full Body Scan', q: 'quickie fluff fluff quickie', tough: 1, star: ['shots', 2], pom: [13500, 17500], tip: 'Bones go through bars. All kinds of bones',
      hints: ['Whatever he shoots stops at those bars. Unless it is nothing but bones by the time it gets there.', 'It does not stay bones for long. So somebody has to have a look at it right before the bars.', 'A double close to the bars. Officer Pat Down comes to frisk it, the Sergeant shoots at it, and the shot goes under the Officer and through the bars.'],
      lines: [['a double close to the bars, and then the two of them', 'quickie:28:x14.2', 'fluff:34:-:1:2', 'fluff:30:-:1:1'], ['close to the Sergeant: the shot stops at the bars', 'quickie:40:x20', 'fluff:34:-:1:2', 'fluff:30:-:1:1']],
      two: { q: 'quickie quickie clod fluff fluff', tough: 1, star: ['friendly9', 5], pom: [16000, 20000],
        hints: ['There is a cell on either side of them now.', 'The same thing twice, and once the other way around. The Officer has to get there in time from wherever he is hanging.', 'One double close to the bars on the left, one close to the bars on the right, and then the two of them.'],
        lines: [['left, right, and then the two of them', 'quickie:28:x15', 'quickie:63:x21:1:3', 'clod:72:-:1:2', 'fluff:35:-:1:1']] },
      build(b, two) {
        const Y = 1.6, C = 3.6, K = two ? 12.4 : 13.6; b.placard(['ARMS UP', 'PANTS DOWN'], 5, 0, 3.3, 2.15, { b: 1.3 }); b.panel(8.9, K, Y, C, { c: CUSTOMS, lines: 1.1, bits: [['neon9', (8.9 + K) / 2, C - .36, 'HOLDING CELL', 0.28, '#ff8a6a', 3.2]] }); b.land('customs', [[8.5, 0], [K + .4, 0], [K + .4, Y], [8.9, Y], [8.9, C], [K + .4, C], [K + .4, C + .5], [8.5, C + .5]]); b.bars(K, K + .3, Y, C);
        for (const [k, x] of two ? [['mini', 9.7], ['sweeper', 10.8], ['mini', 11.9]] : [['mini', 9.7], ['mini', 10.7], ['sweeper', 11.9], ['mini', 13]]) b.bot(k, x, Y);
        if (two) { b.land('customs', [[K + .4, 0], [27.4, 0], [27.4, C + .5], [23.6, C + .5], [23.6, C], [27, C], [27, Y], [K + .4, Y]]); b.bars(23.7, 24, Y, C); b.panel(24, 27, Y, C, { c: CUSTOMS, lines: 1.1, bits: [['neon9', 25.5, C - .36, 'OVERFLOW', 0.26, '#ff8a6a', 2.6]] }); b.bot('mini', 24.8, Y); b.bot('sweeper', 26, Y); b.sarge9(18.3, Y, { hpk: 2.2 }); b.guy('patdown', 18.3, 5.4); }
        else { b.land('customs', box(K + .4, 26, 0, Y)); b.sarge9(21.6, Y); b.guy('patdown', 18.4, 5.2); }
      }
    },
    tr55: {
      world: 1, name: 'Circular Firing Squad', boss: true, q: 'fluff fluff quickie quickie', tough: 1, star: ['shots', 3], pom: [16000, 20000], tip: 'They would never miss. That is the beauty of it',
      hints: ['Four of them, two and two, eye to eye. All they need is a reason.', 'But there is a shutter between the two downstairs, and a crate between the two upstairs.', 'Open the shutter, cut down the crate, and then one double in the middle, where all four can see it.'],
      lines: [['the shutter, the crate, and one double for all', 'fluff:0', 'fluff:46:-:1:1', 'quickie:43:x16:1:1'], ['the shutter stays shut', 'fluff:90', 'fluff:46:-:1:1', 'quickie:43:x16:1:1']],
      two: { q: 'fluff fluff quickie quickie quickie', tough: 1, star: ['friendly9', 4], pom: [20000, 24000],
        hints: ['They have spread out. Two of them stand in the middle now, back to back with the ones they are not looking at.', 'Everybody needs the double between himself and his partner.', 'Shutter, crate, and one double over the gap in the very middle: to the right of the upper one and to the left of the lower one.'],
        lines: [['the shutter, the crate, and one double between all four', 'fluff:0', 'fluff:49:-:1:1', 'quickie:51:x16.6:1:1']] },
      build(b, two) {
        const Y = 1.2, U = 4.4, F = U - .45, L = 11.8, R = 21.4; b.land('customs', [[8.6, 0], [L + 1, 0], [L + 1, Y], [9, Y], [9, F], [L, F], ...(two ? [[L, F + .4], [9, F + .4], [9, F + .8], [8.6, F + .8]] : [[L, U], [9, U], [9, U + .4], [8.6, U + .4]])]); b.panel(9, L, Y, F, { c: CUSTOMS, lines: 1.1 }); b.vat(L + 1, R - 1, 0, .7, { look: 'goo' });
        b.sarge9(10.6, Y, { face: 1 }); b.sarge9(two ? 23.5 : 23, U); b.land('customs', box(7, 8.6, 0, 1.1)); b.plunger(7.7, 1.6, 'A');
        if (two) { b.land('customs', [[20.9, 0], [25.4, 0], [25.4, U + 2.5], [22.3, U + 2.5], [22.3, U + 2.1], [25, U + 2.1], [25, U], [21.6, U]]); b.panel(22.3, 25, U, U + 2.1, { c: CUSTOMS, lines: 1.1, bits: [ad(24.35, U + 1.15, ['AIM', 'HIGH'], '#7a8a3a', .8, 1.1)] }); b.land('customs', box(16.6, 19.2, 0, Y)); b.sarge9(17.8, Y); b.land('customs', box(13.4, 16.2, U - .35, U)); b.sarge9(15.2, U, { face: 1 }); b.slider(14.4, Y, .4, 1.8, 'A'); b.hang('trunkcase', 20.1, U + .1, 9.4, { two: false }); }
        else { b.land('customs', [[R - 1, 0], [25.4, 0], [25.4, U + 2.5], [21.8, U + 2.5], [21.8, U + 2.1], [25, U + 2.1], [25, U], [R, U], [R, F], [25, F], [25, Y], [R - 1, Y]]); b.panel(21.8, 25, U, U + 2.1, { c: CUSTOMS, lines: 1.1, bits: [ad(24.35, U + 1.15, ['AIM', 'HIGH'], '#7a8a3a', .8, 1.1)] }); b.panel(R, 25, Y, F, { c: CUSTOMS, lines: 1.1 }); b.sarge9(23, Y); b.sarge9(10.6, U, { face: 1 }); b.slider(16.6, Y, .5, 2, 'A'); b.hang('trunkcase', 16.6, U + .1, 9.4, { two: false }); }
      }
    },
    tr56: {
      world: 1, name: 'Drive-By', q: 'quickie quickie quickie fluff', tough: 1, star: ['shots', 3], pom: [19500, 23500], tip: 'Two steps back, and he has a ride',
      hints: ['Every shot is a step back, and two steps behind the Sergeant there is a cab. It takes anybody.', 'The cab cleans up the road. And if Plowboy is still there after that, he would follow a double off the end of the world.', 'Two on the left, high enough for the Sergeant to see them over the roof. If you need a third one, put it on the far right.'],
      lines: [['two on the left, and one on the right if need be', 'quickie:55:x12.8', 'quickie:56:x12.8:1:1', 'quickie:52:x24.5:1:2'], ['only one on the left: he is a step short', 'quickie:52:x24.5', 'quickie:55:x12.8:1:1']],
      two: { q: 'quickie quickie fluff quickie fluff', tough: 1, star: ['multi', 4], pom: [19500, 23500],
        hints: ['Now there is a lid over the cab.', 'If he steps onto the lid, he just stands there. If there is no lid, he sits down.', 'The plunger on the porch opens it. The rest is as before: two on the left, and one on the far right if you need it.'],
        lines: [['two on the left, the lid, and one on the right', 'quickie:55:x12.8', 'quickie:56:x12.8:1:1', 'fluff:0:-:1:1', 'quickie:52:x24.5:1:2']] },
      build(b, two) {
        const Y = .8, U = 3.6, E = 15.8, C = U + 1.8; b.panel(9, 12.7, U, C, { c: CUSTOMS, lines: 1.1, bits: [['neon9', 10.8, C - .34, 'TAXI STAND', 0.26, '#ffd86a', 3.2]] }); b.land('customs', [[8.6, 0], [E, 0], [E, U], [9, U], [9, C], [12.7, C], [12.7, C + .5], [8.6, C + .5]]); for (const [k, x] of [['mini', 9.6], ['sweeper', 10.7], ['max', 12.2]]) b.bot(k, x, U);
        b.sarge9(13.9, U); b.land('customs', box(E, 23, 0, Y)); b.cab(17.3, Y, 20.6, { v: 4, u: 3 }); b.bot('sweeper', 19.7, Y); b.bot('mini', 20.8, Y); b.guy('plowboy', 22.1, Y); b.land('customs', box(18, 23.2, 4.2, 4.5)); b.vat(23.1, 26, 0, .6, { look: 'shred' }); b.land('customs', box(26.1, 26.7, 0, 3.4));
        if (two) { b.slider(E + 1.15, U - .3, 2.3, .3, 'A'); b.land('customs', box(7, 8.6, 0, 1.1)); b.plunger(7.7, 1.6, 'A'); }
      }
    },
    tr57: {
      world: 1, name: 'Contents Under Pressure', q: 'fluff fluff quickie fluff quickie', tough: 1, star: ['multi', 6], pom: [13000, 17000], tip: 'Knock the valve off, and it goes where it points',
      hints: ['Three gas bottles, one under each chimney. One shot through all three valves, and off they go. The question is what is over them.', 'A bottle that hits a lid goes off right there. So all three have to be open. One of them has two letters on it.', 'Hit both plungers. The middle one shuts, and then it opens again. Then a double on the left of him.'],
      lines: [['both plungers, then the shot', 'fluff:0', 'fluff:32', 'quickie:60:x19.5:1:1', 'fluff:71:-:1:2'], ['one plunger is not enough', 'fluff:0', 'fluff:90', 'quickie:60:x19.5:1:1', 'fluff:71:-:1:2']],
      two: { q: 'fluff fluff quickie fluff fluff', tough: 1, star: ['shots', 4], pom: [13000, 17000],
        hints: ['Three plungers now, and two of the lids have two letters on them.', 'You do not need all three. One of them only makes trouble.', 'Leave B alone. A and C, then a double on the left of him.'],
        lines: [['A and C, then the shot', 'fluff:0', 'fluff:50', 'quickie:65:x19.5:1:1', 'fluff:55:-:1:2']] },
      build(b, two) {
        const Y = 1.4, F = 3.1, T = 7, X = [11.2, 14.4, 17.6]; b.land('customs', box(9.2, 26.4, 0, Y)); b.land('customs', box(9.2, 9.9, Y, T + .4)); b.land('customs', box(9.9, 19.3, T, T + .4)); for (const x of [12.8, 16, 19.1]) b.land('customs', box(x - .3, x + .2, F, T)); b.land('customs', box(26.4, 26.9, 0, Y + 1.4));
        X.forEach((x, i) => { b.panel(x - 1.3, x + 1.3, F, T, { c: CUSTOMS, lines: 1 }); b.slider(x - .05, F, 2.9, .4, two ? 'ABC'[i] : 'AAB'[i], !two && i === 1 ? { open: 1 } : {}); if (two ? i > 0 : i === 1) b.also9(two ? 'AB'[i - 1] : 'B'); b.bottle9(x, Y + .52, 90); b.put('slab9', x - .05, 5, { w: 2.8, h: .3 }); b.bot('mini', x - .43, 5.3); b.bot('mini', x + .43, 5.3); });
        b.sarge9(22, Y); b.land('customs', box(7, 9.2, 0, 1.1)); b.plunger(7.7, 1.6, 'A'); b.land('customs', box(8.1, 9.2, 3.9, 4.3)); b.plunger(8.6, 4.8, 'B'); if (two) { b.plunger(10, T + .9, 'C'); b.land('customs', box(10.8, 11.1, T + .4, T + 1.8)); }
      }
    },
    tr58: {
      world: 1, name: 'Escalating Force', q: 'quickie quickie quickie fluff fluff', tough: 1, star: ['shots', 4], pom: [18000, 22000], tip: 'He shoots the way he stands',
      hints: ['His gun is bolted on. If he leans back, it points up.', 'Where he stands now he can only reach the ones on the escalator. The ones in the tunnel he could only reach from the flat bit in front of him.', 'He takes a step back every time he shoots. So make him shoot the other way first. Then twice at the ones up ahead.'],
      lines: [['away from them first, and then twice at them', 'quickie:58:x23', 'quickie:59:x14:1:1', 'quickie:59:x14:1:1', 'fluff:76:-:1:1'], ['at them right away: only the escalator', 'quickie:59:x14', 'quickie:59:x14:1:1', 'quickie:59:x14:1:1', 'fluff:76:-:1:1']],
      two: { q: 'fluff quickie quickie quickie fluff fluff', tough: 1, star: ['friendly9', 5], pom: [18000, 22000],
        hints: ['There is a steel plate behind him now. Whatever he shoots at that, he gets back.', 'So he cannot take his step forward until that plate is out of the way.', 'Turn the plate first. Then once away from them, and twice at them.'],
        lines: [['the plate, once away, twice at them', 'fluff:0', 'quickie:58:x23:1:1', 'quickie:59:x14:1:2', 'quickie:59:x14:1:2', 'fluff:76:-:1:1'], ['no plate: his own shot comes back', 'fluff:90', 'quickie:58:x23:1:1', 'quickie:59:x14:1:2']] },
      build(b, two) {
        const Y = 1.8, k = .32, E = 19.2, x0 = 9.4, x1 = 15.2, up = x => Y + k * (E - x), st = []; for (let i = 0; i < 6; i++) { const a = x0 + i * (x1 - x0) / 6, c = x0 + (i + 1) * (x1 - x0) / 6, y = up((a + c) / 2) - .02; st.push([a, y], [c, y]); }
        b.panel(x0, x1, Y, up(x1) - .5, { c: CUSTOMS, lines: 1.1 }); b.land('customs', [[x0 - .4, 0], [E, 0], [E, Y], [x0, Y], [x0, up(x1) - .55], [x1, up(x1) - .55], ...st.reverse(), [x0, 7.2], [x0 - .4, 7.2]]); b.land('customs', [[x0 - .4, 7.2], [x1 - .6, 7.2], [x1 - .6, 7.6], [x0 - .4, 7.6]]);
        const D = 3.7, end = E + D; b.land('customs', [[E, 0], [end, 0], [end, Y - k * D], [E, Y]]); b.vat(end, end + 2.6, 0, .35, { look: 'goo' }); b.land('customs', box(end + 2.7, end + 3.2, 0, 2.4));
        for (const [q, x] of [['mini', 10.4], ['sweeper', 11.9], ['mini', 13.5]]) b.bot(q, x, Y); for (const [q, i] of [['mini', 0], ['mini', 1], ['sweeper', 2], ['mini', 3], ['mini', 4]]) { const x = x0 + (i + .5) * (x1 - x0) / 6; b.bot(q, x, up(x) - .02); }
        const s = E + 1.1; const q = Math.atan(k), S = b.sarge9(s + sin(q) * .53, Y - k * (s - E) + (cos(q) - 1) * .53 + .01, { a: -q }); if (two) { b.plate9(end + 1.4, Y - k * (D + 1.4) + .33 + .9, 90 - 17.7, 2.2, { by: 'A', to: -17.7 }); b.land('customs', box(7, x0 - .4, 0, 1.1)); b.plunger(7.7, 1.6, 'A'); }
      }
    },
    tr59: {
      world: 1, name: 'What Comes Around', q: 'fluff fluff quickie fluff', tough: 1, star: ['shots', 3], pom: [14000, 18000], tip: 'Follow it with your finger, corner by corner',
      hints: ['Down the road, up the stairwell, across the hall, and down again. With a plate in every corner, his own shot would come back to him from above.', 'Two of the plates are the wrong way around. Each of them has a plunger.', 'Turn both of them, and then a double in there with him, on the right of him.'],
      lines: [['both plates, then one shot', 'fluff:0', 'fluff:42', 'quickie:20:x16:1:1'], ['one plate is not enough', 'fluff:0', 'fluff:90', 'quickie:20:x16:1:1', 'fluff:6:-:1:2']],
      two: { q: 'fluff fluff fluff quickie fluff', tough: 1, star: ['multi', 7], pom: [14000, 18000],
        hints: ['There is a third plunger now, and the plate over his head has two letters on it.', 'A sets one plate right and another one wrong. So that one has to be turned again.', 'All three of them, in any order. Then a double in there with him, on the right of him.'],
        lines: [['all three plates, then one shot', 'fluff:0', 'fluff:42', 'fluff:48', 'quickie:20:x16:1:1']] },
      build(b, two) {
        const Y = 1.4, L = Y + .31, U = 5.4, H = U + .31, T = U + 1.8, a = 23, z = 11.9; b.land('customs', [[9, 0], [25, 0], [25, Y], [9.4, Y], [9.4, 2.5], [9, 2.5]]); b.land('customs', [[24.4, Y], [25, Y], [25, T + .4], [10.4, T + .4], [10.4, U - .3], [10.8, U - .3], [10.8, T], [24.4, T]]); b.panel(21.7, 24.4, Y, T, { c: CUSTOMS, lines: 1 }); b.panel(10.8, 21.7, U, T, { c: CUSTOMS, lines: 1.1, bits: [['neon9', 16.4, T - .34, 'HAVE A NICE TRIP', 0.26, '#ffb43a', 4]] }); b.land('customs', box(13.1, 21.7, U - .4, U)); b.land('customs', box(21.3, 21.7, 3, U));
        b.plate9(a, L, 90, 1.7, { by: 'A', to: 45 }); b.plate9(a, H, 45, 1.7, { by: 'B', to: -45 }); b.plate9(z, H, 45, 1.7, two ? { by: 'A', to: -45 } : {}); if (two) b.also9('C'); b.sarge9(z + 1.35, Y, { face: 1 });
        b.put('slab9', a, 3.3, { w: 2.5, h: .28 }); b.bot('mini', a, 3.58); for (const [q, x] of [['mini', 15.6], ['sweeper', 17.4], ['mini', 19.2]]) b.bot(q, x, U); for (const x of [17.4, 19.6]) b.bot('mini', x, Y);
        b.land('customs', box(7, 9, 0, 1.1)); b.plunger(7.7, 1.6, 'A'); b.land('customs', box(9.4, 10.4, 5.6, 6)); b.plunger(9.85, 6.5, 'B'); if (two) { b.plunger(11, T + .9, 'C'); b.land('customs', box(11.8, 12.1, T + .4, T + 1.8)); }
      }
    },
    tr60: {
      world: 1, name: 'Martial Law', boss: true, q: 'fluff fluff quickie quickie fluff', tough: 1, star: ['shots', 4], pom: [17500, 21500], tip: 'One shot, if everything is where it belongs',
      hints: ['His shot goes through the valve of the gas bottle and on to the plate, and he goes the other way, into the cab.', 'The bottle wants to go up the chimney, but there is a lid on it. The shot wants to go up the tower, but the plate is the wrong way around.', 'The lid, the plate, then a double on the left of him, between him and the tower. And one on the far right for Plowboy.'],
      lines: [['the lid, the plate, one on the left, one on the right', 'fluff:0', 'fluff:31', 'quickie:61:x14.4:1:1', 'quickie:54:x25:1:2']],
      two: { q: 'fluff fluff quickie fluff quickie quickie', tough: 1, star: ['shots', 5], pom: [17500, 21500],
        hints: ['There are two lids now, and the one over the cab is on the same plunger as the plate.', 'The way it is now, one of the two is always wrong. So it has to be one after the other.', 'The chimney and the plate first, and a double on the left. Then the plate again, so that the lid over the cab goes away. Then one on the far right.'],
        lines: [['chimney, plate, shoot, the other lid, Plowboy', 'fluff:0', 'fluff:31', 'quickie:61:x14.4:1:1', 'fluff:31', 'quickie:54:x25:1:2']] },
      build(b, two) {
        const Y = .8, U = 3.6, L = U + .31, E = 17.8, F = U + 1.7, T = 7.4; b.land('customs', [[8.6, 0], [E, 0], [E, U], [9, U], [9, T], [13.6, T], [13.6, T + .4], [8.6, T + .4]]); b.panel(9, 13.2, U, T, { c: CUSTOMS, lines: 1 }); for (const x of [11.1, 13.4]) b.land('customs', box(x - .2, x + .2, F, T));
        b.plate9(10, L, 90, 1.6, { by: 'B', to: -45 }); b.bottle9(12.25, U + .52, 90); b.slider(12.25, F, 1.9, .4, 'A'); for (const [x, y] of [[9.95, 5.6], [12.25, 6.1]]) { b.put('slab9', x, y, { w: 1.86, h: .28 }); b.bot('mini', x - .43, y + .28); b.bot('mini', x + .43, y + .28); }
        b.sarge9(16.9, U); b.land('customs', box(E, 24, 0, Y)); b.cab(19.3, Y, 22, { v: 4, u: 3 }); b.bot('sweeper', 21.5, Y); b.bot('mini', 22.4, Y); b.guy('plowboy', 23.4, Y); b.vat(24.1, 26.8, 0, .6, { look: 'shred' }); b.land('customs', box(26.9, 27.4, 0, 3));
        b.land('customs', box(7, 8.6, 0, 1.1)); b.plunger(7.7, 1.6, 'A'); b.land('customs', box(7.8, 8.6, 3.9, 4.3)); b.plunger(8.15, 4.8, 'B'); if (two) b.slider(E + 1.15, U - .3, 2.3, .3, 'B', { open: 1 });
      }
    },
    /* ================ VENEREAL HEIGHTS ================ */
    tr61: {
      world: 2, name: 'Scared Stiff', q: 'quickie fluff fluff', tough: 1, star: ['shots', 2], pom: [16000, 20000], tip: 'Nobody wants to look. Nobody can look away',
      hints: ['Those three are too much for a bunny. Unless somebody shows them something first.', 'Whoever is in front of the Flasher when he opens up goes stiff as a board, and whoever is stiff goes to pieces at a touch. It lasts for about seven seconds.', 'A double over their heads, and then a flat one right through the middle of all of them. While his coat is open, he is as soft as anybody.'],
      lines: [['a double over their heads, then straight through', 'quickie:7:x11', 'fluff:7:-:1:0'], ['no double: hard work, and now and then it even works', 'quickie:7', 'fluff:7:-:1:1', 'fluff:7:-:1:1']],
      two: { q: 'quickie fluff fluff', tough: 1, star: ['shots', 2], pom: [19500, 23500],
        hints: ['There is another one in the doorway now, and as long as his coat is shut, nobody gets past him.', 'They would show it to each other, too, if there was something worth showing it to between the two of them.', 'Over his head with Quickie, and tap well behind him. Then a flat one, right through all five of them.'],
        lines: [['a double between the two of them, then straight through', 'quickie:13:x14.2', 'fluff:7:-:1:0'], ['a double out in front: first the one in the doorway, and then everybody behind him', 'quickie:9:x8.5', 'fluff:0:-:1:0', 'fluff:7:-:1:0']] },
      build(b, two) {
        const Y = 1.4, C = two ? 4.2 : 3.7; b.placard(['NO LOITERING', 'NO GAWKING'], 5, 0, 3.2, 2.15, { b: 1.3 }); b.land('sleaze', [[9.4, 0], [25.6, 0], [25.6, C + .5], [10.4, C + .5], [10.4, C], [25.1, C], [25.1, Y], [9.4, Y]]); b.panel(10.4, 25.1, Y, C, { c: HEIGHTS, lines: 1.1, bits: [['lamp9', 12.6, C - .28], ['lamp9', 17.4, C - .28], ['neon9', 22.4, C - .45, 'ADULTS ONLY', 0.32, '#ff4fa2', 4]] });
        if (two) { b.flasher9(11.4, Y, { face: -1 }); b.bot('max', 13.9, Y); b.guy('plowboy', 16.4, Y, { boot: 1 }); b.bot('max', 18.9, Y); } else for (const x of [12.8, 15, 17.2]) b.bot('max', x, Y); b.flasher9(two ? 22.4 : 21.6, Y, { face: -1 });
      }
    },
    tr62: {
      world: 2, name: 'Mirror on the Ceiling', q: 'quickie fluff fluff', tough: 1, star: ['shots', 2], pom: [14500, 18500], tip: 'The neighbors upstairs get the same show',
      hints: ['He guards that window with his plow, and there is nothing out here that would make him turn around.', 'But the bedroom downstairs has a mirror on the ceiling. Whatever is under it is also up there, just as far over it.', 'All the way to the back of the bedroom with Quickie, and tap. Plowboy turns around and runs through all of them. Then one in the back, through the window.'],
      lines: [['a double at the back of the bedroom, then through the window', 'quickie:10:x22', 'fluff:29:-:1:2'], ['a double at the front of the bedroom', 'quickie:2:x15', 'fluff:22:-:1:2', 'fluff:22']],
      two: { q: 'quickie fluff quickie fluff', tough: 1, star: ['china9', 4], pom: [24000, 28000],
        hints: ['The mirror only covers the front of the bed now. The back of the room up there is out of reach.', 'But somebody new has moved in, at the back, in a long coat. He would love to show it to somebody.', 'A double at the front of the bedroom. He opens up, and everybody between him and the window goes stiff. Then quickly one through the window.'],
        lines: [['the front of the bedroom, then through the window at once', 'quickie:9:x15.5', 'fluff:29:-:1:0'], ['the back of the bedroom: no mirror there', 'quickie:2:x23', 'fluff:29:-:1:0', 'quickie:2:x23', 'fluff:29:-:1:0']] },
      build(b, two) {
        const G = .6, F = 3.7, U = 4.2, T = 6.9, L = 13.4, R = 25; b.land('sleaze', box(L - 1, R + .5, 0, G)); b.land('sleaze', box(L, R + .5, F, U)); b.land('sleaze', [[R, G], [R + .5, G], [R + .5, T + .5], [L, T + .5], [L, T], [R, T]]); b.panel(L, R, G, F, { c: HEIGHTS, lines: 1.1, bits: [['neon9', 16.2, G + 1.5, 'HOURLY RATES', 0.36, '#ff4fa2', 4]] }); b.panel(L, R, U, T, { c: HEIGHTS, lines: 1.1, bits: [['lamp9', 17.6, T - .28], ['lamp9', 22, T - .28]] });
        b.mirror9(two ? L + 5.6 : R - .3, F - .12, L + .6, F - .12); b.guy('plowboy', 14.6, U, { hpk: .7 }); for (const [k, x] of [['wife', 17.4], ['max', 19.5], two ? ['wife', 21.2] : ['mini', 21.4]]) b.bot(k, x, U); if (two) b.flasher9(23.6, U, { face: -1 }); b.bot('sweeper', two ? 21 : 19, G);
      }
    },
    tr63: {
      world: 2, name: 'Stiff Competition', q: 'quickie fluff fluff', tough: 1, star: ['shots', 2], pom: [13000, 17000], tip: 'Beauty is fleeting. Seven seconds, to be exact',
      hints: ['Bunnies bounce off them, and they run from everything. Even from a double, if it is close.', 'So it has to be far enough away from them, and the Flasher has to look at them when he looks at it.', 'A double way out in front of the first one, about as high as they are. Then a flat one through all of them.'],
      lines: [['a double far in front of them, then straight through', 'quickie:22:x10', 'fluff:14:-:1:0'], ['a double right over them', 'quickie:18:x15', 'fluff:14:-:1:0']],
      two: { q: 'quickie fluff fluff', tough: 1, star: ['shots', 2], pom: [13000, 17000],
        hints: ['Now they stand on three balconies, each one lower than the last. That looks like something.', 'It looks like the way a bunny comes down.', 'A double up high on the left, so that he looks at all three of them. Then one that comes down along the balconies.'],
        lines: [['a double up high, then down along the balconies', 'quickie:34:x11', 'fluff:38:-:1:0']] },
      build(b, two) {
        if (!two) { const Y = 2.6; b.land('sleaze', box(9.6, 25.4, Y - .5, Y)); for (const x of [10.4, 17.5, 24.6]) b.land('sleaze', box(x - .4, x + .4, 0, Y - .5)); for (const x of [13.6, 16.2, 18.8]) b.bot('wife', x, Y); b.flasher9(22.8, Y, { face: -1 }); b.land('sleaze', box(12.2, 25.4, Y + 2.5, Y + 2.9)); b.panel(12.2, 25, Y, Y + 2.5, { c: HEIGHTS, lines: 1.1, bits: [['neon9', 16.6, Y + 2.05, 'MISS BEHAVE', 0.36, '#ff4fa2', 4], ['lamp9', 13.4, Y + 2.2], ['lamp9', 20, Y + 2.2]] }); }
        else { for (const [x, y] of [[15.6, 6.2], [18.8, 5.6], [21.8, 4.4]]) { b.land('glass9', box(x - .8, x + .72, y - .3, y)); b.clear(); b.bot('wife', x, y); } b.land('sleaze', [[22.6, 0], [26.1, 0], [26.1, 5.6], [25.5, 5.6], [25.5, 2.3], [22.6, 2.3]]); b.flasher9(24.5, 2.3, { face: -1 }); }
      }
    },
    tr64: {
      world: 2, name: 'Neighborhood Watch', q: 'quickie fluff fluff', tough: 1, star: ['shots', 2], pom: [22500, 26500], tip: 'See something? Show something',
      hints: ['The Sergeant is off duty, but he cannot leave it alone. The trouble is that a plow is a plate.', 'If Plowboy were stiff, he would not stop anything anymore. And up there is somebody who could see to that, as long as he does not look at the Sergeant.', 'A double far out in front of all of them. Up there he looks along the whole row, and down there the Sergeant does the rest. Then one for the balcony, before the coat is shut again.'],
      lines: [['far out in front, then the balcony', 'quickie:9:x11', 'fluff:49:-:1:0'], ['close to the Sergeant: he goes stiff as well', 'quickie:45:x19', 'fluff:49:-:1:0', 'fluff:49:-:1:1']],
      two: { q: 'fluff quickie fluff fluff', tough: 1, star: ['shots', 3], pom: [22500, 26500],
        hints: ['Somebody has put up a steel plate in front of the Sergeant. What hits steel comes right back.', 'The plunger on the porch turns it out of the way.', 'The plate first. Then a double far out in front of all of them, and quickly one for the balcony.'],
        lines: [['the plate, far out in front, then the balcony', 'fluff:0', 'quickie:16:x11:1:1', 'fluff:49:-:1:0'], ['no plate: his own shot comes back', 'fluff:90', 'quickie:16:x11:1:1', 'fluff:49:-:1:0']] },
      build(b, two) {
        const Y = 1.4, U = 5; b.land('sleaze', box(9.4, 23.4, 0, Y)); b.guy('plowboy', 12, Y, { face: 1, boot: 1 }); for (const [k, x] of [['max', 14], ['wife', 15.8], ['max', 17.6]]) b.bot(k, x, Y); b.sarge9(20.8, Y); if (two) { b.plate9(19.1, Y + .87, 90, 1.7, { by: 'A', to: 0 }); b.clear(); b.land('sleaze', box(9.4, 9.7, Y, 2.5)); b.land('sleaze', box(7.2, 9.4, 0, 1.1)); b.plunger(7.9, 1.6, 'A'); } b.vat(23.4, 26, 0, .7, { look: 'goo' }); b.land('sleaze', box(26, 26.5, 0, U + 2)); b.land('sleaze', box(23.4, 26, U - .4, U)); b.flasher9(24.4, U, { face: -1 });
      }
    },
    tr65: {
      world: 2, name: 'Flash Mob', boss: true, q: 'quickie fluff fluff quickie fluff', tough: 1, star: ['shots', 4], pom: [28000, 32000], tip: 'They all came to see it. Now they cannot leave',
      hints: ['He can see both floors from where he stands. The farther out the double, the more of them are in front of him.', 'Not too high and not too low, or he misses half of them.', 'A double in front of the building, about halfway between the two floors. Then one along the lower floor and one along the upper one, and no dawdling. What is left after that gets the same again.'],
      lines: [['in front of it all, two through the crowd, and once more for him', 'quickie:21:x9.5', 'fluff:9:-:1:0', 'fluff:30:-:1:0', 'quickie:21:x9.5:1:1', 'fluff:38:-:1:0']],
      two: { q: 'quickie fluff fluff quickie fluff', tough: 1, star: ['shots', 3], pom: [40000, 44000],
        hints: ['There is one in the doorway as well now, and as long as his coat is shut nobody gets in downstairs.', 'He opens it for whatever is behind him, too. And then his back is all yours.', 'Over his head with Quickie, and tap between the floors. Everybody goes stiff: one along the upper floor, and one into his back that goes on through everybody downstairs.'],
        lines: [['between the floors, the upper row, and into his back and on', 'quickie:14:x13.8', 'fluff:29:-:1:0', 'fluff:5:-:1:0'], ['his back first: by the time the other one gets there, somebody has thawed', 'quickie:14:x13.8', 'fluff:5:-:1:0', 'fluff:29:-:1:0']] },
      build(b, two) {
        const Y = 1.2, U = 4.5, R = 21.2; b.land('sleaze', [[9.2, 0], [25.8, 0], [25.8, 6], [25.4, 6], [25.4, 2.9], [22.8, 2.9], [22.8, Y], [9.2, Y]]); b.land('glass9', box(11.4, R, U - .35, U)); b.clear(); b.panel(11.4, R, Y, U + 2, { c: HEIGHTS, lines: 1.1, bits: [['neon9', 16.3, U + 1.55, 'STANDING ROOM ONLY', 0.34, '#ff4fa2', 4], ['lamp9', 13.6, U - .62], ['lamp9', 19, U - .62]] });
        for (const [k, x] of [['max', 13.1], ['wife', 15.2], ['max', 17.3], ['wife', 19.4]]) b.bot(k, x, Y); for (const [k, x] of two ? [['wife', 12.7], ['max', 14.8], ['wife', 16.9], ['max', 19]] : [['wife', 13.2], ['max', 14.9], ['wife', 16.6], ['max', 18.3]]) b.bot(k, x, U); b.flasher9(24, 2.9, { face: -1 }); if (two) b.flasher9(10.6, Y, { face: -1 });
      }
    },
    tr66: {
      world: 2, name: 'Strike a Pose', q: 'fluff fluff fluff', tough: 1, star: ['china9', 4], pom: [17500, 21500], tip: 'A strike takes a ball. And pins that hold still',
      hints: ['A ball against three of those: it knocks on the first one, and that is that. Unless they are stiff.', 'The Flasher is down there with them, but there is no way in for a double. There is a pink one over the robot in front, though.', 'The plunger for the pill first. As soon as they are stiff, the plunger for the ball.'],
      lines: [['the ears, and then the ball', 'fluff:0', 'fluff:35:-:1:0'], ['the ball first', 'fluff:35', 'fluff:0:-:1:.3', 'fluff:0']],
      two: { q: 'fluff fluff fluff', tough: 1, star: ['shots', 2], pom: [17500, 21500],
        hints: ['No plunger for the pink one this time, and no way in. There is only the display case in the roof.', 'Whoever flies through the pill has the ears. And in a glass case everybody can see her.', 'Through the pill and down into the case with her, not too hard, and there she can strike a pose. Then the ball, while he is still busy.'],
        lines: [['through the pill, into the display case, and then the ball', 'fluff:56:-:.7', 'fluff:0:-:1:.2']] },
      build(b, two) {
        const Y = 1.4, C = 4.6, L = 8.8, R = 25.6; b.panel(L + .4, R, Y, C, { c: HEIGHTS, lines: 1.1, bits: [['neon9', 18.6, C - .5, 'RENT-A-BALL', 0.36, '#ff4fa2', 4]] }); b.land('sleaze', [[L, 0], [R + .5, 0], [R + .5, C + .5], [two ? 15.4 : L, C + .5], [two ? 15.4 : L, C], [R, C], [R, Y], [13, Y], [10.6, 3.2], [L + .4, 3.35], [L + .4, C], [L, C]]);
        b.put('bowling', 10, 3.3, { heavy: 1.6 }); b.slider(10.75, 3.25, .22, two ? 1.1 : C - 3.25, two ? 'A' : 'B'); b.bot('mini', 14.2, Y); for (const x of [16.4, 18.4, 20.4]) b.bot('max', x, Y); b.flasher9(23.8, Y, { face: -1 });
        if (two) { b.land('sleaze', box(L, 13.2, C, C + .5)); b.land('glass9', [[13.2, 3.1], [15.4, 3.1], [15.4, C + .5], [15.2, C + .5], [15.2, 3.3], [13.4, 3.3], [13.4, C + .5], [13.2, C + .5]]); b.clear(); b.pill('pink', 14.3, 6); } else { b.pill('pink', 14.2, 4, { by: 'A' }); b.plunger(11.4, C + 1, 'B'); b.land('sleaze', box(12.2, 12.6, C + .5, C + 1.7)); } b.land('sleaze', box(7, L, 0, 1.1)); b.plunger(7.8, 1.6, 'A');
      }
    },
    tr67: {
      world: 2, name: 'House Call', q: 'quickie fluff fluff', tough: 1, star: ['multi', 5], pom: [18500, 22500], tip: 'She cannot tell a patient from a doorman',
      hints: ['Head Nurse is in the building, with a pink one. The Flasher cannot see out of there, but he can see whoever gets it.', 'If he gets it himself, nobody opens anything. So she should go the other way.', 'A double high over the skylight, on the left of her. Whoever is next in line gets the ears, everybody goes stiff, and you go in through the front door, nice and flat.'],
      lines: [['she goes left, and then in through the door', 'quickie:45:x13.5', 'fluff:4:-:1:0'], ['she goes right: he gets the ears himself', 'quickie:50:x21', 'fluff:4:-:1:0']],
      two: { q: 'quickie quickie fluff fluff', tough: 1, star: ['shots', 3], pom: [18500, 22500],
        hints: ['There is a red one on top of the pink one now, and red is not for standing still.', 'Whoever gets the red one clears out his side of the hallway. After that the door is wide open.', 'Her to the left first. Then a double in there with them, in front of the Flasher, and quickly one through the door.'],
        lines: [['red to the left, then a double in the hallway', 'quickie:49:x13', 'quickie:5:x14:1:2', 'fluff:4:-:1:0']] },
      build(b, two) {
        const Y = 1.4, C = 3.9, R = 25; b.land('sleaze', [[9.4, 0], [R + .5, 0], [R + .5, C + .5], [18.7, C + .5], [18.7, C], [R, C], [R, Y], [9.4, Y]]); b.land('sleaze', [[10.2, 2.75], [10.6, 2.75], [10.6, C], [15.7, C], [15.7, C + .5], [10.2, C + .5]]); b.panel(10.2, R, Y, C, { c: HEIGHTS, lines: 1.1, bits: [['neon9', 12.6, C - .45, 'NO SOLICITING', 0.3, '#ff4fa2', 4]] });
        for (const [k, x] of [['max', 11.6], ['wife', 13.2], ['max', 14.8]]) b.bot(k, x, Y); b.matron9(17.2, Y, two ? 'red pink' : 'pink', { face: -1 }); b.flasher9(21.8, Y, { face: -1 });
      }
    },
    tr68: {
      world: 2, name: 'Rear Window', q: 'fluff quickie fluff quickie', tough: 1, star: ['chop', 3], pom: [11500, 15500], tip: 'They look at anything. Even at a reflection',
      hints: ['They all live around a courtyard, and nobody gets into that. But one wall of it is a mirror.', 'What is in front of the mirror out here is behind it in there, just as far.', 'The coin first, so that the shutters go up. Then a double close to the mirror, and wait until the time is up.'],
      lines: [['the coin, and then a double in front of the mirror', 'fluff:0', 'quickie:26:x13:1:2', 'fluff:4:-:1:2']],
      two: { q: 'fluff quickie fluff quickie fluff quickie', tough: 1, star: ['chop', 3], pom: [11500, 15500],
        hints: ['Two coin slots now. One of them pays for the window in the middle, the other one for the other two.', 'Both pairs of shutters do not come down at the same time. So one double is not enough.', 'The coin down here, and a double in front of the mirror. When they have had it, the coin up there, and the same again.'],
        lines: [['a coin, a double, the other coin, another double', 'fluff:0', 'quickie:26:x13:1:2', 'fluff:45:-:1:3', 'quickie:26:x13:1:2', 'fluff:4:-:1:2']] },
      build(b, two) {
        const G = .8, M = 15, W = 20.4, R = 25.4, H = 2.35; b.land('sleaze', box(M - .2, R + .5, 0, G)); b.panel(M, W, G, G + 3 * H, { c: ['#1c1430', '#140e24'] }); b.mirror9(M, G, M, G + 3 * H); b.land('sleaze', box(M - .2, R + .5, G + 3 * H, G + 3 * H + .4)); b.land('sleaze', box(R, R + .5, G, G + 3 * H));
        for (let i = 0; i < 3; i++) { const y = G + i * H; b.panel(W + .2, R, y, y + H - .3, { c: HEIGHTS, lines: 1.1 }); if (i) b.land('sleaze', box(W - .15, R, y - .3, y)); b.land('sleaze', box(W - .15, W + .15, y + 1.5, y + H - .3)); b.booth(W, y, 1.5, two && i === 1 ? 'B' : 'A'); b.bot(['sweeper', 'mini', 'max'][i], 21.9, y); }
        b.land('sleaze', box(8.6, M - .2, 0, G)); b.guy('plowboy', 9.7, G, { face: -1, hpk: .7 }); b.land('sleaze', box(7, 8.6, 0, 1.5)); b.coinslot(7.7, 2.1, 'A'); if (two) { b.land('sleaze', box(M - 2.2, M - .2, 7.4, 7.7)); b.coinslot(M - 1.3, 8.3, 'B'); }
      }
    },
    tr69: {
      world: 2, name: 'Double Exposure', q: 'quickie fluff quickie fluff', tough: 1, star: ['multi', 8], pom: [25000, 29000], tip: 'Rub the belly, and he can do it twice',
      hints: ['Two hallways, one open to the front and one open to the back, and nobody can see out of both.', 'Fupa lives behind the house, against the wall. Whoever drops onto him can go again.', 'Tap early, where the one upstairs can see him through the door. Over the roof, down the wall, onto Fupa, and tap again. Then quickly Fluffer, through the front.'],
      lines: [['twice with one Quickie, and then through the front', 'quickie:39:x7.6+r.05', 'fluff:26:-:1:0', 'quickie:39:x7.6+r.05:1:1', 'fluff:26:-:1:0'], ['only the front', 'quickie:39:x7.6', 'fluff:26:-:1:0']],
      two: { q: 'quickie fluff fluff quickie fluff', tough: 1, star: ['shots', 3], pom: [40000, 44000],
        hints: ['Two hallways open to the front now, and the one with the door in the back is still there.', 'The first tap has to be in a spot that both of the ones upstairs can see. That is quite a small spot.', 'Tap very early, about as high as the floor between them. Then over the roof and onto Fupa for the second tap. And then one through each of the front doors, the top one first.'],
        lines: [['twice with one Quickie, and then through both front doors', 'quickie:49:x5.8+r.1', 'fluff:38:-:1:0', 'fluff:20:-:1:0', 'quickie:52:x5.8+r.1:1:1', 'fluff:23:-:1:0'], ['all of it in one go: the lower door first', 'quickie:52:x5.8+r.1', 'fluff:23:-:1:0', 'fluff:38:-:1:0']] },
      build(b, two) {
        const Y = .8, U = two ? 3.4 : 3.7, H = two ? 2.1 : 2.3, L = 11.8, R = 20.6, n = two ? 2 : 1, T = U + n * (H + .4) - .4; b.land('sleaze', box(L - .4, 26, 0, Y)); b.land('sleaze', [[L - .4, Y], [L, Y], [L, U - .4], [R, U - .4], [R, U], [L - .4, U]]); b.land('sleaze', box(R, R + .4, U, T)); b.land('sleaze', box(L, R + .4, T, T + .4)); b.panel(L, R, Y, U - .4, { c: HEIGHTS, lines: 1.1, bits: [['lamp9', 16.2, U - .7]] });
        for (let i = 0; i < n; i++) { const y = U + i * (H + .4); if (i) b.land('sleaze', box(L, R, y - .4, y)); b.panel(L, R, y, y + H, { c: HEIGHTS, lines: 1.1, bits: [['neon9', (L + R) / 2 - 1, y + H - .42, 'NO VACANCY', 0.32, '#ff4fa2', 4]] }); b.flasher9(19.8, y, { face: -1 }); for (const [k, x] of [['max', 13.4], ['wife', 15.1], ['max', 16.8]]) b.bot(k, x, y); }
        b.flasher9(13.2, Y, { face: 1, hpk: .4 }); for (const [k, x] of [['wife', 15.1], ['max', 16.7], ['wife', 18.3]]) b.bot(k, x, Y); b.fupa(25.1, Y, { dir: -1 }); b.land('sleaze', box(26, 26.5, 0, 8));
      }
    },
    tr70: {
      world: 2, name: 'All the Way Up', boss: true, q: 'quickie fluff fluff quickie fluff', tough: 1, star: ['shots', 3], pom: [33500, 37500], tip: 'There is a mirror on every ceiling',
      hints: ['A mirror on every ceiling: whatever happens downstairs happens on every floor. Every other time upside down.', 'On the second floor somebody opens his coat for a double. On the third floor somebody turns around for one. Both of them have to like where it is.', 'At the back of the bedroom, but not behind the one with the coat. Then quickly one through the second floor, and one in the back on the third.'],
      lines: [['a double on all three floors, then the second, then the third', 'quickie:7:x20', 'fluff:24:-:1:0', 'fluff:39:-:1:1']],
      two: { q: 'quickie fluff fluff fluff quickie', tough: 1, star: ['shots', 4], pom: [29500, 33500],
        hints: ['He has moved to the window on the second floor, and as long as his coat is shut nobody gets past him.', 'He opens it toward the double. If that is behind him, his back is all yours, and so is everybody he showed it to.', 'At the back of the bedroom again. Then two through the second floor, one right after the other: one for him and one for the rest. The third floor can wait.'],
        lines: [['a double at the back, twice through the second floor, once through the third', 'quickie:7:x20', 'fluff:24:-:1:0', 'fluff:24:-:1:0', 'fluff:39:-:1:1']] },
      build(b, two) {
        const G = .6, H = 2.75, L = 13.4, R = 25; b.land('sleaze', box(L - 1, R + .5, 0, G)); b.land('sleaze', box(R, R + .5, G, G + 3 * H)); for (let i = 0; i < 3; i++) { const y = G + i * H; b.panel(L, R, y, y + H - .4, { c: HEIGHTS, lines: 1.1, bits: [['lamp9', 16.6, y + H - .7], ['lamp9', 21.8, y + H - .7]] }); b.land('sleaze', box(L, R + (i === 2 ? .5 : 0), y + H - .4, y + H)); if (i < 2) b.mirror9(R - .3, y + H - .52, L + .6, y + H - .52); }
        b.bot('mini', 22.7, G); b.bot('sweeper', 24, G); for (const [k, x] of [['max', 15], ['wife', 17], ['max', 19]]) b.bot(k, x + (two ? 2 : 0), G + H); b.flasher9(two ? 14.2 : 23.6, G + H, { face: -1 }); b.guy('plowboy', 14.6, G + 2 * H, { hpk: .7 }); b.bot('wife', 17.4, G + 2 * H); b.bot('max', 19.4, G + 2 * H);
      }
    },
    /* ================ THE SHAFT ================ */
    tr71: {
      world: 3, name: 'Have a Seat', q: 'quickie quickie quickie quickie quickie', tough: 1, star: ['sat9', 3], pom: [18000, 22000], tip: 'She sits down on whatever is under her',
      hints: ['Those three are too much for a bunny. But Thunder Thighs jumps at a double, and she comes down right where it was, with everything she has got.', 'She always comes down straight. So what matters is what is under it.', 'One double over each of the three, and then one over the goo between two posts.'],
      lines: [['one over each of them, and then one over the goo', 'quickie:55:x19.9', 'quickie:58:x15.3:1:2', 'quickie:61:x10.9:1:2', 'quickie:60:x13.1:1:2'], ['over the goo right away', 'quickie:60:x13.1', 'quickie:58:x15.3:1:2', 'quickie:61:x10.9:1:2']],
      two: { q: 'quickie quickie quickie quickie', tough: 1, star: ['shots', 3], pom: [18000, 22000],
        hints: ['One of those posts is not made of rock. It is made of plaster.', 'It holds the one who is standing on it. It does not hold her.', 'The two on rock first. The one on plaster last: they go down together.'],
        lines: [['the two on rock, and then the one on plaster', 'quickie:55:x19.9', 'quickie:61:x10.9:1:2', 'quickie:57:x15.3:1:2'], ['the plaster one first', 'quickie:57:x15.3', 'quickie:55:x19.9:1:2', 'quickie:61:x10.9:1:2']] },
      build(b, two) {
        const X = [10.9, 15.3, 19.9], H = [2.6, 3.6, 2.4]; b.vat(two ? 13.7 : 11.8, two ? 16.9 : 14.4, 0, .7, { look: 'goo' }); b.land('shaft', box(22.4, 26, 0, 2.2)); b.thighs9(24.2, 2.2, { face: -1 });
        X.forEach((x, i) => { if (two && i === 1) { b.put('cast', x, 0, { w: 1.7, h: H[i] }); } else b.land('shaft', [[x - .8, 0], [x + .8, 0], [x + .9, H[i]], [x - .9, H[i]]]); b.guy('max', x, H[i], { hpk: 4 }); });
      }
    },
    tr72: {
      world: 3, name: 'Meet Me in the Middle', q: 'quickie quickie quickie', tough: 1, star: ['shots', 1], pom: [21500, 25500], tip: 'She comes from above. He comes from below',
      hints: ['Where Drilldo has been there is no floor. And she is standing on a lot of floor.', 'If he digs it away from under her, she comes down on top of him. That takes care of him. For her, there had better be something under the two of them.', 'One double, right over the chimney. She jumps there at once, and he takes his time.'],
      lines: [['a double right over the chimney', 'quickie:55:x16.6'], ['too far to the right: she sits in a hole', 'quickie:50:x22.6']],
      two: { q: 'fluff quickie quickie quickie', tough: 1, star: ['shots', 2], pom: [21500, 25500],
        hints: ['Somebody has pushed a rod up the chimney.', 'As long as it is up there, nobody goes down there.', 'The plunger on the porch pulls it down. Then a double right over the chimney.'],
        lines: [['the rod, and then a double over the chimney', 'fluff:0', 'quickie:55:x16.6:1:1'], ['no plunger: she lands on the rod', 'fluff:90', 'quickie:55:x16.6:1:1']] },
      build(b, two) {
        const Yv = 3.4, R = .8, K = Yv + R, c = 17; b.land('mine', [[8.6, 0], [15.5, 0], [15.5, Yv - R], [9.4, Yv - R], [9.4, K], [10.4, K], [10.4, K + 1.4], [8.6, K + 1.4]]); b.land('mine', [[18.5, 0], [26, 0], [26, K + 1.4], [24.6, K + 1.4], [24.6, K], [24.9, K], [24.9, Yv - R], [18.5, Yv - R]]); b.panel(15.5, 18.5, .3, Yv - R, { c: SHAFT, lines: 1 }); b.vat(15.5, 18.5, 0, .9, { look: 'goo' });
        b.veins([[10.6, Yv], [c, Yv], [23.8, Yv]], [[0, 1], [1, 2]], { r: R }); b.guy('drilldo', 10.6, Yv - .46, { node: 0, face: 1 }); b.bot('mini', 12.6, K); b.guy('sweeper', 14, K, { hpk: .6 }); b.thighs9(21.2, K, { face: -1 }); b.bot('mini', 23.4, K);
        if (two) { b.rod9(c, .5, 2.9, 2, 'A', { h: 2, raised: 1 }); b.land('shaft', box(7, 8.6, 0, 1.1)); b.plunger(7.7, 1.6, 'A'); }
      }
    },
    tr73: {
      world: 3, name: 'Put a Lid on It', q: 'quickie clod clod', tough: 1, star: ['shots', 2], pom: [10500, 14500], tip: 'One pipe, three holes. Somebody ought to plug one',
      hints: ['All three vents are on the same pipe. When one of them is plugged, the other two blow harder.', 'Nobody in there is a better plug than Thunder Thighs. And as soon as she is sitting, that rock goes up higher than the wall.', 'A double right over the middle vent. Then Chode knocks the rock to the right: over the wall, and onto the plug.'],
      lines: [['Thunder Thighs onto the vent, and the rock onto Thunder Thighs', 'quickie:54:x14.2', 'clod:48:-:1:4'], ['she plugs the vent on the right: the rock lands where nobody is', 'quickie:55:x18.9', 'clod:48:-:1:4']],
      two: { q: 'clod quickie clod clod', tough: 1, star: ['shots', 3], pom: [9000, 13000],
        hints: ['The wall has grown. One plug is not enough anymore.', 'Thunder Thighs is not the only one who is heavy. Chode could plug a vent, too.', 'Chode into the vent in front. A double over the one on the right. And then Chode knocks the rock over the wall: it is a lot higher up now.'],
        lines: [['two plugs, and the rock', 'clod:0', 'quickie:57:x16:1:1', 'clod:58:-:1:4'], ['one plug: the rock stays below the wall', 'clod:90', 'quickie:57:x16:1:1', 'clod:58:-:1:4']] },
      build(b, two) {
        const F = .3, P = two ? 10 : 15, h = P / 3, L = two ? 9.4 : 7.6, W = two ? 7.8 : 6.2, wall = (x, y) => b.land('shaft', box(x - .2, x + .2, 0, y)), V = two ? [8.4, 12, 16] : [10, 14.2, 18.9]; b.land('shaft', box(two ? 7 : 8.6, two ? 18 : 21.3, 0, F));
        b.vent9(V[0], F, 1.7, P); b.vent9(V[1], F, two ? 1.7 : 2, P); b.vent9(V[2], F, 2, P); const R = two ? V[1] : V[0], S = two ? V[2] : V[1]; b.rock9(R, F + h - .65, { w: 1.3, h: 1.3, strong: 9, heavy: 1.25 }); b.bot('mini', S, F + h - .25);
        if (two) { wall(7, 1); wall(9.9, 3); wall(14, W); wall(18, L); b.bot('mini', V[0], F + h - .25); b.land('shaft', box(19.6, 23.2, 0, 8.4)); b.thighs9(21.4, 8.4, { face: -1 }); }
        else { wall(8.6, 5.6); wall(12.1, W); wall(16.3, L); b.guy('wife', V[2], F + h - .3); b.blades(V[2], F + 8, 2); b.land('shaft', box(21.3, 25, 0, 8.4)); b.thighs9(23, 8.4, { face: -1 }); }
      }
    },
    tr74: {
      world: 3, name: 'It Still Gets Up', q: 'fluff quickie quickie fluff', tough: 1, star: ['shots', 2], pom: [13000, 17000], tip: 'Older than the planet, and it still works',
      hints: ['They sit in three holes in the road, where nobody can get at them. And Plowboy would only fall in on top of them.', 'The rods under them still work. They come up exactly as high as the road.', 'The plunger first. Then a double past the end of the road.'],
      lines: [['up with them, and then Plowboy', 'fluff:0', 'quickie:52:x24:1:1'], ['no plunger: he falls in on top of them', 'fluff:90', 'quickie:52:x24:1:1']],
      two: { q: 'fluff fluff quickie quickie fluff', tough: 1, star: ['shots', 3], pom: [13000, 17000],
        hints: ['One of them is up already, and two plungers move him.', 'Every plunger you hit sends some up and some down. In the end all three have to be up.', 'Both plungers, once each. Then a double past the end of the road.'],
        lines: [['both plungers, and then Plowboy', 'fluff:0', 'fluff:28', 'quickie:52:x24:1:1']] },
      build(b, two) {
        const Y = 3, C = Y + 2.4, R = 21.8, X = [13.2, 16.2, 19.2], D = 2.1; const P = [[8.6, 0], [R, 0], [R, Y]]; for (const x of X.slice().reverse()) P.push([x + 1.14, Y], [x + 1, Y - .09], [x + 1, .4], [x - 1, .4], [x - 1, Y - .09], [x - 1.14, Y]); P.push([8.6, Y]); b.land('shaft', P); b.land('shaft', box(11, R, C, C + .5)); b.panel(9, R, Y, C, { c: SHAFT, lines: 1.1, bits: [['neon9', 15.4, C - .45, 'MIND THE GAP', 0.34, '#8ff4ff', 4]] }); b.land('shaft', box(8.6, 9, Y, Y + 1.9));
        X.forEach((x, i) => { b.rod9(x, two && i === 1 ? Y - D : Y - D, 1.94, D, two ? 'AAB'[i] : 'A', { h: 1.4, raised: two && i === 1 ? 1 : 0 }); if (two && i === 1) b.also9('B'); b.bot(['mini', 'sweeper', 'mini'][i], x, two && i === 1 ? Y : Y - D); });
        b.guy('plowboy', 10.2, Y, { face: 1 }); b.vat(R, R + 2.8, 0, 2, { look: 'goo' }); b.land('shaft', box(R + 2.8, R + 3.4, 0, Y + .6)); b.land('shaft', box(7, 8.6, 0, 1.1)); b.plunger(7.7, 1.6, 'A'); if (two) { b.land('shaft', box(7.9, 8.6, 3.6, 4)); b.plunger(8.2, 4.5, 'B'); }
      }
    },
    tr75: {
      world: 3, name: 'Crush', boss: true, q: 'quickie quickie quickie quickie', tough: 1, star: ['sat9', 3], pom: [20000, 24000], tip: 'It takes one to crush one',
      hints: ['Nobody down here minds a bunny. And nothing is heavy enough for Thunder Thighs, except the other one.', 'If both of them jump at the same double, one of them is there first. The other one comes down on top of her.', 'One double over each post. The first one takes care of one of them as well. Then one over the goo for whoever is left.'],
      lines: [['a post, the other post, and then the goo', 'quickie:58:x13.6', 'quickie:56:x18.8:1:3', 'quickie:56:x16.2:1:2'], ['over the goo right away', 'quickie:56:x16.2', 'quickie:58:x13.6:1:3', 'quickie:56:x18.8:1:2']],
      two: { q: 'quickie quickie quickie quickie', tough: 1, star: ['sat9', 4], pom: [30000, 34000],
        hints: ['There are three of them now, and one of the posts is made of plaster.', 'Whoever comes down on plaster goes down with it. And so does everybody who comes down after her.', 'The two posts made of rock first. By then there is only one of them left, and she can have the plaster.'],
        lines: [['rock, rock, plaster', 'quickie:55:x13', 'quickie:60:x19.4:1:3', 'quickie:57:x16.2:1:2'], ['the plaster first: all three are gone, and two posts are not', 'quickie:57:x16.2', 'quickie:55:x13:1:3', 'quickie:60:x19.4:1:2']] },
      build(b, two) {
        const X = two ? [13, 16.2, 19.4] : [13.6, 18.8], H = two ? [2.8, 3.8, 2.8] : [3, 3.8]; b.land('shaft', box(8.6, 11.4, 0, 2.6)); b.land('shaft', box(21, 26, 0, 2.6)); b.vat(11.4, 21, 0, .7, { look: 'goo' }); b.thighs9(10, 2.6, { face: 1 }); b.thighs9(22.4, 2.6, { face: -1 }); if (two) b.thighs9(24.6, 2.6, { face: -1 });
        X.forEach((x, i) => { if (two && i === 1) b.put('cast', x, 0, { w: 1.7, h: H[i] }); else b.land('shaft', [[x - .95, 0], [x + .95, 0], [x + 1.05, H[i]], [x - 1.05, H[i]]]); b.guy('max', x, H[i], { hpk: 4 }); });
      }
    },
    tr76: {
      world: 3, name: 'Going Down Hard', q: 'quickie fluff quickie quickie', tough: 1, star: ['shots', 3], pom: [21000, 25000], tip: 'It holds everybody. Everybody else',
      hints: ['Those floors are ceiling tiles. They hold all of them, but they would not hold Thunder Thighs for a second.', 'There is a lid on top of the tower, and there is goo at the bottom. Whoever goes down there does not come back.', 'So first the one on the ledge. Then the lid, and then a double right over the tower.'],
      lines: [['the ledge, the lid, the tower', 'quickie:64:x11', 'fluff:0:-:1:1', 'quickie:55:x17:1:1'], ['the tower first: nobody left for the ledge', 'quickie:90', 'fluff:0:-:1:1', 'quickie:55:x17:1:1', 'quickie:64:x11:1:2']],
      two: { q: 'quickie fluff fluff quickie quickie', tough: 1, star: ['shots', 4], pom: [21000, 25000],
        hints: ['There is a second lid now, halfway down, and it does not belong to the same plunger.', 'If she is stopped halfway, the ones below her will never know she was there.', 'The ledge first, then both lids, and then a double right over the tower.'],
        lines: [['the ledge, both lids, the tower', 'quickie:64:x11', 'fluff:0:-:1:1', 'fluff:26', 'quickie:55:x17:1:1']] },
      build(b, two) {
        const x = 17, w = 3.4, T = 6.3; b.land('shaft', box(8.6, 12.6, 0, 3)); b.bot('max', 11, 3); b.vat(x - w / 2, x + w / 2, 0, .8, { look: 'goo' }); for (const d of [-1, 1]) b.land('shaft', box(x + d * (w / 2 + .25) - .25, x + d * (w / 2 + .25) + .25, 0, T)); b.panel(x - w / 2, x + w / 2, .8, T, { c: SHAFT, lines: 1 });
        [1.9, 3.4, 4.9].forEach((y, i) => { if (two && i === 1) { b.slider(x, y - .3, w, .3, 'B'); } else b.put('slab9', x, y - .3, { w: w - .06, h: .28 }); b.bot('mini', x - .75, y); b.bot(i === 1 ? 'mini' : 'sweeper', x + .6, y); });
        b.slider(x, T - .4, w, .4, 'A'); b.land('shaft', box(21, 26, 0, 3.8)); b.thighs9(23.2, 3.8, { face: -1 }); b.land('shaft', box(7, 8.6, 0, 1.1)); b.plunger(7.7, 1.6, 'A'); if (two) { b.land('shaft', box(8, 8.6, 3.4, 3.8)); b.plunger(8.3, 4.3, 'B'); }
      }
    },
    tr77: {
      world: 3, name: 'The Deep End', q: 'quickie quickie quickie', tough: 1, star: ['shots', 2], pom: [21500, 25500], tip: 'The farther from the glass, the deeper inside',
      hints: ['Everybody who lives in there believes in the reflection. And the farther a double is from the glass, the deeper inside it shows up.', 'That rock is right over Thunder Thighs, and Drilldo can dig out what it is lying on. But once she is gone, who takes care of the big bastard?', 'First a double far from the glass, right after you let go, so that it shows up over the big bastard. Then one close to the glass: she comes back, and he digs his way over to the rock.'],
      lines: [['deep in for the big one, and then back under the rock', 'quickie:10:x6.2', 'quickie:16:x12.3:1:3'], ['under the rock right away: nobody left for the big one', 'quickie:16:x12.3', 'quickie:10:x6.2:1:4']],
      two: { q: 'quickie quickie quickie quickie', tough: 1, star: ['shots', 2], pom: [23000, 27000],
        hints: ['Everything is the other way around, and the big bastard has brought his brother.', 'The rock is at the far end now. So the deepest one has to be the last one.', 'One double close to the glass, for the first of them. One a little farther away, for the second one. And then one right after you let go, so that it shows up under the rock.'],
        lines: [['one big one, the other big one, and back under the rock', 'quickie:14:x11.5', 'quickie:10:x9.6:1:3', 'quickie:12:x5.9:1:3'], ['one landing for two of them, and back under the rock', 'quickie:14:x10.7', 'quickie:12:x5.9:1:3'], ['under the rock right away', 'quickie:12:x5.9', 'quickie:14:x11.5:1:3', 'quickie:10:x9.6:1:3']] },
      build(b, two) {
        const M = 14, F = .8, Yv = 7, R = .8, E = two ? 23.6 : 25.4, rock = two ? E - 1.4 : 15.5, S = two ? 15.5 : 24; b.land('mine', [[M, 0], [E, 0], [E, 10.4], [M, 10.4], [M, 6], [M + .7, 6], [M + .7, 9.4], [E - .6, 9.4], [E - .6, F], [M, F]]); b.panel(M, E - .6, F, 9.4, { c: SHAFT, lines: 1, bits: [ad(two ? 18.4 : 19, 4.4, ['HARD HATS', 'MUST BE WORN'], '#e8b23a', 1.5, 1.7)] });
        b.mirror9(M + .1, F, M + .1, 6); b.veins([[S, 4.3], [S, Yv], [rock, Yv]], [[0, 1], [1, 2]], { r: R }); b.guy('drilldo', S, 4.3 - .46, { node: 0, face: two ? 1 : -1, rocks: 1 }); b.rock9(rock, Yv + R, { w: 1.5, h: 1.5, strong: 9, heavy: 1.6 });
        if (two) { b.thighs9(rock - .1, F, { face: -1 }); b.bot('max', 16.4, F); b.bot('max', 18.6, F); b.bot('mini', 17.4, Yv + R); b.bot('mini', 19.6, Yv + R); } else { b.thighs9(rock, F, { face: 1 }); b.bot('max', 21.6, F); b.bot('mini', 18, Yv + R); b.bot('sweeper', 19.8, Yv + R); b.bot('mini', 21.6, Yv + R); }
      }
    },
    tr78: {
      world: 3, name: 'Rolling Stoned', q: 'fluff fluff quickie clod clod', tough: 1, star: ['shots', 4], pom: [9000, 13000], tip: 'Mind the gap. Then mind the other gap',
      hints: ['The rock is the only thing in here that is heavy enough for her. It would roll all the way down, if it were not for two gaps.', 'There is a rod under each gap. And she is not standing where the rock comes down. Not yet.', 'Both plungers for the rods. Then a double right over the pit where the track ends. And then Chode gives the rock a push.'],
      lines: [['both rods, Thunder Thighs into the pit, and the rock', 'fluff:0', 'fluff:25:-:1:1', 'quickie:54:x21.6:1:1', 'clod:40:-:1:3'], ['only one rod: the rock ends up in the other gap', 'fluff:0', 'fluff:90', 'quickie:54:x21.6:1:1', 'clod:40:-:1:3']],
      two: { q: 'fluff fluff quickie clod clod', tough: 1, star: ['shots', 4], pom: [9000, 13000],
        hints: ['There is no pit at the end this time. So where else could a rock come down on somebody?', 'In a gap. One of the two has to be closed, and the other one has to stay open. But the first plunger moves both rods.', 'The first plunger, and then the second one, for the rod that goes down again. Then a double right over that gap, and then the rock.'],
        lines: [['both rods up, one down again, Thunder Thighs into the gap, and the rock', 'fluff:0', 'fluff:25:-:1:1', 'quickie:58:x17.6:1:1', 'clod:40:-:1:3'], ['both rods up: the rock rolls up against her, and that is all', 'fluff:0', 'fluff:90', 'quickie:58:x17.6:1:1', 'clod:40:-:1:3']] },
      build(b, two) {
        const T = 5.6, G = two ? [[12.4, 14.1], [16.2, 19.1]] : [[12.4, 14.1], [16.6, 18.3]], lev = [T - .42, T - 1.4], end = 20.2, D = 2.2, E = two ? T - 1.44 : T - 2.1; b.land('shaft', [[8.6, 0], [G[0][0], 0], [G[0][0], T - .38], [10.9, T + .02], [10.5, T + .1], [10, T + .05], [9.45, T + .16], [9.15, T + .16], [8.6, T - .5]]); b.land('shaft', [[G[0][1], 0], [G[1][0], 0], [G[1][0], T - 1.36], [G[0][1], T - .46]]); b.land('shaft', [[G[1][1], 0], [end, 0], [end, E], [G[1][1], T - 1.44]]);
        G.forEach(([a, c], i) => { const d = two && i ? 3.3 : D; b.rod9((a + c) / 2, lev[i] - d, c - a - .06, d, 'AB'[i], { h: 2.4 }); if (two && i === 1) b.also9('A'); b.land('shaft', box(a, c, 0, .3)); }); b.rock9(10, T + .07, { w: 1.3, h: 1.3, strong: 9, heavy: 1.25 });
        if (two) { b.land('shaft', box(end, 24.4, 0, 5.4)); b.thighs9(22.2, 5.4, { face: -1 }); b.bot('mini', 17.1, lev[1] - 3.3); b.bot('mini', 18.2, lev[1] - 3.3); } else { b.land('shaft', box(end, 23, 0, .8)); b.land('shaft', box(23, 26.4, 0, 3.7)); b.thighs9(24.8, 3.7, { face: -1 }); b.bot('mini', 15.3, T - .9); b.bot('mini', 19.2, T - 1.76); }
        b.land('shaft', box(7, 8.6, 0, 1.1)); b.plunger(7.7, 1.6, 'A'); b.land('shaft', box(7.9, 8.6, 3.3, 3.7)); b.plunger(8.2, 4.2, 'B');
      }
    },
    tr79: {
      world: 3, name: 'Social Climber', q: 'fluff quickie fluff quickie quickie', tough: 1, star: ['shots', 4], pom: [11500, 15500], tip: 'He is going places. One rod at a time',
      hints: ['Those three upstairs are too much for a bunny. But Plowboy would love to meet them.', 'Two rods, two floors. He is standing on the first one already.', 'The first plunger. Then a double over to the right, so that he drives onto the second rod. The second plunger. And then a double past the far end.'],
      lines: [['up, over, up, and out', 'fluff:0', 'quickie:48:x18:1:1', 'fluff:23:-:1:2', 'quickie:51:x25:1:1'], ['no plunger: he runs into the wall', 'fluff:90', 'quickie:48:x18:1:1', 'fluff:23:-:1:1', 'quickie:51:x25:1:1']],
      two: { q: 'fluff fluff quickie fluff quickie quickie', tough: 1, star: ['shots', 5], pom: [11500, 15500],
        hints: ['The first plunger moves both rods now.', 'So when he gets to the first floor, the second rod is up already, and it is a wall.', 'The first plunger, then the second one to get the rod back down. Then a double to the right, the second plunger again, and a double past the far end.'],
        lines: [['up, the other one down, over, up, and out', 'fluff:0', 'fluff:23:-:1:1', 'quickie:48:x18:1:1', 'fluff:23:-:1:2', 'quickie:51:x25:1:1']] },
      build(b, two) {
        const Y = [.9, 3.2, 5.5], a = 11.6, c = 17.2, w = 2.1; b.land('shaft', [[9.2, 0], [a - w / 2, 0], [a - w / 2, Y[0]], [9.2, Y[0]]]); b.land('shaft', [[a + w / 2, 0], [c - w / 2, 0], [c - w / 2, Y[1] - .08], [c - w / 2 - .12, Y[1]], [a + w / 2 + .12, Y[1]], [a + w / 2, Y[1] - .08]]); b.land('shaft', [[c + w / 2, 0], [24.2, 0], [24.2, Y[2]], [c + w / 2 + .12, Y[2]], [c + w / 2, Y[2] - .08]]);
        b.rod9(a, Y[0], w - .06, Y[1] - Y[0], 'A', { h: .9 }); b.guy('plowboy', a, Y[0], { face: 1 }); b.rod9(c, Y[1], w - .06, Y[2] - Y[1], 'B', { h: 2.6 }); if (two) b.also9('A'); b.land('shaft', box(8.8, 9.2, 0, 5.6));
        for (const [k, x] of [['sweeper', 19.6], ['max', 21], ['mini', 22.4]]) b.guy(k, x, Y[2], { hpk: 5 }); b.vat(24.2, 26.8, 0, 3.6, { look: 'goo' }); b.land('shaft', box(26.8, 27.4, 0, Y[2] + .6)); b.land('shaft', box(7, 8.8, 0, 1.1)); b.plunger(7.7, 1.6, 'A'); b.land('shaft', box(7.2, 8.8, 3.05, 3.35)); b.plunger(8.4, 3.85, 'B');
      }
    },
    tr80: {
      world: 3, name: 'Pop Goes the Governor', boss: true, q: 'fluff quickie fluff quickie quickie', tough: 1, star: ['multi', 5], pom: [33000, 37000], tip: 'He never comes out. But he does believe in mirrors',
      hints: ['He hides behind the glass, where no bunny gets at him. But every double in front of the glass shows up in there with him.', 'Two vents, one pipe. He cannot hold everything that is in it. But as long as the other vent is open, he only gets half.', 'The plunger opens the grate, and a double over that shaft brings Thunder Thighs down on the vent. Hit the plunger again to lock her in, or she leaps out for the next one. Then a double low in front of the shaft: its reflection is right over his vent.'],
      lines: [['the grate, the plug, the grate again, and the reflection', 'fluff:0', 'quickie:39:x11.8:1:1', 'fluff:0:-:1:3', 'quickie:34:x8.8:1:1'], ['she is not locked in, and leaps out again', 'fluff:0', 'quickie:39:x11.8:1:1', 'fluff:90:-:1:1', 'quickie:34:x8.8:1:3'], ['the reflection twice, and no plug: he is gone, and she is not', 'fluff:0', 'quickie:34:x8.8:1:1', 'fluff:90:-:1:1', 'quickie:34:x8.8:1:3']],
      two: { q: 'fluff zip quickie fluff quickie quickie', tough: 1, star: ['shots', 5], pom: [31500, 35500],
        hints: ['Somebody has turned the gas off. The panel for it is on the roof.', 'And his vent is right behind the glass now. So the double has to be right in front of the glass.', 'The plunger for the grate, and Shocker for the panel. Then Thunder Thighs into the shaft, and the plunger again, so she stays there. And then a double low between the shaft and the glass.'],
        lines: [['the grate, the gas, the plug, the grate again, and the reflection', 'fluff:0', 'zip:56:x23.4:1:1', 'quickie:39:x11.8:1:1', 'fluff:0:-:1:3', 'quickie:31:x14.4:1:1'], ['no gas', 'fluff:0', 'zip:90:-:1:1', 'quickie:39:x11.8:1:1', 'fluff:0:-:1:3', 'quickie:31:x14.4:1:1'], ['she is not locked in, and leaps out again', 'fluff:0', 'zip:56:x23.4:1:1', 'quickie:39:x11.8:1:1', 'fluff:90:-:1:1', 'quickie:31:x14.4:1:3']] },
      build(b, two) {
        const F = .3, P = 9, C = 11.8, M = 15.4, K = 8.3, E = 24.8, V2 = two ? 17.1 : 21.8, wall = (x0, x1, y0, y1) => b.land('shaft', box(x0, x1, y0, y1)); wall(9.6, E + .6, 0, F); wall(9.6, 10, F, 3.6); wall(13.5, 13.9, F, 3.6); wall(M - .1, E + .6, K, K + .5); wall(E, E + .6, F, K); b.panel(M, E, F, K, { c: ['#4a2440', '#2a1230'], lines: 1.3, bits: [['drape9', (M + E) / 2, K - 1.85, E - M - .5, 3.5], ['neon9', two ? 20.6 : 18.4, 2.9, 'DO NOT DISTURB', 0.42, '#ffb43a', 5]] });
        b.slider(11.75, 3.62, 4.1, .3, 'A', { look: 'grate9' }); b.mirror9(M, F, M, K); b.vent9(C, F, 2, P); b.vent9(V2, F, 2, P); b.guy('clench', two ? 21 : 18.6, 5.2, { holds: 1 }); b.thighs9(16.6, K + .5, { face: -1 }); b.bot('mini', two ? 19.4 : 20.2, K + .5); b.bot('sweeper', two ? 20.8 : 21.8, K + .5); if (two) b.console(23.6, K + .5, { gas: 1 }); else b.bot('mini', 23.4, K + .5); b.bot('mini', two ? 23.6 : 17.2, F);
        wall(7, 8.6, 0, 1.1); wall(8.6, 9, 0, 2.8); wall(7.5, 9, 2.8, 3.1); b.plunger(7.7, 1.6, 'A');
      }
    }
  };
  /* ---------------- the lessons: one small scene for everything that is new, like the ones in rectall_levels.js ---------------- */
  const D = (place, q, o, build) => ({ id: 'demo', world: W + place, name: '', q, ...o, build }), slab = (b, look, ...a) => b.land(look, box(...a));
  Object.assign(Levels.DEMOS, {
    ears: D(0, 'fluff', { shot: [-2.187, -0.711], len: 5.4 }, b => { b.pill('pink', 8.8, 3.9); b.guy('plowboy', 11, 0, { face: 1 }); b.bot('mini', 13, 0); b.bot('sweeper', 14.4, 0); slab(b, 'clinic', 20, 20.5, 0, 3.4); }),
    matron: D(0, 'quickie', { shot: [-2.211, -0.634], tap: 1.0, len: 5 }, b => { b.matron9(10.6, 0, 'red', { face: 1 }); b.bot('mini', 13, 0); b.bot('mini', 14.4, 0); b.bot('sweeper', 15.8, 0); }),
    gas3: D(0, 'fluff', { shot: [-2.147, -0.824], tap: 0.75, len: 5.4 }, b => { b.pill('green', 8.8, 3.9); slab(b, 'clinic', 13.4, 13.8, 0, 4.6); slab(b, 'clinic', 13.8, 18.4, 0, 1.4); b.bot('mini', 15.4, 1.4); b.bot('mini', 16.8, 1.4); }),
    mirror: D(0, 'quickie', { shot: [-2.278, -0.320], tap: 0.3, len: 5 }, b => { b.land('clinic', [[12, 0], [23, 0], [23, 4], [12, 4], [12, 3.6], [22.6, 3.6], [22.6, .4], [12, .4]]); b.panel(12, 22.6, .4, 3.6, { c: CLINIC, lines: 1.1 }); b.mirror9(12.1, .4, 12.1, 3.6); b.guy('plowboy', 13.6, .4, { face: -1 }); b.bot('mini', 16, .4); b.bot('sweeper', 17.4, .4); }),
    sarge: D(1, 'quickie', { shot: [-2.161, -0.787], tap: 0.6, len: 4.6 }, b => { b.sarge9(18.6, 0, { face: 1 }); b.bot('mini', 12.2, 0); b.bot('sweeper', 13.6, 0); b.bot('mini', 15, 0); }),
    plate: D(1, 'fluff quickie', { shot: [-2.300, -0.000], shot2: [-2.211, -0.634], tap: 0.6, gap: 2, len: 5 }, b => { b.land('customs', [[10.4, 0], [21, 0], [21, .3], [10.4, .3]]); b.plate9(13.2, .72, 90, 1.5, { by: 'A', to: -45 }); b.land('customs', [[11.2, 3.4], [11.9, 3.4], [11.9, 6.8], [14.5, 6.8], [14.5, 3.4], [15.2, 3.4], [15.2, 7.2], [11.2, 7.2]]); b.put('slab9', 13.2, 3.5, { w: 2.6, h: .3 }); b.bot('mini', 12.7, 3.8); b.bot('mini', 13.7, 3.8); b.sarge9(18, .3, { face: 1 }); slab(b, 'customs', 7, 8.6, 0, 1.1); slab(b, 'customs', 8.6, 9, 0, 2.6); b.plunger(7.7, 1.6, 'A'); }),
    bottle: D(1, 'fluff', { shot: [-2.278, -0.320], len: 4.4 }, b => { slab(b, 'customs', 9.4, 11.8, 0, 1.4); b.bottle9(10.6, 1.4, 0); slab(b, 'customs', 11.8, 19.4, 0, .9); b.put('cast', 13.4, .9, { w: .4, h: 2.2 }); b.bot('mini', 15, .9); b.bot('max', 16.8, .9); slab(b, 'customs', 19.4, 19.9, 0, 4); }),
    flasher: D(2, 'quickie fluff', { shot: [-2.278, -0.320], shot2: [-2.287, -0.240], tap: 0.45, gap: 1, len: 5 }, b => { b.bot('max', 12.6, 0); b.bot('max', 14.4, 0); b.flasher9(18, 0, { face: -1 }); }),
    thighs: D(3, 'quickie', { shot: [-2.211, -0.634], tap: 0.7, len: 5 }, b => { b.bot('mini', 12.4, 0); b.bot('max', 13.8, 0); slab(b, 'shaft', 17.4, 20.6, 0, 1.2); b.thighs9(19, 1.2, { face: -1 }); }),
    rods: D(3, 'fluff quickie', { shot: [-2.300, -0.000], shot2: [-1.992, -1.150], tap: 1.1, gap: 2.4, len: 5 }, b => { const Y = 2.6; slab(b, 'shaft', 7, 8.6, 0, 1.1); b.plunger(7.7, 1.6, 'A'); b.land('shaft', [[8.6, 0], [13, 0], [13, Y - .08], [12.88, Y], [8.6, Y]]); b.land('shaft', [[15, 0], [20, 0], [20, Y], [15.12, Y], [15, Y - .08]]); b.rod9(14, .4, 1.94, Y - .4, 'A', { h: 1.6 }); b.guy('plowboy', 11, Y, { face: 1 }); b.bot('mini', 16.6, Y); b.bot('sweeper', 18, Y); })
  });

  /* where they go: after the last one that belongs to the same place. Every level that was there before keeps its number, so not a brick of it moves */
  Levels.defs.forEach((d, i) => { if (d.world >= W && d.n9 === undefined) d.n9 = i; });
  const SET = {}; for (const id in FORTS) { const { world, name, boss, ...f } = FORTS[id], w = W + world; let at = Levels.defs.length; while (at > 0 && Levels.defs[at - 1].world > w) at--; Levels.defs.splice(at, 0, { id, world: w, name, ...(boss ? { boss: true } : {}), build: f.build, q: f.q, n9: 3000 + +id.slice(2) }); SET[id] = f; }
  { const n = 'rectall3'; Levels.batch(n, SET); delete Levels.built[n]; }
  return Levels;
});
