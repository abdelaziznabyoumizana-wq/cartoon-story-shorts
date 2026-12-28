"""Collect the finished voice clips, place them, and time every word (wav2vec2 forced alignment).
python voices.py ep1 <folder with n1.mp3 ... and cast takes>     writes ep1/build/vo_*.wav and ep1/timing.js"""
import os; os.environ['HF_HUB_DISABLE_XET'] = '1'
import sys, json, re, subprocess, numpy as np, soundfile as sf, torch, torchaudio
from transformers import Wav2Vec2ForCTC, Wav2Vec2Processor
root = os.path.dirname(os.path.dirname(os.path.abspath(__file__))); ep = os.path.join(root, sys.argv[1]); src = sys.argv[2]
P = Wav2Vec2Processor.from_pretrained('facebook/wav2vec2-base-960h'); M = Wav2Vec2ForCTC.from_pretrained('facebook/wav2vec2-base-960h').eval(); V = P.tokenizer.get_vocab()
S = json.load(open(f'{ep}/script.json')); out = []
for L in S['lines']:
    f = f"{src}/{L['file']}"; tmp = '/tmp/_l.wav'; sp = L.get('tempo', 1)
    subprocess.run(['ffmpeg', '-loglevel', 'error', '-y', '-i', f, '-af', f'atempo={sp}', '-ac', '1', '-ar', '24000', tmp], check=True); x, sr = sf.read(tmp)
    pk = np.max(np.abs(x)); e = np.where(np.abs(x) > pk * .03)[0]; x = x[max(0, e[0] - 240):e[-1] + 1500]; x = x / pk * .85; n = min(len(x), 1200); x[-n:] *= np.linspace(1, 0, n)
    sf.write(f"{ep}/build/vo_{L['id']}.wav", x, sr); y = torchaudio.functional.resample(torch.tensor(x, dtype=torch.float32), sr, 16000)
    with torch.no_grad(): lp = torch.log_softmax(M(((y - y.mean()) / y.std()).unsqueeze(0)).logits, -1)
    W = L['text'].split(); cl = [re.sub(r"[^A-Z']", '', w.upper().replace('’', "'")) for w in W]; ids = [V[c] for i, w in enumerate(cl) for c in (w + ('|' if i < len(cl) - 1 else ''))]
    al, sc = torchaudio.functional.forced_align(lp, torch.tensor([ids]), blank=P.tokenizer.pad_token_id); sp_ = torchaudio.functional.merge_tokens(al[0], sc[0].exp(), blank=P.tokenizer.pad_token_id); r = len(y) / lp.shape[1] / 16000; k = 0; words = []
    for i, w in enumerate(cl): a = sp_[k].start * r; b = sp_[k + len(w) - 1].end * r; words.append([W[i], round(max(0, a - .02), 3), round(b + .03, 3)]); k += len(w) + 1
    d = round(len(x) / sr, 3); out.append({'id': L['id'], 'who': L['who'], 'at': L['at'], 'dur': d, 'words': words}); print(f"{L['id']:3} {L['who']:8} {L['at']:6.2f} to {L['at'] + d:6.2f}  align {sc.exp().mean():.2f}  " + ' '.join(f'{w}@{a:.2f}' for w, a, b in words))
for a, b in zip(out, out[1:]):
    if a['at'] + a['dur'] > b['at'] + .02: print('OVERLAP', a['id'], b['id'], round(a['at'] + a['dur'] - b['at'], 2))
open(f'{ep}/timing.js', 'w').write('window.LINES=' + json.dumps(out) + ';\n')
