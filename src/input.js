// Clavier (positions physiques : ZQSD en AZERTY, WASD en QWERTY), souris, manette et tactile.
export class Input {
  constructor(el) {
    this.keys = {}; this.edge = {}; this.mouse = null; this.stick = null; this.aimS = null; this.touch = false; this.swap = -1; this.autoAim = false; this.pad = false; this.enabled = false; this.el = el; this.padPrev = {};
    addEventListener('keydown', e => { if (e.repeat) return; this.keys[e.code] = 1; this.edge[e.code] = 1; if (this.enabled && ['Space', 'ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'Tab'].includes(e.code)) e.preventDefault(); this.onKey?.(e.code, e); });
    addEventListener('keyup', e => { this.keys[e.code] = 0; }); addEventListener('blur', () => { this.keys = {}; this.stick = this.aimS = null; this.onBlur?.(); });
    el.addEventListener('pointermove', e => { if (e.pointerType === 'mouse') { this.mouse = [e.clientX, e.clientY]; this.pad = false; } else this.move(e); }); el.addEventListener('pointerdown', e => { if (e.pointerType === 'mouse') { this.mouse = [e.clientX, e.clientY]; if (e.button === 2) this.edge.special = 1; if (e.button === 0) this.mdown = true; } else { this.setTouch(); e.preventDefault(); try { el.setPointerCapture(e.pointerId); } catch { } const L = e.clientX < innerWidth * 0.55; const s = { id: e.pointerId, x0: e.clientX, y0: e.clientY, x: e.clientX, y: e.clientY }; if (L && !this.stick) this.stick = s; else if (!this.aimS) this.aimS = s; } });
    const up = e => { this.mdown = false; if (this.stick?.id === e.pointerId) this.stick = null; if (this.aimS?.id === e.pointerId) this.aimS = null; }; el.addEventListener('pointerup', up); el.addEventListener('pointercancel', up); addEventListener('contextmenu', e => e.preventDefault()); el.addEventListener('wheel', e => { if (this.enabled && performance.now() - (this.wt || 0) > 130) { this.wt = performance.now(); this.wheel = Math.sign(e.deltaY); } }, { passive: true });
  }
  setTouch() { if (!this.touch) { this.touch = true; document.body.classList.add('touch'); } }
  move(e) { for (const s of [this.stick, this.aimS]) if (s && s.id === e.pointerId) { s.x = e.clientX; s.y = e.clientY; const d = Math.hypot(s.x - s.x0, s.y - s.y0), M = 58; if (d > M) { s.x0 += (s.x - s.x0) * (1 - M / d); s.y0 += (s.y - s.y0) * (1 - M / d); } } }
  press(k) { this.edge[k] = 1; }
  read(view, sim) {
    const k = this.keys, E = this.edge; let mx = (k.KeyD || k.ArrowRight ? 1 : 0) - (k.KeyA || k.ArrowLeft ? 1 : 0), my = (k.KeyS || k.ArrowDown ? 1 : 0) - (k.KeyW || k.ArrowUp ? 1 : 0), aim = null; const n = sim.slots.length;
    if (this.stick) { const dx = (this.stick.x - this.stick.x0) / 46, dy = (this.stick.y - this.stick.y0) / 46; if (Math.hypot(dx, dy) > 0.18) { mx = dx; my = dy; } }
    if (this.aimS) { const dx = this.aimS.x - this.aimS.x0, dy = this.aimS.y - this.aimS.y0; if (Math.hypot(dx, dy) > 14) aim = Math.atan2(dy, dx); }
    else if (!this.touch && this.mouse && !this.autoAim && !this.pad) { const g = view.groundAt(this.mouse[0] / innerWidth * 2 - 1, 1 - this.mouse[1] / innerHeight * 2); if (g) aim = Math.atan2(g.z - sim.p.y, g.x - sim.p.x); }
    let sw = -1; for (let i = 0; i < 4; i++) if (E['Digit' + (i + 1)] || E['swap' + i]) sw = i; if (this.wheel && n > 1) sw = (sim.active + this.wheel + n) % n; this.wheel = 0; if (E.Tab && n > 1) sw = (sim.active + 1) % n;
    const o = { mx, my, aim, fire: true, dash: !!(E.Space || E.dash), special: !!(E.KeyE || E.special), over: !!(E.KeyR || E.KeyF || E.ShiftLeft || E.over), swap: sw };
    const gp = navigator.getGamepads?.(); for (const g of gp || []) if (g && g.connected && g.axes.length >= 2) { const dz = v => Math.abs(v) < 0.2 ? 0 : v; const x = dz(g.axes[0]), y = dz(g.axes[1]), b = i => g.buttons[i]?.pressed, ed = i => { const r = b(i) && !this.padPrev[i]; this.padPrev[i] = b(i); return r; }; if (x || y) { o.mx = x; o.my = y; this.pad = true; } const ax = dz(g.axes[2] || 0), ay = dz(g.axes[3] || 0); if (this.pad) o.aim = ax || ay ? Math.atan2(ay, ax) : null; if (ed(0) || ed(7)) o.dash = true; if (ed(2) || ed(6)) o.special = true; if (ed(3)) o.over = true; if (ed(5) && n > 1) o.swap = (sim.active + 1) % n; if (ed(4) && n > 1) o.swap = (sim.active + n - 1) % n; if (ed(9)) this.onKey?.('Escape'); break; }
    this.edge = {}; return o;
  }
}
