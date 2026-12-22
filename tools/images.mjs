// Va-et-vient avec Antigravity : écrit les demandes, puis convertit les images reçues pour le jeu.
// node tools/images.mjs
import fs from 'node:fs'; import path from 'node:path'; import sharp from 'sharp'; import { DEMANDES } from './demandes.mjs';
const D = 'image gemini', IN = path.join(D, 'images'), OUT = 'public/img'; fs.mkdirSync(IN, { recursive: true }); fs.mkdirSync(OUT, { recursive: true });
fs.writeFileSync(path.join(D, 'prompts.json'), JSON.stringify(DEMANDES, null, 2));
const SIZE = { fond: [1280, 1280, 74], carte: [1600, 900, 78], boss: [1600, 900, 78], legende: [320, 320, 84], coffre: [640, 640, 86], sol: [768, 768, 78] };
// images regardées et refusées à la main : poids exact du fichier refusé, raison
const REFUS = { 'boss-bc': [3406659, 'le bout de la chaîne ressemble à une tête de créature avec des dents ; relire le nouveau prompt'] };
// images fabriquées à partir du jeu lui-même : on n'y touche pas
const MAISON = { 'carte-orage': 'v7' }, ok = { ...MAISON }, manque = [], refus = [];
for (const q of DEMANDES) {
  const n = q.fichier.replace('.png', ''), f = ['.png', '.jpg', '.jpeg', '.webp'].map(e => path.join(IN, n + e)).find(f => fs.existsSync(f)); if (!f) { manque.push(q); continue; }
  if (REFUS[n]?.[0] === fs.statSync(f).size) { refus.push([q, REFUS[n][1]]); continue; }
  try {
    const m = await sharp(f).metadata(), r = m.width / m.height, want = q.format === '1:1' ? 1 : 16 / 9; if (Math.abs(r / want - 1) > 0.12) { refus.push([q, `format ${m.width}×${m.height}, il faut ${q.format}`]); continue; } if (m.width < q.taille_min * 0.49) { refus.push([q, `trop petite (${m.width} px de large)`]); continue; }
    if (n === 'couverture') { await sharp(f).resize(1200, 630, { fit: 'cover' }).jpeg({ quality: 84, mozjpeg: true }).toFile('public/cover.jpg'); continue; }
    const [w, h, quality] = SIZE[n.split('-')[0]], to = path.join(OUT, n + '.webp'); await sharp(f).resize(w, h, { fit: 'cover' }).webp({ quality, effort: 6 }).toFile(to); ok[n] = Math.round(fs.statSync(f).mtimeMs / 1000).toString(36);
  } catch (e) { refus.push([q, 'fichier illisible : ' + e.message]); }
}
for (const f of fs.readdirSync(OUT)) if (!ok[f.replace('.webp', '')]) fs.rmSync(path.join(OUT, f));
fs.writeFileSync('src/gfx/images.json', JSON.stringify(ok, null, 1) + '\n');
fs.writeFileSync(path.join(D, 'ETAT.md'), `# État des images\n\n${DEMANDES.length - manque.length - refus.length} reçues sur ${DEMANDES.length}.\n${refus.length ? '\n## À refaire\n\n' + refus.map(([q, w]) => `- \`${q.fichier}\` : ${w}`).join('\n') + '\n' : ''}${manque.length ? '\n## Il manque encore\n\n' + manque.map(q => `- \`${q.fichier}\``).join('\n') + '\n' : ''}`);
console.log(`${Object.keys(ok).length} images dans le jeu, ${manque.length} manquantes, ${refus.length} à refaire`); for (const [q, w] of refus) console.log('  refusée', q.fichier, w);
