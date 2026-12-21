// Cœur du jeu : simulation pure (pas de three.js, pas de DOM). Le rendu lit l'état et la file d'événements.
import { ARENA_R, HOUR_LEN, W, WATCHES, PERKS, PERK_MAX, ENEMIES, BOSS_AT, spawnTable } from './data.js';
import { fireWatch, fireSpecial } from './watches.js';
import { bossAI } from './bosses.js';

const TAU = Math.PI * 2;
export const TRAIL_N = 22, TRAIL_DT = 0.14;
export const angDiff = (a, b) => { let d = (b - a) % TAU; if (d > Math.PI) d -= TAU; if (d < -Math.PI) d += TAU; return d; };

function mulberry(a) {
  return () => { a |= 0; a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
}

export class Sim {
  constructor({ seed = 1, start = 'emeraude', unlocked = ['emeraude'], forge = {}, diff = 1 } = {}) {
    this.rng = mulberry(seed); this.diff = diff; this.dHp = [0.75, 1, 1.35][diff]; this.dDmg = [0.6, 1, 1.3][diff];
    this.unlocked = unlocked; this.forge = forge;
    this.time = 0; this.clock = 0; this.hour = 1; this.hourT = 0;
    this.enemies = []; this.shots = []; this.ebul = []; this.picks = []; this.zones = []; this.haz = [];
    this.ev = []; this.uid = 1;
    this.kills = 0; this.rubis = 0; this.score = 0; this.dmgBy = {}; this.combos = {}; this.comboCount = 0;
    this.streak = 0; this.streakT = 0; this.bestStreak = 0;
    this.perks = {}; this.slots = []; this.active = 0;
    this.lvl = 1; this.xp = 0; this.pendingLevels = 0; this.rerolls = 1 + (forge.reroll || 0);
    const hp = 100 + 10 * (forge.hp || 0);
    this.p = { x: 0, y: 0, vx: 0, vy: 0, a: -Math.PI / 2, r: 0.8, hp, max: hp, inv: 1, dashT: 0, dashCd: 0, dx: 0, dy: -1, form: null, formN: 0, flash: 0, trail: [], trT: 0 };
    this.tension = 0; this.over = 0; this.overMax = 0;
    this.rewinds = 1; this.rewT = 0;
    this.boss = null; this.over12 = false; this.dead = false; this.won = false;
    this.spawnT = 0.5; this.hitN = 0; this.packT = 14; this.eliteT = 30;
    this.addWatch(start);
  }
  // ------------------------------------------------------------ outils
  r(a = 1, b) { return b === undefined ? this.rng() * a : a + this.rng() * (b - a); }
  emit(t, o) { o = o || {}; o.t = t; this.ev.push(o); }
  perk(id) { return this.perks[id] || 0; }
  get area() { return 1 + 0.1 * this.perk('lume'); }
  get dmgMul() { return (1 + 0.12 * this.perk('ressort')) * (1 + 0.05 * (this.forge.dmg || 0)) * (1 + this.lvl * 0.012); }
  get rate() { return 1 + 0.1 * this.perk('echap'); }
  slot(id) { return this.slots.find(s => s.id === id); }
  addWatch(id) { this.slots.push({ id, lvl: 1, cd: 0.2, scd: 0, n: 0, open: 0 }); }

  nearest(x, y, max = 99, filter) {
    let b = null, bd = max * max;
    for (const e of this.enemies) {
      if (e.dead || e.spawnT > 0 || (filter && !filter(e))) continue;
      const d = (e.x - x) ** 2 + (e.y - y) ** 2 - (e.boss ? e.r * e.r : 0);
      if (d < bd) { bd = d; b = e; }
    }
    return b;
  }
  near(x, y, r) { return this.enemies.filter(e => !e.dead && !(e.spawnT > 0) && (e.x - x) ** 2 + (e.y - y) ** 2 < (r + e.r) ** 2); }

  // ------------------------------------------------------------ dégâts
  combo(id, x, y) {
    const first = !this.combos[id];
    this.combos[id] = (this.combos[id] || 0) + 1; this.comboCount++;
    this.emit('combo', { id, x, y, first });
    this.addTension(2.2);
  }
  addTension(v) { if (this.over <= 0) this.tension = Math.min(100, this.tension + v * (1 + 0.2 * this.perk('reserve'))); }

  hurt(e, dmg, o = {}) {
    if (e.dead || e.spawnT > 0) return 0;
    dmg *= this.dmgMul; const had = Math.max(1, e.hp);
    if (e.mark > 0) dmg *= 1.35;
    if (e.shield && !e.frozen) dmg *= 0.25;
    let crit = false;
    if (e.sleep > 0 && !o.dot && !o.nosleep) {
      const l = this.slot('detective')?.lvl || 1;
      dmg *= e.boss ? 1.8 : l >= 4 ? 4 : 3; e.sleep = 0; crit = true; this.combo('delit', e.x, e.y);
    } else if (!o.dot && this.r() < 0.05 + 0.07 * this.perk('rubis')) { dmg *= 2; crit = true; }
    if (this.over > 0 || e.stored > 0) { e.stored = (e.stored || 0) + dmg * 1.6; e.flash = 1; this.emit('store', { x: e.x, y: e.y }); }
    else this.applyDmg(e, dmg, crit, o);
    if (o.w) this.dmgBy[o.w] = (this.dmgBy[o.w] || 0) + Math.min(dmg, had);
    if (o.push && !e.boss) {
      const k = o.push * (e.tiny > 0 ? 1.7 : 1) / (e.type === 'barrel' ? 2.2 : 1);
      e.kx += Math.cos(o.pa) * k; e.ky += Math.sin(o.pa) * k;
      if (e.tiny > 0 && o.push > 7 && !(e.flung > 0)) { e.flung = 0.7; this.combo('pichenette', e.x, e.y); }
    }
    return dmg;
  }
  applyDmg(e, dmg, crit, o = {}) {
    e.hp -= dmg; e.flash = o.dot ? Math.max(e.flash, 0.16) : 1;
    this.emit('hit', { x: e.x, y: e.y, d: dmg, crit, dot: o.dot, w: o.w, big: e.boss, r: e.r, a: o.pa });
    if (e.hp <= 0) this.kill(e, o);
  }
  kill(e, o = {}) {
    if (e.dead) return;
    e.dead = true; this.kills++; this.streak++; this.streakT = 2.6; this.bestStreak = Math.max(this.bestStreak, this.streak);
    this.score += (e.boss ? 2000 : e.xp * 10 * (e.elite ? 5 : 1)) * (1 + Math.min(this.streak, 100) * 0.01) | 0;
    this.addTension(e.boss ? 40 : e.elite ? 12 : 1.15 + e.xp * 0.25);
    this.emit('kill', { x: e.x, y: e.y, type: e.type, r: e.r, boss: e.boss, elite: e.elite, frozen: e.frozen > 0, rust: e.rust, tiny: e.tiny > 0, a: o.pa });
    const n = e.boss ? 24 : e.elite ? 7 : 1;
    for (let i = 0; i < n; i++) this.drop(e.x, e.y, 'xp', e.boss || e.elite ? Math.ceil(e.xp * (e.elite ? 0.8 : 0.1)) : e.xp, n > 1 ? 5 + this.r(4) : 2);
    if (e.elite) { this.drop(e.x, e.y, 'rubis', 3, 4); if (this.r() < 0.5) this.drop(e.x, e.y, 'heal', 20, 4); }
    else if (e.boss) { for (let i = 0; i < 5; i++) this.drop(e.x, e.y, 'rubis', 4, 7); this.drop(e.x, e.y, 'heal', 45, 5); }
    else { const q = this.r(); if (q < 0.011) this.drop(e.x, e.y, 'heal', 15, 3); else if (q < 0.019) this.drop(e.x, e.y, 'rubis', 1, 3); else if (q < 0.022) this.drop(e.x, e.y, 'magnet', 1, 3); }
    // effets de mort
    if (e.rust >= 1 && this.slot('patine')?.lvl >= 4) for (const n2 of this.near(e.x, e.y, 3 * this.area)) this.rust(n2, 1.5);
    if (e.type === 'barrel' && !(e.tiny > 0)) for (let i = 0; i < 3; i++) { const g = this.spawn('gear', e.x + this.r(-1, 1), e.y + this.r(-1, 1), 0.01); g.kx = this.r(-9, 9); g.ky = this.r(-9, 9); }
    if (e.boss) {
      this.boss = null; this.ebul.length = 0; this.haz.length = 0;
      for (const q of this.enemies) if (!q.dead && !q.boss) { q.dead = true; this.emit('kill', { x: q.x, y: q.y, type: q.type, r: q.r }); this.drop(q.x, q.y, 'xp', q.xp, 2); }
      this.emit('bossdead', { x: e.x, y: e.y, type: e.type });
      for (const k of this.picks) k.mag = true;
      if (e.type === 'b12' && !this.won) { this.won = true; this.rubis += 40; this.emit('win'); }
      this.nextHour();
    }
  }
  explode(x, y, r, dmg, o = {}) {
    r *= this.area;
    const well = this.zones.find(z => z.k === 'well' && (z.x - x) ** 2 + (z.y - y) ** 2 < z.r * z.r);
    if (well && !o.mini) { r *= 1.55; dmg *= 1.5; this.combo('implosion', x, y); }
    this.emit('boom', { x, y, r, mini: o.mini, c: o.c });
    let oxy = false;
    for (const e of this.near(x, y, r)) {
      const wasF = e.frozen > 0 && !e.boss, wasR = e.rust >= 1;
      this.hurt(e, dmg, { w: o.w, push: o.mini ? 3 : 8, pa: Math.atan2(e.y - y, e.x - x) });
      if (wasF && !o.mini && !o.shard) {
        this.combo('verre', e.x, e.y); e.frozen = 0;
        for (let i = 0; i < 6; i++) this.shot('shard', e.x, e.y, i / 6 * TAU + this.r(0.5), 24, { dmg: dmg * 0.35, life: 0.45, r: 0.35, pierce: 1, w: o.w, skip: e.id });
        this.emit('shatter', { x: e.x, y: e.y });
      }
      if (wasR && !oxy && !o.mini) { oxy = true; this.combo('oxyde', e.x, e.y); for (const q of this.near(e.x, e.y, 5 * this.area)) this.rust(q, 2); this.emit('rustnova', { x: e.x, y: e.y, r: 5 }); }
    }
  }
  freeze(e, t) { if (e.dead || e.spawnT > 0) return; if (e.boss) { if (e.frzCd > 0) return; t *= 0.3; e.frzCd = 5; } if (!(e.frozen > 0)) this.emit('freeze', { x: e.x, y: e.y, r: e.r }); e.frozen = Math.max(e.frozen, t); }
  putSleep(e, t) { if (e.dead) return; if (e.boss) t *= 0.35; e.sleep = Math.max(e.sleep, t); this.emit('sleep', { x: e.x, y: e.y }); }
  rust(e, n) { if (e.dead || e.spawnT > 0) return; const b = e.rust; e.rust = Math.min(5, e.rust + n); e.rustT = 5; if (b < 1 && e.rust >= 1) this.emit('rust', { x: e.x, y: e.y }); }
  shrink(e, t) {
    if (e.dead || e.spawnT > 0) return;
    if (e.boss) { this.hurt(e, 26, { w: 'jouvence' }); return; }
    if (e.tiny > 0) { e.tiny = t; return; }
    e.tiny = t; e.r = e.r0 * 0.42; e.hp = Math.max(1, e.hp * 0.35); e.shield = 0; e.alarm = 0; e.st = 0;
    this.emit('shrink', { x: e.x, y: e.y });
  }
  shot(k, x, y, a, spd, o) {
    if (this.shots.length > 260) return null;
    const s = { k, x, y, a, vx: Math.cos(a) * spd, vy: Math.sin(a) * spd, r: 0.4, dmg: 1, life: 1, t: 0, pierce: 0, hit: [], id: this.uid++, ...o };
    if (o && o.skip) s.hit.push(o.skip);
    this.shots.push(s); return s;
  }
  bullet(x, y, a, spd, dmg = 9, o) { if (this.ebul.length < 260) this.ebul.push({ x, y, vx: Math.cos(a) * spd, vy: Math.sin(a) * spd, r: 0.32, dmg, life: 6, ...o }); }
  drop(x, y, k, v, sp) { if (k === 'xp' && this.picks.length > 220) { const q = this.picks.find(p => p.k === 'xp'); if (q) { q.v += v; return; } } const a = this.r(TAU); this.picks.push({ x, y, k, v, vx: Math.cos(a) * sp, vy: Math.sin(a) * sp, t: 0 }); }
  line(x0, y0, x1, y1, w, c, life = 0.12, jag = 0) { this.emit('line', { x0, y0, x1, y1, w, c, life, jag }); }

  // ------------------------------------------------------------ apparition
  spawn(type, x, y, delay = 0.7, elite = false) {
    const d = ENEMIES[type], h = this.hour;
    const m = 1 + 0.27 * (h - 1) + 0.045 * (h - 1) ** 2 + (h > 12 ? (h - 12) * 0.9 : 0);
    const R = ARENA_R - d.r - 0.5, l = Math.hypot(x, y); if (l > R) { x *= R / l; y *= R / l; }
    const hp = (d.boss ? d.hp * (h > 12 ? 1 + (h - 12) * 0.35 : 1) : d.hp * m * (elite ? 6 : 1)) * this.dHp;
    const e = {
      id: this.uid++, type, x, y, kx: 0, ky: 0, r: d.r * (elite ? 1.45 : 1), r0: d.r * (elite ? 1.45 : 1), hp, max: hp, spd: d.spd * (1 + Math.min(h, 16) * 0.018), dmg: d.dmg * (1 + 0.055 * (h - 1)) * this.dDmg, xp: d.xp, boss: !!d.boss, elite,
      a: this.r(TAU), t: this.r(1), st: 0, st2: 0, ph: this.r(TAU), frozen: 0, sleep: 0, rust: 0, rustT: 0, tiny: 0, youth: 0, slow: 0, wet: 0, mark: 0, flash: 0, stored: 0, haste: 0, z: 0,
      trail: [], trT: 0, rew: 0, spawnT: delay, sp0: delay, flung: 0, bombs: [], frzCd: 0, shield: 0, dead: false,
    };
    this.enemies.push(e);
    if (delay > 0.1) this.emit('spawn', { x, y, r: e.r, boss: e.boss });
    return e;
  }
  pick() {
    const t = spawnTable(this.hour); let s = 0; for (const [, w] of t) s += w; let q = this.r(s);
    for (const [k, w] of t) { q -= w; if (q <= 0) return k; } return 'gear';
  }
  around(dmin, dmax) {
    for (let i = 0; i < 12; i++) { const a = this.r(TAU), d = this.r(dmin, dmax), x = this.p.x + Math.cos(a) * d, y = this.p.y + Math.sin(a) * d; if (Math.hypot(x, y) < ARENA_R - 1.5) return [x, y]; }
    const a = this.r(TAU); return [Math.cos(a) * 20, Math.sin(a) * 20];
  }
  director(dt) {
    const h = this.hour, alive = this.enemies.length, cap = Math.min(150, 26 + h * 9);
    this.spawnT -= dt * (this.boss ? 0.28 : 1);
    if (this.spawnT <= 0 && alive < cap) {
      this.spawnT = Math.max(0.16, 0.98 - h * 0.066) * (0.75 + this.r(0.5));
      const [x, y] = this.around(10, 18); this.spawn(this.pick(), x, y);
    }
    if (this.boss) return;
    this.packT -= dt;
    if (this.packT <= 0 && alive < cap + 10) {
      this.packT = 15 - Math.min(6, h * 0.5) + this.r(4);
      const k = this.r() < 0.6 ? 'gear' : this.pick(), n = 5 + Math.min(12, h), q = this.r();
      if (q < 0.5) { for (let i = 0; i < n; i++) { const a = i / n * TAU; this.spawn(k === 'barrel' || k === 'glass' ? 'gear' : k, this.p.x + Math.cos(a) * 13, this.p.y + Math.sin(a) * 13, 1.1); } }
      else { const [x, y] = this.around(13, 17); for (let i = 0; i < n; i++) this.spawn(k === 'barrel' || k === 'glass' ? 'gear' : k, x + this.r(-3, 3), y + this.r(-3, 3), 0.9); }
    }
    this.eliteT -= dt;
    if (this.eliteT <= 0 && h >= 2) { this.eliteT = 34 - Math.min(14, h); const [x, y] = this.around(12, 16); let k = this.pick(); if (k === 'alarm') k = 'gear'; this.spawn(k, x, y, 1.2, true); this.emit('elite', { x, y }); }
  }
  nextHour() {
    this.hour++; this.hourT = 0; this.rubis += 2; this.emit('hour', { h: this.hour });
    if (this.hour % 3 === 0) {
      const k = BOSS_AT[this.hour % 12]; const p = this.p;
      let x = 0, y = 0; if (k !== 'b12') { const l = Math.hypot(p.x, p.y) || 1; x = -p.x / l * 10; y = -p.y / l * 10 - 3; }
      if (k === 'b12' && Math.hypot(p.x, p.y) < 9) { const a = Math.atan2(p.y || 1, p.x); p.x = Math.cos(a) * 9; p.y = Math.sin(a) * 9; }
      this.boss = this.spawn(k, x, y, 2.4); this.emit('boss', { type: k, x, y });
    }
  }

  // ------------------------------------------------------------ cartes de montée en grade
  choices(n = 3) {
    const pool = [];
    for (const s of this.slots) if (s.lvl < 5) pool.push({ k: 'up', id: s.id, lvl: s.lvl + 1, w: 3.2 });
    if (this.slots.length < 4) for (const id of this.unlocked) if (!this.slot(id)) pool.push({ k: 'new', id, lvl: 1, w: this.slots.length < 2 ? 5 : 2.4 });
    for (const p of PERKS) if (this.perk(p.id) < PERK_MAX) pool.push({ k: 'perk', id: p.id, lvl: this.perk(p.id) + 1, w: 1.15 });
    const out = [];
    while (out.length < n && pool.length) {
      const force = out.length === 0 && pool.some(c => c.k !== 'perk');
      let s = 0; for (const c of pool) if (!force || c.k !== 'perk') s += c.w;
      let q = this.r(s), i = 0;
      for (; i < pool.length; i++) { if (force && pool[i].k === 'perk') continue; q -= pool[i].w; if (q <= 0) break; }
      out.push(pool.splice(Math.min(i, pool.length - 1), 1)[0]);
    }
    if (!out.length) out.push({ k: 'heal', id: 'heal', lvl: 1 });
    return out;
  }
  choose(c) {
    if (c.k === 'up') this.slot(c.id).lvl++;
    else if (c.k === 'new') this.addWatch(c.id);
    else if (c.k === 'perk') { this.perks[c.id] = c.lvl; if (c.id === 'saphir') { this.p.max += 25; this.p.hp = Math.min(this.p.max, this.p.hp + 25); } }
    else this.p.hp = this.p.max;
    this.pendingLevels--;
    this.p.inv = Math.max(this.p.inv, 0.9);
    this.emit('chosen', { c });
  }
  xpNeed() { return Math.round(6 + this.lvl * 4.4 + this.lvl * this.lvl * 0.72); }

  // ------------------------------------------------------------ joueur
  hitPlayer(d, x, y) {
    const p = this.p;
    if (p.inv > 0 || p.dashT > 0 || this.over > 0 || this.rewT > 0 || this.dead) return false;
    if (p.form) d *= 0.25;
    d *= 1 - 0.09 * this.perk('etanche');
    p.hp -= d; p.inv = 0.65; p.flash = 1; this.streak = 0;
    this.emit('ouch', { x: p.x, y: p.y, d });
    if (p.hp <= 0) {
      if (this.rewinds > 0) { this.rewinds--; p.hp = 1; this.rewT = 1.5; this.ebul.length = 0; this.haz.length = 0; this.emit('rewind'); }
      else { p.hp = 0; this.dead = true; this.emit('dead', { x: p.x, y: p.y }); }
    }
    return true;
  }
  stepPlayer(dt, inp) {
    const p = this.p;
    p.inv -= dt; p.flash = Math.max(0, p.flash - dt * 3); p.dashCd -= dt;
    let mx = inp.mx, my = inp.my; const m = Math.hypot(mx, my); if (m > 1) { mx /= m; my /= m; }
    if (m > 0.15) { p.dx = mx / Math.hypot(mx, my); p.dy = my / Math.hypot(mx, my); }
    let spd = 8.6 * (1 + 0.07 * this.perk('huile')) * (this.over > 0 ? 1.45 : 1);
    if (p.form) { spd *= p.form.k === 'comet' ? 1.75 : p.form.k === 'ball' ? 1.3 : 1.1; p.form.t -= dt; this.stepForm(dt); if (p.form.t <= 0) { this.emit('unform', { x: p.x, y: p.y }); p.form = null; p.inv = 0.8; } }
    if (inp.dash && p.dashCd <= 0) {
      p.dashT = 0.2; p.dashCd = 1.7 * Math.pow(0.86, this.perk('antichoc')); p.ddx = p.dx; p.ddy = p.dy; p.dashHit = []; this.emit('dash', { x: p.x, y: p.y, a: Math.atan2(p.dy, p.dx) });
    }
    if (p.dashT > 0) {
      p.dashT -= dt; p.vx = p.ddx * 30; p.vy = p.ddy * 30;
      if (this.perk('antichoc')) for (const e of this.near(p.x, p.y, 1.6)) if (!p.dashHit.includes(e.id)) { p.dashHit.push(e.id); this.hurt(e, 14 + 12 * this.perk('antichoc'), { push: 12, pa: Math.atan2(e.y - p.y, e.x - p.x) }); }
      if (p.dashT <= 0) p.inv = Math.max(p.inv, 0.12);
    } else { const k = 1 - Math.exp(-dt * 14); p.vx += (mx * spd - p.vx) * k; p.vy += (my * spd - p.vy) * k; }
    p.x += p.vx * dt; p.y += p.vy * dt;
    const l = Math.hypot(p.x, p.y), R = ARENA_R - 1; if (l > R) { p.x *= R / l; p.y *= R / l; }
    p.trT -= dt; if (p.trT <= 0) { p.trT = TRAIL_DT; p.trail.push(p.x, p.y); if (p.trail.length > TRAIL_N * 2) p.trail.splice(0, 2); }
  }
  stepForm(dt) {
    const p = this.p, f = p.form, mul = f.pow; f.tick -= dt;
    if (f.k === 'ball') {
      for (const e of this.near(p.x, p.y, 1.9)) if (!(e.ballCd > this.time)) { e.ballCd = this.time + 0.3; this.hurt(e, 55 * mul, { w: 'metamorphe', push: 20, pa: Math.atan2(e.y - p.y, e.x - p.x) }); this.emit('crush', { x: e.x, y: e.y }); }
    } else if (f.k === 'tesla' && f.tick <= 0) {
      f.tick = 0.13; let x = p.x, y = p.y; const seen = [];
      for (let i = 0; i < 5; i++) { const e = this.nearest(x, y, i ? 7 : 12, q => !seen.includes(q)); if (!e) break; seen.push(e); this.line(x, y, e.x, e.y, 0.35, '#c8ff7a', 0.16, 1); x = e.x; y = e.y; this.zap(e, 17 * mul); }
      this.emit('zap', { x: p.x, y: p.y });
    } else if (f.k === 'comet' && f.tick <= 0) {
      f.tick = 0.07; this.zones.push({ k: 'fire', x: p.x, y: p.y, r: 1.5, t: 0, life: 1.7, dmg: 11 * mul, tick: 0 });
      for (const e of this.near(p.x, p.y, 1.7)) this.hurt(e, 20 * mul, { w: 'metamorphe', push: 9, pa: Math.atan2(e.y - p.y, e.x - p.x) });
    }
  }
  zap(e, dmg) {
    const wet = e.wet > 0; this.hurt(e, dmg, { w: 'metamorphe', push: 1, pa: this.r(TAU) });
    if (wet) { e.wet = 0; this.combo('circuit', e.x, e.y); let n = 0; for (const q of this.near(e.x, e.y, 7 * this.area)) { if (q === e || n > 5) continue; n++; this.line(e.x, e.y, q.x, q.y, 0.3, '#c8ff7a', 0.2, 1); q.wet = 0; this.hurt(q, dmg * 1.5, { w: 'metamorphe' }); } }
  }

  // ------------------------------------------------------------ boucle
  step(dt, inp) {
    if (this.dead) return;
    this.time += dt;
    if (this.rewT > 0) { this.stepRewind(dt); return; }
    const frozen = this.over > 0;
    if (!frozen) { this.clock += dt; if (!this.boss) { this.hourT += dt; if (this.hourT >= HOUR_LEN) this.nextHour(); } }
    if (this.streakT > 0 && !frozen) { this.streakT -= dt; if (this.streakT <= 0) this.streak = 0; }
    this.stepPlayer(dt, inp);
    const p = this.p;
    if (inp.over && this.tension >= 100 && this.over <= 0) { this.tension = 0; this.over = this.overMax = 3 + 0.4 * this.perk('reserve'); this.emit('over', { x: p.x, y: p.y }); }
    if (inp.swap >= 0 && inp.swap < this.slots.length && inp.swap !== this.active) { this.active = inp.swap; this.emit('swap', { i: inp.swap }); }
    // visée
    const near = this.nearest(p.x, p.y, 22);
    let aim = inp.aim; const manual = aim !== null && aim !== undefined;
    if (!manual) aim = near ? Math.atan2(near.y - p.y, near.x - p.x) : Math.atan2(p.dy, p.dx);
    p.a += angDiff(p.a, aim) * (1 - Math.exp(-dt * 22));
    for (let i = 0; i < this.slots.length; i++) {
      const s = this.slots[i], act = i === this.active;
      s.cd -= dt * this.rate * (act ? 1 : 0.5) * (frozen ? 1.5 : 1); s.scd -= dt; s.open = Math.max(0, s.open - dt);
      if (s.cd <= 0) {
        let a = aim, ok = manual ? inp.fire : !!near;
        if (!act) { const t = this.nearest(p.x, p.y, 17); ok = !!t; if (t) a = Math.atan2(t.y - p.y, t.x - p.x); }
        if (ok) { s.cd = Math.max(s.cd, -0.03) + fireWatch(this, s, a, act); } else s.cd = 0;
      }
    }
    const as = this.slots[this.active];
    if (inp.special && as.scd <= 0) { as.scd = as.smax = W[as.id].scd * Math.pow(0.9, this.perk('complic')); this.emit('special', { id: as.id, x: p.x, y: p.y }); fireSpecial(this, as, aim); }

    this.stepShots(dt); this.stepZones(dt);
    if (frozen) { this.over -= dt; if (this.over <= 0) this.release(); }
    else { this.stepEnemies(dt); this.stepBullets(dt); this.stepHaz(dt); this.director(dt); }
    // dégâts emmagasinés : explosion en cascade
    if (!frozen) for (const e of this.enemies) if (e.stored > 0 && !e.dead) { e.relT -= dt; if (e.relT <= 0) { const d = e.stored; e.stored = 0; this.emit('pop', { x: e.x, y: e.y, r: e.r }); this.applyDmg(e, d, true, {}); } }
    this.stepPicks(dt);
    this.enemies = this.enemies.filter(e => !e.dead);
  }
  release() {
    this.over = 0; const p = this.p; this.emit('release', { x: p.x, y: p.y }); p.inv = 0.7;
    this.ebul = this.ebul.filter(b => (b.x - p.x) ** 2 + (b.y - p.y) ** 2 > 64);
    for (const e of this.enemies) e.relT = 0.05 + Math.hypot(e.x - p.x, e.y - p.y) * 0.022;
  }
  stepRewind(dt) {
    this.rewT -= dt;
    const back = o => { o.trT = 0; if (o.trail.length >= 2) { const n = o.trail.length, tx = o.trail[n - 2], ty = o.trail[n - 1], d = Math.hypot(tx - o.x, ty - o.y), v = dt * 32; if (d < v || d < 0.05) { o.x = tx; o.y = ty; o.trail.splice(n - 2, 2); } else { o.x += (tx - o.x) / d * v; o.y += (ty - o.y) / d * v; } } };
    back(this.p); for (const e of this.enemies) back(e);
    this.p.hp = Math.min(this.p.max * 0.6, this.p.hp + this.p.max * 0.6 * dt / 1.4);
    if (this.rewT <= 0) { this.p.inv = 1.8; this.tension = 100; this.emit('rewound', { x: this.p.x, y: this.p.y }); for (const e of this.near(this.p.x, this.p.y, 9)) if (!e.boss) { const a = Math.atan2(e.y - this.p.y, e.x - this.p.x); e.kx += Math.cos(a) * 26; e.ky += Math.sin(a) * 26; } }
  }

  stepEnemies(dt) {
    const p = this.p, dec = this.zones.find(z => z.k === 'decoy'), E = this.enemies;
    for (const e of E) {
      e.flash = Math.max(0, e.flash - dt * 6);
      if (e.spawnT > 0) { e.spawnT -= dt; continue; }
      if (e.frzCd > 0) e.frzCd -= dt; if (e.mark > 0) e.mark -= dt; if (e.wet > 0) e.wet -= dt; if (e.slow > 0) e.slow -= dt; if (e.haste > 0) e.haste -= dt; if (e.flung > 0) e.flung -= dt;
      if (e.tiny > 0) { e.tiny -= dt; if (e.tiny <= 0) { e.r = e.r0; e.youth = 0; } }
      if (e.rust > 0) {
        e.rustT -= dt; e.rtick = (e.rtick || 0) - dt;
        if (e.rtick <= 0 && e.rust >= 0.5) { e.rtick = 0.5; const l = this.slot('patine')?.lvl || 1; this.hurt(e, (2.2 + e.rust * 2.1) * (l >= 3 ? 1.5 : 1) * (1 + this.hour * 0.06), { dot: 1, w: 'patine' }); if (e.dead) continue; }
        if (e.rustT <= 0) e.rust = Math.max(0, e.rust - dt * 2);
      }
      for (const b of e.bombs) { b.t -= dt; const n = Math.ceil(b.t * 3.4); if (n !== b.n) { b.n = n; this.emit('beep', { x: e.x, y: e.y, n }); } }
      if (e.bombs.length && e.bombs[0].t <= 0) { const b = e.bombs.shift(); this.explode(e.x, e.y, b.r, b.dmg, { w: 'detonante', c: '#ff7a3c' }); if (b.mini) for (let i = 0; i < 3; i++) this.shot('mini', e.x, e.y, this.r(TAU), 11, { dmg: b.dmg * 0.35, life: 0.5, r: 0.3, boom: 1.7, w: 'detonante', skip: e.id }); if (e.dead) continue; }
      // recul
      const kd = Math.exp(-dt * (e.flung > 0 ? 1.5 : 5)); e.x += e.kx * dt; e.y += e.ky * dt; e.kx *= kd; e.ky *= kd;
      if (e.flung > 0) for (const q of this.near(e.x, e.y, 0.5)) if (q !== e && !(q.flung > 0) && !(q.flCd > this.time)) { q.flCd = this.time + 0.3; this.hurt(q, 32 + this.hour * 5, { w: 'jouvence', push: 8, pa: Math.atan2(e.ky, e.kx) }); }
      if (e.rew > 0) {
        e.rew -= dt; const n = e.trail.length;
        if (n >= 2) { const tx = e.trail[n - 2], ty = e.trail[n - 1], d = Math.hypot(tx - e.x, ty - e.y), v = dt * 15; if (d < v) { e.x = tx; e.y = ty; e.trail.splice(n - 2, 2); } else { e.x += (tx - e.x) / d * v; e.y += (ty - e.y) / d * v; } }
        e.ph -= dt * 8; if (e.rew <= 0) this.hurt(e, 45 + this.hour * 4, { w: 'retrograde' });
        continue;
      }
      if (e.frozen > 0) { e.frozen -= dt; continue; }
      if (e.sleep > 0) { e.sleep -= dt; continue; }
      e.trT -= dt; if (e.trT <= 0) { e.trT = TRAIL_DT; e.trail.push(e.x, e.y); if (e.trail.length > TRAIL_N * 2) e.trail.splice(0, 2); }
      const tgt = dec && !e.boss ? dec : p, dx = tgt.x - e.x, dy = tgt.y - e.y, d = Math.hypot(dx, dy) || 1, ang = Math.atan2(dy, dx);
      let sp = e.spd * (1 - Math.min(0.55, e.rust * 0.11)) * (e.slow > 0 ? 0.45 : 1) * (e.haste > 0 ? 1.45 : 1);
      const sdt = dt * sp / (e.spd || 1);
      if (e.boss) bossAI(this, e, dt, dx, dy, d, ang);
      else if (e.tiny > 0) { const f = this.slot('jouvence')?.lvl >= 4 ? -0.7 : 0.8; e.x += dx / d * sp * f * dt; e.y += dy / d * sp * f * dt; e.a = ang; e.ph += dt * 12; }
      else this.ai(e, sdt || dt, dt, sp, dx / d, dy / d, d, ang);
      // contact
      const rr = e.r + p.r;
      if ((p.x - e.x) ** 2 + (p.y - e.y) ** 2 < rr * rr && e.z < 1) {
        if (e.tiny > 0) { this.emit('squish', { x: e.x, y: e.y }); this.hurt(e, e.hp + 1, { w: 'jouvence' }); this.addTension(1); if (this.slot('jouvence')?.lvl >= 5) p.hp = Math.min(p.max, p.hp + 1.5); }
        else if (this.hitPlayer(e.dmg, e.x, e.y) && !e.boss) { const a = Math.atan2(e.y - p.y, e.x - p.x); e.kx += Math.cos(a) * 14; e.ky += Math.sin(a) * 14; }
      }
      const l = Math.hypot(e.x, e.y), R = ARENA_R - e.r; if (l > R) { e.x *= R / l; e.y *= R / l; }
    }
    // séparation
    for (let i = 0; i < E.length; i++) { const a = E[i]; if (a.dead || a.spawnT > 0) continue; for (let j = i + 1; j < E.length; j++) { const b = E[j]; const dx = b.x - a.x, rr = (a.r + b.r) * 0.95; if (dx > rr || dx < -rr) continue; const dy = b.y - a.y; if (dy > rr || dy < -rr || b.dead || b.spawnT > 0) continue; const d2 = dx * dx + dy * dy; if (d2 < rr * rr && d2 > 1e-5) { const d = Math.sqrt(d2), o = (rr - d) * 0.35, ma = a.boss ? 0 : b.boss ? 1 : b.r / (a.r + b.r), mb = b.boss ? 0 : a.boss ? 1 : a.r / (a.r + b.r); a.x -= dx / d * o * ma * 2; a.y -= dy / d * o * ma * 2; b.x += dx / d * o * mb * 2; b.y += dy / d * o * mb * 2; } } }
  }
  ai(e, sdt, dt, sp, ux, uy, d, ang) {
    const go = (k = 1) => { e.x += ux * sp * k * dt; e.y += uy * sp * k * dt; };
    e.t -= sdt;
    switch (e.type) {
      case 'gear': e.a += angDiff(e.a, ang) * Math.min(1, dt * 5); e.x += Math.cos(e.a) * sp * dt; e.y += Math.sin(e.a) * sp * dt; e.ph += sp * dt / e.r; break;
      case 'barrel': go(); e.a = ang; e.ph += dt * 1.4; break;
      case 'spring':
        if (e.st === 0) { e.z = 0; e.a = ang; if (e.t <= 0) { e.st = 1; e.t = 0.62; const L = Math.min(d, 5.2); e.jx = ux * L / 0.62; e.jy = uy * L / 0.62; } }
        else { e.x += e.jx * sdt; e.y += e.jy * sdt; const k = 1 - e.t / 0.62; e.z = Math.max(0, Math.sin(k * Math.PI) * 2.3); if (e.t <= 0) { e.st = 0; e.z = 0; e.t = 0.5 + this.r(0.5); this.emit('land', { x: e.x, y: e.y }); } }
        break;
      case 'pin':
        if (e.st === 0) { e.a += angDiff(e.a, ang) * Math.min(1, dt * 7); if (d > 7.5) go(); else if (e.t <= 0) { e.st = 1; e.t = 0.6; } }
        else if (e.st === 1) { e.a += angDiff(e.a, ang) * Math.min(1, dt * 3); if (e.t <= 0) { e.st = 2; e.t = 0.42; this.emit('charge', { x: e.x, y: e.y }); } }
        else { e.x += Math.cos(e.a) * 25 * sdt; e.y += Math.sin(e.a) * 25 * sdt; if (e.t <= 0) { e.st = 0; e.t = 1.1 + this.r(0.6); } }
        break;
      case 'alarm':
        e.a = ang;
        if (e.st === 0) { go(); e.ph += dt * 6; if (d < 2.6) { e.st = 1; e.t = 0.72; this.emit('ring', { x: e.x, y: e.y }); } }
        else if (e.t <= 0) {
          this.emit('boom', { x: e.x, y: e.y, r: 3.3, foe: 1 }); e.dead = true; this.kills++;
          if ((this.p.x - e.x) ** 2 + (this.p.y - e.y) ** 2 < 3.6 ** 2) this.hitPlayer(e.dmg, e.x, e.y);
          for (const q of this.near(e.x, e.y, 3.3)) this.hurt(q, 60, { push: 8, pa: Math.atan2(q.y - e.y, q.x - e.x) });
          this.drop(e.x, e.y, 'xp', e.xp, 2);
        }
        break;
      case 'quartz':
        e.a = ang; e.ph += dt * 1.5; if (d > 11) go(); else if (d < 7) go(-0.8); else { e.x += -uy * sp * 0.6 * dt; e.y += ux * sp * 0.6 * dt; }
        if (e.st === 0 && e.t <= 0) { e.st = 1; e.t = 0.55; }
        else if (e.st === 1 && e.t <= 0) { const n = e.elite ? 7 : this.hour >= 8 ? 3 : 1; for (let i = 0; i < n; i++) this.bullet(e.x, e.y, ang + (i - (n - 1) / 2) * 0.24, 8.5, e.dmg); this.emit('shoot', { x: e.x, y: e.y }); e.st = 0; e.t = 2.3 + this.r(1); }
        break;
      case 'glass':
        e.a = ang; if (d > 9) go(); else if (d < 6) go(-0.7);
        e.ph += dt; if (e.t <= 0) { e.t = 2.6; e.st2 = 1; this.emit('aura', { x: e.x, y: e.y, r: 7 }); for (const q of this.near(e.x, e.y, 7)) if (q !== e && !q.boss) { q.haste = 2.4; q.hp = Math.min(q.max, q.hp + q.max * 0.12); } }
        e.st2 = Math.max(0, e.st2 - dt * 2);
    }
  }
  stepShots(dt) {
    const E = this.enemies;
    for (const s of this.shots) {
      s.t += dt; s.life -= dt;
      if (s.orbit) { s.orbit.t -= dt; s.orbit.a += dt * 7; s.orbit.d = Math.min(4.2, s.orbit.d + dt * 14); s.x = this.p.x + Math.cos(s.orbit.a) * s.orbit.d; s.y = this.p.y + Math.sin(s.orbit.a) * s.orbit.d; s.hit.length = s.t % 0.35 < dt ? 0 : s.hit.length; if (s.orbit.t <= 0) { const a = s.orbit.a; s.vx = Math.cos(a) * 24; s.vy = Math.sin(a) * 24; s.orbit = null; s.life = 1.6; s.hit.length = 0; } }
      else { s.x += s.vx * dt; s.y += s.vy * dt; }
      if (s.k === 'wave') s.r = Math.min(s.rmax, s.r + dt * 5);
      if (s.k === 'bubble') { s.vx *= 1 - dt * 0.7; s.vy *= 1 - dt * 0.7; for (const e of this.near(s.x, s.y, s.r + 0.7)) if (!e.boss && this.over <= 0) { e.x += (s.x - e.x) * dt * 4 + s.vx * dt * 0.8; e.y += (s.y - e.y) * dt * 4 + s.vy * dt * 0.8; e.slow = 0.6; e.wet = 5; } }
      const dist = Math.hypot(s.x, s.y);
      if (dist > ARENA_R - 0.3) { if (s.k === 'disc' && s.bounce > 0) { const nx = s.x / dist, ny = s.y / dist, d = s.vx * nx + s.vy * ny; if (d > 0) { s.vx -= 2 * d * nx; s.vy -= 2 * d * ny; s.bounce--; s.hit.length = 0; this.emit('clink', { x: s.x, y: s.y }); } } else s.life = 0; }
      if (s.life > 0) for (const e of E) {
        if (e.dead || e.spawnT > 0) continue;
        const dx = e.x - s.x, dy = e.y - s.y, rr = e.r + s.r; if (dx * dx + dy * dy > rr * rr) continue;
        if (s.hit.includes(e.id)) continue; s.hit.push(e.id);
        this.shotHit(s, e); if (s.life <= 0) break;
      }
      if (s.life <= 0 && !s.done) { s.done = true; this.shotEnd(s); }
    }
    this.shots = this.shots.filter(s => s.life > 0);
  }
  shotHit(s, e) {
    const pa = Math.atan2(s.vy, s.vx), o = { w: s.w, push: s.push || 0, pa };
    switch (s.k) {
      case 'needle': { this.hurt(e, s.dmg, { ...o, push: 2 }); this.hitN++; const sl = this.slot('emeraude'), l = sl?.lvl || 1; if (this.hitN % (l >= 3 ? 3 : 5) === 0) this.freeze(e, l >= 5 ? 3 : 1.6); break; }
      case 'disc': {
        let d = s.dmg; if (e.rust >= 1) { d *= 2.2; this.combo('grippage', e.x, e.y); for (const q of this.near(e.x, e.y, 3)) if (q !== e) this.rust(q, 1); }
        this.hurt(e, d, { ...o, push: 3 }); this.emit('clink', { x: e.x, y: e.y });
        if (s.orbit) return; if (s.bounce-- <= 0) { s.life = 0; return; }
        const n = this.nearest(s.x, s.y, 10, q => q !== e && !s.hit.includes(q.id)); const sp = Math.hypot(s.vx, s.vy); const a = n ? Math.atan2(n.y - s.y, n.x - s.x) : pa + Math.PI + this.r(-0.8, 0.8);
        s.vx = Math.cos(a) * sp; s.vy = Math.sin(a) * sp; if (s.hit.length > 3) s.hit.shift(); s.life = Math.max(s.life, 0.7); return;
      }
      case 'limpet': e.bombs.push({ t: 0.88, n: 3, dmg: s.dmg, r: s.boom, mini: s.mini }); this.hurt(e, s.dmg * 0.15, { ...o, push: 3 }); this.emit('stick', { x: e.x, y: e.y }); s.life = 0; return;
      case 'mini': s.life = 0; return;
      case 'orb': s.life = 0; return;
      case 'puff': this.hurt(e, s.dmg, { w: s.w, dot: 1 }); this.rust(e, 0.45); return;
      case 'plasma': if (e.wet > 0) this.zap(e, s.dmg); else this.hurt(e, s.dmg, { ...o, push: 2 }); break;
      case 'bubble': this.hurt(e, s.dmg, { w: s.w, nosleep: 0 }); e.wet = 5; return;
      default: this.hurt(e, s.dmg, o);
    }
    if (s.pierce-- <= 0) s.life = 0;
  }
  shotEnd(s) {
    if (s.k === 'orb') { const r = s.boom * this.area; this.emit('orb', { x: s.x, y: s.y, r }); const l = this.slot('jouvence')?.lvl || 1; for (const e of this.near(s.x, s.y, r)) { this.hurt(e, s.dmg, { w: 'jouvence', push: 2, pa: Math.atan2(e.y - s.y, e.x - s.x) }); e.youth += l >= 3 ? 2 : 1; if (e.youth >= (e.elite ? 4 : 2) && !e.dead) this.shrink(e, 5 + l); } }
    else if (s.k === 'mini') this.explode(s.x, s.y, s.boom, s.dmg, { w: s.w, mini: 1 });
    else if (s.k === 'medal' && s.plant) this.addTurret(s.x, s.y);
    else if (s.k === 'bubble' && s.pop) this.explode(s.x, s.y, 2.6, s.dmg * 1.6, { w: s.w, c: '#4d9bff' });
    else this.emit('fizz', { x: s.x, y: s.y, k: s.k });
  }
  addTurret(x, y, free) {
    const l = this.slot('medaillee')?.lvl || 1, max = l >= 5 ? 5 : l >= 2 ? 3 : 2, T = this.zones.filter(z => z.k === 'turret' && !z.free);
    if (!free && T.length >= max) T[0].life = 0;
    const d = Math.hypot(x, y); if (d > ARENA_R - 2) { x *= (ARENA_R - 2) / d; y *= (ARENA_R - 2) / d; }
    this.zones.push({ k: 'turret', x, y, r: 0.8, t: 0, life: free ? 8 : 11, tick: 0.3, a: 0, free, n: this.r(3) | 0 }); this.emit('deploy', { x, y });
  }
  stepZones(dt) {
    const p = this.p;
    for (const z of this.zones) {
      z.t += dt; z.life -= dt; z.tick = (z.tick || 0) - dt;
      if (z.k === 'well') {
        if (this.over <= 0) for (const e of this.near(z.x, z.y, z.r)) { const dx = z.x - e.x, dy = z.y - e.y, d = Math.hypot(dx, dy) || 1, f = (e.boss ? 0.6 : 9) * dt; if (d > 0.6) { e.x += dx / d * f - dy / d * f * 0.7; e.y += dy / d * f + dx / d * f * 0.7; } e.wet = 5; e.slow = 0.3; }
        if (z.tick <= 0) { z.tick = 0.25; for (const e of this.near(z.x, z.y, z.r * 0.7)) this.hurt(e, z.dmg, { w: 'abyssale', dot: 1 }); }
        if (z.life <= 0) { const dmg = z.dmg * 14; z.k = 'x'; this.explode(z.x, z.y, z.r * 0.95, dmg, { w: 'abyssale', c: '#4d9bff' }); }
      } else if (z.k === 'turret') {
        if (z.tick <= 0 && z.t > 0.3) { const e = this.nearest(z.x, z.y, 12); const l = this.slot('medaillee')?.lvl || 1; z.tick = l >= 3 ? 0.24 : 0.38; if (e) { z.a = Math.atan2(e.y - z.y, e.x - z.x); this.shot('coin', z.x, z.y, z.a, 24, { dmg: (6 + 1.3 * l) * (l >= 4 ? 1.4 : 1), life: 0.7, r: 0.3, w: 'medaillee', push: 2 }); } }
      } else if (z.k === 'fire') { if (z.tick <= 0) { z.tick = 0.3; for (const e of this.near(z.x, z.y, z.r)) this.hurt(e, z.dmg, { w: 'metamorphe', dot: 1 }); } }
      else if (z.k === 'decoy') { if (z.life <= 0) { z.k = 'x'; this.explode(z.x, z.y, 7, z.dmg, { w: 'agent', c: '#a58bff' }); } }
      else if (z.k === 'sun') {
        z.x = p.x; z.y = p.y; z.a += dt * z.spin;
        if (z.tick <= 0) { z.tick = 0.06; for (let i = 0; i < 2; i++) this.beam(p.x, p.y, z.a + i * Math.PI, 26, 1.1, z.dmg, 'solaire', '#ffe9a0', 0.09, 5); }
      }
    }
    this.zones = this.zones.filter(z => z.life > 0 && z.k !== 'x');
  }
  // rayon traversant ; rend le prisme si un ennemi figé est sur le trajet
  beam(x, y, a, len, w, dmg, id, c, life = 0.1, push = 0) {
    const ca = Math.cos(a), sa = Math.sin(a);
    this.line(x + ca * 0.9, y + sa * 0.9, x + ca * len, y + sa * len, w, c, life);
    let prism = false;
    for (const e of this.enemies) {
      if (e.dead || e.spawnT > 0) continue; const dx = e.x - x, dy = e.y - y, f = dx * ca + dy * sa; if (f < 0 || f > len + e.r) continue; if (Math.abs(-dx * sa + dy * ca) > e.r + w * 0.5) continue;
      this.hurt(e, dmg, { w: id, dot: e.sleep > 0 ? 0 : 1, push, pa: a });
      if (e.frozen > 0 && !prism) { prism = true; if (!(this.prT > this.time)) { this.prT = this.time + 0.8; this.combo('prisme', e.x, e.y); } let n = 0; for (const q of this.near(e.x, e.y, 9)) { if (q === e || n >= 3) continue; n++; this.line(e.x, e.y, q.x, q.y, w * 0.6, ['#ff9ad5', '#8affc1', '#8ac7ff'][n - 1], life); this.hurt(q, dmg * 1.2, { w: id, dot: 1 }); } }
    }
  }
  stepBullets(dt) {
    const p = this.p;
    for (const b of this.ebul) {
      b.x += b.vx * dt; b.y += b.vy * dt; b.life -= dt;
      if (b.x * b.x + b.y * b.y > ARENA_R * ARENA_R) b.life = 0;
      if (b.mine) { for (const e of this.enemies) if (!e.dead && !(e.spawnT > 0) && (e.x - b.x) ** 2 + (e.y - b.y) ** 2 < (e.r + 0.5) ** 2) { this.hurt(e, 30 + this.hour * 4, { w: 'retrograde' }); b.life = 0; break; } }
      else if ((p.x - b.x) ** 2 + (p.y - b.y) ** 2 < (p.r * 0.75 + b.r) ** 2 && p.dashT <= 0) { if (this.hitPlayer(b.dmg, b.x, b.y)) b.life = 0; }
    }
    this.ebul = this.ebul.filter(b => b.life > 0);
  }
  stepHaz(dt) {
    const p = this.p;
    for (const h of this.haz) {
      h.t += dt; const live = h.t >= h.warn;
      if (h.k === 'beam') {
        if (h.src) { if (h.src.dead) { h.life = -9; continue; } h.x = h.src.x; h.y = h.src.y; if (h.src.frozen > 0) { h.t -= dt; continue; } }
        if (live) { h.a += h.spin * dt; h.life -= dt; if (!h.on) { h.on = 1; this.emit('laser', { x: h.x, y: h.y }); }
          const ca = Math.cos(h.a), sa = Math.sin(h.a), dx = p.x - h.x, dy = p.y - h.y, f = dx * ca + dy * sa; if (f > 0 && f < h.len && Math.abs(-dx * sa + dy * ca) < h.w * 0.5 + p.r * 0.6) this.hitPlayer(h.dmg, p.x, p.y); }
        else h.a += h.spin * dt * 0.35;
      } else if (live) {
        const dx = p.x - h.x, dy = p.y - h.y, d = Math.hypot(dx, dy); h.life = -9;
        if (h.k === 'blast') { this.emit('boom', { x: h.x, y: h.y, r: h.r, foe: 1 }); if (d < h.r + p.r * 0.4) this.hitPlayer(h.dmg, h.x, h.y); }
        else if (h.k === 'sector') { this.emit('slam', { x: h.x, y: h.y, r: h.r, a: h.a, ha: h.ha }); if (d < h.r && Math.abs(angDiff(h.a, Math.atan2(dy, dx))) < h.ha) this.hitPlayer(h.dmg, h.x, h.y); }
      }
    }
    this.haz = this.haz.filter(h => h.life > 0);
  }
  stepPicks(dt) {
    const p = this.p, R = 2.6 * (1 + 0.4 * this.perk('aimant')) * (1 + 0.2 * (this.forge.mag || 0));
    for (const k of this.picks) {
      k.t += dt; const dx = p.x - k.x, dy = p.y - k.y, d = Math.hypot(dx, dy) || 1;
      if ((d < R || k.mag) && k.t > 0.25) { k.mag = true; k.sp = Math.min(40, (k.sp || 4) + dt * 55); k.x += dx / d * k.sp * dt; k.y += dy / d * k.sp * dt; if (d < 0.9 + k.sp * dt) { k.got = true; this.take(k); } }
      else { k.x += k.vx * dt; k.y += k.vy * dt; const f = Math.exp(-dt * 5); k.vx *= f; k.vy *= f; const l = Math.hypot(k.x, k.y); if (l > ARENA_R - 1) { k.x *= (ARENA_R - 1) / l; k.y *= (ARENA_R - 1) / l; } }
    }
    this.picks = this.picks.filter(k => !k.got);
  }
  take(k) {
    this.emit('take', { k: k.k, x: k.x, y: k.y });
    if (k.k === 'xp') { this.xp += k.v; while (this.xp >= this.xpNeed()) { this.xp -= this.xpNeed(); this.lvl++; this.pendingLevels++; this.emit('level', { l: this.lvl }); } }
    else if (k.k === 'heal') this.p.hp = Math.min(this.p.max, this.p.hp + k.v);
    else if (k.k === 'rubis') this.rubis += k.v;
    else if (k.k === 'magnet') for (const q of this.picks) q.mag = true;
  }
}
