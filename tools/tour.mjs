// Les robots montent la tour : node tools/tour.mjs [parties] [adresse 0-1] [cran]
import { Sim } from '../src/sim/sim.js'; import * as A from '../src/sim/ascension.js'; import { WATCHES, W } from '../src/sim/data.js'; import { brain } from './bot.mjs'; import { goal } from './missions.mjs';
const N = +(process.argv[2] || 12), SK = +(process.argv[3] || 0.8), CR = +(process.argv[4] || 0), OFF = +(process.env.OFF || 0), all = WATCHES.map(w => w.id), RK = { evo: -2, leg: -1, up: 0, new: 1, perk: 2, heal: 3 };
const best = L => L.map((c, i) => [c, i]).sort((a, b) => RK[a[0].k] - RK[b[0].k] || a[1] - b[1])[0][0];
export function playFight(s, sk = SK) { const M = { mx: 0, my: 0, worst: 0 }; for (let f = 0; f < 60 * 60 * 5 && !s.dead && !s.ms.end; f++) { while (s.chests > 0) { s.chests--; s.openChest(2); } while (s.pendingLevels > 0) s.choose(best(s.choices(3))); s.step(1 / 60, goal(s, brain(s, s.me, sk, f, M))); s.ev.length = 0; if (!Number.isFinite(s.p.x + s.p.hp)) throw new Error('NaN'); } return s; }
export function gains(run, ctx) { while (run.pend.length) { const p = run.pend.shift(); if (p.k === 'rel') { if (p.l[0]) A.pickRel(run, ctx, p.l[0]); } else if (p.k === 'up') { const c = A.canUp(run); if (c.length) A.upSlot(run, c.sort((a, b) => b[1] - a[1])[0][0]); } else A.pickCard(run, ctx, best(A.offer(run, ctx, p.k))); } A.leave(run); }
export function climb(seed, start, cran, log, sk = SK, only) {
  const ctx = { unlocked: all, forge: {} }, run = A.newRun({ seed, start, cran, ctx }); gains(run, ctx); run.nodes = 0; const T = [];
  for (let g = 0; g < 60; g++) {
    if (!A.valid(JSON.parse(JSON.stringify(run)), W)) throw new Error('partie invalide ' + JSON.stringify(run));
    const m = A.mapOf(run.seed, run.act), L = A.nexts(run, m), low = run.hp < run.max * 0.5, V = { combat: 2, elite: low ? 0 : 3, atelier: 5, comptoir: run.ec > 70 ? 4 : 1, rencontre: low ? 5 : 3, coffre: 3.5, boss: 1 }, q = L.sort((a, b) => V[b.t] - V[a.t])[0], a = run.act; A.enter(run, q.x); const hp = run.hp;
    if (q.t === 'atelier') { if (run.hp < run.max * 0.7 || !A.canUp(run).length) A.heal(run, A.repairK(run)); else A.upSlot(run, A.canUp(run).sort((a, b) => b[1] - a[1])[0][0]); A.leave(run); }
    else if (q.t === 'comptoir') { const s = A.stock(run, ctx); if (low) A.buyRepair(run); for (const it of [...s.r, ...s.c]) A.buy(run, ctx, it); A.leave(run); }
    else if (q.t === 'rencontre') { const o = A.MEET[run.ev].o; let i = seed % o.length; while (!A.meetOk(run, o[i])) i = (i + 1) % o.length; A.meet(run, i); gains(run, ctx); }
    else { const s = playFight(A.battle(run, q, ctx), sk); T.push([a, q.t, q.t === 'boss' ? q.b : fightKind(q), Math.round(s.clock), Math.round(hp), Math.round(s.p.hp), s.dead ? 'MORT' : s.ms.end ? '' : 'LONG']); if (s.dead || !s.ms.end) { run.by = q.t === 'boss' ? q.b : q.w + ':' + fightKind(q); break; } A.settle(run, s); if (run.won) break; gains(run, ctx); }
  }
  if (log) console.log(start, T.map(t => t.join('/')).join('  ')); return { run, T };
}
const fightKind = q => q.t === 'elite' ? 'elite' : q.t === 'coffre' ? 'course' : q.k;
if (process.argv[1]?.endsWith('tour.mjs')) {
  const R = []; for (let i = 0; i < N; i++) R.push(climb((i + OFF) * 131 + 17, all[(i + OFF) * 5 % all.length], CR, i < 2)); const av = f => (R.reduce((a, r) => a + f(r), 0) / N).toFixed(1);
  console.log('sommet', R.filter(r => r.run.won).length + '/' + N, 'étage', av(r => r.run.act + 1), 'étapes', av(r => r.run.nodes), 'temps de combat', av(r => r.run.time), 'niv', av(r => r.run.lvl), 'trouvailles', av(r => r.run.rel.length), 'légendaires', av(r => r.run.legs.length), 'machines', av(r => r.run.kills), 'rubis', av(r => r.run.rub), '| arrêtés par', R.filter(r => r.run.by).map(r => r.run.act + 1 + '.' + r.run.by).join(' '));
  const K = {}; for (const r of R) for (const t of r.T) (K[t[0] + 1 + t[2]] ||= []).push(t); console.log(Object.entries(K).sort().map(([k, L]) => `${k} x${L.length} ${(L.reduce((a, t) => a + t[3], 0) / L.length).toFixed(0)}s ${(L.reduce((a, t) => a + t[5] - t[4], 0) / L.length).toFixed(0)}pv`).join(' | '));
}
