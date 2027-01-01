/* Dust-Up: who gets introduced a second time (10.11). Some bunnies and robots turn up in one place and then not again for sixty levels or more. By then nobody remembers what they do, so they get another little scene, right before the level they come back in, and one that looks like that level.
   Everybody else is explained once in the whole game, when they first turn up (lack in main.js).

   BACK   which level: [who it is (the lesson from the first time), the scene for this time]. A level code is Round 1, with an r behind it Round 2. main.js shows it only to somebody who has had the first lesson and has not won the level yet, and only once.
          Somebody who meets them for the first time in such a level (nobody has to play the campaigns in order) gets this scene with the words of the first lesson, and that counts for both
   GUIDE  the scene the bunny guide shows, where the one of the first lesson is a special case
   Seen ones are kept with the first lessons (save.seen), but the progress code carries the first ones only. Whoever moves to another phone may see one again, if that level is still to be won.
   SAID   what the card says: a heading and one or two lines, 150 letters at most

   Three more come back inside the lesson of something else, because that is what they are there for: Blowie with the lifts (lift7, Air Male 3), Sticky with the roller coaster (coaster7, Tilt-a-Hurl 2) and Shocker with the panel (console, The Shaft 3).
   How to find out who has been away for long: node tools/meet.js. It also says which lesson comes before which level, and whether everybody in its scene gets what is coming to them. */
(function (root, make) { if (typeof module === 'object' && module.exports) { require('./lessons4.js'); module.exports = make(require('./levels.js')); } else make(root.Levels); })(typeof globalThis !== 'undefined' ? globalThis : this, function (Levels) {
  'use strict';
  const at = a => [-Math.cos(a * Math.PI / 180) * 2.299, -Math.sin(a * Math.PI / 180) * 2.299], D = (world, q, o, build) => ({ id: 'demo', world, name: '', q, ...o, build }), same = k => ({ ...Levels.DEMOS[k] });
  const mail = f => b => { for (const T of b.mail7) Object.assign(b, T); f(b); };          // the building tools of Nice Package (parcel_levels.js says why they have to be handed out)
  Object.assign(Levels.DEMOS, {
    /* through metal: what Shocker is really for. Up to his first level there is none */
    zip2: D(2, 'zip', { shot: [-2.255, -0.398], tap: 0.54 }, b => { b.hut('battery', 13.6, 0, 2.4, 'tin', { roof: { w: 3.2 } }); b.bot('sweeper', 13.6, 0); }),
    achoo2: D(8, 'achoo', { shot: at(18), tap: 0.7 }, b => { b.stack('spool', 13.4, 0, 3); b.bot('mini', 15, 0); b.bot('sweeper', 16.5, 0); }),
    achoo3: D(15, 'achoo', { shot: at(14), tap: 0.9 }, b => { b.stack('crate', 13.4, 0, 3); b.stack('crate', 14.5, 0, 2); b.bot('mini', 16.5, 0); b.bot('sweeper', 18, 0); }),
    /* in the garden, where he lives. His first two levels are at the bottom of the sea */
    turnip2: D(18, 'turnip', { shot: [-2.222, -0.554], tap: 0.8 }, b => { b.prop('stone', 11.4, 0, .8, 2); const y = b.hut('log', 14.6, 0, 2.6, 'plank', { post: { h: 1.2 } }); b.bot('mini', 14.6, y); b.bot('sweeper', 14.6, 0); }),
    rerun2: D(21, 'rerun', { shot: at(4), tap: 0.5 }, b => { const y = b.hut('core', 13.6, 0, 2.2, 'plank', { roof: { w: 3.4 } }); b.bot('sweeper', 13.6, 0); b.bot('mini', 13.6, y); b.bot('mini', 16.6, 0); }),
    /* no tap: the ball stays where it is, and he goes through a wall with it */
    snacky2: D(33, 'snacky', { shot: at(11) }, mail(b => { b.hung('ball', 8.6, 3.2, 7.6); b.stack('brick', 13.4, 0, 3, { w: 1.1 }); b.bot('max', 15.3, 0); b.bot('mini', 17, 0); })),
    sudsy2: D(15, 'fluff', { shot: at(21), len: 6 }, b => { b.prop('porch', 13.2, 0, 1, 3.3); b.prop('porch', 13.8, 3.3, 4.4, .24, -.14); b.bot('sudsy', 13.1, 3.4); b.bot('sweeper', 19.2, 0); b.bot('mini', 20.8, 0); }),
    buzzer2: D(17, 'fluff', { shot: [-2.152, -0.783] }, b => { b.push('buzzer', 11, 3.6); b.trap(14, 5, 2.4, 1); b.bot('mini', 14, 5); b.trap(17.6, 5.6, 2.4, 2); b.bot('mini', 17.6, 5.6); }),
    tacky2: same('tacky'), wedge2: same('wedge'), scoop2: same('scoop'), fan2: same('fan'), dock2: same('dock')
  });
  Levels.BACK = { a7: ['zip', 'zip2'], p9: ['dock', 'dock2'], p10: ['achoo', 'achoo2'], n5: ['sudsy', 'sudsy2'], n18: ['achoo', 'achoo3'], x3: ['wedge', 'wedge2'], x5: ['scoop', 'scoop2'], g1: ['buzzer', 'buzzer2'], o3: ['turnip', 'turnip2'], z9: ['rerun', 'rerun2'], w7: ['fan', 'fan2'], ddm20: ['snacky', 'snacky2'], n2r: ['tacky', 'tacky2'] };
  Levels.GUIDE = { zip: 'zip2', turnip: 'turnip2' };
  Levels.SAID = {
    zip2: ['Shocker likes it metal', 'Tap near metal and the shock runs through every piece that’s touching, and into any robot touching that.'],
    achoo2: ['Blowie’s back', 'It’s been a while. Tap close to something and he blows, then blows again. Whatever’s in front of him lands on whoever’s behind it.'],
    achoo3: ['Blowie blows into town', 'Tap when he’s close, and whatever’s in front of him goes flying, crates and robots alike. Yes, he still blows twice.'],
    turnip2: ['Stiffy’s up again', 'Tap right above a target and he plants himself. Up comes something long and hard, and off comes whatever was on top.'],
    rerun2: ['A rerun of Rerun', 'Tap, and a second one leaves the launcher, right behind him. The first one clears the way, the second one comes in after.'],
    snacky2: ['Muncher’s hungry again', 'He eats the first box he hits, and then he’s what was in it. With a bowling ball in him he goes through walls. Don’t tap, or it all comes back out.'],
    sudsy2: ['Nutsack hangs high', 'Get him rolling and he flattens whoever’s in his way. The higher he hangs, the harder he drops.'],
    buzzer2: ['The buzzer’s back', 'This time it’s wired to the floor. Hit it, and every trapdoor opens, no matter who’s standing on it.'],
    tacky2: ['Sticky’s still sticky', 'Let her stick to something, then tap. She snaps back toward you, yanks it along, and swings in for another go.'],
    wedge2: ['Wedgie’s riding up again', 'Low shots still slide up his crack and over his head. Drop in from above, or take him from behind.'],
    scoop2: ['Codpiece is back', 'Nothing gets to whoever’s tucked under him. Knock Codpiece off first, then go for the junk.'],
    fan2: ['The blower’s back', 'Low shots come right back at you. Lob one over the blades, and come down on top of him.'],
    dock2: ['They’re getting it up again', 'As long as that dock is running, limp robots don’t stay limp. Smash the dock first, or finish everybody at once.']
  };
  return Levels;
});
