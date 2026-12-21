![OVERWIND](docs/cover.jpg)

# OVERWIND

Jeu d'action 3D dans le navigateur, sur PC et téléphone. **Tes armes sont des montres.**

**Jouer : https://picascience.github.io/Overwind/**

L'arène est un cadran géant. Tu tiens douze heures de 40 secondes, avec un boss à III, VI, IX et XII. Tu portes jusqu'à quatre montres : celle que tu choisis, et les autres qui tournent autour de toi en tirant toutes seules.

![Le Tourbillon, la Solaire et l'Émeraude en action](docs/jeu-1.jpg)

## Les 12 montres

| Montre | Effet | Pouvoir |
|---|---|---|
| **L'Émeraude** | Fige | Arrête tout autour de toi |
| **Le Tourbillon** | Lance des rouages qui rebondissent | 12 rouages en orbite, puis lâchés |
| **La Détonante** | La charge pénètre l'ennemi, bipe et explose dedans | Piège les 10 ennemis les plus proches |
| **La Détective** | Le couvercle s'ouvre, l'aiguille endort | Verrouille 8 cibles d'un coup |
| **La Rétrograde** | Fait reculer | Les ennemis refont leur trajet à l'envers, leurs tirs aussi |
| **La Jouvence** | Rapetisse | Rapetisse tout autour de toi |
| **La Patine** | Fait vieillir et rouiller | Un siècle passe d'un coup |
| **La Médaillée** | Déploie des tourelles | 5 tourelles en cercle |
| **La Solaire** | Rayon qui brûle | Deux aiguilles de lumière balaient l'arène |
| **L'Abyssale** | Aspire | Un vortex, puis l'implosion |
| **L'Agent** | Scanne | Un hologramme sert de leurre, puis explose |
| **La Métamorphe** | Te transforme | Boule d'acier, bobine d'éclairs ou comète |

Chaque montre a 5 niveaux. Les effets se combinent : 8 combos à découvrir. Quand la tension est pleine, **OVERWIND** fige tout, les dégâts s'accumulent et éclatent d'un coup.

![La Métamorphe en bobine d'éclairs](docs/jeu-2.jpg)
![Le dernier boss, à minuit](docs/jeu-3.jpg)

## Commandes

| | PC | Téléphone |
|---|---|---|
| Bouger | ZQSD ou flèches | Pouce gauche |
| Viser | Souris (le tir est automatique) | Automatique, ou pouce droit |
| Esquive | Espace | Bouton |
| Pouvoir | E ou clic droit | Bouton |
| OVERWIND | R | Bouton |
| Changer de montre | 1 à 4 ou molette | Toucher la montre |
| Pause | Échap | Bouton |

La manette est aussi prise en charge.

## Choix de contenu

Aucun être vivant n'est représenté : les ennemis sont des mécanismes, sans visage. Pas de musique, seulement des bruitages. Les montres agissent sur des machines, pas sur le temps.

## Technique

- three.js et JavaScript, sans moteur de jeu. Aucun fichier d'image ou de son : montres, décor et bruitages sont fabriqués par le code.
- La simulation (`src/sim`) est séparée de l'affichage (`src/gfx`), ce qui permet de faire jouer des robots pour régler l'équilibrage.

```sh
npm install
npm run dev      # http://localhost:5188
npm run build    # version à publier dans dist/
npm test         # parties jouées par des robots
```
