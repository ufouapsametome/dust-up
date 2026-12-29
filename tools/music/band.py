"""Dust-Up: the band. Plays score.py on a General MIDI sound bank (FluidR3 GM, MIT licence) through fluidsynth, then does the studio work: wah, tape, echoes, room, a mix and a master.
   python3 band.py <out dir> [names...]     one stereo .wav a tune, exactly one loop long; every echo and tail wraps round, so the end runs into the beginning.
   Beside each .wav goes a .json that says how long a bar is and what happens when, which pack.py passes on to the game.

   Since 7.6 a tune is a form: a row of four-bar blocks (score.BLOCKS) that say who plays what. The band knows how to take a drum break, break a tune down and build it
   back up, hand the tune to somebody else, answer it, harmonise it, change key, play a riff as one, stop on the one, and take a solo (improvise(), below)."""
import warnings; warnings.filterwarnings("ignore")
import sys, os, subprocess, tempfile, re, random, json
import numpy as np, scipy.signal as sig, scipy.io.wavfile as wavio, mido
from numba import njit
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import score
SR = 48000; SF2 = os.environ.get('SF2', '/usr/share/sounds/sf2/FluidR3_GM.sf2')
PC = {'C': 0, 'D': 2, 'E': 4, 'F': 5, 'G': 7, 'A': 9, 'B': 11}
Q = {'': ('d', [0, 4, 7, 12]), 'm': ('m', [0, 3, 7, 12]), 'm7': ('m', [3, 7, 10, 12]), 'm9': ('m', [3, 7, 10, 14]), 'm6': ('m', [3, 7, 9, 14]), 'm7b5': ('m', [3, 6, 10, 12]), 'maj7': ('d', [4, 7, 11, 14]), 'maj9': ('d', [4, 7, 11, 14]),
     '7': ('d', [4, 7, 10, 12]), '9': ('d', [4, 10, 14, 19]), '13': ('d', [4, 10, 14, 21]), '7#9': ('d', [4, 10, 15]), '7b9': ('d', [4, 10, 13, 19]), '5': ('m', [0, 7, 12]), 'sus': ('m', [0, 5, 7, 12]), 'm11': ('m', [3, 7, 10, 17])}
VEL = {'X': 1.0, 'x': .76, 'g': .36, 'o': .8}
MODES = dict(dor=[0, 2, 3, 5, 7, 9, 10], aeo=[0, 2, 3, 5, 7, 8, 10], har=[0, 2, 3, 5, 7, 8, 11], blues=[0, 3, 4, 5, 7, 10], phr=[0, 1, 3, 5, 7, 8, 10])
HATS = ('H', 'R', 'Hf', 'Tm')
HAND = dict(shaker=70, cowbell=56, tamb=54, clap=39, stomp=35, clave=75, tri=81, cabasa=69, rim=37)
DEF = dict(s='A', bars=4, tr=0, drums='groove', bass='groove', comp=[0, 1], perc=1, pulse=1, fill='auto')
#        how loud, where, how much echo: the tune, its double, its harmony, a solo, a tune heard from far off, a riff, an answer
ROLE = dict(a=(-21.5, 0, .17), b=(-27, .3, .17), h=(-28.5, -.3, .1), s=(-21.5, .12, .22), e=(-24.5, 0, .55), r=(-22.5, 0, .12), n=(-23.5, -.25, .25))

def pc(s): return (PC[s[0]] + (1 if s[1:] == '#' else -1 if s[1:] == 'b' else 0)) % 12
def chord(c, tr=0):
    head, _, low = c.partition('/'); m = re.match(r'([A-G][#b]?)(.*)$', head); kind, iv = Q[m.group(2)]; r = (pc(m.group(1)) + tr) % 12; tones = {r} | {(r + i) % 12 for i in iv}
    if not any(i % 12 == 6 for i in iv): tones.add((r + 7) % 12)
    return dict(root=r, bass=(pc(low) + tr) % 12 if low else r, kind='x' if low else kind, iv=iv, tones=tones)
def note(n): m = re.match(r'([A-G][#b]?)(-?\d)$', n); return pc(m.group(1)) + 12 * (int(m.group(2)) + 1) + (12 if n.startswith('B#') else 0)
def voicing(c, lo):
    best = None
    for inv in range(4):
        iv = sorted((c['iv'][i] + (12 if i < inv else 0)) for i in range(len(c['iv']))); base = c['root'] + 12 * 3
        while base + iv[0] < lo: base += 12
        v = [base + q for q in iv]; s = abs(np.mean(v) - (lo + 6)) + .2 * (v[-1] - v[0]);
        if best is None or s < best[0]: best = (s, v)
    return best[1]
def tune(text, bar, name=''):                                           # a written line, as bars of (step, steps long, note)
    out = []
    for b in text.split('|'):
        i = 0; row = []
        for tok in b.split():
            n, d = tok.split(':'); d = int(d)
            if n != '-': row.append((i, d, note(n)))
            i += d
        assert i == bar, f'{name}: a bar of {i} steps where {bar} belong: {b}'
        out.append(row)
    return out
def fit(rows, lo, hi):                                                  # how many octaves to move a line so that its middle lies between lo and hi
    ns = [n for r in rows for _, _, n in r]; mid = (min(ns) + max(ns)) / 2; sh = 0
    while mid + sh < lo: sh += 12
    while mid + sh > hi: sh -= 12
    return sh
def under(n, c):                                                        # the note of the chord that lies a third or so below
    for q in range(n - 3, n - 10, -1):
        if q % 12 in c['tones']: return q
    return n - 12
def onsets(r):
    out = []; i = 0
    while i < len(r):
        if r[i] == 'x':
            j = i + 1
            while j < len(r) and r[j] == '-': j += 1
            out.append((i, j - i)); i = j
        else: i += 1
    return out
def ladder(S, c, tr, lo, hi):
    """the notes a soloist may step on over this chord: the scale of the tune, bent wherever the chord disagrees with it"""
    key = (chord(S['A'].split()[0])['root'] + tr) % 12; pcs = {(key + x) % 12 for x in MODES[S.get('mode', 'dor')]}; pent = {(key + x) % 12 for x in (0, 3, 5, 7, 10)}; keep = {key, (key + 7) % 12} | c['tones']
    for t in sorted(c['tones']):
        if t in pcs: continue
        pcs.add(t); nb = [q for q in ((t - 1) % 12, (t + 1) % 12) if q in pcs and q not in keep]
        if len(nb) == 2: nb = [q for q in nb if q not in pent] or nb[:1]
        for q in nb[:1]: pcs.discard(q)
    return [n for n in range(lo, hi + 1) if n % 12 in pcs]
def improvise(S, rnd, chords, tr, bar, nbars, kind, mem, lo, hi, at=None):
    """A solo, two bars at a time: say something, say it again a little differently, go up, come home. Strong notes are notes of the chord; the rest walk the ladder.
       kind 'ans' is a one-bar reply instead, in each of the bars listed in at."""
    per = 3 if bar == 12 else 4; R = score.SOLOS[bar]; out = []; ans = kind == 'ans'; span = bar if ans else 2 * bar
    for p in (at if ans else range(nbars // 2)):
        idx = 1 if ans else mem.get('n', 0); mem['n'] = mem.get('n', 0) + (0 if ans else 1); again = not ans and kind != 'busy' and idx % 2 == 1 and 'rhy' in mem and rnd.random() < .7
        rhy = mem['rhy'] if again else rnd.choice(R['ans' if ans else 'busy' if kind == 'busy' else 'say']); on = onsets(rhy); old = mem.get('steps', []) if again else []
        if not ans: mem['rhy'] = rhy
        centre = lo + (hi - lo) * (.38, .46, .7, .56)[idx % 4]; way = (1, -1, 1, -1)[idx % 4]; cur = mem.get('last'); steps = []; got = []
        for j, (st, du) in enumerate(on):
            c = chords[((p if ans else p * 2) + st // bar) % len(chords)]; L = ladder(S, c, tr, lo, hi); tones = [n for n in L if n % 12 in c['tones']]; end = j == len(on) - 1; strong = st % per == 0 or du >= 3 or end; mv = 0
            if cur is None or j == 0: aim = centre if cur is None or abs(cur - centre) > 8 else cur; n = min(tones, key=lambda q: abs(q - aim) + rnd.random() * 3)
            else:
                i = min(range(len(L)), key=lambda q: abs(L[q] - cur))
                if j < len(old) * .6: mv = old[j]
                else:
                    if L[i] > hi - 4 or L[i] - centre > 8: way = -1
                    elif L[i] < lo + 4 or centre - L[i] > 8: way = 1
                    elif rnd.random() < .22: way = -way
                    r = rnd.random(); mv = 0 if r < .1 and du < 3 else way * (3 if r > .95 else 2 if r > .82 else 1)
                n = L[max(0, min(len(L) - 1, i + mv))]
                if strong and n % 12 not in c['tones']: near = [q for q in tones if abs(q - n) <= 4]; n = min(near, key=lambda q: (abs(q - n), -way * (q - n))) if near else n
            if end:
                fifth = (c['root'] + 7) % 12; home = [q for q in L if q % 12 == c['root'] or q % 12 == fifth and fifth in c['tones']] if idx % 2 else [q for q in tones if q % 12 != c['root']]; n = min(home or tones, key=lambda q: abs(q - n))
            steps.append(mv); got.append([p * (bar if ans else 2 * bar) + st, du, n, (.9 if strong else .74) + (.05 if idx % 4 == 2 else 0) + rnd.random() * .05]); cur = n
        for j in range(1, len(got)):                                    # lean into a long note from the note below it now and then
            if got[j][1] >= 3 and rnd.random() < .3 and got[j][0] - got[j - 1][0] >= 2: out.append((got[j][0] - .5, .5, got[j][2] - 1, .6)); got[j - 1][1] = min(got[j - 1][1], got[j][0] - .5 - got[j - 1][0])
        out += [tuple(g) for g in got]
        if not ans: mem['steps'] = steps; mem['last'] = cur
    return out
def vary(row, how):                                                     # 'chop' turns a held note into the same note struck three or four times
    if 'chop' not in how: return row
    out = []
    for i, d, n in row:
        if d < 6: out.append((i, d, n)); continue
        cuts = [3] * (d // 3); rest = d - sum(cuts)
        if rest >= 2: cuts.append(rest)
        elif rest == 1: cuts[-1] += 1
        j = i
        for q, c in enumerate(cuts): out.append((j, c if q == len(cuts) - 1 else min(c, 2), n)); j += c
    return out

class Take:
    """everything that gets played, as (start in steps, length in steps, midi note, velocity 0..1)"""
    def __init__(s): s.parts = {}; s.meta = {}
    def add(s, part, at, ln, n, v): s.parts.setdefault(part, []).append((at, ln, int(n), float(max(.05, min(1, v)))))
    def lead(s, prog, role, echo=None):
        part = f'lead|{prog}|{role}'; m = s.meta.setdefault(part, dict(prog=prog, role=role, echo=0))
        if echo: m['echo'] = max(m['echo'], echo)
        return part

def form_of(S):
    out = []; at = 0
    for tok in S['form'].split():
        m = re.match(r'([A-Za-z]+\d?)(?:\^(-?\d+))?$', tok); k = m.group(1); P = {**DEF, **score.BLOCKS.get(k, {}), **S.get('blocks', {}).get(k, {}), 'kind': k, 'tr': int(m.group(2) or 0), 'at': at}; at += P['bars']; out.append(P)
    return out, at

def arrange(name, S):
    bar = S.get('bar', 16); per = 3 if bar == 12 else 4; step = 60 / S['bpm'] / per; T = Take(); rnd = random.Random(name); form, bars = form_of(S); mem = {}; auto = []; drops = []; kits = []
    riff = tune(S['riff'], bar, name + ' riff') if S.get('riff') else None; alt = S.get('alt', {}); so = S.get('solo', {})
    for bi, P in enumerate(form):
        prev = form[bi - 1]; nxt = form[(bi + 1) % len(form)]; tr = P['tr']; ch = [chord(c, tr) for c in S[P['s']].split()]; G = score.GROOVES[P.get('groove') or S['groove']]; nb = P['bars']; at0 = P['at'] * bar; mode = P['drums']
        crash = P.get('cym', (bool(prev.get('up')) or prev['s'] != P['s'] or prev['tr'] != tr) and not P.get('quiet') and not S.get('calm'))
        boom = (bi in (0, len(form) - 1) or P['s'] != 'A' and prev['s'] == 'A') and not S.get('calm'); lift = P.get('rise') or P['s'] == 'A' and nxt['s'] != 'A' and not nxt.get('quiet') and not S.get('calm')
        for k in range(nb):
            at = at0 + k * bar; c = ch[k % len(ch)]; last = k == nb - 1
            # drums, with a turn of phrase at the end of most blocks
            if mode in ('groove', 'light'): pats = {q: v[(k % 2) % len(v)] for q, v in G.items()}
            elif mode == 'break': BR = score.BREAKS[P.get('brk') or S.get('brk') or score.BRK[bar]]; pats = dict(BR[(len(BR) - nb + k) % len(BR)])
            elif mode == 'hats': pats = {q: v[(k % 2) % len(v)] for q, v in G.items() if q in HATS or S['groove'] == 'brush' and q == 'S'} or {'H': score.TICK[bar]}
            elif mode == 'riff':
                pats = {q: v[(k % 2) % len(v)] for q, v in G.items() if q not in ('K', 'T')}; kk = ['.'] * bar
                for i, d, _ in riff[k % len(riff)]:
                    if d >= 2 or i % 2 == 0: kk[i] = 'X' if i % per == 0 else 'x'
                pats['K'] = ''.join(kk)
            elif mode == 'none': pats = {}
            else: rows = score.KITS[mode][bar]; pats = dict(rows[k % len(rows)])
            if mode == 'rim': pats.update({q: v[(k % 2) % len(v)] for q, v in G.items() if q in HATS})
            if last and mode in ('groove', 'half', 'rim', 'riff', 'stop') and S['groove'] != 'dub' and P['fill'] in ('auto', 'big'):
                if P['fill'] == 'big': pats.update(rnd.choice(score.BIG[bar]))
                elif rnd.random() < (.95 if nxt['s'] != P['s'] or nxt.get('up') or nxt.get('cym') else .6): pats.update(rnd.choice(score.FILLS[bar]))
            for q, pat in pats.items():
                if mode == 'light' and q in 'SCT' and not (last and q == 'S'): continue
                for i, x in enumerate(pat):
                    if x == '.': continue
                    if q == 'T' or x in 'lmh' and q != 'S': T.add('toms', at + i, 1, {'l': 45, 'm': 47, 'h': 50}[x], .85); continue
                    v = VEL.get(x, .8) * (.94 + rnd.random() * .12)
                    if q == 'K': T.add('kick', at + i, 1, 36, v)
                    elif q == 'S': T.add('snare', at + i, 1, 38, v)
                    elif q == 'P': T.add('snare', at + i, 1, 37, v)
                    elif q == 'C': T.add('snare', at + i, 1, 39, v * .8)
                    elif q == 'H': T.add('hats', at + i, 1, 46 if x == 'o' else 42, v * (.8 if i % 4 else 1))
                    elif q == 'R': T.add('hats', at + i, 1, 51, v * .8)
                    elif q == 'Hf': T.add('hats', at + i, 1, 44, v)
                    elif q == 'Tm': T.add('perc', at + i, 1, 54, v * .7)
                    elif q == 'Cr': T.add('cym', at + i, per * 2, 55, v * .7)
            if k == 0 and crash: T.add('cym', at, bar, 49, .8)
            # hand percussion: 1 a little, 2 all of it, 3 a feature for the hands alone
            rows = {} if not P['perc'] else {q: v for q, v in S.get('perc', {}).items() if P['perc'] != 'shake' or q in ('shaker', 'tamb')}
            if P['perc'] == 3: rows = {**rows, **score.HANDS[bar][(len(score.HANDS[bar]) - nb + k) % len(score.HANDS[bar])]}
            for q, pat in rows.items():
                if P['perc'] == 1 and q in ('conga', 'bongo', 'tamb', 'cowbell') and P['kind'].startswith('in'): continue
                for i, x in enumerate(pat):
                    if x in '.-': continue
                    v = {'h': .8, 'l': .72}.get(x, VEL.get(x, .7)) * (.86 + rnd.random() * .16)
                    if q == 'K': T.add('kick', at + i, 1, 36, v * .8); continue
                    n = {'conga': 63 if x == 'h' else 64, 'bongo': 60 if x == 'h' else 61, 'wood': 76 if x == 'h' else 77, 'timbale': 65 if x == 'h' else 66, 'guiro': 74 if i + 1 < len(pat) and pat[i + 1] == '-' else 73}.get(q, HAND.get(q))
                    T.add('metal' if q == 'anvil' else 'snap' if q == 'snap' else 'perc', at + i, 1, n or 0, v * (.62 if q in ('shaker', 'tamb') else .8))
            # bass
            bs = S['bass']; bm = P['bass']; ped = bs.get('pedal') if P['s'] == 'A' else None; kind = 'm' if ped else c['kind']; r = (pc(ped) + tr) % 12 if ped else c['bass']; root = r + 24
            while root < 28: root += 12
            if bm in ('groove', 'alt'):
                pats = bm == 'alt' and bs.get('alt') or bs.get(kind) or bs.get('m' if kind == 'x' else 'd') or bs['m']; toks = pats[k % len(pats)].split(); hold = None
                for i, x in enumerate(toks + ['_']):
                    if x == '.': continue
                    if hold is not None: T.add('bass', at + hold[0], max(.6, (i - hold[0]) * .92), hold[1], hold[2])
                    hold = None
                    if i >= bar or x == '_': continue
                    if x == 'x': T.add('bass', at + i, .35, root + 12, .38); continue
                    n = root + int(x); hold = (i, n if n < 57 else n - 12, .92 if i == 0 else .8 + rnd.random() * .08)
            elif bm == 'pedal':
                for i in range(bar):
                    if score.TICK[bar][i] == 'x': T.add('bass', at + i, 1.3, root, .62 + .3 * (k * bar + i) / (nb * bar))
            elif bm == 'long': T.add('bass', at, bar * .96, root, .82)
            elif bm == 'stop': T.add('bass', at, 1.6, root, .95)
            elif bm == 'riff':
                sh = fit(riff, 36, 47) + tr
                for i, d, n in riff[k % len(riff)]: T.add('bass', at + i, d * .9, n + sh, .9 if i % per == 0 else .8)
            elif bm == 'hook':
                H = S[P.get('basshook', 'hook')]; rows = tune(H['A'], bar, name); sh = fit(rows, 43, 52) + tr
                for i, d, n in rows[k % len(rows)]: T.add('bass', at + i, d * .92, n + sh, .92 if i % per == 0 or d > 3 else .82)
            elif bm == 'walk':
                nx = ch[(k + 1) % len(ch)] if not last else chord(S[nxt['s']].split()[0], nxt['tr']); to = nx['bass'] + 24
                while to < 28: to += 12
                third = root + (c['iv'][0] if c['iv'][0] in (3, 4) else 7); fifth = root + (6 if (c['root'] + 6) % 12 in c['tones'] and (c['root'] + 7) % 12 not in c['tones'] else 7); beats = bar // per
                line = [root, third, fifth, root + 12][:beats - 1] if k % 2 == 0 else [root, fifth, third + (12 if third + 12 < 56 else 0), fifth][:beats - 1]
                line += [to + (1 if line[-1] >= to else -1)]
                for b_, n in enumerate(line): T.add('bass', at + b_ * per, per * .9, n if n < 57 else n - 12, .9 if b_ == 0 else .8)
            # chords
            cm = P['comp']
            if cm in ('stop', 'riff'):
                for j, C in enumerate(S['comps']):
                    if cm == 'stop':
                        v = voicing(c, C['lo'])
                        for h, n in enumerate(v): T.add(f"{C['stem']}{j}", at + h * .05, 1.4, n, .95 - h * .03)
                    elif not C.get('arp'):
                        sh = fit(riff, C['lo'] + (2 if C.get('power') else 4), C['lo'] + (14 if C.get('power') else 16)) + tr
                        for i, d, n in riff[k % len(riff)]: T.add(f"{C['stem']}{j}", at + i, d * .8 if C['stem'] != 'wah' else min(d, 1.2) * .8, n + sh, .9 if i % per == 0 else .78)
            else:
                for j in cm:
                    if j >= len(S['comps']): continue
                    C = S['comps'][j]; pat = C['pat'][k % len(C['pat'])]; v = voicing(c, C['lo']); arpn = 0
                    if C.get('power'): b0 = c['root'] + 36; b0 += 12 * (b0 < C['lo'] - 4); v = [b0, b0 + 7]
                    for i, x in enumerate(pat):
                        if x in '.-': continue
                        ln = 1
                        while i + ln < bar and pat[i + ln] == '-': ln += 1
                        vv = VEL.get(x, .7) * (.9 + rnd.random() * .1); part = f"{C['stem']}{j}"
                        if C.get('arp'): sc = sorted(v + [q + 12 for q in v]); T.add(part, at + i, 1.2, sc[[0, 2, 4, 3, 5, 2, 4, 6][arpn % 8] % len(sc)], vv); arpn += 1; continue
                        for h, n in enumerate(v): T.add(part, at + i + h * .05, (ln if ln > 1 else (.45 if C['stem'] == 'wah' else .7)) * (.6 if x == 'g' else 1), n, vv * (.96 - h * .03))
            # the thing that throbs
            if S.get('pulse') and P['pulse']:
                u = S['pulse']; q = c['bass'] + 36
                if q > 45: q -= 12
                for i, x in enumerate(u['pat']):
                    if x in '.-': continue
                    for iv in u['iv']: T.add('pulse', at + i, .55, q + iv, VEL[x] * (1 if i % 4 == 0 else .8)); T.add('throb', at + i, .8, q, VEL[x] * (1 if i % 4 == 0 else .72))
            pd = P.get('pad')
            if pd and (pd != 'sec' or S.get('pad') and (P['s'] if P['s'] != 'C' else 'B') in S['pad']['sec']):
                for n in voicing(c, 60): T.add('pad', at, bar * .98, n, .62)
            if P.get('stab') == 'hit' and S.get('stab'):
                for n in voicing(c, 58): T.add('stab', at, 1.2, n, .95)
            elif P.get('stab') and S.get('stab') and k % 2 == 1:
                for i, x in enumerate(S['stab']['pat']):
                    if x != '.':
                        for n in voicing(c, 58): T.add('stab', at + i, .8, n, VEL[x] * .92)
            if k == 0 and boom: T.add('timp', at, 6, c['bass'] + 36, .8)
            if last and lift:
                to = chord(S[nxt['s']].split()[0], nxt['tr'])['bass'] + 36
                for i in range(bar // 2, bar): T.add('timp', at + i, 1, to, .22 + .5 * (i - bar // 2) / (bar / 2))
                T.add('rise', at, bar, 0, 1)
        if P['fill'] == 'roll':                                         # a roll that doubles and doubles again
            n0 = min(nb, 2) * bar; a = at0 + nb * bar - n0; i = 0.0
            while i < n0: f = i / n0; d = (per / 2 if per == 4 else 3) if f < .5 else 1 if f < .875 else .5; T.add('roll', a + i, d, 38, .22 + .78 * f ** 1.4); i += d
        # tunes
        for L in P.get('lead', []):
            src = L['src']; vol = L.get('vol', 1)
            if src in ('solo', 'answer'):
                ans = src == 'answer'; notes = improvise(S, rnd, ch, tr, bar, nb, 'ans' if ans else L.get('kind', 'say'), mem, so.get('lo', 62), so.get('hi', 86), L.get('bars')); part = T.lead(so.get('prog', S['hook']['prog'][0]), 'n' if ans else 's', so.get('echo'))
                for st, du, n, v in notes: T.add(part, at0 + st, du * (.92 if du > 2 else .8), n, v * vol)
                continue
            H = dict(prog=S['hook']['prog'], A=S['riff']) if src == 'riff' else S[src]; rows = tune(H['A'], bar, f'{name} {src}'); other = L.get('prog') == 'alt' and alt.get('prog'); progs = other or H['prog']
            sh = tr - H.get('down', 0) + (alt.get('oct', 0) if other else 0) + L.get('oct', 0) + (fit(rows, 62, 76) if src == 'riff' else 0)
            for k in range(nb):
                if L.get('bars') is not None and k not in L['bars']: continue
                c = ch[k % len(ch)]
                for i, d, n in vary(rows[k % len(rows)], L.get('var', '')):
                    v = (.95 if i % 4 == 0 or d > 3 else .82) * vol; a = at0 + k * bar + i; ln = d * (.94 if d > 2 else .8)
                    for pi in range(len(progs) if L.get('dbl') else 1): T.add(T.lead(progs[pi], L.get('role') or ('r' if src == 'riff' and pi == 0 else 'a' if pi == 0 else 'b'), .42 if H.get('echo') else None), a, ln, n + sh + (12 if pi and progs[pi] in (9, 14) else 0), v * (1 if pi == 0 else .72))
                    if L.get('harm'): T.add(T.lead(progs[-1], 'h'), a, ln, under(n + sh, c), v * .8)
                    if 'grace' in L.get('var', '') and d >= 4 and i >= 1: T.add(T.lead(progs[0], 'a'), a - .5, .5, n + sh - 1, .55 * vol)
        if P.get('auto'): auto.append((at0, at0 + nb * bar, P['auto']))
        if P.get('kit'): kits.append((at0, at0 + nb * bar, P['kit']))
        if P.get('drop'): drops.append((at0 + nb * bar - P['drop'] * per, at0 + nb * bar))
    for a, b in drops:                                                  # one beat of nothing before the band comes back (the roll plays through)
        for part in T.parts:
            if part in ('roll', 'rise', 'cym'): continue
            T.parts[part] = [(s, min(ln, a - s) if s < a < s + ln else ln, n, v) for s, ln, n, v in T.parts[part] if not a <= s < b]
    return T, dict(bars=bars, bar=bar, step=step, plan=form, auto=auto, kits=kits)

def swing(at, S):
    b = int(at); f = at - b; return at + (S['swing'] if b % 2 and S.get('bar', 16) != 12 else 0)
def midi(notes, prog, S, info, drum=False, tight=.004):
    mf = mido.MidiFile(ticks_per_beat=960); tr = mido.MidiTrack(); mf.tracks.append(tr); tr.append(mido.MetaMessage('set_tempo', tempo=1000000)); chn = 9 if drum else 0; ev = []; rnd = random.Random(len(notes) * 7 + prog)
    ev.append((0, 0, mido.Message('program_change', program=prog, channel=chn))); ev.append((0, 0, mido.Message('control_change', control=91, value=0, channel=chn))); ev.append((0, 0, mido.Message('control_change', control=93, value=0, channel=chn)))
    for at, ln, n, v in notes:
        t = max(0, swing(at, S) * info['step'] + rnd.uniform(-tight, tight)) + .05; e = t + ln * info['step']; vel = max(1, min(127, int(round(v * 122)))); ev.append((t, 2, mido.Message('note_on', note=n, velocity=vel, channel=chn))); ev.append((e, 1, mido.Message('note_off', note=n, velocity=0, channel=chn)))
    ev.sort(key=lambda q: (q[0], q[1])); was = 0
    for t, _, m in ev: k = int(round(t * 960)); m.time = max(0, k - was); was = max(was, k); tr.append(m)
    return mf
def play(notes, prog, S, info, drum=False, gain=.7):
    L = info['len']; d = tempfile.mkdtemp(); m = os.path.join(d, 'a.mid'); w = os.path.join(d, 'a.wav'); midi(notes, prog, S, info, drum).save(m)
    subprocess.run(['fluidsynth', '-ni', '-R', '0', '-C', '0', '-g', str(gain), '-r', str(SR), '-O', 'float', '-F', w, SF2, m], check=True, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
    _, x = wavio.read(w); x = x.astype(np.float32); os.remove(m); os.remove(w); os.rmdir(d); x = x[int(.05 * SR):]; return wrap(x, L)
def wrap(x, L):
    y = np.zeros((L, 2), np.float32)
    for i in range(0, len(x), L): q = x[i:i + L]; y[:len(q)] += q
    return y

# ---------- the studio: everything goes round in a circle ----------
def pre(x, f, secs=1.0): n = int(secs * SR); return f(np.concatenate([x[-n:], x]))[n:]
def eq(x, *bands):
    sos = []
    for kind, f, g, q in bands:
        A = 10 ** (g / 40); w = 2 * np.pi * f / SR; c, s = np.cos(w), np.sin(w); al = s / (2 * q)
        if kind == 'peak': b = [1 + al * A, -2 * c, 1 - al * A]; a = [1 + al / A, -2 * c, 1 - al / A]
        elif kind == 'low': r = 2 * np.sqrt(A) * al; b = [A * ((A + 1) - (A - 1) * c + r), 2 * A * ((A - 1) - (A + 1) * c), A * ((A + 1) - (A - 1) * c - r)]; a = [(A + 1) + (A - 1) * c + r, -2 * ((A - 1) + (A + 1) * c), (A + 1) + (A - 1) * c - r]
        elif kind == 'high': r = 2 * np.sqrt(A) * al; b = [A * ((A + 1) + (A - 1) * c + r), -2 * A * ((A - 1) + (A + 1) * c), A * ((A + 1) + (A - 1) * c - r)]; a = [(A + 1) - (A - 1) * c + r, 2 * ((A - 1) - (A + 1) * c), (A + 1) - (A - 1) * c - r]
        elif kind == 'hp': b = [(1 + c) / 2, -(1 + c), (1 + c) / 2]; a = [1 + al, -2 * c, 1 - al]
        elif kind == 'lp': b = [(1 - c) / 2, 1 - c, (1 - c) / 2]; a = [1 + al, -2 * c, 1 - al]
        sos.append([b[0] / a[0], b[1] / a[0], b[2] / a[0], 1, a[1] / a[0], a[2] / a[0]])
    return pre(x, lambda y: sig.sosfilt(np.array(sos), y, axis=0).astype(np.float32), .4)
@njit(cache=True, fastmath=True)
def _env(x, at, rel):
    y = np.zeros(len(x), np.float32); e = 0.0
    for i in range(len(x)): v = abs(x[i]); k = at if v > e else rel; e += (v - e) * k; y[i] = e
    return y
def env(m, at, rel): return pre(m, lambda y: _env(y.astype(np.float32), 1 - np.exp(-1 / (at * SR)), 1 - np.exp(-1 / (rel * SR))))
def squash(x, thr, ratio, at=.005, rel=.12, make=0):
    e = env(np.abs(x).max(1), at, rel); db = 20 * np.log10(e + 1e-7); over = np.maximum(0, db - thr); return x * (10 ** ((-over * (1 - 1 / ratio) + make) / 20))[:, None].astype(np.float32)
@njit(cache=True, fastmath=True)
def _svf(x, fc, q, sr):
    y = np.zeros_like(x); 
    for c in range(x.shape[1]):
        a = 0.0; b = 0.0
        for i in range(len(x)): f = 2 * np.sin(np.pi * min(fc[i], sr / 6) / sr); l = b + f * a; h = x[i, c] - l - q * a; a = a + f * h; b = l; y[i, c] = a
    return y
def wah(x, lo=480, hi=2300, q=.3, mix=.8):
    m = np.abs(x).max(1); e = env(m, .004, .09); e = e / (np.percentile(e, 98) + 1e-6); fc = lo * (hi / lo) ** np.clip(e, 0, 1); y = pre(np.column_stack([x, fc[:, None]]).astype(np.float32), lambda z: _svf(z[:, :2].copy(), z[:, 2].copy(), q, SR)); y *= (np.sqrt((x ** 2).mean()) / (np.sqrt((y ** 2).mean()) + 1e-9)); return x * (1 - mix) + y * mix
def tape(x, drive, mix=1.0): r = np.abs(x).max() + 1e-9; y = np.tanh(x / r * drive) / np.tanh(drive) * r; return x * (1 - mix) + y * mix
_ir = {}
def ir(secs, bright, preD=.012, seed=1):
    k = (secs, bright, preD, seed)
    if k not in _ir:
        n = int(secs * 1.6 * SR); rg = np.random.default_rng(seed); t = np.arange(n) / SR; z = rg.standard_normal((n, 2)).astype(np.float32) * np.exp(-6.9 * t / secs)[:, None]; lo = sig.sosfilt(sig.butter(2, bright, fs=SR, output='sos'), z, axis=0); lo2 = sig.sosfilt(sig.butter(1, bright * .35, fs=SR, output='sos'), z, axis=0); f = np.exp(-t / (secs * .22))[:, None]; z = lo * f + lo2 * (1 - f) * 1.6; z = sig.sosfilt(sig.butter(2, 220, 'high', fs=SR, output='sos'), z, axis=0); z[:int(.004 * SR)] *= np.linspace(0, 1, int(.004 * SR))[:, None]; z = np.concatenate([np.zeros((int(preD * SR), 2)), z]); _ir[k] = (z / np.sqrt((z ** 2).sum(0)).mean()).astype(np.float32)
    return _ir[k]
def room(x, secs, bright, wet, **o):
    h = ir(secs, bright, **o); return wrap(np.column_stack([sig.oaconvolve(x[:, c], h[:, c]) for c in (0, 1)]).astype(np.float32), len(x)) * wet        # round and round: what rings past the end comes back in at the beginning
def echo(x, t, fb, wet, dark=2600):
    y = np.zeros_like(x); m = x.mean(1); d = int(t * SR); z = sig.sosfilt(sig.butter(1, dark, fs=SR, output='sos'), m); z = sig.sosfilt(sig.butter(1, 260, 'high', fs=SR, output='sos'), z)
    g = wet
    for k in range(1, 7): q = np.roll(z, d * k) * g; y[:, k % 2] += q; y[:, 1 - k % 2] += q * .25; g *= fb
    return y.astype(np.float32)
def sway(x, hz, depth, wide=.5):                                        # a tremolo that leans from side to side, a whole number of times a loop
    L = len(x); n = max(1, round(hz * L / SR)); p = 2 * np.pi * n * np.arange(L) / L; return x * np.column_stack([1 - depth * (.5 + .5 * np.sin(p)), 1 - depth * (.5 + .5 * np.sin(p + np.pi * wide * 2))]).astype(np.float32)
def pan(x, p): a = (p + 1) * np.pi / 4; m = x.mean(1); return np.column_stack([m * np.cos(a), m * np.sin(a)]).astype(np.float32) * 1.3
def level(x, db):                                                       # how loud it is while it is playing
    e = np.sqrt(sig.fftconvolve((x ** 2).mean(1), np.ones(4800) / 4800, 'same').clip(1e-12)); on = e[e > e.max() * .06]; r = np.sqrt((on ** 2).mean()) if len(on) else 1; return x * (10 ** (db / 20) / (r + 1e-9))

def tone(kind, notes, S, info):                                         # what the sound bank does not have
    L = info['len']; y = np.zeros((L + SR * 3, 2), np.float32); rg = np.random.default_rng(5)
    for at, ln, n, v in notes:
        t0 = int(swing(at, S) * info['step'] * SR)
        if kind == 'throb':
            d = min(.34, ln * info['step'] * 1.6); N = int((d + .05) * SR); t = np.arange(N) / SR; f = 440 * 2 ** ((n - 69) / 12); s = np.zeros(N)
            for h in range(1, 13): s += np.sin(2 * np.pi * f * h * t + h) / h * np.exp(-t * (5 + h * 4.6))
            s += .6 * np.sin(2 * np.pi * f / 2 * t) * np.exp(-t * 7); s *= np.minimum(1, t / .004) * np.minimum(1, (N - np.arange(N)) / (.02 * SR)); w = np.column_stack([s, np.roll(s, 9)]) * v * .5
        elif kind == 'metal':
            N = int(.9 * SR); t = np.arange(N) / SR; s = sum(a * np.sin(2 * np.pi * f * t + p) * np.exp(-t * k) for f, a, k, p in [(523, .5, 9, 0), (1187, .7, 7, 1), (1931, .6, 6, 2), (2893, .5, 9, 3), (4210, .4, 13, 4), (6120, .25, 18, 5)]) + rg.standard_normal(N) * np.exp(-t * 160) * .8; w = np.column_stack([s * .8, s]) * v * .22
        elif kind == 'snap':
            N = int(.16 * SR); t = np.arange(N) / SR; z = sig.sosfilt(sig.butter(2, [1500, 4200], 'band', fs=SR, output='sos'), rg.standard_normal(N)); s = z * (np.exp(-t * 70) + .5 * np.exp(-np.abs(t - .011) * 260)); w = np.column_stack([s, s * .9]) * v * .9
        elif kind == 'kick':
            N = int(.3 * SR); t = np.arange(N) / SR; f = 46 + 95 * np.exp(-t * 34); s = np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-t * 11) + sig.sosfilt(sig.butter(2, [1800, 6000], 'band', fs=SR, output='sos'), rg.standard_normal(N)) * np.exp(-t * 210) * .5; w = np.column_stack([s, s]) * v * .8
        elif kind == 'snare':
            if n != 38: continue
            N = int(.24 * SR); t = np.arange(N) / SR; s = sig.sosfilt(sig.butter(2, [900, 9000], 'band', fs=SR, output='sos'), rg.standard_normal(N)) * np.exp(-t * 21) * .7 + np.sin(2 * np.pi * (185 + 60 * np.exp(-t * 60)) * t) * np.exp(-t * 26) * .7; w = np.column_stack([s, s]) * (v ** 1.4) * .6
        elif kind == 'rise':
            N = int(ln * info['step'] * SR); q = np.linspace(0, 1, N); z = rg.standard_normal((N, 2)); a = sig.sosfilt(sig.butter(2, [2200, 9000], 'band', fs=SR, output='sos'), z, axis=0); w = a * (q ** 3)[:, None] * .3
        y[t0:t0 + len(w)] += w[:max(0, len(y) - t0)]
    return wrap(y, L)


@njit(cache=True, fastmath=True)
def _lpf(x, g, k):
    y = np.zeros_like(x)
    for c in range(x.shape[1]):
        s1 = 0.0; s2 = 0.0
        for i in range(len(x)): gi = g[i]; a1 = 1 / (1 + gi * (gi + k)); a2 = gi * a1; a3 = gi * a2; v3 = x[i, c] - s2; v1 = a1 * s1 + a2 * v3; v2 = s2 + a2 * s1 + a3 * v3; s1 = 2 * v1 - s1; s2 = 2 * v2 - s2; y[i, c] = v2
    return y
def ride(x, S, info):
    """a hand on the faders for a few bars: 'cresc' comes up from half, 'dip' goes dull and opens out again. Only tunes with sweep=1 get the filter as well."""
    L = len(x); st = info['step'] * SR; g = np.ones(L, np.float32)
    for a, b, kind in info['auto']:
        i0, i1 = int(a * st), min(L, int(b * st)); t = np.linspace(0, 1, i1 - i0)
        if kind == 'cresc': g[i0:i1] = .62 + .38 * t ** 1.5
        if kind == 'dip': g[i0:i1] = 1 - .2 * np.sin(np.pi * np.minimum(1, t * 1.6)) ** 2
        if S.get('sweep') or kind == 'dip':
            lo = 380 if kind == 'cresc' else 1100 if S.get('sweep') else 2600; q = t ** 1.3 if kind == 'cresc' else np.where(t < .08, 1 - t / .08, ((t - .08) / .92) ** 2.4); fc = lo * (19000 / lo) ** q; j0 = max(0, i0 - 2400); seg = x[j0:i1].copy(); gg = np.tan(np.pi * np.concatenate([np.full(i0 - j0, 19000.0), fc]) / SR).astype(np.float32)
            y = _lpf(seg, gg, np.float32(.9 if S.get('sweep') else 1.3)); w = np.ones(len(seg), np.float32); n = min(960, len(seg) // 2); w[:n] = np.linspace(0, 1, n); w[-n:] = np.linspace(1, 0, n); x[j0:i1] = seg * (1 - w[:, None]) + y * w[:, None]
    return x * g[:, None]

def mix(name):
    S = score.SONGS[name]; T, info = arrange(name, S); info['len'] = L = int(round(info['bars'] * info['bar'] * info['step'] * SR)); P = T.parts; kit = S.get('kit', 0); beat = info['step'] * (4 if info['bar'] != 12 else 3); DB = S.get('db', {})
    bus = {b: [np.zeros((L, 2), np.float32) for _ in range(3)] for b in 'dm'}; stems = {}                      # drums and music, each dry, to the small room and to the plate
    def put(n, x, db, small=0, big=0, p=0, b='m'):
        x = level(x, db + DB.get(n.split('|')[0], 0)); x = x if not p else x * np.array([1 - max(0, p), 1 + min(0, p)], np.float32) * 1.1; o = bus[b]; o[0] += x; o[1] += x * small; o[2] += x * big; stems[n] = float(np.sqrt((x ** 2).mean())); return x
    # the kit
    duck = soft = 1; quiet = S['groove'] in ('brush', 'chase') or S.get('calm')
    if 'kick' in P:
        k = level(play(P['kick'], kit, S, info, True), -20) + level(tone('kick', P['kick'], S, info), -20.5); k = tape(eq(k, ('hp', 34, 0, .7), ('peak', 62, 3, 1), ('peak', 320, -4, 1), ('peak', 3600, 3, 1)), 1.4); kick = put('kick', k, -17.5 if not quiet else -22, .02, b='d')
        duck = 1 - .5 * np.clip(env(kick.mean(1), .002, .11) / (np.percentile(env(kick.mean(1), .002, .11), 99) + 1e-6), 0, 1)[:, None].astype(np.float32); soft = 1 - (1 - duck) * .55
    if 'snare' in P: s = level(play(P['snare'], kit, S, info, True), -20); s = s + (level(tone('snare', P['snare'], S, info), -24) if S['groove'] not in ('brush', 'chase', 'dub') and not S.get('calm') and any(n == 38 for _, _, n, _ in P['snare']) else 0); put('snare', squash(eq(s, ('hp', 130, 0, .7), ('peak', 210, 2, 1), ('high', 6000, 2.5, .7)), -26, 3, .008, .09), -19.5 if not quiet else -24, .2, .05, b='d')
    if 'roll' in P: put('roll', eq(play(P['roll'], kit, S, info, True), ('hp', 150, 0, .7), ('high', 6000, 2, .7)), -22 if not quiet else -26, .25, .1, b='d')
    if 'hats' in P: put('hats', eq(play(P['hats'], kit, S, info, True), ('hp', 420, 0, .7), ('high', 9000, 2, .7)), -31, .05, 0, .16, b='d')
    if 'toms' in P: put('toms', eq(play(P['toms'], kit, S, info, True), ('hp', 60, 0, .7), ('peak', 420, -4, 1), ('peak', 110, 3, 1)), -21, .16, .03, b='d')
    if 'cym' in P: put('cym', eq(play(P['cym'], kit, S, info, True), ('hp', 500, 0, .7)), -29, .1, b='d')
    if 'perc' in P: put('perc', eq(play(P['perc'], 0, S, info, True), ('hp', 180, 0, .7), ('high', 7000, 1.5, .7)), -28.5, .12, .02, -.2, b='d')
    if 'metal' in P: put('metal', tone('metal', P['metal'], S, info), -30, .1, .12, b='d')
    if 'snap' in P: put('snap', tone('snap', P['snap'], S, info), -27, .22, b='d')
    # the bass, and the thing that throbs under it
    if 'bass' in P:
        b = play(P['bass'], S['bass']['prog'], S, info); b = squash(eq(b, ('hp', 38, 0, .7), ('peak', 95, 2.5, .9), ('peak', 260, -3, 1), ('peak', 900, 3, .8)), -24, 4, .008, .14); grit = eq(tape(b, 7), ('hp', 420, 0, .7), ('lp', 3200, 0, .7)); b = level(b, -18) + level(grit, -30); b = np.repeat(b.mean(1)[:, None], 2, 1)
        if S['bass'].get('sub'): b = b + eq(level(b, -22), ('lp', 110, 0, .7))
        put('bass', b * soft, -16.5, .01)
    if 'throb' in P:
        q = tone('throb', P['throb'], S, info); n = np.arange(L); swell = .55 + .45 * np.sin(2 * np.pi * n * max(1, info['bars'] // 4) / L - 1.2); q = q * swell[:, None].astype(np.float32); put('throb', eq(q, ('hp', 60, 0, .7), ('lp', 1500, 0, .8)) * duck, -26.5, .04)
        put('pulse', eq(play(P['pulse'], S['pulse']['prog'], S, info), ('hp', 90, 0, .7), ('lp', 2600, 0, .7), ('peak', 700, 2, 1)) * soft, -29, .12, .03)
    # guitars, keys
    where = [-.42, .4, .2]
    for j, C in enumerate(S['comps']):
        part = f"{C['stem']}{j}"
        if part not in P: continue
        x = play(P[part], C['prog'], S, info)
        if C['stem'] == 'wah': x = eq(wah(eq(x, ('hp', 160, 0, .7)), 430 if C['lo'] < 50 else 520, 2300), ('peak', 1500, 2, .8), ('hp', 190, 0, .7)); y = put(part, x * soft, -26.5, .07, .02, where[j])
        elif C['stem'] == 'gtr': x = eq(x, ('hp', 150 if not C.get('power') else 85, 0, .7), ('peak', 380, -2.5, 1), ('peak', 2600, 2, 1)); x = tape(x, 2.2) if C.get('power') else x; y = put(part, x * soft, -28, .12, .05, where[j])
        elif C['stem'] == 'twang': x = sway(eq(x, ('hp', 90, 0, .7), ('peak', 2200, 3, 1)), 5.4, .5, 0); y = put(part, x, -25.5, .1, .3, where[j])
        elif C['stem'] == 'arp': y = put(part, eq(x, ('hp', 260, 0, .7), ('lp', 5200, 0, .7)) * soft, -31, .1, .14, where[j])
        else: x = sway(eq(x, ('hp', 170, 0, .7), ('peak', 420, -2, 1), ('peak', 1900, 1.5, 1)), 1 / (beat * 1.0), .34); y = put(part, x * soft, -26.5, .1, .06, where[j])
        if C.get('echo'): e = echo(y, beat * .75, .5, .55); bus['m'][0] += e; bus['m'][2] += e * .15
    if 'pad' in P: x = play(P['pad'], S.get('pad', {}).get('prog', 89), S, info); put('pad', sway(eq(x, ('hp', 230, 0, .7), ('lp', 6500, 0, .7)), .23, .25) * soft, -30.5, .1, .3)
    # whoever has the tune
    for part in sorted(q for q in P if q.startswith('lead')):
        M = T.meta[part]; x = play(P[part], M['prog'], S, info); lo = 110 if min(n for _, _, n, _ in P[part]) < 55 else 210; db, where_, ec = ROLE[M['role']]
        x = squash(eq(x, ('hp', lo, 0, .7), ('peak', 2400, 1.5, .9), ('high', 8000, 1, .7)), -24, 2.5, .01, .15); y = put(part, x, db, .06, .2, where_); e = echo(y, beat * .75, .45, max(ec, M['echo'])); bus['m'][0] += e; bus['m'][2] += e * .2
    if 'stab' in P: put('stab', tape(eq(play(P['stab'], S['stab']['prog'], S, info), ('hp', 170, 0, .7), ('peak', 2800, 2.5, .9)), 1.6), -24.5, .16, .12)
    if 'timp' in P: put('timp', eq(play(P['timp'], 47, S, info), ('hp', 45, 0, .7)), -27, .1, .22)
    if 'rise' in P: put('rise', tone('rise', P['rise'], S, info), -31, 0, .2)
    if S.get('hum'):
        n = np.arange(L); y = np.zeros(L)
        for h, a in ((1, 1), (2, .8), (3, .5), (5, .35), (8, .18), (11, .1)): f = round(55 * h * L / SR) * SR / L; y += a * np.sin(2 * np.pi * f * n / SR + h)
        put('hum', np.column_stack([y, y]).astype(np.float32) * duck, -34, 0, .02)
    def wet(b): d, v, p = bus[b]; return d + room(eq(v, ('hp', 200, 0, .7)), .55, 7500, .95, preD=.006, seed=3) + room(eq(p, ('hp', 260, 0, .7)), 1.9, 6000, .9, preD=.024, seed=7)
    m = wet('m'); m = ride(m, S, info) if info['auto'] else m; d = wet('d')
    if info['kits']:                                                    # a kit on its own comes forward a little
        g = np.zeros(L, np.float32); st = info['step'] * SR
        for a, b, db in info['kits']: g[int(a * st):int(b * st)] = db + (3 if quiet else 0)
        n = 1440; g = np.convolve(np.concatenate([g[-n:], g, g[:n]]), np.ones(n, np.float32) / n, 'same')[n:-n]; d = d * (10 ** (g / 20))[:, None].astype(np.float32)
    return m + d, S, info, stems

def loud(x):                                                             # LUFS, as the broadcasters count it
    y = eq(x, ('high', 1500, 4, .7)); y = sig.sosfilt(sig.butter(2, 38, 'high', fs=SR, output='sos'), y, axis=0); B = int(.4 * SR); H = int(.1 * SR); c = np.cumsum(np.concatenate([[0], (y ** 2).sum(1)])); p = np.array([(c[i + B] - c[i]) / B for i in range(0, len(y) - B, H)]); l = -.691 + 10 * np.log10(p + 1e-12); g = l[l > -70]; m = -.691 + 10 * np.log10(np.mean(10 ** ((g + .691) / 10))); g = g[g > m - 10]; return -.691 + 10 * np.log10(np.mean(10 ** ((g + .691) / 10)))
def master(x, want=-15.5, top=-1.2):
    x = eq(x, ('hp', 30, 0, .7), ('low', 90, 1, .7), ('peak', 300, -1.5, .8), ('high', 9000, 2, .7)); x = squash(x, 20 * np.log10(np.sqrt((x ** 2).mean()) + 1e-9) + 2, 2, .03, .2)
    for _ in range(3): x = x * 10 ** ((want - loud(x)) / 20); x = limit(x, 10 ** (top / 20))
    return x
def limit(x, top):
    x = np.tanh(x / top * .95) / np.tanh(.95) * top * .5 + x * .5; pk = np.abs(x).max(1); n = int(.003 * SR); m = pk.copy()
    for k in range(-n, n + 1, 12): np.maximum(m, np.roll(pk, k), out=m)                     # one at a time: three minutes of music is too long to hold 25 copies of
    g = np.minimum(1, top / (m + 1e-9)); w = np.hanning(2 * n + 1); w /= w.sum(); e = np.concatenate([g[-4 * n:], g, g[:4 * n]]); r = -env_down(-e); r = np.convolve(r, w, 'same')[4 * n:-4 * n]; return np.clip(x * r[:, None], -top, top).astype(np.float32)
@njit(cache=True, fastmath=True)
def _rel(g, k):
    y = g.copy(); e = 1.0
    for i in range(len(g)):
        e = g[i] if g[i] < e else e + (1 - e) * k
        if e > g[i]: e = g[i]
        y[i] = e
    return y
def env_down(neg): return -_rel((-neg).astype(np.float64), 1 - np.exp(-1 / (.09 * SR)))

def moment(x, win=.4):                                                   # the loudest 0.4 seconds, in LUFS: how loud something short seems
    y = eq(x, ('high', 1500, 4, .7)); y = sig.sosfilt(sig.butter(2, 38, 'high', fs=SR, output='sos'), y, axis=0); B = int(win * SR); c = np.cumsum(np.concatenate([[0], (y ** 2).sum(1)])); return float(max(-.691 + 10 * np.log10((c[i + B] - c[i]) / B + 1e-12) for i in range(0, len(y) - B, 2400)))
def sting(name):                                                         # short ones that are not loops: how it went. win (The House) and lose are written out here; the other campaigns' wins are in score.STINGS
    W = score.STINGS.get(name); S = dict(bpm=W['bpm'] if W else 112 if name == 'win' else 96, swing=0, bar=16); T = Take(); step = 60 / S['bpm'] / 4; secs = W['secs'] if W else 3.1 if name == 'win' else 3.4; info = dict(step=step, len=int(secs * SR))
    if W:
        for (at, ln, ch), top in zip(W['hits'], W['lead'].split()):
            v = voicing(chord(ch), 57); T.add('top', at, ln, note(top), .95)
            for n in v + [v[0] + 12]: T.add('brass', at, ln, n, .98)
        for at, ln, n in W['bass']: T.add('bass', at, ln, n, .95)
        for at in W['kick']: T.add('kick', at, 1, 36, 1)
        for at, v in W['snare'] + [(W['hits'][-1][0], 1)]: T.add('snare', at, 1, 38, v)
        for at in W['cym']: T.add('cym', at, 6, 49, .9)
        for i, n in enumerate(W['run'][1]): T.add('vibes', W['run'][0] + i * .5, 4, n, .7)
        progs = dict(brass=61, bass=36, vibes=11, top=W['top'])
    elif name == 'win':
        for at, ln, ch in ((0, .9, 'Em9'), (3, .9, 'G13'), (6, 1.2, 'A9'), (8, 5.5, 'E7#9')):
            for n in voicing(chord(ch), 57) + [voicing(chord(ch), 57)[0] + 12]: T.add('brass', at, ln, n, .98)
        for at, ln, n in ((0, 1.4, 40), (2, .8, 40), (3, 1.4, 43), (5, .8, 43), (6, 1.2, 45), (7, .8, 46), (8, 6, 40)): T.add('bass', at, ln, n, .95)
        for at in (0, 3, 6, 8): T.add('kick', at, 1, 36, 1)
        for at, v in ((4, .7), (6, .8), (7, .6), (7.5, .8), (8, 1)): T.add('snare', at, 1, 38, v)
        for at in (0, 8): T.add('cym', at, 6, 49, .9)
        for i, n in enumerate((64, 67, 70, 71, 74, 76)): T.add('vibes', 8 + i * .5, 4, n, .7)
        progs = dict(brass=61, bass=36, vibes=11)
    else:
        for at, ln, n in ((0, 2.7, 63), (3, 2.7, 62), (6, 2.7, 61), (9, 6, 60)): T.add('horn', at, ln, n, .92); T.add('horn', at, ln, n - 6, .7)
        for at, ln, n in ((0, 1.5, 39), (3, 1.5, 38), (6, 1.5, 37), (9, 5, 36)): T.add('bass', at, ln, n, .9)
        for at in (0, 3, 6, 9): T.add('kick', at, 1, 36, .8)
        for i in range(5): T.add('timp', 9 + i * .5, 1, 36, .8 - i * .12)
        T.add('cym', 9, 6, 51, .7); progs = dict(horn=59, bass=32, timp=47)
    out = np.zeros((info['len'], 2), np.float32); verb = out.copy()
    for part, notes in T.parts.items():
        drum = part in ('kick', 'snare', 'cym'); x = play(notes, 0 if drum else progs[part], S, info, drum); x = level(x, dict(brass=-19, top=-22, bass=-17, kick=-18, snare=-20, cym=-27, vibes=-24, horn=-19, timp=-20)[part])
        if part == 'horn': x = wah(eq(x, ('hp', 200, 0, .7)), 600, 1900, .35, .6)
        if part in ('brass', 'top'): x = tape(eq(x, ('hp', 170, 0, .7), ('peak', 2800, 2.5, .9)), 1.8)
        out += x; verb += x * (.05 if part in ('bass', 'kick') else .22)
    out += room(verb, 1.5, 6000, .9, preD=.02, seed=9); n = int(.5 * SR); out[-n:] *= np.linspace(1, 0, n)[:, None] ** 2; out[:48] *= np.linspace(0, 1, 48)[:, None]; y = limit(out * 10 ** ((-14 - loud(out)) / 20), 10 ** (-1.2 / 20))
    if W:                                                                # every campaign's win as loud at its loudest as The House's, so that one volume in the game suits them all
        d = HOUSE - moment(y)
        if d > 0: y = limit(y * 10 ** (min(1.5, d) / 20), 10 ** (-1.2 / 20)); d = min(0, HOUSE - moment(y))
        y = y * np.float32(10 ** (d / 20))
    return y
HOUSE = -10.6                                                            # the loudest 0.4 s of the win that The House has had all along, in LUFS

if __name__ == '__main__':
    out = sys.argv[1]; os.makedirs(out, exist_ok=True); names = sys.argv[2:] or list(score.SONGS)
    for n in names:
        if n in ('win', 'lose') or n in score.STINGS: y = sting(n); wavio.write(f'{out}/{n}.wav', SR, (np.clip(y, -1, 1) * 32767).astype(np.int16)); print(n.ljust(10), round(len(y) / SR, 2), 's', round(float(loud(y)), 1), 'LUFS, loudest moment', round(moment(y), 1), ' peak', round(float(20 * np.log10(np.abs(y).max())), 1)); continue
        x, S, info, stems = mix(n); y = master(x, S.get('lufs', -15.5)); wavio.write(f'{out}/{n}.wav', SR, (np.clip(y, -1, 1) * 32767).astype(np.int16)); f = np.abs(np.fft.rfft(y.mean(1))) ** 2; fr = np.fft.rfftfreq(len(y), 1 / SR); tot = f.sum(); bands = [(20, 60), (60, 120), (120, 250), (250, 500), (500, 1000), (1000, 2000), (2000, 4000), (4000, 8000), (8000, 16000)]
        bar = info['bar'] * info['step'] * SR; e = np.sqrt(sig.fftconvolve((y ** 2).mean(1), np.ones(4800) / 4800, 'same').clip(1e-12)); plan = [dict(kind=p['kind'], tr=p['tr'], bar=p['at'], bars=p['bars'], secs=round(p['at'] * bar / SR, 2), db=round(float(20 * np.log10(np.sqrt((y[int(p['at'] * bar):int((p['at'] + p['bars']) * bar)] ** 2).mean()) + 1e-9)), 1)) for p in info['plan']]
        rep = dict(secs=round(len(y) / SR, 2), samples=len(y), bar=bar, bars=info['bars'], bpm=S['bpm'], lufs=round(float(loud(y)), 1), peak=round(float(20 * np.log10(np.abs(y).max())), 1), gap=round(float((e < 10 ** (-52 / 20)).mean() * len(y) / SR), 2), plan=plan, stems={k: round(20 * np.log10(v + 1e-9), 1) for k, v in stems.items()}); json.dump(rep, open(f'{out}/{n}.json', 'w'))
        print(n.ljust(9), f"{len(y) / SR:5.1f}s {S['bpm']} bpm  {rep['lufs']} LUFS  peak {rep['peak']}  bands", ' '.join(f'{10 * np.log10(f[(fr >= a) & (fr < b)].sum() / tot):.0f}' for a, b in bands), ' seam', round(float(np.abs(y[0] - y[-1]).max()), 3), ' quiet', rep['gap'], 's', flush=True)
