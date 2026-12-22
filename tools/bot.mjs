// Parties automatiques pour l'équilibrage : node tools/bot.mjs [parties] [adresse 0-1] [montre|-] [difficulté 0-2] [montres débloquées]
// NP=2 : à plusieurs. REVE=or,feu,mer,… (aiguilles,cadran,lunette,boitier,bracelet,couronne) : avec une montre de rêve.
import { Sim } from '../src/sim/sim.js';
import { WATCHES } from '../src/sim/data.js';
import { SLOT, allParts } from '../src/sim/reve.js';
const N = +(process.argv[2] || 24), SK = +(process.argv[3] || 0.7), ONLY = process.argv[4] === '-' ? null : process.argv[4], DIFF = +(process.argv[5] ?? 1), POOL = process.argv[6], NP = +(process.env.NP || 1), OFF = +(process.env.OFF || 0);
const RV = process.env.REVE ? Object.fromEntries(process.env.REVE.split(',').map((f, i) => [SLOT[i], f])) : null;
const all = WATCHES.map(w => w.id), DT = 1 / 60; const res = [], dmg = {}, starts = {};
export function brain(s, c, skill, f, m) { // champ de potentiel
  const p = c.p;
  if (f % Math.round(4 + (1 - skill) * 16) === 0) {
    let bx = 0, by = 0, bs = 1e9; const pal = s.players.find(o => o.down && !o.out);
    for (let i = 0; i <= 12; i++) {
      const a = i / 12 * 6.283, ux = i === 12 ? 0 : Math.cos(a), uy = i === 12 ? 0 : Math.sin(a); let c = 0;
      for (const T of [0.18, 0.45]) {
        const x = p.x + ux * 8.6 * T, y = p.y + uy * 8.6 * T, l = Math.hypot(x, y); c += l > 24 ? (l - 24) * 1.2 : 0;
        for (const e of s.enemies) { if (e.spawnT > 0.3 || e.tiny > 0) continue; const d = Math.hypot(e.x - x, e.y - y) - e.r; if (d < 6) c += 5 / (0.25 + Math.max(0, d) ** 1.6); }
        for (const b of s.ebul) if (!b.mine) { const d = Math.hypot(b.x + b.vx * T - x, b.y + b.vy * T - y); if (d < 2) c += 9 / (0.2 + d); }
        for (const h of s.haz) { const dx = x - h.x, dy = y - h.y; if (h.k === 'beam') { const a2 = h.a + h.spin * T, f2 = dx * Math.cos(a2) + dy * Math.sin(a2), q = Math.abs(-dx * Math.sin(a2) + dy * Math.cos(a2)); if (f2 > 0 && f2 < h.len && q < 3) c += 20 / (0.3 + q); } else if (Math.hypot(dx, dy) < h.r + 1) c += 16; }
      }
      let g = 1e9; for (const k of s.picks) { const d = Math.hypot(k.x - p.x - ux * 3, k.y - p.y - uy * 3); if (d < g) g = d; } if (pal) g = Math.hypot(pal.p.x - p.x - ux * 3, pal.p.y - p.y - uy * 3) * 2; if (g < 40) c += g * 0.12;
      c += (1 - skill) * s.r(6); if (c < bs) { bs = c; bx = ux; by = uy; }
    }
    m.mx = bx; m.my = by; m.worst = bs;
  }
  // le robot démonte ce qui est ouvert et à portée d'élan
  if (p.dashCd <= 0.4 && m.worst < 22) { let e = null, d = 6 + skill * 7; for (const q of s.enemies) if (q.brk > 0 && q.brk < 3) { const l = Math.hypot(q.x - p.x, q.y - p.y); if (l < d) { d = l; e = q; } } if (e && f % 100 < skill * 100) { return { mx: (e.x - p.x) / d, my: (e.y - p.y) / d, aim: null, fire: true, dash: d < 6.3, special: false, over: false, swap: -1 }; } }
  return { mx: m.mx, my: m.my, aim: null, fire: true, dash: m.worst > 14 && f % 7 === 0, special: s.enemies.length > 7 || !!s.boss, over: s.enemies.length > 14 || (!!s.boss), swap: f % 240 === 0 ? (c.active + 1) % c.slots.length : -1 };
}
const RANK = { evo: -1, new: 0, up: 1, perk: 2, heal: 3 };
export const autoPick = (s, i) => s.as(i, () => s.choose(s.choices(3).sort((a, b) => RANK[a.k] - RANK[b.k])[0], false));
export function play(seed, start, skill, unlocked = all, forge = {}) {
  const pl = [...Array(NP)].map((_, i) => ({ start: RV ? 'reve' : i ? all[(all.indexOf(start) + i * 3) % all.length] : start, reve: RV, unlocked, forge, miss: allParts })); const s = new Sim({ seed, players: pl, diff: DIFF }), M = pl.map(() => ({ mx: 0, my: 0, worst: 0 })), hrs = [];
  for (let f = 0; f < 60 * 60 * 16; f++) {
    s.step(DT, s.players.map((c, i) => brain(s, c, skill, f, M[i])));
    if (s.pendingLevels > 0) { for (const c of s.players) autoPick(s, c.i); s.pendingLevels--; }
    while (s.chests > 0) { s.chests--; s.openChest(s.r() < skill * 0.6 ? 3 : 2); }
    for (const e of s.ev) if (e.t === 'hour') hrs.push([e.h, Math.round(s.time), Math.round(s.p.hp), s.lvl]);
    s.ev.length = 0; if (s.dead || s.won) break;
    for (const c of s.players) if (!Number.isFinite(c.p.x + c.p.hp)) throw new Error('NaN');
  }
  return { s, hrs };
}
if (process.argv[1]?.endsWith('bot.mjs')) {
  const t0 = performance.now(); let fr = 0;
  for (let i = 0; i < N; i++) { const st = ONLY || all[(i + OFF) % all.length]; const { s, hrs } = play((i + OFF) * 77 + 5, st, SK, POOL ? POOL.split(',') : all); fr += s.time * 60; res.push(s); (starts[st] ||= []).push(s.won ? 13 : s.hour); for (const c of s.players) for (const k in c.dmgBy) { (dmg[k] ||= []).push(c.dmgBy[k] / s.time); } if (i < 2) console.log(st, hrs.map(h => h.join('/')).join('  ')); }
  const av = a => a.reduce((x, y) => x + y, 0) / a.length;
  console.log('heure moy', av(res.map(s => s.hour)).toFixed(1), 'victoires', res.filter(s => s.won).length + '/' + N, 'durée', av(res.map(s => s.time)).toFixed(0), 'niv', av(res.map(s => s.lvl)).toFixed(1), 'kills', av(res.map(s => s.kills)).toFixed(0), 'rubis', av(res.map(s => s.rubis)).toFixed(0), 'pièces', av(res.map(s => s.players[0].found.length)).toFixed(1), 'esq.parf', av(res.map(s => s.perfects)).toFixed(1), 'chutes', av(res.map(s => s.players.reduce((a, c) => a + c.falls, 0))).toFixed(1), 'démontages', av(res.map(s => s.fins)).toFixed(1), 'remontés', av(res.map(s => s.wound)).toFixed(1), 'µs/frame', ((performance.now() - t0) * 1000 / fr).toFixed(0));
  console.log('heures', res.map(s => s.won ? 'W' : s.hour).join(' '));
  console.log('départ', Object.entries(starts).map(([k, v]) => k + ':' + av(v).toFixed(1)).join(' '));
  console.log('dps', Object.entries(dmg).map(([k, v]) => k + ':' + av(v).toFixed(0)).join(' '));
  const cb = {}; for (const s of res) for (const k in s.combos) cb[k] = (cb[k] || 0) + s.combos[k]; console.log('chefs-d’œuvre', av(res.map(s => s.evos)).toFixed(2), 'combos/partie', Object.entries(cb).map(([k, v]) => k + ':' + (v / N).toFixed(1)).join(' '));
}
