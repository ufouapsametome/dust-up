/* node comments.js <the untouched app folder>      goes through every // comment that is new since the version before, in app/js and in tools, and prints the ones that seem to have swallowed code, with LOOK in front.
   Lines are long here, and a // in the middle of one comments out the rest of it without any error. 8.4 did exactly that once, in t_gags.js, and switched off a check that way.
   With "all" behind the folder it prints every new comment, and not only the ones to look at. It needs acorn to take the scripts apart, like strings.js (npm install acorn). */
const fs = require('fs'), path = require('path'), acorn = (() => { for (const p of ['acorn', '/opt/npm-tools/node_modules/acorn']) try { return require(p); } catch (e) { /* try the next place */ } console.log('this needs acorn: npm install acorn'); process.exit(1); })();
const old = process.argv[2], all = process.argv[3] === 'all'; if (!old || !fs.existsSync(path.join(old, 'js'))) { console.log('which folder holds the version before this one? Name its app folder.'); process.exit(1); }
const pairs = [[path.join(old, 'js'), path.join(__dirname, '..', 'app', 'js'), 'app/js/'], [path.join(old, '..', 'tools'), __dirname, 'tools/']];
/* what code looks like and a sentence does not: a call or an assignment behind a semicolon, an arrow function, a declaration with a value, a block behind a bracket */
const codey = /(;\s*[A-Za-z_$][\w$.]*\s*(\(|=[^=]|\+\+|--))|(\bawait\s+[\w$.]+\()|(=>\s*[{(])|(\b(const|let|var)\s+[\w$\[{][\w$,\s\[\]{}:]*=[^=])|(\)\s*\{)|(\}\s*\)\s*;)|(\breturn\s+[^.;]*;)/;
const read = f => { const out = [], src = fs.readFileSync(f, 'utf8'), o = { ecmaVersion: 'latest', allowHashBang: true, allowAwaitOutsideFunction: true, allowReturnOutsideFunction: true, locations: true, onComment: (block, text, s, e, at) => { if (!block) out.push([at.line, text]); } };
  try { acorn.parse(src, { ...o, sourceType: 'script' }); } catch (x) { out.length = 0; acorn.parse(src, { ...o, sourceType: 'module' }); } return out; };
let files = 0, fresh = 0, look = 0;
for (const [was, now, name] of pairs) for (const f of fs.readdirSync(now).filter(f => f.endsWith('.js')).sort()) {
  let mine, had = new Set(); try { mine = read(path.join(now, f)); } catch (x) { console.log('LOOK  ' + name + f + ' cannot be read as a script: ' + x.message); look++; continue; }
  if (fs.existsSync(path.join(was, f))) { try { had = new Set(read(path.join(was, f)).map(c => c[1].trim())); } catch (x) { /* the old one was broken: everything counts as new */ } } files++;
  for (const [line, t] of mine) { if (had.has(t.trim())) continue; fresh++; const hit = codey.test(t) || t.length > 600; if (hit) look++; if (hit || all) console.log((hit ? 'LOOK  ' : '      ') + name + f + ' line ' + line + ': //' + t.slice(0, 230) + (t.length > 230 ? ' … (' + t.length + ' letters)' : '')); }
}
console.log(`${files} files, ${fresh} new comments, ${look} to look at`);
