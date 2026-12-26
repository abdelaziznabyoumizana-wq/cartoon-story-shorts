// node render.js <ep> stills 0,1.5,3 <outdir>    |    node render.js <ep> video <from> <to> <file.mp4>   (50 fps, frames piped to ffmpeg)
const { chromium } = require('playwright'), { spawn } = require('child_process'), fs = require('fs'), path = require('path');
(async () => {
  const [ep, mode, a, b, file] = process.argv.slice(2), root = path.dirname(__dirname), FPS = 50;
  const br = await chromium.launch({ args: ['--allow-file-access-from-files'] }), p = await br.newPage({ viewport: { width: 540, height: 960 } });
  p.on('pageerror', e => { console.log('PAGE ERROR', e.message); process.exitCode = 1; }); p.on('console', m => { if (m.type() === 'error') console.log('CONSOLE', m.text().slice(0, 900)); });
  await p.goto('file://' + path.join(root, ep, 'index.html')); await p.waitForFunction(() => window.ready, null, { timeout: 60000 });
  const shot = async t => Buffer.from((await p.evaluate(t => { render(t); return document.getElementById('out').toDataURL('image/jpeg', .95); }, t)).slice(23), 'base64');
  if (mode === 'stills') { fs.mkdirSync(b, { recursive: true }); for (const t of a.split(',')) { const s = Date.now(); fs.writeFileSync(path.join(b, `s_${(+t).toFixed(2).padStart(5, '0')}.jpg`), await shot(+t)); if (process.env.TIME) console.log(t, Date.now() - s, 'ms'); } }
  else {
    const ff = spawn('ffmpeg', ['-y', '-loglevel', 'error', '-f', 'image2pipe', '-framerate', FPS, '-c:v', 'mjpeg', '-i', '-', '-vf', 'scale=in_range=pc:out_range=tv,format=yuv420p', '-c:v', 'libx264', '-preset', 'medium', '-crf', '17', '-g', '100', '-colorspace', 'bt709', '-color_primaries', 'bt709', '-color_trc', 'bt709', file], { stdio: ['pipe', 'inherit', 'inherit'] });
    const n0 = Math.round(a * FPS), n1 = Math.round(b * FPS); for (let i = n0; i < n1; i++) { if (!ff.stdin.write(await shot(i / FPS))) await new Promise(r => ff.stdin.once('drain', r)); if (i % 100 === 0) console.log(i, '/', n1); }
    ff.stdin.end(); await new Promise(r => ff.on('close', r));
  }
  await br.close();
})();
