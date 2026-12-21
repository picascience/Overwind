const KEY = 'overwind.v1';
const DEF = { rubis: 0, unlocked: ['emeraude', 'tourbillon', 'detonante', 'detective', 'retrograde'], wear: 'emeraude', forge: {}, best: 0, bestHour: 0, wins: 0, runs: 0, combos: {}, daily: null, tips: {}, set: { vol: 0.8, vib: true, shake: 1, nums: true, q: 'auto', diff: 1, aim: 'souris' } };
let d; try { d = JSON.parse(localStorage.getItem(KEY)) || {}; } catch { d = {}; }
export const save = { ...structuredClone(DEF), ...d, set: { ...DEF.set, ...(d.set || {}) } };
export const persist = () => { try { localStorage.setItem(KEY, JSON.stringify(save)); } catch { } };
