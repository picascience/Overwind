// Le démontage : une grosse machine presque vaincue s'ouvre quelques secondes. Traverse-la d'une esquive pour la finir d'un coup.
const HEAVY = new Set(['barrel', 'mortier', 'lunette', 'glass']), OPEN = 3.2;
const steps = e => e.boss ? [0.66, 0.33] : e.elite ? [0.28] : HEAVY.has(e.type) ? [0.3] : null;
export function breach(s, e, hp0) {
  if (e.brk > 0 || e.host || e.type === 'pile' || e.tiny > 0) return; const L = steps(e), n = e.brkN || 0; if (!L || n >= L.length) return;
  const q = e.max * L[n]; if (hp0 <= q || e.hp > q || (e.hp <= 0 && !e.elite && !e.boss)) return; if (e.hp < q * 0.7) e.hp = q * 0.7; // les dorés et les boss s'ouvrent toujours avant de mourir
  e.brkN = n + 1; while (e.brkN < L.length && e.hp <= e.max * L[e.brkN]) e.brkN++;
  e.brk = OPEN; e.stun = Math.max(e.stun || 0, e.boss ? 1.6 : OPEN); e.sleep = 0; s.emit('breche', { x: e.x, y: e.y, r: e.r, boss: e.boss });
}
export function stepBreach(s, e, dt) { if (!(s.over > 0)) e.brk -= dt; if (e.brk <= 0) { e.brk = 0; e.stun = 0; } }
// appelé pendant l'élan : rend vrai si quelque chose vient d'être démonté
export function finisher(s, p) {
  if (s.ghost) return false; const e = s.near(p.x, p.y, 1.7).find(q => q.brk > 0); if (!e) return false;
  e.brk = 0; e.stun = 0; s.fins++; s.finN = s.time - s.finT < 6 ? s.finN + 1 : 1; s.finT = s.time; s.score += 150 * s.finN;
  p.dashCd = 0; p.inv = Math.max(p.inv, 0.7); p.hp = Math.min(p.max, p.hp + p.max * 0.025); s.addTension(e.boss ? 22 : 12);
  s.emit('demonte', { x: e.x, y: e.y, r: e.r, n: s.finN, boss: e.boss, a: Math.atan2(p.vy, p.vx) });
  if (e.boss) s.applyDmg(e, e.max * 0.07, true, {}); else { const { x, y } = e; s.kill(e); s.explode(x, y, e.elite ? 5.5 : 4.2, (e.elite ? 60 : 40) + s.hour * 20, { c: '#ffd24a', np: 1 }); }
  return true;
}
// le contenu d'un coffre : n améliorations posées d'office sur ce que le joueur porte déjà
export function loot(s, n) {
  const out = []; for (let i = 0; i < n; i++) { const c = s.cards(12).filter(q => q.k !== 'new'), k = c.find(q => q.k === 'evo') || (s.r() < 0.6 && c.find(q => q.k === 'up')) || c.find(q => q.k === 'perk') || c[0] || { k: 'heal', id: 'heal', lvl: 1 }; s.choose(k, false); out.push(k); }
  return out;
}
