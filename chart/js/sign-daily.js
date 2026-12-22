// "<Sign> horoscope today" pages: today's (or tomorrow's) sky read through the sign's whole-sign
// houses (the sign is the 1st house), with the same texts as the personal daily horoscope.
// <main data-sign="leo"> says which sign; the reading is drawn into #sd-box.

import { getLang, SIGNS } from './i18n.js';
import { computeChart, norm360 } from './astro.js';
import { icon, pointColor, SIGN_COLORS } from './wheel.js';

const lang = getLang();
const LOCALES = { en: 'en-US' };
const locale = LOCALES[lang] || lang;
const main = document.querySelector('[data-sign]');
const base = SIGNS.indexOf(main.dataset.sign);
const box = document.getElementById('sd-box');
const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const DATA = new URL('../data/', import.meta.url);
const getJson = (dir) => fetch(new URL(`${dir}/${lang}.json`, DATA)).then((r) => r.json())
  .catch(() => fetch(new URL(`${dir}/en.json`, DATA)).then((r) => r.json()));
const signOf = (lon) => Math.floor(norm360(lon) / 30);

function noonOf(offset) {
  const d = new Date();
  d.setHours(12, 0, 0, 0);
  d.setDate(d.getDate() + offset);
  return d.getTime();
}

const bare = (s) => {
  const rest = s.replace(/^[^:：]{1,40}[:：]\s*/, '');
  return rest.charAt(0).toLocaleUpperCase(locale) + rest.slice(1);
};

function render(sky, T, S, offset) {
  const U = T.ui;
  const house = (id) => ((signOf(sky[id].lon) - base + 12) % 12) + 1;
  const hMoon = house('moon');
  const retro = ['mercury', 'venus', 'mars'].filter((id) => sky[id].speed < 0).map((id) => T.retro[id]);
  const day = new Intl.DateTimeFormat(locale, { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' }).format(noonOf(offset));
  const card = (topic, ic, paras) => `<section class="d-card"><h2>${icon(ic, pointColor(ic))}<span>${esc(U[topic])}</span></h2>` +
    paras.map((p) => `<p>${esc(p)}</p>`).join('') + '</section>';
  let html = `<div class="d-head"><div class="d-days" role="tablist">` +
    `<button type="button" role="tab" data-day="0" aria-selected="${offset === 0}">${esc(U.today)}</button>` +
    `<button type="button" role="tab" data-day="1" aria-selected="${offset === 1}">${esc(U.tomorrow)}</button></div>` +
    `<p class="d-date">${esc(day)}</p></div>`;
  html += card('mood', 'moon', [T.moon[hMoon], ...retro]);
  html += card('love', 'venus', [T.venus[house('venus')], bare(T.moonLove[hMoon])]);
  html += card('work', 'mars', [T.mars[house('mars')], T.mercury[house('mercury')], bare(T.moonWork[hMoon])]);
  html += '<section class="d-card d-small">' +
    `<div><h3>${icon('sun', pointColor('sun'))}<span>${esc(U.monthTitle)}</span></h3><p>${esc(T.sun[house('sun')])}</p></div>` +
    `<div><h3>${icon('jupiter', pointColor('jupiter'))}<span>${esc(U.luckTitle)}</span></h3><p>${esc(T.jupiter[house('jupiter')])}</p></div></section>`;
  html += `<section class="d-tip"><h3>${esc(U.tipTitle)}</h3><p>${esc(bare(T.tip[hMoon]))}</p></section>`;
  const ms = signOf(sky.moon.lon);
  if (S && S.moonSign && S.moonSign[SIGNS[ms]]) {
    html += `<section class="d-card d-sky"><h3>${icon(SIGNS[ms], SIGN_COLORS[ms % 4])}<span>${esc(U.skyTitle)}</span></h3>` +
      `<p>${esc(S.moonSign[SIGNS[ms]])}</p></section>`;
  }
  return html;
}

let texts = null;
async function show(offset) {
  if (!texts) texts = Promise.all([getJson('daily'), getJson('today')]);
  const [T, S] = await texts;
  const sky = (await computeChart({ utcMs: noonOf(offset), lat: 0, lon: 0, hsys: 'P', timeKnown: false })).byId;
  box.innerHTML = render(sky, T, S, offset);
  box.classList.add('ready');
  box.querySelectorAll('[data-day]').forEach((b) => b.addEventListener('click', () => show(Number(b.dataset.day))));
}

show(0).catch(() => { box.hidden = true; });
