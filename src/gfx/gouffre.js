// Le gouffre sous le cadran : brume, rayons, poussières et rouages géants très loin en bas. Une image peinte s'y ajoute si elle existe.
import * as THREE from 'three';
import { artTex, blank } from './art.js';
const LITE = globalThis.matchMedia?.('(pointer:coarse)').matches;
export class Gouffre {
  constructor(u) { // u : les couleurs du thème, partagées avec le sol
    this.u = { uT: u.uT, uA: u.uA, uB: u.uB, uG: u.uG, uW: u.uW, uFl: u.uFl, uTex: { value: blank }, uK: { value: 0 }, uFog: { value: new THREE.Color() } }; this.k = 0;
    this.mesh = new THREE.Mesh(new THREE.PlaneGeometry(420, 420).rotateX(-Math.PI / 2), new THREE.ShaderMaterial({ uniforms: this.u, vertexShader: 'varying vec2 p; void main(){ vec4 w=modelMatrix*vec4(position,1.); p=w.xz; gl_Position=projectionMatrix*viewMatrix*w; }',
      fragmentShader: `varying vec2 p; uniform float uT,uW,uK,uFl; uniform vec3 uA,uB,uG,uFog; uniform sampler2D uTex;
        float h(vec2 q){ return fract(sin(dot(q,vec2(127.1,311.7)))*43758.5453); } float vn(vec2 q){ vec2 i=floor(q),f=fract(q); f=f*f*(3.-2.*f); return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y); }
        float fbm(vec2 q){ return vn(q)*.52+vn(q*2.1+3.)*.28${LITE ? '' : '+vn(q*4.3+7.)*.14+vn(q*8.9)*.06'}; }
        // la silhouette d'un rouage : 1 dans l'acier, 0 dehors, avec un liseré
        vec2 cog(vec2 q,float r,float n,float sp){ float d=length(q); if(d>r*1.2) return vec2(0.); float a=atan(q.y,q.x)+uT*sp; float t=smoothstep(-.25,.25,sin(a*n)); float R=r*(.9+.1*t); float s=1.-smoothstep(-.25,.25,d-R); float inn=smoothstep(r*.3-.2,r*.3+.2,d)*(1.-smoothstep(r*.74-.2,r*.74+.2,d)); float sk=smoothstep(.12,.2,abs(fract(a/6.2831853*6.)-.5)*d/r); s*=1.-inn*sk; float e=(1.-smoothstep(0.,.8,abs(d-R)))*.9+(1.-smoothstep(0.,.5,abs(d-r*.74)))*.35; return vec2(s,e*s); }
        void main(){ float r=length(p); vec2 q=p*.018; float f=fbm(q+vec2(uT*.012,-uT*.008)+fbm(q*1.7-uT*.01)*.9); float a=atan(p.y,p.x);
          vec3 c=mix(uFog*.8,uB*.75,smoothstep(.25,.8,f)); c+=uA*pow(f,3.)*.42; 
          float ray=vn(vec2(a*7.,uT*.13))*vn(vec2(a*17.+4.,uT*.2)); c+=uG*ray*exp(-abs(r-34.)*.045)*.34;
          c+=uG*exp(-max(0.,r-30.)*.16)*.16*(1.+uFl*2.);
          vec2 g=cog(p-vec2(-46.,-30.),24.,34.,.03)+cog(p-vec2(52.,26.),30.,42.,-.024)+cog(p-vec2(-38.,48.),20.,28.,-.036)+cog(p-vec2(40.,-50.),22.,30.,.033); c=mix(c,uFog*.55,min(1.,g.x)*.72*(1.-uK)); c+=mix(uG,vec3(1.,.72,.4),.45)*g.y*.16*(1.-uK);
          if(uK>.001){ vec3 t=texture2D(uTex,p/150.+.5).rgb; c=mix(c,t*1.05+uG*ray*.12*exp(-abs(r-34.)*.045),uK); c+=uG*pow(f,4.)*.16; }
          vec2 s=p*.55+vec2(uT*.1,0.),i=floor(s); float st=step(.955,h(i+3.)); vec2 o=fract(s)-.25-.5*vec2(h(i),h(i+9.)); c+=mix(uG,vec3(1.),.4)*st*smoothstep(.09,0.,length(o))*(.4+.6*sin(uT*(1.+2.*h(i+5.))+h(i)*30.))*.8;
          c=mix(c,uFog,smoothstep(75.,185.,r)); gl_FragColor=vec4(max(c,vec3(0.)),1.); }` }));
    this.mesh.position.y = -26; this.mesh.renderOrder = 1;
  }
  world(id) { this.id = id; this.on = false; this.k = 0; this.u.uK.value = 0; artTex('fond-' + id, t => { if (this.id === id) { this.u.uTex.value = t; this.on = true; } }); }
  update(dt, fog) { this.u.uFog.value.copy(fog); if (this.on && this.k < 1) { this.k = Math.min(1, this.k + dt * 0.8); this.u.uK.value = this.k * 0.9; } }
}
