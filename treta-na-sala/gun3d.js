import * as THREE from './three.module.min.js';

const cv = document.getElementById('g3');
const renderer = new THREE.WebGLRenderer({ canvas: cv, alpha: true, antialias: true });
renderer.setPixelRatio(Math.min(2, devicePixelRatio || 1));
renderer.outputColorSpace = THREE.SRGBColorSpace;
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = 1.15;

const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(48, 1, 0.5, 200);
scene.add(new THREE.HemisphereLight(0xffffff, 0x5a5046, 1.7));
const key = new THREE.DirectionalLight(0xffffff, 2.2); key.position.set(6, 10, 8); scene.add(key);
const rim = new THREE.DirectionalLight(0xbcd2ff, 1.0); rim.position.set(8, 3, -10); scene.add(rim);
const flashLight = new THREE.PointLight(0xffb347, 0, 40, 2); scene.add(flashLight);

function resize() { const w = innerWidth, h = innerHeight; renderer.setSize(w, h, false); camera.aspect = w / h; camera.fov = w > h ? 48 : 64; camera.updateProjectionMatrix(); }
addEventListener('resize', resize); resize();

/* ---------- materiais ---------- */
const M = {
  slide: new THREE.MeshStandardMaterial({ color: 0x1e2024, metalness: 0.55, roughness: 0.42 }),
  slideDark: new THREE.MeshStandardMaterial({ color: 0x0b0c0e, metalness: 0.3, roughness: 0.6 }),
  frame: new THREE.MeshStandardMaterial({ color: 0x8a785a, metalness: 0.0, roughness: 0.82 }),
  frameDark: new THREE.MeshStandardMaterial({ color: 0x6e5f46, metalness: 0.0, roughness: 0.9 }),
  black: new THREE.MeshStandardMaterial({ color: 0x141517, metalness: 0.2, roughness: 0.7 }),
  dot: new THREE.MeshStandardMaterial({ color: 0xf2efe4, emissive: 0x444444, roughness: 0.4 }),
  glove: new THREE.MeshStandardMaterial({ color: 0x3a3e45, metalness: 0.0, roughness: 0.92 }),
  knuckle: new THREE.MeshStandardMaterial({ color: 0x3f434a, metalness: 0.0, roughness: 0.8 }),
  sleeve: new THREE.MeshStandardMaterial({ color: 0x4b5240, metalness: 0.0, roughness: 0.95 }),
  brass: new THREE.MeshStandardMaterial({ color: 0xc9a13b, metalness: 0.9, roughness: 0.3 })
};

function extrude(pts, depth, mat, holes, bevel = 0.18) {
  const s = new THREE.Shape(pts.map(p => new THREE.Vector2(p[0], p[1])));
  (holes || []).forEach(h => s.holes.push(new THREE.Path(h.map(p => new THREE.Vector2(p[0], p[1])))));
  const g = new THREE.ExtrudeGeometry(s, { depth, bevelEnabled: true, bevelThickness: bevel, bevelSize: bevel, bevelSegments: 3, curveSegments: 6 });
  g.translate(0, 0, -depth / 2);
  return new THREE.Mesh(g, mat);
}
function box(w, h, d, mat, x, y, z) { const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mat); m.position.set(x, y, z); return m; }

/* ---------- pistola (perfil em x = da boca do cano para trás, y para cima, z = largura) ---------- */
const pistol = new THREE.Group();

const slide = new THREE.Group();
slide.add(extrude([[0, 0.2], [0.35, 1.55], [17.9, 1.55], [18.6, 1.05], [18.6, -1.45], [0, -1.45]], 2.2, M.slide));
for (let i = 0; i < 8; i++) { const x = 15.3 + i * 0.36; slide.add(box(0.12, 2.5, 2.72, M.slideDark, x, 0.05, 0)); }
slide.add(box(3.2, 0.9, 0.05, M.slideDark, 10.4, 0.95, -1.36));
slide.add(box(3.2, 0.05, 1.2, M.slideDark, 10.4, 1.76, -0.6));
slide.add(box(0.9, 0.55, 2.0, M.black, 17.6, 1.98, 0));
slide.add(box(0.5, 0.2, 0.6, M.slideDark, 17.6, 2.05, 0));
slide.add(box(0.5, 0.6, 0.45, M.black, 0.9, 1.95, 0));
slide.add(box(0.12, 0.16, 0.16, M.dot, 0.62, 2.05, 0));
const bore = new THREE.Mesh(new THREE.CylinderGeometry(0.5, 0.5, 0.3, 20), M.slideDark); bore.rotation.z = Math.PI / 2; bore.position.set(-0.2, 0.25, 0); slide.add(bore);
pistol.add(slide);

const frame = extrude([
  [0.9, -1.45], [18.5, -1.45], [19.5, -2.0], [21.3, -11.9], [20.7, -12.3], [15.3, -12.5], [14.7, -11.6],
  [14.3, -9.6], [13.7, -8.8], [13.6, -7.4], [13.0, -6.6], [12.8, -5.4], [12.4, -4.2], [12.1, -5.9],
  [8.6, -5.9], [7.7, -5.0], [7.6, -3.0], [1.0, -3.0]
], 2.0, M.frame, [[[8.7, -3.25], [11.7, -3.25], [11.4, -5.1], [8.9, -5.1]]]);
pistol.add(frame);
for (let i = 0; i < 4; i++) pistol.add(box(0.5, 0.35, 2.42, M.frameDark, 2.2 + i * 1.1, -2.6, 0));
const trig = extrude([[10.3, -3.2], [10.8, -3.2], [10.6, -4.2], [10.9, -4.9], [10.5, -4.9], [10.2, -4.1]], 0.5, M.black, null, 0.06);
pistol.add(trig);
pistol.add(box(1.0, 0.35, 2.5, M.black, 12.2, -1.7, 0));
pistol.add(box(0.6, 0.35, 2.5, M.black, 13.6, -1.75, 0));

const mag = new THREE.Group();
mag.add(extrude([[15.6, -3.2], [19.5, -3.2], [21.0, -12.0], [15.6, -12.0]], 1.6, M.black, null, 0.1));
mag.add(extrude([[15.0, -12.2], [21.1, -12.0], [21.3, -13.3], [15.2, -13.5]], 2.3, M.black, null, 0.15));
pistol.add(mag);
const MAG_DIR = new THREE.Vector3(0.17, -1, 0).normalize();

pistol.rotation.y = -Math.PI / 2;
const MUZZLE = new THREE.Vector3(-0.6, 0.25, 0);
const PORT = new THREE.Vector3(10.4, 1.4, -1.3);

/* ---------- mãos ---------- */
const hands = new THREE.Group();
function cap(r, len, mat, x, y, z, rx, ry, rz) { const m = new THREE.Mesh(new THREE.CapsuleGeometry(r, len, 6, 12), mat); m.position.set(x, y, z); m.rotation.set(rx || 0, ry || 0, rz || 0); return m; }
const palm = new THREE.Mesh(new THREE.SphereGeometry(1, 20, 16), M.glove); palm.scale.set(3.2, 4.6, 2.2); palm.position.set(19.5, -7.2, -1.7); palm.rotation.z = -0.18; hands.add(palm);
for (let i = 0; i < 3; i++) { const y = -6.3 - i * 1.75; hands.add(cap(0.78, 3.3, M.glove, 14.2 + i * 0.25, y, -0.2, Math.PI / 2, 0, 0.1)); hands.add(cap(0.42, 0.6, M.knuckle, 14.0 + i * 0.25, y + 0.2, -1.7, Math.PI / 2, 0, 0)); }
hands.add(cap(0.75, 4.2, M.glove, 15.2, -3.9, 1.45, 0, 0, Math.PI / 2 + 0.25));
hands.add(cap(0.72, 2.8, M.glove, 10.6, -4.2, -0.5, Math.PI / 2, 0, 0.2));
const lh = new THREE.Group(); hands.add(lh);
const lpalm = new THREE.Mesh(new THREE.CapsuleGeometry(2.2, 3.4, 6, 16), M.glove); lpalm.scale.set(1, 1, 0.5); lpalm.position.set(17.2, -8.4, 1.9); lpalm.rotation.z = 0.25; lh.add(lpalm);
for (let i = 0; i < 4; i++) { const y = -6.2 - i * 1.45; lh.add(cap(0.62, 2.6, M.glove, 13.4 + i * 0.3, y, 1.0, Math.PI / 2, 0.35, 0.1)); lh.add(cap(0.34, 0.5, M.knuckle, 13.1 + i * 0.3, y + 0.15, 2.1, Math.PI / 2, 0, 0)); }
lh.add(cap(0.7, 3.4, M.glove, 14.6, -4.6, 1.6, 0, 0, Math.PI / 2 + 0.2));
const sleeveR = new THREE.Mesh(new THREE.CylinderGeometry(3.2, 3.6, 22, 20), M.sleeve); sleeveR.position.set(30.5, -12.5, -3.2); sleeveR.rotation.set(0.15, 0, Math.PI / 2 + 0.55); hands.add(sleeveR);
const cuffR = new THREE.Mesh(new THREE.CylinderGeometry(2.9, 3.2, 2.2, 20), M.glove); cuffR.position.set(22.0, -8.8, -2.2); cuffR.rotation.copy(sleeveR.rotation); hands.add(cuffR);
const sleeveL = new THREE.Mesh(new THREE.CylinderGeometry(3.0, 3.4, 22, 20), M.sleeve); sleeveL.position.set(27.5, -16, 6.5); sleeveL.rotation.set(-0.5, 0, Math.PI / 2 + 0.75); lh.add(sleeveL);
pistol.add(hands);

/* ---------- clarão e cápsulas ---------- */
function radialTex() { const c = document.createElement('canvas'); c.width = c.height = 128; const k = c.getContext('2d'); const g = k.createRadialGradient(64, 64, 0, 64, 64, 64); g.addColorStop(0, 'rgba(255,255,235,1)'); g.addColorStop(.25, 'rgba(255,210,110,.95)'); g.addColorStop(.6, 'rgba(255,140,30,.35)'); g.addColorStop(1, 'rgba(255,120,0,0)'); k.fillStyle = g; k.fillRect(0, 0, 128, 128); return new THREE.CanvasTexture(c); }
function starTex() { const c = document.createElement('canvas'); c.width = c.height = 128; const k = c.getContext('2d'); k.translate(64, 64); k.fillStyle = 'rgba(255,220,140,.9)'; k.beginPath(); for (let i = 0; i < 16; i++) { const a = i / 16 * Math.PI * 2, r = i % 2 ? 10 : 62; k.lineTo(Math.cos(a) * r, Math.sin(a) * r); } k.fill(); return new THREE.CanvasTexture(c); }
const flashMat = new THREE.SpriteMaterial({ map: radialTex(), blending: THREE.NormalBlending, depthWrite: false, transparent: true });
const starMat = new THREE.SpriteMaterial({ map: starTex(), blending: THREE.NormalBlending, depthWrite: false, transparent: true });
const flash = new THREE.Sprite(flashMat), star = new THREE.Sprite(starMat);
scene.add(flash, star);
const shells = [];
const shellGeo = new THREE.CylinderGeometry(0.45, 0.45, 1.9, 12);

const rig = new THREE.Group();
rig.add(pistol);
scene.add(rig);
pistol.scale.setScalar(1);

/* posição de repouso: arma à direita/embaixo, cano apontando para o centro */
const REST = { x: 7.8, y: -4.4, z: -44, yaw: 0.32, pitch: 0.02 };
const v3 = new THREE.Vector3();
const sm = (a, b, x) => { const t = Math.max(0, Math.min(1, (x - a) / (b - a))); return t * t * (3 - 2 * t); };
let lastShots = 0, slideBack = 0, t = 0, flashT = 0;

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
    const p = 1 - S.rel / rel;
    const tilt = sm(0, .16, p) * (1 - sm(.84, 1, p));
    rz = -tilt * 0.5; rx = tilt * 0.35; px = -tilt * 4; py = tilt * 9; pz = -tilt * 2;
    if (p > .18 && p < .42) magOff = sm(.18, .42, p) * 34;
    else if (p >= .42 && p < .54) magVis = false;
    else if (p >= .54 && p < .74) magOff = (1 - sm(.54, .74, p)) * 34;
    lhOff = sm(.12, .26, p) * (1 - sm(.62, .76, p));
    const b = sm(.78, .84, p) * (1 - sm(.86, .93, p));
    slideOff = Math.max(slideOff, b * 2.6);
    if (p > .78 && p < .86) slideOff = Math.max(slideOff, 2.6);
  }
  if (ins >= 0) {
    const a = Math.sin(ins * Math.PI);
    rz = -a * 0.9 + Math.sin(ins * Math.PI * 2) * 0.25; ry = a * 0.5; px = -a * 3; py = a * 2.5; pz = a * 4;
  }
  const kick = S.kick;
  rx += kick * 0.22; pz += kick * 1.6; py += kick * 0.4;
  py -= dep * 14; rx -= dep * 0.6;
  py += Math.sin(t * 1.8) * 0.12; px += Math.sin(t * 0.9) * 0.1;

  rig.position.set(REST.x + px, REST.y + py, REST.z + pz);
  rig.rotation.set(REST.pitch + rx, REST.yaw + ry, rz, 'YXZ');
  slide.position.x = slideOff;
  mag.visible = magVis;
  lh.position.set(lhOff * 4, -lhOff * 30, lhOff * 6);
  v3.copy(MAG_DIR).multiplyScalar(magOff); mag.position.copy(v3);

  rig.updateMatrixWorld(true);
  const mz = MUZZLE.clone(); slide.localToWorld(mz);
  flashT = Math.max(0, flashT - dt);
  const on = flashT > 0;
  flash.visible = star.visible = on;
  if (on) {
    const k = 0.7 + Math.random() * 0.6;
    const dir = new THREE.Vector3(); rig.getWorldDirection(dir);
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
  const m = new THREE.Mesh(shellGeo, M.brass);
  const p = PORT.clone(); pistol.localToWorld(p); m.position.copy(p);
  scene.add(m);
  shells.push({ m, life: 0.9, v: new THREE.Vector3(26 + Math.random() * 10, 26 + Math.random() * 10, 4 + Math.random() * 4), r: 18 + Math.random() * 10 });
}
function clear() { renderer.clear(); }
window.G3 = { frame: frameFn, clear, ready: true, REST };
