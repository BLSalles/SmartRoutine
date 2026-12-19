import * as THREE from './three.module.min.js';
import { RoomEnvironment } from './RoomEnvironment.js';
import { GLTFLoader } from './jsm/loaders/GLTFLoader.js';

const cv = document.getElementById('g3');
const renderer = new THREE.WebGLRenderer({ canvas: cv, alpha: true, antialias: true });
renderer.setPixelRatio(Math.min(2, devicePixelRatio || 1));
renderer.outputColorSpace = THREE.SRGBColorSpace;
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = 1.0;

const scene = new THREE.Scene();
const pmrem = new THREE.PMREMGenerator(renderer);
scene.environment = pmrem.fromScene(new RoomEnvironment(), 0.03).texture;
const camera = new THREE.PerspectiveCamera(48, 1, 0.5, 300);
scene.add(new THREE.HemisphereLight(0xffffff, 0x3a342c, 0.45));
const key = new THREE.DirectionalLight(0xfff4e6, 1.6); key.position.set(8, 14, 10); scene.add(key);
const fill = new THREE.DirectionalLight(0xc8d8ff, 0.5); fill.position.set(-10, 2, 6); scene.add(fill);
const flashLight = new THREE.PointLight(0xffb347, 0, 40, 2); scene.add(flashLight);

function resize() { const w = innerWidth, h = innerHeight; renderer.setSize(w, h, false); camera.aspect = w / h; camera.fov = w > h ? 48 : 64; camera.updateProjectionMatrix(); }
addEventListener('resize', resize); resize();

/* ---------- texturas geradas ---------- */
function canvasTex(size, draw, repeat) {
  const c = document.createElement('canvas'); c.width = c.height = size; const k = c.getContext('2d'); draw(k, size);
  const t = new THREE.CanvasTexture(c); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(repeat, repeat); t.anisotropy = 4; return t;
}
let seed = 7; const rnd = () => (seed = seed * 16807 % 2147483647) / 2147483647;
const scratch = canvasTex(512, (k, s) => {
  k.fillStyle = '#6a6a6a'; k.fillRect(0, 0, s, s);
  for (let i = 0; i < 9000; i++) { const g = 90 + rnd() * 50 | 0; k.fillStyle = `rgb(${g},${g},${g})`; k.fillRect(rnd() * s, rnd() * s, 2, 2); }
  k.lineWidth = 1;
  for (let i = 0; i < 140; i++) { const g = 150 + rnd() * 80 | 0; k.strokeStyle = `rgba(${g},${g},${g},.55)`; const x = rnd() * s, y = rnd() * s, a = rnd() * 0.6 - 0.3, l = 10 + rnd() * 70; k.beginPath(); k.moveTo(x, y); k.lineTo(x + Math.cos(a) * l, y + Math.sin(a) * l); k.stroke(); }
}, 0.12);
const polymer = canvasTex(256, (k, s) => { k.fillStyle = '#808080'; k.fillRect(0, 0, s, s); for (let i = 0; i < 12000; i++) { const g = 100 + rnd() * 60 | 0; k.fillStyle = `rgb(${g},${g},${g})`; k.fillRect(rnd() * s, rnd() * s, 1.5, 1.5); } }, 0.35);
const stipple = canvasTex(256, (k, s) => {
  k.fillStyle = '#7a7a7a'; k.fillRect(0, 0, s, s);
  for (let y = 0; y < s; y += 12) for (let x = (y / 12 % 2) * 6; x < s; x += 12) { const g = k.createRadialGradient(x, y, 0, x, y, 6); g.addColorStop(0, '#fff'); g.addColorStop(1, 'rgba(122,122,122,0)'); k.fillStyle = g; k.beginPath(); k.arc(x, y, 6, 0, 7); k.fill(); }
}, 0.9);
const fabric = canvasTex(256, (k, s) => {
  k.fillStyle = '#808080'; k.fillRect(0, 0, s, s);
  for (let y = 0; y < s; y += 4) { k.fillStyle = y % 8 ? '#6c6c6c' : '#949494'; k.fillRect(0, y, s, 2); }
  for (let x = 0; x < s; x += 4) { k.fillStyle = 'rgba(70,70,70,.35)'; k.fillRect(x, 0, 1, s); }
  for (let i = 0; i < 5000; i++) { const g = 90 + rnd() * 80 | 0; k.fillStyle = `rgba(${g},${g},${g},.5)`; k.fillRect(rnd() * s, rnd() * s, 1, 1); }
}, 0.8);
const cloth = canvasTex(256, (k, s) => {
  k.fillStyle = '#4b5240'; k.fillRect(0, 0, s, s);
  const cols = ['#3c4333', '#5a6049', '#6b6a55', '#2f3429'];
  for (let i = 0; i < 70; i++) { k.fillStyle = cols[i % 4]; k.beginPath(); const x = rnd() * s, y = rnd() * s; k.ellipse(x, y, 10 + rnd() * 28, 6 + rnd() * 14, rnd() * 3, 0, 7); k.fill(); }
  for (let y = 0; y < s; y += 3) { k.fillStyle = 'rgba(0,0,0,.08)'; k.fillRect(0, y, s, 1); }
}, 0.12);
cloth.colorSpace = THREE.SRGBColorSpace;

/* ---------- materiais ---------- */
const M = {
  slide: new THREE.MeshStandardMaterial({ color: 0x55595f, metalness: 0.45, roughness: 0.38, roughnessMap: scratch, bumpMap: scratch, bumpScale: 0.004, envMapIntensity: 1.8 }),
  steel: new THREE.MeshStandardMaterial({ color: 0x3b3e43, metalness: 0.95, roughness: 0.25, envMapIntensity: 1.3 }),
  groove: new THREE.MeshStandardMaterial({ color: 0x0c0d0f, metalness: 0.5, roughness: 0.6 }),
  frame: new THREE.MeshStandardMaterial({ color: 0x8a774f, metalness: 0, roughness: 0.78, bumpMap: polymer, bumpScale: 0.01 }),
  grip: new THREE.MeshStandardMaterial({ color: 0x84724c, metalness: 0, roughness: 0.92, bumpMap: stipple, bumpScale: 0.05 }),
  black: new THREE.MeshStandardMaterial({ color: 0x18191b, metalness: 0.3, roughness: 0.55, bumpMap: polymer, bumpScale: 0.006 }),
  white: new THREE.MeshStandardMaterial({ color: 0xf4f1e6, roughness: 0.4 }),
  glove: new THREE.MeshStandardMaterial({ color: 0x3b3f46, metalness: 0, roughness: 0.95, bumpMap: fabric, bumpScale: 0.025 }),
  pad: new THREE.MeshStandardMaterial({ color: 0x1f2125, metalness: 0.1, roughness: 0.6, bumpMap: polymer, bumpScale: 0.01 }),
  sleeve: new THREE.MeshStandardMaterial({ map: cloth, metalness: 0, roughness: 1, bumpMap: fabric, bumpScale: 0.03 }),
  brass: new THREE.MeshStandardMaterial({ color: 0xd4a73f, metalness: 1, roughness: 0.25 })
};

function extrude(pts, depth, mat, holes, bevel = 0.18, segs = 3) {
  const s = new THREE.Shape(pts.map(p => new THREE.Vector2(p[0], p[1])));
  (holes || []).forEach(h => s.holes.push(new THREE.Path(h.map(p => new THREE.Vector2(p[0], p[1])))));
  const g = new THREE.ExtrudeGeometry(s, { depth, bevelEnabled: bevel > 0, bevelThickness: bevel, bevelSize: bevel, bevelSegments: segs, curveSegments: 8 });
  g.translate(0, 0, -depth / 2); g.computeVertexNormals();
  return new THREE.Mesh(g, mat);
}
function box(w, h, d, mat, x, y, z) { const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mat); m.position.set(x, y, z); return m; }
const UP = new THREE.Vector3(0, 1, 0);
function seg(a, b, r0, r1, mat, parent) {
  const A = new THREE.Vector3(...a), Bv = new THREE.Vector3(...b), d = Bv.clone().sub(A), L = d.length();
  const m = new THREE.Mesh(new THREE.CylinderGeometry(r1, r0, L, 14, 1, true), mat);
  m.position.copy(A).addScaledVector(d, 0.5); m.quaternion.setFromUnitVectors(UP, d.normalize()); parent.add(m);
  const j = new THREE.Mesh(new THREE.SphereGeometry(r1, 14, 10), mat); j.position.copy(Bv); parent.add(j);
}
function chain(pts, r, mat, parent, taper = 0.85) {
  const j0 = new THREE.Mesh(new THREE.SphereGeometry(r, 14, 10), mat); j0.position.set(...pts[0]); parent.add(j0);
  let rr = r; for (let i = 0; i < pts.length - 1; i++) { const n = rr * (i === pts.length - 2 ? taper : 0.94); seg(pts[i], pts[i + 1], rr, n, mat, parent); rr = n; }
}

/* ---------- pistola: x = da boca do cano para trás, y para cima, z = lado esquerdo (+) ---------- */
const pistol = new THREE.Group();
const slide = new THREE.Group();
slide.add(extrude([[0, -0.2], [0.25, 1.2], [0.6, 1.55], [17.8, 1.55], [18.6, 0.95], [18.6, -1.45], [0.2, -1.45]], 2.05, M.slide, null, 0.24, 4));
for (let i = 0; i < 9; i++) { const x = 14.9 + i * 0.38; slide.add(box(0.14, 2.3, 2.58, M.groove, x, 0.0, 0)); }
slide.add(box(13.2, 0.06, 0.9, M.groove, 7.4, 1.78, 0));
const rs = new THREE.Group(); rs.position.set(17.3, 1.95, 0); slide.add(rs);
rs.add(box(0.9, 0.55, 0.7, M.black, 0, 0.1, 0.62)); rs.add(box(0.9, 0.55, 0.7, M.black, 0, 0.1, -0.62)); rs.add(box(0.9, 0.25, 1.95, M.black, 0, -0.1, 0));
rs.add(box(0.05, 0.12, 0.12, M.white, -0.46, 0.18, 0.5)); rs.add(box(0.05, 0.12, 0.12, M.white, -0.46, 0.18, -0.5)); rs.add(box(0.05, 0.3, 0.06, M.white, -0.46, 0.02, 0.29)); rs.add(box(0.05, 0.3, 0.06, M.white, -0.46, 0.02, -0.29));
slide.add(box(0.5, 0.6, 0.42, M.black, 1.1, 1.95, 0));
slide.add(box(0.05, 0.16, 0.16, M.white, 0.84, 2.08, 0));
const bore = new THREE.Mesh(new THREE.CylinderGeometry(0.55, 0.55, 0.5, 24), M.steel); bore.rotation.z = Math.PI / 2; bore.position.set(0.0, 0.3, 0); slide.add(bore);
const boreIn = new THREE.Mesh(new THREE.CylinderGeometry(0.42, 0.42, 0.52, 24), M.groove); boreIn.rotation.z = Math.PI / 2; boreIn.position.set(-0.02, 0.3, 0); slide.add(boreIn);
const rod = new THREE.Mesh(new THREE.CylinderGeometry(0.33, 0.33, 0.5, 18), M.groove); rod.rotation.z = Math.PI / 2; rod.position.set(0.05, -0.85, 0); slide.add(rod);
pistol.add(slide);

const frame = extrude([
  [0.9, -1.45], [18.4, -1.45], [19.6, -1.9], [20.4, -2.6], [21.4, -11.8], [20.9, -12.25], [15.4, -12.45], [14.8, -11.7],
  [14.5, -10.2], [14.0, -9.7], [13.9, -8.5], [13.4, -8.0], [13.3, -6.8], [12.8, -6.2], [12.6, -5.1], [12.4, -4.3], [12.05, -5.95],
  [8.6, -5.95], [7.7, -5.1], [7.6, -3.0], [1.0, -3.0]
], 1.9, M.frame, [[[8.75, -3.25], [11.75, -3.25], [11.45, -5.15], [8.95, -5.15]]], 0.2, 4);
pistol.add(frame);
const gp = [[15.4, -4.2], [19.6, -3.2], [21.0, -11.4], [15.7, -11.9], [15.2, -10.4], [14.8, -8.6], [14.4, -6.8]];
const gL = extrude(gp, 0.04, M.grip, null, 0); gL.position.z = 1.17; pistol.add(gL);
const gR = extrude(gp, 0.04, M.grip, null, 0); gR.position.z = -1.17; pistol.add(gR);
for (let i = 0; i < 3; i++) pistol.add(box(0.55, 0.32, 2.3, M.groove, 2.4 + i * 1.15, -2.65, 0));
pistol.add(box(1.1, 0.3, 2.5, M.black, 12.1, -1.72, 0));
pistol.add(box(1.4, 0.28, 0.2, M.black, 13.9, -1.75, 1.15));
pistol.add(box(0.8, 0.7, 2.5, M.black, 15.3, -3.6, 0));
const trig = extrude([[10.25, -3.2], [10.85, -3.2], [10.65, -4.2], [10.95, -4.95], [10.5, -4.95], [10.15, -4.1]], 0.55, M.black, null, 0.06);
pistol.add(trig);
pistol.add(box(0.14, 0.9, 0.18, M.white, 10.5, -3.9, 0));

const mag = new THREE.Group();
mag.add(extrude([[15.6, -3.2], [19.5, -3.2], [21.0, -12.0], [15.6, -12.0]], 1.5, M.black, null, 0.1));
mag.add(extrude([[15.1, -12.2], [21.1, -12.0], [21.3, -13.3], [15.3, -13.5]], 2.2, M.black, null, 0.18, 3));
pistol.add(mag);
const MAG_DIR = new THREE.Vector3(0.17, -1, 0).normalize();
pistol.rotation.y = -Math.PI / 2;
const MUZZLE = new THREE.Vector3(-0.6, 0.3, 0);
const PORT = new THREE.Vector3(10.4, 1.4, -1.3);

const glockParts = pistol.children.slice();

/* ---------- modelo Kimber 1911 (m.daneshyab, Sketchfab, CC BY 4.0) ---------- */
const KCFG = { s: 12.5, x: 14.7, y: -8.5, tilt: -0.44, hx: 1.6, hy: -0.8, hz: 0, bore: -2.0 };
const MAG_DIR_K = new THREE.Vector3(0.3, -1, 0).normalize();
let K = null;
const kWrap = new THREE.Group();
new GLTFLoader().load('kimber_m.glb', g => {
  const o = g.scene; o.rotation.x = KCFG.tilt; kWrap.add(o);
  kWrap.rotation.y = -Math.PI / 2; kWrap.scale.setScalar(KCFG.s); kWrap.position.set(KCFG.x, KCFG.y, 0);
  pistol.add(kWrap); glockParts.forEach(p => p.visible = false);
  let sl, mg; o.traverse(n => { if (n.name === 'slide_low') sl = n; if (n.name === 'mag_low') mg = n; if (n.isMesh && n.material) n.material.envMapIntensity = 0.55; });
  rig.updateMatrixWorld(true);
  const rel = (node, v) => { const a = node.parent.worldToLocal(pistol.localToWorld(new THREE.Vector3())); return node.parent.worldToLocal(pistol.localToWorld(v.clone())).sub(a); };
  K = { sl, mg, sl0: sl.position.clone(), mg0: mg.position.clone(), dS: rel(sl, new THREE.Vector3(1, 0, 0)), dM: rel(mg, MAG_DIR_K) };
  hands.position.set(KCFG.hx, KCFG.hy, KCFG.hz);
}, undefined, () => {});

/* ---------- mãos (luvas táticas com dedos articulados) ---------- */
const hands = new THREE.Group(); pistol.add(hands);
const frontX = y => 12.55 + (-4.3 - y) * 0.29;
const rh = new THREE.Group(); hands.add(rh);
const rpalm = new THREE.Mesh(new THREE.CapsuleGeometry(2.0, 4.2, 8, 18), M.glove); rpalm.scale.set(1.1, 1, 0.62); rpalm.position.set(19.6, -7.0, -1.9); rpalm.rotation.z = 0.12; rh.add(rpalm);
const rplate = new THREE.Mesh(new THREE.CapsuleGeometry(1.1, 2.6, 6, 12), M.pad); rplate.scale.set(1, 1, 0.35); rplate.position.set(18.6, -6.2, -2.95); rplate.rotation.z = 0.1; rh.add(rplate);
for (let i = 0; i < 3; i++) { const y = -6.3 - i * 1.7, fx = frontX(y); chain([[17.0, y, -2.2], [fx + 0.6, y - 0.1, -1.9], [fx - 0.55, y - 0.2, -0.6], [fx - 0.35, y - 0.25, 0.9]], 0.6 - i * 0.03, M.glove, rh); }
chain([[16.4, -3.6, -1.85], [13.8, -3.7, -1.75], [11.9, -4.0, -1.5], [10.95, -4.35, -0.7]], 0.56, M.glove, rh);
chain([[19.8, -4.6, 0.6], [17.6, -2.9, 1.65], [15.2, -2.35, 1.7], [13.4, -2.2, 1.6]], 0.64, M.glove, rh, 0.8);
const rcuff = new THREE.Mesh(new THREE.CylinderGeometry(2.6, 2.8, 3.2, 22), M.pad); rcuff.position.set(23.2, -8.6, -2.2); rcuff.rotation.set(0.12, 0, Math.PI / 2 + 0.42); rcuff.visible = false; rh.add(rcuff);
const rsl = new THREE.Mesh(new THREE.CylinderGeometry(3.4, 3.9, 26, 24), M.sleeve); rsl.position.set(34.5, -14.2, -3.6); rsl.rotation.copy(rcuff.rotation); rh.add(rsl);
const lh = new THREE.Group(); hands.add(lh);
const lpalm = new THREE.Mesh(new THREE.CapsuleGeometry(2.0, 3.8, 8, 18), M.glove); lpalm.scale.set(1.05, 1, 0.6); lpalm.position.set(17.6, -8.3, 2.25); lpalm.rotation.z = 0.32; lh.add(lpalm);
const lplate = new THREE.Mesh(new THREE.CapsuleGeometry(1.15, 2.4, 6, 12), M.pad); lplate.scale.set(1, 1, 0.35); lplate.position.set(18.2, -9.2, 3.3); lplate.rotation.z = 0.3; lh.add(lplate);
for (let i = 0; i < 4; i++) { const y = -5.9 - i * 1.48, fx = frontX(y); chain([[16.2, y, 2.4], [fx + 0.3, y, 2.15], [fx - 0.95, y - 0.05, 0.9], [fx - 0.85, y - 0.1, -0.9], [fx + 0.1, y - 0.1, -2.1]], 0.56 - i * 0.04, M.glove, lh); }
for (let i = 0; i < 4; i++) { const y = -5.9 - i * 1.48, fx = frontX(y); const k = new THREE.Mesh(new THREE.CapsuleGeometry(0.42, 0.55, 4, 10), M.pad); k.position.set(fx + 0.25, y + 0.05, 2.75); k.rotation.set(Math.PI / 2, 0, 0.1); lh.add(k); }
chain([[19.0, -6.0, 2.7], [16.4, -4.3, 2.3], [14.2, -3.9, 2.0], [12.6, -3.75, 1.85]], 0.62, M.glove, lh, 0.8);
const lcuff = new THREE.Mesh(new THREE.CylinderGeometry(2.5, 2.7, 3.0, 22), M.pad); lcuff.position.set(21.0, -12.4, 3.9); lcuff.rotation.set(-0.5, 0, Math.PI / 2 + 0.75); lcuff.visible = false; lh.add(lcuff);
const lsl = new THREE.Mesh(new THREE.CylinderGeometry(3.3, 3.8, 26, 24), M.sleeve); lsl.position.set(29.0, -21.0, 8.5); lsl.rotation.copy(lcuff.rotation); lh.add(lsl);

/* ---------- clarão e cápsulas ---------- */
function radialTex() { const c = document.createElement('canvas'); c.width = c.height = 128; const k = c.getContext('2d'); const g = k.createRadialGradient(64, 64, 0, 64, 64, 64); g.addColorStop(0, 'rgba(255,255,235,1)'); g.addColorStop(.25, 'rgba(255,210,110,.95)'); g.addColorStop(.6, 'rgba(255,140,30,.35)'); g.addColorStop(1, 'rgba(255,120,0,0)'); k.fillStyle = g; k.fillRect(0, 0, 128, 128); return new THREE.CanvasTexture(c); }
function starTex() { const c = document.createElement('canvas'); c.width = c.height = 128; const k = c.getContext('2d'); k.translate(64, 64); k.fillStyle = 'rgba(255,220,140,.9)'; k.beginPath(); for (let i = 0; i < 16; i++) { const a = i / 16 * Math.PI * 2, r = i % 2 ? 10 : 62; k.lineTo(Math.cos(a) * r, Math.sin(a) * r); } k.fill(); return new THREE.CanvasTexture(c); }
const flashMat = new THREE.SpriteMaterial({ map: radialTex(), depthWrite: false, transparent: true });
const starMat = new THREE.SpriteMaterial({ map: starTex(), depthWrite: false, transparent: true });
const flash = new THREE.Sprite(flashMat), star = new THREE.Sprite(starMat);
scene.add(flash, star);
const shells = [];
const shellGeo = new THREE.CylinderGeometry(0.45, 0.45, 1.9, 14);

const rig = new THREE.Group(); rig.add(pistol); scene.add(rig);

/* ---------- mão realista ("Mão" por Moustache_Cat, Sketchfab, CC BY 4.0) ---------- */
const HCFG = { s: 14, x: 26.7, y: -15.6, z: -3.6, rx: 0, ry: 0, rz: 0.95,
  idx: [0.55, 0.35, 0.2], idxZ: 0.5, mid: [1.3, 1.3, 0.6], ring: [1.3, 1.3, 0.6], pky: [1.25, 1.3, 0.6], th: [0.8, 0, 0, 0.6, 0, 0, 0.3, 0, 0] };
let HAND = null;
const FING = { idx: ['Bone015', 'Bone016', 'Bone017'], mid: ['Bone011', 'Bone012', 'Bone013'], ring: ['Bone007', 'Bone008', 'Bone009'], pky: ['Bone019', 'Bone020', 'Bone021'] };
new GLTFLoader().load('mao_m.glb', g => {
  const o = g.scene, hp = new THREE.Group(); hp.add(o); pistol.add(hp);
  const bones = {}, rest = {};
  o.traverse(n => { if (n.isBone) { const k = n.name.slice(0, 7); bones[k] = n; rest[k] = n.rotation.clone(); } if (n.isMesh) { n.frustumCulled = false; if (n.material) n.material.envMapIntensity = 0.5; } });
  HAND = { hp, bones, rest };
  rh.visible = false; lh.visible = false;
}, undefined, () => {});
function poseHand() {
  if (!HAND) return;
  const { hp, bones, rest } = HAND, C = HCFG;
  hp.scale.setScalar(C.s); hp.position.set(C.x, C.y, C.z); hp.rotation.set(C.rx, C.ry, C.rz, 'ZYX');
  for (const f in FING) FING[f].forEach((b, i) => { const n = bones[b]; if (n) { n.rotation.copy(rest[b]); n.rotation.x += C[f][i]; if (i === 0 && C[f + 'Z']) n.rotation.z += C[f + 'Z']; } });
  ['Bone002', 'Bone003', 'Bone004'].forEach((b, i) => { const n = bones[b]; if (n) { n.rotation.copy(rest[b]); n.rotation.x += C.th[i * 3]; n.rotation.y += C.th[i * 3 + 1]; n.rotation.z += C.th[i * 3 + 2]; } });
}
const REST = { x: 7, y: -1.8, z: -50, yaw: 0.3, pitch: -0.02 };
const sm = (a, b, x) => { const t = Math.max(0, Math.min(1, (x - a) / (b - a))); return t * t * (3 - 2 * t); };
let lastShots = 0, slideBack = 0, t = 0, flashT = 0;
const v3 = new THREE.Vector3();

function frameFn(S, dt, rel) {
  t += dt;
  const ins = S.insp > 0 ? 1 - S.insp / 2.6 : -1;
  const dep = S.deploy > 0 ? S.deploy / 0.55 : 0;
  let lhOff = 0, rx = 0, ry = 0, rz = 0, px = 0, py = 0, pz = 0, magOff = 0, magVis = true, slideOff = 0;
  if (S.shots !== lastShots) { if (S.shots > lastShots) { flashT = 0.05; slideBack = 1; spawnShell(); } lastShots = S.shots; }
  slideBack = Math.max(0, slideBack - dt * 14);
  slideOff = Math.min(1, slideBack * 1.6) * 2.6;
  if (S.ammo[0] === 0 && S.rel <= 0) slideOff = 2.6;
  if (S.rel > 0) {
    const p = 1 - S.rel / rel, tilt = sm(0, .16, p) * (1 - sm(.84, 1, p));
    rz = -tilt * 0.5; rx = tilt * 0.35; px = -tilt * 4; py = tilt * 9; pz = -tilt * 2;
    if (p > .18 && p < .42) magOff = sm(.18, .42, p) * 34;
    else if (p >= .42 && p < .54) magVis = false;
    else if (p >= .54 && p < .74) magOff = (1 - sm(.54, .74, p)) * 34;
    lhOff = sm(.12, .26, p) * (1 - sm(.62, .76, p));
    const b = sm(.78, .84, p) * (1 - sm(.86, .93, p));
    slideOff = Math.max(slideOff, b * 2.6);
  }
  if (ins >= 0) { const a = Math.sin(ins * Math.PI); rz = -a * 0.9 + Math.sin(ins * Math.PI * 2) * 0.25; ry = a * 0.5; px = -a * 3; py = a * 2.5; pz = a * 4; }
  const kick = S.kick;
  rx += kick * 0.22; pz += kick * 1.6; py += kick * 0.4;
  py -= dep * 14; rx -= dep * 0.6;
  py += Math.sin(t * 1.8) * 0.12; px += Math.sin(t * 0.9) * 0.1;
  rig.position.set(REST.x + px, REST.y + py, REST.z + pz);
  rig.rotation.set(REST.pitch + rx, REST.yaw + ry, rz, 'YXZ');
  if (K) { K.sl.position.copy(K.sl0).addScaledVector(K.dS, slideOff); K.mg.visible = magVis; K.mg.position.copy(K.mg0).addScaledVector(K.dM, magOff); hands.position.set(KCFG.hx, KCFG.hy, KCFG.hz); }
  else { slide.position.x = slideOff; mag.visible = magVis; v3.copy(MAG_DIR).multiplyScalar(magOff); mag.position.copy(v3); }
  lh.position.set(lhOff * 4, -lhOff * 30, lhOff * 6);
  poseHand();
  rig.updateMatrixWorld(true);
  const mz = K ? pistol.localToWorld(new THREE.Vector3(-0.8, KCFG.bore, 0)) : slide.localToWorld(MUZZLE.clone());
  flashT = Math.max(0, flashT - dt);
  const on = flashT > 0; flash.visible = star.visible = on;
  if (on) {
    const k = 0.7 + Math.random() * 0.6, dir = new THREE.Vector3(); rig.getWorldDirection(dir);
    flash.position.copy(mz).addScaledVector(dir, -1.2); flash.scale.setScalar(6 * k);
    star.position.copy(mz).addScaledVector(dir, -1.8); star.scale.setScalar(9 * k); starMat.rotation = Math.random() * 6;
    flashLight.position.copy(mz); flashLight.intensity = 260;
  } else flashLight.intensity = 0;
  for (let i = shells.length - 1; i >= 0; i--) {
    const s = shells[i]; s.life -= dt; s.v.y -= 140 * dt; s.m.position.addScaledVector(s.v, dt); s.m.rotation.x += s.r * dt; s.m.rotation.z += s.r * 0.7 * dt;
    if (s.life <= 0) { scene.remove(s.m); shells.splice(i, 1); }
  }
  renderer.render(scene, camera);
}
function spawnShell() {
  const m = new THREE.Mesh(shellGeo, M.brass); const p = PORT.clone(); pistol.localToWorld(p); m.position.copy(p); scene.add(m);
  shells.push({ m, life: 0.9, v: new THREE.Vector3(26 + Math.random() * 10, 26 + Math.random() * 10, 4 + Math.random() * 4), r: 18 + Math.random() * 10 });
}
function clear() { renderer.clear(); }
window.G3 = { frame: frameFn, clear, ready: true, REST, KCFG, HCFG };
