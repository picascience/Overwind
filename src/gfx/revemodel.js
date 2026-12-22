// La montre de rêve en 3D : chaque pièce choisie à l'établi a sa propre forme.
import * as THREE from 'three';
import { TAU, at, box, cyl, lathe, flat, merge, gear, poly, superShape } from './geo.js';
import { tonneau } from './realwatches.js';
import { FAMS, harmony, reveStats } from '../sim/reve.js';

const METAL = { acier: ['#c9ced4', '#a4a9b0', 0.16], or: ['#f0c052', '#c98f27', 0.15], rose: ['#e6a183', '#b8745a', 0.16], noir: ['#3d414b', '#5a5f6b', 0.24], bronze: ['#a8713a', '#7a4d24', 0.3], bleu: ['#2b4a86', '#16294f', 0.18] };
const SEED = s => () => (s = (s * 16807) % 2147483647) / 2147483647;
const star4 = (r, h = 0.02) => poly([...Array(8)].map((_, i) => { const a = i / 8 * TAU, q = i % 2 ? r * 0.32 : r; return [Math.cos(a) * q, Math.sin(a) * q]; }), h, 0.004);
const bolt = (len, w) => poly([[-w * 0.35, -len * 0.18], [w * 0.4, len * 0.34], [w * 0.02, len * 0.36], [w * 0.62, len * 0.68], [w * 0.16, len * 0.69], [0, len], [-w * 0.52, len * 0.5], [-w * 0.12, len * 0.49], [-w * 0.66, len * 0.2], [-w * 0.2, len * 0.19]], 0.02, 0.005);
const sabre = (len, w) => poly([[-w * 0.3, -len * 0.2], [w * 0.3, -len * 0.2], [w * 0.55, len * 0.25], [w * 0.75, len * 0.6], [w * 0.5, len * 0.86], [-w * 0.35, len], [-w * 0.1, len * 0.7], [-w * 0.35, len * 0.3]], 0.022, 0.006);
const harpon = (len, w) => poly([[-w * 0.2, -len * 0.22], [w * 0.2, -len * 0.22], [w * 0.2, len * 0.62], [w * 1.1, len * 0.52], [w * 0.75, len * 0.76], [0, len], [-w * 0.75, len * 0.76], [-w * 1.1, len * 0.52], [-w * 0.2, len * 0.62]], 0.022, 0.006);
const grand = (len, w) => poly([[-w * 0.25, -len * 0.3], [0, -len * 0.38], [w * 0.25, -len * 0.3], [w * 0.2, 0], [w * 0.75, len * 0.42], [w * 0.3, len * 0.62], [w * 0.42, len * 0.72], [0, len], [-w * 0.42, len * 0.72], [-w * 0.3, len * 0.62], [-w * 0.75, len * 0.42], [-w * 0.2, 0]], 0.028, 0.008);

export const buildReve = ({ C, metal, plast, lit, glow, canvas, text, ticks, radial, sunray, fluted, crown, pusher, disc, lugs, caseProfile, bezelRing, hand, dauphine, Y }) => (b, c) => {
  const hd = b.hd, [mA, mB, mr] = METAL[c.metal], M = metal(mA, hd ? mr * 0.75 : mr, { envMapIntensity: hd ? 0.8 : 1.15 }), M2 = metal(mB, 0.32), fc = k => FAMS[c[k]].color, N = hd ? 96 : 56;
  // ---------------------------------------------------------------- boîtier
  const solid = (pts, z = 0.98) => b.add(M, at(poly(pts, 0.2, 0.05), 0, -0.19, 0), ...lugs(0.26, 0.5, z));
  switch (c.boitier) {
    case 'ciel': b.add(M, tonneau({ w: 1.04, end: 0.7, L: 1.22, h: 0.2, y: -0.15, gap: 0.5, notch: 0.96 })); break;
    case 'feu': solid(superShape(1.26, 4, 0.78, TAU / 8), 1.05); b.add(M2, ...[1, 3, 5, 7].map(i => at(cyl(0.05, 0.05, 0.03, 6), Math.cos(i / 8 * TAU) * 1.13, 0.075, Math.sin(i / 8 * TAU) * 1.13))); break;
    case 'mer': solid(superShape(1.2, 4, 0.42, TAU / 8), 1.02); break;
    case 'foudre': solid(superShape(1.1, 8, 1, TAU / 16), 0.98); b.add(lit('#c46bff', 0.9), ...[...Array(8)].map((_, i) => at(cyl(0.03, 0.03, 0.025, 8), Math.cos((i + 0.5) / 8 * TAU) * 1.1, 0.08, Math.sin((i + 0.5) / 8 * TAU) * 1.1))); break;
    case 'or': solid([...Array(160)].map((_, i) => { const a = i / 160 * TAU, r = 1.05 + 0.04 * Math.abs(Math.cos(a * 10)); return [Math.cos(a) * r, Math.sin(a) * r]; })); break;
    default: b.add(M, lathe(caseProfile(1, 0.34), N), ...lugs());
  }
  b.add(M2, lathe([[0.93, -0.1], [0.93, 0.1], [0.99, 0.12]], N), lathe([[0.86, 0.22], [0.845, Y - 0.004]], N));
  // ---------------------------------------------------------------- lunette
  const ringPts = (n, f) => [...Array(n)].map((_, i) => f(i / n * TAU, i));
  switch (c.lunette) {
    case 'ciel': {
      b.add(M, bezelRing(0.96, 1.03, 0.08, 0.2, N), bezelRing(0.83, 0.87, 0.12, 0.235, N)); b.add(new THREE.MeshPhysicalMaterial({ color: C('#0b1440'), roughness: 0.1, metalness: 0.3, clearcoat: 1 }), lathe([[0.86, 0.215], [0.98, 0.19]], N)); const l = lit('#e6ecff', 1.1), r = SEED(9), P = ringPts(18, a => [a, 0.885 + r() * 0.07]);
      b.add(l, ...P.map(([a, q], i) => at(new THREE.OctahedronGeometry(i % 4 ? 0.014 : 0.026), Math.cos(a) * q, 0.21, Math.sin(a) * q)), ...P.filter((_, i) => i % 3 !== 2).map(([a, q], i0) => { const i = P.findIndex(p => p[0] === a), [a2, q2] = P[(i + 1) % 18], x = Math.cos(a) * q, z = Math.sin(a) * q, x2 = Math.cos(a2) * q2, z2 = Math.sin(a2) * q2; return at(box(Math.hypot(x2 - x, z2 - z), 0.004, 0.006, 0.001), (x + x2) / 2, 0.208, (z + z2) / 2, 0, -Math.atan2(z2 - z, x2 - x)); })); break;
    }
    case 'feu': b.add(M2, bezelRing(0.83, 0.93, 0.1, 0.23, N)); b.add(metal(c.metal === 'noir' ? '#ff8a3a' : mA, 0.16, { flatShading: true }), ...ringPts(24, (a, i) => { const g = new THREE.ConeGeometry(0.1, i % 2 ? 0.22 : 0.34, 4, 1); g.rotateY(Math.PI / 4); g.scale(1, 1, 0.5); g.rotateX(-Math.PI / 2); return at(at(flat(g), 0, 0, i % 2 ? -0.97 : -1.03), 0, 0.15, 0, 0, a); })); b.add(lit('#ff6a2a', 1.2), at(new THREE.TorusGeometry(0.945, 0.012, 6, N), 0, 0.17, 0, Math.PI / 2)); break;
    case 'mer': b.add(M, flat(at(gear(1.05, 60, 0.1, { hole: 0.79, depth: 0.035, bevel: 0.012, curve: 28 }), 0, 0.15, 0))); b.add(new THREE.MeshPhysicalMaterial({ color: C('#07305e'), roughness: 0.12, metalness: 0.2, clearcoat: 1 }), lathe([[0.84, 0.2], [0.85, 0.24], [0.98, 0.225], [1.0, 0.18]], N)); b.add(lit('#a8f5ff', 0.9), ...ringPts(12, (a, i) => i ? at(at(box(i % 3 ? 0.022 : 0.045, 0.01, 0.1, 0.003), 0, 0.238, -0.915), 0, 0, 0, 0, -a) : at(poly([[-0.07, 0], [0.07, 0], [0, -0.11]], 0.008, 0.002), 0, 0.232, -0.965))); break;
    case 'foudre': { b.add(metal('#2c2440', 0.3), bezelRing(0.83, 1.0, 0.1, 0.22, N)); const l = lit('#d9a0ff', 1.3); b.add(l, ...ringPts(8, a => at(at(bolt(0.2, 0.11), 0, 0, -0.82), 0, 0.215, 0, 0, -a - 0.2))); b.add(M, ...ringPts(8, a => at(at(box(0.09, 0.06, 0.15, 0.015), 0, 0, -0.93), 0, 0.19, 0, 0, -a - 0.59))); b.anim.push(t => { l.emissiveIntensity = 1 + 0.5 * Math.sin(t * 7) * Math.sin(t * 3.1); }); break; }
    case 'or': b.add(metal(mA, hd ? 0.07 : 0.12, { flatShading: true, envMapIntensity: 1 }), fluted(0.86, 1.0, 0.1, 0.245, hd ? 90 : 60)); b.add(M2, lathe([[0.862, 0.24], [0.845, 0.21]], N)); break;
    default: b.add(M, bezelRing(0.84, 0.99, 0.1, 0.23, N));
  }
  // ---------------------------------------------------------------- cadran
  const px = hd ? 1024 : 512, name = (c.nom || 'OVERWIND').toUpperCase(), sign = (g, col, y = -0.34) => { const k = Math.min(1, 11 / name.length); text(g, name, 0, y, 0.11 * k, col, 600, 10); };
  const idx = (m, r = 0.68, skip = 0) => b.add(m, ...ringPts(12, (a, i) => at(at(box(i % 3 ? 0.03 : 0.05, 0.035, i % 3 ? 0.14 : 0.2, 0.008), 0, 0, -r), 0, Y + 0.018, 0, 0, -a)));
  const twin = (draw, o, i0) => { const em = canvas(g => { g.fillStyle = '#000'; g.fillRect(-1, -1, 2, 2); draw(g); }, 512); const m = new THREE.MeshStandardMaterial({ metalness: 0.35, roughness: 0.4, emissive: C('#ffffff'), emissiveMap: em, emissiveIntensity: i0, ...o }); return m; };
  switch (c.cadran) {
    case 'ciel': {
      const r = SEED(23), S = []; for (let i = 0; i < 230; i++) { const a = r() * TAU, q = Math.sqrt(r()) * 0.97; S.push([Math.cos(a) * q, Math.sin(a) * q, r()]); } const draw = g => { const m = g.createLinearGradient(-1, -0.4, 1, 0.5); m.addColorStop(0.15, 'rgba(90,110,255,0)'); m.addColorStop(0.5, 'rgba(130,140,255,.35)'); m.addColorStop(0.85, 'rgba(90,110,255,0)'); g.save(); g.rotate(-0.6); g.fillStyle = m; g.fillRect(-1, -0.28, 2, 0.5); g.restore(); g.fillStyle = '#eef2ff'; for (const [x, y, k] of S) if (k < 0.88) { g.beginPath(); g.arc(x, y, 0.004 + k * 0.009, 0, TAU); g.fill(); } else { g.beginPath(); for (let i = 0; i < 8; i++) { const a = i / 8 * TAU, q = i % 2 ? 0.008 : 0.045; g.lineTo(x + Math.cos(a) * q, y + Math.sin(a) * q); } g.fill(); } };
      const m = twin(draw, {}, 0.7); b.anim.push(t => { m.emissiveIntensity = 0.7 + 0.3 * Math.sin(t * 1.6); }); b.dial(canvas(g => { radial(g, '#1a2470', '#05071d'); draw(g); sign(g, '#eef2ff'); }, px), m, 0.85); idx(M); break;
    }
    case 'feu': {
      const r = SEED(41), L = []; for (let i = 0; i < 17; i++) { let a = r() * TAU, x = Math.cos(a) * r() * 0.5, y = Math.sin(a) * r() * 0.5; const p = [[x, y]]; let d = r() * TAU; for (let k = 0; k < 9; k++) { d += (r() - 0.5) * 1.7; x += Math.cos(d) * 0.13; y += Math.sin(d) * 0.13; p.push([x, y]); } L.push(p); } const draw = g => { g.lineCap = g.lineJoin = 'round'; for (const [w, col] of [[0.09, 'rgba(255,60,10,.28)'], [0.04, '#ff5a12'], [0.014, '#ffe08a']]) { g.strokeStyle = col; g.lineWidth = w; for (const p of L) { g.beginPath(); p.forEach(([x, y], i) => i ? g.lineTo(x, y) : g.moveTo(x, y)); g.stroke(); } } };
      const m = twin(draw, { roughness: 0.8, metalness: 0.1 }, 1.4); b.anim.push(t => { m.emissiveIntensity = 1.35 + 0.45 * Math.sin(t * 2.3) + 0.2 * Math.sin(t * 6.1); }); b.dial(canvas(g => { radial(g, '#2b1510', '#0c0504'); draw(g); sign(g, '#ffe6c8'); }, px), m, 0.85); idx(M); break;
    }
    case 'mer': {
      const r = SEED(77); b.dial(canvas(g => { radial(g, '#e8fbff', '#3f9fd0'); for (let i = 0; i < 46; i++) { const a = r() * TAU, q = r() * 0.95, x = Math.cos(a) * q, y = Math.sin(a) * q; g.fillStyle = `rgba(${r() < 0.5 ? '255,255,255' : '40,130,190'},${0.08 + r() * 0.16})`; g.beginPath(); for (let k = 0; k < 4; k++) { const d = r() * TAU; g.lineTo(x + Math.cos(d) * 0.3 * r(), y + Math.sin(d) * 0.3 * r()); } g.fill(); } g.strokeStyle = 'rgba(255,255,255,.75)'; g.lineWidth = 0.007; for (let i = 0; i < 15; i++) { let a = r() * TAU, x = Math.cos(a), y = Math.sin(a), d = a + Math.PI; g.beginPath(); g.moveTo(x, y); for (let k = 0; k < 7; k++) { d += (r() - 0.5) * 1.2; x += Math.cos(d) * 0.15; y += Math.sin(d) * 0.15; g.lineTo(x, y); } g.stroke(); } sign(g, '#0b3a5a'); }, px), sunray(new THREE.MeshPhysicalMaterial({ metalness: 0.35, roughness: 0.22, clearcoat: 0.8 }), 1.1, '#e8fbff'), 0.85); idx(metal('#12405f', 0.25)); break;
    }
    case 'foudre': {
      const r = SEED(5), L = []; const arc = (x, y, d, n, w) => { const p = [[x, y]]; for (let k = 0; k < n; k++) { d += (r() - 0.5) * 1.5; x += Math.cos(d) * 0.12; y += Math.sin(d) * 0.12; p.push([x, y]); if (w > 0.6 && r() < 0.4) arc(x, y, d + (r() - 0.5) * 2, 4, w * 0.45); } L.push([p, w]); }; for (let i = 0; i < 6; i++) arc(0, 0, i / 6 * TAU + 0.3, 8, 1); const draw = g => { g.lineCap = g.lineJoin = 'round'; for (const [w, col] of [[0.07, 'rgba(170,80,255,.3)'], [0.026, '#b86bff'], [0.01, '#ffffff']]) { g.strokeStyle = col; for (const [p, k] of L) { g.lineWidth = w * k; g.beginPath(); p.forEach(([x, y], i) => i ? g.lineTo(x, y) : g.moveTo(x, y)); g.stroke(); } } };
      const m = twin(draw, {}, 1); b.anim.push(t => { const f = Math.sin(t * 1.3) * Math.sin(t * 2.9); m.emissiveIntensity = 0.75 + Math.max(0, f) * 1.1; }); b.dial(canvas(g => { radial(g, '#33185e', '#0a0416'); draw(g); sign(g, '#f3e6ff'); }, px), m, 0.85); idx(M); break;
    }
    case 'or': b.dial(canvas(g => { radial(g, '#8a5410', '#2c1604'); g.strokeStyle = 'rgba(255,205,110,.5)'; g.lineWidth = 0.008; for (let i = 0; i < 36; i++) { g.save(); g.rotate(i / 36 * TAU); g.beginPath(); g.moveTo(0, -0.12); g.bezierCurveTo(0.2, -0.4, -0.2, -0.65, 0, -0.98); g.stroke(); g.restore(); } ticks(g, 60, 0.92, 0.97, 0.012, '#ffd98a'); g.fillStyle = 'rgba(255,240,190,.9)'; g.beginPath(); g.arc(0, 0, 0.16, 0, TAU); g.fill(); sign(g, '#4a2a04', -0.4); }, px), sunray(new THREE.MeshStandardMaterial({ metalness: 0.75, roughness: 0.3 }), 1.8, '#fff1c4'), 0.85); idx(metal('#7a4a0c', 0.25), 0.72); break;
    default: b.dial(canvas(g => { radial(g, '#ffffff', '#e6e8ea'); ticks(g, 60, 0.91, 0.96, 0.009, '#2a3036'); ticks(g, 12, 0.89, 0.96, 0.02, '#2a3036'); for (let i = 0; i < 12; i++) { const a = i / 12 * TAU; text(g, String(i || 12), Math.sin(a) * 0.72, -Math.cos(a) * 0.72 + 0.01, 0.2, '#1d2328', 600); } sign(g, '#1d2328', -0.4); }, px), new THREE.MeshPhysicalMaterial({ color: '#c4c6c8', roughness: 0.22, clearcoat: 1 }), 0.85);
  }
  // ---------------------------------------------------------------- aiguilles
  const light = ['ciel', 'feu', 'foudre'].includes(c.cadran), hm = metal(c.cadran === 'atelier' || c.cadran === 'mer' ? '#1c3a5e' : c.metal === 'noir' || c.metal === 'bleu' ? '#e8edf2' : mA, 0.12), L = (col, i = 1.1) => lit(col, i), sec = (m, l = 0.76) => [hand(l, 0.018, 0.22, 0.01), m];
  switch (c.aiguilles) {
    case 'ciel': { const l = L('#c9d4ff', 1.3), tip = (len, w, r) => merge([hand(len * 0.86, w * 0.4, 0.12, 0.018), at(star4(r), 0, 0, -len * 0.86)]); b.hands([tip(0.46, 0.09, 0.13), l], [tip(0.7, 0.08, 0.11), l], [merge([hand(0.7, 0.014, 0.2, 0.01), at(star4(0.06, 0.01), 0, 0, 0.2)]), L('#8fa8ff', 1.4)]); break; }
    case 'feu': { const l = L('#ff6a1f', 1.2); b.hands([sabre(0.48, 0.15), hm, at(sabre(0.4, 0.07), 0, 0.02, -0.03), l], [sabre(0.74, 0.13), hm, at(sabre(0.62, 0.06), 0, 0.02, -0.05), l], sec(l)); break; }
    case 'mer': { const l = L('#a8f5ff', 1); b.hands([harpon(0.5, 0.13), hm, at(harpon(0.38, 0.06), 0, 0.02, -0.06), l], [harpon(0.75, 0.11), hm, at(harpon(0.6, 0.05), 0, 0.02, -0.08), l], sec(L('#ffb648', 0.9))); break; }
    case 'foudre': { const l = L('#d08aff', 1.5); b.hands([bolt(0.5, 0.2), l], [bolt(0.76, 0.17), l], sec(L('#ffffff', 1))); break; }
    case 'or': { const au = metal('#ffd25e', 0.1, { emissive: C('#7a4a00'), emissiveIntensity: 0.35 }); b.hands([grand(0.44, 0.17), au], [grand(0.8, 0.17), au], null, 0.02); b.add(lit('#ff2d5e', 0.8), at(new THREE.SphereGeometry(0.045, 14, 10), 0, Y + 0.13, 0)); break; }
    default: { const l = L('#f4fff0', 0.35); b.hands([hand(0.46, 0.09, 0.12, 0.022), hm, at(hand(0.36, 0.035, 0, 0.004), 0, 0.022, -0.05), l], [hand(0.72, 0.07, 0.14, 0.022), hm, at(hand(0.6, 0.026, 0, 0.004), 0, 0.022, -0.06), l], sec(metal('#d8323a', 0.3))); }
  }
  // ---------------------------------------------------------------- couronne
  const cx = c.boitier === 'feu' || c.boitier === 'mer' ? 1.2 : 1.13;
  switch (c.couronne) {
    case 'ciel': for (const s of [-1, 1]) b.add(M, ...crown(cx, 0.1).map(g => at(g, 0, 0, 0, 0, s * 0.42))); b.add(lit('#c9d4ff', 1.1), ...[-1, 1].map(s => at(at(new THREE.SphereGeometry(0.05, 12, 8), cx + 0.1, 0, 0), 0, 0, 0, 0, s * 0.42))); break;
    case 'feu': b.add(M, at(cyl(0.09, 0.09, 0.14, 20), cx - 0.02, 0, 0, 0, 0, Math.PI / 2)); b.add(lit('#ff3b1f', 0.7), at(cyl(0.13, 0.13, 0.1, 24), cx + 0.1, 0, 0, 0, 0, Math.PI / 2)); break;
    case 'mer': b.add(M, ...crown(cx + 0.02, 0.15), at(box(0.2, 0.2, 0.12, 0.04), cx - 0.03, 0, 0.22), at(box(0.2, 0.2, 0.12, 0.04), cx - 0.03, 0, -0.22)); break;
    case 'foudre': { const l = lit('#d08aff', 1.4); b.add(M, ...crown(cx, 0.12)); b.add(l, ...[0.14, 0.19].map((r, i) => at(new THREE.TorusGeometry(r, 0.012, 6, 28), cx + 0.1 + i * 0.05, 0, 0, 0, Math.PI / 2))); break; }
    case 'or': b.add(metal('#ffd25e', 0.12), ...crown(cx, 0.14), at(cyl(0.1, 0.13, 0.08, 20), cx + 0.1, 0, 0, 0, 0, -Math.PI / 2)); b.add(lit('#ff2d5e', 0.9), at(new THREE.SphereGeometry(0.08, 16, 12), cx + 0.15, 0, 0)); break;
    default: b.add(M, ...crown(cx));
  }
  // ---------------------------------------------------------------- bracelet
  switch (c.bracelet) {
    case 'ciel': b.strap('mesh', M, metal('#5a6fd0', 0.2, { emissive: C('#2a3a9a'), emissiveIntensity: 0.5 })); break;
    case 'feu': b.strap('stud', plast('#1f1412', 0.6), metal('#ff9a5a', 0.2, { emissive: C('#ff4a10'), emissiveIntensity: 0.35 })); break;
    case 'mer': b.strap('rubber', plast('#0b2f5e', 0.6), plast('#2fb8e8', 0.5)); break;
    case 'foudre': b.strap('weave', plast('#2a1a48', 0.6), lit('#c46bff', 0.8)); break;
    case 'or': b.strap('ingot', M, metal('#ffe08a', 0.1)); break;
    default: b.strap('leather', plast({ acier: '#3a2517', or: '#2c1a10', rose: '#5a2f22', noir: '#17181b', bronze: '#4a3420', bleu: '#16213f' }[c.metal], 0.6), plast('#d9c3a0', 0.6));
  }
  // l'harmonie se voit : des anneaux de lumière tournent autour de la montre
  const h = harmony(c); if (h.lvl >= 2) {
    const col = FAMS[h.fam].color, gm = new THREE.MeshBasicMaterial({ color: C(col).multiplyScalar(1.7), transparent: true, opacity: 0.8, blending: THREE.AdditiveBlending, depthWrite: false }); const mk = (r, n) => { const g = new THREE.Mesh(merge([new THREE.TorusGeometry(r, 0.009, 6, 72).rotateX(Math.PI / 2), ...ringPts(n, a => at(new THREE.OctahedronGeometry(0.035), Math.cos(a) * r, 0, Math.sin(a) * r))]), gm); g.renderOrder = 6; b.g.add(g); return g; };
    const r1 = mk(1.42, 6), r2 = h.lvl > 2 ? mk(1.55, 8) : null; b.anim.push(t => { r1.rotation.set(0.14 * Math.sin(t * 0.9), t * 0.8, 0.14 * Math.cos(t * 0.9)); r1.position.y = 0.1; if (r2) { r2.rotation.set(0.35 * Math.cos(t * 0.7), -t * 1.1, 0.35 * Math.sin(t * 0.7)); r2.position.y = 0.1; } });
  }
};
