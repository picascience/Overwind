// Particules GPU, traits lumineux, marquages au sol, chiffres de dégâts, projectiles.
import * as THREE from 'three';
import { TAU, at, gear, cyl, merge, flat } from './geo.js';
const _c = new THREE.Color(); const CC = new Map(); export const rgb = h => { let c = CC.get(h); if (!c) { _c.set(h); CC.set(h, c = [_c.r, _c.g, _c.b]); } return c; };
const ADD = { side: THREE.DoubleSide, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending };
const quadI = (n, attrs) => { const g = new THREE.InstancedBufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute([-0.5, -0.5, 0, 0.5, -0.5, 0, 0.5, 0.5, 0, -0.5, 0.5, 0], 3)); g.setIndex([0, 1, 2, 0, 2, 3]); const a = {}; for (const k in attrs) { a[k] = new THREE.InstancedBufferAttribute(new Float32Array(n * attrs[k]), attrs[k]); a[k].setUsage(THREE.DynamicDrawUsage); g.setAttribute(k, a[k]); } g.instanceCount = 0; return [g, a]; };

export class Particles {
  constructor(scene, n = 6000) {
    this.n = n; this.i = 0; this.t = 0; const [g, a] = quadI(n, { p0: 4, v0: 4, c0: 4, d0: 4 }); this.a = a; g.instanceCount = n; this.u = { uT: { value: 0 } };
    this.m = new THREE.Mesh(g, new THREE.ShaderMaterial({ uniforms: this.u, transparent: true, depthWrite: false, blending: THREE.CustomBlending, blendSrc: THREE.OneFactor, blendDst: THREE.OneMinusSrcAlphaFactor,
      vertexShader: `attribute vec4 p0,v0,c0,d0; uniform float uT; varying vec2 q; varying vec4 c; varying float k,ty;
        void main(){ float t=uT-p0.w; float L=v0.w; k=t/L; ty=d0.y; if(k<0.||k>=1.){ gl_Position=vec4(2.,2.,2.,1.); return; } float dr=d0.z; float f=dr>0.?(1.-exp(-dr*t))/dr:t; vec3 p=p0.xyz+v0.xyz*f; p.y+=-.5*d0.w*t*t; if(d0.w>0.&&p.y<.06) p.y=.06+abs(sin(t*9.))*.15*(1.-k);
        float s=c0.w*d0.x; if(ty<.5) s*=1.-k*k; else if(ty<1.5) s*=1.-k; else if(ty<2.5) s*=.4+k*1.1; q=position.xy*2.; vec4 mv=modelViewMatrix*vec4(p,1.); vec2 o=position.xy*s;
        if(ty<.5){ vec3 vv=(modelViewMatrix*vec4(v0.xyz*exp(-dr*t)-vec3(0.,d0.w*t,0.),0.)).xyz; float sl=length(vv.xy); vec2 dir=sl>.01?vv.xy/sl:vec2(1.,0.); float st=1.+min(sl*.09,5.); o=dir*position.x*s*st+vec2(-dir.y,dir.x)*position.y*s*.55; }
        else if(ty>1.5&&ty<2.5){ float a=p0.w*31.+t*.6; o=mat2(cos(a),-sin(a),sin(a),cos(a))*o; } else if(ty>2.5){ float a=t*12.+p0.w*50.; o=mat2(cos(a),-sin(a),sin(a),cos(a))*position.xy*s*vec2(1.,abs(cos(t*9.+p0.w)))*(1.-k*k*k); }
        mv.xy+=o; c=vec4(c0.rgb,1.); gl_Position=projectionMatrix*mv; }`,
      fragmentShader: `varying vec2 q; varying vec4 c; varying float k,ty; void main(){ float r=dot(q,q); if(ty<2.5&&r>1.) discard; float a; vec3 o; if(ty<.5){ a=pow(max(0.,1.-r),1.5); o=mix(c.rgb,vec3(1.),a*.45)*a*2.6; a=0.; } else if(ty<1.5){ a=pow(max(0.,1.-r),2.)*(1.-k); o=c.rgb*a*1.6; a=0.; } else if(ty<2.5){ float n=.75+.25*sin(q.x*5.+k*4.)*sin(q.y*6.-k*3.); a=pow(max(0.,1.-r),1.3)*(1.-k)*.55*n*min(1.,k*8.); o=c.rgb*a; } else { float e=abs(q.x)*1.5+abs(q.y+q.x*.25); if(e>1.) discard; a=1.; o=c.rgb*mix(.42,1.15,smoothstep(-.06,.06,q.x+q.y*.15))+vec3(.5)*smoothstep(.75,1.,e)*step(0.,q.x); } gl_FragColor=vec4(o,a); }` }));
    this.m.frustumCulled = false; this.m.renderOrder = 20; scene.add(this.m); this.lo = 1e9; this.hi = -1; this.q = 1;
  }
  // type : 0 étincelle, 1 lueur, 2 fumée, 3 éclat de métal
  add(x, y, z, vx, vy, vz, life, size, c, type = 0, drag = 2, grav = 0) {
    const i = this.i; this.i = (i + 1) % this.n; const { p0, v0, c0, d0 } = this.a, j = i * 4; const C = typeof c === 'string' ? rgb(c) : c; p0.array[j] = x; p0.array[j + 1] = y; p0.array[j + 2] = z; p0.array[j + 3] = this.t; v0.array[j] = vx; v0.array[j + 1] = vy; v0.array[j + 2] = vz; v0.array[j + 3] = life; c0.array[j] = C[0]; c0.array[j + 1] = C[1]; c0.array[j + 2] = C[2]; c0.array[j + 3] = size; d0.array[j] = 1; d0.array[j + 1] = type; d0.array[j + 2] = drag; d0.array[j + 3] = grav; if (i < this.lo) this.lo = i; if (i > this.hi) this.hi = i;
  }
  burst(x, y, z, n, sp, life, size, c, type = 0, o = {}) { n = Math.max(1, Math.round(n * this.q)); for (let i = 0; i < n; i++) { const a = o.a !== undefined ? o.a + (Math.random() - 0.5) * (o.s || 1) : Math.random() * TAU, e = (o.up ?? 0.6) * Math.random(), v = sp * (0.35 + Math.random() * 0.8); this.add(x, y, z, Math.cos(a) * v, e * sp * 0.8, Math.sin(a) * v, life * (0.5 + Math.random() * 0.7), size * (0.6 + Math.random() * 0.7), c, type, o.drag ?? 3, o.g ?? 0); } }
  update(dt) { this.t += dt; if (this.t > 5000) { this.t = 0; this.a.p0.array.fill(-99); this.lo = 0; this.hi = this.n - 1; } this.u.uT.value = this.t; if (this.hi >= 0) { for (const k in this.a) { const b = this.a[k]; b.clearUpdateRanges(); b.addUpdateRange(this.lo * 4, (this.hi - this.lo + 1) * 4); b.needsUpdate = true; } this.lo = 1e9; this.hi = -1; } }
}
export class Lines {
  constructor(scene, n = 420) {
    this.n = n; this.list = []; const [g, a] = quadI(n, { a0: 4, b0: 4, c0: 4 }); this.g = g; this.a = a;
    const m = new THREE.Mesh(g, new THREE.ShaderMaterial({ ...ADD, vertexShader: `attribute vec4 a0,b0,c0; varying vec2 q; varying vec4 c; void main(){ vec3 d=b0.xyz-a0.xyz; vec3 m=mix(a0.xyz,b0.xyz,position.x+.5); vec3 V=normalize(cameraPosition-m); vec3 s=normalize(cross(d,V)+1e-6); q=position.xy*2.; c=c0; gl_Position=projectionMatrix*viewMatrix*vec4(m+s*position.y*a0.w*1.7+normalize(d+1e-6)*position.x*a0.w,1.); }`, fragmentShader: `varying vec2 q; varying vec4 c; void main(){ float y=abs(q.y); float core=smoothstep(.34,.12,y); float gl=pow(max(0.,1.-y),2.5); float e=smoothstep(1.,.94,abs(q.x)); gl_FragColor=vec4((c.rgb*gl*.42+mix(c.rgb,vec3(1.),.28)*core*.75)*c.a*e,1.); }` })); m.frustumCulled = false; m.renderOrder = 22; scene.add(m);
  }
  add(x0, y0, z0, x1, y1, z1, w, c, life, jag = 0) { if (jag) { const n = 6; let px = x0, py = y0, pz = z0; const L = Math.hypot(x1 - x0, z1 - z0) * 0.13; for (let i = 1; i <= n; i++) { const k = i / n, j = i < n ? L : 0; const x = x0 + (x1 - x0) * k + (Math.random() - 0.5) * j, y = y0 + (y1 - y0) * k + (Math.random() - 0.3) * j * 0.6, z = z0 + (z1 - z0) * k + (Math.random() - 0.5) * j; this.add(px, py, pz, x, y, z, w, c, life); px = x; py = y; pz = z; } return; } if (this.list.length < this.n) this.list.push([x0, y0, z0, x1, y1, z1, w, rgb(c), life, life]); }
  update(dt) { const { a0, b0, c0 } = this.a; let i = 0; this.list = this.list.filter(l => l[8] > 0); for (const l of this.list) { const k = l[8] / l[9]; a0.setXYZW(i, l[0], l[1], l[2], l[6] * (0.35 + 0.65 * k)); b0.setXYZW(i, l[3], l[4], l[5], 0); c0.setXYZW(i, l[7][0], l[7][1], l[7][2], k); l[8] -= dt; i++; } this.g.instanceCount = i; if (i) for (const k in this.a) this.a[k].needsUpdate = true; }
}
// marquages au sol. type : 0 disque télégraphié, 1 anneau, 2 secteur, 3 bande, 4 halo doux, 5 vortex, 6 réticule
export class Decals {
  constructor(scene, n = 400) {
    this.n = n; this.i = 0; this.tmp = []; const [g, a] = quadI(n, { a0: 4, b0: 4, c0: 4 }); this.g = g; this.a = a; this.u = { uT: { value: 0 } };
    const m = new THREE.Mesh(g, new THREE.ShaderMaterial({ ...ADD, uniforms: this.u, polygonOffset: true, polygonOffsetFactor: -4, polygonOffsetUnits: -4,
      vertexShader: `attribute vec4 a0,b0,c0; varying vec2 q; varying vec4 b,c; varying float R; void main(){ float t=b0.x; vec2 s=t>2.5&&t<3.5?vec2(b0.z,b0.w):vec2(a0.z*2.2); q=position.xy*(t>2.5&&t<3.5?vec2(1.,2.):vec2(2.2)); vec2 p=position.xy*s; if(t>2.5&&t<3.5) p.x+=b0.z*.5; float C=cos(a0.w),S=sin(a0.w); p=mat2(C,S,-S,C)*p; b=b0; c=c0; R=a0.z; gl_Position=projectionMatrix*viewMatrix*vec4(a0.x+p.x,.06,a0.y+p.y,1.); }`,
      fragmentShader: `uniform float uT; varying vec2 q; varying vec4 b,c; varying float R; void main(){ float t=b.x,r=length(q),a=0.; float px=fwidth(r)*1.5;
        if(t<.5){ float e=smoothstep(.09,.0,abs(r-.97)); a=e*1.2+step(r,b.y)*.34*step(r,1.)+step(r,1.)*.12+smoothstep(.05,0.,abs(r-b.y))*.7*step(r,1.); a*=smoothstep(1.06,1.,r); }
        else if(t<1.5){ float w=b.y; float d=abs(r-1.+w); a=pow(max(0.,1.-d/w),1.6)*1.3*step(r,1.05); }
        else if(t<2.5){ float an=abs(atan(q.y,q.x)); float in1=step(an,b.z)*step(r,1.); a=in1*(.12+.36*step(r,b.y))+in1*smoothstep(.05,0.,abs(r-b.y))*.8+smoothstep(.03,0.,abs(r-.98))*step(an,b.z)+smoothstep(.05,0.,abs(an-b.z)*r)*step(r,1.); }
        else if(t<3.5){ float y=abs(q.y); a=(.16+.3*smoothstep(.8,1.,y)+.22*step(.5,fract((q.x+.5)*b.z*.4-uT*2.)))*b.y*smoothstep(1.,.96,y); }
        else if(t<4.5){ a=pow(max(0.,1.-r),2.)*b.y; }
        else if(t<5.5){ float an=atan(q.y,q.x); float s=sin(an*3.+log(max(r,.02))*7.+uT*9.); a=(smoothstep(.1,1.,s)*.9+.18)*smoothstep(1.,.75,r)*smoothstep(.04,.25,r)+smoothstep(.06,0.,abs(r-.97))*.8; }
        else { float an=atan(q.y,q.x); float s=step(.0,sin(an*4.+uT*3.)); a=smoothstep(.12,.0,abs(r-.9))*s*1.4+smoothstep(.06,0.,min(abs(q.x),abs(q.y)))*step(.55,r)*step(r,1.); }
        gl_FragColor=vec4(c.rgb*min(a,2.)*c.a*.62,1.); }` })); m.frustumCulled = false; m.renderOrder = 3; scene.add(m);
  }
  begin() { this.i = 0; }
  put(type, x, y, r, c, al = 1, p1 = 1, p2 = 1, p3 = 1, rot = 0) { const i = this.i; if (i >= this.n) return; this.i++; const C = rgb(c); this.a.a0.setXYZW(i, x, y, r, rot); this.a.b0.setXYZW(i, type, p1, p2, p3); this.a.c0.setXYZW(i, C[0], C[1], C[2], al); }
  ring(x, y, r, c, life = 0.5, w = 0.2, al = 1.6, r0 = 0) { this.tmp.push({ k: 1, x, y, r, c, life, t: 0, w, al: al * (this.dim ?? 1), r0 }); }
  halo(x, y, r, c, life = 0.4, al = 1.5) { this.tmp.push({ k: 4, x, y, r, c, life, t: 0, al: al * (this.dim ?? 1) }); }
  end(dt, t) { this.u.uT.value = t; for (const d of this.tmp) { d.t += dt; const k = Math.min(1, d.t / d.life), e = 1 - (1 - k) ** 3; if (d.k === 1) this.put(1, d.x, d.y, d.r0 + (d.r - d.r0) * e + 0.01, d.c, d.al * (1 - k), d.w * (1 - k * 0.6)); else this.put(4, d.x, d.y, d.r, d.c, d.al * (1 - k) ** 2, 1); } this.tmp = this.tmp.filter(d => d.t < d.life); this.g.instanceCount = this.i; if (this.i) for (const k in this.a) this.a[k].needsUpdate = true; }
}
export class Numbers {
  constructor(scene, n = 420) {
    const cv = document.createElement('canvas'); cv.width = 1024; cv.height = 128; const x = cv.getContext('2d'); x.font = '800 116px "Jost Variable", Futura, sans-serif'; x.textAlign = 'center'; x.textBaseline = 'middle'; for (let i = 0; i < 10; i++) { x.lineWidth = 16; x.lineJoin = 'round'; x.strokeStyle = '#000'; x.strokeText(i, i * 102.4 + 51.2, 70); x.fillStyle = '#fff'; x.fillText(i, i * 102.4 + 51.2, 70); }
    this.n = n; this.i = 0; this.t = 0; const [g, a] = quadI(n, { a0: 4, b0: 4, c0: 4 }); g.instanceCount = n; a.b0.array.fill(-99); this.a = a; this.u = { uT: { value: 0 }, t: { value: new THREE.CanvasTexture(cv) } };
    const m = new THREE.Mesh(g, new THREE.ShaderMaterial({ uniforms: this.u, transparent: true, depthWrite: false, depthTest: false, vertexShader: `attribute vec4 a0,b0,c0; uniform float uT; varying vec2 u; varying vec4 c; void main(){ float k=(uT-b0.x)/.75; if(k<0.||k>1.||b0.x<0.){ gl_Position=vec4(2.); return; } vec4 mv=viewMatrix*vec4(a0.xyz,1.); float s=c0.w*(1.+.9*exp(-k*14.))*(1.-smoothstep(.75,1.,k)*.6); mv.xy+=vec2((b0.y+position.x)*s*.62+a0.w*k,position.y*s+k*(2.-k)*1.5); u=vec2((b0.z+.5+position.x*.72)/10.,position.y+.5); c=vec4(c0.rgb,1.-smoothstep(.65,1.,k)); gl_Position=projectionMatrix*mv; }`, fragmentShader: `uniform sampler2D t; varying vec2 u; varying vec4 c; void main(){ vec4 x=texture2D(t,u); if(x.a<.05) discard; gl_FragColor=vec4(c.rgb*x.r,x.a*c.a); }` })); m.frustumCulled = false; m.renderOrder = 40; scene.add(m);
  }
  add(x, y, z, v, c, s) { const str = String(Math.max(1, Math.round(v))), C = rgb(c), dx = (Math.random() - 0.5) * 1.6; for (let d = 0; d < str.length; d++) { const i = this.i; this.i = (i + 1) % this.n; this.a.a0.setXYZW(i, x, y, z, dx); this.a.b0.setXYZW(i, this.t + 0.0001, d - (str.length - 1) / 2, +str[d], 0); this.a.c0.setXYZW(i, C[0] * 1.15, C[1] * 1.15, C[2] * 1.15, s); } this.dirty = true; }
  update(dt) { this.t += dt; this.u.uT.value = this.t; if (this.dirty) { for (const k in this.a) this.a[k].needsUpdate = true; this.dirty = false; } }
}
// projectiles, ramassages, lueurs
export class Things {
  constructor(scene) {
    const [g, a] = quadI(900, { a0: 4, c0: 4 }); this.g = g; this.a = a; const m = new THREE.Mesh(g, new THREE.ShaderMaterial({ ...ADD, vertexShader: `attribute vec4 a0,c0; varying vec2 q; varying vec4 c; void main(){ q=position.xy*2.; c=c0; vec4 mv=viewMatrix*vec4(a0.xyz,1.); mv.xy+=position.xy*a0.w; gl_Position=projectionMatrix*mv; }`, fragmentShader: `varying vec2 q; varying vec4 c; void main(){ float r=length(q); if(r>1.) discard; float g=pow(max(0.,1.-r),2.2); float k=smoothstep(.42,.3,r)*c.a; gl_FragColor=vec4(c.rgb*g*1.3+mix(c.rgb,vec3(1.),.42)*k*1.9,1.); }` })); m.frustumCulled = false; m.renderOrder = 21; scene.add(m);
    const M = (c, r = 0.25, e = 0, me = 1) => new THREE.MeshStandardMaterial({ color: c, metalness: me, roughness: r, emissive: c, emissiveIntensity: e }); this.k = {}; this.d = new THREE.Object3D();
    const add = (n, geo, mat, c) => { const q = new THREE.InstancedMesh(geo, mat, c); q.frustumCulled = false; q.castShadow = !mat.transparent; q.count = 0; q.instanceMatrix.setUsage(THREE.DynamicDrawUsage); scene.add(q); this.k[n] = q; };
    const nd = merge([at(new THREE.ConeGeometry(0.13, 1.5, 4), 0, 0, -0.5, -Math.PI / 2), at(new THREE.ConeGeometry(0.13, 0.4, 4), 0, 0, 0.45, Math.PI / 2)]); add('needle', flat(nd), M('#d6ffe8', 0.2, 0.9), 200);
    add('disc', gear(1, 14, 0.16, { spokes: 4, depth: 0.2, bevel: 0.04 }), M('#ffc05a', 0.22, 0.35), 90); add('limpet', merge([cyl(0.3, 0.36, 0.3, 12), at(cyl(0.12, 0.12, 0.44, 8), 0, 0, 0)]), M('#ff5630', 0.35, 0.8), 60); add('medal', merge([at(cyl(0.55, 0.55, 0.12, 28), 0, 0, 0, Math.PI / 2 * 0.8), at(new THREE.TorusGeometry(0.55, 0.07, 8, 28), 0, 0, 0, Math.PI / 2 * -0.2)]), M('#ffd45c', 0.2, 0.35), 60); add('coin', cyl(0.24, 0.24, 0.08, 16), M('#ffe08a', 0.2, 0.9), 160); add('shard', flat(new THREE.TetrahedronGeometry(0.4)), M('#b8fff0', 0.1, 0.9, 0.2), 120);
    add('bubble', new THREE.SphereGeometry(1, 24, 16), new THREE.MeshStandardMaterial({ color: '#2f6fff', metalness: 0.9, roughness: 0.05, emissive: '#1b55ff', emissiveIntensity: 0.35, transparent: true, opacity: 0.5, depthWrite: false }), 30);
    add('gous', merge([cyl(0.62, 0.62, 0.22, 32), at(new THREE.TorusGeometry(0.62, 0.07, 8, 32), 0, 0, 0, Math.PI / 2), at(cyl(0.12, 0.12, 0.24, 12), 0, 0, -0.75, Math.PI / 2), at(new THREE.TorusGeometry(0.18, 0.05, 8, 20), 0, 0, -0.98, Math.PI / 2)]), M('#e8a56a', 0.16, 0.25), 24); add('gousf', cyl(0.52, 0.52, 0.24, 32), M('#fff3dc', 0.4, 0.55, 0), 24); add('lk', new THREE.TorusGeometry(0.17, 0.05, 6, 14), M('#e8a56a', 0.2, 0.2), 180);
    add('notif', merge([at(cyl(0.34, 0.34, 0.14, 20), -0.2, 0, 0), at(cyl(0.34, 0.34, 0.14, 20), 0.2, 0, 0), at(new THREE.BoxGeometry(0.4, 0.14, 0.68), 0, 0, 0)]), M('#ffffff', 0.3, 0.35, 0), 90);
    add('cog', gear(0.3, 9, 0.12, { hole: 0.35, depth: 0.25, bevel: 0.02 }), M('#c98a45', 0.28), 90); add('screw', merge([cyl(0.17, 0.17, 0.1, 10), at(cyl(0.07, 0.05, 0.42, 6), 0, -0.24, 0)]), M('#d5dce4', 0.2), 90); add('bit', flat(new THREE.TetrahedronGeometry(0.22)), M('#8a3b30', 0.35), 90);
    add('star', flat(merge([at(new THREE.OctahedronGeometry(1), 0, 0, 0, 0, 0, 0, 0.2, 1, 0.2), at(new THREE.OctahedronGeometry(1), 0, 0, 0, 0, 0, 0, 1, 0.2, 0.2), at(new THREE.OctahedronGeometry(1), 0, 0, 0, 0, 0, 0, 0.2, 0.2, 1)])), M('#dfe6ff', 0.1, 1.6, 0.2), 40);
    add('b_geant', merge([at(gear(0.62, 20, 0.5, { hole: 0, depth: 0.12, bevel: 0.03 }), 0, 0, 0), at(cyl(0.22, 0.22, 0.5, 14), 0, -0.45, 0), at(cyl(0.45, 0.5, 0.12, 24), 0, 0.3, 0)]), M('#35e08a', 0.18, 0.55), 6);
    add('b_turbo', merge([0, 1, 2, 3].map(i => at(new THREE.TorusGeometry(0.5, 0.1, 8, 28), 0, i * 0.26 - 0.4, 0, Math.PI / 2 + 0.12))), M('#ffb648', 0.18, 0.7), 6); add('b_boum', merge([at(cyl(0.7, 0.62, 0.14, 40), 0, 0, 0, Math.PI / 2), at(new THREE.SphereGeometry(0.22, 18, 12), 0, 0, 0.08), at(new THREE.TorusGeometry(0.72, 0.06, 8, 40), 0, 0, 0)]), M('#e05bff', 0.16, 0.6), 6);
    add('xp', gear(0.24, 8, 0.09, { hole: 0.4, depth: 0.25, bevel: 0.02 }), M('#ffd24a', 0.25, 0.75), 260); add('rubis', flat(new THREE.OctahedronGeometry(0.42)), M('#ff1f55', 0.1, 1.3, 0.2), 60); add('heal', merge([new THREE.SphereGeometry(0.34, 16, 12), at(new THREE.ConeGeometry(0.3, 0.6, 16), 0, 0.4, 0)]), M('#4dffa0', 0.15, 1.0, 0.1), 30); add('magnet', at(new THREE.TorusGeometry(0.35, 0.13, 10, 20, Math.PI), 0, 0, 0), M('#5aa8ff', 0.2, 1.1), 12);
    add('coffre', merge([at(cyl(0.72, 0.8, 0.62, 8), 0, 0, 0), at(gear(0.86, 20, 0.16, { hole: 0, depth: 0.1, bevel: 0.03 }), 0, 0.36, 0), at(gear(0.86, 20, 0.16, { hole: 0, depth: 0.1, bevel: 0.03 }), 0, -0.34, 0), at(cyl(0.3, 0.34, 0.34, 14), 0, 0.6, 0), at(gear(0.36, 14, 0.2, { hole: 0, depth: 0.14, bevel: 0.02 }), 0, 0.82, 0)]), M('#ffc83a', 0.16, 0.4), 8);
    add('turret', merge([at(gear(0.7, 14, 0.16, { hole: 0.3, depth: 0.14, bevel: 0.03 }), 0, 0.12, 0), at(cyl(0.12, 0.2, 0.55, 12), 0, 0.42, 0), at(cyl(0.5, 0.5, 0.14, 28), 0, 0.85, 0, Math.PI / 2), at(cyl(0.11, 0.14, 0.7, 10), 0, 0.85, -0.42, Math.PI / 2)]), M('#ffcf52', 0.22, 0.25), 24);
  }
  begin() { this.i = 0; for (const k in this.k) this.k[k].count = 0; }
  glow(x, y, z, s, c, core = 1, k = 1) { if (this.i >= 900) return; const i = this.i++, C = rgb(c); this.a.a0.setXYZW(i, x, y, z, s); this.a.c0.setXYZW(i, C[0] * k, C[1] * k, C[2] * k, core); }
  mesh(n, x, y, z, rx, ry, rz, s = 1) { const q = this.k[n]; if (q.count >= q.instanceMatrix.count) return; const d = this.d; d.position.set(x, y, z); d.rotation.set(rx, ry, rz, 'YXZ'); d.scale.setScalar(s); d.updateMatrix(); q.setMatrixAt(q.count++, d.matrix); }
  end() { this.g.instanceCount = this.i; this.a.a0.needsUpdate = this.a.c0.needsUpdate = true; for (const k in this.k) { const q = this.k[k]; q.visible = q.count > 0; if (q.count) q.instanceMatrix.needsUpdate = true; } }
}
