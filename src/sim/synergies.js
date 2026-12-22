// Synergies : deux montres portées ensemble se répondent. Chaque paire a son effet (153 avec les 18 montres),
// 20 duos ont un effet signature, et 6 trios forment une Grande complication.
import { WATCHES, W } from './data.js';
const TAU = Math.PI * 2;
// nom, genre, adjectif masculin, féminin, et ce que fait la montre quand sa partenaire touche
const G = {
  emeraude: ['Gel', 'm', 'figé', 'figée', 'fige sa cible'], tourbillon: ['Engrenage', 'm', 'tournoyant', 'tournoyante', 'lâche des rouages'], detonante: ['Charge', 'f', 'explosif', 'explosive', 'pose une charge'],
  detective: ['Sommeil', 'm', 'hypnotique', 'hypnotique', 'endort sa cible'], retrograde: ['Recul', 'm', 'renversant', 'renversante', 'souffle tout autour'], etoilee: ['Étoile', 'f', 'étoilé', 'étoilée', 'accroche des étoiles'],
  vibrante: ['Sonnerie', 'f', 'sonnant', 'sonnante', 'fait sonner une alarme'], jouvence: ['Miniature', 'f', 'minuscule', 'minuscule', 'rapetisse sa cible'], patine: ['Rouille', 'f', 'rouillé', 'rouillée', 'fait tout rouiller'],
  medaillee: ['Tourelle', 'f', 'médaillé', 'médaillée', 'déploie une tourelle'], solaire: ['Rayon', 'm', 'brûlant', 'brûlante', 'allume une croix de lumière'], abyssale: ['Vortex', 'm', 'abyssal', 'abyssale', 'ouvre un vortex'],
  agent: ['Scan', 'm', 'secret', 'secrète', 'scanne tout le groupe'], metamorphe: ['Éclair', 'm', 'électrique', 'électrique', 'lance un éclair qui saute'], chrono: ['Sprint', 'm', 'supersonique', 'supersonique', 'emballe ta cadence'],
  gousset: ['Chaîne', 'f', 'tranchant', 'tranchante', 'fait claquer sa chaîne'], connectee: ['Notification', 'f', 'connecté', 'connectée', 'envoie des notifications'], envers: ['Onde', 'f', 'inversé', 'inversée', 'lâche une onde de choc'], reve: ['Rêve', 'm', 'rêvé', 'rêvée', 'fait éclater son métal'],
};
const ORD = Object.fromEntries([...WATCHES.map(w => w.id), 'reve'].map((id, i) => [id, i]));
export const pairKey = (a, b) => ORD[a] < ORD[b] ? a + '+' + b : b + '+' + a;

// l'essence d'une montre, déclenchée sur e. k : puissance
const near = (s, e, r, n = 99) => s.near(e.x, e.y, r).filter(q => q.type !== 'pile').slice(0, n);
const chain = (s, e, n, dmg, c = '#c8ff7a') => { let x = e.x, y = e.y; const seen = [e]; s.hurt(e, dmg, { w: 'metamorphe', np: 1 }); for (let i = 0; i < n; i++) { const q = s.nearest(x, y, 8, z => !seen.includes(z)); if (!q) break; seen.push(q); s.line(x, y, q.x, q.y, 0.4, c, 0.22, 1); x = q.x; y = q.y; s.hurt(q, dmg, { w: 'metamorphe', np: 1 }); } s.emit('zap', { x: e.x, y: e.y }); };
const well = (s, x, y, r, life, k) => { if (s.zones.filter(z => z.k === 'well').length < 5) s.zone({ k: 'well', x, y, r: r * s.area, t: 0, life, tick: 0, dmg: 3.4 * k }); };
const star = (s, e, n, k, r = 4) => { for (let i = 0; i < n; i++) s.zone({ k: 'fall', x: e.x + (i ? s.r(-r, r) : 0), y: e.y + (i ? s.r(-r, r) : 0), r: 1, t: 0, life: 0.28 + i * 0.1, tick: 0, dmg: 20 * k }); };
const discs = (s, e, n, k) => { const o = s.r(TAU); for (let i = 0; i < n; i++) s.shot('disc', e.x, e.y, o + i / n * TAU, 21, { dmg: 12 * k, life: 1, r: 0.6, bounce: 3, w: 'tourbillon', skip: e.id }); };
const notif = (s, n, k) => { const p = s.p; for (let i = 0; i < n; i++) s.shot('notif', p.x, p.y, i / n * TAU, 19, { dmg: 13 * k, life: 1.4, r: 0.45, push: 2, w: 'connectee' }); };
const chaine = (s, k, full) => { const p = s.p, dur = full ? 0.6 : 0.38; s.zone({ k: 'chaine', x: p.x, y: p.y, r: 1.2, a: s.r(TAU), t: 0, life: dur, dir: 1, big: true, spin: TAU / dur, n: full ? 2 : 1, len: 5.6 * s.area, dmg: 17 * k, push: 10, seen: [] }); };
const bomb = (s, e, t, dmg, r) => { e.bombs.push({ q: s.me.i, t, n: 9, dmg, r }); e.bombs.sort((x, y) => x.t - y.t); s.emit('stick', { x: e.x, y: e.y }); };
const cross = (s, e, n, k, len = 11) => { const o = s.time * 1.7; for (let i = 0; i < n; i++) s.beam(e.x, e.y, o + i / n * TAU, len, 0.8, 13 * k, 'solaire', '#ffe9a0', 0.28, 3); s.hurt(e, 13 * k, { w: 'solaire', np: 1 }); };
const ESS = {
  emeraude: (s, e, k) => { for (const q of near(s, e, 2.2, 4)) { s.hurt(q, 9 * k, { w: 'emeraude', np: 1 }); s.freeze(q, 1.5); } },
  tourbillon: (s, e, k) => discs(s, e, 4, k), detonante: (s, e, k) => bomb(s, e, 0.6, 27 * k, 3),
  detective: (s, e, k) => { s.line(s.p.x, s.p.y, e.x, e.y, 0.14, '#cfe2ff', 0.22); s.hurt(e, 20 * k, { w: 'detective', np: 1 }); s.putSleep(e, 2); },
  retrograde: (s, e, k) => { s.emit('nova', { x: e.x, y: e.y, r: 4, c: '#5fe3ff' }); for (const q of near(s, e, 4)) s.hurt(q, 15 * k, { w: 'retrograde', push: 20, pa: Math.atan2(q.y - s.p.y, q.x - s.p.x) }); },
  etoilee: (s, e, k) => star(s, e, 3, k), vibrante: (s, e, k) => s.ringWave(e.x, e.y, { dmg: 19 * k, rmax: 5.5 * s.area, push: 8, big: true, stun: 0.5 }),
  jouvence: (s, e, k) => { s.emit('orb', { x: e.x, y: e.y, r: 2.4 }); for (const q of near(s, e, 2.4, 4)) { s.hurt(q, 10 * k, { w: 'jouvence', np: 1 }); if (!q.elite) s.shrink(q, 5); } },
  patine: (s, e, k) => { s.emit('rustnova', { x: e.x, y: e.y, r: 4 }); for (const q of near(s, e, 4)) { s.rust(q, 2.5); s.hurt(q, 8 * k, { w: 'patine', np: 1 }); } },
  medaillee: (s, e) => { if (s.zones.filter(z => z.k === 'turret' && z.q === s.me.i).length < 10) s.addTurret(s.p.x + s.r(-3, 3), s.p.y + s.r(-3, 3), true); },
  solaire: (s, e, k) => cross(s, e, 4, k), abyssale: (s, e, k) => well(s, e.x, e.y, 3.8, 1, k),
  agent: (s, e, k) => { for (const q of near(s, e, 5, 7)) { q.mark = 3; s.line(s.p.x, s.p.y, q.x, q.y, 0.14, '#b9a4ff', 0.2); s.hurt(q, 10 * k, { w: 'agent', np: 1 }); } },
  metamorphe: (s, e, k) => chain(s, e, 4, 15 * k), chrono: s => { s.turboT = Math.max(s.turboT, 0.75); s.me.run += 2; },
  gousset: (s, e, k) => chaine(s, k), connectee: (s, e, k) => notif(s, 4, k), envers: (s, e, k) => s.onde(e.x, e.y, { dmg: 16 * k, rmax: 5.2 * s.area }),
  reve: (s, e, k) => s.explode(e.x, e.y, 3, 26 * k, { w: 'reve', c: s.me.rs?.color || '#cfe0ee', np: 1 }),
};
// ---------------------------------------------------------------- duos signature
const D = (a, b, name, desc, f) => [pairKey(a, b), { name, desc, f }];
export const SIG = Object.fromEntries([
  D('emeraude', 'solaire', 'Aurore polaire', 'La cible gèle, et la lumière la traverse en six rayons.', (s, e, k) => { s.freeze(e, 2); cross(s, e, 6, k * 1.15, 15); }),
  D('emeraude', 'detonante', 'Grêle', 'Le groupe gèle, puis vole en éclats.', (s, e, k) => { for (const q of near(s, e, 3.6, 8)) s.freeze(q, 2); bomb(s, e, 0.42, 34 * k, 4); }),
  D('emeraude', 'etoilee', 'Nuit d’hiver', 'Une pluie d’étoiles tombe sur des machines gelées.', (s, e, k) => { for (const q of near(s, e, 4, 8)) s.freeze(q, 1.8); star(s, e, 6, k * 0.95); }),
  D('tourbillon', 'metamorphe', 'Dynamo', 'Les rouages chargent un arc électrique qui traverse tout le groupe.', (s, e, k) => { chain(s, e, 9, 17 * k); discs(s, e, 3, k); }),
  D('abyssale', 'detonante', 'Torpille', 'Un vortex rassemble tout le monde, la charge fait le reste.', (s, e, k) => { well(s, e.x, e.y, 5.4, 0.95, k * 1.2); bomb(s, e, 0.75, 36 * k, 3.8); }),
  D('etoilee', 'vibrante', 'Nuit du carillon', 'Les étoiles tombent, puis la sonnerie les fait éclater.', (s, e, k) => { star(s, e, 5, k * 0.9, 5); s.ringWave(e.x, e.y, { dmg: 14 * k, rmax: 8 * s.area, push: 9, big: true, delay: 0.85 }); }),
  D('jouvence', 'gousset', 'Yo-yo', 'Tout rapetisse autour de toi, et la chaîne balaie les miniatures.', (s, e, k) => { for (const q of near(s, s.p, 6, 9)) if (!q.elite) s.shrink(q, 4); chaine(s, k * 1.2, true); }),
  D('patine', 'tourbillon', 'Casse automobile', 'Tout rouille, et huit rouages finissent le travail.', (s, e, k) => { for (const q of near(s, e, 4.5)) s.rust(q, 3); discs(s, e, 8, k * 0.85); }),
  D('detective', 'vibrante', 'Réveille-matin', 'Tout le monde s’endort, puis l’alarme sonne.', (s, e, k) => { for (const q of near(s, e, 4.5, 8)) s.putSleep(q, 2.4); s.ringWave(e.x, e.y, { dmg: 17 * k, rmax: 6.5 * s.area, push: 10, big: true, delay: 0.6 }); }),
  D('agent', 'medaillee', 'Escouade', 'Trois tourelles arrivent, et les cibles sont déjà scannées.', (s, e, k) => { ESS.agent(s, e, k * 1.3); for (let i = 0; i < 3; i++) ESS.medaillee(s, e, k); }),
  D('chrono', 'connectee', 'Temps réel', 'Neuf notifications partent d’un coup et ta cadence s’emballe.', (s, e, k) => { notif(s, 9, k); ESS.chrono(s); }),
  D('retrograde', 'envers', 'Ressac', 'Trois vagues partent et reviennent.', (s, e, k) => { ESS.retrograde(s, e, k); for (let i = 0; i < 3; i++) s.onde(s.p.x, s.p.y, { dmg: 12 * k, rmax: 9 * s.area, spd: 25, delay: i * 0.18 }); }),
  D('etoilee', 'solaire', 'Supernova', 'Une étoile meurt sur la cible. Une grosse.', (s, e, k) => { s.explode(e.x, e.y, 5.4, 40 * k, { w: 'solaire', c: '#ffe27a', np: 1 }); star(s, e, 4, k * 0.8, 6); }),
  D('abyssale', 'metamorphe', 'Orage en mer', 'L’eau attire tout le monde, la foudre suit.', (s, e, k) => { for (const q of near(s, e, 6)) q.wet = 4; well(s, e.x, e.y, 4.6, 0.9, k); chain(s, e, 8, 18 * k, '#8fd0ff'); }),
  D('gousset', 'tourbillon', 'Le grand moulin', 'Deux chaînes et six rouages tournent autour de toi.', (s, e, k) => { chaine(s, k * 1.35, true); discs(s, s.p, 6, k * 0.8); }),
  D('agent', 'detective', 'Filature', 'Six suspects repérés, six fléchettes.', (s, e, k) => { for (const q of near(s, e, 9, 6)) { q.mark = 3; ESS.detective(s, q, k * 0.75); } }),
  D('detonante', 'patine', 'Poudrière', 'La rouille s’enflamme : tout le groupe saute.', (s, e, k) => { for (const q of near(s, e, 4, 6)) s.rust(q, 3); for (const q of near(s, e, 3.6, 3)) bomb(s, q, 0.4 + s.r(0.25), 23 * k, 2.8); }),
  D('chrono', 'solaire', 'Canicule', 'Le sol prend feu tout autour de ta cible.', (s, e, k) => { ESS.chrono(s); for (let i = 0; i < 7; i++) { const a = i / 7 * TAU, d = i ? 2.4 : 0; s.zone({ k: 'fire', x: e.x + Math.cos(a) * d, y: e.y + Math.sin(a) * d, r: 1.6, t: 0, life: 2, dmg: 7 * k, tick: 0, w: 'solaire' }); } }),
  D('abyssale', 'jouvence', 'Siphon', 'Tout rapetisse et part dans le siphon.', (s, e, k) => { for (const q of near(s, e, 4.4, 9)) if (!q.elite) s.shrink(q, 5); well(s, e.x, e.y, 5.2, 1.3, k * 1.2); }),
  D('connectee', 'envers', 'Bug de l’an 2000', 'Toutes les horloges se trompent de siècle : le groupe plante, puis explose.', (s, e, k) => { for (const q of near(s, e, 6, 10)) { if (!q.boss) q.stun = Math.max(q.stun || 0, 1.2); } for (const q of near(s, e, 6, 4)) bomb(s, q, 0.9 + s.r(0.2), 19 * k, 2.6); }),
]);
// ---------------------------------------------------------------- trios
export const TRIOS = [
  { id: 'poignet', w: ['emeraude', 'etoilee', 'vibrante'], name: 'Les trois du poignet', desc: 'Tout gèle, le ciel tombe, et l’alarme réveille tout le monde.', c: ['#35e08a', '#b9c8ff', '#e05bff'], f: (s, k) => { const p = s.p; s.emit('nova', { x: p.x, y: p.y, r: 11, c: '#7dffc0' }); for (const q of near(s, p, 11)) s.freeze(q, 2); star(s, p, 12, k, 10); s.ringWave(p.x, p.y, { dmg: 26 * k, rmax: 16, spd: 22, push: 12, big: 1, delay: 1.3, follow: 1 }); } },
  { id: 'casse', w: ['tourbillon', 'detonante', 'patine'], name: 'Démolition contrôlée', desc: 'Tout rouille, tout explose, et les pièces volent.', c: ['#ffb648', '#ff5a3c', '#4fd1a5'], f: (s, k) => { const p = s.p; s.emit('nova', { x: p.x, y: p.y, r: 12, c: '#4fd1a5' }); for (const q of near(s, p, 12)) s.rust(q, 4); near(s, p, 12, 7).forEach((q, i) => bomb(s, q, 0.5 + i * 0.09, 32 * k, 3.4)); discs(s, p, 12, k); } },
  { id: 'jus', w: ['abyssale', 'metamorphe', 'connectee'], name: 'Court-jus général', desc: 'De l’eau, du courant, et trop d’appareils branchés.', c: ['#3d8bff', '#a6ff3d', '#ff3f7a'], f: (s, k) => { const p = s.p, T = near(s, p, 13, 16); for (const q of T) q.wet = 5; const t = s.nearest(p.x, p.y, 13); if (t) { well(s, t.x, t.y, 7, 1.6, k * 1.5); chain(s, t, 13, 26 * k); } notif(s, 10, k * 1.2); } },
  { id: 'ete', w: ['solaire', 'chrono', 'medaillee'], name: 'Finale olympique', desc: 'Quatre tourelles, deux soleils et ta cadence à fond.', c: ['#ffe27a', '#eaff3a', '#ffd75e'], f: (s, k) => { const p = s.p; for (let i = 0; i < 4; i++) { const a = i / 4 * TAU; s.addTurret(p.x + Math.cos(a) * 3.4, p.y + Math.sin(a) * 3.4, true); } s.zone({ k: 'sun', x: p.x, y: p.y, r: 1, a: p.a, t: 0, life: 1.7, tick: 0, spin: 3.8, dmg: 4.6 * k }); s.turboT = Math.max(s.turboT, 2.4); } },
  { id: 'filet', w: ['detective', 'agent', 'jouvence'], name: 'Affaire minuscule', desc: 'Tous repérés, tous endormis, tous minuscules.', c: ['#7fb4ff', '#a58bff', '#ff8fd0'], f: (s, k) => { const p = s.p; for (const q of near(s, p, 13, 14)) { q.mark = 4; s.line(p.x, p.y, q.x, q.y, 0.18, '#b9a4ff', 0.3); s.hurt(q, 34 * k, { w: 'agent', np: 1 }); if (q.dead) continue; if (q.elite || q.boss) s.putSleep(q, 2.5); else s.shrink(q, 6); } } },
  { id: 'retour', w: ['retrograde', 'gousset', 'envers'], name: 'Le grand retour', desc: 'Tout ce qui part revient, en plus fort.', c: ['#5fe3ff', '#e8a56a', '#7f55ff'], f: (s, k) => { const p = s.p; for (let i = 0; i < 4; i++) s.onde(p.x, p.y, { dmg: 17 * k, rmax: 13 * s.area, spd: 29, delay: i * 0.2, clear: 1, boom: i === 3 }); chaine(s, k * 1.8, true); } },
];
export const TRIO = Object.fromEntries(TRIOS.map(t => [t.id, t]));
// tout ce qu'on peut dire d'une paire
export function duo(a, b) {
  const k = pairKey(a, b), [x, y] = k.split('+'), s = SIG[k], g = G[x], q = G[y];
  return { k, a: x, b: y, sig: !!s, name: s ? s.name : `${g[0]} ${g[1] === 'm' ? q[2] : q[3]}`, desc: s ? s.desc : `Quand l’une touche, l’autre répond : ${W[x].name} ${g[4]}, ${W[y].name} ${q[4]}.` };
}
const cache = new Map(); export const duoOf = k => { let d = cache.get(k); if (!d) { const [a, b] = k.split('+'); if (!G[a] || !G[b]) return null; cache.set(k, d = duo(a, b)); } return d; };
export const ALL = WATCHES.flatMap((w, i) => WATCHES.slice(i + 1).map(q => pairKey(w.id, q.id)));
export function active(slots) { const L = []; for (let i = 0; i < slots.length; i++) for (let j = i + 1; j < slots.length; j++) if (slots[i].id !== slots[j].id) L.push(pairKey(slots[i].id, slots[j].id)); return L; }
export const trioOf = slots => TRIOS.find(t => t.w.every(id => slots.some(s => s.id === id))) || null;
// avec 1 à 4 montres sur 18 : tout ce qu'on peut porter
export const COMBIN = 153 + 816 + 3060;

// ---------------------------------------------------------------- en jeu
const pow = (s, l) => (1 + (l - 1) * 0.24) * (1 + s.hour * 0.13);
export function synStep(s, dt) {
  const c = s.me, sig = c.slots.map(q => q.id).join(); if (c.syS !== sig) { const o = c.sy || []; c.syS = sig; c.sy = active(c.slots).map((k, i) => o.find(q => q.k === k) || { k, a: k.split('+')[0], b: k.split('+')[1], cd: 0.8 + i * 0.5, n: 0 }); const t = trioOf(c.slots); if (t?.id !== c.tri) { c.tri = t?.id; c.trT = 3; } }
  c.syG = Math.max(0, (c.syG || 0) - dt); for (const q of c.sy) q.cd -= dt;
  if (c.tri && s.over <= 0 && !(c.trT > 0 && (c.trT -= dt) > 0) && s.nearest(c.p.x, c.p.y, 11)) { c.trT = s.duel ? 15 : 11; const t = TRIO[c.tri], l = Math.min(...t.w.map(id => s.slot(id)?.lvl || 1)); s.emit('trio', { id: t.id, x: c.p.x, y: c.p.y }); s.synL = 1; t.f(s, pow(s, l)); s.synL = 0; }
}
export function synHit(s, e, w) {
  const c = s.me; if (s.synL || !c.sy || c.syG > 0 || e.type === 'pile' || e.host || s.over > 0 || s.ghost) return;
  let q = null; for (const z of c.sy) if (z.cd <= 0 && (z.a === w || z.b === w)) { q = z; break; } if (!q) return;
  const A = s.slot(q.a), B = s.slot(q.b); if (!A || !B) return; const k = pow(s, Math.min(A.lvl, B.lvl, 5)), S = SIG[q.k];
  q.cd = (S ? 4.4 : 3.3) * Math.pow(0.93, s.perk('complic')) * (s.duel ? 1.5 : 1); c.syG = 0.22; c.syN = (c.syN || 0) + 1; q.n++;
  s.emit('syn', { k: q.k, x: e.x, y: e.y, s: S ? 1 : 0 }); s.synL = 1; if (S) S.f(s, e, k); else ESS[q.a === w ? q.b : q.a](s, e, k); s.synL = 0;
}
