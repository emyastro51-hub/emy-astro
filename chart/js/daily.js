// Daily horoscope page: today's sky moving through the houses of the visitor's own chart.
// Houses are whole signs from the Ascendant when the birth time is known, otherwise
// from the Sun sign. The visitor's birth data is remembered on the device (me.js);
// the first visit asks for it once, later visits go straight to the reading.
// Texts: chart/data/daily/<lang>.json (index = house 1..12).

import { getLang, nameOf, SIGNS, t } from './i18n.js';
import { loadEngine, computeChart, norm360 } from './astro.js';
import { localToUtc } from './tz.js';
import { loadMeta, visitorCity } from './cities.js';
import { icon, pointColor, SIGN_COLORS } from './wheel.js';
import { personForm } from './person-form.js';
import { getMe, setMe, clearMe, bump, ranked } from './me.js';

const $ = (sel) => document.querySelector(sel);
const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const lang = getLang();
const LOCALES = { ar: 'ar-IQ-u-nu-latn', en: 'en-GB', es: 'es-ES', fr: 'fr-FR', pt: 'pt-BR', de: 'de-DE', tr: 'tr-TR',
  it: 'it-IT', id: 'id-ID', ru: 'ru-RU', zh: 'zh-CN', ja: 'ja-JP', hi: 'hi-IN-u-nu-latn', ko: 'ko-KR', pl: 'pl-PL', vi: 'vi-VN' };
const locale = LOCALES[lang] || lang;
const TELEGRAM = 'https://t.me/iplan4';

const DATA = new URL('../data/', import.meta.url);
const getJson = (dir, l) => fetch(new URL(`${dir}/${l}.json`, DATA)).then((r) => { if (!r.ok) throw new Error(String(r.status)); return r.json(); });
let textsP = null;
let skyP = null;
const loadTexts = () => (textsP ||= getJson('daily', lang).catch(() => getJson('daily', 'en')));
const loadSky = () => (skyP ||= getJson('today', lang).catch(() => getJson('today', 'en')));

const signOf = (lon) => Math.floor(norm360(lon) / 30);

function toast(msg) {
  const el = $('#toast');
  el.textContent = msg;
  el.hidden = false;
  clearTimeout(toast.timer);
  toast.timer = setTimeout(() => { el.hidden = true; }, 2600);
}

// ---------- calculation ----------

async function natal(me) {
  const h = me.timeKnown ? me.h : 12;
  const mi = me.timeKnown ? me.mi : 0;
  const utcMs = me.city && me.city.tz
    ? localToUtc(me.y, me.mo, me.d, h, mi, me.city.tz).utcMs
    : Date.UTC(me.y, me.mo - 1, me.d, h, mi);
  const c = await computeChart({
    utcMs, lat: me.city ? me.city.lat : 0, lon: me.city ? me.city.lon : 0, hsys: 'P', timeKnown: me.timeKnown,
  });
  const sun = signOf(c.byId.sun.lon);
  const asc = me.timeKnown && c.byId.asc ? signOf(c.byId.asc.lon) : null;
  return { sun, asc, base: asc ?? sun };
}

// local noon of today (offset 0) or tomorrow (offset 1), in the device's time
function noonOf(offset) {
  const d = new Date();
  d.setHours(12, 0, 0, 0);
  d.setDate(d.getDate() + offset);
  return d.getTime();
}

async function skyAt(ms) {
  return (await computeChart({ utcMs: ms, lat: 0, lon: 0, hsys: 'P', timeKnown: false })).byId;
}

// ---------- rendering ----------

const TOPICS = ['mood', 'love', 'work'];
const MORE = { mood: 'today.html', love: 'compat.html', work: 'chart.html' };
const MORE_KEY = { mood: 'moreMood', love: 'moreLove', work: 'moreWork' };
const TOPIC_ICON = { mood: 'moon', love: 'venus', work: 'mars' };

function signChip(s, label) {
  // links to that sign's page (signs.html section, same folder in every language)
  return `<a class="d-chip" href="sign-${SIGNS[s]}.html">${icon(SIGNS[s], SIGN_COLORS[s % 4])}<span>${esc(label.replace('{sign}', nameOf(SIGNS[s])))}</span></a>`;
}

function render(me, nat, sky, T, S, offset) {
  const U = T.ui;
  const house = (id) => ((signOf(sky[id].lon) - nat.base + 12) % 12) + 1;
  const hMoon = house('moon');
  const retro = ['mercury', 'venus', 'mars'].filter((id) => sky[id].speed < 0).map((id) => T.retro[id]);
  // "In love: ..." lines lose their label inside the love card, and so on
  const bare = (s) => {
    const rest = s.replace(/^[^:：]{1,40}[:：]\s*/, '');
    return rest.charAt(0).toLocaleUpperCase(locale) + rest.slice(1);
  };
  const parts = {
    mood: [T.moon[hMoon], ...retro],
    love: [T.venus[house('venus')], bare(T.moonLove[hMoon])],
    work: [T.mars[house('mars')], T.mercury[house('mercury')], bare(T.moonWork[hMoon])],
  };
  const day = new Intl.DateTimeFormat(locale, { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' }).format(noonOf(offset));

  let html = '<div class="d-head">';
  if (me.name) html += `<p class="d-hello">${esc(U.hello.replace('{name}', me.name))}</p>`;
  html += `<div class="d-chips">${signChip(nat.sun, U.sunSign)}${nat.asc != null ? signChip(nat.asc, U.ascSign) : ''}</div>`;
  if (nat.asc == null) html += `<p class="d-note">${esc(U.noTime)} <button type="button" class="d-link" data-act="edit">${esc(U.edit)}</button></p>`;
  html += `<div class="d-days" role="tablist">` +
    `<button type="button" role="tab" data-day="0" aria-selected="${offset === 0}">${esc(U.today)}</button>` +
    `<button type="button" role="tab" data-day="1" aria-selected="${offset === 1}">${esc(U.tomorrow)}</button></div>` +
    `<p class="d-date">${esc(day)}</p></div>`;

  // the visitor's favourite topic comes first
  for (const topic of ranked(TOPICS)) {
    html += `<section class="d-card" data-topic="${topic}"><h2>${icon(TOPIC_ICON[topic], pointColor(TOPIC_ICON[topic]))}<span>${esc(U[topic])}</span></h2>` +
      parts[topic].map((p) => `<p>${esc(p)}</p>`).join('') +
      `<a class="d-more" href="${MORE[topic]}" data-topic="${topic}">${esc(U[MORE_KEY[topic]])}</a></section>`;
  }

  html += '<section class="d-card d-small">' +
    `<div><h3>${icon('sun', pointColor('sun'))}<span>${esc(U.monthTitle)}</span></h3><p>${esc(T.sun[house('sun')])}</p></div>` +
    `<div><h3>${icon('jupiter', pointColor('jupiter'))}<span>${esc(U.luckTitle)}</span></h3><p>${esc(T.jupiter[house('jupiter')])}</p></div></section>`;

  html += `<section class="d-tip"><h3>${esc(U.tipTitle)}</h3><p>${esc(bare(T.tip[hMoon]))}</p></section>`;

  const moonSign = SIGNS[signOf(sky.moon.lon)];
  if (S && S.moonSign && S.moonSign[moonSign]) {
    html += `<section class="d-card d-sky"><h3>${icon(moonSign, SIGN_COLORS[signOf(sky.moon.lon) % 4])}<span>${esc(U.skyTitle)}</span></h3>` +
      `<p>${esc(S.moonSign[moonSign])}</p><a class="d-more" href="today.html" data-topic="mood">${esc(U.moreMood)}</a></section>`;
  }

  const cta = esc(U.cta).replace('@iplan4', '<bdi dir="ltr">@iplan4</bdi>');
  html += `<a class="d-cta" href="${TELEGRAM}" target="_blank" rel="noopener noreferrer">${cta}</a>`;

  html += `<div class="d-foot"><p>${esc(U.saved)}</p>` +
    `<button type="button" class="d-link" data-act="share">${esc(U.share)}</button>` +
    `<button type="button" class="d-link" data-act="edit">${esc(U.edit)}</button>` +
    `<button type="button" class="d-link danger" data-act="delete">${esc(U.delete)}</button></div>`;
  return html;
}

// ---------- learning what the visitor reads ----------

let watcher = null;
function watchTopics(box) {
  if (watcher) watcher.disconnect();
  if (!('IntersectionObserver' in window)) return;
  const timers = new Map();
  const counted = new Set();
  watcher = new IntersectionObserver((entries) => {
    for (const e of entries) {
      const topic = e.target.dataset.topic;
      if (e.isIntersecting && e.intersectionRatio >= 0.6 && !counted.has(topic)) {
        // a section read for five seconds counts as interest
        timers.set(topic, setTimeout(() => { counted.add(topic); bump(topic); }, 5000));
      } else {
        clearTimeout(timers.get(topic));
      }
    }
  }, { threshold: [0, 0.6] });
  box.querySelectorAll('.d-card[data-topic]').forEach((el) => watcher.observe(el));
}

// ---------- page ----------

function init() {
  const form = personForm('m');
  const box = $('#daily');
  let offset = 0;

  const showForm = async (fill) => {
    box.hidden = true;
    $('#loading').hidden = true;
    $('#form').hidden = false;
    if (fill) form.fill(fill);
    else visitorCity().then((c) => form.setCity(c)).catch(() => {});
    loadMeta().catch(() => {});
  };

  const show = async () => {
    const me = getMe();
    if (!me) { showForm(); return; }
    $('#form').hidden = true;
    $('#loading').hidden = false;
    try {
      const [, T, S] = await Promise.all([loadEngine(), loadTexts(), loadSky().catch(() => null)]);
      const [nat, sky] = await Promise.all([natal(me), skyAt(noonOf(offset))]);
      box.innerHTML = render(me, nat, sky, T, S, offset);
      box.hidden = false;
      watchTopics(box);
      bump('daily');
    } catch (err) {
      console.error(err);
      toast(t('errEngine'));
    } finally {
      $('#loading').hidden = true;
    }
  };

  $('#form').addEventListener('submit', async (e) => {
    e.preventDefault();
    const r = form.read();
    if (r.focus) {
      if ('msg' in r) {           // a date that does not exist, such as 31 February
        const T = await loadTexts().catch(() => null);
        if (T) toast(T.ui.badDate);
      }
      r.focus.focus();
      r.focus.scrollIntoView({ behavior: 'smooth', block: 'center' });
      return;
    }
    setMe(r.value);
    offset = 0;
    await show();
    box.scrollIntoView({ behavior: 'smooth', block: 'start' });
  });

  box.addEventListener('click', async (e) => {
    const dayBtn = e.target.closest('[data-day]');
    if (dayBtn) { offset = Number(dayBtn.dataset.day); show(); return; }
    const more = e.target.closest('.d-more');
    if (more) { bump(more.dataset.topic, 2); return; }
    const act = e.target.closest('[data-act]');
    if (!act) return;
    const T = await loadTexts();
    if (act.dataset.act === 'edit') {
      showForm(getMe());
      $('#form').scrollIntoView({ behavior: 'smooth', block: 'start' });
    } else if (act.dataset.act === 'delete') {
      clearMe();
      toast(T.ui.deleted);
      showForm();
    } else if (act.dataset.act === 'share') {
      const url = location.href.split(/[?#]/)[0];
      try {
        if (navigator.share) await navigator.share({ title: document.title, text: T.ui.shareText, url });
        else { await navigator.clipboard.writeText(`${T.ui.shareText} ${url}`); toast(t('linkCopied')); }
      } catch { /* cancelled */ }
    }
  });

  // birth data arriving from the visitor's Google account (signed in on another device)
  window.addEventListener('emy-me', (e) => { if (e.detail?.from === 'account') show(); });

  // start loading the engine early; the reading needs it
  loadEngine().catch(() => {});
  show();
}

init();
