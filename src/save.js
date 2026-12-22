const KEY = 'overwind.v1';
const DEF = { rubis: 0, unlocked: ['emeraude', 'tourbillon', 'detonante', 'detective', 'retrograde', 'etoilee', 'vibrante', 'chrono', 'gousset', 'connectee', 'envers'], marks: {}, wear: 'emeraude', forge: {}, best: 0, bestHour: 0, wins: 0, runs: 0, combos: {}, daily: null, tips: {}, syn: {}, trio: {}, duel: { w: 0, l: 0, b: [0, 0, 0] }, sty: 0, parts: [], stars: {}, world: 'cadran', xp: 0, trail: 'aucun', ctr: null, mast: {}, reve: null, name: '', set: { vol: 0.8, vib: true, shake: 1, nums: true, q: 'auto', diff: 1, aim: 'souris' } };
let d; try { d = JSON.parse(localStorage.getItem(KEY)) || {}; } catch { d = {}; }
export const save = { ...structuredClone(DEF), ...d, set: { ...DEF.set, ...(d.set || {}) } };
for (const id of DEF.unlocked) if (!save.unlocked.includes(id)) save.unlocked.push(id); // montres offertes ajoutées après coup
export const persist = () => { try { localStorage.setItem(KEY, JSON.stringify(save)); } catch { } };
