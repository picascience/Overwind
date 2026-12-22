// Les montres, entièrement construites par le code (aucun modèle, aucune image).
// Repère : cadran vers +Y, 12 h vers -Z, boîtier de rayon 1.
import * as THREE from 'three';
import { TAU, at, box, cyl, lathe, flat, merge, gear, poly, superShape } from './geo.js';
import { REAL } from './realwatches.js';
import { buildReve } from './revemodel.js';
import { NEW } from './newwatches.js';

const C = h => new THREE.Color(h);
const metal = (c, r = 0.2, o = {}) => new THREE.MeshStandardMaterial({ color: C(c), metalness: 1, roughness: r, envMapIntensity: 1.25, ...o });
const plast = (c, r = 0.45, o = {}) => new THREE.MeshStandardMaterial({ color: C(c), metalness: 0, roughness: r, ...o });
const glow = (c, i = 2.2) => new THREE.MeshBasicMaterial({ color: C(c).multiplyScalar(i) });
const lit = (c, i = 0.5) => new THREE.MeshStandardMaterial({ color: C(c), emissive: C(c), emissiveIntensity: i, roughness: 0.5 });

// ------------------------------------------------------------- cadrans dessinés
const S = 1024;
function canvas(draw, s = S) { const c = document.createElement('canvas'); c.width = c.height = s; const g = c.getContext('2d'); g.scale(s / 2, s / 2); g.translate(1, 1); draw(g); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return t; }
const font = (g, px, w = 500) => { g.font = `${w} 100px "Jost Variable", Futura, sans-serif`; g._k = px / 100; };
function text(g, s, x, y, px, col, w = 500, sp = 0, rot = 0) { g.save(); g.translate(x, y); g.rotate(rot); font(g, px, w); g.scale(px / 100, px / 100); g.fillStyle = col; g.textAlign = 'center'; g.textBaseline = 'middle'; try { g.letterSpacing = sp + 'px'; } catch { } g.fillText(s, sp / 2, 0); g.restore(); }
const ticks = (g, n, r1, r2, w, col, skip) => { g.fillStyle = col; for (let i = 0; i < n; i++) { if (skip && i % skip === 0) continue; g.save(); g.rotate(i / n * TAU); g.fillRect(-w / 2, -r2, w, r2 - r1); g.restore(); } };
const radial = (g, a, b, r = 1) => { const q = g.createRadialGradient(0, 0, 0, 0, 0, r); q.addColorStop(0, a); q.addColorStop(1, b); g.fillStyle = q; g.fillRect(-1, -1, 2, 2); };
const brand = (g, col, y = -0.36, k = 1) => { text(g, 'OVERWIND', 0, y, 0.105 * k, col, 600, 14); };
const ROM = ['XII', 'I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX', 'X', 'XI'];

// reflet soleillé : l'éclat tourne vraiment avec la montre, comme un cadran brossé
function sunray(m, k = 1, col = '#ffffff') {
  m.onBeforeCompile = s => {
    s.uniforms.srK = { value: k }; s.uniforms.srC = { value: C(col) };
    s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 vLp; varying vec3 vRad; varying vec3 vWp2;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvLp=position; vRad=normalize(mat3(modelMatrix)*vec3(position.x,0.,position.z)+1e-5); vWp2=(modelMatrix*vec4(position,1.)).xyz;');
    s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nvarying vec3 vLp; varying vec3 vRad; varying vec3 vWp2; uniform float srK; uniform vec3 srC; float srH(float n){ return fract(sin(n)*43758.5453); }')
      .replace('#include <emissivemap_fragment>', `#include <emissivemap_fragment>
      { float an=atan(vLp.z,vLp.x)*57.2958*3.; float f=floor(an); float n=mix(srH(f),srH(f+1.),fract(an)); float n2=srH(floor(an*4.));
        vec3 V=normalize(cameraPosition-vWp2); vec3 T=normalize(vRad); float s=0.;
        vec3 H1=normalize(V+normalize(vec3(.3,1.,-.45))); vec3 H2=normalize(V+normalize(vec3(-.8,.8,.5)));
        float a=dot(T,H1), b=dot(T,H2); s+=pow(max(0.,1.-a*a),90.)*1.; s+=pow(max(0.,1.-b*b),60.)*.55;
        s*=smoothstep(.0,.25,length(vLp.xz));
        totalEmissiveRadiance+=diffuseColor.rgb*srC*s*srK*(.75+.35*n+.25*n2); diffuseColor.rgb*=.86+.16*n+.08*n2; }`);
  };
  m.customProgramCacheKey = () => 'sunray'; return m;
}
const crystalMat = new THREE.MeshStandardMaterial({ color: C('#2a323c'), metalness: 1, roughness: 0.03, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false, envMapIntensity: 0.55 });
function verdigris(m) {
  m.onBeforeCompile = s => {
    s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 vLp;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvLp=position;');
    s.fragmentShader = s.fragmentShader.replace('#include <common>', `#include <common>\nvarying vec3 vLp; float hh(vec3 p){ return fract(sin(dot(p,vec3(12.98,78.23,37.7)))*43758.54); } float nn(vec3 p){ vec3 i=floor(p),f=fract(p); f=f*f*(3.-2.*f); return mix(mix(mix(hh(i),hh(i+vec3(1,0,0)),f.x),mix(hh(i+vec3(0,1,0)),hh(i+vec3(1,1,0)),f.x),f.y),mix(mix(hh(i+vec3(0,0,1)),hh(i+vec3(1,0,1)),f.x),mix(hh(i+vec3(0,1,1)),hh(i+vec3(1,1,1)),f.x),f.y),f.z); }`)
      .replace('#include <metalnessmap_fragment>', `#include <metalnessmap_fragment>\nfloat vg=nn(vLp*4.)*.5+nn(vLp*11.)*.3+nn(vLp*27.)*.2; vg=smoothstep(.47,.62,vg); diffuseColor.rgb=mix(diffuseColor.rgb*(.7+.5*nn(vLp*8.)),vec3(.09,.42,.34)*(.7+.6*nn(vLp*30.)),vg); metalnessFactor*=1.-vg*.9; roughnessFactor=mix(roughnessFactor,.92,vg);`);
  }; m.customProgramCacheKey = () => 'verdi'; return m;
}

// ------------------------------------------------------------- pièces communes
const caseProfile = (r = 1, h = 0.34) => [[0, -h * 0.5], [r * 0.86, -h * 0.5], [r * 0.95, -h * 0.4], [r, -h * 0.15], [r, h * 0.2], [r * 0.96, h * 0.36], [r * 0.9, h * 0.42]];
const bezelRing = (r1, r2, y0, y1, n = 96) => lathe([[r1, y0], [r1, y1 * 0.8 + y0 * 0.2], [r1 + (r2 - r1) * 0.25, y1], [r1 + (r2 - r1) * 0.7, y1 * 0.85 + y0 * 0.15], [r2, y0]], n);
function fluted(r1, r2, y0, y1, n = 72) { // lunette cannelée, façon MTP-1302
  const seg = n * 2, pos = []; const v = (r, i, y) => { const a = i / seg * TAU; return [Math.cos(a) * r, y, Math.sin(a) * r]; };
  for (let i = 0; i < seg; i++) { const o = k => (k % 2 ? 0.024 : 0); const A = v(r1, i, y1), B = v(r1, i + 1, y1), a = v(r2 + o(i), i, y0 + o(i) * 0.8), b = v(r2 + o(i + 1), i + 1, y0 + o(i + 1) * 0.8), m1 = v((r1 + r2) / 2 + o(i) * 0.6, i, y1 - (y1 - y0) * 0.28 + o(i)), m2 = v((r1 + r2) / 2 + o(i + 1) * 0.6, i + 1, y1 - (y1 - y0) * 0.28 + o(i + 1)); pos.push(...A, ...B, ...m1, ...B, ...m2, ...m1, ...m1, ...m2, ...a, ...m2, ...b, ...a); }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(new Float32Array(pos.length / 3 * 2), 2)); g.computeVertexNormals(); return g;
}
const lugs = (w = 0.24, x = 0.52, z = 0.93, y = -0.05, len = 0.42) => [[1, 1], [-1, 1], [1, -1], [-1, -1]].map(([a, b]) => { const g = box(w * 0.85, 0.24, len + 0.12, 0.06, 2), p = g.attributes.position; for (let i = 0; i < p.count; i++) { const k = p.getZ(i) * b / len + 0.5; p.setY(i, p.getY(i) * (1.12 - 0.45 * k)); p.setX(i, p.getX(i) * (1.15 - 0.3 * k)); } g.computeVertexNormals(); return at(g, a * x, y + 0.01, b * z, b * 0.36, 0, 0); });
const crown = (x = 1.1, r = 0.11) => [at(gear(r, 18, 0.16, { hole: 0, depth: 0.14, bevel: 0.01 }), x, 0, 0, 0, 0, Math.PI / 2), at(cyl(0.05, 0.05, 0.14, 12), x - 0.09, 0, 0, 0, 0, Math.PI / 2)];
const pusher = (a, r = 1.06) => at(cyl(0.075, 0.075, 0.2, 16), Math.cos(a) * r, 0, Math.sin(a) * r, 0, -a, Math.PI / 2);
const disc = (r, y, n = 96) => { const g = new THREE.CircleGeometry(r, n); g.rotateX(-Math.PI / 2); g.translate(0, y, 0); return g; };
const batons = (r, len, w, y, h = 0.035, skip = []) => { const l = []; for (let i = 0; i < 12; i++) { if (skip.includes(i)) continue; const a = i / 12 * TAU; const d = i === 0; for (const o of d ? [-w * 0.8, w * 0.8] : [0]) l.push(at(at(box(w, h, len, 0.008), o, 0, -r), 0, y, 0, 0, -a, 0)); } return l; };
const hand = (len, w, tail = 0.15, h = 0.02, tip = 0.35) => poly([[-w / 2, -tail], [w / 2, -tail], [w / 2, len * (1 - tip * 0.3)], [0, len], [-w / 2, len * (1 - tip * 0.3)]], h, 0.004);
const dauphine = (len, w) => { const g = new THREE.BufferGeometry(); const h = 0.035, T = [0, 0, -len], L = [-w / 2, 0, 0], R = [w / 2, 0, 0], B = [0, 0, len * 0.18], U = [0, h, 0]; g.setAttribute('position', new THREE.Float32BufferAttribute([...L, ...U, ...T, ...T, ...U, ...R, ...R, ...U, ...B, ...B, ...U, ...L].flatMap(x => x), 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(new Float32Array(24), 2)); g.computeVertexNormals(); const g2 = g.clone(); const p = g2.attributes.position; for (let i = 0; i < p.count; i += 3) { const x = p.getX(i), y = p.getY(i), z = p.getZ(i); p.setXYZ(i, p.getX(i + 2), p.getY(i + 2), p.getZ(i + 2)); p.setXYZ(i + 2, x, y, z); } g2.computeVertexNormals(); return g.attributes.normal.getY(0) > 0 ? g : g2; };

const Y = 0.09; // hauteur du cadran

// ------------------------------------------------------------- fiches
const SPEC = {
  tourbillon(b) {
    const gold = metal('#e6a57c', 0.16), brass = metal('#e8b45a', 0.25), dark = metal('#3b3f47', 0.42), st = metal('#cfd5dc', 0.22);
    b.add(gold, lathe(caseProfile()), ...lugs(), ...crown(), bezelRing(0.84, 0.99, 0.13, 0.23), lathe([[0.72, Y], [0.72, Y + 0.05], [0.84, Y + 0.09], [0.84, Y]], 72));
    b.add(dark, disc(0.85, -0.09), at(box(1.45, 0.05, 0.16, 0.02), 0, -0.01, -0.08, 0, 0.5, 0), at(box(0.13, 0.05, 1.3, 0.02), 0.12, -0.02, 0, 0, 0.25, 0), at(cyl(0.34, 0.34, 0.03, 40), 0, -0.06, 0.4));
    b.add(brass, ...[...Array(12)].map((_, i) => at(at(box(0.03, 0.03, 0.1, 0.008), 0, 0, -0.78), 0, Y + 0.075, 0, 0, -i / 12 * TAU)));
    b.add(lit('#e0245c', 0.35), ...[[-0.34, -0.3], [0.36, -0.22], [0.0, -0.02], [-0.42, 0.24], [0.45, 0.25]].map(([x, z]) => at(cyl(0.035, 0.035, 0.03, 14), x, 0.04, z)));
    const G = (r, n, x, z, y, sp, m, o) => { const q = b.part(m, gear(r, n, 0.025, { spokes: 5, bevel: 0.006, ...o })); q.position.set(x, y, z); b.anim.push(t => { q.rotation.y = t * sp; }); return q; };
    G(0.36, 34, -0.34, -0.3, 0.0, 0.5, brass); G(0.27, 26, 0.36, -0.22, -0.02, -0.75, st); G(0.17, 16, -0.42, 0.24, 0.01, -1.1, brass); G(0.15, 14, 0.45, 0.25, 0.01, 1.4, st);
    const cage = b.part(st, merge([at(new THREE.TorusGeometry(0.29, 0.016, 8, 48), 0, 0, 0, Math.PI / 2), at(box(0.58, 0.025, 0.035, 0.01), 0, 0.03, 0), at(box(0.035, 0.025, 0.58, 0.01), 0, 0.03, 0)])); cage.position.set(0, 0.05, 0.4);
    const bal = b.part(brass, merge([at(new THREE.TorusGeometry(0.2, 0.022, 8, 40), 0, 0, 0, Math.PI / 2), at(box(0.4, 0.02, 0.03, 0.008), 0, 0, 0)])); bal.position.set(0, 0.0, 0.4); b.anim.push(t => { cage.rotation.y = -t * 1.05; bal.rotation.y = Math.sin(t * 9) * 1.4; });
    b.hands([dauphine(0.42, 0.09), gold], [dauphine(0.66, 0.07), gold], null); b.strap('leather', plast('#4a2413', 0.6), plast('#e9b27a', 0.6), '#4a2413');
  },
  detonante(b) {
    const blk = metal('#23262b', 0.32), red = lit('#ff3b1f', 0.7); b.sq = true;
    b.add(blk, at(poly(superShape(1.0, 8, 1, TAU / 16), 0.24, 0.05), 0, -0.21, 0), ...lugs(0.3, 0.5, 0.95), pusher(-0.5, 1.1), pusher(0.5, 1.1), pusher(Math.PI - 0.5, 1.1), pusher(Math.PI + 0.5, 1.1));
    b.add(metal('#ffb11f', 0.4), lathe([[0.76, 0.14], [0.77, 0.2], [0.9, 0.19], [0.93, 0.13]], 8 * 6)); b.add(blk, ...[...Array(8)].map((_, i) => at(at(box(0.15, 0.03, 0.16, 0.01), 0, 0.185, -0.845, 0, 0.5, 0), 0, 0, 0, 0, -(i + 0.5) / 8 * TAU)));
    b.add(metal('#c9ced4', 0.25), ...[...Array(8)].map((_, i) => at(cyl(0.05, 0.05, 0.03, 6), Math.cos((i) / 8 * TAU) * 0.845, 0.2, Math.sin(i / 8 * TAU) * 0.845)));
    b.dial(canvas(g => { g.fillStyle = '#0a0506'; g.fillRect(-1, -1, 2, 2); g.strokeStyle = '#3a0e0a'; g.lineWidth = 0.01; for (let i = -9; i < 10; i++) { g.beginPath(); g.moveTo(i / 10, -1); g.lineTo(i / 10, 1); g.moveTo(-1, i / 10); g.lineTo(1, i / 10); g.stroke(); } brand(g, '#ff8a6a', -0.42, 0.8); text(g, 'DÉTONATION INTERNE', 0, 0.43, 0.06, '#c9452c', 600, 8); }), new THREE.MeshStandardMaterial({ roughness: 0.3, metalness: 0.2 }), 0.78);
    b.digits('#ff4a2a', 0.0, 0.42, t => { const c = 9.99 - (t % 10); return [Math.floor(c), Math.floor((c % 1) * 10), Math.floor((c * 100) % 10)]; });
    b.add(red, ...[-0.3, 0, 0.3].map(x => at(cyl(0.045, 0.045, 0.03, 16), x, Y + 0.02, 0.3))); b.strap('rubber', plast('#17181b', 0.7), red);
  },
  detective(b) {
    const s = metal('#e4e8ee', 0.1), rg = metal('#caa15a', 0.2);
    b.add(s, lathe(caseProfile(1, 0.32)), ...lugs(0.16, 0.5), ...crown(), bezelRing(0.88, 0.99, 0.12, 0.2)); b.add(rg, at(cyl(0.07, 0.09, 0.26, 20), 0, 0.02, -1.08, -Math.PI / 2, 0, 0), at(cyl(0.05, 0.05, 0.5, 16), 0, 0.12, 0.99, 0, 0, Math.PI / 2));
    b.dial(canvas(g => { radial(g, '#fffdf5', '#e9e3d2'); ticks(g, 60, 0.87, 0.92, 0.007, '#273247'); for (let i = 0; i < 12; i++) text(g, ROM[i], Math.sin(i / 12 * TAU) * 0.7, -Math.cos(i / 12 * TAU) * 0.7, 0.2, '#1b2740', 500, 0, i / 12 * TAU + (i > 3 && i < 9 ? Math.PI : 0)); brand(g, '#1b2740', -0.38, 0.85); text(g, 'DÉTECTIVE', 0, 0.36, 0.055, '#9a2f2f', 500, 12); }), new THREE.MeshStandardMaterial({ roughness: 0.6, color: '#b9b7b0' }), 0.88);
    const bl = metal('#2453d6', 0.2); b.hands([dauphine(0.44, 0.1), bl], [dauphine(0.7, 0.075), bl], [hand(0.78, 0.014, 0.22, 0.01), metal('#c22', 0.3)]);
    const lid = new THREE.Group(); lid.position.set(0, 0.2, 0.99); const L = (m, ...g) => { const q = new THREE.Mesh(merge(g), m); q.position.z = -0.99; lid.add(q); };
    L(s, new THREE.TorusGeometry(0.9, 0.05, 10, 72).rotateX(Math.PI / 2)); L(glow('#ff4040', 1.6), at(box(1.5, 0.008, 0.012, 0.002), 0, 0, 0), at(box(0.012, 0.008, 1.5, 0.002), 0, 0, 0), new THREE.TorusGeometry(0.42, 0.008, 6, 48).rotateX(Math.PI / 2), new THREE.TorusGeometry(0.16, 0.008, 6, 32).rotateX(Math.PI / 2)); L(crystalMat, disc(0.88, 0));
    b.g.add(lid); b.lid = lid; b.anim.push((t, o) => { const k = o.open ?? (0.5 + 0.5 * Math.sin(t * 0.8)); lid.rotation.x = -(0.02 + k * 1.15) * -1; });
    b.strap('leather', plast('#16213f', 0.55), plast('#d8dfef', 0.6));
  },
  retrograde(b) {
    const w = metal('#dfe9f2', 0.12), ice = lit('#7fe9ff', 0.6);
    b.add(w, lathe(caseProfile(1, 0.36)), ...lugs(0.2, 0.52), ...crown(-1.1), bezelRing(0.86, 1.0, 0.13, 0.24));
    b.dial(canvas(g => {
      radial(g, '#cfeefa', '#4a9cc4'); g.lineCap = 'butt'; const arc = (y, r, n, lab) => { g.strokeStyle = '#0c3a55'; g.lineWidth = 0.012; g.beginPath(); g.arc(0, y, r, Math.PI * 1.15, Math.PI * 1.85); g.stroke(); for (let i = 0; i <= n; i++) { const a = Math.PI * (1.15 + 0.7 * i / n), m = i % (n / lab.length | 0 || 1) === 0; g.lineWidth = m ? 0.018 : 0.008; g.beginPath(); g.moveTo(Math.cos(a) * r, y + Math.sin(a) * r); g.lineTo(Math.cos(a) * (r - (m ? 0.09 : 0.05)), y + Math.sin(a) * (r - (m ? 0.09 : 0.05))); g.stroke(); } lab.forEach((s, i) => { const a = Math.PI * (1.15 + 0.7 * i / (lab.length - 1)); text(g, s, Math.cos(a) * (r + 0.09), y + Math.sin(a) * (r + 0.09), 0.095, '#0b3047', 600); }); };
      arc(0.12, 0.72, 24, ['0', '3', '6', '9', '12']); arc(0.86, 0.6, 30, ['60', '45', '30', '15', '0']); brand(g, '#0b3047', -0.18, 0.8);
      g.fillStyle = '#0b3047'; for (const [x, k] of [[-0.12, -1], [0.0, -1], [0.12, -1]]) { g.beginPath(); g.moveTo(x + 0.05, 0.02 - 0.05); g.lineTo(x - 0.05, 0.02); g.lineTo(x + 0.05, 0.02 + 0.05); g.fill(); }
    }), sunray(new THREE.MeshStandardMaterial({ metalness: 0.5, roughness: 0.35 }), 1.3), 0.87);
    const dk = metal('#0d3d5c', 0.25); const h1 = b.part(dk, hand(0.62, 0.05, 0.1, 0.02)); h1.position.set(0, Y + 0.03, 0.12); const h2 = b.part(ice, hand(0.5, 0.035, 0.08, 0.02)); h2.position.set(0, Y + 0.03, 0.86 - 0.02);
    b.add(w, at(cyl(0.06, 0.06, 0.06, 20), 0, Y + 0.03, 0.12), at(cyl(0.05, 0.05, 0.06, 20), 0, Y + 0.03, 0.8)); h2.position.z = 0.8;
    b.anim.push((t, o) => { const d = o.now || 0; h1.rotation.y = 1.08 - 2.16 * ((d / 43200) % 1); const s = (t * 0.25) % 1, k = s < 0.88 ? s / 0.88 : 1 - (s - 0.88) / 0.12; h2.rotation.y = 0.95 - 1.9 * k * k * (3 - 2 * k); });
    b.strap('leather', plast('#6f8ea3', 0.6), plast('#ffffff', 0.6));
  },
  jouvence(b) {
    const pk = plast('#ff7fc4', 0.22), cr = plast('#fff4e2', 0.3), cols = ['#ff5b6e', '#ffb02e', '#38c98a', '#3aa8ff', '#a86bff', '#ff7fc4'];
    b.add(pk, lathe([[0, -0.2], [0.8, -0.2], [0.97, -0.12], [1.04, 0.03], [0.98, 0.17], [0.88, 0.22], [0.8, 0.17]], 72), ...lugs(0.34, 0.45, 0.95)); b.add(plast('#ffd23f', 0.25), at(new THREE.SphereGeometry(0.15, 24, 16), 1.12, 0, 0));
    b.dial(canvas(g => { g.fillStyle = '#fffaf0'; g.fillRect(-1, -1, 2, 2); for (let i = 0; i < 12; i++) { const a = i / 12 * TAU; g.fillStyle = cols[i % 6]; g.beginPath(); g.moveTo(0, 0); g.arc(0, 0, 0.99, a - TAU / 24 - Math.PI / 2, a + TAU / 24 - Math.PI / 2); g.fill(); } g.fillStyle = '#fffaf0'; g.beginPath(); g.arc(0, 0, 0.5, 0, TAU); g.fill(); for (let i = 0; i < 12; i++) text(g, String(i || 12), Math.sin(i / 12 * TAU) * 0.74, -Math.cos(i / 12 * TAU) * 0.74 + 0.01, 0.27, '#ffffff', 800); }), new THREE.MeshStandardMaterial({ roughness: 0.35 }), 0.86);
    b.hands([hand(0.38, 0.13, 0.1, 0.03, 1.6), plast('#ff5b6e', 0.25)], [hand(0.56, 0.1, 0.1, 0.03, 1.4), plast('#3aa8ff', 0.25)], [hand(0.6, 0.03, 0.15, 0.02), plast('#ffb02e', 0.25)]); b.add(cr, at(cyl(0.1, 0.1, 0.16, 24), 0, Y + 0.04, 0)); b.strap('rubber', pk, cr);
  },
  patine(b) {
    const br = verdigris(metal('#a8713a', 0.38)); b.add(br, lathe(caseProfile(1, 0.38)), ...lugs(0.26), ...crown(1.13, 0.16), bezelRing(0.83, 1.01, 0.13, 0.26));
    b.dial(canvas(g => { radial(g, '#e9d9b0', '#a98549'); let s = 7; const r = () => (s = (s * 16807) % 2147483647) / 2147483647; for (let i = 0; i < 260; i++) { const a = r() * TAU, q = Math.sqrt(r()); g.fillStyle = r() < 0.4 ? 'rgba(56,120,96,.10)' : 'rgba(92,52,18,.10)'; g.beginPath(); g.arc(Math.cos(a) * q, Math.sin(a) * q, r() * 0.09, 0, TAU); g.fill(); } ticks(g, 60, 0.92, 0.96, 0.01, '#3f2a12'); for (let i = 0; i < 12; i++) { const a = i / 12 * TAU; text(g, i % 3 ? '' : String(i || 12), Math.sin(a) * 0.7, -Math.cos(a) * 0.7, 0.3, '#3f2a12', 600); if (i % 3) { g.save(); g.rotate(a); g.fillStyle = '#3f2a12'; g.fillRect(-0.03, -0.84, 0.06, 0.22); g.fillStyle = '#7fae8c'; g.fillRect(-0.015, -0.82, 0.03, 0.18); g.restore(); } } brand(g, '#3f2a12', -0.34, 0.85); text(g, 'ANNO MCM', 0, 0.38, 0.06, '#5d4220', 500, 10); }), new THREE.MeshStandardMaterial({ roughness: 0.75 }), 0.84);
    const h = metal('#4a3318', 0.5), l = lit('#8fd6ae', 0.3); b.hands([merge([hand(0.44, 0.1, 0.1)]), h], [hand(0.68, 0.08, 0.1), h], [hand(0.74, 0.016, 0.2, 0.01), l]); b.strap('leather', plast('#6b4a2a', 0.85), plast('#cdb489', 0.8));
  },
  medaillee(b) {
    const au = metal('#f2c14e', 0.16), au2 = metal('#c98f27', 0.32); b.add(au, lathe(caseProfile(1.02, 0.36)), ...lugs(0.28), ...crown(1.13)); b.add(au2, bezelRing(0.7, 1.0, 0.13, 0.22));
    const cc = ['#e23b4e', '#2f86ff', '#31c48d', '#b05cff']; for (let i = 0; i < 12; i++) { const a = i / 12 * TAU; b.add(i % 3 ? au : lit(cc[i / 3], 0.35), at(cyl(0.085, 0.085, 0.05, 24), Math.sin(a) * 0.85, 0.215, -Math.cos(a) * 0.85)); if (i % 3 === 0) b.add(au, at(new THREE.TorusGeometry(0.09, 0.016, 8, 28), Math.sin(a) * 0.85, 0.235, -Math.cos(a) * 0.85, Math.PI / 2)); }
    const coin = new THREE.Group(); const face = new THREE.Mesh(disc(0.68, 0.032), sunray(new THREE.MeshStandardMaterial({ metalness: 0.9, roughness: 0.3, map: canvas(g => { radial(g, '#ffe08a', '#c58a1d'); g.strokeStyle = '#8a5a0c'; for (let k = 0; k < 24; k++) { g.save(); g.rotate(k / 24 * TAU); g.lineWidth = 0.01; g.beginPath(); g.ellipse(0, -0.42, 0.16, 0.42, 0, 0, TAU); g.stroke(); g.restore(); } g.fillStyle = '#ffdc7d'; g.beginPath(); g.arc(0, 0, 0.3, 0, TAU); g.fill(); g.lineWidth = 0.02; g.stroke(); for (let k = 0; k < 8; k++) { g.save(); g.rotate(k / 8 * TAU); g.fillStyle = '#a8700f'; g.beginPath(); g.moveTo(0, -0.27); g.lineTo(0.05, -0.08); g.lineTo(-0.05, -0.08); g.fill(); g.restore(); } ticks(g, 72, 0.92, 0.98, 0.014, '#8a5a0c'); }) }), 0.9, '#fff1c4')); coin.add(face, new THREE.Mesh(cyl(0.68, 0.68, 0.06, 64), au2)); coin.position.y = Y; b.g.add(coin);
    b.anim.push(t => { coin.rotation.y = -t * 0.35; }); const w = metal('#fff3cf', 0.15); b.hands([dauphine(0.36, 0.09), w], [dauphine(0.56, 0.07), w], null, 0.045); b.strap('steel', au, au2);
  },
  solaire(b) {
    const au = metal('#ffcf6b', 0.12), am = metal('#d98a1e', 0.28); b.add(au, lathe(caseProfile(0.98, 0.34)), ...lugs(0.24), ...crown(1.1)); const rays = []; for (let i = 0; i < 24; i++) { const a = i / 24 * TAU, big = i % 2 === 0; const g = new THREE.ConeGeometry(0.095, big ? 0.34 : 0.24, 4, 1); g.rotateY(Math.PI / 4); g.scale(1, 1, 0.55); g.rotateX(-Math.PI / 2); rays.push(at(at(flat(g), 0, 0, -(big ? 0.95 : 0.9)), 0, 0.17, 0, 0, -a, 0)); } b.add(metal('#ffdc8a', 0.14, { flatShading: true }), ...rays); b.add(am, bezelRing(0.72, 0.83, 0.12, 0.23));
    b.dial(canvas(g => { radial(g, '#ff9d1f', '#6b1f02'); g.strokeStyle = 'rgba(255,220,140,.35)'; g.lineWidth = 0.006; for (let i = 0; i < 48; i++) { g.save(); g.rotate(i / 48 * TAU); g.beginPath(); g.moveTo(0, 0); g.bezierCurveTo(0.25, -0.3, -0.25, -0.6, 0, -1); g.stroke(); g.restore(); } for (let i = 0; i < 12; i++) text(g, ROM[i], Math.sin(i / 12 * TAU) * 0.78, -Math.cos(i / 12 * TAU) * 0.78, 0.19, '#ffeec2', 600, 0, i / 12 * TAU); }), sunray(new THREE.MeshStandardMaterial({ metalness: 0.6, roughness: 0.35 }), 1.6, '#fff0c0'), 0.73);
    const fin = new THREE.BufferGeometry(); fin.setAttribute('position', new THREE.Float32BufferAttribute([-0.015, 0, 0.3, 0.015, 0, 0.3, 0, 0.34, -0.36, 0.015, 0, 0.3, 0.015, 0, -0.36, 0, 0.34, -0.36, 0.015, 0, -0.36, -0.015, 0, -0.36, 0, 0.34, -0.36, -0.015, 0, -0.36, -0.015, 0, 0.3, 0, 0.34, -0.36], 3)); fin.setAttribute('uv', new THREE.Float32BufferAttribute(new Float32Array(24), 2)); fin.computeVertexNormals(); au.side = THREE.DoubleSide; b.add(au, at(fin, 0, Y, 0)); const l = glow('#ffd873', 1.8); b.hands([hand(0.36, 0.07), l], [hand(0.58, 0.05), l], null); b.strap('mesh', au, am);
  },
  abyssale(b) {
    const st = metal('#aeb8c4', 0.24), bl = new THREE.MeshPhysicalMaterial({ color: C('#06224f'), roughness: 0.12, metalness: 0.2, clearcoat: 1, clearcoatRoughness: 0.05 }), lu = lit('#a8f5ff', 0.85); b.add(st, lathe(caseProfile(1, 0.44)), ...lugs(0.28), ...crown(1.13, 0.15), at(box(0.18, 0.26, 0.5, 0.05), 1.02, 0, 0)); b.add(metal('#66717d', 0.5), flat(at(gear(1.07, 60, 0.12, { hole: 0.76, depth: 0.03, bevel: 0.012, curve: 32 }), 0, 0.2, 0)));
    b.add(bl, lathe([[0.79, 0.24], [0.8, 0.29], [1.0, 0.27], [1.02, 0.2]], 96)); b.add(lu, ...[...Array(12)].map((_, i) => i ? at(at(box(i % 3 ? 0.025 : 0.05, 0.012, 0.13, 0.004), 0, 0.287, -0.9), 0, 0, 0, 0, -i / 12 * TAU) : at(poly([[-0.09, 0], [0.09, 0], [0, -0.14]], 0.01, 0.002), 0, 0.282, -0.96)));
    b.dial(canvas(g => { const q = g.createLinearGradient(0, -1, 0, 1); q.addColorStop(0, '#1c6fe0'); q.addColorStop(0.55, '#062a6e'); q.addColorStop(1, '#010510'); g.fillStyle = q; g.fillRect(-1, -1, 2, 2); ticks(g, 60, 0.93, 0.98, 0.01, '#cfeaff'); brand(g, '#e8f6ff', -0.36); text(g, '3000 M', 0, 0.34, 0.08, '#ffb648', 600, 8); text(g, 'ABYSSALE', 0, 0.45, 0.055, '#e8f6ff', 500, 12); }), new THREE.MeshStandardMaterial({ roughness: 0.4, metalness: 0.3 }), 0.8);
    b.add(lu, ...[...Array(12)].map((_, i) => { const a = i / 12 * TAU; return i % 3 ? at(cyl(0.05, 0.05, 0.03, 20), Math.sin(a) * 0.62, Y + 0.02, -Math.cos(a) * 0.62) : at(at(box(0.075, 0.03, 0.2, 0.01), 0, 0, -0.6), 0, Y + 0.02, 0, 0, -a, 0); }));
    b.hands([hand(0.42, 0.12, 0.1, 0.02, 1.2), lu], [hand(0.64, 0.09, 0.1, 0.02, 0.8), lit('#ffb648', 0.6)], [hand(0.68, 0.018, 0.2, 0.01), lu], 0.03); b.strap('rubber', plast('#0a1c3d', 0.65), plast('#1b4a9c', 0.6));
  },
  agent(b) {
    const tw = metal('#4a4660', 0.28), v = glow('#a58bff', 1.15); b.add(tw, at(poly(superShape(0.98, 4, 0.72, TAU / 8), 0.28, 0.06), 0, -0.16, 0), ...lugs(0.36, 0.44, 0.95), pusher(-0.45, 1.02), pusher(0.45, 1.02)); b.add(metal('#8f86c9', 0.2), at(poly(superShape(0.86, 4, 0.72, TAU / 8), 0.03, 0.02), 0, 0.13, 0));
    b.dial(canvas(g => { g.fillStyle = '#07051a'; g.fillRect(-1, -1, 2, 2); g.strokeStyle = 'rgba(165,139,255,.35)'; g.lineWidth = 0.008; for (let i = 1; i < 6; i++) { g.beginPath(); g.arc(0, 0, i * 0.17, 0, TAU); g.stroke(); } g.beginPath(); g.moveTo(-1, 0); g.lineTo(1, 0); g.moveTo(0, -1); g.lineTo(0, 1); g.stroke(); g.strokeStyle = '#cdbfff'; g.lineWidth = 0.025; g.beginPath(); g.arc(0, 0, 0.8, -2, -0.6); g.stroke(); g.beginPath(); g.arc(0, 0, 0.8, 0.9, 2.4); g.stroke(); text(g, 'SCAN', 0, 0.55, 0.1, '#cdbfff', 600, 20); }), new THREE.MeshBasicMaterial(), 0.72, 0.187);
    const holo = new THREE.Group(); const hm = new THREE.MeshBasicMaterial({ color: C('#a58bff').multiplyScalar(1.3), wireframe: true, transparent: true, opacity: 0.55, blending: THREE.AdditiveBlending, depthWrite: false }); const ic = new THREE.Mesh(new THREE.IcosahedronGeometry(0.34, 1), hm); ic.position.y = 0.85; const cone = new THREE.Mesh(cyl(0.44, 0.06, 0.7, 32, true), new THREE.MeshBasicMaterial({ color: C('#7d5cff'), transparent: true, opacity: 0.13, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide })); cone.position.y = 0.55; const ring = new THREE.Mesh(new THREE.TorusGeometry(0.46, 0.008, 6, 48).rotateX(Math.PI / 2), hm); ring.position.y = 0.85; holo.add(ic, cone, ring); b.g.add(holo); b.holo = holo;
    const sw = b.part(v, merge([at(box(0.02, 0.006, 0.7, 0.002), 0, 0, -0.35)])); sw.position.y = 0.2; b.anim.push(t => { ic.rotation.set(t * 0.5, t * 0.9, 0); ring.position.y = 0.85 + Math.sin(t * 2) * 0.25; sw.rotation.y = -t * 2; }); b.strap('rubber', plast('#1d1a2c', 0.65), v);
  },
  metamorphe(b) {
    const gm = metal('#2b2f2c', 0.35), li = lit('#a6ff3d', 1.1), gr = metal('#59635b', 0.5); b.add(gm, lathe([[0, -0.22], [0.95, -0.22], [1.08, -0.1], [1.1, 0.06], [0.98, 0.16], [0.86, 0.16]], 72), ...lugs(0.5, 0.42, 0.92, -0.04, 0.5)); b.add(li, ...[0, 1, 2, 3].map(i => { const a = (i + 0.5) / 4 * TAU; return at(cyl(0.07, 0.07, 0.06, 20), Math.cos(a) * 1.07, 0.0, Math.sin(a) * 1.07, 0, -a, Math.PI / 2); }), at(new THREE.TorusGeometry(0.985, 0.014, 8, 72), 0, 0.165, 0, Math.PI / 2));
    const rot = new THREE.Group(); const bez = new THREE.Mesh(merge([flat(at(gear(0.93, 18, 0.09, { hole: 0.76, depth: 0.05, bevel: 0.015, curve: 24 }), 0, 0.2, 0))]), gr); const face = new THREE.Mesh(disc(0.74, 0.18), new THREE.MeshBasicMaterial({ map: canvas(g => { g.fillStyle = '#050a03'; g.fillRect(-1, -1, 2, 2); g.fillStyle = '#a6ff3d'; for (let i = 0; i < 3; i++) { g.save(); g.rotate(i / 3 * TAU); g.beginPath(); g.moveTo(0, -0.12); g.bezierCurveTo(0.34, -0.3, 0.3, -0.72, 0, -0.88); g.bezierCurveTo(-0.3, -0.72, -0.34, -0.3, 0, -0.12); g.fill(); g.fillStyle = '#050a03'; g.beginPath(); g.arc(0, -0.56, 0.11, 0, TAU); g.fill(); g.fillStyle = '#a6ff3d'; g.restore(); } g.strokeStyle = '#5fae12'; g.lineWidth = 0.03; g.beginPath(); g.arc(0, 0, 0.95, 0, TAU); g.stroke(); }, 512), color: C('#ffffff').multiplyScalar(1.5) })); rot.add(bez, face); b.g.add(rot); b.anim.push(t => { const s = t * 0.35, k = s % 1; rot.rotation.y = -(Math.floor(s) + Math.min(1, k * 4) ** 3) * TAU / 3; }); b.strap('rubber', plast('#1e231f', 0.7), li);
  },
};

Object.assign(SPEC, REAL({ C, metal, plast, lit, glow, canvas, text, ticks, radial, sunray, fluted, crown, disc, crystalMat, Y }));

Object.assign(SPEC, NEW({ C, metal, plast, lit, canvas, text, ticks, radial, sunray, crown, disc, lugs, caseProfile, bezelRing, hand, dauphine, Y }));
SPEC.reve = buildReve({ C, metal, plast, lit, glow, canvas, text, ticks, radial, sunray, fluted, crown, pusher, disc, lugs, caseProfile, bezelRing, hand, dauphine, Y });

// ------------------------------------------------------------- bracelets
function linkGeo(kind, w, i, n) {
  switch (kind) {
    case 'stud': return [[box(w, 0.1, 0.262, 0.03, 1)], [-0.3, 0, 0.3].map(k => at(new THREE.ConeGeometry(0.05, 0.08, 6), k * w, 0.085, 0))];
    case 'ingot': return [[at(box(w * 0.94, 0.15, 0.2, 0.05, 2), 0, 0, 0)], [at(box(w * 0.7, 0.02, 0.1, 0.008), 0, 0.078, 0), at(box(w * 0.6, 0.06, 0.08, 0.01), 0, -0.02, 0.13)]];
    case 'steel': return [[at(box(w * 0.29, 0.13, 0.235, 0.035, 2), -w * 0.35, 0, 0), at(box(w * 0.29, 0.13, 0.235, 0.035, 2), w * 0.35, 0, 0)], [at(box(w * 0.38, 0.145, 0.225, 0.045, 2), 0, 0, 0)]];
    case 'oyster': return [[-1, 1].map(s => at(box(w * 0.285, 0.13, 0.25, 0.028, 3), s * w * 0.352, 0, 0)), [at(box(w * 0.405, 0.15, 0.252, 0.05, 3), 0, 0.004, 0.128)]];
    case 'weave': return [[at(box(w * (i % 2 ? 1 : 1), 0.1, 0.268, 0.02, 1), 0, 0, 0)], i > n / 2 && i % 2 ? [at(cyl(0.028, 0.028, 0.012, 10), 0, 0.05, 0)] : []];
    case 'leather': return [[box(w, 0.1, 0.262, 0.03, 1)], [at(box(0.022, 0.012, 0.13, 0.004), -w * 0.42, 0.052, 0), at(box(0.022, 0.012, 0.13, 0.004), w * 0.42, 0.052, 0)]];
    case 'rubber': return [[box(w, 0.12, 0.262, 0.03, 1), at(box(w * 0.8, 0.06, 0.1, 0.02), 0, 0.06, 0)], i % 3 === 1 ? [at(box(w * 0.16, 0.02, 0.05, 0.008), 0, 0.095, 0)] : []];
    default: return [[...[-2, -1, 0, 1, 2].map(k => at(box(w * 0.19, 0.1, 0.11, 0.03), k * w * 0.2, 0, k % 2 ? 0.065 : -0.065))], [...[-2, -1, 0, 1, 2].map(k => at(box(w * 0.19, 0.1, 0.11, 0.03), k * w * 0.2, 0, k % 2 ? -0.065 : 0.065))]];
  }
}

export function buildWatch(id, { strap = 'loop', glass = true, hd = false, reve = null } = {}) {
  const g = new THREE.Group(); const bins = new Map();
  const b = {
    g, hd, bins, anim: [], add(m, ...geos) { if (!bins.has(m)) bins.set(m, []); bins.get(m).push(...geos); },
    part(m, geo) { const q = new THREE.Mesh(geo, m); q.castShadow = true; g.add(q); return q; },
    dial(map, m, r = 0.82, y = Y) { m.map = map; if (m.isMeshBasicMaterial) m.color.multiplyScalar(1.3); this.add(m, disc(r, y)); },
    hands(h, m, s, up = 0) {
      const mk = (q, y) => { if (!q) return null; const k = b.part(q[1], q[0]); k.position.y = y + up; if (q[2]) { const l = new THREE.Mesh(q[2], q[3]); k.add(l); } return k; }; const H = mk(h, Y + 0.035), Mi = mk(m, Y + 0.06), Se = mk(s, Y + 0.085); b.add(h[1], at(cyl(0.045, 0.05, 0.1, 20), 0, Y + 0.05 + up, 0));
      b.anim.push((t, o) => { const d = o.now || 0; H.rotation.y = -((d / 43200) % 1) * TAU; Mi.rotation.y = -((d / 3600) % 1) * TAU; if (Se) Se.rotation.y = -(((o.sec ?? d) / 60) % 1) * TAU; });
    },
    digits(col, z, size, f) { // afficheur 7 segments
      const on = glow(col, 2.4), off = new THREE.MeshBasicMaterial({ color: C(col).multiplyScalar(0.045) }); const SEG = [[0, -1, 1], [0.5, -0.5, 0], [0.5, 0.5, 0], [0, 1, 1], [-0.5, 0.5, 0], [-0.5, -0.5, 0], [0, 0, 1]]; const MAP = [0x3f, 0x06, 0x5b, 0x4f, 0x66, 0x6d, 0x7d, 0x07, 0x7f, 0x6f]; const segs = [];
      for (let d = 0; d < 3; d++) for (const [x, y, h] of SEG) { const q = new THREE.Mesh(h ? box(size * 0.42, 0.01, size * 0.1, 0.004) : box(size * 0.1, 0.01, size * 0.42, 0.004), off); q.position.set((d - 1) * size * 0.95 + x * size * 0.58, Y + 0.02, z + y * size * 0.5); g.add(q); segs.push(q); }
      let last = ''; b.anim.push(t => { const v = f(t), k = v.join(); if (k === last) return; last = k; v.forEach((n, d) => { for (let i = 0; i < 7; i++) segs[d * 7 + i].material = (MAP[n] >> i) & 1 ? on : off; }); });
    },
    strap(kind, m1, m2) { this.st = [kind, m1, m2]; },
  };
  SPEC[id](b, reve);
  let cm = crystalMat; if (b.crystal) { cm = crystalMat.clone(); cm.color.set(b.crystal); }
  if (glass && !b.noGlass && id !== 'metamorphe' && id !== 'solaire') { const r = b.cr || (b.sq ? 0.76 : 0.83); b.add(cm, lathe([[r, 0.2], ...[...Array(11)].map((_, i) => { const k = 0.97 * Math.cos(i / 10 * TAU / 4); return [r * Math.max(0, k), 0.26 - 0.035 * k * k]; })], 64)); }
  for (const [m, l] of bins) { const q = new THREE.Mesh(merge(l), m); q.castShadow = m !== cm; q.renderOrder = m === cm ? 5 : 0; q.receiveShadow = hd && m !== cm; g.add(q); }
  const rows = [[], []]; const [kind, m1, m2] = b.st; const W0 = b.w || (id === 'metamorphe' ? 1.25 : 0.86);
  if (!b.noEnd) { const e = new THREE.Mesh(merge([1, -1].map(k => at(box(b.w ? b.w * 0.97 : 0.8, 0.17, 0.3, 0.06, 2), 0, -0.07, k * (b.w ? 1.02 : 0.98), k * 0.3))), m1); e.castShadow = true; g.add(e); }
  if (b.chain) { // montre de poche : une chaîne à la place du bracelet
    const link = i => at(new THREE.TorusGeometry(0.1, 0.028, 7, 18), 0, 0, 0, i % 2 ? Math.PI / 2 : 0, i % 2 ? 0 : Math.PI / 2, 0, 1, 1, 1);
    if (strap === 'loop') { const cv = new THREE.CatmullRomCurve3([[0, 0, -1.6], [0.1, -0.12, -1.95], [0.75, -0.5, -2.0], [1.5, -0.85, -1.35], [1.75, -1.05, -0.2], [1.35, -1.2, 0.95], [0.35, -1.3, 1.55], [-0.8, -1.35, 1.45], [-1.5, -1.4, 0.7]].map(p => new THREE.Vector3(...p))), n = Math.round(cv.getLength() / 0.15), G = [], up = new THREE.Vector3(1, 0, 0); for (let i = 0; i < n; i++) { const q = new THREE.TorusGeometry(0.098, 0.028, 7, 18); q.scale(1.25, 0.85, 1); q.rotateX(i % 2 ? Math.PI / 2 : 0); q.applyQuaternion(new THREE.Quaternion().setFromUnitVectors(up, cv.getTangentAt((i + 0.5) / n))); const p = cv.getPointAt((i + 0.5) / n); q.translate(p.x, p.y, p.z); G.push(q); } G.push(at(new THREE.TorusGeometry(0.19, 0.04, 8, 28), -1.6, -1.42, 0.52, 0.4, 0.9)); const q = new THREE.Mesh(merge(G), m1); q.castShadow = true; g.add(q); }
    else for (let i = 0; i < 7; i++) { const q = new THREE.Mesh(merge([at(link(1), 0, 0, -0.02, 0, 0, 0, 1, 1, 1.3), at(link(0), 0, 0, 0.12, 0, 0, 0, 1, 1, 1.3)]), m1); const r = new THREE.Group(); q.castShadow = true; r.add(q); g.add(r); rows[0].push(r); }
  } else if (strap === 'loop') {
    const a1 = [], a2 = [], N = 27; const ez = 1.42, ey = 1.36, cy = -1.3; const P = u => { const a = -Math.PI / 2 + u; return [Math.cos(a) * ez * 1, cy - Math.sin(a) * ey]; };
    // répartit les maillons à distance constante sur l'ellipse
    const s0 = 0.74, tot = TAU - s0 * 2, pts = []; for (let i = 0; i <= 600; i++) pts.push(P(s0 + tot * i / 600)); let len = 0; const cum = [0]; for (let i = 1; i < pts.length; i++) { len += Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]); cum.push(len); }
    const n = Math.round(len / 0.255); let j = 0; for (let i = 0; i < n; i++) { const d = (i + 0.5) / n * len; while (cum[j + 1] < d) j++; const A = pts[j], B = pts[j + 1], k = (d - cum[j]) / (cum[j + 1] - cum[j]), z = A[0] + (B[0] - A[0]) * k, y = A[1] + (B[1] - A[1]) * k, an = Math.atan2(-(B[1] - A[1]), B[0] - A[0]); const w = W0 * (1 - 0.2 * Math.sin(i / n * Math.PI)); const [x1, x2] = linkGeo(kind, w, i, n); for (const q of x1) a1.push(at(q, 0, y, z, an)); for (const q of x2) a2.push(at(q, 0, y, z, an)); }
    if (kind !== 'steel' && kind !== 'mesh' && kind !== 'oyster') a2.push(at(box(W0 * 0.95, 0.1, 0.34, 0.05, 2), 0, cy - ey - 0.06, 0)); g.add(new THREE.Mesh(merge(a1), m1)); if (a2.length) g.add(new THREE.Mesh(merge(a2), m2)); g.children.slice(-2).forEach(q => q.castShadow = true);
  } else if (strap === 'short') {
    for (const s of [0, 1]) for (let i = 0; i < 5; i++) { const w = W0 * (1 - i * 0.075); const [x1, x2] = linkGeo(kind, w, i, 5); const q = new THREE.Group(); const k = new THREE.Mesh(merge(x1), m1); k.castShadow = true; q.add(k); if (x2.length) q.add(new THREE.Mesh(merge(x2), m2)); g.add(q); rows[s].push(q); }
  }
  const o = { now: 0 };
  return { id, group: g, rows, lid: b.lid, holo: b.holo, update(t, now, open, sec, slow) { o.now = now; o.open = open; o.sec = sec; o.slow = slow; for (const f of b.anim) f(t, o); },
    dispose() { g.removeFromParent(); g.traverse(q => { if (!q.isMesh) return; q.geometry.dispose(); if (q.material !== crystalMat) { q.material.map?.dispose(); q.material.emissiveMap?.dispose(); q.material.dispose(); } }); } };
}
// pose des bracelets courts : chaîne souple qui réagit à la vitesse
export function poseStrap(w, bendF, bendS, t) { const Z0 = w.id === 'gousset' ? 1.68 : 1.12;
  for (const s of [0, 1]) { const dir = s ? 1 : -1; let z = dir * Z0, y = -0.08, x = 0, p = 0.22, yaw = 0; w.rows[s].forEach((r, i) => { p += 0.17 + bendF * dir * 0.1 + Math.sin(t * 5 + i * 0.9 + s * 2) * 0.03; yaw += bendS * 0.1; r.position.set(x, y, z); r.rotation.set(dir * p, yaw * dir, 0, 'YXZ'); z += dir * Math.cos(p) * 0.262 * Math.cos(yaw); y -= Math.sin(p) * 0.262; x += Math.sin(yaw) * 0.262; }); }
}
