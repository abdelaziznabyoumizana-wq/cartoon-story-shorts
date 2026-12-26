"""Soundtrack: python audio.py ep1    reads ep1/cues.json + build/vo_*.wav, writes ep1/build/mix.wav at -14 LUFS.
Everything is synthesised here, so there is nothing to license."""
import sys, json, os, subprocess, re
import numpy as np, soundfile as sf
from scipy.signal import butter, sosfilt, fftconvolve, resample_poly
SR = 48000; here = os.path.dirname(os.path.abspath(__file__)); ep = os.path.join(os.path.dirname(here), sys.argv[1]); B = os.path.join(ep, 'build')
C = json.load(open(os.path.join(ep, 'cues.json'))); DUR = C['duration']; N = int(DUR * SR); R = np.random.default_rng(7)
T = lambda d: np.arange(int(d * SR)) / SR
def filt(x, kind, f, o=2): return sosfilt(butter(o, f, kind, fs=SR, output='sos'), x)
def env(n, a, d): t = np.arange(n) / SR; return np.minimum(1, t / max(a, 1e-4)) * np.exp(-np.maximum(0, t - a) / d)
def nz(n): return R.standard_normal(n)
def sweep(f0, f1, d, k=1): p = (T(d) / d) ** k; return np.sin(2 * np.pi * np.cumsum(f0 * (f1 / f0) ** p) / SR)
def ir(d, bright): n = int(d * SR); return filt(nz(n) * np.exp(-np.arange(n) / SR / (d / 5)), 'low', bright) / 12
IR = {'hall': (ir(4.2, 3200), ir(4.2, 3200)), 'room': (ir(.7, 5000), ir(.7, 5000)), 'corr': (ir(1.6, 4200), ir(1.6, 4200))}
def ui(f=1400): t = T(.07); return np.sin(2 * np.pi * f * t) * env(len(t), .002, .015)
def click(): n = int(.05 * SR); return filt(nz(n), 'high', 1800) * env(n, .0005, .006) + .5 * ui(320)[:n]
def impact(low=42, d=1.6): t = T(d * 2); x = np.sin(2 * np.pi * np.cumsum(low + 90 * np.exp(-t * 18)) / SR) * env(len(t), .003, d / 2.2); return np.tanh(2.2 * x) * .8 + .35 * filt(nz(len(t)), 'low', 900) * env(len(t), .002, .12)
def riser(d): n = int(d * SR); p = (np.arange(n) / n); return filt(nz(n), 'band', [500, 5000]) * p ** 2.5 * .5 + sweep(90, 520, d, 2) * p ** 2 * .22
def clunk(): t = T(.9); x = sum(np.sin(2 * np.pi * f * t) * np.exp(-t * k) for f, k in [(68, 9), (143, 14), (311, 20), (487, 26)]); h = filt(nz(len(t)), 'band', [900, 4000]) * env(len(t), .001, .02); return x * .5 + h * .8 + .05 * np.sign(np.sin(2 * np.pi * 120 * t)) * np.exp(-t * 3)
def step(hard=1): n = int(.16 * SR); return filt(nz(n), 'low', 700) * env(n, .002, .025) * 1.6 + filt(nz(n), 'band', [1500, 4200]) * env(n, .001, .008) * .5 * hard
def zap(d): n = int(d * SR); g = (R.random(int(d * 40) + 1) > .45).repeat(SR // 40)[:n]; g = np.pad(g, (0, n - len(g))); t = np.arange(n) / SR; return (filt(nz(n), 'high', 2500) * .35 + .5 * np.sign(np.sin(2 * np.pi * 60 * t)) * np.sin(2 * np.pi * 1870 * t) * .5) * g * np.linspace(1, .4, n)
def slide(d, f=55): n = int(d * SR); t = np.arange(n) / SR; e = np.minimum(1, t / .12) * np.minimum(1, (d - t) / .1); return (filt(nz(n), 'band', [90, 620]) * 1.3 + .4 * np.sin(2 * np.pi * f * t + 3 * np.sin(2 * np.pi * 7 * t))) * e
def ding(): t = T(2.2); return sum(a * np.sin(2 * np.pi * f * t) * np.exp(-t * k) for f, a, k in [(932, .6, 2.2), (1871, .25, 4), (2790, .1, 7)])
def tick(f=1050): n = int(.05 * SR); return filt(nz(n), 'band', [f, f * 3]) * env(n, .0005, .007) * 1.5
def whoosh(d): n = int(d * SR); p = np.arange(n) / n; return filt(nz(n), 'band', [300, 2600]) * np.sin(np.pi * p) ** 2.2
def heart(): t = T(.7); f = lambda s: np.sin(2 * np.pi * 52 * np.maximum(0, t - s)) * np.exp(-np.maximum(0, t - s) * 16) * (t >= s); return f(0) + .7 * f(.2)
def rev(d): x = impact(50, d)[:int(d * SR)][::-1]; return x * np.linspace(0, 1, len(x)) ** 2
def sting(): t = T(3); return sum(np.sin(2 * np.pi * f * t + 1.5 * np.sin(2 * np.pi * .8 * t)) for f in (233, 247, 370, 392)) * np.minimum(1, t / .02) * np.exp(-t * 1.3) * .2
FX = {k: v for k, v in globals().items() if callable(v)}
def pan(x, p): return np.stack([x * np.cos((p + 1) * np.pi / 4), x * np.sin((p + 1) * np.pi / 4)]) * 1.2
def put(bus, x, at, g): i = int(at * SR); x = x[:, :max(0, N - i)]; bus[:, i:i + x.shape[1]] += x * g
def wet(x, kind): return np.stack([fftconvolve(x[c], IR[kind][c])[:x.shape[1]] for c in (0, 1)])
dry = np.zeros((2, N)); sends = {k: np.zeros((2, N)) for k in IR}
for c in C['fx']:
    x = FX[c['fx']](*c.get('args', [])); x = x / (np.max(np.abs(x)) + 1e-9); x = pan(x, c.get('pan', 0))
    put(dry, x, c['at'], c.get('g', .5)); put(sends[c.get('space', 'room')], x, c['at'], c.get('g', .5) * c.get('wet', .5))
# ambience beds: one identity per place, silent where the story needs silence
def gate(x, a, b, fa, fb): t = np.arange(N) / SR; return x * np.clip((t - a) / fa, 0, 1) * np.clip((b - t) / fb, 0, 1)
t = np.arange(N) / SR; bed = np.zeros((2, N))
def air(lo, hi): return np.stack([filt(nz(N), 'band', [lo, hi]) for _ in (0, 1)])
BEDS = {'pc': lambda: air(180, 900) * .05 + .03 * np.sin(2 * np.pi * 120 * t),
        'lobby': lambda: air(60, 420) * .12 * (1 + .5 * np.sin(2 * np.pi * .11 * t)) + .10 * np.sin(2 * np.pi * 41.2 * t + 2 * np.sin(2 * np.pi * .07 * t)),
        'fork': lambda: air(90, 700) * .07 + .07 * np.sin(2 * np.pi * 50 * t) + .03 * np.sign(np.sin(2 * np.pi * 100 * t)) * (np.sin(2 * np.pi * .4 * t) > .3)}
for b in C['beds']: bed += gate(BEDS[b['bed']](), b['from'], b['to'], b.get('in', .4), b.get('out', .3)) * b.get('g', 1)
# music: slow minor pads and a low pulse. chords: [from, to, [notes in Hz], pulses per second]
mus = np.zeros((2, N))
for a, b, notes, rate, g in C['music']:
    n = int((b - a + 1.2) * SR); u = np.arange(n) / SR; e = np.minimum(1, u / .9) * np.clip((b - a + 1.2 - u) / 1.2, 0, 1)
    for c in (0, 1): mus[c, int(a * SR):int(a * SR) + n] += (sum(np.sin(2 * np.pi * f * (1 + (.0015 if c else -.0015)) * u + .9 * np.sin(2 * np.pi * f * 2 * u) * (.5 + .5 * np.sin(2 * np.pi * .13 * u))) for f in notes) / len(notes) * e * .22 * g)[:N - int(a * SR)]
    if rate:
        for q in np.arange(a, b, 1 / rate): x = np.sin(2 * np.pi * notes[0] / 2 * T(.34)) * env(int(.34 * SR), .006, .09); put(mus, pan(x, 0), q, .34 * g)
# voices
L = json.loads(open(os.path.join(ep, 'timing.js')).read().split('=', 1)[1].rstrip().rstrip(';')); vo = np.zeros((2, N)); act = np.zeros(N)
for l in L:
    x, r = sf.read(os.path.join(B, f"vo_{l['id']}.wav")); x = resample_poly(x, SR // 8000, r // 8000); x = filt(x, 'high', 75)
    x = np.tanh(x * 1.5) / np.tanh(1.5) / max(.05, np.sqrt(np.mean(x ** 2))) * .115
    if l['who'] == 'admin': d = int(.012 * SR); y = np.interp(np.arange(len(x)) * .985, np.arange(len(x)), x); x = x * .8 + np.pad(y, (d, 0))[:len(x)] * .45 + filt(x, 'low', 220) * .7
    x = pan(x, 0) / 1.2 * 1.414; put(vo, x, l['at'], 1)
    sp, w = {'narr': ('room', .10), 'kai': ('hall', .16), 'admin': ('hall', .28)}[l['who']]; put(sends[sp], x, l['at'], w)
    i = int(l['at'] * SR); act[i:i + x.shape[1]] = 1
k = int(.18 * SR); duck = 1 - .55 * np.convolve(act, np.hanning(k) / np.hanning(k).sum(), 'same')
for m in C.get('mute', []): g = 1 - np.clip(np.minimum((t - m[0]) / .04, (m[1] - t) / .06), 0, 1); bed *= g; mus *= g
fx = (dry * .5 + sum(wet(sends[k], k) for k in sends)) * .42 * (.35 + .65 * (duck - .45) / .55)
fx = np.tanh(fx * 1.6) / 1.6; music = mus * 1.5 * duck; amb = bed * 1.3 * duck
# balance check: what the ear hears (above 200 Hz), only while someone speaks
hp = lambda x: np.sqrt(np.mean(filt(x, 'high', 200)[:, act > 0] ** 2)) + 1e-9
print('voice above: ' + ', '.join(f'{n} {20 * np.log10(hp(vo) / hp(x)):.1f} dB' for n, x in [('effects', fx), ('music', music), ('ambience', amb), ('all three', fx + music + amb)]))
mix = vo + fx + music + amb; mix = filt(mix, 'high', 28)
mix[:, -int(.12 * SR):] *= np.linspace(1, 0, int(.12 * SR)); raw = os.path.join(B, 'raw.wav'); out = os.path.join(B, 'mix.wav'); sf.write(raw, mix.T, SR, subtype='FLOAT')
def measure(f): q = subprocess.run(['ffmpeg', '-hide_banner', '-i', f, '-af', 'ebur128=peak=true', '-f', 'null', '-'], capture_output=True, text=True).stderr; return float(re.findall(r'I:\s+(-?[\d.]+) LUFS', q)[-1]), re.findall(r'Peak:\s+(-?[\d.]+)', q)[-1]
gain = -14 - measure(raw)[0]
for _ in range(4):                                     # push into the limiter until it measures -14 LUFS
    subprocess.run(['ffmpeg', '-loglevel', 'error', '-y', '-i', raw, '-af', f'volume={gain}dB,aresample=192000,alimiter=limit=0.82:attack=3:release=80:level=false,aresample=48000', '-c:a', 'pcm_s24le', out], check=True)
    l, pk = measure(out)
    if abs(l + 14) < .15: break
    gain += -14 - l
print(l, 'LUFS, true peak', pk, 'dBFS')
