// L'arène : un cadran de montre géant, avec ses vraies aiguilles, un cœur ouvert et le mouvement qui tourne dessous.
import * as THREE from 'three';
import { TAU, at, lathe, gear, merge, box, cyl } from './geo.js';
import { ARENA_R, ROMAN } from '../sim/data.js';
import { WORLDS } from '../sim/worlds.js'; import { Gouffre } from './gouffre.js'; import { artTex, blank } from './art.js';
export const THEMES = [
  { a: '#0fa862', b: '#033a22', line: '#c9ffe2', glow: '#35e08a', metal: '#c9d2da', fog: '#04120c' },
  { a: '#1c62c8', b: '#061c4a', line: '#cfe6ff', glow: '#5aa8ff', metal: '#d5dbe4', fog: '#030917' },
  { a: '#7a3fd0', b: '#1c0a40', line: '#eadcff', glow: '#b48bff', metal: '#e0b49a', fog: '#0a0416' },
  { a: '#4a5563', b: '#0b0e13', line: '#ffe2a6', glow: '#ffc24a', metal: '#d9b468', fog: '#06070a' },
];
const HOLES = [[0, 13.5, 5.2], [-13.2, -3.5, 3.4], [12.6, -6, 2.8]];
const LITE = globalThis.matchMedia?.('(pointer:coarse)').matches; // sol allégé sur téléphone
export class Arena {
  constructor() {
    const g = this.group = new THREE.Group();
    this.u = { uT: { value: 0 }, uA: { value: new THREE.Color() }, uB: { value: new THREE.Color() }, uL: { value: new THREE.Color() }, uG: { value: new THREE.Color() }, uH: { value: 1 }, uM: { value: 0 }, uP: { value: new THREE.Vector4() }, uPC: { value: new THREE.Color() }, uFl: { value: 0 }, uN: { value: 0 }, uStop: { value: 0 }, uW: { value: 0 }, uSol: { value: blank }, uSolK: { value: 0 }, uPool: { value: [0, 1, 2, 3].map(() => new THREE.Vector3(0, 0, -1)) } }; this.w = WORLDS[0];
    const holes = HOLES.map(h => `vec3(${h.map(v => v.toFixed(2)).join(',')})`);
    const fm = this.fm = new THREE.MeshStandardMaterial({ metalness: 0.35, roughness: 0.62, envMapIntensity: 0.4 });
    fm.onBeforeCompile = s => {
      Object.assign(s.uniforms, this.u);
      s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 vW;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvW=(modelMatrix*vec4(position,1.)).xyz;');
      s.fragmentShader = s.fragmentShader.replace('#include <common>', `#include <common>
        varying vec3 vW; uniform float uT,uH,uM,uFl,uN,uStop; uniform vec3 uA,uB,uL,uG,uPC; uniform vec4 uP; uniform float uW,uSolK; uniform sampler2D uSol; uniform vec3 uPool[4];
        vec2 h2(vec2 p){ return fract(sin(vec2(dot(p,vec2(127.1,311.7)),dot(p,vec2(269.5,183.3))))*43758.5453); }
        float vor(vec2 x,float t){ vec2 n=floor(x),f=fract(x); float a=9.,b=9.; for(int j=-1;j<=1;j++) for(int i=-1;i<=1;i++){ vec2 g=vec2(float(i),float(j)); vec2 o=h2(n+g); o=.5+.38*sin(t+6.28*o); float d=length(g+o-f); if(d<a){ b=a; a=d; } else if(d<b) b=d; } return b-a; }
        float vn(vec2 p){ vec2 i=floor(p),f=fract(p); f=f*f*(3.-2.*f); return mix(mix(h2(i).x,h2(i+vec2(1,0)).x,f.x),mix(h2(i+vec2(0,1)).x,h2(i+vec2(1,1)).x,f.x),f.y); }
        float fbm(vec2 p){ ${LITE ? 'return vn(p)*.58+vn(p*2.1+3.)*.42;' : 'return vn(p)*.5+vn(p*2.1+3.)*.27+vn(p*4.3+7.)*.15+vn(p*8.7)*.08;'} }
        float fh(float n){ return fract(sin(n)*43758.5453); }
        float sb(vec2 p,vec2 a,vec2 b,float w){ vec2 q=p-a,d=b-a; float h=clamp(dot(q,d)/dot(d,d),0.,1.); return length(q-d*h)-w; }
        vec2 dr(float a){ return vec2(sin(a),-cos(a)); }
        float ln(float d,float w){ float f=fwidth(d)*1.2; return 1.-smoothstep(w-f*.5,w+f,abs(d)); }
        vec3 emi;`)
        .replace('#include <map_fragment>', `
        vec2 p=vW.xz; float r=length(p); emi=vec3(0.);
        ${holes.map(h => `if(length(p-${h}.xy)<${h}.z) discard;`).join('\n')}
        float an=atan(p.x,-p.y); float a01=fract(an/6.2831853+1.); vec3 base=mix(uA,uB,smoothstep(1.,30.,r));
        float f=a01*900.; float st=mix(fh(floor(f)),fh(floor(f)+1.),fract(f)); float st2=fh(floor(a01*2600.)); st=mix(.5,st,smoothstep(1.,9.,r)); st2=mix(.5,st2,smoothstep(8.,22.,r));
        base*=(.62+.36*st+.16*st2)*.5;
        if(uSolK>.001){ float sl=dot(texture2D(uSol,p*.085).rgb,vec3(.3,.59,.11)); base*=mix(1.,clamp(.45+1.25*sl,.4,1.7),uSolK); }
        // guilloché central
        float gu=sin(r*7.+sin(an*24.)*1.2); float cen=smoothstep(8.6,8.4,r); base=mix(base,uA*.55*(.75+.35*gu*smoothstep(1.,4.,r)),cen*.75);
        float L=0.; L+=ln(r-8.5,.05)+ln(r-24.6,.035)+ln(r-28.4,.05)*.8;
        float m60=abs(fract(a01*60.+.5)-.5)/60.*6.2831853*r; float m12=abs(fract(a01*12.+.5)-.5)/12.*6.2831853*r;
        float band=step(27.,r)*step(r,28.2); L+=(1.-smoothstep(.03,.07,m60))*band; L+=(1.-smoothstep(.12,.17,m12))*step(26.2,r)*step(r,28.2);
        ${holes.map(h => `{ float d=length(p-${h}.xy)-${h}.z; L+=ln(d-.55,.04); base*=.55+.45*smoothstep(0.,1.6,d); }`).join('\n')}
        diffuseColor.rgb=mix(base,uL*.6,clamp(L,0.,1.)*.6); diffuseColor.rgb*=1.-.68*uN; emi+=uG*clamp(L,0.,1.)*uN*1.3; // la nuit, les traits deviennent phosphorescents
        // la matière de chaque monde
        if(uW>.5&&uW<1.5){ float c1=vor(p*.33+vec2(uT*.12,0.),uT*.7),c2=vor(p*.47-vec2(0.,uT*.1),uT*.9); float ca=pow(1.-smoothstep(0.,.3,c1),2.)*.6+pow(1.-smoothstep(0.,.22,c2),2.)*.45; emi+=uG*ca*.3*(1.-.5*uN); diffuseColor.rgb*=.75+.4*fbm(p*.4); }
        else if(uW>1.5&&uW<2.5){ float n=fbm(p*.55); diffuseColor.rgb*=.45+.95*n; float cr=vor(p*.26+fbm(p*.5)*.9,1.7); float hot=(1.-smoothstep(0.,.045,cr))*smoothstep(.42,.62,fbm(p*.13+2.)); diffuseColor.rgb*=1.-.6*hot; emi+=vec3(.32,.07,.03)*hot*(.3+.08*sin(uT*1.4+r)); emi+=vec3(1.,.2,.03)*(1.-smoothstep(0.,.3,cr))*smoothstep(.42,.62,fbm(p*.13+2.))*.015;
          for(int i=0;i<4;i++){ vec3 q=uPool[i]; if(q.z<0.) continue; float d=length(p-q.xy)-q.z; float at=atan(p.y-q.y,p.x-q.x),pu=.75+.25*sin(uT*4.);
            if(d<.45){ float f=fbm(p*.8+vec2(uT*.1,uT*.06)); float v=vor(p*.62+f*.9,uT*.35); float ck=1.-smoothstep(0.,.09,v); emi=mix(vec3(.16,.012,.0),vec3(1.,.07,.01),ck)*(.75+.5*f)+vec3(1.9,.1,.02)*pu*smoothstep(-.75,-.1,d); diffuseColor.rgb=vec3(.012,.008,.007); }
            else if(d<1.25){ float st=step(.5,fract(at*(q.z+.85)*.8+d*.55)); emi=vec3(1.5,.07,.02)*st*pu*.8; diffuseColor.rgb=vec3(.015); }
            else emi+=vec3(.9,.06,.02)*exp(-(d-1.25)*1.6)*.3; } }
        else if(uW>2.5&&uW<3.5){ float n=fbm(p*.5); float cr=vor(p*.2+n*.5,.6),c2=vor(p*.62,2.1); diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.2,.44,.66),.4+.3*n); diffuseColor.rgb*=.42+.34*smoothstep(.0,.07,cr); emi+=vec3(.55,.85,1.)*(1.-smoothstep(0.,.035,cr))*.34+vec3(.5,.8,1.)*(1.-smoothstep(0.,.03,c2))*.09; float sn=smoothstep(.56,.74,fbm(p*.28+5.)); diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.4,.55,.7),sn*.7); emi+=vec3(1.)*step(.9965,h2(floor(p*9.)).x)*(.5+.5*sin(uT*3.+p.x*5.))*.9; }
        else if(uW>4.5){ float n=fbm(p*.42),pd2=smoothstep(.5,.64,fbm(p*.17+3.)); diffuseColor.rgb*=.5+.6*n; diffuseColor.rgb*=1.-.42*pd2; vec2 g=p*.95,c=floor(g); vec2 o=h2(c); float tt=fract(uT*.9+o.x*7.); float rd=length(fract(g)-.3-.4*o); emi+=vec3(.55,.72,1.)*ln(rd-tt*.42,.012)*(1.-tt)*(1.-tt)*step(.72,o.y)*.2*(.25+pd2); emi+=uG*pow(max(0.,vn(vec2(an*3.,uT*.4))-.55),2.)*pd2*.5; emi+=vec3(.75,.85,1.)*uFl*(.05+.12*pd2); }
        else if(uW>3.5){ float n=fbm(p*.16+vec2(uT*.012,0.)),n2=fbm(p*.3-vec2(0.,uT*.016)+4.); diffuseColor.rgb*=.35; emi+=mix(vec3(.2,.07,.62),vec3(.85,.2,.62),n2)*pow(n,2.)*.62; for(float k=1.;k<3.;k++){ vec2 g=p*(1.6+k*1.7),c=floor(g); vec2 o=h2(c+k*17.); float s=step(.8,h2(c+k*31.).y); emi+=vec3(.9,.92,1.)*s*smoothstep(.13,.0,length(fract(g)-.2-.6*o))*(.5+.5*sin(uT*(1.+3.*o.x)+o.y*30.)); } float gr=ln(fract(r/3.)*3.-1.5,.015); emi+=uG*gr*.1; }
        // progression : l'arc des heures écoulées s'allume
        float prog=(uH-1.+uM)/12.; float arc=step(28.55,r)*step(r,29.35); float on=step(a01,prog); emi+=uG*arc*(on*1.5+.05)*(.8+.2*sin(a01*400.)); 
        // aiguilles géantes incrustées
        float ha=(uH-1.+uM)/12.*6.2831853, ma=uM*6.2831853, se=uT*.10472;
        float dh=sb(p,-dr(ha)*2.,dr(ha)*13.,.42-.0*r); float dm=sb(p,-dr(ma)*3.,dr(ma)*21.5,.26); float ds=sb(p,-dr(se)*5.,dr(se)*24.,.05);
        float hh=1.-smoothstep(0.,.06,dh), mm=1.-smoothstep(0.,.06,dm), ss=1.-smoothstep(0.,.05,ds); float ed=ln(dh,.05)+ln(dm,.05);
        float shd=smoothstep(.0,.9,min(dh,dm)); diffuseColor.rgb*=.62+.38*shd;
        vec3 hc=uL*.26; diffuseColor.rgb=mix(diffuseColor.rgb,hc,max(hh,mm)*.85); emi+=uL*ed*.22; emi+=uG*ss*.9; emi+=uG*(1.-smoothstep(.0,.12,max(dh+.22,-1.)))*0.35; emi+=uG*(1.-smoothstep(0.,.1,dm+.15))*.35;
        float hub=smoothstep(1.3,1.25,r); diffuseColor.rgb=mix(diffuseColor.rgb,uL*.6,hub); emi*=1.-hub; emi+=uG*ln(r-.8,.05)*.8;
        // halo de la montre du joueur sur le sol
        float pd=length(p-uP.xy); emi+=uPC*exp(-pd*pd*.045)*uP.z*(.02+diffuseColor.rgb*.55); emi+=uA*uFl*.6*exp(-r*.05);`)
        .replace('#include <emissivemap_fragment>', `#include <emissivemap_fragment>
        { vec3 V=normalize(cameraPosition-vW); vec3 T=normalize(vec3(p.x,0.,p.y)+1e-4); vec3 H1=normalize(V+normalize(vec3(.35,1.,-.55))),H2=normalize(V+normalize(vec3(-.9,.8,.2))); float a1=dot(T,H1),b1=dot(T,H2); float s1=pow(max(0.,1.-a1*a1),70.)+.6*pow(max(0.,1.-b1*b1),50.); emi+=uA*s1*(.35+.5*st+.4*st2)*.34*smoothstep(1.5,9.,r)*(1.-.85*uN); }
        totalEmissiveRadiance+=emi;`);
    };
    const floor = new THREE.Mesh(new THREE.CircleGeometry(ARENA_R, 128).rotateX(-Math.PI / 2), fm); floor.receiveShadow = true; g.add(floor);
    // chiffres romains en relief
    const cv = document.createElement('canvas'); cv.width = 1024; cv.height = 768; const x = cv.getContext('2d'); x.fillStyle = '#fff'; x.textAlign = 'center'; x.textBaseline = 'middle';
    for (let i = 0; i < 12; i++) { const s = ROMAN[i]; x.font = `600 ${s.length > 3 ? 118 : 150}px "Jost Variable", Futura, sans-serif`; x.fillText(s, (i % 4) * 256 + 128, Math.floor(i / 4) * 256 + 136, 236); }
    const nt = new THREE.CanvasTexture(cv); nt.anisotropy = 8; const pl = []; for (let i = 0; i < 12; i++) { const q = new THREE.PlaneGeometry(4.6, 4.6); const uv = q.attributes.uv; for (let k = 0; k < 4; k++) uv.setXY(k, (uv.getX(k) + i % 4) / 4, 1 - (Math.floor(i / 4) + 1 - uv.getY(k)) / 3); q.rotateX(-Math.PI / 2); const a = i / 12 * TAU; pl.push(at(q, Math.sin(a) * 22.2, 0.03, -Math.cos(a) * 22.2, 0, i > 3 && i < 9 ? -a + Math.PI : -a, 0)); }
    this.num = new THREE.Mesh(merge(pl), new THREE.MeshStandardMaterial({ alphaMap: nt, transparent: true, metalness: 0.6, roughness: 0.6, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -2, emissive: '#ffffff', emissiveIntensity: 0.04 })); g.add(this.num);
    // lunette cannelée tout autour
    const mt = this.mt = new THREE.MeshStandardMaterial({ metalness: 1, roughness: 0.24, envMapIntensity: 1.1 }); const pos = []; const N = 288; const v = (r, i, y) => { const a = i / N * TAU; return [Math.cos(a) * r, y, Math.sin(a) * r]; };
    // lunette cannelée : les cannelures s'effacent aux deux bords, qui restent parfaitement ronds
    const prof = [[31.95, 1.2, 0], [32.35, 1.12, 1], [35.0, 0.02, 1], [35.35, -0.16, 0]]; for (let i = 0; i < N; i++) for (let k = 0; k < 3; k++) { const p = (q, j) => v(prof[q][0], j, prof[q][1] + (j % 2 ? 0.3 * prof[q][2] : 0)); const A = p(k, i), B = p(k, i + 1), a = p(k + 1, i), b = p(k + 1, i + 1); pos.push(...A, ...B, ...a, ...B, ...b, ...a); }
    g.add(new THREE.Mesh(lathe([[35.3, -0.16], [35.5, -0.1], [35.9, -0.12], [36.1, -0.4], [36.1, -2.6]], 200), mt)); const fl = new THREE.BufferGeometry(); fl.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); fl.computeVertexNormals(); const fmm = mt.clone(); fmm.flatShading = true; this.mt2 = fmm; g.add(new THREE.Mesh(fl, fmm)); const wall = new THREE.Mesh(lathe([[ARENA_R, 0], [30.35, 0.75], [30.8, 1.2], [31.97, 1.2]], 200), mt); g.add(wall);
    // cœurs ouverts
    const glass = new THREE.MeshStandardMaterial({ color: '#1a222b', metalness: 1, roughness: 0.05, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false, envMapIntensity: 0.35 }); const rims = [], gl = [];
    for (const [hx, hz, hr] of HOLES) { rims.push(at(lathe([[hr, -0.8], [hr, 0.05], [hr + 0.12, 0.1], [hr + 0.34, 0.1], [hr + 0.42, 0.02]], 72), hx, 0, hz)); gl.push(new THREE.CircleGeometry(hr, 48).rotateX(-Math.PI / 2).translate(hx, 0.02, hz)); }
    g.add(new THREE.Mesh(merge(rims), mt), new THREE.Mesh(merge(gl), glass));
    // le mouvement dessous
    this.gears = []; const brass = this.brass = new THREE.MeshStandardMaterial({ color: '#7a5628', metalness: 1, roughness: 0.4, envMapIntensity: 0.7 }), steel = new THREE.MeshStandardMaterial({ color: '#5b6470', metalness: 1, roughness: 0.38, envMapIntensity: 0.7 });
    const add = (r, n, x, y, z, sp, m, o = {}) => { const q = new THREE.Mesh(gear(r, n, 0.35, { spokes: 5, bevel: 0.05, depth: 0.1, ...o }), m); q.position.set(x, y, z); g.add(q); this.gears.push([q, sp]); };
    add(4.3, 40, -2.2, -1.6, 12.2, 0.22, brass); add(2.5, 24, 3.4, -1.2, 15.6, -0.38, steel); add(1.6, 16, 2.6, -2.4, 10.6, 0.6, brass); add(3.2, 30, -13.8, -1.5, -5, -0.3, brass); add(1.6, 16, -11.4, -1.1, -1.6, 0.6, steel); add(2.7, 26, 13.6, -1.4, -6.6, 0.35, steel); add(1.3, 14, 11, -1, -4.2, -0.72, brass);
    for (let i = 0; i < 9; i++) { const a = i / 9 * TAU + 0.3, R = 46 + (i % 3) * 7; add(9 + (i % 3) * 3.5, 36 + (i % 3) * 12, Math.cos(a) * R, -9 - (i % 2) * 6, Math.sin(a) * R, (i % 2 ? 1 : -1) * 0.07, i % 2 ? brass : steel, { depth: 0.09, bevel: 0.12 }); }
    const plate = new THREE.Mesh(new THREE.CircleGeometry(30, 48).rotateX(-Math.PI / 2), new THREE.MeshStandardMaterial({ color: '#14171c', metalness: 0.8, roughness: 0.55 })); plate.position.y = -3.4; g.add(plate);
    this.gf = new Gouffre(this.u); g.add(this.gf.mesh); this.cur = 0; this.mix = 1; this.set(0);
  }
  world(w) { this.w = w; this.now = null; this.gf.world(w.id); this.u.uSolK.value = 0; artTex('sol-' + w.id, t => { if (this.w === w) { this.u.uSol.value = t; this.u.uSolK.value = 0.8; } }); this.u.uW.value = w.i; this.u.uPool.value.forEach((v, i) => { const q = w.pools[i]; q ? v.set(q.x, q.y, q.r) : v.set(0, 0, -1); }); this.set(0); }
  set(i) { const L = this.w.themes; this.from = this.now || L[i % L.length]; this.to = L[i % L.length]; this.mix = this.now ? 0 : 1; this.apply(); }
  apply() {
    const m = this.mix, c = k => new THREE.Color(this.from[k]).lerp(new THREE.Color(this.to[k]), m); this.u.uA.value.copy(c('a')); this.u.uB.value.copy(c('b')); this.u.uL.value.copy(c('line')); this.u.uG.value.copy(c('glow')); this.mt.color.copy(c('metal')); this.mt2.color.copy(c('metal')); this.num.material.color.copy(c('metal')); this.num.material.emissive.copy(c('line')); this.fog = c('fog'); if (m >= 1) this.now = this.to;
  }
  // ambiance de l'heure : nuit phosphorescente, sol huilé
  mood(night, oil) { this.u.uN.value = night; this.num.material.emissiveIntensity = 0.04 + night * 1.5; this.fm.roughness = 0.62 - oil * 0.34; this.fm.metalness = 0.35 + oil * 0.35; this.fm.envMapIntensity = 0.4 + oil * 0.5; }
  update(dt, t, stopped) { this.gf.update(dt, this.fog); if (this.mix < 1) { this.mix = Math.min(1, this.mix + dt * 0.5); this.apply(); } if (!stopped) { this.u.uT.value += dt; for (const [q, s] of this.gears) q.rotation.y += s * dt; } this.u.uFl.value *= Math.exp(-dt * 4); }
}
