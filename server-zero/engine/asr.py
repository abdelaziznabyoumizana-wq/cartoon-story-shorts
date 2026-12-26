"""Check: does a speech recogniser hear the script? python asr.py ep1 <whisper folder>  (dry voice, then the final mix)"""
import sys, json, glob, os, re, difflib, numpy as np, soundfile as sf, sherpa_onnx
from scipy.signal import resample_poly
ep, d = os.path.join(os.path.dirname(os.path.dirname(os.path.abspath(__file__))), sys.argv[1]), sys.argv[2]
f = lambda k: [x for x in glob.glob(f'{d}/*{k}*.onnx') if 'int8' not in x][0]
r = sherpa_onnx.OfflineRecognizer.from_whisper(encoder=f('encoder'), decoder=f('decoder'), tokens=glob.glob(f'{d}/*tokens.txt')[0], num_threads=4)
def hear(x, sr): x = resample_poly(x, 16000, sr); s = r.create_stream(); s.accept_waveform(16000, np.pad(x, (3000, 8000)).astype('float32')); r.decode_stream(s); return s.result.text.strip()
n = lambda s: re.sub(r"[^a-z0-9' ]", ' ', s.lower()).split()
mix, sr = sf.read(f'{ep}/build/mix.wav'); mix = mix.mean(1)
for L in json.loads(open(f'{ep}/timing.js').read().split('=', 1)[1].rstrip().rstrip(';')):
    want = ' '.join(w[0] for w in L['words']); a, s = sf.read(f"{ep}/build/vo_{L['id']}.wav")
    h1, h2 = hear(a, s), hear(mix[int(L['at'] * sr):int((L['at'] + L['dur'] + .1) * sr)], sr); q = [difflib.SequenceMatcher(None, n(want), n(h)).ratio() for h in (h1, h2)]
    print(f"{L['id']:4} dry {q[0]:.2f} mix {q[1]:.2f}" + ('' if min(q) == 1 else f"  want: {want} | dry: {h1} | mix: {h2}"))
