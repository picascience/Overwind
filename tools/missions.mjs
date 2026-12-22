// Les robots jouent l'aventure : node tools/missions.mjs [parties par mission] [adresse 0-1] [mission] [difficulté 0-2, 2 = version Maître]
import { Sim } from '../src/sim/sim.js'; import { MISSIONS, starsOf, master } from '../src/sim/missions.js'; import { WATCHES } from '../src/sim/data.js'; import { brain } from './bot.mjs';
const N = +(process.argv[2] || 4), SK = +(process.argv[3] || 0.8), ONLY = process.argv[4], DF = +(process.argv[5] ?? 1), all = WATCHES.map(w => w.id), RANK = { evo: -2, leg: -1, up: 0, new: 1, perk: 2, heal: 3 };
export function goal(s, o) { // le robot va vers l'objectif, et évite pools et trou noir
  const m = s.ms, p = s.p, t = m?.kind === 'zones' ? m.pts : m?.kind === 'course' ? m.pt : m?.kind === 'garde' && Math.hypot(p.x, p.y) > 9 ? m.core : null;
  if (t && (m.kind !== 'zones' || Math.hypot(t.x - p.x, t.y - p.y) > 2)) { const d = Math.hypot(t.x - p.x, t.y - p.y), k = m.kind === 'course' ? 1.6 : 0.9; o.mx += (t.x - p.x) / d * k; o.my += (t.y - p.y) / d * k; if (m.kind === 'course' && p.dashCd <= 0 && d > 6) o.dash = true; }
  for (const q of [...s.world.pools, ...(s.world.hole ? [{ x: 0, y: 0, r: 4 }] : []), ...s.world.pillars]) { const d = Math.hypot(q.x - p.x, q.y - p.y) || 0.01; if (d < q.r + 1.6) { o.mx -= (q.x - p.x) / d * 2; o.my -= (q.y - p.y) / d * 2; } } return o;
}
if (process.argv[1]?.endsWith('missions.mjs')) for (const m of MISSIONS) {
  if (ONLY && !m.id.startsWith(ONLY)) continue; const R = [];
  for (let i = 0; i < N; i++) {
    const st = ['emeraude', 'tourbillon', 'detonante', 'vibrante', 'gousset', 'chrono'][i % 6], s = new Sim({ seed: i * 91 + 7, start: st, unlocked: all, diff: DF, world: m.w, mission: DF > 1 ? master(m) : m }), M = { mx: 0, my: 0, worst: 0 };
    for (let f = 0; f < 60 * 60 * 6 && !s.dead && !s.ms.end; f++) { while (s.chests > 0) { s.chests--; s.openChest(2); } while (s.pendingLevels > 0) { s.choose(s.choices(3).sort((a, b) => RANK[a.k] - RANK[b.k])[0]); } s.step(1 / 60, goal(s, brain(s, s.me, SK, f, M))); s.ev.length = 0; if (!Number.isFinite(s.p.x + s.p.hp)) throw new Error('NaN ' + m.id); }
    R.push({ w: s.ms.end === 'gagne', t: s.clock, k: s.kills, p: s.ms.prog, st: s.ms.end === 'gagne' ? starsOf(s).filter(Boolean).length : 0, c: s.ms.core ? s.ms.core.hp / s.ms.core.max : 0, l: s.ms.left, ss: s.bestStreak, hp: s.p.hp / s.p.max });
  }
  const av = f => R.reduce((a, r) => a + f(r), 0) / N; console.log(m.id.padEnd(9), m.kind.padEnd(7), `gagné ${R.filter(r => r.w).length}/${N}`, 'étoiles', av(r => r.st).toFixed(1), 'temps', R.map(r => r.t.toFixed(0)).join(' '), '| arrêtés', av(r => r.k).toFixed(0), 'avancée', av(r => r.p).toFixed(2), m.kind === 'garde' ? 'cœur ' + av(r => r.c).toFixed(2) : m.kind === 'course' ? 'reste ' + av(r => r.l).toFixed(0) : 'série ' + av(r => r.ss).toFixed(0), JSON.stringify(m.ch));
}
