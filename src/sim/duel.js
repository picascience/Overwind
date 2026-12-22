// Le duel : les joueurs s'affrontent. Chaque adversaire existe aussi comme une « cible » dans la liste des machines,
// donc toutes les montres, leurs pouvoirs et leurs synergies marchent sans rien changer.
import { ARENA_R, WATCHES } from './data.js';
import { synHit } from './synergies.js';
const TAU = Math.PI * 2; export const DHP = 4000;
const DMG = 1.6; // force générale
// correction par montre, réglée avec tools/duels.mjs pour qu'aucune ne domine
export const DW = { emeraude: 0.61, tourbillon: 2.8, detonante: 1.16, detective: 0.45, retrograde: 1.65, etoilee: 1.17, vibrante: 0.83, jouvence: 1.35, patine: 1.75, medaillee: 1.6, solaire: 0.74, abyssale: 1.03, agent: 0.44, metamorphe: 0.8, chrono: 0.76, gousset: 1.26, connectee: 0.62, envers: 0.87 };
export function setupDuel(s, o = {}) {
  s.duel = { r: 1, ph: 'pret', t: 3.4, T: 0, R: ARENA_R, wins: s.players.map(() => 0), need: o.need || 3, w: -1, by: -1, n: 4, bT: 9, pT: 5 }; s.hour = 4; s.dHp = s.dDmg = 1; s.rewinds = 0;
  for (const c of s.players) { c.ten = 0; c.p.max = c.p.hp = DHP; c.touched = 0; }
  s.players.forEach((c, i) => { const e = s.spawn('rival', 0, 0, 0); e.rv = e.st = i; e.hp = e.max = 1e9; e.r = e.r0 = 0.95; c.px = e; });
  place(s); s.emit('manche', { n: 1 });
}
export const opts = s => WATCHES.map(w => w.id);
function place(s) {
  const n = s.players.length; s.shots.length = s.zones.length = s.haz.length = s.ebul.length = s.picks.length = 0; s.over = 0; for (const e of s.enemies) if (e.type === 'pile') e.dead = true;
  s.players.forEach((c, i) => {
    const a = i / n * TAU + (s.duel.r % 2 ? Math.PI : 0), p = c.p, e = c.px; if (c.out) { e.off = true; return; } p.x = Math.cos(a) * 11; p.y = Math.sin(a) * 11 + (s.world.pillars.length ? 1 : 0); p.vx = p.vy = 0; p.dx = -Math.cos(a); p.dy = -Math.sin(a); p.a = a + Math.PI; p.hp = p.max; p.inv = 0; p.dashT = p.dashCd = 0; p.rail = null; p.form = null; p.trail.length = 0; p.tp++; p.perf = 0;
    c.down = false; c.bigT = c.turboT = c.sprT = c.again = 0; c.links = []; c.ten = Math.min(60, c.ten); c.hurtA = 0; c.touched = 0; c.shx = c.shy = 0; c.sy = null; c.syS = ''; for (const q of c.slots) { q.cd = 0.3; q.scd = 3; q.smax = 3; }
    Object.assign(e, { off: false, x: p.x, y: p.y, sx: p.x, sy: p.y, kx: 0, ky: 0, frozen: 0, sleep: 0, stun: 0, rew: 0, rust: 0, tiny: 0, slow: 0, wet: 0, mark: 0, stored: 0, youth: 0, im: 0, hardT: 0, bombs: [] });
  });
}
export const hard = e => e.frozen > 0 || e.sleep > 0 || e.stun > 0 || e.rew > 0;
export const proxy = (s, i) => s.enemies.find(e => e.rv === i);
// ce joueur a-t-il le droit de bouger et de tirer ?
export const held = (s, c) => { if (!s.duel) return false; if (s.duel.ph !== 'go' && s.duel.ph !== 'fin') return true; if (s.over > 0 && s.duel.by !== c.i) return true; const e = proxy(s, c.i); return !!e && hard(e); };
export const speedOf = (s, c) => { const e = proxy(s, c.i); return !e ? 1 : (e.slow > 0 ? 0.66 : 1) * (1 - 0.06 * Math.min(5, e.rust)) * (e.tiny > 0 ? 1.12 : 1) * 0.94; };

export function hurtRival(s, e, dmg, o) {
  const D = s.duel, v = s.players[e.rv], p = v.p, c = s.me; if (D.ph !== 'go' || c === v || e.off || v.down || v.out || p.dashT > 0 || p.inv > 0 || v.bigT > 0 || p.rail) return 0;
  if (v.legs.cage && !(v.caT > 0)) { v.caT = 9; p.inv = 0.5; s.emit('shield', { x: p.x, y: p.y, q: v.i }); return 0; }
  dmg *= s.dmgMul * DMG * (DW[o.w] || 1) * (c.pw || 1) * (o.w === 'reve' ? c.rs?.dmg || 1 : 1) * (1 - 0.09 * (v.perks.etanche || 0)) * (v.rs?.res || 1) * (p.form ? 0.55 : 1); if (e.mark > 0) dmg *= 1.2; if (proxy(s, c.i)?.tiny > 0) dmg *= 0.7;
  let crit = false; if (e.sleep > 0 && !o.dot) { dmg *= 1.6; e.sleep = 0; crit = true; } else if (!o.dot && s.r() < 0.05 + 0.07 * s.perk('rubis') + (c.rs?.crit || 0) + (s.legs.zero ? 0.1 : 0)) { dmg *= 1.6; crit = true; if (s.legs.zero) s.freeze(e, 1); }
  c.st.dmg += dmg; if (crit) c.st.crit++; if (dmg > c.st.big) c.st.big = dmg; if (o.w) c.dmgBy[o.w] = (c.dmgBy[o.w] || 0) + dmg;
  if (o.push) { e.kx += Math.cos(o.pa) * o.push * 0.6; e.ky += Math.sin(o.pa) * o.push * 0.6; const k = Math.hypot(e.kx, e.ky); if (k > 17) { e.kx *= 17 / k; e.ky *= 17 / k; } }
  if (s.over > 0 || e.stored > 0) { e.sq = c.i; e.stored = (e.stored || 0) + dmg * 0.9; e.flash = 1; s.emit('store', { x: e.x, y: e.y }); } else wound(s, e, dmg, crit, o);
  if (o.w) synHit(s, e, o.w); return dmg;
}
// les dégâts arrivent vraiment
export function wound(s, e, dmg, crit, o = {}) {
  const v = s.players[e.rv], p = v.p, c = s.me; if (s.duel.ph !== 'go' || v.down) return; p.hp -= dmg; p.flash = Math.max(p.flash, o.dot ? 0.25 : 0.7); e.flash = 1; v.st.took += dmg; v.touched += dmg; v.run = Math.max(0, v.run - dmg * 0.0075); if (c !== v) c.ten = Math.min(100, c.ten + dmg * 0.0155 * (c.legs.tension ? 2 : 1)); v.ten = Math.min(100, v.ten + dmg * 0.0113);
  s.emit('hit', { x: e.x, y: e.y, d: dmg, crit, dot: o.dot, w: o.w, r: 1, a: o.pa }); v.hurtA = (v.hurtA || 0) + dmg; if (v.hurtA > DHP * 0.075) { v.hurtA = 0; s.emit('ouch', { x: p.x, y: p.y, d: dmg, q: v.i }); }
  if (p.hp <= 0) ko(s, v);
}
export function envHit(s, d) { const v = s.me, p = v.p, e = v.px; if (s.duel.ph !== 'go' || p.inv > 0 || p.dashT > 0 || v.bigT > 0) return false; p.inv = 0.5; wound(s, e, d * 22, false, {}); return true; }
function ko(s, v) {
  const D = s.duel, p = v.p; if (D.ph !== 'go') return; p.hp = 0; v.down = true; v.falls++; v.px.off = true; p.form = null; p.vx = p.vy = 0; const L = s.players.filter(c => !c.down && !c.out), last = L.length < 2;
  s.emit('ko', { x: p.x, y: p.y, q: v.i, by: L[0]?.i ?? -1, last: last ? 1 : 0 }); if (last) endRound(s, L[0]);
}
export function endRound(s, w) {
  const D = s.duel; if (D.ph !== 'go') return; D.ph = 'fin'; D.t = 3.1; D.w = w ? w.i : -1; s.over = 0; for (const e of s.enemies) e.stored = 0; if (w) { D.wins[w.i]++; w.kills++; if (w.touched <= 0) s.emit('sansfaute', { q: w.i }); }
}
export function stepDuel(s, dt) {
  const D = s.duel, alive = s.players.filter(c => !c.down && !c.out);
  if (D.ph === 'pret') { D.t -= dt; const n = Math.ceil(D.t); if (n !== D.n && n > 0 && n < 4) { D.n = n; s.emit('compte', { n }); } if (D.t <= 0) { D.ph = 'go'; D.T = 0; s.emit('compte', { n: 0 }); } return; }
  if (D.ph === 'fin') {
    D.t -= dt; if (D.t > 0) return; if (D.w >= 0 && D.wins[D.w] >= D.need || s.players.filter(c => !c.out).length < 2) { D.ph = 'over'; s.won = true; s.emit('duelfin', { w: D.w }); return; }
    // le perdant se rattrape : une de ses montres monte d'un niveau
    for (const c of s.players) if (c.i !== D.w && !c.out) { const L = c.slots.filter(q => q.lvl < 5); if (L.length) { const q = L[s.r(L.length) | 0]; q.lvl++; s.emit('revanche', { id: q.id, l: q.lvl, q: c.i }); } }
    D.ph = 'carte'; s.legs0 = D.r === 2; s.pendingLevels = 1; return;
  }
  if (D.ph === 'carte') { if (s.pendingLevels > 0) return; D.r++; D.R = ARENA_R; D.T = 0; D.ph = 'pret'; D.t = 3.2; D.n = 4; D.bT = 8; D.pT = 4; s.world.hole && (s.holeOn = true); place(s); s.emit('manche', { n: D.r }); return; }
  if (D.ph !== 'go') return; if (alive.length < 2) { endRound(s, alive[0]); return; }
  D.T += dt; const R0 = D.R; D.R = D.T < 32 ? ARENA_R : Math.max(D.T > 85 ? 0 : 5.5, ARENA_R - (D.T - 32) * 0.95); if (R0 === ARENA_R && D.R < ARENA_R) s.emit('zone', {});
  for (const c of alive) { c.ten = Math.min(100, c.ten + dt * 1.5); if (Math.hypot(c.p.x, c.p.y) > D.R + 0.3) { c.zT = (c.zT || 0) - dt; if (c.zT <= 0) { c.zT = 0.25; s.me = c; wound(s, c.px, 84, false, { dot: 1 }); } } }
  D.pT -= dt; if (D.pT <= 0) { D.pT = 6 + s.r(3); if (s.enemies.filter(e => e.type === 'pile').length < 4) { const a = s.r(TAU), d = s.r(3, Math.max(4, D.R - 5)); s.spawn('pile', Math.cos(a) * d, Math.sin(a) * d, 0.5); } }
  D.bT -= dt; if (D.bT <= 0) { D.bT = 10 + s.r(5); const a = s.r(TAU), d = s.r(Math.min(8, D.R * 0.5)), x = Math.cos(a) * d + (s.world.hole ? 6 : 0), y = Math.sin(a) * d; if (s.r() < 0.45) { s.picks.push({ id: s.uid++, x, y, k: 'heal', v: 680, vx: 0, vy: 0, t: 0 }); s.emit('bonus', { x, y }); } else s.dropBonus(x, y); }
}
// les états de chaque adversaire, et tout ce qui le pousse
export function stepRivals(s, dt) {
  for (const e of s.enemies) {
    e.flash = Math.max(0, e.flash - dt * 6); if (e.rv === undefined) { if (e.spawnT > 0) e.spawnT -= dt; e.ph += dt * 1.5; continue; } if (e.off) continue; const c = s.players[e.rv], p = c.p; s.me = c;
    let dx = e.x - e.sx + e.kx * dt, dy = e.y - e.sy + e.ky * dt; const f = Math.exp(-dt * 5.5); e.kx *= f; e.ky *= f; const m = Math.hypot(dx, dy); if (m > 0.6) { dx *= 0.6 / m; dy *= 0.6 / m; } if (p.dashT > 0 || c.bigT > 0) dx = dy = 0;
    for (const k of ['mark', 'wet', 'slow', 'tiny', 'im']) if (e[k] > 0) e[k] -= dt;
    // contrôle : jamais plus de 1,2 s d'affilée, puis 2,6 s de répit
    if (e.im > 0 || c.bigT > 0) e.frozen = e.sleep = e.stun = e.rew = 0; else if (hard(e)) {
      e.hardT += dt; if (e.rew > 0) { const n = p.trail.length; e.rew -= dt; if (n >= 2) { const tx = p.trail[n - 2], ty = p.trail[n - 1], ex = tx - p.x, ey = ty - p.y, d = Math.hypot(ex, ey), v = dt * 13; if (d < v) { dx += ex; dy += ey; p.trail.splice(n - 2, 2); } else { dx += ex / d * v; dy += ey / d * v; } } }
      e.frozen -= dt; e.sleep -= dt; e.stun -= dt; if (e.hardT > 1.2 || !hard(e)) { e.frozen = e.sleep = e.stun = e.rew = 0; e.hardT = 0; e.im = 2.6; }
    }
    if (e.rust > 0) { e.rustT -= dt; e.rtick = (e.rtick || 0) - dt; if (e.rtick <= 0 && e.rust >= 0.5) { e.rtick = 0.5; s.me = s.players[e.rq ?? 0]; hurtRival(s, e, 2.2 + e.rust * 1.5, { dot: 1, w: 'patine' }); s.me = c; } if (e.rustT <= 0) e.rust = Math.max(0, e.rust - dt * 2); }
    for (const b of e.bombs) { b.t -= dt; const n = Math.ceil(b.t * 3.4); if (n !== b.n) { b.n = n; s.emit('beep', { x: e.x, y: e.y, n }); } }
    if (e.bombs.length && e.bombs[0].t <= 0) { const b = e.bombs.shift(); s.me = s.players[b.q || 0]; s.explode(e.x, e.y, b.r, b.dmg, { w: b.w || 'detonante', c: b.w ? '#ff3f7a' : '#ff7a3c' }); if (b.twice) s.zone({ k: 'after', x: e.x, y: e.y, r: 1, t: 0, life: 0.3, dmg: b.dmg * 1.3, R: b.r * 1.35 }); s.me = c; }
    if (c.net) { c.shx += dx; c.shy += dy; c.shT2 = (c.shT2 || 0) - dt; if (c.shT2 <= 0 && Math.hypot(c.shx, c.shy) > 0.05) { c.shT2 = 0.06; s.emit('shove', { x: c.shx, y: c.shy, q: c.i }); c.shx = c.shy = 0; } } else { p.x += dx; p.y += dy; const l = Math.hypot(p.x, p.y), R = ARENA_R - 1; if (l > R) { p.x *= R / l; p.y *= R / l; } }
    e.x = e.sx = p.x; e.y = e.sy = p.y; e.a = p.a;
  }
}
// ---------------------------------------------------------------- le robot adversaire
// skill 0 à 1 : réflexes, esquives, précision
export function robot(s, c, skill, m, dt = 1 / 60) {
  const p = c.p, D = s.duel, o = { mx: m.mx || 0, my: m.my || 0, aim: m.aim ?? null, fire: true, dash: false, special: false, over: false, swap: -1 }; m.t = (m.t ?? 0) - dt; let t = null, td = 1e9; for (const e of s.enemies) if (e.rv !== undefined && e.rv !== c.i && !e.off) { const d = Math.hypot(e.x - p.x, e.y - p.y); if (d < td) { td = d; t = e; } } if (!t || D.ph !== 'go') return { ...o, mx: 0, my: 0 };
  if (m.t <= 0) {
    m.t = 0.07 + (1 - skill) * 0.2; m.dir ||= 1; if (s.r() < 0.045) m.dir *= -1; const want = c.p.hp < c.p.max * 0.35 ? 10 : 6.2; let bx = 0, by = 0, bs = 1e9; m.dang = 0;
    for (let i = 0; i <= 12; i++) {
      const a = i / 12 * TAU, ux = i === 12 ? 0 : Math.cos(a), uy = i === 12 ? 0 : Math.sin(a); let q = 0; const x = p.x + ux * 2.6, y = p.y + uy * 2.6, d = Math.hypot(t.x - x, t.y - y), l = Math.hypot(x, y); q += Math.abs(d - want) * 0.9; if (l > Math.min(D.R - 2, 25)) q += (l - Math.min(D.R - 2, 25)) * 4;
      q -= (ux * -(t.y - p.y) + uy * (t.x - p.x)) / (td || 1) * m.dir * 1.7;
      let g = 0; for (const b of s.shots) if (b.q !== c.i) { for (const T of [0.12, 0.3]) { const e = Math.hypot(b.x + b.vx * T - p.x - ux * 8 * T, b.y + b.vy * T - p.y - uy * 8 * T); if (e < 1.5 + b.r) g += (2.4 + b.r - e) * 2.2; } } for (const z of s.zones) if (z.q !== c.i && ['well', 'fire', 'fall', 'cyclo', 'trait'].includes(z.k)) { const e = Math.hypot(z.x - x, z.y - y), R = z.k === 'fall' ? 3 : z.r; if (e < R + 0.5) g += 4; } for (const h of s.haz) if (Math.hypot(h.x - x, h.y - y) < h.r + 1) g += 8; for (const z of s.world.pools) if (Math.hypot(z.x - x, z.y - y) < z.r + 0.6) g += 9; if (s.world.hole && l < s.world.hole + 2.5) g += 12;
      if (i === 12) m.dang = g; q += g * skill * 1.5; for (const k of s.picks) { const e = Math.hypot(k.x - x, k.y - y); if (k.k !== 'xp' && e < 12) q -= (12 - e) * (k.k === 'heal' && p.hp < p.max * 0.6 ? 0.9 : 0.35); } q += s.r(1.2 + (1 - skill) * 4); if (q < bs) { bs = q; bx = ux; by = uy; }
    }
    m.mx = bx; m.my = by; m.aim = Math.atan2(t.y - p.y, t.x - p.x) + s.r(-1, 1) * (1 - skill) * 0.42; if (skill > 0.6) { const f = Math.min(0.35, td / 34); const q = s.players[t.rv].p; m.aim = Math.atan2(t.y + q.vy * f * 0.6 - p.y, t.x + q.vx * f * 0.6 - p.x) + s.r(-1, 1) * (1 - skill) * 0.4; }
    if (m.dang > 2.2 && s.r() < skill * 0.42) o.dash = true; const as = c.slots[c.active]; if (as.scd <= 0 && td < 12 && s.r() < 0.12 + skill * 0.25) o.special = true; if (c.ten >= 100 && td < 9 && s.r() < 0.05 + skill * 0.2) o.over = true; if (s.r() < 0.02) { const j = c.slots.findIndex(q => q.scd <= 0); if (j >= 0 && j !== c.active) o.swap = j; }
  }
  o.mx = m.mx; o.my = m.my; o.aim = m.aim; return o;
}
const RK = { evo: 9, leg: 8, new: 6, up: 5, perk: 2, heal: 0 };
export function robotPick(s, c) { s.as(c.i, () => { const L = s.choices(3); s.choose(L.sort((a, b) => RK[b.k] - RK[a.k] + (a.k === 'new' && c.slots.length > 2 ? 2 : 0) - (b.k === 'new' && c.slots.length > 2 ? 2 : 0))[0], false); }); }
