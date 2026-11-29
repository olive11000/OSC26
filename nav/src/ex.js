// Champs de réponse, lecture, correction, pièges
import { esc, num, n180, adiff, latS, lonS, fr, frs, ang, hm } from './util.js';

// ---------------------------------------------------------------- champs (HTML)
export function fieldHTML(f) {
  const lab = `<label class="flab">${f.label}${f.unit ? ` <small>(${f.unit})</small>` : ''}</label>`;
  if (f.kind === 'lat' || f.kind === 'lon') {
    const h = f.kind === 'lat' ? ['N', 'S'] : ['E', 'W'];
    return `<div class="fld coord" data-id="${f.id}">${lab}<div class="row">
      <div class="hemi"><button type="button" data-h="${h[0]}">${h[0]}</button><button type="button" data-h="${h[1]}">${h[1]}</button></div>
      <input class="d" inputmode="numeric" autocomplete="off" placeholder="${f.kind === 'lat' ? '00' : '000'}"><span class="u">°</span>
      <input class="m" inputmode="decimal" autocomplete="off" placeholder="00,0"><span class="u">'</span></div><div class="fb"></div></div>`;
  }
  if (f.kind === 'signed') {
    const o = f.opts || ['−', '+'];
    return `<div class="fld signed" data-id="${f.id}">${lab}<div class="row">
      <div class="hemi sgn"><button type="button" data-s="-1">${o[0]}</button><button type="button" data-s="1">${o[1]}</button></div>
      <input class="v" inputmode="decimal" autocomplete="off" placeholder="${f.ph || '0'}">${f.u2 ? `<span class="u">${f.u2}</span>` : ''}</div><div class="fb"></div></div>`;
  }
  if (f.kind === 'choice') {
    return `<div class="fld choice" data-id="${f.id}">${lab}<div class="row opts">${f.opts.map((o, i) => `<button type="button" data-i="${i}">${o}</button>`).join('')}</div><div class="fb"></div></div>`;
  }
  const ph = f.kind === 'ang' ? '000' : f.kind === 'time' ? 'hh:mm' : (f.ph || '');
  const u = f.kind === 'ang' ? '°' : f.kind === 'time' ? '' : (f.u || '');
  return `<div class="fld ${f.kind}" data-id="${f.id}">${lab}<div class="row">
    <input class="v" inputmode="${f.kind === 'time' ? 'text' : 'decimal'}" autocomplete="off" placeholder="${ph}">${u ? `<span class="u">${u}</span>` : ''}</div><div class="fb"></div></div>`;
}

export function wireFields(root) {
  root.querySelectorAll('.hemi, .opts').forEach((g) => {
    g.addEventListener('click', (e) => {
      const b = e.target.closest('button'); if (!b) return;
      g.querySelectorAll('button').forEach((x) => x.classList.toggle('on', x === b));
    });
  });
}

// lecture : renvoie { id: valeur } et des drapeaux
export function readFields(root, fields) {
  const u = { _flags: {} };
  for (const f of fields) {
    const el = root.querySelector(`.fld[data-id="${f.id}"]`);
    if (!el) continue;
    if (f.kind === 'lat' || f.kind === 'lon') {
      const hb = el.querySelector('.hemi button.on');
      const d = num(el.querySelector('.d').value), m = num(el.querySelector('.m').value);
      if (isNaN(d) && isNaN(m)) { u[f.id] = null; continue; }
      const dd = isNaN(d) ? 0 : d, mm = isNaN(m) ? 0 : m;
      if (mm >= 60) u._flags[f.id + '_m60'] = true;
      if (f.kind === 'lon' && dd > 180) u._flags[f.id + '_d180'] = true;
      if (f.kind === 'lat' && dd > 90) u._flags[f.id + '_d90'] = true;
      const neg = hb ? (hb.dataset.h === 'S' || hb.dataset.h === 'W') : false;
      if (!hb && dd + mm > 0) u._flags[f.id + '_nohemi'] = true;
      u[f.id] = (neg ? -1 : 1) * (Math.abs(dd) + Math.abs(mm) / 60);
    } else if (f.kind === 'signed') {
      const raw = el.querySelector('.v').value.trim();
      let v = num(raw);
      if (isNaN(v)) { u[f.id] = raw ? NaN : null; continue; }
      const sb = el.querySelector('.sgn button.on');
      if (v < 0) { u[f.id] = v; continue; } // signe tapé au clavier
      if (!sb && v !== 0) u._flags[f.id + '_nosign'] = true;
      u[f.id] = (sb ? +sb.dataset.s : 1) * v;
    } else if (f.kind === 'choice') {
      const b = el.querySelector('.opts button.on');
      u[f.id] = b ? +b.dataset.i : null;
    } else if (f.kind === 'time') {
      const s = el.querySelector('.v').value.trim();
      const mt = s.match(/^(\d{1,2})\s*[:h.,]?\s*(\d{2})?$/i);
      if (!mt) { u[f.id] = s ? NaN : null; continue; }
      u[f.id] = (+mt[1]) * 60 + (+(mt[2] || 0));
    } else {
      const v = num(el.querySelector('.v').value);
      u[f.id] = isNaN(v) ? (el.querySelector('.v').value.trim() ? NaN : null) : v;
    }
  }
  return u;
}

export function expText(f) {
  if (f.show) return f.show;
  if (f.kind === 'lat') return latS(f.ans, f.dec ?? 1);
  if (f.kind === 'lon') return lonS(f.ans, f.dec ?? 1);
  if (f.kind === 'ang') return ang(f.ans);
  if (f.kind === 'time') return hm(f.ans);
  if (f.kind === 'choice') return f.opts[f.ans];
  if (f.kind === 'signed') return (f.ans < 0 ? '−' : '+') + frs(Math.abs(f.ans), f.dec ?? 1) + (f.u2 ? ' ' + f.u2 : '');
  return frs(f.ans, f.dec ?? 1) + (f.u ? ' ' + f.u : '');
}

// écart pour un champ (dans l'unité de tolérance)
export function gap(f, v) {
  if (v == null || (typeof v === 'number' && isNaN(v))) return Infinity;
  if (f.kind === 'lat') return Math.abs(v - f.ans) * 60;
  if (f.kind === 'lon') return Math.abs(n180(v - f.ans)) * 60;
  if (f.kind === 'ang') return adiff(v, f.ans);
  if (f.kind === 'time') { const d = Math.abs(v - f.ans) % 1440; return Math.min(d, 1440 - d); }
  if (f.kind === 'choice') return v === f.ans ? 0 : Infinity;
  if (f.kind === 'signed' && f.mod360) return adiff(v, f.ans);
  return Math.abs(v - f.ans);
}

export function checkAll(ex, u) {
  const res = {};
  let ok = 0, tot = 0;
  for (const f of ex.fields) {
    tot++;
    const v = u[f.id];
    let st;
    if (v == null) st = 'empty';
    else {
      const g = gap(f, v);
      st = g <= (f.tol ?? 0) + 1e-9 ? 'ok' : g <= (f.tolL ?? f.tol ?? 0) + 1e-9 ? 'approx' : 'bad';
    }
    if (st === 'ok' || st === 'approx') ok++;
    res[f.id] = st;
  }
  // pièges : seulement s'il y a des erreurs
  const msgs = [];
  const flags = u._flags || {};
  for (const f of ex.fields) {
    if (res[f.id] !== 'bad') continue;
    if (flags[f.id + '_m60']) msgs.push(`<b>${f.label}</b> : tu as écrit plus de 59 minutes. 60' = 1°, il faut convertir (ex. 72' = 1°12').`);
    if (flags[f.id + '_d180']) msgs.push(`<b>${f.label}</b> : une longitude ne dépasse jamais 180°. Au-delà, on a franchi l'antiméridien : nouvelle longitude = 360° − total, et on change E ↔ W.`);
    if (flags[f.id + '_nosign']) msgs.push(`<b>${f.label}</b> : choisis le côté (${(f.opts || ['−', '+']).join(' ou ')}).`);
    if (flags[f.id + '_nohemi']) msgs.push(`<b>${f.label}</b> : choisis l'hémisphère (${f.kind === 'lat' ? 'N ou S' : 'E ou W'}).`);
    if ((f.kind === 'lat' || f.kind === 'lon') && u[f.id] != null && Math.abs(f.ans) * 60 > (f.tolL || 1)) {
      const same = Math.abs(Math.abs(u[f.id]) - Math.abs(f.ans)) * 60 <= (f.tolL || 1);
      if (same && Math.sign(u[f.id]) !== Math.sign(f.ans)) msgs.push(f.kind === 'lat'
        ? `<b>${f.label}</b> : le chiffre est bon mais pas l'hémisphère. Tu as franchi l'équateur : on change N ↔ S.`
        : `<b>${f.label}</b> : le chiffre est bon mais pas la lettre. Tu as franchi Greenwich (ou l'antiméridien) : on change E ↔ W.`);
    }
  }
  const anyBad = ex.fields.some((f) => res[f.id] === 'bad');
  for (const t of anyBad ? ex.traps || [] : []) {
    try { if (t.f(u, res)) msgs.push(t.m); } catch (e) { /* piège non évaluable */ }
  }
  return { res, ok, tot, all: ok === tot, msgs: [...new Set(msgs)].slice(0, 3) };
}

// outils pour écrire les pièges
export const near = (v, target, tol) => v != null && !isNaN(v) && Math.abs(v - target) <= tol;
export const nearLon = (v, target, tolMin) => v != null && !isNaN(v) && Math.abs(n180(v - target)) * 60 <= tolMin;
export const nearAng = (v, target, tol) => v != null && !isNaN(v) && adiff(v, target) <= tol;
export const nearLat = (v, target, tolMin) => v != null && !isNaN(v) && Math.abs(v - target) * 60 <= tolMin;
export { fr, frs, esc };
