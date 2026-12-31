"""Dust-Up: the thirteen tunes of the bonus levels. Everything in here was written for them (no old songs), and played on the same sound bank as the rest (FluidR3 GM, MIT licence) through fluidsynth.
     python3 bonus_music.py <out dir> [names...]      a stereo .wav a tune, exactly one loop long (the tail wraps round), and beside it a .json with the length of a bar
     python3 pack.py <out dir> <app/js/music>         packs them for the app, as with every other tune (pack.py is the game's own)
   Needs numpy, scipy and fluidsynth. A tune is: chords and two written lines (A and B), who plays what, and a groove. A form of 56 bars is made out of that."""
import sys, os, re, json, struct, random, subprocess, tempfile
import numpy as np, scipy.signal as sig, scipy.io.wavfile as wavio
SR = 48000; SF2 = os.environ.get('SF2', '/usr/share/sounds/sf2/FluidR3_GM.sf2')
PC = {'C': 0, 'D': 2, 'E': 4, 'F': 5, 'G': 7, 'A': 9, 'B': 11}
Q = {'': [0, 4, 7], 'm': [0, 3, 7], '5': [0, 7], '7': [0, 4, 7, 10], '9': [0, 4, 10, 14], 'm7': [0, 3, 7, 10], 'm6': [0, 3, 7, 9], 'maj7': [0, 4, 7, 11], 'm7b5': [0, 3, 6, 10], '7b9': [0, 4, 10, 13], '6': [0, 4, 7, 9]}
def pc(s): return (PC[s[0]] + (1 if s[1:] == '#' else -1 if s[1:] == 'b' else 0)) % 12
def note(n): m = re.match(r'([A-G][#b]?)(-?\d)$', n); return pc(m.group(1)) + 12 * (int(m.group(2)) + 1)
def chord(c): m = re.match(r'([A-G][#b]?)(.*)$', c); return pc(m.group(1)), Q[m.group(2)]
def line(t, bar, name):
    out = []
    for b in t.split('|'):
        i, row = 0, []
        for k in b.split():
            n, d = k.split(':'); d = int(d)
            if n != '-': row.append((i, d, note(n)))
            i += d
        assert i == bar, f'{name}: {i} steps instead of {bar} in "{b}"'
        out.append(row)
    return out
def bars(t): return [[chord(c) for c in b.split()] for b in t.split('|')]

class Song:
    def __init__(s, name, bpm, bar=16, swing=0, seed=1): s.name, s.bpm, s.bar, s.swing = name, bpm, bar, swing; s.ch = {}; s.how = {}; s.ev = []; s.r = random.Random(seed); s.step = 60 / bpm / 4; s.end = 0
    def inst(s, key, prog, vol=90, pan=64, rev=36, cho=0, drums=False): n = 9 if drums else [i for i in range(16) if i != 9][len([1 for v in s.ch.values() if v != 9])]; s.ch[key] = n; s.how[n] = (prog, pan); s.ev += [(0, 0, bytes([0xC0 | n, prog])), (0, 0, bytes([0xB0 | n, 7, vol])), (0, 0, bytes([0xB0 | n, 10, pan])), (0, 0, bytes([0xB0 | n, 91, rev])), (0, 0, bytes([0xB0 | n, 93, cho]))]
    def at(s, st): k = int(st); f = st - k; sw = s.swing * (2 if s.swing8 else 1); u = k % 4 if s.swing8 else k % 2; return (st + (sw if (u == 2 if s.swing8 else u == 1) else 0)) * s.step
    swing8 = False
    def n(s, key, st, d, p, v=92, loose=.004):
        c = s.ch[key]; t = max(0, s.at(st) + s.r.uniform(-loose, loose)); v = int(max(1, min(127, v + s.r.randint(-5, 5)))); s.ev += [(t, 2, bytes([0x90 | c, int(p), v])), (max(t + .03, s.at(st + d) - .012), 1, bytes([0x80 | c, int(p), 0]))]; s.end = max(s.end, s.at(st + d))
    def bend(s, key, st, d, a, b):
        c = s.ch[key]
        for i in range(13): u = i / 12; v = int(8192 + (a + (b - a) * u) * 4096); v = max(0, min(16383, v)); s.ev.append((s.at(st + d * u), 1.5, bytes([0xE0 | c, v & 127, v >> 7])))
        s.ev.append((s.at(st + d) + .01, 1.6, bytes([0xE0 | c, 0, 64])))
    def mel(s, key, b0, rows, v=96, tr=0, leg=.94, trem=0):
        for i, row in enumerate(rows):
            for st, d, p in row:
                t = (b0 + i) * s.bar + st
                if trem:
                    for k in range(int(d / trem)): s.n(key, t + k * trem, trem * .9, p + tr, v - (10 if k % 2 else 0))
                else: s.n(key, t, d * leg, p + tr, v + (6 if st % 8 == 0 else 0))
    def under(s, key, b0, rows, ch, v=74, trem=0):                      # a second voice, on the nearest note of the chord below
        for i, row in enumerate(rows):
            for st, d, p in row:
                C = ch[i]; r, iv = C[min(len(C) - 1, st * len(C) // s.bar)]; T = {(r + q) % 12 for q in iv}; q = next((x for x in range(p - 3, p - 10, -1) if x % 12 in T), p - 12); t = (b0 + i) * s.bar + st
                if trem:
                    for k in range(int(d / trem)): s.n(key, t + k * trem, trem * .9, q, v)
                else: s.n(key, t, d * .92, q, v)
    def comp(s, key, b0, ch, pat, lo=52, v=70, d=2, top=3, roll=0):     # chords on the x of a pattern, close together, and moving as little as they can
        last = None
        for i, C in enumerate(ch):
            for st in range(s.bar):
                m = pat[st % len(pat)]
                if m == '.': continue
                r, iv = C[min(len(C) - 1, st * len(C) // s.bar)]; best = None
                for inv in range(len(iv)):
                    q = sorted(((r + x) % 12) for x in iv)[-top - (len(iv) > 3):]; w = sorted(q[inv % len(q):] + [x + 12 for x in q[:inv % len(q)]]); base = 12 * ((lo - w[0]) // 12 + (1 if (lo - w[0]) % 12 else 0)); w = [x + base for x in w]; g = abs(sum(w) / len(w) - (last or lo + 5))
                    if best is None or g < best[0]: best = (g, w)
                last = sum(best[1]) / len(best[1])
                for k, p in enumerate(best[1]): s.n(key, (b0 + i) * s.bar + st + k * roll, d * (1.6 if m == 'X' else 1), p, v + (12 if m == 'X' else 0))
    def low(s, key, b0, ch, pat, lo=33, v=96, d=1.8):                    # the bass: 1 root, 5 fifth, 8 octave, 3 third, 7 the note before the next root
        for i, C in enumerate(ch):
            for st in range(s.bar):
                m = pat[st % len(pat)]
                if m == '.': continue
                r, iv = C[min(len(C) - 1, st * len(C) // s.bar)]; root = lo + (r - lo) % 12; nx = ch[(i + 1) % len(ch)][0][0]; nr = lo + (nx - lo) % 12; p = {'1': root, '5': root + (iv[2] if len(iv) > 2 and iv[2] < 9 else 7) - (12 if root + 7 > lo + 14 else 0), '8': root + 12, '3': root + (iv[1] if iv[1] < 6 else 4), '7': nr - 1 if nr > lo else nr + 1, '6': root + 9}[m]; s.n(key, (b0 + i) * s.bar + st, d, p, v)
    def walk(s, key, b0, ch, lo=33, v=92):
        p = None
        for i, C in enumerate(ch):
            nq = s.bar // 4
            for q in range(nq):
                r, iv = C[min(len(C) - 1, q * len(C) // nq)]; nr = ch[(i + 1) % len(ch)][0][0]; root = lo + (r - lo) % 12
                if q == 0: p = root
                elif q == nq - 1: t = lo + (nr - lo) % 12; p = t + s.r.choice([-1, 1]) if t > lo else t + 1
                else: T = [root + x for x in iv if x < 12] + [root + 12]; T = [x for x in T if x != p and abs(x - p) < 10] or T; p = s.r.choice(T)
                s.n(key, (b0 + i) * s.bar + q * 4, 3.7, p, v)
    def drum(s, b0, nb, P, v=88):
        for b in range(nb):
            for k, pat in P.items():
                for st in range(s.bar):
                    m = pat[(b * s.bar + st) % len(pat)]
                    if m != '.': s.n('dr', (b0 + b) * s.bar + st, .8, k, v + {'X': 18, 'x': 0, 'o': -14, 'g': -38}[m], .003)
    def fill(s, b, kind=0):
        o = b * s.bar + s.bar - (8 if kind != 2 else 4)
        for i, (k, vv) in enumerate({0: [(38, 90), (38, 70), (48, 96), (48, 84), (45, 100), (45, 88), (41, 106), (38, 112)], 1: [(38, 60), (38, 70), (38, 80), (38, 88), (38, 94), (38, 100), (38, 108), (38, 116)], 2: [(38, 90), (38, 104), (38, 112), (49, 100)]}[kind]): s.n('dr', o + i, .8, k, vv, .003)
    def crash(s, b, k=49, v=92): s.n('dr', b * s.bar, 2, k, v)
    def midi(s, path):
        E = sorted(s.ev, key=lambda e: (e[0], e[1])); tpq = 960; us = 500000; out = bytearray(b'\x00\xff\x51\x03' + us.to_bytes(3, 'big')); last = 0
        def vl(n):
            b = [n & 127]; n >>= 7
            while n: b.append((n & 127) | 128); n >>= 7
            return bytes(reversed(b))
        for t, _, d in E: k = int(round(t * 1920)); out += vl(k - last) + d; last = k
        out += vl(1920) + b'\xff\x2f\x00'; open(path, 'wb').write(b'MThd' + struct.pack('>IHHH', 6, 0, 1, tpq) + b'MTrk' + struct.pack('>I', len(out)) + bytes(out))

def check(name, rows, ch, bar):                                         # long notes that rub against their chord are nearly always slips of the pen
    for i, row in enumerate(rows):
        for st, d, p in row:
            r, iv = ch[i][min(len(ch[i]) - 1, st * len(ch[i]) // bar)]; T = {(r + q) % 12 for q in iv}
            if d >= 4 and st % 8 == 0 and p % 12 not in T and any((p + e) % 12 in T for e in (-1,)): print(f'   {name} bar {i + 1} step {st}: {p % 12} over {r} {iv}')

FORM = [('I', 4), ('A', 8), ('A', 8), ('B', 8), ('A', 8), ('K', 4), ('B', 8), ('A', 8)]
def build(name, bpm, A, Ac, B, Bc, setup, play, bar=16, swing=0, swing8=False, form=FORM, seed=1):
    s = Song(name, bpm, bar, swing, seed); s.swing8 = swing8; a, b, ac, bc = line(A, bar, name + ' A'), line(B, bar, name + ' B'), bars(Ac), bars(Bc); check(name + ' A', a, ac, bar); check(name + ' B', b, bc, bar); setup(s); at = 0; seen = {}
    for k, nb in form: seen[k] = seen.get(k, 0) + 1; play(s, k, seen[k], at, nb, b if k == 'B' else a, (bc if k == 'B' else ac)[:nb]); at += nb
    s.total = at * bar * s.step; return s

T = {}
def tune(f): T[f.__name__] = f; return f

@tune
def b13arcade():                                                         # a pinball table
    def setup(s): s.inst('ld', 81, 92, 60, 40, 20); s.inst('l2', 80, 70, 84, 40, 20); s.inst('ar', 80, 52, 30, 30, 10); s.inst('bs', 38, 100, 64, 10); s.inst('gt', 30, 62, 100, 30); s.inst('pd', 90, 52, 64, 60); s.inst('dr', 0, 104, 64, 20, drums=True)
    def play(s, k, n, b, nb, m, ch):
        s.low('bs', b, ch, '1.1.8.1.1.1.8.7.', 33, 100, 1.5); s.comp('ar', b, ch, 'x.x.x.x.x.x.x.x.' if k == 'K' else 'xxxxxxxxxxxxxxxx', 64, 46, .8, 1 + n % 2); s.drum(b, nb, {36: 'X...X...X...X...', 38: '....X.......X...', 42: 'x.o.x.o.x.o.x.o.', 46: '..............x.'} if k != 'I' else {36: 'X...X...X...X...', 42: 'o.o.o.o.o.o.o.o.'})
        if k in 'AB': s.mel('ld', b, m, 100); s.comp('gt', b, ch, 'X.......X.....x.' if k == 'B' else 'x..x..x...x.x...', 45, 66, 2, 2); s.crash(b)
        if k == 'B' or n > 1 and k == 'A': s.under('l2', b, m, ch, 74)
        if k == 'K': s.comp('pd', b, ch, 'X...............', 57, 70, 12); s.mel('l2', b, m[:nb], 84, 12)
        s.fill(b + nb - 1, 1 if k == 'K' else 0)
    return build('b13arcade', 158, 'A4:2 E4:2 A4:2 C5:2 B4:2 A4:2 B4:2 C5:2 | A4:4 F4:2 A4:2 C5:6 A4:2 | G4:2 E4:2 G4:2 C5:2 B4:2 C5:2 D5:2 E5:2 | D5:6 B4:2 G4:4 -:4 | A4:2 E4:2 A4:2 C5:2 E5:2 D5:2 C5:2 B4:2 | C5:4 A4:2 C5:2 F5:6 E5:2 | D5:2 B4:2 D5:2 G5:2 F5:2 E5:2 D5:2 B4:2 | A4:8 E5:4 A5:4', 'Am | F | C | G | Am | F | G | Am',
        'C5:6 D5:2 E5:4 F5:4 | D5:6 E5:2 F5:4 G5:4 | E5:6 D5:2 B4:4 G4:4 | A4:12 -:4 | C5:6 D5:2 E5:4 F5:4 | G5:6 F5:2 D5:4 B4:4 | C#5:4 E5:4 A5:8 | -:4 E5:4 C#5:4 A4:4', 'F | G | Em | Am | F | G | A | A', setup, play)

@tune
def b13baroque():                                                        # chess, contracts and libraries. The bassoon has eaten something
    def setup(s): s.inst('hp', 6, 104, 58, 50); s.inst('h2', 6, 74, 84, 50); s.inst('bn', 70, 104, 48, 40); s.inst('pz', 45, 96, 78, 50); s.inst('st', 48, 58, 64, 70); s.inst('dr', 0, 74, 64, 60, drums=True)
    def play(s, k, n, b, nb, m, ch):
        s.low('bn', b, ch, '1...5...1...3.7.' if k == 'B' else '1...5...8...5...', 38, 98, 1.6); s.comp('pz', b, ch, '....x.......x...' if k != 'B' else '..x...x...x...x.', 60, 70, 1)
        if k in 'AB': s.mel('hp', b, m, 100, 0, .8)
        if k == 'A' and n == 2 or k == 'B' and n == 2: s.under('h2', b, m, ch, 84); s.comp('st', b, ch, 'X.......X.......', 55, 60, 7)
        if k in 'IK':
            for i in range(nb):
                r, iv = ch[i][0]
                for j in range(16): p = 60 + (r + iv[[0, 1, 2, 1][j % 4]]) % 12 + (12 if j % 8 > 3 else 0); s.n('hp', (b + i) * 16 + j, .8, p, 78 + (14 if j % 4 == 0 else 0))
            s.n('bn', (b + nb) * 16 - 6, 5, 34, 112); s.bend('bn', (b + nb) * 16 - 6, 5, 0, -1.8)
        if k == 'A' and n == 3: s.n('bn', (b + 7) * 16 + 12, 3.4, 31, 116); s.bend('bn', (b + 7) * 16 + 12, 3.4, .6, -1.9)
        s.drum(b, nb, {54: '....o.......o...', 75: '................' if k != 'B' else 'x..x..x.....x...'}, 70)
    return build('b13baroque', 116, 'G5:2 F#5:2 G5:4 D5:4 Bb4:4 | A4:2 Bb4:2 C5:2 A4:2 F#4:4 D4:4 | G4:2 A4:2 Bb4:2 C5:2 D5:4 G5:4 | F#5:6 G5:1 A5:1 D5:8 | G5:2 D5:2 Bb4:2 D5:2 G5:4 Bb5:4 | G5:2 F5:2 Eb5:2 D5:2 C5:4 Eb5:4 | D5:2 C5:2 Bb4:2 A4:2 F#4:4 A4:4 | G4:12 -:4', 'Gm | D7 | Gm | D7 | Gm | Cm | D7 | Gm',
        'Eb5:2 D5:2 Eb5:2 G5:2 C5:4 Eb5:4 | C5:2 Bb4:2 C5:2 F5:2 A4:4 C5:4 | D5:2 C5:2 D5:2 F5:2 Bb4:4 D5:4 | Bb4:2 A4:2 Bb4:2 Eb5:2 G4:4 Bb4:4 | C5:2 Bb4:2 C5:2 Eb5:2 A4:4 C5:4 | A4:2 G4:2 A4:2 D5:2 F#4:4 A4:4 | Bb4:2 A4:2 G4:2 A4:2 Bb4:2 C5:2 D5:2 E5:2 | F#5:4 D5:4 G5:8', 'Cm | F | Bb | Eb | Am7b5 | D7 | Gm | D7 Gm', setup, play)

@tune
def b13lounge():                                                         # everybody's shirt is open
    def setup(s): s.inst('vb', 11, 104, 74, 60, 20); s.inst('fl', 73, 78, 46, 60); s.inst('oo', 53, 66, 84, 70); s.inst('gt', 24, 88, 40, 36); s.inst('ep', 4, 60, 92, 40, 30); s.inst('bs', 32, 112, 64, 14); s.inst('dr', 0, 84, 64, 30, drums=True)
    def play(s, k, n, b, nb, m, ch):
        s.low('bs', b, ch, '1.....5.5.....8.' if k != 'B' else '1.....5.1.....7.', 31, 98, 4); s.comp('gt', b, ch, 'x..x..x...x..x..', 52, 66, 1.6); s.drum(b, nb, {36: 'x.....x.x.....x.', 37: 'x..x..x...x..x..', 70: 'xoxoxoxoxoxoxoxo', 42: '..x...x...x...x.'}, 72)
        if k == 'A': s.mel('vb', b, m, 98)
        if k == 'A' and n == 2: s.mel('oo', b, m, 82, 0)
        if k == 'B': s.mel('fl', b, m, 96); s.under('oo', b, m, ch, 70); s.comp('ep', b, ch, 'X.......x.......', 57, 56, 6)
        if k == 'A' and n == 3: s.under('vb', b, m, ch, 80)
        if k in 'IK': s.comp('ep', b, ch, 'X.....x.........', 57, 62, 6); s.comp('vb', b, ch, '..........x..x..', 69, 66, 2)
        if k == 'K': s.mel('fl', b, [[(8, 1, 77), (9, 1, 79), (10, 1, 81), (11, 5, 84)] if i % 2 else [] for i in range(nb)], 86)
        s.fill(b + nb - 1, 2) if k in 'BK' else None
    return build('b13lounge', 128, 'A4:3 C5:3 E5:4 D5:2 C5:4 | A4:6 F4:2 A4:8 | Bb4:3 D5:3 F5:4 E5:2 D5:4 | E5:6 D5:2 Bb4:8 | E5:3 D5:3 C5:4 B4:2 C5:4 | Eb5:6 D5:2 C5:4 A4:4 | Bb4:3 A4:3 G4:4 Bb4:2 D5:4 | Bb4:12 -:4', 'Fmaj7 | Dm7 | Gm7 | C9 | Am7 | D7b9 | Gm7 | C9',
        'D5:6 F5:2 A5:4 F5:4 | Db5:6 F5:2 G5:4 F5:4 | E5:6 C5:2 A4:4 C5:4 | D5:6 C5:2 A4:8 | Bb4:3 D5:3 G5:4 F5:2 D5:4 | E5:6 D5:2 Bb4:4 G4:4 | A4:12 C5:4 | E5:12 -:4', 'Bbmaj7 | Bbm6 | Am7 | D7 | Gm7 | C9 | Fmaj7 | Fmaj7', setup, play)

@tune
def b13noir():                                                           # it was raining. It is always raining
    def setup(s): s.inst('tp', 59, 104, 58, 70); s.inst('sx', 65, 86, 78, 60); s.inst('pn', 0, 78, 44, 40); s.inst('st', 44, 58, 70, 70); s.inst('bs', 32, 116, 64, 16); s.inst('vb', 11, 70, 92, 66); s.inst('dr', 40, 92, 64, 40, drums=True)
    def play(s, k, n, b, nb, m, ch):
        s.walk('bs', b, ch, 31, 96); s.drum(b, nb, {51: 'x...x.o.x...x.o.', 44: '....x.......x...', 38: '....g.......g...', 36: 'g.......g.......'}, 74); s.comp('pn', b, ch, '......x.........' if n % 2 else '..x.......x.....', 53, 58, 3)
        if k == 'A': s.mel('tp', b, m, 100)
        if k == 'A' and n > 1: s.comp('vb', b, ch, '............x...', 65, 58, 4, 3, .5)
        if k == 'B': s.mel('sx', b, m, 98); s.comp('st', b, ch, 'X...............', 55, 58, 15)
        if k in 'IK':
            s.comp('vb', b, ch, 'x...............', 62, 62, 10, 3, .6)
            if k == 'K': s.mel('pn', b, [[(2, 2, 72), (4, 2, 75), (6, 2, 78), (8, 2, 79), (10, 4, 75)], [(4, 2, 78), (6, 2, 77), (8, 6, 75)], [(2, 2, 72), (4, 2, 68), (6, 2, 72), (8, 6, 77)], [(4, 2, 75), (6, 2, 74), (8, 6, 72)]], 78)
    return build('b13noir', 92, '-:4 G4:2 C5:2 Eb5:6 D5:2 | C5:4 G4:4 Gb4:2 F4:2 Eb4:4 | -:4 F4:2 Ab4:2 C5:6 Bb4:2 | G4:12 -:4 | -:4 Eb5:2 C5:2 Ab4:4 Gb4:4 | F4:2 G4:2 B4:2 D5:2 F5:4 D5:4 | Eb5:2 D5:2 C5:8 -:4 | -:8 G4:4 B4:4', 'Cm6 | Cm6 | Fm7 | Cm6 | Ab7 | G7 | Cm6 | G7',
        'Ab4:2 C5:2 Eb5:4 F5:6 Eb5:2 | D5:4 Bb4:4 Ab4:8 | G4:2 Bb4:2 D5:4 G5:6 Eb5:2 | C5:4 G4:4 Eb4:8 | D4:2 F4:2 Ab4:4 C5:6 Bb4:2 | Ab4:4 B4:4 D5:4 F5:4 | Eb5:12 C5:4 | -:16', 'Fm7 | Bb7 | Ebmaj7 | Abmaj7 | Dm7b5 | G7b9 | Cm6 | Cm6', setup, play, swing=.62, swing8=True)

@tune
def b13organ():                                                          # a merry-go-round nobody has switched on
    def setup(s): s.inst('og', 19, 84, 58, 70); s.inst('o2', 16, 78, 76, 50, 40); s.inst('tb', 58, 104, 64, 30); s.inst('gl', 9, 78, 90, 60); s.inst('ac', 21, 74, 40, 40); s.inst('ch', 52, 60, 64, 80); s.inst('be', 14, 84, 64, 70); s.inst('dr', 0, 88, 64, 40, drums=True)
    def play(s, k, n, b, nb, m, ch):
        s.low('tb', b, ch, '1...........5...........' if k != 'B' else '1.......5...', 33, 100, 3); s.comp('ac', b, ch, '....x...x...', 57, 70, 1.6); s.drum(b, nb, {36: 'X...........', 37: '....o...o...', 53: '........o...' if n % 2 else '............'}, 78)
        if k == 'A': s.mel('o2', b, m, 100); (s.mel('gl', b, m, 80, 12, .6) if n > 1 else None)
        if k == 'B': s.mel('og', b, m, 96); s.under('og', b, m, ch, 76); s.comp('ch', b, ch, 'X...........', 53, 66, 11)
        if k in 'IK':
            for i in range(nb): s.n('be', (b + i) * 12, 10, 62 if i % 2 == 0 else 57, 92)
            s.mel('gl', b, [[(j * 2, 2, p) for j, p in enumerate(q)] for q in ([86, 89, 93, 89, 86, 81], [85, 88, 93, 88, 85, 81], [86, 89, 93, 98, 93, 89], [97, 93, 88, 85, 81, 76])][:nb], 72)
        if k in 'BK': s.crash(b, 49, 70)
    return build('b13organ', 176, 'D5:4 F5:2 E5:2 D5:4 | A4:8 D5:4 | E5:4 G5:2 F5:2 E5:4 | C#5:8 A4:4 | Bb4:4 D5:4 G5:4 | F5:4 E5:4 D5:4 | C#5:4 E5:4 A4:4 | D5:8 -:4', 'Dm | Dm | A7 | A7 | Gm | Dm | A7 | Dm',
        'F5:4 A5:4 C6:4 | G5:8 E5:4 | D5:4 F5:4 Bb5:4 | A5:8 -:4 | F5:2 G5:2 A5:4 C6:4 | C6:4 Bb5:4 G5:4 | F5:4 E5:4 C#5:4 | D5:8 -:4', 'F | C | Bb | A7 | F | C7 | A7 | Dm', setup, play, bar=12, form=FORM[:4] + [('B', 8), ('A', 8), ('K', 4), ('B', 8), ('A', 8), ('A', 8)])

@tune
def b13doom():                                                           # one level, and it has seven chins
    def setup(s): s.inst('g1', 30, 92, 24, 30); s.inst('g2', 30, 92, 104, 30); s.inst('bs', 34, 100, 64, 10); s.inst('ch', 52, 96, 64, 80); s.inst('hn', 61, 92, 70, 60); s.inst('hit', 55, 84, 64, 60); s.inst('tm', 47, 110, 64, 60); s.inst('dr', 16, 108, 64, 30, drums=True)
    def play(s, k, n, b, nb, m, ch):
        R = 'x.xxx.x.x.xxx.xx'
        for i, C in enumerate(ch):
            for st in range(16):
                if R[st] == 'x': r = C[min(len(C) - 1, st * len(C) // 16)][0]; p = 40 + (r - 4) % 12; [s.n(g, (b + i) * 16 + st, 3 if st in (0, 6) else .8, p + q, 96) for g in ('g1', 'g2') for q in (0, 7)]
        s.low('bs', b, ch, '1.111.1.1.111.11', 28, 100, 1); s.drum(b, nb, {36: 'X.x...x.X.x...xx', 38: '....X.......X...', 49: 'x...............' if k == 'B' else '................', 51: 'x.x.x.x.x.x.x.x.'} if k != 'I' else {36: 'X.......X.....x.', 49: 'x...............'})
        if k == 'A': s.mel('ch', b, m, 104); (s.mel('hn', b, m, 90, -12) if n > 1 else None)
        if k == 'B': s.mel('hn', b, m, 104); s.under('ch', b, m, ch, 92); s.comp('hit', b, ch, 'X.........x.....', 52, 84, 2)
        if k in 'IK':
            for i in range(nb): [s.n('tm', (b + i) * 16 + st, 3, 40 if st < 10 else 41, 100 + st) for st in (0, 3, 6, 10, 12, 14)]
            s.comp('hit', b, ch, 'X...............', 52, 100, 3)
        s.fill(b + nb - 1)
    return build('b13doom', 104, 'E4:8 F4:8 | G4:12 F4:4 | E4:8 B3:8 | Bb3:12 -:4 | E4:8 G4:8 | A4:12 G4:4 | F4:8 A4:8 | B4:12 -:4', 'E5 | E5 | E5 | Bb5 | E5 | A5 | F5 | B5', 'A4:8 C5:8 | B4:12 A4:4 | G4:8 F#4:8 | B4:12 -:4 | C5:8 E5:8 | D5:12 C5:4 | B4:8 A4:4 F#4:4 | E4:12 -:4', 'Am | Em | C | B | Am | G | B | Em', setup, play)

@tune
def b13hoedown():                                                        # cows, snakes and shovels
    def setup(s): s.inst('fd', 110, 100, 56, 40); s.inst('bj', 105, 90, 90, 24); s.inst('gt', 25, 78, 36, 24); s.inst('bs', 32, 116, 64, 10); s.inst('hm', 22, 82, 76, 40); s.inst('f2', 110, 70, 40, 40); s.inst('dr', 40, 96, 64, 20, drums=True)
    def play(s, k, n, b, nb, m, ch):
        s.low('bs', b, ch, '1...5...1...5.7.' if k != 'B' else '1...5...1.3.5.7.', 31, 104, 2.4); s.comp('gt', b, ch, '..x...x...x...x.', 55, 74, .9); s.drum(b, nb, {36: 'x.......x.......', 38: 'gogXgogXgogXgogX', 39: '....x.......x...' if k == 'K' else '................'}, 78)
        for i, C in enumerate(ch):
            r, iv = C[0]; ro = [0, 1, 2, 4, 0, 1, 2, 3, 0, 1, 2, 4, 1, 2, 3, 2]; T5 = sorted(60 + (r + q) % 12 + o for q in iv[:3] for o in (0, 12))
            for j in range(16): s.n('bj', (b + i) * 16 + j, .9, T5[ro[(j + i * 3) % 16]], 60 + (18 if j % 4 == 0 else 0) if k in 'AB' else 84)
        if k == 'A': s.mel('fd', b, m, 100, 0, .86); (s.under('f2', b, m, ch, 80) if n > 1 else None)
        if k == 'B': s.mel('hm' if n % 2 else 'fd', b, m, 100); (s.under('f2', b, m, ch, 78) if n > 1 else None)
        s.fill(b + nb - 1, 1 if k == 'K' else 2)
    return build('b13hoedown', 140, 'D5:2 G4:2 B4:2 D5:2 E5:2 D5:2 B4:2 G4:2 | A4:2 B4:2 D5:2 B4:2 A4:2 G4:2 E4:4 | C5:2 E5:2 G5:2 E5:2 C5:2 E5:2 G5:2 E5:2 | D5:2 B4:2 G4:2 B4:2 D5:8 | G5:2 F#5:2 E5:2 D5:2 B4:2 D5:2 E5:2 D5:2 | B4:2 A4:2 G4:2 E4:2 D4:2 E4:2 G4:4 | A4:2 B4:2 A4:2 F#4:2 D4:2 F#4:2 A4:2 C5:2 | B4:2 G4:2 G4:2 A4:2 G4:8', 'G | G | C | G | G | G | D7 | G',
        'E5:4 G5:2 E5:2 B4:4 E5:4 | C5:2 D5:2 E5:4 G5:4 E5:4 | D5:4 B4:2 D5:2 G5:4 B5:4 | A5:6 G5:2 F#5:4 D5:4 | E5:4 G5:2 E5:2 B4:4 E5:4 | C5:2 D5:2 E5:4 C5:2 B4:2 A4:4 | F#4:2 A4:2 D5:2 F#5:2 A5:2 F#5:2 D5:2 C5:2 | B4:4 D5:4 G5:8', 'Em | C | G | D | Em | C | D7 | G', setup, play)

@tune
def b13chip():                                                           # an operating system
    def setup(s): s.inst('l1', 80, 84, 56, 20); s.inst('l2', 80, 58, 90, 20); s.inst('ar', 80, 44, 36, 14); s.inst('bs', 39, 96, 64, 4); s.inst('bl', 98, 60, 80, 50); s.inst('dr', 25, 100, 64, 8, drums=True)
    def play(s, k, n, b, nb, m, ch):
        s.low('bs', b, ch, '1.1.8.1.1.8.1.8.' if k != 'B' else '1..1..1.5..5..8.', 36, 98, 1.1); s.drum(b, nb, {36: 'X.....x.X.x.....', 38: '....X.......X...', 42: 'x.xxx.x.x.xxx.x.', 46: '..............x.'} if k != 'I' else {42: 'x.x.x.x.x.x.x.x.', 36: 'X.......X.......'}, 84)
        for i, C in enumerate(ch):
            for j in range(16): r, iv = C[min(len(C) - 1, j * len(C) // 16)]; s.n('ar', (b + i) * 16 + j, .7, 60 + (r + iv[j % len(iv)]) % 12 + (12 if (j // len(iv)) % 2 else 0), 60)
        if k in 'AB': s.mel('l1', b, m, 96, 0, .8)
        if k == 'B' or n > 1 and k == 'A': s.under('l2', b, m, ch, 78)
        if k == 'K': s.mel('l2', b, m[:nb], 84, 12, .5); s.comp('bl', b, ch, 'X...............', 72, 70, 8)
        s.fill(b + nb - 1, 1 if k == 'K' else 2)
    return build('b13chip', 148, 'G4:2 C5:2 E5:2 C5:2 G5:4 E5:4 | A4:2 C5:2 E5:2 C5:2 A5:4 E5:4 | F5:2 E5:2 F5:2 A5:2 C6:4 A5:4 | G5:2 F5:2 D5:2 B4:2 G4:8 | G4:2 C5:2 E5:2 C5:2 G5:4 E5:4 | A4:2 C5:2 E5:2 C5:2 A5:4 C6:4 | C6:2 A5:2 F5:2 A5:2 D5:2 F5:2 B4:2 D5:2 | C5:4 G5:4 C6:8', 'C | Am | F | G | C | Am | F G | C',
        'Eb5:2 Ab5:2 C6:4 Bb5:2 Ab5:2 Eb5:4 | F5:2 Bb5:2 D6:4 C6:2 Bb5:2 F5:4 | E5:2 G5:2 C6:4 B5:2 G5:2 E5:4 | G5:12 -:4 | Eb5:2 Ab5:2 C6:4 Eb6:2 C6:2 Ab5:4 | D6:2 Bb5:2 F5:4 D5:2 F5:2 Bb5:4 | B5:4 G5:4 D5:4 B4:4 | G4:2 A4:2 B4:2 C5:2 D5:2 E5:2 F5:2 G5:2', 'Ab | Bb | C | C | Ab | Bb | G | G7', setup, play)

@tune
def b13muzak():                                                          # your call is important to us
    def setup(s): s.inst('gt', 24, 96, 56, 50); s.inst('fl', 73, 84, 78, 60); s.inst('ep', 4, 84, 44, 40, 40); s.inst('pd', 89, 56, 64, 70); s.inst('bs', 33, 100, 64, 10); s.inst('gl', 9, 60, 92, 60); s.inst('dr', 0, 76, 64, 30, drums=True)
    def play(s, k, n, b, nb, m, ch):
        s.low('bs', b, ch, '1.....1.5.....7.', 33, 92, 3); s.comp('ep', b, ch, 'x.....x...x.....', 57, 66, 3); s.comp('pd', b, ch, 'X...............', 55, 54, 15); s.drum(b, nb, {36: 'x.......x.x.....', 37: '....x.......x...', 42: 'x.o.x.o.x.o.x.o.'}, 70)
        if k == 'A': s.mel('gt' if n % 2 else 'fl', b, m, 96); (s.under('gt', b, m, ch, 72) if n == 2 else None)
        if k == 'B': s.mel('fl', b, m, 92, 12); s.mel('gt', b, m, 74)
        if k in 'IK': s.mel('gl', b, [[(0, 4, 86), (4, 4, 90), (8, 4, 93), (12, 4, 90)], [(0, 4, 86), (4, 4, 90), (8, 8, 95)], [(0, 4, 88), (4, 4, 91), (8, 4, 95), (12, 4, 91)], [(0, 4, 85), (4, 4, 88), (8, 8, 93)]][:nb], 72)
    return build('b13muzak', 108, 'F#5:4 A5:2 F#5:2 E5:4 D5:4 | D5:2 C#5:2 D5:2 F#5:2 B4:8 | G5:4 B5:2 G5:2 F#5:4 E5:4 | E5:2 D5:2 E5:2 G5:2 C#5:8 | A5:4 C#6:2 A5:2 E5:4 C#5:4 | D#5:2 F#5:2 A5:4 F#5:4 D#5:4 | G5:4 E5:2 G5:2 B5:4 G5:4 | G5:12 -:4', 'Dmaj7 | Bm7 | Em7 | A9 | F#m7 | B7 | Em7 | A9',
        'B4:4 D5:4 F#5:4 D5:4 | Bb4:4 D5:4 E5:4 D5:4 | A4:4 C#5:4 E5:4 C#5:4 | D5:12 C#5:2 B4:2 | G5:4 F#5:2 E5:2 D5:4 B4:4 | C#5:4 B4:2 A4:2 G4:4 E4:4 | F#4:12 A4:4 | C#5:12 -:4', 'Gmaj7 | Gm6 | F#m7 | Bm7 | Em7 | A9 | Dmaj7 | A9', setup, play, swing=.16)

@tune
def b13disco():                                                          # lasers, abs and a deposit you will not get back
    def setup(s): s.inst('st', 48, 88, 70, 60); s.inst('br', 61, 84, 50, 40); s.inst('gt', 28, 84, 30, 24); s.inst('cl', 7, 78, 96, 24); s.inst('bs', 33, 114, 64, 8); s.inst('pn', 0, 74, 44, 40); s.inst('s2', 48, 60, 90, 60); s.inst('dr', 8, 106, 64, 20, drums=True)
    def play(s, k, n, b, nb, m, ch):
        s.low('bs', b, ch, '1.8.1.8.1.8.1.87' if k != 'K' else '1..1..8.1..1.8.7', 28, 104, 1.1); s.comp('gt', b, ch, '..x..xx...x..xx.', 57, 72, .6, 2); s.drum(b, nb, {36: 'X...X...X...X...', 38: '....X.......X...', 46: '..x...x...x...x.', 42: 'x...x...x...x...', 39: '....x.......x...' if k != 'A' else '................', 54: 'o.o.o.o.o.o.o.o.'}, 86); s.comp('cl', b, ch, 'x..x....x..x..x.', 52, 62, .7, 2)
        if k == 'A': s.mel('st', b, m, 98); s.comp('br', b, ch, '..........x..x..' if n % 2 else 'x.........x..x..', 60, 80, 1)
        if k == 'A' and n > 1: s.mel('s2', b, m, 80, -12)
        if k == 'B': s.mel('br', b, m, 98); s.comp('st', b, ch, 'X...............', 62, 62, 15); s.under('s2', b, m, ch, 78)
        if k in 'IK': s.comp('pn', b, ch, 'x..x..x.x..x..x.', 62, 74, 1.2)
        if k in 'AB': s.crash(b)
        s.fill(b + nb - 1, 0 if k in 'BK' else 2)
    return build('b13disco', 120, 'E5:4 G5:2 A5:2 B5:4 A5:2 G5:2 | E5:6 D5:2 B4:8 | C5:4 E5:2 G5:2 A5:4 G5:2 E5:2 | D#5:6 F#5:2 B4:8 | E5:4 G5:2 A5:2 B5:4 D6:4 | B5:2 A5:2 G5:2 E5:2 G5:8 | A5:4 G5:2 E5:2 C5:4 E5:4 | F#5:4 D#5:4 B4:8', 'Em7 | Em7 | Am7 | B7 | Em7 | Em7 | Am7 | B7',
        'G5:6 E5:2 C5:4 E5:4 | F#5:6 D5:2 A4:4 D5:4 | F#5:6 D5:2 B4:4 D5:4 | E5:12 -:4 | G5:6 E5:2 C5:4 E5:4 | A5:6 F#5:2 D5:4 F#5:4 | B5:4 A5:4 F#5:4 D#5:4 | B4:2 C#5:2 D#5:2 E5:2 F#5:2 G5:2 A5:2 B5:2', 'Cmaj7 | D | Bm7 | Em7 | Cmaj7 | D | B7 | B7', setup, play)

@tune
def b13honky():                                                          # somebody is being chased
    def setup(s): s.inst('pn', 3, 110, 58, 40); s.inst('lh', 3, 92, 50, 40); s.inst('tb', 58, 96, 64, 24); s.inst('cn', 71, 84, 86, 40); s.inst('bj', 105, 66, 30, 24); s.inst('xy', 13, 84, 96, 40); s.inst('dr', 0, 88, 64, 24, drums=True)
    def play(s, k, n, b, nb, m, ch):
        s.low('tb', b, ch, '1...5...1...5...' if k != 'B' else '1...5...3...5...', 33, 100, 1.8); s.comp('lh', b, ch, '..x...x...x...x.', 55, 74, 1); s.drum(b, nb, {36: 'x...x...x...x...', 38: '..o...o...o..oo.', 56: '............x...' if k == 'K' else '................', 76: 'x..x..x...x.x...' if k == 'B' else '................'}, 76)
        if k == 'A': s.mel('pn', b, m, 104, 0, .8); (s.mel('xy', b, m, 82, 0, .5) if n > 1 else None); (s.under('pn', b, m, ch, 78) if n > 2 else None)
        if k == 'B': s.mel('cn', b, m, 100); s.under('pn', b, m, ch, 82); s.comp('bj', b, ch, 'x.xxx.xxx.xxx.xx', 60, 58, .7, 2)
        if k in 'IK':
            for i, C in enumerate(ch):
                r, iv = C[0]; U = sorted(72 + (r + q) % 12 for q in iv[:3])
                for j in range(8): s.n('pn', (b + i) * 16 + j * 2, 1.4, U[(j + i) % 3] + (12 if j % 4 == 3 else 0), 88)
            s.fill(b + nb - 1, 1)
    return build('b13honky', 112, 'E5:1 G5:2 E5:1 C6:2 G5:2 A5:1 G5:2 E5:1 C5:4 | D5:1 F5:2 D5:1 B5:2 F5:2 G5:1 F5:2 D5:1 B4:4 | E5:1 G5:2 E5:1 C6:2 G5:2 A5:1 C6:2 A5:1 G5:4 | Bb5:1 G5:2 E5:1 C5:2 E5:2 G5:1 Bb5:2 G5:1 E5:4 | A5:1 C6:2 A5:1 F5:2 A5:2 C6:1 A5:2 F5:1 C5:4 | G5:1 E5:2 G5:1 C6:2 G5:2 E5:1 G5:2 E5:1 C5:4 | F#5:1 A5:2 F#5:1 D5:2 F#5:2 A5:1 C6:2 A5:1 F#5:4 | G5:2 F5:2 D5:2 B4:2 G4:4 B4:4', 'C | G7 | C | C7 | F | C | D7 | G7',
        'A4:2 C5:2 E5:2 A5:2 G#5:1 A5:2 E5:1 C5:4 | B4:2 D5:2 E5:2 G#5:2 B5:1 G#5:2 E5:1 D5:4 | C5:2 E5:2 A5:2 C6:2 B5:1 A5:2 E5:1 C5:4 | B4:2 E5:2 G#5:2 B5:2 E5:8 | F5:2 A5:2 C6:2 A5:2 F5:1 A5:2 F5:1 D5:4 | E5:2 G5:2 C6:2 G5:2 E5:1 G5:2 E5:1 C5:4 | D5:2 F5:2 G5:2 B5:2 D6:1 B5:2 G5:1 F5:4 | E5:2 C5:2 G4:2 B4:2 C5:8', 'Am | E7 | Am | E7 | F | C | G7 | C', setup, play)

@tune
def b13surf():                                                           # sand in places sand should not be
    def setup(s): s.inst('g1', 27, 108, 58, 90, 20); s.inst('g2', 27, 78, 88, 80, 20); s.inst('rh', 25, 70, 34, 50); s.inst('og', 17, 66, 76, 40); s.inst('bs', 34, 112, 64, 14); s.inst('dr', 0, 104, 64, 34, drums=True)
    def play(s, k, n, b, nb, m, ch):
        s.low('bs', b, ch, '1.1.1.1.1.1.5.7.', 28, 104, 1.6); s.comp('rh', b, ch, 'x.x.x.x.x.x.x.x.', 52, 66, 1.2); s.drum(b, nb, {36: 'X...X.X.X...X.X.', 38: '..X.X.....X.X...' if k != 'I' else '................', 51: 'x.x.x.x.x.x.x.x.', 45: 'X.X.X.X.X.X.X.X.' if k == 'K' else '................'}, 86)
        if k == 'A': s.mel('g1', b, m, 104, 0, .9, 1); (s.under('g2', b, m, ch, 82, 1) if n > 1 else None)
        if k == 'B': s.mel('g1', b, m, 104, 0, .95); s.mel('og', b, m, 78, -12)
        if k in 'IK': s.comp('og', b, ch, 'X.....x.X...x...', 57, 74, 2); s.n('g1', b * 16, 14, 52, 104); s.bend('g1', b * 16 + 6, 8, 0, -1.6)
        if k in 'AB': s.crash(b)
        s.fill(b + nb - 1)
    return build('b13surf', 164, 'E4:6 F4:2 G#4:8 | B4:4 A4:4 G#4:4 E4:4 | A4:6 C5:2 F4:8 | E4:16 | A4:6 B4:2 C5:8 | B4:4 A4:4 G#4:4 E4:4 | F4:4 A4:4 G4:4 B4:4 | E4:16', 'E | E | F | E | Am | E | F G | E',
        'E5:4 C5:4 A4:4 C5:4 | D5:4 B4:4 G4:4 B4:4 | C5:4 A4:4 F4:4 A4:4 | B4:8 G#4:8 | E5:4 C5:4 A4:4 E5:4 | G5:4 D5:4 B4:4 D5:4 | F5:4 C5:4 G#4:4 B4:4 | E5:16', 'Am | G | F | E | Am | G | F E | E', setup, play)

@tune
def b13theremin():                                                       # science
    def setup(s): s.inst('th', 78, 88, 60, 90, 30); s.inst('oo', 54, 60, 74, 80, 20); s.inst('vb', 11, 84, 40, 70); s.inst('hp', 46, 86, 90, 70); s.inst('bs', 32, 110, 64, 20); s.inst('ce', 8, 74, 84, 60); s.inst('st', 44, 52, 64, 70); s.inst('dr', 0, 92, 64, 50, drums=True)
    def play(s, k, n, b, nb, m, ch):
        s.low('bs', b, ch, '1.....5.8...5.7.', 31, 96, 3); s.comp('vb', b, ch, '..x...x...x...x.' if k != 'B' else 'x.....x.....x...', 60, 60, 2); s.drum(b, nb, {60: 'x..x..o.x..x..o.', 61: '......x.......x.', 64: 'x.......x.......', 70: 'o.o.o.o.o.o.o.o.', 75: 'x.....x...x.....' if k == 'B' else '................'}, 78)
        if k in 'AB':
            s.mel('th', b, m, 98, 0, 1.0); (s.mel('oo', b, m, 78) if k == 'B' or n > 1 else None)
            for i, row in enumerate(m):
                for st, d, p in row:
                    if d >= 6: s.bend('th', (b + i) * 16 + st, 2, -.9, 0)
        if k == 'B': s.comp('st', b, ch, 'X...............', 58, 58, 15)
        if k in 'IK' or k == 'A' and n > 1:
            for i in range(0, nb, 2 if k in 'IK' else 4):
                r, iv = ch[i][0]; U = sorted({48 + (r + q) % 12 + o for q in iv for o in (0, 12, 24, 36)})
                for j, p in enumerate(U[:16]): s.n('hp', (b + i) * 16 + j * .5, 6, p, 64 + j)
        if k in 'IK': s.comp('ce', b, ch, '........x..x..x.', 72, 70, 1.5)
    return build('b13theremin', 104, 'G4:6 C5:2 Eb5:8 | C5:6 Eb5:2 G5:8 | F5:6 Eb5:2 Ab4:4 C5:4 | B4:12 -:4 | G4:6 C5:2 G5:8 | Ab5:6 F5:2 Db5:4 F5:4 | D5:6 F5:2 B4:4 D5:4 | C5:12 -:4', 'Cm6 | Abmaj7 | Fm7 | G7 | Cm6 | Db7 | G7 | Cm6',
        'Ab4:4 C5:4 Eb5:4 C5:4 | D5:4 F5:4 Ab5:4 F5:4 | G5:8 Eb5:4 Bb4:4 | C5:12 -:4 | Ab4:4 C5:4 Eb5:4 F5:4 | F#5:8 D5:4 A4:4 | G5:8 F5:4 D5:4 | B4:12 -:4', 'Fm7 | Bb7 | Ebmaj7 | Cm6 | Fm7 | D7 | G7 | G7', setup, play)

TWINS = {80, 81}                                                         # these two leads of the bank are two voices, one for each ear and upside down to one another: on a phone with one speaker they would cancel out
def play(s, ev, tmp):
    e, s.ev = s.ev, ev; s.midi(f'{tmp}/a.mid'); s.ev = e; subprocess.run(['fluidsynth', '-ni', '-q', '-g', '.5', '-r', str(SR), '-o', 'synth.reverb.room-size=0.5', '-o', 'synth.reverb.damp=0.4', '-F', f'{tmp}/a.wav', '-O', 's16', SF2, f'{tmp}/a.mid'], check=True, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL); return wavio.read(f'{tmp}/a.wav')[1].astype(np.float64) / 32768
def render(s, out):
    tmp = tempfile.mkdtemp(); lone = [n for n, (p, _) in s.how.items() if p in TWINS and n != 9]; x = play(s, [e for e in s.ev if (e[2][0] & 15) not in lone], tmp)
    for n in lone:                                                      # so they are played on their own, and only the left one is used, put where it belongs
        y = play(s, [e for e in s.ev if (e[2][0] & 15) == n], tmp)[:, 0] * 1.35; a = (s.how[n][1] / 127 * .7 + .15) * np.pi / 2; L = max(len(x), len(y)); x = np.pad(x, ((0, L - len(x)), (0, 0))); y = np.pad(y, (0, L - len(y))); x[:, 0] += y * np.cos(a); x[:, 1] += y * np.sin(a)
    L = int(round(s.total * SR)); y = np.zeros((L, 2)); 
    for o in range(0, len(x), L): p = x[o:o + L]; y[:len(p)] += p                                    # what rings on past the end belongs to the beginning
    z = np.concatenate([y[-SR:], y, y[:SR]]); z = sig.sosfiltfilt(sig.butter(2, 32, 'high', fs=SR, output='sos'), z, axis=0); lo = sig.sosfiltfilt(sig.butter(2, 180, 'low', fs=SR, output='sos'), z, axis=0); z = z - .12 * lo; hi = z - sig.sosfiltfilt(sig.butter(1, 5200, 'low', fs=SR, output='sos'), z, axis=0); z = z + .22 * hi
    e = np.sqrt(sig.fftconvolve((z ** 2).mean(1), np.hanning(9600) / np.hanning(9600).sum(), 'same') + 1e-9); t = np.percentile(e, 50); g = np.where(e > t, (e / t) ** -.42, 1); z = z * g[:, None]; y = z[SR:-SR]; y = y / np.sqrt((y ** 2).mean()) * 10 ** (LEVEL / 20); y = np.tanh(y * 1.12) / 1.12; pk = abs(y).max(); y = y * min(1, .97 / pk)
    wavio.write(f'{out}/{s.name}.wav', SR, (y * 32767).astype(np.int16)); json.dump({'bar': round(s.bar * s.step * SR)}, open(f'{out}/{s.name}.json', 'w')); print(s.name.ljust(12), f'{L / SR:5.1f}s  loudness {20 * np.log10(np.sqrt((y ** 2).mean())):.1f} dB  peak {abs(y).max():.2f}')
LEVEL = float(os.environ.get('LEVEL', '-17'))
if __name__ == '__main__':
    out = sys.argv[1]; os.makedirs(out, exist_ok=True)
    for k in sys.argv[2:] or T: render(T[k](), out)
