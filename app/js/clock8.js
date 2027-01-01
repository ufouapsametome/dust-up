/* Dust-Up: clockwork, batch 8 (10.14; its number, and the end of every name that came with it, is 21). The opposites: six forts that said the same thing as some other fort, taken out and put back as the opposite of what they were. Laid out like clock56.js: both rounds of each side by side, and everything about a fort written beside it. The new parts are in gears7.js, their pictures in art12.js, their noises in fx7.js.
   THE SIX PLANS (written before any of it was built, and brought up to date afterwards):
   k18 The Sticky Floor 18, You Lick It, You Bought It. WAS: two towers of glass to smash, like half the kitchen. NOW: a shop, where smashing is the one thing you must not do. IDEA: whoever touched it last has bought it. They cannot pay. JOKE: the name of the fort, at last.
       WAY: shove the one by the tea set under the table, drop the salt on the one below it, and then, where the salt was, shove the third into the cupboard. WORSE: anything you break yourself costs the last bunny in line, and that lot is no use against anybody afterwards. ROUND 2: FIRST BREAKAGE FREE. So the first one has to be somebody with something left to break.
   m13 The Hairy Moon 13, Skinny-Dip Crater. WAS: rocks dropped into a crater, like three other craters. NOW: a hot spring that throws them out of it. IDEA: it blows when tickled, and takes whatever floats over the hole. JOKE: OLD FARTFUL.
       WAY: wake the two at the far end, then off the back wall for the one behind the rock. WORSE: the rock rolls in and sits on the hole like a cork. ROUND 2: they took something and nothing wakes them. Now the cork is the way (it hangs over the hole on a rope): a blow that goes nowhere is not lost.
   h6  The Shityard 6, Booty in the Hold. WAS: robots in a crate hut on a boat, one of ten. NOW: the boat is upside down on the bottom, with its air in it, and they are under it. IDEA: let go of it under water and it comes up like a cork, into the gangway. JOKE: the TUB HUMPER, keel up.
       WAY: the tide first, then somebody heavy on the chain. WORSE: the chain first, and it rides up with the tide as gently as you like. ROUND 2: the bung is out. The cork has to go in while there is still air to keep.
   g15 Spin to Sin 15, Parting Gifts. WAS: a pyramid of prizes to knock over, the same as Spin to Sin 4. NOW: a pile nobody can knock over. IDEA: every parcel has a boxing glove in it, and the arrow says which way it goes. A robot in the way is a link in the chain. JOKE: they pack a punch.
       WAY: the third floor first, then the ground floor. WORSE: the ground floor first knocks out the one robot the other chain needed. ROUND 2: that robot has gone home, and the first box points the other way. A chute drops a bunny into the gap where he stood: two of them, or one who humps once she is in.
   u13 The Hard Wood 13, Banana Hammock. WAS: a plank on ropes to cut so that they fall, like two other planks. NOW: a banana full of hot air, so that they rise. IDEA: with one rope left it floats straight above that stake. JOKE: it is a banana hammock.
       WAY: leave the rope with the thorns above it. WORSE: the nearest rope is that one. Cut it and the last stop is the clubhouse. ROUND 2: the thorns are too high for any rope. Let go of it altogether, from the right place.
   y14 Four-Letter Town 14, Oh, Poo. WAS: robots on pillars of letters to knock down, like three other streets. NOW: the letters do the knocking. IDEA: a typewriter. The hammer never moves, the page does. JOKE: the F-WORD PROCESSOR.
       WAY: two letters, a space for the iron, one more letter. WORSE: a third letter bends the hammer for good. ROUND 2: it starts in the middle, and somebody rides on top: only a carriage return from the very end throws him. */
(function (root, make) {
  if (typeof module === 'object' && module.exports) make(require('./levels.js'), require('./sim.js'));
  else make(root.Levels, root.Sim);
})(typeof globalThis !== 'undefined' ? globalThis : this, function (Levels) {
  'use strict';
  const CLOCK = {
    k18: {
      settle: 60, q: 'fluff fluff fluff fluff', tough: 1, star: ['shots', 3], pom: [5500, 9500], tip: 'You break it, you bought it. So do they',
      hints: ['Nothing in this shop hurts a robot. But whoever breaks something pays for it, and they’re broke. You pay with the last bunny in line.', 'It’s whoever touched it last. Shove him into it, or drop it on him, and it’s his.', 'A low Fluffer shoves the one by the tea set under the table. Cut the rope the salt hangs from. Then, where the salt was, straight at the one by the cupboard.'],
      lines: [['the tea set, the salt, the cupboard', 'fluff:-4', 'fluff:30', 'fluff:24'], ['the salt first', 'fluff:30', 'fluff:24', 'fluff:-4'], ['at the cupboard, through the salt: does not work', 'fluff:24', 'fluff:-4', 'fluff:30', 'fluff:24']],
      two: { q: 'fluff fluff fluff fluff', tough: 1, star: ['shots', 3], pom: [5500, 9500], tip: 'Today only: the first breakage is free',
        hints: ['The shop gives away one coupon. The first robot who breaks something gets it, and what he broke is gone all the same.', 'So the coupon has to go to somebody who has something left to break afterwards. Only one of them has two salt shakers over his head.', 'Both ropes first, with one Fluffer through the two of them. Then the cupboard, and the tea set last.'],
        lines: [['both ropes, the cupboard, the tea set', 'fluff:30', 'fluff:24', 'fluff:-4'], ['the tea set first, like last time: does not work', 'fluff:-4', 'fluff:30', 'fluff:24', 'fluff:24']] },
      build(b, two) {
        b.placard(two ? ['TODAY ONLY', 'FIRST BREAKAGE FREE'] : ['YOU BREAK IT', 'YOU BOUGHT IT'], 7.6, 0, 3.4, 1.9, { b: .92 });
        /* a table by the door. Under it, the tea set, and a customer looking at it. On it, somebody under the salt, which hangs on a rope */
        b.solid21('shelf', [[11.2, 1.3], [11.2, 1.5], [14.8, 1.5], [14.8, 1.3]]); b.bot('mini', 11.9, 0); b.bot('sweeper', 13.6, 1.5); b.put('teacup', 13.1, 0); b.put('teacup', 13.7, 0);
        if (!two) b.hang('shaker', 13.6, 3.35, 6.0, { weak: true }); else { b.hang('shaker', 13.0, 3.35, 6.0, { weak: true }); b.hang('shaker', 14.2, 3.35, 6.0, { weak: true }); }
        /* a shelf at the back with a cupboard on it: the good china is in there, and somebody is looking at that too. The salt hangs in the way */
        b.solid21('shelf', [[17.85, 2.8], [17.85, 3.0], [21.2, 3.0], [21.2, 2.8]]); b.solid21('shelf', [[19.0, 3.8], [19.0, 3.95], [21.2, 3.95], [21.2, 3.8]]); b.solid21('shelf', [[21.05, 3.0], [21.05, 3.8], [21.2, 3.8], [21.2, 3.0]]);
        b.bot('mini', 18.3, 3.0); b.put('teacup', 19.4, 3.0); b.put('teacup', 19.95, 3.0);
        b.shop21({ coupons: two ? 1 : 0 });
      }
    },
    m13: {
      settle: 0, q: 'fluff fluff fluff', tough: 1, star: ['shots', 2], pom: [5000, 9000], tip: 'Old Fartful blows when tickled',
      hints: ['They’re asleep in the hot spring. A touch wakes them, and whatever is awake in the pool drifts to the hole. So does Fluffer, and she tickles.', 'The rock on the rim is a cork. If it rolls in, nothing goes up any more.', 'Over the rock and into the two at the far end. Then higher, off the back wall, so she drops in behind the rock.'],
      lines: [['the far end, then off the back wall', 'fluff:13', 'fluff:18:-:1:3'], ['the other way round', 'fluff:18', 'fluff:13:-:1:3'], ['the rock goes in: does not work', 'fluff:6', 'fluff:14:-:1:3', 'fluff:18:-:1:3']],
      two: { q: 'fluff fluff fluff', tough: 1, star: ['tight21', 0], pom: [2500, 5000], tip: 'They took a pill. Nothing wakes them now',
        hints: ['Sound asleep, every one of them. A blow only takes what floats over the hole, and they don’t budge.', 'The gauge on the wall shows what a blocked hole does. A blow that goes nowhere isn’t lost. And there’s a rock hanging right over the hole.', 'A high Fluffer through the rope. Then two more into the pool: the first one fills the gauge, the second one empties the pool.'],
        lines: [['the rope, and two to tickle', 'fluff:30', 'fluff:14:-:1:3', 'fluff:14:-:1:3'], ['like last time: does not work', 'fluff:13', 'fluff:18:-:1:3', 'fluff:13:-:1:3']] },
      build(b, two) {
        b.placard(['OLD FARTFUL', two ? 'DO NOT BLOCK THE HOLE. WE MEAN IT' : 'DO NOT BLOCK THE HOLE'], 6.6, 0, 3.6, 1.7, { b: .92 });
        /* a crater: a low rim on the near side (with the rock on it, the first time), a wall at the back to bounce off, and the hole at the bottom */
        b.land('moon', [[9.8, 0], [11.0, 1.5], [12.2, 1.5], [13.4, 0.3], [17.4, 0.3], [18.4, 1.5], [18.8, 4.4], [20.0, 4.4], [21.4, 0]]);
        if (!two) b.spring21(15.4, 0.3, { pool: [12.2, 18.6, 1.5], in: [['mini', 13.3], ['mini', 16.3], ['sweeper', 17.5]] });
        else b.spring21(15.4, 0.3, { pool: [12.2, 18.6, 1.5], burst: 1, in: [['mini', 13.3, 1], ['mini', 16.5, 1], ['sweeper', 17.75, 1]] });
        if (!two) b.put('boulder', 11.6, 1.5); else b.hang('boulder', 15.4, 4.3, 7.4);
      }
    },
    h6: {
      settle: 0, q: 'fluff clod clod', tough: 1, water: { y: 0.14, then: 2.75, rate: 1.1, x0: 10.4 }, star: ['shots', 2], pom: [7500, 11500], tip: 'It’s upside down, and it’s full of air',
      hints: ['The two under the hull are dry as long as the air stays in. The two on the gangway wear harnesses. The valve on the wall lets the tide in.', 'A hull full of air wants to come up. Under water it comes up fast, and the gangway is right above it.', 'Fluffer on the valve. When the tide is in, Chode on the chain: only he’s heavy enough, and only he sinks.'],
      lines: [['the valve, then the chain', 'fluff:30', 'clod:15:-:1:2'], ['a high Chode, which is harder to aim', 'fluff:30', 'clod:75:-:1:2'], ['the chain first: does not work', 'clod:15', 'fluff:30', 'clod:15:-:1:3']],
      two: { q: 'fluff fluff clod clod', tough: 1, water: { y: 0.14, then: 2.75, rate: 1.1, x0: 10.4 }, star: ['shots', 3], pom: [7500, 11500], tip: 'Somebody pulled the plug',
        hints: ['The bung is out, so the air leaves as the water comes. Then those two get wet, and the hull stays where it is.', 'The cork is lying on the quay. It only keeps in what air is still there, so it has to go in while it’s dry.', 'A low Fluffer at the cork. A Fluffer on the valve. Then Chode on the chain.'],
        lines: [['the cork, the valve, the chain', 'fluff:-6', 'fluff:30', 'clod:15:-:1:2'], ['the valve before the cork: does not work', 'fluff:30', 'fluff:-6', 'clod:15:-:1:2', 'clod:15']] },
      build(b, two) {
        b.placard(['DRY DOCK 6', two ? 'BUNG MISSING. REWARD' : 'KEEP YOUR AIR IN'], 6.4, 0, 3.2, 1.7, { b: .92 });
        b.push('faucet', 8.6, 4.9);
        b.land('dock', [[13.9, 4.0], [13.9, 4.3], [18.6, 4.3], [18.6, 4.0]]);
        b.bell21(14.6, { under: ['mini', 'sweeper'], deck: [13.9, 18.6, 4.0, 4.3], on: [['mini', 15.4], ['sweeper', 17.2]], shackle: -1.2, bung: 1.25, cork: two ? [9.3, 0.32] : null });
      }
    },
    g15: {
      settle: 0, q: 'fluff fluff', tough: 1, star: ['shots', 1], pom: [6000, 9500], tip: 'Every box packs a punch. The arrow says which way',
      hints: ['Nothing in here falls over. Touch a box and a glove comes out the way the arrow points. It opens the next box, and so on.', 'A robot in the way gets punched, and the punch carries on through him. Once he’s gone, there’s a hole in the chain.', 'Fluffer at the box on the third floor, on the left. Then the box on the floor, at the front.'],
      lines: [['the third floor, then the ground floor', 'fluff:16', 'fluff:0'], ['one Fluffer and a hump', 'fluff:3:.8'], ['the ground floor first: does not work', 'fluff:0', 'fluff:16']],
      two: { q: 'fluff fluff', tough: 1, star: ['shots', 1], pom: [5000, 8000], tip: 'One of them went home. He was a link in the chain',
        hints: ['Same boxes, but one robot is missing, and the punch used to go through him. The box at the front points the other way, too.', 'A bunny in the gap where he stood opens whatever she touches. The chute drops her right into it.', 'Two Fluffers down the chute, one after the other. The first opens the box beside her, the second the one underneath.'],
        lines: [['two down the chute', 'fluff:73', 'fluff:41'], ['the chute, and the box behind the one at the front', 'fluff:41', 'fluff:8'], ['one Fluffer: down the chute, and a hump once she sits in the gap', 'fluff:41:3.5'], ['like last time: does not work', 'fluff:16', 'fluff:0']] },
      build(b, two) {
        b.placard(['PARTING GIFTS', two ? 'ONE LINK MISSING' : 'THEY PACK A PUNCH'], 7.4, 0, 3.4, 1.7, { b: .92 });
        if (!two) b.gifts21({ x0: 11.6, cols: ['R', 'UR L R', 'U U', 'L D RU', 'L D', 'L R UD', 'L'], men: [['mini', 0], ['mini', 2], ['mini', 3], ['mini', 4], ['sweeper', 5], ['mini', 6]], aim: ['0,0', '1,2'] });
        else { b.gifts21({ x0: 11.6, cols: ['L', 'U LU R', 'D L', 'L D RU', 'L D', 'L R UD', 'L'], men: [['mini', 0], ['mini', 3], ['mini', 4], ['sweeper', 5], ['mini', 6]], aim: [] }); b.solid21('pole', [[16.22, 3.6], [16.22, 8.2], [16.4, 8.2], [16.4, 3.6]]); b.solid21('chute', [[12.5, 6.6], [12.68, 6.7], [14.12, 4.1], [13.94, 4.0]]); }
      }
    },
    u13: {
      settle: 0, q: 'fluff fluff fluff', tough: 1, star: ['shots', 1], pom: [5000, 9000], tip: 'It wants to go up. Let it, in the right place',
      hints: ['Cut a rope and the banana floats wherever the others let it. With one rope left, that’s straight above its stake.', 'There are thorns above the stake on the left. There’s a clubhouse above the one on the right.', 'Leave the left rope alone. Two low Fluffers along the floor cut the other two.'],
      lines: [['two along the floor', 'fluff:-10', 'fluff:-10'], ['one Fluffer, and a hump between the ropes', 'fluff:-10:1.1'], ['the nearest rope first: does not work', 'fluff:2', 'fluff:-10', 'fluff:-10']],
      two: { q: 'fluff fluff fluff', tough: 1, star: ['shots', 2], pom: [3000, 5000], tip: 'The thorns moved. So did the clubhouse',
        hints: ['The thorns are too high for any rope now. But with no rope at all it goes straight up.', 'So it has to be under the thorns when the last rope goes. That’s above the stake on the right.', 'The left rope, then the short one in the middle. Wait until it hangs still over the right stake, and cut that one last.'],
        lines: [['left, middle, and the right one last', 'fluff:2', 'fluff:-10', 'fluff:-10:-:1:3'], ['two with one Fluffer and a hump', 'fluff:2:.75', 'fluff:-10:-:1:3'], ['like last time: does not work', 'fluff:-10', 'fluff:-10', 'fluff:2']] },
      build(b, two) {
        b.placard(['HOT AIR TOURS', two ? 'NOW FLYING HIGHER' : 'MIND THE THORNS'], 6.4, 0, 3.4, 1.7, { b: .92 });
        const ropes = [[9.6, 1.4, 5.0], [14.2, 0, 2.4], [19.4, 0, 6.0]];
        if (!two) { b.solid21('porch', [[20.6, 4.9], [20.6, 5.95], [23.6, 5.95], [23.6, 4.9]]); b.blimp21(14.2, 2.54, { ropes, thorns: [[9.5, 8.9]], porch: [[20.6, 5.95, 1]], men: ['mini', 'sweeper', 'mini'], top: 9.4 }); }
        else { b.solid21('porch', [[5.4, 5.3], [5.4, 6.35], [8.4, 6.35], [8.4, 5.3]]); b.blimp21(14.2, 2.54, { ropes, thorns: [[19.5, 9.8]], porch: [[8.4, 6.35, -1]], men: ['mini', 'sweeper', 'mini'], top: 11.5 }); }
      }
    },
    y14: {
      settle: 0, q: 'rerun fluff clod', tough: 1, star: ['shots', 2], pom: [2500, 4000], tip: 'The hammer stays put. The page moves',
      hints: ['Hit the keys and the hammer comes up in the middle. Whoever is on the line there gets typed, and the page moves on one.', 'The iron weight would bend the hammer for good. The long bar at the front moves the page on without a blow.', 'Rerun on the keys, and tap for his rerun: two letters. Then Fluffer on the space bar, and Chode on the keys.'],
      lines: [['two letters, a space, a letter', 'rerun:10:.4', 'fluff:-10', 'clod:10'], ['the space and the letter in one', 'rerun:10:.4', 'fluff:-12:l.15'], ['a third letter: does not work', 'rerun:10:.4', 'fluff:10', 'clod:10']],
      two: { q: 'rerun clod fluff fluff', tough: 1, star: ['shots', 3], pom: [6500, 10500], tip: 'He’s riding the page. Send it home from far away',
        hints: ['The red lever sends the page all the way back. From the end of the line that’s a long way, and whoever rides on top can’t hold on.', 'So type to the end of the line first, and only then the lever. After that the first letter is under the hammer again.', 'Rerun on the keys with his rerun, Chode on the lever, Fluffer on the keys. Then stop: the iron is next.'],
        lines: [['to the end, home, and one more', 'rerun:10:.4', 'clod:34', 'fluff:10'], ['home too early: does not work', 'rerun:32', 'clod:10', 'fluff:-10', 'fluff:10']] },
      build(b, two) {
        b.solid21('typer', [[12.4, 0], [12.4, 0.75], [15.0, 2.25], [15.0, 3.1], [21.8, 3.1], [21.8, 0]]);
        if (!two) b.typer21({ x: 18.0, y: 4.7, cell: 1.05, line: ['mini', 'mini', 'iron', 'mini'], keys: [13.6, 1.66, 3.0, 0.36, 0.523], bar: [11.2, 0.17, 1.9, 0.34] });
        else b.typer21({ x: 18.0, y: 4.7, cell: 1.05, at: 2, far: 4, line: ['mini', 'iron', 'mini', 'mini'], riders: [['sweeper', 1]], keys: [13.6, 1.66, 3.0, 0.36, 0.523], bar: [11.2, 0.17, 1.9, 0.34] });
      }
    }
  };
  Levels.batch(21, CLOCK);
  return Levels;
});
