/* Dust-Up: what 8.1 added to look at. Floaters for the bath, and an arm for a robot to lose. Pictures only: the rules never hear of any of it.
   World units, y pointing down, the origin in the middle. Drawn in main.js: the floaters by flood() and lake(), the arms by drawParts(). */
(function () {
  'use strict';
  const Art = window.Art, { TAU, lin } = Art, { make } = Art.kit, INK = '#2a1206', DARK = '#2a1230';

  /* a floater: two to four lumps, a shine along the top, and yesterday's corn */
  const LONG = [.62, .8, .96];
  Art.turd = i => make('turd' + i % 3, LONG[i % 3], .36, g => {
    const n = 2 + i % 3, L = LONG[i % 3], r = .15, x0 = -L / 2 + r, step = (L - 2 * r) / (n - 1); g.lineJoin = g.lineCap = 'round';
    const body = () => { g.beginPath(); for (let k = 0; k < n; k++) { const x = x0 + k * step, y = k % 2 ? -.02 : .02; g.moveTo(x + r * 1.12, y); g.ellipse(x, y, r * 1.12, r * (k % 2 ? .92 : 1), 0, 0, TAU); } };
    body(); g.strokeStyle = INK; g.lineWidth = .09; g.stroke();
    body(); g.fillStyle = lin(g, 0, -r, 0, r, '#b07a3c', '#7f5226', '#55331a'); g.fill();
    g.strokeStyle = 'rgba(42,18,6,.5)'; g.lineWidth = .025; for (let k = 0; k < n - 1; k++) { g.beginPath(); g.arc(x0 + (k + .5) * step - .1, 0, .14, -.5, .5); g.stroke(); }          // the creases where the lumps meet
    g.strokeStyle = 'rgba(255,226,170,.5)'; g.lineWidth = .035; g.beginPath(); g.moveTo(x0 - .04, -r * .5); g.quadraticCurveTo(0, -r * .9, x0 + (n - 1) * step + .02, -r * .5); g.stroke();
    for (const [x, y, a] of [[x0 + step * .3, .04, .5], [x0 + step * (n - 1.4), -.02, -.4]].slice(0, 1 + i % 2)) { g.save(); g.translate(x, y); g.rotate(a); g.beginPath(); g.ellipse(0, 0, .045, .032, 0, 0, TAU); g.fillStyle = '#ffd84a'; g.fill(); g.strokeStyle = 'rgba(90,50,0,.7)'; g.lineWidth = .014; g.stroke(); g.restore(); }
  }, .08, 110);

  /* an arm that has just left its robot: two lengths of steel tube, an elbow, a white glove, and what is left of the shoulder */
  Art.arm = () => make('arm', 1.1, .44, g => {
    g.lineCap = g.lineJoin = 'round';
    const tube = (x0, y0, x1, y1) => { g.strokeStyle = DARK; g.lineWidth = .2; g.beginPath(); g.moveTo(x0, y0); g.lineTo(x1, y1); g.stroke(); g.strokeStyle = '#aab3c2'; g.lineWidth = .12; g.stroke(); g.strokeStyle = 'rgba(255,255,255,.6)'; g.lineWidth = .03; g.beginPath(); g.moveTo(x0, y0 - .035); g.lineTo(x1, y1 - .035); g.stroke(); };
    tube(-.4, .04, -.04, -.06); tube(-.04, -.06, .28, .06);
    g.beginPath(); g.arc(-.04, -.06, .085, 0, TAU); g.fillStyle = '#6a7284'; g.fill(); g.strokeStyle = DARK; g.lineWidth = .035; g.stroke();
    g.fillStyle = '#fff8ea'; g.strokeStyle = DARK; g.lineWidth = .04;
    g.beginPath(); g.ellipse(.3, .06, .05, .1, .2, 0, TAU); g.fill(); g.stroke();                                // the cuff
    for (const [x, y] of [[.52, -.02], [.56, .08], [.5, .17]]) { g.beginPath(); g.arc(x, y, .05, 0, TAU); g.fill(); g.stroke(); }                 // three fingers
    g.beginPath(); g.arc(.42, .07, .12, 0, TAU); g.fill(); g.stroke(); for (const [x, y] of [[.5, -.01], [.53, .08], [.48, .15]]) { g.beginPath(); g.arc(x, y, .034, 0, TAU); g.fill(); }
    g.fillStyle = '#c8102e'; g.beginPath(); g.arc(-.42, .04, .105, 0, TAU); g.fill(); g.strokeStyle = '#6a0614'; g.lineWidth = .03; g.stroke();          // the shoulder end
    g.fillStyle = '#ffffff'; g.beginPath(); g.arc(-.45, .04, .042, 0, TAU); g.fill();
    g.fillStyle = '#c8102e'; for (const [x, y, r] of [[-.38, .17, .035], [-.48, .16, .025]]) { g.beginPath(); g.arc(x, y, r, 0, TAU); g.fill(); }
  }, .08, 110);

  /* ---------------- 8.5: blood that looks like blood, and things that have no business in a robot ----------------
     Up to 8.4 blood was red dots. Now there are drops with a tail (drip), splats that lie on the floor (blot), a puddle (pool) and the burst itself (gush).
     They are painted here. If a painted sheet is listed in PAINTED (pictures made elsewhere, such as by Gemini), the picture from the sheet is used in its place: see the end of this file.
     Still pictures only: the rules never hear of any of it. main.js decides when (erupt, spurt, oddOut) and draws them (drawParts, stained). */
  const { rng, rad } = Art;
  const BLOOD = { rim: '#4a0410', deep: '#860a1b', mid: '#bd102a', lit: '#e62a43', edge: '#6b0614', dim: ['rgba(60,0,12,0)', 'rgba(60,0,12,.5)'], gleam: 'rgba(255,214,214,.55)', glint: '255,226,226' };
  const RED = BLOOD;
  const shine = (g, x, y, r, al = .8, c = BLOOD.glint) => { g.fillStyle = `rgba(${c},${al})`; g.beginPath(); g.ellipse(x, y, r, r * .55, -.6, 0, TAU); g.fill(); };
  /* a drop on its way somewhere: a round head, and a tail that says where it came from. It points to the right */
  const DRIP = [[.3, .075], [.17, .07], [.56, .058], [.4, .1]];
  Art.drip = i => { const [L, r] = DRIP[i % DRIP.length]; return painted('drip', i) || make('gdrip' + i % DRIP.length, L + r, r * 2.4, g => {
    const hx = L / 2 - r * .4, tx = -L / 2 - r * .3, path = () => { g.beginPath(); g.arc(hx, 0, r, -1.95, 1.95); g.quadraticCurveTo(hx - r * 1.7, r * .34, tx, 0); g.quadraticCurveTo(hx - r * 1.7, -r * .34, hx + r * Math.cos(-1.95), r * Math.sin(-1.95)); g.closePath(); };
    g.lineJoin = 'round'; path(); g.strokeStyle = RED.rim; g.lineWidth = r * .5; g.stroke(); path(); g.fillStyle = rad(g, hx - r * .2, -r * .25, r * .1, L, RED.lit, [.35, RED.mid], RED.deep); g.fill(); shine(g, hx - r * .1, -r * .42, r * .3);
  }, .05, 150); };
  /* A splat is a body with fingers thrown out of it and specks beyond them. Each part is filled by itself, so they run together; the shine goes on last and only where there is blood.
     soft: 0 for something that hit hard, 1 for a puddle that just spread */
  function splat(g, R, r, soft, RED = BLOOD) {
    const parts = [], n = 12, rs = Array.from({ length: n }, () => r * (soft ? .82 + R() * .22 : .62 + R() * .42)), at = (i, k = 1) => { const a = i / n * TAU; return [Math.cos(a) * rs[i % n] * k, Math.sin(a) * rs[i % n] * k]; };
    parts.push(() => { const mid = i => { const p = at(i), q = at(i + 1); return [(p[0] + q[0]) / 2, (p[1] + q[1]) / 2]; }; g.moveTo(...mid(0)); for (let i = 1; i <= n; i++) g.quadraticCurveTo(...at(i), ...mid(i)); g.closePath(); });
    const fingers = soft ? 2 + (R() * 3 | 0) : 6 + (R() * 5 | 0), a0 = R() * TAU;
    for (let k = 0; k < fingers; k++) {
      const a = a0 + (k + R() * .7) / fingers * TAU, len = r * (soft ? .25 + R() * .3 : .5 + R() * 1.05), w = r * (.1 + R() * .13), b = r * (.045 + R() * .085), c = Math.cos(a), s = Math.sin(a), x0 = c * r * .55, y0 = s * r * .55, x1 = c * (r * .7 + len), y1 = s * (r * .7 + len);
      parts.push(() => { g.moveTo(x0 - s * w, y0 + c * w); g.quadraticCurveTo(x0 + c * len * .5 - s * w * .25, y0 + s * len * .5 + c * w * .25, x1 - s * b * .7, y1 + c * b * .7); g.arc(x1, y1, b, a + 1.57, a - 1.57, true); g.quadraticCurveTo(x0 + c * len * .5 + s * w * .25, y0 + s * len * .5 - c * w * .25, x0 + s * w, y0 - c * w); g.closePath(); });
      if (!soft && R() < .7) { const d = r * (.95 + R() * .5) + len, q = b * (.5 + R() * .7), e = 1.2 + R() * .9; parts.push(() => { g.ellipse(c * d, s * d, q * e, q, a, 0, TAU); }); }
    }
    for (let k = 0; k < (soft ? 3 : 9); k++) { const a = R() * TAU, d = r * (1.15 + R() * (soft ? .35 : 1.1)), q = r * (.025 + R() * .06), e = 1 + R() * 1.4; parts.push(() => { g.ellipse(Math.cos(a) * d, Math.sin(a) * d, q * e, q, a, 0, TAU); }); }
    g.lineJoin = 'round'; for (const p of parts) { g.beginPath(); p(); g.fillStyle = g.strokeStyle = RED.rim; g.lineWidth = r * .07; g.fill(); g.stroke(); }
    g.fillStyle = rad(g, -r * .2, -r * .25, r * .05, r * 2.3, RED.lit, [.22, RED.mid], [.6, RED.deep], RED.edge); for (const p of parts) { g.beginPath(); p(); g.fill(); }
    g.globalCompositeOperation = 'source-atop'; g.fillStyle = rad(g, r * .25, r * .3, r * .3, r * 1.3, ...RED.dim); g.fillRect(-r * 3, -r * 3, r * 6, r * 6);
    g.strokeStyle = RED.gleam; g.lineCap = 'round'; for (let k = 0; k < 3; k++) { const a = 3.5 + k * .55 + R() * .2, q = r * (.34 + k * .1); g.lineWidth = r * (.07 - k * .015); g.beginPath(); g.arc(0, 0, q, a, a + .34 - k * .06); g.stroke(); }
    shine(g, -r * .36, -r * .34, r * .09, .75, RED.glint); g.globalCompositeOperation = 'source-over';
  }
  Art.kit.splat = splat;                                                // 9.0: puke.js has a use for it, in other colors
  Art.blot = i => painted('blot', i) || make('gblot' + i % 6, 3.3, 3.3, g => splat(g, rng(31 + i % 6 * 17), .62, 0), .05, 110);
  Art.pool = i => painted('pool', i) || make('gpool' + i % 2, 3, 3, g => splat(g, rng(207 + i % 2 * 29), .95, 1), .05, 110);
  /* The burst: a fan of jets from one spot, thrown upward. The spot is at the bottom of the picture, in the middle */
  Art.GUSH = 2.3;
  Art.gush = i => { const P = painted('gush', i); if (P) { P.foot = P.h / 2; return P; } const D = drawnGush(i); D.foot = Art.GUSH / 2 - .12; return D; };
  const drawnGush = i => make('ggush' + i % 2, 3.4, Art.GUSH, g => {
    const R = rng(77 + i % 2 * 13), y0 = Art.GUSH / 2 - .12, jets = []; g.lineJoin = g.lineCap = 'round';
    for (let k = 0; k < 15; k++) { const a = -1.5708 + (k / 14 - .5) * 2.5 + (R() - .5) * .16, len = (.55 + R() * 1.25) * (1 - Math.abs(k / 14 - .5) * .5), w = .05 + R() * .085, b = .035 + R() * .06, bend = (R() - .5) * .5; jets.push({ a, len, w, b, bend }); }
    const jet = j => { const c = Math.cos(j.a), s = Math.sin(j.a), x1 = c * j.len + j.bend * .3, y1 = y0 + s * j.len + Math.abs(j.bend) * .18, mx = c * j.len * .55 + j.bend * .5, my = y0 + s * j.len * .55; g.beginPath(); g.moveTo(-s * j.w, y0 + c * j.w); g.quadraticCurveTo(mx - s * j.w * .5, my + c * j.w * .5, x1 - s * j.b * .6, y1 + c * j.b * .6); g.arc(x1, y1, j.b, j.a + 1.57, j.a - 1.57, true); g.quadraticCurveTo(mx + s * j.w * .5, my - c * j.w * .5, s * j.w, y0 - c * j.w); g.closePath(); };
    const specks = Array.from({ length: 16 }, () => { const a = -1.5708 + (R() - .5) * 2.4, d = .8 + R() * 1.1, q = .018 + R() * .045; return [Math.cos(a) * d, y0 + Math.sin(a) * d, q, a]; }), speck = p => { g.beginPath(); g.ellipse(p[0], p[1], p[2] * 1.9, p[2], p[3], 0, TAU); };
    g.fillStyle = g.strokeStyle = RED.rim; g.lineWidth = .04; for (const j of jets) { jet(j); g.fill(); g.stroke(); } for (const p of specks) { speck(p); g.fill(); g.stroke(); } g.beginPath(); g.ellipse(0, y0, .3, .16, 0, 0, TAU); g.fill(); g.stroke();
    g.fillStyle = rad(g, 0, y0, .05, 2.1, RED.lit, [.3, RED.mid], RED.deep); for (const j of jets) { jet(j); g.fill(); } for (const p of specks) { speck(p); g.fill(); } g.beginPath(); g.ellipse(0, y0, .3, .16, 0, 0, TAU); g.fill();
    g.globalCompositeOperation = 'source-atop'; g.strokeStyle = 'rgba(255,214,214,.5)'; g.lineWidth = .022; for (const j of jets) if (j.w > .08) { const c = Math.cos(j.a), s = Math.sin(j.a); g.beginPath(); g.moveTo(c * j.len * .25 - s * j.w * .3, y0 + s * j.len * .25 + c * j.w * .3); g.lineTo(c * j.len * .6 - s * j.w * .15, y0 + s * j.len * .6 + c * j.w * .15); g.stroke(); } g.globalCompositeOperation = 'source-over';
  }, .05, 110);

  /* What may come flying out of a robot now and then, for no reason at all. Each is [name, width, height, painter]; the cut end, where there is one, is to the left or underneath. */
  const SKIN = ['#f6c7a2', '#e0a07a', '#c47f5c'], BONE = '#fff8ea';
  const inked = (g, path, fill, lw = .036) => { path(); g.strokeStyle = DARK; g.lineWidth = lw * 2; g.lineJoin = 'round'; g.stroke(); path(); g.fillStyle = fill; g.fill(); };
  const stump = (g, x, y, rx, ry, a = 0) => { inked(g, () => { g.beginPath(); g.ellipse(x, y, rx, ry, a, 0, TAU); }, '#c8102e', .028); g.fillStyle = '#8f0a1e'; g.beginPath(); g.ellipse(x, y, rx * .68, ry * .68, a, 0, TAU); g.fill(); g.fillStyle = BONE; g.beginPath(); g.ellipse(x, y, rx * .34, ry * .36, a, 0, TAU); g.fill(); };
  const pill = (g, x0, y0, x1, y1, r) => { const a = Math.atan2(y1 - y0, x1 - x0); g.beginPath(); g.arc(x0, y0, r, a + 1.5708, a - 1.5708); g.arc(x1, y1, r, a - 1.5708, a + 1.5708); g.closePath(); };
  const ODD = [
    ['hand', .86, 1.08, g => {
      const skin = lin(g, -.3, 0, .3, 0, SKIN[0], SKIN[1]);
      inked(g, () => { g.beginPath(); g.moveTo(-.15, .16); g.lineTo(-.13, .44); g.lineTo(.13, .44); g.lineTo(.15, .16); g.closePath(); }, skin);                      // the wrist
      for (const [x, a, len, r] of [[-.165, -.2, .3, .058], [-.058, -.06, .37, .062], [.055, .07, .35, .06], [.16, .22, .26, .054]]) inked(g, () => pill(g, x, -.1, x + Math.sin(a) * len, -.1 - Math.cos(a) * len, r), skin);
      inked(g, () => pill(g, -.2, .1, -.37, -.07, .062), skin);                                                                                                       // the thumb
      inked(g, () => { g.beginPath(); g.roundRect(-.235, -.14, .47, .36, .12); }, skin);
      g.strokeStyle = 'rgba(120,60,40,.45)'; g.lineWidth = .016; g.lineCap = 'round'; for (const x of [-.11, 0, .108]) { g.beginPath(); g.moveTo(x, -.125); g.lineTo(x, -.07); g.stroke(); } g.beginPath(); g.arc(-.05, .1, .13, .3, 1.7); g.stroke();
      g.fillStyle = 'rgba(255,255,255,.4)'; for (const [x, a, len] of [[-.165, -.2, .3], [-.058, -.06, .37], [.055, .07, .35], [.16, .22, .26]]) { g.beginPath(); g.ellipse(x + Math.sin(a) * len, -.1 - Math.cos(a) * len - .012, .03, .034, a, 0, TAU); g.fill(); }
      stump(g, 0, .44, .13, .05);
    }],
    ['foot', .96, .62, g => {
      const skin = lin(g, 0, -.2, 0, .25, SKIN[0], SKIN[1]);
      inked(g, () => { g.beginPath(); g.moveTo(-.4, -.24); g.lineTo(-.4, .06); g.quadraticCurveTo(-.42, .24, -.2, .24); g.lineTo(.3, .24); g.quadraticCurveTo(.44, .22, .4, .08); g.quadraticCurveTo(.1, -.02, -.14, -.06); g.lineTo(-.14, -.24); g.closePath(); }, skin);
      for (const [x, y, r] of [[.4, .1, .075], [.3, .0, .056], [.215, -.045, .05], [.14, -.075, .044], [.07, -.095, .04]]) { inked(g, () => { g.beginPath(); g.arc(x, y, r, 0, TAU); }, SKIN[0], .028); g.fillStyle = 'rgba(255,255,255,.45)'; g.beginPath(); g.ellipse(x + r * .15, y - r * .3, r * .42, r * .3, 0, 0, TAU); g.fill(); }
      g.strokeStyle = 'rgba(120,60,40,.4)'; g.lineWidth = .016; g.beginPath(); g.arc(-.26, .1, .1, .4, 2.2); g.stroke();
      stump(g, -.27, -.24, .13, .05);
    }],
    ['eyeball', .98, .56, g => {
      g.lineCap = 'round'; for (const [c, w] of [[DARK, .13], ['#e8788a', .07], ['#ffb2bd', .025]]) { g.strokeStyle = c; g.lineWidth = w; g.beginPath(); g.moveTo(-.02, .02); g.bezierCurveTo(-.2, .14, -.26, -.14, -.44, 0); g.stroke(); }
      inked(g, () => { g.beginPath(); g.arc(.2, 0, .25, 0, TAU); }, rad(g, .13, -.09, .02, .32, '#ffffff', [.7, '#f4ecec'], '#cfc0c8'));
      g.strokeStyle = 'rgba(200,16,46,.6)'; g.lineWidth = .012; for (const [a, l] of [[2.4, .13], [2.9, .1], [3.5, .14], [4, .09]]) { g.beginPath(); g.moveTo(.2 + Math.cos(a) * .24, Math.sin(a) * .24); g.quadraticCurveTo(.2 + Math.cos(a + .2) * (.24 - l * .5), Math.sin(a + .2) * (.24 - l * .5), .2 + Math.cos(a - .1) * (.24 - l), Math.sin(a - .1) * (.24 - l)); g.stroke(); }
      g.fillStyle = rad(g, .3, 0, .01, .125, '#7fd0ff', [.8, '#2f7fd0'], '#17406e'); g.beginPath(); g.arc(.3, 0, .12, 0, TAU); g.fill(); g.fillStyle = '#140c16'; g.beginPath(); g.arc(.315, 0, .055, 0, TAU); g.fill(); g.fillStyle = '#ffffff'; g.beginPath(); g.arc(.275, -.05, .03, 0, TAU); g.fill();
    }],
    ['teeth', .9, .64, g => {
      const jaw = up => { const s = up ? -1 : 1; inked(g, () => { g.beginPath(); g.moveTo(-.36, s * .04); g.quadraticCurveTo(-.4, s * .3, 0, s * .28); g.quadraticCurveTo(.4, s * .3, .36, s * .04); g.closePath(); }, lin(g, 0, s * .04, 0, s * .3, '#ff9aae', '#e2607c')); for (let i = 0; i < 6; i++) { const x = -.3 + i * .12; inked(g, () => { g.beginPath(); g.roundRect(x - .052, up ? -.06 : -.05, .104, .11, .03); }, i === 4 && up ? '#f3c94a' : BONE, .02); } };
      g.save(); g.rotate(-.16); g.translate(0, -.045); jaw(true); g.restore(); g.save(); g.rotate(.12); g.translate(0, .05); jaw(false); g.restore();
    }],
    ['links', 1.3, .56, g => {
      g.lineCap = 'round'; g.strokeStyle = '#e9dcc0'; g.lineWidth = .03; g.beginPath(); g.moveTo(-.6, .1); g.lineTo(.6, -.1); g.stroke();
      for (let i = 0; i < 4; i++) { const x = -.44 + i * .295, y = Math.sin(i * 1.9) * .07, a = [.5, -.4, .45, -.5][i]; g.save(); g.translate(x, y); g.rotate(a); inked(g, () => { g.beginPath(); g.ellipse(0, 0, .16, .095, 0, 0, TAU); }, lin(g, 0, -.1, 0, .1, '#d9705a', '#a8402f', '#7a2a22')); g.strokeStyle = 'rgba(255,220,200,.6)'; g.lineWidth = .028; g.beginPath(); g.arc(0, .02, .11, 3.6, 5.4); g.stroke(); g.restore(); }
    }],
    ['brain', .84, .68, g => {
      const R = rng(5), lump = () => { g.beginPath(); for (let i = 0; i <= 12; i++) { const a = i / 12 * TAU, r = (i % 2 ? 1 : .88), x = Math.cos(a) * .35 * r, y = Math.sin(a) * .27 * r; if (i) g.quadraticCurveTo(Math.cos(a - .26) * .4 * 1.02, Math.sin(a - .26) * .31 * 1.02, x, y); else g.moveTo(x, y); } g.closePath(); };
      inked(g, lump, rad(g, -.1, -.1, .03, .45, '#ffc2d0', [.6, '#f08aa4'], '#c45a7c'));
      g.save(); lump(); g.clip(); g.strokeStyle = 'rgba(140,40,80,.55)'; g.lineWidth = .022; g.lineCap = 'round'; g.beginPath(); g.moveTo(0, -.27); g.bezierCurveTo(.06, -.1, -.06, .08, .02, .27); g.stroke(); for (let i = 0; i < 9; i++) { const x = (R() - .5) * .6, y = (R() - .5) * .44; g.beginPath(); g.arc(x, y, .05 + R() * .06, R() * TAU, R() * TAU + 2.6); g.stroke(); } g.restore();
      shine(g, -.16, -.14, .06, .6);
    }],
    ['fishbone', 1.2, .56, g => {
      g.lineCap = g.lineJoin = 'round'; const bone = (w, c) => { g.strokeStyle = c; g.lineWidth = w; g.beginPath(); g.moveTo(-.22, 0); g.lineTo(.36, 0); for (let i = 0; i < 5; i++) { const x = -.12 + i * .1, h = .17 - i * .022; g.moveTo(x, -h); g.lineTo(x + .04, 0); g.lineTo(x, h); } g.moveTo(.36, 0); g.lineTo(.54, -.17); g.lineTo(.48, 0); g.lineTo(.54, .17); g.closePath(); g.stroke(); };
      bone(.085, DARK); bone(.04, BONE);
      inked(g, () => { g.beginPath(); g.moveTo(-.2, -.17); g.quadraticCurveTo(-.62, -.14, -.56, .02); g.quadraticCurveTo(-.5, .18, -.2, .17); g.closePath(); }, BONE, .026); g.strokeStyle = DARK; g.lineWidth = .028; for (const s of [-1, 1]) { g.beginPath(); g.moveTo(-.42 - .04, -.04 + s * .04); g.lineTo(-.42 + .04, -.04 - s * .04); g.stroke(); } g.beginPath(); g.moveTo(-.56, .06); g.lineTo(-.36, .08); g.stroke();
    }]
  ];
  Art.ODD = ODD.map(o => o[0]); Art.odds = () => count('odd') || ODD.length;
  Art.oddity = i => { const p = painted('odd', i); if (p) return p; const [name, w, h, draw] = ODD[i % ODD.length]; return make('godd' + name, w, h, draw, .08, 150); };

  /* ---------------- painted pictures ----------------
     Pictures made elsewhere (by Gemini, say) take the place of the ones painted in code, one by one. A sheet is one image file in app/img with several pictures on it. To add one, put it in the SHEETS list below:
       { src: 'img/gore-1.webp', cells: { blot0: [x, y, w, h, wide], blot1: [...], 'prop-cleaver': [...] } },
     x, y, w, h: where the picture sits on the sheet, in pixels. wide: how wide it is in the game, in world units (a bunny is about 0.9 across).
     Names: drip0, drip1, ... blot0 ... pool0 ... gush0 ... (for gush the spot the blood comes from is at the bottom of its cell, in the middle), odd0 ..., arm, and prop-<name> for what arrives before a cutaway (props.js).
     Of a numbered kind the sheet's pictures are used as soon as there is a 0; whatever has no picture, or whose sheet has not loaded yet, is painted in code as before. */
  const SHEETS = [
  ];
  const where = {}; for (const S of SHEETS) { const im = new Image(); im.onload = () => { for (const k in S.cells) where[k] = [im, S.cells[k]]; }; im.src = S.src; }
  const count = kind => { let n = 0; while (where[kind + n]) n++; return n; };
  function painted(kind, i) { const n = i === undefined ? 0 : count(kind); if (i !== undefined && !n) return null; const name = i === undefined ? kind : kind + i % n, W = where[name]; if (!W) return null; const [im, [x, y, w, h, wide]] = W, tall = wide * h / w; return make('painted' + name, wide, tall, g => g.drawImage(im, x, y, w, h, -wide / 2, -tall / 2, wide, tall), 0, Math.min(220, Math.ceil(w / wide))); }
  Art.painted = painted; Art.sheets = SHEETS;
  const drawnArm = Art.arm; Art.arm = () => painted('arm') || drawnArm();
})();
