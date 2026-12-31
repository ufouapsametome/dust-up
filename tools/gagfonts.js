/* node tools/gagfonts.js <folder>      (9.6) builds app/fonts_gags.css and app/fonts_gags.txt: the typefaces the captions of the cutaway gags are set in.
   <folder> is a node_modules folder that holds the @fontsource packages named below (npm install @fontsource/creepster and so on: they are Google's open fonts, packed for npm).
   Each face goes into the stylesheet whole, as base64, the way fonts.css holds the game's own two: a page inside an Android app cannot be sure of loading a font from a file beside it.
   Only the Latin part of each is taken (it has the accents and marks of Spanish, and curly quotes). A face is not read until a caption asks for it, so the 37 of them cost a megabyte of the app and nothing else.
   To add one: a line in FACES, run this again, and use its name in app/js/macabre_type.js. */
const fs = require('fs'), path = require('path'), dir = process.argv[2], app = path.join(__dirname, '..', 'app');
const FACES = [
  ['Creepster', 'creepster', 400, 'normal'], ['Black Ops One', 'black-ops-one', 400, 'normal'], ['Bangers', 'bangers', 400, 'normal'], ['Permanent Marker', 'permanent-marker', 400, 'normal'],
  ['Special Elite', 'special-elite', 400, 'normal'], ['Pirata One', 'pirata-one', 400, 'normal'], ['VT323', 'vt323', 400, 'normal'], ['Limelight', 'limelight', 400, 'normal'],
  ['Gochi Hand', 'gochi-hand', 400, 'normal'], ['Fredoka', 'fredoka', 600, 'normal'], ['Libre Baskerville', 'libre-baskerville', 400, 'italic'], ['Montserrat', 'montserrat', 700, 'normal'],
  ['Share Tech Mono', 'share-tech-mono', 400, 'normal'], ['Anton', 'anton', 400, 'normal'], ['Luckiest Guy', 'luckiest-guy', 400, 'normal'], ['IM Fell English', 'im-fell-english', 400, 'normal'],
  ['IM Fell English', 'im-fell-english', 400, 'italic'], ['IM Fell English SC', 'im-fell-english-sc', 400, 'normal'], ['Abril Fatface', 'abril-fatface', 400, 'normal'],
  ['Playfair Display', 'playfair-display', 900, 'normal'], ['Kaushan Script', 'kaushan-script', 400, 'normal'], ['Pacifico', 'pacifico', 400, 'normal'],
  ['Cormorant Garamond', 'cormorant-garamond', 700, 'italic'], ['Lilita One', 'lilita-one', 400, 'normal'], ['Corben', 'corben', 700, 'normal'], ['Titan One', 'titan-one', 400, 'normal'],
  ['Chakra Petch', 'chakra-petch', 700, 'normal'], ['Almendra', 'almendra', 700, 'normal'], ['Kalam', 'kalam', 700, 'normal'], ['Chewy', 'chewy', 400, 'normal'], ['Rye', 'rye', 400, 'normal'],
  ['Shrikhand', 'shrikhand', 400, 'normal'], ['Amatic SC', 'amatic-sc', 700, 'normal'], ['Righteous', 'righteous', 400, 'normal'], ['Patrick Hand', 'patrick-hand', 400, 'normal'],
  ['Caveat', 'caveat', 700, 'normal'], ['Stardos Stencil', 'stardos-stencil', 700, 'normal']
];
if (!dir) { console.log('node tools/gagfonts.js <node_modules folder with the @fontsource packages>'); process.exit(1); }
const css = ['/* Dust-Up 9.6: the typefaces of the cutaway gags\' captions. Made by tools/gagfonts.js; who drew each one and under which license is in fonts_gags.txt. */'], who = new Map(); let bytes = 0;
for (const [name, pkg, weight, style] of FACES) {
  const base = path.join(dir, '@fontsource', pkg), file = path.join(base, 'files', `${pkg}-latin-${weight}-${style}.woff2`); if (!fs.existsSync(file)) { console.log('missing:', file); process.exit(1); }
  const b = fs.readFileSync(file); bytes += b.length; css.push(`@font-face{font-family:"${name}";font-weight:${weight};font-style:${style};font-display:block;src:url(data:font/woff2;base64,${b.toString('base64')}) format("woff2")}`);
  const lic = fs.readFileSync(path.join(base, 'LICENSE'), 'utf8'), apache = /Apache License/.test(lic.slice(0, 400)), own = (lic.match(/^Copyright .*$/im) || [''])[0].replace(/,\s*$/, '').trim();
  who.set(name, `${name}: ${apache ? 'Apache License 2.0' : 'SIL Open Font License 1.1'}${own ? '. ' + own : ''}`);
}
fs.writeFileSync(path.join(app, 'fonts_gags.css'), css.join('\n') + '\n');
fs.writeFileSync(path.join(app, 'fonts_gags.txt'), ['The typefaces of the cutaway gags\' captions (fonts_gags.css), all from Google Fonts by way of the Fontsource packages, Latin part only, unchanged.',
  'The SIL Open Font License 1.1 is at https://openfontlicense.org and the Apache License 2.0 at https://www.apache.org/licenses/LICENSE-2.0. Both let a font be bundled with an app, as it is here.', '',
  ...[...who.values()].sort()].join('\n') + '\n');
console.log(FACES.length, 'faces,', who.size, 'families,', Math.round(bytes / 1024), 'KB of fonts,', Math.round(fs.statSync(path.join(app, 'fonts_gags.css')).size / 1024), 'KB of stylesheet');
