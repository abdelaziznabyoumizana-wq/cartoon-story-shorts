// Server Zero engine 1/2: maths, materials, film output, camera, captions. Every frame is a pure function of t.
const W = 1080, H = 1920;
const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const lerp = (a, b, p) => a + (b - a) * p;
const mix3 = (a, b, p) => a.map((v, i) => lerp(v, b[i], p));
const ss = (a, b, t) => { const p = clamp((t - a) / (b - a)); return p * p * (3 - 2 * p); };      // smooth 0..1 between a and b
const outQ = (a, b, t) => 1 - Math.pow(1 - clamp((t - a) / (b - a)), 3);                             // fast start, soft landing
const inQ = (a, b, t) => Math.pow(clamp((t - a) / (b - a)), 3);
const pulse = (a, b, t, f = .15) => ss(a, a + f, t) * (1 - ss(b - f, b, t));
const hash = n => { const s = Math.sin(n * 127.1 + 311.7) * 43758.5453; return s - Math.floor(s); };
const noise = (t, k = 0) => { const i = Math.floor(t), f = t - i, u = f * f * (3 - 2 * f); return lerp(hash(i + k * 57.3), hash(i + 1 + k * 57.3), u) * 2 - 1; };

// ---------- renderer ----------
const renderer = new THREE.WebGLRenderer({ antialias: true, preserveDrawingBuffer: true });
renderer.setPixelRatio(1); renderer.setSize(W, H, false);
renderer.outputEncoding = THREE.sRGBEncoding;
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.shadowMap.enabled = true; renderer.shadowMap.type = THREE.PCFShadowMap;
const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(40, W / H, .05, 90);

// ---------- materials and geometry ----------
const col = c => new THREE.Color(c).convertSRGBToLinear();
const cache = {};
const mat = (c, rough = .55, metal = 0) => cache[[c, rough, metal]] || (cache[[c, rough, metal]] = new THREE.MeshStandardMaterial({ color: col(c), roughness: rough, metalness: metal }));
const glow = (c, k = 1) => new THREE.MeshBasicMaterial({ color: col(c).multiplyScalar(k), toneMapped: false, fog: false });
function tex(w, h, draw) { const c = document.createElement('canvas'); c.width = w; c.height = h; const g = c.getContext('2d'); if (draw) draw(g, w, h); const t = new THREE.CanvasTexture(c); t.encoding = THREE.sRGBEncoding; t.anisotropy = 4; t.g = g; return t; }
const pic = (t, rough = .7) => new THREE.MeshStandardMaterial({ map: t, roughness: rough, transparent: true });
const lit = (t, k = 1) => new THREE.MeshBasicMaterial({ map: t, color: new THREE.Color(k, k, k), toneMapped: false, transparent: true, fog: false });
function rbox(w, h, d, r = .04) {                      // rounded box: exact size, smooth normals
  const id = 'b' + [w, h, d, r]; if (cache[id]) return cache[id];
  r = Math.min(r, w / 2, h / 2, d / 2);
  const S = 5, half = .5 / S, g = new THREE.BoxGeometry(1, 1, 1, S, S, S), p = g.attributes.position, n = g.attributes.normal, v = new THREE.Vector3();
  for (let i = 0; i < p.count; i++) { const a = [p.getX(i), p.getY(i), p.getZ(i)], s = a.map(Math.sign); v.set(a[0] - s[0] * half, a[1] - s[1] * half, a[2] - s[2] * half).normalize(); p.setXYZ(i, s[0] * (w / 2 - r) + v.x * r, s[1] * (h / 2 - r) + v.y * r, s[2] * (d / 2 - r) + v.z * r); n.setXYZ(i, v.x, v.y, v.z); }
  return cache[id] = g;
}
const M = (m, r) => typeof m === 'string' ? mat(m, r) : m;
function add(p, geo, m, x = 0, y = 0, z = 0, sh = true) { const o = new THREE.Mesh(geo, M(m)); o.position.set(x, y, z); o.castShadow = o.receiveShadow = sh; p.add(o); return o; }
const box = (p, w, h, d, m, x, y, z, r) => add(p, rbox(w, h, d, r), m, x, y, z);
const slab = (p, w, h, d, m, x, y, z) => add(p, cache['s' + [w, h, d]] || (cache['s' + [w, h, d]] = new THREE.BoxGeometry(w, h, d)), m, x, y, z);
const BALL = new THREE.SphereGeometry(1, 20, 14);
const ball = (p, r, m, x, y, z) => { const o = add(p, BALL, m, x, y, z); o.scale.setScalar(r); return o; };
const plane = (p, w, h, m, x, y, z) => add(p, new THREE.PlaneGeometry(w, h), m, x, y, z, false);
const group = (p, x = 0, y = 0, z = 0) => { const g = new THREE.Group(); g.position.set(x, y, z); p.add(g); return g; };
const light = (p, L, x, y, z) => { L.position.set(x, y, z); p.add(L); return L; };
function beam(p, r0, r1, h, c, k) {                    // volumetric light cone, brightest at the top
  const m = new THREE.ShaderMaterial({ transparent: true, depthWrite: false, side: THREE.DoubleSide, blending: THREE.AdditiveBlending, uniforms: { c: { value: col(c) }, k: { value: k } },
    vertexShader: 'varying float y;varying vec3 n,v;void main(){y=uv.y;vec4 q=modelViewMatrix*vec4(position,1.);n=normalMatrix*normal;v=-q.xyz;gl_Position=projectionMatrix*q;}',
    fragmentShader: 'uniform vec3 c;uniform float k;varying float y;varying vec3 n,v;void main(){float e=pow(abs(dot(normalize(n),normalize(v))),1.6);gl_FragColor=vec4(c*k*e*y*y,1.);}' });
  const o = add(p, new THREE.CylinderGeometry(r0, r1, h, 40, 1, true), m, 0, 0, 0, false); o.renderOrder = 5; return o;
}

// ---------- mirror floor ----------
const mirrorRT = new THREE.WebGLRenderTarget(540, 960), mirrorCam = new THREE.PerspectiveCamera(), mirrorMat = new THREE.Matrix4();
const floors = [];
function glossFloor(p, w, d, t, x, z, strength = .5, rx = 1, rz = 1) {
  t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(rx, rz);
  const m = new THREE.MeshStandardMaterial({ map: t, roughness: .7 });
  m.onBeforeCompile = s => {
    s.uniforms.rT = { value: mirrorRT.texture }; s.uniforms.rM = { value: mirrorMat }; s.uniforms.rK = { value: strength };
    s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nuniform mat4 rM; varying vec4 rP;').replace('#include <project_vertex>', '#include <project_vertex>\nrP = rM * modelMatrix * vec4(position,1.);');
    s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nuniform sampler2D rT; uniform float rK; varying vec4 rP;')
      .replace('#include <emissivemap_fragment>', `#include <emissivemap_fragment>
        vec2 q = rP.xy / rP.w; vec3 rc = vec3(0.); float bl = .0016;
        for (int i = -3; i <= 3; i++) { rc += texture2D(rT, q + vec2(float(i) * bl * .5, float(i) * bl * 1.7)).rgb; }
        float fr = pow(1. - abs(normalize(vViewPosition).y * .0 + dot(normalize(vNormal), normalize(vViewPosition))), 2.);
        totalEmissiveRadiance += rc / 7. * rK * (.35 + .65 * fr);`);
  };
  const f = add(p, new THREE.PlaneGeometry(w, d), m, x, 0, z); f.rotation.x = -Math.PI / 2; f.castShadow = false; floors.push(f); return f;
}

// ---------- camera: position, target, fov, roll, handheld amount ----------
const camT = new THREE.Vector3();
function cam(t, pos, at, fov = 40, { roll = 0, hand = 0 } = {}) {
  const h = i => hand * (noise(t * 1.3, i) * .7 + noise(t * 3.1, i + 9) * .3);
  camera.fov = fov; camera.updateProjectionMatrix(); camera.up.set(0, 1, 0);
  camera.position.set(pos[0] + h(1) * .5, pos[1] + h(2) * .5, pos[2] + h(3) * .3);
  camT.set(at[0] + h(4), at[1] + h(5), at[2]); camera.lookAt(camT);
  camera.rotateZ(roll + h(6) * .15); camera.updateMatrixWorld();
}

// ---------- film output ----------
const out = document.getElementById('out').getContext('2d', { willReadFrequently: false });
const small = document.createElement('canvas'); small.width = 216; small.height = 384; const sg = small.getContext('2d');
const vig = document.createElement('canvas'); vig.width = 270; vig.height = 480;
{ const g = vig.getContext('2d'), r = g.createRadialGradient(135, 225, 110, 135, 240, 300); r.addColorStop(0, 'rgba(0,0,0,0)'); r.addColorStop(1, 'rgba(0,0,8,.62)'); g.fillStyle = r; g.fillRect(0, 0, 270, 480); }
const grain = document.createElement('canvas'); grain.width = grain.height = 512;
{ const g = grain.getContext('2d'), d = g.createImageData(512, 512); for (let i = 0; i < d.data.length; i += 4) { const v = 255 * hash(i * .37); d.data[i] = d.data[i + 1] = d.data[i + 2] = v; d.data[i + 3] = 13; } g.putImageData(d, 0, 0); }
function film(t, { bloom = .55, glitch = 0, fade = 0, flash = 0, vg = 1 } = {}) {
  const live = floors.find(f => { let o = f; while (o) { if (!o.visible) return false; o = o.parent; } return true; });
  if (live) {
    mirrorCam.copy(camera); mirrorCam.up.set(0, 1, 0); mirrorCam.position.set(camera.position.x, -camera.position.y, camera.position.z); mirrorCam.lookAt(camT.x, -camT.y, camT.z); mirrorCam.updateMatrixWorld();
    mirrorMat.set(.5, 0, 0, .5, 0, .5, 0, .5, 0, 0, .5, .5, 0, 0, 0, 1).multiply(mirrorCam.projectionMatrix).multiply(mirrorCam.matrixWorldInverse);
    live.visible = false; renderer.setRenderTarget(mirrorRT); renderer.clear(); renderer.render(scene, mirrorCam); renderer.setRenderTarget(null); live.visible = true;
    renderer.shadowMap.autoUpdate = false; renderer.render(scene, camera); renderer.shadowMap.autoUpdate = true;
  } else renderer.render(scene, camera);
  out.globalCompositeOperation = 'source-over'; out.globalAlpha = 1; out.filter = 'none';
  out.drawImage(renderer.domElement, 0, 0);
  if (glitch) for (let i = 0; i < 9; i++) { const k = Math.floor(t * 25) * 13 + i, y = hash(k) * H, h = 20 + hash(k + 1) * 130; out.drawImage(renderer.domElement, 0, y, W, h, (hash(k + 2) - .5) * 240 * glitch, y, W, h); }
  sg.globalCompositeOperation = 'source-over'; sg.filter = 'none'; sg.drawImage(renderer.domElement, 0, 0, 216, 384);
  sg.globalCompositeOperation = 'multiply'; sg.drawImage(small, 0, 0); sg.drawImage(small, 0, 0);
  out.globalCompositeOperation = 'lighter'; out.imageSmoothingQuality = 'high';
  out.filter = 'blur(14px)'; out.globalAlpha = bloom; out.drawImage(small, 0, 0, W, H); out.filter = 'blur(48px)'; out.globalAlpha = bloom * .7; out.drawImage(small, 0, 0, W, H);
  out.filter = 'none'; out.globalAlpha = 1; out.globalCompositeOperation = 'source-over'; out.globalAlpha = vg; out.drawImage(vig, 0, 0, W, H); out.globalAlpha = 1;
  const f = Math.round(t * 50), gx = Math.floor(hash(f) * 512), gy = Math.floor(hash(f + .5) * 512);
  for (let x = -gx; x < W; x += 512) for (let y = -gy; y < H; y += 512) out.drawImage(grain, x, y);
  if (fade > 0) { out.fillStyle = `rgba(0,0,0,${fade})`; out.fillRect(0, 0, W, H); }
  if (flash > 0) { out.fillStyle = `rgba(215,240,255,${flash})`; out.fillRect(0, 0, W, H); }
}

// ---------- captions: one word at a time, no transitions ----------
const CAP = [];
for (const L of window.LINES) L.words.forEach(([w, a, b], i) => { const n = L.words[i + 1]; CAP.push({ w: w.replace(/…/g, '').replace(/[.,]$/, ''), a: L.at + a, b: L.at + (n && n[1] - b < .3 ? n[1] : b + .1), who: L.who }); });
CAP.forEach((c, i) => { const n = CAP[i + 1]; if (n) c.b = Math.min(c.b, n.a); });
function big(s, x, y, size, { fill = '#fff', max = 860, line = .2, alpha = 1 } = {}) {
  out.save(); out.globalAlpha = alpha; out.textAlign = 'center'; out.textBaseline = 'middle'; out.lineJoin = 'round';
  out.font = `800 ${size}px Poppins`; const w = out.measureText(s).width + size * line; if (w > max) { size *= max / w; out.font = `800 ${size}px Poppins`; }
  out.lineWidth = size * line; out.strokeStyle = '#000'; out.strokeText(s, x, y); out.fillStyle = fill; out.fillText(s, x, y); out.restore();
}
function captions(t) { const c = CAP.find(c => t >= c.a - 1e-4 && t < c.b); if (c) big(c.w, W / 2, H * .67, 122); }
// how far a speaker's mouth is open right now, from the word timings
function mouth(t, who) { for (const L of window.LINES) if (L.who === who && t >= L.at && t <= L.at + L.dur) for (const [w, a, b] of L.words) if (t - L.at >= a && t - L.at <= b) { const n = Math.max(1, (w.match(/[aeiouy]+/gi) || [1]).length); return Math.abs(Math.sin((t - L.at - a) / (b - a) * Math.PI * n)) * .85 + .15; } return 0; }
// a large answer card for the vote
function voteCard(x, y, w, h, c, k, text, a, hot) {
  if (a <= 0) return; const r = 36; out.save(); out.globalAlpha = a; out.fillStyle = 'rgba(10,14,24,.92)'; out.strokeStyle = c; out.lineWidth = hot ? 14 : 8; out.beginPath();
  out.moveTo(x + r, y); out.arcTo(x + w, y, x + w, y + h, r); out.arcTo(x + w, y + h, x, y + h, r); out.arcTo(x, y + h, x, y, r); out.arcTo(x, y, x + w, y, r); out.closePath(); out.fill(); out.stroke(); out.restore();
  big(k, x + 120, y + h / 2 + 8, 180, { fill: c, alpha: a, line: .1 }); text.forEach((s, i) => big(s, x + (w + 200) / 2, y + h / 2 + (i - (text.length - 1) / 2) * 88 + 4, 82, { max: w - 270, alpha: a, line: .12 }));
}
