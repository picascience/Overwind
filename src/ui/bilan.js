// Le bilan à plusieurs : qui a fait quoi, avec quelle montre, et qui a été le plus utile.
const G = (c, k) => k === 'kills' || k === 'saves' || k === 'falls' ? c[k] || 0 : k === 'dmg' ? Math.max(c.st?.dmg || 0, Object.values(c.dmgBy || {}).reduce((a, b) => a + b, 0)) : c.st?.[k] || 0;
// ce qui compte dans l'utilité : la part de chacun dans le total de l'équipe
const USE = [['dmg', 40], ['kills', 15], ['boss', 15], ['saves', 12], ['combo', 10], ['pick', 8]];
export function utility(pl) {
  const r = pl.map(() => 0); let w = 0; for (const [k, p] of USE) { const t = pl.reduce((a, c) => a + G(c, k), 0); if (!t) continue; w += p; pl.forEach((c, i) => { r[i] += p * G(c, k) / t; }); }
  const f = pl.map((c, i) => Math.max(0, r[i] / (w || 1) * (1 - 0.05 * Math.min(6, G(c, 'falls'))))), s = f.reduce((a, b) => a + b, 0) || 1; return f.map(v => v / s);
}
const TITLES = [
  ['dmg', 'Marteau-pilon', 'le plus de dégâts'], ['kills', 'Moissonneuse', 'le plus de mécanismes arrêtés'], ['boss', 'Tombeur de boss', 'le plus de dégâts sur les boss'], ['saves', 'Remontoir en or', 'le plus de remontages'],
  ['combo', 'Roi des combos', 'le plus de combos'], ['pick', 'Aimant à pièces', 'le plus de ramassages'], ['perf', 'Réflexes d’acier', 'le plus d’esquives parfaites'], ['big', 'Coup du siècle', 'le plus gros coup'], ['spec', 'Doigt sur le bouton', 'le plus de pouvoirs'], ['took', 'Paratonnerre', 'a encaissé le plus de dégâts'],
];
// un titre différent pour chacun : celui où il dépasse le plus les autres
export function titles(pl) {
  const C = []; for (const [k, n, d] of TITLES) pl.forEach((c, i) => { const v = G(c, k), o = pl.filter(q => q !== c).map(q => G(q, k)), m = Math.max(...o); if (v > m) C.push({ i, n, d, s: Math.min(3, v / Math.max(m, v / 3)) * (k === 'took' || k === 'spec' ? 0.6 : 1) }); });
  C.sort((a, b) => b.s - a.s); const out = [], used = new Set(); for (const c of C) if (!out[c.i] && !used.has(c.n)) { out[c.i] = c; used.add(c.n); } return pl.map((_, i) => out[i] || { n: 'Bonne pièce', d: 'l’équipe tourne grâce à ça' });
}
export const topWatch = c => { const l = Object.entries(c.dmgBy || {}).sort((a, b) => b[1] - a[1]), t = l.reduce((a, q) => a + q[1], 0); return l[0] ? { id: l[0][0], k: l[0][1] / t } : { id: c.slots[0]?.id || 'emeraude', k: 0 }; };
const short = v => v >= 1e6 ? (v / 1e6).toFixed(1).replace('.', ',') + ' M' : v >= 1e4 ? Math.round(v / 1000) + ' k' : v >= 1000 ? (v / 1000).toFixed(1).replace('.', ',') + ' k' : String(Math.round(v));
const ROWS = [['dmg', 'Dégâts'], ['boss', 'Dégâts aux boss'], ['kills', 'Mécanismes'], ['big', 'Plus gros coup'], ['combo', 'Combos'], ['perf', 'Esquives parfaites'], ['spec', 'Pouvoirs lancés'], ['pick', 'Ramassages'], ['saves', 'Remontages'], ['took', 'Dégâts encaissés', 1], ['falls', 'Arrêts', 1]];
export function bilan(pl, { thumb, W, PCOL, me }) {
  const u = utility(pl), T = titles(pl), best = u.indexOf(Math.max(...u)), n = pl.length, nm = (c, i) => `${c.name}${i === me ? ' <small>(toi)</small>' : ''}`, wn = (c, id) => id === 'reve' ? c.reve?.nom || 'Montre de rêve' : W[id]?.name || '';
  return { best, html: `<section class="cmp" style="--n:${n}"><div class="mvp" style="--c:${PCOL[pl[best].i]}"><img src="${thumb(topWatch(pl[best]).id, pl[best].reve)}" alt=""><div><small>Montre du match</small><b>${pl[best].name}</b><span>${Math.round(u[best] * 100)} % de l’utilité de l’équipe</span></div></div>
    <div class="use" role="img" aria-label="Part d’utilité de chacun">${pl.map((c, i) => `<i style="--c:${PCOL[c.i]};flex-grow:${Math.max(0.02, u[i])}">${u[i] > 0.12 ? Math.round(u[i] * 100) + ' %' : ''}</i>`).join('')}</div>
    <div class="who">${pl.map((c, i) => { const w = topWatch(c); return `<div style="--c:${PCOL[c.i]}"><b>${nm(c, i)}</b><em>${T[i].n}</em><small>${T[i].d}</small><p><img src="${thumb(w.id, c.reve)}" alt=""><span>${wn(c, w.id)}<small>${w.k ? Math.round(w.k * 100) + ' % de ses dégâts' : 'n’a pas eu le temps'}</small></span></p></div>`; }).join('')}</div>
    <table><thead><tr><th></th>${pl.map(c => `<th style="color:${PCOL[c.i]}">${c.name}</th>`).join('')}</tr></thead><tbody>${ROWS.map(([k, l, low]) => { const v = pl.map(c => G(c, k)), top = low ? Math.min(...v) : Math.max(...v), eq = v.every(q => Math.round(q) === Math.round(v[0])); return eq && !Math.round(v[0]) ? '' : `<tr><th>${l}</th>${v.map((q, i) => `<td${!eq && q === top ? ` class="top" style="--c:${PCOL[pl[i].i]}"` : ''}>${short(q)}</td>`).join('')}</tr>`; }).join('')}</tbody></table></section>` };
}
