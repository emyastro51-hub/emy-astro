// Tarot page (tarot.html): card of the day, a yes-or-no draw, a three-card spread
// (past, present, what is coming) and the meanings of all 78 cards. The visitor picks what the reading
// is about (general, love, their feelings, work, money, health, studies) when the language has those texts.
// Texts: chart/data/tarot/<lang>.json (written for this site, public); card art: tarot-art.js.

import { getLang } from './i18n.js';
import { IDS, MAJOR, SUITS, RANKS, cardFace, cardBack } from './tarot-art.js?v=2';

const lang = getLang();
const $ = (s) => document.querySelector(s);
const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const fill = (s, v) => s.replace(/\{(\w+)\}/g, (_, k) => (v[k] !== undefined ? v[k] : ''));
const store = {
  get: (k) => { try { return localStorage.getItem(k); } catch { return null; } },
  set: (k, v) => { try { localStorage.setItem(k, v); } catch { /* private mode */ } },
};

// yes / no / not yet for each card (upright reading)
const Y = 'yes', N = 'no', M = 'maybe';
const YN = {
  fool: Y, magician: Y, 'high-priestess': M, empress: Y, emperor: Y, hierophant: Y, lovers: Y, chariot: Y, strength: Y,
  hermit: M, wheel: Y, justice: M, 'hanged-man': M, death: N, temperance: Y, devil: N, tower: N, star: Y, moon: N, sun: Y,
  judgement: Y, world: Y,
};
const SUIT_YN = {
  wands: [Y, Y, Y, Y, N, Y, M, Y, M, N, Y, Y, Y, Y],
  cups: [Y, Y, Y, N, N, Y, M, N, Y, Y, Y, Y, Y, Y],
  swords: [Y, M, N, M, N, Y, N, N, N, N, M, Y, M, Y],
  pentacles: [Y, M, Y, M, N, Y, M, Y, Y, Y, Y, Y, Y, Y],
};
SUITS.forEach((s) => RANKS.forEach((r, i) => { YN[`${s}-${r}`] = SUIT_YN[s][i]; }));

let D = null;
const load = () => fetch(new URL(`../data/tarot/${lang}.json?v=3`, import.meta.url))
  .then((r) => { if (!r.ok) throw new Error(String(r.status)); return r.json(); })
  .catch(() => fetch(new URL('../data/tarot/en.json?v=3', import.meta.url)).then((r) => r.json()));

// what the reading is about; love and work use the cards' own texts, the rest come from D.more
const TOPICS = ['general', 'love', 'feelings', 'work', 'money', 'health', 'study'];
const MORE = { feelings: 0, money: 1, health: 2, study: 3 };
let topic = 'general';
function topicText(id, t) {
  if (t === 'love') return D.cards[id][2];
  if (t === 'work') return D.cards[id][3];
  return D.more[id][MORE[t]];
}
const topicTitle = (t) => (t === 'feelings' ? D.topicsUi.feelingsTitle : D.topicsUi[t]);

function nameOf(id) {
  const m = MAJOR.indexOf(id);
  if (m >= 0) return D.major[m];
  const [s, r] = id.split('-');
  // suitsOf: the suit names as they appear inside a card name (Russian genitive), when they differ
  const suit = (D.suitsOf || D.suits)[SUITS.indexOf(s)];
  // patternVowel: French elision before a vowel (Quatre d’Épées)
  const pat = D.patternVowel && /^[aeiouhàâéèêîôûœ]/i.test(suit) ? D.patternVowel : D.pattern;
  return fill(pat, { rank: D.ranks[RANKS.indexOf(r)], suit });
}
const face = (id, small = false) => cardFace(id, nameOf(id), small);

const rand = (n) => { const a = new Uint32Array(1); crypto.getRandomValues(a); return a[0] % n; };
function drawDistinct(k) {
  const out = [];
  while (out.length < k) { const id = IDS[rand(IDS.length)]; if (!out.includes(id)) out.push(id); }
  return out;
}

// the visitor's card of the day: the same all day on this device
function today() {
  const d = new Date();
  return `${d.getFullYear()}-${d.getMonth() + 1}-${d.getDate()}`;
}
function dailyCard() {
  let seed = Number(store.get('emy-tarot-seed'));
  if (!seed) { seed = rand(2 ** 31) + 1; store.set('emy-tarot-seed', String(seed)); }
  let h = seed >>> 0;
  for (const ch of today()) h = Math.imul(h ^ ch.charCodeAt(0), 2654435761) >>> 0;
  h ^= h >>> 15; h = Math.imul(h, 2246822519) >>> 0; h = (h ^ (h >>> 13)) >>> 0;
  return IDS[h % IDS.length];
}

// a card that turns over when tapped
const card = (id, label, open = false) => `<div class="t-slot">${label ? `<p class="t-pos">${esc(label)}</p>` : ''}` +
  `<button type="button" class="t-card${open ? ' flipped' : ''}" data-card="${id}" aria-label="${esc(open ? nameOf(id) : D.ui.tapCard)}">` +
  `<span class="t-inner"><span class="t-back">${cardBack()}</span><span class="t-front">${face(id)}</span></span></button></div>`;

function meaning(id, { answer = false, actions = '', big = false } = {}) {
  const U = D.ui;
  const [keys, m, love, work, advice] = D.cards[id];
  const yn = YN[id];
  let html = `<section class="t-result">${big ? `<div class="t-big">${face(id)}</div>` : ''}` +
    `<h2>${esc(nameOf(id))}</h2><p class="n-keys">${keys.map((k) => `<span>${esc(k)}</span>`).join('')}</p>`;
  if (answer) html += `<div class="t-answer ${yn}"><b>${esc(U[yn])}</b><p>${esc(U[`${yn}Text`])}</p></div>`;
  const sec = (title, text) => `<section class="d-card"><h3>${esc(title)}</h3><p>${esc(text)}</p></section>`;
  if (D.more && big) {
    // the all-cards panel: every side of the card
    html += sec(U.meaning, m) + ['love', 'feelings', 'work', 'money', 'health', 'study'].map((t) => sec(topicTitle(t), topicText(id, t))).join('');
  } else if (D.more && topic !== 'general') {
    html += `<section class="d-card t-topic"><h3>${esc(topicTitle(topic))}</h3><p>${esc(topicText(id, topic))}</p></section>` +
      sec(D.topicsUi.meaning, m);
  } else {
    html += sec(U.meaning, m) + sec(U.love, love) + sec(U.work, work);
  }
  html += `<section class="d-tip"><h3>${esc(U.advice)}</h3><p>${esc(advice)}</p></section>`;
  if (!answer) html += `<p class="t-yn">${esc(U.yesnoLabel)}: <b class="${yn}">${esc(U[yn])}</b></p>`;
  html += `<div class="t-actions"><button type="button" class="linkish" data-share="${id}">${esc(U.share)}</button>${actions}</div></section>`;
  return html;
}

// ---------------------------------------------------------------- the three modes

let mode = 'daily';
let spread = [];

function render() {
  const U = D.ui;
  const stage = $('#t-stage');
  document.querySelectorAll('[data-mode]').forEach((b) => b.setAttribute('aria-selected', String(b.dataset.mode === mode)));
  if (mode === 'daily') {
    const id = dailyCard();
    const open = store.get('emy-tarot-day') === today();
    stage.innerHTML = `<p class="t-intro">${esc(U.dailyIntro)}</p><div class="t-table one">${card(id, '', open)}</div>` +
      `<p class="t-hint"${open ? ' hidden' : ''}>${esc(U.tapCard)}</p><div class="t-out">${open ? meaning(id) : ''}</div>`;
  } else if (mode === 'yesno') {
    stage.innerHTML = `<p class="t-intro">${esc(U.yesnoIntro)}</p>` +
      `<label class="field t-q"><span>${esc(U.question)}</span><input id="t-question" type="text" maxlength="120" enterkeyhint="go"></label>` +
      `<div class="actions"><button type="button" class="draw" data-act="draw1"><span>${esc(U.draw)}</span></button></div>` +
      '<div class="t-table one"></div><p class="t-hint" hidden></p><div class="t-out"></div>';
  } else {
    stage.innerHTML = `<p class="t-intro">${esc(U.threeIntro)}</p>` +
      `<div class="actions"><button type="button" class="draw" data-act="draw3"><span>${esc(U.drawThree)}</span></button></div>` +
      '<div class="t-table three"></div><p class="t-hint" hidden></p><div class="t-out"></div>';
  }
}

function flip(btn) {
  if (btn.classList.contains('flipped')) return;
  btn.classList.add('flipped');
  btn.setAttribute('aria-label', nameOf(btn.dataset.card));
  if (mode === 'daily') store.set('emy-tarot-day', today());
  const out = showResult();
  setTimeout(() => out.firstElementChild && out.firstElementChild.scrollIntoView({ behavior: 'smooth', block: 'nearest' }), 450);
}

// the reading for the cards turned over so far, in the chosen topic (also redrawn when the topic changes)
function showResult() {
  const U = D.ui;
  const out = $('#t-stage .t-out');
  const hint = $('#t-stage .t-hint');
  const done = [...document.querySelectorAll('#t-stage .t-card.flipped')].map((b) => b.dataset.card);
  if (!done.length) return out;
  if (mode === 'daily') {
    hint.hidden = true;
    out.innerHTML = meaning(done[0]);
  } else if (mode === 'yesno') {
    hint.hidden = true;
    out.innerHTML = meaning(done[0], { answer: true, actions: `<button type="button" class="linkish" data-act="draw1">${esc(U.again)}</button>` });
  } else {
    out.innerHTML = spread.filter((x) => done.includes(x)).map((x) => {
      const pos = [U.past, U.present, U.future][spread.indexOf(x)];
      const [, m, , , advice] = D.cards[x];
      const text = D.more && topic !== 'general' ? topicText(x, topic) : m;
      return `<section class="d-card t-pos-card"><p class="t-pos">${esc(pos)}</p><h3>${esc(nameOf(x))}</h3><p>${esc(text)}</p>` +
        `<p class="t-adv"><b>${esc(U.advice)}:</b> ${esc(advice)}</p></section>`;
    }).join('') + (done.length === 3 ? `<div class="t-actions"><button type="button" class="linkish" data-act="draw3">${esc(U.again)}</button></div>` : '');
    if (done.length === 3) hint.hidden = true;
  }
  return out;
}

function topicChips() {
  if (!D.more) return '';
  const T = D.topicsUi;
  const saved = store.get('emy-tarot-topic');
  if (TOPICS.includes(saved)) topic = saved;
  return `<div class="t-topics"><p class="t-topics-q" id="t-topics-q">${esc(T.ask)}</p>` +
    `<div class="t-chips" role="group" aria-labelledby="t-topics-q">` +
    TOPICS.map((t) => `<button type="button" data-topic="${t}" aria-pressed="${t === topic}">${esc(T[t])}</button>`).join('') +
    `</div><p class="t-topic-hint"${topic === 'feelings' ? '' : ' hidden'}>${esc(T.feelingsHint)}</p></div>`;
}

function setTopic(t) {
  topic = t;
  store.set('emy-tarot-topic', t);
  document.querySelectorAll('[data-topic]').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.topic === t)));
  $('.t-topic-hint').hidden = t !== 'feelings';
  showResult();
}

function deal(k) {
  const U = D.ui;
  spread = drawDistinct(k);
  const labels = k === 3 ? [U.past, U.present, U.future] : [''];
  $('#t-stage .t-table').innerHTML = spread.map((id, i) => card(id, labels[i])).join('');
  $('#t-stage .t-out').innerHTML = '';
  const hint = $('#t-stage .t-hint');
  hint.textContent = U.tapCard;
  hint.hidden = false;
  $('#t-stage .t-table').scrollIntoView({ behavior: 'smooth', block: 'center' });
}

// ---------------------------------------------------------------- all cards

function allCards() {
  const U = D.ui;
  const group = (title, ids) => `<h3 class="t-group">${esc(title)}</h3><div class="t-grid">` +
    ids.map((id) => `<button type="button" class="t-mini" data-read="${id}"><span class="t-pic">${face(id, true)}</span>` +
      `<span class="t-cap">${esc(nameOf(id))}</span></button>`).join('') + '</div>';
  $('#t-all').innerHTML = `<p class="t-intro">${esc(U.tapAny)}</p>` + group(U.major, MAJOR) +
    SUITS.map((s, i) => group(D.suits[i], RANKS.map((r) => `${s}-${r}`))).join('');
}

function read(id, scroll = true) {
  const box = $('#t-read');
  box.innerHTML = meaning(id, { big: true, actions: `<button type="button" class="linkish" data-act="close">${esc(D.ui.close)}</button>` });
  box.hidden = false;
  if (scroll) box.scrollIntoView({ behavior: 'smooth', block: 'start' });
}

async function share(id) {
  const url = `${location.origin}${location.pathname}#c-${id}`;
  const text = fill(D.ui.shareText, { name: nameOf(id) });
  try { if (navigator.share) { await navigator.share({ text, url }); return; } } catch (e) { if (e && e.name === 'AbortError') return; }
  try {
    await navigator.clipboard.writeText(`${text}\n${url}`);
    const t = $('#toast'); t.textContent = D.ui.copied; t.hidden = false;
    setTimeout(() => { t.hidden = true; }, 2400);
  } catch { /* no clipboard */ }
}

async function main() {
  D = await load();
  const U = D.ui;
  $('#tarot-app').innerHTML = `<div class="t-modes" role="tablist">` +
    ['daily', 'yesno', 'three'].map((m) => `<button type="button" role="tab" data-mode="${m}" aria-selected="false">${esc(U[m])}</button>`).join('') +
    '</div>' + topicChips() + '<div id="t-stage" class="t-stage"></div>';
  $('#t-all-title').textContent = U.allCards;
  render();
  allCards();
  document.addEventListener('click', (e) => {
    const t = e.target.closest('[data-mode],[data-topic],[data-card],[data-act],[data-read],[data-share]');
    if (!t || !t.closest('.tarot-main')) return;
    if (t.dataset.mode) { mode = t.dataset.mode; render(); }
    else if (t.dataset.topic) setTopic(t.dataset.topic);
    else if (t.dataset.card) flip(t);
    else if (t.dataset.read) read(t.dataset.read);
    else if (t.dataset.share) share(t.dataset.share);
    else if (t.dataset.act === 'draw1') deal(1);
    else if (t.dataset.act === 'draw3') deal(3);
    else if (t.dataset.act === 'close') { $('#t-read').hidden = true; $('#t-all').scrollIntoView({ behavior: 'smooth', block: 'start' }); }
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' && e.target.id === 't-question') { e.preventDefault(); deal(1); }
  });
  // a shared link (#c-the-star) opens that card's meaning
  const m = location.hash.match(/^#c-([a-z0-9-]+)$/);
  if (m && D.cards[m[1]]) read(m[1]);
}

main();
