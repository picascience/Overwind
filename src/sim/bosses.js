// Les boss. Chacun enchaîne des motifs lisibles, toujours annoncés au sol.
import { ARENA_R } from './data.js';
const TAU = Math.PI * 2;
const ring = (s, e, n, sp, off = 0) => { for (let i = 0; i < n; i++) s.bullet(e.x, e.y, off + i / n * TAU, sp, e.dmg * 0.65); s.emit('shoot', { x: e.x, y: e.y, big: 1 }); };
const turn = (a, b, k) => { let d = (b - a) % TAU; if (d > Math.PI) d -= TAU; if (d < -Math.PI) d += TAU; return a + d * k; };

export function bossAI(s, e, dt, dx, dy, d, ang) {
  e.t -= dt; e.tt = (e.tt || 0) - dt; const rage = e.hp < e.max * 0.5; e.rage = rage;
  if (rage && !e.raged) { e.raged = true; s.emit('rage', { x: e.x, y: e.y }); if (e.type === 'b12') s.haz.length = 0; e.init = false; }
  AI[e.type](s, e, dt, dx, dy, d, ang, rage);
}
const AI = {
  // la Grande Chaîne : poursuit, s'enroule autour de toi, puis fonce
  bc(s, e, dt, dx, dy, d, ang, rage) {
    const v = e.spd * (rage ? 1.3 : 1), go = (a, k, sp) => { e.a = turn(e.a, a, Math.min(1, dt * k)); e.x += Math.cos(e.a) * sp * dt; e.y += Math.sin(e.a) * sp * dt; }; e.ph += dt * 4;
    if (e.st === 0) { go(ang + Math.sin(e.ph * 0.6) * 0.9, 2.6, v); if (e.tt <= 0) { e.tt = rage ? 0.55 : 0.8; const L = s.enemies.filter(q => q.host === e), q = L[s.r(L.length) | 0]; if (q) { const b = Math.atan2(s.p.y - q.y, s.p.x - q.x); for (const o of [-0.16, 0.16]) s.bullet(q.x, q.y, b + o, 9.5, e.dmg * 0.6); s.emit('shoot', { x: q.x, y: q.y }); } } if (e.t <= 0) { e.k = ((e.k ?? -1) + 1) % 2; e.st = e.k ? 2 : 1; e.t = e.k ? 0.9 : 4.6; e.n = rage ? 4 : 3; e.dir = Math.sin(e.a - ang) > 0 ? 1 : -1; if (e.k) s.emit('charge', { big: 1, x: e.x, y: e.y }); } }
    else if (e.st === 1) { const R = 8.5, tx = d > R ? 0.55 : 1.9; go(ang + e.dir * tx, 6, v * 1.75); if (e.tt <= 0) { e.tt = rage ? 0.19 : 0.28; const L = s.enemies.filter(q => q.host === e), q = L[(e.i2 = ((e.i2 || 0) + 5)) % (L.length || 1)]; if (q) { s.bullet(q.x, q.y, Math.atan2(s.p.y - q.y, s.p.x - q.x), 7, e.dmg * 0.55); s.emit('shoot', { x: q.x, y: q.y }); } } if (e.t <= 0) { e.st = 0; e.t = 2.6; } }
    else if (e.st === 2) { e.a = turn(e.a, ang, Math.min(1, dt * 8)); if (e.t <= 0) { e.st = 3; e.t = 1.5; } }
    else { e.x += Math.cos(e.a) * 27 * dt; e.y += Math.sin(e.a) * 27 * dt; if (Math.hypot(e.x, e.y) > ARENA_R - e.r - 0.2 || e.t <= 0) { const l = Math.min(1, (ARENA_R - e.r - 0.4) / Math.hypot(e.x, e.y)); e.x *= l; e.y *= l; s.emit('impact', { x: e.x, y: e.y }); ring(s, e, rage ? 14 : 9, 8, s.r(1)); if (--e.n > 0) { e.st = 2; e.t = 0.5; } else { e.st = 0; e.t = 3.2; } } }
  },
  // le Marteau-Pilon : saute, écrase, et fait pleuvoir les marteaux
  bf(s, e, dt, dx, dy, d, ang, rage) {
    e.ph += dt * 2; if (e.st < 2) e.a = turn(e.a, ang, Math.min(1, dt * 4));
    if (e.st === 0) { e.z = 0; if (d > 4) { e.x += dx / d * e.spd * dt; e.y += dy / d * e.spd * dt; } if (e.t <= 0) { e.k = ((e.k ?? -1) + 1) % 3; e.n = e.k === 0 ? (rage ? 4 : 3) : e.k === 1 ? (rage ? 16 : 11) : 1; e.st = e.k === 0 ? 1 : e.k === 1 ? 3 : 4; e.t = e.k === 0 ? 0.35 : 0.3; if (e.k === 2) { e.sa = ang; const n = rage ? 5 : 3; for (let i = 0; i < n; i++) s.haz.push({ k: 'sector', x: e.x, y: e.y, r: 24, a: ang + i / n * TAU, ha: 0.3, t: 0, warn: 1.25, life: 1, dmg: e.dmg }); if (rage) for (let i = 0; i < n; i++) s.haz.push({ k: 'sector', x: e.x, y: e.y, r: 24, a: ang + (i + 0.5) / n * TAU, ha: 0.3, t: -0.8, warn: 1.25, life: 1, dmg: e.dmg }); e.t = rage ? 2.6 : 1.9; } } }
    else if (e.st === 1) { if (e.t <= 0) { const q = Math.min(d, 15); e.x0 = e.x; e.y0 = e.y; e.x1 = e.x + dx / d * q + s.p.vx * 0.35; e.y1 = e.y + dy / d * q + s.p.vy * 0.35; const l = Math.hypot(e.x1, e.y1); if (l > 26) { e.x1 *= 26 / l; e.y1 *= 26 / l; } e.st = 2; e.T = e.t = rage ? 0.75 : 0.95; s.haz.push({ k: 'blast', x: e.x1, y: e.y1, r: 5.4, t: 0, warn: e.T, life: 1, dmg: e.dmg }); s.emit('charge', { big: 1, x: e.x, y: e.y }); } }
    else if (e.st === 2) { const k = 1 - Math.max(0, e.t) / e.T; e.x = e.x0 + (e.x1 - e.x0) * k; e.y = e.y0 + (e.y1 - e.y0) * k; e.z = Math.sin(k * Math.PI) * 9; if (e.t <= 0) { e.z = 0; s.emit('impact', { x: e.x, y: e.y }); s.emit('slam', { x: e.x, y: e.y, r: 6, a: 0, ha: 3.14 }); ring(s, e, rage ? 20 : 13, 8.5, s.r(1)); if (--e.n > 0) { e.st = 1; e.t = 0.32; } else { e.st = 0; e.t = 1.9; } } }
    else if (e.st === 3) { if (e.t <= 0) { const p = s.p, a = s.r(TAU), q = e.n % 3 ? s.r(2, 9) : 0; s.haz.push({ k: 'blast', fx: 'marteau', x: p.x + p.vx * 0.4 + Math.cos(a) * q, y: p.y + p.vy * 0.4 + Math.sin(a) * q, r: 3.4, t: 0, warn: 1, life: 1, dmg: e.dmg * 0.9 }); e.t = rage ? 0.17 : 0.26; if (--e.n <= 0) { e.st = 0; e.t = 2; } } }
    else if (e.t <= 0) { e.st = 0; e.t = 1.4; }
  },
  // la Grande Horloge : ne bouge pas, sonne, appelle du renfort, puis repart
  horloge(s, e, dt, dx, dy, d, ang, rage) {
    e.a = -Math.PI / 2; e.ph += dt * (rage ? 4 : 2.6); e.left = (e.left ?? 26) - dt; if (e.left <= 0) { s.clockGo(e); return; }
    if (e.st === 0 && e.t <= 0) { e.k = ((e.k ?? -1) + 1) % 2; e.st = 1; e.n = e.k ? 1 : Math.min(6, 2 + (s.hour >> 1)); s.haz.push({ k: 'blast', x: e.x, y: e.y, r: 6.2, t: 0, warn: 1, life: 1, dmg: e.dmg }); e.t = 1; }
    else if (e.st === 1 && e.t <= 0) {
      s.emit('bell', { x: e.x, y: e.y });
      if (e.k) { const n = 4 + Math.min(5, s.hour >> 1); for (let i = 0; i < n; i++) { const b = i / n * TAU; s.spawn(s.pick(), e.x + Math.cos(b) * 4.5, e.y + Math.sin(b) * 4.5, 0.9); } } else ring(s, e, rage ? 14 : 10, 7.5, e.n * 0.31);
      if (--e.n <= 0) { e.st = 0; e.t = rage ? 1.6 : 2.4; } else e.t = rage ? 0.45 : 0.6;
    }
  },
  // roule, charge, rebondit sur la lunette
  b3(s, e, dt, dx, dy, d, ang, rage) {
    if (e.st === 0) { e.a = turn(e.a, ang, Math.min(1, dt * 4)); e.x += Math.cos(e.a) * e.spd * dt; e.y += Math.sin(e.a) * e.spd * dt; e.ph += dt * 1.6; if (e.t <= 0) { e.st = 1; e.t = 0.85; e.n = rage ? 5 : 3; s.emit('charge', { big: 1, x: e.x, y: e.y }); } }
    else if (e.st === 1) { e.ph += dt * 9; if (e.t > 0.25) e.a = turn(e.a, ang, Math.min(1, dt * 9)); if (e.t <= 0) { e.st = 2; e.t = 3; } }
    else if (e.st === 2) {
      e.ph += dt * 9; const v = rage ? 27 : 23; e.x += Math.cos(e.a) * v * dt; e.y += Math.sin(e.a) * v * dt;
      if (Math.hypot(e.x, e.y) > ARENA_R - e.r - 0.1) { const l = (ARENA_R - e.r - 0.3) / Math.hypot(e.x, e.y); e.x *= l; e.y *= l; s.emit('impact', { x: e.x, y: e.y }); ring(s, e, rage ? 14 : 9, 8, s.r(1)); e.a = Math.atan2(s.p.y - e.y, s.p.x - e.x); if (--e.n <= 0) { e.st = 3; e.t = 1.7; } else { e.st = 1; e.t = rage ? 0.42 : 0.55; } }
    } else { e.ph += dt * 0.6; if (e.t <= 0) { for (let i = 0; i < (rage ? 6 : 4); i++) s.spawn('gear', e.x + s.r(-4, 4), e.y + s.r(-4, 4)); e.st = 0; e.t = 2; } }
  },
  // balancier : secteurs au sol, saut, spirale
  b6(s, e, dt, dx, dy, d, ang, rage) {
    e.ph += dt * 2.2;
    if (e.st === 0) { e.a = ang; if (d > 5) { e.x += dx / d * e.spd * dt; e.y += dy / d * e.spd * dt; } if (e.t <= 0) { e.k = ((e.k ?? -1) + 1) % 3; e.st = e.k + 1; e.t = 0; e.n = 0; } }
    else if (e.st === 1) { // trois coups
      if (e.t <= 0) { if (e.n >= (rage ? 5 : 3)) { e.st = 0; e.t = 1.3; return; } const w = rage ? 0.62 : 0.8; s.haz.push({ k: 'sector', x: e.x, y: e.y, a: ang + (e.n % 2 ? 0.35 : -0.35), ha: 0.95, r: 14, t: 0, warn: w, life: 1, dmg: e.dmg }); e.a = ang; e.n++; e.t = w + 0.12; }
    } else if (e.st === 2) { // spirale
      if (e.n === 0) { e.n = 1; e.tm = 3.4; } e.tm -= dt; if (e.tt <= 0) { e.tt = rage ? 0.09 : 0.13; e.sp = (e.sp || 0) + 0.37; for (let i = 0; i < 3; i++) s.bullet(e.x, e.y, e.sp + i / 3 * TAU, 8, e.dmg * 0.6); s.emit('shoot', { x: e.x, y: e.y }); } if (e.tm <= 0) { e.st = 0; e.t = 1.2; }
    } else if (e.st === 3) { // saut
      if (e.n === 0) { e.n = 1; e.jn = (e.jn || 0) + 1; e.t = 0.95; const l = Math.hypot(s.p.x, s.p.y), m = l > 25 ? 25 / l : 1; e.tx = s.p.x * m; e.ty = s.p.y * m; e.sx = e.x; e.sy = e.y; s.haz.push({ k: 'blast', x: e.tx, y: e.ty, r: 5.4, t: 0, warn: 0.95, life: 1, dmg: e.dmg }); }
      const k = 1 - Math.max(0, e.t) / 0.95; e.x = e.sx + (e.tx - e.sx) * k; e.y = e.sy + (e.ty - e.sy) * k; e.z = Math.sin(k * Math.PI) * 6;
      if (e.t <= 0) { e.z = 0; ring(s, e, rage ? 18 : 12, 7.5); if (rage && e.jn % 3) e.n = 0; else { e.jn = 0; e.st = 0; e.t = 1.4; } }
    }
  },
  // cristal : téléportation, croix laser, tapis d'impacts
  b9(s, e, dt, dx, dy, d, ang, rage) {
    e.ph += dt * (e.st === 2 ? 4 : 1.2); e.a = ang;
    if (e.st === 0 && e.t <= 0) { e.k = ((e.k ?? -1) + 1) % 3; e.st = 1; e.t = 0.5; const b = s.r(TAU), q = s.r(5, 17); s.emit('blink', { x: e.x, y: e.y }); e.x = Math.cos(b) * q; e.y = Math.sin(b) * q; e.trail.length = 0; s.emit('blink', { x: e.x, y: e.y }); if (Math.hypot(s.p.x - e.x, s.p.y - e.y) < 6) { e.x = -s.p.x * 0.5; e.y = -s.p.y * 0.5 - 7; } }
    else if (e.st === 1 && e.t <= 0) {
      if (e.k === 0) { const n = rage ? 6 : 4, sp = (s.r() < 0.5 ? -1 : 1) * (rage ? 0.62 : 0.55), o = ang + Math.PI / n; for (let i = 0; i < n; i++) s.haz.push({ k: 'beam', src: e, x: e.x, y: e.y, a: o + i / n * TAU, len: 60, w: 0.9, spin: sp, t: 0, warn: 1.1, life: 3.6, dmg: e.dmg }); e.st = 2; e.t = 4.9; }
      else if (e.k === 1) { e.st = 3; e.t = 2.6; e.tt = 0; } else { e.st = 4; e.t = 2.8; e.tt = 0; }
    } else if (e.st === 2 && e.t <= 0) { e.st = 0; e.t = 0.6; }
    else if (e.st === 3) { if (e.tt <= 0) { e.tt = rage ? 0.36 : 0.5; for (let i = -2; i <= 2; i++) s.bullet(e.x, e.y, ang + i * 0.2, 11, e.dmg * 0.6); s.emit('shoot', { x: e.x, y: e.y }); } if (e.t <= 0) { e.st = 0; e.t = 0.6; } }
    else if (e.st === 4) { if (e.tt <= 0) { e.tt = rage ? 0.17 : 0.25; const p = s.p, a = s.r(TAU), q = s.r(6); s.haz.push({ k: 'blast', x: p.x + p.vx * 0.5 + Math.cos(a) * q, y: p.y + p.vy * 0.5 + Math.sin(a) * q, r: 2.6, t: 0, warn: 0.85, life: 1, dmg: e.dmg }); } if (e.t <= 0) { e.st = 0; e.t = 0.8; } }
  },
  // le Gyroscope : tourne sur lui-même, sort ses lames de lumière, puis fait tomber la foudre en ligne
  bg(s, e, dt, dx, dy, d, ang, rage) {
    e.ph += dt * (e.st ? 5 : 2); e.a = turn(e.a, ang, Math.min(1, dt * 3)); const go = k => { if (d > 4) { e.x += dx / d * e.spd * k * dt; e.y += dy / d * e.spd * k * dt; } };
    if (e.st === 0) { go(1); if (e.t <= 0) { e.k = ((e.k ?? -1) + 1) % 3; e.st = e.k + 1; e.n = 0; e.t = 0; e.tt = 0; if (e.k === 0) { const n = rage ? 4 : 3, o = ang + Math.PI / n, sp = (s.r() < 0.5 ? -1 : 1) * (rage ? 0.85 : 0.7); for (let i = 0; i < n; i++) s.haz.push({ k: 'beam', src: e, x: e.x, y: e.y, a: o + i / n * TAU, len: 13, w: 1.1, spin: sp, t: 0, warn: 1, life: 3.4, dmg: e.dmg }); e.t = 4.5; } if (e.k === 1) { e.t = 3.2; e.sp = ang; } } }
    else if (e.st === 1) { go(0.85); if (e.t <= 0) { e.st = 0; e.t = 1.4; } }
    else if (e.st === 2) { if (e.tt <= 0) { e.tt = rage ? 0.17 : 0.24; e.n++; for (const w of [1, -1]) for (let i = 0; i < 2; i++) s.bullet(e.x, e.y, e.sp + w * e.n * 0.27 + i * Math.PI, 7.6, e.dmg * 0.6); if (e.n % 2) s.emit('shoot', { x: e.x, y: e.y }); } if (e.t <= 0) { e.st = 0; e.t = 1.4; } }
    else if (e.t <= 0) {
      if (e.n >= (rage ? 4 : 3)) { e.st = 0; e.t = 1.7; return; } e.n++; e.t = rage ? 0.85 : 1.1; s.emit('charge', { x: e.x, y: e.y });
      const f = rage ? [-0.55, 0, 0.55] : [-0.3, 0.3]; for (const o of e.n % 2 ? f : [0]) for (let i = 0; i < 8; i++) { const q = 5.6 + i * 3.1, x = e.x + Math.cos(ang + o) * q, y = e.y + Math.sin(ang + o) * q; if (Math.hypot(x, y) < ARENA_R - 1) s.haz.push({ k: 'blast', fx: 'foudre', x, y, r: 2.1, t: 0, warn: 0.75 + i * 0.09, life: 1, dmg: e.dmg }); }
    }
  },
  // le Régulateur, au sommet de la tour : trois phases, et des compteurs qui le protègent entre chacune
  br(s, e, dt, dx, dy, d, ang) {
    const f = e.hp > e.max * 0.66 ? 0 : e.hp > e.max * 0.33 ? 1 : 2, q = [1, 0.85, 0.7][f]; e.rage = f > 1; e.ph += dt * (1 + f * 0.5); e.oa = (e.oa ?? Math.atan2(e.y, e.x)) + dt * 0.16; e.a = turn(e.a, ang, Math.min(1, dt * 3));
    const k = 1 - Math.exp(-dt * 1.2); e.x += (Math.cos(e.oa) * 9 - e.x) * k; e.y += (Math.sin(e.oa) * 9 - e.y) * k;
    if (e.fa !== f) { e.fa = f; s.ebul.length = 0; s.haz.length = 0; e.st = 0; e.t = 2.2; if (f) { s.emit('phase', { x: e.x, y: e.y, n: f + 1 }); for (let i = 0; i < 3; i++) { const c = s.spawn('compteur', e.x + Math.cos(i / 3 * TAU) * 5.5, e.y + Math.sin(i / 3 * TAU) * 5.5, 0.8, false, e); c.oa = i / 3 * TAU; } } if (f > 1) s.haz.push({ k: 'beam', src: e, x: e.x, y: e.y, a: ang + 2, len: 24, w: 0.9, spin: 0.38, t: 0, warn: 1.6, life: 1e9, dmg: e.dmg, hand: 1 }); }
    e.shield = s.enemies.some(c => c.type === 'compteur' && !c.dead) ? 1 : 0;
    const end = t => { e.st = 0; e.t = t * q; };
    if (e.st === 0) { if (e.t <= 0) { e.k = ((e.k ?? -1) + 1) % 4; e.st = 1; e.n = 0; e.t = 0; e.sp = ang + 0.9; e.dir = s.r() < 0.5 ? -1 : 1; } return; }
    if (e.t > 0) return;
    if (e.k === 0) { const w = 0.85 * q; s.haz.push({ k: 'sector', x: e.x, y: e.y, a: ang + (e.n % 2 ? 0.42 : -0.42), ha: 0.72, r: 21, t: 0, warn: w, life: 1, dmg: e.dmg }); e.t = w + 0.12; if (++e.n >= 4 + f) end(1.5); }
    else if (e.k === 1) { const a = e.sp + e.dir * e.n * 0.3; for (let i = 0; i < 4; i++) { const r = 5.6 + i * 4.9, x = e.x + Math.cos(a) * r, y = e.y + Math.sin(a) * r; if (Math.hypot(x, y) < ARENA_R - 0.5) s.haz.push({ k: 'blast', x, y, r: 2.3, t: 0, warn: 0.85, life: 1, dmg: e.dmg }); } e.t = 0.17; if (++e.n >= 20) end(1.8); }
    else if (e.k === 2) { ring(s, e, 16 + f * 3, 7, e.n * 0.17); e.t = 0.6 * q; if (++e.n >= 4 + f) end(1.8); }
    else if (e.n === 0) { e.n = 1; const n = 3 + f; for (let i = 0; i < n; i++) s.haz.push({ k: 'beam', src: e, x: e.x, y: e.y, a: ang + Math.PI / n + i / n * TAU, len: 50, w: 0.8, spin: e.dir * 0.46, t: 0, warn: 1.1, life: 3.2, dmg: e.dmg }); e.t = 4.6; }
    else end(1.2);
  },
  // le mouvement : deux aiguilles laser permanentes et le carillon
  b12(s, e, dt, dx, dy, d, ang, rage) {
    e.ph += dt * (rage ? 1.6 : 1); e.a += dt * 0.2;
    if (!e.init) { e.init = true; e.st = 0; e.t = 2.5; const f = rage ? 1.35 : 1; s.haz.push({ k: 'beam', src: e, x: 0, y: 0, a: ang + 2, len: 29, w: 1, spin: 0.42 * f, t: 0, warn: 1.6, life: 1e9, dmg: e.dmg, hand: 1 }, { k: 'beam', src: e, x: 0, y: 0, a: ang - 2, len: 17, w: 1.7, spin: -0.22 * f, t: 0, warn: 1.6, life: 1e9, dmg: e.dmg, hand: 1 }); if (rage) s.haz.push({ k: 'beam', src: e, x: 0, y: 0, a: ang + Math.PI, len: 29, w: 0.6, spin: 0.42 * f, t: 0, warn: 1.6, life: 1e9, dmg: e.dmg, hand: 1 }); }
    if (e.st === 0 && e.t <= 0) { e.k = ((e.k ?? -1) + 1) % 4; e.st = 1; e.n = 0; e.t = 0; }
    else if (e.st === 1 && e.t <= 0) {
      if (e.k === 0) { ring(s, e, rage ? 24 : 18, 6.5, e.n * 0.13); e.t = 0.55; if (++e.n >= 4) end(2); }
      else if (e.k === 1) { const o = e.n; for (let i = 0; i < 6; i++) { const b = (i * 2 + (o % 2)) / 12 * TAU, q = 9 + (o % 3) * 7; s.haz.push({ k: 'blast', x: Math.cos(b) * q, y: Math.sin(b) * q, r: 3.5, t: 0, warn: 1, life: 1, dmg: e.dmg }); } e.t = 0.5; if (++e.n >= (rage ? 8 : 6)) end(1.8); }
      else if (e.k === 2) { for (let i = 0; i < 7; i++) { const b = i / 7 * TAU; s.spawn(['gear', 'pin', 'spring', 'alarm'][i % 4], Math.cos(b) * 15, Math.sin(b) * 15); } end(3.2); }
      else { s.bullet(e.x, e.y, ang + s.r(-0.35, 0.35), 13, e.dmg * 0.6); s.bullet(e.x, e.y, ang + s.r(-0.7, 0.7), 9, e.dmg * 0.6); if (e.n % 3 === 0) s.emit('shoot', { x: e.x, y: e.y }); e.t = 0.09; if (++e.n >= 28) end(1.8); }
    }
    function end(t) { e.st = 0; e.t = t * (rage ? 0.7 : 1); }
  },
};
