# Server Zero
Five-part animated series, 1080 x 1920, 50 fps, rendered from code with three.js r128. Start with `docs/1-story-bible.md`.

## Setup (not stored in git)
- `python3 -m venv venv && venv/bin/pip install kokoro-onnx onnx soundfile scipy numpy`
- Put `kokoro-v1.0.onnx` and `voices-v1.0.bin` in `models/` (from the kokoro-onnx GitHub releases, tag model-files-v1.0)
- Node with Playwright and Chromium, ffmpeg, ImageMagick (contact sheets only)

## Make an episode
1. `venv/bin/python engine/voice.py ep1`: voices and word timings
2. `venv/bin/python engine/audio.py ep1`: soundtrack at -14 LUFS
3. `bash engine/sheet.sh ep1 sheet.jpg "0 5 10"`: look at stills
4. `bash engine/build.sh ep1`: full render
5. `bash engine/qa.sh ep1 qa.jpg`: check the finished file

Open `ep1/index.html` through a local web server for a silent live preview.
