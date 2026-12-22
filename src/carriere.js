// Carrière : grade, contrats du jour, sillages et maîtrise des montres. Tout reste sur l'appareil.
import { save, persist } from './save.js'; import { W } from './sim/data.js'; import { TRAILS } from './gfx/view.js'; import { MISSIONS } from './sim/missions.js'; import { BR, brLvl } from './sim/breloques.js';
const NAMES = ['Apprenti', 'Compagnon', 'Rhabilleur', 'Régleur', 'Horloger', 'Maître horloger', 'Grand maître', 'Légende de l’établi'];
export const need = l => 120 + l * 60;
export const grade = () => { let l = 1, x = save.xp; while (x >= need(l)) { x -= need(l); l++; } return { l, x, n: need(l), name: NAMES[Math.min(NAMES.length - 1, Math.floor((l - 1) / 4))] }; };
export const TRAIL_L = [['aucun', 'Aucun', 1], ['or', 'Limaille d’or', 2], ['glace', 'Givre', 4], ['lave', 'Métal fondu', 6], ['abysse', 'Grands fonds', 9], ['rose', 'Or rose', 12], ['foudre', 'Foudre', 15], ['nuit', 'Nuit étoilée', 19], ['arc', 'Émail grand feu', 24]];
export const starCount = w => MISSIONS.filter(m => !w || m.w === w).reduce((a, m) => a + (save.stars[m.id] || []).filter(Boolean).length, 0);
// chaque contrat lit ce qui vient d'être joué
const POOL = [
  ['k', 'Arrête 300 machines', 300, s => s.kills], ['e', 'Arrête 6 mécanismes dorés', 6, s => s.gold || 0], ['b', 'Arrête 2 boss', 2, s => s.bosses || 0], ['r', 'Percute 40 ennemis sur les rails', 40, s => s.railN], ['p', 'Réussis 6 esquives parfaites', 6, s => s.perfects], ['c', 'Déclenche 40 combos', 40, s => s.comboCount], ['x', 'Fais exploser 8 piles', 8, s => s.piles],
  ['m', 'Gagne 3 missions', 3, s => s.ms?.end === 'gagne' && !s.ms.asc ? 1 : 0], ['s', 'Fais une série de 100', 100, s => s.bestStreak, 1], ['l', 'Monte une pièce légendaire', 1, s => Object.keys(s.players[s.local].legs || {}).length], ['v', 'Utilise 25 pouvoirs', 25, s => s.players[s.local].st.spec], ['h', 'Atteins la VI', 6, s => s.ms || s.duel ? 0 : s.hour, 1], ['t', 'Joue 8 minutes', 480, s => Math.round(s.time)], ['a', 'Écrase 25 ennemis minuscules', 25, s => s.crushed],
  ['n', 'Gagne 5 combats dans l’Ascension', 5, s => s.ms?.asc && s.ms.end === 'gagne' && !s.ms.fail ? 1 : 0], ['g', 'Atteins le style Tourbillon', 1, s => s.styMax >= 4 ? 1 : 0, 1],
];
const dayKey = () => { const d = new Date(); return d.getFullYear() * 10000 + (d.getMonth() + 1) * 100 + d.getDate(); };
export function contracts() {
  const d = dayKey(); if (save.ctr?.d !== d) { const L = [...POOL.keys()], o = []; let q = d; while (o.length < 3) { q = (q * 48271) % 2147483647; o.push(L.splice(q % L.length, 1)[0]); } save.ctr = { d, i: o, p: [0, 0, 0] }; persist(); }
  return save.ctr.i.map((i, j) => { const c = POOL[i]; return { txt: c[1], n: c[2], p: Math.min(c[2], save.ctr.p[j]), get: c[3], max: c[4], j, done: save.ctr.p[j] >= c[2] }; });
}
export const RANKS = [['Bronze', '#c98a45', 2e4], ['Argent', '#cfdbe6', 1e5], ['Or', '#ffd24a', 4e5], ['Saphir', '#5aa8ff', 15e5], ['Diamant', '#e6f8ff', 5e6]];
export const mastery = id => { const v = save.mast[id] || 0; let r = 0; while (r < 5 && v >= RANKS[r][2]) r++; return { v, r, rank: r ? RANKS[r - 1] : null, next: RANKS[r], k: r < 5 ? (v - (r ? RANKS[r - 1][2] : 0)) / (RANKS[r][2] - (r ? RANKS[r - 1][2] : 0)) : 1 }; };
// fin de partie : tout ce qui monte. Renvoie de quoi l'afficher.
export function reward(s, stars = 0) {
  const g0 = grade(), xp = Math.round(s.kills * 0.25 + Math.min(900, s.time) * 0.5 + (s.bosses || 0) * 40 + stars * 50), out = { xp, g0, lines: [], rub: 0 }; save.xp += xp;
  for (const c of contracts()) { if (c.done) continue; const v = c.get(s) || 0; save.ctr.p[c.j] = c.max ? Math.max(save.ctr.p[c.j], v) : save.ctr.p[c.j] + v; if (save.ctr.p[c.j] >= c.n) { out.rub += 25; save.xp += 60; out.xp += 60; out.lines.push(['#5dfba9', 'Contrat rempli', c.txt, '+25']); } }
  const S = save.stats, L = s.players[s.local]; S.n++; S.t += Math.round(s.time); S.k += s.kills; S.b += s.bosses || 0; S.g += s.gold || 0; S.p += s.perfects || 0; S.v += L.st?.spec || 0; S.s = Math.max(S.s, s.bestStreak || 0); S.d += Math.round(Object.values(L.dmgBy || {}).reduce((a, b) => a + b, 0));
  const B = L.brel; if (B && B.id in save.brel.own) { const a = brLvl(save.brel.own[B.id]), b = brLvl(save.brel.own[B.id] += s.kills); if (b > a) out.lines.push([BR[B.id].color, 'Breloque niveau ' + b, BR[B.id].name, '+' + b * 5]), out.rub += b * 5; }
  const g1 = out.g1 = grade(), me = s.players[s.local]; for (const k in me.dmgBy) if (W[k]) { const a = mastery(k).r; save.mast[k] = Math.round((save.mast[k] || 0) + me.dmgBy[k]); const b = mastery(k); if (b.r > a) { out.rub += 15; out.lines.push([b.rank[1], `Maîtrise ${b.rank[0]}`, W[k].name, '+15']); } }
  for (let l = g0.l + 1; l <= g1.l; l++) { out.rub += 10 + l * 2; const t = TRAIL_L.find(q => q[2] === l); out.lines.push(['#ffd24a', `Grade ${l}`, t ? `Nouveau sillage : ${t[1]}` : g1.name, '+' + (10 + l * 2)]); if (t && save.trail === 'aucun') save.trail = t[0]; }
  save.rubis += out.rub; persist(); return out;
}
export const rewardHtml = r => `<div class="gr"><div class="grl"><b>Grade ${r.g1.l}</b><span>${r.g1.name}</span><em>+${r.xp} exp.</em></div><div class="grb"><i style="--a:${r.g1.l > r.g0.l ? 0 : r.g0.x / r.g0.n};--b:${r.g1.x / r.g1.n}"></i></div>${r.lines.map((l, i) => `<div class="grn" style="--c:${l[0]};animation-delay:${0.6 + i * 0.18}s"><i></i><b>${l[1]}</b><span>${l[2]}</span><span class="gem">${l[3]}</span></div>`).join('')}</div>`;
export function carriere({ sheet, audio, marks, fmt, done, MARKS }) {
  const el = sheet('', { x: () => { el.remove(); done(); }, mk: () => { el.remove(); marks(); }, tr: v => { save.trail = v; persist(); audio.play('fit'); draw(); } }, 'car'); const draw = () => { const g = grade(); el.querySelector('.box').innerHTML = `<h2>Carrière</h2><div class="gr"><div class="grl"><b>Grade ${g.l}</b><span>${g.name}</span><em>${g.x} / ${g.n}</em></div><div class="grb"><i style="--a:0;--b:${g.x / g.n}"></i></div></div>
  <h3>Contrats du jour</h3><div class="ctr">${contracts().map(c => `<div class="${c.done ? 'on' : ''}"><span>${c.txt}</span><em>${c.done ? 'Rempli' : fmt(c.p) + ' / ' + fmt(c.n)}</em><u style="--k:${c.p / c.n}"></u></div>`).join('')}</div>
  <h3>Sillage</h3><div class="trs">${TRAIL_L.map(([id, n, l]) => { const T = TRAILS[id] || ['#444', '#222'], ok = g.l >= l; return `<button data-a="tr" data-v="${id}" ${ok ? '' : 'disabled'} class="${save.trail === id ? 'on' : ''}"><i style="background:linear-gradient(90deg,transparent,${T.join(',')})"></i><b>${n}</b><small>${ok ? '' : 'Grade ' + l}</small></button>`; }).join('')}</div>
  <h3>En chiffres</h3><div class="chf">${[[Math.floor(save.stats.t / 3600) + ' h ' + String(Math.floor(save.stats.t / 60) % 60).padStart(2, '0'), 'de jeu'], [fmt(save.stats.k), 'mécanismes'], [fmt(save.stats.b), 'boss'], [fmt(save.stats.g), 'dorés'], [fmt(save.stats.p), 'esquives parfaites'], [fmt(save.stats.v), 'pouvoirs'], [fmt(save.stats.s), 'meilleure série'], [save.stats.d >= 1e6 ? fmt(save.stats.d / 1e6) + ' M' : fmt(save.stats.d), 'dégâts'], [save.tour.w, save.tour.w > 1 ? 'sommets' : 'sommet']].map(q => `<div><b>${q[0]}</b>${q[1]}</div>`).join('')}</div>
  <div class="row"><button class="btn gh" data-a="mk">Poinçons (${MARKS.filter(m => save.marks[m.id]).length} sur ${MARKS.length})</button><button class="btn" data-a="x">Fermer</button></div>`; }; draw(); return el;
}
