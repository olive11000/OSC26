// Chapitres IV et V : orientation (caps, relèvements) et vitesses (vent, problème complet)
// Conventions du cours du 26/11 : Est = +, Ouest = − ; Cv = Cm + Dm ; Cm = Cc + d ; Rv = Cv + X (droite +) ;
// gisement droite +, gauche − (1 h = 30°) ; Z = Cap + Gt ; QDM = Zm de la station ; QDR = QDM ± 180°.
// Vent : θ = direction d'où vient le vent − route ; Vt = Vw sin θ ; Vd = Vw cos θ (face −, arrière +) ;
// Fb = 60 / Vp ; X = Fb × Vt ; Cv = Rv − X ; Vs = Vp + Vd.
import { ri, pick, chance, sind, cosd, fr, frs, ang, n360, n180, adiff } from '../util.js';
import { near, nearAng } from '../ex.js';

const EW = (x) => `${Math.abs(x)}° ${x >= 0 ? 'E' : 'W'}`;
const sg = (x) => (x >= 0 ? '+ ' : '− ') + Math.abs(x);
const side = (x) => (x >= 0 ? 'droite' : 'gauche');
const decl = () => (chance(0.5) ? 1 : -1) * ri(1, 8);
const devi = () => (chance(0.5) ? 1 : -1) * ri(1, 5);

// ------------------------------------------------ 9. La chaîne des caps
export function caps(lv = 1, force) {
  const v = force || (lv === 1 ? pick(['c2v', 'v2c']) : lv === 2 ? pick(['c2v', 'v2c', 'route', 'routeInv']) : pick(['route', 'routeInv', 'full', 'full']));
  const Dm = decl(), d = devi();
  if (v === 'c2v') {
    const Cc = lv === 1 ? ri(10, 350) : pick([ri(1, 8), ri(352, 359), ri(10, 350)]);
    const Cm = n360(Cc + d), Cv = n360(Cm + Dm);
    return mkc('caps', lv, {
      text: `<p>Cap compas <b>Cc = ${ang(Cc)}</b>, déviation <b>d = ${sg(d)}°</b>, déclinaison <b>Dm = ${EW(Dm)}</b>.</p>`,
      ask: 'Cap magnétique Cm et cap vrai Cv ?',
      hint: 'Vers le vrai on ajoute : Cm = Cc + d, Cv = Cm + Dm (Est +, Ouest −).',
      fields: [{ id: 'cm', kind: 'ang', label: 'Cap magnétique Cm', ans: Cm, tol: 0, tolL: 0 }, { id: 'cv', kind: 'ang', label: 'Cap vrai Cv', ans: Cv, tol: 0, tolL: 0 }],
      steps: [
        { h: 'Les 3 nords', t: 'Nc (compas) est décalé de Nm (magnétique) par la <b>déviation d</b> (les masses de l\'avion). Nm est décalé de Nv (vrai) par la <b>déclinaison Dm</b> (la Terre). Est = +, Ouest = −.', sc: { ph: 'norths', Cc, Cm, Cv, d, Dm, show: ['Cc'] } },
        { h: 'Compas → magnétique', t: 'Vers le vrai, on <b>ajoute</b> avec le signe.', c: `Cm = Cc + d = ${ang(Cc)} ${sg(d)} = <b>${ang(Cm)}</b>`, sc: { ph: 'chain', step: 1, Cc, Cm, Cv, d, Dm, show: ['Cc', 'Cm'] } },
        { h: 'Magnétique → vrai', t: `Déclinaison ${Dm >= 0 ? 'Est : +' : 'Ouest : −'}.`, c: `Cv = Cm + Dm = ${ang(Cm)} ${sg(Dm)} = <b>${ang(Cv)}</b>${Cm + Dm >= 360 || Cm + Dm < 0 || Cc + d >= 360 || Cc + d < 0 ? '<br>(on reste entre 000° et 359° : ± 360°)' : ''}`, sc: { ph: 'chain', step: 2, Cc, Cm, Cv, d, Dm, show: ['Cc', 'Cm', 'Cv'] } },
      ],
      traps: [
        { f: (u) => nearAng(u.cm, Cc - d, 0.5) && d !== 0, m: 'Vers le vrai (compas → magnétique → vrai), on <b>ajoute</b> : Cm = Cc + d.' },
        { f: (u) => nearAng(u.cv, Cm - Dm, 0.5), m: `Dm = ${EW(Dm)} : ${Dm >= 0 ? 'Est = +, on ajoute' : 'Ouest = −, on retire'} pour aller vers le vrai.` },
        { f: (u) => u.cv != null && (u.cv >= 360 || u.cv < 0), m: 'Un cap reste entre 000° et 359° : 362° = 002°.' },
      ],
      g: { kind: 'chain', Cc, Cm, Cv, d, Dm, given: ['Cc'] },
    });
  }
  if (v === 'v2c') {
    const Cv = lv === 1 ? ri(10, 350) : pick([ri(1, 8), ri(352, 359), ri(10, 350)]);
    const Cm = n360(Cv - Dm), Cc = n360(Cm - d);
    return mkc('caps', lv, {
      text: `<p>Tu veux tenir un <b>cap vrai Cv = ${ang(Cv)}</b>. Déclinaison <b>Dm = ${EW(Dm)}</b>, déviation <b>d = ${sg(d)}°</b>.</p>`,
      ask: 'Quel cap magnétique, puis quel cap compas affiches-tu ?',
      hint: 'Vers le compas on retranche : Cm = Cv − Dm, Cc = Cm − d.',
      fields: [{ id: 'cm', kind: 'ang', label: 'Cap magnétique Cm', ans: Cm, tol: 0, tolL: 0 }, { id: 'cc', kind: 'ang', label: 'Cap compas Cc', ans: Cc, tol: 0, tolL: 0 }],
      steps: [
        { h: 'Le sens de la chaîne', t: 'Vrai ← Magnétique ← Compas. Vers le vrai on ajoute, <b>vers le compas on retranche</b> (avec le signe).', sc: { ph: 'norths', Cc, Cm, Cv, d, Dm, show: ['Cv'] } },
        { h: 'Vrai → magnétique', t: `Dm = ${EW(Dm)}, donc Dm = ${sg(Dm)}°.`, c: `Cm = Cv − Dm = ${ang(Cv)} − (${sg(Dm)}) = <b>${ang(Cm)}</b>`, sc: { ph: 'chain', step: 2, Cc, Cm, Cv, d, Dm, show: ['Cv', 'Cm'] } },
        { h: 'Magnétique → compas', c: `Cc = Cm − d = ${ang(Cm)} − (${sg(d)}) = <b>${ang(Cc)}</b>`, sc: { ph: 'chain', step: 1, Cc, Cm, Cv, d, Dm, show: ['Cv', 'Cm', 'Cc'] } },
      ],
      traps: [
        { f: (u) => nearAng(u.cm, Cv + Dm, 0.5), m: 'Vers le compas on <b>retranche</b> : Cm = Cv − Dm.' },
        { f: (u) => nearAng(u.cc, Cm + d, 0.5) && d !== 0, m: 'Vers le compas on <b>retranche</b> : Cc = Cm − d.' },
      ],
      g: { kind: 'chain', Cc, Cm, Cv, d, Dm, given: ['Cv'] },
    });
  }
  if (v === 'route') {
    const Cv = ri(5, 355), X = (chance(0.5) ? 1 : -1) * ri(2, 12), Rv = n360(Cv + X), Rm = n360(Rv - Dm);
    return mkc('caps', lv, {
      text: `<p>Tu tiens le <b>cap vrai Cv = ${ang(Cv)}</b>. Le vent te fait dériver de <b>${Math.abs(X)}° à ${side(X)}</b>. Déclinaison <b>Dm = ${EW(Dm)}</b>.</p>`,
      ask: 'Route vraie Rv et route magnétique Rm ?',
      hint: 'Route = Cap + X (X à droite = +, à gauche = −). Rm = Rv − Dm.',
      fields: [{ id: 'rv', kind: 'ang', label: 'Route vraie Rv', ans: Rv, tol: 0, tolL: 0 }, { id: 'rm', kind: 'ang', label: 'Route magnétique Rm', ans: Rm, tol: 0, tolL: 0 }],
      steps: [
        { h: 'Cap ou route ?', t: 'Le <b>cap</b>, c\'est là où pointe le nez. La <b>route</b>, c\'est là où l\'avion va vraiment sur le sol. Le vent fait l\'écart : la dérive X.', sc: { ph: 'drift', Cv, Rv, X } },
        { h: 'La dérive', t: `Dérive à ${side(X)} : X = ${sg(X)}°.`, c: `Rv = Cv + X = ${ang(Cv)} ${sg(X)} = <b>${ang(Rv)}</b>`, sc: { ph: 'drift', Cv, Rv, X } },
        { h: 'En magnétique', t: 'La dérive est la même dans les 3 colonnes. Pour passer du vrai au magnétique on retranche Dm.', c: `Rm = Rv − Dm = ${ang(Rv)} − (${sg(Dm)}) = <b>${ang(Rm)}</b>`, sc: { ph: 'drift', Cv, Rv, X } },
      ],
      traps: [
        { f: (u) => nearAng(u.rv, Cv - X, 0.5), m: `Dérive à ${side(X)} : la route est ${X > 0 ? 'à droite' : 'à gauche'} du cap, donc X = ${sg(X)}°.` },
        { f: (u) => nearAng(u.rm, Rv + Dm, 0.5), m: 'Vrai → magnétique : on <b>retranche</b> Dm.' },
      ],
      g: { kind: 'drift', Cv, Rv, X, given: ['Cv', 'X'] },
    });
  }
  if (v === 'routeInv') {
    const Rv = ri(5, 355), X = (chance(0.5) ? 1 : -1) * ri(2, 12), Cv = n360(Rv - X), Cm = n360(Cv - Dm);
    return mkc('caps', lv, {
      text: `<p>Tu veux suivre la <b>route vraie Rv = ${ang(Rv)}</b>. Le vent te fait dériver de <b>${Math.abs(X)}° à ${side(X)}</b>. Déclinaison <b>Dm = ${EW(Dm)}</b>.</p>`,
      ask: 'Quel cap vrai prends-tu, et quel cap magnétique ?',
      hint: 'Cap = Route − X : on se met dans le vent.',
      fields: [{ id: 'cv', kind: 'ang', label: 'Cap vrai Cv', ans: Cv, tol: 0, tolL: 0 }, { id: 'cm', kind: 'ang', label: 'Cap magnétique Cm', ans: Cm, tol: 0, tolL: 0 }],
      steps: [
        { h: 'Se mettre dans le vent', t: `Le vent te pousse à ${side(X)} : pour rester sur la route, tu pointes le nez <b>de l'autre côté</b>, face au vent.`, sc: { ph: 'drift', Cv, Rv, X } },
        { h: 'Le cap vrai', t: 'Cap = Route − X.', c: `Cv = ${ang(Rv)} − (${sg(X)}) = <b>${ang(Cv)}</b>`, sc: { ph: 'drift', Cv, Rv, X } },
        { h: 'Le cap magnétique', c: `Cm = Cv − Dm = ${ang(Cv)} − (${sg(Dm)}) = <b>${ang(Cm)}</b>`, sc: { ph: 'drift', Cv, Rv, X } },
      ],
      traps: [
        { f: (u) => nearAng(u.cv, Rv + X, 0.5), m: 'Cap = Route <b>− X</b> : si le vent te pousse à droite, tu mets le nez à gauche.' },
        { f: (u) => nearAng(u.cm, Cv + Dm, 0.5), m: 'Vrai → magnétique : on <b>retranche</b> Dm.' },
      ],
      g: { kind: 'drift', Cv, Rv, X, given: ['Rv', 'X'] },
    });
  }
  // full : Rv voulue, X, Dm, d -> Cc
  const Rv = ri(5, 355), X = (chance(0.5) ? 1 : -1) * ri(2, 12), Cv = n360(Rv - X), Cm = n360(Cv - Dm), Cc = n360(Cm - d);
  return mkc('caps', lv, {
    text: `<p>Route vraie à suivre <b>Rv = ${ang(Rv)}</b>. Dérive <b>${Math.abs(X)}° à ${side(X)}</b>. Déclinaison <b>${EW(Dm)}</b>, déviation <b>${sg(d)}°</b>.</p>`,
    ask: 'Cap vrai, cap magnétique et cap compas ?',
    hint: 'Cv = Rv − X ; Cm = Cv − Dm ; Cc = Cm − d.',
    fields: [{ id: 'cv', kind: 'ang', label: 'Cap vrai Cv', ans: Cv, tol: 0, tolL: 0 }, { id: 'cm', kind: 'ang', label: 'Cap magnétique Cm', ans: Cm, tol: 0, tolL: 0 }, { id: 'cc', kind: 'ang', label: 'Cap compas Cc', ans: Cc, tol: 0, tolL: 0 }],
    steps: [
      { h: 'La dérive', t: 'On se met dans le vent : Cap = Route − X.', c: `Cv = ${ang(Rv)} − (${sg(X)}) = <b>${ang(Cv)}</b>`, sc: { ph: 'drift', Cv, Rv, X } },
      { h: 'Vers le compas', t: 'On retranche Dm puis d.', c: `Cm = ${ang(Cv)} − (${sg(Dm)}) = <b>${ang(Cm)}</b><br>Cc = ${ang(Cm)} − (${sg(d)}) = <b>${ang(Cc)}</b>`, sc: { ph: 'chain', step: 1, Cc, Cm, Cv, d, Dm, show: ['Cv', 'Cm', 'Cc'] } },
    ],
    traps: [
      { f: (u) => nearAng(u.cv, Rv + X, 0.5), m: 'Cap = Route <b>− X</b>.' },
      { f: (u) => nearAng(u.cm, Cv + Dm, 0.5), m: 'Vers le compas, on <b>retranche</b> Dm.' },
      { f: (u) => nearAng(u.cc, Cm + d, 0.5) && d !== 0, m: 'Vers le compas, on <b>retranche</b> d.' },
    ],
    g: { kind: 'chain', Cc, Cm, Cv, d, Dm },
  });
}

// ------------------------------------------------ 10. Gisements, relèvements, QDM / QDR
const hourAng = (h) => (h <= 6 ? h * 30 : (h - 12) * 30); // 9 h -> -90
export function releve(lv = 1, force) {
  const v = force || (lv === 1 ? pick(['heure', 'qdm']) : lv === 2 ? pick(['heure', 'qdm', 'zv', 'inv']) : pick(['canal', 'zv', 'inv', 'canal']));
  if (v === 'heure') {
    const Cm = ri(1, 359), h = pick([1, 2, 3, 4, 5, 7, 8, 9, 10, 11]), G = hourAng(h), Zm = n360(Cm + G);
    return mkc('releve', lv, {
      text: `<p>Cap magnétique <b>${ang(Cm)}</b>. Tu vois un clocher à <b>${h} h</b>.</p>`,
      ask: 'Relèvement magnétique Zm du clocher ?',
      hint: 'Gisement en heures : 1 h = 30°. Droite = +, gauche = −. Zm = Cm + G.',
      fields: [{ id: 'g', kind: 'signed', opts: ['gauche (−)', 'droite (+)'], u2: '°', mod360: true, label: 'Gisement G', ans: G, tol: 0, tolL: 0, dec: 0, show: `${G > 0 ? '+' : '−'}${Math.abs(G)}° (${Math.abs(G)}° ${side(G)})` }, { id: 'zm', kind: 'ang', label: 'Relèvement Zm', ans: Zm, tol: 0, tolL: 0 }],
      steps: [
        { h: 'Le gisement', t: `C'est l'angle entre le nez de l'avion et l'objet. Le nez est à midi, chaque heure vaut 30°. ${h} h est à ${side(G)}.`, c: `G = ${h <= 6 ? `${h} × 30 = ` : `−(12 − ${h}) × 30 = `}<b>${G > 0 ? '+' : '−'}${Math.abs(G)}°</b>`, sc: { ph: 'bear', Cm, G, Z: Zm } },
        { h: 'Le relèvement', t: 'Relèvement = cap + gisement : la direction de l\'objet par rapport au nord.', c: `Zm = ${ang(Cm)} ${G >= 0 ? '+' : '−'} ${Math.abs(G)} = <b>${ang(Zm)}</b>`, sc: { ph: 'bear', Cm, G, Z: Zm, show: 1 } },
      ],
      traps: [
        { f: (u) => near(u.g, -G, 0.5), m: 'À gauche (de 7 h à 11 h) le gisement est <b>négatif</b>.' },
        { f: (u) => near(u.g, h * 30, 0.5) && h > 6, m: `${h} h est à gauche : G = −${(12 - h) * 30}° (ou ${h * 30}° compté depuis le nez par la droite).` },
        { f: (u) => nearAng(u.zm, Cm - G, 0.5), m: 'Z = cap <b>+</b> gisement (avec le signe du gisement).' },
      ],
      g: { kind: 'bear', Cm, G },
    });
  }
  if (v === 'qdm') {
    const Cm = ri(1, 359), G = (chance(0.5) ? 1 : -1) * pick([10, 20, 30, 40, 45, 50, 60, 70, 80, 90, 110, 120]), QDM = n360(Cm + G), QDR = n360(QDM + 180);
    return mkc('releve', lv, {
      text: `<p>Cap magnétique <b>Cm = ${ang(Cm)}</b>. La balise est au <b>gisement ${Math.abs(G)}° ${side(G)}</b>.</p>`,
      ask: 'QDM et QDR ?',
      hint: 'QDM = Zm de la balise = Cm + G. QDR = QDM ± 180°.',
      fields: [{ id: 'qdm', kind: 'ang', label: 'QDM', ans: QDM, tol: 0, tolL: 0 }, { id: 'qdr', kind: 'ang', label: 'QDR', ans: QDR, tol: 0, tolL: 0 }],
      steps: [
        { h: 'Le QDM', t: 'Le QDM, c\'est la route magnétique pour <b>aller vers</b> la balise : c\'est le relèvement magnétique de la balise.', c: `QDM = Cm + G = ${ang(Cm)} ${G >= 0 ? '+' : '−'} ${Math.abs(G)} = <b>${ang(QDM)}</b>`, sc: { ph: 'bear', Cm, G, Z: QDM, show: 1 } },
        { h: 'Le QDR', t: 'Le QDR, c\'est l\'inverse : la direction de l\'avion <b>vu de la balise</b>.', c: `QDR = QDM ± 180° = <b>${ang(QDR)}</b>`, sc: { ph: 'bear', Cm, G, Z: QDM, show: 2 } },
      ],
      traps: [
        { f: (u) => nearAng(u.qdm, Cm - G, 0.5), m: `Gisement ${side(G)} = ${G >= 0 ? '+' : '−'}${Math.abs(G)}°.` },
        { f: (u) => nearAng(u.qdm, QDR, 0.5) && nearAng(u.qdr, QDM, 0.5), m: 'Tu as inversé : QDM = pour <b>aller vers</b> la balise, QDR = en <b>partant</b> de la balise.' },
      ],
      g: { kind: 'bear', Cm, G },
    });
  }
  if (v === 'zv') {
    const Cv = ri(1, 359), Dm = decl(), G = (chance(0.5) ? 1 : -1) * pick([20, 30, 40, 60, 90, 100, 120]), Zv = n360(Cv + G), Zm = n360(Zv - Dm);
    return mkc('releve', lv, {
      text: `<p>Cap vrai <b>Cv = ${ang(Cv)}</b>, déclinaison <b>Dm = ${EW(Dm)}</b>. Une station est au <b>gisement ${Math.abs(G)}° ${side(G)}</b>.</p>`,
      ask: 'Relèvement vrai Zv, puis Zm (= QDM) ?',
      hint: 'Zv = Cv + G. Puis vrai → magnétique : Zm = Zv − Dm.',
      fields: [{ id: 'zv', kind: 'ang', label: 'Relèvement vrai Zv', ans: Zv, tol: 0, tolL: 0 }, { id: 'zm', kind: 'ang', label: 'Zm (QDM)', ans: Zm, tol: 0, tolL: 0 }],
      steps: [
        { h: 'Relèvement vrai', t: 'On reste dans la colonne « vrai » : Zv = Cv + G.', c: `Zv = ${ang(Cv)} ${G >= 0 ? '+' : '−'} ${Math.abs(G)} = <b>${ang(Zv)}</b>`, sc: { ph: 'bear', Cm: Cv, G, Z: Zv, show: 1 } },
        { h: 'En magnétique', t: 'Vers le magnétique on retranche Dm.', c: `Zm = ${ang(Zv)} − (${sg(Dm)}) = <b>${ang(Zm)}</b> = QDM`, sc: { ph: 'bear', Cm: Cv, G, Z: Zv, show: 1 } },
      ],
      traps: [
        { f: (u) => nearAng(u.zv, Cv - G, 0.5), m: `Gisement ${side(G)} = ${G >= 0 ? '+' : '−'}${Math.abs(G)}°.` },
        { f: (u) => nearAng(u.zm, Zv + Dm, 0.5), m: 'Vrai → magnétique : on <b>retranche</b> Dm.' },
      ],
      g: { kind: 'bear', Cm: Cv, G },
    });
  }
  if (v === 'inv') {
    const Cm = pick([0, 90, 180, 270]) + ri(-20, 20), QDR = ri(1, 359), QDM = n360(QDR + 180), G = n180(QDM - Cm);
    const hh = n360(G) / 30, hr = Math.round(hh) % 12 || 12;
    return mkc('releve', lv, {
      text: `<p>Cap magnétique <b>${ang(n360(Cm))}</b>. Le <b>QDR</b> d'une station est <b>${ang(QDR)}</b>.</p>`,
      ask: 'À quel gisement vois-tu la station ?',
      hint: 'QDM = QDR ± 180°. Puis G = QDM − Cm, ramené entre −180° et +180°.',
      fields: [{ id: 'g', kind: 'signed', opts: ['gauche (−)', 'droite (+)'], u2: '°', mod360: true, label: 'Gisement', ans: G, tol: 0.6, tolL: 1, dec: 0, show: `${G >= 0 ? '+' : '−'}${Math.abs(Math.round(G))}° (${side(G)}, vers ${hr} h)` }],
      steps: [
        { h: 'Le QDM', t: 'Le QDR part de la station ; pour viser la station il faut l\'inverse.', c: `QDM = ${ang(QDR)} ± 180° = <b>${ang(QDM)}</b>`, sc: { ph: 'bear', Cm: n360(Cm), G, Z: QDM, show: 2 } },
        { h: 'Le gisement', t: 'G = QDM − Cm, entre −180° et +180° (+ à droite, − à gauche).', c: `G = ${ang(QDM)} − ${ang(n360(Cm))} = <b>${G >= 0 ? '+' : '−'}${Math.abs(Math.round(G))}°</b> → à ${side(G)}, vers <b>${hr} h</b>`, sc: { ph: 'bear', Cm: n360(Cm), G, Z: QDM, show: 1 } },
      ],
      traps: [{ f: (u) => near(u.g, n180(QDR - Cm), 1), m: 'Le QDR est la direction <b>depuis</b> la station. Pour voir où est la station, on prend le QDM = QDR ± 180°.' }],
      g: { kind: 'bear', Cm: n360(Cm), G, hideObj: true, qdr: QDR },
    });
  }
  // canal (exercice type 3 du test)
  const Cc = ri(1, 359), d = devi(), Dm = decl(), Cm = n360(Cc + d), Cv = n360(Cm + Dm);
  const G = -pick([80, 85, 90, 93, 95, 100, 105]), Zv = n360(Cv + G);
  const Cm2 = n360(Zv - Dm), Cc2 = n360(Cm2 - d);
  return mkc('releve', lv, {
    text: `<p>Déclinaison <b>Dm = ${EW(Dm)}</b>. Cap compas <b>Cc = ${ang(Cc)}</b>, déviation <b>d = ${sg(d)}°</b>, vent nul.</p><p>En franchissant un canal rectiligne, tu relèves le barrage (au bout du canal) sous un <b>gisement de ${Math.abs(G)}° gauche</b>.</p>`,
    ask: 'Cap vrai, relèvement vrai du barrage, puis le cap compas pour suivre le canal vers le barrage ?',
    hint: 'Cv = Cc + d + Dm. Zv = Cv + G (gauche = −). Pour y aller : cap vrai = Zv, puis Cc = Cv − Dm − d.',
    fields: [
      { id: 'cv', kind: 'ang', label: 'Cap vrai Cv', ans: Cv, tol: 0, tolL: 0 },
      { id: 'zv', kind: 'ang', label: 'Relèvement vrai du barrage', ans: Zv, tol: 0, tolL: 0 },
      { id: 'cc2', kind: 'ang', label: 'Cap compas pour suivre le canal', ans: Cc2, tol: 0, tolL: 0 },
    ],
    steps: [
      { h: 'Le tableau des caps', t: 'Compas → magnétique → vrai : on ajoute (Est +, Ouest −). Vent nul : route = cap.', c: `Cm = ${ang(Cc)} ${sg(d)} = ${ang(Cm)} · Cv = ${ang(Cm)} ${sg(Dm)} = <b>${ang(Cv)}</b>`, sc: { ph: 'chain', step: 2, Cc, Cm, Cv, d, Dm, show: ['Cc', 'Cm', 'Cv'] } },
      { h: 'Le relèvement vrai', t: 'Gisement gauche = négatif. Z = cap + gisement, dans la colonne vraie.', c: `Zv = ${ang(Cv)} − ${Math.abs(G)} = <b>${ang(Zv)}</b> : c'est l'axe du canal vers le barrage`, sc: { ph: 'bear', Cm: Cv, G, Z: Zv, show: 1 } },
      { h: 'Le cap pour suivre le canal', t: 'On veut un cap vrai égal à Zv, puis on redescend vers le compas en retranchant.', c: `Cm = ${ang(Zv)} − (${sg(Dm)}) = ${ang(Cm2)} · Cc = ${ang(Cm2)} − (${sg(d)}) = <b>${ang(Cc2)}</b>`, sc: { ph: 'chain', step: 1, Cc: Cc2, Cm: Cm2, Cv: Zv, d, Dm, show: ['Cv', 'Cm', 'Cc'] } },
    ],
    traps: [
      { f: (u) => nearAng(u.zv, Cv + Math.abs(G), 0.5), m: 'Gisement <b>gauche = négatif</b>.' },
      { f: (u) => nearAng(u.cv, Cc - d - Dm, 0.5), m: 'Compas → vrai : on <b>ajoute</b> d puis Dm.' },
      { f: (u) => nearAng(u.cc2, Zv + Dm + d, 0.5), m: 'Vrai → compas : on <b>retranche</b> Dm puis d.' },
    ],
    g: { kind: 'bear', Cm: Cv, G, capSt: `Cc ${ang(Cc)}` },
  });
}

// ------------------------------------------------ 11. Le vent
function windCase(lv) {
  const Rv = ri(1, 72) * 5, Vp = pick(lv === 1 ? [120, 150, 180, 240, 300] : [100, 120, 140, 150, 160, 180, 200, 240, 300, 360]);
  const th = (chance(0.5) ? 1 : -1) * pick(lv === 1 ? [30, 45, 60, 90, 120, 150] : [20, 30, 40, 45, 50, 60, 70, 90, 110, 120, 135, 150]);
  const W = n360(Rv + th), Vw = pick([10, 15, 20, 25, 30, 40, 50]);
  const Fb = 60 / Vp, Vt = Vw * Math.abs(sind(th)), Ve = -Vw * cosd(th), X = -Math.sign(th) * Fb * Vt;
  const Cv = n360(Rv - X), Vs = Vp + Ve;
  return { Rv, Vp, th, W, Vw, Fb, Vt, Ve, X, Cv, Vs };
}
function windSteps(w) {
  const { Rv, Vp, th, W, Vw, Fb, Vt, Ve, X, Cv, Vs } = w;
  const fromR = th > 0;
  return [
    { h: 'D\'où vient le vent ?', t: `θ = direction du vent − route. ${fromR ? 'Positif : le vent vient de la <b>droite</b>' : 'Négatif : le vent vient de la <b>gauche</b>'}${Math.abs(th) < 90 ? ', et de l\'avant (vent de face)' : Math.abs(th) > 90 ? ', et de l\'arrière (vent arrière)' : ', pile de travers'}.`, c: `θ = ${ang(W)} − ${ang(Rv)} = <b>${th > 0 ? '+' : '−'}${Math.abs(th)}°</b>`, sc: { ph: 'wind', step: 0 } },
    { h: 'Les deux morceaux du vent', t: 'Le vent se coupe en deux : le <b>traversier</b> (de côté, il fait dériver) = Vw × sin θ, et l\'<b>effectif</b> (dans l\'axe, il freine ou pousse) = Vw × cos θ.', c: `Vt = ${Vw} × sin ${Math.abs(th)}° = <b>${fr(Vt, 1)} kt</b><br>Vd = ${Vw} × cos ${Math.abs(th)}° = <b>${Ve <= 0 ? '−' : '+'}${fr(Math.abs(Ve), 1)} kt</b> (${Ve < -0.05 ? 'face' : Ve > 0.05 ? 'arrière' : 'nul'})`, sc: { ph: 'wind', step: 1 } },
    { h: 'La dérive', t: 'Facteur de base Fb = 60 ÷ Vp. Règle du 1/60 : X (en degrés) = Fb × Vt. Le vent pousse l\'avion du côté opposé à celui d\'où il vient.', c: `Fb = 60 ÷ ${Vp} = ${fr(Fb, 2)}<br>X = ${fr(Fb, 2)} × ${fr(Vt, 1)} = ${fr(Math.abs(X), 1)}° → dérive à <b>${fromR ? 'gauche' : 'droite'}</b> : X = <b>${X < 0 ? '−' : '+'}${fr(Math.abs(X), 1)}°</b>`, sc: { ph: 'wind', step: 2 } },
    { h: 'Cap et vitesse sol', t: 'On se met dans le vent : Cv = Rv − X. Vitesse sol = Vp + Vd.', c: `Cv = ${ang(Rv)} − (${X < 0 ? '−' : '+'}${fr(Math.abs(X), 1)}) = <b>${ang(Cv)}</b><br>Vs = ${Vp} ${Ve < 0 ? '−' : '+'} ${fr(Math.abs(Ve), 1)} = <b>${fr(Vs, 0)} kt</b>`, sc: { ph: 'wind', step: 3 } },
  ];
}
function windTraps(w, ids) {
  const { th, Vw, Fb, Vt, Ve, X, Vp, Rv } = w;
  const t = [];
  if (ids.vt) t.push({ f: (u) => Math.abs(th) !== 45 && near(u.vt, Vw * Math.abs(cosd(th)), 1), m: 'Le traversier, c\'est le <b>sinus</b> (Vw × sin θ). Le cosinus donne le vent effectif.' });
  if (ids.ve) t.push({ f: (u) => Math.abs(Ve) > 2 && near(u.ve, -Ve, 1.5), m: 'Signe du vent effectif : vent de <b>face = −</b>, vent arrière = +.' });
  if (ids.x) t.push({ f: (u) => Math.abs(X) > 0.8 && near(u.x, -X, 1), m: `Le vent vient de la ${th > 0 ? 'droite' : 'gauche'} : il te pousse à <b>${th > 0 ? 'gauche' : 'droite'}</b>, donc X ${th > 0 ? 'négatif' : 'positif'}.` });
  if (ids.fb) t.push({ f: (u) => near(u.fb, Vp / 60, 0.05), m: 'Fb = 60 ÷ Vp (et pas Vp ÷ 60) : c\'est un nombre plus petit que 1 dès que Vp > 60 kt.' });
  if (ids.cv) t.push({ f: (u) => Math.abs(X) > 0.8 && nearAng(u.cv, Rv + X, 1), m: 'Cap = Route <b>− X</b> : on met le nez face au vent.' });
  if (ids.vs) t.push({ f: (u) => Math.abs(Ve) > 2 && near(u.vs, Vp - Ve, 2), m: 'Vs = Vp + Vd, avec Vd <b>négatif</b> si vent de face.' });
  return t;
}
export function vent(lv = 1) {
  const w = windCase(lv);
  const fields = [];
  if (lv >= 2) fields.push({ id: 'fb', kind: 'num', label: 'Facteur de base Fb', ans: w.Fb, tol: 0.006, tolL: 0.02, dec: 2 });
  fields.push({ id: 'vt', kind: 'num', label: 'Vent traversier Vt', u: 'kt', ans: w.Vt, tol: 1.5, tolL: 3, dec: 1 });
  fields.push({ id: 've', kind: 'signed', opts: ['face (−)', 'arrière (+)'], u2: 'kt', label: 'Vent effectif Vd', ans: w.Ve, tol: 1.5, tolL: 3, dec: 1, show: `${w.Ve < 0 ? '−' : '+'}${fr(Math.abs(w.Ve), 1)} kt` });
  fields.push({ id: 'x', kind: 'signed', opts: ['gauche (−)', 'droite (+)'], u2: '°', label: 'Dérive X', ans: w.X, tol: 1, tolL: 2, dec: 1, show: `${w.X < 0 ? '−' : '+'}${fr(Math.abs(w.X), 1)}° (${w.X < 0 ? 'gauche' : 'droite'})` });
  if (lv >= 3) fields.push({ id: 'cv', kind: 'ang', label: 'Cap vrai à tenir', ans: w.Cv, tol: 1, tolL: 2 });
  fields.push({ id: 'vs', kind: 'num', label: 'Vitesse sol Vs', u: 'kt', ans: w.Vs, tol: 2, tolL: 3, dec: 0 });
  const ids = Object.fromEntries(fields.map((f) => [f.id, 1]));
  return mkc('vent', lv, {
    scene: 'wind',
    text: `<p>Route vraie <b>Rv = ${ang(w.Rv)}</b>, vitesse propre <b>Vp = ${w.Vp} kt</b>.</p><p>Vent du <b>${ang(w.W)}</b> pour <b>${w.Vw} kt</b>.</p>`,
    ask: 'Calcule le vent de travers, le vent effectif, la dérive (avec son côté) et la vitesse sol.',
    hint: 'θ = vent − route. Vt = Vw sin θ, Vd = Vw cos θ (face −). Fb = 60/Vp, X = Fb × Vt. Vs ≈ Vp + Vd.',
    fields, steps: windSteps(w), traps: windTraps(w, ids),
    g: { kind: 'wind', ...w },
  });
}

// ------------------------------------------------ 12. Problème complet
export function complet(lv = 1) {
  const w = windCase(Math.max(2, lv));
  const Dm = decl(), d = devi();
  const Cm = n360(w.Cv - Dm), Cc = n360(Cm - d);
  const D = pick([40, 60, 75, 80, 90, 100, 120, 150, 180, 200]);
  const T = D / w.Vs * 60;
  const fields = [
    { id: 'x', kind: 'signed', opts: ['gauche (−)', 'droite (+)'], u2: '°', label: 'Dérive X', ans: w.X, tol: 1, tolL: 2, dec: 1, show: `${w.X < 0 ? '−' : '+'}${fr(Math.abs(w.X), 1)}°` },
    { id: 'cc', kind: 'ang', label: 'Cap compas Cc', ans: Cc, tol: 1, tolL: 2 },
    { id: 'vs', kind: 'num', label: 'Vitesse sol Vs', u: 'kt', ans: w.Vs, tol: 2, tolL: 3, dec: 0 },
    { id: 't', kind: 'num', label: 'Durée du vol', u: 'min', ans: T, tol: Math.max(0.5, T * 0.02), tolL: Math.max(1, T * 0.04), dec: 1 },
  ];
  const steps = [...windSteps(w),
    { h: 'Vers le compas', t: 'On retranche Dm puis d.', c: `Cm = ${ang(w.Cv)} − (${sg(Dm)}) = ${ang(Cm)} · Cc = ${ang(Cm)} − (${sg(d)}) = <b>${ang(Cc)}</b>`, sc: { ph: 'wind', step: 3 } },
    { h: 'La durée', t: 'Temps (min) = distance ÷ Vs × 60.', c: `t = ${D} ÷ ${fr(w.Vs, 0)} × 60 = <b>${fr(T, 1)} min</b>`, sc: { ph: 'wind', step: 4, D } },
  ];
  const traps = [...windTraps(w, { x: 1, vs: 1 }),
    { f: (u) => nearAng(u.cc, n360(w.Cv + Dm + d), 1), m: 'Vers le compas, on <b>retranche</b> Dm et d.' },
    { f: (u) => Math.abs(w.X) > 0.8 && nearAng(u.cc, n360(w.Rv + w.X - Dm - d), 1), m: 'Le cap : Cv = Rv <b>− X</b>.' },
    { f: (u) => near(u.t, D / w.Vp * 60, 1) && Math.abs(w.Ve) > 3, m: 'La durée se calcule avec la vitesse <b>sol</b>, pas la vitesse propre.' },
  ];
  return mkc('complet', lv, {
    scene: 'wind',
    text: `<p>Tu dois rejoindre un terrain à <b>${D} NM</b>, route vraie <b>${ang(w.Rv)}</b>. Vp = <b>${w.Vp} kt</b>, vent du <b>${ang(w.W)} / ${w.Vw} kt</b>.</p><p>Déclinaison <b>${EW(Dm)}</b>, déviation <b>${sg(d)}°</b>.</p>`,
    ask: 'Dérive, cap compas, vitesse sol et durée du vol ?',
    hint: 'Méthode : θ → Vt, Vd → X → Cv = Rv − X → Cm = Cv − Dm → Cc = Cm − d → Vs = Vp + Vd → t = D ÷ Vs × 60.',
    fields, steps, traps,
    g: { kind: 'wind', ...w, D },
  });
}

function mkc(type, lv, o) {
  const titles = { caps: 'La chaîne des caps', releve: 'Gisements, relèvements, QDM/QDR', vent: 'Le triangle des vitesses', complet: 'Problème complet' };
  return { type, lv, scene: o.scene || 'compass', title: titles[type], ...o };
}
