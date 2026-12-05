# Mission NAV — la navigation en exercices corrigés

Exercices de navigation tirés au hasard, corrigés tout de suite, avec une correction animée étape par étape.
Le site repère aussi les pièges classiques : cosinus oublié, km pris pour des NM, mauvais signe de la dérive, etc.
Les exercices suivent le cours NAV de la BA701 : la Partie 1, le corrigé « Test navigation · 6 exercices types »
et le cours du 26/11 sur l'orientation et le vent. La Zsécu suit la règle de l'aide-mémoire EFPN.

18 missions, chacune avec deux onglets :

- **Comprendre** : la leçon animée, puis un exemple corrigé étape par étape.
- **S'entraîner** : des exercices sans fin, sur 3 niveaux, avec indice, correction et pièges.
  Les étoiles s'obtiennent en réussissant 2 exercices par niveau. Au niveau 3, il faut réussir sans indice.

| Chapitre | Missions |
|---|---|
| I · La Terre | méridien (360°/180°), parallèle (090°/270°, Greenwich, antiméridien), deux points du même parallèle, grand cercle (nœuds, vertex, routes), conversions |
| II · Les cartes | échelle, Mercator (1/cos L), latitude d'étalonnage, quadrangle 30' × 30', convergence (Lambert, terrestre, polaire), Zsécu |
| III · Le temps | correction de longitude, LMT → Z → heure légale, nuit aéronautique, fuseaux et dates |
| V · Orientation | chaîne des caps, dérive, gisements en heures, relèvements, QDM / QDR |
| VI · Les vitesses | questions de cours, Vi → Vc → Vp → Mach, Mach → Vp, triangle des vitesses, retrouver le vent depuis le GPS, problème complet, descente et TOD |

En plus :

- **Programme 7 jours** (`#programme`) : un chapitre par jour avant le contrôle, des tâches qui se cochent toutes seules quand les exercices sont réussis.
- **Cahier d'erreurs** (`#erreurs`) : chaque exercice raté y est rangé ; refait juste, il en sort.
- **Contrôles blancs chronométrés** : « Vitesses » et « Tout le programme », en plus des deux tests blancs.

- **Deux tests blancs notés sur 20** : « Terre et cartes », sur le modèle des 6 exercices types, et « Orientation et vitesses ».
- **Mes pièges** : la liste des erreurs que tu fais le plus souvent.
- **Grades et XP** : la progression est enregistrée dans le navigateur.

Les animations :

- un globe 3D (three.js) pour les trajets, les franchissements de Greenwich ou de l'antiméridien, et le grand cercle avec le nord local qui tourne ;
- des schémas 2D pour le reste : rose des caps, cadran des gisements, vent vu « route en haut », cartes Mercator, Lambert et polaire, frises horaires, carte Zsécu avec son couloir et son profil.

Les réponses sont acceptées à l'arrondi près (cos et sin de tête). Le corrigé donne aussi la valeur exacte.

Liens directs :

- `#parallele` ouvre une mission ;
- `?tab=learn#gc` ouvre sa leçon ;
- `#t1` ou `#t2` lance un test blanc.

## Modifier

Le code est dans `src/` :

- `gens/*.js` : les générateurs d'exercices (énoncé, champs, tolérances, étapes, pièges) ;
- `ex.js` : les champs de réponse et la correction ;
- `missions.js` : le catalogue et les leçons ;
- `globe.js`, `scene_globe.js`, `scene_2d.js`, `draw.js` : les animations ;
- `main.js` : l'interface.

Le globe utilise la texture de `../circulation/assets`.

Après une modification, reconstruire `app.js` avec esbuild :

```sh
npm install esbuild three@0.187.0   # une fois, dans un dossier à part
NODE_PATH=chemin/vers/node_modules npx esbuild src/main.js --bundle --minify --format=esm --outfile=app.js
```
