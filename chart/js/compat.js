// The compatibility calculator page (compat.html): two people's birth data in, an overall
// compatibility percentage, four part scores and a free written analysis out. No chart is drawn.

import { t, getLang, nameOf, SIGNS } from './i18n.js';
import { loadEngine, computeChart } from './astro.js';
import { localToUtc } from './tz.js';
import { searchCities, loadMeta, placeLabel, visitorCity } from './cities.js';
import { icon, pointColor, ASPECT_COLORS, SIGN_COLORS } from './wheel.js';
import { synastry, signOf, CATS } from './synastry.js';

const $ = (sel) => document.querySelector(sel);
const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const lang = getLang();
const AR = lang === 'ar';

// words only this page uses (the static page text is translated by tools/build-i18n.py)
const L = {
  ar: {
    names: ['الطرف الأول', 'الطرف الثاني'],
    of: { sun: 'شمس', moon: 'قمر', mercury: 'عطارد', venus: 'زهرة', mars: 'مريخ', jupiter: 'مشتري', saturn: 'زحل', asc: 'طالع' },
    good: 'انسجام', hard: 'تحدٍّ', mixed: 'مزيج',
    best: (b, w) => `أقوى ما يجمعكما: ${b}، وأكثر ما يحتاج إلى انتباه: ${w}.`,
    noTime: (n) => `لم يُدخَل وقت ميلاد ${n}، لذلك حُسب موقع القمر عند الظهيرة وقد يختلف قليلاً، ولم يدخل الطالع في الحساب.`,
    moonMaybe: (n, a, b) => `وقد يكون قمر ${n} في برج ${a} أو في برج ${b}.`,
    disclaimer: 'هذه قراءة فلكية عامة للتوافق بين الخريطتين، وهي للاستئناس وليست حكماً نهائياً على العلاقة.',
    share: 'مشاركة النتيجة', again: 'حساب جديد', copied: 'تم نسخ النتيجة والرابط',
    shareText: (a, b, n) => `نسبة التوافق الفلكي بين ${a} و${b}: ${n}% ✨ احسب توافقك مجاناً مع المحللة ايمي`,
    badDate: 'هذا التاريخ غير صحيح، يُرجى التأكد من اليوم والشهر.',
    title: 'نسبة التوافق',
  },
  en: {
    names: ['Person 1', 'Person 2'],
    of: null,
    good: 'Harmony', hard: 'Challenge', mixed: 'Mixed',
    best: (b, w) => `Your strongest area: ${b}. The area that needs the most care: ${w}.`,
    noTime: (n) => `${n}'s birth time was not given, so the Moon was taken at noon and may be slightly off, and the Ascendant was left out.`,
    moonMaybe: (n, a, b) => `${n}'s Moon may be in ${a} or in ${b}.`,
    disclaimer: 'This is a general astrological reading of how the two charts get on. It is a guide, not a final verdict on the relationship.',
    share: 'Share the result', again: 'New calculation', copied: 'Result and link copied',
    shareText: (a, b, n) => `Astrological compatibility between ${a} and ${b}: ${n}% ✨ Check yours for free with Emy Astro`,
    badDate: 'That date does not exist. Please check the day and month.',
    title: 'Compatibility',
  },
};
const W = L[lang] || L.en;

const MONTHS_AR = ['كانون الثاني', 'شباط', 'آذار', 'نيسان', 'أيار', 'حزيران', 'تموز', 'آب', 'أيلول', 'تشرين الأول', 'تشرين الثاني', 'كانون الأول'];

function toast(msg) {
  const el = $('#toast');
  el.textContent = msg;
  el.hidden = false;
  clearTimeout(toast.timer);
  toast.timer = setTimeout(() => { el.hidden = true; }, 2600);
}

// ---------- one person's form ----------

function personForm(p) {
  const el = (id) => document.getElementById(`${p}-${id}`);
  const state = { city: null, results: [], active: -1, seq: 0 };

  const opt = (value, label) => `<option value="${value}">${esc(label)}</option>`;
  const loc = AR ? 'ar-IQ-u-nu-latn' : lang;
  el('day').innerHTML = opt('', t('day')) + Array.from({ length: 31 }, (_, i) => opt(i + 1, i + 1)).join('');
  const months = AR ? MONTHS_AR
    : Array.from({ length: 12 }, (_, i) => new Intl.DateTimeFormat(loc, { month: 'long', timeZone: 'UTC' }).format(Date.UTC(2001, i, 15)));
  el('month').innerHTML = opt('', t('month')) + months.map((m, i) => opt(i + 1, `${i + 1} - ${m}`)).join('');
  let years = '';
  for (let y = new Date().getFullYear(); y >= 1900; y--) years += opt(y, y);
  el('year').innerHTML = opt('', t('year')) + years;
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
      if (new Date(Date.UTC(v.y, v.mo - 1, v.d)).getUTCDate() !== v.d) return { focus: el('day'), msg: W.badDate };
      if (v.timeKnown && !state.city) { el('city-err').hidden = false; return { focus: input }; }
      return { value: v };
    },
  };
}

// ---------- calculation ----------

const utcOf = (v, h, mi) => (v.city ? localToUtc(v.y, v.mo, v.d, h, mi, v.city.tz).utcMs : Date.UTC(v.y, v.mo - 1, v.d, h, mi));

async function personChart(v) {
  const h = v.timeKnown ? v.h : 12;
  const mi = v.timeKnown ? v.mi : 0;
  const lat = v.city ? v.city.lat : 0;
  const lon = v.city ? v.city.lon : 0;
  const chart = await computeChart({ utcMs: utcOf(v, h, mi), lat, lon, hsys: 'P', timeKnown: v.timeKnown });
  const out = { chart, timeKnown: v.timeKnown, moonSigns: null };
  if (!v.timeKnown) {
    // the Moon can change sign during the day: check the first and last minute
    const [m0, m1] = await Promise.all([[0, 0], [23, 59]].map(([hh, mm]) =>
      computeChart({ utcMs: utcOf(v, hh, mm), lat, lon, hsys: 'P', timeKnown: false })));
    const a = signOf(m0.byId.moon.lon);
    const b = signOf(m1.byId.moon.lon);
    if (a !== b) out.moonSigns = [a, b];
  }
  return out;
}

let textsPromise = null;
function loadTexts() {
  const get = (code) => fetch(new URL(`../data/compat/${code}.json`, import.meta.url)).then((r) => {
    if (!r.ok) throw new Error('compat texts ' + r.status);
    return r.json();
  });
  textsPromise ||= get(lang).catch(() => get('en'));
  return textsPromise;
}

// ---------- result ----------

function ring(score) {
  const r = 82;
  const c = 2 * Math.PI * r;
  return `<svg class="c-ring" viewBox="0 0 200 200" role="img" aria-label="${esc(W.title)} ${score}%">` +
    '<defs><linearGradient id="c-grad" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#e0bd73"/><stop offset="1" stop-color="#a87b2c"/></linearGradient></defs>' +
    `<circle cx="100" cy="100" r="${r}" fill="none" stroke="#f1ebdd" stroke-width="14"/>` +
    `<circle cx="100" cy="100" r="${r}" fill="none" stroke="url(#c-grad)" stroke-width="14" stroke-linecap="round" ` +
    `stroke-dasharray="${(c * score / 100).toFixed(1)} ${c.toFixed(1)}" transform="rotate(-90 100 100)"/>` +
    `<text x="100" y="114" text-anchor="middle" direction="ltr" fill="#0b1933" font-size="46" font-weight="700">${score}<tspan font-size="24" dx="2">%</tspan></text></svg>`;
}

const heart = '<svg class="amp" viewBox="0 0 24 24" width="22" height="22" aria-hidden="true"><path fill="#c59b56" d="M12 21s-7.5-4.6-9.6-9.3C.9 8.3 3 4.5 6.8 4.5c2.1 0 3.6 1.1 5.2 3 1.6-1.9 3.1-3 5.2-3 3.8 0 5.9 3.8 4.4 7.2C19.5 16.4 12 21 12 21z"/></svg>';

function render(res, people, names, texts) {
  const N = names.map((n) => `<b>${esc(n)}</b>`);
  const fill = (s, p1, p2) => esc(s).replace(/\{p1\}/g, N[p1]).replace(/\{p2\}/g, N[p2]);
  const planetOf = (id, who) => (AR ? `${W.of[id]} ${N[who]}` : `${N[who]}'s ${esc(nameOf(id))}`);
  // a planet's glyph and label, kept together on one line
  const who = (id, w) => `<span class="c-who">${icon(id, pointColor(id))}<span>${planetOf(id, w)}</span></span>`;
  const signTag = (s) => `<span class="c-who">${icon(SIGNS[s], SIGN_COLORS[s % 4])}<span>${esc(nameOf(SIGNS[s]))}</span></span>`;
  const tag = (val) => (val >= 0.3 ? `<span class="c-tag good">${W.good}</span>`
    : val <= -0.3 ? `<span class="c-tag hard">${W.hard}</span>` : `<span class="c-tag">${W.mixed}</span>`);

  const cats = CATS.map((c) => ({ id: c, ...res.cats[c], title: texts.cats[c].title }));
  const sorted = cats.slice().sort((a, b) => b.score - a.score);
  const best = sorted[0];
  const worst = sorted[sorted.length - 1];

  let html = `<div class="c-hero"><p class="c-names">${N[0]}${heart}${N[1]}</p>${ring(res.overall)}` +
    `<p class="c-verdict">${esc(texts.verdicts[res.band])}</p><p class="c-overall">${esc(texts.overall[res.band])}</p>`;
  if (best.score !== worst.score) {
    const pct = (n) => `<bdi dir="ltr">${n}%</bdi>`;
    html += `<p class="c-bestworst">${W.best(`<b>${esc(best.title)}</b> (${pct(best.score)})`, `<b>${esc(worst.title)}</b> (${pct(worst.score)})`)}</p>`;
  }
  html += '<div class="c-bars">' + cats.map((c) => `<a class="c-bar" href="#c-${c.id}"><span>${esc(c.title)}</span><b dir="ltr">${c.score}%</b>` +
    `<span class="c-track"><span class="c-fill ${c.band === 'high' ? '' : c.band}" style="width:${c.score}%"></span></span></a>`).join('') + '</div></div>';

  const notes = [];
  people.forEach((P, who) => {
    if (P.timeKnown) return;
    let s = W.noTime(N[who]);
    if (P.moonSigns) s += ' ' + W.moonMaybe(N[who], esc(nameOf(SIGNS[P.moonSigns[0]])), esc(nameOf(SIGNS[P.moonSigns[1]])));
    notes.push(`<p>${s}</p>`);
  });
  if (notes.length) html += `<div class="c-notes">${notes.join('')}</div>`;

  for (const c of cats) {
    html += `<article class="c-cat" id="c-${c.id}"><h3>${esc(c.title)}<span class="c-pill ${c.band === 'high' ? '' : c.band}" dir="ltr">${c.score}%</span></h3>` +
      `<p>${esc(texts.cats[c.id][c.band])}</p>`;
    for (const s of c.signs) {
      const [w1, w2] = s.owners;
      const line = `<span class="c-line">${who(s.ids[0], w1)}${signTag(s.signs[0])}` +
        `<span class="sep">·</span>${who(s.ids[1], w2)}${signTag(s.signs[1])}</span>`;
      html += `<div class="c-sign">${line}<p>${esc(texts.signs[s.kind][s.d])}</p></div>`;
    }
    for (const it of c.items.slice(0, 3)) {
      const text = texts.pairs[it.key]?.[it.fam];
      if (!text) continue;
      const head = `<span class="c-line">${who(it.p1.id, it.p1.who)}` +
        `<span class="c-who">${icon(it.type, ASPECT_COLORS[it.type])}<span class="sep">${esc(nameOf(it.type))}</span></span>` +
        `${who(it.p2.id, it.p2.who)}${tag(it.val)}</span>`;
      html += `<div class="c-item">${head}<p>${fill(text, it.p1.who, it.p2.who)}</p></div>`;
    }
    html += '</article>';
  }
  html += `<div class="c-actions"><button type="button" id="c-share" class="draw">${esc(W.share)}</button>` +
    `<button type="button" id="c-again" class="ghost">${esc(W.again)}</button></div>` +
    `<p class="c-disclaimer">${esc(W.disclaimer)}</p>`;
  return html;
}

// ---------- page ----------

function init() {
  const forms = { a: personForm('a'), b: personForm('b') };
  let last = null;

  visitorCity().then((c) => forms.a.setCity(c)).catch(() => {});

  $('#form').addEventListener('submit', async (e) => {
    e.preventDefault();
    const read = [forms.a.read(), forms.b.read()];
    const bad = read.find((r) => r.focus);
    if (bad) {
      if (bad.msg) toast(bad.msg);
      bad.focus.focus();
      bad.focus.scrollIntoView({ behavior: 'smooth', block: 'center' });
      return;
    }
    const [va, vb] = read.map((r) => r.value);
    const btn = $('#calc');
    btn.disabled = true;
    $('#loading').hidden = false;
    try {
      const [people, texts] = await Promise.all([Promise.all([personChart(va), personChart(vb)]), loadTexts()]);
      const names = [va.name || W.names[0], vb.name || W.names[1]];
      const res = synastry(people);
      last = { res, names };
      const box = $('#result');
      box.innerHTML = render(res, people, names, texts);
      box.hidden = false;
      box.scrollIntoView({ behavior: 'smooth', block: 'start' });
    } catch (err) {
      console.error(err);
      toast(err instanceof RangeError ? W.badDate : t('errEngine'));
    } finally {
      btn.disabled = false;
      $('#loading').hidden = true;
    }
  });

  $('#result').addEventListener('click', async (e) => {
    if (e.target.closest('#c-again')) {
      $('#form').scrollIntoView({ behavior: 'smooth' });
      return;
    }
    if (!e.target.closest('#c-share') || !last) return;
    const url = location.origin + location.pathname.replace(/\.html$/, '');
    const text = W.shareText(last.names[0], last.names[1], last.res.overall);
    try {
      if (navigator.share) { await navigator.share({ text, url }); return; }
    } catch (err) {
      if (err && err.name === 'AbortError') return;
    }
    try {
      await navigator.clipboard.writeText(`${text}\n${url}`);
      toast(W.copied);
    } catch { /* nothing more we can do */ }
  });

  // start downloading the engine while the visitor fills the form
  const warm = () => { loadEngine().catch(() => {}); loadMeta().catch(() => {}); loadTexts().catch(() => {}); };
  if ('requestIdleCallback' in window) requestIdleCallback(warm, { timeout: 2000 }); else setTimeout(warm, 600);
}

init();
