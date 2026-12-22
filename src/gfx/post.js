// Rendu HDR + bloom + étalonnage. Tout est maison pour rester léger sur mobile.
import * as THREE from 'three';
const VS = 'varying vec2 v; void main(){ v=uv; gl_Position=vec4(position.xy,0.,1.); }';
const quad = new THREE.Mesh(new THREE.PlaneGeometry(2, 2)); quad.frustumCulled = false;
const cam = new THREE.Camera(); const qs = new THREE.Scene(); qs.add(quad);
const mat = (fs, u) => new THREE.ShaderMaterial({ vertexShader: VS, fragmentShader: fs, uniforms: u, depthTest: false, depthWrite: false });

export class Post {
  constructor(renderer) {
    this.r = renderer; this.levels = []; this.samples = 4; this.nLev = 6;
    this.pre = mat(`varying vec2 v; uniform sampler2D t; uniform vec2 px; void main(){ vec3 c=vec3(0.); 
      vec3 a=texture2D(t,v+px*vec2(-1.,-1.)).rgb,b=texture2D(t,v+px*vec2(1.,-1.)).rgb,d=texture2D(t,v+px*vec2(-1.,1.)).rgb,e=texture2D(t,v+px).rgb;
      float wa=1./(1.+max(a.r,max(a.g,a.b))),wb=1./(1.+max(b.r,max(b.g,b.b))),wd=1./(1.+max(d.r,max(d.g,d.b))),we=1./(1.+max(e.r,max(e.g,e.b)));
      c=(a*wa+b*wb+d*wd+e*we)/(wa+wb+wd+we); float m=max(c.r,max(c.g,c.b)); c*=smoothstep(.75,1.6,m); if(!(m<1e5)) c=vec3(0.); gl_FragColor=vec4(min(c,vec3(9.)),1.); }`, { t: { value: null }, px: { value: new THREE.Vector2() } });
    this.down = mat(`varying vec2 v; uniform sampler2D t; uniform vec2 px; void main(){ vec3 c=texture2D(t,v).rgb*4.; c+=texture2D(t,v+px*vec2(-1.,-1.)).rgb+texture2D(t,v+px*vec2(1.,-1.)).rgb+texture2D(t,v+px*vec2(-1.,1.)).rgb+texture2D(t,v+px).rgb; gl_FragColor=vec4(c/8.,1.); }`, { t: { value: null }, px: { value: new THREE.Vector2() } });
    this.up = mat(`varying vec2 v; uniform sampler2D t; uniform vec2 px; uniform float k; void main(){ vec3 c=vec3(0.); c+=texture2D(t,v+px*vec2(-2.,0.)).rgb+texture2D(t,v+px*vec2(2.,0.)).rgb+texture2D(t,v+px*vec2(0.,2.)).rgb+texture2D(t,v+px*vec2(0.,-2.)).rgb; c+=2.*(texture2D(t,v+px*vec2(-1.,1.)).rgb+texture2D(t,v+px).rgb+texture2D(t,v+px*vec2(1.,-1.)).rgb+texture2D(t,v+px*vec2(-1.,-1.)).rgb); gl_FragColor=vec4(c/12.*k,1.); }`, { t: { value: null }, px: { value: new THREE.Vector2() }, k: { value: 1 } });
    this.up.blending = THREE.CustomBlending; this.up.blendSrc = THREE.OneFactor; this.up.blendDst = THREE.OneFactor; this.up.transparent = true;
    const shocks = [0, 1, 2, 3].map(() => new THREE.Vector4());
    this.u = { t: { value: null }, b: { value: null }, time: { value: 0 }, asp: { value: 1 }, bloom: { value: 0.75 }, ab: { value: 0 }, stop: { value: 0 }, stopC: { value: new THREE.Vector3(0.5, 0.5, 0) }, tint: { value: new THREE.Color('#35e08a') }, rew: { value: 0 }, hurt: { value: 0 }, fade: { value: 0 }, expo: { value: 1 }, sh: { value: shocks }, inv: { value: 0 }, fev: { value: 0 }, beat: { value: 0 }, px: { value: new THREE.Vector2() }, sharp: { value: 0.35 }, fevC: { value: new THREE.Color('#ffd24a') } };
    this.comp = mat(`varying vec2 v; uniform sampler2D t,b; uniform float time,asp,bloom,ab,stop,rew,hurt,fade,expo,fev,beat,inv; uniform vec3 stopC,tint,fevC; uniform vec2 px; uniform float sharp; uniform vec4 sh[4];
      float h(vec2 p){ return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.5453); }
      vec3 aces(vec3 x){ return clamp((x*(2.51*x+.03))/(x*(2.43*x+.59)+.14),0.,1.); }
      void main(){ vec2 u=v; vec2 A=vec2(asp,1.); float lum=0.;
        for(int i=0;i<4;i++){ if(sh[i].w>.001){ vec2 d=(v-sh[i].xy)*A; float l=length(d); float w=.05; float k=(l-sh[i].z)/w; if(abs(k)<1.){ float f=min(sh[i].w,1.2)*(1.-abs(k))*exp(-l*2.2); u-=normalize(d+1e-5)/A*sin(k*3.14159)*f*.012*min(1.,asp); lum+=f*(1.-abs(k)); } } }
        if(rew>.001){ float y=floor(v.y*90.); u.x+=(h(vec2(y,floor(time*24.)))-.5)*.018*rew*step(.72,h(vec2(y*.3,floor(time*13.)))); }
        vec2 c=u-.5; float r2=dot(c*A,c*A); vec2 o=c*(ab*1.4+.0004+rew*.012)*(.4+r2*2.);
        vec3 col=vec3(texture2D(t,u+o).r,texture2D(t,u).g,texture2D(t,u-o).b);
        // netteté : on creuse l'écart avec les voisins, sans halo
        vec3 s0=texture2D(t,u).rgb, s1=(texture2D(t,u+vec2(px.x,0.)).rgb+texture2D(t,u-vec2(px.x,0.)).rgb+texture2D(t,u+vec2(0.,px.y)).rgb+texture2D(t,u-vec2(0.,px.y)).rgb)*.25; vec3 sd=(s0-s1)/(1.+2.*max(s0,s1)); col=max(col+clamp(sd,-.22,.22)*sharp*(1.+s0),vec3(0.));
        vec3 bl=texture2D(b,u).rgb; col+=bl*bloom; col*=1.+lum*.55;
        if(stop>.001){ float d=length((v-stopC.xy)*A); float e=stopC.z; float in1=smoothstep(e,e-.05,d)*stop; float g=dot(col,vec3(.3,.59,.11)); float keep=smoothstep(.35,1.6,max(col.r,max(col.g,col.b))-g); vec3 q=mix(vec3(g)*mix(vec3(.62,.8,.92),tint,.35)*1.15,col,clamp(keep*.85+.12,0.,1.)); col=mix(col,q,in1); col+=tint*exp(-pow((d-e)*26.,2.))*1.4*stop*step(e,2.2); }
        if(rew>.001){ float g=dot(col,vec3(.3,.59,.11)); col=mix(col,g*vec3(.55,.95,1.25),rew*.75); col*=1.-.22*rew*step(.5,fract(v.y*160.+time*3.)); }
        col*=expo; col=aces(col*.92); col=pow(col,vec3(1./2.2));
        float vg=smoothstep(1.25,.25,length(c*vec2(mix(1.,asp,.55),1.)*1.25)); col*=mix(.38,1.,vg);
        if(fev>.01){ float g=dot(col,vec3(.3,.59,.11)); col=mix(vec3(g),col,1.+.22*fev); vec2 q=abs(v-.5)*2.; float e=pow(max(q.x,q.y),7.)+pow(length(c*A)*1.15,5.)*.35; col+=pow(fevC,vec3(1./2.2))*e*fev*(.2+.3*beat); }
        col=mix(col,vec3(1.,.12,.08),hurt*(1.-vg)*.42);
        // image d'impact : le monde passe en noir et blanc, à l'envers, avec des traits qui filent vers le choc
        if(inv>.001){ float g=dot(col,vec3(.3,.59,.11)); vec2 d=(v-stopC.xy)*A; float an=atan(d.y,d.x),l=length(d); float ray=step(.62,h(vec2(floor(an*34.),floor(time*30.))))*smoothstep(.16,.5,l); float q=mix(smoothstep(.62,.18,g),1.,ray*.85); vec3 z=mix(vec3(.02,.015,.03),mix(tint,vec3(1.),.75),q); col=mix(col,z,inv); }
        col+=(h(v*917.+fract(time))-.5)*.022; col*=1.-fade; gl_FragColor=vec4(col,1.); }`, this.u);
    this.si = 0;
  }
  setSize(w, h) {
    w = Math.max(2, w | 0); h = Math.max(2, h | 0); if (w === this.w && h === this.h && this.samples === this._s) return; this.w = w; this.h = h; this._s = this.samples;
    this.main?.dispose(); this.levels.forEach(l => l.dispose()); this.levels = [];
    this.main = new THREE.WebGLRenderTarget(w, h, { type: THREE.HalfFloatType, samples: this.samples });
    let a = w, b = h; for (let i = 0; i < this.nLev; i++) { a = Math.max(2, a >> 1); b = Math.max(2, b >> 1); this.levels.push(new THREE.WebGLRenderTarget(a, b, { type: THREE.HalfFloatType, depthBuffer: false })); }
    this.u.asp.value = w / h; this.u.px.value.set(1 / w, 1 / h);
  }
  shock(x, y, s = 1) { const q = this.u.sh.value[this.si++ % 4]; q.set(x, y, 0.01, s); }
  tick(dt) { for (const q of this.u.sh.value) if (q.w > 0) { q.z += dt * 0.95; q.w = Math.max(0, q.w - dt * 1.7); } this.u.time.value = (this.u.time.value + dt) % 100; }
  pass(m, target) { quad.material = m; this.r.setRenderTarget(target); this.r.render(qs, cam); }
  render(scene, camera) {
    const r = this.r; r.setRenderTarget(this.main); r.clear(); r.render(scene, camera);
    const ac = r.autoClear; r.autoClear = false; const L = this.levels;
    this.pre.uniforms.t.value = this.main.texture; this.pre.uniforms.px.value.set(1 / this.w, 1 / this.h); this.pass(this.pre, L[0]);
    for (let i = 1; i < L.length; i++) { this.down.uniforms.t.value = L[i - 1].texture; this.down.uniforms.px.value.set(1 / L[i - 1].width, 1 / L[i - 1].height); this.pass(this.down, L[i]); }
    for (let i = L.length - 1; i > 0; i--) { this.up.uniforms.t.value = L[i].texture; this.up.uniforms.px.value.set(0.5 / L[i].width, 0.5 / L[i].height); this.up.uniforms.k.value = 0.85; this.pass(this.up, L[i - 1]); }
    this.u.t.value = this.main.texture; this.u.b.value = L[0].texture; this.u.bloom.value = 0.3; this.pass(this.comp, null);
    r.autoClear = ac;
  }
}

// Studio photo : sert de reflets à tous les métaux.
export function makeEnv(renderer) {
  const s = new THREE.Scene(); const box = new THREE.BoxGeometry(1, 1, 1);
  const add = (c, i, x, y, z, a, b, d) => { const m = new THREE.Mesh(box, new THREE.MeshBasicMaterial({ color: new THREE.Color(c).multiplyScalar(i) })); m.position.set(x, y, z); m.scale.set(a, b, d); m.lookAt(0, 0, 0); s.add(m); };
  const room = new THREE.Mesh(new THREE.SphereGeometry(20, 32, 16), new THREE.ShaderMaterial({ side: THREE.BackSide, vertexShader: 'varying vec3 p; void main(){ p=normalize(position); gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }', fragmentShader: 'varying vec3 p; void main(){ float h=p.y*.5+.5; vec3 c=mix(vec3(.03,.033,.042),vec3(.42,.47,.55),pow(h,1.5)); c+=vec3(.05,.03,.015)*smoothstep(.1,-.4,abs(p.y)); gl_FragColor=vec4(c,1.); }' }));
  s.add(room);
  add('#ffffff', 3.6, 2, 13, 4, 9, 3.2, 0.1); add('#dfe9ff', 1.1, -3, 9, -9, 8, 0.8, 0.1); add('#dfeaff', 3.4, -11, 7, 4, 2.2, 9, 0.1); add('#ffe2bd', 3.4, 11, 6, 3, 2.2, 8, 0.1); add('#ffffff', 3, 3, 9, 11, 7, 1.2, 0.1); add('#9fc4ff', 2.5, -6, 2, -13, 6, 2, 0.1); add('#ffc48a', 2, 9, 1, -10, 4, 1.5, 0.1);
  const g = new THREE.PMREMGenerator(renderer); const t = g.fromScene(s, 0.015).texture; g.dispose(); return t;
}
