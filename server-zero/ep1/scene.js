// Episode 1 shots. Order and purpose are listed in docs/ep1-shots.md.
window.DURATION = 65;
const kai = character(KAI), admin = character(ADMIN); admin.root.scale.setScalar(1.16);
const COPY = { ...KAI, solid: new THREE.MeshBasicMaterial({ color: 0x010204 }) }, shape = character(COPY);
for (const c of [kai, admin, shape]) scene.add(c.root);
shape.root.visible = false;
const CLICK = 4.95, AVAIL = 5.2, GONE = 30.95, DOOR = 33.7, COUNT = 37.4, OPEN = 49.25, FREEZE = 62.3;
const left = t => Math.max(0, 120 - Math.floor(Math.max(0, t - COUNT)));

// ---------- screens ----------
function drawPC(t) {
  const g = scr.g; g.textAlign = 'left'; g.textBaseline = 'middle';
  if (t < AVAIL) {
    g.fillStyle = '#10131d'; g.fillRect(0, 0, 1100, 900); g.fillStyle = '#1b2030'; g.fillRect(0, 0, 1100, 96);
    g.fillStyle = '#2a3147'; g.beginPath(); g.rect(230, 22, 640, 54); g.fill(); g.fillStyle = '#fff'; g.font = '800 34px Poppins'; g.fillText('server zero' + (t % 1 < .5 ? '|' : ''), 256, 51);
    g.fillStyle = '#8a94ad'; g.font = '800 26px Poppins'; g.fillText('1 RESULT', 236, 138);
    g.fillStyle = '#1c2233'; g.fillRect(220, 170, 660, 610);
    // thumbnail: the lobby, three years ago. The tiny figure in yellow is already there.
    g.save(); g.beginPath(); g.rect(240, 190, 620, 270); g.clip(); const s = g.createLinearGradient(0, 190, 0, 460); s.addColorStop(0, '#0d2036'); s.addColorStop(1, '#27557a'); g.fillStyle = s; g.fillRect(240, 190, 620, 270);
    for (let i = 0; i < 5; i++) for (const q of [-1, 1]) { const d = 1 - i * .17; g.fillStyle = `rgb(${30 + i * 14},${52 + i * 18},${84 + i * 18})`; g.fillRect(550 + q * 290 * d - 22 * d, 325 - 150 * d, 44 * d, 290 * d); g.fillStyle = '#8fe4ff'; g.fillRect(550 + q * 262 * d - 3, 325 - 90 * d, 6, 160 * d); }
    g.fillStyle = '#0a1422'; g.fillRect(490, 235, 120, 62); g.fillStyle = '#37e0ff'; g.fillRect(498, 242, 104, 48); g.fillStyle = '#f0a818'; g.fillRect(541, 392, 18, 22); g.fillStyle = '#e8b088'; g.fillRect(542, 377, 16, 15); g.fillStyle = '#2c3350'; g.fillRect(543, 414, 14, 18); g.restore();
    g.fillStyle = '#fff'; g.font = '800 68px Poppins'; g.fillText('SERVER ZERO', 244, 512, 610);
    g.fillStyle = '#e0283c'; g.fillRect(244, 556, 480, 60); g.fillStyle = '#fff'; g.font = '800 36px Poppins'; g.fillText('DELETED 3 YEARS AGO', 262, 588, 446);
    const on = t % .8 < .5; g.fillStyle = on ? '#38f08a' : '#1d8f52'; g.beginPath(); g.arc(266, 690, 17, 0, 7); g.fill(); g.fillStyle = '#d7ffe8'; g.font = '800 48px Poppins'; g.fillText('1 PLAYING', 300, 693);
    const hot = t > 4.55, dn = t > CLICK - .05; g.fillStyle = dn ? '#fff' : hot ? '#5cf0a4' : '#2bc476'; g.fillRect(610, 645, 246, 92); g.fillStyle = dn ? '#2bc476' : '#06301b'; g.font = '800 48px Poppins'; g.textAlign = 'center'; g.fillText('JOIN', 733, 694);
    const p = ss(.2, 1.9, t), q = ss(3.7, 4.6, t), x = lerp(lerp(860, 640, p), 760, q), y = lerp(lerp(250, 600, p), 705, q);
    g.save(); g.translate(x, y); g.scale(1.7, 1.7); g.beginPath(); g.moveTo(0, 0); g.lineTo(0, 34); g.lineTo(9, 26); g.lineTo(15, 40); g.lineTo(22, 37); g.lineTo(16, 24); g.lineTo(27, 23); g.closePath(); g.fillStyle = '#fff'; g.strokeStyle = '#000'; g.lineWidth = 3; g.fill(); g.stroke(); g.restore();
  } else {
    g.fillStyle = '#020a08'; g.fillRect(0, 0, 1100, 900); g.fillStyle = 'rgba(60,255,160,.05)'; for (let y = (t * 90) % 12; y < 900; y += 12) g.fillRect(0, y, 1100, 5);
    const j = t < AVAIL + .3 ? (hash(Math.floor(t * 50)) - .5) * 60 : 0; g.textAlign = 'center'; g.fillStyle = '#2cff9a'; g.font = '800 136px Poppins'; g.fillText('SERVER', 550 + j, 385); g.fillText('AVAILABLE', 550 - j, 525, 720);
    g.strokeStyle = '#2cff9a'; g.lineWidth = 7; g.strokeRect(170, 285, 760, 330); g.font = '800 34px Poppins'; g.fillStyle = '#1aa866'; g.fillText('connecting kai_001', 550, 672);
  }
  scr.needsUpdate = true;
}
function drawBig(t) {
  const g = screenT.g; g.fillStyle = '#031018'; g.fillRect(0, 0, 1280, 720); g.textAlign = 'center'; g.textBaseline = 'middle';
  if (t > GONE - .5 && t < 32.2 || t > 35.6 && t < 36.1) { for (let i = 0; i < 60; i++) { g.fillStyle = `rgba(150,220,255,${hash(i + Math.floor(t * 25)) * .5})`; g.fillRect(0, hash(i * 3 + Math.floor(t * 25)) * 720, 1280, 6); } }
  else if (t < 36) { g.fillStyle = '#6fe8ff'; g.font = '800 330px Poppins'; g.fillText('1', 640, 270); g.font = '800 118px Poppins'; g.fillText('PLAYER ONLINE', 640, 540, 1160); if (t % 1 < .6) { g.fillStyle = '#38f08a'; g.beginPath(); g.arc(330, 262, 34, 0, 7); g.fill(); } }
  else if (t < COUNT) { g.fillStyle = '#ff4a34'; g.font = '800 150px Poppins'; g.fillText('YOU HAVE', 640, 250); g.fillText('TWO MINUTES', 640, 450, 1160); }
  else { const s = left(t); g.fillStyle = '#ff4a34'; g.font = '800 430px Poppins'; g.fillText(Math.floor(s / 60) + ':' + String(s % 60).padStart(2, '0'), 640, 390); }
  screenT.needsUpdate = true;
}
function drawFloor(t) { const g = floorT.g; g.fillStyle = '#0a0c10'; g.fillRect(0, 0, 256, 128); g.fillStyle = '#ff4a34'; g.font = '800 96px Poppins'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(t < OPEN - .3 ? '- -' : '-99', 128, 70); floorT.needsUpdate = true; }

// ---------- what is true in the world at time t (independent of the camera) ----------
const LAMP_ON = [17.0, 17.35, 17.7, 18.05, 18.4, 18.85];
function lobbyState(t) {
  LAMPS.forEach((a, i) => { const on = t > LAMP_ON[i], fl = on && t < LAMP_ON[i] + .18 ? (Math.floor(t * 50) % 4 < 2 ? .25 : 1) : on ? 1 : 0, cut = t > GONE - .5 && t < GONE + .35 ? (hash(Math.floor(t * 16) + i) > .55 ? 1 : .04) : 1, after = t > GONE + .35 ? .35 : 1; a.forEach(m => m.color.copy(col('#a9dcff')).multiplyScalar(.06 + 1.2 * fl * cut * after)); });
  const n = LAMP_ON.filter(x => t > x).length / 6, cut = t > GONE - .5 && t < GONE + .35 ? (hash(Math.floor(t * 16)) > .5 ? 1 : .08) : 1, late = t > GONE + .35 ? .5 : 1;
  lobL.wall.intensity = .8 * n * cut * late; lobL.h.intensity = (.72 + .3 * n) * (.4 + .6 * cut * late); lobL.key.intensity = 1.7 * cut; const ad = t > 18.85 && t < GONE ? 1 : 0;
  lobL.adm.intensity = 1.25 * ad * cut; beams[1].visible = !!ad; beams[1].material.uniforms.k.value = .55 * cut; beams[0].material.uniforms.k.value = .5 * cut;
  const line = ss(DOOR, DOOR + .7, t), op = ss(DOOR + .95, DOOR + 2.1, t); door.visible = line > 0; doorSlab.position.y = 1.75 + op * 3.4; doorSlab.visible = op < .98;
  doorEdge[0].scale.y = doorEdge[1].scale.y = Math.max(.001, line); doorEdge[0].position.y = doorEdge[1].position.y = 1.75 * line; doorEdge[2].visible = line > .97; doorHole.visible = op > 0; doorHole.scale.y = Math.max(.001, op); doorHole.position.y = 1.75 * op;
  lobL.door.intensity = 5 * op + .6 * line;
  lobPrints.forEach((p, i) => { p.material.opacity = t > GONE ? ss(GONE + .3 + i * .07, GONE + .7 + i * .07, t) * .9 : 0; });
  dust.position.set(Math.sin(t * .2) * .3, (t * .05) % .5, 0); drawBig(t);
}
const KF = t => {                                                          // Kai in the fork: walks in, stops, looks, is copied
  const d = 3.5 * (.7 * clamp((t - 41.6) / 5) + .3 * ss(41.6, 46.6, t)), go = pulse(41.7, 46.7, t, .5), back = .28 * ss(50.0, 50.7, t);
  const raise = ss(52.05, 52.5, t) * (1 - ss(53.9, 54.5, t)), tilt = .28 * ss(53.0, 53.35, t) * (1 - ss(54.0, 54.5, t));
  const yaw = lerp(lerp(.12, .55, ss(43, 44, t)), -.52, ss(45.9, 46.3, t)), settle = ss(55.2, 56.4, t);
  return { x: .02, z: 2.5 - d + back, ry: Math.PI - .32 * ss(47.5, 48.6, t) * (1 - settle), dist: d - back, go: Math.max(go, .55 * pulse(50.0, 50.75, t, .2)), look: [t < 47.5 ? yaw : lerp(lerp(yaw, -.3, ss(47.5, 48.6, t)), .5 * Math.sin((t - 55) * .95), settle), .02], tiltHead: tilt, lean: -.07 * pulse(49.9, 51.4, t, .3), arms: [[2.3 * raise, .25 * raise, .5 * raise], [0, 0, 0]] };
};
function forkState(t) {
  const op = ss(OPEN, OPEN + 1.25, t); doorsE.forEach((d, i) => { d.position.x = (i ? 1 : -1) * op * 1.02; });
  tapes.forEach((p, i) => { const q = ss(OPEN + .25 + i * .12, OPEN + .95 + i * .12, t); p.rotation.z = lerp([.2, -.24][i], [1.25, -1.35][i], q) + Math.sin(t * 3 + i) * .02 * q; p.position.x = [-1, 1][i] * q * 1.02; p.position.y = lerp([1.25, 1.55][i], .95, q); });
  const fl = t < OPEN + .1 ? 0 : hash(Math.floor(t * 11)) > .16 ? 1 : .35; forkL.lift.intensity = 3 * op * fl;
  forkPrints.forEach((p, i) => { p.material.opacity = .72 + .25 * Math.sin(t * 2.4 - i * .5); });
  shape.root.visible = op > .02; const k = KF(t - .55);                    // the entity: Kai, 0.55 seconds late
  pose(shape, t - .55, { ...k, x: 2.05, z: -6.35, ry: -.34, go: 0, dist: 0, look: [k.look[0] * .3, 0], tiltHead: -k.tiltHead, arms: [k.arms[1], k.arms[0]] }); drawFloor(t);
}
const KL = t => {                                                          // Kai in the lobby
  const fwd = 8.5 * ss(38.9, 43.5, t), step = -.3 * ss(28.1, 28.7, t);
  const look = t < 11.6 ? [.55 * Math.sin((t - 6.4) * 1.05), -.12] : t < 16.6 ? [lerp(-.35, .1, ss(12, 14, t)), -.22 * ss(12, 12.8, t)] : t < 28 ? [lerp(.35, 0, ss(18.6, 19.1, t)), -.02] : [.25 * noise(t * .8, 3), -.03];
  return { x: 0, y: .14 * (1 - ss(39.2, 39.6, t)), z: 4 - fwd - step, ry: Math.PI, dist: fwd + step, go: Math.max(pulse(38.9, 43.5, t, .4), .5 * pulse(28.1, 28.75, t, .2)), look, lean: -.06 * ss(28, 28.4, t) * (1 - ss(30, 31, t)) };
};
const AD = t => ({ x: 0, z: -8, ry: 0, look: [0, .04], tiltHead: .1 * ss(26.1, 26.6, t), arms: [[.35, -.05, 1.0], [.35, -.05, 1.0]], face: { mouth: mouth(t, 'admin') * .55, smile: .5 * ss(26.9, 27.6, t) } });
const only = s => { room.visible = s === 'room'; lobby.visible = s === 'lobby'; fork.visible = s === 'fork'; admin.root.visible = s === 'lobby' && window.T > 18.85 && window.T < GONE; if (s !== 'fork') shape.root.visible = false; };
const fogs = { room: null, lobby: new THREE.Fog(col('#0d1a30'), 9, 46), fork: new THREE.Fog(col('#141a26'), 6, 24) };
const BG = { room: col('#05060c'), lobby: col('#0b1628'), fork: col('#10141d') };
const go = s => { only(s); scene.fog = fogs[s]; scene.background = BG[s]; };
const SCARED = { brow: .8, tilt: .9, open: 1.16, pupil: .72 }, CURIOUS = { brow: .5, tilt: .25 };

// ---------- shots ----------
function world(t) {
  window.T = t;
  if (t < 6.4) {
    go('room'); drawPC(t);
    const lean = lerp(.1, .24, ss(2, 3.6, t)), ck = t > AVAIL;
    pose(kai, t, { x: 0, y: -.02, z: -.02, ry: 0, sit: 1, lean, look: [.02, .07], arms: [[.75, .02, .55], [.75, .1, .5]], face: { ...CURIOUS, gx: .5 * Math.sin(t * 2.3), gy: .15, open: lerp(.92, 1.1, ss(2.6, 3.1, t)), brow: lerp(.1, .9, ss(2.7, 3.1, t)), mouth: .25 * ss(2.8, 3.2, t) } });
    roomL.key.intensity = (ck ? 2.8 : 1.25) * (1 + .05 * Math.sin(t * 9)); roomL.key.color.copy(col(ck ? '#4dffae' : '#e9f3ff')); kai.root.visible = t >= 2.3 && t < 3.63; chair.visible = kai.root.visible; monitor.visible = !chair.visible;
    if (t < 2.3) { const p = outQ(-.6, 2.4, t); kai.root.visible = false; cam(t, [lerp(-.5, -.06, p), lerp(1.5, 1.3, p), lerp(-.3, .02, p)], [0, lerp(1.25, 1.27, p), 1], 62, { roll: lerp(-.06, 0, p) }); }
    else if (t < 3.63) { const p = (t - 2.3) / 1.33; cam(t, [lerp(.32, .24, p), 1.24, lerp(1.62, 1.42, p)], [0, 1.1, .1], 40); }
    else if (t < AVAIL) { const p = ss(3.63, 5.1, t); kai.root.visible = false; cam(t, [lerp(.24, .02, p), 1.14, lerp(-.06, .04, p)], [lerp(.01, -.01, p), lerp(1.14, 1.12, p), 1], lerp(60, 58, p), { roll: .02 }); }
    else { const p = outQ(AVAIL, AVAIL + .45, t); kai.root.visible = false; cam(t, [0, 1.29, lerp(-1.1, -.2, p) + .07 * (t - AVAIL)], [0, 1.29, 1], 62); }
    return { flash: ss(6.22, 6.4, t), glitch: pulse(AVAIL, AVAIL + .3, t, .08), bloom: .5 };
  }
  if (t < 41.9) {
    go('lobby'); lobbyState(t); const talk = mouth(t, 'kai'), sc = ss(27.6, 28.4, t); kai.root.visible = true;
    pose(kai, t, { ...KL(t), face: t > 27 ? { ...SCARED, open: lerp(1, 1.18, sc), brow: .4 + .5 * sc, gx: .3 * noise(t * 2, 4), mouth: .16 } : { ...CURIOUS, gy: t < 16.6 ? -.3 : 0, mouth: talk * .8 } });
    if (admin.root.visible) pose(admin, t, AD(t));
    const g = t > GONE - .5 && t < GONE + .3 ? .5 : 0;
    if (t < 11.6) { const p = ss(5.8, 12.4, t); cam(t, [lerp(3.4, 1.7, p), lerp(6.6, 2.4, p), lerp(12.6, 11.2, p)], [0, lerp(1.7, 2.3, p), lerp(-1, -2, p)], lerp(58, 50, p)); return { flash: 1 - ss(6.4, 6.75, t) }; }
    if (t < 16.6) { const a = lerp(.85, -.36, ss(10.9, 16.9, t)), r = 3.5, b = Math.atan2(-Math.sin(a) * r, Math.cos(a) * r) * lerp(.95, .52, ss(12.5, 15.5, t)), c = [Math.sin(a) * r, .7, 4 + Math.cos(a) * r]; cam(t, c, [c[0] + Math.sin(b) * 4, lerp(1.5, 1.85, ss(12, 15, t)), c[2] - Math.cos(b) * 4], 58); return {}; }
    if (t < 20) { const p = ss(16.6, 20.4, t); cam(t, [lerp(.95, .62, p), 1.62, lerp(6.9, 6.1, p)], [0, lerp(1.9, 1.55, p), -8], lerp(50, 33, ss(18.6, 19.9, t))); return {}; }
    if (t < 22.2) { const p = ss(19.6, 22.6, t); cam(t, [.32, .95, lerp(-5.5, -5.95, p)], [0, 1.36, -8], 31); return {}; }
    if (t < 24.3) { const p = ss(22, 24.6, t); cam(t, [-.42, 1.28, lerp(1.95, 2.2, p)], [0, 1.25, 4], 33); return {}; }
    if (t < 27.8) { const p = ss(26.0, 26.7, t); if (p === 0) { const q = ss(24, 26.4, t); cam(t, [lerp(.66, .56, q), 1.56, lerp(5.35, 5.2, q)], [-.02, 1.3, -8], 21); } else cam(t, [.0, 1.28, lerp(-5.6, -6.35, p) - .06 * (t - 26)], [0, 1.45, -8], 32); return {}; }
    if (t < 30.2) { cam(t, [.36, 1.3, lerp(2.35, 2.5, ss(27.8, 30, t))], [0, 1.27, 4.2], 32, { hand: .035 }); return {}; }
    if (t < 33.0) { cam(t, [.7, 1.62, 7.6], [.1, 1.5, -8], 44, { hand: .02 }); return { glitch: g }; }
    if (t < 36.0) { const p = ss(33, 36.2, t); cam(t, [lerp(-.5, 0, p), lerp(1.2, 1.35, p), lerp(-7.6, -9.6, p)], [0, 1.75, LEND], 44); kai.root.visible = false; return {}; }
    if (t < 39.6) { const p = outQ(36.0, 36.6, t), q = ss(37.3, 39.8, t); kai.root.visible = false; cam(t, [0, lerp(2.0, 5.0, p), lerp(5, -3.0, p) - .5 * q], [0, 5.7, -13], 60, { roll: .03 * (1 - p) }); return { glitch: pulse(36.0, 36.3, t, .1) * .5 }; }
    { const p = inQ(39.4, 42.1, t) * .75 + .25 * clamp((t - 39.6) / 2.3), s = Math.sin((t - 39.6) * 8.5); kai.root.visible = false; cam(t, [Math.sin((t - 39.6) * 4.25) * .05, 1.3 + Math.abs(s) * .035, lerp(-8, -17.3, p)], [0, 1.6, LEND - 4], 52, { hand: .05 }); return { flash: ss(41.6, 41.9, t) * .9 }; }
  }
  go('fork'); forkState(t); kai.root.visible = true; const K = KF(t);
  const shock = ss(49.4, 50, t); pose(kai, t, { ...K, face: { ...(shock ? SCARED : CURIOUS), open: 1 + .16 * shock, gx: shock ? .1 : 0, mouth: .12 * shock } });
  if (t < 45.8) { const p = ss(41.4, 46, t); cam(t, [lerp(-1.6, -1.95, p), lerp(.28, .5, p), lerp(-2.6, -3.3, p)], [lerp(.05, -.1, p), lerp(.28, .5, p), lerp(2.2, 0, p)], 52); return { flash: .9 * (1 - ss(41.9, 42.25, t)) }; }
  if (t < 49) { const w = ss(46.25, 46.6, t), q = ss(46.6, 49.2, t); cam(t, [0, 1.4, lerp(1.6, .7, q)], [lerp(-2.4, 2.15, w), lerp(1.3, 1.75, w), -5.6], 46, { roll: Math.sin(w * Math.PI) * .05 }); kai.root.visible = false; return {}; }
  if (t < 51.6) { const p = ss(49, 52, t); kai.root.visible = false; cam(t, [lerp(1.3, 1.85, p), 1.35, lerp(-.9, -2.1, p)], [2.05, 1.45, -5.4], 44, { hand: .015 }); return {}; }
  if (t < 53.7) { const p = ss(51.4, 54, t); cam(t, [.5, 1.62, lerp(2.0, 1.75, p)], [.72, 1.12, -5], 54, { hand: .02 }); return {}; }
  if (t < 55.1) { cam(t, [.95, 1.27, lerp(-2.75, -2.6, ss(53.7, 55.1, t))], [.03, 1.27, -.72], 33, { hand: .035 }); return {}; }
  { const p = ss(55, 62.3, t); cam(t, [lerp(.05, 0, p), lerp(1.85, 1.75, p), lerp(4.9, 3.7, p)], [0, lerp(1.86, 1.8, p), -4.85], lerp(56, 58, p)); return {}; }
}
function choice(t) {
  const card = (x, c, k, l1, l2, a, on) => { if (a <= 0) return; out.save(); out.globalAlpha = a; out.fillStyle = 'rgba(4,8,16,.82)'; out.strokeStyle = c; out.lineWidth = on ? 14 : 8; out.beginPath(); const r = 34, y = 330, w = 420, h = 330; out.moveTo(x + r, y); out.arcTo(x + w, y, x + w, y + h, r); out.arcTo(x + w, y + h, x, y + h, r); out.arcTo(x, y + h, x, y, r); out.arcTo(x, y, x + w, y, r); out.closePath(); out.fill(); out.stroke(); out.restore(); big(k, x + 210, 428, 170, { fill: c, alpha: a, line: .1 }); big(l1, x + 210, 548, 58, { max: 380, alpha: a, line: .12 }); big(l2, x + 210, 612, 58, { max: 384, alpha: a, line: .12 }); };
  card(108, '#ff5a45', 'A', 'FOLLOW THE', 'ADMINISTRATOR', ss(56.35, 56.6, t), t < 58.7); card(552, '#4be3ff', 'B', 'ENTER THE', 'ELEVATOR', ss(58.75, 59.0, t), t >= 58.7 && t < FREEZE);
  if (t > FREEZE) big('COMMENT A OR B', W / 2, H * .67, 112);
}
window.render = t => {
  const w = Math.min(t, FREEZE), fx = world(w); fx.flash = Math.max(fx.flash || 0, .55 * (t >= FREEZE ? 1 - ss(FREEZE, FREEZE + .25, t) : 0)); film(w, fx); if (t > 55) choice(t); captions(t);
};
