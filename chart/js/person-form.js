// One person's birth-data form (date, time or 'unknown', city search), shared by the
// compatibility page and the daily horoscope page. Markup ids are '<p>-day', '<p>-city', ...

import { t, getLang } from './i18n.js';
import { searchCities, loadMeta, placeLabel } from './cities.js';

const lang = getLang();
const AR = lang === 'ar';
const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const MONTHS_AR = ['كانون الثاني', 'شباط', 'آذار', 'نيسان', 'أيار', 'حزيران', 'تموز', 'آب', 'أيلول', 'تشرين الأول', 'تشرين الثاني', 'كانون الأول'];

// day, month and year lists (also used by the life path page)
export function fillDate(day, month, year) {
  const opt = (value, label) => `<option value="${value}">${esc(label)}</option>`;
  const loc = AR ? 'ar-IQ-u-nu-latn' : lang;
  day.innerHTML = opt('', t('day')) + Array.from({ length: 31 }, (_, i) => opt(i + 1, i + 1)).join('');
  const months = AR ? MONTHS_AR
    : Array.from({ length: 12 }, (_, i) => new Intl.DateTimeFormat(loc, { month: 'long', timeZone: 'UTC' }).format(Date.UTC(2001, i, 15)));
  month.innerHTML = opt('', t('month')) + months.map((m, i) => opt(i + 1, `${i + 1} - ${m}`)).join('');
  let years = '';
  for (let y = new Date().getFullYear(); y >= 1900; y--) years += opt(y, y);
  year.innerHTML = opt('', t('year')) + years;
}

export function personForm(p, { badDate } = {}) {
  const el = (id) => document.getElementById(`${p}-${id}`);
  const state = { city: null, results: [], active: -1, seq: 0 };

  const opt = (value, label) => `<option value="${value}">${esc(label)}</option>`;
  const loc = AR ? 'ar-IQ-u-nu-latn' : lang;
  fillDate(el('day'), el('month'), el('year'));
  const h12 = new Intl.DateTimeFormat(loc, { hour: 'numeric', hour12: true, timeZone: 'UTC' });
  el('hour').innerHTML = opt('', t('hour')) + Array.from({ length: 24 }, (_, h) =>
    opt(h, `${String(h).padStart(2, '0')}  (${h12.format(Date.UTC(2001, 0, 1, h))})`)).join('');
  el('minute').innerHTML = opt('', t('minute')) + Array.from({ length: 60 }, (_, m) => opt(m, String(m).padStart(2, '0'))).join('');

  const timeKnown = () => !el('unknown').checked;
  const toggleTime = () => {
    const off = !timeKnown();
    el('hour').disabled = off;
    el('minute').disabled = off;
    el('time').classList.toggle('off', off);
    el('city-hint').hidden = !off;
    if (off) el('city-err').hidden = true;
  };
  el('unknown').addEventListener('change', toggleTime);

  // city search, as on the chart page
  const box = el('suggest');
  const input = el('city');
  const render = (list, msg) => {
    state.results = list;
    state.active = list.length ? 0 : -1;
    if (!list.length && !msg) { box.hidden = true; input.setAttribute('aria-expanded', 'false'); return; }
    box.innerHTML = list.length
      ? list.map((c, i) => {
        const main = (AR && c.nameAr) || c.name;
        const rest = placeLabel(c, lang).slice(main.length).replace(/^[،,]\s*/, '');
        return `<li role="option" id="${p}-opt-${i}" data-i="${i}" aria-selected="${i === 0}"><b>${esc(main)}</b> <span>${esc(rest)}</span></li>`;
      }).join('')
      : `<li class="empty">${esc(msg)}</li>`;
    box.hidden = false;
    input.setAttribute('aria-expanded', 'true');
  };
  const pick = (i) => {
    const c = state.results[i];
    if (!c) return;
    state.city = c;
    input.value = placeLabel(c, lang);
    render([]);
    el('city-err').hidden = true;
  };
  input.addEventListener('input', async () => {
    state.city = null;
    const seq = ++state.seq;
    if (input.value.trim().length < 2) { render([]); return; }
    try {
      const list = await searchCities(input.value, 10);
      if (seq === state.seq) render(list, list.length ? '' : t('noCity'));
    } catch {
      if (seq === state.seq) render([], t('noCity'));
    }
  });
  input.addEventListener('keydown', (e) => {
    if (box.hidden || !state.results.length) return;
    if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
      e.preventDefault();
      state.active = (state.active + (e.key === 'ArrowDown' ? 1 : -1) + state.results.length) % state.results.length;
      box.querySelectorAll('li').forEach((li, i) => li.setAttribute('aria-selected', String(i === state.active)));
      input.setAttribute('aria-activedescendant', `${p}-opt-${state.active}`);
    } else if (e.key === 'Enter') {
      e.preventDefault();
      pick(state.active);
    } else if (e.key === 'Escape') {
      render([]);
    }
  });
  input.addEventListener('focus', () => { loadMeta().catch(() => {}); });
  input.addEventListener('blur', () => setTimeout(() => render([]), 180));
  box.addEventListener('pointerdown', (e) => {
    const li = e.target.closest('li[data-i]');
    if (li) { e.preventDefault(); pick(Number(li.dataset.i)); }
  });

  return {
    // put saved data back into the form
    fill(v) {
      if (!v) return;
      if (v.name) el('name').value = v.name;
      el('day').value = v.d; el('month').value = v.mo; el('year').value = v.y;
      el('unknown').checked = !v.timeKnown;
      if (v.timeKnown) { el('hour').value = v.h; el('minute').value = v.mi; }
      toggleTime();
      if (v.city) { state.city = v.city; input.value = placeLabel(v.city, lang); }
    },
    setCity(c) {
      if (state.city || input.value) return;
      state.city = c;
      input.value = placeLabel(c, lang);
    },
    // -> the person's data, or an element to focus when something is missing
    read() {
      const n = (id) => (el(id).value === '' ? NaN : Number(el(id).value));
      const v = { name: el('name').value.trim().slice(0, 40), y: n('year'), mo: n('month'), d: n('day'),
        h: n('hour'), mi: n('minute'), timeKnown: timeKnown(), city: state.city };
      const missing = ['day', 'month', 'year'].find((id) => el(id).value === '')
        || (v.timeKnown ? ['hour', 'minute'].find((id) => el(id).value === '') : null);
      if (missing) return { focus: el(missing) };
      if (new Date(Date.UTC(v.y, v.mo - 1, v.d)).getUTCDate() !== v.d) return { focus: el('day'), msg: badDate };
      if (v.timeKnown && !state.city) { el('city-err').hidden = false; return { focus: input }; }
      return { value: v };
    },
  };
}

