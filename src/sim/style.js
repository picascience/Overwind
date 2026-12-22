// La jauge de style : varier les actions la remplit, se répéter ne rapporte presque rien.
export const GRADES = [['', '#93a09a'], ['Quartz', '#bfe9ff'], ['Automatique', '#35e08a'], ['Chronomètre', '#ffd24a'], ['Tourbillon', '#ff8a3c'], ['Grande complication', '#ff4d8d']];
const AT = [0, 30, 80, 150, 240, 350]; export const MAXS = 430;
const PTS = { combo: 9, syn: 9, trio: 30, demonte: 26, perfect: 24, special: 11, streak: 18, release: 24, rail: 12, evo: 40, pile: 9, squish: 2, crush: 2, gotbonus: 14, jeton: 14, remonte: 20, clockdead: 40, bossdead: 80, multi: 8 };
export const gradeOf = v => { let g = 0; while (g < 5 && v >= AT[g + 1]) g++; return { g, k: Math.min(1, (v - AT[g]) / ((AT[g + 1] || MAXS) - AT[g])) }; };
export function styleOn(s, t, o) {
  let v = PTS[t]; if (!v || s.ghost || s.duel) return; const key = t === 'combo' ? 'c' + o.id : t === 'syn' ? 's' + o.k : t; const L = s.stL ||= []; let n = 0; for (const q of L) if (q === key) n++;
  v *= Math.pow(0.45, n); L.push(key); if (L.length > 7) L.shift(); const g0 = gradeOf(s.sty).g; s.sty = Math.min(MAXS, s.sty + v); const g = gradeOf(s.sty).g; if (g > g0) { s.styMax = Math.max(s.styMax, g); s.ev.push({ t: 'style', g, q: s.me.i }); }
}
export function stepStyle(s, dt) { if (s.over <= 0) s.sty = Math.max(0, s.sty - dt * (3 + s.sty * 0.042)); }
