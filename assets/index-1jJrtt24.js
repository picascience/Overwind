(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))t(e);new MutationObserver(e=>{for(let n of e)if(n.type===`childList`)for(let e of n.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&t(e)}).observe(document,{childList:!0,subtree:!0});function t(e){var t;if(e.ep)return;e.ep=!0;let n=(t={},e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t);fetch(e.href,n)}})();var e=1e3,t=1001,n=1002,r=1003,i=1004,a=1005,o=1006,s=1007,c=1008,l=1009,u=1010,d=1011,f=1012,p=1013,m=1014,h=1015,g=1016,_=1017,v=1018,y=1020,b=35902,x=35899,S=1021,C=1022,w=1023,T=1026,E=1027,D=1028,O=1029,k=1030,A=1031,ee=1033,j=33776,M=33777,N=33778,P=33779,F=35840,te=35841,ne=35842,re=35843,ie=36196,ae=37492,oe=37496,se=37488,ce=37489,le=37490,ue=37491,de=37808,fe=37809,pe=37810,me=37811,he=37812,ge=37813,_e=37814,ve=37815,ye=37816,be=37817,xe=37818,Se=37819,Ce=37820,we=37821,Te=36492,Ee=36494,et=36495,tt=36283,nt=36284,rt=36285,it=36286,at=2300,ot=2301,I=2302,st=2303,ct=2400,lt=2401,L=2402,ut=3200,dt=`srgb`,ft=`srgb-linear`,pt=`linear`,mt=`srgb`,ht=7680,gt=35044,_t=35048,vt=2e3;function yt(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}function bt(e){return ArrayBuffer.isView(e)&&!(e instanceof DataView)}function xt(e){return document.createElementNS(`http://www.w3.org/1999/xhtml`,e)}function St(){let e=xt(`canvas`);return e.style.display=`block`,e}var Ct={};function wt(...e){let t=`THREE.`+e.shift();console.log(t,...e)}function Tt(e){let t=e[0];if(typeof t==`string`&&t.startsWith(`TSL:`)){let t=e[1];t&&t.isStackTrace?e[0]+=` `+t.getLocation():e[1]=`Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.`}return e}function Et(...e){e=Tt(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.warn(n.getError(t)):console.warn(t,...e)}}function R(...e){e=Tt(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.error(n.getError(t)):console.error(t,...e)}}function en(...e){let t=e.join(` `);t in Ct||(Ct[t]=!0,Et(...e))}function tn(e,t,n){return new Promise(function(r,i){function a(){switch(e.clientWaitSync(t,e.SYNC_FLUSH_COMMANDS_BIT,0)){case e.WAIT_FAILED:i();break;case e.TIMEOUT_EXPIRED:setTimeout(a,n);break;default:r()}}setTimeout(a,n)})}var nn={0:0,2:6,4:4,3:5,1:1,6:2,7:7,5:3},rn=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n!==void 0&&n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let r=n[e];if(r!==void 0){let e=r.indexOf(t);e!==-1&&r.splice(e,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let t=n.slice(0);for(let n=0,r=t.length;n<r;n++)t[n].call(this,e);e.target=null}}},an=`00.01.02.03.04.05.06.07.08.09.0a.0b.0c.0d.0e.0f.10.11.12.13.14.15.16.17.18.19.1a.1b.1c.1d.1e.1f.20.21.22.23.24.25.26.27.28.29.2a.2b.2c.2d.2e.2f.30.31.32.33.34.35.36.37.38.39.3a.3b.3c.3d.3e.3f.40.41.42.43.44.45.46.47.48.49.4a.4b.4c.4d.4e.4f.50.51.52.53.54.55.56.57.58.59.5a.5b.5c.5d.5e.5f.60.61.62.63.64.65.66.67.68.69.6a.6b.6c.6d.6e.6f.70.71.72.73.74.75.76.77.78.79.7a.7b.7c.7d.7e.7f.80.81.82.83.84.85.86.87.88.89.8a.8b.8c.8d.8e.8f.90.91.92.93.94.95.96.97.98.99.9a.9b.9c.9d.9e.9f.a0.a1.a2.a3.a4.a5.a6.a7.a8.a9.aa.ab.ac.ad.ae.af.b0.b1.b2.b3.b4.b5.b6.b7.b8.b9.ba.bb.bc.bd.be.bf.c0.c1.c2.c3.c4.c5.c6.c7.c8.c9.ca.cb.cc.cd.ce.cf.d0.d1.d2.d3.d4.d5.d6.d7.d8.d9.da.db.dc.dd.de.df.e0.e1.e2.e3.e4.e5.e6.e7.e8.e9.ea.eb.ec.ed.ee.ef.f0.f1.f2.f3.f4.f5.f6.f7.f8.f9.fa.fb.fc.fd.fe.ff`.split(`.`),on=Math.PI/180,sn=180/Math.PI;function cn(){let e=Math.random()*0xffffffff|0,t=Math.random()*0xffffffff|0,n=Math.random()*0xffffffff|0,r=Math.random()*0xffffffff|0;return(an[e&255]+an[e>>8&255]+an[e>>16&255]+an[e>>24&255]+`-`+an[t&255]+an[t>>8&255]+`-`+an[t>>16&15|64]+an[t>>24&255]+`-`+an[n&63|128]+an[n>>8&255]+`-`+an[n>>16&255]+an[n>>24&255]+an[r&255]+an[r>>8&255]+an[r>>16&255]+an[r>>24&255]).toLowerCase()}function ln(e,t,n){return Math.max(t,Math.min(n,e))}function un(e,t){return(e%t+t)%t}function dn(e,t,n){return(1-n)*e+n*t}function fn(e){return 2**Math.floor(Math.log2(e))}function pn(e){switch(e.constructor){case Uint32Array:return 0xffffffff;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 0x7fffffff;case Int16Array:return 32767;case Int8Array:return 127}}function mn(e,t){if(t.constructor===Float32Array||typeof Float16Array<`u`&&t.constructor===Float16Array)return e;let n=pn(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.max(e/n,-1)}function hn(e,t){if(t.constructor===Float32Array||typeof Float16Array<`u`&&t.constructor===Float16Array)return e;let n=pn(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.round(e*n)}var z=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw Error(`THREE.Vector2: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw Error(`THREE.Vector2: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=ln(this.x,e.x,t.x),this.y=ln(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=ln(this.x,e,t),this.y=ln(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ln(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(ln(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),i=this.x-e.x,a=this.y-e.y;return this.x=i*n-a*r+e.x,this.y=i*r+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},gn=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,i,a,o){let s=n[r+0],c=n[r+1],l=n[r+2],u=n[r+3],d=i[a+0],f=i[a+1],p=i[a+2],m=i[a+3];if(u!==m||s!==d||c!==f||l!==p){let e=s*d+c*f+l*p+u*m;e<0&&(d=-d,f=-f,p=-p,m=-m,e=-e);let t=1-o;if(e<.9995){let n=Math.acos(e),r=Math.sin(n);t=Math.sin(t*n)/r,o=Math.sin(o*n)/r,s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o}else{s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o;let e=1/Math.sqrt(s*s+c*c+l*l+u*u);s*=e,c*=e,l*=e,u*=e}}e[t]=s,e[t+1]=c,e[t+2]=l,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,r,i,a){let o=n[r],s=n[r+1],c=n[r+2],l=n[r+3],u=i[a],d=i[a+1],f=i[a+2],p=i[a+3];return e[t]=o*p+l*u+s*f-c*d,e[t+1]=s*p+l*d+c*u-o*f,e[t+2]=c*p+l*f+o*d-s*u,e[t+3]=l*p-o*u-s*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,i=e._z,a=e._order,o=Math.cos,s=Math.sin,c=o(n/2),l=o(r/2),u=o(i/2),d=s(n/2),f=s(r/2),p=s(i/2);switch(a){case`XYZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`YXZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`ZXY`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`ZYX`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`YZX`:this._x=d*l*u+c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u-d*f*p;break;case`XZY`:this._x=d*l*u-c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u+d*f*p;break;default:Et(`Quaternion: .setFromEuler() encountered an unknown order: `+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],i=t[8],a=t[1],o=t[5],s=t[9],c=t[2],l=t[6],u=t[10],d=n+o+u;if(d>0){let e=.5/Math.sqrt(d+1);this._w=.25/e,this._x=(l-s)*e,this._y=(i-c)*e,this._z=(a-r)*e}else if(n>o&&n>u){let e=2*Math.sqrt(1+n-o-u);this._w=(l-s)/e,this._x=.25*e,this._y=(r+a)/e,this._z=(i+c)/e}else if(o>u){let e=2*Math.sqrt(1+o-n-u);this._w=(i-c)/e,this._x=(r+a)/e,this._y=.25*e,this._z=(s+l)/e}else{let e=2*Math.sqrt(1+u-n-o);this._w=(a-r)/e,this._x=(i+c)/e,this._y=(s+l)/e,this._z=.25*e}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(ln(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x*=e,this._y*=e,this._z*=e,this._w*=e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=t._x,s=t._y,c=t._z,l=t._w;return this._x=n*l+a*o+r*c-i*s,this._y=r*l+a*s+i*o-n*c,this._z=i*l+a*c+n*s-r*o,this._w=a*l-n*o-r*s-i*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,r=-r,i=-i,a=-a,o=-o);let s=1-t;if(o<.9995){let e=Math.acos(o),c=Math.sin(e);s=Math.sin(s*e)/c,t=Math.sin(t*e)/c,this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this._onChangeCallback()}else this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),i=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),i*Math.sin(t),i*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},B=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw Error(`THREE.Vector3: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error(`THREE.Vector3: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(vn.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(vn.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6]*r,this.y=i[1]*t+i[4]*n+i[7]*r,this.z=i[2]*t+i[5]*n+i[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=e.elements,a=1/(i[3]*t+i[7]*n+i[11]*r+i[15]);return this.x=(i[0]*t+i[4]*n+i[8]*r+i[12])*a,this.y=(i[1]*t+i[5]*n+i[9]*r+i[13])*a,this.z=(i[2]*t+i[6]*n+i[10]*r+i[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,i=e.x,a=e.y,o=e.z,s=e.w,c=2*(a*r-o*n),l=2*(o*t-i*r),u=2*(i*n-a*t);return this.x=t+s*c+a*u-o*l,this.y=n+s*l+o*c-i*u,this.z=r+s*u+i*l-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[4]*n+i[8]*r,this.y=i[1]*t+i[5]*n+i[9]*r,this.z=i[2]*t+i[6]*n+i[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=ln(this.x,e.x,t.x),this.y=ln(this.y,e.y,t.y),this.z=ln(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=ln(this.x,e,t),this.y=ln(this.y,e,t),this.z=ln(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ln(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,i=e.z,a=t.x,o=t.y,s=t.z;return this.x=r*s-i*o,this.y=i*a-n*s,this.z=n*o-r*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return _n.copy(this).projectOnVector(e),this.sub(_n)}reflect(e){return this.sub(_n.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(ln(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},_n=new B,vn=new gn,yn=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,r,i,a,o,s,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c)}set(e,t,n,r,i,a,o,s,c){let l=this.elements;return l[0]=e,l[1]=r,l[2]=o,l[3]=t,l[4]=i,l[5]=s,l[6]=n,l[7]=a,l[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[3],s=n[6],c=n[1],l=n[4],u=n[7],d=n[2],f=n[5],p=n[8],m=r[0],h=r[3],g=r[6],_=r[1],v=r[4],y=r[7],b=r[2],x=r[5],S=r[8];return i[0]=a*m+o*_+s*b,i[3]=a*h+o*v+s*x,i[6]=a*g+o*y+s*S,i[1]=c*m+l*_+u*b,i[4]=c*h+l*v+u*x,i[7]=c*g+l*y+u*S,i[2]=d*m+f*_+p*b,i[5]=d*h+f*v+p*x,i[8]=d*g+f*y+p*S,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8];return t*a*l-t*o*c-n*i*l+n*o*s+r*i*c-r*a*s}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=l*a-o*c,d=o*s-l*i,f=c*i-a*s,p=t*u+n*d+r*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let m=1/p;return e[0]=u*m,e[1]=(r*c-l*n)*m,e[2]=(o*n-r*a)*m,e[3]=d*m,e[4]=(l*t-r*s)*m,e[5]=(r*i-o*t)*m,e[6]=f*m,e[7]=(n*s-c*t)*m,e[8]=(a*t-n*i)*m,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,i,a,o){let s=Math.cos(i),c=Math.sin(i);return this.set(n*s,n*c,-n*(s*a+c*o)+a+e,-r*c,r*s,-r*(-c*a+s*o)+o+t,0,0,1),this}scale(e,t){return en(`Matrix3: .scale() is deprecated. Use .makeScale() instead.`),this.premultiply(bn.makeScale(e,t)),this}rotate(e){return en(`Matrix3: .rotate() is deprecated. Use .makeRotation() instead.`),this.premultiply(bn.makeRotation(-e)),this}translate(e,t){return en(`Matrix3: .translate() is deprecated. Use .makeTranslation() instead.`),this.premultiply(bn.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<9;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},bn=new yn,xn=new yn().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Sn=new yn().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715),Cn=function(){let e={enabled:!0,workingColorSpace:ft,spaces:{},convert:function(e,t,n){return this.enabled===!1||t===n||!t||!n||(this.spaces[t].transfer===`srgb`&&(e.r=wn(e.r),e.g=wn(e.g),e.b=wn(e.b)),this.spaces[t].primaries!==this.spaces[n].primaries&&(e.applyMatrix3(this.spaces[t].toXYZ),e.applyMatrix3(this.spaces[n].fromXYZ)),this.spaces[n].transfer===`srgb`&&(e.r=Tn(e.r),e.g=Tn(e.g),e.b=Tn(e.b))),e},workingToColorSpace:function(e,t){return this.convert(e,this.workingColorSpace,t)},colorSpaceToWorking:function(e,t){return this.convert(e,t,this.workingColorSpace)},getPrimaries:function(e){return this.spaces[e].primaries},getTransfer:function(e){return e===``?pt:this.spaces[e].transfer},getToneMappingMode:function(e){return this.spaces[e].outputColorSpaceConfig.toneMappingMode||`standard`},getLuminanceCoefficients:function(e,t=this.workingColorSpace){return e.fromArray(this.spaces[t].luminanceCoefficients)},define:function(e){Object.assign(this.spaces,e)},_getMatrix:function(e,t,n){return e.copy(this.spaces[n].fromXYZ).multiply(this.spaces[t].toXYZ)},_getDrawingBufferColorSpace:function(e){return this.spaces[e].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(e=this.workingColorSpace){return this.spaces[e].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],r=[.3127,.329];return e.define({[ft]:{primaries:t,whitePoint:r,transfer:pt,toXYZ:xn,fromXYZ:Sn,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:dt},outputColorSpaceConfig:{drawingBufferColorSpace:dt}},[dt]:{primaries:t,whitePoint:r,transfer:mt,toXYZ:xn,fromXYZ:Sn,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:dt}}}),e}();function wn(e){return e<.04045?e*.0773993808:(e*.9478672986+.0521327014)**2.4}function Tn(e){return e<.0031308?e*12.92:1.055*e**.41666-.055}var En,er=class{static getDataURL(e,t=`image/png`){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>`u`)return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{En===void 0&&(En=xt(`canvas`)),En.width=e.width,En.height=e.height;let t=En.getContext(`2d`);e instanceof ImageData?t.putImageData(e,0,0):t.drawImage(e,0,0,e.width,e.height),n=En}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap){let t=xt(`canvas`);t.width=e.width,t.height=e.height;let n=t.getContext(`2d`);n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),i=r.data;for(let e=0;e<i.length;e++)i[e]=wn(i[e]/255)*255;return n.putImageData(r,0,0),t}if(e.data){let t=e.data.slice(0);for(let e=0;e<t.length;e++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[e]=Math.floor(wn(t[e]/255)*255):t[e]=wn(t[e]);return{data:t,width:e.width,height:e.height}}return Et(`ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied.`),e}},tr=0,nr=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:tr++}),this.uuid=cn(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<`u`&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<`u`&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t===null?e.set(0,0,0):e.set(t.width||0,t.height||0,t.depth||0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:``},r=this.data;if(r!==null){let e;if(Array.isArray(r)){e=[];for(let t=0,n=r.length;t<n;t++)r[t].isDataTexture?e.push(rr(r[t].image)):e.push(rr(r[t]))}else e=rr(r);n.url=e}return t||(e.images[this.uuid]=n),n}};function rr(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap?er.getDataURL(e):e.data?{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name}:(Et(`Texture: Unable to serialize Texture.`),{})}var ir=0,ar=new B,or=class r extends rn{constructor(e=r.DEFAULT_IMAGE,n=r.DEFAULT_MAPPING,i=t,a=t,s=o,u=c,d=w,f=l,p=r.DEFAULT_ANISOTROPY,m=``){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:ir++}),this.uuid=cn(),this.name=``,this.source=new nr(e),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=i,this.wrapT=a,this.magFilter=s,this.minFilter=u,this.anisotropy=p,this.format=d,this.internalFormat=null,this.type=f,this.offset=new z(0,0),this.repeat=new z(1,1),this.center=new z(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new yn,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=m,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(ar).x}get height(){return this.source.getSize(ar).y}get depth(){return this.source.getSize(ar).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){Et(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?Et(`Texture.setValues(): property '${t}' does not exist.`):r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:`Texture`,generator:`Texture.toJSON`},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:`dispose`})}transformUv(r){if(this.mapping!==300)return r;if(r.applyMatrix3(this.matrix),r.x<0||r.x>1)switch(this.wrapS){case e:r.x-=Math.floor(r.x);break;case t:r.x=r.x<0?0:1;break;case n:Math.abs(Math.floor(r.x)%2)===1?r.x=Math.ceil(r.x)-r.x:r.x-=Math.floor(r.x)}if(r.y<0||r.y>1)switch(this.wrapT){case e:r.y-=Math.floor(r.y);break;case t:r.y=r.y<0?0:1;break;case n:Math.abs(Math.floor(r.y)%2)===1?r.y=Math.ceil(r.y)-r.y:r.y-=Math.floor(r.y)}return this.flipY&&(r.y=1-r.y),r}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};or.DEFAULT_IMAGE=null,or.DEFAULT_MAPPING=300,or.DEFAULT_ANISOTROPY=1;var sr=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,r=1){this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw Error(`THREE.Vector4: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error(`THREE.Vector4: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w===void 0?1:e.w,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*r+a[12]*i,this.y=a[1]*t+a[5]*n+a[9]*r+a[13]*i,this.z=a[2]*t+a[6]*n+a[10]*r+a[14]*i,this.w=a[3]*t+a[7]*n+a[11]*r+a[15]*i,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=ln(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let t,n,r,i,a=.01,o=.1,s=e.elements,c=s[0],l=s[4],u=s[8],d=s[1],f=s[5],p=s[9],m=s[2],h=s[6],g=s[10];if(Math.abs(l-d)<a&&Math.abs(u-m)<a&&Math.abs(p-h)<a){if(Math.abs(l+d)<o&&Math.abs(u+m)<o&&Math.abs(p+h)<o&&Math.abs(c+f+g-3)<o)return this.set(1,0,0,0),this;t=Math.PI;let e=(c+1)/2,s=(f+1)/2,_=(g+1)/2,v=(l+d)/4,y=(u+m)/4,b=(p+h)/4;return e>s&&e>_?e<a?(n=0,i=r=.707106781):(n=Math.sqrt(e),r=v/n,i=y/n):s>_?s<a?(n=.707106781,r=0,i=.707106781):(r=Math.sqrt(s),n=v/r,i=b/r):_<a?(r=n=.707106781,i=0):(i=Math.sqrt(_),n=y/i,r=b/i),this.set(n,r,i,t),this}let _=Math.sqrt((h-p)*(h-p)+(u-m)*(u-m)+(d-l)*(d-l));return Math.abs(_)<.001&&(_=1),this.x=(h-p)/_,this.y=(u-m)/_,this.z=(d-l)/_,this.w=Math.acos((c+f+g-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=ln(this.x,e.x,t.x),this.y=ln(this.y,e.y,t.y),this.z=ln(this.z,e.z,t.z),this.w=ln(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=ln(this.x,e,t),this.y=ln(this.y,e,t),this.z=ln(this.z,e,t),this.w=ln(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ln(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},cr=class extends rn{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:o,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new sr(0,0,e,t),this.scissorTest=!1,this.viewport=new sr(0,0,e,t),this.textures=[];let r=n.count;for(let i=0;i<r;i++)this.textures[i]=new or({width:e,height:t,depth:n.depth}),this.textures[i].isRenderTargetTexture=!0,this.textures[i].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:o,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let e=0;e<this.textures.length;e++)this.textures[e].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,i=this.textures.length;r<i;r++){let i=this.textures[r],a=i.images?i.images[0]:i.image;a.width=e,a.height=t,a.depth=n,i.isData3DTexture!==!0&&(i.isArrayTexture=a.depth>1)}let r=this._depthTexture;this.textures.length===0&&r!==null&&r.renderTarget===this&&(r.image.width=e,r.image.height=t,r.image.depth=n),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let n=Object.assign({},e.textures[t].image);this.textures[t].source=new nr(n)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null){if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture}else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:`dispose`})}},lr=class extends cr{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},ur=class extends or{constructor(e=null,n=1,i=1,a=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:n,height:i,depth:a},this.magFilter=r,this.minFilter=r,this.wrapR=t,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},dr=class extends or{constructor(e=null,n=1,i=1,a=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:n,height:i,depth:a},this.magFilter=r,this.minFilter=r,this.wrapR=t,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}},fr=class e{static{this.prototype.isMatrix4=!0}constructor(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h)}set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=r,g[1]=i,g[5]=a,g[9]=o,g[13]=s,g[2]=c,g[6]=l,g[10]=u,g[14]=d,g[3]=f,g[7]=p,g[11]=m,g[15]=h,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new e().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,r=1/pr.setFromMatrixColumn(e,0).length(),i=1/pr.setFromMatrixColumn(e,1).length(),a=1/pr.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*i,t[5]=n[5]*i,t[6]=n[6]*i,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,i=e.z,a=Math.cos(n),o=Math.sin(n),s=Math.cos(r),c=Math.sin(r),l=Math.cos(i),u=Math.sin(i);if(e.order===`XYZ`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=-s*u,t[8]=c,t[1]=n+r*c,t[5]=e-i*c,t[9]=-o*s,t[2]=i-e*c,t[6]=r+n*c,t[10]=a*s}else if(e.order===`YXZ`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e+i*o,t[4]=r*o-n,t[8]=a*c,t[1]=a*u,t[5]=a*l,t[9]=-o,t[2]=n*o-r,t[6]=i+e*o,t[10]=a*s}else if(e.order===`ZXY`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e-i*o,t[4]=-a*u,t[8]=r+n*o,t[1]=n+r*o,t[5]=a*l,t[9]=i-e*o,t[2]=-a*c,t[6]=o,t[10]=a*s}else if(e.order===`ZYX`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=r*c-n,t[8]=e*c+i,t[1]=s*u,t[5]=i*c+e,t[9]=n*c-r,t[2]=-c,t[6]=o*s,t[10]=a*s}else if(e.order===`YZX`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=i-e*u,t[8]=r*u+n,t[1]=u,t[5]=a*l,t[9]=-o*l,t[2]=-c*l,t[6]=n*u+r,t[10]=e-i*u}else if(e.order===`XZY`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=-u,t[8]=c*l,t[1]=e*u+i,t[5]=a*l,t[9]=n*u-r,t[2]=r*u-n,t[6]=o*l,t[10]=i*u+e}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(hr,e,gr)}lookAt(e,t,n){let r=this.elements;return yr.subVectors(e,t),yr.lengthSq()===0&&(yr.z=1),yr.normalize(),_r.crossVectors(n,yr),_r.lengthSq()===0&&(Math.abs(n.z)===1?yr.x+=1e-4:yr.z+=1e-4,yr.normalize(),_r.crossVectors(n,yr)),_r.normalize(),vr.crossVectors(yr,_r),r[0]=_r.x,r[4]=vr.x,r[8]=yr.x,r[1]=_r.y,r[5]=vr.y,r[9]=yr.y,r[2]=_r.z,r[6]=vr.z,r[10]=yr.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[4],s=n[8],c=n[12],l=n[1],u=n[5],d=n[9],f=n[13],p=n[2],m=n[6],h=n[10],g=n[14],_=n[3],v=n[7],y=n[11],b=n[15],x=r[0],S=r[4],C=r[8],w=r[12],T=r[1],E=r[5],D=r[9],O=r[13],k=r[2],A=r[6],ee=r[10],j=r[14],M=r[3],N=r[7],P=r[11],F=r[15];return i[0]=a*x+o*T+s*k+c*M,i[4]=a*S+o*E+s*A+c*N,i[8]=a*C+o*D+s*ee+c*P,i[12]=a*w+o*O+s*j+c*F,i[1]=l*x+u*T+d*k+f*M,i[5]=l*S+u*E+d*A+f*N,i[9]=l*C+u*D+d*ee+f*P,i[13]=l*w+u*O+d*j+f*F,i[2]=p*x+m*T+h*k+g*M,i[6]=p*S+m*E+h*A+g*N,i[10]=p*C+m*D+h*ee+g*P,i[14]=p*w+m*O+h*j+g*F,i[3]=_*x+v*T+y*k+b*M,i[7]=_*S+v*E+y*A+b*N,i[11]=_*C+v*D+y*ee+b*P,i[15]=_*w+v*O+y*j+b*F,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[12],a=e[1],o=e[5],s=e[9],c=e[13],l=e[2],u=e[6],d=e[10],f=e[14],p=e[3],m=e[7],h=e[11],g=e[15],_=s*f-c*d,v=o*f-c*u,y=o*d-s*u,b=a*f-c*l,x=a*d-s*l,S=a*u-o*l;return t*(m*_-h*v+g*y)-n*(p*_-h*b+g*x)+r*(p*v-m*b+g*S)-i*(p*y-m*x+h*S)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[1],a=e[5],o=e[9],s=e[2],c=e[6],l=e[10];return t*(a*l-o*c)-n*(i*l-o*s)+r*(i*c-a*s)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=e[9],d=e[10],f=e[11],p=e[12],m=e[13],h=e[14],g=e[15],_=t*o-n*a,v=t*s-r*a,y=t*c-i*a,b=n*s-r*o,x=n*c-i*o,S=r*c-i*s,C=l*m-u*p,w=l*h-d*p,T=l*g-f*p,E=u*h-d*m,D=u*g-f*m,O=d*g-f*h,k=_*O-v*D+y*E+b*T-x*w+S*C;if(k===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let A=1/k;return e[0]=(o*O-s*D+c*E)*A,e[1]=(r*D-n*O-i*E)*A,e[2]=(m*S-h*x+g*b)*A,e[3]=(d*x-u*S-f*b)*A,e[4]=(s*T-a*O-c*w)*A,e[5]=(t*O-r*T+i*w)*A,e[6]=(h*y-p*S-g*v)*A,e[7]=(l*S-d*y+f*v)*A,e[8]=(a*D-o*T+c*C)*A,e[9]=(n*T-t*D-i*C)*A,e[10]=(p*x-m*y+g*_)*A,e[11]=(u*y-l*x-f*_)*A,e[12]=(o*w-a*E-s*C)*A,e[13]=(t*E-n*w+r*C)*A,e[14]=(m*v-p*b-h*_)*A,e[15]=(l*b-u*v+d*_)*A,this}scale(e){let t=this.elements,n=e.x,r=e.y,i=e.z;return t[0]*=n,t[4]*=r,t[8]*=i,t[1]*=n,t[5]*=r,t[9]*=i,t[2]*=n,t[6]*=r,t[10]*=i,t[3]*=n,t[7]*=r,t[11]*=i,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),i=1-n,a=e.x,o=e.y,s=e.z,c=i*a,l=i*o;return this.set(c*a+n,c*o-r*s,c*s+r*o,0,c*o+r*s,l*o+n,l*s-r*a,0,c*s-r*o,l*s+r*a,i*s*s+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,i,a){return this.set(1,n,i,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,i=t._x,a=t._y,o=t._z,s=t._w,c=i+i,l=a+a,u=o+o,d=i*c,f=i*l,p=i*u,m=a*l,h=a*u,g=o*u,_=s*c,v=s*l,y=s*u,b=n.x,x=n.y,S=n.z;return r[0]=(1-(m+g))*b,r[1]=(f+y)*b,r[2]=(p-v)*b,r[3]=0,r[4]=(f-y)*x,r[5]=(1-(d+g))*x,r[6]=(h+_)*x,r[7]=0,r[8]=(p+v)*S,r[9]=(h-_)*S,r[10]=(1-(d+m))*S,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];let i=this.determinantAffine();if(i===0)return n.set(1,1,1),t.identity(),this;let a=pr.set(r[0],r[1],r[2]).length(),o=pr.set(r[4],r[5],r[6]).length(),s=pr.set(r[8],r[9],r[10]).length();i<0&&(a=-a),mr.copy(this);let c=1/a,l=1/o,u=1/s;return mr.elements[0]*=c,mr.elements[1]*=c,mr.elements[2]*=c,mr.elements[4]*=l,mr.elements[5]*=l,mr.elements[6]*=l,mr.elements[8]*=u,mr.elements[9]*=u,mr.elements[10]*=u,t.setFromRotationMatrix(mr),n.x=a,n.y=o,n.z=s,this}makePerspective(e,t,n,r,i,a,o=vt,s=!1){let c=this.elements,l=2*i/(t-e),u=2*i/(n-r),d=(t+e)/(t-e),f=(n+r)/(n-r),p,m;if(s)p=i/(a-i),m=a*i/(a-i);else if(o===2e3)p=-(a+i)/(a-i),m=-2*a*i/(a-i);else if(o===2001)p=-a/(a-i),m=-a*i/(a-i);else throw Error(`THREE.Matrix4.makePerspective(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,r,i,a,o=vt,s=!1){let c=this.elements,l=2/(t-e),u=2/(n-r),d=-(t+e)/(t-e),f=-(n+r)/(n-r),p,m;if(s)p=1/(a-i),m=a/(a-i);else if(o===2e3)p=-2/(a-i),m=-(a+i)/(a-i);else if(o===2001)p=-1/(a-i),m=-i/(a-i);else throw Error(`THREE.Matrix4.makeOrthographic(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<16;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},pr=new B,mr=new fr,hr=new B(0,0,0),gr=new B(1,1,1),_r=new B,vr=new B,yr=new B,br=new fr,xr=new gn,Sr=class e{constructor(t=0,n=0,r=0,i=e.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=n,this._z=r,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,i=r[0],a=r[4],o=r[8],s=r[1],c=r[5],l=r[9],u=r[2],d=r[6],f=r[10];switch(t){case`XYZ`:this._y=Math.asin(ln(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-l,f),this._z=Math.atan2(-a,i)):(this._x=Math.atan2(d,c),this._z=0);break;case`YXZ`:this._x=Math.asin(-ln(l,-1,1)),Math.abs(l)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(s,c)):(this._y=Math.atan2(-u,i),this._z=0);break;case`ZXY`:this._x=Math.asin(ln(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(s,i));break;case`ZYX`:this._y=Math.asin(-ln(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(s,i)):(this._x=0,this._z=Math.atan2(-a,c));break;case`YZX`:this._z=Math.asin(ln(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(-l,c),this._y=Math.atan2(-u,i)):(this._x=0,this._y=Math.atan2(o,f));break;case`XZY`:this._z=Math.asin(-ln(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,i)):(this._x=Math.atan2(-l,f),this._y=0);break;default:Et(`Euler: .setFromRotationMatrix() encountered an unknown order: `+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return br.makeRotationFromQuaternion(e),this.setFromRotationMatrix(br,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return xr.setFromEuler(this),this.setFromQuaternion(xr,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Sr.DEFAULT_ORDER=`XYZ`;var Cr=class{constructor(){this.mask=1}set(e){this.mask=1<<e>>>0}enable(e){this.mask|=1<<e}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e}disable(e){this.mask&=~(1<<e)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return!!(this.mask&1<<e)}},wr=0,Tr=new B,Er=new gn,ei=new fr,ti=new B,ni=new B,ri=new B,ii=new gn,ai=new B(1,0,0),oi=new B(0,1,0),si=new B(0,0,1),ci={type:`added`},li={type:`removed`},ui={type:`childadded`,child:null},di={type:`childremoved`,child:null},fi=!0,pi=!0,mi=class e extends rn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:wr++}),this.uuid=cn(),this.name=``,this.type=`Object3D`,this.parent=null,this.children=[],this.up=e.DEFAULT_UP.clone();let t=new B,n=new Sr,r=new gn,i=new B(1,1,1);n._onChange(function(){r.setFromEuler(n,!1)}),r._onChange(function(){n.setFromQuaternion(r,void 0,!1)}),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new fr},normalMatrix:{value:new yn}}),this.matrix=new fr,this.matrixWorld=new fr,this.matrixAutoUpdate=fi,this.matrixWorldAutoUpdate=pi,this.matrixWorldNeedsUpdate=!1,this.layers=new Cr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Er.setFromAxisAngle(e,t),this.quaternion.multiply(Er),this}rotateOnWorldAxis(e,t){return Er.setFromAxisAngle(e,t),this.quaternion.premultiply(Er),this}rotateX(e){return this.rotateOnAxis(ai,e)}rotateY(e){return this.rotateOnAxis(oi,e)}rotateZ(e){return this.rotateOnAxis(si,e)}translateOnAxis(e,t){return Tr.copy(e).applyQuaternion(this.quaternion),this.position.add(Tr.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(ai,e)}translateY(e){return this.translateOnAxis(oi,e)}translateZ(e){return this.translateOnAxis(si,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(ei.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?ti.copy(e):ti.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),ni.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ei.lookAt(ni,ti,this.up):ei.lookAt(ti,ni,this.up),this.quaternion.setFromRotationMatrix(ei),r&&(ei.extractRotation(r.matrixWorld),Er.setFromRotationMatrix(ei),this.quaternion.premultiply(Er.invert()))}add(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return e===this?(R(`Object3D.add: object can't be added as a child of itself.`,e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(ci),ui.child=e,this.dispatchEvent(ui),ui.child=null):R(`Object3D.add: object not an instance of THREE.Object3D.`,e),this)}remove(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.remove(arguments[e]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(li),di.child=e,this.dispatchEvent(di),di.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),ei.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),ei.multiply(e.parent.matrixWorld)),e.applyMatrix4(ei),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(ci),ui.child=e,this.dispatchEvent(ui),ui.child=null,this}getObjectById(e){return this.getObjectByProperty(`id`,e)}getObjectByName(e){return this.getObjectByProperty(`name`,e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let r=this.children[n].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let i=0,a=r.length;i<a;i++)r[i].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ni,e,ri),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ni,ii,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,r=e.z,i=this.matrix.elements;i[12]+=t-i[0]*t-i[4]*n-i[8]*r,i[13]+=n-i[1]*t-i[5]*n-i[9]*r,i[14]+=r-i[2]*t-i[6]*n-i[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let e=this.children;for(let t=0,r=e.length;t<r;t++)e[t].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e==`string`,n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:`Object`,generator:`Object3D.toJSON`});let r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,r.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(r.count=this.count),this.isInstancedMesh&&(r.type=`InstancedMesh`,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(r.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(r.type=`BatchedMesh`,r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(e=>({...e,boundingBox:e.boundingBox?e.boundingBox.toJSON():void 0,boundingSphere:e.boundingSphere?e.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(e=>({...e})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function i(t,n){return t[n.uuid]===void 0&&(t[n.uuid]=n.toJSON(e)),n.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=i(e.geometries,this.geometry);let t=this.geometry.parameters;if(t!==void 0&&t.shapes!==void 0){let n=t.shapes;if(Array.isArray(n))for(let t=0,r=n.length;t<r;t++){let r=n[t];i(e.shapes,r)}else i(e.shapes,n)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(i(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0){if(Array.isArray(this.material)){let t=[];for(let n=0,r=this.material.length;n<r;n++)t.push(i(e.materials,this.material[n]));r.material=t}else r.material=i(e.materials,this.material)}if(this.children.length>0){r.children=[];for(let t=0;t<this.children.length;t++)r.children.push(this.children[t].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let t=0;t<this.animations.length;t++){let n=this.animations[t];r.animations.push(i(e.animations,n))}}if(t){let t=a(e.geometries),r=a(e.materials),i=a(e.textures),o=a(e.images),s=a(e.shapes),c=a(e.skeletons),l=a(e.animations),u=a(e.nodes);t.length>0&&(n.geometries=t),r.length>0&&(n.materials=r),i.length>0&&(n.textures=i),o.length>0&&(n.images=o),s.length>0&&(n.shapes=s),c.length>0&&(n.skeletons=c),l.length>0&&(n.animations=l),u.length>0&&(n.nodes=u)}return n.object=r,n;function a(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot===null?null:e.pivot.clone(),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let t=0;t<e.children.length;t++){let n=e.children[t];this.add(n.clone())}return this}dispose(){this.dispatchEvent({type:`dispose`})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return en(`Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.`),fi}static set DEFAULT_MATRIX_AUTO_UPDATE(e){en(`Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.`),fi=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return en(`Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.`),pi}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){en(`Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.`),pi=e}};mi.DEFAULT_UP=new B(0,1,0);var hi=class extends mi{constructor(){super(),this.isGroup=!0,this.type=`Group`}},gi={type:`move`},_i=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new hi,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new hi,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new B,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new B),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new hi,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new B,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new B,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:`connected`,data:e}),this}disconnect(e){return this.dispatchEvent({type:`disconnected`,data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,i=null,a=null,o=this._targetRay,s=this._grip,c=this._hand;if(e&&t.session.visibilityState!==`visible-blurred`){if(c&&e.hand){a=!0;for(let r of e.hand.values()){let e=t.getJointPose(r,n),i=this._getHandJoint(c,r);e!==null&&(i.matrix.fromArray(e.transform.matrix),i.matrix.decompose(i.position,i.quaternion,i.scale),i.matrixWorldNeedsUpdate=!0,i.jointRadius=e.radius),i.visible=e!==null}let r=c.joints[`index-finger-tip`],i=c.joints[`thumb-tip`],o=r.position.distanceTo(i.position);c.inputState.pinching&&o>.025?(c.inputState.pinching=!1,this.dispatchEvent({type:`pinchend`,handedness:e.handedness,target:this})):!c.inputState.pinching&&o<=.015&&(c.inputState.pinching=!0,this.dispatchEvent({type:`pinchstart`,handedness:e.handedness,target:this}))}else s!==null&&e.gripSpace&&(i=t.getPose(e.gripSpace,n))!==null&&(s.matrix.fromArray(i.transform.matrix),s.matrix.decompose(s.position,s.quaternion,s.scale),s.matrixWorldNeedsUpdate=!0,i.linearVelocity?(s.hasLinearVelocity=!0,s.linearVelocity.copy(i.linearVelocity)):s.hasLinearVelocity=!1,i.angularVelocity?(s.hasAngularVelocity=!0,s.angularVelocity.copy(i.angularVelocity)):s.hasAngularVelocity=!1,s.eventsEnabled&&s.dispatchEvent({type:`gripUpdated`,data:e,target:this}));o!==null&&((r=t.getPose(e.targetRaySpace,n))===null&&i!==null&&(r=i),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(gi)))}return o!==null&&(o.visible=r!==null),s!==null&&(s.visible=i!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new hi;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},vi={aliceblue:0xf0f8ff,antiquewhite:0xfaebd7,aqua:65535,aquamarine:8388564,azure:0xf0ffff,beige:0xf5f5dc,bisque:0xffe4c4,black:0,blanchedalmond:0xffebcd,blue:255,blueviolet:9055202,brown:0xa52a2a,burlywood:0xdeb887,cadetblue:6266528,chartreuse:8388352,chocolate:0xd2691e,coral:0xff7f50,cornflowerblue:6591981,cornsilk:0xfff8dc,crimson:0xdc143c,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:0xb8860b,darkgray:0xa9a9a9,darkgreen:25600,darkgrey:0xa9a9a9,darkkhaki:0xbdb76b,darkmagenta:9109643,darkolivegreen:5597999,darkorange:0xff8c00,darkorchid:0x9932cc,darkred:9109504,darksalmon:0xe9967a,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:0xff1493,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:0xb22222,floralwhite:0xfffaf0,forestgreen:2263842,fuchsia:0xff00ff,gainsboro:0xdcdcdc,ghostwhite:0xf8f8ff,gold:0xffd700,goldenrod:0xdaa520,gray:8421504,green:32768,greenyellow:0xadff2f,grey:8421504,honeydew:0xf0fff0,hotpink:0xff69b4,indianred:0xcd5c5c,indigo:4915330,ivory:0xfffff0,khaki:0xf0e68c,lavender:0xe6e6fa,lavenderblush:0xfff0f5,lawngreen:8190976,lemonchiffon:0xfffacd,lightblue:0xadd8e6,lightcoral:0xf08080,lightcyan:0xe0ffff,lightgoldenrodyellow:0xfafad2,lightgray:0xd3d3d3,lightgreen:9498256,lightgrey:0xd3d3d3,lightpink:0xffb6c1,lightsalmon:0xffa07a,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:0xb0c4de,lightyellow:0xffffe0,lime:65280,limegreen:3329330,linen:0xfaf0e6,magenta:0xff00ff,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:0xba55d3,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:0xc71585,midnightblue:1644912,mintcream:0xf5fffa,mistyrose:0xffe4e1,moccasin:0xffe4b5,navajowhite:0xffdead,navy:128,oldlace:0xfdf5e6,olive:8421376,olivedrab:7048739,orange:0xffa500,orangered:0xff4500,orchid:0xda70d6,palegoldenrod:0xeee8aa,palegreen:0x98fb98,paleturquoise:0xafeeee,palevioletred:0xdb7093,papayawhip:0xffefd5,peachpuff:0xffdab9,peru:0xcd853f,pink:0xffc0cb,plum:0xdda0dd,powderblue:0xb0e0e6,purple:8388736,rebeccapurple:6697881,red:0xff0000,rosybrown:0xbc8f8f,royalblue:4286945,saddlebrown:9127187,salmon:0xfa8072,sandybrown:0xf4a460,seagreen:3050327,seashell:0xfff5ee,sienna:0xa0522d,silver:0xc0c0c0,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:0xfffafa,springgreen:65407,steelblue:4620980,tan:0xd2b48c,teal:32896,thistle:0xd8bfd8,tomato:0xff6347,turquoise:4251856,violet:0xee82ee,wheat:0xf5deb3,white:0xffffff,whitesmoke:0xf5f5f5,yellow:0xffff00,yellowgreen:0x9acd32},yi={h:0,s:0,l:0},bi={h:0,s:0,l:0};function xi(e,t,n){return n<0&&(n+=1),n>1&&--n,n<1/6?e+(t-e)*6*n:n<.5?t:n<2/3?e+(t-e)*6*(2/3-n):e}var V=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let t=e;t&&t.isColor?this.copy(t):typeof t==`number`?this.setHex(t):typeof t==`string`&&this.setStyle(t)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=dt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Cn.colorSpaceToWorking(this,t),this}setRGB(e,t,n,r=Cn.workingColorSpace){return this.r=e,this.g=t,this.b=n,Cn.colorSpaceToWorking(this,r),this}setHSL(e,t,n,r=Cn.workingColorSpace){if(e=un(e,1),t=ln(t,0,1),n=ln(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,i=2*n-r;this.r=xi(i,r,e+1/3),this.g=xi(i,r,e),this.b=xi(i,r,e-1/3)}return Cn.colorSpaceToWorking(this,r),this}setStyle(e,t=dt){function n(t){t!==void 0&&parseFloat(t)<1&&Et(`Color: Alpha component of `+e+` will be ignored.`)}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let i,a=r[1],o=r[2];switch(a){case`rgb`:case`rgba`:if(i=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(255,parseInt(i[1],10))/255,Math.min(255,parseInt(i[2],10))/255,Math.min(255,parseInt(i[3],10))/255,t);if(i=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(100,parseFloat(i[1]))/100,Math.min(100,parseFloat(i[2]))/100,Math.min(100,parseFloat(i[3]))/100,t);break;case`hsl`:case`hsla`:if(i=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setHSL(parseFloat(i[1])/360,parseFloat(i[2])/100,parseFloat(i[3])/100,t);break;default:Et(`Color: Unknown color model `+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let n=r[1],i=n.length;if(i===3)return this.setRGB(parseInt(n.charAt(0),16)/15,parseInt(n.charAt(1),16)/15,parseInt(n.charAt(2),16)/15,t);if(i===6)return this.setHex(parseInt(n,16),t);Et(`Color: Invalid hex color `+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=dt){let n=vi[e.toLowerCase()];return n===void 0?Et(`Color: Unknown color `+e):this.setHex(n,t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=wn(e.r),this.g=wn(e.g),this.b=wn(e.b),this}copyLinearToSRGB(e){return this.r=Tn(e.r),this.g=Tn(e.g),this.b=Tn(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=dt){return Cn.workingToColorSpace(Si.copy(this),e),Math.round(ln(Si.r*255,0,255))*65536+Math.round(ln(Si.g*255,0,255))*256+Math.round(ln(Si.b*255,0,255))}getHexString(e=dt){return(`000000`+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Cn.workingColorSpace){Cn.workingToColorSpace(Si.copy(this),t);let n=Si.r,r=Si.g,i=Si.b,a=Math.max(n,r,i),o=Math.min(n,r,i),s,c,l=(o+a)/2;if(o===a)c=s=0;else{let e=a-o;switch(c=l<=.5?e/(a+o):e/(2-a-o),a){case n:s=(r-i)/e+(r<i?6:0);break;case r:s=(i-n)/e+2;break;case i:s=(n-r)/e+4}s/=6}return e.h=s,e.s=c,e.l=l,e}getRGB(e,t=Cn.workingColorSpace){return Cn.workingToColorSpace(Si.copy(this),t),e.r=Si.r,e.g=Si.g,e.b=Si.b,e}getStyle(e=dt){Cn.workingToColorSpace(Si.copy(this),e);let t=Si.r,n=Si.g,r=Si.b;return e===`srgb`?`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`:`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`}offsetHSL(e,t,n){return this.getHSL(yi),this.setHSL(yi.h+e,yi.s+t,yi.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(yi),e.getHSL(bi),yi.s===0&&(yi.h=bi.h),bi.s===0&&(bi.h=yi.h);let n=dn(yi.h,bi.h,t),r=dn(yi.s,bi.s,t),i=dn(yi.l,bi.l,t);return this.setHSL(n,r,i),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,i=e.elements;return this.r=i[0]*t+i[3]*n+i[6]*r,this.g=i[1]*t+i[4]*n+i[7]*r,this.b=i[2]*t+i[5]*n+i[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Si=new V;V.NAMES=vi;var Ci=class e{constructor(e,t=1,n=1e3){this.isFog=!0,this.name=``,this.color=new V(e),this.near=t,this.far=n}clone(){return new e(this.color,this.near,this.far)}toJSON(){return{type:`Fog`,name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},wi=class extends mi{constructor(){super(),this.isScene=!0,this.type=`Scene`,this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Sr,this.environmentIntensity=1,this.environmentRotation=new Sr,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background===null?null:e.background.clone(),this.environment=e.environment===null?null:e.environment.clone(),this.fog=e.fog===null?null:e.fog.clone(),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial===null?null:e.overrideMaterial.clone(),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},Ti=new B,Ei=new B,ea=new B,ta=new B,na=new B,ra=new B,ia=new B,aa=new B,oa=new B,sa=new B,ca=new sr,la=new sr,ua=new sr,da=class e{constructor(e=new B,t=new B,n=new B){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),Ti.subVectors(e,t),r.cross(Ti);let i=r.lengthSq();return i>0?r.multiplyScalar(1/Math.sqrt(i)):r.set(0,0,0)}static getBarycoord(e,t,n,r,i){Ti.subVectors(r,t),Ei.subVectors(n,t),ea.subVectors(e,t);let a=Ti.dot(Ti),o=Ti.dot(Ei),s=Ti.dot(ea),c=Ei.dot(Ei),l=Ei.dot(ea),u=a*c-o*o;if(u===0)return i.set(0,0,0),null;let d=1/u,f=(c*s-o*l)*d,p=(a*l-o*s)*d;return i.set(1-f-p,p,f)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,ta)!==null&&ta.x>=0&&ta.y>=0&&ta.x+ta.y<=1}static getInterpolation(e,t,n,r,i,a,o,s){return this.getBarycoord(e,t,n,r,ta)===null?(s.x=0,s.y=0,`z`in s&&(s.z=0),`w`in s&&(s.w=0),null):(s.setScalar(0),s.addScaledVector(i,ta.x),s.addScaledVector(a,ta.y),s.addScaledVector(o,ta.z),s)}static getInterpolatedAttribute(e,t,n,r,i,a){return ca.setScalar(0),la.setScalar(0),ua.setScalar(0),ca.fromBufferAttribute(e,t),la.fromBufferAttribute(e,n),ua.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(ca,i.x),a.addScaledVector(la,i.y),a.addScaledVector(ua,i.z),a}static isFrontFacing(e,t,n,r){return Ti.subVectors(n,t),Ei.subVectors(e,t),Ti.cross(Ei).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Ti.subVectors(this.c,this.b),Ei.subVectors(this.a,this.b),Ti.cross(Ei).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return e.getNormal(this.a,this.b,this.c,t)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,n){return e.getBarycoord(t,this.a,this.b,this.c,n)}getInterpolation(t,n,r,i,a){return e.getInterpolation(t,this.a,this.b,this.c,n,r,i,a)}containsPoint(t){return e.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return e.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,i=this.c,a,o;na.subVectors(r,n),ra.subVectors(i,n),aa.subVectors(e,n);let s=na.dot(aa),c=ra.dot(aa);if(s<=0&&c<=0)return t.copy(n);oa.subVectors(e,r);let l=na.dot(oa),u=ra.dot(oa);if(l>=0&&u<=l)return t.copy(r);let d=s*u-l*c;if(d<=0&&s>=0&&l<=0&&s-l>0)return a=s/(s-l),t.copy(n).addScaledVector(na,a);sa.subVectors(e,i);let f=na.dot(sa),p=ra.dot(sa);if(p>=0&&f<=p)return t.copy(i);let m=f*c-s*p;if(m<=0&&c>=0&&p<=0)return o=c/(c-p),t.copy(n).addScaledVector(ra,o);let h=l*p-f*u;if(h<=0&&u-l>=0&&f-p>=0)return ia.subVectors(i,r),o=(u-l)/(u-l+(f-p)),t.copy(r).addScaledVector(ia,o);let g=1/(h+m+d);return a=m*g,o=d*g,t.copy(n).addScaledVector(na,a).addScaledVector(ra,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},fa=class{constructor(e=new B(1/0,1/0,1/0),t=new B(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(ma.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(ma.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=ma.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute(`position`);if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let t=0,n=r.count;t<n;t++)e.isMesh===!0?e.getVertexPosition(t,ma):ma.fromBufferAttribute(r,t),ma.applyMatrix4(e.matrixWorld),this.expandByPoint(ma);else e.boundingBox===void 0?(n.boundingBox===null&&n.computeBoundingBox(),ha.copy(n.boundingBox)):(e.boundingBox===null&&e.computeBoundingBox(),ha.copy(e.boundingBox)),ha.applyMatrix4(e.matrixWorld),this.union(ha)}let r=e.children;for(let e=0,n=r.length;e<n;e++)this.expandByObject(r[e],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return!e.isEmpty()&&(this.clampPoint(e.center,ma),ma.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(Sa),Ca.subVectors(this.max,Sa),ga.subVectors(e.a,Sa),_a.subVectors(e.b,Sa),va.subVectors(e.c,Sa),!eo(Ea,ga,_a,va,Ca)))return!1;ya.subVectors(_a,ga),ba.subVectors(va,_a),xa.subVectors(ga,va);let t=[0,-ya.z,ya.y,0,-ba.z,ba.y,0,-xa.z,xa.y,ya.z,0,-ya.x,ba.z,0,-ba.x,xa.z,0,-xa.x,-ya.y,ya.x,0,-ba.y,ba.x,0,-xa.y,xa.x,0];return eo(t,ga,_a,va,Ca)?(wa.crossVectors(ya,ba),t=[wa.x,wa.y,wa.z],eo(t,ga,_a,va,Ca)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,ma).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(ma).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()||(pa[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),pa[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),pa[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),pa[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),pa[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),pa[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),pa[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),pa[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(pa)),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},pa=[new B,new B,new B,new B,new B,new B,new B,new B],ma=new B,ha=new fa,ga=new B,_a=new B,va=new B,ya=new B,ba=new B,xa=new B,Sa=new B,Ca=new B,wa=new B,Ta=new B,Ea=[1,0,0,0,1,0,0,0,1];function eo(e,t,n,r,i){for(let a=0,o=e.length-3;a<=o;a+=3){Ta.fromArray(e,a);let o=i.x*Math.abs(Ta.x)+i.y*Math.abs(Ta.y)+i.z*Math.abs(Ta.z),s=t.dot(Ta),c=n.dot(Ta),l=r.dot(Ta);if(Math.max(-Math.max(s,c,l),Math.min(s,c,l))>o)return!1}return!0}var to=new B,no=new z,ro=0,io=class extends rn{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw TypeError(`THREE.BufferAttribute: array should be a Typed Array.`);this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:ro++}),this.name=``,this.array=e,this.itemSize=t,this.count=e===void 0?0:e.length/t,this.normalized=n,this.usage=gt,this.updateRanges=[],this.gpuType=h,this.version=0,this._normalizationScale=e===void 0?void 0:pn(e)}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,i=this.itemSize;r<i;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)no.fromBufferAttribute(this,t),no.applyMatrix3(e),this.setXY(t,no.x,no.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)to.fromBufferAttribute(this,t),to.applyMatrix3(e),this.setXYZ(t,to.x,to.y,to.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)to.fromBufferAttribute(this,t),to.applyMatrix4(e),this.setXYZ(t,to.x,to.y,to.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)to.fromBufferAttribute(this,t),to.applyNormalMatrix(e),this.setXYZ(t,to.x,to.y,to.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)to.fromBufferAttribute(this,t),to.transformDirection(e),this.setXYZ(t,to.x,to.y,to.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=i,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:`dispose`})}_denormalize(e){let t=this._normalizationScale;return t===void 0?mn(e,this.array):Math.max(e/t,-1)}_normalize(e){let t=this._normalizationScale;return t===void 0?hn(e,this.array):Math.round(e*t)}},ao=class extends io{constructor(e,t,n){super(new Uint16Array(e),t,n)}},oo=class extends io{constructor(e,t,n){super(new Uint32Array(e),t,n)}},so=class extends io{constructor(e,t,n){super(new Float32Array(e),t,n)}},co=new fa,lo=new B,uo=new B,fo=class{constructor(e=new B,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t===void 0?co.setFromPoints(e).getCenter(n):n.copy(t);let r=0;for(let t=0,i=e.length;t<i;t++)r=Math.max(r,n.distanceToSquared(e[t]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius*=e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;lo.subVectors(e,this.center);let t=lo.lengthSq();if(t>this.radius*this.radius){let e=Math.sqrt(t),n=(e-this.radius)*.5;this.center.addScaledVector(lo,n/e),this.radius+=n}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(uo.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(lo.copy(e.center).add(uo)),this.expandByPoint(lo.copy(e.center).sub(uo))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},po=0,mo=new fr,ho=new mi,go=new B,_o=new fa,vo=new fa,yo=new B,bo=new B,xo=new B,So=class e extends rn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:po++}),this.uuid=cn(),this.name=``,this.type=`BufferGeometry`,this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return this.index=Array.isArray(e)?new(yt(e)?oo:ao)(e,1):e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let t=new yn().getNormalMatrix(e);n.applyNormalMatrix(t),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return mo.makeRotationFromQuaternion(e),this.applyMatrix4(mo),this}rotateX(e){return mo.makeRotationX(e),this.applyMatrix4(mo),this}rotateY(e){return mo.makeRotationY(e),this.applyMatrix4(mo),this}rotateZ(e){return mo.makeRotationZ(e),this.applyMatrix4(mo),this}translate(e,t,n){return mo.makeTranslation(e,t,n),this.applyMatrix4(mo),this}scale(e,t,n){return mo.makeScale(e,t,n),this.applyMatrix4(mo),this}lookAt(e){return ho.lookAt(e),ho.updateMatrix(),this.applyMatrix4(ho.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(go).negate(),this.translate(go.x,go.y,go.z),this}setFromPoints(e){let t=this.getAttribute(`position`);if(t===void 0){let t=[];for(let n=0,r=e.length;n<r;n++){let r=e[n];t.push(r.x,r.y,r.z||0)}this.setAttribute(`position`,new so(t,3))}else{let n=Math.min(e.length,t.count);for(let r=0;r<n;r++){let n=e[r];t.setXYZ(r,n.x,n.y,n.z||0)}e.length>t.count&&Et(`BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.`),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new fa);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)R(`BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.`,this),this.boundingBox.set(new B(-1/0,-1/0,-1/0),new B(1/0,1/0,1/0));else{if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];_o.setFromBufferAttribute(n),this.morphTargetsRelative?(bo.addVectors(this.boundingBox.min,_o.min),xo.addVectors(this.boundingBox.max,_o.max),this.boundingBox.expandByPoint(bo),this.boundingBox.expandByPoint(xo)):(this.boundingBox.expandByPoint(_o.min),this.boundingBox.expandByPoint(_o.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&R(`BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.`,this)}}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new fo);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)R(`BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.`,this),this.boundingSphere.set(new B,1/0);else if(e){let n=this.boundingSphere.center;if(_o.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];vo.setFromBufferAttribute(n),this.morphTargetsRelative?(bo.addVectors(_o.min,vo.min),xo.addVectors(_o.max,vo.max),_o.expandByPoint(bo),_o.expandByPoint(xo)):(_o.expandByPoint(vo.min),_o.expandByPoint(vo.max))}_o.getCenter(n);let r=0;for(let t=0,i=e.count;t<i;t++)yo.fromBufferAttribute(e,t),r=Math.max(r,n.distanceToSquared(yo));if(t)for(let i=0,a=t.length;i<a;i++){let a=t[i],o=this.morphTargetsRelative;for(let t=0,i=a.count;t<i;t++)yo.fromBufferAttribute(a,t),o&&(go.fromBufferAttribute(e,t),yo.add(go)),r=Math.max(r,n.distanceToSquared(yo))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&R(`BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.`,this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){R(`BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)`);return}let n=t.position,r=t.normal,i=t.uv,a=this.getAttribute(`tangent`);(a===void 0||a.count!==n.count)&&(a=new io(new Float32Array(4*n.count),4),this.setAttribute(`tangent`,a));let o=[],s=[],c=new Uint8Array(n.count);for(let e=0;e<n.count;e++)o[e]=new B,s[e]=new B;let l=new B,u=new B,d=new B,f=new z,p=new z,m=new z,h=new B,g=new B;function _(e,t,r){c[e]=c[t]=c[r]=1,l.fromBufferAttribute(n,e),u.fromBufferAttribute(n,t),d.fromBufferAttribute(n,r),f.fromBufferAttribute(i,e),p.fromBufferAttribute(i,t),m.fromBufferAttribute(i,r),u.sub(l),d.sub(l),p.sub(f),m.sub(f);let a=1/(p.x*m.y-m.x*p.y);isFinite(a)&&(h.copy(u).multiplyScalar(m.y).addScaledVector(d,-p.y).multiplyScalar(a),g.copy(d).multiplyScalar(p.x).addScaledVector(u,-m.x).multiplyScalar(a),o[e].add(h),o[t].add(h),o[r].add(h),s[e].add(g),s[t].add(g),s[r].add(g))}let v=this.groups;v.length===0&&(v=[{start:0,count:e.count}]);for(let t=0,n=v.length;t<n;++t){let n=v[t],r=n.start,i=n.count;for(let t=r,n=Math.min(e.count,r+i);t<n;t+=3)_(e.getX(t+0),e.getX(t+1),e.getX(t+2))}let y=new B,b=new B,x=new B,S=new B;function C(e){x.fromBufferAttribute(r,e),S.copy(x);let t=o[e];y.copy(t),y.sub(x.multiplyScalar(x.dot(t))).normalize(),y.lengthSq()===0&&(Math.abs(S.x)<.9?y.set(1,0,0):y.set(0,1,0),y.crossVectors(S,y).normalize()),b.crossVectors(S,t);let n=b.dot(s[e])<0?-1:1;a.setXYZW(e,y.x,y.y,y.z,n)}for(let e=0,t=n.count;e<t;++e)c[e]&&C(e);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute(`position`);if(t!==void 0){let n=this.getAttribute(`normal`);if(n===void 0||n.count!==t.count)n=new io(new Float32Array(t.count*3),3),this.setAttribute(`normal`,n);else for(let e=0,t=n.count;e<t;e++)n.setXYZ(e,0,0,0);let r=new B,i=new B,a=new B,o=new B,s=new B,c=new B,l=new B,u=new B;if(e)for(let d=0,f=e.count;d<f;d+=3){let f=e.getX(d+0),p=e.getX(d+1),m=e.getX(d+2);r.fromBufferAttribute(t,f),i.fromBufferAttribute(t,p),a.fromBufferAttribute(t,m),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),o.fromBufferAttribute(n,f),s.fromBufferAttribute(n,p),c.fromBufferAttribute(n,m),o.add(l),s.add(l),c.add(l),n.setXYZ(f,o.x,o.y,o.z),n.setXYZ(p,s.x,s.y,s.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let e=0,o=t.count;e<o;e+=3)r.fromBufferAttribute(t,e+0),i.fromBufferAttribute(t,e+1),a.fromBufferAttribute(t,e+2),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),n.setXYZ(e+0,l.x,l.y,l.z),n.setXYZ(e+1,l.x,l.y,l.z),n.setXYZ(e+2,l.x,l.y,l.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)yo.fromBufferAttribute(e,t),yo.normalize(),e.setXYZ(t,yo.x,yo.y,yo.z)}toNonIndexed(){function t(e,t){let n=e.array,r=e.itemSize,i=e.normalized,a=new n.constructor(t.length*r),o=0,s=0;for(let i=0,c=t.length;i<c;i++){o=e.isInterleavedBufferAttribute?t[i]*e.data.stride+e.offset:t[i]*r;for(let e=0;e<r;e++)a[s++]=n[o++]}return new io(a,r,i)}if(this.index===null)return Et(`BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed.`),this;let n=new e,r=this.index.array,i=this.attributes;for(let e in i){let a=t(i[e],r);n.setAttribute(e,a)}let a=this.morphAttributes;for(let e in a){let i=[],o=a[e];for(let e=0,n=o.length;e<n;e++){let n=t(o[e],r);i.push(n)}n.morphAttributes[e]=i}n.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let e=0,t=o.length;e<t;e++){let t=o[e];n.addGroup(t.start,t.count,t.materialIndex)}return n}toJSON(){let e={metadata:{version:4.7,type:`BufferGeometry`,generator:`BufferGeometry.toJSON`}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?`BufferGeometry`:this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let t=this.parameters;for(let n in t)t[n]!==void 0&&(e[n]=t[n]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let t in n){let r=n[t];e.data.attributes[t]=r.toJSON(e.data)}let r={},i=!1;for(let t in this.morphAttributes){let n=this.morphAttributes[t],a=[];for(let t=0,r=n.length;t<r;t++){let r=n[t];a.push(r.toJSON(e.data))}a.length>0&&(r[t]=a,i=!0)}i&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let r=e.attributes;for(let e in r){let n=r[e];this.setAttribute(e,n.clone(t))}let i=e.morphAttributes;for(let e in i){let n=[],r=i[e];for(let e=0,i=r.length;e<i;e++)n.push(r[e].clone(t));this.morphAttributes[e]=n}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let e=0,t=a.length;e<t;e++){let t=a[e];this.addGroup(t.start,t.count,t.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let s=e.boundingSphere;return s!==null&&(this.boundingSphere=s.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:`dispose`})}},Co=new B,wo=new B,To=new yn,Eo=class{constructor(e=new B(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=Co.subVectors(n,t).cross(wo.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let r=e.delta(Co),i=this.normal.dot(r);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/i;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(r,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||To.getNormalMatrix(e),r=this.coplanarPoint(Co).applyMatrix4(e),i=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(i),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},es=0,ts=class extends rn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:es++}),this.uuid=cn(),this.name=``,this.type=`Material`,this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new V(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ht,this.stencilZFail=ht,this.stencilZPass=ht,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){Et(`Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?Et(`Material: '${t}' is not a property of THREE.${this.type}.`):r&&r.isColor?r.set(n):r&&r.isVector2&&n&&n.isVector2||r&&r.isEuler&&n&&n.isEuler||r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:`Material`,generator:`Material.toJSON`}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(e=>e.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}if(t){let t=r(e.textures),i=r(e.images);t.length>0&&(n.textures=t),i.length>0&&(n.images=i)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new V().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(e=>new Eo().fromJSON(e))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(this.vertexColors=typeof e.vertexColors==`number`?e.vertexColors>0:e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let t=e.normalScale;Array.isArray(t)===!1&&(t=[t,t]),this.normalScale=new z().fromArray(t)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new z().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let e=t.length;n=Array(e);for(let r=0;r!==e;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:`dispose`})}set needsUpdate(e){e===!0&&this.version++}},ns=new B,rs=new B,is=new B,as=new B,os=class{constructor(e=new B,t=new B(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,ns)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=ns.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(ns.copy(this.origin).addScaledVector(this.direction,t),ns.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){rs.copy(e).add(t).multiplyScalar(.5),is.copy(t).sub(e).normalize(),as.copy(this.origin).sub(rs);let i=e.distanceTo(t)*.5,a=-this.direction.dot(is),o=as.dot(this.direction),s=-as.dot(is),c=as.lengthSq(),l=Math.abs(1-a*a),u,d,f,p;if(l>0){if(u=a*s-o,d=a*o-s,p=i*l,u>=0){if(d>=-p){if(d<=p){let e=1/l;u*=e,d*=e,f=u*(u+a*d+2*o)+d*(a*u+d+2*s)+c}else d=i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d=-i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d<=-p?(u=Math.max(0,-(-a*i+o)),d=u>0?-i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c):d<=p?(u=0,d=Math.min(Math.max(-i,-s),i),f=d*(d+2*s)+c):(u=Math.max(0,-(a*i+o)),d=u>0?i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c)}else d=a>0?-i:i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(rs).addScaledVector(is,d),f}intersectSphere(e,t){if(e.radius<0)return null;ns.subVectors(e.center,this.origin);let n=ns.dot(this.direction),r=ns.dot(ns)-n*n,i=e.radius*e.radius;if(r>i)return null;let a=Math.sqrt(i-r),o=n-a,s=n+a;return s<0?null:o<0?this.at(s,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,i,a,o,s,c=1/this.direction.x,l=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,r=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,r=(e.min.x-d.x)*c),l>=0?(i=(e.min.y-d.y)*l,a=(e.max.y-d.y)*l):(i=(e.max.y-d.y)*l,a=(e.min.y-d.y)*l),n>a||i>r||((i>n||isNaN(n))&&(n=i),(a<r||isNaN(r))&&(r=a),u>=0?(o=(e.min.z-d.z)*u,s=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,s=(e.min.z-d.z)*u),n>s||o>r)||((o>n||n!==n)&&(n=o),(s<r||r!==r)&&(r=s),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,ns)!==null}intersectTriangle(e,t,n,r,i){let a=this.origin,o=this.direction,s=o.x,c=o.y,l=o.z,u=e.x-a.x,d=e.y-a.y,f=e.z-a.z,p=t.x-a.x,m=t.y-a.y,h=t.z-a.z,g=n.x-a.x,_=n.y-a.y,v=n.z-a.z,y=Math.abs(s),b=Math.abs(c),x=Math.abs(l),S,C,w,T,E,D,O,k,A,ee,j,M;if(y>=b&&y>=x?(w=s,D=u,A=p,M=g,s>=0?(S=c,C=l,T=d,E=f,O=m,k=h,ee=_,j=v):(S=l,C=c,T=f,E=d,O=h,k=m,ee=v,j=_)):b>=x?(w=c,D=d,A=m,M=_,c>=0?(S=l,C=s,T=f,E=u,O=h,k=p,ee=v,j=g):(S=s,C=l,T=u,E=f,O=p,k=h,ee=g,j=v)):(w=l,D=f,A=h,M=v,l>=0?(S=s,C=c,T=u,E=d,O=p,k=m,ee=g,j=_):(S=c,C=s,T=d,E=u,O=m,k=p,ee=_,j=g)),w===0)return null;let N=S/w,P=C/w,F=1/w,te=T-N*D,ne=E-P*D,re=O-N*A,ie=k-P*A,ae=ee-N*M,oe=j-P*M,se=ae*ie-oe*re,ce=te*oe-ne*ae,le=re*ne-ie*te;if(r){if(se<0||ce<0||le<0)return null}else if((se<0||ce<0||le<0)&&(se>0||ce>0||le>0))return null;let ue=se+ce+le;if(ue===0)return null;let de=F*(se*D+ce*A+le*M);return(ue>0?de<0:de>0)?null:this.at(de/ue,i)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ss=class extends ts{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type=`MeshBasicMaterial`,this.color=new V(0xffffff),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Sr,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},cs=new fr,ls=new os,us=new fo,ds=new B,fs=new B,ps=new B,ms=new B,hs=new B,gs=new B,_s=new B,vs=new z,ys=new z,bs=new z,xs=new sr,Ss=new sr,Cs=new B,ws=new B,H=class extends mi{constructor(e=new So,t=new ss){super(),this.isMesh=!0,this.type=`Mesh`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}getVertexPosition(e,t){return this.getVertexAttribute(`position`,e,t)}getVertexAttribute(e,t,n){let r=this.geometry,i=r.attributes[e],a=r.morphAttributes[e],o=r.morphTargetsRelative;n.fromBufferAttribute(i,t);let s=this.morphTargetInfluences;if(a&&s){Ss.setScalar(0);for(let e=0,r=a.length;e<r;e++){let r=s[e];r!==0&&(xs.fromBufferAttribute(a[e],t),o?Ss.addScaledVector(xs,r):Ss.addScaledVector(xs.sub(n),r))}n.add(Ss)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.material,i=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),us.copy(n.boundingSphere),us.applyMatrix4(i),ls.copy(e.ray).recast(e.near),us.containsPoint(ls.origin)===!1&&(ls.intersectSphere(us,ds)===null||ls.origin.distanceToSquared(ds)>(e.far-e.near)**2)||(cs.copy(i).invert(),ls.copy(e.ray).applyMatrix4(cs),(n.boundingBox===null||ls.intersectsBox(n.boundingBox)!==!1)&&this._computeIntersections(e,t,ls)))}_computeIntersections(e,t,n){let r,i=this.geometry,a=this.material,o=i.index,s=i.attributes.position,c=i.attributes.uv,l=i.attributes.uv1,u=i.attributes.normal,d=i.groups,f=i.drawRange;if(o!==null){if(Array.isArray(a))for(let i=0,s=d.length;i<s;i++){let s=d[i],p=a[s.materialIndex],m=Math.max(s.start,f.start),h=Math.min(o.count,Math.min(s.start+s.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=o.getX(i),d=o.getX(i+1),f=o.getX(i+2);(r=Es(this,p,e,n,c,l,u,a,d,f))&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=s.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),s=Math.min(o.count,f.start+f.count);for(let d=i,f=s;d<f;d+=3){let i=o.getX(d),s=o.getX(d+1),f=o.getX(d+2);(r=Es(this,a,e,n,c,l,u,i,s,f))&&(r.faceIndex=Math.floor(d/3),t.push(r))}}}else if(s!==void 0){if(Array.isArray(a))for(let i=0,o=d.length;i<o;i++){let o=d[i],p=a[o.materialIndex],m=Math.max(o.start,f.start),h=Math.min(s.count,Math.min(o.start+o.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=i,s=i+1,d=i+2;(r=Es(this,p,e,n,c,l,u,a,s,d))&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=o.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),o=Math.min(s.count,f.start+f.count);for(let s=i,d=o;s<d;s+=3){let i=s,o=s+1,d=s+2;(r=Es(this,a,e,n,c,l,u,i,o,d))&&(r.faceIndex=Math.floor(s/3),t.push(r))}}}}};function Ts(e,t,n,r,i,a,o,s){if((t.side===1?r.intersectTriangle(o,a,i,!0,s):r.intersectTriangle(i,a,o,t.side===0,s))===null)return null;ws.copy(s),ws.applyMatrix4(e.matrixWorld);let c=n.ray.origin.distanceTo(ws);return c<n.near||c>n.far?null:{distance:c,point:ws.clone(),object:e}}function Es(e,t,n,r,i,a,o,s,c,l){e.getVertexAttribute(`position`,s,fs),e.getVertexAttribute(`position`,c,ps),e.getVertexAttribute(`position`,l,ms);let u=Ts(e,t,n,r,fs,ps,ms,Cs);if(u){let t=new B;da.getBarycoord(Cs,fs,ps,ms,t),i&&(e.getVertexAttribute(`uv`,s,vs),e.getVertexAttribute(`uv`,c,ys),e.getVertexAttribute(`uv`,l,bs),u.uv=new z().addScaledVector(vs,t.x).addScaledVector(ys,t.y).addScaledVector(bs,t.z)),a&&(e.getVertexAttribute(`uv1`,s,vs),e.getVertexAttribute(`uv1`,c,ys),e.getVertexAttribute(`uv1`,l,bs),u.uv1=new z().addScaledVector(vs,t.x).addScaledVector(ys,t.y).addScaledVector(bs,t.z)),o&&(e.getVertexAttribute(`normal`,s,hs),e.getVertexAttribute(`normal`,c,gs),e.getVertexAttribute(`normal`,l,_s),u.normal=new B().addScaledVector(hs,t.x).addScaledVector(gs,t.y).addScaledVector(_s,t.z),u.normal.dot(r.direction)>0&&u.normal.multiplyScalar(-1));let n={a:s,b:c,c:l,normal:new B,materialIndex:0};da.getNormal(fs,ps,ms,n.normal),u.face=n,u.barycoord=t}return u}var ec=class extends or{constructor(e=null,t=1,n=1,i,a,o,s,c,l=r,u=r,d,f){super(null,o,s,c,l,u,i,a,d,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},tc=class extends io{constructor(e,t,n,r=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},nc=new fr,rc=new fr,ic=[],ac=new fa,oc=new fr,sc=new H,cc=new fo,lc=class extends H{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new tc(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let e=0;e<n;e++)this.setMatrixAt(e,oc)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new fa),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,nc),ac.copy(e.boundingBox).applyMatrix4(nc),this.boundingBox.union(ac)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new fo),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,nc),cc.copy(e.boundingSphere).applyMatrix4(nc),this.boundingSphere.union(cc)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture===null?null:e.morphTexture.clone(),this.instanceColor=e.instanceColor===null?null:e.instanceColor.clone(),this.count=e.count,this.boundingBox=e.boundingBox===null?null:e.boundingBox.clone(),this.boundingSphere=e.boundingSphere===null?null:e.boundingSphere.clone(),this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,r=this.morphTexture.source.data.data,i=e*(n.length+1)+1;for(let e=0;e<n.length;e++)n[e]=r[i+e]}raycast(e,t){let n=this.matrixWorld,r=this.count;if(sc.geometry=this.geometry,sc.material=this.material,sc.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),cc.copy(this.boundingSphere),cc.applyMatrix4(n),e.ray.intersectsSphere(cc)!==!1))for(let i=0;i<r;i++){this.getMatrixAt(i,nc),rc.multiplyMatrices(n,nc),sc.matrixWorld=rc,sc.raycast(e,ic);for(let e=0,n=ic.length;e<n;e++){let n=ic[e];n.instanceId=i,n.object=this,t.push(n)}ic.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new tc(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,r=n.length+1;this.morphTexture===null&&(this.morphTexture=new ec(new Float32Array(r*this.count),r,this.count,D,h));let i=this.morphTexture.source.data.data,a=0;for(let e=0;e<n.length;e++)a+=n[e];let o=this.geometry.morphTargetsRelative?1:1-a,s=r*e;return i[s]=o,i.set(n,s+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},uc=new fo,dc=new z(.5,.5),fc=new B,pc=class{constructor(e=new Eo,t=new Eo,n=new Eo,r=new Eo,i=new Eo,a=new Eo){this.planes=[e,t,n,r,i,a]}set(e,t,n,r,i,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(r),o[4].copy(i),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=vt,n=!1){let r=this.planes,i=e.elements,a=i[0],o=i[1],s=i[2],c=i[3],l=i[4],u=i[5],d=i[6],f=i[7],p=i[8],m=i[9],h=i[10],g=i[11],_=i[12],v=i[13],y=i[14],b=i[15];if(r[0].setComponents(c-a,f-l,g-p,b-_).normalize(),r[1].setComponents(c+a,f+l,g+p,b+_).normalize(),r[2].setComponents(c+o,f+u,g+m,b+v).normalize(),r[3].setComponents(c-o,f-u,g-m,b-v).normalize(),n)r[4].setComponents(s,d,h,y).normalize(),r[5].setComponents(c-s,f-d,g-h,b-y).normalize();else if(r[4].setComponents(c-s,f-d,g-h,b-y).normalize(),t===2e3)r[5].setComponents(c+s,f+d,g+h,b+y).normalize();else if(t===2001)r[5].setComponents(s,d,h,y).normalize();else throw Error(`THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: `+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),uc.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),uc.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(uc)}intersectsSprite(e){return uc.center.set(0,0,0),uc.radius=.7071067811865476+dc.distanceTo(e.center),uc.applyMatrix4(e.matrixWorld),this.intersectsSphere(uc)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let e=0;e<6;e++)if(t[e].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(fc.x=r.normal.x>0?e.max.x:e.min.x,fc.y=r.normal.y>0?e.max.y:e.min.y,fc.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(fc)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},mc=new fr,hc=class e{constructor(){this.coordinateSystem=vt,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let e=0;e<t.length;e++){let r=t[e];mc.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[e]===void 0&&(n[e]=new pc),n[e].setFromProjectionMatrix(mc,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let r=0;r<e._count;r++)t[r]===void 0&&(t[r]=new pc),t[r].copy(n[r]);return this._count=e._count,this}clone(){return new e().copy(this)}},gc=class extends or{constructor(e=[],t=301,n,r,i,a,o,s,c,l){super(e,t,n,r,i,a,o,s,c,l),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},_c=class extends or{constructor(e,t,n,r,i,a,o,s,c){super(e,t,n,r,i,a,o,s,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},vc=class extends or{constructor(e,t,n=m,i,a,o,s=r,c=r,l,u=T,d=1){if(u!==1026&&u!==1027)throw Error(`THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat`);super({width:e,height:t,depth:d},i,a,o,s,c,u,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new nr(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},yc=class extends vc{constructor(e,t=m,n=301,i,a,o=r,s=r,c,l=T){let u={width:e,height:e,depth:1},d=[u,u,u,u,u,u];super(e,e,t,n,i,a,o,s,c,l),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},bc=class extends or{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},xc=class e extends So{constructor(e=1,t=1,n=1,r=1,i=1,a=1){super(),this.type=`BoxGeometry`,this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:i,depthSegments:a};let o=this;r=Math.floor(r),i=Math.floor(i),a=Math.floor(a);let s=[],c=[],l=[],u=[],d=0,f=0;p(`z`,`y`,`x`,-1,-1,n,t,e,a,i,0),p(`z`,`y`,`x`,1,-1,n,t,-e,a,i,1),p(`x`,`z`,`y`,1,1,e,n,t,r,a,2),p(`x`,`z`,`y`,1,-1,e,n,-t,r,a,3),p(`x`,`y`,`z`,1,-1,e,t,n,r,i,4),p(`x`,`y`,`z`,-1,-1,e,t,-n,r,i,5),this.setIndex(s),this.setAttribute(`position`,new so(c,3)),this.setAttribute(`normal`,new so(l,3)),this.setAttribute(`uv`,new so(u,2));function p(e,t,n,r,i,a,p,m,h,g,_){let v=a/h,y=p/g,b=a/2,x=p/2,S=m/2,C=h+1,w=g+1,T=0,E=0,D=new B;for(let a=0;a<w;a++){let o=a*y-x;for(let s=0;s<C;s++)D[e]=(s*v-b)*r,D[t]=o*i,D[n]=S,c.push(D.x,D.y,D.z),D[e]=0,D[t]=0,D[n]=m>0?1:-1,l.push(D.x,D.y,D.z),u.push(s/h),u.push(1-a/g),T+=1}for(let e=0;e<g;e++)for(let t=0;t<h;t++){let n=d+t+C*e,r=d+t+C*(e+1),i=d+(t+1)+C*(e+1),a=d+(t+1)+C*e;s.push(n,r,a),s.push(r,i,a),E+=6}o.addGroup(f,E,_),f+=E,d+=T}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},Sc=class e extends So{constructor(e=1,t=32,n=0,r=Math.PI*2){super(),this.type=`CircleGeometry`,this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:r},t=Math.max(3,t);let i=[],a=[],o=[],s=[],c=new B,l=new z;a.push(0,0,0),o.push(0,0,1),s.push(.5,.5);for(let i=0,u=3;i<=t;i++,u+=3){let d=n+i/t*r;c.x=e*Math.cos(d),c.y=e*Math.sin(d),a.push(c.x,c.y,c.z),o.push(0,0,1),l.x=(a[u]/e+1)/2,l.y=(a[u+1]/e+1)/2,s.push(l.x,l.y)}for(let e=1;e<=t;e++)i.push(e,e+1,0);this.setIndex(i),this.setAttribute(`position`,new so(a,3)),this.setAttribute(`normal`,new so(o,3)),this.setAttribute(`uv`,new so(s,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.segments,t.thetaStart,t.thetaLength)}},Cc=class e extends So{constructor(e=1,t=1,n=1,r=32,i=1,a=!1,o=0,s=Math.PI*2){super(),this.type=`CylinderGeometry`,this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:r,heightSegments:i,openEnded:a,thetaStart:o,thetaLength:s};let c=this;r=Math.floor(r),i=Math.floor(i);let l=[],u=[],d=[],f=[],p=0,m=[],h=n/2,g=0;(function(){let a=new B,_=new B,v=0,y=(t-e)/n;for(let c=0;c<=i;c++){let l=[],g=c/i,v=g*(t-e)+e;for(let e=0;e<=r;e++){let t=e/r,i=t*s+o,c=Math.sin(i),m=Math.cos(i);_.x=v*c,_.y=-g*n+h,_.z=v*m,u.push(_.x,_.y,_.z),a.set(c,y,m).normalize(),d.push(a.x,a.y,a.z),f.push(t,1-g),l.push(p++)}m.push(l)}for(let n=0;n<r;n++)for(let r=0;r<i;r++){let a=m[r][n],o=m[r+1][n],s=m[r+1][n+1],c=m[r][n+1];(e>0||r!==0)&&(l.push(a,o,c),v+=3),(t>0||r!==i-1)&&(l.push(o,s,c),v+=3)}c.addGroup(g,v,0),g+=v})(),a===!1&&(e>0&&_(!0),t>0&&_(!1)),this.setIndex(l),this.setAttribute(`position`,new so(u,3)),this.setAttribute(`normal`,new so(d,3)),this.setAttribute(`uv`,new so(f,2));function _(n){let i=p,a=new z,m=new B,_=0,v=n===!0?e:t,y=n===!0?1:-1;for(let e=1;e<=r;e++)u.push(0,h*y,0),d.push(0,y,0),f.push(.5,.5),p++;let b=p;for(let e=0;e<=r;e++){let t=e/r*s+o,n=Math.cos(t),i=Math.sin(t);m.x=v*i,m.y=h*y,m.z=v*n,u.push(m.x,m.y,m.z),d.push(0,y,0),a.x=n*.5+.5,a.y=i*.5*y+.5,f.push(a.x,a.y),p++}for(let e=0;e<r;e++){let t=i+e,r=b+e;n===!0?l.push(r,r+1,t):l.push(r+1,r,t),_+=3}c.addGroup(g,_,n===!0?1:2),g+=_}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},wc=class e extends Cc{constructor(e=1,t=1,n=32,r=1,i=!1,a=0,o=Math.PI*2){super(0,e,t,n,r,i,a,o),this.type=`ConeGeometry`,this.parameters={radius:e,height:t,radialSegments:n,heightSegments:r,openEnded:i,thetaStart:a,thetaLength:o}}static fromJSON(t){return new e(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Tc=class e extends So{constructor(e=[],t=[],n=1,r=0){super(),this.type=`PolyhedronGeometry`,this.parameters={vertices:e,indices:t,radius:n,detail:r};let i=[],a=[];(function(e){let n=new B,r=new B,i=new B;for(let a=0;a<t.length;a+=3)l(t[a+0],n),l(t[a+1],r),l(t[a+2],i),o(n,r,i,e)})(r),function(e){let t=new B;for(let n=0;n<i.length;n+=3)t.x=i[n+0],t.y=i[n+1],t.z=i[n+2],t.normalize().multiplyScalar(e),i[n+0]=t.x,i[n+1]=t.y,i[n+2]=t.z}(n),function(){let e=new B;for(let t=0;t<i.length;t+=3){e.x=i[t+0],e.y=i[t+1],e.z=i[t+2];let n=f(e)/2/Math.PI+.5,r=p(e)/Math.PI+.5;a.push(n,1-r)}u(),s()}(),this.setAttribute(`position`,new so(i,3)),this.setAttribute(`normal`,new so(i.slice(),3)),this.setAttribute(`uv`,new so(a,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function o(e,t,n,r){let i=r+1,a=[];for(let r=0;r<=i;r++){a[r]=[];let o=e.clone().lerp(n,r/i),s=t.clone().lerp(n,r/i),c=i-r;for(let e=0;e<=c;e++)e===0&&r===i?a[r][e]=o:a[r][e]=o.clone().lerp(s,e/c)}for(let e=0;e<i;e++)for(let t=0;t<2*(i-e)-1;t++){let n=Math.floor(t/2);t%2==0?(c(a[e][n+1]),c(a[e+1][n]),c(a[e][n])):(c(a[e][n+1]),c(a[e+1][n+1]),c(a[e+1][n]))}}function s(){for(let e=0;e<a.length;e+=6){let t=a[e+0],n=a[e+2],r=a[e+4];Math.max(t,n,r)>.9&&Math.min(t,n,r)<.1&&(t<.2&&(a[e+0]+=1),n<.2&&(a[e+2]+=1),r<.2&&(a[e+4]+=1))}}function c(e){i.push(e.x,e.y,e.z)}function l(t,n){let r=t*3;n.x=e[r+0],n.y=e[r+1],n.z=e[r+2]}function u(){let e=new B,t=new B,n=new B,r=new B,o=new z,s=new z,c=new z;for(let l=0,u=0;l<i.length;l+=9,u+=6){e.set(i[l+0],i[l+1],i[l+2]),t.set(i[l+3],i[l+4],i[l+5]),n.set(i[l+6],i[l+7],i[l+8]),o.set(a[u+0],a[u+1]),s.set(a[u+2],a[u+3]),c.set(a[u+4],a[u+5]),r.copy(e).add(t).add(n).divideScalar(3);let p=f(r);d(o,u+0,e,p),d(s,u+2,t,p),d(c,u+4,n,p)}}function d(e,t,n,r){r<0&&e.x===1&&(a[t]=e.x-1),n.x===0&&n.z===0&&(a[t]=r/2/Math.PI+.5)}function f(e){return Math.atan2(e.z,-e.x)}function p(e){return Math.atan2(-e.y,Math.sqrt(e.x*e.x+e.z*e.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.vertices,t.indices,t.radius,t.detail)}},Ec=class{constructor(){this.type=`Curve`,this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Et(`Curve: .getPoint() not implemented.`)}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,r=this.getPoint(0),i=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),i+=n.distanceTo(r),t.push(i),r=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),r=0,i=n.length,a;a=t||e*n[i-1];let o=0,s=i-1,c;for(;o<=s;)if(r=Math.floor(o+(s-o)/2),(c=n[r]-a)<0)o=r+1;else if(c>0)s=r-1;else{s=r;break}if(r=s,n[r]===a)return r/(i-1);let l=n[r],u=n[r+1]-l,d=(a-l)/u;return(r+d)/(i-1)}getTangent(e,t){let n=1e-4,r=e-n,i=e+n;r<0&&(r=0),i>1&&(i=1);let a=this.getPoint(r),o=this.getPoint(i),s=t||(a.isVector2?new z:new B);return s.copy(o).sub(a).normalize(),s}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new B,r=[],i=[],a=[],o=new B,s=new fr;for(let t=0;t<=e;t++){let n=t/e;r[t]=this.getTangentAt(n,new B)}i[0]=new B,a[0]=new B;let c=Number.MAX_VALUE,l=Math.abs(r[0].x),u=Math.abs(r[0].y),d=Math.abs(r[0].z);l<=c&&(c=l,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),d<=c&&n.set(0,0,1),o.crossVectors(r[0],n).normalize(),i[0].crossVectors(r[0],o),a[0].crossVectors(r[0],i[0]);for(let t=1;t<=e;t++){if(i[t]=i[t-1].clone(),a[t]=a[t-1].clone(),o.crossVectors(r[t-1],r[t]),o.length()>2**-52){o.normalize();let e=Math.acos(ln(r[t-1].dot(r[t]),-1,1));i[t].applyMatrix4(s.makeRotationAxis(o,e))}a[t].crossVectors(r[t],i[t])}if(t===!0){let t=Math.acos(ln(i[0].dot(i[e]),-1,1));t/=e,r[0].dot(o.crossVectors(i[0],i[e]))>0&&(t=-t);for(let n=1;n<=e;n++)i[n].applyMatrix4(s.makeRotationAxis(r[n],t*n)),a[n].crossVectors(r[n],i[n])}return{tangents:r,normals:i,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:`Curve`,generator:`Curve.toJSON`}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},el=class extends Ec{constructor(e=0,t=0,n=1,r=1,i=0,a=Math.PI*2,o=!1,s=0){super(),this.isEllipseCurve=!0,this.type=`EllipseCurve`,this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=r,this.aStartAngle=i,this.aEndAngle=a,this.aClockwise=o,this.aRotation=s}getPoint(e,t=new z){let n=t,r=Math.PI*2,i=this.aEndAngle-this.aStartAngle,a=Math.abs(i)<2**-52;for(;i<0;)i+=r;for(;i>r;)i-=r;i<2**-52&&(i=a?0:r),this.aClockwise===!0&&!a&&(i===r?i=-r:i-=r);let o=this.aStartAngle+e*i,s=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let e=Math.cos(this.aRotation),t=Math.sin(this.aRotation),n=s-this.aX,r=c-this.aY;s=n*e-r*t+this.aX,c=n*t+r*e+this.aY}return n.set(s,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},tl=class extends el{constructor(e,t,n,r,i,a){super(e,t,n,n,r,i,a),this.isArcCurve=!0,this.type=`ArcCurve`}};function nl(){let e=0,t=0,n=0,r=0;function i(i,a,o,s){e=i,t=o,n=-3*i+3*a-2*o-s,r=2*i-2*a+o+s}return{initCatmullRom:function(e,t,n,r,a){i(t,n,a*(n-e),a*(r-t))},initNonuniformCatmullRom:function(e,t,n,r,a,o,s){let c=(t-e)/a-(n-e)/(a+o)+(n-t)/o,l=(n-t)/o-(r-t)/(o+s)+(r-n)/s;c*=o,l*=o,i(t,n,c,l)},calc:function(i){let a=i*i,o=a*i;return e+t*i+n*a+r*o}}}var rl=new B,il=new B,al=new nl,ol=new nl,sl=new nl,cl=class extends Ec{constructor(e=[],t=!1,n=`centripetal`,r=.5){super(),this.isCatmullRomCurve3=!0,this.type=`CatmullRomCurve3`,this.points=e,this.closed=t,this.curveType=n,this.tension=r}getPoint(e,t=new B){let n=t,r=this.points,i=r.length,a=(i-+!this.closed)*e,o=Math.floor(a),s=a-o,c,l;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/i)+1)*i:s===0&&o===i-1&&(o=i-2,s=1),this.closed||o>0?c=r[(o-1)%i]:(il.subVectors(r[0],r[1]).add(r[0]),c=il);let u=r[o%i],d=r[(o+1)%i];if(this.closed||o+2<i?l=r[(o+2)%i]:(rl.subVectors(r[i-1],r[i-2]).add(r[i-1]),l=rl),this.curveType===`centripetal`||this.curveType===`chordal`){let e=this.curveType===`chordal`?.5:.25,t=c.distanceToSquared(u)**+e,n=u.distanceToSquared(d)**+e,r=d.distanceToSquared(l)**+e;n<1e-4&&(n=1),t<1e-4&&(t=n),r<1e-4&&(r=n),al.initNonuniformCatmullRom(c.x,u.x,d.x,l.x,t,n,r),ol.initNonuniformCatmullRom(c.y,u.y,d.y,l.y,t,n,r),sl.initNonuniformCatmullRom(c.z,u.z,d.z,l.z,t,n,r)}else this.curveType===`catmullrom`&&(al.initCatmullRom(c.x,u.x,d.x,l.x,this.tension),ol.initCatmullRom(c.y,u.y,d.y,l.y,this.tension),sl.initCatmullRom(c.z,u.z,d.z,l.z,this.tension));return n.set(al.calc(s),ol.calc(s),sl.calc(s)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(n.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let n=this.points[t];e.points.push(n.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(new B().fromArray(n))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function ll(e,t,n,r,i){let a=(r-t)*.5,o=(i-n)*.5,s=e*e,c=e*s;return(2*n-2*r+a+o)*c+(-3*n+3*r-2*a-o)*s+a*e+n}function ul(e,t,n,r){return function(e,t){let n=1-e;return n*n*t}(e,t)+function(e,t){return 2*(1-e)*e*t}(e,n)+function(e,t){return e*e*t}(e,r)}function dl(e,t,n,r,i){return function(e,t){let n=1-e;return n*n*n*t}(e,t)+function(e,t){let n=1-e;return 3*n*n*e*t}(e,n)+function(e,t){return 3*(1-e)*e*e*t}(e,r)+function(e,t){return e*e*e*t}(e,i)}var fl=class extends Ec{constructor(e=new z,t=new z,n=new z,r=new z){super(),this.isCubicBezierCurve=!0,this.type=`CubicBezierCurve`,this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new z){let n=t,r=this.v0,i=this.v1,a=this.v2,o=this.v3;return n.set(dl(e,r.x,i.x,a.x,o.x),dl(e,r.y,i.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},pl=class extends Ec{constructor(e=new B,t=new B,n=new B,r=new B){super(),this.isCubicBezierCurve3=!0,this.type=`CubicBezierCurve3`,this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new B){let n=t,r=this.v0,i=this.v1,a=this.v2,o=this.v3;return n.set(dl(e,r.x,i.x,a.x,o.x),dl(e,r.y,i.y,a.y,o.y),dl(e,r.z,i.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},ml=class extends Ec{constructor(e=new z,t=new z){super(),this.isLineCurve=!0,this.type=`LineCurve`,this.v1=e,this.v2=t}getPoint(e,t=new z){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new z){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},hl=class extends Ec{constructor(e=new B,t=new B){super(),this.isLineCurve3=!0,this.type=`LineCurve3`,this.v1=e,this.v2=t}getPoint(e,t=new B){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new B){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},gl=class extends Ec{constructor(e=new z,t=new z,n=new z){super(),this.isQuadraticBezierCurve=!0,this.type=`QuadraticBezierCurve`,this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new z){let n=t,r=this.v0,i=this.v1,a=this.v2;return n.set(ul(e,r.x,i.x,a.x),ul(e,r.y,i.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},_l=class extends Ec{constructor(e=new B,t=new B,n=new B){super(),this.isQuadraticBezierCurve3=!0,this.type=`QuadraticBezierCurve3`,this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new B){let n=t,r=this.v0,i=this.v1,a=this.v2;return n.set(ul(e,r.x,i.x,a.x),ul(e,r.y,i.y,a.y),ul(e,r.z,i.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},vl=class extends Ec{constructor(e=[]){super(),this.isSplineCurve=!0,this.type=`SplineCurve`,this.points=e}getPoint(e,t=new z){let n=t,r=this.points,i=(r.length-1)*e,a=Math.floor(i),o=i-a,s=r[a===0?a:a-1],c=r[a],l=r[a>r.length-2?r.length-1:a+1],u=r[a>r.length-3?r.length-1:a+2];return n.set(ll(o,s.x,c.x,l.x,u.x),ll(o,s.y,c.y,l.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(n.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let n=this.points[t];e.points.push(n.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(new z().fromArray(n))}return this}},yl=Object.freeze({__proto__:null,ArcCurve:tl,CatmullRomCurve3:cl,CubicBezierCurve:fl,CubicBezierCurve3:pl,EllipseCurve:el,LineCurve:ml,LineCurve3:hl,QuadraticBezierCurve:gl,QuadraticBezierCurve3:_l,SplineCurve:vl}),bl=class extends Ec{constructor(){super(),this.type=`CurvePath`,this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?`LineCurve`:`LineCurve3`;this.curves.push(new yl[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),r=this.getCurveLengths(),i=0;for(;i<r.length;){if(r[i]>=n){let e=r[i]-n,a=this.curves[i],o=a.getLength(),s=o===0?0:1-e/o;return a.getPointAt(s,t)}i++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,r=this.curves.length;n<r;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let r=0,i=this.curves;r<i.length;r++){let a=i[r],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,s=a.getPoints(o);for(let e=0;e<s.length;e++){let r=s[e];n&&n.equals(r)||(t.push(r),n=r)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let n=e.curves[t];this.curves.push(n.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let n=this.curves[t];e.curves.push(n.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let n=e.curves[t];this.curves.push(new yl[n.type]().fromJSON(n))}return this.cacheLengths=null,this}},xl=class extends bl{constructor(e){super(),this.type=`Path`,this.currentPoint=new z,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new ml(this.currentPoint.clone(),new z(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,r){let i=new gl(this.currentPoint.clone(),new z(e,t),new z(n,r));return this.curves.push(i),this.currentPoint.set(n,r),this}bezierCurveTo(e,t,n,r,i,a){let o=new fl(this.currentPoint.clone(),new z(e,t),new z(n,r),new z(i,a));return this.curves.push(o),this.currentPoint.set(i,a),this}splineThru(e){let t=new vl([this.currentPoint.clone()].concat(e));return this.curves.push(t),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,r,i,a){let o=this.currentPoint.x,s=this.currentPoint.y;return this.absarc(e+o,t+s,n,r,i,a),this}absarc(e,t,n,r,i,a){return this.absellipse(e,t,n,n,r,i,a),this}ellipse(e,t,n,r,i,a,o,s){let c=this.currentPoint.x,l=this.currentPoint.y;return this.absellipse(e+c,t+l,n,r,i,a,o,s),this}absellipse(e,t,n,r,i,a,o,s){let c=new el(e,t,n,r,i,a,o,s);if(this.curves.length>0){let e=c.getPoint(0);e.equals(this.currentPoint)||this.lineTo(e.x,e.y)}this.curves.push(c);let l=c.getPoint(1);return this.currentPoint.copy(l),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},Sl=class extends xl{constructor(e){super(e),this.uuid=cn(),this.type=`Shape`,this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,r=this.holes.length;n<r;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let n=e.holes[t];this.holes.push(n.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let n=this.holes[t];e.holes.push(n.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let n=e.holes[t];this.holes.push(new xl().fromJSON(n))}return this}};function Cl(e,t,n=2){let r=t&&t.length,i=r?t[0]*n:e.length,a=wl(e,0,i,n,!0),o=[],s,c,l;if(!a||a.next===a.prev)return o;if(r&&(a=iu(e,t,a,n)),e.length>80*n){s=e[0],c=e[1];let t=s,r=c;for(let a=n;a<i;a+=n){let n=e[a],i=e[a+1];n<s&&(s=n),i<c&&(c=i),n>t&&(t=n),i>r&&(r=i)}l=Math.max(t-s,r-c),l=l===0?0:32767/l}return El(a,o,n,s,c,l,0),o}function wl(e,t,n,r,i){let a;if(i===td(e,t,n,r)>0)for(let i=t;i<n;i+=r)a=Tu(i/r|0,e[i],e[i+1],a);else for(let i=n-r;i>=t;i-=r)a=Tu(i/r|0,e[i],e[i+1],a);return a&&_u(a,a.next)&&(Eu(a),a=a.next),a}function Tl(e,t){if(!e)return e;t||=e;let n=e,r;do if(r=!1,!n.steiner&&(_u(n,n.next)||gu(n.prev,n,n.next)===0)){if(Eu(n),(n=t=n.prev)===n.next)break;r=!0}else n=n.next;while(r||n!==t);return t}function El(e,t,n,r,i,a,o){if(!e)return;!o&&a&&lu(e,r,i,a);let s=e;for(;e.prev!==e.next;){let c=e.prev,l=e.next;if(a?tu(e,r,i,a):eu(e))t.push(c.i,e.i,l.i),Eu(e),e=l.next,s=l.next;else if((e=l)===s){o?o===1?(e=nu(Tl(e),t),El(e,t,n,r,i,a,2)):o===2&&ru(e,t,n,r,i,a):El(Tl(e),t,n,r,i,a,1);break}}}function eu(e){let t=e.prev,n=e,r=e.next;if(gu(t,n,r)>=0)return!1;let i=t.x,a=n.x,o=r.x,s=t.y,c=n.y,l=r.y,u=Math.min(i,a,o),d=Math.min(s,c,l),f=Math.max(i,a,o),p=Math.max(s,c,l),m=r.next;for(;m!==t;){if(m.x>=u&&m.x<=f&&m.y>=d&&m.y<=p&&mu(i,s,a,c,o,l,m.x,m.y)&&gu(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function tu(e,t,n,r){let i=e.prev,a=e,o=e.next;if(gu(i,a,o)>=0)return!1;let s=i.x,c=a.x,l=o.x,u=i.y,d=a.y,f=o.y,p=Math.min(s,c,l),m=Math.min(u,d,f),h=Math.max(s,c,l),g=Math.max(u,d,f),_=du(p,m,t,n,r),v=du(h,g,t,n,r),y=e.prevZ,b=e.nextZ;for(;y&&y.z>=_&&b&&b.z<=v;){if(y.x>=p&&y.x<=h&&y.y>=m&&y.y<=g&&y!==i&&y!==o&&mu(s,u,c,d,l,f,y.x,y.y)&&gu(y.prev,y,y.next)>=0||(y=y.prevZ,b.x>=p&&b.x<=h&&b.y>=m&&b.y<=g&&b!==i&&b!==o&&mu(s,u,c,d,l,f,b.x,b.y)&&gu(b.prev,b,b.next)>=0))return!1;b=b.nextZ}for(;y&&y.z>=_;){if(y.x>=p&&y.x<=h&&y.y>=m&&y.y<=g&&y!==i&&y!==o&&mu(s,u,c,d,l,f,y.x,y.y)&&gu(y.prev,y,y.next)>=0)return!1;y=y.prevZ}for(;b&&b.z<=v;){if(b.x>=p&&b.x<=h&&b.y>=m&&b.y<=g&&b!==i&&b!==o&&mu(s,u,c,d,l,f,b.x,b.y)&&gu(b.prev,b,b.next)>=0)return!1;b=b.nextZ}return!0}function nu(e,t){let n=e;do{let r=n.prev,i=n.next.next;!_u(r,i)&&vu(r,n,n.next,i)&&Su(r,i)&&Su(i,r)&&(t.push(r.i,n.i,i.i),Eu(n),Eu(n.next),n=e=i),n=n.next}while(n!==e);return Tl(n)}function ru(e,t,n,r,i,a){let o=e;do{let e=o.next.next;for(;e!==o.prev;){if(o.i!==e.i&&hu(o,e)){let s=wu(o,e);o=Tl(o,o.next),s=Tl(s,s.next),El(o,t,n,r,i,a,0),El(s,t,n,r,i,a,0);return}e=e.next}o=o.next}while(o!==e)}function iu(e,t,n,r){let i=[];for(let n=0,a=t.length;n<a;n++){let o=wl(e,t[n]*r,n<a-1?t[n+1]*r:e.length,r,!1);o===o.next&&(o.steiner=!0),i.push(fu(o))}i.sort(au);for(let e=0;e<i.length;e++)n=ou(i[e],n);return n}function au(e,t){let n=e.x-t.x;return n===0&&(n=e.y-t.y)===0&&(n=(e.next.y-e.y)/(e.next.x-e.x)-(t.next.y-t.y)/(t.next.x-t.x)),n}function ou(e,t){let n=su(e,t);if(!n)return t;let r=wu(n,e);return Tl(r,r.next),Tl(n,n.next)}function su(e,t){let n=t,r=e.x,i=e.y,a=-1/0,o;if(_u(e,n))return n;do{if(_u(e,n.next))return n.next;if(i<=n.y&&i>=n.next.y&&n.next.y!==n.y){let e=n.x+(i-n.y)*(n.next.x-n.x)/(n.next.y-n.y);if(e<=r&&e>a&&(a=e,o=n.x<n.next.x?n:n.next,e===r))return o}n=n.next}while(n!==t);if(!o)return null;let s=o,c=o.x,l=o.y,u=1/0;n=o;do{if(r>=n.x&&n.x>=c&&r!==n.x&&pu(i<l?r:a,i,c,l,i<l?a:r,i,n.x,n.y)){let t=Math.abs(i-n.y)/(r-n.x);Su(n,e)&&(t<u||t===u&&(n.x>o.x||n.x===o.x&&cu(o,n)))&&(o=n,u=t)}n=n.next}while(n!==s);return o}function cu(e,t){return gu(e.prev,e,t.prev)<0&&gu(t.next,e,e.next)<0}function lu(e,t,n,r){let i=e;do i.z===0&&(i.z=du(i.x,i.y,t,n,r)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==e);i.prevZ.nextZ=null,i.prevZ=null,uu(i)}function uu(e){let t,n=1;do{let r=e,i;e=null;let a=null;for(t=0;r;){t++;let o=r,s=0;for(let e=0;e<n&&(s++,o=o.nextZ);e++);let c=n;for(;s>0||c>0&&o;)s!==0&&(c===0||!o||r.z<=o.z)?(i=r,r=r.nextZ,s--):(i=o,o=o.nextZ,c--),a?a.nextZ=i:e=i,i.prevZ=a,a=i;r=o}a.nextZ=null,n*=2}while(t>1);return e}function du(e,t,n,r,i){return e=(e-n)*i|0,t=(t-r)*i|0,e=(e|e<<8)&0xff00ff,e=(e|e<<4)&0xf0f0f0f,e=(e|e<<2)&858993459,e=(e|e<<1)&0x55555555,t=(t|t<<8)&0xff00ff,t=(t|t<<4)&0xf0f0f0f,t=(t|t<<2)&858993459,t=(t|t<<1)&0x55555555,e|t<<1}function fu(e){let t=e,n=e;do(t.x<n.x||t.x===n.x&&t.y<n.y)&&(n=t),t=t.next;while(t!==e);return n}function pu(e,t,n,r,i,a,o,s){return(i-o)*(t-s)>=(e-o)*(a-s)&&(e-o)*(r-s)>=(n-o)*(t-s)&&(n-o)*(a-s)>=(i-o)*(r-s)}function mu(e,t,n,r,i,a,o,s){return(e!==o||t!==s)&&pu(e,t,n,r,i,a,o,s)}function hu(e,t){return e.next.i!==t.i&&e.prev.i!==t.i&&!xu(e,t)&&(Su(e,t)&&Su(t,e)&&Cu(e,t)&&(gu(e.prev,e,t.prev)||gu(e,t.prev,t))||_u(e,t)&&gu(e.prev,e,e.next)>0&&gu(t.prev,t,t.next)>0)}function gu(e,t,n){return(t.y-e.y)*(n.x-t.x)-(t.x-e.x)*(n.y-t.y)}function _u(e,t){return e.x===t.x&&e.y===t.y}function vu(e,t,n,r){let i=bu(gu(e,t,n)),a=bu(gu(e,t,r)),o=bu(gu(n,r,e)),s=bu(gu(n,r,t));return!!(i!==a&&o!==s||i===0&&yu(e,n,t)||a===0&&yu(e,r,t)||o===0&&yu(n,e,r)||s===0&&yu(n,t,r))}function yu(e,t,n){return t.x<=Math.max(e.x,n.x)&&t.x>=Math.min(e.x,n.x)&&t.y<=Math.max(e.y,n.y)&&t.y>=Math.min(e.y,n.y)}function bu(e){return e>0?1:e<0?-1:0}function xu(e,t){let n=e;do{if(n.i!==e.i&&n.next.i!==e.i&&n.i!==t.i&&n.next.i!==t.i&&vu(n,n.next,e,t))return!0;n=n.next}while(n!==e);return!1}function Su(e,t){return gu(e.prev,e,e.next)<0?gu(e,t,e.next)>=0&&gu(e,e.prev,t)>=0:gu(e,t,e.prev)<0||gu(e,e.next,t)<0}function Cu(e,t){let n=e,r=!1,i=(e.x+t.x)/2,a=(e.y+t.y)/2;do n.y>a!=n.next.y>a&&n.next.y!==n.y&&i<(n.next.x-n.x)*(a-n.y)/(n.next.y-n.y)+n.x&&(r=!r),n=n.next;while(n!==e);return r}function wu(e,t){let n=ed(e.i,e.x,e.y),r=ed(t.i,t.x,t.y),i=e.next,a=t.prev;return e.next=t,t.prev=e,n.next=i,i.prev=n,r.next=n,n.prev=r,a.next=r,r.prev=a,r}function Tu(e,t,n,r){let i=ed(e,t,n);return r?(i.next=r.next,i.prev=r,r.next.prev=i,r.next=i):(i.prev=i,i.next=i),i}function Eu(e){e.next.prev=e.prev,e.prev.next=e.next,e.prevZ&&(e.prevZ.nextZ=e.nextZ),e.nextZ&&(e.nextZ.prevZ=e.prevZ)}function ed(e,t,n){return{i:e,x:t,y:n,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function td(e,t,n,r){let i=0;for(let a=t,o=n-r;a<n;a+=r)i+=(e[o]-e[a])*(e[a+1]+e[o+1]),o=a;return i}var nd=class{static triangulate(e,t,n=2){return Cl(e,t,n)}},rd=class e{static area(e){let t=e.length,n=0;for(let r=t-1,i=0;i<t;r=i++)n+=e[r].x*e[i].y-e[i].x*e[r].y;return n*.5}static isClockWise(t){return e.area(t)<0}static triangulateShape(e,t){let n=[],r=[],i=[];id(e),ad(n,e);let a=e.length;t.forEach(id);for(let e=0;e<t.length;e++)r.push(a),a+=t[e].length,ad(n,t[e]);let o=nd.triangulate(n,r);for(let e=0;e<o.length;e+=3)i.push(o.slice(e,e+3));return i}};function id(e){let t=e.length;t>2&&e[t-1].equals(e[0])&&e.pop()}function ad(e,t){for(let n=0;n<t.length;n++)e.push(t[n].x),e.push(t[n].y)}var od=class e extends So{constructor(e=new Sl([new z(.5,.5),new z(-.5,.5),new z(-.5,-.5),new z(.5,-.5)]),t={}){super(),this.type=`ExtrudeGeometry`,this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,r=[],i=[];for(let t=0,n=e.length;t<n;t++)a(e[t]);this.setAttribute(`position`,new so(r,3)),this.setAttribute(`uv`,new so(i,2)),this.computeVertexNormals();function a(e){let a=[],o=t.curveSegments===void 0?12:t.curveSegments,s=t.steps===void 0?1:t.steps,c=t.depth===void 0?1:t.depth,l=t.bevelEnabled===void 0||t.bevelEnabled,u=t.bevelThickness===void 0?.2:t.bevelThickness,d=t.bevelSize===void 0?u-.1:t.bevelSize,f=t.bevelOffset===void 0?0:t.bevelOffset,p=t.bevelSegments===void 0?3:t.bevelSegments,m=t.extrudePath,h=t.UVGenerator===void 0?sd:t.UVGenerator,g,_=!1,v,y,b,x;if(m){g=m.getSpacedPoints(s),_=!0,l=!1;let e=m.isCatmullRomCurve3?m.closed:!1;v=m.computeFrenetFrames(s,e),y=new B,b=new B,x=new B}l||(f=d=u=p=0);let S=e.extractPoints(o),C=S.shape,w=S.holes;rd.isClockWise(C)||(C=C.reverse());for(let e=0,t=w.length;e<t;e++){let t=w[e];rd.isClockWise(t)&&(w[e]=t.reverse())}function T(e){let t=e[0];for(let n=1;n<=e.length;n++){let r=n%e.length,i=e[r],a=i.x-t.x,o=i.y-t.y,s=a*a+o*o,c=Math.max(Math.abs(i.x),Math.abs(i.y),Math.abs(t.x),Math.abs(t.y));s<=10000000000000001e-36*c*c?(e.splice(r,1),n--):t=i}}T(C),w.forEach(T);let E=w.length,D=C;for(let e=0;e<E;e++){let t=w[e];C=C.concat(t)}function O(e,t,n){return t||R(`ExtrudeGeometry: vec does not exist`),e.clone().addScaledVector(t,n)}let k=C.length;function A(e,t,n){let r,i,a,o=e.x-t.x,s=e.y-t.y,c=n.x-e.x,l=n.y-e.y,u=o*o+s*s,d=o*l-s*c;if(Math.abs(d)>2**-52){let d=Math.sqrt(u),f=Math.sqrt(c*c+l*l),p=t.x-s/d,m=t.y+o/d,h=n.x-l/f,g=n.y+c/f,_=((h-p)*l-(g-m)*c)/(o*l-s*c);r=p+o*_-e.x,i=m+s*_-e.y;let v=r*r+i*i;if(v<=2)return new z(r,i);a=Math.sqrt(v/2)}else{let e=!1;o>2**-52?c>2**-52&&(e=!0):o<-(2**-52)?c<-(2**-52)&&(e=!0):Math.sign(s)===Math.sign(l)&&(e=!0),e?(r=-s,i=o,a=Math.sqrt(u)):(r=o,i=s,a=Math.sqrt(u/2))}return new z(r/a,i/a)}let ee=[];for(let e=0,t=D.length,n=t-1,r=e+1;e<t;e++,n++,r++)n===t&&(n=0),r===t&&(r=0),ee[e]=A(D[e],D[n],D[r]);let j=[],M,N=ee.concat();for(let e=0,t=E;e<t;e++){let t=w[e];M=[];for(let e=0,n=t.length,r=n-1,i=e+1;e<n;e++,r++,i++)r===n&&(r=0),i===n&&(i=0),M[e]=A(t[e],t[r],t[i]);j.push(M),N=N.concat(M)}let P;if(p===0)P=rd.triangulateShape(D,w);else{let e=[],t=[];for(let n=0;n<p;n++){let r=n/p,i=u*Math.cos(r*Math.PI/2),a=d*Math.sin(r*Math.PI/2)+f;for(let t=0,n=D.length;t<n;t++){let n=O(D[t],ee[t],a);re(n.x,n.y,-i),r===0&&e.push(n)}for(let e=0,n=E;e<n;e++){let n=w[e];M=j[e];let o=[];for(let e=0,t=n.length;e<t;e++){let t=O(n[e],M[e],a);re(t.x,t.y,-i),r===0&&o.push(t)}r===0&&t.push(o)}}P=rd.triangulateShape(e,t)}let F=P.length,te=d+f;for(let e=0;e<k;e++){let t=l?O(C[e],N[e],te):C[e];_?(b.copy(v.normals[0]).multiplyScalar(t.x),y.copy(v.binormals[0]).multiplyScalar(t.y),x.copy(g[0]).add(b).add(y),re(x.x,x.y,x.z)):re(t.x,t.y,0)}for(let e=1;e<=s;e++)for(let t=0;t<k;t++){let n=l?O(C[t],N[t],te):C[t];_?(b.copy(v.normals[e]).multiplyScalar(n.x),y.copy(v.binormals[e]).multiplyScalar(n.y),x.copy(g[e]).add(b).add(y),re(x.x,x.y,x.z)):re(n.x,n.y,c/s*e)}for(let e=p-1;e>=0;e--){let t=e/p,n=u*Math.cos(t*Math.PI/2),r=d*Math.sin(t*Math.PI/2)+f;for(let e=0,t=D.length;e<t;e++){let t=O(D[e],ee[e],r);re(t.x,t.y,c+n)}for(let e=0,t=w.length;e<t;e++){let t=w[e];M=j[e];for(let e=0,i=t.length;e<i;e++){let i=O(t[e],M[e],r);_?re(i.x,i.y+g[s-1].y,g[s-1].x+n):re(i.x,i.y,c+n)}}}(function(){let e=r.length/3;if(l){let e=0,t=k*e;for(let e=0;e<F;e++){let n=P[e];ie(n[2]+t,n[1]+t,n[0]+t)}e=s+p*2,t=k*e;for(let e=0;e<F;e++){let n=P[e];ie(n[0]+t,n[1]+t,n[2]+t)}}else{for(let e=0;e<F;e++){let t=P[e];ie(t[2],t[1],t[0])}for(let e=0;e<F;e++){let t=P[e];ie(t[0]+k*s,t[1]+k*s,t[2]+k*s)}}n.addGroup(e,r.length/3-e,0)})(),function(){let e=r.length/3,t=0;ne(D,t),t+=D.length;for(let e=0,n=w.length;e<n;e++){let n=w[e];ne(n,t),t+=n.length}n.addGroup(e,r.length/3-e,1)}();function ne(e,t){let n=e.length;for(;--n>=0;){let r=n,i=n-1;i<0&&(i=e.length-1);for(let e=0,n=s+p*2;e<n;e++){let n=k*e,a=k*(e+1);ae(t+r+n,t+i+n,t+i+a,t+r+a)}}}function re(e,t,n){a.push(e),a.push(t),a.push(n)}function ie(e,t,i){oe(e),oe(t),oe(i);let a=r.length/3,o=h.generateTopUV(n,r,a-3,a-2,a-1);se(o[0]),se(o[1]),se(o[2])}function ae(e,t,i,a){oe(e),oe(t),oe(a),oe(t),oe(i),oe(a);let o=r.length/3,s=h.generateSideWallUV(n,r,o-6,o-3,o-2,o-1);se(s[0]),se(s[1]),se(s[3]),se(s[1]),se(s[2]),se(s[3])}function oe(e){r.push(a[e*3+0]),r.push(a[e*3+1]),r.push(a[e*3+2])}function se(e){i.push(e.x),i.push(e.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return cd(this.parameters.shapes,this.parameters.options,e)}static fromJSON(t,n){let r=[];for(let e=0,i=t.shapes.length;e<i;e++){let i=n[t.shapes[e]];r.push(i)}let i=t.options.extrudePath;return i!==void 0&&(t.options.extrudePath=new yl[i.type]().fromJSON(i)),new e(r,t.options)}},sd={generateTopUV:function(e,t,n,r,i){let a=t[n*3],o=t[n*3+1],s=t[r*3],c=t[r*3+1],l=t[i*3],u=t[i*3+1];return[new z(a,o),new z(s,c),new z(l,u)]},generateSideWallUV:function(e,t,n,r,i,a){let o=t[n*3],s=t[n*3+1],c=t[n*3+2],l=t[r*3],u=t[r*3+1],d=t[r*3+2],f=t[i*3],p=t[i*3+1],m=t[i*3+2],h=t[a*3],g=t[a*3+1],_=t[a*3+2];return Math.abs(s-u)<Math.abs(o-l)?[new z(o,1-c),new z(l,1-d),new z(f,1-m),new z(h,1-_)]:[new z(s,1-c),new z(u,1-d),new z(p,1-m),new z(g,1-_)]}};function cd(e,t,n){if(n.shapes=[],Array.isArray(e))for(let t=0,r=e.length;t<r;t++){let r=e[t];n.shapes.push(r.uuid)}else n.shapes.push(e.uuid);return n.options=Object.assign({},t),t.extrudePath!==void 0&&(n.options.extrudePath=t.extrudePath.toJSON()),n}var ld=class e extends Tc{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,r=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1];super(r,[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1],e,t),this.type=`IcosahedronGeometry`,this.parameters={radius:e,detail:t}}static fromJSON(t){return new e(t.radius,t.detail)}},ud=class e extends So{constructor(e=[new z(0,-.5),new z(.5,0),new z(0,.5)],t=12,n=0,r=Math.PI*2){super(),this.type=`LatheGeometry`,this.parameters={points:e,segments:t,phiStart:n,phiLength:r},t=Math.floor(t),r=ln(r,0,Math.PI*2);let i=[],a=[],o=[],s=[],c=[],l=1/t,u=new B,d=new z,f=new B,p=new B,m=new B,h=0,g=0;for(let t=0;t<=e.length-1;t++)switch(t){case 0:h=e[t+1].x-e[t].x,g=e[t+1].y-e[t].y,f.x=+g,f.y=-h,f.z=g*0,m.copy(f),f.normalize(),s.push(f.x,f.y,f.z);break;case e.length-1:m.normalize(),s.push(m.x,m.y,m.z);break;default:h=e[t+1].x-e[t].x,g=e[t+1].y-e[t].y,f.x=+g,f.y=-h,f.z=g*0,p.copy(f),f.x+=m.x,f.y+=m.y,f.z+=m.z,f.normalize(),s.push(f.x,f.y,f.z),m.copy(p)}for(let i=0;i<=t;i++){let f=n+i*l*r,p=Math.sin(f),m=Math.cos(f);for(let n=0;n<=e.length-1;n++){u.x=e[n].x*p,u.y=e[n].y,u.z=e[n].x*m,a.push(u.x,u.y,u.z),d.x=i/t,d.y=n/(e.length-1),o.push(d.x,d.y);let r=s[3*n+0]*p,l=s[3*n+1],f=s[3*n+0]*m;c.push(r,l,f)}}for(let n=0;n<t;n++)for(let t=0;t<e.length-1;t++){let r=t+n*e.length,a=r,o=r+e.length,s=r+e.length+1,c=r+1;i.push(a,o,c),i.push(s,c,o)}this.setIndex(i),this.setAttribute(`position`,new so(a,3)),this.setAttribute(`uv`,new so(o,2)),this.setAttribute(`normal`,new so(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.points,t.segments,t.phiStart,t.phiLength)}},dd=class e extends Tc{constructor(e=1,t=0){super([1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2],e,t),this.type=`OctahedronGeometry`,this.parameters={radius:e,detail:t}}static fromJSON(t){return new e(t.radius,t.detail)}},fd=class e extends So{constructor(e=1,t=1,n=1,r=1){super(),this.type=`PlaneGeometry`,this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let i=e/2,a=t/2,o=Math.floor(n),s=Math.floor(r),c=o+1,l=s+1,u=e/o,d=t/s,f=[],p=[],m=[],h=[];for(let e=0;e<l;e++){let t=e*d-a;for(let n=0;n<c;n++){let r=n*u-i;p.push(r,-t,0),m.push(0,0,1),h.push(n/o),h.push(1-e/s)}}for(let e=0;e<s;e++)for(let t=0;t<o;t++){let n=t+c*e,r=t+c*(e+1),i=t+1+c*(e+1),a=t+1+c*e;f.push(n,r,a),f.push(r,i,a)}this.setIndex(f),this.setAttribute(`position`,new so(p,3)),this.setAttribute(`normal`,new so(m,3)),this.setAttribute(`uv`,new so(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.widthSegments,t.heightSegments)}},pd=class e extends So{constructor(e=.5,t=1,n=32,r=1,i=0,a=Math.PI*2){super(),this.type=`RingGeometry`,this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:r,thetaStart:i,thetaLength:a},n=Math.max(3,n),r=Math.max(1,r);let o=[],s=[],c=[],l=[],u=e,d=(t-e)/r,f=new B,p=new z;for(let e=0;e<=r;e++){for(let e=0;e<=n;e++){let r=i+e/n*a;f.x=u*Math.cos(r),f.y=u*Math.sin(r),s.push(f.x,f.y,f.z),c.push(0,0,1),p.x=(f.x/t+1)/2,p.y=(f.y/t+1)/2,l.push(p.x,p.y)}u+=d}for(let e=0;e<r;e++){let t=e*(n+1);for(let e=0;e<n;e++){let r=e+t,i=r,a=r+n+1,s=r+n+2,c=r+1;o.push(i,a,c),o.push(a,s,c)}}this.setIndex(o),this.setAttribute(`position`,new so(s,3)),this.setAttribute(`normal`,new so(c,3)),this.setAttribute(`uv`,new so(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}},md=class e extends So{constructor(e=1,t=32,n=16,r=0,i=Math.PI*2,a=0,o=Math.PI){super(),this.type=`SphereGeometry`,this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:r,phiLength:i,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let s=Math.min(a+o,Math.PI),c=0,l=[],u=new B,d=new B,f=[],p=[],m=[],h=[];for(let f=0;f<=n;f++){let g=[],_=f/n,v=a+_*o,y=e*Math.cos(v),b=Math.sqrt(e*e-y*y),x=0;f===0&&a===0?x=.5/t:f===n&&s===Math.PI&&(x=-.5/t);for(let e=0;e<=t;e++){let n=e/t,a=r+n*i;u.x=-b*Math.cos(a),u.y=y,u.z=b*Math.sin(a),p.push(u.x,u.y,u.z),d.copy(u).normalize(),m.push(d.x,d.y,d.z),h.push(n+x,1-_),g.push(c++)}l.push(g)}for(let e=0;e<n;e++)for(let r=0;r<t;r++){let t=l[e][r+1],i=l[e][r],o=l[e+1][r],c=l[e+1][r+1];(e!==0||a>0)&&f.push(t,i,c),(e!==n-1||s<Math.PI)&&f.push(i,o,c)}this.setIndex(f),this.setAttribute(`position`,new so(p,3)),this.setAttribute(`normal`,new so(m,3)),this.setAttribute(`uv`,new so(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}},hd=class e extends Tc{constructor(e=1,t=0){super([1,1,1,-1,-1,1,-1,1,-1,1,-1,-1],[2,1,0,0,3,2,1,3,0,2,3,1],e,t),this.type=`TetrahedronGeometry`,this.parameters={radius:e,detail:t}}static fromJSON(t){return new e(t.radius,t.detail)}},gd=class e extends So{constructor(e=1,t=.4,n=12,r=48,i=Math.PI*2,a=0,o=Math.PI*2){super(),this.type=`TorusGeometry`,this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:r,arc:i,thetaStart:a,thetaLength:o},n=Math.floor(n),r=Math.floor(r);let s=[],c=[],l=[],u=[],d=new B,f=new B,p=new B;for(let s=0;s<=n;s++){let m=a+s/n*o;for(let a=0;a<=r;a++){let o=a/r*i;f.x=(e+t*Math.cos(m))*Math.cos(o),f.y=(e+t*Math.cos(m))*Math.sin(o),f.z=t*Math.sin(m),c.push(f.x,f.y,f.z),d.x=e*Math.cos(o),d.y=e*Math.sin(o),p.subVectors(f,d).normalize(),l.push(p.x,p.y,p.z),u.push(a/r),u.push(s/n)}}for(let e=1;e<=n;e++)for(let t=1;t<=r;t++){let n=(r+1)*e+t-1,i=(r+1)*(e-1)+t-1,a=(r+1)*(e-1)+t,o=(r+1)*e+t;s.push(n,i,o),s.push(i,a,o)}this.setIndex(s),this.setAttribute(`position`,new so(c,3)),this.setAttribute(`normal`,new so(l,3)),this.setAttribute(`uv`,new so(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}},_d=class e extends So{constructor(e=new _l(new B(-1,-1,0),new B(-1,1,0),new B(1,1,0)),t=64,n=1,r=8,i=!1){super(),this.type=`TubeGeometry`,this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:r,closed:i};let a=e.computeFrenetFrames(t,i);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new B,s=new B,c=new z,l=new B,u=[],d=[],f=[],p=[];(function(){for(let e=0;e<t;e++)m(e);m(i===!1?t:0),function(){for(let e=0;e<=t;e++)for(let n=0;n<=r;n++)c.x=e/t,c.y=n/r,f.push(c.x,c.y)}(),h()})(),this.setIndex(p),this.setAttribute(`position`,new so(u,3)),this.setAttribute(`normal`,new so(d,3)),this.setAttribute(`uv`,new so(f,2));function m(i){l=e.getPointAt(i/t,l);let c=a.normals[i],f=a.binormals[i];for(let e=0;e<=r;e++){let t=e/r*Math.PI*2,i=Math.sin(t),a=-Math.cos(t);s.x=a*c.x+i*f.x,s.y=a*c.y+i*f.y,s.z=a*c.z+i*f.z,s.normalize(),d.push(s.x,s.y,s.z),o.x=l.x+n*s.x,o.y=l.y+n*s.y,o.z=l.z+n*s.z,u.push(o.x,o.y,o.z)}}function h(){for(let e=1;e<=t;e++)for(let t=1;t<=r;t++){let n=(r+1)*(e-1)+(t-1),i=(r+1)*e+(t-1),a=(r+1)*e+t,o=(r+1)*(e-1)+t;p.push(n,i,o),p.push(i,a,o)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this.tangents=e.tangents,this.normals=e.normals,this.binormals=e.binormals,this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(t){return new e(new yl[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};function vd(e){let t={};for(let n in e){t[n]={};for(let r in e[n]){let i=e[n][r];if(bd(i))i.isRenderTargetTexture?(Et(`UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms().`),t[n][r]=null):t[n][r]=i.clone();else if(Array.isArray(i)){if(bd(i[0])){let e=[];for(let t=0,n=i.length;t<n;t++)e[t]=i[t].clone();t[n][r]=e}else t[n][r]=i.slice()}else t[n][r]=i}}return t}function yd(e){let t={};for(let n=0;n<e.length;n++){let r=vd(e[n]);for(let e in r)t[e]=r[e]}return t}function bd(e){return e&&(e.isColor||e.isMatrix3||e.isMatrix4||e.isVector2||e.isVector3||e.isVector4||e.isTexture||e.isQuaternion)}function xd(e){let t=[];for(let n=0;n<e.length;n++)t.push(e[n].clone());return t}function Sd(e){let t=e.getRenderTarget();return t===null?e.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Cn.workingColorSpace}var Cd={clone:vd,merge:yd},wd=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Td=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Ed=class extends ts{constructor(e){super(),this.isShaderMaterial=!0,this.type=`ShaderMaterial`,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=wd,this.fragmentShader=Td,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=vd(e.uniforms),this.uniformsGroups=xd(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let n in this.uniforms){let r=this.uniforms[n].value;r&&r.isTexture?t.uniforms[n]={type:`t`,value:r.toJSON(e).uuid}:r&&r.isColor?t.uniforms[n]={type:`c`,value:r.getHex()}:r&&r.isVector2?t.uniforms[n]={type:`v2`,value:r.toArray()}:r&&r.isVector3?t.uniforms[n]={type:`v3`,value:r.toArray()}:r&&r.isVector4?t.uniforms[n]={type:`v4`,value:r.toArray()}:r&&r.isMatrix3?t.uniforms[n]={type:`m3`,value:r.toArray()}:r&&r.isMatrix4?t.uniforms[n]={type:`m4`,value:r.toArray()}:t.uniforms[n]={value:r}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let e in this.extensions)this.extensions[e]===!0&&(n[e]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let r=e.uniforms[n];switch(this.uniforms[n]={},r.type){case`t`:this.uniforms[n].value=t[r.value]||null;break;case`c`:this.uniforms[n].value=new V().setHex(r.value);break;case`v2`:this.uniforms[n].value=new z().fromArray(r.value);break;case`v3`:this.uniforms[n].value=new B().fromArray(r.value);break;case`v4`:this.uniforms[n].value=new sr().fromArray(r.value);break;case`m3`:this.uniforms[n].value=new yn().fromArray(r.value);break;case`m4`:this.uniforms[n].value=new fr().fromArray(r.value);break;default:this.uniforms[n].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let t in e.extensions)this.extensions[t]=e.extensions[t];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},ef=class extends Ed{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type=`RawShaderMaterial`}},tf=class extends ts{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type=`MeshStandardMaterial`,this.defines={STANDARD:``},this.color=new V(0xffffff),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new V(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new z(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Sr,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:``},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},nf=class extends tf{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:``,PHYSICAL:``},this.type=`MeshPhysicalMaterial`,this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new z(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new V(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new V(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new V(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get reflectivity(){return ln(2.5*(this.ior-1)/(this.ior+1),0,1)}set reflectivity(e){this.ior=(1+.4*e)/(1-.4*e)}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return en(`MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".`),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){en(`MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".`),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:``,PHYSICAL:``},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}},rf=class extends ts{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type=`MeshDepthMaterial`,this.depthPacking=ut,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},af=class extends ts{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type=`MeshDistanceMaterial`,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function of(e,t){return!e||e.constructor===t?e:typeof t.BYTES_PER_ELEMENT==`number`?new t(e):Array.prototype.slice.call(e)}function sf(e){return e!==void 0&&e.inTangents!==void 0&&e.outTangents!==void 0}var cf=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r===void 0?new t.constructor(n):r,this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],i=t[n-1];e:{t:{let a;n:{r:if(!(e<r)){for(let a=n+2;;){if(r===void 0){if(e<i)break r;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(i=r,r=t[++n],e<r)break t}a=t.length;break n}if(!(e>=i)){let o=t[1];e<o&&(n=2,i=o);for(let a=n-2;;){if(i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===a)break;if(r=i,i=t[--n-1],e>=i)break t}a=n,n=0;break n}break e}for(;n<a;){let r=n+a>>>1;e<t[r]?a=r:n=r+1}if(r=t[n],(i=t[n-1])===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,i,r)}return this.interpolate_(n,i,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,i=e*r;for(let e=0;e!==r;++e)t[e]=n[i+e];return t}interpolate_(){throw Error(`THREE.Interpolant: Call to abstract method.`)}intervalChanged_(){}},lf=class extends cf{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:ct,endingEnd:ct}}intervalChanged_(e,t,n){let r=this.parameterPositions,i=e-2,a=e+1,o=r[i],s=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case lt:i=e,o=2*t-n;break;case L:i=r.length-2,o=t+r[i]-r[i+1];break;default:i=e,o=n}if(s===void 0)switch(this.getSettings_().endingEnd){case lt:a=e,s=2*n-t;break;case L:a=1,s=n+r[1]-r[0];break;default:a=e-1,s=t}let c=(n-t)*.5,l=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(s-n),this._offsetPrev=i*l,this._offsetNext=a*l}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(n-t)/(r-t),m=p*p,h=m*p,g=-d*h+2*d*m-d*p,_=(1+d)*h+(-1.5-2*d)*m+(-.5+d)*p+1,v=(-1-f)*h+(1.5+f)*m+.5*p,y=f*h-f*m;for(let e=0;e!==o;++e)i[e]=g*a[l+e]+_*a[c+e]+v*a[s+e]+y*a[u+e];return i}},uf=class extends cf{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=(n-t)/(r-t),u=1-l;for(let e=0;e!==o;++e)i[e]=a[c+e]*u+a[s+e]*l;return i}},df=class extends cf{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},ff=class extends cf{interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this.inTangents,u=this.outTangents;if(!l||!u){let e=(n-t)/(r-t),l=1-e;for(let t=0;t!==o;++t)i[t]=a[c+t]*l+a[s+t]*e;return i}let d=o*2,f=e-1;for(let p=0;p!==o;++p){let o=a[c+p],m=a[s+p],h=f*d+p*2,g=u[h],_=u[h+1],v=e*d+p*2,y=l[v],b=l[v+1],x=hf(n,t,g,y,r);i[p]=pf(x,o,_,b,m)}return i}};function pf(e,t,n,r,i){let a=1-e;return a*a*a*t+3*a*a*e*n+3*a*e*e*r+e*e*e*i}function mf(e,t,n,r,i){let a=1-e;return 3*a*a*(n-t)+6*a*e*(r-n)+3*e*e*(i-r)}function hf(e,t,n,r,i){let a=(e-t)/(i-t);for(let o=0;o<8;o++){let o=pf(a,t,n,r,i)-e;if(Math.abs(o)<1e-10)break;let s=mf(a,t,n,r,i);if(Math.abs(s)<1e-10)break;a=Math.max(0,Math.min(1,a-o/s))}return a}var gf=class{constructor(e,t,n,r){if(e===void 0)throw Error(`THREE.KeyframeTrack: track name is undefined`);if(t===void 0||t.length===0)throw Error(`THREE.KeyframeTrack: no keyframes in track named `+e);this.name=e,this.times=of(t,this.TimeBufferType),this.values=of(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:of(e.times,Array),values:of(e.values,Array)};let t=e.getInterpolation();t!==e.DefaultInterpolation&&(n.interpolation=t),sf(e.settings)&&(n.settings={inTangents:of(e.settings.inTangents,Array),outTangents:of(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new df(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new uf(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new lf(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new ff(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case at:t=this.InterpolantFactoryMethodDiscrete;break;case ot:t=this.InterpolantFactoryMethodLinear;break;case I:t=this.InterpolantFactoryMethodSmooth;break;case st:t=this.InterpolantFactoryMethodBezier}if(t===void 0){let t=`unsupported interpolation for `+this.ValueTypeName+` keyframe track named `+this.name;if(this.createInterpolant===void 0){if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw Error(t)}return Et(`KeyframeTrack:`,t),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return at;case this.InterpolantFactoryMethodLinear:return ot;case this.InterpolantFactoryMethodSmooth:return I;case this.InterpolantFactoryMethodBezier:return st}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e;sf(this.settings)&&(_f(this.settings.inTangents,e),_f(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e;sf(this.settings)&&(vf(this.settings.inTangents,e),vf(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,r=n.length,i=0,a=r-1;for(;i!==r&&n[i]<e;)++i;for(;a!==-1&&n[a]>t;)--a;if(++a,i!==0||a!==r){i>=a&&(a=Math.max(a,1),i=a-1);let e=this.getValueSize();this.times=n.slice(i,a),this.values=this.values.slice(i*e,a*e)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(R(`KeyframeTrack: Invalid value size in track.`,this),e=!1);let n=this.times,r=this.values,i=n.length;i===0&&(R(`KeyframeTrack: Track is empty.`,this),e=!1);let a=null;for(let t=0;t!==i;t++){let r=n[t];if(typeof r==`number`&&isNaN(r)){R(`KeyframeTrack: Time is not a valid number.`,this,t,r),e=!1;break}if(a!==null&&a>r){R(`KeyframeTrack: Out of order keys.`,this,t,r,a),e=!1;break}a=r}if(r!==void 0&&bt(r))for(let t=0,n=r.length;t!==n;++t){let n=r[t];if(isNaN(n)){R(`KeyframeTrack: Value is not a valid number.`,this,t,n),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===I,i=e.length-1,a=1;for(let o=1;o<i;++o){let i=!1,s=e[o];if(s!==e[o+1]&&(o!==1||s!==e[0])){if(r)i=!0;else{let e=o*n,r=e-n,a=e+n;for(let o=0;o!==n;++o){let n=t[e+o];if(n!==t[r+o]||n!==t[a+o]){i=!0;break}}}}if(i){if(o!==a){e[a]=e[o];let r=o*n,i=a*n;for(let e=0;e!==n;++e)t[i+e]=t[r+e]}++a}}if(i>0){e[a]=e[i];for(let e=i*n,r=a*n,o=0;o!==n;++o)t[r+o]=t[e+o];++a}return a===e.length?(this.times=e,this.values=t):(this.times=e.slice(0,a),this.values=t.slice(0,a*n)),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=new this.constructor(this.name,e,t);return n.createInterpolant=this.createInterpolant,sf(this.settings)&&(n.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),n}};function _f(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]+=t}function vf(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]*=t}gf.prototype.ValueTypeName=``,gf.prototype.TimeBufferType=Float32Array,gf.prototype.ValueBufferType=Float32Array,gf.prototype.DefaultInterpolation=ot;var yf=class extends gf{constructor(e,t,n){super(e,t,n)}};yf.prototype.ValueTypeName=`bool`,yf.prototype.ValueBufferType=Array,yf.prototype.DefaultInterpolation=at,yf.prototype.InterpolantFactoryMethodLinear=void 0,yf.prototype.InterpolantFactoryMethodSmooth=void 0;var bf=class extends gf{constructor(e,t,n,r){super(e,t,n,r)}};bf.prototype.ValueTypeName=`color`;var xf=class extends gf{constructor(e,t,n,r){super(e,t,n,r)}};xf.prototype.ValueTypeName=`number`;var Sf=class extends cf{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=(n-t)/(r-t),c=e*o;for(let e=c+o;c!==e;c+=4)gn.slerpFlat(i,0,a,c-o,a,c,s);return i}},Cf=class extends gf{constructor(e,t,n,r){super(e,t,n,r)}InterpolantFactoryMethodLinear(e){return new Sf(this.times,this.values,this.getValueSize(),e)}};Cf.prototype.ValueTypeName=`quaternion`,Cf.prototype.InterpolantFactoryMethodSmooth=void 0;var wf=class extends gf{constructor(e,t,n){super(e,t,n)}};wf.prototype.ValueTypeName=`string`,wf.prototype.ValueBufferType=Array,wf.prototype.DefaultInterpolation=at,wf.prototype.InterpolantFactoryMethodLinear=void 0,wf.prototype.InterpolantFactoryMethodSmooth=void 0;var Tf=class extends gf{constructor(e,t,n,r){super(e,t,n,r)}};Tf.prototype.ValueTypeName=`vector`;var Ef=class extends mi{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type=`Light`,this.color=new V(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},ep=class extends Ef{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type=`HemisphereLight`,this.position.copy(mi.DEFAULT_UP),this.updateMatrix(),this.groundColor=new V(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},tp=new fr,np=new B,rp=new B,ip=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new z(512,512),this.mapType=l,this.map=null,this.mapPass=null,this.matrix=new fr,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new pc,this._frameExtents=new z(1,1),this._viewportCount=1,this._viewports=[new sr(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;np.setFromMatrixPosition(e.matrixWorld),t.position.copy(np),rp.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(rp),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,r){tp.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(tp,e.coordinateSystem,e.reversedDepth);let i=this._frameExtents,a=r?r.z/i.x:1,o=r?r.w/i.y:1,s=r?r.x/i.x:0,c=r?r.y/i.y:0;e.coordinateSystem===2001||e.reversedDepth?t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(tp)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},ap=new B,op=new gn,sp=new B,cp=class extends mi{constructor(){super(),this.isCamera=!0,this.type=`Camera`,this.matrixWorldInverse=new fr,this.projectionMatrix=new fr,this.projectionMatrixInverse=new fr,this.coordinateSystem=vt,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(ap,op,sp),sp.x===1&&sp.y===1&&sp.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ap,op,sp.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let r=super.updateWorldMatrix(e,t,n);return this.matrixWorld.decompose(ap,op,sp),sp.x===1&&sp.y===1&&sp.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ap,op,sp.set(1,1,1)).invert(),r}clone(){return new this.constructor().copy(this)}},lp=new B,up=new z,dp=new z,fp=class extends cp{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type=`PerspectiveCamera`,this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=sn*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(on*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return sn*2*Math.atan(Math.tan(on*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){lp.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(lp.x,lp.y).multiplyScalar(-e/lp.z),lp.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(lp.x,lp.y).multiplyScalar(-e/lp.z)}getViewSize(e,t){return this.getViewBounds(e,up,dp),t.subVectors(dp,up)}setViewOffset(e,t,n,r,i,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(on*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,i=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let e=a.fullWidth,o=a.fullHeight;i+=a.offsetX*r/e,t-=a.offsetY*n/o,r*=a.width/e,n*=a.height/o}let o=this.filmOffset;o!==0&&(i+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(i,i+r,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},pp=class extends ip{constructor(){super(new fp(90,1,.5,500)),this.isPointLightShadow=!0}},mp=class extends Ef{constructor(e,t,n=0,r=2){super(e,t),this.isPointLight=!0,this.type=`PointLight`,this.distance=n,this.decay=r,this.shadow=new pp}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},hp=class extends cp{constructor(e=-1,t=1,n=1,r=-1,i=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type=`OrthographicCamera`,this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=i,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,i,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,i=n-e,a=n+e,o=r+t,s=r-t;if(this.view!==null&&this.view.enabled){let e=(this.right-this.left)/this.view.fullWidth/this.zoom,t=(this.top-this.bottom)/this.view.fullHeight/this.zoom;i+=e*this.view.offsetX,a=i+e*this.view.width,o-=t*this.view.offsetY,s=o-t*this.view.height}this.projectionMatrix.makeOrthographic(i,a,o,s,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},gp=class extends ip{constructor(){super(new hp(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},_p=class extends Ef{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type=`DirectionalLight`,this.position.copy(mi.DEFAULT_UP),this.updateMatrix(),this.target=new mi,this.shadow=new gp}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}},vp=class extends So{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type=`InstancedBufferGeometry`,this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}},yp=-90,bp=1,xp=class extends mi{constructor(e,t,n){super(),this.type=`CubeCamera`,this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new fp(yp,bp,e,t);r.layers=this.layers,this.add(r);let i=new fp(yp,bp,e,t);i.layers=this.layers,this.add(i);let a=new fp(yp,bp,e,t);a.layers=this.layers,this.add(a);let o=new fp(yp,bp,e,t);o.layers=this.layers,this.add(o);let s=new fp(yp,bp,e,t);s.layers=this.layers,this.add(s);let c=new fp(yp,bp,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,i,a,o,s]=t;for(let e of t)this.remove(e);if(e===2e3)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),i.up.set(0,0,-1),i.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),s.up.set(0,1,0),s.lookAt(0,0,-1);else if(e===2001)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),i.up.set(0,0,1),i.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),s.up.set(0,-1,0),s.lookAt(0,0,-1);else throw Error(`THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: `+e);for(let e of t)this.add(e),e.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[i,a,o,s,c,l]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let m=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let h=!1;h=e.isWebGLRenderer===!0?e.state.buffers.depth.getReversed():e.reversedDepthBuffer,e.setRenderTarget(n,0,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,i),e.setRenderTarget(n,1,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(n,4,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=m,e.setRenderTarget(n,5,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(u,d,f),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},Sp=class extends fp{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}},Cp=RegExp(`[\\[\\]\\.:\\/]`,`g`),wp=`[^\\[\\]\\.:\\/]`,Tp=`((?:WC+[\\/:])*)`.replace(`WC`,wp),Ep=`(?:\\.(WC+)(?:\\[(.+)\\])?)?`.replace(`WC`,wp),em=`\\.(WC+)(?:\\[(.+)\\])?`.replace(`WC`,wp),tm=RegExp(`^`+Tp+`([^\\[\\]:\\/]+)?`+Ep+em+`$`),nm=[`material`,`materials`,`bones`,`map`],rm=[`__proto__`,`constructor`,`prototype`],im=class{constructor(e,t,n){let r=n||am.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,i=n.length;r!==i;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},am=class e{constructor(t,n,r){this.path=n,this.parsedPath=r||e.parseTrackName(n),this.node=e.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,n,r){return t&&t.isAnimationObjectGroup?new e.Composite(t,n,r):new e(t,n,r)}static sanitizeNodeName(e){return e.replace(/\s/g,`_`).replace(Cp,``)}static parseTrackName(e){let t=tm.exec(e);if(t===null)throw Error(`THREE.PropertyBinding: Cannot parse trackName: `+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(`.`);if(r!==void 0&&r!==-1){let e=n.nodeName.substring(r+1);nm.indexOf(e)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=e)}if(n.propertyName===null||n.propertyName.length===0)throw Error(`THREE.PropertyBinding: can not parse propertyName from trackName: `+e);return n}static findNode(e,t){if(t===void 0||t===``||t===`.`||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(e){for(let r=0;r<e.length;r++){let i=e[r];if(i.name===t||i.uuid===t)return i;let a=n(i.children);if(a)return a}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let t=this.node,n=this.parsedPath,r=n.objectName,i=n.propertyName,a=n.propertyIndex;if(t||(t=e.findNode(this.rootNode,n.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Et(`PropertyBinding: No target node found for track: `+this.path+`.`);return}if(rm.includes(r)||rm.includes(n.objectIndex)||rm.includes(i)||rm.includes(a)){R(`PropertyBinding: Can not bind to unsafe property for track: `+this.path+`.`);return}if(r){let e=n.objectIndex;switch(r){case`materials`:if(!t.material){R(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.materials){R(`PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.`,this);return}t=t.material.materials;break;case`bones`:if(!t.skeleton){R(`PropertyBinding: Can not bind to bones as node does not have a skeleton.`,this);return}t=t.skeleton.bones;for(let n=0;n<t.length;n++)if(t[n].name===e){e=n;break}break;case`map`:if(`map`in t){t=t.map;break}if(!t.material){R(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.map){R(`PropertyBinding: Can not bind to material.map as node.material does not have a map.`,this);return}t=t.material.map;break;default:if(t[r]===void 0){R(`PropertyBinding: Can not bind to objectName of node undefined.`,this);return}t=t[r]}if(e!==void 0){if(t[e]===void 0){R(`PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.`,this,t);return}t=t[e]}}let o=t[i];if(o===void 0){R(`PropertyBinding: Trying to update property for track: `+n.nodeName+`.`+i+` but it wasn't found.`,t);return}let s=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?s=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(s=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(a!==void 0){if(i===`morphTargetInfluences`){if(!t.geometry){R(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.`,this);return}if(!t.geometry.morphAttributes){R(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.`,this);return}t.morphTargetDictionary[a]!==void 0&&(a=t.morphTargetDictionary[a])}if(o[a]===void 0){R(`PropertyBinding: Trying to update property index for track: `+this.path+` but it wasn't found.`,t);return}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=a}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][s]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};am.Composite=im,am.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},am.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},am.prototype.GetterByBindingType=[am.prototype._getValue_direct,am.prototype._getValue_array,am.prototype._getValue_arrayElement,am.prototype._getValue_toArray],am.prototype.SetterByBindingTypeAndVersioning=[[am.prototype._setValue_direct,am.prototype._setValue_direct_setNeedsUpdate,am.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[am.prototype._setValue_array,am.prototype._setValue_array_setNeedsUpdate,am.prototype._setValue_array_setMatrixWorldNeedsUpdate],[am.prototype._setValue_arrayElement,am.prototype._setValue_arrayElement_setNeedsUpdate,am.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[am.prototype._setValue_fromArray,am.prototype._setValue_fromArray_setNeedsUpdate,am.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var om=new fr,sm=class{constructor(e,t,n=0,r=1/0){this.ray=new os(e,t),this.near=n,this.far=r,this.camera=null,this.layers=new Cr,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):R(`Raycaster: Unsupported camera type: `+t.type)}setFromXRController(e){return om.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(om),this}intersectObject(e,t=!0,n=[]){return lm(e,this,n,t),n.sort(cm),n}intersectObjects(e,t=!0,n=[]){for(let r=0,i=e.length;r<i;r++)lm(e[r],this,n,t);return n.sort(cm),n}};function cm(e,t){return e.distance-t.distance}function lm(e,t,n,r){let i=!0;if(e.layers.test(t.layers)&&e.raycast(t,n)===!1&&(i=!1),i===!0&&r===!0){let r=e.children;for(let e=0,i=r.length;e<i;e++)lm(r[e],t,n,!0)}}(class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,r){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,r)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,r){let i=this.elements;return i[0]=e,i[2]=t,i[1]=n,i[3]=r,this}});function um(e,t,n,r){let i=dm(r);switch(n){case S:return e*t;case D:case O:return e*t/i.components*i.byteLength;case k:case A:return e*t*2/i.components*i.byteLength;case C:return e*t*3/i.components*i.byteLength;case w:case ee:return e*t*4/i.components*i.byteLength;case j:case M:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case N:case P:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case te:case re:return Math.max(e,16)*Math.max(t,8)/4;case F:case ne:return Math.max(e,8)*Math.max(t,8)/2;case ie:case ae:case se:case ce:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case oe:case le:case ue:case de:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case fe:return Math.floor((e+4)/5)*Math.floor((t+3)/4)*16;case pe:return Math.floor((e+4)/5)*Math.floor((t+4)/5)*16;case me:return Math.floor((e+5)/6)*Math.floor((t+4)/5)*16;case he:return Math.floor((e+5)/6)*Math.floor((t+5)/6)*16;case ge:return Math.floor((e+7)/8)*Math.floor((t+4)/5)*16;case _e:return Math.floor((e+7)/8)*Math.floor((t+5)/6)*16;case ve:return Math.floor((e+7)/8)*Math.floor((t+7)/8)*16;case ye:return Math.floor((e+9)/10)*Math.floor((t+4)/5)*16;case be:return Math.floor((e+9)/10)*Math.floor((t+5)/6)*16;case xe:return Math.floor((e+9)/10)*Math.floor((t+7)/8)*16;case Se:return Math.floor((e+9)/10)*Math.floor((t+9)/10)*16;case Ce:return Math.floor((e+11)/12)*Math.floor((t+9)/10)*16;case we:return Math.floor((e+11)/12)*Math.floor((t+11)/12)*16;case Te:case Ee:case et:return Math.ceil(e/4)*Math.ceil(t/4)*16;case tt:case nt:return Math.ceil(e/4)*Math.ceil(t/4)*8;case rt:case it:return Math.ceil(e/4)*Math.ceil(t/4)*16}throw Error(`Unable to determine texture byte length for ${n} format.`)}function dm(e){switch(e){case l:case u:return{byteLength:1,components:1};case f:case d:case g:return{byteLength:2,components:1};case _:case v:return{byteLength:2,components:4};case m:case p:case h:return{byteLength:4,components:1};case b:case x:return{byteLength:4,components:3}}throw Error(`THREE.TextureUtils: Unknown texture type ${e}.`)}typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`register`,{detail:{revision:`188`}})),typeof window<`u`&&(window.__THREE__?Et(`WARNING: Multiple instances of Three.js being imported.`):window.__THREE__=`188`);function fm(){let e=null,t=!1,n=null,r=null;function i(t,a){r=e.requestAnimationFrame(i),n(t,a)}return{start:function(){t!==!0&&n!==null&&e!==null&&(r=e.requestAnimationFrame(i),t=!0)},stop:function(){e!==null&&e.cancelAnimationFrame(r),t=!1},setAnimationLoop:function(e){n=e},setContext:function(t){e=t}}}function pm(e){let t=new WeakMap;function n(t,n){let r=t.array,i=t.usage,a=r.byteLength,o=e.createBuffer(),s;if(e.bindBuffer(n,o),e.bufferData(n,r,i),t.onUploadCallback(),r instanceof Float32Array)s=e.FLOAT;else if(typeof Float16Array<`u`&&r instanceof Float16Array)s=e.HALF_FLOAT;else if(r instanceof Uint16Array)s=e.UNSIGNED_SHORT;else if(r instanceof Int16Array)s=e.SHORT;else if(r instanceof Uint32Array)s=e.UNSIGNED_INT;else if(r instanceof Int32Array)s=e.INT;else if(r instanceof Int8Array)s=e.BYTE;else if(r instanceof Uint8Array)s=e.UNSIGNED_BYTE;else if(r instanceof Uint8ClampedArray)s=e.UNSIGNED_BYTE;else throw Error(`THREE.WebGLAttributes: Unsupported buffer data format: `+r);return{buffer:o,type:s,bytesPerElement:r.BYTES_PER_ELEMENT,version:t.version,size:a}}function r(t,n,r){let a=n.array,o=n.updateRanges;if(e.bindBuffer(r,t),o.length===0)e.bufferSubData(r,0,a);else{o.sort(i);let t=0;for(let e=1;e<o.length;e++){let n=o[t],r=o[e];r.start<=n.start+n.count+1?n.count=Math.max(n.count,r.start+r.count-n.start):(++t,o[t]=r)}o.length=t+1;for(let t=0,n=o.length;t<n;t++){let n=o[t];e.bufferSubData(r,n.start*a.BYTES_PER_ELEMENT,a,n.start,n.count)}n.clearUpdateRanges()}n.onUploadCallback()}function i(e,t){return e.start-t.start}return{get:function(e){return e.isInterleavedBufferAttribute&&(e=e.data),t.get(e)},remove:function(n){n.isInterleavedBufferAttribute&&(n=n.data);let r=t.get(n);r&&(e.deleteBuffer(r.buffer),t.delete(n))},update:function(e,i){if(e.isInterleavedBufferAttribute&&(e=e.data),e.isGLBufferAttribute){let n=t.get(e);(!n||n.version<e.version)&&t.set(e,{buffer:e.buffer,type:e.type,bytesPerElement:e.elementSize,version:e.version});return}let a=t.get(e);if(a===void 0)t.set(e,n(e,i));else if(a.version<e.version){if(a.size!==e.array.byteLength)throw Error(`THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.`);r(a.buffer,e,i),a.version=e.version}}}}var mm={alphahash_fragment:`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,alphahash_pars_fragment:`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,alphamap_fragment:`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,alphamap_pars_fragment:`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,alphatest_fragment:`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,alphatest_pars_fragment:`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,aomap_fragment:`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	#if defined( STANDARD )
		reflectedLight.indirectDiffuse *= computeMultiBounceOcclusion( ambientOcclusion, material.diffuseContribution );
	#else
		reflectedLight.indirectDiffuse *= ambientOcclusion;
	#endif
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= computeSpecularOcclusion( saturate( dot( geometryClearcoatNormal, geometryViewDir ) ), ambientOcclusion, material.clearcoatRoughness );
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		float specularOcclusion = computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
		reflectedLight.indirectSpecular *= computeMultiBounceOcclusion( specularOcclusion, material.specularColorBlended );
	#endif
#endif`,aomap_pars_fragment:`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,batching_pars_vertex:`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,batching_vertex:`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,begin_vertex:`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,beginnormal_vertex:`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,bsdfs:`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,iridescence_fragment:`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,bumpmap_pars_fragment:`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,clipping_planes_fragment:`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,clipping_planes_pars_fragment:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,clipping_planes_pars_vertex:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,clipping_planes_vertex:`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,color_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,color_pars_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,color_pars_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,color_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,common:`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,defaultnormal_vertex:`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
#endif`,displacementmap_pars_vertex:`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,displacementmap_vertex:`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,emissivemap_fragment:`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,emissivemap_pars_fragment:`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,colorspace_fragment:`gl_FragColor = linearToOutputTexel( gl_FragColor );`,colorspace_pars_fragment:`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,envmap_fragment:`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,envmap_common_pars_fragment:`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,envmap_pars_fragment:`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,envmap_pars_vertex:`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,envmap_physical_pars_fragment:`#ifdef USE_ANISOTROPY
	vec3 getAnisotropyBentNormal( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
		vec3 bentNormal = cross( bitangent, viewDir );
		bentNormal = normalize( cross( bentNormal, bitangent ) );
		return normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
	}
#endif
#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				return getIBLRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					return getIBLRetroRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,envmap_vertex:`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,fog_vertex:`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,fog_pars_vertex:`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,fog_fragment:`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,fog_pars_fragment:`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,gradientmap_pars_fragment:`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( textureLod( gradientMap, coord, 0.0 ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,lightmap_pars_fragment:`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,lights_lambert_fragment:`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,lights_lambert_pars_fragment:`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,lights_pars_begin:`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
	vec3 getHemisphereLightRadiance( const in HemisphereLight hemiLight, const in vec3 radianceVec, const in float roughness ) {
		float alpha = pow2( roughness );
		float t = 2.0 * alpha / ( 1.0 + alpha );
		float dotRL = dot( radianceVec, hemiLight.direction );
		float pixelHalfWidth = 0.5 * length( vec2( dFdx( dotRL ), dFdy( dotRL ) ) );
		float lobeWidth2 = pow2( t ) * ( 1.0 - pow2( dotRL ) );
		float upper = sqrt( pow2( dotRL + pixelHalfWidth ) + lobeWidth2 );
		float lower = sqrt( pow2( dotRL - pixelHalfWidth ) + lobeWidth2 );
		float hemiSpecularWeight = saturate( dotRL / max( upper + lower, 2e-4 ) + 0.5 );
		return mix( hemiLight.groundColor, hemiLight.skyColor, hemiSpecularWeight ) * RECIPROCAL_PI;
	}
#endif
vec3 getIndirectLightRadiance( const in vec3 lookupVec, const in vec3 lookupNormal, const in float roughness ) {
	vec3 radiance = getAmbientLightIrradiance( ambientLightColor ) * RECIPROCAL_PI;
	#if ( NUM_HEMI_LIGHTS > 0 )
		vec3 radianceVec = normalize( mix( lookupVec, lookupNormal, pow4( roughness ) ) );
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			radiance += getHemisphereLightRadiance( hemisphereLights[ i ], radianceVec, roughness );
		}
		#pragma unroll_loop_end
	#endif
	return radiance;
}
#include <lightprobes_pars_fragment>`,lights_toon_fragment:`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,lights_toon_pars_fragment:`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,lights_phong_fragment:`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,lights_phong_pars_fragment:`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,lights_physical_fragment:`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,lights_physical_pars_fragment:`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		return 0.5 / max( gv + gl, EPSILON );
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = max( material.clearcoatRoughness, 0.045 );
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = textureLod( dfgLUT, vec2( roughness, dotNV ), 0.0 ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = textureLod( ltc_1, uv, 0.0 );
		vec4 t2 = textureLod( ltc_2, uv, 0.0 );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = textureLod( ltc_1, uvClearcoat, 0.0 );
			vec4 t2Clearcoat = textureLod( ltc_2, uvClearcoat, 0.0 );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
 
 		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 indirectSpecular = radiance * ( singleScattering + multiScattering );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}
vec3 computeMultiBounceOcclusion( const in float visibility, const in vec3 albedo ) {
	vec3 a = 2.0404 * albedo - 0.3324;
	vec3 b = - 4.7951 * albedo + 0.6417;
	vec3 c = 2.7552 * albedo + 0.6903;
	return max( vec3( visibility ), ( ( visibility * a + b ) * visibility + c ) * visibility );
}`,lights_fragment_begin:`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = textureLod( dfgLUT, vec2( material.roughness, dotNVms ), 0.0 ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal ) * probesIntensity[ i ];
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 radianceNormal = getAnisotropyBentNormal( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 radianceNormal = geometryNormal;
	#endif
	vec3 radiance = getIndirectLightRadiance( reflect( - geometryViewDir, radianceNormal ), radianceNormal, material.roughness );
	#ifdef USE_RETROREFLECTION
		radiance = mix( radiance, getIndirectLightRadiance( geometryViewDir, radianceNormal, material.roughness ), saturate( material.retroreflectivity ) );
	#endif
	vec3 clearcoatRadiance = vec3( 0.0 );
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIndirectLightRadiance( reflect( - geometryViewDir, geometryClearcoatNormal ), geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,lights_fragment_maps:`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			irradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,lights_fragment_end:`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,lightprobes_pars_fragment:`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
uniform float probesIntensity[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5 * step( 1.5, probesResolution );
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ), 0.0 );
	vec4 s1 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s2 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s3 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s4 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s5 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s6 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,logdepthbuf_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,logdepthbuf_pars_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_pars_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,map_fragment:`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,map_pars_fragment:`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,map_particle_fragment:`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,map_particle_pars_fragment:`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,metalnessmap_fragment:`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,metalnessmap_pars_fragment:`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,morphinstance_vertex:`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,morphcolor_vertex:`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,morphnormal_vertex:`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,morphtarget_pars_vertex:`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,morphtarget_vertex:`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,normal_fragment_begin:`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#ifdef DOUBLE_SIDED
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,normal_fragment_maps:`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,normal_pars_fragment:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_pars_vertex:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_vertex:`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,normalmap_pars_fragment:`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,clearcoat_normal_fragment_begin:`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,clearcoat_normal_fragment_maps:`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,clearcoat_pars_fragment:`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,iridescence_pars_fragment:`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,opaque_fragment:`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,packing:`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,premultiplied_alpha_fragment:`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,project_vertex:`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,dithering_fragment:`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,dithering_pars_fragment:`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,roughnessmap_fragment:`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,roughnessmap_pars_fragment:`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,shadowmap_pars_fragment:`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = textureLod( shadowMap, shadowCoord.xy, 0.0 ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = textureLod( shadowMap, shadowCoord.xy, 0.0 ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureLod( shadowMap, bd3D, 0.0 ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,shadowmap_pars_vertex:`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,shadowmap_vertex:`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,shadowmask_pars_fragment:`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,skinbase_vertex:`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,skinning_pars_vertex:`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,skinning_vertex:`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,skinnormal_vertex:`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,specularmap_fragment:`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,specularmap_pars_fragment:`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,tonemapping_fragment:`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,tonemapping_pars_fragment:`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,transmission_fragment:`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,transmission_pars_fragment:`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,uv_pars_fragment:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,uv_pars_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,uv_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,worldpos_vertex:`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,background_vert:`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,background_frag:`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,backgroundCube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,backgroundCube_frag:`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
#ifndef ENVMAP_TYPE_PMREM
vec3 cubeDirection( int axis, float side, vec2 uv ) {
	vec3 d = vec3( 2.0 * uv - 1.0, side );
	return axis == 0 ? d.zxy : axis == 1 ? d.yzx : d;
}
vec4 sampleBlurred( vec3 direction ) {
	vec3 a = abs( direction );
	int axis = a.x > a.z && a.x > a.y ? 0 : a.z > a.y ? 2 : 1;
	vec3 d = direction / max( max( a.x, a.y ), a.z );
	float side = d[ axis ];
	vec2 uv = 0.5 * ( axis == 0 ? d.yz : axis == 1 ? d.zx : d.xy ) + 0.5;
	float size = float( textureSize( envMap, 0 ).x );
	vec2 p = uv * size - 0.5;
	vec2 i = floor( p );
	vec2 f = p - i;
	vec2 s1 = ( 1.0 + f * ( 3.0 + f * ( 3.0 - 2.0 * f ) ) ) / 6.0;
	vec2 s0 = 1.0 - s1;
	vec2 q = 1.0 - f;
	vec2 t0 = ( i + 0.5 - q * q * q / ( 6.0 * s0 ) ) / size;
	vec2 t1 = ( i + 1.5 + f * f * f / ( 6.0 * s1 ) ) / size;
	return mix(
		mix( textureCube( envMap, cubeDirection( axis, side, t0 ) ), textureCube( envMap, cubeDirection( axis, side, vec2( t1.x, t0.y ) ) ), s1.x ),
		mix( textureCube( envMap, cubeDirection( axis, side, vec2( t0.x, t1.y ) ) ), textureCube( envMap, cubeDirection( axis, side, t1 ) ), s1.x ),
		s1.y
	);
}
#endif
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec3 direction = backgroundRotation * vWorldDirection;
		vec4 texColor;
		if ( backgroundBlurriness > 0.0 ) {
			texColor = sampleBlurred( direction );
		} else {
			texColor = textureCube( envMap, direction );
		}
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,cube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,cube_frag:`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,depth_vert:`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,depth_frag:`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,distance_vert:`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,distance_frag:`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,equirect_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,equirect_frag:`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,linedashed_vert:`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,linedashed_frag:`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,meshbasic_vert:`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,meshbasic_frag:`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshlambert_vert:`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshlambert_frag:`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshmatcap_vert:`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,meshmatcap_frag:`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshnormal_vert:`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,meshnormal_frag:`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,meshphong_vert:`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshphong_frag:`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshphysical_vert:`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,meshphysical_frag:`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
 	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshtoon_vert:`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshtoon_frag:`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,points_vert:`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,points_frag:`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,shadow_vert:`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,shadow_frag:`uniform vec3 color;
uniform float opacity;
#include <common>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,sprite_vert:`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,sprite_frag:`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`},hm=class extends lr{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new gc(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},r=new xc(5,5,5),i=new Ed({name:`CubemapFromEquirect`,uniforms:vd(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:1,blending:0});i.uniforms.tEquirect.value=t;let a=new H(r,i),s=t.minFilter;return t.minFilter===1008&&(t.minFilter=o),new xp(1,10,this).update(e,a),t.minFilter=s,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let i=e.getRenderTarget();for(let i=0;i<6;i++)e.setRenderTarget(this,i),e.clear(t,n,r);e.setRenderTarget(i)}},gm=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new xp(1,10,null),this._boxMesh=new H(new xc(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===301||e.mapping===302?(this._cubemapMaterial===null&&(this._cubemapMaterial=bm(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=ym(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let r=this._boxMesh,i=this._cubeCamera;r.material=n,i.renderTarget=e,i.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),i.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=bm(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=ym(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function _m(e,t,n){return new hm(e,{minFilter:c,generateMipmaps:t,type:g,colorSpace:ft,depthBuffer:n})}function vm(e,t,n){return new Ed({name:e,uniforms:t,vertexShader:mm.cube_vert,fragmentShader:n,side:1,blending:0,depthTest:!1,depthWrite:!1})}function ym(e){return vm(e+`EquirectangularToCubemap`,{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function bm(e){return vm(e+`CubemapToCubemap`,{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var xm=256,Sm=256,Cm=512,wm=class{constructor(e){this._cubeMapGenerator=new gm(e,`BackgroundBlur`),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let r=t*9-1,i=(r<0?Math.max(r+1,0):2**r)/64,a=Math.min(Math.max(fn(6/i),16),xm),s=Math.min(2*a,Sm),c=2/s,l=2/a,u=Math.max(Math.sqrt(Math.max(i*i-l*l/3-c*c/6,0)),.25*l);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=_m(a,!1,!1),n.texture.minFilter=o);let d=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=Tm());let f=this._blurMaterial.uniforms;return f.envMap.value=d.texture,f.falloff.value=-.5/(u*u),f.level.value=Math.log2(d.width/s),f.sourceSize.value=s,f.radius.value=a>16?Math.ceil(4*u/c):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,n=e.mapping===301||e.mapping===302?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(fn(n),Sm),Cm);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=_m(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};function Tm(){return vm(`BackgroundBlur`,{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

		#include <common>

		uniform samplerCube envMap;
		uniform float falloff;
		uniform float level;
		uniform int sourceSize;
		uniform int radius;

		varying vec3 vWorldDirection;

		// The texels of a cube map get smaller towards the edges of a face.
		// Taps read a coarser level there, so that they do not skip texels.
		vec3 sampleSource( vec3 tap ) {

			vec3 a = abs( tap );

			float m = max( a.x, max( a.y, a.z ) );

			return textureLod( envMap, tap, m < 1.0 ? level - 2.0 * log2( m ) : level ).rgb;

		}

		void main() {

			vec3 direction = normalize( vWorldDirection );
			float spacing = 2.0 / float( sourceSize );
			vec3 color = vec3( 0.0 );
			float weightSum = 0.0;

			if ( radius > 0 ) {

				vec3 up = abs( direction.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
				vec3 tangent = normalize( cross( up, direction ) );
				vec3 bitangent = cross( direction, tangent );

				// Weight tangent-plane taps by angular Gaussian and solid angle.
				// Uniform bounds prevent loop unrolling.
				int radius2 = radius * radius;

				for ( int i = - radius; i <= radius; i ++ ) {

					int jMax = int( sqrt( float( radius2 - i * i ) + 0.5 ) );
					float ox = float( i ) * spacing;
					vec3 row = direction + ox * tangent;

					for ( int j = 0; j <= jMax; j ++ ) {

						float oy = float( j ) * spacing;
						float r2 = ox * ox + oy * oy;
						float theta = atan( sqrt( r2 ) );
						float invR = inversesqrt( 1.0 + r2 );
						float weight = exp( falloff * theta * theta ) * invR * invR * invR;
						vec3 dy = oy * bitangent;

						color += weight * sampleSource( row + dy );
						weightSum += weight;

						// Mirrored taps share Gaussian and solid angle weights.
						if ( j > 0 ) {

							color += weight * sampleSource( row - dy );
							weightSum += weight;

						}

					}

				}

			} else {

				// Wide blurs pair every texel of the source with its antipode.
				for ( int axis = 0; axis < 3; axis ++ ) {

					for ( int y = 0; y < sourceSize; y ++ ) {

						for ( int x = 0; x < sourceSize; x ++ ) {

							vec2 st = ( vec2( float( x ), float( y ) ) + 0.5 ) * spacing - 1.0;

							vec3 d = axis == 0 ? vec3( 1.0, st ) : axis == 1 ? vec3( st.x, 1.0, st.y ) : vec3( st, 1.0 );
							float r2 = dot( d, d );
							float solidAngle = inversesqrt( r2 * r2 * r2 );
							float theta = acos( clamp( dot( direction, d * inversesqrt( r2 ) ), - 1.0, 1.0 ) );
							float weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, d, level ).rgb;
							weightSum += weight;

							theta = PI - theta;
							weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, - d, level ).rgb;
							weightSum += weight;

						}

					}

				}

			}

			gl_FragColor = vec4( color / weightSum, 1.0 );

		}
	`)}var U={common:{diffuse:{value:new V(0xffffff)},opacity:{value:1},map:{value:null},mapTransform:{value:new yn},alphaMap:{value:null},alphaMapTransform:{value:new yn},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new yn}},envmap:{envMap:{value:null},envMapRotation:{value:new yn},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new yn}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new yn}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new yn},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new yn},normalScale:{value:new z(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new yn},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new yn}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new yn}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new yn}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new V(0xffffff)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new V(0xffffff)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new yn},alphaTest:{value:0},uvTransform:{value:new yn}},sprite:{diffuse:{value:new V(0xffffff)},opacity:{value:1},center:{value:new z(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new yn},alphaMap:{value:null},alphaMapTransform:{value:new yn},alphaTest:{value:0}}},Em={basic:{uniforms:yd([U.common,U.specularmap,U.envmap,U.aomap,U.lightmap,U.fog]),vertexShader:mm.meshbasic_vert,fragmentShader:mm.meshbasic_frag},lambert:{uniforms:yd([U.common,U.specularmap,U.envmap,U.aomap,U.lightmap,U.emissivemap,U.bumpmap,U.normalmap,U.displacementmap,U.fog,U.lights,{emissive:{value:new V(0)},envMapIntensity:{value:1}}]),vertexShader:mm.meshlambert_vert,fragmentShader:mm.meshlambert_frag},phong:{uniforms:yd([U.common,U.specularmap,U.envmap,U.aomap,U.lightmap,U.emissivemap,U.bumpmap,U.normalmap,U.displacementmap,U.fog,U.lights,{emissive:{value:new V(0)},specular:{value:new V(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:mm.meshphong_vert,fragmentShader:mm.meshphong_frag},standard:{uniforms:yd([U.common,U.envmap,U.aomap,U.lightmap,U.emissivemap,U.bumpmap,U.normalmap,U.displacementmap,U.roughnessmap,U.metalnessmap,U.fog,U.lights,{emissive:{value:new V(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:mm.meshphysical_vert,fragmentShader:mm.meshphysical_frag},toon:{uniforms:yd([U.common,U.aomap,U.lightmap,U.emissivemap,U.bumpmap,U.normalmap,U.displacementmap,U.gradientmap,U.fog,U.lights,{emissive:{value:new V(0)}}]),vertexShader:mm.meshtoon_vert,fragmentShader:mm.meshtoon_frag},matcap:{uniforms:yd([U.common,U.bumpmap,U.normalmap,U.displacementmap,U.fog,{matcap:{value:null}}]),vertexShader:mm.meshmatcap_vert,fragmentShader:mm.meshmatcap_frag},points:{uniforms:yd([U.points,U.fog]),vertexShader:mm.points_vert,fragmentShader:mm.points_frag},dashed:{uniforms:yd([U.common,U.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:mm.linedashed_vert,fragmentShader:mm.linedashed_frag},depth:{uniforms:yd([U.common,U.displacementmap]),vertexShader:mm.depth_vert,fragmentShader:mm.depth_frag},normal:{uniforms:yd([U.common,U.bumpmap,U.normalmap,U.displacementmap,{opacity:{value:1}}]),vertexShader:mm.meshnormal_vert,fragmentShader:mm.meshnormal_frag},sprite:{uniforms:yd([U.sprite,U.fog]),vertexShader:mm.sprite_vert,fragmentShader:mm.sprite_frag},background:{uniforms:{uvTransform:{value:new yn},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:mm.background_vert,fragmentShader:mm.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new yn}},vertexShader:mm.backgroundCube_vert,fragmentShader:mm.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:mm.cube_vert,fragmentShader:mm.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:mm.equirect_vert,fragmentShader:mm.equirect_frag},distance:{uniforms:yd([U.common,U.displacementmap,{referencePosition:{value:new B},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:mm.distance_vert,fragmentShader:mm.distance_frag},shadow:{uniforms:yd([U.lights,U.fog,{color:{value:new V(0)},opacity:{value:1}}]),vertexShader:mm.shadow_vert,fragmentShader:mm.shadow_frag}};Em.physical={uniforms:yd([Em.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new yn},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new yn},clearcoatNormalScale:{value:new z(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new yn},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new yn},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new yn},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new yn},sheen:{value:0},sheenColor:{value:new V(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new yn},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new yn},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new yn},transmissionSamplerSize:{value:new z},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new yn},attenuationDistance:{value:0},attenuationColor:{value:new V(0)},specularColor:{value:new V(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new yn},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new yn},anisotropyVector:{value:new z},anisotropyMap:{value:null},anisotropyMapTransform:{value:new yn}}]),vertexShader:mm.meshphysical_vert,fragmentShader:mm.meshphysical_frag};var eh={r:0,b:0,g:0},th=new fr,nh=new yn;nh.set(-1,0,0,0,1,0,0,0,1);function rh(e,t,n,r,i,a){let o=new V(0),s=i===!0?0:1,c,l,u=null,d=0,f=null,p=new WeakMap,m=null;function h(e){let n=e.isScene===!0?e.background:null;if(n&&n.isTexture){let r=n.mapping;n=(r===301||r===302||r===303||r===304)&&e.backgroundBlurriness>0&&n.isPMREMTexture===!1?g(e):t.get(n)}return n}function g(t){let n=t.background,r=p.get(t);r===void 0&&(r={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){r.texture.removeEventListener(`dispose`,r.onTextureDispose),r.texture=null,r.renderTarget.dispose(),r.renderTarget=null}},p.set(t,r));let i=t.backgroundBlurriness;if(r.texture!==n||r.version!==n.pmremVersion||r.blurriness!==i){let t=n.image;if(!(t&&(n.isCubeTexture===!0?t.length===6&&t.includes(void 0)===!1:t.height>0)))return null;m===null&&(m=new wm(e)),r.renderTarget=m.fromTexture(n,i,r.renderTarget),r.texture!==n&&(r.texture!==null&&r.texture.removeEventListener(`dispose`,r.onTextureDispose),n.addEventListener(`dispose`,r.onTextureDispose),r.texture=n),r.version=n.pmremVersion,r.blurriness=i}return r.renderTarget.texture}function _(t,r){t.getRGB(eh,Sd(e)),n.buffers.color.setClear(eh.r,eh.g,eh.b,r,a)}return{getClearColor:function(){return o},setClearColor:function(e,t=1){o.set(e),s=t,_(o,s)},getClearAlpha:function(){return s},setClearAlpha:function(e){s=e,_(o,s)},render:function(t){let r=!1,i=h(t);i===null?_(o,s):i&&i.isColor&&(_(i,1),r=!0);let c=e.xr.getEnvironmentBlendMode();c===`additive`?n.buffers.color.setClear(0,0,0,1,a):c===`alpha-blend`&&n.buffers.color.setClear(0,0,0,0,a),(e.autoClear||r)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))},addToRenderList:function(t,n){let i=h(n);i&&i.isCubeTexture?(l===void 0&&(l=new H(new xc(1,1,1),new Ed({name:`BackgroundCubeMaterial`,uniforms:vd(Em.backgroundCube.uniforms),vertexShader:Em.backgroundCube.vertexShader,fragmentShader:Em.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute(`normal`),l.geometry.deleteAttribute(`uv`),l.onBeforeRender=function(e,t,n){this.matrixWorld.copyPosition(n.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(l)),l.material.uniforms.envMap.value=i,l.material.uniforms.backgroundBlurriness.value=n.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(th.makeRotationFromEuler(n.backgroundRotation)).transpose(),i.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(nh),l.material.toneMapped=Cn.getTransfer(i.colorSpace)!==mt,(u!==i||d!==i.version||f!==e.toneMapping)&&(l.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),l.layers.enableAll(),t.unshift(l,l.geometry,l.material,0,0,null)):i&&i.isTexture&&(c===void 0&&(c=new H(new fd(2,2),new Ed({name:`BackgroundMaterial`,uniforms:vd(Em.background.uniforms),vertexShader:Em.background.vertexShader,fragmentShader:Em.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute(`normal`),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=i,c.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,c.material.toneMapped=Cn.getTransfer(i.colorSpace)!==mt,i.matrixAutoUpdate===!0&&i.updateMatrix(),c.material.uniforms.uvTransform.value.copy(i.matrix),(u!==i||d!==i.version||f!==e.toneMapping)&&(c.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),c.layers.enableAll(),t.unshift(c,c.geometry,c.material,0,0,null))},dispose:function(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),p=new WeakMap,m!==null&&(m.dispose(),m=null)}}}function ih(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),r={},i=u(null),a=i,o=!1;function s(t){return e.bindVertexArray(t)}function c(t){return e.deleteVertexArray(t)}function l(t,n,i,a){let o=a.wireframe===!0,s=r[n.id];s===void 0&&(s={},r[n.id]=s);let c=t.isInstancedMesh===!0?t.id:0,l=s[c];l===void 0&&(l={},s[c]=l);let d=l[i.id];d===void 0&&(d={},l[i.id]=d);let f=d[o];return f===void 0&&(f=u(e.createVertexArray()),d[o]=f),f}function u(e){let t=[],r=[],i=[];for(let e=0;e<n;e++)t[e]=0,r[e]=0,i[e]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:t,enabledAttributes:r,attributeDivisors:i,object:e,attributes:{},index:null}}function d(e,t,n,r){let i=a.attributes,o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=i[t],r=o[t];if(r===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(r=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(r=e.instanceColor)),n===void 0||n.attribute!==r||r&&n.data!==r.data)return!0;s++}return a.attributesNum!==s||a.index!==r}function f(e,t,n,r){let i={},o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=o[t];n===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(n=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(n=e.instanceColor));let r={};r.attribute=n,n&&n.data&&(r.data=n.data),i[t]=r,s++}a.attributes=i,a.attributesNum=s,a.index=r}function p(){let e=a.newAttributes;for(let t=0,n=e.length;t<n;t++)e[t]=0}function m(e){h(e,0)}function h(t,n){let r=a.newAttributes,i=a.enabledAttributes,o=a.attributeDivisors;r[t]=1,i[t]===0&&(e.enableVertexAttribArray(t),i[t]=1),o[t]!==n&&(e.vertexAttribDivisor(t,n),o[t]=n)}function g(){let t=a.newAttributes,n=a.enabledAttributes;for(let r=0,i=n.length;r<i;r++)n[r]!==t[r]&&(e.disableVertexAttribArray(r),n[r]=0)}function _(t,n,r,i,a,o,s){s===!0?e.vertexAttribIPointer(t,n,r,a,o):e.vertexAttribPointer(t,n,r,i,a,o)}function v(n,r,i,a){p();let o=a.attributes,s=i.getAttributes(),c=r.defaultAttributeValues;for(let r in s){let i=s[r];if(i.location>=0){let s=o[r];if(s===void 0&&(r===`instanceMatrix`&&n.instanceMatrix&&(s=n.instanceMatrix),r===`instanceColor`&&n.instanceColor&&(s=n.instanceColor)),s!==void 0){let r=s.normalized,o=s.itemSize,c=t.get(s);if(c===void 0)continue;let l=c.buffer,u=c.type,d=c.bytesPerElement,f=u===e.INT||u===e.UNSIGNED_INT||s.gpuType===1013;if(s.isInterleavedBufferAttribute){let t=s.data,c=t.isInterleavedBuffer===!0?t.stride:t.itemSize,p=s.offset;if(t.isInstancedInterleavedBuffer||t.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)h(i.location+e,t.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=t.meshPerAttribute*t.count)}else for(let e=0;e<i.locationSize;e++)m(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)_(i.location+e,o/i.locationSize,u,r,c*d,(p+o/i.locationSize*e)*d,f)}else{if(s.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)h(i.location+e,s.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=s.meshPerAttribute*s.count)}else for(let e=0;e<i.locationSize;e++)m(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)_(i.location+e,o/i.locationSize,u,r,o*d,o/i.locationSize*e*d,f)}}else if(c!==void 0){let t=c[r];if(t!==void 0)switch(t.length){case 2:e.vertexAttrib2fv(i.location,t);break;case 3:e.vertexAttrib3fv(i.location,t);break;case 4:e.vertexAttrib4fv(i.location,t);break;default:e.vertexAttrib1fv(i.location,t)}}}}g()}function y(){b(),o=!0,a!==i&&(a=i,s(a.object))}function b(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:function(n,r,i,c,u){let p=!1,m=l(n,c,i,r);a!==m&&(a=m,s(a.object)),(p=d(n,c,i,u))&&f(n,c,i,u),u!==null&&t.update(u,e.ELEMENT_ARRAY_BUFFER),(p||o)&&(o=!1,v(n,r,i,c),u!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(u).buffer))},reset:y,resetDefaultState:b,dispose:function(){y();for(let e in r){let t=r[e];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)c(t[e].object),delete t[e];delete n[e]}}delete r[e]}},releaseStatesOfGeometry:function(e){if(r[e.id]===void 0)return;let t=r[e.id];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)c(t[e].object),delete t[e];delete n[e]}}delete r[e.id]},releaseStatesOfObject:function(e){for(let t in r){let n=r[t],i=e.isInstancedMesh===!0?e.id:0,a=n[i];if(a!==void 0){for(let e in a){let t=a[e];for(let e in t)c(t[e].object),delete t[e];delete a[e]}delete n[i],Object.keys(n).length===0&&delete r[t]}}},releaseStatesOfProgram:function(e){for(let t in r){let n=r[t];for(let t in n){let r=n[t];if(r[e.id]===void 0)continue;let i=r[e.id];for(let e in i)c(i[e].object),delete i[e];delete r[e.id]}}},initAttributes:p,enableAttribute:m,disableUnusedAttributes:g}}function ah(e,t,n){let r;this.setMode=function(e){r=e},this.render=function(t,i){e.drawArrays(r,t,i),n.update(i,r,1)},this.renderInstances=function(t,i,a){a!==0&&(e.drawArraysInstanced(r,t,i,a),n.update(i,r,a))},this.renderMultiDraw=function(e,i,a){if(a===0)return;t.get(`WEBGL_multi_draw`).multiDrawArraysWEBGL(r,e,0,i,0,a);let o=0;for(let e=0;e<a;e++)o+=i[e];n.update(o,r,1)}}function oh(e,t,n,r){let i;function a(t){if(t===`highp`){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return`highp`;t=`mediump`}return t===`mediump`&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?`mediump`:`lowp`}let o=n.precision===void 0?`highp`:n.precision,s=a(o);s!==o&&(Et(`WebGLRenderer:`,o,`not supported, using`,s,`instead.`),o=s);let c=n.reversedDepthBuffer===!0&&t.has(`EXT_clip_control`),l=n.logarithmicDepthBuffer===!0&&c===!1;n.reversedDepthBuffer===!0&&c===!1&&Et(`WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.`),n.logarithmicDepthBuffer===!0&&c===!0&&Et(`WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.`);let u=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),d=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),f=e.getParameter(e.MAX_TEXTURE_SIZE),p=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),m=e.getParameter(e.MAX_VERTEX_ATTRIBS),h=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),g=e.getParameter(e.MAX_VARYING_VECTORS),_=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),v=e.getParameter(e.MAX_SAMPLES),y=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:function(){if(i!==void 0)return i;if(t.has(`EXT_texture_filter_anisotropic`)===!0){let n=t.get(`EXT_texture_filter_anisotropic`);i=e.getParameter(n.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i},getMaxPrecision:a,textureFormatReadable:function(t){return t===1023||r.convert(t)===e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT)},textureTypeReadable:function(n){let i=n===1016&&(t.has(`EXT_color_buffer_half_float`)||t.has(`EXT_color_buffer_float`));return!(n!==1009&&n!==1015&&!i&&r.convert(n)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))},precision:o,logarithmicDepthBuffer:l,reversedDepthBuffer:c,maxTextures:u,maxVertexTextures:d,maxTextureSize:f,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:h,maxVaryings:g,maxFragmentUniforms:_,maxSamples:v,samples:y}}function sh(e){let t=this,n=null,r=0,i=!1,a=!1,o=new Eo,s=new yn,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(e,t){let n=e.length!==0||t||r!==0||i;return i=t,r=e.length,n},this.beginShadows=function(){a=!0,l(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(e,t){n=l(e,t,0)},this.setState=function(o,s,u){let d=o.clippingPlanes,f=o.clipIntersection,p=o.clipShadows,m=e.get(o);if(!i||d===null||d.length===0||a&&!p)a?l(null):(c.value!==n&&(c.value=n,c.needsUpdate=r>0),t.numPlanes=r,t.numIntersection=0);else{let e=a?0:r,t=e*4,i=m.clippingState||null;c.value=i,i=l(d,s,t,u);for(let e=0;e!==t;++e)i[e]=n[e];m.clippingState=i,this.numIntersection=f?this.numPlanes:0,this.numPlanes+=e}};function l(e,n,r,i){let a=e===null?0:e.length,l=null;if(a!==0){if(l=c.value,i!==!0||l===null){let t=r+a*4,i=n.matrixWorldInverse;s.getNormalMatrix(i),(l===null||l.length<t)&&(l=new Float32Array(t));for(let t=0,n=r;t!==a;++t,n+=4)o.copy(e[t]).applyMatrix4(i,s),o.normal.toArray(l,n),l[n+3]=o.constant}c.value=l,c.needsUpdate=!0}return t.numPlanes=a,t.numIntersection=0,l}}var ch=256,lh=3,uh=20,dh=256,fh=16,ph=3,mh=new B,hh=new V,gh=class e{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new gm(e,`PMREM`),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,r=100,i={}){let{size:a=256,position:o=mh}=i,s=this._renderer;this._setSize(a);let c=this._allocateTarget(),l=this._getSourceTarget(!0);t>0&&(l.texture.mipmapsAutoUpdate=!1);let u=s.autoClear,d=s.autoClearColor,f=s.autoClearDepth,p=s.autoClearStencil,m=e.background;s.autoClear=!0,s.autoClearColor=!0,s.autoClearDepth=!0,s.autoClearStencil=!0,m===null&&(e.background=s.getClearColor(hh));let h=new xp(n,r,l);return h.position.copy(o),h.update(s,e),s.autoClear=u,s.autoClearColor=d,s.autoClearDepth=f,s.autoClearStencil=p,e.background=m,t>0&&(l.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(ch,fn(e))}_fromTexture(e,t){e.mapping===301||e.mapping===302?this._setSize(e.image.length===0?ch:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=_m(e,!1,!1),n=Math.log2(e)-lh;for(let r=0;r<=n;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name=`PMREM`,t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=_m(t,!0,e)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=_h(),this._integrationMaterial=vh());let n=this._cubeSize,r=t.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let a=this._integrationMaterial.uniforms;a.envMap.value=this._sourceTarget.texture,a.sourceLod.value=Math.log2(n/fh);for(let o=0;o<=r;o++){let s=e.lodToRoughness(o,r);if(o>r-ph)a.roughness.value=s,this._cubeMapGenerator.render(t,o,this._integrationMaterial);else{let e=s>0?Math.log2(n)+.5*Math.log2(6/(dh*s**4))+.5:0;i.roughness.value=s,i.lodBias.value=e,this._cubeMapGenerator.render(t,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=yh());let n=this._blurMaterial,r=n.uniforms,i=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=i.texture,this._cubeMapGenerator.render(e,0,n),r.envMap.value=e.texture,this._cubeMapGenerator.render(i,0,n)}};function _h(){return vm(`PMREMGGXConvolution`,{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${dh}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function vh(){return vm(`PMREMGGXIntegration`,{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:fh}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function yh(){return vm(`PMREMSphericalGaussianBlur`,{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${uh}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function bh(e){let t=new WeakMap,n=new WeakMap,r=null;function i(n){if(n&&n.isTexture){let r=n.mapping;if(r===303||r===304){if(t.has(n))return o(t.get(n).texture,n.mapping);{let r=n.image;if(r&&r.height>0){let i=new hm(r.height);return i.fromEquirectangularTexture(e,n),t.set(n,i),n.addEventListener(`dispose`,c),o(i.texture,n.mapping)}return null}}}return n}function a(t){if(t&&t.isTexture&&t.isPMREMTexture!==!0){let i=t.mapping,a=i===303||i===304,o=i===301||i===302;if(a||o){let i=n.get(t),c=i===void 0?0:i.texture.pmremVersion;if(t.isRenderTargetTexture&&t.pmremVersion!==c)return r===null&&(r=new gh(e)),i=a?r.fromEquirectangular(t,i):r.fromCubemap(t,i),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),i.texture;if(i!==void 0)return i.texture;{let c=t.image;return a&&c&&c.height>0||o&&c&&s(c)?(r===null&&(r=new gh(e)),i=a?r.fromEquirectangular(t):r.fromCubemap(t),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),t.addEventListener(`dispose`,l),i.texture):null}}}return t}function o(e,t){return t===303?e.mapping=301:t===304&&(e.mapping=302),e}function s(e){let t=0;for(let n=0;n<6;n++)e[n]!==void 0&&t++;return t===6}function c(e){let n=e.target;n.removeEventListener(`dispose`,c);let r=t.get(n);r!==void 0&&(t.delete(n),r.dispose())}function l(e){let t=e.target;t.removeEventListener(`dispose`,l);let r=n.get(t);r!==void 0&&(n.delete(t),r.dispose())}return{get:function(e,t=!1){return e==null?null:t?a(e):i(e)},dispose:function(){t=new WeakMap,n=new WeakMap,r!==null&&(r.dispose(),r=null)}}}function xh(e){let t={};function n(n){if(t[n]!==void 0)return t[n];let r=e.getExtension(n);return t[n]=r,r}return{has:function(e){return n(e)!==null},init:function(){n(`EXT_color_buffer_float`),n(`WEBGL_clip_cull_distance`),n(`OES_texture_float_linear`),n(`EXT_color_buffer_half_float`),n(`WEBGL_multisampled_render_to_texture`),n(`WEBGL_render_shared_exponent`)},get:function(e){let t=n(e);return t===null&&en(`WebGLRenderer: `+e+` extension not supported.`),t}}}function Sh(e,t,n,r){let i={},a=new WeakMap,o=new FinalizationRegistry(e=>delete i[e]);function s(e){c(e.target)}function c(e){e.index!==null&&t.remove(e.index);for(let n in e.attributes)t.remove(e.attributes[n]);e.removeEventListener(`dispose`,s),delete i[e.id],o.unregister(e);let c=a.get(e);c&&(t.remove(c),a.delete(e)),r.releaseStatesOfGeometry(e),e.isInstancedBufferGeometry===!0&&delete e._maxInstanceCount,n.memory.geometries--}function l(e){let n=e.index,r=e.attributes.position,i=0;if(r===void 0)return;let o=n===null?r.count-1:n.count,s=new(r.count>=65535?oo:ao)(Math.ceil(o/3)*6,1),c=s.array;if(n!==null){let e=n.array;i=n.version;for(let t=0,n=0;t<o;t+=3){let r=e[t+0],i=e[t+1],a=e[t+2];c[n++]=r,c[n++]=i,c[n++]=i,c[n++]=a,c[n++]=a,c[n++]=r}}else{i=r.version;for(let e=0,t=0;e<o;e+=3){let n=e+0,r=e+1,i=e+2;c[t++]=n,c[t++]=r,c[t++]=r,c[t++]=i,c[t++]=i,c[t++]=n}}s.version=i;let l=a.get(e);l&&t.remove(l),a.set(e,s)}return{get:function(e,t){return i[t.id]===void 0&&(t.addEventListener(`dispose`,s),i[t.id]=new WeakRef(t),o.register(t,t.id,t),n.memory.geometries++),t},update:function(n){let r=n.attributes;for(let n in r)t.update(r[n],e.ARRAY_BUFFER)},getWireframeAttribute:function(e){let t=a.get(e);if(t){let n=e.index;n!==null&&t.version<n.version&&l(e)}else l(e);return a.get(e)},dispose:function(){for(let e in i){let t=i[e].deref();t!==void 0&&c(t)}}}}function Ch(e,t,n){let r,i,a;this.setMode=function(e){r=e},this.setIndex=function(e){i=e.type,a=e.bytesPerElement},this.render=function(t,o){e.drawElements(r,o,i,t*a),n.update(o,r,1)},this.renderInstances=function(t,o,s){s!==0&&(e.drawElementsInstanced(r,o,i,t*a,s),n.update(o,r,s))},this.renderMultiDraw=function(e,a,o){if(o===0)return;t.get(`WEBGL_multi_draw`).multiDrawElementsWEBGL(r,a,0,i,e,0,o);let s=0;for(let e=0;e<o;e++)s+=a[e];n.update(s,r,1)}}function wh(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};return{memory:t,render:n,programs:null,autoReset:!0,reset:function(){n.calls=0,n.triangles=0,n.points=0,n.lines=0},update:function(t,r,i){switch(n.calls++,r){case e.TRIANGLES:n.triangles+=t/3*i;break;case e.LINES:n.lines+=t/2*i;break;case e.LINE_STRIP:n.lines+=i*(t-1);break;case e.LINE_LOOP:n.lines+=i*t;break;case e.POINTS:n.points+=i*t;break;default:R(`WebGLInfo: Unknown draw mode:`,r)}}}}function Th(e,t,n){let r=new WeakMap,i=new sr;return{update:function(a,o,s){let c=a.morphTargetInfluences,l=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=l===void 0?0:l.length,d=r.get(o);if(d===void 0||d.count!==u){d!==void 0&&d.texture.dispose();let e=o.morphAttributes.position!==void 0,n=o.morphAttributes.normal!==void 0,a=o.morphAttributes.color!==void 0,s=o.morphAttributes.position||[],c=o.morphAttributes.normal||[],l=o.morphAttributes.color||[],f=0;e===!0&&(f=1),n===!0&&(f=2),a===!0&&(f=3);let p=o.attributes.position.count*f,m=1;p>t.maxTextureSize&&(m=Math.ceil(p/t.maxTextureSize),p=t.maxTextureSize);let g=new Float32Array(p*m*4*u),_=new ur(g,p,m,u);_.type=h,_.needsUpdate=!0;let v=f*4;for(let t=0;t<u;t++){let r=s[t],o=c[t],u=l[t],d=p*m*4*t;for(let t=0;t<r.count;t++){let s=t*v;e===!0&&(i.fromBufferAttribute(r,t),g[d+s+0]=i.x,g[d+s+1]=i.y,g[d+s+2]=i.z,g[d+s+3]=0),n===!0&&(i.fromBufferAttribute(o,t),g[d+s+4]=i.x,g[d+s+5]=i.y,g[d+s+6]=i.z,g[d+s+7]=0),a===!0&&(i.fromBufferAttribute(u,t),g[d+s+8]=i.x,g[d+s+9]=i.y,g[d+s+10]=i.z,g[d+s+11]=u.itemSize===4?i.w:1)}}d={count:u,texture:_,size:new z(p,m)},r.set(o,d);function y(){_.dispose(),r.delete(o),o.removeEventListener(`dispose`,y)}o.addEventListener(`dispose`,y)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)s.getUniforms().setValue(e,`morphTexture`,a.morphTexture,n);else{let t=0;for(let e=0;e<c.length;e++)t+=c[e];let n=o.morphTargetsRelative?1:1-t;s.getUniforms().setValue(e,`morphTargetBaseInfluence`,n),s.getUniforms().setValue(e,`morphTargetInfluences`,c)}s.getUniforms().setValue(e,`morphTargetsTexture`,d.texture,n),s.getUniforms().setValue(e,`morphTargetsTextureSize`,d.size)}}}function Eh(e,t,n,r,i){let a=new WeakMap;function o(e){let t=e.target;t.removeEventListener(`dispose`,o),r.releaseStatesOfObject(t),n.remove(t.instanceMatrix),t.instanceColor!==null&&n.remove(t.instanceColor)}return{update:function(r){let s=i.render.frame,c=r.geometry,l=t.get(r,c);if(a.get(l)!==s&&(t.update(l),a.set(l,s)),r.isInstancedMesh&&(r.hasEventListener(`dispose`,o)===!1&&r.addEventListener(`dispose`,o),a.get(r)!==s&&(n.update(r.instanceMatrix,e.ARRAY_BUFFER),r.instanceColor!==null&&n.update(r.instanceColor,e.ARRAY_BUFFER),a.set(r,s))),r.isSkinnedMesh){let e=r.skeleton;a.get(e)!==s&&(e.update(),a.set(e,s))}return l},dispose:function(){a=new WeakMap}}}var eg={1:`LINEAR_TONE_MAPPING`,2:`REINHARD_TONE_MAPPING`,3:`CINEON_TONE_MAPPING`,4:`ACES_FILMIC_TONE_MAPPING`,6:`AGX_TONE_MAPPING`,7:`NEUTRAL_TONE_MAPPING`,5:`CUSTOM_TONE_MAPPING`};function tg(e,t,n,r,i,a){let o=new lr(t,n,{type:e,depthBuffer:i,stencilBuffer:a,samples:r?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),s=null,c=null,l=null,u=new So;u.setAttribute(`position`,new so([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute(`uv`,new so([0,2,0,0,2,0],2));let d=new ef({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),f=new H(u,d),p=new hp(-1,1,1,-1,0,1),m=null,h=null,_=!1,v,b=null,x=[],S=!1,C=performance.now();this.setSize=function(e,t){o.setSize(e,t),s!==null&&s.setSize(e,t),c!==null&&c.setSize(e,t);for(let n=0;n<x.length;n++){let r=x[n];r.setSize&&r.setSize(e,t)}},this.setEffects=function(e){x=e,S=x.length>0&&x[0].isRenderPass===!0;let t=o.width,n=o.height;x.length>0&&s===null&&(s=new lr(t,n,{type:g,depthBuffer:!1,stencilBuffer:!1}),c=new lr(t,n,{type:g,depthBuffer:!1,stencilBuffer:!1}));let r=i===!0&&x.some(e=>e.needsDepthTexture===!0);r!==(o.depthTexture!==null)&&(r===!0&&l===null&&(l=new vc(t,n),a===!0&&(l.format=E,l.type=y)),o.dispose(),o.depthTexture=r?l:null,o.resolveDepthBuffer=r,o.storeMultisampledDepthBuffer=r);for(let e=0;e<x.length;e++){let i=x[e];i.setSize&&i.setSize(t,n),r&&i.needsDepthTexture===!0&&i.setDepthTexture&&i.setDepthTexture(l)}},this.begin=function(e,t){if(_||e.toneMapping===0&&x.length===0)return!1;if(b=t,t!==null){let e=t.width,n=t.height;(o.width!==e||o.height!==n)&&this.setSize(e,n)}return S===!1&&e.setRenderTarget(o),v=e.toneMapping,e.toneMapping=0,!0},this.hasRenderPass=function(){return S},this.end=function(e){e.toneMapping=v,_=!0;let t=performance.now(),n=(t-C)/1e3;C=t;let r=o,i=s;for(let t=0;t<x.length;t++){let a=x[t];a.enabled!==!1&&(a.render(e,i,r,n),a.needsSwap!==!1&&(r=i,i=i===s?c:s))}if(m!==e.outputColorSpace||h!==e.toneMapping){m=e.outputColorSpace,h=e.toneMapping,d.defines={},Cn.getTransfer(m)===`srgb`&&(d.defines.SRGB_TRANSFER=``);let t=eg[h];t&&(d.defines[t]=``),d.needsUpdate=!0}d.uniforms.tDiffuse.value=r.texture,e.setRenderTarget(b),e.render(f,p),b=null,_=!1},this.isCompositing=function(){return _},this.dispose=function(){o.dispose(),s!==null&&s.dispose(),c!==null&&c.dispose(),l!==null&&l.dispose(),u.dispose(),d.dispose()}}var ng=new or,rg=new vc(1,1),ig=new yc(1),ag=new ur,og=new dr,sg=new gc,cg=[],lg=[],ug=new Float32Array(16),dg=new Float32Array(9),fg=new Float32Array(4);function pg(e,t,n){let r=e[0];if(r<=0||r>0)return e;let i=t*n,a=cg[i];if(a===void 0&&(a=new Float32Array(i),cg[i]=a),t!==0){r.toArray(a,0);for(let r=1,i=0;r!==t;++r)i+=n,e[r].toArray(a,i)}return a}function mg(e,t){if(e.length!==t.length)return!1;for(let n=0,r=e.length;n<r;n++)if(e[n]!==t[n])return!1;return!0}function hg(e,t){for(let n=0,r=t.length;n<r;n++)e[n]=t[n]}function gg(e,t){let n=lg[t];n===void 0&&(n=new Int32Array(t),lg[t]=n);for(let r=0;r!==t;++r)n[r]=e.allocateTextureUnit();return n}function _g(e,t){let n=this.cache;n[0]!==t&&(e.uniform1f(this.addr,t),n[0]=t)}function vg(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(mg(n,t))return;e.uniform2fv(this.addr,t),hg(n,t)}}function yg(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(mg(n,t))return;e.uniform3fv(this.addr,t),hg(n,t)}}function bg(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(mg(n,t))return;e.uniform4fv(this.addr,t),hg(n,t)}}function xg(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(mg(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),hg(n,t)}else{if(mg(n,r))return;fg.set(r),e.uniformMatrix2fv(this.addr,!1,fg),hg(n,r)}}function Sg(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(mg(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),hg(n,t)}else{if(mg(n,r))return;dg.set(r),e.uniformMatrix3fv(this.addr,!1,dg),hg(n,r)}}function Cg(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(mg(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),hg(n,t)}else{if(mg(n,r))return;ug.set(r),e.uniformMatrix4fv(this.addr,!1,ug),hg(n,r)}}function wg(e,t){let n=this.cache;t=Number(t),n[0]!==t&&(e.uniform1i(this.addr,t),n[0]=t)}function Tg(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(mg(n,t))return;e.uniform2iv(this.addr,t),hg(n,t)}}function Eg(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(mg(n,t))return;e.uniform3iv(this.addr,t),hg(n,t)}}function e_(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(mg(n,t))return;e.uniform4iv(this.addr,t),hg(n,t)}}function t_(e,t){let n=this.cache;n[0]!==t&&(e.uniform1ui(this.addr,t),n[0]=t)}function n_(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(mg(n,t))return;e.uniform2uiv(this.addr,t),hg(n,t)}}function r_(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(mg(n,t))return;e.uniform3uiv(this.addr,t),hg(n,t)}}function i_(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(mg(n,t))return;e.uniform4uiv(this.addr,t),hg(n,t)}}function a_(e){return e.version===0&&(e.compareFunction=519,e.needsUpdate=!0),e}function o_(e,t,n){let r=this.cache,i=n.allocateTextureUnit(),a;r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),a=this.type===e.SAMPLER_2D_SHADOW?a_(rg):ng,n.setTexture2D(t||a,i)}function s_(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture3D(t||og,i)}function c_(e,t,n){let r=this.cache,i=n.allocateTextureUnit(),a;r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),a=this.type===e.SAMPLER_CUBE_SHADOW?a_(ig):sg,n.setTextureCube(t||a,i)}function l_(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture2DArray(t||ag,i)}function u_(e){switch(e){case 5126:return _g;case 35664:return vg;case 35665:return yg;case 35666:return bg;case 35674:return xg;case 35675:return Sg;case 35676:return Cg;case 5124:case 35670:return wg;case 35667:case 35671:return Tg;case 35668:case 35672:return Eg;case 35669:case 35673:return e_;case 5125:return t_;case 36294:return n_;case 36295:return r_;case 36296:return i_;case 35678:case 36198:case 36298:case 36306:case 35682:return o_;case 35679:case 36299:case 36307:return s_;case 35680:case 36300:case 36308:case 36293:return c_;case 36289:case 36303:case 36311:case 36292:return l_}}function d_(e,t){e.uniform1fv(this.addr,t)}function f_(e,t){let n=pg(t,this.size,2);e.uniform2fv(this.addr,n)}function p_(e,t){let n=pg(t,this.size,3);e.uniform3fv(this.addr,n)}function m_(e,t){let n=pg(t,this.size,4);e.uniform4fv(this.addr,n)}function h_(e,t){let n=pg(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function g_(e,t){let n=pg(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function __(e,t){let n=pg(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function v_(e,t){e.uniform1iv(this.addr,t)}function y_(e,t){e.uniform2iv(this.addr,t)}function b_(e,t){e.uniform3iv(this.addr,t)}function x_(e,t){e.uniform4iv(this.addr,t)}function S_(e,t){e.uniform1uiv(this.addr,t)}function C_(e,t){e.uniform2uiv(this.addr,t)}function w_(e,t){e.uniform3uiv(this.addr,t)}function T_(e,t){e.uniform4uiv(this.addr,t)}function E_(e,t,n){let r=this.cache,i=t.length,a=gg(n,i),o;mg(r,a)||(e.uniform1iv(this.addr,a),hg(r,a)),o=this.type===e.SAMPLER_2D_SHADOW?a_(rg):ng;for(let e=0;e!==i;++e)n.setTexture2D(t[e]||o,a[e])}function e1(e,t,n){let r=this.cache,i=t.length,a=gg(n,i);mg(r,a)||(e.uniform1iv(this.addr,a),hg(r,a));for(let e=0;e!==i;++e)n.setTexture3D(t[e]||og,a[e])}function t1(e,t,n){let r=this.cache,i=t.length,a=gg(n,i),o;mg(r,a)||(e.uniform1iv(this.addr,a),hg(r,a)),o=this.type===e.SAMPLER_CUBE_SHADOW?a_(ig):sg;for(let e=0;e!==i;++e)n.setTextureCube(t[e]||o,a[e])}function n1(e,t,n){let r=this.cache,i=t.length,a=gg(n,i);mg(r,a)||(e.uniform1iv(this.addr,a),hg(r,a));for(let e=0;e!==i;++e)n.setTexture2DArray(t[e]||ag,a[e])}function r1(e){switch(e){case 5126:return d_;case 35664:return f_;case 35665:return p_;case 35666:return m_;case 35674:return h_;case 35675:return g_;case 35676:return __;case 5124:case 35670:return v_;case 35667:case 35671:return y_;case 35668:case 35672:return b_;case 35669:case 35673:return x_;case 5125:return S_;case 36294:return C_;case 36295:return w_;case 36296:return T_;case 35678:case 36198:case 36298:case 36306:case 35682:return E_;case 35679:case 36299:case 36307:return e1;case 35680:case 36300:case 36308:case 36293:return t1;case 36289:case 36303:case 36311:case 36292:return n1}}var i1=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=u_(t.type)}},a1=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=r1(t.type)}},o1=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let i=0,a=r.length;i!==a;++i){let a=r[i];a.setValue(e,t[a.id],n)}}},s1=/(\w+)(\])?(\[|\.)?/g;function c1(e,t){e.seq.push(t),e.map[t.id]=t}function l1(e,t,n){let r=e.name,i=r.length;for(s1.lastIndex=0;;){let a=s1.exec(r),o=s1.lastIndex,s=a[1],c=a[2]===`]`,l=a[3];if(c&&(s|=0),l===void 0||l===`[`&&o+2===i){c1(n,l===void 0?new i1(s,e,t):new a1(s,e,t));break}{let e=n.map[s];e===void 0&&(e=new o1(s),c1(n,e)),n=e}}}var u1=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let n=e.getActiveUniform(t,r);l1(n,e.getUniformLocation(t,n.name),this)}let r=[],i=[];for(let t of this.seq)t.type===e.SAMPLER_2D_SHADOW||t.type===e.SAMPLER_CUBE_SHADOW||t.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(t):i.push(t);r.length>0&&(this.seq=r.concat(i))}setValue(e,t,n,r){let i=this.map[t];i!==void 0&&i.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let i=0,a=t.length;i!==a;++i){let a=t[i],o=n[a.id];o.needsUpdate!==!1&&a.setValue(e,o.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,i=e.length;r!==i;++r){let i=e[r];i.id in t&&n.push(i)}return n}};function d1(e,t,n){let r=e.createShader(t);return e.shaderSource(r,n),e.compileShader(r),r}var f1=37297,p1=0;function m1(e,t){let n=e.split(`
`),r=[],i=Math.max(t-6,0),a=Math.min(t+6,n.length);for(let e=i;e<a;e++){let i=e+1;r.push(`${i===t?`>`:` `} ${i}: ${n[e]}`)}return r.join(`
`)}var h1=new yn;function g1(e){Cn._getMatrix(h1,Cn.workingColorSpace,e);let t=`mat3( ${h1.elements.map(e=>e.toFixed(4))} )`;switch(Cn.getTransfer(e)){case pt:return[t,`LinearTransferOETF`];case mt:return[t,`sRGBTransferOETF`];default:return Et(`WebGLProgram: Unsupported color space: `,e),[t,`LinearTransferOETF`]}}function _1(e,t,n){let r=e.getShaderParameter(t,e.COMPILE_STATUS),i=(e.getShaderInfoLog(t)||``).trim();if(r&&i===``)return``;let a=/ERROR: 0:(\d+)/.exec(i);if(a){let r=parseInt(a[1]);return n.toUpperCase()+`

`+i+`

`+m1(e.getShaderSource(t),r)}return i}var v1={1:`Linear`,2:`Reinhard`,3:`Cineon`,4:`ACESFilmic`,6:`AgX`,7:`Neutral`,5:`Custom`},y1=new B;function b1(e){let t=[];for(let n in e){let r=e[n];r!==!1&&t.push(`#define `+n+` `+r)}return t.join(`
`)}function x1(e,t){let n={},r=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let i=0;i<r;i++){let r=e.getActiveAttrib(t,i),a=r.name,o=1;r.type===e.FLOAT_MAT2&&(o=2),r.type===e.FLOAT_MAT3&&(o=3),r.type===e.FLOAT_MAT4&&(o=4),n[a]={type:r.type,location:e.getAttribLocation(t,a),locationSize:o}}return n}function S1(e){return e!==``}function C1(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function w1(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var T1=/^[ \t]*#include +<([\w\d./]+)>/gm;function E1(e){return e.replace(T1,e0)}function e0(e,t){let n=mm[t];if(n===void 0)throw Error(`THREE.WebGLProgram: Can not resolve #include <`+t+`>`);return E1(n)}var t0=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function n0(e){return e.replace(t0,r0)}function r0(e,t,n,r){let i=``;for(let e=parseInt(t);e<parseInt(n);e++)i+=r.replace(/\[\s*i\s*\]/g,`[ `+e+` ]`).replace(/UNROLLED_LOOP_INDEX/g,e);return i}function i0(e){let t=`precision ${e.precision} float;
	precision ${e.precision} int;
	precision ${e.precision} sampler2D;
	precision ${e.precision} samplerCube;
	precision ${e.precision} sampler3D;
	precision ${e.precision} sampler2DArray;
	precision ${e.precision} sampler2DShadow;
	precision ${e.precision} samplerCubeShadow;
	precision ${e.precision} sampler2DArrayShadow;
	precision ${e.precision} isampler2D;
	precision ${e.precision} isampler3D;
	precision ${e.precision} isamplerCube;
	precision ${e.precision} isampler2DArray;
	precision ${e.precision} usampler2D;
	precision ${e.precision} usampler3D;
	precision ${e.precision} usamplerCube;
	precision ${e.precision} usampler2DArray;
	`;return e.precision===`highp`?t+=`
#define HIGH_PRECISION`:e.precision===`mediump`?t+=`
#define MEDIUM_PRECISION`:e.precision===`lowp`&&(t+=`
#define LOW_PRECISION`),t}var a0={1:`SHADOWMAP_TYPE_PCF`,3:`SHADOWMAP_TYPE_VSM`},o0={302:`ENVMAP_MODE_REFRACTION`},s0={0:`ENVMAP_BLENDING_MULTIPLY`,1:`ENVMAP_BLENDING_MIX`,2:`ENVMAP_BLENDING_ADD`};function c0(e,t,n,r){let i=e.getContext(),a=n.defines,o=n.vertexShader,s=n.fragmentShader,c=function(e){return a0[e.shadowMapType]||`SHADOWMAP_TYPE_BASIC`}(n),l=n.envMapPMREM===!0?`ENVMAP_TYPE_PMREM`:`ENVMAP_TYPE_CUBE`,u=n.envMap===!1?`ENVMAP_MODE_REFLECTION`:o0[n.envMapMode]||`ENVMAP_MODE_REFLECTION`,d=n.envMap===!1?`ENVMAP_BLENDING_NONE`:s0[n.combine]||`ENVMAP_BLENDING_NONE`,f=[n.extensionClipCullDistance?`#extension GL_ANGLE_clip_cull_distance : require`:``,n.extensionMultiDraw?`#extension GL_ANGLE_multi_draw : require`:``].filter(S1).join(`
`),p=b1(a),m=i.createProgram(),h,g,_=n.glslVersion?`#version `+n.glslVersion+`
`:``;n.isRawShaderMaterial?((h=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(S1).join(`
`)).length>0&&(h+=`
`),(g=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(S1).join(`
`)).length>0&&(g+=`
`)):(h=[i0(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.extensionClipCullDistance?`#define USE_CLIP_DISTANCE`:``,n.batching?`#define USE_BATCHING`:``,n.batchingColor?`#define USE_BATCHING_COLOR`:``,n.instancing?`#define USE_INSTANCING`:``,n.instancingColor?`#define USE_INSTANCING_COLOR`:``,n.instancingMorph?`#define USE_INSTANCING_MORPH`:``,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.map?`#define USE_MAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+u:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.displacementMap?`#define USE_DISPLACEMENTMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.mapUv?`#define MAP_UV `+n.mapUv:``,n.alphaMapUv?`#define ALPHAMAP_UV `+n.alphaMapUv:``,n.lightMapUv?`#define LIGHTMAP_UV `+n.lightMapUv:``,n.aoMapUv?`#define AOMAP_UV `+n.aoMapUv:``,n.emissiveMapUv?`#define EMISSIVEMAP_UV `+n.emissiveMapUv:``,n.bumpMapUv?`#define BUMPMAP_UV `+n.bumpMapUv:``,n.normalMapUv?`#define NORMALMAP_UV `+n.normalMapUv:``,n.displacementMapUv?`#define DISPLACEMENTMAP_UV `+n.displacementMapUv:``,n.metalnessMapUv?`#define METALNESSMAP_UV `+n.metalnessMapUv:``,n.roughnessMapUv?`#define ROUGHNESSMAP_UV `+n.roughnessMapUv:``,n.anisotropyMapUv?`#define ANISOTROPYMAP_UV `+n.anisotropyMapUv:``,n.clearcoatMapUv?`#define CLEARCOATMAP_UV `+n.clearcoatMapUv:``,n.clearcoatNormalMapUv?`#define CLEARCOAT_NORMALMAP_UV `+n.clearcoatNormalMapUv:``,n.clearcoatRoughnessMapUv?`#define CLEARCOAT_ROUGHNESSMAP_UV `+n.clearcoatRoughnessMapUv:``,n.diffuseRoughnessMapUv?`#define DIFFUSE_ROUGHNESSMAP_UV `+n.diffuseRoughnessMapUv:``,n.iridescenceMapUv?`#define IRIDESCENCEMAP_UV `+n.iridescenceMapUv:``,n.iridescenceThicknessMapUv?`#define IRIDESCENCE_THICKNESSMAP_UV `+n.iridescenceThicknessMapUv:``,n.sheenColorMapUv?`#define SHEEN_COLORMAP_UV `+n.sheenColorMapUv:``,n.sheenRoughnessMapUv?`#define SHEEN_ROUGHNESSMAP_UV `+n.sheenRoughnessMapUv:``,n.specularMapUv?`#define SPECULARMAP_UV `+n.specularMapUv:``,n.specularColorMapUv?`#define SPECULAR_COLORMAP_UV `+n.specularColorMapUv:``,n.specularIntensityMapUv?`#define SPECULAR_INTENSITYMAP_UV `+n.specularIntensityMapUv:``,n.transmissionMapUv?`#define TRANSMISSIONMAP_UV `+n.transmissionMapUv:``,n.thicknessMapUv?`#define THICKNESSMAP_UV `+n.thicknessMapUv:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexNormals?`#define HAS_NORMAL`:``,n.vertexColors?`#define USE_COLOR`:``,n.vertexAlphas?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.flatShading?`#define FLAT_SHADED`:``,n.skinning?`#define USE_SKINNING`:``,n.morphTargets?`#define USE_MORPHTARGETS`:``,n.morphNormals&&n.flatShading===!1?`#define USE_MORPHNORMALS`:``,n.morphColors?`#define USE_MORPHCOLORS`:``,n.morphTargetsCount>0?`#define MORPHTARGETS_TEXTURE_STRIDE `+n.morphTextureStride:``,n.morphTargetsCount>0?`#define MORPHTARGETS_COUNT `+n.morphTargetsCount:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.sizeAttenuation?`#define USE_SIZEATTENUATION`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 modelMatrix;`,`uniform mat4 modelViewMatrix;`,`uniform mat4 projectionMatrix;`,`uniform mat4 viewMatrix;`,`uniform mat3 normalMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,`#ifdef USE_INSTANCING`,`	attribute mat4 instanceMatrix;`,`#endif`,`#ifdef USE_INSTANCING_COLOR`,`	attribute vec3 instanceColor;`,`#endif`,`#ifdef USE_INSTANCING_MORPH`,`	uniform sampler2D morphTexture;`,`#endif`,`attribute vec3 position;`,`attribute vec3 normal;`,`attribute vec2 uv;`,`#ifdef USE_UV1`,`	attribute vec2 uv1;`,`#endif`,`#ifdef USE_UV2`,`	attribute vec2 uv2;`,`#endif`,`#ifdef USE_UV3`,`	attribute vec2 uv3;`,`#endif`,`#ifdef USE_TANGENT`,`	attribute vec4 tangent;`,`#endif`,`#if defined( USE_COLOR_ALPHA )`,`	attribute vec4 color;`,`#elif defined( USE_COLOR )`,`	attribute vec3 color;`,`#endif`,`#ifdef USE_SKINNING`,`	attribute vec4 skinIndex;`,`	attribute vec4 skinWeight;`,`#endif`,`
`].filter(S1).join(`
`),g=[i0(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.alphaToCoverage?`#define ALPHA_TO_COVERAGE`:``,n.map?`#define USE_MAP`:``,n.matcap?`#define USE_MATCAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+l:``,n.envMap?`#define `+u:``,n.envMap?`#define `+d:``,n.envMapPMREM?`#define ENVMAP_MAX_LOD `+n.envMapMaxLod+`.0`:``,n.envMapPMREM?`#define ENVMAP_SIZE `+n.envMapSize+`.0`:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.packedNormalMap?`#define USE_PACKED_NORMALMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoat?`#define USE_CLEARCOAT`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughness?`#define USE_DIFFUSE_ROUGHNESS`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.dispersion?`#define USE_DISPERSION`:``,n.retroreflection?`#define USE_RETROREFLECTION`:``,n.iridescence?`#define USE_IRIDESCENCE`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaTest?`#define USE_ALPHATEST`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.sheen?`#define USE_SHEEN`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexColors||n.instancingColor?`#define USE_COLOR`:``,n.vertexAlphas||n.batchingColor?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.gradientMap?`#define USE_GRADIENTMAP`:``,n.flatShading?`#define FLAT_SHADED`:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.premultipliedAlpha?`#define PREMULTIPLIED_ALPHA`:``,n.decodeVideoTexture?`#define DECODE_VIDEO_TEXTURE`:``,n.decodeVideoTextureEmissive?`#define DECODE_VIDEO_TEXTURE_EMISSIVE`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 viewMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,n.toneMapping===0?``:`#define TONE_MAPPING`,n.toneMapping===0?``:mm.tonemapping_pars_fragment,n.toneMapping===0?``:function(e,t){let n=v1[t];return n===void 0?(Et(`WebGLProgram: Unsupported toneMapping:`,t),`vec3 toneMapping( vec3 color ) { return LinearToneMapping( color ); }`):`vec3 toneMapping( vec3 color ) { return `+n+`ToneMapping( color ); }`}(`toneMapping`,n.toneMapping),n.dithering?`#define DITHERING`:``,n.opaque?`#define OPAQUE`:``,mm.colorspace_pars_fragment,function(e,t){let n=g1(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( ${n[0]} * value.rgb, value.a ) );`,`}`].join(`
`)}(`linearToOutputTexel`,n.outputColorSpace),(Cn.getLuminanceCoefficients(y1),[`float luminance( const in vec3 rgb ) {`,`	const vec3 weights = vec3( ${y1.x.toFixed(4)}, ${y1.y.toFixed(4)}, ${y1.z.toFixed(4)} );`,`	return dot( weights, rgb );`,`}`].join(`
`)),n.useDepthPacking?`#define DEPTH_PACKING `+n.depthPacking:``,`
`].filter(S1).join(`
`)),o=E1(o),o=C1(o,n),o=w1(o,n),s=E1(s),s=C1(s,n),s=w1(s,n),o=n0(o),s=n0(s),n.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,h=[f,`#define attribute in`,`#define varying out`,`#define texture2D texture`].join(`
`)+`
`+h,g=[`#define varying in`,n.glslVersion===`300 es`?``:`layout(location = 0) out highp vec4 pc_fragColor;`,n.glslVersion===`300 es`?``:`#define gl_FragColor pc_fragColor`,`#define gl_FragDepthEXT gl_FragDepth`,`#define texture2D texture`,`#define textureCube texture`,`#define texture2DProj textureProj`,`#define texture2DLodEXT textureLod`,`#define texture2DProjLodEXT textureProjLod`,`#define textureCubeLodEXT textureLod`,`#define texture2DGradEXT textureGrad`,`#define texture2DProjGradEXT textureProjGrad`,`#define textureCubeGradEXT textureGrad`].join(`
`)+`
`+g);let v=_+h+o,y=_+g+s,b=d1(i,i.VERTEX_SHADER,v),x=d1(i,i.FRAGMENT_SHADER,y);i.attachShader(m,b),i.attachShader(m,x),n.index0AttributeName===void 0?n.hasPositionAttribute===!0&&i.bindAttribLocation(m,0,`position`):i.bindAttribLocation(m,0,n.index0AttributeName),i.linkProgram(m);function S(t){if(e.debug.checkShaderErrors){let n=i.getProgramInfoLog(m)||``,r=i.getShaderInfoLog(b)||``,a=i.getShaderInfoLog(x)||``,o=n.trim(),s=r.trim(),c=a.trim(),l=!0,u=!0;if(i.getProgramParameter(m,i.LINK_STATUS)===!1){if(l=!1,typeof e.debug.onShaderError==`function`)e.debug.onShaderError(i,m,b,x);else{let e=_1(i,b,`vertex`),n=_1(i,x,`fragment`);R(`WebGLProgram: Shader Error `+i.getError()+` - VALIDATE_STATUS `+i.getProgramParameter(m,i.VALIDATE_STATUS)+`

Material Name: `+t.name+`
Material Type: `+t.type+`

Program Info Log: `+o+`
`+e+`
`+n)}}else o===``?(s===``||c===``)&&(u=!1):Et(`WebGLProgram: Program Info Log:`,o);u&&(t.diagnostics={runnable:l,programLog:o,vertexShader:{log:s,prefix:h},fragmentShader:{log:c,prefix:g}})}i.deleteShader(b),i.deleteShader(x),C=new u1(i,m),w=x1(i,m)}let C;this.getUniforms=function(){return C===void 0&&S(this),C};let w;this.getAttributes=function(){return w===void 0&&S(this),w};let T=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return T===!1&&(T=i.getProgramParameter(m,f1)),T},this.destroy=function(){r.releaseStatesOfProgram(this),i.deleteProgram(m),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=p1++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=b,this.fragmentShader=x,this}var l0=0,u0=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(n)===!1&&(r.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let e of t)e.usedTimes--,e.usedTimes===0&&this.shaderCache.delete(e.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new d0(e),t.set(e,n)),n}},d0=class{constructor(e){this.id=l0++,this.code=e,this.usedTimes=0}};function f0(e,t,n,r,i,a){let o=new Cr,s=new u0,c=new Set,l=[],u=new Map,d=r.logarithmicDepthBuffer,f={MeshDepthMaterial:`depth`,MeshDistanceMaterial:`distance`,MeshNormalMaterial:`normal`,MeshBasicMaterial:`basic`,MeshLambertMaterial:`lambert`,MeshPhongMaterial:`phong`,MeshToonMaterial:`toon`,MeshStandardMaterial:`physical`,MeshPhysicalMaterial:`physical`,MeshMatcapMaterial:`matcap`,LineBasicMaterial:`basic`,LineDashedMaterial:`dashed`,PointsMaterial:`points`,ShadowMaterial:`shadow`,SpriteMaterial:`sprite`};function p(e){return c.add(e),e===0?`uv`:`uv${e}`}function m(e,t){e.push(t.precision),e.push(t.outputColorSpace),e.push(t.envMapMode),e.push(t.envMapPMREM),e.push(t.envMapMaxLod),e.push(t.envMapSize),e.push(t.mapUv),e.push(t.alphaMapUv),e.push(t.lightMapUv),e.push(t.aoMapUv),e.push(t.bumpMapUv),e.push(t.normalMapUv),e.push(t.displacementMapUv),e.push(t.emissiveMapUv),e.push(t.metalnessMapUv),e.push(t.roughnessMapUv),e.push(t.anisotropyMapUv),e.push(t.clearcoatMapUv),e.push(t.clearcoatNormalMapUv),e.push(t.clearcoatRoughnessMapUv),e.push(t.diffuseRoughnessMapUv),e.push(t.iridescenceMapUv),e.push(t.iridescenceThicknessMapUv),e.push(t.sheenColorMapUv),e.push(t.sheenRoughnessMapUv),e.push(t.specularMapUv),e.push(t.specularColorMapUv),e.push(t.specularIntensityMapUv),e.push(t.transmissionMapUv),e.push(t.thicknessMapUv),e.push(t.combine),e.push(t.fogExp2),e.push(t.sizeAttenuation),e.push(t.morphTargetsCount),e.push(t.numSunLights),e.push(t.numDirLights),e.push(t.numPointLights),e.push(t.numSpotLights),e.push(t.numSpotLightMaps),e.push(t.numHemiLights),e.push(t.numRectAreaLights),e.push(t.numSunLightShadows),e.push(t.numDirLightShadows),e.push(t.numPointLightShadows),e.push(t.numSpotLightShadows),e.push(t.numSpotLightShadowsWithMaps),e.push(t.numLightProbeGrids),e.push(t.shadowMapType),e.push(t.toneMapping),e.push(t.numClippingPlanes),e.push(t.numClipIntersection),e.push(t.depthPacking)}function h(e,t){o.disableAll(),t.instancing&&o.enable(0),t.instancingColor&&o.enable(1),t.instancingMorph&&o.enable(2),t.matcap&&o.enable(3),t.envMap&&o.enable(4),t.normalMapObjectSpace&&o.enable(5),t.normalMapTangentSpace&&o.enable(6),t.clearcoat&&o.enable(7),t.iridescence&&o.enable(8),t.alphaTest&&o.enable(9),t.vertexColors&&o.enable(10),t.vertexAlphas&&o.enable(11),t.vertexUv1s&&o.enable(12),t.vertexUv2s&&o.enable(13),t.vertexUv3s&&o.enable(14),t.vertexTangents&&o.enable(15),t.anisotropy&&o.enable(16),t.alphaHash&&o.enable(17),t.batching&&o.enable(18),t.dispersion&&o.enable(19),t.retroreflection&&o.enable(24),t.diffuseRoughness&&o.enable(25),t.batchingColor&&o.enable(20),t.gradientMap&&o.enable(21),t.packedNormalMap&&o.enable(22),t.vertexNormals&&o.enable(23),e.push(o.mask),o.disableAll(),t.fog&&o.enable(0),t.useFog&&o.enable(1),t.flatShading&&o.enable(2),t.logarithmicDepthBuffer&&o.enable(3),t.reversedDepthBuffer&&o.enable(4),t.skinning&&o.enable(5),t.morphTargets&&o.enable(6),t.morphNormals&&o.enable(7),t.morphColors&&o.enable(8),t.premultipliedAlpha&&o.enable(9),t.shadowMapEnabled&&o.enable(10),t.doubleSided&&o.enable(11),t.flipSided&&o.enable(12),t.useDepthPacking&&o.enable(13),t.dithering&&o.enable(14),t.transmission&&o.enable(15),t.sheen&&o.enable(16),t.opaque&&o.enable(17),t.pointsUvs&&o.enable(18),t.decodeVideoTexture&&o.enable(19),t.decodeVideoTextureEmissive&&o.enable(20),t.alphaToCoverage&&o.enable(21),t.numLightProbeGrids>0&&o.enable(22),t.hasPositionAttribute&&o.enable(23),e.push(o.mask)}return{getParameters:function(i,o,l,u,m,h){var g;let _=u.fog,v=m.geometry,y=i.isMeshStandardMaterial||i.isMeshLambertMaterial||i.isMeshPhongMaterial?u.environment:null,b=i.isMeshStandardMaterial||i.isMeshLambertMaterial&&!i.envMap||i.isMeshPhongMaterial&&!i.envMap,x=t.get(i.envMap||y,b),S=f[i.type],C=r.precision;i.precision!==null&&(C=r.getMaxPrecision(i.precision))!==i.precision&&Et(`WebGLProgram.getParameters:`,i.precision,`not supported, using`,C,`instead.`);let w=v.morphAttributes.position||v.morphAttributes.normal||v.morphAttributes.color,T=w===void 0?0:w.length,E=0,D,O,k,A;if(v.morphAttributes.position!==void 0&&(E=1),v.morphAttributes.normal!==void 0&&(E=2),v.morphAttributes.color!==void 0&&(E=3),S){let e=Em[S];D=e.vertexShader,O=e.fragmentShader}else{D=i.vertexShader,O=i.fragmentShader;let e=s.getVertexShaderStage(i),t=s.getFragmentShaderStage(i);s.update(i,e,t),k=e.id,A=t.id}let ee=e.getRenderTarget(),j=e.state.buffers.depth.getReversed(),M=m.isInstancedMesh===!0,N=m.isBatchedMesh===!0,P=!!i.map,F=!!i.matcap,te=!!x,ne=te&&x.isPMREMTexture===!0,re=!!i.aoMap,ie=!!i.lightMap,ae=!!i.bumpMap&&i.wireframe===!1,oe=!!i.normalMap,se=!!i.displacementMap,ce=!!i.emissiveMap,le=!!i.metalnessMap,ue=!!i.roughnessMap,de=i.anisotropy>0,fe=i.clearcoat>0,pe=i.diffuseRoughness>0,me=i.dispersion>0,he=i.retroreflectivity>0,ge=i.iridescence>0,_e=i.sheen>0,ve=i.transmission>0,ye=de&&!!i.anisotropyMap,be=fe&&!!i.clearcoatMap,xe=fe&&!!i.clearcoatNormalMap,Se=fe&&!!i.clearcoatRoughnessMap,Ce=pe&&!!i.diffuseRoughnessMap,we=ge&&!!i.iridescenceMap,Te=ge&&!!i.iridescenceThicknessMap,Ee=_e&&!!i.sheenColorMap,et=_e&&!!i.sheenRoughnessMap,tt=!!i.specularMap,nt=!!i.specularColorMap,rt=!!i.specularIntensityMap,it=ve&&!!i.transmissionMap,at=ve&&!!i.thicknessMap,ot=!!i.gradientMap,I=!!i.alphaMap,st=i.alphaTest>0,ct=!!i.alphaHash,lt=!!i.extensions,L=0;i.toneMapped&&(ee===null||ee.isXRRenderTarget===!0)&&(L=e.toneMapping);let ut=ne?x.isCompressedCubeTexture?x.image[0].mipmaps:x.mipmaps:null,dt={shaderID:S,shaderType:i.type,shaderName:i.name,vertexShader:D,fragmentShader:O,defines:i.defines,customVertexShaderID:k,customFragmentShaderID:A,isRawShaderMaterial:i.isRawShaderMaterial===!0,glslVersion:i.glslVersion,precision:C,batching:N,batchingColor:N&&m._colorsTexture!==null,instancing:M,instancingColor:M&&m.instanceColor!==null,instancingMorph:M&&m.morphTexture!==null,outputColorSpace:ee===null?e.outputColorSpace:ee.isXRRenderTarget===!0?ee.texture.colorSpace:Cn.workingColorSpace,alphaToCoverage:!!i.alphaToCoverage,map:P,matcap:F,envMap:te,envMapMode:te&&x.mapping,envMapPMREM:ne,envMapMaxLod:ne?ut.length-1:null,envMapSize:ne?ut[0].width:null,aoMap:re,lightMap:ie,bumpMap:ae,normalMap:oe,displacementMap:se,emissiveMap:ce,normalMapObjectSpace:oe&&i.normalMapType===1,normalMapTangentSpace:oe&&i.normalMapType===0,packedNormalMap:oe&&i.normalMapType===0&&((g=i.normalMap.format)===1030||g===37490||g===36285),metalnessMap:le,roughnessMap:ue,anisotropy:de,anisotropyMap:ye,clearcoat:fe,clearcoatMap:be,clearcoatNormalMap:xe,clearcoatRoughnessMap:Se,diffuseRoughness:pe,diffuseRoughnessMap:Ce,dispersion:me,retroreflection:he,iridescence:ge,iridescenceMap:we,iridescenceThicknessMap:Te,sheen:_e,sheenColorMap:Ee,sheenRoughnessMap:et,specularMap:tt,specularColorMap:nt,specularIntensityMap:rt,transmission:ve,transmissionMap:it,thicknessMap:at,gradientMap:ot,opaque:i.transparent===!1&&i.blending===1&&i.alphaToCoverage===!1,alphaMap:I,alphaTest:st,alphaHash:ct,combine:i.combine,mapUv:P&&p(i.map.channel),aoMapUv:re&&p(i.aoMap.channel),lightMapUv:ie&&p(i.lightMap.channel),bumpMapUv:ae&&p(i.bumpMap.channel),normalMapUv:oe&&p(i.normalMap.channel),displacementMapUv:se&&p(i.displacementMap.channel),emissiveMapUv:ce&&p(i.emissiveMap.channel),metalnessMapUv:le&&p(i.metalnessMap.channel),roughnessMapUv:ue&&p(i.roughnessMap.channel),anisotropyMapUv:ye&&p(i.anisotropyMap.channel),clearcoatMapUv:be&&p(i.clearcoatMap.channel),clearcoatNormalMapUv:xe&&p(i.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Se&&p(i.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:Ce&&p(i.diffuseRoughnessMap.channel),iridescenceMapUv:we&&p(i.iridescenceMap.channel),iridescenceThicknessMapUv:Te&&p(i.iridescenceThicknessMap.channel),sheenColorMapUv:Ee&&p(i.sheenColorMap.channel),sheenRoughnessMapUv:et&&p(i.sheenRoughnessMap.channel),specularMapUv:tt&&p(i.specularMap.channel),specularColorMapUv:nt&&p(i.specularColorMap.channel),specularIntensityMapUv:rt&&p(i.specularIntensityMap.channel),transmissionMapUv:it&&p(i.transmissionMap.channel),thicknessMapUv:at&&p(i.thicknessMap.channel),alphaMapUv:I&&p(i.alphaMap.channel),vertexTangents:!!v.attributes.tangent&&(oe||de),vertexNormals:!!v.attributes.normal,vertexColors:i.vertexColors,vertexAlphas:i.vertexColors===!0&&!!v.attributes.color&&v.attributes.color.itemSize===4,pointsUvs:m.isPoints===!0&&!!v.attributes.uv&&(P||I),fog:!!_,useFog:i.fog===!0,fogExp2:!!_&&_.isFogExp2,flatShading:i.wireframe===!1&&(i.flatShading===!0||v.attributes.normal===void 0&&oe===!1&&(i.isMeshLambertMaterial||i.isMeshPhongMaterial||i.isMeshStandardMaterial||i.isMeshPhysicalMaterial)),sizeAttenuation:i.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:j,skinning:m.isSkinnedMesh===!0,hasPositionAttribute:v.attributes.position!==void 0,morphTargets:v.morphAttributes.position!==void 0,morphNormals:v.morphAttributes.normal!==void 0,morphColors:v.morphAttributes.color!==void 0,morphTargetsCount:T,morphTextureStride:E,numSunLights:o.sun.length,numDirLights:o.directional.length,numPointLights:o.point.length,numSpotLights:o.spot.length,numSpotLightMaps:o.spotLightMap.length,numRectAreaLights:o.rectArea.length,numHemiLights:o.hemi.length,numSunLightShadows:o.sunShadowMap.length,numDirLightShadows:o.directionalShadowMap.length,numPointLightShadows:o.pointShadowMap.length,numSpotLightShadows:o.spotShadowMap.length,numSpotLightShadowsWithMaps:o.numSpotLightShadowsWithMaps,numLightProbeGrids:h.filter(e=>e.texture!==null).length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:i.dithering,shadowMapEnabled:e.shadowMap.enabled&&l.length>0,shadowMapType:e.shadowMap.type,toneMapping:L,decodeVideoTexture:P&&i.map.isVideoTexture===!0&&Cn.getTransfer(i.map.colorSpace)===`srgb`,decodeVideoTextureEmissive:ce&&i.emissiveMap.isVideoTexture===!0&&Cn.getTransfer(i.emissiveMap.colorSpace)===`srgb`,premultipliedAlpha:i.premultipliedAlpha,doubleSided:i.side===2,flipSided:i.side===1,useDepthPacking:i.depthPacking>=0,depthPacking:i.depthPacking||0,index0AttributeName:i.index0AttributeName,extensionClipCullDistance:lt&&i.extensions.clipCullDistance===!0&&n.has(`WEBGL_clip_cull_distance`),extensionMultiDraw:(lt&&i.extensions.multiDraw===!0||N)&&n.has(`WEBGL_multi_draw`),rendererExtensionParallelShaderCompile:n.has(`KHR_parallel_shader_compile`),customProgramCacheKey:i.customProgramCacheKey()};return dt.vertexUv1s=c.has(1),dt.vertexUv2s=c.has(2),dt.vertexUv3s=c.has(3),c.clear(),dt},getProgramCacheKey:function(e){let t=[];if(e.shaderID?t.push(e.shaderID):(t.push(e.customVertexShaderID),t.push(e.customFragmentShaderID)),e.defines!==void 0)for(let n in e.defines)t.push(n),t.push(e.defines[n]);return e.isRawShaderMaterial===!1&&(m(t,e),h(t,e)),t.push(e.customProgramCacheKey),t.join()},getUniforms:function(e){let t=f[e.type],n;if(t){let e=Em[t];n=Cd.clone(e.uniforms)}else n=e.uniforms;return n},acquireProgram:function(t,n){let r=u.get(n);return r===void 0?(r=new c0(e,n,t,i),l.push(r),u.set(n,r)):++r.usedTimes,r},releaseProgram:function(e){if(--e.usedTimes===0){let t=l.indexOf(e);l[t]=l[l.length-1],l.pop(),u.delete(e.cacheKey),e.destroy()}},releaseShaderCache:function(e){s.remove(e)},programs:l,dispose:function(){s.dispose()}}}function p0(){let e=new WeakMap;return{has:function(t){return e.has(t)},get:function(t){let n=e.get(t);return n===void 0&&(n={},e.set(t,n)),n},remove:function(t){e.delete(t)},update:function(t,n,r){e.get(t)[n]=r},dispose:function(){e=new WeakMap}}}function m0(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.material.id===t.material.id?e.materialVariant===t.materialVariant?e.z===t.z?e.id-t.id:e.z-t.z:e.materialVariant-t.materialVariant:e.material.id-t.material.id:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function h0(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.z===t.z?e.id-t.id:t.z-e.z:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function g0(){let e=[],t=0,n=[],r=[],i=[];function a(e){let t=0;return e.isInstancedMesh&&(t+=2),e.isSkinnedMesh&&(t+=1),t}function o(n,r,i,o,s,c){let l=e[t];return l===void 0?(l={id:n.id,object:n,geometry:r,material:i,materialVariant:a(n),groupOrder:o,renderOrder:n.renderOrder,z:s,group:c},e[t]=l):(l.id=n.id,l.object=n,l.geometry=r,l.material=i,l.materialVariant=a(n),l.groupOrder=o,l.renderOrder=n.renderOrder,l.z=s,l.group=c),t++,l}return{opaque:n,transmissive:r,transparent:i,init:function(){t=0,n.length=0,r.length=0,i.length=0},push:function(e,t,a,s,c,l,u){u.reversedDepth===!0&&(c=-c);let d=o(e,t,a,s,c,l);a.transmission>0?r.push(d):a.transparent===!0?i.push(d):n.push(d)},unshift:function(e,t,a,s,c,l){let u=o(e,t,a,s,c,l);a.transmission>0?r.unshift(u):a.transparent===!0?i.unshift(u):n.unshift(u)},finish:function(){for(let n=t,r=e.length;n<r;n++){let t=e[n];if(t.id===null)break;t.id=null,t.object=null,t.geometry=null,t.material=null,t.group=null}},sort:function(e,t){n.length>1&&n.sort(e||m0),r.length>1&&r.sort(t||h0),i.length>1&&i.sort(t||h0)}}}function _0(){let e=new WeakMap;return{get:function(t,n){let r=e.get(t),i;return r===void 0?(i=new g0,e.set(t,[i])):n>=r.length?(i=new g0,r.push(i)):i=r[n],i},dispose:function(){e=new WeakMap}}}function v0(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:n={direction:new B,color:new V};break;case`SpotLight`:n={position:new B,direction:new B,color:new V,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case`PointLight`:n={position:new B,color:new V,distance:0,decay:0};break;case`HemisphereLight`:n={direction:new B,skyColor:new V,groundColor:new V};break;case`RectAreaLight`:n={color:new V,position:new B,halfWidth:new B,halfHeight:new B}}return e[t.id]=n,n}}}function y0(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:case`SpotLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new z};break;case`PointLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new z,shadowCameraNear:1,shadowCameraFar:1e3}}return e[t.id]=n,n}}}var b0=0;function x0(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+ +!!t.map-!!e.map}function S0(e){let t=new v0,n=y0(),r={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},i=new B,a=new fr,o=new fr;return{setup:function(i){let a=0,o=0,s=0,c=0,l=0,u=0,d=0,f=0,p=0,m=0,h=0,g=0,_=0,v=0,y=0,b=0;i.sort(x0);for(let e=0,x=i.length;e<x;e++){let x=i[e],S=x.color,C=x.intensity,w=x.distance,T=null;if(x.shadow&&x.shadow.map&&(T=x.shadow.map.texture.format===1030?x.shadow.map.texture:x.shadow.map.depthTexture||x.shadow.map.texture),x.isAmbientLight)a+=S.r*C,o+=S.g*C,s+=S.b*C;else if(x.isSunLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize.copy(e.mapSize).multiply(e.getFrameExtents()),r.sunShadow[l]=t,r.sunShadowMap[l]=T;let i=e.getViewportCount();for(let t=0;t<i;t++)r.sunShadowMatrix[u+t]=e.getMatrix(t),r.sunShadowCascade[u+t]=e._cascadeData[t];u+=i,l++}r.sun[c]=e,c++}else if(x.isDirectionalLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,r.directionalShadow[d]=t,r.directionalShadowMap[d]=T,r.directionalShadowMatrix[d]=x.shadow.matrix,g++}r.directional[d]=e,d++}else if(x.isSpotLight){let e=t.get(x);e.position.setFromMatrixPosition(x.matrixWorld),e.color.copy(S).multiplyScalar(C),e.distance=w,e.coneCos=Math.cos(x.angle),e.penumbraCos=Math.cos(x.angle*(1-x.penumbra)),e.decay=x.decay,r.spot[p]=e;let i=x.shadow;if(x.map&&(r.spotLightMap[y]=x.map,y++,i.updateMatrices(x),x.castShadow&&b++),r.spotLightMatrix[p]=i.matrix,x.castShadow){let e=n.get(x);e.shadowIntensity=i.intensity,e.shadowBias=i.bias,e.shadowNormalBias=i.normalBias,e.shadowRadius=i.radius,e.shadowMapSize=i.mapSize,r.spotShadow[p]=e,r.spotShadowMap[p]=T,v++}p++}else if(x.isRectAreaLight){let e=t.get(x);e.color.copy(S).multiplyScalar(C),e.halfWidth.set(x.width*.5,0,0),e.halfHeight.set(0,x.height*.5,0),r.rectArea[m]=e,m++}else if(x.isPointLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),e.distance=x.distance,e.decay=x.decay,x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,t.shadowCameraNear=e.camera.near,t.shadowCameraFar=e.camera.far,r.pointShadow[f]=t,r.pointShadowMap[f]=T,r.pointShadowMatrix[f]=x.shadow.matrix,_++}r.point[f]=e,f++}else if(x.isHemisphereLight){let e=t.get(x);e.skyColor.copy(x.color).multiplyScalar(C),e.groundColor.copy(x.groundColor).multiplyScalar(C),r.hemi[h]=e,h++}}m>0&&(e.has(`OES_texture_float_linear`)===!0?(r.rectAreaLTC1=U.LTC_FLOAT_1,r.rectAreaLTC2=U.LTC_FLOAT_2):(r.rectAreaLTC1=U.LTC_HALF_1,r.rectAreaLTC2=U.LTC_HALF_2)),r.ambient[0]=a,r.ambient[1]=o,r.ambient[2]=s;let x=r.hash;(x.sunLength!==c||x.directionalLength!==d||x.pointLength!==f||x.spotLength!==p||x.rectAreaLength!==m||x.hemiLength!==h||x.numSunShadows!==l||x.numDirectionalShadows!==g||x.numPointShadows!==_||x.numSpotShadows!==v||x.numSpotMaps!==y)&&(r.sun.length=c,r.directional.length=d,r.spot.length=p,r.rectArea.length=m,r.point.length=f,r.hemi.length=h,r.sunShadow.length=l,r.sunShadowMap.length=l,r.sunShadowMatrix.length=u,r.sunShadowCascade.length=u,r.directionalShadow.length=g,r.directionalShadowMap.length=g,r.directionalShadowMatrix.length=g,r.pointShadow.length=_,r.pointShadowMap.length=_,r.pointShadowMatrix.length=_,r.spotShadow.length=v,r.spotShadowMap.length=v,r.spotLightMatrix.length=v+y-b,r.spotLightMap.length=y,r.numSpotLightShadowsWithMaps=b,x.sunLength=c,x.directionalLength=d,x.pointLength=f,x.spotLength=p,x.rectAreaLength=m,x.hemiLength=h,x.numSunShadows=l,x.numDirectionalShadows=g,x.numPointShadows=_,x.numSpotShadows=v,x.numSpotMaps=y,r.version=b0++)},setupView:function(e,t){let n=0,s=0,c=0,l=0,u=0,d=0,f=t.matrixWorldInverse;for(let t=0,p=e.length;t<p;t++){let p=e[t];if(p.isSunLight){let e=r.sun[n];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),n++}else if(p.isDirectionalLight){let e=r.directional[s];e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),s++}else if(p.isSpotLight){let e=r.spot[l];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),l++}else if(p.isRectAreaLight){let e=r.rectArea[u];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),o.identity(),a.copy(p.matrixWorld),a.premultiply(f),o.extractRotation(a),e.halfWidth.set(p.width*.5,0,0),e.halfHeight.set(0,p.height*.5,0),e.halfWidth.applyMatrix4(o),e.halfHeight.applyMatrix4(o),u++}else if(p.isPointLight){let e=r.point[c];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),c++}else if(p.isHemisphereLight){let e=r.hemi[d];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),d++}}},state:r}}function C0(e){let t=new S0(e),n=[],r=[],i=[],a={lightsArray:n,shadowsArray:r,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:function(e){a.camera=e,n.length=0,r.length=0,i.length=0},state:a,setupLights:function(){t.setup(n),i.sort((e,t)=>e.priority-t.priority||e.id-t.id)},setupLightsView:function(e){t.setupView(n,e)},pushLight:function(e){e.isLightProbeGrid?i.push(e):n.push(e)},pushShadow:function(e){r.push(e)}}}function w0(e){let t=new WeakMap;return{get:function(n,r=0){let i=t.get(n),a;return i===void 0?(a=new C0(e),t.set(n,[a])):r>=i.length?(a=new C0(e),i.push(a)):a=i[r],a},dispose:function(){t=new WeakMap}}}var T0=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,E0=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution, 0.0 ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution, 0.0 ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,ev=[new B(1,0,0),new B(-1,0,0),new B(0,1,0),new B(0,-1,0),new B(0,0,1),new B(0,0,-1)],tv=[new B(0,-1,0),new B(0,-1,0),new B(0,0,1),new B(0,0,-1),new B(0,-1,0),new B(0,-1,0)],nv=new fr,rv=new B,iv=new B;function av(e,t,n){let i=new pc,a=new z,s=new z,c=new sr,l=new rf,u=new af,d={},f=n.maxTextureSize,p={0:1,1:0,2:2},_=new Ed({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new z},radius:{value:4}},vertexShader:T0,fragmentShader:E0}),v=_.clone();v.defines.HORIZONTAL_PASS=1;let y=new So;y.setAttribute(`position`,new io(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let b=new H(y,_),x=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let S=this.type;this.render=function(t,n,l){if(x.enabled===!1||x.autoUpdate===!1&&x.needsUpdate===!1||t.length===0)return;this.type===2&&(Et(`WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead.`),this.type=1);let u=e.getRenderTarget(),d=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),_=e.state;_.setBlending(0),_.buffers.depth.getReversed()===!0?_.buffers.color.setClear(0,0,0,0):_.buffers.color.setClear(1,1,1,1),_.buffers.depth.setTest(!0),_.setScissorTest(!1);let v=S!==this.type;v&&n.traverse(function(e){e.material&&(Array.isArray(e.material)?e.material.forEach(e=>e.needsUpdate=!0):e.material.needsUpdate=!0)});for(let u=0,d=t.length;u<d;u++){let d=t[u],p=d.shadow;if(p===void 0){Et(`WebGLShadowMap:`,d,`has no shadow.`);continue}if(p.autoUpdate===!1&&p.needsUpdate===!1)continue;a.copy(p.mapSize);let y=p.getFrameExtents();a.multiply(y),s.copy(p.mapSize),(a.x>f||a.y>f)&&(a.x>f&&(s.x=Math.floor(f/y.x),a.x=s.x*y.x,p.mapSize.x=s.x),a.y>f&&(s.y=Math.floor(f/y.y),a.y=s.y*y.y,p.mapSize.y=s.y));let b=e.state.buffers.depth.getReversed();if(p.camera._reversedDepth=b,p.map===null||v===!0){if(p.map!==null&&(p.map.depthTexture!==null&&(p.map.depthTexture.dispose(),p.map.depthTexture=null),p.map.dispose()),this.type===3){if(d.isPointLight){Et(`WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.`);continue}p.map=new lr(a.x,a.y,{format:k,type:g,minFilter:o,magFilter:o,generateMipmaps:!1}),p.map.texture.name=d.name+`.shadowMap`,p.map.depthTexture=new vc(a.x,a.y,h),p.map.depthTexture.name=d.name+`.shadowMapDepth`,p.map.depthTexture.format=T,p.map.depthTexture.compareFunction=null,p.map.depthTexture.minFilter=r,p.map.depthTexture.magFilter=r}else d.isPointLight?(p.map=new hm(a.x),p.map.depthTexture=new yc(a.x,m)):(p.map=new lr(a.x,a.y),p.map.depthTexture=new vc(a.x,a.y,m)),p.map.depthTexture.name=d.name+`.shadowMap`,p.map.depthTexture.format=T,this.type===1?(p.map.depthTexture.compareFunction=b?518:515,p.map.depthTexture.minFilter=o,p.map.depthTexture.magFilter=o):(p.map.depthTexture.compareFunction=null,p.map.depthTexture.minFilter=r,p.map.depthTexture.magFilter=r);p.camera.updateProjectionMatrix()}p.map.isWebGLCubeRenderTarget!==!0&&(p.map.width!==a.x||p.map.height!==a.y)&&p.map.setSize(a.x,a.y);let x=p.map.isWebGLCubeRenderTarget?6:p.getViewportCount();d.isPointLight!==!0&&p.updateMatrices(d,l);let S=p.camera.layers.mask&0xfffffffe?p.camera.layers:l.layers;for(let t=0;t<x;t++){let r=p.getCamera(t);if(d.isPointLight){let e=p.camera,n=p.matrix,r=d.distance||e.far;r!==e.far&&(e.far=r,e.updateProjectionMatrix()),rv.setFromMatrixPosition(d.matrixWorld),e.position.copy(rv),iv.copy(e.position),iv.add(ev[t]),e.up.copy(tv[t]),e.lookAt(iv),e.updateMatrixWorld(),n.makeTranslation(-rv.x,-rv.y,-rv.z),nv.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),p._frustum.setFromProjectionMatrix(nv,e.coordinateSystem,e.reversedDepth)}if(p.map.isWebGLCubeRenderTarget)e.setRenderTarget(p.map,t),e.clear();else{t===0&&(e.setRenderTarget(p.map),e.clear());let n=p.getViewport(t);c.set(s.x*n.x,s.y*n.y,s.x*n.z,s.y*n.w),_.viewport(c)}i=p.getFrustum(t),E(n,l,r,d,S,this.type)}p.isPointLightShadow!==!0&&this.type===3&&C(p,l),p.needsUpdate=!1}S=this.type,x.needsUpdate=!1,e.setRenderTarget(u,d,p)};function C(n,r){let i=t.update(b);_.defines.VSM_SAMPLES!==n.blurSamples&&(_.defines.VSM_SAMPLES=n.blurSamples,v.defines.VSM_SAMPLES=n.blurSamples,_.needsUpdate=!0,v.needsUpdate=!0),n.mapPass===null?n.mapPass=new lr(a.x,a.y,{format:k,type:g}):(n.mapPass.width!==n.map.width||n.mapPass.height!==n.map.height)&&n.mapPass.setSize(n.map.width,n.map.height),_.uniforms.shadow_pass.value=n.map.depthTexture,_.uniforms.resolution.value.set(n.map.width,n.map.height),_.uniforms.radius.value=n.radius,e.setRenderTarget(n.mapPass),e.clear(),e.renderBufferDirect(r,null,i,_,b,null),v.uniforms.shadow_pass.value=n.mapPass.texture,v.uniforms.resolution.value.set(n.map.width,n.map.height),v.uniforms.radius.value=n.radius,e.setRenderTarget(n.map),e.clear(),e.renderBufferDirect(r,null,i,v,b,null)}function w(t,n,r,i){let a=null,o=r.isPointLight===!0?t.customDistanceMaterial:t.customDepthMaterial;if(o!==void 0)a=o;else if(a=r.isPointLight===!0?u:l,e.localClippingEnabled&&n.clipShadows===!0&&Array.isArray(n.clippingPlanes)&&n.clippingPlanes.length!==0||n.displacementMap&&n.displacementScale!==0||n.alphaMap&&n.alphaTest>0||n.map&&n.alphaTest>0||n.alphaToCoverage===!0){let e=a.uuid,t=n.uuid,r=d[e];r===void 0&&(r={},d[e]=r);let i=r[t];i===void 0&&(i=a.clone(),r[t]=i,n.addEventListener(`dispose`,D)),a=i}if(a.visible=n.visible,a.wireframe=n.wireframe,i===3?a.side=n.shadowSide===null?n.side:n.shadowSide:a.side=n.shadowSide===null?p[n.side]:n.shadowSide,a.alphaMap=n.alphaMap,a.alphaTest=n.alphaToCoverage===!0?.5:n.alphaTest,a.map=n.map,a.clipShadows=n.clipShadows,a.clippingPlanes=n.clippingPlanes,a.clipIntersection=n.clipIntersection,a.displacementMap=n.displacementMap,a.displacementScale=n.displacementScale,a.displacementBias=n.displacementBias,a.wireframeLinewidth=n.wireframeLinewidth,a.linewidth=n.linewidth,r.isPointLight===!0&&a.isMeshDistanceMaterial===!0){let t=e.properties.get(a);t.light=r}return a}function E(n,r,a,o,s,c){if(n.visible===!1)return;if(n.layers.test(s)&&(n.isMesh||n.isLine||n.isPoints)&&(n.castShadow||n.receiveShadow&&c===3)&&(!n.frustumCulled||n.intersectsFrustum(i))){n.modelViewMatrix.multiplyMatrices(a.matrixWorldInverse,n.matrixWorld);let i=t.update(n),s=n.material;if(Array.isArray(s)){let t=i.groups;for(let l=0,u=t.length;l<u;l++){let u=t[l],d=s[u.materialIndex];if(d&&d.visible){let t=w(n,d,o,c);n.onBeforeShadow(e,n,r,a,i,t,u),e.renderBufferDirect(a,null,i,t,n,u),n.onAfterShadow(e,n,r,a,i,t,u)}}}else if(s.visible){let t=w(n,s,o,c);n.onBeforeShadow(e,n,r,a,i,t,null),e.renderBufferDirect(a,null,i,t,n,null),n.onAfterShadow(e,n,r,a,i,t,null)}}let l=n.children;for(let e=0,t=l.length;e<t;e++)E(l[e],r,a,o,s,c)}function D(e){e.target.removeEventListener(`dispose`,D);for(let t in d){let n=d[t],r=e.target.uuid;r in n&&(n[r].dispose(),delete n[r])}}}function ov(e,t){let n=new function(){let t=!1,n=new sr,r=null,i=new sr(0,0,0,0);return{setMask:function(n){r!==n&&!t&&(e.colorMask(n,n,n,n),r=n)},setLocked:function(e){t=e},setClear:function(t,r,a,o,s){s===!0&&(t*=o,r*=o,a*=o),n.set(t,r,a,o),i.equals(n)===!1&&(e.clearColor(t,r,a,o),i.copy(n))},reset:function(){t=!1,r=null,i.set(-1,0,0,0)}}},r=new function(){let n=!1,r=!1,i=null,a=null,o=null;return{setReversed:function(e){if(r!==e){let n=t.get(`EXT_clip_control`);e?n.clipControlEXT(n.LOWER_LEFT_EXT,n.ZERO_TO_ONE_EXT):n.clipControlEXT(n.LOWER_LEFT_EXT,n.NEGATIVE_ONE_TO_ONE_EXT),r=e;let i=o;o=null,this.setClear(i)}},getReversed:function(){return r},setTest:function(t){t?ae(e.DEPTH_TEST):oe(e.DEPTH_TEST)},setMask:function(t){i!==t&&!n&&(e.depthMask(t),i=t)},setFunc:function(t){if(r&&(t=nn[t]),a!==t){switch(t){case 0:e.depthFunc(e.NEVER);break;case 1:e.depthFunc(e.ALWAYS);break;case 2:e.depthFunc(e.LESS);break;case 3:e.depthFunc(e.LEQUAL);break;case 4:e.depthFunc(e.EQUAL);break;case 5:e.depthFunc(e.GEQUAL);break;case 6:e.depthFunc(e.GREATER);break;case 7:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}a=t}},setLocked:function(e){n=e},setClear:function(t){o!==t&&(o=t,r&&(t=1-t),e.clearDepth(t))},reset:function(){n=!1,i=null,a=null,o=null,r=!1}}},i=new function(){let t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null;return{setTest:function(n){t||(n?ae(e.STENCIL_TEST):oe(e.STENCIL_TEST))},setMask:function(r){n!==r&&!t&&(e.stencilMask(r),n=r)},setFunc:function(t,n,o){(r!==t||i!==n||a!==o)&&(e.stencilFunc(t,n,o),r=t,i=n,a=o)},setOp:function(t,n,r){(o!==t||s!==n||c!==r)&&(e.stencilOp(t,n,r),o=t,s=n,c=r)},setLocked:function(e){t=e},setClear:function(t){l!==t&&(e.clearStencil(t),l=t)},reset:function(){t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null}}},a={},o=new WeakMap,s={},c={},l={},u=new WeakMap,d=[],f=null,p=!1,m=null,h=null,g=null,_=null,v=null,y=null,b=null,x=new V(0,0,0),S=0,C=!1,w=null,T=null,E=null,D=null,O=null,k=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),A=!1,ee=0,j=e.getParameter(e.VERSION);j.indexOf(`WebGL`)===-1?j.indexOf(`OpenGL ES`)!==-1&&(ee=parseFloat(/^OpenGL ES (\d)/.exec(j)[1]),A=ee>=2):(ee=parseFloat(/^WebGL (\d)/.exec(j)[1]),A=ee>=1);let M=null,N={},P=e.getParameter(e.SCISSOR_BOX),F=e.getParameter(e.VIEWPORT),te=new sr().fromArray(P),ne=new sr().fromArray(F);function re(t,n,r,i){let a=new Uint8Array(4),o=e.createTexture();e.bindTexture(t,o),e.texParameteri(t,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(t,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let o=0;o<r;o++)t===e.TEXTURE_3D||t===e.TEXTURE_2D_ARRAY?e.texImage3D(n,0,e.RGBA,1,1,i,0,e.RGBA,e.UNSIGNED_BYTE,a):e.texImage2D(n+o,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,a);return o}let ie={};ie[e.TEXTURE_2D]=re(e.TEXTURE_2D,e.TEXTURE_2D,1),ie[e.TEXTURE_CUBE_MAP]=re(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),ie[e.TEXTURE_2D_ARRAY]=re(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),ie[e.TEXTURE_3D]=re(e.TEXTURE_3D,e.TEXTURE_3D,1,1),n.setClear(0,0,0,1),r.setClear(1),i.setClear(0),ae(e.DEPTH_TEST),r.setFunc(3),ue(!1),de(1),ae(e.CULL_FACE),le(0);function ae(t){s[t]!==!0&&(e.enable(t),s[t]=!0)}function oe(t){s[t]!==!1&&(e.disable(t),s[t]=!1)}let se={100:e.FUNC_ADD,101:e.FUNC_SUBTRACT,102:e.FUNC_REVERSE_SUBTRACT};se[103]=e.MIN,se[104]=e.MAX;let ce={200:e.ZERO,201:e.ONE,202:e.SRC_COLOR,204:e.SRC_ALPHA,210:e.SRC_ALPHA_SATURATE,208:e.DST_COLOR,206:e.DST_ALPHA,203:e.ONE_MINUS_SRC_COLOR,205:e.ONE_MINUS_SRC_ALPHA,209:e.ONE_MINUS_DST_COLOR,207:e.ONE_MINUS_DST_ALPHA,211:e.CONSTANT_COLOR,212:e.ONE_MINUS_CONSTANT_COLOR,213:e.CONSTANT_ALPHA,214:e.ONE_MINUS_CONSTANT_ALPHA};function le(t,n,r,i,a,o,s,c,l,u){if(t===0)p===!0&&(oe(e.BLEND),p=!1);else if(p===!1&&(ae(e.BLEND),p=!0),t!==5){if(t!==m||u!==C){if((h!==100||v!==100)&&(e.blendEquation(e.FUNC_ADD),h=100,v=100),u)switch(t){case 1:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFunc(e.ONE,e.ONE);break;case 3:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case 4:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:R(`WebGLState: Invalid blending: `,t)}else switch(t){case 1:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case 3:R(`WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true`);break;case 4:R(`WebGLState: MultiplyBlending requires material.premultipliedAlpha = true`);break;default:R(`WebGLState: Invalid blending: `,t)}g=null,_=null,y=null,b=null,x.set(0,0,0),S=0,m=t,C=u}}else a||=n,o||=r,s||=i,(n!==h||a!==v)&&(e.blendEquationSeparate(se[n],se[a]),h=n,v=a),(r!==g||i!==_||o!==y||s!==b)&&(e.blendFuncSeparate(ce[r],ce[i],ce[o],ce[s]),g=r,_=i,y=o,b=s),(c.equals(x)===!1||l!==S)&&(e.blendColor(c.r,c.g,c.b,l),x.copy(c),S=l),m=t,C=!1}function ue(t){w!==t&&(t?e.frontFace(e.CW):e.frontFace(e.CCW),w=t)}function de(t){t===0?oe(e.CULL_FACE):(ae(e.CULL_FACE),t!==T&&(t===1?e.cullFace(e.BACK):t===2?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))),T=t}function fe(t,n,i){t?(ae(e.POLYGON_OFFSET_FILL),(D!==n||O!==i)&&(D=n,O=i,r.getReversed()&&(n=-n,i=-i),e.polygonOffset(n,i))):oe(e.POLYGON_OFFSET_FILL)}return{buffers:{color:n,depth:r,stencil:i},enable:ae,disable:oe,bindFramebuffer:function(t,n){return t===e.FRAMEBUFFER?l[e.DRAW_FRAMEBUFFER]===n&&l[e.READ_FRAMEBUFFER]===n?!1:(e.bindFramebuffer(e.FRAMEBUFFER,n),l[e.DRAW_FRAMEBUFFER]=n,l[e.READ_FRAMEBUFFER]=n,!0):l[t]!==n&&(e.bindFramebuffer(t,n),l[t]=n,!0)},getBoundFramebuffer:function(t){return t===e.FRAMEBUFFER&&(t=e.DRAW_FRAMEBUFFER),l[t]||null},drawBuffers:function(t,n){let r=d,i=!1;if(t){(r=u.get(n))===void 0&&(r=[],u.set(n,r));let a=t.textures;if(r.length!==a.length||r[0]!==e.COLOR_ATTACHMENT0){for(let t=0,n=a.length;t<n;t++)r[t]=e.COLOR_ATTACHMENT0+t;r.length=a.length,i=!0}}else r[0]!==e.BACK&&(r[0]=e.BACK,i=!0);i&&e.drawBuffers(r)},useProgram:function(t){return f!==t&&(e.useProgram(t),f=t,!0)},setBlending:le,setMaterial:function(t,a){t.side===2?oe(e.CULL_FACE):ae(e.CULL_FACE);let o=t.side===1;a&&(o=!o),ue(o),t.blending===1&&t.transparent===!1?le(0):le(t.blending,t.blendEquation,t.blendSrc,t.blendDst,t.blendEquationAlpha,t.blendSrcAlpha,t.blendDstAlpha,t.blendColor,t.blendAlpha,t.premultipliedAlpha),r.setFunc(t.depthFunc),r.setTest(t.depthTest),r.setMask(t.depthWrite),n.setMask(t.colorWrite);let s=t.stencilWrite;i.setTest(s),s&&(i.setMask(t.stencilWriteMask),i.setFunc(t.stencilFunc,t.stencilRef,t.stencilFuncMask),i.setOp(t.stencilFail,t.stencilZFail,t.stencilZPass)),fe(t.polygonOffset,t.polygonOffsetFactor,t.polygonOffsetUnits),t.alphaToCoverage===!0?ae(e.SAMPLE_ALPHA_TO_COVERAGE):oe(e.SAMPLE_ALPHA_TO_COVERAGE)},setFlipSided:ue,setCullFace:de,setLineWidth:function(t){t!==E&&(A&&e.lineWidth(t),E=t)},setPolygonOffset:fe,setScissorTest:function(t){t?ae(e.SCISSOR_TEST):oe(e.SCISSOR_TEST)},activeTexture:function(t){t===void 0&&(t=e.TEXTURE0+k-1),M!==t&&(e.activeTexture(t),M=t)},bindTexture:function(t,n,r){r===void 0&&(r=M===null?e.TEXTURE0+k-1:M);let i=N[r];i===void 0&&(i={type:void 0,texture:void 0},N[r]=i),(i.type!==t||i.texture!==n)&&(M!==r&&(e.activeTexture(r),M=r),e.bindTexture(t,n||ie[t]),i.type=t,i.texture=n)},unbindTexture:function(){let t=N[M];t!==void 0&&t.type!==void 0&&(e.bindTexture(t.type,null),t.type=void 0,t.texture=void 0)},compressedTexImage2D:function(){try{e.compressedTexImage2D(...arguments)}catch(e){R(`WebGLState:`,e)}},compressedTexImage3D:function(){try{e.compressedTexImage3D(...arguments)}catch(e){R(`WebGLState:`,e)}},texImage2D:function(){try{e.texImage2D(...arguments)}catch(e){R(`WebGLState:`,e)}},texImage3D:function(){try{e.texImage3D(...arguments)}catch(e){R(`WebGLState:`,e)}},pixelStorei:function(t,n){c[t]!==n&&(e.pixelStorei(t,n),c[t]=n)},getParameter:function(t){return c[t]===void 0?e.getParameter(t):c[t]},updateUBOMapping:function(t,n){let r=o.get(n);r===void 0&&(r=new WeakMap,o.set(n,r));let i=r.get(t);i===void 0&&(i=e.getUniformBlockIndex(n,t.name),e.uniformBlockBinding(n,i,i),r.set(t,i))},uniformBlockBinding:function(t,n,r){let i=o.get(n).get(t);a[i]!==r&&(e.bindBufferBase(e.UNIFORM_BUFFER,i,r),a[i]=r)},texStorage2D:function(){try{e.texStorage2D(...arguments)}catch(e){R(`WebGLState:`,e)}},texStorage3D:function(){try{e.texStorage3D(...arguments)}catch(e){R(`WebGLState:`,e)}},texSubImage2D:function(){try{e.texSubImage2D(...arguments)}catch(e){R(`WebGLState:`,e)}},texSubImage3D:function(){try{e.texSubImage3D(...arguments)}catch(e){R(`WebGLState:`,e)}},compressedTexSubImage2D:function(){try{e.compressedTexSubImage2D(...arguments)}catch(e){R(`WebGLState:`,e)}},compressedTexSubImage3D:function(){try{e.compressedTexSubImage3D(...arguments)}catch(e){R(`WebGLState:`,e)}},scissor:function(t){te.equals(t)===!1&&(e.scissor(t.x,t.y,t.z,t.w),te.copy(t))},viewport:function(t){ne.equals(t)===!1&&(e.viewport(t.x,t.y,t.z,t.w),ne.copy(t))},reset:function(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),r.setReversed(!1),e.clearDepth(1),e.stencilMask(0xffffffff),e.stencilFunc(e.ALWAYS,0,0xffffffff),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),s={},c={},M=null,N={},l={},a={},u=new WeakMap,d=[],f=null,p=!1,m=null,h=null,g=null,_=null,v=null,y=null,b=null,x=new V(0,0,0),S=0,C=!1,w=null,T=null,E=null,D=null,O=null,te.set(0,0,e.canvas.width,e.canvas.height),ne.set(0,0,e.canvas.width,e.canvas.height),n.reset(),r.reset(),i.reset()}}}function sv(l,u,d,f,p,m,h){let g=u.has(`WEBGL_multisampled_render_to_texture`)?u.get(`WEBGL_multisampled_render_to_texture`):null,_=typeof navigator>`u`?!1:/OculusBrowser/g.test(navigator.userAgent),v=new z,y=new WeakMap,b=new Set,x,S=new WeakMap,C=new Set,w=new FinalizationRegistry(e=>C.delete(e)),T=!1;try{T=typeof OffscreenCanvas<`u`&&new OffscreenCanvas(1,1).getContext(`2d`)!==null}catch{}function D(e,t){return T?new OffscreenCanvas(e,t):xt(`canvas`)}function O(e,t,n){let r=1,i=nt(e);if((i.width>n||i.height>n)&&(r=n/Math.max(i.width,i.height)),r<1){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap||typeof VideoFrame<`u`&&e instanceof VideoFrame){let n=Math.floor(r*i.width),a=Math.floor(r*i.height);x===void 0&&(x=D(n,a));let o=t?D(n,a):x;return o.width=n,o.height=a,o.getContext(`2d`).drawImage(e,0,0,n,a),Et(`WebGLRenderer: Texture has been resized from (`+i.width+`x`+i.height+`) to (`+n+`x`+a+`).`),o}return`data`in e&&Et(`WebGLRenderer: Image in DataTexture is too big (`+i.width+`x`+i.height+`).`),e}return e}function k(e){return e.type===1015&&(u.has(`OES_texture_float_linear`)===!1||u.has(`EXT_color_buffer_float`)===!1)?!1:e.generateMipmaps}function A(e){l.generateMipmap(e)}function ee(e){return e.isWebGLCubeRenderTarget?l.TEXTURE_CUBE_MAP:e.isWebGL3DRenderTarget?l.TEXTURE_3D:e.isWebGLArrayRenderTarget||e.isCompressedArrayTexture?l.TEXTURE_2D_ARRAY:l.TEXTURE_2D}function j(e,t,n,r,i,a=!1){if(e!==null){if(l[e]!==void 0)return l[e];Et(`WebGLRenderer: Attempt to use non-existing WebGL internal format '`+e+`'`)}let o;r&&((o=u.get(`EXT_texture_norm16`))||Et(`WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension`));let s=t;if(t===l.RED&&(n===l.FLOAT&&(s=l.R32F),n===l.HALF_FLOAT&&(s=l.R16F),n===l.UNSIGNED_BYTE&&(s=l.R8),n===l.UNSIGNED_SHORT&&o&&(s=o.R16_EXT),n===l.SHORT&&o&&(s=o.R16_SNORM_EXT)),t===l.RED_INTEGER&&(n===l.UNSIGNED_BYTE&&(s=l.R8UI),n===l.UNSIGNED_SHORT&&(s=l.R16UI),n===l.UNSIGNED_INT&&(s=l.R32UI),n===l.BYTE&&(s=l.R8I),n===l.SHORT&&(s=l.R16I),n===l.INT&&(s=l.R32I)),t===l.RG&&(n===l.FLOAT&&(s=l.RG32F),n===l.HALF_FLOAT&&(s=l.RG16F),n===l.UNSIGNED_BYTE&&(s=l.RG8),n===l.UNSIGNED_SHORT&&o&&(s=o.RG16_EXT),n===l.SHORT&&o&&(s=o.RG16_SNORM_EXT)),t===l.RG_INTEGER&&(n===l.UNSIGNED_BYTE&&(s=l.RG8UI),n===l.UNSIGNED_SHORT&&(s=l.RG16UI),n===l.UNSIGNED_INT&&(s=l.RG32UI),n===l.BYTE&&(s=l.RG8I),n===l.SHORT&&(s=l.RG16I),n===l.INT&&(s=l.RG32I)),t===l.RGB_INTEGER&&(n===l.UNSIGNED_BYTE&&(s=l.RGB8UI),n===l.UNSIGNED_SHORT&&(s=l.RGB16UI),n===l.UNSIGNED_INT&&(s=l.RGB32UI),n===l.BYTE&&(s=l.RGB8I),n===l.SHORT&&(s=l.RGB16I),n===l.INT&&(s=l.RGB32I)),t===l.RGBA_INTEGER&&(n===l.UNSIGNED_BYTE&&(s=l.RGBA8UI),n===l.UNSIGNED_SHORT&&(s=l.RGBA16UI),n===l.UNSIGNED_INT&&(s=l.RGBA32UI),n===l.BYTE&&(s=l.RGBA8I),n===l.SHORT&&(s=l.RGBA16I),n===l.INT&&(s=l.RGBA32I)),t===l.RGB&&(n===l.UNSIGNED_SHORT&&o&&(s=o.RGB16_EXT),n===l.SHORT&&o&&(s=o.RGB16_SNORM_EXT),n===l.UNSIGNED_INT_5_9_9_9_REV&&(s=l.RGB9_E5),n===l.UNSIGNED_INT_10F_11F_11F_REV&&(s=l.R11F_G11F_B10F)),t===l.RGBA){let e=a?pt:Cn.getTransfer(i);n===l.FLOAT&&(s=l.RGBA32F),n===l.HALF_FLOAT&&(s=l.RGBA16F),n===l.UNSIGNED_BYTE&&(s=e===`srgb`?l.SRGB8_ALPHA8:l.RGBA8),n===l.UNSIGNED_SHORT&&o&&(s=o.RGBA16_EXT),n===l.SHORT&&o&&(s=o.RGBA16_SNORM_EXT),n===l.UNSIGNED_SHORT_4_4_4_4&&(s=l.RGBA4),n===l.UNSIGNED_SHORT_5_5_5_1&&(s=l.RGB5_A1)}return(s===l.R16F||s===l.R32F||s===l.RG16F||s===l.RG32F||s===l.RGBA16F||s===l.RGBA32F)&&u.get(`EXT_color_buffer_float`),s}function M(e,t){let n;return e?t===null||t===1014||t===1020?n=l.DEPTH24_STENCIL8:t===1015?n=l.DEPTH32F_STENCIL8:t===1012&&(n=l.DEPTH24_STENCIL8,Et(`DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.`)):t===null||t===1014||t===1020?n=l.DEPTH_COMPONENT24:t===1015?n=l.DEPTH_COMPONENT32F:t===1012&&(n=l.DEPTH_COMPONENT16),n}function N(e,t){return k(e)===!0||e.isFramebufferTexture&&e.minFilter!==1003&&e.minFilter!==1006?Math.log2(Math.max(t.width,t.height))+1:e.mipmaps.length>0?e.mipmaps.length:e.isCompressedTexture&&Array.isArray(e.image)?t.mipmaps.length:1}function P(e){let t=new WeakRef(e);f.get(e).__ref=t,C.add(t),w.register(e,t,t)}function F(e){let t=f.get(e).__ref;t!==void 0&&(C.delete(t),w.unregister(t))}function te(e){re(e.target)}function ne(e){ie(e.target)}function re(e){e.removeEventListener(`dispose`,te),F(e),ae(e),e.isVideoTexture&&y.delete(e),e.isHTMLTexture&&b.delete(e)}function ie(e){e.removeEventListener(`dispose`,ne),F(e),se(e)}function ae(e){let t=f.get(e);if(t.__webglInit===void 0)return;let n=e.source,r=S.get(n);if(r){let i=r[t.__cacheKey];i.usedTimes--,i.usedTimes===0&&oe(e),Object.keys(r).length===0&&S.delete(n)}f.remove(e)}function oe(e){let t=f.get(e);l.deleteTexture(t.__webglTexture);let n=e.source,r=S.get(n);delete r[t.__cacheKey],h.memory.textures--}function se(e){let t=f.get(e);t.__depthDisposeCallback&&t.__depthDisposeCallback();let n=e.depthTexture;if(n&&n.renderTarget===e&&re(n),e.isWebGLCubeRenderTarget)for(let e=0;e<6;e++){if(Array.isArray(t.__webglFramebuffer[e]))for(let n=0;n<t.__webglFramebuffer[e].length;n++)l.deleteFramebuffer(t.__webglFramebuffer[e][n]);else l.deleteFramebuffer(t.__webglFramebuffer[e]);t.__webglDepthbuffer&&l.deleteRenderbuffer(t.__webglDepthbuffer[e])}else{if(Array.isArray(t.__webglFramebuffer))for(let e=0;e<t.__webglFramebuffer.length;e++)l.deleteFramebuffer(t.__webglFramebuffer[e]);else l.deleteFramebuffer(t.__webglFramebuffer);if(t.__webglDepthbuffer&&l.deleteRenderbuffer(t.__webglDepthbuffer),t.__webglMultisampledFramebuffer&&l.deleteFramebuffer(t.__webglMultisampledFramebuffer),t.__webglColorRenderbuffer)for(let e=0;e<t.__webglColorRenderbuffer.length;e++)t.__webglColorRenderbuffer[e]&&l.deleteRenderbuffer(t.__webglColorRenderbuffer[e]);t.__webglDepthRenderbuffer&&l.deleteRenderbuffer(t.__webglDepthRenderbuffer)}let r=e.textures;for(let e=0,t=r.length;e<t;e++){let t=f.get(r[e]);t.__webglTexture&&(l.deleteTexture(t.__webglTexture),h.memory.textures--),f.remove(r[e])}f.remove(e)}let ce=0;function le(e){let t=[];return t.push(e.wrapS),t.push(e.wrapT),t.push(e.wrapR||0),t.push(e.magFilter),t.push(e.minFilter),t.push(e.anisotropy),t.push(e.internalFormat),t.push(e.format),t.push(e.type),t.push(e.generateMipmaps),t.push(e.mipmapsAutoUpdate),t.push(e.premultiplyAlpha),t.push(e.flipY),t.push(e.unpackAlignment),t.push(e.colorSpace),t.join()}function ue(e,t){let n=f.get(e);if(e.isVideoTexture&&function(e){let t=h.render.frame;y.get(e)!==t&&(y.set(e,t),e.update())}(e),e.isRenderTargetTexture===!1&&e.isExternalTexture!==!0&&e.version>0&&n.__version!==e.version){let r=e.image;if(r===null)Et(`WebGLRenderer: Texture marked for update but no image data found.`);else if(r.complete===!1)Et(`WebGLRenderer: Texture marked for update but image is incomplete`);else{ye(n,e,t);return}}else e.isExternalTexture&&(n.__webglTexture=e.sourceTexture?e.sourceTexture:null);d.bindTexture(l.TEXTURE_2D,n.__webglTexture,l.TEXTURE0+t)}function de(e,t){let n=f.get(e);e.version>0&&n.__version!==e.version?be(n,e,t):d.bindTexture(l.TEXTURE_CUBE_MAP,n.__webglTexture,l.TEXTURE0+t)}let fe={[e]:l.REPEAT,[t]:l.CLAMP_TO_EDGE,[n]:l.MIRRORED_REPEAT},pe={[r]:l.NEAREST,[i]:l.NEAREST_MIPMAP_NEAREST,[a]:l.NEAREST_MIPMAP_LINEAR,[o]:l.LINEAR,[s]:l.LINEAR_MIPMAP_NEAREST,[c]:l.LINEAR_MIPMAP_LINEAR},me={512:l.NEVER,519:l.ALWAYS,513:l.LESS,515:l.LEQUAL,514:l.EQUAL,518:l.GEQUAL,516:l.GREATER,517:l.NOTEQUAL};function he(e,t){let n=t.magFilter,a=t.minFilter;if(t.type===1015&&t.format!==1026&&t.format!==1027&&u.has(`OES_texture_float_linear`)===!1&&((n!==1003||a!==1003&&a!==1004)&&en(`WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering.`),n=r,a=a!==1003&&a!==1006&&t.mipmaps.length>0?i:r),l.texParameteri(e,l.TEXTURE_WRAP_S,fe[t.wrapS]),l.texParameteri(e,l.TEXTURE_WRAP_T,fe[t.wrapT]),(e===l.TEXTURE_3D||e===l.TEXTURE_2D_ARRAY)&&l.texParameteri(e,l.TEXTURE_WRAP_R,fe[t.wrapR]),l.texParameteri(e,l.TEXTURE_MAG_FILTER,pe[n]),l.texParameteri(e,l.TEXTURE_MIN_FILTER,pe[a]),t.compareFunction&&(l.texParameteri(e,l.TEXTURE_COMPARE_MODE,l.COMPARE_REF_TO_TEXTURE),l.texParameteri(e,l.TEXTURE_COMPARE_FUNC,me[t.compareFunction])),u.has(`EXT_texture_filter_anisotropic`)===!0){if(t.magFilter===1003||t.minFilter!==1005&&t.minFilter!==1008||t.type===1015&&u.has(`OES_texture_float_linear`)===!1)return;if(t.anisotropy>1||f.get(t).__currentAnisotropy){let n=u.get(`EXT_texture_filter_anisotropic`);l.texParameterf(e,n.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(t.anisotropy,p.getMaxAnisotropy())),f.get(t).__currentAnisotropy=t.anisotropy}}}function ge(e,t){let n=!1;e.__webglInit===void 0&&(e.__webglInit=!0,t.addEventListener(`dispose`,te),P(t));let r=t.source,i=S.get(r);i===void 0&&(i={},S.set(r,i));let a=le(t);if(a!==e.__cacheKey){i[a]===void 0&&(i[a]={texture:l.createTexture(),usedTimes:0},h.memory.textures++,n=!0),i[a].usedTimes++;let r=i[e.__cacheKey];r!==void 0&&(i[e.__cacheKey].usedTimes--,r.usedTimes===0&&oe(t)),e.__cacheKey=a,e.__webglTexture=i[a].texture}return n}function _e(e,t,n){return Math.floor(Math.floor(e/n)/t)}function ve(e,t,n,r){let i=e.updateRanges;if(i.length===0)d.texSubImage2D(l.TEXTURE_2D,0,0,0,t.width,t.height,n,r,t.data);else{i.sort((e,t)=>e.start-t.start);let a=0;for(let e=1;e<i.length;e++){let n=i[a],r=i[e],o=n.start+n.count,s=_e(r.start,t.width,4),c=_e(n.start,t.width,4);r.start<=o+1&&s===c&&_e(r.start+r.count-1,t.width,4)===s?n.count=Math.max(n.count,r.start+r.count-n.start):(++a,i[a]=r)}i.length=a+1;let o=d.getParameter(l.UNPACK_ROW_LENGTH),s=d.getParameter(l.UNPACK_SKIP_PIXELS),c=d.getParameter(l.UNPACK_SKIP_ROWS);d.pixelStorei(l.UNPACK_ROW_LENGTH,t.width);for(let e=0,a=i.length;e<a;e++){let a=i[e],o=Math.floor(a.start/4),s=Math.ceil(a.count/4),c=o%t.width,u=Math.floor(o/t.width),f=s;d.pixelStorei(l.UNPACK_SKIP_PIXELS,c),d.pixelStorei(l.UNPACK_SKIP_ROWS,u),d.texSubImage2D(l.TEXTURE_2D,0,c,u,f,1,n,r,t.data)}e.clearUpdateRanges(),d.pixelStorei(l.UNPACK_ROW_LENGTH,o),d.pixelStorei(l.UNPACK_SKIP_PIXELS,s),d.pixelStorei(l.UNPACK_SKIP_ROWS,c)}}function ye(e,t,n){let r=l.TEXTURE_2D;(t.isDataArrayTexture||t.isCompressedArrayTexture)&&(r=l.TEXTURE_2D_ARRAY),t.isData3DTexture&&(r=l.TEXTURE_3D);let i=ge(e,t),a=t.source;d.bindTexture(r,e.__webglTexture,l.TEXTURE0+n);let o=f.get(a);if(a.version!==o.__version||i===!0){if(d.activeTexture(l.TEXTURE0+n),!(typeof ImageBitmap<`u`&&t.image instanceof ImageBitmap)){let e=Cn.getPrimaries(Cn.workingColorSpace),n=t.colorSpace===``?null:Cn.getPrimaries(t.colorSpace),r=t.colorSpace===``||e===n?l.NONE:l.BROWSER_DEFAULT_WEBGL;d.pixelStorei(l.UNPACK_FLIP_Y_WEBGL,t.flipY),d.pixelStorei(l.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),d.pixelStorei(l.UNPACK_COLORSPACE_CONVERSION_WEBGL,r)}d.pixelStorei(l.UNPACK_ALIGNMENT,t.unpackAlignment);let s=O(t.image,!1,p.maxTextureSize);s=tt(t,s);let c=m.convert(t.format,t.colorSpace),u=m.convert(t.type),f=j(t.internalFormat,c,u,t.normalized,t.colorSpace,t.isVideoTexture);he(r,t);let h,g=t.mipmaps,_=t.isVideoTexture!==!0,v=o.__version===void 0||i===!0,y=a.dataReady,x=N(t,s);if(t.isDepthTexture)f=M(t.format===E,t.type),v&&(_?d.texStorage2D(l.TEXTURE_2D,1,f,s.width,s.height):d.texImage2D(l.TEXTURE_2D,0,f,s.width,s.height,0,c,u,null));else if(t.isDataTexture){if(g.length>0){_&&v&&d.texStorage2D(l.TEXTURE_2D,x,f,g[0].width,g[0].height);for(let e=0,t=g.length;e<t;e++)h=g[e],_?y&&d.texSubImage2D(l.TEXTURE_2D,e,0,0,h.width,h.height,c,u,h.data):d.texImage2D(l.TEXTURE_2D,e,f,h.width,h.height,0,c,u,h.data);t.generateMipmaps=!1}else _?(v&&d.texStorage2D(l.TEXTURE_2D,x,f,s.width,s.height),y&&ve(t,s,c,u)):d.texImage2D(l.TEXTURE_2D,0,f,s.width,s.height,0,c,u,s.data)}else if(t.isCompressedTexture){if(t.isCompressedArrayTexture){_&&v&&d.texStorage3D(l.TEXTURE_2D_ARRAY,x,f,g[0].width,g[0].height,s.depth);for(let e=0,n=g.length;e<n;e++)if(h=g[e],t.format!==1023){if(c!==null){if(_){if(y){if(t.layerUpdates.size>0){let n=um(h.width,h.height,t.format,t.type);for(let r of t.layerUpdates){let t=h.data.subarray(r*n/h.data.BYTES_PER_ELEMENT,(r+1)*n/h.data.BYTES_PER_ELEMENT);d.compressedTexSubImage3D(l.TEXTURE_2D_ARRAY,e,0,0,r,h.width,h.height,1,c,t)}}else d.compressedTexSubImage3D(l.TEXTURE_2D_ARRAY,e,0,0,0,h.width,h.height,s.depth,c,h.data)}}else d.compressedTexImage3D(l.TEXTURE_2D_ARRAY,e,f,h.width,h.height,s.depth,0,h.data,0,0)}else Et(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`)}else _?y&&d.texSubImage3D(l.TEXTURE_2D_ARRAY,e,0,0,0,h.width,h.height,s.depth,c,u,h.data):d.texImage3D(l.TEXTURE_2D_ARRAY,e,f,h.width,h.height,s.depth,0,c,u,h.data);t.layerUpdates.size>0&&t.clearLayerUpdates()}else{_&&v&&d.texStorage2D(l.TEXTURE_2D,x,f,g[0].width,g[0].height);for(let e=0,n=g.length;e<n;e++)h=g[e],t.format===1023?_?y&&d.texSubImage2D(l.TEXTURE_2D,e,0,0,h.width,h.height,c,u,h.data):d.texImage2D(l.TEXTURE_2D,e,f,h.width,h.height,0,c,u,h.data):c===null?Et(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`):_?y&&d.compressedTexSubImage2D(l.TEXTURE_2D,e,0,0,h.width,h.height,c,h.data):d.compressedTexImage2D(l.TEXTURE_2D,e,f,h.width,h.height,0,h.data)}}else if(t.isDataArrayTexture){if(_){if(v&&d.texStorage3D(l.TEXTURE_2D_ARRAY,x,f,s.width,s.height,s.depth),y){if(t.layerUpdates.size>0){let e=um(s.width,s.height,t.format,t.type);for(let n of t.layerUpdates){let t=s.data.subarray(n*e/s.data.BYTES_PER_ELEMENT,(n+1)*e/s.data.BYTES_PER_ELEMENT);d.texSubImage3D(l.TEXTURE_2D_ARRAY,0,0,0,n,s.width,s.height,1,c,u,t)}t.clearLayerUpdates()}else d.texSubImage3D(l.TEXTURE_2D_ARRAY,0,0,0,0,s.width,s.height,s.depth,c,u,s.data)}}else d.texImage3D(l.TEXTURE_2D_ARRAY,0,f,s.width,s.height,s.depth,0,c,u,s.data)}else if(t.isData3DTexture)_?(v&&d.texStorage3D(l.TEXTURE_3D,x,f,s.width,s.height,s.depth),y&&d.texSubImage3D(l.TEXTURE_3D,0,0,0,0,s.width,s.height,s.depth,c,u,s.data)):d.texImage3D(l.TEXTURE_3D,0,f,s.width,s.height,s.depth,0,c,u,s.data);else if(t.isFramebufferTexture){if(v){if(_)d.texStorage2D(l.TEXTURE_2D,x,f,s.width,s.height);else{let e=s.width,t=s.height;for(let n=0;n<x;n++)d.texImage2D(l.TEXTURE_2D,n,f,e,t,0,c,u,null),e>>=1,t>>=1}}}else if(t.isHTMLTexture){if(typeof l.texElementSubImage2D==`function`){let n=l.canvas,r;if(n.getAttribute(`content`)!==`drawable`&&n.setAttribute(`content`,`drawable`),s.hasAttribute(`drawable`)||s.setAttribute(`drawable`,``),s.parentNode!==n){n.appendChild(s),b.add(t),n.onpaint=e=>{let t=e.changedElements;for(let e of b)t.includes(e.image)&&(e.needsUpdate=!0)},n.requestPaint();return}try{r=n.getElementImageDefaultSize(s)}catch(e){if(e.name!==`InvalidStateError`)throw e;n.requestPaint();return}let i=Math.ceil(r.width),a=Math.ceil(r.height);if(i===0||a===0)return;(v||e.__width!==i||e.__height!==a)&&(d.texImage2D(l.TEXTURE_2D,0,l.RGBA8,i,a,0,l.RGBA,l.UNSIGNED_BYTE,null),e.__width=i,e.__height=a),l.texElementSubImage2D(l.TEXTURE_2D,0,0,0,s,{width:i,height:a}),l.texParameteri(l.TEXTURE_2D,l.TEXTURE_MIN_FILTER,l.LINEAR),l.texParameteri(l.TEXTURE_2D,l.TEXTURE_WRAP_S,l.CLAMP_TO_EDGE),l.texParameteri(l.TEXTURE_2D,l.TEXTURE_WRAP_T,l.CLAMP_TO_EDGE)}}else if(g.length>0){if(_&&v){let e=nt(g[0]);d.texStorage2D(l.TEXTURE_2D,x,f,e.width,e.height)}for(let e=0,t=g.length;e<t;e++)h=g[e],_?y&&d.texSubImage2D(l.TEXTURE_2D,e,0,0,c,u,h):d.texImage2D(l.TEXTURE_2D,e,f,c,u,h);t.generateMipmaps=!1}else if(_){if(v){let e=nt(s);d.texStorage2D(l.TEXTURE_2D,x,f,e.width,e.height)}y&&d.texSubImage2D(l.TEXTURE_2D,0,0,0,c,u,s)}else d.texImage2D(l.TEXTURE_2D,0,f,c,u,s);k(t)&&t.mipmapsAutoUpdate===!0&&A(r),o.__version=a.version,t.onUpdate&&t.onUpdate(t)}e.__version=t.version}function be(e,t,n){if(t.image.length!==6)return;let r=ge(e,t),i=t.source;d.bindTexture(l.TEXTURE_CUBE_MAP,e.__webglTexture,l.TEXTURE0+n);let a=f.get(i);if(i.version!==a.__version||r===!0){d.activeTexture(l.TEXTURE0+n);let e=Cn.getPrimaries(Cn.workingColorSpace),o=t.colorSpace===``?null:Cn.getPrimaries(t.colorSpace),s=t.colorSpace===``||e===o?l.NONE:l.BROWSER_DEFAULT_WEBGL;d.pixelStorei(l.UNPACK_FLIP_Y_WEBGL,t.flipY),d.pixelStorei(l.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),d.pixelStorei(l.UNPACK_ALIGNMENT,t.unpackAlignment),d.pixelStorei(l.UNPACK_COLORSPACE_CONVERSION_WEBGL,s);let c=t.isCompressedTexture||t.image[0].isCompressedTexture,u=t.image[0]&&t.image[0].isDataTexture,f=[];for(let e=0;e<6;e++)!c&&!u?f[e]=O(t.image[e],!0,p.maxCubemapSize):f[e]=u?t.image[e].image:t.image[e],f[e]=tt(t,f[e]);let h=f[0],g=m.convert(t.format,t.colorSpace),_=m.convert(t.type),v=j(t.internalFormat,g,_,t.normalized,t.colorSpace),y=t.isVideoTexture!==!0,b=a.__version===void 0||r===!0,x=i.dataReady,S=N(t,h),C;if(he(l.TEXTURE_CUBE_MAP,t),t.isDepthTexture){if(v=M(t.format===E,t.type),b){if(y)d.texStorage2D(l.TEXTURE_CUBE_MAP,1,v,h.width,h.height);else for(let e=0;e<6;e++)d.texImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,0,v,h.width,h.height,0,g,_,null)}}else if(c){y&&b&&d.texStorage2D(l.TEXTURE_CUBE_MAP,S,v,h.width,h.height);for(let e=0;e<6;e++){C=f[e].mipmaps;for(let n=0;n<C.length;n++){let r=C[n];t.format===1023?y?x&&d.texSubImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,n,0,0,r.width,r.height,g,_,r.data):d.texImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,n,v,r.width,r.height,0,g,_,r.data):g===null?Et(`WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()`):y?x&&d.compressedTexSubImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,n,0,0,r.width,r.height,g,r.data):d.compressedTexImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,n,v,r.width,r.height,0,r.data)}}}else{if(C=t.mipmaps,y&&b){C.length>0&&S++;let e=nt(f[0]);d.texStorage2D(l.TEXTURE_CUBE_MAP,S,v,e.width,e.height)}for(let e=0;e<6;e++)if(u){y?x&&d.texSubImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,0,0,0,f[e].width,f[e].height,g,_,f[e].data):d.texImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,0,v,f[e].width,f[e].height,0,g,_,f[e].data);for(let t=0;t<C.length;t++){let n=C[t].image[e].image;y?x&&d.texSubImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,t+1,0,0,n.width,n.height,g,_,n.data):d.texImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,t+1,v,n.width,n.height,0,g,_,n.data)}}else{y?x&&d.texSubImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,0,0,0,g,_,f[e]):d.texImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,0,v,g,_,f[e]);for(let t=0;t<C.length;t++){let n=C[t];y?x&&d.texSubImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,t+1,0,0,g,_,n.image[e]):d.texImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,t+1,v,g,_,n.image[e])}}}k(t)&&t.mipmapsAutoUpdate===!0&&A(l.TEXTURE_CUBE_MAP),a.__version=i.version,t.onUpdate&&t.onUpdate(t)}e.__version=t.version}function xe(e,t,n,r,i,a){let o=m.convert(n.format,n.colorSpace),s=m.convert(n.type),c=j(n.internalFormat,o,s,n.normalized,n.colorSpace),u=f.get(t),p=f.get(n);if(p.__renderTarget=t,!u.__hasExternalTextures){let e=Math.max(1,t.width>>a),n=Math.max(1,t.height>>a);i===l.TEXTURE_3D||i===l.TEXTURE_2D_ARRAY?d.texImage3D(i,a,c,e,n,t.depth,0,o,s,null):d.texImage2D(i,a,c,e,n,0,o,s,null)}d.bindFramebuffer(l.FRAMEBUFFER,e),et(t)?g.framebufferTexture2DMultisampleEXT(l.FRAMEBUFFER,r,i,p.__webglTexture,0,Ee(t)):(i===l.TEXTURE_2D||i>=l.TEXTURE_CUBE_MAP_POSITIVE_X&&i<=l.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&l.framebufferTexture2D(l.FRAMEBUFFER,r,i,p.__webglTexture,a),d.bindFramebuffer(l.FRAMEBUFFER,null)}function Se(e,t,n){if(l.bindRenderbuffer(l.RENDERBUFFER,e),t.depthBuffer){let r=t.depthTexture,i=r&&r.isDepthTexture?r.type:null,a=M(t.stencilBuffer,i),o=t.stencilBuffer?l.DEPTH_STENCIL_ATTACHMENT:l.DEPTH_ATTACHMENT;et(t)?g.renderbufferStorageMultisampleEXT(l.RENDERBUFFER,Ee(t),a,t.width,t.height):n?l.renderbufferStorageMultisample(l.RENDERBUFFER,Ee(t),a,t.width,t.height):l.renderbufferStorage(l.RENDERBUFFER,a,t.width,t.height),l.framebufferRenderbuffer(l.FRAMEBUFFER,o,l.RENDERBUFFER,e)}else{let e=t.textures;for(let r=0;r<e.length;r++){let i=e[r],a=m.convert(i.format,i.colorSpace),o=m.convert(i.type),s=j(i.internalFormat,a,o,i.normalized,i.colorSpace);et(t)?g.renderbufferStorageMultisampleEXT(l.RENDERBUFFER,Ee(t),s,t.width,t.height):n?l.renderbufferStorageMultisample(l.RENDERBUFFER,Ee(t),s,t.width,t.height):l.renderbufferStorage(l.RENDERBUFFER,s,t.width,t.height)}}l.bindRenderbuffer(l.RENDERBUFFER,null)}function Ce(e,t,n){let r=t.isWebGLCubeRenderTarget===!0;if(d.bindFramebuffer(l.FRAMEBUFFER,e),!(t.depthTexture&&t.depthTexture.isDepthTexture))throw Error(`THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.`);let i=f.get(t.depthTexture);i.__renderTarget=t;let a=r?t.depthTexture.image[0]:t.depthTexture.image;i.__webglTexture&&a.width===t.width&&a.height===t.height||(a.width=t.width,a.height=t.height,t.depthTexture.needsUpdate=!0),r?de(t.depthTexture,0):ue(t.depthTexture,0);let o=i.__webglTexture,s=Ee(t),c=r?l.TEXTURE_CUBE_MAP_POSITIVE_X+n:l.TEXTURE_2D,u=t.depthTexture.format===1027?l.DEPTH_STENCIL_ATTACHMENT:l.DEPTH_ATTACHMENT;if(t.depthTexture.format===1026)et(t)?g.framebufferTexture2DMultisampleEXT(l.FRAMEBUFFER,u,c,o,0,s):l.framebufferTexture2D(l.FRAMEBUFFER,u,c,o,0);else if(t.depthTexture.format===1027)et(t)?g.framebufferTexture2DMultisampleEXT(l.FRAMEBUFFER,u,c,o,0,s):l.framebufferTexture2D(l.FRAMEBUFFER,u,c,o,0);else throw Error(`THREE.WebGLTextures: Unknown depthTexture format.`)}function we(e){let t=f.get(e),n=e.isWebGLCubeRenderTarget===!0;if(t.__boundDepthTexture!==e.depthTexture){let n=e.depthTexture;if(t.__depthDisposeCallback&&t.__depthDisposeCallback(),n){let e=()=>{delete t.__boundDepthTexture,delete t.__depthDisposeCallback,n.removeEventListener(`dispose`,e)};n.addEventListener(`dispose`,e),t.__depthDisposeCallback=e}t.__boundDepthTexture=n}if(e.depthTexture&&!t.__autoAllocateDepthBuffer){if(n)for(let n=0;n<6;n++)Ce(t.__webglFramebuffer[n],e,n);else e.texture.mipmaps.length>0?Ce(t.__webglFramebuffer[0],e,0):Ce(t.__webglFramebuffer,e,0)}else if(n){t.__webglDepthbuffer=[];for(let n=0;n<6;n++)if(d.bindFramebuffer(l.FRAMEBUFFER,t.__webglFramebuffer[n]),t.__webglDepthbuffer[n]===void 0)t.__webglDepthbuffer[n]=l.createRenderbuffer(),Se(t.__webglDepthbuffer[n],e,!1);else{let r=e.stencilBuffer?l.DEPTH_STENCIL_ATTACHMENT:l.DEPTH_ATTACHMENT,i=t.__webglDepthbuffer[n];l.bindRenderbuffer(l.RENDERBUFFER,i),l.framebufferRenderbuffer(l.FRAMEBUFFER,r,l.RENDERBUFFER,i)}}else if(e.texture.mipmaps.length>0?d.bindFramebuffer(l.FRAMEBUFFER,t.__webglFramebuffer[0]):d.bindFramebuffer(l.FRAMEBUFFER,t.__webglFramebuffer),t.__webglDepthbuffer===void 0)t.__webglDepthbuffer=l.createRenderbuffer(),Se(t.__webglDepthbuffer,e,!1);else{let n=e.stencilBuffer?l.DEPTH_STENCIL_ATTACHMENT:l.DEPTH_ATTACHMENT,r=t.__webglDepthbuffer;l.bindRenderbuffer(l.RENDERBUFFER,r),l.framebufferRenderbuffer(l.FRAMEBUFFER,n,l.RENDERBUFFER,r)}d.bindFramebuffer(l.FRAMEBUFFER,null)}let Te=[];function Ee(e){return Math.min(p.maxSamples,e.samples)}function et(e){let t=f.get(e);return e.samples>0&&u.has(`WEBGL_multisampled_render_to_texture`)===!0&&t.__useRenderToTexture!==!1}function tt(e,t){let n=e.colorSpace,r=e.format,i=e.type;return e.isCompressedTexture===!0||e.isVideoTexture===!0||n!==`srgb-linear`&&n!==``&&(Cn.getTransfer(n)===`srgb`?(r!==1023||i!==1009)&&Et(`WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.`):R(`WebGLTextures: Unsupported texture color space:`,n)),t}function nt(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement?(v.width=e.naturalWidth||e.width,v.height=e.naturalHeight||e.height):typeof VideoFrame<`u`&&e instanceof VideoFrame?(v.width=e.displayWidth,v.height=e.displayHeight):(v.width=e.width,v.height=e.height),v}this.allocateTextureUnit=function(){let e=ce;return e>=p.maxTextures&&Et(`WebGLTextures: Trying to use `+(e+1)+` texture units while this GPU supports only `+p.maxTextures),ce+=1,e},this.resetTextureUnits=function(){ce=0},this.getTextureUnits=function(){return ce},this.setTextureUnits=function(e){ce=e},this.setTexture2D=ue,this.setTexture2DArray=function(e,t){let n=f.get(e);e.isRenderTargetTexture===!1&&e.version>0&&n.__version!==e.version?ye(n,e,t):(e.isExternalTexture&&(n.__webglTexture=e.sourceTexture?e.sourceTexture:null),d.bindTexture(l.TEXTURE_2D_ARRAY,n.__webglTexture,l.TEXTURE0+t))},this.setTexture3D=function(e,t){let n=f.get(e);e.isRenderTargetTexture===!1&&e.version>0&&n.__version!==e.version?ye(n,e,t):d.bindTexture(l.TEXTURE_3D,n.__webglTexture,l.TEXTURE0+t)},this.setTextureCube=de,this.rebindTextures=function(e,t,n){let r=f.get(e);t!==void 0&&xe(r.__webglFramebuffer,e,e.texture,l.COLOR_ATTACHMENT0,l.TEXTURE_2D,0),n!==void 0&&we(e)},this.setupRenderTarget=function(e){let t=e.texture,n=f.get(e),r=f.get(t);e.addEventListener(`dispose`,ne),P(e);let i=e.textures,a=e.isWebGLCubeRenderTarget===!0,o=i.length>1;if(o||(r.__webglTexture===void 0&&(r.__webglTexture=l.createTexture()),r.__version=t.version,h.memory.textures++),a){n.__webglFramebuffer=[];for(let e=0;e<6;e++)if(t.mipmaps.length>0){n.__webglFramebuffer[e]=[];for(let r=0;r<t.mipmaps.length;r++)n.__webglFramebuffer[e][r]=l.createFramebuffer()}else n.__webglFramebuffer[e]=l.createFramebuffer()}else{if(t.mipmaps.length>0){n.__webglFramebuffer=[];for(let e=0;e<t.mipmaps.length;e++)n.__webglFramebuffer[e]=l.createFramebuffer()}else n.__webglFramebuffer=l.createFramebuffer();if(o)for(let e=0,t=i.length;e<t;e++){let t=f.get(i[e]);t.__webglTexture===void 0&&(t.__webglTexture=l.createTexture(),h.memory.textures++)}if(e.samples>0&&et(e)===!1){n.__webglMultisampledFramebuffer=l.createFramebuffer(),n.__webglColorRenderbuffer=[],d.bindFramebuffer(l.FRAMEBUFFER,n.__webglMultisampledFramebuffer);for(let t=0;t<i.length;t++){let r=i[t];n.__webglColorRenderbuffer[t]=l.createRenderbuffer(),l.bindRenderbuffer(l.RENDERBUFFER,n.__webglColorRenderbuffer[t]);let a=m.convert(r.format,r.colorSpace),o=m.convert(r.type),s=j(r.internalFormat,a,o,r.normalized,r.colorSpace,e.isXRRenderTarget===!0),c=Ee(e);l.renderbufferStorageMultisample(l.RENDERBUFFER,c,s,e.width,e.height),l.framebufferRenderbuffer(l.FRAMEBUFFER,l.COLOR_ATTACHMENT0+t,l.RENDERBUFFER,n.__webglColorRenderbuffer[t])}l.bindRenderbuffer(l.RENDERBUFFER,null),e.depthBuffer&&(n.__webglDepthRenderbuffer=l.createRenderbuffer(),Se(n.__webglDepthRenderbuffer,e,!0)),d.bindFramebuffer(l.FRAMEBUFFER,null)}}if(a){d.bindTexture(l.TEXTURE_CUBE_MAP,r.__webglTexture),he(l.TEXTURE_CUBE_MAP,t);for(let r=0;r<6;r++)if(t.mipmaps.length>0)for(let i=0;i<t.mipmaps.length;i++)xe(n.__webglFramebuffer[r][i],e,t,l.COLOR_ATTACHMENT0,l.TEXTURE_CUBE_MAP_POSITIVE_X+r,i);else xe(n.__webglFramebuffer[r],e,t,l.COLOR_ATTACHMENT0,l.TEXTURE_CUBE_MAP_POSITIVE_X+r,0);k(t)?A(l.TEXTURE_CUBE_MAP):t.mipmaps.length>0&&l.texParameteri(l.TEXTURE_CUBE_MAP,l.TEXTURE_MAX_LEVEL,t.mipmaps.length-1),d.unbindTexture()}else if(o){for(let t=0,r=i.length;t<r;t++){let r=i[t],a=f.get(r),o=l.TEXTURE_2D;(e.isWebGL3DRenderTarget||e.isWebGLArrayRenderTarget)&&(o=e.isWebGL3DRenderTarget?l.TEXTURE_3D:l.TEXTURE_2D_ARRAY),d.bindTexture(o,a.__webglTexture),he(o,r),xe(n.__webglFramebuffer,e,r,l.COLOR_ATTACHMENT0+t,o,0),k(r)&&A(o)}d.unbindTexture()}else{let i=l.TEXTURE_2D;if((e.isWebGL3DRenderTarget||e.isWebGLArrayRenderTarget)&&(i=e.isWebGL3DRenderTarget?l.TEXTURE_3D:l.TEXTURE_2D_ARRAY),d.bindTexture(i,r.__webglTexture),he(i,t),t.mipmaps.length>0)for(let r=0;r<t.mipmaps.length;r++)xe(n.__webglFramebuffer[r],e,t,l.COLOR_ATTACHMENT0,i,r);else xe(n.__webglFramebuffer,e,t,l.COLOR_ATTACHMENT0,i,0);k(t)?A(i):t.mipmaps.length>0&&l.texParameteri(i,l.TEXTURE_MAX_LEVEL,t.mipmaps.length-1),d.unbindTexture()}e.depthBuffer&&we(e)},this.updateRenderTargetMipmap=function(e){let t=e.textures;for(let n=0,r=t.length;n<r;n++){let r=t[n];if(k(r)&&r.mipmapsAutoUpdate===!0){let t=ee(e),n=f.get(r).__webglTexture;d.bindTexture(t,n),A(t),d.unbindTexture()}}},this.updateMultisampleRenderTarget=function(e){if(e.samples>0){if(et(e)===!1){let t=e.textures,n=e.width,r=e.height,i=l.COLOR_BUFFER_BIT,a=e.stencilBuffer?l.DEPTH_STENCIL_ATTACHMENT:l.DEPTH_ATTACHMENT,o=f.get(e),s=t.length>1;if(s)for(let e=0;e<t.length;e++)d.bindFramebuffer(l.FRAMEBUFFER,o.__webglMultisampledFramebuffer),l.framebufferRenderbuffer(l.FRAMEBUFFER,l.COLOR_ATTACHMENT0+e,l.RENDERBUFFER,null),d.bindFramebuffer(l.FRAMEBUFFER,o.__webglFramebuffer),l.framebufferTexture2D(l.DRAW_FRAMEBUFFER,l.COLOR_ATTACHMENT0+e,l.TEXTURE_2D,null,0);d.bindFramebuffer(l.READ_FRAMEBUFFER,o.__webglMultisampledFramebuffer),e.texture.mipmaps.length>0?d.bindFramebuffer(l.DRAW_FRAMEBUFFER,o.__webglFramebuffer[0]):d.bindFramebuffer(l.DRAW_FRAMEBUFFER,o.__webglFramebuffer);for(let c=0;c<t.length;c++){if(e.resolveDepthBuffer&&(e.depthBuffer&&(i|=l.DEPTH_BUFFER_BIT),e.stencilBuffer&&e.resolveStencilBuffer&&(i|=l.STENCIL_BUFFER_BIT)),s){l.framebufferRenderbuffer(l.READ_FRAMEBUFFER,l.COLOR_ATTACHMENT0,l.RENDERBUFFER,o.__webglColorRenderbuffer[c]);let e=f.get(t[c]).__webglTexture;l.framebufferTexture2D(l.DRAW_FRAMEBUFFER,l.COLOR_ATTACHMENT0,l.TEXTURE_2D,e,0)}l.blitFramebuffer(0,0,n,r,0,0,n,r,i,l.NEAREST),_===!0&&(Te.length=0,Te.push(l.COLOR_ATTACHMENT0+c),e.depthBuffer&&e.storeMultisampledDepthBuffer===!1&&Te.push(a),l.invalidateFramebuffer(l.READ_FRAMEBUFFER,Te))}if(d.bindFramebuffer(l.READ_FRAMEBUFFER,null),d.bindFramebuffer(l.DRAW_FRAMEBUFFER,null),s)for(let e=0;e<t.length;e++){d.bindFramebuffer(l.FRAMEBUFFER,o.__webglMultisampledFramebuffer),l.framebufferRenderbuffer(l.FRAMEBUFFER,l.COLOR_ATTACHMENT0+e,l.RENDERBUFFER,o.__webglColorRenderbuffer[e]);let n=f.get(t[e]).__webglTexture;d.bindFramebuffer(l.FRAMEBUFFER,o.__webglFramebuffer),l.framebufferTexture2D(l.DRAW_FRAMEBUFFER,l.COLOR_ATTACHMENT0+e,l.TEXTURE_2D,n,0)}d.bindFramebuffer(l.DRAW_FRAMEBUFFER,o.__webglMultisampledFramebuffer)}else if(e.depthBuffer&&e.storeMultisampledDepthBuffer===!1&&_){let t=e.stencilBuffer?l.DEPTH_STENCIL_ATTACHMENT:l.DEPTH_ATTACHMENT;l.invalidateFramebuffer(l.DRAW_FRAMEBUFFER,[t])}}},this.setupDepthRenderbuffer=we,this.setupFrameBufferTexture=xe,this.useMultisampledRTT=et,this.dispose=function(){for(let e of C){let t=e.deref();t!==void 0&&(t.isRenderTarget===!0?ie(t):re(t))}C.clear(),b.clear()}}function cv(e,t){return{convert:function(n,r=``){let i,a=Cn.getTransfer(r);if(n===1009)return e.UNSIGNED_BYTE;if(n===1017)return e.UNSIGNED_SHORT_4_4_4_4;if(n===1018)return e.UNSIGNED_SHORT_5_5_5_1;if(n===35902)return e.UNSIGNED_INT_5_9_9_9_REV;if(n===35899)return e.UNSIGNED_INT_10F_11F_11F_REV;if(n===1010)return e.BYTE;if(n===1011)return e.SHORT;if(n===1012)return e.UNSIGNED_SHORT;if(n===1013)return e.INT;if(n===1014)return e.UNSIGNED_INT;if(n===1015)return e.FLOAT;if(n===1016)return e.HALF_FLOAT;if(n===1021)return e.ALPHA;if(n===1022)return e.RGB;if(n===1023)return e.RGBA;if(n===1026)return e.DEPTH_COMPONENT;if(n===1027)return e.DEPTH_STENCIL;if(n===1028)return e.RED;if(n===1029)return e.RED_INTEGER;if(n===1030)return e.RG;if(n===1031)return e.RG_INTEGER;if(n===1033)return e.RGBA_INTEGER;if(n===33776||n===33777||n===33778||n===33779){if(a===`srgb`){if((i=t.get(`WEBGL_compressed_texture_s3tc_srgb`))!==null){if(n===33776)return i.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null}else if((i=t.get(`WEBGL_compressed_texture_s3tc`))!==null){if(n===33776)return i.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null}if(n===35840||n===35841||n===35842||n===35843){if((i=t.get(`WEBGL_compressed_texture_pvrtc`))!==null){if(n===35840)return i.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===35841)return i.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===35842)return i.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===35843)return i.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null}if(n===36196||n===37492||n===37496||n===37488||n===37489||n===37490||n===37491){if((i=t.get(`WEBGL_compressed_texture_etc`))!==null){if(n===36196||n===37492)return a===`srgb`?i.COMPRESSED_SRGB8_ETC2:i.COMPRESSED_RGB8_ETC2;if(n===37496)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:i.COMPRESSED_RGBA8_ETC2_EAC;if(n===37488)return i.COMPRESSED_R11_EAC;if(n===37489)return i.COMPRESSED_SIGNED_R11_EAC;if(n===37490)return i.COMPRESSED_RG11_EAC;if(n===37491)return i.COMPRESSED_SIGNED_RG11_EAC}else return null}if(n===37808||n===37809||n===37810||n===37811||n===37812||n===37813||n===37814||n===37815||n===37816||n===37817||n===37818||n===37819||n===37820||n===37821){if((i=t.get(`WEBGL_compressed_texture_astc`))!==null){if(n===37808)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:i.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===37809)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:i.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===37810)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:i.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===37811)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:i.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===37812)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:i.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===37813)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:i.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===37814)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:i.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===37815)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:i.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===37816)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:i.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===37817)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:i.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===37818)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:i.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===37819)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:i.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===37820)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:i.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===37821)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:i.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null}if(n===36492||n===36494||n===36495){if((i=t.get(`EXT_texture_compression_bptc`))!==null){if(n===36492)return a===`srgb`?i.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:i.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===36494)return i.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===36495)return i.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null}if(n===36283||n===36284||n===36285||n===36286){if((i=t.get(`EXT_texture_compression_rgtc`))!==null){if(n===36283)return i.COMPRESSED_RED_RGTC1_EXT;if(n===36284)return i.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===36285)return i.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===36286)return i.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null}return n===1020?e.UNSIGNED_INT_24_8:e[n]===void 0?null:e[n]}}}var lv=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,uv=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,dv=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new bc(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Ed({vertexShader:lv,fragmentShader:uv,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new H(new fd(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},fv=class extends rn{constructor(e,t){super();let n=this,r=null,i=1,a=null,o=`local-floor`,s=1,c=null,u=null,d=null,f=null,p=null,h=null,g=typeof XRWebGLBinding<`u`,_=new dv,v={},b=t.getContextAttributes(),x=null,S=null,C=[],D=[],O=new z,k=null,A=null,ee=new fp;ee.viewport=new sr;let j=new fp;j.viewport=new sr;let M=[ee,j],N=new Sp,P=null,F=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(e){let t=C[e];return t===void 0&&(t=new _i,C[e]=t),t.getTargetRaySpace()},this.getControllerGrip=function(e){let t=C[e];return t===void 0&&(t=new _i,C[e]=t),t.getGripSpace()},this.getHand=function(e){let t=C[e];return t===void 0&&(t=new _i,C[e]=t),t.getHandSpace()};function te(e){let t=D.indexOf(e.inputSource);if(t===-1)return;let n=C[t];n!==void 0&&(n.update(e.inputSource,e.frame,c||a),n.dispatchEvent({type:e.type,data:e.inputSource}))}function ne(){r.removeEventListener(`select`,te),r.removeEventListener(`selectstart`,te),r.removeEventListener(`selectend`,te),r.removeEventListener(`squeeze`,te),r.removeEventListener(`squeezestart`,te),r.removeEventListener(`squeezeend`,te),r.removeEventListener(`end`,ne),r.removeEventListener(`inputsourceschange`,re);for(let e=0;e<C.length;e++){let t=D[e];t!==null&&(D[e]=null,C[e].disconnect(t))}P=null,F=null,_.reset();for(let e in v)delete v[e];if(e.setRenderTarget(x),p=null,f=null,d=null,r=null,S=null,se.stop(),n.isPresenting=!1,e.setPixelRatio(k),e.setSize(O.width,O.height,!1),A!==null){let e=A.camera;e.fov=A.fov,e.zoom=A.zoom,e.updateProjectionMatrix(),A=null}n.dispatchEvent({type:`sessionend`})}this.setFramebufferScaleFactor=function(e){i=e,n.isPresenting===!0&&Et(`WebXRManager: Cannot change framebuffer scale while presenting.`)},this.setReferenceSpaceType=function(e){o=e,n.isPresenting===!0&&Et(`WebXRManager: Cannot change reference space type while presenting.`)},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(e){c=e},this.getBaseLayer=function(){return f===null?p:f},this.getBinding=function(){return d===null&&g&&(d=new XRWebGLBinding(r,t)),d},this.getFrame=function(){return h},this.getSession=function(){return r},this.setSession=async function(u){if((r=u)!==null){if(x=e.getRenderTarget(),r.addEventListener(`select`,te),r.addEventListener(`selectstart`,te),r.addEventListener(`selectend`,te),r.addEventListener(`squeeze`,te),r.addEventListener(`squeezestart`,te),r.addEventListener(`squeezeend`,te),r.addEventListener(`end`,ne),r.addEventListener(`inputsourceschange`,re),b.xrCompatible!==!0&&await t.makeXRCompatible(),k=e.getPixelRatio(),e.getSize(O),g&&`createProjectionLayer`in XRWebGLBinding.prototype){let n=null,a=null,o=null;b.depth&&(o=b.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,n=b.stencil?E:T,a=b.stencil?y:m);let s={colorFormat:t.RGBA8,depthFormat:o,scaleFactor:i};d=this.getBinding(),f=d.createProjectionLayer(s),r.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),S=new lr(f.textureWidth,f.textureHeight,{format:w,type:l,depthTexture:new vc(f.textureWidth,f.textureHeight,a,void 0,void 0,void 0,void 0,void 0,void 0,n),stencilBuffer:b.stencil,colorSpace:e.outputColorSpace,samples:b.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let n={antialias:b.antialias,alpha:!0,depth:b.depth,stencil:b.stencil,framebufferScaleFactor:i};p=new XRWebGLLayer(r,t,n),r.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),S=new lr(p.framebufferWidth,p.framebufferHeight,{format:w,type:l,colorSpace:e.outputColorSpace,stencilBuffer:b.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(s),c=null,a=await r.requestReferenceSpace(o),se.setContext(r),se.start(),n.isPresenting=!0,n.dispatchEvent({type:`sessionstart`})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()};function re(e){for(let t=0;t<e.removed.length;t++){let n=e.removed[t],r=D.indexOf(n);r>=0&&(D[r]=null,C[r].disconnect(n))}for(let t=0;t<e.added.length;t++){let n=e.added[t],r=D.indexOf(n);if(r===-1){for(let e=0;e<C.length;e++)if(e>=D.length){D.push(n),r=e;break}else if(D[e]===null){D[e]=n,r=e;break}if(r===-1)break}let i=C[r];i&&i.connect(n)}}function ie(e,t){t===null?e.matrixWorld.copy(e.matrix):e.matrixWorld.multiplyMatrices(t.matrixWorld,e.matrix),e.matrixWorldInverse.copy(e.matrixWorld).invert()}this.updateCamera=function(e){if(r===null)return;let t=e.near,n=e.far;_.texture!==null&&(_.depthNear>0&&(t=_.depthNear),_.depthFar>0&&(n=_.depthFar)),N.near=j.near=ee.near=t,N.far=j.far=ee.far=n,(P!==N.near||F!==N.far)&&(r.updateRenderState({depthNear:N.near,depthFar:N.far}),P=N.near,F=N.far),N.layers.mask=e.layers.mask|6,ee.layers.mask=N.layers.mask&-5,j.layers.mask=N.layers.mask&-3;let i=e.parent,a=N.cameras;ie(N,i);for(let e=0;e<a.length;e++)ie(a[e],i);N.projectionMatrix.copy(ee.projectionMatrix),N.projectionMatrixInverse.copy(ee.projectionMatrixInverse),A===null&&e.isPerspectiveCamera&&(A={camera:e,fov:e.fov,zoom:e.zoom}),ae(e,N,i)};function ae(e,t,n){n===null?e.matrix.copy(t.matrixWorld):(e.matrix.copy(n.matrixWorld),e.matrix.invert(),e.matrix.multiply(t.matrixWorld)),e.matrix.decompose(e.position,e.quaternion,e.scale),e.updateMatrixWorld(!0),e.projectionMatrix.copy(t.projectionMatrix),e.projectionMatrixInverse.copy(t.projectionMatrixInverse),e.isPerspectiveCamera&&(e.fov=sn*2*Math.atan(1/e.projectionMatrix.elements[5]),e.zoom=1)}this.getCamera=function(){return N},this.getFoveation=function(){if(f!==null||p!==null)return s},this.setFoveation=function(e){s=e,f!==null&&(f.fixedFoveation=e),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=e)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(N)},this.getCameraTexture=function(e){return v[e]};let oe=null,se=new fm;se.setAnimationLoop(function(t,i){if(u=i.getViewerPose(c||a),h=i,u!==null){let t=u.views;p!==null&&(e.setRenderTargetFramebuffer(S,p.framebuffer),e.setRenderTarget(S));let i=!1;t.length!==N.cameras.length&&(N.cameras.length=0,i=!0);for(let n=0;n<t.length;n++){let r=t[n],a=null;if(p!==null)a=p.getViewport(r);else{let t=d.getViewSubImage(f,r);a=t.viewport,n===0&&(e.setRenderTargetTextures(S,t.colorTexture,t.depthStencilTexture),e.setRenderTarget(S))}let o=M[n];o===void 0&&(o=new fp,o.layers.enable(n),o.viewport=new sr,M[n]=o),o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.projectionMatrix.fromArray(r.projectionMatrix),o.projectionMatrixInverse.copy(o.projectionMatrix).invert(),o.viewport.set(a.x,a.y,a.width,a.height),n===0&&(N.matrix.copy(o.matrix),N.matrix.decompose(N.position,N.quaternion,N.scale)),i===!0&&N.cameras.push(o)}let a=r.enabledFeatures;if(a&&a.includes(`depth-sensing`)&&r.depthUsage==`gpu-optimized`&&g){d=n.getBinding();let e=d.getDepthInformation(t[0]);e&&e.isValid&&e.texture&&_.init(e,r.renderState)}if(a&&a.includes(`camera-access`)&&g){e.state.unbindTexture(),d=n.getBinding();for(let e=0;e<t.length;e++){let n=t[e].camera;if(n){let e=v[n];e||(e=new bc,v[n]=e);let t=d.getCameraImage(n);e.sourceTexture=t}}}}for(let e=0;e<C.length;e++){let t=D[e],n=C[e];t!==null&&n!==void 0&&n.update(t,i,c||a)}oe&&oe(t,i),i.detectedPlanes&&n.dispatchEvent({type:`planesdetected`,data:i}),h=null}),this.setAnimationLoop=function(e){oe=e},this.dispose=function(){}}},pv=new fr,mv=new yn;mv.set(-1,0,0,0,1,0,0,0,1);function hv(e,t){function n(e,t){e.matrixAutoUpdate===!0&&e.updateMatrix(),t.value.copy(e.matrix)}function r(e,r){e.opacity.value=r.opacity,r.color&&e.diffuse.value.copy(r.color),r.emissive&&e.emissive.value.copy(r.emissive).multiplyScalar(r.emissiveIntensity),r.map&&(e.map.value=r.map,n(r.map,e.mapTransform)),r.alphaMap&&(e.alphaMap.value=r.alphaMap,n(r.alphaMap,e.alphaMapTransform)),r.bumpMap&&(e.bumpMap.value=r.bumpMap,n(r.bumpMap,e.bumpMapTransform),e.bumpScale.value=r.bumpScale,r.side===1&&(e.bumpScale.value*=-1)),r.normalMap&&(e.normalMap.value=r.normalMap,n(r.normalMap,e.normalMapTransform),e.normalScale.value.copy(r.normalScale),r.side===1&&e.normalScale.value.negate()),r.displacementMap&&(e.displacementMap.value=r.displacementMap,n(r.displacementMap,e.displacementMapTransform),e.displacementScale.value=r.displacementScale,e.displacementBias.value=r.displacementBias),r.emissiveMap&&(e.emissiveMap.value=r.emissiveMap,n(r.emissiveMap,e.emissiveMapTransform)),r.specularMap&&(e.specularMap.value=r.specularMap,n(r.specularMap,e.specularMapTransform)),r.alphaTest>0&&(e.alphaTest.value=r.alphaTest);let i=t.get(r),a=i.envMap,o=i.envMapRotation;a&&(e.envMap.value=a,e.envMapRotation.value.setFromMatrix4(pv.makeRotationFromEuler(o)).transpose(),a.isCubeTexture&&a.isRenderTargetTexture===!1&&e.envMapRotation.value.premultiply(mv),e.reflectivity.value=r.reflectivity,e.ior.value=r.ior,e.refractionRatio.value=r.refractionRatio),r.lightMap&&(e.lightMap.value=r.lightMap,e.lightMapIntensity.value=r.lightMapIntensity,n(r.lightMap,e.lightMapTransform)),r.aoMap&&(e.aoMap.value=r.aoMap,e.aoMapIntensity.value=r.aoMapIntensity,n(r.aoMap,e.aoMapTransform))}function i(e,t,r,i){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.size.value=t.size*r,e.scale.value=i*.5,t.map&&(e.map.value=t.map,n(t.map,e.uvTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function a(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.rotation.value=t.rotation,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function o(e,t){e.metalness.value=t.metalness,t.metalnessMap&&(e.metalnessMap.value=t.metalnessMap,n(t.metalnessMap,e.metalnessMapTransform)),e.roughness.value=t.roughness,t.roughnessMap&&(e.roughnessMap.value=t.roughnessMap,n(t.roughnessMap,e.roughnessMapTransform)),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)}function s(e,t,r){e.ior.value=t.ior,t.diffuseRoughness>0&&(e.diffuseRoughness.value=t.diffuseRoughness,t.diffuseRoughnessMap&&(e.diffuseRoughnessMap.value=t.diffuseRoughnessMap,n(t.diffuseRoughnessMap,e.diffuseRoughnessMapTransform))),t.sheen>0&&(e.sheenColor.value.copy(t.sheenColor).multiplyScalar(t.sheen),e.sheenRoughness.value=t.sheenRoughness,t.sheenColorMap&&(e.sheenColorMap.value=t.sheenColorMap,n(t.sheenColorMap,e.sheenColorMapTransform)),t.sheenRoughnessMap&&(e.sheenRoughnessMap.value=t.sheenRoughnessMap,n(t.sheenRoughnessMap,e.sheenRoughnessMapTransform))),t.clearcoat>0&&(e.clearcoat.value=t.clearcoat,e.clearcoatRoughness.value=t.clearcoatRoughness,t.clearcoatMap&&(e.clearcoatMap.value=t.clearcoatMap,n(t.clearcoatMap,e.clearcoatMapTransform)),t.clearcoatRoughnessMap&&(e.clearcoatRoughnessMap.value=t.clearcoatRoughnessMap,n(t.clearcoatRoughnessMap,e.clearcoatRoughnessMapTransform)),t.clearcoatNormalMap&&(e.clearcoatNormalMap.value=t.clearcoatNormalMap,n(t.clearcoatNormalMap,e.clearcoatNormalMapTransform),e.clearcoatNormalScale.value.copy(t.clearcoatNormalScale),t.side===1&&e.clearcoatNormalScale.value.negate())),t.dispersion>0&&(e.dispersion.value=t.dispersion),t.retroreflectivity>0&&(e.retroreflectivity.value=t.retroreflectivity),t.iridescence>0&&(e.iridescence.value=t.iridescence,e.iridescenceIOR.value=t.iridescenceIOR,e.iridescenceThicknessMinimum.value=t.iridescenceThicknessMinimum,e.iridescenceThicknessMaximum.value=t.iridescenceThicknessMaximum,t.iridescenceMap&&(e.iridescenceMap.value=t.iridescenceMap,n(t.iridescenceMap,e.iridescenceMapTransform)),t.iridescenceThicknessMap&&(e.iridescenceThicknessMap.value=t.iridescenceThicknessMap,n(t.iridescenceThicknessMap,e.iridescenceThicknessMapTransform))),t.transmission>0&&(e.transmission.value=t.transmission,e.transmissionSamplerMap.value=r.texture,e.transmissionSamplerSize.value.set(r.width,r.height),t.transmissionMap&&(e.transmissionMap.value=t.transmissionMap,n(t.transmissionMap,e.transmissionMapTransform)),e.thickness.value=t.thickness,t.thicknessMap&&(e.thicknessMap.value=t.thicknessMap,n(t.thicknessMap,e.thicknessMapTransform)),e.attenuationDistance.value=t.attenuationDistance,e.attenuationColor.value.copy(t.attenuationColor)),t.anisotropy>0&&(e.anisotropyVector.value.set(t.anisotropy*Math.cos(t.anisotropyRotation),t.anisotropy*Math.sin(t.anisotropyRotation)),t.anisotropyMap&&(e.anisotropyMap.value=t.anisotropyMap,n(t.anisotropyMap,e.anisotropyMapTransform))),e.specularIntensity.value=t.specularIntensity,e.specularColor.value.copy(t.specularColor),t.specularColorMap&&(e.specularColorMap.value=t.specularColorMap,n(t.specularColorMap,e.specularColorMapTransform)),t.specularIntensityMap&&(e.specularIntensityMap.value=t.specularIntensityMap,n(t.specularIntensityMap,e.specularIntensityMapTransform))}return{refreshFogUniforms:function(t,n){n.color.getRGB(t.fogColor.value,Sd(e)),n.isFog?(t.fogNear.value=n.near,t.fogFar.value=n.far):n.isFogExp2&&(t.fogDensity.value=n.density)},refreshMaterialUniforms:function(e,c,l,u,d){c.isNodeMaterial?c.uniformsNeedUpdate=!1:c.isMeshBasicMaterial?r(e,c):c.isMeshLambertMaterial?(r(e,c),c.envMap&&(e.envMapIntensity.value=c.envMapIntensity)):c.isMeshToonMaterial?(r(e,c),function(e,t){t.gradientMap&&(e.gradientMap.value=t.gradientMap)}(e,c)):c.isMeshPhongMaterial?(r(e,c),function(e,t){e.specular.value.copy(t.specular),e.shininess.value=Math.max(t.shininess,1e-4)}(e,c),c.envMap&&(e.envMapIntensity.value=c.envMapIntensity)):c.isMeshStandardMaterial?(r(e,c),o(e,c),c.isMeshPhysicalMaterial&&s(e,c,d)):c.isMeshMatcapMaterial?(r(e,c),function(e,t){t.matcap&&(e.matcap.value=t.matcap)}(e,c)):c.isMeshDepthMaterial?r(e,c):c.isMeshDistanceMaterial?(r(e,c),function(e,n){let r=t.get(n).light;e.referencePosition.value.setFromMatrixPosition(r.matrixWorld),e.nearDistance.value=r.shadow.camera.near,e.farDistance.value=r.shadow.camera.far}(e,c)):c.isMeshNormalMaterial?r(e,c):c.isLineBasicMaterial?(function(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform))}(e,c),c.isLineDashedMaterial&&function(e,t){e.dashSize.value=t.dashSize,e.totalSize.value=t.dashSize+t.gapSize,e.scale.value=t.scale}(e,c)):c.isPointsMaterial?i(e,c,l,u):c.isSpriteMaterial?a(e,c):c.isShadowMaterial?(e.color.value.copy(c.color),e.opacity.value=c.opacity):c.isShaderMaterial&&(c.uniformsNeedUpdate=!1)}}}function gv(e,t,n,r){let i={},a={};function o(t){let n=i[t.id],r=t.uniforms,a=t.__cache;e.bindBuffer(e.UNIFORM_BUFFER,n);for(let e=0,t=r.length;e<t;e++){let t=r[e];if(Array.isArray(t))for(let n=0,r=t.length;n<r;n++)s(t[n],e,n,a);else s(t,e,0,a)}e.bindBuffer(e.UNIFORM_BUFFER,null)}function s(t,n,r,i){if(l(t,n,r,i)===!0){let n=t.__offset,r=t.value;if(Array.isArray(r)){let e=0;for(let n=0;n<r.length;n++){let i=r[n],a=f(i,!0);c(i,t.__data,e),e+=a.storage/Float32Array.BYTES_PER_ELEMENT}}else c(r,t.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,n,t.__data)}}function c(e,t,n){typeof e==`number`||typeof e==`boolean`?t[n]=e:e.isMatrix3?(t[n]=e.elements[0],t[n+1]=e.elements[1],t[n+2]=e.elements[2],t[n+3]=0,t[n+4]=e.elements[3],t[n+5]=e.elements[4],t[n+6]=e.elements[5],t[n+7]=0,t[n+8]=e.elements[6],t[n+9]=e.elements[7],t[n+10]=e.elements[8],t[n+11]=0):ArrayBuffer.isView(e)?t.set(e.subarray(0,t.length-n),n):e.toArray(t,n)}function l(e,t,n,r){let i=e.value,a=t+`_`+n;if(Array.isArray(i)){r[a]===void 0&&(r[a]=[]);let e=r[a],t=!1;for(let n=0;n<i.length;n++)u(i[n],e,n)===!0&&(t=!0);return t}return u(i,r,a)}function u(e,t,n){if(t[n]===void 0)return t[n]=typeof e==`number`||typeof e==`boolean`?e:ArrayBuffer.isView(e)?e.slice():e.clone(),!0;{let r=t[n];if(typeof e==`number`||typeof e==`boolean`){if(r!==e)return t[n]=e,!0}else if(ArrayBuffer.isView(e))return!0;else if(r.equals(e)===!1)return r.copy(e),!0}return!1}function d(e){let t=e.uniforms,n=0;for(let e=0,r=t.length;e<r;e++){let r=Array.isArray(t[e])?t[e]:[t[e]];for(let i=0,a=r.length;i<a;i++){let a=r[i],o=Array.isArray(a.value)?a.value:[a.value],s=Array.isArray(t[e])||Array.isArray(a.value),c=n;for(let e=0,t=o.length;e<t;e++){let t=f(o[e],s),r=n%16,i=r%t.boundary,a=r+i;n+=i,a!==0&&16-a<t.storage&&(n+=16-a),e===0&&(c=n),n+=t.storage}a.__data=new(a.type===`int`?Int32Array:a.type===`uint`?Uint32Array:Float32Array)((n-c)/Float32Array.BYTES_PER_ELEMENT),a.__offset=c}}let r=n%16;return r>0&&(n+=16-r),e.__size=n,e.__cache={},this}function f(e,t){let n={boundary:0,storage:0};return typeof e==`number`||typeof e==`boolean`?(n.boundary=4,n.storage=4):e.isVector2?(n.boundary=8,n.storage=8):e.isVector3||e.isColor?(n.boundary=16,n.storage=12):e.isVector4?(n.boundary=16,n.storage=16):e.isMatrix3?(n.boundary=16,n.storage=48):e.isMatrix4?(n.boundary=16,n.storage=64):e.isTexture?Et(`WebGLRenderer: Texture samplers can not be part of an uniforms group.`):ArrayBuffer.isView(e)?(n.boundary=16,n.storage=e.byteLength):Et(`WebGLRenderer: Unsupported uniform value type.`,e),t===!0&&(n.boundary=16,n.storage=Math.ceil(n.storage/16)*16),n}function p(t){let n=t.target;n.removeEventListener(`dispose`,p),e.deleteBuffer(i[n.id]),delete i[n.id],delete a[n.id]}return{bind:function(e,t){let n=t.program;r.uniformBlockBinding(e,n,i[e.id])},update:function(n,s){let c=i[n.id];c===void 0&&(d(n),c=function(t){let n=e.createBuffer(),r=t.__size,i=t.usage;return e.bindBuffer(e.UNIFORM_BUFFER,n),e.bufferData(e.UNIFORM_BUFFER,r,i),e.bindBuffer(e.UNIFORM_BUFFER,null),n}(n),i[n.id]=c,n.addEventListener(`dispose`,p));let l=s.program;r.updateUBOMapping(n,l);let u=t.render.frame;a[n.id]!==u&&(o(n),a[n.id]=u)},dispose:function(){for(let t in i)e.deleteBuffer(i[t]);i={},a={}}}}var _v=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),vv=null;function yv(){return vv===null&&(vv=new ec(_v,16,16,k,g),vv.name=`DFG_LUT`,vv.minFilter=o,vv.magFilter=o,vv.wrapS=t,vv.wrapT=t,vv.generateMipmaps=!1,vv.needsUpdate=!0),vv}var bv=class{constructor(e={}){let{canvas:t=St(),context:n=null,depth:r=!0,stencil:i=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:s=!0,preserveDrawingBuffer:u=!1,powerPreference:d=`default`,failIfMajorPerformanceCaveat:p=!1,reversedDepthBuffer:h=!1,outputBufferType:b=l}=e;this.isWebGLRenderer=!0;let x;if(n!==null){if(typeof WebGLRenderingContext<`u`&&n instanceof WebGLRenderingContext)throw Error(`THREE.WebGLRenderer: WebGL 1 is not supported since r163.`);x=n.getContextAttributes().alpha}else x=a;let S=b,C=new Set([ee,A,O]),w=new Set([l,m,f,y,_,v]),T=new Uint32Array(4),E=new Int32Array(4),D={textures:[],min:[],max:[],resolution:[],intensity:[]},k=null,j=null,M=[],N=[],P=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=0,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let F=this,te=!1,ne=null,re=null,ie=null,ae=null;this._outputColorSpace=dt;let oe=0,se=0,ce=null,le=-1,ue=null,de=new sr,fe=new sr,pe=null,me=new V(0),he=0,ge=t.width,_e=t.height,ve=1,ye=null,be=null,xe=new sr(0,0,ge,_e),Se=new sr(0,0,ge,_e),Ce=!1,we=new pc,Te=new hc,Ee=!1,et=!1,tt=new fr,nt=new B,rt=new sr,it={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},at=!1;function ot(){return ce===null?ve:1}let I=n;function st(e,n){return t.getContext(e,n)}let ct,lt,L,ut,ft,pt,mt,ht,gt,_t,yt,bt,xt,Ct,Tt,en,nn,rn,an,on,sn,cn,ln;try{let e={alpha:!0,depth:r,stencil:i,antialias:o,premultipliedAlpha:s,preserveDrawingBuffer:u,powerPreference:d,failIfMajorPerformanceCaveat:p};if(`setAttribute`in t&&t.setAttribute(`data-engine`,`three.js r188`),t.addEventListener(`webglcontextlost`,fn,!1),t.addEventListener(`webglcontextrestored`,pn,!1),t.addEventListener(`webglcontextcreationerror`,mn,!1),I===null){let t=`webgl2`;if((I=st(t,e))===null)throw st(t)?Error(`THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.`):Error(`THREE.WebGLRenderer: Error creating WebGL context.`)}un()}catch(e){throw t.removeEventListener(`webglcontextlost`,fn,!1),t.removeEventListener(`webglcontextrestored`,pn,!1),t.removeEventListener(`webglcontextcreationerror`,mn,!1),R(`WebGLRenderer: `+e.message),e}function un(){ct=new xh(I),ct.init(),sn=new cv(I,ct),lt=new oh(I,ct,e,sn),L=new ov(I,ct),lt.reversedDepthBuffer&&h&&L.buffers.depth.setReversed(!0),re=I.createFramebuffer(),ie=I.createFramebuffer(),ae=I.createFramebuffer(),ut=new wh(I),ft=new p0,pt=new sv(I,ct,L,ft,lt,sn,ut),mt=new bh(F),ht=new pm(I),cn=new ih(I,ht),gt=new Sh(I,ht,ut,cn),_t=new Eh(I,gt,ht,cn,ut),rn=new Th(I,lt,pt),Tt=new sh(ft),yt=new f0(F,mt,ct,lt,cn,Tt),bt=new hv(F,ft),xt=new _0,Ct=new w0(ct),nn=new rh(F,mt,L,_t,x,s),en=new av(F,_t,lt),ln=new gv(I,ut,lt,L),an=new ah(I,ct,ut),on=new Ch(I,ct,ut),ut.programs=yt.programs,F.capabilities=lt,F.extensions=ct,F.properties=ft,F.renderLists=xt,F.shadowMap=en,F.state=L,F.info=ut}S!==1009&&(P=new tg(S,t.width,t.height,o,r,i));let dn=new fv(F,I);this.xr=dn,this.getContext=function(){return I},this.getContextAttributes=function(){return I.getContextAttributes()},this.forceContextLoss=function(){let e=ct.get(`WEBGL_lose_context`);e&&e.loseContext()},this.forceContextRestore=function(){let e=ct.get(`WEBGL_lose_context`);e&&e.restoreContext()},this.getPixelRatio=function(){return ve},this.setPixelRatio=function(e){e!==void 0&&e!==ve&&(ve=e,this.setSize(ge,_e,!1))},this.getSize=function(e){return e.set(ge,_e)},this.setSize=function(e,n,r=!0){dn.isPresenting?Et(`WebGLRenderer: Can't change size while VR device is presenting.`):(ge=e,_e=n,t.width=Math.floor(e*ve),t.height=Math.floor(n*ve),r===!0&&(t.style.width=e+`px`,t.style.height=n+`px`),P!==null&&P.setSize(t.width,t.height),this.setViewport(0,0,e,n))},this.getDrawingBufferSize=function(e){return e.set(ge*ve,_e*ve).floor()},this.setDrawingBufferSize=function(e,n,r){ge=e,_e=n,ve=r,t.width=Math.floor(e*r),t.height=Math.floor(n*r),P!==null&&P.setSize(t.width,t.height),this.setViewport(0,0,e,n)},this.setEffects=function(e){if(S===1009)R(`WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.`);else{if(e){for(let t=0;t<e.length;t++)if(e[t].isOutputPass===!0){Et(`WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.`);break}}P.setEffects(e||[])}},this.getCurrentViewport=function(e){return e.copy(de)},this.getViewport=function(e){return e.copy(xe)},this.setViewport=function(e,t,n,r){e.isVector4?xe.set(e.x,e.y,e.z,e.w):xe.set(e,t,n,r),L.viewport(de.copy(xe).multiplyScalar(ot()).round())},this.getScissor=function(e){return e.copy(Se)},this.setScissor=function(e,t,n,r){e.isVector4?Se.set(e.x,e.y,e.z,e.w):Se.set(e,t,n,r),L.scissor(fe.copy(Se).multiplyScalar(ot()).round())},this.getScissorTest=function(){return Ce},this.setScissorTest=function(e){L.setScissorTest(Ce=e)},this.setOpaqueSort=function(e){ye=e},this.setTransparentSort=function(e){be=e},this.getClearColor=function(e){return e.copy(nn.getClearColor())},this.setClearColor=function(){nn.setClearColor(...arguments)},this.getClearAlpha=function(){return nn.getClearAlpha()},this.setClearAlpha=function(){nn.setClearAlpha(...arguments)},this.clear=function(e=!0,t=!0,n=!0){let r=0;if(e){let e=!1;if(ce!==null){let t=ce.texture.format;e=C.has(t)}if(e){let e=ce.texture.type,t=w.has(e),n=nn.getClearColor(),r=nn.getClearAlpha(),i=n.r,a=n.g,o=n.b;t?(T[0]=i,T[1]=a,T[2]=o,T[3]=r,I.clearBufferuiv(I.COLOR,0,T)):(E[0]=i,E[1]=a,E[2]=o,E[3]=r,I.clearBufferiv(I.COLOR,0,E))}else r|=I.COLOR_BUFFER_BIT}t&&(r|=I.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),n&&(r|=I.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(0xffffffff)),r!==0&&I.clear(r)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(e){e.setRenderer(this),ne=e},this.dispose=function(){t.removeEventListener(`webglcontextlost`,fn,!1),t.removeEventListener(`webglcontextrestored`,pn,!1),t.removeEventListener(`webglcontextcreationerror`,mn,!1),P!==null&&P.dispose(),nn.dispose(),xt.dispose(),Ct.dispose(),pt.dispose(),ft.dispose(),mt.dispose(),_t.dispose(),gt.dispose(),cn.dispose(),ln.dispose(),yt.dispose(),dn.dispose(),dn.removeEventListener(`sessionstart`,_n),dn.removeEventListener(`sessionend`,vn),yn.stop()};function fn(e){e.preventDefault(),wt(`WebGLRenderer: Context Lost.`),te=!0}function pn(){wt(`WebGLRenderer: Context Restored.`),te=!1;let e=ut.autoReset,t=en.enabled,n=en.autoUpdate,r=en.needsUpdate,i=en.type;un(),ut.autoReset=e,en.enabled=t,en.autoUpdate=n,en.needsUpdate=r,en.type=i}function mn(e){R(`WebGLRenderer: A WebGL context could not be created. Reason: `,e.statusMessage)}function hn(e){let t=e.target;t.removeEventListener(`dispose`,hn),function(e){(function(e){let t=ft.get(e).programs;t!==void 0&&(t.forEach(function(e){yt.releaseProgram(e)}),e.isShaderMaterial||e.isNodeMaterial)&&yt.releaseShaderCache(e)})(e),ft.remove(e)}(t)}this.renderBufferDirect=function(e,t,n,r,i,a){t===null&&(t=it);let o=i.isMesh&&i.matrixWorld.determinantAffine()<0,s=ir(e,t,n,r,i);L.setMaterial(r,o);let c=n.index,l=1;if(r.wireframe===!0){if((c=gt.getWireframeAttribute(n))===void 0)return;l=2}let u=n.drawRange,d=n.attributes.position,f=u.start*l,p=(u.start+u.count)*l;a!==null&&(f=Math.max(f,a.start*l),p=Math.min(p,(a.start+a.count)*l)),c===null?d!=null&&(f=Math.max(f,0),p=Math.min(p,d.count)):(f=Math.max(f,0),p=Math.min(p,c.count));let m=p-f;if(m<0||m===1/0)return;cn.setup(i,r,s,n,c);let h,g=an;if(c!==null&&(h=ht.get(c),(g=on).setIndex(h)),i.isMesh)r.wireframe===!0?(L.setLineWidth(r.wireframeLinewidth*ot()),g.setMode(I.LINES)):g.setMode(I.TRIANGLES);else if(i.isLine){let e=r.linewidth;e===void 0&&(e=1),L.setLineWidth(e*ot()),i.isLineSegments?g.setMode(I.LINES):i.isLineLoop?g.setMode(I.LINE_LOOP):g.setMode(I.LINE_STRIP)}else i.isPoints?g.setMode(I.POINTS):i.isSprite&&g.setMode(I.TRIANGLES);if(i.isBatchedMesh){if(ct.get(`WEBGL_multi_draw`))g.renderMultiDraw(i._multiDrawStarts,i._multiDrawCounts,i._multiDrawCount);else{let e=i._multiDrawStarts,t=i._multiDrawCounts,n=i._multiDrawCount,a=c?ht.get(c).bytesPerElement:1,o=ft.get(r).currentProgram.getUniforms();for(let r=0;r<n;r++)o.setValue(I,`_gl_DrawID`,r),g.render(e[r]/a,t[r])}}else if(i.isInstancedMesh)g.renderInstances(f,m,i.count);else if(n.isInstancedBufferGeometry){let e=n._maxInstanceCount===void 0?1/0:n._maxInstanceCount,t=Math.min(n.instanceCount,e);g.renderInstances(f,m,t)}else g.render(f,m)};function z(e,t,n,r){ne!==null&&e.isNodeMaterial&&ne.setObject(r,e),Ee===!0&&Tt.setState(e,n,!1),e.transparent===!0&&e.side===2&&e.forceSinglePass===!1?(e.side=1,e.needsUpdate=!0,er(e,t,r),e.side=0,e.needsUpdate=!0,er(e,t,r),e.side=2):er(e,t,r)}this.compile=function(e,t,n=null){n===null&&(n=e),ne!==null&&ne.renderStart(e,t,n),j=Ct.get(n),j.init(t),N.push(j),n.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(j.pushLight(e),e.castShadow&&j.pushShadow(e))}),e!==n&&e.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(j.pushLight(e),e.castShadow&&j.pushShadow(e))}),j.setupLights(),ne!==null&&ne.updateLights(j.state.lightsArray),et=this.localClippingEnabled,(Ee=Tt.init(this.clippingPlanes,et))===!0&&Tt.setGlobalState(this.clippingPlanes,t),ne!==null&&en.render(j.state.shadowsArray,n,t);let r=new Set;return e.traverse(function(e){if(!(e.isMesh||e.isPoints||e.isLine||e.isSprite))return;let i=e.material;if(i){if(Array.isArray(i))for(let a=0;a<i.length;a++){let o=i[a];z(o,n,t,e),r.add(o)}else z(i,n,t,e),r.add(i)}}),j=N.pop(),ne!==null&&ne.renderEnd(),r},this.compileAsync=function(e,t,n=null){let r=this.compile(e,t,n);return new Promise(t=>{function n(){r.forEach(function(e){let t=ft.get(e).currentProgram;(t===void 0||t.isReady())&&r.delete(e)}),r.size===0?t(e):setTimeout(n,10)}ct.get(`KHR_parallel_shader_compile`)===null?setTimeout(n,10):n()})};let gn=null;function _n(){yn.stop()}function vn(){yn.start()}let yn=new fm;yn.setAnimationLoop(function(e){gn&&gn(e)}),typeof self<`u`&&yn.setContext(self),this.setAnimationLoop=function(e){gn=e,dn.setAnimationLoop(e),e===null?yn.stop():yn.start()},dn.addEventListener(`sessionstart`,_n),dn.addEventListener(`sessionend`,vn),this.render=function(e,t){if(t!==void 0&&t.isCamera!==!0){R(`WebGLRenderer.render: camera is not an instance of THREE.Camera.`);return}if(te===!0)return;ne!==null&&ne.renderStart(e,t);let n=dn.enabled===!0&&dn.isPresenting===!0,r=P!==null&&(ce===null||n)&&P.begin(F,ce);if(e.matrixWorldAutoUpdate===!0&&e.updateMatrixWorld(),t.parent===null&&t.matrixWorldAutoUpdate===!0&&t.updateMatrixWorld(),dn.enabled===!0&&dn.isPresenting===!0&&(P===null||P.isCompositing()===!1)&&(dn.cameraAutoUpdate===!0&&dn.updateCamera(t),t=dn.getCamera()),e.isScene===!0&&e.onBeforeRender(F,e,t,ce),j=Ct.get(e,N.length),j.init(t),j.state.textureUnits=pt.getTextureUnits(),N.push(j),tt.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),t.isArrayCamera?Te.setFromArrayCamera(t):we.setFromProjectionMatrix(tt,vt,t.reversedDepth),et=this.localClippingEnabled,Ee=Tt.init(this.clippingPlanes,et),k=xt.get(e,M.length),k.init(),M.push(k),this.info.render.frame++,dn.enabled===!0&&dn.isPresenting===!0){let e=F.xr.getDepthSensingMesh();e!==null&&bn(e,t,-1/0,F.sortObjects)}bn(e,t,0,F.sortObjects),k.finish(),ne!==null&&ne.updateLights(j.state.lightsArray),F.sortObjects===!0&&k.sort(ye,be),(at=dn.enabled===!1||dn.isPresenting===!1||dn.hasDepthSensing()===!1)&&nn.addToRenderList(k,e),this.info.autoReset===!0&&this.info.reset(),Ee===!0&&Tt.beginShadows();let i=j.state.shadowsArray;if(en.render(i,e,t),Ee===!0&&Tt.endShadows(),(r&&P.hasRenderPass())===!1){let n=k.opaque,r=k.transmissive;if(j.setupLights(),t.isArrayCamera){let i=t.cameras;if(r.length>0)for(let t=0,a=i.length;t<a;t++)Sn(n,r,e,i[t]);at&&nn.render(e);for(let t=0,n=i.length;t<n;t++){let n=i[t];xn(k,e,n,n.viewport)}}else r.length>0&&Sn(n,r,e,t),at&&nn.render(e),xn(k,e,t)}ce!==null&&se===0&&(pt.updateMultisampleRenderTarget(ce),pt.updateRenderTargetMipmap(ce)),r&&P.end(F),e.isScene===!0&&e.onAfterRender(F,e,t),cn.resetDefaultState(),le=-1,ue=null,N.pop(),N.length>0?(j=N[N.length-1],pt.setTextureUnits(j.state.textureUnits),Ee===!0&&Tt.setGlobalState(F.clippingPlanes,j.state.camera)):j=null,M.pop(),k=M.length>0?M[M.length-1]:null,ne!==null&&ne.renderEnd()};function bn(e,t,n,r){if(e.visible===!1)return;if(e.layers.test(t.layers)){if(e.isGroup)n=e.renderOrder;else if(e.isLOD)e.autoUpdate===!0&&e.update(t);else if(e.isLight)j.pushLight(e),e.castShadow&&j.pushShadow(e);else if(e.isSprite){let i=t.isArrayCamera?Te:we;if(!e.frustumCulled||e.intersectsFrustum(i)){r&&rt.setFromMatrixPosition(e.matrixWorld).applyMatrix4(tt);let i=_t.update(e),a=e.material;a.visible&&k.push(e,i,a,n,rt.z,null,t)}}else if(e.isMesh||e.isLine||e.isPoints){let i=t.isArrayCamera?Te:we;if(!e.frustumCulled||e.intersectsFrustum(i)){let i=_t.update(e),a=e.material;if(r&&(e.boundingSphere===void 0?(i.boundingSphere===null&&i.computeBoundingSphere(),rt.copy(i.boundingSphere.center)):(e.boundingSphere===null&&e.computeBoundingSphere(),rt.copy(e.boundingSphere.center)),rt.applyMatrix4(e.matrixWorld).applyMatrix4(tt)),Array.isArray(a)){let r=i.groups;for(let o=0,s=r.length;o<s;o++){let s=r[o],c=a[s.materialIndex];c&&c.visible&&k.push(e,i,c,n,rt.z,s,t)}}else a.visible&&k.push(e,i,a,n,rt.z,null,t)}}}let i=e.children;for(let e=0,a=i.length;e<a;e++)bn(i[e],t,n,r)}function xn(e,t,n,r){let{opaque:i,transmissive:a,transparent:o}=e;j.setupLightsView(n),Ee===!0&&Tt.setGlobalState(F.clippingPlanes,n),r&&L.viewport(de.copy(r)),i.length>0&&wn(i,t,n),a.length>0&&wn(a,t,n),o.length>0&&wn(o,t,n),L.buffers.depth.setTest(!0),L.buffers.depth.setMask(!0),L.buffers.color.setMask(!0),L.setPolygonOffset(!1)}function Sn(e,t,n,r){if((n.isScene===!0?n.overrideMaterial:null)!==null)return;if(j.state.transmissionRenderTarget[r.id]===void 0){let e=ct.has(`EXT_color_buffer_half_float`)||ct.has(`EXT_color_buffer_float`);j.state.transmissionRenderTarget[r.id]=new lr(1,1,{generateMipmaps:!0,type:e?g:l,minFilter:c,samples:Math.max(4,lt.samples),stencilBuffer:i,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Cn.workingColorSpace})}let a=j.state.transmissionRenderTarget[r.id],o=r.viewport||de;a.setSize(o.z*F.transmissionResolutionScale,o.w*F.transmissionResolutionScale);let s=F.getRenderTarget(),u=F.getActiveCubeFace(),d=F.getActiveMipmapLevel();F.setRenderTarget(a),F.getClearColor(me),(he=F.getClearAlpha())<1&&F.setClearColor(0xffffff,.5),F.clear(),at&&nn.render(n);let f=F.toneMapping;F.toneMapping=0;let p=r.viewport;if(r.viewport!==void 0&&(r.viewport=void 0),j.setupLightsView(r),Ee===!0&&Tt.setGlobalState(F.clippingPlanes,r),wn(e,n,r),pt.updateMultisampleRenderTarget(a),pt.updateRenderTargetMipmap(a),ct.has(`WEBGL_multisampled_render_to_texture`)===!1){let e=!1;for(let i=0,a=t.length;i<a;i++){let{object:a,geometry:o,material:s,group:c}=t[i];if(s.side===2&&a.layers.test(r.layers)){let t=s.side;s.side=1,s.needsUpdate=!0,Tn(a,n,r,o,s,c),s.side=t,s.needsUpdate=!0,e=!0}}e===!0&&(pt.updateMultisampleRenderTarget(a),pt.updateRenderTargetMipmap(a))}F.setRenderTarget(s,u,d),F.setClearColor(me,he),p!==void 0&&(r.viewport=p),F.toneMapping=f}function wn(e,t,n){let r=t.isScene===!0?t.overrideMaterial:null;for(let i=0,a=e.length;i<a;i++){let a=e[i],{object:o,geometry:s,group:c}=a,l=a.material;l.allowOverride===!0&&r!==null&&(l=r),o.layers.test(n.layers)&&Tn(o,t,n,s,l,c)}}function Tn(e,t,n,r,i,a){ne!==null&&i.isNodeMaterial&&ne.setObject(e,i),e.onBeforeRender(F,t,n,r,i,a),e.modelViewMatrix.multiplyMatrices(n.matrixWorldInverse,e.matrixWorld),e.normalMatrix.getNormalMatrix(e.modelViewMatrix),i.onBeforeRender(F,t,n,r,e,a),i.transparent===!0&&i.side===2&&i.forceSinglePass===!1?(i.side=1,i.needsUpdate=!0,F.renderBufferDirect(n,t,r,i,e,a),i.side=0,i.needsUpdate=!0,F.renderBufferDirect(n,t,r,i,e,a),i.side=2):F.renderBufferDirect(n,t,r,i,e,a),e.onAfterRender(F,t,n,r,i,a)}function En(e){let t=0;for(let n of e)n.texture!==null&&t++;return t}function er(e,t,n){t.isScene!==!0&&(t=it);let r=ft.get(e),i=j.state.lights,a=j.state.shadowsArray,o=i.state.version,s=yt.getParameters(e,i.state,a,t,n,j.state.lightProbeGridArray),c=yt.getProgramCacheKey(s),l=r.programs;r.environment=e.isMeshStandardMaterial||e.isMeshLambertMaterial||e.isMeshPhongMaterial?t.environment:null,r.fog=t.fog;let u=e.isMeshStandardMaterial||e.isMeshLambertMaterial&&!e.envMap||e.isMeshPhongMaterial&&!e.envMap;r.envMap=mt.get(e.envMap||r.environment,u),r.envMapRotation=r.environment!==null&&e.envMap===null?t.environmentRotation:e.envMapRotation,l===void 0&&(e.addEventListener(`dispose`,hn),l=new Map,r.programs=l,r.programVariants=new Map);let d=l.get(c);if(d!==void 0){if(r.currentProgram===d&&r.lightsStateVersion===o)return rr(e,s),d}else s.uniforms=yt.getUniforms(e),ne!==null&&e.isNodeMaterial&&ne.build(e,n,s),e.onBeforeCompile(s,F),d=yt.acquireProgram(s,c),l.set(c,d),r.uniforms=s.uniforms;let f=r.uniforms;return(!e.isShaderMaterial&&!e.isRawShaderMaterial||e.clipping===!0)&&(f.clippingPlanes=Tt.uniform),rr(e,s),r.needsLights=e.isMeshLambertMaterial||e.isMeshToonMaterial||e.isMeshPhongMaterial||e.isMeshStandardMaterial||e.isShadowMaterial||e.isShaderMaterial&&e.lights===!0,r.lightsStateVersion=o,r.needsLights&&(f.ambientLightColor.value=i.state.ambient,f.sunLights.value=i.state.sun,f.sunLightShadows.value=i.state.sunShadow,f.directionalLights.value=i.state.directional,f.directionalLightShadows.value=i.state.directionalShadow,f.spotLights.value=i.state.spot,f.spotLightShadows.value=i.state.spotShadow,f.rectAreaLights.value=i.state.rectArea,f.ltc_1.value=i.state.rectAreaLTC1,f.ltc_2.value=i.state.rectAreaLTC2,f.pointLights.value=i.state.point,f.pointLightShadows.value=i.state.pointShadow,f.hemisphereLights.value=i.state.hemi,f.sunShadowMatrix.value=i.state.sunShadowMatrix,f.sunShadowCascade.value=i.state.sunShadowCascade,f.directionalShadowMatrix.value=i.state.directionalShadowMatrix,f.spotLightMatrix.value=i.state.spotLightMatrix,f.spotLightMap.value=i.state.spotLightMap,f.pointShadowMatrix.value=i.state.pointShadowMatrix),r.numLightProbeGrids=En(j.state.lightProbeGridArray),r.currentProgram=d,r.uniformsList=null,d}function tr(e,t,n,r,i){let a=ft.get(e),o=a.currentProgram.id+`,`+r+`,`+i,s=a.programVariants.get(o);return s===void 0?(s=er(e,t,n),a.programVariants.set(o,s)):(a.currentProgram=s,a.uniformsList=null,a.outputColorSpace=r,a.toneMapping=i),s}function nr(e){if(e.uniformsList===null){let t=e.currentProgram.getUniforms();e.uniformsList=u1.seqWithValue(t.seq,e.uniforms)}return e.uniformsList}function rr(e,t){let n=ft.get(e);n.outputColorSpace=t.outputColorSpace,n.batching=t.batching,n.batchingColor=t.batchingColor,n.instancing=t.instancing,n.instancingColor=t.instancingColor,n.instancingMorph=t.instancingMorph,n.skinning=t.skinning,n.morphTargets=t.morphTargets,n.morphNormals=t.morphNormals,n.morphColors=t.morphColors,n.morphTargetsCount=t.morphTargetsCount,n.numClippingPlanes=t.numClippingPlanes,n.numIntersection=t.numClipIntersection,n.vertexAlphas=t.vertexAlphas,n.vertexTangents=t.vertexTangents,n.toneMapping=t.toneMapping}function ir(e,t,n,r,i){t.isScene!==!0&&(t=it),pt.resetTextureUnits();let a=t.fog,o=r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial?t.environment:null,s=ce===null?F.outputColorSpace:ce.isXRRenderTarget===!0?ce.texture.colorSpace:Cn.workingColorSpace,c=r.isMeshStandardMaterial||r.isMeshLambertMaterial&&!r.envMap||r.isMeshPhongMaterial&&!r.envMap,l=mt.get(r.envMap||o,c),u=r.vertexColors===!0&&!!n.attributes.color&&n.attributes.color.itemSize===4,d=!!n.attributes.tangent&&(!!r.normalMap||r.anisotropy>0),f=!!n.morphAttributes.position,p=!!n.morphAttributes.normal,m=!!n.morphAttributes.color,h=0;r.toneMapped&&(ce===null||ce.isXRRenderTarget===!0)&&(h=F.toneMapping);let g=n.morphAttributes.position||n.morphAttributes.normal||n.morphAttributes.color,_=g===void 0?0:g.length,v=ft.get(r),y=j.state.lights;if(Ee===!0&&(et===!0||e!==ue)){let t=e===ue&&r.id===le;Tt.setState(r,e,t)}let b=!1,x=!1;r.version===v.__version?v.needsLights&&v.lightsStateVersion!==y.state.version||i.isBatchedMesh&&v.batching===!1||!i.isBatchedMesh&&v.batching===!0||i.isBatchedMesh&&v.batchingColor===!0&&i._colorsTexture===null||i.isBatchedMesh&&v.batchingColor===!1&&i._colorsTexture!==null||i.isInstancedMesh&&v.instancing===!1||!i.isInstancedMesh&&v.instancing===!0||i.isSkinnedMesh&&v.skinning===!1||!i.isSkinnedMesh&&v.skinning===!0||i.isInstancedMesh&&v.instancingColor===!0&&i.instanceColor===null||i.isInstancedMesh&&v.instancingColor===!1&&i.instanceColor!==null||i.isInstancedMesh&&v.instancingMorph===!0&&i.morphTexture===null||i.isInstancedMesh&&v.instancingMorph===!1&&i.morphTexture!==null?b=!0:v.envMap===l?r.fog===!0&&v.fog!==a||v.numClippingPlanes!==void 0&&(v.numClippingPlanes!==Tt.numPlanes||v.numIntersection!==Tt.numIntersection)?b=!0:v.vertexAlphas===u&&v.vertexTangents===d&&v.morphTargets===f&&v.morphNormals===p&&v.morphColors===m&&v.morphTargetsCount===_&&v.numLightProbeGrids===En(j.state.lightProbeGridArray)?(v.outputColorSpace!==s||v.toneMapping!==h)&&(x=!0):b=!0:b=!0:(b=!0,v.__version=r.version);let S=v.currentProgram;(b===!0||x===!0)&&(S=x===!0?tr(r,t,i,s,h):er(r,t,i),ne&&r.isNodeMaterial&&ne.onUpdateProgram(r,S,v));let C=!1,w=!1,T=!1,E=S.getUniforms(),O=v.uniforms;if(L.useProgram(S.program)&&(T=w=C=!0),r.id!==le&&(le=r.id,w=!0),C||ue!==e){L.buffers.depth.getReversed()&&e.reversedDepth!==!0&&(e._reversedDepth=!0,e.updateProjectionMatrix()),E.setValue(I,`projectionMatrix`,e.projectionMatrix),E.setValue(I,`viewMatrix`,e.matrixWorldInverse);let t=E.map.cameraPosition;t!==void 0&&t.setValue(I,nt.setFromMatrixPosition(e.matrixWorld)),lt.logarithmicDepthBuffer&&E.setValue(I,`logDepthBufFC`,2/(Math.log(e.far+1)/Math.LN2)),(r.isMeshPhongMaterial||r.isMeshToonMaterial||r.isMeshLambertMaterial||r.isMeshBasicMaterial||r.isMeshStandardMaterial||r.isShaderMaterial)&&E.setValue(I,`isOrthographic`,e.isOrthographicCamera===!0),ue!==e&&(ue=e,T=w=!0)}if(v.needsLights&&(y.state.sunShadowMap.length>0&&E.setValue(I,`sunShadowMap`,y.state.sunShadowMap,pt),y.state.directionalShadowMap.length>0&&E.setValue(I,`directionalShadowMap`,y.state.directionalShadowMap,pt),y.state.spotShadowMap.length>0&&E.setValue(I,`spotShadowMap`,y.state.spotShadowMap,pt),y.state.pointShadowMap.length>0&&E.setValue(I,`pointShadowMap`,y.state.pointShadowMap,pt)),i.isSkinnedMesh){E.setOptional(I,i,`bindMatrix`),E.setOptional(I,i,`bindMatrixInverse`);let e=i.skeleton;e&&(e.boneTexture===null&&e.computeBoneTexture(),E.setValue(I,`boneTexture`,e.boneTexture,pt))}i.isBatchedMesh&&(E.setOptional(I,i,`batchingTexture`),E.setValue(I,`batchingTexture`,i._matricesTexture,pt),E.setOptional(I,i,`batchingIdTexture`),E.setValue(I,`batchingIdTexture`,i._indirectTexture,pt),E.setOptional(I,i,`batchingColorTexture`),i._colorsTexture!==null&&E.setValue(I,`batchingColorTexture`,i._colorsTexture,pt));let k=n.morphAttributes;if((k.position!==void 0||k.normal!==void 0||k.color!==void 0)&&rn.update(i,n,S),(w||v.receiveShadow!==i.receiveShadow)&&(v.receiveShadow=i.receiveShadow,E.setValue(I,`receiveShadow`,i.receiveShadow)),(r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial)&&r.envMap===null&&t.environment!==null&&(O.envMapIntensity.value=t.environmentIntensity),O.dfgLUT!==void 0&&(O.dfgLUT.value=yv()),w){if(E.setValue(I,`toneMappingExposure`,F.toneMappingExposure),v.needsLights&&ar(O,T),a&&r.fog===!0&&bt.refreshFogUniforms(O,a),bt.refreshMaterialUniforms(O,r,ve,_e,j.state.transmissionRenderTarget[e.id]),v.needsLights&&v.numLightProbeGrids>0){let e=D,t=0;for(let n of j.state.lightProbeGridArray)n.texture!==null&&(e.textures[t]=n.texture,e.min[t]=n.boundingBox.min,e.max[t]=n.boundingBox.max,e.resolution[t]=n.resolution,e.intensity[t]=n.intensity,t++);for(let n in e)e[n].length=t;O.probesSH.value=e.textures,O.probesMin.value=e.min,O.probesMax.value=e.max,O.probesResolution.value=e.resolution,O.probesIntensity.value=e.intensity}u1.upload(I,nr(v),O,pt)}if(r.isShaderMaterial&&r.uniformsNeedUpdate===!0&&(u1.upload(I,nr(v),O,pt),r.uniformsNeedUpdate=!1),r.isSpriteMaterial&&E.setValue(I,`center`,i.center),E.setValue(I,`modelViewMatrix`,i.modelViewMatrix),E.setValue(I,`normalMatrix`,i.normalMatrix),E.setValue(I,`modelMatrix`,i.matrixWorld),r.uniformsGroups!==void 0){let e=r.uniformsGroups;for(let t=0,n=e.length;t<n;t++){let n=e[t];ln.update(n,S),ln.bind(n,S)}}return S}function ar(e,t){e.ambientLightColor.needsUpdate=t,e.sunLights.needsUpdate=t,e.sunLightShadows.needsUpdate=t,e.directionalLights.needsUpdate=t,e.directionalLightShadows.needsUpdate=t,e.pointLights.needsUpdate=t,e.pointLightShadows.needsUpdate=t,e.spotLights.needsUpdate=t,e.spotLightShadows.needsUpdate=t,e.rectAreaLights.needsUpdate=t,e.hemisphereLights.needsUpdate=t}this.getActiveCubeFace=function(){return oe},this.getActiveMipmapLevel=function(){return se},this.getRenderTarget=function(){return ce},this.setRenderTargetTextures=function(e,t,n){let r=ft.get(e);r.__autoAllocateDepthBuffer=e.resolveDepthBuffer===!1,r.__autoAllocateDepthBuffer===!1&&(r.__useRenderToTexture=!1),ft.get(e.texture).__webglTexture=t,ft.get(e.depthTexture).__webglTexture=r.__autoAllocateDepthBuffer?void 0:n,r.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(e,t){let n=ft.get(e);n.__webglFramebuffer=t,n.__useDefaultFramebuffer=t===void 0},this.setRenderTarget=function(e,t=0,n=0){ce=e,oe=t,se=n;let r=null,i=!1,a=!1;if(e){let o=ft.get(e);if(o.__useDefaultFramebuffer!==void 0){L.bindFramebuffer(I.FRAMEBUFFER,o.__webglFramebuffer),de.copy(e.viewport),fe.copy(e.scissor),pe=e.scissorTest,L.viewport(de),L.scissor(fe),L.setScissorTest(pe),le=-1;return}if(o.__webglFramebuffer===void 0)pt.setupRenderTarget(e);else if(o.__hasExternalTextures)pt.rebindTextures(e,ft.get(e.texture).__webglTexture,ft.get(e.depthTexture).__webglTexture);else if(e.depthBuffer){let t=e.depthTexture;if(o.__boundDepthTexture!==t){if(t!==null&&ft.has(t)&&(e.width!==t.image.width||e.height!==t.image.height))throw Error(`THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.`);pt.setupDepthRenderbuffer(e)}}let s=e.texture;(s.isData3DTexture||s.isDataArrayTexture||s.isCompressedArrayTexture)&&(a=!0);let c=ft.get(e).__webglFramebuffer;e.isWebGLCubeRenderTarget?(r=Array.isArray(c[t])?c[t][n]:c[t],i=!0):r=e.samples>0&&pt.useMultisampledRTT(e)===!1?ft.get(e).__webglMultisampledFramebuffer:Array.isArray(c)?c[n]:c,de.copy(e.viewport),fe.copy(e.scissor),pe=e.scissorTest}else de.copy(xe).multiplyScalar(ve).round(),fe.copy(Se).multiplyScalar(ve).round(),pe=Ce;if(n!==0&&(r=re),L.bindFramebuffer(I.FRAMEBUFFER,r)&&L.drawBuffers(e,r),L.viewport(de),L.scissor(fe),L.setScissorTest(pe),i){let r=ft.get(e.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_CUBE_MAP_POSITIVE_X+t,r.__webglTexture,n)}else if(a){let r=t;for(let t=0;t<e.textures.length;t++){let i=ft.get(e.textures[t]);I.framebufferTextureLayer(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0+t,i.__webglTexture,n,r)}}else if(e!==null&&n!==0){let t=ft.get(e.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,t.__webglTexture,n)}le=-1};function or(e){let t=ft.get(e);return(t.__readFormat!==e.format||t.__readType!==e.type)&&(t.__readFormat=e.format,t.__readType=e.type,t.__formatReadable=lt.textureFormatReadable(e.format),t.__typeReadable=lt.textureTypeReadable(e.type)),t}this.readRenderTargetPixels=function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget)){R(`WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);return}let c=ft.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),Array.isArray(c)&&(c=c[0]),c){let o=L.getBoundFramebuffer(I.READ_FRAMEBUFFER);L.bindFramebuffer(I.READ_FRAMEBUFFER,c);try{let o=e.textures[s],c=o.format,l=o.type;e.textures.length>1&&I.readBuffer(I.COLOR_ATTACHMENT0+s);let u=or(o);if(u.__formatReadable===!1){R(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.`);return}if(u.__typeReadable===!1){R(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.`);return}t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i&&I.readPixels(t,n,r,i,sn.convert(c),sn.convert(l),a)}finally{L.bindFramebuffer(I.READ_FRAMEBUFFER,o)}}},this.readRenderTargetPixelsAsync=async function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget))throw Error(`THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);let c=ft.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),Array.isArray(c)&&(c=c[0]),c){if(t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i){let o=L.getBoundFramebuffer(I.READ_FRAMEBUFFER);L.bindFramebuffer(I.READ_FRAMEBUFFER,c);let l=e.textures[s],u=l.format,d=l.type;e.textures.length>1&&I.readBuffer(I.COLOR_ATTACHMENT0+s);let f=or(l);if(f.__formatReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.`);if(f.__typeReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.`);let p=I.createBuffer();I.bindBuffer(I.PIXEL_PACK_BUFFER,p),I.bufferData(I.PIXEL_PACK_BUFFER,a.byteLength,I.STREAM_READ),I.readPixels(t,n,r,i,sn.convert(u),sn.convert(d),0),I.bindBuffer(I.PIXEL_PACK_BUFFER,null),L.bindFramebuffer(I.READ_FRAMEBUFFER,o);let m=I.fenceSync(I.SYNC_GPU_COMMANDS_COMPLETE,0);return I.flush(),await tn(I,m,4),I.bindBuffer(I.PIXEL_PACK_BUFFER,p),I.getBufferSubData(I.PIXEL_PACK_BUFFER,0,a),I.bindBuffer(I.PIXEL_PACK_BUFFER,null),I.deleteBuffer(p),I.deleteSync(m),a}throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.`)}},this.copyFramebufferToTexture=function(e,t=null,n=0){let r=2**-n,i=Math.floor(e.image.width*r),a=Math.floor(e.image.height*r),o=t===null?0:t.x,s=t===null?0:t.y;pt.setTexture2D(e,0),L.activeTexture(I.TEXTURE0),I.copyTexSubImage2D(I.TEXTURE_2D,n,0,0,o,s,i,a),L.unbindTexture()},this.copyTextureToTexture=function(e,t,n=null,r=null,i=0,a=0){let o,s,c,l,u,d,f,p,m,h=e.isCompressedTexture?e.mipmaps[a]:e.image;if(n!==null)o=n.max.x-n.min.x,s=n.max.y-n.min.y,c=n.isBox3?n.max.z-n.min.z:1,l=n.min.x,u=n.min.y,d=n.isBox3?n.min.z:0;else{let t=2**-i;o=Math.floor(e.width*t),s=Math.floor(e.height*t),c=e.isDataArrayTexture?h.depth:e.isData3DTexture?Math.floor(h.depth*t):1,d=u=l=0}r===null?m=p=f=0:(f=r.x,p=r.y,m=r.z);let g=sn.convert(t.format),_=sn.convert(t.type),v;t.isData3DTexture?(pt.setTexture3D(t,0),v=I.TEXTURE_3D):t.isDataArrayTexture||t.isCompressedArrayTexture?(pt.setTexture2DArray(t,0),v=I.TEXTURE_2D_ARRAY):(pt.setTexture2D(t,0),v=I.TEXTURE_2D),L.activeTexture(I.TEXTURE0),L.pixelStorei(I.UNPACK_FLIP_Y_WEBGL,t.flipY),L.pixelStorei(I.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),L.pixelStorei(I.UNPACK_ALIGNMENT,t.unpackAlignment);let y=L.getParameter(I.UNPACK_ROW_LENGTH),b=L.getParameter(I.UNPACK_IMAGE_HEIGHT),x=L.getParameter(I.UNPACK_SKIP_PIXELS),S=L.getParameter(I.UNPACK_SKIP_ROWS),C=L.getParameter(I.UNPACK_SKIP_IMAGES);L.pixelStorei(I.UNPACK_ROW_LENGTH,h.width),L.pixelStorei(I.UNPACK_IMAGE_HEIGHT,h.height),L.pixelStorei(I.UNPACK_SKIP_PIXELS,l),L.pixelStorei(I.UNPACK_SKIP_ROWS,u),L.pixelStorei(I.UNPACK_SKIP_IMAGES,d);let w=e.isDataArrayTexture||e.isData3DTexture,T=t.isDataArrayTexture||t.isData3DTexture;if(e.isDepthTexture){let n=ft.get(e),r=ft.get(t),h=ft.get(n.__renderTarget),g=ft.get(r.__renderTarget);L.bindFramebuffer(I.READ_FRAMEBUFFER,h.__webglFramebuffer),L.bindFramebuffer(I.DRAW_FRAMEBUFFER,g.__webglFramebuffer);for(let n=0;n<c;n++)w&&(I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,ft.get(e).__webglTexture,i,d+n),I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,ft.get(t).__webglTexture,a,m+n)),I.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,I.DEPTH_BUFFER_BIT,I.NEAREST);L.bindFramebuffer(I.READ_FRAMEBUFFER,null),L.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else if(i!==0||e.isRenderTargetTexture||ft.has(e)){let n=ft.get(e),r=ft.get(t);L.bindFramebuffer(I.READ_FRAMEBUFFER,ie),L.bindFramebuffer(I.DRAW_FRAMEBUFFER,ae);for(let e=0;e<c;e++)w?I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,n.__webglTexture,i,d+e):I.framebufferTexture2D(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,n.__webglTexture,i),T?I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,r.__webglTexture,a,m+e):I.framebufferTexture2D(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,r.__webglTexture,a),i===0?T?I.copyTexSubImage3D(v,a,f,p,m+e,l,u,o,s):I.copyTexSubImage2D(v,a,f,p,l,u,o,s):I.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,I.COLOR_BUFFER_BIT,I.NEAREST);L.bindFramebuffer(I.READ_FRAMEBUFFER,null),L.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else T?e.isDataTexture||e.isData3DTexture?I.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h.data):t.isCompressedArrayTexture?I.compressedTexSubImage3D(v,a,f,p,m,h.width,h.height,c,g,h.data):I.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h):e.isDataTexture?I.texSubImage2D(I.TEXTURE_2D,a,f,p,o,s,g,_,h.data):e.isCompressedTexture?I.compressedTexSubImage2D(I.TEXTURE_2D,a,f,p,h.width,h.height,g,h.data):I.texSubImage2D(I.TEXTURE_2D,a,f,p,o,s,g,_,h);L.pixelStorei(I.UNPACK_ROW_LENGTH,y),L.pixelStorei(I.UNPACK_IMAGE_HEIGHT,b),L.pixelStorei(I.UNPACK_SKIP_PIXELS,x),L.pixelStorei(I.UNPACK_SKIP_ROWS,S),L.pixelStorei(I.UNPACK_SKIP_IMAGES,C),a===0&&t.generateMipmaps===!0&&t.mipmapsAutoUpdate===!0&&I.generateMipmap(v),L.unbindTexture()},this.initRenderTarget=function(e){ft.get(e).__webglFramebuffer===void 0&&pt.setupRenderTarget(e)},this.initTexture=function(e){e.isCubeTexture?pt.setTextureCube(e,0):e.isData3DTexture?pt.setTexture3D(e,0):e.isDataArrayTexture||e.isCompressedArrayTexture?pt.setTexture2DArray(e,0):pt.setTexture2D(e,0),L.unbindTexture()},this.resetState=function(){oe=0,se=0,ce=null,L.reset(),cn.reset()},typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}get coordinateSystem(){return vt}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=Cn._getDrawingBufferColorSpace(e),t.unpackColorSpace=Cn._getUnpackColorSpace()}},xv=`varying vec2 v; void main(){ v=uv; gl_Position=vec4(position.xy,0.,1.); }`,Sv=new H(new fd(2,2));Sv.frustumCulled=!1;var Cv=new cp,wv=new wi;wv.add(Sv);var Tv=(e,t)=>new Ed({vertexShader:xv,fragmentShader:e,uniforms:t,depthTest:!1,depthWrite:!1}),Ev=class{constructor(e){this.r=e,this.levels=[],this.samples=4,this.nLev=6,this.pre=Tv(`varying vec2 v; uniform sampler2D t; uniform vec2 px; void main(){ vec3 c=vec3(0.); 
      vec3 a=texture2D(t,v+px*vec2(-1.,-1.)).rgb,b=texture2D(t,v+px*vec2(1.,-1.)).rgb,d=texture2D(t,v+px*vec2(-1.,1.)).rgb,e=texture2D(t,v+px).rgb;
      float wa=1./(1.+max(a.r,max(a.g,a.b))),wb=1./(1.+max(b.r,max(b.g,b.b))),wd=1./(1.+max(d.r,max(d.g,d.b))),we=1./(1.+max(e.r,max(e.g,e.b)));
      c=(a*wa+b*wb+d*wd+e*we)/(wa+wb+wd+we); float m=max(c.r,max(c.g,c.b)); c*=smoothstep(.75,1.6,m); if(!(m<1e5)) c=vec3(0.); gl_FragColor=vec4(min(c,vec3(9.)),1.); }`,{t:{value:null},px:{value:new z}}),this.down=Tv(`varying vec2 v; uniform sampler2D t; uniform vec2 px; void main(){ vec3 c=texture2D(t,v).rgb*4.; c+=texture2D(t,v+px*vec2(-1.,-1.)).rgb+texture2D(t,v+px*vec2(1.,-1.)).rgb+texture2D(t,v+px*vec2(-1.,1.)).rgb+texture2D(t,v+px).rgb; gl_FragColor=vec4(c/8.,1.); }`,{t:{value:null},px:{value:new z}}),this.up=Tv(`varying vec2 v; uniform sampler2D t; uniform vec2 px; uniform float k; void main(){ vec3 c=vec3(0.); c+=texture2D(t,v+px*vec2(-2.,0.)).rgb+texture2D(t,v+px*vec2(2.,0.)).rgb+texture2D(t,v+px*vec2(0.,2.)).rgb+texture2D(t,v+px*vec2(0.,-2.)).rgb; c+=2.*(texture2D(t,v+px*vec2(-1.,1.)).rgb+texture2D(t,v+px).rgb+texture2D(t,v+px*vec2(1.,-1.)).rgb+texture2D(t,v+px*vec2(-1.,-1.)).rgb); gl_FragColor=vec4(c/12.*k,1.); }`,{t:{value:null},px:{value:new z},k:{value:1}}),this.up.blending=5,this.up.blendSrc=201,this.up.blendDst=201,this.up.transparent=!0;let t=[0,1,2,3].map(()=>new sr);this.u={t:{value:null},b:{value:null},time:{value:0},asp:{value:1},bloom:{value:.75},ab:{value:0},stop:{value:0},stopC:{value:new B(.5,.5,0)},tint:{value:new V(`#35e08a`)},rew:{value:0},hurt:{value:0},fade:{value:0},expo:{value:1},sh:{value:t},fev:{value:0},beat:{value:0},fevC:{value:new V(`#ffd24a`)}},this.comp=Tv(`varying vec2 v; uniform sampler2D t,b; uniform float time,asp,bloom,ab,stop,rew,hurt,fade,expo,fev,beat; uniform vec3 stopC,tint,fevC; uniform vec4 sh[4];
      float h(vec2 p){ return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.5453); }
      vec3 aces(vec3 x){ return clamp((x*(2.51*x+.03))/(x*(2.43*x+.59)+.14),0.,1.); }
      void main(){ vec2 u=v; vec2 A=vec2(asp,1.);
        for(int i=0;i<4;i++){ if(sh[i].w>.001){ vec2 d=(v-sh[i].xy)*A; float l=length(d); float w=.07; float k=(l-sh[i].z)/w; if(abs(k)<1.) u-=normalize(d+1e-5)/A*sin(k*3.14159)*sh[i].w*.03*(1.-abs(k)); } }
        if(rew>.001){ float y=floor(v.y*90.); u.x+=(h(vec2(y,floor(time*24.)))-.5)*.018*rew*step(.72,h(vec2(y*.3,floor(time*13.)))); }
        vec2 c=u-.5; float r2=dot(c*A,c*A); vec2 o=c*(ab*1.4+.0004+rew*.012)*(.4+r2*2.);
        vec3 col=vec3(texture2D(t,u+o).r,texture2D(t,u).g,texture2D(t,u-o).b);
        vec3 bl=texture2D(b,u).rgb; col+=bl*bloom;
        if(stop>.001){ float d=length((v-stopC.xy)*A); float e=stopC.z; float in1=smoothstep(e,e-.05,d)*stop; float g=dot(col,vec3(.3,.59,.11)); float keep=smoothstep(.35,1.6,max(col.r,max(col.g,col.b))-g); vec3 q=mix(vec3(g)*mix(vec3(.62,.8,.92),tint,.35)*1.15,col,clamp(keep*.85+.12,0.,1.)); col=mix(col,q,in1); col+=tint*exp(-pow((d-e)*26.,2.))*1.4*stop*step(e,2.2); }
        if(rew>.001){ float g=dot(col,vec3(.3,.59,.11)); col=mix(col,g*vec3(.55,.95,1.25),rew*.75); col*=1.-.22*rew*step(.5,fract(v.y*160.+time*3.)); }
        col*=expo; col=aces(col*.92); col=pow(col,vec3(1./2.2));
        float vg=smoothstep(1.25,.25,length(c*vec2(mix(1.,asp,.55),1.)*1.25)); col*=mix(.38,1.,vg);
        if(fev>.01){ float g=dot(col,vec3(.3,.59,.11)); col=mix(vec3(g),col,1.+.22*fev); vec2 q=abs(v-.5)*2.; float e=pow(max(q.x,q.y),7.)+pow(length(c*A)*1.15,5.)*.35; col+=pow(fevC,vec3(1./2.2))*e*fev*(.2+.3*beat); }
        col=mix(col,vec3(1.,.12,.08),hurt*(1.-vg)*.42);
        col+=(h(v*917.+fract(time))-.5)*.022; col*=1.-fade; gl_FragColor=vec4(col,1.); }`,this.u),this.si=0}setSize(e,t){if(e=Math.max(2,e|0),t=Math.max(2,t|0),e===this.w&&t===this.h&&this.samples===this._s)return;this.w=e,this.h=t,this._s=this.samples,this.main?.dispose(),this.levels.forEach(e=>e.dispose()),this.levels=[],this.main=new lr(e,t,{type:g,samples:this.samples});let n=e,r=t;for(let e=0;e<this.nLev;e++)n=Math.max(2,n>>1),r=Math.max(2,r>>1),this.levels.push(new lr(n,r,{type:g,depthBuffer:!1}));this.u.asp.value=e/t}shock(e,t,n=1){this.u.sh.value[this.si++%4].set(e,t,.01,n)}tick(e){for(let t of this.u.sh.value)t.w>0&&(t.z+=e*.95,t.w=Math.max(0,t.w-e*1.7));this.u.time.value=(this.u.time.value+e)%100}pass(e,t){Sv.material=e,this.r.setRenderTarget(t),this.r.render(wv,Cv)}render(e,t){let n=this.r;n.setRenderTarget(this.main),n.clear(),n.render(e,t);let r=n.autoClear;n.autoClear=!1;let i=this.levels;this.pre.uniforms.t.value=this.main.texture,this.pre.uniforms.px.value.set(1/this.w,1/this.h),this.pass(this.pre,i[0]);for(let e=1;e<i.length;e++)this.down.uniforms.t.value=i[e-1].texture,this.down.uniforms.px.value.set(1/i[e-1].width,1/i[e-1].height),this.pass(this.down,i[e]);for(let e=i.length-1;e>0;e--)this.up.uniforms.t.value=i[e].texture,this.up.uniforms.px.value.set(.5/i[e].width,.5/i[e].height),this.up.uniforms.k.value=.85,this.pass(this.up,i[e-1]);this.u.t.value=this.main.texture,this.u.b.value=i[0].texture,this.u.bloom.value=.3,this.pass(this.comp,null),n.autoClear=r}};function ey(e){let t=new wi,n=new xc(1,1,1),r=(e,r,i,a,o,s,c,l)=>{let u=new H(n,new ss({color:new V(e).multiplyScalar(r)}));u.position.set(i,a,o),u.scale.set(s,c,l),u.lookAt(0,0,0),t.add(u)},i=new H(new md(20,32,16),new Ed({side:1,vertexShader:`varying vec3 p; void main(){ p=normalize(position); gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }`,fragmentShader:`varying vec3 p; void main(){ float h=p.y*.5+.5; vec3 c=mix(vec3(.03,.033,.042),vec3(.42,.47,.55),pow(h,1.5)); c+=vec3(.05,.03,.015)*smoothstep(.1,-.4,abs(p.y)); gl_FragColor=vec4(c,1.); }`}));t.add(i),r(`#ffffff`,3.6,2,13,4,9,3.2,.1),r(`#dfe9ff`,1.1,-3,9,-9,8,.8,.1),r(`#dfeaff`,3.4,-11,7,4,2.2,9,.1),r(`#ffe2bd`,3.4,11,6,3,2.2,8,.1),r(`#ffffff`,3,3,9,11,7,1.2,.1),r(`#9fc4ff`,2.5,-6,2,-13,6,2,.1),r(`#ffc48a`,2,9,1,-10,4,1.5,.1);let a=new gh(e),o=a.fromScene(t,.015).texture;return a.dispose(),o}function ty(e,t=!1){let n=e[0].index!==null,r=new Set(Object.keys(e[0].attributes)),i=new Set(Object.keys(e[0].morphAttributes)),a={},o={},s=e[0].morphTargetsRelative,c=new So;c.morphTargetsRelative=s;let l=0;for(let u=0;u<e.length;++u){let d=e[u],f=0,p=0;if(n!==(d.index!==null))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them.`),null;for(let e in d.attributes){if(!r.has(e))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have compatible attributes; make sure "`+e+`" attribute exists among all geometries, or in none of them.`),null;a[e]===void 0&&(a[e]=[]),a[e].push(d.attributes[e]),f++}if(f!==r.size)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. Make sure all geometries have the same number of attributes.`),null;if(s!==d.morphTargetsRelative)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. .morphTargetsRelative must be consistent throughout all geometries.`),null;for(let t in d.morphAttributes){if(!i.has(t))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`.  .morphAttributes must be consistent throughout all geometries.`),null;if(d.morphAttributes[t].length!==e[0].morphAttributes[t].length)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have the same number of morph targets for the "`+t+`" morph attribute.`),null;o[t]===void 0&&(o[t]=[]),o[t].push(d.morphAttributes[t]),p++}if(p!==i.size)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. Make sure all geometries have the same number of morph attributes.`),null;if(t){let e;if(n)e=d.index.count;else if(d.attributes.position!==void 0)e=d.attributes.position.count;else return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. The geometry must have either an index or a position attribute`),null;c.addGroup(l,e,u),l+=e}}if(n){let t=0,n=[];for(let r=0;r<e.length;++r){let i=e[r].index;for(let e=0;e<i.count;++e)n.push(i.getX(e)+t);t+=e[r].attributes.position.count}c.setIndex(n)}for(let e in a){let t=ny(a[e]);if(!t)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the `+e+` attribute.`),null;c.setAttribute(e,t)}for(let e in o){let t=o[e][0].length;if(t!==0){c.morphAttributes=c.morphAttributes||{},c.morphAttributes[e]=[];for(let n=0;n<t;++n){let t=[];for(let r=0;r<o[e].length;++r)t.push(o[e][r][n]);let r=ny(t);if(!r)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the `+e+` morphAttribute.`),null;c.morphAttributes[e].push(r)}}}return c}function ny(e){let t,n,r,i=-1,a=0;for(let o=0;o<e.length;++o){let s=e[o];if(t===void 0&&(t=s.array.constructor),t!==s.array.constructor)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes.`),null;if(n===void 0&&(n=s.itemSize),n!==s.itemSize)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes.`),null;if(r===void 0&&(r=s.normalized),r!==s.normalized)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes.`),null;let c=s.isInterleavedBufferAttribute?h:s.gpuType;if(i===-1&&(i=c),i!==c)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes.`),null;a+=s.count*n}let o=new t(a),s=new io(o,n,r),c=0;for(let t=0;t<e.length;++t){let r=e[t];if(r.isInterleavedBufferAttribute){let e=c/n;for(let t=0,i=r.count;t<i;t++)for(let i=0;i<n;i++){let n=r.getComponent(t,i);s.setComponent(t+e,i,n)}}else o.set(r.array,c);c+=r.count*n}return i!==void 0&&(s.gpuType=i),s}new Int32Array(new Float64Array(1).buffer);function ry(e,t=Math.PI/3,n=1e-4){n=Math.max(n,2**-52);let r=e.index?e.toNonIndexed():e,i=r.attributes.position,a=i.count,o;if(i.isBufferAttribute===!0&&i.itemSize===3&&i.normalized===!1)o=i.array;else{o=new Float64Array(a*3);for(let e=0;e<a;e++)o[3*e+0]=i.getX(e),o[3*e+1]=i.getY(e),o[3*e+2]=i.getZ(e)}let s=Math.cos(t),c=(1+1e-10)/n,l=a/3,u=new Float64Array(l*3);for(let e=0;e<l;e++){let t=9*e,n=o[t+0],r=o[t+1],i=o[t+2],a=o[t+3],s=o[t+4],c=o[t+5],l=o[t+6],d=o[t+7],f=o[t+8],p=l-a,m=d-s,h=f-c,g=n-a,_=r-s,v=i-c,y=m*v-h*_,b=h*g-p*v,x=p*_-m*g,S=1/(Math.sqrt(y*y+b*b+x*x)||1);u[3*e+0]=y*S,u[3*e+1]=b*S,u[3*e+2]=x*S}let d=new Int32Array(a),f=new Float64Array(a*3),p=1;for(;p<a*2;)p<<=1;let m=p-1,h=new Int32Array(p),g=0;for(let e=0;e<a;e++){let t=3*e,n=Math.trunc(o[t+0]*c),r=Math.trunc(o[t+1]*c),i=Math.trunc(o[t+2]*c),a=(Math.imul(n,73856093)^Math.imul(r,19349663)^Math.imul(i,83492791))&m;for(;;){let t=h[a];if(t===0){let t=3*g;f[t+0]=n,f[t+1]=r,f[t+2]=i,h[a]=g+1,d[e]=g++;break}let o=3*(t-1);if(f[o+0]===n&&f[o+1]===r&&f[o+2]===i){d[e]=t-1;break}a=a+1&m}}let _=new Int32Array(g+1);for(let e=0;e<a;e++)_[d[e]+1]++;for(let e=0;e<g;e++)_[e+1]+=_[e];let v=new Int32Array(a),y=_.slice(0,g);for(let e=0;e<l;e++){let t=3*e;v[y[d[t+0]]++]=e,v[y[d[t+1]]++]=e,v[y[d[t+2]]++]=e}let b=new Float32Array(a*3);for(let e=0;e<l;e++){let t=3*e,n=u[t+0],r=u[t+1],i=u[t+2];for(let e=0;e<3;e++){let a=t+e,o=d[a],c=0,l=0,f=0;for(let e=_[o],t=_[o+1];e<t;e++){let t=3*v[e],a=u[t+0],o=u[t+1],d=u[t+2];n*a+r*o+i*d>s&&(c+=a,l+=o,f+=d)}let p=1/(Math.sqrt(c*c+l*l+f*f)||1);b[3*a+0]=c*p,b[3*a+1]=l*p,b[3*a+2]=f*p}}return r.setAttribute(`normal`,new io(b,3,!1)),r}var iy=new B;function ay(e,t,n,r,i,a){let o=2*Math.PI*i/4,s=Math.max(a-2*i,0),c=Math.PI/4;iy.copy(t),iy[r]=0,iy.normalize();let l=.5*o/(o+s),u=1-iy.angleTo(e)/c;return Math.sign(iy[n])===1?u*l:s/(o+s)+l+l*(1-u)}var oy=class e extends xc{constructor(e=1,t=1,n=1,r=2,i=.1){let a=r*2+1;if(i=Math.min(e/2,t/2,n/2,i),super(1,1,1,a,a,a),this.type=`RoundedBoxGeometry`,this.parameters={width:e,height:t,depth:n,segments:r,radius:i},a===1)return;let o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;let s=new B,c=new B,l=new B(e,t,n).divideScalar(2).subScalar(i),u=this.attributes.position.array,d=this.attributes.normal.array,f=this.attributes.uv.array,p=u.length/6,m=new B,h=.5/a;for(let r=0,a=0;r<u.length;r+=3,a+=2)switch(s.fromArray(u,r),c.copy(s),c.x-=Math.sign(c.x)*h,c.y-=Math.sign(c.y)*h,c.z-=Math.sign(c.z)*h,c.normalize(),u[r+0]=l.x*Math.sign(s.x)+c.x*i,u[r+1]=l.y*Math.sign(s.y)+c.y*i,u[r+2]=l.z*Math.sign(s.z)+c.z*i,d[r+0]=c.x,d[r+1]=c.y,d[r+2]=c.z,Math.floor(r/p)){case 0:m.set(1,0,0),f[a+0]=ay(m,c,`z`,`y`,i,n),f[a+1]=1-ay(m,c,`y`,`z`,i,t);break;case 1:m.set(-1,0,0),f[a+0]=1-ay(m,c,`z`,`y`,i,n),f[a+1]=1-ay(m,c,`y`,`z`,i,t);break;case 2:m.set(0,1,0),f[a+0]=1-ay(m,c,`x`,`z`,i,e),f[a+1]=ay(m,c,`z`,`x`,i,n);break;case 3:m.set(0,-1,0),f[a+0]=1-ay(m,c,`x`,`z`,i,e),f[a+1]=1-ay(m,c,`z`,`x`,i,n);break;case 4:m.set(0,0,1),f[a+0]=1-ay(m,c,`x`,`y`,i,e),f[a+1]=1-ay(m,c,`y`,`x`,i,t);break;case 5:m.set(0,0,-1),f[a+0]=ay(m,c,`x`,`y`,i,e),f[a+1]=1-ay(m,c,`y`,`x`,i,t)}}static fromJSON(t){return new e(t.width,t.height,t.depth,t.segments,t.radius)}},W=Math.PI*2,sy=new fr,cy=new gn,ly=new Sr,uy=new B,dy=new B;function G(e,t=0,n=0,r=0,i=0,a=0,o=0,s=1,c=s,l=s){return sy.compose(uy.set(t,n,r),cy.setFromEuler(ly.set(i,a,o,`YXZ`)),dy.set(s,c,l)),e.applyMatrix4(sy),e}var K=(e,t,n,r=.02,i=1)=>{let a=Math.min(e,t,n)*.49;return new oy(e,t,n,i,Math.min(r,a))},q=(e,t,n,r=32,i=!1)=>new Cc(e,t,n,r,1,i),fy=(e,t=96)=>new ud(e.map(e=>new z(e[0],e[1])),t),py=e=>{let t=e.index?e.toNonIndexed():e;return t.computeVertexNormals(),t};function my(e){let t=e.map(e=>{e=e.index?e.toNonIndexed():e;for(let t of Object.keys(e.attributes))[`position`,`normal`,`uv`,`color`,`aP`].includes(t)||e.deleteAttribute(t);return e});if(t.length===1)return t[0];let n=ty(t,!1);if(!n)throw Error(`fusion impossible`);return n}function hy(e,t,n,{hole:r=.25,spokes:i=0,depth:a=.16,bevel:o=.02,curve:s=5}={}){let c=new Sl,l=e*(1-a),u=W/t;for(let n=0;n<t;n++){let t=n*u,r=(e,n)=>[Math.cos(t+n*u)*e,Math.sin(t+n*u)*e];n?c.lineTo(...r(l,0)):c.moveTo(...r(l,0)),c.lineTo(...r(l,.26)),c.lineTo(...r(e,.38)),c.lineTo(...r(e,.64)),c.lineTo(...r(l,.76))}if(c.closePath(),r){let t=new xl;t.absarc(0,0,e*r*(i?.45:1),0,W,!0),c.holes.push(t)}for(let t=0;t<i;t++){let n=new xl,r=t/i*W,a=W/i,o=e*.27,s=l*.8,u=.32*a,d=.13*a;n.absarc(0,0,s,r+d,r+a-d,!1),n.absarc(0,0,o,r+a-u,r+u,!0),n.closePath(),c.holes.push(n)}let d=new od(c,{depth:n,bevelEnabled:o>0,bevelSize:o,bevelThickness:o,bevelSegments:1,curveSegments:s,steps:1});return d.translate(0,0,-n/2),d.rotateX(-Math.PI/2),d}function gy(e,t,n=.02){let r=new od(new Sl(e.map(e=>new z(e[0],e[1]))),{depth:t,bevelEnabled:n>0,bevelSize:n,bevelThickness:n,bevelSegments:2,curveSegments:6});return r.rotateX(-Math.PI/2),r}function _y(e,t,n=1,r=0){let i=[];for(let a=0;a<96;a++){let o=a/96*W,s=Math.cos(Math.PI/t)/Math.cos((o+r+W)%(W/t)-Math.PI/t),c=e*(1-n+s*n*1.06);i.push([Math.cos(o)*c,Math.sin(o)*c])}return i}var vy=[`XII`,`I`,`II`,`III`,`IV`,`V`,`VI`,`VII`,`VIII`,`IX`,`X`,`XI`,`XII`],yy=[{id:`emeraude`,name:`L'Émeraude`,tag:`Fige`,color:`#35e08a`,cost:0,special:`Arrêt sur image`,scd:11,desc:`Tire ses trotteuses. Un coup sur cinq bloque le mécanisme touché.`,sdesc:`Fige tout ce qui t’entoure pendant 3 secondes.`,lv:[`2 trotteuses par tir`,`Fige un coup sur trois, traverse 1 ennemi`,`3 trotteuses par tir`,`Cadence +35 %, gel deux fois plus long`]},{id:`tourbillon`,name:`Le Tourbillon`,tag:`Rebondit`,color:`#ffb648`,cost:0,special:`Grand démontage`,scd:11,desc:`Lance les rouages de son propre mouvement. Ils ricochent d’ennemi en ennemi.`,sdesc:`12 rouages tournent autour de toi, puis partent dans tous les sens.`,lv:[`Rebonds +2`,`2 rouages par lancer`,`Rouages plus larges, dégâts +40 %`,`3 rouages, rebonds +3`]},{id:`detonante`,name:`La Détonante`,tag:`Explose dedans`,color:`#ff5a3c`,cost:0,special:`Compte à rebours`,scd:12,desc:`La charge pénètre l’ennemi, bipe trois fois, puis explose de l’intérieur.`,sdesc:`Plante une charge dans les 10 ennemis les plus proches.`,lv:[`Explosion plus large`,`2 charges par tir`,`Dégâts +50 %`,`Chaque explosion sème 3 mini-charges`]},{id:`detective`,name:`La Détective`,tag:`Endort`,color:`#7fb4ff`,cost:0,special:`Flagrant délit`,scd:12,desc:`Le couvercle s’ouvre, vise le plus dangereux, et tac : fléchette. Un ennemi endormi prend ×3 au coup suivant.`,sdesc:`Verrouille 8 cibles et les pique toutes en même temps.`,lv:[`Dégâts +40 %`,`Vise 2 cibles à la fois`,`Le coup sur un endormi fait ×4`,`Vise 3 cibles à la fois`]},{id:`retrograde`,name:`La Rétrograde`,tag:`Fait reculer`,color:`#5fe3ff`,cost:0,special:`Marche arrière`,scd:10,desc:`Une onde large qui repousse tout sur son passage.`,sdesc:`Les ennemis refont leur trajet à l’envers et leurs tirs se retournent contre eux.`,lv:[`Onde plus large`,`Repousse deux fois plus fort`,`Dégâts +60 %`,`Tire aussi une onde derrière toi`]},{id:`etoilee`,name:`L'Étoilée`,tag:`Relie`,color:`#b9c8ff`,cost:0,special:`Pluie d’étoiles`,scd:12,desc:`Sème des étoiles qui restent en l’air. Un fil de lumière les relie et coupe tout ce qui passe.`,sdesc:`16 étoiles tombent du ciel sur les ennemis, et restent accrochées.`,lv:[`Une étoile de plus dans le ciel`,`2 étoiles par tir`,`Fils deux fois plus brûlants`,`Les étoiles éclatent en s’éteignant`]},{id:`vibrante`,name:`La Vibrante`,tag:`Sonne`,color:`#e05bff`,cost:0,special:`Debout !`,scd:12,desc:`Elle fait alarme. Chaque sonnerie envoie un anneau qui secoue tout le monde, et une sur quatre est énorme.`,sdesc:`Trois sonneries géantes : les ennemis sont sonnés et leurs tirs s’effacent.`,lv:[`Anneaux plus grands`,`Dégâts +40 %`,`Une sonnerie sur trois est énorme`,`Chaque anneau est suivi d’un écho`]},{id:`jouvence`,name:`La Jouvence`,tag:`Rapetisse`,color:`#ff8fd0`,cost:60,special:`Retour à l’atelier`,scd:13,desc:`Rajeunit les machines : elles redeviennent des pièces minuscules. Roule dessus pour les écraser.`,sdesc:`Rapetisse tout ce qui t’entoure.`,lv:[`Bulle plus large`,`Rapetisse en 1 seul coup`,`Les minis fuient, dégâts +50 %`,`Écraser un mini te soigne`]},{id:`patine`,name:`La Patine`,tag:`Vieillit`,color:`#4fd1a5`,cost:80,special:`Cent ans`,scd:13,desc:`Souffle un nuage d’oxyde. Les machines rouillent, ralentissent et tombent en poussière.`,sdesc:`Un siècle passe : tout l’écran rouille d’un coup.`,lv:[`Souffle plus long`,`La rouille ronge +50 %`,`La poussière contamine les voisins`,`Souffle deux fois plus large`]},{id:`medaillee`,name:`La Médaillée`,tag:`Déploie des tourelles`,color:`#ffd75e`,cost:110,special:`Collection complète`,scd:14,desc:`Lance des médailles. Une sur quatre se plante au sol et devient une petite tourelle.`,sdesc:`Déploie 5 tourelles en cercle.`,lv:[`3 tourelles à la fois`,`Les tourelles tirent plus vite`,`Dégâts +50 %`,`5 tourelles à la fois`]},{id:`solaire`,name:`La Solaire`,tag:`Brûle`,color:`#ffe27a`,cost:140,special:`Midi pile`,scd:13,desc:`Un rayon continu qui traverse tout.`,sdesc:`Deux aiguilles de lumière balaient toute l’arène.`,lv:[`Rayon plus long`,`Rayon deux fois plus large`,`Dégâts +50 %`,`Deuxième rayon`]},{id:`abyssale`,name:`L'Abyssale`,tag:`Aspire`,color:`#3d8bff`,cost:170,special:`La Fosse`,scd:13,desc:`Des bulles lourdes qui traînent les ennemis avec elles et les trempent.`,sdesc:`Un vortex aspire tout, puis implose.`,lv:[`Bulles plus grosses`,`Dégâts +40 %`,`2 bulles par tir`,`Les bulles éclatent en fin de course`]},{id:`agent`,name:`L'Agent`,tag:`Scanne`,color:`#a58bff`,cost:200,special:`Hologramme`,scd:13,desc:`Un laser de scan accroche sa cible tout seul. Une cible scannée prend +35 % de tous les dégâts.`,sdesc:`Projette un leurre que tout le monde attaque, puis il explose.`,lv:[`Portée +30 %`,`Scanne 2 cibles`,`Dégâts +50 %`,`Scanne 4 cibles`]},{id:`metamorphe`,name:`La Métamorphe`,tag:`Te transforme`,color:`#a6ff3d`,cost:250,special:`Métamorphose`,scd:17,desc:`Tire du plasma instable. Mais surtout : tourne sa lunette, et tu changes de forme.`,sdesc:`Boule d’acier, bobine d’éclairs ou comète. La forme change à chaque fois.`,lv:[`Plasma +40 %`,`Transformation +2 s`,`2 tirs de plasma`,`Transformation +2 s, dégâts des formes +60 %`]}],by={emeraude:{perk:`echap`,name:`Émeraude impériale`,desc:`Éventail de 5 trotteuses, et un coup sur deux fige.`},tourbillon:{perk:`ressort`,name:`Triple tourbillon`,desc:`4 grands rouages tournent autour de toi en permanence.`},detonante:{perk:`lume`,name:`Réaction en chaîne`,desc:`Chaque charge explose deux fois, la seconde plus fort.`},detective:{perk:`rubis`,name:`Affaire classée`,desc:`5 cibles à la fois, et chaque piqûre endort aussi les voisins.`},retrograde:{perk:`huile`,name:`Contretemps`,desc:`Ondes dans les 4 directions, et elles renvoient les tirs.`},etoilee:{perk:`reserve`,name:`Voûte étoilée`,desc:`Les étoiles se referment en figure : tout ce qui est dedans brûle.`},vibrante:{perk:`complic`,name:`Grande sonnerie`,desc:`Toutes les sonneries sont énormes et repoussent.`},jouvence:{perk:`aimant`,name:`Fontaine de jouvence`,desc:`3 bulles par tir, et les minis explosent quand tu les écrases.`},patine:{perk:`etanche`,name:`Vert-de-gris`,desc:`Le nuage tourne tout autour de toi.`},medaillee:{perk:`reserve`,name:`Médaille d’or`,desc:`8 tourelles, et elles tirent dans deux directions.`},solaire:{perk:`saphir`,name:`Zénith`,desc:`5 rayons en étoile balaient l’arène avec toi.`},abyssale:{perk:`antichoc`,name:`Grands fonds`,desc:`Chaque bulle finit en petit vortex.`},agent:{perk:`complic`,name:`Réseau`,desc:`7 cibles, et le laser saute de l’une à l’autre.`},metamorphe:{perk:`echap`,name:`Forme ultime`,desc:`3 tirs, et la transformation dure deux fois plus longtemps.`}};by.reve={perk:`lume`,name:`Le rêve accompli`,desc:`Un tir de plus, dégâts +30 %, et tes pièces brillent d’or.`};var xy=Object.fromEntries(yy.map((e,t)=>[e.id,{...e,i:t}]));xy.reve={id:`reve`,i:14,name:`Montre de rêve`,tag:`Sur mesure`,color:`#cfe0ee`,cost:0,special:`Pouvoir de la lunette`,scd:12,desc:`La montre que tu as composée, pièce par pièce.`,sdesc:`Dépend de la lunette que tu as montée.`,lv:[`Dégâts +25 %`,`Un tir de plus`,`L’effet du cadran arrive deux fois plus souvent`,`Cadence +30 %`]};var Sy=[{id:`ressort`,name:`Ressort moteur`,desc:`Dégâts +12 %`,icon:`spring`},{id:`echap`,name:`Échappement`,desc:`Cadence de tir +10 %`,icon:`escape`},{id:`saphir`,name:`Verre saphir`,desc:`Solidité max +25, et répare 25`,icon:`glass`},{id:`huile`,name:`Huile fine`,desc:`Vitesse +7 %`,icon:`drop`},{id:`rubis`,name:`Pivot rubis`,desc:`Coup critique +7 % (dégâts ×2)`,icon:`jewel`},{id:`aimant`,name:`Aimant`,desc:`Ramassage +40 %`,icon:`magnet`},{id:`reserve`,name:`Réserve de marche`,desc:`Tension +20 %, Overwind +0,4 s`,icon:`gauge`},{id:`antichoc`,name:`Antichoc`,desc:`Esquive plus fréquente, et elle blesse`,icon:`dash`},{id:`etanche`,name:`Étanchéité`,desc:`Dégâts reçus −9 %`,icon:`shield`},{id:`complic`,name:`Complication`,desc:`Recharge des pouvoirs −10 %`,icon:`moon`},{id:`lume`,name:`Lume`,desc:`Zones d’effet +10 %`,icon:`lume`}],Cy={verre:{name:`Bris de verre`,how:`Fais exploser un ennemi figé : il vole en éclats.`},pichenette:{name:`Pichenette`,how:`Repousse un ennemi rapetissé : il devient un projectile.`},grippage:{name:`Grippage`,how:`Touche un ennemi rouillé avec un rouage.`},delit:{name:`Flagrant délit`,how:`Frappe un ennemi endormi.`},oxyde:{name:`Nuage d’oxyde`,how:`Fais exploser un ennemi rouillé : la rouille se répand.`},implosion:{name:`Implosion`,how:`Déclenche une explosion dans un vortex.`},prisme:{name:`Prisme`,how:`Passe un rayon solaire à travers un ennemi figé.`},reveil:{name:`Réveil brutal`,how:`Fais sonner la Vibrante sur un ennemi endormi.`},ciel:{name:`Carillon céleste`,how:`Fais passer une sonnerie sur une étoile : elle éclate.`},pile:{name:`Pile à plat`,how:`Fais exploser une pile au milieu de 4 ennemis.`},circuit:{name:`Court-circuit`,how:`Touche un ennemi trempé avec du plasma ou des éclairs.`}},wy={gear:{name:`Rouage`,hp:15,spd:4.3,r:.8,dmg:8,xp:1},spring:{name:`Ressort`,hp:24,spd:0,r:.75,dmg:10,xp:2},pin:{name:`Goupille`,hp:18,spd:3.2,r:.65,dmg:13,xp:2},alarm:{name:`Réveil`,hp:26,spd:5.4,r:.85,dmg:20,xp:2},quartz:{name:`Quartz`,hp:34,spd:2.4,r:.85,dmg:9,xp:3},glass:{name:`Sablier`,hp:60,spd:1.8,r:.95,dmg:8,xp:4},pile:{name:`Pile`,hp:10,spd:0,r:.8,dmg:0,xp:0},barrel:{name:`Barillet`,hp:150,spd:2.3,r:1.4,dmg:17,xp:6},b3:{name:`Le Grand Rouage`,hp:2300,spd:3.2,r:2.7,dmg:18,xp:30,boss:1},b6:{name:`Le Balancier`,hp:6800,spd:3,r:2.3,dmg:18,xp:40,boss:1},b9:{name:`Le Cristal Maître`,hp:14e3,spd:0,r:2.4,dmg:18,xp:50,boss:1},b12:{name:`Le Grand Mouvement`,hp:34e3,spd:0,r:3.6,dmg:20,xp:60,boss:1}},Ty={3:`b3`,6:`b6`,9:`b9`,0:`b12`};function Ey(e){return[[`gear`,10],[`spring`,e>=2?5:0],[`pin`,e>=3?4:0],[`alarm`,e>=4?3.5:0],[`quartz`,e>=5?3.2:+(e===2)],[`barrel`,e>=6?1.6+e*.08:0],[`glass`,e>=7?1.1:0]]}var e2={nuit:{name:`Nuit phosphorescente`,desc:`Les lumières s’éteignent, tes effets brûlent +40 %`,from:2,color:`#7dffc0`},or:{name:`Heure dorée`,desc:`Expérience doublée, rubis plus fréquents`,from:2,color:`#ffcf52`},mini:{name:`Petites pièces`,desc:`Tout le monde est minuscule : écrase-les !`,from:2,color:`#ff8fd0`},huile:{name:`Huile renversée`,desc:`Ça glisse, et les ennemis volent quand tu les frappes`,from:4,color:`#ffb648`},geant:{name:`Grosses pièces`,desc:`Peu d’ennemis, mais énormes et généreux`,from:4,color:`#ff7a5c`},pointe:{name:`Heure de pointe`,desc:`Une marée de rouages, points doublés`,from:5,color:`#ff5a3c`},piles:{name:`Livraison de piles`,desc:`Des piles partout : tire dessus !`,from:2,color:`#5fe3ff`}},t2={geant:{name:`Couronne géante`,desc:`Tu es énorme : écrase tout !`,t:7,color:`#35e08a`},turbo:{name:`Ressort fou`,desc:`Cadence de tir triplée !`,t:7,color:`#ffb648`},boum:{name:`Coup de gong`,desc:`Tout l’écran y passe !`,t:0,color:`#e05bff`}},n2=[[25,`Bien remonté`],[60,`Bien huilé`],[120,`Haute précision`],[200,`Chronomètre certifié`],[350,`Hors catégorie`],[600,`Hors du cadran`]],r2=[{id:`elite`,name:`Première pièce rare`,desc:`Détruis un ennemi doré`,r:10},{id:`b3`,name:`Trois heures pile`,desc:`Arrête le Grand Rouage`,r:15},{id:`b6`,name:`Six heures pile`,desc:`Arrête le Balancier`,r:25},{id:`b9`,name:`Neuf heures pile`,desc:`Arrête le Cristal Maître`,r:40},{id:`b12`,name:`Minuit`,desc:`Arrête le Grand Mouvement`,r:80},{id:`evo`,name:`Maître horloger`,desc:`Fabrique un chef-d’œuvre`,r:30},{id:`evo2`,name:`Double signature`,desc:`2 chefs-d’œuvre dans la même partie`,r:60},{id:`serie`,name:`Haute précision`,desc:`120 mécanismes à la suite`,r:25},{id:`serie2`,name:`Hors catégorie`,desc:`350 mécanismes à la suite`,r:60},{id:`ecrase`,name:`Pas un pour rattraper l’autre`,desc:`Écrase 40 ennemis minuscules dans une partie`,r:25},{id:`pile`,name:`Électricien`,desc:`Fais exploser 10 piles dans une partie`,r:20},{id:`intact`,name:`Sans une rayure`,desc:`Passe une heure entière sans être touché (dès la IV)`,r:30},{id:`cadeaux`,name:`Les trois du poignet`,desc:`Porte l'Émeraude, l'Étoilée et la Vibrante ensemble`,r:40},{id:`reve`,name:`Horloger de ses rêves`,desc:`Termine 6 heures avec une montre que tu as composée`,r:40},{id:`harmonie`,name:`Montre parfaite`,desc:`Monte 6 pièces de la même famille`,r:80},{id:`parfait`,name:`À la seconde près`,desc:`Réussis 10 esquives parfaites dans une partie`,r:30},{id:`equipe`,name:`Bien engrenés`,desc:`Remonte un coéquipier arrêté`,r:30},{id:`combos`,name:`Tout s’emboîte`,desc:`Découvre tous les combos`,r:80}],i2=[{id:`hp`,name:`Boîtier renforcé`,desc:`Solidité +10`,max:5,cost:e=>20+e*20},{id:`dmg`,name:`Alliage trempé`,desc:`Dégâts +5 %`,max:5,cost:e=>25+e*25},{id:`mag`,name:`Aimant de poche`,desc:`Ramassage +20 %`,max:3,cost:e=>15+e*15},{id:`reroll`,name:`Tiroir de pièces`,desc:`+1 relance des cartes`,max:3,cost:e=>30+e*30},{id:`luck`,name:`Loupe d’horloger`,desc:`Rubis gagnés +15 %`,max:4,cost:e=>40+e*30}],a2=[{a:`#0fa862`,b:`#033a22`,line:`#c9ffe2`,glow:`#35e08a`,metal:`#c9d2da`,fog:`#04120c`},{a:`#1c62c8`,b:`#061c4a`,line:`#cfe6ff`,glow:`#5aa8ff`,metal:`#d5dbe4`,fog:`#030917`},{a:`#7a3fd0`,b:`#1c0a40`,line:`#eadcff`,glow:`#b48bff`,metal:`#e0b49a`,fog:`#0a0416`},{a:`#4a5563`,b:`#0b0e13`,line:`#ffe2a6`,glow:`#ffc24a`,metal:`#d9b468`,fog:`#06070a`}],o2=[[0,13.5,5.2],[-13.2,-3.5,3.4],[12.6,-6,2.8]],s2=class{constructor(){let e=this.group=new hi;this.u={uT:{value:0},uA:{value:new V},uB:{value:new V},uL:{value:new V},uG:{value:new V},uH:{value:1},uM:{value:0},uP:{value:new sr},uPC:{value:new V},uFl:{value:0},uN:{value:0},uStop:{value:0}};let t=o2.map(e=>`vec3(${e.map(e=>e.toFixed(2)).join(`,`)})`),n=this.fm=new tf({metalness:.35,roughness:.62,envMapIntensity:.4});n.onBeforeCompile=e=>{Object.assign(e.uniforms,this.u),e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
varying vec3 vW;`).replace(`#include <begin_vertex>`,`#include <begin_vertex>
vW=(modelMatrix*vec4(position,1.)).xyz;`),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
        varying vec3 vW; uniform float uT,uH,uM,uFl,uN,uStop; uniform vec3 uA,uB,uL,uG,uPC; uniform vec4 uP;
        float fh(float n){ return fract(sin(n)*43758.5453); }
        float sb(vec2 p,vec2 a,vec2 b,float w){ vec2 q=p-a,d=b-a; float h=clamp(dot(q,d)/dot(d,d),0.,1.); return length(q-d*h)-w; }
        vec2 dr(float a){ return vec2(sin(a),-cos(a)); }
        float ln(float d,float w){ float f=fwidth(d)*1.2; return 1.-smoothstep(w-f*.5,w+f,abs(d)); }
        vec3 emi;`).replace(`#include <map_fragment>`,`
        vec2 p=vW.xz; float r=length(p); emi=vec3(0.);
        ${t.map(e=>`if(length(p-${e}.xy)<${e}.z) discard;`).join(`
`)}
        float an=atan(p.x,-p.y); float a01=fract(an/6.2831853+1.); vec3 base=mix(uA,uB,smoothstep(1.,30.,r));
        float f=a01*900.; float st=mix(fh(floor(f)),fh(floor(f)+1.),fract(f)); float st2=fh(floor(a01*2600.)); st=mix(.5,st,smoothstep(1.,9.,r)); st2=mix(.5,st2,smoothstep(8.,22.,r));
        base*=(.62+.36*st+.16*st2)*.5;
        // guilloché central
        float gu=sin(r*7.+sin(an*24.)*1.2); float cen=smoothstep(8.6,8.4,r); base=mix(base,uA*.55*(.75+.35*gu*smoothstep(1.,4.,r)),cen*.75);
        float L=0.; L+=ln(r-8.5,.05)+ln(r-24.6,.035)+ln(r-28.4,.05)*.8;
        float m60=abs(fract(a01*60.+.5)-.5)/60.*6.2831853*r; float m12=abs(fract(a01*12.+.5)-.5)/12.*6.2831853*r;
        float band=step(27.,r)*step(r,28.2); L+=(1.-smoothstep(.03,.07,m60))*band; L+=(1.-smoothstep(.12,.17,m12))*step(26.2,r)*step(r,28.2);
        ${t.map(e=>`{ float d=length(p-${e}.xy)-${e}.z; L+=ln(d-.55,.04); base*=.55+.45*smoothstep(0.,1.6,d); }`).join(`
`)}
        diffuseColor.rgb=mix(base,uL*.6,clamp(L,0.,1.)*.6); diffuseColor.rgb*=1.-.68*uN; emi+=uG*clamp(L,0.,1.)*uN*1.3; // la nuit, les traits deviennent phosphorescents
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
        float pd=length(p-uP.xy); emi+=uPC*exp(-pd*pd*.045)*uP.z*(.02+diffuseColor.rgb*.55); emi+=uA*uFl*.6*exp(-r*.05);`).replace(`#include <emissivemap_fragment>`,`#include <emissivemap_fragment>
        { vec3 V=normalize(cameraPosition-vW); vec3 T=normalize(vec3(p.x,0.,p.y)+1e-4); vec3 H1=normalize(V+normalize(vec3(.35,1.,-.55))),H2=normalize(V+normalize(vec3(-.9,.8,.2))); float a1=dot(T,H1),b1=dot(T,H2); float s1=pow(max(0.,1.-a1*a1),70.)+.6*pow(max(0.,1.-b1*b1),50.); emi+=uA*s1*(.35+.5*st+.4*st2)*.34*smoothstep(1.5,9.,r)*(1.-.85*uN); }
        totalEmissiveRadiance+=emi;`)};let r=new H(new Sc(30,128).rotateX(-Math.PI/2),n);r.receiveShadow=!0,e.add(r);let i=document.createElement(`canvas`);i.width=1024,i.height=768;let a=i.getContext(`2d`);a.fillStyle=`#fff`,a.textAlign=`center`,a.textBaseline=`middle`;for(let e=0;e<12;e++){let t=vy[e];a.font=`600 ${t.length>3?118:150}px "Jost Variable", Futura, sans-serif`,a.fillText(t,e%4*256+128,Math.floor(e/4)*256+136,236)}let o=new _c(i);o.anisotropy=8;let s=[];for(let e=0;e<12;e++){let t=new fd(4.6,4.6),n=t.attributes.uv;for(let t=0;t<4;t++)n.setXY(t,(n.getX(t)+e%4)/4,1-(Math.floor(e/4)+1-n.getY(t))/3);t.rotateX(-Math.PI/2);let r=e/12*W;s.push(G(t,Math.sin(r)*22.2,.03,-Math.cos(r)*22.2,0,e>3&&e<9?-r+Math.PI:-r,0))}this.num=new H(my(s),new tf({alphaMap:o,transparent:!0,metalness:.6,roughness:.6,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,emissive:`#ffffff`,emissiveIntensity:.04})),e.add(this.num);let c=this.mt=new tf({metalness:1,roughness:.24,envMapIntensity:1.1}),l=[],u=(e,t,n)=>{let r=t/360*W;return[Math.cos(r)*e,n,Math.sin(r)*e]};for(let e=0;e<360;e++){let t=e=>e%2?.35:0,n=u(31.6+t(e)*.4,e,1.1+t(e)),r=u(31.6+t(e+1)*.4,e+1,1.1+t(e+1)),i=u(35.5+t(e),e,-.6+t(e)),a=u(35.5+t(e+1),e+1,-.6+t(e+1));l.push(...n,...r,...i,...r,...a,...i)}let d=new So;d.setAttribute(`position`,new so(l,3)),d.computeVertexNormals();let f=c.clone();f.flatShading=!0,this.mt2=f,e.add(new H(d,f));let p=new H(fy([[30,0],[30.35,.75],[30.8,1.15],[31.6,1.15]],160),c);e.add(p);let m=new tf({color:`#1a222b`,metalness:1,roughness:.05,transparent:!0,blending:2,depthWrite:!1,envMapIntensity:.35}),h=[],g=[];for(let[e,t,n]of o2)h.push(G(fy([[n,-.8],[n,.05],[n+.12,.1],[n+.34,.1],[n+.42,.02]],72),e,0,t)),g.push(new Sc(n,48).rotateX(-Math.PI/2).translate(e,.02,t));e.add(new H(my(h),c),new H(my(g),m)),this.gears=[];let _=this.brass=new tf({color:`#7a5628`,metalness:1,roughness:.4,envMapIntensity:.7}),v=new tf({color:`#5b6470`,metalness:1,roughness:.38,envMapIntensity:.7}),y=(t,n,r,i,a,o,s,c={})=>{let l=new H(hy(t,n,.35,{spokes:5,bevel:.05,depth:.1,...c}),s);l.position.set(r,i,a),e.add(l),this.gears.push([l,o])};y(4.3,40,-2.2,-1.6,12.2,.22,_),y(2.5,24,3.4,-1.2,15.6,-.38,v),y(1.6,16,2.6,-2.4,10.6,.6,_),y(3.2,30,-13.8,-1.5,-5,-.3,_),y(1.6,16,-11.4,-1.1,-1.6,.6,v),y(2.7,26,13.6,-1.4,-6.6,.35,v),y(1.3,14,11,-1,-4.2,-.72,_);for(let e=0;e<9;e++){let t=e/9*W+.3,n=46+e%3*7;y(9+e%3*3.5,36+e%3*12,Math.cos(t)*n,-9-e%2*6,Math.sin(t)*n,(e%2?1:-1)*.07,e%2?_:v,{depth:.09,bevel:.12})}let b=new H(new Sc(30,48).rotateX(-Math.PI/2),new tf({color:`#14171c`,metalness:.8,roughness:.55}));b.position.y=-3.4,e.add(b),this.cur=0,this.mix=1,this.set(0)}set(e){this.from=this.now||a2[e],this.to=a2[e%4],this.mix=+!this.now,this.apply()}apply(){let e=this.mix,t=t=>new V(this.from[t]).lerp(new V(this.to[t]),e);this.u.uA.value.copy(t(`a`)),this.u.uB.value.copy(t(`b`)),this.u.uL.value.copy(t(`line`)),this.u.uG.value.copy(t(`glow`)),this.mt.color.copy(t(`metal`)),this.mt2.color.copy(t(`metal`)),this.num.material.color.copy(t(`metal`)),this.num.material.emissive.copy(t(`line`)),this.fog=t(`fog`),e>=1&&(this.now=this.to)}mood(e,t){this.u.uN.value=e,this.num.material.emissiveIntensity=.04+e*1.5,this.fm.roughness=.62-t*.34,this.fm.metalness=.35+t*.35,this.fm.envMapIntensity=.4+t*.5}update(e,t,n){if(this.mix<1&&(this.mix=Math.min(1,this.mix+e*.5),this.apply()),!n){this.u.uT.value+=e;for(let[t,n]of this.gears)t.rotation.y+=n*e}this.u.uFl.value*=Math.exp(-e*4)}},c2=new V;function J(e,t,n=1,r=.35,i=0,a=0){e=e.index?e.toNonIndexed():e;let o=e.attributes.position.count,s=new Float32Array(o*3),c=new Float32Array(o*4);c2.set(t);for(let e=0;e<o;e++)s.set([c2.r,c2.g,c2.b],e*3),c.set([n,r,i,a],e*4);return e.setAttribute(`color`,new io(s,3)),e.setAttribute(`aP`,new io(c,4)),e.deleteAttribute(`uv`),e}var l2=-Math.PI/2,u2=(e,t,n,r)=>{let i=[];for(let r=0;r<=n*12;r++){let a=r/12*W;i.push(new B(Math.cos(a)*e,r/(n*12)*t,Math.sin(a)*e))}return new _d(new cl(i),n*12,r,6)},d2=(e,t)=>{let n=new Cc(e,e*.9,t,6,1),r=new wc(e,t*.55,6);r.translate(0,t*.775,0);let i=new wc(e*.9,t*.4,6);return i.rotateX(Math.PI),i.translate(0,-t*.7,0),[py(n),py(r),py(i)]},f2=`#ff5a2a`,p2={gear:()=>[J(G(hy(1,12,.34,{spokes:4,depth:.2,bevel:.05}),0,0,0,0,0,l2),`#8a3b30`,1,.36,0,1),J(G(q(.2,.2,.62,12),0,0,0,0,0,l2),f2,0,.4,2.4,1)],spring:()=>[J(u2(.6,1.3,4,.11),`#c4ced8`,1,.22,0,3),J(G(q(.75,.75,.16,24),0,1.34,0),`#8d3b2a`,1,.35,0,3),J(G(q(.34,.34,.06,20),0,1.45,0),f2,0,.4,2.2,3),J(G(q(.7,.8,.14,24),0,.07,0),`#6d7883`,1,.4)],pin:()=>[J(G(new wc(.34,1.5,6),.95,.5,0,0,0,l2),`#dfe6ec`,1,.18),J(G(q(.34,.24,.9,6),-.25,.5,0,0,0,l2),`#7c4a2c`,1,.35),J(G(new gd(.36,.09,8,20),.18,.5,0,0,Math.PI/2),f2,0,.4,2.4),J(G(q(.42,.42,.14,12),-.75,.5,0,0,0,l2),`#c98a45`,1,.3)],alarm:()=>[J(G(q(.85,.85,.55,32),0,.75,0,.9),`#b22a2a`,.7,.3),J(G(q(.72,.72,.6,32),0,.76,0,.9),`#f3e9d2`,0,.5,.25),J(G(K(.07,.62,.4,.02),0,.8,-.08,.9),`#1c1c1c`,0,.5),J(G(K(.3,.62,.07,.02),.12,.8,.06,.9),`#1c1c1c`,0,.5),...[-1,1].flatMap(e=>[J(G(new md(.36,16,8,0,W,0,Math.PI/2),e*.5,1.2,-.62,-.5,0,-e*.5),`#e6b34e`,1,.2),J(G(q(.07,.11,.4,8),e*.5,.16,.35,0,0,e*.4),`#e6b34e`,1,.3)])],quartz:()=>[...d2(.5,.85).map(e=>J(G(e,0,1,0,0,0,0),`#ff4f7a`,0,.12,.75,2)),J(G(new gd(.85,.07,8,40),0,.95,0,Math.PI/2-.25),`#d6dbe2`,1,.2,0,2),J(G(new gd(.68,.05,8,36),0,.95,0,Math.PI/2+.5),`#c98a45`,1,.25,0,2)],glass:()=>[J(fy([[.62,.2],[.6,.55],[.1,.98],[.6,1.4],[.62,1.78]],24),`#ffd9a0`,.1,.08,.28),J(fy([[0,.22],[.5,.22],[.42,.55],[0,.8]],20),`#ffab3d`,0,.8,1),J(G(q(.85,.85,.16,6),0,.1,0),`#7a3f26`,.8,.35),J(G(q(.85,.85,.16,6),0,1.86,0),`#7a3f26`,.8,.35),J(G(q(.4,.4,.05,20),0,1.96,0),f2,0,.4,1.8),...[0,1,2].map(e=>J(G(q(.06,.06,1.7,8),Math.cos(e/3*W)*.74,1,Math.sin(e/3*W)*.74),`#e6b34e`,1,.25))],barrel:()=>[J(G(hy(1,28,.3,{hole:0,depth:.1,bevel:.03}),0,.25,0),`#7d352b`,1,.35,0,2),J(G(q(.82,.82,.75,40),0,.72,0),`#5d646e`,1,.3,0,2),J(G(q(.86,.86,.1,40),0,1.1,0),`#c98a45`,1,.25,0,2),...[.68,.52,.36].map(e=>J(G(new gd(e,.045,6,40),0,1.17,0,l2),f2,0,.4,1.7,2)),J(G(q(.16,.2,.3,6),0,1.25,0),`#dfe6ec`,1,.2,0,2)],pile:()=>[J(G(q(.62,.62,1,28),0,.62,0),`#2a3138`,1,.3,0,2),J(G(q(.65,.65,.3,28),0,.6,0),`#5fe3ff`,0,.4,1.5,2),J(G(q(.65,.65,.18,28),0,1.1,0),`#e0b45e`,1,.2,0,2),J(G(q(.22,.22,.24,16),0,1.28,0),`#e8edf2`,1,.2,0,2),...[0,1,2].map(e=>J(G(K(.1,.42,.04,.01),Math.sin(e/3*W)*.64,.6,Math.cos(e/3*W)*.64,0,e/3*W,.5),`#ffffff`,0,.4,1.8,2)),J(G(q(.78,.78,.1,28),0,.05,0),`#6d7883`,1,.4)],b3:()=>[J(G(hy(1,20,.3,{spokes:5,depth:.15,bevel:.04}),0,0,0,0,0,l2),`#8f3d2f`,1,.3,0,1),J(G(hy(.52,14,.46,{hole:.5,depth:.16,bevel:.03}),0,0,0,0,0,l2),`#d9dfe6`,1,.2,0,1),J(G(q(.2,.2,.62,24),0,0,0,0,0,l2),f2,0,.3,3,1),...[...[,,,,,]].map((e,t)=>J(G(G(q(.05,.05,.42,12),0,0,0,0,0,l2),0,Math.cos(t/5*W+.6)*.7,Math.sin(t/5*W+.6)*.7),f2,0,.3,2.5,1))],b6:()=>[J(G(hy(.95,24,.2,{hole:.55,depth:.1,bevel:.03}),0,.12,0),`#6d7883`,1,.3,0,2),...[0,1,2].map(e=>J(G(q(.05,.08,1.75,10),Math.cos(e/3*W)*.42,.9,Math.sin(e/3*W)*.42,Math.sin(e/3*W)*-.42,0,Math.cos(e/3*W)*.42),`#d9b06a`,1,.2)),J(G(new md(.17,20,14),0,1.75,0),f2,0,.3,2.6),J(G(q(.035,.035,1.35,8),0,-.68,0),`#e8edf2`,1,.2,0,4),J(G(q(.42,.42,.14,40),0,-1.32,0,Math.PI/2),`#f0bf5a`,1,.16,0,4),J(G(q(.24,.24,.17,32),0,-1.32,0,Math.PI/2),f2,0,.3,2,4)],b9:()=>[...d2(.4,.85).map(e=>J(G(e,0,.95,0),`#ff3f86`,0,.08,1,2)),...[0,1,2,3,4].flatMap(e=>d2(.15,.4).map(t=>J(G(G(t,0,0,0,.55),0,.6,.62,0,0,0).rotateY(e/5*W),`#ff7ab0`,0,.1,.9,2))),J(G(new gd(.98,.05,10,64),0,.9,0,l2),`#e8edf2`,1,.16,0,0),J(G(new gd(.8,.035,10,60),0,.9,0,l2+.6),`#d9b06a`,1,.2,0,2),J(G(hy(.6,20,.12,{hole:.5,bevel:.02}),0,.1,0),`#5d646e`,1,.3)],b12:()=>[J(G(hy(1,48,.16,{spokes:6,depth:.08,bevel:.02}),0,.12,0),`#a8713a`,1,.3,0,2),J(G(hy(.72,32,.14,{spokes:5,depth:.1,bevel:.02}),0,.34,0),`#d9dfe6`,1,.2,0,5),J(G(hy(.48,22,.14,{spokes:4,depth:.12,bevel:.02}),0,.56,0),`#e8b85c`,1,.2,0,2),J(G(q(.2,.3,.5,32),0,.72,0),`#3b414a`,1,.3),J(G(new md(.2,32,20),0,1.04,0),f2,0,.2,3.2),J(G(new gd(.33,.03,8,48),0,1.04,0,l2),`#e8edf2`,1,.15),...[...Array(12)].map((e,t)=>J(G(G(K(.05,.1,t%3?.09:.16,.01),0,0,-.88),0,.26,0,0,t/12*W),t%3?`#e8edf2`:f2,t%3?1:0,.3,t%3?0:2,2))]};function m2(){let e=new tf({vertexColors:!0,metalness:1,roughness:1,envMapIntensity:1.15});return e.onBeforeCompile=e=>{e.uniforms.uT=h2.uT,e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
      attribute vec4 aP,iA,iB,iC; varying vec4 vP,vA,vB,vC; varying vec3 vO; mat2 rt(float a){ float c=cos(a),s=sin(a); return mat2(c,-s,s,c); }`).replace(`#include <beginnormal_vertex>`,`#include <beginnormal_vertex>
      if(aP.w>.5&&aP.w<1.5) objectNormal.yz=rt(iB.x)*objectNormal.yz; else if(aP.w>1.5&&aP.w<2.5) objectNormal.xz=rt(iB.x)*objectNormal.xz; else if(aP.w>4.5) objectNormal.xz=rt(-iB.x*1.4)*objectNormal.xz; else if(aP.w>3.5) objectNormal.xy=rt(sin(iB.x)*.9)*objectNormal.xy;`).replace(`#include <begin_vertex>`,`#include <begin_vertex>
      if(aP.w>.5&&aP.w<1.5) transformed.yz=rt(iB.x)*transformed.yz; else if(aP.w>1.5&&aP.w<2.5) transformed.xz=rt(iB.x)*transformed.xz; else if(aP.w>4.5) transformed.xz=rt(-iB.x*1.4)*transformed.xz; else if(aP.w>3.5) { transformed.xy=rt(sin(iB.x)*.9)*transformed.xy; transformed.y+=1.72; } else if(aP.w>2.5) transformed.y=.12+transformed.y*iB.w;
      vP=aP; vA=iA; vB=iB; vC=iC; vO=transformed;`),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
      uniform float uT; varying vec4 vP,vA,vB,vC; varying vec3 vO; float hh(vec3 p){ return fract(sin(dot(p,vec3(12.98,78.23,37.7)))*43758.54); } float nn(vec3 p){ vec3 i=floor(p),f=fract(p); f=f*f*(3.-2.*f); return mix(mix(mix(hh(i),hh(i+vec3(1,0,0)),f.x),mix(hh(i+vec3(0,1,0)),hh(i+vec3(1,1,0)),f.x),f.y),mix(mix(hh(i+vec3(0,0,1)),hh(i+vec3(1,0,1)),f.x),mix(hh(i+vec3(0,1,1)),hh(i+vec3(1,1,1)),f.x),f.y),f.z); } float rus,ice;`).replace(`#include <roughnessmap_fragment>`,`rus=0.; ice=clamp(vA.y,0.,1.); if(vA.z>.01){ float n=nn(vO*3.5+vC.w)*.6+nn(vO*9.)*.4; rus=smoothstep(1.02-vA.z*.85,1.12-vA.z*.7,n+.12); }
      diffuseColor.rgb=mix(diffuseColor.rgb,mix(vec3(.2,.06,.015),vec3(.05,.3,.22),nn(vO*5.)),rus); diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.35,.8,.75),ice*.75); diffuseColor.rgb=mix(diffuseColor.rgb,vec3(1.,.45,.75),vC.y*.55); diffuseColor.rgb=mix(diffuseColor.rgb,diffuseColor.rgb*vec3(.3,.4,.9),vA.w*.7); diffuseColor.rgb=mix(diffuseColor.rgb,vec3(1.,.72,.22),vC.x*.55*step(.5,vP.x));
      float roughnessFactor=mix(mix(vP.y,.95,rus),.12,ice);`).replace(`#include <metalnessmap_fragment>`,`float metalnessFactor=vP.x*(1.-rus*.85)*(1.-ice*.8)*(1.-vC.y*.6);`).replace(`#include <emissivemap_fragment>`,`#include <emissivemap_fragment>
      { float fr=pow(1.-abs(dot(normalize(vViewPosition),normal)),2.5); vec3 e=vColor.rgb*vP.z*(1.-ice)*(1.-rus*.8)*(1.-vA.w*.85); e+=vec3(1.,.25,.1)*fr*.55*(1.-ice)*(1.-vC.x);
      e+=vec3(.45,1.,.85)*ice*(fr*1.6+.12+.5*step(.93,nn(vO*14.))); e+=vec3(.3,.45,1.)*vA.w*(fr*1.2+.12*(1.+sin(uT*4.))); e+=vec3(1.,.75,.25)*vC.x*fr*1.7; e+=vec3(.65,.5,1.)*vB.z*(fr*1.4+.35*step(.9,fract(vO.y*4.-uT*2.)));
      if(vB.y>.01){ float c=abs(nn(vO*4.)-.5); e+=vec3(1.,.32,.08)*(1.-smoothstep(.0,.03+.06*vB.y,c))*(1.5+3.*vB.y); }
      e+=vec3(1.,.5,.2)*vC.z*2.; e+=(vec3(.9,.7,.55)*.5+diffuseColor.rgb*.8)*vA.x*(.35+fr); totalEmissiveRadiance+=e; }`)},e}var h2={uT:{value:0}},g2={gear:1,b3:1},_2={gear:200,spring:90,pin:90,alarm:90,quartz:70,glass:40,barrel:60,pile:14},v2=class{constructor(e){let t=m2();this.k={},this.d=new mi,this.d.rotation.order=`YXZ`;for(let n in p2){let r=_2[n]||2,i=my(p2[n]()),a=[`iA`,`iB`,`iC`].map(e=>{let t=new tc(new Float32Array(r*4),4);return t.setUsage(_t),i.setAttribute(e,t),t}),o=new lc(i,t,r);o.instanceMatrix.setUsage(_t),o.frustumCulled=!1,o.castShadow=!0,o.receiveShadow=!0,o.count=0,e.add(o),this.k[n]={q:o,a,n:r,i:0}}}update(e,t){h2.uT.value=t;for(let e in this.k)this.k[e].i=0;let n=this.d;if(e)for(let r of e.enemies){let e=this.k[r.type];if(e.i>=e.n)continue;let i=e.i++,a=r.spawnT>0?1-r.spawnT/r.sp0:1,o=r.tiny>0,s=r.r*(a<1?Math.max(.01,1-(1-a)**3):1);r.r!==r.vr&&(r.vr=r.vr?r.vr+(r.r-r.vr)*.18:r.r,s*=r.vr/r.r);let c=(g2[r.type]||0)*s+r.z,l=1,u=r.frozen>0&&r.frozen<.5?Math.sin(t*70)*.06:0;r.type===`spring`&&(l=r.z>0?1.25:r.t<.25&&r.st===0?.45+r.t*2:1),r.type===`alarm`&&r.st===1&&(u+=Math.sin(t*90)*.12),r.stun>0&&(u+=Math.sin(t*60+r.id)*.1),!r.boss&&r.flash>.2&&(s*=1+r.flash*.14),a<1&&(c+=(1-a)*(r.boss?14:0)),n.position.set(r.x+u,c,r.y),n.rotation.set(0,-r.a-(r.type===`pin`?0:Math.PI/2),0),(r.type===`gear`||r.type===`b3`)&&(n.rotation.y=-r.a+Math.PI/2),r.sleep>0&&(n.rotation.z=.3),r.flung>0&&(n.rotation.x=t*20),r.type===`glass`&&r.st2>0&&(n.rotation.x=r.st2*Math.PI*2),n.scale.set(s,s,s),n.updateMatrix(),e.q.setMatrixAt(i,n.matrix);let[d,f,p]=e.a;d.setXYZW(i,r.flash*.9,+(r.frozen>0),Math.min(1,r.rust/5),+(r.sleep>0)),f.setXYZW(i,(r.type===`gear`||r.type,r.ph),r.stored>0?Math.min(1,r.stored/Math.max(40,r.hp))+.15:0,+(r.mark>0),l),p.setXYZW(i,+!!r.elite,+!!o,(a<1?1-a:0)+(r.type===`alarm`&&r.st===1?.5+.5*Math.sin(t*40):0)+(r.type===`quartz`&&r.st===1?.5:0)+(r.type===`pin`&&r.st===1?.4:0)+(r.bombs.length?.35*(Math.sin(t*30)>0):0),r.id%17)}for(let e in this.k){let t=this.k[e];if(t.q.count=t.i,t.q.visible=t.i>0,t.i){t.q.instanceMatrix.needsUpdate=!0;for(let e of t.a)e.needsUpdate=!0}}}},y2=new V,b2=new Map,x2=e=>{let t=b2.get(e);return t||(y2.set(e),b2.set(e,t=[y2.r,y2.g,y2.b])),t},S2={side:2,transparent:!0,depthWrite:!1,blending:2},C2=(e,t)=>{let n=new vp;n.setAttribute(`position`,new so([-.5,-.5,0,.5,-.5,0,.5,.5,0,-.5,.5,0],3)),n.setIndex([0,1,2,0,2,3]);let r={};for(let i in t)r[i]=new tc(new Float32Array(e*t[i]),t[i]),r[i].setUsage(_t),n.setAttribute(i,r[i]);return n.instanceCount=0,[n,r]},w2=class{constructor(e,t=6e3){this.n=t,this.i=0,this.t=0;let[n,r]=C2(t,{p0:4,v0:4,c0:4,d0:4});this.a=r,n.instanceCount=t,this.u={uT:{value:0}},this.m=new H(n,new Ed({uniforms:this.u,transparent:!0,depthWrite:!1,blending:5,blendSrc:201,blendDst:205,vertexShader:`attribute vec4 p0,v0,c0,d0; uniform float uT; varying vec2 q; varying vec4 c; varying float k,ty;
        void main(){ float t=uT-p0.w; float L=v0.w; k=t/L; ty=d0.y; if(k<0.||k>=1.){ gl_Position=vec4(2.,2.,2.,1.); return; } float dr=d0.z; float f=dr>0.?(1.-exp(-dr*t))/dr:t; vec3 p=p0.xyz+v0.xyz*f; p.y+=-.5*d0.w*t*t; if(d0.w>0.&&p.y<.06) p.y=.06+abs(sin(t*9.))*.15*(1.-k);
        float s=c0.w*d0.x; if(ty<.5) s*=1.-k*k; else if(ty<1.5) s*=1.-k; else if(ty<2.5) s*=.4+k*1.1; q=position.xy*2.; vec4 mv=modelViewMatrix*vec4(p,1.); vec2 o=position.xy*s;
        if(ty<.5){ vec3 vv=(modelViewMatrix*vec4(v0.xyz*exp(-dr*t)-vec3(0.,d0.w*t,0.),0.)).xyz; float sl=length(vv.xy); vec2 dir=sl>.01?vv.xy/sl:vec2(1.,0.); float st=1.+min(sl*.09,5.); o=dir*position.x*s*st+vec2(-dir.y,dir.x)*position.y*s*.55; }
        else if(ty>1.5&&ty<2.5){ float a=p0.w*31.+t*.6; o=mat2(cos(a),-sin(a),sin(a),cos(a))*o; } else if(ty>2.5){ float a=t*12.+p0.w*50.; o=mat2(cos(a),-sin(a),sin(a),cos(a))*position.xy*s*vec2(1.,abs(cos(t*9.+p0.w)))*(1.-k*k*k); }
        mv.xy+=o; c=vec4(c0.rgb,1.); gl_Position=projectionMatrix*mv; }`,fragmentShader:`varying vec2 q; varying vec4 c; varying float k,ty; void main(){ float r=dot(q,q); if(ty<2.5&&r>1.) discard; float a; vec3 o; if(ty<.5){ a=pow(max(0.,1.-r),1.5); o=mix(c.rgb,vec3(1.),a*.45)*a*2.6; a=0.; } else if(ty<1.5){ a=pow(max(0.,1.-r),2.)*(1.-k); o=c.rgb*a*1.6; a=0.; } else if(ty<2.5){ float n=.75+.25*sin(q.x*5.+k*4.)*sin(q.y*6.-k*3.); a=pow(max(0.,1.-r),1.3)*(1.-k)*.55*n*min(1.,k*8.); o=c.rgb*a; } else { a=1.; o=c.rgb*(.6+.8*step(0.,q.x*q.y)); } gl_FragColor=vec4(o,a); }`})),this.m.frustumCulled=!1,this.m.renderOrder=20,e.add(this.m),this.lo=1e9,this.hi=-1,this.q=1}add(e,t,n,r,i,a,o,s,c,l=0,u=2,d=0){let f=this.i;this.i=(f+1)%this.n;let{p0:p,v0:m,c0:h,d0:g}=this.a,_=f*4,v=typeof c==`string`?x2(c):c;p.array[_]=e,p.array[_+1]=t,p.array[_+2]=n,p.array[_+3]=this.t,m.array[_]=r,m.array[_+1]=i,m.array[_+2]=a,m.array[_+3]=o,h.array[_]=v[0],h.array[_+1]=v[1],h.array[_+2]=v[2],h.array[_+3]=s,g.array[_]=1,g.array[_+1]=l,g.array[_+2]=u,g.array[_+3]=d,f<this.lo&&(this.lo=f),f>this.hi&&(this.hi=f)}burst(e,t,n,r,i,a,o,s,c=0,l={}){r=Math.max(1,Math.round(r*this.q));for(let u=0;u<r;u++){let r=l.a===void 0?Math.random()*W:l.a+(Math.random()-.5)*(l.s||1),u=(l.up??.6)*Math.random(),d=i*(.35+Math.random()*.8);this.add(e,t,n,Math.cos(r)*d,u*i*.8,Math.sin(r)*d,a*(.5+Math.random()*.7),o*(.6+Math.random()*.7),s,c,l.drag??3,l.g??0)}}update(e){if(this.t+=e,this.t>5e3&&(this.t=0,this.a.p0.array.fill(-99),this.lo=0,this.hi=this.n-1),this.u.uT.value=this.t,this.hi>=0){for(let e in this.a){let t=this.a[e];t.clearUpdateRanges(),t.addUpdateRange(this.lo*4,(this.hi-this.lo+1)*4),t.needsUpdate=!0}this.lo=1e9,this.hi=-1}}},T2=class{constructor(e,t=420){this.n=t,this.list=[];let[n,r]=C2(t,{a0:4,b0:4,c0:4});this.g=n,this.a=r;let i=new H(n,new Ed({...S2,vertexShader:`attribute vec4 a0,b0,c0; varying vec2 q; varying vec4 c; void main(){ vec3 d=b0.xyz-a0.xyz; vec3 m=mix(a0.xyz,b0.xyz,position.x+.5); vec3 V=normalize(cameraPosition-m); vec3 s=normalize(cross(d,V)+1e-6); q=position.xy*2.; c=c0; gl_Position=projectionMatrix*viewMatrix*vec4(m+s*position.y*a0.w*1.7+normalize(d+1e-6)*position.x*a0.w,1.); }`,fragmentShader:`varying vec2 q; varying vec4 c; void main(){ float y=abs(q.y); float core=smoothstep(.34,.12,y); float gl=pow(max(0.,1.-y),2.5); float e=smoothstep(1.,.94,abs(q.x)); gl_FragColor=vec4((c.rgb*gl*.42+mix(c.rgb,vec3(1.),.28)*core*.75)*c.a*e,1.); }`}));i.frustumCulled=!1,i.renderOrder=22,e.add(i)}add(e,t,n,r,i,a,o,s,c,l=0){if(l){let l=e,u=t,d=n,f=Math.hypot(r-e,a-n)*.13;for(let p=1;p<=6;p++){let m=p/6,h=p<6?f:0,g=e+(r-e)*m+(Math.random()-.5)*h,_=t+(i-t)*m+(Math.random()-.3)*h*.6,v=n+(a-n)*m+(Math.random()-.5)*h;this.add(l,u,d,g,_,v,o,s,c),l=g,u=_,d=v}}else this.list.length<this.n&&this.list.push([e,t,n,r,i,a,o,x2(s),c,c])}update(e){let{a0:t,b0:n,c0:r}=this.a,i=0;this.list=this.list.filter(e=>e[8]>0);for(let a of this.list){let o=a[8]/a[9];t.setXYZW(i,a[0],a[1],a[2],a[6]*(.35+.65*o)),n.setXYZW(i,a[3],a[4],a[5],0),r.setXYZW(i,a[7][0],a[7][1],a[7][2],o),a[8]-=e,i++}if(this.g.instanceCount=i,i)for(let e in this.a)this.a[e].needsUpdate=!0}},E2=class{constructor(e,t=400){this.n=t,this.i=0,this.tmp=[];let[n,r]=C2(t,{a0:4,b0:4,c0:4});this.g=n,this.a=r,this.u={uT:{value:0}};let i=new H(n,new Ed({...S2,uniforms:this.u,polygonOffset:!0,polygonOffsetFactor:-4,polygonOffsetUnits:-4,vertexShader:`attribute vec4 a0,b0,c0; varying vec2 q; varying vec4 b,c; varying float R; void main(){ float t=b0.x; vec2 s=t>2.5&&t<3.5?vec2(b0.z,b0.w):vec2(a0.z*2.2); q=position.xy*(t>2.5&&t<3.5?vec2(1.,2.):vec2(2.2)); vec2 p=position.xy*s; if(t>2.5&&t<3.5) p.x+=b0.z*.5; float C=cos(a0.w),S=sin(a0.w); p=mat2(C,S,-S,C)*p; b=b0; c=c0; R=a0.z; gl_Position=projectionMatrix*viewMatrix*vec4(a0.x+p.x,.06,a0.y+p.y,1.); }`,fragmentShader:`uniform float uT; varying vec2 q; varying vec4 b,c; varying float R; void main(){ float t=b.x,r=length(q),a=0.; float px=fwidth(r)*1.5;
        if(t<.5){ float e=smoothstep(.09,.0,abs(r-.97)); a=e*1.2+step(r,b.y)*.34*step(r,1.)+step(r,1.)*.12+smoothstep(.05,0.,abs(r-b.y))*.7*step(r,1.); a*=smoothstep(1.06,1.,r); }
        else if(t<1.5){ float w=b.y; float d=abs(r-1.+w); a=pow(max(0.,1.-d/w),1.6)*1.3*step(r,1.05); }
        else if(t<2.5){ float an=abs(atan(q.y,q.x)); float in1=step(an,b.z)*step(r,1.); a=in1*(.12+.36*step(r,b.y))+in1*smoothstep(.05,0.,abs(r-b.y))*.8+smoothstep(.03,0.,abs(r-.98))*step(an,b.z)+smoothstep(.05,0.,abs(an-b.z)*r)*step(r,1.); }
        else if(t<3.5){ float y=abs(q.y); a=(.16+.3*smoothstep(.8,1.,y)+.22*step(.5,fract((q.x+.5)*b.z*.4-uT*2.)))*b.y*smoothstep(1.,.96,y); }
        else if(t<4.5){ a=pow(max(0.,1.-r),2.)*b.y; }
        else if(t<5.5){ float an=atan(q.y,q.x); float s=sin(an*3.+log(max(r,.02))*7.+uT*9.); a=(smoothstep(.1,1.,s)*.9+.18)*smoothstep(1.,.75,r)*smoothstep(.04,.25,r)+smoothstep(.06,0.,abs(r-.97))*.8; }
        else { float an=atan(q.y,q.x); float s=step(.0,sin(an*4.+uT*3.)); a=smoothstep(.12,.0,abs(r-.9))*s*1.4+smoothstep(.06,0.,min(abs(q.x),abs(q.y)))*step(.55,r)*step(r,1.); }
        gl_FragColor=vec4(c.rgb*min(a,2.)*c.a*.62,1.); }`}));i.frustumCulled=!1,i.renderOrder=3,e.add(i)}begin(){this.i=0}put(e,t,n,r,i,a=1,o=1,s=1,c=1,l=0){let u=this.i;if(u>=this.n)return;this.i++;let d=x2(i);this.a.a0.setXYZW(u,t,n,r,l),this.a.b0.setXYZW(u,e,o,s,c),this.a.c0.setXYZW(u,d[0],d[1],d[2],a)}ring(e,t,n,r,i=.5,a=.2,o=1.6,s=0){this.tmp.push({k:1,x:e,y:t,r:n,c:r,life:i,t:0,w:a,al:o*(this.dim??1),r0:s})}halo(e,t,n,r,i=.4,a=1.5){this.tmp.push({k:4,x:e,y:t,r:n,c:r,life:i,t:0,al:a*(this.dim??1)})}end(e,t){this.u.uT.value=t;for(let t of this.tmp){t.t+=e;let n=Math.min(1,t.t/t.life),r=1-(1-n)**3;t.k===1?this.put(1,t.x,t.y,t.r0+(t.r-t.r0)*r+.01,t.c,t.al*(1-n),t.w*(1-n*.6)):this.put(4,t.x,t.y,t.r,t.c,t.al*(1-n)**2,1)}if(this.tmp=this.tmp.filter(e=>e.t<e.life),this.g.instanceCount=this.i,this.i)for(let e in this.a)this.a[e].needsUpdate=!0}},e4=class{constructor(e,t=420){let n=document.createElement(`canvas`);n.width=1024,n.height=128;let r=n.getContext(`2d`);r.font=`800 116px "Jost Variable", Futura, sans-serif`,r.textAlign=`center`,r.textBaseline=`middle`;for(let e=0;e<10;e++)r.lineWidth=16,r.lineJoin=`round`,r.strokeStyle=`#000`,r.strokeText(e,e*102.4+51.2,70),r.fillStyle=`#fff`,r.fillText(e,e*102.4+51.2,70);this.n=t,this.i=0,this.t=0;let[i,a]=C2(t,{a0:4,b0:4,c0:4});i.instanceCount=t,a.b0.array.fill(-99),this.a=a,this.u={uT:{value:0},t:{value:new _c(n)}};let o=new H(i,new Ed({uniforms:this.u,transparent:!0,depthWrite:!1,depthTest:!1,vertexShader:`attribute vec4 a0,b0,c0; uniform float uT; varying vec2 u; varying vec4 c; void main(){ float k=(uT-b0.x)/.75; if(k<0.||k>1.||b0.x<0.){ gl_Position=vec4(2.); return; } vec4 mv=viewMatrix*vec4(a0.xyz,1.); float s=c0.w*(1.+.9*exp(-k*14.))*(1.-smoothstep(.75,1.,k)*.6); mv.xy+=vec2((b0.y+position.x)*s*.62+a0.w*k,position.y*s+k*(2.-k)*1.5); u=vec2((b0.z+.5+position.x*.72)/10.,position.y+.5); c=vec4(c0.rgb,1.-smoothstep(.65,1.,k)); gl_Position=projectionMatrix*mv; }`,fragmentShader:`uniform sampler2D t; varying vec2 u; varying vec4 c; void main(){ vec4 x=texture2D(t,u); if(x.a<.05) discard; gl_FragColor=vec4(c.rgb*x.r,x.a*c.a); }`}));o.frustumCulled=!1,o.renderOrder=40,e.add(o)}add(e,t,n,r,i,a){let o=String(Math.max(1,Math.round(r))),s=x2(i),c=(Math.random()-.5)*1.6;for(let r=0;r<o.length;r++){let i=this.i;this.i=(i+1)%this.n,this.a.a0.setXYZW(i,e,t,n,c),this.a.b0.setXYZW(i,this.t+1e-4,r-(o.length-1)/2,+o[r],0),this.a.c0.setXYZW(i,s[0]*1.15,s[1]*1.15,s[2]*1.15,a)}this.dirty=!0}update(e){if(this.t+=e,this.u.uT.value=this.t,this.dirty){for(let e in this.a)this.a[e].needsUpdate=!0;this.dirty=!1}}},t4=class{constructor(e){let[t,n]=C2(900,{a0:4,c0:4});this.g=t,this.a=n;let r=new H(t,new Ed({...S2,vertexShader:`attribute vec4 a0,c0; varying vec2 q; varying vec4 c; void main(){ q=position.xy*2.; c=c0; vec4 mv=viewMatrix*vec4(a0.xyz,1.); mv.xy+=position.xy*a0.w; gl_Position=projectionMatrix*mv; }`,fragmentShader:`varying vec2 q; varying vec4 c; void main(){ float r=length(q); if(r>1.) discard; float g=pow(max(0.,1.-r),2.2); float k=smoothstep(.42,.3,r)*c.a; gl_FragColor=vec4(c.rgb*g*1.3+mix(c.rgb,vec3(1.),.42)*k*1.9,1.); }`}));r.frustumCulled=!1,r.renderOrder=21,e.add(r);let i=(e,t=.25,n=0,r=1)=>new tf({color:e,metalness:r,roughness:t,emissive:e,emissiveIntensity:n});this.k={},this.d=new mi;let a=(t,n,r,i)=>{let a=new lc(n,r,i);a.frustumCulled=!1,a.castShadow=!r.transparent,a.count=0,a.instanceMatrix.setUsage(_t),e.add(a),this.k[t]=a};a(`needle`,py(my([G(new wc(.13,1.5,4),0,0,-.5,-Math.PI/2),G(new wc(.13,.4,4),0,0,.45,Math.PI/2)])),i(`#d6ffe8`,.2,.9),200),a(`disc`,hy(1,14,.16,{spokes:4,depth:.2,bevel:.04}),i(`#ffc05a`,.22,.35),90),a(`limpet`,my([q(.3,.36,.3,12),G(q(.12,.12,.44,8),0,0,0)]),i(`#ff5630`,.35,.8),60),a(`medal`,my([G(q(.55,.55,.12,28),0,0,0,Math.PI/2*.8),G(new gd(.55,.07,8,28),0,0,0,Math.PI/2*-.2)]),i(`#ffd45c`,.2,.35),60),a(`coin`,q(.24,.24,.08,16),i(`#ffe08a`,.2,.9),160),a(`shard`,py(new hd(.4)),i(`#b8fff0`,.1,.9,.2),120),a(`bubble`,new md(1,24,16),new tf({color:`#2f6fff`,metalness:.9,roughness:.05,emissive:`#1b55ff`,emissiveIntensity:.35,transparent:!0,opacity:.5,depthWrite:!1}),30),a(`cog`,hy(.3,9,.12,{hole:.35,depth:.25,bevel:.02}),i(`#c98a45`,.28),90),a(`screw`,my([q(.17,.17,.1,10),G(q(.07,.05,.42,6),0,-.24,0)]),i(`#d5dce4`,.2),90),a(`bit`,py(new hd(.22)),i(`#8a3b30`,.35),90),a(`star`,py(my([G(new dd(1),0,0,0,0,0,0,.2,1,.2),G(new dd(1),0,0,0,0,0,0,1,.2,.2),G(new dd(1),0,0,0,0,0,0,.2,.2,1)])),i(`#dfe6ff`,.1,1.6,.2),40),a(`b_geant`,my([G(hy(.62,20,.5,{hole:0,depth:.12,bevel:.03}),0,0,0),G(q(.22,.22,.5,14),0,-.45,0),G(q(.45,.5,.12,24),0,.3,0)]),i(`#35e08a`,.18,.55),6),a(`b_turbo`,my([0,1,2,3].map(e=>G(new gd(.5,.1,8,28),0,e*.26-.4,0,Math.PI/2+.12))),i(`#ffb648`,.18,.7),6),a(`b_boum`,my([G(q(.7,.62,.14,40),0,0,0,Math.PI/2),G(new md(.22,18,12),0,0,.08),G(new gd(.72,.06,8,40),0,0,0)]),i(`#e05bff`,.16,.6),6),a(`xp`,hy(.24,8,.09,{hole:.4,depth:.25,bevel:.02}),i(`#ffd24a`,.25,.75),260),a(`rubis`,py(new dd(.42)),i(`#ff1f55`,.1,1.3,.2),60),a(`heal`,my([new md(.34,16,12),G(new wc(.3,.6,16),0,.4,0)]),i(`#4dffa0`,.15,1,.1),30),a(`magnet`,G(new gd(.35,.13,10,20,Math.PI),0,0,0),i(`#5aa8ff`,.2,1.1),12),a(`turret`,my([G(hy(.7,14,.16,{hole:.3,depth:.14,bevel:.03}),0,.12,0),G(q(.12,.2,.55,12),0,.42,0),G(q(.5,.5,.14,28),0,.85,0,Math.PI/2),G(q(.11,.14,.7,10),0,.85,-.42,Math.PI/2)]),i(`#ffcf52`,.22,.25),24)}begin(){this.i=0;for(let e in this.k)this.k[e].count=0}glow(e,t,n,r,i,a=1,o=1){if(this.i>=900)return;let s=this.i++,c=x2(i);this.a.a0.setXYZW(s,e,t,n,r),this.a.c0.setXYZW(s,c[0]*o,c[1]*o,c[2]*o,a)}mesh(e,t,n,r,i,a,o,s=1){let c=this.k[e];if(c.count>=c.instanceMatrix.count)return;let l=this.d;l.position.set(t,n,r),l.rotation.set(i,a,o,`YXZ`),l.scale.setScalar(s),l.updateMatrix(),c.setMatrixAt(c.count++,l.matrix)}end(){this.g.instanceCount=this.i,this.a.a0.needsUpdate=this.a.c0.needsUpdate=!0;for(let e in this.k){let t=this.k[e];t.visible=t.count>0,t.count&&(t.instanceMatrix.needsUpdate=!0)}}},n4=(e=new Date)=>((e.getTime()/864e5-10962.76)/29.530588%1+1)%1;function r4({w:e=1.03,end:t=.66,L:n=1.2,h:r=.26,gap:i=.5,notch:a=.95,y:o=-.2,drop:s=.42,bevel:c=.045}){let l=[];for(let r=0;r<=26;r++){let i=-n+2*n*r/26,a=Math.abs(i)/n;l.push([e-(e-t)*a**2.3,i])}let u=new Sl([...l,[i,n],[i,a],[-i,a],[-i,n],...l.map(([e,t])=>[-e,-t]),[-i,-n],[-i,-a],[i,-a],[i,-n]].map(e=>new z(...e))),d=new xl;d.absarc(0,0,.93,0,W,!0),u.holes.push(d);let f=new od(u,{curveSegments:48,depth:r,bevelEnabled:!0,bevelSize:c,bevelThickness:c,bevelSegments:3,steps:1});f.rotateX(-Math.PI/2),f.translate(0,o,0);let p=f.attributes.position;for(let e=0;e<p.count;e++){let t=Math.abs(p.getZ(e));t>.6&&p.setY(e,p.getY(e)-s*(t-.6)**1.7)}let m=ry(f,.55);return m.clearGroups(),m}var i4=(t,n,r)=>{let i=document.createElement(`canvas`);i.width=t,i.height=n,r(i.getContext(`2d`),t,n);let a=new _c(i);return a.wrapS=a.wrapT=e,a.anisotropy=8,a},a4,o4=()=>a4||=i4(256,256,(e,t,n)=>{e.fillStyle=`#a0a0a0`,e.fillRect(0,0,t,n);for(let r=0;r<1400;r++){let r=110+Math.random()*130|0;e.fillStyle=`rgba(${r},${r},${r},.35)`,e.fillRect(Math.random()*t,0,.6+Math.random(),n)}}),s4,c4=()=>s4||=i4(256,256,(e,t)=>{let n=t/4;e.fillStyle=`rgb(128,128,255)`,e.fillRect(0,0,t,t);for(let t=-1;t<=8;t++)for(let r=-1;r<=4;r++){let i=(r+(t%2?.5:0))*n+n/2,a=t*n/2,o=t%2,s=e.createLinearGradient(i-n/2,a,i+n/2,a);s.addColorStop(0,o?`rgb(70,96,236)`:`rgb(150,64,232)`),s.addColorStop(1,o?`rgb(128,150,250)`:`rgb(188,120,240)`),e.fillStyle=s,e.beginPath(),e.moveTo(i-n/2,a),e.lineTo(i,a-n/2),e.lineTo(i+n/2,a),e.lineTo(i,a+n/2),e.fill()}});function l4(e,t,n){let r={I:.4,V:.8,X:.8},i=t*.62,a=-[...e].reduce((e,t)=>e+r[t]*i,0)/2,o=[],s=(e,t,r,i)=>o.push(G(K(i,.03,t,.006),e,n,0,0,r,0));for(let n of e){let e=r[n]*i,o=a+e/2,c=i*.27,l=Math.atan(2*c/t*(n===`X`?1:.5));n===`I`?s(o,t,0,.032):n===`V`?(s(o-c/2,t,Math.atan(c/t),.034),s(o+c/2,t,-Math.atan(c/t),.018)):(s(o,t,l*.9,.034),s(o,t,-l*.9,.018)),a+=e}return my(o)}var u4=(e,t,n,r=t*.8,i=.022)=>gy([[-r/2,-n],[r/2,-n],[r/2,0],[t/2,e*.16],[t/2,e*.9],[0,e],[-t/2,e*.9],[-t/2,e*.16],[-r/2,0]],i,.006),d4=(e,t,n,r)=>G(gy([[-t/2,e*n],[t/2,e*n],[t/2,e*r],[-t/2,e*r]],.004,.001),0,.03,0),f4=({C:e,metal:t,plast:n,lit:r,glow:i,canvas:a,text:o,ticks:s,radial:c,sunray:l,fluted:u,crown:d,disc:f,crystalMat:p,Y:m})=>{let h=(n,r,i)=>i?new nf({color:e(n),metalness:1,roughness:r,roughnessMap:o4(),anisotropy:.85,anisotropyRotation:Math.PI/2,envMapIntensity:.42}):t(n,r);return{emeraude(r){let i=r.hd,s=t(`#c3c8ce`,i?.14:.16,{envMapIntensity:i?.45:.8}),f=h(`#a4a9b0`,.36,i),p=t(`#8d9298`,.16);r.add(s,r4({h:.21,y:-.15}),...d(1.13,.115)),r.add(s,fy([[.86,.02],[.99,.02],[1,.15],[.9,.15]],r.hd?120:56)),r.add(t(`#f3f5f7`,i?.05:.1,{flatShading:!0,envMapIntensity:.8}),u(.895,1,.145,.245,i?100:72)),r.add(t(`#cfd5d8`,.22),fy([[.895,.235],[.88,.245],[.865,.235]],r.hd?120:56)),r.add(p,fy([[.866,.235],[.85,m-.005]],r.hd?120:56));let g=e=>String(e*5||60).padStart(2,`0`),_=l(new tf({metalness:.62,roughness:i?.27:.34}),i?2.1:2.4,`#d8ffdf`);r.dial(a(e=>{c(e,`#0f7a3a`,`#07401f`,1);let t=`#e9f4ea`;for(let n=0;n<60;n++){let r=n%5;if(r===0)continue;e.save(),e.rotate(n/60*W),e.fillStyle=t;let i=r===1||r===4;e.fillRect(i?r===1?-.012:.006:-.003,i?-.965:-.955,.006,i?.055:.045),e.restore()}for(let n=0;n<12;n++){let r=n/12*W;o(e,g(n),Math.sin(r)*.935,-Math.cos(r)*.935,.066,t,500,6,r+(n>3&&n<9?Math.PI:0))}e.save(),e.scale(1.22,1),o(e,`OVERWIND`,0,-.4,.092,`#f2f6f2`,650,4),e.restore(),e.save(),e.translate(0,.42),e.scale(78e-5,78e-5),e.font=`600 100px "Times New Roman", serif`,e.textAlign=`center`,e.textBaseline=`middle`,e.fillStyle=`#e6eee6`,e.fillText(`WR 50M`,0,0),e.restore();for(let n of[-1,1])o(e,n<0?`FAIT PAR`:`LE CODE`,n*.155,.957,.026,t,500,2);e.fillStyle=`#04140a`,e.fillRect(.475,-.095,.215,.19),e.fillStyle=`#e9ecea`,e.fillRect(.5,-.07,.165,.14),o(e,String(new Date().getDate()),.5825,.006,.135,`#15181a`,560,2)},i?2048:512),_,.852);let v=t(`#f4f6f8`,i?.05:.1),y=(e,t,n,r,i)=>G(G(K(t,.045,e,.016,2),r,0,-n),0,m+.022,0,0,-i/12*W),b=[];for(let e=0;e<12;e++)e===3?b.push(y(.085,.034,.665,-.03,3),y(.085,.034,.665,.03,3)):e%3==0?b.push(y(.2,.038,.63,-.032,e),y(.2,.038,.63,.032,e)):b.push(y(.18,.04,.635,0,e));r.add(v,...b);let x=.496,S=.206,C=.182;r.add(v,...[-1,1].flatMap(e=>[G(K(S,.03,.017,.004),x,m+.012,e*C/2),G(K(.017,.03,C,.004),x+e*S/2,m+.012,0)]));let w=t(`#eceff2`,i?.06:.1),T=n(`#f1f5ee`,.5,{emissive:e(`#bfe8c8`),emissiveIntensity:.22});r.hands([u4(.5,.082,.15,.036),w,d4(.5,.046,.36,.86),T],[u4(.72,.074,.18,.034),w,d4(.72,.04,.27,.9),T],[my([u4(.78,.014,.05,.014,.008),u4(0,.03,.22,.03,.01)]),w]),r.cr=.872,r.w=.98,r.strap(`oyster`,f,s)},etoilee(i){let u=i.hd,p=t(`#1b1c20`,.17),g=h(`#25262b`,.36,u),_=t(`#f0cd84`,u?.1:.18),v=t(`#d8ab55`,.24);i.add(p,r4({w:1.05,end:.74,L:1.24,h:.27,gap:.54,notch:.98}),...d(1.2,.12));for(let e of[-1,1]){let t=e*.55;i.add(p,G(q(.085,.085,.2,20),Math.cos(t)*1.16,0,Math.sin(t)*1.16,0,-t,Math.PI/2),G(hy(.1,16,.1,{hole:0,depth:.1,bevel:.008}),Math.cos(t)*1.27,0,Math.sin(t)*1.27,0,-t,Math.PI/2))}let y=e=>{let t=(e/W*6%1+1)%1;return Math.min(t,1-t)<.2?1.075:1.03+.045*Math.abs(Math.cos((t-.2)/.6*Math.PI*3))},b=i.hd?240:96,x=new Sl;for(let e=0;e<=b;e++){let t=e/b*W,n=y(t+W/4);e?x.lineTo(Math.cos(t)*n,Math.sin(t)*n):x.moveTo(n,0)}let S=new xl;S.absarc(0,0,.845,0,W,!0),x.holes.push(S);let C=new od(x,{depth:.09,bevelEnabled:!0,bevelSize:.022,bevelThickness:.025,bevelSegments:i.hd?3:1,curveSegments:i.hd?90:48});C.rotateX(-Math.PI/2),C.translate(0,.125,0),i.add(p,C);let w=a(e=>{for(let t=0;t<6;t++){let n=t/6*W;o(e,String(t*10||60),Math.sin(n)*.885,-Math.cos(n)*.885,.125,`#ffffff`,600,4,n)}},u?1024:512);i.add(new tf({map:w,transparent:!0,color:e(`#f2efe6`),roughness:.5,polygonOffset:!0,polygonOffsetFactor:-2,emissive:e(`#ffffff`),emissiveMap:w,emissiveIntensity:.12,alphaTest:.25}),new pd(.85,1.075,96,1).rotateX(-Math.PI/2).translate(0,.2405,0));{let e=i.bins.get([...i.bins.keys()].at(-1))[0],t=e.attributes.position,n=e.attributes.uv;for(let e=0;e<t.count;e++)n.setXY(e,t.getX(e)/1.075/2+.5,-t.getZ(e)/1.075/2+.5)}i.add(n(`#3a3d45`,.42,{metalness:.5}),fy([[.845,.21],[.735,m+.012]],i.hd?120:56)),i.add(n(`#c9ccd2`,.5),...[...Array(60)].filter((e,t)=>t%5).map((e,t)=>{let n=Math.floor(t/4)*5+t%4+1;return G(G(K(.007,.006,.05,.002),0,0,-.79,.83),0,m+.066,0,0,-n/60*W)}));let T=r(`#f2fbe8`,.4);i.add(T,...[...Array(12)].map((e,t)=>G(new md(.022,i.hd?14:8,i.hd?8:4,0,W,0,Math.PI/2),Math.sin(t/12*W)*.79,m+.062,-Math.cos(t/12*W)*.79)));let E=11,D=()=>(E=E*16807%0x7fffffff)/0x7fffffff,O=[[0,-.36],[-.375,.02],[.375,.02],[0,.4]],k=.225,A=[];for(let e=0;e<420;e++){let e=D()*W,t=.22+Math.sqrt(D())*.74,n=Math.cos(e)*t,r=Math.sin(e)*t;Math.sin(e*5+.8)*.5+D()<.55||O.some(e=>Math.hypot(n*.74-e[0],r*.74-e[1])<.245)||A.push([n,r,D()])}let ee=(e,t,n,r,i,a)=>{e.beginPath();for(let o=0;o<i*2;o++){let s=o/(i*2)*W-W/4,c=o%2?r*a:r;e.lineTo(t+Math.cos(s)*c,n+Math.sin(s)*c)}e.fill()},j=e=>{e.fillStyle=`#ffffff`;for(let[t,n,r]of A)r<.55?(e.beginPath(),e.arc(t,n,.0045+r*.008,0,W),e.fill()):r<.8?ee(e,t,n,.017,5,.42):ee(e,t,n,.03,4,.2)},M=a(e=>{e.fillStyle=`#000`,e.fillRect(-1,-1,2,2),j(e)},u?1024:512),N=new tf({metalness:.5,roughness:.3,emissive:e(`#cdd8ff`),emissiveMap:M,emissiveIntensity:.55});i.anim.push(e=>{N.emissiveIntensity=.5+.28*Math.sin(e*1.7)+.1*Math.sin(e*5.3)}),i.dial(a(e=>{c(e,`#17181d`,`#050608`,1),j(e),e.strokeStyle=`rgba(255,255,255,.1)`,e.lineWidth=.05,e.beginPath(),e.arc(0,0,.66,0,W),e.stroke();for(let t=1;t<12;t++)t!==6&&t!==3&&t!==9&&o(e,String(t*5).padStart(2,`0`),Math.sin(t/12*W)*.665,-Math.cos(t/12*W)*.665,.055,`#d9dce4`,500,0,t/12*W+(t>3&&t<9?Math.PI:0))},u?2048:512),N,.74);for(let e of[0,2,4,6,8,10])i.add(_,G(G(l4([`XII`,0,`II`,0,`IIII`,0,`VI`,0,`VIII`,0,`X`][e],.15,m+.018),0,0,-.655),0,0,0,0,-e/12*W));let P=new tf({color:e(`#ffffff`),metalness:1,roughness:.02,flatShading:!0,envMapIntensity:2.6,emissive:e(`#8fa4ff`),emissiveIntensity:.12});for(let e of[1,3,5,7,9,11]){let t=-e/12*W;i.add(_,G(G(q(.05,.058,.028,6),0,0,-.655),0,m+.014,0,0,t),G(G(gy([[-.034,0],[.034,0],[0,.07]],.018,.004),0,0,-.695),0,m,0,0,t)),i.add(P,G(G(new md(.04,8,4,0,W,0,Math.PI/2),0,0,-.655),0,m+.026,0,0,t,0))}let F=(e,t)=>{let[n,r]=O[e],o=l(new tf({metalness:.55,roughness:.35,map:a(t,u?512:256)}),1.4,`#aab4d8`);i.add(o,G(f(k,m+.004,64),n,0,r)),i.add(_,G(new gd(k,.011,i.hd?10:5,i.hd?72:36),n,m+.008,r,Math.PI/2))},te=e=>{e.fillStyle=`#101116`,e.fillRect(-1,-1,2,2)},ne=(e,t)=>{s(e,60,.86,.94,.012,`#c9ccd4`),s(e,12,.82,.94,.022,`#ffffff`),t.forEach((t,n)=>o(e,t,Math.sin(n/4*W)*.6,-Math.cos(n/4*W)*.6,.34,`#f1f1f4`,500))};F(1,e=>{te(e),ne(e,[`60`,`15`,`30`,`45`])}),F(2,e=>{te(e),ne(e,[`12`,`3`,`6`,`9`])}),F(3,e=>{te(e),o(e,`SEC`,0,-.55,.24,`#e8e8ee`,500,6)}),F(0,e=>{let t=e.createLinearGradient(0,-1,0,.3);t.addColorStop(0,`#141338`),t.addColorStop(1,`#2d2a6a`),e.fillStyle=t,e.fillRect(-1,-1,2,2);let n=5,r=()=>(n=n*16807%0x7fffffff)/0x7fffffff;e.fillStyle=`#dfe4ff`;for(let t=0;t<34;t++)ee(e,r()*1.8-.9,r()*1.1-.95,.015+r()*.03,4,.3);let i=n4(),a=.33,o=-.33,s=Math.cos(i*W);e.fillStyle=`#3a3766`,e.beginPath(),e.arc(0,o,a,0,W),e.fill(),e.save(),e.translate(0,o),i>.5&&e.scale(-1,1),e.fillStyle=`#f3cf86`,e.beginPath(),e.arc(0,0,a,-W/4,W/4),e.ellipse(0,0,Math.abs(s)*a,a,0,W/4,-W/4,s>0),e.fill(),e.restore(),e.fillStyle=`#0d0e13`,e.beginPath(),e.moveTo(-1,.02),e.bezierCurveTo(-.6,-.18,-.4,.12,0,.12),e.bezierCurveTo(.4,.12,.6,-.18,1,.02),e.lineTo(1,1),e.lineTo(-1,1),e.fill(),e.save(),e.translate(0,.38),e.scale(.0026,.0026),e.font=`italic 600 100px Georgia, serif`,e.textAlign=`center`,e.fillStyle=`#f4f2ea`,e.fillText(`Overwind`,0,0),e.restore()});let re=r(`#fbf6e6`,.28),ie=(e,t=.05)=>u4(e,.034,t,.012,.01),ae=i.part(_,ie(.17)),oe=i.part(_,ie(.14)),se=i.part(n(`#e9e9f0`,.5),my([...Array(36)].map((e,t)=>G(G(K(.004,.004,t%3?.02:.034,.001),0,0,-.17),0,0,0,0,t/36*W))));ae.position.set(O[1][0],m+.02,O[1][1]),oe.position.set(O[2][0],m+.02,O[2][1]),se.position.set(O[3][0],m+.009,O[3][1]),i.add(n(`#ffffff`,.4),G(gy([[-.028,.02],[.028,.02],[0,-.03]],.004,.001),O[3][0],m+.012,O[3][1])),i.anim.push((e,t)=>{let n=t.now||0;ae.rotation.y=-(n/3600%1)*W,oe.rotation.y=-(n/43200%1)*W,se.rotation.y=-((t.sec??n)/60%1)*W}),i.hands([u4(.44,.1,.07,.03),_,d4(.44,.058,.2,.86),re],[u4(.63,.085,.08,.03),_,d4(.63,.046,.16,.88),re],[my([u4(.7,.014,.04,.014,.008),u4(0,.028,.24,.028,.01)]),v],.012),i.cr=.85,i.crystal=`#1d2850`,i.w=1.04,i.strap(`oyster`,p,g)},vibrante(n){let r=c4().clone();r.repeat.set(2.4,2.4),r.needsUpdate=!0;let i=new nf({color:e(`#1a1e2b`),roughness:.46,metalness:.12,normalMap:r,normalScale:new z(1.5,1.5),sheen:n.hd?.6:0,sheenRoughness:.4,sheenColor:e(`#6f86c8`)}),a=t(`#4b4f59`,.34),o=1.24,s=e=>.6-.1*Math.max(0,Math.abs(e)/o-.35)**1.4*1.8,c=(e,t)=>.25-.3*(t/o)**2-.1*Math.abs(e)**3.2,l=[],u=[],d=[];for(let e=0;e<=56;e++)for(let t=0;t<=28;t++){let n=t/28*2-1,r=(e/56*2-1)*o;if(l.push(n*s(r),c(n,r),r),u.push(n*.5+.5,r*.83),t<28&&e<56){let n=e*29+t;d.push(n,n+28+1,n+1,n+1,n+28+1,n+28+2)}}let f=new So;f.setAttribute(`position`,new so(l,3)),f.setAttribute(`uv`,new so(u,2)),f.setIndex(d),f.computeVertexNormals(),n.add(i,f);let p=[];for(let e of[-1,1])for(let t=0;t<56;t++){let n=(t/56*2-1)*o,r=((t+1)/56*2-1)*o,i=e*s(n),a=e*s(r),l=c(1,n),u=c(1,r),d=.27,f=[i,l,n],m=[a,u,r],h=[i*.94,l-d,n],g=[a*.94,u-d,r];p.push(...(e>0?[f,m,h,m,g,h]:[m,f,g,f,h,g]).flat())}let m=new So;m.setAttribute(`position`,new so(p,3)),m.setAttribute(`uv`,new so(new Float32Array(p.length/3*2),2)),m.computeVertexNormals(),n.add(a,m,G(K(.98,.05,2.1,.02),0,-.13,0)),n.add(a,...[-.22,.12].map(e=>G(K(.05,.08,.2,.02,2),-.62,.05,e)));let h=document.createElement(`canvas`);h.width=256,h.height=512;let g=h.getContext(`2d`),_=new _c(h);_.colorSpace=dt,_.anisotropy=8;let v=[`01110100011000110001100011000101110`,`00100011000010000100001000010001110`,`01110100010000100110010001000011111`,`01110100010000100110000011000101110`,`00010001100101010010111110001000010`,`11111100001111000001000011000101110`,`01110100001000011110100011000101110`,`11111000010001000100010000100001000`,`01110100011000101110100011000101110`,`01110100011000101111000010000101110`],y=[`0000100000`,`0011111000`,`0111111100`,`0111111100`,`0111111100`,`1111111110`,`0000100000`],b=(e,t)=>{g.fillStyle=`#000`,g.fillRect(0,0,256,512);let n=(e,t,n)=>{g.fillStyle=n?`#ffd6ff`:`rgba(224,91,255,.05)`,g.beginPath(),g.arc(20+e*19.6,34+t*18.6,n?7.2:4,0,7),g.fill()},r=Math.floor(e/3600)%24,i=Math.floor(e/60)%60;for(let e=0;e<25;e++)for(let a=0;a<12;a++){let o=0;if(e<7)o=t&&y[e][a-1]===`1`;else for(let[t,n]of[[8,r],[17,i]])for(let[r,i]of[[0,Math.floor(n/10)],[6,n%10]])e>=t&&e<t+7&&a>=r&&a<r+5&&(o=v[i][(e-t)*5+a-r]===`1`);e===16&&(a===4||a===6)&&(o=t),n(a,e,o)}_.needsUpdate=!0},x=new fd(.72,1.42,6,20).rotateX(-Math.PI/2),S=x.attributes.position;for(let e=0;e<S.count;e++)S.setY(e,c(S.getX(e)/.6,S.getZ(e))+.012);let C=new H(x,new ss({map:_,color:e(`#e05bff`).multiplyScalar(1.9),transparent:!0,blending:2,depthWrite:!1}));C.renderOrder=4,n.g.add(C);let w=``;n.anim.push((e,t)=>{let n=t.slow??t.now??0,r=n%1<.55,i=Math.floor(n/60)+`|`+r;i!==w&&(w=i,b(n,r));let a=+(e%4<.5);C.position.x=a*Math.sin(e*95)*.012}),n.noGlass=n.noEnd=!0,n.w=.94,n.strap(`weave`,i,a)}}},p4=Math.PI*2,m4={atelier:{name:`Classique`,color:`#cfe0ee`},ciel:{name:`Ciel`,color:`#8fa8ff`},feu:{name:`Feu`,color:`#ff6a2a`},mer:{name:`Mer`,color:`#2fd0ff`},foudre:{name:`Foudre`,color:`#c46bff`},or:{name:`Or`,color:`#ffc83a`}},h4=Object.keys(m4),g4={atelier:0,ciel:10,feu:10,mer:10,foudre:7,or:4},_4={aiguilles:{name:`Aiguilles`,what:`Ce que tu tires`,p:{atelier:[`Bâtons`,`Deux traits rapides et précis.`],ciel:[`Étoiles filantes`,`Des étoiles qui cherchent leur cible toutes seules.`],feu:[`Sabres`,`De larges lames de feu qui traversent tout.`],mer:[`Harpons`,`Lents et lourds, ils embrochent toute une file.`],foudre:[`Éclairs`,`La foudre saute d’un ennemi à l’autre.`],or:[`La Grande Aiguille`,`Une aiguille géante tourne autour de toi et fauche tout, même les tirs.`]}},cadran:{name:`Cadran`,what:`Ce que font tes touches`,p:{atelier:[`Émail blanc`,`Dégâts +15 %.`],ciel:[`Nuit étoilée`,`Une touche sur dix fait tomber une étoile.`],feu:[`Lave`,`Une touche sur sept met le sol en feu.`],mer:[`Banquise`,`Une touche sur six fige l’ennemi.`],foudre:[`Orage`,`Une touche sur cinq électrise les voisins.`],or:[`Soleil`,`Coups critiques +15 %, et ils explosent.`]}},lunette:{name:`Lunette`,what:`Ton pouvoir`,p:{atelier:[`Lisse`,`Grand coup : une onde repousse tout.`],ciel:[`Constellation`,`Pluie d’étoiles sur les ennemis.`],feu:[`Zénith`,`Deux rayons brûlants balaient l’arène.`],mer:[`Plongée`,`Un tourbillon aspire tout, puis implose.`],foudre:[`Tempête`,`La foudre tombe sans arrêt pendant 5 secondes.`],or:[`Cannelée`,`Tu deviens géant pendant 4 secondes.`]}},boitier:{name:`Boîtier`,what:`Ta carrure`,p:{atelier:[`Rond`,`Solidité +20.`],ciel:[`Tonneau`,`Zones d’effet +18 %.`],feu:[`Carré`,`Quand on te touche, tu exploses.`],mer:[`Coussin`,`Dégâts reçus −18 %.`],foudre:[`Octogone`,`Coups critiques +12 %.`],or:[`Festonné`,`Dégâts +20 %.`]}},bracelet:{name:`Bracelet`,what:`Ta façon de bouger`,p:{atelier:[`Cuir`,`Vitesse +8 %.`],ciel:[`Maille étoilée`,`Tu laisses une traînée de lumière qui coupe.`],feu:[`Clouté`,`Ton esquive part dans une explosion.`],mer:[`Caoutchouc`,`Tu te répares tout seul, doucement.`],foudre:[`Tressé`,`Esquive prête 35 % plus vite.`],or:[`Lingots`,`Un bouclier arrête un coup toutes les 10 secondes.`]}},couronne:{name:`Couronne`,what:`Ton grain de folie`,p:{atelier:[`Simple`,`La tension monte 15 % plus vite.`],ciel:[`Jumelle`,`Deux petites lunes tirent avec toi.`],feu:[`Poussoir`,`Un tir sur quatre est triplé.`],mer:[`Vissée`,`Pouvoir prêt 25 % plus vite.`],foudre:[`Écho`,`Chaque tir se répète une fois, à moitié force.`],or:[`Royale`,`Tous les 40 mécanismes à la suite, cadence triplée.`]}}},v4=Object.keys(_4),y4={acier:[`Acier`,`#c3c8ce`],or:[`Or`,`#e9b84c`],rose:[`Or rose`,`#dd9a7c`],noir:[`Noir`,`#24262c`],bronze:[`Bronze`,`#9a6a3c`],bleu:[`Bleu nuit`,`#27406e`]},b4=Object.keys(y4),x4={aiguilles:`atelier`,cadran:`atelier`,lunette:`atelier`,boitier:`atelier`,bracelet:`atelier`,couronne:`atelier`,metal:`acier`,nom:``},S4=v4.flatMap(e=>h4.filter(e=>e!==`atelier`).map(t=>e+`.`+t)),C4=e=>{let[t,n]=e.split(`.`);return{slot:t,fam:n,name:_4[t].p[n][0],desc:_4[t].p[n][1],what:_4[t].name,color:m4[n].color}},w4=e=>String(e??``).replace(/[^\p{L}\p{N} '’.-]/gu,``).replace(/\s+/g,` `).trim().slice(0,14);function T4(e){if(!e||typeof e!=`object`)return null;let t={};for(let n of v4)t[n]=h4.includes(e[n])?e[n]:`atelier`;return t.metal=b4.includes(e.metal)?e.metal:`acier`,t.nom=w4(e.nom),t}var E4=e=>v4.map(t=>h4.indexOf(e[t])).join(``)+b4.indexOf(e.metal)+e.nom,e3=e=>m4[e.cadran].color;function t3(e){let t=null,n=0;for(let r of h4){if(r===`atelier`)continue;let i=v4.filter(t=>e[t]===r).length;i>n&&(n=i,t=r)}return{fam:t,n,lvl:n>=6?3:n>=4?2:+(n>=2)}}var n3=[[`2 pièces de la même famille`,`Dégâts +10 %`],[`4 pièces`,`Dégâts +20 %, et ton pouvoir part deux fois`],[`Les 6 pièces`,`Dégâts +30 %, et ta montre envoie une onde toutes les 4 secondes`]];function r3(e){let t=t3(e),n=(t,n)=>e[t]===n;return{h:t.lvl,fam:t.fam,color:e3(e),dmg:(n(`cadran`,`atelier`)?1.15:1)*(n(`boitier`,`or`)?1.2:1)*[1,1.1,1.2,1.3][t.lvl],hp:n(`boitier`,`atelier`)?20:0,area:n(`boitier`,`ciel`)?1.18:1,rip:n(`boitier`,`feu`),res:n(`boitier`,`mer`)?.82:1,crit:(n(`boitier`,`foudre`)?.12:0)+(n(`cadran`,`or`)?.15:0),spd:n(`bracelet`,`atelier`)?1.08:1,dash:n(`bracelet`,`foudre`)?.65:1,ten:n(`couronne`,`atelier`)?1.15:1,scd:n(`couronne`,`mer`)?.75:1}}function i3(e,t){if(!e?.length)return null;let n=0;for(let t of e)n+=g4[t.split(`.`)[1]];let r=t()*n;for(let t of e)if((r-=g4[t.split(`.`)[1]])<=0)return t;return e[e.length-1]}function a3(e,t,n,r,i){let a=e.p,o=t.lvl,s=e.me,c=s.reve,l=`reve`,u=a.x+Math.cos(n)*.9,d=a.y+Math.sin(n)*.9;i||t.n++;let f=c.couronne===`feu`&&!i&&t.n%4==0,p=+(o>=3)+ +(o>=6)+(f?2:0),m=(o>=2?1.25:1)*(o>=6?1.3:1)*(1+.06*o)*(i?.5:1),h=o>=5?.77:1,g=(e,t,r)=>{for(let i=0;i<e;i++)r(n+(i-(e-1)/2)*t,i)};switch(c.couronne===`foudre`&&!i&&c.aiguilles!==`or`&&(s.echo||=[]).push({t:.16,slot:t,a:n,act:r}),c.aiguilles!==`or`&&e.emit(`fire`,{w:l,x:u,y:d,a:n,act:r,tri:f}),c.aiguilles){case`ciel`:return g(2+p,.55,t=>e.shot(`seek`,u,d,t,19,{dmg:13*m,life:1.25,r:.4,w:l,push:2})),.4*h;case`feu`:return g(1+(f?2:0),.7,t=>e.shot(`slash`,u,d,t,21,{dmg:25*m,life:.6,r:.9,rmax:(1.9+.35*p)*e.area,pierce:99,push:9,w:l})),.58*h;case`mer`:return g(1+p,.22,t=>e.shot(`harpon`,u,d,t,31,{dmg:40*m,life:.75,r:.5,pierce:5,push:5,w:l})),.74*h;case`foudre`:{let t=a.x,r=a.y,i=[];for(let a=0;a<4+p*2;a++){let o=e.nearest(t,r,a?7:13,e=>!i.includes(e));if(!o)break;i.push(o),e.line(t,r,o.x,o.y,.3,`#d9a0ff`,.14,1),t=o.x,r=o.y;let s=o.wet>0;e.hurt(o,11.5*m,{w:l,push:1,pa:n}),s&&e.zap(o,10)}return .33*h}case`or`:{let t=e.zones.find(e=>e.k===`aig`&&e.q===s.i);return t||(t=e.zone({k:`aig`,x:a.x,y:a.y,r:1,a:n,t:0,life:1,tick:0,n:1}),e.emit(`fire`,{w:l,x:u,y:d,a:n,act:r})),t.life=1,t.n=o>=6?3:o>=3||f?2:1,t.len=(6.6+.35*o)*e.area*(r?1:.7),t.dmg=46*m,t.spin=5.2/h*(e.turboT>0?1.8:1)*(c.couronne===`foudre`?1.35:1),.4}default:return g(2+p,.11,t=>e.shot(`trait`,u,d,t+e.r(-.02,.02),36,{dmg:11*m,life:.6,r:.36,pierce:1,push:2,w:l})),.27*h}}function o3(e,t,n,r){let i=e.p,a=e.me,o=(1+(t.lvl-1)*.22)*a.rs.dmg,s=e.area,c=`reve`,l=a.rs.color;switch(a.rs.h>=2&&!r&&(a.again={t:.9,slot:t,a:n}),a.reve.lunette){case`ciel`:{let t=e.near(i.x,i.y,19);for(let n=0;n<15;n++){let r=t.length?t[e.r(t.length)|0]:null,a=e.r(p4),s=e.r(3,12);e.zone({k:`fall`,x:r?r.x+e.r(-1,1):i.x+Math.cos(a)*s,y:r?r.y+e.r(-1,1):i.y+Math.sin(a)*s,r:1,t:0,life:.45+n*.08,tick:0,dmg:42*o,w:c,lone:1})}break}case`feu`:e.zone({k:`sun`,x:i.x,y:i.y,r:1,a:n,t:0,life:2.8,tick:0,spin:3.8,dmg:6.6*o,w:c,c:`#ffb070`});break;case`mer`:{let t=e.nearest(i.x,i.y,14),r=t?Math.min(9,Math.hypot(t.x-i.x,t.y-i.y)):6;e.zone({k:`well`,x:i.x+Math.cos(n)*r,y:i.y+Math.sin(n)*r,r:7*s,t:0,life:3,tick:0,dmg:6*o,w:c});break}case`foudre`:e.zone({k:`storm`,x:i.x,y:i.y,r:13*s,t:0,life:5,tick:0,dmg:38*o,w:c});break;case`or`:e.bigT=Math.max(e.bigT,4),e.emit(`gotbonus`,{v:`geant`,x:i.x,y:i.y,self:1});break;default:e.emit(`nova`,{x:i.x,y:i.y,r:11*s,c:l});for(let t of e.near(i.x,i.y,11*s))e.hurt(t,58*o,{w:c,np:1,push:26,pa:Math.atan2(t.y-i.y,t.x-i.x)}),t.boss||(t.stun=1)}}function s3(e,t,n,r){let i=e.me,a=i.reve.cadran,o=e.slot(`reve`)?.lvl||1,s={w:`reve`,np:1};if(i.busy)return;let c=i.hc=(i.hc||0)+1,l=e=>c%Math.max(1,Math.round(e*(o>=4?.5:1)))===0;if(i.busy=1,a===`ciel`)l(10)&&e.zone({k:`fall`,x:t.x,y:t.y,r:1,t:0,life:.4,tick:0,dmg:34+e.hour*3,w:`reve`,lone:1});else if(a===`feu`)l(7)&&e.zones.length<90&&e.zone({k:`fire`,x:t.x,y:t.y,r:1.7*e.area,t:0,life:2,dmg:9+e.hour*1.2,tick:0,w:`reve`});else if(a===`mer`)l(6)&&e.freeze(t,1.7);else if(a===`foudre`){if(l(5)){let n=0;for(let r of e.near(t.x,t.y,5.5))r===t||n>3||(n++,e.line(t.x,t.y,r.x,r.y,.24,`#d9a0ff`,.15,1),e.hurt(r,15+e.hour*1.5,s));n&&e.emit(`zap`,{x:t.x,y:t.y})}}else a===`or`&&r&&(i.orT>e.time||(i.orT=e.time+.12,e.explode(t.x,t.y,2.4,20+e.hour*3,{w:`reve`,c:`#ffc83a`,mini:1,np:1})));i.busy=0}function c3(e,t,n){let r=e.me,i=e.p,a=r.reve,o=r.rs,s=e.slot(`reve`);if(!s)return;let c=s.lvl;if(r.echo?.length){for(let e of r.echo)e.t-=t;for(;r.echo.length&&r.echo[0].t<=0;){let t=r.echo.shift();a3(e,t.slot,t.a,t.act,!0)}}if(r.again&&(r.again.t-=t)<=0){let t=r.again;r.again=null,e.emit(`special`,{id:`reve`,x:i.x,y:i.y}),o3(e,t.slot,t.a,!0)}if(!n){if(r.shT=Math.max(0,(r.shT||0)-t),a.bracelet===`mer`&&(i.hp=Math.min(i.max,i.hp+.7*t)),a.bracelet===`ciel`&&Math.hypot(i.vx,i.vy)>3&&(r.trl=(r.trl||0)-t,r.trl<=0&&(r.trl=.13,e.zone({k:`trait`,x:i.x,y:i.y,r:1.1,t:0,life:1.5,tick:.1,dmg:8+2*c,w:`reve`}))),a.couronne===`ciel`&&(r.sat=(r.sat||0)-t*e.rate,r.sat<=0)){r.sat=.42;for(let t of[0,1]){let n=e.time*2.4+t*Math.PI,r=i.x+Math.cos(n)*2.6,a=i.y+Math.sin(n)*2.6,o=e.nearest(r,a,13);o&&e.shot(`coin`,r,a,Math.atan2(o.y-a,o.x-r),25,{dmg:7+1.6*c,life:.6,r:.3,w:`reve`,push:1})}}if(o.h>=3&&(r.pul=(r.pul??4)-t,r.pul<=0)){r.pul=4,e.emit(`nova`,{x:i.x,y:i.y,r:7.5*e.area,c:o.color,soft:1});for(let t of e.near(i.x,i.y,7.5*e.area))e.hurt(t,30+e.hour*5,{w:`reve`,np:1,push:9,pa:Math.atan2(t.y-i.y,t.x-i.x)})}}}var l3={acier:[`#c9ced4`,`#a4a9b0`,.16],or:[`#f0c052`,`#c98f27`,.15],rose:[`#e6a183`,`#b8745a`,.16],noir:[`#3d414b`,`#5a5f6b`,.24],bronze:[`#a8713a`,`#7a4d24`,.3],bleu:[`#2b4a86`,`#16294f`,.18]},u3=e=>()=>(e=e*16807%0x7fffffff)/0x7fffffff,d3=(e,t=.02)=>gy([...Array(8)].map((t,n)=>{let r=n/8*W,i=n%2?e*.32:e;return[Math.cos(r)*i,Math.sin(r)*i]}),t,.004),f3=(e,t)=>gy([[-t*.35,-e*.18],[t*.4,e*.34],[t*.02,e*.36],[t*.62,e*.68],[t*.16,e*.69],[0,e],[-t*.52,e*.5],[-t*.12,e*.49],[-t*.66,e*.2],[-t*.2,e*.19]],.02,.005),p3=(e,t)=>gy([[-t*.3,-e*.2],[t*.3,-e*.2],[t*.55,e*.25],[t*.75,e*.6],[t*.5,e*.86],[-t*.35,e],[-t*.1,e*.7],[-t*.35,e*.3]],.022,.006),m3=(e,t)=>gy([[-t*.2,-e*.22],[t*.2,-e*.22],[t*.2,e*.62],[t*1.1,e*.52],[t*.75,e*.76],[0,e],[-t*.75,e*.76],[-t*1.1,e*.52],[-t*.2,e*.62]],.022,.006),h3=(e,t)=>gy([[-t*.25,-e*.3],[0,-e*.38],[t*.25,-e*.3],[t*.2,0],[t*.75,e*.42],[t*.3,e*.62],[t*.42,e*.72],[0,e],[-t*.42,e*.72],[-t*.3,e*.62],[-t*.75,e*.42],[-t*.2,0]],.028,.008),g3=({C:e,metal:t,plast:n,lit:r,glow:i,canvas:a,text:o,ticks:s,radial:c,sunray:l,fluted:u,crown:d,pusher:f,disc:p,lugs:m,caseProfile:h,bezelRing:g,hand:_,dauphine:v,Y:y})=>(i,f)=>{let p=i.hd,[v,b,x]=l3[f.metal],S=t(v,p?x*.75:x,{envMapIntensity:p?.8:1.15}),C=t(b,.32),w=p?96:56,T=(e,t=.98)=>i.add(S,G(gy(e,.2,.05),0,-.19,0),...m(.26,.5,t));switch(f.boitier){case`ciel`:i.add(S,r4({w:1.04,end:.7,L:1.22,h:.2,y:-.15,gap:.5,notch:.96}));break;case`feu`:T(_y(1.26,4,.78,W/8),1.05),i.add(C,...[1,3,5,7].map(e=>G(q(.05,.05,.03,6),Math.cos(e/8*W)*1.13,.075,Math.sin(e/8*W)*1.13)));break;case`mer`:T(_y(1.2,4,.42,W/8),1.02);break;case`foudre`:T(_y(1.1,8,1,W/16),.98),i.add(r(`#c46bff`,.9),...[...Array(8)].map((e,t)=>G(q(.03,.03,.025,8),Math.cos((t+.5)/8*W)*1.1,.08,Math.sin((t+.5)/8*W)*1.1)));break;case`or`:T([...Array(160)].map((e,t)=>{let n=t/160*W,r=1.05+.04*Math.abs(Math.cos(n*10));return[Math.cos(n)*r,Math.sin(n)*r]}));break;default:i.add(S,fy(h(1,.34),w),...m())}i.add(C,fy([[.93,-.1],[.93,.1],[.99,.12]],w),fy([[.86,.22],[.845,y-.004]],w));let E=(e,t)=>[...Array(e)].map((n,r)=>t(r/e*W,r));switch(f.lunette){case`ciel`:{i.add(S,g(.96,1.03,.08,.2,w),g(.83,.87,.12,.235,w)),i.add(new nf({color:e(`#0b1440`),roughness:.1,metalness:.3,clearcoat:1}),fy([[.86,.215],[.98,.19]],w));let t=r(`#e6ecff`,1.1),n=u3(9),a=E(18,e=>[e,.885+n()*.07]);i.add(t,...a.map(([e,t],n)=>G(new dd(n%4?.014:.026),Math.cos(e)*t,.21,Math.sin(e)*t)),...a.filter((e,t)=>t%3!=2).map(([e,t],n)=>{let r=a.findIndex(t=>t[0]===e),[i,o]=a[(r+1)%18],s=Math.cos(e)*t,c=Math.sin(e)*t,l=Math.cos(i)*o,u=Math.sin(i)*o;return G(K(Math.hypot(l-s,u-c),.004,.006,.001),(s+l)/2,.208,(c+u)/2,0,-Math.atan2(u-c,l-s))}));break}case`feu`:i.add(C,g(.83,.93,.1,.23,w)),i.add(t(f.metal===`noir`?`#ff8a3a`:v,.16,{flatShading:!0}),...E(24,(e,t)=>{let n=new wc(.1,t%2?.22:.34,4,1);return n.rotateY(Math.PI/4),n.scale(1,1,.5),n.rotateX(-Math.PI/2),G(G(py(n),0,0,t%2?-.97:-1.03),0,.15,0,0,e)})),i.add(r(`#ff6a2a`,1.2),G(new gd(.945,.012,6,w),0,.17,0,Math.PI/2));break;case`mer`:i.add(S,py(G(hy(1.05,60,.1,{hole:.79,depth:.035,bevel:.012,curve:28}),0,.15,0))),i.add(new nf({color:e(`#07305e`),roughness:.12,metalness:.2,clearcoat:1}),fy([[.84,.2],[.85,.24],[.98,.225],[1,.18]],w)),i.add(r(`#a8f5ff`,.9),...E(12,(e,t)=>t?G(G(K(t%3?.022:.045,.01,.1,.003),0,.238,-.915),0,0,0,0,-e):G(gy([[-.07,0],[.07,0],[0,-.11]],.008,.002),0,.232,-.965)));break;case`foudre`:{i.add(t(`#2c2440`,.3),g(.83,1,.1,.22,w));let e=r(`#d9a0ff`,1.3);i.add(e,...E(8,e=>G(G(f3(.2,.11),0,0,-.82),0,.215,0,0,-e-.2))),i.add(S,...E(8,e=>G(G(K(.09,.06,.15,.015),0,0,-.93),0,.19,0,0,-e-.59))),i.anim.push(t=>{e.emissiveIntensity=1+.5*Math.sin(t*7)*Math.sin(t*3.1)});break}case`or`:i.add(t(v,p?.07:.12,{flatShading:!0,envMapIntensity:1}),u(.86,1,.1,.245,p?90:60)),i.add(C,fy([[.862,.24],[.845,.21]],w));break;default:i.add(S,g(.84,.99,.1,.23,w))}let D=p?1024:512,O=(f.nom||`OVERWIND`).toUpperCase(),k=(e,t,n=-.34)=>{let r=Math.min(1,11/O.length);o(e,O,0,n,.11*r,t,600,10)},A=(e,t=.68,n=0)=>i.add(e,...E(12,(e,n)=>G(G(K(n%3?.03:.05,.035,n%3?.14:.2,.008),0,0,-t),0,y+.018,0,0,-e))),ee=(t,n,r)=>{let i=a(e=>{e.fillStyle=`#000`,e.fillRect(-1,-1,2,2),t(e)},512);return new tf({metalness:.35,roughness:.4,emissive:e(`#ffffff`),emissiveMap:i,emissiveIntensity:r,...n})};switch(f.cadran){case`ciel`:{let e=u3(23),t=[];for(let n=0;n<230;n++){let n=e()*W,r=Math.sqrt(e())*.97;t.push([Math.cos(n)*r,Math.sin(n)*r,e()])}let n=e=>{let n=e.createLinearGradient(-1,-.4,1,.5);n.addColorStop(.15,`rgba(90,110,255,0)`),n.addColorStop(.5,`rgba(130,140,255,.35)`),n.addColorStop(.85,`rgba(90,110,255,0)`),e.save(),e.rotate(-.6),e.fillStyle=n,e.fillRect(-1,-.28,2,.5),e.restore(),e.fillStyle=`#eef2ff`;for(let[n,r,i]of t)if(i<.88)e.beginPath(),e.arc(n,r,.004+i*.009,0,W),e.fill();else{e.beginPath();for(let t=0;t<8;t++){let i=t/8*W,a=t%2?.008:.045;e.lineTo(n+Math.cos(i)*a,r+Math.sin(i)*a)}e.fill()}},r=ee(n,{},.7);i.anim.push(e=>{r.emissiveIntensity=.7+.3*Math.sin(e*1.6)}),i.dial(a(e=>{c(e,`#1a2470`,`#05071d`),n(e),k(e,`#eef2ff`)},D),r,.85),A(S);break}case`feu`:{let e=u3(41),t=[];for(let n=0;n<17;n++){let n=e()*W,r=Math.cos(n)*e()*.5,i=Math.sin(n)*e()*.5,a=[[r,i]],o=e()*W;for(let t=0;t<9;t++)o+=(e()-.5)*1.7,r+=Math.cos(o)*.13,i+=Math.sin(o)*.13,a.push([r,i]);t.push(a)}let n=e=>{e.lineCap=e.lineJoin=`round`;for(let[n,r]of[[.09,`rgba(255,60,10,.28)`],[.04,`#ff5a12`],[.014,`#ffe08a`]]){e.strokeStyle=r,e.lineWidth=n;for(let n of t)e.beginPath(),n.forEach(([t,n],r)=>r?e.lineTo(t,n):e.moveTo(t,n)),e.stroke()}},r=ee(n,{roughness:.8,metalness:.1},1.4);i.anim.push(e=>{r.emissiveIntensity=1.35+.45*Math.sin(e*2.3)+.2*Math.sin(e*6.1)}),i.dial(a(e=>{c(e,`#2b1510`,`#0c0504`),n(e),k(e,`#ffe6c8`)},D),r,.85),A(S);break}case`mer`:{let e=u3(77);i.dial(a(t=>{c(t,`#e8fbff`,`#3f9fd0`);for(let n=0;n<46;n++){let n=e()*W,r=e()*.95,i=Math.cos(n)*r,a=Math.sin(n)*r;t.fillStyle=`rgba(${e()<.5?`255,255,255`:`40,130,190`},${.08+e()*.16})`,t.beginPath();for(let n=0;n<4;n++){let n=e()*W;t.lineTo(i+Math.cos(n)*.3*e(),a+Math.sin(n)*.3*e())}t.fill()}t.strokeStyle=`rgba(255,255,255,.75)`,t.lineWidth=.007;for(let n=0;n<15;n++){let n=e()*W,r=Math.cos(n),i=Math.sin(n),a=n+Math.PI;t.beginPath(),t.moveTo(r,i);for(let n=0;n<7;n++)a+=(e()-.5)*1.2,r+=Math.cos(a)*.15,i+=Math.sin(a)*.15,t.lineTo(r,i);t.stroke()}k(t,`#0b3a5a`)},D),l(new nf({metalness:.35,roughness:.22,clearcoat:.8}),1.1,`#e8fbff`),.85),A(t(`#12405f`,.25));break}case`foudre`:{let e=u3(5),t=[],n=(r,i,a,o,s)=>{let c=[[r,i]];for(let t=0;t<o;t++)a+=(e()-.5)*1.5,r+=Math.cos(a)*.12,i+=Math.sin(a)*.12,c.push([r,i]),s>.6&&e()<.4&&n(r,i,a+(e()-.5)*2,4,s*.45);t.push([c,s])};for(let e=0;e<6;e++)n(0,0,e/6*W+.3,8,1);let r=e=>{e.lineCap=e.lineJoin=`round`;for(let[n,r]of[[.07,`rgba(170,80,255,.3)`],[.026,`#b86bff`],[.01,`#ffffff`]]){e.strokeStyle=r;for(let[r,i]of t)e.lineWidth=n*i,e.beginPath(),r.forEach(([t,n],r)=>r?e.lineTo(t,n):e.moveTo(t,n)),e.stroke()}},o=ee(r,{},1);i.anim.push(e=>{let t=Math.sin(e*1.3)*Math.sin(e*2.9);o.emissiveIntensity=.75+Math.max(0,t)*1.1}),i.dial(a(e=>{c(e,`#33185e`,`#0a0416`),r(e),k(e,`#f3e6ff`)},D),o,.85),A(S);break}case`or`:i.dial(a(e=>{c(e,`#8a5410`,`#2c1604`),e.strokeStyle=`rgba(255,205,110,.5)`,e.lineWidth=.008;for(let t=0;t<36;t++)e.save(),e.rotate(t/36*W),e.beginPath(),e.moveTo(0,-.12),e.bezierCurveTo(.2,-.4,-.2,-.65,0,-.98),e.stroke(),e.restore();s(e,60,.92,.97,.012,`#ffd98a`),e.fillStyle=`rgba(255,240,190,.9)`,e.beginPath(),e.arc(0,0,.16,0,W),e.fill(),k(e,`#4a2a04`,-.4)},D),l(new tf({metalness:.75,roughness:.3}),1.8,`#fff1c4`),.85),A(t(`#7a4a0c`,.25),.72);break;default:i.dial(a(e=>{c(e,`#ffffff`,`#e6e8ea`),s(e,60,.91,.96,.009,`#2a3036`),s(e,12,.89,.96,.02,`#2a3036`);for(let t=0;t<12;t++){let n=t/12*W;o(e,String(t||12),Math.sin(n)*.72,-Math.cos(n)*.72+.01,.2,`#1d2328`,600)}k(e,`#1d2328`,-.4)},D),new nf({color:`#c4c6c8`,roughness:.22,clearcoat:1}),.85)}[`ciel`,`feu`,`foudre`].includes(f.cadran);let j=t(f.cadran===`atelier`||f.cadran===`mer`?`#1c3a5e`:f.metal===`noir`||f.metal===`bleu`?`#e8edf2`:v,.12),M=(e,t=1.1)=>r(e,t),N=(e,t=.76)=>[_(t,.018,.22,.01),e];switch(f.aiguilles){case`ciel`:{let e=M(`#c9d4ff`,1.3),t=(e,t,n)=>my([_(e*.86,t*.4,.12,.018),G(d3(n),0,0,-e*.86)]);i.hands([t(.46,.09,.13),e],[t(.7,.08,.11),e],[my([_(.7,.014,.2,.01),G(d3(.06,.01),0,0,.2)]),M(`#8fa8ff`,1.4)]);break}case`feu`:{let e=M(`#ff6a1f`,1.2);i.hands([p3(.48,.15),j,G(p3(.4,.07),0,.02,-.03),e],[p3(.74,.13),j,G(p3(.62,.06),0,.02,-.05),e],N(e));break}case`mer`:{let e=M(`#a8f5ff`,1);i.hands([m3(.5,.13),j,G(m3(.38,.06),0,.02,-.06),e],[m3(.75,.11),j,G(m3(.6,.05),0,.02,-.08),e],N(M(`#ffb648`,.9)));break}case`foudre`:{let e=M(`#d08aff`,1.5);i.hands([f3(.5,.2),e],[f3(.76,.17),e],N(M(`#ffffff`,1)));break}case`or`:{let n=t(`#ffd25e`,.1,{emissive:e(`#7a4a00`),emissiveIntensity:.35});i.hands([h3(.44,.17),n],[h3(.8,.17),n],null,.02),i.add(r(`#ff2d5e`,.8),G(new md(.045,14,10),0,y+.13,0));break}default:{let e=M(`#f4fff0`,.35);i.hands([_(.46,.09,.12,.022),j,G(_(.36,.035,0,.004),0,.022,-.05),e],[_(.72,.07,.14,.022),j,G(_(.6,.026,0,.004),0,.022,-.06),e],N(t(`#d8323a`,.3)))}}let P=f.boitier===`feu`||f.boitier===`mer`?1.2:1.13;switch(f.couronne){case`ciel`:for(let e of[-1,1])i.add(S,...d(P,.1).map(t=>G(t,0,0,0,0,e*.42)));i.add(r(`#c9d4ff`,1.1),...[-1,1].map(e=>G(G(new md(.05,12,8),P+.1,0,0),0,0,0,0,e*.42)));break;case`feu`:i.add(S,G(q(.09,.09,.14,20),P-.02,0,0,0,0,Math.PI/2)),i.add(r(`#ff3b1f`,.7),G(q(.13,.13,.1,24),P+.1,0,0,0,0,Math.PI/2));break;case`mer`:i.add(S,...d(P+.02,.15),G(K(.2,.2,.12,.04),P-.03,0,.22),G(K(.2,.2,.12,.04),P-.03,0,-.22));break;case`foudre`:{let e=r(`#d08aff`,1.4);i.add(S,...d(P,.12)),i.add(e,...[.14,.19].map((e,t)=>G(new gd(e,.012,6,28),P+.1+t*.05,0,0,0,Math.PI/2)));break}case`or`:i.add(t(`#ffd25e`,.12),...d(P,.14),G(q(.1,.13,.08,20),P+.1,0,0,0,0,-Math.PI/2)),i.add(r(`#ff2d5e`,.9),G(new md(.08,16,12),P+.15,0,0));break;default:i.add(S,...d(P))}switch(f.bracelet){case`ciel`:i.strap(`mesh`,S,t(`#5a6fd0`,.2,{emissive:e(`#2a3a9a`),emissiveIntensity:.5}));break;case`feu`:i.strap(`stud`,n(`#1f1412`,.6),t(`#ff9a5a`,.2,{emissive:e(`#ff4a10`),emissiveIntensity:.35}));break;case`mer`:i.strap(`rubber`,n(`#0b2f5e`,.6),n(`#2fb8e8`,.5));break;case`foudre`:i.strap(`weave`,n(`#2a1a48`,.6),r(`#c46bff`,.8));break;case`or`:i.strap(`ingot`,S,t(`#ffe08a`,.1));break;default:i.strap(`leather`,n({acier:`#3a2517`,or:`#2c1a10`,rose:`#5a2f22`,noir:`#17181b`,bronze:`#4a3420`,bleu:`#16213f`}[f.metal],.6),n(`#d9c3a0`,.6))}let F=t3(f);if(F.lvl>=2){let t=new ss({color:e(m4[F.fam].color).multiplyScalar(1.7),transparent:!0,opacity:.8,blending:2,depthWrite:!1}),n=(e,n)=>{let r=new H(my([new gd(e,.009,6,72).rotateX(Math.PI/2),...E(n,t=>G(new dd(.035),Math.cos(t)*e,0,Math.sin(t)*e))]),t);return r.renderOrder=6,i.g.add(r),r},r=n(1.42,6),a=F.lvl>2?n(1.55,8):null;i.anim.push(e=>{r.rotation.set(.14*Math.sin(e*.9),e*.8,.14*Math.cos(e*.9)),r.position.y=.1,a&&(a.rotation.set(.35*Math.cos(e*.7),-e*1.1,.35*Math.sin(e*.7)),a.position.y=.1)})}},_3=e=>new V(e),v3=(e,t=.2,n={})=>new tf({color:_3(e),metalness:1,roughness:t,envMapIntensity:1.25,...n}),y3=(e,t=.45,n={})=>new tf({color:_3(e),metalness:0,roughness:t,...n}),b3=(e,t=2.2)=>new ss({color:_3(e).multiplyScalar(t)}),x3=(e,t=.5)=>new tf({color:_3(e),emissive:_3(e),emissiveIntensity:t,roughness:.5}),S3=1024;function C3(e,t=S3){let n=document.createElement(`canvas`);n.width=n.height=t;let r=n.getContext(`2d`);r.scale(t/2,t/2),r.translate(1,1),e(r);let i=new _c(n);return i.colorSpace=dt,i.anisotropy=8,i}var w3=(e,t,n=500)=>{e.font=`${n} 100px "Jost Variable", Futura, sans-serif`,e._k=t/100};function T3(e,t,n,r,i,a,o=500,s=0,c=0){e.save(),e.translate(n,r),e.rotate(c),w3(e,i,o),e.scale(i/100,i/100),e.fillStyle=a,e.textAlign=`center`,e.textBaseline=`middle`;try{e.letterSpacing=s+`px`}catch{}e.fillText(t,s/2,0),e.restore()}var E3=(e,t,n,r,i,a,o)=>{e.fillStyle=a;for(let a=0;a<t;a++)o&&a%o===0||(e.save(),e.rotate(a/t*W),e.fillRect(-i/2,-r,i,r-n),e.restore())},e6=(e,t,n,r=1)=>{let i=e.createRadialGradient(0,0,0,0,0,r);i.addColorStop(0,t),i.addColorStop(1,n),e.fillStyle=i,e.fillRect(-1,-1,2,2)},t6=(e,t,n=-.36,r=1)=>{T3(e,`OVERWIND`,0,n,.105*r,t,600,14)},n6=[`XII`,`I`,`II`,`III`,`IV`,`V`,`VI`,`VII`,`VIII`,`IX`,`X`,`XI`];function r6(e,t=1,n=`#ffffff`){return e.onBeforeCompile=e=>{e.uniforms.srK={value:t},e.uniforms.srC={value:_3(n)},e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
varying vec3 vLp; varying vec3 vRad; varying vec3 vWp2;`).replace(`#include <begin_vertex>`,`#include <begin_vertex>
vLp=position; vRad=normalize(mat3(modelMatrix)*vec3(position.x,0.,position.z)+1e-5); vWp2=(modelMatrix*vec4(position,1.)).xyz;`),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
varying vec3 vLp; varying vec3 vRad; varying vec3 vWp2; uniform float srK; uniform vec3 srC; float srH(float n){ return fract(sin(n)*43758.5453); }`).replace(`#include <emissivemap_fragment>`,`#include <emissivemap_fragment>
      { float an=atan(vLp.z,vLp.x)*57.2958*3.; float f=floor(an); float n=mix(srH(f),srH(f+1.),fract(an)); float n2=srH(floor(an*4.));
        vec3 V=normalize(cameraPosition-vWp2); vec3 T=normalize(vRad); float s=0.;
        vec3 H1=normalize(V+normalize(vec3(.3,1.,-.45))); vec3 H2=normalize(V+normalize(vec3(-.8,.8,.5)));
        float a=dot(T,H1), b=dot(T,H2); s+=pow(max(0.,1.-a*a),90.)*1.; s+=pow(max(0.,1.-b*b),60.)*.55;
        s*=smoothstep(.0,.25,length(vLp.xz));
        totalEmissiveRadiance+=diffuseColor.rgb*srC*s*srK*(.75+.35*n+.25*n2); diffuseColor.rgb*=.86+.16*n+.08*n2; }`)},e.customProgramCacheKey=()=>`sunray`,e}var i6=new tf({color:_3(`#2a323c`),metalness:1,roughness:.03,transparent:!0,blending:2,depthWrite:!1,envMapIntensity:.55}),a6=(e=1,t=.34)=>[[0,-t*.5],[e*.86,-t*.5],[e*.95,-t*.4],[e,-t*.15],[e,t*.2],[e*.96,t*.36],[e*.9,t*.42]],o6=(e,t,n,r,i=96)=>fy([[e,n],[e,r*.8+n*.2],[e+(t-e)*.25,r],[e+(t-e)*.7,r*.85+n*.15],[t,n]],i);function s6(e,t,n,r,i=72){let a=i*2,o=[],s=(e,t,n)=>{let r=t/a*W;return[Math.cos(r)*e,n,Math.sin(r)*e]};for(let i=0;i<a;i++){let a=e=>e%2?.024:0,c=s(e,i,r),l=s(e,i+1,r),u=s(t+a(i),i,n+a(i)*.8),d=s(t+a(i+1),i+1,n+a(i+1)*.8),f=s((e+t)/2+a(i)*.6,i,r-(r-n)*.28+a(i)),p=s((e+t)/2+a(i+1)*.6,i+1,r-(r-n)*.28+a(i+1));o.push(...c,...l,...f,...l,...p,...f,...f,...p,...u,...p,...d,...u)}let c=new So;return c.setAttribute(`position`,new so(o,3)),c.setAttribute(`uv`,new so(new Float32Array(o.length/3*2),2)),c.computeVertexNormals(),c}var c6=(e=.24,t=.52,n=.93,r=-.05,i=.42)=>[[1,1],[-1,1],[1,-1],[-1,-1]].map(([a,o])=>{let s=K(e*.85,.24,i+.12,.06,2),c=s.attributes.position;for(let e=0;e<c.count;e++){let t=c.getZ(e)*o/i+.5;c.setY(e,c.getY(e)*(1.12-.45*t)),c.setX(e,c.getX(e)*(1.15-.3*t))}return s.computeVertexNormals(),G(s,a*t,r+.01,o*n,o*.36,0,0)}),l6=(e=1.1,t=.11)=>[G(hy(t,18,.16,{hole:0,depth:.14,bevel:.01}),e,0,0,0,0,Math.PI/2),G(q(.05,.05,.14,12),e-.09,0,0,0,0,Math.PI/2)],u6=(e,t=1.06)=>G(q(.075,.075,.2,16),Math.cos(e)*t,0,Math.sin(e)*t,0,-e,Math.PI/2),d6=(e,t,n=96)=>{let r=new Sc(e,n);return r.rotateX(-Math.PI/2),r.translate(0,t,0),r},f6=(e,t,n=.15,r=.02,i=.35)=>gy([[-t/2,-n],[t/2,-n],[t/2,e*(1-i*.3)],[0,e],[-t/2,e*(1-i*.3)]],r,.004),p6=(e,t)=>{let n=new So,r=[0,0,-e],i=[-t/2,0,0],a=[t/2,0,0],o=[0,0,e*.18],s=[0,.035,0];n.setAttribute(`position`,new so([...i,...s,...r,...r,...s,...a,...a,...s,...o,...o,...s,...i].flatMap(e=>e),3)),n.setAttribute(`uv`,new so(new Float32Array(24),2)),n.computeVertexNormals();let c=n.clone(),l=c.attributes.position;for(let e=0;e<l.count;e+=3){let t=l.getX(e),n=l.getY(e),r=l.getZ(e);l.setXYZ(e,l.getX(e+2),l.getY(e+2),l.getZ(e+2)),l.setXYZ(e+2,t,n,r)}return c.computeVertexNormals(),n.attributes.normal.getY(0)>0?n:c},m6=.09,h6={tourbillon(e){let t=v3(`#e6a57c`,.16),n=v3(`#e8b45a`,.25),r=v3(`#3b3f47`,.42),i=v3(`#cfd5dc`,.22);e.add(t,fy(a6()),...c6(),...l6(),o6(.84,.99,.13,.23),fy([[.72,m6],[.72,.14],[.84,.18],[.84,m6]],72)),e.add(r,d6(.85,-.09),G(K(1.45,.05,.16,.02),0,-.01,-.08,0,.5,0),G(K(.13,.05,1.3,.02),.12,-.02,0,0,.25,0),G(q(.34,.34,.03,40),0,-.06,.4)),e.add(n,...[...Array(12)].map((e,t)=>G(G(K(.03,.03,.1,.008),0,0,-.78),0,.16499999999999998,0,0,-t/12*W))),e.add(x3(`#e0245c`,.35),...[[-.34,-.3],[.36,-.22],[0,-.02],[-.42,.24],[.45,.25]].map(([e,t])=>G(q(.035,.035,.03,14),e,.04,t)));let a=(t,n,r,i,a,o,s,c)=>{let l=e.part(s,hy(t,n,.025,{spokes:5,bevel:.006,...c}));return l.position.set(r,a,i),e.anim.push(e=>{l.rotation.y=e*o}),l};a(.36,34,-.34,-.3,0,.5,n),a(.27,26,.36,-.22,-.02,-.75,i),a(.17,16,-.42,.24,.01,-1.1,n),a(.15,14,.45,.25,.01,1.4,i);let o=e.part(i,my([G(new gd(.29,.016,8,48),0,0,0,Math.PI/2),G(K(.58,.025,.035,.01),0,.03,0),G(K(.035,.025,.58,.01),0,.03,0)]));o.position.set(0,.05,.4);let s=e.part(n,my([G(new gd(.2,.022,8,40),0,0,0,Math.PI/2),G(K(.4,.02,.03,.008),0,0,0)]));s.position.set(0,0,.4),e.anim.push(e=>{o.rotation.y=-e*1.05,s.rotation.y=Math.sin(e*9)*1.4}),e.hands([p6(.42,.09),t],[p6(.66,.07),t],null),e.strap(`leather`,y3(`#4a2413`,.6),y3(`#e9b27a`,.6),`#4a2413`)},detonante(e){let t=v3(`#23262b`,.32),n=x3(`#ff3b1f`,.7);e.sq=!0,e.add(t,G(gy(_y(1,8,1,W/16),.24,.05),0,-.21,0),...c6(.3,.5,.95),u6(-.5,1.1),u6(.5,1.1),u6(Math.PI-.5,1.1),u6(Math.PI+.5,1.1)),e.add(v3(`#ffb11f`,.4),fy([[.76,.14],[.77,.2],[.9,.19],[.93,.13]],48)),e.add(t,...[...Array(8)].map((e,t)=>G(G(K(.15,.03,.16,.01),0,.185,-.845,0,.5,0),0,0,0,0,-(t+.5)/8*W))),e.add(v3(`#c9ced4`,.25),...[...Array(8)].map((e,t)=>G(q(.05,.05,.03,6),Math.cos(t/8*W)*.845,.2,Math.sin(t/8*W)*.845))),e.dial(C3(e=>{e.fillStyle=`#0a0506`,e.fillRect(-1,-1,2,2),e.strokeStyle=`#3a0e0a`,e.lineWidth=.01;for(let t=-9;t<10;t++)e.beginPath(),e.moveTo(t/10,-1),e.lineTo(t/10,1),e.moveTo(-1,t/10),e.lineTo(1,t/10),e.stroke();t6(e,`#ff8a6a`,-.42,.8),T3(e,`DÉTONATION INTERNE`,0,.43,.06,`#c9452c`,600,8)}),new tf({roughness:.3,metalness:.2}),.78),e.digits(`#ff4a2a`,0,.42,e=>{let t=9.99-e%10;return[Math.floor(t),Math.floor(t%1*10),Math.floor(t*100%10)]}),e.add(n,...[-.3,0,.3].map(e=>G(q(.045,.045,.03,16),e,.11,.3))),e.strap(`rubber`,y3(`#17181b`,.7),n)},detective(e){let t=v3(`#e4e8ee`,.1),n=v3(`#caa15a`,.2);e.add(t,fy(a6(1,.32)),...c6(.16,.5),...l6(),o6(.88,.99,.12,.2)),e.add(n,G(q(.07,.09,.26,20),0,.02,-1.08,-Math.PI/2,0,0),G(q(.05,.05,.5,16),0,.12,.99,0,0,Math.PI/2)),e.dial(C3(e=>{e6(e,`#fffdf5`,`#e9e3d2`),E3(e,60,.87,.92,.007,`#273247`);for(let t=0;t<12;t++)T3(e,n6[t],Math.sin(t/12*W)*.7,-Math.cos(t/12*W)*.7,.2,`#1b2740`,500,0,t/12*W+(t>3&&t<9?Math.PI:0));t6(e,`#1b2740`,-.38,.85),T3(e,`DÉTECTIVE`,0,.36,.055,`#9a2f2f`,500,12)}),new tf({roughness:.6,color:`#b9b7b0`}),.88);let r=v3(`#2453d6`,.2);e.hands([p6(.44,.1),r],[p6(.7,.075),r],[f6(.78,.014,.22,.01),v3(`#c22`,.3)]);let i=new hi;i.position.set(0,.2,.99);let a=(e,...t)=>{let n=new H(my(t),e);n.position.z=-.99,i.add(n)};a(t,new gd(.9,.05,10,72).rotateX(Math.PI/2)),a(b3(`#ff4040`,1.6),G(K(1.5,.008,.012,.002),0,0,0),G(K(.012,.008,1.5,.002),0,0,0),new gd(.42,.008,6,48).rotateX(Math.PI/2),new gd(.16,.008,6,32).rotateX(Math.PI/2)),a(i6,d6(.88,0)),e.g.add(i),e.lid=i,e.anim.push((e,t)=>{let n=t.open??.5+.5*Math.sin(e*.8);i.rotation.x=-(.02+n*1.15)*-1}),e.strap(`leather`,y3(`#16213f`,.55),y3(`#d8dfef`,.6))},retrograde(e){let t=v3(`#dfe9f2`,.12),n=x3(`#7fe9ff`,.6);e.add(t,fy(a6(1,.36)),...c6(.2,.52),...l6(-1.1),o6(.86,1,.13,.24)),e.dial(C3(e=>{e6(e,`#cfeefa`,`#4a9cc4`),e.lineCap=`butt`;let t=(t,n,r,i)=>{e.strokeStyle=`#0c3a55`,e.lineWidth=.012,e.beginPath(),e.arc(0,t,n,Math.PI*1.15,Math.PI*1.85),e.stroke();for(let a=0;a<=r;a++){let o=Math.PI*(1.15+.7*a/r),s=a%(r/i.length|0||1)==0;e.lineWidth=s?.018:.008,e.beginPath(),e.moveTo(Math.cos(o)*n,t+Math.sin(o)*n),e.lineTo(Math.cos(o)*(n-(s?.09:.05)),t+Math.sin(o)*(n-(s?.09:.05))),e.stroke()}i.forEach((r,a)=>{let o=Math.PI*(1.15+.7*a/(i.length-1));T3(e,r,Math.cos(o)*(n+.09),t+Math.sin(o)*(n+.09),.095,`#0b3047`,600)})};t(.12,.72,24,[`0`,`3`,`6`,`9`,`12`]),t(.86,.6,30,[`60`,`45`,`30`,`15`,`0`]),t6(e,`#0b3047`,-.18,.8),e.fillStyle=`#0b3047`;for(let[t,n]of[[-.12,-1],[0,-1],[.12,-1]])e.beginPath(),e.moveTo(t+.05,.02-.05),e.lineTo(t-.05,.02),e.lineTo(t+.05,.07),e.fill()}),r6(new tf({metalness:.5,roughness:.35}),1.3),.87);let r=v3(`#0d3d5c`,.25),i=e.part(r,f6(.62,.05,.1,.02));i.position.set(0,.12,.12);let a=e.part(n,f6(.5,.035,.08,.02));a.position.set(0,.12,.84),e.add(t,G(q(.06,.06,.06,20),0,.12,.12),G(q(.05,.05,.06,20),0,.12,.8)),a.position.z=.8,e.anim.push((e,t)=>{let n=t.now||0;i.rotation.y=1.08-2.16*(n/43200%1);let r=e*.25%1,o=r<.88?r/.88:1-(r-.88)/.12;a.rotation.y=.95-1.9*o*o*(3-2*o)}),e.strap(`leather`,y3(`#6f8ea3`,.6),y3(`#ffffff`,.6))},jouvence(e){let t=y3(`#ff7fc4`,.22),n=y3(`#fff4e2`,.3),r=[`#ff5b6e`,`#ffb02e`,`#38c98a`,`#3aa8ff`,`#a86bff`,`#ff7fc4`];e.add(t,fy([[0,-.2],[.8,-.2],[.97,-.12],[1.04,.03],[.98,.17],[.88,.22],[.8,.17]],72),...c6(.34,.45,.95)),e.add(y3(`#ffd23f`,.25),G(new md(.15,24,16),1.12,0,0)),e.dial(C3(e=>{e.fillStyle=`#fffaf0`,e.fillRect(-1,-1,2,2);for(let t=0;t<12;t++){let n=t/12*W;e.fillStyle=r[t%6],e.beginPath(),e.moveTo(0,0),e.arc(0,0,.99,n-W/24-Math.PI/2,n+W/24-Math.PI/2),e.fill()}e.fillStyle=`#fffaf0`,e.beginPath(),e.arc(0,0,.5,0,W),e.fill();for(let t=0;t<12;t++)T3(e,String(t||12),Math.sin(t/12*W)*.74,-Math.cos(t/12*W)*.74+.01,.27,`#ffffff`,800)}),new tf({roughness:.35}),.86),e.hands([f6(.38,.13,.1,.03,1.6),y3(`#ff5b6e`,.25)],[f6(.56,.1,.1,.03,1.4),y3(`#3aa8ff`,.25)],[f6(.6,.03,.15,.02),y3(`#ffb02e`,.25)]),e.add(n,G(q(.1,.1,.16,24),0,.13,0)),e.strap(`rubber`,t,n)},patine(e){var t=v3(`#a8713a`,.38);let n=(t.onBeforeCompile=e=>{e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
varying vec3 vLp;`).replace(`#include <begin_vertex>`,`#include <begin_vertex>
vLp=position;`),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
varying vec3 vLp; float hh(vec3 p){ return fract(sin(dot(p,vec3(12.98,78.23,37.7)))*43758.54); } float nn(vec3 p){ vec3 i=floor(p),f=fract(p); f=f*f*(3.-2.*f); return mix(mix(mix(hh(i),hh(i+vec3(1,0,0)),f.x),mix(hh(i+vec3(0,1,0)),hh(i+vec3(1,1,0)),f.x),f.y),mix(mix(hh(i+vec3(0,0,1)),hh(i+vec3(1,0,1)),f.x),mix(hh(i+vec3(0,1,1)),hh(i+vec3(1,1,1)),f.x),f.y),f.z); }`).replace(`#include <metalnessmap_fragment>`,`#include <metalnessmap_fragment>
float vg=nn(vLp*4.)*.5+nn(vLp*11.)*.3+nn(vLp*27.)*.2; vg=smoothstep(.47,.62,vg); diffuseColor.rgb=mix(diffuseColor.rgb*(.7+.5*nn(vLp*8.)),vec3(.09,.42,.34)*(.7+.6*nn(vLp*30.)),vg); metalnessFactor*=1.-vg*.9; roughnessFactor=mix(roughnessFactor,.92,vg);`)},t.customProgramCacheKey=()=>`verdi`,t);e.add(n,fy(a6(1,.38)),...c6(.26),...l6(1.13,.16),o6(.83,1.01,.13,.26)),e.dial(C3(e=>{e6(e,`#e9d9b0`,`#a98549`);let t=7,n=()=>(t=t*16807%0x7fffffff)/0x7fffffff;for(let t=0;t<260;t++){let t=n()*W,r=Math.sqrt(n());e.fillStyle=n()<.4?`rgba(56,120,96,.10)`:`rgba(92,52,18,.10)`,e.beginPath(),e.arc(Math.cos(t)*r,Math.sin(t)*r,n()*.09,0,W),e.fill()}E3(e,60,.92,.96,.01,`#3f2a12`);for(let t=0;t<12;t++){let n=t/12*W;T3(e,t%3?``:String(t||12),Math.sin(n)*.7,-Math.cos(n)*.7,.3,`#3f2a12`,600),t%3&&(e.save(),e.rotate(n),e.fillStyle=`#3f2a12`,e.fillRect(-.03,-.84,.06,.22),e.fillStyle=`#7fae8c`,e.fillRect(-.015,-.82,.03,.18),e.restore())}t6(e,`#3f2a12`,-.34,.85),T3(e,`ANNO MCM`,0,.38,.06,`#5d4220`,500,10)}),new tf({roughness:.75}),.84);let r=v3(`#4a3318`,.5),i=x3(`#8fd6ae`,.3);e.hands([my([f6(.44,.1,.1)]),r],[f6(.68,.08,.1),r],[f6(.74,.016,.2,.01),i]),e.strap(`leather`,y3(`#6b4a2a`,.85),y3(`#cdb489`,.8))},medaillee(e){let t=v3(`#f2c14e`,.16),n=v3(`#c98f27`,.32);e.add(t,fy(a6(1.02,.36)),...c6(.28),...l6(1.13)),e.add(n,o6(.7,1,.13,.22));let r=[`#e23b4e`,`#2f86ff`,`#31c48d`,`#b05cff`];for(let n=0;n<12;n++){let i=n/12*W;e.add(n%3?t:x3(r[n/3],.35),G(q(.085,.085,.05,24),Math.sin(i)*.85,.215,-Math.cos(i)*.85)),n%3==0&&e.add(t,G(new gd(.09,.016,8,28),Math.sin(i)*.85,.235,-Math.cos(i)*.85,Math.PI/2))}let i=new hi,a=new H(d6(.68,.032),r6(new tf({metalness:.9,roughness:.3,map:C3(e=>{e6(e,`#ffe08a`,`#c58a1d`),e.strokeStyle=`#8a5a0c`;for(let t=0;t<24;t++)e.save(),e.rotate(t/24*W),e.lineWidth=.01,e.beginPath(),e.ellipse(0,-.42,.16,.42,0,0,W),e.stroke(),e.restore();e.fillStyle=`#ffdc7d`,e.beginPath(),e.arc(0,0,.3,0,W),e.fill(),e.lineWidth=.02,e.stroke();for(let t=0;t<8;t++)e.save(),e.rotate(t/8*W),e.fillStyle=`#a8700f`,e.beginPath(),e.moveTo(0,-.27),e.lineTo(.05,-.08),e.lineTo(-.05,-.08),e.fill(),e.restore();E3(e,72,.92,.98,.014,`#8a5a0c`)})}),.9,`#fff1c4`));i.add(a,new H(q(.68,.68,.06,64),n)),i.position.y=m6,e.g.add(i),e.anim.push(e=>{i.rotation.y=-e*.35});let o=v3(`#fff3cf`,.15);e.hands([p6(.36,.09),o],[p6(.56,.07),o],null,.045),e.strap(`steel`,t,n)},solaire(e){let t=v3(`#ffcf6b`,.12),n=v3(`#d98a1e`,.28);e.add(t,fy(a6(.98,.34)),...c6(.24),...l6(1.1));let r=[];for(let e=0;e<24;e++){let t=e/24*W,n=e%2==0,i=new wc(.095,n?.34:.24,4,1);i.rotateY(Math.PI/4),i.scale(1,1,.55),i.rotateX(-Math.PI/2),r.push(G(G(py(i),0,0,-(n?.95:.9)),0,.17,0,0,-t,0))}e.add(v3(`#ffdc8a`,.14,{flatShading:!0}),...r),e.add(n,o6(.72,.83,.12,.23)),e.dial(C3(e=>{e6(e,`#ff9d1f`,`#6b1f02`),e.strokeStyle=`rgba(255,220,140,.35)`,e.lineWidth=.006;for(let t=0;t<48;t++)e.save(),e.rotate(t/48*W),e.beginPath(),e.moveTo(0,0),e.bezierCurveTo(.25,-.3,-.25,-.6,0,-1),e.stroke(),e.restore();for(let t=0;t<12;t++)T3(e,n6[t],Math.sin(t/12*W)*.78,-Math.cos(t/12*W)*.78,.19,`#ffeec2`,600,0,t/12*W)}),r6(new tf({metalness:.6,roughness:.35}),1.6,`#fff0c0`),.73);let i=new So;i.setAttribute(`position`,new so([-.015,0,.3,.015,0,.3,0,.34,-.36,.015,0,.3,.015,0,-.36,0,.34,-.36,.015,0,-.36,-.015,0,-.36,0,.34,-.36,-.015,0,-.36,-.015,0,.3,0,.34,-.36],3)),i.setAttribute(`uv`,new so(new Float32Array(24),2)),i.computeVertexNormals(),t.side=2,e.add(t,G(i,0,m6,0));let a=b3(`#ffd873`,1.8);e.hands([f6(.36,.07),a],[f6(.58,.05),a],null),e.strap(`mesh`,t,n)},abyssale(e){let t=v3(`#aeb8c4`,.24),n=new nf({color:_3(`#06224f`),roughness:.12,metalness:.2,clearcoat:1,clearcoatRoughness:.05}),r=x3(`#a8f5ff`,.85);e.add(t,fy(a6(1,.44)),...c6(.28),...l6(1.13,.15),G(K(.18,.26,.5,.05),1.02,0,0)),e.add(v3(`#66717d`,.5),py(G(hy(1.07,60,.12,{hole:.76,depth:.03,bevel:.012,curve:32}),0,.2,0))),e.add(n,fy([[.79,.24],[.8,.29],[1,.27],[1.02,.2]],96)),e.add(r,...[...Array(12)].map((e,t)=>t?G(G(K(t%3?.025:.05,.012,.13,.004),0,.287,-.9),0,0,0,0,-t/12*W):G(gy([[-.09,0],[.09,0],[0,-.14]],.01,.002),0,.282,-.96))),e.dial(C3(e=>{let t=e.createLinearGradient(0,-1,0,1);t.addColorStop(0,`#1c6fe0`),t.addColorStop(.55,`#062a6e`),t.addColorStop(1,`#010510`),e.fillStyle=t,e.fillRect(-1,-1,2,2),E3(e,60,.93,.98,.01,`#cfeaff`),t6(e,`#e8f6ff`,-.36),T3(e,`3000 M`,0,.34,.08,`#ffb648`,600,8),T3(e,`ABYSSALE`,0,.45,.055,`#e8f6ff`,500,12)}),new tf({roughness:.4,metalness:.3}),.8),e.add(r,...[...Array(12)].map((e,t)=>{let n=t/12*W;return t%3?G(q(.05,.05,.03,20),Math.sin(n)*.62,.11,-Math.cos(n)*.62):G(G(K(.075,.03,.2,.01),0,0,-.6),0,.11,0,0,-n,0)})),e.hands([f6(.42,.12,.1,.02,1.2),r],[f6(.64,.09,.1,.02,.8),x3(`#ffb648`,.6)],[f6(.68,.018,.2,.01),r],.03),e.strap(`rubber`,y3(`#0a1c3d`,.65),y3(`#1b4a9c`,.6))},agent(e){let t=v3(`#4a4660`,.28),n=b3(`#a58bff`,1.15);e.add(t,G(gy(_y(.98,4,.72,W/8),.28,.06),0,-.16,0),...c6(.36,.44,.95),u6(-.45,1.02),u6(.45,1.02)),e.add(v3(`#8f86c9`,.2),G(gy(_y(.86,4,.72,W/8),.03,.02),0,.13,0)),e.dial(C3(e=>{e.fillStyle=`#07051a`,e.fillRect(-1,-1,2,2),e.strokeStyle=`rgba(165,139,255,.35)`,e.lineWidth=.008;for(let t=1;t<6;t++)e.beginPath(),e.arc(0,0,t*.17,0,W),e.stroke();e.beginPath(),e.moveTo(-1,0),e.lineTo(1,0),e.moveTo(0,-1),e.lineTo(0,1),e.stroke(),e.strokeStyle=`#cdbfff`,e.lineWidth=.025,e.beginPath(),e.arc(0,0,.8,-2,-.6),e.stroke(),e.beginPath(),e.arc(0,0,.8,.9,2.4),e.stroke(),T3(e,`SCAN`,0,.55,.1,`#cdbfff`,600,20)}),new ss,.72,.187);let r=new hi,i=new ss({color:_3(`#a58bff`).multiplyScalar(1.3),wireframe:!0,transparent:!0,opacity:.55,blending:2,depthWrite:!1}),a=new H(new ld(.34,1),i);a.position.y=.85;let o=new H(q(.44,.06,.7,32,!0),new ss({color:_3(`#7d5cff`),transparent:!0,opacity:.13,blending:2,depthWrite:!1,side:2}));o.position.y=.55;let s=new H(new gd(.46,.008,6,48).rotateX(Math.PI/2),i);s.position.y=.85,r.add(a,o,s),e.g.add(r),e.holo=r;let c=e.part(n,my([G(K(.02,.006,.7,.002),0,0,-.35)]));c.position.y=.2,e.anim.push(e=>{a.rotation.set(e*.5,e*.9,0),s.position.y=.85+Math.sin(e*2)*.25,c.rotation.y=-e*2}),e.strap(`rubber`,y3(`#1d1a2c`,.65),n)},metamorphe(e){let t=v3(`#2b2f2c`,.35),n=x3(`#a6ff3d`,1.1),r=v3(`#59635b`,.5);e.add(t,fy([[0,-.22],[.95,-.22],[1.08,-.1],[1.1,.06],[.98,.16],[.86,.16]],72),...c6(.5,.42,.92,-.04,.5)),e.add(n,...[0,1,2,3].map(e=>{let t=(e+.5)/4*W;return G(q(.07,.07,.06,20),Math.cos(t)*1.07,0,Math.sin(t)*1.07,0,-t,Math.PI/2)}),G(new gd(.985,.014,8,72),0,.165,0,Math.PI/2));let i=new hi,a=new H(my([py(G(hy(.93,18,.09,{hole:.76,depth:.05,bevel:.015,curve:24}),0,.2,0))]),r),o=new H(d6(.74,.18),new ss({map:C3(e=>{e.fillStyle=`#050a03`,e.fillRect(-1,-1,2,2),e.fillStyle=`#a6ff3d`;for(let t=0;t<3;t++)e.save(),e.rotate(t/3*W),e.beginPath(),e.moveTo(0,-.12),e.bezierCurveTo(.34,-.3,.3,-.72,0,-.88),e.bezierCurveTo(-.3,-.72,-.34,-.3,0,-.12),e.fill(),e.fillStyle=`#050a03`,e.beginPath(),e.arc(0,-.56,.11,0,W),e.fill(),e.fillStyle=`#a6ff3d`,e.restore();e.strokeStyle=`#5fae12`,e.lineWidth=.03,e.beginPath(),e.arc(0,0,.95,0,W),e.stroke()},512),color:_3(`#ffffff`).multiplyScalar(1.5)}));i.add(a,o),e.g.add(i),e.anim.push(e=>{let t=e*.35,n=t%1;i.rotation.y=-(Math.floor(t)+Math.min(1,n*4)**3)*W/3}),e.strap(`rubber`,y3(`#1e231f`,.7),n)}};Object.assign(h6,f4({C:_3,metal:v3,plast:y3,lit:x3,glow:b3,canvas:C3,text:T3,ticks:E3,radial:e6,sunray:r6,fluted:s6,crown:l6,disc:d6,crystalMat:i6,Y:m6})),h6.reve=g3({C:_3,metal:v3,plast:y3,lit:x3,glow:b3,canvas:C3,text:T3,ticks:E3,radial:e6,sunray:r6,fluted:s6,crown:l6,pusher:u6,disc:d6,lugs:c6,caseProfile:a6,bezelRing:o6,hand:f6,dauphine:p6,Y:m6});function g6(e,t,n,r){switch(e){case`stud`:return[[K(t,.1,.262,.03,1)],[-.3,0,.3].map(e=>G(new wc(.05,.08,6),e*t,.085,0))];case`ingot`:return[[G(K(t*.94,.15,.2,.05,2),0,0,0)],[G(K(t*.7,.02,.1,.008),0,.078,0),G(K(t*.6,.06,.08,.01),0,-.02,.13)]];case`steel`:return[[G(K(t*.29,.13,.235,.035,2),-t*.35,0,0),G(K(t*.29,.13,.235,.035,2),t*.35,0,0)],[G(K(t*.38,.145,.225,.045,2),0,0,0)]];case`oyster`:return[[-1,1].map(e=>G(K(t*.285,.13,.25,.028,3),e*t*.352,0,0)),[G(K(t*.405,.15,.252,.05,3),0,.004,.128)]];case`weave`:return[[G(K(t*(n%2,1),.1,.268,.02,1),0,0,0)],n>r/2&&n%2?[G(q(.028,.028,.012,10),0,.05,0)]:[]];case`leather`:return[[K(t,.1,.262,.03,1)],[G(K(.022,.012,.13,.004),-t*.42,.052,0),G(K(.022,.012,.13,.004),t*.42,.052,0)]];case`rubber`:return[[K(t,.12,.262,.03,1),G(K(t*.8,.06,.1,.02),0,.06,0)],n%3==1?[G(K(t*.16,.02,.05,.008),0,.095,0)]:[]];default:return[[...[-2,-1,0,1,2].map(e=>G(K(t*.19,.1,.11,.03),e*t*.2,0,e%2?.065:-.065))],[...[-2,-1,0,1,2].map(e=>G(K(t*.19,.1,.11,.03),e*t*.2,0,e%2?-.065:.065))]]}}function _6(e,{strap:t=`loop`,glass:n=!0,hd:r=!1,reve:i=null}={}){let a=new hi,o=new Map,s={g:a,hd:r,bins:o,anim:[],add(e,...t){o.has(e)||o.set(e,[]),o.get(e).push(...t)},part(e,t){let n=new H(t,e);return n.castShadow=!0,a.add(n),n},dial(e,t,n=.82,r=m6){t.map=e,t.isMeshBasicMaterial&&t.color.multiplyScalar(1.3),this.add(t,d6(n,r))},hands(e,t,n,r=0){let i=(e,t)=>{if(!e)return null;let n=s.part(e[1],e[0]);if(n.position.y=t+r,e[2]){let t=new H(e[2],e[3]);n.add(t)}return n},a=i(e,.125),o=i(t,.15),c=i(n,.175);s.add(e[1],G(q(.045,.05,.1,20),0,.14+r,0)),s.anim.push((e,t)=>{let n=t.now||0;a.rotation.y=-(n/43200%1)*W,o.rotation.y=-(n/3600%1)*W,c&&(c.rotation.y=-((t.sec??n)/60%1)*W)})},digits(e,t,n,r){let i=b3(e,2.4),o=new ss({color:_3(e).multiplyScalar(.045)}),c=[[0,-1,1],[.5,-.5,0],[.5,.5,0],[0,1,1],[-.5,.5,0],[-.5,-.5,0],[0,0,1]],l=[63,6,91,79,102,109,125,7,127,111],u=[];for(let e=0;e<3;e++)for(let[r,i,s]of c){let c=new H(s?K(n*.42,.01,n*.1,.004):K(n*.1,.01,n*.42,.004),o);c.position.set((e-1)*n*.95+r*n*.58,.11,t+i*n*.5),a.add(c),u.push(c)}let d=``;s.anim.push(e=>{let t=r(e),n=t.join();n!==d&&(d=n,t.forEach((e,t)=>{for(let n=0;n<7;n++)u[t*7+n].material=l[e]>>n&1?i:o}))})},strap(e,t,n){this.st=[e,t,n]}};h6[e](s,i);let c=i6;if(s.crystal&&(c=i6.clone()).color.set(s.crystal),n&&!s.noGlass&&e!==`metamorphe`&&e!==`solaire`){let e=s.cr||(s.sq?.76:.83);s.add(c,fy([[e,.2],...[...Array(11)].map((t,n)=>{let r=.97*Math.cos(n/10*W/4);return[e*Math.max(0,r),.26-.035*r*r]})],64))}for(let[e,t]of o){let n=new H(my(t),e);n.castShadow=e!==c,n.renderOrder=e===c?5:0,n.receiveShadow=r&&e!==c,a.add(n)}let l=[[],[]],[u,d,f]=s.st,p=s.w||(e===`metamorphe`?1.25:.86);if(!s.noEnd){let e=new H(my([1,-1].map(e=>G(K(s.w?s.w*.97:.8,.17,.3,.06,2),0,-.07,e*(s.w?1.02:.98),e*.3))),d);e.castShadow=!0,a.add(e)}if(t===`loop`){let e=[],t=[],n=e=>{let t=-Math.PI/2+e;return[Math.cos(t)*1.42,-1.3-Math.sin(t)*1.36]},r=.74,i=W-r*2,o=[];for(let e=0;e<=600;e++)o.push(n(r+i*e/600));let s=0,c=[0];for(let e=1;e<o.length;e++)s+=Math.hypot(o[e][0]-o[e-1][0],o[e][1]-o[e-1][1]),c.push(s);let l=Math.round(s/.255),m=0;for(let n=0;n<l;n++){let r=(n+.5)/l*s;for(;c[m+1]<r;)m++;let i=o[m],a=o[m+1],d=(r-c[m])/(c[m+1]-c[m]),f=i[0]+(a[0]-i[0])*d,h=i[1]+(a[1]-i[1])*d,g=Math.atan2(-(a[1]-i[1]),a[0]-i[0]),[_,v]=g6(u,p*(1-.2*Math.sin(n/l*Math.PI)),n,l);for(let t of _)e.push(G(t,0,h,f,g));for(let e of v)t.push(G(e,0,h,f,g))}u!==`steel`&&u!==`mesh`&&u!==`oyster`&&t.push(G(K(p*.95,.1,.34,.05,2),0,-2.72,0)),a.add(new H(my(e),d)),t.length&&a.add(new H(my(t),f)),a.children.slice(-2).forEach(e=>e.castShadow=!0)}else if(t===`short`)for(let e of[0,1])for(let t=0;t<5;t++){let[n,r]=g6(u,p*(1-t*.075),t,5),i=new hi,o=new H(my(n),d);o.castShadow=!0,i.add(o),r.length&&i.add(new H(my(r),f)),a.add(i),l[e].push(i)}let m={now:0};return{id:e,group:a,rows:l,lid:s.lid,holo:s.holo,update(e,t,n,r,i){m.now=t,m.open=n,m.sec=r,m.slow=i;for(let t of s.anim)t(e,m)},dispose(){a.removeFromParent(),a.traverse(e=>{e.isMesh&&(e.geometry.dispose(),e.material!==i6&&(e.material.map?.dispose(),e.material.emissiveMap?.dispose(),e.material.dispose()))})}}}function v6(e,t,n,r){for(let i of[0,1]){let a=i?1:-1,o=a*1.12,s=-.08,c=0,l=.22,u=0;e.rows[i].forEach((e,d)=>{l+=.17+t*a*.1+Math.sin(r*5+d*.9+i*2)*.03,u+=n*.1,e.position.set(c,s,o),e.rotation.set(a*l,u*a,0,`YXZ`),o+=a*Math.cos(l)*.262*Math.cos(u),s-=Math.sin(l)*.262,c+=Math.sin(u)*.262})}}var y6=(e,t,n)=>e+(t-e)*n,Y=(e,t)=>e+Math.random()*(t-e),b6={gear:`#ffb060`,spring:`#dfe8f0`,pin:`#e8eef4`,alarm:`#ff5a3a`,quartz:`#ff6a95`,glass:`#ffc873`,barrel:`#ffb060`,pile:`#5fe3ff`},x6=[`#35e08a`,`#ff8a3c`,`#5aa8ff`,`#e05bff`],S6=[`#ffffff`,`#ffd24a`,`#ff9a2e`,`#ff5a3c`,`#e05bff`],C6=class{constructor(e,t,n,r){this.r=e,this.post=t,this.audio=r;let i=this.scene=new wi;i.environment=n,i.environmentIntensity=.85,i.background=new V(`#04120c`),i.fog=new Ci(`#04120c`,40,120),this.cam=new fp(42,1,.5,220),this.focus=new B,this.trauma=0,this.kick=new z,this.zoom=1;let a=this.sun=new _p(`#fff3e0`,2.1);a.castShadow=!0,a.shadow.mapSize.set(2048,2048);let o=a.shadow.camera;o.left=-24,o.right=24,o.top=24,o.bottom=-24,o.near=1,o.far=70,a.shadow.bias=-6e-4,a.shadow.normalBias=.04,i.add(a,a.target),i.add(new ep(`#bcd2ff`,`#1a120a`,.45)),this.pl=new mp(`#35e08a`,60,17,1.8),i.add(this.pl),this.arena=new s2,i.add(this.arena.group),this.foes=new v2(i),this.parts=new w2(i),this.lines=new T2(i),this.dec=new E2(i),this.nums=new e4(i),this.th=new t4(i),this.rigs=[],this.t=0,this.fev=0,this.punch=0,this.locals=[0],this.net=!1,this.own=!0,this.stopK=0,this.stopR=0,this.showNums=!0,this.shakeK=1;let s=new tf({color:`#a6ff3d`,emissive:`#a6ff3d`,emissiveIntensity:1.3}),c=new tf({color:`#cfd8dd`,metalness:1,roughness:.12}),l=new hi;l.add(new H(new md(1.5,40,28),c));for(let e of[[0,0],[Math.PI/2,0],[0,Math.PI/2]]){let t=new H(new gd(1.5,.06,8,64),s);t.rotation.set(e[0],e[1],0),l.add(t)}let u=new hi;for(let e=0;e<5;e++){let t=new H(new gd(1.05-e*.15,.09,8,40).rotateX(Math.PI/2),e%2?s:c);t.position.y=.2+e*.36,u.add(t)}let d=new H(new md(.42,24,16),s);d.position.y=2.2,u.add(d);let f=new hi;f.add(new H(new ld(.95,1),new tf({color:`#ffcf7a`,emissive:`#ff7a1f`,emissiveIntensity:2.4,flatShading:!0}))),this.forms={ball:l,tesla:u,comet:f};for(let e in this.forms)this.forms[e].visible=!1,this.forms[e].traverse(e=>e.castShadow=!0);let p=new ss({color:new V(`#a58bff`).multiplyScalar(1.2),wireframe:!0,transparent:!0,opacity:.5,blending:2,depthWrite:!1});this.decoy=new hi,this.decoy.add(new H(q(1.1,1.1,.35,24),p),new H(hy(.8,12,.36,{spokes:4}),p)),this.decoy.visible=!1,i.add(this.decoy),this.tmp=new B,this.ray=new sm,this.plane=new Eo(new B(0,1,0),-.6)}rig(e){if(!this.rigs[e]){let t=new hi,n={};this.scene.add(t);for(let e in this.forms){let t=n[e]=this.forms[e].clone();t.visible=!1,this.scene.add(t)}this.rigs[e]={hero:t,forms:n,models:{},lean:[0,0],recoil:0,swapK:0,bigK:0,spin:0,shown:0,sec:0}}return this.rigs[e]}get hero(){return this.rig(this.sim?.local||0).hero}model(e,t=this.sim.local){let n=this.rig(t),r=this.sim.players[t],i=n.models[e];if(e===`reve`){let e=r?.reve?E4(r.reve):``;if(i&&i.key!==e&&(i.dispose(),i=null),!i&&!e)return null}return i||(i=n.models[e]=_6(e,{strap:`short`,glass:!0,reve:r?.reve}),i.key=r?.reve?E4(r.reve):``,i.k=0,i.group.visible=!1,n.hero.add(i.group),i.holo&&i.holo.scale.setScalar(.8)),i}col(e,t=this.sim.local){return(e===`reve`?this.sim.players[t]?.rs?.color:xy[e]?.color)||`#fff`}pcol(e){let t=this.sim.players[e];return t?this.col(t.slots[t.active]?.id||`emeraude`,e):`#fff`}start(e){this.sim=e;for(let e of this.rigs){e.hero.visible=!1;for(let t in e.forms)e.forms[t].visible=!1;for(let t in e.models)e.models[t].group.visible=!1;e.lean=[0,0],e.bigK=e.spin=e.shown=0}for(let t of e.players)for(let e of t.slots)this.model(e.id,t.i);this.fev=0,this.punch=0,this.beams=[],this.focus.set(e.p.x,0,e.p.y),this.arena.now=null,this.arena.set(0),this.stopK=0,this.trauma=0,this.lines.list.length=0,this.dec.tmp.length=0,this.intro=1,this.hurtK=0,this.rewK=0,this.deb=[],this.cine=null,this.cineK=0,this.night=this.oil=this.gold=0}debris(e,t,n,r,i){n=Math.round(n*this.parts.q);for(let a=0;a<n&&this.deb.length<170;a++){let n=Y(0,W),o=r*Y(.3,1);this.deb.push({k:i[a%i.length],x:e,y:Y(.6,1.4),z:t,vx:Math.cos(n)*o,vy:Y(5,9)+r*.25,vz:Math.sin(n)*o,r:Y(0,6),w:Y(-16,16),s:Y(.75,1.3),t:0,l:Y(1.1,2.1)})}}stepDebris(e){for(let t of this.deb){t.t+=e,t.vy-=26*e,t.x+=t.vx*e,t.y+=t.vy*e,t.z+=t.vz*e,t.r+=t.w*e,t.y<.16&&t.vy<0&&(t.y=.16,t.vy*=-.45,t.vx*=.65,t.vz*=.65,t.w*=.5);let n=Math.min(1,(t.l-t.t)*4);n>0&&this.th.mesh(t.k,t.x,t.y,t.z,t.r,t.r*.7,0,t.s*n)}this.deb=this.deb.filter(e=>e.t<e.l)}resize(e,t){this.cam.aspect=e/t;let n=e/t;this.dist=Math.min(50,Math.max(26,17.5/(.768*n))),this.cam.updateProjectionMatrix(),this.scene.fog.near=this.dist+18,this.scene.fog.far=this.dist+95}shake(e){this.trauma=Math.min(1,this.trauma+e*(this.own?1:.35))}screen(e,t,n=.8){let r=this.tmp.set(e,n,t).project(this.cam);return[r.x*.5+.5,r.y*.5+.5]}groundAt(e,t){return this.ray.setFromCamera({x:e,y:t},this.cam),this.ray.ray.intersectPlane(this.plane,this.tmp)}shock(e,t,n){let[r,i]=this.screen(e,t);this.post.shock(r,i,n)}on(e){let t=this.parts,n=this.dec,r=this.audio,i=e.q||0,a=this.own=this.locals.includes(i),o=this.rig(i),s=e.w?this.col(e.w,i):`#fff`;switch(r.duck=a?1:.45,n.dim=a?1:.5,e.t){case`fire`:if(e.act&&(o.recoil=1,o.sec+=7,a&&(this.kick.x-=Math.cos(e.a)*.05,this.kick.y-=Math.sin(e.a)*.05)),e.w===`patine`||e.w===`solaire`||e.w===`agent`){r.play(e.w,e.act?1:.5);break}t.burst(e.x,.9,e.y,e.act?5:3,9,.18,.32,s,0,{a:e.a,s:.9,up:.2}),e.w!==`vibrante`&&r.play(`f_`+(e.w===`reve`?E6[this.sim.players[i]?.reve?.aiguilles]||`emeraude`:e.w),(e.act?1:.45)*(a?1:.5));break;case`star`:t.burst(e.x,1.1,e.y,5,4,.5,.3,`#dfe6ff`,1),r.play(`star`,.6);break;case`alarm`:n.ring(e.x,e.y,2.4,`#f0a8ff`,.3,.3,1.6),r.play(e.big?`alarmbig`:`alarm`,this.sim.slots[this.sim.active].id===`vibrante`?1:.4),e.big&&(this.shake(.12),e.r>14&&(this.shock(e.x,e.y,1.5),this.shake(.3)));break;case`pile`:r.play(`zap`,1.4),this.flash(`#9ff0ff`,.25),this.debris(e.x,e.y,8,11,[`screw`,`bit`]);break;case`streak`:{r.play(`streak`,1+e.i*.2);let i=this.sim.p;for(let t=0;t<=e.i;t++)n.ring(i.x,i.y,7+e.i*2+t*4,S6[Math.min(4,e.i)],.6+t*.18,.18,2.4);this.punch=Math.min(1,this.punch+.35+e.i*.12),t.burst(i.x,.8,i.y,30+e.i*16,12+e.i*3,.9,.42,S6[Math.min(4,e.i)],1,{up:1.4});break}case`down`:n.ring(e.x,e.y,9,`#ff5a3a`,.7,.2,2.6),this.shock(e.x,e.y,1.4),this.shake(.6),t.burst(e.x,1,e.y,46,13,1,.45,`#e8f0f6`,3,{up:1.2,g:22,drag:1}),r.play(`dead`);break;case`wound`:n.ring(e.x,e.y,8,x6[i],.7,.2,2.8),n.halo(e.x,e.y,6,x6[i],.7,2),t.burst(e.x,.5,e.y,60,9,1,.45,x6[i],1,{up:2.4}),this.shock(e.x,e.y,1.2),o.spin+=2,r.play(`evo`);break;case`shield`:n.ring(e.x,e.y,3.4,`#ffd24a`,.4,.3,3),t.burst(e.x,1,e.y,24,13,.5,.42,`#ffe08a`,0),this.shake(.2),r.play(`clink`,1.6);break;case`perfect`:n.ring(e.x,e.y,5,`#8af0ff`,.45,.2,3),n.ring(e.x,e.y,9,`#ffffff`,.7,.08,1.8),t.burst(e.x,1,e.y,34,15,.6,.45,`#8af0ff`,0,{up:.6}),a&&(this.shock(e.x,e.y,1.3),this.punch=Math.min(1,this.punch+.5),this.slowReq=Math.min(this.slowReq??1,.22)),o.spin+=1,r.play(`perfect`);break;case`multi`:{let i=Math.min(1,e.n/24),o=S6[Math.min(4,1+(e.n/9|0))];n.ring(e.x,e.y,5+e.n*.35,o,.55,.14,2.4),t.burst(e.x,1,e.y,20+e.n*2,13+e.n*.5,.8,.5,o,1,{up:1.6}),a&&(this.punch=Math.min(1,this.punch+.25+i*.5),e.n>=10&&this.shock(e.x,e.y,.8+i),e.n>=14&&(this.slowReq=Math.min(this.slowReq??1,.3))),r.play(`multi`,.8+i*.6);break}case`part`:n.ring(e.x,e.y,6,`#ffffff`,.8,.16,2.4),r.play(`bonus`);break;case`gotpart`:{let i=e.id?C4(e.id).color:`#ff3a6a`;n.ring(e.x,e.y,8,i,.7,.2,3),n.ring(e.x,e.y,14,i,1,.1,2),t.burst(e.x,.8,e.y,70,12,1.2,.5,i,1,{up:2}),a&&(this.flash(i,.4),this.shock(e.x,e.y,1.6),this.punch=.8,this.slowReq=.2),this.debris(e.x,e.y,12,11,[`cog`,`screw`]),r.play(`part`);break}case`bolt`:this.lines.add(e.x+Y(-2,2),15,e.y-3,e.x,.3,e.y,.55,`#d9a0ff`,.2,1),n.halo(e.x,e.y,3.4,`#c46bff`,.3,1.8),n.ring(e.x,e.y,2,`#e8ccff`,.25,.3,1.6),t.burst(e.x,.6,e.y,9,11,.35,.4,`#e8ccff`,0,{up:1}),r.play(`zap`,1);break;case`bonus`:r.play(`bonus`),n.ring(e.x,e.y,5,`#ffffff`,.7,.2,2);break;case`gotbonus`:{let i=t2[e.v].color;a&&this.flash(i,e.self?.25:.55),this.shock(e.x,e.y,e.self?1:2),this.shake(e.self?.2:.45),o.spin+=1,t.burst(e.x,1,e.y,60,18,.8,.55,i,1,{up:1}),n.ring(e.x,e.y,e.v===`boum`?34:10,i,.8,.16,3),e.v===`boum`?(n.ring(e.x,e.y,22,i,1.1,.1,2.4),r.play(`gong`),this.hitstop=.1):r.play(`morph`);break}case`small`:this.shock(e.x,e.y,1.2),n.ring(e.x,e.y,6,`#35e08a`,.5,.2,2),r.play(`unmorph`);break;case`evo`:a&&this.flash(`#ffd24a`,.9),o.spin+=3,this.shock(e.x,e.y,2.6),this.shake(.6);for(let t=0;t<4;t++)n.ring(e.x,e.y,6+t*6,`#ffd24a`,.7+t*.25,.14,3);t.burst(e.x,.8,e.y,90,13,1.5,.5,`#ffe08a`,1,{up:2}),this.debris(e.x,e.y,26,14,[`cog`]),r.play(`evo`),a&&(this.cine={t:0,d:.9,x:e.x,y:e.y,z:.62,sl:.2});break;case`hit`:{let n=e.w?s:`#ffd9a8`;e.dot?Math.random()<.18&&t.burst(e.x,.9,e.y,1,6,.25,.25,n,0):(t.burst(e.x,.9,e.y,e.crit?9:4,e.crit?15:10,.28,.3,n,0,e.a===void 0?{up:.7}:{a:e.a,s:1.7,up:.5}),r.play(`hit`,Math.min(1,.35+e.d/90)*(a?1:.5)),e.crit&&a&&(this.punch=Math.min(1,this.punch+.05))),this.showNums&&(e.crit||e.big||(this.numN=(this.numN||0)+1)<9||Math.random()<.12)&&(e.dot?(e.big&&(this.dotAcc=(this.dotAcc||0)+e.d),(e.big?this.dotAcc>60:Math.random()<.12)&&(this.nums.add(e.x+Y(-1,1),1.6,e.y,e.big?this.dotAcc:e.d*3,`#ffe6b0`,.62),this.dotAcc=0)):this.nums.add(e.x,1.7+e.r*.4,e.y,e.d,e.crit?`#ffd23a`:`#ffffff`,e.crit?1.45:.78)),e.crit&&e.d>60&&this.shake(.08);break}case`kill`:{let i=e.boss?90:e.elite?34:10,o=e.frozen?`#a8fff0`:e.rust>2?`#a5532a`:b6[e.type]||`#ffb060`;t.burst(e.x,.9,e.y,i,9+e.r*3,.85,.34*(.7+e.r*.4),o,3,{up:1.1,g:26,drag:1.2}),t.burst(e.x,.9,e.y,i*.7,14+e.r*3,.36,.36,`#ff9d4d`,0,{up:.8}),e.rust>2?t.burst(e.x,.7,e.y,10,3,1.1,2,`#8a4a24`,2):t.burst(e.x,.7,e.y,e.r>1.2?6:2,2.5,.8,1.5,`#4a4038`,2),n.halo(e.x,e.y,2+e.r*2.2,o,.3,.9),this.debris(e.x,e.y,e.boss?80:e.elite?16:e.tiny?1:2+e.r*2,e.boss?20:9,e.frozen?[`shard`]:e.type===`quartz`||e.type===`b9`?[`shard`,`screw`]:[`cog`,`bit`,`screw`]),r.play(e.tiny?`squish`:`kill`,e.boss?1.4:Math.min(1,.5+e.r*.3)),this.shake(e.boss?.9:e.elite?.3:.025),a&&(this.punch=Math.min(1,this.punch+(e.elite?.5:.045)),this.sim.fever>0&&!e.boss&&n.ring(e.x,e.y,2.2+e.r+this.sim.fever*.5,S6[this.sim.fever],.35,.22,.9));break}case`boom`:{let i=e.foe?`#ff4a2a`:e.c||`#ff9d4d`,a=e.r/3,o=(this.boomN=(this.boomN||0)+1)>2;n.ring(e.x,e.y,e.r*1.12,i,.42,.3,o?.9:2.2),o||n.halo(e.x,e.y,e.r*1.6,i,.45,e.w?1.2:2.4),t.burst(e.x,.8,e.y,e.mini?8:22*Math.min(2,a),11*a+6,.42,.5,i,0,{up:.9}),t.burst(e.x,.6,e.y,e.mini?2:9,4*a+1,1,2.2*Math.min(2,a),`#3d302a`,2),o||t.add(e.x,1,e.y,0,0,0,.16,e.r*2.6,i,1,0),e.mini||(this.shake(.16*Math.min(2.4,a)),a>1&&this.shock(e.x,e.y,.6*Math.min(1.6,a))),r.play(`boom`,e.mini?.3:Math.min(1.3,.55+a*.3));break}case`freeze`:t.burst(e.x,.9,e.y,10,5,.5,.35,`#a8ffe6`,1),n.ring(e.x,e.y,e.r*2,`#a8ffe6`,.3,.3,1.2),r.play(`freeze`);break;case`shatter`:t.burst(e.x,1,e.y,30,17,.7,.42,`#c8fff4`,3,{up:1,g:22,drag:1}),t.burst(e.x,1,e.y,14,20,.35,.4,`#ffffff`,0),r.play(`shatter`),this.hitstop=Math.max(this.hitstop||0,.045);break;case`sleep`:t.burst(e.x,1.6,e.y,6,2,.9,.5,`#8fb4ff`,1,{up:1.6});break;case`rust`:t.burst(e.x,.9,e.y,4,2,.8,1.2,`#6a7a3c`,2);break;case`rustnova`:t.burst(e.x,.6,e.y,24,11,1.1,2.4,`#5d7a3e`,2,{up:.3});break;case`shrink`:n.ring(e.x,e.y,2.2,`#ff9dd8`,.35,.3,1.8),t.burst(e.x,.9,e.y,12,7,.6,.45,`#ffb4e2`,1),r.play(`shrink`);break;case`squish`:t.burst(e.x,.4,e.y,8,9,.35,.3,`#ffb4e2`,0);break;case`orb`:n.ring(e.x,e.y,e.r,`#ff9dd8`,.35,.3,1.5),t.burst(e.x,.8,e.y,12,8,.45,.42,`#ffa8dd`,1),r.play(`orb`);break;case`beep`:t.add(e.x,1.8,e.y,0,1,0,.16,1.7,`#ff4a2a`,1,0),r.play(`beep`,.6+(3-e.n)*.1);break;case`stick`:r.play(`stick`);break;case`clink`:r.play(`clink`,.6),t.burst(e.x,.9,e.y,3,9,.2,.25,`#ffd27a`,0);break;case`dart`:n.ring(e.x,e.y,1.6,`#cfe2ff`,.3,.2,1.4),t.burst(e.x,1,e.y,6,10,.25,.3,`#cfe2ff`,0);break;case`line`:this.lines.add(e.x0,e.jag?1.4:.95,e.y0,e.x1,.95,e.y1,e.w,e.c,e.life,e.jag);break;case`zap`:r.play(`zap`);break;case`fizz`:(e.k===`needle`||e.k===`plasma`)&&t.burst(e.x,.9,e.y,2,4,.18,.22,`#d6ffe8`,0);break;case`nova`:n.ring(e.x,e.y,e.r,e.c,.55,.22,2.6,e.inv?e.r*1.3:0),n.halo(e.x,e.y,e.r,e.c,.5,1.2),t.burst(e.x,.6,e.y,40,e.r*2.6,.6,.5,e.c,1,{up:.15}),this.shock(e.x,e.y,1),this.shake(.28);break;case`special`:r.play(`special`),o.spin+=1,a&&(this.hitstop=.05),this.arena.u.uFl.value=.8;break;case`deploy`:n.ring(e.x,e.y,1.6,`#ffd75e`,.4,.3,1.8),t.burst(e.x,.3,e.y,10,7,.4,.35,`#ffd75e`,0),r.play(`stick`,1);break;case`form`:t.burst(e.x,1,e.y,50,16,.6,.6,`#a6ff3d`,1),this.shock(e.x,e.y,1.3),a&&this.flash(`#a6ff3d`,.5),r.play(`morph`);break;case`unform`:t.burst(e.x,1,e.y,26,9,.5,.5,`#a6ff3d`,1),r.play(`unmorph`);break;case`crush`:this.shake(.1),r.play(`crush`);break;case`dash`:for(let n=0;n<12;n++)t.add(e.x+Y(-.6,.6),Y(.4,1.3),e.y+Y(-.6,.6),-Math.cos(e.a)*Y(2,9),0,-Math.sin(e.a)*Y(2,9),.35,.5,this.pcol(i),0,3);o.ghost=.26,r.play(`dash`);break;case`ouch`:a&&(this.hurtK=1,this.hitstop=.07,this.post.u.ab.value=.009),this.shake(.5),t.burst(e.x,1,e.y,20,13,.4,.4,`#ff5a3a`,0),r.play(`ouch`);break;case`over`:this.stopR=0,r.play(`over`),r.stopTick=!0,this.shake(.35),this.shock(e.x,e.y,1.6),n.ring(e.x,e.y,26,`#ffffff`,.7,.08,2.5);break;case`store`:Math.random()<.3&&t.burst(e.x,1,e.y,2,5,.3,.3,`#ff7a3a`,0),r.play(`store`,.5);break;case`release`:r.play(`release`),r.stopTick=!1,this.shake(.7),this.shock(e.x,e.y,2),this.flash(`#ffffff`,.4),this.punch=1,n.ring(e.x,e.y,32,this.pcol(i),.8,.14,3),n.ring(e.x,e.y,20,`#ffffff`,1,.08,2.4);break;case`pop`:n.halo(e.x,e.y,e.r*3,`#ff8a4a`,.28,2.4),t.burst(e.x,1,e.y,12,17,.35,.42,`#ffb070`,0),this.shake(.05),r.play(`pop`);break;case`rewind`:r.play(`rewind`),this.shake(.4);break;case`rewound`:n.ring(e.x,e.y,11,`#8af0ff`,.6,.2,2.6),this.shock(e.x,e.y,2),r.play(`release`);break;case`dead`:t.burst(e.x,1,e.y,80,17,1.4,.5,`#e8f0f6`,3,{up:1.2,g:20,drag:.8}),t.burst(e.x,1,e.y,50,20,.6,.6,this.pcol(i),1),this.shock(e.x,e.y,2.4),this.shake(1);for(let e of this.rigs)e.hero.visible=!1;r.play(`dead`);break;case`take`:r.play(e.k===`xp`?`xp`:e.k===`rubis`?`gem`:`heal`),e.k===`xp`?t.add(e.x,1,e.y,0,2,0,.22,1.1,`#ffd24a`,1,0):t.burst(e.x,1,e.y,14,7,.5,.45,e.k===`heal`?`#4dffa0`:e.k===`rubis`?`#ff3a6a`:`#5aa8ff`,1);break;case`level`:for(let e of this.sim.players){if(e.down||e.out)continue;let r=e.p;n.ring(r.x,r.y,6,`#ffd24a`,.6,.2,2.6),n.ring(r.x,r.y,11,`#ffe9a8`,.9,.08,1.8),t.burst(r.x,.5,r.y,50,7,1,.45,`#ffd24a`,1,{up:2.6}),this.beam(r.x,r.y,`#ffd24a`,.7),this.rig(e.i).spin+=2}this.punch=Math.min(1,this.punch+.6),r.play(`level`);break;case`swap`:r.play(`swap`),o.swapK=1,o.spin+=.5;break;case`spawn`:if(e.boss)break;n.halo(e.x,e.y,1.5+e.r,`#ff5a2a`,.7,.7);break;case`elite`:r.play(`elite`);break;case`boss`:r.play(`boss`),this.cine={t:0,d:1.9,e:this.sim.boss,x:e.x,y:e.y,z:.62,sl:.55};break;case`bossdead`:this.cine={t:0,d:1.5,x:e.x,y:e.y,z:.66,sl:.14},this.hitstop=.28,this.flash(`#ffffff`,.7),this.shock(e.x,e.y,3),this.shake(1);for(let t=0;t<4;t++)n.ring(e.x,e.y,10+t*8,`#ffb060`,.7+t*.25,.12,2.6);r.play(`bossdead`);break;case`rage`:this.shock(e.x,e.y,2),this.shake(.7),r.play(`boss`),n.ring(e.x,e.y,14,`#ff3a1f`,.6,.2,3);break;case`hour`:{r.play(`chime`),this.arena.set(Math.floor((e.h-1)/3)%4),this.arena.u.uFl.value=1.2;let i=this.arena.to.glow;for(let e=0;e<12;e++){let n=e/12*W,r=Math.sin(n)*27,a=-Math.cos(n)*27;t.burst(r,.5,a,12,5,1.6,.55,i,1,{up:5,drag:1.4}),this.beam(r,a,i,.5+e*.05)}for(let e=0;e<3;e++)n.ring(0,0,30,i,.8+e*.3,.06,2);this.punch=.7;for(let e of this.rigs)e.spin+=1;break}case`land`:n.ring(e.x,e.y,1.5,`#ff8a4a`,.25,.3,.7),r.play(`land`,.4);break;case`impact`:this.shake(.4),t.burst(e.x,1,e.y,26,15,.4,.4,`#ffb060`,0),r.play(`crush`);break;case`slam`:this.shake(.4);for(let n=0;n<26;n++){let n=e.a+Y(-e.ha,e.ha),r=Y(2,e.r);t.add(e.x+Math.cos(n)*r,.2,e.y+Math.sin(n)*r,0,Y(4,11),0,.5,.5,`#ff7a3a`,0,2,16)}r.play(`boom`,.9);break;case`charge`:r.play(e.big?`elite`:`charge`,.6);break;case`ring`:r.play(`ring`);break;case`shoot`:r.play(`shoot`,e.big?1:.5);break;case`laser`:r.play(`laser`),this.shake(.2);break;case`aura`:n.ring(e.x,e.y,e.r,`#ffb23d`,.7,.12,1.4);break;case`blink`:n.ring(e.x,e.y,5,`#ff5a9a`,.4,.3,2),t.burst(e.x,1.4,e.y,24,11,.5,.5,`#ff5a9a`,1),r.play(`zap`,1)}}flash(e,t){this.fl=t,this.flc=e}beam(e,t,n,r){this.beams.push({x:e,y:t,c:n,t:0,l:r})}drawHero(e,t,n,r){let i=this.sim,a=this.rig(e.i),o=e.p,s=this.t,c=this.th,l=this.dec,u=i.over>0,d=e.slots[e.active],f=this.pcol(e.i),p=this.locals.includes(e.i),m=i.dead||e.out;a.recoil*=Math.exp(-t*16),a.swapK*=Math.exp(-t*7);let h=Math.atan2(-Math.cos(o.a),-Math.sin(o.a)),g=Math.hypot(o.vx,o.vy),_=1-Math.exp(-t*9);a.lean[0]=y6(a.lean[0],o.vy*.022,_),a.lean[1]=y6(a.lean[1],-o.vx*.022,_),a.bigK=y6(a.bigK,e.bigT>0?e.bigT<1?.75+.25*Math.cos(s*26):1:0,_);let v=a.bigK,y=o.form,b=i.rewT>0,x=u?.5:b?-.9:0;if(x)a.spin=a.shown+=x*t;else{let e=Math.ceil(a.spin-1e-4);a.shown=y6(a.shown,e,1-Math.exp(-t*2.4)),Math.abs(e-a.shown)<.003&&(a.spin=a.shown=0)}let S=Math.min(1,i.hourT/40),C=e.down?13392:((S+a.shown)%1+1)%1*43200;e.down||(a.sec+=t*(b?-400:u?260:62+i.fever*45+(e.turboT>0?200:0)));let w=i.hour*3600+Math.floor(i.hourT)*60+s%1;a.hero.visible=!m&&!(o.inv>0&&!u&&i.rewT<=0&&Math.sin(s*45)>.55&&o.flash>=0&&i.time>1.2&&!e.down&&!(o.perf>0));let T=0,E=e.slots.length-1;for(let t in a.models)e.slots.some(e=>e.id===t)||(a.models[t].group.visible=!1);e.slots.forEach((n,r)=>{let i=this.model(n.id,e.i);if(!i)return;let l=r===e.active;i.group.visible=!(l&&y),i.k=y6(i.k,+!!l,1-Math.exp(-t*12));let d=i.group,p=s*1.1+T/Math.max(1,E)*W;l||T++;let m=i.k,g=2.05*(1-m),_=e.down?.3:y6(1.35+Math.sin(s*3+r)*.12,.95+Math.sin(s*2.6)*.07,m),b=-Math.cos(o.a)*a.recoil*.28*m,x=-Math.sin(o.a)*a.recoil*.28*m;d.position.set(o.x+Math.cos(p)*g+b,_,o.y+Math.sin(p)*g+x),d.position.y+=v*1.5*m;let S=a.recoil*.09*m;if(d.scale.setScalar(y6(.36,1.06,m)*(1+a.swapK*.25*m+S)*(1+v*1.5*m)*(n.lvl>5?1.1:1)),n.lvl>5&&i.group.visible)for(let e=0;e<(l?3:1);e++){let t=s*3.2+e*W/3,n=(l?1.7:.75)*(1+v*1.5);c.glow(d.position.x+Math.cos(t)*n,d.position.y+Math.sin(t*1.7)*.4,d.position.z+Math.sin(t)*n,l?.8:.5,`#ffd24a`,1)}d.rotation.set(0,0,0),e.down?d.rotateOnWorldAxis(w6,.35*m):(d.rotateOnWorldAxis(w6,a.lean[0]+.12*m),d.rotateOnWorldAxis(T6,a.lean[1])),d.rotateY(l?h:-p),i.update(e.down?0:s,C,n.open>0?Math.min(1,n.open*5):0,a.sec,w);let D=Math.cos(o.a),O=Math.sin(o.a),k=(o.vx*D+o.vy*O)*.06,A=(-o.vx*O+o.vy*D)*.055;if(i.bf=y6(i.bf||0,k,1-Math.exp(-t*8)),i.bs=y6(i.bs||0,A,1-Math.exp(-t*8)),v6(i,i.bf,i.bs,s),l&&d.visible&&a.hero.visible&&!e.down&&n.id!==`metamorphe`){d.updateMatrixWorld();for(let[e,t,n]of[[C/3600,.68,.09],[C/43200,.44,.13]]){let r=e%1*W,i=this.tmp.set(Math.sin(r)*t,.3,-Math.cos(r)*t).applyMatrix4(d.matrixWorld),a=i.x,o=i.y,s=i.z;i.set(0,.3,0).applyMatrix4(d.matrixWorld),this.lines.add(i.x,i.y,i.z,a,o,s,n*(1+v*1.5),t>.5?f:`#ffffff`,u?.16:.09)}}});for(let e in a.forms){let r=a.forms[e];if(r.visible=!!y&&y.k===e&&!m,r.visible&&(r.position.set(o.x,e===`ball`?1.5:e===`comet`?1.1:.1,o.y),e===`ball`?(r.rotateOnWorldAxis(w6,o.vy*n/1.5),r.rotateOnWorldAxis(T6,-o.vx*n/1.5)):r.rotation.y+=t*5,e===`comet`))for(let e=0;e<3;e++)this.parts.add(o.x+Y(-.6,.6),Y(.5,1.6),o.y+Y(-.6,.6),Y(-1,1),Y(0,3),Y(-1,1),.6,Y(.8,1.7),e?`#ff7a1f`:`#ffd27a`,1,1)}if(m)return;let D=i.fever,O=S6[D];if(g>3&&Math.random()<t*(40+D*25)&&this.parts.add(o.x+Y(-.4,.4),.5,o.y+Y(-.4,.4),-o.vx*.1,.3+D*.6,-o.vy*.1,.45+D*.1,.3+D*.07,D&&Math.random()<.5?O:f,1,1),a.ghost>0&&(a.ghost-=t,this.dec.halo(o.x,o.y,1.8,f,.3,1.1),this.parts.add(o.x,.95,o.y,0,0,0,.28,2.6,f,1,0)),o.perf>0&&Math.random()<t*40){let e=Y(0,W);this.parts.add(o.x+Math.cos(e)*1.3,.3,o.y+Math.sin(e)*1.3,0,Y(3,6),0,.5,.35,`#8af0ff`,0,1)}if(e.turboT>0){for(let e=0;e<2;e++)if(Math.random()<t*45){let e=Y(0,W);this.parts.add(o.x+Math.cos(e)*1.4,Y(.3,1.2),o.y+Math.sin(e)*1.4,-Math.sin(e)*9,Y(1,5),Math.cos(e)*9,.4,.5,`#ffb648`,0,2)}}this.after.push(()=>{if(v>.05&&l.put(1,o.x,o.y,3.4*v,`#35e08a`,1.3,.16),d.lvl>5&&l.put(1,o.x,o.y,2.15+v*2+Math.sin(s*4)*.06,`#ffd24a`,.75,.07),e.down){l.put(1,o.x,o.y,3.2,`#ff5a3a`,.7+.3*Math.sin(s*6),.05),l.put(2,o.x,o.y,3.1,x6[e.i],.9,1,Math.PI*Math.min(1,e.rev),0,0);return}l.put(1,o.x,o.y,1.65,i.np>1?x6[e.i]:f,i.np>1?1:.5,i.np>1?.12:.08);let t=d.scd>0?1-d.scd/(d.smax||1):1;if(p&&l.put(2,o.x,o.y,1.75,f,t>=1?0:.22,1,Math.PI*t,0,0),D>0&&l.put(1,o.x,o.y,2+.25*Math.sin(s*(5+D*2)),O,.25+D*.13,.07),e.reve?.bracelet===`or`&&!(e.shT>0)&&l.put(1,o.x,o.y,1.9,`#ffd24a`,.55,.05),o.perf>0&&l.put(1,o.x,o.y,1.95,`#8af0ff`,.9,.1),e.reve?.couronne===`ciel`)for(let e of[0,1]){let t=i.time*2.4+e*Math.PI;c.mesh(`star`,o.x+Math.cos(t)*2.6,1.1,o.y+Math.sin(t)*2.6,s*3,s*2,0,.32),c.glow(o.x+Math.cos(t)*2.6,1.1,o.y+Math.sin(t)*2.6,1.8,`#9fb2ff`,0,.8)}})}update(e,t){let n=this.sim;if(!n)return;this.numN=0,this.boomN=Math.max(0,(this.boomN||0)-e*14);let r=n.p,i=this.t+=e,a=this.th,o=this.dec,s=n.over>0;this.own=!0,o.dim=1;let c=n.slots[n.active],l=this.pcol(n.local);this.after=[],a.begin();for(let r of n.players)this.drawHero(r,e,t);let u=this.rig(n.local).bigK;this.pl.position.set(r.x,3.2,r.y),this.pl.color.set(l),this.pl.intensity=n.dead?0:20+(this.fl||0)*120;let d=this.arena.u;d.uP.value.set(r.x,r.y,+!n.dead,0),d.uPC.value.set(l).multiplyScalar(.55),d.uH.value=(n.hour-1)%12+1,d.uM.value=Math.min(1,n.hourT/40),this.arena.update(e,i,s);let f=1-Math.exp(-e*2.2);this.night=y6(this.night,+(n.cx===`nuit`),f),this.oil=y6(this.oil,+(n.cx===`huile`),f),this.gold=y6(this.gold,+(n.cx===`or`),f),this.arena.mood(this.night,this.oil),this.sun.intensity=(2.1-this.night*1.95)*(1-this.oil*.45),this.scene.environmentIntensity=.85-this.night*.66,this.sun.color.setRGB(1,.92-this.gold*.2,.78-this.gold*.5),this.pl.intensity*=1+this.night*.7,this.gold>.3&&Math.random()<e*40&&this.parts.add(this.focus.x+Y(-18,18),Y(5,12),this.focus.z+Y(-14,14),Y(-1,1),-3,Y(-1,1),2.4,.3,`#ffd24a`,1,0),this.stepDebris(t),this.scene.background.copy(this.arena.fog),this.scene.fog.color.copy(this.arena.fog),this.foes.update(n,i),o.begin();for(let e of this.after)e();if(n.np>1){let e=n.players.filter(e=>e.link&&!e.down&&!e.out);for(let t=0;t<e.length;t++)for(let n=t+1;n<e.length;n++){let r=e[t].p,o=e[n].p;if(Math.hypot(r.x-o.x,r.y-o.y)>4.6)continue;this.lines.add(r.x,.9,r.y,o.x,.9,o.y,.3,`#ffe9a8`,.012);let s=i*1.4%1;a.glow(r.x+(o.x-r.x)*s,.95,r.y+(o.y-r.y)*s,1.2,x6[e[t].i],1),a.glow(o.x+(r.x-o.x)*s,.95,o.y+(r.y-o.y)*s,1.2,x6[e[n].i],1)}}for(let t of this.beams){t.t+=e;let n=1-t.t/t.l;n>0&&(this.lines.add(t.x,0,t.y,t.x,26,t.y,1.5*n,t.c,.012),o.put(4,t.x,t.y,3.4,t.c,1.6*n))}this.beams=this.beams.filter(e=>e.t<e.l);for(let e of n.haz){let t=Math.min(1,e.t/e.warn);e.k===`blast`?o.put(0,e.x,e.y,e.r,`#ff3a1f`,1.1,t):e.k===`sector`?o.put(2,e.x,e.y,e.r,`#ff3a1f`,1.2,t,e.ha,1,e.a):e.k===`beam`&&(o.put(3,e.x,e.y,1,`#ff3a1f`,1,e.t<e.warn?.35+.5*t:.8,e.len,e.w*2),e.t>=e.warn&&this.lines.add(e.x,1.1,e.y,e.x+Math.cos(e.a)*e.len,1.1,e.y+Math.sin(e.a)*e.len,e.w*.5,e.hand?`#ff7a2a`:`#ff3f86`,.012),o.a.a0.setW(o.i-1,e.a))}for(let e of n.enemies)e.dead||(e.type===`pile`?o.put(1,e.x,e.y,1.5+Math.sin(i*5+e.id)*.12,`#5fe3ff`,.8,.14):e.spawnT>0?o.put(0,e.x,e.y,e.r*1.3,`#ff5a2a`,.65,1-e.spawnT/e.sp0):(e.type===`alarm`&&e.st===1&&o.put(0,e.x,e.y,3.4,`#ff3a1f`,1,1-e.t/.72),e.type===`pin`&&e.st===1&&(o.put(3,e.x,e.y,1,`#ff3a1f`,.9,.9*(1-e.t/.6),10.5,.9),o.a.a0.setW(o.i-1,e.a)),e.type===`b3`&&e.st===1&&(o.put(3,e.x,e.y,1,`#ff3a1f`,1,.9,45,4.6),o.a.a0.setW(o.i-1,e.a)),e.sleep>0&&o.put(1,e.x,e.y,e.r*1.7,`#7fb4ff`,.6,.2),e.elite&&o.put(1,e.x,e.y,e.r*1.6,`#ffc24a`,.7,.14),c.id===`detective`&&c.open>0&&e.sleep>0&&o.put(6,e.x,e.y,e.r*1.9,`#ff4040`,1),e.wet>0&&!e.boss&&o.put(4,e.x,e.y,e.r*1.8,`#2f7bff`,.6)));let p=!1;for(let e of n.zones){let t=Math.min(1,e.life*2,e.t*4);if(e.k===`ring`){if(!(e.delay>0)){let t=1-(e.r/e.rmax)**2*.75,n=e.r+Math.sin(i*90)*.1;o.put(1,e.x,e.y,n,`#e05bff`,(e.big?1.5:1.2)*t,Math.min(.5,(e.big?1:.7)/e.r)),o.put(1,e.x,e.y,Math.max(.1,n-1.1),`#6a5bff`,.6*t,Math.min(.5,.35/e.r));for(let t=0;t<(e.big?4:2);t++){let t=Y(0,W);this.parts.add(e.x+Math.cos(t)*e.r,.7,e.y+Math.sin(t)*e.r,Math.cos(t)*9,Y(0,3),Math.sin(t)*9,.3,.45,`#f0a8ff`,0,2)}}}else if(e.k===`star`){let t=Math.min(1,e.t*6,e.life*4),n=1.15+Math.sin(i*2.4+e.id)*.12;a.mesh(`star`,e.x,n,e.y,i*.9+e.id,i*1.6+e.id,0,.5*t*(1+.12*Math.sin(i*9+e.id))),a.glow(e.x,n,e.y,2.1*t,`#9fb2ff`,0,.8)}else if(e.k===`aig`){let t=e.n;for(let n=0;n<t;n++){let r=e.a+n/t*W,i=Math.cos(r),o=Math.sin(r),s=e.len;this.lines.add(e.x+i*1.2,1,e.y+o*1.2,e.x+i*s,1,e.y+o*s,.5,`#ffc83a`,.02),this.lines.add(e.x+i*1.2,1.02,e.y+o*1.2,e.x+i*s,1.02,e.y+o*s,.18,`#fff6d8`,.02),this.lines.add(e.x+i*s*.45,.95,e.y+o*s*.45,e.x+i*s*.99,.95,e.y+o*s*.99,.34,`#e88a12`,.13),a.mesh(`needle`,e.x+i*(s-.4),1,e.y+o*(s-.4),0,Math.atan2(-i,-o),0,1.7),Math.random()<.7&&this.parts.add(e.x+i*s,1,e.y+o*s,o*5,Y(0,2),-i*5,.4,.4,`#ffe08a`,0,2)}o.put(1,e.x,e.y,e.len,`#ffc83a`,.3,.03)}else if(e.k===`storm`){if(o.put(1,e.x,e.y,e.r,`#c46bff`,.7*t,.04),o.put(4,e.x,e.y,e.r*.8,`#5a1f9a`,.6*t),Math.random()<.6){let t=Y(0,W),n=Y(2,e.r);this.parts.add(e.x+Math.cos(t)*n,Y(3,8),e.y+Math.sin(t)*n,-Math.sin(t)*9,-2,Math.cos(t)*9,.6,1.7,`#4a2a78`,2,0)}}else if(e.k===`trait`)o.put(4,e.x,e.y,e.r*1.25,`#9fb2ff`,.75*t),Math.random()<.12&&this.parts.add(e.x+Y(-.6,.6),.2,e.y+Y(-.6,.6),0,Y(1,3),0,.6,.28,`#e6ecff`,1,0);else if(e.k===`fall`){let t=e.t+e.life,n=e.life*34,r=e.x-e.life*12;n<26&&(a.glow(r,1+n,e.y,2.4,`#dfe6ff`,1),this.lines.add(r,1+n,e.y,r-2.6,1+n+7.4,e.y,.26,`#b9c8ff`,.03),Math.random()<.6&&this.parts.add(r,1+n,e.y,Y(-1,1),3,Y(-1,1),.5,.35,`#dfe6ff`,1,1)),o.put(1,e.x,e.y,2.9*Math.min(1,e.t/t+.2),`#b9c8ff`,.6,.08)}else if(e.k===`well`){if(o.put(5,e.x,e.y,e.r,`#3d8bff`,.95*t),Math.random()<.7){let t=Y(0,W);this.parts.add(e.x+Math.cos(t)*e.r,.5,e.y+Math.sin(t)*e.r,-Math.cos(t)*9-Math.sin(t)*6,0,-Math.sin(t)*9+Math.cos(t)*6,.7,.45,`#7ab8ff`,0,0)}}else e.k===`turret`?(a.mesh(`turret`,e.x,Math.min(0,-1+e.t*5),e.y,0,Math.atan2(-Math.cos(e.a),-Math.sin(e.a)),0,1),o.put(1,e.x,e.y,1.2,`#ffd75e`,.5*t,.15)):e.k===`fire`?(o.put(4,e.x,e.y,e.r*1.2,`#ff6a1f`,.8*t),Math.random()<.22&&this.parts.add(e.x+Y(-1,1),.2,e.y+Y(-1,1),0,Y(2,4),0,.5,.9,`#ff7a1f`,1,0)):e.k===`decoy`?(p=!0,this.decoy.position.set(e.x,1.1+Math.sin(i*4)*.12,e.y),this.decoy.rotation.y=i*2,this.decoy.scale.setScalar(t*(Math.random()<.04?1.15:1)),o.put(6,e.x,e.y,2.2,`#a58bff`,.9*t),o.put(1,e.x,e.y,7*(.5+.5*(i*.7%1)),`#a58bff`,.35,.05)):e.k===`sun`&&o.put(4,e.x,e.y,9,`#ffcf6b`,.9*t)}for(let e of n.players)for(let[t,n,r,o]of e.links||[]){this.lines.add(t,1.15,n,r,1.15,o,.75,`#4f6bff`,.01),this.lines.add(t,1.15,n,r,1.15,o,.26,`#e6ecff`,.01);let e=((i*1.6+t)%1+1)%1;a.glow(t+(r-t)*e,1.15,n+(o-n)*e,1.1,`#cfd9ff`,1)}this.decoy.visible=p;for(let e of n.shots){let n=Math.atan2(e.vy,e.vx),r=Math.atan2(-Math.cos(n),-Math.sin(n));switch(e.k){case`star`:a.mesh(`star`,e.x,1,e.y,i*11,i*9,0,.42),a.glow(e.x,1,e.y,1.9,`#9fb2ff`,0,.9),Math.random()<.5&&this.parts.add(e.x,1,e.y,Y(-1,1),Y(0,1),Y(-1,1),.4,.26,`#dfe6ff`,1,1);break;case`trait`:{let t=this.col(`reve`,e.q);a.mesh(`needle`,e.x,.95,e.y,0,r,0,.9),a.glow(e.x,.95,e.y,1.4,t,0,.7),this.lines.add(e.x-Math.cos(n)*1.5,.95,e.y-Math.sin(n)*1.5,e.x,.95,e.y,.12,t,.03);break}case`seek`:a.mesh(`star`,e.x,1,e.y,i*12,i*8,0,.36),a.glow(e.x,1,e.y,1.9,`#8fa8ff`,0,1),this.lines.add(e.x-Math.cos(n)*.7,1,e.y-Math.sin(n)*.7,e.x,1,e.y,.2,`#b9c8ff`,.12),Math.random()<.6&&this.parts.add(e.x,1,e.y,Y(-1,1),Y(0,1),Y(-1,1),.45,.28,`#dfe6ff`,1,1);break;case`slash`:{let t=Math.min(1,e.life*5),r=e.x-Math.cos(n)*e.r*.7,i=e.y-Math.sin(n)*e.r*.7,a,s;for(let o=-4;o<=4;o++){let c=n+o*.24,l=r+Math.cos(c)*e.r,u=i+Math.sin(c)*e.r;if(a!==void 0){let e=.75*(1-Math.abs(o-.5)/5.5)*t;this.lines.add(a,.95,s,l,.95,u,e,`#ff6a2a`,.05),this.lines.add(a,.97,s,l,.97,u,e*.4,`#ffe9b0`,.02)}a=l,s=u}if(o.put(4,e.x,e.y,e.r*1.3,`#ff5a1a`,.7*t),Math.random()<.7){let t=n+Y(-1,1);this.parts.add(r+Math.cos(t)*e.r,.9,i+Math.sin(t)*e.r,e.vx*.2,Y(1,4),e.vy*.2,.5,.6,`#ff8a2a`,1,1)}break}case`harpon`:a.mesh(`needle`,e.x,.95,e.y,0,r,0,1.9),a.glow(e.x,.95,e.y,2.2,`#2fd0ff`,0,.8),this.lines.add(e.x-Math.cos(n)*2.6,.95,e.y-Math.sin(n)*2.6,e.x,.95,e.y,.24,`#2fd0ff`,.08),Math.random()<.6&&this.parts.add(e.x,.95,e.y,Y(-1,1),Y(0,2),Y(-1,1),.5,.35,`#a8f0ff`,1,1);break;case`needle`:a.mesh(`needle`,e.x,.95,e.y,0,r,0),a.glow(e.x,.95,e.y,1.5,`#35e08a`,0,.6);break;case`disc`:a.mesh(`disc`,e.x,.9,e.y,0,i*22,0,e.r*1.15),a.glow(e.x,.9,e.y,e.r*4,`#ffb648`,0,.35);break;case`limpet`:a.mesh(`limpet`,e.x,.95,e.y,0,i*14,1.2),a.glow(e.x,.95,e.y,1.9,`#ff5a3c`,0,.8);break;case`mini`:a.glow(e.x,.9,e.y,1.1,`#ff7a3c`,1);break;case`orb`:a.glow(e.x,.95,e.y,2.3,`#ff7fcb`,1),Math.random()<.6&&this.parts.add(e.x,.95,e.y,Y(-1,1),Y(0,2),Y(-1,1),.45,.4,`#ffb0de`,1,1);break;case`plasma`:a.glow(e.x,.95,e.y,1.9,`#a6ff3d`,1),Math.random()<.5&&this.parts.add(e.x,.95,e.y,Y(-1,1),Y(-1,1),Y(-1,1),.3,.35,`#a6ff3d`,1,1);break;case`puff`:t>0&&Math.random()<.55*this.parts.q&&this.parts.add(e.x,.8,e.y,e.vx*.25,Y(0,1.2),e.vy*.25,.6,1.4+e.t*3,Math.random()<.35?`#8a4a24`:`#2f8a6c`,2,1.5);break;case`medal`:a.mesh(`medal`,e.x,.95,e.y,i*18,r,0),a.glow(e.x,.95,e.y,1.7,`#ffd75e`,0,.5);break;case`coin`:a.mesh(`coin`,e.x,.95,e.y,1.57,r,0),a.glow(e.x,.95,e.y,.9,`#ffd75e`,0,.7);break;case`shard`:a.mesh(`shard`,e.x,.95,e.y,i*20,i*13,0),a.glow(e.x,.95,e.y,1.3,`#a8fff0`,0,.6);break;case`bubble`:a.mesh(`bubble`,e.x,e.r*.9+.1,e.y,0,i,0,e.r*(1+Math.sin(i*9+e.id)*.05)*Math.min(1,e.t*8,e.life*5)),o.put(4,e.x,e.y,e.r*2,`#3d8bff`,.7);break;case`wave`:if(o.put(2,e.x-Math.cos(e.a)*e.r*.6,e.y-Math.sin(e.a)*e.r*.6,e.r*1.45,`#5fe3ff`,1.7*Math.min(1,e.life*4),0,.85,1,e.a),Math.random()<.7){let t=Y(-e.r,e.r);this.parts.add(e.x-Math.sin(e.a)*t,Y(.3,1.4),e.y+Math.cos(e.a)*t,e.vx*.4,0,e.vy*.4,.3,.4,`#8af0ff`,0,1)}}}for(let e of n.ebul)a.glow(e.x,.95,e.y,e.mine?1.7:1.75,e.mine?`#5fe3ff`:`#ff3a2a`,1,1.15);for(let t of n.picks){let n=.45+Math.sin(i*4+t.x)*.1;if(t.k===`xp`)a.mesh(`xp`,t.x,n,t.y,.5,i*3+t.x,0,t.v>3?1.6:1.1),t.v>2&&a.glow(t.x,n,t.y,1.1,`#ffc23a`,0,.45);else if(t.k===`part`){let n=eb[Math.floor(i*2.2+t.x)%5],r=1.4+Math.sin(i*3)*.18,s=1.5*Math.min(1,t.t*3);if(a.mesh(`disc`,t.x,r,t.y,1.1,i*2.6,0,s*.75),a.mesh(`star`,t.x,r,t.y,0,-i*3,0,s*.5),a.glow(t.x,r,t.y,5.5,n,0,.8),o.put(1,t.x,t.y,2.4+Math.sin(i*5)*.2,n,1.3,.12),o.put(4,t.x,t.y,4.4,n,.9),this.lines.add(t.x,0,t.y,t.x,16,t.y,.7,n,.02),Math.random()<e*34){let e=Y(0,W);this.parts.add(t.x+Math.cos(e)*1.5,.2,t.y+Math.sin(e)*1.5,-Math.sin(e)*3,Y(3,8),Math.cos(e)*3,1,.38,n,1,0)}}else if(t.k===`bonus`){let n=t2[t.v].color,r=1.5+Math.sin(i*3)*.2;if(a.mesh(`b_`+t.v,t.x,r,t.y,.25,i*2.4,0,1.25*Math.min(1,t.t*3)),a.glow(t.x,r,t.y,5,n,0,.7),o.put(1,t.x,t.y,2.6+Math.sin(i*5)*.2,n,1.2,.12),o.put(4,t.x,t.y,4,n,.8),this.lines.add(t.x,0,t.y,t.x,13,t.y,.5,n,.02),Math.random()<e*26){let e=Y(0,W);this.parts.add(t.x+Math.cos(e)*1.6,.2,t.y+Math.sin(e)*1.6,0,Y(3,7),0,.9,.35,n,1,0)}}else a.mesh(t.k,t.x,n+.2,t.y,0,i*2.5,0,1.15),a.glow(t.x,n+.2,t.y,2.6,t.k===`rubis`?`#ff1f55`:t.k===`heal`?`#3dff94`:`#5aa8ff`,0,.6)}a.end(),o.end(e,i),this.parts.update(s?e*.6:e),this.lines.update(e),this.nums.update(e),this.intro=Math.max(0,this.intro-e*.8);let m=this.intro**3,h=Math.cos(r.a)*1.3+r.vx*.09,g=Math.sin(r.a)*1.3+r.vy*.09,_=1-Math.exp(-e*6),v=r.x+h,y=r.y+g,b=0;if(this.locals.length>1){let e=this.locals.map(e=>n.players[e]).filter(e=>!e.out).map(e=>e.p),t=e.map(e=>e.x),r=e.map(e=>e.y),i=Math.min(...t),a=Math.max(...t),o=Math.min(...r),s=Math.max(...r);v=(i+a)/2,y=(o+s)/2,b=Math.max((a-i)/Math.min(1.7,this.cam.aspect),(s-o)*1.15)}n.boss&&!n.boss.dead&&(v=y6(v,n.boss.x,.16),y=y6(y,n.boss.y,.16)),this.focus.x+=(v-this.focus.x)*_,this.focus.z+=(y-this.focus.z)*_;let x=this.cine,S=1;if(x&&(x.t+=e,x.e&&!x.e.dead&&(x.x=x.e.x,x.y=x.e.y),x.t>x.d&&(this.cine=null)),this.cineK=y6(this.cineK,+!!this.cine,1-Math.exp(-e*(this.cine?7:4))),x){let t=1-Math.exp(-e*7);this.focus.x+=(x.x-this.focus.x)*t,this.focus.z+=(x.y-this.focus.z)*t,this.cz=x.z}S=1-(1-(this.cz||1))*this.cineK,this.zoom=y6(this.zoom,(s?.9:n.boss?1.12:1)*(1+u*.12)*(1+Math.max(0,Math.min(1.1,(b-13)/17))),1-Math.exp(-e*3)),this.punch*=Math.exp(-e*5.5),this.kick.multiplyScalar(Math.exp(-e*14)),this.focus.x+=this.kick.x*this.shakeK,this.focus.z+=this.kick.y*this.shakeK;let C=this.dist*this.zoom*S*(1+m*1.6)*(1-this.punch*.055*this.shakeK);this.trauma=Math.max(0,this.trauma-e*1.7);let w=this.trauma**2*1.1*this.shakeK,T=e=>Math.sin(i*37+e*91)*.6+Math.sin(i*61+e*37)*.4;this.cam.position.set(this.focus.x+T(1)*w+Math.sin(m*2)*20,C*.845+T(2)*w,this.focus.z+C*.53+T(3)*w),this.cam.lookAt(this.focus.x+T(4)*w*.6,.4,this.focus.z+T(5)*w*.6),this.cam.rotateZ(T(6)*w*.02),this.cam.updateMatrixWorld(),this.sun.target.position.set(this.focus.x,0,this.focus.z-2),this.sun.position.set(this.focus.x+10,26,this.focus.z-14);let E=this.post.u;this.stopK=y6(this.stopK,+!!s,1-Math.exp(-e*(s?14:7))),this.stopR=s?Math.min(2.6,this.stopR+e*2.6):this.stopR;let[D,O]=this.screen(r.x,r.y);E.stop.value=this.stopK,E.stopC.value.set(D,O,this.stopR),E.tint.value.set(l),this.rewK=y6(this.rewK,+(n.rewT>0),1-Math.exp(-e*10)),E.rew.value=this.rewK,this.hurtK=Math.max(0,this.hurtK-e*2.2);let k=r.hp<r.max*.3&&!n.dead?.3+.18*Math.sin(i*6):0;E.hurt.value=Math.max(this.hurtK,k),E.ab.value=y6(E.ab.value,s?.003:0,1-Math.exp(-e*6)),this.fl=Math.max(0,(this.fl||0)-e*2.4),E.expo.value=1+this.fl*1.4,this.fev=y6(this.fev,n.dead?0:n.fever,1-Math.exp(-e*2.5)),E.fev.value=this.fev/4,E.fevC.value.set(S6[Math.max(1,n.fever)]),E.beat.value=Math.max(this.punch,.25+.25*Math.sin(i*(4+n.fever*1.5)))}render(){this.post.render(this.scene,this.cam)}},w6=new B(1,0,0),T6=new B(0,0,1),E6={atelier:`emeraude`,ciel:`etoilee`,feu:`retrograde`,mer:`abyssale`,foudre:`metamorphe`,or:`medaillee`},eb=[`#8fa8ff`,`#ff6a2a`,`#2fd0ff`,`#c46bff`,`#ffc83a`],tb=class{constructor(e,t,n){this.post=t,this.r=e;let r=this.scene=new wi;r.environment=n,r.background=new V(`#06080b`),this.cam=new fp(32,1,.05,80);let i=this.key=new _p(`#fff`,1.6);i.position.set(3,7,4),r.add(i),this.bu={c:{value:new V(`#0fa862`)},t:{value:0},o:{value:new z(0,0)}};let a=this.bg=new H(new fd(2,2),new Ed({depthTest:!1,depthWrite:!1,uniforms:this.bu,vertexShader:`varying vec2 v; void main(){ v=position.xy; gl_Position=vec4(position.xy,.999,1.); }`,fragmentShader:`varying vec2 v; uniform vec3 c; uniform float t; uniform vec2 o; void main(){ vec2 p=(v-o); float r=length(p); vec3 q=mix(c*.20,vec3(.006,.008,.011),smoothstep(0.,1.35,r)); float a=atan(p.y,p.x); q*=.85+.25*sin(a*60.+sin(a*7.+t*.1)*3.)*smoothstep(.1,.9,r); gl_FragColor=vec4(q,1.); }`}));a.frustumCulled=!1,a.renderOrder=-10,r.add(a);let o=new tf({color:`#2a2f36`,metalness:1,roughness:.42,envMapIntensity:.5});this.gears=[];for(let[e,t,n,i,a,s]of[[4.6,40,-5.6,-1.4,-6.5,.05],[3.1,28,1.2,3.4,-7.4,-.075],[5.6,48,6.6,-2.4,-8.5,-.045],[2,18,-1.7,-4.4,-6,.12]]){let c=new H(hy(e,t,.35,{spokes:6,depth:.1,bevel:.05}).rotateX(Math.PI/2),o);c.position.set(n,i,a),r.add(c),this.gears.push([c,s])}this.hd=!matchMedia(`(pointer:coarse)`).matches,this.stage=new hi,r.add(this.stage),this.cache={},this.tilt=0,this.near=1,this.pop=0,this.rot=0,this.drag=0,this.t=0,this.in=0,this.parts=new w2(r,300),this.off=null,this.dive=0}get(e,t=this.cfg){return e===`reve`&&this.cache.reve&&this.cache.reve.key!==E4(t)&&(this.cache.reve.dispose(),delete this.cache.reve),this.cache[e]||=(()=>{let n=_6(e,{strap:`loop`,hd:this.hd,reve:t});return e===`reve`&&(n.key=E4(t)),n.group.visible=!1,n.group.position.y=.55,this.stage.add(n.group),n})()}compose(e){if(this.cfg=e,this.id===`reve`){let e=this.get(`reve`);e.group.visible=!0,this.bu.c.value.set(xy.reve.color).multiplyScalar(.55)}}clic(e){this.pop=.55;for(let t=0;t<60;t++){let n=Y(0,W),r=Y(1,5);this.parts.add(0,.3,0,Math.cos(n)*r,Y(-1,1)*r,Math.sin(n)*r,Y(.5,1.4),Y(.04,.15),t%3?e:`#ffffff`,t%2,1.6,1.5)}this.drag+=2.4}show(e){if(this.id===e)return;this.id&&(this.cache[this.id].group.visible=!1),this.id=e;let t=this.get(e);t.group.visible=!0,this.in=1,this.dir=1,this.bu.c.value.set(xy[e].color).multiplyScalar(.55)}unbox(){this.pop=1,this.in=1,this.rot=0,this.near=1;for(let e=0;e<160;e++){let t=Y(0,W),n=Y(1,7),r=Y(-1,1);this.parts.add(0,.2,0,Math.cos(t)*n,r*n,Math.sin(t)*n,Y(.8,2.4),Y(.05,.2),e%3?xy[this.id].color:`#ffe9a8`,e%2,1.4,1.5)}}resize(e,t){this.cam.aspect=e/t,this.cam.updateProjectionMatrix(),this.land=e>t}thumb(e,t){let n=this.get(e),r=this.id;for(let t in this.cache)this.cache[t].group.visible=t===e;this.stage.rotation.set(0,0,0),this.stage.position.set(0,0,0),this.gears.forEach(e=>e[0].visible=!1),this.bu.c.value.set(xy[e].color).multiplyScalar(.4),this.bu.o.value.set(0,0),n.update(3.2,36576,e===`detective`?.7:0),n.group.rotation.set(0,-.32,0),this.cam.aspect=1,this.cam.clearViewOffset(),this.cam.position.set(.5,5.4,2.7),this.cam.lookAt(.02,.35,.12),this.cam.updateProjectionMatrix(),this.post.render(this.scene,this.cam),this.gears.forEach(e=>e[0].visible=!0);for(let e in this.cache)this.cache[e].group.visible=e===r;n.group.rotation.set(0,0,0)}update(e,t){let n=this.t+=e;this.bu.t.value=n;for(let[t,n]of this.gears)t.rotation.z+=n*e;this.in*=Math.exp(-e*5);let r=this.cache[this.id],i=new Date,a=i.getHours()*3600+i.getMinutes()*60+i.getSeconds()+i.getMilliseconds()/1e3;if(!r)return;this.wh=Math.max(0,(this.wh||0)-e*.9),r.update(n,(a+(1-Math.cos(Math.min(1,this.wh)*Math.PI))*43200)%86400),this.rot+=this.drag*e,this.drag*=Math.exp(-e*2.5);let o=this.stage;this.pop*=Math.exp(-e*2.6),t!==`vitrine`&&(this.tilt*=Math.exp(-e*4),this.near+=(1-this.near)*(1-Math.exp(-e*4))),o.rotation.set(.95+this.tilt+Math.sin(n*.5)*.05,-.42+Math.sin(n*.37)*.22+this.rot+this.in*2.6,0,`XYZ`);let s=1-this.in*.35+Math.sin(this.pop*9)*this.pop*.12;o.scale.setScalar(s),Math.random()<e*14&&this.parts.add((Math.random()-.5)*8,-3+Math.random()*4,(Math.random()-.5)*4,0,.3,0,5,.06,xy[this.id].color,1,0),this.parts.update(e);let c=this.land,l=c?.2:0,u=c?0:t===`title`?.155:.2,d=c?8.2:t===`title`?15.5:14.5;this.off||=[l,u],this.off[0]+=(l-this.off[0])*(1-Math.exp(-e*5)),this.off[1]+=(u-this.off[1])*(1-Math.exp(-e*5)),this.dz=this.dz===void 0?d:this.dz+(d*this.near-this.dz)*(1-Math.exp(-e*5));let f=this.dive**3,p=1e3,m=1e3/this.cam.aspect,h=1-f;this.cam.setViewOffset(p,m,-this.off[0]*p*h,this.off[1]*m*h,p,m),this.bu.o.value.set(this.off[0]*2*h,this.off[1]*2*h),this.cam.position.set(0,.25*(1-f)+.55*f,this.dz*(1-f)+1.05*f),this.cam.lookAt(0,.15+.2*f,0);let g=this.post.u;g.stop.value=0,g.rew.value=0,g.hurt.value=0,g.ab.value=.001+f*.05,g.expo.value=1.05+f*2+this.pop**4*3.5,g.ab.value+=this.pop**3*.02}render(){this.post.render(this.scene,this.cam)}},nb=class{constructor(){this.vol=.8,this.last={},this.on=!1,this.vib=!0}init(){if(this.ctx){this.ctx.state!==`running`&&this.ctx.resume();return}let e=window.AudioContext||window.webkitAudioContext;if(!e)return;let t=this.ctx=new e({latencyHint:`interactive`});this.out=t.createGain(),this.out.gain.value=this.vol;let n=t.createDynamicsCompressor();n.threshold.value=-16,n.ratio.value=7,n.attack.value=.002,n.release.value=.14,this.out.connect(n),n.connect(t.destination);let r=t.sampleRate,i=(this.nb=t.createBuffer(1,r,r)).getChannelData(0);for(let e=0;e<r;e++)i[e]=Math.random()*2-1;let a=t.createBuffer(2,r*1.1,r);for(let e=0;e<2;e++){let t=a.getChannelData(e);for(let e=0;e<t.length;e++)t[e]=(Math.random()*2-1)*(1-e/t.length)**4.5}this.rv=t.createConvolver(),this.rv.buffer=a;let o=t.createGain();o.gain.value=.22,this.rv.connect(o),o.connect(this.out)}set volume(e){this.vol=e,this.out&&(this.out.gain.value=e)}env(e,t,n=.002,r=0,i=0){let a=this.ctx,o=a.createGain(),s=a.currentTime+r;if(o.gain.setValueAtTime(1e-4,s),o.gain.linearRampToValueAtTime(e*(this.duck??1),s+n),o.gain.exponentialRampToValueAtTime(1e-4,s+n+t),o.connect(this.out),i){let e=a.createGain();e.gain.value=i,o.connect(e),e.connect(this.rv)}return o}tone(e,t,n,r,i,a={}){let o=this.ctx,s=o.currentTime+(a.t||0),c=o.createOscillator();c.type=e,c.frequency.setValueAtTime(t,s),n!==t&&c.frequency.exponentialRampToValueAtTime(Math.max(20,n),s+r),c.connect(this.env(i,r,a.a,a.t,a.wet)),c.start(s),c.stop(s+r+(a.a||.002)+.05)}noise(e,t,n,r,i,a={}){let o=this.ctx,s=o.currentTime+(a.t||0),c=o.createBufferSource();c.buffer=this.nb,c.loop=!0;let l=o.createBiquadFilter();l.type=n,l.Q.value=a.q||.8,l.frequency.setValueAtTime(r,s),l.frequency.exponentialRampToValueAtTime(Math.max(30,i),s+e),c.connect(l),l.connect(this.env(t,e,a.a,a.t,a.wet)),c.start(s,Math.random()*.8),c.stop(s+e+(a.a||.002)+.05)}metal(e,t,n,r={}){let i=[1,2.76,5.4,8.93];for(let a=0;a<(r.n||3);a++)this.tone(`sine`,e*i[a],e*i[a],t/(1+a*.7),n/(1+a*1.1),r);this.noise(.02,n*.5,`highpass`,5e3,7e3,r)}play(e,t=1){if(!this.ctx||this.ctx.state!==`running`||this.vol<=0)return;let n=performance.now(),r=rb[e]??45;if(n-(this.last[e]||0)<r)return;this.last[e]=n;let i=ab[e];i&&i(this,t,.94+Math.random()*.12);let a=ib[e];a&&this.vib&&navigator.vibrate&&navigator.vibrate(a)}tick(e){this.ctx&&!this.stopTick&&this.ctx.state===`running`&&(this.tk=!this.tk,this.noise(.018,e?.16:.07,`bandpass`,this.tk?3400:2500,this.tk?3e3:2200,{q:5,wet:.5}),this.tone(`sine`,this.tk?1900:1450,900,.03,e?.07:.025),e&&this.tone(`sine`,70,45,.14,.35))}},rb={count:24,multi:180,part:200,perfect:120,hit:38,kill:42,xp:34,solaire:95,agent:95,patine:80,boom:55,freeze:60,clink:45,f_emeraude:70,store:40,pop:36,zap:100,shoot:70,land:120,beep:55,squish:50,stick:60,f_medaillee:90,star:70,alarm:200,alarmbig:200,f_etoilee:80},ib={perfect:[14,20,30],multi:18,part:[30,40,90],stamp:25,fit:14,ouch:60,over:[30,40,90],release:120,bossdead:[80,60,200],dash:12,special:25,level:20,dead:250,rewind:[40,30,40,30,40],crush:15,alarmbig:[18,40,18],evo:[40,40,160],gong:200,streak:25},ab={perfect:e=>{e.noise(.35,.3,`bandpass`,5200,500,{q:1.2,wet:.7}),e.metal(2900,.8,.12,{wet:1,n:3}),e.tone(`sine`,880,110,.3,.3)},multi:(e,t)=>{e.tone(`sine`,140*t,38,.4,.5),e.noise(.3,.3,`bandpass`,700,4200,{wet:.5});for(let n=0;n<6;n++)e.metal(1300+n*260*t,.12,.05,{t:n*.028,n:2,wet:.4})},part:e=>{for(let t=0;t<12;t++)e.noise(.016,.22,`bandpass`,1700+t*260,1500+t*240,{q:5,t:t*.03});e.metal(980,1.4,.2,{t:.36,wet:1,n:4}),e.noise(.5,.16,`highpass`,3500,9e3,{t:.34,wet:.7}),e.tone(`sine`,150,50,.5,.4,{t:.36})},rdy:e=>{e.metal(1750,.16,.05,{n:2,wet:.5})},count:(e,t)=>{e.noise(.012,.16,`bandpass`,2400+t*1200,2100+t*1e3,{q:5}),e.tone(`sine`,900+t*700,700+t*500,.025,.05)},stamp:e=>{e.tone(`sine`,150,45,.2,.55),e.metal(520,.7,.16,{wet:.7}),e.noise(.08,.3,`lowpass`,2600,300)},fit:e=>{e.noise(.014,.35,`bandpass`,2600,2200,{q:4}),e.metal(1350,.35,.12,{t:.03,wet:.5}),e.tone(`sine`,210,90,.09,.3,{t:.02})},f_etoilee:(e,t,n)=>{e.tone(`sine`,2100*n,3100*n,.12,.06*t,{wet:.6}),e.noise(.09,.07*t,`highpass`,7e3,9500,{wet:.5})},star:(e,t,n)=>e.metal(3300*n,.22,.03*t,{n:2,wet:.8}),alarm:(e,t)=>{for(let n=0;n<2;n++)e.tone(`square`,2050,2050,.05,.035*t,{t:n*.09});e.tone(`sine`,95,80,.14,.12*t)},alarmbig:(e,t)=>{for(let n=0;n<4;n++)e.tone(`square`,2050,2050,.05,.05*t,{t:n*.08});for(let n=0;n<6;n++)e.tone(`sine`,88,70,.04,.3*t,{t:n*.05})},streak:(e,t)=>{e.metal(900*t,.5,.12,{wet:.7}),e.noise(.25,.12,`bandpass`,1200,5200,{wet:.5})},bonus:e=>{e.metal(1500,.7,.09,{wet:.9}),e.noise(.5,.07,`highpass`,4e3,9e3,{a:.2,wet:.7})},gong:e=>{e.metal(98,3,.34,{wet:1,n:5}),e.tone(`sine`,72,40,1.4,.6),e.noise(.7,.3,`lowpass`,3e3,90,{wet:.7})},evo:e=>{for(let t=0;t<9;t++)e.noise(.016,.26,`bandpass`,1900+t*260,1700+t*240,{q:5,t:t*.04});e.noise(.5,.25,`bandpass`,500,6500,{a:.3,wet:.7}),e.metal(620,1.6,.2,{t:.4,wet:1,n:4}),e.tone(`sine`,110,36,.8,.5,{t:.4})},unbox:e=>{e.noise(.2,.2,`lowpass`,900,300,{a:.05}),ab.evo(e)},mark:e=>{e.tone(`sine`,160,70,.09,.4),e.metal(1250,.5,.11,{t:.05,wet:.6})},tap:(e,t,n)=>{e.metal(1500*n,.05,.1,{n:2}),e.noise(.012,.2,`bandpass`,2600,2e3,{q:3})},wind:(e,t,n)=>{for(let t=0;t<5;t++)e.noise(.016,.24,`bandpass`,2200+t*260,1900+t*200,{q:5,t:t*.045})},f_emeraude:(e,t,n)=>{e.noise(.03,.16*t,`bandpass`,5200*n,3e3,{q:2.5}),e.tone(`triangle`,1250*n,560,.05,.1*t)},f_tourbillon:(e,t,n)=>{e.noise(.16,.16*t,`bandpass`,900,3400,{q:3}),e.metal(760*n,.16,.07*t)},f_detonante:(e,t,n)=>{e.tone(`square`,190*n,70,.09,.13*t),e.noise(.07,.2*t,`lowpass`,1800,400)},f_detective:(e,t,n)=>{e.noise(.012,.25*t,`bandpass`,2800,2300,{q:5}),e.noise(.1,.24*t,`highpass`,6500*n,1800,{t:.02}),e.tone(`sine`,2300*n,480,.09,.12*t,{t:.02})},f_retrograde:(e,t,n)=>{e.noise(.24,.24*t,`bandpass`,420,1700,{q:1.4,a:.03}),e.tone(`sine`,170*n,330,.2,.18*t,{a:.02})},f_jouvence:(e,t,n)=>{e.tone(`sine`,640*n,1280*n,.09,.14*t),e.tone(`sine`,1650*n,2200,.06,.05*t,{t:.04})},f_medaillee:(e,t,n)=>e.metal(1950*n,.12,.085*t,{n:3}),f_abyssale:(e,t,n)=>{e.tone(`sine`,130*n,420*n,.17,.26*t),e.tone(`sine`,300,760,.07,.08*t,{t:.09})},f_metamorphe:(e,t,n)=>{e.tone(`sawtooth`,640*n,150,.12,.09*t),e.tone(`square`,1100*n,280,.07,.05*t)},patine:(e,t,n)=>e.noise(.12,.12*t,`bandpass`,1300*n,800,{q:.7,a:.02}),solaire:(e,t,n)=>{e.tone(`sawtooth`,220*n,215,.12,.045*t,{a:.02}),e.tone(`sine`,880*n,870,.12,.04*t,{a:.02})},agent:(e,t,n)=>e.tone(`triangle`,1450*n,1900,.09,.05*t,{a:.01}),hit:(e,t,n)=>{e.metal(620*n+t*180,.07,.1*t,{n:2}),e.noise(.028,.18*t,`bandpass`,2300*n,1300,{q:1.2})},kill:(e,t,n)=>{e.noise(.13,.24*t,`bandpass`,1500*n,350),e.metal(410*n,.24,.1*t,{wet:.4});for(let r=0;r<3;r++)e.metal(1500+Math.random()*1600,.05,.035*t,{t:.06+r*.05*n,n:2})},squish:(e,t,n)=>{e.tone(`sine`,1300*n,280,.08,.17),e.metal(2500*n,.06,.06,{n:2})},boom:(e,t,n)=>{e.tone(`sine`,120*n,32,.42*Math.min(1.2,.5+t*.6),.62*t),e.noise(.36*(.5+t*.5),.46*t,`lowpass`,2700,130,{wet:.4}),e.noise(.04,.3*t,`highpass`,3e3,1500)},freeze:(e,t,n)=>{e.metal(2650*n,.3,.05,{wet:.8}),e.metal(3350*n,.24,.035,{t:.03,wet:.8})},shatter:(e,t,n)=>{e.noise(.22,.32,`highpass`,4200,8e3,{wet:.5});for(let t=0;t<7;t++)e.metal(2300+Math.random()*3400,.12,.05,{t:t*.025,n:2,wet:.5})},shrink:(e,t,n)=>e.tone(`sine`,420*n,1900*n,.16,.14),orb:(e,t,n)=>{e.tone(`sine`,900*n,1500,.08,.1),e.noise(.09,.08,`highpass`,5e3,7500)},beep:(e,t,n)=>e.tone(`square`,1450+t*900,1450+t*900,.035,.055),stick:(e,t,n)=>{e.tone(`sine`,330*n,120,.06,.24),e.metal(1200*n,.05,.06,{n:2})},clink:(e,t,n)=>e.metal(1700*n+Math.random()*500,.12,.07*t,{wet:.3}),zap:(e,t,n)=>{e.noise(.09,.17*t,`bandpass`,3800*n,1100,{q:2}),e.tone(`sawtooth`,1700*n,110,.09,.07*t)},special:(e,t,n)=>{e.tone(`sine`,90,42,.5,.5),e.noise(.5,.28,`bandpass`,400,4200,{a:.05,wet:.6}),e.metal(530,.6,.12,{wet:.8})},morph:e=>{e.tone(`sawtooth`,80,720,.4,.17),e.tone(`square`,160,1440,.4,.07),e.noise(.45,.26,`bandpass`,500,5e3,{wet:.6}),e.tone(`sine`,60,38,.6,.5,{t:.32})},unmorph:e=>e.tone(`sawtooth`,620,75,.35,.13),crush:(e,t,n)=>{e.tone(`sine`,105*n,40,.17,.42),e.metal(310*n,.14,.13)},dash:(e,t,n)=>e.noise(.2,.24,`bandpass`,900*n,3700,{q:.9,a:.015}),ouch:(e,t,n)=>{e.tone(`sine`,150,48,.28,.55),e.metal(270*n,.4,.2,{wet:.5}),e.noise(.14,.32,`lowpass`,2300,300)},over:e=>{e.tone(`sine`,880,46,.7,.42),e.noise(.75,.32,`lowpass`,7500,90,{wet:.7}),e.metal(200,1.5,.17,{t:.08,wet:1,n:4}),e.noise(.02,.5,`bandpass`,2300,1900,{q:4})},store:(e,t,n)=>{e.tone(`sine`,330*n,200,.045,.17)},release:e=>{e.noise(.32,.4,`highpass`,300,6e3,{a:.1}),e.tone(`sine`,165,28,.95,.75,{t:.09}),e.noise(.75,.5,`lowpass`,4200,90,{t:.09,wet:.7})},pop:(e,t,n)=>{e.tone(`sine`,260*n,60,.12,.3),e.noise(.09,.24,`bandpass`,1900*n,500)},rewind:e=>{for(let t=0;t<26;t++)e.noise(.02,.24,`bandpass`,1700+t%2*900+t*40,1500,{q:5,t:t*.052});e.tone(`sawtooth`,110,640,1.35,.06,{a:.3}),e.noise(1.35,.14,`bandpass`,700,3800,{a:.6})},dead:e=>{e.tone(`sine`,130,26,1.5,.7),e.metal(190,1.9,.24,{wet:1,n:4}),e.noise(.9,.4,`lowpass`,2800,70,{wet:.8});for(let t=0;t<8;t++)e.metal(900+Math.random()*2300,.18,.06,{t:.1+t*.1,n:2})},xp:(e,t,n)=>{e.xs=performance.now()-(e.xt||0)<400?Math.min(26,(e.xs||0)+1):0,e.xt=performance.now(),e.metal(1350+e.xs*75,.045,.045,{n:2})},gem:e=>{e.metal(1850,.32,.1,{wet:.7}),e.metal(2480,.32,.07,{t:.06,wet:.7})},heal:e=>{e.tone(`sine`,420,840,.22,.17,{wet:.4}),e.tone(`sine`,630,1260,.22,.08,{t:.08})},level:e=>{for(let t=0;t<6;t++)e.noise(.016,.28,`bandpass`,2300+t*230,2e3+t*200,{q:5,t:t*.032});e.metal(1080,.6,.15,{t:.2,wet:.8})},card:e=>{ab.wind(e,1,1),e.metal(840,.36,.13,{t:.2,wet:.6})},swap:(e,t,n)=>{e.noise(.014,.28,`bandpass`,2900,2400,{q:5}),e.noise(.014,.28,`bandpass`,2e3,1700,{q:5,t:.05})},boss:e=>{e.tone(`sawtooth`,58,41,1.4,.32,{a:.1}),e.metal(124,2.2,.3,{wet:1,n:4}),e.noise(1.1,.2,`lowpass`,500,80,{a:.2})},bossdead:e=>{ab.boom(e,1.4,1),e.metal(164,2.4,.26,{t:.1,wet:1,n:4});for(let t=0;t<12;t++)e.metal(600+Math.random()*2600,.2,.06,{t:.15+t*.07,n:2})},chime:e=>{e.metal(392,1.5,.15,{wet:.9,n:4}),e.metal(392,1.5,.1,{t:.42,wet:.9,n:4})},elite:e=>{e.metal(230,.7,.2,{wet:.8,n:4}),e.tone(`sawtooth`,95,140,.35,.1)},charge:(e,t,n)=>e.noise(.17,.2*t,`bandpass`,700,2700,{q:2}),ring:e=>{for(let t=0;t<9;t++)e.metal(2150+t%2*320,.05,.075,{t:t*.07,n:2})},shoot:(e,t,n)=>e.tone(`triangle`,560*n,190,.11,.15*t),laser:e=>{e.tone(`sawtooth`,125,96,.8,.17),e.noise(.7,.22,`bandpass`,2300,800,{q:1.5})},land:(e,t,n)=>e.tone(`sine`,190*n,70,.07,.2*t)},ob=class{constructor(e){this.keys={},this.edge={},this.mouse=null,this.stick=null,this.aimS=null,this.touch=!1,this.swap=-1,this.autoAim=!1,this.pad=!1,this.enabled=!1,this.el=e,this.padPrev={},addEventListener(`keydown`,e=>{e.repeat||(this.keys[e.code]=1,this.edge[e.code]=1,this.enabled&&[`Enter`,`Backspace`,`Space`,`ArrowUp`,`ArrowDown`,`ArrowLeft`,`ArrowRight`,`Tab`].includes(e.code)&&e.preventDefault(),this.onKey?.(e.code,e))}),addEventListener(`keyup`,e=>{this.keys[e.code]=0}),addEventListener(`blur`,()=>{this.keys={},this.stick=this.aimS=null,this.onBlur?.()}),e.addEventListener(`pointermove`,e=>{e.pointerType===`mouse`?(this.mouse=[e.clientX,e.clientY],this.pad=!1):this.move(e)}),e.addEventListener(`pointerdown`,t=>{if(t.pointerType===`mouse`)this.mouse=[t.clientX,t.clientY],t.button===2&&(this.edge.special=1),t.button===0&&(this.mdown=!0);else{this.setTouch(),t.preventDefault();try{e.setPointerCapture(t.pointerId)}catch{}let n=t.clientX<innerWidth*.55,r={id:t.pointerId,x0:t.clientX,y0:t.clientY,x:t.clientX,y:t.clientY};n&&!this.stick?this.stick=r:this.aimS||=r}});let t=e=>{this.mdown=!1,this.stick?.id===e.pointerId&&(this.stick=null),this.aimS?.id===e.pointerId&&(this.aimS=null)};e.addEventListener(`pointerup`,t),e.addEventListener(`pointercancel`,t),addEventListener(`contextmenu`,e=>e.preventDefault()),e.addEventListener(`wheel`,e=>{this.enabled&&performance.now()-(this.wt||0)>130&&(this.wt=performance.now(),this.wheel=Math.sign(e.deltaY))},{passive:!0})}setTouch(){this.touch||(this.touch=!0,document.body.classList.add(`touch`))}move(e){for(let t of[this.stick,this.aimS])if(t&&t.id===e.pointerId){t.x=e.clientX,t.y=e.clientY;let n=Math.hypot(t.x-t.x0,t.y-t.y0);n>58&&(t.x0+=(t.x-t.x0)*(1-58/n),t.y0+=(t.y-t.y0)*(1-58/n))}}press(e){this.edge[e]=1}read(e,t){let n=this.keys,r=this.edge,i=(n.KeyD||n.ArrowRight?1:0)-(n.KeyA||n.ArrowLeft?1:0),a=(n.KeyS||n.ArrowDown?1:0)-(n.KeyW||n.ArrowUp?1:0),o=null,s=t.slots.length;if(this.stick){let e=(this.stick.x-this.stick.x0)/46,t=(this.stick.y-this.stick.y0)/46;Math.hypot(e,t)>.18&&(i=e,a=t)}if(this.aimS){let e=this.aimS.x-this.aimS.x0,t=this.aimS.y-this.aimS.y0;Math.hypot(e,t)>14&&(o=Math.atan2(t,e))}else if(!this.touch&&this.mouse&&!this.autoAim&&!this.pad){let n=e.groundAt(this.mouse[0]/innerWidth*2-1,1-this.mouse[1]/innerHeight*2);n&&(o=Math.atan2(n.z-t.p.y,n.x-t.p.x))}let c=-1;for(let e=0;e<4;e++)(r[`Digit`+(e+1)]||r[`swap`+e])&&(c=e);this.wheel&&s>1&&(c=(t.active+this.wheel+s)%s),this.wheel=0,r.Tab&&s>1&&(c=(t.active+1)%s);let l={mx:i,my:a,aim:o,fire:!0,dash:!!(r.Space||r.dash),special:!!(r.KeyE||r.special),over:!!(r.KeyR||r.KeyF||r.ShiftLeft||r.over),swap:c};return this.pads().slice(0,1).forEach(e=>this.padIn(e,l,t.me)),this.edge={},l}pads(){return[...navigator.getGamepads?.()||[]].filter(e=>e&&e.connected&&e.axes.length>=2)}padIn(e,t,n){let r=this.padPrev[e.index]||={},i=e=>Math.abs(e)<.2?0:e,a=n.slots.length,o=i(e.axes[0]),s=i(e.axes[1]),c=t=>e.buttons[t]?.pressed,l=e=>{let t=c(e)&&!r[e];return r[e]=c(e),t};(o||s)&&(t.mx=o,t.my=s,this.pad=!0);let u=i(e.axes[2]||0),d=i(e.axes[3]||0);this.pad&&(t.aim=u||d?Math.atan2(d,u):null),(l(0)||l(7))&&(t.dash=!0),(l(2)||l(6))&&(t.special=!0),l(3)&&(t.over=!0),l(5)&&a>1&&(t.swap=(n.active+1)%a),l(4)&&a>1&&(t.swap=(n.active+a-1)%a),l(9)&&this.onKey?.(`Escape`)}padMenu(){for(let e of this.pads()){let t=this.padPrev[e.index]||={},n=t=>e.buttons[t]?.pressed,r=e.axes[0],i=e.axes[1],a={l:n(14)||r<-.6,r:n(15)||r>.6,u:n(12)||i<-.6,d:n(13)||i>.6,ok:n(0),no:n(1),st:n(9)},o=null;for(let e in a)a[e]&&!t[`m`+e]&&(o=e),t[`m`+e]=a[e];for(let e=0;e<10;e++)t[e]=n(e);if(o)return o}return null}readTwo(e){let t=this.keys,n=this.edge,r=this.pads(),i=(e,t)=>{let r=-1;return e.forEach((e,i)=>{n[e]&&i<t.slots.length&&(r=i)}),r},[a,o]=e.players,s={mx:+!!t.KeyD-!!t.KeyA,my:+!!t.KeyS-!!t.KeyW,aim:null,fire:!0,dash:!!(n.Space||n.dash),special:!!(n.KeyE||n.special),over:!!(n.KeyR||n.KeyF||n.ShiftLeft||n.over),swap:i([`Digit1`,`Digit2`,`Digit3`,`Digit4`],a)};if(s.swap<0)for(let e=0;e<4;e++)n[`swap`+e]&&(s.swap=e);let c={mx:+!!t.ArrowRight-!!t.ArrowLeft,my:+!!t.ArrowDown-!!t.ArrowUp,aim:null,fire:!0,dash:!!(n.Enter||n.NumpadEnter||n.Numpad0),special:!!(n.ShiftRight||n.Numpad1),over:!!(n.ControlRight||n.Numpad2||n.Backspace),swap:i([`Digit7`,`Digit8`,`Digit9`,`Digit0`],o)};return this.pad=!1,r.length>1?(this.padIn(r[0],s,a),this.padIn(r[1],c,o)):r[0]&&this.padIn(r[0],c,o),this.pad=!1,this.wheel=0,this.edge={},[s,c]}},sb=Math.PI*2,cb=[`ball`,`tesla`,`comet`];function lb(e,t,n,r){if(t.id===`reve`)return a3(e,t,n,r);let i=e.p,a=t.lvl,o=t.id,s=t=>t.perm&&t.orbit&&t.q===e.me.i;t.n++;let c=i.x+Math.cos(n)*.9,l=i.y+Math.sin(n)*.9,u=(e,t,r)=>{for(let i=0;i<e;i++)r(n+(i-(e-1)/2)*t,i)};switch(e.emit(`fire`,{w:o,x:c,y:l,a:n,act:r}),o){case`emeraude`:return u(a>=6?5:a>=4?3:a>=2?2:1,.13,t=>e.shot(`needle`,c,l,t+e.r(-.03,.03),34,{dmg:11+2*(a-1),life:.62,r:.35,pierce:+(a>=3),w:o})),a>=5?.2:.27;case`tourbillon`:if(a>=6){let t=e.shots.filter(s).length;if(t<4)for(let n=t;n<4;n++)e.shot(`disc`,i.x,i.y,0,0,{dmg:34,life:9,r:1.05,bounce:5,w:o,perm:1,orbit:{a:(e.shots.find(s)?.orbit.a||0)+n/4*sb,d:.5,t:9}})}return u(a>=5?3:a>=3?2:1,.35,t=>e.shot(`disc`,c,l,t,21,{dmg:(15+2*a)*(a>=4?1.4:1),life:1.5,r:a>=4?.85:.6,bounce:3+(a>=2?2:0)+(a>=5?3:0),w:o})),.72;case`detonante`:return u(a>=3?2:1,.28,t=>e.shot(`limpet`,c,l,t,26,{dmg:(47+9*a)*(a>=4?1.5:1),life:.8,r:.4,boom:a>=2?3.4:2.6,mini:a>=5,twice:a>=6,w:o})),.92;case`detective`:{let n=a>=6?5:a>=5?3:a>=3?2:1;return t.open=.45,e.near(i.x,i.y,20).sort((e,t)=>t.hp+(t.sleep>0?-1e6:0)-(e.hp+(e.sleep>0?-1e6:0))).slice(0,n).forEach(t=>ub(e,t,(46+7*a)*(a>=2?1.4:1))),1.2}case`retrograde`:{let t={dmg:(21+4*a)*(a>=4?1.6:1),life:.62,r:.8,rmax:(a>=2?3:2.1)*e.area,pierce:99,push:a>=3?30:17,back:a>=6,w:o};if(e.shot(`wave`,c,l,n,22,{...t}),a>=6)for(let r of[-1,1])e.shot(`wave`,c,l,n+r*Math.PI/2,22,{...t});return a>=5&&e.shot(`wave`,c,l,n+Math.PI,22,{...t}),.8}case`etoilee`:return u(a>=3?2:1,.55,t=>{let n=e.nearest(i.x,i.y,15),r=n?Math.max(7,Math.hypot(n.x-i.x,n.y-i.y)+2.5):9;e.shot(`star`,c,l,t+e.r(-.35,.35),24,{dmg:13+3*a,life:Math.min(.55,r/24)*e.r(.75,1.15),r:.45,w:o})}),a>=6?.42:.55;case`vibrante`:{let n=a>=6||t.n%(a>=4?3:4)==0,r={dmg:(13+4*a)*(a>=3?1.4:1)*(n?1.7:1),rmax:(n?9.5:5.6)*(a>=2?1.2:1)*e.area,push:n?15:6,big:n,spd:n?21:17};return e.ringWave(i.x,i.y,r),a>=5&&e.ringWave(i.x,i.y,{...r,dmg:r.dmg*.6,delay:.24,follow:1}),.95}case`jouvence`:return u(a>=6?3:1,.4,t=>e.shot(`orb`,c,l,t,20,{dmg:(17+4*a)*(a>=4?1.5:1),life:.75,r:.45,boom:a>=2?2.6:1.9,w:o})),.52;case`patine`:if(a>=6)for(let t=0;t<3;t++)e.shot(`puff`,i.x,i.y,e.time*3+t/3*sb,13,{dmg:5.6,life:.75,r:1.2,pierce:99,w:o});return e.shot(`puff`,c,l,n+e.r(-1,1)*(a>=5?.6:.28),13,{dmg:2.6+.6*a,life:a>=2?.75:.55,r:a>=5?1.2:.85,pierce:99,w:o}),.085;case`medaillee`:return e.shot(`medal`,c,l,n,23,{dmg:(13+2*a)*(a>=4?1.4:1),life:.42,r:.5,pierce:1,push:4,w:o,plant:t.n%4==0}),.44;case`solaire`:{let t=(3.1+.6*a)*(a>=4?1.5:1),r=a>=2?19:14,s=a>=3?1.1:.55;if(a>=6)for(let a=0;a<5;a++)e.beam(i.x,i.y,n+a/5*sb,r,s,t,o,`#ffdf80`,.09);else a>=5?(e.beam(i.x,i.y,n-.14,r,s,t,o,`#ffdf80`,.09),e.beam(i.x,i.y,n+.14,r,s,t,o,`#ffdf80`,.09)):e.beam(i.x,i.y,n,r,s,t,o,`#ffdf80`,.09);return .07}case`abyssale`:return u(a>=4?2:1,.6,t=>e.shot(`bubble`,c,l,t,13,{dmg:(24+5*a)*(a>=3?1.4:1),life:1.5,r:(a>=2?1.35:1)*e.area,pierce:99,pop:a>=5,well:a>=6,w:o})),.95;case`agent`:{let t=a>=6?7:a>=5?4:a>=3?2:1,n=[],r=i.x,s=i.y;for(let c=0;c<t;c++){let t=e.nearest(i.x,i.y,a>=2?15:11.5,e=>!n.includes(e));if(!t)break;n.push(t),t.mark=1.2,e.line(r,s,t.x,t.y,.16,`#b9a4ff`,.1),a>=6&&(r=t.x,s=t.y),e.hurt(t,(3.2+.6*a)*(a>=4?1.5:1),{w:o,dot:t.sleep>0?0:1})}return .075}case`metamorphe`:return u(a>=6?3:a>=4?2:1,.16,t=>e.shot(`plasma`,c,l,t+e.r(-.06,.06),29,{dmg:(13+2*a)*(a>=2?1.4:1),life:.7,r:.45,pierce:1,w:o})),.33}return 1}function ub(e,t,n){let r=e.p;e.line(r.x,r.y,t.x,t.y,.14,`#cfe2ff`,.22),e.emit(`dart`,{x:t.x,y:t.y});let i=t.sleep>0;if(e.hurt(t,n,{w:`detective`,push:5,pa:Math.atan2(t.y-r.y,t.x-r.x)}),!t.dead&&!i&&e.putSleep(t,2.6),(e.slot(`detective`)?.lvl||1)>=6)for(let n of e.near(t.x,t.y,3.4).slice(0,4))n!==t&&!(n.sleep>0)&&(e.line(t.x,t.y,n.x,n.y,.1,`#cfe2ff`,.2),e.putSleep(n,2))}function db(e,t,n){if(t.id===`reve`)return o3(e,t,n);let r=e.p,i=t.lvl,a=1+(i-1)*.22,o=e.area;switch(t.id){case`emeraude`:e.emit(`nova`,{x:r.x,y:r.y,r:11*o,c:`#7dffc0`});for(let n of e.near(r.x,r.y,11*o))e.hurt(n,16*a,{w:t.id}),e.freeze(n,3+i*.2);break;case`tourbillon`:for(let n=0;n<12;n++)e.shot(`disc`,r.x,r.y,0,0,{dmg:19*a,life:9,r:.75,bounce:5,w:t.id,orbit:{a:n/12*sb,d:.5,t:2.6}});break;case`detonante`:e.near(r.x,r.y,16).sort((e,t)=>(e.x-r.x)**2+(e.y-r.y)**2-(t.x-r.x)**2-(t.y-r.y)**2).slice(0,10).forEach((t,n)=>{e.line(r.x,r.y,t.x,t.y,.12,`#ff8a5c`,.25),t.bombs.push({q:e.me.i,t:.7+n*.09,n:9,dmg:60*a,r:3.6}),t.bombs.sort((e,t)=>e.t-t.t),e.emit(`stick`,{x:t.x,y:t.y})});break;case`detective`:t.open=.9,e.near(r.x,r.y,20).sort((e,t)=>t.hp-e.hp).slice(0,8).forEach(t=>ub(e,t,85*a));break;case`retrograde`:e.emit(`nova`,{x:r.x,y:r.y,r:16*o,c:`#8af0ff`,inv:1});for(let n of e.near(r.x,r.y,16*o))n.boss?e.hurt(n,130*a,{w:t.id}):(n.rew=1.6,n.st=0,n.t=.8,n.z=0);for(let t of e.ebul)t.vx*=-1.5,t.vy*=-1.5,t.mine=!0,t.life=4;break;case`etoilee`:{let t=e.near(r.x,r.y,19);for(let n=0;n<16;n++){let i=t.length?t[e.r(t.length)|0]:null,o=e.r(sb),s=e.r(3,13);e.zone({k:`fall`,x:i?i.x+e.r(-1.2,1.2):r.x+Math.cos(o)*s,y:i?i.y+e.r(-1.2,1.2):r.y+Math.sin(o)*s,r:1,t:0,life:.5+n*.09,tick:0,dmg:42*a})}break}case`vibrante`:for(let t=0;t<3;t++)e.ringWave(r.x,r.y,{dmg:34*a,rmax:19*o,spd:26,push:13,big:1,stun:1.6,clear:1,delay:t*.38,follow:1});break;case`jouvence`:e.emit(`nova`,{x:r.x,y:r.y,r:9.5*o,c:`#ffb0de`});for(let n of e.near(r.x,r.y,9.5*o))e.hurt(n,15*a,{w:t.id}),n.dead||e.shrink(n,8+i),n.boss&&e.hurt(n,90*a,{w:t.id});break;case`patine`:e.emit(`nova`,{x:r.x,y:r.y,r:22*o,c:`#5fe0b0`});for(let n of e.near(r.x,r.y,22*o))e.rust(n,5),e.hurt(n,28*a,{w:t.id});break;case`medaillee`:for(let t=0;t<5;t++){let n=t/5*sb;e.addTurret(r.x+Math.cos(n)*3.4,r.y+Math.sin(n)*3.4,!0)}break;case`solaire`:e.zone({k:`sun`,x:r.x,y:r.y,r:1,a:n,t:0,life:3.2,tick:0,spin:3.6,dmg:7.5*a});break;case`abyssale`:{let t=e.nearest(r.x,r.y,14),i=t?Math.min(9,Math.hypot(t.x-r.x,t.y-r.y)):6;e.zone({k:`well`,x:r.x+Math.cos(n)*i,y:r.y+Math.sin(n)*i,r:7.5*o,t:0,life:3.4,tick:0,dmg:6.5*a});break}case`agent`:e.zone({k:`decoy`,x:r.x+Math.cos(n)*3,y:r.y+Math.sin(n)*3,r:1,t:0,life:4.6,a:n,dmg:105*a}),r.inv=Math.max(r.inv,.6);break;case`metamorphe`:{let t=cb[r.formN++%3],n=(6+(i>=3?2:0)+(i>=5?2:0))*(i>=6?2:1);r.form={k:t,t:n,max:n,tick:0,pow:a*(i>=5?1.6:1)},e.emit(`form`,{k:t,x:r.x,y:r.y})}}}var fb=Math.PI*2,pb=(e,t,n,r,i=0)=>{for(let a=0;a<n;a++)e.bullet(t.x,t.y,i+a/n*fb,r,t.dmg*.65);e.emit(`shoot`,{x:t.x,y:t.y,big:1})},mb=(e,t,n)=>{let r=(t-e)%fb;return r>Math.PI&&(r-=fb),r<-Math.PI&&(r+=fb),e+r*n};function hb(e,t,n,r,i,a,o){t.t-=n,t.tt=(t.tt||0)-n;let s=t.hp<t.max*.5;t.rage=s,s&&!t.raged&&(t.raged=!0,e.emit(`rage`,{x:t.x,y:t.y}),t.type===`b12`&&(e.haz.length=0),t.init=!1),gb[t.type](e,t,n,r,i,a,o,s)}var gb={b3(e,t,n,r,i,a,o,s){if(t.st===0)t.a=mb(t.a,o,Math.min(1,n*4)),t.x+=Math.cos(t.a)*t.spd*n,t.y+=Math.sin(t.a)*t.spd*n,t.ph+=n*1.6,t.t<=0&&(t.st=1,t.t=.85,t.n=s?5:3,e.emit(`charge`,{big:1,x:t.x,y:t.y}));else if(t.st===1)t.ph+=n*9,t.t>.25&&(t.a=mb(t.a,o,Math.min(1,n*9))),t.t<=0&&(t.st=2,t.t=3);else if(t.st===2){t.ph+=n*9;let r=s?27:23;if(t.x+=Math.cos(t.a)*r*n,t.y+=Math.sin(t.a)*r*n,Math.hypot(t.x,t.y)>30-t.r-.1){let n=(30-t.r-.3)/Math.hypot(t.x,t.y);t.x*=n,t.y*=n,e.emit(`impact`,{x:t.x,y:t.y}),pb(e,t,s?14:9,8,e.r(1)),t.a=Math.atan2(e.p.y-t.y,e.p.x-t.x),--t.n<=0?(t.st=3,t.t=1.7):(t.st=1,t.t=s?.42:.55)}}else if(t.ph+=n*.6,t.t<=0){for(let n=0;n<(s?6:4);n++)e.spawn(`gear`,t.x+e.r(-4,4),t.y+e.r(-4,4));t.st=0,t.t=2}},b6(e,t,n,r,i,a,o,s){if(t.ph+=n*2.2,t.st===0)t.a=o,a>5&&(t.x+=r/a*t.spd*n,t.y+=i/a*t.spd*n),t.t<=0&&(t.k=((t.k??-1)+1)%3,t.st=t.k+1,t.t=0,t.n=0);else if(t.st===1){if(t.t<=0){if(t.n>=(s?5:3)){t.st=0,t.t=1.3;return}let n=s?.62:.8;e.haz.push({k:`sector`,x:t.x,y:t.y,a:o+(t.n%2?.35:-.35),ha:.95,r:14,t:0,warn:n,life:1,dmg:t.dmg}),t.a=o,t.n++,t.t=n+.12}}else if(t.st===2){if(t.n===0&&(t.n=1,t.tm=3.4),t.tm-=n,t.tt<=0){t.tt=s?.09:.13,t.sp=(t.sp||0)+.37;for(let n=0;n<3;n++)e.bullet(t.x,t.y,t.sp+n/3*fb,8,t.dmg*.6);e.emit(`shoot`,{x:t.x,y:t.y})}t.tm<=0&&(t.st=0,t.t=1.2)}else if(t.st===3){if(t.n===0){t.n=1,t.jn=(t.jn||0)+1,t.t=.95;let n=Math.hypot(e.p.x,e.p.y),r=n>25?25/n:1;t.tx=e.p.x*r,t.ty=e.p.y*r,t.sx=t.x,t.sy=t.y,e.haz.push({k:`blast`,x:t.tx,y:t.ty,r:5.4,t:0,warn:.95,life:1,dmg:t.dmg})}let n=1-Math.max(0,t.t)/.95;t.x=t.sx+(t.tx-t.sx)*n,t.y=t.sy+(t.ty-t.sy)*n,t.z=Math.sin(n*Math.PI)*6,t.t<=0&&(t.z=0,pb(e,t,s?18:12,7.5),s&&t.jn%3?t.n=0:(t.jn=0,t.st=0,t.t=1.4))}},b9(e,t,n,r,i,a,o,s){if(t.ph+=n*(t.st===2?4:1.2),t.a=o,t.st===0&&t.t<=0){t.k=((t.k??-1)+1)%3,t.st=1,t.t=.5;let n=e.r(fb),r=e.r(5,17);e.emit(`blink`,{x:t.x,y:t.y}),t.x=Math.cos(n)*r,t.y=Math.sin(n)*r,t.trail.length=0,e.emit(`blink`,{x:t.x,y:t.y}),Math.hypot(e.p.x-t.x,e.p.y-t.y)<6&&(t.x=-e.p.x*.5,t.y=-e.p.y*.5-7)}else if(t.st===1&&t.t<=0){if(t.k===0){let n=s?6:4,r=(e.r()<.5?-1:1)*(s?.62:.55),i=o+Math.PI/n;for(let a=0;a<n;a++)e.haz.push({k:`beam`,src:t,x:t.x,y:t.y,a:i+a/n*fb,len:60,w:.9,spin:r,t:0,warn:1.1,life:3.6,dmg:t.dmg});t.st=2,t.t=4.9}else t.k===1?(t.st=3,t.t=2.6,t.tt=0):(t.st=4,t.t=2.8,t.tt=0)}else if(t.st===2&&t.t<=0)t.st=0,t.t=.6;else if(t.st===3){if(t.tt<=0){t.tt=s?.36:.5;for(let n=-2;n<=2;n++)e.bullet(t.x,t.y,o+n*.2,11,t.dmg*.6);e.emit(`shoot`,{x:t.x,y:t.y})}t.t<=0&&(t.st=0,t.t=.6)}else if(t.st===4){if(t.tt<=0){t.tt=s?.17:.25;let n=e.p,r=e.r(fb),i=e.r(6);e.haz.push({k:`blast`,x:n.x+n.vx*.5+Math.cos(r)*i,y:n.y+n.vy*.5+Math.sin(r)*i,r:2.6,t:0,warn:.85,life:1,dmg:t.dmg})}t.t<=0&&(t.st=0,t.t=.8)}},b12(e,t,n,r,i,a,o,s){if(t.ph+=n*(s?1.6:1),t.a+=n*.2,!t.init){t.init=!0,t.st=0,t.t=2.5;let n=s?1.35:1;e.haz.push({k:`beam`,src:t,x:0,y:0,a:o+2,len:29,w:1,spin:.42*n,t:0,warn:1.6,life:1e9,dmg:t.dmg,hand:1},{k:`beam`,src:t,x:0,y:0,a:o-2,len:17,w:1.7,spin:-.22*n,t:0,warn:1.6,life:1e9,dmg:t.dmg,hand:1}),s&&e.haz.push({k:`beam`,src:t,x:0,y:0,a:o+Math.PI,len:29,w:.6,spin:.42*n,t:0,warn:1.6,life:1e9,dmg:t.dmg,hand:1})}if(t.st===0&&t.t<=0)t.k=((t.k??-1)+1)%4,t.st=1,t.n=0,t.t=0;else if(t.st===1&&t.t<=0){if(t.k===0)pb(e,t,s?24:18,6.5,t.n*.13),t.t=.55,++t.n>=4&&c(2);else if(t.k===1){let n=t.n;for(let r=0;r<6;r++){let i=(r*2+n%2)/12*fb,a=9+n%3*7;e.haz.push({k:`blast`,x:Math.cos(i)*a,y:Math.sin(i)*a,r:3.5,t:0,warn:1,life:1,dmg:t.dmg})}t.t=.5,++t.n>=(s?8:6)&&c(1.8)}else if(t.k===2){for(let t=0;t<7;t++){let n=t/7*fb;e.spawn([`gear`,`pin`,`spring`,`alarm`][t%4],Math.cos(n)*15,Math.sin(n)*15)}c(3.2)}else e.bullet(t.x,t.y,o+e.r(-.35,.35),13,t.dmg*.6),e.bullet(t.x,t.y,o+e.r(-.7,.7),9,t.dmg*.6),t.n%3==0&&e.emit(`shoot`,{x:t.x,y:t.y}),t.t=.09,++t.n>=28&&c(1.8)}function c(e){t.st=0,t.t=e*(s?.7:1)}}},_b=Math.PI*2,vb=.14,yb=(e,t)=>{let n=(t-e)%_b;return n>Math.PI&&(n-=_b),n<-Math.PI&&(n+=_b),n};function bb(e){return()=>{e|=0,e=e+0x6d2b79f5|0;let t=Math.imul(e^e>>>15,1|e);return(((t=t+Math.imul(t^t>>>7,61|t)^t)^t>>>14)>>>0)/4294967296}}var xb=[`p`,`slots`,`active`,`perks`,`forge`,`unlocked`,`rerolls`,`bigT`,`turboT`,`hitN`,`dmgBy`,`hitHour`,`starT`,`prT`,`links`],Sb={mx:0,my:0,aim:null,fire:!0,swap:-1},Cb=class{constructor({seed:e=1,start:t=`emeraude`,unlocked:n=[`emeraude`],forge:r={},diff:i=1,reve:a=null,miss:o=null,players:s=null}={}){this.rng=bb(e),this.rng2=bb(e^0x5bd1e995),this.diff=i,this.dHp=[.78,1.14,1.55][i],this.dDmg=[.6,1.08,1.4][i],this.time=0,this.clock=0,this.hour=1,this.hourT=0,this.enemies=[],this.shots=[],this.ebul=[],this.picks=[],this.zones=[],this.haz=[],this.ev=[],this.uid=1,this.kills=0,this.rubis=0,this.score=0,this.combos={},this.comboCount=0,this.streak=0,this.streakT=0,this.bestStreak=0,this.lvl=1,this.xp=0,this.pendingLevels=0,this.tension=0,this.over=0,this.overMax=0,this.rewinds=1,this.rewT=0,this.boss=null,this.over12=!1,this.dead=!1,this.won=!1,this.spawnT=.5,this.packT=14,this.eliteT=30,this.mk=0,this.mkT=0,this.perfects=0,this.wound=0,this.cx=null,this.cxLast=null,this.bonusT=26,this.pileT=8,this.crushed=0,this.piles=0,this.evos=0,this.local=0,this.players=[];let c=s||[{start:t,unlocked:n,forge:r,reve:a,miss:o}];this.np=c.length,c.forEach(e=>this.join(e)),this.me=this.players[0]}join({start:e=`emeraude`,unlocked:t=[],forge:n={},reve:r=null,miss:i=null,name:a=``}){let o=this.players.length,s=o/Math.max(1,this.np)*_b,c=this.np>1?2.2:0;r=e===`reve`?T4(r)||T4({}):null;let l=r?r3(r):null,u=100+10*(n.hp||0)+(l?l.hp:0),d=this.me={i:o,name:w4(a)||`Joueur `+(o+1),reve:r,rs:l,miss:i?[...i]:null,found:[],unlocked:t,forge:n,perks:{},slots:[],active:0,rerolls:1+(n.reroll||0),bigT:0,turboT:0,hitN:0,dmgBy:{},hitHour:!1,links:[],down:!1,out:!1,rev:0,kills:0,saves:0,falls:0,link:0,shT:0,p:{x:c?Math.cos(s)*c:0,y:c?Math.sin(s)*c:0,vx:0,vy:0,a:-Math.PI/2,r:.8,hp:u,max:u,inv:1,dashT:0,dashCd:0,dx:0,dy:-1,form:null,formN:0,flash:0,trail:[],trT:0,perf:0,tp:0}};return this.players.push(d),this.addWatch(e),d}as(e,t){let n=this.me;this.me=this.players[e];let r=t();return this.me=n,r}get living(){return this.players.filter(e=>!e.down&&!e.out)}closest(e,t){if(this.np<2)return this.players[0];let n=null,r=1e9;for(let i of this.players){if(i.down||i.out)continue;let a=(i.p.x-e)**2+(i.p.y-t)**2;a<r&&(r=a,n=i)}return n||this.players[this.local]}best(e){let t;for(let n of this.players)for(let r of n.slots)r.id===e&&(!t||r.lvl>t.lvl)&&(t=r);return t}zone(e){return e.q=this.me.i,e.id??=this.uid++,this.zones.push(e),e}r(e=1,t){return t===void 0?this.rng()*e:e+this.rng()*(t-e)}emit(e,t){t||={},t.t=e,t.q??=this.me.i,this.ev.push(t)}perk(e){return this.perks[e]||0}get area(){return(1+.1*this.perk(`lume`))*(this.bigT>0?1.25:1)*(this.me.rs?.area||1)}get dmgMul(){return(1+.12*this.perk(`ressort`))*(1+.05*(this.forge.dmg||0))*(1+this.lvl*.012)*(this.cx===`nuit`?1.4:1)*(this.p.perf>0?1.4:1)}get rate(){return(1+.1*this.perk(`echap`))*(this.turboT>0?3:1)*(this.me.link?1.15:1)}get fever(){let e=this.streak;return e>=350?4:e>=200?3:e>=120?2:+(e>=60)}slot(e){return this.slots.find(t=>t.id===e)}addWatch(e){this.slots.push({id:e,lvl:1,cd:.2,scd:0,n:0,open:0})}nearest(e,t,n=99,r){let i=null,a=n*n;for(let n of this.enemies){if(n.dead||n.spawnT>0||n.type===`pile`||r&&!r(n))continue;let o=(n.x-e)**2+(n.y-t)**2-(n.boss?n.r*n.r:0);o<a&&(a=o,i=n)}return i}near(e,t,n){return this.enemies.filter(r=>!r.dead&&!(r.spawnT>0)&&(r.x-e)**2+(r.y-t)**2<(n+r.r)**2)}combo(e,t,n){let r=!this.combos[e];this.combos[e]=(this.combos[e]||0)+1,this.comboCount++,this.emit(`combo`,{id:e,x:t,y:n,first:r}),this.addTension(e===`ciel`||e===`delit`?.7:2.2)}addTension(e){this.over<=0&&(this.tension=Math.min(100,this.tension+e*(1+.2*this.perk(`reserve`))*(this.me.rs?.ten||1)))}hurt(e,t,n={}){if(e.dead||e.spawnT>0)return 0;t*=this.dmgMul,n.w===`reve`&&(t*=this.me.rs?.dmg||1);let r=Math.max(1,e.hp);e.mark>0&&(t*=1.35),e.shield&&!e.frozen&&(t*=.25);let i=!1;if(e.sleep>0&&!n.dot&&!n.nosleep){let n=this.best(`detective`)?.lvl||1;t*=e.boss?1.8:n>=4?4:3,e.sleep=0,i=!0,this.combo(`delit`,e.x,e.y)}else!n.dot&&this.r()<.05+.07*this.perk(`rubis`)+(this.me.rs?.crit||0)&&(t*=2,i=!0);if(this.over>0||e.stored>0?(e.sq=this.me.i,e.stored=(e.stored||0)+t*1.6,e.flash=1,this.emit(`store`,{x:e.x,y:e.y})):this.applyDmg(e,t,i,n),n.w&&(this.dmgBy[n.w]=(this.dmgBy[n.w]||0)+Math.min(t,r)),n.push&&!e.boss&&e.type!==`pile`){let t=n.push*(e.tiny>0?1.7:1)*(this.cx===`huile`?2.4:1)/(e.type===`barrel`?2.2:1);e.kx+=Math.cos(n.pa)*t,e.ky+=Math.sin(n.pa)*t,e.tiny>0&&n.push>7&&!(e.flung>0)&&(e.flung=.7,this.combo(`pichenette`,e.x,e.y))}return n.w===`reve`&&!n.dot&&!n.np&&this.me.rs&&s3(this,e,t,i),t}applyDmg(e,t,n,r={}){e.hp-=t,e.flash=r.dot?Math.max(e.flash,.16):1,this.emit(`hit`,{x:e.x,y:e.y,d:t,crit:n,dot:r.dot,w:r.w,big:e.boss,r:e.r,a:r.pa}),e.hp<=0&&this.kill(e,r)}kill(e,t={}){if(e.dead)return;if(e.type===`pile`)return this.blowPile(e);if(e.dead=!0,this.kills++,this.me.kills++,this.streak++,this.streakT=2.6,this.bestStreak=Math.max(this.bestStreak,this.streak),e.boss||(this.mk=this.mkT>0?this.mk+1:1,this.mkT=.22,this.mkx=e.x,this.mky=e.y,this.mkq=this.me.i),this.streak%40==0)for(let e of this.players)e.reve?.couronne===`or`&&!e.down&&(e.turboT=Math.max(e.turboT,3.5),this.emit(`gotbonus`,{v:`turbo`,x:e.p.x,y:e.p.y,q:e.i,self:1}));let n=n2.findIndex(e=>e[0]===this.streak);n>=0&&(this.addTension(12+n*6),n&&(this.rubis+=n*2),this.emit(`streak`,{i:n,n:this.streak})),this.score+=(this.cx===`pointe`?2:1)*(e.boss?2e3:e.xp*10*(e.elite?5:1))*(1+Math.min(this.streak,100)*.01)|0,this.addTension(e.boss?40:e.elite?12:1.15+e.xp*.25),this.emit(`kill`,{x:e.x,y:e.y,type:e.type,r:e.r,boss:e.boss,elite:e.elite,frozen:e.frozen>0,rust:e.rust,tiny:e.tiny>0,a:t.pa});let r=e.boss?24:e.elite?7:1;for(let t=0;t<r;t++)this.drop(e.x,e.y,`xp`,e.boss||e.elite?Math.ceil(e.xp*(e.elite?.8:.1)):e.xp*(this.cx===`or`?2:this.cx===`geant`?3:1),r>1?5+this.r(4):2);if(e.elite)this.drop(e.x,e.y,`rubis`,3,4),this.r()<.5&&this.drop(e.x,e.y,`heal`,20,4),this.rng2()<(this.newbie?1:.16)&&(this.newbie=!1,this.dropPart(e.x,e.y));else if(e.boss){for(let t=0;t<5;t++)this.drop(e.x,e.y,`rubis`,4,7);this.drop(e.x,e.y,`heal`,45,5),this.dropPart(e.x,e.y),(e.type===`b12`||e.type===`b9`)&&this.dropPart(e.x,e.y)}else{let t=this.r();t<.011?this.drop(e.x,e.y,`heal`,15,3):t<(this.cx===`or`?.045:.019)?this.drop(e.x,e.y,`rubis`,1,3):t<.022&&this.drop(e.x,e.y,`magnet`,1,3)}if(e.rust>=1&&this.best(`patine`)?.lvl>=4)for(let t of this.near(e.x,e.y,3*this.area))this.rust(t,1.5);if(e.type===`barrel`&&!(e.tiny>0))for(let t=0;t<3;t++){let t=this.spawn(`gear`,e.x+this.r(-1,1),e.y+this.r(-1,1),.01);t.kx=this.r(-9,9),t.ky=this.r(-9,9)}if(e.boss){this.boss=null,this.ebul.length=0,this.haz.length=0;for(let e of this.enemies)!e.dead&&!e.boss&&(e.dead=!0,this.emit(`kill`,{x:e.x,y:e.y,type:e.type,r:e.r}),this.drop(e.x,e.y,`xp`,e.xp,2));this.emit(`bossdead`,{x:e.x,y:e.y,type:e.type});for(let e of this.picks)e.k!==`part`&&(e.mag=!0);this.pendingLevels++,e.type===`b12`&&!this.won&&(this.won=!0,this.rubis+=40,this.emit(`win`)),this.nextHour()}}dropPart(e,t){if(!this.players.some(e=>e.miss))return;let n=this.rng2()*_b;this.picks.push({id:this.uid++,x:e,y:t,k:`part`,v:1,vx:Math.cos(n)*5,vy:Math.sin(n)*5,t:0}),this.emit(`part`,{x:e,y:t})}blowPile(e){e.dead=!0,this.piles++,this.near(e.x,e.y,5.4).filter(e=>e.type!==`pile`).length>=4&&this.combo(`pile`,e.x,e.y),this.emit(`pile`,{x:e.x,y:e.y}),this.explode(e.x,e.y,5.4,55+this.hour*16,{c:`#5fe3ff`});for(let t of this.near(e.x,e.y,9).slice(0,7))t!==e&&(this.line(e.x,e.y,t.x,t.y,.35,`#9ff0ff`,.22,1),t.slow=1.5)}ringWave(e,t,n){this.zone({k:`ring`,x:e,y:t,r:.6,rmax:6,spd:17,t:0,life:9,tick:0,dmg:10,push:7,stun:0,seen:[],...n})}explode(e,t,n,r,i={}){n*=this.area;let a=i.np;this.zones.find(n=>n.k===`well`&&(n.x-e)**2+(n.y-t)**2<n.r*n.r)&&!i.mini&&(n*=1.55,r*=1.5,this.combo(`implosion`,e,t)),this.emit(`boom`,{x:e,y:t,r:n,mini:i.mini,c:i.c});let o=!1;for(let s of this.near(e,t,n)){let n=s.frozen>0&&!s.boss,c=s.rust>=1;if(this.hurt(s,r,{w:i.w,push:i.mini?3:8,pa:Math.atan2(s.y-t,s.x-e),np:a}),n&&!i.mini&&!i.shard){this.combo(`verre`,s.x,s.y),s.frozen=0;for(let e=0;e<6;e++)this.shot(`shard`,s.x,s.y,e/6*_b+this.r(.5),24,{dmg:r*.35,life:.45,r:.35,pierce:1,w:i.w,skip:s.id});this.emit(`shatter`,{x:s.x,y:s.y})}if(c&&!o&&!i.mini){o=!0,this.combo(`oxyde`,s.x,s.y);for(let e of this.near(s.x,s.y,5*this.area))this.rust(e,2);this.emit(`rustnova`,{x:s.x,y:s.y,r:5})}}}freeze(e,t){if(!(e.dead||e.spawnT>0)){if(e.boss){if(e.frzCd>0)return;t*=.3,e.frzCd=5}e.frozen>0||this.emit(`freeze`,{x:e.x,y:e.y,r:e.r}),e.frozen=Math.max(e.frozen,t)}}putSleep(e,t){e.dead||(e.boss&&(t*=.35),e.sleep=Math.max(e.sleep,t),this.emit(`sleep`,{x:e.x,y:e.y}))}rust(e,t){if(e.dead||e.spawnT>0)return;let n=e.rust;e.rust=Math.min(5,e.rust+t),e.rustT=5,n<1&&e.rust>=1&&this.emit(`rust`,{x:e.x,y:e.y})}shrink(e,t){e.dead||e.spawnT>0||(e.boss?this.hurt(e,26,{w:`jouvence`}):e.tiny>0?e.tiny=t:(e.tiny=t,e.r=e.r0*.42,e.hp=Math.max(1,e.hp*.35),e.shield=0,e.alarm=0,e.st=0,this.emit(`shrink`,{x:e.x,y:e.y})))}shot(e,t,n,r,i,a){if(this.shots.length>260)return null;let o={k:e,x:t,y:n,a:r,vx:Math.cos(r)*i,vy:Math.sin(r)*i,r:.4,dmg:1,life:1,t:0,pierce:0,hit:[],id:this.uid++,q:this.me.i,...a};return a&&a.skip&&o.hit.push(a.skip),this.shots.push(o),o}bullet(e,t,n,r,i=9,a){this.ebul.length<260&&this.ebul.push({id:this.uid++,x:e,y:t,vx:Math.cos(n)*r,vy:Math.sin(n)*r,r:.32,dmg:i,life:6,...a})}drop(e,t,n,r,i){if(n===`xp`&&this.picks.length>220){let e=this.picks.find(e=>e.k===`xp`);if(e){e.v+=r;return}}let a=this.r(_b);this.picks.push({id:this.uid++,x:e,y:t,k:n,v:r,vx:Math.cos(a)*i,vy:Math.sin(a)*i,t:0})}line(e,t,n,r,i,a,o=.12,s=0){this.emit(`line`,{x0:e,y0:t,x1:n,y1:r,w:i,c:a,life:o,jag:s})}spawn(e,t,n,r=.7,i=!1){let a=wy[e],o=this.hour,s=1+.3*(o-1)+.068*(o-1)**2+(o>12?(o-12)*.9:0),c=30-a.r-.5,l=Math.hypot(t,n);l>c&&(t*=c/l,n*=c/l);let u=a.boss||e===`pile`?null:this.cx,d=u===`geant`?1.55:1,f=(a.boss?a.hp*(o>12?1+(o-12)*.35:1):a.hp*s*(i?6:1)*(u===`geant`?2.3:1))*this.dHp*(1+(a.boss?1.05:.6)*(this.np-1)),p={id:this.uid++,type:e,x:t,y:n,kx:0,ky:0,r:a.r*(i?1.45:1)*d,r0:a.r*(i?1.45:1)*d,hp:f,max:f,spd:a.spd*(1+Math.min(o,16)*.018),dmg:a.dmg*(1+.075*(o-1))*this.dDmg,xp:a.xp,boss:!!a.boss,elite:i,a:this.r(_b),t:this.r(1),st:0,st2:0,ph:this.r(_b),frozen:0,sleep:0,rust:0,rustT:0,tiny:0,youth:0,slow:0,wet:0,mark:0,flash:0,stored:0,haste:0,z:0,trail:[],trT:0,rew:0,spawnT:r,sp0:r,flung:0,bombs:[],frzCd:0,shield:0,dead:!1};return this.enemies.push(p),u===`mini`&&!i&&(p.tiny=60,p.r=p.r0*.42,p.hp*=.35),r>.1&&e!==`pile`&&this.emit(`spawn`,{x:t,y:n,r:p.r,boss:p.boss}),p}pick(){let e=Ey(this.hour),t=0;for(let[,n]of e)t+=n;let n=this.r(t);for(let[t,r]of e)if((n-=r)<=0)return t;return`gear`}around(e,t){for(let n=0;n<12;n++){let n=this.r(_b),r=this.r(e,t),i=this.p.x+Math.cos(n)*r,a=this.p.y+Math.sin(n)*r;if(Math.hypot(i,a)<28.5)return[i,a]}let n=this.r(_b);return[Math.cos(n)*20,Math.sin(n)*20]}director(e){let t=this.living;if(!t.length)return;this.me=t.length>1?t[this.r(t.length)|0]:t[0];let n=1+.4*(this.np-1),r=this.hour,i=this.enemies.length,a=this.cx,o=Math.min(150,(26+r*9)*(1+.25*(this.np-1)))*(a===`geant`?.5:a===`pointe`?1.2:1);if(this.pileT-=e,this.pileT<=0&&(this.pileT=a===`piles`?1.4:9+this.r(6),this.enemies.filter(e=>e.type===`pile`).length<(a===`piles`?9:4))){let[e,t]=this.around(6,15);this.spawn(`pile`,e,t,.5)}if(this.bonusT-=e,this.bonusT<=0){this.bonusT=34+this.r(16);let[e,t]=this.around(7,13);this.picks.push({id:this.uid++,x:e,y:t,k:`bonus`,v:[`geant`,`turbo`,`boum`][this.r(3)|0],vx:0,vy:0,t:0}),this.emit(`bonus`,{x:e,y:t})}if(this.spawnT-=e*(this.boss?.28:1)*n,this.spawnT<=0&&i<o){this.spawnT=Math.max(.16,.98-r*.066)*(.75+this.r(.5))*(a===`geant`?1.9:a===`pointe`?.55:a===`mini`?.6:1);let[e,t]=this.around(10,18);this.spawn(a===`pointe`?`gear`:this.pick(),e,t)}if(!this.boss){if(this.packT-=e,this.packT<=0&&i<o+10){this.packT=15-Math.min(6,r*.5)+this.r(4);let e=this.r()<.6?`gear`:this.pick(),t=5+Math.min(12,r);if(this.r()<.5)for(let n=0;n<t;n++){let r=n/t*_b;this.spawn(e===`barrel`||e===`glass`?`gear`:e,this.p.x+Math.cos(r)*13,this.p.y+Math.sin(r)*13,1.1)}else{let[n,r]=this.around(13,17);for(let i=0;i<t;i++)this.spawn(e===`barrel`||e===`glass`?`gear`:e,n+this.r(-3,3),r+this.r(-3,3),.9)}}if(this.eliteT-=e,this.eliteT<=0&&r>=2){this.eliteT=34-Math.min(14,r);let[e,t]=this.around(12,16),n=this.pick();n===`alarm`&&(n=`gear`),this.spawn(n,e,t,1.2,!0),this.emit(`elite`,{x:e,y:t})}}}nextHour(){for(let e of this.players)this.hour>=4&&!e.hitHour&&this.emit(`intact`,{q:e.i}),e.hitHour=!1,e.down&&this.windUp(e);for(let e of this.picks)e.k!==`bonus`&&e.k!==`part`&&(e.mag=!0);if(this.hour++,this.hourT=0,this.rubis+=2,this.cx=null,this.cxLast===`mini`)for(let e of this.enemies)e.tiny>12&&(e.tiny=3);if(this.hour%3){let e=Object.keys(e2).filter(e=>e!==this.cxLast&&e2[e].from<=this.hour);this.cx=e[this.r(e.length)|0]}if(this.cxLast=this.cx,this.emit(`hour`,{h:this.hour,cx:this.cx}),this.hour%3==0){let e=Ty[this.hour%12],t=this.closest(0,0).p,n=0,r=0;if(e!==`b12`){let e=Math.hypot(t.x,t.y)||1;n=-t.x/e*10,r=-t.y/e*10-3}if(e===`b12`){for(let{p:e,i:t}of this.players)if(Math.hypot(e.x,e.y)<9){let n=Math.atan2(e.y||1,e.x)+t*.3;e.x=Math.cos(n)*9,e.y=Math.sin(n)*9,e.tp++}}this.boss=this.spawn(e,n,r,2.4),this.emit(`boss`,{type:e,x:n,y:r})}}choices(e=3){let t=[],n=this.slots.filter(e=>e.lvl===5&&this.perk(by[e.id].perk)).map(e=>({k:`evo`,id:e.id,lvl:6}));for(let e of this.slots)e.lvl<5&&t.push({k:`up`,id:e.id,lvl:e.lvl+1,w:3.2});if(this.slots.length<4)for(let e of this.unlocked)this.slot(e)||t.push({k:`new`,id:e,lvl:1,w:this.slots.length<2?5:2.4});for(let e of Sy)this.perk(e.id)<5&&t.push({k:`perk`,id:e.id,lvl:this.perk(e.id)+1,w:this.slots.some(t=>t.lvl>=3&&t.lvl<6&&by[t.id].perk===e.id)&&!this.perk(e.id)?3.4:1.15});let r=n.slice(0,2);for(;r.length<e&&t.length;){let e=r.length===0&&t.some(e=>e.k!==`perk`),n=0;for(let r of t)e&&r.k===`perk`||(n+=r.w);let i=this.r(n),a=0;for(;a<t.length&&!(!(e&&t[a].k===`perk`)&&(i-=t[a].w)<=0);a++);r.push(t.splice(Math.min(a,t.length-1),1)[0])}return r.length||r.push({k:`heal`,id:`heal`,lvl:1}),r}choose(e,t=!0){e.k===`up`?this.slot(e.id).lvl++:e.k===`evo`?(this.slot(e.id).lvl=6,this.slot(e.id).scd=0,this.evos++,this.emit(`evo`,{id:e.id,x:this.p.x,y:this.p.y})):e.k===`new`?this.addWatch(e.id):e.k===`perk`?(this.perks[e.id]=e.lvl,e.id===`saphir`&&(this.p.max+=25,this.p.hp=Math.min(this.p.max,this.p.hp+25))):this.p.hp=this.p.max,t&&this.pendingLevels--,this.p.inv=Math.max(this.p.inv,.9),this.emit(`chosen`,{c:e})}xpNeed(){return Math.round(6+this.lvl*4.4+this.lvl*this.lvl*.72)}hitPlayer(e,t,n){let r=this.p,i=this.me,a=i.rs;if(r.inv>0||r.dashT>0||this.over>0||this.rewT>0||this.dead||this.bigT>0||i.down||i.out)return!1;if(a&&i.reve.bracelet===`or`&&i.shT<=0)return i.shT=10,r.inv=.9,this.emit(`shield`,{x:r.x,y:r.y}),!1;if(r.form&&(e*=.25),e*=(1-.09*this.perk(`etanche`))*(a?.res||1),r.hp-=e,r.inv=.65,this.hitHour=!0,r.flash=1,this.np<2?this.streak=0:this.streak>>=1,this.emit(`ouch`,{x:r.x,y:r.y,d:e}),a?.rip&&r.hp>0&&this.explode(r.x,r.y,5,60+this.hour*14,{w:`reve`,c:`#ff6a2a`,np:1}),r.hp<=0){if(this.players.some(e=>e!==i&&!e.down&&!e.out))r.hp=0,i.down=!0,i.rev=0,i.falls++,r.form=null,r.vx=r.vy=0,this.emit(`down`,{x:r.x,y:r.y});else if(this.rewinds>0){this.rewinds--;for(let e of this.players)e.out||(e.down=!1,e.p.hp=1,e.p.tp++);this.rewT=1.5,this.ebul.length=0,this.haz.length=0,this.emit(`rewind`)}else r.hp=0,this.dead=!0,this.emit(`dead`,{x:r.x,y:r.y})}return!0}windUp(e,t){e.down=!1,e.rev=0,e.p.hp=e.p.max*.45,e.p.inv=2.2,t&&(t.saves++,this.wound++),this.emit(`wound`,{x:e.p.x,y:e.p.y,q:e.i,by:t?t.i:-1})}stepDown(e){let t=this.me,n=0,r=null;for(let e of this.living)Math.hypot(e.p.x-t.p.x,e.p.y-t.p.y)<3.2&&(n++,r=e);t.near=n,t.rev=Math.max(0,t.rev+(n?e/2.4*(1+(n-1)*.5):-e*.15)),t.rev>=1&&this.windUp(t,r)}danger(e){for(let t of this.ebul)if(!t.mine){let n=e.x-t.x,r=e.y-t.y;if(n*n+r*r<7.5&&n*t.vx+r*t.vy>0)return!0}for(let t of this.enemies)if(!t.dead&&!(t.spawnT>0)&&!(t.frozen>0)&&(t.type===`pin`&&t.st===2||t.type===`alarm`&&t.st===1||t.type===`b3`&&t.st===2||t.type===`spring`&&t.z>0)&&Math.hypot(t.x-e.x,t.y-e.y)<t.r+3)return!0;for(let t of this.haz)if(t.k!==`beam`&&t.t<t.warn&&t.warn-t.t<.38&&Math.hypot(t.x-e.x,t.y-e.y)<t.r+.5)return!0;return!1}stepPlayer(e,t){let n=this.p,r=this.me.rs;n.inv-=e,n.flash=Math.max(0,n.flash-e*3),n.dashCd-=e,n.perf=Math.max(0,n.perf-e);let i=t.mx,a=t.my,o=Math.hypot(i,a);o>1&&(i/=o,a/=o),o>.15&&(n.dx=i/Math.hypot(i,a),n.dy=a/Math.hypot(i,a));let s=8.6*(1+.07*this.perk(`huile`))*(this.over>0?1.45:1)*(r?.spd||1)*(1+.02*this.fever);if(n.form&&(s*=n.form.k===`comet`?1.75:n.form.k===`ball`?1.3:1.1,n.form.t-=e,this.stepForm(e),n.form.t<=0&&(this.emit(`unform`,{x:n.x,y:n.y}),n.form=null,n.inv=.8)),t.dash&&n.dashCd<=0&&(n.dashT=.2,n.dashCd=1.7*.86**this.perk(`antichoc`)*(r?.dash||1),n.ddx=n.dx,n.ddy=n.dy,n.dashHit=[],this.emit(`dash`,{x:n.x,y:n.y,a:Math.atan2(n.dy,n.dx)}),this.ghost||(n.inv<.3&&this.danger(n)&&(this.perfects++,n.perf=2,n.inv=Math.max(n.inv,.5),n.dashCd*=.35,this.addTension(9),this.emit(`perfect`,{x:n.x,y:n.y})),r&&this.me.reve.bracelet===`feu`&&this.explode(n.x,n.y,4,46+this.hour*11,{w:`reve`,c:`#ff6a2a`,np:1}))),t.net){this.follow(n,t,e);return}if(n.dashT>0){if(n.dashT-=e,n.vx=n.ddx*30,n.vy=n.ddy*30,this.perk(`antichoc`))for(let e of this.near(n.x,n.y,1.6))n.dashHit.includes(e.id)||(n.dashHit.push(e.id),this.hurt(e,14+12*this.perk(`antichoc`),{push:12,pa:Math.atan2(e.y-n.y,e.x-n.x)}));n.dashT<=0&&(n.inv=Math.max(n.inv,.12))}else{let t=1-Math.exp(-e*(this.cx===`huile`?2.6:14));n.vx+=(i*s-n.vx)*t,n.vy+=(a*s-n.vy)*t}n.x+=n.vx*e,n.y+=n.vy*e;let c=Math.hypot(n.x,n.y);c>29&&(n.x*=29/c,n.y*=29/c),n.trT-=e,n.trT<=0&&(n.trT=vb,n.trail.push(n.x,n.y),n.trail.length>44&&n.trail.splice(0,2))}follow(e,t,n){if(e.dashT>0){if(e.dashT-=n,this.perk(`antichoc`))for(let t of this.near(e.x,e.y,1.6))e.dashHit.includes(t.id)||(e.dashHit.push(t.id),this.hurt(t,14+12*this.perk(`antichoc`),{push:12,pa:Math.atan2(t.y-e.y,t.x-e.x)}));e.dashT<=0&&(e.inv=Math.max(e.inv,.12))}if(t.tp!==e.tp){e.vx=e.vy=0;return}t.age+=n;let r=1-Math.exp(-n*24),i=Math.min(.15,t.age);e.vx=t.vx,e.vy=t.vy,e.x+=(t.x+t.vx*i-e.x)*r,e.y+=(t.y+t.vy*i-e.y)*r;let a=Math.hypot(e.x,e.y);a>29&&(e.x*=29/a,e.y*=29/a),e.trT-=n,e.trT<=0&&(e.trT=vb,e.trail.push(e.x,e.y),e.trail.length>44&&e.trail.splice(0,2))}stepForm(e){if(this.ghost)return;let t=this.p,n=t.form,r=n.pow;if(n.tick-=e,n.k===`ball`)for(let e of this.near(t.x,t.y,1.9))e.ballCd>this.time||(e.ballCd=this.time+.3,this.hurt(e,55*r,{w:`metamorphe`,push:20,pa:Math.atan2(e.y-t.y,e.x-t.x)}),this.emit(`crush`,{x:e.x,y:e.y}));else if(n.k===`tesla`&&n.tick<=0){n.tick=.13;let e=t.x,i=t.y,a=[];for(let t=0;t<5;t++){let n=this.nearest(e,i,t?7:12,e=>!a.includes(e));if(!n)break;a.push(n),this.line(e,i,n.x,n.y,.35,`#c8ff7a`,.16,1),e=n.x,i=n.y,this.zap(n,17*r)}this.emit(`zap`,{x:t.x,y:t.y})}else if(n.k===`comet`&&n.tick<=0){n.tick=.07,this.zone({k:`fire`,x:t.x,y:t.y,r:1.5,t:0,life:1.7,dmg:11*r,tick:0});for(let e of this.near(t.x,t.y,1.7))this.hurt(e,20*r,{w:`metamorphe`,push:9,pa:Math.atan2(e.y-t.y,e.x-t.x)})}}zap(e,t){let n=e.wet>0;if(this.hurt(e,t,{w:`metamorphe`,push:1,pa:this.r(_b)}),n){e.wet=0,this.combo(`circuit`,e.x,e.y);let n=0;for(let r of this.near(e.x,e.y,7*this.area))r===e||n>5||(n++,this.line(e.x,e.y,r.x,r.y,.3,`#c8ff7a`,.2,1),r.wet=0,this.hurt(r,t*1.5,{w:`metamorphe`}))}}step(e,t){if(this.dead)return;let n=Array.isArray(t)?t:[t],r=this.players[this.local];if(this.me=r,this.time+=e,this.mkT>0&&(this.mkT-=e)<=0&&(this.mk>=5&&(this.emit(`multi`,{n:this.mk,x:this.mkx,y:this.mky,q:this.mkq}),this.addTension(Math.min(8,this.mk*.4))),this.mk=0),this.rewT>0){this.stepRewind(e);return}let i=this.over>0;if(i||(this.clock+=e,this.boss||(this.hourT+=e,this.hourT>=40&&this.nextHour())),this.streakT>0&&!i&&(this.streakT-=e,this.streakT<=0&&(this.streak=0)),this.np>1){let e=this.living;for(let t of this.players)t.link=!t.down&&!t.out&&e.some(e=>e!==t&&Math.hypot(e.p.x-t.p.x,e.p.y-t.p.y)<4.2)?1:0}for(let t of this.players)t.out||(this.me=t,t.down?this.stepDown(e):this.stepMe(e,n[t.i]||Sb,i));if(this.me=r,this.stepShots(e),this.stepZones(e),this.me=r,i?(this.over-=e,this.over<=0&&this.release()):(this.stepEnemies(e),this.stepBullets(e),this.stepHaz(e),this.me=r,this.director(e)),!i){for(let t of this.enemies)if(t.stored>0&&!t.dead&&(t.relT-=e,t.relT<=0)){let e=t.stored;t.stored=0,this.me=this.players[t.sq||0],this.emit(`pop`,{x:t.x,y:t.y,r:t.r}),this.applyDmg(t,e,!0,{})}}this.stepPicks(e),this.me=r,this.enemies=this.enemies.filter(e=>!e.dead)}stepMe(e,t,n){n||(this.turboT=Math.max(0,this.turboT-e),this.bigT>0&&(this.bigT-=e)<=0&&(this.bigT=0,this.p.inv=1,this.emit(`small`,{x:this.p.x,y:this.p.y}))),this.stepPlayer(e,t);let r=this.p;if(this.me.rs&&c3(this,e,n),this.bigT>0&&!n)for(let e of this.near(r.x,r.y,2.7))e.ballCd>this.time||(e.ballCd=this.time+.25,this.hurt(e,e.boss?60+this.hour*10:90+this.hour*45,{push:24,pa:Math.atan2(e.y-r.y,e.x-r.x)}),this.emit(`crush`,{x:e.x,y:e.y}));t.over&&this.tension>=100&&this.over<=0&&(this.tension=0,this.over=this.overMax=3+.4*this.perk(`reserve`),this.emit(`over`,{x:r.x,y:r.y})),t.swap>=0&&t.swap<this.slots.length&&t.swap!==this.active&&(this.active=t.swap,this.emit(`swap`,{i:t.swap}));let i=this.nearest(r.x,r.y,22),a=t.aim,o=a!=null;o||(a=i?Math.atan2(i.y-r.y,i.x-r.x):Math.atan2(r.dy,r.dx)),r.a+=yb(r.a,a)*(1-Math.exp(-e*22));for(let s=0;s<this.slots.length;s++){let c=this.slots[s],l=s===this.active;if(c.cd-=e*this.rate*(l?1:.5)*(n?1.5:1),c.scd-=e,c.open=Math.max(0,c.open-e),c.cd<=0){let e=a,n=o?t.fire:!!i;if(!l){let t=this.nearest(r.x,r.y,17);n=!!t,t&&(e=Math.atan2(t.y-r.y,t.x-r.x))}c.cd=n?Math.max(c.cd,-.03)+lb(this,c,e,l):0}}let s=this.slots[this.active];t.special&&s.scd<=0&&(s.scd=s.smax=xy[s.id].scd*.9**this.perk(`complic`)*(this.me.rs?.scd||1),this.emit(`special`,{id:s.id,x:r.x,y:r.y}),db(this,s,a))}release(){this.over=0;let e=this.p;this.emit(`release`,{x:e.x,y:e.y});for(let{p:e}of this.players)e.inv=Math.max(e.inv,.7),this.ebul=this.ebul.filter(t=>(t.x-e.x)**2+(t.y-e.y)**2>64);for(let t of this.enemies)t.relT=.05+Math.hypot(t.x-e.x,t.y-e.y)*.022}stepRewind(e){this.rewT-=e;let t=t=>{if(t.trT=0,t.trail.length>=2){let n=t.trail.length,r=t.trail[n-2],i=t.trail[n-1],a=Math.hypot(r-t.x,i-t.y),o=e*32;a<o||a<.05?(t.x=r,t.y=i,t.trail.splice(n-2,2)):(t.x+=(r-t.x)/a*o,t.y+=(i-t.y)/a*o)}};for(let{p:n}of this.players)t(n),n.hp=Math.min(n.max*.6,n.hp+n.max*.6*e/1.4);for(let e of this.enemies)t(e);if(this.rewT<=0){this.tension=100;for(let e of this.players){if(e.out)continue;let t=e.p;t.inv=1.8,t.tp++,this.emit(`rewound`,{x:t.x,y:t.y,q:e.i});for(let e of this.near(t.x,t.y,9))if(!e.boss){let n=Math.atan2(e.y-t.y,e.x-t.x);e.kx+=Math.cos(n)*26,e.ky+=Math.sin(n)*26}}}}stepEnemies(e){let t=this.zones.find(e=>e.k===`decoy`),n=this.enemies;for(let r of n){let n=this.me=this.closest(r.x,r.y),i=n.p;if(r.flash=Math.max(0,r.flash-e*6),r.spawnT>0){r.spawnT-=e;continue}if(r.frzCd>0&&(r.frzCd-=e),r.mark>0&&(r.mark-=e),r.wet>0&&(r.wet-=e),r.slow>0&&(r.slow-=e),r.haste>0&&(r.haste-=e),r.flung>0&&(r.flung-=e),r.tiny>0&&(r.tiny-=e,r.tiny<=0&&(r.r=r.r0,r.youth=0)),r.rust>0){if(r.rustT-=e,r.rtick=(r.rtick||0)-e,r.rtick<=0&&r.rust>=.5){r.rtick=.5;let e=this.best(`patine`)?.lvl||1;if(this.hurt(r,(2.2+r.rust*2.1)*(e>=3?1.5:1)*(1+this.hour*.06),{dot:1,w:`patine`}),r.dead)continue}r.rustT<=0&&(r.rust=Math.max(0,r.rust-e*2))}for(let t of r.bombs){t.t-=e;let n=Math.ceil(t.t*3.4);n!==t.n&&(t.n=n,this.emit(`beep`,{x:r.x,y:r.y,n}))}if(r.bombs.length&&r.bombs[0].t<=0){let e=r.bombs.shift();if(this.me=this.players[e.q||0],this.explode(r.x,r.y,e.r,e.dmg,{w:`detonante`,c:`#ff7a3c`}),e.twice&&this.zone({k:`after`,x:r.x,y:r.y,r:1,t:0,life:.3,dmg:e.dmg*1.3,R:e.r*1.35}),e.mini)for(let t=0;t<3;t++)this.shot(`mini`,r.x,r.y,this.r(_b),11,{dmg:e.dmg*.35,life:.5,r:.3,boom:1.7,w:`detonante`,skip:r.id});if(this.me=n,r.dead)continue}let a=Math.exp(-e*(r.flung>0?1.5:5));if(r.x+=r.kx*e,r.y+=r.ky*e,r.kx*=a,r.ky*=a,r.flung>0)for(let e of this.near(r.x,r.y,.5))e!==r&&!(e.flung>0)&&!(e.flCd>this.time)&&(e.flCd=this.time+.3,this.hurt(e,32+this.hour*5,{w:`jouvence`,push:8,pa:Math.atan2(r.ky,r.kx)}));if(r.rew>0){r.rew-=e;let t=r.trail.length;if(t>=2){let n=r.trail[t-2],i=r.trail[t-1],a=Math.hypot(n-r.x,i-r.y),o=e*15;a<o?(r.x=n,r.y=i,r.trail.splice(t-2,2)):(r.x+=(n-r.x)/a*o,r.y+=(i-r.y)/a*o)}r.ph-=e*8,r.rew<=0&&this.hurt(r,45+this.hour*4,{w:`retrograde`});continue}if(r.frozen>0){r.frozen-=e;continue}if(r.sleep>0){r.sleep-=e;continue}if(r.stun>0){r.stun-=e;continue}r.trT-=e,r.trT<=0&&(r.trT=vb,r.trail.push(r.x,r.y),r.trail.length>44&&r.trail.splice(0,2));let o=t&&!r.boss?t:i,s=o.x-r.x,c=o.y-r.y,l=Math.hypot(s,c)||1,u=Math.atan2(c,s),d=r.spd*(1-Math.min(.55,r.rust*.11))*(r.slow>0?.45:1)*(r.haste>0?1.45:1),f=e*d/(r.spd||1);if(r.type===`pile`){r.ph+=e*1.5;continue}if(r.boss)hb(this,r,e,s,c,l,u);else if(r.tiny>0){let t=this.best(`jouvence`)?.lvl>=4?-.7:.8;r.x+=s/l*d*t*e,r.y+=c/l*d*t*e,r.a=u,r.ph+=e*12}else this.ai(r,f||e,e,d,s/l,c/l,l,u);let p=r.r+i.r;if((i.x-r.x)**2+(i.y-r.y)**2<p*p&&r.z<1&&!n.down){if(r.tiny>0)this.crushed++,this.emit(`squish`,{x:r.x,y:r.y}),this.hurt(r,r.hp+1,{w:this.slot(`jouvence`)?`jouvence`:void 0,np:1}),this.addTension(1),this.slot(`jouvence`)?.lvl>=6&&this.explode(r.x,r.y,2.6,45+this.hour*8,{w:`jouvence`,c:`#ff8fd0`,mini:1}),this.slot(`jouvence`)?.lvl>=5&&(i.hp=Math.min(i.max,i.hp+1.5));else if(this.hitPlayer(r.dmg,r.x,r.y)&&!r.boss){let e=Math.atan2(r.y-i.y,r.x-i.x);r.kx+=Math.cos(e)*14,r.ky+=Math.sin(e)*14}}let m=Math.hypot(r.x,r.y),h=30-r.r;m>h&&(r.x*=h/m,r.y*=h/m)}for(let e=0;e<n.length;e++){let t=n[e];if(!(t.dead||t.spawnT>0))for(let r=e+1;r<n.length;r++){let e=n[r],i=e.x-t.x,a=(t.r+e.r)*.95;if(i>a||i<-a)continue;let o=e.y-t.y;if(o>a||o<-a||e.dead||e.spawnT>0)continue;let s=i*i+o*o;if(s<a*a&&s>1e-5){let n=Math.sqrt(s),r=(a-n)*.35,c=t.boss?0:e.boss?1:e.r/(t.r+e.r),l=e.boss?0:t.boss?1:t.r/(t.r+e.r);t.x-=i/n*r*c*2,t.y-=o/n*r*c*2,e.x+=i/n*r*l*2,e.y+=o/n*r*l*2}}}}ai(e,t,n,r,i,a,o,s){let c=(t=1)=>{e.x+=i*r*t*n,e.y+=a*r*t*n};switch(e.t-=t,e.type){case`gear`:e.a+=yb(e.a,s)*Math.min(1,n*5),e.x+=Math.cos(e.a)*r*n,e.y+=Math.sin(e.a)*r*n,e.ph+=r*n/e.r;break;case`barrel`:c(),e.a=s,e.ph+=n*1.4;break;case`spring`:if(e.st===0){if(e.z=0,e.a=s,e.t<=0){e.st=1,e.t=.62;let t=Math.min(o,5.2);e.jx=i*t/.62,e.jy=a*t/.62}}else{e.x+=e.jx*t,e.y+=e.jy*t;let n=1-e.t/.62;e.z=Math.max(0,Math.sin(n*Math.PI)*2.3),e.t<=0&&(e.st=0,e.z=0,e.t=.5+this.r(.5),this.emit(`land`,{x:e.x,y:e.y}))}break;case`pin`:e.st===0?(e.a+=yb(e.a,s)*Math.min(1,n*7),o>7.5?c():e.t<=0&&(e.st=1,e.t=.6)):e.st===1?(e.a+=yb(e.a,s)*Math.min(1,n*3),e.t<=0&&(e.st=2,e.t=.42,this.emit(`charge`,{x:e.x,y:e.y}))):(e.x+=Math.cos(e.a)*25*t,e.y+=Math.sin(e.a)*25*t,e.t<=0&&(e.st=0,e.t=1.1+this.r(.6)));break;case`alarm`:if(e.a=s,e.st===0)c(),e.ph+=n*6,o<2.6&&(e.st=1,e.t=.72,this.emit(`ring`,{x:e.x,y:e.y}));else if(e.t<=0){this.emit(`boom`,{x:e.x,y:e.y,r:3.3,foe:1}),e.dead=!0,this.kills++;let t=this.me;for(let t of this.players)(t.p.x-e.x)**2+(t.p.y-e.y)**2<3.6**2&&(this.me=t,this.hitPlayer(e.dmg,e.x,e.y));this.me=t;for(let t of this.near(e.x,e.y,3.3))this.hurt(t,60,{push:8,pa:Math.atan2(t.y-e.y,t.x-e.x)});this.drop(e.x,e.y,`xp`,e.xp,2)}break;case`quartz`:if(e.a=s,e.ph+=n*1.5,o>11?c():o<7?c(-.8):(e.x+=-a*r*.6*n,e.y+=i*r*.6*n),e.st===0&&e.t<=0)e.st=1,e.t=.55;else if(e.st===1&&e.t<=0){let t=e.elite?7:this.hour>=8?3:1;for(let n=0;n<t;n++)this.bullet(e.x,e.y,s+(n-(t-1)/2)*.24,8.5,e.dmg);this.emit(`shoot`,{x:e.x,y:e.y}),e.st=0,e.t=2.3+this.r(1)}break;case`glass`:if(e.a=s,o>9?c():o<6&&c(-.7),e.ph+=n,e.t<=0){e.t=2.6,e.st2=1,this.emit(`aura`,{x:e.x,y:e.y,r:7});for(let t of this.near(e.x,e.y,7))t!==e&&!t.boss&&(t.haste=2.4,t.hp=Math.min(t.max,t.hp+t.max*.12))}e.st2=Math.max(0,e.st2-n*2)}}stepShots(e){let t=this.enemies;for(let n of this.shots){if(n.t+=e,n.life-=e,this.me=this.players[n.q],n.k===`seek`&&n.t>.08){let t=this.nearest(n.x,n.y,12,e=>!n.hit.includes(e.id));if(t){let r=Math.hypot(n.vx,n.vy),i=Math.atan2(n.vy,n.vx)+Math.max(-1,Math.min(1,yb(Math.atan2(n.vy,n.vx),Math.atan2(t.y-n.y,t.x-n.x))))*Math.min(1,e*11);n.vx=Math.cos(i)*r,n.vy=Math.sin(i)*r}}if(n.k===`slash`&&(n.r=Math.min(n.rmax,n.r+e*4.5)),n.orbit){if(n.orbit.t-=e,n.orbit.a+=e*7,n.orbit.d=Math.min(4.2,n.orbit.d+e*14),n.x=this.p.x+Math.cos(n.orbit.a)*n.orbit.d,n.y=this.p.y+Math.sin(n.orbit.a)*n.orbit.d,n.hit.length=n.t%.35<e?0:n.hit.length,n.orbit.t<=0){let e=n.orbit.a;n.vx=Math.cos(e)*24,n.vy=Math.sin(e)*24,n.orbit=null,n.life=1.6,n.hit.length=0}}else n.x+=n.vx*e,n.y+=n.vy*e;if(n.k===`wave`&&(n.r=Math.min(n.rmax,n.r+e*5),n.back))for(let e of this.ebul)!e.mine&&(e.x-n.x)**2+(e.y-n.y)**2<(n.r+.6)**2&&(e.vx*=-1.5,e.vy*=-1.5,e.mine=!0,e.life=4);if(n.k===`disc`&&n.perm&&n.orbit&&(n.life=9,n.orbit.t=9,n.orbit.d=Math.min(4.6,n.orbit.d)),n.k===`bubble`){n.vx*=1-e*.7,n.vy*=1-e*.7;for(let t of this.near(n.x,n.y,n.r+.7))!t.boss&&this.over<=0&&(t.x+=(n.x-t.x)*e*4+n.vx*e*.8,t.y+=(n.y-t.y)*e*4+n.vy*e*.8,t.slow=.6,t.wet=5)}let r=Math.hypot(n.x,n.y);if(r>29.7){if(n.k===`disc`&&n.bounce>0){let e=n.x/r,t=n.y/r,i=n.vx*e+n.vy*t;i>0&&(n.vx-=2*i*e,n.vy-=2*i*t,n.bounce--,n.hit.length=0,this.emit(`clink`,{x:n.x,y:n.y}))}else n.life=0}if(n.life>0)for(let e of t){if(e.dead||e.spawnT>0)continue;let t=e.x-n.x,r=e.y-n.y,i=e.r+n.r;if(!(t*t+r*r>i*i)&&!n.hit.includes(e.id)&&(n.hit.push(e.id),this.shotHit(n,e),n.life<=0))break}n.life<=0&&!n.done&&(n.done=!0,this.shotEnd(n))}this.shots=this.shots.filter(e=>e.life>0)}shotHit(e,t){let n=Math.atan2(e.vy,e.vx),r={w:e.w,push:e.push||0,pa:n};switch(e.k){case`needle`:{this.hurt(t,e.dmg,{...r,push:2}),this.hitN++;let n=this.slot(`emeraude`)?.lvl||1;this.hitN%(n>=6?2:n>=3?3:5)==0&&this.freeze(t,n>=5?3:1.6);break}case`disc`:{let i=e.dmg;if(t.rust>=1){i*=2.2,this.combo(`grippage`,t.x,t.y);for(let e of this.near(t.x,t.y,3))e!==t&&this.rust(e,1)}if(this.hurt(t,i,{...r,push:3}),this.emit(`clink`,{x:t.x,y:t.y}),e.orbit)return;if(e.bounce--<=0){e.life=0;return}let a=this.nearest(e.x,e.y,10,n=>n!==t&&!e.hit.includes(n.id)),o=Math.hypot(e.vx,e.vy),s=a?Math.atan2(a.y-e.y,a.x-e.x):n+Math.PI+this.r(-.8,.8);e.vx=Math.cos(s)*o,e.vy=Math.sin(s)*o,e.hit.length>3&&e.hit.shift(),e.life=Math.max(e.life,.7);return}case`limpet`:t.bombs.push({q:this.me.i,t:.88,n:3,dmg:e.dmg,r:e.boom,mini:e.mini,twice:e.twice}),this.hurt(t,e.dmg*.15,{...r,push:3}),this.emit(`stick`,{x:t.x,y:t.y}),e.life=0;return;case`star`:this.hurt(t,e.dmg,{...r,push:2});return;case`mini`:case`orb`:e.life=0;return;case`puff`:this.hurt(t,e.dmg,{w:e.w,dot:1}),this.rust(t,.45);return;case`plasma`:t.wet>0?this.zap(t,e.dmg):this.hurt(t,e.dmg,{...r,push:2});break;case`bubble`:this.hurt(t,e.dmg,{w:e.w,nosleep:0}),t.wet=5;return;default:this.hurt(t,e.dmg,r)}e.pierce--<=0&&(e.life=0)}shotEnd(e){if(e.k===`star`)this.plantStar(e.x,e.y);else if(e.k===`orb`){let t=e.boom*this.area;this.emit(`orb`,{x:e.x,y:e.y,r:t});let n=this.slot(`jouvence`)?.lvl||1;for(let r of this.near(e.x,e.y,t))this.hurt(r,e.dmg,{w:`jouvence`,push:2,pa:Math.atan2(r.y-e.y,r.x-e.x)}),r.youth+=n>=3?2:1,r.youth>=(r.elite?4:2)&&!r.dead&&this.shrink(r,5+n)}else e.k===`mini`?this.explode(e.x,e.y,e.boom,e.dmg,{w:e.w,mini:1}):e.k===`medal`&&e.plant?this.addTurret(e.x,e.y):e.k===`bubble`&&e.pop?(this.explode(e.x,e.y,2.6,e.dmg*1.6,{w:e.w,c:`#4d9bff`}),e.well&&this.zones.filter(e=>e.k===`well`).length<4&&this.zone({k:`well`,x:e.x,y:e.y,r:4.6*this.area,t:0,life:1.5,tick:0,dmg:e.dmg*.14})):this.emit(`fizz`,{x:e.x,y:e.y,k:e.k})}plantStar(e,t,n){let r=this.slot(`etoilee`)?.lvl||1,i=r>=6?9:r>=2?6:5,a=this.zones.filter(e=>e.k===`star`&&e.q===this.me.i&&!e.free&&e.life>.05);!n&&a.length>=i&&(a[0].life=.01);let o=Math.hypot(e,t);o>29&&(e*=29/o,t*=29/o),this.zone({k:`star`,x:e,y:t,r:.6,t:0,life:n?5.5:6,tick:0,free:n,id:this.uid++}),this.emit(`star`,{x:e,y:t})}stepStars(e){if(this.starT=(this.starT||0)-e,this.starT>0)return;this.starT=.1;let t=this.zones.filter(e=>e.k===`star`&&e.q===this.me.i&&e.life>0);if(this.links=[],t.length<2)return;let n=this.slot(`etoilee`)?.lvl||1,r=(3.4+.8*n)*(n>=4?2:1)*(1+this.hour*.05),i=n>=6&&t.length>2;if(i){let e=0,n=0;for(let r of t)e+=r.x,n+=r.y;e/=t.length,n/=t.length,t.sort((t,r)=>Math.atan2(t.y-n,t.x-e)-Math.atan2(r.y-n,r.x-e))}let a=new Set;for(let e=+!i;e<t.length;e++){let n=t[e],o=t[(e||t.length)-1],s=o.x-n.x,c=o.y-n.y,l=Math.hypot(s,c);if(!(l<.5||!i&&l>13)){this.links.push([n.x,n.y,o.x,o.y]);for(let e of this.enemies){if(e.dead||e.spawnT>0||a.has(e))continue;let t=Math.max(0,Math.min(1,((e.x-n.x)*s+(e.y-n.y)*c)/(l*l)));(n.x+s*t-e.x)**2+(n.y+c*t-e.y)**2<(e.r+.25)**2&&(a.add(e),e.slow=Math.max(e.slow,.25),this.hurt(e,r,{w:`etoilee`,dot:e.sleep>0?0:1}))}}}if(i)for(let e of this.enemies){if(e.dead||e.spawnT>0||a.has(e))continue;let n=!1;for(let r=0,i=t.length-1;r<t.length;i=r++)t[r].y>e.y!=t[i].y>e.y&&e.x<(t[i].x-t[r].x)*(e.y-t[r].y)/(t[i].y-t[r].y)+t[r].x&&(n=!n);n&&this.hurt(e,r*.8,{w:`etoilee`,dot:1})}}stepRing(e,t){let n=this.p;if(e.delay>0){e.delay-=t,e.t=0;return}e.on||(e.on=1,e.follow&&(e.x=n.x,e.y=n.y),this.emit(`alarm`,{x:e.x,y:e.y,r:e.rmax,big:e.big})),e.r+=e.spd*t;let r=this.slot(`vibrante`)?.lvl||1;for(let t of this.near(e.x,e.y,e.r)){if(e.seen.includes(t.id))continue;e.seen.push(t.id);let n=Math.atan2(t.y-e.y,t.x-e.x);t.sleep>0?(t.sleep=0,this.combo(`reveil`,t.x,t.y),this.hurt(t,e.dmg*3.5,{w:`vibrante`,push:e.push,pa:n}),this.explode(t.x,t.y,3.2,e.dmg*1.6,{w:`vibrante`,c:`#e05bff`})):this.hurt(t,e.dmg,{w:`vibrante`,push:e.push,pa:n}),t.dead||(t.slow=Math.max(t.slow,.8),e.stun&&!t.boss&&(t.stun=Math.max(t.stun||0,e.stun)))}for(let t of this.zones)t.k===`star`&&!t.rung&&t.life>.05&&Math.hypot(t.x-e.x,t.y-e.y)<e.r&&(t.rung=1,t.life=.01,this.combo(`ciel`,t.x,t.y),this.explode(t.x,t.y,3.4,26+this.hour*4+r*6,{w:`etoilee`,c:`#5f7dff`}));e.clear&&(this.ebul=this.ebul.filter(t=>t.mine||Math.hypot(t.x-e.x,t.y-e.y)>e.r)),e.r>=e.rmax&&(e.life=0)}addTurret(e,t,n){let r=this.slot(`medaillee`)?.lvl||1,i=r>=6?8:r>=5?5:r>=2?3:2,a=this.zones.filter(e=>e.k===`turret`&&e.q===this.me.i&&!e.free);!n&&a.length>=i&&(a[0].life=0);let o=Math.hypot(e,t);o>28&&(e*=28/o,t*=28/o),this.zone({k:`turret`,x:e,y:t,r:.8,t:0,life:n?8:11,tick:.3,a:0,free:n,n:this.r(3)|0}),this.emit(`deploy`,{x:e,y:t})}stepZones(e){for(let t of this.players)this.me=t,this.stepStars(e);for(let t of[...this.zones]){this.me=this.players[t.q];let n=this.p;if(t.t+=e,t.life-=e,t.tick=(t.tick||0)-e,t.k===`ring`)this.stepRing(t,e);else if(t.k===`star`)t.life<=0&&!t.rung&&(this.slot(`etoilee`)?.lvl||1)>=5&&(t.rung=1,this.explode(t.x,t.y,2.8,30+this.hour*4,{w:`etoilee`,c:`#5f7dff`,mini:1}));else if(t.k===`fall`)t.life<=0&&(this.explode(t.x,t.y,t.lone?2.5:2.9,t.dmg,{w:t.w||`etoilee`,c:`#5f7dff`,np:1}),t.lone||this.plantStar(t.x,t.y,!0));else if(t.k===`aig`){if(this.me.down||this.me.out){t.life=0;continue}t.x=n.x,t.y=n.y,t.a+=t.spin*e;for(let e=0;e<t.n;e++){let n=t.a+e/t.n*_b,r=Math.cos(n),i=Math.sin(n),a=(e,n,a)=>{let o=e-t.x,s=n-t.y,c=o*r+s*i;return c>0&&c<t.len+a&&Math.abs(-o*i+s*r)<a+.42};for(let e of this.enemies)!e.dead&&!(e.spawnT>0)&&!((e.agCd||0)>this.time)&&a(e.x,e.y,e.r)&&(e.agCd=this.time+.24,this.hurt(e,t.dmg,{w:`reve`,push:7,pa:n+Math.PI/2}));for(let e of this.ebul)!e.mine&&a(e.x,e.y,.3)&&(e.life=0,this.emit(`clink`,{x:e.x,y:e.y}))}}else if(t.k===`storm`){if(t.x=n.x,t.y=n.y,t.tick<=0){t.tick=.13;let e=this.near(n.x,n.y,t.r),r=e[this.r(e.length)|0];if(r){this.emit(`bolt`,{x:r.x,y:r.y});for(let e of this.near(r.x,r.y,1.7))this.hurt(e,t.dmg,{w:`reve`,push:3,pa:Math.atan2(e.y-n.y,e.x-n.x)})}}}else if(t.k===`trait`){if(t.tick<=0){t.tick=.35;for(let e of this.near(t.x,t.y,t.r))this.hurt(e,t.dmg,{w:`reve`,dot:1})}}else if(t.k===`after`)t.life<=0&&this.explode(t.x,t.y,t.R,t.dmg,{w:`detonante`,c:`#ffb03c`});else if(t.k===`well`){if(this.over<=0)for(let n of this.near(t.x,t.y,t.r)){let r=t.x-n.x,i=t.y-n.y,a=Math.hypot(r,i)||1,o=(n.boss?.6:9)*e;a>.6&&(n.x+=r/a*o-i/a*o*.7,n.y+=i/a*o+r/a*o*.7),n.wet=5,n.slow=.3}if(t.tick<=0){t.tick=.25;for(let e of this.near(t.x,t.y,t.r*.7))this.hurt(e,t.dmg,{w:t.w||`abyssale`,dot:1})}if(t.life<=0){let e=t.dmg*14;t.k=`x`,this.explode(t.x,t.y,t.r*.95,e,{w:t.w||`abyssale`,c:`#4d9bff`,np:1})}}else if(t.k===`turret`){if(t.tick<=0&&t.t>.3){let e=this.nearest(t.x,t.y,12),n=this.slot(`medaillee`)?.lvl||1;t.tick=n>=3?.24:.38,e&&(t.a=Math.atan2(e.y-t.y,e.x-t.x),this.shot(`coin`,t.x,t.y,t.a,24,{dmg:(6+1.3*n)*(n>=4?1.4:1),life:.7,r:.3,w:`medaillee`,push:2}),n>=6&&this.shot(`coin`,t.x,t.y,t.a+Math.PI,24,{dmg:18,life:.7,r:.3,w:`medaillee`,push:2}))}}else if(t.k===`fire`){if(t.tick<=0){t.tick=.3;for(let e of this.near(t.x,t.y,t.r))this.hurt(e,t.dmg,{w:t.w||`metamorphe`,dot:1})}}else if(t.k===`decoy`)t.life<=0&&(t.k=`x`,this.explode(t.x,t.y,7,t.dmg,{w:`agent`,c:`#a58bff`}));else if(t.k===`sun`&&(t.x=n.x,t.y=n.y,t.a+=e*t.spin,t.tick<=0)){t.tick=.06;for(let e=0;e<2;e++)this.beam(n.x,n.y,t.a+e*Math.PI,26,1.1,t.dmg,t.w||`solaire`,t.c||`#ffe9a0`,.09,5)}}this.zones=this.zones.filter(e=>e.life>0&&e.k!==`x`)}beam(e,t,n,r,i,a,o,s,c=.1,l=0){let u=Math.cos(n),d=Math.sin(n);this.line(e+u*.9,t+d*.9,e+u*r,t+d*r,i,s,c);let f=!1;for(let s of this.enemies){if(s.dead||s.spawnT>0)continue;let p=s.x-e,m=s.y-t,h=p*u+m*d;if(!(h<0||h>r+s.r)&&!(Math.abs(-p*d+m*u)>s.r+i*.5)&&(this.hurt(s,a,{w:o,dot:s.sleep>0?0:1,push:l,pa:n}),s.frozen>0&&!f)){f=!0,this.prT>this.time||(this.prT=this.time+.8,this.combo(`prisme`,s.x,s.y));let e=0;for(let t of this.near(s.x,s.y,9))t===s||e>=3||(e++,this.line(s.x,s.y,t.x,t.y,i*.6,[`#ff9ad5`,`#8affc1`,`#8ac7ff`][e-1],c),this.hurt(t,a*1.2,{w:o,dot:1}))}}}stepBullets(e){for(let t of this.ebul)if(t.x+=t.vx*e,t.y+=t.vy*e,t.life-=e,t.x*t.x+t.y*t.y>900&&(t.life=0),t.mine){for(let e of this.enemies)if(!e.dead&&!(e.spawnT>0)&&(e.x-t.x)**2+(e.y-t.y)**2<(e.r+.5)**2){this.hurt(e,30+this.hour*4,{w:`retrograde`}),t.life=0;break}}else for(let e of this.players){let n=e.p;if((n.x-t.x)**2+(n.y-t.y)**2<(n.r*.75+t.r)**2&&n.dashT<=0&&(this.me=e,this.hitPlayer(t.dmg,t.x,t.y))){t.life=0;break}}this.ebul=this.ebul.filter(e=>e.life>0)}stepHaz(e){let t=e=>{for(let t of this.players)!t.down&&!t.out&&(this.me=t,e(t.p))};for(let n of this.haz){n.t+=e;let r=n.t>=n.warn;if(n.k===`beam`){if(n.src){if(n.src.dead){n.life=-9;continue}if(n.x=n.src.x,n.y=n.src.y,n.src.frozen>0){n.t-=e;continue}}if(r){n.a+=n.spin*e,n.life-=e,n.on||(n.on=1,this.emit(`laser`,{x:n.x,y:n.y}));let r=Math.cos(n.a),i=Math.sin(n.a);t(e=>{let t=e.x-n.x,a=e.y-n.y,o=t*r+a*i;o>0&&o<n.len&&Math.abs(-t*i+a*r)<n.w*.5+e.r*.6&&this.hitPlayer(n.dmg,e.x,e.y)})}else n.a+=n.spin*e*.35}else r&&(n.life=-9,n.k===`blast`?(this.emit(`boom`,{x:n.x,y:n.y,r:n.r,foe:1}),t(e=>{Math.hypot(e.x-n.x,e.y-n.y)<n.r+e.r*.4&&this.hitPlayer(n.dmg,n.x,n.y)})):n.k===`sector`&&(this.emit(`slam`,{x:n.x,y:n.y,r:n.r,a:n.a,ha:n.ha}),t(e=>{let t=e.x-n.x,r=e.y-n.y;Math.hypot(t,r)<n.r&&Math.abs(yb(n.a,Math.atan2(r,t)))<n.ha&&this.hitPlayer(n.dmg,n.x,n.y)})))}this.haz=this.haz.filter(e=>e.life>0)}stepPicks(e){let t=this.players.map(e=>2.6*(1+.4*(e.perks.aimant||0))*(1+.2*(e.forge.mag||0)));for(let n of this.picks){let r=this.me=this.closest(n.x,n.y),i=r.p,a=t[r.i];n.t+=e;let o=i.x-n.x,s=i.y-n.y,c=Math.hypot(o,s)||1;if(n.k===`bonus`||n.k===`part`?c<3&&n.t>.5:(c<a||n.mag)&&n.t>.25)n.mag=!0,n.sp=Math.min(40,(n.sp||4)+e*55),n.x+=o/c*n.sp*e,n.y+=s/c*n.sp*e,c<.9+n.sp*e&&(n.got=!0,this.take(n));else{n.x+=n.vx*e,n.y+=n.vy*e;let t=Math.exp(-e*5);n.vx*=t,n.vy*=t;let r=Math.hypot(n.x,n.y);r>29&&(n.x*=29/r,n.y*=29/r)}}this.picks=this.picks.filter(e=>!e.got)}take(e){if(this.emit(`take`,{k:e.k,x:e.x,y:e.y}),e.k===`xp`)for(this.xp+=e.v;this.xp>=this.xpNeed();){this.xp-=this.xpNeed(),this.lvl++,this.pendingLevels++;let e=this.p;this.emit(`level`,{l:this.lvl,x:e.x,y:e.y});for(let t of this.near(e.x,e.y,5))if(!t.boss&&t.type!==`pile`){let n=Math.atan2(t.y-e.y,t.x-e.x);t.kx+=Math.cos(n)*15,t.ky+=Math.sin(n)*15}}else if(e.k===`part`)for(let e of this.players){if(!e.miss)continue;let t=i3(e.miss,this.rng2);t?(e.miss.splice(e.miss.indexOf(t),1),e.found.push(t),this.emit(`gotpart`,{id:t,x:e.p.x,y:e.p.y,q:e.i})):e.i===this.me.i&&(this.rubis+=10,this.emit(`gotpart`,{id:null,x:e.p.x,y:e.p.y,q:e.i}))}else if(e.k===`bonus`){let t=this.p;if(this.emit(`gotbonus`,{v:e.v,x:t.x,y:t.y}),e.v===`geant`)this.bigT=7;else if(e.v===`turbo`)this.turboT=7;else for(let e of this.near(t.x,t.y,40))e.type!==`pile`&&(this.hurt(e,90+this.hour*32,{push:16,pa:Math.atan2(e.y-t.y,e.x-t.x)}),!e.dead&&!e.boss&&(e.stun=1.5))}else if(e.k===`heal`)for(let t of this.living)t.p.hp=Math.min(t.p.max,t.p.hp+e.v*(t===this.me?1:.6));else if(e.k===`rubis`)this.rubis+=e.v;else if(e.k===`magnet`)for(let e of this.picks)e.mag=!0}};for(let e of xb)Object.defineProperty(Cb.prototype,e,{get(){return this.me[e]},set(t){this.me[e]=t}});var wb=`overwind.v1`,Tb={rubis:0,unlocked:[`emeraude`,`tourbillon`,`detonante`,`detective`,`retrograde`,`etoilee`,`vibrante`],marks:{},wear:`emeraude`,forge:{},best:0,bestHour:0,wins:0,runs:0,combos:{},daily:null,tips:{},parts:[],reve:null,name:``,set:{vol:.8,vib:!0,shake:1,nums:!0,q:`auto`,diff:1,aim:`souris`}},Eb;try{Eb=JSON.parse(localStorage.getItem(wb))||{}}catch{Eb={}}var X={...structuredClone(Tb),...Eb,set:{...Tb.set,...Eb.set||{}}};for(let e of Tb.unlocked)X.unlocked.includes(e)||X.unlocked.push(e);var e8=()=>{try{localStorage.setItem(wb,JSON.stringify(X))}catch{}},t8=e=>`<svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${e}</svg>`,n8={spring:t8(`<path d="M12 12a1.5 1.5 0 1 1 1.5 1.5A3.5 3.5 0 1 1 16 10a5.5 5.5 0 1 1-9 4.500A7.500 7.500 0 1 1 19 7"/>`),escape:t8(`<circle cx="12" cy="13" r="5"/><path d="M12 8V4M7.500 10.500 4 8M16.500 10.500 20 8M8 17l-2.500 3M16 17l2.500 3M9 4h6"/>`),glass:t8(`<circle cx="12" cy="12" r="8.500"/><path d="M7.500 10a5 5 0 0 1 4-3.500"/>`),drop:t8(`<path d="M12 3s6 6.500 6 11a6 6 0 0 1-12 0c0-4.500 6-11 6-11Z"/>`),jewel:t8(`<path d="M7 5h10l4 5-9 10L3 10Z"/><path d="M3 10h18M9 10l3 10 3-10-3-5Z"/>`),magnet:t8(`<path d="M5 4v8a7 7 0 0 0 14 0V4h-4v8a3 3 0 0 1-6 0V4ZM5 8h4M15 8h4"/>`),gauge:t8(`<path d="M4 17a9 9 0 1 1 16 0"/><path d="m12 14 4-5"/>`),dash:t8(`<path d="M13 5l7 7-7 7M4 8h6M2 12h9M4 16h6"/>`),shield:t8(`<path d="M12 3 5 6v5c0 5 3 8 7 10 4-2 7-5 7-10V6Z"/>`),moon:t8(`<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2M12 3v1.500M21 12h-1.500M12 21v-1.500M3 12h1.500"/>`),lume:t8(`<circle cx="12" cy="12" r="4"/><path d="M12 3v2M12 19v2M3 12h2M19 12h2M5.600 5.600 7 7M17 17l1.400 1.400M18.400 5.600 17 7M7 17l-1.400 1.400"/>`),heal:t8(`<path d="M12 3s6 6.500 6 11a6 6 0 0 1-12 0c0-4.500 6-11 6-11Z"/>`),pause:t8(`<path d="M9 6v12M15 6v12"/>`),power:t8(`<path d="M13 2 5 14h6l-1 8 8-12h-6Z"/>`)},r8=(e,t,n,r,i=`rgba(255,255,255,.12)`)=>{let a=2*Math.PI*t;return`<svg class="ring" viewBox="0 0 100 100"><circle cx="50" cy="50" r="${t}" fill="none" stroke="${i}" stroke-width="${n}"/><circle id="${e}" cx="50" cy="50" r="${t}" fill="none" stroke="${r}" stroke-width="${n}" stroke-linecap="round" stroke-dasharray="${a}" stroke-dashoffset="${a}" data-l="${a}"/></svg>`},i8=(e,t)=>{e&&(t=Math.max(0,Math.min(1,t)),Math.abs((e._k??-1)-t)<.004||(e._k=t,e.style.strokeDashoffset=e.dataset.l*(1-t),e.style.opacity=t<.01?0:1))},a8={ciel:40,feu:40,mer:40,foudre:60,or:90};function o8(e){e||=x4,xy.reve.color=e3(e),xy.reve.name=e.nom||`Montre de rêve`,xy.reve.special=_4.lunette.p[e.lunette][0],xy.reve.desc=_4.aiguilles.p[e.aiguilles][1],xy.reve.sdesc=_4.lunette.p[e.lunette][1]}function s8({save:e,persist:t,show:n,audio:r,h:i,click:a,screen:o,accent:s,fmt:c,back:l,wear:u,mark:d,fresh:f}){let p=e.reve||={...x4},m=`aiguilles`,h=t=>t.endsWith(`.atelier`)||e.parts.includes(t),g=i(``,`pane etb`);o(g),n.compose(p),n.show(`reve`),n.rot=0;let _=()=>{o8(p),n.compose(p),s(`reve`),t()},v=()=>{let t=t3(p),n=_4[m],i=v4.length*5,a=g.querySelector(`.tabs`)?.scrollLeft||0;g.innerHTML=`<div class="spin"></div><button class="back" data-a="back">Retour</button><div class="topr"><span class="gem">${c(e.rubis)}</span></div>
    <section class="bench"><header><input id="nom" maxlength="14" autocomplete="off" spellcheck="false" placeholder="Donne-lui un nom" aria-label="Nom de la montre" value="${p.nom}"><p>${e.parts.length} pièces trouvées sur ${i}. Les boss et les mécanismes dorés en lâchent.</p></header>
    <div class="tabs">${[...v4,`metal`].map(e=>`<button data-a="slot" data-v="${e}" class="${e===m?`on`:``}">${e===`metal`?`Métal`:_4[e].name}${e!==`metal`&&h4.some(t=>f.has(e+`.`+t))?`<i></i>`:``}</button>`).join(``)}</div>
    ${m===`metal`?`<h3>La couleur du boîtier</h3><div class="mets">${Object.entries(y4).map(([e,[t,n]])=>`<button data-a="metal" data-v="${e}" class="${p.metal===e?`on`:``}"><i style="--m:${n}"></i>${t}</button>`).join(``)}</div>`:`<h3>${n.what}</h3><div class="parts">${h4.map(t=>{let r=m+`.`+t,[i,a]=n.p[t],o=h(r);return`<button data-a="${o?`part`:`buy`}" data-v="${t}" style="--c:${m4[t].color}" class="${p[m]===t?`on`:``} ${o?``:`no`}" ${o||e.rubis>=a8[t]?``:`aria-disabled="true"`}><b>${i}${f.has(r)?`<em>Nouveau</em>`:``}</b><span>${a}</span>${o?``:`<u class="gem">${a8[t]}</u>`}</button>`}).join(``)}</div>`}
    <div class="harm" style="--c:${t.fam?m4[t.fam].color:`#8a9690`}"><div class="hp6">${v4.map(e=>`<i style="--c:${m4[p[e]].color}" class="${p[e]===t.fam?`on`:``}"></i>`).join(``)}</div><p>${t.lvl?`<b>Harmonie ${m4[t.fam].name}, ${t.n} pièces.</b> ${n3[t.lvl-1][1]}.`:`Monte 2 pièces de la même couleur pour créer une harmonie.`}${t.lvl&&t.lvl<3?` <span>${n3[t.lvl][0]} : ${n3[t.lvl][1].toLowerCase()}.</span>`:``}</p></div>
    <div class="act">${e.wear===`reve`?`<button class="btn" data-a="play">Jouer avec</button>`:`<button class="btn" data-a="wear">Porter</button>`}<button class="btn gh" data-a="rnd">Surprends-moi</button></div></section>`;let o=g.querySelector(`.tabs`);o.scrollLeft=a;let s=o.querySelector(`.on`);(s.offsetLeft+s.offsetWidth>o.scrollLeft+o.clientWidth||s.offsetLeft<o.scrollLeft)&&(o.scrollLeft=s.offsetLeft-20);let l=g.querySelector(`#nom`);l.oninput=()=>{p.nom=w4(l.value)},l.onkeydown=e=>{e.stopPropagation(),e.key===`Enter`&&l.blur()},l.onchange=()=>{l.value=p.nom,_(),r.play(`mark`)},g._spin?.(g.querySelector(`.spin`))},y=e=>{_(),n.clic(e),r.play(`fit`),t3(p).lvl===3&&(r.play(`evo`),d(`harmonie`)),v()};return a(g,{back:l,slot:e=>{m=e;for(let t of h4)f.has(m+`.`+t)&&setTimeout(()=>f.delete(e+`.`+t));v(),n.wh=0},part:e=>{p[m]=e,y(m4[e].color)},metal:e=>{p.metal=e,y(y4[e][1])},buy:(t,n)=>{e.rubis<a8[t]?(n.classList.remove(`nope`),n.offsetWidth,n.classList.add(`nope`)):n._ok===1?(e.rubis-=a8[t],e.parts.push(m+`.`+t),p[m]=t,r.play(`part`),y(m4[t].color)):(n._ok=1,n.querySelector(`u`).innerHTML=`Acheter pour ${a8[t]} ?`)},rnd:()=>{let e=E4(p);for(let t=0;t<9&&E4(p)===e;t++){for(let e of v4){let t=h4.filter(t=>h(e+`.`+t));p[e]=t[Math.random()*t.length|0]}let e=Object.keys(y4);p.metal=e[Math.random()*e.length|0]}n.wh=1,y(e3(p))},wear:()=>{e.wear=`reve`,t(),r.play(`level`),u(),v()},play:()=>l(!0)}),_(),v(),{el:g,draw:v}}var c8=Math.PI*2,l8=[...yy.map(e=>e.id),`reve`],u8=[``,...Object.keys(e2)],d8=[``,...Object.keys(t2)],f8=Object.keys(wy),p8=[``,`ball`,`tesla`,`comet`],m8=[`needle`,`disc`,`limpet`,`mini`,`orb`,`plasma`,`puff`,`medal`,`coin`,`shard`,`bubble`,`wave`,`star`,`trait`,`seek`,`slash`,`harpon`],h8=[`xp`,`rubis`,`heal`,`magnet`,`bonus`,`part`],g8=[`ring`,`star`,`fall`,`well`,`turret`,`fire`,`decoy`,`sun`,`aig`,`storm`,`trait`,`x`],_8=[`blast`,`sector`,`beam`],v8=class{constructor(e,t){this.b=e,this.d=new DataView(e),this.o=0,this.w=t}u8(e){return this.w?(this.d.setUint8(this.o++,Math.max(0,Math.min(255,Math.round(e||0)))),e):this.d.getUint8(this.o++)}u16(e){return this.w?(this.d.setUint16(this.o,Math.max(0,Math.round(e||0))&65535),this.o+=2,e):(this.o+=2,this.d.getUint16(this.o-2))}f32(e){return this.w?(this.d.setFloat32(this.o,e||0),this.o+=4,e):(this.o+=4,this.d.getFloat32(this.o-4))}fx(e,t){return this.w?(this.u8((e||0)*t),e):this.u8()/t}sx(e,t){return this.w?(this.d.setInt8(this.o++,Math.max(-127,Math.min(127,Math.round((e||0)*t)))),e):this.d.getInt8(this.o++)/t}pos(e){return this.w?(this.d.setInt16(this.o,Math.max(-32767,Math.min(32767,Math.round((e||0)*800)))),this.o+=2,e):(this.o+=2,this.d.getInt16(this.o-2)/800)}ang(e){return this.w?(this.u16(((e||0)/c8%1+1)%1*65535),e):this.u16()/65535*c8}en(e,t){return this.w?(this.u8(Math.max(0,t.indexOf(e??``))),e):t[this.u8()]}bits(...e){if(this.w){let t=0;return e.forEach((e,n)=>{e&&(t|=1<<n)}),this.u8(t),e}let t=this.u8();return e.map((e,n)=>!!(t>>n&1))}list(e,t,n){if(this.w){let r=Math.min(t,e.length);this.u8(r);for(let t=0;t<r;t++)n(e[t]);return e}let r=this.u8(),i=[];for(let e=0;e<r;e++){let e={};n(e),i.push(e)}return i}};function y8(e,t){t.seq=e.u16(t.seq),t.time=e.f32(t.time),t.hour=e.u8(t.hour),t.hourT=e.fx(t.hourT,5),t.tension=e.fx(t.tension,2.5),t.over=e.fx(t.over,40),t.overMax=e.fx(t.overMax,40),t.rewT=e.fx(t.rewT,100),t.rewinds=e.u8(t.rewinds),t.lvl=e.u8(t.lvl),t.xp=e.f32(t.xp),t.kills=e.u16(t.kills),t.score=e.f32(t.score),t.rubis=e.u16(t.rubis),t.streak=e.u16(t.streak),t.cx=e.en(t.cx||``,u8)||null,t.players=e.list(t.players,4,t=>{let n=t.p||={};n.x=e.pos(n.x),n.y=e.pos(n.y),n.vx=e.sx(n.vx,4),n.vy=e.sx(n.vy,4),n.a=e.ang(n.a),n.hp=e.f32(n.hp),n.max=e.u16(n.max),n.inv=e.fx(n.inv,50),n.dashCd=e.fx(n.dashCd,100),n.flash=e.fx(n.flash,200),n.perf=e.fx(n.perf,80),n.tp=e.u8(n.tp&255);let r=e.en(n.form?.k||``,p8);e.w||(n.form=r?{k:r,t:1,pow:1,tick:9}:null),t.bigT=e.fx(t.bigT,30),t.turboT=e.fx(t.turboT,30),t.active=e.u8(t.active),[t.down,t.out,t.link,t.near]=e.bits(t.down,t.out,t.link,t.near),t.rev=e.fx(t.rev,250),t.shT=e.fx(t.shT,20),t.slots=e.list(t.slots,6,t=>{t.id=e.en(t.id,l8),t.lvl=e.u8(t.lvl),t.scd=e.fx(Math.max(0,t.scd||0),12),t.smax=e.fx(t.smax,12),t.open=e.fx(t.open,100)}),t.links=e.list(t.links,24,t=>{for(let n=0;n<4;n++)t[n]=e.pos(t[n])}),e.w||(t.links=t.links.map(e=>[e[0],e[1],e[2],e[3]]))}),t.enemies=e.list(t.enemies,200,t=>{t.id=e.u16(t.id),t.type=e.en(t.type,f8),t.x=e.pos(t.x),t.y=e.pos(t.y),t.z=e.fx(t.z,20),t.r=e.fx(t.r,45),t.a=e.ang(t.a),t.ph=e.ang(t.ph);let n=e.u8(t.hp/t.max*255);e.w||(t.max=1e3,t.hp=n/255*1e3),t.t=e.fx(Math.max(0,t.t||0),60),t.st=e.u8(t.st),t.st2=e.fx(Math.max(0,t.st2||0),100),t.spawnT=e.fx(Math.max(0,t.spawnT||0),60),t.sp0=e.fx(t.sp0,60),t.rust=e.fx(t.rust,40),t.frozen=e.fx(Math.max(0,t.frozen),50),t.flash=e.fx(t.flash,200);let r=e.fx(t.stored>0?Math.min(1,t.stored/Math.max(40,t.hp)):0,255);e.w||(t.stored=r*Math.max(40,t.hp));let i=e.bits(t.elite,t.boss,t.tiny>0,t.sleep>0,t.stun>0,t.flung>0,t.mark>0,t.wet>0),a=e.bits(t.bombs?.length);e.w||([t.elite,t.boss]=i,t.tiny=+i[2],t.sleep=+i[3],t.stun=+i[4],t.flung=+i[5],t.mark=+i[6],t.wet=+i[7],t.bombs=a[0]?[1]:[])}),t.shots=e.list(t.shots,230,t=>{t.id=e.u16(t.id),t.k=e.en(t.k,m8),t.q=e.u8(t.q),t.x=e.pos(t.x),t.y=e.pos(t.y),t.vx=e.sx(t.vx,2.5),t.vy=e.sx(t.vy,2.5),t.a=e.ang(t.a),t.r=e.fx(t.r,40),t.t=e.fx(t.t,60),t.life=e.fx(t.life,60)}),t.ebul=e.list(t.ebul,200,t=>{t.id=e.u16(t.id),t.x=e.pos(t.x),t.y=e.pos(t.y),t.vx=e.sx(t.vx,4),t.vy=e.sx(t.vy,4),[t.mine]=e.bits(t.mine)}),t.zones=e.list(t.zones,140,t=>{t.id=e.u16(t.id),t.k=e.en(t.k,g8),t.q=e.u8(t.q),t.x=e.pos(t.x),t.y=e.pos(t.y),t.r=e.fx(t.r,7),t.rmax=e.fx(t.rmax,7),t.a=e.ang(t.a),t.t=e.fx(t.t,25),t.life=e.fx(Math.max(0,t.life||0),25),t.n=e.u8(t.n),t.len=e.fx(t.len,10);let[n,r]=e.bits(t.big,t.delay>0);e.w||(t.big=n,t.delay=+!!r)}),t.haz=e.list(t.haz,80,t=>{t.k=e.en(t.k,_8),t.x=e.pos(t.x),t.y=e.pos(t.y),t.r=e.fx(t.r,10),t.a=e.ang(t.a),t.ha=e.fx(t.ha,100),t.len=e.fx(t.len,4),t.w=e.fx(t.w,50),t.t=e.fx(t.t,50),t.warn=e.fx(t.warn,50),t.spin=e.sx(t.spin,50),[t.hand]=e.bits(t.hand)});let[n]=e.bits(e.w?t.sendPicks:0);return n&&(t.picks=e.list(t.picks,250,t=>{t.id=e.u16(t.id),t.k=e.en(t.k,h8),t.x=e.pos(t.x),t.y=e.pos(t.y),t.v=t.k===`bonus`?e.en(t.v,d8):e.u8(t.v)})),t}var b8=new ArrayBuffer(65536),x8=e=>y8(new v8(e,!1),{}),S8=(e,t,n)=>{let r=new Map(e.map(e=>[e.id,e]));return t.map(e=>{let t=r.get(e.id);if(!t||(t.k??t.type)!==(e.k??e.type))return e.tx=e.x,e.ty=e.y,e.wx=e.wy=0,e;let{x:i,y:a}=t;return n(t,e),Object.assign(t,e),t.x=i,t.y=a,t.tx=e.x,t.ty=e.y,t})};function C8(e,t,n){let r=(e,t)=>{let r=Math.max(.03,n);e.wx=Math.max(-40,Math.min(40,(t.x-(e.lx??e.tx))/r)),e.wy=Math.max(-40,Math.min(40,(t.y-(e.ly??e.ty))/r)),Math.hypot(t.x-e.x,t.y-e.y)>5&&(e.x=t.x,e.y=t.y,e.wx=e.wy=0),e.lx=t.x,e.ly=t.y},i=(e,t)=>{e.wx=t.vx,e.wy=t.vy};e.enemies=S8(e.enemies,t.enemies,r);for(let t of e.enemies)t.lx=t.tx,t.ly=t.ty;e.shots=S8(e.shots,t.shots,i),e.ebul=S8(e.ebul,t.ebul,i);for(let t of[e.shots,e.ebul])for(let e of t)e.wx=e.vx,e.wy=e.vy;e.zones=S8(e.zones,t.zones,r),t.picks&&(e.picks=S8(e.picks,t.picks,r).map(e=>(e.t??=0,e))),e.haz=t.haz,e.boss=e.enemies.find(e=>e.boss)||null,e.snapAge=0;for(let n of[`time`,`hour`,`hourT`,`tension`,`over`,`overMax`,`rewT`,`rewinds`,`lvl`,`xp`,`kills`,`score`,`rubis`,`streak`,`cx`])e[n]=t[n];t.players.forEach((t,n)=>{let r=e.players[n];if(!r)return;let i=r.p,a=t.p,o=n===e.local;Object.assign(r,{bigT:t.bigT,turboT:t.turboT,active:t.active,down:t.down,out:t.out,link:t.link,near:t.near,rev:t.rev,shT:t.shT,links:t.links,slots:t.slots.map((e,t)=>Object.assign(r.slots[t]?.id===e.id?r.slots[t]:{cd:0,n:0},e))}),i.hp=a.hp,i.max=a.max,i.inv=a.inv,i.flash=Math.max(i.flash||0,a.flash),i.perf=a.perf,i.form=a.form,o?(i.tp!==a.tp&&(i.tp=a.tp,i.x=a.x,i.y=a.y,i.vx=i.vy=0),(e.rewT>0||r.down)&&(r.tx=a.x,r.ty=a.y),e.dashLock>0||(i.dashCd=a.dashCd)):(r.tx=a.x,r.ty=a.y,i.vx=a.vx,i.vy=a.vy,r.ta=a.a,Math.hypot(a.x-i.x,a.y-i.y)>6&&(i.x=a.x,i.y=a.y))}),e.np=e.players.filter(e=>!e.out).length}function w8(e,t,n){e.time+=t,e.snapAge=(e.snapAge||0)+t,e.dashLock=Math.max(0,(e.dashLock||0)-t);let r=e.snapAge<.22,i=1-Math.exp(-t*17),a=1-Math.exp(-t*26),o=e.over>0,s=e.me=e.players[e.local],c=s.p;o?e.over-=t:e.hourT+=e.boss?0:t;let l=(e,n)=>{r&&(e.tx+=e.wx*t,e.ty+=e.wy*t),e.x+=(e.tx-e.x)*n,e.y+=(e.ty-e.y)*n};for(let n of e.enemies)l(n,i),n.flash=Math.max(0,n.flash-t*6),n.spawnT>0&&(n.spawnT-=t),n.t>0&&(n.t-=t),!(n.frozen>0)&&!o&&(n.ph+=t*3);for(let n of e.shots)l(n,a),n.t+=t,n.life=Math.max(.02,n.life-t);if(!o)for(let t of e.ebul)l(t,a);for(let n of e.zones)l(n,i),n.t+=t,n.life-=t,n.k===`ring`&&!n.delay&&(n.r+=t*14),n.k===`aig`&&(n.a+=t*5.2),n.k===`sun`&&(n.a+=t*3);for(let n of e.haz)o||(n.t+=t),n.t>n.warn&&(n.a+=n.spin*t);for(let n of e.picks)l(n,i),n.t+=t;for(let n of e.players){for(let e of n.slots)e.scd=Math.max(0,e.scd-t),e.open=Math.max(0,e.open-t);if(n===s)continue;let e=n.p;e.flash=Math.max(0,e.flash-t*3),n.tx??=e.x,n.ty??=e.y,n.tx+=e.vx*t*+!!r,n.ty+=e.vy*t*+!!r,e.x+=((n.tx??e.x)-e.x)*i,e.y+=((n.ty??e.y)-e.y)*i;let o=((n.ta??e.a)-e.a)%c8;o>Math.PI&&(o-=c8),o<-Math.PI&&(o+=c8),e.a+=o*a}if(e.rewT>0||s.down){e.rewT=Math.max(0,e.rewT-t),c.vx=c.vy=0,c.x+=((s.tx??c.x)-c.x)*a,c.y+=((s.ty??c.y)-c.y)*a;return}let u=c.dashCd,d=c.inv;e.stepPlayer(t,n),c.inv=Math.max(c.inv,d-t),c.dashCd>u&&(e.dashLock=.4);let f=e.nearest(c.x,c.y,22),p=n.aim;p??=f?Math.atan2(f.y-c.y,f.x-c.x):Math.atan2(c.dy,c.dx);let m=(p-c.a)%c8;m>Math.PI&&(m-=c8),m<-Math.PI&&(m+=c8),c.a+=m*(1-Math.exp(-t*22)),c.aim=n.aim}var T8=e=>typeof e==`number`?Math.round(e*100)/100:e;function E8(e){let t=[],n=0,r=0,i=0;for(let a of e){if(a.t===`hit`){if(a.dot&&!a.big&&Math.random()<.8||n++>26&&!a.crit)continue}else if(a.t===`take`&&a.k===`xp`){if(r++>8)continue}else if(a.t===`line`){if(i++>44)continue}else if(a.t===`fire`&&!a.act)continue;else if(a.t===`store`&&Math.random()<.6)continue;let e={};for(let t in a)Array.isArray(a[t])&&a[t].length<60?e[t]=a[t].map(e=>Array.isArray(e)?e.map(T8):T8(e)):a[t]!==void 0&&typeof a[t]!=`object`&&(e[t]=T8(a[t]));t.push(e)}return t}var ex=`modulepreload`,tx=function(e,t){return new URL(e,t).href},nx={},rx={},ix=function(e){return e.pathname.endsWith(`.css`)},ax=function(e,t,n){if(t in e)return e[t];let r=n();if(!r){e[t]=void 0;return}let i=r.then(()=>{e[t]=void 0},n=>{throw delete e[t],n});return e[t]=i,i},ox=function(e,t,n){let r=Promise.resolve();if(t&&t.length>0){let e,i=document.querySelector(`meta[property=csp-nonce]`),a=i?.nonce||i?.getAttribute(`nonce`);r=function(e){return Promise.all(e.map(e=>Promise.resolve(e).then(e=>({status:`fulfilled`,value:e}),e=>({status:`rejected`,reason:e}))))}(t.map(t=>{var r;t=tx(t,n);let i=(r=t,import.meta.resolve?new URL(import.meta.resolve(r)):new URL(r,import.meta.url)),o=ix(i);return ax(nx,i.href,()=>{if(e===void 0){e={all:new Set,styles:new Set};let t=document.getElementsByTagName(`link`);for(let n=t.length-1;n>=0;n--){let r=t[n];e.all.add(r.href),r.rel===`stylesheet`&&e.styles.add(r.href)}}let t=o?e.styles:e.all,n=o?rx[i.href]:void 0;if(!n&&t.has(i.href))return;let r=document.createElement(`link`);if(r.rel=o?`stylesheet`:ex,o||(r.as=`script`),r.crossOrigin=``,r.href=i.href,a&&r.setAttribute(`nonce`,a),n&&delete rx[i.href],n?.isConnected?n.replaceWith(r):document.head.appendChild(r),o)return new Promise((e,t)=>{let n=a=>{r.removeEventListener(`load`,n),r.removeEventListener(`error`,n),a.type===`error`?(rx[i.href]=r,t(Error(`Unable to preload CSS for ${i}`))):e(a)};r.addEventListener(`load`,n),r.addEventListener(`error`,n)})})}).filter(e=>e!==void 0))}function i(e){let t=new Event(`vite:preloadError`,{cancelable:!0});if(t.payload=e,window.dispatchEvent(t),!t.defaultPrevented)throw e}return r.then(t=>{for(let e of t||[])e.status===`rejected`&&i(e.reason);return e().catch(i)})},sx=`overwind-salon-`,cx=`ABCDEFGHJKLMNPQRSTUVWXYZ`,lx=()=>[...crypto.getRandomValues(new Uint32Array(5))].map(e=>cx[e%24]).join(``),ux=e=>String(e||``).toUpperCase().replace(/[^A-Z]/g,``).slice(0,5);function dx(e={}){let t=new Set(yy.map(e=>e.id)),n=Array.isArray(e.unlocked)?[...new Set(e.unlocked.filter(e=>t.has(e)))]:[],r={};for(let t of[`hp`,`dmg`,`mag`,`reroll`,`luck`])r[t]=Math.max(0,Math.min(10,Math.floor(+e.forge?.[t]||0)));let i=T4(e.reve),a=l8.includes(e.start)?e.start:`emeraude`;return a===`reve`&&!i&&(a=`emeraude`),n.length||n.push(`emeraude`),{name:w4(e.name),start:a,unlocked:n,forge:r,reve:i,miss:Array.isArray(e.miss)?e.miss.filter(e=>/^[a-z]+\.[a-z]+$/.test(e)).slice(0,40):null}}var fx=class{constructor(e){this.on=e,this.links=[],this.role=null,this.busy=!1}async peer(e){let{Peer:t}=await ox(async()=>{let{Peer:e}=await import(`./bundler-Bh_vsukO.js`);return{Peer:e}},[],import.meta.url);if(this.closed)throw Error(`annulé`);return new Promise((n,r)=>{let i=this.p=e?new t(e,{debug:0}):new t({debug:0}),a=setTimeout(()=>r(Error(`lent`)),12e3);i.on(`open`,()=>{clearTimeout(a),n(i)}),i.on(`error`,e=>{clearTimeout(a),r(e),this.onErr?.(e)}),i.on(`disconnected`,()=>{this.closed||setTimeout(()=>{!this.closed&&!i.destroyed&&i.disconnected&&i.reconnect()},1500)})})}async host(e){this.role=`host`,this.me=e;for(let e=0;;e++){this.code=lx();try{await this.peer(sx+this.code);break}catch(t){if(t.type!==`unavailable-id`||e>3)throw t;this.p.destroy()}}return this.p.on(`connection`,e=>this.wire(e)),this.beat(),this.code}async join(e,t){this.role=`guest`,this.me=t,this.code=ux(e);let n=await this.peer();return new Promise((e,t)=>{let r=setTimeout(()=>t(Error(`lent`)),15e3);this.onErr=e=>{clearTimeout(r),t(e)};let i=n.connect(sx+this.code,{reliable:!0,serialization:`raw`});this.wire(i,()=>{clearTimeout(r),this.send({t:`hi`,v:1,prof:this.me}),this.beat(),e()})})}wire(e,t){let n={c:e,seen:performance.now(),prof:null,i:-1};this.role===`guest`&&(this.links=[n]),e.on(`open`,()=>{try{let t=e.peerConnection.createDataChannel(`vite`,{negotiated:!0,id:77,ordered:!1,maxRetransmits:0});t.binaryType=`arraybuffer`,t.onmessage=e=>{n.seen=performance.now(),this.on.fast?.(n,e.data)},n.f=t}catch{}this.role===`host`&&this.links.push(n),t?.()}),e.on(`data`,e=>{if(n.seen=performance.now(),typeof e!=`string`){this.on.fast?.(n,e);return}let t;try{t=JSON.parse(e)}catch{return}t&&typeof t==`object`&&(t.t===`bye`?this.drop(n):t.t!==`ping`&&this.on.msg?.(n,t))}),e.on(`close`,()=>this.drop(n)),e.on(`error`,()=>this.drop(n))}drop(e){if(!e.gone){e.gone=!0,this.links=this.links.filter(t=>t!==e);try{e.c.close()}catch{}this.closed||this.on.left?.(e)}}beat(){this.tm=setInterval(()=>{let e=performance.now();if(e-(this.lb||e)>6e3)for(let t of this.links)t.seen=e;this.lb=e,this.send({t:`ping`});for(let t of[...this.links])e-t.seen>1e4&&this.drop(t)},1500)}send(e,t){let n=JSON.stringify(e);for(let e of t?[t]:this.links)if(e.c.open)try{e.c.send(n)}catch{}}fast(e,t){for(let n of t?[t]:this.links)try{n.f?.readyState===`open`?n.f.bufferedAmount<6e4&&n.f.send(e):n.c.open&&!(n.slowN=((n.slowN||0)+1)%2)&&n.c.send(e)}catch{}}close(){this.closed||(this.send({t:`bye`}),this.closed=!0,clearInterval(this.tm),setTimeout(()=>this.p?.destroy(),250))}},px=e=>({"peer-unavailable":`Aucun salon avec ce code. Vérifie les 5 lettres.`,lent:`La connexion ne passe pas. Essaie en Wi-Fi, ou recharge la page.`,network:`Pas de connexion au service qui relie les joueurs.`,"browser-incompatible":`Ce navigateur ne permet pas le jeu en ligne.`})[e?.type||e?.message]||`La connexion a échoué. Réessaie.`;function mx(e){let{save:t,persist:n,h:r,click:i,screen:a,audio:o,title:s}=e,c=null,l=[],u=``,d=`choix`,f=t.set.diff,p=``,m=!1,h=()=>dx({name:t.name,start:t.wear,unlocked:t.unlocked,forge:t.forge,reve:t.reve,miss:S4.filter(e=>!t.parts.includes(e))}),g=(e,t)=>w4(e)||`Joueur `+(t+1),_=()=>location.origin+location.pathname+`?salon=`+u,v=r(``,`sheet sal`),y=()=>[...t.unlocked,...t.reve?[`reve`]:[]],b={el:v,get room(){return c},diff:()=>f,profiles:()=>l,start:S,quit:x};function x(){c?.close(),c=null,e.online(null),location.search.includes(`salon`)&&history.replaceState(null,``,location.pathname)}function S(){d=c?`salon`:`choix`,a(v),k()}let C=()=>{l=[{...h()},...(c?.links||[]).filter(e=>e.prof).map(e=>e.prof)],l.forEach((e,t)=>{e.name=g(e.name,t)}),c.links.filter(e=>e.prof).forEach((e,t)=>{e.i=t+1});for(let e of c.links)e.prof&&c.send({t:`lobby`,list:l.map(e=>({name:e.name,start:e.start,reve:e.reve})),diff:f,you:e.i,busy:c.busy},e);k()},w={msg(t,n){if(c.role===`host`){if(n.t===`hi`||n.t===`prof`){if(n.t===`hi`&&(n.v!==1||c.links.filter(e=>e.prof).length>=3)){c.send({t:`non`,why:n.v===1?`plein`:`version`},t),setTimeout(()=>c?.drop(t),400);return}let e=!t.prof;t.prof=dx(n.prof),e&&o.play(`stamp`),c.busy?c.send({t:`lobby`,busy:!0,list:[],diff:f,you:-1},t):C()}else e.msg(t,n)}else if(n.t===`lobby`){let t=l.length;l=Array.isArray(n.list)?n.list.slice(0,4).map((e,t)=>{let n=dx(e);return n.name=g(e.name,t),n}):[],b.you=n.you|0,f=n.diff|0,m=!!n.busy,l.length>t&&o.play(`stamp`),d=`salon`,e.inMenu()&&k()}else n.t===`non`?(p=n.why===`plein`?`Ce salon est déjà complet (4 joueurs).`:`Vous n’avez pas la même version du jeu. Rechargez la page tous les deux.`,x(),d=`choix`,k()):e.msg(t,n)},fast:(t,n)=>e.fast(t,n),left(t){if(c){if(c.role===`guest`){let n=e.inMenu();x(),n?(p=`Le salon est fermé.`,d=`choix`,k()):e.left(t)}else e.left(t),c.busy||(o.play(`unmorph`),C())}}};async function T(){d=`attente`,p=`J’ouvre le salon…`,k(),c=new fx(w);let t=c;e.online(c);try{if(u=await t.host(h()),c!==t)return;d=`salon`,p=``,C()}catch(e){if(c!==t)return;x(),d=`choix`,p=px(e),k()}}async function E(t){if((t=ux(t)).length!==5){p=`Le code fait 5 lettres.`,k();return}u=t,d=`attente`,p=`Je cherche le salon ${t}…`,k(),c=new fx(w);let n=c;e.online(c);try{if(await n.join(t,h()),c!==n)return;p=``}catch(e){if(c!==n)return;x(),d=`choix`,p=px(e),k()}}b.join=E,b.invite=e=>{u=ux(e),u.length===5&&(p=`Tu es invité dans le salon ${u}. Mets ton nom, puis touche Rejoindre.`,k())};let D=(t,n)=>y().map(r=>`<button data-a="${n}" data-v="${r}" class="${r===t?`on`:``}" aria-label="${xy[r].name}"><img src="${e.thumb(r)}" alt=""></button>`).join(``),O=(t,n,r)=>`<div class="pl ${r?`you`:``}" style="--c:${x6[n]}"><img src="${e.thumb(t.start,t.reve)}" alt=""><b>${t.name}</b><small>${t.start===`reve`?t.reve?.nom||`Montre de rêve`:xy[t.start].name}</small></div>`;function k(){let r=p?`<p class="msg">${p}</p>`:``,i=``;if(d===`choix`)i=`<h2>À plusieurs</h2><p>De 2 à 4 joueurs, contre les mêmes mécanismes. Si l'un s'arrête, reste à côté de lui pour le remonter.</p>${r}<label class="fld">Ton nom<input id="pn" maxlength="14" placeholder="Joueur" autocomplete="off" spellcheck="false" value="${t.name}"></label>
      <div class="ways"><section><h3>En ligne</h3><button class="btn" data-a="new">Créer un salon</button><form class="join"><input id="pc" maxlength="5" placeholder="CODE" autocomplete="off" autocapitalize="characters" spellcheck="false" aria-label="Code du salon" value="${d===`choix`&&u?u:``}"><button class="btn gh" type="submit">Rejoindre</button></form></section>
      ${e.mobile?``:`<section><h3>Sur ce PC, à deux</h3><p>Joueur 1 : ZQSD. Joueur 2 : les flèches, ou une manette.</p><button class="btn gh" data-a="duo">Jouer à deux ici</button></section>`}</div><div class="row"><button class="btn gh" data-a="x">Fermer</button></div>`;else if(d===`duo`){let e=y().includes(t.wear)?t.wear:`emeraude`,n=t.wear2&&y().includes(t.wear2)?t.wear2:y().find(t=>t!==e)||e;t.wear2=n,i=`<h2>À deux sur ce PC</h2><div class="duo">${[[e,`w1`,`Joueur 1`,`ZQSD pour bouger<br>Espace : esquive<br>E : pouvoir<br>R : OVERWIND<br>1 à 4 : changer de montre`],[n,`w2`,`Joueur 2`,`Flèches pour bouger<br>Entrée : esquive<br>Maj droite : pouvoir<br>Ctrl droite : OVERWIND<br>7 à 0 : changer de montre`]].map(([e,t,n,r],i)=>`<section style="--c:${x6[i]}"><h3>${n}</h3><div class="mini">${D(e,t)}</div><b>${xy[e].name}</b><p>${r}</p></section>`).join(``)}</div><p>La visée est automatique. Une manette branchée va au joueur 2, deux manettes : une chacun.</p><div class="row"><button class="btn" data-a="goduo">Jouer</button><button class="btn gh" data-a="re">Retour</button></div>`}else if(d===`attente`)i=`<h2>À plusieurs</h2><p>${p}</p><div class="lw spin2"><i></i><b></b></div><div class="row"><button class="btn gh" data-a="stop">Annuler</button></div>`;else{let e=c?.role===`host`,n=e?0:b.you;i=`<h2>Salon</h2><div class="code"><span>${u}</span><button class="btn gh" data-a="share">Envoyer le lien</button></div>${m?`<p>La partie a déjà commencé. Tu entres à la prochaine.</p>`:``}<div class="pls">${[0,1,2,3].map(e=>l[e]?O(l[e],e,e===n):`<div class="pl vide"><i></i><small>Place libre</small></div>`).join(``)}</div><p>Ta montre</p><div class="mini">${D(t.wear,`mw`)}</div>
      ${e?`<div class="set"><span>Difficulté</span><div class="seg">${[`Facile`,`Normal`,`Difficile`].map((e,t)=>`<button data-a="df" data-v="${t}" class="${t===f?`on`:``}">${e}</button>`).join(``)}</div></div>`:``}<div class="row">${e?`<button class="btn" data-a="go" ${l.length<2?`disabled`:``}>${l.length<2?`En attente d’un joueur`:`Lancer à ${l.length}`}</button>`:`<button class="btn" disabled>${l[0]?l[0].name+` va lancer la partie`:`Un instant…`}</button>`}<button class="btn gh" data-a="stop">Quitter</button></div>`}v.innerHTML=`<div class="box">${i}</div>`;let a=v.querySelector(`#pn`),s=v.querySelector(`#pc`);for(let e of[a,s])e&&(e.onkeydown=e=>e.stopPropagation());a&&(a.onchange=()=>{t.name=w4(a.value),a.value=t.name,n()}),s&&(s.oninput=()=>{s.value=ux(s.value)},v.querySelector(`.join`).onsubmit=e=>{e.preventDefault(),a&&(t.name=w4(a.value),n()),o.init(),E(s.value)})}let A=()=>{let e=v.querySelector(`#pn`);e&&(t.name=w4(e.value),n())};return i(v,{x:()=>{x(),s()},new:()=>{A(),T()},duo:()=>{A(),p=``,d=`duo`,k()},re:()=>{d=`choix`,k()},stop:()=>{x(),p=``,d=`choix`,l=[],k()},w1:e=>{t.wear=e,n(),k()},w2:e=>{t.wear2=e,n(),k()},goduo:()=>e.duo([{...h(),name:t.name||`Joueur 1`},{...h(),name:`Joueur 2`,start:t.wear2}],f),mw:e=>{t.wear=e,n(),o.play(`swap`),c.role===`host`?C():(c.send({t:`prof`,prof:h()}),k())},df:e=>{f=+e,C()},go:()=>{c.links.filter(e=>e.prof).length&&(c.busy=!0,e.host(l,f))},share:async(t,n)=>{try{navigator.share&&e.mobile?await navigator.share({title:`OVERWIND`,text:`Rejoins-moi dans OVERWIND, salon ${u}`,url:_()}):(await navigator.clipboard.writeText(_()),n.textContent=`Lien copié`)}catch{}}}),b.freed=()=>{c&&(c.busy=!1,m=!1,c.role===`host`&&C()),S()},b}var hx=e=>document.querySelector(e),gx=hx(`#ui`),_x=hx(`#hud`),vx=hx(`#gl`),yx=new URLSearchParams(location.search),bx=(e,t)=>{let n=document.createElement(`div`);return t&&(n.className=t),n.innerHTML=e,n},xx=e=>Math.round(e).toLocaleString(`fr-FR`),Sx=e=>`${Math.floor(e/60)}:${String(Math.floor(e%60)).padStart(2,`0`)}`,Cx=new nb,wx,Tx,Ex,e5,t5,Z=null,Q=`load`,n5={},r5=1,i5=0,a5=!1;X.wear;var o5=e=>Sy.find(t=>t.id===e),s5=matchMedia(`(pointer:coarse)`).matches;s5&&document.body.classList.add(`touch`),(/iP(hone|ad|od)/.test(navigator.userAgent)||navigator.platform===`MacIntel`&&navigator.maxTouchPoints>1)&&document.documentElement.classList.add(`ios`);var c5=e=>document.documentElement.style.setProperty(`--ac`,xy[e].color),l5=`solo`,u5=null,d5=null,f5=null,p5=()=>l5===`host`||l5===`guest`,m5=new Set,h5=()=>S4.filter(e=>!X.parts.includes(e)),g5=e=>e===Z.local||l5===`duo`&&e<2;X.reve=T4(X.reve),X.parts=X.parts.filter(e=>S4.includes(e)),X.wear===`reve`&&!X.reve&&(X.wear=`emeraude`),o8(X.reve),X.wear;var _5=new Map;function v5(e,t){if(e!==`reve`)return n5[e];let n=t||X.reve,r=E4(n);if(!_5.has(r)){let e=e5.cfg,t=xy.reve.color,i=e5.id;o8(n),e5.cfg=n,_5.set(r,(wx.setPixelRatio(1),wx.setSize(224,224,!1),Tx.setSize(224,224),e5.thumb(`reve`),vx.toDataURL(`image/webp`,.9))),o8(X.reve),xy.reve.color=X.reve?xy.reve.color:t,e5.cfg=e,i===`reve`&&(e5.id=null,e5.show(`reve`)),x5()}return _5.get(r)}var y5=()=>{Cx.volume=X.set.vol,Cx.vib=X.set.vib,Ex&&(Ex.shakeK=X.set.shake,Ex.showNums=X.set.nums),t5&&(t5.autoAim=X.set.aim===`auto`)},b5={scale:1,t:0,n:0,bad:0};function x5(){let e=vx.clientWidth||innerWidth,t=vx.clientHeight||innerHeight,n=s5?2:1.75,r=X.set.q,i=Math.min(devicePixelRatio||1,n);i=Math.min(i,Math.sqrt((s5?17e5:52e5)/(e*t))),i*=r===`auto`?b5.scale:r===`basse`?.6:1,Tx.samples=r===`basse`||b5.scale<.65?0:4,wx.setPixelRatio(i),wx.setSize(e,t,!1),Tx.setSize(e*i,t*i),Ex.resize(e,t),e5.resize(e,t);let a=r!==`basse`&&b5.scale>.55;Ex.sun.castShadow!==a&&(Ex.sun.castShadow=a),Ex.parts.q=r===`basse`?.45:b5.scale<.65?.6:1}function S5(e){if(!(X.set.q!==`auto`||document.hidden||e>.25)&&(b5.t+=e,b5.n++,b5.t>1.4)){let e=b5.n/b5.t;if(b5.fps=e,b5.t=b5.n=0,b5.stop)return;if(b5.was){if(++b5.bad<2)return;if(e<b5.was*1.07){b5.scale=Math.min(1,b5.scale+.16),b5.stop=!0,b5.was=0,x5();return}b5.was=0,b5.bad=0}e<49&&b5.scale>.45?++b5.bad>=2&&(b5.was=e,b5.scale=Math.max(.45,b5.scale-.16),b5.bad=0,x5()):b5.bad=0}}var C5=[],w5=``;function T5(){document.activeElement?.matches?.(`input`)||scrollTo(0,0);let e=`${vx.clientWidth}x${vx.clientHeight}@${devicePixelRatio}`;e!==w5&&(w5=e,x5())}function E5(){let e=()=>{C5.forEach(clearTimeout),C5=[0,120,350,800].map(e=>setTimeout(T5,e))};for(let t of[`resize`,`orientationchange`,`pageshow`,`focusout`,`fullscreenchange`])addEventListener(t,e);window.visualViewport?.addEventListener(`resize`,e),new ResizeObserver(e).observe(vx);for(let e of[`gesturestart`,`dblclick`])document.addEventListener(e,e=>e.preventDefault(),{passive:!1});T5()}function e7(...e){gx.replaceChildren(...e)}var t7=(e,t)=>e.addEventListener(`click`,e=>{let n=e.target.closest(`[data-a]`);if(!n||n.disabled)return;Cx.init();let r=t[n.dataset.a];r&&(Cx.play(`tap`),r(n.dataset.v,n))});function n7(){Q=`title`,l5=`solo`,_x.hidden=!0,a5=!1,t5.enabled=!1,X.reve&&(o8(X.reve),e5.cfg=X.reve,n5.reve=v5(`reve`)),document.body.style.cursor=``,e5.dive=0,e5.show(X.wear),c5(X.wear),e5.rot=0;let e=a7(),t=X.daily?.d===e,n=bx(`<h1 class="logo"><span>Over</span><span class="w2">wind</span></h1><p class="tag">Ta montre est une arme. Tiens douze heures, jusqu'à minuit.</p>
  <nav class="menu"><div class="big2"><button class="btn big" data-a="play">Jouer</button><button class="btn big gh" data-a="multi">À plusieurs</button></div><button class="lnk" data-a="etb">Établi <small>${X.parts.length?`${X.parts.length} pièces sur ${S4.length}`:`compose la montre de tes rêves`}</small>${m5.size?`<i class="dot"></i>`:``}</button><button class="lnk" data-a="vit">Vitrine <small>${X.unlocked.length} montres sur ${yy.length}</small></button><button class="lnk" data-a="forge">Atelier <small>améliorations permanentes</small></button><button class="lnk" data-a="marks">Poinçons <small>${r2.filter(e=>X.marks[e.id]).length} sur ${r2.length}</small></button><button class="lnk" data-a="day">Défi du jour <small>${t?`record `+xx(X.daily.s):xy[o7()].name}</small></button><div class="two"><button class="lnk" data-a="how">Comment jouer</button><button class="lnk" data-a="set">Réglages</button></div></nav><button class="toy" data-a="toy" aria-label="Faire tourner la montre"></button>
  <div class="topr"><span class="gem">${xx(X.rubis)}</span></div><div class="wear">${X.best?`Record `+xx(X.best):`Au poignet`}<b>${xy[X.wear].name}</b></div>`,`title`);t7(n,{play:()=>X.runs?_7():function(){let e=s7(`<h2>Quel calibre ?</h2><p>Tu peux changer quand tu veux dans les réglages.</p>${d7.map((e,t)=>`<div class="set"><span><b>${e[0]}</b><small>${e[1]}</small></span><button class="btn ${t===+!s5?``:`gh`}" data-a="go" data-v="${t}">Choisir</button></div>`).join(``)}`,{go:t=>{X.set.diff=+t,e8(),e.remove(),_7()}},`diff`)}(),multi:i7,etb:r7,toy:()=>{e5.wh=1,e5.drag+=2.2,Cx.play(`wind`)},vit:()=>p7(),forge:m7,marks:c7,day:()=>_7(!0),how:h7,set:()=>g7()}),e7(n)}function r7(){Q=`vitrine`,s8({save:X,persist:e8,show:e5,audio:Cx,h:bx,click:t7,screen:e7,accent:c5,fmt:xx,fresh:m5,mark:u7,wear:()=>{},back:e=>{n5.reve=v5(`reve`),e?_7():n7()}}).el._spin=f7,gx.firstElementChild._spin(gx.querySelector(`.spin`))}function i7(){Q=`title`,X.reve&&(n5.reve=v5(`reve`)),(d5||=mx({save:X,persist:e8,h:bx,click:t7,screen:e7,audio:Cx,mobile:s5,title:()=>{d5=null,n7()},thumb:v5,inMenu:()=>Q===`title`||Q===`vitrine`,online:e=>{u5=e},msg:r9,fast:n9,left:i9,duo:(e,t)=>{f5=[e,t],_7(!1,()=>w7())},host:(e,t)=>_7(!1,()=>T7(e,t))})).start()}var a7=()=>{let e=new Date;return e.getFullYear()*1e4+(e.getMonth()+1)*100+e.getDate()},o7=()=>yy[(a7()*7919>>>3)%yy.length].id;function s7(e,t,n=``){let r=bx(`<div class="box">${e}</div>`,`sheet `+n);return t7(r,t),gx.append(r),r}function c7(){let e=s7(`<h2>Poinçons</h2><p>Chaque défi réussi grave un poinçon et rapporte des rubis, une seule fois.</p><div class="forge">${r2.map(e=>`<div class="set mk ${X.marks[e.id]?`on`:``}"><i></i><span><b>${e.name}</b><small>${e.desc}</small></span><span class="gem">${e.r}</span></div>`).join(``)}</div><div class="row"><button class="btn gh" data-a="x">Fermer</button></div>`,{x:()=>e.remove()})}var l7=0;function u7(e){if(X.marks[e])return;X.marks[e]=1;let t=r2.find(t=>t.id===e);X.rubis+=t.r,e8();let n=bx(`<i></i><span><b>${t.name}</b><small>${t.desc}</small></span><span class="gem">+${t.r}</span>`,`toast`),r=l7++*3300;setTimeout(()=>{Cx.play(`mark`),document.body.append(n),setTimeout(()=>{n.remove(),l7--},3300)},r)}var d7=[[`Quartz`,`Facile : pour découvrir le jeu.`],[`Automatique`,`Normal : le jeu comme il a été pensé.`],[`Grande complication`,`Difficile : plus solide, plus méchant, rubis +50 %.`]];function f7(e){let t=new Map,n=e=>e5.near=Math.min(1.25,Math.max(.42,e5.near*e)),r=()=>{let[e,n]=[...t.values()];return Math.hypot(e[0]-n[0],e[1]-n[1])};e.onwheel=e=>{e.preventDefault(),n(Math.exp(e.deltaY*.0011))},e.ondblclick=()=>{e5.near=e5.near<.8?1:.5},e.onpointerdown=n=>{t.set(n.pointerId,[n.clientX,n.clientY]);try{e.setPointerCapture(n.pointerId)}catch{}},e.onpointermove=e=>{let i=t.get(e.pointerId);if(!i)return;let a=t.size>1?r():0,o=e.clientX-i[0],s=e.clientY-i[1];if(t.set(e.pointerId,[e.clientX,e.clientY]),t.size>1){let e=r();e>5&&n(a/e)}else e5.rot+=o*.008,e5.drag=o*.35,e5.tilt=Math.min(.62,Math.max(-1.5,e5.tilt+s*.006))},e.onpointerup=e.onpointercancel=e=>t.delete(e.pointerId)}function p7(){Q=`vitrine`;let e=X.wear===`reve`?`emeraude`:X.wear,t=bx(``,`pane`);e7(t),t.innerHTML=`<div class="spin"></div><button class="back" data-a="back">Retour</button><div class="topr"><span class="gem"></span></div><section class="vinfo"></section><div class="rail">${yy.map(e=>`<button data-a="sel" data-v="${e.id}" aria-label="${e.name}"><img src="${n5[e.id]}" alt=""></button>`).join(``)}</div>`,f7(t.querySelector(`.spin`));let n=t.querySelector(`.vinfo`),r=t.querySelector(`.rail`),i=t.querySelector(`.topr .gem`),a=!0,o=()=>{let t=xy[e],o=X.unlocked.includes(e);e5.show(e),c5(e),x9(i,xx(X.rubis)),n.innerHTML=`<h2>${t.name}</h2><p>${t.desc}</p><p class="sp"><b>${t.special}.</b> ${t.sdesc}</p><ol class="lvls">${t.lv.map((e,t)=>`<li data-n="${t+2}">${e}</li>`).join(``)}<li data-n="★" class="ev"><span><b>${by[e].name}.</b> ${by[e].desc} <em>Niveau 5 + ${o5(by[e].perk).name}</em></span></li></ol><div class="act">${o?X.wear===e?`<button class="btn" disabled>Au poignet</button>`:`<button class="btn" data-a="wear">Porter</button>`:`<button class="btn" data-a="buy" ${X.rubis<t.cost?`disabled`:``}>Débloquer</button><span class="gem">${t.cost}</span>`}</div>`,n.scrollTop=0;for(let t of r.children){let n=t.dataset.v;t.classList.toggle(`on`,n===e),t.classList.toggle(`lock`,!X.unlocked.includes(n))}let s=r.querySelector(`.on`);r.scrollWidth>r.clientWidth&&r.scrollTo({left:s.offsetLeft-r.clientWidth/2+s.offsetWidth/2,behavior:a?`auto`:`smooth`}),a=!1};t7(t,{back:n7,sel:t=>{e=t,Cx.play(`swap`),o()},wear:()=>{X.wear=e,e8(),Cx.play(`level`),o()},buy:()=>{X.rubis<xy[e].cost||(X.rubis-=xy[e].cost,X.unlocked.push(e),X.wear=e,e8(),Cx.play(`unbox`),o(),e5.unbox(),t.classList.add(`wow`),setTimeout(()=>t.classList.remove(`wow`),1600))}}),t._key=t=>{e=yy[(yy.findIndex(t=>t.id===e)+t+yy.length)%yy.length].id,Cx.play(`swap`),o()},o()}function m7(){let e=bx(``,`sheet`),t=()=>{e.innerHTML=`<div class="box"><h2>Atelier</h2><p>Les rubis se gagnent en jeu : élites, boss, heures passées. Tu as <span class="gem" style="color:var(--ink)">${xx(X.rubis)}</span></p><div class="forge">${i2.map(e=>{let t=X.forge[e.id]||0,n=e.cost(t),r=t>=e.max;return`<div class="set"><span><b>${e.name}</b><small>${e.desc}</small><span class="pips">${[...Array(e.max)].map((e,n)=>`<i class="${n<t?`on`:``}"></i>`).join(``)}</span></span><button class="btn ${r?`gh`:``}" data-a="buy" data-v="${e.id}" ${r||X.rubis<n?`disabled`:``}>${r?`Complet`:`<span class="gem">${n}</span>`}</button></div>`}).join(``)}</div><div class="row"><button class="btn gh" data-a="x">Fermer</button></div></div>`};t7(e,{x:n7,buy:e=>{let n=i2.find(t=>t.id===e),r=X.forge[e]||0,i=n.cost(r);X.rubis>=i&&r<n.max&&(X.rubis-=i,X.forge[e]=r+1,e8(),Cx.play(`level`),t())}}),t(),gx.append(e)}function h7(){let e=s7(`<h2>Comment jouer</h2><div class="how">${s5||t5.touch?`<div><b>Bouger</b><span>Pose le pouce à gauche de l'écran.</span></div><div><b>Viser</b><span>Automatique. Glisse à droite si tu veux viser toi-même.</span></div><div><b>Boutons</b><span>Esquive, pouvoir de la montre, et OVERWIND.</span></div>`:`<div><b>Bouger</b><span>ZQSD ou les flèches</span></div><div><b>Viser</b><span>La souris. Le tir est automatique.</span></div><div><b>Espace</b><span>Esquive (tu es intouchable)</span></div><div><b>E</b><span>Pouvoir de la montre active (ou clic droit)</span></div><div><b>R</b><span>OVERWIND, quand la tension est pleine</span></div><div><b>1 à 4</b><span>Changer de montre active (ou molette)</span></div>`}<div><b>OVERWIND</b><span>Tout se fige. Frappe tout ce que tu peux : les dégâts s'accumulent et éclatent d'un coup à la fin.</span></div><div><b>Esquive parfaite</b><span>Esquive juste avant le choc : le temps ralentit et ta tension monte.</span></div><div><b>Pièces</b><span>Les boss et les mécanismes dorés lâchent des pièces de montre. Monte-les à l'établi pour composer la tienne.</span></div><div><b>À plusieurs</b><span>Quand un équipier s'arrête, reste à côté de lui pour le remonter.</span></div></div><h2 style="font-size:24px;margin-top:26px">Combos</h2><div class="cb">${Object.entries(Cy).map(([e,t])=>`<div class="${X.combos[e]?``:`no`}"><b>${t.name}</b>${t.how}</div>`).join(``)}</div><div class="row"><button class="btn gh" data-a="x">Fermer</button></div>`,{x:()=>e.remove()})}function g7(e){let t=X.set,n=(e,n)=>`<div class="seg">${n.map(([n,r])=>`<button data-a="seg" data-k="${e}" data-v='${JSON.stringify(n)}' class="${t[e]===n?`on`:``}">${r}</button>`).join(``)}</div>`,r=s7(`<h2>Réglages</h2><div class="forge"><div class="set"><span>Volume<small>Bruitages seulement, il n'y a pas de musique</small></span><input type="range" min="0" max="1" step=".05" value="${t.vol}" aria-label="Volume"></div>${e?``:`<div class="set"><span>Difficulté</span>${n(`diff`,[[0,`Facile`],[1,`Normal`],[2,`Difficile`]])}</div>`}<div class="set"><span>Visée à la souris</span>${n(`aim`,[[`souris`,`Souris`],[`auto`,`Auto`]])}</div><div class="set"><span>Qualité</span>${n(`q`,[[`auto`,`Auto`],[`haute`,`Haute`],[`basse`,`Légère`]])}</div><div class="set"><span>Tremblements</span>${n(`shake`,[[0,`Non`],[.5,`Peu`],[1,`Oui`]])}</div><div class="set"><span>Chiffres de dégâts</span>${n(`nums`,[[!0,`Oui`],[!1,`Non`]])}</div><div class="set"><span>Vibrations</span>${n(`vib`,[[!0,`Oui`],[!1,`Non`]])}</div></div><p style="margin-top:16px;font-size:15px">Dans ce jeu, les montres agissent sur des mécanismes, pas sur le temps : le temps appartient à Allah seul. Aucun être vivant n'est représenté.</p><div class="row"><button class="btn" data-a="x">Fermer</button></div>`,{x:()=>{e8(),r.remove(),e||n7()},seg:(e,n)=>{t[n.dataset.k]=JSON.parse(e);for(let e of n.parentNode.children)e.classList.toggle(`on`,e===n);y5(),n.dataset.k===`q`&&(b5.scale=1,x5()),e8()}});r.querySelector(`input`).oninput=e=>{t.vol=+e.target.value,y5(),Cx.init(),Cx.play(`xp`)}}function _7(e=!1,t=null){if(Q===`dive`)return;Cx.init(),s5&&document.documentElement.requestFullscreen&&!document.fullscreenElement&&document.documentElement.requestFullscreen({navigationUI:`hide`}).catch(()=>{}),a5=e,Q=`dive`,gx.replaceChildren(),Cx.play(`special`);let n=e?o7():X.wear;e&&e5.show(n),c5(n);let r=performance.now(),i=()=>{let e=Math.min(1,(performance.now()-r)/850);if(e5.dive=e,e<1)return requestAnimationFrame(i);t?t():v7(n)};i()}function v7(e){let t=a5?{seed:a7(),unlocked:yy.map(e=>e.id),diff:1}:{seed:Math.random()*1e9|0,unlocked:[...X.unlocked],diff:X.set.diff,forge:X.forge};l5=`solo`,Z=new Cb({start:e,reve:X.reve,miss:a5?null:h5(),...t}),y7(a5?`Défi du jour`:`Première heure`)}function y7(e){Z.newbie=!X.parts.length&&l5!==`guest`,Ex.locals=l5===`duo`?[0,1]:[Z.local],Ex.start(Z),Ex.flash(`#fff`,1),Q=`play`,r5=1,u9=i5=0,b7.t=b7.seq=0,b7.ev=[],x7=0,t5.enabled=!0,navigator.wakeLock?.request(`screen`).catch(()=>{}),t5.edge={},t5.swap=-1,Cx.stopTick=!1,d9={},f9={},g9(),_x.hidden=!1,e7(),p9=0,m9=null,X.runs++,e8(),c5(Z.slots[0].id),C9(`I`,e)}var b7={t:0,seq:0,ev:[],at:0,inp:{},wait:new Map},x7=0,S7=()=>Math.random()*1e9|0,C7=e=>Z.players[e]?.name||``;function w7(){l5=`duo`;let[e,t]=f5;Z=new Cb({seed:S7(),diff:t,players:[e[0],{...e[1],miss:null}]}),y7(`Joueur 1 en vert, joueur 2 en orange`)}function T7(e,t){l5=`host`;let n=S7();b7.wait.clear();for(let e of u5.links)e.inp=null;for(let r of u5.links)r.i>0&&u5.send({t:`start`,seed:n,diff:t,you:r.i,list:e.map((e,t)=>({...e,miss:t===r.i?e.miss:null}))},r);Z=new Cb({seed:n,diff:t,players:e}),y7(`${e.length} joueurs`)}var E7=e=>u5?.links.find(t=>t.i===e),e9=e=>Number.isFinite(e)?e:0,t9=(e,t)=>Math.max(-t,Math.min(t,e9(e)));function n9(e,t){if(t instanceof ArrayBuffer&&Z){if(l5===`host`){if(t.byteLength!==32||e.i<1)return;let[n,r,i,a,o,s,c,l]=new Float32Array(t),u=e.inp||={net:!0,fire:!0,swap:-1};u.x=t9(n,30),u.y=t9(r,30),u.vx=t9(i,40),u.vy=t9(a,40),u.mx=t9(o,1),u.my=t9(s,1),u.aim=Number.isFinite(c)?c:null,u.tp=e9(l),u.age=0}else if(l5===`guest`&&Q!==`over`){let e;try{e=x8(t)}catch{return}let n=e.seq-b7.seq&65535;if(b7.seq&&n>32768)return;b7.seq=e.seq;let r=performance.now();C8(Z,e,Math.min(.5,(r-b7.at)/1e3)),b7.at=r}}}function r9(e,t){if(u5.role===`host`){if(l5!==`host`||!Z||e.i<1)return;let n=Z.players[e.i];if(t.t===`act`){let r=e.inp||={net:!0,fire:!0,swap:-1,mx:0,my:0,x:n.p.x,y:n.p.y,vx:0,vy:0,aim:null,tp:n.p.tp,age:0};t.d&&(r.dash=!0),t.s&&(r.special=!0),t.o&&(r.over=!0),Number.isInteger(t.w)&&t.w>=0&&(r.swap=t.w),t.d&&(r.mx=t9(t.mx,1),r.my=t9(t.my,1))}else if(t.t===`pick`&&e.ch?.[t.v]){let r=e.ch[t.v];e.ch=null,Z.as(e.i,()=>Z.choose(r,!1)),u5.send({t:`perks`,q:e.i,perks:n.perks}),Ex.model(r.id&&r.k===`new`?r.id:n.slots[0].id,e.i),b7.wait.delete(e.i),l9()}else t.t===`re`&&e.ch&&n.rerolls>0?(n.rerolls--,e.ch=Z.as(e.i,()=>Z.choices(3)),u5.send({t:`cards`,ch:e.ch,re:n.rerolls,left:b7.left},e)):t.t===`pause`&&Q===`play`?rS(n.name):t.t===`resume`&&Q===`pause`&&iS()}else{if(t.t===`start`){b7.early=[],_7(!1,()=>{l5=`guest`,Z=new Cb({seed:t.seed|0,diff:t.diff|0,players:t.list}),Z.ghost=!0,Z.local=t.you|0,Z.me=Z.players[Z.local],Z.me.miss=null,b7.at=performance.now(),y7(`${Z.np} joueurs`),b7.seq=0;let n=b7.early||[];b7.early=null;for(let t of n)r9(e,t)});return}if(b7.early){b7.early.push(t);return}if(l5!==`guest`||!Z)return;if(t.t===`ev`)for(let e of t.l)(e.t!==`dash`||e.q!==Z.local)&&Z.ev.push(e);else if(t.t===`cards`)b7.left=t.left,nS({who:Z.local,get:()=>t.ch,re:()=>t.re,onRe:()=>u5.send({t:`re`}),onPick:(e,t)=>{u5.send({t:`pick`,v:t}),c9([])}});else if(t.t===`wait`)Q===`cards`&&gx.querySelector(`.waitc`)&&c9(t.l);else if(t.t===`go`)(Q===`cards`||Q===`pause`)&&iS(!0);else if(t.t===`perks`){let e=Z.players[t.q];e&&(e.perks=t.perks||{})}else t.t===`pause`?Q===`play`&&rS(t.by,!0):t.t===`end`&&(Object.assign(Z,{score:t.score,time:t.time,kills:t.kills,rubis:t.rubis,hour:t.hour,won:t.won}),t.pl.forEach((e,t)=>Object.assign(Z.players[t]||{},e)),aS(t.won))}}function i9(e){if(l5===`guest`){[`play`,`cards`,`pause`].includes(Q)&&(a9=!0,aS(!1)),u5=null;return}if(l5!==`host`||!Z||e.i<1)return;let t=Z.players[e.i];t&&(t.out=!0,t.down=!1,Z.np=Z.players.filter(e=>!e.out).length,b7.wait.delete(e.i),Q!==`over`&&(T9(`${t.name} est parti`,`La partie continue`,x6[e.i]),Q===`cards`&&l9()))}var a9=!1;function o9(e){b7.t+=e,b7.t<.0625||(b7.t=Math.min(.03,b7.t-.0625),Z.seq=b7.seq=b7.seq+1&65535,Z.sendPicks=b7.seq%3==0,u5.fast(function(e){let t=new v8(b8,!0);return y8(t,e),b8.slice(0,t.o)}(Z)),s9())}function s9(){if(b7.ev.length){let e=E8(b7.ev);b7.ev=[],e.length&&u5.send({t:`ev`,l:e})}}var c9=e=>{e7(bx(`<h2>Pièce montée</h2><p class="waitc">${e.length?`On attend `+e.join(` et `)+`…`:`On attend les autres…`}</p>`,`cards`))};function l9(){if(Q!==`cards`)return;let e=[...b7.wait.keys()].map(C7);b7.wait.size?(u5.send({t:`wait`,l:e}),b7.wait.has(0)||c9(e)):(Z.pendingLevels=Math.max(0,Z.pendingLevels-1),eS(),s9(),Z.pendingLevels>0?tS():(u5.send({t:`go`}),iS(!0)))}var u9=0,$={},d9={},f9={},p9=0,m9=null,h9=-1;function g9(){_x.innerHTML=`<div class="hp"><div class="lv">${r8(`xpr`,46,7,`#ffd24a`)}<span id="lvn">1</span></div><div><div class="hpn"><span id="hpn"></span><span class="gem" id="rub">0</span></div><div class="bar" id="hpb"><u></u><i></i></div></div></div><div class="hr"><b id="hrn">I</b><small id="hrt"></small><div class="cx" hidden></div></div><div class="lb"><i></i><i></i></div><div class="boss" hidden><span></span><div><i></i></div></div><div class="tr"><span id="scr" style="font-variant-numeric:tabular-nums;font-weight:600"></span><button id="pau" aria-label="Pause">${n8.pause}</button></div><div class="team"></div><div class="tags"></div><div class="lag">La connexion a un trou…</div><div class="slots"></div><button class="ow" aria-label="Overwind">${r8(`ten`,46,6,`var(--ac)`)}<span>OVER<br>WIND</span><span class="key">R</span></button><button class="tb sp" aria-label="Pouvoir">${r8(`spr`,46,6,`var(--ac)`)}${n8.power}</button><button class="tb da" aria-label="Esquive">${r8(`dar`,46,6,`#fff`)}${n8.dash}</button><div class="stk"><span></span><small>à la suite</small></div><div class="joy" hidden><i></i></div><div class="joy" hidden><i></i></div>${yx.has(`fps`)?`<div class="fps"></div>`:``}`,($={xpr:hx(`#xpr`),lvn:hx(`#lvn`),hpn:hx(`#hpn`),hpb:hx(`#hpb`),hrn:hx(`#hrn`),hrt:hx(`#hrt`),boss:hx(`.boss`),scr:hx(`#scr`),rub:hx(`#rub`),slots:hx(`.slots`),ow:hx(`.ow`),ten:hx(`#ten`),spr:hx(`#spr`),dar:hx(`#dar`),stk:hx(`.stk`),cx:hx(`.cx`),lb:hx(`.lb`),joy:[..._x.querySelectorAll(`.joy`)],fps:hx(`.fps`)}).joy.forEach(e=>e.k=e.querySelector(`i`));let e=(e,t)=>e.addEventListener(`pointerdown`,e=>{e.preventDefault(),e.stopPropagation(),e.pointerType!==`mouse`&&t5.setTouch(),t5.press(t)});e($.ow,`over`),e(hx(`.tb.sp`),`special`),e(hx(`.tb.da`),`dash`),hx(`#pau`).addEventListener(`click`,()=>rS()),$.sc=0,$.team=hx(`.team`),$.tags=hx(`.tags`),$.lag=hx(`.lag`),$.team.classList.toggle(`duo2`,l5===`duo`),_x.classList.toggle(`mul`,Z.players.length>1),$.pl=Z.players.map(e=>{if(e.i===Z.local&&l5!==`duo`)return null;let t=bx(`<b>${e.name}</b><div class="bar"><i></i></div><div class="ws"></div>`,`tm`),n=bx(`<b>${e.name}</b><i></i>`,`tag3`);return t.style.setProperty(`--c`,x6[e.i]),n.style.setProperty(`--c`,x6[e.i]),e.i!==Z.local&&$.team.append(t),$.tags.append(n),{c:e,row:t,tag:n,bar:t.querySelector(`.bar i`),ws:t.querySelector(`.ws`),sig:``}}).filter(Boolean),v9()}function _9(){for(let e of $.pl){let t=e.c,n=t.p,r=t.out?`out`:t.down?`down`:``;e.st!==r&&(e.st=r,e.row.className=`tm `+r,e.tag.className=`tag3 `+r);let i=Math.max(0,t.down?t.rev:n.hp/n.max);e.bar.style.transform=`scaleX(${i})`;let a=t.slots.map(e=>e.id+e.lvl).join()+t.active;if(e.sig!==a&&(e.sig=a,e.ws.innerHTML=t.slots.map((e,n)=>`<img src="${v5(e.id,t.reve)}" alt="" class="${n===t.active?`on`:``}">`).join(``)),l5===`duo`&&t.slots[t.active]){let n=t.slots[t.active],r=n.smax?1-Math.max(0,n.scd)/n.smax:1;e.cd||=e.row.appendChild(bx(`<i></i>`,`cd`)),e.cd.firstChild.style.transform=`scaleX(${r})`,e.cd.classList.toggle(`rdy`,r>=1)}if(t.out){e.tag.hidden=!0;continue}let[o,s]=Ex.screen(n.x,n.y-1.7,1.6);s=1-s;let c=o<.02||o>.98||s<.06||s>.96,l=t.i===Z.local;e.tag.hidden=l&&!c&&!t.down&&Z.time>6;{let e=Math.max(.05,46/innerWidth);o=Math.max(e,Math.min(1-e,o))}s=Math.max(.1,Math.min(.92,s)),e.tag.classList.toggle(`off`,c),e.tag.style.transform=`translate(${o*100}vw,${s*100}vh) translate(-50%,-100%)`,x9(e.tag.lastChild,t.down?t.near?Math.round(t.rev*100)+` %`:`Remonte-moi`:``)}}function v9(){$.slots.innerHTML=Z.slots.map((e,t)=>`<button class="slot ${t===Z.active?`on`:``} ${e.lvl>5?`evo`:``}" style="--c:${xy[e.id].color}" data-i="${t}" aria-label="${xy[e.id].name}"><img src="${v5(e.id,Z.me.reve)}" alt="">${r8(`sl`+t,47,5,xy[e.id].color)}<em>${e.lvl>5?`★`:e.lvl}</em>${t===Z.active?`<span class="key" style="bottom:auto;top:-22px">E</span>`:``}</button>`).join(``),$.sig=y9(),$.sl=Z.slots.map((e,t)=>hx(`#sl`+t));for(let e of $.slots.children)e.addEventListener(`pointerdown`,t=>{t.preventDefault(),t.stopPropagation();let n=+e.dataset.i;n===Z.active?t5.press(`special`):t5.press(`swap`+n)});c5(Z.slots[Z.active].id)}var y9=()=>Z.active+Z.slots.map(e=>e.id+e.lvl).join(),b9=(e,t=1.35,n=220)=>e.animate([{transform:`scale(${t})`},{transform:`none`}],{duration:n,easing:`cubic-bezier(.2,1.6,.4,1)`}),x9=(e,t)=>{e._t!==t&&(e._t=t,e.textContent=t)};function S9(e){let t=Z,n=t.p;$.sig!==y9()&&v9(),$.pl.length&&_9(),$.lv0!==t.lvl&&($.lv0&&b9($.lvn.parentNode,1.7,420),$.lv0=t.lvl),$.sc+=(t.score-$.sc)*(1-Math.exp(-e*9)),t.score-$.sc<1&&($.sc=t.score),$.rb0!==t.rubis&&($.rb0!==void 0&&b9($.rub,1.5),$.rb0=t.rubis),x9($.lvn,t.lvl),i8($.xpr,t.xp/t.xpNeed()),x9($.hpn,`${Math.ceil(n.hp)} / ${n.max}`);let r=Math.max(0,n.hp/n.max);$.k!==r&&($.k=r,$.hpb.children[0].style.transform=$.hpb.children[1].style.transform=`scaleX(${r})`,$.hpb.classList.toggle(`low`,r<.3)),x9($.hrn,t.hour<=12?vy[t.hour]:`XII+`+(t.hour-12)),x9($.hrt,t.boss?``:Sx(Math.max(0,40-t.hourT))),x9($.scr,xx($.sc)),x9($.rub,String(t.rubis));let i=t.boss;$.boss.hidden=!i,i&&(x9($.boss.children[0],wy[i.type].name),$.boss.querySelector(`i`).style.transform=`scaleX(${Math.max(0,i.hp/i.max)})`),t.slots.forEach((e,n)=>{let r=e.scd>0?1-e.scd/(e.smax||1):1;i8($.sl[n],r);let i=$.slots.children[n];i.classList.contains(`rdy`)!==r>=1&&(i.classList.toggle(`rdy`,r>=1),r>=1&&t.time>1.5&&n===t.active&&(b9(i.querySelector(`img`),1.45,380),Cx.play(`rdy`))),n===t.active&&i8($.spr,r)}),i8($.dar,n.dashCd>0?1-n.dashCd/1.7:1);let a=t.over>0;i8($.ten,a?t.over/t.overMax:t.tension/100),$.ow.classList.toggle(`rdy`,!a&&t.tension>=100),$.ow.classList.toggle(`run`,a),$.stk.style.opacity=+(t.streak>=15),t.streak>=15&&$.st0!==t.streak&&($.st0=t.streak,x9($.stk.children[0],t.streak),performance.now()-($.stt||0)>90&&($.stt=performance.now(),b9($.stk.children[0],1.22,130)),$.fv!==t.fever&&($.fv=t.fever,$.stk.dataset.f=t.fever)),[t5.stick,t5.aimS].forEach((e,t)=>{let n=$.joy[t];n.hidden=!e,e&&(n.style.left=e.x0+`px`,n.style.top=e.y0+`px`,n.k.style.transform=`translate(${e.x-e.x0}px,${e.y-e.y0}px)`)}),$.fps&&x9($.fps,`${Math.round(b5.fps||0)} i/s · ×${b5.scale.toFixed(2)} · ${t.enemies.length} ennemis`);let o=t.bigT>0?[`geant`,t.bigT]:t.turboT>0?[`turbo`,t.turboT]:null,s=o?o[0]:t.cx;if($.cxk!==s&&($.cxk=s,$.cx.hidden=!s,s)){let e=o?t2[s]:e2[s];$.cx.style.setProperty(`--c`,e.color),$.cx.innerHTML=`<span>${e.name}</span><i></i>`}o&&($.cx.lastChild.style.transform=`scaleX(${o[1]/7})`),$.lb.classList.toggle(`on`,!!Ex.cine?.e),$.stk.style.fontSize=t.streak>=15?Math.min(92,40+t.streak*.16)+`px`:``,p9-=e;let c=t5.touch||s5;if(m9&&p9<=0&&(m9.remove(),m9=null,p9=1),!m9&&p9<=0){let e=(e,t,n)=>{!m9&&t&&!X.tips[e]&&(X.tips[e]=1,e8(),m9=bx(n,`tip`),_x.append(m9),p9=5)};if(l5===`duo`&&e(`duo`,t.time>.5,`Joueur 1 : ZQSD, Espace, E, R. Joueur 2 : flèches, Entrée, Maj droite, Ctrl droite.`),l5===`duo`)return;e(`move`,t.time>.5,c?`Pose ton pouce à gauche pour bouger. Tu tires tout seul.`:`ZQSD pour bouger, la souris pour viser. Tu tires tout seul.`),e(`dash`,t.time>9,c?`Le bouton flèche sert à esquiver : rien ne te touche pendant l'élan.`:`Espace pour esquiver : rien ne te touche pendant l'élan.`),e(`spec`,t.time>18&&t.slots[t.active].scd<=0,c?`Touche l'éclair : ${xy[t.slots[t.active].id].special}.`:`Appuie sur E : ${xy[t.slots[t.active].id].special}.`),e(`over`,t.tension>=100,c?`Tension pleine ! Touche OVERWIND, puis frappe tout ce qui est figé.`:`Tension pleine ! Appuie sur R, puis frappe tout ce qui est figé.`),e(`swap`,t.slots.length>1,c?`Touche une montre pour la mettre au centre : c'est son pouvoir que tu utilises.`:`Touches 1 à 4 : change la montre active, et donc ton pouvoir.`)}}function C9(e,t,n){let r=bx(`<b>${e}</b><span>${t}</span>`,`ban`+(n?` red`:``));_x.append(r),setTimeout(()=>r.remove(),2600)}var w9=[``,`Première`,`Deuxième`,`Troisième`,`Quatrième`,`Cinquième`,`Sixième`,`Septième`,`Huitième`,`Neuvième`,`Dixième`,`Onzième`,`Douzième`],T9=(e,t,n)=>{_x.querySelector(`.cbo`)?.remove();let r=bx(e+(t?`<small>${t}</small>`:``),`cbo`);r.style.setProperty(`--c`,n),_x.append(r),setTimeout(()=>r.remove(),1100)};function E9(e){e.t===`kill`&&e.elite?u7(`elite`):e.t===`bossdead`?u7(e.type):e.t===`evo`?(u7(`evo`),Z.evos>1&&u7(`evo2`)):e.t===`streak`?(e.n>=120&&u7(`serie`),e.n>=350&&u7(`serie2`)):e.t===`squish`?Z.crushed>=40&&u7(`ecrase`):e.t===`pile`?Z.piles>=10&&u7(`pile`):e.t===`intact`?u7(`intact`):e.t===`chosen`?[`emeraude`,`etoilee`,`vibrante`].every(e=>Z.slot(e))&&u7(`cadeaux`):e.t===`combo`&&Object.keys(Cy).every(e=>X.combos[e])&&u7(`combos`)}function eS(){for(let e of Z.ev){if(Ex.on(e),l5===`host`&&b7.ev.push(e),e.t===`gotpart`)g5(e.q)&&!(l5===`duo`&&e.q)&&lS(e.id);else if(e.t===`perfect`)e.q===Z.local&&++x7>=10&&u7(`parfait`),g5(e.q)&&(f9._=performance.now(),T9(`Esquive parfaite`,``,`#8af0ff`));else if(e.t===`multi`){let t=performance.now();g5(e.q)&&(e.n>=8||t-(f9._||0)>1500)&&(f9._=t,T9(`${e.n>=24?`Cataclysme`:e.n>=15?`Démolition`:e.n>=9?`Avalanche`:`Rafale`} ×${e.n}`,``,e.n>=15?`#ff5a3c`:`#ffb648`))}else e.t===`down`?g5(e.q)&&l5!==`duo`?C9(`Arrêtée`,`Un équipier peut te remonter`,!0):T9(`${C7(e.q)} est à l'arrêt`,`Reste à côté pour le remonter`,`#ff6a48`):e.t===`wound`&&(T9(e.by>=0?`${C7(e.by)} a remonté ${C7(e.q)}`:`${C7(e.q)} repart`,``,x6[e.q]),e.by===Z.local&&u7(`equipe`));if(p5()&&!g5(e.q)&&(e.t===`gotbonus`||e.t===`evo`))e.t===`evo`&&T9(`${C7(e.q)} : ${by[e.id].name}`,``,`#ffd24a`);else if(!(e.t===`gotbonus`&&e.self)){if(e.t===`streak`)f9._=performance.now(),T9(n2[e.i][1],`${e.n} à la suite`,`#ffd24a`);else if(e.t===`gotbonus`)f9._=performance.now(),T9(t2[e.v].name,t2[e.v].desc,t2[e.v].color);else if(e.t===`evo`){let t=bx(`<small>Chef-d'œuvre</small><b>${by[e.id].name}</b><span>${by[e.id].desc}</span>`,`ban evo`);_x.append(t),setTimeout(()=>t.remove(),3200)}}if(e.t===`combo`){let t=performance.now(),n=!X.combos[e.id];if(n&&(X.combos[e.id]=1,e8()),n||t-(f9[e.id]||0)>9e3&&t-(f9._||0)>1600){f9[e.id]=f9._=t,_x.querySelector(`.cbo`)?.remove();let r=bx(Cy[e.id].name+(n?`<small>Nouveau combo</small>`:``),`cbo`);r.style.setProperty(`--c`,xy[Z.slots[Z.active].id].color),_x.append(r),setTimeout(()=>r.remove(),1100)}}else if(e.t===`hour`){if(e.h%3){let t=e2[e.cx];C9(e.h<=12?vy[e.h]:`XII+`+(e.h-12),t?`<strong style="color:${t.color}">${t.name}</strong>${t.desc}`:w9[e.h]+` heure`)}}else e.t===`boss`?C9(vy[(Z.hour-1)%12+1],wy[e.type].name,!0):e.t===`swap`||e.t===`chosen`?e.q===Z.local&&v9():e.t===`dead`?(Z.dead=!0,l5!==`guest`&&setTimeout(()=>aS(!1),1500)):e.t===`win`?(Z.won=!0,l5!==`guest`&&(u9=2.2)):e.t===`rewind`&&C9(`↺`,`Dernier remontage`,!1);E9(e)}Z.ev.length=0}function tS(){let e=(e,t)=>nS({who:e,get:()=>Z.as(e,()=>Z.choices(3)),re:()=>Z.players[e].rerolls,onRe:()=>{Z.players[e].rerolls--},onPick:n=>{Z.as(e,()=>Z.choose(n,!1)),n.k===`new`&&Ex.model(n.id,e),t()}});if(l5===`host`){Q=`cards`,b7.wait.clear(),b7.left=25,o9(1),b7.wait.set(0,1);for(let e of u5.links)e.i>0&&!Z.players[e.i]?.out&&(b7.wait.set(e.i,1),e.ch=Z.as(e.i,()=>Z.choices(3)),u5.send({t:`cards`,ch:e.ch,re:Z.players[e.i].rerolls,left:25},e));clearTimeout(b7.tm);let t=Z.lvl*100+Z.pendingLevels;b7.tm=setTimeout(()=>{if(Q===`cards`&&t===Z.lvl*100+Z.pendingLevels){for(let e of b7.wait.keys()){let t=E7(e),n=e?t?.ch?.[0]:Z.as(0,()=>Z.choices(3))[0];t&&(t.ch=null),n&&Z.as(e,()=>Z.choose(n,!1)),u5.send({t:`perks`,q:e,perks:Z.players[e].perks})}b7.wait.clear(),l9()}},26e3),e(0,()=>{u5.send({t:`perks`,q:0,perks:Z.players[0].perks}),b7.wait.delete(0),l9()});return}let t=()=>{Z.pendingLevels--,eS(),Z.pendingLevels>0?tS():(Q=`play`,e7(),r5=.15,t5.edge={})};e(0,l5===`duo`?()=>e(1,t):t)}function nS({who:e,get:t,re:n,onRe:r,onPick:i}){Q=`cards`,t5.edge={};let a,o=bx(``,`cards`),s=performance.now(),c=Z.players[e],l=c.slots,u=l5!==`solo`;l5===`duo`&&o.style.setProperty(`--w`,x6[e]);let d=()=>{a=t(),o.innerHTML=`<h2>${u&&l5===`duo`?`<span style="color:${x6[e]}">${c.name}</span>, à toi`:a[0].k===`evo`?`Un chef-d'œuvre est prêt`:`Une pièce à monter`}</h2>${p5()?`<div class="left" style="animation-duration:${b7.left}s"></div>`:``}<div class="cl">${a.map((e,t)=>{let n,r,i,a,o,s=5;if(e.k===`evo`){let t=by[e.id];n=t.name,r=t.desc,i=`#ffd24a`,o=`Chef-d'œuvre`,s=0,a=`<img src="${v5(e.id,c.reve)}" alt="">`}else if(e.k===`perk`){let t=o5(e.id),s=l.find(t=>t.lvl<6&&by[t.id].perk===e.id);n=t.name,r=t.desc+(s?`<span class="hint">Pièce maîtresse de ${xy[s.id].name}</span>`:``),i=`#c9d6e2`,a=n8[t.icon],o=`Pièce`}else if(e.k===`heal`)n=`Révision complète`,r=`Répare toute ta solidité.`,i=`#4dffa0`,a=n8.heal,o=`Entretien`;else{let t=xy[e.id];n=t.name,i=e.id===`reve`?c.rs.color:t.color,a=`<img src="${v5(e.id,c.reve)}" alt="">`,r=e.k===`new`?t.desc:t.lv[e.lvl-2],o=e.k===`new`?`Nouvelle montre`:`Niveau `+e.lvl}return`<button class="card ${e.k}" style="--c:${i}" data-a="pick" data-v="${t}"><span class="pic">${a}</span><span class="k">${o}</span><h3>${n}</h3><p>${r}</p><span class="dots">${[...Array(s)].map((t,n)=>`<i class="${n<e.lvl-1?`on`:n===e.lvl-1?`nw`:``}"></i>`).join(``)}</span></button>`}).join(``)}</div>${n()>0?`<button class="btn gh" data-a="re">Changer les cartes (${n()})</button>`:``}`},f=!1,p=e=>{f||performance.now()-s<330||!a[e]||(f=!0,Cx.play(`card`),o.querySelectorAll(`.card`).forEach((t,n)=>t.classList.add(n===e?`yes`:`non`)),setTimeout(()=>{o.remove(),i(a[e],e)},230))},m=()=>{!f&&n()>0&&(r(),Cx.play(`wind`),l5!==`guest`&&d())};t7(o,{pick:e=>p(+e),re:m}),o._pick=p,o._re=m,d(),e7(o)}function rS(e,t){if(Q!==`play`||l5===`guest`&&!t&&(u5?.send({t:`pause`}),!document.hidden))return;l5===`host`&&u5.send({t:`pause`,by:e||C7(0)}),Q=`pause`;let n=s7(`<h2>Pause</h2><p>${e?e+` a mis en pause. `:``}${w9[Math.min(12,Z.hour)]} heure, ${xx(Z.score)} points</p><div class="row"><button class="btn" data-a="go">Reprendre</button><button class="btn gh" data-a="set">Réglages</button><button class="btn gh" data-a="quit">${l5===`guest`?`Quitter la partie`:`Terminer la partie`}</button></div>`,{go:()=>iS(),set:()=>g7(!0),quit:()=>{Z.dead=!0,l5===`guest`&&(u5?.close(),d5=u5=null),aS(Z.won)}});n._pause=1}function iS(e){l5===`guest`&&e!==!0?u5?.send({t:`resume`}):(l5===`host`&&u5.send({t:`go`}),e7(),Q=`play`,r5=p5()?1:.1,t5.edge={})}function aS(e){if(Q===`over`)return;Q=`over`,t5.enabled=!1,clearTimeout(b7.tm);let t=Z;l5===`host`&&(s9(),u5.send({t:`end`,won:e,score:t.score,time:t.time,kills:t.kills,rubis:t.rubis,hour:t.hour,pl:t.players.map(e=>({dmgBy:e.dmgBy,kills:e.kills,saves:e.saves,falls:e.falls}))}));let n=!a5&&t.hour>=3&&!cS.length?i3(h5(),Math.random):null;n&&(X.parts.push(n),m5.add(n),cS.push(n));let r=[...cS];cS=[],X.wear===`reve`&&t.hour>6&&t.players[t.local].reve&&u7(`reve`);let i=Math.round(t.rubis*(1+.15*(X.forge.luck||0))*(t.diff===2&&!a5?1.5:1));X.rubis+=i;let a=!a5&&t.score>X.best;a&&(X.best=t.score),a5&&(X.daily?.d!==a7()||t.score>X.daily.s)&&(X.daily={d:a7(),s:t.score}),X.bestHour=Math.max(X.bestHour,t.hour),e8(),_x.hidden=!0,e7();let o=a9;a9=!1;let s=Object.entries(t.dmgBy||{}).filter(e=>xy[e[0]]).sort((e,t)=>t[1]-e[1]).slice(0,4),c=s[0]?.[1]||1,l=yy.filter(e=>!X.unlocked.includes(e.id)).sort((e,t)=>e.cost-t.cost)[0];sS(s7(`<h2>${e?`Minuit passé`:o?`L'hôte est parti`:`Mécanisme arrêté`}</h2><p>${a?`<b class="rec">Nouveau record.</b> `:``}${e?``:`${l5===`solo`?`Tu es tombé`:`Vous êtes tombés`} à la ${w9[Math.min(12,t.hour)].toLowerCase()} heure. `}${l?X.rubis>=l.cost?`Tu peux débloquer ${l.name} dans la vitrine.`:`Encore ${l.cost-X.rubis} rubis pour ${l.name}.`:``}</p><div class="stats"><div><b data-n="${Math.round(t.score)}">0</b>points</div><div><b>${Sx(t.time)}</b>de jeu</div><div><b data-n="${t.kills}">0</b>mécanismes</div><div><b style="color:#ff5b83" data-n="${i}" data-p="+">0</b>rubis</div></div>${r.length?`<div class="loot"><h3>${r.length>1?r.length+` nouvelles pièces`:`Une nouvelle pièce`}</h3><div>${r.map(e=>{let t=C4(e);return`<div class="lp" style="--c:${t.color}"><i></i><b>${t.name}</b><small>${t.what}</small></div>`}).join(``)}</div></div>`:``}${t.players.length>1?`<div class="team2">${t.players.map(e=>`<div style="--c:${x6[e.i]}"><b>${e.name}</b><span>${xx(e.kills)} mécanismes</span><span>${e.saves?e.saves+(e.saves>1?` remontages`:` remontage`):``}</span></div>`).join(``)}</div>`:``}<div class="dm">${s.map(([e,n],r)=>`<div style="--c:${xy[e].color}"><img src="${v5(e,t.players[t.local].reve)}" alt=""><span>${xy[e].name}<u style="width:${n/c*100}%;animation-delay:${r*.1}s"></u></span><span>${n>9999?xx(n/1e3)+` k`:xx(n)}</span></div>`).join(``)}</div><div class="row"><button class="btn" data-a="re">${p5()&&u5?`Retour au salon`:`Rejouer`}</button>${r.length?`<button class="btn gold" data-a="etb">Monter mes pièces</button>`:``}<button class="btn gh" data-a="home">Menu</button><button class="btn gh" data-a="share">Partager</button></div>`,{etb:()=>{oS(),uS(),r7()},re:()=>{let e=a5,t=l5;uS(),(t===`host`||t===`guest`)&&u5?(l5=`solo`,c5(X.wear),d5.freed()):t===`duo`?_7(!1,w7):t===`solo`?_7(e):i7()},home:()=>{oS(),uS(),n7()},share:async(e,n)=>{let r=`OVERWIND : ${xx(t.score)} points, ${t.won?`minuit passé`:`heure `+vy[Math.min(12,t.hour)]}, avec ${t.slots.map(e=>xy[e.id].name).join(`, `)}.`;try{navigator.share?await navigator.share({title:`OVERWIND`,text:r,url:location.origin+location.pathname}):(await navigator.clipboard.writeText(r+` `+location.origin+location.pathname),n.textContent=`Copié`)}catch{}}},`end`),e||a)}var oS=()=>{u5?.close(),d5=u5=null};async function sS(e,t){let n=e=>new Promise(t=>setTimeout(t,e)),r=[...e.querySelectorAll(`.lp`)];r.forEach(e=>e.classList.add(`hid`)),await n(320);for(let t of e.querySelectorAll(`[data-n]`)){if(!e.isConnected)return;let n=+t.dataset.n,r=performance.now(),i=Math.min(850,260+n*4);await new Promise(e=>{let a=()=>{let o=Math.min(1,(performance.now()-r)/i),s=n*(1-(1-o)**3);t.textContent=(t.dataset.p||``)+xx(s),o<1?(Cx.play(`count`,o),requestAnimationFrame(a)):e()};a(),setTimeout(()=>{t.textContent=(t.dataset.p||``)+xx(n),e()},i+250)}),b9(t,1.45,300),Cx.play(`stamp`)}for(let t of r){if(await n(260),!e.isConnected)return;t.classList.remove(`hid`),t.classList.add(`in`),Cx.play(`part`)}t&&e.isConnected&&(e.querySelector(`.box`).classList.add(`gold`),Cx.play(`evo`))}var cS=[];function lS(e){let t=bx(``,`toast part`);if(e){if(X.parts.includes(e))return;X.parts.push(e),m5.add(e),cS.push(e),e8();let n=C4(e);t.style.setProperty(`--c`,n.color),t.innerHTML=`<i></i><span><small>${n.what}, famille ${m4[n.fam].name}</small><b>${n.name}</b><small>${n.desc}</small></span>`}else t.innerHTML=`<span><b>Collection complète</b><small>+10 rubis</small></span>`;t.style.setProperty(`--n`,document.querySelectorAll(`.toast`).length),document.body.append(t),setTimeout(()=>t.remove(),4200)}function uS(){e7(),Q=`title`,e5.id&&(e5.cache[e5.id].group.visible=!1),e5.id=null,e5.show(X.wear)}var dS=0,fS=!1,pS=()=>[`play`,`cards`,`pause`,`over`,`end`].includes(Q)&&Z,mS=new Float32Array(8);function hS(e){if(Ex.slowReq!==void 0&&(p5()||(r5=Math.min(r5,Ex.slowReq)),Ex.slowReq=void 0),l5===`guest`){Ex.cine=null,Ex.hitstop=0;let t=t5.read(Ex,Z);if((t.dash||t.special||t.over||t.swap>=0)&&u5?.send({t:`act`,d:t.dash&&Z.p.dashCd<=0,s:t.special,o:t.over,w:t.swap,mx:t.mx,my:t.my}),Z.dead||w8(Z,e,t),b7.t+=e,b7.t>.032){b7.t=0;let e=Z.p;mS.set([e.x,e.y,e.vx,e.vy,t.mx,t.my,t.aim??NaN,e.tp]),u5?.fast(mS.buffer.slice(0))}return $.lag?.classList.toggle(`on`,performance.now()-b7.at>1200),e}if(l5===`host`){Ex.cine=null,Ex.hitstop=0;let t=[t5.read(Ex,Z)];for(let e of u5.links)e.i>0&&e.inp&&(t[e.i]=e.inp);let n=Math.ceil(e/.0201);for(let r=0;r<n;r++){Z.step(e/n,t);for(let e of t)e&&(e.dash=e.special=e.over=!1,e.swap=-1)}return e}if(i5>0)return i5-=e,0;(r5+=(1-r5)*(1-Math.exp(-e*5)))>.98&&(r5=1);let t=l5===`duo`?t5.readTwo(Z):t5.read(Ex,Z),n=[].concat(t);if(Ex.cine){r5=Math.min(r5,Ex.cine.sl);for(let e of Z.players)e.p.inv=Math.max(e.p.inv,.4)}let r=e*r5,i=Math.ceil(r/.0201);for(let e=0;e<i;e++){Z.step(r/i,t);for(let e of n)e.dash=e.special=e.over=!1,e.swap=-1}return r}function gS(){let e=t5.padMenu();if(!e)return;let t=gx.lastElementChild;if(!t)return;let n=[...t.querySelectorAll(`button:not(:disabled)`)].filter(e=>e.offsetParent&&!e.classList.contains(`toy`)),r=n.indexOf(document.activeElement);e===`ok`?r>=0?n[r].click():n[0]?.focus():e===`st`?Q===`pause`&&iS():e===`no`?t.querySelector(`[data-a=back],[data-a=x]`)?.click():(r=r<0?0:(r+(e===`l`||e===`u`?-1:1)+n.length)%n.length,n[r]?.focus(),Cx.play(`tap`))}function _S(e){requestAnimationFrame(_S);let t=(e-dS)/1e3;dS=e;let n=Math.min(.05,Math.max(5e-4,t));S5(t),Tx.tick(n),Q!==`play`&&gS(),vS(n,!(s5&&Q!==`play`&&Q!==`cards`&&gx.querySelector(`.sheet`))||(fS=!fS))}function vS(e,t=!0){if(pS()){let n=0;if(Q===`play`){n=hS(e),window.__bot&&window.__bot(Z),eS(),l5===`host`&&o9(e),Ex.hitstop&&(i5=Math.max(i5,Ex.hitstop),Ex.hitstop=0),u9>0&&!Z.dead&&Z.pendingLevels<=0&&(u9-=e)<=0?p5()?(X.wins++,aS(!0)):(Q=`end`,Cx.stopTick=!0,X.wins++,s7(`<h2>Minuit. Tu as tenu.</h2><p>Les douze heures sont passées et le Grand Mouvement est à l'arrêt.</p><div class="row"><button class="btn" data-a="more">Heures supplémentaires</button><button class="btn gh" data-a="stop">Voir le bilan</button></div>`,{more:()=>{Cx.stopTick=!1,iS()},stop:()=>aS(!0)})):Z.dead||(S9(e),l5!==`guest`&&Z.pendingLevels>0&&Z.over<=0&&Z.rewT<=0&&!Ex.cine&&tS());let t=Math.floor(Z.time*(1+Z.fever*.5)*(Z.p.hp<Z.p.max*.3?2:1));t!==h9&&(h9=t,Cx.tick(Z.p.hp<Z.p.max*.3))}Q!==`pause`&&Ex.update(Q===`cards`?e*.12:e,n),t&&Ex.render()}else e5.update(e,Q===`vitrine`?`vitrine`:`title`),t&&e5.render()}(async function(){let e=e=>hx(`#load`).style.setProperty(`--p`,e),t=()=>new Promise(e=>setTimeout(e,0));await Promise.race([Promise.all([600,800].map(e=>document.fonts.load(`${e} 40px "Jost Variable"`))),new Promise(e=>setTimeout(e,3e3))]);try{wx=new bv({canvas:vx,antialias:!1,powerPreference:`high-performance`,stencil:!1})}catch{hx(`#load p`).textContent=`Ton navigateur bloque la 3D (WebGL). Essaie avec Chrome, Edge ou Safari à jour.`;return}wx.shadowMap.enabled=!0,wx.shadowMap.type=1,wx.info.autoReset=!0,Tx=new Ev(wx),s5&&(Tx.nLev=5);let n=ey(wx);e(.1),await t(),e5=new tb(wx,Tx,n),Ex=new C6(wx,Tx,n,Cx),s5&&Ex.sun.shadow.mapSize.set(1024,1024),t5=new ob(hx(`#pad`)),y5(),e(.3),wx.setPixelRatio(1),wx.setSize(224,224,!1),Tx.setSize(224,224);for(let n=0;n<yy.length;n++)e5.thumb(yy[n].id),n5[yy[n].id]=vx.toDataURL(`image/webp`,.9),e(.3+.6*(n+1)/yy.length),await t();e5.cfg=X.reve,e5.id=null;for(let e in e5.cache)e5.cache[e].group.visible=!1;x5(),E5(),Z=new Cb({start:`emeraude`}),Ex.start(Z);for(let e of[`gear`,`quartz`])Z.spawn(e,3,3,0);Z.spawn(`b3`,6,6,0),Z.step(.016,{mx:0,my:0,aim:0,fire:!0,swap:-1}),Ex.update(.016,.016),Ex.render(),Z=null,e(1),t5.onKey=(e,t)=>{let n=gx.lastElementChild;if(Q===`cards`){let t=[`Digit1`,`Digit2`,`Digit3`].indexOf(e);if(t>=0&&n?._pick?.(t),e===`KeyR`&&n?._re?.(),e.startsWith(`Arrow`)){let t=[...n?.querySelectorAll(`.card`)||[]];t[(t.indexOf(document.activeElement)+(e===`ArrowLeft`||e===`ArrowUp`?-1:1)+t.length)%t.length]?.focus()}}else e===`Escape`||e===`KeyP`?Q===`play`?rS():Q===`pause`?n?._pause?iS():n?.querySelector(`[data-a=x]`)?.click():Q===`vitrine`?n7():Q===`title`&&n?.querySelector(`[data-a=x]`)?.click():Q===`vitrine`&&(e===`ArrowLeft`||e===`ArrowRight`)&&n?._key?.(e===`ArrowLeft`?-1:1)},t5.onBlur=()=>{Q===`play`&&!p5()&&!yx.has(`bot`)&&rS()},addEventListener(`pagehide`,()=>u5?.close()),document.addEventListener(`visibilitychange`,()=>{document.hidden&&Q===`play`&&!yx.has(`bot`)&&rS(),document.hidden||(dS=performance.now())});for(let e of[`pointerdown`,`pointerup`,`touchend`,`click`,`keydown`])addEventListener(e,()=>Cx.init(),{capture:!0,passive:!0});n7();{let e=yx.get(`salon`);e&&(i7(),d5.invite(e))}yx.has(`debug`)&&console.log(`chargement`,Math.round(performance.now()),`ms`),hx(`#load`).classList.add(`off`),setTimeout(()=>hx(`#load`).remove(),700),dS=performance.now(),requestAnimationFrame(_S),yx.has(`debug`)&&(window.OW={audio:Cx,thumbs:n5,get sim(){return Z},view:Ex,show:e5,post:Tx,qual:b5,renderer:wx,input:t5,save:X,begin:(e=`emeraude`,t=!1)=>{a5=t,v7(e)},run:(e,t=1/60)=>{for(let n=0;n<e;n++)Q===`cards`&&gx.lastElementChild._pick&&(Z.choose(Z.choices(3)[0]),gx.replaceChildren(),Z.pendingLevels>0||(Q=`play`)),Tx.tick(t),vS(t,n===e-1)},get state(){return Q},title:n7,vitrine:p7,finish:aS,cards:tS,etabli:r7,plusieurs:i7,get mode(){return l5},get room(){return u5},get lobby(){return d5},net:b7,thumb:v5,gotPart:lS,startDuo:(e,t=1)=>{f5=[e,t],w7()}})})(),`serviceWorker`in navigator&&addEventListener(`load`,()=>navigator.serviceWorker.register(`./sw.js`).catch(()=>{}));