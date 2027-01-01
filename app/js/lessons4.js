/* Dust-Up: the little scenes that explain the four newer campaigns. The throws were found by tools/lessons4.js. */
(function (root, make) { if (typeof module === 'object' && module.exports) make(require('./levels.js')); else make(root.Levels); })(typeof globalThis !== 'undefined' ? globalThis : this, function (Levels) {
  'use strict';
  const D = (world, q, o, build) => ({ id: 'demo', world, name: '', q, ...o, build }), SEA = { water: { y: 1.7 } };
  Object.assign(Levels.DEMOS, {
    squelch: D(10, 'squelch', { ...SEA, shot: [-2.231, -0.515], tap: 0.8 }, b => { const y = b.boat(14.6, 4.4); b.bot('mini', 13.8, y); b.bot('sweeper', 15.4, y); }),
    rerun: D(14, 'rerun', { shot: [-2.297, -0.12], tap: 0.7 }, b => { b.stack('hay', 13, 0, 3); b.bot('sweeper', 15.4, 0); b.stack('hay', 17.4, 0, 1); b.bot('mini', 17.4, .95); }),
    turnip: D(13, 'turnip', { water: { y: 1.9 }, shot: [-1.950, -1.218], tap: 1 }, b => { const y = b.boat(14.6, 4); b.bot('mini', 13.8, y); b.bot('mini', 15.4, y); }),
    polly: D(22, 'polly', { shot: [-2.293, -0.160], tap: 0.5 }, b => { const X = 16.4, Y = 4.15, R = 3.1, at = d => [X + R * Math.sin(d * Math.PI / 180), Y - R * Math.cos(d * Math.PI / 180)], arc = (d0, d1, n = 12) => Array.from({ length: n + 1 }, (_, i) => at(d0 + (d1 - d0) * i / n)); b.hill('door', [[X - 2.6, 0], [X - 2.2, .7], [X + 2.2, .7], [X + 2.6, 0]], null, {}); b.compass(X, Y, R, 90, { tip: 2.72, floor: [...arc(0, 180), ...arc(181, 290), [X - 1.9, Y - 1.1], [X - 1.9, Y - 1.9], ...arc(322, 360)] }); b.cased(() => b.bot('mini', X - 2.35, Y - 1.1, { hpk: 2 })); b.bot('sweeper', 11.4, 0); }),
    skip: D(10, 'fluff', { ...SEA, shot: [-2.262, -0.358] }, b => { b.prop('pier', 13, 4.2, 5, .45); const y = b.raft(16.4, 2.8); b.bot('mini', 16.4, y); }),
    faucet: D(11, 'fluff', { water: { y: 0, then: 2.4 }, shot: [-2.152, -0.783] }, b => { b.push('faucet', 11.4, 3.6); b.bot('sweeper', 14, 0); b.bot('mini', 16, 0); const d = b.put('hull', 18.6, 0, { w: 3, h: .8 }); b.put('duck', 18.6, d); }),
    toon: D(14, 'fluff', { cartoon: true, shot: [-2.210, -0.634] }, b => { b.prop('mesa', 11.4, 0, 1.8, 3.2); b.prop('mesa', 17.4, 0, 1.8, 3.2); b.put('plank', 14.4, 3.2, { w: 5.2, weak: true }); b.bot('mini', 13.6, 3.44); b.bot('mini', 15.2, 3.44); }),
    pause: D(15, 'fluff fluff', { gap: 1.9, shot: [-2.222, -0.554], shot2: [-2.281, -0.2] }, b => { b.push('pause', 11, 4); b.arm(14.4, 3.2, 3.6, 2); b.bot('sweeper', 17.6, 0); }),
    quake: D(16, 'fluff', { quake: 4.2, shot: [-2.017, -0.367] }, b => { let y = b.hut('battery', 14.6, 0, 2.4, 'tin', { roof: { w: 3.4 } }); y = b.stack('tower', 14.6, y, 2, { h: 1.2 }); b.bot('mini', 14.6, y); b.bot('sweeper', 14.6, 0); }),
    buzzer: D(2, 'fluff', { shot: [-2.298, -0.080] }, b => { const A = (...p) => b.hill('attic', p, null, {}); A([11, 0], [11, 2.55], [17.4, 2.55], [17.4, 0]); b.belt(14.2, 3, 6.4, 3.5); b.push('buzzer', 9.2, 2.2, 0, 1.15, 1.15); b.bot('mini', 13, 3); b.bot('sweeper', 14.8, 3); }),
    seed: D(18, 'fluff', { shot: [-2.273, -0.279] }, b => { b.seed('gourd', 13.6, 0, { big: 1.2 }); b.put('plank', 13.6, .6, { w: 2.6 }); b.stack('pot', 13.6, .84, 2); b.bot('mini', 13.6, 2.94); }),
    cloud: D(19, 'fluff', { shot: [-2.030, -1.079] }, b => { b.push('cloud', 10.4, 4.9, 0, 1.9, 1); for (const x of [13.4, 17]) { b.seed('vine', x, 0, { tall: 4 }); b.put('plank', x, .6, { w: 2.2 }); b.bot('mini', x, b.stack('pot', x, .84, 2)); } }),
    poles: D(22, 'fluff', { shot: [-2.178, -0.708] }, b => { b.push('poles', 11, 4.2); let y = b.pin('photo', 14.2, 4.2); b.bot('mini', 14.2, y); y = b.pin('note', 17.4, 4); b.bot('mini', 17.4, y); }),
    hum: D(25, 'fluff', { hum: [1.5, 2.1], shot: [-2.286, 0.240] }, b => { b.mag(16.2, 5.4, { coil: true, R: 5.6, pull: 84 }); b.bot('mini', 14, b.stack('block', 14, 0, 1), { hpk: 3 }); b.bot('mini', 15.6, 0, { hpk: 3 }); }),
    /* and three things the robots thought of for Round 2 */
    boom: D(0, 'fluff', { shot: [-2.099, -0.063] }, b => { b.put('tnt', 12.6, 0); b.bot('sweeper', 13.8, 0); b.put('tnt', 15, 0); const y = b.stack('block', 16.4, 0, 2); b.bot('mini', 16.4, y); b.bot('mini', 17.8, 0); }),
    balloon: D(0, 'fluff', { shot: [-2.036, -1.07] }, b => { b.balloon(14.4, 3.6, 'mini'); b.prop('mags', 18, 0, 1.4, 1.2); b.bot('mini', 14.4, 0); }),
    cannon: D(0, 'fluff', { shot: [-2.271, -0.366] }, b => { b.prop('mags', 11.4, 0, 1.6, 1.6); b.gun(11.4, 1.6, 0, { v: 16 }); const y = b.stack('block', 16.6, 0, 2); b.bot('mini', 16.6, y); b.bot('sweeper', 18.6, 0); b.stack('block', 20, 0, 3); }),
    /* the three newest robots */
    sudsy: D(0, 'fluff', { shot: [-2.299, 0.06] }, b => { b.bot('sudsy', 12, 0); b.bot('mini', 14, 0); b.bot('sweeper', 15.6, 0); }),
    wedge: D(0, 'fluff fluff', { gap: 3, shot: [-2.298, -0.097], shot2: [-0.557, -2.231] }, b => { b.bot('wedge', 13.4, 0); }),
    scoop: D(0, 'clod fluff', { gap: 3, shot: [-2.3, 0.023], shot2: [-2.298, -0.097] }, b => { b.bot('mini', 13.6, 0); b.bot('scoop', 13.6, 0); })
  });
  return Levels;
});
