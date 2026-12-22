// Tarot card pictures for the tarot page: the real Rider-Waite-Smith deck, the cards most readers use.
// Images are the 1909 "Pam-A" scans by Pamela Colman Smith (d. 1951) from Wikimedia Commons, public domain,
// made into phone sizes by /home/claude/work/tarot/make-images.py: m/ 420×720 and s/ 200×343 WebP.

export const MAJOR = ['fool', 'magician', 'high-priestess', 'empress', 'emperor', 'hierophant', 'lovers', 'chariot',
  'strength', 'hermit', 'wheel', 'justice', 'hanged-man', 'death', 'temperance', 'devil', 'tower', 'star', 'moon', 'sun',
  'judgement', 'world'];
export const SUITS = ['wands', 'cups', 'swords', 'pentacles'];
export const RANKS = ['1', '2', '3', '4', '5', '6', '7', '8', '9', '10', 'page', 'knight', 'queen', 'king'];
export const IDS = [...MAJOR, ...SUITS.flatMap((s) => RANKS.map((r) => `${s}-${r}`))];

const BASE = new URL('../img/tarot/', import.meta.url).href;
const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

export const cardSrc = (id, size = 'm') => `${BASE}${size}/${id}.webp`;

// size 'm' for drawn and opened cards, 's' for the small list; lazy only for the long list
export function cardFace(id, name, small = false) {
  const [w, h] = small ? [200, 343] : [420, 720];
  return `<img class="t-img" src="${cardSrc(id, small ? 's' : 'm')}" width="${w}" height="${h}" alt="${esc(name)}"` +
    `${small ? ' loading="lazy"' : ''} decoding="async" draggable="false">`;
}

export function cardBack() {
  return `<img class="t-img" src="${BASE}m/back.webp" width="420" height="720" alt="" decoding="async" draggable="false">`;
}
