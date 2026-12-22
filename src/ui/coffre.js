// Le coffre à remonter : une aiguille tourne, arrête-la dans la zone dorée. De l'adresse, pas du hasard.
import { art } from '../gfx/art.js';
const arc = (a, w, r) => { const p = q => { const t = (q - 90) * Math.PI / 180; return `${(100 + Math.cos(t) * r).toFixed(2)} ${(100 + Math.sin(t) * r).toFixed(2)}`; }; return `M${p(a - w)}A${r} ${r} 0 ${w > 90 ? 1 : 0} 1 ${p(a + w)}`; };
const GOLD = 17, SILVER = 52, SPEED = 205;
export function coffre({ h, screen, audio, open, info, mark, done, touch }) {
  const zone = 90 + Math.random() * 180, img = art('coffre'), el = h(`<h2>Remonte le coffre</h2><p class="cfp">${touch ? 'Touche l’écran' : 'Espace ou clic'} quand l’aiguille passe dans la zone dorée.</p>
    <div class="cfd">${img ? `<img src="${img}" alt="">` : ''}<svg viewBox="0 0 200 200" aria-hidden="true"><circle cx="100" cy="100" r="84" class="b"/>${[...Array(60)].map((_, i) => `<path d="M100 ${i % 5 ? 29 : 25}V34" transform="rotate(${i * 6} 100 100)" class="t"/>`).join('')}<path d="${arc(zone, SILVER, 84)}" class="s"/><path d="${arc(zone, GOLD, 84)}" class="g"/><g class="n"><path d="M97.500 116 99 22h2l1.500 94Z"/><circle cx="100" cy="100" r="7"/></g></svg></div>
    <div class="cfl"></div><button class="btn" data-stop>Arrêter</button>`, 'cards cof'); screen(el);
  const n = el.querySelector('.n'), t0 = performance.now(), btn = el.querySelector('[data-stop]'); let a = 0, last = t0, over = false, tk = 0, ended = false; btn.focus({ preventScroll: true });
  const loop = t => { if (over || !el.isConnected) return; a = (a + SPEED * Math.min(0.05, Math.max(0, t - last) / 1000)) % 360; last = t; n.setAttribute('transform', `rotate(${a.toFixed(2)} 100 100)`); const k = a / 30 | 0; if (k !== tk) { tk = k; audio.play('cran'); } requestAnimationFrame(loop); }; requestAnimationFrame(loop);
  const end = () => { if (ended || !over) return; ended = true; done(); };
  el._go = async () => {
    if (over) { if (el.classList.contains('fini')) end(); return; } if (performance.now() - t0 < 420) return; over = true; const d = Math.abs((a - zone + 540) % 360 - 180), k = d <= GOLD ? 3 : d <= SILVER ? 2 : 1, L = open(k);
    if (k === 3) mark('coffre'); el.classList.add('z' + k); audio.play(k === 3 ? 'coffre' : 'stamp'); el.querySelector('h2').textContent = k === 3 ? 'Au millimètre !' : k === 2 ? 'Bien visé' : 'De justesse'; el.querySelector('.cfp').textContent = `${k} pièce${k > 1 ? 's' : ''} pour toi`; btn.style.visibility = 'hidden';
    const box = el.querySelector('.cfl'), nap = t => new Promise(r => setTimeout(r, t)); await nap(420);
    for (const c of L) { if (!el.isConnected) return; const i = info(c), q = h(`<span class="pic">${i.pic}</span><span><small>${i.tag}</small><b>${i.n}</b><p>${i.d}</p></span>`, 'cfc'); q.style.setProperty('--c', i.col); box.append(q); audio.play('part'); await nap(330); }
    btn.textContent = 'Continuer'; btn.style.visibility = ''; btn.focus({ preventScroll: true }); el.classList.add('fini');
  };
  el.addEventListener('pointerdown', e => { if (!over) { e.preventDefault(); el._go(); } }); btn.addEventListener('click', () => el._go());
}
