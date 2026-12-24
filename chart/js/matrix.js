// Destiny Matrix (matrix.html): a birth date in, the 22-energy diagram out; tapping a number shows
// its reading under the diagram. Texts: chart/data/matrix/<lang>.json (written for this site, public).

import { getLang } from './i18n.js';
import { fillDate } from './person-form.js';
import { getMe, setMe } from './me.js';

const lang = getLang();
const $ = (sel) => document.querySelector(sel);
const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

const sum = (n) => String(n).split('').reduce((a, d) => a + Number(d), 0);
export function reduce(n) { while (n > 22) n = sum(n); return n; }

export function matrix(y, mo, d) {
  const r = reduce;
  const A = r(d), B = mo, C = r(sum(y)), D = r(A + B + C), E = r(A + B + C + D);
  const F = r(A + B), G = r(B + C), H = r(C + D), I = r(D + A);
  const E2 = r(F + G + H + I), E3 = r(E + E2);
  // the two smaller numbers on each arm: the inner one is point + centre, the other point + inner
  const arm = (p, c) => { const inner = r(p + c); return [r(p + inner), inner]; };
  const [A2, A3] = arm(A, E), [B2, B3] = arm(B, E), [C2, M] = arm(C, E), [D2, L] = arm(D, E);
  const [F2, F3] = arm(F, E2), [G2, G3] = arm(G, E2), [H2, H3] = arm(H, E2), [I2, I3] = arm(I, E2);
  const A4 = r(A3 + E), B4 = r(B3 + E);
  const K = r(L + M), LP = r(L + K), MP = r(M + K);
  const P1 = r(r(B + D) + r(A + C)), P2 = r(r(F + H) + r(G + I)), P3 = r(P1 + P2);
  return { A, B, C, D, E, F, G, H, I, E2, E3, A2, A3, A4, B2, B3, B4, C2, M, D2, L,
    F2, F3, G2, G3, H2, H3, I2, I3, K, LP, MP, P1, P2, P3 };
}

// the ring of years, 0 to 80: 8 numbers for every ten years, each halfway between its neighbours
const CORNERS = ['A', 'F', 'B', 'G', 'C', 'H', 'D', 'I'];
const FROM = [0, 1, 2.5, 3.5, 4, 6, 7.5, 8.5];     // where each number's period starts inside its ten years
const TO = [1, 2.5, 3.5, 4, 6, 7.5, 8.5, 9];
export function years(m) {
  const out = [];
  CORNERS.forEach((c, k) => {
    const v = [];
    v[0] = m[c]; v[8] = m[CORNERS[(k + 1) % 8]];
    for (const [i, a, b] of [[4, 0, 8], [2, 0, 4], [6, 4, 8], [1, 0, 2], [3, 2, 4], [5, 4, 6], [7, 6, 8]]) v[i] = reduce(v[a] + v[b]);
    for (let i = 0; i < 8; i++) out.push({ n: v[i], i, age: k * 10 + (i === 0 ? 0 : i === 4 ? 5 : 0), a: k * 10 + FROM[i], b: k * 10 + TO[i] });
  });
  return out;
}
// the ring number of an age (the ring starts again after 80)
export function yearIndex(age) {
  const t = age % 80, k = Math.floor(t / 10), rest = t - k * 10;
  if (rest >= 9) return ((k + 1) * 8) % 64;
  let i = 0;
  while (i < 7 && rest >= TO[i]) i++;
  return k * 8 + i;
}

// ---- the drawing: centre 0,0
const Q = Math.SQRT1_2;
const DIR = { A: [-1, 0], F: [-Q, -Q], B: [0, -1], G: [Q, -Q], C: [1, 0], H: [Q, Q], D: [0, 1], I: [-Q, Q] };
const R1 = 288, R2 = 230, R3 = 188, RING = 325;
const NODES = {};
for (const [k, [x, y]] of Object.entries(DIR)) {
  const third = { C: 'M', D: 'L' }[k] || `${k}3`;
  NODES[k] = [x * R1, y * R1, 35];
  NODES[`${k}2`] = [x * R2, y * R2, 23];
  NODES[third] = [x * R3, y * R3, 18.5];
}
Object.assign(NODES, {
  A4: [-108, 0, 18.5], B4: [0, -108, 18.5], E: [0, 0, 37], E2: [61, 0, 24], E3: [104, 0, 18.5],
  K: [94, 94, 18.5], LP: [47, 141, 18.5], MP: [141, 47, 18.5],
});
const TONE = {
  A: 'crown', B: 'crown', A2: 'eye', B2: 'eye', A3: 'throat', B3: 'throat', A4: 'heart', B4: 'heart',
  E: 'sun', M: 'sacral', L: 'sacral', C: 'root', D: 'root',
};
const f1 = (n) => Math.round(n * 10) / 10;

function diagram(m, ring, now, T) {
  const at = (id, r) => DIR[id].map((v) => v * r);
  const poly = (ids, r, cls) => `<polygon class="${cls}" points="${ids.map((i) => at(i, r).map(f1).join(',')).join(' ')}"/>`;
  const line = (x1, y1, x2, y2, cls = '', extra = '') => `<line class="${cls}" x1="${f1(x1)}" y1="${f1(y1)}" x2="${f1(x2)}" y2="${f1(y2)}"${extra}/>`;
  const node = (id) => {
    const [x, y, r] = NODES[id];
    const size = r > 30 ? 'lg' : r > 20 ? 'md' : 'sm';
    return `<g class="mx-node ${size} ${TONE[id] || ''}" data-p="${id}" tabindex="0" role="button" aria-label="${esc(T.pos[id].name)}: ${m[id]}">` +
      `<circle cx="${f1(x)}" cy="${f1(y)}" r="${r}"/><text x="${f1(x)}" y="${f1(y)}">${m[id]}</text></g>`;
  };
  let marks = '';
  ring.forEach((p, j) => {
    const k = Math.floor(j / 8);
    const [ax, ay] = at(CORNERS[k], RING), [bx, by] = at(CORNERS[(k + 1) % 8], RING);
    if (p.i === 0) {
      const [x, y] = at(CORNERS[k], k % 4 === 0 ? 349 : 352);
      marks += `<text class="mx-age" x="${f1(x)}" y="${f1(y)}">${k * 10}</text>`;
      return;
    }
    // spread between the two big circles, not under them
    const t = 0.165 + (p.i - 1) * (0.67 / 6);
    const x = ax + (bx - ax) * t, y = ay + (by - ay) * t;
    const len = Math.hypot(ax + bx, ay + by), nx = (ax + bx) / len, ny = (ay + by) / len;
    const mid = p.i === 4;
    marks += `<g class="mx-yr${mid ? ' mid' : ''}${j === now ? ' now' : ''}" data-y="${j}">` +
      `<circle cx="${f1(x)}" cy="${f1(y)}" r="${mid ? 5 : 3.2}"/><text x="${f1(x + nx * 19)}" y="${f1(y + ny * 19)}">${p.n}</text>` +
      (mid ? `<text class="in" x="${f1(x - nx * 17)}" y="${f1(y - ny * 17)}">${k * 10 + 5}</text>` : '') + '</g>';
  });
  const word = (x, y, deg, s, cls) => `<text class="mx-word ${cls}" transform="translate(${x} ${y}) rotate(${deg})">${esc(s)}</text>`;
  return '<svg class="mx-svg" viewBox="-372 -372 744 744" direction="ltr"><defs>' +
    ['dad', 'mom'].map((c) => `<marker id="mx-${c}" class="${c}" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="5" markerHeight="5" orient="auto-start-reverse"><path d="M0 0 8 4 0 8Z"/></marker>`).join('') + '</defs>' +
    poly(CORNERS, RING, 'mx-ring') + marks +
    '<g class="mx-lines">' + poly(['A', 'B', 'C', 'D'], R1, 'sq') + poly(['F', 'G', 'H', 'I'], R1, 'sq') +
    line(-R1, 0, R1, 0) + line(0, -R1, 0, R1) + line(0, R3, R3, 0, 'dash') +
    line(...at('F', 168), ...at('H', 168), 'dad', ' marker-start="url(#mx-dad)" marker-end="url(#mx-dad)"') +
    line(...at('I', 168), ...at('G', 168), 'mom', ' marker-start="url(#mx-mom)" marker-end="url(#mx-mom)"') + '</g>' +
    word(-64, -86, 45, T.ui.dadLine, 'dad') + word(64, -86, -45, T.ui.momLine, 'mom') +
    '<text class="mx-sign money" x="98" y="48">$</text><text class="mx-sign love" x="48" y="98">♥\uFE0E</text>' +
    Object.keys(NODES).map(node).join('') + '</svg>';
}

let T = null;
const load = () => (T ||= fetch(new URL(`../data/matrix/${lang}.json?v=3`, import.meta.url))
  .then((r) => { if (!r.ok) throw new Error(String(r.status)); return r.json(); })
  .catch(() => fetch(new URL('../data/matrix/en.json?v=3', import.meta.url)).then((r) => r.json())));

const fill = (t, v) => t.replace(/\{(\w+)\}/g, (_, k) => v[k]);
const NUM = new Intl.NumberFormat('en', { maximumFractionDigits: 1 });
const period = (U, p) => (p.i === 0 ? fill(U.at, { a: p.a }) : fill(U.range, { a: NUM.format(p.a), b: NUM.format(p.b) }));

function reading(D, n, { title, about, label, text }) {
  const U = D.ui, a = D.arcana[n];
  const card = (h, t, cls) => `<section class="d-card ${cls}"><h3>${esc(h)}</h3><p>${esc(t)}</p></section>`;
  return `<div class="n-head"><p class="n-label">${esc(title)}</p><div class="n-num" aria-hidden="true">${n}</div>` +
    `<h2>${esc(a.name)}</h2>${about ? `<p class="mx-about">${esc(about)}</p>` : ''}</div>` +
    card(label, text, '') + `<div class="mx-two">${card(U.plus, a.plus, 'plus')}${card(U.minus, a.minus, 'minus')}</div>` +
    `<section class="d-tip"><h3>${esc(U.advice)}</h3><p>${esc(a.advice)}</p></section>`;
}

function toast(msg) {
  const el = $('#toast');
  el.textContent = msg;
  el.hidden = false;
  clearTimeout(toast.t);
  toast.t = setTimeout(() => { el.hidden = true; }, 2600);
}

async function main() {
  const form = $('#form'), day = $('#n-day'), month = $('#n-month'), year = $('#n-year');
  const out = $('#mx'), err = $('#n-err');
  fillDate(day, month, year);
  let D = null, m = null, ring = [], date = '';

  // id: a point of the matrix (E, LP...) or a period of the ring (y0 to y63)
  function select(id, scroll) {
    const yr = /^y(\d+)$/.exec(id);
    out.querySelectorAll('[data-p],[data-y]').forEach((el) => el.classList.toggle('on', yr ? el.dataset.y === yr[1] : el.dataset.p === id));
    const box = $('#mx-read');
    if (yr) {
      const p = ring[yr[1]];
      box.innerHTML = reading(D, p.n, { title: period(D.ui, p), label: D.ui.period, text: D.arcana[p.n].year });
    } else {
      const p = D.pos[id];
      box.innerHTML = reading(D, m[id], { title: p.name, about: p.about, label: D.ui.reading, text: D.arcana[m[id]][p.field] });
    }
    if (scroll) box.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }

  async function draw(y, mo, d, scroll) {
    D = await load();
    m = matrix(y, mo, d);
    ring = years(m);
    date = `${y}-${mo}-${d}`;
    const U = D.ui;
    const age = (Date.now() - Date.UTC(y, mo - 1, d)) / 31556952000;
    const now = age >= 0 ? yearIndex(age) : -1;
    const chip = (id) => `<button type="button" class="mx-chip" data-p="${id}"><b>${m[id]}</b><span>${esc(D.pos[id].name)}</span></button>`;
    const yChip = (p, j) => `<button type="button" class="mx-chip${j === now ? ' now' : ''}" data-y="${j}"><b>${p.n}</b><span>${esc(period(U, p))}</span></button>`;
    const group = (g) => `<h3 class="mx-h">${esc(U[g])}</h3><div class="mx-chips">${Object.keys(D.pos).filter((id) => D.pos[id].group === g).map(chip).join('')}</div>`;
    out.innerHTML = `<h2 class="mx-title">${esc(U.your)} <bdi dir="ltr">${d}/${mo}/${y}</bdi></h2>` +
      `<p class="mx-tap">${esc(U.tap)}</p>${diagram(m, ring, now, D)}` +
      (now >= 0 ? `<button type="button" class="mx-now" data-y="${now}"><span>${esc(U.now)}</span><b>${ring[now].n}</b><span>${esc(D.arcana[ring[now].n].name)}</span></button>` : '') +
      '<div id="mx-read" class="num-result" aria-live="polite"></div>' +
      ['main', 'lm', 'aim', 'self', 'dad', 'mom'].map(group).join('') +
      `<h3 class="mx-h">${esc(U.ages)}</h3><p class="mx-tap">${esc(U.agesNote)}</p>` +
      CORNERS.map((_, k) => `<details class="r-sec mx-dec"${now >= k * 8 && now < k * 8 + 8 ? ' open' : ''}><summary>${esc(fill(U.decade, { a: k * 10, b: k * 10 + 10 }))}</summary>` +
        `<div class="mx-chips">${ring.slice(k * 8, k * 8 + 8).map((p, i) => yChip(p, k * 8 + i)).join('')}</div></details>`).join('') +
      `<p class="mx-book"><a class="d-more" target="_blank" rel="noopener noreferrer" href="https://t.me/iplan4">${esc(U.book)}</a></p>` +
      `<div class="n-actions"><button type="button" class="draw" data-act="share"><span>${esc(U.share)}</span></button>` +
      `<button type="button" class="linkish" data-act="again">${esc(U.again)}</button></div>`;
    out.hidden = false;
    select('E', false);
    if (scroll) out.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }

  // the ring numbers are small on a phone: a tap near one opens the nearest
  function nearestYear(e) {
    const svg = e.target.closest('.mx-svg');
    if (!svg) return -1;
    let best = -1, dist = 26;
    svg.querySelectorAll('.mx-yr').forEach((g) => {
      const b = g.getBoundingClientRect();
      const q = Math.hypot(b.x + b.width / 2 - e.clientX, b.y + b.height / 2 - e.clientY);
      if (q < dist) { dist = q; best = Number(g.dataset.y); }
    });
    return best;
  }

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    const d = Number(day.value), mo = Number(month.value), y = Number(year.value);
    D = await load();
    if (!d || !mo || !y) { err.textContent = D.ui.pick; err.hidden = false; return; }
    if (new Date(Date.UTC(y, mo - 1, d)).getUTCDate() !== d) { err.textContent = D.ui.badDate; err.hidden = false; return; }
    err.hidden = true;
    setMe({ name: '', y, mo, d, timeKnown: false, city: null }, { overwrite: false });
    draw(y, mo, d, true);
  });

  out.addEventListener('click', async (e) => {
    const p = e.target.closest('[data-p]');
    if (p) { select(p.dataset.p, true); return; }
    const y = e.target.closest('button[data-y]');
    const near = y ? Number(y.dataset.y) : nearestYear(e);
    if (near >= 0) { select(`y${near}`, true); return; }
    const act = e.target.closest('[data-act]')?.dataset.act;
    if (act === 'again') { out.hidden = true; form.scrollIntoView({ behavior: 'smooth', block: 'start' }); day.focus(); }
    if (act === 'share') {
      // the date stays in the part after #, which is never sent to a server
      const url = `${location.origin}${location.pathname}#${date}`;
      try { if (navigator.share) { await navigator.share({ text: D.ui.shareText, url }); return; } } catch (x) { if (x && x.name === 'AbortError') return; }
      try { await navigator.clipboard.writeText(`${D.ui.shareText}\n${url}`); toast(D.ui.copied); } catch { /* no clipboard */ }
    }
  });
  out.addEventListener('keydown', (e) => {
    const p = e.target.closest('.mx-node');
    if (p && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); select(p.dataset.p, true); }
  });

  // a date from a shared link or the chart page, else the one saved on this device
  const h = location.hash.match(/^#(\d{4})-(\d{1,2})-(\d{1,2})$/);
  const me = getMe();
  const known = h ? { y: +h[1], mo: +h[2], d: +h[3] } : me;
  if (known) { day.value = known.d; month.value = known.mo; year.value = known.y; }
  if (h && day.value && month.value && year.value) draw(known.y, known.mo, known.d, false);
}

main();
