/* Dust-Up: the second half of the story, on the far side of the dryer. Same rules as scenes.js: everything is placed from the time alone. */
(function () {
  'use strict';
  const { lerp, seg, smooth, glide, hop, arc, joy, stand, park, glitter } = window.Scenes.tools, TAU = Math.PI * 2, CREW = ['fluff', 'clod', 'achoo', 'zip', 'shimmer', 'tacky'];
  const float = (K, k, x, y, a, mood, o = {}) => K.bunny(k, x, y, a, mood, { vx: Math.sin(K.clock * 2 + x) * 2, vy: Math.cos(K.clock * 1.7 + x) * 3, ...o });
  const puppet = (K, x, y, a, sway = 1, size = 1, v = 0) => K.act('puppet', x, y + 1.1 * size, { v, a: a + Math.sin(K.clock * 8 + x * 2) * .1 * sway, sx: size, nod: Math.sin(K.clock * 8 + x * 2 - .9) * .07 * Math.min(1, sway) });
  const portal = (K, x, y, r, q) => {                                          // what is really behind that door
    if (q <= 0) return; const g = K.g; K.flat(); g.save(); g.globalAlpha = q; g.beginPath(); g.arc(x, -y, r, 0, TAU); g.clip(); const c = g.createRadialGradient(x, -y, 0, x, -y, r); c.addColorStop(0, '#fff3cf'); c.addColorStop(.22, '#c46ae0'); c.addColorStop(1, '#170a40'); g.fillStyle = c; g.fillRect(x - r, -y - r, r * 2, r * 2);
    for (let i = 0; i < 60; i++) { const a = i * 2.4 + K.clock * 1.6, d = ((i * .173 + K.clock * .5) % 1) * r; K.Art.star(g, x + Math.cos(a + d) * d, -y + Math.sin(a + d) * d, .03 + d * .05, i % 3 ? '#ffffff' : '#ffe28a'); } g.restore(); g.globalAlpha = 1;
  };
  const S = window.Scenes;

  /* 5. The Lint Moon: where the sock went */
  S[5] = { room: 3, len: 13.6, lines: [[.4, 'Sticky spotted her missing sock in the dryer. Crusty as ever.'], [3.7, '“I’ll try the delicate cycle,” she said. “I like it gentle.”'], [6.6, 'A hole opened up, straight onto the Hairy Moon.'], [9.6, 'Fluffer grabbed a helmet. “I’m going in. Deep into Uranus.”']],
    inDryer: () => () => {},
    cues(t, cue, K) {
      for (let i = 0; i < 5; i++) cue(.5 + i * .4, 'h' + i, () => K.Sound('hit', 'fluff', 6)); cue(3.9, 'hm', () => K.Sound('say', 'fluff', 'hm')); cue(4.7, 'hm2', () => K.Sound('say', 'tacky', 'hm')); cue(6.6, 'open', () => { K.Sound('float'); K.shake(.3); K.buzz(60); }); cue(7.2, 'tw', () => K.Sound('twinkle')); cue(8.2, 'tw2', () => K.Sound('twinkle'));
      CREW.forEach((k, i) => { cue(9.5 + i * .09, 'helm' + i, () => K.Sound('hit', 'plastic', 8)); cue(10.2 + i * .36, 'j' + i, () => K.Sound('say', k, 'whee')); cue(10.75 + i * .36, 'w' + i, () => { K.Sound('warp'); glitter(K, 15.55, 5.9, 8, 5); }); });
    },
    draw(t, K) {
      const D = K.Art.SPIN || { x: 15.55, y: 5.9, r: 2.45 }; portal(K, D.x, D.y, D.r * (.98 + .02 * Math.sin(K.clock * 4)), seg(t, 6.5, 7.4)); if (t > 6.5) { K.g.globalAlpha = .35 * seg(t, 6.5, 7.4); K.stamp(K.Art.puff('#e0a8ff'), D.x, D.y, 0, D.r * 4); K.g.globalAlpha = 1; }
      if (t < 6.4) { const w = t * 2; K.stamp(K.Art.sock(), D.x + Math.cos(w) * 1.2, D.y - Math.sin(w) * 1.1, -w, 1.1); }
      CREW.forEach((k, i) => { const x = 10.4 - i * 1.55, h = hop(t, .2 + i * .1, 2.6 + i * .12, x - 12, x, 6, .5), go = 10.2 + i * .36, wow = t > 6.6 && t < 9.4; if (t < go) stand(K, k, h[0], h[1] + (t > 9.4 && t < 10 ? joy(t, i, .3) : 0), wow ? 'fly' : t > 9.6 ? 'happy' : t > 3.7 && t < 6 ? 'aim' : 'calm', { helm: t > 9.5 + i * .09 }); else { const [px, py, q] = arc(t, go, go + .58, x, .4, D.x, D.y, 1.4); if (q < 1) K.bunny(k, px, py, -q * TAU, 'fly', { vy: 6, helm: 1, size: 1 - q * .55 }); } });
    } };

  /* 6. Tin Can Station: one switch */
  S[6] = { room: 5, len: 12.4, lines: [[.4, 'They tracked the sock to Sphincter Station.'], [3.6, 'Up here, gravity had an off switch. Everything hung loose.'], [6.3, 'The sign said DO NOT FINGER.'], [8.7, 'Technically, Blowie never fingered it. He blew on it.']],
    cues(t, cue, K) { cue(.6, 'boop', () => K.Sound('boot')); cue(4, 'huh', () => K.Sound('huh')); cue(7.3, 'ah', () => { K.say(12, 2, 'ah...', .6, '#fff6e2'); K.Sound('say', 'achoo', 'hm'); }); cue(8.1, 'ah2', () => { K.say(12, 2.3, 'AH...', .85, '#fff6e2'); K.Sound('say', 'achoo', 'eep'); }); cue(8.85, 'choo', () => { K.Sound('sneeze'); K.shake(.4); K.buzz(60); K.dust(12.6, 1, 24, 9, .5, '#fff0d2'); K.say(12, 3.1, 'ACHOO!', 1.6, '#fff6e2'); }); cue(9.1, 'click', () => { K.Sound('click'); K.Sound('float'); K.shake(.2); }); ['fluff', 'clod', 'zip'].forEach((k, i) => cue(9.8 + i * .2, 'y' + k, () => K.Sound('say', k, 'yay'))); cue(10, 'o', () => K.Sound('ouch')); },
    draw(t, K) {
      const up = smooth(seg(t, 9.1, 12)), f = i => up * (2.2 + (i * 1.7) % 2.4) + Math.sin(K.clock * 1.6 + i) * .2 * up, spin = i => up * ((i % 2) * 2 - 1) * (.7 + i * .2);
      K.shade(16.2, 0, 1.6); K.stamp(K.Art.item({ k: 'prop', fixed: 1, style: 'bulkhead', w: .5, h: 2.6, seed: 1, hp: 1, max: 1 }), 16.4, 1.3); K.stamp(K.Art.item({ k: 'prop', fixed: 1, style: 'switch', w: .7, h: .8, seed: 1, hp: 1, max: 1, down: t > 9.1 }), 15.9, 2.1, 0, 1.4); K.stamp(K.Art.ui('sign', 2.7, 1, g => { K.Art.rr(g, -1.3, -.45, 2.6, .9, .1); g.fillStyle = '#fff6dc'; g.fill(); g.lineWidth = .05; g.strokeStyle = '#d8452f'; g.stroke(); K.Art.txt(g, 'DO NOT', 0, -.17, .36, '#d8452f'); K.Art.txt(g, 'FINGER', 0, .2, .36, '#d8452f'); }), 16.4, 3.4);
      [['sweeper', 18.4], ['mini', 20.2], ['mini', 14.2]].forEach(([k, x], i) => { const face = t > 9.1 ? 'eek' : t > 7.2 && t < 8.9 ? 'look' : 'smug'; if (up) K.bot(k, x, K.BOT[k].h / 2 + f(i), spin(i), face); else park(K, k, x, 0, face); });
      ['fluff', 'clod', 'zip', 'shimmer', 'tacky'].forEach((k, i) => { const x = 8.8 - i * 1.5, h = hop(t, .3 + i * .12, 2.7 + i * .1, x - 11, x, 6, .5); if (up) float(K, k, x, .5 + f(i + 3), spin(i + 1) * 1.6, 'happy'); else stand(K, k, h[0], h[1], t > 8.85 ? 'fly' : 'calm'); });
      const w = seg(t, 7, 8.85), ax = glide(t, 3.2, 5.4, -4, 12); if (up) float(K, 'achoo', 12 - up * 1.4, .5 + f(7), -up * 2.4, 'hurt'); else stand(K, 'achoo', ax + Math.sin(t * 50) * .03 * w, t > 3.2 && t < 5.4 ? Math.abs(Math.sin((t - 3.2) * 5.7)) * .5 : 0, t > 7 ? 'aim' : 'calm', { sq: 1 + w * .16, size: 1 + w * .12 });
    } };

  /* 7. The Marble Belt: which way is down */
  S[7] = { room: 6, len: 12, lines: [[.4, 'They drifted into the Chastity Belt.'], [3.7, 'Every ball out here had its own gravity. Heavy, low-hanging balls.'], [6.6, '“Feet first!” called Fluffer. “Ass second!”'], [9.2, 'The robots checked for feet. Then for asses. Nothing.']],
    cues(t, cue, K) { for (let i = 0; i < 6; i++) cue(.5 + i * .5, 'g' + i, () => K.Sound('hit', 'glass', 5)); cue(4.2, 'land', () => { K.Sound('thump'); K.shake(.2); K.buzz(30); }); [5, 5.5, 6].forEach((q, i) => cue(q, 'hop' + i, () => K.Sound('hit', 'fluff', 8))); cue(7, 'yay', () => K.Sound('say', 'fluff', 'yay')); cue(9.4, 'h', () => K.Sound('huh')); cue(10.2, 'o', () => K.Sound('out', 'mini')); cue(10.6, 'l', () => K.Sound('say', 'zip', 'yay')); },
    draw(t, K) {
      const X = 11.4, Y = 3.85, R = 2.8, on = (a, h) => [X + Math.sin(a) * (R + h), Y + Math.cos(a) * (R + h)], turn = t * .12, small = [[2, 6.2, .8, 1], [20.4, 6.4, 1.1, 2], [18.6, .4, .7, 3], [4.6, .1, .5, 0]];
      small.forEach(([x, y, r, i], n) => { const q = 1 - Math.pow(1 - seg(t, .1 * n, 2.4 + .2 * n), 3); K.stamp(K.Art.globe({ r: 1, style: 'marble' }, i), lerp(x - 9, x, q), y + (1 - q) * 6 + Math.sin(K.clock + n) * .12, 0, r); }); K.stamp(K.Art.globe({ r: R, style: 'marble' }, 0), X, Y, -turn * .4);
      ['fluff', 'clod', 'achoo', 'zip', 'shimmer', 'tacky'].forEach((k, i) => { const go = 3.6 + i * .24, a = -1.15 + i * .62 + (t > 5 ? smooth(seg(t, 5, 8)) * .5 : 0), r = K.BUNNY[k].r, [x, y] = on(a, r * .95 + (t > 6.6 ? joy(t, i, .35) : t > go + .7 ? Math.abs(Math.sin(t * 6 + i)) * .18 : 0)), q = seg(t, go, go + .7); if (t < go) return; const sx = -4 + i * .4, sy = 9 - i * .5; K.bunny(k, lerp(sx, x, q), lerp(sy, y, q) + Math.sin(q * Math.PI) * 1.4, q < 1 ? -q * TAU - a : -a, q < 1 ? 'fly' : 'happy', { vy: q < 1 ? 5 : 2 }); });
      if (t > 8.6) { const a = 3.75 + smooth(seg(t, 8.6, 10)) * .5, off = seg(t, 10.1, 12), [x, y] = on(a, .24 + off * off * 7); K.bot('mini', x, y, -a + off * 5, off > 0 ? 'eek' : 'look'); const b = on(3.3, .3); K.bot('sweeper', b[0], b[1], -3.3, t > 10 ? 'eek' : 'look'); }
    } };

  /* 8. Planet Sock: the party */
  S[8] = { room: 7, len: 13, lines: [[.4, 'Next stop, Planet Cumsock.'], [3.2, 'So this is where every missing sock ends up. Stiff as a board.'], [6.4, 'It was swingers’ night.'], [9.2, 'Then the Vacuum of Space showed up and sucked off the whole party.']],
    cues(t, cue, K) { cue(3.4, 'f', () => K.Sound('fanfare')); for (let i = 0; i < 6; i++) cue(6.4 + i * .4, 'c' + i, () => K.Sound('hit', 'fluff', 8)); cue(6.6, 'yay', () => K.Sound('say', 'tacky', 'yay')); cue(9.2, 'on', () => { K.Sound('thump'); K.Sound('out', 'bigvac'); K.shake(.5); K.buzz([60, 40, 90]); }); cue(9.9, 'pull', () => { K.Sound('pull'); K.shake(.2); }); [10.3, 10.8, 11.3, 11.8].forEach((q, i) => cue(q, 'g' + i, () => { K.Sound('gulp', i === 3); K.shake(.16); })); cue(10, 'eep', () => K.Sound('say', 'fluff', 'eep')); },
    draw(t, K) {
      const big = smooth(seg(t, 9, 9.9)), vx = lerp(27, 19.4, big), pull = seg(t, 9.9, 12.4); if (t > 8.9) { K.shade(vx, 0, 4.4); K.bot('bigvac', vx, 2.2 + Math.sin(K.clock * 40) * .02 * big, Math.sin(K.clock * 30) * .01, t > 11.9 ? 'laugh' : 'mad'); const g = K.g; K.flat(); g.lineCap = 'round'; g.strokeStyle = '#d9c8ff'; g.lineWidth = .05; if (t > 9.8) for (let i = 0; i < 16; i++) { const p = (K.clock * 1.1 + i * .13) % 1, q = 1 - p, y = 1.7 + ((i * .37) % 1 - .5) * (1 + q * 6); g.globalAlpha = Math.sin(p * Math.PI) * .6; g.beginPath(); g.moveTo(vx - 1.9 - q * 11, -Math.max(.1, y)); g.lineTo(vx - 1.9 - q * 11 + .8, -Math.max(.1, y)); g.stroke(); } g.globalAlpha = 1; }
      const dance = t > 3.2 && t < 9.3 ? 1 : 0; [[15.8, 10.3, 1], [13.6, 10.8, .86], [17.8, 11.3, .92], [11.4, 11.8, 1.06]].forEach(([x, go, z], i) => { const q = seg(t, go - .5, go), jump = dance ? Math.abs(Math.sin(t * 6.3 + i * 1.2)) * .5 : 0; if (t > go || t < 2.4 + i * .15) return; K.shade(x, jump, 1); const y = arc(t, 2.4 + i * .15, 2.9 + i * .15, 0, -2.6, 0, 0, .8)[1]; puppet(K, lerp(x, vx - 2, q * q), Math.max(y, -2.6) + jump + q * 1.2, -q * 1.4 + pull * -.25, dance, z * (1 - q * .4), i + 1); });
      CREW.forEach((k, i) => { const x = 9.2 - i * 1.5, h = hop(t, .2 + i * .12, 2.6 + i * .1, x - 12, x, 6, .5), d = t > 6.4 && t < 9.2; stand(K, k, h[0] + pull * (1.2 - i * .1) + (t > 9.9 ? Math.sin(t * 40 + i) * .03 : 0), h[1] + (d ? joy(t, i, .5) : 0), t > 9.2 ? 'fly' : d ? 'happy' : 'calm', { a: d ? Math.sin(t * 6.3 + i) * .2 : -pull * .2 }); });
    } };

  /* 9. Everybody home, and one question answered */
  S[9] = { room: 7, len: 21, move: [8.6, 0], lines: [[.4, 'The vacuum had swallowed one sock too many.'], [3.2, 'One gag, and it all came back up. Spitters are quitters.'], [5.9, 'The attic train pulled in. Then it pulled out.'], [9.4, '“Last stop! The Casting Couch! Pants optional!”'], [12, 'The driver hopped down.'], [14.6, '“My sock!” cried Sticky. “You’ve been pulling a train?”'], [17.6, 'The pussy had kept the other sock warm. And moist.']],
    cues(t, cue, K) {
      cue(.8, 'hic', () => K.Sound('gulp', true)); cue(2, 'hic2', () => K.Sound('gulp', true)); cue(3.2, 'boom', () => { K.Sound('spit'); K.Sound('out', 'bigvac'); K.Sound('fanfare'); K.shake(.6); K.buzz([60, 40, 120]); K.dust(18.4, 2.2, 40, 8, .6, '#d9c8ff'); glitter(K, 18.4, 2.6, 60, 9); }); for (let i = 0; i < 7; i++) cue(3.5 + i * .2, 'b' + i, () => K.Sound('hit', 'foam', 9));
      cue(5.9, 'toot', () => K.Sound('toot')); for (let i = 0; i < 5; i++) cue(6 + i * .5, 'ch' + i, () => K.Sound('chuff')); cue(9.4, 'toot2', () => K.Sound('toot')); for (let i = 0; i < 5; i++) cue(9.6 + i * .45, 'dh' + i, () => K.Sound('chuff')); cue(12.2, 'step', () => K.Sound('hop')); cue(13, 'gasp', () => K.Sound('say', 'fluff', 'eep')); CREW.forEach((k, i) => cue(14.8 + i * .12, 'y' + i, () => K.Sound('say', k, 'yay'))); cue(14.7, 'medal', () => K.Sound('medal')); cue(18, 'purr', () => K.Sound('purr')); cue(18.4, 'mew', () => K.Sound('mew'));
    },
    draw(t, K) {
      if (t < 8.6) {
        if (t < 3.2) { K.shade(18.4, 0, 4.4); K.bot('bigvac', 18.4, 2.2, Math.sin(K.clock * 46) * .03 * seg(t, .6, 3), t > .8 ? 'eek' : 'mad'); } else for (let i = 0; i < 12; i++) { const a = .5 + i * .2, q = seg(t, 3.2, 4.5 + i * .07), x = 18.4 - Math.cos(a) * (3 + (i * 1.9) % 12) * q, y = 2 + Math.sin(a) * 11 * q - 13 * q * q; K.stamp(K.Art.sock(), x, Math.max(.5, y) + (q === 1 ? Math.abs(Math.sin(t * 6 + i)) * .3 : 0), q === 1 ? Math.sin(t * 5 + i) * .2 : q * 9, .95); }
        CREW.forEach((k, i) => stand(K, k, 7.6 - i * 1.25 - (t > 3.2 ? Math.sin(seg(t, 3.2, 3.8) * Math.PI) * .5 : 0), t > 3.6 ? joy(t, i, .5) : 0, t < 3.2 ? 'fly' : 'happy'));
        if (t > 5.7) { const x = glide(t, 5.7, 8.4, 34, 11); for (let i = 0; i < 3; i++) K.stamp(K.Art.train(i), x + i * 1.6, .72 + Math.abs(Math.sin(t * 9 + i)) * .03, 0, 1.12); }
        return;
      }
      const x = glide(t, 8.7, 11.4, -8, 9.4), out = seg(t, 12.1, 12.8); for (let i = 0; i < 3; i++) K.stamp(K.Art.train(i), x - i * 1.75, .72 + (t < 11.4 ? Math.abs(Math.sin(t * 9 + i)) * .03 : 0), 0, -1.12, 1.12);
      CREW.forEach((k, i) => { const w = i < 3 ? 1 : 2, q = seg(t, 11.5 + i * .1, 12.1 + i * .1), tx = 5.8 - i * 1.25 + (i > 3 ? 1 : 0), rx = x - w * 1.75 + ((i % 3) - 1) * .5; if (q <= 0) K.bunny(k, rx, 1.5 + Math.abs(Math.sin(t * 9 + i)) * .05, 0, 'happy', { size: .8 }); else { const p = arc(t, 11.5 + i * .1, 12.1 + i * .1, rx, 1.1, tx, 0, .7); stand(K, k, p[0], p[1] + (q === 1 && t > 14.6 ? joy(t, i, .4) : 0), t > 12.6 && t < 14.6 ? 'fly' : 'happy'); } });
      if (t > 12.1) { const p = arc(t, 12.1, 12.8, x + .3, .8, 13.2, 0, 1.2); K.shade(p[0], p[1], 1.3); puppet(K, p[0], p[1] + (t > 14.8 ? Math.abs(Math.sin(t * 6)) * .16 : 0), 0, t > 14.6 ? 1.4 : .3, 1.15); } else if (t > 9) puppet(K, x + .5, .62, 0, .4, .5);
      if (t > 17.3) { const q = smooth(seg(t, 17.3, 18.4)); K.shade(20 + (1 - q) * 6, 0, 4.6); K.act('cat', 20 + (1 - q) * 6, 1.62, { asleep: t > 18.6 }); K.stamp(K.Art.sock(), 17.6 + (1 - q) * 6, .5, 1.2, .8); }
    } };
})();
