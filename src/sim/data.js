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
    id: 'etoilee', name: "L'Étoilée", tag: 'Relie', color: '#b9c8ff', cost: 0, special: 'Pluie d’étoiles', scd: 12,
    desc: 'Sème des étoiles qui restent en l’air. Un fil de lumière les relie et coupe tout ce qui passe.',
    sdesc: '16 étoiles tombent du ciel sur les ennemis, et restent accrochées.',
    lv: ['Une étoile de plus dans le ciel', '2 étoiles par tir', 'Fils deux fois plus brûlants', 'Les étoiles éclatent en s’éteignant'],
  },
  {
    id: 'vibrante', name: 'La Vibrante', tag: 'Sonne', color: '#e05bff', cost: 0, special: 'Debout !', scd: 12,
    desc: 'Elle fait alarme. Chaque sonnerie envoie un anneau qui secoue tout le monde, et une sur quatre est énorme.',
    sdesc: 'Trois sonneries géantes : les ennemis sont sonnés et leurs tirs s’effacent.',
    lv: ['Anneaux plus grands', 'Dégâts +40 %', 'Une sonnerie sur trois est énorme', 'Chaque anneau est suivi d’un écho'],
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
  {
    id: 'chrono', name: 'La Chrono', tag: 'Accélère', color: '#eaff3a', cost: 0, special: 'Sprint final', scd: 13,
    desc: 'La montre de sport en plastique. Tant que rien ne te touche, elle tire de plus en plus vite. Un coup reçu, et le chrono repart de zéro.',
    sdesc: 'Pendant 5 secondes : chrono au maximum, tu cours à fond et le sol brûle derrière toi.',
    lv: ['2 tirs à la fois', 'Accélère deux fois plus vite', 'Dégâts +40 %', 'Une onde part à chaque tour de 10 secondes'],
  },
  {
    id: 'gousset', name: 'La Gousset', tag: 'Fauche', color: '#e8a56a', cost: 0, special: 'Grand moulinet', scd: 12,
    desc: 'La montre de poche. Elle claque au bout de sa chaîne et fauche tout en arc de cercle.',
    sdesc: 'Elle tournoie trois fois au bout d’une chaîne immense, attrape tout le monde, puis explose.',
    lv: ['Chaîne plus longue', 'Dégâts +40 %', 'Un coup sur deux revient aussitôt', 'Elle explose en bout de course'],
  },
  {
    id: 'connectee', name: 'La Connectée', tag: 'Notifie', color: '#ff3f7a', cost: 0, special: 'Mise à jour', scd: 13,
    desc: 'Tout en écran. Ses notifications trouvent leur cible toutes seules. Toutes les 12 touches, un anneau se ferme et lâche une onde.',
    sdesc: 'Tout le monde se bloque sur « mise à jour en cours », puis plante et explose.',
    lv: ['2 notifications à la fois', 'L’anneau se ferme en 8 touches', 'Dégâts +40 %', 'Chaque notification touche 2 ennemis'],
  },
  {
    id: 'envers', name: "L'Antihoraire", tag: 'Onde de choc', color: '#7f55ff', cost: 0, special: 'À contresens', scd: 13,
    desc: 'Ses aiguilles tournent à l’envers. Chaque onde de choc part, puis revient : elle frappe deux fois.',
    sdesc: 'Tout ce qui t’entoure tourne dans le mauvais sens, puis trois ondes de choc balaient l’arène.',
    lv: ['Ondes plus larges', 'Dégâts +40 %', '2 ondes à la suite', 'L’onde explose en revenant au centre'],
  },
];
// ---------------------------------------------------------------- CHEFS-D'ŒUVRE : montre niveau 5 + la bonne pièce
export const EVO = {
  emeraude: { perk: 'echap', name: 'Émeraude impériale', desc: 'Éventail de 5 trotteuses, et un coup sur deux fige.' },
  tourbillon: { perk: 'ressort', name: 'Triple tourbillon', desc: '4 grands rouages tournent autour de toi en permanence.' },
  detonante: { perk: 'lume', name: 'Réaction en chaîne', desc: 'Chaque charge explose deux fois, la seconde plus fort.' },
  detective: { perk: 'rubis', name: 'Affaire classée', desc: '5 cibles à la fois, et chaque piqûre endort aussi les voisins.' },
  retrograde: { perk: 'huile', name: 'Contretemps', desc: 'Ondes dans les 4 directions, et elles renvoient les tirs.' },
  etoilee: { perk: 'reserve', name: 'Voûte étoilée', desc: 'Les étoiles se referment en figure : tout ce qui est dedans brûle.' },
  vibrante: { perk: 'complic', name: 'Grande sonnerie', desc: 'Toutes les sonneries sont énormes et repoussent.' },
  jouvence: { perk: 'aimant', name: 'Fontaine de jouvence', desc: '3 bulles par tir, et les minis explosent quand tu les écrases.' },
  patine: { perk: 'etanche', name: 'Vert-de-gris', desc: 'Le nuage tourne tout autour de toi.' },
  medaillee: { perk: 'reserve', name: 'Médaille d’or', desc: '8 tourelles, et elles tirent dans deux directions.' },
  solaire: { perk: 'saphir', name: 'Zénith', desc: '5 rayons en étoile balaient l’arène avec toi.' },
  abyssale: { perk: 'antichoc', name: 'Grands fonds', desc: 'Chaque bulle finit en petit vortex.' },
  agent: { perk: 'complic', name: 'Réseau', desc: '7 cibles, et le laser saute de l’une à l’autre.' },
  metamorphe: { perk: 'echap', name: 'Forme ultime', desc: '3 tirs, et la transformation dure deux fois plus longtemps.' },
};
Object.assign(EVO, {
  chrono: { perk: 'huile', name: 'Record du monde', desc: '4 tirs à la fois, et un coup reçu ne remet plus le chrono à zéro.' },
  gousset: { perk: 'ressort', name: 'Double savonnette', desc: 'Deux montres au bout de deux chaînes, une de chaque côté.' },
  connectee: { perk: 'reserve', name: 'Toujours connectée', desc: '4 notifications à la fois, et chaque anneau fermé te répare.' },
  envers: { perk: 'lume', name: 'Le monde à l’envers', desc: '3 ondes à la suite, et elles effacent les tirs.' },
});
EVO.reve = { perk: 'lume', name: 'Le rêve accompli', desc: 'Un tir de plus, dégâts +30 %, et tes pièces brillent d’or.' };
export const W = Object.fromEntries(WATCHES.map((w, i) => [w.id, { ...w, i }]));
// la montre composée par le joueur : sa couleur et ses effets dépendent de ses pièces (voir reve.js)
W.reve = { id: 'reve', i: WATCHES.length, name: 'Montre de rêve', tag: 'Sur mesure', color: '#cfe0ee', cost: 0, special: 'Pouvoir de la lunette', scd: 12, desc: 'La montre que tu as composée, pièce par pièce.', sdesc: 'Dépend de la lunette que tu as montée.', lv: ['Dégâts +25 %', 'Un tir de plus', 'L’effet du cadran arrive deux fois plus souvent', 'Cadence +30 %'] };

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
  reveil: { name: 'Réveil brutal', how: 'Fais sonner la Vibrante sur un ennemi endormi.' },
  ciel: { name: 'Carillon céleste', how: 'Fais passer une sonnerie sur une étoile : elle éclate.' },
  pile: { name: 'Pile à plat', how: 'Fais exploser une pile au milieu de 4 ennemis.' },
  lasso: { name: 'Coup de lasso', how: 'Attrape un ennemi rapetissé avec la chaîne de la Gousset.' },
  bug: { name: 'Bug général', how: 'Envoie une notification de la Connectée sur un ennemi trempé.' },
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
  pile:   { name: 'Pile',     hp: 10,  spd: 0,   r: 0.8,  dmg: 0,  xp: 0 },
  lunette: { name: 'Lunette blindée', hp: 62, spd: 3.1, r: 1.05, dmg: 13, xp: 4 },
  maillon: { name: 'Chaînette', hp: 34,  spd: 6.2, r: 0.62, dmg: 9,  xp: 1 },
  viseur: { name: 'Viseur',   hp: 48,  spd: 2.6, r: 0.8,  dmg: 14, xp: 4 },
  nid:    { name: 'Gigogne',  hp: 46,  spd: 3.4, r: 1.15, dmg: 11, xp: 3 },
  mortier: { name: 'Mortier', hp: 80,  spd: 1.7, r: 1.05, dmg: 14, xp: 5 },
  toupie: { name: 'Toupie',   hp: 44,  spd: 10.5, r: 0.8, dmg: 11, xp: 3 },
  aimant: { name: 'Électro-aimant', hp: 95, spd: 2.6, r: 1, dmg: 10, xp: 5 },
  distri: { name: 'Distributeur', hp: 175, spd: 1.2, r: 1.3, dmg: 14, xp: 7 },
  compteur: { name: 'Compteur', hp: 1500, spd: 0, r: 1.15, dmg: 12, xp: 6 },
  rival: { name: 'Rival',    hp: 1000, spd: 0,  r: 0.95, dmg: 0,  xp: 0 },
  maille: { name: 'Maille',   hp: 9999, spd: 8, r: 1.15, dmg: 12, xp: 0 },
  barrel: { name: 'Barillet', hp: 150, spd: 2.3, r: 1.4,  dmg: 17, xp: 6 },
  horloge: { name: 'La Grande Horloge', hp: 850, spd: 0, r: 2, dmg: 15, xp: 14, boss: 1 },
  b3:  { name: 'Le Grand Rouage',    hp: 2300, spd: 3.2, r: 2.7, dmg: 18, xp: 30, boss: 1 },
  b6:  { name: 'Le Balancier',       hp: 6800, spd: 3.0, r: 2.3, dmg: 18, xp: 40, boss: 1 },
  bc:  { name: 'La Grande Chaîne',   hp: 15000, spd: 9.2, r: 1.7, dmg: 14, xp: 40, boss: 1 },
  bf:  { name: 'Le Marteau-Pilon',   hp: 12500, spd: 3.4, r: 2.5, dmg: 21, xp: 45, boss: 1 },
  bg:  { name: 'Le Gyroscope',      hp: 15000, spd: 3.6, r: 2.3, dmg: 19, xp: 45, boss: 1 },
  b9:  { name: 'Le Cristal Maître',  hp: 14000, spd: 0,   r: 2.4, dmg: 18, xp: 50, boss: 1 },
  b12: { name: 'Le Grand Mouvement', hp: 34000, spd: 0,  r: 3.6, dmg: 20, xp: 60, boss: 1 },
  br:  { name: 'Le Régulateur',     hp: 34000, spd: 0,  r: 2.6, dmg: 20, xp: 60, boss: 1 },
};
export const BOSS_AT = { 3: 'b3', 6: 'b6', 9: 'b9', 0: 'b12' };

// poids d'apparition selon l'heure
export function spawnTable(h) {
  return [
    ['gear', 10], ['spring', h >= 2 ? 5 : 0], ['pin', h >= 3 ? 4 : 0], ['alarm', h >= 4 ? 3.5 : 0],
    ['quartz', h >= 5 ? 3.2 : h === 2 ? 1 : 0], ['barrel', h >= 6 ? 1.6 + h * 0.08 : 0], ['glass', h >= 7 ? 1.1 : 0],
    ['nid', h >= 3 ? 1.7 : 0], ['maillon', h >= 4 ? 0.75 : 0], ['lunette', h >= 5 ? 1.7 : 0], ['viseur', h >= 6 ? 1.3 : 0], ['mortier', h >= 8 ? 1.1 : 0],
    ['toupie', h >= 5 ? 1.2 : 0], ['aimant', h >= 7 ? 0.75 : 0], ['distri', h >= 9 ? 0.6 : 0],
  ];
}

// ---------------------------------------------------------------- COMPLICATIONS : une surprise par heure
export const COMPLICATIONS = {
  nuit: { name: 'Nuit phosphorescente', desc: 'Les lumières s’éteignent, tes effets brûlent +40 %', from: 2, color: '#7dffc0' },
  or: { name: 'Heure dorée', desc: 'Expérience doublée, rubis plus fréquents', from: 2, color: '#ffcf52' },
  mini: { name: 'Petites pièces', desc: 'Tout le monde est minuscule : écrase-les !', from: 2, color: '#ff8fd0' },
  huile: { name: 'Huile renversée', desc: 'Ça glisse, et les ennemis volent quand tu les frappes', from: 4, color: '#ffb648' },
  geant: { name: 'Grosses pièces', desc: 'Peu d’ennemis, mais énormes et généreux', from: 4, color: '#ff7a5c' },
  pointe: { name: 'Heure de pointe', desc: 'Une marée de rouages, points doublés', from: 5, color: '#ff5a3c' },
  ete: { name: 'Changement d’heure', desc: 'On avance ! Cette heure passe deux fois plus vite', from: 4, color: '#ffe27a' },
  express: { name: 'Remontage express', desc: 'Tes pouvoirs reviennent trois fois plus vite', from: 2, color: '#a58bff' },
  piles: { name: 'Livraison de piles', desc: 'Des piles partout : tire dessus !', from: 2, color: '#5fe3ff' },
};
// bonus trouvés au sol
export const BONUS = {
  geant: { name: 'Couronne géante', desc: 'Tu es énorme : écrase tout !', t: 7, color: '#35e08a' },
  turbo: { name: 'Ressort fou', desc: 'Cadence de tir triplée !', t: 7, color: '#ffb648' },
  boum: { name: 'Coup de gong', desc: 'Tout l’écran y passe !', t: 0, color: '#e05bff' },
};
export const STREAKS = [[25, 'Bien remonté'], [60, 'Bien huilé'], [120, 'Haute précision'], [200, 'Chronomètre certifié'], [350, 'Hors catégorie'], [600, 'Hors du cadran']];

// ---------------------------------------------------------------- POINÇONS (défis à vie, rapportent des rubis)
export const MARKS = [
  { id: 'syn10', name: 'Premiers accords', desc: 'Découvre 10 synergies', r: 20 },
  { id: 'syn50', name: 'Alchimiste du poignet', desc: 'Découvre 50 synergies', r: 60 },
  { id: 'syn153', name: 'Toutes les combinaisons', desc: 'Découvre les 153 synergies', r: 300 },
  { id: 'trio6', name: 'Six grandes complications', desc: 'Déclenche les six trios', r: 100 },
  { id: 'style5', name: 'La grande classe', desc: 'Atteins le style Grande complication', r: 40 },
  { id: 'duel1', name: 'Premier duel', desc: 'Gagne un duel', r: 20 },
  { id: 'duel3', name: 'Plus fort que la machine', desc: 'Bats le robot Grand maître', r: 60 },
  { id: 'sansfaute', name: 'Pas une égratignure', desc: 'Gagne une manche de duel sans être touché', r: 40 },
  { id: 'demonte', name: 'Tournevis rapide', desc: 'Réussis 5 démontages à la suite', r: 25 },
  { id: 'coffre', name: 'Au millimètre', desc: 'Arrête l’aiguille d’un coffre dans la zone dorée', r: 20 },
  { id: 'elite', name: 'Première pièce rare', desc: 'Détruis un ennemi doré', r: 10 },
  { id: 'b3', name: 'Trois heures pile', desc: 'Arrête le Grand Rouage', r: 15 },
  { id: 'b6', name: 'Six heures pile', desc: 'Arrête le Balancier', r: 25 },
  { id: 'b9', name: 'Neuf heures pile', desc: 'Arrête le Cristal Maître', r: 40 },
  { id: 'b12', name: 'Minuit', desc: 'Arrête le Grand Mouvement', r: 80 },
  { id: 'evo', name: 'Maître horloger', desc: 'Fabrique un chef-d’œuvre', r: 30 },
  { id: 'evo2', name: 'Double signature', desc: '2 chefs-d’œuvre dans la même partie', r: 60 },
  { id: 'serie', name: 'Haute précision', desc: '120 mécanismes à la suite', r: 25 },
  { id: 'serie2', name: 'Hors catégorie', desc: '350 mécanismes à la suite', r: 60 },
  { id: 'ecrase', name: 'Pas un pour rattraper l’autre', desc: 'Écrase 40 ennemis minuscules dans une partie', r: 25 },
  { id: 'pile', name: 'Électricien', desc: 'Fais exploser 10 piles dans une partie', r: 20 },
  { id: 'intact', name: 'Sans une rayure', desc: 'Passe une heure entière sans être touché (dès la IV)', r: 30 },
  { id: 'cadeaux', name: 'Les trois du poignet', desc: "Porte l'Émeraude, l'Étoilée et la Vibrante ensemble", r: 40 },
  { id: 'reve', name: 'Horloger de ses rêves', desc: 'Termine 6 heures avec une montre que tu as composée', r: 40 },
  { id: 'harmonie', name: 'Montre parfaite', desc: 'Monte 6 pièces de la même famille', r: 80 },
  { id: 'parfait', name: 'À la seconde près', desc: 'Réussis 10 esquives parfaites dans une partie', r: 30 },
  { id: 'equipe', name: 'Bien engrenés', desc: 'Remonte un coéquipier arrêté', r: 30 },
  { id: 'horloge', name: 'L’heure a sonné', desc: 'Arrête la Grande Horloge avant qu’elle reparte', r: 30 },
  { id: 'envers', name: 'À contresens', desc: 'Passe la VI avec l’Antihoraire au poignet', r: 30 },
  { id: 'chrono', name: 'Tour d’honneur', desc: 'Reste 40 secondes sans être touché avec la Chrono', r: 30 },
  { id: 'match', name: 'Montre du match', desc: 'Sois le plus utile d’une partie en ligne', r: 30 },
  { id: 'bc', name: 'Maillon faible', desc: 'Brise la Grande Chaîne', r: 40 },
  { id: 'bf', name: 'Sur l’enclume', desc: 'Arrête le Marteau-Pilon', r: 40 },
  { id: 'bg', name: 'Perdre le nord', desc: 'Arrête le Gyroscope', r: 40 },
  { id: 'br', name: 'Tout en haut', desc: 'Arrête le Régulateur au sommet de la tour', r: 120 },
  { id: 'cran3', name: 'Trois crans plus loin', desc: 'Gagne une Ascension au cran 3', r: 100 },
  { id: 'cran10', name: 'Remonté à bloc', desc: 'Gagne une Ascension au cran 10', r: 400 },
  { id: 'trouve12', name: 'Fond de tiroir', desc: 'Porte 12 trouvailles dans la même Ascension', r: 50 },
  { id: 'trouves', name: 'Le grand inventaire', desc: 'Découvre toutes les trouvailles', r: 120 },
  { id: 'breloque', name: 'Fidèle au poignet', desc: 'Amène une breloque au niveau 5', r: 60 },
  { id: 'orage', name: 'Paratonnerre', desc: 'Gagne les 5 missions de l’Orage', r: 80 },
  { id: 'rail', name: 'Grand huit', desc: 'Percute 60 ennemis sur les rails dans une partie', r: 30 },
  { id: 'legende', name: 'Entrée dans la légende', desc: 'Porte 3 pièces légendaires en même temps', r: 50 },
  { id: 'etoiles', name: 'Constellation', desc: 'Gagne 40 étoiles dans l’aventure', r: 100 },
  { id: 'combos', name: 'Tout s’emboîte', desc: 'Découvre tous les combos', r: 80 },
];

// ---------------------------------------------------------------- ATELIER (progression permanente)
export const FORGE = [
  { id: 'hp', name: 'Boîtier renforcé', desc: 'Solidité +10', max: 5, cost: l => 20 + l * 20 },
  { id: 'dmg', name: 'Alliage trempé', desc: 'Dégâts +5 %', max: 5, cost: l => 25 + l * 25 },
  { id: 'mag', name: 'Aimant de poche', desc: 'Ramassage +20 %', max: 3, cost: l => 15 + l * 15 },
  { id: 'reroll', name: 'Tiroir de pièces', desc: '+1 relance des cartes', max: 3, cost: l => 30 + l * 30 },
  { id: 'luck', name: 'Loupe d’horloger', desc: 'Rubis gagnés +15 %', max: 4, cost: l => 40 + l * 30 },
];
