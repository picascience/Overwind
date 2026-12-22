// Le Grand mélange : toutes les 22 secondes, ton poignet change entièrement. Le meilleur moyen de découvrir les synergies.
import { WATCHES } from './data.js';
import { TRIOS, SIG } from './synergies.js';
export const MIXT = 22;
const draw = (s, old) => { // presque toujours un duo signature ou un trio dedans : c'est la fête
  const all = WATCHES.map(w => w.id), q = s.r(); let L = q < 0.3 ? [...TRIOS[s.r(TRIOS.length) | 0].w] : q < 0.85 ? Object.keys(SIG)[s.r(20) | 0].split('+') : []; const rest = all.filter(i => !L.includes(i) && !old.includes(i)); while (L.length < 4) L.push(rest.splice(s.r(rest.length) | 0, 1)[0]); for (let i = 3; i > 0; i--) { const j = s.r(i + 1) | 0; [L[i], L[j]] = [L[j], L[i]]; } return L;
};
const lvl = s => Math.min(5, 1 + (s.hour >> 1)) + (s.hour > 10 ? 1 : 0);
const wear = (s, L) => { const l = lvl(s); s.slots = L.map((id, i) => ({ id, lvl: l, cd: 0.1 + i * 0.05, scd: i ? 2 : 0, smax: 2, n: 0, open: 0 })); s.active = 0; };
export function setupMix(s) { s.mix = { t: MIXT, next: null }; wear(s, draw(s, [])); s.mix.next = draw(s, s.slots.map(q => q.id)); }
export function stepMix(s, dt) { const m = s.mix; if (s.over > 0) return; m.t -= dt; for (const q of s.slots) q.lvl = Math.max(q.lvl, lvl(s)); if (m.t > 0 || s.p.form || s.pendingLevels > 0) return; m.t = MIXT; wear(s, m.next); m.next = draw(s, m.next); s.p.inv = Math.max(s.p.inv, 0.8); s.emit('mix', { x: s.p.x, y: s.p.y }); }
