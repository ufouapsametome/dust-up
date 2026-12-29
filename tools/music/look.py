"""A picture of a recording, to check an arrangement without ears: how loud it is, its spectrum, and who plays what when, with the blocks of the form marked.
   python3 look.py <folder of .wav files from band.py> <name> [from seconds] [to seconds]     writes <folder>/<name>.png"""
import sys, os, json, numpy as np, scipy.io.wavfile as w, scipy.signal as sig
import matplotlib; matplotlib.use('Agg'); import matplotlib.pyplot as plt
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__))); import band, score
d, name = sys.argv[1:3]; S = score.SONGS[name]; sr, x = w.read(f'{d}/{name}.wav'); x = x.astype(np.float32) / 32768; R = json.load(open(f'{d}/{name}.json')); T, info = band.arrange(name, S); st = info['step']
fig, ax = plt.subplots(3, 1, figsize=(22, 12), sharex=True, gridspec_kw=dict(height_ratios=[1, 2, 3]))
e = np.sqrt(sig.fftconvolve((x ** 2).mean(1), np.ones(9600) / 9600, 'same').clip(1e-12)); t = np.arange(len(x)) / sr; ax[0].plot(t[::480], 20 * np.log10(e[::480]), lw=.7); ax[0].set_ylim(-40, -5); ax[0].set_ylabel('dB')
for p in R['plan']:
    for a in ax: a.axvline(p['secs'], color='k', lw=.4, alpha=.5)
    ax[0].text(p['secs'] + .3, -8, p['kind'] + (f"^{p['tr']}" if p['tr'] else ''), fontsize=9)
f, tt, Z = sig.stft(x.mean(1), sr, nperseg=4096, noverlap=2048); ax[1].pcolormesh(tt, f[:700], 20 * np.log10(np.abs(Z[:700]) + 1e-6), vmin=-90, vmax=-20, shading='auto', cmap='magma'); ax[1].set_yscale('symlog', linthresh=200); ax[1].set_ylim(30, 8000)
rows = ['kick', 'snare', 'roll', 'hats', 'toms', 'cym', 'perc', 'metal', 'snap', 'timp', 'rise', 'throb', 'pad', 'stab']; y0 = 0; ticks = []
for r in rows:
    if r in T.parts: ax[2].scatter([a * st for a, *_ in T.parts[r]], [y0] * len(T.parts[r]), s=3, marker='|'); ticks.append((y0, r)); y0 += 2
cols = plt.cm.tab20(np.linspace(0, 1, 20)); k = 0
for part in sorted(T.parts):
    if part in rows or part == 'pulse': continue
    c = cols[k % 20]; k += 1
    for a, ln, n, v in T.parts[part]: ax[2].plot([a * st, (a + ln) * st], [y0 + n - 20] * 2, color=c, lw=1.6)
    ax[2].plot([], [], color=c, label=part)
ax[2].legend(ncol=8, fontsize=8, loc='upper center'); ax[2].set_yticks([q for q, _ in ticks]); ax[2].set_yticklabels([q for _, q in ticks], fontsize=7); ax[2].set_xlim(float(sys.argv[3]) if len(sys.argv) > 3 else 0, float(sys.argv[4]) if len(sys.argv) > 4 else len(x) / sr)
plt.tight_layout(); plt.savefig(f'{d}/{name}.png', dpi=70); print(f'{d}/{name}.png')
