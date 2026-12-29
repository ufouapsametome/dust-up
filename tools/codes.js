/* node codes.js [words]   which level is which: its code, its place and number on the map, its name, what kind it is, and the file it is built in (Round 2 of an ordinary one is made by round2.js from plans.js).
   node codes.js attic 12     node codes.js milk bar     node codes.js c3     Without any words it lists all of them.
   8.1 gave every level and every place a new name. A level is found by the name it has now or by the one it had up to 8.0 (names80.js), and both are printed. */
const fs = require('fs'), path = require('path'), L = require('../app/js/levels.js'), OLD = require('./names80.js'), dir = path.join(__dirname, '../app/js'), words = process.argv.slice(2).join(' ').toLowerCase().split(/\s+/).filter(Boolean), n = {};
const files = fs.readdirSync(dir).filter(f => f.endsWith('.js')).map(f => [f, fs.readFileSync(path.join(dir, f), 'utf8')]), built = new Set(Object.values(L.built).flat()); let k = 0;
for (const d of L.defs) {
  n[d.world] = (n[d.world] || 0) + 1; const src = d.build.toString(), home = (files.find(f => f[1].includes(src)) || ['?'])[0], kind = built.has(d.id) ? home === 'tweak1.js' ? 'tightened' : 'clockwork' : d.show ? 'big build' : d.boss ? 'boss' : '', was = `${OLD.worlds[L.WORLDS[d.world].key] || '?'} ${n[d.world]}, ${OLD.levels[d.id] || '?'}`,
    line = `${d.id.padEnd(4)} ${(L.WORLDS[d.world].name + ' ' + n[d.world]).padEnd(23)} ${d.name.padEnd(32)} ${kind.padEnd(10)} ${home.padEnd(11)} was ${was}`, have = line.toLowerCase().split(/[^a-z0-9'’]+/);
  if (words.every(w => have.some(h => h === w || !/\d/.test(w) && w.length > 2 && h.startsWith(w)))) { console.log(line); k++; }
}
if (!k) console.log('nothing by that name. Try fewer words');
