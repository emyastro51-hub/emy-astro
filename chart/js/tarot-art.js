// Tarot card faces and back for the tarot page, drawn as SVG in the site's own formal style
// (ivory card, gold frames, navy panel, gold line emblems). Not a copy of any printed deck.

export const MAJOR = ['fool', 'magician', 'high-priestess', 'empress', 'emperor', 'hierophant', 'lovers', 'chariot',
  'strength', 'hermit', 'wheel', 'justice', 'hanged-man', 'death', 'temperance', 'devil', 'tower', 'star', 'moon', 'sun',
  'judgement', 'world'];
export const SUITS = ['wands', 'cups', 'swords', 'pentacles'];
export const RANKS = ['1', '2', '3', '4', '5', '6', '7', '8', '9', '10', 'page', 'knight', 'queen', 'king'];
export const IDS = [...MAJOR, ...SUITS.flatMap((s) => RANKS.map((r) => `${s}-${r}`))];

const ROMAN = ['0', 'I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX', 'X', 'XI', 'XII', 'XIII', 'XIV', 'XV', 'XVI',
  'XVII', 'XVIII', 'XIX', 'XX', 'XXI'];
const G = '#ecd29a';           // gold line on navy
const NAVY = '#0b1933';
const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const line = (d, w = 3) => `<path d="${d}" fill="none" stroke="${G}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
const fill = (d) => `<path d="${d}" fill="${G}"/>`;
const circle = (x, y, r, solid = false, w = 3) => (solid ? `<circle cx="${x}" cy="${y}" r="${r}" fill="${G}"/>`
  : `<circle cx="${x}" cy="${y}" r="${r}" fill="none" stroke="${G}" stroke-width="${w}"/>`);

function starPath(cx, cy, r, n = 5, inner = 0.45, rot = -Math.PI / 2) {
  let d = '';
  for (let i = 0; i < n * 2; i++) {
    const rr = i % 2 ? r * inner : r;
    const a = rot + (i * Math.PI) / n;
    d += `${i ? 'L' : 'M'}${(cx + rr * Math.cos(a)).toFixed(1)} ${(cy + rr * Math.sin(a)).toFixed(1)}`;
  }
  return `${d}Z`;
}
const rays = (cx, cy, r1, r2, n, w = 2.4) => {
  let d = '';
  for (let i = 0; i < n; i++) {
    const a = (i * 2 * Math.PI) / n;
    const rr = i % 2 ? r2 * 0.82 : r2;
    d += `M${(cx + r1 * Math.cos(a)).toFixed(1)} ${(cy + r1 * Math.sin(a)).toFixed(1)}L${(cx + rr * Math.cos(a)).toFixed(1)} ${(cy + rr * Math.sin(a)).toFixed(1)}`;
  }
  return line(d, w);
};
const INF = (cx, cy, w) => line(`M${cx} ${cy}C${cx - w * 0.25} ${cy - w * 0.32} ${cx - w * 0.5} ${cy - w * 0.32} ${cx - w * 0.5} ${cy}S${cx - w * 0.25} ${cy + w * 0.32} ${cx} ${cy}S${cx + w * 0.25} ${cy - w * 0.32} ${cx + w * 0.5} ${cy}S${cx + w * 0.25} ${cy + w * 0.32} ${cx} ${cy}Z`, 2.6);

// emblems of the 22 major cards, drawn around (0,0) within about ±40
const EMBLEM = {
  fool: () => circle(24, -30, 7, true) + rays(24, -30, 10, 16, 12, 1.8) + line('M-38 34H16L24 44') + line('M-22 32L10 -14') + circle(13, -18, 7) + line('M-30 34L-26 26L-22 34', 2),
  magician: () => INF(0, -30, 30) + line('M0 -14V30') + circle(0, -14, 3, true) + circle(0, 30, 3, true) + line('M-32 16H32', 2.4) + line('M-24 16V34M24 16V34', 2),
  'high-priestess': () => line('M-34 -36V36M-24 -36V36M24 -36V36M34 -36V36', 2.6) + line('M-36 -36H-22M22 -36H36', 2.6) + fill('M3 6A16 16 0 0 0 3 38A10 16 0 0 1 3 6Z') + line('M-10 -22H10V-6H-10Z', 2),
  empress: () => circle(0, -2, 15) + line('M0 13V36M-11 25H11') + [-28, -18, -6, 6, 18, 28].map((x, i) => `<path d="${starPath(x, -30 + Math.abs(i - 2.5) * 3, 3.6)}" fill="${G}"/>`).join(''),
  emperor: () => line('M-20 -14V-34L-10 -24L0 -38L10 -24L20 -34V-14Z') + line('M-24 -4H24V34H-24Z') + circle(0, 12, 7) + line('M0 5V-1M-4 2H4', 2),
  hierophant: () => line('M0 -38V36') + line('M-8 -28H8M-12 -18H12M-16 -8H16') + line('M-24 22L-6 36M24 22L6 36', 2.6) + circle(-26, 20, 4) + circle(26, 20, 4),
  lovers: () => rays(0, -30, 6, 14, 12, 1.8) + circle(0, -30, 5, true) + line('M0 32C-32 10 -24 -14 0 -2C24 -14 32 10 0 32Z'),
  chariot: () => line('M-28 -32H28V-22H-28Z', 2.6) + [-16, 0, 16].map((x) => `<path d="${starPath(x, -27, 3.2)}" fill="${G}"/>`).join('') + line('M-22 -22V12H22V-22') + circle(-18, 24, 9) + circle(18, 24, 9) + line('M-18 24H18', 2),
  strength: () => INF(0, -32, 28) + circle(0, 8, 14) + rays(0, 8, 18, 28, 16, 2.4),
  hermit: () => line('M22 -38V38') + line('M-16 -18H4V10H-16Z') + line('M-6 -18V-26H22', 2) + `<path d="${starPath(-6, -4, 7, 6, 0.55)}" fill="${G}"/>`,
  wheel: () => circle(0, 0, 32) + circle(0, 0, 11) + line([0, 1, 2, 3, 4, 5, 6, 7].map((i) => { const a = (i * Math.PI) / 4; return `M${(11 * Math.cos(a)).toFixed(1)} ${(11 * Math.sin(a)).toFixed(1)}L${(32 * Math.cos(a)).toFixed(1)} ${(32 * Math.sin(a)).toFixed(1)}`; }).join(''), 2.4),
  justice: () => line('M0 -40V2M-9 -4H9') + line('M-28 12H28M0 2V12') + line('M-22 12L-30 28H-14ZM22 12L14 28H30Z', 2.2),
  'hanged-man': () => line('M-28 -32H28M-22 -32V36M22 -32V36', 2.8) + line('M0 -32V6') + circle(0, 16, 9) + rays(0, 16, 12, 18, 10, 1.6),
  death: () => line('M-40 20H40') + line('M-14 20A14 14 0 0 1 14 20') + line([1, 2, 3, 4, 5, 6, 7].map((i) => { const a = Math.PI + (i * Math.PI) / 8; return `M${(18 * Math.cos(a)).toFixed(1)} ${(20 + 18 * Math.sin(a)).toFixed(1)}L${(28 * Math.cos(a)).toFixed(1)} ${(20 + 28 * Math.sin(a)).toFixed(1)}`; }).join(''), 2) + line('M-36 20V-18H-26V20M26 20V-18H36V20', 2.4),
  temperance: () => line('M-26 -22H-6L-10 -8H-22Z') + line('M6 14H26L22 28H10Z') + line('M-14 -8C-14 6 16 0 16 14', 2.4) + line('M-10 30L-2 18', 1.6),
  devil: () => circle(0, -4, 24) + line(starPath(0, -4, 22, 5, 0.38, Math.PI / 2), 2) + line('M-14 28A6 6 0 1 0 -2 28A6 6 0 1 0 -14 28ZM2 30A6 6 0 1 0 14 30A6 6 0 1 0 2 30Z', 2.2),
  tower: () => line('M-12 38V-18H12V38') + line('M-16 -18L-12 -28L-6 -20L0 -30L6 -20L12 -28L16 -18', 2.4) + fill('M30 -40L14 -12L22 -12L8 10L30 -18L22 -18Z') + line('M-6 0H6M-6 14H6', 2),
  star: () => `<path d="${starPath(0, -6, 24, 8, 0.42)}" fill="${G}"/>` + [[-30, -32], [30, -30], [-32, 6], [32, 10], [-22, 30], [22, 32], [0, 36]].map(([x, y]) => `<path d="${starPath(x, y, 4.2, 8, 0.45)}" fill="${G}"/>`).join(''),
  moon: () => circle(0, -12, 18) + fill('M2 -30A18 18 0 0 0 2 6A12 18 0 0 1 2 -30Z') + line('M-34 38V20H-26V38M26 38V20H34V38', 2.2) + line('M-8 16L-6 22M2 18L4 24M10 14L12 20', 1.8),
  sun: () => circle(0, -2, 16, true) + rays(0, -2, 21, 36, 16, 2.6),
  judgement: () => line('M-34 -20L8 2') + fill('M8 2L22 -12L22 18Z') + line('M-16 -11V8H-2V-4', 1.8) + line('M-9 -6V4M-13 -1H-5', 1.6) + rays(-34, -36, 4, 14, 8, 1.6) + line('M-36 34Q-18 26 0 34T36 34', 2.2),
  world: () => `<ellipse cx="0" cy="0" rx="18" ry="30" fill="none" stroke="${G}" stroke-width="3"/>` + `<ellipse cx="0" cy="0" rx="12" ry="24" fill="none" stroke="${G}" stroke-width="1.4"/>` + [[-32, -34], [32, -34], [-32, 34], [32, 34]].map(([x, y]) => circle(x, y, 4.5, true)).join(''),
};

// suit symbols around (0,0), about ±14 at scale 1
const SUIT = {
  wands: () => line('M0 -15V15', 3) + `<ellipse cx="5" cy="-7" rx="4" ry="2" transform="rotate(-35 5 -7)" fill="${G}"/>` + `<ellipse cx="-5" cy="2" rx="4" ry="2" transform="rotate(35 -5 2)" fill="${G}"/>`,
  cups: () => line('M-9 -12H9Q9 2 0 2Q-9 2 -9 -12ZM0 2V10M-7 12H7', 2.6),
  swords: () => line('M0 -15V7M-7 7H7M0 7V13', 2.6) + circle(0, 14.5, 1.8, true),
  pentacles: () => circle(0, 0, 12, false, 2.4) + line(starPath(0, 0.6, 10, 5, 0.38), 1.6),
};
const PIPS = {
  2: [[0, -36], [0, 36]], 3: [[0, -40], [-22, 32], [22, 32]], 4: [[-22, -34], [22, -34], [-22, 34], [22, 34]],
  5: [[-22, -36], [22, -36], [0, 0], [-22, 36], [22, 36]],
  6: [[-22, -44], [22, -44], [-22, 0], [22, 0], [-22, 44], [22, 44]],
  7: [[-22, -46], [22, -46], [0, -23], [-22, 0], [22, 0], [-22, 46], [22, 46]],
  8: [[-22, -46], [22, -46], [0, -23], [-22, 0], [22, 0], [0, 23], [-22, 46], [22, 46]],
  9: [[-22, -48], [22, -48], [-22, -16], [22, -16], [0, 0], [-22, 16], [22, 16], [-22, 48], [22, 48]],
  10: [[-22, -50], [22, -50], [0, -33], [-22, -17], [22, -17], [-22, 17], [22, 17], [0, 33], [-22, 50], [22, 50]],
};
const COURT = {
  page: () => `<path d="${starPath(0, -44, 9)}" fill="${G}"/>`,
  knight: () => line('M-12 -34Q-12 -54 0 -54Q12 -54 12 -34ZM-12 -42H12', 2.4) + line('M0 -54V-60', 2),
  queen: () => line('M-16 -34V-48Q-12 -42 -8 -48Q-4 -42 0 -50Q4 -42 8 -48Q12 -42 16 -48V-34Z', 2.4) + circle(0, -55, 3, true),
  king: () => line('M-17 -34V-52L-8 -42L0 -56L8 -42L17 -52V-34Z', 2.4) + circle(-17, -54, 2.4, true) + circle(0, -58, 2.4, true) + circle(17, -54, 2.4, true),
};
const at = (x, y, s, svg) => `<g transform="translate(${x} ${y}) scale(${s})">${svg}</g>`;

function emblem(id) {
  if (EMBLEM[id]) return at(70, 108, 1.15, EMBLEM[id]());
  const [suit, rank] = id.split('-');
  const sym = SUIT[suit]();
  if (rank === '1') return at(70, 108, 1, rays(0, 0, 30, 40, 16, 1.6)) + at(70, 108, 2.6, sym);
  if (COURT[rank]) return at(70, 120, 1, COURT[rank]()) + at(70, 124, 2.3, sym);
  const n = Number(rank);
  const s = n <= 3 ? 1.25 : n <= 6 ? 1.15 : 0.92;
  return PIPS[n].map(([x, y]) => at(70 + x, 108 + y, s, sym)).join('');
}

function top(id) {
  const m = MAJOR.indexOf(id);
  if (m >= 0) return ROMAN[m];
  const rank = id.split('-')[1];
  return rank === '1' ? 'A' : COURT[rank] ? '' : ROMAN[Number(rank)];
}

// one card face; name is the card's name in the page language
export function cardFace(id, name, rtl = false) {
  const len = [...name].length;
  const fs = len > 22 ? 8 : len > 16 ? 9.4 : len > 12 ? 10.6 : 12;
  return `<svg viewBox="0 0 140 240" class="t-svg" role="img" aria-label="${esc(name)}">` +
    '<rect x="1" y="1" width="138" height="238" rx="9" fill="#fbf8f1" stroke="#b8893f" stroke-width="2"/>' +
    '<rect x="7" y="7" width="126" height="226" rx="6" fill="none" stroke="#d8bd84" stroke-width="1"/>' +
    `<path d="M16 196V54Q16 26 44 22H96Q124 26 124 54V196Z" fill="${NAVY}"/>` +
    '<path d="M20 192V56Q20 30 46 26H94Q120 30 120 56V192Z" fill="none" stroke="#b8893f" stroke-width="0.8"/>' +
    `<text x="70" y="18.5" text-anchor="middle" font-family="Georgia,serif" font-size="11" font-weight="700" fill="#9a7432">${top(id)}</text>` +
    emblem(id) +
    `<text x="70" y="217" text-anchor="middle" ${rtl ? 'direction="rtl" ' : ''}font-family="'Noto Naskh Arabic','Geeza Pro',Georgia,serif" font-size="${fs}" font-weight="700" fill="${NAVY}">${esc(name)}</text>` +
    '</svg>';
}

export function cardBack() {
  return '<svg viewBox="0 0 140 240" class="t-svg" aria-hidden="true">' +
    `<rect x="1" y="1" width="138" height="238" rx="9" fill="${NAVY}" stroke="#b8893f" stroke-width="2"/>` +
    '<rect x="8" y="8" width="124" height="224" rx="6" fill="none" stroke="#b8893f" stroke-width="1.2"/>' +
    '<rect x="13" y="13" width="114" height="214" rx="4" fill="none" stroke="#b8893f" stroke-width="0.6"/>' +
    at(70, 120, 1, `<path d="${starPath(0, 0, 30, 8, 0.4)}" fill="${G}"/>` + circle(0, 0, 40, false, 1.2) + circle(0, 0, 46, false, 0.6)) +
    at(70, 58, 1, fill('M3 -12A12 12 0 0 0 3 12A8 12 0 0 1 3 -12Z')) +
    [[30, 34], [110, 34], [30, 206], [110, 206], [40, 180], [100, 180], [70, 196]].map(([x, y]) => `<path d="${starPath(x, y, 3.2, 8, 0.45)}" fill="${G}"/>`).join('') +
    '</svg>';
}
