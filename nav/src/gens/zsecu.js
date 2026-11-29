// Altitude de sécurité d'une branche (règle EFPN de l'aide-mémoire : sommet le plus haut dans un couloir
// de 5 NM de part et d'autre de la route, + 1 500 ft)
import { ri, pick, chance, fr } from '../util.js';
import { near } from '../ex.js';

export const MARGE = 1500, COULOIR = 5;
const segDist = (p, a, b) => {
  const dx = b.x - a.x, dy = b.y - a.y, L2 = dx * dx + dy * dy;
  let t = ((p.x - a.x) * dx + (p.y - a.y) * dy) / L2; t = Math.max(0, Math.min(1, t));
  const qx = a.x + t * dx, qy = a.y + t * dy;
  return Math.hypot(p.x - qx, p.y - qy);
};

export function zsecu(lv = 1) {
  const W = 72, Hh = 46;
  const A = { x: 8, y: ri(12, 34) }, B = { x: 64, y: ri(12, 34) };
  const mont = chance(0.4);
  const base = mont ? 2200 : 500, spread = mont ? 3800 : 1700;
  const feats = [];
  const place = (dmin, dmax, z, kind = 'peak', agl = 0) => {
    for (let k = 0; k < 200; k++) {
      const p = { x: ri(3, W - 3) + Math.random(), y: ri(3, Hh - 3) + Math.random() };
      const d = segDist(p, A, B);
      if (d < dmin || d > dmax) continue;
      if (feats.some((f) => Math.hypot(f.x - p.x, f.y - p.y) < 5)) continue;
      feats.push({ ...p, z, kind, agl, d });
      return true;
    }
    return false;
  };
  const elev = () => base + ri(0, Math.round(spread / 10)) * 10 + ri(0, 9);
  // sommets dans le couloir
  const nIn = ri(3, 5);
  for (let i = 0; i < nIn; i++) place(0, COULOIR - 0.6, elev());
  const inMax0 = Math.max(...feats.map((f) => f.z));
  // pièges
  place(COULOIR + 2.5, 16, inMax0 + ri(15, 60) * 10 + ri(0, 9)); // plus haut, mais bien dehors
  for (let i = 0; i < ri(2, 4); i++) place(COULOIR + 1, 18, elev());
  if (lv >= 2) place(COULOIR + 0.6, COULOIR + 1.6, inMax0 + ri(3, 25) * 10 + ri(0, 9)); // juste dehors
  if (lv >= 3) {
    // antenne dans le couloir : son sommet (AMSL) peut dépasser le plus haut relief
    const agl = pick([250, 320, 380, 420, 480, 560, 650]);
    const top = chance(0.7) ? inMax0 + ri(2, 20) * 10 + ri(0, 9) : inMax0 - ri(5, 40) * 10;
    place(0.5, COULOIR - 0.8, top, 'obst', agl);
    place(COULOIR + 1.5, 14, inMax0 + ri(10, 40) * 10, 'obst', pick([300, 400, 520]));
  }
  feats.forEach((f) => { f.inC = f.d <= COULOIR; });
  const inside = feats.filter((f) => f.inC);
  if (!inside.length) return zsecu(lv);
  const top = inside.reduce((a, f) => (f.z > a.z ? f : a), inside[0]);
  const Zmax = top.z, Zs = Zmax + MARGE, Zr = Math.ceil(Zs / 100) * 100;
  const legLen = Math.hypot(B.x - A.x, B.y - A.y);
  const outsideHigher = feats.filter((f) => !f.inC && f.z > Zmax).sort((a, b) => b.z - a.z);
  const fields = [
    { id: 'zm', kind: 'num', label: 'Point le plus haut du couloir', u: 'ft', ans: Zmax, tol: 0, tolL: 0, dec: 0 },
    { id: 'zs', kind: 'num', label: 'Zsécu', u: 'ft', ans: (Zs + Zr) / 2, tol: (Zr - Zs) / 2, tolL: (Zr - Zs) / 2, dec: 0, show: Zr !== Zs ? `${fr(Zs)} ft (arrondie : ${fr(Zr)} ft)` : `${fr(Zs)} ft` },
  ];
  const steps = [
    { h: 'Le couloir', t: `On trace un couloir de <b>${COULOIR} NM</b> de part et d'autre du trait (sur la carte au 1/500 000, ${COULOIR} NM ≈ 1,85 cm). Tout ce qui dépasse dans ce couloir compte, le reste on l'oublie.`, sc: { ph: 'corr' } },
    { h: 'Le plus haut dedans', t: `On regarde les points cotés <b>dans</b> le couloir, reliefs <b>et</b> obstacles. ${lv >= 3 ? 'Pour un obstacle, on prend l\'altitude de son sommet (le premier nombre), pas sa hauteur sol entre parenthèses.' : ''}`, c: `Plus haut dans le couloir : <b>${fr(Zmax)} ft</b> (${top.kind === 'obst' ? 'un obstacle' : 'un sommet'})`, sc: { ph: 'max' } },
    { h: 'La marge', t: `Règle EFPN : Zsécu = point le plus haut + <b>${fr(MARGE)} ft</b>.`, c: `Zsécu = ${fr(Zmax)} + ${fr(MARGE)} = <b>${fr(Zs)} ft</b>${Zr !== Zs ? ` (souvent arrondie à la centaine au-dessus : ${fr(Zr)} ft)` : ''}`, sc: { ph: 'prof' } },
  ];
  const traps = [];
  if (outsideHigher.length) traps.push({ f: (u) => outsideHigher.some((f) => near(u.zm, f.z, 0) || near(u.zs, f.z + MARGE, 100)), m: `Ce point est <b>hors du couloir</b> (à plus de ${COULOIR} NM du trait) : on ne le compte pas.` });
  traps.push({ f: (u) => near(u.zs, Zmax + 1000, 100) && !near(u.zs, Zs, 1), m: `La marge de l'école est de <b>${fr(MARGE)} ft</b>, pas 1 000 ft.` });
  traps.push({ f: (u) => near(u.zs, Zmax + 500, 100), m: `La marge de l'école est de <b>${fr(MARGE)} ft</b>.` });
  const obs = inside.filter((f) => f.kind === 'obst');
  if (obs.length) {
    traps.push({ f: (u) => obs.some((o) => near(u.zm, o.agl, 0) || near(u.zm, o.z + o.agl, 0)), m: 'Obstacle : le premier nombre est l\'<b>altitude du sommet</b> (AMSL), celui entre parenthèses sa hauteur au-dessus du sol. On compare des altitudes : on prend le premier.' });
    const higherObs = obs.filter((o) => o.z > Math.max(...inside.filter((f) => f.kind === 'peak').map((f) => f.z)));
    if (higherObs.length) traps.push({ f: (u) => near(u.zm, Math.max(...inside.filter((f) => f.kind === 'peak').map((f) => f.z)), 0), m: 'Tu as oublié l\'<b>obstacle</b> : son sommet est plus haut que le relief.' });
  }
  traps.push({ f: (u) => near(u.zs, Zmax, 0), m: `Il manque la marge : + ${fr(MARGE)} ft.` });
  return {
    type: 'zsecu', lv, scene: 'zsecu', title: 'La Zsécu d\'une branche',
    text: `<p>Branche de A à B (${fr(legLen, 0)} NM) sur la carte ci-dessus${mont ? ', en région montagneuse' : ''}. Les ▲ sont des points cotés (en ft)${lv >= 3 ? ', les ⊥ des obstacles : <b>altitude du sommet (hauteur sol)</b>' : ''}.</p><p>Règle EFPN : <b>Zsécu = sommet le plus haut dans un couloir de ${COULOIR} NM de part et d'autre de la route + ${fr(MARGE)} ft</b>.</p>`,
    ask: 'Point le plus haut du couloir, puis Zsécu ?',
    hint: `Trace le couloir de ${COULOIR} NM de chaque côté. Ne garde que ce qui est dedans (reliefs et obstacles), prends le plus haut, ajoute ${fr(MARGE)} ft.`,
    fields, steps, traps,
    g: { kind: 'zsecu', A, B, feats, W, H: Hh, Zmax, Zs, Zr, mont, top },
  };
}
