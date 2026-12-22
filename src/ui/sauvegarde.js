import { save, persist, toCode, fromCode, restore } from '../save.js';
// Copier sa progression, ou la reprendre sur un autre appareil
export function sauvegarde({ sheet, fmt, done }) {
  const day = n => new Date(n).toLocaleDateString('fr-FR', { day: 'numeric', month: 'long' });
  const el = sheet(`<h2>Sauvegarde</h2><p>Ta progression est rangée dans ce navigateur seulement. Garde une copie : elle marche aussi sur un autre appareil.</p>
  <p class="svd">${save.cop ? 'Dernière copie : ' + day(save.cop) : 'Aucune copie pour le moment.'}</p><div class="row svr"><button class="btn" data-a="file">Enregistrer un fichier</button><button class="btn gh" data-a="copy">Copier le code</button></div>
  <h3 class="svh">Reprendre une copie</h3><textarea class="svt" rows="3" placeholder="Colle ton code ici" aria-label="Code de sauvegarde" spellcheck="false"></textarea><div class="row svr"><button class="btn gh" data-a="read">Utiliser ce code</button><button class="btn gh" data-a="open">Ouvrir un fichier</button></div><input type="file" accept=".txt,text/plain" hidden>
  <p class="svm" role="status"></p><div class="row svr"><button class="btn gh" data-a="x">Fermer</button></div>`, {
    x: () => { el.remove(); done?.(); },
    file: () => { const a = document.createElement('a'), u = URL.createObjectURL(new Blob([toCode()], { type: 'text/plain' })); a.href = u; a.download = 'overwind-sauvegarde.txt'; a.click(); setTimeout(() => URL.revokeObjectURL(u), 4000); noted('Fichier enregistré.'); },
    copy: async () => { const c = toCode(); try { await navigator.clipboard.writeText(c); noted('Code copié. Colle-le dans un message ou une note.'); } catch { T.value = c; T.focus(); T.select(); say('Le code est affiché : copie-le à la main.'); } },
    read: () => ask(T.value), open: () => F.click(),
    yes: () => { try { restore(got); location.reload(); } catch { say('Le navigateur refuse d’enregistrer. Rien n’a changé.', 1); } }, no: () => { got = null; say(''); },
  }, 'sv');
  const T = el.querySelector('textarea'), F = el.querySelector('input'), M = el.querySelector('.svm'); let got = null;
  const say = (m, bad) => { M.textContent = m; M.classList.toggle('bad', !!bad); }, noted = m => { save.cop = Date.now(); persist(); el.querySelector('.svd').textContent = 'Dernière copie : ' + day(save.cop); say(m); };
  const ask = t => { got = fromCode(t); if (!got) return say(t.trim() ? 'Ce code est incomplet ou n’est pas une sauvegarde Overwind.' : 'Colle d’abord ton code.', 1); say(''); const n = Object.values(got.stars).flat().filter(Boolean).length; M.innerHTML = `Cette copie contient ${got.unlocked.length} montres, ${n} étoiles et ${fmt(got.rubis)} rubis. Elle remplacera ta progression actuelle.<span class="row"><button class="btn" data-a="yes">Remplacer</button><button class="btn gh" data-a="no">Annuler</button></span>`; M.scrollIntoView({ block: 'nearest' }); };
  F.onchange = async () => { const f = F.files[0]; F.value = ''; if (f) ask(f.size > 4e5 ? 'x' : await f.text()); }; return el;
}
