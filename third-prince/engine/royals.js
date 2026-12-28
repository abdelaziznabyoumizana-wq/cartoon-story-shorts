// The cast of The Useless Third Prince. Everyone uses the shared body in server-zero/engine/cast.js.
const GOLD = '#f2b632', gold = (r = .3) => mat(GOLD, r, .25);
const hairSet = (F, c, m, fringe, top) => { box(F, .51, .15, .46, c, 0, .19, -.02, .07); box(F, .5, .32, .13, c, 0, .06, -.18, .06); for (const s of [-1, 1]) box(F, .06, .16, .17, c, s * .235, .09, .02, .03); (fringe || []).forEach(([x, y, r, w]) => { box(F, w || .14, .12, .12, c, x, .16 + y, .19, .04).rotation.z = r; }); (top || []).forEach(([x, y, z, r]) => { box(F, .17, .11, .18, c, x, y, z, .04).rotation.z = r; }); };
const HEROFACE = { iris: '#5b3a20', browC: '#211713' };
const HEROHAIR = (F, m) => hairSet(F, m('#241a18', .7), m, [[-.17, .01, .3], [-.06, .03, -.15], [.06, .02, .25], [.17, .01, -.3]], [[-.12, .28, .02, .35], [.05, .3, -.05, -.25], [.14, .27, .05, .5]]);
// before: the construction worker
const WORKER = { seed: 2, skin: '#d99c72', top: '#8d97a5', pants: '#2f4a78', shoe: '#8a5a2c', sole: '#3a2a1c', face: HEROFACE, dress(c, m) {
  const F = c.F, T = c.torso, v = m('#ff7a1c', .7), y = m('#e8ff4a', .5); hairSet(F, m('#241a18', .7), m, [], []);
  const hat = c.hat = group(F, 0, .2, 0); const d = ball(hat, .31, m('#ffc81e', .35), 0, .0, -.01); d.scale.set(.31, .23, .3); add(hat, new THREE.CylinderGeometry(.33, .34, .04, 32), m('#ffc81e', .35), 0, .0, .02); box(hat, .07, .05, .5, m('#ffb400', .35), 0, .21, -.01, .02);
  for (const s of [-1, 1]) { box(T, .16, .45, .3, v, s * .16, .25, 0, .04); box(T, .05, .45, .31, y, s * .15, .25, .002, .01); } box(T, .47, .05, .305, y, 0, .13, 0, .01); box(T, .46, .44, .05, v, 0, .25, -.125, .02);
  box(T, .47, .08, .28, m('#5a3a22'), 0, .0, 0, .03); box(T, .1, .14, .1, m('#7a5230'), .24, -.05, .05, .03);
} };
// after: the third prince, in the plainest clothes in the castle
const PRINCE = { seed: 2, skin: '#d99c72', top: '#d9cdb4', pants: '#6a5240', shoe: '#5a3f2a', sole: '#3a2a1c', face: HEROFACE, dress(c, m) {
  const T = c.torso; HEROHAIR(c.F, m); box(T, .48, .22, .29, m('#d9cdb4', .8), 0, -.03, 0, .05); box(T, .49, .07, .3, m('#6b4325', .6), 0, .07, 0, .02); box(T, .09, .09, .03, gold(), 0, .07, .16, .015);
  box(T, .1, .16, .02, m('#b9aa8a', .8), 0, .4, .14, .01); for (const s of [-1, 1]) box(T, .1, .08, .05, m('#c4b698', .8), s * .1, .47, .12, .02).rotation.z = s * .4;
} };
const crown = (F, m, y, s, big) => { const g = group(F, 0, y, -.01), n = big ? 10 : 8; g.scale.setScalar(s); add(g, new THREE.CylinderGeometry(.255, .24, .1, 32, 1), gold(), 0, 0, 0); for (let i = 0; i < n; i++) { const a = i / n * 6.283, p = group(g, Math.sin(a) * .245, .09, Math.cos(a) * .245); p.rotation.y = a; const h = big && i % 2 === 0 ? .15 : .1; add(p, new THREE.ConeGeometry(.05, h, 4), gold(), 0, h / 2 - .04, 0); ball(p, .022, i % 2 ? m('#d8262e', .2) : m('#3b8cff', .2), 0, h - .03, 0); } return g; };
const FIRST = { seed: 4, skin: '#f0c19a', top: '#e9ab2c', pants: '#c98f1f', shoe: '#e9ab2c', sole: '#a87414', hand: '#e9ab2c', face: { iris: '#3d7fd6', browC: '#a8772a', tilt: -.5, smile: .5 }, dress(c, m) {
  const F = c.F, T = c.torso, h = m('#e8c25a', .6); hairSet(F, h, m, [[-.16, .02, .1, .18], [.02, .05, -.1, .2], [.18, .03, -.2, .14]], [[-.05, .29, .06, .1], [.1, .3, -.02, -.1], [0, .28, -.12, 0]]); crown(F, m, .33, .9);
  box(T, .5, .3, .33, gold(), 0, .34, 0, .08); box(T, .4, .14, .3, gold(.4), 0, .14, 0, .04); for (const s of [-1, 1]) { const p = ball(T, .15, gold(), s * .31, .45, 0); p.scale.set(.16, .12, .17); box(T, .17, .2, .3, gold(.4), s * .13, -.06, .02, .04); }
  const g = box(T, .1, .12, .03, m('#d8262e', .2), 0, .36, .175, .03); g.rotation.z = .785; box(T, .62, 1.0, .05, m('#b3202a', .85), 0, .02, -.2, .02).rotation.x = .1;
} };
const SECOND = { seed: 6, skin: '#e3a981', top: '#2456c8', pants: '#20304f', shoe: '#2a2f3d', sole: '#1a1d26', face: { iris: '#3fa06a', browC: '#4a2a18', tilt: -.35, smile: .3 }, dress(c, m) {
  const F = c.F, T = c.torso, h = m('#6b3a20', .7), sil = mat('#cfd6e4', .3, .3); hairSet(F, h, m, [[-.12, .03, -.35, .2], [.08, .05, -.3, .22]], [[-.1, .3, .04, -.2], [.08, .31, 0, -.25], [0, .29, -.14, 0]]); box(F, .5, .045, .45, sil, 0, .1, 0, .015);
  box(T, .49, .3, .29, m('#2456c8', .7), 0, -.06, 0, .05); box(T, .06, .56, .3, sil, 0, .19, .0, .01); box(T, .5, .07, .3, m('#1a2340'), 0, .06, 0, .02); for (const s of [-1, 1]) box(T, .2, .08, .28, sil, s * .28, .5, 0, .03);
  box(T, .56, .9, .04, m('#173b8f', .85), 0, .06, -.18, .02).rotation.x = .08;
  const sw = c.sword = group(c.arms[0].wr, 0, -.04, .02); box(sw, .035, .035, .2, m('#4a2a18'), 0, 0, 0, .012); box(sw, .2, .05, .04, gold(), 0, 0, .11, .015); box(sw, .06, .02, .82, mat('#e8eef8', .15, .3), 0, 0, .54, .008); ball(sw, .035, gold(), 0, 0, -.12);
} };
const KING = { seed: 8, still: .5, skin: '#e8b48f', top: '#9c1f2e', pants: '#5a1420', shoe: '#3a1018', sole: '#2a0a10', face: { iris: '#4a5a70', browC: '#e4e2dc', tilt: -.55, wide: -.1 }, dress(c, m) {
  const F = c.F, T = c.torso, w = m('#ece9e2', .8), h = m('#dedbd4', .7), rd = m('#9c1f2e', .85); hairSet(F, h, m, [], []); for (const s of [-1, 1]) box(F, .08, .34, .2, h, s * .245, -.06, .0, .035); crown(F, m, .3, 1.02, true);
  c.beard = group(F, 0, -.17, .19); box(c.beard, .42, .13, .11, h, 0, -.07, 0, .045); box(c.beard, .3, .2, .1, h, 0, -.17, .01, .045); box(c.beard, .16, .16, .08, h, 0, -.28, .01, .035); for (const s of [-1, 1]) { box(F, .15, .055, .06, h, s * .08, -.095, .225, .02).rotation.z = s * -.22; box(F, .07, .2, .16, h, s * .225, -.12, .13, .03); }
  box(T, .56, .18, .4, w, 0, .43, 0, .07); for (let i = 0; i < 9; i++) box(T, .025, .045, .02, '#2a2422', -.22 + i * .055, .4 + (i % 2) * .05, .2, .006); box(T, .54, .5, .36, rd, 0, -.12, 0, .06); box(T, .1, .7, .37, m('#e9c25a', .5), 0, .0, .0, .01); box(T, .55, .07, .37, gold(), 0, .06, 0, .02);
  box(T, .66, 1.05, .06, rd, 0, -.04, -.22, .02).rotation.x = .1; const g = box(T, .12, .12, .04, gold(), 0, .27, .2, .03); g.rotation.z = .785; ball(T, .035, m('#3b8cff', .2), 0, .27, .225);
} };
const servant = (seed, col, hairC, bald) => ({ seed, skin: seed % 2 ? '#f0c19a' : '#a86e48', top: '#f2efe8', pants: '#2a2f3a', shoe: '#1c1e26', sole: '#1c1e26', hand: '#ffffff', face: { iris: '#4a3626', browC: hairC }, dress(c, m) {
  const F = c.F, T = c.torso, h = m(hairC, .7); hairSet(F, h, m, bald ? [] : [[-.14, .03, .0, .2], [.07, .03, .0, .24]], bald ? [] : [[0, .28, 0, 0]]);
  for (const s of [-1, 1]) box(T, .17, .47, .3, m(col, .7), s * .15, .22, 0, .03); box(T, .47, .46, .05, m(col, .7), 0, .22, -.125, .02); box(T, .12, .07, .05, '#1c1e26', 0, .46, .14, .015); for (let i = 0; i < 3; i++) ball(T, .016, gold(), .08, .12 + i * .1, .152);
} });
const GUARD = { seed: 11, still: .3, skin: '#dba27a', top: '#8b2430', pants: '#4a5160', shoe: '#7d8798', sole: '#555d6c', hand: '#8d97a8', sleeve: '#98a3b5', face: { iris: '#4a3626', browC: '#3a2a20' }, dress(c, m) {
  const F = c.F, T = c.torso, st = mat('#aab5c8', .35, .25); box(F, .54, .26, .5, st, 0, .16, -.01, .1); box(F, .53, .34, .16, st, 0, -.03, -.17, .05); for (const s of [-1, 1]) box(F, .06, .3, .3, st, s * .245, -.03, .02, .025); box(F, .05, .2, .06, st, 0, .02, .235, .02); box(F, .08, .14, .3, m('#c0242f'), 0, .33, -.05, .03);
  for (const s of [-1, 1]) { const p = ball(T, .13, st, s * .3, .45, 0); p.scale.set(.14, .1, .15); } box(T, .3, .56, .02, m('#c0242f', .8), 0, .16, .145, .01); box(T, .1, .14, .02, gold(), 0, .28, .158, .02);
} };
const spear = p => { const g = group(p, 0, 0, 0); add(g, new THREE.CylinderGeometry(.022, .022, 2.3, 10), '#6b4325', 0, 1.15, 0); add(g, new THREE.ConeGeometry(.06, .26, 4), mat('#dfe6f2', .2, .3), 0, 2.4, 0); return g; };
