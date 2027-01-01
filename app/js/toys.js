/* Dust-Up: the expensive shelf of the Toy box (10.15). "Sure, add some more expensive nonsense in there," the owner said, when it turned out that everything for sale cost less than what one campaign pays.
   HATS and FORKS   [name, what it costs]. main.js puts them on the two old shelves, behind what was there
   ODD              the third shelf, Nonsense: things that do something silly, each with a switch of its own once it is paid for (save.odd)
   Everything together costs about as many hairy balls as there are to win in the whole game.

   It also draws the nonsense (dress, gild) and makes its noises (clap, laugh).
   Loaded after all the other art, before main.js. tools/t_toys.js checks it. */
(function () {
  'use strict';
  const Art = window.Art, K = Art.kit, { make } = K, { lin, rad, txt, star, canvas } = Art, { curve, poly, oval, box, fill, ink, inside, cel, pill, tube } = Art.cel, { PI, sin, cos, min, max, abs, hypot } = Math, TAU = PI * 2, C = '#241a30', WH = '#ffffff';
  const line = (g, c, w, ...P) => ink(g, curve(P, true), c, w), at = (g, x, y, a, f, zx = 1, zy = zx) => { g.save(); g.translate(x, y); g.rotate(a); g.scale(zx, zy); f(g); g.restore(); };
  const gem = (g, x, y, r, c, lo) => { const p = poly([[x - r, y - r * .2], [x - r * .5, y - r * .75], [x + r * .5, y - r * .75], [x + r, y - r * .2], [x, y + r]]); fill(g, p, c); inside(g, p, () => { fill(g, poly([[x, y - r * .2], [x + r, y - r * .2], [x, y + r]]), lo); fill(g, poly([[x - r * .4, y - r * .2], [x - r * .2, y - r * .7], [x + r * .2, y - r * .7]]), WH); }); ink(g, p, C, .018); };

  const HATS = {
    shade: ['Life of the party', 25], cone: ['Cone of shame', 30], jimmy: ['Jimmy hat', 40], horns: ['Horny', 50], turd: ['Certified shithead', 69], mullet: ['Party in the back', 90], halo: ['Born-again virgin', 120], rack: ['Nice rack', 160], chandelier: ['Swingers’ chandelier', 250], throne: ['Royal flush', 400]
  };
  const FORKS = { bananas: ['Banana split', 35], wishbone: ['Wishboner', 45], cactus: ['Two little pricks', 60], legs: ['Legs in the air', 100], wax: ['Hot wax', 175], gold: ['Fork-you money', 500] };
  const ODD = {
    googly: ['Googly eyes', 150, 'For every robot. They never see it coming.'], stache: ['Mustache rides', 200, 'Every robot gets one. Free rides.'], track: ['Laugh track', 250, 'The audience claps, and laughs when you lose.'],
    gold: ['24-karat balls', 600, 'All your hairy balls in solid gold.'], nothing: ['Absolutely nothing', 1000, 'Does nothing. Costs a fortune.']
  };

  /* ---------------- hats: drawn standing on the origin, 0 is the top of the head ---------------- */
  /* how wide and high the picture is: [w, h], and how far its middle is above the origin is always .3 (Art.hat is stamped that way) */
  const SIZE = { shade: [1, .84], cone: [.9, .9], jimmy: [.9, .8], horns: [1, .8], turd: [1, .96], mullet: [1.3, 1.62], halo: [1, .84], rack: [1.5, 1.1], chandelier: [1.24, 1.04], throne: [1, 1.1] };
  const DRAW = {
    shade(g) {
      for (let i = -4; i <= 4; i++) { const x = i * .08; line(g, C, .05, [x, -.04], [x * 1.02, .05]); line(g, i % 2 ? '#ff6f9a' : '#ffd25a', .026, [x, -.04], [x * 1.02, .045]); }
      const p = curve([[-.17, -.5, 1], [0, -.525], [.17, -.5, 1], [.37, -.05, 1], [0, -.01], [-.37, -.05, 1]]); cel(g, p, { base: '#ffe39a', shade: '#eda549', sx: .1, sy: .02, ink: C, lw: .04, more: () => { for (const x of [-.26, -.13, 0, .13, .26]) line(g, 'rgba(170,90,30,.45)', .016, [x * .5, -.52], [x, .0]); fill(g, curve([[-.4, -.13, 1], [0, -.09], [.4, -.13, 1], [.4, .02, 1], [0, .04], [-.4, .02, 1]]), '#e0457a'); fill(g, curve([[-.2, -.54, 1], [.2, -.54, 1], [.2, -.46, 1], [0, -.48], [-.2, -.46, 1]]), '#e0457a'); } });
    },
    cone(g) {
      cel(g, box(-.33, -.09, .66, .12, .04), { base: '#f2641c', shade: '#b23c0c', sx: .04, sy: .03, ink: C, lw: .04 }); const p = poly([[-.215, -.08], [-.055, -.64], [.055, -.64], [.215, -.08]]);
      cel(g, p, { base: '#ff7d28', shade: '#c9480e', sx: .07, sy: .02, ink: C, lw: .04, more: () => { for (const [y, h] of [[-.27, .11], [-.47, .09]]) fill(g, box(-.3, y, .6, h), '#fff6e6'); fill(g, poly([[.06, -.7], [.3, -.7], [.3, 0], [.13, 0]]), 'rgba(90,20,40,.22)'); } }); pill(g, -.07, -.36, .022, .14, .24, 'rgba(255,255,255,.65)');
    },
    jimmy(g) {
      const p = curve([[-.27, -.02, 1], [-.28, -.24], [-.17, -.42], [-.075, -.47, 1], [-.07, -.56], [0, -.61], [.07, -.56], [.075, -.47, 1], [.17, -.42], [.28, -.24], [.27, -.02, 1]]); g.globalAlpha = .93; cel(g, p, { base: '#ffb9cf', shade: '#ea7ba3', sx: .09, sy: .03, rim: '#fff2f6', rw: .03, ink: C, lw: .038 }); g.globalAlpha = 1;
      line(g, 'rgba(210,80,130,.5)', .018, [-.24, -.17], [0, -.13], [.24, -.17]); line(g, 'rgba(210,80,130,.5)', .018, [-.22, -.28], [0, -.24], [.22, -.28]); pill(g, -.14, -.28, .03, .1, .25, 'rgba(255,255,255,.9)'); pill(g, -.02, -.55, .016, .025, .2, 'rgba(255,255,255,.9)');
      tube(g, curve([[-.28, -.02], [0, .035], [.28, -.02]], true), .075, '#ff8fb3', C, .026, { dark: '#d8608e', hi: '#ffe0ea' });
    },
    horns(g) {
      for (const s of [-1, 1]) { const p = curve([[.1, .02, 1], [.13, -.16], [.27, -.28], [.34, -.48], [.33, -.62, 1], [.47, -.42], [.44, -.2], [.33, .0, 1]].map(([x, y, q]) => q ? [x * s, y, 1] : [x * s, y])); cel(g, p, { base: '#ea2f34', shade: '#970f26', sx: .05, sy: .02, rim: '#ff9a86', rw: .025, ink: C, lw: .042, more: () => { for (const y of [-.1, -.2, -.3]) line(g, 'rgba(90,0,30,.45)', .018, [s * .08, y], [s * .3, y + .06], [s * .5, y - .02]); } }); }
      tube(g, curve([[-.3, .02], [0, -.05], [.3, .02]], true), .05, '#3a2a48', C, .02, { hi: '#8f7aa8' });
    },
    turd(g) {
      const c = '#8a5428', lo = '#55300f', hi = '#c98d52', tier = (x, y, w, h) => cel(g, curve([[x - w, y], [x - w * .92, y - h * .7], [x - w * .4, y - h], [x + w * .5, y - h], [x + w * .96, y - h * .6], [x + w, y], [x + w * .5, y + h * .24], [x - w * .5, y + h * .24]]), { base: c, shade: lo, sx: .05, sy: .06, rim: hi, rw: .028, ink: C, lw: .042 });
      tier(0, -.05, .36, .2); tier(.01, -.23, .27, .18); tier(0, -.39, .18, .16); cel(g, curve([[-.1, -.5], [-.07, -.6], [.0, -.68], [.1, -.71, 1], [.06, -.62], [.11, -.52], [.0, -.47]]), { base: c, shade: lo, sx: .03, sy: .03, rim: hi, rw: .02, ink: C, lw: .038 }); pill(g, -.2, -.17, .06, .022, -.3, 'rgba(255,240,214,.75)'); pill(g, -.13, -.33, .045, .018, -.3, 'rgba(255,240,214,.75)');
      /* the certificate */ for (const s of [-1, 1]) { const q = poly([[.15, -.1], [.15 + s * .035 - .03, .12], [.15 + s * .05, .085], [.15 + s * .1, .11], [.15 + s * .06, -.1]]); fill(g, q, '#2b62c4'); ink(g, q, C, .022); } const R = new Path2D(); for (let i = 0; i < 20; i++) { const a = i * TAU / 20, r = i % 2 ? .135 : .165, x = .17 + cos(a) * r, y = -.12 + sin(a) * r; i ? R.lineTo(x, y) : R.moveTo(x, y); } R.closePath(); fill(g, R, '#3f86f0'); ink(g, R, C, .026); fill(g, oval(.17, -.12, .095), '#fff3cf'); txt(g, '1', .17, -.115, .17, '#c8202a');
    },
    mullet(g) {
      const c = '#e0aa48', lo = '#a36c1e', hi = '#ffe2a0';
      /* the back: it goes on and on */ cel(g, curve([[-.02, -.3], [-.3, -.27], [-.5, -.06], [-.53, .2], [-.6, .44], [-.66, .56, 1], [-.5, .5, 1], [-.5, .64, 1], [-.36, .5, 1], [-.32, .62, 1], [-.22, .44, 1], [-.2, .2], [-.24, .02], [-.1, -.1]]), { base: c, shade: lo, sx: .1, sy: .04, rim: hi, rw: .03, ink: C, lw: .042, more: () => { for (const k of [0, 1, 2]) line(g, 'rgba(110,64,16,.55)', .02, [-.2 - k * .09, -.16 + k * .04], [-.3 - k * .08, .12], [-.3 - k * .1, .44]); } });
      /* and business in front */ cel(g, curve([[-.34, -.02, 1], [-.33, -.2], [-.18, -.35], [.03, -.39], [.24, -.33], [.35, -.18], [.36, .03, 1], [.27, -.05, 1], [.23, .07, 1], [.15, -.05, 1], [.1, .08, 1], [.02, -.05, 1], [-.05, .07, 1], [-.12, -.05, 1], [-.2, .05, 1], [-.25, -.05, 1]]), { base: c, shade: lo, sx: .06, sy: .05, rim: hi, rw: .03, ink: C, lw: .042, more: () => { for (const x of [-.16, 0, .16]) line(g, 'rgba(110,64,16,.5)', .018, [x * .5, -.36], [x * 1.1, -.2], [x * 1.3, -.06]); } }); pill(g, -.1, -.27, .1, .025, -.3, 'rgba(255,250,220,.85)');
    },
    halo(g) {
      line(g, C, .045, [-.02, .03], [-.16, -.12], [-.24, -.36]); line(g, '#c3ccd8', .02, [-.02, .03], [-.16, -.12], [-.24, -.36]); g.save(); g.shadowColor = '#ffe98a'; g.shadowBlur = 26; ink(g, oval(0, -.44, .33, .115), '#ffd23a', .1); g.restore(); ink(g, oval(0, -.44, .33, .115), C, .135); ink(g, oval(0, -.44, .33, .115), '#f2ae1e', .08); g.save(); g.translate(0, -.012); ink(g, oval(0, -.44, .33, .115), '#ffe27a', .045); g.restore(); ink(g, curve([[-.3, -.49], [-.18, -.545], [-.03, -.56]], true), WH, .022); star(g, .29, -.55, .085, '#fffbe0');
      /* still has the tag on */ line(g, C, .02, [.24, -.37], [.3, -.26]); at(g, .31, -.17, .18, () => { const p = poly([[-.085, -.02], [0, -.11], [.085, -.02], [.085, .12], [-.085, .12]]); fill(g, p, '#fff8ea'); ink(g, p, C, .024); txt(g, 'SALE', 0, .05, .066, '#c8202a'); });
    },
    rack(g) {
      for (const s of [-1, 1]) { const P = [[[.05, .0], [.16, -.16], [.33, -.26], [.52, -.36], [.64, -.56]], [[.33, -.26], [.33, -.42], [.28, -.58]], [[.5, -.34], [.5, -.48], [.46, -.64]], [[.2, -.18], [.34, -.13], [.44, -.16]]]; for (const [w, c] of [[.125, C], [.075, '#b98450']]) for (const q of P) line(g, c, w, ...q.map(([x, y]) => [x * s, y])); for (const q of P) line(g, '#e3b57e', .022, ...q.map(([x, y]) => [x * s - .018, y - .014])); }
      /* and what hangs on it */ line(g, C, .05, [-.45, -.4], [-.36, -.12]); line(g, C, .05, [.4, -.42], [.34, -.12]); line(g, '#ff8fc0', .024, [-.45, -.4], [-.36, -.12]); line(g, '#ff8fc0', .024, [.4, -.42], [.34, -.12]);
      for (const s of [-1, 1]) { cel(g, curve([[s * .03, -.04, 1], [s * .1, -.17], [s * .24, -.2], [s * .37, -.13, 1], [s * .36, .04], [s * .22, .12], [s * .08, .07]]), { base: '#ff5fa2', shade: '#c42a74', sx: .05, sy: .05, rim: '#ffc0dc', rw: .025, ink: C, lw: .04, more: () => { for (let i = 0; i < 5; i++) fill(g, oval(s * (.09 + i * .065), -.155 + abs(i - 2) * .012, .034), '#ffe3f0'); } }); } cel(g, poly([[0, -.02], [-.07, -.07], [-.07, .03], [0, -.02], [.07, -.07], [.07, .03]]), { base: '#ffe3f0', ink: C, lw: .026 });
    },
    chandelier(g) {
      line(g, C, .07, [0, -.74], [0, -.14]); line(g, '#f2b52c', .036, [0, -.74], [0, -.14]); ink(g, oval(0, -.755, .05), C, .05); ink(g, oval(0, -.755, .05), '#ffd75e', .024);
      for (const [w, c] of [[.085, C], [.05, '#f2b52c'], [.016, '#fff0b0']]) for (const s of [-1, 1]) { line(g, c, w, [0, -.18], [s * .2, -.08], [s * .44, -.14], [s * .49, -.3]); line(g, c, w, [0, -.36], [s * .13, -.3], [s * .22, -.36], [s * .25, -.47]); }
      cel(g, curve([[-.1, -.28], [0, -.42], [.1, -.28], [.07, -.1], [0, -.04], [-.07, -.1]]), { base: '#ffcf4a', shade: '#c07c12', sx: .04, sy: .02, rim: '#fff3b8', rw: .022, ink: C, lw: .034 });
      for (const [x, y] of [[-.49, -.3], [.49, -.3], [-.25, -.47], [.25, -.47]]) { const q = box(x - .034, y - .13, .068, .14, .015); fill(g, q, '#fff6e2'); ink(g, q, C, .022); g.save(); g.shadowColor = '#ffb43a'; g.shadowBlur = 16; const f = curve([[x, y - .29, 1], [x + .042, y - .18], [x, y - .135], [x - .042, y - .18]]); fill(g, f, '#ffb02e'); g.restore(); fill(g, oval(x, y - .17, .016, .03), '#fffbe0'); }
      for (const [x, y, r] of [[-.45, .0, .05], [-.3, .02, .055], [-.15, .03, .06], [0, .06, .075], [.15, .03, .06], [.3, .02, .055], [.45, .0, .05]]) { line(g, '#c9d2dc', .014, [x, y - .1], [x, y - .02]); gem(g, x, y + .01, r, '#d6f3ff', '#7ec4ea'); }
    },
    throne(g) {
      const c = '#ffcb3a', lo = '#c47d10', hi = '#fff2b0'; cel(g, box(-.25, -.74, .5, .27, .05), { base: c, shade: lo, sx: .06, sy: .05, rim: hi, rw: .03, ink: C, lw: .042 }); cel(g, box(-.29, -.795, .58, .085, .035), { base: '#ffdb63', shade: lo, sx: .03, sy: .03, rim: hi, rw: .02, ink: C, lw: .036 }); cel(g, box(.12, -.68, .11, .05, .02), { base: '#fff6dc', ink: C, lw: .022 });
      /* seat up */ cel(g, oval(0, -.43, .245, .215), { base: '#ffe48a', shade: '#d8901c', sx: .03, sy: .03, ink: C, lw: .04 }); const q = oval(0, -.43, .13, .125); fill(g, q, '#a8660c'); ink(g, q, C, .03);
      cel(g, curve([[-.34, -.25, 1], [0, -.3], [.34, -.25, 1], [.3, -.08], [.15, .03], [.13, .1, 1], [-.13, .1, 1], [-.15, .03], [-.3, -.08]]), { base: c, shade: lo, sx: .09, sy: .05, rim: hi, rw: .03, ink: C, lw: .042 }); cel(g, oval(0, -.25, .35, .075), { base: '#ffe48a', ink: C, lw: .036 }); fill(g, oval(0, -.25, .24, .042), '#4fb8e6'); pill(g, -.08, -.262, .07, .012, 0, 'rgba(255,255,255,.9)');
      gem(g, 0, -.08, .07, '#ff6f9a', '#c41f5c'); gem(g, -.17, -.12, .045, '#8ff0dc', '#2aa88c'); gem(g, .17, -.12, .045, '#8ff0dc', '#2aa88c'); star(g, -.25, -.7, .09, WH); star(g, .3, -.05, .07, '#fffbe0');
    }
  };
  { const hat0 = Art.hat, bare = () => hat0('crown').w < .2;          // no hats on an X-ray: Art.hat in rectall_art.js sees to that, so ask it
    Art.hat = k => DRAW[k] ? bare() ? hat0('crown') : make('uihat15' + k, ...SIZE[k], g => { g.translate(0, .3); g.lineCap = g.lineJoin = 'round'; DRAW[k](g); }, .05, 220) : hat0(k); }

  /* ---------------- launchers: the sling is tied on at x .46, 3.42 above the floor ---------------- */
  const spool = g => { g.save(); g.translate(0, -.56); K.paint.spool(g, 1.35, 1.12, () => .05); g.restore(); };
  const ARMS = {
    bananas(g) {
      for (const s of [1, -1]) { const X = P => P.map(([x, y, q]) => q ? [x * s, y, 1] : [x * s, y]); cel(g, curve(X([[-.06, -.98, 1], [-.1, -1.5], [.0, -2.2], [.22, -2.9], [.38, -3.4, 1], [.5, -3.56], [.6, -3.46, 1], [.62, -3.0], [.52, -2.3], [.34, -1.6], [.2, -1.0, 1]])), { base: '#ffd93a', shade: '#d98f12', sx: s * .1, sy: .04, rim: '#fff6ae', rw: .05, ink: C, lw: .075, more: () => { line(g, 'rgba(150,88,10,.5)', .035, ...X([[.06, -1.1], [.14, -1.8], [.34, -2.7], [.49, -3.4]])); for (const [x, y, r] of [[.1, -1.7, .03], [.3, -2.3, .035], [.24, -2.55, .022], [.45, -3.0, .03]]) fill(g, oval(s * x, y, r, r * 1.5), 'rgba(110,60,10,.6)'); } }); cel(g, curve(X([[.37, -3.38, 1], [.42, -3.6], [.55, -3.66], [.61, -3.44, 1], [.5, -3.38]])), { base: '#6b4a1e', ink: C, lw: .05 }); }
      cel(g, curve([[-.3, -.92, 1], [-.24, -1.2], [-.1, -1.34, 1], [0, -1.18], [.1, -1.34, 1], [.24, -1.2], [.3, -.92, 1]]), { base: '#fff3c4', shade: '#e0c070', sx: .05, sy: .04, ink: C, lw: .06 });
    },
    wishbone(g) {
      const c = '#f8eed6', lo = '#c6b08a'; cel(g, curve([[-.11, -.92, 1], [-.12, -1.5], [-.2, -1.9], [-.5, -2.5], [-.62, -3.05], [-.6, -3.42], [-.48, -3.6], [-.34, -3.46], [-.38, -3.05], [-.28, -2.55], [0, -2.06], [.28, -2.55], [.38, -3.05], [.34, -3.46], [.48, -3.6], [.6, -3.42], [.62, -3.05], [.5, -2.5], [.2, -1.9], [.12, -1.5], [.11, -.92, 1]]), { base: c, shade: lo, sx: .1, sy: .06, rim: WH, rw: .045, ink: C, lw: .075, more: () => { for (const [x, y] of [[-.02, -1.3], [.04, -1.62], [-.44, -2.7], [.46, -2.86]]) fill(g, oval(x, y, .02, .05, .2), 'rgba(150,120,80,.6)'); } });
      line(g, '#a8875a', .03, [-.03, -2.0], [.05, -1.9], [.0, -1.76]); cel(g, oval(0, -1.0, .2, .14), { base: c, shade: lo, sx: .05, sy: .05, ink: C, lw: .06 });
    },
    cactus(g) {
      const c = '#4fb25a', lo = '#257a45', hi = '#a6ec9a', arm = P => { ink(g, curve(P, true), C, .47); }, body = (P, k) => { ink(g, curve(P, true), lo, .34); g.save(); g.translate(-.035, -.03); ink(g, curve(P, true), c, .26); g.restore(); g.save(); g.translate(-.09, -.05); ink(g, curve(P, true), hi, .035); g.restore(); };
      const L = [[-.02, -2.0], [-.34, -2.08], [-.48, -2.4], [-.46, -3.3]], R = [[.02, -1.7], [.36, -1.8], [.48, -2.15], [.46, -3.3]], T = [[0, -1.0], [0, -2.25]]; for (const P of [T, L, R]) arm(P); for (const P of [T, L, R]) body(P);
      for (const [x, y] of [[-.06, -1.3], [.09, -1.5], [-.05, -1.75], [.07, -2.0], [-.02, -2.3], [-.5, -2.5], [-.4, -2.75], [-.5, -3.0], [-.42, -3.25], [.42, -2.2], [.52, -2.45], [.42, -2.7], [.5, -2.95], [.43, -3.2], [-.27, -2.06], [.25, -1.77]]) { ink(g, curve([[x - .035, y - .03], [x + .035, y + .03]], true), '#fffbe8', .02); ink(g, curve([[x + .035, y - .03], [x - .035, y + .03]], true), '#fffbe8', .02); }
      for (let i = 0; i < 6; i++) { const a = i / 6 * TAU; fill(g, oval(.46 + cos(a) * .1, -3.52 + sin(a) * .075, .075, .05, a), '#ff6fa8'); } ink(g, oval(.46, -3.52, .17, .125), C, .02); fill(g, oval(.46, -3.52, .05, .04), '#ffe27a');
    },
    legs(g) {
      const skin = '#f0b596', lo = '#c47a62', net = '#3a2244';
      for (const s of [-1, 1]) { const X = P => P.map(([x, y, q]) => q ? [x * s, y, 1] : [x * s, y]), leg = curve(X([[.02, -1.0, 1], [-.05, -1.5], [.06, -2.0], [.2, -2.34], [.24, -2.7], [.34, -3.08, 1], [.5, -3.1, 1], [.52, -2.72], [.47, -2.3], [.46, -1.9], [.4, -1.4], [.28, -1.0, 1]]));
        cel(g, leg, { base: skin, shade: lo, sx: s * .1, sy: .02, ink: C, lw: .07, more: () => { g.globalAlpha = .62; fill(g, box(-1, -3.2, 2, 1.42), net); g.globalAlpha = 1; for (let i = -14; i < 14; i++) { line(g, '#1c0c24', .016, [i * .1 - .5, -1.7], [i * .1 + .5, -3.2]); line(g, '#1c0c24', .016, [i * .1 + .5, -1.7], [i * .1 - .5, -3.2]); } const b = curve(X([[-.2, -1.84], [.2, -1.72], [.6, -1.78]]), true); ink(g, b, '#1c0c24', .16); ink(g, b, '#ff3f74', .09); } });
        /* the shoes, toes up */ cel(g, curve(X([[.3, -3.02, 1], [.33, -3.24], [.44, -3.5], [.58, -3.66], [.7, -3.68], [.73, -3.58], [.62, -3.38], [.56, -3.2], [.68, -3.04, 1], [.86, -2.98, 1], [.84, -2.92, 1], [.62, -2.96], [.5, -2.98, 1]])), { base: '#ef2638', shade: '#9c0c26', sx: s * .05, sy: .04, rim: '#ff9c98', rw: .03, ink: C, lw: .06 }); }
      cel(g, curve([[-.36, -.9, 1], [-.33, -1.12], [-.16, -1.26], [0, -1.2], [.16, -1.26], [.33, -1.12], [.36, -.9, 1]]), { base: '#ff3f74', shade: '#b01848', sx: .07, sy: .06, rim: '#ffb0c8', rw: .035, ink: C, lw: .065 }); for (let i = -3; i <= 3; i++) fill(g, oval(i * .1, -.94, .05, .04), '#ffe3ee');
    },
    wax(g) {
      const c = '#f7bd34', lo = '#ad6c0e', hi = '#fff2b4'; for (const [w, q] of [[.27, C], [.18, c]]) ink(g, curve([[-.46, -2.72], [-.44, -2.34], [-.2, -2.06], [0, -2.02], [.2, -2.06], [.44, -2.34], [.46, -2.72]], true), q, w); g.save(); g.translate(-.03, -.04); ink(g, curve([[-.46, -2.66], [-.44, -2.34], [-.2, -2.08], [0, -2.04], [.2, -2.08], [.42, -2.34]], true), hi, .04); g.restore();
      cel(g, curve([[-.12, -.92, 1], [-.08, -1.25], [-.16, -1.45], [-.07, -1.65], [-.1, -2.0], [0, -2.22], [.1, -2.0], [.07, -1.65], [.16, -1.45], [.08, -1.25], [.12, -.92, 1]]), { base: c, shade: lo, sx: .07, sy: .03, rim: hi, rw: .035, ink: C, lw: .065 });
      for (const s of [-1, 1]) { const x = s * .46; cel(g, curve([[x - .2, -2.72, 1], [x + .2, -2.72, 1], [x + .13, -2.58], [x - .13, -2.58]]), { base: c, shade: lo, sx: .05, sy: .02, ink: C, lw: .055 }); cel(g, box(x - .115, -3.34, .23, .64, .04), { base: '#d8213a', shade: '#8a0c22', sx: .06, sy: .01, rim: '#ff8d8d', rw: .035, ink: C, lw: .055 });
        cel(g, curve([[x - .13, -3.37, 1], [x + .13, -3.37, 1], [x + .15, -3.2], [x + .1, -3.0 - (s > 0 ? .1 : 0)], [x + .06, -3.2], [x - .01, -3.1], [x - .05, -2.9 + (s > 0 ? .1 : 0)], [x - .1, -3.1], [x - .15, -3.22]]), { base: '#f4475a', shade: '#b3152e', sx: .03, sy: .03, ink: C, lw: .04 }); line(g, C, .035, [x, -3.38], [x + .01, -3.46]); g.save(); g.shadowColor = '#ffb43a'; g.shadowBlur = 26; fill(g, curve([[x + .02, -3.82, 1], [x + .1, -3.58], [x, -3.42], [x - .1, -3.58]]), '#ffa62a'); g.restore(); fill(g, curve([[x + .01, -3.7, 1], [x + .045, -3.55], [x, -3.46], [x - .045, -3.55]]), '#fff6c8'); }
    },
    /* the fork itself, and money no object */
    gold(g) {
      const f = Art.launcher(), W = f.w, H = f.h, c = canvas(f.c.width, f.c.height), q = c.getContext('2d'); q.drawImage(f.c, 0, 0); q.globalCompositeOperation = 'saturation'; q.fillStyle = '#808080'; q.fillRect(0, 0, c.width, c.height); q.globalCompositeOperation = 'hard-light'; q.fillStyle = lin(q, 0, 0, c.width, c.height * .3, [0, '#ffe98c'], [.45, '#f2ab1c'], [.8, '#c77908'], [1, '#ffd34e']); q.globalAlpha = .9; q.fillRect(0, 0, c.width, c.height); q.globalAlpha = 1; q.globalCompositeOperation = 'destination-in'; q.drawImage(f.c, 0, 0); g.drawImage(c, -W / 2, -2 - H / 2, W, H);
      for (const [x, y, r, k] of [[0, -2.34, .13, 0], [-.27, -2.5, .085, 1], [.27, -2.5, .085, 1], [0, -1.9, .075, 1], [0, -1.62, .065, 0], [0, -1.38, .055, 1], [-.4, -.56, .1, 0], [0, -.56, .13, 1], [.4, -.56, .1, 0]]) gem(g, x, y, r, ['#e2fbff', '#ff8ab4'][k], ['#86cdf0', '#d02a68'][k]); for (const [x, y, r] of [[-.52, -3.3, .15], [.36, -2.95, .1], [.5, -.95, .12], [-.14, -2.05, .07]]) star(g, x, y, r, WH);
    }
  };
  { const fork0 = Art.launcher; Art.launcher = k => ARMS[k] ? make('launcher15' + k, 2.2, 4, g => { g.translate(0, 2); g.lineCap = g.lineJoin = 'round'; if (k !== 'gold') spool(g); ARMS[k](g); }, .1, 150) : fork0(k); }

  /* ---------------- nonsense ---------------- */
  const eye = (g, r) => { fill(g, oval(r * .06, r * .1, r * 1.04), 'rgba(20,8,28,.35)'); fill(g, oval(0, 0, r), rad(g, -r * .3, -r * .35, 0, r * 1.5, WH, '#f4f2f8', '#c9c4d6')); ink(g, oval(0, 0, r), C, r * .13); };
  const SNOT = [[0, -.06, 1], [.14, -.17], [.34, -.17], [.5, -.02], [.68, .02], [.8, -.1, 1], [.84, .1], [.62, .24], [.34, .2], [.14, .08], [0, .1, 1]], STACHE = curve([...SNOT, ...SNOT.slice(1, -1).reverse().map(([x, y, q]) => q ? [-x, y, 1] : [-x, y])]);
  const stache = (g, c = '#4a2a16', lo = '#28140a') => cel(g, STACHE, { base: c, shade: lo, sx: .04, sy: .06, rim: '#8f6038', rw: .035, ink: C, lw: .06, more: () => { for (const s of [-1, 1]) for (const k of [0, 1, 2]) line(g, 'rgba(20,8,4,.5)', .018, [s * (.08 + k * .02), -.06 + k * .05], [s * .34, -.08 + k * .07], [s * (.66 - k * .03), .08 + k * .03]); } });
  const PICS = {
    googly(g) { for (const [x, y, r, a, b] of [[-.26, .02, .3, .1, .12], [.3, -.05, .25, -.08, .1]]) at(g, x, y, 0, () => { eye(g, r); fill(g, oval(a, b, r * .48), C); pill(g, a - r * .16, b - r * .18, r * .13, r * .1, .4, WH); }); },
    stache(g) { at(g, 0, .02, 0, () => stache(g), .62); },
    track(g) { const q = box(-.5, -.3, 1, .5, .06); cel(g, q, { base: '#b3202c', shade: '#6c0c1c', sx: .04, sy: .05, ink: C, lw: .05 }); for (let i = 0; i < 9; i++) for (const y of [-.245, .145]) { fill(g, oval(-.43 + i * .1075, y, .026), i % 2 ? '#ffe98a' : '#fffbe6'); } g.save(); g.shadowColor = '#ffd23a'; g.shadowBlur = 14; txt(g, 'LAUGH', 0, -.05, .25, '#fff3c0', { max: .84 }); g.restore(); for (const x of [-.3, .3]) { line(g, C, .07, [x, .2], [x, .44]); line(g, '#8d98a6', .034, [x, .2], [x, .43]); } },
    gold(g) { for (const s of [-1, 1]) { g.drawImage(ball(), s * .24 - .3, -.28 + (s > 0 ? .05 : 0), .6, .6); } star(g, -.34, -.24, .1, WH); star(g, .42, -.08, .075, '#fffbe0'); },
    nothing(g) { g.setLineDash([.1, .075]); ink(g, box(-.36, -.34, .72, .68, .08), '#b79fb0', .045); g.setLineDash([]); }
  };
  const picture = k => make('uiodd' + k, 1.14, 1, g => { g.lineCap = g.lineJoin = 'round'; PICS[k](g); }, .04, 200);
  /* a hairy ball, gilded: the picture that stands for it everywhere, in the same size */
  let goldBall = null; function ball() {
    if (goldBall) return goldBall; const o = pom0(true), c = canvas(o.width, o.height), q = c.getContext('2d'), w = c.width, h = c.height; q.drawImage(o, 0, 0); q.globalCompositeOperation = 'saturation'; q.fillStyle = '#808080'; q.fillRect(0, 0, w, h); q.globalCompositeOperation = 'hard-light'; q.globalAlpha = .88; q.fillStyle = rad(q, w * .36, h * .3, 0, w * .72, [0, '#fff6b0'], [.35, '#ffd02e'], [.75, '#c87a06'], [1, '#7c4602']); q.fillRect(0, 0, w, h); q.globalAlpha = 1; q.globalCompositeOperation = 'destination-in'; q.drawImage(o, 0, 0); q.globalCompositeOperation = 'source-over';
    for (const [x, y, r] of [[.33, .27, .12], [.7, .64, .06]]) { q.fillStyle = 'rgba(255,255,255,.95)'; q.beginPath(); for (let i = 0; i < 8; i++) { const a = i * TAU / 8, z = (i % 2 ? .3 : 1) * r * w; q.lineTo(x * w + cos(a) * z, y * h + sin(a) * z); } q.fill(); } return goldBall = c;
  }

  /* where everybody has his face: [x, y, how wide], seen from his middle, y up. A robot who is not in here gets it on the chest. A new one: node tools/t_toys.js faces draws them all, dressed */
  const FACES = { mini: [0, .07, .35], sweeper: [-.1, .06, .34], max: [-.2, .1, .5], fan: [-.04, -.38, .42], hover: [0, .04, .5], scrap: [-.08, .06, .55], bigvac: [.28, .22, 1.48], upright: [-.12, .52, .77], wetvac: [.1, 1.04, 1.56], diver: [-.11, .05, .42], mower: [-.17, .11, .58], octo: [-.02, .25, 1.45], promo: [0, .54, 1.38], rideon: [-1, -.37, 1], icer: [0, 1.32, 1.53], sudsy: [0, .12, .6], wedge: [0, .1, .52], scoop: [0, .2, .6], saucer: [0, .6, .5],
    claw: [-.18, .37, .55], head7: [-.25, .22, .9], plumb7: [-.78, -.22, .52], ring7: [-.3, .72, .9], post7: [-.25, 1.85, 1], swarm: [0, .06, .56], pigeon66: [-.29, .37, .28], suit66: [0, .27, .44], fat66: [0, .5, 1.1], juggle66: [0, .32, .38], loon66: [0, .25, .36], balls66: [0, .5, .54], tidy66: [0, .37, .34], pack66: [0, 1.08, 1.25], neigh66: [0, .36, .42], pooper66: [0, .29, .4], blow66: [0, .5, 1],
    plowboy: [-.25, .21, .42], wife: [-.08, .03, .45], patdown: [0, .2, .57], drilldo: [.08, .14, .5], clench: [0, .46, .62], matron: [-.1, .42, .46], sarge: [-.16, .36, .32], flasher: [0, .42, .36], thighs: [0, .37, .36], humper: [-.02, .07, .56], skid: [0, .1, .5], bouncer: [0, .17, 1.1], pile: [0, .28, 1], randy: [-.03, .2, .5], candy: [0, .21, .46], rod: [0, .45, 1.1], fanny: [0, .4, 1.3], blocker: [.15, .6, .46], blower: [.46, .38, 1.5] };
  const LOOKS = new Set(['matron', 'sarge', 'flasher', 'thighs']);          // these four look where they walk (face in rectall3_rules.js)
  const white = () => make('uigoogly', 1, 1, g => eye(g, .46), .04, 120), pupil = () => make('uipupil', 1, 1, g => { fill(g, oval(0, 0, .48), C); pill(g, -.17, -.2, .14, .11, .4, WH); }, .02, 90), hair = () => make('uistache', 1.9, .7, g => { g.lineCap = g.lineJoin = 'round'; stache(g); }, .05, 120);
  /* the pupils roll about: a weight on a spring, pulled down by gravity and left behind when he moves. swing: one for every robot, by his number */
  const swing = new Map(); let lastT = 0;
  /* way: -1 if his picture is turned round */
  function dress(o, k, x, y, a, stamp, clock, on, way = 1) {
    const b = window.Sim.BOT[k]; if (!b || Art.xr9 || o.in13 || o.below13 || o.hidden66) return; const [x1, fy, fw] = FACES[k] || [0, b.h * .12, min(b.w, b.h) * .62], fx = x1 * way * (LOOKS.has(k) && o.face > 0 ? -1 : 1), c = cos(a), n = sin(a), P = (u, v) => [x + u * c - v * n, y + u * n + v * c];
    if (on.stache) { const z = max(.34, min(b.w * .9, fw * 1.05)) / 1.66, [u, v] = P(fx, fy - fw * (on.googly ? .34 : .3)); stamp(hair(), u, v, a, z); }
    if (on.googly) {
      const r = max(.1, min(.42, fw * .27)); let q = swing.get(o); if (!q) { swing.set(o, q = { x, y, vx: 0, vy: 0, u: 0, v: -1, du: 0, dv: 0, t: clock }); if (swing.size > 60) swing.delete(swing.keys().next().value); }
      const dt = min(.05, max(0, clock - q.t)); if (dt > 0) { const vx = (x - q.x) / dt, vy = (y - q.y) / dt, ax = max(-60, min(60, (vx - q.vx) / dt)), ay = max(-60, min(60, (vy - q.vy) / dt)); q.du += (-ax * .55 - q.u * 90) * dt; q.dv += (-9 - ay * .55 - q.v * 9) * dt; q.du *= 1 - 3.2 * dt; q.dv *= 1 - 3.2 * dt; q.u += q.du * dt; q.v += q.dv * dt; const d = hypot(q.u, q.v); if (d > 1) { q.u /= d; q.v /= d; const w = q.du * q.u + q.dv * q.v; if (w > 0) { q.du -= 1.5 * w * q.u; q.dv -= 1.5 * w * q.v; } } q.x = x; q.y = y; q.vx = vx; q.vy = vy; q.t = clock; }
      for (const [s, z] of [[-1, 1.08], [1, .9]]) { const [u, v] = P(fx + s * fw * .27, fy + fw * .04), R = r * z; stamp(white(), u, v, 0, R * 2.17); stamp(pupil(), u + q.u * R * .42, v + q.v * R * .42, 0, R * 1.05); }
    }
  }
  /* the audience: hands for a beaten robot, and a room full of people who laugh at a lost level. clapped: not for every robot, or nobody would hear anything else */
  const any = n => Math.random() * n; let clapped = -9;
  const clap = (clock, k) => { if (abs(clock - clapped) < 1.4 && k < 1) return; clapped = clock; window.Sound.go('hands15', k); }, laugh = () => window.Sound.go('audience15');
  if (window.Sound && window.Sound.kit) {
    const { S, puff, voice: V } = window.Sound.kit;
    S.audience15 = () => { for (let i = 0; i < 6; i++) { const f = 190 + any(250), t0 = i * .09 + any(.12), n = 6 + (any(3) | 0), d = .14 + any(.06); for (let j = 0; j < n; j++) V([[0, f * (1.25 - j * .05)], [d * .7, f * (.95 - j * .04)]], 'ah', .17 * (1 - j / (n + 2)), t0 + j * d, { size: .9 + any(.3) }); } };
    S.hands15 = (k = 1) => { const n = Math.round(16 + 26 * k); for (let i = 0; i < n; i++) puff(900 + any(1700), 700 + any(900), .025, .9 * sin((i + 1) / (n + 1) * PI), 'bandpass', 1.4, i * .03 + any(.03)); };
  }
  /* the gold: wherever a hairy ball is drawn, and the Great one himself. golden() is set by main.js and says whether it is switched on */
  let golden = () => false; const gilt = new WeakMap(), gild = s => { if (gilt.has(s)) return gilt.get(s); const c = canvas(s.c.width, s.c.height), q = c.getContext('2d'), w = c.width, h = c.height; q.drawImage(s.c, 0, 0); q.globalCompositeOperation = 'saturation'; q.fillStyle = '#808080'; q.fillRect(0, 0, w, h); q.globalCompositeOperation = 'hard-light'; q.globalAlpha = .84; q.fillStyle = rad(q, w * .36, h * .3, 0, max(w, h) * .74, [0, '#fff6b0'], [.35, '#ffd02e'], [.75, '#c87a06'], [1, '#7c4602']); q.fillRect(0, 0, w, h); q.globalAlpha = 1; q.globalCompositeOperation = 'destination-in'; q.drawImage(s.c, 0, 0); const r = { ...s, c }; gilt.set(s, r); return r; };
  const pom0 = Art.pom, body0 = Art.body, ear0 = Art.ear; Art.pom = lit => lit && golden() ? ball() : pom0(lit); Art.body = (k, ...a) => k === 'pom' && golden() ? gild(body0(k, ...a)) : body0(k, ...a); Art.ear = (k, ...a) => k === 'pom' && golden() ? gild(ear0(k, ...a)) : ear0(k, ...a);

  /* ---------------- the code for another phone: TOYS-, its letters, a full stop, and then the rest ---------------- */
  /* Only if something from this file was bought. It also says what has been spent in all: the old field for that ends at 1,023 */
  const KEYS = [...Object.keys(HATS), ...Object.keys(FORKS), ...Object.keys(ODD)], ABC = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-_', sum = b => b.reduce((c, v) => (c * 31 + v) % 4093, 15);
  const half = p => {
    if (!KEYS.some(k => p.own[k])) return ''; const b = [], put = (v, n) => { v = max(0, min(2 ** n - 1, Math.round(v))); for (let k = n - 1; k >= 0; k--) b.push(Math.floor(v / 2 ** k) & 1); }; put(KEYS.length, 6); for (const k of KEYS) { put(p.own[k] ? 1 : 0, 1); if (ODD[k]) put(p.odd && p.odd[k] ? 1 : 0, 1); } put(p.spent, 14);
    put(sum(b), 12); while (b.length % 6) b.push(0); let s = ''; for (let i = 0; i < b.length; i += 6) s += ABC[b.slice(i, i + 6).reduce((t, v) => t * 2 + v, 0)]; return 'TOYS-' + s + '.';
  };
  /* s: the whole code. p: the player the rest of it gave, or null if that was damaged. New things go to the end of KEYS, or an older code would be read wrongly */
  const other = (s, p) => {
    s = String(s).replace(/\s+/g, ''); if (!p || !/TOYS-/.test(s)) return p; const m = /TOYS-([A-Za-z0-9_-]+?)\.(?=[A-Z]{4}-)/.exec(s); if (!m) return null; const b = []; for (const ch of m[1]) { const v = ABC.indexOf(ch); for (let k = 5; k >= 0; k--) b.push(v >> k & 1); } let i = 0; const get = n => { let v = 0; while (n--) { if (i >= b.length) throw 0; v = v * 2 + b[i++]; } return v; };
    try { const n = get(6); p.odd = p.odd || {}; for (let q = 0; q < n; q++) { const k = KEYS[q]; if (get(1) && k) p.own[k] = 1; if (k && ODD[k] && get(1)) p.odd[k] = 1; } p.spent = get(14); const c = sum(b.slice(0, i)); return get(12) === c ? p : null; } catch (e) { return null; }
  };
  window.Toys = { HATS, FORKS, ODD, KEYS, FACES, picture, dress, clap, laugh, half, other, set golden(f) { golden = f; } };
})();
