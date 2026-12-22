// Sign calculators (rising, Moon, Venus, Big Three): one birth-data form, the sign of the
// asked points, and the reading of each from the book (loaded at run time, never in the page).
// The page sets data-calc="asc" | "moon" | "venus" | "sun,moon,asc" on <main>, and its
// words in <script type="application/json" id="calc-text">.

import { personForm } from './person-form.js';
import { computeChart, loadEngine } from './astro.js';
import { localToUtc } from './tz.js';
import { loadReadings } from './readings.js';
import { getMe, setMe } from './me.js';
import { visitorCity } from './cities.js';
import { SIGNS } from './i18n.js';

const main = document.querySelector('[data-calc]');
const WANT = main.dataset.calc.split(',');
const L = JSON.parse(document.getElementById('calc-text').textContent);
const UP = main.dataset.up || '';
const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const out = document.getElementById('calc-result');
const btn = document.getElementById('calc');

const form = personForm('a', { badDate: L.badDate });
const saved = getMe();
if (saved) form.fill(saved);
else visitorCity().then((c) => c && form.setCity(c)).catch(() => {});
const warm = () => { loadEngine().catch(() => {}); loadReadings().catch(() => {}); };
document.getElementById('form').addEventListener('focusin', warm, { once: true });

const utcOf = (v, h, mi) => (v.city && v.city.tz ? localToUtc(v.y, v.mo, v.d, h, mi, v.city.tz).utcMs : Date.UTC(v.y, v.mo - 1, v.d, h, mi));
const signOf = (lon) => SIGNS[Math.floor((((lon % 360) + 360) % 360) / 30)];
const dm = (lon) => { const x = ((lon % 30) + 30) % 30; let d = Math.floor(x), m = Math.round((x - d) * 60); if (m === 60) { d += 1; m = 0; } return `${d}°${String(m).padStart(2, '0')}′`; };

async function signs(v) {
  const lat = v.city ? v.city.lat : 0, lon = v.city ? v.city.lon : 0;
  if (v.timeKnown) {
    const c = await computeChart({ utcMs: utcOf(v, v.h, v.mi), lat, lon, hsys: 'P', timeKnown: true });
    return Object.fromEntries(WANT.map((id) => [id, { sign: signOf(c.byId[id].lon), deg: dm(c.byId[id].lon), alt: null }]));
  }
  // no birth time: the sign at the start and end of the day; two signs when it changed that day
  const [a, b] = await Promise.all([0, 23 * 60 + 59].map((m) => computeChart({ utcMs: utcOf(v, Math.floor(m / 60), m % 60), lat, lon, hsys: 'P', timeKnown: false })));
  const res = {};
  for (const id of WANT) {
    if (id === 'asc') { res.asc = null; continue; }
    const s1 = signOf(a.byId[id].lon), s2 = signOf(b.byId[id].lon);
    res[id] = { sign: s1, deg: null, alt: s1 !== s2 ? s2 : null };
  }
  return res;
}

function card(id, r, book) {
  if (!r) return `<article class="calc-card"><h3>${esc(L.points[id])}</h3><p>${esc(L.needTime)}</p></article>`;
  const name = L.signs[r.sign];
  const img = (s) => `<img class="calc-sign" src="${UP}signs/${s}.webp" alt="" width="64" height="64">`;
  const head = r.alt
    ? `${esc(L.your.replace('{point}', L.points[id]).replace('{sign}', `${name} ${L.or} ${L.signs[r.alt]}`))}`
    : `${esc(L.your.replace('{point}', L.points[id]).replace('{sign}', name))}`;
  const text = book && (id === 'asc' ? book.asc && book.asc[r.sign] : book.sign && book.sign[id] && book.sign[id][r.sign]);
  return `<article class="calc-card"><div class="calc-head">${img(r.sign)}<div><h3>${head}</h3>` +
    (r.deg ? `<p class="calc-deg">${esc(r.deg)} ${esc(name)}</p>` : '') +
    (r.alt ? `<p class="calc-deg">${esc(L.changed)}</p>` : '') + '</div></div>' +
    (text ? `<p>${esc(text)}</p>` : '') +
    `<p><a href="sign-${r.sign}.html">${esc(L.more.replace('{sign}', name))}</a></p></article>`;
}

document.getElementById('form').addEventListener('submit', async (e) => {
  e.preventDefault();
  const r = form.read();
  if (!r.value) { if (r.msg) alert(r.msg); r.focus && r.focus.focus(); return; }
  const v = r.value;
  btn.disabled = true;
  document.getElementById('loading').hidden = false;
  try {
    const [res, book] = await Promise.all([signs(v), loadReadings().catch(() => null)]);
    setMe(v, { overwrite: false });
    out.innerHTML = `<h2>${esc(L.resultTitle)}</h2>` + WANT.map((id) => card(id, res[id], book)).join('') +
      `<p class="signs-links"><a class="s-btn" href="chart.html">${esc(L.fullChart)}</a></p>`;
    out.hidden = false;
    out.scrollIntoView({ behavior: 'smooth', block: 'start' });
  } catch {
    alert(L.error);
  } finally {
    btn.disabled = false;
    document.getElementById('loading').hidden = true;
  }
});
