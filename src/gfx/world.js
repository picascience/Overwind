// Le décor propre à chaque monde : piliers, bassins, portails, trou noir, et ce qui tombe du ciel.
import * as THREE from 'three';
import { TAU, at, cyl, merge, gear, flat, box, lathe } from './geo.js';
const rnd = (a, b) => a + Math.random() * (b - a);
const std = (c, m = 1, r = 0.3, e = 0, o = {}) => new THREE.MeshStandardMaterial({ color: c, metalness: m, roughness: r, emissive: c, emissiveIntensity: e, ...o });
const FXC = { geyser: '#5fe0ff', marteau: '#ff7a2a', glace: '#c8f4ff', meteore: '#d79bff', obus: '#ffb060', foudre: '#fff0a0' };
export class WorldGfx {
  constructor(scene) {
    this.g = new THREE.Group(); scene.add(this.g); this.sets = {}; this.t = 0;
    this.hammer = new THREE.Mesh(merge([at(box(3.4, 2.2, 2.4, 0.18), 0, 1.1, 0), at(cyl(0.34, 0.34, 9, 14), 0, 6, 0), at(box(3.7, 0.4, 2.7, 0.1), 0, 0.25, 0)]), std('#7d8794', 1, 0.3)); this.ice = new THREE.Mesh(flat(merge([at(new THREE.ConeGeometry(1, 4.6, 6), 0, 2.3, 0, Math.PI), at(new THREE.ConeGeometry(0.5, 3, 5), 0.8, 2.6, 0.3, Math.PI)])), std('#dff8ff', 0.1, 0.05, 0.35)); this.rock = new THREE.Mesh(flat(new THREE.IcosahedronGeometry(1.1, 0)), std('#5a4a7a', 0.6, 0.5, 0.25));
    this.pool = { marteau: [], glace: [], meteore: [] }; for (const [k, m, n] of [['marteau', this.hammer, 12], ['glace', this.ice, 6], ['meteore', this.rock, 6]]) for (let i = 0; i < n; i++) { const q = m.clone(); q.visible = false; q.castShadow = true; scene.add(q); this.pool[k].push(q); }
    // le mouvement à protéger, et le rouage d'or des courses
    const cr = this.core = new THREE.Group(); this.coreG = [[1.9, 26, 0.3, '#c98a45', 0.5], [1.35, 20, 0.75, '#dfe6ec', -0.8], [0.85, 14, 1.2, '#ffd24a', 1.4]].map(([r, n, y, c, s]) => { const q = new THREE.Mesh(gear(r, n, 0.3, { spokes: 5, depth: 0.14, bevel: 0.04 }), std(c, 1, 0.22, 0.05)); q.position.y = y; q.castShadow = true; cr.add(q); return [q, s]; }); this.coreO = new THREE.Mesh(new THREE.OctahedronGeometry(0.62, 1), std('#35e08a', 0, 0.2, 2.6)); this.coreO.position.y = 2.2; cr.add(this.coreO); cr.visible = false; scene.add(cr);
    this.tok = new THREE.Mesh(gear(1.05, 12, 0.32, { spokes: 4, depth: 0.2, bevel: 0.06 }).rotateX(Math.PI / 2), std('#ffcf3a', 1, 0.16, 0.7)); this.tok.visible = false; this.tok.castShadow = true; scene.add(this.tok);
  }
  build(w) {
    const g = new THREE.Group(); g.up = [];
    const add = (geo, m, o = {}) => { const q = new THREE.Mesh(geo, m); q.castShadow = !o.ns; q.receiveShadow = true; g.add(q); return q; };
    // rails : deux filets d'acier avec des traverses
    for (const R of w.rails) { const m = std(w.color, 0.9, 0.2, 0.55), l = []; for (const d of [-0.34, 0.34]) l.push(at(new THREE.TorusGeometry(R + d, 0.055, 6, 160), 0, 0.07, 0, Math.PI / 2)); add(merge(l), m, { ns: 1 }); const tr = [], n = Math.round(R * 3.2); for (let i = 0; i < n; i++) { const a = i / n * TAU; tr.push(at(new THREE.BoxGeometry(0.95, 0.05, 0.13), Math.cos(a) * R, 0.035, Math.sin(a) * R, 0, -a)); } add(merge(tr), std('#3a424c', 1, 0.4), { ns: 1 }); }
    for (const c of w.pillars) {
      if (w.id === 'abysse') { add(at(gear(c.r * 1.02, 18, 0.7, { hole: 0, depth: 0.1, bevel: 0.06 }), c.x, 0.35, c.y), std('#8fb0bd', 1, 0.28)); add(at(cyl(c.r * 0.72, c.r * 0.82, 2.6, 28), c.x, 1.7, c.y), std('#23424f', 0.9, 0.35)); add(at(new THREE.TorusGeometry(c.r * 0.76, 0.09, 8, 40), c.x, 2.5, c.y, Math.PI / 2), std('#2fc8ff', 0, 0.3, 2)); add(at(gear(c.r * 0.86, 22, 0.4, { hole: 0, depth: 0.08, bevel: 0.04 }), c.x, 3.1, c.y), std('#c9dbe2', 1, 0.2)); }
      else if (w.id === 'orage') { // paratonnerre : un mât, ses anneaux de porcelaine, une pointe chargée
        add(at(gear(c.r * 1.25, 16, 0.5, { hole: 0, depth: 0.12, bevel: 0.05 }), c.x, 0.25, c.y), std('#59636f', 1, 0.34)); add(at(cyl(0.12, 0.34, 6.2, 14), c.x, 3.3, c.y), std('#aab6c4', 1, 0.2)); add(merge([0, 1, 2, 3].map(i => at(cyl(0.52 - i * 0.07, 0.6 - i * 0.07, 0.2, 20), c.x, 1.2 + i * 0.62, c.y))), std('#e9eef4', 0.1, 0.2, 0.05)); add(at(new THREE.TorusGeometry(0.72, 0.06, 8, 36), c.x, 5.1, c.y, Math.PI / 2), std('#e6b34e', 1, 0.2)); add(at(new THREE.ConeGeometry(0.14, 1.1, 10), c.x, 6.9, c.y), std('#ffe14a', 0.2, 0.2, 1.6), { ns: 1 });
        g.up.push((t, v) => { v.th.glow(c.x, 7.3, c.y, 2.6 + Math.sin(t * 7 + c.x) * 0.7, '#ffe88a', 0, 0.9); v.dec.put(1, c.x, c.y, w.rods, '#ffe14a', 0.4, 0.016); v.dec.put(1, c.x, c.y, w.rods * (0.3 + 0.7 * ((t * 0.35 + c.x) % 1)), '#ffe14a', 0.16, 0.012); if (Math.random() < 0.06) { const a = rnd(0, TAU); v.lines.add(c.x, 7.2, c.y, c.x + Math.cos(a) * 1.4, rnd(5, 8), c.y + Math.sin(a) * 1.4, 0.12, '#fff6c8', 0.1, 1); } }); }
      else { const l = [], n = 5; for (let i = 0; i < n; i++) { const a = i / n * TAU + c.x, q = i ? c.r * 0.55 : 0, h = i ? rnd(1.6, 3) : 4.2; l.push(at(new THREE.ConeGeometry(i ? c.r * 0.55 : c.r * 0.72, h, 6), c.x + Math.cos(a) * q, h / 2 - 0.05, c.y + Math.sin(a) * q, Math.sin(a) * 0.28 * (i ? 1 : 0), a, -Math.cos(a) * 0.28 * (i ? 1 : 0))); } add(flat(merge(l)), std('#a9e2f8', 0.15, 0.06, 0.2)); }
    }
    for (const q of w.pools) add(at(lathe([[q.r - 0.15, -0.1], [q.r, 0.16], [q.r + 0.22, 0.2], [q.r + 0.42, 0.02]], 56), q.x, 0, q.y), std('#2b211d', 0.8, 0.55));
    w.portals.forEach(([ax, ay, bx, by], i) => { for (const [x, y] of [[ax, ay], [bx, by]]) { const c = i ? '#ffc24a' : '#4fd8ff', q = add(new THREE.TorusGeometry(1.5, 0.17, 10, 48), std(c, 0.4, 0.2, 1.5)); q.position.set(x, 1.75, y); g.up.push((t, v) => { q.rotation.y = t * 0.9; v.th.glow(x, 1.75, y, 4.2, c, 0, 0.55); v.dec.put(5, x, y, 1.9, c, 0.9); v.dec.put(1, x, y, 2.2, c, 0.7, 0.08); if (Math.random() < 0.3) { const a = rnd(0, TAU); v.parts.add(x + Math.cos(a) * 1.6, rnd(0.3, 3), y + Math.sin(a) * 1.6, -Math.cos(a) * 3, 0, -Math.sin(a) * 3, 0.5, 0.3, c, 1, 0); } }); } });
    if (w.hole) {
      const b = add(new THREE.SphereGeometry(1.7, 40, 28), new THREE.MeshBasicMaterial({ color: '#000' }), { ns: 1 }); b.position.y = 1.4; const d = add(new THREE.RingGeometry(1.9, 5.2, 90, 1).rotateX(-Math.PI / 2), new THREE.ShaderMaterial({ transparent: true, depthWrite: false, side: THREE.DoubleSide, blending: THREE.AdditiveBlending, uniforms: this.hu = { t: { value: 0 }, k: { value: 1 } }, vertexShader: 'varying vec2 p; void main(){ p=position.xz; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }', fragmentShader: 'varying vec2 p; uniform float t,k; void main(){ float r=length(p),a=atan(p.y,p.x); float s=.55+.45*sin(a*3.+r*5.+t*6.)*sin(a*7.-r*3.+t*9.); float f=smoothstep(5.2,2.4,r)*smoothstep(1.85,2.1,r); vec3 c=mix(vec3(1.,.85,.6),vec3(.62,.25,1.),smoothstep(2.,4.6,r)); gl_FragColor=vec4(c*f*s*2.1*k,1.); }' }), { ns: 1 }); d.position.y = 1.4; d.rotation.set(0.22, 0, 0.1);
      this.holeK = 1; g.up.push((t, v, dt, s) => { this.holeK += ((s.holeOn === false ? 0 : 1) - this.holeK) * Math.min(1, dt * 4); const k = this.holeK; b.scale.setScalar(Math.max(0.001, k)); d.scale.setScalar(Math.max(0.001, k)); this.hu.t.value = t; this.hu.k.value = k; if (k > 0.1) { v.dec.put(5, 0, 0, 6.5, '#8a4bff', 0.55 * k); v.dec.put(1, 0, 0, 3, '#ff7a5c', 0.9 * k, 0.07); for (let i = 0; i < 2; i++) { const a = rnd(0, TAU), r = rnd(6, 11); v.parts.add(Math.cos(a) * r, rnd(0.4, 2), Math.sin(a) * r, -Math.cos(a) * 7 - Math.sin(a) * 6, 0, -Math.sin(a) * 7 + Math.cos(a) * 6, 0.9, 0.34, i ? '#c08bff' : '#ffd0a0', 0, 0); } } });
    }
    this.g.add(g); return g;
  }
  set(w) { this.w = w; for (const k in this.sets) this.sets[k].visible = false; (this.sets[w.id] ||= this.build(w)).visible = true; }
  // ambiance : bulles, braises, neige ou poussière d'étoiles autour de la caméra
  air(v, dt) {
    const P = v.parts, f = v.focus, n = dt * 60 * P.q, x = f.x + rnd(-24, 24), z = f.z + rnd(-18, 16);
    switch (this.w.id) {
      case 'abysse': if (Math.random() < n * 0.5) P.add(x, 0.1, z, rnd(-0.6, 0.6), rnd(2, 4), rnd(-0.6, 0.6), 3.4, rnd(0.12, 0.4), '#7fe4ff', 1, 0.2); if (Math.random() < n * 0.05) for (let i = 0; i < 7; i++) P.add(x + rnd(-0.4, 0.4), i * 0.2, z + rnd(-0.4, 0.4), 0, rnd(4, 6), 0, 2.2, 0.35, '#c4f6ff', 1, 0.2); break;
      case 'forge': if (Math.random() < n * 0.8) P.add(x, rnd(0, 3), z, rnd(-1.5, 1.5), rnd(1.5, 5), rnd(-1.5, 1.5), 2.4, rnd(0.12, 0.3), Math.random() < 0.5 ? '#ff8a2a' : '#ffce6a', 0, 0.3); if (Math.random() < n * 0.12) P.add(x, 1, z, 1, 1.6, 0, 3.2, 3.2, '#1c1210', 2, 0); for (const q of this.w.pools) if (Math.random() < n * 0.16) { const a = rnd(0, TAU), r = rnd(0, q.r * 0.8); P.burst(q.x + Math.cos(a) * r, 0.2, q.y + Math.sin(a) * r, 4, 4, 0.7, 0.35, '#ff9a3a', 0, { up: 2.2, g: 12 }); } break;
      case 'givre': for (let i = 0; i < 2; i++) if (Math.random() < n * 0.95) P.add(x + rnd(-6, 6), rnd(8, 14), z + rnd(-5, 5), 3.4 + rnd(-1, 1), -rnd(2.6, 4), 1 + rnd(-1, 1), 3.6, rnd(0.13, 0.28), '#ffffff', 1, 0); break;
      case 'orage': // la pluie, de travers, et ses éclats au sol
        for (let i = 0; i < 3; i++) if (Math.random() < n * 0.95) { const y = rnd(3, 13), a = x + rnd(-8, 8), b = z + rnd(-8, 8); v.lines.add(a, y, b, a - 0.35, y - 1.7, b + 0.12, 0.05, '#8fb0d8', 0.09); } if (Math.random() < n * 0.8) P.add(x, 0.12, z, rnd(-1, 1), rnd(1, 2.4), rnd(-1, 1), 0.28, rnd(0.12, 0.22), '#bcd4f2', 0, 0, 9);
        if ((this.eclT = (this.eclT ?? 4) - dt) <= 0) { this.eclT = rnd(4, 9); if (v.shakeK > 0) v.arena.u.uFl.value = Math.max(v.arena.u.uFl.value, 0.7); } break;
      case 'orbite': if (Math.random() < n * 0.5) P.add(x, rnd(0.5, 9), z, rnd(-0.4, 0.4), rnd(-0.2, 0.5), rnd(-0.4, 0.4), 3, rnd(0.1, 0.26), Math.random() < 0.3 ? '#ffb0f0' : '#cdbcff', 1, 0); break;
    }
  }
  update(v, s, dt) {
    const t = this.t += dt; if (this.w !== s.world) this.set(s.world); for (const f of this.sets[this.w.id].up) f(t, v, dt, s); this.air(v, dt);
    const n = { marteau: 0, glace: 0, meteore: 0 }; for (const k in this.pool) for (const q of this.pool[k]) q.visible = false;
    for (const h of s.haz) {
      if (!h.fx) continue; const k = Math.min(1, h.t / h.warn), left = Math.max(0, h.warn - h.t), c = FXC[h.fx]; const L = this.pool[h.fx], q = L?.[n[h.fx]++];
      if (h.fx === 'marteau') { if (q) { q.visible = true; q.position.set(h.x, k < 0.72 ? 15 - k * 6 : 10.7 * Math.pow(left / (h.warn * 0.28), 2), h.y); q.rotation.y = 0.4; } }
      else if (h.fx === 'glace') { if (q) { q.visible = true; q.position.set(h.x, left * 20, h.y); q.scale.setScalar(Math.min(1, k * 3)); } }
      else if (h.fx === 'meteore') { const y = left * 26, x = h.x + left * 13; if (q) { q.visible = true; q.position.set(x, y + 0.8, h.y - left * 6); q.rotation.set(t * 5, t * 7, 0); } v.th.glow(x, y + 0.8, h.y - left * 6, 5, c, 0, 0.9); v.lines.add(x, y + 0.8, h.y - left * 6, x + 3.4, y + 7, h.y - left * 6 - 1.6, 1.1, c, 0.05); P_(v, x, y, h.y - left * 6, c); }
      else if (h.fx === 'obus') { const sx = h.sx ?? h.x, sy = h.sy ?? h.y, x = sx + (h.x - sx) * k, z = sy + (h.y - sy) * k, y = 1.4 + Math.sin(k * Math.PI) * 8; v.th.glow(x, y, z, 2.4, c, 1, 1); P_(v, x, y, z, c); }
      else if (h.fx === 'foudre') { v.dec.put(4, h.x, h.y, h.r * (0.6 + k), c, 0.5 + k * 0.7); v.th.glow(h.x, 0.6, h.y, 0.8 + k * 2.4, c, 0, 0.4 + k * 0.6); if (Math.random() < 0.25 + k * 0.5) { const a = rnd(0, TAU), r = h.r * rnd(0.5, 1); v.lines.add(h.x, 0.3 + k * 2, h.y, h.x + Math.cos(a) * r, 0.15, h.y + Math.sin(a) * r, 0.1, '#fff6c8', 0.07, 1); } }
      else if (h.fx === 'geyser' && Math.random() < 0.7) { const a = rnd(0, TAU), r = rnd(0, h.r); v.parts.add(h.x + Math.cos(a) * r, 0.1, h.y + Math.sin(a) * r, 0, 2 + k * 9, 0, 0.6, 0.45, '#aef0ff', 1, 1); }
    }
    // objectifs de mission
    const m = s.ms, D = v.dec, on = m && !m.end; this.core.visible = !!m?.core && !(m.end === 'perdu'); this.tok.visible = !!on && m.kind === 'course';
    if (this.core.visible) { const k = m.core.hp / m.core.max, c = k > 0.5 ? '#35e08a' : k > 0.25 ? '#ffc24a' : '#ff4a2a'; for (const [q, sp] of this.coreG) q.rotation.y += sp * dt * (0.4 + k); this.coreO.rotation.y = t; this.coreO.material.color.set(c); this.coreO.material.emissive.set(c); this.coreO.scale.setScalar(1 + m.core.fl * 0.5 + 0.08 * Math.sin(t * 5)); this.core.position.set(m.core.x, 0, m.core.y); D.put(1, 0, 0, 3.2 + m.core.fl, c, 1, 0.08); D.put(2, 0, 0, 3.6, c, 0.9, 1, Math.PI * k, 0, -Math.PI / 2); v.th.glow(0, 2.2, 0, 4.5, c, 0, 0.6); }
    if (this.tok.visible) { const p = m.pt; this.tok.position.set(p.x, 1.7 + Math.sin(t * 3) * 0.25, p.y); this.tok.rotation.y = t * 3; D.put(1, p.x, p.y, 2.2 + Math.sin(t * 6) * 0.2, '#ffcf3a', 1.4, 0.14); D.put(4, p.x, p.y, 4.5, '#ffcf3a', 1); v.th.glow(p.x, 1.7, p.y, 5.5, '#ffcf3a', 0, 0.8); v.lines.add(p.x, 0, p.y, p.x, 22, p.y, 1, '#ffcf3a', 0.012); this.guide(v, s, p, '#ffcf3a'); }
    if (on && m.kind === 'zones') { const z = m.pts, c = z.on ? '#ffffff' : v.arena.to.glow; D.put(4, z.x, z.y, z.r * 1.3, v.arena.to.glow, 0.9); D.put(1, z.x, z.y, z.r, c, 1.3, 0.07); D.put(2, z.x, z.y, z.r * 0.93, '#ffd24a', 1.2, 1, Math.PI * z.k, 0, -Math.PI / 2); this.tok.visible = true; this.tok.position.set(z.x, 1.9 + Math.sin(t * 2) * 0.15, z.y); this.tok.rotation.y = z.k * 40 + t * 0.5; v.lines.add(z.x, 0, z.y, z.x, 22, z.y, 0.8, v.arena.to.glow, 0.012); if (z.on && Math.random() < 0.8) { const a = rnd(0, TAU); v.parts.add(z.x + Math.cos(a) * z.r, 0.2, z.y + Math.sin(a) * z.r, -Math.cos(a) * 4, rnd(3, 8), -Math.sin(a) * 4, 0.7, 0.45, '#ffd24a', 1, 1); } this.guide(v, s, z, v.arena.to.glow); }
  }
  // flèche au sol vers l'objectif
  guide(v, s, p, c) { const o = s.p, dx = p.x - o.x, dy = p.y - o.y, d = Math.hypot(dx, dy); if (d < 6) return; const a = Math.atan2(dy, dx); for (let i = 0; i < 4; i++) { const q = 2.9 + i * 1.05 + (this.t * 3 % 1.05); for (const e of [-1, 1]) { const x = o.x + Math.cos(a) * q, y = o.y + Math.sin(a) * q; v.lines.add(x, 0.25, y, x - Math.cos(a + e * 0.65) * 1.05, 0.25, y - Math.sin(a + e * 0.65) * 1.05, 0.3, c, 0.012); } } }
}
const P_ = (v, x, y, z, c) => v.parts.add(x, y, z, rnd(-1, 1), rnd(0, 2), rnd(-1, 1), 0.5, 0.6, c, 1, 1);
export { FXC };
