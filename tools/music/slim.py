"""Records tunes from their notes and packs each one as small as it can be while it still sounds good. This is how every tune that the game's own band plays gets into the app since 10.0.

    python3 slim.py add <names...>               a new tune, or one whose notes have changed: records it, packs it and puts it into app/js/music. Its notes stand in score.py or a file beside it (SONGS), or in bonus_music.py (T)
    python3 slim.py record <out>  [names...]     all 70 tunes again (the 57 of 10.0 and the 13 of the bonus levels), or some of them, into <out>/music; two at a time. Stopped halfway? Run it again: what is finished stays
    python3 slim.py finish <out>                 reads all 70 back, compares them with known.json, and makes a listening test (Listen first.mp3) and a zip
    python3 slim.py swap <folder>                puts recordings made elsewhere into the game, those of such a zip for example, if every one of them passes the same checks

What happens to a tune:
  1. band.py plays it from its notes (bonus_music.py those of the bonus levels). For a tune that has not changed, known.json says how long it has to be, to the sample, and holds six seconds of it, which the new recording has to match
  2. a quarter of a second of its end goes in front and .3 seconds of its beginning behind, so that the loop points sit in sound that is the same on both sides
  3. it is packed as Opus at 20, 22, 24 ... kbit/s, and zimtohrli, a model of human hearing, compares each with the studio recording (5: no difference at all). The lowest rate that reaches TARGET on average, and
     misses it nowhere by more than SLACK in any ten seconds, wins. TARGET is what the plainest music in the game, the tune of the Far Side map, scored in 9.9 (4.38). Most tunes end up at 24 to 28
  4. it is written as app/js/music/<name>.js, one line: Sound.tape('<name>',<length of the loop in samples>,'<the Ogg Opus file as base64>',<length of a bar in seconds>);
It can't be heard from here. Ask the owner to listen, with headphones. If a tune sounds thin or watery to them: TARGET=4.6 python3 slim.py add <name> gives it more room.

Needs fluidsynth, the FluidR3 GM sound bank and ffmpeg with libopus (apt: fluidsynth fluid-soundfont-gm ffmpeg) and mido, numpy, scipy, numba, zimtohrli (pip). Up to 2.1 GB of memory and about three minutes for each tune, most of it for the comparing."""
import warnings; warnings.filterwarnings('ignore')
import sys, os, json, re, base64, subprocess, tempfile, time, zipfile, csv
HERE = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, HERE)
import numpy as np, scipy.io.wavfile as wavio
from scipy.signal import resample_poly
from concurrent.futures import ProcessPoolExecutor, as_completed
TARGET, SLACK, LOWEST, PRE, SR, SAME = float(os.environ.get('TARGET', 4.40)), .20, 20, 12000, 48000, .975          # SAME: the same recording, packed twice, is at least this much alike below 1 kHz. One instrument played a little differently comes to .97 or less
TODAY = json.load(open(os.path.join(HERE, 'known.json'))); NAMES = list(TODAY)

def players():                                                          # the band with all its scores; only what records needs them
    import score, band, quick, rectall_music, score_novelas
    score.GROOVES.update(score_novelas.GROOVES); band.HAND.update(score_novelas.HAND)
    if 'mac_50' not in score.SONGS: score_novelas.add(score.SONGS)
    quick.go(); return band
def ff(*a): subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', *a], check=True)
def opus(wav, ogg, kb): ff('-i', wav, '-c:a', 'libopus', '-b:a', f'{kb}k', '-vbr', 'on', '-application', 'audio', '-map_metadata', '-1', ogg)
def sound(f): 
    d = subprocess.run(['ffmpeg', '-loglevel', 'error', '-i', f, '-f', 'f32le', '-ac', '2', '-ar', str(SR), '-'], capture_output=True, check=True).stdout; return np.frombuffer(d, np.float32).reshape(-1, 2)
def places(L): n = 10 * SR; return [*range(0, L - n, n), L - n]          # every ten seconds
def likeness(a, b):                                                     # ten seconds at a time from beginning to end, left and right apart
    import zimtohrli; n = 10 * SR; return [float(np.mean([zimtohrli.mos_from_signals(a[s:s + n, c].copy(), b[s:s + n, c].copy()) for c in (0, 1)])) for s in places(min(len(a), len(b)))]
def lag(a, b, near=960):                                                # how many samples b lies behind a, and how alike they are there
    a = a - a.mean(); b = b - b.mean(); m = len(a) - 2 * near; w = b[near:near + m]; best = (-2, 0)
    n = 1 << int(np.ceil(np.log2(len(a) + m))); c = np.fft.irfft(np.fft.rfft(a, n) * np.conj(np.fft.rfft(w, n)), n)[:2 * near + 1]; e = np.concatenate([[0], np.cumsum(a.astype(np.float64) ** 2)]); s = np.sqrt((e[m:m + 2 * near + 1] - e[:2 * near + 1]) * (w ** 2).sum()) + 1e-12; k = int(np.argmax(c / s)); return near - k, float((c / s)[k])

def studio(n):                                                          # the recording as it leaves the band, 16 bit, exactly one turn of its loop, and how long a bar of it is
    import bonus_music
    if n in bonus_music.T:                                              # the thirteen tunes of the bonus levels have a score and a band of their own (10.1)
        d = tempfile.mkdtemp(); bonus_music.render(bonus_music.T[n](), d); y = wavio.read(f'{d}/{n}.wav')[1].copy(); bar = round(json.load(open(f'{d}/{n}.json'))['bar'] / SR, 6)
        for f in os.listdir(d): os.remove(f'{d}/{f}')
        os.rmdir(d); return y, bar
    band = players(); x, S, info, _ = band.mix(n); y = band.master(x, S.get('lufs', -15.5)); return (np.clip(y, -1, 1) * 32767).astype(np.int16), round(info['bar'] * info['step'], 6)
def one(n, out, new=False):
    t0 = time.time(); want = dict(TODAY.get(n) or dict(what=n, bytes=0, setting=36)); y, bar = studio(n)
    k = (0, 1.0)
    if 'snip' in want and not new:
        assert len(y) == want['samples'], f"{n}: {len(y)} samples, the game's has {want['samples']}"; assert abs(bar - want['bar']) < 2e-6, f"{n}: a bar of {bar} s, the game's has {want['bar']}"
        old = np.frombuffer(base64.b64decode(want['snip']), np.int8).astype(np.float32); s0 = want['at']; now = resample_poly(y[s0:s0 + 6 * SR].astype(np.float32).mean(1), 1, 24); k = lag(now, old[:len(now)], 40); assert k[1] > SAME + .005 and abs(k[0]) <= 2, f'{n}: this is not the recording in the game (alike {k[1]:.3f}, {k[0]} off)'
    d = tempfile.mkdtemp(); w = f'{d}/a.wav'; full = np.concatenate([y[-PRE:], y, y[:PRE + 2400]]); wavio.write(w, SR, full); ref = full.astype(np.float32) / 32768; tried = {}
    def rate(kb):
        if kb not in tried: o = f'{d}/{kb}.ogg'; opus(w, o, kb); q = likeness(ref, sound(o)); tried[kb] = (float(np.mean(q)), min(q), os.path.getsize(o), q)
        return tried[kb]
    good = lambda kb: rate(kb)[0] >= TARGET and rate(kb)[1] >= TARGET - SLACK
    cap = (36 if TARGET <= 4.4 else 64) if new else want['setting']; pick = next((kb for kb in range(LOWEST, cap, 2) if good(kb)), cap); q, low, _, parts = rate(pick); was = rate(cap); data = open(f'{d}/{pick}.ogg', 'rb').read()
    open(f'{out}/music/{n}.js', 'w').write(f"Sound.tape('{n}',{len(y)},'{base64.b64encode(data).decode()}',{bar});\n")
    s = int(places(len(ref))[int(np.argmin(parts))]); a, b = (sound(f'{d}/{k}.ogg')[s:s + 9 * SR] for k in (cap, pick)); os.makedirs(f'{out}/clips', exist_ok=True); np.savez_compressed(f'{out}/clips/{n}.npz', old=(a.clip(-1, 1) * 32767).astype(np.int16), new=(b.clip(-1, 1) * 32767).astype(np.int16))          # its weakest ten seconds, for the listening test
    for f in os.listdir(d): os.remove(f'{d}/{f}')
    os.rmdir(d); return dict(name=n, what=want['what'], today_bytes=want['bytes'], today_made_again_bytes=was[2], new_bytes=len(data), today_setting=cap, new_setting=pick, today_score=round(was[0], 2), new_score=round(q, 2), new_worst_moment=round(low, 2), same_tune=round(k[1], 3), seconds_of_work=round(time.time() - t0), known=entry(y, want['what'], bar, len(data), pick))

def record(out, names):
    os.makedirs(f'{out}/music', exist_ok=True); rf = f'{out}/report.json'; R = json.load(open(rf)) if os.path.exists(rf) else {}; todo = [n for n in names if n not in R or not os.path.exists(f'{out}/music/{n}.js')]; bad = [n for n in names if n not in TODAY]; assert not bad, f'not one of the 70 (use add for a new one): {bad}'
    print(len(names) - len(todo), 'done already,', len(todo), 'to go', flush=True); miss = {}
    with ProcessPoolExecutor(min(2, os.cpu_count() or 1)) as ex:
        F = {ex.submit(one, n, out): n for n in todo}
        for i, f in enumerate(as_completed(F)):
            try: r = f.result()
            except Exception as e: miss[F[f]] = repr(e); print('PROBLEM', F[f], repr(e)[:300], flush=True); continue
            del r['known']; R[r['name']] = r; json.dump(R, open(rf + '.new', 'w'), indent=1); os.replace(rf + '.new', rf); print(f"{len(R):3} {r['name']:11} {r['today_setting']} -> {r['new_setting']} kbit/s, {r['today_bytes'] / 1000:.0f} -> {r['new_bytes'] / 1000:.0f} KB, sounds {r['new_score']:.2f} (today {r['today_score']:.2f}), {r['seconds_of_work']} s", flush=True)
    print('finished' if not miss else f'finished, but these went wrong: {miss}', flush=True)

def wrong(n, path):
    """Reads a finished file back the way the game does and compares it with known.json. What is wrong with it, or nothing"""
    t = TODAY[n]; bad = []; s = open(path, encoding='ascii').read(); m = re.fullmatch(r"Sound\.tape\('([a-z0-9_]+)',(\d+),'([A-Za-z0-9+/=]+)',([\d.]+)\);\n", s)
    if not m or m.group(1) != n or int(m.group(2)) != t['samples'] or abs(float(m.group(4)) - t['bar']) > 2e-6: return ['the line is not as it should be']
    d = tempfile.mkdtemp(); data = base64.b64decode(m.group(3)); open(d + '/a.ogg', 'wb').write(data); x = sound(d + '/a.ogg'); os.remove(d + '/a.ogg'); os.rmdir(d); need = t['samples'] + 2 * PRE + 2400
    if abs(len(x) - need) > 1000: return [f'{len(x)} samples, {need} wanted']
    old = np.frombuffer(base64.b64decode(t['snip']), np.int8).astype(np.float32); s0 = t['at'] + PRE; k = lag(resample_poly(x[s0:s0 + 6 * SR].mean(1), 1, 24), old, 40)
    if k[1] < SAME or abs(k[0]) > 2: bad.append(f'not the recording in the game: alike {k[1]:.3f}, {k[0]} off')
    a = x[PRE:PRE + t['samples']]; j = float(np.sqrt((x[:4800] ** 2).mean()) - np.sqrt((x[t['samples']:t['samples'] + 4800] ** 2).mean())); db = float(20 * np.log10(np.sqrt((a ** 2).mean()) + 1e-9))
    if abs(j) > .02: bad.append(f'the loop does not close: {j:.3f}')
    if abs(db - t['level']) > .6: bad.append(f"{db - t['level']:+.1f} dB against the game")
    if len(data) > t['bytes'] * 1.01: bad.append('bigger than in the game')
    return bad

def swap(src):
    """Puts finished recordings into the game: src holds music/<name>.js, and report.csv if there is one. All or nothing"""
    import shutil; F = sorted(f[:-3] for f in os.listdir(src + '/music') if f.endswith('.js')); strange = [n for n in F if n not in TODAY]; missing = [n for n in NAMES if n not in F]; bad = {n: w for n in F if n in TODAY for w in [wrong(n, f'{src}/music/{n}.js')] if w}; app = os.path.join(HERE, '..', '..', 'app', 'js', 'music')
    print(len(F), 'recordings;', 'missing: ' + ', '.join(missing) if missing else 'none missing;', 'not known: ' + ', '.join(strange) if strange else 'all known;', f'something wrong: {bad}' if bad else 'nothing wrong')
    if strange or bad: return 1
    rate = {r['name']: int(r['new_setting']) for r in csv.DictReader(open(src + '/report.csv'))} if os.path.exists(src + '/report.csv') else {}; a = b = 0
    for n in F: f = f'{src}/music/{n}.js'; s = open(f).read(); size = len(s.split("'")[3]) * 3 // 4; a += TODAY[n]['bytes']; b += size; TODAY[n].update(bytes=size, setting=rate.get(n, TODAY[n]['setting'])); shutil.copy(f, f'{app}/{n}.js')
    keep(); print(f'swapped in: {a / 1e6:.1f} -> {b / 1e6:.1f} MB'); return 0

def finish(out):
    R = json.load(open(f'{out}/report.json')); missing = [n for n in NAMES if n not in R]; assert not missing, f'not recorded yet: {missing}'; bad = [(n, w) for n in NAMES for w in wrong(n, f'{out}/music/{n}.js')]
    a, b = sum(R[n]['today_bytes'] for n in NAMES), sum(R[n]['new_bytes'] for n in NAMES); print(f'{len(NAMES)} tunes: {a / 1e6:.1f} MB today, {b / 1e6:.1f} MB now, {(a - b) / 1e6:.1f} MB saved'); print('lowest scores:', ', '.join(f"{r['name']} {r['new_score']}" for r in sorted(R.values(), key=lambda r: r['new_score'])[:6])); print('PROBLEMS:' if bad else 'no problems', bad or '')
    with open(f'{out}/report.csv', 'w', newline='') as f: c = csv.DictWriter(f, list(next(iter(R.values())))); c.writeheader(); c.writerows(R[n] for n in NAMES)
    # the listening test: the six that changed most. Each passage twice, as it is in the game today and as it would be
    pick = sorted(NAMES, key=lambda n: R[n]['new_score'] - R[n]['today_score'])[:6]; L = []; at = 0; T = ['Listen first.mp3: put on headphones. Six passages, the ones that changed most. Each comes twice: first as in the game today, then smaller.', '']
    for n in pick:
        z = np.load(f'{out}/clips/{n}.npz')
        for k, l in (('old', 'as in the game today'), ('new', 'smaller')):
            c = z[k].astype(np.float32); r = np.linspace(0, 1, 2400)[:, None]; c[:2400] *= r; c[-2400:] *= r[::-1]; T.append(f"{int(at // 60)}:{int(at % 60):02}  {R[n]['what']} ({n}), {l}"); L += [c, np.zeros((int((.7 if k == 'old' else 1.6) * SR), 2), np.float32)]; at += len(L[-2]) / SR + len(L[-1]) / SR
    wavio.write(f'{out}/listen.wav', SR, np.concatenate(L).astype(np.int16)); ff('-i', f'{out}/listen.wav', '-c:a', 'libmp3lame', '-b:a', '320k', f'{out}/Listen first.mp3'); os.remove(f'{out}/listen.wav'); open(f'{out}/Listen first.txt', 'w').write('\n'.join(T) + '\n'); print('\n'.join(T))
    if bad: print('No zip: solve the problems first.'); return 1
    with zipfile.ZipFile(f'{out}/Dust-Up smaller music.zip', 'w', zipfile.ZIP_DEFLATED, compresslevel=9) as z:
        for n in NAMES: z.write(f'{out}/music/{n}.js', f'music/{n}.js')
        z.write(f'{out}/report.csv', 'report.csv'); z.write(f'{out}/Listen first.txt', 'Listen first.txt')
        for f in ('slim.py', 'quick.py', 'known.json'): z.write(os.path.join(HERE, f), 'how it was made/' + f)
    print('ready:', f'{out}/Dust-Up smaller music.zip', round(os.path.getsize(f'{out}/Dust-Up smaller music.zip') / 1e6, 1), 'MB'); return 0

def ready():                                                            # says what is missing instead of falling over it
    import shutil, importlib.util; apt = [p for p, c in (('fluidsynth', 'fluidsynth'), ('ffmpeg', 'ffmpeg')) if not shutil.which(c)]; bank = os.environ.get('SF2', '/usr/share/sounds/sf2/FluidR3_GM.sf2')
    if not os.path.exists(bank): apt.append('fluid-soundfont-gm')
    pip = [m for m in ('mido', 'numpy', 'scipy', 'numba', 'zimtohrli') if importlib.util.find_spec(m) is None]
    if apt or pip: sys.exit('Missing.' + (f" apt-get install -y {' '.join(apt)}" if apt else '') + (f"   pip install --break-system-packages {' '.join(pip)}" if pip else ''))
    if 'libopus' not in subprocess.run(['ffmpeg', '-hide_banner', '-encoders'], capture_output=True, text=True).stdout: sys.exit('This ffmpeg cannot write Opus (libopus). Install the one from apt.')
    if os.path.getsize(bank) != 148398306: print('Careful: this is not the FluidR3_GM.sf2 the game was recorded with (148,398,306 bytes). The check against the game will say whether it matters.')

def keep(): json.dump(TODAY, open(os.path.join(HERE, 'known.json'), 'w'), ensure_ascii=False, indent=0)
def entry(y, what, bar, size, setting):                                 # what known.json has to know about a tune, from the studio recording: how long, how loud, how big, and six seconds of it
    a = y.astype(np.float32) / 32768; L = len(a); at = (L // 3) // 24 * 24; q = resample_poly(a[at:at + 6 * SR].mean(1), 1, 24); q = (q / np.abs(q).max() * 127).round().astype(np.int8)
    return dict(what=what, samples=L, bar=bar, bytes=size, setting=setting, level=round(float(20 * np.log10(np.sqrt((a ** 2).mean()))), 2), at=at, snip=base64.b64encode(q.tobytes()).decode())

def add(names):
    import shutil; out = tempfile.mkdtemp(); os.makedirs(out + '/music'); app = os.path.join(HERE, '..', '..', 'app', 'js', 'music')
    with ProcessPoolExecutor(min(2, len(names), os.cpu_count() or 1)) as ex:          # two at a time (10.1)
        for n, f in [(n, ex.submit(one, n, out, True)) for n in names]:
            r = f.result(); shutil.copy(f'{out}/music/{n}.js', f'{app}/{n}.js'); TODAY[n] = r['known']; keep(); print(f"{n}: {r['new_setting']} kbit/s, {r['new_bytes'] / 1000:.0f} KB, sounds {r['new_score']:.2f} of 5, at its weakest {r['new_worst_moment']:.2f}. It is in app/js/music. Listen to it, or have the owner listen", flush=True)
    shutil.rmtree(out)

if __name__ == '__main__':
    if len(sys.argv) < 3 or sys.argv[1] not in ('add', 'record', 'finish', 'swap'): sys.exit(__doc__)
    if sys.argv[1] == 'swap': sys.exit(swap(os.path.abspath(sys.argv[2])))
    ready()
    if sys.argv[1] == 'add': add(sys.argv[2:]); sys.exit()
    out = os.path.abspath(sys.argv[2]); os.makedirs(out, exist_ok=True)
    if sys.argv[1] == 'record': record(out, sys.argv[3:] or NAMES)
    else: sys.exit(finish(out))
