// Chapitre I : la Terre (méridien, parallèle, deux points, grand cercle, conversions)
import { ri, pick, chance, cosd, fr, frs, dm, latS, lonS, latDMS, lonDMS, nlon, ang, n360 } from '../util.js';
import { near, nearLat, nearLon, nearAng } from '../ex.js';

const NM_KM = 1.852;
const H = (h, m) => (m ? `${h} h ${String(m).padStart(2, '0')} min` : `${h} h`);
const latPick = (a, b) => ri(Math.round(a * 60), Math.round(b * 60)) / 60; // minutes entières
const cosTxt = (L) => `cos(${frs(L, 3)}°) = ${fr(cosd(L), 3)}`;
const dmDiv = (m) => {
  const d = Math.floor(m / 60 + 1e-9), r = m - d * 60;
  return d ? `${frs(m, 1)}' = ${d} × 60' + ${frs(r, 1)}' = <b>${dm(m, 1)}</b>` : `<b>${frs(m, 1)}'</b>`;
};
// décimale prise pour des minutes : 14,14° écrit 14°14'
const decAsMin = (minTot) => { const deg = minTot / 60, d = Math.floor(deg); return d * 60 + Math.round((deg - d) * 100); };

// ------------------------------------------------ distance (commune méridien / parallèle)
// renvoie { D, steps, traps(Dwrong), txt }
function distance(lv, kind) {
  if (lv === 1) {
    const D = pick([ri(6, 99) * 10, ri(100, 1500), ri(10, 40) * 25]);
    return { D, txt: `pendant <b>${fr(D)} NM</b>`, steps: [], alt: [] };
  }
  if (lv === 2) {
    if (chance(0.45)) {
      const km = ri(15, 260) * 10 + pick([0, 0, 5]);
      const D = km / NM_KM;
      return {
        D, txt: `sur une distance sol de <b>${fr(km)} km</b>`,
        steps: [{ h: 'La distance en NM', t: 'Les calculs de latitude et de longitude se font en milles nautiques : on convertit d\'abord les km.', c: `D = ${fr(km)} km ÷ 1,852 = <b>${fr(D, 1)} NM</b>`, sc: { ph: 'dist' } }],
        alt: [{ D: km, m: 'Tu as utilisé les <b>km</b> directement : il faut d\'abord diviser par 1,852 pour avoir des NM.' }],
      };
    }
    const Vs = ri(15, 48) * 10, h = ri(0, 3), m = h === 0 ? ri(6, 11) * 5 : pick([0, 10, 15, 20, 30, 40, 45, 50]);
    const t = h + m / 60, D = Vs * t;
    return {
      D, txt: `pendant <b>${H(h, m)}</b> à une vitesse sol de <b>${Vs} kt</b>`,
      steps: [{ h: 'La distance parcourue', t: '1 kt = 1 NM par heure. On met le temps en heures décimales (les minutes ÷ 60), puis distance = vitesse × temps.', c: `t = ${H(h, m)} = ${h} + ${m}/60 = ${frs(t, 3)} h<br>D = ${Vs} × ${frs(t, 3)} = <b>${fr(D, 1)} NM</b>`, sc: { ph: 'dist' } }],
      alt: m ? [{ D: Vs * (h + m / 100), m: `Le temps : ${H(h, m)} = ${frs(t, 3)} h (les minutes ÷ 60), et pas ${h},${String(m).padStart(2, '0')} h.` }] : [],
    };
  }
  // niveau 3 : km/h, vent, heures-minutes
  const V = ri(20, 80) * 10 + pick([0, 0, 5]);
  const w = ri(5, 35), tail = chance(0.5);
  const h = ri(1, 4), m = ri(1, 59);
  const Vp = V / NM_KM, Vs = Vp + (tail ? w : -w), t = h + m / 60, D = Vs * t;
  return {
    D, txt: `pendant <b>${H(h, m)}</b> à une vitesse de <b>${fr(V)} km/h</b>. Le vent moyen donne une composante de vent ${tail ? 'arrière' : 'de face'} de <b>${w} kt</b>`,
    steps: [
      { h: 'La vitesse sol', t: `On convertit la vitesse en nœuds <b>avant</b> d'ajouter le vent (le vent est en kt). Vent ${tail ? 'arrière : il pousse, on ajoute' : 'de face : il freine, on retire'}.`, c: `Vp = ${fr(V)} ÷ 1,852 = ${fr(Vp, 1)} kt<br>Vs = ${fr(Vp, 1)} ${tail ? '+' : '−'} ${w} = <b>${fr(Vs, 1)} kt</b>`, sc: { ph: 'dist' } },
      { h: 'La distance', t: 'Temps en heures décimales (minutes ÷ 60), puis distance = vitesse sol × temps.', c: `t = ${H(h, m)} = ${h} + ${m}/60 = ${frs(t, 3)} h<br>D = ${fr(Vs, 1)} × ${frs(t, 3)} = <b>${fr(D, 1)} NM</b>`, sc: { ph: 'dist' } },
    ],
    alt: [
      { D: (V + (tail ? w : -w)) * t, m: 'Tu as gardé les <b>km/h</b> : convertis en kt (÷ 1,852) avant d\'ajouter le vent.' },
      { D: (Vp + (tail ? -w : w)) * t, m: `Le signe du vent : vent ${tail ? 'arrière = +' : 'de face = −'}.` },
      { D: Vs * (h + m / 100), m: `Le temps : ${H(h, m)} = ${frs(t, 3)} h (minutes ÷ 60), et pas ${h},${String(m).padStart(2, '0')} h.` },
      { D: Vp * t + (tail ? w : -w), m: 'Le vent s\'ajoute à la <b>vitesse</b>, avant de multiplier par le temps, pas à la distance.' },
    ],
  };
}

// ------------------------------------------------ 1. Méridien
export function meridien(lv = 1) {
  const north = chance(0.5), Rv = north ? 360 : 180, s = north ? 1 : -1;
  const dist = distance(lv, 'mer');
  const D = dist.D, dL = D / 60; // degrés
  let lat0, cross = lv >= 2 ? chance(0.6) : chance(0.25);
  if (dL > 150) cross = true;
  if (cross) {
    const a = Math.max(0.3, dL * 0.12), b = Math.min(dL * 0.85, dL - 0.3);
    lat0 = -s * latPick(Math.min(a, b), b);
  } else {
    // on s'éloigne de l'équateur (même hémisphère que la direction) ou on s'en rapproche sans le franchir
    if (chance(0.5) && dL < 70) lat0 = s * latPick(1, Math.max(1.2, 78 - dL));
    else lat0 = -s * latPick(Math.min(dL + 0.5, 79), Math.min(dL + 30, 80));
  }
  if (Math.abs(lat0 + s * dL) > 82) return meridien(lv);
  const lon0 = (chance(0.5) ? 1 : -1) * latPick(1, 178);
  const latB = lat0 + s * dL;
  const fields = [
    { id: 'lat', kind: 'lat', label: 'Latitude de B', ans: latB, tol: Math.max(1, D * 0.002), tolL: Math.max(2.5, D * 0.01) },
    { id: 'lon', kind: 'lon', label: 'Longitude de B', ans: lon0, tol: 0.6, tolL: 1 },
  ];
  const a0 = Math.abs(lat0) * 60, dLm = D;
  let how;
  if (Math.sign(lat0) === s || lat0 === 0) how = { t: 'On s\'éloigne de l\'équateur : on <b>ajoute</b> la variation.', c: `${dm(a0)} + ${dm(dLm)} = <b>${dm(a0 + dLm)}</b>` };
  else if (a0 > dLm) how = { t: 'On se rapproche de l\'équateur sans l\'atteindre : on <b>retire</b>.', c: `${dm(a0)} − ${dm(dLm)} = <b>${dm(a0 - dLm)}</b>` };
  else how = { t: `On part en ${lat0 < 0 ? 'S' : 'N'} vers ${north ? 'le nord' : 'le sud'} : les ${dm(a0)} premiers servent à rejoindre l'équateur. Le reste passe <b>de l'autre côté</b> : on change ${lat0 < 0 ? 'S → N' : 'N → S'}.`, c: `${dm(dLm)} − ${dm(a0)} = <b>${dm(dLm - a0)}</b> ${latB >= 0 ? 'N' : 'S'}`, sc: { ph: 'cross' } };
  const steps = [
    { h: `La route ${ang(Rv === 360 ? 0 : 180).replace('000', '360')}`, t: `Route vraie ${Rv}° = plein ${north ? 'nord' : 'sud'} : on suit le <b>méridien</b>. La longitude ne bouge pas, seule la latitude change.`, sc: { ph: 'start' } },
    ...dist.steps,
    { h: 'Les NM en latitude', t: 'Sur un méridien, <b>1 NM = 1\' de latitude</b>, partout. Pas de cosinus ici.', c: `ΔL = ${fr(D, 1)} NM = ${dmDiv(D)}`, sc: { ph: 'move' } },
    { h: 'La nouvelle latitude', t: how.t, c: how.c, sc: how.sc || { ph: 'move' } },
    { h: 'Le point B', c: `B : <b>${latS(latB)} / ${lonS(lon0)}</b>`, t: 'Longitude inchangée.', sc: { ph: 'end' } },
  ];
  const traps = [];
  for (const a of dist.alt) traps.push({ f: (u) => nearLat(u.lat, lat0 + s * a.D / 60, 2.5), m: a.m });
  traps.push({ f: (u) => Math.abs(lat0) > 3 && nearLat(u.lat, lat0 + s * D / cosd(lat0) / 60, 2.5), m: 'Pas de <b>cosinus</b> sur un méridien : 1 NM = 1\' de latitude partout. Le cos, c\'est pour la longitude sur un parallèle.' });
  traps.push({ f: (u) => nearLat(u.lat, lat0 - s * dL, 2.5), m: `Mauvais sens : la route ${Rv}° va vers le <b>${north ? 'nord' : 'sud'}</b>.` });
  traps.push({ f: (u) => D % 60 > 3 && nearLat(Math.abs(u.lat), Math.abs(lat0 + s * decAsMin(D) / 60), 1.5), m: `${fr(D, 1)}' ÷ 60 = ${frs(D / 60, 2)}° : la partie décimale n'est <b>pas</b> des minutes. On retire des paquets de 60' : ${dm(D)}.` });
  traps.push({ f: (u, r) => r.lon === 'bad', m: 'Sur un méridien, la <b>longitude ne change pas</b> : recopie celle de A.' });
  return {
    type: 'meridien', lv, scene: 'globe', title: 'Monter ou descendre un méridien',
    text: `<p>Point A : <b>${latS(lat0)} / ${lonS(lon0)}</b></p><p>Je me déplace ${dist.txt}, à la <b>route vraie ${Rv}°</b>.</p>`,
    ask: 'Coordonnées du point B ?',
    hint: 'Route 360° ou 180° : seule la latitude change, et 1 NM = 1\' de latitude.',
    fields, steps, traps,
    g: { A: [lat0, lon0], B: [latB, lon0], path: 'mer', D, dir: Rv },
  };
}

// ------------------------------------------------ 2. Parallèle
export function parallele(lv = 1) {
  const west = chance(0.5), Rv = west ? 270 : 90, sd = west ? -1 : 1;
  const dist = distance(lv, 'par');
  const D = dist.D;
  // latitude
  const S = chance(lv === 1 ? 0.25 : 0.4) ? -1 : 1;
  const secs = lv === 3;
  let latMin;
  for (let k = 0; k < 40; k++) {
    latMin = ri(lv === 1 ? 20 : 15, 62) * 60 + ri(0, 59) + (secs ? ri(1, 59) / 60 : 0);
    if (D / cosd(latMin / 60) < 165 * 60) break;
  }
  const L = latMin / 60, c = cosd(L), dG = D / c; // minutes de longitude
  if (dG > 168 * 60) return parallele(lv);
  const lat0 = S * L;
  // franchissement
  const kinds = lv === 1 ? ['none', 'gw', 'gw', 'none'] : lv === 2 ? ['gw', 'am', 'none', 'gw', 'am'] : ['am', 'gw', 'am', 'none'];
  let cross = pick(kinds);
  const dGd = dG / 60;
  let lon0;
  const nice = (a, b) => ri(Math.ceil(a * 60), Math.floor(b * 60)) / 60;
  if (cross === 'gw' && dGd > 0.6) {
    const a = Math.max(0.15, dGd * 0.1), b = dGd - 0.3; // départ du côté opposé, |lon0| < dG
    lon0 = -sd * nice(a, b);
  } else if (cross === 'am' && dGd > 0.6) {
    const a = 180 - dGd + 0.3, b = Math.min(179.7, 180 - dGd * 0.1);
    lon0 = sd * nice(Math.max(a, 0.5), b);
  } else {
    cross = 'none';
    if (chance(0.5) && dGd < 178) lon0 = sd * nice(0.5, Math.max(0.6, 179.5 - dGd)); // on s'éloigne de Greenwich
    else if (dGd < 178) lon0 = -sd * nice(Math.min(dGd + 0.4, 179), 179.6); // on s'en rapproche sans le franchir
    else return parallele(lv);
  }
  const lonB = nlon(lon0 + sd * dGd);
  const fields = [
    { id: 'lat', kind: 'lat', label: 'Latitude de B', ans: lat0, tol: 0.6, tolL: 1, dec: secs ? 2 : 1, show: secs ? latDMS(lat0) + ` (= ${latS(lat0, 2)})` : null },
    { id: 'lon', kind: 'lon', label: 'Longitude de B', ans: lonB, tol: Math.max(1.5, dG * 0.004), tolL: Math.max(2.5, dG * 0.012) },
  ];
  const a0 = Math.abs(lon0) * 60;
  let how, csc = { ph: 'move' };
  const towards = Math.sign(lon0) === -sd; // on va vers Greenwich
  if (cross === 'none' && !towards) how = { t: `En longitude ${lon0 >= 0 ? 'E' : 'W'}, aller vers ${west ? "l'ouest" : "l'est"} nous éloigne de Greenwich : on <b>ajoute</b>.`, c: `${dm(a0, 1, true)} + ${dm(dG, 1, true)} = <b>${dm(a0 + dG, 1, true)}</b> ${lon0 >= 0 ? 'E' : 'W'}` };
  else if (cross === 'none') how = { t: `En longitude ${lon0 >= 0 ? 'E' : 'W'}, aller vers ${west ? "l'ouest" : "l'est"} nous rapproche de Greenwich : on <b>retire</b>.`, c: `${dm(a0, 1, true)} − ${dm(dG, 1, true)} = <b>${dm(a0 - dG, 1, true)}</b> ${lon0 >= 0 ? 'E' : 'W'}` };
  else if (cross === 'gw') { how = { t: `Greenwich (000°) n'est qu'à ${dm(a0, 1, true)} : <b>on le franchit</b>. Ce qui reste passe de l'autre côté : on change ${lon0 >= 0 ? 'E → W' : 'W → E'}.`, c: `${dm(dG, 1, true)} − ${dm(a0, 1, true)} = <b>${dm(dG - a0, 1, true)}</b> ${lonB >= 0 ? 'E' : 'W'}` }; csc = { ph: 'cross', at: 0 }; }
  else { how = { t: `${dm(a0, 1, true)} + ${dm(dG, 1, true)} = ${dm(a0 + dG, 1, true)} : ça dépasse 180°, on a <b>franchi l'antiméridien</b>. Nouvelle longitude = 360° − total, et on change ${lon0 >= 0 ? 'E → W' : 'W → E'}.`, c: `360° − ${dm(a0 + dG, 1, true)} = <b>${dm(360 * 60 - a0 - dG, 1, true)}</b> ${lonB >= 0 ? 'E' : 'W'}` }; csc = { ph: 'cross', at: 180 }; }
  const steps = [
    { h: `La route ${Rv === 90 ? '090' : '270'}°`, t: `Route vraie ${Rv === 90 ? '090' : '270'}° = plein ${west ? 'ouest' : 'est'} : on suit le <b>parallèle</b>. La latitude ne bouge pas, seule la longitude change.`, sc: { ph: 'start' } },
    ...dist.steps,
    { h: 'Pourquoi le cosinus ?', t: `Plus on monte en latitude, plus le parallèle est petit (rayon = R × cos L). À ${latS(lat0, 0).replace("'", '')}, 1' de longitude ne vaut que ${fr(c, 3)} NM. Donc une même distance fait <b>plus</b> de minutes de longitude : on <b>divise</b> par cos L.`, c: `${secs ? `L = ${latDMS(lat0).slice(2)} = ${frs(L, 3)}°<br>` : ''}${cosTxt(L)}`, sc: { ph: 'cos' } },
    { h: 'La variation de longitude', t: 'Formule du parallèle : ΔG (en minutes) = distance (NM) ÷ cos(latitude).', c: `ΔG = ${fr(D, 1)} ÷ ${fr(c, 3)} = ${fr(dG, 1)}'<br>${dmDiv(dG)}`, sc: { ph: 'move' } },
    { h: 'La nouvelle longitude', t: how.t, c: how.c, sc: csc },
    { h: 'Le point B', t: 'Latitude inchangée.', c: `B : <b>${secs ? latDMS(lat0) : latS(lat0)} / ${lonS(lonB)}</b>`, sc: { ph: 'end' } },
  ];
  const lonFrom = (dGm) => nlon(lon0 + sd * dGm / 60);
  const traps = [];
  for (const a of dist.alt) traps.push({ f: (u) => nearLon(u.lon, lonFrom(a.D / c), Math.max(3, dG * 0.01)), m: a.m });
  traps.push({ f: (u) => nearLon(u.lon, lonFrom(D), Math.max(3, D * 0.008)), m: 'Tu as oublié le <b>cosinus</b> : sur un parallèle, ΔG (\') = distance ÷ cos(latitude). Seul l\'équateur a 1\' = 1 NM.' });
  traps.push({ f: (u) => nearLon(u.lon, lonFrom(D * c), Math.max(3, D * c * 0.01)), m: 'Tu as <b>multiplié</b> par le cosinus : il faut <b>diviser</b>. La variation de longitude est toujours plus grande que la distance.' });
  traps.push({ f: (u) => nearLon(u.lon, nlon(lon0 - sd * dGd), Math.max(3, dG * 0.01)), m: `Mauvais sens : route ${Rv === 90 ? '090° = vers l\'est' : '270° = vers l\'ouest'}. ${lon0 >= 0 ? 'En E : vers l\'est on ajoute' : 'En W : vers l\'est on retire'}.` });
  traps.push({ f: (u) => dG % 60 > 4 && nearLon(u.lon, lonFrom(decAsMin(dG)), 2), m: `${fr(dG, 1)}' ÷ 60 = ${frs(dG / 60, 2)}° : la décimale n'est <b>pas</b> des minutes. On retire des paquets de 60' : ${dm(dG, 1, true)}.` });
  if (cross === 'am') traps.push({ f: (u) => nearLon(Math.abs(u.lon), a0 / 60 + dGd - 180, 3), m: 'Après l\'antiméridien : nouvelle longitude = <b>360° − total</b> (pas total − 180°).' });
  traps.push({ f: (u, r) => r.lat === 'bad', m: 'Sur un parallèle, la <b>latitude ne change pas</b>.' });
  return {
    type: 'parallele', lv, scene: 'globe', title: 'Filer sur un parallèle',
    text: `<p>Point A : <b>${secs ? latDMS(lat0) + ' / ' + lonDMS(lon0) : latS(lat0) + ' / ' + lonS(lon0)}</b></p><p>J'effectue une navigation à la <b>route vraie ${Rv === 90 ? '090' : '270'}°</b>, ${dist.txt}.</p>`,
    ask: 'Coordonnées du point B ?' + (secs ? ' <small>(minutes décimales acceptées : 42" = 0,7\')</small>' : ''),
    hint: 'Route 090°/270° : seule la longitude change. ΔG (\') = distance (NM) ÷ cos(latitude).',
    fields, steps, traps,
    g: { A: [lat0, lon0], B: [lat0, lonB], path: 'par', D, dG, dir: Rv, cross },
  };
}

// ------------------------------------------------ 3. Deux points du même parallèle
export function entre2(lv = 1) {
  const S = chance(0.35) ? -1 : 1;
  const L = ri(15, 64) + ri(0, 59) / 60, lat = S * L, c = cosd(L);
  let lonA, lonB, kind = lv === 1 ? 'same' : lv === 2 ? pick(['gw', 'same', 'gw']) : pick(['am', 'am', 'gw']);
  const n = (a, b) => ri(Math.round(a * 60), Math.round(b * 60)) / 60;
  if (kind === 'same') { const sg = chance(0.5) ? 1 : -1; lonA = sg * n(1, 170); lonB = sg * n(1, 170); if (Math.abs(lonA - lonB) < 3) return entre2(lv); }
  else if (kind === 'gw') { const sg = chance(0.5) ? 1 : -1; lonA = sg * n(0.5, 25); lonB = -sg * n(0.5, 25); }
  else { const sg = chance(0.5) ? 1 : -1; lonA = sg * n(155, 179.5); lonB = -sg * n(155, 179.5); }
  let d = lonB - lonA; // degrés, vers l'est si > 0
  if (d > 180) d -= 360; if (d < -180) d += 360;
  const east = d > 0, dG = Math.abs(d) * 60, Dist = dG * c;
  const h = ri(1, 6), m = pick([0, 5, 10, 12, 15, 20, 24, 30, 36, 40, 45, 48, 50]);
  const t = h + m / 60, V = Dist / t, Vk = V * NM_KM;
  const kmh = lv === 3 || chance(0.4);
  const fields = [
    { id: 'dg', kind: 'num', label: 'Écart de longitude ΔG', u: "' (minutes)", ans: dG, tol: 0.6, tolL: 1.2, show: `${fr(dG, 1)}' (${dm(dG, 1, true)})` },
    { id: 'd', kind: 'num', label: 'Distance', u: 'NM', ans: Dist, tol: Math.max(1, Dist * 0.004), tolL: Math.max(2, Dist * 0.012), dec: 1 },
    { id: 'rv', kind: 'ang', label: 'Route vraie', ans: east ? 90 : 270, tol: 0, tolL: 0 },
  ];
  if (lv >= 2) fields.push(kmh
    ? { id: 'v', kind: 'num', label: 'Vitesse moyenne', u: 'km/h', ans: Vk, tol: Math.max(1, Vk * 0.005), tolL: Math.max(4, Vk * 0.02), dec: 0 }
    : { id: 'v', kind: 'num', label: 'Vitesse moyenne', u: 'kt', ans: V, tol: Math.max(1, V * 0.005), tolL: Math.max(3, V * 0.02), dec: 0 });
  const aA = Math.abs(lonA) * 60, aB = Math.abs(lonB) * 60;
  let dgHow;
  if (kind === 'same') dgHow = { t: 'Les deux longitudes sont du même côté de Greenwich : on fait la <b>différence</b>.', c: `ΔG = ${dm(Math.max(aA, aB), 1, true)} − ${dm(Math.min(aA, aB), 1, true)} = <b>${dm(dG, 1, true)}</b> = ${fr(dG, 1)}'` };
  else if (kind === 'gw') dgHow = { t: 'Les points sont de part et d\'autre de <b>Greenwich</b> : on <b>additionne</b> les deux longitudes.', c: `ΔG = ${dm(aA, 1, true)} + ${dm(aB, 1, true)} = <b>${dm(dG, 1, true)}</b> = ${fr(dG, 1)}'` };
  else dgHow = { t: 'Les points sont de part et d\'autre de l\'<b>antiméridien</b> (180°). Le plus court passe par 180° : on compte ce qu\'il manque à chacun pour atteindre 180°.', c: `${lonA >= 0 ? 'E' : 'W'} → 180° : 180° − ${dm(aA, 1, true)} = ${dm(180 * 60 - aA, 1, true)}<br>180° → ${lonB >= 0 ? 'E' : 'W'} : 180° − ${dm(aB, 1, true)} = ${dm(180 * 60 - aB, 1, true)}<br>ΔG = <b>${dm(dG, 1, true)}</b> = ${fr(dG, 1)}'` };
  const steps = [
    { h: 'Même latitude', t: 'A et B sont sur le même parallèle : on vole plein est ou plein ouest, la route reste 090° ou 270°.', sc: { ph: 'start' } },
    { h: 'L\'écart de longitude', t: dgHow.t, c: dgHow.c, sc: { ph: 'arc' } },
    { h: 'La distance', t: 'Sur un parallèle : distance (NM) = ΔG (en minutes) × cos(latitude). On <b>multiplie</b> : la distance est plus petite que l\'écart en minutes.', c: `${cosTxt(L)}<br>D = ${fr(dG, 1)} × ${fr(c, 3)} = <b>${fr(Dist, 1)} NM</b>`, sc: { ph: 'move' } },
    { h: 'La route', t: `Pour aller de A à B par le plus court, on part vers <b>${east ? "l'est" : "l'ouest"}</b>.`, c: `Route vraie = <b>${east ? '090' : '270'}°</b>`, sc: { ph: 'move' } },
  ];
  if (lv >= 2) steps.push({ h: 'La vitesse', t: 'Vitesse = distance ÷ temps, avec le temps en heures décimales.', c: `t = ${H(h, m)} = ${frs(t, 3)} h<br>V = ${fr(Dist, 1)} ÷ ${frs(t, 3)} = ${fr(V, 1)} kt${kmh ? `<br>× 1,852 = <b>${fr(Vk, 0)} km/h</b>` : ''}`, sc: { ph: 'end' } });
  const traps = [
    { f: (u) => near(u.dg, 360 * 60 - dG, 3) || near(u.d, (360 * 60 - dG) * c, 5), m: 'Tu es passé par le <b>long</b> chemin. Le plus court ne dépasse jamais 180° d\'écart de longitude.' },
    { f: (u) => kind !== 'same' && (near(u.dg, Math.abs(aA - aB), 2)), m: 'Les points sont de part et d\'autre de la ligne : on <b>additionne</b> les morceaux de chaque côté.' },
    { f: (u) => kind === 'same' && near(u.dg, aA + aB, 2), m: 'Même côté de Greenwich : on fait la <b>différence</b>, pas la somme.' },
    { f: (u) => near(u.d, dG, Math.max(3, dG * 0.01)), m: 'Tu as oublié le <b>cos</b> : distance = ΔG (\') × cos(latitude).' },
    { f: (u) => near(u.d, dG / c, Math.max(3, dG / c * 0.01)), m: 'Ici on cherche la distance à partir de ΔG : on <b>multiplie</b> par cos L (on ne divise que dans l\'autre sens).' },
    { f: (u) => nearAng(u.rv, east ? 270 : 90, 1), m: `La route : de A vers B le plus court est vers ${east ? "l'est (090°)" : "l'ouest (270°)"}.` },
  ];
  if (lv >= 2) {
    traps.push({ f: (u) => kmh ? near(u.v, V, Math.max(3, V * 0.02)) : near(u.v, Vk, Math.max(5, Vk * 0.02)), m: kmh ? 'On demande des <b>km/h</b> : multiplie les kt par 1,852.' : 'On demande des <b>kt</b>, pas des km/h.' });
    if (m) traps.push({ f: (u) => near(u.v, (kmh ? Vk : V) * t / (h + m / 100), Math.max(3, (kmh ? Vk : V) * 0.015)), m: `Le temps : ${H(h, m)} = ${frs(t, 3)} h (minutes ÷ 60).` });
  }
  return {
    type: 'entre2', lv, scene: 'globe', title: 'Entre deux points du même parallèle',
    text: `<p>Point A : <b>${latS(lat)} / ${lonS(lonA)}</b><br>Point B : <b>${latS(lat)} / ${lonS(lonB)}</b></p>${lv >= 2 ? `<p>Il m'a fallu <b>${H(h, m)}</b> pour aller de A à B par le plus court, en suivant le parallèle${kmh ? ' (vitesse demandée en km/h, sans tenir compte du vent)' : ''}.</p>` : '<p>On va de A à B par le plus court, en suivant le parallèle.</p>'}`,
    ask: lv >= 2 ? 'Écart de longitude, distance, route vraie et vitesse ?' : 'Écart de longitude, distance et route vraie ?',
    hint: 'Distance = ΔG (\') × cos(latitude). Le plus court chemin fait moins de 180° d\'écart.',
    fields, steps, traps,
    g: { A: [lat, lonA], B: [lat, lonB], path: 'par', D: Dist, dG, dir: east ? 90 : 270, cross: kind === 'am' ? 'am' : kind === 'gw' ? 'gw' : 'none' },
  };
}

// ------------------------------------------------ 4. Grand cercle
const gcRoute = (west, kind, Lv) => {
  // kind : 'vn' vertex N, 'vs' vertex S, 'up' nœud montant (vers le nord), 'dn' nœud descendant
  if (kind === 'vn' || kind === 'vs') return west ? 270 : 90;
  if (west) return kind === 'up' ? 270 + Lv : 270 - Lv;
  return kind === 'up' ? 90 - Lv : 90 + Lv;
};
export function gc(lv = 1, force) {
  const v = force || (lv === 1 ? pick(['node', 'node', 'vertex']) : lv === 2 ? pick(['vertex', 'node', 'anti']) : pick(['table', 'table', 'vertex']));
  const west = chance(0.5), sd = west ? -1 : 1;
  const n = (a, b) => ri(Math.round(a * 60), Math.round(b * 60)) / 60;
  if (v === 'node') {
    // départ d'un nœud avec une route : 5 400 NM -> vertex
    const Lv = pick([20, 25, 30, 35, 40, 45, 50, 55, 60, 65]);
    const up = chance(0.5);
    const R = gcRoute(west, up ? 'up' : 'dn', Lv);
    const lon0 = (chance(0.5) ? 1 : -1) * n(10, 178);
    const lonV = nlon(lon0 + sd * 90), latV = up ? Lv : -Lv;
    const fields = [
      { id: 'lat', kind: 'lat', label: 'Latitude de B', ans: latV, tol: 0.5, tolL: 1, dec: 0 },
      { id: 'lon', kind: 'lon', label: 'Longitude de B', ans: lonV, tol: 0.5, tolL: 1, dec: 0 },
      { id: 'rb', kind: 'ang', label: 'Route vraie en B', ans: west ? 270 : 90, tol: 0, tolL: 0 },
    ];
    const steps = [
      { h: 'Où est A ?', t: 'A est sur l\'équateur : c\'est un <b>nœud</b> du grand cercle (l\'endroit où il coupe l\'équateur).', sc: { ph: 'start' } },
      { h: 'La distance en degrés', t: '1° d\'arc de grand cercle = 60 NM.', c: `5 400 NM ÷ 60 = <b>90°</b> = un quart de grand cercle`, sc: { ph: 'gc' } },
      { h: 'La latitude du vertex', t: `Au nœud, l\'angle entre la route et l\'équateur (090° ou 270°) est égal à la latitude du vertex. Route ${ang(R)} : ${west ? 'à ' + Math.abs(R - 270) + '° de l\'ouest (270°)' : 'à ' + Math.abs(90 - R) + '° de l\'est (090°)'}, et elle part vers le <b>${up ? 'nord' : 'sud'}</b>.`, c: `Lv = <b>${Lv}° ${up ? 'N' : 'S'}</b>`, sc: { ph: 'gc' } },
      { h: 'Nœud → vertex = 90°', t: 'Entre un nœud et un vertex, il y a toujours 90° de longitude. On a parcouru exactement 90° d\'arc : B est le <b>vertex</b>.', c: `${lonS(lon0, 0)} ${west ? '−' : '+'} 90° (vers ${west ? "l'ouest" : "l'est"}) → <b>${lonS(lonV, 0)}</b>`, sc: { ph: 'move' } },
      { h: 'La route au vertex', t: 'Au vertex on est au plus haut (ou au plus bas) : la route est parallèle à l\'équateur.', c: `Rv = <b>${west ? '270' : '090'}°</b> · B : <b>${latS(latV, 0)} / ${lonS(lonV, 0)}</b>`, sc: { ph: 'end' } },
    ];
    const traps = [
      { f: (u) => nearLat(Math.abs(u.lat), 90 - Lv, 1) && Lv !== 45, m: 'La latitude du vertex = l\'angle entre la route et l\'<b>équateur</b> (090°/270°), pas avec le méridien.' },
      { f: (u) => nearLon(u.lon, nlon(lon0 - sd * 90), 1), m: `Mauvais sens : la route ${ang(R)} part vers ${west ? "l'ouest" : "l'est"}.` },
      { f: (u) => u.lon != null && Math.abs(lon0 + sd * 90) > 180 && nearLon(Math.abs(u.lon), Math.abs(lon0 + sd * 90) - 180, 1), m: 'Après 180°, nouvelle longitude = 360° − total, et on change E ↔ W.' },
      { f: (u) => nearAng(u.rb, R, 1), m: 'La route change le long d\'un grand cercle : au vertex elle vaut 090° ou 270°.' },
    ];
    return {
      type: 'gc', lv, scene: 'globe', title: 'Grand cercle : nœuds et vertex',
      text: `<p>Point A : <b>${latS(0, 0).replace('N ', '')} / ${lonS(lon0, 0)}</b> (sur l'équateur)</p><p>Je me déplace de <b>5 400 NM</b> sur un grand cercle, à la <b>route vraie initiale ${ang(R)}</b>.</p>`,
      ask: 'Coordonnées du point B et route vraie en B ?',
      hint: '5 400 NM = 90° d\'arc. Nœud → vertex = 90° de longitude. Lv = angle entre la route et l\'équateur.',
      fields, steps, traps,
      g: { gc: { lat: latV, lon: lonV }, A: [0, lon0], B: [latV, lonV], start: 'node', west, frac: 0.25, path: 'gc' },
    };
  }
  if (v === 'anti') {
    const Lv = n(15, 70), lon0 = (chance(0.5) ? 1 : -1) * n(5, 175), S = chance(0.5) ? 1 : -1;
    const latB = -S * Lv, lonB = nlon(lon0 + 180);
    const fields = [
      { id: 'lat', kind: 'lat', label: 'Latitude de B', ans: latB, tol: 0.5, tolL: 1 },
      { id: 'lon', kind: 'lon', label: 'Longitude de B', ans: lonB, tol: 0.5, tolL: 1 },
      { id: 'rb', kind: 'ang', label: 'Route vraie en B', ans: west ? 270 : 90, tol: 0, tolL: 0 },
    ];
    const steps = [
      { h: 'Où est A ?', t: `Route ${west ? '270' : '090'}° sur un grand cercle : on est tangent au parallèle, donc A est un <b>vertex</b>.`, sc: { ph: 'start' } },
      { h: '10 800 NM', t: '10 800 NM ÷ 60 = 180° d\'arc = un <b>demi grand cercle</b>. On arrive à l\'<b>antipode</b> : le point diamétralement opposé.', c: 'Vertex → nœud (90°) → vertex opposé (90°)', sc: { ph: 'move' } },
      { h: 'Coordonnées de l\'antipode', t: 'Même latitude dans l\'autre hémisphère, longitude ± 180°.', c: `${latS(S * Lv)} → <b>${latS(latB)}</b><br>${lonS(lon0)} : ${lon0 >= 0 ? `${dm(Math.abs(lon0) * 60, 1, true)} − 180° → ` : `180° − ${dm(Math.abs(lon0) * 60, 1, true)} = `}<b>${lonS(lonB)}</b>`, sc: { ph: 'end' } },
      { h: 'La route en B', t: 'B est l\'autre vertex : la route y vaut encore 090° ou 270°, dans le même sens de parcours.', c: `Rv = <b>${west ? '270' : '090'}°</b>`, sc: { ph: 'end' } },
    ];
    const traps = [
      { f: (u) => nearLat(u.lat, S * Lv, 1), m: 'Le vertex opposé est dans l\'<b>autre hémisphère</b> : même latitude, lettre inversée.' },
      { f: (u) => nearLon(u.lon, -lon0, 1), m: 'Antipode : longitude ± <b>180°</b> (pas le symétrique par rapport à Greenwich).' },
    ];
    return {
      type: 'gc', lv, scene: 'globe', title: 'Grand cercle : nœuds et vertex',
      text: `<p>Point A : <b>${latS(S * Lv)} / ${lonS(lon0)}</b></p><p>Je me déplace de <b>10 800 NM</b> sur un grand cercle, à la <b>route vraie initiale ${west ? '270' : '090'}°</b>.</p>`,
      ask: 'Coordonnées du point B et route vraie en B ?',
      hint: '10 800 NM = 180° d\'arc : c\'est l\'antipode.',
      fields, steps, traps,
      g: { gc: { lat: S * Lv, lon: lon0 }, A: [S * Lv, lon0], B: [latB, lonB], start: 'vertex', west, frac: 0.5, path: 'gc' },
    };
  }
  // vertex / table : départ au vertex
  const Lv = pick([30, 35, 40, 45, 50, 55, 60]) + (lv === 3 ? 0 : 0);
  const S = chance(0.5) ? 1 : -1; // vertex N (1) ou S (-1)
  const lonV = (chance(0.5) ? 1 : -1) * n(2, 178);
  const node1 = nlon(lonV + sd * 90), vert2 = nlon(lonV + 180), node2 = nlon(lonV + sd * 270);
  // depuis un vertex N on descend : nœud 1 = descendant ; depuis vertex S on monte
  const k1 = S > 0 ? 'dn' : 'up', k2 = S > 0 ? 'up' : 'dn';
  const R1 = gcRoute(west, k1, Lv), R2 = gcRoute(west, k2, Lv);
  const fields = v === 'vertex' ? [
    { id: 'n1', kind: 'lon', label: 'Longitude du nœud 1', ans: node1, tol: 0.5, tolL: 1 },
    { id: 'r1', kind: 'ang', label: 'Route vraie au nœud 1', ans: R1, tol: 0, tolL: 1 },
    { id: 'd', kind: 'num', label: 'Distance A → nœud 1', u: 'NM', ans: 5400, tol: 0, tolL: 0, dec: 0 },
  ] : [
    { id: 'n1', kind: 'lon', label: 'Longitude du nœud 1', ans: node1, tol: 0.5, tolL: 1 },
    { id: 'v2a', kind: 'lat', label: 'Latitude du vertex opposé', ans: -S * Lv, tol: 0.5, tolL: 1, dec: 0 },
    { id: 'v2o', kind: 'lon', label: 'Longitude du vertex opposé', ans: vert2, tol: 0.5, tolL: 1 },
    { id: 'n2', kind: 'lon', label: 'Longitude du nœud 2', ans: node2, tol: 0.5, tolL: 1 },
    { id: 'r1', kind: 'ang', label: 'Route au nœud 1', ans: R1, tol: 0, tolL: 1 },
    { id: 'r2', kind: 'ang', label: 'Route au nœud 2', ans: R2, tol: 0, tolL: 1 },
    { id: 'd', kind: 'num', label: `Distance jusqu'au 1er passage au vertex ${S > 0 ? 'S' : 'N'}`, u: 'NM', ans: 10800, tol: 0, tolL: 0, dec: 0 },
  ];
  const where = S > 0 ? 'le plus au nord (le plus haut)' : 'le plus au sud (le plus bas)';
  const steps = [
    { h: 'Où est A ?', t: `A est le point ${where} du grand cercle : c'est le <b>vertex ${S > 0 ? 'N' : 'S'}</b>. Au vertex la route vaut ${west ? '270' : '090'}°.`, sc: { ph: 'start' } },
    { h: 'Les 4 points particuliers', t: 'Les nœuds sont sur l\'équateur, à <b>90°</b> de longitude des vertex. Le vertex opposé est à <b>180°</b>, à la même latitude dans l\'autre hémisphère.', c: `Nœud 1 : ${lonS(lonV)} ${west ? '−' : '+'} 90° → <b>${lonS(node1)}</b><br>Vertex ${S > 0 ? 'S' : 'N'} : <b>${latS(-S * Lv, 0)} / ${lonS(vert2)}</b><br>Nœud 2 : <b>${lonS(node2)}</b>`, sc: { ph: 'gc' } },
    { h: 'La route aux nœuds', t: `Au nœud, la route coupe l'équateur avec un angle égal à la latitude du vertex (${Lv}°). Au nœud 1 on ${S > 0 ? 'descend vers le sud' : 'monte vers le nord'}, au nœud 2 on ${S > 0 ? 'remonte' : 'redescend'}.`, c: `Nœud 1 : ${west ? '270' : '090'}° ${(R1 > (west ? 270 : 90)) ? '+' : '−'} ${Lv}° = <b>${ang(R1)}</b><br>Nœud 2 : <b>${ang(R2)}</b>`, sc: { ph: 'move' } },
    { h: 'Les distances', t: '1° d\'arc = 60 NM. Vertex → nœud = 90° = 5 400 NM ; vertex → vertex = 180° = 10 800 NM.', c: v === 'vertex' ? 'A → nœud 1 = <b>5 400 NM</b>' : `A → vertex opposé = 180 × 60 = <b>10 800 NM</b>`, sc: { ph: 'end' } },
  ];
  const traps = [
    { f: (u) => nearLon(u.n1, nlon(lonV - sd * 90), 1), m: `Mauvais sens : on part vers ${west ? "l'ouest (on retire 90°)" : "l'est (on ajoute 90°)"}.` },
    { f: (u) => nearAng(u.r1, R2, 1) && R1 !== R2, m: `Au nœud 1 on ${S > 0 ? 'descend (on vient du vertex N)' : 'monte (on vient du vertex S)'} : la route est ${ang(R1)}.` },
    { f: (u) => u.n1 != null && Math.abs(lonV + sd * 90) > 180 && nearLon(Math.abs(u.n1), Math.abs(lonV + sd * 90) - 180, 1), m: 'Au-delà de 180° : nouvelle longitude = 360° − total, et on change E ↔ W.' },
    { f: (u) => near(u.d, 5400, 1) && v !== 'vertex', m: 'Vertex → vertex opposé = un <b>demi</b> grand cercle = 10 800 NM.' },
  ];
  return {
    type: 'gc', lv, scene: 'globe', title: 'Grand cercle : nœuds et vertex',
    text: `<p>Je suis sur un grand cercle, au point de latitude ${where} : <b>${latS(S * Lv, 0)} / ${lonS(lonV)}</b>.</p><p>Je me déplace vers <b>${west ? "l'ouest" : "l'est"}</b>.</p>`,
    ask: v === 'vertex' ? 'Le premier nœud : longitude, route, distance ?' : 'Les points particuliers, les routes aux nœuds et la distance ?',
    hint: 'Nœuds à ±90° de longitude du vertex ; vertex opposé à 180°. Route au nœud = 090°/270° ± latitude du vertex.',
    fields, steps, traps,
    g: { gc: { lat: S * Lv, lon: lonV }, A: [S * Lv, lonV], B: v === 'vertex' ? [0, node1] : [-S * Lv, vert2], start: 'vertex', west, frac: v === 'vertex' ? 0.25 : 0.5, path: 'gc', marks: true },
  };
}

// ------------------------------------------------ 5. Conversions express
export function conv(lv = 1) {
  const items = [];
  const pool = lv === 1 ? ['nmkm', 'kmnm', 'ftm', 'dms'] : lv === 2 ? ['nmkm', 'kmnm', 'fl', 'dms', 'ddec', 'tps', 'mgrs'] : ['fl', 'ddec', 'tps', 'mgrs', 'mft', 'dms'];
  const chosen = [];
  while (chosen.length < 3) { const k = pick(pool); if (!chosen.includes(k)) chosen.push(k); }
  const fields = [], steps = [], lines = [], traps = [];
  chosen.forEach((k, i) => {
    const id = 'q' + i;
    if (k === 'nmkm') { const x = ri(12, 480); lines.push(`${fr(x)} NM = ? km`); fields.push({ id, kind: 'num', label: `${fr(x)} NM en km`, u: 'km', ans: x * NM_KM, tol: Math.max(0.6, x * NM_KM * 0.004), tolL: x * NM_KM * 0.03, dec: 1 }); steps.push({ h: `${fr(x)} NM en km`, t: '1 NM = 1,852 km. De tête : × 2 − 10 %.', c: `${fr(x)} × 1,852 = <b>${fr(x * NM_KM, 1)} km</b> · de tête : ${fr(2 * x)} − ${fr(0.2 * x, 1)} ≈ ${fr(1.8 * x, 0)} km`, sc: { ph: 'conv', k } }); traps.push({ f: (u) => near(u[id], x / NM_KM, 1), m: 'NM → km : on <b>multiplie</b> par 1,852 (un mille est plus long qu\'un km).' }); }
    if (k === 'kmnm') { const x = ri(20, 900); lines.push(`${fr(x)} km = ? NM`); fields.push({ id, kind: 'num', label: `${fr(x)} km en NM`, u: 'NM', ans: x / NM_KM, tol: Math.max(0.6, x / NM_KM * 0.004), tolL: x / NM_KM * 0.03, dec: 1 }); steps.push({ h: `${fr(x)} km en NM`, t: 'On divise par 1,852. De tête : ÷ 2 + 10 %.', c: `${fr(x)} ÷ 1,852 = <b>${fr(x / NM_KM, 1)} NM</b> · de tête : ${fr(x / 2, 1)} + ${fr(x / 20, 1)} ≈ ${fr(x * 0.55, 0)} NM`, sc: { ph: 'conv', k } }); traps.push({ f: (u) => near(u[id], x * NM_KM, 2), m: 'km → NM : on <b>divise</b> par 1,852.' }); }
    if (k === 'ftm') { const x = ri(5, 120) * 100; lines.push(`${fr(x)} ft = ? m`); fields.push({ id, kind: 'num', label: `${fr(x)} ft en m`, u: 'm', ans: x * 0.3048, tol: Math.max(1, x * 0.3048 * 0.003), tolL: x * 0.3048 * 0.03, dec: 0 }); steps.push({ h: `${fr(x)} ft en m`, t: '1 ft = 0,3048 m. De tête : × 0,3.', c: `${fr(x)} × 0,3048 = <b>${fr(x * 0.3048, 0)} m</b>`, sc: { ph: 'conv', k } }); }
    if (k === 'mft') { const x = ri(3, 90) * 100; lines.push(`${fr(x)} m = ? ft`); fields.push({ id, kind: 'num', label: `${fr(x)} m en ft`, u: 'ft', ans: x / 0.3048, tol: Math.max(2, x / 0.3048 * 0.003), tolL: x / 0.3048 * 0.03, dec: 0 }); steps.push({ h: `${fr(x)} m en ft`, t: '1 m = 3,2808 ft. De tête : × 3 + 10 %.', c: `${fr(x)} × 3,2808 = <b>${fr(x / 0.3048, 0)} ft</b>`, sc: { ph: 'conv', k } }); }
    if (k === 'fl') { const x = ri(5, 39) * 10 + pick([0, 5]); lines.push(`FL ${x} = ? m`); fields.push({ id, kind: 'num', label: `FL ${x} en mètres`, u: 'm', ans: x * 100 * 0.3048, tol: 3, tolL: x * 30.48 * 0.02, dec: 0 }); steps.push({ h: `FL ${x} en mètres`, t: 'Un niveau de vol se lit en centaines de pieds.', c: `FL ${x} = ${fr(x * 100)} ft × 0,3048 = <b>${fr(x * 30.48, 0)} m</b>`, sc: { ph: 'conv', k } }); traps.push({ f: (u) => near(u[id], x * 0.3048, 1) || near(u[id], x * 10 * 0.3048, 2), m: 'FL = centaines de pieds : FL 135 = 13 500 ft.' }); }
    if (k === 'dms') { const d = ri(1, 89), m = ri(0, 59), s = ri(1, 59); lines.push(`${d}°${String(m).padStart(2, '0')}'${String(s).padStart(2, '0')}" en minutes décimales`); fields.push({ id, kind: 'num', label: `${d}°${m}'${s}" : les minutes décimales`, u: "'", ans: m + s / 60, tol: 0.011, tolL: 0.02, dec: 2, show: `${d}°${fr(m + s / 60, 2)}'` }); steps.push({ h: 'Secondes → minutes', t: 'On divise les secondes par 60 (60" = 1\').', c: `${s}" ÷ 60 = ${fr(s / 60, 2)}' → <b>${d}°${fr(m + s / 60, 2)}'</b>`, sc: { ph: 'conv', k } }); traps.push({ f: (u) => near(u[id], m + s / 100, 0.006), m: 'Les secondes ne sont pas des centièmes de minute : on <b>divise par 60</b>.' }); }
    if (k === 'ddec') { const d = ri(1, 60), m = ri(1, 59), W = chance(0.5); lines.push(`${W ? 'W' : 'E'} ${String(d).padStart(3, '0')}°${String(m).padStart(2, '0')}' en degrés décimaux (avec le signe)`); const val = (W ? -1 : 1) * (d + m / 60); fields.push({ id, kind: 'signed', opts: ['− (W/S)', '+ (E/N)'], u2: '°', label: `${W ? 'W' : 'E'} ${d}°${m}' en degrés décimaux`, ans: val, tol: 0.0006, tolL: 0.002, dec: 4, show: fr(val, 4) }); steps.push({ h: 'Degrés décimaux', t: 'Minutes ÷ 60. Ouest (et Sud) = signe moins.', c: `${m} ÷ 60 = ${fr(m / 60, 4)} → <b>${fr(val, 4)}</b>`, sc: { ph: 'conv', k } }); traps.push({ f: (u) => near(Math.abs(u[id] ?? 0), d + m / 100, 0.002), m: `${d}°${m}' ≠ ${d},${m} : les minutes se divisent par 60.` }); traps.push({ f: (u) => W && near(u[id], -val, 0.002), m: 'Longitude Ouest : le signe est <b>moins</b>.' }); }
    if (k === 'tps') { const D = ri(60, 420), V = ri(12, 48) * 10; lines.push(`${D} NM à ${V} kt : durée en minutes`); fields.push({ id, kind: 'num', label: `${D} NM à ${V} kt (minutes)`, u: 'min', ans: D * 60 / V, tol: 0.3, tolL: 1, dec: 1, show: `${fr(D * 60 / V, 1)} min (${dur(D * 60 / V)})` }); steps.push({ h: 'La durée', t: 'Temps (min) = distance × 60 ÷ vitesse.', c: `${D} × 60 ÷ ${V} = <b>${fr(D * 60 / V, 1)} min</b>`, sc: { ph: 'conv', k } }); traps.push({ f: (u) => near(u[id], D / V * 100, 1), m: 'Des heures décimales ne sont pas des minutes : × 60.' }); }
    if (k === 'mgrs') { const dg = pick([4, 6, 8, 10]); const p = { 4: 1000, 6: 100, 8: 10, 10: 1 }[dg]; lines.push(`Coordonnée MGRS à ${dg} chiffres : précision en mètres`); fields.push({ id, kind: 'num', label: `MGRS ${dg} chiffres : précision`, u: 'm', ans: p, tol: 0, tolL: 0, dec: 0 }); steps.push({ h: `MGRS à ${dg} chiffres`, t: '4 chiffres = 1 km · 6 = 100 m · 8 = 10 m · 10 = 1 m.', c: `<b>${fr(p)} m</b>`, sc: { ph: 'conv', k } }); }
  });
  return {
    type: 'conv', lv, scene: 'conv', title: 'Conversions express',
    text: `<ol>${lines.map((l) => `<li>${l}</li>`).join('')}</ol>`,
    ask: 'Tes réponses :',
    hint: '1 NM = 1,852 km · 1 ft = 0,3048 m · 60" = 1\' · 60\' = 1°.',
    fields, steps, traps, g: { list: chosen },
  };
}
function dur(min) { const m = Math.round(min); const h = Math.floor(m / 60); return h ? `${h} h ${String(m % 60).padStart(2, '0')}` : `${m} min`; }
