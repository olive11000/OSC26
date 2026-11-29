// Petits outils de dessin 2D (canvas)
export const COL = {
  txt: '#eaf0fb', dim: '#93a1bd', amber: '#ffc35c', cyan: '#5fd6ff', pink: '#ff6fc8', red: '#ff6a4d',
  blue: '#5aa2ff', green: '#62e3a0', violet: '#b48cff', panel: 'rgba(11,17,30,.78)', line: 'rgba(140,170,230,.22)',
};
export const FONT = '-apple-system,BlinkMacSystemFont,"SF Pro Text","Segoe UI",Roboto,sans-serif';

export function txt(c, s, x, y, o = {}) {
  const size = o.size || 14;
  c.font = `${o.w || 700} ${size}px ${FONT}`;
  c.textAlign = o.al || 'left';
  c.textBaseline = o.bl || 'middle';
  c.globalAlpha = o.a ?? 1;
  if (o.sh !== false) { c.lineWidth = o.shw || 4; c.strokeStyle = o.shc || 'rgba(4,8,18,.85)'; c.lineJoin = 'round'; c.strokeText(s, x, y); }
  c.fillStyle = o.col || COL.txt;
  c.fillText(s, x, y);
  c.globalAlpha = 1;
  return c.measureText(s).width;
}
export function tw(c, s, size = 14, w = 700) { c.font = `${w} ${size}px ${FONT}`; return c.measureText(s).width; }

export function pill(c, s, x, y, o = {}) {
  const size = o.size || 13, padX = 9, h = size + 10;
  const w = tw(c, s, size, o.w || 800) + padX * 2;
  let x0 = o.al === 'center' ? x - w / 2 : o.al === 'right' ? x - w : x;
  c.globalAlpha = o.a ?? 1;
  rr(c, x0, y - h / 2, w, h, h / 2);
  c.fillStyle = o.bg || 'rgba(8,12,24,.88)'; c.fill();
  c.lineWidth = 1.5; c.strokeStyle = o.col || COL.amber; c.stroke();
  c.globalAlpha = 1;
  txt(c, s, x0 + w / 2, y + 0.5, { size, w: o.w || 800, col: o.tc || o.col || COL.amber, al: 'center', sh: false, a: o.a ?? 1 });
  return w;
}
export function rr(c, x, y, w, h, r) {
  c.beginPath();
  c.moveTo(x + r, y); c.arcTo(x + w, y, x + w, y + h, r); c.arcTo(x + w, y + h, x, y + h, r);
  c.arcTo(x, y + h, x, y, r); c.arcTo(x, y, x + w, y, r); c.closePath();
}
export function box(c, x, y, w, h, o = {}) {
  c.globalAlpha = o.a ?? 1;
  rr(c, x, y, w, h, o.r ?? 12);
  c.fillStyle = o.bg || COL.panel; c.fill();
  c.lineWidth = 1; c.strokeStyle = o.col || COL.line; c.stroke();
  c.globalAlpha = 1;
}
export function line(c, pts, col, w = 2, o = {}) {
  if (pts.length < 2) return;
  c.globalAlpha = o.a ?? 1;
  c.beginPath(); c.moveTo(pts[0][0], pts[0][1]);
  for (let i = 1; i < pts.length; i++) c.lineTo(pts[i][0], pts[i][1]);
  c.strokeStyle = col; c.lineWidth = w; c.lineCap = 'round'; c.lineJoin = 'round';
  c.setLineDash(o.dash || []); c.lineDashOffset = o.off || 0;
  c.stroke(); c.setLineDash([]);
  c.globalAlpha = 1;
}
export function arrow(c, x1, y1, x2, y2, col, w = 2.5, o = {}) {
  const a = Math.atan2(y2 - y1, x2 - x1), hl = o.head || Math.max(8, w * 3.2);
  line(c, [[x1, y1], [x2 - Math.cos(a) * hl * 0.6, y2 - Math.sin(a) * hl * 0.6]], col, w, o);
  c.globalAlpha = o.a ?? 1;
  c.beginPath();
  c.moveTo(x2, y2);
  c.lineTo(x2 - Math.cos(a - 0.42) * hl, y2 - Math.sin(a - 0.42) * hl);
  c.lineTo(x2 - Math.cos(a + 0.42) * hl, y2 - Math.sin(a + 0.42) * hl);
  c.closePath(); c.fillStyle = col; c.fill();
  c.globalAlpha = 1;
}
export function dot(c, x, y, r, col, o = {}) {
  c.globalAlpha = o.a ?? 1;
  if (o.glow) { c.shadowColor = col; c.shadowBlur = o.glow; }
  c.beginPath(); c.arc(x, y, r, 0, Math.PI * 2); c.fillStyle = col; c.fill();
  c.shadowBlur = 0;
  if (o.ring) { c.lineWidth = 2; c.strokeStyle = o.ring; c.stroke(); }
  c.globalAlpha = 1;
}
// petit avion vu de dessus, nez vers l'angle a (radians écran)
export function plane(c, x, y, a, s = 1, col = '#fff', alpha = 1) {
  c.save(); c.translate(x, y); c.rotate(a); c.scale(s, s); c.globalAlpha = alpha;
  c.beginPath();
  c.moveTo(13, 0); c.lineTo(5, -2); c.lineTo(1, -12); c.lineTo(-2, -12); c.lineTo(-1, -2.5); c.lineTo(-8, -2.5);
  c.lineTo(-11, -6); c.lineTo(-13, -6); c.lineTo(-11, 0); c.lineTo(-13, 6); c.lineTo(-11, 6); c.lineTo(-8, 2.5);
  c.lineTo(-1, 2.5); c.lineTo(-2, 12); c.lineTo(1, 12); c.lineTo(5, 2); c.closePath();
  c.fillStyle = col; c.shadowColor = 'rgba(0,0,0,.6)'; c.shadowBlur = 6; c.fill(); c.shadowBlur = 0;
  c.lineWidth = 1; c.strokeStyle = 'rgba(0,0,0,.45)'; c.stroke();
  c.restore();
}
// arc d'angle (angles écran en radians, sens horaire si to > from)
export function arc(c, x, y, r, from, to, col, w = 2, o = {}) {
  c.globalAlpha = o.a ?? 1;
  c.beginPath(); c.arc(x, y, r, from, to, to < from);
  c.strokeStyle = col; c.lineWidth = w; c.setLineDash(o.dash || []); c.stroke(); c.setLineDash([]);
  c.globalAlpha = 1;
}
// angle aéro (0 = nord, sens horaire, en degrés) -> angle écran (radians)
export const scr = (deg) => (deg - 90) * Math.PI / 180;
export const pol = (x, y, r, deg) => [x + r * Math.cos(scr(deg)), y + r * Math.sin(scr(deg))];

// texte multiligne simple (retour à la ligne sur largeur)
export function wrap(c, s, x, y, maxW, lh, o = {}) {
  const words = s.split(' ');
  let ln = '', yy = y;
  c.font = `${o.w || 700} ${o.size || 13}px ${FONT}`;
  for (const w of words) {
    const t = ln ? ln + ' ' + w : w;
    if (c.measureText(t).width > maxW && ln) { txt(c, ln, x, yy, o); ln = w; yy += lh; } else ln = t;
  }
  if (ln) txt(c, ln, x, yy, o);
  return yy + lh;
}
