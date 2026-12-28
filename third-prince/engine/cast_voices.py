"""Side character voices with Chatterbox. python cast_voices.py <ref dir> <out dir> <takes>   (runs on CPU)"""
import os; os.environ["HF_HUB_DISABLE_XET"] = "1"
import sys, torch, time, soundfile as sf
from chatterbox.tts import ChatterboxTTS
refs, out, takes = sys.argv[1], sys.argv[2], int(sys.argv[3])
torch.set_num_threads(4); m = ChatterboxTTS.from_pretrained('cpu')
L = {'s1': ('servant', "Your Highness! The Third Prince has awakened!", .75, .45),
     'g1': ('king', "You're the third son. You have no talent, no military achievements, and absolutely no chance of inheriting my throne.", .55, .45),
     'f1': ('prince1', "Perhaps he should become a royal gardener.", .65, .45),
     'g2': ('king', "How… did you know?", .5, .35),
     'g3': ('king', "Third Prince… from today, you will oversee the reconstruction of this castle.", .55, .4)}
for k, (r, t, ex, cfg) in L.items():
    m.prepare_conditionals(f'{refs}/ref_{r}.wav', exaggeration=ex)
    for i in range(takes):
        torch.manual_seed(100 + i); t0 = time.time(); w = m.generate(t, exaggeration=ex, cfg_weight=cfg, temperature=.75).squeeze(0).numpy()
        sf.write(f'{out}/{k}_{i}.wav', w, m.sr); print(k, i, round(len(w) / m.sr, 2), 's took', round(time.time() - t0), flush=True)
