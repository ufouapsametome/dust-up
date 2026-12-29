/* Dust-Up: the picture story. One short scene before each room and one at the end.
   Everything is placed from the time alone, so a tap can jump ahead. cue() is for sounds and puffs of dust. */
(function () {
  'use strict';
  const clamp = (v, a, b) => v < a ? a : v > b ? b : v, lerp = (a, b, t) => a + (b - a) * t;
  const seg = (t, a, b) => clamp((t - a) / (b - a), 0, 1), smooth = q => q * q * (3 - 2 * q), glide = (t, a, b, x0, x1) => lerp(x0, x1, smooth(seg(t, a, b)));
  /* hopping along the floor: where it is, and how high */
  const hop = (t, a, b, x0, x1, n, h) => { const q = seg(t, a, b); return [lerp(x0, x1, q), q > 0 && q < 1 ? Math.abs(Math.sin(q * n * Math.PI)) * h : 0]; };
  const arc = (t, a, b, x0, y0, x1, y1, h) => { const q = seg(t, a, b); return [lerp(x0, x1, q), lerp(y0, y1, q) + 4 * h * q * (1 - q), q]; };
  const joy = (t, i, h = .5) => Math.max(0, Math.sin(t * 7.5 + i * 1.3)) * h;
  const stand = (K, k, x, y, mood, o = {}) => { const r = K.BUNNY[k].r; if (!o.high) K.shade(x, Math.max(0, y), r * 1.7); K.bunny(k, x, r * .97 + y, o.a || 0, mood, { sq: 1 + Math.sin(K.clock * 2.6 + x) * .015, vy: y > .05 ? 3 : 0, ...o }); };
  const nap = (K, k, x, a, i) => { const r = K.BUNNY[k].r; K.shade(x, 0, r * 1.7); K.bunny(k, x, r * .93, a, 'blink', { sq: 1 + Math.sin(K.clock * 1.7 + i) * .035 }); };
  const park = (K, k, x, y, face, a = 0, lit = true) => { const b = K.BOT[k]; if (y < 3) K.shade(x, Math.max(0, y), b.w); K.bot(k, x, y + b.h / 2, a, face, lit); };
  const thing = (K, k, w, h, x, y, a = 0, more = {}) => { K.stamp(K.Art.item({ k, w, h, seed: 3, hp: 1, max: 1, mat: K.Sim ? '' : 'card', ...more }), x, y + h / 2, a); };
  const zed = (K, x, y) => K.add({ k: 'zed', x, y, vx: .35, vy: .75, r: .2, gr: .14, t: 0, life: 1.9, drag: .2 });
  const glitter = (K, x, y, n, v) => { for (let i = 0; i < n; i++) { const a = K.rand(0, 6.28), q = v * Math.sqrt(Math.random()); K.add({ k: 'star', x, y, vx: Math.cos(a) * q, vy: Math.abs(Math.sin(a)) * q, r: K.rand(.08, .24), t: 0, life: K.rand(.6, 1.5), gy: -5, c: ['#ffe28a', '#ffffff', '#8ff0dc'][i % 3], drag: 1 }); } };
  const fork = (K, y, pull, who, mood) => {
    const S = K.SLING, up = y < .02; K.shade(S.x, y, 1.5); if (up) K.strap(pull[0], pull[1], who ? K.BUNNY[who].r : .1, -1); K.stamp(K.Art.launcher(), S.x, 1.98 + y, 0); if (up) K.strap(pull[0], pull[1], who ? K.BUNNY[who].r : .1, 1);
    if (who) { K.bunny(who, S.x + pull[0], S.y + pull[1], 0, mood, {}); K.loop(pull[0], pull[1], K.BUNNY[who].r); }
  };

  window.Scenes = [
    /* 0. Under the couch: the box */
    { room: 0, len: 12.7, lines: [[.4, 'Rent under the couch was one cracker a month. And a handjob.'], [3.6, 'Then the landlord, that cheap prick, ordered robot vacuums.'], [6.4, '“They suck up dust,” said Chode. “We’re dust. Do the math, shitheads.”'], [9.5, 'Fluffer found a fork. “Then let’s go fork them up.”']],
      cam: t => { const q = smooth(seg(t, 0, 2.6)) - smooth(seg(t, 2.8, 3.5)); return { x: -3.4 * q, z: 1 + .34 * q, y: 0 }; },
      cues(t, cue, K) {
        [.7, 1.6, 2.5].forEach((q, i) => cue(q, 'z' + i, () => { zed(K, i % 2 ? 6.6 : 5.4, 1.4); K.Sound('say', i % 2 ? 'clod' : 'fluff', 'zzz'); }));
        cue(3.42, 'box', () => { K.Sound('thump'); K.shake(.5); K.buzz(50); K.dust(12.6, .2, 9, 3, .5); K.dust(17.6, .2, 9, 3, .5); }); cue(3.5, 'eep', () => K.Sound('say', 'fluff', 'eep'));
        cue(5, 'boot', () => K.Sound('boot')); cue(5.7, 'huh', () => K.Sound('huh')); cue(6.3, 'rip', () => { K.Sound('rip'); K.dust(15, 4.4, 10, 3, .4, '#e8c79a'); });
        [[7.2, 11.2], [7.55, 18.9], [7.95, 9.0]].forEach(([q, x], i) => cue(q, 'land' + i, () => { K.Sound('hit', 'bot', 11); K.dust(x, .15, 5, 1.8, .24); }));
        cue(8.2, 'laugh', () => K.Sound('laugh', 'sweeper')); cue(9.74, 'fork', () => { K.Sound('hit', 'metal', 14); K.Sound('thump'); K.shake(.3); K.dust(2.7, .15, 7, 2.4, .3); }); cue(10.35, 'jump', () => K.Sound('hop')); for (let i = 0; i < 5; i++) cue(11.1 + i * .2, 's' + i, () => K.Sound('stretch', .2 + i * .18));
      },
      draw(t, K) {
        const y = t < 3 ? 14 : Math.max(0, 13 * (1 - Math.pow(seg(t, 3, 3.42), 2))), open = t > 6.35, shiver = t > 4.9 && t < 6.35 ? Math.sin(t * 46) * .022 * (1 + Math.sin(t * 7)) : 0;
        if (t > 3) { K.shade(15, y, 5.2); K.stamp(K.Art.crate(open ? 1 : 0), 15, 3 + y, shiver); }
        const back = smooth(seg(t, 8, 9.2)), pop = arc(t, 3.45, 3.95, 0, 0, 0, 0, 1)[1];
        const bots = [['sweeper', 6.5, 7.2, 11.2, 9.9], ['mini', 6.85, 7.55, 18.9, 18.4], ['mini', 7.2, 7.95, 9.0, 8.2]]; for (const [k, a, b, x, x2] of bots) { if (t < a) continue; const [bx, by, q] = arc(t, a, b, 15, 4.3, x, 0, 1.7), scared = t > 10.9; park(K, k, (q < 1 ? bx : lerp(x, x2, back)) + (scared ? smooth(seg(t, 11, 12)) * 1.2 : 0), by, q < 1 ? 'idle' : scared ? 'eek' : t > 8.1 && t < 9.4 ? 'laugh' : 'smug', q < 1 ? (1 - q) * 2.4 : 0); }
        const awake = t > 3.42; if (t > 9.3) { const fy = Math.max(0, 13 * (1 - Math.pow(seg(t, 9.3, 9.74), 2))), on = t > 10.95, p = smooth(seg(t, 11.05, 11.9)); fork(K, fy, [-2.0 * p, -.55 * p], on ? 'fluff' : null, 'aim'); }
        const clodX = lerp(6.35, 5.2, back); if (!awake) { nap(K, 'clod', 6.35, -.1, 1); nap(K, 'fluff', 5.2, .2, 0); }
        else { stand(K, 'clod', clodX, pop * .6, t < 4.2 ? 'fly' : t > 8 && t < 9.5 ? 'fly' : t > 11 ? 'happy' : 'calm'); if (t < 10.35) stand(K, 'fluff', lerp(5.2, 3.9, back), pop, t < 4.4 ? 'fly' : t > 8 && t < 9.6 ? 'fly' : 'calm'); else if (t < 10.95) { const [x, yy, q] = arc(t, 10.35, 10.95, 3.9, 0, 2.7, 2.62 - .44, 1.3); stand(K, 'fluff', x, yy, 'happy', { a: q * 6.283 }); } }
      } },

    /* 1. The kitchen: Achoo */
    { room: 1, len: 10.8, lines: [[.4, 'The vacuums holed up in the kitchen, sucking crumbs.'], [3.3, 'Blowie was allergic to oat bran. Blowie blows.'], [6.1, 'He blew his load all over breakfast.'], [8.5, '“Again!” cheered Shocker. “In my face this time!”']],
      cues(t, cue, K) {
        cue(.3, 'roll', () => K.Sound('roll')); for (let i = 0; i < 9; i++) cue(.5 + i * .24, 'd' + i, () => K.dust(1 + i * 1.6, .2, 2, 1.2, .24)); [1.5, 1.95, 2.4, 2.85].forEach((q, i) => cue(q, 'h' + i, () => K.Sound('hit', 'fluff', 9)));
        cue(4.5, 'ah', () => { K.say(10.7, 1.9, 'ah...', .6, '#fff6e2'); K.Sound('say', 'achoo', 'hm'); }); cue(5.15, 'ah2', () => { K.say(10.7, 2.2, 'AH...', .8, '#fff6e2'); K.Sound('say', 'achoo', 'eep'); });
        cue(5.95, 'choo', () => { K.Sound('sneeze'); K.shake(.5); K.buzz(60); K.dust(11, .9, 26, 9, .5, '#fff0d2'); K.add({ k: 'ring', x: 10.6, y: .8, r: .4, gr: 5, t: 0, life: .5, c: '#fff6e4' }); K.say(10.6, 3, 'ACHOO!', 1.7, '#fff6e2'); }); cue(6.1, 'crash', () => { K.Sound('smash', 'card'); K.Sound('ouch'); }); cue(6.5, 'fall', () => K.Sound('hit', 'card', 16));
        cue(7.9, 'zip', () => { K.Sound('zap'); K.dust(8.9, .2, 5, 2, .24); for (let i = 0; i < 4; i++) K.add({ k: 'arc', x: 8.9, y: .5, x2: 8.9 + K.rand(-1.4, 1.4), y2: .5 + K.rand(0, 1.5), t: 0, life: .4 }); }); ['fluff', 'clod', 'zip'].forEach((k, i) => cue(8.6 + i * .12, 'y' + k, () => K.Sound('say', k, 'yay')));
      },
      draw(t, K) {
        const b = seg(t, 5.98, 7.2), blow = Math.sin(b * Math.PI / 2), box = (x, y, d, s) => { const q = blow; thing(K, 'carton', 1.6, 1.2, x + q * d, y + Math.sin(q * Math.PI) * 2.6 * s * (1 - y * .02) + (q ? -y * q : 0), -q * 5 * s, { seed: 4 }); };
        const run = (a, z, x) => glide(t, a, z, -3 - a * 3, x); for (const [k, a, z, x, d] of [['sweeper', .1, 2.3, 15.2, 9], ['mini', .3, 2.6, 17.6, 8], ['mini', .5, 2.8, 13.3, 11]]) { const q = blow; park(K, k, run(a, z, x) + q * d, Math.sin(q * Math.PI) * 1.8, q > 0 ? 'ouch' : t < z ? 'eek' : t > 4.4 ? 'look' : 'smug', -q * 7); }
        box(16.4, 0, 9, 1); box(16.4, 1.2, 10, 1.4); box(18.6, 0, 8, .8); box(14.2, 0, 11, 1.1);
        const swell = seg(t, 4.3, 5.95), hid = glide(t, 3.8, 4.4, 9.1, 10.7), a = t > 5.98 ? arc(t, 5.98, 6.6, 10.7, 0, 9.9, 0, .9) : null; if (t > 3.5 && t < 5.98) stand(K, 'achoo', hid + Math.sin(t * 50) * .03 * swell, 0, 'aim', { sq: 1 + swell * .16 + Math.sin(t * 34) * .03 * swell, size: 1 + swell * .12 });
        const tip = smooth(seg(t, 6, 6.55)); K.shade(9.1, 0, 1.6); K.stamp(K.Art.item({ k: 'cereal', w: 1.7, h: 3.9, seed: 5, hp: 1, max: 1, mat: 'card' }), 9.1 - tip * 2.1, 1.95 - tip * 1.1, tip * Math.PI / 2 + (t > 3.4 && t < 5.9 ? Math.sin(t * 40) * .012 * (1 + swell * 2) : 0));
        if (a) stand(K, 'achoo', a[0], t > 8.5 ? joy(t, 2) : a[1], t < 7.2 ? 'hurt' : 'happy', { a: (1 - a[2]) * 3 });
        const f = hop(t, 1.2, 3.1, -2, 4.2, 5, .7), c = hop(t, 1.4, 3.4, -3.4, 2.7, 4, .5), f2 = hop(t, 7, 8.2, 0, .9, 2, .6), jf = t > 8.5; stand(K, 'fluff', f[0] + f2[0], f[1] + f2[1] + (jf ? joy(t, 0) : 0), jf ? 'happy' : t > 5.95 && t < 7 ? 'fly' : 'calm'); stand(K, 'clod', c[0] + f2[0], c[1] + f2[1] * .6 + (jf ? joy(t, 1, .3) : 0), jf ? 'happy' : t > 5.95 && t < 7 ? 'fly' : 'calm');
        if (t > 7.4) { const [zx, zy, q] = arc(t, 7.4, 7.9, 8.6, 11, 8.6, 0, 0); stand(K, 'zip', zx - .3, zy + (jf ? joy(t, 3) : 0), q < 1 ? 'fly' : 'happy'); }
      } },

    /* 2. The attic: Shimmer */
    { room: 2, len: 12, lines: [[.4, 'Fluffer chased the robots up to the attic, past Dad’s porn stash.'], [3.4, '“Who’s pulling that train?” asked Chode.'], [7, 'A jar of glitter rattled loose. Glitter: the herpes of crafts.'], [9.3, '“Free!” cried Herpes. “And I am never going away!”']],
      cues(t, cue, K) {
        for (let i = 0; i < 6; i++) cue(.5 + i * .42, 'h' + i, () => K.Sound('hit', 'fluff', 7)); cue(3.5, 'toot', () => K.Sound('toot')); for (let i = 0; i < 9; i++) cue(3.7 + i * .5, 'c' + i, () => { K.Sound('chuff'); K.add({ k: 'puff', x: -6.6 + (3.7 + i * .5 - 3) * 4.6, y: 2.2, vx: -.4, vy: .9, r: .12, gr: .4, t: 0, life: 1.2, c: '#d8d2ee' }); });
        cue(7.1, 'tick', () => K.Sound('huh')); cue(7.75, 'smash', () => { K.Sound('smash', 'glass'); K.Sound('scatter'); K.shake(.25); glitter(K, 11, .3, 60, 7); }); for (let i = 0; i < 6; i++) cue(8 + i * .2, 'g' + i, () => glitter(K, 11 + K.rand(-.8, .8), .3, 4, 2)); cue(9.3, 'pop', () => { K.Sound('scatter'); K.Sound('say', 'shimmer', 'yay'); glitter(K, 11, .8, 34, 6); }); cue(9.9, 'oh', () => K.Sound('ouch'));
      },
      draw(t, K) {
        if (t > 3 && t < 11) for (let i = 0; i < 3; i++) K.stamp(K.Art.train(i), -7 + (t - 3) * 4.6 - i * 1.6, 1.42 + Math.abs(Math.sin(t * 9 + i)) * .03, 0, -1, 1);
        K.shade(17.4, 0, 6); K.stamp(K.Art.item({ k: 'prop', fixed: 1, style: 'suitcase', w: 5.2, h: 1.7, seed: 4, hp: 1, max: 1 }), 17.4, .85); K.stamp(K.Art.item({ k: 'prop', fixed: 1, style: 'suitcase', w: 2.8, h: 1.4, seed: 7, hp: 1, max: 1 }), 18.2, 2.4); K.shade(12.4, 0, 2.2); K.stamp(K.Art.item({ k: 'prop', fixed: 1, style: 'mags', w: 1.7, h: 3.2, seed: 9, hp: 1, max: 1 }), 12.4, 1.6);
        const f = t > 9.4 ? 'eek' : t > 3.4 && t < 7 ? 'look' : 'smug'; park(K, 'mini', 15.6, 1.7, f); park(K, 'sweeper', 18.2, 3.1, f); park(K, 'mini', 20.2, 0, f);
        const jar = seg(t, 7.1, 7.75); if (jar < 1) K.stamp(K.Art.jar(), 12.4 - jar * 1.4, 3.95 - jar * jar * 3.5 + Math.sin(jar * 3) * .4, -jar * 2.4 + (t > 6.7 && t < 7.1 ? Math.sin(t * 40) * .05 : 0));
        else if (t < 9.35) { K.flat(); const g = K.g; g.fillStyle = '#ffc52e'; g.beginPath(); g.ellipse(11, -.02, 1.15, .42, 0, Math.PI, 0); g.fill(); for (let i = 0; i < 40; i++) { const a = (i * 2.4) % 3.14, q = Math.sqrt((i * .37) % 1); K.Art.star(g, 11 - Math.cos(a) * 1.1 * q, -Math.sin(a) * .42 * q - .02, .07 + .05 * Math.sin(K.clock * 9 + i), i % 2 ? '#fff0a8' : '#ffffff'); } }
        const line = [['fluff', 8.6], ['achoo', 7.2], ['zip', 5.9], ['clod', 4.4]]; line.forEach(([k, x], i) => { const h = hop(t, .2 + i * .15, 3 + i * .1, x - 11, x, 7, .55), glad = t > 9.5; stand(K, k, h[0], h[1] + (glad ? joy(t, i, .4) : 0), glad ? 'happy' : t > 7.7 && t < 9 ? 'fly' : 'calm'); });
        if (t > 9.3) { const [x, y, q] = arc(t, 9.3, 9.95, 11, 0, 10.4, 0, 1.9); stand(K, 'shimmer', x, y + (q === 1 ? joy(t, 5) : 0), 'happy', { a: q < 1 ? q * 6.283 : 0 }); }
      } },

    /* 3. The laundry: Tacky, and the big one */
    { room: 3, len: 12.8, lines: [[.4, 'One vacuum fled to the laundry room, among the skidmarks.'], [3.2, 'Sticky had been stuck in the dryer since Tuesday.'], [6.4, '“Is it still Tuesday?” she asked. “And why am I sticky?”'], [9.2, 'The Wet Vac rolled in, dripping. “Friday. I’m here to get you wet.”']],
      inDryer: (t, K) => t < 6 ? (x, y, a) => K.bunny('tacky', x, y, a, 'hurt', { size: 1.35 }) : () => {},
      cam: t => { const q = smooth(seg(t, 2.6, 3.6)) - smooth(seg(t, 5.8, 6.7)); return { x: 4.6 * q, y: 1.6 * q, z: 1 + .5 * q }; },
      cues(t, cue, K) {
        for (let i = 0; i < 6; i++) cue(.5 + i * .4, 'h' + i, () => K.Sound('hit', 'fluff', 7)); for (let i = 0; i < 6; i++) cue(3.3 + i * .44, 't' + i, () => K.Sound('hit', 'foam', 9)); cue(5.9, 'ding', () => K.Sound('medal')); cue(6, 'out', () => { K.Sound('hop'); K.Sound('say', 'tacky', 'whee'); K.dust(14.4, 4.6, 8, 3, .4, '#ffffff'); }); cue(6.95, 'splat', () => { K.Sound('stick'); K.goo(9.2, .3, 12); K.shake(.15); }); cue(8.3, 'snap', () => { K.Sound('bubble'); K.goo(11.6, 2, 5); });
        for (let i = 0; i < 5; i++) cue(9.2 + i * .5, 'r' + i, () => { K.Sound('thump'); K.shake(.22 + i * .03); K.buzz(30); }); cue(9.3, 'roll', () => K.Sound('roll')); cue(10.3, 'on', () => K.Sound('boot')); cue(11, 'ha', () => K.Sound('laugh', 'wetvac')); cue(11.3, 'eep', () => K.Sound('say', 'fluff', 'eep'));
      },
      draw(t, K) {
        const g = K.g; if (t > 6) { const [x, y] = arc(t, 6, 6.95, 14.6, 5.4, 9.2, .4, 1.1); if (t < 8.3) { K.flat(); g.lineCap = 'round'; for (const [c, w] of [['#c62d74', .17], ['#ff5fa2', .11], ['#ffc4dd', .04]]) { g.strokeStyle = c; g.lineWidth = w; g.beginPath(); g.moveTo(14.6, -5.2); g.quadraticCurveTo((14.6 + x) / 2, -((5.2 + y) / 2 - seg(t, 6.8, 8.2) * 1.8), x, -y); g.stroke(); } } }
        const vx = glide(t, 9.2, 11.6, 27, 18.2); if (t > 9.2) { park(K, 'wetvac', vx, 0, t < 10.3 ? 'off' : t > 11 ? 'laugh' : 'mad'); park(K, 'mini', glide(t, 9.6, 11.4, 24, 14.9), 0, 'laugh'); } else park(K, 'mini', glide(t, .3, 2.6, 5, 21.6), 0, 'eek');
        const scared = t > 9.4, back = smooth(seg(t, 10.2, 11.2)) * .9; [['fluff', 7.2], ['zip', 5.9], ['achoo', 4.6], ['clod', 3.1], ['shimmer', 1.7]].forEach(([k, x], i) => { const h = hop(t, .2 + i * .12, 2.6 + i * .1, x - 10, x, 6, .5); stand(K, k, h[0] - back, h[1], scared ? 'fly' : t > 7 && t < 9 ? 'happy' : 'calm'); });
        if (t > 6) { const [x, y, q] = arc(t, 6, 6.95, 15, 5.6, 9.2, 0, 1.1), sq = q < 1 ? 1.1 : 1 - .3 * Math.exp(-(t - 6.95) * 5) * Math.cos((t - 6.95) * 20); stand(K, 'tacky', x - back, y, q < 1 || scared ? 'fly' : 'calm', { a: q < 1 ? (1 - q) * 8 : 0, sq, chew: t > 7.4 && !scared }); if (q === 1) K.stamp(K.Art.sock(), x + .55 - back, 1.25, -.7, .62); }
      } },

    /* 4. The end */
    { room: 0, len: 15.5, lines: [[.4, 'The bunnies won the right to stay filthy.'], [3.6, 'The vacuums got honest work: bunny rides and cake delivery.'], [7.6, 'The landlord listed the shoebox as a “cozy studio.” Lying sack of shit.'], [10.8, 'Rent went up to two crackers. Fluffer slept through it, farting.']],
      cam: t => { const q = smooth(seg(t, 7.3, 8.3)) - smooth(seg(t, 10.4, 11.3)), n = smooth(seg(t, 10.8, 12.4)); return { x: 5 * q - 2.6 * n, y: 1.7 * q, z: 1 + .3 * q + .22 * n }; },
      cues(t, cue, K) {
        cue(.2, 'win', () => K.Sound('win')); for (let i = 0; i < 9; i++) cue(.3 + i * .32, 'c' + i, () => { glitter(K, 2 + i * 2.1, K.rand(4, 7), 14, 4); }); ['fluff', 'clod', 'achoo', 'zip', 'shimmer', 'tacky'].forEach((k, i) => cue(.6 + i * .13, 'y' + k, () => K.Sound('say', k, 'yay')));
        cue(3.8, 'bus', () => K.Sound('toot')); cue(4.2, 'roll', () => K.Sound('roll')); cue(7.7, 'purr', () => K.Sound('purr')); cue(8.9, 'mew', () => K.Sound('mew')); [11.6, 12.6, 13.6].forEach((q, i) => cue(q, 'z' + i, () => { zed(K, 4.6 + i * 1.5, 1.4); K.Sound('say', ['fluff', 'tacky', 'clod'][i], 'zzz'); }));
      },
      draw(t, K) {
        const crew = ['fluff', 'clod', 'achoo', 'zip', 'shimmer', 'tacky'];
        if (t < 3.6) { crew.forEach((k, i) => stand(K, k, .6 + i * 1.35, joy(t, i, .8), 'happy')); [['sweeper', 10.6], ['mini', 12.3], ['fan', 14], ['mini', 15.6], ['max', 17.6]].forEach(([k, x], i) => park(K, k, x, 0, t < 1 ? 'eek' : (t + i * .2) % 1.4 < .2 ? 'blink' : 'look', 0, true)); return; }
        if (t < 7.6) {
          const q = t - 3.6, bx = -2.6 + q * 4.2, bob = Math.abs(Math.sin(t * 9)) * .05; park(K, 'max', bx, 0, 'smug'); ['fluff', 'zip'].forEach((k, i) => K.bunny(k, bx - .45 + i * .92, .82 + .4 + bob + joy(t, i, .16), 0, 'happy', { vx: 3 }));
          const cx = 21.8 - q * 2.3; park(K, 'sweeper', cx, 0, 'look'); K.stamp(K.Art.item({ k: 'cake', w: 1.1, h: .8, seed: 2, hp: 1, max: 1, mat: 'cake' }), cx, .96 + bob); K.stamp(K.Art.item({ k: 'icing', w: 1.2, h: .22, seed: 2, hp: 1, max: 1, mat: 'sugar' }), cx, 1.46 + bob); K.stamp(K.Art.item({ k: 'candle', w: .22, h: .7, seed: 2, hp: 1, max: 1, mat: 'wax' }), cx, 1.92 + bob);
          park(K, 'fan', 17.6, 0, 'idle'); K.wind({ x: 17.6, y: .65, w: 1.15, wind: { len: 3.6 } }); stand(K, 'clod', 14.6, 0, 'happy', { a: -.12, vx: 9 }); stand(K, 'shimmer', 19.6, joy(t, 2, .4), 'happy'); stand(K, 'achoo', 5.6, joy(t, 4, .4), 'happy'); stand(K, 'tacky', 3.9, 0, 'calm', { chew: true }); return;
        }
        K.shade(15, 0, 5.2); K.stamp(K.Art.crate(0), 15, 3); const awake = t > 8.8 && t < 9.9; K.act('cat', 15.1, 5.72 + Math.sin(t * 1.6) * .02, { asleep: !awake, sx: 1, sy: 1 + Math.sin(t * 1.6) * .012 });
        park(K, 'mini', 10.3, 0, 'blink'); nap(K, 'clod', 7.2, -.1, 1); nap(K, 'achoo', 3.1, .1, 4); nap(K, 'zip', 8.5, .16, 3); nap(K, 'shimmer', 1.9, -.1, 2); nap(K, 'fluff', 4.4, .2, 0); nap(K, 'tacky', 5.8, -.16, 5);
        if (t > 12) { const q = smooth(seg(t, 12, 12.7)); K.flat(); K.g.globalAlpha = q; K.Art.txt(K.g, 'Happy Ending', 7.2, -4.2 - q * .4, 1.9, '#fff3dc', { stroke: '#5a2446', sw: .3 }); K.g.globalAlpha = 1; }
      } }
  ];
  window.Scenes.tools = { clamp, lerp, seg, smooth, glide, hop, arc, joy, stand, nap, park, thing, zed, glitter, fork };
})();
