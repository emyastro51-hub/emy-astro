// The "sky today" page (today.html): where the Moon is and how it looks, which planets
// are retrograde and when they turn, the planets' positions, today's exact aspects,
// sign changes and the next New and Full Moon. Everything is worked out in the browser
// for the visitor's own day, so the page is new every day.

import { getLang, nameOf, SIGNS, t, RU_IN, RU_GEN, PL_IN, PL_GEN } from './i18n.js';
import { loadEngine, computeChart, norm360, split } from './astro.js';
import { visitorCity, NEW_YORK, placeLabel } from './cities.js';
import { renderWheel, icon, pointColor, ASPECT_COLORS, SIGN_COLORS } from './wheel.js';
import { degText } from './tables.js';

const $ = (sel) => document.querySelector(sel);
const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const lang = getLang();
const LOCALES = { ar: 'ar-IQ-u-nu-latn', en: 'en-GB', es: 'es-ES', fr: 'fr-FR', pt: 'pt-BR', de: 'de-DE', tr: 'tr-TR',
  it: 'it-IT', id: 'id-ID', ru: 'ru-RU', zh: 'zh-CN', ja: 'ja-JP', hi: 'hi-IN-u-nu-latn', ko: 'ko-KR', pl: 'pl-PL', vi: 'vi-VN' };
const locale = LOCALES[lang] || lang;

// words only this page uses (the static page text is translated by tools/build-i18n.py)
const L = {
  ar: {
    moonIn: (s) => `القمر في برج ${s}`,
    lit: (n) => `مضاء بنسبة ${n}%`,
    nextSign: (s, when) => `الانتقال إلى برج ${s}: ${when}`,
    direct: (when) => `الاستقامة: ${when}`,
    retroFrom: (when) => `بداية التراجع: ${when}`,
    inSign: (s) => `في برج ${s}`,
    ingress: (p, s) => `دخول ${p} برج ${s}`,
    newMoon: (s) => `المحاق في برج ${s}`,
    fullMoon: (s) => `البدر في برج ${s}`,
    noAspects: 'لا توجد اليوم اتصالات دقيقة بين الكواكب.',
    noIngress: 'لا يغيّر أي كوكب برجه اليوم.',
    noSoon: 'لا يبدأ أي كوكب تراجعه خلال الأسابيع الستة القادمة.',
    nowAt: 'السماء الآن',
    noonAt: 'السماء ظهر هذا اليوم',
    later: 'بعد أكثر من 7 أشهر',
  },
  en: {
    moonIn: (s) => `Moon in ${s}`,
    lit: (n) => `${n}% illuminated`,
    nextSign: (s, when) => `Enters ${s}: ${when}`,
    direct: (when) => `Turns direct: ${when}`,
    retroFrom: (when) => `Turns retrograde: ${when}`,
    inSign: (s) => `in ${s}`,
    ingress: (p, s) => `${p} enters ${s}`,
    newMoon: (s) => `New Moon in ${s}`,
    fullMoon: (s) => `Full Moon in ${s}`,
    noAspects: 'No exact aspects between the planets today.',
    noIngress: 'No planet changes sign today.',
    noSoon: 'No planet turns retrograde in the next six weeks.',
    nowAt: 'The sky right now',
    noonAt: 'The sky at noon on this day',
    later: 'more than 7 months away',
  },
  es: {
    moonIn: (s) => `Luna en ${s}`,
    lit: (n) => `iluminada al ${n}%`,
    nextSign: (s, when) => `Entra en ${s}: ${when}`,
    direct: (when) => `Vuelve a ir directo: ${when}`,
    retroFrom: (when) => `Empieza a retrogradar: ${when}`,
    inSign: (s) => `en ${s}`,
    ingress: (p, s) => `${p} entra en ${s}`,
    newMoon: (s) => `Luna Nueva en ${s}`,
    fullMoon: (s) => `Luna Llena en ${s}`,
    noAspects: 'Hoy no hay aspectos exactos entre los planetas.',
    noIngress: 'Hoy ningún planeta cambia de signo.',
    noSoon: 'Ningún planeta empieza a retrogradar en las próximas seis semanas.',
    nowAt: 'El cielo ahora',
    noonAt: 'El cielo al mediodía de este día',
    later: 'dentro de más de 7 meses',
  },
  fr: {
    moonIn: (s) => `Lune en ${s}`,
    lit: (n) => `éclairée à ${n} %`,
    nextSign: (s, when) => `Entre en ${s} : ${when}`,
    direct: (when) => `Redevient directe : ${when}`,
    retroFrom: (when) => `Devient rétrograde : ${when}`,
    inSign: (s) => `en ${s}`,
    ingress: (p, s) => `${p} entre en ${s}`,
    newMoon: (s) => `Nouvelle Lune en ${s}`,
    fullMoon: (s) => `Pleine Lune en ${s}`,
    noAspects: 'Aucun aspect exact entre les planètes aujourd’hui.',
    noIngress: 'Aucune planète ne change de signe aujourd’hui.',
    noSoon: 'Aucune planète ne devient rétrograde dans les six prochaines semaines.',
    nowAt: 'Le ciel en ce moment',
    noonAt: 'Le ciel à midi ce jour-là',
    later: 'dans plus de 7 mois',
  },
  pt: {
    moonIn: (s) => `Lua em ${s}`,
    lit: (n) => `${n}% iluminada`,
    nextSign: (s, when) => `Entra em ${s}: ${when}`,
    direct: (when) => `Volta ao movimento direto: ${when}`,
    retroFrom: (when) => `Fica retrógrado: ${when}`,
    inSign: (s) => `em ${s}`,
    ingress: (p, s) => `${p} entra em ${s}`,
    newMoon: (s) => `Lua Nova em ${s}`,
    fullMoon: (s) => `Lua Cheia em ${s}`,
    noAspects: 'Nenhum aspecto exato entre os planetas hoje.',
    noIngress: 'Nenhum planeta muda de signo hoje.',
    noSoon: 'Nenhum planeta fica retrógrado nas próximas seis semanas.',
    nowAt: 'O céu agora',
    noonAt: 'O céu ao meio-dia deste dia',
    later: 'daqui a mais de 7 meses',
  },
  de: {
    moonIn: (s) => `Mond in ${s}`,
    lit: (n) => `zu ${n} % beleuchtet`,
    nextSign: (s, when) => `Wechselt in ${s}: ${when}`,
    direct: (when) => `Wird wieder direkt: ${when}`,
    retroFrom: (when) => `Wird rückläufig: ${when}`,
    inSign: (s) => `in ${s}`,
    ingress: (p, s) => `${p} wechselt in ${s}`,
    newMoon: (s) => `Neumond in ${s}`,
    fullMoon: (s) => `Vollmond in ${s}`,
    noAspects: 'Heute keine exakten Aspekte zwischen den Planeten.',
    noIngress: 'Heute wechselt kein Planet das Zeichen.',
    noSoon: 'In den nächsten sechs Wochen wird kein Planet rückläufig.',
    nowAt: 'Der Himmel jetzt',
    noonAt: 'Der Himmel an diesem Tag um 12 Uhr',
    later: 'in mehr als 7 Monaten',
  },
  tr: {
    moonIn: (s) => `Ay ${s} burcunda`,
    lit: (n) => `%${n} aydınlık`,
    nextSign: (s, when) => `${s} burcuna geçiş: ${when}`,
    direct: (when) => `Düz harekete geçiş: ${when}`,
    retroFrom: (when) => `Retro başlangıcı: ${when}`,
    inSign: (s) => `${s} burcunda`,
    ingress: (p, s) => `${p} ${s} burcuna geçiyor`,
    newMoon: (s) => `${s} burcunda Yeni Ay`,
    fullMoon: (s) => `${s} burcunda Dolunay`,
    noAspects: 'Bugün gezegenler arasında tam açı yok.',
    noIngress: 'Bugün hiçbir gezegen burç değiştirmiyor.',
    noSoon: 'Önümüzdeki altı hafta içinde hiçbir gezegen retroya girmiyor.',
    nowAt: 'Şu anki gökyüzü',
    noonAt: 'Bu günün öğle saatindeki gökyüzü',
    later: '7 aydan daha sonra',
  },
  it: {
    moonIn: (s) => `Luna in ${s}`,
    lit: (n) => `illuminata al ${n}%`,
    nextSign: (s, when) => `Entra in ${s}: ${when}`,
    direct: (when) => `Torna diretto: ${when}`,
    retroFrom: (when) => `Diventa retrogrado: ${when}`,
    inSign: (s) => `in ${s}`,
    ingress: (p, s) => `${p} entra in ${s}`,
    newMoon: (s) => `Luna Nuova in ${s}`,
    fullMoon: (s) => `Luna Piena in ${s}`,
    noAspects: 'Oggi non ci sono aspetti esatti tra i pianeti.',
    noIngress: 'Oggi nessun pianeta cambia segno.',
    noSoon: 'Nessun pianeta diventa retrogrado nelle prossime sei settimane.',
    nowAt: 'Il cielo in questo momento',
    noonAt: 'Il cielo a mezzogiorno di questo giorno',
    later: 'tra più di 7 mesi',
  },
  id: {
    moonIn: (s) => `Bulan di ${s}`,
    lit: (n) => `${n}% terang`,
    nextSign: (s, when) => `Masuk ${s}: ${when}`,
    direct: (when) => `Kembali direct: ${when}`,
    retroFrom: (when) => `Mulai retrograde: ${when}`,
    inSign: (s) => `di ${s}`,
    ingress: (p, s) => `${p} masuk ${s}`,
    newMoon: (s) => `Bulan Baru di ${s}`,
    fullMoon: (s) => `Bulan Purnama di ${s}`,
    noAspects: 'Hari ini tidak ada aspek tepat antarplanet.',
    noIngress: 'Hari ini tidak ada planet yang pindah zodiak.',
    noSoon: 'Tidak ada planet yang mulai retrograde dalam enam minggu ke depan.',
    nowAt: 'Langit saat ini',
    noonAt: 'Langit pada pukul 12 siang hari itu',
    later: 'lebih dari 7 bulan lagi',
  },
  ru: {
    moonIn: (s) => `Луна ${RU_IN[s] || 'в ' + s}`,
    lit: (n) => `освещена на ${n}%`,
    nextSign: (s, when) => `Переход в знак ${RU_GEN[s] || s}: ${when}`,
    direct: (when) => `Становится директным: ${when}`,
    retroFrom: (when) => `Становится ретроградным: ${when}`,
    inSign: (s) => `${RU_IN[s] || 'в ' + s}`,
    ingress: (p, s) => `${p} переходит в знак ${RU_GEN[s] || s}`,
    newMoon: (s) => `Новолуние ${RU_IN[s] || 'в ' + s}`,
    fullMoon: (s) => `Полнолуние ${RU_IN[s] || 'в ' + s}`,
    noAspects: 'Сегодня между планетами нет точных аспектов.',
    noIngress: 'Сегодня ни одна планета не меняет знак.',
    noSoon: 'В ближайшие шесть недель ни одна планета не становится ретроградной.',
    nowAt: 'Небо прямо сейчас',
    noonAt: 'Небо в полдень этого дня',
    later: 'больше чем через 7 месяцев',
  },
  zh: {
    moonIn: (s) => `月亮在${s}`,
    lit: (n) => `亮度 ${n}%`,
    nextSign: (s, when) => `进入${s}：${when}`,
    direct: (when) => `恢复顺行：${when}`,
    retroFrom: (when) => `开始逆行：${when}`,
    inSign: (s) => `在${s}`,
    ingress: (p, s) => `${p}进入${s}`,
    newMoon: (s) => `${s}新月`,
    fullMoon: (s) => `${s}满月`,
    noAspects: '今天行星之间没有精确相位。',
    noIngress: '今天没有行星换星座。',
    noSoon: '未来六周内没有行星开始逆行。',
    nowAt: '此刻的天空',
    noonAt: '这一天中午的天空',
    later: '7 个多月以后',
  },
  ja: {
    moonIn: (s) => `月は${s}`,
    lit: (n) => `輝面比 ${n}%`,
    nextSign: (s, when) => `${s}へ移動：${when}`,
    direct: (when) => `順行に戻る：${when}`,
    retroFrom: (when) => `逆行開始：${when}`,
    inSign: (s) => `${s}`,
    ingress: (p, s) => `${p}が${s}に入ります`,
    newMoon: (s) => `${s}の新月`,
    fullMoon: (s) => `${s}の満月`,
    noAspects: '今日は天体どうしの正確なアスペクトはありません。',
    noIngress: '今日は星座を移動する天体はありません。',
    noSoon: 'これから6週間、逆行を始める天体はありません。',
    nowAt: '今この瞬間の空',
    noonAt: 'この日の正午の空',
    later: '7か月以上先',
  },
  hi: {
    moonIn: (s) => `${s} में चंद्रमा`,
    lit: (n) => `${n}% रोशन`,
    nextSign: (s, when) => `${s} में प्रवेश: ${when}`,
    direct: (when) => `मार्गी होगा: ${when}`,
    retroFrom: (when) => `वक्री होगा: ${when}`,
    inSign: (s) => `${s} में`,
    ingress: (p, s) => `${p} का ${s} में प्रवेश`,
    newMoon: (s) => `${s} में अमावस्या`,
    fullMoon: (s) => `${s} में पूर्णिमा`,
    noAspects: 'आज ग्रहों के बीच कोई सटीक दृष्टि नहीं है।',
    noIngress: 'आज कोई ग्रह राशि नहीं बदल रहा।',
    noSoon: 'अगले छह हफ़्तों में कोई ग्रह वक्री नहीं हो रहा।',
    nowAt: 'इस समय का आकाश',
    noonAt: 'इस दिन दोपहर का आकाश',
    later: '7 महीने से ज़्यादा बाद',
  },
  ko: {
    moonIn: (s) => `${s}의 달`,
    lit: (n) => `${n}% 밝음`,
    nextSign: (s, when) => `${s} 진입: ${when}`,
    direct: (when) => `순행 전환: ${when}`,
    retroFrom: (when) => `역행 시작: ${when}`,
    inSign: (s) => `${s}`,
    ingress: (p, s) => `${p}, ${s} 진입`,
    newMoon: (s) => `${s} 신월`,
    fullMoon: (s) => `${s} 보름달`,
    noAspects: '오늘은 행성 간의 정확한 애스펙트가 없습니다.',
    noIngress: '오늘은 별자리를 옮기는 행성이 없습니다.',
    noSoon: '앞으로 6주 안에 역행을 시작하는 행성이 없습니다.',
    nowAt: '지금의 하늘',
    noonAt: '이날 정오의 하늘',
    later: '7개월 이상 뒤',
  },
  pl: {
    moonIn: (s) => `Księżyc ${PL_IN[s] || s}`,
    lit: (n) => `oświetlony w ${n}%`,
    nextSign: (s, when) => `Przejście do znaku ${PL_GEN[s] || s}: ${when}`,
    direct: (when) => `ruch prosty od: ${when}`,
    retroFrom: (when) => `retrogradacja od: ${when}`,
    inSign: (s) => `${PL_IN[s] || s}`,
    ingress: (p, s) => `${p} wchodzi do znaku ${PL_GEN[s] || s}`,
    newMoon: (s) => `Nów ${PL_IN[s] || s}`,
    fullMoon: (s) => `Pełnia ${PL_IN[s] || s}`,
    noAspects: 'Dziś nie ma dokładnych aspektów między planetami.',
    noIngress: 'Dziś żadna planeta nie zmienia znaku.',
    noSoon: 'W ciągu najbliższych sześciu tygodni żadna planeta nie zaczyna retrogradacji.',
    nowAt: 'Niebo teraz',
    noonAt: 'Niebo w południe tego dnia',
    later: 'za ponad 7 miesięcy',
  },
  vi: {
    moonIn: (s) => `Mặt Trăng ở ${s}`,
    lit: (n) => `sáng ${n}%`,
    nextSign: (s, when) => `Chuyển sang ${s}: ${when}`,
    direct: (when) => `đi thuận từ: ${when}`,
    retroFrom: (when) => `nghịch hành từ: ${when}`,
    inSign: (s) => `ở ${s}`,
    ingress: (p, s) => `${p} vào ${s}`,
    newMoon: (s) => `Trăng non ở ${s}`,
    fullMoon: (s) => `Trăng tròn ở ${s}`,
    noAspects: 'Hôm nay không có góc chiếu chính xác nào giữa các hành tinh.',
    noIngress: 'Hôm nay không hành tinh nào đổi cung.',
    noSoon: 'Trong sáu tuần tới không hành tinh nào bắt đầu nghịch hành.',
    nowAt: 'Bầu trời lúc này',
    noonAt: 'Bầu trời lúc giữa trưa ngày đó',
    later: 'hơn 7 tháng nữa',
  },
};
const W = L[lang] || L.en;

const HOUR = 3600e3;
const DAY = 24 * HOUR;
const RETRO_IDS = ['mercury', 'venus', 'mars', 'jupiter', 'saturn', 'uranus', 'neptune', 'pluto', 'chiron'];
const MAIN_IDS = ['sun', 'moon', 'mercury', 'venus', 'mars', 'jupiter', 'saturn', 'uranus', 'neptune', 'pluto'];
const TABLE_IDS = [...MAIN_IDS, 'chiron', 'node', 'lilith'];
const signOf = (lon) => Math.floor(norm360(lon) / 30);
const signName = (s) => nameOf(SIGNS[s]);

// positions only (no houses), cached by time
const cache = new Map();
async function at(ms) {
  let c = cache.get(ms);
  if (!c) {
    c = await computeChart({ utcMs: ms, lat: 0, lon: 0, hsys: 'P', timeKnown: false });
    cache.set(ms, c);
  }
  return c.byId;
}

// first moment in (a, b] where test() becomes true, to about a minute
async function refine(a, b, test) {
  while (b - a > 60e3) {
    const m = Math.round((a + b) / 2);
    if (await test(m)) b = m; else a = m;
  }
  return b;
}

const fmtDay = (ms) => new Intl.DateTimeFormat(locale, { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' }).format(ms);
const fmtWhen = (ms) => new Intl.DateTimeFormat(locale, { weekday: 'long', day: 'numeric', month: 'long', hour: 'numeric', minute: '2-digit' }).format(ms);
const fmtDate = (ms) => new Intl.DateTimeFormat(locale, { day: 'numeric', month: 'long', year: 'numeric' }).format(ms);
const fmtTime = (ms) => new Intl.DateTimeFormat(locale, { hour: 'numeric', minute: '2-digit' }).format(ms);

// a drawing of the Moon's phase (northern hemisphere view)
function moonIcon(elong) {
  const r = 40;
  const waxing = elong < 180;
  const k = Math.cos((elong * Math.PI) / 180);
  const rx = (Math.abs(k) * r).toFixed(1);
  const outer = waxing ? 1 : 0;
  const inner = waxing ? (k > 0 ? 0 : 1) : (k > 0 ? 1 : 0);
  return '<svg class="t-moonpic" viewBox="-46 -46 92 92" aria-hidden="true">' +
    `<circle r="${r}" fill="#1b2747"/>` +
    `<path d="M0,-${r}A${r},${r} 0 0 ${outer} 0,${r}A${rx},${r} 0 0 ${inner} 0,-${r}Z" fill="#f4e6b8"/>` +
    `<circle r="${r}" fill="none" stroke="#c59b56" stroke-width="2"/></svg>`;
}

async function compute(moment) {
  const now = await at(moment);
  const sun = now.sun.lon;
  const moon = now.moon.lon;
  const elong = norm360(moon - sun);
  const res = {
    moment, now, elong,
    lit: Math.round(((1 - Math.cos((elong * Math.PI) / 180)) / 2) * 100),
    phase: Math.floor(norm360(elong + 22.5) / 45) % 8,
  };

  // when the Moon reaches the next sign
  const ms0 = signOf(moon);
  let t1 = moment;
  while (signOf((await at(t1)).moon.lon) === ms0) t1 += 2 * HOUR;
  res.moonNext = { sign: (ms0 + 1) % 12, at: await refine(t1 - 2 * HOUR, t1, async (m) => signOf((await at(m)).moon.lon) !== ms0) };

  // next New Moon and Full Moon
  const el = async (m) => { const p = await at(m); return norm360(p.moon.lon - p.sun.lon); };
  res.lunations = [];
  for (const target of [0, 180]) {
    let a = moment;
    let prev = await el(a);
    for (let i = 0; i < 140; i++) {
      const b = a + 6 * HOUR;
      const cur = await el(b);
      const crossed = target === 0 ? cur < prev : prev < 180 && cur >= 180;
      if (crossed) {
        const when = await refine(a, b, async (m) => {
          const e = await el(m);
          return target === 0 ? e < 180 : e >= 180;
        });
        res.lunations.push({ full: target === 180, at: when, sign: signOf((await at(when)).moon.lon) });
        break;
      }
      a = b;
      prev = cur;
    }
  }
  res.lunations.sort((x, y) => x.at - y.at);

  // retrograde planets and when they turn, and retrogrades starting in the next six weeks
  res.retro = [];
  res.soon = [];
  const open = new Set(RETRO_IDS);
  for (let d = 1; d <= 220 && open.size; d++) {
    const day = await at(moment + d * DAY);
    for (const id of [...open]) {
      const was = now[id].speed < 0;
      if ((day[id].speed < 0) !== was) {
        const when = await refine(moment + (d - 1) * DAY, moment + d * DAY, async (m) => ((await at(m))[id].speed < 0) !== was);
        if (was) res.retro.push({ id, at: when });
        else if (d <= 42) res.soon.push({ id, at: when });
        open.delete(id);
      } else if (!was && d > 42) {
        open.delete(id);
      }
    }
  }
  for (const id of open) if (now[id].speed < 0) res.retro.push({ id, at: null });
  const order = (id) => RETRO_IDS.indexOf(id);
  res.retro.sort((a, b) => order(a.id) - order(b.id));
  res.soon.sort((a, b) => a.at - b.at);

  // exact aspects between the planets (Moon left out: it makes several a day)
  const ids = MAIN_IDS.filter((id) => id !== 'moon');
  res.aspects = [];
  const ANG = [['conjunction', 0], ['sextile', 60], ['square', 90], ['trine', 120], ['opposition', 180]];
  for (let i = 0; i < ids.length; i++) {
    for (let j = i + 1; j < ids.length; j++) {
      const sep = Math.abs(((now[ids[i]].lon - now[ids[j]].lon) % 360 + 540) % 360 - 180);
      for (const [type, angle] of ANG) {
        const orb = Math.abs(sep - angle);
        if (orb <= 1) res.aspects.push({ a: ids[i], b: ids[j], type, orb });
      }
    }
  }
  res.aspects.sort((x, y) => x.orb - y.orb);

  // planets changing sign during the visitor's day
  const d0 = new Date(moment);
  const start = new Date(d0.getFullYear(), d0.getMonth(), d0.getDate()).getTime();
  const end = start + DAY;
  const s0 = await at(start);
  const s1 = await at(end);
  res.ingress = [];
  for (const id of MAIN_IDS) {
    if (signOf(s0[id].lon) === signOf(s1[id].lon)) continue;
    const from = signOf(s0[id].lon);
    const when = await refine(start, end, async (m) => signOf((await at(m))[id].lon) !== from);
    res.ingress.push({ id, sign: signOf(s1[id].lon), at: when });
  }
  return res;
}

const glyph = (id) => icon(id, pointColor(id));
const signTag = (s) => `<span class="c-who">${icon(SIGNS[s], SIGN_COLORS[s % 4])}<span>${esc(signName(s))}</span></span>`;
const pos = (p) => `<bdi dir="ltr" class="deg">${degText(p.lon)}</bdi>`;

function render(res, texts, wheelHtml, isNow) {
  const { now } = res;
  const moonSign = signOf(now.moon.lon);
  const phase = texts.phases[res.phase];
  let html = '';

  // the Moon
  html += `<article class="t-card t-moon"><h2>${esc(texts.ui?.moonToday || '')}</h2><div class="t-moonhead">${moonIcon(res.elong)}<div>` +
    `<p class="t-big">${esc(W.moonIn(signName(moonSign)))} ${pos(now.moon)}</p>` +
    `<p class="t-phase">${esc(phase.name)} · ${esc(W.lit(res.lit))}</p>` +
    `<p class="t-next">${esc(W.nextSign(signName(res.moonNext.sign), fmtWhen(res.moonNext.at)))}</p></div></div>` +
    `<p>${esc(texts.moonSign[SIGNS[moonSign]])}</p><p><b>${esc(phase.name)}:</b> ${esc(phase.text)}</p></article>`;

  // retrograde planets
  html += `<article class="t-card"><h2>${esc(texts.ui?.retro || '')}</h2>`;
  if (!res.retro.length) html += `<p>${esc(texts.noRetro)}</p>`;
  for (const r of res.retro) {
    const p = now[r.id];
    html += `<div class="t-item"><p class="c-line"><span class="c-who">${glyph(r.id)}<span>${esc(nameOf(r.id))} R</span></span>${signTag(signOf(p.lon))} ${pos(p)}</p>` +
      `<p class="t-when">${esc(W.direct(r.at ? fmtDate(r.at) : W.later))}</p><p>${esc(texts.retro[r.id] || '')}</p></div>`;
  }
  html += `<h3>${esc(texts.ui?.soon || '')}</h3>`;
  if (!res.soon.length) html += `<p class="t-muted">${esc(W.noSoon)}</p>`;
  for (const s of res.soon) {
    html += `<p class="c-line"><span class="c-who">${glyph(s.id)}<span>${esc(nameOf(s.id))}</span></span>` +
      `<span class="t-when">${esc(W.retroFrom(fmtDate(s.at)))}</span></p>`;
  }
  html += '</article>';

  // the wheel
  html += `<article class="t-card t-wheel"><h2>${esc(isNow ? W.nowAt : W.noonAt)}</h2><div class="wheel-box">${wheelHtml}</div></article>`;

  // positions
  const rows = TABLE_IDS.filter((id) => now[id]).map((id) => {
    const p = now[id];
    return `<tr><td><span class="cell-pt">${glyph(id)}${esc(nameOf(id))}</span></td><td>${signTag(signOf(p.lon))}</td>` +
      `<td>${pos(p)}${p.retro ? ' <abbr class="retro">R</abbr>' : ''}</td></tr>`;
  }).join('');
  html += `<section class="tbl t-card"><h2>${esc(texts.ui?.positions || '')}</h2><div class="tbl-scroll"><table>` +
    `<thead><tr><th>${esc(t('planet'))}</th><th>${esc(t('sign'))}</th><th>${esc(t('position'))}</th></tr></thead><tbody>${rows}</tbody></table></div></section>`;

  // aspects
  html += `<article class="t-card"><h2>${esc(texts.ui?.aspects || '')}</h2>`;
  if (!res.aspects.length) html += `<p class="t-muted">${esc(W.noAspects)}</p>`;
  for (const a of res.aspects) {
    html += `<div class="t-item"><p class="c-line"><span class="c-who">${glyph(a.a)}<span>${esc(nameOf(a.a))}</span></span>` +
      `<span class="c-who">${icon(a.type, ASPECT_COLORS[a.type])}<span class="sep">${esc(nameOf(a.type))}</span></span>` +
      `<span class="c-who">${glyph(a.b)}<span>${esc(nameOf(a.b))}</span></span></p><p>${esc(texts.aspects[a.type])}</p></div>`;
  }
  html += '</article>';

  // sign changes today and the next lunations
  html += `<article class="t-card"><h2>${esc(texts.ui?.ingress || '')}</h2>`;
  if (!res.ingress.length) html += `<p class="t-muted">${esc(W.noIngress)}</p>`;
  for (const g of res.ingress) {
    html += `<p class="c-line"><span class="c-who">${glyph(g.id)}<span>${esc(W.ingress(nameOf(g.id), signName(g.sign)))}</span></span>` +
      `<span class="t-when">${esc(fmtTime(g.at))}</span></p>`;
  }
  html += `<h3>${esc(texts.ui?.lunations || '')}</h3>`;
  for (const m of res.lunations) {
    html += `<p class="c-line"><span class="c-who">${moonIcon(m.full ? 180 : 0)}<span>${esc((m.full ? W.fullMoon : W.newMoon)(signName(m.sign)))}</span></span>` +
      `<span class="t-when">${esc(fmtWhen(m.at))}</span></p>`;
  }
  html += '</article>';
  return html;
}

let textsPromise = null;
function loadTexts() {
  const get = (code) => fetch(new URL(`../data/today/${code}.json`, import.meta.url)).then((r) => {
    if (!r.ok) throw new Error('today texts ' + r.status);
    return r.json();
  });
  textsPromise ||= get(lang).catch(() => get('en'));
  return textsPromise;
}

async function init() {
  const box = $('#today');
  // section titles come from the page itself, so they are translated with it
  const ui = {};
  for (const el of document.querySelectorAll('#t-words [data-k]')) ui[el.dataset.k] = el.textContent;
  const city = await visitorCity().catch(() => NEW_YORK);
  let offset = 0;
  let seq = 0;

  const show = async () => {
    const mine = ++seq;
    $('#t-loading').hidden = false;
    const base = new Date();
    const isNow = offset === 0;
    const moment = isNow ? base.getTime()
      : new Date(base.getFullYear(), base.getMonth(), base.getDate() + offset, 12, 0).getTime();
    $('#t-date').textContent = fmtDay(moment);
    $('#t-place').textContent = placeLabel(city, lang);
    $('#t-today').hidden = isNow;
    try {
      const [res, texts, chart] = await Promise.all([
        compute(moment), loadTexts(),
        computeChart({ utcMs: moment, lat: city.lat, lon: city.lon, hsys: 'P', timeKnown: true }),
      ]);
      if (mine !== seq) return;
      box.innerHTML = render(res, { ...texts, ui }, renderWheel(chart), isNow);
    } catch (err) {
      console.error(err);
      if (mine === seq) box.innerHTML = `<p class="t-muted">${esc(t('errEngine'))}</p>`;
    } finally {
      if (mine === seq) $('#t-loading').hidden = true;
    }
  };

  $('#t-prev').addEventListener('click', () => { offset -= 1; show(); });
  $('#t-next').addEventListener('click', () => { offset += 1; show(); });
  $('#t-today').addEventListener('click', () => { offset = 0; show(); });
  loadEngine().catch(() => {});
  show();
}

init();
