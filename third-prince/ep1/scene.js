// The Useless Third Prince, episode 1. Shots and acting. Times are listed in ep1/timeline.md
window.DURATION = 65;
const worker = character(WORKER), prince = character(PRINCE), first = character(FIRST), second = character(SECOND), king = character(KING), sA = character(servant(3, '#1f5a4a', '#5a3a22')), sB = character(servant(10, '#1f5a4a', '#1a1412')), guards = [character(GUARD), character({ ...GUARD, seed: 12 }), character({ ...GUARD, seed: 13 })];
king.root.scale.setScalar(1.18); first.root.scale.setScalar(1.06); second.root.scale.setScalar(1.06);
const ALL = [worker, prince, first, second, king, sA, sB, ...guards]; ALL.forEach(c => scene.add(c.root));
const spears = [-2.75, 2.75].map((x, i) => { const s = spear(hall); s.position.set(x + (i ? .33 : -.33), 0, -4.2); return s; });
const SMASH = 2.2, CROWN = 6.0, EYES = 7.35, CRACK = 41.9, SNAP = 42.9, FALL = 44.95, HIT = 46.5, BLACK = 62.45, TILT = 7;
const face3 = (x, z, tx, tz) => Math.atan2(tx - x, tz - z), D2 = Math.PI / 180;
const puffS = new Puffs(site, 130, '#d9b98c', .5), puffH = new Puffs(hall, 240, '#a8926f', .3), chunkS = new Chunks(site, 46, '#94806a'), chunkH = new Chunks(hall, 90, '#b9a88c'), chunkC = new Chunks(hall, 26, '#c9b796');
const FEAR = { hold: 1, brow: 1, tilt: 1.1, open: 1.3, pupil: .55, wide: .7 }, WOW = { hold: 1, brow: .9, tilt: .3, open: 1.25, pupil: .8 }, SMUG = { brow: .15, tilt: -.7, smile: .9, wide: .3 };
const only = g => { [site, limbo, bedroom, hall].forEach(s => { s.visible = s === g; }); ALL.forEach(c => { c.root.visible = false; }); }, show = (...c) => c.forEach(x => { x.root.visible = true; });
const HOLD = [[.35, .02, 1.0], [.35, .02, 1.0]], REST = [[0, .04, .1], [0, .04, .1]], AKIMBO = [[-.35, .55, 1.5], [-.35, .55, 1.5]], BOW = 1.0;
const L = (a, b, t) => clamp((t - a) / (b - a));

// ---------- scene 1: the site ----------
const ROCK0 = [-.15, 9.35, -3.6], ROCK1 = [0, 1.5, .1];
function rockAt(t) { const q = L(.15, SMASH, t), f = q * q; return [lerp(ROCK0[0], ROCK1[0], q), lerp(ROCK0[1], ROCK1[1], f), lerp(ROCK0[2], ROCK1[2], 1 - Math.pow(1 - q, 1.5))]; }
function siteState(t, warm) {
  siteL.h.intensity = warm ? .62 : .75; siteL.sun.color.copy(col(warm ? '#ffc27a' : '#fff0d2')); siteL.sun.intensity = warm ? 1.35 : 1.25;
  const r = rockAt(t); boulder.position.set(...r); boulder.rotation.set(t * 1.9, t * .7, t * 1.3); boulder.visible = !warm;
  chunkS.o.visible = puffS.o.visible = !warm; if (!warm) { chunkS.draw(t, { t: -.12, over: 1.0, seed: 5, p: [-.2, 8.6, -3.4], w: 2.4, v: 1.7, up: 1.2, size: .2, floor: 0 }); puffS.draw(t, [{ t: -.3, n: 60, seed: 2, p: [-.2, 8.6, -3.9], w: 1.6, out: 1.4, up: .8, fall: 1.2, over: .9, life: 1.6, size: 1.1 }, { t: -.2, n: 40, seed: 9, p: [0, 7.5, -4.2], w: 1.4, out: .8, up: -1, fall: 3, over: 1.2, life: 1.3, size: .8 }]); }
}
function actWorker(t) {
  const m = mouth(t, 'hero'), up = ss(-.2, .18, t), fear = ss(.5, 1.0, t), back = .32 * ss(.75, 1.2, t);
  pose(worker, t, { x: 0, z: .1 + back, ry: .12, dist: -back, go: .6 * pulse(.7, 1.25, t, .15), look: [.12 * Math.sin(t * 5) * (1 - fear), lerp(-.1, -.62, up)], lean: -.16 * up, arms: [[lerp(.3, 1.15, fear) + .35 * up, .3 + .25 * fear, .6 + .5 * fear], [lerp(.6, 2.35, up), .15 + .2 * fear, lerp(.8, .3, up)]], face: { ...FEAR, gy: -.75, open: lerp(1.12, 1.36, fear), mouth: Math.max(m, .35 + .3 * fear), smile: 0 } });
}

// ---------- scene 2: the bedroom ----------
function actBed(t) {
  const m = mouth(t, 'hero'), op = t < EYES ? .02 + .22 * pulse(EYES - .42, EYES - .2, t, .1) : lerp(.35, 1.28, outQ(EYES, EYES + .22, t)), up = ss(9.7, 10.5, t), look = ss(13.9, 14.3, t);
  if (up < .001) pose(prince, t, { x: 0, y: .92, z: -1.86, rx: -Math.PI / 2 + .24, hipY: .1, legs: [[0, .05, 0], [0, .05, 0]], arms: [[.1, .12, .1], [.1, .12, .1]], look: [t > EYES + .35 ? .45 * Math.sin((t - EYES - .35) * 5.2) * (1 - ss(8.9, 9.4, t)) : 0, 0], face: { hold: 1, open: op, brow: .7 * ss(EYES, EYES + .2, t), tilt: .5, pupil: .8, mouth: .2 * ss(EYES + .1, EYES + .4, t) } });
  else pose(prince, t, { x: 0, y: .92, z: lerp(-1.86, -2.0, up), rx: (1 - up) * (-Math.PI / 2 + .24), hipY: lerp(.1, .17, up), legs: [[-1.5 * up, .12, 0], [-1.5 * up, .12, 0]], lean: .1 * up, look: [lerp(.55 * Math.sin((t - 10.4) * 1.75), 0, look), lerp(-.06, .34, look) * (1 - ss(14.65, 14.8, t)) - .05 * ss(14.65, 14.8, t)],
    arms: [[lerp(.7, 1.45, look), lerp(.35, -.42, look), lerp(.3, .5, look)], [lerp(.7, 1.45, look), lerp(.35, -.42, look), lerp(.3, .5, look)]], face: { ...WOW, gy: .5 * look * (1 - ss(14.6, 14.75, t)), gx: (1 - look) * .5 * Math.sin((t - 10.4) * 2.6), brow: .8, open: lerp(1.1, 1.32, ss(14.6, 14.85, t)), mouth: Math.max(m, .14) } });
  const bow = c => ss(c, c + .5, t) * (1 - ss(9.75, 10.35, t)), bA = bow(7.95), bB = bow(8.12), sm = mouth(t, 'servant');
  pose(sA, t, { x: -1.0, z: .35, ry: face3(-1.0, .35, 0, -2.3), lean: BOW * .75 * bA, look: [0, -.1 * bA], arms: [[.45 * bA, 0, 1.6 * bA], [.1, .05, .2]], face: { smile: .7, brow: .4, mouth: sm * .9, open: lerp(1, .3, bA) } });
  pose(sB, t, { x: 1.0, z: .35, ry: face3(1.0, .35, 0, -2.3), lean: BOW * .75 * bB, look: [0, -.1 * bB], arms: [[.1, .05, .2], [.45 * bB, 0, 1.6 * bB]], face: { smile: .7, brow: .4, open: lerp(1, .3, bB) } });
}

// ---------- scenes 3 to 6: the throne room ----------
const tiltAt = t => TILT + 1.2 * ss(CRACK, CRACK + .15, t) + 5 * ss(FALL - .3, HIT, t) * (t > FALL - .3);
function chandAt(t) {                                                    // [y, tilt]: hangs, one chain snaps, then falls
  const sway = .02 * Math.sin(t * 1.3); if (t < SNAP) return [CHY, sway + .07 * Math.sin((t - CRACK) * 21) * Math.exp(-(t - CRACK) * 5) * (t > CRACK)];
  const d = t - SNAP, h = .3 * (1 - Math.exp(-d * 9) * Math.cos(d * 22)), a = .34 * (1 - Math.exp(-d * 5) * Math.cos(d * 9)); if (t < FALL) return [CHY - h, a];
  const q = L(FALL, HIT, t); return [lerp(CHY - .3, .3, q * q), lerp(.34, .1, q)];
}
function hallState(t) {
  const tl = tiltAt(t) * D2, c = chandAt(t), broke = t >= HIT, sh = ss(CRACK, CRACK + .4, t); badCol.rotation.z = tl; badCol.position.x = COLX;
  cracksC.forEach((k, i) => { k.scale.setScalar(.75 + .12 * i + .55 * sh); k.material.opacity = .75 + .25 * sh; }); cracksT.forEach((k, i) => { k.scale.setScalar(i ? .55 + .7 * sh : .8 + .5 * sh); });
  chand.visible = !broke; chand.position.set(CHX, c[0], CHZ); chand.rotation.set(c[1] * .5, t * .02, c[1]); chand.userData.f.forEach((f, i) => { f.scale.y = .1 * (1 + .25 * Math.sin(t * 13 + i * 2)) * (t > FALL + .5 ? .01 : 1); });
  const top = t < FALL ? 8.75 : 8.75; const bot = t < FALL ? c[0] + 1.7 : Math.min(8.3, c[0] + 1.7 + 1.2); chain.visible = !broke; chain.scale.y = Math.max(.05, top - bot); chain.position.y = (top + bot) / 2; if (t > FALL) { chain.position.y = c[0] + 2.2; chain.scale.y = 1; }
  hallL.ch.intensity = broke ? 0 : .6 * (1 + .06 * Math.sin(t * 11)); hallL.ch.position.y = c[0] - .2;
  chunkH.o.visible = broke; if (broke) chunkH.draw(HIT + (t < 47.5 ? (t - HIT) * .4 : .4 + (t - 47.5) * 1.2), { t: HIT, seed: 3, p: [CHX, .5, CHZ], w: 2.4, v: 2.1, up: 3.0, size: .34, floor: 0 });
  chunkC.draw(t, { t: CRACK, over: 3.2, seed: 21, p: [1.6, 8.6, -5.0], w: 4.6, v: .4, up: .0, size: .13, floor: 0 }); chunkC.o.visible = t > CRACK;
  puffH.draw(t, [{ t: CRACK, n: 60, over: 3.4, seed: 1, p: [1.4, 8.7, -5.0], w: 3, out: .3, up: -1.4, fall: 1.1, life: 2.2, size: .9 }, { t: CRACK, n: 24, seed: 90, p: [3.2, 4.2, -4.8], w: .3, out: 1.0, up: .6, fall: .8, life: 1.3, size: .7 }, { t: HIT, n: 110, over: .5, seed: 31, p: [0, .2, CHZ], w: 1.6, out: 3.4, up: 2.4, life: 4.2, size: 2.0 }, { t: HIT + .6, n: 40, over: 3, seed: 57, p: [0, .1, CHZ], w: 2.4, out: 1.6, up: 1.6, life: 4.5, size: 1.5 }]); puffH.o.visible = t > CRACK;
  motes.position.set(Math.sin(t * .3) * .2, (t * .06) % .4, 0);
}
const HB = [[-2.0, -8.35], [2.0, -8.35]], G0 = [.95, -5.35], SAFE = [-1.75, -2.75];
const runP = t => { const q = L(44.2, 45.2, t), r = L(45.3, 46.45, t), e = r * r * (3 - 2 * r); return r <= 0 ? { x: lerp(0, .72, q), z: lerp(-2.2, -4.75, q), d: 2.65 * q } : { x: lerp(.72, SAFE[0], e), z: lerp(-4.75, SAFE[1], e), d: 2.65 + 3.2 * e }; };
function actHall(t) {
  const m = mouth(t, 'hero'), km = mouth(t, 'king'), fm = mouth(t, 'prince1');
  // the third prince
  if (t < 44.2) {
    const w = 5.2 * (.8 * L(16.2, 21, t) + .2 * ss(16.2, 21, t)), dn = pulse(21.15, 22.1, t, .22), sad = ss(29.5, 30.5, t) * (1 - ss(32.6, 33.2, t)), up = ss(32.6, 33.3, t) * (1 - ss(38.4, 38.8, t)), sm = ss(38.8, 39.4, t) * (1 - ss(CRACK, CRACK + .1, t)), al = ss(CRACK, CRACK + .12, t);
    pose(prince, t, { x: 0, z: 3.0 - w, ry: Math.PI, dist: w, go: 1 - ss(20.5, 21, t), look: [lerp(t < 21 ? .5 * Math.sin((t - 16) * 1.5) : 0, -.55, Math.max(up * .8, al)), .55 * dn + .3 * sad - .5 * up - .5 * al], arms: [[.35 * dn, .28 * dn + .03, .5 * dn], [.35 * dn + 1.35 * sm, .28 * dn + .03, .5 * dn + 1.9 * sm]], tiltHead: .05 * sm,
      face: t > 42.95 ? { ...FEAR, tilt: -.3, brow: .5, mouth: Math.max(m, .3), gy: -.4 } : al > .5 ? { ...WOW, gy: -.6, mouth: .2 } : sm > .5 ? { hold: 1, brow: .25, tilt: -.5, open: .82, smile: 1.1, wide: .3, mouth: m * .5, gx: -.35 } : up > .5 ? { hold: 1, brow: .5, tilt: -.2, open: 1.12, gy: -.5, gx: -.3 } : { brow: .3 + .3 * sad, tilt: .9, open: 1 - .15 * sad, smile: -.5, gy: .5 * dn + .4 * sad, mouth: 0 } });
  } else if (t < 46.9) {
    const r = runP(t), g = t > 45.3; pose(prince, t, { x: r.x, z: r.z, ry: g ? lerp(face3(.72, -4.75, G0[0], G0[1]), face3(.72, -4.75, ...SAFE) , ss(45.3, 45.6, t)) : face3(0, -2.2, .72, -4.75), dist: r.d, step: .6, run: 1 - ss(46.3, 46.6, t), go: 1 - ss(46.3, 46.6, t), lean: .1, look: [g ? -.5 : 0, -.05], arms: g ? [[0, .1, .4], [-1.0, .3, .1]] : [[0, 0, 0], [lerp(0, 1.5, ss(44.85, 45.15, t)), 0, 0]], face: { ...FEAR, tilt: -.5, brow: .4, mouth: Math.max(m, .4) } });
  } else {
    const st = ss(47.9, 48.8, t), a = ss(59.2, 59.7, t), up = pulse(51.3, 53.0, t, .5); pose(prince, t, { x: SAFE[0], z: SAFE[1], ry: lerp(face3(...SAFE, 0, CHZ), face3(...SAFE, 0, -9), st), crouch: 1 - st, lean: .3 * (1 - st), look: [.25 * up, -.45 * up], arms: a > .02 ? [[-.35 * a, .55 * a, 1.5 * a], [-.35 * a, .55 * a, 1.5 * a]] : [[.5 * (1 - st), .1, .6 * (1 - st)], [.5 * (1 - st), .1, .6 * (1 - st)]],
      face: t < 48.9 ? { ...FEAR, brow: .6, mouth: .2 } : a > .1 ? { hold: 1, brow: .3, tilt: -.55, smile: 1.3, wide: .5, open: .95, mouth: m * .7 } : { brow: .4, tilt: .2, open: 1.08, gy: -.4 * up, smile: .3 * ss(53, 54, t) } });
  }
  // brothers
  const jump = ss(SNAP + .5, SNAP + .95, t), lg = pulse(30.3, 31.7, t, .15) + .55 * pulse(26.2, 27.4, t, .2), hu = Math.abs(Math.sin(t * 15)) * lg, tp = ss(48.4, 49.2, t), look1 = t > CRACK ? lerp(-.55 * (1 - ss(46.2, 46.8, t)), 0, tp) : -.02;
  [first, second].forEach((c, i) => { const s = i ? 1 : -1, [x, z] = HB[i], tx = t < 47 ? 0 : SAFE[0], tz = t < 47 ? -2.2 : SAFE[1]; pose(c, t, { x: x + s * .75 * jump, y: DAIS, z: z - .5 * jump, ry: face3(x + s * .75 * jump, z, tx, tz), dist: .9 * jump, go: pulse(SNAP + .45, SNAP + 1, t, .15), lean: -.12 * lg - .1 * pulse(SNAP, HIT + .6, t, .3), look: [0, look1 + .05 * hu], arms: t > SNAP && t < 47.6 ? [[2.0, .3, 1.4], [2.0, .3, 1.4]] : i ? [[.12, .22, .15], AKIMBO[1]] : AKIMBO,
    face: t > CRACK && t < 48.6 ? { ...FEAR, mouth: .7 } : t >= 48.6 ? { ...WOW, mouth: .25 } : { ...SMUG, mouth: Math.max(i ? 0 : fm, .75 * hu), open: lg > .4 ? .25 : .85 } }); });
  // king: on the throne until scene 6
  const rise = ss(54.6, 55.5, t), wk = 1.1 * ss(54.9, 55.9, t), kt = ss(48.7, 49.6, t), ku = ss(42.05, 42.4, t) * (1 - ss(46.6, 47.1, t));
  if (rise < .01) pose(king, t, { x: 0, y: DAIS + .3, z: -10.05, ry: lerp(0, .0, kt), sit: 1, hipY: .42, lean: lerp(.03, -.2, ku), look: [lerp(0, face3(0, -10, ...SAFE) , kt), lerp(.02, -.55, ku) + .06 * kt], arms: t > SNAP && t < 47.2 ? [[1.7, .35, 1.3], [1.7, .35, 1.3]] : [[.75, .3, .75], [lerp(.75, 1.25, pulse(22.4, 27.6, t, .4) * (.7 + .3 * Math.sin(t * 3))), .25, .6]], face: ku > .3 ? { ...FEAR, mouth: .6, gy: -.5 } : kt > .1 ? { hold: 1, brow: .9, tilt: .1, open: 1.2, mouth: Math.max(km * .7, .1) } : { mouth: km * .8, tilt: -.6, open: .85, smile: -.4 } });
  else pose(king, t, { x: 0, y: DAIS, z: lerp(-9.75, -8.75, ss(54.9, 55.9, t)), ry: lerp(0, face3(0, -8.75, ...SAFE), rise), hipY: lerp(.72, .47, rise), dist: wk, go: pulse(54.9, 55.9, t, .2), look: [0, .08], arms: [[.1, .1, .2], [lerp(.1, 1.45, ss(56.2, 56.7, t)), .05, .15]], face: { mouth: km * .8, tilt: -.25, brow: .2, open: 1 } });
  // guards: the first one is the man he saves
  const gv = guards[0], pull = L(45.3, 46.45, t), e = pull * pull * (3 - 2 * pull), up2 = ss(CRACK + .3, CRACK + .6, t); pose(gv, t, { x: lerp(G0[0], SAFE[0] + .75, e), z: lerp(G0[1], SAFE[1] - .5, e), ry: lerp(Math.PI * .0 + .1, face3(...G0, ...SAFE), ss(45.25, 45.5, t)) + 2.2 * ss(48.6, 49.4, t) * 0, dist: 3.4 * e, step: .55, run: pulse(45.3, 46.45, t, .15) * .8, go: pulse(45.3, 46.45, t, .15), crouch: ss(46.3, 46.6, t) * (1 - ss(48.4, 49.2, t)), look: [lerp(0, 0, up2), -.5 * up2 * (1 - e)], arms: t > 45.25 && t < 47.5 ? [[1.3, .1, .2], [.4, .4, .6]] : REST, face: t > CRACK ? { ...FEAR, mouth: .5 } : {} });
  guards.slice(1).forEach((g, i) => { const s = i ? 1 : -1; pose(g, t, { x: s * 2.75, z: -4.2 + (i ? 0 : 0) - 0, ry: t > 48.6 ? face3(s * 2.75, -4.2, ...SAFE) : -s * Math.PI / 2, look: [0, t > CRACK && t < 46.6 ? -.5 : 0], arms: [[i ? 1.1 : .05, .1, i ? .7 : .1], [i ? .05 : 1.1, .1, i ? .1 : .7]], face: t > CRACK ? { ...WOW, mouth: .3 } : {} }); });
}

// ---------- scene 4: the life before ----------
function actMemory(t, n) {
  worker.hat.visible = true;
  if (n === 0) pose(worker, t, { x: 1.6, z: 1.18, ry: 0, lean: .42, look: [.25 * Math.sin(t * 3), .15], arms: [[1.0, .12, .3], [1.05 + .1 * Math.sin(t * 9), -.05, .5]], face: { gy: .6, brow: -.1, tilt: -.3, smile: .3 } });
  if (n === 1) pose(worker, t, { x: 3.2, z: -1.95, ry: 0, lean: .34, look: [.3 * Math.sin(t * 4), .2], arms: [[1.15, .3, .1], [1.15, lerp(.1, .75, L(36.2, 36.9, t)), .05]], face: { gy: .4, tilt: -.3 } });
  if (n === 2) pose(worker, t, { x: -1.5, z: 3.25, ry: Math.PI, hipY: .33, legs: [[-1.5, 1.55, 0], [.12, 1.42, .5]], lean: .2, look: [.15, .2], arms: [[1.1, .15, .3], [1.45 + .25 * Math.sin(t * 16), .0, .5]], face: { gy: .4, tilt: -.4 } });
  if (n === 3) pose(worker, t, { x: .1, z: 2.0, ry: .2, look: [.2, -.12], arms: [[-.35, .55, 1.5], [2.3 + .15 * Math.sin(t * 7), .25, .3]], face: { smile: 1.2, wide: .5, brow: .3, mouth: .25 } });
}

// ---------- shots ----------
const BGC = { site: col('#9ed6ff'), limbo: col('#040305'), bed: col('#c9a878'), hall: col('#a48c66') }, FOG = { site: null, limbo: null, bed: null, hall: new THREE.Fog(col('#cdb58a'), 16, 46) };
const set = (g, k) => { only(g); scene.background = BGC[k]; scene.fog = FOG[k]; };
const shake = (t, t0, a) => t < t0 ? 0 : a * Math.exp(-(t - t0) * 4.5);          // only ever used for an impact
const orbit = (cx, cz, r, a, y) => [cx + Math.sin(a) * r, y, cz + Math.cos(a) * r];
function world(t) {
  if (t < SMASH) {
    set(site, 'site'); show(worker); siteState(t); actWorker(t); planTable.visible = false;
    if (t < .95) { const p = L(0, .95, t); cam(t, [lerp(.95, .8, p), .34, lerp(2.0, 1.85, p)], [lerp(.02, .05, p), lerp(2.15, 1.95, p), -1.2], 74, { roll: lerp(-.05, -.02, p) }); return {}; }
    if (t < 1.6) { const p = Math.pow(L(.95, 1.6, t), 1.6), k = ss(.95, 1.6, t); cam(t, [lerp(.2, .1, p), lerp(1.45, 1.5, p), lerp(2.0, 1.18, p)], [.02, 1.2, .42], lerp(50, 44, p)); siteL.sun.intensity = lerp(1.25, .25, k); siteL.h.intensity = lerp(.75, .42, k); return {}; }
    { show(); worker.root.visible = false; cam(t, [.1, 1.25, .95], [0, 5.2, -1.4], 66, { roll: .04 }); return {}; }
  }
  if (t < EYES - .45) {
    set(limbo, 'limbo'); const r = L(2.75, 4.6, t), e = 1 - Math.pow(1 - r, 2.4), sw = ss(CROWN - .22, CROWN - .12, t), dy = t < CROWN ? 2.6 * (1 - Math.pow(L(CROWN - .42, CROWN, t), 2)) : .16 * Math.abs(Math.sin((t - CROWN) * 13)) * Math.exp(-(t - CROWN) * 6);
    hatL.visible = sw < .5; hatL.position.set(lerp(-1.75, 0, e), .03 + .26 * Math.abs(Math.sin(e * 9)) * (1 - e), lerp(.9, 0, e)); hatL.rotation.set(0, (1 - e) * 5, (1 - e) * 5.5 + .1 * Math.sin(t * 9) * Math.exp(-(t - 4) * 2) * (t > 4)); crownL.visible = t > CROWN - .42; crownL.position.y = dy; crownL.rotation.y = 1.6 + (t - CROWN) * .9;
    const li = ss(2.55, 2.9, t), gd = ss(CROWN - .3, CROWN, t); limL.intensity = li * (2.6 + 2.2 * gd); limH.intensity = .22 * li + .2 * gd; limL.color.copy(col(gd > .5 ? '#ffdf9a' : '#f4f0e6')); limBeam.material.uniforms.k.value = (.25 + .5 * gd) * li;
    const p = ss(2.6, 6.9, t); cam(t, [lerp(.7, -.35, p), lerp(1.15, .95, p), lerp(3.6, 2.7, p)], [0, .42, 0], 46); return { fade: 1 - li, flash: .25 * pulse(CROWN, CROWN + .22, t, .05) + ss(EYES - .62, EYES - .45, t), bloom: .7 };
  }
  if (t < 16.45) {
    set(bedroom, 'bed'); actBed(t); show(prince, sA, sB);
    if (t < 8.3) { const p = ss(EYES - .5, 8.3, t); sA.root.visible = sB.root.visible = false; cam(t, [lerp(.04, .0, p), lerp(2.02, 1.96, p), lerp(-1.98, -2.02, p)], [0, 1.12, -2.62], 38); return { flash: 1 - ss(EYES - .45, EYES - .1, t), bloom: .6 }; }
    if (t < 10.35) { const p = outQ(8.3, 9.5, t), q = L(8.3, 10.4, t); cam(t, [lerp(0, .0, p), lerp(1.9, 2.75, p) - .1 * q, lerp(-1.7, 4.9, p) + .2 * q], [0, lerp(1.1, 1.35, p), -2.4], lerp(44, 56, p)); return {}; }
    if (t < 14.0) { const a = lerp(-.75, .85, ss(10.0, 14.4, t)), r = lerp(3.0, 2.45, ss(10.3, 14, t)); sA.root.visible = sB.root.visible = false; const c = orbit(0, -1.95, r, a, 1.75); cam(t, c, [0, 1.42, -1.95], 46); return {}; }
    if (t < 14.62) { sA.root.visible = sB.root.visible = false; cam(t, [.0, 2.02, -2.28], [0, 1.42, -1.55], 70); prince.head.visible = false; return { after: () => { prince.head.visible = true; } }; }
    { const p = outQ(14.62, 14.95, t), q = L(14.9, 16.5, t); sA.root.visible = sB.root.visible = false; cam(t, [lerp(.3, .1, p), 1.62, lerp(-.3, -.72, p) - .08 * q], [0, 1.55, -1.9], 44); return {}; }
  }
  if (t >= 35.35 && t < 38.7) {
    set(site, 'site'); const n = Math.min(3, Math.floor((t - 35.35) / .8375)), u = (t - 35.35 - n * .8375) / .8375; siteState(99, true); tapeM.position.y = -9; show(worker); actMemory(t, n); planTable.visible = n === 0;
    if (n === 0) cam(t, [lerp(2.5, 2.3, u), 1.75, lerp(2.95, 2.8, u)], [1.5, .95, 1.6], 46);
    if (n === 1) { tapeM.position.set(3.2 + .12 * u, .72, -1.5); tapeM.scale.x = .55 + .5 * ss(.05, .75, u); cam(t, [lerp(2.5, 2.7, u), 1.15, lerp(.75, .6, u)], [3.25, .86, -1.8], 50); };
    if (n === 2) cam(t, [lerp(-3.0, -2.8, u), .8, lerp(1.2, 1.35, u)], [-1.45, .72, 2.85], 50);
    if (n === 3) cam(t, [lerp(.7, .55, u), .55, lerp(4.0, 3.75, u)], [.25, 2.1, -1.5], 62);
    planTable.visible = n === 0; return { flash: .8 * (1 - ss(0, .14, u)) + (n === 3 ? ss(.88, 1, u) * .8 : 0), bloom: .7, sepia: .28 };
  }
  set(hall, 'hall'); hallState(t); actHall(t); show(prince, first, second, king, ...guards);
  const hide = (...c) => c.forEach(x => { x.root.visible = false; });
  if (t < 18.78) { const p = ss(16.4, 19.4, t); cam(t, [0, lerp(2.5, 2.05, p), lerp(8.6, 6.0, p)], [0, lerp(3.0, 2.5, p), -10], 54); return { flash: .7 * (1 - ss(16.45, 16.8, t)) }; }
  if (t < 19.95) { const p = ss(18.7, 20.1, t); hide(prince, guards[0]); cam(t, [lerp(-1.35, -1.6, p), lerp(.75, .95, p), lerp(-6.1, -6.3, p)], [-2.02, lerp(1.35, 1.6, p), -8.35], 46); return {}; }
  if (t < 21.2) { const p = ss(19.9, 21.4, t); hide(prince, guards[0]); cam(t, [lerp(1.2, 1.45, p), lerp(.75, .95, p), lerp(-6.1, -6.3, p)], [1.86, lerp(1.35, 1.6, p), -8.35], 52); return {}; }
  if (t < 22.1) { const p = L(21.2, 22.1, t); hide(...guards); cam(t, [.12, lerp(1.35, 1.2, p), -4.05], [0, lerp(1.1, .78, p), -2.2], 48); return {}; }
  if (t < 25.6) { const p = ss(21.9, 26, t); hide(prince, guards[0]); cam(t, [0, lerp(1.25, 1.75, p), lerp(-4.6, -7.9, p)], [0, lerp(2.15, 2.12, p), -10.1], 46); return {}; }
  if (t < 26.95) { const p = L(25.6, 26.95, t); hide(...guards); cam(t, [lerp(.16, .1, p), 1.36, lerp(-3.55, -3.4, p)], [0, 1.24, -2.2], 42); return {}; }
  if (t < 28.85) { const p = ss(26.9, 29, t); hide(prince, guards[0]); cam(t, [lerp(.4, .3, p), 1.66, lerp(-8.05, -8.4, p)], [0, 1.92, -10.1], 40); return {}; }
  if (t < 30.35) { const p = ss(28.8, 30.5, t); hide(prince, guards[0]); cam(t, [lerp(-1.5, -1.62, p), 1.72, lerp(-6.95, -7.15, p)], [-2.02, 1.78, -8.35], 42); return {}; }
  if (t < 31.7) { const p = L(30.35, 31.7, t); hide(prince, guards[0]); if (t < 31.05) cam(t, [1.5, 1.62, -6.75], [2.02, 1.66, -8.35], 44); else cam(t, [-1.45, 1.55, -6.5], [-2.02, 1.62, -8.35], 44); return {}; }
  if (t < 33.3) { const p = ss(31.7, 33.5, t); hide(...guards); cam(t, [lerp(.1, .16, p), 1.22, lerp(-3.75, -3.5, p)], [0, lerp(.98, 1.12, p), -2.2], 44); return {}; }
  if (t < 35.35) { const p = ss(33.3, 35.5, t); hide(prince, ...guards); cam(t, [.1, 1.4, -2.0], [lerp(.4, 3.1, p), lerp(8.0, 4.9, p), lerp(-5.6, -5.4, p)], 58); return {}; }
  if (t < 40.1) { const p = ss(38.6, 40.6, t); hide(...guards, first, second, king); cam(t, [lerp(-.55, -.32, p), 1.3, lerp(-3.7, -3.3, p)], [.02, 1.24, -2.2], 40); return { flash: .8 * (1 - ss(38.7, 38.95, t)) }; }
  if (t < CRACK) { const p = L(40.1, CRACK, t); hide(prince, ...guards); cam(t, [.1, 1.45, lerp(1.6, 1.3, p)], [2.05, 5.0, -5.6], 64); return { ar: ss(40.1, 40.3, t) }; }
  if (t < 42.35) { hide(prince, ...guards); const s = shake(t, CRACK, .06); cam(t, [2.2, 3.4, -2.9], [3.35, 3.7 + s * Math.sin(t * 90), -5.2], 48); return {}; }
  if (t < 42.9) { const s = shake(t, CRACK, .03); hide(prince, guards[0]); cam(t, [.25, 1.55, -8.7 + s], [0, 1.95 + s * Math.sin(t * 80), -10.05], 42); return {}; }
  if (t < 43.55) { const p = outQ(42.9, 43.2, t), s = shake(t, SNAP, .05); hide(prince, ...guards); cam(t, [-.3, 1.3, -3.2], [0, lerp(3.2, 5.2, p) + s * Math.sin(t * 85), CHZ], 58, { roll: .04 }); return {}; }
  if (t < 44.2) { const p = outQ(43.55, 43.75, t); hide(...guards); cam(t, [lerp(.4, .2, p), 1.28, lerp(-3.9, -3.35, p)], [0, 1.24, -2.2], 46); return {}; }
  if (t < 45.4) { const r = runP(t), p = L(44.25, 45.4, t); cam(t, [lerp(-1.9, -1.55, p), lerp(1.2, 1.0, p), r.z + lerp(1.4, 1.7, p)], [r.x + .15, lerp(1.0, 1.15, p), r.z - .5], 56); return {}; }
  if (t > 46.12 && t < 47.7) { const s = shake(t, HIT, .16), p = ss(46.12, 47.7, t); hide(prince, guards[0]); cam(t, [lerp(.55, .4, p), lerp(.62, .85, p), lerp(-1.9, -1.55, p)], [s * Math.sin(t * 61), lerp(1.9, 1.35, ss(46.12, HIT, t)) + s * Math.sin(t * 77), -7], 58); return { flash: .3 * pulse(HIT, HIT + .16, t, .03) }; }
  if (t < 47.6) { const s = shake(t, HIT, .13), p = ss(45.4, 47.6, t); cam(t, [lerp(-3.3, -2.9, p), lerp(.62, .8, p), lerp(1.3, .9, p)], [lerp(-.35, -.45, p) + s * Math.sin(t * 61), lerp(1.75, 1.05, ss(45.6, HIT, t)) + s * Math.sin(t * 77), -4.8], 58); return { flash: .3 * pulse(HIT, HIT + .16, t, .03) }; }
  if (t < 48.95) { const p = L(47.6, 48.95, t); cam(t, [lerp(1.6, 1.3, p), 2.6, lerp(1.8, 1.5, p)], [-.55, .9, -5.4], 56); return {}; }
  if (t < 51.45) { const p = ss(48.9, 51.6, t); hide(...guards); cam(t, [lerp(-.75, -.55, p), 1.72, lerp(-8.15, -8.6, p)], [0, 2.0, -10.0], 40); return {}; }
  if (t < 53.3) { const a = lerp(2.5, 1.55, ss(51.2, 53.6, t)), c = orbit(SAFE[0], SAFE[1], 1.7, a, 1.15); hide(guards[0]); cam(t, c, [SAFE[0], 1.32, SAFE[1]], 48); return {}; }
  if (t < 54.75) { const p = L(53.3, 54.75, t); cam(t, [lerp(-2.7, -2.55, p), 1.75, lerp(-1.0, -1.25, p)], [.1, 1.35, -7.6], 54); return {}; }
  if (t < 57.7) { const p = ss(54.6, 57.9, t); hide(guards[0]); cam(t, [lerp(-.75, -.62, p), lerp(.95, 1.1, p), lerp(-5.9, -6.45, p)], [0, lerp(1.7, 1.86, p), -8.95], 47); return {}; }
  if (t < 59.45) { const p = L(57.7, 59.45, t); hide(guards[0]); cam(t, [lerp(1.05, .95, p), 2.15, lerp(-10.2, -10.0, p)], [lerp(-.75, -.8, p), 1.25, -4.4], 46); return {}; }
  { const p = ss(59.4, 62.4, t); hide(...guards, first, second, king); const f = face3(...SAFE, 0, -9); cam(t, [SAFE[0] + Math.sin(f - .28) * lerp(1.75, 1.2, p), lerp(1.12, 1.24, p), SAFE[1] + Math.cos(f - .28) * lerp(1.75, 1.2, p)], [SAFE[0], lerp(1.18, 1.27, p), SAFE[1]], 44); return {}; }
}

// ---------- his engineer's eye: drawn from the real geometry, so the angle shown is the angle built ----------
const pv = new THREE.Vector3(), scr2 = (x, y, z) => { pv.set(x, y, z).project(camera); return [(pv.x + 1) * W / 2, (1 - pv.y) * H / 2]; };
function engineer(a, t) {
  if (!a) return; const T = TILT * D2, base = scr2(COLX, .4, -5.2), top = scr2(COLX - Math.sin(T) * 7.3, 7.3 * Math.cos(T), -5.2), plumb = scr2(COLX, 7.3, -5.2), ch = scr2(CHX, CHY + 2, CHZ), roof = scr2(COLX - Math.sin(T) * 7.6, 8.4, -5.2);
  const ln = (p, q, c, w, d, k = 1) => { out.setLineDash(d || []); out.strokeStyle = c; out.lineWidth = w; out.beginPath(); out.moveTo(...p); out.lineTo(lerp(p[0], q[0], k), lerp(p[1], q[1], k)); out.stroke(); };
  out.save(); out.globalAlpha = a; out.lineCap = 'round'; out.shadowColor = '#0af'; out.shadowBlur = 16; const k = ss(40.12, 40.5, t);
  ln(base, plumb, '#ffffff', 7, [22, 18], k); ln(base, top, '#ff4a34', 11, null, k); ln(roof, ch, '#4be3ff', 8, [26, 16], ss(40.4, 40.75, t)); out.setLineDash([]); out.strokeStyle = '#4be3ff'; out.lineWidth = 8; out.beginPath(); out.ellipse(ch[0], ch[1] + 70, 150, 120, 0, 0, 6.283 * ss(40.55, 40.9, t)); out.stroke(); out.restore();
  big(TILT + '° TILT', clamp(plumb[0] - 40, 260, 800), 660, 110, { fill: '#ff6a55', alpha: a * ss(40.32, 40.42, t), max: 420 }); big('OVERLOADED', 330, 420, 84, { fill: '#4be3ff', alpha: a * ss(40.75, 40.85, t), max: 440 });
}
window.render = t => {
  if (t < SMASH || (t >= 2.55 && t < BLACK)) {
    const fx = world(t); renderer.toneMappingExposure = 1.02; film(t, { bloom: .32, vg: t > 2.5 && t < 7 ? 1 : .42, ...fx }); if (fx.after) fx.after();
    if (fx.sepia) { out.save(); out.globalCompositeOperation = 'soft-light'; out.globalAlpha = fx.sepia; out.fillStyle = '#ffb45a'; out.fillRect(0, 0, W, H); out.restore(); }
    engineer(fx.ar, t); captions(t); return;
  }
  out.globalAlpha = 1; out.globalCompositeOperation = 'source-over'; out.filter = 'none'; out.fillStyle = '#000'; out.fillRect(0, 0, W, H);
  if (t < 3) { captions(t); return; } const p = .5 + .5 * Math.sin(t * 5);
  big('WHAT SHOULD I', W / 2, 390, 120, { alpha: ss(62.5, 62.58, t) }); big('BUILD FIRST?', W / 2, 530, 150, { alpha: ss(62.6, 62.68, t) });
  voteCard(100, 680, 880, 230, '#4be3ff', 'A', ['AN UNBREAKABLE', 'CASTLE'], ss(62.85, 62.95, t), p > .5); voteCard(100, 945, 880, 230, '#ffb52e', 'B', ['AN ENTIRELY', 'NEW CITY'], ss(63.1, 63.2, t), p <= .5);
  if (t > 63.4) big('COMMENT A OR B', W / 2, H * .67 + 14, 100, { alpha: ss(63.4, 63.5, t) });
};
