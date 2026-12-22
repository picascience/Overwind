// La montre de sport en plastique, la montre de poche, la montre connectée et celle qui tourne à l'envers.
import * as THREE from 'three';
import { TAU, at, box, cyl, lathe, flat, merge, gear, poly, superShape } from './geo.js';

const round = (w, h, r, n = 8) => { const p = []; for (const [sx, sy, a0] of [[1, 1, 0], [-1, 1, 1], [-1, -1, 2], [1, -1, 3]]) for (let i = 0; i <= n; i++) { const a = (a0 + i / n) * TAU / 4; p.push([sx * (w / 2 - r) + Math.cos(a) * r, sy * (h / 2 - r) + Math.sin(a) * r]); } return p; };
// écran plat rectangulaire, texture bien droite (haut vers 12 h)
const pane = (w, h, y, z = 0) => new THREE.PlaneGeometry(w, h).rotateX(-Math.PI / 2).translate(0, y, z);
const live = (w, h) => { const c = document.createElement('canvas'); c.width = w; c.height = h; const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return [c.getContext('2d'), t]; };
const SEG = [0x3f, 0x06, 0x5b, 0x4f, 0x66, 0x6d, 0x7d, 0x07, 0x7f, 0x6f], p2 = n => String(n).padStart(2, '0');
// chiffre à 7 segments, comme sur un écran à cristaux liquides
function seg(g, n, x, y, w, h, on, off) {
  const t = w * 0.2, H = h / 2, S = [[x + t * 0.6, y, w - t * 1.2, t], [x + w - t, y + t * 0.6, t, H - t * 0.8], [x + w - t, y + H + t * 0.2, t, H - t * 0.8], [x + t * 0.6, y + h - t, w - t * 1.2, t], [x, y + H + t * 0.2, t, H - t * 0.8], [x, y + t * 0.6, t, H - t * 0.8], [x + t * 0.6, y + H - t / 2, w - t * 1.2, t]];
  S.forEach((q, i) => { g.fillStyle = SEG[n] >> i & 1 ? on : off; g.fillRect(...q); });
}

export const NEW = ({ C, metal, plast, lit, canvas, text, ticks, radial, sunray, crown, disc, lugs, caseProfile, bezelRing, hand, dauphine, Y }) => ({
  // ---------------------------------------------------------------- la montre de sport : plastique, écran gris, gros boutons
  chrono(b) {
    const blk = plast('#1d2024', 0.55), neo = plast('#e6f52e', 0.42, { emissive: C('#e6f52e'), emissiveIntensity: 0.22 }), gr = plast('#565c64', 0.5);
    b.add(blk, at(poly(superShape(1.06, 8, 0.55, TAU / 16), 0.24, 0.07), 0, -0.21, 0), ...lugs(0.44, 0.42, 0.94, -0.04, 0.48));
    b.add(neo, lathe([[0.9, 0.08], [0.99, 0.08], [0.98, 0.15], [0.9, 0.16]], 72)); b.add(blk, lathe([[0.74, 0.1], [0.75, 0.2], [0.86, 0.21], [0.92, 0.15]], 72));
    // quatre poussoirs, un jaune pour le départ
    for (const [a, m] of [[-0.5, neo], [0.5, gr], [Math.PI - 0.5, gr], [Math.PI + 0.5, gr]]) b.add(m, at(box(0.2, 0.15, 0.3, 0.05, 2), Math.cos(a) * 1.1, -0.02, Math.sin(a) * 1.1, 0, -a, 0));
    b.dial(canvas(g => {
      g.fillStyle = '#121417'; g.fillRect(-1, -1, 2, 2); ticks(g, 60, 0.92, 0.97, 0.012, '#7d858d'); ticks(g, 12, 0.88, 0.97, 0.028, '#e6f52e'); text(g, 'OVERWIND', 0, -0.68, 0.13, '#f2f4f5', 650, 8);
      text(g, 'CHRONO', 0, 0.6, 0.12, '#e6f52e', 700, 10); text(g, 'WR 50 M', 0, 0.76, 0.075, '#9aa2aa', 500, 6);
    }, 512), new THREE.MeshStandardMaterial({ roughness: 0.5 }), 0.76);
    const [g, t] = live(512, 344), on = '#1a211a', off = 'rgba(26,33,26,.07)'; b.add(new THREE.MeshStandardMaterial({ map: t, roughness: 0.28, metalness: 0, emissive: C('#ffffff'), emissiveMap: t, emissiveIntensity: 0.16 }), pane(1.12, 0.752, Y + 0.012)); b.add(gr, ...[-1, 1].flatMap(s => [at(box(1.2, 0.03, 0.04, 0.01), 0, Y + 0.012, s * 0.396), at(box(0.04, 0.03, 0.83, 0.01), s * 0.58, Y + 0.012, 0)]));
    let last = -1; b.anim.push(T => { // le chrono tourne pour de vrai
      const k = Math.floor(T * 10); if (Math.abs(k - last) < 1) return; last = k; const s = Math.floor(T) % 3600; g.fillStyle = '#b4c0a6'; g.fillRect(0, 0, 512, 344); g.fillStyle = on; g.font = '600 38px "Jost Variable", sans-serif'; g.fillText('CHRONO', 22, 48); const d = new Date(); g.textAlign = 'right'; g.fillText(`${p2(d.getHours())}:${p2(d.getMinutes())}`, 492, 48); g.textAlign = 'left'; g.fillRect(20, 64, 472, 4);
      const m = p2(Math.floor(s / 60) % 100), c = p2(s % 60); [[m[0], 18], [m[1], 116], [c[0], 238], [c[1], 336]].forEach(([n, x]) => seg(g, +n, x, 92, 84, 160, on, off)); g.fillStyle = on; g.fillRect(211, 130, 16, 18); g.fillRect(211, 196, 16, 18); seg(g, k % 10, 438, 160, 54, 92, on, off);
      for (let i = 0; i < 24; i++) { g.fillStyle = i <= (T * 2.4 % 24) ? on : off; g.fillRect(20 + i * 19.8, 284, 15, 36); } t.needsUpdate = true;
    });
    b.sq = true; b.w = 1.0; b.strap('rubber', blk, neo);
  },

  // ---------------------------------------------------------------- la montre de poche : anneau, chaîne, petite seconde
  gousset(b) {
    const or = metal('#dc9a62', b.hd ? 0.13 : 0.18), or2 = metal('#a8683a', 0.3), N = b.hd ? 120 : 64;
    b.add(or, lathe([[0, -0.26], [0.6, -0.25], [0.88, -0.18], [1.0, -0.06], [1.02, 0.04], [0.98, 0.14], [0.9, 0.18]], N), bezelRing(0.84, 0.97, 0.12, 0.23, N)); b.add(or2, at(new THREE.TorusGeometry(1.015, 0.02, 8, N), 0, 0, 0, Math.PI / 2), at(new THREE.TorusGeometry(0.93, 0.008, 6, N), 0, 0.215, 0, Math.PI / 2));
    // col, couronne à 12 h et anneau
    b.add(or, at(cyl(0.12, 0.15, 0.2, 24), 0, 0, -1.08, Math.PI / 2)); b.add(or2, at(gear(0.15, 20, 0.16, { hole: 0, depth: 0.12, bevel: 0.012 }), 0, 0, -1.25, Math.PI / 2)); b.add(or, at(new THREE.TorusGeometry(0.25, 0.042, 10, 40), 0, 0, -1.36, Math.PI / 2));
    b.dial(canvas(g => {
      radial(g, '#fffaf0', '#efe3cb'); g.strokeStyle = '#3a2a1c'; g.lineWidth = 0.006; for (const r of [0.95, 0.9]) { g.beginPath(); g.arc(0, 0, r, 0, TAU); g.stroke(); } ticks(g, 60, 0.9, 0.95, 0.008, '#3a2a1c'); ticks(g, 12, 0.9, 0.95, 0.024, '#3a2a1c');
      ['XII', 'I', 'II', 'III', 'IIII', 'V', '', 'VII', 'VIII', 'IX', 'X', 'XI'].forEach((s, i) => { const a = i / 12 * TAU; if (s) text(g, s, Math.sin(a) * 0.74, -Math.cos(a) * 0.74, 0.21, '#2b1d12', 550, 0, a + (i > 3 && i < 9 ? Math.PI : 0)); });
      text(g, 'OVERWIND', 0, -0.36, 0.095, '#2b1d12', 550, 12); text(g, 'DE POCHE', 0, -0.24, 0.05, '#8a5a34', 500, 10);
      g.save(); g.translate(0, 0.5); g.fillStyle = '#f6ecd8'; g.beginPath(); g.arc(0, 0, 0.27, 0, TAU); g.fill(); g.lineWidth = 0.008; g.stroke(); ticks(g, 60, 0.22, 0.255, 0.006, '#3a2a1c'); ticks(g, 12, 0.2, 0.255, 0.012, '#3a2a1c'); [60, 15, 30, 45].forEach((n, i) => text(g, String(n), Math.sin(i / 4 * TAU) * 0.145, -Math.cos(i / 4 * TAU) * 0.145, 0.075, '#3a2a1c', 550)); g.restore();
    }, b.hd ? 1024 : 512), new THREE.MeshStandardMaterial({ roughness: 0.42, color: '#d8d4cb' }), 0.86);
    const bl = metal('#1f3f9e', 0.2), pear = (len, w) => merge([hand(len, w * 0.4, 0.12, 0.02, 0.2), at(new THREE.TorusGeometry(w * 0.62, w * 0.17, 8, 24), 0, 0.012, -len * 0.68, Math.PI / 2)]); b.hands([pear(0.46, 0.11), bl], [pear(0.72, 0.085), bl], null);
    const s = b.part(bl, hand(0.2, 0.012, 0.07, 0.008)); s.position.set(0, Y + 0.02, 0.86 * 0.5); b.anim.push((t, o) => { s.rotation.y = -(((o.sec ?? o.now) / 60) % 1) * TAU; });
    b.noEnd = true; b.chain = or; b.strap('chain', or, or2);
  },

  // ---------------------------------------------------------------- la montre connectée : un écran, trois anneaux, l'heure en chiffres
  connectee(b) {
    const al = metal('#5a5e66', b.hd ? 0.24 : 0.3), blk = new THREE.MeshStandardMaterial({ color: C('#020304'), roughness: 0.3, metalness: 0, envMapIntensity: 0.35 }), rub = plast('#e9e6e1', 0.6), W = 1.72, H = 2.04;
    b.add(al, at(poly(round(W, H, 0.46), 0.22, 0.09), 0, -0.2, 0)); b.add(blk, at(poly(round(W - 0.02, H - 0.02, 0.45), 0.02, 0.05), 0, 0.1, 0));
    b.add(al, at(gear(0.17, 40, 0.13, { hole: 0, depth: 0.05, bevel: 0.012 }), W / 2 + 0.13, -0.03, -0.38, 0, 0, Math.PI / 2), at(box(0.05, 0.12, 0.5, 0.024, 2), W / 2 + 0.09, -0.03, 0.3)); b.add(lit('#ff3f7a', 0.8), at(cyl(0.1, 0.1, 0.02, 24), W / 2 + 0.215, -0.03, -0.38, 0, 0, Math.PI / 2));
    const [g, t] = live(432, 512), RG = [['#ff2f63', 1], ['#a8ff2e', 0.77], ['#22e6f0', 0.54]]; const m = new THREE.MeshBasicMaterial({ map: t, color: C('#ffffff').multiplyScalar(1.45), transparent: true }); b.add(m, pane(1.5, 1.78, 0.178));
    const draw = (hh, mm, T) => {
      g.clearRect(0, 0, 432, 512); g.textAlign = 'right'; g.textBaseline = 'alphabetic'; g.fillStyle = '#ffffff'; g.font = '500 132px "Jost Variable", sans-serif'; g.fillText(`${p2(hh)}:${p2(mm)}`, 414, 122); g.font = '600 34px "Jost Variable", sans-serif'; g.fillStyle = '#ff5d8b'; g.fillText(['DIM', 'LUN', 'MAR', 'MER', 'JEU', 'VEN', 'SAM'][new Date().getDay()] + ' ' + new Date().getDate(), 412, 172);
      g.lineCap = 'round'; g.lineWidth = 33; RG.forEach(([c, r], i) => { const R = 132 * r, k = 0.3 + 0.7 * Math.abs(Math.sin(T * 0.13 * (i + 1) + i + 0.8)); g.strokeStyle = c + '38'; g.beginPath(); g.arc(158, 346, R, 0, TAU); g.stroke(); g.strokeStyle = c; g.beginPath(); g.arc(158, 346, R, -TAU / 4, -TAU / 4 + TAU * k); g.stroke(); });
      g.font = '600 38px "Jost Variable", sans-serif'; RG.forEach(([c], i) => { g.fillStyle = c; g.fillText(['BOUM', 'VITE', 'TIENS'][i], 418, 302 + i * 56); }); t.needsUpdate = true;
    };
    let last = null; b.anim.push(T => { if (last !== null && Math.abs(T - last) < 0.4) return; const d = new Date(); last === null ? draw(10, 9, T) : draw(d.getHours(), d.getMinutes(), T); last = T; });
    b.noGlass = true; b.w = 1.04; b.strap('rubber', rub, lit('#ff3f7a', 0.25));
  },

  // ---------------------------------------------------------------- l'Antihoraire : chiffres et aiguilles dans l'autre sens
  envers(b) {
    const st = metal('#cfd2dc', b.hd ? 0.12 : 0.17), dk = metal('#2a2440', 0.28), vi = lit('#7f55ff', 1.0), N = b.hd ? 120 : 64;
    b.add(st, lathe(caseProfile(1, 0.36), N), ...lugs(0.24), ...crown(-1.12, 0.12)); b.add(dk, bezelRing(0.85, 1.0, 0.13, 0.24, N));
    // des chevrons sur la lunette montrent le sens
    b.add(vi, ...[...Array(24)].map((_, i) => at(at(poly([[0.045, 0.045], [-0.03, 0], [0.045, -0.045], [0.02, 0]], 0.012, 0.002), 0, 0.222, -0.925), 0, 0, 0, 0, -i / 24 * TAU)));
    b.dial(canvas(g => {
      radial(g, '#fbfaff', '#d9d5ea'); g.save(); g.globalAlpha = 0.16; g.strokeStyle = '#5b36d8'; g.lineWidth = 0.016; for (let k = 0; k < 9; k++) { g.beginPath(); for (let i = 0; i <= 60; i++) { const r = i / 60, a = k / 9 * TAU + r * 2.6; g.lineTo(Math.cos(a) * r, Math.sin(a) * r); } g.stroke(); } g.restore();
      ticks(g, 60, 0.9, 0.95, 0.009, '#241c44'); for (let i = 0; i < 12; i++) { const a = -i / 12 * TAU; text(g, String(i || 12), Math.sin(a) * 0.74, -Math.cos(a) * 0.74, 0.21, i ? '#1b1533' : '#6a3df5', 650); }
      g.save(); g.scale(-1, 1); text(g, 'OVERWIND', 0, -0.4, 0.1, '#1b1533', 600, 12); g.restore(); g.strokeStyle = '#6a3df5'; g.fillStyle = '#6a3df5'; g.lineWidth = 0.022; g.beginPath(); g.arc(0, 0.4, 0.11, -0.4, Math.PI * 1.35, false); g.stroke(); const e = -0.4; g.beginPath(); g.moveTo(Math.cos(e) * 0.045, 0.4 + Math.sin(e) * 0.045); g.lineTo(Math.cos(e) * 0.175, 0.4 + Math.sin(e) * 0.175); g.lineTo(Math.cos(e - 0.75) * 0.12, 0.4 + Math.sin(e - 0.75) * 0.12); g.fill();
    }, b.hd ? 1024 : 512), sunray(new THREE.MeshStandardMaterial({ metalness: 0.25, roughness: 0.4, color: '#cfccdc' }), 0.7), 0.87);
    const hk = metal('#1d1638', 0.25), mk = (geo, m, y) => { const q = b.part(m, geo); q.position.y = y; return q; }, H1 = mk(dauphine(0.46, 0.1), hk, Y + 0.035), M1 = mk(dauphine(0.7, 0.08), hk, Y + 0.06), S1 = mk(hand(0.76, 0.02, 0.2, 0.012), vi, Y + 0.085); b.add(hk, at(cyl(0.05, 0.055, 0.1, 20), 0, Y + 0.05, 0));
    b.anim.push((t, o) => { const d = o.now || 0; H1.rotation.y = ((d / 43200) % 1) * TAU; M1.rotation.y = ((d / 3600) % 1) * TAU; S1.rotation.y = (((o.sec ?? d) / 60) % 1) * TAU; }); // à l'envers, vraiment
    b.strap('leather', plast('#2b2250', 0.55), plast('#b9a4ff', 0.6));
  },
});
