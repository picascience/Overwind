// La montre de rêve : 6 emplacements × 6 familles. Les pièces se gagnent en jeu, puis se montent à l'établi.
const TAU = Math.PI * 2;
export const FAMS = {
  atelier: { name: 'Classique', color: '#cfe0ee' }, ciel: { name: 'Ciel', color: '#8fa8ff' }, feu: { name: 'Feu', color: '#ff6a2a' },
  mer: { name: 'Mer', color: '#2fd0ff' }, foudre: { name: 'Foudre', color: '#c46bff' }, or: { name: 'Or', color: '#ffc83a' },
};
export const FAM = Object.keys(FAMS);
// w : poids de trouvaille (plus petit = plus rare)
const RW = { atelier: 0, ciel: 10, feu: 10, mer: 10, foudre: 7, or: 4 };
export const SLOTS = {
  aiguilles: { name: 'Aiguilles', what: 'Ce que tu tires', p: {
    atelier: ['Bâtons', 'Deux traits rapides et précis.'], ciel: ['Étoiles filantes', 'Des étoiles qui cherchent leur cible toutes seules.'], feu: ['Sabres', 'De larges lames de feu qui traversent tout.'],
    mer: ['Harpons', 'Lents et lourds, ils embrochent toute une file.'], foudre: ['Éclairs', 'La foudre saute d’un ennemi à l’autre.'], or: ['La Grande Aiguille', 'Une aiguille géante tourne autour de toi et fauche tout, même les tirs.'] } },
  cadran: { name: 'Cadran', what: 'Ce que font tes touches', p: {
    atelier: ['Émail blanc', 'Dégâts +15 %.'], ciel: ['Nuit étoilée', 'Une touche sur dix fait tomber une étoile.'], feu: ['Lave', 'Une touche sur sept met le sol en feu.'],
    mer: ['Banquise', 'Une touche sur six fige l’ennemi.'], foudre: ['Orage', 'Une touche sur cinq électrise les voisins.'], or: ['Soleil', 'Coups critiques +15 %, et ils explosent.'] } },
  lunette: { name: 'Lunette', what: 'Ton pouvoir', p: {
    atelier: ['Lisse', 'Grand coup : une onde repousse tout.'], ciel: ['Constellation', 'Pluie d’étoiles sur les ennemis.'], feu: ['Zénith', 'Deux rayons brûlants balaient l’arène.'],
    mer: ['Plongée', 'Un tourbillon aspire tout, puis implose.'], foudre: ['Tempête', 'La foudre tombe sans arrêt pendant 5 secondes.'], or: ['Cannelée', 'Tu deviens géant pendant 4 secondes.'] } },
  boitier: { name: 'Boîtier', what: 'Ta carrure', p: {
    atelier: ['Rond', 'Solidité +20.'], ciel: ['Tonneau', 'Zones d’effet +18 %.'], feu: ['Carré', 'Quand on te touche, tu exploses.'],
    mer: ['Coussin', 'Dégâts reçus −18 %.'], foudre: ['Octogone', 'Coups critiques +12 %.'], or: ['Festonné', 'Dégâts +20 %.'] } },
  bracelet: { name: 'Bracelet', what: 'Ta façon de bouger', p: {
    atelier: ['Cuir', 'Vitesse +8 %.'], ciel: ['Maille étoilée', 'Tu laisses une traînée de lumière qui coupe.'], feu: ['Clouté', 'Ton esquive part dans une explosion.'],
    mer: ['Caoutchouc', 'Tu te répares tout seul, doucement.'], foudre: ['Tressé', 'Esquive prête 35 % plus vite.'], or: ['Lingots', 'Un bouclier arrête un coup toutes les 10 secondes.'] } },
  couronne: { name: 'Couronne', what: 'Ton grain de folie', p: {
    atelier: ['Simple', 'La tension monte 15 % plus vite.'], ciel: ['Jumelle', 'Deux petites lunes tirent avec toi.'], feu: ['Poussoir', 'Un tir sur quatre est triplé.'],
    mer: ['Vissée', 'Pouvoir prêt 25 % plus vite.'], foudre: ['Écho', 'Chaque tir se répète une fois, à moitié force.'], or: ['Royale', 'Tous les 40 mécanismes à la suite, cadence triplée.'] } },
};
export const SLOT = Object.keys(SLOTS);
export const FINISH = { acier: ['Acier', '#c3c8ce'], or: ['Or', '#e9b84c'], rose: ['Or rose', '#dd9a7c'], noir: ['Noir', '#24262c'], bronze: ['Bronze', '#9a6a3c'], bleu: ['Bleu nuit', '#27406e'] };
const FIN = Object.keys(FINISH);
export const BASE = { aiguilles: 'atelier', cadran: 'atelier', lunette: 'atelier', boitier: 'atelier', bracelet: 'atelier', couronne: 'atelier', metal: 'acier', nom: '' };
export const allParts = SLOT.flatMap(s => FAM.filter(f => f !== 'atelier').map(f => s + '.' + f));
export const partInfo = id => { const [s, f] = id.split('.'); return { slot: s, fam: f, name: SLOTS[s].p[f][0], desc: SLOTS[s].p[f][1], what: SLOTS[s].name, color: FAMS[f].color }; };
export const cleanName = n => String(n ?? '').replace(/[^\p{L}\p{N} '’.-]/gu, '').replace(/\s+/g, ' ').trim().slice(0, 14);
// remet n'importe quel objet reçu (sauvegarde, réseau) dans une forme sûre
export function cleanReve(c) { if (!c || typeof c !== 'object') return null; const o = {}; for (const s of SLOT) o[s] = FAM.includes(c[s]) ? c[s] : 'atelier'; o.metal = FIN.includes(c.metal) ? c.metal : 'acier'; o.nom = cleanName(c.nom); return o; }
export const reveKey = c => SLOT.map(s => FAM.indexOf(c[s])).join('') + FIN.indexOf(c.metal) + c.nom;
export const reveColor = c => FAMS[c.cadran].color;
export function harmony(c) { let best = null, n = 0; for (const f of FAM) { if (f === 'atelier') continue; const k = SLOT.filter(s => c[s] === f).length; if (k > n) { n = k; best = f; } } return { fam: best, n, lvl: n >= 6 ? 3 : n >= 4 ? 2 : n >= 2 ? 1 : 0 }; }
export const HARMO = [['2 pièces de la même famille', 'Dégâts +10 %'], ['4 pièces', 'Dégâts +20 %, et ton pouvoir part deux fois'], ['Les 6 pièces', 'Dégâts +30 %, et ta montre envoie une onde toutes les 4 secondes']];
export function reveStats(c) {
  const h = harmony(c), is = (s, f) => c[s] === f;
  return { h: h.lvl, fam: h.fam, color: reveColor(c), dmg: (is('cadran', 'atelier') ? 1.15 : 1) * (is('boitier', 'or') ? 1.2 : 1) * [1, 1.1, 1.2, 1.3][h.lvl], hp: is('boitier', 'atelier') ? 20 : 0, area: is('boitier', 'ciel') ? 1.18 : 1, rip: is('boitier', 'feu'), res: is('boitier', 'mer') ? 0.82 : 1, crit: (is('boitier', 'foudre') ? 0.12 : 0) + (is('cadran', 'or') ? 0.15 : 0),
    spd: is('bracelet', 'atelier') ? 1.08 : 1, dash: is('bracelet', 'foudre') ? 0.65 : 1, ten: is('couronne', 'atelier') ? 1.15 : 1, scd: is('couronne', 'mer') ? 0.75 : 1 };
}
// tirage d'une pièce encore inconnue du joueur
export function drawPart(miss, r) { if (!miss?.length) return null; let s = 0; for (const id of miss) s += RW[id.split('.')[1]]; let q = r() * s; for (const id of miss) { q -= RW[id.split('.')[1]]; if (q <= 0) return id; } return miss[miss.length - 1]; }

// ------------------------------------------------------------ en jeu
export function fireReve(s, slot, a, act, echo) {
  const p = s.p, L = slot.lvl, me = s.me, c = me.reve, w = 'reve', ox = p.x + Math.cos(a) * 0.9, oy = p.y + Math.sin(a) * 0.9; if (!echo) slot.n++;
  const tri = c.couronne === 'feu' && !echo && slot.n % 4 === 0, n = (L >= 3 ? 1 : 0) + (L >= 6 ? 1 : 0) + (tri ? 2 : 0), dm = (L >= 2 ? 1.25 : 1) * (L >= 6 ? 1.3 : 1) * (1 + 0.06 * L) * (echo ? 0.5 : 1), cad = L >= 5 ? 0.77 : 1;
  const fan = (k, sp, f) => { for (let i = 0; i < k; i++) f(a + (i - (k - 1) / 2) * sp, i); };
  if (c.couronne === 'foudre' && !echo && c.aiguilles !== 'or') (me.echo ||= []).push({ t: 0.16, slot, a, act });
  if (c.aiguilles !== 'or') s.emit('fire', { w, x: ox, y: oy, a, act, tri });
  switch (c.aiguilles) {
    case 'ciel': fan(2 + n, 0.55, b => s.shot('seek', ox, oy, b, 19, { dmg: 13 * dm, life: 1.25, r: 0.4, w, push: 2 })); return 0.4 * cad;
    case 'feu': fan(1 + (tri ? 2 : 0), 0.7, b => s.shot('slash', ox, oy, b, 21, { dmg: 25 * dm, life: 0.6, r: 0.9, rmax: (1.9 + 0.35 * n) * s.area, pierce: 99, push: 9, w })); return 0.58 * cad;
    case 'mer': fan(1 + n, 0.22, b => s.shot('harpon', ox, oy, b, 31, { dmg: 40 * dm, life: 0.75, r: 0.5, pierce: 5, push: 5, w })); return 0.74 * cad;
    case 'foudre': { let x = p.x, y = p.y; const seen = []; for (let i = 0; i < 4 + n * 2; i++) { const e = s.nearest(x, y, i ? 7 : 13, q => !seen.includes(q)); if (!e) break; seen.push(e); s.line(x, y, e.x, e.y, 0.3, '#d9a0ff', 0.14, 1); x = e.x; y = e.y; const wet = e.wet > 0; s.hurt(e, 11.5 * dm, { w, push: 1, pa: a }); if (wet) s.zap(e, 10); } return 0.33 * cad; }
    case 'or': { let z = s.zones.find(q => q.k === 'aig' && q.q === me.i); if (!z) { z = s.zone({ k: 'aig', x: p.x, y: p.y, r: 1, a, t: 0, life: 1, tick: 0, n: 1 }); s.emit('fire', { w, x: ox, y: oy, a, act }); } z.life = 1; z.n = L >= 6 ? 3 : L >= 3 || tri ? 2 : 1; z.len = (6.6 + 0.35 * L) * s.area * (act ? 1 : 0.7); z.dmg = 46 * dm; z.spin = 5.2 / cad * (s.turboT > 0 ? 1.8 : 1) * (c.couronne === 'foudre' ? 1.35 : 1); return 0.4; }
    default: fan(2 + n, 0.11, b => s.shot('trait', ox, oy, b + s.r(-0.02, 0.02), 36, { dmg: 11 * dm, life: 0.6, r: 0.36, pierce: 1, push: 2, w })); return 0.27 * cad;
  }
}
export function specialReve(s, slot, a, again) {
  const p = s.p, me = s.me, k = (1 + (slot.lvl - 1) * 0.22) * me.rs.dmg, A = s.area, w = 'reve', c = me.rs.color;
  if (me.rs.h >= 2 && !again) me.again = { t: 0.9, slot, a };
  switch (me.reve.lunette) {
    case 'ciel': { const T = s.near(p.x, p.y, 19); for (let i = 0; i < 15; i++) { const e = T.length ? T[s.r(T.length) | 0] : null, b = s.r(TAU), d = s.r(3, 12); s.zone({ k: 'fall', x: e ? e.x + s.r(-1, 1) : p.x + Math.cos(b) * d, y: e ? e.y + s.r(-1, 1) : p.y + Math.sin(b) * d, r: 1, t: 0, life: 0.45 + i * 0.08, tick: 0, dmg: 42 * k, w, lone: 1 }); } break; }
    case 'feu': s.zone({ k: 'sun', x: p.x, y: p.y, r: 1, a, t: 0, life: 2.8, tick: 0, spin: 3.8, dmg: 6.6 * k, w, c: '#ffb070' }); break;
    case 'mer': { const t = s.nearest(p.x, p.y, 14), d = t ? Math.min(9, Math.hypot(t.x - p.x, t.y - p.y)) : 6; s.zone({ k: 'well', x: p.x + Math.cos(a) * d, y: p.y + Math.sin(a) * d, r: 7 * A, t: 0, life: 3, tick: 0, dmg: 6 * k, w }); break; }
    case 'foudre': s.zone({ k: 'storm', x: p.x, y: p.y, r: 13 * A, t: 0, life: 5, tick: 0, dmg: 38 * k, w }); break;
    case 'or': s.bigT = Math.max(s.bigT, 4); s.emit('gotbonus', { v: 'geant', x: p.x, y: p.y, self: 1 }); break;
    default: s.emit('nova', { x: p.x, y: p.y, r: 11 * A, c }); for (const e of s.near(p.x, p.y, 11 * A)) { s.hurt(e, 58 * k, { w, np: 1, push: 26, pa: Math.atan2(e.y - p.y, e.x - p.x) }); if (!e.boss) e.stun = 1; }
  }
}
// effet du cadran, déclenché par les touches
export function hitReve(s, e, dmg, crit) {
  const me = s.me, c = me.reve.cadran, L = s.slot('reve')?.lvl || 1, o = { w: 'reve', np: 1 }; if (me.busy) return; const h = me.hc = (me.hc || 0) + 1, ev = n => h % Math.max(1, Math.round(n * (L >= 4 ? 0.5 : 1))) === 0; me.busy = 1;
  if (c === 'ciel') { if (ev(10)) s.zone({ k: 'fall', x: e.x, y: e.y, r: 1, t: 0, life: 0.4, tick: 0, dmg: 34 + s.hour * 3, w: 'reve', lone: 1 }); }
  else if (c === 'feu') { if (ev(7) && s.zones.length < 90) s.zone({ k: 'fire', x: e.x, y: e.y, r: 1.7 * s.area, t: 0, life: 2, dmg: 9 + s.hour * 1.2, tick: 0, w: 'reve' }); }
  else if (c === 'mer') { if (ev(6)) s.freeze(e, 1.7); }
  else if (c === 'foudre') { if (ev(5)) { let n = 0; for (const q of s.near(e.x, e.y, 5.5)) { if (q === e || n > 3) continue; n++; s.line(e.x, e.y, q.x, q.y, 0.24, '#d9a0ff', 0.15, 1); s.hurt(q, 15 + s.hour * 1.5, o); } if (n) s.emit('zap', { x: e.x, y: e.y }); } }
  else if (c === 'or' && crit) { if (!(me.orT > s.time)) { me.orT = s.time + 0.12; s.explode(e.x, e.y, 2.4, 20 + s.hour * 3, { w: 'reve', c: '#ffc83a', mini: 1, np: 1 }); } }
  me.busy = 0;
}
// ce qui vit en continu : bracelet, couronne, harmonie
export function stepReve(s, dt, frozen) {
  const me = s.me, p = s.p, c = me.reve, R = me.rs, sl = s.slot('reve'); if (!sl) return; const L = sl.lvl;
  if (me.echo?.length) { for (const e of me.echo) e.t -= dt; while (me.echo.length && me.echo[0].t <= 0) { const e = me.echo.shift(); fireReve(s, e.slot, e.a, e.act, true); } }
  if (me.again && (me.again.t -= dt) <= 0) { const g = me.again; me.again = null; s.emit('special', { id: 'reve', x: p.x, y: p.y }); specialReve(s, g.slot, g.a, true); }
  if (frozen) return; me.shT = Math.max(0, (me.shT || 0) - dt);
  if (c.bracelet === 'mer') p.hp = Math.min(p.max, p.hp + 0.7 * dt);
  if (c.bracelet === 'ciel' && Math.hypot(p.vx, p.vy) > 3) { me.trl = (me.trl || 0) - dt; if (me.trl <= 0) { me.trl = 0.13; s.zone({ k: 'trait', x: p.x, y: p.y, r: 1.1, t: 0, life: 1.5, tick: 0.1, dmg: 8 + 2 * L, w: 'reve' }); } }
  if (c.couronne === 'ciel') { me.sat = (me.sat || 0) - dt * s.rate; if (me.sat <= 0) { me.sat = 0.42; for (const k of [0, 1]) { const a = s.time * 2.4 + k * Math.PI, x = p.x + Math.cos(a) * 2.6, y = p.y + Math.sin(a) * 2.6, e = s.nearest(x, y, 13); if (e) s.shot('coin', x, y, Math.atan2(e.y - y, e.x - x), 25, { dmg: 7 + 1.6 * L, life: 0.6, r: 0.3, w: 'reve', push: 1 }); } } }
  if (R.h >= 3) { me.pul = (me.pul ?? 4) - dt; if (me.pul <= 0) { me.pul = 4; s.emit('nova', { x: p.x, y: p.y, r: 7.5 * s.area, c: R.color, soft: 1 }); for (const e of s.near(p.x, p.y, 7.5 * s.area)) s.hurt(e, 30 + s.hour * 5, { w: 'reve', np: 1, push: 9, pa: Math.atan2(e.y - p.y, e.x - p.x) }); } }
}
