// Episode 1 sets: Kai's room, the lobby, the fork. Reused by later episodes.
const label = (s, w, h, size, fg, bg) => tex(w, h, g => { if (bg) { g.fillStyle = bg; g.fillRect(0, 0, w, h); } g.fillStyle = fg; g.font = `800 ${size}px Poppins`; g.textAlign = 'center'; g.textBaseline = 'middle'; s.split('\n').forEach((l, i, a) => g.fillText(l, w / 2, h / 2 + (i - (a.length - 1) / 2) * size * 1.15)); });

// ---------- KAI'S ROOM (clues: no outside in the window, a clock that never moves) ----------
const room = group(scene), chair = group(room), monitor = group(room, 0, 1.28, 1.02), scr = tex(1100, 900);
{
  const r = room; slab(r, 7, 5, .1, mat('#2a2f4a', .95), 0, 2, -2.4); slab(r, 7, .1, 7, mat('#1c1d2b', .9), 0, 0, 0); slab(r, .1, 5, 7, mat('#262a43', .95), -2.6, 2, 0);
  box(r, 2.6, .08, .95, '#6b4630', 0, .72, .95); for (const x of [-1.2, 1.2]) box(r, .08, .7, .8, '#3a2a22', x, .35, .95);
  const s = monitor; s.rotation.y = Math.PI;                 // monitor: faces Kai (toward -z)
  box(s, 1.2, 1, .1, mat('#15171f', .35), 0, 0, 0, .04); plane(s, 1.1, .9, lit(scr, 1), 0, 0, .053); box(s, .14, .3, .1, '#15171f', 0, -.5, -.05); box(s, .5, .03, .3, '#15171f', 0, -.5, 0);
  box(r, .82, .035, .26, '#20232e', 0, .78, .48, .015);
  for (let i = 0; i < 4; i++) for (let j = 0; j < 12; j++) box(r, .054, .025, .044, (i * 5 + j * 7) % 11 ? '#3b4052' : '#37e0ff', -.34 + j * .062, .805, .39 + i * .055, .01);
  box(r, .11, .05, .17, '#20232e', -.56, .785, .48, .025); box(r, .14, .17, .14, '#d6402f', .72, .845, .55, .05); box(r, .3, .05, .4, '#37577c', .95, .785, .7, .02); box(r, .27, .05, .36, '#b9812b', .94, .835, .7, .02);
  const poster = (x, y, w, h, d) => plane(r, w, h, pic(tex(300, 400, d)), x, y, -2.34);
  poster(-1.05, 2.35, .8, 1.06, g => { g.fillStyle = '#e8573f'; g.fillRect(0, 0, 300, 400); g.fillStyle = '#ffd46b'; g.beginPath(); g.arc(150, 170, 90, 0, 7); g.fill(); g.fillStyle = '#2a1a3a'; g.beginPath(); g.moveTo(0, 400); g.lineTo(110, 200); g.lineTo(200, 310); g.lineTo(260, 240); g.lineTo(300, 400); g.fill(); });
  poster(.2, 2.75, .62, .82, g => { g.fillStyle = '#2f8f9b'; g.fillRect(0, 0, 300, 400); g.fillStyle = '#fff'; g.font = '800 92px Poppins'; g.textAlign = 'center'; g.fillText('GO', 150, 190); g.fillText('AGAIN', 150, 285, 260); });
  box(r, .95, 1.2, .06, '#59607c', 1.45, 2.3, -2.33); slab(r, .82, 1.07, .02, glow('#05060c', 1), 1.45, 2.3, -2.29); box(r, .05, 1.07, .04, '#59607c', 1.45, 2.3, -2.27, .01); box(r, .82, .05, .04, '#59607c', 1.45, 2.3, -2.27, .01);
  const ck = group(r, .25, 2.05, -2.33); const d = add(ck, new THREE.CylinderGeometry(.17, .17, .05, 32), '#d9dde8'); d.rotation.x = Math.PI / 2; box(ck, .018, .1, .02, '#111', 0, .045, .035, .004); box(ck, .014, .13, .02, '#111', 0, .06, .04, .004);
  box(r, 1.3, .05, .3, '#6b4630', -1.0, 1.55, -2.2); for (let i = 0; i < 9; i++) { const h = .22 + hash(i) * .13; box(r, .07, h, .2, ['#d6402f', '#37e0ff', '#f0a818', '#7a5cff', '#3fb56b'][i % 5], -1.5 + i * .078, 1.575 + h / 2, -2.2, .012); } ball(r, .12, '#f0a818', -.55, 1.7, -2.2);
  slab(r, 6.6, .04, .04, glow('#8a4dff', 1.3), 0, 3.55, -2.3);
  box(chair, .62, .8, .12, '#22263a', 0, 1.0, -.5, .06);
}
const roomL = { key: light(room, new THREE.PointLight(col('#7fd8ff'), 2.2, 5, 1.4), 0, 1.35, .72), led: light(room, new THREE.PointLight(col('#8a4dff'), 2.6, 5, 1.2), 0, 3.3, -1.7), rim: light(room, new THREE.PointLight(col('#ff7a4a'), 1.6, 4, 1.4), 1.6, 1.9, -1.2), h: light(room, new THREE.HemisphereLight(col('#4a5a90'), col('#20141c'), .5), 0, 3, 0) };

// ---------- THE LOBBY: 18 wide, z from +13 to -18, 9 high ----------
const lobby = group(scene), LX = 5.4, LEND = -18, screenT = tex(1280, 720), LAMPS = [];
const navy = mat('#4a566e', .85), navy2 = mat('#39445c', .75), steel = mat('#8d98ad', .5, .15);
{
  const L = lobby;
  const ft = tex(512, 512, g => { g.fillStyle = '#2b3650'; g.fillRect(0, 0, 512, 512); for (let i = 0; i < 4; i++) for (let j = 0; j < 4; j++) { g.fillStyle = (i + j) % 2 ? '#313d5a' : '#28334c'; g.fillRect(i * 128 + 3, j * 128 + 3, 122, 122); } for (let i = 0; i < 260; i++) { g.fillStyle = `rgba(${hash(i) > .5 ? '150,170,210' : '8,10,20'},${.05 + hash(i + 9) * .08})`; g.beginPath(); g.ellipse(hash(i * 3) * 512, hash(i * 7) * 512, 3 + hash(i) * 26, 1 + hash(i * 2) * 5, hash(i) * 6, 0, 7); g.fill(); } });
  glossFloor(L, LX * 2 + 2, 34, ft, 0, -3, .62, 4.5, 8.5);
  for (const s of [-1, 1]) {
    slab(L, .3, 9, 34, navy, s * (LX + .6), 4.5, -3); slab(L, .1, .25, 34, glow('#1b86ad', .9), s * (LX + .4), .4, -3);
    for (let i = 0; i < 6; i++) {
      const z = 9 - i * 4.6; box(L, .9, 9, .9, navy2, s * (LX - .7), 4.5, z, .12); box(L, 1.15, .4, 1.15, steel, s * (LX - .7), .2, z, .08); box(L, 1.15, .4, 1.15, steel, s * (LX - .7), 8.6, z, .08);
      const lm = glow('#bfeaff', 0); box(L, .1, 5.4, .16, lm, s * (LX - 1.2), 4.4, z, .04); (LAMPS[i] = LAMPS[i] || []).push(lm);
      if (i < 5) { const p = group(L, s * (LX + .3), 0, z - 2.3); p.rotation.y = -s * Math.PI / 2; box(p, 2.6, 3.9, .3, steel, 0, 1.95, 0, .12); plane(p, 2.1, 3.2, lit(label(['OBBY', 'TYCOON', 'ARENA', 'RACING', 'QUEST'][(i + (s > 0 ? 2 : 0)) % 5] + '\nOFFLINE', 512, 780, 84, '#2c6f86', '#071019'), .8), 0, 1.85, .16); }
    }
  }
  slab(L, LX * 2 + 2, 9, .3, navy, 0, 4.5, LEND); slab(L, LX * 2 + 2, .3, 34, navy2, 0, 9.1, -3); for (let i = 0; i < 6; i++) box(L, LX * 2, .35, .5, steel, 0, 8.75, 9 - i * 4.6, .05);
  slab(L, LX * 2 + 2, 9, .3, navy, 0, 4.5, 13.6);
  const S = group(L, 0, 5.9, -13); box(S, 6.4, 3.7, .35, '#0c1018', 0, 0, 0, .12); plane(S, 6, 3.375, lit(screenT, 1), 0, 0, .19); for (const x of [-2.4, 2.4]) box(S, .1, 1.6, .1, steel, x, 2.5, 0);
  add(L, new THREE.CylinderGeometry(1.5, 1.7, .14, 48), steel, 0, .07, 4); const ring = add(L, new THREE.TorusGeometry(1.35, .035, 8, 64), glow('#37e0ff', .8), 0, .15, 4, false); ring.rotation.x = Math.PI / 2;
  // what people left behind
  const bench = (x, z, ry) => { const b = group(L, x, 0, z); b.rotation.y = ry; box(b, 2, .12, .6, '#a8552f', 0, .45, 0); box(b, 2, .45, .1, '#a8552f', 0, .8, -.27); for (const q of [-.8, .8]) box(b, .12, .42, .5, steel, q, .21, 0); };
  bench(-3.1, 6.2, 1.1); bench(3.1, 1.4, -1.3); bench(-3.1, -3.4, 1.4);
  const tree = (x, z) => { const b = group(L, x, 0, z); box(b, .9, .55, .9, '#8c93a5', 0, .28, 0, .08); box(b, .16, 1.5, .16, '#5b4335', 0, 1.2, 0, .04); for (const [a, h, q, w] of [[0, 2.1, 0, .7], [-.32, 1.75, .1, .45], [.35, 1.85, -.1, .5]]) box(b, w, w * .8, w, '#5a6a4c', a, h, q, .1); };
  tree(3.3, 5.6); tree(-3.3, 1.2); tree(3.4, -6.2); tree(-3.4, -8.4);
  const kiosk = group(L, 3.3, 0, -2.4); kiosk.rotation.y = -.7; box(kiosk, 2.2, 1, .8, '#a83a4b', 0, .5, 0, .08); box(kiosk, 2.4, .1, 1, '#e0dccf', 0, 1.03, 0); for (const x of [-1.05, 1.05]) box(kiosk, .1, 1.7, .1, steel, x, 1.85, -.3); for (let i = 0; i < 5; i++) box(kiosk, .48, .12, 1.1, i % 2 ? '#e0dccf' : '#a83a4b', -.96 + i * .48, 2.75, 0, .04);
  for (const [x, z, r] of [[-1.9, 1.5, 0], [2.2, 7.0, 1.5], [2.1, -5, 0]]) { const c = group(L, x, r ? .2 : 0, z); c.rotation.z = r; add(c, new THREE.ConeGeometry(.2, .6, 20), '#e2662a', 0, .33, 0); box(c, .48, .06, .48, '#e2662a', 0, .03, 0, .02); }
  // building plan by the wall: floors 1, 2, 3 and no elevator anywhere (a clue for the last line)
  const pl = group(L, -3.7, 0, 3.6); pl.rotation.y = .8; box(pl, 1.6, 2.4, .12, steel, 0, 1.5, 0); plane(pl, 1.4, 2.1, lit(planTex(), .6), 0, 1.55, .07);
}
function planTex() { return tex(560, 840, g => { g.fillStyle = '#0d2b52'; g.fillRect(0, 0, 560, 840); g.strokeStyle = '#1d4a80'; g.lineWidth = 2; for (let i = 0; i < 840; i += 40) { g.beginPath(); g.moveTo(0, i); g.lineTo(560, i); g.moveTo(i, 0); g.lineTo(i, 840); g.stroke(); } g.fillStyle = '#cfe8ff'; g.font = '800 54px Poppins'; g.textAlign = 'center'; g.fillText('BUILDING PLAN', 280, 90, 500); g.strokeStyle = '#cfe8ff'; g.lineWidth = 7; [3, 2, 1].forEach((n, i) => { const y = 140 + i * 215; g.strokeRect(60, y, 440, 170); g.beginPath(); g.moveTo(200, y); g.lineTo(200, y + 170); g.moveTo(360, y); g.lineTo(360, y + 100); g.stroke(); g.fillText(n, 130, y + 105); }); g.font = '800 34px Poppins'; g.fillText('STAIRS ONLY', 280, 812); }); }
// the door that was not there
const door = group(lobby, 0, 0, LEND + .16), doorSlab = slab(door, 2.2, 3.5, .1, navy2, 0, 1.75, .02), doorHole = slab(door, 2.2, 3.5, .04, glow('#ffe9cc', .85), 0, 1.75, .0);
const doorEdge = [slab(door, .07, 3.5, .14, glow('#ffc890', 1), -1.13, 1.75, .04), slab(door, .07, 3.5, .14, glow('#ffc890', 1), 1.13, 1.75, .04), slab(door, 2.33, .07, .14, glow('#ffc890', 1), 0, 3.52, .04)];
const beams = [beam(lobby, .35, 1.9, 8.6, '#7fc8ff', .5), beam(lobby, .35, 1.9, 8.6, '#ffe2c0', .6)]; beams[0].position.set(0, 4.35, 4); beams[1].position.set(0, 4.35, -8);
const dustG = new THREE.BufferGeometry(); { const p = []; for (let i = 0; i < 420; i++) p.push((hash(i) - .5) * 13, hash(i + .3) * 7, 11 - hash(i + .7) * 27); dustG.setAttribute('position', new THREE.Float32BufferAttribute(p, 3)); }
const dust = new THREE.Points(dustG, new THREE.PointsMaterial({ color: col('#a8d4ff'), size: .035, transparent: true, opacity: .55, depthWrite: false, blending: THREE.AdditiveBlending })); lobby.add(dust);
const lobL = { h: light(lobby, new THREE.HemisphereLight(col('#a9bde6'), col('#3a4058'), .5), 0, 8, 0), key: light(lobby, new THREE.SpotLight(col('#eef4ff'), 3, 22, .42, .6, 1), 0, 8.8, 6.4), wall: light(lobby, new THREE.PointLight(col('#9fd0ff'), 0, 26, 1), 0, 5.5, -2), adm: light(lobby, new THREE.SpotLight(col('#ffe6c8'), 0, 22, .36, .6, 1), 0, 8.8, -6.6), door: light(lobby, new THREE.PointLight(col('#ffa84a'), 0, 14, 1.2), 0, 2, LEND + 1.4) };
lobL.key.target.position.set(0, 0, 4); lobL.adm.target.position.set(0, 0, -8); lobby.add(lobL.key.target, lobL.adm.target); lobL.key.castShadow = true; lobL.key.shadow.mapSize.set(1024, 1024); lobL.key.shadow.bias = -.002; lobL.key.shadow.radius = 3;

// glowing footprints, shared by the lobby and the fork
const printT = tex(64, 128, g => { g.fillStyle = '#fff'; g.beginPath(); g.ellipse(32, 44, 20, 36, 0, 0, 7); g.fill(); g.fillRect(16, 92, 32, 26); });
const footprint = (p, x, z, ry) => { const o = plane(p, .17, .34, new THREE.MeshBasicMaterial({ map: printT, color: col('#ff4326').multiplyScalar(1.5), transparent: true, depthWrite: false, toneMapped: false }), x, .012, z); o.rotation.set(-Math.PI / 2, 0, ry); return o; };
const lobPrints = Array.from({ length: 22 }, (_, i) => footprint(lobby, i % 2 ? .13 : -.13, -8.2 - i * .44, 0));

// ---------- THE FORK: corridor left, elevator right ----------
const fork = group(scene), elev = group(fork, 2.05, 0, -4.85);
{
  const f = fork, wall = mat('#4a5363', .85), dark = mat('#2a303c', .8), trim = mat('#8a93a5', .5, .2);
  const ft = tex(512, 512, g => { g.fillStyle = '#434b59'; g.fillRect(0, 0, 512, 512); g.strokeStyle = '#2c323e'; g.lineWidth = 7; g.strokeRect(0, 0, 512, 512); for (let i = 0; i < 160; i++) { g.fillStyle = `rgba(10,12,18,${hash(i) * .2})`; g.beginPath(); g.ellipse(hash(i * 3) * 512, hash(i * 7) * 512, 4 + hash(i) * 40, 3 + hash(i * 2) * 14, hash(i) * 6, 0, 7); g.fill(); } });
  glossFloor(f, 12, 18, ft, 0, -4, .5, 8, 12);
  slab(f, 12, .2, 18, dark, 0, 3.7, -4); for (const x of [-3.1, 3.1]) slab(f, 3.9, 3.7, .2, wall, x, 1.85, 5.4); slab(f, 2.4, .4, .2, wall, 0, 3.55, 5.4); slab(f, 2.3, 3.35, .06, glow('#ffe9cc', .5), 0, 1.68, 5.5); for (const x of [-1.2, 1.2]) box(f, .16, 3.4, .3, trim, x, 1.7, 5.32, .04);
  slab(f, .2, 3.7, 9, wall, -4.2, 1.85, 1); slab(f, .2, 3.7, 12, wall, 4.2, 1.85, -1);
  slab(f, 1.0, 3.7, .2, wall, -3.7, 1.85, -4.85); slab(f, 1.7, 3.7, .2, wall, .05, 1.85, -4.85);                          // left corridor opening: x -3.2 to -.8
  slab(f, 1.05, 3.7, .2, wall, 3.65, 1.85, -4.85); slab(f, 2.25, .9, .2, wall, 2.05, 3.25, -4.85);                             // elevator opening: x .95 to 3.1
  slab(f, 2.4, .5, .2, wall, -2, 3.45, -4.85); slab(f, .2, 3.7, 8, dark, -3.3, 1.85, -8.8); slab(f, .2, 3.7, 8, dark, -.7, 1.85, -8.8); slab(f, 3, 3.7, .2, dark, -2, 1.85, -12.6);
  for (let i = 0; i < 4; i++) { slab(f, 2.5, .1, .16, glow('#ff4a34', i > 2 ? .5 : .9), -2, 3.55, -5.6 - i * 1.7); for (const x of [-3.18, -.82]) box(f, .12, 3.6, .2, trim, x, 1.8, -5.6 - i * 1.7, .03); }
  for (const x of [-3.16, -.84]) box(f, .16, 3.25, .3, trim, x, 1.62, -4.82, .04); box(f, 2.5, .16, .3, trim, -2, 3.24, -4.82, .04);
  for (const x of [-3, 0, 3]) { slab(f, .06, .06, 9, glow('#9fc4e8', .55), x, 3.56, 0); }
  slab(f, 8.4, .2, .06, glow('#d8a02a', .22), 0, .25, -4.72);
  // plan on the pillar between the two routes, still showing no elevator
  box(f, 1.0, 1.42, .06, trim, .05, 1.85, -4.72, .03); plane(f, .88, 1.3, lit(planTex(), .75), .05, 1.85, -4.68);
}
const doorsE = [], tapes = [];
{
  const e = elev, trim = mat('#8a93a5', .5, .2), inside = mat('#39414f', .7);
  slab(e, 2.2, 2.9, .1, inside, 0, 1.4, -2.3); for (const s of [-1, 1]) slab(e, .1, 2.9, 2.3, inside, s * 1.1, 1.4, -1.15); slab(e, 2.2, .08, 2.3, mat('#20242d', .5), 0, .01, -1.15); slab(e, 2.2, .08, 2.3, inside, 0, 2.85, -1.15); box(e, 1.9, .06, .06, trim, 0, 1, -2.2, .02);
  for (const s of [-1, 1]) { const d = group(e, 0, 0, 0); slab(d, 1.09, 2.8, .07, mat('#a2acbd', .35, .3), s * .545, 1.4, -.05); for (let i = 0; i < 3; i++) slab(d, .95, .02, .08, mat('#5e6878', .5), s * .545, .7 + i * .7, -.045); doorsE.push(d); box(e, .14, 2.9, .3, trim, s * 1.12, 1.45, .06, .03); }
  box(e, 2.4, .16, .3, trim, 0, 2.88, .06, .03); 
  const tape = tex(1024, 96, g => { g.fillStyle = '#f2c21a'; g.fillRect(0, 0, 1024, 96); g.fillStyle = '#15130c'; g.font = '800 62px Poppins'; g.textAlign = 'center'; g.fillText('DO NOT ENTER   DO NOT ENTER', 512, 70); });
  for (const [y, r] of [[1.25, .2], [1.55, -.24]]) { const t = group(e, 0, y, .24); t.rotation.z = r; plane(t, 2.5, .2, new THREE.MeshStandardMaterial({ map: tape, roughness: .6, side: THREE.DoubleSide }), 0, 0, 0); tapes.push(t); }
}
const floorT = tex(256, 128), floorNum = plane(elev, .6, .3, lit(floorT, 1.2), 0, 3.16, .14);
const forkPrints = Array.from({ length: 24 }, (_, i) => { const z = 3 - i * .42, p = clamp((3 - z) / 6), x = lerp(0, -2, p * p * (3 - 2 * p)); return footprint(fork, x + (i % 2 ? .13 : -.13), z, i < 16 ? .25 * Math.sin(p * Math.PI) : 0); });
const forkL = { h: light(fork, new THREE.HemisphereLight(col('#b9c8e6'), col('#4a4c58'), 1.0), 0, 3, 0), key: light(fork, new THREE.SpotLight(col('#eef3ff'), .95, 18, 1.0, 1, 1), 1.6, 3.5, 1.2), red: light(fork, new THREE.PointLight(col('#ff3a22'), 2.6, 6, 1.4), -2, 2.4, -6.4), lift: light(fork, new THREE.PointLight(col('#6fe8ff'), 0, 7, 1.2), 2.05, 2.5, -6.75), warm: light(fork, new THREE.PointLight(col('#ffc890'), .7, 8, 1.2), 0, 2.4, 5) };
forkL.key.target.position.set(0, 0, -2); fork.add(forkL.key.target); forkL.key.castShadow = true; forkL.key.shadow.mapSize.set(1024, 1024); forkL.key.shadow.bias = -.002; forkL.key.shadow.radius = 3;
