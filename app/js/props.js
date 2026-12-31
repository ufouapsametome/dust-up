/* Dust-Up 8.5: what arrives before a cutaway gag. A gag no longer cuts in out of nowhere: the camera pushes in on whoever it is about, and the thing that sets it off comes down, slides in or pops up in slow motion (the lead-in, in main.js).
   Art.prop(name) gives the picture of such a thing, or null when there is none yet. A painted one from a sheet (see the end of gross.js, 'prop-<name>') comes before one painted here.
   Which gag wants which prop is LEAD in macabre_player.js. A gag whose prop has no picture still gets its slow push-in, just without the prop.
   World units, y pointing down, the origin in the middle. Whatever falls is drawn with its business end down; whatever drives in faces left. Pictures only. */
(function () {
  'use strict';
  const Art = window.Art, { TAU, lin, rad } = Art, { make } = Art.kit, DARK = '#2a1230';
  const inked = (g, path, fill, lw = .04) => { path(); g.strokeStyle = DARK; g.lineWidth = lw * 2; g.lineJoin = g.lineCap = 'round'; g.stroke(); path(); g.fillStyle = fill; g.fill(); };
  const glint = (g, x, y, r, al = .7) => { g.fillStyle = `rgba(255,255,255,${al})`; g.beginPath(); g.ellipse(x, y, r, r * .5, -.6, 0, TAU); g.fill(); };
  const PROPS = {
    /* a butcher's cleaver, edge down: a riveted wooden handle, a brass collar, and a slab of steel with a hole in the corner */
    cleaver: [1.1, 1.9, g => {
      inked(g, () => { g.beginPath(); g.roundRect(-.13, -.9, .26, .66, .09); }, lin(g, -.13, 0, .13, 0, '#a66a3c', '#7d4a26', '#55301a'));
      g.strokeStyle = 'rgba(40,18,8,.35)'; g.lineWidth = .018; for (const x of [-.05, .03]) { g.beginPath(); g.moveTo(x, -.84); g.quadraticCurveTo(x + .03, -.6, x - .01, -.3); g.stroke(); }
      for (const y of [-.76, -.56, -.36]) { g.fillStyle = '#e8c36a'; g.beginPath(); g.arc(0, y, .034, 0, TAU); g.fill(); g.strokeStyle = DARK; g.lineWidth = .016; g.stroke(); glint(g, -.01, y - .012, .012); }
      inked(g, () => { g.beginPath(); g.roundRect(-.17, -.3, .34, .12, .03); }, lin(g, 0, -.3, 0, -.18, '#f4d98a', '#c99a3a', '#8f6a1c'), .034);
      const blade = () => { g.beginPath(); g.moveTo(-.46, -.2); g.lineTo(.48, -.2); g.quadraticCurveTo(.54, .3, .5, .78); g.quadraticCurveTo(0, .9, -.5, .74); g.quadraticCurveTo(-.52, .2, -.46, -.2); g.closePath(); };
      inked(g, blade, lin(g, -.5, -.2, .5, .8, '#fbfdff', [.35, '#cfd8e2'], [.7, '#9aa7b6'], '#7c8898'), .045);
      g.save(); blade(); g.clip();
      g.fillStyle = 'rgba(255,255,255,.55)'; g.beginPath(); g.moveTo(-.5, .1); g.lineTo(-.2, -.25); g.lineTo(-.02, -.25); g.lineTo(-.5, .42); g.closePath(); g.fill();                    // the light on the flat of it
      g.fillStyle = lin(g, 0, .56, 0, .9, 'rgba(255,255,255,0)', 'rgba(255,255,255,.9)'); g.fillRect(-.6, .56, 1.2, .4); g.strokeStyle = 'rgba(70,84,104,.7)'; g.lineWidth = .014; g.beginPath(); g.moveTo(-.52, .58); g.quadraticCurveTo(0, .7, .52, .6); g.stroke();      // the ground edge
      g.strokeStyle = 'rgba(70,84,104,.35)'; g.lineWidth = .01; for (let i = 0; i < 7; i++) { g.beginPath(); g.moveTo(-.4 + i * .13, -.12 + (i % 3) * .05); g.lineTo(-.3 + i * .13, .4 + (i % 2) * .08); g.stroke(); }                                          // years of use
      g.restore();
      g.fillStyle = DARK; g.beginPath(); g.arc(.33, -.04, .066, 0, TAU); g.fill(); g.fillStyle = '#6f7c8c'; g.beginPath(); g.arc(.33, -.04, .04, 0, TAU); g.fill(); g.fillStyle = '#3a2440'; g.beginPath(); g.arc(.335, -.035, .028, 0, TAU); g.fill();
    }],
    /* a judge's gavel, head down */
    gavel: [1.2, 1.5, g => {
      const wood = lin(g, -.5, 0, .5, 0, '#b0683a', '#8a4a24', '#5c2e14');
      g.save(); g.rotate(.5); inked(g, () => { g.beginPath(); g.roundRect(-.045, -.86, .09, .9, .04); }, lin(g, -.05, 0, .05, 0, '#c78a52', '#8a5630')); g.restore();
      inked(g, () => { g.beginPath(); g.roundRect(-.5, .12, 1, .46, .12); }, wood);
      for (const x of [-.36, .28]) inked(g, () => { g.beginPath(); g.rect(x, .1, .08, .5); }, lin(g, 0, .1, 0, .6, '#f4d98a', '#b98a2c'), .024);
      g.strokeStyle = 'rgba(255,230,200,.5)'; g.lineWidth = .03; g.lineCap = 'round'; g.beginPath(); g.moveTo(-.4, .2); g.lineTo(.4, .2); g.stroke();
    }],
    /* a detective's hat */
    fedora: [1.5, .86, g => {
      inked(g, () => { g.beginPath(); g.ellipse(0, .22, .7, .15, -.05, 0, TAU); }, lin(g, 0, .08, 0, .38, '#4a4252', '#221c2a'));
      inked(g, () => { g.beginPath(); g.moveTo(-.4, .2); g.quadraticCurveTo(-.44, -.3, -.2, -.36); g.quadraticCurveTo(0, -.24, .18, -.37); g.quadraticCurveTo(.44, -.32, .4, .18); g.quadraticCurveTo(0, .3, -.4, .2); g.closePath(); }, lin(g, -.4, -.3, .4, .2, '#57505f', '#2c2534'));
      g.fillStyle = '#b3122a'; g.beginPath(); g.moveTo(-.41, .04); g.quadraticCurveTo(0, .16, .41, .03); g.lineTo(.4, .18); g.quadraticCurveTo(0, .3, -.4, .2); g.closePath(); g.fill(); g.strokeStyle = DARK; g.lineWidth = .022; g.stroke();
      g.strokeStyle = 'rgba(255,255,255,.22)'; g.lineWidth = .03; g.lineCap = 'round'; g.beginPath(); g.moveTo(-.3, -.2); g.quadraticCurveTo(-.24, -.3, -.14, -.28); g.stroke();
    }],
    /* a powdered wig */
    wig: [1.4, 1.2, g => {
      const curl = (x, y, r) => { inked(g, () => { g.beginPath(); g.arc(x, y, r, 0, TAU); }, rad(g, x - r * .3, y - r * .3, r * .1, r, '#ffffff', '#e6dfd0'), .03); g.strokeStyle = 'rgba(120,100,90,.45)'; g.lineWidth = .016; g.beginPath(); g.arc(x, y, r * .55, .4, 4.2); g.stroke(); g.beginPath(); g.arc(x, y, r * .24, 2.6, 6); g.stroke(); };
      for (const [x, y, r] of [[-.42, .3, .15], [.42, .3, .15], [-.47, .08, .16], [.47, .08, .16], [-.44, -.14, .17], [.44, -.14, .17]]) curl(x, y, r);
      inked(g, () => { g.beginPath(); g.moveTo(-.38, .1); g.quadraticCurveTo(-.42, -.5, 0, -.5); g.quadraticCurveTo(.42, -.5, .38, .1); g.quadraticCurveTo(0, -.06, -.38, .1); g.closePath(); }, lin(g, 0, -.5, 0, .1, '#ffffff', '#e9e2d4'));
      for (const [x, y, r] of [[-.24, -.36, .14], [0, -.42, .15], [.24, -.36, .14]]) curl(x, y, r);
      inked(g, () => { g.beginPath(); g.moveTo(-.07, .5); g.lineTo(0, .38); g.lineTo(.07, .5); g.lineTo(0, .44); g.closePath(); }, '#2c2534', .02);
    }],
    /* a chrome toaster on its cord */
    toaster: [1.2, 1.3, g => {
      g.strokeStyle = DARK; g.lineWidth = .07; g.lineCap = 'round'; g.beginPath(); g.moveTo(.2, -.2); g.bezierCurveTo(.5, -.5, -.1, -.5, .05, -.64); g.stroke(); g.strokeStyle = '#4a4252'; g.lineWidth = .035; g.stroke();
      for (const x of [-.2, .16]) inked(g, () => { g.beginPath(); g.roundRect(x - .13, -.3, .26, .3, .04); }, lin(g, 0, -.3, 0, 0, '#f1c98a', '#b9783a'), .03);
      inked(g, () => { g.beginPath(); g.roundRect(-.48, -.14, .96, .66, .16); }, lin(g, -.48, -.14, .48, .52, '#ffffff', [.3, '#d9e0e8'], [.6, '#9fabb9'], '#c4ccd6'));
      g.fillStyle = 'rgba(255,255,255,.75)'; g.beginPath(); g.roundRect(-.4, -.06, .1, .46, .05); g.fill(); g.fillStyle = 'rgba(60,70,90,.3)'; g.beginPath(); g.roundRect(-.2, .3, .6, .12, .05); g.fill();
      inked(g, () => { g.beginPath(); g.roundRect(.48, .0, .1, .2, .03); }, '#2c2534', .024); inked(g, () => { g.beginPath(); g.roundRect(-.52, .5, 1.04, .1, .04); }, '#2c2534', .024);
    }],
    /* an ambulance that has seen better days, heading left */
    ambulance: [2.9, 1.7, g => {
      const body = () => { g.beginPath(); g.moveTo(-1.25, .46); g.lineTo(-1.25, .0); g.lineTo(-.86, -.08); g.lineTo(-.62, -.5); g.lineTo(1.2, -.5); g.quadraticCurveTo(1.3, -.5, 1.3, -.4); g.lineTo(1.3, .46); g.closePath(); };
      inked(g, body, lin(g, 0, -.5, 0, .46, '#f4efe2', '#d9d2c0'), .045);
      g.save(); body(); g.clip(); g.fillStyle = '#c8102e'; g.fillRect(-1.3, .1, 2.7, .13); g.fillStyle = 'rgba(150,80,30,.5)'; for (const [x, y, r] of [[-.2, .42, .16], [.95, -.42, .13], [.5, .44, .1], [-1.1, .4, .1]]) { g.beginPath(); g.arc(x, y, r, 0, TAU); g.fill(); } g.restore();
      inked(g, () => { g.beginPath(); g.moveTo(-.8, -.06); g.lineTo(-.6, -.4); g.lineTo(-.2, -.4); g.lineTo(-.2, -.06); g.closePath(); }, lin(g, 0, -.4, 0, -.06, '#bfe6f2', '#6fb0c8'), .03);
      g.fillStyle = '#c8102e'; g.fillRect(.36, -.34, .14, .44); g.fillRect(.21, -.19, .44, .14);
      inked(g, () => { g.beginPath(); g.roundRect(-.3, -.66, .5, .16, .05); }, lin(g, -.3, 0, .2, 0, '#ff3b4f', [.5, '#ff3b4f'], [.5, '#3d8bff'], '#3d8bff'), .03);
      for (const x of [-.8, .8]) { inked(g, () => { g.beginPath(); g.arc(x, .48, .25, 0, TAU); }, '#2c2534', .035); g.fillStyle = '#9aa3b0'; g.beginPath(); g.arc(x, .48, .11, 0, TAU); g.fill(); }
      inked(g, () => { g.beginPath(); g.roundRect(-1.33, .3, .14, .12, .03); }, '#ffe28a', .024);
    }]
  };
  Art.PROPS = Object.keys(PROPS);
  Art.prop = name => Art.painted('prop-' + name) || (PROPS[name] ? make('prop' + name, PROPS[name][0], PROPS[name][1], PROPS[name][2], .08, 150) : null);
})();
