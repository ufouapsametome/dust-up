/* node reword.js <app folder> <spec.js> [--dry]      (8.5) LOG=<file.json> in front writes down every change made, old and new
   Rewrites strings in app/js/*.js and app/index.html. The spec exports a list of changes:
     { from, to }                 a whole string, which must occur exactly once in the scripts
     { from, to, n: 'all' }       every string that is exactly that
     { from, to, n: 3 }           exactly that many
     { from, to, f: 'art3.js', k: 2 }   only in that file; k: the k-th one there (from 1), when the same words stand in it more than once
     { from, to, part: true }     wherever those words stand inside a longer string (scripts and index.html)
   Whole strings are found in the parsed scripts, so nothing but a string a player can read is touched. It prints what it did and what it could not do. */
const fs = require('fs'), path = require('path'), acorn = (() => { try { return require('acorn'); } catch (e) { return require('/opt/npm-tools/node_modules/acorn'); } })();
const [,, app, specFile, flag] = process.argv, dry = flag === '--dry', dir = path.join(app, 'js'), spec = require(path.resolve(specFile));
const walk = (n, f) => { if (!n || typeof n.type !== 'string') return; f(n); for (const k in n) { const v = n[k]; if (Array.isArray(v)) v.forEach(c => walk(c, f)); else if (v && typeof v === 'object' && k !== 'loc') walk(v, f); } };
const files = fs.readdirSync(dir).filter(f => f.endsWith('.js')).sort().map(f => ({ f, p: path.join(dir, f), src: fs.readFileSync(path.join(dir, f), 'utf8'), edits: [] }));
const html = { f: 'index.html', p: path.join(app, 'index.html'), src: fs.readFileSync(path.join(app, 'index.html'), 'utf8'), edits: [] };
const scan = F => { F.lits = []; if (F.f === 'index.html') return; let ast; try { ast = acorn.parse(F.src, { ecmaVersion: 'latest' }); } catch (e) { console.log('CANNOT READ', F.f, e.message); process.exit(1); }
  walk(ast, n => { if (n.type === 'Literal' && typeof n.value === 'string') F.lits.push({ a: n.start, b: n.end, v: n.value, raw: n.raw, q: n.raw[0] }); else if (n.type === 'TemplateElement') F.lits.push({ a: n.start, b: n.end, v: n.value.cooked, raw: n.value.raw, q: '`' }); }); };
files.forEach(scan);
const esc = (s, q) => q === '`' ? s.replace(/\\/g, '\\\\').replace(/`/g, '\\`').replace(/\$\{/g, '\\${') : q + s.replace(/\\/g, '\\\\').replace(new RegExp(q, 'g'), '\\' + q).replace(/\n/g, '\\n') + q;
const done = [], bad = [];
for (const c of spec.filter(c => !c.part)) {
  const hits = []; for (const F of files) { if (c.f && F.f !== c.f) continue; F.lits.forEach(l => { if (l.v === c.from) hits.push([F, l]); }); }
  let use = hits; if (c.k) use = hits.slice(c.k - 1, c.k);
  const want = c.k ? 1 : c.n === 'all' ? null : c.n || 1;
  if (!use.length || want && use.length !== want) { bad.push(`${JSON.stringify(c.from)}: wanted ${want || 'some'}, found ${hits.length}${hits.length ? ' in ' + [...new Set(hits.map(h => h[0].f))].join(' ') : ''}`); continue; }
  for (const [F, l] of use) { if (F.edits.some(e => e.a === l.a)) { bad.push(`${JSON.stringify(c.from)}: changed twice in ${F.f}`); continue; } F.edits.push({ a: l.a, b: l.b, t: esc(c.to, l.q) }); done.push({ f: F.f, at: l.a, from: c.from, to: c.to }); }
}
const put = F => { F.edits.sort((x, y) => y.a - x.a); for (const e of F.edits) F.src = F.src.slice(0, e.a) + e.t + F.src.slice(e.b); F.edits = []; };
files.forEach(put); files.forEach(scan);
for (const c of spec.filter(c => c.part)) {
  let n = 0;
  for (const F of files) { if (c.f && F.f !== c.f) continue; for (const l of F.lits) { if (!l.v.includes(c.from)) continue; const to = l.v.split(c.from).join(c.to); F.edits.push({ a: l.a, b: l.b, t: esc(to, l.q) }); done.push({ f: F.f, at: l.a, from: l.v, to }); n++; } put(F); scan(F); }
  if (!c.f || c.f === 'index.html') { const k = html.src.split(c.from).length - 1; if (k) { const at = html.src.indexOf(c.from), line = s => { const a = s.lastIndexOf('\n', at) + 1, b = s.indexOf('\n', at); return s.slice(a, b < 0 ? s.length : b).trim().slice(0, 200); }, was = line(html.src); html.src = html.src.split(c.from).join(c.to); done.push({ f: 'index.html', at, from: was, to: line(html.src) }); n += k; } }
  if (!n || c.n && c.n !== 'all' && n !== c.n) bad.push(`part ${JSON.stringify(c.from)}: wanted ${c.n || 'some'}, found ${n}`);
}
for (const F of files) { try { acorn.parse(F.src, { ecmaVersion: 'latest' }); } catch (e) { bad.push('BROKEN ' + F.f + ' ' + e.message); } }
if (!dry) { for (const F of [...files, html]) if (F.src !== fs.readFileSync(F.p, 'utf8')) fs.writeFileSync(F.p, F.src); }
done.sort((x, y) => x.f < y.f ? -1 : x.f > y.f ? 1 : x.at - y.at);
if (process.env.LOG) fs.writeFileSync(process.env.LOG, JSON.stringify(done));
console.log(`${done.length} strings ${dry ? 'would be ' : ''}changed in ${new Set(done.map(d => d.f)).size} files; ${bad.length} could not be done`); for (const b of bad) console.log('  LOOK', b);
