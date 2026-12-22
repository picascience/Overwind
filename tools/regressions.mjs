// Vérifie que les bugs déjà corrigés ne reviennent pas : node tools/regressions.mjs
import { Sim } from '../src/sim/sim.js'; import { MISSIONS } from '../src/sim/missions.js'; import { WATCHES } from '../src/sim/data.js';
const all = WATCHES.map(w => w.id), IN = { mx: 0, my: 0, aim: null, fire: false, swap: -1 }; let bad = 0;
const ok = (n, v, d = '') => { if (!v) bad++; console.log(v ? 'ok    ' : 'RATÉ  ', n, d); };
const run = (s, t, i = IN) => { for (let f = 0; f < t * 60; f++) s.step(1 / 60, i); };
const mis = id => { const m = MISSIONS.find(q => q.id === id); return new Sim({ seed: 3, unlocked: all, world: m.w, mission: m }); };

{ // une mission gagnée est gagnée : le chrono s'arrête et plus rien ne blesse
  const s = mis('forge1'); s.kills = 999; s.step(1 / 60, IN); const c = s.clock, r = s.rewinds; s.p.x = -12.5; s.p.y = 9.5; s.p.inv = 0; s.p.hp = 1; run(s, 5);
  ok('mission gagnée : le chrono s’arrête', s.clock - c < 0.05, `+${(s.clock - c).toFixed(2)} s`); ok('mission gagnée : plus de dégâts', s.rewinds === r && !s.dead && s.p.hp === 1, `remontages ${r} -> ${s.rewinds}, mort ${s.dead}`);
}
{ // le dernier remontage ne désarme pas le boss final
  const s = new Sim({ seed: 5, unlocked: all }); s.hour = 11; s.nextHour(); s.p.max = s.p.hp = 1e6; run(s, 8); const n = s.haz.filter(h => h.hand).length; s.p.inv = 0; s.p.dashT = 0; s.p.hp = 1; s.hitPlayer(50, 0, 0); ok('remontage : le boss final garde ses aiguilles laser', s.haz.filter(h => h.hand).length === n && n > 0, `${n} -> ${s.haz.filter(h => h.hand).length}`);
}
{ // à deux, chaque joueur a droit à la pièce légendaire du boss
  const s = new Sim({ seed: 7, players: [{ start: 'emeraude', unlocked: all }, { start: 'solaire', unlocked: all }] }); s.hour = 2; s.nextHour(); s.boss.spawnT = 0; s.kill(s.boss); const got = [0, 1].map(i => s.as(i, () => { const L = s.choices(3); s.choose(L[0], false); return L.every(c => c.k === 'leg'); }));
  ok('à deux : une légendaire chacun après un boss', got[0] && got[1], got.join(' '));
}
{ // battre le dernier boss puis mourir avant l'écran de victoire
  const s = new Sim({ seed: 9, unlocked: all }); s.hour = 11; s.nextHour(); s.boss.spawnT = 0; s.rewinds = 0; s.kill(s.boss); s.p.hp = 1; s.p.inv = 0; run(s, 20); s.p.hp = 1; s.p.inv = 0; const h = s.hitPlayer(50, 0, 0); ok('victoire : intouchable jusqu’à l’écran de fin', !h && !s.dead);
}
{ // Grand mélange : les rouages du Triple tourbillon partent avec la montre
  const s = new Sim({ seed: 11, unlocked: all, mix: true }); s.slots = [{ id: 'tourbillon', lvl: 6, cd: 0, scd: 0, n: 0, open: 0 }]; s.spawn('gear', 6, 0, 0); s.enemies[0].hp = s.enemies[0].max = 1e9; run(s, 1, { ...IN, fire: true }); const n = s.shots.filter(q => q.perm).length; s.slots = [{ id: 'emeraude', lvl: 1, cd: 0, scd: 0, n: 0, open: 0 }]; s.mix.t = 99; run(s, 4);
  ok('Grand mélange : pas de rouages fantômes', n > 0 && !s.shots.some(q => q.perm && q.orbit), `${n} -> ${s.shots.filter(q => q.perm && q.orbit).length}`);
}
{ // Grand mélange : une carte ne doit pas offrir un chef-d'œuvre perdu 22 s plus tard
  const s = new Sim({ seed: 13, unlocked: all, mix: true }); s.slots = [{ id: 'emeraude', lvl: 5, cd: 0, scd: 0, n: 0, open: 0 }]; s.perks.echap = 1; ok('Grand mélange : pas de chef-d’œuvre jetable', !s.cards(3).some(c => c.k === 'evo'));
}
{ // carrière : l'expérience des contrats compte pour le grade
  const { createServer } = await import('vite'), v = await createServer({ server: { middlewareMode: true, hmr: false, ws: false }, appType: 'custom', logLevel: 'error' }), C = await v.ssrLoadModule('/src/carriere.js'), { save } = await v.ssrLoadModule('/src/save.js');
  C.contracts(); save.ctr.i = [0, 1, 2]; save.ctr.p = [0, 0, 0]; save.xp = C.need(1) - 100; const s = new Sim({ seed: 1 }); s.kills = 300; const r = C.reward(s); ok('carrière : grade gagné grâce à un contrat', r.g1.l === C.grade().l && r.g1.l === 2, `annoncé ${r.g1.l}, réel ${C.grade().l}`); await v.close();
}
{ // l'Ascension : la partie se sauvegarde, se recharge, et un vieux format abîmé est refusé
  const A = await import('../src/sim/ascension.js'), { W } = await import('../src/sim/data.js'), ctx = { unlocked: all, forge: {} }; let same = true, way = true;
  for (let i = 0; i < 40; i++) { const m = A.mapOf(i * 77, i % 3); same &&= JSON.stringify(m) === JSON.stringify(A.mapOf(i * 77, i % 3)); for (const R of m.R.slice(0, -1)) for (const q of R) if (q && (!q.l.length || q.l.some(x => !m.R[q.y + 1][x]))) way = false; }
  ok('tour : la même graine donne la même carte', same); ok('tour : aucun chemin ne mène nulle part', way);
  const r = A.newRun({ seed: 5, start: 'emeraude', cran: 0, ctx }); r.pend = []; A.leave(r); A.enter(r, A.nexts(r)[0].x); const c = JSON.parse(JSON.stringify(r)); ok('tour : une partie rechargée reste valable', A.valid(c, W) && A.nodeAt(c).t === A.nodeAt(r).t); ok('tour : une sauvegarde abîmée est refusée', !A.valid({ v: 1 }, W) && !A.valid({ ...c, slots: [['inconnue', 2]] }, W));
  const s = A.battle(r, A.nodeAt(r), ctx); s.pendingLevels = 2; s.kills = 999; s.step(1 / 60, IN); s.step(1 / 60, IN); s.ms.end = 'gagne'; A.settle(r, s); ok('tour : les cartes gagnées à la fin d’un combat ne sont pas perdues', r.pend.filter(p => p.k === 'card').length >= 2, r.pend.map(p => p.k).join(' '));
}
{ // en ligne : chaque monde et chaque machine arrivent intacts chez l'invité
  const { pack, unpack, applySnap, stepGhost } = await import('../src/net/codec.js'), { ENEMIES } = await import('../src/sim/data.js'), { WORLDS } = await import('../src/sim/worlds.js'), P = [{ start: 'emeraude', unlocked: all }, { start: 'solaire', unlocked: all }]; let faux = [];
  for (const w of WORLDS) for (const type of Object.keys(ENEMIES)) { const h = new Sim({ seed: 4, players: P, world: w.id }), g = new Sim({ seed: 4, players: P, world: w.id }); g.ghost = true; g.local = 1; g.me = g.players[1]; h.p.max = h.p.hp = 1e4; const e = h.spawn(type, 9, 4, 0); if (ENEMIES[type].boss) h.boss = e; h.seq = 1; try { for (let f = 0; f < 90; f++) { h.step(1 / 60, IN); if (f % 4 === 0) { h.seq++; applySnap(g, unpack(pack(h)), 0.06); } stepGhost(g, 1 / 60, IN); } if (!e.dead && !g.enemies.some(q => q.type === type)) faux.push(w.id + ':' + type); } catch (x) { faux.push(w.id + ':' + type + ' ' + x.message); } }
  ok('en ligne : toutes les machines dans tous les mondes', !faux.length, faux.slice(0, 5).join(', '));
}
{ // les breloques n'aident qu'en solo
  const P = { start: 'emeraude', unlocked: all, brel: { id: 'rouage', lvl: 1 } }; ok('breloque : en solo seulement', !!new Sim({ seed: 1, players: [P] }).me.brel && !new Sim({ seed: 1, players: [P, P] }).players.some(q => q.brel));
}
console.log(bad ? `${bad} raté(s)` : 'tout est bon'); process.exit(bad ? 1 : 0);
