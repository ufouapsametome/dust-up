/* Dust-Up 9.1: the way into a cutaway gag and back out of it, like the dream sequences of old television. The picture starts to ripple, goes soft, haze closes in around whoever the gag is about, a harp runs up the scale,
   and what is on the screen melts into the gag. At the end the last picture melts back into the level the same way, and the harp runs down again.
   This file only knows how to do that to a picture. When it happens is in main.js (leadIn, leadGo, cutBack, wakeTick) and macabre_player.js (soak: a first panel that is still coming out of the haze).

     Dream.snap(cv)          keeps what is on the canvas now: the picture that is about to melt away
     Dream.mix(g, o)         does it: takes what is on the canvas as the picture behind, lays the kept one over it, and the haze over both
     Dream.free()            lets go of the copies

   mix takes places in real pixels, and amounts from 0 to 1:
     back, front: { amp: how much it ripples, zoom: how close, x, y: the place it closes in on, alpha }     front is the kept picture; without one there is only what is on the canvas
     glow, cast, haze: how much of each. x, y: the middle of the haze. t: a clock. look: the gag's style
   With amp, glow, cast and haze at 0 it is a plain fade: that is what whoever has asked the phone for no motion gets. */
(function () {
  'use strict';
  const TAU = Math.PI * 2, clamp = (v, a, b) => v < a ? a : v > b ? b : v, lerp = (a, b, t) => a + (b - a) * t;
  /* the haze and the tint of the memory, by the gag's style: bright for the bright ones, smoke for the dark ones, old paper for the engravings */
  const LOOK = { comic: ['255,240,206', '#c98a3c', .5], native: ['255,252,244', '#ffd9a0', .3], vhs: ['226,214,255', '#8f7ae0', .4], ova: ['255,206,226', '#e0508c', .4], gothic: ['238,220,178', '#b08a4a', .7], btas: ['10,4,8', '#6a5a66', .8], night: ['8,14,12', '#4a6a4a', .6], dusk: ['255,214,170', '#d0562a', .5], alarm: ['58,4,14', '#a01828', .6],
    glass: ['34,10,66', '#8a4ad8', .5], siren: ['8,10,34', '#3a56c8', .55], ink: ['10,8,14', '#808080', 1], chagall: ['208,200,255', '#6a5ad0', .5], acid: ['255,176,52', '#ff3a8a', .5],
    ega: ['0,0,72', '#aa00aa', .45], reel: ['236,232,224', '#808080', 1] };          // 9.4: the blue and the magenta of an old computer game, and a silent film: all the color goes
  const bufs = {}, buf = (name, w, h) => { const c = bufs[name] = bufs[name] || document.createElement('canvas'); w = Math.max(1, Math.round(w)); h = Math.max(1, Math.round(h)); if (c.width !== w || c.height !== h) { c.width = w; c.height = h; } return c; };
  const MOST = 1700;          // the copies are no wider than this: soft is what is wanted, and a phone has less to push around
  const copy = (cv, name) => { const k = Math.min(1, MOST / cv.width), c = buf(name, cv.width * k, cv.height * k), q = c.getContext('2d'); q.setTransform(1, 0, 0, 1, 0, 0); q.globalAlpha = 1; q.globalCompositeOperation = 'copy'; q.drawImage(cv, 0, 0, c.width, c.height); return c; };
  let kept = false;
  const snap = cv => { copy(cv, 'kept'); kept = true; };
  const free = () => { kept = false; for (const k in bufs) if (k !== 'puff') { bufs[k].width = bufs[k].height = 1; } };

  /* one picture, rippling, in strips a few pixels high. It is drawn a little larger than the screen, so that no edge comes into sight */
  function layer(g, src, L, t) {
    const W = g.canvas.width, H = g.canvas.height, kx = src.width / W, ky = src.height / H, amp = (L.amp || 0) * H * .03, z = Math.max(1, L.zoom || 1) * (1 + 2.3 * amp / W), sw = W / z, sh = H / z, x0 = clamp((L.x === undefined ? W / 2 : L.x) * (1 - 1 / z), amp, Math.max(amp, W - sw - amp)), y0 = clamp((L.y === undefined ? H / 2 : L.y) * (1 - 1 / z), 0, H - sh);
    g.globalAlpha = clamp(L.alpha === undefined ? 1 : L.alpha, 0, 1); if (g.globalAlpha <= .003) return;
    if (amp < .4) { g.drawImage(src, x0 * kx, y0 * ky, sw * kx, sh * ky, 0, 0, W, H); return; }
    const n = Math.max(2, Math.round(H / 270)); for (let y = 0; y < H; y += n) { const u = y / H, h = Math.min(n, H - y), dx = amp * (.74 * Math.sin(u * TAU * 2.3 + t * 5.2) + .26 * Math.sin(u * TAU * 5.7 - t * 6.9)); g.drawImage(src, (x0 + dx) * kx, (y0 + y / z) * ky, sw * kx, h / z * ky, 0, y, W, h); }
  }
  /* a soft ball of haze, painted once for each color */
  let puffAs = ''; const puff = rgb => { const c = buf('puff', 128, 128); if (puffAs !== rgb) { puffAs = rgb; const q = c.getContext('2d'); q.clearRect(0, 0, 128, 128); const r = q.createRadialGradient(64, 64, 4, 64, 64, 64); for (const [at, al] of [[0, .72], [.25, .6], [.5, .34], [.75, .11], [1, 0]]) r.addColorStop(at, `rgba(${rgb},${al})`); q.fillStyle = r; q.fillRect(0, 0, 128, 128); } return c; };
  function haze(g, rgb, x, y, k, t) {
    const W = g.canvas.width, H = g.canvas.height, rx = lerp(W * .86, W * .47, k), ry = lerp(H * 1.05, H * .6, k), im = puff(rgb), n = 26;
    g.save(); g.translate(x, y); g.scale(rx / ry, 1); const far = Math.max(W, H) * 1.6, r = g.createRadialGradient(0, 0, ry * .62, 0, 0, ry * 1.32); r.addColorStop(0, `rgba(${rgb},0)`); r.addColorStop(1, `rgba(${rgb},${.96 * k})`); g.globalAlpha = 1; g.fillStyle = r; g.fillRect(-far, -far, 2 * far, 2 * far); g.restore();
    g.globalAlpha = clamp(k * .9, 0, 1); for (let i = 0; i < n; i++) { const a = i / n * TAU + t * .16 * (i % 2 ? 1 : -.7), z = H * (.44 + .12 * Math.sin(i * 2.7 + t * 1.3)), off = 1.06 + .09 * Math.sin(i * 4.1), px = x + Math.cos(a) * rx * off, py = y + Math.sin(a) * ry * off; g.drawImage(im, px - z, py - z, z * 2, z * 2); }
  }
  function mix(g, o) {
    const cv = g.canvas, W = cv.width, H = cv.height, look = LOOK[o.look] || LOOK.native, t = o.t || 0; g.save(); g.setTransform(1, 0, 0, 1, 0, 0); g.globalCompositeOperation = 'source-over'; g.imageSmoothingEnabled = true;
    if (o.back && (o.back.amp > .002 || o.back.zoom > 1.001)) layer(g, copy(cv, 'now'), o.back, t);
    if (o.front && kept) layer(g, bufs.kept, o.front, t + .4);
    if (o.glow > .01) { const a = buf('soft', W / 6, H / 6), b = buf('softer', W / 22, H / 22), p = a.getContext('2d'), q = b.getContext('2d'); p.imageSmoothingQuality = q.imageSmoothingQuality = 'high'; p.globalCompositeOperation = q.globalCompositeOperation = 'copy'; p.drawImage(cv, 0, 0, a.width, a.height); q.drawImage(a, 0, 0, b.width, b.height); p.drawImage(b, 0, 0, a.width, a.height); g.globalAlpha = clamp(o.glow * .62, 0, 1); g.drawImage(a, 0, 0, W, H); g.globalCompositeOperation = 'screen'; g.globalAlpha = clamp(o.glow * .3, 0, 1); g.drawImage(a, 0, 0, W, H); g.globalCompositeOperation = 'source-over'; }
    if (o.cast > .01) { g.globalCompositeOperation = 'color'; g.globalAlpha = clamp(o.cast * look[2], 0, 1); g.fillStyle = look[1]; g.fillRect(0, 0, W, H); g.globalCompositeOperation = 'source-over'; }
    if (o.haze > .01) haze(g, look[0], o.x === undefined ? W / 2 : o.x, o.y === undefined ? H / 2 : o.y, clamp(o.haze, 0, 1), t);
    g.restore();
  }
  window.Dream = { LOOK, snap, mix, free, get kept() { return kept; } };

  /* the harp: up on the way in, down on the way out, a whole-tone scale, which never sounds as if it had arrived anywhere */
  if (!window.Sound || !window.Sound.kit) return; const K = window.Sound.kit, { tone, puff: air, hz, S } = K;
  const pluck = (note, w, v) => { const f = hz(note); tone(f, f, .85, v, 'triangle', w, undefined, .006); tone(f * 2, f * 2, .4, v * .34, 'sine', w, undefined, .004); };
  S.dreamin = () => { for (let i = 0; i < 20; i++) pluck(55 + i * 2, i * .062 + (i > 14 ? (i - 14) * .012 : 0), .1 + .05 * Math.sin(i / 19 * Math.PI)); air(1200, 5200, 1.5, .07, 'bandpass', .8, .1); for (let i = 0; i < 5; i++) pluck(91 + i % 3 * 4, 1.36 + i * .11, .045); };
  S.dreamout = () => { for (let i = 0; i < 18; i++) pluck(89 - i * 2, i * .058, .1 + .045 * Math.sin(i / 17 * Math.PI)); air(4600, 900, 1.2, .06, 'bandpass', .8, 0); };
})();
