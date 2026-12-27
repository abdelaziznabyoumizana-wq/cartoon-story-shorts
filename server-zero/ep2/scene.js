// Episode 2 shots. Times follow ep2/timeline.md, which the soundtrack also follows.
window.DURATION = 65;
const kai = character(KAI), admin = character(ADMIN_COPY), eli = character(ELI); admin.root.scale.setScalar(1.16);
for (const c of [kai, admin, eli]) scene.add(c.root);
scene.background = col('#0c1017'); scene.fog = new THREE.Fog(col('#121823'), 7, 22);
const RED = 28, PURGE = 28, PRESS = 46.1, LIFT = 46.9, CATCH = 48.9, BLACK = 61.3;
const HITS = [0, .78, 1.45], BANGS = [33.6, 34.0, 34.4, 34.8, 35.2];
const face3 = (x, z, tx, tz) => Math.atan2(tx - x, tz - z);                    // which way to stand to face a point
const SCARED = { hold: 1, brow: .8, tilt: .9, open: 1.16, pupil: .72 }, TERROR = { hold: 1, brow: 1, tilt: 1.1, open: 1.28, pupil: .55, wide: .6 };

// ---------- the old recording: rendered once at load from a security camera. Kai is standing inside the cell. ----------
const reel = [];
function shootReel() {
  labState(20); crack.visible = false; eli.root.visible = admin.root.visible = false;
  for (let i = 0; i < 9; i++) {
    const p = ss(3, 7, i); pose(kai, 2 + i * .3, { x: CX + .1, z: -3.75, look: [.1 - .1 * p, lerp(.35, -.38, p)], face: { mouth: 0, gy: lerp(.5, -.3, p) } });
    camera.aspect = 4 / 3; camera.fov = 44; camera.up.set(0, 1, 0); camera.position.set(-1.25, 2.75, -.7); camera.lookAt(CX, 1.0, -3.5); camera.updateProjectionMatrix(); camera.updateMatrixWorld();
    renderer.setViewport(0, 0, 800, 600); renderer.clear(); renderer.render(scene, camera);
    const c = document.createElement('canvas'); c.width = 800; c.height = 600; const g = c.getContext('2d'); g.filter = 'saturate(.55) contrast(1.25) brightness(1.05)'; g.drawImage(renderer.domElement, 0, H - 600, 800, 600, 0, 0, 800, 600); reel.push(c);
  }
  renderer.setViewport(0, 0, W, H); camera.aspect = W / H; eli.root.visible = admin.root.visible = true;
}

// ---------- screens ----------
function drawMon(t) {
  const g = monT.g, F = Math.floor(t * 25); g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillStyle = '#04070b'; g.fillRect(0, 0, 900, 1000);
  const on = t > 15.6 && t < 26.6; if (on) {
    g.fillStyle = '#06141c'; g.fillRect(0, 0, 900, 1000); const rec = t > 20.6;
    if (t < 15.75) { g.fillStyle = '#dff8ff'; g.fillRect(0, 490 - (t - 15.6) * 3200, 900, 20 + (t - 15.6) * 6400); }
    else if (!rec) {
      g.globalAlpha = 1; g.fillStyle = '#0d2a38'; g.fillRect(250, 70, 400, 400);          // avatar portrait
      g.fillStyle = '#f0a818'; g.fillRect(330, 350, 240, 120); g.fillStyle = '#d99c72'; g.fillRect(355, 190, 190, 170); g.fillStyle = '#2b1c19'; g.fillRect(338, 140, 224, 82); g.fillStyle = '#20242e'; g.fillRect(322, 225, 34, 92); g.fillRect(544, 225, 34, 92); g.fillStyle = '#37e0ff'; g.fillRect(328, 250, 12, 42); g.fillRect(560, 250, 12, 42);
      for (const x of [408, 492]) { g.fillStyle = '#fff'; g.beginPath(); g.ellipse(x, 268, 19, 24, 0, 0, 7); g.fill(); g.fillStyle = '#17110f'; g.beginPath(); g.arc(x, 268, 10, 0, 7); g.fill(); } g.fillStyle = '#17110f'; g.fillRect(425, 326, 50, 6); g.fillStyle = '#fff'; g.font = '800 74px Poppins'; g.fillText('01', 450, 416);
      g.fillStyle = '#e8fbff'; g.font = '800 128px Poppins'; g.fillText('kai_001', 450, 575);
      g.globalAlpha = 1; g.fillStyle = '#8fd6ea'; g.font = '800 56px Poppins'; g.fillText('ACCOUNT STATUS', 450, 705); if (t % .5 < .36 || t > 17) { g.fillStyle = '#e0283c'; g.fillRect(150, 760, 600, 150); g.fillStyle = '#fff'; g.font = '800 124px Poppins'; g.fillText('DELETED', 450, 842); }
    } else {
      const n = Math.min(8, Math.floor((t - 20.6) * 6)); g.drawImage(reel[n % 9], 100, 0, 600, 600, 0, 170, 900, 800); g.fillStyle = 'rgba(0,0,0,.25)'; for (let y = (t * 60) % 8; y < 800; y += 8) g.fillRect(0, y + 170, 900, 3);
      const j = 170 + hash(F) * 760; g.fillStyle = 'rgba(200,240,255,.14)'; g.fillRect(0, j, 900, 40); g.fillStyle = '#ff3a2a'; g.beginPath(); g.arc(70, 235, 20, 0, 7); g.fill(); g.textAlign = 'left'; g.fillStyle = '#fff'; g.font = '800 50px Poppins'; g.fillText('REC', 104, 239); g.textAlign = 'center';
      if (t > 21) { g.fillStyle = '#e0283c'; g.fillRect(0, 20, 900, 150); g.fillStyle = '#fff'; g.font = '800 116px Poppins'; g.fillText('3 YEARS AGO', 450, 102, 830); }
    }
    if (t < 16.1 || (t > 20.55 && t < 20.8) || t > 26.3) for (let i = 0; i < 12; i++) { const y = hash(F * 7 + i) * 1000, h = 10 + hash(i + F) * 60; g.drawImage(monT.image, 0, y, 900, h, (hash(F + i * 3) - .5) * 180, y, 900, h); }
  }
  monT.needsUpdate = true; return on;
}
function drawMon2(t) {
  const g = mon2T.g, F = Math.floor(t * 25); g.fillStyle = '#04070b'; g.fillRect(0, 0, 1200, 760);
  if (t > 59.7) { g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillStyle = '#1c0406'; g.fillRect(0, 0, 1200, 760); g.fillStyle = '#ffb9b0'; g.font = '800 104px Poppins'; g.fillText('ADMINISTRATOR', 600, 150, 1100); g.fillText('STATUS', 600, 270); if (t % .36 < .27 || t > 60.2) { g.fillStyle = '#ff2f22'; g.fillRect(40, 370, 1120, 310); g.fillStyle = '#fff'; g.font = '800 172px Poppins'; g.fillText('COPY', 600, 452); g.fillText('DETECTED', 600, 606, 1060); }
    if (t < 59.9) for (let i = 0; i < 12; i++) { const y = hash(F * 7 + i) * 760; g.drawImage(mon2T.image, 0, y, 1200, 40, (hash(F + i * 3) - .5) * 300, y, 1200, 40); } }
  mon2T.needsUpdate = true;
}
function drawPurge(t) {
  const g = purgeT.g; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillStyle = '#0a0305'; g.fillRect(0, 0, 900, 260);
  if (t < RED) { g.fillStyle = '#5fc9e6'; g.font = '800 96px Poppins'; g.fillText('PLAYER 000', 450, 138); }
  else if (t < PRESS + .5) { const s = Math.max(0, 20 - Math.floor(Math.max(0, t - PURGE))); g.fillStyle = '#ff6a55'; g.font = '800 64px Poppins'; g.fillText('CONTAINMENT PURGE', 450, 56, 860); g.fillStyle = t % 1 < .8 || t < PURGE ? '#ff2f22' : '#7a120c'; g.font = '800 178px Poppins'; g.fillText('00:' + String(s).padStart(2, '0'), 450, 172); }
  else { g.fillStyle = '#38f08a'; g.font = '800 128px Poppins'; g.fillText('RELEASED', 450, 138, 840); }
  purgeT.needsUpdate = true;
}

// ---------- the room at time t ----------
function labState(t) {
  const alarm = ss(RED, RED + .12, t) * (1 - ss(PRESS + .1, PRESS + .6, t)), after = ss(PRESS + .3, PRESS + 1.2, t), a = t * 5.2, on = drawMon(t); drawMon2(t); drawPurge(t);
  const base = 1 - .5 * alarm - .3 * after; labL.h.intensity = .72 * base; labL.key.intensity = 1.35 * (1 - .6 * alarm - .25 * after); labL.cell.intensity = 1.35 * (1 - .55 * alarm);
  labL.r1.intensity = alarm * (.95 + .8 * Math.sin(a)); labL.r2.intensity = alarm * (.7 - .55 * Math.sin(a)) + (t > 59.7 ? 1.4 : 0); labL.mon.intensity = on ? 1.5 * (t > 26.3 ? hash(Math.floor(t * 25)) : 1) : 0; labL.mon.color.copy(col(t > 20.6 ? '#a6e9ff' : '#7fe0ff'));
  strips.forEach(s => s.material.color.copy(col(alarm > .5 ? '#ff3020' : '#dcebff')).multiplyScalar(alarm > .5 ? .5 : 1 - .6 * after));
  beacons.forEach((b, i) => { b.lamp.material.color.copy(col('#ff2a1a')).multiplyScalar(alarm > .1 ? 1.3 : .12); b.arm.rotation.y = a * (i % 2 ? 1 : -1) + i * 2; b.b.visible = alarm > .1; b.b.material.uniforms.k.value = .5 * alarm; });
  const c = new THREE.Color(), n = Math.floor(t * 6); for (let i = 0; i < 160; i++) ledG.setColorAt(i, c.copy(col(alarm > .5 ? '#ff3a22' : i % 5 ? '#37e0ff' : '#38f08a')).multiplyScalar(hash(i * 3 + Math.floor((n + i) / 3)) > .4 ? 1 : .12)); ledG.instanceColor.needsUpdate = true;
  // glass: shiver, ripples, crack, lift
  const hits = [...HITS, ...BANGS], last = hits.filter(h => h <= t + 1e-6).pop() ?? -9, d = t - last, k = Math.exp(-7 * d) * (d < 1 ? 1 : 0), up = ss(LIFT, LIFT + 1.1, t); pane.position.set(CX, 1.52 + up * 2.95, G + .035 * Math.sin(d * 95) * k); pane.visible = up < .99; crack.visible = true; crack.scale.setScalar(t < HITS[1] ? .32 : t < HITS[2] ? .52 : t < BANGS[0] ? .8 : .8 + .06 * BANGS.filter(h => h <= t).length);
  ripples.forEach(r => { r.scale.setScalar(.09 + d * 1.5); r.material.opacity = d < .22 ? .8 * (1 - d / .22) : 0; }); smudges.forEach(s => { s.material.opacity = t < 47 ? .5 * Math.exp(-Math.max(0, d - .2) * .5) + .08 : 0; });
  btn.position.z = .13 - .055 * pulse(PRESS - .02, PRESS + .5, t, .03); btnM.emissiveIntensity = t > PRESS ? .1 : .35 + .5 * alarm * (.5 + .5 * Math.sin(t * 12)); btnM.emissive.copy(col(t > PRESS ? '#38f08a' : '#ff2a1a'));
  const D = new THREE.Object3D(), st = t - 46.75; for (let i = 0; i < 46; i++) { const b = st - hash(i) * .7, q = b / (1.1 + hash(i + 3)); D.position.set(CX + (hash(i + 1) - .5) * 2.6, .1 + (hash(i + 2) > .5 ? 2.8 : 0) + (hash(i + 2) > .5 ? -1 : 1) * q * .9, G + .1 + q * (.5 + hash(i + 4))); D.scale.setScalar(b > 0 && q < 1 ? .35 + q * 1.3 : 1e-4); D.quaternion.copy(camera.quaternion); D.updateMatrix(); steamG.setMatrixAt(i, D.matrix); } steamG.instanceMatrix.needsUpdate = true; steamG.visible = st > 0 && st < 2.8; steamG.material.opacity = .13 * (1 - ss(1.6, 2.8, st));
}

// ---------- acting ----------
const press = (t, hits) => { let p = 0; for (const h of hits) { const d = t - h; p = Math.max(p, d < 0 ? ss(-.13, 0, d) : 1 - ss(.16, .32, d)); } return p; };
const KNEEL = [[-1.5, 1.55, 0], [.12, 1.42, .5]], K4 = [1.2, 1.2], PAN = [PX - .28, -2.29], EK = [-1.78, -2.66], EC = [-1.4, -2.64], KK = [-1.74, -2.02], KT = [-1.55, -1.6];
function actEli(t) {
  const m = mouth(t, 'eli'), base = { x: CX, z: -3.5, ry: 0 };
  if (t < 2.4) { const p = press(t, HITS); return pose(eli, t, { ...base, z: -3.55 + .1 * p, lean: .1 + .16 * p, look: [.06 * Math.sin(t * 9), .0], arms: [[2.08 + .2 * (1 - p), -.12, .95 * (1 - p)], [2.08 + .2 * (1 - p), -.12, .95 * (1 - p)]], face: { ...TERROR, mouth: Math.max(.72, m), wide: .9, gx: .1 } }); }
  if (t < 17) { const pt = ss(9.4, 9.7, t) * (1 - ss(11, 11.4, t)), talk = ss(13.7, 14, t); return pose(eli, t, { ...base, lean: .14 + .06 * talk, look: [lerp(.35, .2, talk), 0], arms: [[1.36, .08, .15], [lerp(1.36, 1.5, pt), lerp(.08, -.25, pt), lerp(.15, 0, pt)]], face: { ...SCARED, brow: .5, tilt: .7, mouth: Math.max(m, .25 * pt), gx: .3 } }); }
  if (t < 28) return pose(eli, t, { ...base, lean: .1, look: [lerp(.3, .1, ss(23.2, 24, t)), .05], arms: [[1.36, .02, .2], [.1, .02, .1]], face: { brow: .45, tilt: 1, open: .92, mouth: m * .75, gx: .15, smile: -.3 } });
  if (t < 41.2) { const p = t > 33.3 && t < 35.5 ? press(t, BANGS) : .5 + .5 * Math.sin(t * 7); return pose(eli, t, { ...base, z: -3.55 + .08 * p, lean: .1 + .14 * p, look: [.4, 0], arms: [[1.95 + .2 * (1 - p), -.2, 1.0 * (1 - p)], [1.95 + .2 * (1 - p), -.2, 1.0 * (1 - p)]], face: { ...TERROR, mouth: Math.max(.6, m), wide: .8, gx: .3 } }); }
  if (t < 47.7) { const q = ss(41.3, 42.7, t); return pose(eli, t, { ...base, z: -3.42, hipY: lerp(.47, .33, q), legs: [[lerp(-.25, -1.5, q), lerp(.45, 1.55, q), -.2 * (1 - q)], [lerp(-.25, .12, q), lerp(.45, 1.42, q), .5 * q]], lean: .16, look: [.22, -.12 * q], arms: [[lerp(1.45, 1.75, q), .05, .1], [lerp(1.45, .7, q), .05, .2]], face: { brow: .7, tilt: 1.3, open: lerp(1.1, .8, q), mouth: .18, gx: .35, gy: -.2 } }); }
  if (t < 49.5) { const s = ss(47.75, 48.3, t), f = ss(48.05, CATCH, t); return pose(eli, t, { x: lerp(CX, EC[0], f), z: lerp(-3.42, EC[1], f), ry: lerp(0, -.12, f), rx: .12 * f, hipY: lerp(lerp(.33, .47, s), .37, f), legs: [[lerp(-1.5, -1.0, f), lerp(1.55, 1.75, f), .0], [lerp(.12, -.2, f), lerp(1.42, 1.5, f), .5]], lean: .25 + .13 * f, look: [1.05 * f, .1 * f], arms: [[lerp(1.2, 1.85, f), .1, .2], [lerp(.7, 1.75, f), .1, .25]], face: { brow: .5, tilt: 1.2, open: lerp(.9, .62, f), hold: 1, mouth: .3 } }); }
  const w = ss(53.95, 54.35, t), sh = ss(56, 57, t); return pose(eli, t, { x: EK[0], z: EK[1], ry: .22, hipY: .33, legs: KNEEL, lean: .06 - .1 * w, look: [lerp(0, -.02, w), lerp(.06, -.1, w)], arms: [[1.25, .02, .45], [1.2, .02, .5]], face: w > .02 ? { ...TERROR, brow: lerp(.5, 1, w), open: lerp(.95, 1.3, w), pupil: lerp(1, .5, w), gx: -.45 * w, gy: -.3 * w, mouth: t < 56 ? .22 * w : m * .55, wide: 0 } : { brow: .4, tilt: .9, open: .9, mouth: m * .75, smile: -.1 } });
}
const KR = t => { const q = clamp((t - 43.65) / 2.15), p = .82 * q + .18 * q * q * (3 - 2 * q); return { x: lerp(K4[0], PAN[0], p), z: lerp(K4[1], PAN[1], p), d: Math.hypot(K4[0] - PAN[0], K4[1] - PAN[1]) * p }; };
function actKai(t) {
  const m = mouth(t, 'kai'), P = [-1.3, -1.9];
  if (t < 11) { const q = ss(4.2, 4.6, t), b = .16 * ss(4.75, 5.05, t); return pose(kai, t, { x: P[0] - .02, z: P[1] - b, ry: lerp(Math.PI, .16, q), dist: -b, go: .5 * pulse(4.7, 5.1, t, .15), look: t > 8.3 && t < 11 ? [-1.0 * ss(9.2, 9.6, t), 0] : [-.35 * pulse(4.15, 4.6, t, .15), -.08 * q], lean: -.08 * ss(4.7, 5, t), arms: [[.25 * q, .1, .4 * q], [.25 * q, .1, .4 * q]], face: { ...SCARED, brow: lerp(.4, .9, q), mouth: .25 * pulse(4.6, 7.4, t) } }); }
  if (t < 17) { const f = ss(15.7, 15.95, t); return pose(kai, t, { x: P[0], z: P[1], ry: Math.PI + .35, look: [lerp(0, -.75, f), 0], face: { ...SCARED, brow: lerp(.3, .9, f), open: lerp(1, 1.25, f), mouth: .22 * f, gx: -.4 * f } }); }
  if (t < 26.75) { return pose(kai, t, { x: 2.1, z: -1.45, ry: Math.PI, lean: .08, look: [.05 * noise(t, 2) + .7 * ss(25.2, 25.4, t), -.14], arms: [[.1, 0, 0], [.1, 0, 0]], face: { ...SCARED, brow: lerp(.3, 1, ss(20.6, 21.2, t)), open: lerp(1, 1.24, ss(20.6, 21, t)), pupil: .7, gx: .35 * noise(t * 2.2, 5), gy: -.15, mouth: Math.max(m * .7, .14) } }); }
  if (t < 28) { const p = ss(26.75, 27.7, t); return pose(kai, t, { x: lerp(2.1, 1.75, p), z: lerp(-1.45, -.5, p), ry: Math.PI - .15, dist: -1.0 * p, go: .9 * pulse(26.7, 27.8, t, .15), look: [.75, -.05], lean: -.05, arms: [[.5, .15, .7], [.5, .15, .7]], face: { ...SCARED, mouth: .3, gx: .4 } }); }
  if (t < 43.65) {
    const lk = t < 37.6 ? .42 : lerp(.42, -1.15, ss(38.25, 38.6, t)) + 1.55 * ss(39.2, 39.45, t), an = ss(43.35, 43.6, t);
    return pose(kai, t, { x: K4[0], z: K4[1], ry: face3(K4[0], K4[1], -.6, G), crouch: an * .9, lean: .16 * an, look: [t < 30.9 ? .5 * Math.sin((t - 28) * 1.9) : lk, -.05], arms: [[.2, .1, .5], [.2, .1, .5]], face: { ...SCARED, brow: lerp(.9, .1, an), tilt: lerp(1, -.7, an), mouth: .15 * (1 - an), gx: t > 39.4 ? .5 * Math.sin((t - 39.4) * 3.2) * (1 - an) : (t > 37.6 ? .5 * Math.sign(lk) : 0) } });
  }
  if (t < 46.6) { const r = KR(t), s = ss(45.7, 45.9, t), hit = ss(PRESS - .22, PRESS, t); return pose(kai, t, { x: r.x, z: r.z, ry: lerp(face3(K4[0], K4[1], PAN[0], PAN[1]), -Math.PI, s), dist: r.d, step: .62, go: 1 - s, run: 1 - s, lean: .1 + .12 * hit, arms: [[lerp(0, lerp(2.4, 1.78, hit), s), -.0, lerp(0, 1.0 * (1 - hit), s)], [0, 0, 0]], look: [0, .05], face: { brow: .1, tilt: -.8, open: 1.05, mouth: .3, wide: .4 } }); }
  if (t < 49.5) { const p = ss(47.35, 48.6, t), c = ss(48.35, CATCH, t); return pose(kai, t, { x: lerp(PAN[0], KK[0], p), z: lerp(PAN[1], KK[1], p), ry: lerp(Math.PI + .9, Math.PI - .1, p), dist: 1.6 * p, go: pulse(47.35, 48.55, t, .2), crouch: c * .75, lean: .22 * c, look: [0, .1], arms: [[1.15 * c, .14 * c, .35 * c], [1.15 * c, .14 * c, .35 * c]], face: { ...SCARED, mouth: .3 } }); }
  const T = ss(57.9, 58.85, t); return pose(kai, t, { x: KT[0], z: KT[1], ry: Math.PI + .12 - .5 * T, hipY: .33, legs: KNEEL, lean: .1 * (1 - T), look: [-1.25 * T, .02], arms: [[1.15, .1, .4], [1.15 - .6 * T, .1, .4]], face: { ...SCARED, brow: lerp(.55, 1, T), open: lerp(1.05, 1.28, T), mouth: Math.max(m * .7, .2 * T), gx: -.5 * pulse(57.5, 58.6, t, .2) } });
}
function actAdmin(t) {
  const m = mouth(t, 'admin'), fold = [[.35, -.05, 1.0], [.35, -.05, 1.0]], shout = { tilt: -1.1, brow: -.3, wide: .5 };
  if (t < 4.05) return pose(admin, t, { x: -.45, z: .55, ry: face3(-.45, .55, -1.5, -1.2), look: [0, .06], arms: fold, face: { smile: .15 } });
  if (t < 17) { const h = pulse(7.3, 10.6, t, .35); return pose(admin, t, { x: -1.0, z: -.78, ry: face3(-1, -.78, -1.35, -1.9), look: [t > 7 && t < 11 ? .12 : 0, .1], tiltHead: .06 * pulse(11.2, 13.8, t, .5), arms: [[.35, -.05, 1.0], [lerp(.35, 1.0, h), lerp(-.05, .12, h), lerp(1.0, .85, h)]], face: { mouth: m * .55, smile: .6 * ss(13.3, 13.7, t) } }); }
  if (t < 28) { const p = ss(25.05, 25.25, t); return pose(admin, t, { x: .85, z: .15, ry: face3(.85, .15, 2.1, -1.45), lean: .16 * p, look: [0, .04], arms: [[.2, .05, .4], [1.5 * p, .05, .12]], face: { ...shout, mouth: m * 1.05 } }); }
  if (t < 43.65) return pose(admin, t, { x: -.15, z: 1.75, ry: t < 31 ? Math.PI - .4 : face3(-.15, 1.75, K4[0], K4[1] - .5), look: [t > 35.3 && t < 38 ? .1 : 0, .05], arms: fold, face: { mouth: m * .5, smile: .3 * ss(37, 37.4, t) } });
  if (t < 47.5) { const r = ss(43.9, 44.4, t), d = 1.0 * ss(43.9, 45.9, t); return pose(admin, t, { x: -.15 + .12 * d, z: 1.75 - d, ry: face3(-.15, 1.75, PAN[0], PAN[1]) - .1, dist: d, go: .8 * pulse(43.9, 45.9, t, .3), lean: .22 * r, look: [0, .02], arms: [[1.62 * r, -.05, .08], [.3, .1, .4]], face: { ...shout, mouth: m * 1.05 } }); }
  const n = Math.floor(t * 14), g = t > 59.3 ? (hash(n) > .3 ? lerp(.25, 1, ss(59.3, 60.9, t)) : 0) : 0, turn = ss(60.15, 60.95, t);
  c0.still = 0; pose(admin, 0, { x: .95, z: 2.3, ry: face3(.95, 2.3, -1.7, -2.3) - .35, look: [lerp(-.15, .33, turn), .03], tiltHead: .22 * turn, arms: [[.03, 0, 0], [.03, 0, 0]], face: { corrupt: g ? [g, n] : 0, smile: 1.4 * ss(60.5, 60.95, t), wide: .9 * ss(60.5, 60.95, t), glasses: !(g > .55 && hash(n + 3) > .6), iris: '#5b3a20', open: 1.3 } }); c0.still = .25;
}
const c0 = admin.s;

// ---------- shots ----------
const orbit = (cx, cz, r, a, y) => [cx + Math.sin(a) * r, y, cz + Math.cos(a) * r];
function world(t) {
  window.T = t; panel.visible = true; labState(t); actEli(t); actKai(t); actAdmin(t); kai.root.visible = admin.root.visible = eli.root.visible = true; const L = (a, b) => clamp((t - a) / (b - a));
  if (t < 2.05) { const p = outQ(1.3, 1.85, t), d = Math.exp(-9 * (t - (HITS.filter(h => h <= t).pop() ?? 0))); kai.root.visible = p > .3; cam(t, [lerp(-1.93, -1.66, p), lerp(1.3, 1.48, p), lerp(-2.04, -.62, p) + .05 * d], [lerp(-1.99, -1.86, p), lerp(1.24, 1.2, p), -3.4], lerp(68, 54, p)); return { flash: t < .06 ? .12 * (1 - t / .06) : 0, bloom: .5 }; }
  if (t < 4.1) { const w = ss(2.05, 2.4, t), a = lerp(3.21, 3.21 - 2.44, w), q = ss(2.4, 4.3, t), c = [lerp(-1.66, -1.6, w), 1.48, lerp(-.62, -.85, w)]; admin.root.visible = true; cam(t, [c[0] + .12 * q, c[1], c[2] + .16 * q], [c[0] + Math.sin(a) * 3, lerp(1.2, 1.5, w), c[2] + Math.cos(a) * 3], lerp(54, 44, q)); return { smear: Math.sin(w * Math.PI) }; }
  if (t < 5.6) { const p = L(4.1, 5.6); cam(t, [lerp(-2.42, -2.34, p), 1.5, -2.74], [lerp(-.98, -1.0, p), 1.3, -1.02], 52); eli.root.visible = false; return {}; }
  if (t < 7) { const p = ss(5.4, 7.1, t); admin.root.visible = false; cam(t, [-1.12, 1.33, lerp(-.72, -.88, p)], [-1.36, 1.22, -2.05], 50, { hand: .02 }); return {}; }
  if (t < 9.4) { const p = ss(6.8, 9.6, t); cam(t, [lerp(1.35, .95, p), 1.5, lerp(.25, .55, p)], [-1.35, 1.15, lerp(-1.75, -1.85, p)], 52); return {}; }
  if (t < 11) { const p = L(9.4, 11); kai.root.visible = admin.root.visible = false; cam(t, [lerp(-1.5, -1.62, p), 1.36, lerp(-1.75, -1.95, p)], [-1.98, 1.2, -3.4], 50); return {}; }
  if (t < 13.9) { const p = ss(11, 14.2, t); kai.root.visible = eli.root.visible = false; cam(t, [lerp(-1.42, -1.38, p), 1.18, lerp(-2.0, -1.85, p)], [-1.0, 1.44, -.78], 46); return {}; }
  if (t < 15.6) { const p = L(13.9, 15.6); admin.root.visible = false; cam(t, [-1.78, 1.52, lerp(-.42, -.56, p)], [-1.56, 1.17, -3.4], 50); return {}; }
  if (t < 16.5) { const p = outQ(15.6, 16.1, t); kai.root.visible = admin.root.visible = false; cam(t, [2, 1.5, lerp(.1, -.45, p)], [2, 1.5, G], 60); return { bloom: .35 }; }
  if (t < 17) { const p = L(16.5, 17); admin.root.visible = false; cam(t, [lerp(-.3, -.45, p), 1.32, lerp(-2.72, -2.62, p)], [-1.27, 1.2, -1.92], 46); return {}; }
  if (t < 21.7) { const p = ss(17, 20.4, t); admin.root.visible = false; kai.root.visible = p < .55; const u = ss(20.2, 20.9, t); cam(t, [lerp(1.0, 2, p), lerp(1.6, 1.5, p) + .14 * u, lerp(.75, -.5, p)], [lerp(1.8, 2, p), lerp(1.45, 1.5, p) + .14 * u, G], lerp(56, 60, p)); return { bloom: .35 }; }
  if (t < 23.2) { const p = ss(21.7, 23.4, t); admin.root.visible = false; cam(t, [lerp(2.3, 2.22, p), 1.3, lerp(-2.52, -2.36, p)], [2.08, 1.23, -1.45], 48, { hand: .018 }); return {}; }
  if (t < 25.1) { const p = ss(23, 25.3, t); kai.root.visible = admin.root.visible = false; cam(t, [lerp(-1.25, -1.85, p), 1.3, lerp(-2.05, -2.15, p)], [-1.98, 1.2, -3.42], 46); return {}; }
  if (t < 26.75) { const p = outQ(25.1, 25.55, t); kai.root.visible = eli.root.visible = false; cam(t, [lerp(1.75, 1.5, p), 1.12, lerp(-1.35, -.72, p)], [.92, 1.42, .15], 50, { roll: .05 * p }); return {}; }
  if (t < 28) { const p = L(26.75, 28); eli.root.visible = true; cam(t, [lerp(3.3, 3.2, p), 1.35, lerp(-2.35, -2.2, p)], [lerp(1.5, 1.35, p), 1.12, lerp(-.75, -.2, p)], 52); return {}; }
  if (t < 31) { const p = ss(28, 31.6, t); cam(t, [lerp(3.6, 3.1, p), lerp(3.7, 2.9, p), lerp(4.9, 4.4, p)], [lerp(-.5, -.8, p), lerp(1.0, 1.1, p), -1.6], 60); return { flash: .3 * (1 - ss(28, 28.15, t)) }; }
  if (t < 33.5) { const p = outQ(31, 31.6, t), q = ss(31.4, 33.8, t); kai.root.visible = admin.root.visible = false; cam(t, [lerp(-1.2, -1.95, p), lerp(1.5, 1.9, p), lerp(2.4, .75, p) - .3 * q], [CX, lerp(1.6, 2.42, p), G], 58); return {}; }
  if (t < 35.4) { const d = Math.exp(-8 * Math.max(0, t - (BANGS.filter(h => h <= t).pop() ?? 0))); ripples.forEach(r => { r.visible = false; }); cam(t, [CX + .02, 1.27, -3.66 + .03 * d], [-1.12, 1.0, -1.9], 80); eli.head.visible = false; return { after: () => { eli.head.visible = true; ripples.forEach(r => { r.visible = true; }); } }; }
  if (t < 37.6) { const p = ss(35.4, 38, t); kai.root.visible = eli.root.visible = false; cam(t, [lerp(.62, .52, p), 1.22, lerp(.82, .95, p)], [-.14, 1.46, 1.75], 46); return {}; }
  if (t < 39.4) { const p = L(37.6, 39.4); cam(t, [lerp(.62, .7, p), 1.36, lerp(-.1, .02, p)], [1.16, 1.14, 1.2], 48); return {}; }
  if (t < 41.2) { const p = ss(39.4, 41.4, t); admin.root.visible = false; cam(t, [lerp(.72, .8, p), 1.32, lerp(.02, .16, p)], [1.19, 1.24, 1.2], 47, { hand: .02 }); return {}; }
  if (t < 43.6) { const p = ss(41, 43.8, t); kai.root.visible = admin.root.visible = false; cam(t, [lerp(-1.55, -1.75, p), lerp(1.4, 1.05, p), lerp(-1.3, -1.75, p)], [-1.98, lerp(1.2, .92, p), -3.4], 52); return {}; }
  if (t < 45.9) { const k = KR(t), p = ss(43.6, 45.9, t), a = lerp(3.5, 5.0, p) - 6.283, r = lerp(1.9, 2.0, p); eli.root.visible = true; if (t > 44 && t < 44.75) { kai.root.visible = eli.root.visible = false; const q = ss(43.9, 45.9, t); cam(t, [.42, 1.05, .1 - q], [-.1, 1.32, 1.6 - q], 60); return {}; } cam(t, [k.x - Math.sin(a) * r * 1.05, lerp(1.15, 1.3, p), k.z + Math.cos(a) * r * 1.15], [k.x - .15, .92, k.z - .3], 54); return {}; }
  if (t < 46.6) { const p = outQ(45.9, 46.1, t); cam(t, [lerp(.62, .55, p), lerp(1.3, 1.24, p), lerp(-2.36, -2.42, p)], [PX - .02, 1.02, G + .14], 48); return { flash: .2 * pulse(PRESS, PRESS + .12, t, .04) }; }
  if (t < 48.35) { const p = ss(46.6, 48.1, t); cam(t, [lerp(-3.3, -3.15, p), lerp(1.0, 1.15, p), lerp(-.75, -.95, p)], [-1.7, 1.25, -3.1], 58); return {}; }
  if (t < 49.5) { panel.visible = false; const p = ss(48.1, 49.7, t), a = lerp(1.55, 1.3, p), q = orbit(-1.68, -2.35, lerp(2.45, 1.85, p), a, lerp(1.1, 1.0, p)); admin.root.visible = false; cam(t, q, [-1.6, .9, lerp(-2.55, -2.32, p)], 54); return {}; }
  if (t < 50.58) { const p = L(49.5, 50.6); admin.root.visible = false; cam(t, [lerp(-.7, -.73, p), 1.2, lerp(-1.2, -1.24, p)], [-1.88, .96, -2.62], 48); return {}; }
  if (t < 51.6) { const p = L(50.6, 51.6); admin.root.visible = false; eli.root.visible = false; cam(t, [-2.2, 1.12, lerp(-2.62, -2.55, p)], [-1.56, 1.02, -1.62], 46); return {}; }
  if (t > 53.2 && t < 54.1) { cam(t, [.55, 1.7, 4.8 - .15 * (t - 53.2)], [.06, .95, -1.2], 62); return {}; }
  if (t < 53.9) { const p = ss(51.4, 54, t); kai.root.visible = admin.root.visible = false; cam(t, [lerp(-1.42, -1.52, p), 1.1, lerp(-1.24, -1.42, p)], [-1.75, 1.0, -2.6], 46); return {}; }
  if (t < 55.9) { const p = ss(53.9, 56, t); admin.root.visible = false; cam(t, [lerp(-.66, -.7, p), 1.2, lerp(-1.26, -1.34, p)], [-1.86, .98, -2.62], 47); return {}; }
  if (t < 57.9) { const p = ss(55.9, 58, t); kai.root.visible = admin.root.visible = false; cam(t, [lerp(-1.5, -1.6, p), 1.08, lerp(-1.42, -1.56, p)], [-1.74, 1.02, -2.6], 46); return {}; }
  if (t < 59) { const p = ss(57.9, 59, t); eli.root.visible = false; cam(t, [lerp(-1.62, -1.66, p), 1.16, -2.86], [lerp(-1.36, -1.28, p), 1.12, -1.7], 56); return {}; }
  kai.root.visible = eli.root.visible = false; cam(t, [-.62, 1.12, -.35], [1.06, 1.64, 2.3], 53); return { glitch: 1.7 * ss(61.0, 61.12, t) + .25 * (hash(Math.floor(t * 9)) > .72 && t > 59.6 ? 1 : 0), flash: .5 * pulse(61.0, 61.1, t, .03) + ss(61.24, 61.3, t) * .2 };
}
shootReel();
window.render = t => {
  if (t < BLACK) {
    const fx = world(t); film(t, fx); if (fx.after) fx.after();
    if (fx.smear > .05) { out.save(); for (let i = 1; i < 7; i++) { out.globalAlpha = .32 / i; out.drawImage(renderer.domElement, i * 34 * fx.smear, 0, W, H); out.drawImage(renderer.domElement, -i * 34 * fx.smear, 0, W, H); } out.restore(); }
    captions(t); return;
  }
  out.globalAlpha = 1; out.globalCompositeOperation = 'source-over'; out.filter = 'none'; out.fillStyle = '#000'; out.fillRect(0, 0, W, H);
  const p = .5 + .5 * Math.sin(t * 5);
  if (t > 61.6) { big('WHO SHOULD', W / 2, 400, 150, { alpha: ss(61.6, 61.68, t) }); big('I TRUST?', W / 2, 555, 170, { alpha: ss(61.75, 61.83, t) }); }
  voteCard(100, 690, 880, 230, '#4be3ff', 'A', ['TRUST THE', 'PRISONER'], ss(62.1, 62.22, t), p > .5); voteCard(100, 955, 880, 230, '#ff5a45', 'B', ['RUN FROM', 'BOTH'], ss(62.5, 62.62, t), p <= .5);
  if (t > 63) big('COMMENT A OR B', W / 2, H * .67 + 14, 100, { alpha: ss(63, 63.1, t) });
};
