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
# laboratory (Episode 2)
def modes(d, fs): t = T(d); return sum(a * np.sin(2 * np.pi * f * t + i) * np.exp(-t * k) for i, (f, a, k) in enumerate(fs))
def lay(d, *parts):                                    # layers: (start, gain, sound)
    x = np.zeros(int(d * SR))
    for at, g, y in parts: i = int(at * SR); y = y[:len(x) - i]; x[i:i + len(y)] += g * y
    return x
def rattle(d=.35, rate=38): n = int(d * SR); u = np.arange(n) / SR; return filt(nz(n), 'band', [1100, 3800]) * np.maximum(0, np.sin(2 * np.pi * rate * u)) ** 6 * np.exp(-u * 11)
def slam(ring=1): th = T(.5); return lay(1.3, (0, 1, np.tanh(2 * np.sin(2 * np.pi * np.cumsum(58 + 120 * np.exp(-th * 30)) / SR) * env(len(th), .0008, .1))), (0, .9, filt(nz(4800), 'low', 1600) * env(4800, .0004, .016)), (0, .3 * ring, modes(1.3, [(417, .8, 9), (893, .6, 10), (1530, .4, 13), (2410, .25, 18)])), (.02, .5 * ring, rattle()))
def crack(): return lay(.9, *[(a, g, filt(nz(1900), 'high', 2200) * env(1900, .0003, .004) + .3 * modes(.0396, [(f, 1, 90)])[:1900]) for a, g, f in [(0, 1, 3100), (.028, .6, 4200), (.07, .8, 2700), (.105, .4, 5100), (.19, .45, 3600), (.31, .25, 4600)]], (0, .1, modes(.8, [(2950, 1, 9), (4410, .6, 13)])))
def alarm(d=.95, f0=174, f1=262): n = int(d * SR); u = np.arange(n) / SR; ph = np.cumsum(f0 * (f1 / f0) ** np.minimum(1, u / d * 1.35)) / SR; x = sum(np.sin(2 * np.pi * h * ph + .3 * h) / h ** .8 for h in range(1, 8)); return filt(np.tanh(1.5 * x), 'low', 950, 3) * np.minimum(1, u / .05) * np.minimum(1, (d - u) / .12)
def lock(low=50): c = clunk(); return lay(1.6, (0, .5, filt(nz(3800), 'band', [500, 2600]) * env(3800, .03, .02)), (.0, 1, impact(low, .5)), (.012, .9, c), (.13, .4, c), (.16, .25, modes(1.2, [(97, 1, 4), (221, .6, 6), (367, .4, 8)])))
def button(): return lay(1.2, (0, 1, impact(55, .4)), (0, .9, click()), (.035, .8, clunk()), (.1, .3, click()))
def steam(d): n = int(d * SR); u = np.arange(n) / SR; return filt(nz(n), 'band', [1700, 7500]) * np.minimum(1, u / .03) * (.25 + .75 * np.exp(-u * 3)) * np.minimum(1, (d - u) / .35)
def lift(d): n = int(d * SR); u = np.arange(n) / SR; e = np.minimum(1, u / .1) * np.minimum(1, (d - u) / .12); return (filt(nz(n), 'band', [80, 480]) + .35 * np.sin(2 * np.pi * np.cumsum(62 + 40 * u / d) / SR) + .12 * filt(nz(n), 'band', [900, 1700]) * (1 + np.sin(2 * np.pi * 17 * u))) * e
def catch(): n = int(.5 * SR); return lay(.7, (0, 1, filt(nz(n), 'low', 380) * env(n, .006, .06) * 3), (0, .8, np.sin(2 * np.pi * 64 * T(.5)) * env(n, .004, .09)), (.0, .35, filt(nz(n), 'band', [700, 2600]) * env(n, .03, .05)), (.17, .4, filt(nz(9600), 'low', 500) * env(9600, .01, .04) * 2))
def cloth(d=.3): n = int(d * SR); return filt(nz(n), 'band', [500, 2400]) * np.sin(np.pi * np.arange(n) / n) ** 2 * (1 + .5 * np.sin(2 * np.pi * 23 * np.arange(n) / SR))
def glitch(d): # held samples, coarse steps and jumping buzz
    n = int(d * SR); k = int(.022 * SR); m = n // k + 1; f = R.choice([55, 82, 110, 440, 987, 1660], m).repeat(k)[:n]; h = np.tanh(3 * np.sin(2 * np.pi * np.cumsum(f) / SR)) * .6 + filt(nz(n), 'low', 6000) * .5 * (R.random(m) > .4).repeat(k)[:n]
    r = R.choice([1, 6, 14, 30], m).repeat(k)[:n]; i = np.arange(n); return np.round(h[i - i % r] * 5) / 5 * (R.random(m) > .12).repeat(k)[:n] * np.minimum(1, i / 40)
def powerdown(d): n = int(d * SR); u = np.arange(n) / n; ph = np.cumsum(330 * (28 / 330) ** u ** .7) / SR; return filt(sum(np.sin(2 * np.pi * h * ph) / h for h in range(1, 6)), 'low', 1300) * (1 - u) ** 1.3 * np.minimum(1, u * 60)
def drum(f=62, d=.3): t = T(d * 2.5); return np.tanh(1.8 * np.sin(2 * np.pi * np.cumsum(f + f * 1.6 * np.exp(-t * 32)) / SR) * env(len(t), .001, d / 2)) + .4 * filt(nz(len(t)), 'band', [250, 1500]) * env(len(t), .001, .018)
# ---- additions for the medieval world
def rumble(d): n = int(d * SR); u = np.arange(n) / n; return filt(nz(n), 'low', 130) * 3 * np.sin(np.pi * u ** .7) ** .8 + .35 * filt(nz(n), 'band', [150, 700]) * (R.random(n // 480 + 1).repeat(480)[:n]) * u
def rocks(d=1.6, k=26): return lay(d + .4, *[(a, g, filt(nz(3000), 'band', [f, f * 3]) * env(3000, .0008, .012) + .8 * filt(nz(3000), 'low', 420) * env(3000, .001, .02)) for a, g, f in sorted((d * R.random() ** 1.6, .25 + .75 * R.random(), 260 + 900 * R.random()) for _ in range(k))])
def stonecrack(): return lay(1.4, (0, 1, filt(nz(2600), 'band', [500, 5200]) * env(2600, .0004, .012) * 1.4), (0, .9, impact(60, .5)), (.05, .6, filt(nz(2400), 'band', [700, 4200]) * env(2400, .0004, .01)), (.11, .7, filt(nz(2400), 'band', [420, 3600]) * env(2400, .0004, .012)), (.2, .4, rocks(.8, 12)))
def crash(): return lay(3.4, (0, 1, impact(38, 2.0)), (0, .9, filt(nz(24000), 'low', 2400) * env(24000, .002, .16)), (.0, .8, rocks(1.8, 60)), (.02, .35, modes(1.6, [(612, 1, 4), (1130, .6, 6), (1874, .5, 8), (2710, .3, 11)])), (.35, .5, impact(48, .8)))
def voiceish(f0, form, d, vib=5): u = T(d); ph = np.cumsum(f0 * (1 + .012 * np.sin(2 * np.pi * vib * u) + .03 * R.standard_normal())) / SR; src = sum(np.sin(2 * np.pi * h * ph) / h for h in range(1, 14)) + .25 * nz(len(u)); return sum(filt(src, 'band', [f * .85, f * 1.15]) for f in form)
def gasp(n=7, d=.5): return lay(d + .3, *[(.07 * R.random(), .6 + .4 * R.random(), (filt(nz(int(d * SR)), 'band', [900 + 300 * R.random(), 3600]) * .9 + .5 * voiceish(150 + 130 * R.random(), (620, 1150), d)) * np.sin(np.pi * T(d) / d) ** 1.5) for _ in range(n)])
def scream(n=6, d=.9): return lay(d + .2, *[(.12 * R.random(), .6 + .4 * R.random(), voiceish(210 + 190 * R.random(), (800, 1400, 2700), d, 7) * np.minimum(1, T(d) / .05) * np.exp(-T(d) * 1.8)) for _ in range(n)])
def laugh(n=2): return lay(1.4, *[(i * .16 + j * .05, (1 - i * .1) * (.9 if j else 1), voiceish((165 if j else 135) * (1.12 - i * .03), (640, 1180), .11) * np.sin(np.pi * T(.11) / .11)) for i in range(7) for j in range(n)])
def hammer(): return lay(.6, (0, 1, modes(.5, [(1240, 1, 18), (2380, .7, 24), (3910, .4, 34), (610, .5, 22)])), (0, .7, click()))
def paper(d=.4): n = int(d * SR); return filt(nz(n), 'band', [2200, 8000]) * (R.random(n // 700 + 1).repeat(700)[:n]) ** 2 * np.sin(np.pi * np.arange(n) / n)
def tape(d=.45): n = int(d * SR); u = np.arange(n) / SR; return filt(nz(n), 'band', [1500, 6000]) * (.5 + .5 * np.sign(np.sin(2 * np.pi * (60 + 60 * u) * u))) * np.minimum(1, u / .03)
def hatroll(d): n = int(d * SR); u = np.arange(n) / SR; return filt(nz(n), 'band', [380, 1700]) * np.maximum(0, np.sin(2 * np.pi * (7 * u - 1.4 * u * u))) ** 3 * np.exp(-u * 1.2) + lay(d, *[(a, g, modes(.2, [(520, 1, 30), (870, .5, 40)])) for a, g in [(.0, .8), (.35, .55), (.75, .4), (1.2, .25)]])
def crownhit(): return lay(2.6, (0, 1, modes(2.6, [(1568, 1, 2.4), (2349, .7, 3), (3136, .5, 4), (4710, .3, 6)])), (.12, .4, modes(1.2, [(1568, 1, 5), (2349, .6, 6)])), (0, .5, impact(70, .3)))
def doors(): return lay(1.6, (0, 1, impact(56, .7)), (.0, .5, filt(nz(24000), 'band', [120, 700]) * env(24000, .1, .2)), (.55, .5, impact(70, .3)))
def birds(d): return lay(d, *[(d * R.random(), .3 + .5 * R.random(), np.sin(2 * np.pi * np.cumsum(3000 + 900 * R.random() + 700 * np.sin(2 * np.pi * (18 + 9 * R.random()) * T(.16))) / SR) * np.sin(np.pi * T(.16) / .16)) for _ in range(int(d * 2.2))])
def inst(kind, f, d):
    n = int(d * SR); u = np.arange(n) / SR
    if kind == 'harp': return sum(np.sin(2 * np.pi * f * h * u * (1 + .0004 * h * h)) / h ** 1.25 * np.exp(-u * (2.2 + 1.5 * h)) for h in range(1, 9)) * np.minimum(1, u / .003)
    if kind == 'pizz': return sum(np.sin(2 * np.pi * f * h * u) / h * np.exp(-u * (9 + 5 * h)) for h in range(1, 7)) * np.minimum(1, u / .002)
    a = np.minimum(1, u / (.05 if kind == 'horn' else .28)) * np.minimum(1, np.maximum(0, d - u) / (.12 if kind == 'horn' else .4)); v = 1 + .004 * np.sin(2 * np.pi * 5.2 * u) * np.minimum(1, u / .4); ph = 2 * np.pi * np.cumsum(f * v) / SR
    if kind == 'horn': return np.tanh(1.3 * sum(np.sin(h * ph) / h ** (1.5 - .5 * np.minimum(1, u / .08)) for h in range(1, 9))) * a
    return filt(sum(np.sin(h * ph * (1 + .0012 * k) + k) / h for h in range(1, 10) for k in (-1, 0, 1)), 'low', 2600) * a / 3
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
BEDS = {'site': lambda: air(120, 900) * .05, 'castle': lambda: air(70, 380) * .06, 'dawn': lambda: air(200, 1400) * .015,
        'pc': lambda: air(180, 900) * .05 + .03 * np.sin(2 * np.pi * 120 * t),
        'lobby': lambda: air(60, 420) * .12 * (1 + .5 * np.sin(2 * np.pi * .11 * t)) + .10 * np.sin(2 * np.pi * 41.2 * t + 2 * np.sin(2 * np.pi * .07 * t)),
        'fork': lambda: air(90, 700) * .07 + .07 * np.sin(2 * np.pi * 50 * t) + .03 * np.sign(np.sin(2 * np.pi * 100 * t)) * (np.sin(2 * np.pi * .4 * t) > .3),
        'lab': lambda: lab(), 'labred': lambda: lab() * (1 + .45 * np.sin(2 * np.pi * .9 * t)) + .10 * np.sin(2 * np.pi * 36.7 * t) * (.6 + .4 * np.sin(2 * np.pi * 1.8 * t)) + air(300, 1100) * .06 * np.maximum(0, np.sin(2 * np.pi * .9 * t)) ** 2}
def lab():                                             # fans with a blade beat, mains hum, relays that chatter
    x = air(70, 520) * .10 * (1 + .35 * np.sin(2 * np.pi * 8.7 * t) + .2 * np.sin(2 * np.pi * .19 * t)) + air(2200, 4200) * .008 + .06 * np.sin(2 * np.pi * 60 * t) + .022 * np.tanh(4 * np.sin(2 * np.pi * 120 * t)) + .05 * np.sin(2 * np.pi * 43.7 * t + np.sin(2 * np.pi * .09 * t))
    for q in np.cumsum(R.uniform(.5, 2.6, int(DUR))):
        for j in range(R.integers(1, 4)): put(x, pan(click(), R.uniform(-.8, .8)), min(q + j * .07, DUR - .1), .035)
    return x
for b in C['beds']: bed += gate(BEDS[b['bed']](), b['from'], b['to'], b.get('in', .4), b.get('out', .3)) * b.get('g', 1)
# music: slow minor pads and a low pulse. chords: [from, to, [notes in Hz], pulses per second]
mus = np.zeros((2, N))
for a, b, notes, rate, g, *o in C['music']:           # optional sixth value: fade in, seconds
    n = int((b - a + 1.2) * SR); u = np.arange(n) / SR; e = np.minimum(1, u / (o[0] if o else .9)) * np.clip((b - a + 1.2 - u) / 1.2, 0, 1)
    for c in (0, 1): mus[c, int(a * SR):int(a * SR) + n] += (sum(np.sin(2 * np.pi * f * (1 + (.0015 if c else -.0015)) * u + .9 * np.sin(2 * np.pi * f * 2 * u) * (.5 + .5 * np.sin(2 * np.pi * .13 * u))) for f in notes) / len(notes) * e * .22 * g)[:N - int(a * SR)]
    if rate:
        for q in np.arange(a, b, 1 / rate): x = np.sin(2 * np.pi * notes[0] / 2 * T(.34)) * env(int(.34 * SR), .006, .09); put(mus, pan(x, 0), q, .34 * g)
for at, f, d, kind, g, *p in C.get('notes', []): x = inst(kind, f, d + (1.2 if kind in ('harp', 'pizz') else 0)); x = pan(x / (np.max(np.abs(x)) + 1e-9), p[0] if p else 0); put(mus, x, at, g * .16); put(sends['hall'], x, at, g * .05)
# voices
L = json.loads(open(os.path.join(ep, 'timing.js')).read().split('=', 1)[1].rstrip().rstrip(';')); vo = np.zeros((2, N)); act = np.zeros(N)
for l in L:
    x, r = sf.read(os.path.join(B, f"vo_{l['id']}.wav")); x = resample_poly(x, SR // 8000, r // 8000); x = filt(x, 'high', 75)
    x = np.tanh(x * 1.5) / np.tanh(1.5) / max(.05, np.sqrt(np.mean(x ** 2))) * .115
    if l['who'] == 'admin': d = int(.012 * SR); y = np.interp(np.arange(len(x)) * .985, np.arange(len(x)), x); x = x * .8 + np.pad(y, (d, 0))[:len(x)] * .45 + filt(x, 'low', 220) * .7
    boxed = l['who'] == 'eli' and l['at'] < C.get('glass_until', 0)
    if boxed:                                          # behind glass: dull, boxy, one short bounce, same loudness
        q = np.sqrt(np.mean(x ** 2)); x = filt(x, 'low', 2600) + .12 * x + .35 * filt(x, 'band', [380, 900]); d = int(.013 * SR); x = x + .3 * np.pad(x, (d, 0))[:len(x)]; x *= q / np.sqrt(np.mean(x ** 2))
    x = x * C.get('level', {}).get(l['id'], 1)
    x = pan(x, 0) / 1.2 * 1.414; put(vo, x, l['at'], 1)
    sp, w = {'narr': ('room', .05), 'hero': ('room', .10), 'king': ('hall', .30), 'prince1': ('hall', .20), 'servant': ('room', .16), 'kai': ('hall', .16), 'admin': ('hall', .28), 'eli': ('room', .20 if boxed else .04)}[l['who']]; put(sends[sp], x, l['at'], w)
    i = int(l['at'] * SR); act[i:i + x.shape[1]] = 1
k = int(.18 * SR); duck = 1 - .55 * np.convolve(act, np.hanning(k) / np.hanning(k).sum(), 'same')
for m in C.get('mute', []): g = 1 - (1 - (m[2] if len(m) > 2 else 0)) * np.clip(np.minimum((t - m[0]) / .04, (m[1] - t) / .06), 0, 1); bed *= g; mus *= g
fx = (dry * .5 + sum(wet(sends[k], k) for k in sends)) * .42 * (.35 + .65 * (duck - .45) / .55)
fx = np.tanh(fx * 1.6) / 1.6; music = mus * 1.5 * duck; amb = bed * 1.3 * duck
for a, b, f in C.get('muffle', []):                    # slow motion: everything but the voice goes under water
    g = np.clip(np.minimum((t - a) / .12, (b - t) / .3), 0, 1); fx, music, amb = [x * (1 - g) + g * filt(x, 'low', f) for x in (fx, music, amb)]
# balance check: what the ear hears (above 200 Hz), only while someone speaks
hp = lambda x: np.sqrt(np.mean(filt(x, 'high', 200)[:, act > 0] ** 2)) + 1e-9
print('voice above: ' + ', '.join(f'{n} {20 * np.log10(hp(vo) / hp(x)):.1f} dB' for n, x in [('effects', fx), ('music', music), ('ambience', amb), ('all three', fx + music + amb)]))
mix = vo + fx + music + amb; mix = filt(mix, 'high', 28)
for a, b in C.get('cut', []): mix *= np.clip(np.maximum((a - t) / .004, (t - b) / .002), 0, 1)  # hard cut to silence, tails too
mix[:, -int(.12 * SR):] *= np.linspace(1, 0, int(.12 * SR)); raw = os.path.join(B, 'raw.wav'); out = os.path.join(B, 'mix.wav'); sf.write(raw, mix.T, SR, subtype='FLOAT')
def measure(f): q = subprocess.run(['ffmpeg', '-hide_banner', '-i', f, '-af', 'ebur128=peak=true', '-f', 'null', '-'], capture_output=True, text=True).stderr; return float(re.findall(r'I:\s+(-?[\d.]+) LUFS', q)[-1]), re.findall(r'Peak:\s+(-?[\d.]+)', q)[-1]
gain = -14 - measure(raw)[0]
for _ in range(4):                                     # push into the limiter until it measures -14 LUFS
    subprocess.run(['ffmpeg', '-loglevel', 'error', '-y', '-i', raw, '-af', f'volume={gain}dB,aresample=192000,alimiter=limit=0.82:attack=3:release=80:level=false,aresample=48000', '-c:a', 'pcm_s24le', out], check=True)
    l, pk = measure(out)
    if abs(l + 14) < .15: break
    gain += -14 - l
print(l, 'LUFS, true peak', pk, 'dBFS')
