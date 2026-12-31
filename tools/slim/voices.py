"""The pin-ups' voices and songs: app/js/girls/<name>.js      (needs ffmpeg with libopus, numpy, zimtohrli)

    python3 voices.py new <name> <a> <b> <line1> <line2> <line3> <line4> <song>      a new girl, from finished recordings (.wav is best). a and b: where her song loops, in seconds
    python3 voices.py song <name> <song>                                             a new song for a girl who is there already

A line is packed in mono at 32 kbit/s. A song gets the lowest rate that still scores 4.45 with zimtohrli, a model of human hearing (5: no difference), and nowhere below 4.25; it plays softly behind her, so nobody hears more.
Pack from the studio recording. In 10.0 the songs of the first seven girls went from 60 to about 32 kbit/s, and their originals are in handoff packages 25 and 26. The recordings the game plays itself are made by tools/music/slim.py."""
import sys, os, re, base64, subprocess, tempfile, numpy as np
APP = os.environ.get('APP', os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', '..', 'app')); SR = 48000
def ff(*a): subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', *a], check=True)
def sound(f): return np.frombuffer(subprocess.run(['ffmpeg', '-loglevel', 'error', '-i', f, '-f', 'f32le', '-ac', '2', '-ar', str(SR), '-'], capture_output=True, check=True).stdout, np.float32).reshape(-1, 2)
def opus(src, out, kb, mono=False): ff('-i', src, *(['-ac', '1'] if mono else []), '-ar', str(SR), '-c:a', 'libopus', '-b:a', f'{kb}k', '-vbr', 'on', '-application', 'audio', '-map_metadata', '-1', out)
def likeness(a, b):
    import zimtohrli; n = 10 * SR; L = min(len(a), len(b)); return [float(np.mean([zimtohrli.mos_from_signals(a[s:s + n, c].copy(), b[s:s + n, c].copy()) for c in (0, 1)])) for s in np.linspace(0, max(0, L - n), 5).astype(int)]
def song(src, goal=4.45, slack=.2):
    d = tempfile.mkdtemp(); w = d + '/a.wav'; ff('-i', src, '-ar', str(SR), '-ac', '2', w); ref = sound(w)
    for kb in (24, 26, 28, 30, 32, 34, 36, 40, 44, 48):
        o = f'{d}/{kb}.ogg'; opus(w, o, kb); x = sound(o); q = likeness(ref, x); assert abs(len(x) - len(ref)) < 1000
        if np.mean(q) >= goal and min(q) >= goal - slack: break
    return open(o, 'rb').read(), kb, float(np.mean(q))
b64 = lambda b: base64.b64encode(b).decode()
if __name__ == '__main__':
    if len(sys.argv) < 4 or sys.argv[1] not in ('new', 'song'): sys.exit(__doc__)
    what, name = sys.argv[1:3]; f = f'{APP}/js/girls/{name}.js'
    if what == 'song':
        s = open(f).read(); m = re.search(r"(,s:')([A-Za-z0-9+/=]+)('\})", s); d, kb, q = song(sys.argv[3]); was = len(m.group(2)) * 3 // 4; open(f, 'w').write(s[:m.start(2)] + b64(d) + s[m.end(2):])
    else:
        a, b, L, src = float(sys.argv[3]), float(sys.argv[4]), sys.argv[5:9], sys.argv[9]; V = []; was = 0; t = tempfile.mkdtemp()
        for x in L: opus(x, t + '/l.ogg', 32, True); V.append(open(t + '/l.ogg', 'rb').read())
        d, kb, q = song(src); open(f, 'w').write(f"Girls.tape('{name}',{{a:{a:g},b:{b:g},v:[{','.join(chr(39) + b64(v) + chr(39) for v in V)}],s:'{b64(d)}'}});\n")
    print(f'{name}: song at {kb} kbit/s, sounds {q:.2f}, ' + (f'{was / 1000:.0f} -> ' if was else '') + f'{len(d) / 1000:.0f} KB; the file {os.path.getsize(f) / 1000:.0f} KB')
