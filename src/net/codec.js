// Photo compacte de la partie, envoyée 16 fois par seconde. Une seule description sert à écrire et à lire.
import { WATCHES, COMPLICATIONS, BONUS, ENEMIES } from '../sim/data.js';
const TAU = Math.PI * 2;
export const WID = [...WATCHES.map(w => w.id), 'reve'];
const CX = ['', ...Object.keys(COMPLICATIONS)], BO = ['', ...Object.keys(BONUS)], EN = Object.keys(ENEMIES), FO = ['', 'ball', 'tesla', 'comet'];
const SH = ['needle', 'disc', 'limpet', 'mini', 'orb', 'plasma', 'puff', 'medal', 'coin', 'shard', 'bubble', 'wave', 'star', 'trait', 'seek', 'slash', 'harpon', 'pulse', 'notif'], PK = ['xp', 'rubis', 'heal', 'magnet', 'bonus', 'part', 'coffre'], ZO = ['ring', 'star', 'fall', 'well', 'turret', 'fire', 'decoy', 'sun', 'aig', 'storm', 'trait', 'x', 'onde', 'chaine', 'cyclo', 'after'], HA = ['blast', 'sector', 'beam'], FX = ['', 'geyser', 'marteau', 'glace', 'meteore', 'obus', 'foudre'];

class IO {
  constructor(buf, w) { this.b = buf; this.d = new DataView(buf); this.o = 0; this.w = w; }
  u8(v) { if (this.w) { this.d.setUint8(this.o++, Math.max(0, Math.min(255, Math.round(v || 0)))); return v; } return this.d.getUint8(this.o++); }
  u16(v) { if (this.w) { this.d.setUint16(this.o, Math.max(0, Math.round(v || 0)) & 65535); this.o += 2; return v; } this.o += 2; return this.d.getUint16(this.o - 2); }
  f32(v) { if (this.w) { this.d.setFloat32(this.o, v || 0); this.o += 4; return v; } this.o += 4; return this.d.getFloat32(this.o - 4); }
  fx(v, k) { if (this.w) { this.u8((v || 0) * k); return v; } return this.u8() / k; }           // petit nombre positif
  sx(v, k) { if (this.w) { this.d.setInt8(this.o++, Math.max(-127, Math.min(127, Math.round((v || 0) * k)))); return v; } return this.d.getInt8(this.o++) / k; }
  pos(v) { if (this.w) { this.d.setInt16(this.o, Math.max(-32767, Math.min(32767, Math.round((v || 0) * 800)))); this.o += 2; return v; } this.o += 2; return this.d.getInt16(this.o - 2) / 800; }
  ang(v) { if (this.w) { this.u16((((v || 0) / TAU % 1) + 1) % 1 * 65535); return v; } return this.u16() / 65535 * TAU; }
  en(v, L) { if (this.w) { this.u8(Math.max(0, L.indexOf(v ?? ''))); return v; } return L[this.u8()]; }
  bits(...v) { if (this.w) { let n = 0; v.forEach((q, i) => { if (q) n |= 1 << i; }); this.u8(n); return v; } const n = this.u8(); return v.map((_, i) => !!(n >> i & 1)); }
  list(a, max, f) { if (this.w) { const n = Math.min(max, a.length); this.u8(n); for (let i = 0; i < n; i++) f(a[i]); return a; } const n = this.u8(), r = []; for (let i = 0; i < n; i++) { const o = {}; f(o); r.push(o); } return r; }
}
function describe(io, s) {
  s.seq = io.u16(s.seq); s.time = io.f32(s.time); s.hour = io.u8(s.hour); s.hourT = io.fx(s.hourT, 5); s.tension = io.fx(s.tension, 2.5); s.over = io.fx(s.over, 40); s.overMax = io.fx(s.overMax, 40); s.rewT = io.fx(s.rewT, 100); s.rewinds = io.u8(s.rewinds); s.lvl = io.u8(s.lvl); s.xp = io.f32(s.xp); s.kills = io.u16(s.kills); s.score = io.f32(s.score); s.rubis = io.u16(s.rubis); s.streak = io.u16(s.streak); s.cx = io.en(s.cx || '', CX) || null;
  s.players = io.list(s.players, 4, c => { const p = c.p ||= {};
    p.x = io.pos(p.x); p.y = io.pos(p.y); p.vx = io.sx(p.vx, 4); p.vy = io.sx(p.vy, 4); p.a = io.ang(p.a); p.hp = io.f32(p.hp); p.max = io.u16(p.max); p.inv = io.fx(p.inv, 50); p.dashCd = io.fx(p.dashCd, 100); p.flash = io.fx(p.flash, 200); p.perf = io.fx(p.perf, 80); p.tp = io.u8(p.tp & 255);
    const f = io.en(p.form?.k || '', FO); if (!io.w) p.form = f ? { k: f, t: 1, pow: 1, tick: 9 } : null;
    c.bigT = io.fx(c.bigT, 30); c.turboT = io.fx(c.turboT, 30); c.active = io.u8(c.active); [c.down, c.out, c.link, c.near] = io.bits(c.down, c.out, c.link, c.near); c.rev = io.fx(c.rev, 250); c.shT = io.fx(c.shT, 20); c.sprT = io.fx(c.sprT, 40); c.heat = io.fx(c.heat, 200);
    c.slots = io.list(c.slots, 6, q => { q.id = io.en(q.id, WID); q.lvl = io.u8(q.lvl); q.scd = io.fx(Math.max(0, q.scd || 0), 12); q.smax = io.fx(q.smax, 12); q.open = io.fx(q.open, 100); });
    c.links = io.list(c.links, 24, l => { for (let i = 0; i < 4; i++) l[i] = io.pos(l[i]); }); if (!io.w) c.links = c.links.map(l => [l[0], l[1], l[2], l[3]]);
  });
  s.enemies = io.list(s.enemies, 200, e => {
    e.id = io.u16(e.id); e.type = io.en(e.type, EN); e.x = io.pos(e.x); e.y = io.pos(e.y); e.z = io.fx(e.z, 20); e.r = io.fx(e.r, 45); e.a = io.ang(e.a); e.ph = io.ang(e.ph); const h = io.u8(e.hp / e.max * 255); if (!io.w) { e.max = 1000; e.hp = h / 255 * 1000; }
    e.t = io.fx(Math.max(0, e.t || 0), 60); e.st = io.u8(e.st); e.st2 = io.fx(Math.max(0, e.st2 || 0), 100); e.spawnT = io.fx(Math.max(0, e.spawnT || 0), 60); e.sp0 = io.fx(e.sp0, 60); e.rust = io.fx(e.rust, 40); e.frozen = io.fx(Math.max(0, e.frozen), 50); e.flash = io.fx(e.flash, 200); const k = io.fx(e.stored > 0 ? Math.min(1, e.stored / Math.max(40, e.hp)) : 0, 255); if (!io.w) e.stored = k * Math.max(40, e.hp);
    const a = io.bits(e.elite, e.boss, e.tiny > 0, e.sleep > 0, e.stun > 0, e.flung > 0, e.mark > 0, e.wet > 0), b = io.bits(e.bombs?.length, e.brk > 0); if (!io.w) { e.brk = b[1] ? 2 : 0; [e.elite, e.boss] = a; e.tiny = +a[2]; e.sleep = +a[3]; e.stun = +a[4]; e.flung = +a[5]; e.mark = +a[6]; e.wet = +a[7]; e.bombs = b[0] ? [1] : []; }
  });
  s.shots = io.list(s.shots, 230, q => { q.id = io.u16(q.id); q.k = io.en(q.k, SH); q.q = io.u8(q.q); q.x = io.pos(q.x); q.y = io.pos(q.y); q.vx = io.sx(q.vx, 2.5); q.vy = io.sx(q.vy, 2.5); q.a = io.ang(q.a); q.r = io.fx(q.r, 40); q.t = io.fx(q.t, 60); q.life = io.fx(q.life, 60); });
  s.ebul = io.list(s.ebul, 200, b => { b.id = io.u16(b.id); b.x = io.pos(b.x); b.y = io.pos(b.y); b.vx = io.sx(b.vx, 4); b.vy = io.sx(b.vy, 4); [b.mine] = io.bits(b.mine); });
  s.zones = io.list(s.zones, 140, z => { z.id = io.u16(z.id); z.k = io.en(z.k, ZO); z.q = io.u8(z.q); z.x = io.pos(z.x); z.y = io.pos(z.y); z.r = io.fx(z.r, 7); z.rmax = io.fx(z.rmax, 7); z.a = io.ang(z.a); z.t = io.fx(z.t, 25); z.life = io.fx(Math.max(0, z.life || 0), 25); z.n = io.u8(z.n); z.len = io.fx(z.len, 10); const [b, d] = io.bits(z.big, z.delay > 0); if (!io.w) { z.big = b; z.delay = d ? 1 : 0; } });
  s.haz = io.list(s.haz, 80, h => { h.k = io.en(h.k, HA); h.fx = io.en(h.fx || '', FX); h.x = io.pos(h.x); h.y = io.pos(h.y); h.r = io.fx(h.r, 10); h.a = io.ang(h.a); h.ha = io.fx(h.ha, 100); h.len = io.fx(h.len, 4); h.w = io.fx(h.w, 50); h.t = io.fx(h.t, 50); h.warn = io.fx(h.warn, 50); h.spin = io.sx(h.spin, 50); [h.hand] = io.bits(h.hand); });
  const [full] = io.bits(io.w ? s.sendPicks : 0); if (full) s.picks = io.list(s.picks, 250, k => { k.id = io.u16(k.id); k.k = io.en(k.k, PK); k.x = io.pos(k.x); k.y = io.pos(k.y); if (k.k === 'bonus') k.v = io.en(k.v, BO); else k.v = io.u8(k.v); });
  return s;
}
function duelIO(io, s) { // l'état du duel, seulement quand il y en a un
  const [on] = io.bits(!!s.duel); if (!on) { s.duel = null; return; } const d = s.duel ||= {}; d.r = io.u8(d.r); d.ph = io.en(d.ph, PH); d.t = io.fx(Math.max(0, d.t || 0), 50); d.T = io.f32(d.T); d.R = io.fx(d.R, 8); d.need = io.u8(d.need); d.w = io.u8((d.w ?? -1) + 1) - (io.w ? 0 : 1); d.by = io.u8((d.by ?? -1) + 1) - (io.w ? 0 : 1); if (io.w) { d.w = d.w | 0; d.by = d.by | 0; }
  if (io.w) for (let i = 0; i < 4; i++) { io.u8(d.wins[i] || 0); io.fx(s.players[i]?.ten || 0, 2.5); } else { d.wins = []; d.ten = []; for (let i = 0; i < 4; i++) { d.wins.push(io.u8()); d.ten.push(io.fx(0, 2.5)); } }
}
const PH = ['pret', 'go', 'fin', 'carte', 'over'];
const buf = new ArrayBuffer(65536);
export function pack(sim) { const io = new IO(buf, true); const { w, by } = sim.duel || {}; describe(io, sim); duelIO(io, sim); if (sim.duel) { sim.duel.w = w; sim.duel.by = by; } return buf.slice(0, io.o); }
export const unpack = b => { const io = new IO(b, false), s = describe(io, {}); duelIO(io, s); return s; };

// ------------------------------------------------------------ chez l'invité : la partie « fantôme »
const byId = (old, neu, up) => { const m = new Map(old.map(o => [o.id, o])); return neu.map(n => { const o = m.get(n.id); if (!o || (o.k ?? o.type) !== (n.k ?? n.type)) { n.tx = n.x; n.ty = n.y; n.wx = n.wy = 0; return n; } const { x, y } = o; up(o, n); Object.assign(o, n); o.x = x; o.y = y; o.tx = n.x; o.ty = n.y; return o; }); };
export function applySnap(g, s, dt) {
  const v = (o, n) => { const k = Math.max(0.03, dt); o.wx = Math.max(-40, Math.min(40, (n.x - (o.lx ?? o.tx)) / k)); o.wy = Math.max(-40, Math.min(40, (n.y - (o.ly ?? o.ty)) / k)); if (Math.hypot(n.x - o.x, n.y - o.y) > 5) { o.x = n.x; o.y = n.y; o.wx = o.wy = 0; } o.lx = n.x; o.ly = n.y; }, none = (o, n) => { o.wx = n.vx; o.wy = n.vy; };
  g.enemies = byId(g.enemies, s.enemies, v); for (const e of g.enemies) { e.lx = e.tx; e.ly = e.ty; } g.shots = byId(g.shots, s.shots, none); g.ebul = byId(g.ebul, s.ebul, none); for (const l of [g.shots, g.ebul]) for (const o of l) { o.wx = o.vx; o.wy = o.vy; } g.zones = byId(g.zones, s.zones, v);
  if (s.picks) g.picks = byId(g.picks, s.picks, v).map(k => { k.t ??= 0; return k; }); g.haz = s.haz; g.boss = g.enemies.find(e => e.boss && e.type !== 'horloge') || null; g.snapAge = 0;
  for (const k of ['time', 'hour', 'hourT', 'tension', 'over', 'overMax', 'rewT', 'rewinds', 'lvl', 'xp', 'kills', 'score', 'rubis', 'streak', 'cx']) g[k] = s[k];
  s.players.forEach((n, i) => { const c = g.players[i]; if (!c) return; const p = c.p, q = n.p, own = i === g.local; Object.assign(c, { bigT: n.bigT, turboT: n.turboT, active: n.active, down: n.down, out: n.out, link: n.link, near: n.near, rev: n.rev, shT: n.shT, sprT: n.sprT, heat: n.heat, links: n.links, slots: n.slots.map((sl, j) => Object.assign(c.slots[j]?.id === sl.id ? c.slots[j] : { cd: 0, n: 0 }, sl)) });
    p.hp = q.hp; p.max = q.max; p.inv = q.inv; p.flash = Math.max(p.flash || 0, q.flash); p.perf = q.perf; p.form = q.form; if (own) { if (p.tp !== q.tp) { p.tp = q.tp; p.x = q.x; p.y = q.y; p.vx = p.vy = 0; } if (g.rewT > 0 || c.down) { c.tx = q.x; c.ty = q.y; } if (!(g.dashLock > 0)) p.dashCd = q.dashCd; } else { c.tx = q.x; c.ty = q.y; p.vx = q.vx; p.vy = q.vy; c.ta = q.a; if (Math.hypot(q.x - p.x, q.y - p.y) > 6) { p.x = q.x; p.y = q.y; } } });
  if (s.duel && g.duel) { const { ten, wins, ...d } = s.duel; Object.assign(g.duel, d); g.duel.wins = wins.slice(0, g.players.length); g.players.forEach((c, i) => { c.ten = ten[i]; }); for (const e of g.enemies) if (e.type === 'rival') { e.rv = e.st; const c = g.players[e.rv]; e.off = !c || c.down || c.out; e.sx = e.x; e.sy = e.y; } }
  g.np = g.players.filter(c => !c.out).length;
}
export function stepGhost(g, dt, inp) {
  g.time += dt; g.snapAge = (g.snapAge || 0) + dt; g.dashLock = Math.max(0, (g.dashLock || 0) - dt); const age = g.snapAge, ex = age < 0.22, S = 1 - Math.exp(-dt * 17), F = 1 - Math.exp(-dt * 26), fr = g.over > 0, me = g.me = g.players[g.local], p = me.p; if (!fr) g.hourT += g.boss ? 0 : dt; else g.over -= dt;
  const mv = (o, k) => { if (ex) { o.tx += o.wx * dt; o.ty += o.wy * dt; } o.x += (o.tx - o.x) * k; o.y += (o.ty - o.y) * k; };
  for (const e of g.enemies) { mv(e, S); e.flash = Math.max(0, e.flash - dt * 6); if (e.spawnT > 0) e.spawnT -= dt; if (e.t > 0) e.t -= dt; if (!(e.frozen > 0) && !fr) e.ph += dt * 3; } for (const q of g.shots) { mv(q, F); q.t += dt; q.life = Math.max(0.02, q.life - dt); } if (!fr) for (const b of g.ebul) mv(b, F);
  for (const z of g.zones) { mv(z, S); z.t += dt; z.life -= dt; if (z.k === 'ring' && !z.delay) z.r += dt * 14; if (z.k === 'aig') z.a += dt * 5.2; if (z.k === 'onde' && !z.delay) z.r = Math.max(0.1, z.r + (z.big ? 20 : -20) * dt); if (z.k === 'chaine' && !z.delay) z.a += (z.big ? 7.5 : -7.5) * dt; if (z.k === 'sun') z.a += dt * 3; } for (const h of g.haz) { if (!fr) h.t += dt; if (h.t > h.warn) h.a += h.spin * dt; } for (const k of g.picks) { mv(k, S); k.t += dt; }
  for (const c of g.players) { for (const q of c.slots) { q.scd = Math.max(0, q.scd - dt); q.open = Math.max(0, q.open - dt); } if (c === me) continue; const o = c.p; o.flash = Math.max(0, o.flash - dt * 3); c.tx ??= o.x; c.ty ??= o.y; c.tx += o.vx * dt * (ex ? 1 : 0); c.ty += o.vy * dt * (ex ? 1 : 0); o.x += ((c.tx ?? o.x) - o.x) * S; o.y += ((c.ty ?? o.y) - o.y) * S; let d = ((c.ta ?? o.a) - o.a) % TAU; if (d > Math.PI) d -= TAU; if (d < -Math.PI) d += TAU; o.a += d * F; }
  if (g.rewT > 0 || me.down) { g.rewT = Math.max(0, g.rewT - dt); p.vx = p.vy = 0; p.x += ((me.tx ?? p.x) - p.x) * F; p.y += ((me.ty ?? p.y) - p.y) * F; return; }
  const cd = p.dashCd, hp = p.inv; g.stepPlayer(dt, inp); p.inv = Math.max(p.inv, hp - dt); if (p.dashCd > cd) g.dashLock = 0.4;
  const near = g.nearest(p.x, p.y, 22); let aim = inp.aim; if (aim == null) aim = near ? Math.atan2(near.y - p.y, near.x - p.x) : Math.atan2(p.dy, p.dx); let d = (aim - p.a) % TAU; if (d > Math.PI) d -= TAU; if (d < -Math.PI) d += TAU; p.a += d * (1 - Math.exp(-dt * 22)); p.aim = inp.aim;
}
// les événements à montrer chez les invités, en version courte
const rd = v => typeof v === 'number' ? Math.round(v * 100) / 100 : v;
export function thin(ev) {
  const o = []; let hit = 0, xp = 0, line = 0; for (const e of ev) { if (e.t === 'hit') { if ((e.dot && !e.big && Math.random() < 0.8) || (hit++ > 26 && !e.crit)) continue; } else if (e.t === 'take' && e.k === 'xp') { if (xp++ > 8) continue; } else if (e.t === 'line') { if (line++ > 44) continue; } else if (e.t === 'fire' && !e.act) continue; else if (e.t === 'store' && Math.random() < 0.6) continue; const q = {}; for (const k in e) if (Array.isArray(e[k]) && e[k].length < 60) q[k] = e[k].map(v => Array.isArray(v) ? v.map(rd) : rd(v)); else if (e[k] !== undefined && typeof e[k] !== 'object') q[k] = rd(e[k]); o.push(q); } return o;
}
