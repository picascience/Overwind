// Tirs et pouvoirs des montres.
import { fireReve, specialReve } from './reve.js';
const TAU = Math.PI * 2;
const FORMS = ['ball', 'tesla', 'comet'];

export function fireWatch(s, slot, a, act) {
  if (slot.id === 'reve') return fireReve(s, slot, a, act);
  const p = s.p, L = slot.lvl, w = slot.id, mine = q => q.perm && q.orbit && q.q === s.me.i; slot.n++;
  const ox = p.x + Math.cos(a) * 0.9, oy = p.y + Math.sin(a) * 0.9;
  const fan = (n, sp, f) => { for (let i = 0; i < n; i++) f(a + (i - (n - 1) / 2) * sp, i); };
  s.emit('fire', { w, x: ox, y: oy, a, act });
  switch (w) {
    case 'emeraude': fan(L >= 6 ? 5 : L >= 4 ? 3 : L >= 2 ? 2 : 1, 0.13, b => s.shot('needle', ox, oy, b + s.r(-0.03, 0.03), 34, { dmg: 11 + 2 * (L - 1), life: 0.62, r: 0.35, pierce: L >= 3 ? 1 : 0, w })); return L >= 5 ? 0.2 : 0.27;
    case 'tourbillon': if (L >= 6) { const n = s.shots.filter(mine).length; if (n < 4) for (let i = n; i < 4; i++) s.shot('disc', p.x, p.y, 0, 0, { dmg: 34, life: 9, r: 1.05, bounce: 5, w, perm: 1, orbit: { a: (s.shots.find(mine)?.orbit.a || 0) + i / 4 * TAU, d: 0.5, t: 9 } }); } fan(L >= 5 ? 3 : L >= 3 ? 2 : 1, 0.35, b => s.shot('disc', ox, oy, b, 21, { dmg: (15 + 2 * L) * (L >= 4 ? 1.4 : 1), life: 1.5, r: L >= 4 ? 0.85 : 0.6, bounce: 3 + (L >= 2 ? 2 : 0) + (L >= 5 ? 3 : 0), w })); return 0.72;
    case 'detonante': fan(L >= 3 ? 2 : 1, 0.28, b => s.shot('limpet', ox, oy, b, 26, { dmg: (47 + 9 * L) * (L >= 4 ? 1.5 : 1), life: 0.8, r: 0.4, boom: L >= 2 ? 3.4 : 2.6, mini: L >= 5, twice: L >= 6, w })); return 0.92;
    case 'detective': {
      const n = L >= 6 ? 5 : L >= 5 ? 3 : L >= 3 ? 2 : 1; slot.open = 0.45;
      s.near(p.x, p.y, 20).sort((q, r) => (r.hp + (r.sleep > 0 ? -1e6 : 0)) - (q.hp + (q.sleep > 0 ? -1e6 : 0))).slice(0, n).forEach(e => dart(s, e, (46 + 7 * L) * (L >= 2 ? 1.4 : 1)));
      return 1.2;
    }
    case 'retrograde': { const o = { dmg: (21 + 4 * L) * (L >= 4 ? 1.6 : 1), life: 0.62, r: 0.8, rmax: (L >= 2 ? 3 : 2.1) * s.area, pierce: 99, push: L >= 3 ? 30 : 17, back: L >= 6, w }; s.shot('wave', ox, oy, a, 22, { ...o }); if (L >= 6) for (const d of [-1, 1]) s.shot('wave', ox, oy, a + d * Math.PI / 2, 22, { ...o }); if (L >= 5) s.shot('wave', ox, oy, a + Math.PI, 22, { ...o }); return 0.8; }
    case 'etoilee': fan(L >= 3 ? 2 : 1, 0.55, b => { const t = s.nearest(p.x, p.y, 15), d = t ? Math.max(7, Math.hypot(t.x - p.x, t.y - p.y) + 2.5) : 9; s.shot('star', ox, oy, b + s.r(-0.35, 0.35), 24, { dmg: 13 + 3 * L, life: Math.min(0.55, d / 24) * s.r(0.75, 1.15), r: 0.45, w }); }); return L >= 6 ? 0.42 : 0.55;
    case 'vibrante': { const big = L >= 6 || slot.n % (L >= 4 ? 3 : 4) === 0, o = { dmg: (13 + 4 * L) * (L >= 3 ? 1.4 : 1) * (big ? 1.7 : 1), rmax: (big ? 9.5 : 5.6) * (L >= 2 ? 1.2 : 1) * s.area, push: big ? 15 : 6, big, spd: big ? 21 : 17 }; s.ringWave(p.x, p.y, o); if (L >= 5) s.ringWave(p.x, p.y, { ...o, dmg: o.dmg * 0.6, delay: 0.24, follow: 1 }); return 0.95; }
    case 'jouvence': fan(L >= 6 ? 3 : 1, 0.4, b => s.shot('orb', ox, oy, b, 20, { dmg: (17 + 4 * L) * (L >= 4 ? 1.5 : 1), life: 0.75, r: 0.45, boom: L >= 2 ? 2.6 : 1.9, w })); return 0.52;
    case 'patine': if (L >= 6) for (let i = 0; i < 3; i++) s.shot('puff', p.x, p.y, s.time * 3 + i / 3 * TAU, 13, { dmg: 5.6, life: 0.75, r: 1.2, pierce: 99, w }); s.shot('puff', ox, oy, a + s.r(-1, 1) * (L >= 5 ? 0.6 : 0.28), 13, { dmg: 2.6 + 0.6 * L, life: L >= 2 ? 0.75 : 0.55, r: L >= 5 ? 1.2 : 0.85, pierce: 99, w }); return 0.085;
    case 'medaillee': s.shot('medal', ox, oy, a, 23, { dmg: (13 + 2 * L) * (L >= 4 ? 1.4 : 1), life: 0.42, r: 0.5, pierce: 1, push: 4, w, plant: slot.n % 4 === 0 }); return 0.44;
    case 'solaire': { const d = (3.1 + 0.6 * L) * (L >= 4 ? 1.5 : 1), len = L >= 2 ? 19 : 14, wd = L >= 3 ? 1.1 : 0.55; if (L >= 6) { for (let i = 0; i < 5; i++) s.beam(p.x, p.y, a + i / 5 * TAU, len, wd, d, w, '#ffdf80', 0.09); } else if (L >= 5) { s.beam(p.x, p.y, a - 0.14, len, wd, d, w, '#ffdf80', 0.09); s.beam(p.x, p.y, a + 0.14, len, wd, d, w, '#ffdf80', 0.09); } else s.beam(p.x, p.y, a, len, wd, d, w, '#ffdf80', 0.09); return 0.07; }
    case 'abyssale': fan(L >= 4 ? 2 : 1, 0.6, b => s.shot('bubble', ox, oy, b, 13, { dmg: (24 + 5 * L) * (L >= 3 ? 1.4 : 1), life: 1.5, r: (L >= 2 ? 1.35 : 1) * s.area, pierce: 99, pop: L >= 5, well: L >= 6, w })); return 0.95;
    case 'agent': {
      const n = L >= 6 ? 7 : L >= 5 ? 4 : L >= 3 ? 2 : 1, seen = []; let lx = p.x, ly = p.y;
      for (let i = 0; i < n; i++) { const e = s.nearest(p.x, p.y, L >= 2 ? 15 : 11.5, q => !seen.includes(q)); if (!e) break; seen.push(e); e.mark = 1.2; s.line(lx, ly, e.x, e.y, 0.16, '#b9a4ff', 0.1); if (L >= 6) { lx = e.x; ly = e.y; } s.hurt(e, (3.2 + 0.6 * L) * (L >= 4 ? 1.5 : 1), { w, dot: e.sleep > 0 ? 0 : 1 }); }
      return 0.075;
    }
    case 'metamorphe': fan(L >= 6 ? 3 : L >= 4 ? 2 : 1, 0.16, b => s.shot('plasma', ox, oy, b + s.r(-0.06, 0.06), 29, { dmg: (13 + 2 * L) * (L >= 2 ? 1.4 : 1), life: 0.7, r: 0.45, pierce: 1, w })); return 0.33;
    case 'chrono': { const q = heat(s, L); fan(L >= 6 ? 4 : L >= 2 ? 2 : 1, 0.1, b => s.shot('pulse', ox, oy, b + s.r(-0.03, 0.03), 36, { dmg: (8 + 1.5 * L) * (L >= 4 ? 1.4 : 1), life: 0.6, r: 0.38, push: 1, w })); return 0.34 / (1 + q * 1.9); }
    case 'gousset': { const d = slot.n % 2 ? 1 : -1; swing(s, L, a, d); if (L >= 4 && d < 0) swing(s, L, a, 1, 0.34); return 0.7; }
    case 'connectee': fan(L >= 6 ? 4 : L >= 2 ? 2 : 1, 0.5, b => s.shot('notif', ox, oy, b + s.r(-0.2, 0.2), 20, { dmg: (15 + 3 * L) * (L >= 4 ? 1.4 : 1), life: 1.2, r: 0.45, push: 2, pierce: L >= 5 ? 1 : 0, w })); return 0.46;
    case 'envers': for (let i = 0; i < (L >= 6 ? 3 : L >= 4 ? 2 : 1); i++) s.onde(p.x, p.y, { dmg: (14 + 4 * L) * (L >= 3 ? 1.4 : 1) * (i ? 0.6 : 1), rmax: (L >= 2 ? 8 : 6.2) * s.area, delay: i * 0.22, boom: L >= 5 && !i, clear: L >= 6 }); return 1.05;
  }
  return 1;
}

// la Chrono : 0 au départ, 1 quand elle est lancée à fond
export const heat = (s, L) => s.me.sprT > 0 ? 1.25 : Math.min(1, (s.me.run || 0) / (L >= 3 ? 9 : 18));
// la Gousset : un coup de chaîne, d'un côté puis de l'autre
function swing(s, L, a, dir, delay = 0) {
  const n = L >= 6 ? 2 : 1, dur = 0.36, span = 2.7;
  s.zone({ k: 'chaine', x: s.p.x, y: s.p.y, r: 1.15, a: a - dir * span / 2, t: 0, life: dur, delay, dir, big: dir > 0, spin: span / dur, n, len: (L >= 2 ? 6.4 : 5) * s.area, dmg: (33 + 7 * L) * (L >= 3 ? 1.4 : 1), push: 9, seen: [], boom: L >= 5 });
}

function dart(s, e, dmg) {
  const p = s.p;
  s.line(p.x, p.y, e.x, e.y, 0.14, '#cfe2ff', 0.22); s.emit('dart', { x: e.x, y: e.y });
  const slept = e.sleep > 0;
  s.hurt(e, dmg, { w: 'detective', push: 5, pa: Math.atan2(e.y - p.y, e.x - p.x) });
  if (!e.dead && !slept) s.putSleep(e, 2.6);
  if ((s.slot('detective')?.lvl || 1) >= 6) for (const q of s.near(e.x, e.y, 3.4).slice(0, 4)) if (q !== e && !(q.sleep > 0)) { s.line(e.x, e.y, q.x, q.y, 0.1, '#cfe2ff', 0.2); s.putSleep(q, 2); }
}

export function fireSpecial(s, slot, a) {
  if (slot.id === 'reve') return specialReve(s, slot, a);
  const p = s.p, L = slot.lvl, k = 1 + (L - 1) * 0.22, A = s.area;
  switch (slot.id) {
    case 'emeraude': s.emit('nova', { x: p.x, y: p.y, r: 11 * A, c: '#7dffc0' }); for (const e of s.near(p.x, p.y, 11 * A)) { s.hurt(e, 16 * k, { w: slot.id }); s.freeze(e, 3 + L * 0.2); } break;
    case 'tourbillon': for (let i = 0; i < 12; i++) s.shot('disc', p.x, p.y, 0, 0, { dmg: 19 * k, life: 9, r: 0.75, bounce: 5, w: slot.id, orbit: { a: i / 12 * TAU, d: 0.5, t: 2.6 } }); break;
    case 'detonante': s.near(p.x, p.y, 16).sort((q, r) => (q.x - p.x) ** 2 + (q.y - p.y) ** 2 - (r.x - p.x) ** 2 - (r.y - p.y) ** 2).slice(0, 10).forEach((e, i) => { s.line(p.x, p.y, e.x, e.y, 0.12, '#ff8a5c', 0.25); e.bombs.push({ q: s.me.i, t: 0.7 + i * 0.09, n: 9, dmg: 60 * k, r: 3.6 }); e.bombs.sort((x, y) => x.t - y.t); s.emit('stick', { x: e.x, y: e.y }); }); break;
    case 'detective': slot.open = 0.9; s.near(p.x, p.y, 20).sort((q, r) => r.hp - q.hp).slice(0, 8).forEach(e => dart(s, e, 85 * k)); break;
    case 'retrograde': s.emit('nova', { x: p.x, y: p.y, r: 16 * A, c: '#8af0ff', inv: 1 }); for (const e of s.near(p.x, p.y, 16 * A)) { if (e.boss) s.hurt(e, 130 * k, { w: slot.id }); else { e.rew = 1.6; e.st = 0; e.t = 0.8; e.z = 0; } } for (const b of s.ebul) { b.vx *= -1.5; b.vy *= -1.5; b.mine = true; b.life = 4; } break;
    case 'etoilee': { const T = s.near(p.x, p.y, 19); for (let i = 0; i < 16; i++) { const e = T.length ? T[s.r(T.length) | 0] : null, b = s.r(TAU), d = s.r(3, 13); s.zone({ k: 'fall', x: e ? e.x + s.r(-1.2, 1.2) : p.x + Math.cos(b) * d, y: e ? e.y + s.r(-1.2, 1.2) : p.y + Math.sin(b) * d, r: 1, t: 0, life: 0.5 + i * 0.09, tick: 0, dmg: 42 * k }); } break; }
    case 'vibrante': for (let i = 0; i < 3; i++) s.ringWave(p.x, p.y, { dmg: 34 * k, rmax: 19 * A, spd: 26, push: 13, big: 1, stun: 1.6, clear: 1, delay: i * 0.38, follow: 1 }); break;
    case 'jouvence': s.emit('nova', { x: p.x, y: p.y, r: 9.5 * A, c: '#ffb0de' }); for (const e of s.near(p.x, p.y, 9.5 * A)) { s.hurt(e, 15 * k, { w: slot.id }); if (!e.dead) s.shrink(e, 8 + L); if (e.boss) s.hurt(e, 90 * k, { w: slot.id }); } break;
    case 'patine': s.emit('nova', { x: p.x, y: p.y, r: 22 * A, c: '#5fe0b0' }); for (const e of s.near(p.x, p.y, 22 * A)) { s.rust(e, 5); s.hurt(e, 28 * k, { w: slot.id }); } break;
    case 'medaillee': for (let i = 0; i < 5; i++) { const b = i / 5 * TAU; s.addTurret(p.x + Math.cos(b) * 3.4, p.y + Math.sin(b) * 3.4, true); } break;
    case 'solaire': s.zone({ k: 'sun', x: p.x, y: p.y, r: 1, a, t: 0, life: 3.2, tick: 0, spin: 3.6, dmg: 7.5 * k }); break;
    case 'abyssale': { const t = s.nearest(p.x, p.y, 14), d = t ? Math.min(9, Math.hypot(t.x - p.x, t.y - p.y)) : 6; s.zone({ k: 'well', x: p.x + Math.cos(a) * d, y: p.y + Math.sin(a) * d, r: 7.5 * A, t: 0, life: 3.4, tick: 0, dmg: 6.5 * k }); break; }
    case 'agent': s.zone({ k: 'decoy', x: p.x + Math.cos(a) * 3, y: p.y + Math.sin(a) * 3, r: 1, t: 0, life: 4.6, a, dmg: 105 * k }); p.inv = Math.max(p.inv, 0.6); break;
    case 'metamorphe': { const f = FORMS[p.formN++ % 3], t = (6 + (L >= 3 ? 2 : 0) + (L >= 5 ? 2 : 0)) * (L >= 6 ? 2 : 1); p.form = { k: f, t, max: t, tick: 0, pow: k * (L >= 5 ? 1.6 : 1) }; s.emit('form', { k: f, x: p.x, y: p.y }); break; }
    case 'chrono': s.me.sprT = 5; s.me.sprK = k; p.dashCd = 0; s.emit('sprint', { x: p.x, y: p.y }); break;
    case 'gousset': s.zone({ k: 'chaine', x: p.x, y: p.y, r: 1.6, a, t: 0, life: 1.7, dir: -1, big: false, spin: TAU * 3 / 1.7, n: 2, len: 9.5 * A, dmg: 30 * k, push: 0, pull: 1, seen: [], fin: 95 * k }); break;
    case 'connectee': s.emit('nova', { x: p.x, y: p.y, r: 15 * A, c: '#ff3f7a' }); for (const e of s.near(p.x, p.y, 15 * A).slice(0, 24)) { if (e.type === 'pile') continue; if (!e.boss) e.stun = Math.max(e.stun || 0, 1.9); e.bombs.push({ q: s.me.i, t: 1.7 + s.r(0.35), n: 9, dmg: 46 * k, r: 2.6, w: 'connectee' }); e.bombs.sort((x, y) => x.t - y.t); } break;
    case 'envers': s.zone({ k: 'cyclo', x: p.x, y: p.y, r: 12 * A, t: 0, life: 2.4, tick: 0, dmg: 9 * k, fin: 44 * k }); break;
  }
}
