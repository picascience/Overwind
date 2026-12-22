// Les six mondes : couleurs, terrain et dangers. Aucune dépendance au rendu.
import { ARENA_R } from './data.js';
const TAU = Math.PI * 2;
const T = (a, b, line, glow, metal, fog) => ({ a, b, line, glow, metal, fog });
const ringOf = (n, R, r, o = 0) => [...Array(n)].map((_, i) => ({ x: Math.cos(i / n * TAU + o) * R, y: Math.sin(i / n * TAU + o) * R, r }));
export const WORLDS = [
  { id: 'cadran', i: 0, name: 'Le Cadran', sub: 'Là où tout commence', trait: 'Deux rails font le tour du cadran : esquive dessus pour glisser.', color: '#35e08a', rails: [8.5, 26.3], pillars: [], pools: [], portals: [], boss: {},
    themes: [T('#0fa862', '#033a22', '#c9ffe2', '#35e08a', '#c9d2da', '#04120c'), T('#1c62c8', '#061c4a', '#cfe6ff', '#5aa8ff', '#d5dbe4', '#030917'), T('#7a3fd0', '#1c0a40', '#eadcff', '#b48bff', '#e0b49a', '#0a0416'), T('#4a5563', '#0b0e13', '#ffe2a6', '#ffc24a', '#d9b468', '#06070a')] },
  { id: 'abysse', i: 1, name: 'L’Abysse', sub: 'La montre de plongée', trait: 'Un courant emporte tout le monde, et des geysers jaillissent du fond.', color: '#2fc8ff', rails: [17], current: 2.3, fx: 'geyser', every: 2.7, pillars: ringOf(5, 11.5, 1.35, 0.3), pools: [], portals: [], boss: { 6: 'bc' },
    themes: [T('#0a7fa8', '#021f3a', '#b8f4ff', '#2fc8ff', '#a9c4d2', '#010d1a'), T('#0f8f8a', '#02252e', '#c4fff4', '#38f0d0', '#b9d0cc', '#011214')] },
  { id: 'forge', i: 2, name: 'La Forge', sub: 'Là où naît l’acier', trait: 'Ne marche pas dans le métal fondu. Les marteaux écrasent aussi les ennemis.', color: '#ff7a2a', rails: [21], fx: 'marteau', every: 2.3, pillars: [], pools: [{ x: -12.5, y: 9.5, r: 3.9 }, { x: 13.5, y: 8, r: 3.3 }, { x: 11, y: -12, r: 3.9 }, { x: -11.5, y: -11, r: 3.2 }], portals: [], boss: { 6: 'bf' },
    themes: [T('#6e3420', '#170806', '#ffd0a0', '#ff7a2a', '#8a7468', '#120503'), T('#7a2418', '#1a0505', '#ffc090', '#ff4a1f', '#7a6660', '#140302')] },
  { id: 'givre', i: 3, name: 'Le Givre', sub: 'L’acier sous zéro', trait: 'Le sol glisse, et les stalactites gèlent tout ce qu’elles touchent.', color: '#bff2ff', rails: [14.5], ice: true, fx: 'glace', every: 2.2, pillars: [...ringOf(3, 8.5, 1.2, 0.9), ...ringOf(6, 20, 1.5, 0.2)], pools: [], portals: [], boss: {},
    themes: [T('#8fc4dc', '#1c4a68', '#ffffff', '#c4f4ff', '#eef6fa', '#0a1c28'), T('#7a9fe0', '#1a2a66', '#ffffff', '#b0c8ff', '#e6ecfa', '#090f26')] },
  { id: 'orbite', i: 4, name: 'L’Orbite', sub: 'Au-dessus de tout', trait: 'Un trou noir au centre, des météores, et des portails qui se répondent.', color: '#c08bff', rails: [24], hole: 3, fx: 'meteore', every: 1.9, pillars: [], pools: [], portals: [[-19, -5, 19, 5], [6, -19, -6, 19]], boss: {},
    themes: [T('#3a2a78', '#05030f', '#e6dcff', '#b48bff', '#8f8aa8', '#030208'), T('#7a2a68', '#0c0312', '#ffdcf4', '#ff7ad0', '#a88a9f', '#080208')] },
  { id: 'orage', i: 5, name: 'L’Orage', sub: 'La montre en pleine tempête', trait: 'La foudre tombe. Près d’un paratonnerre, c’est lui qui la prend, et il grille les machines autour.', color: '#ffe14a', rails: [11, 23.5], fx: 'foudre', every: 1.7, pillars: ringOf(4, 16.5, 0.9, 0.785), rods: 7, pools: [], portals: [], boss: { 6: 'bg' },
    themes: [T('#33465f', '#080d18', '#fff6c8', '#ffe14a', '#a3b1c4', '#050810'), T('#3f3a66', '#0b0918', '#e8f4ff', '#7ad7ff', '#a8a9c8', '#06050f')] },
];
export const WD = Object.fromEntries(WORLDS.map(w => [w.id, w]));
export const RAIL_T = 2.3;

// ce qui pousse un objet : le courant de l'Abysse, le trou noir de l'Orbite
export const flow = s => s.world.current ? (s.hour % 2 ? 1 : -1) * s.world.current : 0;
export function drift(s, o, dt, k = 1) {
  const c = flow(s), l = Math.hypot(o.x, o.y) || 1;
  if (c) { const v = c * k * Math.min(1, l / 9) * dt, x = o.x, y = o.y; o.x += -y / l * v; o.y += x / l * v; }
  if (s.holeOn && l < 13) { const v = (13 - l) / 13 * 4.6 * k * dt; o.x -= o.x / l * v; o.y -= o.y / l * v; o.x += -o.y / l * v * 0.6; o.y += o.x / l * v * 0.6; }
}
// piliers : tout le monde les contourne
export function solid(s, o, r) { for (const c of s.world.pillars) { const dx = o.x - c.x, dy = o.y - c.y, m = c.r + r, d2 = dx * dx + dy * dy; if (d2 < m * m) { const d = Math.sqrt(d2) || 0.01; o.x = c.x + dx / d * m; o.y = c.y + dy / d * m; } } }
export function portal(s, o, dt) {
  if (o.ptCd > 0) { o.ptCd -= dt; return null; }
  for (const [ax, ay, bx, by] of s.world.portals) for (const [x, y, u, v] of [[ax, ay, bx, by], [bx, by, ax, ay]]) if ((o.x - x) ** 2 + (o.y - y) ** 2 < 2) { o.x = u; o.y = v; o.ptCd = 1.4; return [x, y, u, v]; }
  return null;
}
// les dangers du décor. Ils frappent les machines bien plus fort que toi.
export function stepWorld(s, dt) {
  const w = s.world; s.holeOn = !!w.hole && !(s.boss && Math.hypot(s.boss.x, s.boss.y) < 6);
  if (w.fx) {
    s.wT = (s.wT ?? 5) - dt; if (s.wT <= 0) {
      s.wT = w.every * (0.7 + s.r(0.6)); const L = s.living, c = L[s.r(L.length) | 0]; if (c) { if (w.rods) { const q = w.pillars.find(q => Math.hypot(q.x - c.p.x, q.y - c.p.y) < w.rods); if (q) return rodStrike(s, q); } const a = s.r(TAU), near = s.r() < 0.45, d = near ? s.r(3) : 5 + s.r(10); let x = c.p.x + c.p.vx * (near ? 0.5 : 0) + Math.cos(a) * d, y = c.p.y + c.p.vy * (near ? 0.5 : 0) + Math.sin(a) * d; const l = Math.hypot(x, y); if (l > ARENA_R - 3) { x *= (ARENA_R - 3) / l; y *= (ARENA_R - 3) / l; } s.haz.push({ k: 'blast', fx: w.fx, x, y, r: w.fx === 'marteau' ? 3.7 : 3.1, t: 0, warn: w.fx === 'marteau' ? 1.15 : 1.3, life: 1, dmg: 11 * s.dDmg }); }
    }
  }
  if (w.pools.length) { s.poT = (s.poT || 0) - dt; if (s.poT <= 0) { s.poT = 0.3; for (const q of w.pools) for (const e of s.near(q.x, q.y, q.r - 0.5)) if (e.rv === undefined && !(e.z > 1) && !e.boss) s.hurt(e, 9 + s.hour * 5, { dot: 1 }); } for (const c of s.living) { s.me = c; const p = c.p; if (p.dashT <= 0 && !p.rail) for (const q of w.pools) if (Math.hypot(p.x - q.x, p.y - q.y) < q.r - 0.2) { s.hitPlayer(9 * s.dDmg, q.x, q.y); break; } } }
  if (s.holeOn) { for (const e of s.near(0, 0, w.hole - 0.6)) if (e.rv === undefined && !e.boss && !e.host) { s.emit('avale', { x: e.x, y: e.y }); s.hurt(e, 70 + s.hour * 45, { np: 1 }); } for (const c of s.living) { s.me = c; if (Math.hypot(c.p.x, c.p.y) < w.hole - 0.9) { if (s.hitPlayer(13 * s.dDmg, 0, 0)) { const a = Math.atan2(c.p.y, c.p.x) || 0; c.p.x = Math.cos(a) * (w.hole + 1.6); c.p.y = Math.sin(a) * (w.hole + 1.6); c.p.tp++; } } } }
}
// la foudre attirée par un paratonnerre : elle grille les machines autour, jamais le joueur
function rodStrike(s, q) { s.emit('decor', { x: q.x, y: q.y, r: 2.6, f: 'foudre' }); let n = 0; for (const e of s.near(q.x, q.y, 8)) { if (e.rv !== undefined || e.type === 'pile' || n++ > 9) continue; s.line(q.x, q.y, e.x, e.y, 0.35, '#fff2a0', 0.22, 1); s.hurt(e, (70 + s.hour * 30) * (e.boss ? 1.4 : 1), { push: 6, pa: Math.atan2(e.y - q.y, e.x - q.x) }); if (!e.dead && !e.boss) e.stun = Math.max(e.stun || 0, 0.8); } }
// un danger du décor qui frappe
export function worldBlast(s, h) {
  const f = h.fx, pw = (f === 'marteau' ? 150 : 80) + s.hour * (f === 'marteau' ? 55 : 32);
  for (const e of s.near(h.x, h.y, h.r)) { if (e.rv !== undefined) continue; s.hurt(e, e.boss ? pw * 1.4 : pw, { push: f === 'geyser' ? 20 : 9, pa: Math.atan2(e.y - h.y, e.x - h.x) }); if (f === 'glace' && !e.dead) s.freeze(e, 2.4); if (f === 'geyser') e.wet = 5; if (f === 'foudre' && !e.dead && !e.boss) e.stun = Math.max(e.stun || 0, 0.8); }
  s.emit('decor', { x: h.x, y: h.y, r: h.r, f });
}
