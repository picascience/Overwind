// Les images peintes (faites par Antigravity, converties par tools/images.mjs). Tout est facultatif : sans image, le jeu dessine lui-même.
import * as THREE from 'three';
import IMG from './images.json';
export const art = n => IMG[n] ? `./img/${n}.webp?${IMG[n]}` : null;
export const blank = new THREE.DataTexture(new Uint8Array([128, 128, 128, 255]), 1, 1); blank.needsUpdate = true;
const cache = new Map();
export function artTex(n, then) {
  const u = art(n); if (!u) return; let t = cache.get(n); if (!t) cache.set(n, t = new Promise(ok => new THREE.TextureLoader().load(u, x => { x.colorSpace = THREE.SRGBColorSpace; x.wrapS = x.wrapT = n.startsWith('sol') ? THREE.RepeatWrapping : THREE.MirroredRepeatWrapping; x.anisotropy = 8; ok(x); }, undefined, () => { cache.delete(n); ok(null); })));
  t.then(x => x && then(x));
}
// charge une image d'interface à l'avance, pour qu'elle soit là au bon moment
export const preload = n => { const u = art(n); if (u) { const i = new Image(); i.src = u; } };
