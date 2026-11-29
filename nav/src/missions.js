// Catalogue des missions et leçons « Comprendre »
import { meridien, parallele, entre2, gc, conv } from './gens/terre.js';
import { echelle, convergence } from './gens/cartes.js';
import { temps } from './gens/temps.js';
import { caps, releve, vent, complet } from './gens/orient.js';
import { zsecu } from './gens/zsecu.js';

export const CHAPTERS = [
  { id: 'terre', name: 'I · La Terre', col: '#5fd6ff', missions: ['meridien', 'parallele', 'entre2', 'gc', 'conv'] },
  { id: 'cartes', name: 'II · Les cartes', col: '#62e3a0', missions: ['echelle', 'convergence', 'zsecu'] },
  { id: 'temps', name: 'III · Le temps', col: '#ffc35c', missions: ['temps'] },
  { id: 'orient', name: 'IV · Orientation', col: '#ff6fc8', missions: ['caps', 'releve'] },
  { id: 'vit', name: 'V · Les vitesses', col: '#b48cff', missions: ['vent', 'complet'] },
];

// étapes d'introduction : { h, t, c?, sc, scene? } (scene 'll' = globe latitude/longitude)
export const MISSIONS = {
  meridien: {
    icon: '↕', name: 'Monter un méridien', gen: meridien, seed: 11,
    pitch: 'Route 360° ou 180° : 1 NM = 1\' de latitude, et le passage de l\'équateur.',
    intro: [
      { h: 'Latitude et longitude', t: 'La <b>latitude</b> : l\'angle depuis l\'équateur, de N 90° à S 90°. La <b>longitude</b> : l\'angle depuis Greenwich, de E 180° à W 180°.', sc: { ph: 'll', what: 'both' }, scene: 'll' },
      { h: 'Le mille nautique', t: '1 NM = 1 852 m = <b>1 minute d\'arc</b> de grand cercle. Un méridien est un grand cercle : 60 NM vers le nord = 60\' = 1° de latitude, partout sur la Terre.', sc: { ph: 'll', what: 'lat', P: [60, 2] }, scene: 'll' },
      { h: 'Passer l\'équateur', t: 'Quand la distance dépasse ta latitude, tu passes de l\'autre côté : on garde ce qui <b>reste</b> après l\'équateur, et on change N ↔ S.' },
    ],
  },
  parallele: {
    icon: '↔', name: 'Filer sur un parallèle', gen: parallele, seed: 7,
    pitch: 'Route 090° ou 270° : ΔG = distance ÷ cos L, Greenwich et l\'antiméridien.',
    intro: [
      { h: 'Les parallèles rétrécissent', t: 'Un parallèle est un cercle de rayon <b>R × cos L</b> : à 60°, il est deux fois plus petit que l\'équateur. Donc une minute de longitude y est plus courte : <b>cos L NM</b>.', sc: { ph: 'cos' } },
      { h: 'La formule', t: 'Pour une distance D (NM) vers l\'est ou l\'ouest : <b>ΔG (en minutes) = D ÷ cos L</b>. On divise, donc l\'écart en longitude est toujours plus grand que la distance (sauf sur l\'équateur).', sc: { ph: 'cos' } },
      { h: 'Les deux lignes pièges', t: 'Franchir <b>Greenwich</b> (000°) : on retire la longitude de départ, et on change E ↔ W. Dépasser <b>180°</b> : nouvelle longitude = 360° − total, et on change E ↔ W.', sc: { ph: 'start' } },
    ],
  },
  entre2: {
    icon: '⇆', name: 'Entre deux points', gen: entre2, seed: 5,
    pitch: 'Même parallèle : écart de longitude, distance = ΔG × cos L, route et vitesse.',
    intro: [
      { h: 'L\'écart de longitude', t: 'Même côté de Greenwich : <b>différence</b>. De part et d\'autre de Greenwich : <b>somme</b>. Autour de 180° : on compte ce qu\'il manque à chacun pour atteindre 180°.', sc: { ph: 'arc' } },
      { h: 'Dans l\'autre sens', t: 'Cette fois on connaît ΔG et on cherche la distance : <b>D = ΔG (\') × cos L</b>. On multiplie.', sc: { ph: 'arc' } },
    ],
  },
  gc: {
    icon: '◯', name: 'Grand cercle', gen: gc, seed: 3,
    pitch: 'Nœuds, vertex, routes qui changent, 5 400 / 10 800 NM.',
    intro: [
      { h: 'Le plus court chemin', t: 'Un grand cercle a son centre au centre de la Terre : c\'est l\'<b>orthodromie</b>, le chemin le plus court. Sa route <b>change sans arrêt</b>, contrairement à la loxodromie (cap constant).', sc: { ph: 'gc' } },
      { h: 'Les 4 points particuliers', t: '2 <b>vertex</b> (latitude max, route 090° ou 270°) à 180° l\'un de l\'autre, et 2 <b>nœuds</b> sur l\'équateur, à 90° des vertex. Nœud → vertex = 90° = <b>5 400 NM</b>.', sc: { ph: 'gc' } },
      { h: 'Pourquoi la route change', t: 'Regarde la petite flèche N sur l\'avion : le nord local tourne quand on avance, alors que l\'avion va tout droit. La route (angle entre le nord et la trajectoire) change donc en permanence.', sc: { ph: 'move' } },
    ],
  },
  conv: {
    icon: '⇄', name: 'Conversions express', gen: conv, seed: 2,
    pitch: 'NM, km, ft, m, FL, secondes, degrés décimaux, MGRS.',
    intro: [{ h: 'Les conversions à connaître', t: '1 NM = 1 852 m (de tête : × 2 − 10 % pour les km). 1 ft = 0,3048 m (de tête × 0,3). FL = centaines de ft. 60" = 1\', 60\' = 1°. MGRS : 4, 6, 8, 10 chiffres = 1 km, 100 m, 10 m, 1 m.', sc: { ph: 'conv' } }],
  },
  echelle: {
    icon: '📏', name: 'Échelle et Mercator', gen: echelle, seed: 9,
    pitch: 'cm ↔ km ↔ NM, échelle de Mercator en 1/cos L, quadrangle 30\' × 30\'.',
    intro: [
      { h: 'L\'échelle', t: 'E = distance carte ÷ distance réelle, <b>dans la même unité</b> : 1 / N. 1 km = 100 000 cm. Grande échelle = petit dénominateur = beaucoup de détails.', sc: { ph: 'ruler' }, demo: { kind: 'ruler', cm: 4, km: 20, den: 500000 } },
      { h: 'Mercator grossit', t: 'Sur une Mercator, les parallèles s\'écartent : la carte grossit en <b>1 / cos L</b> (×2 à 60°). Pour mesurer une distance, on prend l\'échelle des latitudes à hauteur du trajet.', sc: { ph: 'merc' }, demo: { kind: 'merc', L: 60 } },
    ],
  },
  convergence: {
    icon: '⟋', name: 'Convergence', gen: convergence, seed: 4,
    pitch: 'Lambert θ = ΔG × K, terrestre θ = ΔG × sin Lm, polaire θ = ΔG.',
    intro: [
      { h: 'Les méridiens convergent', t: 'Les méridiens se rejoignent au pôle. Une droite sur la carte coupe donc chaque méridien sous un angle <b>différent</b> : la route change de A à B. Cet écart, c\'est la convergence θ.', sc: { ph: 'lamb' }, demo: { kind: 'lambert', K: 0.71, RvA: 80, RvB: 94, east: true, north: true, dG: 20 } },
      { h: 'Trois formules', t: '<b>Lambert</b> : θ = ΔG × K (K = sin du parallèle de référence). <b>Sur la Terre</b> : θ = ΔG × sin(latitude moyenne). <b>Polaire</b> : K = 1, θ = ΔG.', sc: { ph: 'lamb' }, demo: { kind: 'lambert', K: 0.71, RvA: 80, RvB: 94, east: true, north: true, dG: 20 } },
      { h: 'Le sens', t: 'Hémisphère <b>Nord</b> : vers l\'est la route <b>augmente</b>, vers l\'ouest elle <b>diminue</b>. Hémisphère <b>Sud</b> : c\'est l\'inverse. (La trajectoire monte vers le pôle puis redescend.)', sc: { ph: 'lamb' }, demo: { kind: 'lambert', K: 0.71, RvA: 80, RvB: 94, east: true, north: true, dG: 20 } },
    ],
  },
  zsecu: {
    icon: '⛰', name: 'La Zsécu', gen: zsecu, seed: 8,
    pitch: 'Couloir de 5 NM, le point le plus haut, + 1 500 ft (règle EFPN).',
    intro: [
      { h: 'La règle', t: 'Aide-mémoire EFPN : <b>Zsécu = sommet le plus haut dans un couloir de 5 NM de part et d\'autre de la route, + 1 500 ft</b>. Descendre 500 ft sous la Zsécu est une faute.', sc: { ph: 'corr' } },
      { h: 'Obstacles et MEF', t: 'Un obstacle s\'écrit « 1 840 (420) » : altitude du sommet (ft AMSL), puis hauteur sol. On compare des altitudes : on prend le premier. Le chiffre de chaque quadrangle (ex. 5⁶ = 5 600 ft) est l\'altitude max du quadrangle, marges comprises.', sc: { ph: 'max' } },
    ],
  },
  temps: {
    icon: '🕓', name: 'Heures et longitude', gen: temps, seed: 6,
    pitch: '1° = 4 min, LMT → Z → heure légale, nuit aéronautique, fuseaux.',
    intro: [
      { h: '1° = 4 minutes', t: '360° en 24 h : 15° par heure, donc <b>1° = 4 min</b> et 1\' = 4 s. À l\'Est le Soleil passe avant Greenwich : la LMT y est <b>en avance</b>.', sc: { ph: 'earth', lon: 30 } },
      { h: 'La chaîne des heures', t: 'LMT → (± correction de longitude) → <b>Z</b> → (+ 1 h l\'hiver, + 2 h l\'été en France) → heure légale. Nuit aéronautique : coucher + 30 min.', sc: { ph: 'earth', lon: -4 } },
    ],
  },
  caps: {
    icon: '🧭', name: 'La chaîne des caps', gen: caps, seed: 12,
    pitch: 'Compas → magnétique → vrai, déviation, déclinaison, dérive.',
    intro: [
      { h: 'Les 3 nords', t: '<b>Nv</b> : le pôle géographique. <b>Nm</b> : là où pointe une boussole. <b>Nc</b> : là où pointe le compas de l\'avion. Dm (déclinaison) va de Nv à Nm, d (déviation) de Nm à Nc. Est = +, Ouest = −.', sc: { ph: 'norths', show: ['Cc', 'Cm', 'Cv'], Cc: 100, d: 3, Dm: -5, Cm: 103, Cv: 98 } },
      { h: 'Le sens des calculs', t: 'Vrai ← Magnétique ← Compas : <b>vers le vrai on ajoute</b> (Cm = Cc + d, Cv = Cm + Dm), <b>vers le compas on retranche</b>.', sc: { ph: 'chain', step: 2, show: ['Cc', 'Cm', 'Cv'], Cc: 100, d: 3, Dm: -5, Cm: 103, Cv: 98 } },
    ],
  },
  releve: {
    icon: '🕛', name: 'Gisements et QDM', gen: releve, seed: 13,
    pitch: 'Gisement en heures, relèvement Z = cap + G, QDM / QDR.',
    intro: [
      { h: 'Le gisement', t: 'L\'angle entre le <b>nez</b> et l\'objet : à droite +, à gauche −. En heures : midi = le nez, <b>1 h = 30°</b> (2 h = +60°, 9 h = −90°).', sc: { ph: 'bear', show: 0 } },
      { h: 'Relèvement, QDM, QDR', t: '<b>Z = cap + G</b>, dans la même colonne (vrai ou magnétique). Le <b>QDM</b> est le Zm de la balise (pour y aller), le <b>QDR</b> l\'inverse (QDM ± 180°).', sc: { ph: 'bear', show: 2 } },
    ],
  },
  vent: {
    icon: '🌬', name: 'Le triangle des vitesses', gen: vent, seed: 14,
    pitch: 'θ, vent traversier et effectif, Fb, dérive X, vitesse sol.',
    intro: [
      { h: 'Couper le vent en deux', t: 'θ = direction du vent − route. Le <b>traversier</b> Vt = Vw × sin θ fait dériver ; l\'<b>effectif</b> Ve = Vw × cos θ freine (face, −) ou pousse (arrière, +).', sc: { ph: 'wind', step: 1 } },
      { h: 'La règle du 1/60', t: 'Facteur de base <b>Fb = 60 ÷ Vp</b>. Dérive <b>X = Fb × Vt</b> (en degrés). Le vent venu de droite te pousse à gauche : X négatif. On se met dans le vent : <b>Cv = Rv − X</b>, et <b>Vs = Vp + Ve</b>.', sc: { ph: 'wind', step: 3 } },
    ],
  },
  complet: {
    icon: '✈', name: 'Problème complet', gen: complet, seed: 15,
    pitch: 'Vent + chaîne des caps + durée : le problème d\'exam en entier.',
    intro: [{ h: 'La méthode', t: '1. θ et le côté du vent · 2. Fb, Vt, Ve · 3. X avec son signe · 4. Cv = Rv − X · 5. Cm = Cv − Dm · 6. Cc = Cm − d · 7. Vs = Vp + Ve · 8. temps = distance ÷ Vs × 60.', sc: { ph: 'wind', step: 3 } }],
  },
};

// tests blancs : suites d'exercices (fonction, niveau, variante forcée)
export const TESTS = [
  { id: 't1', name: 'Test blanc · Terre et cartes', pitch: 'Les 6 exercices types du test de nav : coordonnées, Mercator, caps et relèvement, Lambert, grand cercle, polaire.', items: [['parallele', 3], ['echelle', 3, 'merc'], ['releve', 3, 'canal'], ['convergence', 2, 'lamb'], ['gc', 3, 'table'], ['convergence', 3, 'pol']] },
  { id: 't2', name: 'Test blanc · Orientation et vitesses', pitch: 'Caps, relèvements, vent, problème complet, heures, Zsécu.', items: [['caps', 3, 'full'], ['releve', 2, 'qdm'], ['vent', 3], ['complet', 3], ['temps', 2], ['zsecu', 3]] },
];

// générateur au hasard reproductible (pour les exemples des leçons)
export function withSeed(seed, fn) {
  let a = seed * 2654435761 >>> 0;
  const rnd = () => { a |= 0; a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
  const old = Math.random; Math.random = rnd;
  try { return fn(); } finally { Math.random = old; }
}
