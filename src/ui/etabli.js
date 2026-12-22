// L'établi : composer la montre de ses rêves, pièce par pièce, en direct sur la 3D.
import { SLOTS, SLOT, FAMS, FAM, FINISH, BASE, HARMO, harmony, reveColor, cleanName, reveKey } from '../sim/reve.js';
import { W } from '../sim/data.js';
export const PRICE = { ciel: 40, feu: 40, mer: 40, foudre: 60, or: 90 };
// W.reve suit toujours la montre composée par le joueur
export function syncReve(c) { c ||= BASE; W.reve.color = reveColor(c); W.reve.name = c.nom || 'Montre de rêve'; W.reve.special = SLOTS.lunette.p[c.lunette][0]; W.reve.desc = SLOTS.aiguilles.p[c.aiguilles][1]; W.reve.sdesc = SLOTS.lunette.p[c.lunette][1]; }
export function etabli({ save, persist, show, audio, h, click, screen, accent, fmt, back, wear, mark, fresh }) {
  const cfg = save.reve ||= { ...BASE }; let slot = 'aiguilles'; const own = id => id.endsWith('.atelier') || save.parts.includes(id), el = h('', 'pane etb'); screen(el); show.compose(cfg); show.show('reve'); show.rot = 0;
  const upd = () => { syncReve(cfg); show.compose(cfg); accent('reve'); persist(); };
  const draw = () => {
    const H = harmony(cfg), S = SLOTS[slot], tot = SLOT.length * 5, sc = el.querySelector('.tabs')?.scrollLeft || 0;
    el.innerHTML = `<div class="spin"></div><button class="back" data-a="back">Retour</button><div class="topr"><span class="gem">${fmt(save.rubis)}</span></div>
    <section class="bench"><header><input id="nom" maxlength="14" autocomplete="off" spellcheck="false" placeholder="Donne-lui un nom" aria-label="Nom de la montre" value="${cfg.nom}"><p>${save.parts.length} pièces trouvées sur ${tot}. Les boss et les mécanismes dorés en lâchent.</p></header>
    <div class="tabs">${[...SLOT, 'metal'].map(s => `<button data-a="slot" data-v="${s}" class="${s === slot ? 'on' : ''}">${s === 'metal' ? 'Métal' : SLOTS[s].name}${s !== 'metal' && FAM.some(f => fresh.has(s + '.' + f)) ? '<i></i>' : ''}</button>`).join('')}</div>
    ${slot === 'metal' ? `<h3>La couleur du boîtier</h3><div class="mets">${Object.entries(FINISH).map(([k, [n, c]]) => `<button data-a="metal" data-v="${k}" class="${cfg.metal === k ? 'on' : ''}"><i style="--m:${c}"></i>${n}</button>`).join('')}</div>` : `<h3>${S.what}</h3><div class="parts">${FAM.map(f => { const id = slot + '.' + f, [n, d] = S.p[f], o = own(id); return `<button data-a="${o ? 'part' : 'buy'}" data-v="${f}" style="--c:${FAMS[f].color}" class="${cfg[slot] === f ? 'on' : ''} ${o ? '' : 'no'}" ${o || save.rubis >= PRICE[f] ? '' : 'aria-disabled="true"'}><b>${n}${fresh.has(id) ? '<em>Nouveau</em>' : ''}</b><span>${d}</span>${o ? '' : `<u class="gem">${PRICE[f]}</u>`}</button>`; }).join('')}</div>`}
    <div class="harm" style="--c:${H.fam ? FAMS[H.fam].color : '#8a9690'}"><div class="hp6">${SLOT.map(s => `<i style="--c:${FAMS[cfg[s]].color}" class="${cfg[s] === H.fam ? 'on' : ''}"></i>`).join('')}</div><p>${H.lvl ? `<b>Harmonie ${FAMS[H.fam].name}, ${H.n} pièces.</b> ${HARMO[H.lvl - 1][1]}.` : 'Monte 2 pièces de la même couleur pour créer une harmonie.'}${H.lvl && H.lvl < 3 ? ` <span>${HARMO[H.lvl][0]} : ${HARMO[H.lvl][1].toLowerCase()}.</span>` : ''}</p></div>
    <div class="act">${save.wear === 'reve' ? '<button class="btn" data-a="play">Jouer avec</button>' : '<button class="btn" data-a="wear">Porter</button>'}<button class="btn gh" data-a="rnd">Surprends-moi</button></div></section>`;
    const tb = el.querySelector('.tabs'); tb.scrollLeft = sc; const on = tb.querySelector('.on'); if (on.offsetLeft + on.offsetWidth > tb.scrollLeft + tb.clientWidth || on.offsetLeft < tb.scrollLeft) tb.scrollLeft = on.offsetLeft - 20;
    const nm = el.querySelector('#nom'); nm.oninput = () => { cfg.nom = cleanName(nm.value); }; nm.onkeydown = e => { e.stopPropagation(); if (e.key === 'Enter') nm.blur(); }; nm.onchange = () => { nm.value = cfg.nom; upd(); audio.play('mark'); }; el._spin?.(el.querySelector('.spin'));
  };
  const fit = c => { upd(); show.clic(c); audio.play('fit'); if (harmony(cfg).lvl === 3) { audio.play('evo'); mark('harmonie'); } draw(); };
  click(el, { back, slot: v => { slot = v; for (const f of FAM) if (fresh.has(slot + '.' + f)) setTimeout(() => fresh.delete(v + '.' + f)); draw(); show.wh = 0; }, part: f => { cfg[slot] = f; fit(FAMS[f].color); }, metal: m => { cfg.metal = m; fit(FINISH[m][1]); },
    buy: (f, b) => { if (save.rubis < PRICE[f]) { b.classList.remove('nope'); void b.offsetWidth; b.classList.add('nope'); return; } if (b._ok !== 1) { b._ok = 1; b.querySelector('u').innerHTML = `Acheter pour ${PRICE[f]} ?`; return; } save.rubis -= PRICE[f]; save.parts.push(slot + '.' + f); cfg[slot] = f; audio.play('part'); fit(FAMS[f].color); },
    rnd: () => { const k = reveKey(cfg); for (let i = 0; i < 9 && reveKey(cfg) === k; i++) { for (const s of SLOT) { const o = FAM.filter(f => own(s + '.' + f)); cfg[s] = o[Math.random() * o.length | 0]; } const m = Object.keys(FINISH); cfg.metal = m[Math.random() * m.length | 0]; } show.wh = 1; fit(reveColor(cfg)); }, wear: () => { save.wear = 'reve'; persist(); audio.play('level'); wear(); draw(); }, play: () => back(true) });
  upd(); draw(); return { el, draw };
}
