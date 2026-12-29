"""The tunes of the cutaway gags: python3 pack_gags.py <folder of mac_*.wav> <app/js/music> [kbps, 24]
   They came as 24 kHz mono, loud and soft by as much as 8 dB. pack.py wants 48 kHz (it counts the loop in samples), so each is brought up to that, set to the level of the game's own tunes (about -15.5 LUFS)
   and held under the top by a limiter. All of it is done on three turns of the loop, of which the middle one is kept, so the seam stays clean. Then pack.py does the rest."""
import sys, os, glob, json, re, subprocess, tempfile, numpy as np, scipy.io.wavfile as w; from scipy.signal import resample_poly
src, dst = sys.argv[1:3]; kb = sys.argv[3] if len(sys.argv) > 3 else '24'; T = tempfile.mkdtemp(); O = T + '/out'; os.makedirs(O)
def lufs(f): return float(re.findall(r'I:\s+(-?[\d.]+) LUFS', subprocess.run(['ffmpeg', '-hide_banner', '-nostats', '-i', f, '-af', 'ebur128', '-f', 'null', '-'], capture_output=True, text=True).stderr)[-1])
for f in sorted(glob.glob(src + '/mac_*.wav')):
    n = os.path.basename(f)[:-4]; sr, x = w.read(f); assert sr == 24000 and x.ndim == 1; x = x.astype(np.float32) / 32768; L = len(x) * 2; y = resample_poly(np.concatenate([x, x, x]), 2, 1).astype(np.float32); w.write(T + '/a.wav', 48000, y); g = 0
    for _ in range(4):                                                  # the limiter takes some of it back, so go round again
        g += -15.5 - lufs(T + '/a.wav' if _ == 0 else T + '/b.wav'); g = min(g, 11); subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-i', T + '/a.wav', '-af', f'volume={g:.2f}dB,alimiter=limit=0.92:level=disabled:attack=4:release=90', '-c:a', 'pcm_f32le', T + '/b.wav'], check=True)
    _, z = w.read(T + '/b.wav'); z = z[L:2 * L]; assert len(z) == L; w.write(f'{O}/{n}.wav', 48000, (np.clip(z, -1, 1) * 32767).astype(np.int16)); i = json.load(open(f[:-4] + '.json')); json.dump({'bar': i.get('bar', 0) * 2}, open(f'{O}/{n}.json', 'w')); print(n, f'{L / 48000:.1f}s gain {g:+.1f} dB, now {lufs(f"{O}/{n}.wav"):.1f} LUFS, seam {abs(float(z[0]) - float(z[-1])):.3f}')
subprocess.run([sys.executable, os.path.join(os.path.dirname(os.path.abspath(__file__)), 'pack.py'), O, dst, kb], check=True)
