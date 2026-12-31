// Every painted panel of the cutaway gags, and what the camera does over it: node cameras.js <app folder>   (JSON on the output; stills.py and film.py ask for it)
const fs = require('fs'), vm = require('vm'), path = require('path'), ctx = { window: {}, console }; ctx.window.window = ctx.window; vm.createContext(ctx);
vm.runInContext(fs.readFileSync(path.join(process.argv[2], 'js/macabre_art.js'), 'utf8'), ctx); const P = ctx.window.MacabrePainted, out = [];
for (const id of Object.keys(P)) for (const k of Object.keys(P[id])) { const a = P[id][k], F = a.from || [.5, .45, 1], T = a.to || [F[0], F[1], F[2] * 1.07]; out.push({ id, k: +k, src: a.src || null, film: a.film || null, cast: a.cast || null, from: F, to: T, floor: a.floor, act: !!a.act }); }
console.log(JSON.stringify(out));
