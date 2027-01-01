/* Dust-Up: Total Rectall. The seventh campaign: four places, five forts each, both rounds of each side by side, and everything about a fort written beside it, the way clock1.js does it. */
(function (root, make) {
  if (typeof module === 'object' && module.exports) make(require('./levels.js'), require('./sim.js'));
  else make(root.Levels, root.Sim);
})(typeof globalThis !== 'undefined' ? globalThis : this, function (Levels, Sim) {
  'use strict';
  const { cos, sin, PI, min, max } = Math, rep = (n, f) => { for (let i = 0; i < n; i++) f(i); };
  const W = Levels.WORLDS.length;                                               // wherever the last place of the last campaign was, these four come after it
  Levels.WORLDS.push(
    { key: 'rectall', name: 'Rectall, Inc.', camp: 6 },
    { key: 'customs', name: 'Nothing to Declare', camp: 6 },
    { key: 'heights', name: 'Venereal Heights', camp: 6 },
    { key: 'shaft', name: 'The Shaft', camp: 6 }
  );
  /* the back walls, one pair of colors for every place, and what hangs on them */
  const CLINIC = ['#3f7f92', '#2b5b6c'], CUSTOMS = ['#7a4a52', '#573640'], HEIGHTS = ['#4a2a5c', '#2e173e'], SHAFT = ['#3a2a4e', '#231733'], ad = (x, y, a, c, w = 1.15, h = 1.55, pic) => ['post9', x, y, a, w * 1.3, h * 1.25, c, pic];
  const box = (x0, x1, y0, y1) => [[x0, y0], [x1, y0], [x1, y1], [x0, y1]];
  const FORTS = {
    tr1: {
      world: 0, name: 'No Eyes in His Ass', q: 'quickie fluff quickie', tough: 2.5, star: ['multi', 3], pom: [8000, 12000], tip: 'He only ever watches his front',
      hints: ['He charges at whatever he sees. He isn’t a big thinker.', 'Quickie can be in two places at once. Put one of them behind him.', 'Over the roof, and tap when he drops into the yard. Then take Plowboy from behind.'],
      lines: [['a ghost in the yard, then his behind', 'quickie:22:l.3', 'fluff:-3'], ['the same, over the top', 'quickie:70:l.2', 'fluff:-3'], ['a ghost in front of him: he comes out to play, and keeps his plow to you', 'quickie:20:.3', 'fluff:-3', 'quickie:-3']],
      two: { q: 'quickie quickie fluff', tough: 1, star: ['shots', 2], pom: [10000, 14000], hints: ['Two of them, back to back. Each one minds the other’s ass.', 'They both have to go for him. On this side of the house they only get in each other’s way. So how about the other side?', 'Throw Quickie over the whole house and tap when he comes down. The first one rams the second, and then his own behind is all yours.'], lines: [['a ghost beyond the pair of them, then the last behind', 'quickie:61:x25', 'quickie:-3'], ['the same, with the tap after he has come down', 'quickie:60:l.05', 'quickie:-3', 'fluff:-3'], ['a ghost on this side: only half of it works', 'quickie:8:.66', 'quickie:-3', 'fluff:-3']] },
      build(b, two) {
        b.placard(['STAFF ENTRANCE', two ? 'BOTH REARS ARE IN USE' : 'PLEASE USE THE REAR'], 6.35, 0, 4, 2.15, { b: 1.3 });
        const H = 2.25, T = 2.85, C = CLINIC;
        if (!two) {
          b.panel(10.4, 20.9, 0, T, { c: C, lines: 1.1, bits: [ad(18.2, 1.5, ['BUTTE', 'OPEN ALL YEAR'], '#3fa8c8', 1.2, 1.7, 'moon9')] }); b.land('clinic', box(10.4, 16.4, H, T)); b.land('clinic', box(20.2, 20.9, 0, 3.4));
          b.guy('plowboy', 11.5, 0); b.bot('mini', 13.3, 0); b.bot('mini', 14.5, 0); b.bot('mini', 15.7, 0);
        } else {
          b.panel(10.4, 21.6, 0, T, { c: C, lines: 1.1, bits: [ad(16.4, 1.5, ['URANUS', 'COME ON IN'], '#c85a9a', 1.2, 1.7, 'moon9')] }); b.land('clinic', box(10.4, 15.6, H, T)); b.land('clinic', box(17.2, 21.6, H, T)); b.land('clinic', box(26.4, 27, 0, 2.2));
          b.guy('plowboy', 11.5, 0); b.bot('mini', 13.4, 0); b.bot('mini', 18.8, 0); b.guy('plowboy', 20.5, 0, { face: 1 });
        }
      }
    },
    tr2: {
      world: 0, name: 'A Hard Pill to Swallow', q: 'fluff fluff fluff', tough: 1, star: ['shots', 2], pom: [9500, 13500], tip: 'Blue makes you hard. Red gives you the runs',
      hints: ['Two pills, two patients. Somebody is about to get the wrong one.', 'Blue makes you hard, and a hard bunny goes through plaster. Red gives you the runs, and nobody wants that indoors.', 'Fly through the blue one yourself and into the plaster. Then ring for the nurse, and he gets the red one.'],
      lines: [['take the blue one yourself, then call the nurse', 'fluff:28', 'fluff:-6'], ['the nurse first: he gets the blue one', 'fluff:-6', 'fluff:28', 'fluff:28']],
      two: { q: 'fluff fluff fluff', tough: 1, star: ['shots', 1], pom: [9500, 13500], hints: ['Same pills, but this time it is the other way around.', 'Three holes in a row, and you fly in a curve. What makes you go dead straight?', 'Fly through the red one, and you run dead straight through all three holes to the nurse. He gets the blue one.'], lines: [['take the red one, straight through the holes', 'fluff:32.4']] },
      build(b, two) {
        b.placard(two ? ['TAKE WITH FOOD', 'AND STAY NEAR A TOILET'] : ['PHARMACY', 'TAKE TWO AND CALL A PLUMBER'], 6.35, 0, 4, 2.15, { b: 1.3 });
        const S = 11.6;
        if (!two) {
          b.pill('blue', S, 5.3, { by: 'A' }); b.pill('red', S, 6.8, { by: 'A' }); b.plunger(12.1, 1.3, 'A');
          b.land('clinic', [[10.4, 3.5], [12.95, 2.7], [12.95, 3.1], [10.4, 3.9]]);
          b.land('clinic', [[12.5, 0], [12.9, 0], [12.9, 2.7], [12.5, 2.7]]);
          b.land('clinic', [[13.75, 2.7], [20.4, 2.7], [20.4, 6.65], [16.6, 6.65], [16.6, 6.3], [20, 6.3], [20, 3.1], [13.75, 3.1]]); b.land('clinic', box(20, 20.4, 0, 2.7));
          b.panel(16.6, 20, 3.1, 6.3, { c: CLINIC, lines: 1.1, bits: [['eye9', 18.6, 5.15, .55]] }); b.panel(12.9, 20, 0, 2.7, { c: CLINIC, lines: 1.1, bits: [ad(16.8, 1.6, ['WASH', 'YOUR HANDS, YOU ANIMAL'], '#e07a5a', 1, 1.4)] }); b.sock(22.6, 4.6);
          b.put('cast', 16.86, 3.1, { w: .5, h: 3.18 }); b.bot('mini', 18.1, 3.1); b.bot('mini', 19.2, 3.1);
          b.guy('sweeper', 13.7, 0, { runs: 1 }); b.bot('mini', 15.9, 0); b.bot('sweeper', 17.8, 0);
        } else {
          b.pill('red', 10.2, 5.9, { by: 'A' }); b.pill('blue', 10.2, 7.6, { by: 'A' }); b.plunger(21.9, 8.4, 'A');
          b.land('clinic', [[9.1, 3.7], [11.75, 2.7], [11.75, 3.1], [9.1, 4.1]]); b.land('clinic', box(11.3, 11.7, 0, 2.7));
          const hole = (x, y, h) => { b.land('clinic', box(x - .2, x + .2, 3.1, y - h / 2)); b.land('clinic', box(x - .2, x + .2, y + h / 2, y + h / 2 + 1.2)); };
          b.land('clinic', box(12.5, 22.6, 2.7, 3.1)); b.land('clinic', box(22.2, 22.6, 0, 2.7)); hole(13.6, 6.62, 1.7); hole(17, 7.34, 1.7); hole(20.4, 8.06, 1.7); b.land('clinic', [[13.4, 8.67], [23.3, 10.77], [23.3, 11.12], [13.4, 9.02]]);
          b.panel(11.7, 22.2, 0, 2.7, { c: CLINIC, lines: 1.1, bits: [['eye9', 17.6, 1.5, .5], ad(20.2, 1.5, ['FLUSH', 'TWICE. IT’S A LONG WAY'], '#e07a5a', 1, 1.4)] }); b.guy('sweeper', 12.3, 0, { tube: 1 }); b.bot('mini', 14, 0); b.bot('mini', 15, 0);
        }
      }
    },
    tr3: {
      world: 0, name: 'It All Comes Back Up', q: 'fluff fluff fluff', tough: 1, star: ['shots', 1], pom: [3000, 7000], tip: 'Whatever has a sticker on it can be recalled',
      hints: ['Whatever has a sticker on it goes back exactly the way it came.', 'The ball rolls under them and takes the leg out. On its way back, they’re lying in the way.', 'Push the ball. When they’re on the floor, hit Recall.'],
      lines: [['the ball, then Recall', 'fluff:18', 'fluff:29:-:1:3'], ['both in one go: push the ball, and hump on up to Recall while it rolls', 'fluff:23.6:1.2'], ['Recall first, which does nothing, and then the right way around', 'fluff:29.5', 'fluff:16', 'fluff:29.5:-:1:3']],
      two: { q: 'fluff fluff fluff fluff', tough: 1.7, star: ['onecall', 0], pom: [3000, 7000], hints: ['The shelf has a sticker on it too. All they get is a free ride back up.', 'Unless there’s something over their heads by then.', 'Push the ball. When they’re down, shut the lid with the plunger on the roof. Then hit Recall.'], lines: [['the ball, the lid, then Recall', 'fluff:18', 'fluff:20:-:1:3', 'fluff:38:-:1:2'], ['the ball, then Recall, and the same again: up and down they go, and nothing comes of it', 'fluff:18', 'fluff:38:-:1:3', 'fluff:18:-:1:3', 'fluff:38:-:1:3']] },
      build(b, two) {
        b.placard(two ? ['PRODUCT RECALL', 'IF IT FELL ON YOU, KEEP IT'] : ['SATISFACTION GUARANTEED', 'OR WE TAKE IT BACK'], 6.15, 0, 3.6, 2.15, { b: 1.3 });
        const F = .6, Q = 3.1;
        b.land('clinic', [[8, 0], [21, 0], [21, .02], [19.6, .02], [19.6, F], [13.4, F], [12.4, .85], [11.5, 1.45], [10.6, 2.25], [9.85, 2.95], [9.5, 3.2], [9.2, Q], [8, Q]]);
        b.land('clinic', [[13.3, 2.3], [13.6, 2.3], [13.6, 3.1], [21, 3.1], [21, 0], [21.6, 0], [21.6, 3.6], [13.3, 3.6]]);
        b.panel(13.6, 21, F, 3.1, { c: CLINIC, lines: 1.1, bits: [ad(two ? 19.7 : 19.6, 1.95, ['MARS', 'BEND OVER AND SEE IT'], '#e8503c', 1.1, 1.6)] }); if (!two) b.sock(23, 2.6);
        b.put('bowling', 8.75, Q); b.tag();
        if (!two) {
          b.flap(14.7, 2.2, 0, { w: 3, h: .2, at: -1, lo: -1.2, hi: .02 }); b.put('stick', 17.45, F, { w: .18, h: 2.1 - F });
          b.bot('mini', 15.7, 2.3); b.bot('mini', 16.8, 2.3); b.recall(17.5, 5.2);
        } else {
          for (const x of [14.75, 18.15]) { b.latch(x, 1.86, .3, .16, 'B'); b.tag(); } b.put('gurney', 16.45, 1.94, { w: 3.6, h: .2 }); b.tag(); b.slow(.18);
          b.bot('mini', 15.7, 2.14); b.bot('mini', 17, 2.14); b.bell(20.4, .5, 'B', .7);
          b.slider(16.45, 1.64, 3.3, .16, 'L', { open: 1 }); b.plunger(13.6, 4.3, 'L'); b.recall(19.2, 7.2);
        }
      }
    },
    tr4: {
      world: 0, name: 'Just the Tip, Driver', q: 'fluff clod fluff', tough: 1, star: ['multi', 3], pom: [5500, 9500], tip: 'He takes anybody who gets in. So does the cab',
      hints: ['He takes whoever gets in as far as the road goes, and then he throws them out.', 'He won’t drive through a barrier. He has his rating to think about.', 'Open the barrier with the plunger upstairs. Then drop Chode onto the back seat.'],
      lines: [['open the barrier, then take the cab', 'fluff:27', 'clod:-1'], ['take the cab first: he only gets as far as the barrier', 'fluff:-1', 'clod:-1:-:1:4', 'fluff:27']],
      two: { q: 'fluff fluff clod clod', tough: 1, star: ['shots', 3], pom: [4500, 8500], hints: ['He never checks what you put in the back.', 'Plaster is no match for a suitcase.', 'Open the barrier. Cut the rope, and the suitcase rides first. Then Chode.'], lines: [['the barrier, the luggage, then the passenger', 'fluff:27', 'fluff:51', 'clod:-2:-:1:3'], ['the passenger before the luggage: the plaster holds', 'fluff:27', 'fluff:-2', 'clod:-2:-:1:4']] },
      build(b, two) {
        b.placard(['TAXI STAND', two ? 'BAGS RIDE FIRST' : 'NO TIP TOO SMALL'], 6.35, 0, 4, 2.15, { b: 1.3 });
        const E = 17.2;
        b.panel(19.4, 23.4, .8, 5, { c: CLINIC, lines: 1.1, bits: [['eye9', 20.6, 3.6, .5], ad(22.3, 3.3, ['NEXT!', 'TAKE A NUMBER. NO. 2'], '#c85a9a', 1.1, 1.6)] });
        b.cab(10.3, 0, E, { v: 8.4, u: 1.8 });
        b.land('clinic', [[12.2, 2.7], [18.7, 2.7], [18.7, 3.3], [12.5, 3.3], [12.5, 3.7], [12.2, 3.7]]); b.slider(14.6, 0, .34, 2.7, 'A'); b.plunger(16.4, 4.5, 'A');
        b.land('clinic', [[18.7, 0], [23.4, 0], [23.4, .8], [19.4, .8], [19.4, 1.1], [18.7, 1.1]]); b.land('clinic', [[18.1, 3.3], [18.7, 3.3], [18.7, 5], [23.4, 5], [23.4, 0], [24, 0], [24, 5.6], [18.1, 5.6]]);
        if (two) { b.bot('mini', 20.6, .8); b.bot('mini', 21.7, .8); b.bot('mini', 22.8, .8); } else { b.bot('mini', 20.4, .8); b.bot('sweeper', 21.6, .8, { hpk: .62 }); b.bot('mini', 22.8, .8); }
        if (two) { b.put('cast', 19.1, 1.1, { w: .34, h: 1.6 }); b.hang('trunkcase', 9.74, 5.8, 9.2, { two: false }); }
      }
    },
    tr5: {
      world: 0, name: 'Trophy Wife', boss: true, q: 'quickie fluff quickie fluff', tough: 1, star: ['ghosts', 1], pom: [7000, 11000], tip: 'She never looks up',
      hints: ['She slides away from anything with ears. And nothing sticks to her. She has had work done.', 'She can’t tell Quickie from his double. Whichever side it is on, she goes the other way.', 'Leave a double beyond her, and she slides in under the chandelier. Then cut the rope.'],
      lines: [['a ghost on her far side, then the chandelier', 'quickie:69:x21', 'fluff:42'], ['the chandelier first', 'quickie:-4', 'fluff:42', 'quickie:69:x21', 'fluff:44']],
      two: { q: 'fluff quickie fluff quickie fluff', tough: 1, star: ['shots', 3], pom: [10000, 14000], hints: ['Two wives and one chandelier. He has promised it to both of them.', 'Each one slides away from whoever is nearest. So come at them from both ends.', 'Scare the near one from this side, and the far one from beyond her. When they meet in the middle, cut the rope.'], lines: [['push them together from both sides, then the chandelier', 'fluff:-3', 'quickie:62.5:x24', 'fluff:40'], ['only one of them under it', 'fluff:88', 'quickie:62.5:x24', 'fluff:40'], ['the near one, and hope for the best', 'fluff:-3', 'quickie:88', 'fluff:42']] },
      build(b, two) {
        b.placard(two ? ['MIND THE WIVES', 'THEY HAVE NOT MET'] : ['MIND THE WIFE', 'FRESHLY WAXED'], 6.35, 0, 4, 2.15, { b: 1.3 });
        const R = two ? 25.6 : 23.6; b.panel(10.2, R, 0, 9.4, { c: ['#5a3a5c', '#3b2440'], lines: 1.4, bits: [['mars9', 12.4, 6.6, 2, 2.6], ['mars9', R - 2.2, 6.6, 2, 2.6], ad(two ? 15.4 : 17.4, 6.9, ['HER EX', 'HE PAID FOR ALL THIS'], '#a87a3a', 1.5, 2)] }); if (!two) b.sock(12.5, 3.7); b.land('clinic', box(R, R + .6, 0, two ? 2.4 : 4)); b.land('clinic', box(9.4, 9.7, 0, .6));
        if (!two) { b.guy('wife', 17.6, 0); b.hang('lustre', 15.2, 3.6, 8.6, { w: 2.2, h: 1.1, two: false }); }
        else { b.guy('wife', 15.4, 0); b.guy('wife', 21.8, 0); b.hang('lustre', 18.6, 3.6, 7.9, { w: 3.3, h: 1.1, two: false }); }
      }
    },
    tr6: {
      world: 1, name: 'Just Big-Boned', q: 'fluff clod fluff', tough: 1, star: ['shots', 2], pom: [5500, 9500], tip: 'Bones fall through bars. For about a second',
      hints: ['Past the gate you are nothing but bones, for about a second.', 'Bones fall through bars. Where you touch down is where you go in.', 'Fluffer low and fast through the gate, and she drops into the far cell. With Chode, tap the moment he’s through.'], lines: [['through the gate and into both cells', 'fluff:21:.5', 'clod:30:x13']],
      two: { q: 'fluff fluff fluff', tough: 1, star: ['shots', 2], pom: [5500, 9500], hints: ['There’s a plank over his head this time. You are too light for it.', 'The gate doesn’t care who comes through. Even a ball has bones, apparently.', 'Push the ball through the gate first. Then go through it yourself, a little flatter.'], lines: [['the ball first, then yourself', 'fluff:38', 'fluff:36.5']] },
      build(b, two) {
        b.placard(['X-RAY', two ? 'STILL NOT YOUR BEST SIDE' : 'LEAVE YOUR MEAT AT THE DOOR'], 6.35, 0, 4, 2.15, { b: 1.3 });
        const Y = 4.2;
        if (!two) {
          b.land('customs', box(11.6, 12.2, 0, Y + .2)); b.bars(12.2, 21, Y, Y + .2); b.land('customs', box(21, 21.6, 0, 7)); b.land('customs', box(15.6, 16, 0, 3));
          b.panel(12.2, 21, 0, Y, { c: CUSTOMS, lines: 1.2, bits: [ad(14, 2.6, ['SMILE', 'WE SEE EVERYTHING'], '#3fa8c8', 1.3, 1.8), ['lamp9', 18.4, 3.7]] }); b.sock(19.2, 7.2); b.xgate(12.9, Y + .2, 2.5); b.bot('sweeper', 14, 0); b.bot('mini', 19, 0); b.bot('mini', 20.2, 0, { hpk: .7 });
        } else {
          b.land('customs', [[8.6, 0], [12.2, 0], [12.2, Y + .2], [11.7, Y + .35], [10.8, 5.1], [10.35, 5.32], [10.05, 5.2], [8.6, 5.2]]); b.bars(12.2, 22, Y, Y + .2); b.land('customs', box(22, 22.6, 0, 7)); b.land('customs', box(16.8, 17.2, 0, 2.6));
          b.panel(12.2, 22, 0, Y, { c: CUSTOMS, lines: 1.2, bits: [ad(19.4, 2.7, ['NO LIQUIDS', 'SWALLOW IT NOW'], '#c85a9a', 1.4, 1.8), ['lamp9', 15, 3.7]] }); b.xgate(13, Y + .2, 3.2); b.put('bowling', 9.4, 5.2);
          b.bot('sweeper', 15.1, 0); for (const x of [13, 16.35]) b.put('block', x, 0, { w: .4, h: 1 }); b.put('plank', 14.7, 1, { w: 3.7, h: .26, strong: 1.5 }); b.bot('mini', 18.8, 0); b.bot('mini', 20, 0, { hpk: .75 });
        }
      }
    },
    tr7: {
      world: 1, name: 'A Thorough Pat Down', q: 'quickie quickie fluff fluff', tough: 1, star: ['boned', 4], pom: [9500, 13500], tip: 'Whatever’s under him turns to bones',
      hints: ['He frisks anybody he sees, and whatever is under him turns to bones.', 'His friends are standing on a grating. Bones go through gratings.', 'Leave a double on the roof over one pair, and then over the other. He goes last.'], lines: [['over one pair, over the other, then him', 'quickie:33:x15', 'quickie:36:x19.8:1:4', 'fluff:15:-:1:5']],
      two: { q: 'quickie quickie fluff fluff fluff', tough: 1, star: ['shots', 4], pom: [9500, 13500], hints: ['There’s a safe on that grating, and two of them right under it.', 'The other two are behind bars. There’s only one way through bars around here, and he’s holding it.', 'A double over the safe. Then one just this side of the bars, and while he’s busy with it, fly through his beam yourself.'], lines: [['the safe, then through his cone, then him', 'quickie:33:x14.6', 'quickie:38:x16.5:1:4', 'fluff:34:-:1:0', 'fluff:14:-:1:5']] },
      build(b, two) {
        b.placard(two ? ['CAVITY SEARCH', 'ALL CAVITIES WELCOME'] : ['ANYTHING TO DECLARE?', 'HE WILL FIND IT'], 6.35, 0, 4, 2.15, { b: 1.3 });
        if (!two) {
          b.land('customs', box(12.4, 13, 0, 5.3)); b.land('customs', box(21.4, 22, 0, 5.3)); b.land('customs', box(13, 21.4, 4.9, 5.3)); b.bars(13, 21.4, 2.6, 2.8); b.vat(13, 21.4, 0, .9, { look: 'shred' });
          b.panel(13, 21.4, .9, 4.9, { c: CUSTOMS, lines: 1.2, bits: [ad(17.6, 3.9, ['RELAX', 'IT GOES EASIER'], '#3fa8c8', 1.4, 1.4)] }); b.bot('mini', 14.9, 2.8); b.bot('mini', 16.1, 2.8); b.bot('sweeper', 19.1, 2.8); b.bot('mini', 20.4, 2.8); b.guy('patdown', 9.6, 2.9);
        } else {
          b.land('customs', box(12.2, 12.8, 0, 5.3)); b.land('customs', box(17, 17.6, 0, 5.3)); b.land('customs', box(12.8, 22.6, 4.9, 5.3)); b.bars(12.8, 17, 2.8, 3); b.put('anvil', 14.8, 3, { w: 1.9, h: 1.15 });
          b.panel(12.8, 17, 0, 4.9, { c: CUSTOMS, lines: 1.2 }); b.panel(17.6, 22.6, 0, 4.9, { c: CUSTOMS, lines: 1.2, bits: [ad(20.1, 2.9, ['REPORT', 'ANY SUSPICIOUS PACKAGE'], '#e07a5a', 1.6, 2.2)] }); b.panel(18.6, 22, 5.3, 7.7, { c: CUSTOMS, lines: 1.2 });
          b.bot('mini', 14.2, 0); b.bot('mini', 15.4, 0);
          b.bars(18.4, 18.6, 5.3, 7.7); b.land('customs', [[18.4, 7.7], [22, 7.7], [22, 5.3], [22.6, 5.3], [22.6, 8.1], [18.4, 8.1]]); b.bot('mini', 20, 5.3); b.bot('sweeper', 21.2, 5.3); b.guy('patdown', 9.6, 2.9);
        }
      }
    },
    tr8: {
      world: 1, name: 'Two Inches', q: 'fluff fluff fluff', tough: 1, star: ['multi', 4], pom: [7000, 11000], tip: 'Everybody wants to see a talking head',
      hints: ['Everybody loves a talking head. They come from all over the yard to listen.', 'He talks for a while, and then he loses his. By then they should be close.', 'Open the hatch in the roof with the plunger. Then roll him in.'], lines: [['open the yard, then roll the head in', 'fluff:37', 'fluff:10'], ['the head first', 'fluff:10', 'fluff:37', 'fluff:10']],
      two: { q: 'fluff fluff fluff fluff', tough: 1, star: ['shots', 3], pom: [7000, 11000], hints: ['One plunger works the hatch and both of the doors.', 'When the hatch is open, they can’t get to him. When it’s shut, he can’t get in.', 'Open the hatch, roll him in, and hit the plunger again right away, before he’s done talking.'], lines: [['open, roll it in, and open for them', 'fluff:37', 'fluff:10', 'fluff:37:-:1:0']] },
      build(b, two) {
        b.placard(two ? ['LENGTH OF YOUR STAY?', 'STILL TWO INCHES'] : ['PURPOSE OF YOUR VISIT?', 'TWO INCHES'], 6.35, 0, 4, 2.15, { b: 1.3 });
        const H = 1.75, K = 2.1;
        b.land('customs', [[10.4, 0], [10.8, 0], [10.8, H], [14.4, H], [14.4, K], [10.4, K]]); b.land('customs', [[17.8, H], [21.8, H], [21.8, 0], [22.2, 0], [22.2, K], [17.8, K]]); b.land('customs', [[14.4, .02], [17.8, .02], [17.6, .22], [16.6, .06], [15.6, .06], [14.6, .22]]);
        b.panel(10.8, 21.8, 0, H, { c: CUSTOMS, lines: 1.2 }); if (!two) b.sock(13, 8.7);
        b.slider(16.1, H + .06, 3.4, .22, 'A'); b.plunger(20.6, 5.6, 'A'); b.head(12.2, K);
        b.bot('mini', 11.8, 0); b.bot('mini', 13, 0); b.bot('mini', 19.4, 0); b.bot('sweeper', 20.8, 0);
        if (two) { b.slider(14.5, .02, .2, H - .04, 'A', { open: 1 }); b.slider(17.7, .02, .2, H - .04, 'A', { open: 1 }); }
      }
    },
    tr9: {
      world: 1, name: 'Airport Transfer', q: 'quickie clod clod', tough: 1, star: ['onefare', 0], pom: [7500, 11500], tip: 'He gives everybody the same ride',
      hints: ['You get an x-ray on the way. Before that you get a plow in your face.', 'Bones go through bars. But nobody goes anywhere while the plow is facing you.', 'A double in the gap between the two roofs calls him out there, and then he has his back to you. Put Chode in the cab.'], lines: [['call the plow out into the gap, then a ride, and one more for whoever is left', 'quickie:24:x17.6', 'clod:-2:-:1:1', 'clod:-2:-:1:4'], ['the cab first: Quickie meets the plow', 'quickie:-2', 'clod:-2:-:1:4', 'clod:-2:-:1:4']],
      two: { q: 'quickie fluff clod clod', tough: 1, star: ['shots', 3], pom: [7500, 11500], hints: ['Somebody has plastered over the bars.', 'Bones don’t go through plaster. Luggage does.', 'Get the plow out of the road. Drop the suitcase into the cab. Then take the next one yourself.'], lines: [['the plow away, the luggage, then the passenger', 'quickie:24:x17.6', 'fluff:54:-:1:1', 'clod:-2:-:1:4'], ['no luggage: the plaster holds', 'quickie:24:x17.6', 'fluff:-2:-:1:1', 'clod:-2:-:1:4', 'clod:-2:-:1:4']] },
      build(b, two) {
        b.placard(['AIRPORT SHUTTLE', two ? 'THE BAGS GET OUT FIRST' : 'YOUR SKIN WILL FOLLOW'], 6.35, 0, 4, 2.15, { b: 1.3 });
        b.panel(12.4, 15.9, 0, 2.9, { c: CUSTOMS, lines: 1.2 }); b.panel(18.6, 25, 0, 2.9, { c: CUSTOMS, lines: 1.2, bits: [ad(24.2, 1.8, ['DUTY', 'FREE, HE SAID'], '#c85a9a', 1, 1.4)] });
        b.cab(9.9, 0, two ? 18.4 : 19, { v: 8.4, u: .5 }); b.land('customs', [[12.4, 2], [12.8, 2], [12.8, 2.9], [15.9, 2.9], [15.9, 3.4], [12.4, 3.4]]); b.land('customs', box(18.6, 25.6, 2.9, 3.4)); b.land('customs', box(25, 25.6, 0, 2.9));
        b.guy('plowboy', 13.8, 0); b.xgate(15.6, 0, 2.9); b.bars(20.5, 20.7, 0, 2.9); b.bot('mini', 22.2, 0); b.bot('sweeper', 23.6, 0); if (two) { b.put('cast', 20.25, 0, { w: .4, h: 2.88 }); b.hang('trunkcase', 9.34, 5.9, 9.4, { two: false }); }
      }
    },
    tr10: {
      world: 1, name: 'Explosive Decompression', boss: true, q: 'quickie fluff fluff', tough: 1, star: ['shots', 1], pom: [6500, 10500], tip: 'He holds on, unless he’s busy',
      hints: ['Break the pane, and everything that’s loose goes out through it. He isn’t loose.', 'He only lets go of the floor when there’s somebody to chase.', 'Give him a double to run after. Then break the pane while he’s still looking for it.'], lines: [['get him going, then the dome', 'quickie:14:x19.4', 'fluff:54:-:1:.8'], ['both in one flight: a ghost on the way up, and on through the pane', 'quickie:44:.55'], ['the dome while he is not looking: he holds on', 'quickie:-4', 'fluff:54', 'fluff:-3']],
      two: { q: 'fluff quickie fluff fluff', tough: 1, star: ['shots', 3], pom: [6500, 10500], hints: ['There’s an awning over the pane, and he’s sitting under a roof of his own.', 'The plunger rolls the awning back. But he has to come out from under there by himself.', 'Plunger first. Then a double out in the middle of the hall. Then the pane, before he calms down.'], lines: [['the awning, a ghost in the open, then the dome', 'fluff:2', 'quickie:20:x15', 'fluff:54:-:1:.8'], ['the awning, then the dome: he holds on', 'fluff:2', 'quickie:75', 'fluff:54']] },
      build(b, two) {
        b.placard(two ? ['IN CASE OF EMERGENCY', 'GET BLOWN'] : ['DO NOT BREAK WIND', 'OR WINDOW'], 6.35, 0, 4, 2.15, { b: 1.3 });
        b.land('customs', [[11.4, 6.4], [12, 6.4], [15.4, 8.7], [15.4, 9.1], [11.4, 6.9]]); b.land('customs', [[18.6, 8.7], [23.4, 6.2], [23.4, 0], [24, 0], [24, 6.6], [18.6, 9.1]]); b.dome(17, 9.08, 3.2); if (!two) b.sock(9.6, 5.5);
        if (two) { b.slider(17, 9.4, 3.9, .22, 'A'); b.land('customs', box(10.6, 10.9, 0, 1.45)); b.plunger(10.75, 1.9, 'A'); b.land('customs', box(19.6, 23.4, 2.3, 2.6)); b.guy('plowboy', 21.6, 0, { hpk: 8 }); b.bot('mini', 13.6, 0); b.bot('mini', 15, 0); }
        else { b.guy('plowboy', 16.4, 0, { hpk: 8 }); b.bot('mini', 14, 0); b.bot('mini', 20.4, 0); }
      }
    },
    tr11: {
      world: 2, name: 'Fresh Off a Breakup', q: 'rebound rebound fluff', tough: 1, star: ['banked', 3], pom: [4500, 8500], tip: 'Rebound always comes back',
      hints: ['Rebound doesn’t mind hitting a wall. She’s used to it.', 'Don’t aim at them. Aim at the wall that’s facing them.', 'Over the near wall, and halfway up the far one. A hair higher, and she gets all the way to the bottom.'], lines: [['off the far wall, off both walls, and a lob', 'rebound:32.5', 'rebound:34', 'fluff:69'], ['without the lob, if your bank shots are good', 'rebound:33', 'rebound:34']],
      two: { q: 'rebound rebound rebound', tough: 1, star: ['shots', 2], pom: [5000, 9000], hints: ['One is down at the bottom. The other is on the balcony with his back to the room.', 'A wall only ever sends her back down. Unless she kicks.', 'Tap right after she hits the far wall. She kicks off it, up and across, and his plow is on the wrong side.'], lines: [['off both walls, then a kick off the far wall for the balcony', 'rebound:34', 'rebound:38:1.22'], ['nothing but banks: she only gets up there by luck', 'rebound:34', 'rebound:38', 'rebound:44']] },
      build(b, two) {
        b.placard(two ? ['BALCONY', 'FOR PEOPLE WHO ARE OVER IT'] : ['REBOUND ROOM', 'NO CRYING AFTER TEN'], 6.35, 0, 4, 2.15, { b: 1.3 });
        b.panel(13, 19.4, 0, two ? 10.6 : 8.6, { c: HEIGHTS, lines: 1.2, bits: [['neon9', 16.8, two ? 9.3 : 7.3, 'EX’S', .95, '#ff4fa2', 3], ['neon9', 16.8, two ? 8.5 : 6.5, 'BAR AND GRIND', .42, '#7af0ff', 3], ['lamp9', 14.4, 4.2]] }); if (!two) b.sock(9.4, 8.6);
        b.land('sleaze', box(12.4, 13, 0, 5.2)); b.land('sleaze', box(19.4, 20, 0, two ? 11 : 8.6)); b.land('sleaze', box(13, 15, 4.6, 4.85)); b.land('sleaze', box(17.4, 19.4, 2, 2.3));
        b.bot('mini', 18.3, 0);
        if (two) { b.land('sleaze', [[12.4, 7.95], [14.4, 7.95], [14.4, 8.2], [13, 8.2], [13, 10.6], [15.6, 10.6], [15.6, 11], [12.4, 11]]); b.guy('plowboy', 13.78, 8.2); }
        else { b.land('sleaze', box(13, 14, 1.75, 2)); b.bot('mini', 13.5, 2); b.bot('mini', 18.6, 2.3); }
      }
    },
    tr12: {
      world: 2, name: 'The One-Cheek Sneak', q: 'clod fluff clod fluff fluff', tough: 1, star: ['shots', 4], pom: [3000, 7000], tip: 'Sit on one, and the others blow harder',
      hints: ['It’s all one pipe. Block one hole, and the others blow harder.', 'Everybody rides on his own jet, and only passes his window at one height.', 'Chode on the first vent, then hit the near one. Another Chode on the second vent, then hit the far one.'], lines: [['sit on one, hit the first, sit on the other, hit the second', 'clod:2.5', 'fluff:21.7', 'clod:12.5', 'fluff:33'], ['sit on both first: the near one is past his window, and she has to ride the gas up to him', 'clod:2.5', 'fluff:0', 'clod:12.5', 'fluff:33', 'fluff:21.7']],
      two: { q: 'clod rebound clod fluff rebound', tough: 1, star: ['shots', 2], pom: [3000, 7000], hints: ['The far one has his window at the back this time.', 'What you can’t get into from the front, you get into off the wall.', 'Chode on the first vent. Rebound off the far wall and in at the back. Chode on the second vent. Fluffer in at the front.'], lines: [['sit on one, the back window off the wall, sit on the other, the front window', 'clod:2.5', 'rebound:46', 'clod:13', 'fluff:30.6'], ['drop Chode right on his head, which plugs the vent as well, and then the back window', 'clod:32', 'rebound:46'], ['sit on both first: the far one is past his window, and she has to ride the gas up to him', 'clod:2.5', 'rebound:0', 'clod:13', 'fluff:30.6', 'rebound:46']] },
      build(b, two) {
        b.placard(['BEAN NIGHT', two ? 'PLEASE USE THE BACK DOOR' : 'ALL YOU CAN HOLD'], 6.35, 0, 4, 2.15, { b: 1.3 });
        const P = 10.4, F = .3; b.land('sleaze', [[8.9, 0], [21.4, 0], [21.4, F], [13, F], [11.7, F + .5], [11.7, 2.05], [11.3, 2.05], [11.3, F], [9.2, F], [9.2, 1.3], [8.9, 1.3]]);
        b.vent9(10.25, F, 2, P); b.vent9(13.9, F, 1.7, P); b.vent9(15.9, F, 1.8, P); b.vent9(19.6, F, 1.8, P);
        /* a glass tube over a vent, with a window in its left side (d -1) or its right (1) */
        const tube = (x, lo, hi, top, d = -1) => { const L = box(x + d * 1.05 - .1, x + d * 1.05 + .1, F, lo), U = box(x + d * 1.05 - .1, x + d * 1.05 + .1, hi, top), o = x - d * 1.05; b.land('glass9', L); b.land('glass9', U); b.land('glass9', d < 0 ? [[o - .1, F], [o + .1, F], [o + .1, top + .2], [x - 1.15, top + .2], [x - 1.15, top], [o - .1, top]] : [[o - .1, F], [o + .1, F], [o + .1, top], [x + 1.15, top], [x + 1.15, top + .2], [o - .1, top + .2]]); };
        if (!two) { tube(15.9, 3.35, 4.6, 5.2); tube(19.6, 5.1, 6.5, 7.2); } else { tube(15.9, 5, 6.5, 7); tube(19.6, 3.2, 4.7, 5.2, 1); b.land('sleaze', box(23.6, 24.2, 0, 9)); }
        b.bot('mini', 15.9, F + 2.6 - .28); b.bot('mini', 19.6, F + 2.6 - .28);
      }
    },
    tr13: {
      world: 2, name: 'Seven Seconds in Heaven', q: 'fluff quickie fluff', tough: 1, star: ['chop', 2], pom: [5500, 9500], tip: 'Mind your head when time’s up',
      hints: ['A coin lifts the shutters for a while. When the time is up, they come down like they mean it.', 'Nobody leans out unless there’s something to look at.', 'Hit the coin slot. Then leave a double out in the street where they can all see it, and wait.'], lines: [['a coin, then somebody worth looking at', 'fluff:24', 'quickie:14:x13.4:1:0'], ['the coin too late: the shutters are down before anybody leans out', 'fluff:24', 'quickie:14:x13.4:1:3.4']],
      two: { q: 'fluff quickie fluff quickie', tough: 1, star: ['chop', 3], pom: [13500, 17500], hints: ['Two houses, one alley, and all the windows are on the inside.', 'Out in front, only half of them can see you.', 'The coin first. Then drop Quickie into the alley and tap on the way down.'], lines: [['a coin, then a ghost down in the alley', 'fluff:36', 'quickie:48:1.45:.86:0'], ['a ghost out in front: only half the street can see it', 'fluff:36', 'quickie:24:x9:1:0']] },
      build(b, two) {
        b.placard(two ? ['PEEP SHOW', 'NOW FROM BOTH SIDES'] : ['PEEP SHOW 25 CENTS', 'HEADS NOT INSURED'], 6.35, 0, 4, 2.15, { b: 1.3 });
        /* a house front with its windows on one side: d is the side the street is on. f: how many floors */
        const H = 2.3, house = (x, d, w, f, who) => { const back = x - d * w, X = (a, c) => [min(a, c), max(a, c)]; b.panel(...X(back + d * .4, x), 0, f * H, { c: HEIGHTS, lines: 1.2, bits: Array.from({ length: f }, (_, i) => { const x9 = back + d * (.4 + (w - 2.5) / 2), m9 = w - 2.75; return i % 2 ? [['neon9', x9, i * H + 1.35, ['XXX', 'OPEN'][d > 0 ? 1 : 0], .62, '#7af0ff', m9]] : i ? [['neon9', x9, i * H + 1.25, 'HOT', .7, '#ff4fa2', m9]] : [['neon9', x9, 1.5, 'NO', .44, '#ff4fa2', m9], ['neon9', x9, 1, 'REFUNDS', .44, '#ff4fa2', m9]]; }).flat() }); b.land('sleaze', box(...X(back, back + d * .4), 0, f * H + .3)); b.land('sleaze', box(...X(back + d * .4, x), f * H, f * H + .3)); for (let i = 1; i < f; i++) b.land('sleaze', box(...X(back + d * .4, x), i * H, i * H + .25)); who.forEach((k, i) => { const y = i ? i * H + .25 : 0; b.booth(x - d * .14, y, H - (i ? .25 : 0), 'A', { dir: d }); b.bot(k, x - d * 1.4, y); }); };
        if (!two) { house(16, -1, 5.6, 3, ['mini', 'sweeper', 'mini']); b.coinslot(9.6, 4.6, 'A'); b.sock(19.6, 9.2); }
        else { house(14.4, 1, 4.4, 2, ['mini', 'sweeper']); house(18.4, -1, 4.6, 3, ['mini', 'sweeper', 'mini']); b.coinslot(12, 6.4, 'A'); }
      }
    },
    tr14: {
      world: 2, name: 'Open Your Behind', q: 'rebound rebound rebound', tough: 1, star: ['shots', 1], pom: [7500, 11500], tip: 'Rub the belly, and you can go again',
      hints: ['Fupa lives on the wall. Rub that belly on your way past, and you can tap again.', 'One kick gets her to Fupa. The next one gets her up there.', 'In at the window. Tap before the far wall, and tap again when she hits the near one.'], lines: [['turn around at the far wall, past Fupa, off the near wall, into his behind', 'rebound:32:1+r.15']],
      two: { q: 'rebound rebound rebound', tough: 1, star: ['shots', 1], pom: [7500, 11500], hints: ['Fupa’s sister wanted a place of her own. It’s across the hall.', 'Two bellies, three taps, and she zigzags all the way up.', 'Tap before the far wall, tap at the near one, tap at the far one. He’s facing the other way.'], lines: [['once more than that: past the belly across the hall, off the far wall', 'rebound:31:1.08+r.18+r.12'], ['only as far as last time', 'rebound:32:1+r.15']] },
      build(b, two) {
        b.placard(two ? ['MEET THE TWINS', 'RUB ONE, GET ONE FREE'] : ['RUB FOR LUCK', 'RUB TWICE FOR GAS'], 6.35, 0, 4, 2.15, { b: 1.3 });
        const T = two ? 15.2 : 12.4; b.panel(13, 18.6, 0, T, { c: HEIGHTS, lines: 1.2, bits: [['neon9', 15.9, 5.4, 'THE CRAMPS', .62, '#ffb43a', 4], ['neon9', 15.9, 4.7, 'ROOMS BY THE MINUTE', .42, '#ff4fa2', 4.4], ['drape9', 15.8, 2, 4.6, 3.2]] }); if (!two) b.sock(15.8, 1.7);
        b.land('sleaze', box(12.4, 13, 0, 3.4)); b.land('sleaze', [[12.4, 6.7], [13, 6.7], [13, T], [19.2, T], [19.2, T + .6], [12.4, T + .6]]); b.land('sleaze', box(18.6, 19.2, 0, T)); b.fupa(13.55, 7.2, { dir: 1 });
        if (!two) { b.land('sleaze', box(16.8, 18.6, 8.75, 9)); b.guy('plowboy', 17.72, 9, { face: 1 }); }
        else { b.fupa(18.05, 9.7, { dir: -1 }); b.land('sleaze', box(13, 14.8, 11.45, 11.7)); b.guy('plowboy', 13.88, 11.7); }
      }
    },
    tr15: {
      world: 2, name: 'Big Drill Energy', boss: true, q: 'quickie quickie quickie fluff', tough: 1, star: ['shots', 2], pom: [10000, 14000], tip: 'He digs to wherever Quickie was',
      hints: ['He digs to wherever Quickie was. Whatever he digs away was holding something up.', 'It takes three rocks. And every rock blocks the way behind him.', 'First a double over the rock on the right. Then one far over on the left, beyond both of the others.'], lines: [['the lonely rock first, then the pair', 'quickie:40:x20', 'quickie:70:x12.4:1:4'], ['the pair first: he shuts himself in', 'quickie:70:x12.4', 'quickie:40:x20:1:4', 'quickie:40:x20:1:3']],
      two: { q: 'quickie quickie quickie', tough: 1, star: ['shots', 2], pom: [6000, 10000], hints: ['Four rocks this time, and he can take three.', 'He can’t get past a rock once it’s down. So which side still leaves him a way out?', 'First the one on the left. Then a double at the far right end, beyond the last rock, and he does all three in one go.'], lines: [['the lonely one, then all three in one go', 'quickie:69:x14', 'quickie:36:x24.4:1:4'], ['only as far as the first of the three: that one shuts him out', 'quickie:40:x19.6', 'quickie:69:x14:1:4', 'quickie:36:x24.4:1:4']] },
      build(b, two) {
        b.placard(['DANGER', two ? 'HE SAYS IT IS TEN INCHES' : 'MAN WITH A BIG DRILL'], 6.35, 0, 4, 2.15, { b: 1.3 });
        const Y = 1.35, R = .8, T = 3.9, N = (two ? [16.4, 13.8, 19, 21.6, 24.2] : [17.2, 14.6, 12, 20, 22.4]).map(x => [x, Y]), K = two ? [13.8, 19, 21.6, 24.2] : [12, 14.6, 20], E = two ? [12.2, 25.8] : [10.4, 24];
        /* the hill, with one long tunnel in it and three pockets with a rock in each */
        b.land('mine', box(E[0], E[1], 0, Y - R)); let x0 = E[0]; for (const x of [...K, 0]) { const x1 = x ? x - .8 : E[1]; b.land('mine', x0 === E[0] ? [[x0, Y - R], [x0 + .8, Y - R], ...(x1 > x0 + .8 ? [[x0 + .8, Y + R], [x1, Y + R]] : []), [x1, T], [x0, T]] : x ? box(x0, x1, Y + R, T) : [[x0, Y + R], [x1 - .8, Y + R], [x1 - .8, Y - R], [x1, Y - R], [x1, T], [x0, T]]); x0 = x + .8; }
        b.veins(N, two ? [[0, 1], [0, 2], [2, 3], [3, 4]] : [[0, 1], [1, 2], [0, 3], [3, 4]], { r: R, cracks: K.map(x => [x, Y + R + .25, 1.56, .5]) });
        b.guy('drilldo', N[0][0], Y - .46, { node: 0, rocks: two ? 4 : 3 }); for (const x of K) b.rock9(x, Y + R + .5, { w: 1.34, h: 1.34, strong: 9 });
      }
    },
    tr16: {
      world: 3, name: 'He Digs You', q: 'quickie quickie quickie', tough: 1, star: ['multi', 4], pom: [11500, 15500], tip: 'Let him do the digging',
      hints: ['He can dig, and you can’t. Use him.', 'Whatever he digs stays open behind him. Where would that rock roll to?', 'First a double out past the right side of the hill, so he digs the slope. Then one high up over the rock.'], lines: [['the slope first, then up under the rock', 'quickie:46:x22', 'quickie:62:x15:1:4'], ['up under the rock first', 'quickie:62:x15', 'quickie:46:x22:1:3']],
      two: { q: 'quickie quickie quickie', tough: 1, star: ['shots', 2], pom: [10000, 14000], hints: ['The way down is on this side of the hill now.', 'He goes left if you’re left of him. He goes up if you’re above him.', 'Leave a double low down in front of the hill. Then one straight up over the rock.'], lines: [['a ghost in front of the hill, then up under the rock', 'quickie:10:x8.6', 'quickie:62:x16:1:4'], ['the old way: nothing over there', 'quickie:46:x22', 'quickie:62:x16:1:4']] },
      build(b, two) {
        b.placard(['CAUTION', two ? 'EVEN DEEPER SHAFT' : 'DEEP SHAFT'], 6.35, 0, 4, 2.15, { b: 1.3 });
        if (two) {
          const S = [19.6, 4.9], J = [16, 4.2], U = [16, 6.5], M = [13, 2.7], R = .82;
          b.land('mine', [[9.8, 0], [21.6, 0], [21.6, 8], [16.9, 8], [16.9, J[1] + R + .14], [20.4, S[1] + R + .1], [20.4, S[1] - R], [16.6, J[1] - R - .02], [13.3, M[1] - R], [12.9, 1.75], [12.9, .4], [10.3, .4], [10.3, 3.55], [12.8, 3.55], [15.1, J[1] + R - .06], [15.1, 8], [9.8, 8]]);
          b.veins([S, J, U, M], [[0, 1], [1, 2], [1, 3]], { r: R }); b.guy('drilldo', S[0], S[1] - .46, { node: 0, rocks: 1 }); b.rock9(16, 6.52, { w: 1.5, h: 1.5, strong: 9, heavy: 1.6 }); b.bot('mini', 10.8, .4); b.bot('sweeper', 12, .4); return;
        }
        const S = [11.4, 3.2], J = [15, 3.2], U = [15, 5.6], M = [18.3, 2.2], R = .82;
        b.land('mine', [[10, 0], [22.6, 0], [22.6, .4], [18.9, .4], [18.9, M[1] - R], [14.3, J[1] - R], [10.6, J[1] - R], [10.6, J[1] + R], [14.1, J[1] + R], [14.1, 7.2], [10, 7.2]]);
        b.land('mine', [[15.9, J[1] + R - .05], [18.6, M[1] + R], [21.4, M[1] + R], [21.4, 7.2], [15.9, 7.2]]); b.sock(8.8, 8.7);
        b.veins([S, J, U, M], [[0, 1], [1, 2], [1, 3]], { r: R }); b.guy('drilldo', S[0], S[1] - .46, { node: 0, rocks: 1 });
        b.rock9(15, 5.62, { w: 1.5, h: 1.5, strong: 9, heavy: 1.6 }); b.bot('mini', 19.9, .4); b.bot('sweeper', 21.1, .4); b.bot('mini', 22.2, .4);
      }
    },
    tr17: {
      world: 3, name: 'Balls in the Cradle', q: 'fluff quickie fluff quickie', tough: 1, star: ['shots', 2], pom: [9000, 13000], tip: 'Follow it with your finger first',
      hints: ['The ball belongs in the cradle. Follow its way there with your finger.', 'There’s a gate at the bottom and a plow on the shelf. The ball stops at both.', 'Open the gate with the plunger on the roof. Get Plowboy to charge off the front of the shelf. Then push the ball.'], lines: [['the gate, the plow off the shelf, then the ball', 'fluff:60', 'quickie:22:x11.6', 'fluff:39'], ['two at once: Quickie pushes the ball, and his ghost calls the plow out of its way', 'fluff:60', 'quickie:38.5:.9'], ['the ball first: it stops at him, and the rest is luck', 'fluff:39', 'quickie:22:x11.6', 'fluff:60']],
      two: { q: 'quickie fluff fluff fluff quickie', tough: 1, star: ['shots', 4], pom: [9000, 13000], hints: ['Two doors on one plunger, and never both open.', 'Let the ball through the top one, and then it waits at the bottom one. That’s what the plunger is for.', 'Plowboy off the shelf. Push the ball. Hit the plunger, wait until the ball is down by the cradle, and hit it again.'], lines: [['the plow, the ball, one door, and once it is through, the other', 'quickie:22:x11.6', 'fluff:39', 'fluff:60:-:1:2', 'fluff:60:-:1:3'], ['one press, like last time: it stops at the bottom', 'quickie:22:x11.6', 'fluff:39', 'fluff:60:-:1:3', 'fluff:0']] },
      build(b, two) {
        b.placard(two ? ['ONE BALL', 'TWO HOLES'] : ['HANDLE THE BALL', 'WITH BOTH HANDS'], 6.35, 0, 4, 2.15, { b: 1.3 });
        /* the run: a track with the ball at the top of it, a shelf with a plow on it, a ramp back, and the cradle at the bottom */
        b.land('shaft', [[8.2, 5], [12.8, 4.3], [12.8, 4.6], [9.9, 5.12], [9.6, 5.24], [9.2, 5.12], [8.6, 5.14], [8.4, 5.3], [8.2, 5.3]]); b.orb(9.05, 5.14);
        b.land('shaft', [[13.6, 2.9], [19, 2.3], [19, 2.6], [13.6, 3.25]]); b.guy('plowboy', 15.6, 3.02);
        b.land('shaft', [[16.2, 0], [20.6, 0], [20.6, 1.3], [16.2, .66]]); b.land('shaft', box(13.5, 14, 0, 1.1)); b.cradle9(15.1, 0, { top: 3 }); b.slider(17.3, .82, .3, 1.75, 'A', { open: two ? 1 : 0 });
        b.land('shaft', [[20.6, 0], [21.2, 0], [21.2, 3.2], [25.2, 3.2], [25.2, 0], [25.8, 0], [25.8, 3.6], [20.6, 3.6]]); b.panel(21.2, 25.2, 0, 3.2, { c: SHAFT, lines: 1, bits: [ad(23.2, 2.1, ['SAFETY', 'FIRST. THEN TEQUILA'], '#2667ff', 1.5, 1.7)] }); if (!two) b.sock(27.2, 2.6); b.plunger(23.2, 4.1, 'A'); if (two) b.slider(12.4, 4.7, .3, 1.8, 'A');
        b.bot('mini', 22, 0); b.bot('sweeper', 23.2, 0); b.bot('mini', 24.4, 0);
      }
    },
    tr18: {
      world: 3, name: 'Lightheaded', q: 'zip quickie fluff', tough: 1, star: ['plowed', 2], pom: [7500, 11500], tip: 'Only Shocker knows the handshake',
      hints: ['He’s much too heavy for a jump like that.', 'Only Shocker knows the handshake. It does things to gravity, and to him.', 'Shocker first, and tap next to the console. Then leave a double far over on the right. He flies right over the garage.'], lines: [['the console first, then the jump', 'zip:38:x18.6', 'quickie:14:x22.4'], ['no console: he parks himself in the garage', 'zip:0', 'quickie:24:x22', 'fluff:27']],
      two: { q: 'quickie zip quickie fluff', tough: 1, star: ['shots', 3], pom: [7000, 11000], hints: ['The lights are on already. Everybody is light, and nobody lands where he should.', 'The one upstairs has to jump while he’s light. The one downstairs has to jump while he’s heavy.', 'A double high up over the ramps. Then Shocker at the console. Then a double down low, over the first tank.'], lines: [['the high one while he is light, then the console, then the low one', 'quickie:38:x15.5', 'zip:38:x15.6', 'quickie:17:x16.6'], ['the low one first: he is light, and over it', 'quickie:10:x16', 'zip:38:x15', 'quickie:38:x15.5']] },
      build(b, two) {
        b.placard(two ? ['LAST ONE OUT', 'TURN ON THE GRAVITY'] : ['PLEASE DO NOT TOUCH', 'UNLESS YOU KNOW WHERE'], 6.35, 0, 4, 2.15, { b: 1.3 });
        if (two) {
          b.land('shaft', [[9.6, 0], [14.8, 0], [14.8, 1.95], [14.4, 1.9], [13, 1.1], [12.4, 1], [9.6, 1]]); b.guy('plowboy', 10.6, 1); b.land('shaft', [[9.6, 4.6], [14.6, 4.6], [14.6, 6.05], [14.2, 6], [12.8, 5.2], [12.2, 5.1], [9.6, 5.1]]); b.guy('plowboy', 10.6, 5.1); b.land('shaft', box(9.2, 9.6, 0, 1.75)); b.land('shaft', box(9.2, 9.6, 4.6, 5.75));      // a curb behind each of them: they only go one way
          b.vat(14.8, 21.3, 0, .7); b.land('shaft', [[21.3, 0], [23.4, 0], [23.4, 4.45], [19.6, 4.45], [19.6, 5.15], [19.9, 5.15], [19.9, 4.75], [23.4, 4.75], [23.4, 6.3], [20.7, 6.3], [20.7, 6.6], [23.8, 6.6], [23.8, 0], [23.4, 0], [23.4, .5], [21.7, .5], [21.7, 1], [21.3, 1]]);
          b.panel(21.7, 23.4, .5, 4.45, { c: SHAFT, lines: 1 }); b.panel(19.9, 23.4, 4.75, 6.3, { c: SHAFT, lines: 1 }); b.vat(23.8, 29, 0, .7); b.land('shaft', box(29, 29.6, 0, 6.6)); b.float('wire', 17.4, 9, 2); b.console(17.4, 9.15, { on: 1 }); return;
        }
        b.land('shaft', [[9.8, 0], [15, 0], [15, 1.95], [14.6, 1.9], [13.2, 1.1], [12.6, 1], [9.8, 1]]); b.guy('plowboy', 10.8, 1, { face: -1 }); b.bot('mini', 12.4, 1);
        /* a low garage: that is where he ends up, unless he is light enough to go over it */
        b.land('shaft', [[20.7, 1.7], [23.2, 1.7], [23.2, 0], [23.6, 0], [23.6, 2], [20.7, 2]]); b.panel(20.7, 23.2, 0, 1.7, { c: SHAFT, lines: 1 }); b.vat(23.6, 30, 0, .7); b.land('shaft', box(30, 30.6, 0, 4)); b.land('shaft', [[25.7, 0], [27.1, 0], [27.1, .9], [25.7, 1]]); b.bot('sweeper', 26.4, .95); b.land('shaft', box(24.5, 30, 3.75, 4.05));
        b.land('shaft', box(18.2, 21.6, 5.4, 5.8)); b.console(19.9, 5.8);
      }
    },
    tr19: {
      world: 3, name: 'The Whole Nine Inches', q: 'quickie zip clod fluff', tough: 1, star: ['shots', 3], pom: [9000, 13000], tip: 'One thing after another',
      hints: ['Somebody has to get up into that tower, and there’s no way in from here.', 'A light passenger flies a lot farther than a heavy one. But the road has to be clear first.', 'A double beyond the tank takes the plow through the plaster and in for a swim. Shocker at the console. Chode in the cab.'], lines: [['the plow through the plaster, the console, then the cab', 'quickie:20:x20.4', 'zip:35:x15', 'clod:-6:-:1:1'], ['no console: he falls short', 'quickie:20:x20.4', 'zip:0', 'clod:-6:-:1:1']],
      two: { q: 'quickie quickie zip clod fluff', tough: 1, star: ['shots', 4], pom: [9000, 13000], hints: ['This time the plow is on the wrong side of the plaster, and he still has a job to do.', 'If he goes for his swim now, nobody clears the road.', 'A double up over the plaster, on this side. When he’s through, another one beyond the tank. Then the console, and the cab.'], lines: [['through the plaster first, then into the tank, the console, the cab', 'quickie:28:x12.4', 'quickie:20:x20.4:1:4', 'zip:35:x15', 'clod:-6:-:1:1'], ['straight into the tank: nobody left to break the plaster', 'quickie:20:x20.4', 'quickie:28:x12.4', 'zip:35:x15', 'clod:-6:-:1:1']] },
      build(b, two) {
        b.placard(['YOU MUST BE THIS LONG', two ? 'NO. LONGER' : 'TO RIDE'], 6.35, 0, 4, 2.15, { b: 1.3 });
        const C = two ? 12.6 : 14.8; b.cab(9.6, 0, 17.2, { v: 8.4, u: 6.05 }); b.put('cast', C, 0, { w: .5, h: 2.08 }); b.land('shaft', box(C - .8, C + .8, 2.1, 2.45)); b.guy('plowboy', two ? 15.4 : 13, 0);
        /* the wall between here and there: only somebody on his way up gets under it and into the tower */
        b.land('shaft', [[18.7, 4.1], [19.1, 4.1], [19.1, 9.6], [18.7, 9.6], [18.7, 6.3], [17.1, 6.3], [17.1, 6], [18.7, 6]]); b.console(17.9, 6.3);
        b.panel(23.6, 27.2, 4.1, 6.8, { c: SHAFT, lines: 1, bits: [ad(26.3, 5.75, ['DAD’S', 'WATCHING'], '#e07a5a', 1, 1.3)] }); if (!two) b.sock(21.2, 8.8); b.vat(19.2, 23, -.02, .6); b.land('shaft', [[23, 0], [27.6, 0], [27.6, 7.2], [23.6, 7.2], [23.6, 6.8], [27.2, 6.8], [27.2, 4.1], [23, 4.1]]);
        b.bot('mini', 24.2, 4.1); b.bot('sweeper', 25.2, 4.1); b.bot('mini', 26.1, 4.1);
      }
    },
    tr20: {
      world: 3, name: 'The Governor Lets One Go', boss: true, q: 'zip clod quickie clod quickie quickie', tough: 1, star: ['shots', 5], pom: [23000, 27000], tip: 'He’s been holding it in for years',
      hints: ['You can’t hurt him. He’s full of himself. But there’s always room for a little more.', 'He swallows every double he sees, and the gas that blows under it. Sit on some of the thrones, and the others blow harder.', 'Shocker at the console: gas on. Chode sits down on a throne. A double over one that still blows. Then do it all again.'], lines: [['the gas, a seat taken, a ghost, the next seat taken, and one over the last', 'zip:26:x20', 'clod:40', 'quickie:50:x15:1:2', 'clod:73:-:1:3', 'quickie:66:x11:1:2'], ['one seat missed: it takes all three ghosts', 'zip:26:x20', 'clod:40', 'quickie:50:x15:1:2', 'clod:40:-:1:3', 'quickie:50:x15:1:2', 'quickie:66:x11:1:2'], ['nobody sits down: he can hold that much', 'zip:26:x20', 'clod:88', 'quickie:50:x15:1:2', 'clod:88:-:1:3', 'quickie:50:x15:1:2', 'quickie:66:x11:1:2']],
      two: { q: 'zip clod clod clod quickie quickie', tough: 1, star: ['shots', 5], pom: [24500, 28500], hints: ['Four thrones on one pipe is hardly a breeze. Nobody ever burst from a breeze.', 'Sit on three of them, and the last one gets everything he’s been holding in.', 'Gas on. Chode on three thrones: the higher you throw him, the nearer he lands. Then one double over the last.'], lines: [['the gas, three seats taken, one ghost over the last', 'zip:26:x20', 'clod:45', 'clod:68:-:1:2', 'clod:73:-:1:2', 'quickie:66:x10.6:1:2'], ['one seat missed: it takes two ghosts', 'zip:26:x20', 'clod:45', 'clod:88', 'clod:68:-:1:2', 'quickie:66:x10.6:1:2', 'quickie:66:x10.6:1:3']] },
      build(b, two) {
        b.placard(['THRONE ROOM', two ? 'FOUR SEATS, NO PAPER' : 'COURTESY FLUSH REQUIRED'], 6.35, 0, 4, 2.15, { b: 1.3 });
        const P = 6, F = .3, H = 1.7, X = two ? [10.4, 14, 17.6, 21.2] : [11, 15.6, 20.2], R = two ? 1.62 : 1.9, x9 = X[X.length - 1] + R; b.land('shaft', box(X[0] - R - .1, x9 + 1.1, 0, F));
        { const x0 = X[0] - R, x1 = x9 + .5, m = (x0 + x1) / 2, w = x1 - x0; b.panel(x0, x1, F, 5.4, { c: ['#4a2440', '#2a1230'], lines: 1.3, bits: [['drape9', m, 3.3, w - .4, 4], ad(m, 3.9, ['HIMSELF', 'BY HIMSELF'], '#a87a3a', 1.5, 1.9, 'moon9'), ...two ? [] : [['neon9', m, 2.35, 'HOLD THAT THOUGHT', .42, '#ffb43a', 4]]] }); }
        /* the thrones: a vent at the bottom of every one, and all of them on the same pipe */
        for (const x of X) { b.vent9(x, F, 1.9, P); for (const d of [-1, 1]) b.land('shaft', [[x + d * .97, F], [x + d * R, F], [x + d * R, H], [x + d * (R - .22), H], [x + d * 1.12, F + .55]].slice()[d < 0 ? 'reverse' : 'slice']()); }
        b.guy('clench', two ? 21.8 : 21.4, 6.9, { sip: H - F + .15, holds: two ? 1 : 1.5 }); b.land('shaft', [[x9 + .5, F], [x9 + 1.1, F], [x9 + 1.1, 5.4], [x9 + .7, 5.4], [x9 + .7, 2.2], [x9 - .5, 2.2], [x9 - .5, 1.95], [x9 + .5, 1.95]]); b.console(x9 + .05, 2.2, { gas: 1 });
        for (const i of two ? [0, 1, 2] : [0, 1]) b.bot('mini', (X[i] + X[i + 1]) / 2, two ? H : F);
      }
    }
  };
  /* ---------------- the lessons: one small scene for everything that is new. The throws were found by trying them all (pull back to the left and down; tap: seconds after the throw) ---------------- */
  const D = (place, q, o, build) => ({ id: 'demo', world: W + place, name: '', q, ...o, build }), slab = (b, look, ...a) => b.land(look, box(...a));
  Object.assign(Levels.DEMOS, {
    quickie: D(0, 'quickie', { shot: [-2.278, -0.32], tap: 0.4 }, b => { b.bot('mini', 14, 0); b.bot('mini', 15.4, 0); b.guy('plowboy', 18, 0); }),
    plowboy: D(0, 'fluff fluff', { gap: 3, shot: [-2.3, 0], shot2: [-0.556, -2.232] }, b => { b.guy('plowboy', 13.6, 0); slab(b, 'clinic', 16.6, 17.2, 0, 4.4); }),
    pills: D(0, 'fluff', { shot: [-2.222, -0.595] }, b => { b.pill('blue', 8.8, 3.9); b.put('cast', 14.2, 0, { w: .5, h: 3.6 }); slab(b, 'clinic', 13.9, 19.4, 3.62, 4); b.bot('mini', 16, 0); b.bot('sweeper', 17.4, 0); }),
    recall: D(0, 'fluff fluff', { gap: 3, len: 4, shot: [-2.264, -0.399], shot2: [-2.100, -0.935] }, b => { b.land('clinic', [[8.6, 0], [8.6, 2.4], [9.3, 2.4], [9.6, 2.5], [10, 2.3], [12.4, .3], [13, .1], [13.2, 0]]); b.put('bowling', 9, 2.4); b.tag(); slab(b, 'clinic', 20.6, 21.2, 0, 3); b.put('stick', 15.6, 0, { w: .18, h: 1.7 }); b.put('gurney', 15.6, 1.7, { w: 2.6, h: .2 }); b.bot('mini', 15.1, 1.9); b.bot('mini', 16.1, 1.9); b.recall(16.4, 5); }),
    cab: D(0, 'clod', { shot: [-2.287, 0.24] }, b => { b.cab(9.6, 0, 16, { v: 8, u: 3 }); b.bot('mini', 13, 0); b.bot('mini', 14.4, 0); slab(b, 'clinic', 18.2, 21, 0, 1.2); b.bot('sweeper', 19.4, 1.2); }),
    wife: D(0, 'fluff fluff', { gap: 3, shot: [-2.3, 0], shot2: [-2.031, -1.08] }, b => { b.guy('wife', 13.4, 0); b.hang('lustre', 15.9, 3.4, 7.6, { w: 2.2, h: 1.1, two: false }); }),
    xgate: D(1, 'fluff', { shot: [-2.296, -0.14] }, b => { b.xgate(10.6, 0, 4); b.bars(12.8, 13, 0, 4); slab(b, 'customs', 12.6, 13.2, 4, 4.5); b.bot('mini', 14.8, 0); b.bot('sweeper', 16.2, 0); }),
    patdown: D(1, 'quickie', { shot: [-2.067, -1.008], tap: 0.9 }, b => { slab(b, 'customs', 12.4, 12.8, 0, 3); slab(b, 'customs', 16.4, 16.8, 0, 3); b.bars(12.8, 16.4, 2.6, 2.8); b.vat(12.8, 16.4, 0, .8, { look: 'shred' }); b.bot('mini', 14, 2.8); b.bot('mini', 15.2, 2.8); b.guy('patdown', 10, 2.4); }),
    head: D(1, 'fluff', { shot: [-0.676, -0.93], len: 6.6 }, b => { b.head(12, 0, { fuse: 3 }); b.bot('mini', 15, 0); b.bot('mini', 16.4, 0); b.bot('sweeper', 18, 0); }),
    dome: D(1, 'fluff', { stay: 1/* the camera does: she goes up with everybody else, and following her would leave the robots behind the card */, shot: [-1.849, -1.368] }, b => { b.land('customs', [[10, 5.4], [10.6, 5.4], [13, 6.9], [13, 7.3], [10, 5.8]]); b.dome(14.6, 7.26, 3.2); b.land('customs', [[16.2, 6.9], [18.8, 5.4], [18.8, 0], [19.4, 0], [19.4, 5.8], [16.2, 7.3]]); b.bot('mini', 13.4, 0); b.bot('sweeper', 15.6, 0); }),
    rebound: D(2, 'rebound', { shot: [-1.654, -1.598], tap: 1.85 }, b => { slab(b, 'sleaze', 18, 18.6, 0, 9); b.land('sleaze', [[10.4, 0], [11, 0], [11, 3.4], [13, 3.4], [13, 3.7], [11, 3.7], [11, 5.6], [10.4, 5.6]]); b.bot('mini', 11.9, 3.7); }),
    gas: D(2, 'clod fluff', { gap: 3, len: 4, shot: [-2.186, 0.710], shot2: [-2.020, -1.097] }, b => { slab(b, 'sleaze', 9.2, 18, 0, .3); slab(b, 'sleaze', 12.2, 12.5, .3, 1.5); b.vent9(10.8, .3, 2, 5); b.vent9(15.4, .3, 1.8, 5); slab(b, 'glass9', 14, 14.2, .3, 3.6); b.bot('mini', 15.4, 2); }),
    peep: D(2, 'fluff quickie', { gap: 1.6, shot: [-2.161, -0.787], shot2: [-2.25, -0.478], tap: 0.65 }, b => { slab(b, 'sleaze', 18.4, 18.9, 0, 2.6); slab(b, 'sleaze', 15, 18.4, 2.3, 2.6); b.booth(15.1, 0, 2.3, 'A'); b.bot('mini', 16.4, 0); b.coinslot(10, 4.8, 'A'); }),
    fupa: D(2, 'rebound', { shot: [-2.187, -0.711], tap: 1, tap2: 1.5 }, b => { slab(b, 'sleaze', 17, 17.6, 0, 11); b.land('sleaze', [[10.8, 4.2], [11.4, 4.2], [11.4, 6.7], [13.8, 6.7], [13.8, 7], [11.4, 7], [11.4, 11], [10.8, 11]]); b.fupa(12, 5, { dir: 1 }); b.bot('sweeper', 12.5, 7); }),
    drilldo: D(3, 'quickie', { shot: [-2.101, -0.935], tap: 1.2 }, b => { slab(b, 'mine', 11, 21, 0, .55); b.land('mine', [[11, .55], [11.8, .55], [11.8, 2.15], [16.6, 2.15], [16.6, 3.9], [11, 3.9]]); b.land('mine', [[18.2, 2.15], [20.2, 2.15], [20.2, .55], [21, .55], [21, 3.9], [18.2, 3.9]]); b.veins([[13.2, 1.35], [17.4, 1.35], [19.2, 1.35]], [[0, 1], [1, 2]], { r: .8, cracks: [[17.4, 2.4, 1.56, .5]] }); b.guy('drilldo', 13.2, .89, { node: 0, rocks: 1 }); b.rock9(17.4, 2.65, { w: 1.34, h: 1.34, strong: 9 }); }),
    cradle: D(3, 'fluff', { shot: [-2.133, -0.862], len: 6.4 }, b => { b.land('shaft', [[10.4, 3.3], [13.4, 2.7], [13.4, 3], [11.7, 3.36], [11.5, 3.44], [11.2, 3.36], [10.4, 3.5]]); b.orb(11.2, 3.4); slab(b, 'shaft', 15.7, 16.1, 0, 2.4); b.cradle9(14.8, 0, { top: 3 }); b.bot('mini', 17.4, 0); b.bot('sweeper', 18.8, 0); b.bot('mini', 20.4, 0); }),
    console: D(3, 'zip fluff', { gap: 2.6, shot: [-2.174, -0.748], shot2: [-2.249, -0.478], tap: [0.75, 0] }, b => { slab(b, 'shaft', 11.6, 14.4, 4.4, 4.8); b.console(13, 4.8); slab(b, 'shaft', 14.5, 14.8, 0, 1); b.vat(14.8, 20, 0, .7); slab(b, 'shaft', 20, 25, 0, 3.2); b.bot('mini', 22.2, 3.2); b.bot('sweeper', 23.6, 3.2); }),
    clench: D(3, 'quickie', { shot: [-2.101, -0.935], tap: 0.8 }, b => { slab(b, 'shaft', 11, 18.6, 0, .3); b.vent9(14.8, .3, 1.9, 6); for (const d of [-1, 1]) b.land('shaft', [[14.8 + d * .97, .3], [14.8 + d * 1.9, .3], [14.8 + d * 1.9, 1.7], [14.8 + d * 1.68, 1.7], [14.8 + d * 1.12, .85]].slice()[d < 0 ? 'reverse' : 'slice']()); b.guy('clench', 18.6, 6.2, { sip: 1.55, holds: 1 }); })
  });

  const SET = {};
  for (const id in FORTS) { const { world, name, boss, ...f } = FORTS[id]; Levels.defs.push({ id, world: W + world, name, ...(boss ? { boss: true } : {}), build: f.build, q: f.q }); SET[id] = f; }
  { const n = 'rectall'; Levels.batch(n, SET); delete Levels.built[n]; }         // batch() is for forts that take the place of older ones: it sets everything up, but nothing here has been rebuilt, so the list of rebuilt forts stays as it was
  return Levels;
});
