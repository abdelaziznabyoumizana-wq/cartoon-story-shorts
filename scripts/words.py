"""Word timings for one-word captions, no paid transcription needed.
usage: python words.py voice.mp3 script.txt [max_seconds] > words.js
Aligns sentences to the voice's pauses (align2.py, ~0.08 s), then spreads each sentence's words by length."""
import sys, json, subprocess, os
mp3, txt = sys.argv[1], sys.argv[2]; cap = float(sys.argv[3]) if len(sys.argv) > 3 else 1e9
here = os.path.dirname(os.path.abspath(__file__))
S = json.loads(subprocess.check_output(['python3', os.path.join(here, 'align2.py'), mp3, txt]))
W = []
for s in S:
    if s['start'] > cap: break
    ws = s['text'].split(); L = [len(w.strip('.,?!:;"')) + 1.5 for w in ws]; tot = sum(L); t = s['start']
    for w, l in zip(ws, L):
        d = (s['end'] - s['start']) * l / tot; W.append([w, round(t, 3), round(t + d, 3)]); t += d
print('const WORDS=' + json.dumps(W) + ';')
