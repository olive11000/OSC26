// Chapitre VI : les vitesses (cours CNE Pinaud, socle de connaissances)
// Vi → Vc (Ki donné) → Vp : +2 % par 1 000 ft, ±1 % par 5 °C d'écart ISA.
// ISA = 15 − 2 × FL/10 (−56,5 °C au-dessus de FL360). a ≈ 644 + 1,2 × T(°C) (cours : 38,94 √T(K)).
// Vent : X = Rv − Cv ; Vt = X ÷ Fb ; Vd = Vs − Vp ; force ≈ gros + ⅓ du petit ; vent de gauche → route − angle.
// Descente à 3° : D = ΔFL / 3 ; Vz = Vs × 5 ; général Vz = pente × Vs / 0,6 ; durée = Δh / Vz.
import { ri, pick, chance, fr, frs, ang, n360, R2D } from '../util.js';
import { near, nearAng } from '../ex.js';

const sgn = (x, d = 0) => (x > 0 ? '+' : x < 0 ? '−' : '±') + fr(Math.abs(x), d);
const pm = (x) => (x < 0 ? '−' : '+');
const SIN = { 0: 0, 10: 0.2, 20: 0.3, 30: 0.5, 40: 0.6, 45: 0.7, 50: 0.8, 60: 0.9, 70: 0.9, 80: 1, 90: 1 };
const angOf = (r) => (r <= 0.29 ? 15 : r <= 0.4 ? 20 : r <= 0.6 ? 25 : r <= 0.75 ? 35 : 45);
const fracTxt = (r) => (r <= 0.29 ? 'un quart' : r <= 0.4 ? 'un tiers' : r <= 0.6 ? 'la moitié' : r <= 0.75 ? 'deux tiers' : 'presque autant');
const mmss = (m) => { const t = Math.round(m * 60); return `${Math.floor(t / 60)} min ${String(t % 60).padStart(2, '0')} s`; };

// ------------------------------------------------ 1. Retrouver le vent (GPS → vent)
export function retrouver(lv = 1) {
  const Vp = pick(lv === 1 ? [120, 180, 240, 300] : [120, 150, 180, 240, 300]);
  const Fb = 60 / Vp, Xa = ri(2, lv === 1 ? 8 : 10), X = (chance(0.5) ? 1 : -1) * Xa;
  const Vt = Xa * Vp / 60;
  const Ve = pick(lv === 1 ? [-30, -25, -20, -15, -10] : [-40, -30, -25, -20, -15, -10, -10, 10, 15, 20, 25]);
  const Cv = ri(1, 72) * 5, Rv = n360(Cv + X), Vs = Vp + Ve;
  const th = Math.atan2(-Math.sign(X) * Vt, -Ve) * R2D; // + = vent venant de la droite
  const W = n360(Rv + th), Vw = Math.hypot(Vt, Ve);
  const from = X > 0 ? 'gauche' : 'droite', drift = X > 0 ? 'droite' : 'gauche';
  const big = Math.max(Vt, Math.abs(Ve)), sm = Math.min(Vt, Math.abs(Ve)), r = sm / big, a0 = angOf(r);
  const axis = Vt > Math.abs(Ve) ? 90 - a0 : a0; // angle depuis l'axe (avant ou arrière)
  const relM = Ve < 0 ? axis : 180 - axis; // angle depuis la route, de tête
  const Wm = n360(Rv + (th > 0 ? relM : -relM)), VwM = big + sm / 3;
  const fields = [
    { id: 'x', kind: 'signed', opts: ['gauche (−)', 'droite (+)'], u2: '°', label: 'Dérive X', ans: X, tol: 0, tolL: 0, dec: 0, show: `${sgn(X)}° (${drift})` },
  ];
  if (lv >= 2) fields.push({ id: 'fb', kind: 'num', label: 'Facteur de base Fb', ans: Fb, tol: 0.006, tolL: 0.02, dec: 2 });
  fields.push(
    { id: 'vt', kind: 'num', label: 'Vent traversier Vt', u: 'kt', ans: Vt, tol: 1, tolL: 2, dec: 0 },
    { id: 've', kind: 'signed', opts: ['face (−)', 'arrière (+)'], u2: 'kt', label: 'Vent effectif Vd', ans: Ve, tol: 0, tolL: 1, dec: 0, show: `${sgn(Ve)} kt (${Ve < 0 ? 'face' : 'arrière'})` },
    { id: 'w', kind: 'ang', label: 'Direction du vent (d\'où il vient)', ans: W, tol: 6, tolL: 11 },
    { id: 'vw', kind: 'num', label: 'Force du vent', u: 'kt', ans: Vw, tol: 2, tolL: 4, dec: 0 },
  );
  const steps = [
    { h: 'La dérive et son côté', t: `X = Rv − Cv. ${X > 0 ? 'Positif : la route part à <b>droite</b> du nez' : 'Négatif : la route part à <b>gauche</b> du nez'}. L'avion est poussé à ${drift}, donc le vent vient de <b>${from}</b> : toujours le côté opposé.`, c: `X = ${ang(Rv)} − ${ang(Cv)} = <b>${sgn(X)}°</b> → dérive ${drift}, vent de ${from}`, sc: { ph: 'wind', step: 2 } },
    { h: 'Le vent traversier', t: 'On connaît la dérive : on remonte la règle X = Fb × Vt, donc <b>Vt = X ÷ Fb</b>. Diviser par Fb, c\'est multiplier par Vp/60.', c: `Fb = 60 ÷ ${Vp} = ${fr(Fb, 2)} → Vt = ${Xa} ÷ ${fr(Fb, 2)} = ${Xa} × ${frs(Vp / 60, 1)} = <b>${fr(Vt, 0)} kt</b>`, sc: { ph: 'wind', step: 1 } },
    { h: 'Le vent effectif', t: `Vd = Vs − Vp. ${Ve < 0 ? 'Négatif : tu vas moins vite par rapport au sol, le vent est <b>de face</b>.' : 'Positif : tu vas plus vite par rapport au sol, le vent est <b>arrière</b>.'}`, c: `Vd = ${Vs} − ${Vp} = <b>${sgn(Ve)} kt</b>`, sc: { ph: 'wind', step: 1 } },
    { h: 'L\'angle, de tête', t: `Compare le petit morceau au gros : un quart → 15°, un tiers → 20°, la moitié → 25°, deux tiers → 35°, autant → 45°. Si le gros est le <b>travers</b>, prends 90 − l'angle.${Ve > 0 ? ' Vent <b>arrière</b> : l\'angle se compte depuis la queue, donc depuis la route c\'est 180 − cet angle.' : ''}`, c: `${fr(sm, 0)} / ${fr(big, 0)} ≈ ${fracTxt(r)} → ${a0}°${Vt > Math.abs(Ve) ? ` ; gros = travers → 90 − ${a0} = ${axis}°` : ' ; gros = face'}${Ve > 0 ? ` ; arrière → 180 − ${axis} = ${relM}°` : ''} → angle avec la route ≈ <b>${relM}°</b> (exact ${fr(Math.abs(th), 0)}°)`, sc: { ph: 'wind', step: 0 } },
    { h: 'La force', t: 'Raccourci : <b>gros morceau + un tiers du petit</b>. Vérification : la force est toujours un peu plus grande que le plus gros morceau.', c: `${fr(big, 0)} + ${fr(sm, 0)}/3 ≈ <b>${fr(VwM, 0)} kt</b> (exact √(${fr(Vt, 0)}² + ${fr(Math.abs(Ve), 0)}²) = ${fr(Vw, 1)} kt)`, sc: { ph: 'wind', step: 1 } },
    { h: 'La direction', t: `Le vent vient de <b>${from}</b> : ${from === 'gauche' ? 'à gauche les degrés diminuent, on <b>retire</b>' : 'à droite les degrés augmentent, on <b>ajoute</b>'}. Au-delà de 360, on retire 360 ; sous 0, on ajoute 360.`, c: `${ang(Rv)} ${from === 'gauche' ? '−' : '+'} ${relM} = <b>${ang(Wm)}</b> (exact ${ang(W)}) · vent du <b>${ang(W)} / ${fr(Vw, 0)} kt</b>`, sc: { ph: 'wind', step: 3 } },
  ];
  const traps = [
    { f: (u) => near(u.x, -X, 0), m: 'Dérive = <b>Rv − Cv</b> : route à droite du cap → dérive droite (+).' },
    { f: (u) => near(u.vt, Xa * Fb, 0.4), m: 'On remonte : <b>Vt = X ÷ Fb</b> (on divise, le traversier est plus grand que la dérive).' },
    { f: (u) => near(u.ve, -Ve, 1), m: 'Vd = <b>Vs − Vp</b> : négatif = vent de face.' },
    { f: (u) => Math.abs(th) > 8 && Math.abs(th) < 172 && nearAng(u.w, Rv - th, 8), m: `Le vent vient du côté <b>opposé</b> à la dérive : dérive ${drift} → vent de ${from} → route ${from === 'gauche' ? '−' : '+'} angle.` },
    { f: (u) => nearAng(u.w, W + 180, 12), m: 'La direction du vent, c\'est d\'où il <b>vient</b>, pas où il va.' },
    { f: (u) => near(u.vw, Vt + Math.abs(Ve), 2) && !near(u.vw, Vw, 4), m: 'On n\'additionne pas les morceaux : <b>gros + ⅓ du petit</b>, ou √(Vt² + Vd²).' },
  ];
  return {
    type: 'retrouver', lv, scene: 'wind', title: 'Retrouver le vent',
    text: `<p>Vitesse propre <b>Vp = ${Vp} kt</b>, cap vrai tenu <b>Cv = ${ang(Cv)}</b>.</p><p>Le GPS affiche une route vraie <b>Rv = ${ang(Rv)}</b> et une vitesse sol <b>Vs = ${Vs} kt</b>.</p>`,
    ask: 'Dérive, vent traversier, vent effectif, puis le vent (direction et force) ?',
    hint: 'X = Rv − Cv ; le vent vient du côté opposé. Vt = X ÷ Fb. Vd = Vs − Vp. Angle avec le rapport petit/gros. Force ≈ gros + ⅓ du petit. Vent de gauche → route − angle.',
    fields, steps, traps,
    g: { kind: 'wind', Rv, Vp, th, W, Vw, Fb, Vt, Ve, X, Cv, Vs, hideWind: true },
  };
}

// ------------------------------------------------ 2. De la Vi au Mach
export function vitesses(lv = 1) {
  const FL = ri(lv === 1 ? 5 : 8, lv === 3 ? 35 : 30) * 10, dI = ri(-3, 4) * 5, Vi = ri(15, 30) * 10;
  const cp = pick([-3, -2, -1, 1, 2, 3]), Wd = pick([-40, -30, -20, -10, 10, 20, 30, 40]);
  const Vc = Vi * (1 + cp / 100), Ti = 15 - 2 * FL / 10, T = Ti + dI, pA = FL / 5, pT = dI / 5;
  const Vp1 = Vc * (1 + pA / 100), Vp = Vp1 * (1 + pT / 100), a = 644 + 1.2 * T, aEx = 38.94 * Math.sqrt(T + 273.15);
  const M = Vp / a, Vs = Vp + Wd;
  const fields = [
    { id: 'vc', kind: 'num', label: 'Vc', u: 'kt', ans: Vc, tol: 1, tolL: 2.5, dec: 1 },
    { id: 'ti', kind: 'signed', opts: ['−', '+'], u2: '°C', label: 'T ISA au niveau', ans: Ti, tol: 0, tolL: 1, dec: 0, show: `${sgn(Ti)} °C` },
    { id: 'di', kind: 'signed', opts: ['ISA −', 'ISA +'], u2: '°C', label: 'Écart ISA', ans: dI, tol: 0, tolL: 1, dec: 0, show: `ISA ${sgn(dI)}` },
  ];
  if (lv >= 2) fields.push({ id: 'vp', kind: 'num', label: 'Vp', u: 'kt', ans: Vp, tol: Vp * 0.02, tolL: Vp * 0.04, dec: 0 });
  if (lv >= 3) fields.push(
    { id: 'a', kind: 'num', label: 'Vitesse du son a', u: 'kt', ans: a, tol: 3, tolL: 8, dec: 0 },
    { id: 'm', kind: 'num', label: 'Mach', ans: M, tol: 0.012, tolL: 0.025, dec: 2 },
    { id: 'vs', kind: 'num', label: 'Vitesse sol', u: 'kt', ans: Vs, tol: Vp * 0.02, tolL: Vp * 0.04, dec: 0 },
  );
  const steps = [
    { h: 'De Vi à Vc', t: '<b>Vc = Ki × Vi</b> : on corrige les erreurs d\'instrument et de position, données par l\'énoncé (Ki ou un pourcentage). Sans Ki, Vc = Vi.', c: `Vc = ${Vi} ${pm(cp)} ${Math.abs(cp)} % = ${Vi} ${pm(cp)} ${fr(Math.abs(Vi * cp / 100), 1)} = <b>${fr(Vc, 1)} kt</b>` },
    { h: 'La température standard', t: 'ISA : 15 °C au niveau de la mer, et on perd 2 °C tous les 1 000 ft.', c: `ISA = 15 − 2 × ${FL / 10} = <b>${sgn(Ti)} °C</b>` },
    { h: 'L\'écart ISA', t: 'Écart = T réelle − T ISA. Quand l\'ISA est négative, enlever un négatif revient à <b>ajouter</b>.', c: `${sgn(T)} − (${sgn(Ti)}) = <b>ISA ${sgn(dI)}</b>` },
  ];
  if (lv >= 2) steps.push(
    { h: 'Vp : la correction d\'altitude', t: 'Règle du cours : <b>+2 % par 1 000 ft</b>, donc FL/10 × 2. Astuce : calcule 10 %, puis multiplie.', c: `FL${FL} → ${FL / 10} × 2 = +${pA} % → ${fr(Vc, 0)} + ${fr(Vc * pA / 100, 0)} = <b>${fr(Vp1, 0)} kt</b>` },
    { h: 'Vp : la correction de température', t: '<b>±1 % par 5 °C</b> d\'écart ISA. Plus chaud = air moins dense = Vp plus grande.', c: dI ? `ISA ${sgn(dI)} → ${sgn(pT)} % → ${fr(Vp1, 0)} ${pm(pT)} ${fr(Math.abs(Vp1 * pT / 100), 0)} = <b>${fr(Vp, 0)} kt</b>` : 'ISA 0 : pas de correction.' },
  );
  if (lv >= 3) steps.push(
    { h: 'La vitesse du son', t: 'Cours : a = 38,94 × √T(K). De tête : <b>a ≈ 644 + 1,2 × T(°C)</b> (644 kt à 0 °C, 1,2 kt par degré).', c: `a = 644 ${pm(T)} ${fr(Math.abs(1.2 * T), 0)} = <b>${fr(a, 0)} kt</b> (formule du cours : ${fr(aEx, 0)} kt)` },
    { h: 'Le Mach et la vitesse sol', t: 'M = Vp ÷ a (plus petit que 1 ici). Vs = Vp + vent effectif.', c: `M = ${fr(Vp, 0)} ÷ ${fr(a, 0)} = <b>${fr(M, 2)}</b> · Vs = ${fr(Vp, 0)} ${pm(Wd)} ${Math.abs(Wd)} = <b>${fr(Vs, 0)} kt</b>` },
  );
  const traps = [
    { f: (u) => dI !== 0 && near(u.di, -dI, 0), m: 'Écart = T réelle <b>−</b> T ISA. Plus chaud que le standard = ISA +.' },
    { f: (u) => Ti < 0 && near(u.di, T + Ti, 0), m: 'L\'ISA est négative : T − (ISA négative) = T <b>+</b> |ISA|.' },
    { f: (u) => near(u.ti, -Ti, 0) && Ti !== 0, m: 'ISA = 15 <b>−</b> 2 × FL/10 : en altitude il fait plus froid.' },
    { f: (u) => dI !== 0 && near(u.vp, Vp1, Vp * 0.008), m: 'Tu as oublié la correction de <b>température</b> (1 % par 5 °C).' },
    { f: (u) => near(u.vp, Vc * (1 + FL * 100 / 60000) * (1 + pT / 100), Vp * 0.008) && !near(u.vp, Vp, Vp * 0.02), m: 'Règle du cours : <b>+2 % par 1 000 ft</b>.' },
    { f: (u) => near(u.vp, Vc * (1 + pA / 100) * (1 - pT / 100), Vp * 0.006) && dI !== 0, m: 'Plus chaud = Vp plus <b>grande</b> : ISA + → on ajoute.' },
    { f: (u) => u.m > 1, m: 'M = Vp <b>÷</b> a : ici le résultat est plus petit que 1.' },
  ];
  return {
    type: 'vitesses', lv, scene: 'idle', title: 'De la Vi au Mach',
    text: `<p>Niveau <b>FL${FL}</b>, vitesse indiquée <b>Vi = ${Vi} kt</b>, erreur Vi → Vc : <b>${cp > 0 ? '+' : ''}${cp} %</b>.</p><p>Température extérieure : <b>${sgn(T)} °C</b>.${lv >= 3 ? ` Vent effectif : <b>${Math.abs(Wd)} kt ${Wd < 0 ? 'de face' : 'arrière'}</b>.` : ''}</p>`,
    ask: lv === 1 ? 'Vc, température ISA au niveau, écart ISA ?' : lv === 2 ? 'Vc, ISA, écart ISA, puis la Vp ?' : 'Vc, ISA, écart, Vp, vitesse du son, Mach et vitesse sol ?',
    hint: 'ISA = 15 − 2 × FL/10. Écart = T − ISA. Vp = Vc + 2 % par 1 000 ft, puis ± 1 % par 5 °C. a ≈ 644 + 1,2 T. M = Vp ÷ a.',
    fields, steps, traps, g: {},
  };
}

// ------------------------------------------------ 3. Du Mach à la Vp
export function mach(lv = 1) {
  const FL = ri(lv === 1 ? 25 : 20, lv === 3 ? 41 : 35) * 10, dI = ri(-3, 3) * 5;
  const M = pick([0.6, 0.65, 0.7, 0.72, 0.75, 0.78, 0.8, 0.82, 0.85, 0.9]), Wd = pick([-60, -40, -30, -20, 20, 30, 40, 60]);
  const trop = FL > 360, Ti = trop ? -56.5 : 15 - 2 * FL / 10, T = Ti + dI;
  const a = 644 + 1.2 * T, aEx = 38.94 * Math.sqrt(T + 273.15), Vp = M * a, Vs = Vp + Wd;
  const fields = [
    { id: 'ti', kind: 'signed', opts: ['−', '+'], u2: '°C', label: 'T ISA au niveau', ans: Ti, tol: 0.5, tolL: 1.5, dec: 1, show: `${sgn(Ti, trop ? 1 : 0)} °C` },
    { id: 't', kind: 'signed', opts: ['−', '+'], u2: '°C', label: 'Température réelle', ans: T, tol: 0.5, tolL: 1.5, dec: 1, show: `${sgn(T, trop ? 1 : 0)} °C` },
    { id: 'a', kind: 'num', label: 'Vitesse du son a', u: 'kt', ans: a, tol: 3, tolL: 8, dec: 0 },
    { id: 'vp', kind: 'num', label: 'Vp', u: 'kt', ans: Vp, tol: 4, tolL: 9, dec: 0 },
  ];
  if (lv >= 2) fields.push({ id: 'vs', kind: 'num', label: 'Vitesse sol', u: 'kt', ans: Vs, tol: 4, tolL: 9, dec: 0 });
  const steps = [
    { h: 'La température standard', t: trop ? 'Au-dessus de FL360 (la tropopause), la température ISA ne baisse plus : <b>−56,5 °C</b>.' : 'ISA = 15 − 2 × FL/10.', c: trop ? `FL${FL} > FL360 → ISA = <b>−56,5 °C</b>` : `ISA = 15 − 2 × ${FL / 10} = <b>${sgn(Ti)} °C</b>` },
    { h: 'La température réelle', t: 'T = ISA + écart.', c: `T = ${sgn(Ti, trop ? 1 : 0)} ${pm(dI)} ${Math.abs(dI)} = <b>${sgn(T, trop ? 1 : 0)} °C</b>` },
    { h: 'La vitesse du son', t: 'De tête : <b>a ≈ 644 + 1,2 × T(°C)</b>. Cours : 38,94 × √T(K) ; pour la racine, encadre avec les carrés.', c: `a = 644 − ${fr(Math.abs(1.2 * T), 0)} = <b>${fr(a, 0)} kt</b> (cours : 38,94 × √${fr(T + 273, 0)} = ${fr(aEx, 0)} kt)` },
    { h: 'La vitesse propre', t: 'Vp = M × a. × 0,9 = enlever 10 % ; × 0,75 = enlever un quart.', c: `Vp = ${frs(M, 2)} × ${fr(a, 0)} = <b>${fr(Vp, 0)} kt</b>` },
  ];
  if (lv >= 2) steps.push({ h: 'La vitesse sol', t: 'Vs = Vp + vent effectif (face −, arrière +).', c: `Vs = ${fr(Vp, 0)} ${pm(Wd)} ${Math.abs(Wd)} = <b>${fr(Vs, 0)} kt</b>` });
  const traps = [
    { f: (u) => trop && near(u.ti, 15 - 2 * FL / 10, 1), m: 'Au-dessus de FL360, l\'ISA reste à <b>−56,5 °C</b>.' },
    { f: (u) => near(u.a, 644 + 1.2 * Ti, 3) && dI !== 0, m: 'La vitesse du son se calcule avec la température <b>réelle</b>, pas l\'ISA.' },
    { f: (u) => near(u.a, 644 + 1.2 * (T + 273), 20), m: 'Dans « 644 + 1,2 × T », T est en <b>°C</b>. Les kelvins, c\'est pour 38,94 × √T.' },
    { f: (u) => near(u.vp, a / M, 10), m: 'Vp = M <b>×</b> a.' },
  ];
  return {
    type: 'mach', lv, scene: 'idle', title: 'Du Mach à la Vp',
    text: `<p>Niveau <b>FL${FL}</b>, température <b>ISA ${sgn(dI)}</b>, Mach <b>${frs(M, 2)}</b>.${lv >= 2 ? ` Vent effectif : <b>${Math.abs(Wd)} kt ${Wd < 0 ? 'de face' : 'arrière'}</b>.` : ''}</p>`,
    ask: lv >= 2 ? 'ISA, température réelle, vitesse du son, Vp et vitesse sol ?' : 'ISA, température réelle, vitesse du son et Vp ?',
    hint: 'ISA = 15 − 2 × FL/10 (−56,5 au-dessus de FL360). T = ISA + écart. a ≈ 644 + 1,2 T. Vp = M × a.',
    fields, steps, traps, g: {},
  };
}

// ------------------------------------------------ 4. Descente
export function descente(lv = 1) {
  const F1 = ri(18, 40) * 10; let F2 = ri(3, 12) * 10; if (F1 - F2 < 90) F2 = F1 - ri(9, 15) * 10;
  const dF = F1 - F2, Vp = ri(20, 45) * 10, Wd = pick(lv === 1 ? [-40, -30, -20, -10] : [-40, -30, -20, -10, 0, 10, 20, 30]);
  const Vs = Vp + Wd, p = lv === 3 ? pick([2, 2.5, 3.5, 4, 5]) : 3;
  const D = dF * 100 / (p * 100), Vz = p * Vs / 0.6, t = dF * 100 / Vz;
  const fr_ = pick([[1, 2], [1, 3], [2, 3], [1, 4], [3, 4]]), f = fr_[0] / fr_[1], FLx = F1 - dF * f;
  const is3 = p === 3;
  const fields = [
    { id: 'vs', kind: 'num', label: 'Vitesse sol', u: 'kt', ans: Vs, tol: 0, tolL: 2, dec: 0 },
    { id: 'd', kind: 'num', label: 'Distance du TOD', u: 'NM', ans: D, tol: 1.5, tolL: 4, dec: 1 },
    { id: 'vz', kind: 'num', label: 'Vz', u: 'ft/min', ans: Vz, tol: Vz * 0.03, tolL: Vz * 0.07, dec: 0 },
  ];
  if (lv >= 2) fields.push({ id: 't', kind: 'num', label: 'Durée de la descente', u: 'min', ans: t, tol: 0.4, tolL: 1, dec: 1, show: `${fr(t, 1)} min (${mmss(t)})` });
  if (lv === 2) fields.push({ id: 'flx', kind: 'num', label: `Niveau après ${fr_[0]}/${fr_[1]} de la descente`, u: 'FL', ans: FLx, tol: 3, tolL: 8, dec: 0, show: `FL${fr(FLx, 0)}` });
  const steps = [
    { h: 'Toujours la vitesse sol', t: 'La pente se mesure par rapport au <b>sol</b> : on travaille avec la Vs, jamais avec la Vp.', c: `Vs = ${Vp} ${pm(Wd)} ${Math.abs(Wd)} = <b>${Vs} kt</b>`, sc: { ph: 'prof', step: 0 } },
    { h: 'Le point de début de descente', t: is3 ? 'À 3°, on descend d\'environ 300 ft par NM, soit 3 niveaux par NM : <b>D = ΔFL ÷ 3</b>.' : `1° ≈ 100 ft par NM, donc à ${frs(p, 1)}° on descend ${fr(p * 100, 0)} ft par NM : <b>D = Δh ÷ (pente × 100)</b>.`, c: is3 ? `ΔFL = ${F1} − ${F2} = ${dF} → D = ${dF} ÷ 3 = <b>${fr(D, 1)} NM</b>` : `Δh = ${fr(dF * 100)} ft → D = ${fr(dF * 100)} ÷ ${fr(p * 100)} = <b>${fr(D, 1)} NM</b>`, sc: { ph: 'prof', step: 1 } },
    { h: 'La vitesse verticale', t: is3 ? 'À 3° : <b>Vz = Vs × 5</b> (Vs/60 NM par minute × 300 ft par NM).' : 'Formule générale : <b>Vz = pente × Vs ÷ 0,6</b>.', c: is3 ? `Vz = ${Vs} × 5 = <b>${fr(Vz)} ft/min</b>` : `Vz = ${frs(p, 1)} × ${Vs} ÷ 0,6 = <b>${fr(Vz)} ft/min</b>`, sc: { ph: 'prof', step: 2 } },
  ];
  if (lv >= 2) steps.push({ h: 'La durée', t: 'Durée = hauteur à perdre ÷ Vz. Vérifie avec la distance : D ÷ (Vs/60).', c: `t = ${fr(dF * 100)} ÷ ${fr(Vz)} = <b>${fr(t, 1)} min</b> (${mmss(t)}) · vérif : ${fr(D, 0)} ÷ ${frs(Vs / 60, 1)} ≈ ${fr(D / (Vs / 60), 1)} min`, sc: { ph: 'prof', step: 3 } });
  if (lv === 2) steps.push({ h: 'Le niveau en cours de descente', t: 'On prend la fraction de la <b>hauteur à perdre</b> (ΔFL), jamais du niveau de départ.', c: `${fr_[0]}/${fr_[1]} × ${dF} = ${fr(dF * f, 0)} → ${F1} − ${fr(dF * f, 0)} = <b>FL${fr(FLx, 0)}</b>`, sc: { ph: 'prof', step: 4 } });
  const traps = [
    { f: (u) => Wd !== 0 && near(u.vz, Vp * p / 0.6, Vz * 0.02) && !near(u.vz, Vz, Vz * 0.02), m: 'Vz avec la vitesse <b>sol</b>, pas la Vp.' },
    { f: (u) => near(u.d, F1 / 3, 2) && !near(u.d, D, 2), m: 'ΔFL = niveau de départ <b>−</b> niveau d\'arrivée.' },
    { f: (u) => lv === 2 && near(u.flx, F1 * (1 - f), 4), m: 'La fraction se prend sur <b>ΔFL</b>, pas sur le FL de départ.' },
    { f: (u) => is3 && near(u.vz, Vs * 3, 30), m: 'À 3°, Vz = Vs × <b>5</b> (pas × 3).' },
    { f: (u) => near(u.vz, Vz / 100, 1) || near(u.vz, Vz / 1000, 0.3), m: 'La Vz s\'écrit en ft/min : par exemple 1 500, pas 1,5.' },
  ];
  return {
    type: 'descente', lv, scene: 'profile', title: 'La descente',
    text: `<p>Tu es au <b>FL${F1}</b> et tu dois rejoindre le <b>FL${F2}</b> avec une pente de <b>${frs(p, 1)}°</b>.</p><p>Vp = <b>${Vp} kt</b>, vent effectif <b>${Wd === 0 ? 'nul' : `${Math.abs(Wd)} kt ${Wd < 0 ? 'de face' : 'arrière'}`}</b>.</p>`,
    ask: lv === 1 ? 'Vitesse sol, distance du TOD et vitesse verticale ?' : lv === 2 ? `Vs, distance du TOD, Vz, durée, puis le niveau après ${fr_[0]}/${fr_[1]} de la descente ?` : 'Vs, distance du point de descente, Vz et durée ?',
    hint: is3 ? 'Vs d\'abord. D = ΔFL ÷ 3. Vz = Vs × 5. Durée = Δh ÷ Vz.' : 'Vs d\'abord. 1° ≈ 100 ft/NM : D = Δh ÷ (pente × 100). Vz = pente × Vs ÷ 0,6. Durée = Δh ÷ Vz.',
    fields, steps, traps,
    g: { kind: 'profile', F1, F2, D, Vz, Vs, p, t, frac: lv === 2 ? f : 0, fracTxt: `${fr_[0]}/${fr_[1]}`, FLx },
  };
}

// ------------------------------------------------ 5. Questions de cours
const BANK = [
  [1, 'La Vc, c\'est la Vi corrigée…', ['des erreurs d\'instrument et de position', 'de la compressibilité', 'de la densité de l\'air', 'du vent'], 'Vc = Ki × Vi : erreurs d\'instrument et de position. Puis Vp = K × Vc : compressibilité et densité.'],
  [1, 'La Vp, c\'est la Vc corrigée…', ['de la compressibilité et de la densité de l\'air', 'des erreurs de position', 'du vent', 'de la dérive'], 'Trois vitesses air, deux corrections : Vi → Vc (instrument, position) → Vp (compressibilité, densité). Plus haut, plus chaud → plus vite.'],
  [1, 'La Vp, c\'est…', ['la vitesse vraie dans la masse d\'air', 'la vitesse par rapport au sol', 'la vitesse lue sur l\'anémomètre', 'la vitesse corrigée du vent'], 'Vp : vitesse propre, vraie, par rapport à l\'air. Vs : par rapport au sol.'],
  [1, '1 kt, c\'est…', ['1 NM par heure', '1 km par heure', '1 NM par minute', '1 m par seconde'], '1 kt = 1 NM/h = 1,852 km/h.'],
  [1, 'Le nombre de Mach, c\'est…', ['Vp ÷ vitesse du son', 'Vc ÷ vitesse du son', 'Vs ÷ vitesse du son', 'vitesse du son ÷ Vp'], 'M = Vp ÷ a, avec a la vitesse du son locale.'],
  [1, 'Vs = …', ['Vp + vent effectif', 'Vc + vent effectif', 'Vp − vent traversier', 'Vi + vent effectif'], 'Vs ≈ Vp + Vd (Vd négatif si vent de face).'],
  [2, 'Quel instrument donne la vitesse sol ?', ['Le GPS', 'L\'anémomètre', 'Le machmètre', 'La centrale aérodynamique'], 'Le GPS mesure le déplacement par rapport au sol. L\'anémomètre et la centrale mesurent par rapport à l\'air.'],
  [2, 'Qu\'affiche l\'anémomètre ?', ['La Vi', 'La Vp', 'La Vs', 'Le Mach'], 'L\'anémomètre affiche la Vi. La centrale aérodynamique calcule Vc, Vp et Mach.'],
  [2, 'Dérive droite : le vent vient…', ['de la gauche', 'de la droite', 'de face', 'de l\'arrière'], 'Le vent pousse l\'avion : il vient toujours du côté opposé à la dérive.'],
  [2, 'Pour tenir la route avec un vent de gauche, le cap vrai est…', ['Rv − X (nez à gauche)', 'Rv + X (nez à droite)', 'égal à la route', 'Rv + 180°'], 'On met le nez dans le vent : vent de gauche → nez à gauche → Cv = Rv − X.'],
  [2, 'Fb = …', ['60 ÷ Vp', 'Vp ÷ 60', '60 × Vp', 'Vs ÷ 60'], 'Facteur de base = 60 ÷ Vp. Puis X = Fb × Vt.'],
  [2, 'Vent traversier = …', ['Vw × sin θ', 'Vw × cos θ', 'Vw × tan θ', 'Vw ÷ sin θ'], 'Sinus = Sur le côté. Le cosinus donne le vent effectif (dans l\'axe).'],
  [2, 'Correction de Vp due à l\'altitude (règle du cours) :', ['+2 % par 1 000 ft', '+1 % par 1 000 ft', '+2 % par 100 ft', '−2 % par 1 000 ft'], '+2 % par 1 000 ft, puis ±1 % par 5 °C d\'écart ISA.'],
  [2, 'À 3°, la Vz vaut environ…', ['Vs × 5', 'Vp × 5', 'Vs × 3', 'Vs ÷ 5'], '300 ft par NM × Vs/60 NM par minute = Vs × 5.'],
  [3, 'Montée à Vc constante : la Vp…', ['augmente', 'diminue', 'reste constante'], 'L\'air est moins dense en altitude : à Vc égale, la Vp augmente.'],
  [3, 'Montée à Vc constante : le Mach…', ['augmente', 'diminue', 'reste constant'], 'Vp augmente et la vitesse du son baisse (il fait plus froid) : le Mach augmente.'],
  [3, 'Montée à Mach constant (sous FL360) : la Vp…', ['diminue', 'augmente', 'reste constante'], 'Vp = M × a et a baisse avec le froid : la Vp diminue.'],
  [3, 'Montée à Mach constant : la Vc…', ['diminue', 'augmente', 'reste constante'], 'La Vp diminue et l\'air est moins dense : la Vc diminue encore plus.'],
  [3, 'Montée à Vp constante : le Mach…', ['augmente', 'diminue', 'reste constant'], 'a diminue avec le froid, donc M = Vp ÷ a augmente.'],
  [3, 'Descente à Vc constante : la Vp…', ['diminue', 'augmente', 'reste constante'], 'En descente, tout s\'inverse : l\'air plus dense fait baisser la Vp à Vc égale.'],
  [3, 'Au-dessus de FL360, à Mach constant, la Vp…', ['reste constante', 'augmente', 'diminue'], 'La température ne change plus au-dessus de la tropopause : a constante, donc Vp constante.'],
  [3, 'Valeur moyenne pour calculer une montée (TOC) :', ['aux 2/3 de la montée', 'à la moitié de la montée', 'au sommet de la montée', 'au départ'], 'Cours : valeurs moyennes de montée aux 2/3, de descente à la moitié.'],
];
export function theorie(lv = 1) {
  const pool = BANK.filter((b) => b[0] <= lv && b[0] >= Math.max(1, lv - 1));
  const qs = [];
  while (qs.length < 3) { const q = pick(pool); if (!qs.includes(q)) qs.push(q); }
  const fields = [], steps = [];
  qs.forEach((q, i) => {
    const good = q[2][0], opts = [...q[2]].sort(() => Math.random() - 0.5);
    fields.push({ id: 'q' + i, kind: 'choice', label: q[1], opts, ans: opts.indexOf(good) });
    steps.push({ h: q[1], t: `Réponse : <b>${good}</b>. ${q[3]}` });
  });
  return {
    type: 'theorie', lv, scene: 'idle', title: 'Questions de cours',
    text: '<p>Trois questions du socle de connaissances sur les vitesses.</p>',
    ask: 'Choisis la bonne réponse à chaque question.',
    hint: 'Vi → Vc (instrument, position) → Vp (compressibilité, densité). Sinus = sur le côté. Le vent vient du côté opposé à la dérive.',
    fields, steps, traps: [], g: {},
  };
}
