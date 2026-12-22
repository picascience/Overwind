// Cherche la correction de dégâts de chaque montre pour le duel : node tools/regle-duel.mjs [tours] [duels par tour]
import { DW } from '../src/sim/duel.js';
import { duel } from './duels.mjs';
import { WATCHES } from '../src/sim/data.js';
const all = WATCHES.map(w => w.id), K = +(process.argv[2] || 8), N = +(process.argv[3] || 160), S0 = +(process.env.SEED || 0); let R = 777 + S0; const r = k => (R = (R * 16807) % 2147483647) % k;
for (const id of all) DW[id] ??= 1;
for (let k = 0; k < K; k++) {
  const win = {}, n = {}, T = []; const bag = []; const next = () => { if (!bag.length) { bag.push(...all); for (let i = 17; i > 0; i--) { const j = r(i + 1); [bag[i], bag[j]] = [bag[j], bag[i]]; } } return bag.pop(); };
  for (let i = 0; i < N; i++) { const L = [[next(), next()], [next(), next()]]; const q = duel(S0 + k * 1000 + i, L, [0.7, 0.7]); T.push(...q.T); L.forEach((p, j) => { for (const id of p) { n[id] = (n[id] || 0) + 1; if (q.w === j) win[id] = (win[id] || 0) + 1; } }); }
  T.sort((a, b) => a - b); const g = 0.75 / Math.sqrt(1 + k * 0.5); console.log(k, 'médiane', T[T.length >> 1].toFixed(0), all.map(i => i.slice(0, 4) + Math.round((win[i] || 0) / n[i] * 100)).join(' '));
  for (const id of all) DW[id] = Math.min(2.4, Math.max(0.4, DW[id] * Math.exp(-((win[id] || 0) / n[id] - 0.5) * 2 * g * 0.8)));
}
console.log(JSON.stringify(Object.fromEntries(all.map(i => [i, +DW[i].toFixed(2)]))));
