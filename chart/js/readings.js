// Free chart reading from Emy's book "الدليل الشامل لتحليل جميع المواقع الفلكية".
// Arabic is the book's own text, word for word; other languages are translations.
// Files: chart/data/readings/<lang>.json (see tools/build-readings.py).

import { SIGNS, t, nameOf, getLang } from './i18n.js';
import { split, norm360 } from './astro.js';
import { icon, pointColor, SIGN_COLORS } from './wheel.js';

const BASE = new URL('../data/readings/', import.meta.url);
const cache = new Map();

export function loadReadings(lang = getLang()) {
  if (!cache.has(lang)) {
    const p = fetch(new URL(`${lang}.json`, BASE))
      .then((r) => { if (!r.ok) throw new Error(String(r.status)); return r.json(); })
      .then((book) => { if (book) book.lang ||= lang; return book; })   // remembers which language was found
      .catch(() => (lang === 'en' ? null : loadReadings('en')));
    cache.set(lang, p);
  }
  return cache.get(lang);
}

// Modern rulers, as used throughout the book's chapters on house rulers.
export const RULERS = {
  aries: 'mars', taurus: 'venus', gemini: 'mercury', cancer: 'moon', leo: 'sun', virgo: 'mercury',
  libra: 'venus', scorpio: 'pluto', sagittarius: 'jupiter', capricorn: 'saturn', aquarius: 'uranus', pisces: 'neptune',
};

// bodies in the order the book treats them
const BODIES = ['sun', 'moon', 'mercury', 'venus', 'mars', 'jupiter', 'saturn', 'uranus', 'neptune', 'pluto',
  'chiron', 'lilith', 'juno', 'node', 'southnode', 'fortune', 'ceres', 'vesta', 'pallas'];

const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const signOf = (lon) => SIGNS[split(lon).sign];

function houseOf(lon, cusps) {
  for (let h = 1; h <= 12; h++) {
    const a = cusps[h];
    const b = cusps[h === 12 ? 1 : h + 1];
    if (norm360(lon - a) < norm360(b - a)) return h;
  }
  return 1;
}

function card(id, iconHtml, title, paragraphs) {
  const body = paragraphs.filter(Boolean).map((p) => `<p>${esc(p)}</p>`).join('');
  if (!body) return '';
  return `<article class="reading" id="${id}"><h4>${iconHtml}<span>${esc(title)}</span></h4>${body}</article>`;
}

function section(id, title, inner, open) {
  if (!inner) return '';
  return `<details class="r-sec" id="${id}"${open ? ' open' : ''}><summary>${esc(title)}</summary><div class="r-body">${inner}</div></details>`;
}

// The reading of one table line: "cusp:4", "sign:venus" or "house:venus". '' when the book has none.
export function rowReading(chart, book, key) {
  if (!book) return '';
  const [kind, id] = key.split(':');
  let parts = [];
  if (kind === 'cusp') {
    const s = signOf(chart.cusps[id]);
    const rh = chart.byId[RULERS[s]]?.house;
    parts = [id === '1' ? book.asc?.[s] : '', book.signHouse?.[s]?.[id], rh ? book.ruler?.[id]?.[String(rh)] : ''];
  } else {
    const p = chart.byId[id];
    parts = [kind === 'sign' ? book.sign?.[id]?.[signOf(p.lon)] : book.house?.[id]?.[String(p.house)]];
  }
  const dir = book.lang === 'ar' ? 'rtl' : 'ltr';
  const body = parts.filter(Boolean).map((x) => `<p>${esc(x)}</p>`).join('');
  return body && `<div class="row-text" dir="${dir}" lang="${book.lang}">${body}</div>`;
}

export function renderReport(chart, book) {
  if (!book) return '';
  const lang = getLang();
  // the reading is in the book's language; headings follow the page language
  const textDir = lang === 'ar' || lang === 'fa' ? 'rtl' : 'ltr';
  const byId = { ...chart.byId };
  // the South Node is opposite the North Node
  const node = byId.node;
  const south = { id: 'southnode', kind: 'minor', lon: norm360(node.lon + 180) };
  if (chart.cusps) south.house = houseOf(south.lon, chart.cusps);
  byId.southnode = south;

  let html = `<section class="report" dir="${textDir}"><h2>${esc(t('report'))}</h2>`;
  // a language without its own translation of the readings shows the English text, and says so
  if (book.lang && book.lang !== lang && t('rLangNote')) html += `<p class="note">${esc(t('rLangNote'))}</p>`;

  if (chart.cusps) {
    const s = signOf(chart.byId.asc.lon);
    html += section('r-asc', t('rAsc'),
      card('read-asc', icon(s, SIGN_COLORS[SIGNS.indexOf(s) % 4]), t('hAsc')(nameOf(s)), [book.asc?.[s]]), true);
  } else {
    html += `<p class="note">${esc(t('rNoTime'))}</p>`;
  }

  let bodies = '';
  for (const id of BODIES) {
    const p = byId[id];
    if (!p || (id === 'fortune' && !chart.cusps)) continue;
    const s = signOf(p.lon);
    const name = nameOf(id);
    const parts = [book.sign?.[id]?.[s]];
    let title = t('hSign')(name, nameOf(s));
    if (chart.cusps && p.house) {
      parts.push(book.house?.[id]?.[String(p.house)]);
      title += lang === 'ar' ? `، ${t('inHouse')(p.house)}` : `, ${t('inHouse')(p.house)}`;
    }
    bodies += card(`read-${id}`, icon(id === 'southnode' ? 'node' : id, pointColor(id, p.kind)), title, parts);
  }
  html += section('r-bodies', t('rBodies'), bodies, !chart.cusps);

  if (chart.cusps) {
    let cusps = '';
    let rulers = '';
    for (let h = 1; h <= 12; h++) {
      const s = signOf(chart.cusps[h]);
      cusps += card(`read-cusp-${h}`, icon(s, SIGN_COLORS[SIGNS.indexOf(s) % 4]), t('hCusp')(nameOf(s), h),
        [book.signHouse?.[s]?.[String(h)]]);
      const rulerId = RULERS[s];
      const rh = byId[rulerId]?.house;
      if (rh) {
        rulers += card(`read-ruler-${h}`, icon(rulerId, pointColor(rulerId, 'planet')),
          t('hRuler')(h, nameOf(rulerId), rh), [book.ruler?.[String(h)]?.[String(rh)]]);
      }
    }
    html += section('r-cusps', t('rCusps'), cusps, false);
    html += section('r-rulers', t('rRulers'), rulers, false);
  }
  return html + '</section>';
}
