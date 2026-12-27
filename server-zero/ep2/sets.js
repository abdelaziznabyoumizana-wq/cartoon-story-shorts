// Episode 2 set: the laboratory on Floor -99. Looking down -z: glass cell left, release panel, wall monitor right.
const G = -3, CX = -2, lab = group(scene), monT = tex(900, 1000), mon2T = tex(1200, 760), purgeT = tex(900, 260);
const wallM = mat('#5b6675', .8), darkM = mat('#2b323e', .75), trimM = mat('#97a2b4', .45, .25), blackM = mat('#12151c', .5);
{
  const L = lab, ft = tex(512, 512, g => { g.fillStyle = '#4b5463'; g.fillRect(0, 0, 512, 512); g.strokeStyle = '#2f3643'; g.lineWidth = 8; g.strokeRect(0, 0, 512, 512); g.fillStyle = '#3e4654'; for (let i = 0; i < 4; i++) for (const q of [40, 472]) { g.beginPath(); g.arc(q, i < 2 ? 40 : 472, 9, 0, 7); g.fill(); } for (let i = 0; i < 180; i++) { g.fillStyle = `rgba(8,10,16,${hash(i) * .2})`; g.beginPath(); g.ellipse(hash(i * 3) * 512, hash(i * 7) * 512, 4 + hash(i) * 40, 3 + hash(i * 2) * 14, hash(i) * 6, 0, 7); g.fill(); } });
  glossFloor(L, 11, 12, ft, .5, 0, .5, 8, 9);
  slab(L, 11, .2, 12, darkM, .5, 4.6, 0); slab(L, .2, 4.6, 12, wallM, -4, 2.3, 0); slab(L, .2, 4.6, 12, wallM, 5, 2.3, 0); slab(L, 9.2, 4.6, .2, wallM, .5, 2.3, 5.6);
  slab(L, 5.8, 4.6, .2, wallM, 2.2, 2.3, G - .16); slab(L, .7, 4.6, .2, wallM, -3.65, 2.3, G - .16); slab(L, 2.62, 1.5, .2, wallM, CX, 3.85, G - .16);
  // the cell behind the glass
  slab(L, 2.7, 3.1, .1, mat('#8795a6', .7), CX, 1.55, -5.2); for (const s of [-1, 1]) slab(L, .1, 3.1, 2.2, mat('#74818f', .7), CX + s * 1.33, 1.55, -4.2); slab(L, 2.7, .1, 2.2, glow('#d8f2ff', .75), CX, 3.12, -4.2);
  box(L, 1.5, .12, .6, trimM, CX + .3, .5, -4.85); for (const x of [-.4, 1]) box(L, .08, .48, .5, trimM, CX + x, .24, -4.85);
  for (let i = 0; i < 34; i++) { const r = Math.floor(i / 17), k = i % 17; slab(L, .022, .16, .02, mat('#39424f'), CX - 1.0 + k * .1 + Math.floor(k / 5) * .05, 2.05 - r * .3, -5.13).rotation.z = k % 5 === 4 ? 1.1 : .06; }   // tally marks: someone has been counting
  for (const s of [-1, 1]) box(L, .2, 3.1, .34, trimM, CX + s * 1.36, 1.5, G - .02, .04); box(L, 2.92, .24, .4, trimM, CX, 3.1, G - .02, .05); box(L, 2.92, .12, .4, trimM, CX, .06, G - .02, .03);
  slab(L, 2.9, .012, .3, new THREE.MeshStandardMaterial({ roughness: .7, map: tex(1024, 96, g => { g.fillStyle = '#e8b71e'; g.fillRect(0, 0, 1024, 96); g.fillStyle = '#17150e'; for (let i = -1; i < 12; i++) { g.beginPath(); g.moveTo(i * 92, 96); g.lineTo(i * 92 + 46, 96); g.lineTo(i * 92 + 96, 0); g.lineTo(i * 92 + 50, 0); g.fill(); } }) }), CX, .007, G + .42);
  box(L, 2.3, .7, .16, blackM, CX, 3.72, G + .02, .05); plane(L, 2.16, .6, lit(purgeT, 1), CX, 3.72, G + .11);
  // big wall monitor and its desk
  box(L, 1.92, 2.12, .16, blackM, 2, 1.98, G + .02, .05); plane(L, 1.7, 1.9, lit(monT, 1), 2, 1.98, G + .11);
  // racks, pipes, cables, tubes: a place that is used
  for (let i = 0; i < 4; i++) { const r = group(L, 4.45, 0, -2.2 + i * 1.25); box(r, .8, 2.5, 1.05, blackM, 0, 1.25, 0, .05); for (let j = 0; j < 9; j++) { slab(r, .03, .18, .9, mat('#262c38', .5), -.4, .35 + j * .24, 0); } }
  for (let i = 0; i < 3; i++) add(L, new THREE.CylinderGeometry(.07, .07, 9, 12), i % 2 ? '#a8552f' : trimM, .5, 4.48 - i * .13, G + .1 + i * .1).rotation.z = Math.PI / 2;
  for (let i = 0; i < 7; i++) { const c = add(L, new THREE.TorusGeometry(.3 + hash(i) * .3, .022, 6, 20, Math.PI), blackM, -2.6 + i * 1.15, 4.5, -1.2 + hash(i + 4) * 3); c.rotation.z = Math.PI; c.rotation.y = hash(i + 9) * 3; }
  for (const z of [-.8, 1.4, 3.6]) { slab(L, 6.4, .05, .14, new THREE.MeshBasicMaterial({ color: 0xffffff }), .3, 4.46, z).name = 'strip'; }
  for (let i = 0; i < 2; i++) { const t = group(L, -3.35, 0, .3 + i * 1.9); add(t, new THREE.CylinderGeometry(.5, .55, .3, 28), trimM, 0, .15, 0); add(t, new THREE.CylinderGeometry(.5, .5, .25, 28), trimM, 0, 2.7, 0); const gl = add(t, new THREE.CylinderGeometry(.44, .44, 2.3, 28, 1, true), new THREE.MeshStandardMaterial({ color: col('#7fe8ff'), transparent: true, opacity: .16, roughness: .1, side: THREE.DoubleSide, depthWrite: false }), 0, 1.42, 0, false); slab(t, .5, .16, .02, lit(label2(i ? 'EMPTY' : 'EMPTY'), .9), .3, .16, 0).rotation.y = Math.PI / 2 - .0; }
  // front wall: the way in, and a second monitor
  box(L, 1.9, 3, .14, trimM, -1.1, 1.5, 5.46, .06); slab(L, 1.6, 2.75, .1, darkM, -1.1, 1.38, 5.4); slab(L, .04, 2.75, .12, blackM, -1.1, 1.38, 5.38);
  const m2 = group(L, 2.62, 3.2, 5.44); m2.rotation.y = Math.PI; box(m2, 3.0, 1.95, .14, blackM, 0, 0, 0, .05); plane(m2, 2.8, 1.77, lit(mon2T, 1), 0, 0, .08);
}
function label2(s) { return tex(256, 96, g => { g.fillStyle = '#0a0f16'; g.fillRect(0, 0, 256, 96); g.fillStyle = '#ff5a45'; g.font = '800 58px Poppins'; g.textAlign = 'center'; g.fillText(s, 128, 68); }); }
const strips = []; lab.traverse(o => { if (o.name === 'strip') strips.push(o); });
const ledG = new THREE.InstancedMesh(new THREE.BoxGeometry(.02, .035, .05), new THREE.MeshBasicMaterial({ color: 0xffffff }), 160); lab.add(ledG); ledG.frustumCulled = false;
{ const d = new THREE.Object3D(); for (let i = 0; i < 160; i++) { d.position.set(4.03, .35 + (i % 9) * .24, -2.6 + Math.floor(i / 36) * 1.25 + (Math.floor(i / 9) % 4) * .17); d.updateMatrix(); ledG.setMatrixAt(i, d.matrix); } }

// glass: slides up when released. It shivers when hit, and the third hit cracks it
const pane = group(lab, CX, 1.52, G);
const paneGlass = add(pane, new THREE.PlaneGeometry(2.54, 3.0), new THREE.MeshStandardMaterial({ transparent: true, roughness: .08, depthWrite: false, side: THREE.DoubleSide, map: tex(512, 600, g => { g.fillStyle = 'rgba(170,225,245,.07)'; g.fillRect(0, 0, 512, 600); for (const [x, w, a] of [[60, 60, .13], [150, 18, .12], [350, 90, .09]]) { g.fillStyle = `rgba(225,248,255,${a})`; g.beginPath(); g.moveTo(x, 600); g.lineTo(x + w, 600); g.lineTo(x + w + 190, 0); g.lineTo(x + 190, 0); g.fill(); } g.fillStyle = 'rgba(225,248,255,.5)'; g.fillRect(0, 0, 512, 5); g.fillRect(0, 595, 512, 5); g.fillRect(0, 0, 5, 600); g.fillRect(507, 0, 5, 600); }) }), 0, 0, 0, false);
const crack = add(pane, new THREE.PlaneGeometry(1.3, 1.3), new THREE.MeshBasicMaterial({ transparent: true, depthWrite: false, toneMapped: false, map: tex(700, 700, g => { g.strokeStyle = 'rgba(235,250,255,.85)'; g.lineCap = 'round'; for (let i = 0; i < 13; i++) { let a = i / 13 * 6.283 + hash(i) * .4, x = 350, y = 350; const n = 3 + Math.floor(hash(i + 5) * 4); for (let j = 0; j < n; j++) { g.lineWidth = Math.max(1.5, 7 - j * 1.6); const l = 34 + hash(i * 7 + j) * 52; g.beginPath(); g.moveTo(x, y); a += (hash(i * 3 + j) - .5) * .8; x += Math.cos(a) * l; y += Math.sin(a) * l; g.lineTo(x, y); g.stroke(); if (j === 1 && i % 2) { g.lineWidth = 3; g.beginPath(); g.moveTo(x, y); g.lineTo(x + Math.cos(a + 1) * 50, y + Math.sin(a + 1) * 50); g.stroke(); } } } }) }), .62, -.05, .01, false); crack.material.opacity = .7;
const ripples = [-1, 1].map(s => { const r = add(pane, new THREE.RingGeometry(.86, 1, 40), new THREE.MeshBasicMaterial({ color: col('#e4faff'), transparent: true, depthWrite: false, side: THREE.DoubleSide, toneMapped: false }), s * .3, -.42, .015, false); return r; });
const smudges = [-1, 1].map(s => add(pane, new THREE.PlaneGeometry(.17, .2), new THREE.MeshBasicMaterial({ transparent: true, depthWrite: false, opacity: 0, map: tex(128, 150, g => { g.fillStyle = 'rgba(235,248,255,.75)'; g.beginPath(); g.ellipse(64, 95, 34, 36, 0, 0, 7); g.fill(); for (let i = 0; i < 4; i++) g.fillRect(30 + i * 18, 18 + Math.abs(i - 1.5) * 8, 14, 52); }) }), s * .3, -.42, .012, false));

// release panel, on the wall between the cell and the monitor
const PX = -.15, panel = group(lab, PX, 1.0, G + .02); box(panel, .5, .66, .14, '#d6a514', 0, .04, 0, .04); box(panel, .4, .52, .05, blackM, 0, .02, .07, .03); plane(panel, .36, .1, lit(tex(256, 72, g => { g.fillStyle = '#fff'; g.font = '800 58px Poppins'; g.textAlign = 'center'; g.fillText('RELEASE', 128, 56, 250); }), 1), 0, .21, .1);
const btnM = new THREE.MeshStandardMaterial({ color: col('#e0202c'), roughness: .35, emissive: col('#ff2a1a'), emissiveIntensity: .4 }), btn = add(panel, new THREE.CylinderGeometry(.115, .125, .09, 32), btnM, 0, -.03, .13); btn.rotation.x = Math.PI / 2; add(panel, new THREE.TorusGeometry(.135, .02, 10, 36), trimM, 0, -.03, .1);

// steam when the seal breaks
const steamG = new THREE.InstancedMesh(new THREE.PlaneGeometry(1, 1), new THREE.MeshBasicMaterial({ transparent: true, depthWrite: false, opacity: .13, color: col('#dff4ff'), map: tex(128, 128, g => { const r = g.createRadialGradient(64, 64, 0, 64, 64, 62); r.addColorStop(0, 'rgba(255,255,255,1)'); r.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = r; g.fillRect(0, 0, 128, 128); }) }), 46); steamG.frustumCulled = false; lab.add(steamG);

// red beacons: a lamp and a sweeping beam each
const beacons = [[-.35, 3.75, G + .25], [4.2, 4.2, 1.5], [-3.6, 4.2, 3.2]].map(([x, y, z]) => { const g = group(lab, x, y, z), lamp = ball(g, .13, glow('#ff2a1a', 1), 0, 0, 0), arm = group(g), b = beam(arm, .05, 1.1, 5.5, '#ff2a1a', .4); b.rotation.z = Math.PI / 2; b.position.x = 2.75; return { g, lamp, arm, b }; });

const labL = {
  h: light(lab, new THREE.HemisphereLight(col('#b9cbe6'), col('#40434f'), .7), 0, 4, 0),
  key: light(lab, new THREE.SpotLight(col('#eef4ff'), 1.4, 16, 1.0, .9, 1), 1.0, 4.4, 1.6),
  cell: light(lab, new THREE.PointLight(col('#cdeeff'), 1.4, 5, 1.3), CX, 2.7, -3.75),
  mon: light(lab, new THREE.PointLight(col('#7fe0ff'), 0, 5, 1.3), 2, 1.9, G + .9),
  r1: light(lab, new THREE.PointLight(col('#ff4636'), 0, 11, 1.1), -.3, 3.4, G + 1.2),
  r2: light(lab, new THREE.PointLight(col('#ff4636'), 0, 11, 1.1), 2.6, 3.6, 2.6)
};
labL.key.target.position.set(-.5, 0, -1.4); lab.add(labL.key.target); labL.key.castShadow = true; labL.key.shadow.mapSize.set(1024, 1024); labL.key.shadow.bias = -.002; labL.key.shadow.radius = 3;
