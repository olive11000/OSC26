// Mission NAV : interface, progression, boucle d'animation
import { Globe } from './globe.js';
import { globeScene, llScene, idleScene } from './scene_globe.js';
import { compassScene, windScene, chartScene, timeScene, zsecuScene, convScene } from './scene_2d.js';
import { CHAPTERS, MISSIONS, TESTS, withSeed } from './missions.js';
import { fieldHTML, wireFields, readFields, checkAll, expText } from './ex.js';
import { esc, fr } from './util.js';

const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const MOBILE = () => innerWidth <= 760;

// ======================================================================= sauvegarde
const KEY = 'nav_game_v1';
let S;
try { S = JSON.parse(localStorage.getItem(KEY) || 'null'); } catch (e) { S = null; }
if (!S || S.v !== 1) S = { v: 1, xp: 0, m: {}, traps: {}, tests: [] };
const save = () => { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) { /* stockage indisponible */ } };
const MS = (id) => (S.m[id] = S.m[id] || { ok: 0, ok2: 0, ok3: 0, tries: 0, lv: 1 });
const stars = (id) => { const m = S.m[id]; return m ? (m.ok >= 2) + (m.ok2 >= 2) + (m.ok3 >= 2) : 0; };
const GRADES = [[0, 'Élève navigateur'], [80, 'Navigateur'], [250, 'Navigateur confirmé'], [500, 'Chef de bord'], [900, 'Instructeur nav'], [1400, 'Maître de la carte']];
function grade() {
  let i = 0; while (i + 1 < GRADES.length && S.xp >= GRADES[i + 1][0]) i++;
  const next = GRADES[i + 1];
  return { name: GRADES[i][1], frac: next ? (S.xp - GRADES[i][0]) / (next[0] - GRADES[i][0]) : 1, next };
}
function refreshTop() {
  const g = grade();
  $('#rank b').textContent = g.name;
  $('#rank span').textContent = `${fr(S.xp)} XP` + (g.next ? ` · prochain grade à ${g.next[0]}` : '');
  $('#xpbar').style.width = Math.round(g.frac * 100) + '%';
}

// ======================================================================= scène
const gl = $('#g'), ov = $('#o'), ctx = ov.getContext('2d');
const G = new Globe(gl, '../circulation/assets/earth_day_2k.jpg');
const cur = { ex: null, sc: null, t0: performance.now(), mode: 'statement', scene: null, tk: 0 };
function setScene(ex, sc, mode, scene = null) { cur.ex = ex; cur.sc = sc; cur.mode = mode; cur.scene = scene; cur.t0 = performance.now(); }
function area() {
  const W = innerWidth, H = innerHeight, p = $('#panel').getBoundingClientRect(), top = 56;
  if (!MOBILE()) return { x: 0, y: top, w: Math.max(240, p.left - 8), h: H - top - 8 };
  return { x: 0, y: top - 4, w: W, h: Math.max(150, p.top - top) };
}
let last = performance.now(), lastSize = '';
function frame(now) {
  const dt = Math.min(0.05, (now - last) / 1000); last = now;
  const W = innerWidth, H = innerHeight, dpr = Math.min(2, window.devicePixelRatio || 1);
  if (ov.width !== Math.round(W * dpr) || ov.height !== Math.round(H * dpr)) { ov.width = Math.round(W * dpr); ov.height = Math.round(H * dpr); }
  const a = area(); a.cx = a.x + a.w / 2; a.cy = a.y + a.h / 2;
  const sz = `${W}x${H}:${Math.round(a.w)}x${Math.round(a.h)}`;
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  ctx.clearRect(0, 0, W, H);
  cur.tk = (now - cur.t0) / 1000;
  const kind = cur.ex ? (cur.scene || cur.ex.scene) : 'idle';
  const globe = kind === 'globe' || kind === 'll' || kind === 'idle';
  gl.style.visibility = globe && G.ok ? 'visible' : 'hidden';
  try {
    if (globe && G.ok) {
      if (sz !== lastSize) { G.resize(W, H, a); lastSize = sz; }
      G.update(dt);
      G.render();
      if (kind === 'idle') idleScene(ctx, G, a, now / 1000);
      else if (kind === 'globe') globeScene(ctx, G, a, cur, now / 1000);
      else if (kind === 'll') llScene(ctx, G, a, cur, now / 1000);
    } else if (cur.ex) {
      const fn = { compass: compassScene, wind: windScene, scale: chartScene, merc: chartScene, quad: chartScene, lambert: chartScene, polar: chartScene, time: timeScene, zsecu: zsecuScene, conv: convScene }[kind];
      if (fn) fn(ctx, a, cur, now / 1000);
    }
  } catch (e) { console.error(e); }
  requestAnimationFrame(frame);
}
requestAnimationFrame(frame);

// ======================================================================= panneau
const view = $('#view');
function show(html, title = '', back = null) {
  view.innerHTML = html;
  view.scrollTop = 0;
  $('#ptitle').textContent = title;
  $('#bback').style.visibility = back ? 'visible' : 'hidden';
  $('#bback').onclick = back;
  $('#panel').classList.remove('min');
}
$('#grab').onclick = () => $('#panel').classList.toggle('min');
$('.brand').onclick = () => home();

// ---------------------------------------------------------------- accueil
function home() {
  setScene(null, null, 'idle');
  setHash('');
  const g = grade();
  const total = Object.keys(MISSIONS).length * 3, got = Object.keys(MISSIONS).reduce((s, id) => s + stars(id), 0);
  let h = `<div class="hero"><div class="h1">Mission NAV</div>
    <p>Tout le cours de navigation en exercices tirés au hasard, corrigés tout de suite, avec la correction animée étape par étape. Les pièges classiques sont repérés.</p>
    <div class="gradebox"><span>${esc(g.name)}</span><div class="bar"><i style="width:${Math.round(g.frac * 100)}%"></i></div><small>${fr(S.xp)} XP · ${got} / ${total} étoiles</small></div></div>`;
  for (const ch of CHAPTERS) {
    h += `<div class="phase" style="--pc:${ch.col}"><div class="ph">${ch.name}</div>`;
    for (const id of ch.missions) {
      const M = MISSIONS[id], st = stars(id);
      h += `<button class="mrow" data-m="${id}"><span class="mi">${M.icon}</span><span class="mt"><b>${esc(M.name)}</b><small>${M.pitch}</small></span><span class="st">${[0, 1, 2].map((i) => `<i class="${i < st ? 'on' : ''}">★</i>`).join('')}</span></button>`;
    }
    h += '</div>';
  }
  h += `<div class="phase" style="--pc:#ff6a4d"><div class="ph">Entraînement d'exam</div>`;
  for (const T of TESTS) {
    const best = S.tests.filter((x) => x.id === T.id).reduce((m, x) => Math.max(m, x.score), -1);
    h += `<button class="mrow" data-t="${T.id}"><span class="mi">📝</span><span class="mt"><b>${esc(T.name)}</b><small>${T.pitch}${best >= 0 ? ` · meilleure note ${fr(best, 1)}/20` : ''}</small></span></button>`;
  }
  h += `<button class="mrow" id="btraps"><span class="mi">⚠️</span><span class="mt"><b>Mes pièges</b><small>Les erreurs que tu as faites le plus souvent, pour les retravailler.</small></span></button></div>`;
  h += `<p class="foot">Sources : cours NAV Partie 1 (BA701), corrigé « Test navigation · 6 exercices types », cours du 26/11 (orientation et vent), aide-mémoire EFPN (Zsécu). Les réponses sont acceptées à l'arrondi près (cos et sin de tête). Progression enregistrée dans ce navigateur.</p>`;
  show(h, 'Mission NAV');
  $$('.mrow[data-m]').forEach((b) => (b.onclick = () => mission(b.dataset.m, 'train')));
  $$('.mrow[data-t]').forEach((b) => (b.onclick = () => testStart(TESTS.find((t) => t.id === b.dataset.t))));
  $('#btraps').onclick = trapsView;
  refreshTop();
}

// ---------------------------------------------------------------- mission
let EX = null, hinted = false, done = false;
function mission(id, tab = 'train') {
  const M = MISSIONS[id], ch = CHAPTERS.find((c) => c.missions.includes(id));
  setHash(id);
  const head = `<div class="mhead" style="--pc:${ch.col}"><div class="code">${ch.name}</div><div class="pitch">${M.pitch}</div></div>
    <div class="tabs"><button class="tb ${tab === 'learn' ? 'on' : ''}" data-tab="learn">Comprendre</button><button class="tb ${tab === 'train' ? 'on' : ''}" data-tab="train">S'entraîner</button></div><div id="tabv"></div>`;
  show(head, `${M.icon} ${M.name}`, home);
  $$('.tabs .tb').forEach((b) => (b.onclick = () => mission(id, b.dataset.tab)));
  if (tab === 'learn') lesson(id); else train(id);
}

function lesson(id) {
  const M = MISSIONS[id];
  const ex = withSeed(M.seed, () => M.gen(2));
  const steps = [
    ...M.intro.map((s) => ({ ...s, sc: s.sc || { ph: 'start' } })),
    { h: 'Exemple : l\'énoncé', t: ex.text + `<p><b>${ex.ask}</b></p>`, sc: { ph: 'statement' }, mode: 'statement' },
    ...ex.steps,
  ];
  stepViewer($('#tabv'), ex, steps, () => train(id), 'Passer à l\'entraînement');
}

function stepViewer(host, ex, steps, onEnd, endLabel = 'Terminer', i0 = 0) {
  let i = i0, auto = null;
  const render = () => {
    const s = steps[i];
    host.innerHTML = `<div class="card step"><div class="ctop"><span>Étape ${i + 1} / ${steps.length}</span><button class="lnk" id="sv-auto">${auto ? '⏸ pause' : '▶ lecture auto'}</button></div>
      <h3>${s.h}</h3><div class="cbody">${s.t ? `<p>${s.t}</p>` : ''}${s.c ? `<div class="calc">${s.c}</div>` : ''}</div></div>
      <div class="dots">${steps.map((_, k) => `<i class="${k === i ? 'on' : k < i ? 'past' : ''}" data-k="${k}"></i>`).join('')}</div>
      <div class="cnav"><button class="btn" id="sv-prev" ${i === 0 ? 'disabled' : ''}>◀</button><button class="btn pri" id="sv-next">${i < steps.length - 1 ? 'Étape suivante ▶' : endLabel}</button></div>`;
    const ex2 = s.demo ? { ...ex, g: s.demo } : ex;
    setScene(ex2, s.sc || { ph: 'start' }, s.mode || 'correct', s.scene || null);
    $('#sv-prev', host).onclick = () => { stop(); if (i > 0) { i--; render(); } };
    $('#sv-next', host).onclick = () => { stop(); if (i < steps.length - 1) { i++; render(); } else onEnd && onEnd(); };
    $$('.dots i', host).forEach((d) => (d.onclick = () => { stop(); i = +d.dataset.k; render(); }));
    $('#sv-auto', host).onclick = () => { if (auto) stop(); else { auto = setInterval(() => { if (!document.body.contains(host) || i >= steps.length - 1) return stop(); i++; render(); }, 5200); render(); } };
  };
  const stop = () => { if (auto) { clearInterval(auto); auto = null; } };
  render();
}

function train(id, lvForce) {
  const M = MISSIONS[id], m = MS(id);
  if (lvForce) { m.lv = lvForce; save(); }
  const lv = m.lv || 1;
  EX = M.gen(lv); hinted = false; done = false;
  const host = $('#tabv');
  host.innerHTML = `<div class="lvls">${[1, 2, 3].map((k) => `<button class="chip lv ${k === lv ? 'on' : ''}" data-lv="${k}">Niveau ${k}</button>`).join('')}<span class="streak">${m.ok} réussi${m.ok > 1 ? 's' : ''}</span></div>
    <div class="card exo"><div class="ctop"><span>EXERCICE · NIVEAU ${lv}</span><span>${[0, 1, 2].map((i) => `<i class="sti ${i < stars(id) ? 'on' : ''}">★</i>`).join('')}</span></div>
    <div class="cbody">${EX.text}<p class="ask"><b>${EX.ask}</b></p></div>
    <form id="form" autocomplete="off" onsubmit="return false">${EX.fields.map(fieldHTML).join('')}</form>
    <div class="row2"><button class="btn" id="bhint">💡 Indice</button><button class="btn pri" id="bcheck">Corriger</button></div>
    <div id="hint"></div></div><div id="res"></div>`;
  wireFields(host);
  setScene(EX, { ph: 'statement' }, 'statement');
  $$('.lv', host).forEach((b) => (b.onclick = () => train(id, +b.dataset.lv)));
  $('#bhint').onclick = () => { hinted = true; $('#hint').innerHTML = `<div class="hintbox">${EX.hint}</div>`; };
  $('#bcheck').onclick = () => check(id, lv);
  $$('input', host).forEach((inp) => inp.addEventListener('keydown', (e) => { if (e.key === 'Enter') { e.preventDefault(); check(id, lv); } }));
}

function check(id, lv) {
  const form = $('#form');
  const u = readFields(form, EX.fields);
  if (EX.fields.every((f) => u[f.id] == null)) { $('#res').innerHTML = '<div class="card warn">Remplis au moins une case 🙂</div>'; return; }
  const r = checkAll(EX, u);
  for (const f of EX.fields) {
    const el = form.querySelector(`.fld[data-id="${f.id}"]`), st = r.res[f.id];
    el.classList.remove('ok', 'approx', 'bad', 'empty'); el.classList.add(st);
    $('.fb', el).innerHTML = st === 'ok' ? '✓ juste' : st === 'approx' ? `✓ juste à l'arrondi près · exact : ${expText(f)}` : `✗ réponse : <b>${expText(f)}</b>`;
  }
  if (!done) {
    done = true;
    const m = MS(id); m.tries++;
    if (r.all) { m.ok++; if (lv >= 2) m.ok2++; if (lv >= 3 && !hinted) m.ok3++; S.xp += 10 * lv + (hinted ? 0 : 5); }
    else S.xp += 2 * r.ok;
    for (const msg of r.msgs) { const k = msg.replace(/<[^>]+>/g, '').replace(/[\d,.\-−+°'"]+/g, '#').slice(0, 90); const t = (S.traps[k] = S.traps[k] || { m: msg, id, n: 0 }); t.n++; t.m = msg; }
    save(); refreshTop();
  }
  const pct = Math.round(r.ok / r.tot * 100);
  $('#res').innerHTML = `<div class="card ${r.all ? 'win' : 'trap'}"><h3>${r.all ? (hinted ? '✅ Bravo' : '🏆 Parfait') : `${r.ok} / ${r.tot} juste${r.ok > 1 ? 's' : ''}`}</h3>
    ${r.msgs.length ? `<div class="cbody"><p class="lbl">Ce qui coince :</p><ul>${r.msgs.map((m) => `<li>${m}</li>`).join('')}</ul></div>` : r.all ? '' : '<div class="cbody"><p>Regarde la correction animée : chaque étape est expliquée.</p></div>'}
    <div class="row2"><button class="btn" id="bnext">Exercice suivant</button>${r.all && lv < 3 ? `<button class="btn" id="bup">Niveau ${lv + 1} ▲</button>` : ''}</div></div>
    <div class="ph sm">Correction animée</div><div id="steps"></div>`;
  $('#bnext').onclick = () => train(id);
  if ($('#bup')) $('#bup').onclick = () => train(id, lv + 1);
  stepViewer($('#steps'), EX, EX.steps, () => train(id), 'Exercice suivant');
  setTimeout(() => { $('#res').scrollIntoView({ behavior: 'smooth', block: 'start' }); }, 60);
}

// ---------------------------------------------------------------- tests blancs
let TB = null;
function testStart(T) {
  TB = { T, i: 0, items: [] };
  setHash(T.id);
  show(`<div class="hero"><div class="h1">${esc(T.name)}</div><p>${T.pitch}</p><p>6 exercices, sans indice ni correction avant la fin. Note sur 20 (chaque exercice compte pareil, au prorata des cases justes). Prends une feuille et ta calculatrice en <b>degrés</b>.</p></div>
    <button class="btn big pri" id="bgo">Commencer</button>`, '📝 Test blanc', home);
  setScene(null, null, 'idle');
  $('#bgo').onclick = () => testItem();
}
function testItem() {
  const [mid, lv, force] = TB.T.items[TB.i];
  const ex = MISSIONS[mid].gen(lv, force);
  TB.cur = { mid, ex };
  show(`<div class="card exo"><div class="ctop"><span>EXERCICE ${TB.i + 1} / ${TB.T.items.length} · ${esc(MISSIONS[mid].name)}</span></div>
    <div class="cbody">${ex.text}<p class="ask"><b>${ex.ask}</b></p></div>
    <form id="form" autocomplete="off" onsubmit="return false">${ex.fields.map(fieldHTML).join('')}</form>
    <button class="btn big pri" id="bval">${TB.i < TB.T.items.length - 1 ? 'Valider et suivant ▶' : 'Valider et voir ma note'}</button></div>`, '📝 ' + TB.T.name, () => { if (confirm('Quitter le test ?')) home(); });
  wireFields(view);
  setScene(ex, { ph: 'statement' }, 'statement');
  $('#bval').onclick = () => {
    const u = readFields($('#form'), ex.fields);
    TB.items.push({ mid, ex, u, r: checkAll(ex, u) });
    TB.i++;
    if (TB.i < TB.T.items.length) testItem(); else testEnd();
  };
}
function testEnd() {
  const n = TB.items.length;
  TB.score = TB.items.reduce((s, it) => s + 20 / n * it.r.ok / it.r.tot, 0);
  S.tests.push({ id: TB.T.id, score: Math.round(TB.score * 10) / 10, d: Date.now() });
  S.xp += Math.round(TB.score * 3);
  for (const it of TB.items) for (const msg of it.r.msgs) { const k = msg.replace(/<[^>]+>/g, '').replace(/[\d,.\-−+°'"]+/g, '#').slice(0, 90); const t = (S.traps[k] = S.traps[k] || { m: msg, id: it.mid, n: 0 }); t.n++; }
  save(); refreshTop();
  testResults();
}
function testResults() {
  const n = TB.items.length, score = TB.score;
  let h = `<div class="hero"><div class="h1">${fr(score, 1)} / 20</div><p>${score >= 16 ? 'Excellent, tu es prêt.' : score >= 12 ? 'Solide. Reprends les exercices en rouge.' : score >= 8 ? 'Ça vient : retravaille les missions en rouge, puis refais un test.' : 'Reprends les missions une par une avec « Comprendre », puis refais le test.'}</p></div>`;
  TB.items.forEach((it, k) => {
    const pts = 20 / n * it.r.ok / it.r.tot;
    h += `<div class="card ${it.r.all ? 'win' : 'trap'}"><div class="ctop"><span>EXERCICE ${k + 1} · ${esc(MISSIONS[it.mid].name)}</span><span>${fr(pts, 1)} / ${fr(20 / n, 1)}</span></div>
      <div class="cbody">${it.ex.text}<ul class="ans">${it.ex.fields.map((f) => `<li class="${it.r.res[f.id]}"><span>${f.label}</span> <b>${expText(f)}</b></li>`).join('')}</ul>
      ${it.r.msgs.length ? `<ul>${it.r.msgs.map((m) => `<li>${m}</li>`).join('')}</ul>` : ''}</div>
      <button class="btn sm" data-k="${k}">Voir la correction animée</button></div>`;
  });
  h += `<button class="btn big pri" id="bagain">Refaire un test</button>`;
  show(h, '📝 Résultat', home);
  setScene(null, null, 'idle');
  $$('button[data-k]').forEach((b) => (b.onclick = () => {
    const it = TB.items[+b.dataset.k];
    show(`<div class="card"><div class="cbody">${it.ex.text}</div></div><div id="steps"></div>`, MISSIONS[it.mid].name, testResults);
    stepViewer($('#steps'), it.ex, it.ex.steps, testResults, 'Retour à la note');
  }));
  $('#bagain').onclick = () => testStart(TB.T);
}

// ---------------------------------------------------------------- pièges
function trapsView() {
  const list = Object.values(S.traps).sort((a, b) => b.n - a.n).slice(0, 12);
  let h = list.length ? '' : '<div class="card"><p>Rien pour l\'instant : fais quelques exercices, tes erreurs apparaîtront ici avec la règle à retenir.</p></div>';
  for (const t of list) h += `<div class="card trap"><div class="ctop"><span>${esc(MISSIONS[t.id]?.name || '')}</span><span>× ${t.n}</span></div><div class="cbody"><p>${t.m}</p></div><button class="btn sm" data-m="${t.id}">S'entraîner</button></div>`;
  if (list.length) h += '<button class="btn sm" id="bclr">Effacer la liste</button>';
  show(h, '⚠️ Mes pièges', home);
  $$('button[data-m]').forEach((b) => (b.onclick = () => mission(b.dataset.m, 'train')));
  if ($('#bclr')) $('#bclr').onclick = () => { S.traps = {}; save(); trapsView(); };
}

// ---------------------------------------------------------------- démarrage
let ignoreHash = false;
function setHash(h) { if (location.hash.slice(1) !== h) { ignoreHash = true; location.hash = h; } }
addEventListener('hashchange', () => { if (ignoreHash) { ignoreHash = false; return; } route(); });
function route() {
  const h = location.hash.slice(1);
  const tab = new URLSearchParams(location.search).get('tab');
  if (MISSIONS[h]) mission(h, tab === 'learn' ? 'learn' : 'train');
  else if (TESTS.find((t) => t.id === h)) testStart(TESTS.find((t) => t.id === h));
  else home();
}
route();
refreshTop();
window.__nav = { MISSIONS, checkAll, readFields, S, ex: () => EX, cur };
