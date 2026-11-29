// Outils communs : hasard, angles, formats français, coordonnées
export const D2R = Math.PI / 180;
export const R2D = 180 / Math.PI;
export const ri = (a, b) => Math.floor(a + Math.random() * (b - a + 1));
export const rf = (a, b) => a + Math.random() * (b - a);
export const pick = (a) => a[Math.floor(Math.random() * a.length)];
export const chance = (p) => Math.random() < p;
export const clamp = (x, a, b) => Math.max(a, Math.min(b, x));
export const lerp = (a, b, t) => a + (b - a) * t;
export const ease = (t) => (t <= 0 ? 0 : t >= 1 ? 1 : t * t * (3 - 2 * t));
export const easeOut = (t) => (t <= 0 ? 0 : t >= 1 ? 1 : 1 - Math.pow(1 - t, 3));
export const n360 = (a) => ((a % 360) + 360) % 360;
export const n180 = (a) => { a = n360(a); return a > 180 ? a - 360 : a; };
export const adiff = (a, b) => Math.abs(n180(a - b));
export const cosd = (d) => Math.cos(d * D2R);
export const sind = (d) => Math.sin(d * D2R);
export const r1 = (x) => Math.round(x * 10) / 10;
export const r2 = (x) => Math.round(x * 100) / 100;
export const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

// 12 345,6 (espace fine insécable pour les milliers)
export function fr(x, dec = 0) {
  if (!isFinite(x)) return '—';
  const neg = x < 0;
  let s = Math.abs(x).toFixed(dec);
  let [i, d] = s.split('.');
  i = i.replace(/\B(?=(\d{3})+(?!\d))/g, ' ');
  return (neg ? '−' : '') + i + (d ? ',' + d : '');
}
// nombre court : enlève les zéros inutiles
export function frs(x, dec = 2) {
  let s = fr(x, dec);
  if (s.includes(',')) s = s.replace(/0+$/, '').replace(/,$/, '');
  return s;
}
export const ang = (a) => String(Math.round(n360(a)) % 360).padStart(3, '0') + '°';
export const sgn = (x, dec = 0) => (x > 0 ? '+' : x < 0 ? '−' : '±') + fr(Math.abs(x), dec);

// minutes d'arc totales -> "14°08,5'" ; deg3 : 3 chiffres pour les longitudes
export function dm(minTot, dec = 1, deg3 = false) {
  let m = Math.abs(minTot);
  let d = Math.floor(m / 60 + 1e-9);
  let mm = m - d * 60;
  let ms = mm.toFixed(dec);
  if (parseFloat(ms) >= 60) { d += 1; ms = (0).toFixed(dec); }
  const ds = deg3 ? String(d).padStart(3, '0') : String(d).padStart(2, '0');
  const [a, b] = ms.split('.');
  return ds + '°' + a.padStart(2, '0') + (b ? ',' + b : '') + "'";
}
// minutes d'arc -> "26°45'42\""
export function dms(minTot) {
  let s = Math.round(Math.abs(minTot) * 60);
  const d = Math.floor(s / 3600); s -= d * 3600;
  const m = Math.floor(s / 60); s -= m * 60;
  return d + '°' + String(m).padStart(2, '0') + "'" + String(s).padStart(2, '0') + '"';
}
export const latS = (lat, dec = 1) => (lat < 0 ? 'S ' : 'N ') + dm(lat * 60, dec, false);
export const lonS = (lon, dec = 1) => (lon < 0 ? 'W ' : 'E ') + dm(lon * 60, dec, true);
export const latDMS = (lat) => (lat < 0 ? 'S ' : 'N ') + dms(lat * 60);
export const lonDMS = (lon) => (lon < 0 ? 'W ' : 'E ') + dms(lon * 60).padStart(10, '0');
// longitude ramenée dans ]-180 ; 180]
export const nlon = (l) => { l = ((l + 180) % 360 + 360) % 360 - 180; return l === -180 ? 180 : l; };

// heures : minutes totales -> "17:05" (avec jour éventuel)
export function hm(min) {
  let m = Math.round(min);
  const day = Math.floor(m / 1440);
  m -= day * 1440;
  return String(Math.floor(m / 60)).padStart(2, '0') + ':' + String(m % 60).padStart(2, '0');
}
export const dayShift = (min) => Math.floor(Math.round(min) / 1440);
// durée : 4 h 26 min
export function dur(min) {
  const m = Math.round(min);
  const h = Math.floor(m / 60), r = m % 60;
  return h ? h + ' h ' + String(r).padStart(2, '0') + ' min' : r + ' min';
}
export const hdec = (h, m) => h + m / 60;

// lecture d'un nombre tapé : "08,5" "8.5" "1 200"
export function num(s) {
  if (s == null) return NaN;
  s = String(s).trim().replace(/[\s ]/g, '').replace(',', '.').replace(/[°']/g, '');
  if (s === '' || s === '-' || s === '.') return NaN;
  return Number(s);
}
