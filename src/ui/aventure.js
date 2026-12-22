// La carte de l'aventure : six mondes, trente missions, et le monde choisi qui tourne derrière.
import { WORLDS, WD } from '../sim/worlds.js'; import { MISSIONS, chTxt } from '../sim/missions.js'; import { starCount } from '../carriere.js'; import { W } from '../sim/data.js'; import { art } from '../gfx/art.js';
export const STAR = `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m12 2 2.900 6.600 7.100.700-5.400 4.700 1.600 7L12 17.300 5.800 21l1.600-7L2 9.300l7.100-.700Z" fill="currentColor"/></svg>`;
const R = ['I', 'II', 'III', 'IV', 'V'];
export const wonM = (save, id) => !!save.stars[id]?.[0];
export const openW = (save, w) => w.i === 0 || wonM(save, WORLDS[w.i - 1].id + 5);
export const openM = (save, m) => openW(save, WD[m.w]) && (m.i === 1 || wonM(save, m.w + (m.i - 1)));
export const nextM = save => MISSIONS.find(m => openM(save, m) && !wonM(save, m.id));
export function aventure({ save, persist, h, click, screen, audio, title, play, free, scene, accent, sel, thumb }) {
  let cur = sel ? MISSIONS.find(m => m.id === sel) : nextM(save) || MISSIONS.find(m => m.w === save.world) || MISSIONS[0], w = WD[cur.w]; const el = h('', 'map'); screen(el);
  const stars = (m, x = '') => `<span class="st3 ${x && 'mx'}">${[0, 1, 2].map(i => `<i class="${save.stars[m.id + x]?.[i] ? 'on' : ''}">${STAR}</i>`).join('')}</span>`;
  const draw = () => {
    const ow = openW(save, w); accent(w.color); el.style.setProperty('--w', w.color);
    el.innerHTML = `<button class="back" data-a="back">Menu</button><div class="topr"><span class="sts">${STAR}${starCount()} / ${MISSIONS.length * 3}</span></div>
    <nav class="wl">${WORLDS.map(q => `<button data-a="w" data-v="${q.id}" class="${q === w ? 'on' : ''} ${openW(save, q) ? '' : 'lock'}" style="--c:${q.color};--a:${q.themes[0].a};--b:${q.themes[0].b}"><i${art('carte-' + q.id) ? ` style="background:center/cover url(${art('carte-' + q.id)})"` : ''}></i><b>${q.name}</b><small>${openW(save, q) ? starCount(q.id) + ' / 15' : 'Fermé'}</small></button>`).join('')}</nav>
    <section class="wm"><h2>${w.name}</h2><p>${w.trait}</p>${ow ? '' : `<p class="lk">Termine la mission V ${('de ' + WORLDS[w.i - 1].name[0].toLowerCase() + WORLDS[w.i - 1].name.slice(1)).replace('de le ', 'du ')} pour ouvrir ce monde.</p>`}
    <div class="ml">${MISSIONS.filter(m => m.w === w.id).map(m => { const ok = openM(save, m), on = m === cur && ok; return `<div class="mi ${on ? 'on' : ''} ${ok ? '' : 'lock'} ${m.kind === 'boss' || m.kind === 'rush' ? 'bs' : ''}"><button data-a="m" data-v="${m.id}" ${ok ? '' : 'disabled'}><em>${R[m.i - 1]}</em><b>${m.name}</b>${stars(m)}</button>${on ? `<div class="md"><p>${m.txt}</p><ul><li class="${save.stars[m.id]?.[1] ? 'on' : ''}">${STAR}Garde ton dernier remontage</li><li class="${save.stars[m.id]?.[2] ? 'on' : ''}">${STAR}${chTxt(m.ch)}</li></ul><div class="go"><button class="btn" data-a="go">Jouer</button>${wonM(save, m.id) ? `<button class="btn gh mai" data-a="mai">Version Maître ${stars(m, 'x')}</button>` : ''}${m.kit.length ? `<span class="kit">${m.kit.map(k => `<img src="${thumb(k.slice(0, -1))}" alt="${W[k.slice(0, -1)].name}">`).join('')}<small>prêtée${m.kit.length > 1 ? 's' : ''} pour la mission</small></span>` : ''}</div></div>` : ''}</div>`; }).join('')}</div>
    ${ow ? '<button class="lnk" data-a="free">Douze heures dans ce monde <small>partie libre</small></button>' : ''}</section>`;
    const wl = el.querySelector('.wl'), wo = wl.querySelector('.on'); if (wo && wl.scrollWidth > wl.clientWidth) wl.scrollLeft = wo.offsetLeft - (wl.clientWidth - wo.offsetWidth) / 2;
  };
  click(el, { back: title, w: v => { if (WD[v] === w) return; w = WD[v]; const L = MISSIONS.filter(m => m.w === v); cur = L.find(m => openM(save, m) && !wonM(save, m.id)) || L[0]; audio.play('swap'); audio.ambient(v); scene(w); draw(); }, m: v => { const m = MISSIONS.find(q => q.id === v); if (m === cur) return play(m); cur = m; audio.play('tap'); draw(); }, go: () => play(cur), mai: () => play(cur, true), free: () => { save.world = w.id; persist(); free(); } });
  scene(w); draw(); audio.ambient(w.id);
}
