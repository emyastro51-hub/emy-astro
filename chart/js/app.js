// Birth chart page: form, city search, chart, tables, save / share / download.

import { t, getLang } from './i18n.js';
import { loadEngine, computeChart, HOUSE_SYSTEMS } from './astro.js';
import { localToUtc, fixedToUtc, formatOffset } from './tz.js';
import { searchCities, loadMeta, placeLabel, visitorCity, NEW_YORK } from './cities.js';
import { renderWheel } from './wheel.js';
import { renderTables, describe } from './tables.js';
import { loadReadings, renderReport, rowReading } from './readings.js';
import { setMe, bump } from './me.js';

// The chart wheel is switched off (owner, 2026-12-23): form, tables and readings only.
// To bring it back set this to true (also restores the opening sky chart and the image download).
const SHOW_WHEEL = false;

const $ = (sel) => document.querySelector(sel);
const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

const MONTHS = {
  ar: ['كانون الثاني', 'شباط', 'آذار', 'نيسان', 'أيار', 'حزيران', 'تموز', 'آب', 'أيلول', 'تشرين الأول', 'تشرين الثاني', 'كانون الأول'],
  en: ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'],
};
const STORE = 'emy-charts';
const locale = () => (getLang() === 'ar' ? 'ar-IQ-u-nu-latn' : getLang());

const state = {
  city: null,          // picked search result
  manual: false,       // coordinates / offset typed by hand
  chart: null,         // last computed chart
  input: null,         // the parameters that produced it
  selected: null,      // id of the point shown in the info bar
  hsys: 'P',
};

// ---------- small helpers ----------

function toast(msg) {
  const el = $('#toast');
  el.textContent = msg;
  el.hidden = false;
  clearTimeout(toast.timer);
  toast.timer = setTimeout(() => { el.hidden = true; }, 2600);
}


function wallDate(y, mo, d, h, mi) {
  const x = new Date(0);
  x.setUTCFullYear(y, mo - 1, d);
  x.setUTCHours(h, mi, 0, 0);
  return x;
}

// ---------- language ----------

function applyLang() {
  document.title = t('titleTag');
  for (const el of document.querySelectorAll('[data-t]')) el.textContent = t(el.dataset.t);
  for (const el of document.querySelectorAll('[data-ph]')) el.placeholder = t(el.dataset.ph);
  fillSelects();
  showPlace();
  if (state.chart) showChart();
}

// ---------- form ----------

function fillSelects() {
  const lang = getLang();
  const keep = (sel) => sel.value;
  const day = $('#day'); const month = $('#month'); const year = $('#year');
  const hour = $('#hour'); const minute = $('#minute');
  const v = [day, month, year, hour, minute].map(keep);
  const opt = (value, label) => `<option value="${value}">${esc(label)}</option>`;
  day.innerHTML = opt('', t('day')) + Array.from({ length: 31 }, (_, i) => opt(i + 1, i + 1)).join('');
  const loc = locale();
  const names = lang === 'ar' ? MONTHS.ar
    : Array.from({ length: 12 }, (_, i) => new Intl.DateTimeFormat(loc, { month: 'long', timeZone: 'UTC' }).format(Date.UTC(2001, i, 15)));
  month.innerHTML = opt('', t('month')) + names.map((m, i) => opt(i + 1, `${i + 1} - ${m}`)).join('');
  const now = new Date().getFullYear();
  let years = '';
  for (let y = now + 5; y >= 1800; y--) years += opt(y, y);
  year.innerHTML = opt('', t('year')) + years;
  const h12 = new Intl.DateTimeFormat(loc, { hour: 'numeric', hour12: true, timeZone: 'UTC' });
  hour.innerHTML = opt('', t('hour')) + Array.from({ length: 24 }, (_, h) =>
    opt(h, `${String(h).padStart(2, '0')}  (${h12.format(Date.UTC(2001, 0, 1, h))})`)).join('');
  minute.innerHTML = opt('', t('minute')) + Array.from({ length: 60 }, (_, m) => opt(m, String(m).padStart(2, '0'))).join('');
  [day, month, year, hour, minute].forEach((sel, i) => { sel.value = v[i]; });
}

function readForm() {
  const n = (id) => (($(id).value === '') ? NaN : Number($(id).value));
  return {
    name: $('#name').value.trim().slice(0, 60),
    y: n('#year'), mo: n('#month'), d: n('#day'),
    h: n('#hour'), mi: n('#minute'),
    timeKnown: !$('#unknown').checked,
  };
}

function setForm(p) {
  $('#name').value = p.name || '';
  $('#year').value = p.y; $('#month').value = p.mo; $('#day').value = p.d;
  $('#unknown').checked = !p.timeKnown;
  toggleTime();
  if (p.timeKnown) { $('#hour').value = p.h; $('#minute').value = p.mi; }
}

function toggleTime() {
  const off = $('#unknown').checked;
  $('#hour').disabled = off;
  $('#minute').disabled = off;
  $('.time-row').classList.toggle('off', off);
  showPlace();
}

// birth instant in UT for the current form and place
function resolveTime(f) {
  const h = f.timeKnown ? f.h : 12;
  const mi = f.timeKnown ? f.mi : 0;
  if (state.manual) return fixedToUtc(f.y, f.mo, f.d, h, mi, Number($('#m-off').value));
  return localToUtc(f.y, f.mo, f.d, h, mi, state.city.tz);
}

// the line under the city box: the city and its time zone
function showPlace() {
  const box = $('#picked');
  if (!state.city && !state.manual) { box.hidden = true; return; }
  box.hidden = false;
  const f = readForm();
  let tz = '';
  if (!state.manual && [f.y, f.mo, f.d].every(Number.isFinite)) {
    const { offset } = resolveTime({ ...f, h: Number.isFinite(f.h) ? f.h : 12, mi: Number.isFinite(f.mi) ? f.mi : 0 });
    tz = ` · ${t('tz')}: <bdi dir="ltr">${t('utc')}${formatOffset(offset)}</bdi> (${t('tzAuto')})`;
  }
  if (state.manual) {
    $('#picked-text').innerHTML = esc(t('manual'));
  } else {
    const c = state.city;
    $('#picked-text').innerHTML = `<b>${esc(placeLabel(c, getLang()))}</b>${tz ? `<br>${tz.replace(/^ · /, '')}` : ''}`;
  }
}

// ---------- city search ----------

let searchSeq = 0;
let results = [];
let active = -1;

function renderSuggestions(list, msg) {
  const box = $('#suggest');
  results = list;
  active = list.length ? 0 : -1;
  if (!list.length && !msg) { box.hidden = true; $('#city').setAttribute('aria-expanded', 'false'); return; }
  box.innerHTML = list.length
    ? list.map((c, i) => {
      const lang = getLang();
      const main = (lang === 'ar' && c.nameAr) || c.name;
      const rest = placeLabel(c, lang).slice(main.length).replace(/^[،,]\s*/, '');
      return `<li role="option" id="opt-${i}" data-i="${i}" aria-selected="${i === active}"><b>${esc(main)}</b> <span>${esc(rest)}</span></li>`;
    }).join('')
    : `<li class="empty">${esc(msg)}</li>`;
  box.hidden = false;
  $('#city').setAttribute('aria-expanded', 'true');
  $('#city').setAttribute('aria-activedescendant', active >= 0 ? `opt-${active}` : '');
}

async function onCityInput() {
  const text = $('#city').value;
  state.city = null;
  showPlace();
  const seq = ++searchSeq;
  if (text.trim().length < 2) { renderSuggestions([]); return; }
  try {
    const list = await searchCities(text, 10);
    if (seq !== searchSeq) return;
    renderSuggestions(list, list.length ? '' : t('noCity'));
  } catch {
    if (seq === searchSeq) renderSuggestions([], t('noCity'));
  }
}

function pickCity(i) {
  const c = results[i];
  if (!c) return;
  state.city = c;
  state.manual = false;
  $('#manual').hidden = true;
  $('#city').value = placeLabel(c, getLang());
  renderSuggestions([]);
  $('#city-err').hidden = true;
  showPlace();
}

function onCityKey(e) {
  const box = $('#suggest');
  if (box.hidden || !results.length) return;
  if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
    e.preventDefault();
    active = (active + (e.key === 'ArrowDown' ? 1 : -1) + results.length) % results.length;
    box.querySelectorAll('li').forEach((li, i) => li.setAttribute('aria-selected', String(i === active)));
    $('#city').setAttribute('aria-activedescendant', `opt-${active}`);
  } else if (e.key === 'Enter') {
    e.preventDefault();
    pickCity(active);
  } else if (e.key === 'Escape') {
    renderSuggestions([]);
  }
}

// ---------- chart ----------

function paramsFromForm() {
  const f = readForm();
  if (![f.y, f.mo, f.d].every(Number.isFinite) || (f.timeKnown && ![f.h, f.mi].every(Number.isFinite))) return null;
  const p = { ...f, hs: state.hsys };
  if (state.manual) {
    p.lat = Number($('#m-lat').value);
    p.lon = Number($('#m-lon').value);
    p.off = Number($('#m-off').value);
    if (![p.lat, p.lon, p.off].every(Number.isFinite) || Math.abs(p.lat) > 90 || Math.abs(p.lon) > 180) return 'place';
  } else {
    if (!state.city) return 'place';
    Object.assign(p, { lat: state.city.lat, lon: state.city.lon, tz: state.city.tz, city: state.city });
  }
  return p;
}

// the sky at this moment over a city: the chart the page opens on, like astrotheme
function skyNow(city) {
  const parts = {};
  for (const x of new Intl.DateTimeFormat('en-US', {
    timeZone: city.tz, year: 'numeric', month: 'numeric', day: 'numeric', hour: 'numeric', minute: 'numeric', hourCycle: 'h23',
  }).formatToParts(new Date())) parts[x.type] = Number(x.value);
  return {
    name: '', y: parts.year, mo: parts.month, d: parts.day, h: parts.hour % 24, mi: parts.minute, timeKnown: true,
    hs: state.hsys, lat: city.lat, lon: city.lon, tz: city.tz, city, sky: true,
  };
}

async function draw(p) {
  const btn = $('#draw');
  btn.disabled = true;
  $('#loading').hidden = false;
  try {
    const h = p.timeKnown ? p.h : 12;
    const mi = p.timeKnown ? p.mi : 0;
    const time = p.tz ? localToUtc(p.y, p.mo, p.d, h, mi, p.tz) : fixedToUtc(p.y, p.mo, p.d, h, mi, p.off);
    const chart = await computeChart({ utcMs: time.utcMs, lat: p.lat, lon: p.lon, hsys: p.hs || 'P', timeKnown: p.timeKnown });
    state.chart = chart;
    state.input = { ...p, utcMs: time.utcMs, offset: time.offset };
    state.selected = null;
    state.hsys = p.hs || 'P';
    $('#hsys').value = state.hsys;
    showChart();
    $('#mx-link').hidden = !!p.sky;
    if (!p.sky) $('#mx-link a').href = `matrix.html#${p.y}-${p.mo}-${p.d}`;
    $('#pro-box').hidden = !!p.sky;   // the readings offer follows the visitor's own chart, not the sky now
    $('#result').hidden = false;
    if (!p.sky) {
      writeUrl(p);
      $('#result').scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  } catch (err) {
    toast(err instanceof RangeError ? t('errDate') : t('errEngine'));
    console.error(err);
  } finally {
    btn.disabled = false;
    $('#loading').hidden = true;
  }
}

function headerHtml() {
  const p = state.input;
  const lang = getLang();
  const loc = locale();
  const h = p.timeKnown ? p.h : 12;
  const mi = p.timeKnown ? p.mi : 0;
  const wall = wallDate(p.y, p.mo, p.d, h, mi);
  const dateTxt = new Intl.DateTimeFormat(loc, { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' }).format(wall);
  const timeFmt = { hour: '2-digit', minute: '2-digit', hour12: true, timeZone: 'UTC' };
  const timeTxt = p.timeKnown ? new Intl.DateTimeFormat(loc, timeFmt).format(wall) : '';
  const ut = new Intl.DateTimeFormat(loc, timeFmt).format(new Date(p.utcMs));
  const place = p.city ? placeLabel(p.city, lang) : t('manual');
  const title = p.sky ? t('skyNow') : p.name;
  return `${title ? `<p class="h-name">${esc(title)}</p>` : ''}` +
    `<p class="h-date">${esc(dateTxt)}${timeTxt ? ` <bdi>${esc(timeTxt)}</bdi>` : ''}</p>` +
    `<p class="h-place">${esc(place)}</p>` +
    // no latitude/longitude on the chart (owner, 2026-12-21): time zone and UT only
    `<p class="h-coord"><bdi dir="ltr">${t('utc')}${formatOffset(p.offset)}</bdi>` +
    `${p.timeKnown ? `${lang === 'ar' ? '، ' : ', '}<bdi>${esc(ut)}</bdi> ${esc(t('ut'))}` : ''}</p>`;
}

function showInfo() {
  const bar = $('#infobar');
  if (state.selected) {
    bar.className = 'infobar on';
    const target = state.selected === 'asc' ? 'read-asc' : `read-${state.selected}`;
    const hasReading = !state.input?.sky && !['mc', 'vertex', 'eastpoint'].includes(state.selected);
    bar.innerHTML = describe(state.chart, state.selected) +
      (hasReading ? `<a class="read-link" href="#${target}">${t('readMore')}</a>` : '');
  } else {
    bar.className = 'infobar';
    bar.textContent = t('selectHint');
  }
}

function showChart() {
  const chart = state.chart;
  $('#head').innerHTML = headerHtml();
  $('#wheel').innerHTML = SHOW_WHEEL ? renderWheel(chart, { selected: state.selected }) : '';
  if (SHOW_WHEEL) showInfo();
  $('#wheel').hidden = $('#infobar').hidden = $('#download').hidden = !SHOW_WHEEL;
  const notes = [];
  if (!chart.timeKnown) notes.push(t('noHouses'));
  if (chart.polarFallback) notes.push(t('polar'));
  $('#note').hidden = !notes.length;
  $('#note').textContent = notes.join(' ');
  $('#hsys-wrap').hidden = !chart.timeKnown;
  $('#tables').innerHTML = (SHOW_WHEEL || state.input?.sky ? '' : `<p class="tap-hint">${esc(t('tapRow'))}</p>`) + renderTables(chart);
  const report = $('#report');
  if (state.input?.sky) {
    // the sky chart is nobody's birth chart, so no reading: invite the visitor to enter theirs
    report.innerHTML = `<p class="sky-note">${esc(t('skyHint'))}</p>`;
    return;
  }
  report.innerHTML = `<p class="loading">${t('rLoading')}</p>`;
  loadReadings().then((book) => {
    if (state.chart !== chart) return;
    report.innerHTML = renderReport(chart, book);
    armRows(chart, book);
  });
}

// each table line that has a reading opens it right under the line
function armRows(chart, book) {
  for (const tr of document.querySelectorAll('#tables tr[data-r]')) {
    if (!rowReading(chart, book, tr.dataset.r)) continue;
    tr.classList.add('can-read');
    tr.tabIndex = 0;
    tr.setAttribute('aria-expanded', 'false');
    tr.onclick = () => toggleRow(tr, chart, book);
    tr.onkeydown = (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); toggleRow(tr, chart, book); } };
  }
}

function toggleRow(tr, chart, book) {
  const open = tr.getAttribute('aria-expanded') === 'true';
  tr.setAttribute('aria-expanded', String(!open));
  if (open) { tr.nextElementSibling.remove(); return; }
  const row = document.createElement('tr');
  row.className = 'row-read';
  row.innerHTML = `<td colspan="${tr.cells.length}">${rowReading(chart, book, tr.dataset.r)}</td>`;
  tr.after(row);
}

// open the section that holds a reading, then scroll to it
function goToReading(id) {
  const el = document.getElementById(id);
  if (!el) return;
  const sec = el.closest('details');
  if (sec) sec.open = true;
  el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  el.classList.add('flash');
  setTimeout(() => el.classList.remove('flash'), 1600);
}

function selectPoint(id) {
  state.selected = state.selected === id ? null : id;
  $('#wheel').innerHTML = renderWheel(state.chart, { selected: state.selected });
  showInfo();
}

// ---------- URL, saving, sharing ----------

function toQuery(p) {
  const q = new URLSearchParams();
  if (p.name) q.set('n', p.name);
  q.set('d', `${p.y}-${p.mo}-${p.d}`);
  if (p.timeKnown) q.set('t', `${p.h}:${p.mi}`); else q.set('u', '1');
  q.set('lat', p.lat.toFixed(4));
  q.set('lon', p.lon.toFixed(4));
  if (p.tz) q.set('tz', p.tz); else q.set('off', String(p.off));
  if (p.city) {
    q.set('pl', p.city.name);
    if (p.city.nameAr) q.set('pa', p.city.nameAr);
    q.set('cc', p.city.cc);
    if (p.city.region) q.set('rg', p.city.region);
    if (p.city.regionAr) q.set('ra', p.city.regionAr);
  }
  if (p.hs && p.hs !== 'P') q.set('hs', p.hs);
  return q;
}

function fromQuery(q) {
  const d = (q.get('d') || '').split('-').map(Number);
  if (d.length !== 3 || d.some((x) => !Number.isFinite(x))) return null;
  const p = { name: q.get('n') || '', y: d[0], mo: d[1], d: d[2], timeKnown: q.get('u') !== '1', hs: q.get('hs') || 'P' };
  if (!HOUSE_SYSTEMS.some(([k]) => k === p.hs)) p.hs = 'P';
  if (p.timeKnown) {
    const tm = (q.get('t') || '').split(':').map(Number);
    if (tm.length !== 2 || tm.some((x) => !Number.isFinite(x))) return null;
    [p.h, p.mi] = tm;
  }
  p.lat = Number(q.get('lat'));
  p.lon = Number(q.get('lon'));
  if (!Number.isFinite(p.lat) || !Number.isFinite(p.lon)) return null;
  if (q.get('tz')) {
    p.tz = q.get('tz');
    try { new Intl.DateTimeFormat('en', { timeZone: p.tz }); } catch { return null; }
    p.city = {
      name: q.get('pl') || '', nameAr: q.get('pa') || '', cc: q.get('cc') || '',
      region: q.get('rg') || '', regionAr: q.get('ra') || '', lat: p.lat, lon: p.lon, tz: p.tz,
    };
  } else {
    p.off = Number(q.get('off'));
    if (!Number.isFinite(p.off)) return null;
  }
  return p;
}

function writeUrl(p) {
  const url = `${location.pathname}?${toQuery(p)}`;
  history.replaceState(null, '', url);
}

function loadParams(p) {
  setForm(p);
  if (p.city) {
    state.city = p.city;
    state.manual = false;
    $('#manual').hidden = true;
    $('#city').value = placeLabel(p.city, getLang());
  } else {
    state.city = null;
    state.manual = true;
    $('#manual').hidden = false;
    $('#m-lat').value = p.lat;
    $('#m-lon').value = p.lon;
    $('#m-off').value = p.off;
    $('#city').value = '';
  }
  showPlace();
  return draw(p);
}

function savedList() {
  try { return JSON.parse(localStorage.getItem(STORE)) || []; } catch { return []; }
}

function saveChart() {
  if (!state.input) return;
  const list = savedList();
  const q = toQuery(state.input).toString();
  const label = state.input.name || placeLabel(state.input.city || { name: t('manual'), cc: '' }, getLang());
  const rest = list.filter((x) => x.q !== q);
  rest.unshift({ q, label, at: Date.now() });
  try {
    localStorage.setItem(STORE, JSON.stringify(rest.slice(0, 100)));
    toast(t('saved'));
  } catch {
    toast(t('errEngine'));
  }
}

function openSaved() {
  const list = savedList();
  const box = $('#saved-list');
  box.innerHTML = list.length
    ? list.map((x, i) => {
      const p = fromQuery(new URLSearchParams(x.q));
      const when = p ? `${p.d}/${p.mo}/${p.y}` : '';
      return `<li><button type="button" class="open" data-i="${i}"><b>${esc(x.label)}</b> <bdi dir="ltr">${esc(when)}</bdi></button>` +
        `<button type="button" class="del" data-i="${i}" aria-label="${esc(t('del'))}">✕</button></li>`;
    }).join('')
    : `<li class="empty">${esc(t('noSaved'))}</li>`;
  $('#saved').showModal();
}

async function shareChart() {
  const url = location.href;
  const title = state.input?.name ? `${state.input.name} | ${t('title')}` : t('title');
  if (navigator.share) {
    try { await navigator.share({ title, url }); return; } catch (e) { if (e.name === 'AbortError') return; }
  }
  try {
    await navigator.clipboard.writeText(url);
    toast(t('linkCopied'));
  } catch {
    prompt(t('share'), url);
  }
}

// Portrait image for stories: header text, the wheel, the site name.
async function downloadImage() {
  const W = 1080; const H = 1350;
  const head = $('#head');
  const lines = [...head.querySelectorAll('p')].map((p) => ({ cls: p.className, text: p.textContent }));
  const rtl = getLang() === 'ar';
  const x = rtl ? W - 70 : 70;
  const anchor = 'start'; // with direction="rtl", start is the right-hand side
  let y = 92;
  let text = '';
  for (const l of lines) {
    const size = l.cls === 'h-name' ? 46 : l.cls === 'h-date' ? 36 : l.cls === 'h-place' ? 34 : 26;
    const color = l.cls === 'h-name' ? '#941c36' : l.cls === 'h-coord' ? '#5b6880' : '#3c4b6b';
    text += `<text x="${x}" y="${y}" font-size="${size}" fill="${color}" text-anchor="${anchor}" direction="${rtl ? 'rtl' : 'ltr'}"` +
      ` font-weight="${l.cls === 'h-coord' ? 400 : 700}" font-family="Tahoma,Arial,sans-serif">${esc(l.text)}</text>`;
    y += size + 18;
  }
  const size = Math.min(W, H - y - 84);
  const wheel = renderWheel(state.chart, { selected: null })
    .replace('<svg ', `<svg x="${(W - size) / 2}" y="${y + 4}" width="${size}" height="${size}" `);
  const brand = rtl ? 'المحللة ايـمـي' : 'Emy Astro';
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}">` +
    `<rect width="${W}" height="${H}" fill="#fff"/><rect x="34" y="28" width="${W - 68}" height="${y - 34}" rx="8" fill="#faf6ec" stroke="#e2cf9f"/>` +
    text + wheel +
    `<text x="${W / 2}" y="${H - 34}" font-size="30" fill="#35528c" text-anchor="middle" font-family="Tahoma,Arial,sans-serif" font-weight="700">${brand}</text></svg>`;
  const img = new Image();
  const blobUrl = URL.createObjectURL(new Blob([svg], { type: 'image/svg+xml' }));
  try {
    await new Promise((res, rej) => { img.onload = res; img.onerror = rej; img.src = blobUrl; });
    const canvas = document.createElement('canvas');
    canvas.width = W; canvas.height = H;
    canvas.getContext('2d').drawImage(img, 0, 0);
    const blob = await new Promise((res) => canvas.toBlob(res, 'image/png'));
    const file = new File([blob], `${(state.input.name || 'chart').replace(/[^\p{L}\p{N} _-]/gu, '').trim() || 'chart'}.png`, { type: 'image/png' });
    if (navigator.canShare && navigator.canShare({ files: [file] }) && /Mobi|Android|iPhone|iPad/.test(navigator.userAgent)) {
      try { await navigator.share({ files: [file] }); return; } catch (e) { if (e.name === 'AbortError') return; }
    }
    const a = document.createElement('a');
    a.href = URL.createObjectURL(file);
    a.download = file.name;
    a.click();
    setTimeout(() => URL.revokeObjectURL(a.href), 4000);
  } finally {
    URL.revokeObjectURL(blobUrl);
  }
}

// ---------- wiring ----------

function init() {
  const hs = $('#hsys');
  hs.innerHTML = HOUSE_SYSTEMS.map(([k, n]) => `<option value="${k}">${n}</option>`).join('');
  applyLang();

  ['#day', '#month', '#year', '#hour', '#minute'].forEach((s) => $(s).addEventListener('change', showPlace));
  $('#unknown').addEventListener('change', toggleTime);

  const city = $('#city');
  city.addEventListener('input', onCityInput);
  city.addEventListener('keydown', onCityKey);
  city.addEventListener('focus', () => { loadMeta().catch(() => {}); if (!state.city && city.value) onCityInput(); });
  city.addEventListener('blur', () => setTimeout(() => renderSuggestions([]), 180));
  $('#suggest').addEventListener('pointerdown', (e) => {
    const li = e.target.closest('li[data-i]');
    if (li) { e.preventDefault(); pickCity(Number(li.dataset.i)); }
  });
  $('#manual-btn').addEventListener('click', () => {
    const open = $('#manual').hidden;
    $('#manual').hidden = !open;
    state.manual = open;
    if (open) {
      if (state.city) {
        $('#m-lat').value = state.city.lat;
        $('#m-lon').value = state.city.lon;
        const f = readForm();
        if ([f.y, f.mo, f.d].every(Number.isFinite)) {
          const { offset } = localToUtc(f.y, f.mo, f.d, Number.isFinite(f.h) ? f.h : 12, Number.isFinite(f.mi) ? f.mi : 0, state.city.tz);
          $('#m-off').value = Math.round((offset / 60) * 100) / 100;
        }
      }
      state.city = null;
      $('#city').value = '';
    }
    showPlace();
  });

  $('#form').addEventListener('submit', (e) => {
    e.preventDefault();
    const p = paramsFromForm();
    if (p === 'place') {
      $('#city-err').hidden = false;
      $('#city').focus();
      return;
    }
    if (!p) {
      const first = ['#day', '#month', '#year', '#hour', '#minute'].find((s) => !$(s).disabled && $(s).value === '');
      if (first) $(first).focus();
      return;
    }
    // the first chart a visitor draws from the form is taken to be their own
    if (p.city) setMe(p, { overwrite: false });
    bump('chart');
    draw(p);
  });

  $('#infobar').addEventListener('click', (e) => {
    const a = e.target.closest('a.read-link');
    if (a) { e.preventDefault(); goToReading(a.getAttribute('href').slice(1)); }
  });
  $('#wheel').addEventListener('click', (e) => {
    const g = e.target.closest('.pt');
    if (g) selectPoint(g.dataset.id);
  });
  $('#wheel').addEventListener('keydown', (e) => {
    const g = e.target.closest('.pt');
    if (g && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); selectPoint(g.dataset.id); }
  });

  hs.addEventListener('change', () => {
    if (!state.input) return;
    draw({ ...state.input, hs: hs.value });
  });
  $('#save').addEventListener('click', saveChart);
  $('#share').addEventListener('click', shareChart);
  $('#download').addEventListener('click', () => downloadImage().catch((e) => { console.error(e); toast(t('errEngine')); }));
  $('#again').addEventListener('click', () => { $('#form').scrollIntoView({ behavior: 'smooth' }); $('#name').focus({ preventScroll: true }); });
  $('#saved-btn').addEventListener('click', openSaved);
  $('#saved-list').addEventListener('click', (e) => {
    const b = e.target.closest('button[data-i]');
    if (!b) return;
    const list = savedList();
    const i = Number(b.dataset.i);
    if (b.classList.contains('del')) {
      list.splice(i, 1);
      try { localStorage.setItem(STORE, JSON.stringify(list)); } catch { /* ignore */ }
      openSaved();
      return;
    }
    const p = fromQuery(new URLSearchParams(list[i]?.q || ''));
    $('#saved').close();
    if (p) loadParams(p);
  });
  $('#saved-close').addEventListener('click', () => $('#saved').close());

  // a shared link opens straight on the chart
  const fromUrl = fromQuery(new URLSearchParams(location.search));
  if (fromUrl) {
    loadParams(fromUrl);
  } else {
    // otherwise open on the sky right now over the visitor's city (New York when unknown),
    // and put that city in the birth-place box as a starting point
    visitorCity().catch(() => NEW_YORK).then((city) => {
      if (!state.city && !state.manual && !$('#city').value) {
        state.city = city;
        $('#city').value = placeLabel(city, getLang());
        showPlace();
      }
      if (SHOW_WHEEL && !state.input) draw(skyNow(city));
    });
  }

  // start downloading the engine while the visitor fills the form
  const warm = () => { loadEngine().catch(() => {}); loadMeta().catch(() => {}); loadReadings(); };
  if ('requestIdleCallback' in window) requestIdleCallback(warm, { timeout: 1500 }); else setTimeout(warm, 400);
}

init();
