"""Dust-Up: the band. Plays score.py on a General MIDI sound bank (FluidR3 GM, MIT licence) through fluidsynth, then does the studio work: wah, tape, echoes, room, a mix and a master.
   python3 band.py <out dir> [names...]     one stereo .wav a tune, exactly one loop long; every echo and tail wraps round, so the end runs into the beginning"""
import warnings; warnings.filterwarnings("ignore")
import sys, os, subprocess, tempfile, re, random, json
import numpy as np, scipy.signal as sig, scipy.io.wavfile as wavio, mido
from numba import njit
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import score
SR = 48000; SF2 = os.environ.get('SF2', '/usr/share/sounds/sf2/FluidR3_GM.sf2')
PC = {'C': 0, 'D': 2, 'E': 4, 'F': 5, 'G': 7, 'A': 9, 'B': 11}
Q = {'': ('d', [0, 4, 7, 12]), 'm': ('m', [0, 3, 7, 12]), 'm7': ('m', [3, 7, 10, 12]), 'm9': ('m', [3, 7, 10, 14]), 'm6': ('m', [3, 7, 9, 14]), 'm7b5': ('m', [3, 6, 10, 12]), 'maj7': ('d', [4, 7, 11, 14]), 'maj9': ('d', [4, 7, 11, 14]),
     '7': ('d', [4, 7, 10, 12]), '9': ('d', [4, 10, 14, 19]), '13': ('d', [4, 10, 14, 21]), '7#9': ('d', [4, 10, 15]), '7b9': ('d', [4, 10, 13, 19])}
VEL = {'X': 1.0, 'x': .76, 'g': .36, 'o': .8}

def pc(s): return (PC[s[0]] + (1 if s[1:] == '#' else -1 if s[1:] == 'b' else 0)) % 12
def chord(c):
    head, _, low = c.partition('/'); m = re.match(r'([A-G][#b]?)(.*)$', head); kind, iv = Q[m.group(2)]; r = pc(m.group(1)); return dict(root=r, bass=pc(low) if low else r, kind='x' if low else kind, iv=iv)
def note(n): m = re.match(r'([A-G][#b]?)(-?\d)$', n); return pc(m.group(1)) + 12 * (int(m.group(2)) + 1) + (12 if n.startswith('B#') else 0)
def voicing(c, lo):
    best = None
    for inv in range(4):
        iv = sorted((c['iv'][i] + (12 if i < inv else 0)) for i in range(len(c['iv']))); base = c['root'] + 12 * 3
        while base + iv[0] < lo: base += 12
        v = [base + q for q in iv]; s = abs(np.mean(v) - (lo + 6)) + .2 * (v[-1] - v[0]);
        if best is None or s < best[0]: best = (s, v)
    return best[1]

class Take:
    """everything that gets played, as (start in steps, length in steps, midi note, velocity 0..1)"""
    def __init__(s): s.parts = {}
    def add(s, part, at, ln, n, v): s.parts.setdefault(part, []).append((at, ln, int(n), float(max(.05, min(1, v)))))

def arrange(name, S):
    bar = S.get('bar', 16); G = score.GROOVES[S['groove']]; T = Take(); rnd = random.Random(name); per = 4 if bar != 12 else 3; step = 60 / S['bpm'] / per
    A = [chord(c) for c in S['A'].split()]; B = [chord(c) for c in S['B'].split()]
    plan = [dict(s='A', drums=1, comp=[0], perc=1), dict(s='A', drums=1, comp=[0, 1], hook='hook', perc=1), dict(s='A', drums=1, comp=[0, 1], hook='hook', stab=1, perc=2, dbl=1), dict(s='B', drums=1, comp=[0, 1], hook='hookB', pad=1, perc=1),
            dict(s='B', drums=1, comp=[0, 1], hook='hookB', pad=1, stab=1, perc=2, dbl=1), dict(s='A', drums=.4, comp=[1], perc=2, tease=1), dict(s='A', drums=1, comp=[0, 1], hook='hook', stab=1, pad=1, perc=2, dbl=1)]
    if len(plan) * 4 * bar * step > 78: plan.pop(4)
    if len(plan) * 4 * bar * step > 78: plan.pop(0)
    for bi, P in enumerate(plan):
        ch = A if P['s'] == 'A' else B; nxt = plan[(bi + 1) % len(plan)]
        for k in range(4):
            at = (bi * 4 + k) * bar; c = ch[k % len(ch)]; last = k == 3
            # drums, with a turn of phrase at the end of every four bars
            pats = {q: v[(k % 2) % len(v)] for q, v in G.items()}
            if last and P['drums'] >= 1 and S['groove'] not in ('dub',): pats.update(rnd.choice(score.FILLS[bar])) if rnd.random() < (.95 if nxt['s'] != P['s'] else .55) else None
            for q, pat in pats.items():
                if P['drums'] < 1 and q in 'SCT' and not (last and q == 'S'): continue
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
            if k == 0 and (bi == 3 or P['s'] == 'B' and plan[bi - 1]['s'] == 'A' or plan[bi - 1].get('tease')): T.add('cym', at, bar, 49, .8)
            if P['perc'] >= 1:
                for q, pat in S.get('perc', {}).items():
                    if P['perc'] == 1 and q in ('conga', 'bongo', 'tamb', 'cowbell') and bi == 0: continue
                    for i, x in enumerate(pat):
                        if x in '.-': continue
                        v = {'h': .8, 'l': .72}.get(x, VEL.get(x, .7)) * (.86 + rnd.random() * .16)
                        n = {'shaker': 70, 'conga': 63 if x == 'h' else 64, 'bongo': 60 if x == 'h' else 61, 'wood': 76 if x == 'h' else 77, 'cowbell': 56, 'tamb': 54, 'clap': 39, 'stomp': 35, 'guiro': 74 if i + 1 < len(pat) and pat[i + 1] == '-' else 73}.get(q)
                        T.add('metal' if q == 'anvil' else 'snap' if q == 'snap' else 'perc', at + i, 1, n or 0, v * (.62 if q in ('shaker', 'tamb') else .8))
            # bass
            bs = S['bass']; ped = bs.get('pedal') if P['s'] == 'A' else None; kind = 'm' if ped else c['kind']; pats = bs.get(kind) or bs.get('m' if kind == 'x' else 'd') or bs['m']; r = pc(ped) if ped else c['bass']; root = r + 24
            while root < 28: root += 12
            toks = pats[k % len(pats)].split(); hold = None
            for i, x in enumerate(toks + ['_']):
                if x == '.': continue
                if hold is not None: T.add('bass', at + hold[0], max(.6, (i - hold[0]) * .92), hold[1], hold[2])
                hold = None
                if i >= bar or x == '_': continue
                if x == 'x': T.add('bass', at + i, .35, root + 12, .38); continue
                n = root + int(x); hold = (i, n if n < 57 else n - 12, .92 if i == 0 else .8 + rnd.random() * .08)
            # chords
            for j in P['comp']:
                if j >= len(S['comps']): continue
                C = S['comps'][j]; pat = C['pat'][k % len(C['pat'])]; v = voicing(c, C['lo']); arpn = 0
                if C.get('power'): b0 = c['root'] + 36; b0 += 12 * (b0 < C['lo'] - 4); v = [b0, b0 + 7] if c['iv'][0] != 3 or True else v
                for i, x in enumerate(pat):
                    if x in '.-': continue
                    ln = 1
                    while i + ln < bar and pat[i + ln] == '-': ln += 1
                    vv = VEL.get(x, .7) * (.9 + rnd.random() * .1); part = f"{C['stem']}{j}"
                    if C.get('arp'): sc = sorted(v + [q + 12 for q in v]); T.add(part, at + i, 1.2, sc[[0, 2, 4, 3, 5, 2, 4, 6][arpn % 8] % len(sc)], vv); arpn += 1; continue
                    for h, n in enumerate(v): T.add(part, at + i + h * .05, (ln if ln > 1 else (.45 if C['stem'] == 'wah' else .7)) * (.6 if x == 'g' else 1), n, vv * (.96 - h * .03))
            # the thing that throbs
            if S.get('pulse'):
                u = S['pulse']; q = c['bass'] + 36
                if q > 45: q -= 12
                for i, x in enumerate(u['pat']):
                    if x in '.-': continue
                    for iv in u['iv']: T.add('pulse', at + i, .55, q + iv, VEL[x] * (1 if i % 4 == 0 else .8)); T.add('throb', at + i, .8, q, VEL[x] * (1 if i % 4 == 0 else .72))
            if S.get('pad') and (P.get('pad') and P['s'] in S['pad']['sec'] or P.get('tease') and 'A' in S['pad']['sec']):
                for n in voicing(c, 60): T.add('pad', at, bar * .98, n, .62)
            if P.get('stab') and S.get('stab') and k % 2 == 1:
                for i, x in enumerate(S['stab']['pat']):
                    if x != '.':
                        for n in voicing(c, 58): T.add('stab', at + i, .8, n, VEL[x] * .92)
            if k == 0 and bi in (0, len(plan) - 1) or k == 0 and P['s'] == 'B' and plan[bi - 1]['s'] == 'A': T.add('timp', at, 6, c['bass'] + 36, .8)
            if last and nxt['s'] == 'B' and P['s'] == 'A':
                for i in range(bar // 2, bar): T.add('timp', at + i, 1, B[0]['bass'] + 36, .22 + .5 * (i - bar // 2) / (bar / 2))
                T.add('rise', at, bar, 0, 1)
        # tunes
        for which, vol, oct_ in ([(P['hook'], 1, 0)] if P.get('hook') else []) + ([('hook', .7, 0)] if P.get('tease') else []):
            H = S[which]; bars = H['A'].split('|'); 
            for k, b in enumerate(bars):
                if P.get('tease') and k in (1, 3): continue
                i = 0
                for tok in b.split():
                    n, d = tok.split(':'); d = int(d)
                    if n != '-':
                        for pi in range(len(H['prog']) if P.get('dbl') else 1): T.add(f'lead{which}{pi}', (bi * 4 + k) * bar + i, d * (.94 if d > 2 else .8), note(n) - H.get('down', 0) + (12 if pi and H['prog'][pi] in (9, 14) else 0), (.95 if i % 4 == 0 or d > 3 else .82) * vol * (1 if pi == 0 else .72))
                    i += d
    return T, dict(bars=len(plan) * 4, bar=bar, step=step, plan=plan)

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
    h = ir(secs, bright, **o); L = len(x); H = np.zeros((L, 2), np.float32)
    for i in range(0, len(h), L): q = h[i:i + L]; H[:len(q)] += q
    y = np.fft.irfft(np.fft.rfft(x, axis=0) * np.fft.rfft(H, axis=0), L, axis=0).astype(np.float32); return y * wet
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

def mix(name):
    S = score.SONGS[name]; T, info = arrange(name, S); info['len'] = L = int(round(info['bars'] * info['bar'] * info['step'] * SR)); P = T.parts; kit = S.get('kit', 0); beat = info['step'] * (4 if info['bar'] != 12 else 3)
    out = np.zeros((L, 2), np.float32); verb = np.zeros((L, 2), np.float32); plate = np.zeros((L, 2), np.float32); stems = {}
    def put(n, x, db, small=0, big=0, p=0):
        x = level(x, db); x = x if not p else x * np.array([1 - max(0, p), 1 + min(0, p)], np.float32) * 1.1; stems[n] = x; nonlocal out, verb, plate; out += x; verb += x * small; plate += x * big; return x
    # the kit
    k = level(play(P['kick'], kit, S, info, True), -20) + level(tone('kick', P['kick'], S, info), -20.5); k = tape(eq(k, ('hp', 34, 0, .7), ('peak', 62, 3, 1), ('peak', 320, -4, 1), ('peak', 3600, 3, 1)), 1.4); kick = put('kick', k, -17.5 if S['groove'] not in ('brush', 'chase') else -22, .02)
    duck = 1 - .5 * np.clip(env(kick.mean(1), .002, .11) / (np.percentile(env(kick.mean(1), .002, .11), 99) + 1e-6), 0, 1)[:, None].astype(np.float32); soft = 1 - (1 - duck) * .55
    if 'snare' in P: s = level(play(P['snare'], kit, S, info, True), -20); s = s + (level(tone('snare', P['snare'], S, info), -24) if S['groove'] not in ('brush', 'chase', 'dub') and any(n == 38 for _, _, n, _ in P['snare']) else 0); put('snare', squash(eq(s, ('hp', 130, 0, .7), ('peak', 210, 2, 1), ('high', 6000, 2.5, .7)), -26, 3, .008, .09), -19.5 if S['groove'] not in ('brush', 'chase') else -24, .2, .05)
    if 'hats' in P: put('hats', eq(play(P['hats'], kit, S, info, True), ('hp', 420, 0, .7), ('high', 9000, 2, .7)), -31, .05, 0, .16)
    if 'toms' in P: put('toms', eq(play(P['toms'], kit, S, info, True), ('hp', 60, 0, .7), ('peak', 420, -4, 1), ('peak', 110, 3, 1)), -21, .16, .03)
    if 'cym' in P: put('cym', eq(play(P['cym'], kit, S, info, True), ('hp', 500, 0, .7)), -29, .1)
    if 'perc' in P: put('perc', eq(play(P['perc'], 0, S, info, True), ('hp', 180, 0, .7), ('high', 7000, 1.5, .7)), -28.5, .12, .02, -.2)
    if 'metal' in P: put('metal', tone('metal', P['metal'], S, info), -30, .1, .12)
    if 'snap' in P: put('snap', tone('snap', P['snap'], S, info), -27, .22)
    # the bass, and the thing that throbs under it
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
        if C['stem'] == 'wah': x = eq(wah(eq(x, ('hp', 160, 0, .7)), 430 if C['lo'] < 50 else 520, 2300), ('peak', 1500, 2, .8), ('hp', 190, 0, .7)); put(part, x * soft, -26.5, .07, .02, where[j])
        elif C['stem'] == 'gtr': x = eq(x, ('hp', 150 if not C.get('power') else 85, 0, .7), ('peak', 380, -2.5, 1), ('peak', 2600, 2, 1)); x = tape(x, 2.2) if C.get('power') else x; put(part, x * soft, -28, .12, .05, where[j])
        elif C['stem'] == 'twang': x = sway(eq(x, ('hp', 90, 0, .7), ('peak', 2200, 3, 1)), 5.4, .5, 0); put(part, x, -25.5, .1, .3, where[j])
        elif C['stem'] == 'arp': put(part, eq(x, ('hp', 260, 0, .7), ('lp', 5200, 0, .7)) * soft, -31, .1, .14, where[j])
        else: x = sway(eq(x, ('hp', 170, 0, .7), ('peak', 420, -2, 1), ('peak', 1900, 1.5, 1)), 1 / (beat * 1.0), .34); put(part, x * soft, -26.5, .1, .06, where[j])
        if C.get('echo'): e = echo(stems[part], beat * .75, .5, .55); out += e; plate += e * .15
    if 'pad' in P: x = play(P['pad'], S['pad']['prog'], S, info); put('pad', sway(eq(x, ('hp', 230, 0, .7), ('lp', 6500, 0, .7)), .23, .25) * soft, -30.5, .1, .3)
    # whoever has the tune
    for part in sorted(q for q in P if q.startswith('lead')):
        which, i = part[4:-1], int(part[-1]); H = S[which]; x = play(P[part], H['prog'][i], S, info); lo = 110 if min(n for _, _, n, _ in P[part]) < 55 else 210
        x = squash(eq(x, ('hp', lo, 0, .7), ('peak', 2400, 1.5, .9), ('high', 8000, 1, .7)), -24, 2.5, .01, .15); y = put(part, x, -21.5 - (5.5 if i else 0), .06, .2, 0 if i == 0 else .3); e = echo(y, beat * .75, .45, .42 if H.get('echo') else .17); out += e; plate += e * .2
    if 'stab' in P: put('stab', tape(eq(play(P['stab'], S['stab']['prog'], S, info), ('hp', 170, 0, .7), ('peak', 2800, 2.5, .9)), 1.6), -24.5, .16, .12)
    if 'timp' in P: put('timp', eq(play(P['timp'], 47, S, info), ('hp', 45, 0, .7)), -27, .1, .22)
    if 'rise' in P: put('rise', tone('rise', P['rise'], S, info), -31, 0, .2)
    if S.get('hum'):
        n = np.arange(L); y = np.zeros(L)
        for h, a in ((1, 1), (2, .8), (3, .5), (5, .35), (8, .18), (11, .1)): f = round(55 * h * L / SR) * SR / L; y += a * np.sin(2 * np.pi * f * n / SR + h)
        put('hum', np.column_stack([y, y]).astype(np.float32) * duck, -34, 0, .02)
    out += room(eq(verb, ('hp', 200, 0, .7)), .55, 7500, .95, preD=.006, seed=3) + room(eq(plate, ('hp', 260, 0, .7)), 1.9, 6000, .9, preD=.024, seed=7)
    return out, S, info, stems

def loud(x):                                                             # LUFS, as the broadcasters count it
    y = eq(x, ('high', 1500, 4, .7)); y = sig.sosfilt(sig.butter(2, 38, 'high', fs=SR, output='sos'), y, axis=0); B = int(.4 * SR); H = int(.1 * SR); c = np.cumsum(np.concatenate([[0], (y ** 2).sum(1)])); p = np.array([(c[i + B] - c[i]) / B for i in range(0, len(y) - B, H)]); l = -.691 + 10 * np.log10(p + 1e-12); g = l[l > -70]; m = -.691 + 10 * np.log10(np.mean(10 ** ((g + .691) / 10))); g = g[g > m - 10]; return -.691 + 10 * np.log10(np.mean(10 ** ((g + .691) / 10)))
def master(x, want=-15.5, top=-1.2):
    x = eq(x, ('hp', 30, 0, .7), ('low', 90, 1, .7), ('peak', 300, -1.5, .8), ('high', 9000, 2, .7)); x = squash(x, 20 * np.log10(np.sqrt((x ** 2).mean()) + 1e-9) + 2, 2, .03, .2)
    for _ in range(3): x = x * 10 ** ((want - loud(x)) / 20); x = limit(x, 10 ** (top / 20))
    return x
def limit(x, top):
    x = np.tanh(x / top * .95) / np.tanh(.95) * top * .5 + x * .5; pk = np.abs(x).max(1); n = int(.003 * SR); m = np.maximum.reduce([np.roll(pk, k) for k in range(-n, n + 1, 12)]); g = np.minimum(1, top / (m + 1e-9)); w = np.hanning(2 * n + 1); w /= w.sum(); e = np.concatenate([g[-4 * n:], g, g[:4 * n]]); r = -env_down(-e); r = np.convolve(r, w, 'same')[4 * n:-4 * n]; return np.clip(x * r[:, None], -top, top).astype(np.float32)
@njit(cache=True, fastmath=True)
def _rel(g, k):
    y = g.copy(); e = 1.0
    for i in range(len(g)):
        e = g[i] if g[i] < e else e + (1 - e) * k
        if e > g[i]: e = g[i]
        y[i] = e
    return y
def env_down(neg): return -_rel((-neg).astype(np.float64), 1 - np.exp(-1 / (.09 * SR)))

def sting(name):                                                         # two short ones that are not loops: how it went
    S = dict(bpm=112 if name == 'win' else 96, swing=0, bar=16); T = Take(); step = 60 / S['bpm'] / 4; secs = 3.1 if name == 'win' else 3.4; info = dict(step=step, len=int(secs * SR))
    if name == 'win':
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
        drum = part in ('kick', 'snare', 'cym'); x = play(notes, 0 if drum else progs[part], S, info, drum); x = level(x, dict(brass=-19, bass=-17, kick=-18, snare=-20, cym=-27, vibes=-24, horn=-19, timp=-20)[part])
        if part == 'horn': x = wah(eq(x, ('hp', 200, 0, .7)), 600, 1900, .35, .6)
        if part == 'brass': x = tape(eq(x, ('hp', 170, 0, .7), ('peak', 2800, 2.5, .9)), 1.8)
        out += x; verb += x * (.05 if part in ('bass', 'kick') else .22)
    out += room(verb, 1.5, 6000, .9, preD=.02, seed=9); n = int(.5 * SR); out[-n:] *= np.linspace(1, 0, n)[:, None] ** 2; out[:48] *= np.linspace(0, 1, 48)[:, None]; return limit(out * 10 ** ((-14 - loud(out)) / 20), 10 ** (-1.2 / 20))

if __name__ == '__main__':
    out = sys.argv[1]; os.makedirs(out, exist_ok=True); names = sys.argv[2:] or list(score.SONGS); rep = {}
    for n in names:
        if n in ('win', 'lose'): y = sting(n); wavio.write(f'{out}/{n}.wav', SR, (np.clip(y, -1, 1) * 32767).astype(np.int16)); print(n, round(len(y) / SR, 2), 's', round(float(loud(y)), 1), 'LUFS'); continue
        x, S, info, stems = mix(n); y = master(x); wavio.write(f'{out}/{n}.wav', SR, (np.clip(y, -1, 1) * 32767).astype(np.int16)); f = np.abs(np.fft.rfft(y.mean(1))) ** 2; fr = np.fft.rfftfreq(len(y), 1 / SR); tot = f.sum(); bands = [(20, 60), (60, 120), (120, 250), (250, 500), (500, 1000), (1000, 2000), (2000, 4000), (4000, 8000), (8000, 16000)]
        rep[n] = dict(secs=round(len(y) / SR, 2), samples=len(y), lufs=round(float(loud(y)), 1), peak=round(float(20 * np.log10(np.abs(y).max())), 1)); print(n.ljust(9), f"{len(y) / SR:5.1f}s {S['bpm']} bpm  {rep[n]['lufs']} LUFS  peak {rep[n]['peak']}  bands", ' '.join(f'{10 * np.log10(f[(fr >= a) & (fr < b)].sum() / tot):.0f}' for a, b in bands), ' seam', round(float(np.abs(y[0] - y[-1]).max()), 3), flush=True)
