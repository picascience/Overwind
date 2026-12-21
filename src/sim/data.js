// Toutes les données d'équilibrage du jeu. Aucune dépendance au rendu.
export const ARENA_R = 30;
export const HOUR_LEN = 40;
export const ROMAN = ['XII', 'I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX', 'X', 'XI', 'XII'];

// ---------------------------------------------------------------- MONTRES
export const WATCHES = [
  {
    id: 'emeraude', name: "L'Émeraude", tag: 'Fige', color: '#35e08a', cost: 0, special: 'Arrêt sur image', scd: 11,
    desc: 'Tire ses trotteuses. Un coup sur cinq bloque le mécanisme touché.',
    sdesc: 'Fige tout ce qui t’entoure pendant 3 secondes.',
    lv: ['2 trotteuses par tir', 'Fige un coup sur trois, traverse 1 ennemi', '3 trotteuses par tir', 'Cadence +35 %, gel deux fois plus long'],
  },
  {
    id: 'tourbillon', name: 'Le Tourbillon', tag: 'Rebondit', color: '#ffb648', cost: 0, special: 'Grand démontage', scd: 11,
    desc: 'Lance les rouages de son propre mouvement. Ils ricochent d’ennemi en ennemi.',
    sdesc: '12 rouages tournent autour de toi, puis partent dans tous les sens.',
    lv: ['Rebonds +2', '2 rouages par lancer', 'Rouages plus larges, dégâts +40 %', '3 rouages, rebonds +3'],
  },
  {
    id: 'detonante', name: 'La Détonante', tag: 'Explose dedans', color: '#ff5a3c', cost: 0, special: 'Compte à rebours', scd: 12,
    desc: 'La charge pénètre l’ennemi, bipe trois fois, puis explose de l’intérieur.',
    sdesc: 'Plante une charge dans les 10 ennemis les plus proches.',
    lv: ['Explosion plus large', '2 charges par tir', 'Dégâts +50 %', 'Chaque explosion sème 3 mini-charges'],
  },
  {
    id: 'detective', name: 'La Détective', tag: 'Endort', color: '#7fb4ff', cost: 0, special: 'Flagrant délit', scd: 12,
    desc: 'Le couvercle s’ouvre, vise le plus dangereux, et tac : fléchette. Un ennemi endormi prend ×3 au coup suivant.',
    sdesc: 'Verrouille 8 cibles et les pique toutes en même temps.',
    lv: ['Dégâts +40 %', 'Vise 2 cibles à la fois', 'Le coup sur un endormi fait ×4', 'Vise 3 cibles à la fois'],
  },
  {
    id: 'retrograde', name: 'La Rétrograde', tag: 'Fait reculer', color: '#5fe3ff', cost: 0, special: 'Marche arrière', scd: 10,
    desc: 'Une onde large qui repousse tout sur son passage.',
    sdesc: 'Les ennemis refont leur trajet à l’envers et leurs tirs se retournent contre eux.',
    lv: ['Onde plus large', 'Repousse deux fois plus fort', 'Dégâts +60 %', 'Tire aussi une onde derrière toi'],
  },
  {
    id: 'jouvence', name: 'La Jouvence', tag: 'Rapetisse', color: '#ff8fd0', cost: 60, special: 'Retour à l’atelier', scd: 13,
    desc: 'Rajeunit les machines : elles redeviennent des pièces minuscules. Roule dessus pour les écraser.',
    sdesc: 'Rapetisse tout ce qui t’entoure.',
    lv: ['Bulle plus large', 'Rapetisse en 1 seul coup', 'Les minis fuient, dégâts +50 %', 'Écraser un mini te soigne'],
  },
  {
    id: 'patine', name: 'La Patine', tag: 'Vieillit', color: '#4fd1a5', cost: 80, special: 'Cent ans', scd: 13,
    desc: 'Souffle un nuage d’oxyde. Les machines rouillent, ralentissent et tombent en poussière.',
    sdesc: 'Un siècle passe : tout l’écran rouille d’un coup.',
    lv: ['Souffle plus long', 'La rouille ronge +50 %', 'La poussière contamine les voisins', 'Souffle deux fois plus large'],
  },
  {
    id: 'medaillee', name: 'La Médaillée', tag: 'Déploie des tourelles', color: '#ffd75e', cost: 110, special: 'Collection complète', scd: 14,
    desc: 'Lance des médailles. Une sur quatre se plante au sol et devient une petite tourelle.',
    sdesc: 'Déploie 5 tourelles en cercle.',
    lv: ['3 tourelles à la fois', 'Les tourelles tirent plus vite', 'Dégâts +50 %', '5 tourelles à la fois'],
  },
  {
    id: 'solaire', name: 'La Solaire', tag: 'Brûle', color: '#ffe27a', cost: 140, special: 'Midi pile', scd: 13,
    desc: 'Un rayon continu qui traverse tout.',
    sdesc: 'Deux aiguilles de lumière balaient toute l’arène.',
    lv: ['Rayon plus long', 'Rayon deux fois plus large', 'Dégâts +50 %', 'Deuxième rayon'],
  },
  {
    id: 'abyssale', name: "L'Abyssale", tag: 'Aspire', color: '#3d8bff', cost: 170, special: 'La Fosse', scd: 13,
    desc: 'Des bulles lourdes qui traînent les ennemis avec elles et les trempent.',
    sdesc: 'Un vortex aspire tout, puis implose.',
    lv: ['Bulles plus grosses', 'Dégâts +40 %', '2 bulles par tir', 'Les bulles éclatent en fin de course'],
  },
  {
    id: 'agent', name: "L'Agent", tag: 'Scanne', color: '#a58bff', cost: 200, special: 'Hologramme', scd: 13,
    desc: 'Un laser de scan accroche sa cible tout seul. Une cible scannée prend +35 % de tous les dégâts.',
    sdesc: 'Projette un leurre que tout le monde attaque, puis il explose.',
    lv: ['Portée +30 %', 'Scanne 2 cibles', 'Dégâts +50 %', 'Scanne 4 cibles'],
  },
  {
    id: 'metamorphe', name: 'La Métamorphe', tag: 'Te transforme', color: '#a6ff3d', cost: 250, special: 'Métamorphose', scd: 17,
    desc: 'Tire du plasma instable. Mais surtout : tourne sa lunette, et tu changes de forme.',
    sdesc: 'Boule d’acier, bobine d’éclairs ou comète. La forme change à chaque fois.',
    lv: ['Plasma +40 %', 'Transformation +2 s', '2 tirs de plasma', 'Transformation +2 s, dégâts des formes +60 %'],
  },
];
export const W = Object.fromEntries(WATCHES.map((w, i) => [w.id, { ...w, i }]));

// ---------------------------------------------------------------- PIÈCES (bonus de partie)
export const PERKS = [
  { id: 'ressort', name: 'Ressort moteur', desc: 'Dégâts +12 %', icon: 'spring' },
  { id: 'echap', name: 'Échappement', desc: 'Cadence de tir +10 %', icon: 'escape' },
  { id: 'saphir', name: 'Verre saphir', desc: 'Solidité max +25, et répare 25', icon: 'glass' },
  { id: 'huile', name: 'Huile fine', desc: 'Vitesse +7 %', icon: 'drop' },
  { id: 'rubis', name: 'Pivot rubis', desc: 'Coup critique +7 % (dégâts ×2)', icon: 'jewel' },
  { id: 'aimant', name: 'Aimant', desc: 'Ramassage +40 %', icon: 'magnet' },
  { id: 'reserve', name: 'Réserve de marche', desc: 'Tension +20 %, Overwind +0,4 s', icon: 'gauge' },
  { id: 'antichoc', name: 'Antichoc', desc: 'Esquive plus fréquente, et elle blesse', icon: 'dash' },
  { id: 'etanche', name: 'Étanchéité', desc: 'Dégâts reçus −9 %', icon: 'shield' },
  { id: 'complic', name: 'Complication', desc: 'Recharge des pouvoirs −10 %', icon: 'moon' },
  { id: 'lume', name: 'Lume', desc: 'Zones d’effet +10 %', icon: 'lume' },
];
export const PERK_MAX = 5;

// ---------------------------------------------------------------- COMBOS
export const COMBOS = {
  verre: { name: 'Bris de verre', how: 'Fais exploser un ennemi figé : il vole en éclats.' },
  pichenette: { name: 'Pichenette', how: 'Repousse un ennemi rapetissé : il devient un projectile.' },
  grippage: { name: 'Grippage', how: 'Touche un ennemi rouillé avec un rouage.' },
  delit: { name: 'Flagrant délit', how: 'Frappe un ennemi endormi.' },
  oxyde: { name: 'Nuage d’oxyde', how: 'Fais exploser un ennemi rouillé : la rouille se répand.' },
  implosion: { name: 'Implosion', how: 'Déclenche une explosion dans un vortex.' },
  prisme: { name: 'Prisme', how: 'Passe un rayon solaire à travers un ennemi figé.' },
  circuit: { name: 'Court-circuit', how: 'Touche un ennemi trempé avec du plasma ou des éclairs.' },
};

// ---------------------------------------------------------------- ENNEMIS
export const ENEMIES = {
  gear:   { name: 'Rouage',   hp: 15,  spd: 4.3, r: 0.8,  dmg: 8,  xp: 1 },
  spring: { name: 'Ressort',  hp: 24,  spd: 0,   r: 0.75, dmg: 10, xp: 2 },
  pin:    { name: 'Goupille', hp: 18,  spd: 3.2, r: 0.65, dmg: 13, xp: 2 },
  alarm:  { name: 'Réveil',   hp: 26,  spd: 5.4, r: 0.85, dmg: 20, xp: 2 },
  quartz: { name: 'Quartz',   hp: 34,  spd: 2.4, r: 0.85, dmg: 9,  xp: 3 },
  glass:  { name: 'Sablier',  hp: 60,  spd: 1.8, r: 0.95, dmg: 8,  xp: 4 },
  barrel: { name: 'Barillet', hp: 150, spd: 2.3, r: 1.4,  dmg: 17, xp: 6 },
  b3:  { name: 'Le Grand Rouage',    hp: 1700, spd: 3.2, r: 2.7, dmg: 18, xp: 30, boss: 1 },
  b6:  { name: 'Le Balancier',       hp: 4800, spd: 3.0, r: 2.3, dmg: 18, xp: 40, boss: 1 },
  b9:  { name: 'Le Cristal Maître',  hp: 9800, spd: 0,   r: 2.4, dmg: 18, xp: 50, boss: 1 },
  b12: { name: 'Le Grand Mouvement', hp: 24000, spd: 0,  r: 3.6, dmg: 20, xp: 60, boss: 1 },
};
export const BOSS_AT = { 3: 'b3', 6: 'b6', 9: 'b9', 0: 'b12' };

// poids d'apparition selon l'heure
export function spawnTable(h) {
  return [
    ['gear', 10], ['spring', h >= 2 ? 5 : 0], ['pin', h >= 3 ? 4 : 0], ['alarm', h >= 4 ? 3.5 : 0],
    ['quartz', h >= 5 ? 3.2 : h === 2 ? 1 : 0], ['barrel', h >= 6 ? 1.6 + h * 0.08 : 0], ['glass', h >= 7 ? 1.1 : 0],
  ];
}

// ---------------------------------------------------------------- ATELIER (progression permanente)
export const FORGE = [
  { id: 'hp', name: 'Boîtier renforcé', desc: 'Solidité +10', max: 5, cost: l => 20 + l * 20 },
  { id: 'dmg', name: 'Alliage trempé', desc: 'Dégâts +5 %', max: 5, cost: l => 25 + l * 25 },
  { id: 'mag', name: 'Aimant de poche', desc: 'Ramassage +20 %', max: 3, cost: l => 15 + l * 15 },
  { id: 'reroll', name: 'Tiroir de pièces', desc: '+1 relance des cartes', max: 3, cost: l => 30 + l * 30 },
  { id: 'luck', name: 'Loupe d’horloger', desc: 'Rubis gagnés +15 %', max: 4, cost: l => 40 + l * 30 },
];
