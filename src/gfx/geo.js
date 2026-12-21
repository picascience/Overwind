// Petites briques de géométrie.
import * as THREE from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';
export const TAU = Math.PI * 2;
const M = new THREE.Matrix4(), Q = new THREE.Quaternion(), E = new THREE.Euler(), P = new THREE.Vector3(), S = new THREE.Vector3();
export function at(g, x = 0, y = 0, z = 0, rx = 0, ry = 0, rz = 0, sx = 1, sy = sx, sz = sx) { M.compose(P.set(x, y, z), Q.setFromEuler(E.set(rx, ry, rz, 'YXZ')), S.set(sx, sy, sz)); g.applyMatrix4(M); return g; }
export const box = (w, h, d, r = 0.02, seg = 1) => { const m = Math.min(w, h, d) * 0.49; return new RoundedBoxGeometry(w, h, d, seg, Math.min(r, m)); };
export const cyl = (r1, r2, h, n = 32, open = false) => new THREE.CylinderGeometry(r1, r2, h, n, 1, open);
export const lathe = (pts, n = 96) => new THREE.LatheGeometry(pts.map(p => new THREE.Vector2(p[0], p[1])), n);
export const flat = g => { const q = g.index ? g.toNonIndexed() : g; q.computeVertexNormals(); return q; };
export function merge(list) {
  const l = list.map(g => { g = g.index ? g.toNonIndexed() : g; for (const k of Object.keys(g.attributes)) if (!['position', 'normal', 'uv', 'color', 'aP'].includes(k)) g.deleteAttribute(k); return g; });
  if (l.length === 1) return l[0]; const r = mergeGeometries(l, false); if (!r) throw new Error('fusion impossible'); return r;
}
// roue dentée à plat (axe Y)
export function gear(r, teeth, th, { hole = 0.25, spokes = 0, depth = 0.16, bevel = 0.02, curve = 5 } = {}) {
  const s = new THREE.Shape(), rr = r * (1 - depth), st = TAU / teeth;
  for (let i = 0; i < teeth; i++) { const a = i * st; const p = (q, b) => [Math.cos(a + b * st) * q, Math.sin(a + b * st) * q]; if (!i) s.moveTo(...p(rr, 0)); else s.lineTo(...p(rr, 0)); s.lineTo(...p(rr, 0.26)); s.lineTo(...p(r, 0.38)); s.lineTo(...p(r, 0.64)); s.lineTo(...p(rr, 0.76)); }
  s.closePath();
  if (hole) { const h = new THREE.Path(); h.absarc(0, 0, r * hole * (spokes ? 0.45 : 1), 0, TAU, true); s.holes.push(h); }
  for (let i = 0; i < spokes; i++) { const h = new THREE.Path(), a = i / spokes * TAU, w = TAU / spokes, r1 = r * 0.27, r2 = rr * 0.8, g1 = 0.32 * w, g2 = 0.13 * w; h.absarc(0, 0, r2, a + g2, a + w - g2, false); h.absarc(0, 0, r1, a + w - g1, a + g1, true); h.closePath(); s.holes.push(h); }
  const g = new THREE.ExtrudeGeometry(s, { depth: th, bevelEnabled: bevel > 0, bevelSize: bevel, bevelThickness: bevel, bevelSegments: 1, curveSegments: curve, steps: 1 });
  g.translate(0, 0, -th / 2); g.rotateX(-Math.PI / 2); return g;
}
export function poly(pts, th, bevel = 0.02) { const s = new THREE.Shape(pts.map(p => new THREE.Vector2(p[0], p[1]))); const g = new THREE.ExtrudeGeometry(s, { depth: th, bevelEnabled: bevel > 0, bevelSize: bevel, bevelThickness: bevel, bevelSegments: 2, curveSegments: 6 }); g.rotateX(-Math.PI / 2); return g; }
export function superShape(r, n, e = 1, rot = 0) { // polygone adouci
  const p = []; const N = 96; for (let i = 0; i < N; i++) { const a = i / N * TAU; const k = Math.cos(Math.PI / n) / Math.cos(((a + rot + TAU) % (TAU / n)) - Math.PI / n); const q = r * (1 * (1 - e) + k * e * 1.06); p.push([Math.cos(a) * q, Math.sin(a) * q]); } return p;
}
