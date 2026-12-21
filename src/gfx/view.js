// Met en image la simulation : héros, caméra, réactions aux événements.
import * as THREE from 'three';
import { Arena } from './arena.js';
import { Foes } from './foes.js';
import { Particles, Lines, Decals, Numbers, Things, rgb } from './fx.js';
import { buildWatch, poseStrap } from './watchmodel.js';
import { W } from '../sim/data.js';
import { TAU, at, cyl, merge, gear } from './geo.js';
const lerp = (a, b, k) => a + (b - a) * k; const rnd = (a, b) => a + Math.random() * (b - a);
const MCOL = { gear: '#ffb060', spring: '#dfe8f0', pin: '#e8eef4', alarm: '#ff5a3a', quartz: '#ff6a95', glass: '#ffc873', barrel: '#ffb060' };

export class View {
  constructor(renderer, post, env, audio) {
    this.r = renderer; this.post = post; this.audio = audio; const s = this.scene = new THREE.Scene(); s.environment = env; s.environmentIntensity = 0.85; s.background = new THREE.Color('#04120c'); s.fog = new THREE.Fog('#04120c', 40, 120);
    this.cam = new THREE.PerspectiveCamera(42, 1, 0.5, 220); this.focus = new THREE.Vector3(); this.trauma = 0; this.kick = new THREE.Vector2(); this.zoom = 1;
    const sun = this.sun = new THREE.DirectionalLight('#fff3e0', 2.1); sun.castShadow = true; sun.shadow.mapSize.set(2048, 2048); const c = sun.shadow.camera; c.left = -24; c.right = 24; c.top = 24; c.bottom = -24; c.near = 1; c.far = 70; sun.shadow.bias = -0.0006; sun.shadow.normalBias = 0.04; s.add(sun, sun.target); s.add(new THREE.HemisphereLight('#bcd2ff', '#1a120a', 0.45));
    this.pl = new THREE.PointLight('#35e08a', 60, 17, 1.8); s.add(this.pl);
    this.arena = new Arena(); s.add(this.arena.group); this.foes = new Foes(s); this.parts = new Particles(s); this.lines = new Lines(s); this.dec = new Decals(s); this.nums = new Numbers(s); this.th = new Things(s);
    this.hero = new THREE.Group(); s.add(this.hero); this.models = {}; this.t = 0; this.stopK = 0; this.stopR = 0; this.showNums = true; this.shakeK = 1;
    // formes de la Métamorphe
    const lime = new THREE.MeshStandardMaterial({ color: '#a6ff3d', emissive: '#a6ff3d', emissiveIntensity: 1.3 }), stl = new THREE.MeshStandardMaterial({ color: '#cfd8dd', metalness: 1, roughness: 0.12 });
    const ball = new THREE.Group(); ball.add(new THREE.Mesh(new THREE.SphereGeometry(1.5, 40, 28), stl)); for (const r of [[0, 0], [Math.PI / 2, 0], [0, Math.PI / 2]]) { const q = new THREE.Mesh(new THREE.TorusGeometry(1.5, 0.06, 8, 64), lime); q.rotation.set(r[0], r[1], 0); ball.add(q); }
    const tesla = new THREE.Group(); for (let i = 0; i < 5; i++) { const q = new THREE.Mesh(new THREE.TorusGeometry(1.05 - i * 0.15, 0.09, 8, 40).rotateX(Math.PI / 2), i % 2 ? lime : stl); q.position.y = 0.2 + i * 0.36; tesla.add(q); } const o = new THREE.Mesh(new THREE.SphereGeometry(0.42, 24, 16), lime); o.position.y = 2.2; tesla.add(o);
    const comet = new THREE.Group(); comet.add(new THREE.Mesh(new THREE.IcosahedronGeometry(0.95, 1), new THREE.MeshStandardMaterial({ color: '#ffcf7a', emissive: '#ff7a1f', emissiveIntensity: 2.4, flatShading: true })));
    this.forms = { ball, tesla, comet }; for (const k in this.forms) { this.forms[k].visible = false; this.forms[k].traverse(q => q.castShadow = true); s.add(this.forms[k]); }
    const dm = new THREE.MeshBasicMaterial({ color: new THREE.Color('#a58bff').multiplyScalar(1.2), wireframe: true, transparent: true, opacity: 0.5, blending: THREE.AdditiveBlending, depthWrite: false }); this.decoy = new THREE.Group(); this.decoy.add(new THREE.Mesh(cyl(1.1, 1.1, 0.35, 24), dm), new THREE.Mesh(gear(0.8, 12, 0.36, { spokes: 4 }), dm)); this.decoy.visible = false; s.add(this.decoy);
    this.tmp = new THREE.Vector3(); this.ray = new THREE.Raycaster(); this.plane = new THREE.Plane(new THREE.Vector3(0, 1, 0), -0.6);
  }
  model(id) { if (!this.models[id]) { const m = this.models[id] = buildWatch(id, { strap: 'short', glass: true }); m.k = 0; m.group.visible = false; this.hero.add(m.group); if (m.holo) m.holo.scale.setScalar(0.8); } return this.models[id]; }
  start(sim) { this.sim = sim; for (const k in this.models) this.models[k].group.visible = false; for (const s of sim.slots) this.model(s.id); this.focus.set(sim.p.x, 0, sim.p.y); this.arena.now = null; this.arena.set(0); this.stopK = 0; this.trauma = 0; this.lean = [0, 0]; this.lines.list.length = 0; this.dec.tmp.length = 0; this.intro = 1; this.hurtK = 0; this.rewK = 0; }
  resize(w, h) { this.cam.aspect = w / h; const a = w / h; this.dist = Math.min(50, Math.max(26, 17.5 / (0.768 * a))); this.cam.updateProjectionMatrix(); this.scene.fog.near = this.dist + 18; this.scene.fog.far = this.dist + 95; }
  shake(v) { this.trauma = Math.min(1, this.trauma + v); }
  screen(x, y, h = 0.8) { const v = this.tmp.set(x, h, y).project(this.cam); return [v.x * 0.5 + 0.5, v.y * 0.5 + 0.5]; }
  groundAt(nx, ny) { this.ray.setFromCamera({ x: nx, y: ny }, this.cam); return this.ray.ray.intersectPlane(this.plane, this.tmp); }
  shock(x, y, s) { const [a, b] = this.screen(x, y); this.post.shock(a, b, s); }

  // ------------------------------------------------------------ événements
  on(e) {
    const P = this.parts, D = this.dec, A = this.audio, c = W[e.w]?.color || '#fff';
    switch (e.t) {
      case 'fire': { const h = 0.9; if (e.act) { this.recoil = 1; } if (e.w === 'patine' || e.w === 'solaire' || e.w === 'agent') { A.play(e.w, e.act ? 1 : 0.5); break; } P.burst(e.x, h, e.y, e.act ? 5 : 3, 9, 0.18, 0.32, c, 0, { a: e.a, s: 0.9, up: 0.2 }); if (e.act) this.th2 = 0.05; A.play('f_' + e.w, e.act ? 1 : 0.45); break; }
      case 'hit': {
        const col = e.w ? c : '#ffd9a8'; if (!e.dot) { P.burst(e.x, 0.9, e.y, e.crit ? 9 : 4, e.crit ? 15 : 10, 0.28, 0.3, col, 0, e.a !== undefined ? { a: e.a, s: 1.7, up: 0.5 } : { up: 0.7 }); A.play('hit', Math.min(1, 0.35 + e.d / 90)); } else if (Math.random() < 0.18) P.burst(e.x, 0.9, e.y, 1, 6, 0.25, 0.25, col, 0);
        if (this.showNums) { if (e.dot) { e.big ? this.dotAcc = (this.dotAcc || 0) + e.d : 0; if (e.big ? this.dotAcc > 60 : Math.random() < 0.12) { this.nums.add(e.x + rnd(-1, 1), 1.6, e.y, e.big ? this.dotAcc : e.d * 3, '#ffe6b0', 0.62); this.dotAcc = 0; } } else this.nums.add(e.x, 1.7 + e.r * 0.4, e.y, e.d, e.crit ? '#ffd23a' : '#ffffff', e.crit ? 1.45 : 0.78); }
        if (e.crit && e.d > 60) this.shake(0.08); break;
      }
      case 'kill': {
        const n = e.boss ? 90 : e.elite ? 34 : 10, m = e.frozen ? '#a8fff0' : e.rust > 2 ? '#a5532a' : MCOL[e.type] || '#ffb060'; P.burst(e.x, 0.9, e.y, n, 9 + e.r * 3, 0.85, 0.34 * (0.7 + e.r * 0.4), m, 3, { up: 1.1, g: 26, drag: 1.2 }); P.burst(e.x, 0.9, e.y, n * 0.7, 14 + e.r * 3, 0.36, 0.36, '#ff9d4d', 0, { up: 0.8 });
        if (e.rust > 2) P.burst(e.x, 0.7, e.y, 10, 3, 1.1, 2.0, '#8a4a24', 2); else P.burst(e.x, 0.7, e.y, e.r > 1.2 ? 6 : 2, 2.5, 0.8, 1.5, '#4a4038', 2); D.halo(e.x, e.y, 2 + e.r * 2.2, m, 0.3, 0.9); A.play(e.tiny ? 'squish' : 'kill', e.boss ? 1.4 : Math.min(1, 0.5 + e.r * 0.3)); this.shake(e.boss ? 0.9 : e.elite ? 0.3 : 0.025); break;
      }
      case 'boom': { const q = e.foe ? '#ff4a2a' : e.c || '#ff9d4d', k = e.r / 3; D.ring(e.x, e.y, e.r * 1.12, q, 0.42, 0.3, 2.2); D.halo(e.x, e.y, e.r * 1.6, q, 0.45, 2.4); P.burst(e.x, 0.8, e.y, e.mini ? 8 : 22 * Math.min(2, k), 11 * k + 6, 0.42, 0.5, q, 0, { up: 0.9 }); P.burst(e.x, 0.6, e.y, e.mini ? 2 : 9, 4 * k + 1, 1.0, 2.2 * Math.min(2, k), '#3d302a', 2); P.add(e.x, 1, e.y, 0, 0, 0, 0.16, e.r * 2.6, q, 1, 0); if (!e.mini) { this.shake(0.16 * Math.min(2.4, k)); if (k > 1) this.shock(e.x, e.y, 0.6 * Math.min(1.6, k)); } A.play('boom', e.mini ? 0.3 : Math.min(1.3, 0.55 + k * 0.3)); break; }
      case 'freeze': P.burst(e.x, 0.9, e.y, 10, 5, 0.5, 0.35, '#a8ffe6', 1); D.ring(e.x, e.y, e.r * 2, '#a8ffe6', 0.3, 0.3, 1.2); A.play('freeze'); break;
      case 'shatter': P.burst(e.x, 1, e.y, 30, 17, 0.7, 0.42, '#c8fff4', 3, { up: 1, g: 22, drag: 1 }); P.burst(e.x, 1, e.y, 14, 20, 0.35, 0.4, '#ffffff', 0); A.play('shatter'); this.hitstop = Math.max(this.hitstop || 0, 0.045); break;
      case 'sleep': P.burst(e.x, 1.6, e.y, 6, 2, 0.9, 0.5, '#8fb4ff', 1, { up: 1.6 }); break;
      case 'rust': P.burst(e.x, 0.9, e.y, 4, 2, 0.8, 1.2, '#6a7a3c', 2); break;
      case 'rustnova': P.burst(e.x, 0.6, e.y, 24, 11, 1.1, 2.4, '#5d7a3e', 2, { up: 0.3 }); break;
      case 'shrink': D.ring(e.x, e.y, 2.2, '#ff9dd8', 0.35, 0.3, 1.8); P.burst(e.x, 0.9, e.y, 12, 7, 0.6, 0.45, '#ffb4e2', 1); A.play('shrink'); break;
      case 'squish': P.burst(e.x, 0.4, e.y, 8, 9, 0.35, 0.3, '#ffb4e2', 0); break;
      case 'orb': D.ring(e.x, e.y, e.r, '#ff9dd8', 0.35, 0.3, 1.5); P.burst(e.x, 0.8, e.y, 12, 8, 0.45, 0.42, '#ffa8dd', 1); A.play('orb'); break;
      case 'beep': P.add(e.x, 1.8, e.y, 0, 1, 0, 0.16, 1.7, '#ff4a2a', 1, 0); A.play('beep', 0.6 + (3 - e.n) * 0.1); break;
      case 'stick': A.play('stick'); break; case 'clink': A.play('clink', 0.6); P.burst(e.x, 0.9, e.y, 3, 9, 0.2, 0.25, '#ffd27a', 0); break;
      case 'dart': D.ring(e.x, e.y, 1.6, '#cfe2ff', 0.3, 0.2, 1.4); P.burst(e.x, 1, e.y, 6, 10, 0.25, 0.3, '#cfe2ff', 0); break;
      case 'line': this.lines.add(e.x0, e.jag ? 1.4 : 0.95, e.y0, e.x1, 0.95, e.y1, e.w, e.c, e.life, e.jag); break;
      case 'zap': A.play('zap'); break; case 'fizz': if (e.k === 'needle' || e.k === 'plasma') P.burst(e.x, 0.9, e.y, 2, 4, 0.18, 0.22, '#d6ffe8', 0); break;
      case 'nova': D.ring(e.x, e.y, e.r, e.c, 0.55, 0.22, 2.6, e.inv ? e.r * 1.3 : 0); D.halo(e.x, e.y, e.r, e.c, 0.5, 1.2); P.burst(e.x, 0.6, e.y, 40, e.r * 2.6, 0.6, 0.5, e.c, 1, { up: 0.15 }); this.shock(e.x, e.y, 1); this.shake(0.28); break;
      case 'special': A.play('special'); this.hitstop = 0.05; this.arena.u.uFl.value = 0.8; break;
      case 'deploy': D.ring(e.x, e.y, 1.6, '#ffd75e', 0.4, 0.3, 1.8); P.burst(e.x, 0.3, e.y, 10, 7, 0.4, 0.35, '#ffd75e', 0); A.play('stick', 1); break;
      case 'form': P.burst(e.x, 1, e.y, 50, 16, 0.6, 0.6, '#a6ff3d', 1); this.shock(e.x, e.y, 1.3); this.flash('#a6ff3d', 0.5); A.play('morph'); break; case 'unform': P.burst(e.x, 1, e.y, 26, 9, 0.5, 0.5, '#a6ff3d', 1); A.play('unmorph'); break; case 'crush': this.shake(0.1); A.play('crush'); break;
      case 'dash': for (let i = 0; i < 12; i++) P.add(e.x + rnd(-0.6, 0.6), rnd(0.4, 1.3), e.y + rnd(-0.6, 0.6), -Math.cos(e.a) * rnd(2, 9), 0, -Math.sin(e.a) * rnd(2, 9), 0.35, 0.5, W[this.sim.slots[this.sim.active].id].color, 0, 3); A.play('dash'); break;
      case 'ouch': this.hurtK = 1; this.shake(0.5); this.hitstop = 0.07; this.post.u.ab.value = 0.009; P.burst(e.x, 1, e.y, 20, 13, 0.4, 0.4, '#ff5a3a', 0); A.play('ouch'); break;
      case 'over': this.stopR = 0; A.play('over'); A.stopTick = true; this.shake(0.35); this.shock(e.x, e.y, 1.6); D.ring(e.x, e.y, 26, '#ffffff', 0.7, 0.08, 2.5); break;
      case 'store': if (Math.random() < 0.3) P.burst(e.x, 1, e.y, 2, 5, 0.3, 0.3, '#ff7a3a', 0); A.play('store', 0.5); break;
      case 'release': A.play('release'); A.stopTick = false; this.shake(0.7); this.shock(e.x, e.y, 2); this.flash('#ffffff', 0.4); D.ring(e.x, e.y, 32, W[this.sim.slots[this.sim.active].id].color, 0.8, 0.14, 3); break;
      case 'pop': D.halo(e.x, e.y, e.r * 3, '#ff8a4a', 0.28, 2.4); P.burst(e.x, 1, e.y, 12, 17, 0.35, 0.42, '#ffb070', 0); this.shake(0.05); A.play('pop'); break;
      case 'rewind': A.play('rewind'); this.shake(0.4); break; case 'rewound': D.ring(e.x, e.y, 11, '#8af0ff', 0.6, 0.2, 2.6); this.shock(e.x, e.y, 2); A.play('release'); break;
      case 'dead': P.burst(e.x, 1, e.y, 80, 17, 1.4, 0.5, '#e8f0f6', 3, { up: 1.2, g: 20, drag: 0.8 }); P.burst(e.x, 1, e.y, 50, 20, 0.6, 0.6, W[this.sim.slots[this.sim.active].id].color, 1); this.shock(e.x, e.y, 2.4); this.shake(1); this.hero.visible = false; A.play('dead'); break;
      case 'take': A.play(e.k === 'xp' ? 'xp' : e.k === 'rubis' ? 'gem' : 'heal'); if (e.k !== 'xp') P.burst(e.x, 1, e.y, 14, 7, 0.5, 0.45, e.k === 'heal' ? '#4dffa0' : e.k === 'rubis' ? '#ff3a6a' : '#5aa8ff', 1); break;
      case 'level': D.ring(this.sim.p.x, this.sim.p.y, 5, '#ffd24a', 0.6, 0.2, 2.4); P.burst(this.sim.p.x, 0.5, this.sim.p.y, 34, 7, 0.9, 0.42, '#ffd24a', 1, { up: 2.2 }); A.play('level'); break;
      case 'swap': A.play('swap'); this.swapK = 1; break;
      case 'spawn': if (e.boss) break; D.halo(e.x, e.y, 1.5 + e.r, '#ff5a2a', 0.7, 0.7); break; case 'elite': A.play('elite'); break;
      case 'boss': A.play('boss'); break; case 'bossdead': this.hitstop = 0.28; this.flash('#ffffff', 0.7); this.shock(e.x, e.y, 3); this.shake(1); for (let i = 0; i < 4; i++) D.ring(e.x, e.y, 10 + i * 8, '#ffb060', 0.7 + i * 0.25, 0.12, 2.6); A.play('bossdead'); break; case 'rage': this.shock(e.x, e.y, 2); this.shake(0.7); A.play('boss'); D.ring(e.x, e.y, 14, '#ff3a1f', 0.6, 0.2, 3); break;
      case 'hour': A.play('chime'); this.arena.set(Math.floor((e.h - 1) / 3) % 4); this.arena.u.uFl.value = 1.2; break;
      case 'land': D.ring(e.x, e.y, 1.5, '#ff8a4a', 0.25, 0.3, 0.7); A.play('land', 0.4); break; case 'impact': this.shake(0.4); P.burst(e.x, 1, e.y, 26, 15, 0.4, 0.4, '#ffb060', 0); A.play('crush'); break; case 'slam': { this.shake(0.4); for (let i = 0; i < 26; i++) { const a = e.a + rnd(-e.ha, e.ha), r = rnd(2, e.r); P.add(e.x + Math.cos(a) * r, 0.2, e.y + Math.sin(a) * r, 0, rnd(4, 11), 0, 0.5, 0.5, '#ff7a3a', 0, 2, 16); } A.play('boom', 0.9); break; }
      case 'charge': A.play(e.big ? 'elite' : 'charge', 0.6); break; case 'ring': A.play('ring'); break; case 'shoot': A.play('shoot', e.big ? 1 : 0.5); break; case 'laser': A.play('laser'); this.shake(0.2); break; case 'aura': D.ring(e.x, e.y, e.r, '#ffb23d', 0.7, 0.12, 1.4); break; case 'blink': D.ring(e.x, e.y, 5, '#ff5a9a', 0.4, 0.3, 2); P.burst(e.x, 1.4, e.y, 24, 11, 0.5, 0.5, '#ff5a9a', 1); A.play('zap', 1); break;
    }
  }
  flash(c, k) { this.fl = k; this.flc = c; }

  // ------------------------------------------------------------ image
  update(rdt, sdt) {
    const s = this.sim; if (!s) return; const p = s.p, t = this.t += rdt, th = this.th, D = this.dec, now = new Date(), day = now.getHours() * 3600 + now.getMinutes() * 60 + now.getSeconds() + now.getMilliseconds() / 1000; const frozen = s.over > 0;
    const act = s.slots[s.active], ac = W[act.id].color, C = rgb(ac);
    // héros
    this.recoil = (this.recoil || 0) * Math.exp(-rdt * 16); this.swapK = (this.swapK || 0) * Math.exp(-rdt * 7);
    const th0 = Math.atan2(-Math.cos(p.a), -Math.sin(p.a)); const sp = Math.hypot(p.vx, p.vy); this.lean[0] = lerp(this.lean[0], p.vy * 0.022, 1 - Math.exp(-rdt * 9)); this.lean[1] = lerp(this.lean[1], -p.vx * 0.022, 1 - Math.exp(-rdt * 9));
    const f = p.form; if (!s.dead) this.hero.visible = !(p.inv > 0 && !frozen && s.rewT <= 0 && Math.sin(t * 45) > 0.55 && p.flash >= 0 && s.time > 1.2);
    th.begin(); let oi = 0; const others = s.slots.length - 1;
    for (const k in this.models) { const m = this.models[k], i = s.slots.findIndex(q => q.id === k); if (i < 0) { m.group.visible = false; continue; } const sl = s.slots[i], isA = i === s.active; m.group.visible = !(isA && f); m.k = lerp(m.k, isA ? 1 : 0, 1 - Math.exp(-rdt * 12)); const g = m.group;
      const oa = t * 1.1 + (oi / Math.max(1, others)) * TAU; if (!isA) oi++; const kk = m.k, or = 2.05 * (1 - kk), y = lerp(1.35 + Math.sin(t * 3 + i) * 0.12, 0.95 + Math.sin(t * 2.6) * 0.07, kk);
      const rx = -Math.cos(p.a) * this.recoil * 0.28 * kk, ry = -Math.sin(p.a) * this.recoil * 0.28 * kk; g.position.set(p.x + Math.cos(oa) * or + rx, y, p.y + Math.sin(oa) * or + ry); g.scale.setScalar(lerp(0.36, 1.06, kk) * (1 + this.swapK * 0.25 * kk)); g.rotation.set(0, 0, 0); g.rotateOnWorldAxis(X, this.lean[0] + 0.12 * kk); g.rotateOnWorldAxis(Z, this.lean[1]); g.rotateY(isA ? th0 : -oa); m.update(t, frozen ? 0 : day, sl.open > 0 ? Math.min(1, sl.open * 5) : 0);
      const fx = Math.cos(p.a), fy = Math.sin(p.a), vf = (p.vx * fx + p.vy * fy) * 0.06, vs = (-p.vx * fy + p.vy * fx) * 0.055; m.bf = lerp(m.bf || 0, vf, 1 - Math.exp(-rdt * 8)); m.bs = lerp(m.bs || 0, vs, 1 - Math.exp(-rdt * 8)); poseStrap(m, m.bf, m.bs, t);
    }
    for (const k in this.forms) { const g = this.forms[k]; g.visible = !!f && f.k === k && !s.dead; if (g.visible) { g.position.set(p.x, k === 'ball' ? 1.5 : k === 'comet' ? 1.1 : 0.1, p.y); if (k === 'ball') { g.rotateOnWorldAxis(X, p.vy * sdt / 1.5); g.rotateOnWorldAxis(Z, -p.vx * sdt / 1.5); } else g.rotation.y += rdt * 5; if (k === 'comet') for (let i = 0; i < 3; i++) this.parts.add(p.x + rnd(-0.6, 0.6), rnd(0.5, 1.6), p.y + rnd(-0.6, 0.6), rnd(-1, 1), rnd(0, 3), rnd(-1, 1), 0.6, rnd(0.8, 1.7), i ? '#ff7a1f' : '#ffd27a', 1, 1); } }
    if (sp > 3 && Math.random() < rdt * 40) this.parts.add(p.x + rnd(-0.4, 0.4), 0.5, p.y + rnd(-0.4, 0.4), -p.vx * 0.1, 0.3, -p.vy * 0.1, 0.45, 0.3, ac, 1, 1);
    this.pl.position.set(p.x, 3.2, p.y); this.pl.color.set(ac); this.pl.intensity = s.dead ? 0 : 20 + (this.fl || 0) * 120; const u = this.arena.u; u.uP.value.set(p.x, p.y, s.dead ? 0 : 1, 0); u.uPC.value.set(ac).multiplyScalar(0.55); u.uH.value = ((s.hour - 1) % 12) + 1; u.uM.value = Math.min(1, s.hourT / 40); this.arena.update(rdt, t, frozen);
    this.scene.background.copy(this.arena.fog); this.scene.fog.color.copy(this.arena.fog); this.foes.update(s, t);

    // sol
    D.begin();
    if (!s.dead) { D.put(1, p.x, p.y, 1.65, ac, 0.5, 0.08); const sc = act.scd > 0 ? 1 - act.scd / (act.smax || 1) : 1; D.put(2, p.x, p.y, 1.75, ac, sc >= 1 ? 0.0 : 0.22, 1, Math.PI * sc, 0, 0); }
    for (const h of s.haz) { const k = Math.min(1, h.t / h.warn); if (h.k === 'blast') D.put(0, h.x, h.y, h.r, '#ff3a1f', 1.1, k); else if (h.k === 'sector') D.put(2, h.x, h.y, h.r, '#ff3a1f', 1.2, k, h.ha, 1, h.a); else if (h.k === 'beam') { D.put(3, h.x, h.y, 1, '#ff3a1f', 1, h.t < h.warn ? 0.35 + 0.5 * k : 0.8, h.len, h.w * 2); if (h.t >= h.warn) this.lines.add(h.x, 1.1, h.y, h.x + Math.cos(h.a) * h.len, 1.1, h.y + Math.sin(h.a) * h.len, h.w * 0.5, h.hand ? '#ff7a2a' : '#ff3f86', 0.012); D.a.a0.setW(D.i - 1, h.a); } }
    for (const e of s.enemies) { if (e.dead) continue; if (e.spawnT > 0) { D.put(0, e.x, e.y, e.r * 1.3, '#ff5a2a', 0.65, 1 - e.spawnT / e.sp0); continue; } if (e.type === 'alarm' && e.st === 1) D.put(0, e.x, e.y, 3.4, '#ff3a1f', 1, 1 - e.t / 0.72); if (e.type === 'pin' && e.st === 1) { D.put(3, e.x, e.y, 1, '#ff3a1f', 0.9, 0.9 * (1 - e.t / 0.6), 10.5, 0.9); D.a.a0.setW(D.i - 1, e.a); } if (e.type === 'b3' && e.st === 1) { D.put(3, e.x, e.y, 1, '#ff3a1f', 1, 0.9, 45, 4.6); D.a.a0.setW(D.i - 1, e.a); } if (e.sleep > 0) D.put(1, e.x, e.y, e.r * 1.7, '#7fb4ff', 0.6, 0.2); if (e.elite) D.put(1, e.x, e.y, e.r * 1.6, '#ffc24a', 0.7, 0.14); if (act.id === 'detective' && act.open > 0 && e.sleep > 0) D.put(6, e.x, e.y, e.r * 1.9, '#ff4040', 1); if (e.wet > 0 && !e.boss) D.put(4, e.x, e.y, e.r * 1.8, '#2f7bff', 0.6); }
    let dv = false; for (const z of s.zones) { const fade = Math.min(1, z.life * 2, z.t * 4); if (z.k === 'well') { D.put(5, z.x, z.y, z.r, '#3d8bff', 0.95 * fade); if (Math.random() < 0.7) { const a = rnd(0, TAU); this.parts.add(z.x + Math.cos(a) * z.r, 0.5, z.y + Math.sin(a) * z.r, -Math.cos(a) * 9 - Math.sin(a) * 6, 0, -Math.sin(a) * 9 + Math.cos(a) * 6, 0.7, 0.45, '#7ab8ff', 0, 0); } } else if (z.k === 'turret') { th.mesh('turret', z.x, Math.min(0, -1 + z.t * 5), z.y, 0, Math.atan2(-Math.cos(z.a), -Math.sin(z.a)), 0, 1); D.put(1, z.x, z.y, 1.2, '#ffd75e', 0.5 * fade, 0.15); } else if (z.k === 'fire') { D.put(4, z.x, z.y, z.r * 1.2, '#ff6a1f', 0.8 * fade); if (Math.random() < 0.22) this.parts.add(z.x + rnd(-1, 1), 0.2, z.y + rnd(-1, 1), 0, rnd(2, 4), 0, 0.5, 0.9, '#ff7a1f', 1, 0); } else if (z.k === 'decoy') { dv = true; this.decoy.position.set(z.x, 1.1 + Math.sin(t * 4) * 0.12, z.y); this.decoy.rotation.y = t * 2; this.decoy.scale.setScalar(fade * (Math.random() < 0.04 ? 1.15 : 1)); D.put(6, z.x, z.y, 2.2, '#a58bff', 0.9 * fade); D.put(1, z.x, z.y, 7 * (0.5 + 0.5 * ((t * 0.7) % 1)), '#a58bff', 0.35, 0.05); } else if (z.k === 'sun') D.put(4, z.x, z.y, 9, '#ffcf6b', 0.9 * fade); }
    this.decoy.visible = dv;
    // projectiles
    for (const q of s.shots) { const a = Math.atan2(q.vy, q.vx), ry = Math.atan2(-Math.cos(a), -Math.sin(a)); switch (q.k) {
      case 'needle': th.mesh('needle', q.x, 0.95, q.y, 0, ry, 0); th.glow(q.x, 0.95, q.y, 1.5, '#35e08a', 0, 0.6); break; case 'disc': th.mesh('disc', q.x, 0.9, q.y, 0, t * 22, 0, q.r * 1.15); th.glow(q.x, 0.9, q.y, q.r * 4, '#ffb648', 0, 0.35); break; case 'limpet': th.mesh('limpet', q.x, 0.95, q.y, 0, t * 14, 1.2); th.glow(q.x, 0.95, q.y, 1.9, '#ff5a3c', 0, 0.8); break; case 'mini': th.glow(q.x, 0.9, q.y, 1.1, '#ff7a3c', 1); break;
      case 'orb': th.glow(q.x, 0.95, q.y, 2.3, '#ff7fcb', 1); if (Math.random() < 0.6) this.parts.add(q.x, 0.95, q.y, rnd(-1, 1), rnd(0, 2), rnd(-1, 1), 0.45, 0.4, '#ffb0de', 1, 1); break; case 'plasma': th.glow(q.x, 0.95, q.y, 1.9, '#a6ff3d', 1); if (Math.random() < 0.5) this.parts.add(q.x, 0.95, q.y, rnd(-1, 1), rnd(-1, 1), rnd(-1, 1), 0.3, 0.35, '#a6ff3d', 1, 1); break;
      case 'puff': if (sdt > 0 && Math.random() < 0.55 * this.parts.q) this.parts.add(q.x, 0.8, q.y, q.vx * 0.25, rnd(0, 1.2), q.vy * 0.25, 0.6, 1.4 + q.t * 3, Math.random() < 0.35 ? '#8a4a24' : '#2f8a6c', 2, 1.5); break; case 'medal': th.mesh('medal', q.x, 0.95, q.y, t * 18, ry, 0); th.glow(q.x, 0.95, q.y, 1.7, '#ffd75e', 0, 0.5); break; case 'coin': th.mesh('coin', q.x, 0.95, q.y, 1.57, ry, 0); th.glow(q.x, 0.95, q.y, 0.9, '#ffd75e', 0, 0.7); break; case 'shard': th.mesh('shard', q.x, 0.95, q.y, t * 20, t * 13, 0); th.glow(q.x, 0.95, q.y, 1.3, '#a8fff0', 0, 0.6); break;
      case 'bubble': th.mesh('bubble', q.x, q.r * 0.9 + 0.1, q.y, 0, t, 0, q.r * (1 + Math.sin(t * 9 + q.id) * 0.05) * Math.min(1, q.t * 8, q.life * 5)); D.put(4, q.x, q.y, q.r * 2, '#3d8bff', 0.7); break; case 'wave': D.put(2, q.x - Math.cos(q.a) * q.r * 0.6, q.y - Math.sin(q.a) * q.r * 0.6, q.r * 1.45, '#5fe3ff', 1.7 * Math.min(1, q.life * 4), 0, 0.85, 1, q.a); if (Math.random() < 0.7) { const o = rnd(-q.r, q.r); this.parts.add(q.x - Math.sin(q.a) * o, rnd(0.3, 1.4), q.y + Math.cos(q.a) * o, q.vx * 0.4, 0, q.vy * 0.4, 0.3, 0.4, '#8af0ff', 0, 1); } break; } }
    for (const b of s.ebul) { th.glow(b.x, 0.95, b.y, b.mine ? 1.7 : 1.75, b.mine ? '#5fe3ff' : '#ff3a2a', 1, 1.15); }
    for (const k of s.picks) { const y = 0.45 + Math.sin(t * 4 + k.x) * 0.1; if (k.k === 'xp') { th.mesh('xp', k.x, y, k.y, 0.5, t * 3 + k.x, 0, k.v > 3 ? 1.6 : 1.1); if (k.v > 2) th.glow(k.x, y, k.y, 1.1, '#ffc23a', 0, 0.45); } else { th.mesh(k.k, k.x, y + 0.2, k.y, 0, t * 2.5, 0, 1.15); th.glow(k.x, y + 0.2, k.y, 2.6, k.k === 'rubis' ? '#ff1f55' : k.k === 'heal' ? '#3dff94' : '#5aa8ff', 0, 0.6); } }
    th.end(); D.end(rdt, t); this.parts.update(frozen ? rdt * 0.6 : rdt); this.lines.update(rdt); this.nums.update(rdt);

    // caméra
    this.intro = Math.max(0, this.intro - rdt * 0.8); const inE = this.intro ** 3; const lx = Math.cos(p.a) * 1.3 + p.vx * 0.09, lz = Math.sin(p.a) * 1.3 + p.vy * 0.09; const fk = 1 - Math.exp(-rdt * 6); let tx = p.x + lx, tz = p.y + lz; if (s.boss && !s.boss.dead) { tx = lerp(tx, s.boss.x, 0.16); tz = lerp(tz, s.boss.y, 0.16); } this.focus.x += (tx - this.focus.x) * fk; this.focus.z += (tz - this.focus.z) * fk;
    this.zoom = lerp(this.zoom, frozen ? 0.9 : s.boss ? 1.12 : 1, 1 - Math.exp(-rdt * 3)); const d = this.dist * this.zoom * (1 + inE * 1.6); this.trauma = Math.max(0, this.trauma - rdt * 1.7); const sh = this.trauma ** 2 * 1.1 * this.shakeK, n = q => Math.sin(t * 37 + q * 91) * 0.6 + Math.sin(t * 61 + q * 37) * 0.4;
    this.cam.position.set(this.focus.x + n(1) * sh + Math.sin(inE * 2) * 20, d * 0.845 + n(2) * sh, this.focus.z + d * 0.53 + n(3) * sh); this.cam.lookAt(this.focus.x + n(4) * sh * 0.6, 0.4, this.focus.z + n(5) * sh * 0.6); this.cam.rotateZ(n(6) * sh * 0.02); this.cam.updateMatrixWorld();
    this.sun.target.position.set(this.focus.x, 0, this.focus.z - 2); this.sun.position.set(this.focus.x + 10, 26, this.focus.z - 14);
    // étalonnage
    const U = this.post.u; this.stopK = lerp(this.stopK, frozen ? 1 : 0, 1 - Math.exp(-rdt * (frozen ? 14 : 7))); this.stopR = frozen ? Math.min(2.6, this.stopR + rdt * 2.6) : this.stopR; const [sx, sy] = this.screen(p.x, p.y); U.stop.value = this.stopK; U.stopC.value.set(sx, sy, this.stopR); U.tint.value.set(ac); this.rewK = lerp(this.rewK, s.rewT > 0 ? 1 : 0, 1 - Math.exp(-rdt * 10)); U.rew.value = this.rewK; this.hurtK = Math.max(0, this.hurtK - rdt * 2.2); const low = p.hp < p.max * 0.3 && !s.dead ? 0.3 + 0.18 * Math.sin(t * 6) : 0; U.hurt.value = Math.max(this.hurtK, low); U.ab.value = lerp(U.ab.value, frozen ? 0.003 : 0, 1 - Math.exp(-rdt * 6)); this.fl = Math.max(0, (this.fl || 0) - rdt * 2.4); U.expo.value = 1 + this.fl * 1.4;
  }
  render() { this.post.render(this.scene, this.cam); }
}
const X = new THREE.Vector3(1, 0, 0), Z = new THREE.Vector3(0, 0, 1);

// ------------------------------------------------------------ vitrine (menus)
export class Showcase {
  constructor(renderer, post, env) {
    this.post = post; this.r = renderer; const s = this.scene = new THREE.Scene(); s.environment = env; s.background = new THREE.Color('#06080b'); this.cam = new THREE.PerspectiveCamera(32, 1, 0.05, 80); const d = this.key = new THREE.DirectionalLight('#fff', 1.6); d.position.set(3, 7, 4); s.add(d);
    this.bu = { c: { value: new THREE.Color('#0fa862') }, t: { value: 0 }, o: { value: new THREE.Vector2(0, 0) } }; const bg = this.bg = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), new THREE.ShaderMaterial({ depthTest: false, depthWrite: false, uniforms: this.bu, vertexShader: 'varying vec2 v; void main(){ v=position.xy; gl_Position=vec4(position.xy,.999,1.); }', fragmentShader: `varying vec2 v; uniform vec3 c; uniform float t; uniform vec2 o; void main(){ vec2 p=(v-o); float r=length(p); vec3 q=mix(c*.20,vec3(.006,.008,.011),smoothstep(0.,1.35,r)); float a=atan(p.y,p.x); q*=.85+.25*sin(a*60.+sin(a*7.+t*.1)*3.)*smoothstep(.1,.9,r); gl_FragColor=vec4(q,1.); }` })); bg.frustumCulled = false; bg.renderOrder = -10; s.add(bg);
    const m = new THREE.MeshStandardMaterial({ color: '#2a2f36', metalness: 1, roughness: 0.42, envMapIntensity: 0.5 }); this.gears = []; for (const [r, n, x, y, z, sp] of [[4.6, 40, -5.6, -1.4, -6.5, 0.05], [3.1, 28, 1.2, 3.4, -7.4, -0.075], [5.6, 48, 6.6, -2.4, -8.5, -0.045], [2, 18, -1.7, -4.4, -6, 0.12]]) { const g = new THREE.Mesh(gear(r, n, 0.35, { spokes: 6, depth: 0.1, bevel: 0.05 }).rotateX(Math.PI / 2), m); g.position.set(x, y, z); s.add(g); this.gears.push([g, sp]); }
    this.stage = new THREE.Group(); s.add(this.stage); this.cache = {}; this.rot = 0; this.drag = 0; this.t = 0; this.in = 0; this.parts = new Particles(s, 300); this.off = null; this.dive = 0;
  }
  get(id) { return this.cache[id] ||= (() => { const w = buildWatch(id, { strap: 'loop' }); w.group.visible = false; w.group.position.y = 0.55; this.stage.add(w.group); return w; })(); }
  show(id) { if (this.id === id) return; if (this.id) this.cache[this.id].group.visible = false; this.id = id; const w = this.get(id); w.group.visible = true; this.in = 1; this.dir = 1; this.bu.c.value.set(W[id].color).multiplyScalar(0.55); }
  resize(w, h) { this.cam.aspect = w / h; this.cam.updateProjectionMatrix(); this.land = w > h; }
  thumb(id, px) { const w = this.get(id); const prev = this.id; for (const k in this.cache) this.cache[k].group.visible = k === id; this.stage.rotation.set(0, 0, 0); this.stage.position.set(0, 0, 0); this.gears.forEach(g => g[0].visible = false); this.bu.c.value.set(W[id].color).multiplyScalar(0.4); this.bu.o.value.set(0, 0); w.update(3.2, 10 * 3600 + 9 * 60 + 36, id === 'detective' ? 0.7 : 0); w.group.rotation.set(0, -0.32, 0); this.cam.aspect = 1; this.cam.clearViewOffset(); this.cam.position.set(0.5, 5.4, 2.7); this.cam.lookAt(0.02, 0.35, 0.12); this.cam.updateProjectionMatrix(); this.post.render(this.scene, this.cam); this.gears.forEach(g => g[0].visible = true); for (const k in this.cache) this.cache[k].group.visible = k === prev; w.group.rotation.set(0, 0, 0); }
  update(dt, mode) {
    const t = this.t += dt; this.bu.t.value = t; for (const [g, s] of this.gears) g.rotation.z += s * dt; this.in *= Math.exp(-dt * 5); const w = this.cache[this.id]; const n = new Date(), day = n.getHours() * 3600 + n.getMinutes() * 60 + n.getSeconds() + n.getMilliseconds() / 1000; if (!w) return; w.update(t, day); this.rot += this.drag * dt; this.drag *= Math.exp(-dt * 2.5);
    const st = this.stage; st.rotation.set(0.95 + Math.sin(t * 0.5) * 0.05, -0.42 + Math.sin(t * 0.37) * 0.22 + this.rot + this.in * 2.6, 0, 'XYZ'); const k = 1 - this.in * 0.35; st.scale.setScalar(k); if (Math.random() < dt * 14) this.parts.add((Math.random() - 0.5) * 8, -3 + Math.random() * 4, (Math.random() - 0.5) * 4, 0, 0.3, 0, 5, 0.06, W[this.id].color, 1, 0); this.parts.update(dt);
    const L = this.land, ox = mode === 'title' ? (L ? 0.2 : 0) : (L ? 0.2 : 0), oy = L ? 0 : mode === 'title' ? 0.155 : 0.2, z = L ? 8.2 : mode === 'title' ? 15.5 : 14.5; this.off ||= [ox, oy]; this.off[0] += (ox - this.off[0]) * (1 - Math.exp(-dt * 5)); this.off[1] += (oy - this.off[1]) * (1 - Math.exp(-dt * 5)); this.dz = this.dz === undefined ? z : this.dz + (z - this.dz) * (1 - Math.exp(-dt * 5));
    const dv = this.dive ** 3, W0 = 1000, H0 = 1000 / this.cam.aspect; const f = 1 - dv; this.cam.setViewOffset(W0, H0, -this.off[0] * W0 * f, this.off[1] * H0 * f, W0, H0); this.bu.o.value.set(this.off[0] * 2 * f, this.off[1] * 2 * f); this.cam.position.set(0, 0.25 * (1 - dv) + 0.55 * dv, this.dz * (1 - dv) + 1.05 * dv); this.cam.lookAt(0, 0.15 + 0.2 * dv, 0);
    const U = this.post.u; U.stop.value = 0; U.rew.value = 0; U.hurt.value = 0; U.ab.value = 0.001 + dv * 0.05; U.expo.value = 1.05 + dv * 2;
  }
  render() { this.post.render(this.scene, this.cam); }
}
