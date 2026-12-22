# Consignes pour Antigravity

Tu génères les images du jeu Overwind avec Nano Banana. Claude s'occupe ensuite de les mettre dans le jeu.

1. Ouvre `prompts.json`, dans ce dossier. Chaque entrée décrit une image à faire.
2. Traite les entrées dans l'ordre, de haut en bas : les plus utiles viennent en premier.
3. Pour chaque entrée, génère l'image avec le texte exact du champ `prompt`, au format du champ `format` (1:1 ou 16:9), dans la plus grande taille possible et au moins `taille_min` pixels de large.
4. Enregistre-la dans le sous-dossier `images`, avec exactement le nom du champ `fichier`. Exemple : `images/fond-cadran.png`.
5. Si le fichier existe déjà, passe à la suivante, sauf si `ETAT.md` la liste dans « À refaire ».

## À vérifier avant d'enregistrer

- Aucun être vivant, aucun visage, aucune main, aucune statue. Seulement des machines et des décors.
- Aucun texte, aucun chiffre, aucune marque, aucun filigrane visible.
- `legende-…` et `coffre` : un seul objet, sur fond noir pur.
- `sol-…` : les bords se raccordent quand on répète l'image.
- `fond-…` : vue plongeante, image sombre.

Si une image ne respecte pas ces points, régénère-la.

## Limites

Travaille seulement dans ce dossier `image gemini`. Ne modifie ni le code du jeu, ni `prompts.json`, ni `ETAT.md`.
