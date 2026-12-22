// Le mode photo : la partie est figée, on tourne autour de la scène, et on garde l'image.
import { ICON } from './icons.js';
export function photo({ h, screen, click, audio, view, canvas, done, touch, pop }) {
  const f = view.focus, P = view.photo = { a: 0.35, e: 0.62, d: 15, x: view.sim.p.x, y: view.sim.p.y, h: 1 }, el = h(`<div class="phg"></div><p class="php">${touch ? 'Un doigt pour tourner, deux pour zoomer' : 'Glisse pour tourner, clic droit pour déplacer, molette pour zoomer'}</p><div class="row"><button class="btn" data-a="snap">Prendre la photo</button><button class="btn gh" data-a="low">Au ras du sol</button><button class="btn gh" data-a="top">D’en haut</button><button class="btn gh" data-a="back">Retour</button></div>`, 'pho'); screen(el);
  const g = el.firstChild, pt = new Map(), cl = (v, a, b) => Math.max(a, Math.min(b, v)), zoom = k => { P.d = cl(P.d * k, 5, 55); }, gap = () => { const [a, b] = [...pt.values()]; return Math.hypot(a[0] - b[0], a[1] - b[1]); }, move = (dx, dy) => { const k = P.d * 0.0016, c = Math.cos(P.a), s = Math.sin(P.a); P.x = cl(P.x - (dx * c + dy * s) * k, -30, 30); P.y = cl(P.y - (dy * c - dx * s) * k, -30, 30); };
  g.onwheel = e => { e.preventDefault(); zoom(Math.exp(e.deltaY * 0.0011)); }; g.oncontextmenu = e => e.preventDefault();
  g.onpointerdown = e => { if (e.isPrimary) pt.clear(); pt.set(e.pointerId, [e.clientX, e.clientY, e.button]); try { g.setPointerCapture(e.pointerId); } catch { } };
  g.onpointermove = e => { const o = pt.get(e.pointerId); if (!o) return; const d0 = pt.size > 1 ? gap() : 0, dx = e.clientX - o[0], dy = e.clientY - o[1]; o[0] = e.clientX; o[1] = e.clientY; if (pt.size > 1) { const d1 = gap(); if (d1 > 5) zoom(d0 / d1); move(dx / 2, dy / 2); return; } if (o[2] === 2) return move(dx, dy); P.a -= dx * 0.006; P.e = cl(P.e + dy * 0.005, 0.1, 1.5); };
  g.onpointerup = g.onpointercancel = g.onlostpointercapture = e => pt.delete(e.pointerId);
  const say = t => { const q = el.querySelector('.php'); q.textContent = t; };
  click(el, {
    back: () => { view.photo = null; done(); }, low: () => { P.e = 0.16; P.d = Math.min(P.d, 13); }, top: () => { P.e = 1.45; P.d = 26; },
    snap: () => {
      view.snap(); view.render(); const W = canvas.width, H = canvas.height, c = document.createElement('canvas'), x = c.getContext('2d'); c.width = W; c.height = H; x.drawImage(canvas, 0, 0); audio.play('photo'); el.classList.remove('fl'); void el.offsetWidth; el.classList.add('fl');
      const s = Math.max(14, Math.round(Math.min(W, H) * 0.036)); x.font = `650 ${s}px "Jost Variable", Futura, sans-serif`; x.textAlign = 'right'; x.textBaseline = 'alphabetic'; x.shadowColor = 'rgba(0,0,0,.7)'; x.shadowBlur = s * 0.5; x.fillStyle = '#fff'; x.fillText('OVERWIND', W - s, H - s); x.shadowBlur = 0;
      c.toBlob(async b => { if (!b) return say('Le navigateur refuse d’enregistrer l’image.'); const name = 'overwind-photo.png'; try { const file = new File([b], name, { type: 'image/png' }); if (touch && navigator.canShare?.({ files: [file] })) { await navigator.share({ files: [file] }); return say('Belle photo !'); } } catch (e) { if (e?.name === 'AbortError') return; } const a = document.createElement('a'), u = URL.createObjectURL(b); a.href = u; a.download = name; a.click(); setTimeout(() => URL.revokeObjectURL(u), 5000); say('Photo enregistrée dans tes téléchargements.'); }, 'image/png');
    },
  }); return el;
}
