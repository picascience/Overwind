// Dans la page (?debug&bot) : await import('/tools/tour-page.js') puis drive(). Monte la tour en passant par les vrais écrans.
await import('/tools/autotest.js'); window.DEAD = []; setInterval(() => { const s = OW.sim; if (s?.dead && s.ms?.asc && !s._l) { s._l = 1; DEAD.push([s.ms.name, s.ms.kind, Math.round(s.clock), s.p.max, Object.keys(s.me.legs).join(), Object.keys(s.me.rel).join()]); } }, 20);
window.LOG = []; const nap = t => new Promise(r => setTimeout(r, t)), rnd = L => L[Math.random() * L.length | 0];
window.drive = async (god = true, until = () => false) => {
  window.halt = false; let last = '', same = 0;
  for (; !window.halt && !until();) {
    const el = document.querySelector('#ui').lastElementChild, st = OW.state, sig = st + '|' + (el?.className || '') + '|' + (el?.querySelector('h2')?.textContent || ''); if (sig !== last) { LOG.push(sig); last = sig; same = 0; } else same++;
    if (st !== 'map' && OW.sim && !OW.sim.ms?.end && !OW.sim.dead && st === 'play') { if (god) OW.sim.p.hp = OW.sim.p.max; OW.run(120); await nap(1); if (same > 1500) return LOG.push('BLOQUÉ ' + sig); continue; }
    if (st === 'coffre' || st === 'cards') { await nap(200); continue; }
    if (st !== 'map' || !el) { OW.run(20); await nap(200); if (same > 80) return LOG.push('BLOQUÉ ' + sig); continue; }
    await nap(360); if (same > 12) return LOG.push('BLOQUÉ ' + sig);
    if (el.classList.contains('cards')) el._pick?.(Math.random() * el.querySelectorAll('.card').length | 0);
    else if (el.classList.contains('cart')) { rnd([...el.querySelectorAll('.nd.ok')]).click(); await nap(30); el.querySelector('.aft [data-a=go]')?.click(); }
    else if (el.classList.contains('cpt')) { const b = el.querySelector('.art:not(:disabled)'); b && same < 5 ? b.click() : el.querySelector('[data-a=out]').click(); }
    else if (el.querySelector('.opts')) rnd([...el.querySelectorAll('.opts button:not(:disabled)')]).click();
    else if (el.querySelector('[data-a=re]')) return LOG.push('FIN ' + el.innerText.replace(/\s+/g, ' ').slice(0, 300));
  }
};
