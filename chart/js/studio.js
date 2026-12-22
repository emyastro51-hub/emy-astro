// The owner's TikTok images page (studio.html, Arabic, not linked, not indexed):
// one formal 1080x1920 image per sign from today's (or tomorrow's) sky, plus a cover,
// drawn on a canvas in the browser. The texts are the daily horoscope texts
// (chart/data/daily/ar.json), read through each sign's whole-sign houses, as on the
// "<sign> horoscope today" pages.

import { SIGNS, nameOf } from './i18n.js';
import { computeChart, norm360 } from './astro.js';
import { GLYPHS } from './glyphs.js';

const W = 1080, H = 1920;
const NAVY = '#0b1933', GOLD = '#b8893f', GOLD_LIGHT = '#e3cc98', INK = '#24324f', PAPER = '#fbf8f1', BOX = '#f4ead3';
const DISPLAY = "'Noto Naskh Arabic','Geeza Pro','Al Nile','Times New Roman',serif";
const BODY = "'Noto Naskh Arabic','Geeza Pro',Tahoma,Arial,sans-serif";
const SITE = 'emyastro.com';

const $ = (s) => document.querySelector(s);
const DATA = new URL('../data/', import.meta.url);
const getJson = (dir) => fetch(new URL(`${dir}/ar.json`, DATA)).then((r) => r.json());
const signOf = (lon) => Math.floor(norm360(lon) / 30);
const bare = (s) => s.replace(/^[^:]{1,40}:\s*/, '');
// the first sentences of a text, up to about `max` characters
function firstSentences(text, max = 150) {
  const parts = text.match(/[^.!؟]+[.!؟]+/g) || [text];
  let out = '';
  for (const p of parts) {
    if (out && (out + p).length > max) break;
    out += p;
  }
  return out.trim();
}

function noonOf(offset) {
  const d = new Date();
  d.setHours(12, 0, 0, 0);
  d.setDate(d.getDate() + offset);
  return d;
}

// ---------------------------------------------------------------- drawing helpers

function canvas() {
  const c = document.createElement('canvas');
  c.width = W; c.height = H;
  const g = c.getContext('2d');
  g.direction = 'rtl';
  g.textBaseline = 'alphabetic';
  return [c, g];
}

function frame(g) {
  g.fillStyle = PAPER;
  g.fillRect(0, 0, W, H);
  g.strokeStyle = GOLD;
  g.lineWidth = 4;
  g.strokeRect(40, 40, W - 80, H - 80);
  g.lineWidth = 1.5;
  g.strokeRect(56, 56, W - 112, H - 112);
  // small diamonds at the corners of the inner frame
  for (const [x, y] of [[56, 56], [W - 56, 56], [56, H - 56], [W - 56, H - 56]]) {
    g.save(); g.translate(x, y); g.rotate(Math.PI / 4);
    g.fillStyle = GOLD; g.fillRect(-7, -7, 14, 14);
    g.restore();
  }
}

function text(g, s, x, y, { size = 40, font = BODY, weight = 400, color = INK, align = 'center' } = {}) {
  g.font = `${weight} ${size}px ${font}`;
  g.fillStyle = color;
  g.textAlign = align;
  g.fillText(s, x, y);
}

// word-wrapped lines of s that fit in width at the given font
function wrap(g, s, width, size, weight = 400, font = BODY) {
  g.font = `${weight} ${size}px ${font}`;
  const words = s.split(/\s+/);
  const lines = [];
  let line = '';
  for (const w of words) {
    const t = line ? `${line} ${w}` : w;
    if (g.measureText(t).width > width && line) { lines.push(line); line = w; } else line = t;
  }
  if (line) lines.push(line);
  return lines;
}

function ornament(g, y, half = 170) {
  g.strokeStyle = GOLD; g.lineWidth = 2;
  g.beginPath(); g.moveTo(W / 2 - half, y); g.lineTo(W / 2 - 18, y); g.moveTo(W / 2 + 18, y); g.lineTo(W / 2 + half, y); g.stroke();
  g.save(); g.translate(W / 2, y); g.rotate(Math.PI / 4);
  g.fillStyle = GOLD; g.fillRect(-8, -8, 16, 16);
  g.restore();
}

// a sign glyph in a navy disc with a gold ring
function disc(g, sign, cx, cy, r) {
  g.beginPath(); g.arc(cx, cy, r + r * 0.09, 0, Math.PI * 2);
  g.strokeStyle = GOLD; g.lineWidth = Math.max(2, r * 0.025); g.stroke();
  g.beginPath(); g.arc(cx, cy, r, 0, Math.PI * 2);
  g.fillStyle = NAVY; g.fill();
  const gl = GLYPHS[sign];
  const scale = (r * 1.12) / Math.max(gl.w, gl.h);
  g.save(); g.translate(cx, cy); g.scale(scale, scale);
  g.fillStyle = '#f3d9a0';
  g.fill(new Path2D(gl.d));
  g.restore();
}

function brand(g, y) {
  text(g, 'المحللة ايـمـي', W / 2, y, { size: 44, font: DISPLAY, weight: 700, color: GOLD });
}

function footer(g, line) {
  ornament(g, H - 168, 120);
  if (line) text(g, line, W / 2, H - 116, { size: 34, color: INK });
  g.direction = 'ltr';
  text(g, SITE, W / 2, H - 76, { size: 38, weight: 700, color: GOLD, font: "Georgia,'Times New Roman',serif" });
  g.direction = 'rtl';
}

// ---------------------------------------------------------------- the images

function signImage(sky, T, base, dayLabel, dateText) {
  const [c, g] = canvas();
  frame(g);
  brand(g, 150);
  text(g, dateText, W / 2, 212, { size: 36, color: INK });
  disc(g, SIGNS[base], W / 2, 430, 140);
  text(g, `برج ${nameOf(SIGNS[base])}`, W / 2, 700, { size: 92, font: DISPLAY, weight: 700, color: NAVY });
  text(g, dayLabel, W / 2, 770, { size: 42, weight: 700, color: GOLD });
  ornament(g, 815);

  const house = (id) => ((signOf(sky[id].lon) - base + 12) % 12) + 1;
  const h = house('moon');
  const parts = [
    ['المزاج والطاقة', firstSentences(T.moon[h])],
    ['الحب', bare(T.moonLove[h])],
    ['العمل والمال', bare(T.moonWork[h])],
  ];
  const tip = bare(T.tip[h]);
  const right = W - 112, width = W - 224;
  // shrink the type until everything fits above the footer
  for (let size = 44; size >= 32; size -= 2) {
    const lh = Math.round(size * 1.62);
    const blocks = parts.map(([head, body]) => ({ head, lines: wrap(g, body, width, size) }));
    const tipLines = wrap(g, tip, width - 80, size, 700);
    const need = blocks.reduce((a, b) => a + 62 + b.lines.length * lh + 34, 0) + 70 + tipLines.length * lh + 60;
    if (870 + need > H - 210 && size > 32) continue;
    let y = 880;
    for (const b of blocks) {
      text(g, b.head, right, y, { size: 40, weight: 700, color: GOLD, align: 'right', font: DISPLAY });
      y += 62;
      for (const l of b.lines) { text(g, l, right, y, { size, color: INK, align: 'right' }); y += lh; }
      y += 34;
    }
    // the tip in a soft gold box
    const boxH = 70 + tipLines.length * lh + 34;
    g.fillStyle = BOX; g.strokeStyle = GOLD_LIGHT; g.lineWidth = 2;
    g.beginPath(); g.roundRect(112, y - 52, W - 224, boxH, 18); g.fill(); g.stroke();
    text(g, 'نصيحة اليوم', W / 2, y + 4, { size: 40, weight: 700, color: GOLD, font: DISPLAY });
    y += 70;
    for (const l of tipLines) { text(g, l, W / 2, y, { size, weight: 700, color: NAVY }); y += lh; }
    break;
  }
  footer(g, 'توقعاتك على خريطتك الشخصية في الموقع');
  return c;
}

function coverImage(sky, S, offset, dateText) {
  const [c, g] = canvas();
  frame(g);
  brand(g, 160);
  text(g, 'توقعات الأبراج', W / 2, 320, { size: 104, font: DISPLAY, weight: 700, color: NAVY });
  text(g, offset ? 'ليوم الغد' : 'لهذا اليوم', W / 2, 400, { size: 46, weight: 700, color: GOLD });
  text(g, dateText, W / 2, 462, { size: 38, color: INK });
  ornament(g, 520);
  const ms = signOf(sky.moon.lon);
  text(g, `القمر ${offset ? 'غداً' : 'اليوم'} في برج ${nameOf(SIGNS[ms])}`, W / 2, 600, { size: 46, weight: 700, color: NAVY, font: DISPLAY });
  const moonLine = S && S.moonSign && S.moonSign[SIGNS[ms]] ? firstSentences(S.moonSign[SIGNS[ms]], 110) : '';
  let y = 670;
  for (const l of wrap(g, moonLine, W - 260, 38)) { text(g, l, W / 2, y, { size: 38, color: INK }); y += 60; }
  // the twelve signs, three per row, right to left
  const top = Math.max(y + 10, 740), colW = (W - 224) / 3, rowH = 222;
  SIGNS.forEach((s, i) => {
    const col = i % 3, row = Math.floor(i / 3);
    const cx = W - 112 - colW * col - colW / 2, cy = top + row * rowH + 70;
    disc(g, s, cx, cy, 58);
    text(g, nameOf(s), cx, cy + 118, { size: 40, weight: 700, color: NAVY, font: DISPLAY });
  });
  footer(g, 'اسحب لتقرأ توقعات برجك');
  return c;
}

// ---------------------------------------------------------------- page

const toBlob = (c) => new Promise((res) => c.toBlob(res, 'image/jpeg', 0.93));
let files = [];
let urls = [];

async function build(offset) {
  const status = $('#status');
  status.textContent = 'جارٍ تجهيز الصور…';
  $('#grid').innerHTML = '';
  urls.forEach((u) => URL.revokeObjectURL(u));
  urls = [];
  const [T, S] = await Promise.all([getJson('daily'), getJson('today').catch(() => null)]);
  const day = noonOf(offset);
  const sky = (await computeChart({ utcMs: day.getTime(), lat: 0, lon: 0, hsys: 'P', timeKnown: false })).byId;
  const dateText = new Intl.DateTimeFormat('ar-u-nu-latn', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' }).format(day);
  const dayLabel = offset ? 'توقعات الغد' : 'توقعات اليوم';
  const stamp = `${day.getFullYear()}-${String(day.getMonth() + 1).padStart(2, '0')}-${String(day.getDate()).padStart(2, '0')}`;
  const canvases = [coverImage(sky, S, offset, dateText), ...SIGNS.map((_, i) => signImage(sky, T, i, dayLabel, dateText))];
  const names = ['00-cover', ...SIGNS.map((s, i) => `${String(i + 1).padStart(2, '0')}-${s}`)];
  const blobs = await Promise.all(canvases.map(toBlob));
  files = blobs.map((b, i) => new File([b], `emy-${stamp}-${names[i]}.jpg`, { type: 'image/jpeg' }));
  $('#grid').innerHTML = files.map((f, i) => {
    const u = URL.createObjectURL(f);
    urls.push(u);
    return `<a href="${u}" download="${f.name}" target="_blank"><img src="${u}" alt="${i ? `برج ${nameOf(SIGNS[i - 1])}` : 'الغلاف'}"></a>`;
  }).join('');
  status.textContent = `${files.length} صورة جاهزة ليوم ${dateText}.`;
  $('#save').disabled = false;
}

async function saveAll() {
  try {
    if (navigator.canShare && navigator.canShare({ files })) { await navigator.share({ files }); return; }
  } catch (e) { if (e && e.name === 'AbortError') return; }
  // no share sheet (computers): download them one by one
  for (const a of document.querySelectorAll('#grid a')) { a.click(); await new Promise((r) => setTimeout(r, 350)); }
}

document.querySelectorAll('[data-day]').forEach((b) => b.addEventListener('click', () => {
  document.querySelectorAll('[data-day]').forEach((x) => x.setAttribute('aria-pressed', String(x === b)));
  $('#save').disabled = true;
  build(Number(b.dataset.day)).catch((e) => { $('#status').textContent = `تعذّر تجهيز الصور: ${e.message}`; });
}));
$('#save').addEventListener('click', saveAll);
build(0).catch((e) => { $('#status').textContent = `تعذّر تجهيز الصور: ${e.message}`; });
