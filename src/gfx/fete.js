// Les grands moments : la chute d'un boss, les synergies, le cadran de l'OVERWIND et la fin d'une manche.
import { W, ENEMIES } from '../sim/data.js'; import { TRIO, SIG } from '../sim/synergies.js';
const TAU = Math.PI * 2, rnd = (a, b) => a + Math.random() * (b - a), GOLD = ['#ffffff', '#ffe9a8', '#ffd24a', '#ff9a2e', '#ff5a3c'];

// ---------------------------------------------------------------- la chute d'un boss
// 1. l'image d'impact ; 2. le boss tremble, se fissure, la lumière sort ; 3. il éclate ; 4. le silence, le titre
export function startFinale(v, e) {
  const b = v.lb && v.lb.type === e.type ? v.lb : null, solo = !v.net, D = solo ? 1.95 : 0.7;
  v.fin = { t: 0, D, x: e.x, y: e.y, type: e.type, r: b?.r || 3, dk: 0.12, seed: Math.random() * 9, rays: [...Array(18)].map((_, i) => ({ a: rnd(0, TAU), u: rnd(-0.2, 1), t: i / 18 * D * 0.92, l: rnd(6, 15), w: rnd(0.16, 0.5) })), solo };
  v.foes.corpse = b ? { ...b, dead: false, id: 65000, frozen: 0, sleep: 0, stun: 0, brk: 0, stored: 0, spawnT: 0, bombs: [], flash: 0, z: b.z || 0, st: 0 } : null;
  if (solo) { v.cine = { t: 0, d: D + 1.55, x: e.x, y: e.y, z: 0.74, sl: 0.045, low: 0.9, ov: 0.36, lb: 1 }; v.impact(e.x, e.y); v.hitstop = 0.16; }
  v.flash('#ffffff', 0.8); v.shock(e.x, e.y, 3); v.shake(1); v.audio.play('fissure', 1.4); v.audio.play('boss');
}
export function stepFinale(v, dt) {
  const f = v.fin; if (!f) return; f.t += dt; const { x, y, D } = f, k = Math.min(1, f.t / D), P = v.parts, G = v.dec, c = v.foes.corpse;
  if (f.t < D) {
    f.dk = 0.12; const j = 0.05 + k * k * 0.42; if (c) { c.x = x + rnd(-j, j); c.y = y + rnd(-j, j); c.z = k * k * 1.6; c.ph += dt * (2 + k * 26); c.a += dt * k * 1.6; c.flash = 0.12 + k * k * 0.9 + (Math.sin(f.t * (18 + k * 50)) > 0.4 ? 0.35 * k : 0); }
    // les rayons percent la carcasse, un par un
    for (const r of f.rays) { const q = f.t - r.t; if (q < 0) continue; if (!r.on) { r.on = 1; v.audio.play('fissure', 0.6 + k * 0.6); v.shake(0.16 + k * 0.2); P.burst(x, 1.4, y, 10, 15, 0.7, 0.4, '#ffe9a8', 0, { up: 0.8 }); if (c) v.debris(x, y, 2, 8, ['bit', 'screw', 'cog']); } const L = r.l * Math.min(1, q * 9) * (1 + 0.1 * Math.sin(f.t * 40 + r.a * 7)), a = r.a + f.t * 0.12, h = Math.cos(r.u) * L, cy = 1.4 + (c?.z || 0); for (const [w, col] of [[r.w * (1 + k * 1.6), '#ffb23d'], [r.w * 0.4 * (1 + k), '#ffffff']]) v.lines.add(x, cy, y, x + Math.cos(a) * h, Math.max(0.1, cy + Math.sin(r.u) * L), y + Math.sin(a) * h, w, col, 0.012); }
    // tout est aspiré vers le coeur
    for (let i = 0; i < 3; i++) { const a = rnd(0, TAU), d = rnd(5, 12); P.add(x + Math.cos(a) * d, rnd(0.2, 5), y + Math.sin(a) * d, -Math.cos(a) * d * 1.9, 0, -Math.sin(a) * d * 1.9, 0.48, 0.26, GOLD[i + 1], 0, 0); }
    v.th.glow(x, 1.6, y, f.r * 1.1 + k * k * 5, '#ffc23a', 0, 0.2 + k * 0.4); G.put(1, x, y, Math.max(0.4, 15 * (1 - (f.t * 1.15 % 1))), '#ffd24a', 0.3 + k * 0.5, 0.03); G.put(4, x, y, 5 + k * 8, '#ff9a2e', 0.3 + k * 0.7);
    if (k > 0.8) v.fl = Math.max(v.fl || 0, (k - 0.8) * 1.8); if (v.cine) v.cine.sl = 0.045; return;
  }
  if (!f.boom) {
    f.boom = 1; f.dk = 0.4; v.foes.corpse = null; if (f.solo) v.impact(x, y, 0.2); v.flash('#ffffff', 0.55); v.shake(1); for (const s of [3, 2, 1.4]) v.shock(x, y, s); v.audio.play('finale'); v.audio.play('bossdead'); v.stamp = { name: ENEMIES[f.type]?.name || '', t: 0 };
    for (let i = 0; i < 7; i++) G.ring(x, y, 7 + i * 6, GOLD[i % 5], 0.7 + i * 0.22, 0.13, 3); G.halo(x, y, 17, '#ffb23d', 0.9, 1.3); P.burst(x, 1.6, y, 170, 30, 1.7, 0.6, '#ffd98a', 0, { up: 1.1 }); P.burst(x, 1.2, y, 130, 18, 2.2, 0.5, '#e8f0f6', 3, { up: 1.7, g: 14, drag: 0.7 }); P.burst(x, 1, y, 26, 8, 1.9, 4.4, '#3d302a', 2); v.debris(x, y, 95, 24, ['cog', 'bit', 'screw', 'cog']);
    for (let i = 0; i < 12; i++) { const a = i / 12 * TAU; v.beam(x + Math.cos(a) * 8, y + Math.sin(a) * 8, GOLD[1 + i % 4], 0.8 + i * 0.05); }
  }
  // une pluie d'or qui retombe au ralenti
  const q = f.t - D; f.dk = Math.min(1, 0.22 + q * 0.55); if (v.cine) { v.cine.sl = 0.07 + q * 0.12; v.cine.z = 0.74 + q * 0.1; } for (let i = 0; i < 2; i++) P.add(x + rnd(-13, 13), rnd(6, 12), y + rnd(-13, 13), rnd(-1, 1), -3.2, rnd(-1, 1), 2, rnd(0.2, 0.42), GOLD[1 + (Math.random() * 3 | 0)], 1, 0);
  if (q > 1.55) { v.fin = null; if (f.after) { v.cine = null; v.on(f.after); } }
}

// ---------------------------------------------------------------- synergies
export function synFx(v, e, own) {
  const [a, b] = e.k.split('+'), A = v.col(a, e.q), B = v.col(b, e.q), D = v.dec, P = v.parts, p = v.sim.players[e.q || 0]?.p; if (!p) return;
  // deux brins de couleur s'enroulent du poignet jusqu'à la cible
  const dx = e.x - p.x, dy = e.y - p.y, d = Math.hypot(dx, dy) || 1, nx = -dy / d, ny = dx / d, n = 12; for (const [c, s] of [[A, 1], [B, -1]]) { let x0 = p.x, y0 = p.y, h0 = 1.1; for (let i = 1; i <= n; i++) { const u = i / n, w = Math.sin(u * Math.PI * 3) * s * Math.min(1.3, d * 0.14), x = p.x + dx * u + nx * w, y = p.y + dy * u + ny * w, h = 1.1 + Math.cos(u * Math.PI * 3) * s * 0.4; v.lines.add(x0, h0, y0, x, h, y, e.s ? 0.34 : 0.2, c, 0.16 + u * 0.12); x0 = x; y0 = y; h0 = h; } }
  D.ring(e.x, e.y, e.s ? 5.5 : 3.2, A, 0.38, 0.2, 2.2); D.ring(e.x, e.y, e.s ? 7.5 : 4.4, B, 0.52, 0.14, 2.2); P.burst(e.x, 1, e.y, e.s ? 26 : 9, e.s ? 13 : 9, 0.55, 0.42, A, 1, { up: 0.8 }); P.burst(e.x, 1, e.y, e.s ? 26 : 9, e.s ? 13 : 9, 0.55, 0.42, B, 1, { up: 0.8 });
  if (e.s && own) { v.punch = Math.min(1, v.punch + 0.3); v.shock(e.x, e.y, 0.9); } v.audio.play(e.s ? 'synsig' : 'syn', own ? 1 : 0.5);
}
export function trioFx(v, e, own) {
  const t = TRIO[e.id], D = v.dec, P = v.parts; if (!t) return; const pt = i => { const a = i / 3 * TAU + v.t; return [e.x + Math.cos(a) * 6.5, e.y + Math.sin(a) * 6.5]; };
  for (let i = 0; i < 3; i++) { const [x, y] = pt(i), [x1, y1] = pt(i + 1); v.lines.add(x, 1.1, y, x1, 1.1, y1, 0.6, t.c[i], 0.6); v.lines.add(x, 1.1, y, x1, 1.1, y1, 0.18, '#ffffff', 0.5); v.lines.add(x, 1.1, y, e.x, 1.1, e.y, 0.34, t.c[i], 0.45); v.beam(x, y, t.c[i], 1.1); D.ring(e.x, e.y, 9 + i * 6, t.c[i], 0.6 + i * 0.22, 0.14, 3); P.burst(x, 1, y, 34, 13, 0.9, 0.5, t.c[i], 1, { up: 1.4 }); }
  if (own) { v.flash(t.c[1], 0.5); v.punch = 1; v.shake(0.4); v.shock(e.x, e.y, 2.2); if (!v.net) v.slowReq = Math.min(v.slowReq ?? 1, 0.2); } v.rig(e.q || 0).spin += 2; v.audio.play('trio');
}
// ---------------------------------------------------------------- OVERWIND : un cadran géant se dessine au sol
export function dialFx(v, s) {
  const o = s.duel ? s.players[s.duel.by] || s.me : s.me, p = o.p, c = v.pcol(o.i), k = 1 - s.over / (s.overMax || 1), g = Math.min(1, k * 7), R = 11.5 * g, L = v.lines, D = v.dec, h = 0.14; D.put(1, p.x, p.y, R, c, 0.9, 0.016); D.put(1, p.x, p.y, R * 0.9, '#ffffff', 0.35, 0.006); D.put(1, p.x, p.y, R * 0.36, c, 0.55, 0.02);
  for (let i = 0; i < 60; i++) { const a = i / 60 * TAU - Math.PI / 2, b = i % 5 === 0, on = i / 60 >= k, r0 = R * (b ? 0.82 : 0.9); L.add(p.x + Math.cos(a) * r0, h, p.y + Math.sin(a) * r0, p.x + Math.cos(a) * R * 0.98, h, p.y + Math.sin(a) * R * 0.98, b ? 0.3 : 0.1, on ? (b ? '#ffffff' : c) : '#34443e', 0.012); }
  for (const [a, l, w, q] of [[k * TAU, 0.8, 0.26, '#ffffff'], [k * TAU / 12 + 5, 0.52, 0.4, '#ffffff'], [k * TAU * 9, 0.93, 0.12, c]]) { const b = a - Math.PI / 2; L.add(p.x, h, p.y, p.x + Math.cos(b) * R * l, h, p.y + Math.sin(b) * R * l, w, q, 0.012); }
}
// ---------------------------------------------------------------- la fin d'une manche
export function koFx(v, e) {
  const { x, y } = e, c = v.pcol(e.q), P = v.parts; v.audio.play('dead'); P.burst(x, 1, y, 90, 19, 1.5, 0.5, '#e8f0f6', 3, { up: 1.3, g: 18, drag: 0.8 }); P.burst(x, 1, y, 80, 24, 0.9, 0.6, c, 1, { up: 1 }); v.debris(x, y, 50, 18, ['cog', 'screw', 'bit']); for (let i = 0; i < 4; i++) v.dec.ring(x, y, 6 + i * 6, i % 2 ? '#ffffff' : c, 0.6 + i * 0.2, 0.13, 3); v.beam(x, y, c, 1.4); v.shake(1); v.shock(x, y, 3); v.flash('#ffffff', 0.8);
  if (e.last && !v.net) { v.impact(x, y); v.hitstop = 0.2; v.cine = { t: 0, d: 1.9, x, y, z: 0.55, sl: 0.1, low: 0.85, ov: 0.45, lb: 1 }; v.audio.play('finale'); }
}
