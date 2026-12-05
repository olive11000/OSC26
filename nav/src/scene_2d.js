// Schémas 2D animés : rose des caps, gisements, vent, cartes, temps, Zsécu, conversions
import { COL, FONT, txt, pill, box, line, arrow, dot, plane, arc, scr, pol, tw, rr, wrap } from './draw.js';
import { D2R, R2D, clamp, ease, easeOut, fr, frs, ang, n360, n180, hm, dm, cosd, sind, lonS } from './util.js';

const W2 = (a) => Math.min(a.w, a.h);
const fade = (tk, d = 0.6, del = 0) => clamp((tk - del) / d, 0, 1);

// ======================================================================= rose des caps
function rose(c, x, y, R, a = 1, rot = 0) {
  c.globalAlpha = a;
  c.beginPath(); c.arc(x, y, R, 0, Math.PI * 2); c.fillStyle = 'rgba(12,20,38,.72)'; c.fill();
  c.lineWidth = 1.5; c.strokeStyle = 'rgba(140,170,230,.35)'; c.stroke();
  for (let d = 0; d < 360; d += 5) {
    const big = d % 30 === 0, mid = d % 10 === 0;
    const r1 = R - (big ? 14 : mid ? 9 : 5);
    const p1 = pol(x, y, R, d + rot), p2 = pol(x, y, r1, d + rot);
    line(c, [p1, p2], big ? 'rgba(255,255,255,.75)' : 'rgba(255,255,255,.35)', big ? 2 : 1, { a });
    if (big) {
      const q = pol(x, y, R - 28, d + rot);
      const lab = { 0: 'N', 90: 'E', 180: 'S', 270: 'W' }[d] || String(d / 10);
      txt(c, lab, q[0], q[1], { size: lab.length === 1 && 'NESW'.includes(lab) ? 15 : 12, col: lab === 'N' ? COL.amber : '#cfd9ee', al: 'center', a, sh: false });
    }
  }
  c.globalAlpha = 1;
}
const hl = (on) => (on ? 1 : 0.35);

export function compassScene(c, area, cur) {
  const g = cur.ex.g, sc = cur.sc || {}, ph = sc.ph || 'statement', tk = cur.tk || 0;
  const st = cur.mode === 'statement';
  const cx = area.cx, cy = area.cy + 6, R = Math.max(90, W2(area) * 0.38);
  if (g.kind === 'chain' || ph === 'norths' || ph === 'chain') {
    const d = sc.d ?? g.d, Dm = sc.Dm ?? g.Dm, Cv = sc.Cv ?? g.Cv, Cm = sc.Cm ?? g.Cm, Cc = sc.Cc ?? g.Cc;
    rose(c, cx, cy, R);
    const K = 2.5; // angles d et Dm agrandis pour qu'on les voie
    const aV = 0, aM = Dm * K, aC = (Dm + d) * K;
    const step = st ? -1 : (sc.step ?? 0);
    const lenN = R + 26;
    arrow(c, cx, cy, ...pol(cx, cy, lenN, aV), '#fff', 3);
    pill(c, 'Nv', ...pol(cx, cy, lenN + 18, aV), { col: '#fff', size: 12, al: 'center' });
    arrow(c, cx, cy, ...pol(cx, cy, lenN - 4, aM), COL.green, 3, { a: hl(step < 0 || step >= 1) });
    pill(c, 'Nm', ...pol(cx, cy, lenN + 10, aM + (Dm >= 0 ? 6 : -6)), { col: COL.green, size: 12, al: 'center' });
    arrow(c, cx, cy, ...pol(cx, cy, lenN - 10, aC), COL.amber, 3, { a: hl(step < 0 || step >= 0) });
    pill(c, 'Nc', ...pol(cx, cy, lenN + 2, aC + ((Dm + d) >= Dm ? 12 : -12)), { col: COL.amber, size: 12, al: 'center' });
    // petits arcs Dm et d près du haut
    arc(c, cx, cy, R * 0.92, scr(aV), scr(aM), COL.green, 3);
    arc(c, cx, cy, R * 0.82, scr(aM), scr(aC), COL.amber, 3);
    pill(c, `Dm ${Dm >= 0 ? '+' : '−'}${Math.abs(Dm)}° (${Dm >= 0 ? 'E' : 'W'})`, cx - R - 8, cy - R * 0.55, { col: COL.green, size: 12, al: 'right' });
    pill(c, `d ${d >= 0 ? '+' : '−'}${Math.abs(d)}°`, cx - R - 8, cy - R * 0.55 + 28, { col: COL.amber, size: 12, al: 'right' });
    // l'avion et son cap
    const hd = Cv; // direction réelle du nez (vrai)
    line(c, [[cx, cy], pol(cx, cy, R - 4, hd)], 'rgba(255,255,255,.85)', 2, { dash: [6, 5] });
    plane(c, cx, cy, scr(hd), 2, '#fff');
    const rows = [
      ['Cc', Cc, COL.amber, R * 0.42, aC],
      ['Cm', Cm, COL.green, R * 0.55, aM],
      ['Cv', Cv, '#fff', R * 0.68, aV],
    ];
    const showSet = st ? (g.given || []) : (sc.show || ['Cc', 'Cm', 'Cv'].filter((n, i) => i <= Math.max(0, step)));
    for (const [n, v, col, rad, from] of rows) {
      if (!showSet.includes(n)) continue;
      arc(c, cx, cy, rad, scr(from), scr(from + n360(hd - from)), col, 2.5, { a: 0.9 });
      const mid = from + n360(hd - from) / 2;
      pill(c, `${n} ${ang(v)}`, ...pol(cx, cy, rad + 2, mid), { col, size: 12, al: 'center' });
    }
    txt(c, 'angles d et Dm agrandis ×2,5', cx, cy + R + 22, { size: 11, col: COL.dim, al: 'center', w: 600 });
    return;
  }
  if (g.kind === 'drift' || ph === 'drift') {
    const Cv = sc.Cv ?? g.Cv, Rv = sc.Rv ?? g.Rv, X = sc.X ?? g.X;
    // vue « route en haut » : la route monte, le nez est tourné de −X
    const ox = cx, oy = cy + R * 0.75;
    line(c, [[ox, oy + 20], [ox, area.y + 30]], COL.green, 3, { dash: [10, 8], off: -tk * 30 });
    const giv = cur.mode === 'statement' ? (g.given || []) : ['Cv', 'Rv', 'X'];
    if (giv.includes('Rv')) pill(c, `route ${ang(Rv)}`, ox + 10, area.y + 44, { col: COL.green, size: 12 });
    const K = 2; // dérive agrandie
    const nose = -X * K;
    const fly = (tk * 0.25) % 1;
    const py = oy - fly * R * 1.4;
    line(c, [[ox, py], pol(ox, py, R * 1.1, nose)], 'rgba(255,255,255,.8)', 2, { dash: [5, 5] });
    plane(c, ox, py, scr(nose), 2.2, '#fff');
    if (giv.includes('Cv')) pill(c, `cap ${ang(Cv)}`, ...pol(ox, py, R * 1.1 + 16, nose), { col: '#fff', size: 12, al: 'center' });
    arc(c, ox, py, R * 0.55, scr(0), scr(nose), COL.amber, 3);
    pill(c, `X = ${X > 0 ? '+' : '−'}${Math.abs(X)}° (${X > 0 ? 'droite' : 'gauche'})`, ox + (X > 0 ? -R * 0.9 : R * 0.25), py - R * 0.45, { col: COL.amber, size: 12 });
    // vent qui pousse
    const from = X > 0 ? -1 : 1; // vent venant du côté opposé à la dérive
    for (let i = 0; i < 6; i++) {
      const yy = area.y + 60 + i * (area.h - 100) / 6, ph2 = ((tk * 0.5 + i * 0.37) % 1);
      const x0 = cx + from * (R * 1.3) - from * ph2 * R * 0.9;
      arrow(c, x0, yy, x0 - from * 34, yy + 6, 'rgba(95,214,255,.55)', 2);
    }
    txt(c, 'dérive agrandie ×2', cx, area.y + area.h - 14, { size: 11, col: COL.dim, al: 'center', w: 600 });
    return;
  }
  // gisement / relèvement
  const H = sc.Cm ?? g.Cm, G = sc.G ?? g.G, Z = n360(H + G), show = st ? 0 : (sc.show ?? 0);
  rose(c, cx, cy, R, 0.9);
  // cadran horaire autour de l'avion
  const rc = R * 0.52;
  c.beginPath(); c.arc(cx, cy, rc, 0, Math.PI * 2); c.strokeStyle = 'rgba(255,195,92,.35)'; c.lineWidth = 1.5; c.stroke();
  for (let h = 1; h <= 12; h++) {
    const p = pol(cx, cy, rc - 14, H + h * 30);
    txt(c, String(h), p[0], p[1], { size: 11, col: h === 12 ? COL.amber : '#cfd9ee', al: 'center', w: 800 });
  }
  line(c, [[cx, cy], pol(cx, cy, R - 4, H)], 'rgba(255,255,255,.85)', 2, { dash: [6, 5] });
  plane(c, cx, cy, scr(H), 1.8, '#fff');
  pill(c, st && g.capSt ? g.capSt : `cap ${ang(H)}`, ...pol(cx, cy, R + 18, H), { col: '#fff', size: 12, al: 'center' });
  if (st && g.hideObj) { if (g.qdr != null) pill(c, `QDR de la station ${ang(g.qdr)}`, cx, area.y + 26, { col: COL.violet, size: 12, al: 'center' }); return; }
  // objet
  const ob = pol(cx, cy, R * 0.86, Z);
  const a1 = st ? 1 : fade(tk, 0.5);
  arc(c, cx, cy, rc + 10, scr(H), scr(H + G), COL.pink, 3, { a: a1 });
  pill(c, `G ${G > 0 ? '+' : '−'}${Math.abs(Math.round(G))}°`, ...pol(cx, cy, rc + 26, H + G / 2), { col: COL.pink, size: 12, al: 'center', a: a1 });
  dot(c, ob[0], ob[1], 8, COL.pink, { glow: 16, ring: '#fff' });
  line(c, [[cx, cy], ob], COL.pink, 2, { a: 0.8 });
  if (show >= 1) {
    const a2 = fade(tk, 0.6, 0.3);
    arc(c, cx, cy, R * 0.72, scr(0), scr(Z), COL.cyan, 3, { a: a2 });
    pill(c, `Z ${ang(Z)}`, ...pol(cx, cy, R * 0.72 + 4, Z / 2), { col: COL.cyan, size: 12, al: 'center', a: a2 });
    arrow(c, cx, cy, ...pol(cx, cy, R * 0.8, Z), COL.cyan, 3, { a: a2 });
  }
  if (show >= 2) {
    const a3 = fade(tk, 0.6, 0.2);
    arrow(c, ob[0], ob[1], ...pol(ob[0], ob[1], R * 0.55, Z + 180), COL.violet, 3, { a: a3 });
    pill(c, `QDR ${ang(Z + 180)}`, ...pol(ob[0], ob[1], R * 0.55 + 20, Z + 180), { col: COL.violet, size: 12, al: 'center', a: a3 });
  }
}

// ======================================================================= vent (vue « route en haut »)
export function windScene(c, area, cur) {
  const g = cur.ex.g, sc = cur.sc || {}, tk = cur.tk || 0;
  const step = cur.mode === 'statement' ? -1 : (sc.step ?? 0);
  const cx = area.cx, R = Math.max(90, W2(area) * 0.42), base = area.y + area.h - 34;
  const th = g.th; // angle du vent par rapport à la route (+ droite)
  // particules de vent
  const dir = th + 180; // le vent souffle vers
  const hide = g.hideWind && cur.mode === 'statement'; // exercice « retrouver le vent » : on ne montre pas la réponse
  for (let i = 0; i < (hide ? 0 : 22); i++) {
    const s = (i * 0.618) % 1, u = ((tk * 0.18 * (1 + g.Vw / 40) + i * 0.137) % 1);
    const along = -1 + 2 * u, across = -1 + 2 * s;
    const bx = cx + Math.cos(scr(dir)) * along * R * 1.4 + Math.cos(scr(dir + 90)) * across * R * 1.2;
    const by = area.cy + Math.sin(scr(dir)) * along * R * 1.4 + Math.sin(scr(dir + 90)) * across * R * 1.2;
    if (bx < area.x + 6 || bx > area.x + area.w - 6 || by < area.y + 6 || by > area.y + area.h - 6) continue;
    line(c, [[bx, by], pol(bx, by, 18, dir)], 'rgba(95,214,255,.28)', 2);
  }
  // route
  line(c, [[cx, base], [cx, area.y + 24]], COL.green, 3, { dash: [10, 8], off: -tk * 20 });
  pill(c, `route ${ang(g.Rv)}`, cx + 10, area.y + 34, { col: COL.green, size: 12 });
  // vent : flèche qui arrive d'un côté
  const O = [cx, area.cy + 10];
  if (hide) {
    pill(c, 'vent : ?', cx + R * 0.55, area.y + 60, { col: COL.cyan, size: 13 });
    plane(c, cx, base - 60, scr(-g.X * 2), 2.2, '#fff');
    line(c, [[cx, base - 60], pol(cx, base - 60, R * 0.7, -g.X * 2)], 'rgba(255,255,255,.7)', 2, { dash: [5, 5] });
    pill(c, `cap ${ang(g.Cv)}`, ...pol(cx, base - 60, R * 0.72, -g.X * 2), { col: '#fff', size: 12, al: 'center' });
    return;
  }
  const wFrom = pol(O[0], O[1], R * 0.95, th);
  arrow(c, wFrom[0], wFrom[1], ...pol(O[0], O[1], R * 0.32, th), COL.cyan, 4);
  pill(c, `vent du ${ang(g.W)} · ${fr(g.Vw, 0)} kt`, wFrom[0] + (th > 0 ? -10 : 10), wFrom[1] - 18, { col: COL.cyan, size: 12, al: th > 0 ? 'right' : 'left' });
  arc(c, O[0], O[1], R * 0.24, scr(0), scr(th), COL.cyan, 2.5, { a: 0.9 });
  pill(c, `θ ${th > 0 ? '+' : '−'}${fr(Math.abs(th), 0)}°`, ...pol(O[0], O[1], R * 0.24 + 22, th / 2), { col: COL.cyan, size: 11, al: 'center' });
  // décomposition
  if (step >= 1) {
    const a = fade(tk, 0.7, step === 1 ? 0.2 : 0);
    const k = R * 0.6 / Math.max(g.Vw, 10);
    const vtL = Math.sign(th) * g.Vt * k, veL = -g.Ve * k; // Ve<0 (face) -> la flèche descend
    const P0 = [cx + R * 0.75 * Math.sign(th || 1), area.y + area.h * 0.38];
    arrow(c, P0[0], P0[1], P0[0] - vtL, P0[1], COL.pink, 4, { a });
    pill(c, `Vt ${fr(g.Vt, 1)} kt`, P0[0] - vtL / 2, P0[1] - 20, { col: COL.pink, size: 12, al: 'center', a });
    const P1 = [cx - R * 0.75 * Math.sign(th || 1), area.y + area.h * 0.3];
    arrow(c, P1[0], P1[1], P1[0], P1[1] + veL, COL.amber, 4, { a });
    pill(c, `Ve ${g.Ve < 0 ? '−' : '+'}${fr(Math.abs(g.Ve), 1)} kt ${g.Ve < 0 ? '(face)' : '(arrière)'}`, P1[0] + 10, P1[1] + veL / 2, { col: COL.amber, size: 12, a });
  }
  // avion en crabe
  const Kx = 2;
  const nose = step >= 2 ? -g.X * Kx * fade(tk, 1, 0.1) + (step > 2 ? 0 : 0) : 0;
  const fly = (tk * 0.12) % 1;
  const py = base - 30 - fly * (area.h * 0.55);
  plane(c, cx, py, scr(step >= 2 ? -g.X * Kx : 0), 2.2, '#fff');
  if (step >= 2) {
    arc(c, cx, py, 46, scr(0), scr(-g.X * Kx), COL.amber, 3);
    pill(c, `X ${g.X > 0 ? '+' : '−'}${fr(Math.abs(g.X), 1)}°`, cx + (g.X > 0 ? -60 : 16), py - 54, { col: COL.amber, size: 12, al: g.X > 0 ? 'right' : 'left' });
    line(c, [[cx, py], pol(cx, py, R * 0.7, -g.X * Kx)], 'rgba(255,255,255,.7)', 2, { dash: [5, 5] });
  }
  if (step >= 3) {
    box(c, area.x + 14, area.y + area.h - 92, 220, 78, { a: 0.92 });
    txt(c, `Cv = ${ang(g.Cv)}`, area.x + 28, area.y + area.h - 70, { size: 15, col: '#fff', sh: false });
    txt(c, `Vs = ${fr(g.Vs, 0)} kt`, area.x + 28, area.y + area.h - 46, { size: 15, col: COL.green, sh: false });
    txt(c, `Fb = ${fr(g.Fb, 2)} · Vp ${g.Vp} kt`, area.x + 28, area.y + area.h - 24, { size: 12, col: COL.dim, sh: false });
  }
  if (step >= 4 && g.D) {
    const T = g.D / g.Vs * 60;
    pill(c, `${g.D} NM ÷ ${fr(g.Vs, 0)} kt × 60 = ${fr(T, 1)} min`, area.x + area.w - 14, area.y + 30, { col: COL.violet, size: 12, al: 'right' });
  }
  txt(c, 'dérive agrandie ×2 · vue « route en haut »', area.x + area.w - 12, area.y + area.h - 12, { size: 11, col: COL.dim, al: 'right', w: 600 });
}

// ======================================================================= cartes
function sheet(c, x, y, w, h) {
  box(c, x, y, w, h, { bg: 'rgba(232,226,204,.95)', col: 'rgba(80,70,40,.6)', r: 6 });
}
export function chartScene(c, area, cur) {
  const ex = cur.ex, g = ex.g, sc = cur.sc || {}, tk = cur.tk || 0, ph = sc.ph;
  const st = cur.mode === 'statement';
  if (g.kind === 'ruler') {
    const w = Math.min(area.w - 40, 520), h = Math.min(area.h - 60, 300), x = area.cx - w / 2, y = area.cy - h / 2;
    sheet(c, x, y, w, h);
    // relief stylisé
    c.save(); rr(c, x, y, w, h, 6); c.clip();
    for (let i = 0; i < 9; i++) { c.beginPath(); c.ellipse(x + w * ((i * 0.37) % 1), y + h * ((i * 0.61) % 1), 60 + i * 9, 30 + i * 5, i, 0, Math.PI * 2); c.fillStyle = `rgba(${150 + i * 8},${170 - i * 4},${110},.18)`; c.fill(); }
    c.restore();
    const cm = g.cm || 1, pxcm = Math.min((w - 80) / Math.max(cm, 1), 38);
    const L = cm * pxcm, ax = area.cx - L / 2, ay = area.cy + 10;
    dot(c, ax, ay, 6, COL.red, { ring: '#000' }); dot(c, ax + L * ease(st ? 1 : fade(tk, 1.2)), ay, 6, COL.red, { ring: '#000' });
    line(c, [[ax, ay], [ax + L * ease(st ? 1 : fade(tk, 1.2)), ay]], '#c0392b', 3);
    // règle
    const ry = ay + 26;
    c.fillStyle = 'rgba(255,255,255,.9)'; c.fillRect(ax - 6, ry - 2, L + 12, 22);
    for (let i = 0; i <= Math.floor(cm * 10); i++) { const xx = ax + i * pxcm / 10; line(c, [[xx, ry - 2], [xx, ry + (i % 10 === 0 ? 12 : i % 5 === 0 ? 8 : 5)]], '#222', 1); if (i % 10 === 0 && pxcm > 16) txt(c, String(i / 10), xx, ry + 16, { size: 9, col: '#222', al: 'center', sh: false }); }
    pill(c, `${frs(cm, 1)} cm sur la carte`, area.cx, ay - 26, { col: '#7a2a1f', bg: 'rgba(255,255,255,.9)', size: 12, al: 'center' });
    if (!st) {
      const a = fade(tk, 0.6, 0.6);
      const den = g.den || (g.km * 100000 / cm);
      pill(c, `× ${fr(den)} → ${frs(g.km, 2)} km${sc.nm ? ` → ${fr(sc.nm, 1)} NM` : ''}`, area.cx, y + h - 26, { col: '#1d4f91', bg: 'rgba(255,255,255,.92)', size: 13, al: 'center', a });
    }
    return;
  }
  if (g.kind === 'merc') {
    const w = Math.min(area.w - 40, 420), h = Math.min(area.h - 40, 360), x = area.cx - w / 2, y = area.cy - h / 2;
    sheet(c, x, y, w, h);
    const yM = (lat) => Math.log(Math.tan(Math.PI / 4 + lat * D2R / 2));
    const top = yM(78), sY = (lat) => y + h - 18 - (yM(lat) / top) * (h - 36);
    for (let l = 0; l <= 75; l += 15) { line(c, [[x + 8, sY(l)], [x + w - 8, sY(l)]], l === 0 ? '#1d6fb8' : 'rgba(40,40,40,.35)', l === 0 ? 2 : 1); txt(c, `${l}°`, x + 12, sY(l) - 8, { size: 10, col: '#333', sh: false }); }
    const cols = 6; for (let i = 0; i <= cols; i++) line(c, [[x + 8 + i * (w - 16) / cols, y + 10], [x + 8 + i * (w - 16) / cols, y + h - 10]], 'rgba(40,40,40,.35)', 1);
    // même carré réel : à l'équateur et à L
    const L = g.L || sc.L || 60, s0 = 22, k = 1 / Math.cos(L * D2R);
    const a = st ? 1 : fade(tk, 0.8);
    c.fillStyle = 'rgba(29,111,184,.55)'; c.fillRect(x + w * 0.3, sY(0) - s0 - 2, s0, s0);
    txt(c, 'à l\'équateur', x + w * 0.3 + s0 + 6, sY(0) - s0 / 2 - 2, { size: 11, col: '#1d4f91', sh: false });
    if (st && g.hideL) { txt(c, 'latitude cherchée : ?', x + w * 0.55, y + h * 0.35, { size: 14, col: '#7a2a1f', sh: false }); pill(c, 'Mercator : la carte grossit en 1 / cos L', area.cx, y - 14 > area.y ? y - 14 : y + 14, { col: COL.amber, size: 12, al: 'center' }); return; }
    const sL = s0 * Math.min(k, 6) * ease(a);
    c.fillStyle = 'rgba(192,57,43,.55)'; c.fillRect(x + w * 0.55, sY(L) - sL / 2, sL, sL);
    line(c, [[x + 8, sY(L)], [x + w - 8, sY(L)]], '#c0392b', 2);
    txt(c, `${frs(L, 1)}° : ×${frs(k, 2)}`, x + w * 0.55 + sL + 8, sY(L), { size: 12, col: '#7a2a1f', sh: false });
    pill(c, 'Mercator : la carte grossit en 1 / cos L', area.cx, y - 14 > area.y ? y - 14 : y + 14, { col: COL.amber, size: 12, al: 'center' });
    return;
  }
  if (g.kind === 'quad') {
    const L = g.L, hh = Math.min(area.h - 90, 300), ww = hh * Math.cos(L * D2R), x = area.cx - ww / 2, y = area.cy - hh / 2;
    sheet(c, x - 30, y - 30, ww + 60, hh + 60);
    const a = st ? 1 : fade(tk, 0.8);
    c.strokeStyle = '#c0392b'; c.lineWidth = 3; c.strokeRect(x, y, ww, hh * ease(a) || 1);
    txt(c, `30' de latitude = 30 NM`, x - 38, y + hh / 2, { size: 12, col: COL.amber, al: 'right' });
    txt(c, `30' de longitude = 30 × cos ${frs(L, 1)}° = ${fr(30 * Math.cos(L * D2R), 1)} NM`, area.cx, y + hh + 16, { size: 12, col: '#7a2a1f', al: 'center', sh: false });
    txt(c, `N ${dm(L * 60, 0)}`, x + ww + 8, y + hh, { size: 11, col: '#333', sh: false });
    txt(c, `N ${dm(L * 60 + 30, 0)}`, x + ww + 8, y, { size: 11, col: '#333', sh: false });
    return;
  }
  if (g.kind === 'lambert' || g.kind === 'terr') {
    const north = g.north !== false, east = g.east;
    const K = g.kind === 'terr' ? Math.sin((g.Lm || 45) * D2R) : g.K;
    // éventail de méridiens issus d'un sommet
    const ax = area.cx, ay = north ? area.y - area.h * 0.55 : area.y + area.h * 1.55;
    const Rm = Math.hypot(area.w, area.h) * 0.75;
    const dG = g.dG || 20, th = dG * K;
    const n = 7, spread = th * 1.7;
    for (let i = 0; i < n; i++) {
      const a = (-spread / 2 + spread * i / (n - 1)) * D2R;
      const ex2 = ax + Math.sin(a) * Rm * 1.6, ey2 = ay + (north ? 1 : -1) * Math.cos(a) * Rm * 1.6;
      line(c, [[ax, ay], [ex2, ey2]], 'rgba(255,255,255,.22)', 1);
    }
    for (let k = 0; k < 5; k++) {
      const r = Rm * (0.75 + k * 0.12);
      c.beginPath();
      if (north) c.arc(ax, ay, r, Math.PI / 2 - spread * D2R, Math.PI / 2 + spread * D2R);
      else c.arc(ax, ay, r, -Math.PI / 2 - spread * D2R, -Math.PI / 2 + spread * D2R);
      c.strokeStyle = 'rgba(95,214,255,.22)'; c.lineWidth = 1; c.stroke();
    }
    // A et B sur deux méridiens écartés de θ
    const r0 = Rm * 0.98;
    const aA = (east ? -th / 2 : th / 2) * D2R, aB = (east ? th / 2 : -th / 2) * D2R;
    const A = [ax + Math.sin(aA) * r0 * (north ? 1 : 1), ay + (north ? 1 : -1) * Math.cos(aA) * r0];
    const B = [ax + Math.sin(aB) * r0, ay + (north ? 1 : -1) * Math.cos(aB) * r0];
    const prog = st ? 0.25 : ease(fade(tk, 1.6));
    line(c, [A, [A[0] + (B[0] - A[0]) * prog, A[1] + (B[1] - A[1]) * prog]], COL.amber, 4);
    for (const [P, ang0, nm, R] of [[A, aA, 'A', g.RvA], [B, aB, 'B', g.RvB]]) {
      // méridien local (vers le pôle)
      const ux = (ax - P[0]), uy = (ay - P[1]), L = Math.hypot(ux, uy);
      const nl = north ? 1 : -1; // le nord est vers le sommet du cône (hémisphère N) ou à l'opposé
      line(c, [P, [P[0] + nl * ux / L * 120, P[1] + nl * uy / L * 120]], '#fff', 2.5);
      txt(c, 'N', P[0] + nl * ux / L * 134, P[1] + nl * uy / L * 134, { size: 12, col: '#fff', al: 'center' });
      if (prog > 0.95 || nm === 'A') {
        const aN = Math.atan2(nl * uy, nl * ux), aR = Math.atan2(B[1] - A[1], B[0] - A[0]);
        let d = aR - aN; while (d > Math.PI) d -= 2 * Math.PI; while (d < -Math.PI) d += 2 * Math.PI;
        arc(c, P[0], P[1], 40, aN, aN + d, COL.amber, 2.5, { a: 0.9 });
      }
      dot(c, P[0], P[1], 6, nm === 'A' ? COL.green : COL.pink, { ring: '#fff' });
      pill(c, nm, P[0] + (nm === 'A' ? -26 : 14), P[1] + 18, { col: nm === 'A' ? COL.green : COL.pink, size: 12 });
      if (!st || nm === 'A') pill(c, `Rv ${ang(R)}`, P[0] + (nm === 'A' ? -16 : 16), P[1] - 22, { col: COL.amber, size: 12, al: nm === 'A' ? 'right' : 'left' });
    }
    if (!st) {
      const a = fade(tk, 0.6, 0.8);
      box(c, area.x + 14, area.y + 14, 250, 64, { a: 0.92 * a });
      txt(c, g.kind === 'terr' ? 'θ = ΔG × sin Lm' : 'θ = ΔG × K', area.x + 28, area.y + 34, { size: 15, col: COL.amber, sh: false, a });
      txt(c, `= ${frs(dG, 1)} × ${fr(K, 2)} = ${frs(th, 1)}°`, area.x + 28, area.y + 58, { size: 14, col: '#fff', sh: false, a });
    }
    txt(c, g.kind === 'terr' ? 'méridiens qui convergent vers le pôle · orthodromie ≈ droite' : 'carte Lambert : méridiens droits qui convergent vers le pôle', area.cx, area.y + area.h - 14, { size: 11, col: COL.dim, al: 'center', w: 600 });
    return;
  }
  if (g.kind === 'polar') {
    const R = Math.max(80, W2(area) * 0.38), cx = area.cx, cy = area.cy;
    c.beginPath(); c.arc(cx, cy, R * 1.12, 0, Math.PI * 2); c.fillStyle = 'rgba(12,20,38,.7)'; c.fill();
    for (let k = 1; k <= 3; k++) { c.beginPath(); c.arc(cx, cy, R * k / 3 * 1.1, 0, Math.PI * 2); c.strokeStyle = 'rgba(95,214,255,.22)'; c.lineWidth = 1; c.stroke(); }
    // méridiens : 0° en bas, les longitudes Est tournent dans le sens inverse des aiguilles (vu du pôle Nord)
    const scrLon = (lon) => Math.PI / 2 - lon * D2R;
    for (let l = -180; l < 180; l += 30) { const a = scrLon(l); line(c, [[cx, cy], [cx + Math.cos(a) * R * 1.12, cy + Math.sin(a) * R * 1.12]], l === 0 ? COL.amber : l === -180 ? COL.red : 'rgba(255,255,255,.18)', l === 0 || l === -180 ? 1.8 : 1); }
    txt(c, 'Pôle N', cx, cy - 12, { size: 11, col: '#fff', al: 'center' });
    const pA = [cx + Math.cos(scrLon(g.lonA)) * R, cy + Math.sin(scrLon(g.lonA)) * R];
    const pB = [cx + Math.cos(scrLon(g.lonB)) * R, cy + Math.sin(scrLon(g.lonB)) * R];
    line(c, [[cx, cy], pA], 'rgba(98,227,160,.8)', 2); line(c, [[cx, cy], pB], 'rgba(255,111,200,.8)', 2);
    const prog = st ? 0 : ease(fade(tk, 1.2));
    line(c, [pA, [pA[0] + (pB[0] - pA[0]) * prog, pA[1] + (pB[1] - pA[1]) * prog]], COL.amber, 4);
    dot(c, pA[0], pA[1], 6, COL.green, { ring: '#fff' }); pill(c, `A ${lonS(g.lonA, 0)}`, pA[0] + 10, pA[1] + 16, { col: COL.green, size: 11 });
    dot(c, pB[0], pB[1], 6, COL.pink, { ring: '#fff' }); pill(c, `B ${lonS(g.lonB, 0)}`, pB[0] + 10, pB[1] + 16, { col: COL.pink, size: 11 });
    if (!st && (sc.step ?? 0) >= 1) {
      const a1 = Math.atan2(pA[1] - cy, pA[0] - cx), a2 = Math.atan2(pB[1] - cy, pB[0] - cx);
      arc(c, cx, cy, 34, a1, a1 + n180((a2 - a1) * R2D) * D2R, COL.violet, 3);
      pill(c, `ΔG ${g.dG}°`, cx + 30, cy + 30, { col: COL.violet, size: 12 });
      pill(c, `α ${(180 - g.dG) / 2}°`, pA[0] + (cx - pA[0]) * 0.18, pA[1] + (cy - pA[1]) * 0.18 - 16, { col: COL.amber, size: 11, al: 'center' });
      pill(c, `α ${(180 - g.dG) / 2}°`, pB[0] + (cx - pB[0]) * 0.18, pB[1] + (cy - pB[1]) * 0.18 - 16, { col: COL.amber, size: 11, al: 'center' });
    }
    if (!st && (sc.step ?? 0) >= 2) pill(c, `Rv(A) ${ang(g.RvA)}`, pA[0] - 10, pA[1] - 22, { col: COL.amber, size: 12, al: 'right' });
    if (!st && (sc.step ?? 0) >= 3) pill(c, `Rv(B) ${ang(g.RvB)}`, pB[0] + 10, pB[1] - 22, { col: COL.amber, size: 12 });
    txt(c, 'stéréographique polaire : K = 1, θ = ΔG', cx, area.y + area.h - 12, { size: 11, col: COL.dim, al: 'center', w: 600 });
  }
}

// ======================================================================= temps
export function timeScene(c, area, cur) {
  const g = cur.ex.g, sc = cur.sc || {}, tk = cur.tk || 0, st = cur.mode === 'statement';
  if (g.kind === 'earth' || sc.ph === 'earth') {
    const R = Math.max(70, W2(area) * 0.3), cx = area.cx + R * 0.25, cy = area.cy;
    // Soleil à gauche
    const sx = area.x + 40, sy = cy;
    for (let i = 0; i < 8; i++) { const yy = cy - R + i * R * 2 / 7; line(c, [[sx + 30, yy], [cx - R - 14, yy]], 'rgba(255,195,92,.25)', 2, { dash: [8, 8], off: -tk * 40 }); }
    dot(c, sx, sy, 22, COL.amber, { glow: 40 });
    c.beginPath(); c.arc(cx, cy, R, 0, Math.PI * 2); c.fillStyle = '#1b3b6f'; c.fill();
    c.beginPath(); c.arc(cx, cy, R, Math.PI / 2, -Math.PI / 2); c.fillStyle = 'rgba(255,214,140,.25)'; c.fill();
    const rot = tk * 6; // la Terre tourne d'ouest en est : sens inverse des aiguilles vu du pôle Nord
    const scrLon = (lon) => (180 - lon - rot) * D2R; // Greenwich face au Soleil au départ
    for (let l = -180; l < 180; l += 30) { const a = scrLon(l); line(c, [[cx, cy], [cx + Math.cos(a) * R, cy + Math.sin(a) * R]], l === 0 ? COL.amber : 'rgba(255,255,255,.2)', l === 0 ? 2.5 : 1); }
    const lon = g.lon ?? sc.lon ?? 0, a = scrLon(lon);
    line(c, [[cx, cy], [cx + Math.cos(a) * R, cy + Math.sin(a) * R]], COL.pink, 3);
    pill(c, `ici ${lonS(lon, 0)}`, cx + Math.cos(a) * R * 0.62, cy + Math.sin(a) * R * 0.62 + (Math.sin(a) >= Math.sin(scrLon(0)) ? 14 : -14), { col: COL.pink, size: 11, al: 'center' });
    pill(c, 'Greenwich', cx + Math.cos(scrLon(0)) * R * 0.62, cy + Math.sin(scrLon(0)) * R * 0.62 + (Math.sin(a) >= Math.sin(scrLon(0)) ? -14 : 14), { col: COL.amber, size: 11, al: 'center' });
    arc(c, cx, cy, R + 34, 0.6, -0.6, '#fff', 2);
    arrow(c, cx + Math.cos(-0.55) * (R + 34), cy + Math.sin(-0.55) * (R + 34), cx + Math.cos(-0.78) * (R + 34), cy + Math.sin(-0.78) * (R + 34), '#fff', 2.5);
    txt(c, 'vu du pôle Nord : la Terre tourne vers l\'Est', cx, cy + R + 54, { size: 12, col: COL.dim, al: 'center', w: 600 });
    if (!st) pill(c, lon > 0 ? 'Est : le Soleil passe AVANT Greenwich → en avance' : 'Ouest : le Soleil passe APRÈS Greenwich → en retard', area.cx, area.y + 24, { col: lon > 0 ? COL.green : COL.red, size: 12, al: 'center' });
    pill(c, '1° = 4 min · 15° = 1 h', area.x + area.w - 14, area.y + area.h - 22, { col: COL.amber, size: 12, al: 'right' });
    return;
  }
  if (g.kind === 'time') {
    const step = st ? -1 : (sc.step ?? 0);
    const t0 = Math.min(g.csG, g.csZ) - 40, t1 = Math.max(g.night, g.csG) + 40;
    const x0 = area.x + 30, x1 = area.x + area.w - 30, X = (m) => x0 + (m - t0) / (t1 - t0) * (x1 - x0);
    const rows = [['LMT', g.csG, COL.amber, 0], ['Z', g.csZ, COL.cyan, 1], ['locale', g.csLoc, COL.green, 2], ['nuit aéro', g.night, COL.violet, 3]];
    const y0 = area.y + 50, dy = Math.min(70, (area.h - 90) / 4);
    for (const [n, m, col, k] of rows) {
      const y = y0 + k * dy;
      line(c, [[x0, y], [x1, y]], 'rgba(255,255,255,.18)', 1);
      for (let mm = Math.ceil(t0 / 30) * 30; mm <= t1; mm += 30) { line(c, [[X(mm), y - 4], [X(mm), y + 4]], 'rgba(255,255,255,.3)', 1); if (mm % 60 === 0) txt(c, hm(mm), X(mm), y + 14, { size: 10, col: COL.dim, al: 'center', sh: false, w: 600 }); }
      txt(c, n, x0, y - 16, { size: 12, col, w: 800 });
      if (k <= step || (st && k === 0)) {
        const a = k === step ? fade(tk, 0.6) : 1;
        dot(c, X(m), y, 7, col, { glow: 14, a });
        pill(c, hm(m), X(m), y - 18, { col, size: 12, al: 'center', a });
        if (k >= 1 && k <= step) arrow(c, X(rows[k - 1][1]), y - dy + 8, X(m), y - 8, 'rgba(255,255,255,.5)', 2, { a });
      }
    }
    if (step >= 3) { c.fillStyle = 'rgba(30,30,80,.35)'; c.fillRect(X(g.night), y0 + 3 * dy - 10, x1 - X(g.night), 20); }
    return;
  }
  // fuseaux : trois lignes alignées sur le même instant
  const step = st ? -1 : (sc.step ?? 0);
  const rows = [[`A (${g.a >= 0 ? 'UTC+' + g.a : 'UTC−' + -g.a})`, g.a * 60, COL.green], ['Z', 0, COL.cyan], [`B (${g.b >= 0 ? 'UTC+' + g.b : 'UTC−' + -g.b})`, g.b * 60, COL.pink]];
  const x0 = area.x + 26, x1 = area.x + area.w - 26, y0 = area.y + 60, dy = Math.min(90, (area.h - 110) / 2.4);
  const T0 = g.depZ - 60, T1 = g.arrZ + 60, X = (m) => x0 + (m - T0) / (T1 - T0) * (x1 - x0);
  const fmt = (m) => { const d = Math.floor(Math.round(m) / 1440); return hm(m) + (d > 0 ? ` (J+${d})` : d < 0 ? ` (J${d})` : ''); };
  rows.forEach(([n, off, col], k) => {
    const y = y0 + k * dy;
    line(c, [[x0, y], [x1, y]], 'rgba(255,255,255,.2)', 1.5);
    txt(c, n, x0, y - 18, { size: 12, col, w: 800 });
    const showDep = k === 0 || step >= 0, showArr = (k === 1 && step >= 1) || (k === 2 && step >= 2);
    if (showDep && (k !== 2 || step >= 2)) { dot(c, X(g.depZ), y, 6, col); pill(c, fmt(g.depZ + off), X(g.depZ), y + 18, { col, size: 11, al: 'center' }); }
    if (showArr) { dot(c, X(g.arrZ), y, 6, col); pill(c, fmt(g.arrZ + off), X(g.arrZ), y + 18, { col, size: 11, al: 'center' }); }
  });
  line(c, [[X(g.depZ), y0 - 30], [X(g.depZ), y0 + 2 * dy + 30]], 'rgba(255,255,255,.25)', 1, { dash: [4, 4] });
  txt(c, 'décollage', X(g.depZ), y0 - 38, { size: 11, col: COL.dim, al: 'center' });
  if (step >= 1) {
    const p = ease(fade(tk, 1.5));
    line(c, [[X(g.depZ), y0 + dy], [X(g.depZ) + (X(g.arrZ) - X(g.depZ)) * p, y0 + dy]], COL.amber, 4);
    plane(c, X(g.depZ) + (X(g.arrZ) - X(g.depZ)) * p, y0 + dy - 14, 0, 1, '#fff');
    line(c, [[X(g.arrZ), y0 - 30], [X(g.arrZ), y0 + 2 * dy + 30]], 'rgba(255,255,255,.25)', 1, { dash: [4, 4] });
    txt(c, 'arrivée', X(g.arrZ), y0 - 38, { size: 11, col: COL.dim, al: 'center' });
  }
  txt(c, 'un même instant = une colonne : seules les étiquettes changent', area.cx, area.y + area.h - 14, { size: 11, col: COL.dim, al: 'center', w: 600 });
}

// ======================================================================= Zsécu
export function zsecuScene(c, area, cur) {
  const g = cur.ex.g, sc = cur.sc || {}, tk = cur.tk || 0, ph = sc.ph || 'statement';
  const st = cur.mode === 'statement';
  const prof = ph === 'prof';
  const mh = prof ? area.h * 0.62 : area.h - 20;
  const s = Math.min((area.w - 30) / g.W, (mh - 20) / g.H), ox = area.cx - g.W * s / 2, oy = area.y + 10 + (mh - g.H * s) / 2;
  const M = (p) => [ox + p.x * s, oy + p.y * s];
  // fond de carte
  box(c, ox, oy, g.W * s, g.H * s, { bg: g.mont ? 'rgba(206,196,168,.95)' : 'rgba(214,226,190,.95)', col: 'rgba(60,60,40,.5)', r: 6 });
  c.save(); rr(c, ox, oy, g.W * s, g.H * s, 6); c.clip();
  for (const f of g.feats) { c.beginPath(); c.arc(...M(f), (f.z / 400 + 3) * s, 0, Math.PI * 2); c.fillStyle = `rgba(150,110,60,${Math.min(0.25, f.z / 20000)})`; c.fill(); }
  // couloir
  if (!st && ph !== 'statement') {
    const a = ph === 'corr' ? fade(tk, 0.8) : 1;
    c.globalAlpha = 0.35 * a; c.lineCap = 'round';
    c.beginPath(); c.moveTo(...M(g.A)); c.lineTo(...M(g.B)); c.strokeStyle = '#3a7bd5'; c.lineWidth = 10 * s; c.stroke();
    c.globalAlpha = 1;
    // bords du couloir
    const dx = g.B.x - g.A.x, dy = g.B.y - g.A.y, L = Math.hypot(dx, dy), nx = -dy / L * 5, ny = dx / L * 5;
    for (const k of [-1, 1]) line(c, [M({ x: g.A.x + nx * k, y: g.A.y + ny * k }), M({ x: g.B.x + nx * k, y: g.B.y + ny * k })], '#1d4f91', 1.5, { dash: [6, 5], a });
    pill(c, '5 NM', ...M({ x: g.A.x + dx * 0.15 + nx, y: g.A.y + dy * 0.15 + ny - 1.5 }), { col: '#1d4f91', bg: 'rgba(255,255,255,.9)', size: 10, al: 'center', a });
  }
  c.restore();
  // route
  line(c, [M(g.A), M(g.B)], '#c0392b', 3);
  dot(c, ...M(g.A), 6, '#c0392b', { ring: '#fff' }); txt(c, 'A', M(g.A)[0] - 14, M(g.A)[1], { size: 14, col: '#7a2a1f', sh: false, w: 900 });
  dot(c, ...M(g.B), 6, '#c0392b', { ring: '#fff' }); txt(c, 'B', M(g.B)[0] + 10, M(g.B)[1], { size: 14, col: '#7a2a1f', sh: false, w: 900 });
  // points
  for (const f of g.feats) {
    const [x, y] = M(f);
    const out = !st && ph !== 'statement' && ph !== 'corr' && !f.inC;
    const isTop = !st && (ph === 'max' || ph === 'prof') && f === g.top;
    const a = out ? 0.28 : 1;
    if (f.kind === 'peak') {
      c.globalAlpha = a; c.beginPath(); c.moveTo(x, y - 7); c.lineTo(x - 6, y + 4); c.lineTo(x + 6, y + 4); c.closePath(); c.fillStyle = '#5b3a1a'; c.fill(); c.globalAlpha = 1;
      txt(c, fr(f.z), x + 8, y - 6, { size: 11, col: '#3b2610', sh: false, a, w: 800 });
    } else {
      line(c, [[x, y + 5], [x, y - 9]], '#1d4f91', 2.5, { a }); line(c, [[x - 5, y + 5], [x + 5, y + 5]], '#1d4f91', 2.5, { a });
      txt(c, `${fr(f.z)} (${f.agl})`, x + 8, y - 6, { size: 11, col: '#10305e', sh: false, a, w: 800 });
    }
    if (isTop) dot(c, x, y - 1, 14 + 4 * Math.sin(tk * 5), 'rgba(255,195,92,.0)', { ring: COL.amber });
  }
  // profil
  if (prof) {
    const py = area.y + mh + 8, ph2 = area.h - mh - 16;
    box(c, area.x + 14, py, area.w - 28, ph2, { a: 0.95 });
    const zmax = g.Zr * 1.08, Y = (z) => py + ph2 - 12 - z / zmax * (ph2 - 24);
    const x0 = area.x + 30, x1 = area.x + area.w - 40;
    // relief schématique le long de la route
    c.beginPath(); c.moveTo(x0, Y(0));
    for (let i = 0; i <= 40; i++) { const u = i / 40; const z = g.Zmax * (0.35 + 0.65 * Math.exp(-Math.pow((u - 0.55) * 4, 2))) * (0.9 + 0.1 * Math.sin(u * 17)); c.lineTo(x0 + (x1 - x0) * u, Y(Math.min(z, g.Zmax))); }
    c.lineTo(x1, Y(0)); c.closePath(); c.fillStyle = 'rgba(150,110,60,.6)'; c.fill();
    const a = fade(tk, 0.8);
    line(c, [[x0, Y(g.Zmax)], [x1, Y(g.Zmax)]], COL.amber, 2, { dash: [5, 4] });
    txt(c, `plus haut : ${fr(g.Zmax)} ft`, x0 + 6, Y(g.Zmax) + 12, { size: 11, col: COL.amber });
    arrow(c, x1 - 20, Y(g.Zmax), x1 - 20, Y(g.Zmax) + (Y(g.Zs) - Y(g.Zmax)) * ease(a), COL.green, 3);
    txt(c, '+ 1 500 ft', x1 - 26, (Y(g.Zmax) + Y(g.Zs)) / 2, { size: 11, col: COL.green, al: 'right' });
    line(c, [[x0, Y(g.Zs)], [x1, Y(g.Zs)]], COL.green, 2.5, { a });
    pill(c, `Zsécu ${fr(g.Zs)} ft`, x0 + 6, Y(g.Zs) - 12, { col: COL.green, size: 12, a });
  }
}

// ======================================================================= conversions
export function convScene(c, area, cur) {
  const tk = cur.tk || 0;
  const cx = area.cx, y = area.cy - 60;
  const w = Math.min(area.w - 40, 460);
  // 1 NM contre 1 km
  const L = w * 0.8, x0 = cx - L / 2;
  line(c, [[x0, y], [x0 + L, y]], COL.amber, 6);
  txt(c, '1 NM = 1 852 m', x0, y - 18, { size: 14, col: COL.amber });
  line(c, [[x0, y + 30], [x0 + L / 1.852, y + 30]], COL.cyan, 6);
  txt(c, '1 km', x0, y + 48, { size: 14, col: COL.cyan });
  const p = (tk * 0.4) % 1;
  plane(c, x0 + L * p, y - 34, 0, 1, '#fff', 0.9);
  const items = ["1' de latitude = 1 NM", '1 ft = 0,3048 m · 1 m = 3,28 ft', 'FL 100 = 10 000 ft ≈ 3 048 m', '60" = 1\' · 60\' = 1°', 'MGRS : 4 / 6 / 8 / 10 chiffres = 1 km / 100 m / 10 m / 1 m'];
  items.forEach((s, i) => pill(c, s, cx, y + 96 + i * 30, { col: [COL.green, COL.pink, COL.violet, COL.amber, COL.cyan][i], size: 12, al: 'center' }));
}

// ======================================================================= profil de descente
export function profileScene(c, area, cur) {
  const g = cur.ex.g, sc = cur.sc || {}, tk = cur.tk || 0;
  const step = cur.mode === 'statement' ? -1 : (sc.step ?? 0);
  const x0 = area.x + 24, x1 = area.x + area.w - 24, yT = area.y + Math.max(70, area.h * 0.18), yB = area.y + area.h - Math.max(80, area.h * 0.22);
  const xT = x0 + (x1 - x0) * 0.2, xE = x1 - (x1 - x0) * 0.14;
  line(c, [[x0, yB + 46], [x1, yB + 46]], 'rgba(255,255,255,.2)', 2);
  txt(c, 'sol', x0, yB + 64, { size: 11, col: COL.dim, w: 600 });
  line(c, [[x0, yT], [xT, yT]], '#fff', 3);
  txt(c, `FL${g.F1}`, x0, yT - 16, { size: 15, col: '#fff' });
  line(c, [[xT, yT], [xE, yB]], COL.violet, 4, step < 1 ? { dash: [9, 8], off: -tk * 16 } : {});
  line(c, [[xE, yB], [x1, yB]], '#fff', 3);
  txt(c, `FL${g.F2}`, x1, yB + 24, { size: 15, col: '#fff', al: 'right' });
  const mx = (xT + xE) / 2, my = (yT + yB) / 2;
  pill(c, `pente ${frs(g.p, 1)}°`, mx + 16, my - 14, { col: COL.violet, size: 12 });
  const u = (tk * 0.09) % 1, ang0 = Math.atan2(yB - yT, xE - xT);
  plane(c, xT + (xE - xT) * u, yT + (yB - yT) * u, ang0, 1.5, '#fff');
  if (step >= 1) {
    const a = fade(tk, 0.6);
    dot(c, xT, yT, 7, COL.amber, { a });
    pill(c, 'TOD', xT, yT - 30, { col: COL.amber, size: 13, al: 'center', a });
    const y = yB + 26;
    line(c, [[xT, yT + 12], [xT, y + 6]], 'rgba(255,200,90,.6)', 1.5, { dash: [4, 4], a });
    arrow(c, mx, y, xT + 2, y, COL.amber, 2.5, { a }); arrow(c, mx, y, xE - 2, y, COL.amber, 2.5, { a });
    pill(c, `${fr(g.D, 1)} NM`, mx, y - 1, { col: COL.amber, size: 13, al: 'center', a });
  }
  if (step >= 2) {
    const a = fade(tk, 0.6), x = Math.min(x1 - 30, xE + 34);
    arrow(c, x, yT + 20, x, yT + 20 + (yB - yT) * 0.45 * a, COL.cyan, 3);
    pill(c, `Vz ${fr(g.Vz)} ft/min`, x - 8, yT + 8, { col: COL.cyan, size: 12, al: 'right' });
  }
  if (step >= 3 && g.t) pill(c, `durée ${fr(g.t, 1)} min`, x1, area.y + 26, { col: COL.green, size: 12, al: 'right' });
  if (step >= 4 && g.frac) {
    const fx = xT + (xE - xT) * g.frac, fy = yT + (yB - yT) * g.frac;
    dot(c, fx, fy, 7, COL.green);
    line(c, [[fx, fy], [x0 + 40, fy]], 'rgba(98,227,160,.6)', 1.5, { dash: [5, 5] });
    pill(c, `${g.fracTxt} → FL${fr(g.FLx, 0)}`, x0 + 36, fy - 2, { col: COL.green, size: 12 });
  }
}
