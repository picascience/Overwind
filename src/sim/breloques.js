// Les breloques : un petit mécanisme accroché au bracelet, qui travaille à côté de toi. En solo seulement, une à la fois.

export const BRELOQUES = [
  { id: 'rouage', icon: 'cog', name: 'Petit rouage', color: '#ffb648', cost: 0, desc: 'Lance des pièces sur la machine la plus proche.', up: 'plus de dégâts' },
  { id: 'aimantin', icon: 'magnet', name: 'Aimantin', color: '#ff5a5a', cost: 60, desc: 'File chercher tout ce qui traîne au sol et te l’envoie.', up: 'plus rapide, plus loin' },
  { id: 'burette', icon: 'drop', name: 'Burette', color: '#5dfba9', cost: 90, desc: 'Une goutte d’huile de temps en temps : elle te répare un peu.', up: 'répare plus' },
  { id: 'bouclier', icon: 'shield', name: 'Pare-choc', color: '#5aa8ff', cost: 120, desc: 'Tourne autour de toi et arrête les tirs qu’il croise.', up: 'plus large, plus rapide' },
  { id: 'phare', icon: 'lume', name: 'Petit phare', color: '#ffe27a', cost: 150, desc: 'Éclaire la machine la plus solide : elle prend 35 % de dégâts en plus.', up: 'éclaire plus longtemps, puis deux cibles' },
  { id: 'chalumeau', icon: 'flame', name: 'Chalumeau', color: '#ff7a2a', cost: 180, desc: 'Met le feu sous les machines qui s’approchent.', up: 'brûle plus fort' },
  { id: 'grelot', icon: 'bell', name: 'Grelot', color: '#e05bff', cost: 220, desc: 'Sonne un grand coup et bloque tout le monde autour un instant.', up: 'sonne plus souvent' },
  { id: 'cle', icon: 'key', name: 'Clé de remontage', color: '#a58bff', cost: 260, desc: 'Remonte tes pouvoirs et ta jauge OVERWIND en continu.', up: 'remonte plus vite' },
];
export const BR = Object.fromEntries(BRELOQUES.map(b => [b.id, b]));
export const BNIV = [0, 400, 1200, 2800, 5500]; // machines arrêtées pour chaque niveau
export const brLvl = n => { let l = 1; while (l < 5 && n >= BNIV[l]) l++; return l; };
export const makeBrel = b => b && BR[b.id] ? { id: b.id, lvl: Math.max(1, Math.min(5, b.lvl | 0 || 1)), x: 0, y: 0, a: 0, t: 1, on: 0, set: 0 } : null;
export function stepBrel(s, dt) {
  const c = s.me, b = c.brel, p = c.p, L = b.lvl, pw = 1 + s.hour * 0.16; if (!b.set) { b.set = 1; b.x = p.x - 1.5; b.y = p.y + 1; }
  b.t -= dt; b.on = Math.max(0, b.on - dt * 2.5); b.a += dt * (b.id === 'bouclier' ? 2.6 + L * 0.25 : 1.1);
  const R = b.id === 'bouclier' ? 2.3 : 1.9; let tx = p.x + Math.cos(b.a) * R, ty = p.y + Math.sin(b.a) * R, k = b.id === 'bouclier' ? 18 : 6;
  if (b.id === 'aimantin') { let q = null, bd = (9 + L * 2) ** 2; for (const i of s.picks) if (!i.mag && i.t > 0.3) { const d = (i.x - b.x) ** 2 + (i.y - b.y) ** 2; if (d < bd && (i.x - p.x) ** 2 + (i.y - p.y) ** 2 < 500) { bd = d; q = i; } } if (q) { const d = Math.sqrt(bd) || 1, v = Math.min(d, (12 + L * 2) * dt); b.x += (q.x - b.x) / d * v; b.y += (q.y - b.y) / d * v; k = 0; } for (const i of s.picks) if (!i.mag && i.t > 0.3 && (i.x - b.x) ** 2 + (i.y - b.y) ** 2 < (1.6 + L * 0.3) ** 2) { i.mag = true; b.on = 1; } }
  if (k) { const e = 1 - Math.exp(-dt * k); b.x += (tx - b.x) * e; b.y += (ty - b.y) * e; }
  if (s.over > 0) return;
  switch (b.id) {
    case 'rouage': if (b.t <= 0) { const e = s.nearest(b.x, b.y, 13); if (e) { b.t = 0.75; b.on = 1; s.shot('coin', b.x, b.y, Math.atan2(e.y - b.y, e.x - b.x), 25, { dmg: (9 + 3 * L) * pw, life: 0.7, r: 0.3, w: 'brel', push: 2 }); } else b.t = 0.2; } break;
    case 'burette': if (b.t <= 0) { if (p.hp < p.max && p.hp > 0) { b.t = 7; b.on = 1; p.hp = Math.min(p.max, p.hp + 1 + L * 0.5); s.emit('goutte', { x: p.x, y: p.y }); } else b.t = 1; } break;
    case 'bouclier': for (const q of s.ebul) if (!q.mine && (q.x - b.x) ** 2 + (q.y - b.y) ** 2 < (1 + L * 0.12) ** 2) { q.life = 0; b.on = 1; s.emit('clink', { x: q.x, y: q.y }); } break;
    case 'phare': if (b.t <= 0) { const T = s.near(p.x, p.y, 13).filter(e => e.type !== 'pile').sort((x, y) => y.hp - x.hp).slice(0, L >= 4 ? 2 : 1); b.t = T.length ? 4 : 0.4; for (const e of T) { e.mark = Math.max(e.mark, 2.4 + L * 0.3); b.on = 1; s.line(b.x, b.y, e.x, e.y, 0.25, '#ffe27a', 0.25); } } break;
    case 'chalumeau': if (b.t <= 0) { const e = s.nearest(b.x, b.y, 8); if (e) { b.t = 1.7; b.on = 1; s.zone({ k: 'fire', x: e.x, y: e.y, r: 1.9, t: 0, life: 2, dmg: (5 + 2 * L) * pw, tick: 0, w: 'brel' }); } else b.t = 0.2; } break;
    case 'grelot': if (b.t <= 0) { const T = s.near(p.x, p.y, 7 + L * 0.4).filter(e => !e.boss && e.type !== 'pile'); if (T.length > 2) { b.t = 11 - L; b.on = 1; s.emit('grelot', { x: p.x, y: p.y, r: 7 + L * 0.4 }); for (const e of T) { e.stun = Math.max(e.stun || 0, 1.1); s.hurt(e, 8 * pw, { w: 'brel', push: 5, pa: Math.atan2(e.y - p.y, e.x - p.x) }); } } else b.t = 0.3; } break;
    case 'cle': for (const q of s.slots) q.scd -= dt * (0.1 + 0.03 * L); s.addTension(dt * (0.25 + 0.08 * L)); b.on = 0.4; break;
  }
}

