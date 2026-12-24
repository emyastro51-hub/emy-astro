// The compatibility calculator page (compat.html): two people's birth data in, an overall
// compatibility percentage, four part scores and a free written analysis out. No chart is drawn.

import { t, getLang, nameOf, SIGNS, RU_IN, PL_IN } from './i18n.js';
import { loadEngine, computeChart } from './astro.js';
import { localToUtc } from './tz.js';
import { loadMeta, visitorCity } from './cities.js';
import { icon, pointColor, ASPECT_COLORS, SIGN_COLORS } from './wheel.js';
import { synastry, signOf, CATS } from './synastry.js';
import { personForm } from './person-form.js';
import { setMe, bump } from './me.js';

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
    share: 'Share the result', again: 'New calculation', copied: 'Result and link copied',
    shareText: (a, b, n) => `Astrological compatibility between ${a} and ${b}: ${n}% ✨ Check yours for free with Emy Astro`,
    badDate: 'That date does not exist. Please check the day and month.',
    title: 'Compatibility',
  },
  es: {
    names: ['Persona 1', 'Persona 2'],
    of: (planet, name) => `${planet} de ${name}`,
    good: 'Armonía', hard: 'Desafío', mixed: 'Mixto',
    best: (b, w) => `Vuestra área más fuerte: ${b}. El área que más cuidado necesita: ${w}.`,
    noTime: (n) => `No se dio la hora de nacimiento de ${n}, así que la Luna se tomó a mediodía y puede variar un poco, y el Ascendente quedó fuera.`,
    moonMaybe: (n, a, b) => `La Luna de ${n} puede estar en ${a} o en ${b}.`,
    share: 'Compartir el resultado', again: 'Nuevo cálculo', copied: 'Resultado y enlace copiados',
    shareText: (a, b, n) => `Compatibilidad astrológica entre ${a} y ${b}: ${n}% ✨ Calcula la tuya gratis con Emy Astro`,
    badDate: 'Esa fecha no existe. Revisa el día y el mes.',
    title: 'Compatibilidad',
  },
  fr: {
    names: ['Personne 1', 'Personne 2'],
    of: (planet, name) => `${planet} de ${name}`,
    good: 'Harmonie', hard: 'Défi', mixed: 'Mixte',
    best: (b, w) => `Votre point le plus fort : ${b}. Le point qui demande le plus d’attention : ${w}.`,
    noTime: (n) => `L’heure de naissance de ${n} n’a pas été indiquée : la Lune a été prise à midi et peut varier légèrement, et l’Ascendant a été laissé de côté.`,
    moonMaybe: (n, a, b) => `La Lune de ${n} peut être en ${a} ou en ${b}.`,
    share: 'Partager le résultat', again: 'Nouveau calcul', copied: 'Résultat et lien copiés',
    shareText: (a, b, n) => `Compatibilité astrologique entre ${a} et ${b} : ${n} % ✨ Calculez la vôtre gratuitement avec Emy Astro`,
    badDate: 'Cette date n’existe pas. Vérifiez le jour et le mois.',
    title: 'Compatibilité',
  },
  pt: {
    names: ['Pessoa 1', 'Pessoa 2'],
    of: (planet, name) => `${planet} de ${name}`,
    good: 'Harmonia', hard: 'Desafio', mixed: 'Misto',
    best: (b, w) => `O ponto mais forte de vocês: ${b}. O ponto que pede mais atenção: ${w}.`,
    noTime: (n) => `A hora de nascimento de ${n} não foi informada: a Lua foi tomada ao meio-dia e pode variar um pouco, e o Ascendente ficou de fora.`,
    moonMaybe: (n, a, b) => `A Lua de ${n} pode estar em ${a} ou em ${b}.`,
    share: 'Compartilhar o resultado', again: 'Novo cálculo', copied: 'Resultado e link copiados',
    shareText: (a, b, n) => `Compatibilidade astrológica entre ${a} e ${b}: ${n}% ✨ Calcule a sua grátis com a Emy Astro`,
    badDate: 'Essa data não existe. Confira o dia e o mês.',
    title: 'Compatibilidade',
  },
  de: {
    names: ['Person 1', 'Person 2'],
    of: (planet, name) => `${planet} von ${name}`,
    good: 'Harmonie', hard: 'Herausforderung', mixed: 'Gemischt',
    best: (b, w) => `Euer stärkster Bereich: ${b}. Der Bereich, der die meiste Aufmerksamkeit braucht: ${w}.`,
    noTime: (n) => `Die Geburtszeit von ${n} wurde nicht angegeben: Der Mond wurde für 12 Uhr mittags berechnet und kann leicht abweichen, und der Aszendent wurde weggelassen.`,
    moonMaybe: (n, a, b) => `Der Mond von ${n} kann in ${a} oder in ${b} stehen.`,
    share: 'Ergebnis teilen', again: 'Neue Berechnung', copied: 'Ergebnis und Link kopiert',
    shareText: (a, b, n) => `Astrologische Kompatibilität zwischen ${a} und ${b}: ${n} % ✨ Berechne deine kostenlos mit Emy Astro`,
    badDate: 'Dieses Datum gibt es nicht. Prüfe Tag und Monat.',
    title: 'Kompatibilität',
  },
  tr: {
    names: ['1. kişi', '2. kişi'],
    of: (planet, name) => `${planet} (${name})`,
    good: 'Uyum', hard: 'Zorluk', mixed: 'Karışık',
    best: (b, w) => `En güçlü alanınız: ${b}. En çok özen isteyen alan: ${w}.`,
    noTime: (n) => `${n} için doğum saati girilmedi: Ay öğle saatine göre alındı ve biraz farklı olabilir, Yükselen de hesaba katılmadı.`,
    moonMaybe: (n, a, b) => `${n} için Ay ${a} ya da ${b} burcunda olabilir.`,
    share: 'Sonucu paylaş', again: 'Yeni hesaplama', copied: 'Sonuç ve bağlantı kopyalandı',
    shareText: (a, b, n) => `${a} ile ${b} arasındaki astrolojik uyum: %${n} ✨ Seninkini Emy Astro'da ücretsiz hesapla`,
    badDate: 'Böyle bir tarih yok. Günü ve ayı kontrol et.',
    title: 'Uyum',
  },
  it: {
    names: ['Persona 1', 'Persona 2'],
    of: (planet, name) => `${planet} di ${name}`,
    good: 'Armonia', hard: 'Sfida', mixed: 'Misto',
    best: (b, w) => `La vostra area più forte: ${b}. L’area che richiede più cura: ${w}.`,
    noTime: (n) => `L’ora di nascita di ${n} non è stata indicata: la Luna è stata calcolata a mezzogiorno e può essere leggermente diversa, e l’Ascendente non è stato considerato.`,
    moonMaybe: (n, a, b) => `La Luna di ${n} può essere in ${a} o in ${b}.`,
    share: 'Condividi il risultato', again: 'Nuovo calcolo', copied: 'Risultato e link copiati',
    shareText: (a, b, n) => `Compatibilità astrologica tra ${a} e ${b}: ${n}% ✨ Calcola la tua gratis su Emy Astro`,
    badDate: 'Questa data non esiste. Controlla il giorno e il mese.',
    title: 'Compatibilità',
  },
  id: {
    names: ['Orang 1', 'Orang 2'],
    of: (planet, name) => `${planet} ${name}`,
    good: 'Harmonis', hard: 'Tantangan', mixed: 'Campuran',
    best: (b, w) => `Bidang terkuat kalian: ${b}. Bidang yang paling perlu dijaga: ${w}.`,
    noTime: (n) => `Jam lahir ${n} tidak diisi, jadi Bulan dihitung pada pukul 12 siang dan bisa sedikit meleset, dan Ascendant tidak dipakai.`,
    moonMaybe: (n, a, b) => `Bulan ${n} bisa berada di ${a} atau di ${b}.`,
    share: 'Bagikan hasilnya', again: 'Hitung lagi', copied: 'Hasil dan tautan disalin',
    shareText: (a, b, n) => `Kecocokan astrologi antara ${a} dan ${b}: ${n}% ✨ Cek punyamu gratis di Emy Astro`,
    badDate: 'Tanggal itu tidak ada. Periksa tanggal dan bulannya.',
    title: 'Kecocokan',
  },
  ru: {
    names: ['Человек 1', 'Человек 2'],
    of: (planet, name) => `${planet} (${name})`,
    good: 'Гармония', hard: 'Испытание', mixed: 'Смешанный',
    best: (b, w) => `Ваша самая сильная сторона: ${b}. Сфера, которой нужно больше всего внимания: ${w}.`,
    noTime: (n) => `${n}: время рождения не указано, поэтому Луна взята на полдень и может немного отличаться, а Асцендент не учитывался.`,
    moonMaybe: (n, a, b) => `${n}: Луна может быть ${RU_IN[a] || 'в ' + a} или ${RU_IN[b] || 'в ' + b}.`,
    share: 'Поделиться результатом', again: 'Новый расчёт', copied: 'Результат и ссылка скопированы',
    shareText: (a, b, n) => `Астрологическая совместимость: ${a} и ${b} — ${n}% ✨ Проверьте свою бесплатно на Emy Astro`,
    badDate: 'Такой даты не существует. Проверьте день и месяц.',
    title: 'Совместимость',
  },
  zh: {
    names: ['第一个人', '第二个人'],
    of: (planet, name) => `${name}的${planet}`,
    good: '和谐', hard: '挑战', mixed: '混合',
    best: (b, w) => `你们最强的方面：${b}。最需要用心经营的方面：${w}。`,
    noTime: (n) => `没有填写${n}的出生时间，所以月亮按中午计算，可能略有偏差，上升点也没有计算在内。`,
    moonMaybe: (n, a, b) => `${n}的月亮可能在${a}，也可能在${b}。`,
    share: '分享结果', again: '重新计算', copied: '结果和链接已复制',
    shareText: (a, b, n) => `${a}和${b}的星座配对指数：${n}% ✨ 在 Emy Astro 免费测测你们的`,
    badDate: '这个日期不存在。请检查日和月。',
    title: '配对',
  },
  ja: {
    names: ['1人目', '2人目'],
    of: (planet, name) => `${name}の${planet}`,
    good: '調和', hard: '課題', mixed: '混合',
    best: (b, w) => `いちばん強い分野：${b}。いちばん気をつけたい分野：${w}。`,
    noTime: (n) => `${n}の出生時刻が入力されていないため、月は正午で計算しており、少しずれることがあります。アセンダントは含めていません。`,
    moonMaybe: (n, a, b) => `${n}の月は${a}か${b}のどちらかです。`,
    share: '結果を共有', again: 'もう一度計算', copied: '結果とリンクをコピーしました',
    shareText: (a, b, n) => `${a}と${b}の相性：${n}% ✨ Emy Astro で無料で診断してみよう`,
    badDate: 'その日付は存在しません。日と月を確認してください。',
    title: '相性',
  },
  hi: {
    names: ['पहला व्यक्ति', 'दूसरा व्यक्ति'],
    of: (planet, name) => `${name} का ${planet}`,
    good: 'सामंजस्य', hard: 'चुनौती', mixed: 'मिला-जुला',
    best: (b, w) => `आपका सबसे मज़बूत पक्ष: ${b}। जिस पक्ष पर सबसे ज़्यादा ध्यान चाहिए: ${w}।`,
    noTime: (n) => `${n} का जन्म समय नहीं दिया गया, इसलिए चंद्रमा दोपहर 12 बजे के हिसाब से लिया गया है और थोड़ा अलग हो सकता है, और लग्न शामिल नहीं किया गया।`,
    moonMaybe: (n, a, b) => `${n} का चंद्रमा ${a} या ${b} में हो सकता है।`,
    share: 'नतीजा शेयर करें', again: 'नई गणना', copied: 'नतीजा और लिंक कॉपी हो गए',
    shareText: (a, b, n) => `${a} और ${b} की ज्योतिषीय अनुकूलता: ${n}% ✨ Emy Astro पर अपनी अनुकूलता मुफ़्त जानें`,
    badDate: 'यह तारीख़ मौजूद नहीं है। कृपया दिन और महीना जाँचें।',
    title: 'अनुकूलता',
  },
  ko: {
    names: ['첫 번째 사람', '두 번째 사람'],
    of: (planet, name) => `${name}의 ${planet}`,
    good: '조화', hard: '도전', mixed: '복합',
    best: (b, w) => `가장 강한 영역: ${b}. 가장 신경 써야 할 영역: ${w}.`,
    noTime: (n) => `${n}의 출생 시각이 입력되지 않아 달은 정오 기준으로 계산했으며 약간 다를 수 있고, 어센던트는 제외했습니다.`,
    moonMaybe: (n, a, b) => `${n}의 달은 ${a} 또는 ${b}일 수 있습니다.`,
    share: '결과 공유', again: '다시 계산', copied: '결과와 링크를 복사했습니다',
    shareText: (a, b, n) => `${a}와 ${b}의 점성 궁합: ${n}% ✨ Emy Astro에서 무료로 확인해 보세요`,
    badDate: '존재하지 않는 날짜입니다. 일과 월을 확인해 주세요.',
    title: '궁합',
  },
  pl: {
    names: ['Pierwsza osoba', 'Druga osoba'],
    of: (planet, name) => `${planet} (${name})`,
    good: 'harmonia', hard: 'wyzwanie', mixed: 'mieszane',
    best: (b, w) => `Najmocniejszy obszar: ${b}. Obszar wymagający najwięcej uwagi: ${w}.`,
    noTime: (n) => `${n}: brak godziny urodzenia, więc Księżyc obliczono na południe i może się nieco różnić, a ascendent pominięto.`,
    moonMaybe: (n, a, b) => `${n}: Księżyc może być ${PL_IN[a] || a} lub ${PL_IN[b] || b}.`,
    share: 'Udostępnij wynik', again: 'Oblicz ponownie', copied: 'Wynik i link skopiowane',
    shareText: (a, b, n) => `Dopasowanie astrologiczne ${a} i ${b}: ${n}% ✨ Sprawdź za darmo na Emy Astro`,
    badDate: 'Taka data nie istnieje. Sprawdź dzień i miesiąc.',
    title: 'Dopasowanie',
  },
  vi: {
    names: ['Người thứ nhất', 'Người thứ hai'],
    of: (planet, name) => `${planet} của ${name}`,
    good: 'hòa hợp', hard: 'thử thách', mixed: 'đan xen',
    best: (b, w) => `Mảng mạnh nhất: ${b}. Mảng cần chú ý nhất: ${w}.`,
    noTime: (n) => `${n}: không có giờ sinh nên Mặt Trăng được tính lúc 12 giờ trưa, có thể lệch đôi chút, và bỏ qua cung Mọc.`,
    moonMaybe: (n, a, b) => `${n}: Mặt Trăng có thể ở ${a} hoặc ${b}.`,
    share: 'Chia sẻ kết quả', again: 'Tính lại', copied: 'Đã chép kết quả và liên kết',
    shareText: (a, b, n) => `Độ hợp chiêm tinh của ${a} và ${b}: ${n}% ✨ Xem miễn phí trên Emy Astro`,
    badDate: 'Ngày này không tồn tại. Hãy kiểm tra ngày và tháng.',
    title: 'Hợp đôi',
  },
};
const W = L[lang] || L.en;


function toast(msg) {
  const el = $('#toast');
  el.textContent = msg;
  el.hidden = false;
  clearTimeout(toast.timer);
  toast.timer = setTimeout(() => { el.hidden = true; }, 2600);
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
  const planetOf = (id, who) => (AR ? `${W.of[id]} ${N[who]}`
    : typeof W.of === 'function' ? W.of(esc(nameOf(id)), N[who]) : `${N[who]}'s ${esc(nameOf(id))}`);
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
    `<button type="button" id="c-again" class="ghost">${esc(W.again)}</button></div>`;
  // French elides "de" before a name that starts with a vowel or h: "d’Ahmed", not "de Ahmed"
  if (lang === 'fr') html = html.replace(/\b([dD])e (<b>[aeiouyhâàéèêëîïôöûüœ])/gi, '$1’$2');
  return html;
}

// ---------- page ----------

function init() {
  const forms = { a: personForm('a', { badDate: W.badDate }), b: personForm('b', { badDate: W.badDate }) };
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
      setMe(va);          // person 1 is the visitor ("you")
      bump('compat');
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
