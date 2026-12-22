// Équilibre du duel : node tools/duels.mjs [duels par montre] [adresse A] [adresse B]. Chaque montre affronte des adversaires tirés au sort.
import { Sim } from '../src/sim/sim.js';
import { WATCHES } from '../src/sim/data.js';
import { robot, robotPick } from '../src/sim/duel.js';
const all = WATCHES.map(w => w.id), N = +(process.argv[2] || 12), A = +(process.argv[3] || 0.7), B = +(process.argv[4] || A), S0 = +(process.env.SEED || 0), NP = +(process.env.NP || 2), WD = (process.env.WORLD || 'cadran').split(',');
export function duel(seed, L, sk, world = 'cadran') {
  const s = new Sim({ seed, world, diff: 1, duel: {}, players: L.map(([a, b], i) => ({ start: a, start2: b, unlocked: all, bot: 1 })) }), M = L.map(() => ({})), ev = {}, T = [];
  let f = 0; for (; f < 60 * 700 && !s.won && !s.dead; f++) {
    s.step(1 / 60, s.players.map((c, i) => robot(s, c, sk[i], M[i]))); if (s.pendingLevels > 0) { for (const c of s.players) robotPick(s, c); s.pendingLevels--; }
    for (const e of s.ev) { ev[e.t] = (ev[e.t] || 0) + 1; if (e.t === 'ko' && e.last) T.push(s.duel.T); } s.ev.length = 0; for (const c of s.players) if (!Number.isFinite(c.p.x + c.p.y + c.p.hp)) throw new Error('NaN ' + L.join(' / '));
  }
  return { s, w: s.duel.w, wins: s.duel.wins, T, ev, f };
}
if (process.argv[1]?.endsWith('duels.mjs')) {
  const win = {}, n = {}, T = [], ev = {}, db = {}; let wa = 0, tot = 0, stuck = 0; let R = 12345 + S0; const r = k => (R = (R * 16807) % 2147483647) % k;
  for (const w of all) for (let i = 0; i < N; i++) {
    const o = () => all[r(18)]; let b = o(); while (b === w) b = o(); let c = o(); while (c === w) c = o(); let d = o(); while (d === b) d = o(); const L = [[w, c], [b, d]]; for (let j = 2; j < NP; j++) L.push([o(), all[j]]); const flip = i % 2; if (flip) L.reverse();
    const q = duel(S0 + i * 97 + all.indexOf(w) * 13, L, L.map((_, j) => (flip ? L.length - 1 - j : j) ? B : A), WD[i % WD.length]); tot++; if (!q.s.won) stuck++; const me = flip ? L.length - 1 : 0; if (q.w === me) wa++;
    L.forEach((p, j) => { for (const id of p) { n[id] = (n[id] || 0) + 1; if (q.w === j) win[id] = (win[id] || 0) + 1; } }); T.push(...q.T); for (const k in q.ev) ev[k] = (ev[k] || 0) + q.ev[k];
    const tt = q.T.reduce((a, b) => a + b, 0) || 1; for (const p of q.s.players) for (const k in p.dmgBy) (db[k] ||= []).push(p.dmgBy[k] / tt);
  }
  T.sort((a, b) => a - b); const av = a => a.reduce((x, y) => x + y, 0) / a.length;
  console.log('duels', tot, 'bloqués', stuck, 'A gagne', (wa / tot * 100 | 0) + '%', 'manche s : médiane', T[T.length >> 1]?.toFixed(0), '10 %', T[T.length * 0.1 | 0]?.toFixed(0), '90 %', T[T.length * 0.9 | 0]?.toFixed(0));
  console.log('victoires', all.map(k => [k, Math.round((win[k] || 0) / n[k] * 100)]).sort((a, b) => b[1] - a[1]).map(q => q.join(':')).join(' '));
  console.log('dps', Object.entries(db).map(([k, v]) => [k, av(v).toFixed(1)]).sort((a, b) => b[1] - a[1]).map(q => q.join(':')).join(' '));
  console.log('par duel', ['syn', 'trio', 'over', 'special', 'perfect', 'combo', 'ouch', 'gotbonus'].map(k => k + ':' + ((ev[k] || 0) / tot).toFixed(1)).join(' '));
}
