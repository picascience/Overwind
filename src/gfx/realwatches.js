// Les trois montres modelées d'après de vraies montres : la verte, la noire étoilée, le bracelet alarme.
import * as THREE from 'three';
import { toCreasedNormals } from 'three/addons/utils/BufferGeometryUtils.js';
import { TAU, at, box, cyl, lathe, merge, gear, poly } from './geo.js';

// phase réelle de la lune, 0 = nouvelle lune, 0.5 = pleine lune
export const moonPhase = (d = new Date()) => (((d.getTime() / 86400000 - 10962.76) / 29.530588) % 1 + 1) % 1;

// boîtier galbé : la carrure et les cornes ne font qu'une pièce
export function tonneau({ w = 1.03, end = 0.66, L = 1.2, h = 0.26, gap = 0.5, notch = 0.95, y = -0.2, drop = 0.42, bevel = 0.045 }) {
  const side = [], N = 26; for (let i = 0; i <= N; i++) { const z = -L + 2 * L * i / N, k = Math.abs(z) / L; side.push([w - (w - end) * k ** 2.3, z]); }
  const pts = [...side, [gap, L], [gap, notch], [-gap, notch], [-gap, L], ...side.map(([x, z]) => [-x, -z]), [-gap, -L], [-gap, -notch], [gap, -notch], [gap, -L]];
  const s = new THREE.Shape(pts.map(p => new THREE.Vector2(...p))); const ho = new THREE.Path(); ho.absarc(0, 0, 0.93, 0, TAU, true); s.holes.push(ho); const g = new THREE.ExtrudeGeometry(s, { curveSegments: 48, depth: h, bevelEnabled: true, bevelSize: bevel, bevelThickness: bevel, bevelSegments: 3, steps: 1 }); g.rotateX(-Math.PI / 2); g.translate(0, y, 0);
  const p = g.attributes.position; for (let i = 0; i < p.count; i++) { const z = Math.abs(p.getZ(i)); if (z > 0.6) p.setY(i, p.getY(i) - drop * (z - 0.6) ** 1.7); } const q = toCreasedNormals(g, 0.55); q.clearGroups(); return q;
}
const texCanvas = (w, h, f) => { const c = document.createElement('canvas'); c.width = w; c.height = h; f(c.getContext('2d'), w, h); const t = new THREE.CanvasTexture(c); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.anisotropy = 8; return t; };
let _brush; const brushTex = () => _brush ||= texCanvas(256, 256, (g, w, h) => { g.fillStyle = '#a0a0a0'; g.fillRect(0, 0, w, h); for (let i = 0; i < 1400; i++) { const v = 110 + Math.random() * 130 | 0; g.fillStyle = `rgba(${v},${v},${v},.35)`; g.fillRect(Math.random() * w, 0, 0.6 + Math.random(), h); } });
let _weave; const weaveTex = () => _weave ||= texCanvas(256, 256, (g, w) => { // losanges tressés, comme le bracelet
  const n = 4, s = w / n; g.fillStyle = 'rgb(128,128,255)'; g.fillRect(0, 0, w, w);
  for (let j = -1; j <= n * 2; j++) for (let i = -1; i <= n; i++) { const x = (i + (j % 2 ? 0.5 : 0)) * s + s / 2, y = j * s / 2, a = j % 2; const q = g.createLinearGradient(x - s / 2, y, x + s / 2, y); q.addColorStop(0, a ? 'rgb(70,96,236)' : 'rgb(150,64,232)'); q.addColorStop(1, a ? 'rgb(128,150,250)' : 'rgb(188,120,240)'); g.fillStyle = q; g.beginPath(); g.moveTo(x - s / 2, y); g.lineTo(x, y - s / 2); g.lineTo(x + s / 2, y); g.lineTo(x, y + s / 2); g.fill(); }
});
// chiffres romains en relief
function roman(s, h, y) {
  const w = { I: 0.4, V: 0.8, X: 0.8 }, k = h * 0.62, tot = [...s].reduce((a, c) => a + w[c] * k, 0); let x = -tot / 2; const o = []; const bar = (cx, len, ry, th) => o.push(at(box(th, 0.03, len, 0.006), cx, y, 0, 0, ry, 0));
  for (const c of s) { const W = w[c] * k, m = x + W / 2, d = k * 0.27, a = Math.atan(2 * d / h * (c === 'X' ? 1 : 0.5) * (c === 'X' ? 1 : 1)); if (c === 'I') bar(m, h, 0, 0.032); else if (c === 'V') { bar(m - d / 2, h, Math.atan(d / h), 0.034); bar(m + d / 2, h, -Math.atan(d / h), 0.018); } else { bar(m, h, a * 0.9, 0.034); bar(m, h, -a * 0.9, 0.018); } x += W; }
  return merge(o);
}
const sword = (len, w, tail, tw = w * 0.8, h = 0.022) => poly([[-tw / 2, -tail], [tw / 2, -tail], [tw / 2, 0], [w / 2, len * 0.16], [w / 2, len * 0.9], [0, len], [-w / 2, len * 0.9], [-w / 2, len * 0.16], [-tw / 2, 0]], h, 0.006);
const inlay = (len, w, a, b) => at(poly([[-w / 2, len * a], [w / 2, len * a], [w / 2, len * b], [-w / 2, len * b]], 0.004, 0.001), 0, 0.03, 0);

export const REAL = ({ C, metal, plast, lit, glow, canvas, text, ticks, radial, sunray, fluted, crown, disc, crystalMat, Y }) => {
  const brushed = (c, r, hd) => hd ? new THREE.MeshPhysicalMaterial({ color: C(c), metalness: 1, roughness: r, roughnessMap: brushTex(), anisotropy: 0.85, anisotropyRotation: Math.PI / 2, envMapIntensity: 0.42 }) : metal(c, r);
    return {
    emeraude(b) {
      const hd = b.hd, pol = metal('#c3c8ce', hd ? 0.14 : 0.16, { envMapIntensity: hd ? 0.45 : 0.8 }), bru = brushed('#a4a9b0', 0.36, hd), dark = metal('#8d9298', 0.16);
      b.add(pol, tonneau({ h: 0.21, y: -0.15 }), ...crown(1.13, 0.115)); b.add(pol, lathe([[0.86, 0.02], [0.99, 0.02], [1.0, 0.15], [0.9, 0.15]], b.hd ? 120 : 56));
      b.add(metal('#f3f5f7', hd ? 0.05 : 0.1, { flatShading: true, envMapIntensity: 0.8 }), fluted(0.895, 1.0, 0.145, 0.245, hd ? 100 : 72));
      b.add(metal('#cfd5d8', 0.22), lathe([[0.895, 0.235], [0.88, 0.245], [0.865, 0.235]], b.hd ? 120 : 56)); b.add(dark, lathe([[0.866, 0.235], [0.85, Y - 0.005]], b.hd ? 120 : 56)); // joint puis rehaut
      const num = i => String(i * 5 || 60).padStart(2, '0');
      const dm = sunray(new THREE.MeshStandardMaterial({ metalness: 0.62, roughness: hd ? 0.27 : 0.34 }), hd ? 2.1 : 2.4, '#d8ffdf');
      b.dial(canvas(g => {
        radial(g, '#0f7a3a', '#07401f', 1); const ink = '#e9f4ea';
        for (let i = 0; i < 60; i++) { const near = i % 5; if (near === 0) continue; g.save(); g.rotate(i / 60 * TAU); g.fillStyle = ink; const side = near === 1 || near === 4; g.fillRect(side ? (near === 1 ? -0.012 : 0.006) : -0.003, side ? -0.965 : -0.955, 0.006, side ? 0.055 : 0.045); g.restore(); }
        for (let i = 0; i < 12; i++) { const a = i / 12 * TAU; text(g, num(i), Math.sin(a) * 0.935, -Math.cos(a) * 0.935, 0.066, ink, 500, 6, a + (i > 3 && i < 9 ? Math.PI : 0)); }
        g.save(); g.scale(1.22, 1); text(g, 'OVERWIND', 0, -0.4, 0.092, '#f2f6f2', 650, 4); g.restore();
        g.save(); g.translate(0, 0.42); g.scale(0.00078, 0.00078); g.font = '600 100px "Times New Roman", serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillStyle = '#e6eee6'; g.fillText('WR 50M', 0, 0); g.restore();
        for (const s of [-1, 1]) text(g, s < 0 ? 'FAIT PAR' : 'LE CODE', s * 0.155, 0.957, 0.026, ink, 500, 2);
        g.fillStyle = '#04140a'; g.fillRect(0.475, -0.095, 0.215, 0.19); g.fillStyle = '#e9ecea'; g.fillRect(0.5, -0.07, 0.165, 0.14); text(g, String(new Date().getDate()), 0.5825, 0.006, 0.135, '#15181a', 560, 2);
      }, hd ? 2048 : 512), dm, 0.852);
      const idx = metal('#f4f6f8', hd ? 0.05 : 0.1), B = (len, w, r, o, i) => at(at(box(w, 0.045, len, 0.016, 2), o, 0, -r), 0, Y + 0.022, 0, 0, -i / 12 * TAU);
      const l = []; for (let i = 0; i < 12; i++) { if (i === 3) l.push(B(0.085, 0.034, 0.665, -0.03, 3), B(0.085, 0.034, 0.665, 0.03, 3)); else if (i % 3 === 0) l.push(B(0.2, 0.038, 0.63, -0.032, i), B(0.2, 0.038, 0.63, 0.032, i)); else l.push(B(0.18, 0.04, 0.635, 0, i)); } b.add(idx, ...l);
      const fx = 0.496, fw = 0.206, fh = 0.182; b.add(idx, ...[-1, 1].flatMap(s => [at(box(fw, 0.03, 0.017, 0.004), fx, Y + 0.012, s * fh / 2), at(box(0.017, 0.03, fh, 0.004), fx + s * fw / 2, Y + 0.012, 0)])); // cadre du dateur
      const hm = metal('#eceff2', hd ? 0.06 : 0.1), lu = plast('#f1f5ee', 0.5, { emissive: C('#bfe8c8'), emissiveIntensity: 0.22 });
      b.hands([sword(0.5, 0.082, 0.15, 0.036), hm, inlay(0.5, 0.046, 0.36, 0.86), lu], [sword(0.72, 0.074, 0.18, 0.034), hm, inlay(0.72, 0.04, 0.27, 0.9), lu], [merge([sword(0.78, 0.014, 0.05, 0.014, 0.008), sword(0.0, 0.03, 0.22, 0.03, 0.01)]), hm]);
      b.cr = 0.872; b.w = 0.98; b.strap('oyster', bru, pol);
    },

    etoilee(b) {
      const hd = b.hd, blk = metal('#1b1c20', 0.17), blk2 = brushed('#25262b', 0.36, hd), au = metal('#f0cd84', hd ? 0.1 : 0.18), au2 = metal('#d8ab55', 0.24);
      b.add(blk, tonneau({ w: 1.05, end: 0.74, L: 1.24, h: 0.27, gap: 0.54, notch: 0.98 }), ...crown(1.2, 0.12)); for (const s of [-1, 1]) { const a = s * 0.55; b.add(blk, at(cyl(0.085, 0.085, 0.2, 20), Math.cos(a) * 1.16, 0, Math.sin(a) * 1.16, 0, -a, Math.PI / 2), at(gear(0.1, 16, 0.1, { hole: 0, depth: 0.1, bevel: 0.008 }), Math.cos(a) * 1.27, 0, Math.sin(a) * 1.27, 0, -a, Math.PI / 2)); }
      // lunette à vagues : plate sous les chiffres, creusée entre eux
      const R = a => { const k = ((a / TAU * 6) % 1 + 1) % 1, d = Math.min(k, 1 - k); return d < 0.2 ? 1.075 : 1.03 + 0.045 * Math.abs(Math.cos((k - 0.2) / 0.6 * Math.PI * 3)); };
      const NB = b.hd ? 240 : 96, sh = new THREE.Shape(); for (let i = 0; i <= NB; i++) { const a = i / NB * TAU, r = R(a + TAU / 4); i ? sh.lineTo(Math.cos(a) * r, Math.sin(a) * r) : sh.moveTo(r, 0); } const ho = new THREE.Path(); ho.absarc(0, 0, 0.845, 0, TAU, true); sh.holes.push(ho);
      const bz = new THREE.ExtrudeGeometry(sh, { depth: 0.09, bevelEnabled: true, bevelSize: 0.022, bevelThickness: 0.025, bevelSegments: b.hd ? 3 : 1, curveSegments: b.hd ? 90 : 48 }); bz.rotateX(-Math.PI / 2); bz.translate(0, 0.125, 0); b.add(blk, bz);
      const nt = canvas(g => { for (let i = 0; i < 6; i++) { const a = i / 6 * TAU; text(g, String(i * 10 || 60), Math.sin(a) * 0.885, -Math.cos(a) * 0.885, 0.125, '#ffffff', 600, 4, a); } }, hd ? 1024 : 512); b.add(new THREE.MeshStandardMaterial({ map: nt, transparent: true, color: C('#f2efe6'), roughness: 0.5, polygonOffset: true, polygonOffsetFactor: -2, emissive: C('#ffffff'), emissiveMap: nt, emissiveIntensity: 0.12, alphaTest: 0.25 }), new THREE.RingGeometry(0.85, 1.075, 96, 1).rotateX(-Math.PI / 2).translate(0, 0.2405, 0));
      { const g = b.bins.get([...b.bins.keys()].at(-1))[0], p = g.attributes.position, u = g.attributes.uv; for (let i = 0; i < p.count; i++) u.setXY(i, p.getX(i) / 1.075 / 2 + 0.5, -p.getZ(i) / 1.075 / 2 + 0.5); }
      // rehaut gris avec points lumineux
      b.add(plast('#3a3d45', 0.42, { metalness: 0.5 }), lathe([[0.845, 0.21], [0.735, Y + 0.012]], b.hd ? 120 : 56)); b.add(plast('#c9ccd2', 0.5), ...[...Array(60)].filter((_, i) => i % 5).map((_, k) => { const i = Math.floor(k / 4) * 5 + k % 4 + 1; return at(at(box(0.007, 0.006, 0.05, 0.002), 0, 0, -0.79, 0.83), 0, Y + 0.066, 0, 0, -i / 60 * TAU); }));
      const lum = lit('#f2fbe8', 0.4); b.add(lum, ...[...Array(12)].map((_, i) => at(new THREE.SphereGeometry(0.022, b.hd ? 14 : 8, b.hd ? 8 : 4, 0, TAU, 0, Math.PI / 2), Math.sin(i / 12 * TAU) * 0.79, Y + 0.062, -Math.cos(i / 12 * TAU) * 0.79)));
      let s = 11; const rn = () => (s = (s * 16807) % 2147483647) / 2147483647; const SUB = [[0, -0.36], [-0.375, 0.02], [0.375, 0.02], [0, 0.4]], sr = 0.225;
      const stars = []; for (let i = 0; i < 420; i++) { const a = rn() * TAU, r = 0.22 + Math.sqrt(rn()) * 0.74, x = Math.cos(a) * r, y = Math.sin(a) * r; if (Math.sin(a * 5 + 0.8) * 0.5 + rn() < 0.55 || SUB.some(q => Math.hypot(x * 0.74 - q[0], y * 0.74 - q[1]) < sr + 0.02)) continue; stars.push([x, y, rn()]); }
      const star = (g, x, y, r, n, k) => { g.beginPath(); for (let i = 0; i < n * 2; i++) { const a = i / (n * 2) * TAU - TAU / 4, q = i % 2 ? r * k : r; g.lineTo(x + Math.cos(a) * q, y + Math.sin(a) * q); } g.fill(); };
      const drawStars = g => { g.fillStyle = '#ffffff'; for (const [x, y, k] of stars) k < 0.55 ? (g.beginPath(), g.arc(x, y, 0.0045 + k * 0.008, 0, TAU), g.fill()) : k < 0.8 ? star(g, x, y, 0.017, 5, 0.42) : star(g, x, y, 0.03, 4, 0.2); };
      const em = canvas(g => { g.fillStyle = '#000'; g.fillRect(-1, -1, 2, 2); drawStars(g); }, hd ? 1024 : 512); const dm = new THREE.MeshStandardMaterial({ metalness: 0.5, roughness: 0.3, emissive: C('#cdd8ff'), emissiveMap: em, emissiveIntensity: 0.55 });
      b.anim.push(t => { dm.emissiveIntensity = 0.5 + 0.28 * Math.sin(t * 1.7) + 0.1 * Math.sin(t * 5.3); });
      b.dial(canvas(g => { radial(g, '#17181d', '#050608', 1); drawStars(g); g.strokeStyle = 'rgba(255,255,255,.1)'; g.lineWidth = 0.05; g.beginPath(); g.arc(0, 0, 0.66, 0, TAU); g.stroke(); for (let i = 1; i < 12; i++) if (i !== 6 && i !== 3 && i !== 9) text(g, String(i * 5).padStart(2, '0'), Math.sin(i / 12 * TAU) * 0.665, -Math.cos(i / 12 * TAU) * 0.665, 0.055, '#d9dce4', 500, 0, i / 12 * TAU + (i > 3 && i < 9 ? Math.PI : 0)); }, hd ? 2048 : 512), dm, 0.74);
      for (const i of [0, 2, 4, 6, 8, 10]) b.add(au, at(at(roman(['XII', 0, 'II', 0, 'IIII', 0, 'VI', 0, 'VIII', 0, 'X'][i], 0.15, Y + 0.018), 0, 0, -0.655), 0, 0, 0, 0, -i / 12 * TAU));
      const dia = new THREE.MeshStandardMaterial({ color: C('#ffffff'), metalness: 1, roughness: 0.02, flatShading: true, envMapIntensity: 2.6, emissive: C('#8fa4ff'), emissiveIntensity: 0.12 });
      for (const i of [1, 3, 5, 7, 9, 11]) { const a = -i / 12 * TAU; b.add(au, at(at(cyl(0.05, 0.058, 0.028, 6), 0, 0, -0.655), 0, Y + 0.014, 0, 0, a), at(at(poly([[-0.034, 0], [0.034, 0], [0, 0.07]], 0.018, 0.004), 0, 0, -0.695), 0, Y, 0, 0, a)); b.add(dia, at(at(new THREE.SphereGeometry(0.04, 8, 4, 0, TAU, 0, Math.PI / 2), 0, 0, -0.655), 0, Y + 0.026, 0, 0, a, 0)); }
      // quatre sous-cadrans
      const sub = (k, draw) => { const [x, z] = SUB[k]; const m = sunray(new THREE.MeshStandardMaterial({ metalness: 0.55, roughness: 0.35, map: canvas(draw, hd ? 512 : 256) }), 1.4, '#aab4d8'); b.add(m, at(disc(sr, Y + 0.004, 64), x, 0, z)); b.add(au, at(new THREE.TorusGeometry(sr, 0.011, b.hd ? 10 : 5, b.hd ? 72 : 36), x, Y + 0.008, z, Math.PI / 2)); };
      const bg = g => { g.fillStyle = '#101116'; g.fillRect(-1, -1, 2, 2); }; const lab = (g, L) => { ticks(g, 60, 0.86, 0.94, 0.012, '#c9ccd4'); ticks(g, 12, 0.82, 0.94, 0.022, '#ffffff'); L.forEach((q, i) => text(g, q, Math.sin(i / 4 * TAU) * 0.6, -Math.cos(i / 4 * TAU) * 0.6, 0.34, '#f1f1f4', 500)); };
      sub(1, g => { bg(g); lab(g, ['60', '15', '30', '45']); }); sub(2, g => { bg(g); lab(g, ['12', '3', '6', '9']); });
      sub(3, g => { bg(g); text(g, 'SEC', 0, -0.55, 0.24, '#e8e8ee', 500, 6); });
      sub(0, g => { // la vraie phase de la lune du jour
        const q = g.createLinearGradient(0, -1, 0, 0.3); q.addColorStop(0, '#141338'); q.addColorStop(1, '#2d2a6a'); g.fillStyle = q; g.fillRect(-1, -1, 2, 2); let z = 5; const r = () => (z = (z * 16807) % 2147483647) / 2147483647; g.fillStyle = '#dfe4ff'; for (let i = 0; i < 34; i++) star(g, r() * 1.8 - 0.9, r() * 1.1 - 0.95, 0.015 + r() * 0.03, 4, 0.3);
        const p = moonPhase(), R2 = 0.33, cy = -0.33, k = Math.cos(p * TAU); g.fillStyle = '#3a3766'; g.beginPath(); g.arc(0, cy, R2, 0, TAU); g.fill(); g.save(); g.translate(0, cy); if (p > 0.5) g.scale(-1, 1); g.fillStyle = '#f3cf86'; g.beginPath(); g.arc(0, 0, R2, -TAU / 4, TAU / 4); g.ellipse(0, 0, Math.abs(k) * R2, R2, 0, TAU / 4, -TAU / 4, k > 0); g.fill(); g.restore();
        g.fillStyle = '#0d0e13'; g.beginPath(); g.moveTo(-1, 0.02); g.bezierCurveTo(-0.6, -0.18, -0.4, 0.12, 0, 0.12); g.bezierCurveTo(0.4, 0.12, 0.6, -0.18, 1, 0.02); g.lineTo(1, 1); g.lineTo(-1, 1); g.fill(); g.save(); g.translate(0, 0.38); g.scale(0.0026, 0.0026); g.font = 'italic 600 100px Georgia, serif'; g.textAlign = 'center'; g.fillStyle = '#f4f2ea'; g.fillText('Overwind', 0, 0); g.restore();
      });
      const lh = lit('#fbf6e6', 0.28), thin = (len, tail = 0.05) => sword(len, 0.034, tail, 0.012, 0.01);
      const h1 = b.part(au, thin(0.17)), h2 = b.part(au, thin(0.14)), sd = b.part(plast('#e9e9f0', 0.5), merge([...Array(36)].map((_, i) => at(at(box(0.004, 0.004, i % 3 ? 0.02 : 0.034, 0.001), 0, 0, -0.17), 0, 0, 0, 0, i / 36 * TAU)))); h1.position.set(SUB[1][0], Y + 0.02, SUB[1][1]); h2.position.set(SUB[2][0], Y + 0.02, SUB[2][1]); sd.position.set(SUB[3][0], Y + 0.009, SUB[3][1]); b.add(plast('#ffffff', 0.4), at(poly([[-0.028, 0.02], [0.028, 0.02], [0, -0.03]], 0.004, 0.001), SUB[3][0], Y + 0.012, SUB[3][1]));
      b.anim.push((t, o) => { const d = o.now || 0; h1.rotation.y = -((d / 3600) % 1) * TAU; h2.rotation.y = -((d / 43200) % 1) * TAU; sd.rotation.y = -(((o.sec ?? d) / 60) % 1) * TAU; });
      b.hands([sword(0.44, 0.1, 0.07, 0.03), au, inlay(0.44, 0.058, 0.2, 0.86), lh], [sword(0.63, 0.085, 0.08, 0.03), au, inlay(0.63, 0.046, 0.16, 0.88), lh], [merge([sword(0.7, 0.014, 0.04, 0.014, 0.008), sword(0, 0.028, 0.24, 0.028, 0.01)]), au2], 0.012);
      b.cr = 0.85; b.crystal = '#1d2850'; b.w = 1.04; b.strap('oyster', blk, blk2);
    },

    vibrante(b) {
      const col = '#e05bff', wv = weaveTex().clone(); wv.repeat.set(2.4, 2.4); wv.needsUpdate = true;
      const fab = new THREE.MeshPhysicalMaterial({ color: C('#1a1e2b'), roughness: 0.46, metalness: 0.12, normalMap: wv, normalScale: new THREE.Vector2(1.5, 1.5), sheen: b.hd ? 0.6 : 0, sheenRoughness: 0.4, sheenColor: C('#6f86c8') }), edge = metal('#4b4f59', 0.34);
      // corps continu : une lame bombée qui se fond dans le bracelet
      const NX = 28, NZ = 56, Lz = 1.24, half = z => 0.6 - 0.1 * Math.max(0, Math.abs(z) / Lz - 0.35) ** 1.4 * 1.8, top = (x, z) => 0.25 - 0.3 * (z / Lz) ** 2 - 0.1 * Math.abs(x) ** 3.2; const pos = [], uv = [], ix = [];
      for (let j = 0; j <= NZ; j++) for (let i = 0; i <= NX; i++) { const u = i / NX * 2 - 1, z = (j / NZ * 2 - 1) * Lz; pos.push(u * half(z), top(u, z), z); uv.push(u * 0.5 + 0.5, z * 0.83); if (i < NX && j < NZ) { const a = j * (NX + 1) + i; ix.push(a, a + NX + 1, a + 1, a + 1, a + NX + 1, a + NX + 2); } }
      const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2)); g.setIndex(ix); g.computeVertexNormals(); b.add(fab, g);
      const wall = []; for (const s of [-1, 1]) for (let j = 0; j < NZ; j++) { const z0 = (j / NZ * 2 - 1) * Lz, z1 = ((j + 1) / NZ * 2 - 1) * Lz, x0 = s * half(z0), x1 = s * half(z1), t0 = top(1, z0), t1 = top(1, z1), h = 0.27, A = [x0, t0, z0], B = [x1, t1, z1], c = [x0 * 0.94, t0 - h, z0], d = [x1 * 0.94, t1 - h, z1]; wall.push(...(s > 0 ? [A, B, c, B, d, c] : [B, A, d, A, c, d]).flat()); }
      const w = new THREE.BufferGeometry(); w.setAttribute('position', new THREE.Float32BufferAttribute(wall, 3)); w.setAttribute('uv', new THREE.Float32BufferAttribute(new Float32Array(wall.length / 3 * 2), 2)); w.computeVertexNormals(); b.add(edge, w, at(box(0.98, 0.05, 2.1, 0.02), 0, -0.13, 0)); b.add(edge, ...[-0.22, 0.12].map(z => at(box(0.05, 0.08, 0.2, 0.02, 2), -0.62, 0.05, z)));
      // écran caché : les diodes brillent à travers le tissage
      const cv = document.createElement('canvas'); cv.width = 256; cv.height = 512; const x = cv.getContext('2d'), tx = new THREE.CanvasTexture(cv); tx.colorSpace = THREE.SRGBColorSpace; tx.anisotropy = 8;
      const F = ['01110100011000110001100011000101110', '00100011000010000100001000010001110', '01110100010000100110010001000011111', '01110100010000100110000011000101110', '00010001100101010010111110001000010', '11111100001111000001000011000101110', '01110100001000011110100011000101110', '11111000010001000100010000100001000', '01110100011000101110100011000101110', '01110100011000101111000010000101110'], BELL = ['0000100000', '0011111000', '0111111100', '0111111100', '0111111100', '1111111110', '0000100000'];
      const paint = (d, on) => { x.fillStyle = '#000'; x.fillRect(0, 0, 256, 512); const dot = (i, j, v) => { x.fillStyle = v ? '#ffd6ff' : 'rgba(224,91,255,.05)'; x.beginPath(); x.arc(20 + i * 19.6, 34 + j * 18.6, v ? 7.2 : 4, 0, 7); x.fill(); }; const hh = Math.floor(d / 3600) % 24, mm = Math.floor(d / 60) % 60; for (let j = 0; j < 25; j++) for (let i = 0; i < 12; i++) { let v = 0; if (j < 7) v = on && BELL[j][i - 1] === '1'; else for (const [r, n] of [[8, hh], [17, mm]]) for (const [c, q] of [[0, Math.floor(n / 10)], [6, n % 10]]) if (j >= r && j < r + 7 && i >= c && i < c + 5) v = F[q][(j - r) * 5 + i - c] === '1'; if (j === 16 && (i === 4 || i === 6)) v = on; dot(i, j, v); } tx.needsUpdate = true; };
      const sg = new THREE.PlaneGeometry(0.72, 1.42, 6, 20).rotateX(-Math.PI / 2), sp = sg.attributes.position; for (let i = 0; i < sp.count; i++) sp.setY(i, top(sp.getX(i) / 0.6, sp.getZ(i)) + 0.012); const sm = new THREE.MeshBasicMaterial({ map: tx, color: C(col).multiplyScalar(1.9), transparent: true, blending: THREE.AdditiveBlending, depthWrite: false }); const scr = new THREE.Mesh(sg, sm); scr.renderOrder = 4; b.g.add(scr); let k0 = '';
      b.anim.push((t, o) => { const d = o.slow ?? o.now ?? 0, on = d % 1 < 0.55, k = Math.floor(d / 60) + '|' + on; if (k !== k0) { k0 = k; paint(d, on); } const buzz = (t % 4) < 0.5 ? 1 : 0; scr.position.x = buzz * Math.sin(t * 95) * 0.012; });
      b.noGlass = b.noEnd = true; b.w = 0.94; b.strap('weave', fab, edge);
    },
  };
};
