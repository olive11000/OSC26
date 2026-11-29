// Chapitre II : les cartes (échelle, Mercator, quadrangle, convergence Lambert / terrestre / polaire)
import { ri, pick, chance, cosd, sind, fr, frs, dm, latS, lonS, nlon, ang, n360, R2D } from '../util.js';
import { near, nearAng, nearLon } from '../ex.js';

const NM_KM = 1.852;
const N = (x) => fr(x); // dénominateur avec espaces

// ------------------------------------------------ 6. Échelle
export function echelle(lv = 1, force) {
  const v = force || (lv === 1 ? pick(['cmkm', 'mesure', 'reel']) : lv === 2 ? pick(['mesure', 'reel', 'merc', 'quad']) : pick(['merc', 'mercL', 'etal', 'quad']));
  if (v === 'cmkm') {
    const km = pick([2, 2.5, 5, 10, 20, 25, 50]), den = km * 100000;
    return mk('echelle', lv, 'scale', {
      text: `<p>Sur une carte, <b>1 cm</b> représente <b>${frs(km, 1)} km</b> sur le terrain.</p>`,
      ask: 'Échelle de la carte : 1 / N. Donne N.',
      hint: 'E = distance carte ÷ distance réelle, dans la même unité : 1 km = 100 000 cm.',
      fields: [{ id: 'n', kind: 'num', label: 'Dénominateur N', ans: den, tol: 0, tolL: 0, dec: 0 }],
      steps: [
        { h: 'Même unité', t: 'Une échelle n\'a pas d\'unité : on met les deux distances en cm. 1 km = 1 000 m = 100 000 cm.', c: `${frs(km, 1)} km = <b>${N(den)} cm</b>`, sc: { ph: 'ruler', cm: 1, km } },
        { h: 'L\'échelle', t: 'E = distance carte ÷ distance réelle = 1 / N.', c: `E = 1 cm / ${N(den)} cm = <b>1 / ${N(den)}</b>`, sc: { ph: 'ruler', cm: 1, km } },
        { h: 'Grande ou petite ?', t: den <= 250000 ? 'Petit dénominateur = <b>grande échelle</b> : petite zone, beaucoup de détails.' : 'Grand dénominateur = <b>petite échelle</b> : grande zone, peu de détails.', sc: { ph: 'ruler', cm: 1, km } },
      ],
      traps: [{ f: (u) => near(u.n, km * 1000, 0) || near(u.n, km * 10000, 0) || near(u.n, km * 1e6, 0), m: '1 km = <b>100 000 cm</b> (1 000 m × 100 cm).' }],
      g: { kind: 'ruler', cm: 1, km },
    });
  }
  if (v === 'mesure') {
    const den = pick([250000, 500000, 500000, 1000000]), cm = ri(15, 160) / 10, km = cm * den / 100000, nm = km / NM_KM;
    return mk('echelle', lv, 'scale', {
      text: `<p>Sur une carte au <b>1 / ${N(den)}</b>, tu mesures <b>${frs(cm, 1)} cm</b> entre deux points tournants.</p>`,
      ask: 'Distance réelle en km et en NM ?',
      hint: 'Réel = carte × N. Puis cm → km (÷ 100 000) et km → NM (÷ 1,852).',
      fields: [
        { id: 'km', kind: 'num', label: 'Distance réelle', u: 'km', ans: km, tol: 0.05, tolL: km * 0.01, dec: 2 },
        { id: 'nm', kind: 'num', label: 'Distance réelle', u: 'NM', ans: nm, tol: Math.max(0.1, nm * 0.005), tolL: nm * 0.03, dec: 1 },
      ],
      steps: [
        { h: 'Carte → terrain', t: `À 1 / ${N(den)}, 1 cm sur la carte = ${N(den)} cm sur le terrain = ${frs(den / 100000, 1)} km.`, c: `${frs(cm, 1)} × ${frs(den / 100000, 1)} = <b>${frs(km, 2)} km</b>`, sc: { ph: 'ruler', cm, km } },
        { h: 'En NM', t: 'On divise par 1,852.', c: `${frs(km, 2)} ÷ 1,852 = <b>${fr(nm, 1)} NM</b>`, sc: { ph: 'ruler', cm, km, nm } },
      ],
      traps: [
        { f: (u) => near(u.km, cm * den / 1000, 1) || near(u.km, cm * den / 1e6, 0.05), m: 'Attention aux unités : 1 km = 100 000 cm.' },
        { f: (u) => near(u.nm, km * NM_KM, 0.5), m: 'km → NM : on <b>divise</b> par 1,852.' },
      ],
      g: { kind: 'ruler', cm, km, den },
    });
  }
  if (v === 'reel') {
    const den = pick([250000, 500000, 1000000]), nm = ri(8, 90), km = nm * NM_KM, cm = km * 100000 / den;
    return mk('echelle', lv, 'scale', {
      text: `<p>Deux repères sont à <b>${nm} NM</b> l'un de l'autre. Tu les places sur une carte au <b>1 / ${N(den)}</b>.</p>`,
      ask: 'Longueur sur la carte, en cm ?',
      hint: 'NM → km (× 1,852), puis carte = réel ÷ N.',
      fields: [{ id: 'cm', kind: 'num', label: 'Longueur sur la carte', u: 'cm', ans: cm, tol: Math.max(0.05, cm * 0.005), tolL: cm * 0.03, dec: 1 }],
      steps: [
        { h: 'En km', t: '1 NM = 1,852 km.', c: `${nm} × 1,852 = <b>${frs(km, 2)} km</b>`, sc: { ph: 'ruler', cm, km } },
        { h: 'Sur la carte', t: `À 1 / ${N(den)}, 1 cm = ${frs(den / 100000, 1)} km. On divise.`, c: `${frs(km, 2)} ÷ ${frs(den / 100000, 1)} = <b>${fr(cm, 1)} cm</b>`, sc: { ph: 'ruler', cm, km, nm } },
      ],
      traps: [{ f: (u) => near(u.cm, nm * 100000 / den, 0.2), m: 'Convertis d\'abord les NM en km (× 1,852).' }],
      g: { kind: 'ruler', cm, km, den },
    });
  }
  if (v === 'merc') {
    const N0 = pick([18520000, 9260000, 6000000, 5000000, 3704000]), L = pick([30, 40, 45, 50, 60, 70]);
    const NL = N0 * cosd(L), mmNM0 = N0 / 1000 / 1852, mmNL = NL / 1000 / 1852;
    return mk('echelle', lv, 'merc', {
      text: `<p>Carte en projection de <b>Mercator directe</b>, exacte à l'équateur : <b>E0 = 1 / ${N(N0)}</b>.</p>`,
      ask: `Échelle locale à la latitude ${L}° (1 / N), et combien de NM vaut 1 mm à cette latitude ?`,
      hint: 'Sur une Mercator, l\'échelle grossit en 1/cos L : le dénominateur est multiplié par cos L.',
      fields: [
        { id: 'n', kind: 'num', label: `Dénominateur à ${L}°`, ans: NL, tol: Math.max(1000, NL * 0.003), tolL: NL * 0.03, dec: 0 },
        { id: 'mm', kind: 'num', label: `1 mm à ${L}° vaut`, u: 'NM', ans: mmNL, tol: Math.max(0.02, mmNL * 0.01), tolL: mmNL * 0.04, dec: 2 },
      ],
      steps: [
        { h: 'Ce que fait Mercator', t: 'Les parallèles s\'écartent de plus en plus en montant : la carte <b>grossit</b> les choses en 1/cos L. L\'échelle augmente, donc le dénominateur <b>diminue</b>.', sc: { ph: 'merc', L } },
        { h: 'L\'échelle locale', t: 'N(L) = N0 × cos L.', c: `cos ${L}° = ${fr(cosd(L), 3)}<br>N = ${N(N0)} × ${fr(cosd(L), 3)} = <b>${N(Math.round(NL))}</b>`, sc: { ph: 'merc', L } },
        { h: '1 mm sur la carte', t: '1 mm × N = la distance réelle en mm, puis on passe en NM (1 NM = 1 852 000 mm).', c: `À l'équateur : 1 mm = ${frs(mmNM0, 2)} NM<br>À ${L}° : 1 mm = ${N(Math.round(NL))} mm = <b>${frs(mmNL, 2)} NM</b>`, sc: { ph: 'merc', L } },
      ],
      traps: [{ f: (u) => near(u.n, N0 / cosd(L), N0 * 0.02), m: 'Le dénominateur <b>diminue</b> avec la latitude (la carte grossit) : on multiplie N0 par cos L.' }],
      g: { kind: 'merc', L, N0 },
    });
  }
  if (v === 'mercL') {
    const N0 = pick([18520000, 12000000, 9260000]), cL = pick([0.2, 0.25, 0.4, 0.5, 0.6, 0.75, 0.8]), NL = N0 * cL, L = Math.acos(cL) * R2D;
    return mk('echelle', lv, 'merc', {
      text: `<p>Carte de <b>Mercator directe</b>, exacte à l'équateur : <b>E0 = 1 / ${N(N0)}</b>.</p>`,
      ask: `À quelle latitude l'échelle vaut-elle <b>1 / ${N(NL)}</b> ?`,
      hint: 'cos L = N(L) ÷ N0.',
      fields: [{ id: 'l', kind: 'num', label: 'Latitude', u: '°', ans: L, tol: 0.15, tolL: 0.6, dec: 1 }],
      steps: [
        { h: 'La loi de Mercator', t: 'N(L) = N0 × cos L, donc cos L = N(L) ÷ N0.', c: `cos L = ${N(NL)} ÷ ${N(N0)} = <b>${frs(cL, 2)}</b>`, sc: { ph: 'merc', L } },
        { h: 'La latitude', t: 'On prend l\'arc cosinus (calculatrice en degrés).', c: `L = arccos(${frs(cL, 2)}) = <b>${fr(L, 1)}°</b> (N ou S)`, sc: { ph: 'merc', L } },
      ],
      traps: [],
      g: { kind: 'merc', L, N0, hideL: true },
    });
  }
  if (v === 'etal') {
    const dG = pick([2, 3, 4, 5]), L = ri(25, 65), d = dG * 60 * cosd(L), mm = ri(12, 30) * 10;
    return mk('echelle', lv, 'merc', {
      text: `<p>Sur une carte de Mercator, deux méridiens séparés de <b>${dG}°</b> de longitude sont à <b>${mm} mm</b> l'un de l'autre. Le cartouche indique que ces ${mm} mm représentent <b>${fr(d, 1)} NM</b> au parallèle d'échelle conservée.</p>`,
      ask: 'À quelle latitude est ce parallèle ?',
      hint: 'À l\'équateur, ΔG° × 60 = NM. Sur le parallèle L : d = ΔG(\') × cos L.',
      fields: [{ id: 'l', kind: 'num', label: 'Latitude', u: '°', ans: L, tol: 0.3, tolL: 1, dec: 1 }],
      steps: [
        { h: 'À l\'équateur', t: 'Sur l\'équateur, 1\' de longitude = 1 NM.', c: `${dG}° = ${dG * 60}' = <b>${dG * 60} NM</b>`, sc: { ph: 'merc', L } },
        { h: 'Au parallèle L', t: 'La même différence de longitude vaut d = ΔG × cos L.', c: `cos L = ${fr(d, 1)} ÷ ${dG * 60} = ${fr(cosd(L), 3)}<br>L = arccos(${fr(cosd(L), 3)}) = <b>${fr(L, 1)}°</b>`, sc: { ph: 'merc', L } },
      ],
      traps: [],
      g: { kind: 'merc', L, hideL: true },
    });
  }
  // quadrangle 30' × 30' sur une 1/500 000
  const L = ri(41, 51) + pick([0, 0.5]), den = 500000;
  const hNM = 30, wNM = 30 * cosd(L), hcm = hNM * NM_KM * 100000 / den, wcm = wNM * NM_KM * 100000 / den;
  return mk('echelle', lv, 'quad', {
    text: `<p>Sur la carte OACI au <b>1 / 500 000</b>, un quadrangle est le rectangle compris entre deux parallèles et deux méridiens séparés de <b>30'</b>. Tu regardes celui qui commence à <b>N ${dm(L * 60, 0)}</b>.</p>`,
    ask: 'Hauteur et largeur réelles (NM), puis sur la carte (cm) ?',
    hint: '30\' de latitude = 30 NM. 30\' de longitude = 30 × cos L NM.',
    fields: [
      { id: 'hn', kind: 'num', label: 'Hauteur réelle', u: 'NM', ans: hNM, tol: 0, tolL: 0.5, dec: 0 },
      { id: 'wn', kind: 'num', label: 'Largeur réelle', u: 'NM', ans: wNM, tol: 0.3, tolL: 1, dec: 1 },
      { id: 'hc', kind: 'num', label: 'Hauteur sur la carte', u: 'cm', ans: hcm, tol: 0.1, tolL: 0.4, dec: 1 },
      { id: 'wc', kind: 'num', label: 'Largeur sur la carte', u: 'cm', ans: wcm, tol: 0.1, tolL: 0.4, dec: 1 },
    ],
    steps: [
      { h: 'La hauteur', t: 'Entre deux parallèles : 1\' de latitude = 1 NM.', c: `30' = <b>30 NM</b> = ${frs(30 * NM_KM, 2)} km`, sc: { ph: 'quad', L } },
      { h: 'La largeur', t: 'Entre deux méridiens, à la latitude L : 1\' de longitude = cos L NM. Le quadrangle est donc plus étroit que haut.', c: `30 × cos ${frs(L, 1)}° = 30 × ${fr(cosd(L), 3)} = <b>${fr(wNM, 1)} NM</b>`, sc: { ph: 'quad', L } },
      { h: 'Sur la carte', t: 'À 1/500 000, 1 cm = 5 km.', c: `Hauteur : ${frs(30 * NM_KM, 2)} km ÷ 5 = <b>${fr(hcm, 1)} cm</b><br>Largeur : ${fr(wNM * NM_KM, 2)} km ÷ 5 = <b>${fr(wcm, 1)} cm</b>`, sc: { ph: 'quad', L } },
    ],
    traps: [
      { f: (u) => near(u.wn, 30, 0.2), m: 'La largeur se mesure le long d\'un parallèle : 30\' de longitude = 30 × <b>cos L</b> NM.' },
      { f: (u) => near(u.wn, 30 / cosd(L), 0.5), m: 'Ici on passe des minutes de longitude aux NM : on <b>multiplie</b> par cos L.' },
    ],
    g: { kind: 'quad', L },
  });
}

// ------------------------------------------------ 7. Convergence (Lambert, terrestre, polaire)
// sens de variation de la route le long d'une droite Lambert / d'une orthodromie
const rule = (north, east) => (north ? (east ? 1 : -1) : (east ? -1 : 1));
const ruleTxt = (north, east) => `Hémisphère ${north ? 'Nord' : 'Sud'}, vers ${east ? "l'est" : "l'ouest"} : la route ${rule(north, east) > 0 ? '<b>augmente</b>' : '<b>diminue</b>'}.`;
export function convergence(lv = 1, force) {
  const v = force || (lv === 1 ? pick(['lamb', 'terr']) : lv === 2 ? pick(['lamb', 'lambB', 'terr', 'pol']) : pick(['lambB', 'pol', 'terr', 'lamb']));
  const north = v === 'pol' ? true : chance(0.7), east = chance(0.5);
  if (v === 'lamb' || v === 'lambB') {
    const L0 = pick([37, 40, 45, 46, 47, 50, 53]), K = Math.round(sind(L0) * 100) / 100;
    const dG = ri(6, 30), th = dG * K;
    const RvA = east ? ri(50, 110) : ri(250, 300);
    const RvB = n360(RvA + rule(north, east) * th);
    const lat = (north ? 1 : -1) * ri(40, 58);
    if (v === 'lamb') {
      // on donne RvA, RvB -> theta, dG, longitude de B
      const lonA = (chance(0.5) ? 1 : -1) * (ri(1, 15) + pick([0, 0.5]));
      const lonB = nlon(lonA + (east ? dG : -dG));
      return mk('convergence', lv, 'lambert', {
        text: `<p>Carte <b>Lambert</b> de constante de cône <b>K = ${fr(K, 2)}</b>. Un trait droit relie A (<b>${latS(lat, 0)} / ${lonS(lonA, 0)}</b>) à B, situé plus ${east ? "à l'est" : "à l'ouest"}.</p><p>Route vraie mesurée en A : <b>${ang(RvA)}</b> · en B : <b>${ang(RvB)}</b>.</p>`,
        ask: 'Convergence θ, écart de longitude ΔG et longitude de B ?',
        hint: 'θ = différence des routes. Sur une Lambert : θ = ΔG × K.',
        fields: [
          { id: 'th', kind: 'num', label: 'Convergence θ', u: '°', ans: th, tol: 0.05, tolL: 0.5, dec: 1 },
          { id: 'dg', kind: 'num', label: 'Écart de longitude ΔG', u: '°', ans: dG, tol: 0.1, tolL: 0.6, dec: 1 },
          { id: 'lon', kind: 'lon', label: 'Longitude de B', ans: lonB, tol: 6, tolL: 36, dec: 0 },
        ],
        steps: [
          { h: 'La convergence', t: 'Sur une carte, une droite coupe chaque méridien sous un angle différent, car les méridiens ne sont pas parallèles : ils <b>convergent</b> vers le pôle. L\'écart entre les deux routes, c\'est la convergence θ.', c: `θ = |${ang(RvB)} − ${ang(RvA)}| = <b>${frs(th, 1)}°</b>`, sc: { ph: 'lamb', th } },
          { h: 'Lambert : θ = ΔG × K', t: 'Sur une Lambert, l\'angle entre deux méridiens = leur écart de longitude × K (K = sin du parallèle de référence).', c: `ΔG = θ ÷ K = ${frs(th, 2)} ÷ ${fr(K, 2)} = <b>${dG}°</b>`, sc: { ph: 'lamb', th } },
          { h: 'La longitude de B', t: `B est ${east ? "à l'est" : "à l'ouest"} de A.${Math.sign(lonA) !== Math.sign(lonB) ? ' On franchit Greenwich : on change E ↔ W.' : ''}`, c: `${lonS(lonA, 0)} ${east ? '+' : '−'} ${dG}° → <b>${lonS(lonB, 0)}</b>`, sc: { ph: 'lamb', th } },
        ],
        traps: [
          { f: (u) => near(u.dg, th * K, 0.3), m: 'ΔG = θ <b>÷</b> K (le cône « resserre » les méridiens : θ est plus petit que ΔG).' },
          { f: (u) => nearLon(u.lon, nlon(lonA - (east ? dG : -dG)), 30), m: `B est ${east ? "à l'est : on ajoute vers l'est" : "à l'ouest"}.` },
        ],
        g: { kind: 'lambert', K, RvA, RvB, east, north, dG },
      });
    }
    // lambB : on donne K (ou L0), ΔG, RvA, sens -> RvB et route au milieu
    const lonA = (chance(0.5) ? 1 : -1) * ri(1, 20), lonB = nlon(lonA + (east ? dG : -dG));
    const mid = n360(RvA + rule(north, east) * th / 2);
    return mk('convergence', lv, 'lambert', {
      text: `<p>Carte <b>Lambert</b>, parallèle de référence <b>${L0}° ${north ? 'N' : 'S'}</b>. Un trait droit va de A (${lonS(lonA, 0)}) vers B (${lonS(lonB, 0)}), dans l'hémisphère <b>${north ? 'Nord' : 'Sud'}</b>.</p><p>Route vraie mesurée en A : <b>${ang(RvA)}</b>.</p>`,
      ask: 'Route vraie en B, et route à mesurer au méridien du milieu ?',
      hint: 'K = sin(parallèle de référence). θ = ΔG × K. Le sens dépend de l\'hémisphère et du sens est/ouest.',
      fields: [
        { id: 'rb', kind: 'ang', label: 'Route vraie en B', ans: RvB, tol: 0.6, tolL: 1.5 },
        { id: 'rm', kind: 'ang', label: 'Route au méridien du milieu', ans: mid, tol: 0.6, tolL: 1.5 },
      ],
      steps: [
        { h: 'La constante K', t: 'Pour une Lambert, K = sin du parallèle de référence.', c: `K = sin ${L0}° = <b>${fr(K, 2)}</b>`, sc: { ph: 'lamb', th } },
        { h: 'La convergence', t: 'θ = ΔG × K.', c: `ΔG = ${dG}° · θ = ${dG} × ${fr(K, 2)} = <b>${frs(th, 1)}°</b>`, sc: { ph: 'lamb', th } },
        { h: 'Le sens', t: ruleTxt(north, east) + ' (Astuce : la droite part vers le pôle puis redescend, comme un grand cercle.)', c: `Rv(B) = ${ang(RvA)} ${rule(north, east) > 0 ? '+' : '−'} ${frs(th, 1)}° = <b>${ang(RvB)}</b>`, sc: { ph: 'lamb', th } },
        { h: 'Au méridien du milieu', t: 'C\'est là qu\'on mesure la route sur une Lambert (règle Cras) : au milieu, on a fait la moitié de la convergence.', c: `${ang(RvA)} ${rule(north, east) > 0 ? '+' : '−'} ${frs(th / 2, 1)}° = <b>${ang(mid)}</b>`, sc: { ph: 'lamb', th } },
      ],
      traps: [
        { f: (u) => nearAng(u.rb, n360(RvA - rule(north, east) * th), 1.5), m: 'Mauvais sens. ' + ruleTxt(north, east) },
        { f: (u) => nearAng(u.rb, n360(RvA + rule(north, east) * dG), 1.5), m: 'Sur une Lambert, θ = ΔG × <b>K</b> (pas ΔG tout seul, c\'est la polaire qui a K = 1).' },
      ],
      g: { kind: 'lambert', K, RvA, RvB, east, north, dG },
    });
  }
  if (v === 'terr') {
    const Lm = pick([30, 40, 45, 50, 60]), dG = pick([10, 12, 15, 16, 20, 24, 30]), th = dG * sind(Lm);
    const RvA = east ? n360(90 - rule(north, east) * th / 2) : n360(270 - rule(north, east) * th / 2);
    const RvB = n360(RvA + rule(north, east) * th);
    return mk('convergence', lv, 'lambert', {
      text: `<p>Un avion suit une <b>orthodromie</b> entre A et B, tous deux à la latitude <b>${Lm}° ${north ? 'N' : 'S'}</b>, B étant <b>${dG}°</b> de longitude plus ${east ? "à l'est" : "à l'ouest"}.</p><p>Route vraie au départ de A : <b>${ang(RvA)}</b>.</p>`,
      ask: 'Convergence des méridiens θ et route vraie en B ?',
      hint: 'Convergence terrestre : θ = ΔG × sin(latitude moyenne).',
      fields: [
        { id: 'th', kind: 'num', label: 'Convergence θ', u: '°', ans: th, tol: 0.15, tolL: 0.8, dec: 1 },
        { id: 'rb', kind: 'ang', label: 'Route vraie en B', ans: RvB, tol: 0.6, tolL: 1.5 },
      ],
      steps: [
        { h: 'Convergence terrestre', t: 'Sur la Terre, l\'angle entre deux méridiens vu à la latitude L vaut ΔG × sin L : nul à l\'équateur (méridiens parallèles), égal à ΔG au pôle.', c: `θ = ${dG} × sin ${Lm}° = ${dG} × ${fr(sind(Lm), 3)} = <b>${frs(th, 1)}°</b>`, sc: { ph: 'terr', th } },
        { h: 'Le sens', t: ruleTxt(north, east) + ` L'orthodromie se courbe vers le pôle ${north ? 'Nord' : 'Sud'} : elle part vers le pôle, passe le vertex au milieu (route ${east ? '090' : '270'}°), puis redescend.`, c: `Rv(B) = ${ang(RvA)} ${rule(north, east) > 0 ? '+' : '−'} ${frs(th, 1)}° = <b>${ang(RvB)}</b>`, sc: { ph: 'terr', th } },
      ],
      traps: [
        { f: (u) => near(u.th, dG * cosd(Lm), 0.4) && Lm !== 45, m: 'C\'est le <b>sinus</b> de la latitude (convergence nulle à l\'équateur, maximale au pôle).' },
        { f: (u) => nearAng(u.rb, n360(RvA - rule(north, east) * th), 1.5), m: 'Mauvais sens. ' + ruleTxt(north, east) },
      ],
      g: { kind: 'terr', RvA, RvB, east, north, dG, Lm },
    });
  }
  // polaire : A et B à la même latitude, triangle isocèle
  const lonA = pick([120, 135, 150, 160, 165]) * (chance(0.5) ? 1 : -1);
  const dG = pick([40, 60, 80, 90, 100, 120]);
  const lonB = nlon(lonA + (east ? dG : -dG));
  const RvA = east ? 90 - dG / 2 : 270 + dG / 2, RvB = east ? 90 + dG / 2 : 270 - dG / 2;
  const via = Math.abs(lonA + (east ? dG : -dG)) > 180;
  return mk('convergence', lv, 'polar', {
    text: `<p>Carte <b>stéréographique polaire Nord</b> (K = 1 : la convergence est égale à l'écart de longitude). Un trait droit relie A (latitude L, <b>${lonS(lonA, 0)}</b>) à B (même latitude L, <b>${lonS(lonB, 0)}</b>), vers ${east ? "l'est" : "l'ouest"}.</p>`,
    ask: 'Écart de longitude ΔG, route vraie en A et en B ?',
    hint: 'Le triangle Pôle-A-B est isocèle. Les angles à la base valent (180° − ΔG) ÷ 2.',
    fields: [
      { id: 'dg', kind: 'num', label: 'ΔG', u: '°', ans: dG, tol: 0, tolL: 0.5, dec: 0 },
      { id: 'ra', kind: 'ang', label: 'Route vraie en A', ans: RvA, tol: 0.5, tolL: 1 },
      { id: 'rb', kind: 'ang', label: 'Route vraie en B', ans: RvB, tol: 0.5, tolL: 1 },
    ],
    steps: [
      { h: 'L\'écart de longitude', t: via ? 'On passe par l\'antiméridien : on compte de chaque côté de 180°.' : 'Même côté : différence des longitudes.', c: via ? `${lonS(lonA, 0)} → 180° : ${180 - Math.abs(lonA)}° · 180° → ${lonS(lonB, 0)} : ${180 - Math.abs(lonB)}° · ΔG = <b>${dG}°</b>` : `ΔG = <b>${dG}°</b>`, sc: { ph: 'pol', step: 0 } },
      { h: 'Le triangle isocèle', t: 'A et B sont à la même latitude, donc à la même distance du pôle : le triangle Pôle-A-B est <b>isocèle</b>. Angle au pôle = ΔG, angles à la base = (180° − ΔG) ÷ 2.', c: `α = (180 − ${dG}) ÷ 2 = <b>${(180 - dG) / 2}°</b>`, sc: { ph: 'pol', step: 1 } },
      { h: 'Route en A', t: `En A, le méridien pointe vers le pôle (000°). La route part à α à ${east ? 'droite' : 'gauche'} du méridien.`, c: `Rv(A) = ${east ? `000° + ${(180 - dG) / 2}°` : `360° − ${(180 - dG) / 2}°`} = <b>${ang(RvA)}</b>`, sc: { ph: 'pol', step: 2 } },
      { h: 'Route en B', t: 'K = 1 : la route change de ΔG entre A et B. ' + ruleTxt(true, east), c: `Rv(B) = ${ang(RvA)} ${east ? '+' : '−'} ${dG}° = <b>${ang(RvB)}</b> · au milieu : ${east ? '090' : '270'}°`, sc: { ph: 'pol', step: 3 } },
    ],
    traps: [
      { f: (u) => near(u.dg, 360 - dG, 1), m: 'Le plus court : ΔG ne dépasse jamais 180°.' },
      { f: (u) => nearAng(u.ra, RvB, 1) && nearAng(u.rb, RvA, 1), m: 'Tu as inversé A et B. ' + ruleTxt(true, east) },
    ],
    g: { kind: 'polar', lonA, lonB, east, dG, RvA, RvB },
  });
}

function mk(type, lv, scene, o) {
  const titles = { echelle: 'Échelle et projections', convergence: 'Convergence des méridiens' };
  return { type, lv, scene, title: titles[type], ...o };
}
