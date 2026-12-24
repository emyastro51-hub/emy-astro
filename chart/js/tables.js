// The four tables under the wheel, in astrotheme's order:
// signs on the house cusps, planets in signs, planets in houses, then the aspects as a written list.

import { SIGNS, ROMAN, t, nameOf, getLang } from './i18n.js';
import { split } from './astro.js';
import { icon, pointColor, SIGN_COLORS, ASPECT_COLORS } from './wheel.js';

const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

export function degText(lon) {
  const { deg, min } = split(lon);
  return `${deg}°${String(min).padStart(2, '0')}′`;
}

const signCell = (lon) => {
  const s = split(lon).sign;
  return `<span class="cell-sign">${icon(SIGNS[s], SIGN_COLORS[s % 4])}${esc(nameOf(SIGNS[s]))}</span>`;
};
const pointCell = (p) => `<span class="cell-pt">${icon(p.id, pointColor(p.id, p.kind))}${esc(nameOf(p.id))}</span>`;
const pos = (p) => `<bdi dir="ltr" class="deg">${degText(p.lon)}</bdi>${p.retro ? ` <abbr class="retro" title="${esc(t('retro'))}">R</abbr>` : ''}`;

function table(id, title, head, rows, keys = []) {
  return `<section class="tbl" id="${id}"><h2>${esc(title)}</h2><div class="tbl-scroll"><table>` +
    `<thead><tr>${head.map((h) => `<th>${esc(h)}</th>`).join('')}</tr></thead>` +
    `<tbody>${rows.map((r, i) => `<tr${keys[i] ? ` data-r="${keys[i]}"` : ''}>${r.map((c) => `<td>${c}</td>`).join('')}</tr>`).join('')}</tbody></table></div></section>`;
}

function houseLabel(h) {
  if (getLang() === 'ar') return esc(t('houseName')(h));
  const extra = { 1: ' (AC)', 4: ' (IC)', 7: ' (DC)', 10: ' (MC)' }[h] || '';
  return `${t('house')} ${ROMAN[h]}${extra}`;
}

const ASPECT_ORDER = ['conjunction', 'opposition', 'trine', 'square', 'sextile',
  'quincunx', 'sesquiquadrate', 'semisquare', 'semisextile'];

// group titles in the aspects list
const GROUPS = {
  ar: { conjunction: 'الاقترانات', opposition: 'التقابلات', trine: 'التثليثات', square: 'التربيعات',
    sextile: 'التسديسات', quincunx: 'الكوينكونكس', sesquiquadrate: 'تربيع ونصف', semisquare: 'نصف التربيع', semisextile: 'نصف التسديس' },
  en: { conjunction: 'Conjunctions', opposition: 'Oppositions', trine: 'Trines', square: 'Squares', sextile: 'Sextiles',
    quincunx: 'Quincunxes', sesquiquadrate: 'Sesquiquadrates', semisquare: 'Semi-squares', semisextile: 'Semi-sextiles' },
  es: { conjunction: 'Conjunciones', opposition: 'Oposiciones', trine: 'Trígonos', square: 'Cuadraturas', sextile: 'Sextiles',
    quincunx: 'Quincuncios', sesquiquadrate: 'Sesquicuadraturas', semisquare: 'Semicuadraturas', semisextile: 'Semisextiles' },
  fr: { conjunction: 'Conjonctions', opposition: 'Oppositions', trine: 'Trigones', square: 'Carrés', sextile: 'Sextiles',
    quincunx: 'Quinconces', sesquiquadrate: 'Sesqui-carrés', semisquare: 'Semi-carrés', semisextile: 'Semi-sextiles' },
  pt: { conjunction: 'Conjunções', opposition: 'Oposições', trine: 'Trígonos', square: 'Quadraturas', sextile: 'Sextis',
    quincunx: 'Quincúncios', sesquiquadrate: 'Sesquiquadraturas', semisquare: 'Semiquadraturas', semisextile: 'Semissextis' },
  de: { conjunction: 'Konjunktionen', opposition: 'Oppositionen', trine: 'Trigone', square: 'Quadrate', sextile: 'Sextile',
    quincunx: 'Quincunxe', sesquiquadrate: 'Anderthalbquadrate', semisquare: 'Halbquadrate', semisextile: 'Halbsextile' },
  tr: { conjunction: 'Kavuşumlar', opposition: 'Karşıtlar', trine: 'Üçgenler', square: 'Kareler', sextile: 'Altmışlıklar',
    quincunx: 'Quincunx açıları', sesquiquadrate: 'Bir buçuk kareler', semisquare: 'Yarım kareler', semisextile: 'Yarım altmışlıklar' },
  it: { conjunction: 'Congiunzioni', opposition: 'Opposizioni', trine: 'Trigoni', square: 'Quadrature', sextile: 'Sestili',
    quincunx: 'Quinconci', sesquiquadrate: 'Sesquiquadrati', semisquare: 'Semiquadrati', semisextile: 'Semisestili' },
  id: { conjunction: 'Konjungsi', opposition: 'Oposisi', trine: 'Trigon', square: 'Kuadratur', sextile: 'Sekstil',
    quincunx: 'Quincunx', sesquiquadrate: 'Seskuikuadrat', semisquare: 'Semi-kuadratur', semisextile: 'Semi-sekstil' },
  ru: { conjunction: 'Соединения', opposition: 'Оппозиции', trine: 'Трины', square: 'Квадраты', sextile: 'Секстили',
    quincunx: 'Квинконсы', sesquiquadrate: 'Полутораквадраты', semisquare: 'Полуквадраты', semisextile: 'Полусекстили' },
  zh: { conjunction: '合相', opposition: '对分相', trine: '三分相', square: '四分相', sextile: '六分相',
    quincunx: '梅花相', sesquiquadrate: '八分之三相', semisquare: '半四分相', semisextile: '半六分相' },
  ja: { conjunction: 'コンジャンクション', opposition: 'オポジション', trine: 'トライン', square: 'スクエア', sextile: 'セクスタイル',
    quincunx: 'クインカンクス', sesquiquadrate: 'セスキスクエア', semisquare: 'セミスクエア', semisextile: 'セミセクスタイル' },
  hi: { conjunction: 'युतियाँ', opposition: 'प्रतियुतियाँ', trine: 'त्रिकोण', square: 'वर्ग', sextile: 'षट्कोण',
    quincunx: 'क्विंकंक्स', sesquiquadrate: 'सार्ध-वर्ग', semisquare: 'अर्ध-वर्ग', semisextile: 'अर्ध-षट्कोण' },
  ko: { conjunction: '컨정션', opposition: '어포지션', trine: '트라인', square: '스퀘어', sextile: '섹스타일',
    quincunx: '퀸컹스', sesquiquadrate: '세스퀴스퀘어', semisquare: '세미스퀘어', semisextile: '세미섹스타일' },
  pl: { conjunction: 'Koniunkcja', opposition: 'Opozycja', trine: 'Trygon', square: 'Kwadratura', sextile: 'Sekstyl',
    quincunx: 'Kwinkunks', sesquiquadrate: 'Półtorakwadratura', semisquare: 'Półkwadratura', semisextile: 'Półsekstyl' },
  vi: { conjunction: 'Trùng tụ', opposition: 'Đối đỉnh', trine: 'Tam hợp', square: 'Vuông góc', sextile: 'Lục hợp',
    quincunx: 'Góc 150°', sesquiquadrate: 'Góc 135°', semisquare: 'Bán vuông', semisextile: 'Bán lục hợp' },
};

function aspectList(chart) {
  const order = (id) => chart.points.findIndex((p) => p.id === id);
  // grouped by aspect, conjunctions first, as astrotheme lists them; then in planet order
  const kind = (t) => ASPECT_ORDER.indexOf(t);
  const list = chart.aspects
    .slice()
    .sort((x, y) => kind(x.type) - kind(y.type) || order(x.a) - order(y.a) || order(x.b) - order(y.b));
  const names = GROUPS[getLang()] || GROUPS.en;
  let body = '';
  let last = '';
  for (const a of list) {
    if (a.type !== last) {
      last = a.type;
      const count = list.filter((x) => x.type === a.type).length;
      body += `<tr class="asp-group"><th colspan="4" scope="rowgroup"><span class="cell-asp">${icon(a.type, ASPECT_COLORS[a.type])}` +
        `${esc(names[a.type] || nameOf(a.type))} <small>(${count})</small></span></th></tr>`;
    }
    const orb = `${Math.floor(a.orb)}°${String(Math.floor((a.orb % 1) * 60)).padStart(2, '0')}′`;
    const cells = [pointCell(chart.byId[a.a]), `<span class="cell-asp">${icon(a.type, ASPECT_COLORS[a.type])}${esc(nameOf(a.type))}</span>`,
      pointCell(chart.byId[a.b]), `<bdi dir="ltr" class="deg">${orb}</bdi>`];
    body += `<tr>${cells.map((c) => `<td>${c}</td>`).join('')}</tr>`;
  }
  const head = [t('planet'), t('aspect'), t('planet'), t('orb')];
  return `<section class="tbl aspect-list" id="aspects"><h2>${esc(t('tAspects'))}</h2><div class="tbl-scroll"><table>` +
    `<thead><tr>${head.map((h) => `<th>${esc(h)}</th>`).join('')}</tr></thead><tbody>${body}</tbody></table></div></section>`;
}

export function renderTables(chart) {
  let html = '';
  if (chart.cusps) {
    const rows = [];
    for (let h = 1; h <= 12; h++) rows.push([houseLabel(h), signCell(chart.cusps[h]), `<bdi dir="ltr" class="deg">${degText(chart.cusps[h])}</bdi>`]);
    html += table('cusps', t('tCusps'), [t('house'), t('sign'), t('position')], rows, rows.map((_, i) => `cusp:${i + 1}`));
  }
  const bodies = chart.points.filter((p) => p.kind !== 'angle');
  html += table('signs', t('tSigns'), [t('planet'), t('sign'), t('position')],
    bodies.map((p) => [pointCell(p), signCell(p.lon), pos(p)]), bodies.map((p) => `sign:${p.id}`));
  if (chart.cusps) {
    html += table('houses', t('tHouses'), [t('planet'), t('house')],
      bodies.map((p) => [pointCell(p), houseLabel(p.house)]), bodies.map((p) => `house:${p.id}`));
  }
  html += aspectList(chart);
  return html;
}

// "Mercury 27°17′ Scorpio, in House IX" for the bar above the wheel
export function describe(chart, id) {
  const p = chart.byId[id];
  if (!p) return '';
  const s = split(p.lon).sign;
  const sep = getLang() === 'ar' ? '، ' : ', ';
  let txt = `${icon(p.id, pointColor(p.id, p.kind))}<span>${esc(nameOf(p.id))} <bdi dir="ltr">${degText(p.lon)}</bdi> ${esc(nameOf(SIGNS[s]))}`;
  if (p.retro) txt += ` <abbr class="retro" title="${esc(t('retro'))}">R</abbr>`;
  if (p.house && p.kind !== 'angle') txt += `${sep}${esc(t('inHouse')(p.house))}`;
  return txt + '</span>';
}
