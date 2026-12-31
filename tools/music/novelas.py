"""Dust-Up: records the theme songs of the telenovelas (score_novelas.py) with the game's own band (band.py).

    python3 novelas.py <out dir> [names...]

Put this file and score_novelas.py into tools/music, beside band.py and score.py, or say where those are with MUSIC=<that folder>.
Needs what band.py needs: fluidsynth, the FluidR3 GM sound bank, numpy, scipy, mido, numba.
Writes one stereo .wav a song, exactly one loop long, and a .json with the length of a bar, which pack.py passes on to the game."""
import sys, os, json
HERE = os.path.dirname(os.path.abspath(__file__)); MUSIC = os.environ.get('MUSIC', HERE)
sys.path.insert(0, MUSIC); sys.path.insert(0, HERE)
import numpy as np, scipy.io.wavfile as wavio
import score, band, score_novelas

score.GROOVES.update(score_novelas.GROOVES); band.HAND.update(score_novelas.HAND); score_novelas.add(score.SONGS)
NAMES = [f'mac_{n}' for n in range(50, 61)]

if __name__ == '__main__':
    out = sys.argv[1]; os.makedirs(out, exist_ok=True)
    for n in sys.argv[2:] or NAMES:
        x, S, info, stems = band.mix(n); y = band.master(x, S.get('lufs', -15.5)); SR = band.SR
        wavio.write(f'{out}/{n}.wav', SR, (np.clip(y, -1, 1) * 32767).astype(np.int16)); bar = info['bar'] * info['step'] * SR
        rep = dict(secs=round(len(y) / SR, 2), samples=len(y), bar=bar, bars=info['bars'], bpm=S['bpm'], lufs=round(float(band.loud(y)), 1), peak=round(float(20 * np.log10(np.abs(y).max())), 1),
                   plan=[dict(kind=p['kind'], bar=p['at'], bars=p['bars']) for p in info['plan']], stems={k: round(20 * np.log10(v + 1e-9), 1) for k, v in stems.items()})
        json.dump(rep, open(f'{out}/{n}.json', 'w'))
        print(n, f"{len(y) / SR:5.1f}s  {info['bars']} bars  {S['bpm']} bpm  {rep['lufs']} LUFS  peak {rep['peak']}  seam {float(np.abs(y[0] - y[-1]).max()):.3f}", ' '.join(f'{k}:{v:.0f}' for k, v in rep['stems'].items()), flush=True)
