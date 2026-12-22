// Life path number calculator (numerology.html): a birth date in, the life path number
// (1 to 9, or the master numbers 11, 22 and 33) with its meaning out, plus the meaning of
// every number. Texts: chart/data/numerology/<lang>.json (written for this site, public).

import { getLang } from './i18n.js';
import { fillDate } from './person-form.js';
import { getMe, setMe } from './me.js';

const lang = getLang();
const $ = (sel) => document.querySelector(sel);
const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const fill = (s, v) => s.replace(/\{(\w+)\}/g, (_, k) => (v[k] !== undefined ? v[k] : ''));

const ORDER = [1, 2, 3, 4, 5, 6, 7, 8, 9, 11, 22, 33];
const MASTER = new Set([11, 22, 33]);
// numbers that get on well with each one (the classic numerology pairings)
const MATCH = {
  1: [3, 5, 9], 2: [4, 6, 8], 3: [1, 5, 6, 9], 4: [2, 7, 8], 5: [1, 3, 7], 6: [2, 3, 8, 9],
  7: [4, 5, 9], 8: [2, 4, 6], 9: [1, 3, 6, 7], 11: [2, 4, 6, 22], 22: [4, 6, 8, 11], 33: [3, 6, 9],
};

const sumDigits = (n) => String(n).split('').reduce((a, d) => a + Number(d), 0);

// n reduced to one digit, keeping 11, 22 and 33; returns every step: [1995, 24, 6]
export function reduce(n) {
  const chain = [n];
  while (n > 9 && !MASTER.has(n)) {
    n = sumDigits(n);
    chain.push(n);
  }
  return chain;
}

// the life path number of a date and the steps that lead to it
export function lifePath(y, mo, d) {
  const parts = [reduce(d), reduce(mo), reduce(y)];
  const total = reduce(parts.reduce((a, c) => a + c[c.length - 1], 0));
  return { parts, total, n: total[total.length - 1] };
}

// "1 + 9 + 9 + 5 = 24 → 2 + 4 = 6"
function chainText(chain, start) {
  let out = start;
  for (let i = 1; i < chain.length; i++) {
    const sum = `${String(chain[i - 1]).split('').join(' + ')} = ${chain[i]}`;
    out = out ? `${out} → ${sum}` : sum;
  }
  return out || String(chain[0]);
}

let T = null;
const load = () => (T ||= fetch(new URL(`../data/numerology/${lang}.json`, import.meta.url))
  .then((r) => { if (!r.ok) throw new Error(String(r.status)); return r.json(); })
  .catch(() => fetch(new URL('../data/numerology/en.json', import.meta.url)).then((r) => r.json())));

function meaning(D, n, { steps, own } = {}) {
  const U = D.ui;
  const N = D.numbers[n];
  const ltr = (s) => `<bdi dir="ltr">${esc(s)}</bdi>`;
  let html = '<div class="n-head">' +
    `<p class="n-label">${esc(own ? U.yourNumber : fill(U.number, { n }))}</p>` +
    `<div class="n-num${MASTER.has(n) ? ' master' : ''}" aria-hidden="true">${n}</div>` +
    (MASTER.has(n) ? `<p class="n-badge">${esc(U.master)}</p>` : '') +
    `<h2>${esc(N.title)}</h2>` +
    `<p class="n-keys">${N.keys.map((k) => `<span>${esc(k)}</span>`).join('')}</p></div>`;
  if (steps) {
    const [d, mo, y] = steps.parts;
    const total = steps.parts.map((c) => c[c.length - 1]).join(' + ');
    html += `<section class="n-steps"><h3>${esc(U.steps)}</h3><ul>` +
      `<li><span>${esc(U.day)}</span>${ltr(chainText(d, ''))}</li>` +
      `<li><span>${esc(U.month)}</span>${ltr(chainText(mo, ''))}</li>` +
      `<li><span>${esc(U.year)}</span>${ltr(chainText(y, ''))}</li>` +
      `<li class="sum"><span>${esc(U.total)}</span>${ltr(chainText(steps.total, `${total} = ${steps.total[0]}`))}</li>` +
      '</ul></section>';
  }
  const card = (key) => `<section class="d-card"><h3>${esc(U[key])}</h3><p>${esc(N[key])}</p></section>`;
  html += card('personality') + card('love') + card('work') + card('challenge');
  html += `<section class="d-tip"><h3>${esc(U.advice)}</h3><p>${esc(N.advice)}</p></section>`;
  html += `<div class="n-match"><h3>${esc(U.match)}</h3><p>` +
    MATCH[n].map((m) => `<button type="button" class="n-chip" data-n="${m}">${m}</button>`).join('') + '</p></div>';
  if (own) {
    html += '<div class="n-actions">' +
      `<button type="button" class="draw" data-act="share"><span>${esc(U.share)}</span></button>` +
      `<button type="button" class="linkish" data-act="again">${esc(U.again)}</button></div>`;
  }
  return html;
}

function toast(msg) {
  const el = $('#toast');
  el.textContent = msg;
  el.hidden = false;
  clearTimeout(toast.t);
  toast.t = setTimeout(() => { el.hidden = true; }, 2600);
}

async function share(D, n) {
  const url = `${location.origin}${location.pathname}#n${n}`;
  const text = fill(D.ui.shareText, { n, title: D.numbers[n].title });
  try {
    if (navigator.share) { await navigator.share({ text, url }); return; }
  } catch (e) { if (e && e.name === 'AbortError') return; }
  try { await navigator.clipboard.writeText(`${text}\n${url}`); toast(D.ui.copied); } catch { /* no clipboard */ }
}

// one number's meaning in the box under the list of all numbers
function read(D, n, scroll = true) {
  const box = $('#num-read');
  box.innerHTML = meaning(D, n);
  box.hidden = false;
  document.querySelectorAll('#num-list .n-pick').forEach((b) => b.setAttribute('aria-pressed', String(Number(b.dataset.n) === n)));
  if (scroll) box.scrollIntoView({ behavior: 'smooth', block: 'start' });
}

async function main() {
  const form = $('#form');
  const day = $('#n-day'), month = $('#n-month'), year = $('#n-year');
  fillDate(day, month, year);
  const me = getMe();
  if (me) { day.value = me.d; month.value = me.mo; year.value = me.y; }

  const D = await load();
  $('#num-list').innerHTML = ORDER.map((n) =>
    `<button type="button" role="listitem" class="n-pick${MASTER.has(n) ? ' master' : ''}" data-n="${n}" aria-pressed="false">` +
    `<b>${n}</b><span>${esc(D.numbers[n].title)}</span></button>`).join('');

  const err = $('#n-err');
  const out = $('#num');
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const d = Number(day.value), mo = Number(month.value), y = Number(year.value);
    if (!d || !mo || !y) { err.textContent = D.ui.pick; err.hidden = false; return; }
    const dt = new Date(Date.UTC(y, mo - 1, d));
    if (dt.getUTCDate() !== d) { err.textContent = D.ui.badDate; err.hidden = false; return; }
    err.hidden = true;
    const r = lifePath(y, mo, d);
    out.innerHTML = meaning(D, r.n, { steps: r, own: true });
    out.hidden = false;
    out.dataset.n = r.n;
    setMe({ name: '', y, mo, d, timeKnown: false, city: null }, { overwrite: false });
    out.scrollIntoView({ behavior: 'smooth', block: 'start' });
  });

  document.addEventListener('click', (e) => {
    const b = e.target.closest('[data-n], [data-act]');
    if (!b || !b.closest('.num-main')) return;
    if (b.dataset.act === 'share') share(D, Number(out.dataset.n));
    else if (b.dataset.act === 'again') { out.hidden = true; form.scrollIntoView({ behavior: 'smooth', block: 'start' }); day.focus(); }
    else if (b.dataset.n) read(D, Number(b.dataset.n));
  });

  // a shared link (#n7) opens that number's meaning
  const m = location.hash.match(/^#n(\d{1,2})$/);
  if (m && D.numbers[m[1]]) read(D, Number(m[1]));
}

main();
