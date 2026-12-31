"""Leaves only the letters the captions can use in app/fonts_gags.css: python3 fonts.py      (needs fonttools and brotli: pip install --break-system-packages fonttools brotli)

Run it after tools/gagfonts.js has built that file again, and after a caption or a picture has brought in a letter nobody used before: this tool can only take letters out, so run gagfonts.js first and then this.
Kept are everything on an English keyboard, Spanish, and every letter or sign in the stories and in the bonus levels (10.1). A typeface whose license reserves its name ("Reserved Font Name" in fonts_gags.txt) stays whole, because the license wants a changed one to be called something else."""
import sys, os, re, io, base64, unicodedata
from fontTools import subset
from fontTools.ttLib import TTFont
APP = os.environ.get('APP', os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', '..', 'app')); SPANISH = 'áéíóúüñÁÉÍÓÚÜÑ¡¿«»…“”‘’—–°'
FILES = ['macabre_stories.js', 'macabre_novelas.js', 'macabre_type.js'] + sorted(f for f in os.listdir(f'{APP}/js') if re.fullmatch(r'bonus_(art|levels)\d*\.js', f))          # 10.1: the pictures of the bonus levels are lettered in these typefaces, too
words = ''.join(open(f'{APP}/js/{f}', encoding='utf-8').read() for f in FILES); keep = set(map(chr, range(32, 127))) | {c for c in words if ord(c) > 126 and unicodedata.category(c)[0] in 'LPSNZ'} | set(SPANISH)
who = open(f'{APP}/fonts_gags.txt', encoding='utf-8').read(); whole = {m.group(1) for m in re.finditer(r'^([^:\n]+): .*Reserved Font Name', who, re.M | re.I)}; css = open(f'{APP}/fonts_gags.css', encoding='utf-8').read(); a = b = n = 0
def face(m):
    global a, b, n; s = m.group(0); fam = re.search(r'font-family:\s*"?([^";]+)', s).group(1); raw = base64.b64decode(re.search(r'base64,([A-Za-z0-9+/=]+)', s).group(1)); a += len(raw)
    if fam in whole: b += len(raw); return s
    f = TTFont(io.BytesIO(raw)); o = subset.Options(); o.flavor = 'woff2'; o.layout_features = ['*']; o.name_IDs = ['*']; o.notdef_outline = True; o.hinting = False; q = subset.Subsetter(o); q.populate(unicodes=[ord(c) for c in keep]); q.subset(f); f.flavor = 'woff2'; d = io.BytesIO(); f.save(d); d = d.getvalue()
    if len(d) >= len(raw): d = raw
    b += len(d); n += 1; return re.sub(r'base64,[A-Za-z0-9+/=]+', lambda _: 'base64,' + base64.b64encode(d).decode(), s)
out = re.sub(r'@font-face\s*\{.*?\}', face, css, flags=re.S); open(f'{APP}/fonts_gags.css', 'w', encoding='utf-8').write(out); print(f'{n} typefaces trimmed to {len(keep)} letters, left whole: {", ".join(sorted(whole)) or "none"}. {a / 1000:.0f} -> {b / 1000:.0f} KB')
