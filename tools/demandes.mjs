// Les images demandées à Antigravity. Une entrée = un fichier « image gemini/images/<nom>.png ».
const REGLES = 'Strict rules: no people, no animals, no faces, no eyes, no hands, no statues, no living creature of any kind, no text, no letters, no numbers, no logo, no brand, no watermark, no religious symbol, no border, no frame.';
const STYLE = 'Premium AAA video game art, stylised realism, physically based polished metal, crisp micro details, dramatic cinematic lighting, deep rich colours, very sharp, high contrast.';
const L = []; const add = (nom, format, px, sujet, rang) => L.push({ rang, fichier: nom + '.png', format, taille_min: px, prompt: `${sujet} ${STYLE} ${REGLES}` });

// 1. Le gouffre sous le cadran : vu d'en haut, sombre, il défile derrière le jeu
const FOND = {
  cadran: 'the inside of a colossal mechanical watch, endless layers of dark brass and steel gears sinking into deep emerald-green darkness, thin shafts of green light, fine floating dust',
  abysse: 'a sunken colossal clockwork machine at the bottom of a deep ocean trench, dark teal water, volumetric turquoise light rays, soft bubbles, corroded bronze gears fading into blackness',
  forge: 'a gigantic volcanic foundry far below, dark iron gears and pipes, narrow rivers of glowing molten metal, embers and smoke, orange light rising from the depths',
  givre: 'a frozen abyss, colossal steel gears trapped in dark blue ice, deep crevasses with pale cyan glow, frost crystals, cold mist',
  orbite: 'deep outer space with a violet and magenta nebula, colossal broken brass clockwork rings drifting far below, countless tiny distant stars, dark centre',
};
for (const k in FOND) add('fond-' + k, '1:1', 2048, `Seen from directly above, looking straight down (perfect top-down view, no horizon): ${FOND[k]}. The whole image stays dark and slightly out of focus so that bright objects placed on top remain readable, evenly composed from edge to edge with no central subject.`, 1);

// 2. Les affiches des cinq mondes
const CARTE = {
  cadran: 'a circular arena made of a giant emerald green watch dial with polished steel rails, enormous steel hands, open windows showing golden gears, floating above a dark clockwork abyss, green rim light',
  abysse: 'a circular arena made of a giant deep blue diving watch dial resting under the sea, geysers of glowing bubbles, turquoise caustic light, heavy bronze columns, distant dark water',
  forge: 'a circular arena made of a giant blackened steel watch dial inside a volcanic foundry, pools of molten metal, colossal steam hammers striking, showers of orange sparks',
  givre: 'a circular arena made of a giant frozen watch dial, tall blue ice crystals growing between steel gears, falling icicles, drifting snow, pale aurora light',
  orbite: 'a circular arena made of a giant violet watch dial floating in space around a small black hole with a golden accretion disc, glowing circular portals, meteors streaking past',
};
for (const k in CARTE) add('carte-' + k, '16:9', 1920, `Wide epic key art, three-quarter aerial view of ${CARTE[k]}. The main subject sits in the right two thirds, the left third is calm and dark to leave space for a menu.`, 1);

// 3. L'entrée en scène des boss
const BOSS = {
  b3: 'a titanic rust-red steel gear wheel standing upright and rolling forward, bright silver inner gear, molten orange glowing hub, sparks flying from its teeth',
  b6: 'a towering tripod machine of brass and steel carrying a huge swinging golden pendulum disc, orange glowing core at the top',
  bc: 'a gigantic mechanical chain of heavy steel links coiling through the air, ending in a plain heavy industrial steel shackle and hook with an orange glowing hinge bolt, purely mechanical hardware, the chain must not look like a snake, no head, no jaws, no teeth, no eyes, no creature shape',
  bf: 'a monstrous industrial power hammer of black iron and copper, glowing red-hot rings around its piston, steam, a crushed glowing anvil below',
  b9: 'a master quartz crystal, huge faceted glowing pink crystal floating inside spinning steel and gold gyroscope rings, smaller crystals orbiting around it',
  b12: 'the grand movement, an immense stack of rotating golden and steel gears like the heart of a colossal watch, a blinding orange sphere of energy at its centre, electric arcs',
  horloge: 'an antique mahogany grandfather clock, gigantic and imposing, golden pendulum, shining brass weights, ivory dial with only simple bar markers, golden shockwaves of sound around it',
};
for (const k in BOSS) add('boss-' + k, '16:9', 1920, `Boss reveal splash art, low heroic angle: ${BOSS[k]}. The machine fills the right half of the image, the left half fades to almost pure black smoke for a title. A machine only, without anything resembling a face.`, 2);

// 4. Le coffre et les pièces légendaires : objets seuls, fond noir pur
const OBJ = 'Single centred object, three-quarter view, isolated on a pure black #000000 background, soft rim light, nothing else in the image, the object fills 80% of the frame:';
add('coffre', '1:1', 1024, `${OBJ} an ornate closed watchmaker treasure chest made of brushed steel and gold, its front is a round watch crown to wind, golden light leaking from the seams.`, 2);
const LEG = {
  double: 'two interlocked golden winding crowns glowing violet', foudre: 'a steel gear struck by a violet lightning bolt', fantome: 'a translucent ghostly violet watch hand leaving a trail of light', auto: 'a golden automatic winding rotor spinning with emerald green energy',
  verre: 'an extremely thin curved sapphire watch glass with a glowing crack', casse: 'a solid gold watchmaker screwdriver with sparks', gravite: 'a dense dark metal sphere bending rings of violet light around it', satellites: 'four small golden gears orbiting a glowing violet core',
  domino: 'a row of small steel gears toppling like dominoes, the last one exploding in orange light', seconde: 'a red-hot second hand on a cracked dial without any markings', cage: 'a protective golden cage of springs around a glowing ruby', tension: 'a tightly coiled blue steel mainspring crackling with electricity',
  rails: 'a polished steel rail loop with a golden wheel racing on it leaving sparks', zero: 'a steel gear frozen inside a perfect pale blue ice crystal',
};
for (const k in LEG) add('legende-' + k, '1:1', 1024, `${OBJ} ${LEG[k]}.`, 3);

// 5. Les matières du sol : elles se répètent, donc les bords doivent se raccorder
const SOL = {
  cadran: 'fine sunray-brushed watch dial metal with very subtle engraved guilloche waves', abysse: 'dark sea-worn bronze plate with fine scratches and light mineral deposits', forge: 'cooled volcanic crust and scorched iron plate with fine cracks', givre: 'thick frosted ice over brushed steel with thin fractures and scattered snow', orbite: 'dark anodised titanium panels with tiny engraved technical lines and micro scratches',
};
for (const k in SOL) add('sol-' + k, '1:1', 1024, `Seamless tileable texture, perfectly flat top-down orthographic view, uniform even lighting without shadows or vignette, neutral mid-grey tones: ${SOL[k]}. The left and right edges match, and the top and bottom edges match.`, 3);

// 6. L'image de partage du jeu
add('couverture', '16:9', 1920, 'Cinematic hero image: a beautiful steel wristwatch with an emerald green sunray dial hovering in mid-air like a weapon, unleashing a circular green shockwave that shatters dozens of attacking mechanical gears, golden sparks, slow-motion debris, dark clockwork cathedral in the background.', 2);
export const DEMANDES = L.sort((a, b) => a.rang - b.rang);
