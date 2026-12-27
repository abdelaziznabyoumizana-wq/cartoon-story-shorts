// Server Zero engine 2/2: characters. Same body for everyone (1.42 units tall), so proportions never drift.
// Feet are placed by inverse kinematics from the distance walked, so a planted foot stays exactly where it landed.
const HIP = .5, UP = .25, LO = .25, STEP = .4;
function drawFace(g, o) {
  g.clearRect(0, 0, 512, 464); g.lineCap = g.lineJoin = 'round';
  const D = o.ink || '#17110f', eye = clamp(o.open ?? 1, 0, 1.3);
  for (const s of [-1, 1]) {
    const x = 256 + s * 96, y = 205;
    if (o.glasses) {
      g.fillStyle = o.lens || '#dff6ff'; g.strokeStyle = '#1b1e26'; g.lineWidth = 16; g.beginPath(); g.arc(x, y, 66, 0, 7); g.fill(); g.stroke();
      g.save(); g.beginPath(); g.arc(x, y, 58, 0, 7); g.clip(); g.fillStyle = 'rgba(120,170,200,.55)'; g.beginPath(); g.moveTo(x - 70, y + 70); g.lineTo(x + 5, y - 70); g.lineTo(x + 34, y - 70); g.lineTo(x - 40, y + 70); g.fill(); g.restore();
    } else if (eye < .16) { g.strokeStyle = D; g.lineWidth = 13; g.beginPath(); g.moveTo(x - 42, y + 6); g.quadraticCurveTo(x, y + 20, x + 42, y + 6); g.stroke(); }
    else {
      g.save(); g.beginPath(); g.ellipse(x, y, 50, 60 * eye, 0, 0, 7); g.fillStyle = '#fff'; g.fill(); g.clip();
      const gx = x + (o.gx || 0) * 22, gy = y + (o.gy || 0) * 24, r = o.pupil || 1;
      g.fillStyle = o.iris || '#4a2f1d'; g.beginPath(); g.arc(gx, gy, 32, 0, 7); g.fill(); g.fillStyle = '#0a0706'; g.beginPath(); g.arc(gx, gy, 19 * r, 0, 7); g.fill();
      g.fillStyle = '#fff'; g.beginPath(); g.arc(gx - 11, gy - 13, 9, 0, 7); g.fill(); g.fillStyle = 'rgba(20,12,20,.28)'; g.fillRect(x - 60, y - 64 * eye, 120, 20); g.restore();
      g.strokeStyle = D; g.lineWidth = 9; g.beginPath(); g.ellipse(x, y, 50, 60 * eye, 0, 0, 7); g.stroke();
    }
    const by = y - 92 - (o.brow || 0) * 26, tl = (o.tilt || 0) * 22;       // tilt > 0 worried, < 0 stern
    g.strokeStyle = o.browC || D; g.lineWidth = 19; g.beginPath(); g.moveTo(x - s * 46, by - tl); g.quadraticCurveTo(x, by - 12, x + s * 46, by + tl); g.stroke();
  }
  if (o.glasses) { g.strokeStyle = '#1b1e26'; g.lineWidth = 14; g.beginPath(); g.moveTo(222, 202); g.lineTo(290, 202); g.stroke(); }
  const m = o.mouth || 0, w = 44 + 20 * (o.wide || 0), c = (o.smile || 0) * 26, y = 362;
  if (m > .08) { g.fillStyle = '#4d1119'; g.beginPath(); g.ellipse(256, y, w * (1 - .3 * m), 8 + 40 * m, 0, 0, 7); g.fill(); g.save(); g.clip(); g.fillStyle = '#fff'; g.fillRect(180, y - 60, 152, 60 - 26 * m); if (m > .45) { g.fillStyle = '#e06a7a'; g.beginPath(); g.ellipse(256, y + 48 * m, 28, 16, 0, 0, 7); g.fill(); } g.restore(); }
  else { g.strokeStyle = D; g.lineWidth = 13; g.beginPath(); g.moveTo(256 - w, y - c * .5); g.quadraticCurveTo(256, y + c, 256 + w, y - c * .5); g.stroke(); }
  if (o.extra) o.extra(g, o);
  if (o.corrupt) {                                        // the copy losing its face: k = strength, n = which glitch frame
    const [k, n] = o.corrupt, R = i => hash(n * 17.3 + i);
    for (let i = 0; i < 12 * k; i++) { const y0 = R(i) * 430, h = 14 + R(i + 40) * 60; g.drawImage(g.canvas, 0, y0, 512, h, (R(i + 80) - .5) * 260 * k, y0, 512, h); }
    for (let i = 0; i < 9 * k; i++) { g.fillStyle = ['#000', '#37e0ff', '#ff3a22', '#000'][Math.floor(R(i + 120) * 4)]; g.fillRect(R(i + 160) * 470, R(i + 200) * 440, 20 + R(i + 240) * 150 * k, 6 + R(i + 280) * 34); }
  }
}
function character(s) {
  const root = new THREE.Group(), c = { s, root }, k = s.solid;             // solid: one material for a silhouette
  const m = (x, r) => k || mat(x, r);
  const hips = c.hips = group(root, 0, HIP, 0), torso = c.torso = group(hips);
  box(hips, .42, .14, .24, m(s.pants), 0, .03, 0, .05); const sl = s.sleeve || s.top;
  box(torso, .46, .46, .27, m(s.top, .8), 0, .26, 0, .07);
  c.legs = [-1, 1].map(i => { const h = group(hips, i * .11, 0, 0), kn = group(h, 0, -UP, 0), an = group(kn, 0, -LO + .07, 0); box(h, .19, .31, .21, m(s.pants, .8), 0, -.11, 0, .05); box(kn, .175, .24, .195, m(s.pants, .8), 0, -.07, 0, .05); box(an, .2, .13, .31, m(s.shoe), 0, -.005, .04, .05); if (!k) box(an, .205, .04, .315, m(s.sole || '#e8e8ec'), 0, -.05, .04, .015); return { h, kn, an }; });
  c.arms = [-1, 1].map(i => { const h = group(torso, i * .295, .43, 0), el = group(h, 0, -.2, 0), wr = group(el, 0, -.2, 0); box(h, .15, .27, .17, m(sl, .8), 0, -.08, 0, .05); box(el, .14, .23, .155, m(sl, .8), 0, -.07, 0, .045); box(wr, .125, .13, .14, m(s.hand || s.skin), 0, -.03, 0, .045); return { h, el, wr }; });
  const head = c.head = group(torso, 0, .49, 0), F = c.F = group(head, 0, .21, 0);
  box(F, .48, .43, .42, m(s.skin, .6), 0, 0, 0, .1);
  if (!k) { c.faceT = tex(512, 464); const fm = new THREE.MeshStandardMaterial({ map: c.faceT, transparent: true, roughness: .5, emissive: new THREE.Color(1, 1, 1), emissiveMap: c.faceT, emissiveIntensity: s.faceGlow || .03 }); plane(F, .44, .4, fm, 0, -.01, .213); }
  s.dress(c, m);
  root.traverse(o => { if (o.isMesh && !k && !o.material.transparent) o.castShadow = true; });
  return c;
}
// two-bone leg: foot at (dy below hip, dz in front)
function leg(L, dy, dz, foot = 0) { const d = Math.min(Math.hypot(dy, dz), UP + LO - .002), a = Math.acos(clamp((UP * UP + d * d - LO * LO) / (2 * UP * d), -1, 1)), b = Math.acos(clamp((UP * UP + LO * LO - d * d) / (2 * UP * LO), -1, 1)), th = -Math.atan2(dz, dy) - a; L.h.rotation.x = th; L.kn.rotation.x = Math.PI - b; L.an.rotation.x = -(th + Math.PI - b) + foot; }
/* pose: x, z, ry, dist (metres walked), go (0 standing .. 1 walking), look [yaw, pitch], arms [[swing, out, elbow] left, right],
   lean, crouch, face {...}, sit */
function pose(c, t, o) {
  const id = c.s.seed || 0, go = o.go || 0, still = c.s.still || 1, d = o.dist || 0, ST = o.step || STEP, run = o.run || 0, ph = d / (2 * ST);
  const br = Math.sin(t * 1.9 + id) * .5 + .5, sway = noise(t * .45, id) * (1 - go) * still;
  c.root.position.set(o.x || 0, o.y || 0, o.z || 0); c.root.rotation.set(o.rx || 0, o.ry || 0, o.rz || 0, 'YXZ');
  const bob = Math.abs(Math.sin(ph * 2 * Math.PI)) * .022 * go, hip = o.hipY ?? HIP - .018 - .012 * go - .03 * run + bob * (1 + run) - (o.crouch || 0) * .1 - br * .003;
  c.hips.position.set(sway * .018, hip, 0); c.hips.rotation.set(0, Math.sin(ph * 2 * Math.PI) * .09 * go, 0);
  if (o.sit) c.legs.forEach(L => { L.h.rotation.x = -1.5; L.kn.rotation.x = 1.4; L.an.rotation.x = 0; });
  else if (o.legs) c.legs.forEach((L, i) => { L.h.rotation.set(o.legs[i][0], 0, 0); L.kn.rotation.x = o.legs[i][1]; L.an.rotation.x = o.legs[i][2] || 0; });
  else c.legs.forEach((L, i) => {
    const f = ((ph + i * .5) % 1 + 1) % 1, a = .6 * ST; let z, y = 0, ft = 0;
    if (f < .6) z = a - f * 2 * ST; else { const q = (f - .6) / .4; z = lerp(-a, a, q * q * (3 - 2 * q)); y = (.085 + .1 * run) * Math.sin(q * Math.PI); ft = lerp(.5, -.25, q) * Math.sin(q * Math.PI); }
    const rest = i ? .05 : -.04;
    leg(L, hip - y * go, lerp(rest, z, go), ft * go); L.h.rotation.z = -sway * .036; });
  const lk = o.look || [0, 0], lean = (o.lean || 0) + .07 * go + .2 * run;
  c.torso.rotation.set(lean, -Math.sin(ph * 2 * Math.PI) * .16 * go + lk[0] * .22, sway * .03);
  c.torso.scale.set(1 + br * .008, 1 + br * .006, 1 + br * .014);
  c.head.rotation.set(lk[1] - lean * .7 + br * .012 * still, lk[0] * .78 + sway * .05, (o.tiltHead || 0) + sway * .03);
  c.arms.forEach((A, i) => { const s = i ? 1 : -1, sw = Math.sin(ph * 2 * Math.PI + i * Math.PI) * (.55 + .45 * run) * go, q = (o.arms && o.arms[i]) || [0, 0, 0]; A.h.rotation.set(-q[0] + sw - lean * .5 + br * .015, 0, s * (.09 + q[1] + br * .012)); A.el.rotation.x = -.16 - q[2] - Math.max(0, -sw) * .7 - .15 * go - 1.1 * run; A.wr.rotation.x = -.08; });
  if (c.faceT) {
    const n = Math.floor(t / 3.1 + id * .37), b = (t / 3.1 + id * .37 - n) * 3.1, at = .4 + 2 * hash(n + id), blink = c.s.noBlink ? 1 : 1 - pulse(at, at + .16, b, .07);
    const f = o.face || {}; drawFace(c.faceT.g, { ...c.s.face, ...f, open: (f.open ?? 1) * (f.hold ? 1 : blink) }); c.faceT.needsUpdate = true;
  }
}

// ---------- the cast ----------
const print = (w, h, draw) => new THREE.MeshStandardMaterial({ map: tex(256, 256, draw), transparent: true, roughness: .8 });
function sigil(g, x, y, r, c, lw) { g.strokeStyle = c; g.lineWidth = lw; g.beginPath(); g.arc(x, y, r, -1.1, 4.25); g.stroke(); g.beginPath(); g.moveTo(x, y - r * 1.25); g.lineTo(x, y + r * .1); g.stroke(); }   // the administrator's mark: a broken ring
const KAI = { seed: 1, skin: '#d99c72', top: '#f0a818', pants: '#2c3350', shoe: '#d6402f', face: { iris: '#5b3a20', browC: '#2a1a14' },
  dress(c, m) {
    const hair = m('#2b1c19', .7), F = c.F, T = c.torso, dark = m('#20242e', .4);
    box(F, .51, .15, .46, hair, 0, .19, -.02, .07); box(F, .5, .32, .13, hair, 0, .06, -.18, .06);
    for (const s of [-1, 1]) box(F, .06, .15, .16, hair, s * .235, .09, .03, .03);
    [[-.17, .02, .3], [-.06, .035, -.12], [.06, .03, .22], [.17, .02, -.32]].forEach(([x, y, r]) => { box(F, .14, .12, .12, hair, x, .16 + y, .19, .04).rotation.z = r; });
    [[-.12, .28, .02, .4], [.05, .3, -.05, -.3], [.14, .27, .06, .5]].forEach(([x, y, z, r]) => { box(F, .16, .1, .17, hair, x, y, z, .04).rotation.z = r; });
    box(F, .55, .05, .1, dark, 0, .285, -.03, .02); for (const s of [-1, 1]) { box(F, .045, .26, .1, dark, s * .262, .16, -.03, .02); box(F, .08, .2, .19, dark, s * .27, -.01, -.02, .04); if (!c.s.solid) box(F, .02, .1, .1, c.cup = glow('#37e0ff', 1), s * .312, -.01, -.02, .01); }
    box(T, .43, .15, .2, m('#d08d0e', .85), 0, .47, -.12, .07); box(T, .3, .15, .05, m('#d99712', .85), 0, .12, .125, .03);
    if (!c.s.solid) { for (const s of [-1, 1]) box(T, .018, .13, .018, '#fff4d8', s * .06, .4, .142, .008); plane(T, .23, .23, print(1, 1, g => { g.fillStyle = '#fff'; g.font = '800 150px Poppins'; g.textAlign = 'center'; g.fillText('01', 128, 180); }), 0, .285, .139); }
  } };
const ADMIN = { seed: 5, still: .25, noBlink: true, skin: '#c2aea2', top: '#161a24', pants: '#10131b', shoe: '#0b0c11', sole: '#0b0c11', hand: '#eef0f4', face: { glasses: true, browC: '#8d939e', tilt: -.35, wide: -.4 }, faceGlow: .03,
  dress(c, m) {
    const hair = m('#7f8694', .5), F = c.F, T = c.torso, coat = m('#161a24', .8);
    box(F, .5, .13, .45, hair, 0, .2, -.02, .06); box(F, .5, .34, .11, hair, 0, .05, -.18, .05); box(F, .5, .07, .1, hair, 0, .2, .19, .03).rotation.x = .3; for (const s of [-1, 1]) box(F, .05, .17, .2, hair, s * .235, .08, -.02, .025);
    box(T, .48, .36, .3, coat, 0, -.1, -.01, .06); for (const s of [-1, 1]) { const f = box(T, .2, .5, .06, coat, s * .13, .21, .13, .02); f.rotation.z = s * -.06; box(T, .09, .1, .06, coat, s * .15, .45, .11, .02).rotation.z = s * .5; }
    box(T, .15, .34, .03, m('#e9ebef'), 0, .3, .13, .01); box(T, .055, .3, .03, m('#c0202c', .5), 0, .27, .148, .012); box(T, .085, .06, .04, m('#c0202c', .5), 0, .425, .148, .015);
    if (!c.s.solid) plane(T, .1, .13, print(1, 1, g => { g.fillStyle = '#f4f7fb'; g.fillRect(0, 0, 256, 256); sigil(g, 128, 140, 66, '#c0202c', 24); }), c.s.mirror ? -.15 : .15, .26, .168);
  } };
// The thing that followed Kai downstairs: a mirror image, so the badge is on the wrong side. Deliberate, see the story bible.
const ADMIN_COPY = { ...ADMIN, mirror: true };
// Eli, Player 000: the same body as Kai, three years later
const ELI = { seed: 9, skin: '#cfa184', top: '#a9adb6', sleeve: '#a8232c', pants: '#343a48', shoe: '#5a5f6b', sole: '#b9bcc4', face: { iris: '#19c9b4', browC: '#241815',
  extra(g, o) {
    g.save(); g.lineCap = 'round';
    for (const s of [-1, 1]) { g.strokeStyle = 'rgba(96,52,74,.55)'; g.lineWidth = 11; g.beginPath(); g.arc(256 + s * 96, 214, 66 * Math.max(.8, Math.min(1.1, o.open ?? 1)), .75, 2.4); g.stroke(); }
    const by = 113 - (o.brow || 0) * 26; g.strokeStyle = '#f0c9b0'; g.lineWidth = 10; g.beginPath(); g.moveTo(372, by - 34); g.lineTo(346, by + 34); g.stroke();
    g.translate(118, 338); g.rotate(-.35); g.fillStyle = '#ead9c2'; g.beginPath(); g.rect(-42, -15, 84, 30); g.fill(); g.fillStyle = '#d3bb9c'; g.fillRect(-15, -15, 30, 30); g.restore();
  } },
  dress(c, m) {
    const hair = m('#2b1c19', .7), white = m('#e9ecf2', .6), F = c.F, T = c.torso, dark = m('#20242e', .4), red = m('#a8232c', .85), red2 = m('#8b1a23', .85);
    box(F, .52, .16, .47, hair, 0, .19, -.02, .07); box(F, .52, .44, .14, hair, 0, .0, -.18, .06);
    for (const s of [-1, 1]) box(F, .07, .3, .18, hair, s * .238, .03, .0, .03);
    [[-.18, .0, .35, hair], [-.065, .02, -.2, white], [.055, .035, .16, hair], [.17, -.005, -.42, hair]].forEach(([x, y, r, k]) => { box(F, .13, .14, .12, k, x, .165 + y, .19, .035).rotation.z = r; });
    [[-.14, .29, .0, .5, hair], [-.02, .32, -.04, -.2, white], [.12, .29, .03, .6, hair], [.02, .29, -.15, .1, hair]].forEach(([x, y, z, r, k]) => { box(F, .16, .12, .17, k, x, y, z, .04).rotation.z = r; });
    box(F, .55, .05, .1, dark, 0, .285, -.03, .02).rotation.z = .05; for (const s of [-1, 1]) { box(F, .045, .26, .1, dark, s * .27, .16, -.03, .02); box(F, .08, .2, .19, dark, s * .278, -.01, -.02, .04); box(F, .02, .1, .1, s > 0 ? glow('#37e0ff', .55) : m('#10131a'), s * .32, -.01, -.02, .01); }
    plane(T, .27, .27, print(1, 1, g => { g.fillStyle = '#4c515d'; g.font = '800 150px Poppins'; g.textAlign = 'center'; g.fillText('00', 128, 180); g.globalCompositeOperation = 'destination-out'; g.lineWidth = 9; for (let i = 0; i < 9; i++) { g.beginPath(); g.moveTo(110 + i * 15, 60); g.lineTo(150 + i * 17, 200); g.stroke(); } }), .0, .28, .139);
    for (const s of [-1, 1]) { box(T, .13, .44, .06, red, s * .175, .26, .125, .025); box(T, .1, .1, .07, red2, s * .14, .46, .12, .025).rotation.z = s * .5; box(T, .05, .5, .3, red, s * .222, .24, 0, .02); }
    box(T, .48, .46, .06, red, 0, .26, -.13, .025); box(T, .3, .1, .12, red2, 0, .49, -.12, .04);
    [[-.2, -.02, .1], [-.14, .0, -.2], [.2, -.03, .15], [.15, .015, -.3]].forEach(([x, y, r]) => { box(T, .06, .09, .05, red2, x, y, .125, .01).rotation.z = r; });
  } };
