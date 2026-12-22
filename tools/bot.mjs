// Parties automatiques pour l'équilibrage : node tools/bot.mjs [parties] [adresse 0-1]
import { Sim } from '../src/sim/sim.js';
import { WATCHES } from '../src/sim/data.js';
const N = +(process.argv[2] || 24), SK = +(process.argv[3] || 0.7), ONLY = process.argv[4] === '-' ? null : process.argv[4], DIFF = +(process.argv[5] ?? 1), POOL = process.argv[6];
const all = WATCHES.map(w => w.id), DT = 1 / 60; const res = [], dmg = {}, starts = {};
export function play(seed, start, skill, unlocked = all, forge = {}) {
  const s = new Sim({ seed, start, unlocked, forge, diff: DIFF }); let mx = 0, my = 0, worst = 0; const hrs = [];
  for (let f = 0; f < 60 * 60 * 16; f++) {
    const p = s.p;
    if (f % Math.round(4 + (1 - skill) * 16) === 0) { // décision : champ de potentiel
      let bx = 0, by = 0, bs = 1e9;
      for (let i = 0; i <= 12; i++) {
        const a = i / 12 * 6.283, ux = i === 12 ? 0 : Math.cos(a), uy = i === 12 ? 0 : Math.sin(a); let c = 0;
        for (const T of [0.18, 0.45]) {
          const x = p.x + ux * 8.6 * T, y = p.y + uy * 8.6 * T, l = Math.hypot(x, y); c += l > 24 ? (l - 24) * 1.2 : 0;
          for (const e of s.enemies) { if (e.spawnT > 0.3 || e.tiny > 0) continue; const d = Math.hypot(e.x - x, e.y - y) - e.r; if (d < 6) c += 5 / (0.25 + Math.max(0, d) ** 1.6); }
          for (const b of s.ebul) if (!b.mine) { const d = Math.hypot(b.x + b.vx * T - x, b.y + b.vy * T - y); if (d < 2) c += 9 / (0.2 + d); }
          for (const h of s.haz) { const dx = x - h.x, dy = y - h.y; if (h.k === 'beam') { const a2 = h.a + h.spin * T, f2 = dx * Math.cos(a2) + dy * Math.sin(a2), q = Math.abs(-dx * Math.sin(a2) + dy * Math.cos(a2)); if (f2 > 0 && f2 < h.len && q < 3) c += 20 / (0.3 + q); } else if (Math.hypot(dx, dy) < h.r + 1) c += 16; }
        }
        let g = 1e9; for (const k of s.picks) { const d = Math.hypot(k.x - p.x - ux * 3, k.y - p.y - uy * 3); if (d < g) g = d; } if (g < 40) c += g * 0.12;
        c += (1 - skill) * s.r(6); if (c < bs) { bs = c; bx = ux; by = uy; }
      }
      mx = bx; my = by; worst = bs;
    }
    s.step(DT, { mx, my, aim: null, fire: true, dash: worst > 14 && f % 7 === 0, special: s.enemies.length > 7 || !!s.boss, over: s.enemies.length > 14 || (!!s.boss), swap: f % 240 === 0 ? (s.active + 1) % s.slots.length : -1 });
    if (s.pendingLevels > 0) { const c = s.choices(3); s.choose(c.sort((a, b) => ({ evo: -1, new: 0, up: 1, perk: 2, heal: 3 })[a.k] - ({ evo: -1, new: 0, up: 1, perk: 2, heal: 3 })[b.k])[0]); }
    for (const e of s.ev) if (e.t === 'hour') hrs.push([e.h, Math.round(s.time), Math.round(p.hp), s.lvl]);
    s.ev.length = 0; if (s.dead || s.won) break;
    if (!Number.isFinite(p.x + p.hp)) throw new Error('NaN');
  }
  return { s, hrs };
}
if (process.argv[1]?.endsWith('bot.mjs')) {
  const t0 = performance.now(); let fr = 0;
  for (let i = 0; i < N; i++) { const st = ONLY || all[i % all.length]; const { s, hrs } = play(i * 77 + 5, st, SK, POOL ? POOL.split(',') : all); fr += s.time * 60; res.push(s); (starts[st] ||= []).push(s.won ? 13 : s.hour); for (const k in s.dmgBy) { (dmg[k] ||= []).push(s.dmgBy[k] / s.time); } if (i < 2) console.log(st, hrs.map(h => h.join('/')).join('  ')); }
  const av = a => a.reduce((x, y) => x + y, 0) / a.length;
  console.log('heure moy', av(res.map(s => s.hour)).toFixed(1), 'victoires', res.filter(s => s.won).length + '/' + N, 'durée', av(res.map(s => s.time)).toFixed(0), 'niv', av(res.map(s => s.lvl)).toFixed(1), 'kills', av(res.map(s => s.kills)).toFixed(0), 'rubis', av(res.map(s => s.rubis)).toFixed(0), 'µs/frame', ((performance.now() - t0) * 1000 / fr).toFixed(0));
  console.log('heures', res.map(s => s.won ? 'W' : s.hour).join(' '));
  console.log('départ', Object.entries(starts).map(([k, v]) => k + ':' + av(v).toFixed(1)).join(' '));
  console.log('dps', Object.entries(dmg).map(([k, v]) => k + ':' + av(v).toFixed(0)).join(' '));
  const cb = {}; for (const s of res) for (const k in s.combos) cb[k] = (cb[k] || 0) + s.combos[k]; console.log('chefs-d’œuvre', av(res.map(s => s.evos)).toFixed(2), 'combos/partie', Object.entries(cb).map(([k, v]) => k + ':' + (v / N).toFixed(1)).join(' '));
}
