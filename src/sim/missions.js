// L'aventure : 30 missions, et ce qu'il faut faire dans chacune.
import { ARENA_R } from './data.js';
const TAU = Math.PI * 2;
// kit : montres prêtées pour la mission (la tienne vient en premier). lv : cartes à choisir au départ. ch : défi de la troisième étoile.
const M = (w, i, o) => ({ id: w + i, w, i, lv: 1, kit: [], ...o });
export const MISSIONS = [
  M('cadran', 1, { name: 'Premier tic-tac', kind: 'casse', n: 60, h: 2, lv: 0, kit: ['tourbillon2'], ch: ['time', 50], txt: 'Mets 60 machines en pièces.' }),
  M('cadran', 2, { name: 'Sur les rails', kind: 'course', n: 9, t: 20, add: 2.6, h: 2, lv: 1, ch: ['left', 14], txt: 'Attrape 9 rouages d’or avant la fin du chrono. Esquive sur un rail pour foncer.' }),
  M('cadran', 3, { name: 'Remonte la machine', kind: 'zones', n: 4, h: 3, lv: 2, kit: ['tourbillon2'], ch: ['time', 48], txt: 'Reste dans les 4 cercles pour les remonter.' }),
  M('cadran', 4, { name: 'Jour de paye', kind: 'elite', n: 5, h: 4, lv: 3, kit: ['detonante2'], ch: ['streak', 80], txt: 'Arrête 5 mécanismes dorés.' }),
  M('cadran', 5, { name: 'Le Grand Rouage', kind: 'boss', boss: 'b3', bhp: 2.6, h: 4, lv: 4, kit: ['detective3'], ch: ['time', 75], txt: 'Arrête le Grand Rouage.' }),
  M('abysse', 1, { name: 'Première plongée', kind: 'tenir', t: 75, h: 4, lv: 3, kit: ['abyssale3'], ch: ['streak', 120], txt: 'Tiens 75 secondes dans le courant.' }),
  M('abysse', 2, { name: 'Le trésor du fond', kind: 'course', n: 11, t: 20, add: 2.4, h: 4, lv: 3, kit: ['chrono3'], ch: ['left', 13], txt: 'Ramasse 11 rouages d’or, le courant peut t’aider.' }),
  M('abysse', 3, { name: 'La cloche de plongée', kind: 'garde', t: 80, h: 5, lv: 4, kit: ['medaillee3'], ch: ['core', 70], txt: 'Protège le mouvement pendant 80 secondes.' }),
  M('abysse', 4, { name: 'Pression maximale', kind: 'casse', n: 200, h: 6, lv: 5, kit: ['retrograde3', 'abyssale2'], ch: ['time', 80], txt: 'Mets 200 machines en pièces.' }),
  M('abysse', 5, { name: 'La Grande Chaîne', kind: 'boss', boss: 'bc', bhp: 2, h: 6, lv: 5, kit: ['solaire4', 'tourbillon3'], ch: ['time', 85], txt: 'Brise la Grande Chaîne.' }),
  M('forge', 1, { name: 'Coup de chaud', kind: 'casse', n: 160, h: 6, lv: 5, kit: ['detonante3'], ch: ['time', 75], txt: 'Mets 160 machines en pièces. Attire-les sous les marteaux.' }),
  M('forge', 2, { name: 'Les soufflets', kind: 'zones', n: 5, h: 6, lv: 5, kit: ['patine3', 'tourbillon3'], ch: ['time', 65], txt: 'Remonte 5 soufflets sans fondre.' }),
  M('forge', 3, { name: 'L’or en fusion', kind: 'elite', n: 8, h: 7, lv: 6, kit: ['detective4', 'gousset3'], ch: ['time', 85], txt: 'Arrête 8 mécanismes dorés.' }),
  M('forge', 4, { name: 'Le creuset', kind: 'garde', t: 90, h: 7, lv: 6, kit: ['vibrante4', 'medaillee3'], ch: ['core', 70], txt: 'Protège le mouvement pendant 90 secondes.' }),
  M('forge', 5, { name: 'Le Marteau-Pilon', kind: 'boss', boss: 'bf', bhp: 2.4, h: 8, lv: 6, kit: ['emeraude4', 'etoilee4'], ch: ['time', 85], txt: 'Arrête le Marteau-Pilon.' }),
  M('givre', 1, { name: 'Patinage', kind: 'course', n: 14, t: 20, add: 2.4, h: 7, lv: 5, kit: ['chrono4'], ch: ['left', 12], txt: '14 rouages d’or, sur la glace.' }),
  M('givre', 2, { name: 'La nuit polaire', kind: 'tenir', t: 90, h: 8, lv: 6, kit: ['solaire4', 'emeraude3'], cx: 'nuit', ch: ['streak', 200], txt: 'Tiens 90 secondes dans le noir.' }),
  M('givre', 3, { name: 'Bris de glace', kind: 'casse', n: 280, h: 8, lv: 7, kit: ['emeraude5', 'detonante4'], ch: ['time', 95], txt: 'Mets 280 machines en pièces.' }),
  M('givre', 4, { name: 'Les foyers', kind: 'zones', n: 6, h: 9, lv: 7, kit: ['jouvence4', 'vibrante4'], ch: ['time', 80], txt: 'Rallume les 6 foyers.' }),
  M('givre', 5, { name: 'Le Cristal Maître', kind: 'boss', boss: 'b9', bhp: 1.25, h: 9, lv: 8, kit: ['detonante5', 'agent4'], ch: ['time', 95], txt: 'Fais voler le Cristal Maître en éclats.' }),
  M('orbite', 1, { name: 'Décollage', kind: 'elite', n: 10, h: 9, lv: 7, kit: ['connectee5', 'abyssale4'], ch: ['time', 100], txt: 'Arrête 10 mécanismes dorés. Le trou noir est ton ami.' }),
  M('orbite', 2, { name: 'Porte à porte', kind: 'course', n: 16, t: 20, add: 2.3, h: 9, lv: 6, kit: ['chrono5'], ch: ['left', 11], txt: '16 rouages d’or. Prends les portails.' }),
  M('orbite', 3, { name: 'Pluie de météores', kind: 'tenir', t: 110, h: 10, lv: 8, kit: ['envers5', 'etoilee4'], ch: ['hp', 85], txt: 'Tiens 110 secondes.' }),
  M('orbite', 4, { name: 'La collection complète', kind: 'rush', list: ['b3', 'bc', 'bf', 'b9'], h: 9, lv: 9, kit: ['solaire5', 'detonante4'], ch: ['time', 260], txt: 'Quatre boss, à la suite.' }),
  M('orbite', 5, { name: 'Minuit', kind: 'boss', boss: 'b12', bhp: 1.05, h: 11, lv: 10, kit: ['tourbillon5', 'emeraude5'], ch: ['time', 170], txt: 'Arrête le Grand Mouvement.' }),
  M('orage', 1, { name: 'Avis de tempête', kind: 'casse', n: 260, h: 9, lv: 8, kit: ['connectee4', 'tourbillon4'], ch: ['time', 60], txt: 'Mets 260 machines en pièces. Sers-toi des paratonnerres.' }),
  M('orage', 2, { name: 'Le fil du tonnerre', kind: 'course', n: 17, t: 20, add: 2.3, h: 10, lv: 7, kit: ['chrono5'], ch: ['left', 11], txt: '17 rouages d’or entre les éclairs.' }),
  M('orage', 3, { name: 'La girouette', kind: 'garde', t: 90, h: 8, lv: 9, kit: ['vibrante5', 'medaillee5'], ch: ['core', 60], txt: 'Protège le mouvement pendant 90 secondes.' }),
  M('orage', 4, { name: 'Les disjoncteurs', kind: 'zones', n: 6, h: 10, lv: 9, kit: ['envers5', 'patine4'], ch: ['time', 75], txt: 'Réenclenche les 6 disjoncteurs.' }),
  M('orage', 5, { name: 'Le Gyroscope', kind: 'boss', boss: 'bg', bhp: 1.7, h: 11, lv: 10, kit: ['detonante5', 'solaire5'], ch: ['time', 110], txt: 'Arrête le Gyroscope, au cœur de l’orage.' }),
];
// version Maître : la même mission, en plus dur
export const master = m => ({ ...m, ...(m.kind === 'boss' ? { bhp: (m.bhp || 1) * 0.86 } : {}), ...(['casse', 'zones', 'elite', 'course'].includes(m.kind) ? { n: Math.round(m.n * 1.35) } : {}), ...(m.kind === 'course' ? { t: 17, add: m.add * 0.84 } : m.t ? { t: Math.round(m.t * 1.3) } : {}), ch: m.ch[0] === 'time' && !['boss', 'rush'].includes(m.kind) ? ['time', Math.round(m.ch[1] * 1.3)] : m.ch[0] === 'left' ? ['left', m.ch[1] - 4] : m.ch, txt: m.txt.replace(new RegExp('\\b' + (m.kind === 'tenir' || m.kind === 'garde' ? m.t : m.n) + '\\b'), v => Math.round(v * (m.t && m.kind !== 'course' ? 1.3 : 1.35))) });
export const MD = Object.fromEntries(MISSIONS.map(m => [m.id, m]));
export const chTxt = ([k, v]) => ({ time: `En moins de ${v >= 60 ? Math.floor(v / 60) + ' min ' + (v % 60 ? String(v % 60).padStart(2, '0') : '') : v + ' s'}`.trim(), left: `Finis avec ${v} s d’avance`, streak: `${v} mécanismes à la suite`, hp: `Garde ${v} % de solidité`, core: `Garde le mouvement à ${v} %` })[k];
export const starsOf = s => { const m = s.ms, p = s.players[s.local].p, hp = p.hp / p.max * 100, [k, v] = m.ch; return [true, s.rewinds > 0, k === 'time' ? s.clock <= v : k === 'left' ? m.left >= v : k === 'streak' ? s.bestStreak >= v : k === 'hp' ? hp >= v : m.core.hp / m.core.max * 100 >= v]; };

export function setupMission(s, m) {
  if (m.asc) return setupAsc(s, m);
  s.ms = { ...m, done: 0, prog: 0, left: m.t || 0, elites: 0 }; s.hour = m.h; s.lvl = 1 + (m.h - 1) * 2; s.pendingLevels = m.lv; s.cx = m.cx || null; s.clockT = 1e9; s.bonusT = 16; s.eliteT = m.kind === 'elite' ? 4 : 26;
  const me = s.me, base = Math.min(5, 1 + (m.h >> 1)); me.slots[0].lvl = base; for (const k of m.kit) { const id = k.slice(0, -1); if (!me.slots.some(q => q.id === id) && me.slots.length < 4) { s.addWatch(id); me.slots.at(-1).lvl = +k.slice(-1); } }
  const RK = { up: 0, new: 1, evo: -1, perk: 2, heal: 3 }; while (s.pendingLevels > 3) s.choose(s.cards(3).sort((a, b) => RK[a.k] - RK[b.k])[0]); s.ev.length = 0;
  goals(s, m);
}
// un combat de la tour : le joueur arrive avec ce qu'il porte déjà
function setupAsc(s, m) { s.ms = { ...m, done: 0, prog: 0, left: m.t || 0, elites: 0 }; s.hour = m.h; s.cx = m.cx || null; s.clockT = 1e9; s.bonusT = 18; s.eliteT = m.kind === 'elite' ? 3 : 24; s.ev.length = 0; goals(s, m); }
function goals(s, m) {
  if (m.kind === 'garde') s.ms.core = { x: 0, y: 0, hp: 420 + m.h * 90, max: 420 + m.h * 90, fl: 0 };
  if (m.kind === 'garde') s.p.y = 5; if (s.world.hole) s.p.y = 9;
  if (m.kind === 'zones') s.ms.pts = nextZones(s); if (m.kind === 'course') s.ms.pt = nextToken(s); if (m.kind === 'boss' || m.kind === 'rush') { s.ms.list = m.list || [m.boss]; s.ms.n = s.ms.list.length; s.ms.wait = 1.4; }
}
const free = (s, x, y, r) => Math.hypot(x, y) < ARENA_R - r && s.world.pools.every(q => Math.hypot(x - q.x, y - q.y) > q.r + r) && s.world.pillars.every(q => Math.hypot(x - q.x, y - q.y) > q.r + r * 0.7) && (!s.world.hole || Math.hypot(x, y) > 8);
const spot = (s, dmin, dmax, r) => { for (let i = 0; i < 60; i++) { const a = s.r(TAU), d = s.r(dmin, dmax), x = s.p.x + Math.cos(a) * d, y = s.p.y + Math.sin(a) * d; if (free(s, x, y, r)) return { x, y }; } return { x: 0, y: s.p.y > 0 ? -12 : 12 }; };
const nextZones = s => ({ ...spot(s, 11, 22, 4), r: 3.6, k: 0 });
const nextToken = s => spot(s, 13, 26, 2);
export function stepMission(s, dt) {
  const m = s.ms; if (!m || m.end) return; const L = s.living;
  switch (m.kind) {
    case 'casse': m.done = Math.min(m.n, s.kills); m.prog = m.done / m.n; break;
    case 'tenir': m.left = Math.max(0, m.t - s.clock); m.prog = 1 - m.left / m.t; break;
    case 'elite': m.done = Math.min(m.n, m.elites); m.prog = m.done / m.n; s.eliteT = Math.min(s.eliteT, 7); break;
    case 'garde': { m.left = Math.max(0, m.t - s.clock); m.prog = 1 - m.left / m.t; const c = m.core; c.fl = Math.max(0, c.fl - dt * 4); for (const e of s.near(c.x, c.y, 1.7)) if (!((e.coCd || 0) > s.time) && !(e.frozen > 0) && !(e.tiny > 0)) { e.coCd = s.time + 0.8; c.hp -= e.dmg * 0.55; c.fl = 1; const a = Math.atan2(e.y - c.y, e.x - c.x); e.kx += Math.cos(a) * 11; e.ky += Math.sin(a) * 11; s.emit('core', { x: c.x, y: c.y }); } if (c.hp <= 0) { c.hp = 0; if (m.soft) return fini(s, true); m.end = 'perdu'; s.dead = true; s.emit('dead', { x: c.x, y: c.y, why: 'core' }); return; } break; }
    case 'zones': { const z = m.pts; let n = 0; for (const c of L) if (Math.hypot(c.p.x - z.x, c.p.y - z.y) < z.r) n++; z.on = n > 0; z.k = Math.max(0, Math.min(1, z.k + (n ? dt / 5.2 : -dt * 0.06))); if (z.k >= 1) { m.done++; s.emit('remonte', { x: z.x, y: z.y, n: m.done }); s.addTension(20); for (const e of s.near(z.x, z.y, 11)) s.hurt(e, 60 + s.hour * 30, { push: 22, pa: Math.atan2(e.y - z.y, e.x - z.x) }); if (m.done < m.n) m.pts = nextZones(s); } m.prog = (m.done + (m.done < m.n ? z.k : 0)) / m.n; break; }
    case 'course': { m.left -= dt; for (const c of L) if (m.done < m.n && Math.hypot(c.p.x - m.pt.x, c.p.y - m.pt.y) < 2.1) { m.done++; m.left += m.add; s.emit('jeton', { x: m.pt.x, y: m.pt.y, n: m.done }); s.addTension(9); if (m.done < m.n) m.pt = nextToken(s); } m.prog = m.done / m.n; if (m.left <= 0 && m.done < m.n) { m.left = 0; if (m.soft) return fini(s, true); m.end = 'perdu'; s.dead = true; s.emit('dead', { x: s.p.x, y: s.p.y, why: 'temps' }); return; } break; }
    case 'boss': case 'rush': if (!s.boss) { m.wait -= dt; if (m.wait <= 0 && m.done < m.n) { const k = m.list[m.done], p = s.closest(0, 0).p; let x = 0, y = 0; if (k !== 'b12') { const l = Math.hypot(p.x, p.y) || 1; x = -p.x / l * 11; y = -p.y / l * 11; } else if (Math.hypot(p.x, p.y) < 9) { const a = Math.atan2(p.y || 1, p.x); p.x = Math.cos(a) * 10; p.y = Math.sin(a) * 10; p.tp++; } s.boss = s.spawn(k, x, y, 2.2); if (m.kind === 'rush') { s.boss.hp *= [2, 1.1, 1.2, 0.85][m.done] || 1; s.boss.max = s.boss.hp; } m.wait = 2.4; s.emit('boss', { type: k, x, y }); } } else m.prog = (m.done + 1 - s.boss.hp / s.boss.max) / m.n; if (m.done >= m.n) m.prog = 1; break;
  }
  if (m.prog >= 0.9999 && !s.dead) fini(s);
}
// fin d'une mission ; dans la tour, un trésor raté n'arrête pas la montée
function fini(s, miss = false) {
  { const m = s.ms; m.fail = miss; m.end = 'gagne'; s.won = true; s.emit('mwin', { x: s.p.x, y: s.p.y, fail: miss }); for (const e of s.enemies) if (!e.dead && !e.boss) { e.dead = true; s.emit('kill', { x: e.x, y: e.y, type: e.type, r: e.r }); } s.ebul.length = s.haz.length = 0; }
}
