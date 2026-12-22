// Pièces légendaires : rares, trois au plus par partie, et chacune change la façon de jouer.
const TAU = Math.PI * 2;
export const LEGENDS = [
  { id: 'double', name: 'Double remontage', desc: 'Chaque pouvoir part deux fois.', icon: 'power' },
  { id: 'foudre', name: 'Coup de foudre', desc: 'Toutes les 7 machines arrêtées, la foudre en frappe 6 autres.', icon: 'power' },
  { id: 'fantome', name: 'Aiguille fantôme', desc: 'Ton esquive laisse un double qui attire tout le monde, puis explose.', icon: 'dash' },
  { id: 'auto', name: 'Remontage automatique', desc: 'Toutes les 12 machines arrêtées, tu te répares de 3.', icon: 'heal' },
  { id: 'verre', name: 'Verre fin', desc: 'Dégâts doublés, mais ta solidité est coupée en deux.', icon: 'glass' },
  { id: 'casse', name: 'Tournevis d’or', desc: 'Dégâts +75 % contre les boss et les dorés.', icon: 'jewel' },
  { id: 'gravite', name: 'Centre de gravité', desc: 'Tout ce qui t’approche ralentit de moitié, tirs compris.', icon: 'lume' },
  { id: 'satellites', name: 'Satellites', desc: 'Quatre rouages tournent autour de toi sans jamais s’arrêter.', icon: 'escape' },
  { id: 'domino', name: 'Effet domino', desc: 'Une machine arrêtée sur trois explose et abîme ses voisines.', icon: 'lume' },
  { id: 'seconde', name: 'La dernière seconde', desc: 'Sous 40 % de solidité, tu tires deux fois plus vite.', icon: 'gauge' },
  { id: 'cage', name: 'Cage antichoc', desc: 'Toutes les 9 secondes, un choc est absorbé.', icon: 'shield' },
  { id: 'tension', name: 'Haute tension', desc: 'La jauge OVERWIND se remplit deux fois plus vite.', icon: 'gauge' },
  { id: 'rails', name: 'Maître des rails', desc: 'Les rails n’ont plus de pause, et tu y fais trois fois plus mal.', icon: 'dash' },
  { id: 'zero', name: 'Zéro absolu', desc: 'Chaque coup critique fige sa cible. Critiques +10 %.', icon: 'drop' },
];
export const LEG = Object.fromEntries(LEGENDS.map(l => [l.id, l]));
export function takeLegend(s, id) { s.legs[id] = 1; const p = s.p; if (id === 'verre') { p.max = Math.round(p.max / 2); p.hp = Math.min(p.hp, p.max); } s.emit('legende', { id, x: p.x, y: p.y }); }
export function legendKill(s, e) {
  const L = s.legs, p = s.p; if (!L) return; s.me.lk = (s.me.lk || 0) + 1; const n = s.me.lk;
  if (L.foudre && n % 7 === 0) { let k = 0; for (const q of s.near(e.x, e.y, 11).sort(() => s.r() - 0.5)) { if (q === e || q.type === 'pile' || k++ >= 6) continue; s.emit('bolt', { x: q.x, y: q.y }); s.hurt(q, 55 + s.hour * 26, { np: 1 }); } }
  if (L.auto && n % 12 === 0 && p.hp > 0) p.hp = Math.min(p.max, p.hp + 3);
  if (L.domino && n % 3 === 0 && !(s.domi > 5)) { s.domi = (s.domi || 0) + 1; s.explode(e.x, e.y, 3.1, 34 + s.hour * 16, { c: '#d08bff', np: 1, mini: 1 }); s.domi--; }
}
export function legendStep(s, dt) {
  const L = s.legs, c = s.me, p = c.p; if (!L) return;
  if (c.again > 0) { c.again -= dt; if (c.again <= 0) c.redo?.(); }
  if (L.cage) { c.caT = Math.max(0, (c.caT ?? 0) - dt); }
  if (L.gravite && s.over <= 0) { for (const e of s.near(p.x, p.y, 6.5)) e.slow = Math.max(e.slow, 0.12); for (const b of s.ebul) if (!b.mine && !b.gr && (b.x - p.x) ** 2 + (b.y - p.y) ** 2 < 42) { b.gr = 1; b.vx *= 0.5; b.vy *= 0.5; } }
  if (L.satellites) { c.saT = (c.saT || 0) + dt * 2.7; for (let i = 0; i < 4; i++) { const a = c.saT + i / 4 * TAU, x = p.x + Math.cos(a) * 3.5, y = p.y + Math.sin(a) * 3.5; for (const e of s.near(x, y, 0.85)) if (!((e.saCd || 0) > s.time)) { e.saCd = s.time + 0.35; s.hurt(e, 24 + s.hour * 10, { push: 9, pa: a, np: 1 }); s.emit('clink', { x, y }); } } }
}
export function legendDash(s) { if (!s.ghost && s.legs?.fantome && !s.zones.some(z => z.k === 'decoy' && z.q === s.me.i)) s.zone({ k: 'decoy', x: s.p.x, y: s.p.y, r: 1, t: 0, life: 1.7, dmg: 70 + s.hour * 30 }); }
