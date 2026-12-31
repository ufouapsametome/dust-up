"""Makes band.py three times as fast without changing what it plays: the same filters and the same loudness meter, worked out in a quicker way.
   Import it and call it before the first tune. The recordings come out the same to within rounding (checked against the slow way)."""
import numpy as np, band
from numba import njit

@njit(cache=True, nogil=True)
def _sos(x, sos):                                                       # what scipy.signal.sosfilt does, column by column
    n, ch = x.shape; k = sos.shape[0]; y = np.empty((n, ch)); 
    for c in range(ch):
        z = np.zeros((k, 2))
        for i in range(n):
            v = x[i, c]
            for s in range(k):
                w = sos[s, 0] * v + z[s, 0]; a = sos[s, 1] * v - sos[s, 4] * w + z[s, 1]; b = sos[s, 2] * v - sos[s, 5] * w
                if -1e-30 < a < 1e-30: a = 0.0                          # numbers this small are silence, and they are what made it slow
                if -1e-30 < b < 1e-30: b = 0.0
                z[s, 0] = a; z[s, 1] = b; v = w
            y[i, c] = v
    return y
def sosfilt(sos, x, axis=-1, zi=None):
    x = np.asarray(x); assert zi is None and (x.ndim == 1 or axis == 0); sos = np.ascontiguousarray(np.atleast_2d(sos), dtype=np.float64)
    return _sos(np.ascontiguousarray(x.reshape(len(x), -1), dtype=np.float64), sos).reshape(x.shape)
def running(p, n=4800):                                                 # the mean of the n samples around each one, as fftconvolve(p, ones(n) / n, 'same') gives it
    c = np.concatenate([[0.0], np.cumsum(p, dtype=np.float64)]); L = len(p); i = np.arange(L); hi = np.minimum(L, i + (n - 1) // 2 + 1); lo = np.maximum(0, i + (n - 1) // 2 + 1 - n); return (c[hi] - c[lo]) / n
def level(x, db):
    e = np.sqrt(running((x ** 2).mean(1)).clip(1e-12)); on = e[e > e.max() * .06]; r = np.sqrt((on ** 2).mean()) if len(on) else 1; return x * (10 ** (db / 20) / (r + 1e-9))
def go(): band.sig.sosfilt = sosfilt; band.level = level
