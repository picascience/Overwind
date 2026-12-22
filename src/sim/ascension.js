// L'Ascension : trois étages, des chemins à choisir, et tout ce que tu portes te suit jusqu'au sommet.
// Ici, seulement les règles : la carte, les combats, les récompenses, les rencontres. Aucun affichage.
import { Sim } from './sim.js'; import { TROUV, TR, takeTrouv } from './trouvailles.js'; import { EVO } from './data.js';
export const ASC_V = 1, ROWS = 7, LANES = 4, ACTS = 3;
const rngOf = a => () => { a |= 0; a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
const mixS = (...a) => a.reduce((h, v) => Math.imul(h ^ (v + 0x9e37), 0x01000193) >>> 0, 0x811c9dc5);
export const ETAGES = [['Les rouages', 'Tout en bas de la tour'], ['Le barillet', 'Là où la force s’accumule'], ['L’échappement', 'Le sommet est tout près']];
export const NODES = {
  combat: { n: 'Combat', d: 'Des écrous et une pièce au choix.', c: '#5fe3ff' }, elite: { n: 'Mécanismes dorés', d: 'Plus dur. Une trouvaille au choix.', c: '#ffcf52' }, atelier: { n: 'Atelier', d: 'Répare-toi, ou améliore une montre.', c: '#5dfba9' }, comptoir: { n: 'Comptoir', d: 'Dépense tes écrous.', c: '#c79bff' },
  rencontre: { n: 'Rencontre', d: 'Quelqu’un a besoin de toi, ou l’inverse.', c: '#ffb648' }, coffre: { n: 'Course au trésor', d: 'Attrape tous les rouages d’or à temps et gagne une trouvaille.', c: '#ff8fd0' }, boss: { n: 'Boss', d: 'Une pièce légendaire, et l’étage suivant.', c: '#ff5a3c' },
};
export const CRANS = ['Les machines sont 10 % plus solides', 'Les machines frappent 12 % plus fort', 'Le comptoir est 20 % plus cher', 'Un doré de plus à arrêter dans chaque combat doré', 'L’atelier ne répare plus que 25 %', 'Les boss sont 20 % plus solides', 'Tu pars avec 15 de solidité en moins', 'Les machines sont encore 12 % plus solides', 'Les machines vont 7 % plus vite', 'Tu pars sans remontage'];
const POOLW = [['cadran', 'abysse', 'givre'], ['abysse', 'forge', 'givre', 'orage'], ['forge', 'orbite', 'orage', 'cadran']];
const BOSS = [[['b3', 'cadran', 2.5], ['b6', 'givre', 0.9]], [['bc', 'abysse', 1.7], ['bf', 'forge', 1.2], ['bg', 'orage', 1.6], ['b9', 'givre', 0.75]], [['br', 'cadran', 1.25]]];
// réglages par étage : solidité et dégâts des machines, solidité des boss
export const TOUR = { hp: [1.6, 2.6, 4], dmg: [1.3, 1.9, 2.6], boss: [1.45, 2.2, 1.8], foule: 1.5 };
const CX = ['nuit', 'or', 'mini', 'huile', 'geant', 'pointe', 'express', 'piles'];
// ------------------------------------------------------------ la carte : toujours la même pour une même graine
export function mapOf(seed, act) {
  const r = rngOf(mixS(seed, act, 77)), R = [...Array(ROWS)].map(() => Array(LANES).fill(null)), at = (y, x) => R[y][x] ||= { x, y, l: [] }, shuf = a => { for (let i = a.length - 1; i > 0; i--) { const j = r() * (i + 1) | 0; [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const st = shuf([0, 1, 2, 3]); for (const s of [st[0], st[1], st[2], st[r() * 3 | 0]]) { let x = s; at(0, x); for (let y = 0; y < ROWS - 1; y++) { const c = shuf([-1, 0, 1]).map(d => x + d).filter(n => n >= 0 && n < LANES && !R[y].some(q => q && q.l.some(m => (q.x < x && m > n) || (q.x > x && m < n)))); const n = c.length ? c[0] : x; const q = at(y, x); if (!q.l.includes(n)) q.l.push(n); at(y + 1, n); x = n; } }
  const all = R.flat().filter(Boolean), par = q => q.y ? R[q.y - 1].filter(p => p && p.l.includes(q.x)) : [];
  const ok = (q, t) => !((t === 'elite' && q.y < 2) || (t === 'comptoir' && q.y < 1) || (t === 'coffre' && q.y < 1)) && (t === 'combat' || t === 'rencontre' || (!par(q).some(p => p.t === t) && !(R[q.y + 1] || []).some(p => p && q.l.includes(p.x) && p.t === t)));
  for (const q of all) { if (q.y === 0) q.t = 'combat'; else if (q.y === ROWS - 1) q.t = 'atelier'; else { const L = [['combat', 40], ['rencontre', 23], ['elite', 15], ['comptoir', 11], ['coffre', 11]].filter(([t]) => ok(q, t)); let k = r() * L.reduce((a, l) => a + l[1], 0); q.t = 'combat'; for (const [t, w] of L) { k -= w; if (k <= 0) { q.t = t; break; } } } }
  // chaque étage a au moins un combat doré, un comptoir, un trésor et une rencontre
  const mid = all.filter(q => q.y > 0 && q.y < ROWS - 1), n = t => mid.filter(q => q.t === t).length; for (const t of ['elite', 'comptoir', 'coffre', 'rencontre']) if (!n(t)) { const c = shuf(mid.filter(q => (q.t === 'combat' || n(q.t) > 1) && ok(q, t))); if (c[0]) c[0].t = t; }
  for (const q of all) { q.w = POOLW[act][r() * POOLW[act].length | 0]; q.k = ['casse', 'casse', 'tenir', 'zones', 'garde'][r() * 5 | 0]; q.cx = q.t === 'combat' && q.y > 0 && r() < 0.4 ? CX[r() * CX.length | 0] : null; q.s = r() * 1e9 | 0; }
  const b = BOSS[act][r() * BOSS[act].length | 0]; return { R, boss: { x: 1.5, y: ROWS, t: 'boss', b: b[0], w: b[1], k: 'boss', bhp: b[2], l: [], s: r() * 1e9 | 0 } };
}
export const nodeAt = (run, m = mapOf(run.seed, run.act)) => run.row < 0 ? null : run.row >= ROWS ? m.boss : m.R[run.row][run.lane];
export function nexts(run, m = mapOf(run.seed, run.act)) { if (run.row < 0) return m.R[0].filter(Boolean); if (run.row === ROWS - 1) return [m.boss]; return m.R[run.row][run.lane].l.map(x => m.R[run.row + 1][x]); }
// ------------------------------------------------------------ la partie en cours
export function newRun({ seed = 1, start = 'emeraude', cran = 0, ctx = {} }) {
  const run = { v: ASC_V, seed, cran, start, act: 0, row: -1, lane: 0, ph: 'gain', slots: [[start, 1]], perks: {}, legs: [], rel: [], hp: 0, max: 0, rew: cran >= 10 ? 0 : 1, re: 1 + (ctx.forge?.reroll || 0), lvl: 1, xp: 0, ec: 25, rub: 0, kills: 0, time: 0, nodes: 0, boss: 0, dor: 0, pk: 0, pend: [], path: [], shop: null, ev: null, seen: [], out: null };
  const s = new Sim({ seed, players: [{ start, ...ctx }] }); run.max = run.hp = s.p.max - (cran >= 7 ? 15 : 0); run.pend = [{ k: 'rel', l: rels(run, 3, rngOf(mixS(seed, 5)), 1) }, { k: 'card' }]; return run;
}
export function loadRun(s, run) {
  const c = s.me, p = c.p; c.slots = run.slots.map(([id, lvl]) => ({ id, lvl, cd: 0.2, scd: 0, n: 0, open: 0 })); c.perks = { ...run.perks }; c.legs = Object.fromEntries(run.legs.map(k => [k, 1])); c.rel = Object.fromEntries(run.rel.map(k => [k, 1])); p.max = run.max; p.hp = run.hp; c.rerolls = run.re;
  s.rewinds = run.rew; s.lvl = run.lvl; s.xp = run.xp; if (c.rel.arret) s.tension = 50; const n = run.cran, a = run.act; s.dHp *= TOUR.hp[a] * (n < 0 ? 0.74 : 1) * (n >= 1 ? 1.1 : 1) * (n >= 8 ? 1.12 : 1); s.dDmg *= TOUR.dmg[a] * (n < 0 ? 0.7 : 1) * (n >= 2 ? 1.12 : 1); s.spdK = n >= 9 ? 1.07 : 1;
}
// un « établi » sans combat, pour choisir des pièces entre deux
export const bench = (run, ctx) => new Sim({ seed: mixS(run.seed, run.act, run.row + 2, run.pk), players: [{ start: run.start, ...ctx }], run });
export function pull(run, s) { const c = s.me, p = c.p; run.slots = c.slots.map(q => [q.id, q.lvl]); run.perks = { ...c.perks }; run.legs = Object.keys(c.legs); run.rel = Object.keys(c.rel); run.hp = Math.max(1, Math.round(p.hp * 10) / 10); run.max = p.max; run.re = c.rerolls; run.rew = s.rewinds; run.lvl = s.lvl; run.xp = s.xp; }
const dmgH = [2, 5.6, 8.8];
export const hourOf = (act, y) => y >= ROWS ? [5, 9, 12][act] : Math.round(dmgH[act] + y * 0.5);
const NAMES = { casse: ['Grand nettoyage', 'Embouteillage', 'Ça grouille'], tenir: ['Tiens bon', 'Le siège', 'Pas un pas en arrière'], zones: ['Remontage express', 'Les ressorts à plat', 'Tour de clé'], garde: ['Garde du corps', 'Le mouvement fragile', 'Reste à côté'], elite: ['Chasse aux dorés', 'Beaux morceaux', 'Plaqués or'], course: ['Course au trésor'], boss: ['Le gardien'] };
export function fight(run, q) {
  const h = hourOf(run.act, q.y), a = run.act, kind = q.t === 'elite' ? 'elite' : q.t === 'coffre' ? 'course' : q.k, L = NAMES[kind], m = { asc: 1, id: 'asc', w: q.w, i: 1 + run.act, lv: 0, kit: [], kind, h, name: L[q.s % L.length], cx: q.cx, ch: ['time', 999], soft: kind === 'course' || kind === 'garde' };
  if (kind === 'casse') { m.n = Math.round((36 + h * 15) * (q.cx === 'geant' ? 0.4 : q.cx === 'pointe' || q.cx === 'mini' ? 1.4 : 1) / 5) * 5; m.txt = `Mets ${m.n} machines en pièces.`; }
  if (kind === 'tenir') { m.t = 40 + a * 8; m.txt = `Tiens ${m.t} secondes.`; }
  if (kind === 'zones') { m.n = 2 + a; m.txt = `Reste dans les ${m.n} cercles pour les remonter.`; }
  if (kind === 'garde') { m.t = 40 + a * 8; m.txt = `Protège le mouvement pendant ${m.t} secondes. S’il casse, pas de récompense.`; }
  if (kind === 'elite') { m.n = 3 + a + (run.cran >= 4 ? 1 : 0); m.txt = `Arrête ${m.n} mécanismes dorés.`; }
  if (kind === 'course') { m.n = 7 + a * 2; m.t = 17; m.add = 2.4; m.txt = `Attrape ${m.n} rouages d’or avant la fin du chrono.`; }
  if (kind === 'boss') { m.boss = q.b; m.bhp = q.bhp * TOUR.boss[a] * (run.cran >= 6 ? 1.2 : 1); m.txt = 'Arrête le gardien de l’étage.'; } return m;
}
export function battle(run, q, ctx) { const s = new Sim({ seed: mixS(run.seed, run.act, q.y, q.x | 0, 9), players: [{ start: run.start, ...ctx }], world: q.w, run, mission: fight(run, q) }); if (q.t !== 'boss') s.dDmg *= TOUR.foule; return s; }
export function enter(run, x) { run.row++; run.lane = x | 0; (run.path ||= []).push(run.lane); run.ph = 'node'; const q = nodeAt(run); run.shop = null; run.ev = null; if (q.t === 'rencontre') { const L = Object.keys(MEET).filter(k => !run.seen.includes(k) && (!MEET[k].ok || MEET[k].ok(run))), B = L.length ? L : ['etabli']; run.ev = B[q.s % B.length]; run.seen.push(run.ev); } return q; }
// des trouvailles qu'on n'a pas encore ; niv 1 : début de partie, 2 : normal, 3 : boss
export function rels(run, n, r, niv = 2) { const W = [null, [10, 2, 0], [10, 7, 2], [0, 6, 10]][niv], P = TROUV.filter(t => !run.rel.includes(t.id)), o = []; while (o.length < n && P.length) { let k = r() * P.reduce((a, t) => a + W[t.n - 1] + 0.01, 0), i = 0; for (; i < P.length - 1; i++) { k -= W[P[i].n - 1] + 0.01; if (k <= 0) break; } o.push(P.splice(i, 1)[0].id); } return o; }
export const gain = (run, n) => Math.round(n * (run.rel.includes('chainette') ? 1.4 : 1));
// fin d'un combat : ce que la partie gagne
export function settle(run, s) {
  const q = nodeAt(run), a = run.act, r = rngOf(mixS(run.seed, a, run.row, 31)), ok = !s.ms.fail; let xp = 0, box = s.chests; for (const k of s.picks) { if (k.k === 'xp') xp += k.v; if (k.k === 'coffre') box++; if (k.k === 'rubis') s.rubis += k.v; } s.xp += xp; while (s.xp >= s.xpNeed()) { s.xp -= s.xpNeed(); s.lvl++; s.pendingLevels++; }
  pull(run, s); run.kills += s.kills; run.time += s.clock; run.rub += s.rubis; run.dor += s.gold || 0; run.pend = []; let n = s.pendingLevels + box - (q.t === 'boss' ? 1 : 0); const e = { combat: 16, elite: 30, coffre: 12, boss: 60 }[q.t] + a * 6; run.out = { ec: gain(run, ok ? e : e >> 1), ok, t: q.t, k: s.kills, s: Math.round(s.clock) }; run.ec += run.out.ec;
  if (q.t === 'combat' && ok) n++; for (let i = 0; i < Math.min(8, n); i++) run.pend.push({ k: 'card' }); if ((q.t === 'elite' || q.t === 'coffre') && ok) run.pend.unshift({ k: 'rel', l: rels(run, 3, r) }); if (run.rel.includes('kit')) heal(run, 0.08);
  if (q.t === 'boss') { run.boss++; run.pend.unshift({ k: 'leg' }, { k: 'rel', l: rels(run, 3, r, 3) }); heal(run, 0.5); run.rew = Math.max(run.rew, run.cran >= 10 ? 0 : 1); if (a === ACTS - 1) { run.ph = 'fin'; run.won = 1; run.pend = []; run.nodes++; return run; } }
  run.ph = 'gain'; return run;
}
// plus rien à choisir : on remonte à la carte, ou à l'étage suivant
export function leave(run) { run.nodes++; run.shop = null; run.ev = null; run.pend = []; run.out = null; if (run.row >= ROWS) { run.act++; run.row = -1; run.lane = 0; run.path = []; } run.ph = 'map'; }
export const heal = (run, k) => { run.hp = Math.min(run.max, Math.round((run.hp + run.max * k) * 10) / 10); };
export const canUp = run => run.slots.filter(q => q[1] < 5);
export function upSlot(run, id) { const q = run.slots.find(s => s[0] === id); if (q && q[1] < 5) q[1]++; }
export function pickRel(run, ctx, id) { if (!TR[id]) return; const s = bench(run, ctx); takeTrouv(s, id); pull(run, s); run.pk++; }
export function pickCard(run, ctx, c) { const s = bench(run, ctx); s.choose(c, false); pull(run, s); run.pk++; }
export function offer(run, ctx, k = 'card') { const s = bench(run, ctx); if (k === 'leg') s.me.legNext = true; return s.choices(3); }
export const repairK = run => run.cran >= 5 ? 0.25 : 0.35;
// ------------------------------------------------------------ le comptoir
const COST = { new: 55, up: 48, evo: 95, perk: 34, leg: 130, heal: 20 };
export const price = (run, n) => Math.round(n * (run.cran >= 3 ? 1.2 : 1) * (run.rel.includes('carte') ? 0.7 : 1));
export function stock(run, ctx) { const s = bench(run, ctx), r = rngOf(mixS(run.seed, run.act, run.row, 53)); run.shop = { c: s.cards(3).map(c => ({ k: c.k, id: c.id, lvl: c.lvl, p: COST[c.k] })), r: rels(run, 3, r).map(id => ({ id, p: [0, 65, 95, 140][TR[id].n] })), rep: 0 }; return run.shop; }
const owned = (run, c) => c.k === 'new' ? run.slots.length < 4 && !run.slots.some(q => q[0] === c.id) : c.k === 'up' ? run.slots.some(q => q[0] === c.id && q[1] === c.lvl - 1) : c.k === 'evo' ? run.slots.some(q => q[0] === c.id && q[1] === 5) && run.perks[EVO[c.id].perk] : c.k === 'perk' ? (run.perks[c.id] || 0) === c.lvl - 1 : true;
export const buyable = (run, it) => !it.sold && run.ec >= price(run, it.p) && (it.k ? owned(run, it) : !run.rel.includes(it.id));
export function buy(run, ctx, it) { if (!buyable(run, it)) return false; run.ec -= price(run, it.p); it.sold = 1; if (it.k) pickCard(run, ctx, { k: it.k, id: it.id, lvl: it.lvl }); else pickRel(run, ctx, it.id); return true; }
export function buyRepair(run) { const c = price(run, 40 + run.shop.rep * 25); if (run.ec < c || run.hp >= run.max) return false; run.ec -= c; run.shop.rep++; heal(run, 0.3); return true; }
// ------------------------------------------------------------ les rencontres. Chaque choix dit exactement ce qu'il fait.
const give = (run, k, n = 1) => { for (let i = 0; i < n; i++) run.pend.push({ k }); }, rel = (run, niv = 2) => run.pend.push({ k: 'rel', l: rels(run, 1, rngOf(mixS(run.seed, run.act, run.row, 71)), niv) }), hurt = (run, n) => { run.hp = Math.max(1, run.hp - n); }, pay = n => run => run.ec >= n;
export const MEET = {
  bourse: { n: 'La bourse perdue', t: 'Au milieu de l’escalier, une bourse pleine d’écrous. Un nom est cousu dessus.', o: [['La rapporter à son propriétaire', 'Il tient à te remercier : une trouvaille.', run => rel(run)], ['La confier au gardien de l’étage', 'Il la rendra pour toi, et répare 20 % de ta solidité.', run => heal(run, 0.2)]] },
  apprenti: { n: 'L’apprenti', t: 'Un jeune apprenti a tout démonté et ne sait plus remonter. Son maître revient bientôt.', o: [['Rester l’aider', 'Tu te fatigues : −12 de solidité. Tu apprends : 2 pièces au choix.', run => { hurt(run, 12); give(run, 'card', 2); }], ['Lui offrir de bons outils', '−30 écrous. Il améliore une de tes montres.', run => { run.ec -= 30; give(run, 'up'); }, pay(30)], ['L’encourager et continuer', 'Rien de plus.', () => { }]] },
  regulateur: { n: 'La grande pendule arrêtée', t: 'Elle donnait l’heure à tout l’étage. La clé est dessus, mais elle est très dure à tourner.', o: [['La remonter jusqu’au bout', '−20 % de ta solidité max. Une trouvaille.', run => { hurt(run, run.max * 0.2); rel(run); }], ['Lui donner quelques tours', '−5 de solidité. 25 écrous tombent du mécanisme.', run => { hurt(run, 5); run.ec += gain(run, 25); }]] },
  etabli: { n: 'L’établi vide', t: 'Une lampe allumée, une loupe, et une note : « Sers-toi, et range derrière toi. »', o: [['Travailler sur une montre', 'Améliore une montre.', run => give(run, 'up')], ['Se réparer', 'Répare 30 % de ta solidité.', run => heal(run, 0.3)]] },
  marchand: { n: 'Le marchand honnête', t: '« Celle-ci a un défaut, je te le dis avant. Elle marche, mais je te la laisse à moitié prix. »', o: [['L’acheter', '−40 écrous. Une trouvaille.', run => { run.ec -= 40; rel(run); }, pay(40)], ['Le remercier pour sa franchise', 'Il te glisse 15 écrous de monnaie en trop qu’il te doit d’un ancien achat.', run => { run.ec += gain(run, 15); }]] },
  source: { n: 'La source', t: 'De l’eau fraîche coule entre deux pierres. Un seau est posé à côté, et une plante a soif.', o: [['Boire tranquillement', 'Répare 25 % de ta solidité.', run => heal(run, 0.25)], ['Arroser la plante d’abord', 'Tu bois moins : répare 10 %. Solidité max +12.', run => { run.max += 12; run.hp += 12; heal(run, 0.1); }]] },
  gravats: { n: 'L’escalier effondré', t: 'Des gravats bloquent le passage. On voit briller des écrous dessous.', o: [['Dégager le passage pour les suivants', '−15 de solidité. 45 écrous.', run => { hurt(run, 15); run.ec += gain(run, 45); }], ['Faire le tour', 'Rien de plus.', () => { }]] },
  echange: { n: 'Le collectionneur', ok: run => run.rel.length >= 3 && run.legs.length < 3, t: '« Je cherche exactement ce que tu as trouvé en premier. En échange, je te laisse choisir dans ma plus belle vitrine. »', o: [['Accepter l’échange', run => `Tu donnes « ${TR[run.rel[0]]?.name} ». Une pièce légendaire au choix.`, run => { run.rel.shift(); give(run, 'leg'); }], ['Garder ta trouvaille', 'Rien de plus.', () => { }]] },
  trempe: { n: 'La trempe', t: 'Un bain d’huile brûlante. Le métal en sort plus dur, et plus cassant.', o: [['Plonger tes ressorts', 'Solidité max −15. Dégâts +24 % (2 ressorts moteurs).', run => { run.max -= 15; run.hp = Math.min(run.hp, run.max); run.perks.ressort = Math.min(5, (run.perks.ressort || 0) + 2); }, run => run.max > 60 && (run.perks.ressort || 0) < 4], ['Plonger une seule montre', '−8 de solidité. Améliore une montre.', run => { hurt(run, 8); give(run, 'up'); }], ['Passer ton chemin', 'Rien de plus.', () => { }]] },
  voisin: { n: 'Le voisin en panne', t: 'Sa montre s’est arrêtée et il a quelqu’un à aller chercher. Il lui manque une pièce.', o: [['Lui acheter la pièce', '−30 écrous. Il te répare 45 % de ta solidité.', run => { run.ec -= 30; heal(run, 0.45); }, pay(30)], ['L’accompagner à pied', '−10 de solidité. Une pièce au choix.', run => { hurt(run, 10); give(run, 'card'); }]] },
  fonte: { n: 'Le fondeur', ok: run => run.slots.length >= 3, t: '« Donne-moi une montre que tu n’utilises plus. Son métal rendra les autres meilleures. »', o: [['Fondre ta dernière montre', run => `Tu perds ${'la dernière montre gagnée'}. Toutes les autres montent d’un niveau (5 au plus).`, run => { run.slots.pop(); for (const q of run.slots) if (q[1] < 5) q[1]++; }], ['Garder ta collection', 'Répare 10 % de ta solidité.', run => heal(run, 0.1)]] },
  inventaire: { n: 'L’inventaire', t: 'Le gardien compte ses pièces depuis ce matin et recommence à chaque fois.', o: [['Compter avec lui', '−6 de solidité. 2 pièces au choix parmi son stock en double.', run => { hurt(run, 6); give(run, 'card', 2); }], ['Lui prêter ton carnet', 'Il te donne 30 écrous pour le service.', run => { run.ec += gain(run, 30); }]] },
};
export const meetOk = (run, o) => !o[3] || o[3](run);
export function meet(run, i) { const o = MEET[run.ev]?.o[i]; if (!o || !meetOk(run, o)) return false; run.pend = []; o[2](run); run.pend = run.pend.map(p => p.k === 'up' && !canUp(run).length ? { k: 'card' } : p).filter(p => p.k !== 'rel' || p.l.length); run.ev = null; run.ph = 'gain'; return true; }
// une partie relue depuis la sauvegarde : tout doit avoir la bonne forme, sinon on repart de zéro
export function valid(run, W) {
  try { if (!run || run.v !== ASC_V || !(run.act >= 0 && run.act < ACTS) || !(run.row >= -1 && run.row <= ROWS) || !['map', 'node', 'gain', 'fin'].includes(run.ph)) return false; if (!Array.isArray(run.slots) || !run.slots.length || run.slots.length > 4 || !run.slots.every(q => Array.isArray(q) && Object.hasOwn(W, q[0]) && q[1] >= 1 && q[1] <= 6)) return false; if (!(run.max > 0) || !(run.hp > 0) || !Array.isArray(run.pend) || !Array.isArray(run.legs) || !Array.isArray(run.seen) || !(run.ec >= 0) || !(run.lvl >= 1) || !Object.hasOwn(W, run.start)) return false; run.rel = run.rel.filter(k => TR[k]); if (!Array.isArray(run.path)) run.path = []; if (run.row >= 0 && !nodeAt(run)) return false; if (run.ev && !MEET[run.ev]) return false; return run.pend.every(p => ['card', 'rel', 'leg', 'up'].includes(p.k) && (p.k !== 'rel' || (Array.isArray(p.l) && p.l.every(k => TR[k])))); } catch { return false; }
}
