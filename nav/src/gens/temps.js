// Chapitre III : le temps (correction de longitude, LMT / Z / heure légale, nuit aéronautique, fuseaux)
import { ri, pick, chance, fr, hm, dm, lonS, latS } from '../util.js';
import { near } from '../ex.js';

const corrMin = (lonDeg) => Math.abs(lonDeg) * 4; // minutes de temps
const ms = (min) => { const m = Math.floor(min + 1e-9), s = Math.round((min - m) * 60); return s === 60 ? `${m + 1} min 00 s` : `${m} min ${String(s).padStart(2, '0')} s`; };
const MONTHS = ['janvier', 'février', 'mars', 'avril', 'mai', 'juin', 'juillet', 'août', 'septembre', 'octobre', 'novembre', 'décembre'];
const PLACES = [
  ['Salon-de-Provence', 43.6, 5.1], ['Cognac', 45.66, -0.32], ['Lann-Bihoué', 47.77, -3.43], ['Saint-Dizier', 48.64, 4.9],
  ['Mont-de-Marsan', 43.91, -0.5], ['Istres', 43.52, 4.92], ['Avord', 47.05, 2.63], ['Nancy-Ochey', 48.58, 5.95],
  ['Évreux', 49.03, 1.22], ['Orange', 44.14, 4.87], ['Rochefort', 45.89, -0.98], ['Tours', 47.43, 0.72], ['Brest', 48.45, -4.42],
];
const UTC = (o) => (o >= 0 ? `UTC+${o}` : `UTC−${-o}`);

export function temps(lv = 1) {
  const v = lv === 1 ? pick(['corr', 'corr', 'lmt']) : lv === 2 ? pick(['cs', 'lmt', 'zones']) : pick(['cs', 'zones', 'zones']);
  if (v === 'corr') {
    const lon = (chance(0.5) ? 1 : -1) * (ri(0, 12) + ri(1, 59) / 60), c = corrMin(lon), E = lon > 0;
    return mk(lv, {
      text: `<p>Un terrain est à la longitude <b>${lonS(lon, 0)}</b>.</p>`,
      ask: 'Correction de longitude (en minutes de temps), et pour passer de l\'heure locale moyenne (LMT) à Z : on ajoute ou on retire ?',
      hint: '360° = 24 h, donc 1° = 4 min et 1\' = 4 s. À l\'Est le Soleil passe avant : la LMT est en avance sur Z.',
      fields: [
        { id: 'c', kind: 'num', label: 'Correction', u: 'min', ans: c, tol: 0.1, tolL: 0.3, dec: 2, show: `${fr(c, 2)} min = ${ms(c)}` },
        { id: 'op', kind: 'choice', label: 'LMT → Z', opts: ['on ajoute', 'on retire'], ans: E ? 1 : 0 },
      ],
      steps: [
        { h: 'Pourquoi 4 minutes ?', t: 'La Terre fait 360° en 24 h : 360 ÷ 24 = 15° par heure, donc <b>1° = 4 min</b> et <b>1\' = 4 s</b>.', sc: { ph: 'earth', lon } },
        { h: 'La correction', c: `${dm(Math.abs(lon) * 60, 0, true)} : ${Math.floor(Math.abs(lon))} × 4 min + ${Math.round((Math.abs(lon) % 1) * 60)} × 4 s = <b>${ms(c)}</b> (${fr(c, 2)} min)`, sc: { ph: 'earth', lon } },
        { h: 'Le sens', t: E ? 'À l\'<b>Est</b>, le Soleil passe <b>avant</b> Greenwich : la LMT est en avance sur Z. Pour aller vers Z, on <b>retire</b>.' : 'À l\'<b>Ouest</b>, le Soleil passe <b>après</b> Greenwich : la LMT est en retard sur Z. Pour aller vers Z, on <b>ajoute</b>.', c: `Z = LMT ${E ? '−' : '+'} ${ms(c)}`, sc: { ph: 'earth', lon, sun: 1 } },
      ],
      traps: [
        { f: (u) => near(u.c, Math.floor(Math.abs(lon)) * 4 + Math.round((Math.abs(lon) % 1) * 60) * 4 / 100, 0.05) && Math.abs(lon) % 1 > 0.05, m: 'Les secondes de temps ne sont pas des centièmes : 4 s × minutes d\'arc, puis ÷ 60 pour avoir des minutes.' },
        { f: (u) => near(u.c, Math.abs(lon), 0.1), m: '1° de longitude = <b>4 minutes</b> de temps (pas 1 minute).' },
        { f: (u) => u.op === (E ? 0 : 1), m: `Longitude ${E ? 'Est : LMT en avance, on retire' : 'Ouest : LMT en retard, on ajoute'} pour avoir Z.` },
      ],
      g: { kind: 'earth', lon },
    });
  }
  if (v === 'lmt') {
    const lon = (chance(0.5) ? 1 : -1) * (ri(1, 120) + ri(0, 59) / 60), Z = ri(0, 23) * 60 + ri(0, 59);
    const c = corrMin(lon), L = Z + (lon > 0 ? c : -c);
    return mk(lv, {
      text: `<p>Il est <b>${hm(Z)} Z</b>. Tu es à la longitude <b>${lonS(lon, 0)}</b>.</p>`,
      ask: 'Quelle est l\'heure locale moyenne (LMT) ?',
      hint: 'Correction = longitude × 4 min. Est : LMT = Z + correction. Ouest : LMT = Z − correction.',
      fields: [{ id: 't', kind: 'time', label: 'LMT', ans: ((Math.round(L) % 1440) + 1440) % 1440, tol: 1, tolL: 2 }],
      steps: [
        { h: 'La correction', t: '1° = 4 min, 1\' = 4 s.', c: `${dm(Math.abs(lon) * 60, 0, true)} → <b>${ms(c)}</b>`, sc: { ph: 'earth', lon } },
        { h: 'Le sens', t: lon > 0 ? 'À l\'Est on est en avance sur Greenwich : on <b>ajoute</b>.' : 'À l\'Ouest on est en retard : on <b>retire</b>.', c: `LMT = ${hm(Z)} ${lon > 0 ? '+' : '−'} ${ms(c)} = <b>${hm(((Math.round(L) % 1440) + 1440) % 1440)}</b>${L >= 1440 ? ' (le lendemain)' : L < 0 ? ' (la veille)' : ''}`, sc: { ph: 'earth', lon, sun: 1 } },
      ],
      traps: [{ f: (u) => near(u.t, ((Math.round(Z + (lon > 0 ? -c : c)) % 1440) + 1440) % 1440, 2), m: `Mauvais sens : à l'${lon > 0 ? 'Est, la LMT est en avance (on ajoute)' : 'Ouest, la LMT est en retard (on retire)'}.` }],
      g: { kind: 'earth', lon },
    });
  }
  if (v === 'cs') {
    const [name, lat, lon] = pick(PLACES);
    const summer = chance(0.5), mon = summer ? ri(4, 9) : pick([1, 2, 3, 10, 11, 12]);
    const off = summer ? 2 : 1, day = ri(1, 28);
    const csG = summer ? ri(19 * 60 + 5, 20 * 60 + 25) : ri(16 * 60 + 20, 18 * 60 + 10);
    const c = corrMin(lon), csZ = csG + (lon > 0 ? -c : c), csLoc = csZ + off * 60, night = csLoc + 30;
    const R = (x) => ((Math.round(x) % 1440) + 1440) % 1440;
    return mk(lv, {
      text: `<p>Terrain : <b>${name}</b> (${latS(lat, 0)} / ${lonS(lon, 0)}), le <b>${day} ${MONTHS[mon - 1]}</b>. France à l'heure ${summer ? 'd\'été (UTC+2)' : 'd\'hiver (UTC+1)'}.</p><p>Éphéméride à cette latitude : coucher du Soleil sur le méridien de Greenwich à <b>${hm(csG)} LMT</b>.</p><p>Nuit aéronautique : à partir du coucher + 30 min.</p>`,
      ask: 'Coucher du Soleil au terrain en Z et en heure locale, puis début de la nuit aéronautique en heure locale ?',
      hint: 'Le coucher a lieu à la même LMT sur toute la latitude. Puis LMT → Z (correction de longitude), Z → heure légale (+1 ou +2), et + 30 min.',
      fields: [
        { id: 'z', kind: 'time', label: 'Coucher (Z)', ans: R(csZ), tol: 1, tolL: 2 },
        { id: 'l', kind: 'time', label: 'Coucher (heure locale)', ans: R(csLoc), tol: 1, tolL: 2 },
        { id: 'n', kind: 'time', label: 'Début de nuit (heure locale)', ans: R(night), tol: 1, tolL: 2 },
      ],
      steps: [
        { h: 'Même LMT', t: 'À une latitude donnée, le Soleil se couche à la même heure <b>locale moyenne</b> partout : l\'éphéméride donne donc aussi l\'heure LMT au terrain.', c: `Coucher au terrain = <b>${hm(csG)} LMT</b>`, sc: { ph: 'time', step: 0 } },
        { h: 'LMT → Z', t: `Longitude ${lon > 0 ? 'Est : on retire' : 'Ouest : on ajoute'} la correction (1° = 4 min).`, c: `${dm(Math.abs(lon) * 60, 0, true)} → ${ms(c)}<br>${hm(csG)} ${lon > 0 ? '−' : '+'} ${ms(c)} = <b>${hm(R(csZ))} Z</b>`, sc: { ph: 'time', step: 1 } },
        { h: 'Z → heure locale', t: `Heure légale française : Z + ${off} h.`, c: `${hm(R(csZ))} + ${off} h = <b>${hm(R(csLoc))}</b> locale`, sc: { ph: 'time', step: 2 } },
        { h: 'La nuit aéronautique', t: 'Elle commence 30 min après le coucher du Soleil.', c: `${hm(R(csLoc))} + 30 min = <b>${hm(R(night))}</b> locale (${hm(R(csZ + 30))} Z)`, sc: { ph: 'time', step: 3 } },
      ],
      traps: [
        { f: (u) => near(u.z, R(csG + (lon > 0 ? c : -c)), 1.5), m: `Mauvais sens de correction : ${lon > 0 ? 'à l\'Est on retire' : 'à l\'Ouest on ajoute'} pour passer de LMT à Z.` },
        { f: (u) => near(u.l, R(csZ), 1.5) || near(u.l, R(csG), 1.5), m: `L'heure locale française = Z + ${off} h (heure ${summer ? 'd\'été' : 'd\'hiver'}).` },
        { f: (u) => near(u.n, R(csLoc), 1.5), m: 'N\'oublie pas les <b>+ 30 min</b> de la nuit aéronautique.' },
        { f: (u) => near(u.l, R(csZ + (summer ? 1 : 2) * 60), 1.5), m: `Heure ${summer ? 'd\'été : UTC+2' : 'd\'hiver : UTC+1'}.` },
      ],
      g: { kind: 'time', csG, csZ: R(csZ), csLoc: R(csLoc), night: R(night), off, lon },
    });
  }
  // zones : vol entre deux fuseaux
  const a = ri(-9, 10), b = ri(-9, 10); if (a === b) return temps(lv);
  const day = ri(3, 26), mon = ri(1, 12);
  const dep = ri(0, 23) * 60 + pick([0, 10, 15, 20, 30, 40, 45, 50]);
  const flt = ri(2, 13) * 60 + pick([0, 5, 15, 25, 30, 40, 55]);
  const depZ = dep - a * 60, arrZ = depZ + flt, arrB = arrZ + b * 60;
  const R = (x) => ((Math.round(x) % 1440) + 1440) % 1440, D = (x) => Math.floor(Math.round(x) / 1440);
  const dd = D(arrB); // jour d'arrivée en heure locale de B, par rapport au jour de départ
  const opts = ['la veille', 'le même jour', 'le lendemain', 'le surlendemain'];
  return mk(lv, {
    text: `<p>Décollage du terrain A le <b>${day} ${MONTHS[mon - 1]}</b> à <b>${hm(dep)}</b> heure locale de A (<b>${UTC(a)}</b>).</p><p>Durée du vol : <b>${Math.floor(flt / 60)} h ${String(flt % 60).padStart(2, '0')}</b>. Le terrain B est à <b>${UTC(b)}</b>.</p>`,
    ask: 'Décollage en Z, arrivée en Z, arrivée en heure locale de B, et quel jour ?',
    hint: 'Heure locale = Z + décalage. Donc Z = locale − décalage. Ajoute la durée en Z, puis repasse en local de B.',
    fields: [
      { id: 'dz', kind: 'time', label: 'Décollage (Z)', ans: R(depZ), tol: 0, tolL: 1 },
      { id: 'az', kind: 'time', label: 'Arrivée (Z)', ans: R(arrZ), tol: 0, tolL: 1 },
      { id: 'ab', kind: 'time', label: 'Arrivée (locale B)', ans: R(arrB), tol: 0, tolL: 1 },
      { id: 'j', kind: 'choice', label: 'Jour d\'arrivée (heure de B)', opts, ans: dd + 1 },
    ],
    steps: [
      { h: 'Locale → Z', t: `A est à ${UTC(a)} : l'heure locale est en ${a >= 0 ? 'avance' : 'retard'} de ${Math.abs(a)} h sur Z. Z = locale − décalage.`, c: `${hm(dep)} ${a >= 0 ? '−' : '+'} ${Math.abs(a)} h = <b>${hm(R(depZ))} Z</b>${D(depZ) < 0 ? ' (la veille)' : D(depZ) > 0 ? ' (le lendemain)' : ''}`, sc: { ph: 'zones', step: 0 } },
      { h: 'La durée, en Z', t: 'On fait toujours les additions de temps en Z : pas de piège de fuseau.', c: `${hm(R(depZ))} + ${Math.floor(flt / 60)} h ${String(flt % 60).padStart(2, '0')} = <b>${hm(R(arrZ))} Z</b>`, sc: { ph: 'zones', step: 1 } },
      { h: 'Z → locale de B', t: `B est à ${UTC(b)}.`, c: `${hm(R(arrZ))} ${b >= 0 ? '+' : '−'} ${Math.abs(b)} h = <b>${hm(R(arrB))}</b> locale B, <b>${opts[dd + 1]}</b>`, sc: { ph: 'zones', step: 2 } },
    ],
    traps: [
      { f: (u) => near(u.dz, R(dep + a * 60), 1), m: 'Z = locale <b>−</b> décalage (à UTC+2, il est 2 h de moins en Z).' },
      { f: (u) => near(u.ab, R(arrZ + a * 60), 1), m: 'À l\'arrivée, on utilise le décalage de <b>B</b>.' },
      { f: (u) => near(u.ab, R(dep + flt), 1), m: 'On ne peut pas ajouter la durée à l\'heure locale de A puis la garder : passe par Z.' },
    ],
    g: { kind: 'zones', a, b, dep, depZ, arrZ, arrB, flt },
  });
}

function mk(lv, o) { return { type: 'temps', lv, scene: 'time', title: 'Le temps et la longitude', ...o }; }
