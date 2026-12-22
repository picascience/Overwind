import { W } from './sim/data.js'; import { BR } from './sim/breloques.js'; import { valid } from './sim/ascension.js';
const KEY = 'overwind.v1', BAK = KEY + '.bak', TAG = 'OVERWIND1.';
const DEF = { rubis: 0, unlocked: ['emeraude', 'tourbillon', 'detonante', 'detective', 'retrograde', 'etoilee', 'vibrante', 'chrono', 'gousset', 'connectee', 'envers'], marks: {}, wear: 'emeraude', forge: {}, best: 0, bestHour: 0, wins: 0, runs: 0, combos: {}, daily: null, tips: {}, syn: {}, trio: {}, duel: { w: 0, l: 0, b: [0, 0, 0] }, sty: 0, parts: [], stars: {}, world: 'cadran', xp: 0, trail: 'aucun', ctr: null, mast: {}, asc: null, tour: { n: 0, w: 0, top: 0, bc: 0, best: 0, cran: 0 }, brel: { on: 'rouage', own: { rouage: 0 } }, trv: {}, stats: { n: 0, t: 0, k: 0, b: 0, g: 0, p: 0, d: 0, s: 0, v: 0 }, reve: null, name: '', set: { vol: 0.8, vib: true, shake: 1, nums: true, q: 'auto', diff: 1, aim: 'souris' } };
const obj = v => v !== null && typeof v === 'object' && !Array.isArray(v), kind = v => Array.isArray(v) ? 'liste' : typeof v;
// un code peut venir de n'importe qui : rien de ce qui pourrait devenir du HTML ne passe
const txt = s => s.replace(/[<>"&`]/g, '').slice(0, 200);
function wash(v, n = 0) {
  if (typeof v === 'string') return txt(v); if (typeof v === 'number') return Number.isFinite(v) ? v : 0; if (typeof v === 'boolean' || v === null) return v; if (typeof v !== 'object' || n > 6) return null;
  if (Array.isArray(v)) return v.slice(0, 2000).map(q => wash(q, n + 1)); const o = {}; for (const k of Object.keys(v).slice(0, 2000)) if (k !== '__proto__') o[txt(k)] = wash(v[k], n + 1); return o;
}
// garde ce qui a la bonne forme, remplace le reste par la valeur de départ
export function clean(d) {
  if (!obj(d)) return null; d = wash(d); const fit = (a, b) => { const o = { ...b }; for (const k in a) if (!(k in b) || (b[k] === null ? a[k] === null || obj(a[k]) : kind(a[k]) === kind(b[k]) && a[k] !== null)) o[k] = a[k]; return o; };
  const s = fit(d, structuredClone(DEF)); s.set = fit(s.set, DEF.set); s.duel = fit(s.duel, DEF.duel); s.tour = fit(s.tour, DEF.tour); s.tour.top = Math.max(0, Math.min(10, s.tour.top | 0)); s.stats = fit(s.stats, DEF.stats); s.brel = fit(s.brel, DEF.brel); for (const k in s.brel.own) if (!Object.hasOwn(BR, k) || typeof s.brel.own[k] !== 'number') delete s.brel.own[k]; s.brel.own.rouage ||= 0; if (s.brel.on && !(s.brel.on in s.brel.own)) s.brel.on = 'rouage'; if (s.asc && !valid(s.asc, W)) s.asc = null; s.set.diff = [0, 1, 2].includes(s.set.diff) ? s.set.diff : 1; s.set.vol = Math.min(1, Math.max(0, s.set.vol));
  s.unlocked = [...new Set([...s.unlocked.filter(id => typeof id === 'string' && Object.hasOwn(W, id) && id !== 'reve'), ...DEF.unlocked])]; if (!Object.hasOwn(W, s.wear)) s.wear = 'emeraude'; return s;
}
const read = k => { try { return clean(JSON.parse(localStorage.getItem(k))); } catch { return null; } };
const main = read(KEY); export const save = main || read(BAK) || clean({}); let locked = false;
// la copie de secours est celle du dernier démarrage réussi
if (main) try { localStorage.setItem(BAK, JSON.stringify(main)); } catch { }
export const persist = () => { if (!locked) try { localStorage.setItem(KEY, JSON.stringify(save)); } catch { } };
// demande au navigateur de ne pas effacer la progression quand il manque de place
export const keep = () => navigator.storage?.persist?.().catch(() => false);
export const toCode = (s = save) => TAG + btoa(String.fromCharCode(...new TextEncoder().encode(JSON.stringify(s)))).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
export function fromCode(t) { try { t = String(t).replace(/\s+/g, ''); if (!t.startsWith(TAG) || t.length > 4e5) return null; const o = JSON.parse(new TextDecoder().decode(Uint8Array.from(atob(t.slice(TAG.length).replace(/-/g, '+').replace(/_/g, '/')), c => c.charCodeAt(0)))); return obj(o) && 'rubis' in o ? clean(o) : null; } catch { return null; } }
// remplace tout, garde l'ancienne progression en secours ; la page doit être rechargée ensuite
export function restore(s) { const old = JSON.stringify(save); localStorage.setItem(KEY, JSON.stringify(s)); locked = true; try { localStorage.setItem(KEY + '.avant', old); } catch { } }
