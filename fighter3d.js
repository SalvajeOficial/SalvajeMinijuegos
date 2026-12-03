// Salvaje Fighter 3D: figuras de vinilo con sombreado tipo cómic, bar del local, cámara de lucha.
import * as THREE from './lib/three.module.js';

const S = 34;            // px lógicos del juego -> unidades del mundo
const FGY = 410;         // suelo lógico del juego 2D
const wx = x => (x - 180) / S;

/* ---------- materiales ---------- */
const grad = (() => { const d = new Uint8Array([70, 70, 70, 255, 160, 160, 160, 255, 255, 255, 255, 255]); const t = new THREE.DataTexture(d, 3, 1); t.minFilter = t.magFilter = THREE.NearestFilter; t.needsUpdate = true; return t; })();
const OUT = new THREE.MeshBasicMaterial({ color: 0x0d0a09, side: THREE.BackSide });
const matCache = {};
function toon(c, o = {}) { const k = c + JSON.stringify(o); if (!o.own && matCache[k]) return matCache[k]; const m = new THREE.MeshToonMaterial(Object.assign({ color: new THREE.Color(c), gradientMap: grad }, o.p || {})); if (!o.own) matCache[k] = m; return m; }
function canvasTex(w, h, draw, rep) { const c = document.createElement('canvas'); c.width = w; c.height = h; draw(c.getContext('2d'), w, h); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; if (rep) { t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(rep[0], rep[1]); } t.anisotropy = 4; return t; }

/* malla con contorno (casco invertido) */
function part(geo, mat, out = 0.045, shadow = true) {
  const g = new THREE.Group(); const m = new THREE.Mesh(geo, mat); m.castShadow = shadow; g.add(m);
  if (out > 0) { const o = new THREE.Mesh(geo, OUT); o.scale.setScalar(1 + out); g.add(o); }
  g.userData.mesh = m; return g;
}
const cap = (r, l) => new THREE.CapsuleGeometry(r, l, 6, 14);
const sph = (r, w = 18, h = 14) => new THREE.SphereGeometry(r, w, h);
const box = (x, y, z) => new THREE.BoxGeometry(x, y, z);

/* ---------- miembros ---------- */
const MB = {
  nico: { skin: '#f2c6a4', hair: '#b06b35', beard: '#9a5a2e', bt: 'full', hs: 'rizos', shirt: '#e6e0c8', inner: '#fbfaf5', sleeve: 'short', pants: '#1b1b1b', shoes: '#2b2b2b', eye: '#3d6aa8', it: 'gtr' },
  adri: { skin: '#ecbc98', hair: '#3a2a1f', beard: '#3a2a1f', bt: 'soft', hs: 'lado', shirt: '#9db497', sleeve: 'long', pants: '#2d3340', shoes: '#1a1a1a', it: 'sax', sleepy: 1 },
  david: { skin: '#e8b08a', hair: '#22170f', beard: '#22170f', bt: 'stub', hs: 'corto', shirt: '#242424', sleeve: 'short', pants: '#2f3f5a', shoes: '#111', logo: 1, it: 'drum', wide: 1 },
  jorge: { skin: '#f0c2a0', hair: '#2a1c14', beard: '#22160f', bt: 'full', hs: 'tupe', shirt: '#2c2c2c', inner: '#0e0e0e', sleeve: 'long', pants: '#262626', shoes: '#6b4a33', stripes: 1, it: 'bass', wide: 1, thick: 1 },
  richard: { skin: '#efc4a2', hair: '#4e3424', hs: 'melena', shirt: '#b3262b', inner: '#ffffff', sleeve: 'short', pants: '#1e1e1e', shoes: '#1a1a1a', rstripes: 1, it: 'mic' },
  miguel: { skin: '#ecbc98', hair: '#151312', beard: '#1d1a18', bt: 'goatee', hs: 'pincho', shirt: '#ebe0bb', sleeve: 'short', pants: '#4a4038', shoes: '#6f6c4a', pattern: 1, it: 'strat', earring: 1, thick: 1 }
};
const patTex = () => canvasTex(128, 128, (g) => { g.fillStyle = '#ebe0bb'; g.fillRect(0, 0, 128, 128); for (let y = 0; y < 128; y += 32) for (let x = 0; x < 128; x += 32) { const o = (y / 32) % 2 ? 16 : 0; g.fillStyle = '#8c7b3a'; g.beginPath(); g.moveTo(x + o + 8, y + 4); g.lineTo(x + o + 14, y + 12); g.lineTo(x + o + 8, y + 20); g.lineTo(x + o + 2, y + 12); g.fill(); g.fillStyle = '#b65a3a'; g.fillRect(x + o + 20, y + 22, 5, 5); } }, [2, 2]);

function buildHair(d, head) {
  const H = toon(d.hair), add = (geo, p, r, s, out = .05) => { const m = part(geo, H, out); m.position.set(...p); if (r) m.rotation.set(...r); if (s) m.scale.set(...s); head.add(m); return m; };
  if (d.hs === 'rizos') {
    add(sph(.5), [0, .3, -.1], null, [1.08, .66, 1.05]);
    for (let i = 0; i < 34; i++) { const a = i * 2.39996, yy = .22 + (i % 7) * .06, rr = .46 + (i % 3) * .05; const x = Math.cos(a) * rr, z = Math.sin(a) * rr - .1; if (z > .18 && yy < .4) continue; add(sph(.15 + (i % 4) * .02, 10, 8), [x, yy + .1, z], null, null, .06); }
    for (const s of [-1, 1]) for (let k = 0; k < 4; k++) add(sph(.15, 10, 8), [s * .5, -.05 - k * .09, -.05 + k * .02], null, null, .06);
  } else if (d.hs === 'lado') {
    add(sph(.5), [0, .32, -.08], null, [1.04, .6, 1.02]);
    add(cap(.14, .5), [.08, .42, .26], [0, 0, 1.25], [1, 1, .9]);
    add(sph(.22, 12, 10), [.3, .38, .2], null, [1.2, .9, 1]);
  } else if (d.hs === 'corto') {
    add(sph(.49), [0, .3, -.06], null, [1.03, .55, 1.02], .04);
    const f = toon('#6a5244'); for (const s of [-1, 1]) { const m = part(sph(.2, 10, 8), f, .03); m.position.set(s * .44, .05, -.05); m.scale.set(.4, 1, 1.2); head.add(m); }
  } else if (d.hs === 'tupe') {
    add(sph(.49), [0, .3, -.06], null, [1.03, .55, 1.02], .04);
    add(cap(.2, .35), [0, .52, .12], [1.1, 0, 0], [1.3, 1, 1]);
    add(sph(.24, 12, 10), [0, .58, .26], null, [1.25, .8, 1]);
  } else if (d.hs === 'melena') {
    add(sph(.53), [0, .28, -.1], null, [1.07, .7, 1.06]);
    for (const s of [-1, 1]) add(cap(.16, .5), [s * .43, -.12, -.06], [0, 0, s * .12], [1, 1, 1.5]);
    add(cap(.11, .6), [-.08, .34, .38], [0, 0, 1.38], [1, 1, .7]);
    add(cap(.1, .42), [-.12, .27, .39], [0, 0, 1.15], [1, 1, .6]);
    add(sph(.3, 12, 10), [0, -.05, -.32], null, [1.4, 1.3, .8]);
  } else if (d.hs === 'pincho') {
    add(sph(.49), [0, .3, -.06], null, [1.03, .5, 1.02], .04);
    for (let i = 0; i < 9; i++) { const a = (i / 9 - .5) * 2.2; add(new THREE.ConeGeometry(.1, .3, 6), [Math.sin(a) * .3, .5 + Math.cos(a * 2) * .03, Math.cos(a) * .15 - .05], [-.5 + (i % 3) * .2, 0, -a * .6], null, .06); }
  }
}
function buildBeard(d, head) {
  if (!d.beard) return;
  const skin = new THREE.Color(d.skin), hc = new THREE.Color(d.beard);
  const col = d.bt === 'soft' ? skin.clone().lerp(hc, .28) : d.bt === 'stub' ? skin.clone().lerp(hc, .55) : hc;
  const M = toon('#' + col.getHexString());
  if (d.bt === 'goatee') {
    const m = part(box(.26, .05, .05), M, .1); m.position.set(0, -.1, .44); head.add(m);
    const g = part(sph(.1, 10, 8), M, .08); g.position.set(0, -.33, .38); g.scale.set(1.1, 1.3, .8); head.add(g); return;
  }
  const geo = new THREE.SphereGeometry(.47, 20, 14, 0, Math.PI * 2, Math.PI * .6, Math.PI * .36);
  const b = part(geo, M, d.bt === 'full' ? .04 : 0); b.position.set(0, d.bt === 'full' ? -.04 : 0, .03); b.scale.set(1.02, d.bt === 'full' ? 1.25 : 1.05, 1.02); head.add(b);
  const mu = part(box(.3, .06, .06), M, d.bt === 'full' ? .08 : 0); mu.position.set(0, -.1, .44); head.add(mu);
  if (d.bt === 'full' && d.it === 'gtr') { const l = part(sph(.2, 12, 10), M, .05); l.position.set(0, -.42, .3); l.scale.set(1.2, 1, .8); head.add(l); }
}
function buildInstrument(kind) {
  const g = new THREE.Group();
  if (kind === 'gtr' || kind === 'strat' || kind === 'bass') {
    const col = kind === 'gtr' ? '#22408a' : kind === 'strat' ? '#c0421c' : '#151515';
    const B = toon(col), N = toon(kind === 'bass' ? '#8a5a30' : '#e9c88f');
    const b1 = part(new THREE.CylinderGeometry(.36, .36, .12, 20), B); b1.rotation.x = Math.PI / 2; b1.position.set(0, -.15, 0); g.add(b1);
    const b2 = part(new THREE.CylinderGeometry(.28, .28, .12, 20), B); b2.rotation.x = Math.PI / 2; b2.position.set(0, .22, 0); g.add(b2);
    if (kind === 'strat') { const pg = part(new THREE.CylinderGeometry(.22, .22, .13, 16), toon('#f1ead9'), 0); pg.rotation.x = Math.PI / 2; pg.position.set(.05, -.05, .01); g.add(pg); }
    const len = kind === 'bass' ? 1.25 : 1.0, n = part(box(.1, len, .07), N); n.position.set(0, .3 + len / 2, 0); g.add(n);
    const hd = part(box(.16, .26, .07), toon(kind === 'strat' ? '#e9c88f' : '#222')); hd.position.set(0, .35 + len + .1, 0); g.add(hd);
    const pk = part(box(.3, .05, .14), toon('#cfcfcf'), 0); pk.position.set(0, -.05, .02); g.add(pk);
    g.rotation.set(0, 0, -.9); g.scale.setScalar(1.05);
  } else if (kind === 'sax') {
    const G = toon('#d6ad4f', { p: { emissive: new THREE.Color('#3a2a00') } });
    const curve = new THREE.CatmullRomCurve3([new THREE.Vector3(0, .9, 0), new THREE.Vector3(.05, .5, 0), new THREE.Vector3(0, -.2, 0), new THREE.Vector3(-.12, -.42, 0), new THREE.Vector3(-.32, -.3, 0), new THREE.Vector3(-.38, .05, 0)]);
    g.add(part(new THREE.TubeGeometry(curve, 40, .09, 10), G));
    const bell = part(new THREE.CylinderGeometry(.2, .1, .22, 16, 1, true), G); bell.position.set(-.38, .14, 0); g.add(bell);
    const mp = part(new THREE.CylinderGeometry(.03, .04, .2, 8), toon('#111')); mp.position.set(-.06, .98, 0); mp.rotation.z = .6; g.add(mp);
  } else if (kind === 'drum') {
    for (const s of [-1, 1]) { const st = part(new THREE.CylinderGeometry(.035, .045, 1.1, 8), toon('#e8d3a8')); st.position.set(s * .05, .45, 0); st.rotation.z = s * .15; g.add(st); }
  } else if (kind === 'mic') {
    const hd = part(sph(.14, 14, 10), toon('#b8b8b8')); hd.position.y = .32; g.add(hd);
    const hb = part(new THREE.CylinderGeometry(.06, .045, .42, 10), toon('#151515')); hb.position.y = .05; g.add(hb);
  }
  return g;
}
export function buildCharacter(id) {
  const d = MB[id], S0 = toon(d.skin), T = d.pattern ? new THREE.MeshToonMaterial({ map: patTex(), gradientMap: grad }) : toon(d.shirt), P = toon(d.pants), O = toon(d.shoes);
  const root = new THREE.Group(), body = new THREE.Group(); root.add(body);
  const J = {}; J.body = body;
  // piernas
  for (const s of [-1, 1]) {
    const hip = new THREE.Group(); hip.position.set(s * .22, 1.35, 0); body.add(hip);
    const th = part(cap(.17, .45), P); th.position.y = -.33; hip.add(th);
    const kn = new THREE.Group(); kn.position.y = -.68; hip.add(kn);
    const sh = part(cap(.155, .42), P); sh.position.y = -.3; kn.add(sh);
    const ft = part(box(.26, .16, .44), O); ft.position.set(0, -.62, .08); kn.add(ft);
    const so = part(box(.27, .05, .45), toon('#e8e2d4'), 0); so.position.set(0, -.7, .08); kn.add(so);
    J[s < 0 ? 'hipR' : 'hipL'] = hip; J[s < 0 ? 'knR' : 'knL'] = kn;
  }
  // torso
  const torso = new THREE.Group(); torso.position.y = 1.32; body.add(torso); J.torso = torso;
  const pel = part(cap(.33, .22), P); pel.position.y = .05; pel.scale.set(1.15, 1, .8); torso.add(pel);
  const tm = part(cap(.4, .5), T); tm.position.y = .62; tm.scale.set(d.wide ? 1.12 : 1.04, 1, .75); torso.add(tm);
  if (d.inner) { const i = part(box(.26, .78, .1), toon(d.inner), .03); i.position.set(0, .62, .3); torso.add(i); }
  if (d.rstripes) for (const s of [-1, 1]) { const a = part(box(.05, .78, .08), toon('#efe6d2'), 0); a.position.set(s * .16, .62, .3); torso.add(a); const b = part(box(.05, .78, .08), toon('#1d2a4a'), 0); b.position.set(s * .21, .62, .28); torso.add(b); }
  if (d.stripes) { for (let k = 0; k < 2; k++) { const st = part(box(.05, .05, .5), toon('#e6e6e6'), 0); st.position.set(-.52, .78 - k * .1, 0); torso.add(st); } const z = part(box(.03, .6, .08), toon('#8a8a8a'), 0); z.position.set(.15, .55, .3); torso.add(z); }
  if (d.logo) { const l = part(new THREE.CircleGeometry(.07, 16), toon('#d8261d'), 0, false); l.position.set(-.14, .78, .31); torso.add(l); }
  if (d.it === 'sax') { for (let k = 0; k < 4; k++) { const bt = part(sph(.025, 6, 6), toon('#4e6a49'), 0); bt.position.set(0, .9 - k * .14, .31); torso.add(bt); } }
  // cabeza
  const neck = new THREE.Group(); neck.position.y = 1.1; torso.add(neck); J.neck = neck;
  const nk = part(new THREE.CylinderGeometry(.13, .15, .22, 10), d.inner === '#0e0e0e' ? toon('#0e0e0e') : S0); nk.position.y = .05; neck.add(nk);
  const head = new THREE.Group(); head.position.y = .52; neck.add(head); J.head = head;
  const hm = part(sph(.45, 22, 18), S0); hm.scale.set(d.wide ? 1.06 : .98, 1.08, 1); head.add(hm);
  for (const s of [-1, 1]) { const e = part(sph(.1, 10, 8), S0, .05); e.position.set(s * .44, 0, 0); e.scale.set(.6, 1, .8); head.add(e); }
  const EW = toon('#fbf8f0', { p: { emissive: new THREE.Color('#222') } }), EB = toon(d.eye || '#1a1210');
  for (const s of [-1, 1]) {
    const w = part(sph(.075, 10, 8), EW, 0, false); w.position.set(s * .16, .06, .39); w.scale.set(1, d.sleepy ? .55 : 1, .5); head.add(w);
    const p = part(sph(.045, 8, 6), EB, 0, false); p.position.set(s * .16, .055, .425); head.add(p);
    const br = part(box(.17, d.thick ? .055 : .035, .04), toon(d.hair), 0, false); br.position.set(s * .16, .19, .4); br.rotation.z = s * -.12; head.add(br);
  }
  const no = part(sph(.07, 10, 8), toon(new THREE.Color(d.skin).multiplyScalar(.9).getStyle()), .04); no.position.set(0, -.02, .45); head.add(no);
  const mo = part(box(.14, .035, .03), toon('#7a3430'), 0, false); mo.position.set(0, -.17, .43); head.add(mo);
  buildHair(d, head); buildBeard(d, head);
  if (d.earring) { const er = part(new THREE.TorusGeometry(.05, .014, 6, 14), toon('#e0b84a'), 0); er.position.set(-.46, -.12, .02); head.add(er); }
  // brazos
  for (const s of [-1, 1]) {
    const sh = new THREE.Group(); sh.position.set(s * .52, 1.0, 0); torso.add(sh);
    const ua = part(cap(.13, .38), T); ua.position.y = -.27; sh.add(ua);
    const el = new THREE.Group(); el.position.y = -.56; sh.add(el);
    const fa = part(cap(.12, .34), d.sleeve === 'long' ? T : S0); fa.position.y = -.25; el.add(fa);
    const hd = new THREE.Group(); hd.position.y = -.54; el.add(hd);
    const hn = part(sph(.15, 12, 10), S0); hn.scale.set(1, 1.05, 1.05); hd.add(hn);
    J[s < 0 ? 'shR' : 'shL'] = sh; J[s < 0 ? 'elR' : 'elL'] = el; J[s < 0 ? 'hdR' : 'hdL'] = hd;
  }
  const inst = buildInstrument(d.it); inst.visible = false; J.hdR.add(inst); J.inst = inst;
  if (d.it === 'drum') { inst.position.set(0, -.05, .05); inst.rotation.set(1.2, 0, 0); }
  else if (d.it === 'mic') { inst.position.set(0, .02, .1); inst.rotation.set(1.3, 0, 0); }
  else if (d.it === 'sax') { inst.position.set(0, -.2, .3); inst.rotation.set(1.5, 0, 0); }
  else { inst.position.set(.1, -.1, .35); inst.rotation.set(1.55, 0, .7); }
  const mats = []; root.traverse(o => { if (o.isMesh && o.material !== OUT && mats.indexOf(o.material) < 0) mats.push(o.material); });
  root.userData = { J, id, mats, cur: {} };
  return root;
}

/* ---------- poses ---------- */
const P0 = { torso: [0, 0, 0], head: [0, 0, 0], shL: [-.9, 0, .25], shR: [-1.1, 0, -.25], elL: [-1.7, 0, 0], elR: [-1.6, 0, 0], hipL: [-.3, 0, 0], hipR: [.25, 0, 0], knL: [.35, 0, 0], knR: [.25, 0, 0], body: [0, 0, 0] };
const POSES = {
  idle: {}, walk: {},
  punch: { torso: [.05, .45, 0], shR: [-1.62, .1, -.05], elR: [-.05, 0, 0], shL: [-1.0, 0, .35], elL: [-1.9, 0, 0] },
  kick: { torso: [-.3, .2, 0], hipR: [-1.55, 0, 0], knR: [.05, 0, 0], hipL: [.1, 0, 0], knL: [.2, 0, 0], shR: [-.6, 0, -.6], elR: [-1.4, 0, 0], shL: [-.6, 0, .6] },
  block: { torso: [.25, 0, 0], shL: [-1.5, 0, -.35], shR: [-1.5, 0, .35], elL: [-2.2, 0, 0], elR: [-2.2, 0, 0], head: [.25, 0, 0], hipL: [-.45, 0, 0], knL: [.7, 0, 0], hipR: [.1, 0, 0], knR: [.6, 0, 0] },
  hit: { torso: [-.45, 0, .1], head: [-.35, 0, 0], shL: [-.4, 0, 1.0], shR: [-.4, 0, -1.0], elL: [-.5, 0, 0], elR: [-.5, 0, 0], hipL: [.1, 0, 0], knL: [.3, 0, 0] },
  special: { torso: [.1, .3, 0], shR: [-1.45, 0, 0], elR: [-.35, 0, 0], shL: [-1.35, 0, .4], elL: [-.6, 0, 0] },
  jump: { hipL: [-.9, 0, 0], knL: [1.4, 0, 0], hipR: [-.4, 0, 0], knR: [1.1, 0, 0], shL: [-1.4, 0, .5], shR: [-1.4, 0, -.5] },
  win: { shL: [-2.9, 0, .25], shR: [-2.9, 0, -.25], elL: [-.3, 0, 0], elR: [-.3, 0, 0], head: [-.2, 0, 0] },
  ko: { shL: [-.2, 0, 1.3], shR: [-.2, 0, -1.3], elL: [-.2, 0, 0], elR: [-.2, 0, 0], hipL: [-.2, 0, 0], hipR: [.1, 0, 0], knL: [.2, 0, 0], knR: [.1, 0, 0], head: [-.3, .4, 0] }
};
function applyPose(ch, name, t, dt, walkT, rate) {
  const J = ch.userData.J, cur = ch.userData.cur, P = POSES[name] || {};
  for (const k in P0) {
    const tg = (P[k] || P0[k]).slice();
    if (name === 'walk') { const w = Math.sin(walkT); if (k === 'hipL') tg[0] = -.3 + w * .55; if (k === 'hipR') tg[0] = .25 - w * .55; if (k === 'knL') tg[0] = .35 + Math.max(0, -w) * .7; if (k === 'knR') tg[0] = .25 + Math.max(0, w) * .7; }
    if (name === 'idle' || name === 'walk' || name === 'block') { if (k === 'torso') tg[0] += Math.sin(t * 4) * .03; if (k === 'shL' || k === 'shR') tg[0] += Math.sin(t * 4 + 1) * .05; }
    if (name === 'win' && (k === 'shL' || k === 'shR')) tg[2] += Math.sin(t * 8 + (k === 'shL' ? 0 : 3)) * .25;
    const c = cur[k] || (cur[k] = tg.slice()); const a = 1 - Math.exp(-rate * dt);
    for (let i = 0; i < 3; i++) c[i] += (tg[i] - c[i]) * a;
    const j = J[k]; if (j) j.rotation.set(c[0], c[1], c[2]);
  }
}

/* ---------- escena ---------- */
export function create(canvas) {
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: false, powerPreference: 'high-performance' });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));
  renderer.shadowMap.enabled = true; renderer.shadowMap.type = THREE.PCFShadowMap;
  renderer.toneMapping = THREE.ACESFilmicToneMapping; renderer.toneMappingExposure = 1.15;
  const scene = new THREE.Scene(); scene.background = new THREE.Color('#120a0b'); scene.fog = new THREE.Fog('#120a0b', 16, 38);
  const camera = new THREE.PerspectiveCamera(36, 9 / 14, .1, 100);
  // luces
  scene.add(new THREE.HemisphereLight('#ffd9b0', '#2a1018', 1.1));
  const key = new THREE.DirectionalLight('#fff0dc', 2.4); key.position.set(-4, 9, 8); key.castShadow = true; key.shadow.mapSize.set(1024, 1024);
  Object.assign(key.shadow.camera, { left: -9, right: 9, top: 7, bottom: -2, near: 1, far: 30 }); key.shadow.bias = -.0005; scene.add(key);
  const rim = new THREE.DirectionalLight('#ff3b30', 2.2); rim.position.set(3, 4, -8); scene.add(rim);
  const neonL = new THREE.PointLight('#ff2a1f', 18, 12, 1.6); neonL.position.set(0, 5.2, -2.6); scene.add(neonL);
  const warm = new THREE.PointLight('#ffb35c', 10, 14, 1.6); warm.position.set(5.5, 3.5, -1); scene.add(warm);
  // suelo
  const floorTex = canvasTex(512, 512, (g) => { g.fillStyle = '#4a2c1c'; g.fillRect(0, 0, 512, 512); for (let y = 0; y < 512; y += 32) { g.fillStyle = y % 64 ? '#55331f' : '#4f2f1d'; g.fillRect(0, y, 512, 30); g.fillStyle = '#2a170e'; g.fillRect(0, y + 30, 512, 2); for (let x = (y * 7) % 128; x < 512; x += 128) g.fillRect(x, y, 2, 32); for (let k = 0; k < 40; k++) { g.fillStyle = 'rgba(0,0,0,.12)'; g.fillRect(Math.random() * 512, y + Math.random() * 30, 20 + Math.random() * 40, 1); } } }, [5, 3]);
  const floor = new THREE.Mesh(new THREE.PlaneGeometry(40, 16), new THREE.MeshStandardMaterial({ map: floorTex, roughness: .55, metalness: .05 })); floor.rotation.x = -Math.PI / 2; floor.position.z = 2; floor.receiveShadow = true; scene.add(floor);
  // pared
  const brick = canvasTex(512, 512, (g) => { g.fillStyle = '#2a1214'; g.fillRect(0, 0, 512, 512); for (let y = 0; y < 512; y += 32) for (let x = (y / 32) % 2 * 32 - 32; x < 512; x += 64) { const c = ['#5a2622', '#4e211e', '#46201c', '#612a24'][Math.floor(Math.random() * 4)]; g.fillStyle = c; g.fillRect(x + 2, y + 2, 60, 28); g.fillStyle = 'rgba(255,255,255,.05)'; g.fillRect(x + 2, y + 2, 60, 3); } }, [6, 2.5]);
  const wall = new THREE.Mesh(new THREE.PlaneGeometry(40, 16), new THREE.MeshStandardMaterial({ map: brick, roughness: .9 })); wall.position.set(0, 8, -3.6); wall.receiveShadow = true; scene.add(wall);
  // neón
  const neonTex = canvasTex(1024, 256, (g) => { g.clearRect(0, 0, 1024, 256); g.font = '150px Anton, Impact, sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.shadowColor = '#ff2a1f'; g.shadowBlur = 40; g.fillStyle = '#ff6b5f'; for (let i = 0; i < 3; i++) g.fillText('SALVAJE', 512, 132); g.shadowBlur = 0; g.fillStyle = '#ffd9d4'; g.fillText('SALVAJE', 512, 132); });
  const neon = new THREE.Mesh(new THREE.PlaneGeometry(6, 1.5), new THREE.MeshBasicMaterial({ map: neonTex, transparent: true, depthWrite: false, toneMapped: false })); neon.position.set(0, 5.6, -3.38); scene.add(neon);
  const board = part(box(6.4, 1.6, .15), toon('#120808'), 0); board.position.set(0, 5.6, -3.55); scene.add(board);
  // barra
  const wood = toon('#5a3a26'), woodD = toon('#3a241a');
  const bar = part(box(5.2, 1.25, 1.3), woodD, .02); bar.position.set(6.4, .62, -2.3); bar.traverse(o => o.isMesh && (o.receiveShadow = true)); scene.add(bar);
  const top = part(box(5.4, .12, 1.5), wood, .02); top.position.set(6.4, 1.3, -2.3); scene.add(top);
  for (let i = 0; i < 3; i++) { const tp = part(new THREE.CylinderGeometry(.05, .05, .55, 8), toon('#d6ad4f'), .05); tp.position.set(5.2 + i * .45, 1.65, -2.3); scene.add(tp); const hd = part(box(.12, .28, .08), toon(['#d8261d', '#efe8d8', '#e9c46a'][i]), .05); hd.position.set(5.2 + i * .45, 2.0, -2.3); scene.add(hd); }
  // estantes con botellas
  for (const y of [2.6, 3.6]) { const sh = part(box(4.6, .1, .5), wood, .02); sh.position.set(6.6, y, -3.3); scene.add(sh); for (let i = 0; i < 9; i++) { const c = ['#2f6b3a', '#6b3a1a', '#c9a35a', '#3a5a8a', '#8a2a2a'][(i * 3 + (y > 3 ? 1 : 0)) % 5]; const bt = part(new THREE.CylinderGeometry(.08, .1, .45 + (i % 3) * .1, 10), new THREE.MeshToonMaterial({ color: c, gradientMap: grad, emissive: new THREE.Color(c).multiplyScalar(.25) }), .06); bt.position.set(4.6 + i * .45, y + .3, -3.25); scene.add(bt); } }
  // amplis
  const amp = part(box(1.6, 2.2, 1), toon('#151313'), .02); amp.position.set(-6.2, 1.1, -2.6); scene.add(amp);
  const grill = new THREE.Mesh(new THREE.PlaneGeometry(1.4, 1.5), new THREE.MeshToonMaterial({ map: canvasTex(64, 64, g => { g.fillStyle = '#2b2624'; g.fillRect(0, 0, 64, 64); g.fillStyle = '#1a1716'; for (let y = 0; y < 64; y += 4) g.fillRect(0, y, 64, 2); }), gradientMap: grad })); grill.position.set(-6.2, 1.25, -2.09); scene.add(grill);
  const amp2 = part(box(1.6, 1.0, .9), toon('#1d1a19'), .02); amp2.position.set(-6.2, 2.7, -2.6); scene.add(amp2);
  // póster del logo
  const poster = new THREE.Mesh(new THREE.PlaneGeometry(1.3, 1.7), new THREE.MeshToonMaterial({ map: canvasTex(130, 170, g => { window.salvLogo(g, 0, 0, 130, 170); }), gradientMap: grad })); poster.position.set(-3.4, 3.3, -3.55); poster.rotation.z = .04; scene.add(poster);
  // guirnalda
  const bulbs = []; const bm = () => new THREE.MeshBasicMaterial({ color: '#ffd27a', toneMapped: false });
  for (let i = 0; i < 26; i++) { const x = -9 + i * .72, y = 7 - Math.abs(Math.sin(i / 25 * Math.PI * 2)) * .7; const b = new THREE.Mesh(sph(.07, 8, 6), bm()); b.position.set(x, y, -3.3); scene.add(b); bulbs.push(b); }
  // público de fondo
  const crowd = []; const cm = toon('#1a1012'), cm2 = toon('#2a171a');
  for (let i = 0; i < 9; i++) { const g = new THREE.Group(); const x = i < 4 ? -8.6 + i * .9 : 3.2 + (i - 4) * 1.15; if (i >= 4 && i < 9) g.position.set(x, 0, -3.0); else g.position.set(x, 0, -1.6); const b = part(cap(.33, .7), i % 2 ? cm : cm2, .03); b.position.y = .75; g.add(b); const h = part(sph(.28, 10, 8), i % 2 ? cm2 : cm, .03); h.position.y = 1.65; g.add(h); if (i % 3 === 0) { const a = part(cap(.08, .55), cm, .03); a.position.set(.25, 1.75, 0); a.rotation.z = -.3; g.add(a); g.userData.arm = a; } g.userData.ph = i * 1.7; scene.add(g); crowd.push(g); }

  /* personajes */
  let ch1 = null, ch2 = null; const shots = new Map();
  function setFighters(a, b) { if (ch1) scene.remove(ch1); if (ch2) scene.remove(ch2); ch1 = buildCharacter(a); ch2 = buildCharacter(b); scene.add(ch1, ch2); }
  function poseOf(f, F) {
    if (F.state === 'end' || F.state === 'done') return F.win === f ? 'win' : 'ko';
    if (f.dead) return 'ko'; if (f.stun > 0) return 'hit'; if (f.bstun > 0 || f.blk) return 'block';
    if (f.atk) { if (f.atk.k === 's') return 'special'; const mv = { p: .26, k: .38 }[f.atk.k]; return f.atk.t < (f.atk.k === 'p' ? .2 : .3) ? (f.atk.k === 'p' ? 'punch' : 'kick') : 'idle'; }
    if (f.y > 0) return 'jump'; if (f.mv) return 'walk'; return 'idle';
  }
  function syncChar(ch, f, F, G, dt) {
    const u = ch.userData; const pose = poseOf(f, F);
    u.walkT = (u.walkT || 0) + dt * (f.mv ? 11 : 0);
    const fast = pose === 'punch' || pose === 'kick' || pose === 'hit';
    applyPose(ch, pose, G.t, dt, u.walkT, fast ? 34 : 14);
    ch.position.x = wx(f.x); ch.position.y = f.y / S; ch.position.z = 0;
    const lying = pose === 'ko' && f.y === 0;
    u.ry = u.ry ?? f.face * .72; u.ry += (f.face * .72 - u.ry) * Math.min(1, dt * 10); ch.rotation.y = u.ry; u.J.head.rotation.y += -f.face * .35;
    u.fall = (u.fall || 0) + ((lying ? 1 : 0) - (u.fall || 0)) * Math.min(1, dt * 7);
    const J = u.J; J.body.rotation.x = -u.fall * 1.45; J.body.position.y = u.fall * .25; J.body.position.z = -u.fall * .6;
    J.inst.visible = pose === 'special' || pose === 'win';
    const flash = f.hitF > 0 ? Math.min(.55, f.hitF * 2.2) : 0; for (const m of u.mats) { if (m.emissive) { if (!m.userData.base) m.userData.base = m.emissive.clone(); m.emissive.copy(m.userData.base).lerp(new THREE.Color('#ffffff'), Math.min(1, flash)); } }
  }
  const shotMat = (c) => new THREE.MeshBasicMaterial({ color: c, toneMapped: false, transparent: true });
  function makeShot(p) {
    const g = new THREE.Group(); const id = p.id;
    if (id === 'nico') { const b = part(box(.55, .26, .42), toon('#2f5fd0', { own: 1, p: { emissive: new THREE.Color('#1a3a9a') } })); g.add(b); for (let i = 0; i < 3; i++) { const k = part(new THREE.CylinderGeometry(.05, .05, .06, 10), toon('#e0e0e0'), .1); k.position.set(-.16 + i * .16, .16, -.08); g.add(k); } const led = new THREE.Mesh(sph(.04, 8, 6), shotMat('#ff3b30')); led.position.set(.2, .14, .12); g.add(led); }
    else if (id === 'adri') { for (let i = 0; i < 3; i++) { const t = new THREE.Mesh(new THREE.TorusGeometry(.32 + i * .1, .05, 8, 24), shotMat('#ffd56a')); t.position.x = -i * .25; t.material.opacity = 1 - i * .25; g.add(t); } }
    else if (id === 'david') { const st = part(new THREE.CylinderGeometry(.05, .06, 1.1, 8), toon('#e8d3a8', { own: 1, p: { emissive: new THREE.Color('#4a3a1a') } })); st.rotation.z = Math.PI / 2; g.add(st); }
    else if (id === 'jorge') { for (let i = 0; i < 3; i++) { const r = new THREE.Mesh(new THREE.TorusGeometry(.6 + i * .12, .07, 8, 28, Math.PI * 1.2), shotMat(i ? '#ff3b30' : '#ff8a82')); r.rotation.set(0, Math.PI / 2, Math.PI * .4); r.position.x = -i * .3; r.material.opacity = 1 - i * .3; g.add(r); } }
    else if (id === 'richard') { for (let i = 0; i < 3; i++) { const r = new THREE.Mesh(new THREE.RingGeometry(.25 + i * .22, .33 + i * .22, 28), shotMat('#ffd27a')); r.material.side = THREE.DoubleSide; r.material.opacity = .9 - i * .25; r.rotation.y = Math.PI / 2; r.position.x = -i * .2; g.add(r); } }
    else if (id === 'miguel') { const pk = part(new THREE.CylinderGeometry(.22, .22, .06, 3), toon('#d8261d', { own: 1, p: { emissive: new THREE.Color('#5a0a06') } }), .08); pk.rotation.x = Math.PI / 2; g.add(pk); }
    const glow = new THREE.PointLight({ nico: '#4a7aff', adri: '#ffcc55', david: '#ffe0a0', jorge: '#ff3b30', richard: '#ffd27a', miguel: '#ff5040' }[id], 6, 4, 2); g.add(glow);
    scene.add(g); return g;
  }
  let camX = 0, camD = 14;
  function sync(F, G, dt) {
    if (!ch1) return;
    syncChar(ch1, F.p1, F, G, dt); syncChar(ch2, F.p2, F, G, dt);
    // disparos
    const alive = new Set(G.shots);
    for (const [p, m] of shots) if (!alive.has(p)) { scene.remove(m); shots.delete(p); }
    for (const p of G.shots) { let m = shots.get(p); if (!m) { m = makeShot(p); shots.set(p, m); } m.position.set(wx(p.x), (FGY - p.y) / S, .2); const dir = Math.sign(p.vx) || 1; m.rotation.y = dir > 0 ? 0 : Math.PI;
      if (p.id === 'david' || p.id === 'miguel') m.rotation.z = -p.rot * dir; if (p.id === 'adri') m.children.forEach((c, i) => c.rotation.set(0, Math.PI / 2, p.rot * .5 + i)); if (p.id === 'richard') m.scale.setScalar(1 + (1.6 - p.l) * .5); if (p.id === 'nico') { m.rotation.x = Math.sin(p.rot * .5) * .5; } }
    // cámara
    const x1 = wx(F.p1.x), x2 = wx(F.p2.x), mid = (x1 + x2) / 2, need = Math.abs(x1 - x2) + 4.2;
    const tanh = Math.tan(THREE.MathUtils.degToRad(camera.fov / 2)) * camera.aspect;
    const dTarget = Math.max(9.5, need / (2 * tanh));
    camX += (mid - camX) * Math.min(1, dt * 5); camD += (dTarget - camD) * Math.min(1, dt * 4);
    const tr = G.trauma * G.trauma * .35;
    const hc = .16 * camD;
    camera.position.set(camX * .85 + Math.sin(G.t * 47) * tr, hc + Math.sin(G.t * 61) * tr * .7, camD);
    camera.lookAt(camX, hc - camD * .045, 0);
    // ambiente
    bulbs.forEach((b, i) => b.material.color.set((Math.floor(G.t * 2 + i) % 2) ? '#ffd27a' : '#c88a3a'));
    neonL.intensity = 16 + Math.sin(G.t * 9) * 2 + (Math.random() < .015 ? -12 : 0);
    crowd.forEach(g => { const b = Math.abs(Math.sin(G.t * 3.9 + g.userData.ph)); g.position.y = b * .12; if (g.userData.arm) g.userData.arm.rotation.z = -.3 + Math.sin(G.t * 7.8 + g.userData.ph) * .4; });
  }
  const v = new THREE.Vector3();
  function proj(x, h) { v.set(wx(x), h / S, .3).project(camera); return { x: (v.x + 1) / 2 * 360, y: (1 - v.y) / 2 * 560 }; }
  function resize() { const r = canvas.getBoundingClientRect(); if (!r.width) return; renderer.setSize(r.width, r.height, false); camera.aspect = r.width / r.height; camera.updateProjectionMatrix(); }
  function render() { renderer.render(scene, camera); }
  return { setFighters, sync, proj, resize, render, renderer, scene, camera };
}
export function portrait(id, size = 256) {
  // retrato del personaje para las fichas de selección
  const c = document.createElement('canvas'); c.width = size; c.height = size;
  const r = new THREE.WebGLRenderer({ canvas: c, antialias: true, alpha: true, preserveDrawingBuffer: true }); r.toneMapping = THREE.ACESFilmicToneMapping; r.toneMappingExposure = 1.15;
  const sc = new THREE.Scene(); sc.add(new THREE.HemisphereLight('#ffe2c0', '#301018', 1.4)); const k = new THREE.DirectionalLight('#fff', 2.4); k.position.set(-3, 5, 6); sc.add(k); const rim = new THREE.DirectionalLight('#ff3b30', 2.5); rim.position.set(3, 3, -5); sc.add(rim);
  const ch = buildCharacter(id); sc.add(ch); applyPose(ch, 'idle', 0, 1, 0, 50); ch.rotation.y = .45;
  const cam = new THREE.PerspectiveCamera(30, 1, .1, 50); cam.position.set(.5, 2.75, 6.2); cam.lookAt(0, 2.4, 0);
  r.render(sc, cam); const url = c.toDataURL(); r.dispose(); r.forceContextLoss && r.forceContextLoss(); return url;
}

export function cover(w, h) {
  const c = document.createElement('canvas'); c.width = w; c.height = h;
  const R = create(c); R.renderer.setPixelRatio(1); R.renderer.setSize(w, h, false); R.camera.aspect = w / h; R.camera.updateProjectionMatrix();
  R.setFighters('jorge', 'nico');
  const mk = (x, face, k) => ({ x, y: 0, face, mv: 0, stun: 0, bstun: 0, blk: false, dead: false, hitF: 0, atk: k ? { k, t: .05 } : null });
  const F = { p1: mk(150, 1, 'k'), p2: mk(212, -1, 'p'), state: 'fight' }; const G = { t: 1, shots: [], trauma: 0 };
  for (let i = 0; i < 30; i++) R.sync(F, G, 1 / 30);
  R.camera.translateX(-1.6); R.render(); const url = c.toDataURL('image/jpeg', .88); R.renderer.dispose(); return url;
}

export function backdrop(w, h) {
  const c = document.createElement('canvas'); c.width = w; c.height = h;
  const R = create(c); R.renderer.setPixelRatio(1); R.renderer.setSize(w, h, false); R.camera.aspect = w / h; R.camera.fov = 40; R.camera.updateProjectionMatrix();
  R.camera.position.set(0, 2.6, 13.5); R.camera.lookAt(0, 2.9, 0); R.render(); const url = c.toDataURL('image/jpeg', .9); R.renderer.dispose(); return url;
}
