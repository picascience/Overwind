// Les trouvailles de l'Ascension : des petites pièces qui changent ta partie, à garder jusqu'au sommet.

// n : 1 courante, 2 rare, 3 réservée aux boss et aux élites
export const TROUV = [
  { id: 'loupe', n: 1, name: 'Loupe fêlée', desc: 'Coups critiques +10 %.', icon: 'jewel' },
  { id: 'contrepoids', n: 1, name: 'Contrepoids', desc: 'Tu te déplaces 10 % plus vite.', icon: 'dash' },
  { id: 'bleui', n: 1, name: 'Ressort bleui', desc: 'Dégâts +15 %.', icon: 'spring' },
  { id: 'pignon', n: 1, name: 'Pignon fou', desc: 'Cadence de tir +12 %.', icon: 'escape' },
  { id: 'bronze', n: 1, name: 'Boîtier en bronze', desc: 'Solidité max +30, et répare 30 tout de suite.', icon: 'shield' },
  { id: 'joint', n: 1, name: 'Joint neuf', desc: 'Dégâts reçus −12 %.', icon: 'shield' },
  { id: 'lunette', n: 1, name: 'Grande lunette', desc: 'Zones d’effet +15 %.', icon: 'lume' },
  { id: 'aimant', n: 1, name: 'Aimant de bureau', desc: 'Tu ramasses deux fois plus loin.', icon: 'magnet' },
  { id: 'graisse', n: 1, name: 'Graisse fine', desc: 'L’esquive revient 25 % plus vite.', icon: 'drop' },
  { id: 'kit', n: 1, name: 'Kit de réparation', desc: 'Après chaque combat, répare 8 % de ta solidité.', icon: 'heal' },
  { id: 'chainette', n: 1, name: 'Chaînette d’or', desc: 'Tu gagnes 40 % d’écrous en plus.', icon: 'jewel' },
  { id: 'carte', n: 1, name: 'Carte de fidélité', desc: 'Tout est 30 % moins cher au comptoir.', icon: 'glass' },
  { id: 'fusible', n: 1, name: 'Fusible', desc: 'Le premier choc de chaque combat est annulé.', icon: 'power' },
  { id: 'minute', n: 1, name: 'Première minute', desc: 'Dégâts +40 % pendant les 20 premières secondes d’un combat.', icon: 'gauge' },
  { id: 'phosphore', n: 2, name: 'Éclat de phosphore', desc: 'Ton esquive laisse une traînée de feu.', icon: 'lume' },
  { id: 'amortisseur', n: 2, name: 'Amortisseur', desc: 'Quand tu es touché, une explosion part de toi.', icon: 'shield' },
  { id: 'tictac', n: 2, name: 'Tic-tac', desc: 'Toutes les 30 machines arrêtées, une onde balaie autour de toi.', icon: 'escape' },
  { id: 'cran', n: 2, name: 'Dernier cran', desc: 'Dégâts +35 % sous la moitié de ta solidité.', icon: 'gauge' },
  { id: 'bracelet', n: 2, name: 'Bracelet tressé', desc: 'Toutes les 40 machines à la suite, répare 6.', icon: 'heal' },
  { id: 'taille', n: 2, name: 'Rubis taillé', desc: 'Les coups critiques font ×3 au lieu de ×2.', icon: 'jewel' },
  { id: 'barillet', n: 2, name: 'Barillet double', desc: 'Les pouvoirs reviennent 25 % plus vite.', icon: 'moon' },
  { id: 'rappel', n: 2, name: 'Ressort de rappel', desc: 'Après un pouvoir, cadence +60 % pendant 4 secondes.', icon: 'power' },
  { id: 'paratonnerre', n: 2, name: 'Paratonnerre de poche', desc: 'Toutes les 4 secondes, la foudre frappe la machine la plus solide près de toi.', icon: 'power' },
  { id: 'cloche', n: 2, name: 'Cloche d’alarme', desc: 'Une fois par combat, sous 35 % de solidité : tout le monde est sonné et les tirs s’effacent.', icon: 'moon' },
  { id: 'folle', n: 2, name: 'Trotteuse folle', desc: 'Toutes les 12 secondes, cadence triplée pendant 2 secondes.', icon: 'gauge' },
  { id: 'cible', n: 2, name: 'Cadran de tir', desc: 'Dégâts +25 % contre les dorés et les boss.', icon: 'fit' },
  { id: 'secours', n: 3, name: 'Remontoir de secours', desc: 'Un remontage de plus, tout de suite.', icon: 'spring' },
  { id: 'collection', n: 3, name: 'Vitrine de collection', desc: 'Dégâts +4 % pour chaque trouvaille que tu portes.', icon: 'glass' },
  { id: 'lourd', n: 3, name: 'Masse oscillante', desc: 'Dégâts +40 %, mais tu vas 10 % moins vite.', icon: 'moon' },
  { id: 'arret', n: 3, name: 'Montre arrêtée', desc: 'OVERWIND dure 1,5 seconde de plus, et la jauge part à moitié pleine.', icon: 'gauge' },
];
export const TR = Object.fromEntries(TROUV.map(t => [t.id, t]));
export const NIV = ['', 'Courante', 'Rare', 'Exceptionnelle'], NCOL = ['', '#9fc3d8', '#c79bff', '#ffcf52'];
// ce qui multiplie les dégâts, la cadence…
export function trDmg(s) { const L = s.rel; let k = 1; if (L.bleui) k *= 1.15; if (L.minute && s.clock < 20) k *= 1.4; if (L.cran && s.p.hp < s.p.max * 0.5) k *= 1.35; if (L.lourd) k *= 1.4; if (L.collection) k *= 1 + 0.04 * Object.keys(L).length; return k; }
export const trRate = s => (s.rel.pignon ? 1.12 : 1) * (s.me.rapT > 0 ? 1.6 : 1);
export const trSpd = s => (s.rel.contrepoids ? 1.1 : 1) * (s.rel.lourd ? 0.9 : 1);
// au moment où on la prend, sur la partie en cours ou entre deux combats
export function takeTrouv(s, id) { if (s.rel[id]) return; s.rel[id] = 1; const p = s.p; if (id === 'bronze') { p.max += 30; p.hp = Math.min(p.max, p.hp + 30); } if (id === 'secours') s.rewinds++; }
export function trKill(s) {
  const L = s.rel, c = s.me, p = c.p; c.trN = (c.trN || 0) + 1;
  if (L.tictac && c.trN % 30 === 0) s.onde(p.x, p.y, { w: undefined, n: 2, once: 1, rmax: 9 * s.area, spd: 25, dmg: 40 + s.hour * 13 });
  if (L.bracelet && s.streak % 40 === 0 && p.hp > 0) p.hp = Math.min(p.max, p.hp + 6);
}
export function trStep(s, dt) {
  const L = s.rel, c = s.me, p = c.p; if (s.over > 0) return; if (c.rapT > 0) c.rapT -= dt;
  if (L.phosphore && p.dashT > 0) { c.phT = (c.phT || 0) - dt; if (c.phT <= 0) { c.phT = 0.05; s.zone({ k: 'fire', x: p.x, y: p.y, r: 1.5 * s.area, t: 0, life: 2.2, dmg: 9 + s.hour * 3, tick: 0, w: 'trouv' }); } }
  if (L.paratonnerre && (c.paT = (c.paT ?? 2) - dt) <= 0) { let b = null; for (const e of s.near(p.x, p.y, 13)) if (e.type !== 'pile' && (!b || e.hp > b.hp)) b = e; if (b) { c.paT = 4; s.emit('bolt', { x: b.x, y: b.y }); s.hurt(b, 60 + s.hour * 24, { np: 1 }); } else c.paT = 0.3; }
  if (L.folle && (c.foT = (c.foT ?? 12) - dt) <= 0) { c.foT = 12; s.turboT = Math.max(s.turboT, 2); }
}
// avant un choc : vrai si le choc est annulé
export function trBlock(s) { if (!s.rel.fusible || s.me.fuse) return false; s.me.fuse = 1; s.p.inv = 0.9; s.emit('shield', { x: s.p.x, y: s.p.y }); return true; }
export function trHit(s) {
  const L = s.rel, p = s.p; if (p.hp <= 0) return;
  if (L.amortisseur) s.explode(p.x, p.y, 5, 60 + s.hour * 20, { c: '#ffb648', np: 1 });
  if (L.cloche && !s.me.clo && p.hp < p.max * 0.35) { s.me.clo = 1; s.emit('bell', { x: p.x, y: p.y }); s.ebul.length = 0; for (const e of s.near(p.x, p.y, 40)) if (!e.boss && e.type !== 'pile') e.stun = Math.max(e.stun || 0, 2.2); }
}

