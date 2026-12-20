// The four tables under the wheel, in astrotheme's order:
// signs on the house cusps, planets in signs, planets in houses, aspects.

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

function table(id, title, head, rows) {
  return `<section class="tbl" id="${id}"><h2>${esc(title)}</h2><div class="tbl-scroll"><table>` +
    `<thead><tr>${head.map((h) => `<th>${esc(h)}</th>`).join('')}</tr></thead>` +
    `<tbody>${rows.map((r) => `<tr>${r.map((c) => `<td>${c}</td>`).join('')}</tr>`).join('')}</tbody></table></div></section>`;
}

function houseLabel(h) {
  if (getLang() === 'ar') return esc(t('houseName')(h));
  const extra = { 1: ' (AC)', 4: ' (IC)', 7: ' (DC)', 10: ' (MC)' }[h] || '';
  return `${t('house')} ${ROMAN[h]}${extra}`;
}

function aspectGrid(chart) {
  const pts = chart.points;
  const map = new Map();
  for (const a of chart.aspects) map.set(a.a + '|' + a.b, a).set(a.b + '|' + a.a, a);
  let html = '<div class="grid-scroll" dir="ltr"><table class="aspect-grid"><tbody>';
  for (let i = 1; i < pts.length; i++) {
    html += `<tr><th scope="row" title="${esc(nameOf(pts[i].id))}">${icon(pts[i].id, pointColor(pts[i].id, pts[i].kind))}</th>`;
    for (let j = 0; j < i; j++) {
      const a = map.get(pts[i].id + '|' + pts[j].id);
      if (!a) { html += '<td></td>'; continue; }
      const label = `${nameOf(pts[i].id)} ${nameOf(a.type)} ${nameOf(pts[j].id)} · ${t('orb')} ${a.orb.toFixed(2)}°`;
      html += `<td class="hit" title="${esc(label)}">${icon(a.type, ASPECT_COLORS[a.type])}` +
        `<small>${Math.floor(a.orb)}°${String(Math.floor((a.orb % 1) * 60)).padStart(2, '0')}${getLang() === 'en' ? (a.applying ? 'a' : 's') : ''}</small></td>`;
    }
    html += '<td class="diag"></td></tr>';
  }
  html += '<tr><th></th>';
  for (let j = 0; j < pts.length - 1; j++) html += `<th scope="col" title="${esc(nameOf(pts[j].id))}">${icon(pts[j].id, pointColor(pts[j].id, pts[j].kind))}</th>`;
  html += '</tr></tbody></table></div>';
  return html;
}

function aspectList(chart) {
  const order = (id) => chart.points.findIndex((p) => p.id === id);
  const rows = chart.aspects
    .slice()
    .sort((x, y) => order(x.a) - order(y.a) || order(x.b) - order(y.b))
    .map((a) => {
      const pa = chart.byId[a.a];
      const pb = chart.byId[a.b];
      const orb = `${Math.floor(a.orb)}°${String(Math.floor((a.orb % 1) * 60)).padStart(2, '0')}′`;
      return [pointCell(pa), `<span class="cell-asp">${icon(a.type, ASPECT_COLORS[a.type])}${esc(nameOf(a.type))}</span>`,
        pointCell(pb), `<bdi dir="ltr" class="deg">${orb}</bdi>`, esc(a.applying ? t('applying') : t('separating'))];
    });
  return table('aspect-list', '', [t('planet'), t('aspect'), t('planet'), t('orb'), ''], rows)
    .replace('<h2></h2>', '');
}

export function renderTables(chart) {
  let html = '';
  if (chart.cusps) {
    const rows = [];
    for (let h = 1; h <= 12; h++) rows.push([houseLabel(h), signCell(chart.cusps[h]), `<bdi dir="ltr" class="deg">${degText(chart.cusps[h])}</bdi>`]);
    html += table('cusps', t('tCusps'), [t('house'), t('sign'), t('position')], rows);
  }
  const bodies = chart.points.filter((p) => p.kind !== 'angle');
  html += table('signs', t('tSigns'), [t('planet'), t('sign'), t('position')],
    bodies.map((p) => [pointCell(p), signCell(p.lon), pos(p)]));
  if (chart.cusps) {
    html += table('houses', t('tHouses'), [t('planet'), t('house')],
      bodies.map((p) => [pointCell(p), houseLabel(p.house)]));
  }
  html += `<section class="tbl" id="aspects"><h2>${esc(t('tAspects'))}</h2>${aspectGrid(chart)}` +
    `<details class="asp-more"><summary>${esc(t('aspectList'))}</summary>${aspectList(chart)}</details></section>`;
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
