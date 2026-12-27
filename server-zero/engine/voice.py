"""Voices + exact word timings, offline and free (Kokoro).
usage: python voice.py ep1        reads ep1/script.json, writes ep1/build/vo_<id>.wav and ep1/timing.js
Word times come from the model's own phoneme durations, so captions match the speech."""
import sys, json, os
import numpy as np, soundfile as sf
here = os.path.dirname(os.path.abspath(__file__)); root = os.path.dirname(here)
ep = os.path.join(root, sys.argv[1]); M = os.path.join(root, 'models')
timed = os.path.join(M, 'kokoro-timed.onnx')
if not os.path.exists(timed):           # expose the duration predictor as an output called "duration"
    import onnx
    m = onnx.load(os.path.join(M, 'kokoro-v1.0.onnx'))
    m.graph.node.append(onnx.helper.make_node('Identity', ['/encoder/Clip_output_0'], ['duration']))
    m.graph.output.append(onnx.helper.make_tensor_value_info('duration', onnx.TensorProto.FLOAT, None))
    onnx.save(m, timed)
from kokoro_onnx import Kokoro
k = Kokoro(timed, os.path.join(M, 'voices-v1.0.bin'))
S = json.load(open(os.path.join(ep, 'script.json')))
os.makedirs(os.path.join(ep, 'build'), exist_ok=True)
# performance styles; none of them changes the timing
def shout(x, sr):                       # hoarse and pushed: more upper mids, hard drive
    from scipy.signal import butter, sosfilt
    x = x / np.max(np.abs(x)); x = x + 1.1 * sosfilt(butter(2, [1300, 4200], 'band', fs=sr, output='sos'), x)
    return np.tanh(x * 3.2)
def whisper(x, sr):                     # keep the shape of the sound, replace the vocal cords with breath
    from scipy.signal import stft, istft, butter, sosfilt
    n = 384; r = np.random.default_rng(3); f, t, Z = stft(x, sr, nperseg=n, noverlap=n * 3 // 4)
    m = np.abs(Z); m = np.apply_along_axis(lambda c: np.convolve(c, np.hanning(7) / np.hanning(7).sum(), 'same'), 0, m)
    y = istft(m * np.exp(2j * np.pi * r.random(Z.shape)), sr, nperseg=n, noverlap=n * 3 // 4)[1]; y = np.pad(y, (0, max(0, len(x) - len(y))))[:len(x)]
    return sosfilt(butter(2, 500, 'high', fs=sr, output='sos'), y) + .06 * x / np.max(np.abs(x)) * np.max(np.abs(y))
STYLE = {'normal': lambda x, sr: x, 'shout': shout, 'whisper': whisper}
out, prev = [], 0
for L in S['lines']:
    c = S['cast'][L['who']]
    # one phoneme group per written word, so timings map one to one
    words = L['text'].split()
    ph = []
    for w in words:
        p = k.tokenizer.phonemize(L.get('say', {}).get(w, w), 'en-us').strip().replace(' ', '')
        ph.append(p)
    full = k.tokenizer.phonemize(L['text'], 'en-us').split()     # whole-sentence phonemes sound more natural
    use = full if len(full) == len(words) else ph
    a, sr, T = k.create_timed(' '.join(use), voice=c['voice'], speed=L.get('speed', c['speed']), is_phonemes=True, trim=False, sentence_pause=L.get('gap', .16), clause_pause=.05)
    groups, cur = [], []
    for x in T:
        s = getattr(x, 'phoneme', getattr(x, 'text', x[0] if isinstance(x, tuple) else ''))
        if s == ' ':
            if cur: groups.append(cur); cur = []
        else: cur.append(x)
    if cur: groups.append(cur)
    assert len(groups) == len(words), (L['id'], len(groups), len(words), T[:3])
    e = np.where(np.abs(a) > .012)[0]; a0 = max(0, e[0] / sr - .01); a1 = min(len(a) / sr, e[-1] / sr + .06)
    a = STYLE[L.get('style', 'normal')](a[int(a0 * sr):int(a1 * sr)], sr); a = a / np.max(np.abs(a)) * .85
    sf.write(os.path.join(ep, 'build', f"vo_{L['id']}.wav"), a, sr)
    dur = len(a) / sr
    W = [[w, round(max(0, g[0].start - a0), 3), round(min(dur, g[-1].end - a0), 3)] for w, g in zip(words, groups)]
    at = L['at'] if 'at' in L else round(prev + L.get('after', .15), 3)
    prev = at + dur
    out.append({'id': L['id'], 'who': L['who'], 'at': at, 'dur': round(dur, 3), 'words': W})
    print(f"{L['id']:6} {L['who']:6} {at:6.2f} to {prev:6.2f}  {len(words) / dur:.1f} w/s {'' if use is full else '(per word) '}{L['text']}")
for a, b in zip(out, out[1:]):
    if a['at'] + a['dur'] > b['at']: print('OVERLAP', a['id'], b['id'])
open(os.path.join(ep, 'timing.js'), 'w').write('window.LINES=' + json.dumps(out) + ';\n')
