---
name: cartoon-story-shorts
description: Make a 45-70 s vertical "true story with a twist" cartoon short - flat bean-head cartoon characters in a real 3D toon world (three.js), fast narrator, one-word white captions, light comedic music. Use when the user asks for a cartoon story short, a "weird true story" short, or this skill by name.
---

# Cartoon story shorts

A fast narrator tells a weird TRUE story: someone does something that sounds dumb, everyone laughs, disaster hits the
people who laughed, then "you see..." explains the real science. Picture: flat cartoon characters (white bean heads,
stick limbs) standing in a 3D toon town rendered with three.js. Every frame is rendered from code, no AI video generator.

Read `references/style.md` before writing anything. `examples/iron-spike/` is a complete working example
(the lightning-rod story): copy it and change the story, sets and shots.

## Workflow (ask the user to approve at each ✋)
1. **Story.** Find a real story with a physical cause and effect (it must be visual). Fact-check every number against
   2+ sources. If sources disagree on a number, leave it out. The main "he" can be an everyman, said out loud to the user.
   ✋ Show 3 ideas, the user picks.
2. **Script** (~230-250 words, 60-70 s) following the 6 beats in style.md. ✋ Approve before any voice is made.
3. **Voice.** A fast, casual male narrator (ElevenLabs works: e.g. a "casual young storyteller" voice, eleven_v4,
   tag `[fast, steady, casual storyteller, almost no pauses]`). Save as `vo.mp3` next to the scene.
4. **Word timings** (free, no transcription): `python scripts/words.py vo.mp3 script.txt > words.js`
5. **World + shots.** Copy `engine/scene_template.html` → `scene.html`. It contains the toolkit:
   - `house()`, `mesh()` (toon material + black ink outline), canvas textures (plaster, roof tiles, cobble, stone, wood)
   - `card()` + `place()` + `drawChar(spec)` for cartoon characters (expr: neutral/laugh/smug/angry/shock/det,
     hats: flat/priest/bonnet/hair, arm angles, tools)
   - sky shader, clouds, rain, lights, `setCam(pos, look, fov, roll)` with ease-out camera moves
   - `render(t)` = one `if (t < …)` block per shot, times taken from the sentence starts in words.js
   Build ONE place first, render 3 stills, ✋ show them, then the rest.
6. **Check stills**: serve the folder (`python -m http.server 8766`) and
   `node scripts/render.js stills 30 <seconds> 30,140,300 8766` → look at every still: faces readable? characters not
   cut off? caption not on a face? camera not inside a wall?
7. **Render**: `node scripts/render.js frames 30 <seconds> all 8766` (two processes on halves if slow).
8. **Sound**: edit `examples/iron-spike/audio.py` (music groove + sfx event times) → music.wav, sfx.wav; mix:
   `ffmpeg -i vo.mp3 -i music.wav -i sfx.wav -filter_complex "[0:a]asplit[v][sc];[1:a]volume=0.4[m];[m][sc]sidechaincompress=threshold=0.03:ratio=5[md];[2:a]volume=0.6[s];[v][md][s]amix=inputs=3:normalize=0,loudnorm=I=-14:TP=-1.5[a]" -map "[a]" mix.wav`
9. **Encode**: `ffmpeg -framerate 30 -i frames/f%04d.jpg -i mix.wav -vf format=yuv420p -c:v libx264 -crf 18 -c:a aac -shortest short.mp4`

## Fix loop (this is how v1 becomes yours)
Tell Claude in normal words: "too empty" (add props: carts, barrels, lamps, flowers), "too dark" (raise hemi light,
warmer sun), "camera feels dead" (whip pan between places, follow an object), "faces too small" (move the camera in).
Re-render only the changed seconds.

## Setup
- Claude (desktop or Claude Code), Node 18+, Python 3, ffmpeg, Google Chrome.
- `npm i three playwright-core` in your project folder.
- Optional: an ElevenLabs account for the voice.
