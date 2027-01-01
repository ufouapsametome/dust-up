"""The tunes of the six epics: python3 epic_music.py <folder for the .wav files> [name ...]
   Written for the game, note by note, below. Needs fluidsynth and the free FluidR3 GM sound font (apt install fluidsynth fluid-soundfont-gm), numpy and scipy, and nothing else.
   Then:  python3 pack.py <that folder> ../../app/js/music 28
   Every tune is a loop. What still rings when it ends is laid under its beginning, so that the seam can't be heard. ep_tit has to stay at 112.5 a minute and a whole number of bars: the film is cut to it (BEAT in js/epic_tit.js)."""
import sys, os, json, struct, subprocess, tempfile, numpy as np, scipy.io.wavfile as wav, scipy.signal as sg
SR = 48000; FONT = os.environ.get('SF2', '/usr/share/sounds/sf2/FluidR3_GM.sf2'); STEP = dict(c=0, d=2, e=4, f=5, g=7, a=9, b=11)

def pitch(s):                                                           # 'eb5', 'f#4', or a chord, 'd4+a4+c5'
    n = STEP[s[0]]; i = 1
    while s[i] in '#b': n += 1 if s[i] == '#' else -1; i += 1
    return n + 12 * (int(s[i:]) + 1)
def line(text, at=0, vel=80, hold=.95, up=0):                           # 'd5 1 - .5 e5 .5': a note and how long it lasts. - is silence, ! in front of a note makes it loud, ' makes it short
    out = []; T = text.split(); t = at
    for a, b in zip(T[::2], T[1::2]):
        d = float(b); v = vel
        if a[0] == '!': a = a[1:]; v = min(127, vel + 18)
        h = .35 if a[0] == "'" else hold; a = a.lstrip("'")
        if a != '-': out += [(t, d * h, pitch(p) + up, v) for p in a.split('+')]
        t += d
    return out
def shift(L, by, vel=1, up=0): return [(t + by, d, p + up, int(min(127, v * vel))) for t, d, p, v in L]
def midi(tracks, bpm, path):                                            # tracks: (channel, program, volume, pan, reverb, notes)
    def var(n):
        b = [n & 127]; n >>= 7
        while n: b.append(n & 127 | 128); n >>= 7
        return bytes(b[::-1])
    ev = [(0, 0, bytes([255, 81, 3]) + struct.pack('>I', round(6e7 / bpm))[1:])]
    for ch, prog, vol, pan, rev, L in tracks:
        ev += [(0, 1, bytes([192 | ch, prog])), (0, 1, bytes([176 | ch, 7, vol])), (0, 1, bytes([176 | ch, 10, pan])), (0, 1, bytes([176 | ch, 91, rev]))]
        for t, d, p, v in L: a = round(t * 960) + 2; ev += [(a, 3, bytes([144 | ch, p, max(1, int(v))])), (a + max(20, round(d * 960)), 2, bytes([128 | ch, p, 0]))]
    ev.sort(key=lambda e: (e[0], e[1])); b = b''; last = 0
    for t, _, m in ev: b += var(t - last) + m; last = t
    b += b'\0\xff\x2f\0'; open(path, 'wb').write(b'MThd' + struct.pack('>IHHH', 6, 0, 1, 960) + b'MTrk' + struct.pack('>I', len(b)) + b)
def band(tracks, bpm, beats):
    tmp = tempfile.mkdtemp(); midi(tracks, bpm, tmp + '/a.mid'); subprocess.run(['fluidsynth', '-ni', '-q', '-g', '.5', '-r', str(SR), '-o', 'synth.reverb.room-size=.6', '-o', 'synth.reverb.level=.5', '-o', 'synth.chorus.active=0', '-F', tmp + '/a.wav', FONT, tmp + '/a.mid'], check=True, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
    x = wav.read(tmp + '/a.wav')[1].astype(float) / 32768; n = round(beats * 60 / bpm * SR); y = np.zeros((n, 2)); m = min(n, len(x)); y[:m] = x[:m]; tail = x[n:2 * n]; y[:len(tail)] += tail; return y

# ---------------------------------------------------------------- the Fifth Labor: a lyre, a reed pipe and a frame drum, in seven (three and two and two), counted in eighths
def labor():
    A = line("d5 3 f5 2 eb5 2  d5 3 c5 2 bb4 2  a4 3 bb4 2 c5 2  d5 5 a4 2  d5 3 f5 2 g5 2  a5 3 g5 1 f5 1 eb5 2  d5 1 eb5 1 f5 1 eb5 2 c5 2  d5 6 - 1", vel=84); B = line("!a5 3 a5 2 bb5 2  a5 1 g5 1 f5 1 g5 2 a5 2  !g5 3 g5 2 a5 2  g5 1 f5 1 eb5 1 f5 2 g5 2  f5 3 eb5 2 d5 2  eb5 3 d5 2 c5 2  bb4 1 c5 1 d5 1 eb5 2 c5 2  d5 5 - 2", vel=86)
    C = line("d4 1 a4 1 d5 1 f5 1 d5 1 a4 1 f4 1  bb3 1 f4 1 bb4 1 d5 1 bb4 1 f4 1 d4 1  c4 1 g4 1 c5 1 eb5 1 c5 1 g4 1 eb4 1  d4 1 a4 1 d5 1 f#5 1 a5 1 f#5 1 d5 1", vel=88, hold=1.6)
    chA = ['d3 a3+d4', 'bb2 f3+bb3', 'f3 a3+c4', 'd3 a3+d4', 'bb2 f3+d4', 'g2 g3+bb3', 'c3 g3+eb4', 'd3 a3+d4']; chB = ['d3 a3+d4', 'd3 a3+f4', 'c3 g3+c4', 'c3 g3+eb4', 'bb2 f3+bb3', 'c3 g3+c4', 'bb2 f3+d4', 'd3 a3+d4']
    form = [(A, chA), (B, chB), (A, chA), (C, None), (B, chB)]; oboe, pipe, lyre, harp, drum, plop = [], [], [], [], [], []; t = 0
    for i, (M, ch) in enumerate(form):
        bars = len(ch) if ch else 4
        if ch:
            (oboe if i != 2 else pipe).extend(shift(M, t))
            if i in (2, 4): harp.extend(shift(M, t, .9, 12 if i == 2 else 0))
            for b, c in enumerate(ch): r, u = c.split(); lyre += line(f"{r} 3 {u} 2 {u} 2", t + b * 7, 78, 1.2)
        else: harp.extend(shift(M, t, 1.1)); lyre += line("d3 7 bb2 7 c3 7 d3 7", t, 70, 1)
        for b in range(bars):
            q = t + b * 7; drum += [(q, .5, 41, 92), (q + 3, .5, 54, 46), (q + 5, .5, 54, 52)] + ([(q + 3, .5, 64, 70), (q + 5, .5, 64, 64), (q + 6, .5, 63, 44)] if ch else [(q + 5, .5, 64, 54)])
            if b % 4 == 3: drum.append((q, 2, 81, 44)); plop += line("'d2 1 - 1 'd2 1 'a1 2 - 2", q, 84)
        t += bars * 7
    return band([(0, 68, 78, 50, 50, oboe), (1, 111, 52, 76, 56, pipe), (2, 24, 92, 40, 30, lyre), (3, 46, 96, 84, 50, harp), (9, 0, 92, 64, 30, drum), (4, 58, 78, 64, 20, plop)], 240, t), 7 * 60 / 240

# ---------------------------------------------------------------- the cuckoo clock: a waltz for a music box, a zither and a tuba who has had lunch
def clock():
    A = "d5 1 g5 1 b5 1 d6 2 b5 1 c6 1 a5 1 f#5 1 a5 3 d5 1 f#5 1 a5 1 c6 2 a5 1 b5 1 g5 1 d5 1 g5 3 d5 1 g5 1 b5 1 d6 1 g6 1 d6 1 e6 2 c6 1 g6 3 f#6 1 e6 1 c6 1 a5 1 d6 1 c6 1 b5 1 d6 1 b5 1 g5 3"
    B = "f#5 1.5 g5 .5 a5 1 d6 2 a5 1 g5 1.5 a5 .5 b5 1 e6 2 g5 1 g5 1.5 a5 .5 c#6 1 e6 2 c#6 1 d6 1 a5 1 f#5 1 d5 3 b5 1 b5 .5 c6 .5 d6 1 g6 2 d6 1 e6 1 e6 .5 f#6 .5 g6 1 e6 3 d6 1 c6 1 a5 1 f#5 1 a5 1 c6 1 b5 1 a5 1 f#5 1 g5 3"
    G, D, D7, A7, C = ('g2', 'd2', 'b3+d4+g4'), ('d2', 'a2', 'a3+d4+f#4'), ('d2', 'a2', 'a3+c4+f#4'), ('a2', 'e2', 'g3+c#4+e4'), ('c3', 'g2', 'c4+e4+g4'); a = [G, G, D7, D7, D7, D7, G, G, G, G, C, C, D7, D7, G, G]; b = [D, D, A7, A7, A7, A7, D, D, G, G, C, C, D7, D7, G, G]
    box, zith, acc, tuba, pah, tick, coo = [], [], [], [], [], [], []
    for s, (M, ch) in enumerate([(A, a), (B, b), (A, a)]):
        t = s * 48; (box if s != 1 else zith).extend(line(M, t, 88, 1.2, 0 if s else 0))
        if s == 2: acc.extend(line(M, t, 74, .98, -12)); zith.extend(line("d5 3 " * 2 + "c5 3 " * 2 + "c5 3 " * 2 + "b4 3 " * 2 + "b4 3 " * 2 + "c5 3 " * 2 + "c5 3 " * 2 + "b4 3 " * 2, t, 60, 1))
        if s == 1: box.extend(line("- 15 a6 .5 g6 .5 f#6 .5 e6 .5 d6 1 - 6 - 15 g6 .5 f#6 .5 e6 .5 d6 .5 c6 1 - 6", t, 74))
        for i, (r, r2, c) in enumerate(ch): q = t + i * 3; tuba += line(f"{r if i % 2 == 0 else r2} 1", q, 88, .7); pah += line(f"- 1 '{c} 1 '{c} 1", q, 60); tick += [(q + j, .2, 76 if j == 0 else 77, 50 if j == 0 else 34) for j in range(3)]
        for q in (21, 45): coo += line("!b5 .7 !g5 1.3", t + q, 92) if s != 1 or q == 45 else []
    return band([(0, 10, 112, 64, 50, box), (1, 15, 84, 84, 40, zith), (2, 21, 62, 40, 40, acc), (3, 58, 92, 60, 20, tuba), (4, 24, 76, 48, 30, pah), (9, 0, 90, 72, 20, tick), (5, 79, 66, 96, 80, coo)], 132, 144), 3 * 60 / 132

# ---------------------------------------------------------------- Throbbingham Hall: a minuet for a harpsichord, which keeps being interrupted by feelings
def rake():
    V = "g5 2 eb5 1 d5 1.5 eb5 .5 f5 1 eb5 1 c5 1 g5 1 ab5 3 g5 1 f5 1 eb5 1 f5 1 eb5 1 d5 1 eb5 .5 d5 .5 c5 1 b4 1 d5 2 - 1 g5 2 eb5 1 bb5 1.5 ab5 .5 g5 1 ab5 1 f5 1 c6 1 !c6 3 d6 1 c6 1 bb5 1 bb5 1.5 ab5 .5 g5 1 f5 1 ab5 .5 g5 .5 d5 1 c5 3"
    L = "eb4 2 g4 1 f4 2 d4 1 eb4 1 g4 1 bb4 1 c5 3 ab4 1 c5 1 eb5 1 d5 1.5 c5 .5 bb4 1 bb4 2 g4 1 b4 3 c5 2 eb5 1 c5 1 ab4 1 f4 1 bb4 2 d5 1 eb5 3 c5 1 eb5 1 ab5 1 !ab5 2 f5 1 !g5 3 g5 2 - 1"; K = "g5 .5 f5 .5 eb5 .5 d5 .5 c5 .5 b4 .5 c5 .5 bb4 .5 ab4 .5 g4 .5 f4 .5 eb4 .5 d4 .5 f4 .5 ab4 .5 g4 .5 b3 .5 d4 .5 c4+eb4+g4 2 - 1"
    c1 = 'c3:g3:c4:eb4 b2:g3:b3:d4 c3:g3:c4:eb4 f2:ab3:c4:f4 eb3:g3:c4:eb4 d3:ab3:b3:f4 g2:g3:c4:eb4 g2:g3:b3:d4 c3:g3:c4:eb4 e3:g3:bb3:c4 f2:ab3:c4:f4 f2:ab3:c4:eb4 bb2:ab3:d4:f4 eb3:g3:bb3:eb4 g2:f3:b3:d4 c3:g3:c4:eb4'.split(); c2 = 'eb2:g3:bb3:eb4 bb2:f3:ab3:d4 eb2:g3:bb3:eb4 ab2:ab3:c4:eb4 f2:ab3:c4:f4 bb2:ab3:bb3:f4 eb2:g3:bb3:eb4 g2:g3:b3:f4 c3:g3:c4:eb4 f2:ab3:c4:f4 bb2:f3:ab3:d4 eb2:g3:bb3:eb4 ab2:ab3:c4:eb4 d3:f3:ab3:c4 g2:f3:g3:b3 g2:f3:g3:b3'.split()
    vio = line(V, 0, 80); cel = line(L, 48, 90); harpsi, trem, low = [], [], []
    for i, c in enumerate(c1): b, *u = c.split(':'); q = i * 3; harpsi += line(f"{b} 1 {u[0]} .5 {u[1]} .5 {u[2]} .5 {u[1]} .5", q, 92) + line(f"{'+'.join(u)} .4", q + 2 if i % 4 == 3 else q, 64); low += line(f"{b} 2 - 1", q, 66)
    harpsi += [n for n in line(V, 0, 70) if n[0] >= 24]                    # the second time it can't keep out of it
    for i, c in enumerate(c2): b, *u = c.split(':'); q = 48 + i * 3; trem += line(f"{'+'.join(u)} 3", q, 52 + (i % 8) * 4, 1); low += line(f"{b} 3", q, 78, 1); harpsi += line(f"- 1 {u[0]} .25 {u[1]} .25 {u[2]} .25 {u[1]} .25 {u[2]} .5 - .5", q, 66)
    harpsi += line(K, 96, 96) + line("c3 3 ab2 3 g2 3 c2 2 - 1", 96, 90); low += line("c3 3 ab2 3 g2 3 c3 2 - 1", 96, 66)
    return band([(0, 40, 74, 50, 60, vio), (1, 42, 104, 78, 60, cel), (2, 6, 104, 60, 36, harpsi), (3, 44, 62, 64, 70, trem), (4, 48, 66, 64, 60, low)], 104, 108), 3 * 60 / 104

# ---------------------------------------------------------------- the Magnificent Tit: what people in 1958 thought a jungle sounds like, in somebody's den. Exactly 25600 samples a beat
def tit():
    Dm, G7, Bb, Am, A7 = 'd2 a2 d3:a3:c4:e4:f4', 'g2 d3 g3:b3:f4:a4:e4', 'bb1 f2 bb2:f3:a3:d4:c4', 'a1 e2 a2:g3:c4:e4:d4', 'a1 e2 a2:g3:d4:e4:b3'
    form = [Dm, Dm, G7, G7] * 2 + [Bb, Bb, Am, Am, Bb, Bb, A7, A7] + [Dm, Dm, G7, G7] * 2 + [Bb, Bb, Am, Am, Bb, A7, Dm, Dm]; bass, mar, vib, drum, bird, pad = [], [], [], [], [], []
    for i, c in enumerate(form):
        t = i * 4; r, f, u = c.split(); u = u.split(':'); bass += line(f"!{r} 1.5 {f} .5 {r} 1 {f} 1", t, 94, .8); P = [u[0], u[1], u[3], u[1], u[2], u[1], u[3], u[2]] if i % 2 == 0 else [u[0], u[1], u[2], u[3], u[1], u[3], u[2], u[1]]; mar += [(t + j / 2, .4, pitch(p), 92 if j in (0, 3, 6) else 62) for j, p in enumerate(P)]
        if i % 2 == 0: vib += line('+'.join(u[1:4]) + ' 4', t, 52, 1.6, 0); pad += line('+'.join(u[1:]) + ' 8', t, 46, 1)
        drum += [(t + j / 2, .2, 70, 46 if j % 2 == 0 else 26) for j in range(8)] + [(t, .3, 64, 100), (t + 1, .3, 62, 50), (t + 1.5, .3, 63, 74), (t + 2, .3, 64, 78), (t + 3, .3, 62, 54), (t + 3.5, .3, 63, 80)] + [(t + q, .2, p, v) for q, p, v in ((.5, 60, 44), (1, 60, 58), (2.5, 60, 50), (3, 61, 62), (3.75, 60, 36))] + [(t + q, .2, 75, 36) for q in ((0, 1.5, 3) if i % 2 == 0 else (1, 2))]
        if i % 8 == 7: drum += [(t + 2 + j / 4, .2, 60 if j % 3 else 61, 60 + j * 5) for j in range(8)]
        if i % 8 == 0: drum.append((t, 3, 51, 40))
    flute = line("- 1 a4 .5 c5 .5 e5 1.5 d5 .5 c5 3 - 1 - 1 b4 .5 d5 .5 e5 1.5 d5 .5 a4 3 - 1 - 1 a4 .5 c5 .5 f5 1.5 e5 .5 c5 2 d5 1 a4 1 b4 1.5 a4 .5 g4 1 e4 1 a4 3 - 1", 64, 70) + line("f4 2 a4 1 d5 1 c5 3 - 1 e5 1.5 d5 .5 c5 1 a4 1 g4 3 - 1 f4 2 a4 1 d5 1 e5 2 c#5 1 a4 1 d5 7 - 1", 96, 72); low = line("- 1 d4 .5 e4 .5 f4 1 a4 1 e4 3 - 1 - 1 d4 .5 e4 .5 f4 1 d4 1 e4 3 - 1 - 1 d4 .5 e4 .5 f4 1 a4 1 c5 3 - 1 b4 1 a4 1 e4 1 d4 1 e4 3 - 1", 0, 66) + line("d5 1.5 c5 .5 a4 1 f4 1 a4 3 - 1 c5 1.5 b4 .5 g4 1 e4 1 a4 3 - 1 d5 1.5 c5 .5 a4 1 f4 1 a4 3 - 1 b4 2 d5 1 b4 1 a4 3 - 1", 32, 68)
    for q, p in ((14.5, 'e7'), (30.5, 'c7'), (46.5, 'd7'), (62.5, 'e7'), (78.5, 'a6'), (110.5, 'e7')): bird += line(f"{p} .12 - .06 {p} .1 - .06 {p} .3", q, 50)
    return band([(0, 32, 116, 62, 20, bass), (1, 12, 96, 44, 40, mar), (2, 11, 74, 84, 60, vib), (3, 73, 74, 72, 70, flute), (4, 11, 96, 54, 50, low), (5, 78, 30, 104, 100, bird), (6, 48, 30, 64, 70, pad), (9, 0, 98, 64, 34, drum)], 112.5, 128), 4 * 60 / 112.5

# ---------------------------------------------------------------- the Wind Scroll: a koto, a bamboo flute and big drums, in all seriousness, and a bassoon
def wind():
    koto, fl, drum, bas, sham, wood = [], [], [], [], [], []
    ost = ["d3 .5 a3 .5 d4 .5 eb4 .5 a4 1 g4 .5 eb4 .5", "d3 .5 a3 .5 d4 .5 g4 .5 a4 .5 bb4 .5 a4 1", "g3 .5 d4 .5 g4 .5 a4 .5 bb4 1 a4 .5 g4 .5", "d3 .5 a3 .5 eb4 .5 d4 .5 a3 1 d4 1"]; ost2 = ["bb2 .5 f3 .5 bb3 .5 d4 .5 f4 1 d4 .5 bb3 .5", "c3 .5 g3 .5 c4 .5 eb4 .5 g4 1 eb4 1", "d3 .5 a3 .5 d4 .5 eb4 .5 g4 .5 a4 .5 bb4 1", "a2 .5 eb3 .5 a3 .5 d4 .5 eb4 .5 d4 .5 a3 1"]
    for b in range(24): koto += line((ost2 if 8 <= b % 16 < 12 and b < 16 else ost)[b % 4], b * 4, 84 if b % 4 == 0 else 72, 2)
    M = ["!a5 2.5 bb5 .5 a5 .5 g5 .5 eb5 1 d5 3", "!d6 2 bb5 1 a5 1 g5 1 a5 3", "a5 1 g5 .5 eb5 .5 d5 2 eb5 1 g5 1 a5 2", "!d5 1 eb5 1 g5 1 a5 1 d5 4"]; N = ["f5 2 d5 1 f5 1 g5 1.5 f5 .5 eb5 2", "!a5 2 g5 1 eb5 1 d5 4"]
    T = {0: M[0], 2: M[1], 4: M[2], 6: M[3], 8: N[0], 10: N[1], 12: M[1], 14: M[3], 18: M[0], 20: M[1], 22: M[3]}
    for b, m in T.items(): fl += line(m, b * 4, 84, 1)
    for b in (1, 3, 7, 11, 15, 19, 23): bas += line("- 2.5 'd2 .25 'd2 .25 !a1 1" if b % 4 == 3 else "- 3 'bb2 .25 'a2 .25 !d2 .5", b * 4, 96, .8)
    for b in range(24):
        t = b * 4; drum += [(t, 1, 45, 104), (t + 2.5, .6, 45, 66), (t + 3, .6, 45, 82)] if b not in (16, 17) else [(t + j * (.5 if b == 16 else .25), .4, 48, 54 + j * (5 if b == 16 else 4)) for j in range(8 if b == 16 else 16)]; wood += [(t + 1, .2, 76, 54), (t + 3, .2, 77, 40)] + ([(t + 3.5, .2, 76, 46), (t + 3.75, .2, 76, 54)] if b % 4 == 3 else [])
        if 12 <= b < 16 or b >= 20: sham += line(["d4 .5 'd4 .5 a4 .5 'a4 .5 bb4 .5 a4 .5 g4 1", "d4 .5 'd4 .5 eb4 .5 g4 .5 a4 1 g4 1", "g4 .5 'g4 .5 a4 .5 bb4 .5 d5 1 bb4 1", "a4 .5 g4 .5 eb4 .5 d4 .5 a3 1 d4 1"][b % 4], t, 78)
    return band([(0, 107, 112, 46, 50, koto), (1, 77, 92, 74, 80, fl), (2, 116, 112, 64, 50, drum), (3, 70, 92, 60, 30, bas), (4, 106, 78, 90, 40, sham), (9, 0, 84, 80, 50, wood)], 90, 96), 4 * 60 / 90

# ---------------------------------------------------------------- System 6.9: one small speaker in a beige box. Square waves, worked out here, without the band
def desk():
    bpm, beats = 126, 128; n = round(beats * 60 / bpm * SR); y = np.zeros(n + SR * 2); B = 60 / bpm * SR
    def put(L, duty, vol, fall):
        for t, d, p, v in L:
            a = int(t * B); m = int(d * B); k = np.arange(m + 400); f = 440 * 2 ** ((p - 69) / 12); ph = (k * f / SR + (.0016 * np.sin(k / SR * 34) * f / 6 if d > 1 else 0)) % 1; w = np.where(ph < duty, 1., -1.) * np.exp(-k / SR * fall) * np.minimum(1, k / 60) * np.clip((m + 400 - k) / 400, 0, 1); e = min(len(y), a + len(w)); y[a:e] += (w * vol * v / 90)[:e - a]
    def hit(t, kind):
        k = np.arange(int(SR * (.03 if kind == 'h' else .1))); r = np.random.default_rng(int(t * 8) % 97); w = np.repeat(r.choice([-1., 1.], len(k)), 1 if kind == 'h' else 6)[:len(k)] * np.exp(-k / SR * (120 if kind == 'h' else 34)) * (.05 if kind == 'h' else .13) if kind != 'k' else np.sign(np.sin(2 * np.pi * np.cumsum(150 * np.exp(-k / SR * 26) + 46) / SR)) * np.exp(-k / SR * 26) * .24; a = int(t * B); y[a:a + len(w)] += w
    A = "'c5 .5 'e5 .5 'g5 .5 e5 .5 a5 1 g5 .5 e5 .5 'f5 .5 'a5 .5 'c6 .5 a5 .5 g5 1.5 - .5 'e5 .5 'g5 .5 'c6 .5 g5 .5 b5 1 a5 .5 g5 .5 'f#5 .5 'a5 .5 'd6 .5 c6 .5 b5 1.5 - .5 'c6 .5 'b5 .5 'a5 .5 g5 .5 a5 1 f5 .5 a5 .5 'g5 .5 'f5 .5 'e5 .5 d5 .5 e5 1 c5 1 'd5 .5 'f#5 .5 'a5 .5 f#5 .5 'd5 .5 'g5 .5 'b5 .5 d6 .5 c6 1 'g5 .5 'g5 .5 c5 1 - 1"
    C = "a5 1.5 c6 .5 e6 1 c6 1 b5 1 g#5 1 e5 2 a5 1.5 b5 .5 c6 1 a5 1 g5 1 e5 1 c5 2 f5 1.5 a5 .5 c6 1 a5 1 g5 1.5 a5 .5 g5 1 e5 1 f#5 1 a5 1 d6 1 c6 1 b5 .5 a5 .5 g5 .5 f5 .5 e5 .5 d5 .5 'b4 .5 'g4 .5"
    ca = ['c a', 'f c', 'c m', 'd g', 'f f', 'c a', 'd g', 'c c']; cc = ['a a', 'e e', 'a f', 'c c', 'f f', 'c a', 'd d', 'g g']; tri = dict(c='c4 e4 g4', a='a3 c4 e4', f='f3 a3 c4', e='e3 g#3 b3', m='e3 g3 b3', d='d4 f#4 a4', g='g3 b3 d4'); lead = line(A, 0, 84) + line(A, 32, 84) + line(C, 64, 82) + line(A, 96, 88); two = shift(line(A, 32, 60), 0, 1, -12) + shift(line(A, 96, 60), .25, .8, 0); bass, arp = [], []
    for s, ch in enumerate((ca, ca, cc, ca)):
        for i, c in enumerate(ch):
            for h, r in enumerate(c.split()):
                t = s * 32 + i * 4 + h * 2; q = tri[r].split(); lo = pitch(q[0]) - 24; lo += 12 if lo < 33 else 0; bass += [(t, .7, lo, 90), (t + 1, .4, lo + 7, 76), (t + 1.5, .4, lo + 12, 70)]; arp += [(t + j / 4, .2, pitch(q[j % 3]) + 12 * (j % 6 > 2), 60) for j in range(8)] if s else [(t + j, .25, pitch(p), 62) for j in (.5, 1.5) for p in q]
        for b in range(32): hit(s * 32 + b, 's' if b % 2 else 'k'); hit(s * 32 + b + .5, 'h')
        for b in (30.5, 31, 31.25, 31.5, 31.75): hit(s * 32 + b, 's')
    put(lead, .5, .17, 3.2); put(two, .25, .08, 4); put(bass, .5, .17, 3); put(arp, .125, .07, 8); y[:SR * 2] += y[n:n + SR * 2]; y = y[:n]; b, a = sg.butter(2, [110 / (SR / 2), 6400 / (SR / 2)], 'band'); z = np.concatenate([y[-SR:], y, y[:SR]]); y = sg.lfilter(b, a, z)[SR:SR + n]; d = int(SR * .011); w = np.roll(y, d); return np.stack([y + w * .18, y - w * .18], 1), 4 * 60 / bpm

ALL = dict(ep_labor=labor, ep_clock=clock, ep_rake=rake, ep_tit=tit, ep_wind=wind, ep_desk=desk)
if __name__ == '__main__':
    out = sys.argv[1]; os.makedirs(out, exist_ok=True)
    for name in sys.argv[2:] or ALL:
        y, bar = ALL[name](); y = y - y.mean(0); wav.write(f'{out}/{name}.tmp', SR, (y / np.abs(y).max() * .9).astype(np.float32)); r = subprocess.run(['ffmpeg', '-hide_banner', '-nostats', '-f', 'wav', '-i', f'{out}/{name}.tmp', '-af', 'ebur128', '-f', 'null', '-'], capture_output=True, text=True).stderr; lufs = float(r.rsplit('I:', 1)[1].split()[0]); os.remove(f'{out}/{name}.tmp')
        k = 10 ** ((float(os.environ.get('LUFS', -15.5)) - lufs) / 20) / np.abs(y).max() * .9; y = np.tanh(y * k * 1.02) / 1.02; wav.write(f'{out}/{name}.wav', SR, (np.clip(y, -1, 1) * 32767).astype(np.int16)); json.dump({'bar': round(bar * SR)}, open(f'{out}/{name}.json', 'w')); print(name.ljust(9), f'{len(y) / SR:5.1f}s', 'bar', round(bar * SR), f'was {lufs} LUFS, peak {np.abs(y).max():.2f}')
