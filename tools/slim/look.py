"""What the slimming tools share: what a phone shows of a picture, how close a smaller file comes to the original there, how much of its texture is left, and the recipe for putting the grain back.

Needs: numpy, opencv-python-headless, Pillow 12 or later (it brings the AVIF encoder), ssimulacra2 (pip install --break-system-packages numpy opencv-python-headless pillow ssimulacra2).

SCORE. SSIMULACRA 2, on the canvas of the biggest phone (1994 by 896; the game never draws more than two pixels to a CSS pixel), with the camera at its closest. 100 is identical. At 80 nobody sees a difference even side by side;
at 70 it takes the original next to it. At arm's length a picture scores 8 to 16 points higher than on the canvas. The cutaways of 10.0 are made for 50."""
import io, os, subprocess, tempfile, numpy as np, cv2
from PIL import Image
CANVAS = (1994, 896); H = 540; NARROW = 1080                            # the same numbers as in macabre_player.js: a gag's stage is 540 high and at least 1080 wide
SHAPES = (2.0, 2.111, 2.167, 2.222, 2.333)                              # screens, from 2:1 to 21:9. Narrower ones get black bars above and below
clamp = lambda v, a, b: max(a, min(b, v)); lerp = lambda a, b, t: a + (b - a) * t

def view(p, u, cw, ch, iw, ih):
    """view() of macabre_player.js: which part of the picture is on the screen at u (0 to 1) of the camera's way, as shares of the picture, and how many pixels of canvas it fills"""
    W, VH = cw / 2, ch / 2; z = min(VH / H, W / NARROW); SW = min(W / z, 1400); fl = p.get('floor'); fl = fl if fl is not None else min(1, iw * 9 / 16 / ih) if iw / ih < 1.6 else 1
    foot = ih * fl; bw = min(iw, foot * SW / H); bh = bw * H / SW; F, T = p['from'], p['to']; zz = max(1, lerp(F[2], T[2], u)); w, h = bw / zz, bh / zz
    x = clamp(lerp(F[0], T[0], u) * iw, w / 2, iw - w / 2) - w / 2; y = clamp(lerp(F[1], T[1], u) * ih, h / 2, foot - h / 2) - h / 2; return x / iw, y / ih, w / iw, h / ih, round(SW * z * 2), round(H * z * 2)
def closest(p, size): return view(p, 1 if p['to'][2] >= p['from'][2] else 0, *CANVAS, *size)
def shot(im, r): x, y, w, h, cw, ch = r; W, Hh = im.size; return im.resize((cw, ch), Image.LANCZOS if w * W > cw else Image.BICUBIC, box=(x * W, y * Hh, (x + w) * W, (y + h) * Hh))
def seen(panels, size):
    """the part of a picture that is ever on any phone, over all its scenes and the whole way of the camera: x0, x1, y0, y1 as shares"""
    b = [view(p, u, round(896 * s), 896, *size)[:4] for p in panels for s in SHAPES for u in np.linspace(0, 1, 21)]; return min(q[0] for q in b), max(q[0] + q[2] for q in b), min(q[1] for q in b), max(q[1] + q[3] for q in b)

_fast = None
def score(a, b):
    """SSIMULACRA 2. If SS2 names a quicker program that reads 'w TAB h TAB raw TAB raw' lines, that one is used"""
    global _fast
    if os.environ.get('SS2'):
        if _fast is None: _fast = subprocess.Popen([os.environ['SS2']], stdin=subprocess.PIPE, stdout=subprocess.PIPE, text=True); score.k = 0; score.d = tempfile.mkdtemp()
        score.k += 1; fa, fb = f'{score.d}/a{score.k}', f'{score.d}/b'; open(fa, 'wb').write(a.tobytes()); open(fb, 'wb').write(b.tobytes()); _fast.stdin.write(f'{a.width}\t{a.height}\t{fa}\t{fb}\n'); _fast.stdin.flush(); r = float(_fast.stdout.readline()); os.unlink(fa); return r
    import ssimulacra2; d = tempfile.mkdtemp(); a.save(d + '/a.png'); b.save(d + '/b.png'); r = float(ssimulacra2.compute_ssimulacra2(d + '/a.png', d + '/b.png')); os.remove(d + '/a.png'); os.remove(d + '/b.png'); os.rmdir(d); return r

def avif(im, quality, speed=3, table=None):
    """4:4:4, because half-size color smears red against black. speed 3: slower ones gain nothing, quicker ones cost up to an eighth. libaom tunes itself for stills (tune=iq) from 3.12 on"""
    b = io.BytesIO(); im.save(b, 'AVIF', codec='aom', max_threads=1, quality=int(round(quality)), speed=speed, subsampling='4:4:4', **({'advanced': {'film-grain-table': table}} if table else {})); return b.getvalue()
def back(data, mode='RGB'): return Image.open(io.BytesIO(data)).convert(mode)

def edges(im, box, pad=10):
    """What no phone ever shows fades into a blur within a few pixels, so that it takes next to no room. im: the picture at the size it will be saved. box: from seen()"""
    a = np.asarray(im).astype(np.float32); h, w = a.shape[:2]; x0, x1, y0, y1 = max(0, int(box[0] * w) - pad), min(w, int(np.ceil(box[1] * w)) + pad), max(0, int(box[2] * h) - pad), min(h, int(np.ceil(box[3] * h)) + pad)
    if (x1 - x0) * (y1 - y0) > .985 * w * h: return im
    yy, xx = np.mgrid[0:h, 0:w]; d = np.maximum(np.maximum(x0 - xx, xx - x1 + 1), np.maximum(y0 - yy, yy - y1 + 1)).clip(0).astype(np.float32)
    for s, lo, hi in ((3, 0, 10), (10, 10, 34), (34, 34, 90)): k = np.clip((d - lo) / (hi - lo), 0, 1)[..., None]; a = a * (1 - k) + cv2.GaussianBlur(np.asarray(im).astype(np.float32), (0, 0), s, borderType=cv2.BORDER_REFLECT) * k
    return Image.fromarray(a.clip(0, 255).astype(np.uint8))

# ---------- grain ----------
luma = lambda im: (np.asarray(im, dtype=np.float32)[..., :3] * np.float32([.299, .587, .114])).sum(-1)
fine = lambda y, s=1.6: y - cv2.GaussianBlur(y, (0, 0), s)              # what is finer than about six pixels
def rough(im): h = fine(luma(im)); return cv2.GaussianBlur(h * h, (0, 0), 6)          # how much of it there is around each pixel. Above 120 it is an outline, not texture
def recipe(im, made, path, amount=.7, lag=2, seed=7391):
    """A grain table for AV1: how strong at each brightness, and how one grain hangs together with its neighbors, both taken from what the encoder lost between im and made. The phone's decoder sprinkles it on.
       amount: how much of what was lost comes back. All of it would look too rough, because grain can't sit exactly where it was. Says how strong it is where it is strongest, 0 if there was none to lose"""
    b = luma(made); ea, eb = rough(im), rough(made); calm = ea < 120; base = cv2.GaussianBlur(b, (0, 0), 2); X = [12, 40, 68, 96, 124, 152, 180, 208, 236]; v = []
    for x in X: m = calm & (np.abs(base - x) < 16); v.append(float(np.sqrt(max(0, (ea[m] - eb[m]).mean()))) if m.sum() > .002 * m.size else None)
    k = [i for i, q in enumerate(v) if q is not None]; v = [q if q is not None else .5 * v[min(k, key=lambda n: abs(n - i))] for i, q in enumerate(v)] if k else [0]          # a brightness that hardly occurs gets half of what its neighbor has
    if max(v) < .5: return 0
    need = [q * amount for q in v]; off = [(dy, dx) for dy in range(-lag, 1) for dx in range(-lag, lag + 1) if dy < 0 or dx < 0]
    m = calm & (ea > .6); m[:lag] = 0; m[:, :lag] = 0; m[:, -lag:] = 0; yy, xx = np.nonzero(m)
    if len(yy) < 5000: return 0
    s = np.random.default_rng(1).choice(len(yy), min(200000, len(yy)), replace=False); yy, xx = yy[s], xx[s]; lost = fine(luma(im)) - fine(b); M = np.stack([lost[yy + dy, xx + dx] for dy, dx in off], 1)
    c = np.linalg.lstsq(M.T @ M + np.eye(len(off)) * 1e-3 * len(yy), M.T @ lost[yy, xx], rcond=None)[0]; co = np.clip(np.round(c * 128), -128, 127).astype(int)
    g = np.random.default_rng(3).normal(0, 32, (140, 160))              # what the decoder makes of such numbers, to know how strong it comes out
    for y in range(lag, 140):
        for x in range(lag, 160 - lag): g[y, x] = np.clip(g[y, x] + sum(co[i] / 128 * g[y + dy, x + dx] for i, (dy, dx) in enumerate(off)), -128, 127)
    out = fine(g.astype(np.float32))[20:, 20:-20].std(); shift = next((q for q in (11, 10, 9, 8) if max(need) / out * 2 ** q <= 255), 8); val = [int(min(255, round(n / out * 2 ** shift))) for n in need]; no = ' '.join(['0'] * (len(off) + 1))
    open(path, 'w').write(f'filmgrn1\nE 0 9223372036854775807 1 {seed} 1\n\tp {lag} 7 0 {shift} 0 1 128 192 256 128 192 256\n\tsY {len(X)} ' + ' '.join(f'{x} {q}' for x, q in zip(X, val)) + f"\n\tsCb 0\n\tsCr 0\n\tcY {' '.join(map(str, co))}\n\tcCb {no}\n\tcCr {no}\n"); return round(max(need), 1)
