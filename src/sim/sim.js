// Cœur du jeu : simulation pure (pas de three.js, pas de DOM). Le rendu lit l'état et la file d'événements.
import { ARENA_R, HOUR_LEN, W, WATCHES, PERKS, PERK_MAX, ENEMIES, BOSS_AT, EVO, COMPLICATIONS, STREAKS, spawnTable } from './data.js';
import { fireWatch, fireSpecial, heat } from './watches.js';
import { bossAI } from './bosses.js';
import { WD, WORLDS, RAIL_T, drift, solid, portal, stepWorld, worldBlast } from './worlds.js';
import { setupMission, stepMission } from './missions.js';
import { LEGENDS, takeLegend, legendKill, legendStep, legendDash } from './legends.js';
import { breach, stepBreach, finisher, loot } from './demontage.js';
import { synStep, synHit } from './synergies.js';
import { styleOn, stepStyle, gradeOf } from './style.js';
import { setupDuel, stepDuel, stepRivals, hurtRival, wound, envHit, held, speedOf, proxy } from './duel.js';
import { stepMix, setupMix } from './melange.js';
import { trDmg, trRate, trSpd, trKill, trStep, trBlock, trHit } from './trouvailles.js'; import { makeBrel, stepBrel } from './breloques.js'; import { loadRun } from './ascension.js';
import { fireReve, specialReve, hitReve, stepReve, reveStats, cleanReve, drawPart, cleanName } from './reve.js';

const TAU = Math.PI * 2;
export const TRAIL_N = 22, TRAIL_DT = 0.14;
export const angDiff = (a, b) => { let d = (b - a) % TAU; if (d > Math.PI) d -= TAU; if (d < -Math.PI) d += TAU; return d; };

function mulberry(a) {
  return () => { a |= 0; a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
}

// Tout ce qui appartient à un joueur vit dans sa fiche ; `me` désigne celui dont on s'occupe.
// p, slots, perks… sont des raccourcis vers la fiche courante : le même code sert pour 1 ou 4 joueurs.
const PER = ['p', 'slots', 'active', 'perks', 'forge', 'unlocked', 'rerolls', 'bigT', 'turboT', 'hitN', 'dmgBy', 'hitHour', 'starT', 'prT', 'links', 'legs', 'rel'];
// la pente : à partir de la IV, chaque heure ajoute de la solidité et des dégâts aux machines (facile, normal, difficile). Les missions de boss, déjà dures, y échappent
export const RAMP = [[0, 0], [0.04, 0.07], [0.04, 0.07]];
const NODUEL = new Set(['foudre', 'auto', 'casse', 'domino', 'rails', 'fantome']);
const IDLE = { mx: 0, my: 0, aim: null, fire: true, swap: -1 };

export class Sim {
  constructor({ seed = 1, start = 'emeraude', unlocked = ['emeraude'], forge = {}, diff = 1, reve = null, miss = null, players = null, world = 'cadran', mission = null, duel = null, mix = false, run = null } = {}) {
    this.world = WD[world] || WORLDS[0]; this.ms = null; this.railN = 0;
    this.rng = mulberry(seed); this.rng2 = mulberry(seed ^ 0x5bd1e995); this.diff = diff; this.dHp = [0.82, 1.34, 1.95][diff]; this.dDmg = [0.6, 1.2, 1.66][diff]; if (!mission && diff) { this.dHp *= 1.24; this.dDmg *= 1.06; } if (mission && !mission.asc) { const i = this.world.i; this.dHp *= 1 + i * 0.16; this.dDmg *= 0.95 + i * 0.05; }
    this.time = 0; this.clock = 0; this.hour = 1; this.hourT = 0;
    this.enemies = []; this.shots = []; this.ebul = []; this.picks = []; this.zones = []; this.haz = [];
    this.ev = []; this.uid = 1;
    this.kills = 0; this.rubis = 0; this.score = 0; this.combos = {}; this.comboCount = 0;
    this.streak = 0; this.streakT = 0; this.bestStreak = 0;
    this.lvl = 1; this.xp = 0; this.pendingLevels = 0;
    this.tension = 0; this.over = 0; this.overMax = 0;
    this.rewinds = 1; this.rewT = 0;
    this.boss = null; this.over12 = false; this.dead = false; this.won = false;
    this.spawnT = 0.5; this.packT = 14; this.eliteT = 30; this.mk = 0; this.mkT = 0; this.perfects = 0; this.wound = 0;
    this.clockT = 62 + this.rng2() * 50; this.cx = null; this.cxLast = null; this.bonusT = 26; this.pileT = 8; this.crushed = 0; this.piles = 0; this.evos = 0; this.fins = 0; this.finN = 0; this.finT = 0; this.chests = 0;
    this._ten = 0; this.sty = 0; this.styMax = 0; this.duel = null; this.mix = null; this.local = 0; this.players = []; const L = players || [{ start, unlocked, forge, reve, miss }]; this.np = L.length; L.forEach(o => this.join(o)); this.me = this.players[0]; if (run) loadRun(this, run); if (mission) setupMission(this, mission); if (duel) setupDuel(this, duel); if (mix) setupMix(this);
  }
  join({ start = 'emeraude', start2 = null, unlocked = [], forge = {}, reve = null, miss = null, name = '', bot = 0, pw = 1, brel = null }) {
    const i = this.players.length, a = i / Math.max(1, this.np) * TAU, d = this.np > 1 ? 2.2 : 0; reve = start === 'reve' ? cleanReve(reve) || cleanReve({}) : null; const rs = reve ? reveStats(reve) : null, hp = 100 + 10 * (forge.hp || 0) + (rs ? rs.hp : 0);
    const c = this.me = { i, name: cleanName(name) || 'Joueur ' + (i + 1), reve, rs, miss: miss ? [...miss] : null, found: [], unlocked, forge, perks: {}, legs: {}, rel: {}, brel: this.np === 1 ? makeBrel(brel) : null, slots: [], active: 0, rerolls: 1 + (forge.reroll || 0), bigT: 0, turboT: 0, hitN: 0, dmgBy: {}, hitHour: false, links: [], down: false, out: false, rev: 0, kills: 0, saves: 0, falls: 0, link: 0, shT: 0, run: 0, lap: 0, sprT: 0, heat: 0, rings: 0, st: { dmg: 0, boss: 0, big: 0, took: 0, crit: 0, combo: 0, pick: 0, perf: 0, spec: 0 },
      p: { x: d ? Math.cos(a) * d : 0, y: (d ? Math.sin(a) * d : 0) + (this.world?.hole ? 13 : 0), vx: 0, vy: 0, a: -Math.PI / 2, r: 0.8, hp, max: hp, inv: 1, dashT: 0, dashCd: 0, dx: 0, dy: -1, form: null, formN: 0, flash: 0, trail: [], trT: 0, perf: 0, tp: 0 } };
    c.ten = 0; c.bot = bot; c.pw = pw; this.players.push(c); this.addWatch(start); if (start2 && start2 !== start) this.addWatch(start2); return c;
  }
  // ------------------------------------------------------------ plusieurs joueurs
  // la tension est commune en équipe, et personnelle en duel
  get tension() { return this.duel ? this.me.ten : this._ten; } set tension(v) { if (this.duel) this.me.ten = v; else this._ten = v; }
  // moi-même et les joueurs hors jeu ne sont pas des cibles
  mine(e) { return e.rv !== undefined && (e.rv === this.me.i || e.off); }
  as(i, f) { const m = this.me; this.me = this.players[i]; const r = f(); this.me = m; return r; }
  get living() { return this.players.filter(c => !c.down && !c.out); }
  closest(x, y) { if (this.np < 2) return this.players[0]; let b = null, bd = 1e9; for (const c of this.players) { if (c.down || c.out) continue; const d = (c.p.x - x) ** 2 + (c.p.y - y) ** 2; if (d < bd) { bd = d; b = c; } } return b || this.players[this.local]; }
  best(id) { let b; for (const c of this.players) for (const s of c.slots) if (s.id === id && (!b || s.lvl > b.lvl)) b = s; return b; }
  zone(z) { z.q = this.me.i; z.id ??= this.uid++; this.zones.push(z); return z; }
  // ------------------------------------------------------------ outils
  r(a = 1, b) { return b === undefined ? this.rng() * a : a + this.rng() * (b - a); }
  emit(t, o) { o = o || {}; o.t = t; o.q ??= this.me.i; this.ev.push(o); styleOn(this, t, o); }
  perk(id) { return this.perks[id] || 0; }
  get area() { return (1 + 0.1 * this.perk('lume')) * (this.rel.lunette ? 1.15 : 1) * (this.bigT > 0 ? 1.25 : 1) * (this.me.rs?.area || 1); }
  get dmgMul() { return trDmg(this) * (this.legs?.verre ? 2 : 1) * (1 + 0.12 * this.perk('ressort')) * (1 + 0.05 * (this.forge.dmg || 0)) * (1 + this.lvl * 0.012) * (this.cx === 'nuit' ? 1.4 : 1) * (this.p.perf > 0 ? 1.4 : 1); }
  get rate() { return (this.legs?.seconde && this.p.hp < this.p.max * 0.4 ? 2 : 1) * trRate(this) * (1 + 0.1 * this.perk('echap')) * (this.turboT > 0 ? 3 : 1) * (this.me.link ? 1.15 : 1); }
  get fever() { const s = this.streak; return s >= 350 ? 4 : s >= 200 ? 3 : s >= 120 ? 2 : s >= 60 ? 1 : 0; } // la partie s'emballe avec la série
  slot(id) { return this.slots.find(s => s.id === id); }
  addWatch(id) { this.slots.push({ id, lvl: 1, cd: 0.2, scd: 0, n: 0, open: 0 }); }

  nearest(x, y, max = 99, filter) {
    let b = null, bd = max * max;
    for (const e of this.enemies) {
      if (e.dead || e.spawnT > 0 || e.type === 'pile' || this.mine(e) || (filter && !filter(e))) continue;
      const d = (e.x - x) ** 2 + (e.y - y) ** 2 - (e.boss ? e.r * e.r : 0);
      if (d < bd) { bd = d; b = e; }
    }
    return b;
  }
  near(x, y, r) { return this.enemies.filter(e => !e.dead && !this.mine(e) && !(e.spawnT > 0) && (e.x - x) ** 2 + (e.y - y) ** 2 < (r + e.r) ** 2); }

  // ------------------------------------------------------------ dégâts
  combo(id, x, y) {
    const first = !this.combos[id]; this.me.st.combo++;
    this.combos[id] = (this.combos[id] || 0) + 1; this.comboCount++;
    this.emit('combo', { id, x, y, first });
    this.addTension(id === 'ciel' || id === 'delit' ? 0.7 : 2.2);
  }
  addTension(v) { if (this.legs?.tension) v *= 2; if (this.over <= 0) this.tension = Math.min(100, this.tension + v * (1 + 0.2 * this.perk('reserve')) * (this.me.rs?.ten || 1)); }

  hurt(e, dmg, o = {}) {
    if (e.dead || e.spawnT > 0) return 0; if (e.rv !== undefined) return hurtRival(this, e, dmg, o);
    if (e.host) { e.flash = 1; if (e.host.dead) return 0; if ((e.hoT || 0) > this.time && !o.dot) dmg *= 0.5; e.hoT = this.time + 0.05; return this.hurt(e.host, dmg * 0.22, { ...o, np: 1, push: 0, at: e }); }
    if (e.type === 'lunette' && !o.dot && o.pa !== undefined && !(e.frozen > 0) && !(e.sleep > 0) && !(e.stun > 0) && !(e.tiny > 0) && Math.cos(o.pa - e.a) < -0.25) { dmg *= 0.12; if (!((e.blT || 0) > this.time)) { e.blT = this.time + 0.12; this.emit('block', { x: e.x + Math.cos(e.a) * e.r, y: e.y + Math.sin(e.a) * e.r }); } if (o.push) o = { ...o, push: o.push * 0.3 }; }
    if (this.legs.casse && (e.boss || e.elite)) dmg *= 1.75; if (this.rel.cible && (e.boss || e.elite)) dmg *= 1.25;
    dmg *= this.dmgMul; if (o.w === 'reve') dmg *= this.me.rs?.dmg || 1; const had = Math.max(1, e.hp);
    if (e.mark > 0) dmg *= 1.35;
    if (e.shield && !e.frozen) dmg *= 0.25;
    let crit = false;
    if (e.sleep > 0 && !o.dot && !o.nosleep) {
      const l = this.best('detective')?.lvl || 1;
      dmg *= e.boss ? 1.8 : l >= 4 ? 4 : 3; e.sleep = 0; crit = true; this.combo('delit', e.x, e.y);
    } else if (!o.dot && this.r() < 0.05 + 0.07 * this.perk('rubis') + (this.me.rs?.crit || 0) + (this.legs.zero ? 0.1 : 0) + (this.rel.loupe ? 0.1 : 0)) { dmg *= this.rel.taille ? 3 : 2; crit = true; if (this.legs.zero) this.freeze(e, 1.1); }
    if (this.over > 0 || e.stored > 0) { e.sq = this.me.i; e.stored = (e.stored || 0) + dmg * 1.6; e.flash = 1; this.emit('store', { x: e.x, y: e.y }); }
    else this.applyDmg(e, dmg, crit, o);
    if (o.w) this.dmgBy[o.w] = (this.dmgBy[o.w] || 0) + Math.min(dmg, had);
    if (e.type !== 'pile') { const T = this.me.st, d = Math.min(dmg, had); T.dmg += d; if (e.boss) T.boss += d; if (crit) T.crit++; if (dmg > T.big) T.big = dmg; }
    if (o.push && !e.boss && e.type !== 'pile') {
      const k = o.push * (e.tiny > 0 ? 1.7 : 1) * (this.cx === 'huile' ? 2.4 : 1) / (e.type === 'barrel' ? 2.2 : 1);
      e.kx += Math.cos(o.pa) * k; e.ky += Math.sin(o.pa) * k;
      if (e.tiny > 0 && o.push > 7 && !(e.flung > 0)) { e.flung = 0.7; this.combo('pichenette', e.x, e.y); }
    }
    if (o.w === 'reve' && !o.dot && !o.np && this.me.rs) hitReve(this, e, dmg, crit);
    if (o.w) synHit(this, e, o.w); return dmg;
  }
  applyDmg(e, dmg, crit, o = {}) {
    if (e.rv !== undefined) return wound(this, e, dmg, crit, o);
    if (e.brk > 0 && !e.boss) dmg *= e.elite ? 0.1 : 0.4; const hp0 = e.hp; e.hp -= dmg; breach(this, e, hp0); e.flash = o.dot ? Math.max(e.flash, 0.16) : 1;
    this.emit('hit', { x: o.at?.x ?? e.x, y: o.at?.y ?? e.y, d: dmg, crit, dot: o.dot, w: o.w, big: e.boss, r: e.r, a: o.pa });
    if (e.hp <= 0) this.kill(e, o);
  }
  kill(e, o = {}) {
    if (e.dead) return;
    if (e.type === 'pile') return this.blowPile(e);
    e.dead = true; this.kills++; this.me.kills++; this.streak++; this.streakT = 2.6; this.bestStreak = Math.max(this.bestStreak, this.streak);
    if (!e.boss) { this.mk = this.mkT > 0 ? this.mk + 1 : 1; this.mkT = 0.22; this.mkx = e.x; this.mky = e.y; this.mkq = this.me.i; }
    if (this.streak % 40 === 0) for (const c of this.players) if (c.reve?.couronne === 'or' && !c.down) { c.turboT = Math.max(c.turboT, 3.5); this.emit('gotbonus', { v: 'turbo', x: c.p.x, y: c.p.y, q: c.i, self: 1 }); }
    const sk = STREAKS.findIndex(q => q[0] === this.streak); if (sk >= 0) { this.addTension(12 + sk * 6); if (sk) this.rubis += sk * 2; this.emit('streak', { i: sk, n: this.streak }); }
    this.score += (this.cx === 'pointe' ? 2 : 1) * (e.boss ? 2000 : e.xp * 10 * (e.elite ? 5 : 1)) * (1 + Math.min(this.streak, 100) * 0.01) * (1 + 0.2 * gradeOf(this.sty).g) | 0;
    this.addTension(e.boss ? 40 : e.elite ? 12 : 1.15 + e.xp * 0.25);
    this.emit('kill', { x: e.x, y: e.y, type: e.type, r: e.r, boss: e.boss, elite: e.elite, frozen: e.frozen > 0, rust: e.rust, tiny: e.tiny > 0, a: o.pa });
    if (e.elite) { this.gold = (this.gold || 0) + 1; if (this.gold % 4 === 1) this.dropChest(e.x, e.y); if (this.ms) this.ms.elites++; } if (e.boss) this.bosses = (this.bosses || 0) + 1; if (!e.boss) legendKill(this, e); trKill(this);
    if (e.type === 'nid' && (e.gen || 0) < 2 && !(e.tiny > 0)) for (const d of [-1, 1]) { const g = this.spawn('nid', e.x + d * 0.7, e.y + this.r(-0.5, 0.5), 0.01); g.gen = (e.gen || 0) + 1; g.r = g.r0 = g.r * (g.gen > 1 ? 0.5 : 0.72); g.hp = g.max = g.max * (g.gen > 1 ? 0.28 : 0.5); g.spd *= 1 + g.gen * 0.3; g.xp = 1; g.kx = d * 11; g.ky = this.r(-9, 9); }
    const n = e.boss ? 24 : e.elite ? 7 : 1;
    for (let i = 0; i < n; i++) this.drop(e.x, e.y, 'xp', e.boss || e.elite ? Math.ceil(e.xp * (e.elite ? 0.8 : 0.1)) : e.xp * (this.cx === 'or' ? 2 : this.cx === 'geant' ? 3 : 1), n > 1 ? 5 + this.r(4) : 2);
    if (e.elite) { this.drop(e.x, e.y, 'rubis', 3, 4); if (this.r() < 0.5) this.drop(e.x, e.y, 'heal', 20, 4); if (this.rng2() < (this.newbie ? 1 : 0.16)) { this.newbie = false; this.dropPart(e.x, e.y); } }
    else if (e.boss) { for (let i = 0; i < 5; i++) this.drop(e.x, e.y, 'rubis', 4, 7); this.drop(e.x, e.y, 'heal', 45, 5); this.dropPart(e.x, e.y); if (e.type === 'b12' || e.type === 'b9') this.dropPart(e.x, e.y); if (e.type === 'horloge') this.dropBonus(e.x, e.y); }
    else { const q = this.r(); if (q < 0.011) this.drop(e.x, e.y, 'heal', 15, 3); else if (q < (this.cx === 'or' ? 0.045 : 0.019)) this.drop(e.x, e.y, 'rubis', 1, 3); else if (q < 0.022) this.drop(e.x, e.y, 'magnet', 1, 3); }
    // effets de mort
    if (e.rust >= 1 && this.best('patine')?.lvl >= 4) for (const n2 of this.near(e.x, e.y, 3 * this.area)) this.rust(n2, 1.5);
    if (e.type === 'barrel' && !(e.tiny > 0)) for (let i = 0; i < 3; i++) { const g = this.spawn('gear', e.x + this.r(-1, 1), e.y + this.r(-1, 1), 0.01); g.kx = this.r(-9, 9); g.ky = this.r(-9, 9); }
    if (e.type === 'horloge') { this.emit('clockdead', { x: e.x, y: e.y }); this.haz = this.haz.filter(h => h.x !== e.x || h.y !== e.y); }
    else if (e.boss) {
      this.boss = null; this.ebul.length = 0; this.haz.length = 0;
      for (const q of this.enemies) if (!q.dead && !q.boss) { q.dead = true; this.emit('kill', { x: q.x, y: q.y, type: q.type, r: q.r }); this.drop(q.x, q.y, 'xp', q.xp, 2); }
      this.emit('bossdead', { x: e.x, y: e.y, type: e.type });
      for (const k of this.picks) if (k.k !== 'part') k.mag = true; this.pendingLevels++; for (const c of this.players) c.legNext = true; // une pièce offerte par boss, et toujours une légendaire
      if (this.ms) { this.ms.done++; if (this.ms.kind === 'rush') for (const c of this.living) c.p.hp = Math.min(c.p.max, c.p.hp + c.p.max * 0.4); return; }
      if (e.type === 'b12' && !this.won) { this.won = true; this.safeT = 60; /* jusqu’à l’écran de victoire, voir win() */ this.rubis += 40; this.emit('win'); }
      this.nextHour();
    }
  }
  dropPart(x, y) { if (!this.players.some(c => c.miss)) return; const a = this.rng2() * TAU; this.picks.push({ id: this.uid++, x, y, k: 'part', v: 1, vx: Math.cos(a) * 5, vy: Math.sin(a) * 5, t: 0 }); this.emit('part', { x, y }); }
  // coffre à remonter : seul, un petit jeu d'adresse ; à plusieurs, une pièce pour tout le monde
  dropChest(x, y) { this.picks.push({ id: this.uid++, x, y, k: 'coffre', v: 1, vx: 0, vy: 0, t: 0 }); this.emit('coffre', { x, y }); }
  openChest(n) { return loot(this, n); }
  dropBonus(x, y) { this.picks.push({ id: this.uid++, x, y, k: 'bonus', v: ['geant', 'turbo', 'boum'][this.r(3) | 0], vx: 0, vy: 0, t: 0 }); this.emit('bonus', { x, y }); }
  // la Grande Horloge repart comme elle est venue
  clockGo(e) { e.dead = true; this.haz = this.haz.filter(h => h.x !== e.x || h.y !== e.y); this.emit('clockgo', { x: e.x, y: e.y }); }
  get clock12() { return this.enemies.find(e => e.type === 'horloge' && !e.dead); }
  // onde de choc de l'Antihoraire : elle part, puis revient
  onde(x, y, o) { return this.zone({ k: 'onde', x, y, r: 0.6, rmax: 6, spd: 21, t: 0, life: 9, dmg: 10, w: 'envers', n: 0, big: true, seen: [], ...o }); }
  say(i, n) { const c = this.players[i]; if (!c || c.out || c.sayT > this.time) return; c.sayT = this.time + 1; this.emit('say', { q: i, n, x: c.p.x, y: c.p.y }); }
  blowPile(e) {
    e.dead = true; this.piles++; const n = this.near(e.x, e.y, 5.4).filter(q => q.type !== 'pile').length; if (n >= 4) this.combo('pile', e.x, e.y);
    this.emit('pile', { x: e.x, y: e.y }); this.explode(e.x, e.y, 5.4, 55 + this.hour * 16, { c: '#5fe3ff' });
    for (const q of this.near(e.x, e.y, 9).slice(0, 7)) if (q !== e) { this.line(e.x, e.y, q.x, q.y, 0.35, '#9ff0ff', 0.22, 1); q.slow = 1.5; }
  }
  // onde d'alarme : touche chaque ennemi une fois quand l'anneau passe
  ringWave(x, y, o) { this.zone({ k: 'ring', x, y, r: 0.6, rmax: 6, spd: 17, t: 0, life: 9, tick: 0, dmg: 10, push: 7, stun: 0, seen: [], ...o }); }
  explode(x, y, r, dmg, o = {}) {
    r *= this.area; const np = o.np;
    const well = this.zones.find(z => z.k === 'well' && (z.x - x) ** 2 + (z.y - y) ** 2 < z.r * z.r);
    if (well && !o.mini) { r *= 1.55; dmg *= 1.5; this.combo('implosion', x, y); }
    this.emit('boom', { x, y, r, mini: o.mini, c: o.c });
    let oxy = false;
    for (const e of this.near(x, y, r)) {
      const wasF = e.frozen > 0 && !e.boss, wasR = e.rust >= 1;
      this.hurt(e, dmg, { w: o.w, push: o.mini ? 3 : 8, pa: Math.atan2(e.y - y, e.x - x), np });
      if (wasF && !o.mini && !o.shard) {
        this.combo('verre', e.x, e.y); e.frozen = 0;
        for (let i = 0; i < 6; i++) this.shot('shard', e.x, e.y, i / 6 * TAU + this.r(0.5), 24, { dmg: dmg * 0.35, life: 0.45, r: 0.35, pierce: 1, w: o.w, skip: e.id });
        this.emit('shatter', { x: e.x, y: e.y });
      }
      if (wasR && !oxy && !o.mini) { oxy = true; this.combo('oxyde', e.x, e.y); for (const q of this.near(e.x, e.y, 5 * this.area)) this.rust(q, 2); this.emit('rustnova', { x: e.x, y: e.y, r: 5 }); }
    }
  }
  freeze(e, t) { if (e.dead || e.spawnT > 0) return; if (e.rv !== undefined) { if (e.im > 0) return; t = Math.min(0.9, t * 0.45); } if (e.boss) { if (e.frzCd > 0) return; t *= 0.3; e.frzCd = 5; } if (!(e.frozen > 0)) this.emit('freeze', { x: e.x, y: e.y, r: e.r }); e.frozen = Math.max(e.frozen, t); }
  putSleep(e, t) { if (e.dead) return; if (e.rv !== undefined) { if (e.im > 0) return; t = Math.min(1.1, t * 0.45); } if (e.boss) t *= 0.35; e.sleep = Math.max(e.sleep, t); this.emit('sleep', { x: e.x, y: e.y }); }
  rust(e, n) { if (e.dead || e.spawnT > 0) return; const b = e.rust; e.rq = this.me.i; e.rust = Math.min(5, e.rust + n); e.rustT = 5; if (b < 1 && e.rust >= 1) this.emit('rust', { x: e.x, y: e.y }); }
  shrink(e, t) {
    if (e.dead || e.spawnT > 0) return;
    if (e.boss || e.type === 'compteur') { this.hurt(e, 26, { w: 'jouvence' }); return; }
    if (e.rv !== undefined) { if (!(e.tiny > 0)) this.emit('shrink', { x: e.x, y: e.y }); e.tiny = 2.6; e.youth = 0; return; }
    if (e.tiny > 0) { e.tiny = t; return; }
    e.tiny = t; e.r = e.r0 * 0.42; e.hp = Math.max(1, e.hp * 0.35); e.shield = 0; e.alarm = 0; e.st = 0;
    this.emit('shrink', { x: e.x, y: e.y });
  }
  shot(k, x, y, a, spd, o) {
    if (this.shots.length > 260) return null;
    const s = { k, x, y, a, vx: Math.cos(a) * spd, vy: Math.sin(a) * spd, r: 0.4, dmg: 1, life: 1, t: 0, pierce: 0, hit: [], id: this.uid++, q: this.me.i, ...o };
    if (o && o.skip) s.hit.push(o.skip);
    this.shots.push(s); return s;
  }
  bullet(x, y, a, spd, dmg = 9, o) { if (this.ebul.length < 260) this.ebul.push({ id: this.uid++, x, y, vx: Math.cos(a) * spd, vy: Math.sin(a) * spd, r: 0.32, dmg, life: 6, ...o }); }
  drop(x, y, k, v, sp) { if (k === 'xp' && this.picks.length > 220) { const q = this.picks.find(p => p.k === 'xp'); if (q) { q.v += v; return; } } const a = this.r(TAU); this.picks.push({ id: this.uid++, x, y, k, v, vx: Math.cos(a) * sp, vy: Math.sin(a) * sp, t: 0 }); }
  line(x0, y0, x1, y1, w, c, life = 0.12, jag = 0) { this.emit('line', { x0, y0, x1, y1, w, c, life, jag }); }

  // ------------------------------------------------------------ apparition
  spawn(type, x, y, delay = 0.7, elite = false, lead = null) {
    const d = ENEMIES[type], h = this.hour;
    const m = 1 + 0.3 * (h - 1) + 0.068 * (h - 1) ** 2 + (h > 12 ? (h - 12) * 0.9 : 0);
    const R = ARENA_R - d.r - 0.5, l = Math.hypot(x, y); if (l > R) { x *= R / l; y *= R / l; }
    const cx = d.boss || type === 'pile' ? null : this.cx, G = cx === 'geant' ? 1.55 : 1;
    const hp0 = (d.boss ? d.hp * (type === 'horloge' ? m : h > 12 ? 1 + (h - 12) * 0.35 : 1) : d.hp * m * (elite ? 6 : 1) * (cx === 'geant' ? 2.3 : 1)) * (d.boss && this.ms?.bhp || 1) * this.dHp * (1 + (d.boss ? 1.05 : 0.6) * (this.np - 1));
    const up = this.duel ? 0 : Math.max(0, Math.min(h, 14) - 3) * (this.ms && (this.ms.kind === 'boss' || this.ms.kind === 'rush') ? 0 : this.ms && !this.ms.asc ? (this.diff > 1 ? 1.5 : 2.2) : 1), RP = RAMP[this.diff], hp = hp0 * (1 + RP[0] * up);
    const e = {
      id: this.uid++, type, x, y, kx: 0, ky: 0, r: d.r * (elite ? 1.45 : 1) * G, r0: d.r * (elite ? 1.45 : 1) * G, hp, max: hp, spd: d.spd * (1 + Math.min(h, 16) * 0.018) * (this.spdK || 1), dmg: d.dmg * (1 + 0.075 * (h - 1)) * this.dDmg * (1 + RP[1] * up), xp: d.xp, boss: !!d.boss, elite,
      a: this.r(TAU), t: this.r(1), st: 0, st2: 0, ph: this.r(TAU), frozen: 0, sleep: 0, rust: 0, rustT: 0, tiny: 0, youth: 0, slow: 0, wet: 0, mark: 0, flash: 0, stored: 0, haste: 0, z: 0,
      trail: [], trT: 0, rew: 0, spawnT: delay, sp0: delay, flung: 0, bombs: [], frzCd: 0, shield: 0, dead: false,
    };
    this.enemies.push(e); if (lead) e.lead = lead; else if (type === 'maillon') { let p = e; const n = elite ? 5 : 6 + Math.min(4, h >> 1), b = Math.atan2(y, x); for (let i = 1; i < n; i++) p = this.spawn('maillon', x + Math.cos(b) * i * 0.9, y + Math.sin(b) * i * 0.9, delay + i * 0.04, false, p); } else if (type === 'bc') { let p = e; for (let i = 1; i < 19; i++) { p = this.spawn('maille', x + Math.cos(i * 0.5) * 3, y + Math.sin(i * 0.5) * 3, delay, false, p); p.host = e; p.r = p.r0 = 1.2 - i * 0.022; } }
    if (cx === 'mini' && !elite) { e.tiny = 60; e.r = e.r0 * 0.42; e.hp *= 0.35; }
    if (delay > 0.1 && type !== 'pile') this.emit('spawn', { x, y, r: e.r, boss: e.boss });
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
    const LV = this.living; if (!LV.length) return; this.me = LV.length > 1 ? LV[this.r(LV.length) | 0] : LV[0]; const crowd = 1 + 0.4 * (this.np - 1);
    const h = this.hour, alive = this.enemies.length, cx = this.cx, cap = Math.min(150, (26 + h * 9) * (1 + 0.25 * (this.np - 1))) * (cx === 'geant' ? 0.5 : cx === 'pointe' ? 1.2 : 1);
    // piles et bonus posés au sol
    this.pileT -= dt; if (this.pileT <= 0) { this.pileT = cx === 'piles' ? 1.4 : 9 + this.r(6); if (this.enemies.filter(e => e.type === 'pile').length < (cx === 'piles' ? 9 : 4)) { const [x, y] = this.around(6, 15); this.spawn('pile', x, y, 0.5); } }
    this.bonusT -= dt; if (this.bonusT <= 0) { this.bonusT = 34 + this.r(16); const [x, y] = this.around(7, 13); this.dropBonus(x, y); }
    this.spawnT -= dt * (this.boss ? 0.28 : 1) * crowd;
    if (this.spawnT <= 0 && alive < cap) {
      this.spawnT = Math.max(0.16, 0.98 - h * 0.066) * (0.75 + this.r(0.5)) * (cx === 'geant' ? 1.9 : cx === 'pointe' ? 0.55 : cx === 'mini' ? 0.6 : 1);
      const [x, y] = this.around(10, 18); this.spawn(cx === 'pointe' ? 'gear' : this.pick(), x, y);
    }
    if (this.boss) return; const HV = 'barrel glass maillon lunette mortier nid toupie aimant distri';
    // de temps en temps, la Grande Horloge tombe du ciel
    this.clockT -= dt; if (this.clockT <= 0 && h >= 2 && this.hourT > 3 && this.hourT < 14 && cx !== 'ete' && !this.clock12) { this.clockT = 105 + this.rng2() * 60; let [x, y] = this.around(8, 12); const l = Math.hypot(x, y); if (l > 21) { x *= 21 / l; y *= 21 / l; } const e = this.spawn('horloge', x, y, 1.9); e.a = -Math.PI / 2; e.t = 1; this.emit('clock', { x, y }); }
    this.packT -= dt;
    if (this.packT <= 0 && alive < cap + 10) {
      this.packT = 15 - Math.min(6, h * 0.5) + this.r(4);
      const k = this.r() < 0.6 ? 'gear' : this.pick(), n = 5 + Math.min(12, h), q = this.r();
      if (q < 0.5) { for (let i = 0; i < n; i++) { const a = i / n * TAU; this.spawn(HV.includes(k) ? 'gear' : k, this.p.x + Math.cos(a) * 13, this.p.y + Math.sin(a) * 13, 1.1); } }
      else { const [x, y] = this.around(13, 17); for (let i = 0; i < n; i++) this.spawn(HV.includes(k) ? 'gear' : k, x + this.r(-3, 3), y + this.r(-3, 3), 0.9); }
    }
    this.eliteT -= dt;
    if (this.eliteT <= 0 && h >= 2) { this.eliteT = 34 - Math.min(14, h); const [x, y] = this.around(12, 16); let k = this.pick(); if (k === 'alarm' || k === 'maillon') k = 'gear'; this.spawn(k, x, y, 1.2, true); this.emit('elite', { x, y }); }
  }
  nextHour() {
    for (const c of this.players) { if (this.hour >= 4 && !c.hitHour) this.emit('intact', { q: c.i }); c.hitHour = false; if (c.down) this.windUp(c); }
    for (const k of this.picks) if (k.k !== 'bonus' && k.k !== 'part' && k.k !== 'coffre') k.mag = true; // l'heure passe : tout ce qui traîne vient à toi
    this.hour++; this.hourT = 0; this.rubis += 2; this.cx = null; if (this.cxLast === 'mini') for (const e of this.enemies) if (e.tiny > 12) e.tiny = 3;
    if (this.hour % 3) { const l = Object.keys(COMPLICATIONS).filter(k => k !== this.cxLast && COMPLICATIONS[k].from <= this.hour); this.cx = l[this.r(l.length) | 0]; } this.cxLast = this.cx;
    this.emit('hour', { h: this.hour, cx: this.cx });
    if (this.hour % 3 === 0) {
      const g = this.clock12; if (g) this.clockGo(g);
      const k = this.world.boss[this.hour % 12] || BOSS_AT[this.hour % 12]; const p = this.closest(0, 0).p;
      let x = 0, y = 0; if (k !== 'b12') { const l = Math.hypot(p.x, p.y) || 1; x = -p.x / l * 10; y = -p.y / l * 10 - 3; }
      if (k === 'b12') for (const { p, i } of this.players) if (Math.hypot(p.x, p.y) < 9) { const a = Math.atan2(p.y || 1, p.x) + i * 0.3; p.x = Math.cos(a) * 9; p.y = Math.sin(a) * 9; p.tp++; }
      this.boss = this.spawn(k, x, y, 2.4); this.emit('boss', { type: k, x, y });
    }
  }

  // ------------------------------------------------------------ cartes de montée en grade
  choices(n = 3) {
    const own = Object.keys(this.legs).length, L = own < 3 ? LEGENDS.filter(l => !this.legs[l.id] && !(this.duel && NODUEL.has(l.id))) : [];
    if ((this.duel ? this.legs0 : this.me.legNext) && L.length > 2) { const o = []; while (o.length < n) o.push({ k: 'leg', id: L.splice(this.r(L.length) | 0, 1)[0].id, lvl: 1 }); return o; }
    const c = this.cards(n); if (L.length && this.lvl >= 5 && !this.duel && c[0]?.k !== 'evo' && this.r() < 0.16) c[c.length - 1] = { k: 'leg', id: L[this.r(L.length) | 0].id, lvl: 1 }; return c;
  }
  cards(n) {
    const pool = [], evo = this.mix ? [] : this.slots.filter(s => s.lvl === 5 && this.perk(EVO[s.id].perk)).map(s => ({ k: 'evo', id: s.id, lvl: 6 }));
    if (!this.mix) for (const s of this.slots) if (s.lvl < 5) pool.push({ k: 'up', id: s.id, lvl: s.lvl + 1, w: 3.2 });
    if (this.slots.length < 4) for (const id of this.unlocked) if (!this.slot(id)) pool.push({ k: 'new', id, lvl: 1, w: this.slots.length < 2 ? 5 : 2.4 });
    for (const p of PERKS) if (this.perk(p.id) < PERK_MAX && !(this.duel && p.id === 'aimant')) pool.push({ k: 'perk', id: p.id, lvl: this.perk(p.id) + 1, w: this.slots.some(s => s.lvl >= 3 && s.lvl < 6 && EVO[s.id].perk === p.id) && !this.perk(p.id) ? 3.4 : 1.15 });
    const out = evo.slice(0, 2);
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
  choose(c, done = true) {
    this.me.legNext = false; if (c.k === 'leg') takeLegend(this, c.id); else if (c.k === 'up') this.slot(c.id).lvl++;
    else if (c.k === 'evo') { this.slot(c.id).lvl = 6; this.slot(c.id).scd = 0; this.evos++; this.emit('evo', { id: c.id, x: this.p.x, y: this.p.y }); }
    else if (c.k === 'new') this.addWatch(c.id);
    else if (c.k === 'perk') { this.perks[c.id] = c.lvl; if (c.id === 'saphir') { const q = this.duel ? 440 : 25; this.p.max += q; this.p.hp = Math.min(this.p.max, this.p.hp + q); } }
    else this.p.hp = this.p.max;
    if (done) this.pendingLevels--;
    this.p.inv = Math.max(this.p.inv, 0.9);
    this.emit('chosen', { c });
  }
  xpNeed() { return Math.round(6 + this.lvl * 4.4 + this.lvl * this.lvl * 0.72); }

  // ------------------------------------------------------------ joueur
  hitPlayer(d, x, y) {
    const p = this.p;
    const me = this.me, R = me.rs; if (p.inv > 0 || p.dashT > 0 || this.over > 0 || this.rewT > 0 || this.dead || this.bigT > 0 || me.down || me.out || this.ms?.end || this.safeT > 0) return false; /* gagné : plus rien ne blesse */ if (this.duel) return envHit(this, d); this.sty *= 0.62;
    if (trBlock(this)) return false; if (this.legs.cage && !(me.caT > 0)) { me.caT = 9; p.inv = 0.9; this.emit('shield', { x: p.x, y: p.y }); return false; }
    if (R && me.reve.bracelet === 'or' && me.shT <= 0) { me.shT = 10; p.inv = 0.9; this.emit('shield', { x: p.x, y: p.y }); return false; }
    if (p.form) d *= 0.25;
    d *= (this.rel.joint ? 0.88 : 1) * (1 - 0.09 * this.perk('etanche')) * (R?.res || 1);
    me.st.took += Math.min(d, p.hp); if (!(this.slot('chrono')?.lvl >= 6)) { if (me.run > 5 && this.slot('chrono')) this.emit('lapoff', { x: p.x, y: p.y }); me.run = 0; me.lap = 0; }
    p.hp -= d; p.inv = 0.65; this.hitHour = true; p.flash = 1; if (this.np < 2) this.streak = 0; else this.streak = this.streak >> 1;
    this.emit('ouch', { x: p.x, y: p.y, d }); if (R?.rip && p.hp > 0) this.explode(p.x, p.y, 5, 60 + this.hour * 14, { w: 'reve', c: '#ff6a2a', np: 1 }); trHit(this);
    if (p.hp <= 0) {
      if (this.players.some(c => c !== me && !c.down && !c.out)) { p.hp = 0; me.down = true; me.rev = 0; me.falls++; p.form = null; p.vx = p.vy = 0; this.emit('down', { x: p.x, y: p.y }); }
      else if (this.rewinds > 0) { this.rewinds--; for (const c of this.players) if (!c.out) { c.down = false; c.p.hp = 1; c.p.tp++; } this.rewT = 1.5; this.ebul.length = 0; this.haz = this.haz.filter(h => h.hand); /* le boss final garde ses aiguilles */ this.emit('rewind'); }
      else { p.hp = 0; this.dead = true; this.emit('dead', { x: p.x, y: p.y }); }
    }
    return true;
  }
  // un coéquipier arrêté se remonte comme une montre : reste à côté de lui
  windUp(c, by) { c.down = false; c.rev = 0; c.p.hp = c.p.max * 0.45; c.p.inv = 2.2; if (by) { by.saves++; this.wound++; } this.emit('wound', { x: c.p.x, y: c.p.y, q: c.i, by: by ? by.i : -1 }); }
  stepDown(dt) { const c = this.me; let n = 0, by = null; for (const o of this.living) if (Math.hypot(o.p.x - c.p.x, o.p.y - c.p.y) < 3.2) { n++; by = o; } c.near = n; c.rev = Math.max(0, c.rev + (n ? dt / 2.4 * (1 + (n - 1) * 0.5) : -dt * 0.15)); if (c.rev >= 1) this.windUp(c, by); }
  // une esquive qui part juste avant le choc
  danger(p) {
    if (this.duel) { for (const b of this.shots) if (b.q !== this.me.i) { const dx = p.x - b.x, dy = p.y - b.y; if (dx * dx + dy * dy < 9 && dx * b.vx + dy * b.vy > 0) return true; } return false; }
    for (const b of this.ebul) if (!b.mine) { const dx = p.x - b.x, dy = p.y - b.y; if (dx * dx + dy * dy < 7.5 && dx * b.vx + dy * b.vy > 0) return true; }
    for (const e of this.enemies) if (!e.dead && !(e.spawnT > 0) && !(e.frozen > 0) && ((e.type === 'pin' && e.st === 2) || (e.type === 'alarm' && e.st === 1) || (e.type === 'b3' && e.st === 2) || (e.type === 'spring' && e.z > 0)) && Math.hypot(e.x - p.x, e.y - p.y) < e.r + 3) return true;
    for (const h of this.haz) if (h.k !== 'beam' && h.t < h.warn && h.warn - h.t < 0.38 && Math.hypot(h.x - p.x, h.y - p.y) < h.r + 0.5) return true; return false;
  }
  stepPlayer(dt, inp) {
    const p = this.p, rs = this.me.rs; this.me.net = !!inp.net; if (this.duel && held(this, this.me)) { if (inp.net) this.follow(p, inp, dt); else inp = { ...inp, mx: 0, my: 0, dash: false }; if (inp.net) return; }
    p.inv -= dt; p.flash = Math.max(0, p.flash - dt * 3); p.dashCd -= dt; p.perf = Math.max(0, p.perf - dt);
    let mx = inp.mx, my = inp.my; const m = Math.hypot(mx, my); if (m > 1) { mx /= m; my /= m; }
    if (m > 0.15) { p.dx = mx / Math.hypot(mx, my); p.dy = my / Math.hypot(mx, my); }
    let spd = 8.6 * (1 + 0.07 * this.perk('huile')) * (this.over > 0 ? 1.45 : 1) * (rs?.spd || 1) * (1 + 0.02 * this.fever) * trSpd(this) * (this.me.sprT > 0 ? 1.45 : 1) * (this.duel ? speedOf(this, this.me) : 1);
    if (p.form) { spd *= p.form.k === 'comet' ? 1.75 : p.form.k === 'ball' ? 1.3 : 1.1; p.form.t -= dt; this.stepForm(dt); if (p.form.t <= 0) { this.emit('unform', { x: p.x, y: p.y }); p.form = null; p.inv = 0.8; } }
    if (p.rail && inp.dash) { p.rail = null; p.raCd = this.legs.rails ? 0.3 : 3; p.dashCd = 0; }
    if (inp.dash && p.dashCd <= 0) {
      p.dashT = 0.2; p.dashCd = 1.7 * Math.pow(0.86, this.perk('antichoc')) * (this.rel.graisse ? 0.75 : 1) * (rs?.dash || 1); p.ddx = p.dx; p.ddy = p.dy; p.dashHit = []; this.emit('dash', { x: p.x, y: p.y, a: Math.atan2(p.dy, p.dx) });
      if (!this.ghost) {
        if (p.inv < 0.3 && this.danger(p)) { this.perfects++; this.me.st.perf++; p.perf = 2; p.inv = Math.max(p.inv, 0.5); p.dashCd *= 0.35; this.addTension(9); this.emit('perfect', { x: p.x, y: p.y }); }
        legendDash(this); if (rs && this.me.reve.bracelet === 'feu') this.explode(p.x, p.y, 4, 46 + this.hour * 11, { w: 'reve', c: '#ff6a2a', np: 1 });
      }
    }
    if (inp.net) { this.follow(p, inp, dt); return; }
    p.raCd = Math.max(0, (p.raCd || 0) - dt); if (p.rail) { if (this.stepRail(p, dt, mx, my, m)) return; }
    if (p.dashT > 0 && finisher(this, p)) { p.dashT = Math.min(p.dashT, 0.05); }
    if (p.dashT > 0) {
      p.dashT -= dt; p.vx = p.ddx * 30; p.vy = p.ddy * 30;
      if (this.perk('antichoc')) for (const e of this.near(p.x, p.y, 1.6)) if (!p.dashHit.includes(e.id)) { p.dashHit.push(e.id); this.hurt(e, 14 + 12 * this.perk('antichoc'), { push: 12, pa: Math.atan2(e.y - p.y, e.x - p.x) }); }
      if (p.dashT <= 0) p.inv = Math.max(p.inv, 0.12);
    } else { const k = 1 - Math.exp(-dt * (this.cx === 'huile' ? 2.6 : this.world.ice ? 4.2 : 14)); p.vx += (mx * spd - p.vx) * k; p.vy += (my * spd - p.vy) * k; }
    p.x += p.vx * dt; p.y += p.vy * dt; if (this.over <= 0) drift(this, p, dt, p.dashT > 0 ? 0.3 : 0.8); solid(this, p, p.r); { const q = portal(this, p, dt); if (q) { this.emit('portail', { x: q[0], y: q[1], x1: q[2], y1: q[3] }); p.inv = Math.max(p.inv, 0.6); } }
    if (p.dashT > 0 && !p.form && !(p.raCd > 0)) { const l = Math.hypot(p.x, p.y) || 1; for (const q of this.world.rails) if (Math.abs(l - q) < 0.85) { const t = (-p.y * p.ddx + p.x * p.ddy) / l; if (Math.abs(t) > 0.5) { p.rail = { R: q, d: Math.sign(t), t: RAIL_T }; p.dashT = 0; this.emit('rail', { x: p.x, y: p.y }); break; } } }
    const l = Math.hypot(p.x, p.y), R = ARENA_R - 1; if (l > R) { p.x *= R / l; p.y *= R / l; }
    p.trT -= dt; if (p.trT <= 0) { p.trT = TRAIL_DT; p.trail.push(p.x, p.y); if (p.trail.length > TRAIL_N * 2) p.trail.splice(0, 2); }
  }
  // sur un rail : on file autour du cadran, intouchable, et on percute tout
  stepRail(p, dt, mx, my, m) {
    const r = p.rail; r.t -= dt; const a = Math.atan2(p.y, p.x) + r.d * 23 / r.R * dt, tx = -Math.sin(a) * r.d, ty = Math.cos(a) * r.d, k = 1 - Math.exp(-dt * 20), l = Math.hypot(p.x, p.y), q = l + (r.R - l) * k;
    p.x = Math.cos(a) * q; p.y = Math.sin(a) * q; p.vx = tx * 23; p.vy = ty * 23; p.dx = tx; p.dy = ty; p.inv = Math.max(p.inv, 0.12); this.railHit(p);
    p.trT -= dt; if (p.trT <= 0) { p.trT = TRAIL_DT; p.trail.push(p.x, p.y); if (p.trail.length > TRAIL_N * 2) p.trail.splice(0, 2); }
    if (r.t <= 0 || (r.t < RAIL_T - 0.25 && m > 0.5 && mx * tx + my * ty < -0.55)) { p.rail = null; p.raCd = this.legs.rails ? 0.3 : 3; p.inv = Math.max(p.inv, 0.25); this.emit('railoff', { x: p.x, y: p.y }); } return true;
  }
  railHit(p) { if (this.ghost) return; finisher(this, p); for (const e of this.near(p.x, p.y, 1.7)) if (!((e.raCd || 0) > this.time) && e.type !== 'pile') { e.raCd = this.time + 0.3; this.railN++; this.addTension(0.8); this.hurt(e, (38 + this.hour * 17) * (this.legs.rails ? 3 : 1), { push: 17, pa: Math.atan2(e.y - p.y, e.x - p.x) }); this.emit('crush', { x: e.x, y: e.y }); } }
  // joueur en ligne : sa position vient de son propre appareil
  follow(p, n, dt) {
    if (p.dashT > 0) finisher(this, p);
    if (p.dashT > 0) { p.dashT -= dt; if (this.perk('antichoc')) for (const e of this.near(p.x, p.y, 1.6)) if (!p.dashHit.includes(e.id)) { p.dashHit.push(e.id); this.hurt(e, 14 + 12 * this.perk('antichoc'), { push: 12, pa: Math.atan2(e.y - p.y, e.x - p.x) }); } if (p.dashT <= 0) p.inv = Math.max(p.inv, 0.12); }
    if (n.tp !== p.tp) { p.vx = p.vy = 0; return; } n.age += dt; const k = 1 - Math.exp(-dt * 24), g = Math.min(0.15, n.age); p.vx = n.vx; p.vy = n.vy; p.x += (n.x + n.vx * g - p.x) * k; p.y += (n.y + n.vy * g - p.y) * k; if (p.dashT <= 0) { const v = Math.hypot(n.vx, n.vy), l = Math.hypot(p.x, p.y); if (v > 19 && v < 26 && this.world.rails.some(q => Math.abs(q - l) < 0.7)) { p.inv = Math.max(p.inv, 0.15); this.railHit(p); } }
    const l = Math.hypot(p.x, p.y), R = ARENA_R - 1; if (l > R) { p.x *= R / l; p.y *= R / l; } p.trT -= dt; if (p.trT <= 0) { p.trT = TRAIL_DT; p.trail.push(p.x, p.y); if (p.trail.length > TRAIL_N * 2) p.trail.splice(0, 2); }
  }
  stepForm(dt) {
    if (this.ghost) return; const p = this.p, f = p.form, mul = f.pow; f.tick -= dt;
    if (f.k === 'ball') {
      for (const e of this.near(p.x, p.y, 1.9)) if (!(e.ballCd > this.time)) { e.ballCd = this.time + 0.3; this.hurt(e, 55 * mul, { w: 'metamorphe', push: 20, pa: Math.atan2(e.y - p.y, e.x - p.x) }); this.emit('crush', { x: e.x, y: e.y }); }
    } else if (f.k === 'tesla' && f.tick <= 0) {
      f.tick = 0.13; let x = p.x, y = p.y; const seen = [];
      for (let i = 0; i < 5; i++) { const e = this.nearest(x, y, i ? 7 : 12, q => !seen.includes(q)); if (!e) break; seen.push(e); this.line(x, y, e.x, e.y, 0.35, '#c8ff7a', 0.16, 1); x = e.x; y = e.y; this.zap(e, 17 * mul); }
      this.emit('zap', { x: p.x, y: p.y });
    } else if (f.k === 'comet' && f.tick <= 0) {
      f.tick = 0.07; this.zone({ k: 'fire', x: p.x, y: p.y, r: 1.5, t: 0, life: 1.7, dmg: 11 * mul, tick: 0 });
      for (const e of this.near(p.x, p.y, 1.7)) this.hurt(e, 20 * mul, { w: 'metamorphe', push: 9, pa: Math.atan2(e.y - p.y, e.x - p.x) });
    }
  }
  zap(e, dmg) {
    const wet = e.wet > 0; this.hurt(e, dmg, { w: 'metamorphe', push: 1, pa: this.r(TAU) });
    if (wet) { e.wet = 0; this.combo('circuit', e.x, e.y); let n = 0; for (const q of this.near(e.x, e.y, 7 * this.area)) { if (q === e || n > 5) continue; n++; this.line(e.x, e.y, q.x, q.y, 0.3, '#c8ff7a', 0.2, 1); q.wet = 0; this.hurt(q, dmg * 1.5, { w: 'metamorphe' }); } }
  }

  // ------------------------------------------------------------ boucle
  step(dt, inp) {
    if (this.dead) return; const I = Array.isArray(inp) ? inp : [inp], home = this.players[this.local]; this.me = home;
    this.time += dt; if (this.mkT > 0 && (this.mkT -= dt) <= 0) { if (this.mk >= 5) { this.emit('multi', { n: this.mk, x: this.mkx, y: this.mky, q: this.mkq }); this.addTension(Math.min(8, this.mk * 0.4)); } this.mk = 0; }
    if (this.rewT > 0) { this.stepRewind(dt); return; }
    const frozen = this.over > 0;
    if (this.safeT > 0) this.safeT -= dt; if (!frozen) { if (!this.ms?.end) this.clock += dt; if (this.duel) { this.hourT = Math.min(39, this.duel.T); if (!this.ghost) stepDuel(this, dt); this.me = home; } else if (!this.boss) { this.hourT += dt * (this.cx === 'ete' ? 2 : 1); if (this.ms) this.hourT = Math.min(0.999, this.ms.prog) * HOUR_LEN; else if (this.hourT >= HOUR_LEN) this.nextHour(); } }
    if (this.streakT > 0 && !frozen) { this.streakT -= dt; if (this.streakT <= 0) this.streak = 0; }
    stepStyle(this, dt); if (this.mix) stepMix(this, dt); const mesh = this.np > 1 && !this.duel; if (mesh) { const L = this.living; for (const c of this.players) c.link = !c.down && !c.out && L.some(o => o !== c && Math.hypot(o.p.x - c.p.x, o.p.y - c.p.y) < 4.2) ? 1 : 0; }
    for (const c of this.players) { if (c.out) continue; this.me = c; if (c.down) { if (!this.duel) this.stepDown(dt); } else this.stepMe(dt, I[c.i] || IDLE, frozen); }
    this.me = home; this.stepShots(dt); this.stepZones(dt); this.me = home;
    if (frozen) { this.over -= dt; if (this.over <= 0) this.release(); }
    else { if (this.duel) stepRivals(this, dt); else this.stepEnemies(dt); this.stepBullets(dt); this.stepHaz(dt); this.me = home; stepWorld(this, dt); this.me = home; if (!(this.ms?.end) && !this.duel) this.director(dt); stepMission(this, dt); this.me = home; }
    // dégâts emmagasinés : explosion en cascade
    if (!frozen) for (const e of this.enemies) if (e.stored > 0 && !e.dead) { e.relT -= dt; if (e.relT <= 0) { const d = e.stored; e.stored = 0; this.me = this.players[e.sq || 0]; this.emit('pop', { x: e.x, y: e.y, r: e.r }); this.applyDmg(e, d, true, {}); } }
    this.stepPicks(dt); this.me = home;
    this.enemies = this.enemies.filter(e => !e.dead);
  }
  stepMe(dt, inp, frozen) {
    if (!frozen) { this.turboT = Math.max(0, this.turboT - dt); if (this.bigT > 0 && (this.bigT -= dt) <= 0) { this.bigT = 0; this.p.inv = 1; this.emit('small', { x: this.p.x, y: this.p.y }); } }
    this.stepPlayer(dt, inp); if (this.duel && held(this, this.me)) return; synStep(this, dt);
    const p = this.p; legendStep(this, dt); trStep(this, dt); if (this.me.brel) stepBrel(this, dt); if (this.me.rs) stepReve(this, dt, frozen); if (!frozen) this.stepChrono(dt);
    if (this.bigT > 0 && !frozen) for (const e of this.near(p.x, p.y, 2.7)) if (!(e.ballCd > this.time)) { e.ballCd = this.time + 0.25; this.hurt(e, e.boss ? 60 + this.hour * 10 : 90 + this.hour * 45, { push: 24, pa: Math.atan2(e.y - p.y, e.x - p.x) }); this.emit('crush', { x: e.x, y: e.y }); }
    if (inp.over && this.tension >= 100 && this.over <= 0) { this.tension = 0; this.over = this.overMax = this.duel ? 1.8 + 0.12 * this.perk('reserve') : 3 + 0.4 * this.perk('reserve') + (this.rel.arret ? 1.5 : 0); if (this.duel) this.duel.by = this.me.i; this.emit('over', { x: p.x, y: p.y }); }
    if (inp.swap >= 0 && inp.swap < this.slots.length && inp.swap !== this.active) { this.active = inp.swap; this.emit('swap', { i: inp.swap }); }
    // visée
    const near = this.nearest(p.x, p.y, 22);
    let aim = inp.aim; const manual = aim !== null && aim !== undefined;
    if (!manual) aim = near ? Math.atan2(near.y - p.y, near.x - p.x) : Math.atan2(p.dy, p.dx);
    p.a += angDiff(p.a, aim) * (1 - Math.exp(-dt * 22));
    for (let i = 0; i < this.slots.length; i++) {
      const s = this.slots[i], act = i === this.active;
      s.cd -= dt * this.rate * (act ? 1 : 0.5) * (frozen ? 1.5 : 1); s.scd -= dt * (this.cx === 'express' ? 3 : 1); s.open = Math.max(0, s.open - dt);
      if (s.cd <= 0) {
        let a = aim, ok = manual ? inp.fire : !!near;
        if (!act) { const t = this.nearest(p.x, p.y, 17); ok = !!t; if (t) a = Math.atan2(t.y - p.y, t.x - p.x); }
        if (ok) { s.cd = Math.max(s.cd, -0.03) + fireWatch(this, s, a, act); } else s.cd = 0;
      }
    }
    const as = this.slots[this.active];
    if (inp.special && as.scd <= 0) { this.me.st.spec++; as.scd = as.smax = W[as.id].scd * Math.pow(0.9, this.perk('complic')) * (this.me.rs?.scd || 1) * (this.rel.barillet ? 0.75 : 1); if (this.rel.rappel) this.me.rapT = 4; this.emit('special', { id: as.id, x: p.x, y: p.y }); fireSpecial(this, as, aim); if (this.legs.double) { const c = this.me; c.again = 0.75; c.redo = () => { this.emit('special', { id: as.id, x: c.p.x, y: c.p.y }); fireSpecial(this, as, c.p.a); }; } }
  }
  // la Chrono : plus tu tiens sans être touché, plus elle s'emballe
  stepChrono(dt) {
    const c = this.me, p = c.p, sl = this.slot('chrono'); c.run += dt; if (!sl) { c.heat = 0; return; } c.heat = Math.min(1, heat(this, sl.lvl));
    const n = Math.floor(c.run / 10); if (n > c.lap) { c.lap = n; this.emit('lap', { x: p.x, y: p.y, n }); if (sl.lvl >= 5) this.onde(p.x, p.y, { w: 'chrono', n: 1, once: 1, rmax: 11 * this.area, spd: 26, dmg: 40 + this.hour * 6 }); }
    if (c.sprT > 0) { c.sprT = Math.max(0, c.sprT - dt); c.sprF = (c.sprF || 0) - dt; if (c.sprF <= 0) { c.sprF = 0.09; this.zone({ k: 'fire', x: p.x, y: p.y, r: 1.4, t: 0, life: 1.6, dmg: 13 * (c.sprK || 1), tick: 0, w: 'chrono' }); } }
  }
  stepOnde(z, dt) {
    if (z.big) { z.r += z.spd * dt; for (const e of this.near(z.x, z.y, z.r)) if (!z.seen.includes(e.id)) { z.seen.push(e.id); this.hurt(e, z.dmg, { w: z.w, push: 10, pa: Math.atan2(e.y - z.y, e.x - z.x) }); } if (z.clear) this.ebul = this.ebul.filter(b => b.mine || Math.hypot(b.x - z.x, b.y - z.y) > z.r); if (z.r >= z.rmax) { if (z.once) z.life = 0; z.big = false; z.seen = []; } return; }
    z.r -= z.spd * dt; for (const e of this.near(z.x, z.y, z.rmax)) { const d = Math.hypot(e.x - z.x, e.y - z.y); if (d < z.r || z.seen.includes(e.id)) continue; z.seen.push(e.id); this.hurt(e, z.dmg, { w: z.w, push: Math.min(12, d * 2.4), pa: Math.atan2(z.y - e.y, z.x - e.x) }); }
    if (z.r <= 0.5) { z.life = 0; if (z.boom) this.explode(z.x, z.y, 3.2, z.dmg * 1.3, { w: z.w, c: '#7f55ff', np: 1 }); }
  }
  stepChaine(z, dt) {
    const p = this.p; if (this.me.down || this.me.out) { z.life = 0; return; } z.x = p.x; z.y = p.y; z.a += z.spin * z.dir * dt; if (z.fin && z.tick <= 0) { z.tick = 0.28; z.seen.length = 0; }
    for (let i = 0; i < z.n; i++) { const a = z.a + i / z.n * TAU, ca = Math.cos(a), sa = Math.sin(a);
      for (const e of this.enemies) { if (e.dead || e.spawnT > 0 || this.mine(e) || z.seen.includes(e.id)) continue; const dx = e.x - z.x, dy = e.y - z.y, f = dx * ca + dy * sa; if (f < 0 || f > z.len + z.r + e.r || Math.abs(-dx * sa + dy * ca) > e.r + (f > z.len - z.r - e.r ? z.r : 0.35)) continue; const head = f > z.len - z.r - e.r; z.seen.push(e.id);
        if (e.tiny > 0 && !(e.flung > 0)) this.combo('lasso', e.x, e.y); this.hurt(e, z.dmg * (head ? 1 : 0.6), { w: 'gousset', push: z.push, pa: a + z.dir * Math.PI / 2 }); if (z.pull && !e.boss) { e.kx -= ca * 9; e.ky -= sa * 9; e.slow = 0.6; } }
      if (z.life <= 0 && z.boom) this.explode(z.x + ca * z.len, z.y + sa * z.len, 2.4, z.dmg * 0.8, { w: 'gousset', c: '#e8a56a', np: 1 }); }
    if (z.life <= 0 && z.fin) this.explode(p.x, p.y, 7.5, z.fin, { w: 'gousset', c: '#e8a56a', np: 1 });
  }
  stepCyclo(z, dt) { // tout tourne dans le sens inverse des aiguilles
    const p = this.p; if (this.me.down || this.me.out) { z.life = 0; return; } z.x = p.x; z.y = p.y; const T = this.near(z.x, z.y, z.r);
    if (this.over <= 0) { for (const e of T) { if (e.boss || e.type === 'pile') continue; const dx = e.x - z.x, dy = e.y - z.y, d = Math.hypot(dx, dy) || 1, w = -Math.min(3.4, 15 / d) * dt, c = Math.cos(w), s = Math.sin(w), k = d < 3.4 ? 1 + dt * 1.6 : 1; e.x = z.x + (dx * c - dy * s) * k; e.y = z.y + (dx * s + dy * c) * k; e.slow = 0.3; }
      for (const b of this.ebul) { const dx = b.x - z.x, dy = b.y - z.y; if (b.mine || dx * dx + dy * dy > z.r * z.r) continue; const v = Math.hypot(b.vx, b.vy) || 1, d = Math.hypot(dx, dy) || 1; b.vx = dy / d * v * 1.3; b.vy = -dx / d * v * 1.3; b.mine = true; b.life = 2; } }
    if (z.tick <= 0) { z.tick = 0.25; for (const e of T) this.hurt(e, z.dmg, { w: 'envers', dot: 1 }); }
    if (z.life <= 0) for (let i = 0; i < 3; i++) this.onde(p.x, p.y, { dmg: z.fin, rmax: 17 * this.area, spd: 30, delay: i * 0.24, clear: 1 });
  }
  release() {
    this.over = 0; const p = this.p; this.emit('release', { x: p.x, y: p.y });
    for (const { p } of this.players) { p.inv = Math.max(p.inv, 0.7); this.ebul = this.ebul.filter(b => (b.x - p.x) ** 2 + (b.y - p.y) ** 2 > 64); }
    for (const e of this.enemies) e.relT = 0.05 + Math.hypot(e.x - p.x, e.y - p.y) * 0.022;
  }
  stepRewind(dt) {
    this.rewT -= dt;
    const back = o => { o.trT = 0; if (o.trail.length >= 2) { const n = o.trail.length, tx = o.trail[n - 2], ty = o.trail[n - 1], d = Math.hypot(tx - o.x, ty - o.y), v = dt * 32; if (d < v || d < 0.05) { o.x = tx; o.y = ty; o.trail.splice(n - 2, 2); } else { o.x += (tx - o.x) / d * v; o.y += (ty - o.y) / d * v; } } };
    for (const { p } of this.players) { back(p); p.hp = Math.min(p.max * 0.6, p.hp + p.max * 0.6 * dt / 1.4); } for (const e of this.enemies) back(e);
    if (this.rewT <= 0) { this.tension = 100; for (const c of this.players) { if (c.out) continue; const p = c.p; p.inv = 1.8; p.tp++; this.emit('rewound', { x: p.x, y: p.y, q: c.i }); for (const e of this.near(p.x, p.y, 9)) if (!e.boss) { const a = Math.atan2(e.y - p.y, e.x - p.x); e.kx += Math.cos(a) * 26; e.ky += Math.sin(a) * 26; } } }
  }

  stepEnemies(dt) {
    const dec = this.zones.find(z => z.k === 'decoy'), E = this.enemies;
    for (const e of E) {
      const near = this.me = this.closest(e.x, e.y), p = near.p;
      e.flash = Math.max(0, e.flash - dt * 6); if (e.brk > 0) stepBreach(this, e, dt);
      if (e.spawnT > 0) { e.spawnT -= dt; continue; }
      if (e.frzCd > 0) e.frzCd -= dt; if (e.mark > 0) e.mark -= dt; if (e.wet > 0) e.wet -= dt; if (e.slow > 0) e.slow -= dt; if (e.haste > 0) e.haste -= dt; if (e.flung > 0) e.flung -= dt;
      if (e.tiny > 0) { e.tiny -= dt; if (e.tiny <= 0) { e.r = e.r0; e.youth = 0; } }
      if (e.rust > 0) {
        e.rustT -= dt; e.rtick = (e.rtick || 0) - dt;
        if (e.rtick <= 0 && e.rust >= 0.5) { e.rtick = 0.5; const l = this.best('patine')?.lvl || 1; this.hurt(e, (2.2 + e.rust * 2.1) * (l >= 3 ? 1.5 : 1) * (1 + this.hour * 0.06), { dot: 1, w: 'patine' }); if (e.dead) continue; }
        if (e.rustT <= 0) e.rust = Math.max(0, e.rust - dt * 2);
      }
      for (const b of e.bombs) { b.t -= dt; const n = Math.ceil(b.t * 3.4); if (n !== b.n) { b.n = n; this.emit('beep', { x: e.x, y: e.y, n }); } }
      if (e.bombs.length && e.bombs[0].t <= 0) { const b = e.bombs.shift(); this.me = this.players[b.q || 0]; this.explode(e.x, e.y, b.r, b.dmg, { w: b.w || 'detonante', c: b.w ? '#ff3f7a' : '#ff7a3c' }); if (b.twice) this.zone({ k: 'after', x: e.x, y: e.y, r: 1, t: 0, life: 0.3, dmg: b.dmg * 1.3, R: b.r * 1.35 }); if (b.mini) for (let i = 0; i < 3; i++) this.shot('mini', e.x, e.y, this.r(TAU), 11, { dmg: b.dmg * 0.35, life: 0.5, r: 0.3, boom: 1.7, w: 'detonante', skip: e.id }); this.me = near; if (e.dead) continue; }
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
      if (e.stun > 0) { e.stun -= dt; continue; }
      e.trT -= dt; if (e.trT <= 0) { e.trT = TRAIL_DT; e.trail.push(e.x, e.y); if (e.trail.length > TRAIL_N * 2) e.trail.splice(0, 2); }
      if (!e.boss && !(e.z > 0.5)) { drift(this, e, dt); if (this.world.portals.length && e.type !== 'pile') portal(this, e, dt); }
      const core = this.ms?.core, tgt = dec && !e.boss ? dec : core && e.id % 5 < 3 ? core : p, dx = tgt.x - e.x, dy = tgt.y - e.y, d = Math.hypot(dx, dy) || 1, ang = Math.atan2(dy, dx);
      let sp = e.spd * (1 - Math.min(0.55, e.rust * 0.11)) * (e.slow > 0 ? 0.45 : 1) * (e.haste > 0 ? 1.45 : 1);
      const sdt = dt * sp / (e.spd || 1);
      if (e.type === 'pile') { e.ph += dt * 1.5; continue; }
      if (e.host) { this.follow2(e, dt, 1.55); if (e.host.dead) e.dead = true; }
      else if (e.boss) { bossAI(this, e, dt, dx, dy, d, ang); if (e.dead) continue; }
      else if (e.tiny > 0) { const f = this.best('jouvence')?.lvl >= 4 ? -0.7 : 0.8; e.x += dx / d * sp * f * dt; e.y += dy / d * sp * f * dt; e.a = ang; e.ph += dt * 12; }
      else this.ai(e, sdt || dt, dt, sp, dx / d, dy / d, d, ang);
      // contact
      const rr = e.r + p.r;
      if ((p.x - e.x) ** 2 + (p.y - e.y) ** 2 < rr * rr && e.z < 1 && !near.down) { // le plus proche est forcément celui qui est touché
        if (e.tiny > 0) { this.crushed++; this.emit('squish', { x: e.x, y: e.y }); this.hurt(e, e.hp + 1, { w: this.slot('jouvence') ? 'jouvence' : undefined, np: 1 }); this.addTension(1); if (this.slot('jouvence')?.lvl >= 6) this.explode(e.x, e.y, 2.6, 45 + this.hour * 8, { w: 'jouvence', c: '#ff8fd0', mini: 1 }); if (this.slot('jouvence')?.lvl >= 5) p.hp = Math.min(p.max, p.hp + 1.5); }
        else if (this.hitPlayer(e.dmg, e.x, e.y) && !e.boss) { const a = Math.atan2(e.y - p.y, e.x - p.x); e.kx += Math.cos(a) * 14; e.ky += Math.sin(a) * 14; }
      }
      if (!e.boss && !e.host) solid(this, e, e.r * 0.8); const l = Math.hypot(e.x, e.y), R = ARENA_R - e.r; if (l > R) { e.x *= R / l; e.y *= R / l; }
    }
    // séparation
    for (let i = 0; i < E.length; i++) { const a = E[i]; if (a.dead || a.spawnT > 0) continue; for (let j = i + 1; j < E.length; j++) { const b = E[j]; const dx = b.x - a.x, rr = (a.r + b.r) * 0.95; if (dx > rr || dx < -rr) continue; const dy = b.y - a.y; if (dy > rr || dy < -rr || b.dead || b.spawnT > 0) continue; const d2 = dx * dx + dy * dy; if (d2 < rr * rr && d2 > 1e-5) { const d = Math.sqrt(d2), o = (rr - d) * 0.35, ma = a.boss ? 0 : b.boss ? 1 : b.r / (a.r + b.r), mb = b.boss ? 0 : a.boss ? 1 : a.r / (a.r + b.r); a.x -= dx / d * o * ma * 2; a.y -= dy / d * o * ma * 2; b.x += dx / d * o * mb * 2; b.y += dy / d * o * mb * 2; } } }
  }
  // un maillon suit celui de devant
  follow2(e, dt, gap) { const q = e.lead, dx = q.x - e.x, dy = q.y - e.y, d = Math.hypot(dx, dy) || 1; e.a = Math.atan2(dy, dx); if (d > gap) { const k = (d - gap) * Math.min(1, dt * 22); e.x += dx / d * k; e.y += dy / d * k; } e.ph += dt * 4; }
  ai(e, sdt, dt, sp, ux, uy, d, ang) {
    const go = (k = 1) => { e.x += ux * sp * k * dt; e.y += uy * sp * k * dt; };
    e.t -= sdt;
    switch (e.type) {
      case 'gear': e.a += angDiff(e.a, ang) * Math.min(1, dt * 5); e.x += Math.cos(e.a) * sp * dt; e.y += Math.sin(e.a) * sp * dt; e.ph += sp * dt / e.r; break;
      case 'barrel': go(); e.a = ang; e.ph += dt * 1.4; break;
      case 'nid': go(); e.a = ang; e.ph += dt * 3.2; break;
      case 'lunette': e.a += angDiff(e.a, ang) * Math.min(1, dt * 2.1); e.x += Math.cos(e.a) * sp * dt; e.y += Math.sin(e.a) * sp * dt; e.ph += dt; break;
      case 'maillon': if (e.lead && !e.lead.dead && !(e.lead.frozen > 0)) { this.follow2(e, dt, 1.05); break; } e.lead = null; e.ph += dt * 4; e.a += angDiff(e.a, ang + Math.sin(e.ph * 1.1) * 0.8) * Math.min(1, dt * 3.4); e.x += Math.cos(e.a) * sp * dt; e.y += Math.sin(e.a) * sp * dt; break;
      case 'viseur':
        e.ph += dt * (e.st ? 9 : 1.6); if (e.st === 0) { e.a = ang; if (d > 14) go(); else if (d < 8) go(-0.9); if (e.t <= 0 && d < 20) { e.st = 1; e.t = 1.5; this.haz.push({ k: 'beam', src: e, x: e.x, y: e.y, a: ang, len: 34, w: 0.7, spin: 0, t: 0, warn: 1.05, life: 0.32, dmg: e.dmg }); this.emit('charge', { x: e.x, y: e.y }); } }
        else if (e.t <= 0) { e.st = 0; e.t = 2.4 + this.r(1.2); } break;
      case 'mortier':
        e.a = ang; e.ph += dt * 1.2; if (d > 13) go(); else if (d < 7) go(-0.6); e.st2 = Math.max(0, e.st2 - dt * 2.5);
        if (e.t <= 0 && d < 19) { e.t = 2.5 + this.r(0.8); e.st2 = 1; const q = this.p, n = e.elite ? 5 : 1 + (this.hour >= 10 ? 1 : 0); for (let i = 0; i < n; i++) this.haz.push({ k: 'blast', fx: 'obus', sx: e.x, sy: e.y, x: q.x + q.vx * 0.5 + this.r(-2, 2) * (i ? 2 : 0.6), y: q.y + q.vy * 0.5 + this.r(-2, 2) * (i ? 2 : 0.6), r: 2.5, t: 0, warn: 1.15, life: 1, dmg: e.dmg }); this.emit('shoot', { x: e.x, y: e.y, big: 1 }); } break;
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
          const m = this.me; for (const c of this.players) if ((c.p.x - e.x) ** 2 + (c.p.y - e.y) ** 2 < 3.6 ** 2) { this.me = c; this.hitPlayer(e.dmg, e.x, e.y); } this.me = m;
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
        e.st2 = Math.max(0, e.st2 - dt * 2); break;
      case 'toupie': { // file tout droit, rebondit sur le bord, puis revise sa cible
        if (!e.go) { e.go = 1; e.a = ang; e.t = 3; } e.ph += dt * 14; e.x += Math.cos(e.a) * sp * dt; e.y += Math.sin(e.a) * sp * dt; const l = Math.hypot(e.x, e.y);
        if ((l > ARENA_R - e.r - 0.2 && Math.cos(e.a) * e.x + Math.sin(e.a) * e.y > 0) || e.t <= 0) { if (e.t > 0) this.emit('clink', { x: e.x, y: e.y }); e.a = Math.atan2(this.p.y - e.y, this.p.x - e.x) + this.r(-0.35, 0.35); e.t = 3; } break; }
      case 'aimant': e.a = ang; e.ph += dt * 2; if (d > 11) go(); else if (d < 7) go(-0.6); else { e.x += -uy * sp * 0.5 * dt; e.y += ux * sp * 0.5 * dt; } break;
      case 'distri': e.a = ang; e.ph += dt * 1.6; e.st2 = Math.max(0, e.st2 - dt * 2); if (d > 9) go(); if (e.t <= 0) { e.t = 3.6; if (this.enemies.length < 120) { e.st2 = 1; for (const o of [-0.5, 0.5]) this.spawn('gear', e.x + Math.cos(ang + o) * 1.9, e.y + Math.sin(ang + o) * 1.9, 0.35); } } break;
      case 'compteur': { const b = e.lead; if (!b || b.dead) { e.dead = true; break; } e.oa = (e.oa || 0) + dt * 0.95; e.x = b.x + Math.cos(e.oa) * 5.6; e.y = b.y + Math.sin(e.oa) * 5.6; e.a = ang; e.ph += dt * 3; if (e.t <= 0) { e.t = 2.1 + this.r(0.6); this.bullet(e.x, e.y, Math.atan2(this.p.y - e.y, this.p.x - e.x), 9, e.dmg * 0.6); this.emit('shoot', { x: e.x, y: e.y }); } }
    }
  }
  stepShots(dt) {
    const E = this.enemies, MG = this.duel || this.over > 0 ? [] : E.filter(e => e.type === 'aimant' && !e.dead && !(e.spawnT > 0) && !(e.frozen > 0) && !(e.stun > 0) && !(e.tiny > 0));
    for (const s of this.shots) {
      s.t += dt; s.life -= dt; this.me = this.players[s.q];
      if (MG.length && !s.orbit && s.k !== 'slash' && s.k !== 'wave' && s.k !== 'bubble') for (const e of MG) { const dx = e.x - s.x, dy = e.y - s.y; if (dx * dx + dy * dy > (e.elite ? 64 : 40) || s.hit.includes(e.id)) continue; const v = Math.hypot(s.vx, s.vy), a = Math.atan2(s.vy, s.vx), b = a + Math.max(-1, Math.min(1, angDiff(a, Math.atan2(dy, dx)))) * Math.min(1, dt * 9); s.vx = Math.cos(b) * v; s.vy = Math.sin(b) * v; break; }
      if ((s.k === 'seek' || s.k === 'notif') && s.t > 0.08) { const e = this.nearest(s.x, s.y, 12, q => !s.hit.includes(q.id)); if (e) { const v = Math.hypot(s.vx, s.vy), b = Math.atan2(s.vy, s.vx) + Math.max(-1, Math.min(1, angDiff(Math.atan2(s.vy, s.vx), Math.atan2(e.y - s.y, e.x - s.x)))) * Math.min(1, dt * 11); s.vx = Math.cos(b) * v; s.vy = Math.sin(b) * v; } }
      if (s.k === 'slash') s.r = Math.min(s.rmax, s.r + dt * 4.5);
      if (s.orbit) { s.orbit.t -= dt; s.orbit.a += dt * 7; s.orbit.d = Math.min(4.2, s.orbit.d + dt * 14); s.x = this.p.x + Math.cos(s.orbit.a) * s.orbit.d; s.y = this.p.y + Math.sin(s.orbit.a) * s.orbit.d; s.hit.length = s.t % 0.35 < dt ? 0 : s.hit.length; if (s.orbit.t <= 0) { const a = s.orbit.a; s.vx = Math.cos(a) * 24; s.vy = Math.sin(a) * 24; s.orbit = null; s.life = 1.6; s.hit.length = 0; } }
      else { s.x += s.vx * dt; s.y += s.vy * dt; }
      if (s.k === 'wave') { s.r = Math.min(s.rmax, s.r + dt * 5); if (s.back) for (const b of this.ebul) if (!b.mine && (b.x - s.x) ** 2 + (b.y - s.y) ** 2 < (s.r + 0.6) ** 2) { b.vx *= -1.5; b.vy *= -1.5; b.mine = true; b.life = 4; } }
      if (s.k === 'disc' && s.perm && s.orbit && !(this.slot('tourbillon')?.lvl >= 6)) { s.perm = 0; s.orbit.t = Math.min(s.orbit.t, 0.4); } else if (s.k === 'disc' && s.perm && s.orbit) { s.life = 9; s.orbit.t = 9; s.orbit.d = Math.min(4.6, s.orbit.d); }
      if (s.k === 'bubble') { s.vx *= 1 - dt * 0.7; s.vy *= 1 - dt * 0.7; for (const e of this.near(s.x, s.y, s.r + 0.7)) if (!e.boss && this.over <= 0) { e.x += (s.x - e.x) * dt * 4 + s.vx * dt * 0.8; e.y += (s.y - e.y) * dt * 4 + s.vy * dt * 0.8; e.slow = 0.6; e.wet = 5; } }
      const dist = Math.hypot(s.x, s.y);
      if (dist > ARENA_R - 0.3) { if (s.k === 'disc' && s.bounce > 0) { const nx = s.x / dist, ny = s.y / dist, d = s.vx * nx + s.vy * ny; if (d > 0) { s.vx -= 2 * d * nx; s.vy -= 2 * d * ny; s.bounce--; s.hit.length = 0; this.emit('clink', { x: s.x, y: s.y }); } } else s.life = 0; }
      if (s.life > 0) for (const e of E) {
        if (e.dead || e.spawnT > 0 || this.mine(e)) continue;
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
      case 'needle': { this.hurt(e, s.dmg, { ...o, push: 2 }); this.hitN++; const sl = this.slot('emeraude'), l = sl?.lvl || 1; if (this.hitN % (l >= 6 ? 2 : l >= 3 ? 3 : 5) === 0) this.freeze(e, l >= 5 ? 3 : 1.6); break; }
      case 'disc': {
        let d = s.dmg; if (e.rust >= 1) { d *= 2.2; this.combo('grippage', e.x, e.y); for (const q of this.near(e.x, e.y, 3)) if (q !== e) this.rust(q, 1); }
        this.hurt(e, d, { ...o, push: 3 }); this.emit('clink', { x: e.x, y: e.y });
        if (s.orbit) return; if (s.bounce-- <= 0) { s.life = 0; return; }
        const n = this.nearest(s.x, s.y, 10, q => q !== e && !s.hit.includes(q.id)); const sp = Math.hypot(s.vx, s.vy); const a = n ? Math.atan2(n.y - s.y, n.x - s.x) : pa + Math.PI + this.r(-0.8, 0.8);
        s.vx = Math.cos(a) * sp; s.vy = Math.sin(a) * sp; if (s.hit.length > 3) s.hit.shift(); s.life = Math.max(s.life, 0.7); return;
      }
      case 'limpet': e.bombs.push({ q: this.me.i, t: 0.88, n: 3, dmg: s.dmg, r: s.boom, mini: s.mini, twice: s.twice }); this.hurt(e, s.dmg * 0.15, { ...o, push: 3 }); this.emit('stick', { x: e.x, y: e.y }); s.life = 0; return;
      case 'star': this.hurt(e, s.dmg, { ...o, push: 2 }); return;
      case 'notif': {
        if (e.wet > 0) { e.wet = 0; this.combo('bug', e.x, e.y); for (const q of this.near(e.x, e.y, 5 * this.area)) { if (!q.boss) q.stun = Math.max(q.stun || 0, 1.4); if (q !== e) { this.line(e.x, e.y, q.x, q.y, 0.25, '#ff8fb0', 0.2, 1); this.hurt(q, s.dmg * 1.4, { w: s.w }); } } }
        this.hurt(e, s.dmg, o); this.emit('ding', { x: e.x, y: e.y }); const c = this.me, p = c.p, L = this.slot('connectee')?.lvl || 1; if (++c.rings >= (L >= 3 ? 8 : 12)) { c.rings = 0; this.onde(p.x, p.y, { w: 'connectee', n: 2, once: 1, rmax: 7.5 * this.area, spd: 24, dmg: 26 + 6 * L + this.hour * 3 }); this.emit('ringclose', { x: p.x, y: p.y }); if (L >= 6) p.hp = Math.min(p.max, p.hp + 2); } break;
      }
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
    if (s.k === 'star') this.plantStar(s.x, s.y);
    else if (s.k === 'orb') { const r = s.boom * this.area; this.emit('orb', { x: s.x, y: s.y, r }); const l = this.slot('jouvence')?.lvl || 1; for (const e of this.near(s.x, s.y, r)) { this.hurt(e, s.dmg, { w: 'jouvence', push: 2, pa: Math.atan2(e.y - s.y, e.x - s.x) }); e.youth += l >= 3 ? 2 : 1; if (e.youth >= (e.elite ? 4 : 2) && !e.dead) this.shrink(e, 5 + l); } }
    else if (s.k === 'mini') this.explode(s.x, s.y, s.boom, s.dmg, { w: s.w, mini: 1 });
    else if (s.k === 'medal' && s.plant) this.addTurret(s.x, s.y);
    else if (s.k === 'bubble' && s.pop) { this.explode(s.x, s.y, 2.6, s.dmg * 1.6, { w: s.w, c: '#4d9bff' }); if (s.well && this.zones.filter(z => z.k === 'well').length < 4) this.zone({ k: 'well', x: s.x, y: s.y, r: 4.6 * this.area, t: 0, life: 1.5, tick: 0, dmg: s.dmg * 0.14 }); }
    else this.emit('fizz', { x: s.x, y: s.y, k: s.k });
  }
  plantStar(x, y, free) {
    const l = this.slot('etoilee')?.lvl || 1, max = l >= 6 ? 9 : l >= 2 ? 6 : 5, T = this.zones.filter(z => z.k === 'star' && z.q === this.me.i && !z.free && z.life > 0.05);
    if (!free && T.length >= max) T[0].life = 0.01; const d = Math.hypot(x, y), R = ARENA_R - 1; if (d > R) { x *= R / d; y *= R / d; }
    this.zone({ k: 'star', x, y, r: 0.6, t: 0, life: free ? 5.5 : 6, tick: 0, free, id: this.uid++ }); this.emit('star', { x, y });
  }
  // fils de lumière entre étoiles voisines
  stepStars(dt) {
    this.starT = (this.starT || 0) - dt; if (this.starT > 0) return; this.starT = 0.1; const S = this.zones.filter(z => z.k === 'star' && z.q === this.me.i && z.life > 0); this.links = []; if (S.length < 2) return;
    const l = this.slot('etoilee')?.lvl || 1, dmg = (3.4 + 0.8 * l) * (l >= 4 ? 2 : 1) * (1 + this.hour * 0.05), poly = l >= 6 && S.length > 2;
    if (poly) { let cx = 0, cy = 0; for (const s of S) { cx += s.x; cy += s.y; } cx /= S.length; cy /= S.length; S.sort((a, b) => Math.atan2(a.y - cy, a.x - cx) - Math.atan2(b.y - cy, b.x - cx)); }
    const hit = new Set();
    for (let i = poly ? 0 : 1; i < S.length; i++) {
      const a = S[i], b = S[(i || S.length) - 1], dx = b.x - a.x, dy = b.y - a.y, L = Math.hypot(dx, dy); if (L < 0.5 || (!poly && L > 13)) continue; this.links.push([a.x, a.y, b.x, b.y]);
      for (const e of this.enemies) { if (e.dead || e.spawnT > 0 || this.mine(e) || hit.has(e)) continue; const k = Math.max(0, Math.min(1, ((e.x - a.x) * dx + (e.y - a.y) * dy) / (L * L))); if ((a.x + dx * k - e.x) ** 2 + (a.y + dy * k - e.y) ** 2 < (e.r + 0.25) ** 2) { hit.add(e); e.slow = Math.max(e.slow, 0.25); this.hurt(e, dmg, { w: 'etoilee', dot: e.sleep > 0 ? 0 : 1 }); } }
    }
    if (poly) for (const e of this.enemies) { if (e.dead || e.spawnT > 0 || this.mine(e) || hit.has(e)) continue; let c = false; for (let i = 0, j = S.length - 1; i < S.length; j = i++) if ((S[i].y > e.y) !== (S[j].y > e.y) && e.x < (S[j].x - S[i].x) * (e.y - S[i].y) / (S[j].y - S[i].y) + S[i].x) c = !c; if (c) this.hurt(e, dmg * 0.8, { w: 'etoilee', dot: 1 }); }
  }
  stepRing(z, dt) {
    const p = this.p; if (z.delay > 0) { z.delay -= dt; z.t = 0; return; } if (!z.on) { z.on = 1; if (z.follow) { z.x = p.x; z.y = p.y; } this.emit('alarm', { x: z.x, y: z.y, r: z.rmax, big: z.big }); }
    z.r += z.spd * dt; const l = this.slot('vibrante')?.lvl || 1;
    for (const e of this.near(z.x, z.y, z.r)) {
      if (z.seen.includes(e.id)) continue; z.seen.push(e.id); const a = Math.atan2(e.y - z.y, e.x - z.x), slept = e.sleep > 0;
      if (slept) { e.sleep = 0; this.combo('reveil', e.x, e.y); this.hurt(e, z.dmg * 3.5, { w: 'vibrante', push: z.push, pa: a }); this.explode(e.x, e.y, 3.2, z.dmg * 1.6, { w: 'vibrante', c: '#e05bff' }); }
      else this.hurt(e, z.dmg, { w: 'vibrante', push: z.push, pa: a });
      if (!e.dead) { e.slow = Math.max(e.slow, 0.8); if (z.stun && !e.boss) { e.stun = Math.max(e.stun || 0, z.stun); } }
    }
    for (const q of this.zones) if (q.k === 'star' && !q.rung && q.life > 0.05 && Math.hypot(q.x - z.x, q.y - z.y) < z.r) { q.rung = 1; q.life = 0.01; this.combo('ciel', q.x, q.y); this.explode(q.x, q.y, 3.4, 26 + this.hour * 4 + l * 6, { w: 'etoilee', c: '#5f7dff' }); }
    if (z.clear) this.ebul = this.ebul.filter(b => b.mine || Math.hypot(b.x - z.x, b.y - z.y) > z.r);
    if (z.r >= z.rmax) z.life = 0;
  }
  addTurret(x, y, free) {
    const l = this.slot('medaillee')?.lvl || 1, max = l >= 6 ? 8 : l >= 5 ? 5 : l >= 2 ? 3 : 2, T = this.zones.filter(z => z.k === 'turret' && z.q === this.me.i && !z.free);
    if (!free && T.length >= max) T[0].life = 0;
    const d = Math.hypot(x, y); if (d > ARENA_R - 2) { x *= (ARENA_R - 2) / d; y *= (ARENA_R - 2) / d; }
    this.zone({ k: 'turret', x, y, r: 0.8, t: 0, life: free ? 8 : 11, tick: 0.3, a: 0, free, n: this.r(3) | 0 }); this.emit('deploy', { x, y });
  }
  stepZones(dt) {
    for (const c of this.players) { this.me = c; this.stepStars(dt); }
    for (const z of [...this.zones]) {
      this.me = this.players[z.q]; const p = this.p;
      if (z.delay > 0 && z.k !== 'ring') { z.delay -= dt; z.x = p.x; z.y = p.y; if (z.delay > 0) continue; z.delay = 0; }
      if (z.t === 0) { if (z.k === 'onde') this.emit('onde', { x: z.x, y: z.y, r: z.rmax, n: z.n }); else if (z.k === 'chaine') this.emit('chaine', { x: z.x, y: z.y, big: !!z.fin }); }
      z.t += dt; z.life -= dt; z.tick = (z.tick || 0) - dt;
      if (z.k === 'onde') this.stepOnde(z, dt); else if (z.k === 'chaine') this.stepChaine(z, dt); else if (z.k === 'cyclo') this.stepCyclo(z, dt);
      else if (z.k === 'ring') this.stepRing(z, dt);
      else if (z.k === 'star') { if (z.life <= 0 && !z.rung && (this.slot('etoilee')?.lvl || 1) >= 5) { z.rung = 1; this.explode(z.x, z.y, 2.8, 30 + this.hour * 4, { w: 'etoilee', c: '#5f7dff', mini: 1 }); } }
      else if (z.k === 'fall') { if (z.life <= 0) { this.explode(z.x, z.y, z.lone ? 2.5 : 2.9, z.dmg, { w: z.w || 'etoilee', c: '#5f7dff', np: 1 }); if (!z.lone) this.plantStar(z.x, z.y, true); } }
      else if (z.k === 'aig') { // la Grande Aiguille : fauche les ennemis et les tirs
        if (this.me.down || this.me.out) { z.life = 0; continue; } z.x = p.x; z.y = p.y; z.a += z.spin * dt;
        for (let i = 0; i < z.n; i++) { const a = z.a + i / z.n * TAU, ca = Math.cos(a), sa = Math.sin(a); const on = (x, y, r) => { const dx = x - z.x, dy = y - z.y, f = dx * ca + dy * sa; return f > 0 && f < z.len + r && Math.abs(-dx * sa + dy * ca) < r + 0.42; };
          for (const e of this.enemies) if (!e.dead && !this.mine(e) && !(e.spawnT > 0) && !((e.agCd || 0) > this.time) && on(e.x, e.y, e.r)) { e.agCd = this.time + 0.24; this.hurt(e, z.dmg, { w: 'reve', push: 7, pa: a + Math.PI / 2 }); }
          for (const b of this.ebul) if (!b.mine && on(b.x, b.y, 0.3)) { b.life = 0; this.emit('clink', { x: b.x, y: b.y }); } }
      }
      else if (z.k === 'storm') { z.x = p.x; z.y = p.y; if (z.tick <= 0) { z.tick = 0.13; const T = this.near(p.x, p.y, z.r); const e = T[this.r(T.length) | 0]; if (e) { this.emit('bolt', { x: e.x, y: e.y }); for (const q of this.near(e.x, e.y, 1.7)) this.hurt(q, z.dmg, { w: 'reve', push: 3, pa: Math.atan2(q.y - p.y, q.x - p.x) }); } } }
      else if (z.k === 'trait') { if (z.tick <= 0) { z.tick = 0.35; for (const e of this.near(z.x, z.y, z.r)) this.hurt(e, z.dmg, { w: 'reve', dot: 1 }); } }
      else if (z.k === 'after') { if (z.life <= 0) this.explode(z.x, z.y, z.R, z.dmg, { w: 'detonante', c: '#ffb03c' }); }
      else if (z.k === 'well') {
        if (this.over <= 0) for (const e of this.near(z.x, z.y, z.r)) { const dx = z.x - e.x, dy = z.y - e.y, d = Math.hypot(dx, dy) || 1, f = (e.boss ? 0.6 : 9) * dt; if (d > 0.6) { e.x += dx / d * f - dy / d * f * 0.7; e.y += dy / d * f + dx / d * f * 0.7; } e.wet = 5; e.slow = 0.3; }
        if (z.tick <= 0) { z.tick = 0.25; for (const e of this.near(z.x, z.y, z.r * 0.7)) this.hurt(e, z.dmg, { w: z.w || 'abyssale', dot: 1 }); }
        if (z.life <= 0) { const dmg = z.dmg * 14; z.k = 'x'; this.explode(z.x, z.y, z.r * 0.95, dmg, { w: z.w || 'abyssale', c: '#4d9bff', np: 1 }); }
      } else if (z.k === 'turret') {
        if (z.tick <= 0 && z.t > 0.3) { const e = this.nearest(z.x, z.y, 12); const l = this.slot('medaillee')?.lvl || 1; z.tick = l >= 3 ? 0.24 : 0.38; if (e) { z.a = Math.atan2(e.y - z.y, e.x - z.x); this.shot('coin', z.x, z.y, z.a, 24, { dmg: (6 + 1.3 * l) * (l >= 4 ? 1.4 : 1), life: 0.7, r: 0.3, w: 'medaillee', push: 2 }); if (l >= 6) this.shot('coin', z.x, z.y, z.a + Math.PI, 24, { dmg: 18, life: 0.7, r: 0.3, w: 'medaillee', push: 2 }); } }
      } else if (z.k === 'fire') { if (z.tick <= 0) { z.tick = 0.3; for (const e of this.near(z.x, z.y, z.r)) this.hurt(e, z.dmg, { w: z.w || 'metamorphe', dot: 1 }); } }
      else if (z.k === 'decoy') { if (z.life <= 0) { z.k = 'x'; this.explode(z.x, z.y, 7, z.dmg, { w: 'agent', c: '#a58bff' }); } }
      else if (z.k === 'sun') {
        z.x = p.x; z.y = p.y; z.a += dt * z.spin;
        if (z.tick <= 0) { z.tick = 0.06; for (let i = 0; i < 2; i++) this.beam(p.x, p.y, z.a + i * Math.PI, 26, 1.1, z.dmg, z.w || 'solaire', z.c || '#ffe9a0', 0.09, 5); }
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
      if (e.dead || e.spawnT > 0 || this.mine(e)) continue; const dx = e.x - x, dy = e.y - y, f = dx * ca + dy * sa; if (f < 0 || f > len + e.r) continue; if (Math.abs(-dx * sa + dy * ca) > e.r + w * 0.5) continue;
      this.hurt(e, dmg, { w: id, dot: e.sleep > 0 ? 0 : 1, push, pa: a });
      if (e.frozen > 0 && !prism) { prism = true; if (!(this.prT > this.time)) { this.prT = this.time + 0.8; this.combo('prisme', e.x, e.y); } let n = 0; for (const q of this.near(e.x, e.y, 9)) { if (q === e || n >= 3) continue; n++; this.line(e.x, e.y, q.x, q.y, w * 0.6, ['#ff9ad5', '#8affc1', '#8ac7ff'][n - 1], life); this.hurt(q, dmg * 1.2, { w: id, dot: 1 }); } }
    }
  }
  stepBullets(dt) {
    for (const b of this.ebul) {
      b.x += b.vx * dt; b.y += b.vy * dt; b.life -= dt; for (const c of this.world.pillars) if ((b.x - c.x) ** 2 + (b.y - c.y) ** 2 < c.r * c.r) { b.life = 0; this.emit('fizz', { x: b.x, y: b.y, k: 'plasma' }); }
      if (b.x * b.x + b.y * b.y > ARENA_R * ARENA_R) b.life = 0;
      if (b.mine) { for (const e of this.enemies) if (!e.dead && !(e.spawnT > 0) && (e.x - b.x) ** 2 + (e.y - b.y) ** 2 < (e.r + 0.5) ** 2) { this.hurt(e, 30 + this.hour * 4, { w: 'retrograde' }); b.life = 0; break; } }
      else for (const c of this.players) { const p = c.p; if ((p.x - b.x) ** 2 + (p.y - b.y) ** 2 < (p.r * 0.75 + b.r) ** 2 && p.dashT <= 0) { this.me = c; if (this.hitPlayer(b.dmg, b.x, b.y)) { b.life = 0; break; } } }
    }
    this.ebul = this.ebul.filter(b => b.life > 0);
  }
  stepHaz(dt) {
    const each = f => { for (const c of this.players) if (!c.down && !c.out) { this.me = c; f(c.p); } };
    for (const h of this.haz) {
      h.t += dt; const live = h.t >= h.warn;
      if (h.k === 'beam') {
        if (h.src) { if (h.src.dead) { h.life = -9; continue; } h.x = h.src.x; h.y = h.src.y; if (h.src.frozen > 0) { h.t -= dt; continue; } }
        if (live) { h.a += h.spin * dt; h.life -= dt; if (!h.on) { h.on = 1; this.emit('laser', { x: h.x, y: h.y }); }
          const ca = Math.cos(h.a), sa = Math.sin(h.a); each(p => { const dx = p.x - h.x, dy = p.y - h.y, f = dx * ca + dy * sa; if (f > 0 && f < h.len && Math.abs(-dx * sa + dy * ca) < h.w * 0.5 + p.r * 0.6) this.hitPlayer(h.dmg, p.x, p.y); }); }
        else h.a += h.spin * dt * 0.35;
      } else if (live) {
        h.life = -9;
        if (h.fx && h.fx !== 'obus') worldBlast(this, h); if (h.k === 'blast') { if (!h.fx || h.fx === 'obus') this.emit('boom', { x: h.x, y: h.y, r: h.r, foe: 1 }); each(p => { if (Math.hypot(p.x - h.x, p.y - h.y) < h.r + p.r * 0.4) this.hitPlayer(h.dmg, h.x, h.y); }); }
        else if (h.k === 'sector') { this.emit('slam', { x: h.x, y: h.y, r: h.r, a: h.a, ha: h.ha }); each(p => { const dx = p.x - h.x, dy = p.y - h.y; if (Math.hypot(dx, dy) < h.r && Math.abs(angDiff(h.a, Math.atan2(dy, dx))) < h.ha) this.hitPlayer(h.dmg, h.x, h.y); }); }
      }
    }
    this.haz = this.haz.filter(h => h.life > 0);
  }
  stepPicks(dt) {
    const RR = this.players.map(c => 2.6 * (1 + 0.4 * (c.perks.aimant || 0)) * (c.rel.aimant ? 2 : 1) * (1 + 0.2 * (c.forge.mag || 0)));
    for (const k of this.picks) {
      const c = this.me = this.closest(k.x, k.y), p = c.p, R = RR[c.i];
      k.t += dt; if (this.over <= 0) drift(this, k, dt, 0.6); const dx = p.x - k.x, dy = p.y - k.y, d = Math.hypot(dx, dy) || 1;
      if (k.k === 'bonus' || k.k === 'part' || k.k === 'coffre' ? (k.mag || d < 3) && k.t > 0.5 : (d < R || k.mag) && k.t > 0.25) { k.mag = true; k.sp = Math.min(40, (k.sp || 4) + dt * 55); k.x += dx / d * k.sp * dt; k.y += dy / d * k.sp * dt; if (d < 0.9 + k.sp * dt) { k.got = true; this.take(k); } }
      else { k.x += k.vx * dt; k.y += k.vy * dt; const f = Math.exp(-dt * 5); k.vx *= f; k.vy *= f; const l = Math.hypot(k.x, k.y); if (l > ARENA_R - 1) { k.x *= (ARENA_R - 1) / l; k.y *= (ARENA_R - 1) / l; } }
    }
    this.picks = this.picks.filter(k => !k.got);
  }
  take(k) {
    this.emit('take', { k: k.k, x: k.x, y: k.y }); this.me.st.pick++;
    if (k.k === 'xp') { this.xp += k.v; while (this.xp >= this.xpNeed()) { this.xp -= this.xpNeed(); this.lvl++; this.pendingLevels++; const p = this.p; this.emit('level', { l: this.lvl, x: p.x, y: p.y }); for (const e of this.near(p.x, p.y, 5)) if (!e.boss && e.type !== 'pile') { const a = Math.atan2(e.y - p.y, e.x - p.x); e.kx += Math.cos(a) * 15; e.ky += Math.sin(a) * 15; } } }
    else if (k.k === 'part') for (const c of this.players) { if (!c.miss) continue; const id = drawPart(c.miss, this.rng2); if (id) { c.miss.splice(c.miss.indexOf(id), 1); c.found.push(id); this.emit('gotpart', { id, x: c.p.x, y: c.p.y, q: c.i }); } else if (c.i === this.me.i) { this.rubis += 10; this.emit('gotpart', { id: null, x: c.p.x, y: c.p.y, q: c.i }); } }
    else if (k.k === 'coffre') { this.emit('gotcoffre', { x: this.p.x, y: this.p.y }); if (this.players.length > 1) this.pendingLevels++; else this.chests++; }
    else if (k.k === 'bonus') {
      const p = this.p; this.emit('gotbonus', { v: k.v, x: p.x, y: p.y });
      if (k.v === 'geant') this.bigT = 7; else if (k.v === 'turbo') this.turboT = 7;
      else for (const e of this.near(p.x, p.y, 40)) if (e.type !== 'pile') { this.hurt(e, 90 + this.hour * 32, { push: 16, pa: Math.atan2(e.y - p.y, e.x - p.x) }); if (!e.dead && !e.boss) e.stun = 1.5; }
    }
    else if (k.k === 'heal') for (const c of this.duel ? [this.me] : this.living) c.p.hp = Math.min(c.p.max, c.p.hp + k.v * (c === this.me ? 1 : 0.6));
    else if (k.k === 'rubis') this.rubis += k.v;
    else if (k.k === 'magnet') for (const q of this.picks) q.mag = true;
  }
}
for (const k of PER) Object.defineProperty(Sim.prototype, k, { get() { return this.me[k]; }, set(v) { this.me[k] = v; } });
