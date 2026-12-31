/* node lean.js <folder>      takes the comments and the spare spaces out of the game's own scripts and style sheets in that folder, in place. android/build.sh runs it on the copy that goes into the app; app/ itself keeps every note.
   Nothing else changes: afterwards every script is read again, and it has to come out word for word the same, with its line breaks where they matter. About a third of a megabyte in the app. */
const fs = require('fs'), path = require('path'), acorn = require('./lib/acorn.js'), root = process.argv[2]; if (!root || !fs.existsSync(path.join(root, 'index.html'))) { console.error('node lean.js <a copy of the app folder>'); process.exit(1); }
const words = src => { const T = []; acorn.parse(src, { ecmaVersion: 'latest', sourceType: 'script', allowHashBang: true, onToken: T }); return T; };
const same = t => t.type.label + ' ' + (t.value && t.value.pattern !== undefined ? '/' + t.value.pattern + '/' + t.value.flags : String(t.value));
const ident = c => /[\w$\u0080-\uffff\\]/.test(c), clash = (a, b) => ident(a) && ident(b) || (a === '+' || a === '-') && a === b || a === '/' && (b === '/' || b === '*') || /\d/.test(a) && b === '.' || a === '<' && b === '!' || a === '-' && b === '>';
function lean(src, name) {
  const T = words(src); let out = '', at = 0; const breaks = [];
  T.forEach((t, i) => { if (t.type.label === 'eof') return; const gap = src.slice(at, t.start), nl = /[\n\r\u2028\u2029]/.test(gap), last = out[out.length - 1] || ''; if (i && gap) out += nl ? '\n' : clash(last, src[t.start]) ? ' ' : ''; breaks.push(nl); out += src.slice(t.start, t.end); at = t.end; }); out += '\n';
  const U = words(out); if (U.length !== T.length) throw new Error(name + ': not the same script any more'); let e = 0; U.forEach((u, i) => { if (same(u) !== same(T[i])) throw new Error(`${name}: ${same(T[i])} became ${same(u)}`); if (u.type.label !== 'eof' && i && /\n/.test(out.slice(e, u.start)) !== breaks[i]) throw new Error(name + ': a line break is lost'); e = u.end; }); return out;
}
const css = s => s.replace(/("(?:[^"\\]|\\.)*"|'(?:[^'\\]|\\.)*'|url\([^)"']*\))|\/\*[\s\S]*?\*\//g, (m, keep) => keep || ' ').replace(/[ \t]*\n\s*/g, '\n').replace(/^\s+/, '');
let a = 0, b = 0, n = 0; for (const [dir, ext, how] of [['js', '.js', lean], ['css', '.css', css], ['.', '.css', css]]) for (const f of fs.readdirSync(path.join(root, dir))) { if (!f.endsWith(ext)) continue; const p = path.join(root, dir, f), s = fs.readFileSync(p, 'utf8'), t = how(s, f); if (Buffer.byteLength(t) > Buffer.byteLength(s)) continue; fs.writeFileSync(p, t); a += Buffer.byteLength(s); b += Buffer.byteLength(t); n++; }
console.log(`${n} scripts and style sheets without their notes: ${(a / 1e6).toFixed(2)} -> ${(b / 1e6).toFixed(2)} MB`);
