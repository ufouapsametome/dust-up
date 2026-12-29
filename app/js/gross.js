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
})();
