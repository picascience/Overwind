// Aide de test dans le navigateur (jamais incluse dans le jeu publié) : les robots jouent à ma place.
window.process ||= { argv: [], env: {} }; const { brain } = await import('/tools/bot.mjs'); const { goal } = await import('/tools/missions.mjs'); const M = [0, 1, 2, 3].map(() => ({ mx: 0, my: 0, worst: 0 })); let f = 0;
OW.input.read = (v, s) => goal(s, brain(s, s.players[s.local], 0.85, f++, M[s.local])); OW.input.readTwo = s => { f++; return s.players.map((c, i) => brain(s, c, 0.85, f, M[i])); };
window.errs = []; addEventListener('error', e => errs.push(e.message + ' ' + e.filename + ':' + e.lineno)); addEventListener('unhandledrejection', e => errs.push(String(e.reason?.stack || e.reason)));
setInterval(() => { if (OW.state === 'coffre') document.querySelector('.cof')?._go?.(); if (OW.state === 'cards') document.querySelector('.cards')?._pick?.(0); }, 700);
