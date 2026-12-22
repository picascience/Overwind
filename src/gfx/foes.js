// Ennemis mécaniques, instanciés. Un seul matériau gère gel, rouille, sommeil, fissures, élite…
import * as THREE from 'three';
import { TAU, at, box, cyl, gear, merge, flat, lathe } from './geo.js';
const col = new THREE.Color();
// c: couleur, m: métal, r: rugosité, e: émission, p: pièce animée (0 fixe, 1 roule, 2 tourne, 3 ressort, 4 pendule)
function P(g, c, m = 1, r = 0.35, e = 0, p = 0) { g = g.index ? g.toNonIndexed() : g; const n = g.attributes.position.count, a = new Float32Array(n * 3), b = new Float32Array(n * 4); col.set(c); for (let i = 0; i < n; i++) { a.set([col.r, col.g, col.b], i * 3); b.set([m, r, e, p], i * 4); } g.setAttribute('color', new THREE.BufferAttribute(a, 3)); g.setAttribute('aP', new THREE.BufferAttribute(b, 4)); g.deleteAttribute('uv'); return g; }
const X = -Math.PI / 2;
const coil = (r, h, n, w) => { const pts = []; for (let i = 0; i <= n * 12; i++) { const a = i / 12 * TAU; pts.push(new THREE.Vector3(Math.cos(a) * r, i / (n * 12) * h, Math.sin(a) * r)); } return new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), n * 12, w, 6); };
const crystal = (r, h) => { const g = new THREE.CylinderGeometry(r, r * 0.9, h, 6, 1); const t = new THREE.ConeGeometry(r, h * 0.55, 6); t.translate(0, h * 0.775, 0); const b = new THREE.ConeGeometry(r * 0.9, h * 0.4, 6); b.rotateX(Math.PI); b.translate(0, -h * 0.7, 0); return [flat(g), flat(t), flat(b)]; };
const HOT = '#ff5a2a';
const GEO = {
  gear: () => [P(at(gear(1, 12, 0.34, { spokes: 4, depth: 0.2, bevel: 0.05 }), 0, 0, 0, 0, 0, X), '#8a3b30', 1, 0.36, 0, 1), P(at(cyl(0.2, 0.2, 0.62, 12), 0, 0, 0, 0, 0, X), HOT, 0, 0.4, 2.4, 1)],
  spring: () => [P(coil(0.6, 1.3, 4, 0.11), '#c4ced8', 1, 0.22, 0, 3), P(at(cyl(0.75, 0.75, 0.16, 24), 0, 1.34, 0), '#8d3b2a', 1, 0.35, 0, 3), P(at(cyl(0.34, 0.34, 0.06, 20), 0, 1.45, 0), HOT, 0, 0.4, 2.2, 3), P(at(cyl(0.7, 0.8, 0.14, 24), 0, 0.07, 0), '#6d7883', 1, 0.4)],
  pin: () => [P(at(new THREE.ConeGeometry(0.34, 1.5, 6), 0.95, 0.5, 0, 0, 0, X), '#dfe6ec', 1, 0.18), P(at(cyl(0.34, 0.24, 0.9, 6), -0.25, 0.5, 0, 0, 0, X), '#7c4a2c', 1, 0.35), P(at(new THREE.TorusGeometry(0.36, 0.09, 8, 20), 0.18, 0.5, 0, 0, Math.PI / 2), HOT, 0, 0.4, 2.4), P(at(cyl(0.42, 0.42, 0.14, 12), -0.75, 0.5, 0, 0, 0, X), '#c98a45', 1, 0.3)],
  alarm: () => [P(at(cyl(0.85, 0.85, 0.55, 32), 0, 0.75, 0, 0.9), '#b22a2a', 0.7, 0.3), P(at(cyl(0.72, 0.72, 0.6, 32), 0, 0.76, 0.0, 0.9), '#f3e9d2', 0, 0.5, 0.25), P(at(box(0.07, 0.62, 0.4, 0.02), 0, 0.8, -0.08, 0.9), '#1c1c1c', 0, 0.5), P(at(box(0.3, 0.62, 0.07, 0.02), 0.12, 0.8, 0.06, 0.9), '#1c1c1c', 0, 0.5), ...[-1, 1].flatMap(s => [P(at(new THREE.SphereGeometry(0.36, 16, 8, 0, TAU, 0, Math.PI / 2), s * 0.5, 1.2, -0.62, -0.5, 0, -s * 0.5), '#e6b34e', 1, 0.2), P(at(cyl(0.07, 0.11, 0.4, 8), s * 0.5, 0.16, 0.35, 0, 0, s * 0.4), '#e6b34e', 1, 0.3)])],
  quartz: () => [...crystal(0.5, 0.85).map(g => P(at(g, 0, 1.0, 0, 0, 0, 0), '#ff4f7a', 0, 0.12, 0.75, 2)), P(at(new THREE.TorusGeometry(0.85, 0.07, 8, 40), 0, 0.95, 0, Math.PI / 2 - 0.25), '#d6dbe2', 1, 0.2, 0, 2), P(at(new THREE.TorusGeometry(0.68, 0.05, 8, 36), 0, 0.95, 0, Math.PI / 2 + 0.5), '#c98a45', 1, 0.25, 0, 2)],
  glass: () => [P(lathe([[0.62, 0.2], [0.6, 0.55], [0.1, 0.98], [0.6, 1.4], [0.62, 1.78]], 24), '#ffd9a0', 0.1, 0.08, 0.28), P(lathe([[0, 0.22], [0.5, 0.22], [0.42, 0.55], [0, 0.8]], 20), '#ffab3d', 0, 0.8, 1.0), P(at(cyl(0.85, 0.85, 0.16, 6), 0, 0.1, 0), '#7a3f26', 0.8, 0.35), P(at(cyl(0.85, 0.85, 0.16, 6), 0, 1.86, 0), '#7a3f26', 0.8, 0.35), P(at(cyl(0.4, 0.4, 0.05, 20), 0, 1.96, 0), HOT, 0, 0.4, 1.8), ...[0, 1, 2].map(i => P(at(cyl(0.06, 0.06, 1.7, 8), Math.cos(i / 3 * TAU) * 0.74, 1, Math.sin(i / 3 * TAU) * 0.74), '#e6b34e', 1, 0.25))],
  barrel: () => [P(at(gear(1, 28, 0.3, { hole: 0, depth: 0.1, bevel: 0.03 }), 0, 0.25, 0), '#7d352b', 1, 0.35, 0, 2), P(at(cyl(0.82, 0.82, 0.75, 40), 0, 0.72, 0), '#5d646e', 1, 0.3, 0, 2), P(at(cyl(0.86, 0.86, 0.1, 40), 0, 1.1, 0), '#c98a45', 1, 0.25, 0, 2), ...[0.68, 0.52, 0.36].map(r => P(at(new THREE.TorusGeometry(r, 0.045, 6, 40), 0, 1.17, 0, X), HOT, 0, 0.4, 1.7, 2)), P(at(cyl(0.16, 0.2, 0.3, 6), 0, 1.25, 0), '#dfe6ec', 1, 0.2, 0, 2)],
  pile: () => [P(at(cyl(0.62, 0.62, 1.0, 28), 0, 0.62, 0), '#2a3138', 1, 0.3, 0, 2), P(at(cyl(0.65, 0.65, 0.3, 28), 0, 0.6, 0), '#5fe3ff', 0, 0.4, 1.5, 2), P(at(cyl(0.65, 0.65, 0.18, 28), 0, 1.1, 0), '#e0b45e', 1, 0.2, 0, 2), P(at(cyl(0.22, 0.22, 0.24, 16), 0, 1.28, 0), '#e8edf2', 1, 0.2, 0, 2), ...[0, 1, 2].map(i => P(at(box(0.1, 0.42, 0.04, 0.01), Math.sin(i / 3 * TAU) * 0.64, 0.6, Math.cos(i / 3 * TAU) * 0.64, 0, i / 3 * TAU, 0.5), '#ffffff', 0, 0.4, 1.8, 2)), P(at(cyl(0.78, 0.78, 0.1, 28), 0, 0.05, 0), '#6d7883', 1, 0.4)],
  b3: () => [P(at(gear(1, 20, 0.3, { spokes: 5, depth: 0.15, bevel: 0.04 }), 0, 0, 0, 0, 0, X), '#8f3d2f', 1, 0.3, 0, 1), P(at(gear(0.52, 14, 0.46, { hole: 0.5, depth: 0.16, bevel: 0.03 }), 0, 0, 0, 0, 0, X), '#d9dfe6', 1, 0.2, 0, 1), P(at(cyl(0.2, 0.2, 0.62, 24), 0, 0, 0, 0, 0, X), HOT, 0, 0.3, 3, 1), ...[...Array(5)].map((_, i) => P(at(at(cyl(0.05, 0.05, 0.42, 12), 0, 0, 0, 0, 0, X), 0, Math.cos(i / 5 * TAU + 0.6) * 0.7, Math.sin(i / 5 * TAU + 0.6) * 0.7), HOT, 0, 0.3, 2.5, 1))],
  b6: () => [P(at(gear(0.95, 24, 0.2, { hole: 0.55, depth: 0.1, bevel: 0.03 }), 0, 0.12, 0), '#6d7883', 1, 0.3, 0, 2), ...[0, 1, 2].map(i => P(at(cyl(0.05, 0.08, 1.75, 10), Math.cos(i / 3 * TAU) * 0.42, 0.9, Math.sin(i / 3 * TAU) * 0.42, Math.sin(i / 3 * TAU) * -0.42, 0, Math.cos(i / 3 * TAU) * 0.42), '#d9b06a', 1, 0.2)), P(at(new THREE.SphereGeometry(0.17, 20, 14), 0, 1.75, 0), HOT, 0, 0.3, 2.6), P(at(cyl(0.035, 0.035, 1.35, 8), 0, -0.68, 0), '#e8edf2', 1, 0.2, 0, 4), P(at(cyl(0.42, 0.42, 0.14, 40), 0, -1.32, 0, Math.PI / 2), '#f0bf5a', 1, 0.16, 0, 4), P(at(cyl(0.24, 0.24, 0.17, 32), 0, -1.32, 0, Math.PI / 2), HOT, 0, 0.3, 2, 4)],
  b9: () => [...crystal(0.4, 0.85).map(g => P(at(g, 0, 0.95, 0), '#ff3f86', 0, 0.08, 1.0, 2)), ...[0, 1, 2, 3, 4].flatMap(i => crystal(0.15, 0.4).map(g => P(at(at(g, 0, 0, 0, 0.55), 0, 0.6, 0.62, 0, 0, 0).rotateY(i / 5 * TAU), '#ff7ab0', 0, 0.1, 0.9, 2))), P(at(new THREE.TorusGeometry(0.98, 0.05, 10, 64), 0, 0.9, 0, X), '#e8edf2', 1, 0.16, 0, 0), P(at(new THREE.TorusGeometry(0.8, 0.035, 10, 60), 0, 0.9, 0, X + 0.6), '#d9b06a', 1, 0.2, 0, 2), P(at(gear(0.6, 20, 0.12, { hole: 0.5, bevel: 0.02 }), 0, 0.1, 0), '#5d646e', 1, 0.3)],
  b12: () => [P(at(gear(1, 48, 0.16, { spokes: 6, depth: 0.08, bevel: 0.02 }), 0, 0.12, 0), '#a8713a', 1, 0.3, 0, 2), P(at(gear(0.72, 32, 0.14, { spokes: 5, depth: 0.1, bevel: 0.02 }), 0, 0.34, 0), '#d9dfe6', 1, 0.2, 0, 5), P(at(gear(0.48, 22, 0.14, { spokes: 4, depth: 0.12, bevel: 0.02 }), 0, 0.56, 0), '#e8b85c', 1, 0.2, 0, 2), P(at(cyl(0.2, 0.3, 0.5, 32), 0, 0.72, 0), '#3b414a', 1, 0.3), P(at(new THREE.SphereGeometry(0.2, 32, 20), 0, 1.04, 0), HOT, 0, 0.2, 3.2), P(at(new THREE.TorusGeometry(0.33, 0.03, 8, 48), 0, 1.04, 0, X), '#e8edf2', 1, 0.15), ...[...Array(12)].map((_, i) => P(at(at(box(0.05, 0.1, i % 3 ? 0.09 : 0.16, 0.01), 0, 0, -0.88), 0, 0.26, 0, 0, i / 12 * TAU), i % 3 ? '#e8edf2' : HOT, i % 3 ? 1 : 0, 0.3, i % 3 ? 0 : 2, 2))],
};
export function foeMaterial() {
  const m = new THREE.MeshStandardMaterial({ vertexColors: true, metalness: 1, roughness: 1, envMapIntensity: 1.15 });
  m.onBeforeCompile = s => {
    s.uniforms.uT = foeU.uT;
    s.vertexShader = s.vertexShader.replace('#include <common>', `#include <common>
      attribute vec4 aP,iA,iB,iC; varying vec4 vP,vA,vB,vC; varying vec3 vO; mat2 rt(float a){ float c=cos(a),s=sin(a); return mat2(c,-s,s,c); }`)
      .replace('#include <beginnormal_vertex>', `#include <beginnormal_vertex>
      if(aP.w>.5&&aP.w<1.5) objectNormal.yz=rt(iB.x)*objectNormal.yz; else if(aP.w>1.5&&aP.w<2.5) objectNormal.xz=rt(iB.x)*objectNormal.xz; else if(aP.w>4.5) objectNormal.xz=rt(-iB.x*1.4)*objectNormal.xz; else if(aP.w>3.5) objectNormal.xy=rt(sin(iB.x)*.9)*objectNormal.xy;`)
      .replace('#include <begin_vertex>', `#include <begin_vertex>
      if(aP.w>.5&&aP.w<1.5) transformed.yz=rt(iB.x)*transformed.yz; else if(aP.w>1.5&&aP.w<2.5) transformed.xz=rt(iB.x)*transformed.xz; else if(aP.w>4.5) transformed.xz=rt(-iB.x*1.4)*transformed.xz; else if(aP.w>3.5) { transformed.xy=rt(sin(iB.x)*.9)*transformed.xy; transformed.y+=1.72; } else if(aP.w>2.5) transformed.y=.12+transformed.y*iB.w;
      vP=aP; vA=iA; vB=iB; vC=iC; vO=transformed;`);
    s.fragmentShader = s.fragmentShader.replace('#include <common>', `#include <common>
      uniform float uT; varying vec4 vP,vA,vB,vC; varying vec3 vO; float hh(vec3 p){ return fract(sin(dot(p,vec3(12.98,78.23,37.7)))*43758.54); } float nn(vec3 p){ vec3 i=floor(p),f=fract(p); f=f*f*(3.-2.*f); return mix(mix(mix(hh(i),hh(i+vec3(1,0,0)),f.x),mix(hh(i+vec3(0,1,0)),hh(i+vec3(1,1,0)),f.x),f.y),mix(mix(hh(i+vec3(0,0,1)),hh(i+vec3(1,0,1)),f.x),mix(hh(i+vec3(0,1,1)),hh(i+vec3(1,1,1)),f.x),f.y),f.z); } float rus,ice;`)
      .replace('#include <roughnessmap_fragment>', `rus=0.; ice=clamp(vA.y,0.,1.); if(vA.z>.01){ float n=nn(vO*3.5+vC.w)*.6+nn(vO*9.)*.4; rus=smoothstep(1.02-vA.z*.85,1.12-vA.z*.7,n+.12); }
      diffuseColor.rgb=mix(diffuseColor.rgb,mix(vec3(.2,.06,.015),vec3(.05,.3,.22),nn(vO*5.)),rus); diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.35,.8,.75),ice*.75); diffuseColor.rgb=mix(diffuseColor.rgb,vec3(1.,.45,.75),vC.y*.55); diffuseColor.rgb=mix(diffuseColor.rgb,diffuseColor.rgb*vec3(.3,.4,.9),vA.w*.7); diffuseColor.rgb=mix(diffuseColor.rgb,vec3(1.,.72,.22),vC.x*.55*step(.5,vP.x));
      float roughnessFactor=mix(mix(vP.y,.95,rus),.12,ice);`)
      .replace('#include <metalnessmap_fragment>', 'float metalnessFactor=vP.x*(1.-rus*.85)*(1.-ice*.8)*(1.-vC.y*.6);')
      .replace('#include <emissivemap_fragment>', `#include <emissivemap_fragment>
      { float fr=pow(1.-abs(dot(normalize(vViewPosition),normal)),2.5); vec3 e=vColor.rgb*vP.z*(1.-ice)*(1.-rus*.8)*(1.-vA.w*.85); e+=vec3(1.,.25,.1)*fr*.55*(1.-ice)*(1.-vC.x);
      e+=vec3(.45,1.,.85)*ice*(fr*1.6+.12+.5*step(.93,nn(vO*14.))); e+=vec3(.3,.45,1.)*vA.w*(fr*1.2+.12*(1.+sin(uT*4.))); e+=vec3(1.,.75,.25)*vC.x*fr*1.7; e+=vec3(.65,.5,1.)*vB.z*(fr*1.4+.35*step(.9,fract(vO.y*4.-uT*2.)));
      if(vB.y>.01){ float c=abs(nn(vO*4.)-.5); e+=vec3(1.,.32,.08)*(1.-smoothstep(.0,.03+.06*vB.y,c))*(1.5+3.*vB.y); }
      e+=vec3(1.,.5,.2)*vC.z*2.; e+=(vec3(.9,.7,.55)*.5+diffuseColor.rgb*.8)*vA.x*(.35+fr); totalEmissiveRadiance+=e; }`);
  }; return m;
}
export const foeU = { uT: { value: 0 } };
const YOFF = { gear: 1, b3: 1 }; const MAXN = { gear: 200, spring: 90, pin: 90, alarm: 90, quartz: 70, glass: 40, barrel: 60, pile: 14 };
export class Foes {
  constructor(scene) {
    const m = foeMaterial(); this.k = {}; this.d = new THREE.Object3D(); this.d.rotation.order = 'YXZ';
    for (const k in GEO) { const n = MAXN[k] || 2; const g = merge(GEO[k]()); const a = ['iA', 'iB', 'iC'].map(q => { const b = new THREE.InstancedBufferAttribute(new Float32Array(n * 4), 4); b.setUsage(THREE.DynamicDrawUsage); g.setAttribute(q, b); return b; }); const q = new THREE.InstancedMesh(g, m, n); q.instanceMatrix.setUsage(THREE.DynamicDrawUsage); q.frustumCulled = false; q.castShadow = true; q.receiveShadow = true; q.count = 0; scene.add(q); this.k[k] = { q, a, n, i: 0 }; }
  }
  update(sim, t) {
    foeU.uT.value = t; for (const k in this.k) this.k[k].i = 0; const d = this.d;
    if (sim) for (const e of sim.enemies) {
      const K = this.k[e.type]; if (K.i >= K.n) continue; const i = K.i++; const sp = e.spawnT > 0 ? 1 - e.spawnT / e.sp0 : 1; const tiny = e.tiny > 0;
      let s = e.r * (sp < 1 ? Math.max(0.01, 1 - (1 - sp) ** 3) : 1); if (e.r !== e.vr) { e.vr = e.vr ? e.vr + (e.r - e.vr) * 0.18 : e.r; s *= e.vr / e.r; }
      let y = (YOFF[e.type] || 0) * s + e.z, st = 1, sh = e.frozen > 0 && e.frozen < 0.5 ? Math.sin(t * 70) * 0.06 : 0;
      if (e.type === 'spring') st = e.z > 0 ? 1.25 : e.t < 0.25 && e.st === 0 ? 0.45 + e.t * 2 : 1; if (e.type === 'alarm' && e.st === 1) sh += Math.sin(t * 90) * 0.12;
      if (e.stun > 0) sh += Math.sin(t * 60 + e.id) * 0.1; if (!e.boss && e.flash > 0.2) s *= 1 + e.flash * 0.14; if (sp < 1) y += (1 - sp) * (e.boss ? 14 : 0);
      d.position.set(e.x + sh, y, e.y); d.rotation.set(0, -e.a - (e.type === 'pin' ? 0 : Math.PI / 2), 0);
      if (e.type === 'gear' || e.type === 'b3') d.rotation.y = -e.a + Math.PI / 2; if (e.sleep > 0) d.rotation.z = 0.3; if (e.flung > 0) d.rotation.x = t * 20;
      if (e.type === 'glass' && e.st2 > 0) d.rotation.x = e.st2 * Math.PI * 2; d.scale.set(s, s, s); d.updateMatrix(); K.q.setMatrixAt(i, d.matrix);
      const [A, B, C] = K.a; A.setXYZW(i, e.flash * 0.9, e.frozen > 0 ? 1 : 0, Math.min(1, e.rust / 5), e.sleep > 0 ? 1 : 0); B.setXYZW(i, e.type === 'gear' || e.type === 'b3' ? e.ph : e.ph, e.stored > 0 ? Math.min(1, e.stored / Math.max(40, e.hp)) + 0.15 : 0, e.mark > 0 ? 1 : 0, st); C.setXYZW(i, e.elite ? 1 : 0, tiny ? 1 : 0, (sp < 1 ? 1 - sp : 0) + (e.type === 'alarm' && e.st === 1 ? 0.5 + 0.5 * Math.sin(t * 40) : 0) + (e.type === 'quartz' && e.st === 1 ? 0.5 : 0) + (e.type === 'pin' && e.st === 1 ? 0.4 : 0) + (e.bombs.length ? 0.35 * (Math.sin(t * 30) > 0 ? 1 : 0) : 0), e.id % 17);
    }
    for (const k in this.k) { const K = this.k[k]; K.q.count = K.i; K.q.visible = K.i > 0; if (K.i) { K.q.instanceMatrix.needsUpdate = true; for (const a of K.a) a.needsUpdate = true; } }
  }
}
