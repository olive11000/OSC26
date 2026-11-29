// Dessin des exercices « Terre » sur le globe : trajets, points, compteurs, encart du cosinus
import { COL, txt, pill, box, line, arrow, dot, plane, arc, tw } from './draw.js';
import { D2R, R2D, ease, easeOut, clamp, latS, lonS, fr, frs, dm, nlon, ang, n360, cosd, sind } from './util.js';

// ---------------------------------------------------------------- géométrie
export function pathOf(g, n = 160) {
  const pts = [];
  if (g.path === 'mer') {
    for (let i = 0; i <= n; i++) { const s = i / n; pts.push([g.A[0] + (g.B[0] - g.A[0]) * s, g.A[1]]); }
  } else if (g.path === 'par') {
    const sd = g.dir === 270 ? -1 : 1, span = (g.dG || 0) / 60;
    for (let i = 0; i <= n; i++) { const s = i / n; pts.push([g.A[0], g.A[1] + sd * span * s]); }
  } else if (g.path === 'gc') {
    const s0 = g.start === 'node' ? -90 : 0, span = (g.frac || 0.25) * 360;
    for (let i = 0; i <= n; i++) pts.push(gcPt(g, s0 + span * i / n));
  }
  return pts;
}
// point du grand cercle à l'arc s (degrés) du vertex g.gc, dans le sens de parcours
export function gcPt(g, s) {
  const Lv = g.gc.lat, sd = g.west ? -1 : 1;
  const lat = Math.asin(Math.sin(Lv * D2R) * Math.cos(s * D2R)) * R2D;
  const dl = Math.atan2(Math.sin(s * D2R), Math.cos(s * D2R) * Math.cos(Lv * D2R)) * R2D;
  return [lat, g.gc.lon + sd * dl];
}
const bearing = (p1, p2) => {
  const f1 = p1[0] * D2R, f2 = p2[0] * D2R, dl = (p2[1] - p1[1]) * D2R;
  return n360(Math.atan2(Math.sin(dl) * Math.cos(f2), Math.cos(f1) * Math.sin(f2) - Math.sin(f1) * Math.cos(f2) * Math.cos(dl)) * R2D);
};
function midOf(pts) {
  // milieu en 3D (moyenne des vecteurs) pour viser la caméra
  let x = 0, y = 0, z = 0;
  for (const p of pts) { const c = Math.cos(p[0] * D2R); x += c * Math.cos(p[1] * D2R); y += Math.sin(p[0] * D2R); z += c * Math.sin(p[1] * D2R); }
  const r = Math.hypot(x, y, z) || 1;
  return [Math.asin(y / r) * R2D, Math.atan2(z, x) * R2D];
}
const arcLen = (pts) => { let s = 0; for (let i = 1; i < pts.length; i++) { const a = pts[i - 1], b = pts[i]; s += Math.hypot(b[0] - a[0], (b[1] - a[1]) * Math.cos(a[0] * D2R)); } return s; };

// ---------------------------------------------------------------- tracés projetés
function poly(c, G, pts, col, w, o = {}) {
  let run = [];
  const flush = () => { if (run.length > 1) line(c, run, col, w, o); run = []; };
  for (const p of pts) {
    const q = G.P(p[0], p[1], o.r || 1.002);
    if (q.vis) run.push([q.x, q.y]); else flush();
  }
  flush();
}
const latLine = (lat, a = -180, b = 180, st = 3) => { const p = []; for (let l = a; l <= b + 1e-6; l += st) p.push([lat, l]); return p; };
const lonLine = (lon, a = -90, b = 90, st = 3) => { const p = []; for (let l = a; l <= b + 1e-6; l += st) p.push([l, lon]); return p; };
function labelOn(c, G, pts, s, col, o = {}) {
  // pose une étiquette sur le premier point visible proche du centre de la vue
  let best = null, bd = 1e9;
  const d = G.disk();
  for (const p of pts) {
    const q = G.P(p[0], p[1]);
    if (!q.vis) continue;
    const dd = Math.hypot(q.x - d.x - (o.dx || 0) * d.r, q.y - d.y - (o.dy || 0) * d.r);
    if (dd < bd) { bd = dd; best = q; }
  }
  if (best) pill(c, s, best.x + (o.ox || 8), best.y + (o.oy || -12), { col, size: 11, a: o.a ?? 0.92 });
}

function glow(c, G) {
  const d = G.disk();
  if (!(d.r > 0) || !isFinite(d.x) || !isFinite(d.y)) return;
  const gr = c.createRadialGradient(d.x, d.y, d.r * 0.97, d.x, d.y, d.r * 1.13);
  gr.addColorStop(0, 'rgba(110,170,255,.42)'); gr.addColorStop(0.35, 'rgba(90,150,255,.16)'); gr.addColorStop(1, 'rgba(90,150,255,0)');
  c.fillStyle = gr; c.beginPath(); c.arc(d.x, d.y, d.r * 1.13, 0, Math.PI * 2); c.arc(d.x, d.y, d.r * 0.97, 0, Math.PI * 2, true); c.fill('evenodd');
}
function grid(c, G, hi = {}) {
  glow(c, G);
  for (let lat = -75; lat <= 75; lat += 15) if (lat) poly(c, G, latLine(lat), 'rgba(255,255,255,.16)', 1);
  for (let lon = -165; lon <= 180; lon += 15) if (lon && lon !== 180) poly(c, G, lonLine(lon), 'rgba(255,255,255,.16)', 1);
  poly(c, G, latLine(0), COL.cyan, hi.eq ? 3 : 1.6, { a: 0.9 });
  poly(c, G, lonLine(0), COL.amber, hi.gw ? 3.5 : 1.6, { a: 0.95 });
  poly(c, G, lonLine(180), COL.red, hi.am ? 3.5 : 1.6, { a: 0.95, dash: [6, 5] });
  labelOn(c, G, latLine(0), 'Équateur', COL.cyan, { dy: 0.1 });
  labelOn(c, G, lonLine(0, -60, 60), 'Greenwich 000°', COL.amber, { dx: 0, dy: -0.35 });
  labelOn(c, G, lonLine(180, -60, 60), 'Antiméridien 180°', COL.red, { dy: 0.35 });
}

function ptLabel(c, G, p, name, col, sub, a = 1) {
  const q = G.P(p[0], p[1]);
  if (!q.vis) return;
  dot(c, q.x, q.y, 6, col, { glow: 14, ring: '#fff', a });
  const w = pill(c, name, q.x + 10, q.y - 16, { col, size: 13, a });
  if (sub) txt(c, sub, q.x + 14 + w, q.y - 16, { size: 12, w: 700, col: '#fff', a });
}
function hud(c, area, lines, o = {}) {
  if (!lines.length) return;
  const size = 13, lh = 19;
  let w = 0; for (const l of lines) w = Math.max(w, tw(c, l.replace(/\*/g, ''), size, 700));
  const x = area.x + 14, h = lines.length * lh + 14, y = o.top ? area.y + 12 : area.y + area.h - h - 12;
  box(c, x, y, w + 26, h, { a: 0.92 });
  lines.forEach((l, i) => {
    const hot = l.startsWith('*');
    txt(c, hot ? l.slice(1) : l, x + 13, y + 7 + lh / 2 + i * lh, { size, col: hot ? COL.amber : COL.txt, sh: false });
  });
}
function cosInset(c, area, L, a = 1) {
  const W = 220, Hh = 156, x = area.x + area.w - W - 12, y = area.y + 12;
  box(c, x, y, W, Hh, { a: 0.94 * a });
  c.globalAlpha = a;
  const cx = x + 62, cy = y + 86, R = 50;
  c.beginPath(); c.arc(cx, cy, R, 0, Math.PI * 2); c.fillStyle = 'rgba(90,162,255,.15)'; c.fill(); c.strokeStyle = 'rgba(255,255,255,.4)'; c.lineWidth = 1.2; c.stroke();
  line(c, [[cx, cy - R - 6], [cx, cy + R + 6]], 'rgba(255,255,255,.35)', 1, { dash: [3, 3] });
  line(c, [[cx - R, cy], [cx + R, cy]], COL.cyan, 1.5);
  const La = Math.abs(L) * D2R, py = cy - R * Math.sin(La), px = cx + R * Math.cos(La);
  line(c, [[cx - R * Math.cos(La), py], [px, py]], COL.amber, 2.5);
  line(c, [[cx, cy], [px, py]], '#fff', 1.5);
  line(c, [[cx, py], [px, py]], COL.amber, 3.5);
  txt(c, 'R', cx + (px - cx) * 0.45 - 8, cy + (py - cy) * 0.45 + 2, { size: 12, col: '#fff' });
  txt(c, 'r', cx + (px - cx) * 0.5, py - 9, { size: 12, col: COL.amber, al: 'center' });
  c.globalAlpha = 1;
  txt(c, `L = ${frs(Math.abs(L), 1)}°`, x + 124, y + 24, { size: 12.5, col: COL.dim, a });
  txt(c, `r = R × cos L`, x + 124, y + 48, { size: 13, col: COL.amber, a });
  txt(c, `= ${fr(Math.cos(La), 3)} R`, x + 124, y + 68, { size: 13, col: COL.amber, a });
  txt(c, `1' de longitude`, x + 124, y + 100, { size: 12, col: '#fff', a });
  txt(c, `= ${fr(Math.cos(La), 2)} NM`, x + 124, y + 120, { size: 13, col: COL.green, a });
  txt(c, 'parallèle', x + 12, y + 20, { size: 11, col: COL.amber, a });
}

// ---------------------------------------------------------------- scène principale
const P_OF = { statement: 0, start: 0, dist: 0, cos: 0, gc: 0, arc: 0, move: 'anim', cross: 'anim', end: 1, ll: 0 };
export function globeScene(c, G, area, cur, t) {
  const ex = cur.ex, g = ex.g, sc = cur.sc || { ph: 'statement' }, tk = cur.tk || 0;
  const ph = sc.ph || 'statement';
  const pts = pathOf(g);
  const span = Math.max(1, arcLen(pts));
  const zoom = g.path === 'gc' ? 1 : span < 8 ? 1.9 : span < 20 ? 1.55 : span < 45 ? 1.2 : 1;
  // progression de l'avion
  let p = P_OF[ph] === 'anim' ? easeOut(tk / Math.min(4.5, 2 + span / 30)) : (P_OF[ph] ?? 1);
  if (cur.mode === 'statement') p = 0;
  // caméra
  if (cur.mode === 'statement' || ['statement', 'start', 'dist', 'cos', 'll'].includes(ph)) {
    const ahead = pts[Math.min(pts.length - 1, Math.round(pts.length * (g.path === 'gc' ? 0.12 : 0.25)))];
    const m = midOf([g.A, ahead]);
    G.look(m[0], m[1], zoom);
  } else if (g.path === 'gc') {
    const m = midOf(pts.slice(0, Math.max(2, Math.round(pts.length * Math.max(0.5, p)))));
    G.look(m[0] * 0.8, m[1], 1);
  } else {
    const m = midOf(pts);
    G.look(m[0], m[1], zoom);
  }
  const hi = { gw: g.cross === 'gw' && (ph === 'cross' || ph === 'move' || ph === 'end'), am: g.cross === 'am' && (ph === 'cross' || ph === 'move' || ph === 'end'), eq: g.path === 'mer' && ph === 'cross' };
  grid(c, G, hi);

  const show = cur.mode !== 'statement';
  // grand cercle complet
  if (g.path === 'gc' && show && ph !== 'start') {
    const full = []; for (let s = 0; s <= 360; s += 2) full.push(gcPt(g, s));
    poly(c, G, full, 'rgba(180,140,255,.55)', 2, { dash: [7, 6] });
    if (g.marks || ph === 'gc' || ph === 'end') {
      const Lv = g.gc.lat;
      const pts4 = [[gcPt(g, 0), Lv > 0 ? 'Vertex N' : 'Vertex S'], [gcPt(g, 90), 'Nœud'], [gcPt(g, 180), Lv > 0 ? 'Vertex S' : 'Vertex N'], [gcPt(g, 270), 'Nœud']];
      for (const [q, n] of pts4) { const s = G.P(q[0], q[1]); if (s.vis) { dot(c, s.x, s.y, 4.5, COL.violet, { ring: '#fff' }); pill(c, n, s.x + 8, s.y + 14, { col: COL.violet, size: 11 }); } }
    }
  }
  // ligne support (méridien / parallèle de A)
  if (g.path === 'mer') poly(c, G, lonLine(g.A[1]), 'rgba(98,227,160,.55)', 2);
  if (g.path === 'par') poly(c, G, latLine(g.A[0], -180, 180, 2), 'rgba(98,227,160,.55)', 2);
  // arcs court / long (deux points)
  if (ex.type === 'entre2' && show && (ph === 'arc' || ph === 'start')) {
    const sd = g.dir === 270 ? -1 : 1, sp = g.dG / 60;
    const longA = []; for (let s = 0; s <= 1.0001; s += 0.01) longA.push([g.A[0], g.A[1] - sd * (360 - sp) * s]);
    if (ph === 'arc') poly(c, G, longA, 'rgba(255,255,255,.35)', 3, { dash: [4, 6] });
  }
  // trajet parcouru
  const k = Math.max(1, Math.round((pts.length - 1) * p));
  if (show && p > 0) poly(c, G, pts.slice(0, k + 1), COL.amber, 4.5);
  if (show && ex.type === 'entre2' && ph === 'arc') poly(c, G, pts, COL.green, 4.5);
  // flèche de départ (énoncé)
  if ((!show || ph === 'start' || ph === 'statement') && ex.type !== 'entre2') {
    const a0 = G.P(pts[0][0], pts[0][1]), a1 = G.P(pts[Math.min(pts.length - 1, 12)][0], pts[Math.min(pts.length - 1, 12)][1]);
    if (a0.vis && a1.vis) {
      const L = Math.hypot(a1.x - a0.x, a1.y - a0.y) || 1, ux = (a1.x - a0.x) / L, uy = (a1.y - a0.y) / L;
      arrow(c, a0.x, a0.y, a0.x + ux * 70, a0.y + uy * 70, COL.amber, 3.5);
      const R = g.path === 'gc' ? bearing(pts[0], pts[1]) : g.dir;
      pill(c, `Rv ${ang(R).replace('000°', '360°')}`, a0.x + ux * 82, a0.y + uy * 82 + 14, { col: COL.amber, size: 12 });
    }
  }
  // avion
  const ka = Math.min(pts.length - 1, k), pa = pts[ka], pb = ka < pts.length - 1 ? pts[ka + 1] : pa, pz = ka > 0 ? pts[ka - 1] : pa;
  const qa = G.P(pa[0], pa[1]), qb = G.P(pb[0], pb[1]);
  if (qa.vis && show && p > 0 && p < 1) plane(c, qa.x, qa.y, Math.atan2(qb.y - qa.y, qb.x - qa.x) || 0, 1.15, '#fff');
  // franchissement : éclair
  if (show && (ph === 'cross' || ph === 'move') && g.cross && g.cross !== 'none') {
    const line0 = g.cross === 'gw' ? 0 : 180;
    for (let i = 1; i < k; i++) {
      const l0 = nlon(pts[i - 1][1]), l1 = nlon(pts[i][1]);
      const crossed = g.cross === 'gw' ? Math.sign(l0) !== Math.sign(l1) && Math.abs(l0 - l1) < 90 : Math.abs(l0 - l1) > 180;
      if (crossed) {
        const q = G.P(pts[i][0], pts[i][1]);
        if (q.vis) { const f = clamp(1 - (p * (pts.length - 1) - i) / 40, 0, 1); dot(c, q.x, q.y, 10 + 18 * (1 - f), g.cross === 'gw' ? COL.amber : COL.red, { a: 0.35 + 0.5 * f, glow: 20 }); pill(c, `${line0 === 0 ? 'Greenwich' : '180°'} : ${l0 > 0 ? 'E → W' : 'W → E'}`, q.x + 12, q.y + 22, { col: g.cross === 'gw' ? COL.amber : COL.red, size: 12 }); }
        break;
      }
    }
  }
  if (show && g.path === 'mer' && (ph === 'cross' || ph === 'end' || ph === 'move') && Math.sign(g.A[0]) !== Math.sign(g.B[0])) {
    const q = G.P(0, g.A[1]);
    if (q.vis && p > Math.abs(g.A[0]) / Math.abs(g.B[0] - g.A[0])) pill(c, g.A[0] < 0 ? 'Équateur : S → N' : 'Équateur : N → S', q.x + 12, q.y + 18, { col: COL.cyan, size: 12 });
  }
  // points A et B
  ptLabel(c, G, g.A, 'A', COL.green, ex.type === 'gc' && g.start === 'node' ? 'nœud' : '');
  if (show && (p >= 1 || ph === 'arc' || (ex.type === 'entre2'))) ptLabel(c, G, g.B, 'B', COL.pink, p >= 1 && ex.type !== 'entre2' ? `${latS(g.B[0], g.path === 'gc' ? 0 : 1)} / ${lonS(g.B[1], g.path === 'gc' ? 0 : 1)}` : '');
  // mini-boussole sur l'avion (grand cercle) : le nord local tourne
  if (show && g.path === 'gc' && p > 0) {
    const q = qa;
    if (q.vis) {
      const n = G.P(pa[0] + 3, pa[1]);
      const R = pb !== pa ? bearing(pa, pb) : bearing(pz, pa);
      const ux = n.x - q.x, uy = n.y - q.y, L = Math.hypot(ux, uy) || 1;
      arrow(c, q.x, q.y, q.x + ux / L * 46, q.y + uy / L * 46, '#fff', 2, { a: 0.9 });
      txt(c, 'N', q.x + ux / L * 56, q.y + uy / L * 56, { size: 12, col: '#fff', al: 'center' });
      pill(c, `Rv ${ang(R)}`, q.x + 18, q.y + 26, { col: COL.amber, size: 12 });
    }
  }
  // compteurs
  const L = [];
  if (cur.mode === 'statement') {
    L.push(`A : ${latS(g.A[0])} / ${lonS(g.A[1])}`);
  } else if (g.path === 'mer') {
    const dist = g.D * p;
    L.push(`Parcouru : ${fr(dist, 0)} NM`, `*ΔL = ${fr(dist, 0)}' = ${dm(dist, 0)}`);
  } else if (g.path === 'par') {
    const dist = g.D * p, dg = (g.dG || 0) * p;
    L.push(`Parcouru : ${fr(dist, 0)} NM`, `*ΔG = ${fr(dg, 0)}' = ${dm(dg, 0, true)}`, `1' de longitude = ${fr(cosd(g.A[0]), 2)} NM ici`);
  } else if (g.path === 'gc') {
    const s = (g.frac || 0.25) * 360 * p;
    L.push(`Parcouru : ${fr(s * 60, 0)} NM (${fr(s, 0)}° d'arc)`, `*Latitude : ${latS(pa[0], 0)}`);
  }
  hud(c, area, L);
  if (show && ph === 'cos' && g.path === 'par') cosInset(c, area, g.A[0], clamp(tk * 2, 0, 1));
}

// ---------------------------------------------------------------- leçons : latitude / longitude
export function llScene(c, G, area, cur, t) {
  const sc = cur.sc || {}, tk = cur.tk || 0;
  const P = sc.P || [46, 2.5];
  G.look(P[0] * 0.6, P[1] + 20, 1);
  grid(c, G, { eq: true, gw: true });
  const a = clamp(tk / 1.5, 0, 1);
  if (sc.what === 'lat' || sc.what === 'both') {
    const pts = lonLine(P[1], 0, P[0] * a, 1);
    poly(c, G, pts, COL.green, 5);
    labelOn(c, G, pts, `latitude ${frs(P[0] * a, 0)}° N`, COL.green, { ox: 10, oy: 0 });
  }
  if (sc.what === 'lon' || sc.what === 'both') {
    const pts = latLine(0, 0, P[1] * a + 0.001, 0.5);
    poly(c, G, pts, COL.pink, 5);
    labelOn(c, G, pts, `longitude ${frs(P[1] * a, 1)}° E`, COL.pink, { oy: 18 });
    poly(c, G, lonLine(P[1]), 'rgba(255,111,200,.5)', 2);
  }
  ptLabel(c, G, P, 'P', COL.amber, `${latS(P[0], 0)} / ${lonS(P[1], 0)}`);
}

// ---------------------------------------------------------------- accueil : globe qui tourne
export function idleScene(c, G, area, t) {
  G.look(22, ((t * 5) % 360) - 180, 1);
  grid(c, G, {});
}
