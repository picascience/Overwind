// Clavier (positions physiques : ZQSD en AZERTY, WASD en QWERTY), souris, manette et tactile.
export class Input {
  constructor(el) {
    this.keys = {}; this.edge = {}; this.mouse = null; this.stick = null; this.aimS = null; this.touch = false; this.swap = -1; this.autoAim = false; this.pad = false; this.enabled = false; this.el = el; this.padPrev = {};
    addEventListener('keydown', e => { if (e.repeat) return; this.keys[e.code] = 1; this.edge[e.code] = 1; if (this.enabled && ['Enter', 'Backspace', 'Space', 'ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'Tab'].includes(e.code)) e.preventDefault(); this.onKey?.(e.code, e); });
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
    let sw = -1; for (let i = 0; i < 4; i++) if (!this.noNum && E['Digit' + (i + 1)] || E['swap' + i]) sw = i; if (this.wheel && n > 1) sw = (sim.active + this.wheel + n) % n; this.wheel = 0; if (E.Tab && n > 1) sw = (sim.active + 1) % n;
    const o = { mx, my, aim, fire: true, dash: !!(E.Space || E.dash), special: !!(E.KeyE || E.special), over: !!(E.KeyR || E.KeyF || E.ShiftLeft || E.over), swap: sw };
    this.pads().slice(0, 1).forEach(g => this.padIn(g, o, sim.me)); this.edge = {}; return o;
  }
  pads() { return [...(navigator.getGamepads?.() || [])].filter(g => g && g.connected && g.axes.length >= 2); }
  padIn(g, o, c) {
    const P = this.padPrev[g.index] ||= {}, dz = v => Math.abs(v) < 0.2 ? 0 : v, n = c.slots.length, x = dz(g.axes[0]), y = dz(g.axes[1]), b = i => g.buttons[i]?.pressed, ed = i => { const r = b(i) && !P[i]; P[i] = b(i); return r; }; if (x || y) { o.mx = x; o.my = y; this.pad = true; } const ax = dz(g.axes[2] || 0), ay = dz(g.axes[3] || 0); if (this.pad) o.aim = ax || ay ? Math.atan2(ay, ax) : null;
    if (ed(0) || ed(7)) o.dash = true; if (ed(2) || ed(6)) o.special = true; if (ed(3)) o.over = true; if (ed(5) && n > 1) o.swap = (c.active + 1) % n; if (ed(4) && n > 1) o.swap = (c.active + n - 1) % n; /* ce qui est déjà appuyé ne compte pas dans le menu qui s'ouvre */ P.mok = b(0); P.mno = b(1); P.mst = b(9); P.ml = x < -0.6 || b(14); P.mr = x > 0.6 || b(15); P.mu = y < -0.6 || b(12); P.md = y > 0.6 || b(13); if (ed(9)) this.onKey?.('Escape');
  }
  // manette dans les menus : renvoie gauche, droite, haut, bas ou valide
  padMenu() { for (const g of this.pads()) { const P = this.padPrev[g.index] ||= {}, b = i => g.buttons[i]?.pressed, x = g.axes[0], y = g.axes[1], now = { l: b(14) || x < -0.6, r: b(15) || x > 0.6, u: b(12) || y < -0.6, d: b(13) || y > 0.6, ok: b(0), no: b(1), st: b(9) }; let hit = null; for (const k in now) { if (now[k] && !P['m' + k]) hit = k; P['m' + k] = now[k]; } for (let i = 0; i < 10; i++) P[i] = b(i); if (hit) return hit; } return null; }
  // deux joueurs sur le même PC. J1 : ZQSD ; J2 : flèches ou manette
  readTwo(sim) {
    const k = this.keys, E = this.edge, pads = this.pads(), sw = (keys, c) => { let r = -1; keys.forEach((q, i) => { if (E[q] && i < c.slots.length) r = i; }); return r; }, [A, B] = sim.players;
    const a = { mx: (k.KeyD ? 1 : 0) - (k.KeyA ? 1 : 0), my: (k.KeyS ? 1 : 0) - (k.KeyW ? 1 : 0), aim: null, fire: true, dash: !!(E.Space || E.dash), special: !!(E.KeyE || E.special), over: !!(E.KeyR || E.KeyF || E.ShiftLeft || E.over), swap: sw(['Digit1', 'Digit2', 'Digit3', 'Digit4'], A) };
    if (a.swap < 0) for (let i = 0; i < 4; i++) if (E['swap' + i]) a.swap = i;
    const b = { mx: (k.ArrowRight ? 1 : 0) - (k.ArrowLeft ? 1 : 0), my: (k.ArrowDown ? 1 : 0) - (k.ArrowUp ? 1 : 0), aim: null, fire: true, dash: !!(E.Enter || E.NumpadEnter || E.Numpad0), special: !!(E.ShiftRight || E.Numpad1), over: !!(E.ControlRight || E.Numpad2 || E.Backspace), swap: sw(['Digit7', 'Digit8', 'Digit9', 'Digit0'], B) };
    this.pad = false; if (pads.length > 1) { this.padIn(pads[0], a, A); this.padIn(pads[1], b, B); } else if (pads[0]) this.padIn(pads[0], b, B); this.pad = false; this.wheel = 0; this.edge = {}; return [a, b];
  }
}
